#!/usr/bin/env python3
"""100% offline Mac presentation server + real-time iPhone remote sync (Python 3 stdlib only)."""
import argparse
import http.server
import json
import mimetypes
import os
import queue
import re
import socket
import socketserver
import subprocess
import sys
import threading
import time
import urllib.parse
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent

mimetypes.add_type("video/mp4", ".mp4")
mimetypes.add_type("audio/mp4", ".m4a")
mimetypes.add_type("audio/mpeg", ".mp3")
mimetypes.add_type("video/webm", ".webm")
mimetypes.add_type("video/quicktime", ".mov")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("application/json", ".json")


def detect_lan_ip():
    """Find best local IPv4 for iPhone Personal Hotspot (172.20.10.x) or LAN Wi-Fi."""
    candidates = []
    # 1. UDP routing probe (sends zero packets; works offline on iPhone Personal Hotspot)
    for target in ("172.20.10.1", "192.168.1.1", "10.0.0.1", "8.8.8.8"):
        try:
            s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            s.settimeout(0.2)
            s.connect((target, 80))
            ip = s.getsockname()[0]
            s.close()
            if ip and not ip.startswith("127.") and ip not in candidates:
                candidates.append(ip)
        except Exception:
            pass
    # 2. macOS ipconfig / ifconfig fallback
    for cmd in (["ipconfig", "getifaddr", "en0"], ["ipconfig", "getifaddr", "en1"], ["ifconfig"]):
        try:
            out = subprocess.check_output(cmd, stderr=subprocess.DEVNULL, text=True, timeout=1.0)
            for ip in re.findall(r"\b(?:172\.20\.10\.\d+|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+|172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+)\b", out):
                if not ip.startswith("127.") and not ip.endswith(".255") and ip not in candidates:
                    candidates.append(ip)
        except Exception:
            pass
    # Prefer iPhone Personal Hotspot subnet 172.20.10.x first
    for ip in candidates:
        if ip.startswith("172.20.10."):
            return ip
    return candidates[0] if candidates else "127.0.0.1"


class SyncHub:
    def __init__(self):
        self.lock = threading.Lock()
        self.state = {"slide": 1, "step": 0, "builds": 0, "zoom": 0, "ts": time.time()}
        self.clients = {}  # queue -> role ("tv" | "phone")
        self.last_phone_seen = 0.0

    def phone_count(self):
        with self.lock:
            n = sum(1 for r in self.clients.values() if r == "phone")
            if n > 0:
                return n
            return 1 if (time.time() - self.last_phone_seen) < 12.0 else 0

    def subscribe(self, role):
        q = queue.Queue(maxsize=64)
        with self.lock:
            self.clients[q] = role
            if role == "phone":
                self.last_phone_seen = time.time()
            snap = dict(self.state)
            snap["phoneConnected"] = sum(1 for r in self.clients.values() if r == "phone") > 0
        q.put({"type": "state", **snap})
        if role == "phone":
            self.broadcast({"type": "presence", "phoneConnected": True}, only_role="tv")
        return q

    def unsubscribe(self, q):
        with self.lock:
            role = self.clients.pop(q, None)
            still_phone = sum(1 for r in self.clients.values() if r == "phone") > 0
        if role == "phone" and not still_phone:
            self.broadcast({"type": "presence", "phoneConnected": False}, only_role="tv")

    def broadcast(self, msg, only_role=None):
        with self.lock:
            targets = [q for q, r in self.clients.items() if only_role is None or r == only_role]
        for q in targets:
            try:
                q.put_nowait(msg)
            except queue.Full:
                try:
                    q.get_nowait()
                    q.put_nowait(msg)
                except Exception:
                    pass

    def handle_cmd(self, payload):
        action = payload.get("action", "")
        now = time.time()
        if action in ("next", "prev", "goto"):
            with self.lock:
                self.last_phone_seen = now
            msg = {
                "type": "cmd",
                "action": action,
                "slide": payload.get("slide"),
                "step": payload.get("step", 0),
                "ts": now,
            }
            self.broadcast(msg, only_role="tv")
            return {"ok": True}
        if action == "state":
            with self.lock:
                self.state = {
                    "slide": int(payload.get("slide", 1)),
                    "step": int(payload.get("step", 0)),
                    "builds": int(payload.get("builds", 0)),
                    "zoom": int(payload.get("zoom", 0)),
                    "ts": now,
                }
                snap = dict(self.state)
                snap["phoneConnected"] = sum(1 for r in self.clients.values() if r == "phone") > 0 or (now - self.last_phone_seen) < 12.0
            self.broadcast({"type": "state", **snap}, only_role="phone")
            return {"ok": True}
        if action == "ping":
            with self.lock:
                self.last_phone_seen = now
            self.broadcast({"type": "presence", "phoneConnected": True}, only_role="tv")
            return {"ok": True, "state": self.get_state()}
        return {"ok": False, "error": "unknown action"}

    def get_state(self):
        with self.lock:
            snap = dict(self.state)
            snap["phoneConnected"] = sum(1 for r in self.clients.values() if r == "phone") > 0 or (time.time() - self.last_phone_seen) < 12.0
            return snap


HUB = SyncHub()

CUSTOM_NOTES_PATH = ROOT / "assets" / "custom-notes.json"
NOTES_LOCK = threading.Lock()


def read_custom_notes():
    with NOTES_LOCK:
        if not CUSTOM_NOTES_PATH.exists():
            return {}
        try:
            data = json.loads(CUSTOM_NOTES_PATH.read_text("utf-8"))
            return data if isinstance(data, dict) else {}
        except Exception:
            return {}


def update_custom_note(slide_id, text, reset=False):
    slide_id = str(slide_id or "").strip()
    if not slide_id:
        return {"ok": False, "error": "missing slideId"}
    with NOTES_LOCK:
        notes = {}
        if CUSTOM_NOTES_PATH.exists():
            try:
                d = json.loads(CUSTOM_NOTES_PATH.read_text("utf-8"))
                if isinstance(d, dict):
                    notes = d
            except Exception:
                notes = {}
        if reset or text is None or str(text).strip() == "":
            notes.pop(slide_id, None)
        else:
            notes[slide_id] = str(text)
        CUSTOM_NOTES_PATH.parent.mkdir(parents=True, exist_ok=True)
        tmp = CUSTOM_NOTES_PATH.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(notes, ensure_ascii=False, indent=2), "utf-8")
        os.replace(tmp, CUSTOM_NOTES_PATH)
    HUB.broadcast({"type": "notes-updated", "notes": notes})
    return {"ok": True, "notes": notes}

SERVER_PORT = 8765


class DeckHandler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt, *args):
        # Keep Terminal clean for Josh; only log errors
        if args and len(args) >= 2 and str(args[1]).startswith(("4", "5")):
            super().log_message(fmt, *args)

    def _send_json(self, obj, code=200):
        data = json.dumps(obj).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


    def _serve_static_with_range(self, head_only=False):
        path_str = self.translate_path(self.path)
        if os.path.isdir(path_str):
            for idx in ("index.html", "index.htm"):
                cand = os.path.join(path_str, idx)
                if os.path.isfile(cand):
                    path_str = cand
                    break
            else:
                return super().do_HEAD() if head_only else super().do_GET()
        if not os.path.isfile(path_str):
            self.send_error(404, "File not found")
            return

        file_size = os.path.getsize(path_str)
        ctype = self.guess_type(path_str)
        ext = os.path.splitext(path_str)[1].lower()
        if ext == ".mp4": ctype = "video/mp4"
        elif ext == ".m4a": ctype = "audio/mp4"
        elif ext == ".mp3": ctype = "audio/mpeg"
        elif ext == ".webm": ctype = "video/webm"
        elif ext == ".mov": ctype = "video/quicktime"

        range_hdr = self.headers.get("Range")
        start, end = 0, file_size - 1
        status = 200

        if range_hdr and range_hdr.startswith("bytes="):
            spec = range_hdr[6:].split(",")[0].strip()
            m = re.match(r"^(\d*)-(\d*)$", spec)
            if not m or (m.group(1) == "" and m.group(2) == ""):
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{file_size}")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return
            if m.group(1) == "":
                suffix = int(m.group(2))
                start = max(0, file_size - suffix)
                end = file_size - 1
            else:
                start = int(m.group(1))
                end = int(m.group(2)) if m.group(2) != "" else file_size - 1
            if start >= file_size or end < start:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{file_size}")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return
            end = min(end, file_size - 1)
            status = 206

        length = max(0, end - start + 1) if file_size > 0 else 0
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Accept-Ranges", "bytes")
        if status == 206:
            self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
        self.send_header("Content-Length", str(length))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        if head_only or length == 0:
            return
        try:
            with open(path_str, "rb") as f:
                f.seek(start)
                rem = length
                while rem > 0:
                    chunk = f.read(min(65536, rem))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    rem -= len(chunk)
        except (BrokenPipeError, ConnectionResetError, OSError):
            pass

    def do_HEAD(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.send_response(200)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        self._serve_static_with_range(head_only=True)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/info":
            ip = detect_lan_ip()
            self._send_json({
                "mode": "local",
                "ip": ip,
                "port": SERVER_PORT,
                "remoteUrl": f"http://{ip}:{SERVER_PORT}/remote.html",
                "phoneConnected": HUB.phone_count() > 0,
            })
            return
        if parsed.path == "/api/state":
            self._send_json(HUB.get_state())
            return
        if parsed.path == "/api/notes":
            self._send_json(read_custom_notes())
            return
        if parsed.path == "/api/events":
            qs = urllib.parse.parse_qs(parsed.query)
            role = (qs.get("role") or ["phone"])[0]
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream; charset=utf-8")
            self.send_header("Cache-Control", "no-cache, no-store")
            self.send_header("Connection", "keep-alive")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()
            q = HUB.subscribe(role)
            try:
                while True:
                    try:
                        msg = q.get(timeout=15.0)
                        chunk = f"data: {json.dumps(msg)}\n\n".encode("utf-8")
                    except queue.Empty:
                        chunk = b": keepalive\n\n"
                    self.wfile.write(chunk)
                    self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError, OSError):
                pass
            finally:
                HUB.unsubscribe(q)
            return
        self._serve_static_with_range(head_only=False)

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/notes":
            length = int(self.headers.get("Content-Length", "0") or "0")
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                payload = json.loads(raw.decode("utf-8"))
            except Exception:
                self._send_json({"ok": False, "error": "bad json"}, code=400)
                return
            self._send_json(update_custom_note(payload.get("slideId"), payload.get("text"), bool(payload.get("reset"))))
            return
        if parsed.path == "/api/cmd":
            length = int(self.headers.get("Content-Length", "0") or "0")
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                payload = json.loads(raw.decode("utf-8"))
            except Exception:
                self._send_json({"ok": False, "error": "bad json"}, code=400)
                return
            self._send_json(HUB.handle_cmd(payload))
            return
        self._send_json({"ok": False, "error": "not found"}, code=404)


class ThreadingHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def bind_server(start_port):
    for port in list(range(start_port, start_port + 25)) + [0]:
        try:
            srv = ThreadingHTTPServer(("0.0.0.0", port), DeckHandler)
            return srv, srv.server_address[1]
        except OSError:
            continue
    raise RuntimeError("Could not bind any local port")


def open_browser(url):
    if sys.platform == "darwin":
        chrome = Path("/Applications/Google Chrome.app")
        if chrome.exists():
            subprocess.Popen(["open", "-a", "Google Chrome", url], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            return
        subprocess.Popen(["open", url], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    else:
        webbrowser.open(url)


def main():
    global SERVER_PORT
    ap = argparse.ArgumentParser(description="Mason Best Man Speech — Local Offline Server")
    ap.add_argument("--port", type=int, default=8765)
    ap.add_argument("--open", action="store_true", help="Open TV presentation in browser")
    args = ap.parse_args()

    srv, SERVER_PORT = bind_server(args.port)
    ip = detect_lan_ip()
    tv_url = f"http://127.0.0.1:{SERVER_PORT}/index.html?remote_setup=1"
    phone_url = f"http://{ip}:{SERVER_PORT}/remote.html"

    print("\n============================================================")
    print("  MASON'S BEST MAN SPEECH — OFFLINE PRESENTATION SERVER")
    print("============================================================")
    print(f"  TV / Mac URL   :  {tv_url}")
    print(f"  iPhone Remote  :  {phone_url}")
    print("------------------------------------------------------------")
    print("  Keep this window open during the speech.")
    print("  Press Ctrl+C when finished to stop the server.")
    print("============================================================\n", flush=True)

    if args.open:
        threading.Timer(0.35, open_browser, args=(tv_url,)).start()

    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped. Have a brilliant speech!")
        srv.server_close()


if __name__ == "__main__":
    main()
