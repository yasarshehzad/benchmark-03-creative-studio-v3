/* ═══════════════════════════════════════════════════════════════════
   MARGINE — The Hour Between (V3)
   Vanilla ES module. No dependencies, no external requests.
   Interactions: header/active nav, reveal observer, hero tide datum,
   folio index, one-room-four-hours scrubber, 1:100 tidal section,
   dossier overlay with hash deep links, mobile menu.
   ═══════════════════════════════════════════════════════════════════ */

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pad2 = n => String(n).padStart(2, '0');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const header = $('#siteHeader');
const mainEl = $('#main');
const footerEl = $('.colophon');

/* ───────────────────────────────────────────────
   WORKS — dossier data (8 plates, 4 chapters)
   ─────────────────────────────────────────────── */
const WORKS = [
  {
    id: 'casa-anfora', no: '01', title: 'Casa Anfora',
    sub: 'A bathhouse that lets the sea decide.',
    place: 'Favignana, Sicily',
    meta: 'Favignana, Sicily · 2026 · Public bathhouse & tidal rooms',
    text: [
      'Six limestone piers hold a flat roof against the sun; beneath it, three deep arches and a long pool negotiate the daily movement of the tide. At mean water the pool mirrors the vaults, and bathers move between shade and salt without leaving the stone.',
      'In acqua alta the sea steps through the gate and the lower rooms become a saltwater grotto. Nothing here is defended. The building is drawn as a threshold, measured in metres of tide, allowed to change its mind twice a day.'
    ],
    facts: [
      ['Location', 'Favignana, Sicily'], ['Year', '2026'],
      ['Programme', 'Public bathhouse — loggia, tidal baths, reef stair'], ['Client', 'Comune di Favignana'],
      ['Area', '640 m²'], ['Status', 'Completed — first tide season']
    ],
    plates: [
      { src: 'assets/img/hero.jpg', short: 'Loggia', pos: '54% 50%', caption: 'South loggia and reflecting pool at golden hour.', alt: 'Casa Anfora, a limestone bathhouse with three deep arches and a long reflecting pool on Favignana, in warm evening light' },
      { src: 'assets/img/casa-bath.jpg', short: 'Lower bath', pos: '50% 50%', caption: 'The lower bath, looking east: the vaults half-lit by a shaft of sun.', alt: 'The vaulted lower bath at Casa Anfora, half flooded and lit by a bright shaft of sunlight through an arched window' },
      { src: 'assets/img/casa-detail.jpg', short: 'Light shaft', pos: '58% 50%', caption: 'Detail — light falling through the high window into the water.', alt: 'Detail of the high arched window and light shaft inside the lower bath at Casa Anfora' }
    ]
  },
  {
    id: 'soglia-civica', no: '02', title: 'Soglia Civica',
    sub: 'A market hall that behaves like a shaded street.',
    place: 'Palermo, Sicily',
    meta: 'Palermo, Sicily · 2025 · Civic market hall & stepped plaza',
    text: [
      'Instead of sealing the market behind a facade, twenty-eight terracotta fins turn the front of the hall into a deep, breathing screen. In the evening the low sun passes through the rhythm of the fins and writes it across the stepped plaza; inside, the market glows like a lantern.',
      'Vendors set up in the shade of the screen, not behind a door, so the civic room begins at the top of the stairs. The threshold is the architecture: a piece of city that is neither street nor interior, and belongs to everyone.'
    ],
    facts: [
      ['Location', 'Palermo, Sicily'], ['Year', '2025'],
      ['Programme', 'Civic market hall, loggia and stepped plaza'], ['Client', 'Comune di Palermo'],
      ['Area', '2,150 m²'], ['Status', 'Completed']
    ],
    plates: [
      { src: 'assets/img/soglia.jpg', short: 'Fin screen', pos: '50% 50%', caption: 'Terracotta fin screen and public stair at dusk.', alt: 'Soglia Civica market hall in Palermo with terracotta brise-soleil fins, an arched portal and broad public steps at dusk' },
      { src: 'assets/img/soglia-interior.jpg', short: 'Screen detail', pos: '50% 50%', caption: 'The fin screen at close range, evening light.', alt: 'Close detail of Soglia Civica’s terracotta fin screen and arched entrance with hanging lamps at dusk' }
    ]
  },
  {
    id: 'stanza-del-vento', no: '03', title: 'Stanza del Vento',
    sub: 'One dark room. One round window. The whole weather.',
    place: 'Pantelleria, Sicily',
    meta: 'Pantelleria, Sicily · 2024 · Cliff belvedere & sea room',
    text: [
      'A single room of volcanic tuff sits low against the wind, its only opening a 4.4-metre oculus aligned with the summer sunset. The dark stone makes a camera of the room: sea, sun and a passing sail are framed for an hour, then released.',
      'A stone bench and one terracotta urn are the entire furniture; the weather does the rest. It is the smallest public building the studio has made, and the one that keeps time most precisely.'
    ],
    facts: [
      ['Location', 'Pantelleria, Sicily'], ['Year', '2024'],
      ['Programme', 'Cliff belvedere, wind shelter, sea room'], ['Client', 'Comune di Pantelleria'],
      ['Area', '95 m²'], ['Status', 'Completed']
    ],
    plates: [
      { src: 'assets/img/stanza.jpg', short: 'Oculus', pos: '50% 50%', caption: 'The oculus at last light, with a sail on the horizon.', alt: 'Stanza del Vento: a dark volcanic stone room with a bronze-ringed round oculus framing the setting sun and a tiny sailboat' }
    ]
  },
  {
    id: 'corte-salina', no: '04', title: 'Corte Salina',
    sub: 'A white room that keeps the afternoon.',
    place: 'Favignana, Sicily',
    meta: 'Favignana, Sicily · 2024 · Courtyard house & summer kitchen',
    text: [
      'An old salt-worker’s house is reorganised around a single white courtyard, a strip of plunge pool and one very blue door. Limewash walls hold the cool of the night; a striped awning is pulled across when the sun turns west; citrus and bougainvillea do the rest.',
      'Shade is treated as a building material, measured and placed on the drawing like stone. The courtyard is never empty and never crowded: it belongs first to the family, then to the salt flats beyond the wall.'
    ],
    facts: [
      ['Location', 'Favignana, Sicily'], ['Year', '2024'],
      ['Programme', 'Courtyard house, summer kitchen'], ['Client', 'Private'],
      ['Area', '210 m²'], ['Status', 'Completed']
    ],
    plates: [
      { src: 'assets/img/corte.jpg', short: 'Courtyard', pos: '50% 50%', caption: 'Plunge pool and cobalt door in the afternoon.', alt: 'Corte Salina’s whitewashed courtyard with a plunge pool, a cobalt-blue arched door, striped awning and citrus trees' },
      { src: 'assets/img/salina-detail.jpg', short: 'Shaded corner', pos: '50% 50%', caption: 'Shade kept as a building material: cobalt, citrus and salt white.', alt: 'Closer view of Corte Salina’s courtyard: citrus trees in pots, striped awning, cobalt tiles and the edge of the plunge pool' }
    ]
  }
];

const PLATE_TOTALS = WORKS.map(w => w.plates.length);
const plateNumberFor = (workIndex, plateIndex) => PLATE_TOTALS.slice(0, workIndex).reduce((a, b) => a + b, 0) + plateIndex + 1;

/* ───────────────────────────────────────────────
   HEADER, ACTIVE NAV, REVEAL, FOLIO INDEX
   ─────────────────────────────────────────────── */
const navLinks = $$('.primary-nav a[data-nav]');
const sections = $$('[data-section]');
const worksEls = $$('.work');
const folioLinks = $$('.folio-index a');
const folioCurrent = $('#folioCurrent');
const asideOpen = $('#asideOpen');

function updateOnScroll() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 28);

  // active nav
  const probe = y + window.innerHeight * 0.4;
  let active = null;
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top + y;
    if (probe >= top) active = sec.dataset.section;
  });
  navLinks.forEach(a => {
    const on = a.dataset.nav === active;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
  });

  // folio active chapter
  if (worksEls.length) {
    let cur = worksEls[0];
    worksEls.forEach(w => {
      const top = w.getBoundingClientRect().top + y;
      if (probe >= top - 80) cur = w;
    });
    setFolioActive(cur.dataset.work);
  }
}

let folioActive = '';
function setFolioActive(id) {
  if (!id || id === folioActive) return;
  folioActive = id;
  const w = WORKS.find(x => x.id === id);
  folioLinks.forEach(a => {
    const on = a.dataset.folio === id;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  if (w) {
    folioCurrent.textContent = w.no;
    asideOpen.dataset.open = w.id;
    asideOpen.dataset.plate = '0';
    asideOpen.innerHTML = `Open chapter ${w.no} <span aria-hidden="true">↗</span>`;
  }
}

let scrollTick = false;
function onScroll() {
  if (scrollTick) return;
  scrollTick = true;
  requestAnimationFrame(() => { updateOnScroll(); scrollTick = false; });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });

/* reveal + image settle */
const revealEls = $$('.reveal, .reveal-img');
if ('IntersectionObserver' in window) {
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        revealIO.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
  revealEls.forEach(el => revealIO.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-in'));
}

/* ───────────────────────────────────────────────
   HERO — TIDE DATUM (drag on image + synced slider)
   ─────────────────────────────────────────────── */
const heroRange = $('#heroTide');
const heroWater = $('#heroWater');
const heroDatum = $('#heroDatum');
const heroDatumTag = $('#heroDatumTag');
const heroHandle = $('#heroHandle');
const heroOut = $('#heroTideOut');
const heroStatus = $('#heroTideStatus');
const heroPlate = $('#heroPlate');

const heroY = v => 86 - ((v + 0.40) / 2.50) * 62;
const heroFmt = v => Math.abs(v) < 0.005 ? '±0.00 M' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(2) + ' M';
function heroDescribe(v) {
  if (v <= -0.05) return ['Low water. The reef stair is open.', 'The pool drains to the last finger of salt.'];
  if (v < 0.85) return ['The threshold holds.', 'The lower step is under water; the vaults stay dry.'];
  if (v < 1.55) return ['The lower loggia takes the water.', 'Bathers step down into a saltwater room.'];
  return ['The ground floor is given to the sea.', 'Only the refectory and roof garden stay dry.'];
}
function setHeroTide(v) {
  v = clamp(v, -0.40, 2.10);
  const y = heroY(v);
  heroWater.style.height = (100 - y) + '%';
  heroDatum.style.top = y + '%';
  heroHandle.style.top = y + '%';
  heroDatumTag.style.top = 'calc(' + y + '% - ' + (window.innerWidth < 760 ? 34 : 18) + 'px)';
  heroOut.textContent = 'TIDE DATUM ' + heroFmt(v);
  heroDatumTag.textContent = 'TIDE DATUM ' + heroFmt(v);
  const [lead, rest] = heroDescribe(v);
  heroStatus.innerHTML = '<b>' + lead + '</b> ' + rest;
  heroRange.value = v.toFixed(2);
  heroRange.style.setProperty('--p', (((v + 0.40) / 2.50) * 100).toFixed(2) + '%');
  heroRange.setAttribute('aria-valuetext', (v >= 0 ? 'Plus ' : 'Minus ') + Math.abs(v).toFixed(2) + ' metres. ' + lead);
}
heroRange.addEventListener('input', () => setHeroTide(parseFloat(heroRange.value)));

let heroDragging = false;
function heroFromEvent(e) {
  const r = heroPlate.getBoundingClientRect();
  const yPct = clamp((e.clientY - r.top) / r.height, 0, 1) * 100;
  return -0.40 + ((86 - yPct) / 62) * 2.50;
}
heroPlate.addEventListener('pointerdown', e => {
  if (e.button !== undefined && e.button !== 0) return;
  heroDragging = true;
  heroPlate.classList.add('dragging');
  try { heroPlate.setPointerCapture(e.pointerId); } catch (_) {}
  setHeroTide(heroFromEvent(e));
  e.preventDefault();
});
heroPlate.addEventListener('pointermove', e => {
  if (!heroDragging) return;
  setHeroTide(heroFromEvent(e));
});
function endHeroDrag(e) {
  if (!heroDragging) return;
  heroDragging = false;
  heroPlate.classList.remove('dragging');
  try { heroPlate.releasePointerCapture(e.pointerId); } catch (_) {}
}
heroPlate.addEventListener('pointerup', endHeroDrag);
heroPlate.addEventListener('pointercancel', endHeroDrag);
setHeroTide(0.80);

/* ───────────────────────────────────────────────
   ONE ROOM, FOUR HOURS — scrubbable hour rail
   ─────────────────────────────────────────────── */
const HOURS = [
  { time: '07:10', minutes: 7 * 60 + 10, caption: 'First light. The water is still clean enough to read the floor.', mood: 'Morning · low sun, empty room' },
  { time: '13:00', minutes: 13 * 60, caption: 'Noon. Shade is the architecture.', mood: 'Midday · white light, the room belongs to the vault' },
  { time: '18:40', minutes: 18 * 60 + 40, caption: 'The room fills with people before it fills with darkness.', mood: 'Evening · amber light, bathers arriving' },
  { time: '21:15', minutes: 21 * 60 + 15, caption: 'Lamps on. The sea keeps the last blue.', mood: 'Night · blue hour, the doorway glows' }
];
const hourImgs = $$('.hour-img');
const hourRange = $('#hourRange');
const hourClock = $('#hourClock');
const hourCaption = $('#hourCaption');
const hourMood = $('#hourMood');
const hourProgress = $('#hourProgress');
const hourButtons = $$('.hour-stop');
let hourP = 0;
let hourAnim = null;

function hourClockAt(p) {
  const i = Math.min(HOURS.length - 2, Math.floor(p));
  const f = clamp(p - i, 0, 1);
  const m = Math.round(HOURS[i].minutes + (HOURS[i + 1].minutes - HOURS[i].minutes) * f);
  return pad2(Math.floor(m / 60)) + ':' + pad2(m % 60);
}
function renderHours(p) {
  p = clamp(p, 0, 3);
  hourP = p;
  const activeIdx = Math.round(p);
  hourImgs.forEach((img, k) => {
    const o = Math.max(0, 1 - Math.abs(p - k));
    img.style.opacity = o.toFixed(3);
    img.style.transform = 'scale(' + (1 + 0.028 * (1 - o)).toFixed(4) + ')';
    img.classList.toggle('on', k === activeIdx);
    if (k === activeIdx) img.removeAttribute('aria-hidden'); else img.setAttribute('aria-hidden', 'true');
  });
  const active = HOURS[activeIdx];
  hourClock.textContent = hourClockAt(p);
  if (hourCaption.dataset.i !== String(activeIdx)) {
    hourCaption.dataset.i = String(activeIdx);
    hourCaption.textContent = active.caption;
    hourMood.textContent = active.mood;
  }
  hourButtons.forEach((b, k) => {
    const on = k === activeIdx;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const pct = (p / 3) * 100;
  hourProgress.style.width = pct.toFixed(2) + '%';
  hourRange.value = String(Math.round(p * 100));
  hourRange.style.setProperty('--p', pct.toFixed(2) + '%');
  hourRange.setAttribute('aria-valuetext', hourClockAt(p) + '. ' + active.caption);
}
function goHour(target) {
  target = clamp(target, 0, 3);
  if (hourAnim) cancelAnimationFrame(hourAnim);
  if (reduceMotion.matches) { hourAnim = null; renderHours(target); return; }
  const start = hourP, delta = target - start, t0 = performance.now(), dur = 720;
  const run = now => {
    const t = clamp((now - t0) / dur, 0, 1);
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    renderHours(start + delta * e);
    if (t < 1) hourAnim = requestAnimationFrame(run); else { hourAnim = null; renderHours(target); }
  };
  hourAnim = requestAnimationFrame(run);
}
hourRange.addEventListener('input', () => {
  if (hourAnim) { cancelAnimationFrame(hourAnim); hourAnim = null; }
  renderHours(parseFloat(hourRange.value) / 100);
});
hourButtons.forEach(b => b.addEventListener('click', () => goHour(parseInt(b.dataset.hourBtn, 10))));
renderHours(0);

/* ───────────────────────────────────────────────
   TIDAL SECTION — 1:100 drawing + state panel
   ─────────────────────────────────────────────── */
const TIDE_MIN = -0.40, TIDE_MAX = 2.10;
const svgWater = $('#svgWater');
const svgDatum = $('#svgDatum');
const axisDot = $('#axisDot');
const tideRange = $('#tideRange');
const tideReadout = $('#tideReadout');
const tideSentence = $('#tideSentence');
const presetBtns = $$('.preset');
const tidePlay = $('#tidePlay');
const tidePlayLabel = $('#tidePlayLabel');
const tidePlayHint = $('#tidePlayHint');

function tideY(v) { return 453 - v * ((453 - 343) / 2.10); }
function tideFmt(v) { return Math.abs(v) < 0.005 ? '±0.00' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(2); }
function tideFmtLong(v) {
  if (Math.abs(v) < 0.005) return 'mean sea level';
  return (v > 0 ? 'plus ' : 'minus ') + Math.abs(v).toFixed(2) + ' metres';
}
function tideSentenceFor(v) {
  if (v < -0.15) return 'Low water. The reef stair is open and the pool drains to its last handspan of salt.';
  if (v < 0.55) return 'Mean sea level. The water sits at the sill; the bathhouse keeps its footing.';
  if (v < 1.55) return 'Spring tide. The lower loggia is ankle-deep and bathers step down into the room.';
  return 'Equinoctial tide. The ground floor is given to the sea; the refectory and roof garden stay dry.';
}
let tideShown = 0, tideAnim = null;

function paintTide(v) {
  v = clamp(v, TIDE_MIN, TIDE_MAX);
  tideShown = v;
  const y = tideY(v);
  svgWater.setAttribute('y', y.toFixed(2));
  svgWater.setAttribute('height', (640 - y).toFixed(2));
  svgDatum.setAttribute('y1', y.toFixed(2));
  svgDatum.setAttribute('y2', y.toFixed(2));
  axisDot.setAttribute('cy', y.toFixed(2));
  tideReadout.innerHTML = tideFmt(v) + ' <small>m</small>';
  const sentence = tideSentenceFor(v);
  tideSentence.textContent = sentence;
  tideRange.value = v.toFixed(2);
  tideRange.style.setProperty('--p', (((v - TIDE_MIN) / (TIDE_MAX - TIDE_MIN)) * 100).toFixed(2) + '%');
  tideRange.setAttribute('aria-valuetext', tideFmtLong(v) + '. ' + sentence);
  presetBtns.forEach(b => {
    const on = Math.abs(parseFloat(b.dataset.level) - v) < 0.015;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
}
function setTide(target, { immediate = false } = {}) {
  target = clamp(target, TIDE_MIN, TIDE_MAX);
  if (tideAnim) { cancelAnimationFrame(tideAnim); tideAnim = null; }
  if (immediate || reduceMotion.matches) { paintTide(target); return; }
  const start = tideShown, delta = target - start, t0 = performance.now(), dur = 620;
  const run = now => {
    const t = clamp((now - t0) / dur, 0, 1);
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    paintTide(start + delta * e);
    if (t < 1) tideAnim = requestAnimationFrame(run); else { tideAnim = null; paintTide(target); }
  };
  tideAnim = requestAnimationFrame(run);
}
tideRange.addEventListener('input', () => {
  stopTidePlayback();
  if (tideAnim) { cancelAnimationFrame(tideAnim); tideAnim = null; }
  paintTide(parseFloat(tideRange.value));
});
presetBtns.forEach(b => b.addEventListener('click', () => {
  stopTidePlayback();
  setTide(parseFloat(b.dataset.level));
}));

/* Play the tide: a 12-hour rise and fall compressed into 9 seconds, once. */
const PLAY_DURATION = 9000;
let playRaf = null, playStart = 0, playOffset = 0, playPaused = false, playRunning = false;
function stopTidePlayback(resetHint = true) {
  if (playRaf) cancelAnimationFrame(playRaf);
  playRaf = null; playRunning = false; playPaused = false; playOffset = 0; playStart = 0;
  tidePlay.classList.remove('playing');
  tidePlayLabel.textContent = 'Play the tide';
  tidePlayHint.textContent = 'A 12-hour rise and fall';
  tidePlay.setAttribute('aria-pressed', 'false');
}
function playTick(now) {
  if (!playStart) playStart = now;
  const elapsed = playOffset + (now - playStart);
  const t = Math.min(1, elapsed / PLAY_DURATION);
  const v = TIDE_MIN + (TIDE_MAX - TIDE_MIN) * (0.5 - 0.5 * Math.cos(2 * Math.PI * t));
  paintTide(v);
  if (t < 1) {
    playRaf = requestAnimationFrame(playTick);
  } else {
    stopTidePlayback();
  }
}
tidePlay.addEventListener('click', () => {
  if (reduceMotion.matches) {
    stopTidePlayback();
    setTide(TIDE_MAX, { immediate: true });
    tidePlayHint.textContent = 'Shown at equinox — motion reduced';
    return;
  }
  if (playRunning) {
    // pause
    playOffset += performance.now() - playStart;
    cancelAnimationFrame(playRaf); playRaf = null; playRunning = false; playPaused = true;
    tidePlay.classList.remove('playing');
    tidePlayLabel.textContent = 'Resume the tide';
    tidePlayHint.textContent = 'Paused — move the slider to take over';
    tidePlay.setAttribute('aria-pressed', 'false');
    return;
  }
  if (!playPaused) { playOffset = 0; paintTide(TIDE_MIN); }
  playPaused = false; playRunning = true; playStart = 0;
  tidePlay.classList.add('playing');
  tidePlayLabel.textContent = 'Pause the tide';
  tidePlayHint.textContent = 'One 12-hour cycle';
  tidePlay.setAttribute('aria-pressed', 'true');
  playRaf = requestAnimationFrame(playTick);
});
paintTide(0);

/* ───────────────────────────────────────────────
   DOSSIER — full-screen book spread, deep links
   ─────────────────────────────────────────────── */
const dossier = $('#dossier');
const dossierImg = $('#dossierImg');
const dossierNo = $('#dossierNo');
const dossierTitle = $('#dossierTitle');
const dossierSub = $('#dossierSub');
const dossierMeta = $('#dossierMeta');
const dossierText = $('#dossierText');
const dossierFacts = $('#dossierFacts');
const dossierThumbs = $('#dossierThumbs');
const dossierCaption = $('#dossierCaption');
const dossierPlace = $('#dossierPlace');
const dossierPlateCaption = $('#dossierPlateCaption');
const dplateCount = $('#dplateCount');
const dpScroll = $('#dpScroll');
const dClose = $('#dossierClose');
const dPrev = [$('#dossierPrev'), $('#dossierPrev2')];
const dNext = [$('#dossierNext'), $('#dossierNext2')];

let dOpen = false, dWork = null, dWorkIndex = 0, dIndex = 0;
let dOpener = null, dSwitchTimer = null, dFocusTimer = null, dInertTimer = null;

const deepHash = (work, index) => '#work/' + work.id + '/' + (index + 1);

function parseDeepHash() {
  const m = location.hash.match(/^#work\/([a-z0-9-]+)(?:\/(\d+))?$/);
  if (!m) return null;
  const wi = WORKS.findIndex(w => w.id === m[1]);
  if (wi < 0) return null;
  const raw = m[2] ? parseInt(m[2], 10) - 1 : 0;
  return { wi, index: clamp(raw, 0, WORKS[wi].plates.length - 1) };
}

function applyDossierImage(plate) {
  dossierImg.src = plate.src;
  dossierImg.alt = plate.alt;
  dossierImg.style.objectPosition = plate.pos || '50% 50%';
}
function setDossierImage(animate) {
  const plate = dWork.plates[dIndex];
  if (dSwitchTimer) clearTimeout(dSwitchTimer);
  if (!animate || reduceMotion.matches) {
    dossierImg.classList.remove('switching');
    applyDossierImage(plate);
    return;
  }
  dossierImg.classList.add('switching');
  dSwitchTimer = setTimeout(() => {
    applyDossierImage(plate);
    requestAnimationFrame(() => dossierImg.classList.remove('switching'));
    dSwitchTimer = null;
  }, 175);
}
function buildThumbs(work) {
  if (dossierThumbs.dataset.work === work.id) return;
  dossierThumbs.dataset.work = work.id;
  dossierThumbs.innerHTML = work.plates.map((p, k) =>
    '<button class="dp-thumb" type="button" data-thumb="' + k + '" aria-label="Show plate ' + (k + 1) + ': ' + p.caption.replace(/"/g, '&quot;') + '">' +
      '<img src="' + p.src + '" alt="" width="180" height="120" loading="lazy">' +
      '<span><b>PL. ' + pad2(plateNumberFor(WORKS.indexOf(work), k)) + '</b>' + p.short + '</span>' +
    '</button>'
  ).join('');
}
function populateDossier(animatePlate) {
  const work = dWork;
  const plate = work.plates[dIndex];
  const total = work.plates.length;
  dossierNo.textContent = work.no + ' / 04';
  dossierTitle.textContent = work.title;
  dossierSub.textContent = work.sub;
  dossierMeta.textContent = work.meta;
  dossierText.innerHTML = work.text.map(t => '<p>' + t + '</p>').join('');
  dossierFacts.innerHTML = work.facts.map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('');
  buildThumbs(work);
  $$('.dp-thumb', dossierThumbs).forEach(b => {
    const on = parseInt(b.dataset.thumb, 10) === dIndex;
    if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });
  dossierPlace.textContent = work.place;
  dplateCount.textContent = 'PLATE ' + (dIndex + 1) + ' / ' + total;
  dossierPlateCaption.textContent = plate.caption;
  dossierCaption.textContent = 'PL' + pad2(plateNumberFor(dWorkIndex, dIndex)) + ' — ' + plate.caption;
  const single = total < 2;
  [...dPrev, ...dNext].forEach(b => { b.disabled = single; });
  dpScroll.scrollTop = 0;
  setDossierImage(animatePlate);
}

function showDossier(wi, index, { push = true, opener = null } = {}) {
  const work = WORKS[wi];
  if (!work) return;
  index = clamp(index, 0, work.plates.length - 1);
  if (dOpen && dWork === work && dIndex === index) return;
  if (dInertTimer) { clearTimeout(dInertTimer); dInertTimer = null; }
  if (!dOpen) dOpener = opener || document.activeElement;
  const wasOpen = dOpen;
  dOpen = true; dWork = work; dWorkIndex = wi; dIndex = index;
  populateDossier(wasOpen);
  dossier.classList.add('open');
  dossier.setAttribute('aria-hidden', 'false');
  dossier.inert = false;
  syncInert();
  const h = deepHash(work, dIndex);
  if (push) {
    if (location.hash !== h) history.pushState({ dossier: true }, '', h);
  } else if (location.hash !== h) {
    history.replaceState({ dossier: true }, '', h);
  }
  if (!wasOpen) {
    dossier.scrollTop = 0;
    if (dFocusTimer) clearTimeout(dFocusTimer);
    dFocusTimer = setTimeout(() => {
      if (dOpen) {
        dClose.focus({ preventScroll: true });
        dossier.scrollTop = 0;
      }
      dFocusTimer = null;
    }, 70);
  }
}

function closeDossier({ restoreFocus = true, keepHash = false } = {}) {
  if (!dOpen) return;
  dOpen = false;
  dossier.classList.remove('open');
  dossier.setAttribute('aria-hidden', 'true');
  if (dSwitchTimer) { clearTimeout(dSwitchTimer); dSwitchTimer = null; }
  if (dFocusTimer) { clearTimeout(dFocusTimer); dFocusTimer = null; }
  dossierImg.classList.remove('switching');
  if (dInertTimer) clearTimeout(dInertTimer);
  dInertTimer = setTimeout(() => { if (!dOpen) dossier.inert = true; dInertTimer = null; }, 30);
  if (!keepHash && location.hash.indexOf('#work/') === 0) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  syncInert();
  if (restoreFocus) {
    const target = dOpener && document.contains(dOpener) ? dOpener : $('[data-open]');
    if (target) target.focus({ preventScroll: true });
  }
  dOpener = null;
}

function cycleDossier(dir) {
  if (!dOpen || !dWork) return;
  const len = dWork.plates.length;
  if (len < 2) return;
  dIndex = (dIndex + dir + len) % len;
  populateDossier(true);
  history.replaceState({ dossier: true }, '', deepHash(dWork, dIndex));
}

function handleDeepLink() {
  const route = parseDeepHash();
  if (route) {
    showDossier(route.wi, route.index, { push: false });
  } else if (dOpen) {
    closeDossier({ restoreFocus: true, keepHash: true });
  }
}
window.addEventListener('popstate', handleDeepLink);
window.addEventListener('hashchange', handleDeepLink);

document.addEventListener('click', e => {
  const openBtn = e.target.closest('[data-open]');
  if (openBtn) {
    e.preventDefault();
    const wi = WORKS.findIndex(w => w.id === openBtn.dataset.open);
    if (wi >= 0) showDossier(wi, parseInt(openBtn.dataset.plate || '0', 10), { push: true, opener: openBtn });
    return;
  }
  const thumb = e.target.closest('[data-thumb]');
  if (thumb && dOpen) {
    const next = parseInt(thumb.dataset.thumb, 10);
    if (next !== dIndex && dWork) {
      dIndex = clamp(next, 0, dWork.plates.length - 1);
      populateDossier(true);
      history.replaceState({ dossier: true }, '', deepHash(dWork, dIndex));
    }
  }
});
dClose.addEventListener('click', () => closeDossier());
$('#dossierCloseTop').addEventListener('click', () => closeDossier());
dPrev.forEach(b => b.addEventListener('click', () => cycleDossier(-1)));
dNext.forEach(b => b.addEventListener('click', () => cycleDossier(1)));

/* ───────────────────────────────────────────────
   MOBILE MENU
   ─────────────────────────────────────────────── */
const menu = $('#mobileMenu');
const menuBtn = $('#menuBtn');
const menuClose = $('#menuClose');
let menuOpen = false, menuReturnFocus = null;

function syncInert() {
  const locked = dOpen || menuOpen;
  header.inert = locked;
  mainEl.inert = locked;
  if (footerEl) footerEl.inert = locked;
  document.body.classList.toggle('is-locked', locked);
  dossier.inert = !dOpen;
  menu.inert = !menuOpen;
  if (!locked && !dOpen) { /* header + main restored */ }
}
function openMenu() {
  if (menuOpen) return;
  menuOpen = true;
  menuReturnFocus = menuBtn;
  menu.classList.add('open');
  menu.setAttribute('aria-hidden', 'false');
  menuBtn.setAttribute('aria-expanded', 'true');
  menu.scrollTop = 0;
  syncInert();
  setTimeout(() => { if (menuOpen) menuClose.focus({ preventScroll: true }); }, 80);
}
function closeMenu(restoreFocus = true) {
  if (!menuOpen) return;
  menuOpen = false;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  menuBtn.setAttribute('aria-expanded', 'false');
  syncInert();
  setTimeout(() => { if (!menuOpen) menu.inert = true; }, 520);
  if (restoreFocus) {
    const target = menuReturnFocus && document.contains(menuReturnFocus) ? menuReturnFocus : menuBtn;
    target.focus({ preventScroll: true });
  }
}
menuBtn.addEventListener('click', () => { menuOpen ? closeMenu() : openMenu(); });
menuClose.addEventListener('click', () => closeMenu());
$$('[data-mm]').forEach(a => a.addEventListener('click', () => closeMenu(false)));

/* ───────────────────────────────────────────────
   GLOBAL KEYBOARD + FOCUS TRAP
   ─────────────────────────────────────────────── */
function trapFocus(e, container) {
  const items = $$('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
    .filter(el => el.offsetParent !== null || el === document.activeElement);
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  const active = document.activeElement;
  if (e.shiftKey) {
    if (active === first || !container.contains(active)) { last.focus(); e.preventDefault(); }
  } else if (active === last || !container.contains(active)) {
    first.focus(); e.preventDefault();
  }
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (dOpen) { e.preventDefault(); closeDossier(); return; }
    if (menuOpen) { e.preventDefault(); closeMenu(); return; }
  }
  if (dOpen) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); cycleDossier(-1); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); cycleDossier(1); return; }
    if (e.key === 'Tab') { trapFocus(e, dossier); return; }
  }
  if (menuOpen && e.key === 'Tab') { trapFocus(e, menu); }
});

/* ───────────────────────────────────────────────
   INIT + PRELOAD
   ─────────────────────────────────────────────── */
function init() {
  updateOnScroll();
  const route = parseDeepHash();
  if (route) showDossier(route.wi, route.index, { push: false, opener: null });
  else if ('scrollRestoration' in history) { /* keep default */ }
}
init();

window.addEventListener('load', () => {
  const urls = new Set();
  WORKS.forEach(w => w.plates.forEach(p => urls.add(p.src)));
  ['assets/img/hours/0710.jpg', 'assets/img/hours/1300.jpg', 'assets/img/hours/1840.jpg', 'assets/img/hours/2115.jpg'].forEach(u => urls.add(u));
  urls.forEach(u => { const im = new Image(); im.src = u; });
});
