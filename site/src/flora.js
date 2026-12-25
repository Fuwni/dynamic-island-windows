/* ---------- пальмы ---------- */
const WIND = {uT: U.uT, uGust: {value: new T.Vector4()}, uShake: {value: 0}, uSunV: {value: V3(0, 1, 0)}, uSunC: U.uSunC, uAmp: {value: 1}, uNear: {value: 1}};
const WIND_V = `
#ifdef USE_INSTANCING
float ph=instanceMatrix[3][0]*.31+instanceMatrix[3][2]*.17;
#else
float ph=0.;
#endif
float wt=aW.x,wl=aW.y,wp=aW.z+ph,wa=uAmp*(.7+.3*sin(uT*.37+ph));vec3 transformed=position;float hy=max(position.y,0.);
transformed.xz+=vec2(sin(uT*.9+ph),cos(uT*.7+ph*1.3))*hy*hy*.00022*wa;
transformed+=vec3(sin(uT*1.25+wp),sin(uT*1.7+wp*2.1)*.8,cos(uT*1.05+wp*1.4))*wt*wt*1.5*wa;
transformed+=vec3(.25,1.,.2)*sin(uT*7.+wp*9.+wt*22.)*wl*.30*wa;
transformed+=vec3(sin(wp*7.),1.,cos(wp*5.))*uShake*wt*2.2;
float gd=dot(position-uGust.xyz,position-uGust.xyz);transformed+=normalize(position-uGust.xyz+.001)*uGust.w*exp(-gd*.012)*wt;`;
const windy = (m, leaf) => { m.onBeforeCompile = s => {
  Object.assign(s.uniforms, WIND); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aW;uniform float uT,uShake,uAmp;uniform vec4 uGust;').replace('#include <begin_vertex>', WIND_V);
  if (leaf) s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSunV,uSunC;uniform float uNear;')
    .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat nd=length(vViewPosition);if(nd<uNear&&fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)>smoothstep(uNear*.45,uNear,nd))discard;').replace('#include <emissivemap_fragment>', 'float back=max(0.,-dot(normal,uSunV));totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.35,1.55,.42)*uSunC*back*.15;');
}; return m; };
const tri = () => ({p: [], n: [], c: [], w: []}), push = (o, v, n, c, w) => { o.p.push(v.x, v.y, v.z); o.n.push(n.x, n.y, n.z); o.c.push(c.r, c.g, c.b); o.w.push(...w); };
const geo = o => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(o.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(o.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(o.c, 3)); g.setAttribute('aW', new T.Float32BufferAttribute(o.w, 3)); return g; };
const YUP = V3(0, 1, 0);
/* вайя: стержень и узкие листочки в два ряда, у каждого своя длина, наклон и цвет */
const frond = (o, at, a, el, len, {n = 40, seg = 3, dry = 0, w = .5, l = 5.4, ph = rnd() * 6.28, sag = .62} = {}) => {
  const d = V3(Math.cos(a), 0, Math.sin(a)), pt = t => at.clone().addScaledVector(d, len * (Math.cos(el) * t - .10 * t * t)).add(V3(0, len * (Math.sin(el) * t - sag * t * t), 0)), sd = V3(-d.z, 0, d.x), g1 = lin(dry ? '#7a5a30' : '#27501a'), g2 = lin(dry ? '#a98550' : '#54802a'), tip = lin(dry ? '#8d6b3c' : '#a09a48'), rib = lin(dry ? '#8a6a3c' : '#7f8a3a'), c = new T.Color(), N = V3(), B = V3(), D = V3(), q = [];
  for (let i = 0; i < 14; i++) { const t = i / 14, u = (i + 1) / 14, A = pt(t), E = pt(u), k = .30 * (1 - t * .8) * w * 2, k2 = .30 * (1 - u * .8) * w * 2, P = [A.clone().addScaledVector(sd, -k), A.clone().addScaledVector(sd, k), E.clone().addScaledVector(sd, k2), E.clone().addScaledVector(sd, -k2)]; for (const j of [0, 1, 2, 0, 2, 3]) push(o, P[j], YUP, rib, [j < 2 ? t : u, 0, ph]); }
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
    const t = .10 + (i + .5 * (s > 0) + rnd() * .3) / n * .9, b = pt(t), tg = pt(t + .01).sub(b).normalize(), L = l * (len / 24) * (.35 + .65 * Math.sin(Math.PI * Math.min(1, t * .82 + .16))) * (.88 + rnd() * .24), dr = .30 + rnd() * .16 + (dry ? .5 : 0); if (rnd() < (dry ? .3 : .02)) continue;
    D.copy(sd).multiplyScalar(s * (.80 - t * .28)).addScaledVector(tg, .55 + t * .5).add(V3(0, .30 - dr * .2, 0)).normalize(); B.crossVectors(D, YUP).normalize(); N.crossVectors(B, D).normalize(); if (N.y < 0) N.negate(); const lw = w * .5 * (.8 + rnd() * .4), tint = rnd(), at2 = (k, e) => b.clone().addScaledVector(D, L * k).add(V3(0, -L * dr * k * k, 0)).addScaledVector(B, e * lw * (k < .12 ? .55 : 1 - ((k - .12) / .88) ** 1.7)); q.length = 0;
    for (let k = 0; k < seg; k++) { const k0 = k / seg, k1 = (k + 1) / seg, P = [[at2(k0, -1), k0], [at2(k0, 1), k0], [at2(k1, 1), k1], [at2(k1, -1), k1]]; for (const j of k === seg - 1 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { c.copy(g1).lerp(g2, clamp(tint * .55 + t * .3 + P[j][1] * .12, 0, 1)).lerp(tip, P[j][1] ** 5 * .6 * (tint > .4)); N.y -= P[j][1] * .02; push(o, P[j][0], N, c, [t, P[j][1], ph + t * .8]); } }
  }
};
/* ствол с кольцами от старых листьев */
const trunk = (o, curve, r0, r1, rings, rad) => { const P = curve.getSpacedPoints(rings), a = lin('#8f7d66'), b = lin('#4f4335'), c = new T.Color(), at = (i, j) => { const t = i / rings, g = j / rad * 6.2832, bump = i % 2 ? 1.05 : .97, r = mix(r0, r1, t ** .7) * bump * (1 + .55 * Math.exp(-t * 26)); return [V3(P[i].x + Math.cos(g) * r, P[i].y, P[i].z + Math.sin(g) * r), V3(Math.cos(g), i % 2 ? .35 : -.35, Math.sin(g)), i]; }; for (let i = 0; i < rings; i++) for (let j = 0; j < rad; j++) { const Q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]; for (const k of [0, 1, 2, 0, 2, 3]) { const v = vn(Q[k][2] * .9 + 7, (k > 1 ? j + 1 : j) % rad * 1.7); c.copy(b).lerp(a, clamp((Q[k][2] % 2 ? .75 : .15) + v * .5 - .2, 0, 1)); push(o, Q[k][0], Q[k][1], c, [0, 0, 0]); } } };
const palmGeo = ({n, seg, fr, rad, rings, w = .5, bend = [0, 0], dead = [.7, 2.9, 5.1]}) => { const o = tri(), H = 46, c = new T.CatmullRomCurve3([V3(bend[0], -2, bend[1]), V3(bend[0] * .86, 8, bend[1] * .86), V3(bend[0] * .45, 24, bend[1] * .45), V3(0, H, 0)]); trunk(o, c, 1.5, .95, rings, rad); const top = V3(0, H, 0); for (let i = 0; i < fr; i++) { const k = i / fr; frond(o, top.clone().add(V3(0, .5 - k, 0)), i * 2.39996, mix(1.15, -.12, k ** .8) + (rnd() - .5) * .14, 24 * (.82 + rnd() * .26), {n, seg, w}); } for (const a of dead) frond(o, top.clone().add(V3(0, -.8, 0)), a, -.75, 17, {n: n * .7 | 0, seg, dry: 1, w}); return geo(o); };
const fernGeo = (n, seg) => { const o = tri(); for (let i = 0; i < 10; i++) frond(o, V3(), i * .63 + rnd() * .3, .75 + rnd() * .45, 9 + rnd() * 5, {n, seg, w: .7, l: 8, sag: .7}); return geo(o); };
const leafMat = windy(new T.MeshStandardMaterial({vertexColors: true, roughness: .62, side: T.DoubleSide}), 1), depthMat = windy(new T.MeshDepthMaterial({depthPacking: T.RGBADepthPacking, side: T.DoubleSide}));
const grove = (g, list, to, cast) => { const o = new T.InstancedMesh(g, leafMat, list.length), q = new T.Object3D(); list.forEach(([x, y, z, s, r], i) => { q.position.set(x, y, z); q.rotation.set((rnd() - .5) * .16, r, (rnd() - .5) * .16); q.scale.setScalar(s); q.updateMatrix(); o.setMatrixAt(i, q.matrix); o.setColorAt(i, new T.Color().setScalar(.82 + rnd() * .36)); }); o.castShadow = cast; o.customDepthMaterial = depthMat; o.frustumCulled = false; to.add(o); return o; };
/* путь пролёта: рядом с ним стволы не растут */
const FLY = [[0, 33, 98], [4, 15, 58], [-5, 3.4, 22], [1, 2.6, -14], [2, 5.4, -38], [-2.5, 7.0, -50]].map(p => V3(...p)), flyC = new T.CatmullRomCurve3(FLY), GATE = V3(-3.4, 0, -56);
{
  const k = .125, pl = [], fe = [], near = flyC.getSpacedPoints(60), n = touch ? 84 : 165;
  for (let i = 0; i < 40000 && (pl.length < n || fe.length < n * 1.6); i++) { const a = rnd() * 6.283, r = 44 + rnd() * 30, x = Math.cos(a) * r, z = Math.sin(a) * r, h = height(x, z); if (h < 1.25) continue; const free = near.every(p => Math.hypot(p.x - x, p.z - z) > 2.4); if (free && pl.length < n && rnd() < .5 && pl.every(p => Math.hypot(p[0] - x, p[2] - z) > 1.5)) pl.push([x, h, z, k * (.72 + rnd() * .5), rnd() * 6.28]); else if (h > 1.4 && fe.length < n * 1.6) fe.push([x, h - .05, z, k * (.45 + rnd() * .6), rnd() * 6.28]); }
  const low = {n: touch ? 13 : 17, seg: 1, fr: touch ? 13 : 16, rad: 7, rings: 12, w: 1.15}, half = pl.length >> 1; grove(palmGeo({...low, bend: [-7, 2]}), pl.slice(0, half), scene, 1); grove(palmGeo({...low, bend: [4, 6]}), pl.slice(half), scene, 1); grove(fernGeo(touch ? 7 : 10, 1), fe, scene, 1);
  grove(palmGeo({n: 30, seg: 2, fr: 18, rad: 12, rings: 40, w: .7, bend: [5, -4]}), [[GATE.x, height(GATE.x, GATE.z), GATE.z, k, .4]], scene, 1);
  /* камни и плавник */
  const rk = new T.IcosahedronGeometry(1, 3), p = rk.attributes.position; for (let i = 0; i < p.count; i++) { const v = V3().fromBufferAttribute(p, i), q = .7 + .6 * vn(v.x * 1.6 + 30, v.y * 1.6 + v.z * 2.3 + 30); p.setXYZ(i, v.x * q * 1.25, v.y * q * .8, v.z * q); } rk.computeVertexNormals(); const rl = []; for (let i = 0; i < 9000 && rl.length < 70; i++) { const a = rnd() * 6.283, r = 46 + rnd() * 26, x = Math.cos(a) * r, z = Math.sin(a) * r, h = height(x, z); if (h > -.7 && h < 1.1 && near.every(q => Math.hypot(q.x - x, q.z - z) > 1.6)) rl.push([x, h, z, .18 + rnd() ** 3 * 1.1]); }
  const o = new T.InstancedMesh(rk, new T.MeshStandardMaterial({color: '#7d756a', roughness: .9}), rl.length), q = new T.Object3D(); rl.forEach(([x, h, z, s], i) => { q.position.set(x, h, z); q.rotation.set(rnd(), rnd() * 6, rnd()); q.scale.setScalar(s); q.updateMatrix(); o.setMatrixAt(i, q.matrix); }); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; scene.add(o);
}
