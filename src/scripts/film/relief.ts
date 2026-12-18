/* =========================================================================
   Vesta — the relief of 4 Vesta, baked once into cube maps (raw WebGL2).

   An oblate triaxial body, 572 × 557 × 446 km, with what makes Vesta read as
   Vesta: Rheasilvia and its central peak at the south pole, the older
   Veneneia, the troughs of the Divalia and Saturnalia Fossae, the "snowman"
   craters and five populations of smaller ones.

   scene.ts runs the bake: R height, G albedo, B tint; then the normals.
   ========================================================================= */

/* lat/lon (degrees) → body-frame unit vector */
const dir = (la: number, lo: number): number[] => {
  const a = (la * Math.PI) / 180;
  const o = (lo * Math.PI) / 180;
  return [Math.cos(a) * Math.cos(o), Math.cos(a) * Math.sin(o), Math.sin(a)];
};
const glv = (v: number[]): string => `vec3(${v.map((c) => c.toFixed(5)).join(', ')})`;

/* ---------------------------------------------------------------------- */
/* shaders                                                                 */
/* ---------------------------------------------------------------------- */

const HMIN = -0.17;
export const HMAX = 0.1;

export const COMMON = /* glsl */ `
const float HMIN = ${HMIN.toFixed(3)};
const float HMAX = ${HMAX.toFixed(3)};
const vec3 AX = vec3(1.0, 0.974, 0.780);
float baseR(vec3 u) { vec3 q = u / AX; return inversesqrt(dot(q, q)); }
`;

const FACE = /* glsl */ `
vec3 faceDir(vec2 st) {
  if (uFace == 0) return vec3(1.0, -st.y, -st.x);
  if (uFace == 1) return vec3(-1.0, -st.y, st.x);
  if (uFace == 2) return vec3(st.x, 1.0, st.y);
  if (uFace == 3) return vec3(st.x, -1.0, -st.y);
  if (uFace == 4) return vec3(st.x, -st.y, 1.0);
  return vec3(-st.x, -st.y, -1.0);
}
`;

/* Every loop bound is offset by a uniform zero and every noise call goes
   through one call site: D3D shader compilers inline and unroll everything
   else, and the compile would take seconds. */
const NZ = [
  // frequency, offset, octaves
  [1.2, 4.0, 4], //  0 body lumps
  [3.2, 9.0, 4], //  1 body lumps, finer
  [2.4, 1.3, 3], //  2 Rheasilvia outline wobble
  [1.6, 5.0, 3], //  3 rim scarp height (Matronalia Rupes where high)
  [5.0, 0.0, 2], //  4 peak footprint
  [10.0, 0.0, 3], //  5 peak ruggedness
  [4.0, 0.0, 2], //  6 floor ridge phase
  [8.0, 2.0, 4], //  7 basin floor hummocks
  [2.8, 7.0, 3], //  8 Veneneia outline wobble
  [5.0, 3.0, 2], //  9 trough wobble
  [4.0, 8.0, 2], // 10 Saturnalia wobble
  [2.1, 11.0, 4], // 11 albedo, broad
  [8.0, 5.0, 3], // 12 albedo, fine
  [3.3, 17.0, 4], // 13 dark material
  [3.0, 21.0, 3], // 14 trough continuity
  [22.0, 3.0, 4], // 15 fine relief
  [70.0, 0.0, 2], // 16 regolith grain
  [9.0, 13.0, 3], // 17 medium relief (hummocky terrain)
  [16.0, 31.0, 3], // 18 albedo, speckle
];
const NZN = NZ.length;

const LAYERS = [
  // scale, density, seed, freshness
  [2.6, 0.45, 1.0, 0.35],
  [5.0, 0.7, 7.0, 0.6],
  [9.5, 0.85, 13.0, 0.9],
  [18.0, 0.9, 29.0, 1.0],
  [34.0, 0.92, 41.0, 1.0],
];

const NAMED = [
  // lat, lon, angular radius, freshness — the snowman
  [9.4, 190.2, 0.105, 0.95], // Marcia
  [17.8, 196.6, 0.09, 0.55], // Calpurnia
  [23.6, 201.5, 0.042, 0.7], // Minucia
];

export const FS_BAKE = /* glsl */ `#version 300 es
precision highp float;
uniform int uFace;
uniform int uZero;
uniform float uN;
uniform vec4 uLay[${LAYERS.length}];
uniform vec4 uNz[${NZN}];
uniform vec4 uNamed[${NAMED.length}];
uniform float uNamedF[${NAMED.length}];
layout(location = 0) out vec4 oH;
layout(location = 1) out vec4 oP;
${COMMON}
${FACE}
const vec3 CR = ${glv(dir(-75, 301))};   // Rheasilvia
const vec3 CV = ${glv(dir(-52, 170))};   // Veneneia

vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float vnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 w = f * f * (3.0 - 2.0 * f);
  float a = mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), w.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), w.x), w.y);
  float b = mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), w.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), w.x), w.y);
  return mix(a, b, w.z) * 2.0 - 1.0;
}
float gauss(float x, float w) { return exp(-(x * x) / (w * w)); }
float smin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float azimuth(vec3 u, vec3 c) {
  vec3 e1 = normalize(cross(c, abs(c.z) < 0.9 ? vec3(0, 0, 1) : vec3(1, 0, 0)));
  return atan(dot(u, cross(c, e1)), dot(u, e1));
}
// graben: flat floor, steep walls, a faint raised lip
float trough(float a, float a0, float w) {
  float d = abs(a - a0) / w;
  return (1.0 - smoothstep(0.3, 1.0, d)) - 0.2 * gauss(d - 1.2, 0.4);
}
// crater profile, x = distance / radius (rim crest near 1), unit depth
float craterShape(float x, float fresh) {
  float cavity = x * x - 1.0;
  float rx = min(x - 1.5, 0.0);
  float rim = rx * rx * 0.8;
  return smin(smax(cavity, mix(-0.3, -0.72, fresh), 0.2), rim, mix(0.2, 0.1, fresh));
}
float youngMask(vec3 d) { return mix(0.3, 1.0, smoothstep(0.7, 1.0, acos(clamp(dot(d, CR), -1.0, 1.0)) / 0.93)); }

void crater(float xx, float R, float fresh, float sgn, float ray, inout float h, inout float alb) {
  if (xx < 1.6) h += craterShape(xx, fresh) * R * mix(0.2, 0.55, fresh);
  // fresh craters: bright floor and ray-streaked ejecta; some are dark-haloed
  alb += fresh * sgn * (0.18 * (1.0 - smoothstep(0.7, 1.1, xx)) + 0.24 * ray * exp(-max(xx - 1.0, 0.0) * 2.2) * step(0.85, xx));
}

float surf(vec3 u, out float alb, out float tint) {
  float nz[${NZN}];
  for (int k = uZero; k < ${NZN} + uZero; k++) {
    vec4 q = uNz[k];
    vec3 p = u * q.x + q.y;
    float s = 0.0, a = 0.5;
    for (int i = uZero; i < int(q.z) + uZero; i++) {
      s += a * vnoise(p);
      p = p * 2.03 + vec3(1.7, 9.2, 3.1);
      a *= 0.5;
    }
    nz[k] = s;
  }

  // the body is lumpy, not a clean ellipsoid
  float h = nz[0] * 0.05 + nz[1] * 0.016 + nz[17] * 0.009 + nz[15] * 0.006;

  // Rheasilvia
  float aR = acos(clamp(dot(u, CR), -1.0, 1.0));
  float phR = azimuth(u, CR);
  float xR0 = aR / 0.93;
  float xR = xR0 + nz[2] * 0.08;
  float rimAmp = 0.01 + 0.032 * smoothstep(-0.15, 0.45, nz[3]);
  float basin = -0.1 * (1.0 - smoothstep(0.42, 1.0, xR));
  float rimR = rimAmp * (xR < 1.0 ? gauss(xR - 1.0, 0.06) : gauss(xR - 1.0, 0.24));
  float pk = gauss(xR0, 0.25 + 0.06 * nz[4]);
  float peak = 0.11 * pk + 0.018 * nz[5] * gauss(xR0, 0.34);
  float ridges = sin(phR * 7.0 + xR * 11.0 + nz[6] * 1.6) * 0.005 * smoothstep(0.28, 0.45, xR) * (1.0 - smoothstep(0.78, 0.95, xR));
  float inR = 1.0 - smoothstep(0.9, 1.02, xR);
  h += basin + rimR + peak + ridges + nz[7] * 0.011 * inR;

  // Veneneia, older, overprinted by Rheasilvia
  float aV = acos(clamp(dot(u, CV), -1.0, 1.0));
  float xV = aV / 0.75 + nz[8] * 0.09;
  float keep = smoothstep(0.85, 1.15, xR);
  h += -0.055 * (1.0 - smoothstep(0.4, 1.0, xV)) * mix(0.4, 1.0, keep);
  h += 0.016 * (xV < 1.0 ? gauss(xV - 1.0, 0.08) : gauss(xV - 1.0, 0.22)) * keep;

  // Divalia Fossae: graben around the equator, concentric to Rheasilvia,
  // uneven in depth and broken along their length
  float fa = aR + nz[9] * 0.016;
  float cont = smoothstep(-0.35, 0.25, nz[14]);
  float div = trough(fa, 1.52, 0.05) * smoothstep(-0.2, 0.6, sin(phR + 0.6)) * (0.6 + 0.4 * sin(phR * 3.0));
  div += trough(fa, 1.64, 0.072) * smoothstep(-0.7, 0.2, sin(phR - 0.4)) * (0.75 + 0.25 * sin(phR * 2.0 + 2.0));
  div += trough(fa, 1.76, 0.042) * smoothstep(0.1, 0.7, sin(phR - 1.9));
  h -= div * cont * 0.013;

  // Saturnalia Fossae: degraded troughs in the north, concentric to Veneneia
  float phV = azimuth(u, CV);
  float fv = aV + nz[10] * 0.03;
  float sat = (1.0 - smoothstep(0.02, 0.07, abs(fv - 1.64))) * smoothstep(0.0, 0.5, sin(phV + 1.0));
  sat += (1.0 - smoothstep(0.02, 0.06, abs(fv - 1.80))) * smoothstep(0.2, 0.7, sin(phV - 0.3));
  h -= sat * smoothstep(0.05, 0.35, u.z) * 0.011;

  // albedo: grey-brown regolith, dark-material patches near the basin rims
  alb = 0.5 + 0.24 * nz[11] + 0.16 * nz[12] + 0.1 * nz[18];
  float dark = smoothstep(0.02, 0.38, nz[13]) * (0.3 + 0.7 * gauss(xV - 1.0, 0.3) + 0.5 * gauss(xR - 1.05, 0.18));
  alb -= 0.4 * dark;
  alb += 0.07 * (1.0 - smoothstep(0.85, 1.0, xR));
  alb += 0.1 * smoothstep(0.02, 0.08, peak - 0.03); // fresh exposures on the peak massif
  tint = 1.0 - smoothstep(0.8, 1.0, xR);

  // the snowman
  for (int k = uZero; k < ${NAMED.length} + uZero; k++) {
    vec4 c = uNamed[k];
    float xx = acos(clamp(dot(u, c.xyz), -1.0, 1.0)) / c.w;
    if (xx > 3.0) continue;
    float ray = 0.6 + 0.4 * vnoise(normalize(u - c.xyz + 1e-5) * 9.0 + c.xyz * 13.0);
    crater(xx, c.w, uNamedF[k], k == 0 ? -1.0 : 1.0, ray, h, alb);
  }

  // five crater populations (cellular, 3×3×3 neighbourhood)
  for (int l = uZero; l < ${LAYERS.length} + uZero; l++) {
    vec4 L = uLay[l];
    vec3 p = u * L.x;
    vec3 ip = floor(p);
    for (int i = uZero; i < 27 + uZero; i++) {
      vec3 c = ip + vec3(float(i % 3), float((i / 3) % 3), float(i / 9)) - 1.0;
      vec3 r = hash33(c + L.z);
      vec3 cp = c + 0.15 + 0.7 * hash33(c + L.z + 11.1);
      if (r.x > L.y * youngMask(normalize(cp))) continue;
      float R = mix(0.14, 0.45, r.y * r.y);
      vec3 dv = p - cp;
      float d = length(dv);
      if (d > R * 2.2) continue;
      float fresh = pow(r.z, 4.0) * L.w;
      float ray = 0.55 + 0.45 * vnoise(normalize(dv + 1e-5) * 7.0 + r * 40.0);
      crater(d / R, R / L.x, fresh, fract(r.x * 17.13) < 0.22 ? -0.8 : 1.0, ray, h, alb);
    }
  }

  // regolith grain for the normals
  h += nz[16] * 0.0012;
  return h;
}

void main() {
  vec2 st = gl_FragCoord.xy / uN * 2.0 - 1.0;
  vec3 u = normalize(faceDir(st));
  float alb, tint;
  float h = clamp((surf(u, alb, tint) - HMIN) / (HMAX - HMIN), 0.0, 1.0);
  oH = vec4(h, clamp(alb, 0.0, 1.0), tint, 1.0);
  // 16-bit copy of the height for the normal pass (read unfiltered)
  float v = floor(h * 65535.0 + 0.5);
  float hi = floor(v / 256.0);
  oP = vec4(hi / 255.0, (v - hi * 256.0) / 255.0, 0.0, 1.0);
}`;

/* normals of the full relief, from the 16-bit height by central differences */
export const FS_NORMAL = /* glsl */ `#version 300 es
precision highp float;
uniform int uFace;
uniform float uN;
uniform samplerCube uP;
out vec4 oN;
${COMMON}
${FACE}
vec3 P(vec2 st) {
  vec3 u = normalize(faceDir(st));
  vec2 e = floor(texture(uP, u).rg * 255.0 + 0.5);
  float h = mix(HMIN, HMAX, (e.x * 256.0 + e.y) / 65535.0);
  return u * baseR(u) * (1.0 + h);
}
void main() {
  vec2 st = gl_FragCoord.xy / uN * 2.0 - 1.0;
  float d = 2.0 / uN;
  vec3 n = normalize(cross(P(st + vec2(d, 0.0)) - P(st - vec2(d, 0.0)), P(st + vec2(0.0, d)) - P(st - vec2(0.0, d))));
  if (dot(n, faceDir(st)) < 0.0) n = -n;
  oN = vec4(n * 0.5 + 0.5, 1.0);
}`;

/** The tables the relief bake reads (shared with the home film, src/scripts/film/scene.ts). */
export function feedBake(gl: WebGL2RenderingContext, p: WebGLProgram): void {
  const flat = (a: number[][]) => new Float32Array(a.flat());
  const at = (n: string) => gl.getUniformLocation(p, n);
  gl.useProgram(p);
  gl.uniform1i(at('uZero'), 0);
  gl.uniform4fv(at('uLay'), flat(LAYERS));
  gl.uniform4fv(at('uNz'), flat(NZ.map((q) => [q[0], q[1], q[2], 0])));
  gl.uniform4fv(at('uNamed'), flat(NAMED.map((c) => [...dir(c[0], c[1]), c[2]])));
  gl.uniform1fv(at('uNamedF'), new Float32Array(NAMED.map((c) => c[3])));
}
