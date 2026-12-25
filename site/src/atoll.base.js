import * as T from 'three';
import * as G from './glsl.js';

const born = performance.now(), A = window.AtollSite, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const {Spring, clamp} = A, V3 = (x, y, z) => new T.Vector3(x, y, z), mix = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lin = h => new T.Color(h), root = document.documentElement, host = $('#world'), trip = $('#trip');
const touch = matchMedia('(pointer:coarse)').matches, tall = () => innerWidth < innerHeight * .8;

/* ---------- шум и рельеф ---------- */
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const lat = (n => { const a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = rnd(); return a; })(256);
const vn = (x, y, m = 256) => { const X = Math.floor(x), Y = Math.floor(y), f = x - X, g = y - Y, u = f * f * f * (f * (f * 6 - 15) + 10), v = g * g * g * (g * (g * 6 - 15) + 10), q = (a, b) => lat[((b % m + m) % m) * 256 + (a % m + m) % m]; return mix(mix(q(X, Y), q(X + 1, Y), u), mix(q(X, Y + 1), q(X + 1, Y + 1), u), v); };
const fbm = (x, y) => vn(x, y) * .5 + vn(x * 2 + 9, y * 2 + 4) * .27 + vn(x * 4 + 3, y * 4 + 17) * .15 + vn(x * 8 + 31, y * 8 + 5) * .08;
const LITE = [112, 34];
const height = (x, z) => {
  const r = Math.hypot(x, z), a = Math.atan2(z, x), ca = Math.cos(a), sa = Math.sin(a);
  const R = 57 + 13 * (vn(ca * 1.5 + 20, sa * 1.5 + 20) - .5) + 4 * (vn(ca * 5 + 40, sa * 5 + 40) - .5), w = 6.4 + 5 * vn(ca * 2.2 + 60, sa * 2.2 + 70), d = (r - R) / w;
  let isl = ss(.40, .60, vn(ca * 2.1 + 80, sa * 2.1 + 90) * .7 + vn(ca * 5 + 12, sa * 5 + 14) * .3); isl *= 1 - ss(.80, .97, sa) * .96; isl = Math.max(isl, ss(.72, .95, -sa) * .9);
  const dt = fbm(x * .11, z * .11) - .5, top = mix(-.95, 2.35, isl) + dt * 2.1, base = r < R ? -5.6 + (fbm(x * .06 + 7, z * .06) - .5) * 5 : -5 - (r - R) * .62, k = Math.exp(-d * d * (r < R ? 1.0 : .72));
  let h = mix(Math.max(base, -34), top, k);
  const lx = x - LITE[0], lz = z - LITE[1], c = Math.cos(.5), s = Math.sin(.5), u = (lx * c + lz * s) / 13, v = (lz * c - lx * s) / 6.2, lr = Math.sqrt(u * u + v * v);
  return Math.max(h, -15 * ss(.6, 3.4, lr) + 1.55 * Math.exp(-lr * lr * 1.15) * 1.6 - 1.15 * ss(.2, 1.4, lr) + dt * .8 * Math.exp(-lr * lr));
};
const noiseTex = () => {
  const n = 512, d = new Uint8Array(n * n * 4), H = new Float32Array(n * n), P = [], C = 9; for (let i = 0; i < C * C; i++) P.push([rnd(), rnd()]);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n, v = y / n; H[y * n + x] = vn(u * 8, v * 8, 8) * .5 + vn(u * 16, v * 16, 16) * .27 + vn(u * 32, v * 32, 32) * .15 + vn(u * 64, v * 64, 64) * .08; }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, at = (a, b) => H[(b & 511) * n + (a & 511)], w = .16 * (H[((y + 90) & 511) * n + x] - .5), px = (x / n + w) * C, py = (y / n + .16 * (H[y * n + ((x + 140) & 511)] - .5)) * C, X = Math.floor(px), Y = Math.floor(py); let a = 9, b = 9;
    for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const o = P[((Y + q + C) % C) * C + (X + p + C) % C], e = Math.hypot(X + p + o[0] - px, Y + q + o[1] - py); if (e < a) { b = a; a = e; } else if (e < b) b = e; }
    d[i * 4] = clamp(128 + (at(x - 1, y) - at(x + 1, y)) * 1900, 0, 255); d[i * 4 + 1] = clamp(128 + (at(x, y - 1) - at(x, y + 1)) * 1900, 0, 255); d[i * 4 + 2] = clamp((H[i] - .5) * 330 + 128, 0, 255); d[i * 4 + 3] = 255 * (1 - ss(0, .34, b - a)) ** 1.25;
  }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
};
const heightTex = () => { const n = 512, d = new Uint16Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) d[y * n + x] = T.DataUtils.toHalfFloat(height(((x + .5) / n - .5) * 320, ((y + .5) / n - .5) * 320)); const t = new T.DataTexture(d, n, n, T.RedFormat, T.HalfFloatType); t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; return t; };

/* ---------- сцена ---------- */
const rd = new T.WebGLRenderer({antialias: false, powerPreference: 'high-performance', alpha: true, premultipliedAlpha: true}); rd.autoClear = false; rd.toneMapping = T.NoToneMapping;
rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFShadowMap; rd.shadowMap.autoUpdate = false; host.append(rd.domElement);
const scene = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .5, 4000), over = new T.Scene();
const U = {uN: {value: noiseTex()}, uH: {value: heightTex()}, uT: {value: 0}, uLow: {value: 0}, uCl: {value: 1}, uSun: {value: V3(0, 1, 0)}, uSunC: {value: lin('#fff')}, uZen: {value: lin('#fff')}, uHor: {value: lin('#fff')}, uUnder: {value: 0}, uStar: {value: 0}, uFog: {value: lin('#0b7f9c')}, uFade: {value: 1}, uShade: {value: 0}, uFoot: {value: 0}, uExp: {value: 1}, uRes: {value: new T.Vector2()}};
const mat = (v, f, u = {}, o = {}) => new T.ShaderMaterial({vertexShader: v, fragmentShader: f, uniforms: {...U, ...u}, ...o});
const dome = new T.Mesh(new T.SphereGeometry(1, 32, 20), mat(G.SKY_V, G.SKY_F, {}, {side: T.BackSide, depthWrite: false, depthTest: false})); dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome);
const sun = new T.DirectionalLight('#fff', 3), hemi = new T.HemisphereLight('#fff', '#fff', 1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -85, right: 85, top: 85, bottom: -85, near: 10, far: 420}); sun.shadow.bias = -.0006; sun.shadow.normalBias = .25; scene.add(sun, sun.target, hemi);

const landMat = new T.MeshStandardMaterial({roughness: .96, metalness: 0});
landMat.onBeforeCompile = s => {
  Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + G.LAND.head).replace('#include <begin_vertex>', '#include <begin_vertex>\nif(uUnder>.5&&transformed.y<-1.)transformed.y=-1.+(transformed.y+1.)*3.;').replace('#include <project_vertex>', '#include <project_vertex>\n' + G.LAND.v).replace('#include <common>', '#include <common>\nuniform float uUnder;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + G.LAND.head + G.NOISE).replace('#include <color_fragment>', G.LAND.f).replace('#include <emissivemap_fragment>', G.LAND.e);
};
{ const g = new T.PlaneGeometry(320, 320, 400, 400).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, height(p.getX(i), p.getZ(i))); g.computeVertexNormals(); const m = new T.Mesh(g, landMat); m.receiveShadow = true; scene.add(m); }

//FLORA
/* вода */
const refl = new T.WebGLRenderTarget(4, 4, {type: T.HalfFloatType}), rip = Array.from({length: 10}, () => new T.Vector4(0, 0, 0, 0)), pul = Array.from({length: 4}, () => new T.Vector4()); let ri = 0, pi = 0;
const WU = {uR: {value: refl.texture}, uRe: {value: 1}, uRM: {value: new T.Matrix4()}, uRip: {value: rip}, uPul: {value: pul}, uCap: {value: new T.Vector4()}, uDeep: {value: lin('#02253f')}, uLag: {value: lin('#0a82d2')}};
const wg = new T.PlaneGeometry(1, 1, 1, 1).rotateX(-Math.PI / 2).scale(7000, 1, 7000), water = new T.Mesh(wg, mat(G.WATER_V, G.WATER_F, WU, {side: T.DoubleSide})); water.frustumCulled = false; scene.add(water);
const ripple = (x, z, a = .5) => rip[ri = (ri + 1) % 10].set(x, z, 0, a), pulse = (a, w, h) => pul[pi = (pi + 1) % 4].set(0, a, w / 2, h / 4);

/* ---------- капли с функциями ---------- */