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
  danNamRecon:    { src: 'assets/photos/dan-nam-reconstruction.jpg', pos: '50% 50%' },
  heartfelt:      { src: 'assets/photos/heartfelt.jpg', pos: '50% 45%' }, // slide 5 - SUPPLIED: festive family photo (portrait frame) (in place) (portrait 3:4)
  daNams:         { src: 'assets/photos/da-nams-bed.jpg', pos: '50% 55%' }, // slide 2 - SUPPLIED: toddler Mason upside down mid-laugh - "Da nams on the bed" (deliberately upside down) (portrait 3:4)
  titleKids:      { src: 'assets/photos/title-kids.jpg', pos: '50% 45%' }, // slide 1 - SUPPLIED: three kids on the stairs (title photo) (landscape ~6:5)
  waterPolo:      { src: 'assets/photos/water-polo.jpg', pos: '45% 32%' }, // slide 3, 25, 26 - SUPPLIED: Mason, water polo (mid-throw) (portrait (card crops to face + ball))
  tennis:         { src: 'assets/photos/tennis-card.jpg', pos: '55% 40%' }, // slide 3 - SUPPLIED: Mason, tennis forehand (cropped from tennis.jpg) (portrait (card crops))
  highHeels:      'assets/photos/high-heels.jpg',              // slide 28 - Still: Mason in a floral dress and heels (portrait 9:16)
  waterloo:       'assets/photos/waterloo-trumpet.jpg',        // slide 52 - Still: Mason, solo voice trumpet (portrait 9:16)
  soloChoreo:     'assets/photos/solo-choreographing.jpg',     // slide 49 - Still: Mason choreographing a solo in the kitchen (portrait 9:16)
  danceInstruction:'assets/photos/dance-instruction.jpg',       // slide 49 - Still: Mason taking dance instruction in the kitchen (portrait 9:16)
  dropBall:       'assets/photos/drop-ball.jpg',               // slide 2 - British back garden with a single washing line and a football ("Drop ball in the garden") (landscape 5:4)
  moonStomp:      { src: 'assets/photos/moon-stomp.jpg', pos: '50% 30%' }, // slide 2 - WA: childhood hug, one in a dinosaur costume - illustrates "The skinhead moon stomp" (portrait 3:4)
  balletSchool:   'assets/photos/ballet-britain-card.jpg',     // slide 2, 3 - SUPPLIED: Ballet Britain logo (the ballet school) (landscape 4:3)
  astronaut:      { src: 'assets/photos/santa-delivered.jpg', pos: '50% 18%' }, // slide 3, 26 - SUPPLIED: little Mason in a Buzz Lightyear space-ranger top (astronaut) (portrait 3:4)
  footballer:     { src: 'assets/photos/footballer-card.jpg', pos: '50% 8%' }, // slide 3, 26 - SUPPLIED: three little ones in claret-and-blue kits (footballer; phone icon + top bars removed) (portrait ~4:5)
  nascar:         { src: 'assets/photos/race-car.jpg', pos: '50% 38%' }, // slide 3, 26 - SUPPLIED: toddler Mason at the wheel of a toy car (race car driver) (portrait 3:4)
  iceHockey:      { src: 'assets/photos/chart-ice-hockey.jpg', pos: '50% 28%' }, // slide 3, 23, 26 - Young Mason in a Solihull (Barons red/white/black) ice hockey kit (landscape 4:3)
  wwe:            { src: 'assets/photos/chart-wwe.jpg', pos: '50% 30%' }, // slide 3, 26 - Young Mason at home with a toy spinner championship belt (landscape 4:3)
  bikeEmpire:     { src: 'assets/photos/surrey-bike.jpg', pos: '62% 45%' }, // slide 3, 26 - SUPPLIED: the Surrey Bike Empire (Florida surrey bike, Mason steering) (landscape 4:3)
  ballet:         { src: 'assets/photos/chart-ballet.jpg', pos: '50% 82%' }, // slide 26 - WA: Mason in shorts trying on pointe shoes (portrait (cropped to the shoes))
  mugshot:        { src: 'assets/photos/mugshot.jpg', pos: '50% 6%' }, // slide 6, 8, 13 - SUPPLIED: Immie in an inflatable ballerina costume in front of the Christmas tree (prime suspect photo) (portrait 9:16 (frames crop to face + tutu))
  immieHero:      { src: 'assets/photos/immie.jpg', pos: '50% 40%' }, // slide 9 - SUPPLIED: Immie showing off her engagement ring, with Mason (character reference) (portrait 4:5)
  crazyGolf:      'assets/photos/crazy-golf.jpg',              // slide 10 - Disney's Winter Summerland Miniature Golf, WDW. Photo: sanctumsolitude, Flickr, CC BY-NC 2.0 (landscape 4:3)
  churrosPlain:   'assets/photos/churros-plain.jpg',           // slide 12 - Plain sugared churros, no sauce. Photo: Mark Mitchell, Wikimedia Commons, CC BY 2.0 (landscape 3:2)
  familySeriousness:'assets/photos/family-seriousness.jpg',      // slide 13 - SUPPLIED: family photo in the cafe mirror (cropped to the people) (landscape 4:3)
  immieNice:      'assets/photos/immie-nice.jpg',              // slide  - A lovely photo of Immie (dancing, or at the school) (landscape 4:3)
  tiktokEarly:    'assets/photos/tiktok-early.jpg',            // slide 16 - Still: early TikTok, Mason in the back row (portrait 9:16)
  tiktokMid:      'assets/photos/tiktok-mid.jpg',              // slide 16 - Still: Mason in the 80s aerobics leotard (portrait 9:16)
  tiktokNow:      'assets/photos/tiktok-now.jpg',              // slide 16 - Still: Mason & Immie sunglasses routine (portrait 9:16)
  age4Chair:      'assets/photos/age4-chair.jpg',              // slide  - Mason aged 4, white briefs, on a chair, singing (landscape 4:3)
  chocAdvert:     'assets/photos/choc-advert.jpg',             // slide  - Still from the early-2000s chocolate bar advert (landscape 16:9)
  showCostume1:   'assets/photos/show-costume-1.jpg',          // slide  - Annual show costume #1 (portrait 4:5)
  showCostume2:   'assets/photos/show-costume-2.jpg',          // slide  - Annual show costume #2 (portrait 4:5)
  showCostume3:   'assets/photos/show-costume-3.jpg',          // slide  - Annual show costume #3 (portrait 4:5)
  jackFrost:      'assets/photos/jack-frost.jpg',              // slide  - SUPPLIED: Jack Frost - silver zigzag costume, crown and wand (in place) (portrait 3:4)
  cricket:        'assets/photos/cricket.jpg',                 // slide 24 - Mason in full cricket whites (landscape 4:3)
  cricketTour:    'assets/photos/cricket-australia.jpg',       // slide 24 - Cricket tour of Australia (landscape 4:3)
  oxfordGown:     'assets/photos/oxford-gown.jpg',             // slide 22 - SUPPLIED: Mason in full academic gown between ivy walls (robes get zoomed) (in place) (portrait 3:4)
  oxfordDinner:   'assets/photos/oxford-dinner.jpg',           // slide 20 - SUPPLIED: formal dinner in the college dining hall (Hogwarts vibes) (in place) (portrait 3:4)
  oxfordArrival:  'assets/photos/oxford-arrival.jpg',          // slide 19 - SUPPLIED: Mason and Mum on the lawn, arriving at Oxford (in place) (portrait 3:4)
  oxfordProfessors:'assets/photos/oxford-professors.jpg',       // slide 20 - Oxford professor lecturing in a wood-panelled lecture theatre (in place) (landscape 4:3)
  oxfordAristocrats:'assets/photos/oxford-aristocrats.jpg',      // slide 20 - Oxford undergraduates in academic gowns and white bow ties on a college quad (in place) (landscape 4:3)
  oxfordBuildings:'assets/photos/oxford-buildings.jpg',        // slide 20 - Historic Gothic buildings and spires of the University of Oxford (in place) (landscape 4:3)
  hogwartsProfessor:'assets/photos/hogwarts-professor.jpg',      // slide 20 - Wizard professor in starry robes and pointed hat (in place) (landscape 4:3)
  hogwartsStudents:'assets/photos/hogwarts-students.jpg',       // slide 20 - Wizarding students in dark robes and green-and-silver ties (in place) (landscape 4:3)
  hogwartsCastle: 'assets/photos/hogwarts-castle.jpg',         // slide 20 - Gothic wizarding castle on a cliff at twilight (in place) (landscape 4:3)
  hogwartsHall:   'assets/photos/hogwarts-hall.jpg',           // slide 20 - Candlelit Great Hall banquet with floating candles (in place) (landscape 4:3)
  lipstick1:      { src: 'assets/photos/lipstick-1.jpg', pos: '50% 40%' }, // slide 28 - SUPPLIED: Mason on the 2011 rugby tour, orange cowboy hat + red lipstick (in place) (portrait 3:4)
  lipstick2:      'assets/photos/lipstick-2.jpg',              // slide 28 - OPTIONAL second lipstick photo (hidden if missing) (portrait 4:5)
  dreads1:        'assets/photos/dreads-1.jpg',                // slide 29 - The dreadlocks look #1 (portrait 4:5)
  dreads2:        'assets/photos/dreads-2.jpg',                // slide 29 - The dreadlocks look #2 (portrait 4:5)
  nineToFive:     'assets/photos/nine-to-five.jpg',            // slide 3 - Still: the 9 to 5 performance (landscape 16:9)
  hyroxOriginal:  { src: 'assets/photos/hyrox-original.jpg', pos: '50% 45%' },
  hyroxDress:     'assets/photos/hyrox-dress.jpg',             // slide 31 - Still: first frame of the Hyrox dress clip (shows until the clip plays) (portrait 9:16)
  verdictStage:   'assets/photos/verdict-stage.jpg',           // slide 41 - Mason on stage (landscape 4:3)
  verdictSchool:  'assets/photos/verdict-school.jpg',     // slide 41 - SUPPLIED: Ballet Britain logo (swap for a photo of Mason & Immie at Ballet Britain if you have one) (landscape 4:3)
  verdictPartner: 'assets/photos/verdict-partner.jpg',         // slide 41 - Mason & Immie together (landscape 4:3)
  googleCriteria: 'assets/photos/google-criteria.png',         // slide 44 - Screenshot: Google results for "most powerful man in ballet" (the criteria) (landscape ~16:9)
  phaseReluctant: 'assets/photos/phase-reluctant.jpg',         // slide 49 - Still: Phase 1, reluctant (video looks forced) (portrait 9:16)
  phaseStudent:   'assets/photos/phase-student.jpg',           // slide 49 - Still: Phase 2, student (taught by Immie) (portrait 9:16)
  phaseSoloist:   'assets/photos/phase-soloist.jpg',           // slide 49 - Still: Phase 3, soloist (dancing alone) (portrait 9:16)
  costumeDetective:{ src: 'assets/photos/costume-detective.jpg', pos: '50% 62%' }, // slide 27 - WA: detective costume (deerstalker, pipe, moustache) (portrait 9:16)
  costumeHorse:   { src: 'assets/photos/costume-horse.jpg', pos: '50% 35%' }, // slide 27 - WA: inflatable horse costume (portrait 3:4)
  costumeBeard:   { src: 'assets/photos/costume-beard.jpg', pos: '50% 30%' }, // slide 27 - WA: wig and beard (portrait 9:16)
  hyroxSled:      'assets/photos/hyrox-sled.jpg',              // slide 30 - Still: Mason on the Hyrox sled pull (portrait 9:16)
  santaBallet:    { src: 'assets/photos/chart-ballet.jpg', pos: '50% 50%' }, // slide  - WA: Mason in shorts trying on pointe shoes (full frame, Santa payoff) (portrait 5:7)
  dearSanta:      'assets/photos/dear-santa.jpg',              // slide 15 - SUPPLIED: Mason's letter to Santa (WA photo 03) (portrait 3:4)
  voiceTrumpets:  'assets/photos/voice-trumpets.jpg',          // slide 4 - Still: Mason & Immie, voice trumpets (portrait 9:16)
  jumpPhoto:      { src: 'assets/photos/jump.jpg', pos: '50% 21%' }, // slide 49 - SUPPLIED: Mason mid-air split leap, studio (cropped to the full leap) (portrait 3:4, shown 3:2)
  jgJumper:       'assets/photos/jg-jumper.jpg',               // slide 32 - SUPPLIED: Mason in Josh's school quarter-zip, initials J.G. (in place) (portrait 3:4)
  masonLetter:    'assets/photos/mason-letter.jpg',            // slide 53 - SUPPLIED: Mason's childhood letter to Josh (final slide, already in place) (portrait 3:4)
};

const VIDEOS = {
  // A video takes priority over the photo with the same key, if the file exists.
  // sound: true = plays with sound (starts on the click that reveals it); loop: false = plays once.
  moonStomp:      'assets/videos/moon-stomp.mp4',              // slide 2 - The skinhead moon stomp in action (optional) (landscape)
  tiktokEarly:    { src: 'assets/videos/tiktok-early.mp4', sound: true }, // slide 16 - WA clip 34: TikTok, Mason dancing in the back row (sound on while zoomed) (portrait 9:16)
  tiktokMid:      { src: 'assets/videos/tiktok-mid.mp4', sound: true }, // slide 16 - WA clip 36: Mason in a full 80s aerobics leotard (sound on while zoomed, editor UI cropped) (portrait 9:16)
  tiktokNow:      { src: 'assets/videos/tiktok-now.mp4', sound: true }, // slide 16 - WA clip 41: Mason & Immie, the sunglasses routine (sound on while zoomed) (portrait 9:16)
  voiceTrumpets:  { src: 'assets/videos/voice-trumpets.mp4', sound: true, loop: false }, // slide 4 - WA clip 40: Mason & Immie's voice-trumpet bugle call, the mock memorial (sound, 24 s) (portrait 9:16)
  hyroxSled:      'assets/videos/hyrox-sled.mp4',              // slide 30 - WA clip 18: Mason on the Hyrox sled pull (portrait 9:16)
  danNamRecon:    { src: 'assets/videos/dan-nam-reconstruction.mp4', sound: true, loop: false }, // slide 18 - SUPPLIED: Cartoon crime-reconstruction clip synced to Nanny Glor audio (12 s, sound on while zoomed) (landscape 4:3)
  chocAdvert:     { src: 'assets/videos/choc-advert.mp4', sound: true, loop: false }, // slide  - The early-2000s chocolate bar advert the song came from (landscape 16:9)
  hyroxOriginal:  { src: 'assets/videos/hyrox-original.mp4', sound: true, loop: false },
  hyroxDress:     { src: 'assets/videos/hyrox-dress.mp4', sound: true, loop: false }, // slide 31 - LOCKED: Mason Hyrox dress clip with song (supplied, already in place) (portrait 384x736)
  nineToFive:     { src: 'assets/videos/nine-to-five.mp4', sound: true, loop: false }, // slide 3 - SUPPLIED: Mason, Lily and Dad sing Dolly Parton's 9 to 5 (full clip from 0:00, 57 s, sound) (landscape 16:9)
  highHeels:      { src: 'assets/videos/high-heels.mp4', sound: true, loop: false },              // slide 28 - SUPPLIED: Mason in a floral dress and heels, walking up to the house (trimmed 3-15 s, muted) (portrait 9:16)
  waterloo:       { src: 'assets/videos/waterloo-trumpet.mp4', sound: true, loop: false }, // slide 52 - SUPPLIED: Mason solo voice-trumpets ABBA's Waterloo (callback to slide 5, 19.6 s, sound) (portrait 9:16)
  soloChoreo:     { src: 'assets/videos/solo-choreographing.mp4', sound: true, loop: false }, // slide 49 - SUPPLIED: Mason choreographing his own solo dance (trimmed 4-31.6 s, sound) (portrait 9:16)
  danceInstruction:{ src: 'assets/videos/dance-instruction.mp4', sound: true, loop: false }, // slide 49 - SUPPLIED: Mason taking dance instruction in the kitchen (trimmed 13-42 s, sound) (portrait 9:16)
  phaseReluctant: 'assets/videos/phase-reluctant.mp4',         // slide 49 - WA clip 24: teen in football kit attempting ballet (portrait 9:16)
  phaseStudent:   'assets/videos/phase-student.mp4',           // slide 49 - WA clip 33: in the studio at the barre (portrait 9:16)
  phaseSoloist:   'assets/videos/phase-soloist.mp4',           // slide 49 - WA clip 35: arabesques in the living room, unprompted (portrait 9:16)
};

const AUDIO = {
  nannyGlor:      { src: 'assets/audio/nanny-glor.m4a', loop: false }, // slide  - Nanny Glor voice note, the dan nam song from memory (12 s; plays once on its click, sound on)
  walkUp:         { src: 'assets/audio/walk-up.m4a', loop: true }, // slide 50 - Walk-up song: "6 In the Morning" (the Hyrox Instagram song). Starts on the confetti click, loops, fades out on leaving
};

// Radar chart ("Mason vs the competition"). ALL VALUES ARE PLACEHOLDERS (0 to max).
// Replace the axis names with the criteria from the real Google screenshot. Lowest Mason value gets the "weakest point" ring.
const CHARTS = {
  radar: {
    axes:        ['Influence', 'Business', 'Showmanship', 'Costumes', 'Enthusiasm', 'Dancing'],
    competition: [9, 8, 7, 5, 7, 10],
    mason:       [4, 6, 10, 10, 10, 3],
    max: 10,
  },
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
  // v15: ASSET_V cache-busts every media URL so a phone never pairs a new page with old cached files
  const ASSET_V = '45';
  const entry = (v) => {
    if (v == null) return null;
    const o = Object.assign({}, typeof v === 'string' ? { src: v } : v);
    if (o.src && !/^(data:|blob:|https?:)/.test(o.src)) o.src += (o.src.indexOf('?') < 0 ? '?' : '&') + 'v=' + ASSET_V;
    return o;
  };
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
  /* ---------- v15 photo loader: queued, nearest-first, with retries ---------- */
  const photoQueue = []; let photoActive = 0;
  const slideOf = (el) => slides.indexOf(el.closest('.slide'));
  function pumpPhotos() {
    while (photoActive < 4 && photoQueue.length) {
      photoQueue.sort((x, y) => Math.abs(slideOf(x.fig) - cur) - Math.abs(slideOf(y.fig) - cur));
      const job = photoQueue.shift(); photoActive++;
      const img = new Image();
      img.alt = job.fig.dataset.label || '';
      if (job.p.pos) img.style.objectPosition = job.p.pos;
      let done = false;
      const finish = (ok) => {
        if (done) return; done = true; clearTimeout(job.t); photoActive--;
        if (ok) { job.fig.classList.add('loaded'); job.fig.classList.remove('img-failed'); }
        else {
          img.remove();
          if (job.n < 6) { job.n++; setTimeout(() => { photoQueue.push(job); pumpPhotos(); }, 600 * job.n); }
          else job.fig.classList.add('img-failed');
        }
        pumpPhotos();
      };
      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      job.t = setTimeout(() => { if (!img.complete) { img.src = ''; finish(false); } }, 20000);   // stalled request
      img.src = job.p.src + (job.n ? '&r=' + job.n : '');
      job.media.insertBefore(img, job.media.querySelector('video'));
    }
  }
  function retryFailedPhotos() {   // when a slide comes up, give any photo that gave up one more go
    slides[cur] && slides[cur].querySelectorAll('figure.img-failed').forEach((fig) => {
      fig.classList.remove('img-failed');
      const pk = fig.dataset.photo; const p = entry(pk ? PHOTOS[pk] : null);
      if (p && p.src) { photoQueue.push({ fig, media: fig.querySelector('.media'), p, n: 3 }); }
    });
    pumpPhotos();
  }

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

      // v15: photos load through a small queue (nearest slides first, 4 at a time) and a failed request is
      // retried. v14 fired every photo + clip request at once and dropped an image for good after one failure,
      // so on an iPhone over mobile data a fresh load (e.g. a new ?v= link) could leave every photo grey.
      if (p && p.src) photoQueue.push({ fig, media, p, n: 0 });
      if (v && v.src) {
        const vid = document.createElement('video');
        vid.muted = !v.sound; vid.loop = v.loop !== false;
        if (v.sound) vid.dataset.sound = '1'; vid.playsInline = true; vid.preload = 'metadata';
        // iOS Safari: inline playback + muted attribute are required for autoplay; anything else starts on the next tap
        vid.setAttribute('playsinline', ''); vid.setAttribute('webkit-playsinline', '');
        if (!v.sound) vid.setAttribute('muted', '');
        if (v.pos) vid.style.objectPosition = v.pos;
        vid.addEventListener('loadeddata', () => { fig.classList.add('loaded', 'has-video'); syncVideos(); }, { once: true });
        vid.addEventListener('error', () => { vid.remove(); }, { once: true });
        vid.src = v.src;
        media.appendChild(vid);
      }
    });
  }

  // A video/audio plays when its slide is on screen AND its build has been reached:
  // data-play="k" on the figure, else the build of the nearest [data-b] ancestor, else straight away.
  function playAt(m) {
    const host = m.closest('[data-play]');
    if (host) return +host.dataset.play;
    const b = m.closest('[data-b]');
    return b ? +b.dataset.b : 0;
  }
  /* ---------- audio cues: <span data-audio="key"> ---------- */
  function initAudio() {
    document.querySelectorAll('[data-audio]').forEach((el) => {
      const a = entry(typeof AUDIO !== 'undefined' ? AUDIO[el.dataset.audio] : null);
      if (!a || !a.src) return;
      const au = document.createElement('audio');
      au.preload = 'auto'; au.dataset.sound = '1'; au.loop = !!a.loop;
      au.addEventListener('error', () => au.remove(), { once: true });
      au.src = a.src;
      el.appendChild(au);
    });
  }

  /* ---------- radar chart (values in CHARTS config at the top) ---------- */
  function initCharts() {
    if (typeof CHARTS === 'undefined') return;
    document.querySelectorAll('svg[data-chart="radar"]').forEach((svg) => {
      const c = CHARTS.radar, n = c.axes.length, cx = +svg.dataset.cx, cy = +svg.dataset.cy, R = +svg.dataset.r;
      const NS = 'http://www.w3.org/2000/svg';
      const pt = (k, v) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n, r = R * v / c.max; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
      const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); (parent || svg).appendChild(e); return e; };
      const g = mk('g', { class: 'rd-grid' });
      for (let ring = 1; ring <= 5; ring++) mk('polygon', { points: c.axes.map((_, k) => pt(k, c.max * ring / 5).join(',')).join(' ') }, g);
      c.axes.forEach((name, k) => {
        const [x, y] = pt(k, c.max); mk('line', { x1: cx, y1: cy, x2: x, y2: y }, g);
        const [lx, ly] = pt(k, c.max * 1.17);
        const t = mk('text', { x: lx, y: ly + 12, class: 'rd-label', 'text-anchor': Math.abs(lx - cx) < 20 ? 'middle' : (lx > cx ? 'start' : 'end') });
        t.textContent = name;
      });
      const poly = (vals, cls, b) => {
        const p = mk('polygon', { points: vals.map((v, k) => pt(k, v).join(',')).join(' '), class: cls, 'data-b': b });
        p.style.transformOrigin = cx + 'px ' + cy + 'px';
      };
      poly(c.competition, 'rd-comp', 1);
      poly(c.mason, 'rd-mason', 2);
      let w = 0; c.mason.forEach((v, k) => { if (v < c.mason[w]) w = k; });
      const [wx, wy] = pt(w, c.mason[w]);
      const ring = mk('circle', { cx: wx, cy: wy, r: 34, class: 'rd-weak', 'data-b': 3 });
      ring.style.transformOrigin = wx + 'px ' + wy + 'px';
      const [lx, ly] = pt(w, c.max * 1.17);
      const hl = mk('text', { x: lx, y: ly + 12, class: 'rd-label rd-weak-label', 'data-b': 3, 'text-anchor': Math.abs(lx - cx) < 20 ? 'middle' : (lx > cx ? 'start' : 'end') });
      hl.textContent = c.axes[w];
    });
  }

  let syncGen = 0;
  let audioCtx = null;

  function isMediaWanted(v, slideIdx) {
    if (slideIdx !== cur) return false;
    const stopHost = v.closest('[data-stop]');
    return step >= playAt(v) && !(stopHost && step >= +stopHost.dataset.stop);
  }

  function killMedia(v) {
    if (v._fade) { cancelAnimationFrame(v._fade); v._fade = null; }
    delete v.dataset.wantSound;
    delete v.dataset.retry;
    try { v.pause(); } catch (e) {}
    v.muted = true;
    try { if (v.currentTime > 0) v.currentTime = 0; } catch (e) {}
  }

  function syncVideos() {
    const gen = ++syncGen;
    if (typeof retryFailedPhotos === 'function') retryFailedPhotos();
    slides.forEach((s, i) => s.querySelectorAll('video, audio').forEach((v) => {
      if (v.tagName === 'VIDEO') {
        const near = i >= cur - 1 && i <= cur + 3; // v44: warm current + next 3 slides ahead (and 1 behind)
        if (near) {
          if (v.preload !== 'auto') v.preload = 'auto';
          if (v.readyState === 0 && !v.dataset.loadKick) {
            v.dataset.loadKick = '1';
            v.muted = true;
            try { v.load(); } catch (e) {}
          }
        } else if (v.preload !== 'metadata') {
          v.preload = 'metadata';
        }
      }
      const want = isMediaWanted(v, i);
      if (want) {
        if (v._fade) { cancelAnimationFrame(v._fade); v._fade = null; v.volume = 1; }
        const fig = v.closest('figure.mute-settled');
        if (fig && v.tagName === 'VIDEO') {
          v.muted = !(zq ? zq.list[zq.i] === fig : playAt(v) === step);
          v.volume = 1;
        } else if (v.dataset.sound && v.tagName === 'VIDEO') {
          v.muted = false;
          v.volume = 1;
        } else if (v.tagName === 'AUDIO') {
          v.muted = false;
          v.volume = 1;
        }
        if (v.paused && !v.ended) {
          const pr = v.play();
          if (pr && pr.then) {
            pr.then(() => {
              // Guard against in-flight play() resolving after the user moved slides/steps
              if (syncGen !== gen || !isMediaWanted(v, i)) killMedia(v);
            }, () => {
              if (syncGen !== gen || !isMediaWanted(v, i)) { killMedia(v); return; }
              // autoplay with sound refused (no tap/key yet): play muted, show clear pill, unmute on next tap/key
              if (v.dataset.sound && !v.muted && v.tagName === 'VIDEO') {
                v.muted = true; v.dataset.wantSound = '1';
                if (typeof showSoundPill === 'function') showSoundPill();
                const pr2 = v.play();
                if (pr2 && pr2.then) pr2.then(() => { if (syncGen !== gen || !isMediaWanted(v, i)) killMedia(v); }, () => {});
              } else if (v.tagName === 'AUDIO') {
                v.dataset.retry = '1';
                if (typeof showSoundPill === 'function') showSoundPill();
              }
            });
          }
        }
      } else {
        // v38: ALWAYS forcefully pause, mute, and rewind any non-wanted video or audio (zero early-audio leaks!)
        killMedia(v);
      }
    }));
  }

  // Floating pill shown ONLY if browser autoplay policy blocks sound before first click
  let soundPill = null;
  function showSoundPill() {
    if (!soundPill) {
      soundPill = document.createElement('button');
      soundPill.id = 'sound-pill';
      soundPill.type = 'button';
      soundPill.textContent = '🔇 Click or tap anywhere to enable sound';
      soundPill.style.cssText = 'position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:9500;background:#c62828;color:#fff;border:2px solid #fff;border-radius:999px;padding:12px 24px;font:800 16px/1 system-ui,-apple-system,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.45);cursor:pointer';
      soundPill.addEventListener('click', (ev) => { ev.stopPropagation(); unlockAudio(); });
      document.body.appendChild(soundPill);
    }
    soundPill.style.display = 'block';
  }
  function hideSoundPill() { if (soundPill) soundPill.style.display = 'none'; }

  // v38 Autoplay unlock: unlock document audio policy via Web Audio ONLY + resume ONLY currently-wanted media on the active slide.
  // NEVER calls .play() on inactive/future slides (which caused preload='auto' 1-2 slides ahead to play audio prematurely!).
  function unlockAudio() {
    hideSoundPill();
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
        const buf = audioCtx.createBuffer(1, 1, 22050);
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.connect(audioCtx.destination);
        src.start(0);
      }
    } catch (e) {}
    const activeSlide = slides[cur];
    if (!activeSlide) return;
    activeSlide.querySelectorAll('video, audio').forEach((el) => {
      if (!isMediaWanted(el, cur)) return;
      delete el.dataset.wantSound;
      delete el.dataset.retry;
      const fig = el.closest('figure.mute-settled');
      if (fig && el.tagName === 'VIDEO') {
        el.muted = !(zq ? zq.list[zq.i] === fig : playAt(el) === step);
      } else if (el.dataset.sound || el.tagName === 'AUDIO') {
        el.muted = false;
      }
      el.volume = 1;
      if (el.paused && !el.ended) {
        const gen = syncGen;
        const pr = el.play();
        if (pr && pr.then) pr.then(() => { if (syncGen !== gen || !isMediaWanted(el, cur)) killMedia(el); }, () => {});
      }
    });
  }
  ['pointerdown', 'touchend', 'keydown', 'click'].forEach((ev) => document.addEventListener(ev, unlockAudio, true));

  /* ---------- rendering ---------- */
  function setBuildClasses(el, n) {
    const max = parseInt(el.dataset.builds || '0', 10);
    for (let k = 1; k <= max; k++) el.classList.toggle('b' + k, k <= n);
    // generic builds: data-b="k" appears at click k, data-bout="k" disappears at click k
    el.querySelectorAll('[data-b]').forEach((x) => x.classList.toggle('on', n >= +x.dataset.b));
    el.querySelectorAll('[data-bout]').forEach((x) => x.classList.toggle('off', n >= +x.dataset.bout));
  }
  function instantly(el, fn) {
    el.classList.add('instant');
    fn();
    void el.offsetWidth; // flush styles so nothing animates
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('instant')));
  }


  /* ---------- zoom-to-fit media reveals (v11) ----------
     Every photo/video reveal first zooms to (nearly) full screen over a dimmed slide; the next click settles it
     back into place (FLIP-style, via the CSS translate/scale properties, so the element's own transform is untouched
     and videos keep playing). Several media on one click zoom one at a time in reading order.
     Toggle: Z key (remembered in this browser), or ?zoom=0 / ?zoom=1 in the URL, or ZOOM_DEFAULT below. */
  const ZOOM_DEFAULT = true;
  const ZOOM_MARGIN = 36;        // stage px kept clear around a zoomed item
  const ZOOM_MIN_GAIN = 1.2;     // items already this close to full screen are not zoomed
  let zoomOn = ZOOM_DEFAULT;
  try {
    const q = new URLSearchParams(location.search).get('zoom');
    const ls = localStorage.getItem('deckZoom');
    if (q !== null) zoomOn = q !== '0'; else if (ls !== null) zoomOn = ls === '1';
  } catch (e) {}
  let zq = null;   // { list: [elements], i: index currently zoomed }
  const ZT = 'translate .6s cubic-bezier(.2,.8,.2,1), scale .6s cubic-bezier(.2,.8,.2,1), opacity .35s ease, transform .45s ease, filter .3s ease';
  function revealBuild(f, slide) {
    if (f.dataset.z != null) return +f.dataset.z;
    const b = f.closest('[data-b]');
    return b && slide.contains(b) ? +b.dataset.b : 0;
  }
  function zoomTargets(i, k) {
    const slide = slides[i], out = [];
    slide.querySelectorAll('figure.photo, .zm').forEach((f) => {
      if (f.closest('.notes') || f.closest('[data-nozoom]')) return;
      if (revealBuild(f, slide) !== k) return;
      if (f.matches('figure.photo') && !f.classList.contains('loaded')) return;   // grey placeholder (or not loaded yet): skip
      const bo = f.closest('[data-bout]');
      if (bo && slide.contains(bo) && k >= +bo.dataset.bout) return;
      let t = f;   // zoom the outermost clipping box so nothing gets cut off
      for (let p = f.parentElement; p && p !== slide; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (cs.overflow !== 'visible' || cs.overflowX !== 'visible' || cs.overflowY !== 'visible') t = p;
      }
      if (getComputedStyle(t).display === 'none' || t.offsetWidth < 60 || t.offsetHeight < 60) return;
      const gain = Math.min((1920 - 2 * ZOOM_MARGIN) / t.offsetWidth, (1080 - 2 * ZOOM_MARGIN) / t.offsetHeight);
      if (gain < ZOOM_MIN_GAIN) return;
      if (!out.includes(t)) out.push(t);
    });
    const pos = (t) => { let x = 0, y = 0; for (let e = t; e && e !== slide; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x, y]; };
    out.forEach((t) => { t._zp = pos(t); });
    out.sort((a, b) => (Math.abs(a._zp[1] - b._zp[1]) > 160 ? a._zp[1] - b._zp[1] : a._zp[0] - b._zp[0]));
    return out;
  }
  function topOf(t) { let e = t; while (e.parentElement && !e.parentElement.classList.contains('slide')) e = e.parentElement; return e; }
  function dimOf(slide) {
    let d = slide.querySelector(':scope > .zoom-dim');
    if (!d) { d = document.createElement('div'); d.className = 'zoom-dim'; slide.appendChild(d); }
    return d;
  }
  function zoomIn(t) {
    const slide = t.closest('.slide');
    clearTimeout(t._zt);
    const [x, y] = t._zp || [0, 0], w = t.offsetWidth, h = t.offsetHeight;
    const k = Math.min((1920 - 2 * ZOOM_MARGIN) / w, (1080 - 2 * ZOOM_MARGIN) / h);
    const top = topOf(t);
    top.style.setProperty('z-index', '91', 'important');
    if (top !== t && getComputedStyle(top).position === 'static') top.style.position = 'relative';
    t.style.setProperty('transition', ZT, 'important');
    t.style.setProperty('transform-origin', '50% 50%', 'important');
    t.classList.add('zoomed');
    if (t.classList.contains('mute-settled')) t.querySelectorAll('video').forEach((v) => { v.muted = false; v.play().catch(() => {}); });
    t.style.translate = (960 - (x + w / 2)) + 'px ' + (540 - (y + h / 2)) + 'px';
    t.style.scale = String(k);
    dimOf(slide).classList.add('on');
  }
  function zoomOut(t, instant) {
    clearTimeout(t._zt);
    const top = topOf(t);
    const done = () => {
      t.style.removeProperty('transition'); t.style.removeProperty('transform-origin');
      top.style.removeProperty('z-index'); t.classList.remove('zoomed');
    };
    if (instant) t.style.setProperty('transition', 'none', 'important');
    if (t.classList.contains('mute-settled')) t.querySelectorAll('video').forEach((v) => { v.muted = true; });
    t.style.translate = ''; t.style.scale = '';
    if (instant) done(); else { top.style.setProperty('z-index', '92', 'important'); t._zt = setTimeout(done, 650); }
  }
  function clearZoom(instant) {
    if (!zq) return;
    const z = zq; zq = null;
    if (z.list[z.i]) zoomOut(z.list[z.i], instant);
    slides.forEach((sl) => { const d = sl.querySelector(':scope > .zoom-dim'); if (d) d.classList.remove('on'); });
  }
  // start zooming the media revealed at (cur, step); fromEnd = arriving backwards (zoom the last one)
  function startZoom(fromEnd, delay) {
    if (!zoomOn) return false;
    const list = zoomTargets(cur, step);
    if (!list.length) return false;
    zq = { list, i: fromEnd ? list.length - 1 : 0, slide: cur, step };
    const z = zq;
    setTimeout(() => { if (zq === z) zoomIn(z.list[z.i]); }, delay || 0);
    renderNotes();
    return true;
  }
  function zoomStep(dir) {   // returns true if the click was used by the zoom
    if (!zq) return false;
    const z = zq;
    if (dir > 0) {
      zoomOut(z.list[z.i]);
      if (z.i + 1 < z.list.length) { z.i++; zoomIn(z.list[z.i]); }
      else { zq = null; dimOf(slides[cur]).classList.remove('on'); }
    } else {
      zoomOut(z.list[z.i]);
      if (z.i > 0) { z.i--; zoomIn(z.list[z.i]); }
      else { zq = null; dimOf(slides[cur]).classList.remove('on'); return false; }   // fall through: undo the reveal
    }
    renderNotes();
    return true;
  }
  function toggleZoom() {
    zoomOn = !zoomOn;
    try { localStorage.setItem('deckZoom', zoomOn ? '1' : '0'); } catch (e) {}
    if (!zoomOn) clearZoom();
    gotoEl.textContent = 'Zoom-in on reveals: ' + (zoomOn ? 'ON' : 'OFF');
    gotoEl.classList.remove('hidden');
    clearTimeout(gotoTimer); gotoTimer = setTimeout(() => gotoEl.classList.add('hidden'), 1400);
    renderNotes();
  }
  window.deckZoomState = () => ({ on: zoomOn, zoomed: !!zq, i: zq ? zq.i : -1, n: zq ? zq.list.length : 0, slide: cur + 1, step });

  function show(i, s, opts) {
    opts = opts || {};
    clearZoom(true);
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
    if (zoomStep(1)) return;
    if (step < buildsOf(cur)) { show(cur, step + 1); startZoom(false, 30); }
    else if (cur < total - 1) { show(cur + 1, 0); startZoom(false, 90); }
  }
  function prev() {
    if (zq) { if (zoomStep(-1)) return; }
    else if (!(cur === 0 && step === 0) && startZoom(true, 0)) return;   // reverse the settle: re-zoom the last item revealed on this click
    if (step > 0) show(cur, step - 1);
    else if (cur > 0) show(cur - 1, buildsOf(cur - 1), { instant: true });
  }
  function nextSlide() { if (cur < total - 1) show(cur + 1, 0); }

  /* ---------- presenter notes (Edit mode + disk/localStorage persistence) ---------- */
  const NOTES_LS = 'bms_custom_notes_v1';
  let customNotes = {};
  let notesEditing = false;
  try { customNotes = JSON.parse(localStorage.getItem(NOTES_LS) || '{}') || {}; } catch (_) {}

  function slideIdOf(i) {
    const toks = Array.from(slides[i].classList).filter((t) => !['slide', 'gen', 'dark', 'wide-clip', 'active'].includes(t) && !/^b\d+$/.test(t));
    return toks[0] || ('slide-' + (i + 1));
  }
  function htmlToPlain(htmlStr) {
    const d = document.createElement('div');
    d.innerHTML = htmlStr || '';
    const ps = d.querySelectorAll('p');
    if (!ps.length) return (d.textContent || '').trim();
    return Array.from(ps).map((p) => {
      const ck = p.querySelector('b.ck');
      const num = ck ? ck.textContent.trim() : '';
      if (ck) ck.remove();
      const txt = p.innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '');
      const dec = document.createElement('textarea');
      dec.innerHTML = txt;
      return (num !== '' ? '[' + num + '] ' : '') + dec.value.trim();
    }).join('\n\n');
  }
  function plainToHtml(txt) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return String(txt || '').split(/\n\s*\n/).filter((b) => b.trim()).map((blk) => {
      const m = /^\[(\d+)\]\s*([\s\S]*)$/.exec(blk.trim());
      if (m) return '<p><b class="ck">' + m[1] + '</b> ' + esc(m[2]).replace(/\n/g, '<br>') + '</p>';
      return '<p>' + esc(blk.trim()).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }
  if (location.protocol !== 'file:') {
    fetch('/api/notes', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (d && typeof d === 'object') { customNotes = Object.assign({}, customNotes, d); try { localStorage.setItem(NOTES_LS, JSON.stringify(customNotes)); } catch (_) {} renderNotes(); }
    }).catch(() => {});
    window.addEventListener('bms-notes-updated', (ev) => {
      if (ev.detail && typeof ev.detail === 'object') { customNotes = ev.detail; try { localStorage.setItem(NOTES_LS, JSON.stringify(customNotes)); } catch (_) {} if (!notesEditing) renderNotes(); }
    });
  }
  function saveMacNote(sid, text, reset) {
    if (reset || !text || !text.trim()) delete customNotes[sid]; else customNotes[sid] = text;
    try { localStorage.setItem(NOTES_LS, JSON.stringify(customNotes)); } catch (_) {}
    if (location.protocol !== 'file:') {
      fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slideId: sid, text: reset ? null : text, reset: !!reset }) }).catch(() => {});
    }
  }
  function renderNotes() {
    if (notesEl.classList.contains('hidden')) return;
    const sid = slideIdOf(cur);
    const hasCustom = Object.prototype.hasOwnProperty.call(customNotes, sid);
    const aside = slides[cur].querySelector('.notes');
    const max = buildsOf(cur), cues = cuesOf(cur);
    const posEl = notesEl.querySelector('.n-pos');
    posEl.innerHTML = 'Slide ' + (cur + 1) + '/' + total + '  ·  click ' + step + '/' + max + (zq ? '  ·  ZOOM ' + (zq.i + 1) + '/' + zq.list.length : '') + (zoomOn ? '' : '  ·  zoom off')
      + (hasCustom ? ' <span style="background:#2e7d32;color:#fff;font-size:11px;padding:2px 7px;border-radius:99px;margin-left:6px">Edited</span>' : '')
      + ' <button type="button" id="n-edit-btn" style="margin-left:10px;background:#262b3b;color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:2px 10px;font-size:12px;font-weight:700;cursor:pointer">' + (notesEditing ? 'Editing…' : 'Edit') + '</button>';
    const eb = posEl.querySelector('#n-edit-btn');
    if (eb) eb.onclick = (ev) => { ev.stopPropagation(); notesEditing = !notesEditing; renderNotes(); };
    notesEl.querySelector('.n-next').innerHTML = zq ? (zq.i + 1 < zq.list.length ? 'Next click: zoom the next photo/clip' : 'Next click: settle the photo/clip back into place') : step < max
      ? 'Next click: ' + (cues[step] || 'build ' + (step + 1))
      : (cur < total - 1 ? 'Next click: next slide' : 'End of deck');
    const body = notesEl.querySelector('.n-body');
    if (notesEditing) {
      const curTxt = hasCustom ? customNotes[sid] : htmlToPlain(aside ? aside.innerHTML : '');
      body.innerHTML = '<div style="display:flex;gap:8px;margin-bottom:8px">'
        + '<button type="button" id="n-save" style="background:#2e7d32;color:#fff;border:0;border-radius:7px;padding:6px 14px;font-weight:800;cursor:pointer">Save</button>'
        + '<button type="button" id="n-cancel" style="background:#333;color:#ddd;border:1px solid #555;border-radius:7px;padding:6px 12px;font-weight:700;cursor:pointer">Cancel</button>'
        + (hasCustom ? '<button type="button" id="n-reset" style="margin-left:auto;background:none;color:#ff8a80;border:1px solid rgba(255,138,128,.4);border-radius:7px;padding:6px 12px;font-weight:700;cursor:pointer">Reset</button>' : '')
        + '</div><textarea id="n-ta" style="width:100%;min-height:170px;background:#11141d;color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:12px;font:16px/1.45 system-ui,-apple-system,sans-serif;resize:vertical"></textarea>';
      const ta = body.querySelector('#n-ta');
      ta.value = curTxt;
      ta.focus();
      body.querySelector('#n-save').onclick = () => { saveMacNote(sid, ta.value, false); notesEditing = false; renderNotes(); };
      body.querySelector('#n-cancel').onclick = () => { notesEditing = false; renderNotes(); };
      const rb = body.querySelector('#n-reset');
      if (rb) rb.onclick = () => { saveMacNote(sid, null, true); notesEditing = false; renderNotes(); };
      return;
    }
    body.innerHTML = hasCustom ? plainToHtml(customNotes[sid]) : (aside ? aside.innerHTML : '');
    const ps = body.querySelectorAll('p');
    if (ps.length === max + 1 && ps[step]) {
      ps[step].classList.add('now');
      notesEl.scrollTop = Math.max(0, ps[step].offsetTop - 60);
    }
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
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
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
      case 'z': case 'Z': toggleZoom(); break;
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
  initMedia(); setTimeout(pumpPhotos, 0);
  initAudio();
  initCharts();
  const m = /^#(\d+)(?:\.(\d+))?$/.exec(location.hash || '');
  show(m ? parseInt(m[1], 10) - 1 : 0, m && m[2] ? parseInt(m[2], 10) : 0, { instant: true });
  // expose a tiny API for testing
  window.deck = { next, prev, show, unlockAudio, get state() { return { slide: cur + 1, step, builds: buildsOf(cur), zoom: zq ? zq.i + 1 : 0 }; } };
})();
