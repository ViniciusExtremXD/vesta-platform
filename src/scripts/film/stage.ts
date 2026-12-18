/* =========================================================================
   Vesta — the stage every film plays on (home.ts, sites.ts, azure.ts…).

   The stage reads the scroll, shows the chapters, hands the plain page over to
   the film and closes it with the logo. A film only says where things are at a
   given moment x of its story.

   Markup (src/components/film/Shell.astro):
     .vf-film      the chapters (.vf-chapter). In a page's film x counts
                   chapters: 1.5 is halfway through the second. data-len is how
                   many screens of scroll a chapter takes (data-len-m: phones),
                   data-tail on .vf-film, the same after the last one. data-out:
                   when it leaves (fractions of the chapter); data-stay: never.
                   The home film has its own clock: data-in / data-out.
     [data-steps]  a list whose items light up one by one
     [data-pin]    labels that follow a point of the scene
     .vf-sheet     the running text, in the light
     .vf-last      the close: the core of the rock lands as the star of the logo
   ========================================================================= */

import { createScene, type Frame, type Scene, type V3 } from './scene';
import { CUT, OPEN_POSE, abs, clamp, max, min, mix, mul, ramp, rot, sin, unit } from './math';

export interface Disc { x: number; y: number; r: number }
interface Chapter { el: HTMLElement; still: boolean; wide: number[][]; phone: number[][]; foot: number; steps: HTMLElement[] }

export interface Stage {
  el: HTMLElement;
  scene: Scene;
  /** ?filme=limpo: for the still images */
  plain: boolean;
  w: number;
  h: number;
  wide: boolean;
  x: number;
  q: number;
  t: number;
  mx: number;
  my: number;
  chapters: Chapter[];
  star: Disc;
  /** where an element rests: centre and half width, px */
  disc(el: Element): Disc;
  /** the free place beside (or, on phones, under) the text of chapter i */
  room(i: number): Disc;
  /** the free place at moment x, moving from one chapter's to the next */
  along(x: number): Disc;
}
export interface Pin { x: number; y: number; on: number }
export interface Film {
  /** where the protagonist rests on the first screen: the still holds that place */
  rest(S: Stage): Disc;
  compose(S: Stage, x: number, t: number): Frame & { pins?: Pin[] };
  /** pictures, once the scene is ready; the still stays until the promise is kept */
  start?(S: Stage): void | Promise<unknown>;
  measure?(S: Stage): void;
  /** per-frame text of its own */
  write?(S: Stage, x: number): void;
  /** is the scene bright here? (dark ink on the top bar) */
  day?(x: number, n: number, bright: boolean): boolean;
  /** the home film's clock on phones: fraction of the scroll → moment, and back */
  pace?: { read(f: number): number; write(x: number): number };
}

const root = document.documentElement;
/** a list lights up in this part of its chapter */
const LIST: [number, number] = [0.24, 0.84];
export const stepAt = (chapter: number, k: number, n: number) => chapter + LIST[0] + ((LIST[1] - LIST[0]) * k) / n;

/** the usual view: protagonist at the centre of the world, shown at (cx, cy) */
export function view(S: Stage, o: Partial<Frame> = {}) {
  const focal = S.h * 1.539;
  const f: Frame & { pins?: Pin[] } = {
    w: S.w, h: S.h, t: S.t, focal, cx: S.w / 2, cy: S.h / 2, cz: 7, day: 0, stars: 1, sun: 1,
    key: unit([-0.82, 0.42, 0.42]), rim: unit([0.62, 0.2, -0.76]),
    rocks: [], rings: [], env: [S.mx * 0.9 + S.x * 0.55, S.my * 0.5], ...o,
  };
  return {
    f,
    at: (x: number, y: number, z = 0): V3 => [((x - f.cx) / focal) * (f.cz - z), ((f.cy - y) / focal) * (f.cz - z), z],
    wr: (px: number) => (px / focal) * f.cz,
    px: (p: V3): { x: number; y: number } => ({ x: f.cx + (focal * p[0]) / (f.cz - p[2]), y: f.cy - (focal * p[1]) / (f.cz - p[2]) }),
    look: S.mx * 0.35,
    nod: S.my * 0.22,
  };
}

/** the close, the same on every page: the rock opens and its core becomes the star */
function closing(S: Stage): Frame {
  const { w, h, q, t, wide } = S, { f, at, wr, look } = view(S);
  const P = S.star, e = ramp(q, 0.06, 0.44), size = wide ? 0.115 * h : 0.2 * w;
  const x = mix(w * 1.12, P.x, e), y = mix(h * 0.16, P.y, e) - sin(e * Math.PI) * 0.06 * h;
  const open = ramp(q, 0.4, 0.62), gone = ramp(q, 0.5, 0.68), c = at(x, y), s = wr(size) * (1 - gone);
  if (s > 0.004) f.rocks.push({ c, s, m: mul(rot((1 - e) * 2.4 + look), OPEN_POSE), heat: ramp(q, 0.2, 0.42), open: open * 2.4, cut: CUT });
  const r = wr(mix(size * 0.36, P.r, ramp(q, 0.42, 0.66)));
  f.core = { c, r: r * ramp(q, 0.3, 0.42), glow: 0.35 + 0.65 * ramp(q, 0.36, 0.55) + 0.05 * sin(t * 1.8), flare: ramp(q, 0.56, 0.74) };
  f.env[0] = q * 2 + S.mx * 0.9;
  return f;
}

export function play(film: Film): boolean {
  const el = document.querySelector<HTMLElement>('[data-film]');
  if (!el) return false;
  const $ = <T extends HTMLElement = HTMLElement>(s: string) => el.querySelector<T>(s);
  const $$ = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(el.querySelectorAll<T>(s));

  const asked = new URLSearchParams(location.search);
  const force = asked.has('filme');
  const coarse = matchMedia('(pointer: coarse)').matches;
  const low = innerWidth <= 860 || coarse;
  // where the reader is on the plain page, to land on the same subject in the film
  let spot: Element | null = null;
  try { spot = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null; } catch { /* odd hash */ }
  if (spot && abs(spot.getBoundingClientRect().top) > innerHeight * 0.6) spot = null;
  const reading = scrollY > 60 ? spot || $$('section').filter((s) => s.getBoundingClientRect().top < innerHeight * 0.5).pop() : undefined;
  const made = createScene($('.vf-scene') as unknown as HTMLCanvasElement, low, force);
  if (!made) return false;
  const scene: Scene = made;
  root.classList.add('is-live');

  const reel = $('.vf-film')!, sheet = $('.vf-sheet'), last = $('.vf-last'), finale = $('.vf-finale'), star = $('.vf-star');
  const bar = $('.vf-bar i'), note = $('[data-note]'), pins = $$('[data-pin]');
  const nums = (s: string | undefined) => (s || '').split(' ').map(Number);

  /* chapters: the home film gives moments; the others, lengths */
  const clock = film.pace;
  const lens: [number[], number[]] = [[], []];
  const chapters: Chapter[] = $$('.vf-chapter').map((c, i) => {
    const d = c.dataset, still = 'still' in d, steps = Array.from(c.querySelectorAll<HTMLElement>('[data-steps] > li'));
    if (clock) return { el: c, still, steps, foot: 0, wide: [nums(d.in), nums(d.out)], phone: [nums(d.inM || d.in), nums(d.outM || d.out)] };
    lens[0].push(Number(d.len || 1.4)); lens[1].push(Number(d.lenM || d.len || 1.1));
    const inn = i ? [i + 0.08, i + 0.22] : [-1, -1], out = 'stay' in d ? [1e3, 1e3] : nums(d.out || '0.89 1').map((v) => i + v);
    return { el: c, still, steps, foot: 0, wide: [inn, out], phone: [inn, out] };
  });
  const bright = 'bright' in el.dataset; // the last page the camera enters is a light one
  const n = chapters.length, tail = Number(reel.dataset.tail || 0);
  if (!clock) { lens[0].push(tail); lens[1].push(Number(reel.dataset.tailM || tail)); }
  const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);
  const read = (f: number): number => {
    if (clock) return S.wide ? f : clock.read(f);
    const L = lens[S.wide ? 0 : 1];
    let y = f * sum(L);
    for (let i = 0; i < L.length; i++) { if (y <= L[i] && L[i] > 0) return i + y / L[i]; y -= L[i]; }
    return tail ? n + 1 : n;
  };
  const write = (x: number): number => {
    if (clock) return S.wide ? x : clock.write(x);
    const L = lens[S.wide ? 0 : 1], i = min(L.length - 1, Math.floor(x));
    return clamp((sum(L.slice(0, i)) + L[i] * (x - i)) / max(0.001, sum(L)));
  };

  const R = { raw: 0, yFilm: 1, yLast: 1, hLast: 1, scale: 1, tmx: 0, tmy: 0 };
  const S: Stage = {
    el, scene, plain: asked.get('filme') === 'limpo', w: 1, h: 1, wide: true, x: 0, q: 0, t: 0, mx: 0, my: 0, chapters, star: { x: 0, y: 0, r: 1 },
    disc(e) {
      const c = e.closest<HTMLElement>('.vf-chapter'), keep = c?.style.transform;
      if (c) c.style.transform = '';
      const r = e.getBoundingClientRect();
      if (c) c.style.transform = keep || '';
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 };
    },
    room(i) {
      const { w, h, wide } = S;
      // a chapter with a list (or data-tight) needs more of the width for its text
      const c = chapters[i], tight = !!c && (c.steps.length > 0 || 'tight' in c.el.dataset);
      if (wide) return tight ? { x: 0.74 * w, y: 0.51 * h, r: min(0.215 * w, 0.36 * h) } : { x: 0.7 * w, y: 0.5 * h, r: min(0.25 * w, 0.4 * h) };
      const top = min(chapters[i]?.foot || h * 0.5, h * 0.74), free = h - top;
      return { x: 0.5 * w, y: top + free * 0.5, r: min(0.43 * w, free * 0.44) };
    },
    along(x) {
      let d = S.room(0);
      for (let i = 1; i < chapters.length; i++) {
        const k = ramp(x, i - 0.14, i + 0.1), b = S.room(i);
        if (k <= 0) break;
        d = { x: mix(d.x, b.x, k), y: mix(d.y, b.y, k), r: mix(d.r, b.r, k) };
      }
      return d;
    },
  };

  function measure() {
    S.w = innerWidth; S.h = scene.canvas.clientHeight || innerHeight; S.wide = S.w > 860;
    if (!clock) reel.style.height = `${((sum(lens[S.wide ? 0 : 1]) + 1) * S.h).toFixed(0)}px`;
    R.yFilm = reel.offsetHeight;
    if (last) { R.yLast = last.offsetTop + el!.offsetTop; R.hLast = last.offsetHeight; }
    if (star) S.star = S.disc(star);
    // the resting place of the text, free of the chapter's own shift
    for (const c of chapters) {
      const keep = c.el.style.transform;
      c.el.style.transform = '';
      const end = Array.from(c.el.children).filter((k) => !k.matches('.vf-still')).pop();
      c.foot = end ? end.getBoundingClientRect().bottom : 0;
      c.el.style.transform = keep;
    }
    film.measure?.(S);
    // the still that holds the place until the scene is ready
    const O = film.rest(S);
    el!.style.setProperty('--rock-x', `${O.x}px`);
    el!.style.setProperty('--rock-y', `${O.y}px`);
    el!.style.setProperty('--rock-r', `${O.r}px`);
  }
  let sized = '';
  function resize() {
    measure();
    const now = `${S.w}x${S.h}`;
    if (now !== sized) { sized = now; scene.resize(S.w, S.h, R.scale); }
  }
  const readP = () => clamp(scrollY / max(1, R.yFilm - S.h));
  const readQ = () => (last ? clamp((scrollY - (R.yLast - S.h)) / max(1, R.hLast)) : 0);
  const place = (x: number) => write(x) * (R.yFilm - S.h);
  /** the moment when a chapter reads best */
  const rest = (c: Chapter) => { const [a, b] = S.wide ? c.wide : c.phone; return a[0] < 0 ? 0 : mix(a[1], min(b[0], clock ? 1 : a[1] + 0.7), clock ? 0.35 : 0.06); };

  el.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"], a[data-go]');
    if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey) return;
    let x = a.dataset.go === undefined ? -1 : Number(a.dataset.go);
    if (x < 0) {
      if (a.pathname !== location.pathname || a.hash.length < 2) return;
      const c = chapters.find((k) => k.el.id === a.hash.slice(1));
      if (!c) return;
      x = rest(c);
    }
    e.preventDefault();
    scrollTo({ top: place(x), behavior: 'smooth' });
  });
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    R.tmx = e.clientX / S.w - 0.5; R.tmy = e.clientY / S.h - 0.5;
  }, { passive: true });

  R.scale = min(devicePixelRatio || 1, low ? 2 : 1.75);
  resize();
  addEventListener('resize', resize);
  if (sheet) new ResizeObserver(measure).observe(sheet);
  if (reading) {
    const c = chapters.find((k) => k.el === reading || k.el.contains(reading));
    if (c) scrollTo({ top: place(rest(c)), behavior: 'instant' });
    else reading.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  R.raw = readP(); S.x = read(R.raw); S.q = readQ();

  // the first words are there at once, before any frame is drawn
  texts(S.x, S.q, false);
  Promise.resolve(document.fonts?.ready).then(measure);
  let open = false;
  const begin = () => {
    if (!scene.ready) { setTimeout(begin, 120); return; }
    const wait = new Promise((r) => setTimeout(r, 8000)); // a slow network does not hold the film forever
    Promise.race([Promise.resolve(film.start?.(S)), wait]).then(() => { open = true; });
  };
  begin();

  // ?filme: accepts software rendering and lets the tests stop at any frame
  if (force) (window as unknown as { __film?: object }).__film = {
    ready: () => open,
    place: (x: number) => (x > 0 ? S.along(x) : film.rest(S)),
    seek: (x: number) => scrollTo({ top: place(x), behavior: 'instant' }),
    close: (q: number) => scrollTo({ top: R.yLast - S.h + q * R.hLast, behavior: 'instant' }),
  };

  /* ------------------------------------------------------------- the text */
  function texts(x: number, q: number, atEnd: boolean) {
    const { wide } = S;
    chapters.forEach((c, i) => {
      const [from, to] = wide ? c.wide : c.phone;
      const a = from[0] < 0 ? 1 : ramp(x, from[0], from[1]);
      const z = to[0] > 1 && clock ? 0 : ramp(x, to[0], to[1]);
      const o = atEnd ? 0 : a * (1 - z);
      c.el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      c.el.style.opacity = o.toFixed(3);
      c.el.inert = o < 0.5;
      if (!c.still) c.el.style.transform = `translate3d(0, ${(((1 - a) - z) * (wide ? 46 : 22)).toFixed(1)}px, 0)`;
      if (o > 0.01 && !clock) c.steps.forEach((li, k) => {
        const on = k ? ramp(x, stepAt(i, k, c.steps.length) - 0.03, stepAt(i, k, c.steps.length) + 0.015) : 1;
        const off = k < c.steps.length - 1 ? ramp(x, stepAt(i, k + 1, c.steps.length) - 0.03, stepAt(i, k + 1, c.steps.length) + 0.015) : 0;
        li.style.setProperty('--on', on.toFixed(3));
        li.style.setProperty('--now', (on * (1 - off)).toFixed(3));
      });
    });
    film.write?.(S, x);
    if (finale) {
      finale.style.visibility = atEnd ? 'visible' : 'hidden';
      finale.inert = !atEnd || q < 0.6;
      finale.style.setProperty('--letters', (atEnd ? ramp(q, 0.42, 0.62) : 0).toFixed(3));
      finale.style.setProperty('--rest', (atEnd ? ramp(q, 0.68, 0.8) : 0).toFixed(3));
    }
    const end = clock ? 1 : n + (tail ? 1 : 0);
    bar?.style.setProperty('--p', (atEnd ? 1 : clamp(x / end)).toFixed(4));
    if (note) {
      const [a, b] = nums(note.dataset.note);
      const on = atEnd ? 0 : (a <= 0 ? 1 : ramp(x, a, a + 0.12)) * (1 - ramp(x, b - 0.12, b));
      note.style.opacity = on.toFixed(3);
      note.style.visibility = on > 0.01 ? 'visible' : 'hidden';
    }

    const box = sheet?.getBoundingClientRect(), covered = !!box && box.top < 40 && box.bottom > 60;
    root.classList.toggle('is-day', covered || (!atEnd && !!film.day?.(x, n, bright)));
    root.classList.toggle('is-sheet', covered);
    root.classList.toggle('is-moving', x > (clock ? 0.006 : 0.05));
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
      if (slow > 18 && R.scale > 0.6) { slow = 0; R.scale *= 0.82; scene.resize(S.w, S.h, R.scale); }
    }
    // a long jump (an anchor, the Home key) is caught up faster than a turn of the wheel
    const P = readP(), Q = readQ(), hurry = 1 + min(1.6, abs(P - R.raw) * 8), ease = 1 - Math.exp(-dt * (S.wide ? 5.5 : 9) * hurry);
    R.raw = abs(P - R.raw) < 0.00004 ? P : R.raw + (P - R.raw) * ease;
    S.x = read(R.raw);
    S.q = abs(Q - S.q) < 0.0002 ? Q : S.q + (Q - S.q) * ease;
    S.mx += (R.tmx - S.mx) * (1 - Math.exp(-dt * 3)); S.my += (R.tmy - S.my) * (1 - Math.exp(-dt * 3));

    const box = sheet?.getBoundingClientRect(), atEnd = !!box && box.bottom <= S.h * 1.02 && box.top < 0;
    texts(S.x, S.q, atEnd);
    if (!box || box.top > 0 || box.bottom < S.h) {
      const f = atEnd || (box && box.top < 0) ? closing(S) : film.compose(S, S.x, S.t);
      scene.draw(f);
      const list = (f as { pins?: Pin[] }).pins;
      pins.forEach((p, i) => {
        const at = list?.[i], on = at ? at.on : 0;
        p.style.opacity = on.toFixed(3);
        p.style.visibility = on > 0.01 ? 'visible' : 'hidden';
        if (at && on > 0.01) p.style.transform = `translate3d(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px, 0)`;
      });
    }
    if (open && !shown) { shown = true; root.classList.add('is-ready'); }
    raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf && !document.hidden) { prev = 0; raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', wake);
  scene.onLost(() => {
    cancelAnimationFrame(raf); raf = -1;
    root.classList.remove('is-live', 'is-ready', 'is-day', 'is-sheet', 'is-moving');
    reel.style.height = '';
  });
  wake();
  return true;
}

/** Loads pictures for the scene off the main thread. The markup lists them in
    data-pictures. Kept when the first `need` are in place. */
export function pictures(S: Stage, need: number): Promise<unknown> {
  const list = JSON.parse(S.el.dataset.pictures || '[]') as { s: string; l: string }[];
  const load = async (i: number) => {
    try {
      const blob = await (await fetch(S.wide ? list[i].l : list[i].s)).blob();
      S.scene.setTexture(i, await createImageBitmap(blob, { premultiplyAlpha: 'premultiply' }));
    } catch { /* the slab keeps its light */ }
  };
  const first = Promise.all(list.slice(0, need).map((_, i) => load(i)));
  // the rest one by one, with room to breathe: each upload costs a few milliseconds
  first.then(async () => { for (let i = need; i < list.length; i++) { await load(i); await new Promise((r) => setTimeout(r, 120)); } });
  return first;
}
