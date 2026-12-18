/* =========================================================================
   Vesta — the film of /contact/: one screen. The rock is open and its fire is
   lit; every message that arrives makes it burn a little brighter.
   ========================================================================= */

import { run } from './run';
import { view } from './stage';
import type { V3 } from './scene';
import { CUT, OPEN_POSE, UP, exp, lin, mix3, mul, rot, sin, turnZ } from './math';
import { thin } from './shots';

const EVERY = 5.4; // seconds between one message and the next

run({
  rest: (S) => S.room(0),

  compose(S, x, t) {
    const D = S.room(0), { f, wr, look, nod } = view(S, { cx: D.x, cy: D.y }), U = wr(D.r), s = U * 0.8;
    const m = mul(rot(look + 0.05 * sin(t * 0.4), nod * 0.6), OPEN_POSE);
    let flare = 0;
    for (let k = 0; k < 2; k++) {
      const p = (t / EVERY + k / 2 + 0.2) % 1, go = lin(p, 0.08, 0.72), e = go * go * (3 - 2 * go);
      const from: V3 = S.wide ? [-U * (k ? 0.7 : 1.3), U * (k ? -1.5 : 1.5), U * 0.5] : [U * (k ? -1.5 : 1.5), U * (k ? -0.9 : 0.5), U * 0.5];
      const c = mix3(from, [0, 0, 0], e);
      c[1] += sin(e * Math.PI) * U * (k ? 0.3 : -0.22);
      const r = U * 0.06 * lin(go, 0, 0.12) * (1 - lin(go, 0.86, 1));
      if (r > 0.001) f.rocks.push({ c, s: r, m: rot(p * 8, UP + k, p * 6), small: true, heat: 0.6 });
      flare += p > 0.68 ? exp(-(p - 0.68) * 9) * lin(p, 0.68, 0.7) : 0;
    }
    f.rocks.push({ c: [0, 0, 0], s, m, heat: 0.8 + 0.15 * flare, open: 0.34 + 0.012 * sin(t * 0.9) + 0.03 * flare, cut: CUT });
    f.core = { c: [0, 0, 0], r: s * (0.36 + 0.02 * flare), glow: 0.86 + 0.04 * sin(t * 1.7) + 0.4 * flare, flare: 0.25 * flare };
    if (!S.plain) f.rings.push({ c: [0, 0, 0], R: U * 1.2, m: mul(turnZ(0.36), rot(0.15 + look, 1.28)), tube: thin(wr, U * 1.2), alpha: 0.5 });
    f.sun = 0.65;
    f.env[0] += x * 0.2;
    return f;
  },
});
