{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement, beach = $('.beach'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;

/* шапка над песком */
const top = () => { const y = beach.getClientRects()[0]?.top ?? 1e5, n = beach.classList.contains('night') ? -.2 * innerHeight : 40; root.classList.toggle('sand', y < n); root.classList.toggle('dusk', y < 40); }; addEventListener('scroll', top, {passive: true, capture: true}); addEventListener('resize', top); top();

/* след на песке: борозда с освещённым краем, через полминуты её заносит */
const cv = $('#trace'), x = cv.getContext('2d'), LIFE = 26, L = []; let W = 0, H = 0, D = 1, busy = 0, pt = null;
const size = () => { D = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; wake(); };
const wake = () => { if (!busy) busy = requestAnimationFrame(draw); };
const now = () => performance.now() / 1000;
const line = (a, b, c, d, r = 6, k = .5) => { const y0 = beach.getBoundingClientRect().top + scrollY, l = L.at(-1); if (l && l.P.length < 240 && Math.hypot(l.P.at(-1)[0] - a, l.P.at(-1)[1] - b + y0) < 1.5 && Math.abs(l.r - r) < .5) { l.P.push([c, d - y0]); l.t = now(); } else L.push({P: [[a, b - y0], [c, d - y0]], r, k, t: now()}); if (L.length > 160) L.shift(); wake(); };
const dot = (a, b, r = 6, k = .6) => { const y0 = beach.getBoundingClientRect().top + scrollY; L.push({P: [[a, b - y0], [a + .1, b - y0]], r, k, t: now()}); if (L.length > 160) L.shift(); wake(); };
const draw = () => {
  busy = 0; const t = now(), oy = cv.getBoundingClientRect().top - beach.getBoundingClientRect().top; while (L.length && t - L[0].t > LIFE) L.shift(); x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); if (!L.length) return; x.lineCap = x.lineJoin = 'round';
  for (const {P, r, k, t: t0} of L) { const a = k * Math.min(1, (LIFE - t + t0) / 8), s = (o, w, c) => { x.beginPath(); P.forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo'](u + o, v - oy + o)); x.lineWidth = w; x.strokeStyle = c; x.stroke(); }; if (P[0][1] - oy > H + 2000) continue; s(r * .30, r * 2.3, `rgba(255,243,214,${.62 * a})`); s(0, r * 1.9, `rgba(150,112,70,${.62 * a})`); s(-r * .22, r * 1.15, `rgba(96,64,34,${.50 * a})`); }
  wake();
};
new ResizeObserver(size).observe(cv); addEventListener('scroll', () => { pt = null; if (L.length) wake(); }, {passive: true, capture: true});
const bare = e => e.target.closest?.('.beach') && !e.target.closest('a,button,input,label,canvas,summary,.ss,.isl,.strip-s,.lt,.panes');
if (!touch) addEventListener('pointermove', e => { const y = e.clientY + scrollY; if (!bare(e)) { pt = null; return; } if (pt && Math.hypot(e.clientX - pt[0], y - pt[1]) < 400) line(pt[0], pt[1], e.clientX, y, e.buttons ? 9 : 4, e.buttons ? 1 : .7); pt = [e.clientX, y]; }, {passive: true});
let tp = null; beach.addEventListener('touchstart', e => { const t = e.touches[0]; tp = e.touches.length < 2 && bare(e) ? [t.clientX, t.clientY + scrollY, 0] : null; if (tp) dot(tp[0], tp[1], 10, .8); }, {passive: true});
beach.addEventListener('touchmove', e => { if (!tp) return; const t = e.touches[0], X = t.clientX, Y = t.clientY + scrollY; if (e.touches.length > 1 || !tp[2] && Math.abs(X - tp[0]) <= Math.abs(Y - tp[1])) { tp = null; return; } if (e.cancelable) e.preventDefault(); line(tp[0], tp[1], X, Y, 9, 1); tp = [X, Y, 1]; }, {passive: false});

/* окно Windows */
const ss = $('#ss-more'); if (ss) { const say = s => { $('#ss-cap').textContent = s; }; ss.onclick = () => { $('#ss-2').hidden = $('#ss-run').hidden = false; ss.hidden = true; say('Теперь видна кнопка "Выполнить в любом случае". Её и нажимайте.'); }; $('#ss-run').onclick = () => say('Верно. В настоящем окне после этого начнётся установка.'); $('#ss-no').onclick = () => say('Эта кнопка закроет окно, и установка не начнётся.'); }

/* с телефона установщик не нужен, нужна ссылка */
const send = async e => { e?.preventDefault(); const u = location.href.split('#')[0]; if (navigator.share) try { await navigator.share({title: 'Atoll для Windows', url: u}); return; } catch (q) { if (q.name === 'AbortError') return; } try { await navigator.clipboard.writeText(u); e.target.textContent = 'Ссылка скопирована'; } catch { e.target.textContent = 'Скопируйте адрес страницы'; } };
if (/Android|iPhone|iPad|Mobile/.test(navigator.userAgent)) { const p = $('#onphone'); if (p) p.hidden = false; $$('.get [data-get=setup]').forEach(a => { a.textContent = 'Ссылка на ПК'; if (a.nextElementSibling) a.nextElementSibling.textContent = 'Ставится на Windows'; a.removeAttribute('data-get'); a.addEventListener('click', send); }); $$('header [data-get]').forEach(a => { a.removeAttribute('data-get'); a.href = $('#install') ? '#install' : './#install'; }); }
$('#send')?.addEventListener('click', send);

/* версия, размер и дата с GitHub */
const put = (k, v) => $$(`[data-v=${k}]`).forEach(e => { e.textContent = v; }), API = 'https://api.github.com/repos/Fuwni/dynamic-island-windows', get = async (p, k, f) => { try { const c = JSON.parse(sessionStorage.getItem(k)); if (c) return c; } catch {} const r = await fetch(API + p); if (!r.ok) throw 0; const d = f(await r.json()); try { sessionStorage.setItem(k, JSON.stringify(d)); } catch {} return d; };
get('/releases/latest', 'rel2', j => ({v: j.tag_name.replace(/^v/, ''), at: j.published_at, a: j.assets.map(a => [a.name, a.size, a.browser_download_url])})).then(d => { const f = q => d.a.find(a => q.test(a[0])), s = f(/setup\.exe$/i), z = f(/\.zip$/i); if (!s) return; put('ver', d.v); put('size', Math.round(s[1] / 1e6) + '\u00a0МБ'); put('date', new Date(d.at).toLocaleDateString('ru', {day: 'numeric', month: 'long', year: 'numeric'}).replace(' г.', '')); $$('[data-get=setup]').forEach(a => { a.href = s[2]; }); if (z) $$('[data-get=zip]').forEach(a => { a.href = z[2]; }); }).catch(() => {});
get('', 'repo2', j => ({n: j.stargazers_count})).then(d => { if (d.n) put('stars', d.n.toLocaleString('ru')); }).catch(() => {});
window.Beach = {line, dot, calm};
}
