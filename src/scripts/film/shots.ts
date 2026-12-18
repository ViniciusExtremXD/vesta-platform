/* Moves that more than one film uses. */
import type { Core, Frame, Ring, V3 } from './scene';
import type { Stage } from './stage';
import { TAU, max, mix, mul, ramp, turnZ } from './math';
import type { Mat } from './scene';

/** The camera goes into the core at the centre of the world, and comes out in the light. d: 0 → 1 */
export function dive(S: Stage, f: Frame, d: number, coreR: number): void {
  if (d <= 0) return;
  const z = d ** 1.9, go = ramp(d, 0, 0.6);
  f.cx = mix(f.cx, S.w / 2, go); f.cy = mix(f.cy, S.h / 2, go);
  f.cz = mix(f.cz, coreR * 0.45, z);
  f.stars = 1 - d;
  const core: Core = f.core || { c: [0, 0, 0], r: coreR, glow: 1 };
  core.r = mix(core.r, coreR, ramp(d, 0, 0.5));
  core.glow *= 1 + d * 0.5;
  core.fill = ramp(d, 0.62, 0.94);
  core.glow *= 1 - ramp(d, 0.74, 0.94); // or it would burn past the light of the page
  f.core = core;
  if (d >= 1) { f.day = 1; f.rocks = []; f.rings = []; f.core = undefined; }
}

/** A dial of n marks facing `m`, clockwise from the top; the first `at` are lit. */
export function dial(c: V3, R: number, m: Mat, tube: number, n: number, at: number, alpha: number): Ring[] {
  const out: Ring[] = [];
  if (alpha <= 0.01) return out;
  const half = (TAU / n) * 0.5 * 0.62;
  for (let i = 0; i < n; i++) {
    const on = ramp(at, i, i + 1);
    out.push({ c, R, m: mul(m, turnZ(-((i + 0.5) / n) * TAU)), tube: tube * mix(1, 2, on), arc: half, alpha: alpha * mix(0.24, 1, on) });
  }
  return out;
}

export const thin = (wr: (px: number) => number, R: number) => max(wr(0.9), R * 0.0045);
