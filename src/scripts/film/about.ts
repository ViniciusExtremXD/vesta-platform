/* =========================================================================
   Vesta — the film of /about/.

     0  opening   the orbit frames the engineer
     1  the name  its rock comes close: 4 Vesta
     2  the orbit round the Sun, between Mars and Jupiter, radii to scale
     3  the fire  the goddess of the hearth: the rock opens
     4  (tail)    into the core: light
   ========================================================================= */

import { run } from './run';
import { view, type Disc, type Pin } from './stage';
import type { V3 } from './scene';
import { CUT, TAU, UP, apply, cos, lin, max, mix, mix3, mul, ramp, rot, sin, turnZ } from './math';
import { dive, thin } from './shots';

/** orbit radius (AU), period (years), drawn size (× the place), start */
const BODIES = { mars: [1.52, 1.88, 0.032, 2.1], vesta: [2.36, 3.63, 0.06, 5.5], jupiter: [5.2, 11.86, 0.085, 0.5] } as const;
let photo: Disc = { x: 0, y: 0, r: 1 };

run({
  day: (x) => x > 4.9,
  rest: () => ({ ...photo, r: photo.r * 1.13 }),
  measure(S) { photo = S.disc(S.el.querySelector('.vf-photo')!); },

  compose(S, x, t) {
    const D = S.along(x), k1 = ramp(x, 0.88, 1.16), k2 = ramp(x, 1.86, 2.14), k3 = ramp(x, 2.86, 3.14);
    // the centre of the world: the photo, then the rock, then the Sun, then the rock
    const { f, at, wr, px, look, nod } = view(S, { cx: mix(photo.x, D.x, k1), cy: mix(photo.y, D.y, k1) });
    const U = wr(D.r), d = lin(x, 4.02, 4.96);

    // the frame of the portrait
    const F = wr(photo.r) * 1.13, P = at(photo.x, photo.y), a0 = -0.95 + t * 0.14;
    const hold = 1 - ramp(x, 0.74, 0.96);
    if (hold > 0) f.rings.push({ c: P, R: F, m: rot(look, nod), tube: thin(wr, F), alpha: 0.7 * hold });

    // round the Sun
    const years = (x - 2) * 4.2 + t * 0.16, M = mul(turnZ(0.22), rot(0.08 + look, 1.02 + nod)), sun = k2 * (1 - k3), unitAu = (U * 1.06) / 5.2;
    const body = (b: readonly number[]): V3 => { const a = b[3] + (years / b[1]) * TAU; return apply(M, [cos(a) * b[0] * unitAu, sin(a) * b[0] * unitAu, 0]); };
    const pins: Pin[] = [];
    if (sun > 0.004) {
      f.core = { c: [0, 0, 0], r: U * 0.075 * sun, glow: sun * (0.8 + 0.04 * sin(t * 1.7)), flare: 0.5 * sun };
      for (const b of [BODIES.mars, BODIES.vesta, BODIES.jupiter]) {
        const R = b[0] * unitAu, own = b === BODIES.vesta;
        f.rings.push({ c: [0, 0, 0], R, m: M, tube: thin(wr, R) * (own ? 1.9 : 1), alpha: (own ? 1 : 0.3) * sun });
        if (!own) f.rocks.push({ c: body(b), s: U * b[2] * sun, m: rot(t * 0.1, UP + 0.2, 1), small: true });
      }
      const on = ramp(x, 2.16, 2.26) * (1 - ramp(x, 2.82, 2.9));
      for (const c of [[0, 0, 0] as V3, body(BODIES.mars), body(BODIES.vesta), body(BODIES.jupiter)]) pins.push({ ...px(c), on });
    }
    f.pins = pins;

    // 4 Vesta, the same rock all the way
    const inFrame: V3 = [P[0] + cos(a0) * F, P[1] + sin(a0) * F, 0];
    let c = mix3(inFrame, [0, 0, 0], k1), s = mix(wr(photo.r) * 0.17, U * 0.96, k1);
    if (k2 > 0) { c = mix3(c, body(BODIES.vesta), k2); s = mix(s, U * BODIES.vesta[2], k2); }
    if (k3 > 0) { c = mix3(c, [0, 0, 0], k3); s = mix(s, U * 0.84, k3); }
    const open = ramp(x, 3.2, 3.5), burn = ramp(x, 3.06, 3.36), pose = ramp(x, 2.9, 3.2);
    f.rocks.push({
      c, s, m: rot(mix(0.12, 0.3, pose) + look, UP + mix(0.34, 0.42, pose) + nod * 0.6, mix((0.6 + x * 1.2 + t * 0.09) % TAU, 1.1, pose)),
      heat: max(0.12 * (1 - k2), burn), open: open * 0.4 + ramp(d, 0, 0.8) * 1.3, cut: CUT,
    });
    if (open > 0) f.core = { c: [0, 0, 0], r: s * 0.4 * open, glow: burn * (0.97 + 0.05 * sin(t * 1.7)) };
    f.sun = 1 - 0.4 * burn;
    dive(S, f, d, s * 0.4);
    return f;
  },
});
