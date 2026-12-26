/* остров: общий свет, песок, вода, зелень. Единица: сантиметр, Y вверх */
export const ISLE = `
uniform sampler2D uSky, uHgt, uWav, uSandN, uSandC, uRip, uDirt; uniform vec4 uReg; uniform vec4 uGust; uniform float uSea; uniform vec4 uHole;
#define PALE vec3(.60, .475, .315)
vec2 suv(vec3 d) { return vec2(.5 + atan(d.x, -d.z) / (2. * PI), sqrt(max(0., asin(clamp(d.y, -1., 1.))) / (.5 * PI))); }
vec3 clear(vec3 d, float l) { return mood(dec(textureLod(uSky, suv(d), l).rgb), d); }
vec4 land(vec2 q) { vec4 h = texture(uHgt, (q - uReg.xy) / uReg.z); if (uReg.w > 0.) { vec2 u = (q - uReg.xy) / uReg.z; h = mix(vec4(uSea - 2600., 1., 0., 0.), h, smoothstep(0., .05, min(min(u.x, u.y), min(1. - u.x, 1. - u.y)))); } return h; }
float swash(vec2 q) { return uSea + 3.2 * sin(uTime * .55 + vn(q * .0016) * 9.) + 1.4 * sin(uTime * .9 + vn(q * .004 + 7.) * 7.); }
vec3 haze(vec3 c, vec3 p, vec3 v) { float d = length(cameraPosition - p); vec3 h = clear(normalize(vec3(-v.x, .035, -v.z)), 3.); return mix(h * .92, c, exp(-d / 210000.)); }
float gust(vec2 q, float t) { float x = dot(q, vec2(.83, -.55)) * .0011 - t * .33; return uGust.x + uGust.y * smoothstep(.35, .8, vn(vec2(x, 3.))); }
float tex(vec2 q, float s) { return vn(q * s) * .6 + vn(q * s * 2.7 + 5.) * .4; }
/* сухой и мокрый песок */
#ifdef FRAG
vec3 sandAlb(vec2 q, float l, float lod) { vec3 a = texture(uSandC, q / 37.5, l).rgb * 2., b = texture(uSandC, q.yx / 141. + .3, l).rgb * 2.; float m = vn(q * .011); vec3 c = PALE * mix(a * a, b * b, .35 + .3 * lod); return c * mix(vec3(.90, .885, .86), vec3(1.10, 1.09, 1.07), vn(q * .0031) * .55 + m * .45); }
vec3 sandNrm(vec2 q, float l, float rp) { vec2 n = (texture(uSandN, q / 200. + .31, l).xy * 2. - 1.) * .9 + (texture(uSandN, q.yx / 67., l).xy * 2. - 1.) * .55 + (texture(uSandN, q / 710., l).xy * 2. - 1.) * .55; vec2 r = (texture(uRip, vec2(q.x * .72 + q.y * .22, q.y) / 190. + (vn(q * .006) - .5) * .5, l).xy * 2. - 1.) * rp; return vec3(n.x + r.x, 0, -n.y + r.y); }
#endif
`;
const V = `uniform mat4 uVP; varying vec3 vP, vN;`;
const END = `
#ifdef DEPTH
void main() { vec3 p, n; place(p, n); gl_Position = uVP * vec4(p, 1); gl_Position.z = max(gl_Position.z, -gl_Position.w); }
#else
void main() { vec3 p, n; place(p, n); vP = p; vN = n; more(); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }
#endif`;

export const terrV = `${ISLE}${V} uniform float uSink; void place(out vec3 p, out vec3 n) { p = vec3(position.x + uCam.x, 0, position.z + uCam.z); p.y = land(p.xz).r - uSink * smoothstep(190., 90., length(p.xz)); n = vec3(0, 1, 0); } void more() {} ${END}`;
export const terrF = `${ISLE}
varying vec3 vP, vN;
void main() {
  vec2 q = vP.xz; vec3 v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), e = 45.; vec4 h = land(q); float rise = h.r - swash(q);
  vec3 N = normalize(vec3(land(q - vec2(e, 0)).r - land(q + vec2(e, 0)).r, 2. * e, land(q - vec2(0, e)).r - land(q + vec2(0, e)).r));
  float wet = smoothstep(17., 5., h.r - uSea - 5. + 9. * (vn(q * .012) - .5)), film = smoothstep(4.2, .3, rise), dry = 1. - wet;
  vec3 d = sandNrm(q, 0., .75 * dry); vec3 n = normalize(N + d * mix(.62, .10, wet));
  vec3 col = sandAlb(q, 0., smoothstep(200., 3000., dist)); float gr = hash(floor(q * 9.)); col *= mix(1., .72 + .56 * gr, smoothstep(420., 40., dist) * .8 * dry);
  float veg = smoothstep(26., 62., h.r + 26. * (tex(q, .0052) - .5) + 9. * (vn(q * .05) - .5)); vec3 lit = mix(vec3(.17, .115, .062), vec3(.075, .088, .026), smoothstep(.42, .62, tex(q + 90., .009))) * (.55 + .9 * vn(q * .16)); col = mix(col, lit, veg * .93); n = normalize(n + veg * .6 * (vec3(vn(q * .09), 0, vn(q * .09 + 9.)) - .5) * vec3(1, 0, 1));
  float wrack = smoothstep(.0, 1.5, 3. - abs(h.r - uSea - 19. - 5. * vn(q * .009))) * smoothstep(.60, .74, vn(q * .055) * .7 + vn(q * .21) * .3); col = mix(col, vec3(.085, .055, .03), wrack * .75);
  col *= mix(vec3(1), vec3(.40, .37, .345), wet); float hl = length((q - uHole.xy) * vec2(1., 1.15)) / uHole.z; col *= mix(1., mix(.03, 1., smoothstep(.55, 1.05, hl)), uHole.w); n = normalize(n + uHole.w * vec3(q.x - uHole.x, 0, q.y - uHole.y) / uHole.z * (smoothstep(.9, 1.25, hl) * smoothstep(2.6, 1.4, hl) * .5 - smoothstep(1.1, .7, hl) * .8));
  float sh = shadow(vP, N, SHR), nl = max(0., dot(n, uSun)); vec3 c = col * (uSunC / PI * nl * sh + sky(n) * mix(1., .55, veg) + uSunC * .035 * PALE + fire(vP, n));
  float f = fres(dot(normalize(N + d * .04), v)); vec3 R = reflect(-v, normalize(N + d * mix(.10, .015, film))); R.y = abs(R.y); c = mix(c, clear(R, mix(3.5, 1., film)), f * wet * mix(.55, 1., film)); c += uSunC * ggx(normalize(N + d * .16), v, uSun, mix(.42, .16, film)) * sh * wet * .6;
  float spark = step(.9965, hash(floor(q * 3.1) + floor(dot(v, vec3(37., 11., 23.)) * 4.))) * smoothstep(900., 200., dist) * dry * (1. - veg); c += uSunC * spark * sh * .55;
  float lace = texture(uDirt, q / 105. + vec2(uTime * .002, 0)).r, edge = smoothstep(7.5, .5, rise) * smoothstep(-1., .4, rise); c = mix(c, vec3(.86, .90, .92) * (uSunC / PI * .8 * sh + sky(vec3(0, 1, 0)) * .9), smoothstep(.50, .72, lace + edge * .55 - .22) * edge * .85); if (uMood.y > 0.) c += vec3(.03, .46, .60) * uMood.y * edge * (.10 + 1.3 * smoothstep(.40, .75, lace + edge * .5 - .15));
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`;

/* вода */
export const waveF = `precision highp float; varying vec2 vU; uniform float uT; uniform vec4 uW[NW];
void main() { vec3 s = vec3(0); float foam = 0.; for (int i = 0; i < NW; i++) { vec4 w = uW[i]; float k = length(w.xy) * 6.2831853, a = 6.2831853 * dot(w.xy, vU) - uT * w.z + float(i) * 1.7, c = cos(a), q = sin(a); s += vec3(-w.xy / length(w.xy) * k * w.w * q, w.w * c); foam += k * k * w.w * c; } gl_FragColor = vec4(s, foam); }`;
export const seaV = `${ISLE} uniform vec4 uTl; varying vec3 vP; varying float vE; void main() { vec3 p = vec3(position.x + uCam.x, 0, position.z + uCam.z); float r = length(position.xz); vec4 l = land(p.xz); vE = l.g; vec4 a = textureLod(uWav, p.xz / uTl.x, clamp(log2(r / 700.), 0., 8.)); p.y = mix(swash(p.xz), uSea, smoothstep(0., 60., uSea - l.r)) + a.z * uTl.x * vE; p.xz -= a.xy * uTl.x * .011 * vE; vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1); }`;
export const seaF = `${ISLE}
uniform vec4 uTl; varying vec3 vP; varying float vE;
float caus(vec2 p, float t) { p = mod(p * .021, 6.2831853) - 250.; vec2 i = p; float c = 1.; for (int n = 0; n < 4; n++) { float s = t * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x)); c += 1. / length(vec2(p.x / (sin(i.x + s) / .005), p.y / (cos(i.y + s) / .005))); } c = 1.17 - pow(c / 4., 1.4); return pow(abs(c), 8.); }
void main() {
  vec2 q = vP.xz; vec3 v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP); vec4 l = land(q); float E = mix(.22, 1., l.g);
  vec2 s = texture(uWav, q / uTl.x).xy * vE + texture(uWav, mat2(.8, .6, -.6, .8) * q / uTl.y + uTime * .004).xy * .62 * E + texture(uWav, mat2(.6, -.8, .8, .6) * q / uTl.z - uTime * .011).xy * .40 * mix(.5, 1., E);
  vec3 n = normalize(vec3(-s.x, 1, -s.y)); float far = smoothstep(1500., 60000., dist); n = normalize(mix(n, vec3(0, 1, 0), far * .55)); if (dot(n, v) < .02) n = normalize(n + v * (.03 - dot(n, v)));
  vec3 t = refract(-v, n, .75); float lev = mix(swash(q), uSea, smoothstep(0., 60., uSea - l.r)), D = max(0., lev - l.r); vec2 b = q; for (int i = 0; i < 3; i++) { b = q + t.xz / -t.y * D; D = max(0., lev - land(b).r); D = min(D, 2600.); }
  vec4 lb = land(b); float path = D / -t.y / 100., dn = D / uSun.y / 100. * .8, sh = shadow(vec3(vP.x, lev, vP.z), vec3(0, 1, 0), SHR);
  vec3 alb = sandAlb(b, 0., 1.) * 1.05; float dm = D / 100., cor = smoothstep(.50, .66, tex(b, .0026) * .62 + tex(b + 77., .012) * .38 + lb.b * .32) * smoothstep(.35, 1.1, dm) * (.35 + .65 * lb.b); alb = mix(alb, mix(vec3(.115, .10, .052), vec3(.20, .13, .085), vn(b * .06)) * (.5 + vn(b * .11)), cor * .92);
  vec2 b2 = (texture(uSandN, b / 200. + .31).xy * 2. - 1.) * 1.1 + (texture(uRip, vec2(b.x * .72 + b.y * .22, b.y) / 190. + (vn(b * .006) - .5) * .5).xy * 2. - 1.) * vec2(.8, -.8); vec3 bn = normalize(vec3(0, 1, 0) + vec3(b2.x, 0, -b2.y) * .55 * (1. - cor)); float ck = smoothstep(.06, .6, dm) * exp(-dm * .24) * smoothstep(9000., 1500., dist), ca = 1.; if (ck > .02) ca = mix(1., caus(b + n.xz * 14., uTime * .75) * 1.55 + .42, ck);
  vec3 A = vec3(.40, .058, .032), sc = vec3(.010, .105, .145); vec3 bot = alb * (uSunC / PI * uSun.y * ca * (.45 + .55 * sat(dot(bn, uSun) / uSun.y)) * .92 * sh * exp(-A * dn) + sky(vec3(0, 1, 0)) * .8 * exp(-A * dm)); vec3 tr = exp(-(A + vec3(.030, .040, .034)) * path); vec3 inw = sc * (uSunC / PI * uSun.y * mix(.4, 1., sh) + sky(vec3(0, 1, 0)) * .6) * (1. - exp(-path * vec3(.55, .42, .40))); vec3 w = bot * tr + inw * exp(-A * min(path, 7.) * .30);
  float F = .02 + .98 * pow(1. - sat(dot(n, v)), 5.); F = mix(F, F * .72, far); vec3 R = reflect(-v, n); R.y = abs(R.y) + .012; vec3 c = mix(w, clear(normalize(R), 1.2 + 2. * far), F);
  float rg = mix(.075, .22, smoothstep(300., 20000., dist)); c += uSunC * min(ggx(n, v, uSun, rg), 26.) * sh * .9;
  float lace = texture(uDirt, b / 118. + s * .1).r * .6 + texture(uDirt, q.yx / 263. + s * .05).r * .5, fo = smoothstep(8., 0., lev - l.r + 2.) * .75;
  float br = l.a, ph = fract(uTime * .11 + vn(q * .0012) * 1.6 + l.r * .006), roll = smoothstep(0., .12, ph) * exp(-ph * 3.2); fo = max(fo, br * (.38 + 1.1 * roll)); fo = max(fo, smoothstep(.55, 1.2, texture(uWav, q / uTl.x).a * uTl.x * .0021 * vE) * .5 * smoothstep(12000., 2000., dist) * smoothstep(.3, .9, l.g));
  float fm = smoothstep(.72 - fo * .72, 1.02 - fo * .55, lace + fo * .12); fm *= smoothstep(0., .06, fo); c = mix(c, vec3(.88, .92, .94) * (uSunC / PI * (.55 + .45 * sat(dot(n, uSun))) * sh + sky(n) * .95), fm * .93); if (uMood.y > 0.) { float up = smoothstep(26., 2., lev - l.r); c += vec3(.03, .46, .60) * uMood.y * (up * (.16 + .9 * lace * lace) + fm * .55 + br * .35 * roll * lace + smoothstep(3000., 20000., dist) * smoothstep(44., 4., lev - l.r) * 1.1); vec3 fd = uFire.xyz - vP; float fl = length(fd); c += vec3(1., .40, .10) * uFire.w * pow(sat(dot(reflect(-v, normalize(n * vec3(.6, 1., .6))), fd / fl)), 90.) * .9 * smoothstep(3000., 300., fl); }
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`;
export const foamF = `precision highp float; varying vec2 vU; vec2 h2(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float wo(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; float a = 9., b = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y); float d = length(g + h2(mod(i + g, n)) - f); if (d < a) { b = a; a = d; } else b = min(b, d); } return b - a; }
float vs(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h2(mod(i, n)).x, h2(mod(i + vec2(1, 0), n)).x, f.x), mix(h2(mod(i + vec2(0, 1), n)).x, h2(mod(i + 1., n)).x, f.x), f.y); }
void main() { vec2 w = vU + (vec2(vs(vU, 7.), vs(vU + .5, 7.)) - .5) * .10; float l = 1. - smoothstep(0., .20, wo(w, 6.)), m = 1. - smoothstep(0., .26, wo(w + .2, 14.)), k = 1. - smoothstep(0., .35, wo(vU, 31.)); gl_FragColor = vec4(clamp((l * .75 + m * .45) * (.55 + .5 * k) * (.55 + .8 * vs(vU + .3, 5.)), 0., 1.), 0, 0, 1); }`;
export const ripF = `precision highp float; varying vec2 vU; float h(vec2 p) { p = mod(p, 8.); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float vs(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
float H(vec2 u) { float a = u.y * 17. + 1.9 * vs(u * 8.) + .55 * vs(u * 8. * 2. + 3.), f = fract(a); return (f < .68 ? f / .68 : (1. - f) / .32) * (.55 + .6 * vs(u * 8. + 5.)); }
void main() { float e = 1. / 512.; vec2 u = vU; gl_FragColor = vec4(vec2(H(u - vec2(e, 0)) - H(u + vec2(e, 0)), H(u - vec2(0, e)) - H(u + vec2(0, e))) * 1.35 + .5, 0, 1); }`;

/* зелень */
const WIND = `
vec3 sway(vec3 b, float h, float t) { float g = gust(b.xz, t), k = h * h * .0000145; return vec3(.83, 0, -.55) * k * (g * 2.4 + sin(t * .9 + b.x * .01) * .6 * (.3 + g) + sin(t * 2.1 + b.z * .02) * .15); }`;
export const leafV = `${ISLE}${V}${WIND} attribute vec4 iA, iB; attribute vec3 iC; attribute vec4 color; varying vec4 vC; varying vec3 vW;
void place(out vec3 p, out vec3 n) { float a = iB.x, tl = iB.y, c = cos(a), s = sin(a), r = length(position), g = gust(iC.xz, uTime), ph = iB.z * 6.283;
  vec3 q = position, m = normal; float ct = cos(tl), st = sin(tl); q = vec3(q.x * ct - q.y * st, q.x * st + q.y * ct, q.z); m = vec3(m.x * ct - m.y * st, m.x * st + m.y * ct, m.z);
  float al = uv.y, fl = color.a * 6.283, big = r * r * .000036; q.y += big * (sin(uTime * 1.35 + ph) * (4. + 13. * g) - g * 11.); q.z += big * (sin(uTime * 1.05 + ph * 1.7) * (3. + 9. * g) + g * 7. * sin(a));
  q += normal * al * al * (sin(uTime * (4.2 + 2.2 * color.a) + fl + r * .02) * (.5 + 2.6 * g)) + vec3(0, 1, 0) * al * al * sin(uTime * 2.7 + fl * 2.) * (.4 + 1.6 * g);
  p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) * iA.w + iA.xyz + sway(iC, iA.y - iC.y, uTime); n = vec3(m.x * c + m.z * s, m.y, m.z * c - m.x * s); }
void more() { vC = color; vC.rgb = color.rgb * color.rgb * vec3(.60, .70, .66) * (.80 + .40 * iB.w); vW = vec3(uv, length(position)); } ${END}`;
export const leafF = `${ISLE}
varying vec3 vP, vN, vW; varying vec4 vC;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); if (dot(N, v) < 0.) N = -N; vec3 col = vC.rgb, tv = vec3(1); float x = vW.x;
  #ifdef VEIN
  float w = fwidth(x) + 1e-4, k = step(.001, vW.y), mr = smoothstep(.055 + w, .02, abs(x - .5)) * k, fr = x * 15., lw = fwidth(fr), ln = (1. - smoothstep(.10, .24 + lw, abs(fract(fr) - .5))) * smoothstep(1.1, .3, lw) * k; float cr = smoothstep(.55, .75, vn(vec2(x * 40., vW.y * 46.))) * smoothstep(.8, .1, lw) * k; col *= 1. - .16 * ln + .25 * mr; tv = vec3(1. - .42 * ln - .5 * mr - .14 * cr); N = normalize(N + (x - .5) * .5 * dFdx(vP) * 0. + vec3(ln, 0, ln) * .06); col *= .86 + .28 * vn(vec2(x * 8., vW.y * 24.) + vC.a * 50.); col = mix(col, vec3(.20, .115, .045), smoothstep(.80, .90, vn(vec2(x * 4., vW.y * 13.) + vC.a * 90.)) * .55 * k * step(.55, fract(vC.a * 7.3)));
  #endif
  float sh = shadow(vP, N, SHR * 1.2), nl = dot(N, uSun), ao = mix(.34, 1., smoothstep(20., 230., vW.z)); vec3 up = mix(N, vec3(0, 1, 0), .35);
  float dry = smoothstep(.0, .06, col.r - col.g); vec3 T = col * mix(vec3(2.9, 3.0, .60), vec3(1.5, 1.2, .8), dry) * tv; vec3 c = col * (uSunC / PI * max(0., nl) * sh + sky(normalize(up)) * ao) + T * (uSunC / PI * max(0., -nl) * sh * .85 + sky(-N) * ao * .30) + col * fire(vP, N) * 1.4;
  float f = fres(dot(N, v)); c += clear(normalize(reflect(-v, N) * vec3(1, .9, 1) + vec3(0, .12, 0)), 4.) * f * ao * .32 * (1. - dry) + uSunC * ggx(N, v, uSun, .34) * sh * .5;
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`;
export const trunkV = `${ISLE}${V}${WIND} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO; varying vec2 vU; void place(out vec3 p, out vec3 n) { float c = cos(iB.x), s = sin(iB.x); vec3 q = position * iA.w; p = vec3(q.x * c + q.z * s, q.y, q.z * c - q.x * s) + iA.xyz; p += sway(iA.xyz, q.y, uTime); n = vec3(normal.x * c + normal.z * s, normal.y, normal.z * c - normal.x * s); } void more() { vC = color; vO = position; vU = uv; } ${END}`;
export const trunkF = `${ISLE}
varying vec3 vP, vN, vO; varying vec4 vC; varying vec2 vU;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP); float dist = length(cameraPosition - vP), a = vU.x * 6.283; vec2 cs = vec2(cos(a), sin(a)); float r = vU.y + .10 * (vn3(vec3(cs * 1.6, vU.y * .4)) - .5), f = fract(r), id = floor(r);
  float st = vn3(vec3(cs * 17., vO.y * .05)) * .6 + vn3(vec3(cs * 46., vO.y * .12)) * .4, lum = vn3(vec3(cs * 3., vO.y * .035 + id * 3.)); float scar = smoothstep(.16, .02, f) + smoothstep(.93, 1., f) * .8, crack = smoothstep(.66, .78, st) * smoothstep(.12, .3, f);
  vec3 col = mix(vec3(.205, .172, .138), vec3(.315, .275, .225), lum) * (.62 + .62 * st) * (.75 + .5 * vC.r); col *= 1. - .50 * scar; col *= 1. - .45 * crack; col = mix(col, vec3(.34, .35, .27), smoothstep(.62, .74, vn3(vO * .06 + 4.)) * .35); float br = vC.a; col *= mix(1., .7, br);
  vec3 g = vec3(0, 1, 0) * (smoothstep(.22, 0., f) - smoothstep(.86, 1., f)) * .55 + normalize(cross(vec3(0, 1, 0), N)) * (vn3(vec3(cs * 17. + .25 * vec2(-cs.y, cs.x), vO.y * .05)) - vn3(vec3(cs * 17. - .25 * vec2(-cs.y, cs.x), vO.y * .05))) * 1.1; vec3 n = normalize(N + g * smoothstep(3500., 400., dist));
  float sh = shadow(vP, N, SHR * 1.2), nl = max(0., dot(n, uSun)); vec3 c = col * (uSunC / PI * nl * sh + sky(n) * mix(1., .72, scar) + fire(vP, n) + uSunC * .10 * PALE * sat(.6 - n.y) * exp(-max(0., vP.y) / 260.)); c += uSunC * ggx(n, v, uSun, .62) * sh * .4;
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`;
export const stuffV = `${ISLE}${V}${WIND} attribute vec4 iA, iB; attribute vec4 color; varying vec4 vC; varying vec3 vO;
#ifdef BIRD
attribute vec4 iD;
#endif
void place(out vec3 p, out vec3 n) { vec3 q = position, m = normal; float ys = iB.z;
  #ifdef CROWN
  ys = 1.;
  #endif
  #ifdef CRAB
  float id = uv.x * 16., t = uv.y; if (id > .5 && id < 8.5) { float ph = uCrab.x * 1.7 + mod(id, 2.) * 3.14 + id * .4; q.y += max(0., sin(ph)) * 1.0 * t * uCrab.y; q.z += cos(ph) * .9 * t * uCrab.y; }
  #endif
  #ifdef BIRD
  float w = uv.x * uv.y, an = iD.x * w + iD.y * w * w; float sx = sign(q.x); if (uv.y > .5) { float r = abs(q.x) - 3.; q = vec3(sx * (3. + r * cos(an)), q.y + r * sin(an), q.z); m = vec3(m.x * cos(an) - sx * m.y * sin(an), m.y * cos(an) + sx * m.x * sin(an), m.z); } { float cr = cos(iD.z), sr = sin(iD.z), cq = cos(iD.w), sq = sin(iD.w); q = vec3(q.x * cr - q.y * sr, q.x * sr + q.y * cr, q.z); q = vec3(q.x, q.y * cq - q.z * sq, q.y * sq + q.z * cq); m = vec3(m.x * cr - m.y * sr, m.x * sr + m.y * cr, m.z); m = vec3(m.x, m.y * cq - m.z * sq, m.y * sq + m.z * cq); }
  #endif
  float c = cos(iB.x), s = sin(iB.x); q *= iA.w; p = vec3(q.x * c + q.z * s, q.y * ys, q.z * c - q.x * s) + iA.xyz; n = normalize(vec3(m.x * c + m.z * s, m.y / ys, m.z * c - m.x * s));
  #ifdef CROWN
  p += sway(iB.yzw, p.y - iB.z, uTime);
  #endif
  #ifdef BUSH
  float g = gust(p.xz, uTime); p.xz += vec2(.83, -.55) * q.y * .035 * (g * 1.4 + sin(uTime * 3. + color.a * 9. + p.x * .03) * (.2 + g)); 
  #endif
}
void more() { vC = color; vC.rgb *= color.rgb; vO = position; } ${END}`.replace('void place', 'uniform vec2 uCrab; void place');
export const stuffF = `${ISLE}
varying vec3 vP, vN, vO; varying vec4 vC; uniform vec4 uMat;
void main() {
  vec3 N = normalize(vN), v = normalize(cameraPosition - vP), col = vC.rgb; if (dot(N, v) < 0. && uMat.w < .5) N = -N; vec3 q = vO * uMat.x; float e = .35, h = vn3(q) * .6 + vn3(q * 2.9) * .4, hx = vn3(q + vec3(e, 0, 0)) * .6 + vn3((q + vec3(e, 0, 0)) * 2.9) * .4, hy = vn3(q + vec3(0, e, 0)) * .6 + vn3((q + vec3(0, e, 0)) * 2.9) * .4, hz = vn3(q + vec3(0, 0, e)) * .6 + vn3((q + vec3(0, 0, e)) * 2.9) * .4;
  vec3 n = normalize(N - (vec3(hx, hy, hz) - h) * uMat.y); col *= 1. + (h - .5) * uMat.y * .9; float eye = step(max(col.r, col.g), .02) * step(.9, vC.a);
  #ifdef CROWN
  float fb = smoothstep(.85, .95, vC.a); col *= mix(1., .62 + .7 * h, fb);
  #endif
  float sh = shadow(vP, N, SHR * 1.2), nl = dot(n, uSun); vec3 c = col * (uSunC / PI * max(0., nl) * sh + sky(n) * .92 + fire(vP, n) + uSunC * .10 * PALE * sat(.4 - n.y) * exp(-max(0., vP.y) / 300.));
  #ifdef BUSH
  c += col * vec3(2., 2.3, .6) * uSunC / PI * max(0., -nl * .8 + .15) * sh * .4;
  #endif
  c += clear(normalize(reflect(-v, n) * vec3(1, .9, 1) + vec3(0, .15, 0)), 3.) * min(fres(dot(n, v)), mix(.09, 1., eye)) * mix(mix(.35, .10, uMat.w), 1., eye) + uSunC * ggx(n, v, uSun, mix(uMat.z, .08, eye)) * sh * mix(.6, .12, uMat.w * (1. - eye));
  gl_FragColor = vec4(haze(c, vP, v), 1);
}`;
export const dome = `${ISLE}
varying vec2 vQ; uniform mat4 uIP; uniform mat3 uIV; void main() { vec4 p = uIP * vec4(vQ, 1, 1); vec3 d = normalize(uIV * (p.xyz / p.w)); vec3 c = clear(normalize(vec3(d.x, max(d.y, .0015), d.z)), 0.); float s = dot(d, uSun); c += uSunC * (smoothstep(.99990, .99996, s) * 160. + pow(sat(s), 1600.) * 2.0 + pow(sat(s), 130.) * .13) * (1. - uMood.y); if (uMood.y > 0.) { vec3 st = vec3(0); for (int k = 0; k < 2; k++) { vec3 q = d * (k == 0 ? 150. : 320.), i = floor(q), f = fract(q) - .5; float h = hash(i.xy + i.z * 31.7 + float(k)); if (h > .978) { float b = fract(h * 7919.); st += mix(vec3(1., .82, .62), vec3(.72, .85, 1.), fract(h * 331.)) * smoothstep(k == 0 ? .19 : .28, .02, length(f)) * (b * b * b * 1.5 + .06) * (.8 + .2 * sin(uTime * 2. + h * 900.)); } } float mw = exp(-pow(dot(d, normalize(vec3(.62, .30, -.72))) * 3.4, 2.)); c += st * smoothstep(.0, .25, d.y) * uMood.y * (1. + mw) + vec3(.0035, .0048, .0085) * mw * (.4 + vn3(d * 7.)) * smoothstep(0., .4, d.y) * uMood.y; c += vec3(.75, .85, 1.) * smoothstep(.99985, .99991, s) * 2.6 * uMood.y; } gl_FragColor = vec4(c, 1); }`;

/* рельеф атолла, метры: x высота над морем, y открытость волне, z кораллы, w прибой */
export const landF2 = `precision highp float; varying vec2 vU; uniform vec4 uReg; uniform float uSea; uniform vec4 uRing; uniform vec3 uPass;
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p) { vec2 i = floor(p), f = p - i; f *= f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
float fb(vec2 p) { return (vn(p) * .5 + vn(p * 2.03 + 7.) * .25 + vn(p * 4.1 + 3.) * .125 + vn(p * 8.3 + 9.) * .0625) / .9375; }
void main() {
  vec2 q = (uReg.xy + vU * uReg.z) / 100.; float r0 = length(q), k0 = smoothstep(16., 70., r0); vec2 w = q + (vec2(fb(q * .022), fb(q * .022 + 31.)) - .5) * 26. * k0; vec2 c = w - uRing.xy; float s = length(vec2(max(abs(c.x) - uRing.z, 0.), c.y)) - uRing.w;
  float an = atan(c.y, c.x), wd = 12.5 + k0 * (9. * (vn(vec2(an * 2.2 + 4., 2.)) - .52) + 3. * (vn(vec2(an * 9., 5.)) - .5)), di = s + wd, dO = wd - s, pz = q.y - uPass.y - 3. * sin(q.x * .05), gp = q.x > uPass.x ? abs(pz) - 16. : 99.; float d = min(min(di, dO), gp);
  float cut = 99.; for (int i = 0; i < 3; i++) { vec2 g = vec2(i == 0 ? -38. : i == 1 ? 14. : -118., -1.); if (c.y < 0.) cut = min(cut, abs(c.x - g.x - 5. * sin(q.y * .1)) - 5. - 3. * float(i)); } d = min(d, mix(99., cut, step(cut, 40.)));
  float up = d < 9. ? .055 * d : .495 + .62 * (1. - exp(-(d - 9.) * .16)); up += k0 * (fb(q * .11) - .5) * .35 * smoothstep(2., 9., d);
  float lag = -max(.075 * -d, 0.); { float e = max(-d, 0.); lag = -(3.4 * (1. - exp(-e * .045 / 1.7)) + .55 * (1. - exp(-e * .10))); }
  float pr = smoothstep(.60, .74, fb(q * .055 + 3.)) * smoothstep(9., 20., -d); lag += pr * min(2.2, -lag * .72);
  float e = max(s - wd, 0.) , oc = -.55 * (1. - exp(-e * .16)) + .22 * smoothstep(18., 28., e) - .42 * max(0., e - 31. - 5. * (fb(q * .06) - .5)); oc = max(oc, -30.) + (fb(q * .16) - .5) * .35 * smoothstep(3., 12., e);
  float out_ = smoothstep(-2., 3., s), sea = mix(lag, oc, out_); float h = d > 0. ? up : mix(sea, max(sea, .055 * d), smoothstep(-7., 0., d));
  float pm = q.x > uPass.x ? smoothstep(17., 7., abs(pz)) : 0.; h = mix(h, min(h, -5.2 + 1.2 * fb(q * .1)), pm);
  vec2 iq = q - uRing.xy - vec2(-uRing.z + 4., 0.); float il = 8.5 - length(iq * vec2(.9, 1.05)) + 2.5 * (fb(q * .16) - .5); h = max(h, il > 0. ? .055 * il + .10 * smoothstep(0., 6., il) : il * .11);
  float flat_ = smoothstep(2., 10., e) * smoothstep(36., 30., e) * out_, cor = max(max(flat_ * smoothstep(.38, .62, fb(q * .09 + 11.)), pr), q.x > uPass.x - 8. ? smoothstep(24., 17., abs(pz)) * smoothstep(10., 15., abs(pz)) * .9 : 0.); cor = max(cor, smoothstep(26., 31., e) * out_ * smoothstep(60., 34., e));
  float br = smoothstep(22., 30., e) * smoothstep(42., 33., e) * out_ * (1. - smoothstep(26., 12., abs(pz)) * step(uPass.x, q.x)) * smoothstep(.25, .6, vn(q * .035 + 2.) + .25);
  float ex = mix(.10, mix(.22, 1., smoothstep(24., 60., e)), out_); ex = max(ex, pm * .42);
  gl_FragColor = vec4(h * 100. + uSea, ex, cor, br);
}`;
