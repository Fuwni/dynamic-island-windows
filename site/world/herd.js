/* персонажи ходят по песку и оставляют следы, вкладки с примерами */
{
const A = window.AtollSite; A.sand = {dot: (x, y, r, k) => Beach.dot(x, y, r, k), line: Beach.line};
const {jobs, clamp, calm, vis, watch, Spring} = A, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, touch = matchMedia('(pointer:coarse)').matches;
/* персонажи ходят по песку */
const cv = $('#herd'), x = cv.getContext('2d'); let W = 0, H = 0, D = 1, Z = 60, top = 0, left = 0, over = null, drag = null, T = 0, acc = 0; const rnd = Math.random;
const herd = Pets.ALL.filter(q => !/santa|reindeer|elf/.test(q[0])).map(([k, n], i) => ({k, n, p: new Pets.Pet(k), x: 0, y: 0, tx: 0, ty: 0, wait: rnd() * 4, step: 0, side: 1, z: 0, vz: 0, s: new Spring(1, 200, 12, .002), f: rnd() * 9}));
const place = () => { const r = cv.getBoundingClientRect(), w0 = W; W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, 2.5); top = r.top + scrollY; left = r.left; Z = clamp(W * .043, 44, 84); cv.width = W * D; cv.height = H * D; if (w0 !== W) herd.forEach((h, i) => { const c = Math.ceil(Math.sqrt(herd.length * W / H)), rows = Math.ceil(herd.length / c); h.x = h.tx = (i % c + .5 + (rnd() - .5) * .5) / c * W; h.y = h.ty = ((i / c | 0) + .5 + (rnd() - .5) * .5) / rows * (H - Z) + Z * .5; }); };
new ResizeObserver(place).observe(cv); new ResizeObserver(() => { top = cv.getBoundingClientRect().top + scrollY; }).observe($('main')); watch(cv);
const at = (cx, cy) => { let b = null, m = Z * .62; for (const h of herd) { const d = Math.hypot(cx - h.x, (cy - h.y) * 1.15); if (d < m) { m = d; b = h; } } return b; }, tag = $('#who');
cv.addEventListener('pointermove', e => { const px = e.clientX - left, py = e.clientY + scrollY - top; if (drag) { drag.h.x = clamp(px, Z / 2, W - Z / 2); drag.h.y = clamp(py + Z * .3, Z / 2, H - Z * .3); drag.m += Math.abs(e.movementX) + Math.abs(e.movementY); return; } over = {x: px, y: py}; const h = touch ? null : at(px, py); cv.style.cursor = h ? 'grab' : ''; tag.classList.toggle('on', !!h); if (h) { tag.textContent = h.n; tag.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`; } });
cv.addEventListener('pointerleave', () => { over = null; tag.classList.remove('on'); });
cv.addEventListener('pointerdown', e => { const h = at(e.clientX - left, e.clientY + scrollY - top); if (!h || e.button) return; drag = {h, m: 0}; if (!touch) cv.setPointerCapture(e.pointerId); tag.classList.remove('on'); });
const drop = e => { if (!drag) return; const {h, m} = drag; drag = null; h.tx = h.x; h.ty = h.y; h.wait = 2; h.vz = 0; h.fall = 1; if (e.type === 'pointerup' && m < 8) { h.p.emote(); A.setPet(h.k); h.vz = 190; } }; cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop);
jobs.push(dt => {
  if (!vis(cv) || !W) return; T += dt; acc += dt; if (acc < 1 / 40) return; const d = Math.min(acc, .06); acc = 0; const m = A.mood(), slow = m === 'Sleep' || calm, sel = A.state().K.pet;
  for (const h of herd) {
    const hold = drag?.h === h && drag.m > 6; h.s.go(hold ? 1.25 : 1); h.s.step(d);
    if (hold) { h.z += (Z * .55 - h.z) * Math.min(1, d * 14); h.vz = 0; } else if (h.z > 0 || h.vz) { h.vz -= 900 * d; h.z += h.vz * d; if (h.z <= 0) { if (h.fall) A.sand.dot(left + h.x, top + h.y + Z * .30, Z * .30, 1.1); h.fall = 0; h.vz = h.vz < -160 ? -h.vz * .3 : 0; h.z = 0; } }
    else if ((h.wait -= d) < 0 && !slow) {
      const dx = h.tx - h.x, dy = h.ty - h.y, l = Math.hypot(dx, dy); if (l < 4) { h.wait = (m === 'Music' ? .3 : 1.2) + rnd() * 5; h.tx = clamp(h.x + (rnd() - .5) * W * .4, Z * .6, W - Z * .6); h.ty = clamp(h.y + (rnd() - .5) * H * .6, Z * .5, H - Z * .5); }
      else { const v = Z * .85; h.x += dx / l * v * d; h.y += dy / l * v * d; h.step += v * d; if (h.step > Z * .17) { h.step = 0; h.side = -h.side; A.sand.dot(left + h.x - dy / l * h.side * Z * .12, top + h.y + Z * .33 + dx / l * h.side * Z * .07, Z * .058, .75); } h.go = 1; }
    }
    for (const o of herd) if (o !== h && !hold) { const ex = h.x - o.x, ey = (h.y - o.y) * 1.3, e = Math.hypot(ex, ey) + .01; if (e < Z * .86) { h.x += ex / e * (Z * .86 - e) * .08; h.y += ey / e * (Z * .86 - e) * .06; } }
    h.x = clamp(h.x, Z * .5, W - Z * .5); h.y = clamp(h.y, Z * .4, H - Z * .4); const p = h.p, l = over || {x: h.tx, y: h.ty}; p.hat = A.hats(); p.Mood = m; p.beat = m === 'Music' ? Math.abs(Math.sin(T * 5.6 + h.f)) ** 5 : 0; p.lookX = clamp((l.x - h.x) / 160, -1, 1); p.lookY = clamp((l.y - h.y) / 160, -1, 1); p.tick(d);
  }
  x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); for (const h of [...herd].sort((a, b) => a.y + (drag?.h === a) * 1e4 - b.y - (drag?.h === b) * 1e4)) {
    const w = Z * h.s.x, q = w / 30, walk = h.go ? Math.abs(Math.sin(T * 11 + h.f)) * Z * .07 : m === 'Music' ? Math.abs(Math.sin(T * 5.6 + h.f)) * Z * .08 : 0; h.go = 0; const sh = 1 - Math.min(.6, h.z / Z); x.fillStyle = `rgba(64,36,12,${.34 * sh})`; x.beginPath(); x.ellipse(h.x + h.z * .3, h.y + Z * .35 + h.z * .1, Z * .36 * (1 + h.z / Z * .3), Z * .11, 0, 0, 7); x.fill(); if (sel === h.k) { x.strokeStyle = '#2b1c0e'; x.lineWidth = 2; x.beginPath(); x.ellipse(h.x, h.y + Z * .35, Z * .50, Z * .17, 0, 0, 7); x.stroke(); }
    x.save(); x.translate(h.x - w / 2, h.y - 11 * q - h.z - walk); x.scale(q, q); h.p.draw(x); x.restore(); }
});

/* вкладки с примерами */
const tabs = $$('#tabs button'), open = (id, say) => { tabs.forEach(b => { const o = b.dataset.p === id; b.setAttribute('aria-selected', o); b.tabIndex = o ? 0 : -1; $('#' + b.dataset.p).hidden = !o; if (o && say) b.scrollIntoView({block: 'nearest', inline: 'center'}); }); dispatchEvent(new Event('resize')); };
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) open(b.dataset.p, 1); }); $('#tabs').addEventListener('keydown', e => { const i = tabs.indexOf(document.activeElement), d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (i < 0 || !d) return; const b = tabs[(i + d + tabs.length) % tabs.length]; open(b.dataset.p); b.focus(); });
A.reveal = id => { const p = document.getElementById(id)?.closest('.pane'); if (p?.hidden) open(p.id); }; if (location.hash) A.reveal(location.hash.slice(1)); open(tabs.find(b => b.getAttribute('aria-selected') === 'true').dataset.p);
}
