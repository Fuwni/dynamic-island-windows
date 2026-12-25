{
const {Spring, jobs, vis, watch, mount, calm, mouse, clamp} = AtollSite, $ = s => document.querySelector(s);
const stage = $('#stage'), over = $('#over'), cv = $('#gl');
const K = {depth: 34, lens: .62, rain: .35, frost: 0}; let big = false, moved = false, dirty = true, W = 0, H = 0, D = 1, tex = null, tw = 1, th = 1;
const s = {x: new Spring(0, 1500, 72), y: new Spring(0, 1500, 72), w: new Spring(300), h: new Spring(68, 300, 22), r: new Spring(34, 322, 36), sx: new Spring(0, 420, 12, .002), sy: new Spring(0, 420, 12, .002)};
const gl = cv.getContext('webgl', {antialias: false, alpha: false});
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;
uniform vec2 R,T,C,B,M,V;uniform float r,dep,lens,rain,frost,D;uniform sampler2D t,q;
vec3 wall(vec2 p){float k=max(R.x/T.x,R.y/T.y);vec2 u=vec2((p.x-R.x*.5)/(T.x*k)+.5,p.y/(T.y*k));vec4 k2=texture2D(q,clamp(p/R,.001,.999));return texture2D(t,clamp(u,.002,.998)).rgb*(1.-k2.a)+k2.rgb;}
float sd(vec2 p){vec2 q=abs(p-C)-B+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float d=sd(p);vec3 c=wall(p);
  float sh=smoothstep(60.*D,0.,sd(p-vec2(0.,16.*D)));c*=1.-.42*sh*sh*step(0.,d);
  if(d<1.5){
    vec2 e=vec2(1.,0.);vec2 n=vec2(sd(p+e.xy)-sd(p-e.xy),sd(p+e.yx)-sd(p-e.yx));n/=max(length(n),.001);
    float a=clamp(1.+d/dep,0.,1.),b=a*a*a*lens*dep*2.4,sp=min(length(V)*.0016,1.),ch=(rain*.22+sp*.5)*a;
    vec2 o=-n*b-V*.004*a*D;vec3 g;
    if(frost<.5){g=vec3(wall(p+o*(1.-ch)).r,wall(p+o).g,wall(p+o*(1.+ch)).b);}
    else{g=vec3(0.);for(int i=0;i<20;i++){float f=float(i),q=f*2.39996;vec2 z=vec2(cos(q),sin(q))*sqrt((f+.5)/20.)*frost;g+=vec3(wall(p+o*(1.-ch)+z).r,wall(p+o+z).g,wall(p+o*(1.+ch)+z).b);}g/=20.;}
    g=mix(g*.86,vec3(.02,.06,.1),.16+.1*clamp(frost/(26.*D),0.,1.));g+=a*a*.07;
    float an=atan(n.y,n.x)*2.+(p.x+p.y)/(170.*D);vec3 rb=.5+.5*cos(an+vec3(0.,2.1,4.2));g+=rb*pow(a,5.)*(rain*.3+sp*.75);
    vec2 m=normalize(M-p+.001);float near=exp(-length(M-p)/(330.*D)),li=smoothstep(2.6*D,0.,-d);
    g+=li*(.16+.42*max(dot(n,normalize(vec2(-.5,-1.))),0.)+1.1*near*pow(max(dot(n,m),0.),2.));
    g+=pow(a,3.)*near*max(dot(n,m),0.)*.3;
    c=mix(g,c,smoothstep(-.75,.75,d));
  }
  gl_FragColor=vec4(c,1.);
}`;
let U = null;
try {
  if (!gl) throw 0;
  const pr = gl.createProgram(); for (const [k, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(k); gl.shaderSource(h, src); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(h); gl.attachShader(pr, h); }
  gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  U = {}; for (const k of ['R', 'T', 'C', 'B', 'M', 'V', 'r', 'dep', 'lens', 'rain', 'frost', 'D', 't', 'q']) U[k] = gl.getUniformLocation(pr, k);
} catch { U = null; }
const plain = () => { U = null; stage.classList.remove('gl'); stage.classList.add('nogl'); cv.style.display = 'none'; dirty = true; };
if (!U) plain();
const box2 = $('#glass-t'), tc = document.createElement('canvas'); let words = null;
const title = () => {
  if (!U || !W) return; const x = tc.getContext('2d'), o = stage.getBoundingClientRect(); tc.width = cv.width; tc.height = cv.height; x.scale(D, D);
  if (stage.dataset.w !== 'waves') { const g = x.createLinearGradient(0, 0, 0, H * .62); g.addColorStop(0, 'rgba(4,16,40,.66)'); g.addColorStop(.5, 'rgba(4,16,40,.5)'); g.addColorStop(1, 'rgba(4,16,40,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  const r = document.createRange(); for (const e of box2.children) { const s = getComputedStyle(e), n = e.firstChild; x.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; x.fillStyle = s.color; const up = x.measureText('Ж').fontBoundingBoxAscent; [...n.data].forEach((c, i) => { r.setStart(n, i); r.setEnd(n, i + 1); const b = r.getBoundingClientRect(); if (c !== ' ' && b.width) x.fillText(c, b.x - o.x, b.y - o.y + up); }); }
  gl.activeTexture(gl.TEXTURE1); if (!words) words = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, words); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tc); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.uniform1i(U.q, 1); gl.activeTexture(gl.TEXTURE0); dirty = true;
};
document.fonts?.ready.then(title);
const wall = n => {
  stage.dataset.w = n; stage.style.backgroundImage = `${n === 'waves' ? '' : 'linear-gradient(rgba(4,16,40,.66),rgba(4,16,40,.5) 31%,transparent 62%),'}url(${n}.webp)`; if (!U) return; title();
  const i = new Image(); i.onload = () => { try { if (!tex) tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); tw = i.naturalWidth; th = i.naturalHeight; dirty = true; } catch { plain(); } }; i.src = `${n}.webp`;
};
const box = () => [Math.min(big ? 560 : 300, W - 40), big ? Math.min(250, H - 90) : 68, big ? 58 : 34];
const size = () => { const [w, h, r] = box(); s.w.go(w); s.h.go(h, big ? .05 : 0); s.r.go(r); };
const keep = () => { s.x.go(clamp(s.x.to, s.w.to / 2 + 6, W - s.w.to / 2 - 6)); s.y.go(clamp(s.y.to, s.h.to / 2 + 6, H - s.h.to / 2 - 6)); };
new ResizeObserver(() => {
  const fx = moved ? s.x.to / W : .5, fy = s.y.to / H, first = !W; W = stage.clientWidth; H = stage.clientHeight; D = Math.min(1.5, devicePixelRatio || 1); D = Math.min(D, Math.sqrt(3.2e6 / (W * H))); cv.width = W * D; cv.height = H * D; title();
  const [w, h, r] = box(); if (first) { s.w.x = s.w.to = w; s.h.x = s.h.to = h; s.r.x = s.r.to = r; } size(); s.x.x = s.x.to = fx * W; s.y.x = s.y.to = moved ? fy * H : H * (W < 720 ? .5 : .58); keep(); dirty = true;
}).observe(stage);
const live = calm ? 0 : 1;
const draw = () => {
  const q = Math.hypot(s.x.v, s.y.v), st = clamp(q / 5200, 0, .22) * live, ux = q ? Math.abs(s.x.v) / q : 0, uy = q ? Math.abs(s.y.v) / q : 0;
  const w = Math.max(20, s.w.x * (1 + st * (ux - uy) + s.sx.x)), h = Math.max(20, s.h.x * (1 + st * (uy - ux) + s.sy.x)), x = s.x.x, y = s.y.x, r = Math.min(s.r.x, h / 2, w / 2);
  over.style.width = w + 'px'; over.style.height = h + 'px'; over.style.borderRadius = r + 'px'; over.style.transform = `translate3d(${x - w / 2}px,${y - h / 2}px,0)`;
  if (!U || !tex) return; const b = stage.getBoundingClientRect(); gl.viewport(0, 0, cv.width, cv.height);
  gl.uniform2f(U.R, cv.width, cv.height); gl.uniform2f(U.T, tw, th); gl.uniform2f(U.C, x * D, y * D); gl.uniform2f(U.B, w / 2 * D, h / 2 * D); gl.uniform2f(U.M, (mouse.x - b.x) * D, (mouse.y - b.y) * D); gl.uniform2f(U.V, s.x.v * live, s.y.v * live);
  gl.uniform1f(U.r, r * D); gl.uniform1f(U.dep, Math.min(K.depth, h / 2) * D); gl.uniform1f(U.lens, K.lens); gl.uniform1f(U.rain, K.rain); gl.uniform1f(U.frost, K.frost * 26 * D); gl.uniform1f(U.D, D); gl.drawArrays(gl.TRIANGLES, 0, 3); cv.classList.add('on'); stage.classList.add('gl');
};
let mx = 0, my = 0, top = 0;
watch(stage); mount(over);
jobs.push(dt => {
  if (!vis(stage) || !W) return; const b = stage.getBoundingClientRect().top;
  const L = Object.values(s), go = L.some(q => !q.still), glint = Math.hypot(mouse.x - mx, mouse.y - my - b + top) > 1 && mouse.y > b - 200 && mouse.y < b + H + 200;
  if (go || dirty || glint) { L.forEach(q => q.step(dt)); draw(); dirty = false; mx = mouse.x; my = mouse.y; top = b; }
});
let g = null;
over.addEventListener('pointerdown', e => { g = {x: e.clientX - s.x.x, y: e.clientY - s.y.x, a: e.clientX, b: e.clientY, m: false}; over.setPointerCapture(e.pointerId); });
over.addEventListener('pointermove', e => { if (!g) return; if (!g.m && Math.hypot(e.clientX - g.a, e.clientY - g.b) < 5) return; g.m = moved = true; s.x.k = s.y.k = 1500; s.x.c = s.y.c = 72; s.x.go(e.clientX - g.x); s.y.go(e.clientY - g.y); keep(); if (!live) { s.x.x = s.x.to; s.y.x = s.y.to; s.x.v = s.y.v = 0; } });
const toggle = () => { big = !big; over.classList.toggle('big', big); size(); keep(); if (live) { s.sx.v += big ? .9 : -1; s.sy.v += big ? -.9 : 1; } };
const end = () => { if (!g) return; const m = g.m; g = null; if (!m) { toggle(); return; } if (!live) return; s.x.k = s.y.k = 170; s.x.c = s.y.c = 13; s.x.go(s.x.to + clamp(s.x.v * .11, -220, 220)); s.y.go(s.y.to + clamp(s.y.v * .11, -140, 140)); keep(); { s.sx.v -= clamp(Math.abs(s.x.v) / 900, 0, 1.2); s.sy.v += clamp(Math.abs(s.x.v) / 900, 0, 1.2); } };
over.addEventListener('pointerup', end); over.addEventListener('pointercancel', () => g = null);
over.addEventListener('keydown', e => { const d = {ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -50], ArrowDown: [0, 50]}[e.key]; if (d) { e.preventDefault(); moved = true; s.x.k = s.y.k = 170; s.x.c = s.y.c = 15; s.x.go(s.x.to + d[0]); s.y.go(s.y.to + d[1]); keep(); } if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
for (const [id, k, m] of [['depth', 'depth', 1], ['lens', 'lens', 100], ['rain', 'rain', 100], ['frost', 'frost', 100]]) { const e = $('#k-' + id), f = () => { K[k] = e.value / m; e.style.setProperty('--v', (e.value - e.min) / (e.max - e.min) * 100 + '%'); dirty = true; }; e.addEventListener('input', f); f(); }
$('#walls').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; for (const x of $('#walls').children) x.setAttribute('aria-pressed', x === b); wall(b.dataset.w); });
wall('waves');
}
