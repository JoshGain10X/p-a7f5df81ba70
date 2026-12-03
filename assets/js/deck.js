/* ==========================================================================
   PHOTOS & VIDEOS — EDIT THIS BIT
   --------------------------------------------------------------------------
   Drop your files into assets/photos/ and assets/videos/ using these exact
   filenames (or change the paths here). Any file that is missing simply
   shows the grey labelled placeholder instead, so the deck always works.

   Each entry can be a plain path:          heartfelt: 'assets/photos/heartfelt.jpg'
   or an object with a crop focus point:    heartfelt: { src: 'assets/photos/heartfelt.jpg', pos: '50% 25%' }
     (pos = CSS object-position: which part of the photo to keep when it is cropped to the frame)
   Set an entry to null to force the placeholder.
   .jpg / .jpeg / .png / .webp all work — just make the path match.
   ========================================================================== */
const PHOTOS = {
  // Slides 1 & 3 — the big "innocent" title photo
  heartfelt:    'assets/photos/heartfelt.jpg',      // Josh & Mason, heartfelt (landscape works best)

  // Slide 2 — memory cards (landscape 5:4)
  daNams:       'assets/photos/da-nams.jpg',        // "Da nams on the bed"
  dropBall:     'assets/photos/drop-ball.jpg',      // "Drop ball in the garden"
  moonStomp:    'assets/photos/moon-stomp.jpg',     // "The skinhead moon stomp" (a video can replace this, see VIDEOS)
  balletSchool: 'assets/photos/ballet-school.jpg',  // "Ballet school"

  // Slide 4 — The Promising Boy chart (small landscape thumbnails)
  astronaut:    'assets/photos/chart-astronaut.jpg',
  nascar:       'assets/photos/chart-nascar.jpg',
  iceHockey:    'assets/photos/chart-ice-hockey.jpg',
  wwe:          'assets/photos/chart-wwe.jpg',
  bikeEmpire:   'assets/photos/chart-bike-empire.jpg',
  ballet:       'assets/photos/chart-ballet.jpg',   // "The Most Powerful Man in Ballet" (bigger card)

  // Slide 6 — Exhibit A mugshot (portrait 5:6)
  mugshot:      'assets/photos/mugshot.jpg',
};

const VIDEOS = {
  // A video takes priority over the photo with the same key, if the file exists.
  // Videos play muted and loop while their slide is on screen.
  // To play with sound use: moonStomp: { src: 'assets/videos/moon-stomp.mp4', sound: true }
  moonStomp:    'assets/videos/moon-stomp.mp4',     // Slide 2 — the skinhead moon stomp in action (optional)
};
/* ======================= end of config — engine below ===================== */

(function () {
  'use strict';
  const stage = document.getElementById('stage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const notesEl = document.getElementById('notes');
  const gotoEl = document.getElementById('goto');
  const total = slides.length;
  let cur = 0, step = 0, gotoBuf = null, gotoTimer = null;

  const buildsOf = (i) => parseInt(slides[i].dataset.builds || '0', 10);
  const cuesOf = (i) => (slides[i].dataset.cues || '').split('|').filter(Boolean);
  const entry = (v) => (v == null ? null : (typeof v === 'string' ? { src: v } : v));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- scale the 1920x1080 stage to the window ---------- */
  function fit() {
    const w = window.innerWidth, h = window.innerHeight;
    stage.style.setProperty('--s', Math.min(w / 1920, h / 1080));
    document.body.classList.toggle('portrait', h > w);
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 250));
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
  fit();

  /* ---------- touch device detection ---------- */
  const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 ||
    (window.matchMedia && matchMedia('(pointer: coarse)').matches);
  if (isTouch) document.body.classList.add('touch');

  /* ---------- photos / videos with placeholder fallback ---------- */
  function initMedia() {
    document.querySelectorAll('figure[data-photo],figure[data-video]').forEach((fig) => {
      const pk = fig.dataset.photo, vk = fig.dataset.video;
      const p = entry(pk ? PHOTOS[pk] : null), v = entry(vk ? VIDEOS[vk] : null);
      const media = document.createElement('div');
      media.className = 'media';
      const ph = document.createElement('div');
      ph.className = 'ph';
      ph.innerHTML = '<span class="ph-k">' + (vk ? 'PHOTO / VIDEO' : 'PHOTO') + '</span>' +
        '<span class="ph-l">' + esc(fig.dataset.label || pk) + '</span>' +
        '<span class="ph-f">' + esc(p ? p.src : 'PHOTOS.' + pk) + (v ? '<br>or ' + esc(v.src) : '') + '</span>';
      media.appendChild(ph);
      fig.insertBefore(media, fig.firstChild);

      const tryPhoto = () => {
        if (!p || !p.src) return;
        const img = new Image();
        img.alt = fig.dataset.label || '';
        img.decoding = 'async';
        if (p.pos) img.style.objectPosition = p.pos;
        img.onload = () => fig.classList.add('loaded');
        img.onerror = () => img.remove();
        img.src = p.src;
        media.appendChild(img);
      };
      if (v && v.src) {
        const vid = document.createElement('video');
        vid.muted = !v.sound; vid.loop = true; vid.playsInline = true; vid.preload = 'auto';
        // iOS Safari: inline playback + muted attribute are required for autoplay; anything else starts on the next tap
        vid.setAttribute('playsinline', ''); vid.setAttribute('webkit-playsinline', '');
        if (!v.sound) vid.setAttribute('muted', '');
        if (v.pos) vid.style.objectPosition = v.pos;
        vid.addEventListener('loadeddata', () => { fig.classList.add('loaded', 'has-video'); syncVideos(); }, { once: true });
        vid.addEventListener('error', () => { vid.remove(); tryPhoto(); }, { once: true });
        vid.src = v.src;
        media.appendChild(vid);
      } else {
        tryPhoto();
      }
    });
  }

  function syncVideos() {
    slides.forEach((s, i) => s.querySelectorAll('video').forEach((v) => {
      if (i === cur) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); }
      else { v.pause(); }
    }));
  }

  /* ---------- rendering ---------- */
  function setBuildClasses(el, n) {
    const max = parseInt(el.dataset.builds || '0', 10);
    for (let k = 1; k <= max; k++) el.classList.toggle('b' + k, k <= n);
  }
  function instantly(el, fn) {
    el.classList.add('instant');
    fn();
    void el.offsetWidth; // flush styles so nothing animates
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('instant')));
  }

  function show(i, s, opts) {
    opts = opts || {};
    i = Math.max(0, Math.min(total - 1, i));
    s = Math.max(0, Math.min(buildsOf(i), s));
    const prev = cur;
    const changing = i !== prev;
    cur = i; step = s;
    const el = slides[i];
    if (changing || opts.instant) instantly(el, () => setBuildClasses(el, s));
    else setBuildClasses(el, s);
    slides.forEach((x, k) => x.classList.toggle('active', k === i));
    if (changing) {
      // reset the slide we left once it has faded out, so it replays next time
      const old = slides[prev];
      setTimeout(() => { if (cur !== prev) instantly(old, () => setBuildClasses(old, 0)); }, 500);
    }
    syncVideos();
    try { history.replaceState(null, '', '#' + (i + 1) + (s ? '.' + s : '')); } catch (e) { /* file:// may refuse */ }
    renderNotes();
  }

  function next() {
    if (step < buildsOf(cur)) show(cur, step + 1);
    else if (cur < total - 1) show(cur + 1, 0);
  }
  function prev() {
    if (step > 0) show(cur, step - 1);
    else if (cur > 0) show(cur - 1, buildsOf(cur - 1), { instant: true });
  }
  function nextSlide() { if (cur < total - 1) show(cur + 1, 0); }

  /* ---------- presenter notes ---------- */
  function renderNotes() {
    if (notesEl.classList.contains('hidden')) return;
    const aside = slides[cur].querySelector('.notes');
    const max = buildsOf(cur), cues = cuesOf(cur);
    notesEl.querySelector('.n-pos').textContent = 'Slide ' + (cur + 1) + '/' + total + '  ·  click ' + step + '/' + max;
    notesEl.querySelector('.n-next').innerHTML = step < max
      ? 'Next click: ' + (cues[step] || 'build ' + (step + 1))
      : (cur < total - 1 ? 'Next click: next slide' : 'End of deck');
    notesEl.querySelector('.n-body').innerHTML = aside ? aside.innerHTML : '';
  }
  function toggleNotes() {
    notesEl.classList.toggle('hidden');
    const nb = document.querySelector('.tu-btn[data-act="notes"]');
    if (nb) nb.classList.toggle('on', !notesEl.classList.contains('hidden'));
    renderNotes();
  }

  /* ---------- G + number jump ---------- */
  function gotoStart() {
    gotoBuf = '';
    gotoEl.textContent = 'Go to slide: _';
    gotoEl.classList.remove('hidden');
    armGoto();
  }
  function armGoto() { clearTimeout(gotoTimer); gotoTimer = setTimeout(gotoCommit, 1500); }
  function gotoCommit() {
    clearTimeout(gotoTimer);
    const n = parseInt(gotoBuf, 10);
    gotoBuf = null;
    gotoEl.classList.add('hidden');
    if (n >= 1 && n <= total) show(n - 1, 0);
  }
  function gotoCancel() { clearTimeout(gotoTimer); gotoBuf = null; gotoEl.classList.add('hidden'); }

  /* ---------- input ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (gotoBuf !== null) {
      if (/^[0-9]$/.test(k)) { gotoBuf += k; gotoEl.textContent = 'Go to slide: ' + gotoBuf + '_'; armGoto(); e.preventDefault(); return; }
      if (k === 'Enter') { gotoCommit(); e.preventDefault(); return; }
      if (k === 'Escape' || k === 'Backspace') { gotoCancel(); e.preventDefault(); return; }
      gotoCancel();
    }
    switch (k) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Spacebar': case 'Enter':
        e.preventDefault(); if (e.shiftKey && k === 'ArrowRight') nextSlide(); else next(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace':
        e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); show(0, 0); break;
      case 'End': e.preventDefault(); show(total - 1, buildsOf(total - 1), { instant: true }); break;
      case 'n': case 'N': toggleNotes(); break;
      case 'g': case 'G': gotoStart(); break;
      case 'b': case 'B': case '.': document.body.classList.toggle('blank'); break;   // many clickers have a "blank screen" button
      case 'f': case 'F': toggleFullscreen(); break;
      case 'Escape': gotoCancel(); break;
    }
  });
  /* ---------- fullscreen (with Safari prefix; iPhone Safari has none -> button hidden) ---------- */
  const docEl = document.documentElement;
  const fsSupported = !!(docEl.requestFullscreen || docEl.webkitRequestFullscreen);
  if (!fsSupported) document.body.classList.add('no-fs');
  function toggleFullscreen() {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (!fsEl) {
      const r = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
      if (r) { const pr = r.call(docEl); if (pr && pr.catch) pr.catch(() => {}); }
    } else {
      const x = document.exitFullscreen || document.webkitExitFullscreen;
      if (x) x.call(document);
    }
  }

  /* ---------- pointer input: mouse click = next anywhere (as before);
       touch/pen: tap right 2/3 = next, tap left 1/3 = back, horizontal swipe = next/back.
       Only pointerup acts, and there is no 'click' handler, so one tap = exactly one action. ---------- */
  const isUi = (t) => !!(t && t.closest && t.closest('#touchui, #notes'));
  let down = null, lastPointerType = 'mouse';
  document.addEventListener('pointerdown', (e) => {
    lastPointerType = e.pointerType || 'mouse';
    if (lastPointerType !== 'mouse') document.body.classList.add('touch');
    if (isUi(e.target) || !e.isPrimary) { down = null; return; }
    if (lastPointerType === 'mouse' && e.button !== 0) { down = null; return; }
    down = { x: e.clientX, y: e.clientY, t: performance.now(), type: lastPointerType, id: e.pointerId };
  });
  document.addEventListener('pointercancel', () => { down = null; });
  document.addEventListener('pointerup', (e) => {
    const d = down; down = null;
    if (!d || e.pointerId !== d.id || isUi(e.target)) return;
    closeMenu();
    const dx = e.clientX - d.x, dy = e.clientY - d.y, adx = Math.abs(dx), ady = Math.abs(dy);
    if (d.type === 'mouse') { if (adx < 10 && ady < 10) next(); return; }
    if (adx >= 40 && adx > ady * 1.4) { if (dx < 0) next(); else prev(); return; }        // swipe
    if (adx < 15 && ady < 15 && performance.now() - d.t < 700) {                          // tap
      if (d.x < window.innerWidth / 3) prev(); else next();
    }
  });
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    if (lastPointerType === 'mouse') prev();   // right-click = back (long-press on touch does nothing)
  });
  // stop iOS pinch / double-tap zoom and pull-to-refresh (notes panel can still scroll)
  ['gesturestart', 'gesturechange', 'dblclick'].forEach((ev) => document.addEventListener(ev, (e) => e.preventDefault()));
  document.addEventListener('touchmove', (e) => { if (!isUi(e.target) || e.touches.length > 1) e.preventDefault(); }, { passive: false });

  /* ---------- touch corner menu ---------- */
  const tui = document.getElementById('touchui');
  function closeMenu() { tui.classList.remove('open'); }
  tui.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    e.stopPropagation();
    const act = b.dataset.act;
    if (act === 'menu') tui.classList.toggle('open');
    else if (act === 'notes') { toggleNotes(); closeMenu(); }
    else if (act === 'fullscreen') { toggleFullscreen(); closeMenu(); }
    syncVideos(); // any tap is a user gesture: lets iOS start videos that autoplay refused
  });

  // hide the mouse pointer when idle
  let idleT;
  document.addEventListener('mousemove', () => {
    document.body.classList.remove('idle');
    clearTimeout(idleT);
    idleT = setTimeout(() => document.body.classList.add('idle'), 2000);
  });

  /* ---------- start (supports #slide.build in the URL, e.g. index.html#4.6) ---------- */
  initMedia();
  const m = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash || '');
  show(m ? parseInt(m[1], 10) - 1 : 0, m && m[2] ? parseInt(m[2], 10) : 0, { instant: true });
  // expose a tiny API for testing
  window.deck = { next, prev, show, get state() { return { slide: cur + 1, step, builds: buildsOf(cur) }; } };
})();
