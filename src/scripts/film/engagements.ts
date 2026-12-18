/* =========================================================================
   Vesta — the film of /engagements/: the three ways to work.

     0  opening   the rock, with three companions in orbit
     1  review    a line of light reads the rock from pole to pole; nothing moves
     2  project   it opens, what was left over goes away, and it closes again
     3  operation a year goes round it, month by month
   The sheet comes up over the last one.
   ========================================================================= */

import { run } from './run';
import { view } from './stage';
import { CUT, OPEN_POSE, PI, TAU, UP, apply, cos, lin, mix, mul, ramp, rnd, rot, sin, turnZ, unit } from './math';
import { dial, thin } from './shots';

run({
  rest: (S) => S.room(0),

  compose(S, x, t) {
    const D = S.along(x), { f, wr, look, nod } = view(S, { cx: D.x, cy: D.y });
    const U = wr(D.r), part = ramp(x, 1.9, 2.1) * (1 - ramp(x, 2.94, 3.08)), year = ramp(x, 2.94, 3.12);
    const size = mix(mix(S.wide ? 0.78 : 0.8, 0.86, ramp(x, 0.86, 1.06)), 0.46, year), s = U * size;
    const spin = 0.6 + t * 0.07 * (1 - part) + x * 0.4;
    // the reading: down and up, always the same pace
    const read = ramp(x, 1.0, 1.14) * (1 - ramp(x, 1.84, 1.94)), y = 0.86 * sin(t * 0.75);
    const open = ramp(x, 2.08, 2.34) * (1 - ramp(x, 2.72, 2.92));

    const pose = part > 0.999 ? mul(rot(look), OPEN_POSE) : rot(mix(0.12, 0.3, part) + look, UP + mix(0.34, 0.42, part) + nod * 0.6, mix(spin % TAU, 1.1, part));
    f.rocks.push({ c: [0, 0, 0], s, m: pose, heat: 0.14 * (1 - part) * (1 - read) + 0.8 * ramp(x, 2.0, 2.3) * (1 - ramp(x, 2.66, 2.9)), open: open * 0.36, cut: CUT, scan: [y, read] });
    if (open > 0.01) f.core = { c: [0, 0, 0], r: s * 0.36 * open, glow: open * (0.95 + 0.05 * sin(t * 1.7)) };

    if (read > 0) {
      const r = s * Math.sqrt(Math.max(0.12, 1.32 - y * y * 0.94));
      f.rings.push({ c: [0, y * s, 0], R: r, m: rot(0, PI / 2 - 0.16), tube: thin(wr, r) * 1.3, alpha: 0.9 * read });
    }

    // three companions, until the reading starts
    const three = 1 - ramp(x, 0.78, 1.0), M = mul(turnZ(0.36), rot(0.15 + look, 1.26)), R = U * 1.16;
    if (three > 0) {
      f.rings.push({ c: [0, 0, 0], R, m: M, tube: thin(wr, R), alpha: 0.6 * three });
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * TAU + t * 0.14 + x;
        f.rocks.push({ c: apply(M, [cos(a) * R, sin(a) * R, 0]), s: U * 0.085 * three, m: rot(k + t * 0.2, UP + k, k), small: true });
      }
    }

    // what is left over leaves through the opening
    const out = lin(x, 2.2, 2.82), away = unit([0.86, 0.5, 0.06]);
    if (out > 0 && out < 1) for (let k = 0; k < (S.wide ? 18 : 10); k++) {
      const w = lin(out, rnd(k) * 0.5, 0.5 + rnd(k) * 0.5), a = rnd(k + 8) * TAU, q = s * (0.2 + 2 * w * (2 - w));
      const r = s * (0.03 + 0.05 * rnd(k + 60)) * sin(PI * w);
      if (r > 0.002) f.rocks.push({ c: [-away[1] * cos(a) * q + away[0] * sin(a) * 0.1 * q, away[0] * cos(a) * q, sin(a) * q], s: r, m: rot(k + out * 6, UP + k, out * 5), small: true, heat: 0.8 * (1 - w) });
    }

    if (year > 0) {
      const face = mul(turnZ(0.34), rot(look + 0.1, 1.0 + nod)), Y = U * 1.04, at = lin(x, 3.14, 3.86) * 12, a = -t * 0.22 - x * 1.4;
      f.rings.push(...dial([0, 0, 0], Y, face, thin(wr, Y) * 1.3, 12, at, year));
      f.rocks.push({ c: apply(face, [cos(a) * Y, sin(a) * Y, 0]), s: U * 0.085 * year, m: rot(0.2 + t * 0.2, UP + 0.3, 1.2), small: true });
    }
    f.sun = 1 - 0.3 * open;
    return f;
  },
});
