/* =========================================================================
   Vesta — the scene of the films. Raw WebGL2, no libraries.

   One protagonist: 4 Vesta, a rock with a fire inside. The rock is a cube-sphere
   mesh displaced by the same relief the site already bakes (asteroid.ts). The
   same vertices know a second shape, a thin slab: carving the rock turns it
   into a web page. The rock can also open in two, showing the lit core, and
   the core ends as the star of the logo.

   Screens are thin boxes with a picture on the face: the concept studies and
   the six layers of a site.

   Everything is a mesh, so the GPU only paints the pixels of the object. The
   scene knows nothing of the story: each page's film (home.ts, sites.ts…)
   moves the pieces.
   ========================================================================= */

import { COMMON, FS_BAKE, FS_NORMAL, feedBake } from './relief';

export type V3 = [number, number, number];
/** 3×3, columns = the body's axes in the world. */
export type Mat = number[];

export interface Rock {
  c: V3;
  s: number;
  m: Mat;
  /** 0 rock … 1 slab, carved from left to right */
  carve?: number;
  /** 0 … 1, the page lighting up on the slab */
  page?: number;
  /** 0 … 1, fire showing through the cracks */
  heat?: number;
  /** distance between the two halves (0 = whole) */
  open?: number;
  /** cut direction, body space */
  cut?: V3;
  /** 0 … 1: how much of the daylight the piece loses (the eclipse) */
  night?: number;
  /** small pieces use the coarse mesh */
  small?: boolean;
  /** which picture the slab shows (setTexture), in its own colours */
  tex?: number;
  /** half size of the slab */
  ext?: V3;
  /** a band of light at this height (× radius), and its strength */
  scan?: [number, number];
}
/** A screen: a thin box with a picture on its face. */
export interface Pane {
  c: V3;
  m: Mat;
  /** half width, half height, half depth */
  ext: V3;
  tex: number;
  /** second picture, uncovered from the left as wipe goes 0 → 1 */
  to?: number;
  wipe?: number;
  /** brightness of the picture */
  lit?: number;
  /** 0 = a solid screen … 1 = a sheet of glass with the picture on it */
  glass?: number;
  alpha?: number;
  /** 0 … 1: light on the edges */
  edge?: number;
}
export interface Ring {
  c: V3;
  R: number;
  m: Mat;
  tube: number;
  /** half opening, radians (π = closed) */
  arc?: number;
  alpha?: number;
}
export interface Core {
  c: V3;
  r: number;
  glow: number;
  /** 0 … 1: the four-point flare of the logo */
  flare?: number;
  /** 0 … 1: becomes plain light, to cross into the bright chapter */
  fill?: number;
}
export interface Frame {
  w: number;
  h: number;
  t: number;
  focal: number;
  cx: number;
  cy: number;
  cz: number;
  day: number;
  stars: number;
  key: V3;
  rim: V3;
  sun: number;
  rocks: Rock[];
  rings: Ring[];
  panes?: Pane[];
  core?: Core;
  env: [number, number];
}

const PI = Math.PI;
export const EXT: V3 = [1.34, 0.86, 0.05];

/* ---------------------------------------------------------------- shaders */

const PROJECT = /* glsl */ `
uniform vec2 uView, uCenter;
uniform float uFocal, uCz;
vec4 project(vec3 p) {
  float w = uCz - p.z;
  return vec4((uFocal * p.x + (uCenter.x - uView.x * 0.5) * w) / (uView.x * 0.5),
              (uFocal * p.y + (uView.y * 0.5 - uCenter.y) * w) / (uView.y * 0.5),
              w * 1.0004 - 0.02, w);
}`;

const STUDIO = /* glsl */ `
uniform vec2 uEnv;
float box(vec3 d, vec3 t, vec2 s, float soft) {
  float f = dot(d, t);
  if (f <= 0.0) return 0.0;
  vec3 u = normalize(cross(vec3(0.0, 1.0, 0.01), t)), v = cross(t, u);
  vec2 q = abs(vec2(dot(d, u), dot(d, v)) / f) - s;
  return (1.0 - smoothstep(-soft, soft, q.x)) * (1.0 - smoothstep(-soft, soft, q.y));
}
vec3 studio(vec3 d) {
  float cy = cos(uEnv.x), sy = sin(uEnv.x), cx = cos(uEnv.y), sx = sin(uEnv.y);
  d.xz = mat2(cy, -sy, sy, cy) * d.xz;
  d.yz = mat2(cx, -sx, sx, cx) * d.yz;
  vec3 c = vec3(0.010) + vec3(0.12, 0.11, 0.17) * pow(smoothstep(-1.0, 1.0, d.y), 2.4);
  c += box(d, normalize(vec3(-0.30, 0.90, 0.32)), vec2(0.95, 0.42), 0.12) * vec3(1.45, 1.42, 1.55);
  c += box(d, normalize(vec3(0.95, 0.06, 0.30)), vec2(0.24, 1.15), 0.09) * vec3(0.95, 0.80, 1.50);
  c += box(d, normalize(vec3(-0.88, -0.10, 0.10)), vec2(0.20, 1.05), 0.09) * vec3(0.55, 0.32, 1.50);
  return c;
}
vec3 film(vec3 c) {
  c = c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14);
  return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
}`;

const VS_FULL = /* glsl */ `#version 300 es
void main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2.0 - 1.0, 1.0, 1.0); }`;

/* cracks (r) and a broad noise (g), baked once into a cube map */
const FS_CRACK = /* glsl */ `#version 300 es
precision highp float;
uniform int uFace, uZero;
uniform float uN;
out vec4 o;
vec3 faceDir(vec2 st) {
  if (uFace == 0) return vec3(1.0, -st.y, -st.x);
  if (uFace == 1) return vec3(-1.0, -st.y, st.x);
  if (uFace == 2) return vec3(st.x, 1.0, st.y);
  if (uFace == 3) return vec3(st.x, -1.0, -st.y);
  if (uFace == 4) return vec3(st.x, -st.y, 1.0);
  return vec3(-st.x, -st.y, -1.0);
}
vec3 h33(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vn(vec3 p) {
  vec3 i = floor(p), f = fract(p), w = f * f * (3.0 - 2.0 * f);
  float s = 0.0;
  for (int k = uZero; k < 8 + uZero; k++) {
    vec3 c = vec3(float(k & 1), float((k >> 1) & 1), float(k >> 2));
    vec3 m = mix(1.0 - w, w, c);
    s += h33(i + c).x * m.x * m.y * m.z;
  }
  return s;
}
void main() {
  vec3 u = normalize(faceDir(gl_FragCoord.xy / uN * 2.0 - 1.0));
  vec3 warp = vec3(vn(u * 5.0), vn(u * 5.0 + 9.0), vn(u * 5.0 + 21.0)) - 0.5;
  vec3 p = u * 2.3 + warp * 0.55 + 4.0;
  vec3 ip = floor(p);
  float a = 9.0, b = 9.0;
  for (int i = uZero; i < 27 + uZero; i++) {
    vec3 c = ip + vec3(float(i % 3), float((i / 3) % 3), float(i / 9)) - 1.0;
    float d = length(c + h33(c) - p);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  o = vec4(clamp((b - a) * 2.0, 0.0, 1.0), vn(u * 2.1 + 3.0) * 0.6 + vn(u * 6.0) * 0.4, 0.0, 1.0);
}`;

/* a = a point on the surface of the unit cube */
const VS_ROCK = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec3 a;
uniform samplerCube uH;
uniform vec3 uC, uExt;
uniform mat3 uM;
uniform float uS, uCarve, uLod;
${PROJECT}
${COMMON}
out vec3 vA, vB, vW;
out float vK;
void main() {
  vec3 u = normalize(a);
  vec3 rock = u * baseR(u) * (1.0 + mix(HMIN, HMAX, textureLod(uH, u, uLod).r));
  float k = 0.0;
  vec3 p = rock;
  if (uCarve > 0.0) {
    // a slanted front crosses the rock; the tall side faces do not turn all at once
    float s = 0.5 + 0.36 * u.x + 0.14 * u.y * u.x + 0.12 * u.z * step(0.999, abs(a.x)) + 0.07 * u.y;
    k = smoothstep(0.0, 0.34, uCarve * 1.46 - s);
    vec3 q = a * uExt, inner = clamp(q, -(uExt - 0.045), uExt - 0.045);
    vec3 e = q - inner;
    p = mix(rock, inner + e * (0.045 / max(length(e), 1e-4)), k);
  }
  vA = a; vB = p; vK = k;
  vW = uC + uM * (p * uS);
  gl_Position = project(vW);
}`;

const FS_ROCK = /* glsl */ `#version 300 es
precision highp float;
in vec3 vA, vB, vW;
in float vK;
uniform samplerCube uH, uN, uK;
uniform sampler2D uTex;
uniform mat3 uM;
uniform vec3 uExt, uKey, uRim, uCut, uC;
uniform vec2 uScan;
uniform float uTrue, uS;
uniform float uCz, uPage, uHeat, uSide, uSun, uAmb, uCoreLit, uT;
uniform int uShadow;
out vec4 o;
${COMMON}
${STUDIO}
float surfR(vec3 u) { return baseR(u) * (1.0 + mix(HMIN, HMAX, textureLod(uH, u, 1.0).r)); }
void main() {
  vec3 u = normalize(vA);
  vec4 ck = texture(uK, u);
  float cut = dot(u, uCut) + (ck.g - 0.5) * 0.34;
  if (uSide != 0.0 && cut * uSide < 0.0) discard;

  vec3 rd = normalize(vW - vec3(0.0, 0.0, uCz)), V = -rd;
  vec3 hs = texture(uH, u).rgb;
  vec3 nb = normalize(texture(uN, u).xyz * 2.0 - 1.0);
  vec3 n = uM * nb;
  bool inside = uSide != 0.0 && !gl_FrontFacing;
  vec3 col, flat_ = vec3(0.0);
  float own = 0.0; // how much of the pixel is the picture in its own colours

  if (inside) {
    // the hollow, lit by the core
    vec3 toCore = -vB;
    float d2 = dot(toCore, toCore), mu = max(dot(-nb, normalize(toCore)), 0.0);
    col = vec3(0.34, 0.13, 0.92) * (0.05 + 0.80 * mu * mu * mu) / (0.45 + d2) * (0.25 + 1.2 * hs.g) * uCoreLit;
    col += vec3(0.95, 0.70, 1.0) * pow(mu, 14.0) * 0.22 * uCoreLit / (0.5 + d2);
  } else {
    vec3 L = uKey;
    float mu0 = max(dot(n, L), 0.0), mu = max(dot(n, V), 0.0), sh = 1.0;
    vec3 ub = u;
    if (uShadow > 0 && mu0 > 0.0 && vK < 0.01) {
      // short cast shadows inside the relief
      vec3 Lb = L * uM, q = vB + nb * 0.004;
      float ts = 0.012;
      for (int i = 0; i < 12; i++) {
        vec3 s = q + Lb * ts;
        float l = length(s);
        sh = min(sh, 14.0 * (l - surfR(s / l)) / ts);
        if (sh < 0.01) break;
        ts += 0.016 + ts * 0.28;
      }
      sh = clamp(sh, 0.0, 1.0);
    } else sh = smoothstep(-0.10, 0.22, dot(uM * ub, L));
    float diff = mix(mu0, 2.0 * mu0 / (mu0 + mu + 0.05), 0.45) * sh;
    float ao = clamp(1.0 + (hs.r - textureLod(uH, u, 4.0).r) * 2.6, 0.45, 1.25);
    vec3 base = vec3(0.50, 0.485, 0.52) * (0.10 + hs.g) * ao;
    col = base * vec3(1.0, 0.96, 1.0) * 1.5 * uSun * diff;
    float rim = pow(max(dot(n, uRim), 0.0), 2.0);
    rim += pow(1.0 - max(dot(uM * normalize(u / (AX * AX)), V), 0.0), 9.0) * smoothstep(0.0, 0.5, dot(uM * u, uRim)) * 0.5;
    col += vec3(0.44, 0.30, 1.0) * rim * (0.5 + hs.g) * 2.4;
    col += base * mix(vec3(0.016, 0.013, 0.030), vec3(0.34, 0.33, 0.37), uAmb);

    if (uHeat > 0.0 && vK < 0.5) {
      // fire through the cracks, patch by patch
      float on = smoothstep(1.02 - uHeat, 1.30 - uHeat, ck.g + 0.35);
      float w = 0.035 + 0.05 * uHeat, e = 1.0 - smoothstep(0.0, w, ck.r), g = exp(-ck.r * 11.0);
      float beat = 0.88 + 0.12 * sin(uT * 1.7 + ck.g * 20.0);
      col += (vec3(1.0, 0.82, 1.0) * e * 2.4 + vec3(0.42, 0.16, 1.0) * g * 0.75) * on * beat * (1.0 - vK * 2.0);
    }
    if (uSide != 0.0) col += vec3(0.62, 0.30, 1.0) * exp(-abs(cut) * 26.0) * uCoreLit * 0.9; // hot lip of the cut

    if (vK > 0.02) {
      // the carved slab: black glass, with the page alight on its face
      vec3 q = vA * uExt, e = q - clamp(q, -(uExt - 0.045), uExt - 0.045);
      vec3 nw = uM * normalize(e + vec3(0.0, 0.0, 1e-5));
      vec3 geo = normalize(cross(dFdx(vW), dFdy(vW)));
      geo *= dot(geo, V) < 0.0 ? -1.0 : 1.0;
      nw = normalize(mix(geo, nw, smoothstep(0.86, 1.0, vK))); // while it bends, the real surface
      float fr = pow(1.0 - max(dot(nw, V), 0.0), 5.0);
      vec3 s = studio(reflect(rd, nw)) * (0.16 + 0.84 * fr) + vec3(0.006, 0.005, 0.010);
      if (vA.z > 0.999) {
        vec2 uv = vA.xy * 0.5 + 0.5, m = abs(vA.xy) * uExt.xy;
        float edge = 1.0 - smoothstep(0.0, 0.006, max(m.x - uExt.x + 0.05, m.y - uExt.y + 0.05));
        float y = uPage * 1.16 - (1.0 - uv.y), lit = smoothstep(0.0, 0.05, y);
        vec3 page = pow(texture(uTex, vec2(uv.x, 1.0 - uv.y)).rgb, vec3(2.2));
        vec2 gr = abs(fract(uv * vec2(16.0, 10.0)) - 0.5);
        float grid = smoothstep(0.485, 0.5, max(gr.x, gr.y)) * 0.05;
        s += vec3(0.5, 0.35, 1.0) * grid * edge * (1.0 - lit);
        s = mix(s, page * 0.92 + s * 0.22, lit * edge);
        own = lit * edge * uTrue;
        flat_ = pow(page, vec3(1.0 / 2.2)) + film(s * 0.10) * 0.12;
        s += vec3(0.75, 0.55, 1.0) * exp(-abs(y) * 60.0) * edge * 1.6 * step(0.001, uPage) * step(uPage, 0.999);
      }
      float join = smoothstep(0.25, 0.75, vK);
      col = mix(col, s, join);
      col += vec3(0.50, 0.22, 1.0) * exp(-pow((vK - 0.5) * 7.0, 2.0)) * 0.42; // the cutting edge
      own *= join;
    }
    if (uScan.y > 0.0) {
      float y = (vW.y - uC.y) / uS - uScan.x;
      col += vec3(0.80, 0.62, 1.0) * exp(-abs(y) * 34.0) * uScan.y * 1.5 + vec3(0.36, 0.18, 1.0) * exp(-abs(y) * 7.0) * uScan.y * 0.34;
    }
  }
  o = vec4(mix(film(col), flat_, own), 1.0);
}`;

/* a = a point on the surface of the unit cube */
const VS_PANE = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec3 a;
uniform vec3 uC, uExt;
uniform mat3 uM;
${PROJECT}
out vec3 vA, vW;
void main() {
  vA = a;
  vW = uC + uM * (a * uExt);
  gl_Position = project(vW);
}`;
const FS_PANE = /* glsl */ `#version 300 es
precision highp float;
in vec3 vA, vW;
uniform sampler2D uTex, uTo;
uniform mat3 uM;
uniform vec3 uExt;
uniform float uCz, uWipe, uLit, uGlass, uAlpha, uEdge, uDay;
out vec4 o;
${STUDIO}
void main() {
  vec3 rd = normalize(vW - vec3(0.0, 0.0, uCz)), V = -rd, A = abs(vA);
  bool face = A.z > 0.999;
  vec3 n = uM * (face ? vec3(0.0, 0.0, sign(vA.z)) : A.x > 0.999 ? vec3(sign(vA.x), 0.0, 0.0) : vec3(0.0, sign(vA.y), 0.0));
  float fr = pow(1.0 - max(dot(n, V), 0.0), 5.0);
  vec3 shine = film(studio(reflect(rd, n)) * (0.06 + 0.9 * fr));
  vec2 m = (1.0 - A.xy) * uExt.xy;
  float rim = 1.0 - smoothstep(0.004, 0.012, min(m.x, m.y));
  if (!face) {
    vec3 c = mix(vec3(0.14, 0.11, 0.22), vec3(0.62, 0.50, 0.95), uEdge) + shine * 0.5 * uLit;
    float a = uAlpha * mix(1.0, 0.75, uGlass);
    o = vec4(c * a, a);
    return;
  }
  // from behind, the same picture, dimmer and the right way round
  vec2 uv = vec2(vA.x * sign(vA.z) * 0.5 + 0.5, 0.5 - vA.y * 0.5);
  vec4 t = texture(uTex, uv);
  if (uWipe > 0.0) {
    float x = uWipe * 1.08 - 0.04, w = fwidth(uv.x);
    t = mix(t, texture(uTo, uv), smoothstep(x + w, x - w, uv.x));
    float d = abs(uv.x - x), on = smoothstep(0.0, 0.05, uWipe) * smoothstep(1.0, 0.95, uWipe);
    t.rgb += (vec3(0.95, 0.88, 1.0) * exp(-d * 260.0) + vec3(0.45, 0.25, 1.0) * exp(-d * 26.0) * 0.55) * on;
  }
  vec3 c = t.rgb * uLit * (vA.z < 0.0 ? 0.3 : 1.0);
  // glass: a faint sheet with the drawing on it
  vec3 sheet = mix(vec3(0.16, 0.12, 0.30), vec3(0.78, 0.74, 0.90), uDay) * 0.30;
  float ga = t.a + (1.0 - t.a) * 0.30;
  vec3 gc = c + sheet * (1.0 - t.a);
  float a = mix(1.0, ga, uGlass);
  c = mix(c, gc, uGlass);
  c += shine * mix(0.30, 0.16, uGlass);
  c = mix(c, mix(vec3(0.42, 0.36, 0.62), vec3(0.86, 0.76, 1.0), uEdge), rim * mix(0.25, 0.9, max(uGlass, uEdge)));
  a = max(a, rim * 0.9 * max(uGlass, 0.0));
  o = vec4(c * uAlpha, a * uAlpha);
}`;

const VS_RING = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec3 a;
uniform vec3 uC;
uniform mat3 uM;
uniform vec3 uShape; // radius, tube, half opening
${PROJECT}
out float vF;
void main() {
  float u = a.x * uShape.z;
  vec3 d = vec3(sin(u), cos(u), 0.0);
  vec3 n = uM * (d * cos(a.y) + vec3(0.0, 0.0, sin(a.y)));
  vec3 p = uC + uM * (d * uShape.x) + n * uShape.y;
  vF = dot(n, normalize(vec3(-0.4, 0.7, 0.6)));
  gl_Position = project(p);
}`;
const FS_RING = /* glsl */ `#version 300 es
precision highp float;
in float vF;
uniform float uDay, uAlpha;
out vec4 o;
void main() {
  vec3 c = mix(mix(vec3(0.42, 0.38, 0.52), vec3(0.95, 0.94, 0.98), smoothstep(-0.5, 0.9, vF)), mix(vec3(0.05, 0.04, 0.07), vec3(0.30, 0.26, 0.40), smoothstep(0.0, 1.0, vF)), uDay);
  o = vec4(c * uAlpha, uAlpha);
}`;

const VS_CORE = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec3 a;
uniform vec3 uC;
uniform float uS;
${PROJECT}
out vec3 vN, vW;
void main() { vN = a; vW = uC + a * uS; gl_Position = project(vW); }`;
const FS_CORE = /* glsl */ `#version 300 es
precision highp float;
in vec3 vN, vW;
uniform float uCz, uDay, uFill, uT;
out vec4 o;
${STUDIO}
void main() {
  vec3 n = normalize(vN), rd = normalize(vW - vec3(0.0, 0.0, uCz));
  float f = abs(dot(n, rd));
  f += 0.05 * sin(n.x * 9.0 + uT) * sin(n.y * 8.0 - uT * 0.8) * (1.0 - f);
  vec3 hot = mix(vec3(0.40, 0.20, 0.93), vec3(0.79, 0.55, 1.0), smoothstep(0.05, 0.45, f));
  hot = mix(hot, vec3(0.985, 0.97, 1.0), smoothstep(0.38, 0.80, f));
  // by day it is a solid violet bead
  vec3 bead = film(vec3(0.115, 0.032, 0.80) * (0.35 + 0.75 * f) + studio(reflect(rd, n)) * (0.10 + 0.9 * pow(1.0 - f, 5.0)));
  vec3 c = mix(hot, bead, uDay);
  o = vec4(mix(c, vec3(0.941, 0.929, 0.965), uFill), 1.0);
}`;

const VS_GLOW = /* glsl */ `#version 300 es
precision highp float;
uniform vec3 uC;
uniform float uS;
${PROJECT}
out vec2 vQ;
void main() {
  vQ = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0;
  gl_Position = project(uC + vec3(vQ * uS, 0.0));
}`;
const FS_GLOW = /* glsl */ `#version 300 es
precision highp float;
in vec2 vQ;
uniform float uGlow, uFlare, uRatio;
out vec4 o;
void main() {
  float r = length(vQ);
  if (r > 1.0) discard;
  float fade = (1.0 - r) * (1.0 - r), q = r / uRatio;
  vec3 c = vec3(0.34, 0.15, 0.95) * 0.42 / (1.0 + q * q * 0.55) + vec3(0.62, 0.36, 1.0) * exp(-q * 1.5) * 0.9;
  vec2 a = abs(vQ) / uRatio;
  float spike = exp(-a.y * 9.0 / (1.0 + a.x * 0.02)) * exp(-a.x * 0.55) + exp(-a.x * 9.0 / (1.0 + a.y * 0.02)) * exp(-a.y * 0.55);
  c += vec3(0.80, 0.62, 1.0) * spike * uFlare;
  o = vec4(c * fade * uGlow, 0.0);
}`;

const FS_SKY = /* glsl */ `#version 300 es
precision highp float;
uniform vec2 uView, uCenter, uDrift;
uniform float uDpr, uDay, uStars;
out vec4 o;
float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float layer(vec2 p, float cell, float keep, float size) {
  vec2 i = floor(p / cell), f = p - (i + 0.2 + 0.6 * vec2(h(i + 7.0), h(i + 19.0))) * cell;
  float k = h(i);
  return step(keep, k) * (0.35 + 0.65 * h(i + 3.0)) * (1.0 - smoothstep(size * 0.35, size, length(f)));
}
void main() {
  vec2 px = gl_FragCoord.xy / uDpr;
  vec3 night = vec3(0.031, 0.027, 0.051);
  if (uDay < 1.0 && uStars > 0.0) {
    vec2 g = (px - vec2(uCenter.x, uView.y - uCenter.y)) / uView.y;
    night += vec3(0.030, 0.018, 0.070) * exp(-dot(g, g) * 3.2);
    float s = layer(px + uDrift * 0.35, 46.0, 0.72, 0.95) * 0.50 + layer(px + uDrift, 118.0, 0.62, 1.35) * 0.95;
    night += vec3(0.93, 0.90, 1.0) * s * uStars;
  }
  vec3 c = mix(night, vec3(0.941, 0.929, 0.965), uDay);
  o = vec4(c + (h(gl_FragCoord.xy) - 0.5) * 0.010, 1.0);
}`;

/* ----------------------------------------------------------------- meshes */

/** six n×n grids on the faces of the unit cube, all wound outward */
function cubeMesh(n: number) {
  const row = n + 1;
  const v = new Float32Array(6 * row * row * 3);
  const idx = new Uint32Array(6 * n * n * 6);
  const F: [V3, V3, V3][] = [
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [0, 0, 1], [1, 0, 0]],
    [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
    [[0, 0, -1], [0, 1, 0], [1, 0, 0]],
  ];
  // rows gather near the edges, where the slab needs its corners
  const g = new Float32Array(row).map((_, i) => { const t = (i / n) * 2 - 1; return 0.72 * t + 0.28 * Math.sin((t * PI) / 2); });
  let a = 0, b = 0;
  F.forEach(([o, x, y], f) => {
    const s = f * row * row;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) for (let k = 0; k < 3; k++) v[a++] = o[k] + x[k] * g[i] + y[k] * g[j];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const q = s + j * row + i;
      idx[b++] = q; idx[b++] = q + 1; idx[b++] = q + row; idx[b++] = q + row; idx[b++] = q + 1; idx[b++] = q + row + 1;
    }
  });
  return { v, idx };
}
function ringMesh(nu = 180, nv = 8) {
  const v: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) v.push((i / nu) * 2 - 1, (j / nv) * 2 * PI, 0);
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  return { v: new Float32Array(v), idx: new Uint32Array(idx) };
}
function ballMesh(nu = 144, nv = 72) {
  const v: number[] = [];
  const idx: number[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const t = (j / nv) * PI, p = (i / nu) * 2 * PI;
    v.push(Math.sin(t) * Math.cos(p), Math.cos(t), Math.sin(t) * Math.sin(p));
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  return { v: new Float32Array(v), idx: new Uint32Array(idx) };
}

/* ------------------------------------------------------------------ scene */

export interface Scene {
  canvas: HTMLCanvasElement;
  ready: boolean;
  resize(w: number, h: number, scale: number): void;
  /** picture i for slabs and screens; image data comes premultiplied */
  setTexture(i: number, src: HTMLCanvasElement | ImageBitmap): void;
  draw(f: Frame): void;
  onLost(cb: () => void): void;
}

/** force: accept software rendering (slow), for tests and whoever asks for the film */
export function createScene(canvas: HTMLCanvasElement, low: boolean, force: boolean): Scene | null {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !force });
  if (!gl) return null;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
  if (!force && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu)) return null;
  const par = gl.getExtension('KHR_parallel_shader_compile');

  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    const loc: Record<string, WebGLUniformLocation | null> = {};
    return { p, u: (n: string) => (n in loc ? loc[n] : (loc[n] = gl.getUniformLocation(p, n))) };
  };
  type Prog = ReturnType<typeof program>;
  const SRC = {
    sky: [VS_FULL, FS_SKY],
    rock: [VS_ROCK, FS_ROCK],
    pane: [VS_PANE, FS_PANE],
    ring: [VS_RING, FS_RING],
    core: [VS_CORE, FS_CORE],
    glow: [VS_GLOW, FS_GLOW],
    bake: [VS_FULL, FS_BAKE],
    norm: [VS_FULL, FS_NORMAL],
    crack: [VS_FULL, FS_CRACK],
  };
  type Name = keyof typeof SRC;
  const names = Object.keys(SRC) as Name[];
  const P = {} as Record<Name, Prog>;

  const N = low ? 256 : 512;
  const cube = (size: number, mips: boolean, linear: boolean) => {
    const t = gl.createTexture()!;
    const T = gl.TEXTURE_CUBE_MAP;
    gl.bindTexture(T, t);
    gl.texStorage2D(T, mips ? Math.log2(size) + 1 : 1, gl.RGBA8, size, size);
    gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, linear ? (mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR) : gl.NEAREST);
    gl.texParameteri(T, gl.TEXTURE_MAG_FILTER, linear ? gl.LINEAR : gl.NEAREST);
    gl.texParameteri(T, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(T, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  const texH = cube(N, true, true);
  const texN = cube(N, true, true);
  const texK = cube(256, true, true);
  const raw = cube(N, false, false);
  const pictures: WebGLTexture[] = [];
  /** the light of the page until the picture arrives */
  const blank = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, blank);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([240, 237, 246, 255]));
  const picture = (unit: number, i: number) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, pictures[i] || blank); };
  const fbo = gl.createFramebuffer();
  const none = gl.createVertexArray();

  const mesh = ({ v, idx }: { v: Float32Array; idx: Uint32Array }) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
    gl.bindVertexArray(null);
    return { vao, n: idx.length };
  };
  type Mesh = ReturnType<typeof mesh>;
  let big: Mesh, small: Mesh, box: Mesh, ring: Mesh, ball: Mesh;

  let dpr = 1;
  let dead = false;
  const lost: Array<() => void> = [];
  const fail = () => { if (!dead) { dead = true; lost.forEach((f) => f()); } };
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail(); });

  const self: Scene = {
    canvas,
    ready: false,
    resize(w, h, s) {
      dpr = s;
      canvas.width = Math.max(1, Math.round(w * s));
      canvas.height = Math.max(1, Math.round(h * s));
    },
    setTexture(i, src) {
      if (dead) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, (pictures[i] ||= gl.createTexture()!));
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      const an = gl.getExtension('EXT_texture_filter_anisotropic');
      if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    },
    draw,
    onLost(cb) { lost.push(cb); },
  };

  /* one GPU job per frame, so the page never freezes while the rock is made */
  let step = -2 - names.length;
  const bake = (prog: Prog, face: number, size: number, into: WebGLTexture, second: WebGLTexture | null) => {
    const T = gl.TEXTURE_CUBE_MAP_POSITIVE_X + face;
    gl.bindVertexArray(none);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, T, into, 0);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, T, second, 0);
    gl.drawBuffers(second ? [gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1] : [gl.COLOR_ATTACHMENT0]);
    gl.useProgram(prog.p);
    gl.uniform1i(prog.u('uFace'), face);
    gl.uniform1f(prog.u('uN'), size);
    gl.viewport(0, 0, size, size);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };
  const work = () => {
    if (dead || gl.isContextLost()) return;
    if (step < -2) { const n = names[step + 2 + names.length]; P[n] = program(SRC[n][0], SRC[n][1]); }
    else if (step === -2) big = mesh(cubeMesh(low ? 72 : 128));
    else if (step === -1) {
      small = mesh(cubeMesh(low ? 10 : 16));
      box = mesh(cubeMesh(1));
      ring = mesh(ringMesh(low ? 120 : 200));
      ball = mesh(ballMesh());
    } else if (step === 0) {
      const all = Object.values(P);
      if (par && !all.every((x) => gl.getProgramParameter(x.p, par.COMPLETION_STATUS_KHR))) { requestAnimationFrame(work); return; }
      const bad = all.find((x) => !gl.getProgramParameter(x.p, gl.LINK_STATUS));
      if (bad) {
        for (const s of gl.getAttachedShaders(bad.p) || []) { const log = gl.getShaderInfoLog(s); if (log) console.warn('Vesta film:', log); }
        fail();
        return;
      }
      feedBake(gl, P.bake.p);
    } else if (step <= 6) bake(P.bake, step - 1, N, texH, raw);
    else if (step <= 12) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_CUBE_MAP, raw);
      gl.useProgram(P.norm.p);
      gl.uniform1i(P.norm.u('uP'), 0);
      bake(P.norm, step - 7, N, texN, null);
    } else if (step <= 18) bake(P.crack, step - 13, 256, texK, null);
    else {
      for (const t of [texH, texN, texK]) { gl.bindTexture(gl.TEXTURE_CUBE_MAP, t); gl.generateMipmap(gl.TEXTURE_CUBE_MAP); }
      for (const x of [P.bake, P.norm, P.crack]) gl.deleteProgram(x.p);
      gl.deleteTexture(raw);
      gl.deleteFramebuffer(fbo);
      self.ready = true;
      return;
    }
    step++;
    requestAnimationFrame(work);
  };
  requestAnimationFrame(work);

  /* ---------------------------------------------------------------- draw */

  const view = (x: Prog, f: Frame) => {
    gl.useProgram(x.p);
    gl.uniform2f(x.u('uView'), f.w, f.h);
    gl.uniform2f(x.u('uCenter'), f.cx, f.cy);
    gl.uniform1f(x.u('uFocal'), f.focal);
    gl.uniform1f(x.u('uCz'), f.cz);
  };
  const along = (m: Mat, v: V3, k: number): V3 => [0, 1, 2].map((r) => (m[r] * v[0] + m[r + 3] * v[1] + m[r + 6] * v[2]) * k) as V3;

  function draw(f: Frame) {
    if (!self.ready || dead) return;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.clear(gl!.DEPTH_BUFFER_BIT);
    gl!.disable(gl!.DEPTH_TEST);
    gl!.disable(gl!.BLEND);

    const { sky, rock, pane, ring: rg, core, glow } = P;
    view(sky, f);
    gl!.uniform1f(sky.u('uDpr'), dpr);
    gl!.uniform1f(sky.u('uDay'), f.day);
    gl!.uniform1f(sky.u('uStars'), f.stars);
    gl!.uniform2f(sky.u('uDrift'), f.env[0] * 46, f.env[1] * 60);
    gl!.bindVertexArray(none);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);

    gl!.enable(gl!.DEPTH_TEST);
    if (f.rocks.length) {
      view(rock, f);
      [texH, texN, texK].forEach((t, i) => { gl!.activeTexture(gl!.TEXTURE0 + i); gl!.bindTexture(gl!.TEXTURE_CUBE_MAP, t); });
      gl!.uniform1i(rock.u('uH'), 0);
      gl!.uniform1i(rock.u('uN'), 1);
      gl!.uniform1i(rock.u('uK'), 2);
      gl!.uniform1i(rock.u('uTex'), 3);
      gl!.uniform2f(rock.u('uEnv'), f.env[0], f.env[1]);
      gl!.uniform3fv(rock.u('uKey'), f.key);
      gl!.uniform3fv(rock.u('uRim'), f.rim);
      gl!.uniform1f(rock.u('uSun'), f.sun);
      gl!.uniform1f(rock.u('uT'), f.t % 600);
      gl!.uniform1f(rock.u('uCoreLit'), f.core ? Math.min(1.05, f.core.glow) : 0);
      for (const r of f.rocks) {
        const M = r.small ? small : big;
        gl!.bindVertexArray(M.vao);
        gl!.uniform1i(rock.u('uShadow'), low || r.small ? 0 : 1);
        gl!.uniform1f(rock.u('uLod'), r.small ? 4 : low ? 2 : 1.5);
        picture(3, r.tex || 0);
        gl!.uniform1f(rock.u('uTrue'), r.tex === undefined ? 0 : 1);
        gl!.uniform3fv(rock.u('uExt'), r.ext || EXT);
        gl!.uniform2fv(rock.u('uScan'), r.scan || [0, 0]);
        gl!.uniform1f(rock.u('uS'), r.s);
        gl!.uniform1f(rock.u('uCarve'), r.carve || 0);
        gl!.uniform1f(rock.u('uPage'), r.page || 0);
        gl!.uniform1f(rock.u('uHeat'), r.heat || 0);
        gl!.uniform1f(rock.u('uAmb'), f.day * (1 - (r.night || 0)));
        gl!.uniformMatrix3fv(rock.u('uM'), false, r.m);
        const halves = r.open ? [1, -1] : [0];
        for (const side of halves) {
          const o = side ? along(r.m, r.cut!, side * r.open! * r.s) : [0, 0, 0];
          gl!.uniform3f(rock.u('uC'), r.c[0] + o[0], r.c[1] + o[1], r.c[2] + o[2]);
          gl!.uniform1f(rock.u('uSide'), side);
          gl!.uniform3fv(rock.u('uCut'), r.cut || [0, 1, 0]);
          gl!.drawElements(gl!.TRIANGLES, M.n, gl!.UNSIGNED_INT, 0);
        }
      }
    }

    if (f.core && f.core.r > 0.0005) {
      const c = f.core;
      view(core, f);
      gl!.bindVertexArray(ball.vao);
      gl!.uniform3fv(core.u('uC'), c.c);
      gl!.uniform1f(core.u('uS'), c.r);
      gl!.uniform1f(core.u('uDay'), f.day);
      gl!.uniform1f(core.u('uFill'), c.fill || 0);
      gl!.uniform1f(core.u('uT'), f.t % 600);
      gl!.uniform2f(core.u('uEnv'), f.env[0], f.env[1]);
      gl!.drawElements(gl!.TRIANGLES, ball.n, gl!.UNSIGNED_INT, 0);
    }

    gl!.enable(gl!.BLEND);
    gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
    if (f.panes?.length) {
      view(pane, f);
      gl!.bindVertexArray(box.vao);
      gl!.enable(gl!.CULL_FACE);
      gl!.uniform1i(pane.u('uTex'), 3);
      gl!.uniform1i(pane.u('uTo'), 4);
      gl!.uniform2f(pane.u('uEnv'), f.env[0], f.env[1]);
      gl!.uniform1f(pane.u('uDay'), f.day);
      for (const q of f.panes) { // glass comes sorted by the film, back to front
        picture(3, q.tex);
        picture(4, q.to ?? q.tex);
        gl!.uniform3fv(pane.u('uC'), q.c);
        gl!.uniformMatrix3fv(pane.u('uM'), false, q.m);
        gl!.uniform3fv(pane.u('uExt'), q.ext);
        gl!.uniform1f(pane.u('uWipe'), q.wipe || 0);
        gl!.uniform1f(pane.u('uLit'), q.lit ?? 1);
        gl!.uniform1f(pane.u('uGlass'), q.glass || 0);
        gl!.uniform1f(pane.u('uAlpha'), q.alpha ?? 1);
        gl!.uniform1f(pane.u('uEdge'), q.edge || 0);
        gl!.drawElements(gl!.TRIANGLES, box.n, gl!.UNSIGNED_INT, 0);
      }
      gl!.disable(gl!.CULL_FACE);
    }
    if (f.rings.length) {
      view(rg, f);
      gl!.bindVertexArray(ring.vao);
      gl!.enable(gl!.CULL_FACE);
      gl!.depthMask(false);
      gl!.uniform1f(rg.u('uDay'), f.day);
      for (const r of f.rings) {
        gl!.uniform3fv(rg.u('uC'), r.c);
        gl!.uniformMatrix3fv(rg.u('uM'), false, r.m);
        gl!.uniform3f(rg.u('uShape'), r.R, r.tube, r.arc ?? PI);
        gl!.uniform1f(rg.u('uAlpha'), r.alpha ?? 1);
        gl!.drawElements(gl!.TRIANGLES, ring.n, gl!.UNSIGNED_INT, 0);
      }
      gl!.disable(gl!.CULL_FACE);
      gl!.depthMask(true);
    }
    if (f.core && f.day < 0.5 && f.core.glow > 0.01) {
      const c = f.core;
      const R = 11;
      gl!.depthMask(false);
      gl!.blendFunc(gl!.ONE, gl!.ONE);
      view(glow, f);
      gl!.bindVertexArray(none);
      gl!.uniform3fv(glow.u('uC'), c.c);
      gl!.uniform1f(glow.u('uS'), c.r * R);
      gl!.uniform1f(glow.u('uRatio'), 1 / R);
      gl!.uniform1f(glow.u('uGlow'), c.glow);
      gl!.uniform1f(glow.u('uFlare'), c.flare || 0);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      gl!.depthMask(true);
    }
    gl!.disable(gl!.BLEND);
  }

  return self;
}
