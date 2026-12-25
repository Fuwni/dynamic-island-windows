/* острова на странице: каждый нарисован с точностью до пикселя экрана */
{
const A = AtollSite, {jobs, clamp, calm, ic, vis, watch} = A, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const FONT = '"Segoe UI Variable Text","Segoe UI",Inter,sans-serif';
let x, fresh = 1, dpr = 1;

/* ---------- рисунки, ширина каждого 600 ---------- */
const img = {}; for (const f of ['c1', 'c2', 'c3']) { const i = new Image(); i.onload = () => { fresh = 1; }; i.src = f + '.webp'; img[f + '.webp'] = i; }
const rr = (X, Y, w, h, r, c) => { x.beginPath(); x.roundRect(X, Y, w, h, r); x.fillStyle = c; x.fill(); };
const dot = (X, Y, r, c) => { x.beginPath(); x.arc(X, Y, r, 0, 7); x.fillStyle = c; x.fill(); };
const txt = (s, X, Y, z, w = 600, c = '#fff', a = 'left') => { x.font = `${w} ${z}px ${FONT}`; x.fillStyle = c; x.textAlign = a; x.textBaseline = 'middle'; x.fillText(s, X, Y); };
const cover = (f, X, Y, s, r) => { x.save(); x.beginPath(); x.roundRect(X, Y, s, s, r); x.clip(); if (img[f]?.complete) x.drawImage(img[f], X, Y, s, s); x.restore(); };
const icon = (n, X, Y, s, c = '#fff', w = 1.6) => { x.save(); x.translate(X - s / 2, Y - s / 2); x.scale(s / 24, s / 24); x.strokeStyle = x.fillStyle = c; x.lineCap = x.lineJoin = 'round'; for (const [f, p, k] of glyph(n)) { x.lineWidth = k || w; f ? x.fill(p) : x.stroke(p); } x.restore(); };
const glyphs = {}, glyph = n => glyphs[n] ||= (() => { const d = document.createElement('div'); d.innerHTML = ic(n); return [...d.firstChild.children].map(e => { const g = k => +e.getAttribute(k) || 0, p = new Path2D(e.getAttribute('d') || undefined); if (e.tagName === 'circle') p.arc(g('cx'), g('cy'), g('r'), 0, 7); if (e.tagName === 'rect') p.roundRect(g('x'), g('y'), g('width'), g('height'), g('rx')); return [e.classList.contains('fill'), p, g('stroke-width')]; }); })();
const bars = (X, Y, h, n, c, t, on) => { for (let i = 0; i < n; i++) { const q = h * (on ? clamp(.25 + .75 * Math.abs(Math.sin(t * (3.1 + i * .37) + i * 1.9)), .2, 1) : .22); rr(X + i * h * .24, Y - q / 2, h * .13, q, h * .065, c); } };
const ring = (X, Y, r, w, c, k) => { x.lineWidth = w; x.lineCap = 'round'; x.strokeStyle = 'rgba(255,255,255,.16)'; x.beginPath(); x.arc(X, Y, r, 0, 7); x.stroke(); x.strokeStyle = c; x.beginPath(); x.arc(X, Y, r, -1.571, -1.571 + 6.283 * k); x.stroke(); };
const pets = {}, pet = (k, X, Y, s, mood = 'Idle') => { const p = pets[k] ||= new Pets.Pet(k); p.hat = A.hats(); p.Mood = mood; x.save(); x.translate(X, Y); x.scale(s / 30, s / 30); p.draw(x); x.restore(); };
const body = (w, h, r) => { rr(0, 0, w, h, r, '#000'); const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(.06, 'rgba(255,140,80,0)'); g.addColorStop(.5, 'rgba(255,140,80,.75)'); g.addColorStop(.94, 'rgba(255,140,80,0)'); x.save(); x.beginPath(); x.roundRect(0, 0, w, h, r); x.clip(); x.strokeStyle = g; x.lineWidth = 2.2; x.beginPath(); x.roundRect(.6, -40, w - 1.2, h + 39.4, r); x.stroke(); x.restore(); };
const card = (X, Y, w, h, r) => { const g = x.createLinearGradient(0, Y, 0, Y + h); g.addColorStop(0, '#262626'); g.addColorStop(1, '#1b1b1b'); rr(X, Y, w, h, r, g); };
const now = () => A.state();
const SH = {
  music: {w: 600, h: 116, live: 1, draw(t) { const s = now(); body(600, 116, 58); pet(s.K.pet, 34, 22, 84, 'Music'); cover(s.TR.bg, 132, 26, 64, 16); txt(s.TR.t, 214, 46, 27); txt(s.TR.a, 214, 76, 19, 400, '#a5a5a5'); bars(498, 58, 52, 5, s.TR.c, t, 1); }},
  msg: {w: 600, h: 134, draw() { body(600, 134, 67); dot(76, 67, 42, '#2a9fd8'); txt('А', 76, 69, 38, 600, '#fff', 'center'); txt('Аня', 140, 46, 27); txt('Скинь ссылку на этот остров', 140, 84, 24, 400, '#b5b5b5'); }},
  timer: {w: 600, h: 116, live: 1, draw(t) { const s = now(), l = 15 - t % 15; body(462, 116, 58); ring(62, 58, 26, 6, '#ff9f0a', l / 15); txt(`0:${String(Math.ceil(l)).padStart(2, '0')}`, 231, 60, 38, 600, '#ff9f0a', 'center'); bars(366, 58, 46, 4, s.TR.c, t, 1); x.save(); x.translate(484, 0); rr(0, 0, 116, 116, 58, '#000'); cover(s.TR.bg, 26, 26, 64, 32); x.restore(); }},
  mic: {w: 600, h: 116, live: 1, draw(t) { const s = now(); body(600, 116, 58); pet(s.K.pet, 34, 22, 84); txt(s.clock, 300, 60, 38, 600, '#fff', 'center'); icon('mic', 500, 58, 44, '#ff9f0a', 1.8); x.globalAlpha = .55 + .45 * Math.sin(t * 3); dot(548, 58, 8, '#ff9f0a'); x.globalAlpha = 1; }},
  file: {w: 600, h: 236, draw() { body(600, 236, 38); [['share', 'Поделиться'], ['zip', 'Сжать в ZIP'], ['swap', 'Сделать PDF']].forEach(([i, n], k) => { const X = 18 + k * 190; card(X, 18, 184, 142, 28); icon(i, X + 92, 72, 44, '#fff', 1.4); txt(n, X + 92, 126, 18, 500, '#fff', 'center'); }); rr(30, 180, 26, 34, 4, '#fff'); rr(30, 196, 26, 11, 0, '#2f7ddb'); txt('отчёт.docx', 72, 198, 20, 500); txt('240 КБ', 572, 198, 17, 400, '#a5a5a5', 'right'); }},
  cmd: {w: 600, h: 190, live: 1, draw(t) { body(600, 190, 34); icon('find', 36, 36, 24, '#a5a5a5'); txt('таймер 25', 62, 37, 21, 400); if (t % 1.1 < .6) rr(62 + x.measureText('таймер 25').width + 3, 25, 2, 24, 0, '#fff'); rr(16, 64, 568, 52, 16, '#2b2b2b'); rr(26, 74, 32, 32, 9, '#4a4a4a'); icon('timer', 42, 90, 20); txt('Таймер на 25 мин', 74, 91, 18, 500); txt('запустить', 568, 91, 15, 400, '#a5a5a5', 'right'); rr(26, 132, 32, 32, 9, '#333'); icon('find', 42, 148, 18); txt('Искать "таймер 25" в интернете', 74, 149, 18, 400); txt('Google', 568, 149, 15, 400, '#a5a5a5', 'right'); }}
};

const all = $$('[data-isl]').map(el => { const cv = document.createElement('canvas'), S = SH[el.dataset.isl]; el.append(cv); el.style.aspectRatio = `600/${S.h}`; watch(el); return {el, cv, c: cv.getContext('2d'), S, at: -1}; });
const measure = () => { dpr = Math.min(devicePixelRatio || 1, 3); all.forEach(I => { const r = I.el.getBoundingClientRect(), W = Math.round(r.width * dpr), H = Math.round(W * I.S.h / 600); if (!W) return; I.w = W / dpr; if (I.cv.width !== W || I.cv.height !== H) { I.cv.width = W; I.cv.height = H; } I.cv.style.width = I.w + 'px'; I.cv.style.height = H / dpr + 'px'; I.at = -1; }); };
const paint = (I, t) => { x = I.c; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, I.cv.width, I.cv.height); const k = I.w / 600 * dpr; x.scale(k, k); I.S.draw(t); };
let T = 0; document.addEventListener('isle', () => { fresh = 1; }); new ResizeObserver(measure).observe($('#ev')); addEventListener('resize', measure); measure(); document.fonts?.ready.then(() => { fresh = 1; });
jobs.push(dt => { T += dt; for (const I of all) if (vis(I.el) && I.w && (I.at < 0 || fresh || I.S.live && T - I.at > .032)) { for (const q in pets) pets[q].tick(Math.min(.05, T - Math.max(0, I.at))); paint(I, T); I.at = T; } fresh = 0; });

/* первый экран: остров программы открывается сам, дальше решает посетитель */
{ let own = 0; for (const n of ['pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(n, () => { own = 1; }, {once: true, passive: true}); const free = () => scrollY < 40 && !own; setTimeout(() => free() && A.play(true), 1800); setTimeout(() => free() && A.message(), 5200); }

/* ---------- трёхмерная сцена ---------- */
{ let m = null; try { m = localStorage.getItem('atoll-3d'); } catch {} let ok = false; try { ok = (m === null ? !calm : m === '1') && !!document.createElement('canvas').getContext('webgl2', {failIfMajorPerformanceCaveat: m === null}); } catch {}
  if (ok) { root.classList.add('w3'); const go = () => { const s = document.createElement('script'); s.src = 'world3d.js'; s.onerror = () => root.classList.remove('w3'); document.head.append(s); }; document.readyState === 'complete' ? go() : addEventListener('load', go); } }
}
