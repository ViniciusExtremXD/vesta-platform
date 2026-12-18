/* =========================================================================
   Vesta — the film of /websites/ and of each study (/work/concept-NN/).

     0  opening   a screen with a site on it
     1  before    the old site
     2  after     the screen goes back to raw rock and is carved again: the new site
     3  inside    the new site comes apart in its six layers
     4  (tail)    the camera goes into the page: the sheet below is its light

   Pictures (data-pictures): 0 before, 1 after, 2–7 the layers.
   ========================================================================= */

import { run } from './run';
import { pictures, stepAt, view, type Pin, type Stage } from './stage';
import type { Pane, Rock, V3 } from './scene';
import { PI, TAU, UP, apply, cos, floor, lin, max, min, mix, mul, ramp, rnd, rot, sin, turnZ } from './math';

const EXT: V3 = [1.376, 0.86, 0.05];
const THIN: V3 = [EXT[0], EXT[1], 0.008];

/** half width of the screen, px */
const wide = (S: Stage, i: number) => (S.wide ? min((i ? 0.225 : 0.245) * S.w, 0.56 * S.h) : min(0.45 * S.w, S.room(i).r * 1.55));

/** the study's notes point at places of the drawing (760 × 475) */
const notes = (S: Stage): [number, number][][] => JSON.parse(S.el.querySelector<HTMLElement>('[data-notes]')?.dataset.notes || '[[],[]]');
let points: [number, number][][] = [[], []];

run({
  day: (x, _n, bright) => x > (bright ? 4.42 : 4.76),

  rest(S) { const d = S.room(0); return { x: d.x, y: d.y, r: wide(S, 0) / 1.06 }; },
  start(S) { points = notes(S); return pictures(S, 2); },

  compose(S, x, t) {
    const opensOld = S.el.dataset.film === 'study';
    const D = S.along(x), { f, at, wr, px, look, nod } = view(S, { cx: D.x, cy: D.y });
    const i = min(3, floor(x)), sw = mix(wide(S, i), wide(S, min(3, i + 1)), ramp(x, i + 0.86, i + 1.1));
    const s = wr(sw) / EXT[0], idle = 0.03 * sin(t * 0.5);
    const yaw0 = S.wide ? -0.4 : -0.2, pitch0 = 0.07;

    if (x < 3) { // ---------- one solid screen, or the rock it is made of ----------
      const flip = opensOld ? 0 : ramp(x, 0.8, 1.14), old = opensOld ? x < 2.17 : flip > 0.5 && x < 2.17;
      const turn = ramp(x, 1.88, 2.56), melt = lin(x, 1.88, 2.12), made = lin(x, 2.2, 2.52);
      const raw = min(melt, 1 - made), lean = ramp(raw, 0, 1);
      const rock: Rock = {
        c: [0, 0, 0], s: s * mix(1, 0.94, lean),
        m: rot(yaw0 + look + idle + (x - 0.5) * 0.06 + flip * TAU + turn * TAU, pitch0 + nod + lean * 0.4, lean * 0.7),
        carve: x < 2.16 ? 1 - melt : made, page: x < 2.16 ? 1 : lin(x, 2.48, 2.8), tex: old ? 0 : 1, ext: EXT, heat: 0.55 * lean,
      };
      f.rocks.push(rock);
      // chips leave the rock while it is carved
      const go = lin(x, 1.96, 2.62);
      if (go > 0 && go < 1) for (let k = 0; k < (S.wide ? 16 : 8); k++) {
        const a = rnd(k) * TAU, b = rnd(k + 40) * 2 - 1, w = lin(go, rnd(k + 9) * 0.35, 0.65 + rnd(k + 9) * 0.35), q = s * (0.5 + 2.1 * w * (2 - w));
        const r = s * (0.03 + 0.06 * rnd(k + 70)) * sin(PI * w);
        if (r > 0.002) f.rocks.push({ c: [cos(a) * q * (cos(a) < 0 ? 0.66 : 1), b * q * 0.8, sin(a) * q * 0.5 + 0.1], s: r, m: rot(k + go * 5, UP + k, go * 7), small: true });
      }
      if (points[0].length) {
        const set = x < 2 ? 0 : 1, ready = set ? ramp(x, 2.78, 2.86) : ramp(x, 1.1, 1.2) * (1 - ramp(x, 1.84, 1.9));
        f.pins = points[set].map(([u, v], k) => {
          const p = apply(rock.m, [((u / 760) * 2 - 1) * EXT[0] * s, (1 - (v / 475) * 2) * EXT[1] * s, EXT[2] * s]);
          const on = ramp(x, stepAt(set + 1, k, 4) - 0.02, stepAt(set + 1, k, 4) + 0.02);
          return { ...px(p), on: ready * on } as Pin;
        });
        if (!S.wide) f.pins = [];
      }
      return f;
    }

    // ---------- the six layers, and into the page ----------
    const apart = ramp(x, 3.02, 3.26) * (1 - ramp(x, 3.86, 4.04)), into = lin(x, 4.04, 4.64);
    const go = ramp(into, 0, 1), big = max(S.w * 0.64, S.h * 1.04);
    if (go > 0) { f.cx = mix(D.x, S.w / 2, go); f.cy = mix(D.y, S.h / 2, go); }
    const k = (wr(mix(sw, big, go ** 1.6)) / EXT[0]) * mix(1, S.wide ? 0.74 : 0.7, apart);
    const turn = (1 - go), m = mul(rot(0, (pitch0 + nod) * turn * (1 - apart) - 0.98 * apart), rot((yaw0 + look + idle + 0.15) * turn * (1 - apart)));
    // laid out: each sheet lies over the last, seen from above and turned a little
    const flat = mul(m, turnZ((0.5 + look * 0.6) * apart));
    const size = (e: V3): V3 => [e[0] * k, e[1] * k, e[2] * k];
    f.panes = [];
    if (apart < 0.004) {
      f.panes.push({ c: [0, 0, 0], m, ext: size(EXT), tex: 1, alpha: 1 - ramp(x, 4.66, 4.9) });
      if (x > 4.645) { f.day = 1; f.stars = 0; }
      return f;
    }
    const gap = apart * 0.4 * k;
    for (let n = 0; n < 6; n++) {
      const on = ramp(x, stepAt(3, n, 6) - 0.03, stepAt(3, n, 6) + 0.015) * (n < 5 ? 1 - ramp(x, stepAt(3, n + 1, 6) - 0.03, stepAt(3, n + 1, 6) + 0.015) : 1) * apart;
      const c = apply(flat, [0, 0, (n - 2.5) * gap + on * 0.1 * k + 0.001 * n]);
      f.panes.push({ c, m: flat, ext: size(THIN), tex: 2 + n, glass: 1, lit: mix(mix(1, 0.6, apart), 1, on), edge: on, alpha: mix(1, 0.34 + 0.66 * on, apart) } satisfies Pane);
    }
    return f;
  },
});
