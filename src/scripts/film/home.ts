/* =========================================================================
   Vesta — the home film. The stage (stage.ts) reads the scroll and shows the
   text; here p runs 0 → 1 through the story.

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

import { view, type Disc, type Stage } from './stage';
import { run } from './run';
import { drawPage, type PageCopy } from './page';
import type { Core, Frame, Ring, Rock, V3 } from './scene';
import { CUT, PI, TAU, UP, add, apply, lin, max, min, mix, mix3, mul, ramp, rot, sin, cos, turnZ, unit } from './math';

const DIVE = [0.448, 0.522] as const;
const SVC0 = 0.578;
const SVC_STEP = 0.019;
const COVER = 0.746;
/** where each rock floats before its service puts it in orbit (× orbit radius) */
const LOOSE: V3[] = [[-0.92, 0.82, 0.2], [0.5, 1.02, -0.3], [-0.5, -0.98, 0.3], [0.72, -0.82, -0.2], [-1.16, -0.3, -0.4], [0.08, 0.5, 0.5]];
const STEP_AT = [0.806, 0.828, 0.85, 0.872];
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

/* ------------------------------------------------------------------ film */

/** resting places of the text, and the pieces the scene follows */
const L = { hero: 0, site: 0, fire: 0, list: 0, spin: 0.6, t: 0, photo: { x: 0, y: 0, r: 1 } as Disc, services: [] as HTMLElement[], steps: [] as HTMLElement[] };

const under = (S: Stage, end: number, px: number) => max(end + (S.h - end) * 0.5, end + px * 1.12 + 14);
const processView = (S: Stage): Disc => {
  const { w, h } = S;
  if (S.wide) return { x: 0.27 * w, y: 0.52 * h, r: min(0.36 * h, 0.2 * w) };
  const r = min(0.275 * h, 0.415 * w);
  return { x: 0.5 * w, y: max(0.5 * h, 196 + r * 1.08), r };
};

/** the process orbit fades in while the eclipse clears */
function addStart(S: Stage, f: Frame, V: Disc, at: (x: number, y: number) => V3, wr: (px: number) => number, e: number, t: number) {
  const lean = S.wide ? 1 : 0.16, M = mul(turnZ(0.5 * lean), rot(S.mx * 0.35, 0.72 * lean + S.my * 0.22)), R = wr(V.r), c = at(V.x, V.y);
  const ring: Ring = { c, R, m: M, tube: max(wr(0.9), R * 0.0045), alpha: 0.22 * e };
  f.rings.push(ring);
  if (S.wide) { const core: Core = { c, r: R * 0.085 * e, glow: (0.55 + 0.04 * sin(t * 1.7)) * e, flare: 0.5 * e }; f.core = core; }
  const rock = f.rocks[f.rocks.length - 1], goal = add(c, apply(M, [0, R, 0])), k = 1 - (1 - e) ** 2.4;
  rock.c = mix3([0, 0, f.cz - 1.75], goal, k);
}

run({
  pace: { read: pace, write: unpace },
  day: (p) => p > DIVE[1] - 0.004 && p < COVER - 0.015,

  /** the rock at rest on the first screen: centre and radius, px */
  rest(S) {
    const { w, h, wide } = S, r = wide ? min(0.25 * w, 0.4 * h) : min(0.43 * w, 0.245 * h);
    return { x: (wide ? 0.7 : 0.5) * w, y: wide ? 0.5 * h : under(S, L.hero, r * 0.82), r };
  },

  measure(S) {
    const $ = (s: string) => S.el.querySelector<HTMLElement>(s)!;
    const foot = (q: HTMLElement) => { const c = q.closest<HTMLElement>('.vf-chapter')!, t = c.style.transform; c.style.transform = ''; const y = q.getBoundingClientRect().bottom; c.style.transform = t; return y; };
    L.hero = foot($('#topo .vf-actions')); L.site = foot($('#sites .vf-more')); L.fire = foot($('#fogo .vf-lead')); L.list = foot($('#nuvem .vf-more'));
    L.photo = S.disc($('.vf-photo'));
    L.services = Array.from(S.el.querySelectorAll<HTMLElement>('.vf-services li'));
    L.steps = Array.from(S.el.querySelectorAll<HTMLElement>('.vf-steps li'));
    const R = processView(S), root = document.documentElement;
    root.style.setProperty('--orbit', `${R.r}px`);
    root.style.setProperty('--orbit-y', `${R.y}px`);
  },

  start(S) {
    const css = getComputedStyle(S.el), sans = css.getPropertyValue('--font-sans') || 'sans-serif', serif = css.getPropertyValue('--font-serif') || 'serif';
    S.scene.setTexture(0, drawPage(JSON.parse(S.el.dataset.page || '{}') as PageCopy, sans, serif));
  },

  write(S, p) {
    L.services.forEach((li, i) => li.style.setProperty('--on', ramp(p, SVC0 + i * SVC_STEP - 0.008, SVC0 + i * SVC_STEP + 0.006).toFixed(3)));
    L.steps.forEach((li, i) => {
      const a = STEP_AT[i] - 0.018, b = i < 3 ? STEP_AT[i + 1] - 0.018 : 9;
      li.style.setProperty('--on', (S.wide ? ramp(p, STEP_AT[i] - 0.013, STEP_AT[i]) : ramp(p, a, a + 0.005) * (1 - ramp(p, b - 0.005, b))).toFixed(3));
    });
  },

  compose(S, p, t) {
    const { w, h, wide } = S, { f, at, wr, look, nod } = view(S, { env: [S.mx * 0.9 + p * 4, S.my * 0.5] }), focal = f.focal;
    if (p < 0.07) L.spin += max(0, t - L.t) * 0.13;
    L.t = t;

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
      const homeY = wide ? 0.5 * h : mix(mix(under(S, L.hero, rockPx * 0.82), under(S, L.site, slabPx * 0.86), ramp(p, 0.06, 0.13)), under(S, L.fire, rockPx * 0.8), ramp(p, 0.28, 0.34));
      const go = ramp(p, DIVE[0] - 0.01, DIVE[0] + 0.045);
      f.cx = mix(homeX, w / 2, go); f.cy = mix(homeY, h / 2, go);

      // spinning rock → facing slab → the pose in which it opens
      const full = Math.ceil(L.spin / TAU) * TAU, later = ramp(p, 0.268, 0.345);
      const yaw = mix(mix(0.12 + look, (wide ? -0.36 : -0.2) + 0.22 * ramp(p, 0.15, 0.27) + look * 0.7, face), 0.3 + look * 0.5, later);
      const pitch = mix(mix(UP + 0.34 + nod, 0.07 + nod, face), UP + 0.42 + nod * 0.5, later);
      const roll = mix(mix(L.spin + p * 10, full, face), full + 1.1, later);
      const rock: Rock = { c: [0, 0, 0], s: 1, m: rot(yaw, pitch, roll), carve, page: lin(p, 0.158, 0.236) };
      rock.heat = max(0.16 * (1 - ramp(p, 0.04, 0.08)) * (0.8 + 0.2 * sin(t)), ramp(p, 0.315, 0.39));
      rock.open = open * 0.40 + ramp(p, DIVE[0] - 0.01, DIVE[1] - 0.012) * 1.15 + (open > 0 ? 0.012 * sin(t * 0.9) * open : 0);
      rock.cut = CUT;
      f.rocks.push(rock);

      if (open > 0) f.core = { c: [0, 0, 0], r: 0.40 * ramp(p, 0.365, 0.41), glow: burn * (1 + 0.05 * sin(t * 1.7)) * (1 + dive * 0.5), fill: ramp(p, DIVE[1] - 0.032, DIVE[1] - 0.006) };
      const lone = ramp(p, 0.015, 0.06);
      if (lone < 1 && wide && !S.plain) f.rings.push({ c: [0, 0, 0], R: 1.42, m: mul(turnZ(0.36), rot(0.15 + look, 1.31)), tube: 0.0035, alpha: 0.55 * (1 - lone) });
      f.sun = 1 - 0.45 * burn;
      f.stars = 1 - dive;
      return f;
    }

    if (p < 0.79) { // ---------- six rocks in order, and the eclipse ----------
      const out = ramp(p, 0.700, 0.724), R = wide ? min(0.31 * h, 0.2 * w) : 0.36 * w;
      const cx = wide ? 0.27 * w : 0.5 * w, cy = wide ? 0.55 * h : max(h + 0.02 * w, L.list + 0.4 * w);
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
        L.services.forEach((_, i) => {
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
        const V = processView(S), near = f.cz - 1.75;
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
        if (leave > 0) addStart(S, f, V, at, wr, leave, t);
      }
      return f;
    }

    // ---------- the steps and the engineer ----------
    const V = processView(S), part = ramp(p, 0.894, 0.942), F = L.photo;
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
  },
});
