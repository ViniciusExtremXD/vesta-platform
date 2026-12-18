/* =========================================================================
   Vesta — the film of /work/: five studies turn round the same fire. Each one
   comes to the front as the old site and leaves as the new one.

     0    opening   the five together
     1–5  studies   one at a time, old → new
     6    (tail)    into the last page: light

   Pictures (data-pictures): before and after of each study, in order.
   ========================================================================= */

import { run } from './run';
import { pictures, view, type Stage } from './stage';
import type { V3 } from './scene';
import { TAU, apply, cos, floor, lin, max, min, mix, mul, ramp, rot, sin } from './math';
import { thin } from './shots';

const N = 5;
const EXT: V3 = [1.376, 0.86, 0.04];
const half = (S: Stage, i: number) => { const d = S.room(i); return S.wide ? min((i ? 0.218 : 0.235) * S.w, 0.54 * S.h) : min(0.44 * S.w, d.r * 1.5); };
/** the five together turn by themselves, only while they are all in view */
let idle = 0, last = 0;

run({
  day: (x) => x > 6.76,
  rest(S) { const d = S.room(0); return { ...d, r: d.r * 1.02 }; },
  start: (S) => pictures(S, 2 * N),

  compose(S, x, t) {
    const D = S.along(x), { f, wr, look, nod } = view(S, { cx: D.x, cy: D.y });
    const near = ramp(x, 0.78, 1.08);
    if (near <= 0) idle = (idle + min(0.1, max(0, t - last)) * 0.1) % TAU;
    last = t;
    const i = min(N, max(1, floor(x))), front = mix(half(S, i), half(S, min(N, i + 1)), ramp(x, i + 0.86, i + 1.1));
    const into = lin(x, 6.04, 6.64), go = ramp(into, 0, 1);
    if (go > 0) { f.cx = mix(D.x, S.w / 2, go); f.cy = mix(D.y, S.h / 2, go); }
    const sw = mix(mix(D.r * (S.wide ? 0.48 : 0.5), front, near), max(S.w * 0.64, S.h * 1.04), go ** 1.6);
    const k = wr(sw) / EXT[0], R = k * mix(2.5, 2.9, near);

    let turn = 0;
    for (let j = 1; j < N; j++) turn += ramp(x, j + 0.84, j + 1.1);
    const back = idle > Math.PI ? idle - TAU : idle;
    const spin = mix(back, 0, near) - (turn * TAU) / N;
    const G = mul(rot(0, mix(0.34, 0.05, near) * (1 - go) + nod * (1 - go)), rot((mix(0, S.wide ? -0.3 : -0.12, near) + look) * (1 - go)));
    // the front screen stays at the centre of the world; the ring turns behind it
    const deep = mix(0, -R, near);

    f.panes = [];
    for (let j = 0; j < N; j++) {
      const a = (j / N) * TAU + spin, m = mul(G, rot(a)), o = apply(G, [sin(a) * R, 0, cos(a) * R + deep]);
      const face = cos(a), wipe = x < 1 ? 1 - ramp(x, 0.7, 1.0) : ramp(x, j + 1.34, j + 1.64);
      if (go > 0.2 && j !== N - 1) continue;
      f.panes.push({
        c: o, m, ext: [EXT[0] * k, EXT[1] * k, EXT[2] * k], tex: j * 2, to: j * 2 + 1, wipe,
        lit: mix(0.5 + 0.5 * ramp(face, -0.2, 0.9), 0.16 + 0.84 * ramp(face, 0.55, 0.98), near), edge: 0.15,
        alpha: j === N - 1 ? 1 - ramp(x, 6.66, 6.9) : 1,
      });
    }
    if (x > 6.645) { f.day = 1; f.stars = 0; return f; }

    const c = apply(G, [0, 0, deep]), calm = 1 - ramp(x, 6.0, 6.2);
    f.core = { c, r: k * mix(0.36, 0.5, near) * calm, glow: (0.9 + 0.05 * sin(t * 1.7)) * calm, flare: 0.3 * (1 - near) };
    f.rings.push({ c: apply(G, [0, -EXT[1] * k * 1.16, deep]), R, m: mul(G, rot(0, Math.PI / 2)), tube: thin(wr, R), alpha: 0.5 * calm });
    return f;
  },
});
