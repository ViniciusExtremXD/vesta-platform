/* =========================================================================
   Vesta — the home film's script. The scroll drives everything: p runs 0 → 1
   through the film, q 0 → 1 through the close.

     0.00–0.07  opening    4 Vesta in the dark
     0.07–0.27  websites   the rock is carved into a slab and a page lights up
     0.27–0.45  the fire   the slab turns back to rock, cracks, opens
     0.45–0.52  the dive   the camera goes into the core: light
     0.52–0.71  the cloud  six loose rocks find their orbit, one per service
     0.71–0.78  eclipse    a rock covers the camera: dark again
     0.78–0.90  the steps  the rock draws its orbit in four stages
     0.90–1.00  engineer   the orbit frames the portrait
     close      the rock opens and the core lands as the star of the logo

   Phones get their own cut: text first, one thing at a time, less scrolling.
   ========================================================================= */

import { createScene, type Core, type Frame, type Mat, type Ring, type Rock, type Scene, type V3 } from './scene';

const root = document.documentElement;
const { PI, sin, cos, min, max, abs, hypot } = Math;
const TAU = PI * 2;
const clamp = (x: number, a = 0, b = 1) => min(b, max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const lin = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
const ramp = (x: number, a: number, b: number) => { const t = lin(x, a, b); return t * t * (3 - 2 * t); };
const unit = (v: V3): V3 => { const l = hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; };

const mul = (A: Mat, B: Mat): Mat => {
  const o: Mat = [];
  for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o.push(A[r] * B[c * 3] + A[r + 3] * B[c * 3 + 1] + A[r + 6] * B[c * 3 + 2]);
  return o;
};
/** yaw · pitch · roll. With pitch −90° the rock's spin axis points up and roll is its day. */
const rot = (yaw: number, pitch = 0, roll = 0): Mat => {
  const a = cos(yaw), b = sin(yaw), c = cos(pitch), d = sin(pitch), e = cos(roll), f = sin(roll);
  return mul(mul([a, 0, -b, 0, 1, 0, b, 0, a], [1, 0, 0, 0, c, d, 0, -d, c]), [e, f, 0, -f, e, 0, 0, 0, 1]);
};
const turnZ = (a: number): Mat => [cos(a), sin(a), 0, -sin(a), cos(a), 0, 0, 0, 1];
const apply = (M: Mat, v: V3): V3 => [0, 1, 2].map((r) => M[r] * v[0] + M[r + 3] * v[1] + M[r + 6] * v[2]) as V3;
const unapply = (M: Mat, v: V3): V3 => [0, 1, 2].map((c) => M[c * 3] * v[0] + M[c * 3 + 1] * v[1] + M[c * 3 + 2] * v[2]) as V3;

const UP = -PI / 2;
const DIVE = [0.448, 0.522] as const;
const SVC0 = 0.578;
const SVC_STEP = 0.019;
const COVER = 0.746;
/** where each rock floats before its service puts it in orbit (× orbit radius) */
const LOOSE: V3[] = [[-0.92, 0.82, 0.2], [0.5, 1.02, -0.3], [-0.5, -0.98, 0.3], [0.72, -0.82, -0.2], [-1.16, -0.3, -0.4], [0.08, 0.5, 0.5]];
const STEP_AT = [0.806, 0.828, 0.85, 0.872];
/** the rock's pose while it opens, and the cut: along the logo's orbit */
const OPEN_POSE = rot(0.3, UP + 0.42, 1.1);
const CUT = unapply(OPEN_POSE, unit([0.86, 0.5, 0.06]));

/* phones: [up to p, screens × 100]. Each stretch gets the scroll it deserves. */
const PACE: [number, number][] = [
  [0.07, 40], [0.12, 30], [0.17, 34], [0.27, 78], [0.345, 40], [0.435, 72], [DIVE[1], 44], [0.56, 26], [0.7, 86], [COVER, 30], [0.79, 30], [0.885, 168], [0.94, 44], [1, 34],
];
const PACE_TOTAL = PACE.reduce((s, x) => s + x[1], 0);
const pace = (f: number) => {
  let y = f * PACE_TOTAL, p0 = 0;
  for (const [p1, v] of PACE) { if (y <= v) return p0 + (p1 - p0) * (y / v); y -= v; p0 = p1; }
  return 1;
};
const unpace = (p: number) => {
  let y = 0, p0 = 0;
  for (const [p1, v] of PACE) { if (p <= p1) return (y + v * ((p - p0) / (p1 - p0))) / PACE_TOTAL; y += v; p0 = p1; }
  return 1;
};

/* ------------------------------------------- the page drawn on the slab */

interface PageCopy { brand: string; nav: string[]; h1: string; h2: string; text: string[]; button: string }
function drawPage(copy: PageCopy, sans: string, serif: string): HTMLCanvasElement {
  const W = 1340, H = 860, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true })!; // software: it goes straight to a texture
  const text = (s: string, x: number, y: number, font: string, color: string, track = 0) => {
    g.font = font; g.fillStyle = color;
    (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${track}px`;
    g.fillText(s, x, y);
  };
  g.fillStyle = '#f7f5fb'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#6236e8'; g.beginPath(); g.arc(98, 90, 13, 0, TAU); g.fill();
  text(copy.brand, 126, 101, `600 30px ${sans}`, '#0c0a12', -0.6);
  let x = W - 76;
  [...copy.nav].reverse().forEach((s) => { g.font = `500 25px ${sans}`; x -= g.measureText(s).width; text(s, x, 100, `500 25px ${sans}`, '#4f4863'); x -= 42; });
  text(copy.h1, 80, 344, `500 92px ${sans}`, '#0c0a12', -4);
  text(copy.h2, 80, 436, `italic 400 104px ${serif}`, '#0c0a12', -2);
  copy.text.forEach((s, i) => text(s, 84, 512 + i * 40, `400 29px ${sans}`, '#4f4863', -0.3));
  g.fillStyle = '#6236e8'; g.fillRect(84, 606, 236, 72);
  g.font = `500 28px ${sans}`;
  text(copy.button, 84 + (236 - g.measureText(copy.button).width) / 2, 652, `500 28px ${sans}`, '#ffffff');
  // the picture: a lit sphere in a dark room
  const px = 792, py = 190, pw = 472, ph = 590;
  g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip();
  const room = g.createLinearGradient(px, py, px + pw, py + ph);
  room.addColorStop(0, '#2a1c5c'); room.addColorStop(1, '#0d0a1a');
  g.fillStyle = room; g.fillRect(px, py, pw, ph);
  const ball = g.createRadialGradient(px + 175, py + 210, 8, px + 236, py + 290, 190);
  ball.addColorStop(0, '#ffffff'); ball.addColorStop(0.28, '#c9b5ff'); ball.addColorStop(0.7, '#6236e8'); ball.addColorStop(1, '#23124f');
  g.fillStyle = ball; g.beginPath(); g.arc(px + 236, py + 290, 168, 0, TAU); g.fill();
  g.restore();
  return c;
}

/* ------------------------------------------------------------------ film */

interface Chapter { el: HTMLElement; still: boolean; wide: number[][]; phone: number[][] }

export function startFilm(): boolean {
  const stage = document.querySelector<HTMLElement>('[data-film]');
  if (!stage) return false;
  const $ = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = stage) => el.querySelector<T>(s)!;
  const $$ = <T extends HTMLElement = HTMLElement>(s: string, el: ParentNode = stage) => Array.from(el.querySelectorAll<T>(s));

  const force = new URLSearchParams(location.search).has('filme');
  /* ?filme=limpo leaves the orbit out: for the still images (scripts/film-stills.mjs) */
  const plain = new URLSearchParams(location.search).get('filme') === 'limpo';
  const coarse = matchMedia('(pointer: coarse)').matches;
  const low = innerWidth <= 860 || coarse;
  // where the reader is on the plain page, to land on the same subject in the film
  const reading = scrollY > 60 ? $$('section').filter((el) => el.getBoundingClientRect().top < innerHeight * 0.5).pop() : undefined;
  const made = createScene($<HTMLCanvasElement>('.vf-scene') as unknown as HTMLCanvasElement, low, force);
  if (!made) return false;
  const scene: Scene = made;
  root.classList.add('is-live');

  const film = $('.vf-film'), sheet = $('.vf-sheet'), last = $('.vf-last'), finale = $('.vf-finale');
  const nums = (s: string | undefined) => (s || '').split(' ').map(Number);
  const chapters: Chapter[] = $$('.vf-chapter').map((el) => ({
    el, still: 'still' in el.dataset,
    wide: [nums(el.dataset.in), nums(el.dataset.out)],
    phone: [nums(el.dataset.inM || el.dataset.in), nums(el.dataset.outM || el.dataset.out)],
  }));
  const services = $$('.vf-services li'), steps = $$('.vf-steps li'), bar = $('.vf-bar i');
  const photo = $('.vf-photo'), star = $('.vf-star'), heroEnd = $('#topo .vf-actions'), siteEnd = $('#sites .vf-more'), fireEnd = $('#fogo .vf-lead'), listEnd = $('#nuvem .vf-more');

  const S = {
    w: 1, h: 1, wide: true, p: 0, q: 0, raw: 0, t: 0, scale: 1, mx: 0, my: 0, tmx: 0, tmy: 0, spin: 0.6,
    yFilm: 1, yLast: 1, hLast: 1, heroEnd: 0, siteEnd: 0, fireEnd: 0, listEnd: 0,
    photo: { x: 0, y: 0, r: 1 }, star: { x: 0, y: 0, r: 1 },
  };

  const disc = (el: Element) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }; };
  function measure() {
    S.w = innerWidth; S.h = scene.canvas.clientHeight || innerHeight; S.wide = S.w > 860;
    S.yFilm = film.offsetHeight; S.yLast = last.offsetTop + stage!.offsetTop; S.hLast = last.offsetHeight;
    S.photo = disc(photo); S.star = disc(star);
    // resting places of the text, free of the chapter's own shift
    const foot = (el: HTMLElement) => { const c = el.closest<HTMLElement>('.vf-chapter')!, t = c.style.transform; c.style.transform = ''; const y = el.getBoundingClientRect().bottom; c.style.transform = t; return y; };
    S.heroEnd = foot(heroEnd); S.siteEnd = foot(siteEnd); S.fireEnd = foot(fireEnd); S.listEnd = foot(listEnd);
    // the still that holds the rock's place until the scene is ready
    const O = opening();
    stage!.style.setProperty('--rock-x', `${O.x}px`);
    stage!.style.setProperty('--rock-y', `${O.y}px`);
    stage!.style.setProperty('--rock-r', `${O.r}px`);
    const R = processView();
    root.style.setProperty('--orbit', `${R.r}px`);
    root.style.setProperty('--orbit-y', `${R.y}px`);
  }
  /** the rock at rest on the first screen: centre and radius, px */
  const under = (end: number, px: number) => max(end + (S.h - end) * 0.5, end + px * 1.12 + 14);
  const opening = () => {
    const { w, h, wide } = S, r = wide ? min(0.25 * w, 0.4 * h) : min(0.43 * w, 0.245 * h);
    return { x: (wide ? 0.7 : 0.5) * w, y: wide ? 0.5 * h : under(S.heroEnd, r * 0.82), r };
  };
  let sized = '';
  function resize() {
    measure();
    const now = `${S.w}x${S.h}`;
    if (now !== sized) { sized = now; scene.resize(S.w, S.h, S.scale); }
  }
  const processView = () => {
    const { w, h } = S;
    if (S.wide) return { x: 0.27 * w, y: 0.52 * h, r: min(0.36 * h, 0.2 * w) };
    const r = min(0.275 * h, 0.415 * w);
    return { x: 0.5 * w, y: max(0.5 * h, 196 + r * 1.08), r };
  };
  const readP = () => clamp(scrollY / max(1, S.yFilm - S.h));
  const readQ = () => clamp((scrollY - (S.yLast - S.h)) / max(1, S.hLast));

  $$<HTMLAnchorElement>('[data-go]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault();
    const p = Number(el.dataset.go);
    scrollTo({ top: (S.wide ? p : unpace(p)) * (S.yFilm - S.h), behavior: 'smooth' });
  }));
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    S.tmx = e.clientX / S.w - 0.5; S.tmy = e.clientY / S.h - 0.5;
  }, { passive: true });

  S.scale = min(devicePixelRatio || 1, low ? 2 : 1.75);
  measure(); resize();
  addEventListener('resize', resize);
  new ResizeObserver(measure).observe(sheet);
  if (reading) {
    const c = chapters.find((x) => x.el === reading);
    if (c) {
      const [from, to] = S.wide ? c.wide : c.phone;
      const p = from[0] < 0 ? 0 : mix(from[1], min(to[0], 1), 0.35);
      scrollTo({ top: (S.wide ? p : unpace(p)) * (S.yFilm - S.h), behavior: 'instant' });
    } else reading.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  S.raw = readP(); S.p = S.wide ? S.raw : pace(S.raw); S.q = readQ();

  // the first words are there at once, before any frame is drawn
  texts(S.p, S.q, false);

  const copy = JSON.parse(stage.dataset.page || '{}') as PageCopy;
  const css = getComputedStyle(stage), sans = css.getPropertyValue('--font-sans') || 'sans-serif', serif = css.getPropertyValue('--font-serif') || 'serif';
  Promise.resolve(document.fonts?.ready).then(measure);
  const paint = () => {
    if (!scene.ready) { setTimeout(paint, 120); return; }
    scene.setPage(drawPage(copy, sans, serif));
  };
  paint();

  // ?filme: accepts software rendering and lets the tests stop at any frame
  if (force) (window as unknown as { __film?: object }).__film = {
    ready: () => scene.ready,
    seek: (p: number) => scrollTo({ top: (S.wide ? p : unpace(p)) * (S.yFilm - S.h), behavior: 'instant' }),
    close: (q: number) => scrollTo({ top: S.yLast - S.h + q * S.hLast, behavior: 'instant' }),
  };

  /* ------------------------------------------------------------- the text */
  function texts(p: number, q: number, atEnd: boolean) {
    const { wide } = S;
    for (const c of chapters) {
      const [from, to] = wide ? c.wide : c.phone;
      const a = from[0] < 0 ? 1 : ramp(p, from[0], from[1]);
      const z = to[0] > 1 ? 0 : ramp(p, to[0], to[1]);
      const o = atEnd ? 0 : a * (1 - z);
      c.el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      c.el.style.opacity = o.toFixed(3);
      c.el.inert = o < 0.5;
      if (!c.still) c.el.style.transform = `translate3d(0, ${(((1 - a) - z) * (wide ? 46 : 22)).toFixed(1)}px, 0)`;
    }
    services.forEach((li, i) => li.style.setProperty('--on', ramp(p, SVC0 + i * SVC_STEP - 0.008, SVC0 + i * SVC_STEP + 0.006).toFixed(3)));
    steps.forEach((li, i) => {
      const a = STEP_AT[i] - 0.018, b = i < 3 ? STEP_AT[i + 1] - 0.018 : 9;
      li.style.setProperty('--on', (wide ? ramp(p, STEP_AT[i] - 0.013, STEP_AT[i]) : ramp(p, a, a + 0.005) * (1 - ramp(p, b - 0.005, b))).toFixed(3));
    });
    finale.style.visibility = atEnd ? 'visible' : 'hidden';
    finale.inert = !atEnd || q < 0.6;
    finale.style.setProperty('--letters', (atEnd ? ramp(q, 0.42, 0.62) : 0).toFixed(3));
    finale.style.setProperty('--rest', (atEnd ? ramp(q, 0.68, 0.8) : 0).toFixed(3));
    bar.style.setProperty('--p', (atEnd ? 1 : p).toFixed(4));

    const box = sheet.getBoundingClientRect(), covered = box.top < 40 && box.bottom > 60;
    root.classList.toggle('is-day', covered || (!atEnd && p > DIVE[1] - 0.004 && p < COVER - 0.015));
    root.classList.toggle('is-sheet', covered);
    root.classList.toggle('is-moving', p > 0.006);
  }

  /* ------------------------------------------------------------ the scene */
  function compose(p: number, q: number, t: number, atEnd: boolean): Frame {
    const { w, h, wide } = S, focal = h * 1.539;
    const f: Frame = {
      w, h, t, focal, cx: w / 2, cy: h / 2, cz: 7, day: 0, stars: 1, sun: 1,
      key: unit([-0.82, 0.42, 0.42]), rim: unit([0.62, 0.2, -0.76]),
      rocks: [], rings: [], env: [S.mx * 0.9 + p * 4, S.my * 0.5],
    };
    const at = (x: number, y: number, z = 0): V3 => [((x - f.cx) / focal) * (f.cz - z), ((f.cy - y) / focal) * (f.cz - z), z];
    const wr = (px: number) => (px / focal) * f.cz;
    const look = S.mx * 0.35, nod = S.my * 0.22;

    if (atEnd) { // ---------- the core becomes the star ----------
      const P = S.star, e = ramp(q, 0.06, 0.44), size = (wide ? 0.115 * h : 0.2 * w);
      const x = mix(w * 1.12, P.x, e), y = mix(h * 0.16, P.y, e) - sin(e * PI) * 0.06 * h;
      const open = ramp(q, 0.4, 0.62), gone = ramp(q, 0.5, 0.68), c = at(x, y), s = wr(size) * (1 - gone);
      if (s > 0.004) f.rocks.push({ c, s, m: mul(rot((1 - e) * 2.4 + look), OPEN_POSE), heat: ramp(q, 0.2, 0.42), open: open * 2.4, cut: CUT });
      const r = wr(mix(size * 0.36, P.r, ramp(q, 0.42, 0.66)));
      f.core = { c, r: r * ramp(q, 0.3, 0.42), glow: 0.35 + 0.65 * ramp(q, 0.36, 0.55) + 0.05 * sin(t * 1.8), flare: ramp(q, 0.56, 0.74) };
      f.env[0] = q * 2 + S.mx * 0.9;
      return f;
    }

    if (p < DIVE[1]) { // ---------- rock, page, rock, fire ----------
      const carve = p < 0.2 ? lin(p, 0.076, 0.152) : 1 - lin(p, 0.268, 0.335);
      const face = ramp(p, 0.07, 0.15) * (1 - ramp(p, 0.268, 0.34));
      const burn = ramp(p, 0.33, 0.4), open = ramp(p, 0.372, 0.436), dive = lin(p, DIVE[0], DIVE[1]);
      const rockPx = wide ? min(0.25 * w, 0.4 * h) : min(0.43 * w, 0.245 * h);
      const slabPx = wide ? min(0.172 * w, 0.36 * h) : min(0.31 * w, 0.2 * h);
      const size = mix(mix(rockPx, slabPx, face), rockPx * (wide ? 0.86 : 0.84), burn);
      const cz0 = focal / size, d = dive ** 1.9;
      f.cz = mix(cz0, 0.12, d);

      const homeX = wide ? mix(0.7, 0.69, face) * w : 0.5 * w;
      const homeY = wide ? 0.5 * h : mix(mix(under(S.heroEnd, rockPx * 0.82), under(S.siteEnd, slabPx * 0.86), ramp(p, 0.06, 0.13)), under(S.fireEnd, rockPx * 0.8), ramp(p, 0.28, 0.34));
      const go = ramp(p, DIVE[0] - 0.01, DIVE[0] + 0.045);
      f.cx = mix(homeX, w / 2, go); f.cy = mix(homeY, h / 2, go);

      // spinning rock → facing slab → the pose in which it opens
      const full = Math.ceil(S.spin / TAU) * TAU, later = ramp(p, 0.268, 0.345);
      const yaw = mix(mix(0.12 + look, (wide ? -0.36 : -0.2) + 0.22 * ramp(p, 0.15, 0.27) + look * 0.7, face), 0.3 + look * 0.5, later);
      const pitch = mix(mix(UP + 0.34 + nod, 0.07 + nod, face), UP + 0.42 + nod * 0.5, later);
      const roll = mix(mix(S.spin + p * 10, full, face), full + 1.1, later);
      const rock: Rock = { c: [0, 0, 0], s: 1, m: rot(yaw, pitch, roll), carve, page: lin(p, 0.158, 0.236) };
      rock.heat = max(0.16 * (1 - ramp(p, 0.04, 0.08)) * (0.8 + 0.2 * sin(t)), ramp(p, 0.315, 0.39));
      rock.open = open * 0.40 + ramp(p, DIVE[0] - 0.01, DIVE[1] - 0.012) * 1.15 + (open > 0 ? 0.012 * sin(t * 0.9) * open : 0);
      rock.cut = CUT;
      f.rocks.push(rock);

      if (open > 0) f.core = { c: [0, 0, 0], r: 0.40 * ramp(p, 0.365, 0.41), glow: burn * (1 + 0.05 * sin(t * 1.7)) * (1 + dive * 0.5), fill: ramp(p, DIVE[1] - 0.032, DIVE[1] - 0.006) };
      const lone = ramp(p, 0.015, 0.06);
      if (lone < 1 && wide && !plain) f.rings.push({ c: [0, 0, 0], R: 1.42, m: mul(turnZ(0.36), rot(0.15 + look, 1.31)), tube: 0.0035, alpha: 0.55 * (1 - lone) });
      f.sun = 1 - 0.45 * burn;
      f.stars = 1 - dive;
      return f;
    }

    if (p < 0.79) { // ---------- six rocks in order, and the eclipse ----------
      const out = ramp(p, 0.700, 0.724), R = wide ? min(0.31 * h, 0.2 * w) : 0.36 * w;
      const cx = wide ? 0.27 * w : 0.5 * w, cy = wide ? 0.55 * h : max(h + 0.02 * w, S.listEnd + 0.4 * w);
      f.day = p < COVER ? 1 : 0;
      f.stars = ramp(p, COVER, 0.79);
      f.key = unit([-0.5, 0.75, 0.55]);
      if (p < COVER) {
        const e = ramp(p, DIVE[1], 0.566), C = at(cx, cy), r = wr(R) * mix(0.4, 1, e) * (1 + out * 0.5);
        const M = mul(turnZ(0.62), rot(0.1 + look * 0.6, 1.1 + nod));
        const drop = (v: V3): V3 => [v[0], v[1] - out * wr(0.9 * h), v[2]];
        if (e > 0) {
          f.core = { c: drop(C), r: wr(R) * 0.2 * e, glow: 0 };
          f.rings.push({ c: drop(C), R: r, m: M, tube: max(wr(0.9), r * 0.005), alpha: e * (1 - out) });
        }
        services.forEach((_, i) => {
          const on = ramp(p, SVC0 + i * SVC_STEP - 0.012, SVC0 + i * SVC_STEP + 0.012), drift = 0.03 * r * sin(t * 0.6 + i * 2);
          const a = (i / 6) * TAU + t * 0.10 + p * 5;
          const loose = add(C, LOOSE[i].map((x) => x * r) as V3);
          loose[1] += drift;
          const orbit = add(C, apply(M, [cos(a) * r, sin(a) * r, 0]));
          const c = mix3(loose, orbit, on);
          c[1] += sin(on * PI) * r * 0.16;
          const s = wr(R) * (0.125 + 0.028 * sin(i * 3.3)) * (0.82 + 0.18 * on) * ramp(p, DIVE[1] + i * 0.004, DIVE[1] + 0.034 + i * 0.004);
          if (s > 0.001) f.rocks.push({ c: drop(c), s, m: rot(i + t * (0.5 - 0.3 * on), UP + i, i * 2 + t * 0.25 * (1 - on)), small: true });
        });
      }
      // the eclipse: the rock comes in from the right, its night side toward the camera
      const come = lin(p, 0.692, COVER), leave = ramp(p, COVER, 0.80);
      if (come > 0) {
        const V = processView(), near = f.cz - 1.75;
        const k = come * come * (3 - 2 * come);
        const a: V3 = [wr(w * 0.6) + 1.7, 0.6, 0], b: V3 = [0, 0, near];
        const arm = wr(V.r), end = at(V.x, V.y - V.r), s1 = arm * (wide ? 0.2 : 0.17);
        const c = leave > 0 ? mix3(b, end, 1 - (1 - leave) ** 2.4) : mix3(a, b, k);
        f.rocks.push({ c, s: leave > 0 ? mix(1.5, s1, 1 - (1 - leave) ** 2.4) : 1.5, m: rot(0.2 + p * 8, UP + 0.3, 1.2 + t * 0.06), night: ramp(come, 0.15, 0.75) });
        const n = max(k * (1 - leave), 0);
        f.key = unit(mix3(leave > 0 ? [-0.82, 0.42, 0.42] : [-0.5, 0.75, 0.55], [0.5, 0.35, -1], n));
        f.rim = unit([0.55, 0.45, -0.7]);
        // night covers the frame before the light goes
        f.day = p < COVER ? 1 - ramp(come, 0.86, 1) : 0;
        if (leave > 0) addStart(f, V, at, wr, leave, t);
      }
      return f;
    }

    // ---------- the steps and the engineer ----------
    const V = processView(), part = ramp(p, 0.894, 0.942), F = S.photo;
    const c0 = at(V.x, V.y), c1 = at(F.x, F.y), c = mix3(c0, c1, part);
    const R = mix(wr(V.r), wr(F.r) * 1.13, part);
    const arc = STEP_AT.reduce((s, x) => s + ramp(p, x - 0.017, x + 0.001), 0) / 4;
    const lean = (wide ? 1 : 0.16) * (1 - part), M = mul(turnZ(0.5 * lean), rot(look + part * PI * 2, 0.72 * lean + nod));
    const a = PI / 2 - arc * TAU - part * 1.9 - (part > 0 ? t * 0.14 * part : 0);
    const tube = max(wr(0.9), R * 0.0045);
    f.rings.push({ c, R, m: M, tube, alpha: 0.22 });
    if (arc > 0.003) f.rings.push({ c, R, m: mul(M, turnZ(arc >= 0.999 ? 0 : -arc * PI)), tube: tube * 1.7, arc: arc >= 0.999 ? PI : arc * PI });
    const s = mix(wr(V.r) * (wide ? 0.2 : 0.17), wr(F.r) * 0.17, part);
    f.rocks.push({ c: add(c, apply(M, [cos(a) * R, sin(a) * R, 0])), s, m: rot(0.2 + p * 8, UP + 0.3, 1.2 + t * 0.06), heat: 0.35 * (1 - part) });
    if (wide && part < 1) f.core = { c, r: wr(V.r) * 0.085 * (1 - part), glow: (0.55 + 0.04 * sin(t * 1.7)) * (1 - part), flare: 0.5 * (1 - part) };
    return f;
  }
  /** the process orbit fades in while the eclipse clears */
  function addStart(f: Frame, V: { x: number; y: number; r: number }, at: (x: number, y: number) => V3, wr: (px: number) => number, e: number, t: number) {
    const lean = S.wide ? 1 : 0.16, M = mul(turnZ(0.5 * lean), rot(S.mx * 0.35, 0.72 * lean + S.my * 0.22)), R = wr(V.r), c = at(V.x, V.y);
    const ring: Ring = { c, R, m: M, tube: max(wr(0.9), R * 0.0045), alpha: 0.22 * e };
    f.rings.push(ring);
    if (S.wide) { const core: Core = { c, r: R * 0.085 * e, glow: (0.55 + 0.04 * sin(t * 1.7)) * e, flare: 0.5 * e }; f.core = core; }
    const rock = f.rocks[f.rocks.length - 1], goal = add(c, apply(M, [0, R, 0])), k = 1 - (1 - e) ** 2.4;
    rock.c = mix3([0, 0, f.cz - 1.75], goal, k);
  }

  /* ------------------------------------------------------------- the loop */
  let prev = 0, slow = 0, raf = 0, shown = false;
  function frame(now: number) {
    raf = 0;
    if (document.hidden) return;
    const ms = prev ? now - prev : 16, dt = min(0.05, ms / 1000);
    prev = now; S.t += dt;
    if (scene.ready) {
      if (ms > 27) slow += ms > 120 ? 6 : 1; else slow = max(0, slow - 0.5);
      if (slow > 18 && S.scale > 0.6) { slow = 0; S.scale *= 0.82; scene.resize(S.w, S.h, S.scale); }
    }
    const P = readP(), Q = readQ(), ease = 1 - Math.exp(-dt * (S.wide ? 5.5 : 9));
    S.raw = abs(P - S.raw) < 0.00004 ? P : S.raw + (P - S.raw) * ease;
    S.p = S.wide ? S.raw : pace(S.raw);
    S.q = abs(Q - S.q) < 0.0002 ? Q : S.q + (Q - S.q) * ease;
    S.mx += (S.tmx - S.mx) * (1 - Math.exp(-dt * 3)); S.my += (S.tmy - S.my) * (1 - Math.exp(-dt * 3));
    if (S.p < 0.07) S.spin += dt * 0.13;

    const box = sheet.getBoundingClientRect(), atEnd = box.bottom <= S.h * 1.02 && box.top < 0;
    texts(S.p, S.q, atEnd);
    if (box.top > 0 || box.bottom < S.h) scene.draw(compose(S.p, S.q, S.t, atEnd || box.top < 0));
    if (scene.ready && !shown) { shown = true; root.classList.add('is-ready'); }
    raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && !document.hidden) { prev = 0; raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', wake);
  scene.onLost(() => { cancelAnimationFrame(raf); raf = -1; root.classList.remove('is-live', 'is-ready', 'is-day', 'is-sheet', 'is-moving'); });
  wake();
  return true;
}

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
