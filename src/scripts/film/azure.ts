/* =========================================================================
   Vesta — the film of /azure/.

     0  opening   the environment: a rock, and everything loose around it
     1  problem   more loose pieces appear, and all of it burns money
     2  stance    24 hours go round; at its hour each piece finds its place or leaves
     3  pillars   five orbits in order, one per pillar, round a lit core
     4  (tail)    into the core: light
   ========================================================================= */

import { run } from './run';
import { stepAt, view, type Stage } from './stage';
import type { V3 } from './scene';
import { CUT, OPEN_POSE, TAU, UP, apply, cos, lin, max, mix, mix3, mul, ramp, rnd, rot, sin, times, turnZ } from './math';
import { dial, dive, thin } from './shots';

const ORBITS = [0.44, 0.59, 0.74, 0.88, 1.02];
interface Piece { at: V3; s: number; hour: number; orbit: number; a: number; keep: boolean }
let pieces: Piece[] = [];

function scatter(n: number): Piece[] {
  const used = ORBITS.map(() => 0), out: Piece[] = [];
  for (let k = 0; k < n; k++) {
    const a = k * 2.39996 + rnd(k), y = 1 - (2 * (k + 0.5)) / n, r = Math.sqrt(1 - y * y), d = 0.86 + 0.34 * rnd(k + 5);
    const at: V3 = [cos(a) * r * d, y * d * 1.02, sin(a) * r * d * 0.9];
    const turn = Math.atan2(at[0], at[1]) / TAU, keep = rnd(k + 31) < 0.62, orbit = k % 5;
    out.push({ at, s: 0.035 + 0.055 * rnd(k + 17) ** 1.5, hour: (turn < 0 ? turn + 1 : turn) * 24, orbit, a: used[orbit]++, keep });
  }
  for (const p of out) p.a = (p.a / max(1, used[p.orbit])) * TAU + p.orbit * 1.3;
  return out;
}

const size = (S: Stage) => (S.wide ? 0.62 : 0.6);

run({
  day: (x) => x > 4.9,
  rest: (S) => S.room(0),
  start(S) { pieces = scatter(S.wide ? 34 : 18); },

  compose(S, x, t) {
    if (!pieces.length) pieces = scatter(S.wide ? 34 : 18);
    const D = S.along(x), { f, wr, look, nod } = view(S, { cx: D.x, cy: D.y });
    const U = wr(D.r), hours = lin(x, 2.12, 2.84) * 24.5, tidy = ramp(x, 2.16, 2.86);
    const burn = ramp(x, 0.9, 1.8) * (1 - tidy), order = ramp(x, 2.86, 3.12), d = lin(x, 4.02, 4.96);
    const tilt = mul(turnZ(0.34), rot(0.1 + look, 1.12 + nod));

    // the environment itself
    const open = ramp(x, 3.0, 3.24), big = mix(size(S) * (1 + 0.07 * burn), 0.2, tidy);
    f.rocks.push({
      c: [0, 0, 0], s: U * mix(big, 0.24, open), m: open > 0 ? mul(rot(look), OPEN_POSE) : rot(0.12 + look, UP + 0.34 + nod * 0.6, mix(0.6 + t * 0.07 + x * 0.6, 1.1, ramp(x, 2.5, 3))),
      heat: max(0.14, 0.95 * burn, 0.85 * open), open: open * (0.5 + 1.6 * ramp(d, 0, 0.5)), cut: CUT,
    });
    if (open > 0) f.core = { c: [0, 0, 0], r: U * 0.105 * open, glow: open * (0.95 + 0.05 * sin(t * 1.7)) };

    // the 24 hours, and the piece that goes round with them
    const clock = ramp(x, 2.0, 2.14) * (1 - ramp(x, 2.88, 3.0)), face = rot(look * 0.6, nod * 0.6), R = U * 1.2;
    f.rings.push(...dial([0, 0, 0], R, face, thin(wr, R), 24, hours, clock));
    if (clock > 0.01) {
      const a = (hours / 24.5) * TAU;
      f.rocks.push({ c: apply(face, [sin(a) * R, cos(a) * R, 0]), s: U * 0.075 * clock, m: rot(0.2 + x * 6, UP + 0.3, t * 0.1), heat: 0.4, small: true });
    }

    // the orbits, one per pillar
    const gone = 1 - ramp(d, 0.1, 0.5);
    if (order > 0 && gone > 0) ORBITS.forEach((r, i) => {
      const on = ramp(x, stepAt(3, i, 5) - 0.03, stepAt(3, i, 5) + 0.015) * (i < 4 ? 1 - ramp(x, stepAt(3, i + 1, 5) - 0.03, stepAt(3, i + 1, 5) + 0.015) : 1 - ramp(x, 3.9, 4));
      const q = r * U * mix(0.7, 1, order);
      f.rings.push({ c: [0, 0, 0], R: q, m: tilt, tube: thin(wr, q) * mix(1, 2.2, on), alpha: mix(0.26, 1, on) * order * gone });
    });

    pieces.forEach((p, k) => {
      const here = k % 5 < 2 ? 1 : ramp(x, 0.98 + (0.78 * k) / pieces.length, 1.05 + (0.78 * k) / pieces.length);
      const done = ramp(hours, p.hour, p.hour + 2.2);
      let s = p.s * U * here * (p.keep ? mix(1, 0.82, done) : 1 - done) * (1 - ramp(d, 0.1, 0.5));
      if (s < 0.002) return;
      // loose: each one wanders on its own
      const a = t * (0.05 + 0.05 * rnd(k)) * (1 - done) * (k % 2 ? 1 : -1);
      const free = times([p.at[0] * cos(a) + p.at[2] * sin(a), p.at[1] + 0.05 * sin(t * 0.5 + k), p.at[2] * cos(a) - p.at[0] * sin(a)], U);
      const b = p.a + t * 0.16 * (1.5 - ORBITS[p.orbit]) + x * 1.1, q = ORBITS[p.orbit] * U;
      const c = p.keep ? mix3(free, apply(tilt, [cos(b) * q, sin(b) * q, 0]), done) : times(free, 1 + 0.5 * done);
      f.rocks.push({ c, s, m: rot(k + t * 0.4 * (1 - done * 0.6), UP + k, k * 2 + t * 0.3), small: true, heat: burn * (0.5 + 0.5 * rnd(k + 3)) });
    });
    f.sun = 1 - 0.3 * burn;
    dive(S, f, d, U * 0.22);
    return f;
  },
});
