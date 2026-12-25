import * as T from 'three';
import * as G from './glsl.js';
import {DIM, face} from './face.js';
import {clamp, mix, ss, V3, rnd} from './lib.js';

/* капсула: одна форма от пилюли до панели, стеклянный край, песчинки там, где её тянут */
const FORM = `uniform vec4 uBox; uniform mat4 uCap; uniform vec3 uPull, uLag; uniform vec2 uGrab; uniform float uSig, uBurst, uScale;
float near_(vec2 l) { vec2 d = l - uGrab; return exp(-dot(d, d) / (uSig * uSig)); }
float sdB(vec2 c) { vec2 d = abs(c) - uBox.xy * .5 + uBox.z; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uBox.z; }
float grainy(vec2 l) { return clamp(near_(l) * length(uPull) * .20 - .05, 0., 1.); }`;
export const capV = `uniform mat4 uVP; varying vec3 vP, vN, vL; varying float vE; attribute vec2 aC, aD; attribute vec4 aQ; ${FORM}
void place(out vec3 p, out vec3 n) { float e = min(.42, uBox.w * .46); vec2 xy = (aC * (uBox.xy * .5 - uBox.z) + aD * (uBox.z - e + e * aQ.x)) * aQ.w; vec3 l = vec3(xy, aQ.z * (uBox.w * .5 - e + e * aQ.y)); vec3 m = normalize(vec3(aD * aQ.x, aQ.z * aQ.y) + 1e-5); float w = near_(xy); vec2 g = -2. * (xy - uGrab) / (uSig * uSig) * w; m = normalize(m - vec3(g, 0.) * dot(uPull, m) * .8);
#ifndef DEPTH
vL = l;
#endif
l += uPull * w; p = (uCap * vec4(l, 1)).xyz; n = normalize(mat3(uCap) * m); }
void more() { vE = aQ.w; }
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`;
export const capF = `varying vec3 vP, vN, vL; varying float vE; uniform sampler2D uFace; uniform vec2 uFs; uniform float uShow, uWet; ${FORM}
vec3 sharp(vec3 d) { return dec(textureLod(uSharp, dir2uv(d), 0.).rgb); }
void main() { vec2 cell = floor(vL.xy * 13.); float gone = max(grainy(vL.xy), uBurst); if (hash(cell + floor(vL.z * 9.)) < gone * 1.25) discard;
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n; float nv = sat(dot(n, v)), F = .045 + .955 * pow(1. - nv, 5.); vec3 r = reflect(-v, n), R = sharp(r); float sh = shadow(vP, n, SHR); float ed = -sdB(vL.xy), front = step(.0, vL.z), g = 1. - smoothstep(.20, .235, ed); float side = 1. - smoothstep(uBox.w * .5 - .30, uBox.w * .5 - .24, abs(vL.z)); 
  vec3 sp = uSunC * (ggx(n, v, uSun, .09) * 1.2 + ggx(n, v, uSun, .30) * .25) * sh; vec3 col;
  vec3 t = refract(-v, n, .67); vec3 body = vec3(.0035) + R * F * .62; if (front > .5 && g < 1.) { vec2 u = vL.xy / uFs + .5; vec3 f = texture2D(uFace, u).rgb; f *= f; body += f * .62 * uShow; }
  vec3 rim = sharp(t) * vec3(.80, .90, .93) * .80 + R * (F * 1.1 + .05) + vec3(.02, .03, .032); float core = side * smoothstep(.55, .95, nv) ; rim = mix(rim, vec3(.006) + R * F * 1.1, core * .92); rim *= mix(1., .35, smoothstep(.10, .215, ed) * front);
  col = mix(body, rim, max(g, 1. - front)) + sp; if (uWet > 0.) { vec2 c = vL.xy * 2.4; vec2 i = floor(c); vec2 q = fract(c) - .5 - (vec2(hash(i), hash(i + 5.)) - .5) * .6; float d = length(q) / (.10 + .22 * hash(i + 9.)); if (d < 1. && hash(i + 3.) < uWet * .7) { vec3 m = normalize(n + (mat3(uCap) * vec3(q, 0.)) * -2.6 / .3 * d); col = col * .8 + sharp(reflect(-v, m)) * .22 + uSunC * ggx(m, v, uSun, .1); } }
  gl_FragColor = vec4(col, 1); }`;
const dustV = `uniform float uPx; attribute vec4 aS; varying vec4 vI; varying vec3 vP; varying vec2 vF; ${FORM}
void main() { vec2 l = position.xy * uBox.xy * .5; float d = sdB(l); if (d > -.05) { vec2 q = l; l *= .5; for (int i = 0; i < 6; i++) { vec2 m = (l + q) * .5; if (sdB(m) < -.05) l = m; else q = m; } } float w = near_(l), s = grainy(l), b = uBurst; float on = max(smoothstep(aS.y * .8, aS.y * .8 + .12, s), smoothstep(aS.y * .35, aS.y * .35 + .25, b)); vF = l; vI = vec4(aS.y, on, 0, 0); gl_Position = vec4(2, 2, 2, 1); gl_PointSize = 0.; vP = position; if (on <= 0.) return;
  vec3 pull = mix(uPull, uLag, aS.z); vec3 p = vec3(l, position.z * uBox.w * .5) + pull * w * (1. + .12 * (aS.w - .5)); vec3 j = vec3(sin(aS.y * 91.), sin(aS.z * 77. + 1.), sin(aS.w * 83. + 2.)); float sp = length(pull) * w; p += j * (sp * .085 + .02) * (1. - .5 * w); p.y -= sp * .10 * aS.w * aS.w; vec3 dir = normalize(vec3(l * .5, position.z * .8) + j * 1.6); p += dir * b * (1.2 + 5.5 * aS.z * aS.z) + vec3(0, -3.2 * b * b * aS.w, 0); p = (uCap * vec4(p, 1)).xyz; vP = p; vec4 e = viewMatrix * vec4(p, 1); float r = aS.x * uScale * mix(.6, 1.1, on); gl_Position = projectionMatrix * e; gl_PointSize = clamp(2.5 * r / (uPx * -e.z), 1., 60.); }`;
const dustF = `varying vec4 vI; varying vec3 vP; varying vec2 vF; uniform sampler2D uFace; uniform vec2 uFs;
void main() { vec2 c = (gl_PointCoord * 2. - 1.) * 1.2; float s = vI.x, r = length(c), an = atan(c.y, c.x), rad = .95 + .11 * sin(an * 3. + s * 40.) + .07 * sin(an * 5. + s * 91.); if (r > rad) discard; vec3 v = normalize(cameraPosition - vP), n = vec3(c.x, -c.y, sqrt(max(0., rad * rad - r * r))) / rad; vec3 q = n * 2.1 + s * 37.; n = normalize(n + (vec3(vn3(q), vn3(q + 9.), vn3(q + 21.)) - .5) * 1.3); n = normalize(n.x * vec3(viewMatrix[0].x, viewMatrix[1].x, viewMatrix[2].x) + n.y * vec3(viewMatrix[0].y, viewMatrix[1].y, viewMatrix[2].y) + n.z * v);
  vec3 f = texture2D(uFace, vF / uFs + .5).rgb; f *= f; float k = fract(s * 57.3); vec3 col = k < .55 ? vec3(.016, .015, .016) : k < .8 ? vec3(.62, .48, .32) : vec3(.30, .24, .18); col = mix(col, f, step(.03, max(f.r, max(f.g, f.b))) * .85); vec3 l = col * (uSunC / PI * sat(dot(n, uSun) * .8 + .2) + sky(n)) + f * .25 + uSunC * ggx(n, v, uSun, .2) + env(reflect(-v, n)) * fres(dot(n, v)) * .6; gl_FragColor = vec4(l, 1); }`;

export function capsule({U, mat, add, scene, casters, opt}) {
  const touch = matchMedia('(pointer: coarse)').matches, F = face({touch, base: opt.base || ''}), tex = new T.CanvasTexture(F.cv); tex.colorSpace = T.NoColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter;
  const C = {uBox: {value: new T.Vector4(13.2, 2.9, 1.45, 1.2)}, uCap: {value: new T.Matrix4()}, uPull: {value: V3(0, 0, 0)}, uLag: {value: V3(0, 0, 0)}, uGrab: {value: new T.Vector2()}, uSig: {value: 3}, uBurst: {value: 0}, uScale: {value: 1}, uFace: {value: tex}, uFs: {value: new T.Vector2(F.CW, F.CH)}, uShow: {value: 1}, uWet: {value: 0}};
  /* обвод: дуги и прямые, поперёк фаска, борт, фаска и крышки */
  const per = []; for (let q = 0; q < 4; q++) { const s = [[1, 1], [-1, 1], [-1, -1], [1, -1]], [a, b] = [s[q], s[(q + 1) % 4]]; for (let i = 0; i <= 16; i++) { const t = (q + i / 16) * Math.PI / 2; per.push([a[0], a[1], Math.cos(t), Math.sin(t)]); } const t = (q + 1) * Math.PI / 2, n = q % 2 ? 8 : 16; for (let i = 1; i < n; i++) per.push([mix(a[0], b[0], i / n), mix(a[1], b[1], i / n), Math.cos(t), Math.sin(t)]); } per.push(per[0]);
  const row = []; for (let i = 0; i < 12; i++) row.push([0, 1, 1, i / 12]); for (let i = 0; i <= 8; i++) { const a = (1 - i / 8) * Math.PI / 2; row.push([Math.cos(a), Math.sin(a), 1, 1]); } for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; row.push([Math.cos(a), Math.sin(a), -1, 1]); } for (let i = 11; i >= 0; i--) row.push([0, 1, -1, i / 12]);
  const n = per.length, aC = [], aD = [], aQ = [], X = []; row.forEach((r, j) => per.forEach((q, i) => { aC.push(q[0], q[1]); aD.push(q[2], q[3]); aQ.push(...r); if (j < row.length - 1 && i < n - 1) { const a = j * n + i, b = a + n; X.push(a, b, a + 1, a + 1, b, b + 1); } })); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(aC.length / 2 * 3), 3)); g.setAttribute('aC', new T.Float32BufferAttribute(aC, 2)); g.setAttribute('aD', new T.Float32BufferAttribute(aD, 2)); g.setAttribute('aQ', new T.Float32BufferAttribute(aQ, 4)); g.setIndex(X);
  const body = add(g, mat(capV, capF, C, {side: T.DoubleSide}), capV, true, scene, casters);
  const R = rnd(31), N = touch ? 9000 : 22000, P = new Float32Array(N * 3), S = new Float32Array(N * 4); for (let i = 0; i < N; i++) { P.set([R() * 2 - 1, R() * 2 - 1, R() < .5 ? R() * 2 - 1 : 1], i * 3); S.set([.030 + .045 * R() ** 2, R(), R(), R()], i * 4); } const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(P, 3)); pg.setAttribute('aS', new T.BufferAttribute(S, 4)); const dust = new T.Points(pg, mat(dustV, dustF, C)); dust.frustumCulled = false; scene.add(dust);

  const J = {x: V3(0, 0, 0), v: V3(0, 0, 0), l: V3(0, 0, 0), off: V3(0, 0, 0), ov: V3(0, 0, 0), to: V3(0, 0, 0), hold: false, burst: 0, bt: -9}, pos = V3(0, 0, 0), q = new T.Quaternion(), inv = new T.Matrix4(); let drawn = -9, last = '';
  /* тянется только то, за что взяли; остальное догоняет */
  const step = dt => { for (let i = 0; i < 2; i++) { const h = dt / 2; J.v.addScaledVector(V3().subVectors(J.to, J.x), (J.hold ? 420 : 190) * h).multiplyScalar(Math.exp(-(J.hold ? 30 : 9) * h)); J.x.addScaledVector(J.v, h); } J.l.lerp(J.x, 1 - Math.exp(-dt * 7)); const want = J.hold ? V3().copy(J.to).multiplyScalar(.10) : V3(0, 0, 0); J.off.lerp(want, 1 - Math.exp(-dt * 4)); C.uPull.value.copy(J.x); C.uLag.value.copy(J.l); };
  const set = ({p, quat, scale = 1, box, a, b, k = 1, t, show = 1, wet = 0}) => { pos.copy(p); q.copy(quat); C.uCap.value.compose(V3().copy(p).add(V3().copy(J.off).applyQuaternion(quat)), quat, V3(scale, scale, scale)); inv.copy(C.uCap.value).invert(); C.uScale.value = scale; C.uBox.value.set(...box); C.uShow.value = show; C.uWet.value = wet; const age = t - J.bt; C.uBurst.value = age >= 0 && age < 1.6 ? ss(0, .28, age) * (1 - ss(.45, 1.5, age)) : 0; dust.visible = C.uBurst.value > 0 || J.x.lengthSq() + J.l.lengthSq() > .002; const key = a + b + k.toFixed(2); if (Math.abs(t - drawn) > (touch ? .06 : .033) || key !== last) { F.draw(box[0], box[1], a, b, k, t, clamp(Math.abs(t - drawn), 0, .05)); tex.needsUpdate = true; drawn = t; last = key; } };
  /* луч из экрана в плоскость капсулы */
  const hit = (ray, any) => { const o = ray.origin.clone().applyMatrix4(inv), d = ray.direction.clone().transformDirection(inv), k = -o.z / d.z; if (!(k > 0)) return null; const l = o.addScaledVector(d, k), b = C.uBox.value; return any || Math.abs(l.x) < b.x / 2 + .3 && Math.abs(l.y) < b.y / 2 + .3 ? l : null; };
  const grab = l => { C.uGrab.value.set(l.x, l.y); C.uSig.value = Math.max(1.5, C.uBox.value.y * .42); J.from = l.clone(); J.hold = true; J.to.set(0, 0, 0); }, move = l => { J.to.set(l.x - J.from.x, l.y - J.from.y, 0); const m = J.to.length(); if (m > 9) J.to.multiplyScalar(9 / m); }, drop = t => { if (J.hold && J.to.length() < .25) J.bt = t; J.hold = false; J.to.set(0, 0, 0); };
  return {body, dust, set, step, hit, grab, move, drop, J, C, F, DIM, pos, show: v => { body.visible = v; if (!v) dust.visible = false; }, touch};
}
