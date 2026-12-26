import * as T from 'three';
import {start} from './film.js';
import {clamp, mix, ss} from './lib.js';
import {LONG, FIRST, where, place, PLAY, STOPS, chase} from './ride.js';
import {heaps} from './heaps.js';
import {sound} from './sound.js';
import {loader} from './loader.js';

const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], hash = () => location.hash.match(/^#t-([\d.]+)/);
const store = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); return v; } catch { return null; } };
const live = store('atoll-live'), calm = !live && matchMedia('(prefers-reduced-motion: reduce)').matches, canvas = $('#film'), track = $('#hero'), touch = matchMedia('(pointer: coarse)').matches;
history.scrollRestoration = 'manual';
/* на телефоне крутится body: адресная строка не прячется и не двигает сцену */
const page = root.classList.contains('inner') ? document.body : document.scrollingElement;

/* подписи: у каждой своя часть шкалы */
const caps = $$('[data-p]').map(el => { const [a, b] = el.dataset.p.split(',').map(Number); return {el, a, b, on: null, heap: $$('[data-heap]').filter(h => el.contains(h))}; });

/* без трёхмерной сцены: по кадру на каждую подпись */
const still = (why, at = 0) => {
  if (root.dataset.why) return; root.dataset.why = why; root.classList.add('still'); if (location.hash.includes('fps')) { $('#fps').hidden = false; $('#fps').textContent = 'без 3D: ' + why; } root.classList.remove('wet', 'dark', 'grab', 'held'); track.style.height = '';
  const shots = caps.map(({el}, i) => { const s = i ? document.createElement('div') : $('.shot'), n = i ? 's' + i : 'still'; el.inert = false; if (i) { s.className = 'shot'; s.append(el); track.append(s); } s.insertAdjacentHTML('afterbegin', `<picture aria-hidden="true"><source media="(max-aspect-ratio: 1/1)" srcset="${n}-ph.webp"><img ${i ? 'loading="lazy"' : ''} decoding="async" src="${n}-pc.webp" alt=""></picture>`); return s; });
  const tone = () => root.classList.toggle('dark', shots.some((s, i) => { const r = s.getBoundingClientRect(); return i > 6 && r.top < 36 && r.bottom > 36; })); addEventListener('scroll', tone, {passive: true, capture: true}); tone();
  if (why !== 'webgl2' && store('atoll-live', '1')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'alive'; b.textContent = 'Показать с анимацией'; b.onclick = () => { store('atoll-live', '1'); location.reload(); }; $('.say').append(b); store('atoll-live', ''); }
  if (at > 47) shots[caps.findLastIndex(c => c.a <= at)].scrollIntoView();
};
const noise = sound(), sndB = $('#snd'); sndB.onclick = () => { const v = noise.toggle(); sndB.setAttribute('aria-pressed', v); };

if (calm) still('calm'); else if (!document.createElement('canvas').getContext('webgl2')) still('webgl2');
else { const LEVEL = location.hash.match(/&q([1-5])/) || undefined; track.style.height = LONG * 100 + 'vh'; const ld = loader($('#load canvas')); start(canvas, {progress: ld.set, level: LEVEL && LEVEL[1] - 1}).then(film => run(film, ld)).catch(e => { console.error(e); still('error'); }); }

async function run(film, ld) {
  let t = 0, last = 0, at = 0, go = true, slow = 0, held = 0, easy = 0, top = film.levels - 1, next = -1, due = 0, from = 0, fixed = false, auto = false, flow = 0, away = false; const fps = $('#fps'), meter = {gap: [], s: 0, code: 0}, hp = heaps(film.pane), head = $('header .btn'), labels = $('#labels'), stage = $('.shot');
  const unit = () => (track.offsetHeight - stage.offsetHeight) / (LONG - 1), wanted = () => { const h = hash(); return h ? clamp(+h[1], 0, 100) : where(Math.max(0, page.scrollTop - track.offsetTop) / unit()); }, stand = p => page.scrollTo({top: track.offsetTop + place(p) * unit(), behavior: 'instant'});

  const h0 = hash(), [died = 0, back = 0] = (store('atoll-back') || '').split(' ').map(Number); if (h0) at = +h0[1]; else if (back > FIRST) { stand(back); at = back; store('atoll-back', `${died} 0`); } else if (page.scrollTop < innerHeight * .5) { stand(FIRST); auto = true; } else at = wanted();
  const skip = () => { if (auto && at < 19.4) at = 19.4; };
  addEventListener('wheel', skip, {passive: true}); addEventListener('touchmove', skip, {passive: true}); addEventListener('keydown', e => { if (['Escape', ' ', 'ArrowDown', 'PageDown', 'End', 'Enter'].includes(e.key)) skip(); }); addEventListener('click', e => { if (!e.target.closest('a, button')) skip(); });

  /* одно движение пальца или колеса ведёт не дальше соседней сцены */
  let gate = null, finger = false, moved = 0, spun = 0, came = 0; const yOf = p => track.offsetTop + place(p) * unit();
  const lock = src => { came = 0; if (h0 || !go) return; const end = yOf(100), up = STOPS.findLast(s => s < at - .6) ?? 10, down = STOPS.find(s => s > at + .6); gate = page.scrollTop > end + 40 ? {src, a: 100} : auto ? {src, a: 10, b: FIRST} : {src, a: up, b: down}; gate.lo = yOf(gate.a); gate.hi = gate.b ? yOf(gate.b) : 1e9; };
  const guard = () => { if (!gate || !go) return; const y = clamp(page.scrollTop, gate.lo, gate.hi); if (Math.abs(y - page.scrollTop) < 1.5) return; page.scrollTo({top: y, behavior: 'instant'}); if (gate.src === 'touch' && !finger && !page.style.overflowY) { page.style.overflowY = 'hidden'; setTimeout(() => { page.style.overflowY = ''; }, 90); } };
  const watch = now => { if (!gate) return; guard(); if (!finger && now - moved > 450) { gate = null; return; } if (gate.src === 'wheel' && (Math.abs(at - gate.a) < .2 || Math.abs(at - gate.b) < .2)) { came ||= now; if (now - came > 350) lock('wheel'); } };
  addEventListener('touchstart', () => { finger = true; moved = performance.now(); lock('touch'); }, {passive: true}); for (const n of ['touchend', 'touchcancel']) addEventListener(n, e => { finger = e.touches.length > 0; moved = performance.now(); }, {passive: true});
  addEventListener('wheel', e => { if (e.ctrlKey) return; const n = performance.now(); if (!gate || n - spun > 250) lock('wheel'); spun = moved = n; }, {passive: true}); addEventListener('keydown', () => { gate = null; }); addEventListener('scroll', () => { moved = performance.now(); guard(); }, {passive: true, capture: true});

  /* подписи к частям острова */
  const PTS = {pc: [['pet', -6.2, 4.3, -7.4, 5.9, -1], ['clock', -.2, 4.3, .5, 5.9, 1], ['weather', 6.2, 4.3, 7.0, 5.9, 1], ['music', .8, -4.3, 1.8, -5.9, 1]], ph: [['pet', -4.4, 7.4, -3.9, 8.7, 1], ['clock', 2.0, 7.4, 2.6, 8.7, 1], ['weather', 6.3, 2.0, 7.0, -8.8, -1], ['music', -4.2, -7.4, -3.6, -8.8, 1]]}, v3 = new T.Vector3(), svg = $('#labels svg'), tags = Object.fromEntries($$('#labels span').map(e => [e.dataset.k, e])), lines = Object.fromEntries($$('#labels path').map(e => [e.dataset.k, e]));
  const mark = p => { const on = p > 49.1 && p < 53.8; labels.classList.toggle('on', on); if (!on) return; const w = innerWidth, h = stage.clientHeight, at_ = (x, y) => { v3.set(x, y, 0).applyMatrix4(film.cap.C.uCap.value).project(film.cam); return [(v3.x + 1) / 2 * w, (1 - v3.y) / 2 * h]; }; svg.setAttribute('viewBox', `0 0 ${w} ${h}`); for (const [k, x, y, u, v, side] of PTS[w < h ? 'ph' : 'pc']) { const [X, Y] = at_(x, y), [A, B] = at_(u, v), r = tags[k].offsetWidth, l = side < 0 ? A - r - 20 : A + 20; lines[k].setAttribute('d', `M${X} ${Y}L${A} ${B}h${side * 14}`); tags[k].style.transform = `translate(${l}px,${B}px) translateY(-50%)`; } };

  /* капсулу можно взять, песок стереть */
  const ray = new T.Raycaster(), aim = e => { const r = canvas.getBoundingClientRect(); v3.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2, .5); const o = film.cam.position.clone(); v3.unproject(film.cam); ray.ray.origin.copy(o); ray.ray.direction.copy(v3.sub(o).normalize()); return ray.ray; }, free = () => film.cap.body.visible && at > 46.2; let held_ = null, prev = null;
  const wipe = (x, y) => { if (prev && at > 38.4 && at < 46.7 && film.pane.on) { film.pane.brush.push([prev[0], prev[1], x, y, touch ? 30 : 34]); if (film.pane.brush.length > 40) film.pane.brush.shift(); flow = 1; } prev = [x, y]; };
  stage.addEventListener('pointerdown', e => { if (e.target.closest('a, button')) return; prev = [e.clientX, e.clientY]; if (film.end?.tap(aim(e), at)) { navigator.vibrate?.(12); return; } if (!free()) return; const l = film.cap.hit(aim(e)); if (l) { film.cap.grab(l); held_ = e.pointerId; root.classList.add('held'); if (e.pointerType === 'mouse') e.preventDefault(); } });
  addEventListener('pointermove', e => { const m = e.pointerType === 'mouse'; if (m) { film.mouse.tx = e.clientX / innerWidth * 2 - 1; film.mouse.ty = e.clientY / innerHeight * 2 - 1; } if (held_ === e.pointerId) { const l = film.cap.hit(aim(e), true); if (l) film.cap.move(l); } else if (m) { wipe(e.clientX, e.clientY); if (free()) root.classList.toggle('grab', !!film.cap.hit(aim(e))); else root.classList.remove('grab'); } }, {passive: true});
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (held_ === e.pointerId) { held_ = null; film.cap.drop(t); root.classList.remove('held'); } });
  stage.addEventListener('touchmove', e => { if (held_ !== null) e.preventDefault(); else { const q = e.touches[0]; wipe(q.clientX, q.clientY); } }, {passive: false}); addEventListener('touchend', () => { prev = null; }, {passive: true});
  addEventListener('deviceorientation', e => { if (e.gamma != null && touch) { film.mouse.tx = clamp(e.gamma / 28, -1, 1); film.mouse.ty = clamp((e.beta - 45) / 40, -1, 1); film.tilt = film.mouse.tx; } }, {passive: true});
  for (const c of caps) for (const el of c.heap) for (const n of ['pointerenter', 'pointerdown', 'focus']) el.addEventListener(n, () => hp.drop(el)); head.addEventListener('pointerenter', () => hp.drop(head));

  /* линия прибоя превращается в знак */
  const sign = $('#mark'), [box, dot] = sign.children, seal = p => { const on = p > 98 && film.end; sign.classList.toggle('on', !!on); if (!on) return; const w = innerWidth, h = stage.clientHeight, r = film.end.ring(p, w, h), k = ss(98.6, 99.7, p), W = r.w * mix(1, .80, k), Hh = mix(r.h, W * 67 / 155, k), s = W * 14 / 155, set = (el, o) => { for (const q in o) el.setAttribute(q, o[q]); }; sign.setAttribute('viewBox', `0 0 ${w} ${h}`); set(box, {x: r.x - W / 2 + s / 2, y: r.y - Hh / 2 + s / 2, width: W - s, height: Hh - s, rx: (Hh - s) / 2, 'stroke-width': s * mix(.45, 1, k), fill: `rgba(6,17,28,${ss(99.2, 99.7, p)})`}); set(dot, {cx: mix(r.fx, r.x - W * 27 / 155, k), cy: r.y, r: W * 14 / 155 * mix(.25, 1, k)}); sign.style.opacity = ss(98.1, 99.0, p); canvas.style.opacity = 1 - .72 * ss(98.7, 99.8, p); };
  const dress = p => { const vis = []; for (const c of caps) { const on = p >= c.a && p < c.b; if (on !== c.on) { c.on = on; c.el.classList.toggle('on', on); c.el.inert = !on; } if (on && p > 45 && p < 84) vis.push(...c.heap); } if (p > 43 && p < 84) vis.push(head); hp.set(vis); mark(p); root.classList.toggle('dark', p > 85.9); root.classList.toggle('wet', p > 79 && p < 84); seal(p); };
  const beat = {hit: false};
  const step = (dt, dp) => { hp.tick(dt, ss(79, 81.5, at)); film.cap.step(dt); film.end?.tick(dt); film.frame(at, t, dp === undefined ? {} : {dp}); dress(at); const mv = at > 39 && at < 46.7 && film.pane.on ? .5 : 0; flow += (Math.max(mv, at > 37 && at < 38.6 ? 1 : 0) - flow) * Math.min(1, dt * 4); noise.tick(at, t, flow); const h = at > 30.12 && at < 33; if (h && !beat.hit && dp > 0) navigator.vibrate?.(28); beat.hit = h; };
  /* не чаще 120 кадров в секунду */
  const STEP = 1000 / 120;
  const loop = now => { if (!go) return; requestAnimationFrame(loop); if (now < due - 1.5) return; due = Math.max(due + STEP, now - STEP); const real = (now - last) / 1000, dt = Math.min(.1, real); last = now; if (document.hidden) return; watch(now); const off = track.getBoundingClientRect().bottom < 0; if (off !== away) { away = off; noise.rest(off); } if (off) { auto = false; at = wanted(); return; } t += dt; const a0 = at, c0 = performance.now(); if (next >= 0) { film.setLevel(next); next = -1; }
    if (auto) { at += PLAY(at) * dt; if (at >= 22) { auto = false; at = 22; } } else at = chase(at, wanted(), dt); const m = film.mouse; m.x += (m.tx - m.x) * (1 - Math.exp(-dt * 3)); m.y += (m.ty - m.y) * (1 - Math.exp(-dt * 3)); step(dt, at - a0);
    meter.gap.push(real); meter.s += real; meter.code += performance.now() - c0; if (meter.s > .8) measure(); };
  /* качество меняется по обычному кадру, разовый рывок не в счёт */
  const measure = () => { const g = meter.gap.sort((a, b) => a - b), n = g.length, f = 1 / g[n >> 1], gpu = film.gpu || 0, q = film.level, goal = Math.min(120, film.hz); if (location.hash.includes('fps')) { fps.hidden = false; fps.textContent = `${(n / meter.s).toFixed(0)} к/с, худший кадр ${(g[n - 1] * 1e3).toFixed(0)} мс, видеокарта ${gpu ? gpu.toFixed(1) + ' мс' : 'нет данных'}, код ${(meter.code / n).toFixed(1)} мс, экран ${film.hz.toFixed(0)} Гц, ${(film.tris / 1e6).toFixed(1)} млн треугольников, ${canvas.width}×${canvas.height}, качество ${q + 1} из ${film.levels}, p ${at.toFixed(1)}`; } meter.gap = []; meter.s = meter.code = 0; held++;
    slow = f < (q > 3 ? Math.max(47, goal * .78) : 47) && !(gpu && gpu < Math.min(8, 700 / goal) && f > 25) ? slow + 1 : 0; easy = !touch && gpu && q < top && gpu * film.cost(q + 1) / film.cost(q) < (q > 2 ? 450 / goal : 7.5) ? easy + 1 : 0; if (held < 3 || fixed) return;
    /* ровно 30 и до, и после: это предел браузера или экономия заряда, а не видеокарта */
    const capped = v => Math.abs(v - 30) < 1.2;
    if (slow >= 2 && q) { from ||= f; slow = held = 0; next = Math.max(0, q - (f < 28 ? 2 : 1)); top = next; } else if (slow >= 2 && capped(f) && capped(from)) { fixed = true; next = touch ? 2 : 3; } else if (slow >= 3 && f < 20 && !live && !location.hash.includes('fps')) { go = false; still('slow', at); } else if (easy >= 4) { easy = held = 0; next = q + 1; } };
  document.addEventListener('visibilitychange', () => { last = performance.now(); });
  let w0 = innerWidth, h1 = innerHeight; addEventListener('resize', () => { if (innerWidth !== w0 || Math.abs(innerHeight - h1) > 130) { w0 = innerWidth; h1 = innerHeight; film.size(w0, stage.clientHeight); hp.clear(); } });
  /* телефон забрал видеопамять: один раз перезапустить с того же места */
  const relive = () => { if (Date.now() - died < 6e4 || !store('atoll-back', `${Date.now()} ${at.toFixed(1)}`)) still('lost', at); else location.reload(); };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!go) return; go = false; document.hidden ? document.addEventListener('visibilitychange', relive, {once: true}) : relive(); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const el = $(a.getAttribute('href')); if (!el) return; e.preventDefault(); gate = null; el === track || el.contains(track) ? stand(FIRST) : el.scrollIntoView({behavior: 'smooth'}); }));

  const rest = film.later().catch(e => console.error(e)); if (h0) await rest; else if (!touch) { await Promise.race([rest, new Promise(r => setTimeout(r, 4000))]); await film.flush(); } window.__film = Object.assign(film, {stop: () => { go = false; }, step, dress, hp, caps}); Object.defineProperty(film, 'p', {get: () => at, set: v => { at = v; }}); film.frame(at, 0); dress(at);
  const show = () => { root.classList.add('ready'); if (!h0) document.getElementById(location.hash.slice(1))?.scrollIntoView(); setTimeout(() => ld.stop(), 700); if (!location.hash.includes('stop')) requestAnimationFrame(n => { last = n; loop(n); }); }, wait = () => ld.full || h0 ? show() : requestAnimationFrame(wait); ld.set(1); wait();
}
