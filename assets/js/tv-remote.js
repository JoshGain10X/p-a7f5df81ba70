/* TV Remote Sync + Offline QR Pairing Overlay (local server.py OR online ntfy.sh relay). */
(function () {
  'use strict';
  if (location.protocol === 'file:') return;

  const qs = new URLSearchParams(location.search);
  let mode = 'offline-checking'; // 'local' | 'online'
  let remoteUrl = '';
  let room = '';
  let phoneConnected = false;
  let lastSentKey = '';
  let sse = null;

  // Inject minimal self-contained overlay CSS
  const st = document.createElement('style');
  st.textContent = `
    #rm-fab{position:fixed;right:14px;bottom:14px;z-index:9000;background:rgba(20,20,24,.72);color:#fff;border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:7px 13px;font:700 13px/1 system-ui,-apple-system,sans-serif;cursor:pointer;opacity:.22;transition:opacity .2s,background .2s;backdrop-filter:blur(6px)}
    #rm-fab:hover,#rm-fab.conn{opacity:.9}
    #rm-fab.conn{border-color:#2ecc71}
    #rm-ov{position:fixed;inset:0;z-index:9999;background:rgba(12,13,18,.92);backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;font-family:system-ui,-apple-system,BlinkMacSystemFont,sans-serif;color:#f5f5f7;padding:24px}
    #rm-ov.open{display:flex}
    .rm-card{background:#171922;border:1px solid rgba(255,255,255,.14);border-radius:24px;max-width:860px;width:100%;padding:34px 38px;box-shadow:0 30px 90px rgba(0,0,0,.6);display:grid;grid-template-columns:280px 1fr;gap:34px;align-items:center}
    @media (max-width:740px){.rm-card{grid-template-columns:1fr;text-align:center}}
    .rm-qr-box{background:#fff;border-radius:18px;padding:14px;box-shadow:0 12px 34px rgba(0,0,0,.4)}
    .rm-qr-box svg{display:block;width:100%;height:auto}
    .rm-k{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#ff6b6b;margin-bottom:6px}
    .rm-h{font-size:30px;font-weight:900;line-height:1.12;margin:0 0 12px;color:#fff}
    .rm-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;font-size:14px;font-weight:700;background:rgba(255,193,7,.14);color:#ffd54f;border:1px solid rgba(255,193,7,.35);margin-bottom:14px}
    .rm-badge.ok{background:rgba(46,204,113,.18);color:#69f0ae;border-color:rgba(46,204,113,.5)}
    .rm-dot{width:10px;height:10px;border-radius:50%;background:currentColor}
    .rm-url{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:14px;background:#0e1017;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:10px 12px;color:#90caf9;word-break:break-all;margin-bottom:18px}
    .rm-btn{display:block;width:100%;background:#c62828;color:#fff;border:0;border-radius:14px;padding:16px 22px;font-size:18px;font-weight:900;cursor:pointer;box-shadow:0 10px 26px rgba(198,40,40,.42);transition:transform .1s,background .15s}
    .rm-btn:hover{background:#d32f2f}
    .rm-btn:active{transform:scale(.98)}
    .rm-sub{margin-top:12px;font-size:13px;color:#9ea3b0;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
    .rm-close{background:none;border:1px solid rgba(255,255,255,.22);color:#d0d4df;border-radius:8px;padding:5px 12px;font-size:13px;font-weight:600;cursor:pointer}
    .rm-close:hover{background:rgba(255,255,255,.08)}
  `;
  document.head.appendChild(st);

  // Subtle corner button + pairing overlay
  const fab = document.createElement('button');
  fab.id = 'rm-fab';
  fab.type = 'button';
  fab.title = 'Phone Remote (press R)';
  fab.textContent = 'Phone Remote (R)';
  document.body.appendChild(fab);

  const ov = document.createElement('div');
  ov.id = 'rm-ov';
  ov.innerHTML = `
    <div class="rm-card">
      <div class="rm-qr-box" id="rm-qr">Generating QR…</div>
      <div>
        <div class="rm-k" id="rm-mode">PHONE REMOTE</div>
        <h2 class="rm-h">Scan with your iPhone</h2>
        <div class="rm-badge" id="rm-badge"><span class="rm-dot"></span><span id="rm-btxt">Waiting for iPhone…</span></div>
        <div class="rm-url" id="rm-url">Detecting address…</div>
        <button class="rm-btn" id="rm-go" type="button">Unlock TV Sound &amp; Go Fullscreen</button>
        <div class="rm-sub">
          <span>Press <b>R</b> any time to toggle · <b>Esc</b> to close</span>
          <div style="display:flex;gap:8px"><button class="rm-close" id="rm-snd" type="button">🔊 Test Sound</button><button class="rm-close" id="rm-close" type="button">Dismiss</button></div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(ov);

  const qrEl = document.getElementById('rm-qr');
  const urlEl = document.getElementById('rm-url');
  const modeEl = document.getElementById('rm-mode');
  const badgeEl = document.getElementById('rm-badge');
  const btxtEl = document.getElementById('rm-btxt');

  function setConnected(ok) {
    phoneConnected = !!ok;
    badgeEl.classList.toggle('ok', phoneConnected);
    fab.classList.toggle('conn', phoneConnected);
    btxtEl.textContent = phoneConnected ? 'iPhone Connected ✓' : 'Waiting for iPhone…';
    fab.textContent = phoneConnected ? 'iPhone Connected ✓ (R)' : 'Phone Remote (R)';
  }

  function renderQR(url, label) {
    remoteUrl = url;
    urlEl.textContent = url;
    modeEl.textContent = label;
    if (window.makeQRSvg) {
      try { qrEl.innerHTML = window.makeQRSvg(url); } catch (e) { qrEl.textContent = url; }
    }
  }

  function openOverlay() { ov.classList.add('open'); }
  function closeOverlay() { ov.classList.remove('open'); }
  function toggleOverlay() { ov.classList.toggle('open'); }

  fab.addEventListener('click', (e) => { e.stopPropagation(); toggleOverlay(); });
  document.getElementById('rm-close').addEventListener('click', (e) => { e.stopPropagation(); closeOverlay(); });
  function playTestChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const now = ctx.currentTime;
      [523.25, 659.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.001, now + idx * 0.09);
        g.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.09 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.14);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.15);
      });
    } catch (_) {}
  }

  document.getElementById('rm-snd').addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.deck && window.deck.unlockAudio) window.deck.unlockAudio();
    playTestChime();
  });

  document.getElementById('rm-go').addEventListener('click', (e) => {
    e.stopPropagation();
    // 1. Unlock EVERY <video data-sound="1"> and <audio> element + play audible confirmation chime
    if (window.deck && window.deck.unlockAudio) window.deck.unlockAudio();
    playTestChime();
    // 2. Request fullscreen on TV
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch (_) {}
    closeOverlay();
  });

  // Keyboard shortcut: R toggles overlay, Esc closes overlay
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      e.stopPropagation();
      toggleOverlay();
    } else if (e.key === 'Escape' && ov.classList.contains('open')) {
      e.preventDefault();
      e.stopPropagation();
      closeOverlay();
    }
  }, true);

  function getDeckState() {
    if (!window.deck) return { slide: 1, step: 0, builds: 0, zoom: 0 };
    return window.deck.state;
  }

  function applyCommand(cmd) {
    if (!window.deck || !cmd) return;
    if (cmd.action === 'next') window.deck.next();
    else if (cmd.action === 'prev') window.deck.prev();
    else if (cmd.action === 'goto' && cmd.slide) { const st = getDeckState(); const ts = Math.max(1, Number(cmd.slide)), tk = Number(cmd.step || 0); if (st.slide !== ts || st.step !== tk) window.deck.show(ts - 1, tk); }
    pushState(true);
  }

  function pushState(force) {
    const st = getDeckState();
    const key = `${st.slide}:${st.step}:${st.builds}:${st.zoom}`;
    if (!force && key === lastSentKey) return;
    lastSentKey = key;
    if (mode === 'local') {
      fetch('/api/cmd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'state', ...st }),
      }).catch(() => {});
    } else if (mode === 'online' && room && (phoneConnected || ov.classList.contains('open'))) {
      fetch(`https://ntfy.sh/${room}-state/publish?message=${encodeURIComponent(JSON.stringify({ type: 'state', ...st, ts: Date.now() }))}`, { cache: 'no-store', mode: 'no-cors', referrerPolicy: 'no-referrer' }).catch(() => {});
    }
  }

  // Watch deck state changes (covers keyboard, mouse, and remote commands)
  setInterval(() => pushState(false), 180);

  function startLocal(info) {
    mode = 'local';
    renderQR(info.remoteUrl, '100% OFFLINE LOCAL MODE');
    setConnected(!!info.phoneConnected);
    function connect() {
      if (sse) try { sse.close(); } catch (_) {}
      sse = new EventSource('/api/events?role=tv');
      sse.onmessage = (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg.type === 'cmd') {
            setConnected(true);
            applyCommand(msg);
          } else if (msg.type === 'notes-updated' && msg.notes) {
            window.dispatchEvent(new CustomEvent('bms-notes-updated', { detail: msg.notes }));
          } else if (msg.type === 'presence') {
            setConnected(!!msg.phoneConnected);
            if (msg.phoneConnected) pushState(true);
          }
        } catch (_) {}
      };
      sse.onerror = () => {
        try { sse.close(); } catch (_) {}
        setTimeout(connect, 1500);
      };
    }
    connect();
    pushState(true);
  }

  function startOnline() {
    mode = 'online';
    room = qs.get('room') || sessionStorage.getItem('bms_room') || ('bms-' + Math.random().toString(36).slice(2, 8));
    sessionStorage.setItem('bms_room', room);
    const u = new URL('remote.html', location.href);
    u.searchParams.set('room', room);
    renderQR(u.href, 'LIVE ONLINE RELAY MODE');
    function connect() {
      if (sse) try { sse.close(); } catch (_) {}
      sse = new EventSource(`https://ntfy.sh/${room}-cmd/sse`);
      sse.onmessage = (ev) => {
        try {
          const outer = JSON.parse(ev.data);
          if (outer.event !== 'message' || !outer.message) return;
          const msg = JSON.parse(outer.message);
          if (msg.type === 'hello') {
            setConnected(true);
            pushState(true);
          } else if (msg.type === 'cmd') {
            setConnected(true);
            applyCommand(msg);
          }
        } catch (_) {}
      };
      sse.onerror = () => {
        try { sse.close(); } catch (_) {}
        setTimeout(connect, 2500);
      };
    }
    connect();
    pushState(true);
  }

  // Auto-open overlay when launched via Start-Presentation.command (?remote_setup=1)
  if (qs.get('remote_setup') === '1') openOverlay();

  // Detect local server.py vs static host (GitHub Pages)
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 1100);
  fetch('/api/info', { signal: ctrl.signal, cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((info) => { clearTimeout(t); if (info && info.mode === 'local') startLocal(info); else startOnline(); })
    .catch(() => { clearTimeout(t); startOnline(); });
})();
