import {start} from './film.js';

const root = document.documentElement, $ = s => document.querySelector(s), hash = () => location.hash.match(/^#t-([\d.]+)/), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), still = why => { root.classList.add('still'); root.dataset.why = why; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, canvas = $('#film');
if (calm) still('calm'); else if (!canvas.getContext || !document.createElement('canvas').getContext('webgl2')) still('webgl2');
else start(canvas).then(film => {
  let t = 0, last = 0, at = film.FROM, run = true, slow = 0, held = 0; const fps = $('#fps'), meter = {n: 0, s: 0}, track = $('#hero');
  const want = () => { const h = hash(); if (h) return clamp(+h[1], film.FROM, film.TO); const r = track.getBoundingClientRect(), k = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1); return film.FROM + 2.2 + k * (film.TO - film.FROM - 2.2); };
  const loop = now => { if (!run) return; requestAnimationFrame(loop); const real = (now - last) / 1000, dt = Math.min(.1, real); last = now; if (document.hidden || track.getBoundingClientRect().bottom < 0) return; t += dt; at += (want() - at) * (1 - Math.exp(-dt * 1.6)); const m = film.mouse; m.x += (m.tx - m.x) * (1 - Math.exp(-dt * 3)); m.y += (m.ty - m.y) * (1 - Math.exp(-dt * 3)); film.frame(at, t, false);
    meter.n++; meter.s += real; if (meter.s > .8) { const f = meter.n / meter.s; meter.n = meter.s = 0; if (location.hash.includes('fps')) { fps.hidden = false; fps.textContent = `${f.toFixed(0)} к/с, ${(film.tris / 1e6).toFixed(2)} млн треугольников, качество ${film.level + 1} из 3`; } held++; slow = f < 47 ? slow + 1 : 0; if (slow >= 3 && held > 3) { slow = held = 0; if (film.level) film.setLevel(film.level - 1); else if (f < 24) { run = false; still('slow'); } } } };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { film.mouse.tx = e.clientX / innerWidth * 2 - 1; film.mouse.ty = e.clientY / innerHeight * 2 - 1; } }, {passive: true});
  document.addEventListener('visibilitychange', () => { last = performance.now(); });
  let w0 = innerWidth, h0 = innerHeight; addEventListener('resize', () => { if (innerWidth !== w0 || Math.abs(innerHeight - h0) > 130) { w0 = innerWidth; h0 = innerHeight; film.size(w0, h0); } });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); run = false; still('lost'); });
  window.__film = Object.assign(film, {stop: () => { run = false; }}); film.frame(film.FROM, 0); root.classList.add('ready'); if (!location.hash.includes('stop')) requestAnimationFrame(n => { last = n; loop(n); });
}).catch(e => { console.error(e); still('error'); });
