/* =========================================================================
   Vesta — pages without a story of their own (privacy, 404): the rock, at
   rest, with one companion in orbit.
   ========================================================================= */

import { run } from './run';
import { view } from './stage';
import { UP, apply, cos, mul, rot, sin, turnZ } from './math';
import { thin } from './shots';

run({
  rest: (S) => S.room(0),

  compose(S, x, t) {
    const D = S.room(0), { f, wr, look, nod } = view(S, { cx: D.x, cy: D.y }), U = wr(D.r);
    f.rocks.push({ c: [0, 0, 0], s: U * 0.82, m: rot(0.12 + look, UP + 0.34 + nod, 2.2 + t * 0.06), heat: 0.14 + 0.02 * sin(t) });
    if (!S.plain) {
      const R = U * 1.2, M = mul(turnZ(0.36), rot(0.15 + look, 1.28)), a = 2.4 + t * 0.12 + x;
      f.rings.push({ c: [0, 0, 0], R, m: M, tube: thin(wr, R), alpha: 0.55 });
      f.rocks.push({ c: apply(M, [cos(a) * R, sin(a) * R, 0]), s: U * 0.08, m: rot(t * 0.2, UP, 1), small: true });
    }
    return f;
  },
});
