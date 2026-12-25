{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), two = n => String(n).padStart(2, '0'), mmss = s => `${s / 60 | 0}:${two(s % 60 | 0)}`;
const VW = () => document.documentElement.clientWidth;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, REPO = 'Fuwni/dynamic-island-windows';
const now = new Date(), winter = now.getMonth() === 11 || now.getMonth() === 0 && now.getDate() < 15;
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('atoll-' + k)); localStorage.setItem('atoll-' + k, JSON.stringify(v)); } catch { return null; } };

const I = {
  home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  weather: '<path d="M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.6 1.4A3.4 3.4 0 0 1 17 18z"/><path d="M16 4.5v-1M20 8h1M19 5l.8-.8"/>', timer: '<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V10M10 3h4"/>',
  clip: '<rect x="6" y="5" width="12" height="15" rx="2"/><path d="M9.5 3.5h5v3h-5zM9 11h6M9 15h4"/>', notes: '<path d="M5 19l1-4L16.5 4.5l3 3L9 18z"/><path d="M14 7l3 3"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5"/>', sys: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 16l4-5"/>',
  pin: '<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>', shot: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><circle cx="12" cy="12" r="3"/>',
  text: '<path d="M5 7V5h14v2M12 5v14M9.5 19h5"/>', drop: '<path d="M14 6l4 4M12.5 7.5l4 4L8 20H4v-4zM15 5l1.5-1.5a1.8 1.8 0 0 1 2.6 0l1.4 1.4a1.8 1.8 0 0 1 0 2.6L19 9"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1 1M17.4 17.4l1 1M18.4 5.6l-1 1M6.6 17.4l-1 1"/>', out: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  spk: '<path d="M4 10v4h3.5L12 18V6L7.5 10z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5 7.5 7.5 0 1 0 19 14.5z"/>',
  prev: '<path class="fill" d="M18 6v12l-8-6z"/><path d="M7 6v12"/>', next: '<path class="fill" d="M6 6v12l8-6z"/><path d="M17 6v12"/>', play: '<path class="fill" d="M8 5.5v13l10.5-6.5z"/>', pause: '<path d="M9 6v12M15 6v12" stroke-width="3.6"/>',
  heart: '<path d="M12 19S4.5 14.5 4.5 9.3A3.9 3.9 0 0 1 12 7.6a3.9 3.9 0 0 1 7.5 1.7C19.5 14.5 12 19 12 19z"/>', hearted: '<path class="fill" d="M12 19S4.5 14.5 4.5 9.3A3.9 3.9 0 0 1 12 7.6a3.9 3.9 0 0 1 7.5 1.7C19.5 14.5 12 19 12 19z"/>',
  mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 12a6.5 6.5 0 0 0 13 0M12 18.5V21"/>', share: '<path d="M12 15V4M8 7.5L12 4l4 3.5M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>', zip: '<path d="M6 3.5h8l4 4V20a.500.5 0 0 1-.5.5h-11.5zM10 4v2M12 6v2M10 8v2M12 10v2"/><rect x="9.5" y="13" width="3" height="4" rx="1"/>',
  crop: '<path d="M7 3v14h14M3 7h14v14"/>', full: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>', aa: '<path d="M3 18L8 6l5 12M4.8 14h6.4M14.5 19l3.2-8 3.3 8M15.6 16.4h4.3"/>', qr: '<rect x="4" y="4" width="6" height="6" rx="1.4"/><rect x="14" y="4" width="6" height="6" rx="1.4"/><rect x="4" y="14" width="6" height="6" rx="1.4"/><path d="M14 14h2v2M20 14v2M14 20h2M19 19.5h1"/>', erase: '<path d="M8.5 19.5L4 15l10-10 5.5 5.5-9 9zM9 10l5.5 5.5M8.5 19.5H20"/>', cmd: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8 10l2.5 2L8 14M13 15h3"/>', up: '<path d="M7 14l5-5 5 5"/>', find: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', calc: '<rect x="6" y="4" width="12" height="16" rx="2.5"/><path d="M9 8h6M9 12h.1M12 12h.1M15 12h.1M9 16h.1M12 16h.1M15 16h.1" />', ff: '<path class="fill" d="M3 6.5v11l8.5-5.5zM12.5 6.5v11L21 12z" stroke="none"/>', rw: '<path class="fill" d="M21 6.5v11L12.5 12zM11.5 6.5v11L3 12z" stroke="none"/>', pz: '<path class="fill" d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z" stroke="none"/>', pl: '<path class="fill" d="M7 4.8v14.4L19 12z" stroke="none"/>', stop: '<rect class="fill" x="7.5" y="7.5" width="9" height="9" rx="2"/>', bat: '<rect x="3" y="8" width="15" height="8.5" rx="2.6"/><path d="M20.5 11v2.5"/><rect class="fill" x="5" y="10" width="9" height="4.5" rx="1" stroke="none"/>', swap: '<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>', down: '<path d="M7 10l5 5 5-5"/>', cam: '<rect x="3.5" y="7" width="12" height="10" rx="2.5"/><path d="M15.5 11l5-3v8l-5-3"/>', tray: '<path d="M4 13l2.5-7.5h11L20 13v5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18zM4 13h4.5l1.5 2.5h4l1.5-2.5H20"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 4v2.5M12 17.5V20M4 12h2.5M17.5 12H20M6.3 6.3l1.8 1.8M15.9 15.9l1.8 1.8M17.7 6.3l-1.8 1.8M8.1 15.9l-1.8 1.8"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* пружина из Services/Spring.cs: точное решение за кадр, одинаковое на 60 и 144 Гц */
class Spring {
  v = 0; hold = 0;
  constructor(x, k = 380, c = 24, eps = .3) { this.x = this.to = this.was = x; this.k = k; this.c = c; this.eps = eps; }
  go(to, delay = 0) { if (delay) { if (to === this.to) return; if (this.hold <= 0) this.was = this.to; this.hold = delay; } else this.hold = 0; this.to = to; if (calm) { this.x = to; this.v = 0; this.hold = 0; } }
  get still() { return this.hold <= 0 && this.x === this.to && !this.v; }
  step(dt) {
    dt = Math.min(dt, .034);
    if (this.hold > 0) { const f = Math.min(dt, this.hold); this.move(f, this.was); this.hold -= f; dt -= f; if (this.hold > 0) return; }
    this.move(dt, this.to);
    if ((this.x - this.to) ** 2 + this.v ** 2 / this.k < this.eps ** 2) { this.x = this.to; this.v = 0; }
  }
  move(dt, to) {
    const x0 = this.x - to, v0 = this.v, w = Math.sqrt(this.k), z = Math.min(this.c / (2 * w), .9995), a = z * w, d = w * Math.sqrt(1 - z * z), e = Math.exp(-a * dt), C = Math.cos(d * dt), S = Math.sin(d * dt);
    this.x = to + e * (x0 * C + (v0 + a * x0) / d * S); this.v = e * (v0 * C - (a * v0 + w * w * x0) / d * S);
  }
}
/* плавный спуск: колесо, палец или клавиша его прерывают */
let ride = 0;
const glide = (el, mid) => {
  const id = ++ride, goal = () => { const b = el.getBoundingClientRect(); return clamp(b.top + scrollY - (mid ? (innerHeight - b.height) / 2 : parseFloat(getComputedStyle(el).scrollMarginTop) + 56), 0, document.documentElement.scrollHeight - innerHeight); };
  const run = (from, T) => { let t0 = 0; const f = t => { if (id !== ride) return; t0 ||= t; const p = Math.min(1, (t - t0) / T), e = p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2; scrollTo(0, from + (goal() - from) * e); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const d = goal() - scrollY; if (Math.abs(d) < 2) return;
  if (!calm) return run(scrollY, clamp(560 + Math.abs(d) * .08, 640, 1500));
  const m = $('main'); m.animate({opacity: [1, 0]}, {duration: 160, fill: 'forwards'}).finished.then(a => { const y = goal() - Math.sign(d) * Math.min(90, Math.abs(d)); scrollTo(0, y); run(y, 420); m.animate({opacity: [0, 1]}, 320); a.cancel(); });
};
const rideTo = (y, T) => { const id = ++ride, from = scrollY; if (calm) return scrollTo(0, y); let t0 = 0; const f = t => { if (id !== ride) return; t0 ||= t; const p = Math.min(1, (t - t0) / T); scrollTo(0, from + (y - from) * (p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2)); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
for (const e of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(e, () => ride++, {passive: true, capture: true});
document.addEventListener('click', e => {
  const a = e.target.closest?.('a[href^="#"]'), to = a && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey && document.getElementById(a.hash.slice(1)); if (!to) return;
  e.preventDefault(); AtollSite.reveal(to.id); try { history.pushState(null, '', a.hash); } catch {} glide(to); to.tabIndex = -1; to.focus({preventScroll: true});
});
const jobs = []; let last = 0;
const loop = t => { const dt = Math.min(.1, (t - last) / 1000); last = t; for (const j of jobs) j(dt, t / 1000); requestAnimationFrame(loop); };
const seen = new Map(), eye = new IntersectionObserver(l => l.forEach(e => seen.set(e.target, e.isIntersecting)), {rootMargin: '80px'});
const watch = el => { seen.set(el, false); eye.observe(el); }, vis = el => seen.get(el);
const beat = t => Math.abs(Math.sin(t * 5.6)) ** 5 * .8 + Math.abs(Math.sin(t * 2.8 + .6)) ** 9 * .5;
const mouse = {x: VW() * .7, y: innerHeight * .7};
addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, {passive: true});
const toast = s => { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2600); };

/* персонажи на холстах: рисуются только видимые */
const petsOn = []; let hats = winter;
const mount = (root, o = {}) => $$('canvas[data-pet]', root).map(c => {
  const p = new Pets.Pet(c.dataset.pet), r = Math.min(2.5, devicePixelRatio || 1), w = c.offsetWidth || +c.getAttribute('width') / 2, h = c.offsetHeight || +c.getAttribute('height') / 2;
  c.width = w * r; c.height = h * r; const s = Math.min(w / (o.pad ? 38 : 31), h / (o.pad ? 33 : 24)) * r, it = {c, p, x: c.getContext('2d'), s, ox: (c.width - 30 * s) / 2, oy: c.height - (o.pad ? 24.5 : 23) * s, ...o};
  p.hat = o.hat ? o.hat() : hats; paint(it); watch(c); petsOn.push(it); return it;
});
const paint = ({c, p, x, s, ox, oy}) => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.setTransform(s, 0, 0, s, ox, oy); p.draw(x); };
let petAcc = 0;
jobs.push((dt, t) => {
  if ((petAcc += dt) < 1 / 32) return; const d = petAcc; petAcc = 0;
  for (let i = petsOn.length; i--;) {
    const o = petsOn[i], {c, p} = o;
    if (!c.isConnected) { eye.unobserve(c); seen.delete(c); petsOn.splice(i, 1); continue; }
    if (!vis(c)) continue;
    const b = c.getBoundingClientRect(), mood = o.mood ? o.mood() : 'Idle';
    p.lookX = clamp((mouse.x - b.x - b.width / 2) / 220, -1, 1); p.lookY = clamp((mouse.y - b.y - b.height / 2) / 180, -1, 1);
    p.Mood = mood; p.beat = mood === 'Music' ? beat(t) : 0; p.hat = o.hat ? o.hat() : hats; p.tick(calm ? d * .25 : d);
    paint(o);
  }
});

/* цифры, которые переворачиваются барабаном */
const num = (el, s) => {
  if (el.children.length !== s.length) { el.innerHTML = [...s].map(c => `<span class="dg"><s>${c}</s><em></em></span>`).join(''); return; }
  [...s].forEach((c, i) => { const d = el.children[i], a = d.firstChild; if (a.textContent === c) return; d.lastChild.textContent = a.textContent; a.textContent = c; d.classList.remove('go'); void d.offsetWidth; d.classList.add('go'); });
};
const clock = (sec) => { const d = new Date(); return `${two(d.getHours())}:${two(d.getMinutes())}` + (sec ? ':' + two(d.getSeconds()) : ''); };
/* ================= остров ================= */
const wrap = $('#wrap'), isle = $('#isle'), pill = $('#pill'), panel = $('#panel'), head = $('#head'), pages = $('#pages'), bubble = $('#bubble'), strip = $('#strip'), nav = $('#nav');
const TR = [
  {t: 'Прибой', a: 'Северный берег', len: 204, bg: 'c1.webp', c: '#7fc4de', l: ['Волна считает камни', 'Маяк молчит с утра', 'Останься до прилива', 'Нам некуда пора']},
  {t: 'Огни в заливе', a: 'Тихий эфир', len: 178, bg: 'c2.webp', c: '#e59ad0', l: ['Вода темнее неба', 'И окна как костры', 'Плывём не зная, где мы', 'И хорошо вдвоём']},
  {t: 'Песок', a: 'Долгая дорога', len: 231, bg: 'c3.webp', c: '#ff9a5c', l: ['Следы заносит к ночи', 'Идём за тенью вслед', 'Чем дальше, тем короче', 'И тише наш рассвет']}
];
const FF = {seg: 'var(--ui)', Georgia: 'Georgia,"Noto Serif",serif', Consolas: 'Consolas,ui-monospace,monospace', Impact: 'Impact,"Arial Narrow",sans-serif'};
const SKIN = {
  'Обычный': {font: 'seg', col: '#fff', bg: '#000', bw: 0, bc: '', rim: 'rgba(255,140,80,.75)', r: 1, cov: 'round', pet: 'fox', right: 'weather', sec: 0},
  'Работа': {font: 'Consolas', col: '#d7e3ea', bg: '#0a0d10', bw: 1.5, bc: '#46525b', rim: 'transparent', r: .5, cov: 'square', pet: 'robot', right: 'battery', sec: 1},
  'Игра': {font: 'Impact', col: '#8cf56b', bg: '#000', bw: 2, bc: '#8cf56b', rim: 'transparent', r: .3, cov: 'square', pet: 'alien', right: 'fps', sec: 0},
  'Вечер': {font: 'Georgia', col: '#ffd9b0', bg: '#2a1c3d', bw: 0, bc: '', rim: 'rgba(255,170,110,.8)', r: 1, cov: 'vinyl', pet: 'moon', right: 'weather', sec: 0},
  'Праздник': {font: 'seg', col: '#fff', bg: '#0d3320', bw: 2.5, bc: '#e5383b', rim: 'transparent', r: 1, cov: 'circle', pet: 'santa', right: 'weather', sec: 0}
};
const S = {open: false, away: false, page: 'home', play: false, tr: 0, pos: 64, vol: 70, acts: [], msg: null, mic: false, dnd: 0, out: 'Колонки', hid: false, tm: null, mode: 'pomo', sw: 0, swRun: false, rec: 0, clipTab: 'hist', txt: 'Ghbdtn! Rfr ltkf?', q: '', file: 'отчёт.docx', shelf: ['отчёт.docx', 'закат.png'],
  clips: [['https://t.me/atollisland', '10:57'], ['Встречаемся в 19:00 у входа в парк', '10:52'], ['#1E8FB4', '10:43']], notes: store('notes') || ['Купить плед и термос'], rem: [{at: Date.now() + 25 * 6e4, s: 'Созвон с командой'}, {at: new Date().setHours(33, 0, 0, 0), s: 'Забрать посылку'}],
  w: {city: 'Мале', t: 29, f: 33, hum: 78, wind: 4, dir: 70, p: 758, uv: 8, rain: 0.4, prob: 20, rise: '06:12', set: '18:02', text: 'Переменная облачность', h: [29, 30, 30, 29, 28, 28, 27, 27]}};
let K = {...SKIN['Обычный']};
const cov = (s, r = 8, sh) => `<i class="cov${sh === 'vinyl' ? ' vinyl' : ''}" style="width:${s}px;height:${s}px;border-radius:${sh === 'square' ? '3px' : sh === 'circle' ? '50%' : r + 'px'};background-image:url(${TR[S.tr].bg})"></i>`;
const eq = n => `<span class="eq" style="--c:${TR[S.tr].c}">${'<i></i>'.repeat(n)}</span>`;
const sp = {w: new Spring(12), h: new Spring(12, 300, 22), r: new Spring(6, 322, 36), x: new Spring(0, 560, 38), y: new Spring(0, 560, 38), sx: new Spring(1, 420, 12, .002), sy: new Spring(1, 420, 12, .002), b: new Spring(0, 246, 17, .004)};
const TABS = [['home', 'Главная'], ['music', 'Музыка'], ['weather', 'Погода'], ['timer', 'Таймер'], ['clip', 'Буфер'], ['notes', 'Заметки'], ['cal', 'Календарь'], ['sys', 'Система']];
const PW = {home: 600, music: 640, weather: 640, timer: 600, clip: 600, notes: 600, cal: 600, sys: 640, drop: 520, cmd: 600};
const hm = s => esc(s), dirs = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'], mins = s => { const [h, m] = s.split(':'); return h * 60 + +m; };
const act3 = (a, t, c = '') => `<button class="act ${c}" data-a="${a}">${t}</button>`;
const P = {
  home: () => `<div class="q3">${[['shot', 'crop', 'Область', '#1f86ff'], ['shot', 'full', 'Весь экран', '#6a5cf0'], ['jump:text', 'aa', 'Текст с экрана', '#ff9d0a']].map(([a, i, n, c]) => `<button data-a="${a}" style="--c:${c}"><i>${ic(i)}</i>${n}</button>`).join('')}</div>
    <div class="q5">${[['qr', 'qr', 'QR-код', '#34d058'], ['jump:color', 'drop', 'Пипетка', '#ff5c80'], ['plain', 'erase', 'Чистый текст', '#5ec8ff'], ['rec', 'cam', S.rec ? 'Остановить' : 'Запись экрана', '#ff6257'], ['cmd', 'cmd', 'Команда', '#b9bec4']].map(([a, i, n, c]) => `<button data-a="${a}" style="--c:${c}"><i>${ic(i)}</i>${n}</button>`).join('')}</div>
    <div class="duo"><div class="t now">${cov(44, 12)}<div><b>${TR[S.tr].t}</b><span>${TR[S.tr].a}</span></div><span class="ctl"><button data-a="prev" aria-label="Назад">${ic('prev')}</button><button data-a="play" aria-label="Играть или пауза">${ic(S.play ? 'pause' : 'play')}</button><button data-a="next" aria-label="Дальше">${ic('next')}</button></span></div><button class="t now we-t" data-a="tab:weather"><span style="color:#ffd60a;flex:none">${ic('sun')}</span><div><b style="font-size:20px">${S.w.t}°</b><span>${hm(S.w.text)}</span></div></button></div>`,
  music: () => { const t = TR[S.tr]; return `<div class="mus"><div class="t"><div class="now">${cov(70, 18)}<div><b style="font-size:17px">${t.t}</b><span>${t.a}</span><span style="font-size:13px">Spotify</span></div></div>
    <div class="bar" style="margin-top:8px"><span id="m-a">${mmss(S.pos)}</span><input type="range" id="m-pos" min="0" max="${t.len}" value="${S.pos | 0}" aria-label="Перемотка" style="--v:${S.pos / t.len * 100}%"><span id="m-b">-${mmss(t.len - S.pos)}</span></div>
    <div class="ctl"><button data-a="prev" aria-label="Назад">${ic('prev')}</button><button class="big-play" data-a="play" aria-label="Играть или пауза">${ic(S.play ? 'pause' : 'play')}</button><button data-a="next" aria-label="Дальше">${ic('next')}</button></div>
    <div class="bar">${ic('spk')}<input type="range" id="m-vol" min="0" max="100" value="${S.vol}" aria-label="Громкость" style="--v:${S.vol}%"><span id="m-v">${S.vol}%</span></div></div><div class="t lyr" id="lyr">${t.l.map(x => `<p>${x}</p>`).join('')}</div></div>`; },
  weather: () => { const w = S.w, h0 = new Date().getHours(), a = mins(w.rise), b = mins(w.set), n = new Date().getHours() * 60 + new Date().getMinutes(), q = clamp((n - a) / (b - a), 0, 1), th = Math.PI * (1 - q), g = clamp((w.p - 720) / 60, 0, 1);
    return `<form class="frow" data-f="city"><span>Город</span><input type="text" id="city" maxlength="60" placeholder="${hm(w.city)}" aria-label="Город" autocomplete="off"><button class="act">Показать</button></form><div class="wx">
    <div class="t"><span>${hm(w.city)}</span><big>${w.t}°</big><b>${hm(w.text)}</b><span>Ощущается ${w.f}°</span></div>
    <div class="t"><span>Ветер</span><big>${w.wind} м/с</big><svg viewBox="0 0 54 54"><circle cx="27" cy="27" r="24" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/><path d="M27 8l6 30-6-5-6 5z" fill="#fff" transform="rotate(${w.dir + 180} 27 27)"/></svg><span>${dirs[Math.round(w.dir / 45) % 8]}</span></div>
    <div class="t"><span>Влажность</span><big>${w.hum}%</big><div class="m"><i style="width:${w.hum}%"></i></div><span>${w.hum > 65 ? 'Влажно' : w.hum < 35 ? 'Сухо' : 'Комфортно'}</span></div>
    <div class="t"><span>Давление</span><svg viewBox="0 0 80 46" fill="none" stroke-width="6" stroke-linecap="round"><path d="M10 41a30 30 0 0 1 60 0" stroke="#fff" stroke-opacity=".22"/><path d="M10 41a30 30 0 0 1 60 0" stroke="#fff" pathLength="100" stroke-dasharray="${g * 100} 200"/><text x="40" y="40" fill="#fff" stroke="none" font-size="15" text-anchor="middle">${w.p}</text></svg><span>мм рт. ст.</span></div>
    <div class="t xs"><span>Солнце</span><svg viewBox="0 0 100 46" fill="none"><path d="M10 42a40 36 0 0 1 80 0" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-dasharray="4 5"/><circle cx="${50 + 40 * Math.cos(th)}" cy="${42 - 36 * Math.sin(th)}" r="6" fill="#ffd60a"/></svg><span>${w.rise}, закат ${w.set}</span></div>
    <div class="t xs"><span>УФ-индекс</span><big>${w.uv}</big><div class="m" style="background:linear-gradient(90deg,#34c759,#ffd60a,#ff9f0a,#ff453a,#bf5af2);position:relative;overflow:visible"><i style="position:absolute;left:${clamp(w.uv / 11, 0, 1) * 96}%;top:-2px;width:9px;height:9px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px #15191d"></i></div><span>${w.uv < 3 ? 'Низкий' : w.uv < 6 ? 'Средний' : w.uv < 8 ? 'Высокий' : 'Очень высокий'}</span></div>
    <div class="t xs"><span>Осадки</span><big>${String(w.rain).replace('.', ',')} мм</big><span style="margin-top:auto">Вероятность ${w.prob}%</span></div>
    <div class="t xs"><span>По часам</span><div class="hr">${w.h.slice(1, 5).map((t, i) => `<span>${two((h0 + 1 + i) % 24)}<b>${t}°</b></span>`).join('')}</div></div></div>`; },
  timer: () => `<div class="sg">${[['timer', 'Таймер'], ['pomo', 'Помодоро'], ['sw', 'Секундомер']].map(([k, n]) => `<button data-a="mode:${k}" aria-pressed="${S.mode === k}">${n}</button>`).join('')}</div><div class="t tm"><div class="ring"><svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="58" stroke="#fff" stroke-opacity=".22"/><circle id="t-c" cx="64" cy="64" r="58" stroke="#34d058" pathLength="100" stroke-dasharray="100" transform="rotate(-90 64 64)"/></svg><div><span class="num" id="t-num"></span><span class="dimm" style="font-size:13px">${S.mode === 'pomo' ? 'Работа<br>1 из 4' : S.mode === 'sw' ? 'Прошло' : S.tm ? 'Осталось' : 'Выберите время'}</span></div></div><div>${
    S.mode === 'sw' ? act3('swgo', S.swRun ? 'Пауза' : 'Старт', 'go') + act3('sw0', 'Сброс') : S.tm ? act3('tpause', S.tm.run ? 'Пауза' : 'Дальше', 'go') + act3('tstop', 'Сброс') + act3('tadd:60', '+1 мин') : S.mode === 'pomo' ? act3('t:1500', 'Начать', 'go') : ['15 с', '1 мин', '5 мин', '10 мин'].map((n, i) => act3('t:' + [15, 60, 300, 600][i], n)).join('')}</div></div>`,
  clip: () => `<div class="sg">${[['hist', 'История'], ['shelf', 'Полка'], ['text', 'Текст']].map(([k, n]) => `<button data-a="ct:${k}" aria-pressed="${S.clipTab === k}">${n}</button>`).join('')}</div>${S.clipTab === 'text' ? `<input type="text" id="txt" value="${esc(S.txt)}" maxlength="300" aria-label="Текст" autocomplete="off"><div class="chipz">${['Раскладка', 'ВЕРХНИЙ', 'нижний', 'Как в предложении', 'Транслит', 'Чистый текст', 'Base64'].map((n, i) => `<button data-a="tx:${i}">${n}</button>`).join('')}</div><div style="margin-top:12px">${act3('txcopy', 'Копировать', 'go')}</div>`
    : S.clipTab === 'shelf' ? `<div class="cl">${S.shelf.map((f, i) => `<div><span>${esc(f)}</span><button class="x" data-a="fdel:${i}" aria-label="Убрать ${esc(f)}">×</button></div>`).join('')}</div><p class="hint">Файлы лежат на полке, пока не понадобятся.</p>`
    : `<div class="cl">${S.clips.map(([c, t], i) => `<button data-a="copy:${i}">${/^#[0-9a-f]{6}$/i.test(c) ? `<i style="background:${c}"></i>` : ''}<span>${esc(c)}</span><small>${t}</small></button>`).join('')}</div><p class="hint">Скопируйте любой текст на странице, он появится здесь.</p>`}`,
  notes: () => `<form data-f="note"><input type="text" id="note" maxlength="300" placeholder="Новая заметка" aria-label="Новая заметка" autocomplete="off"></form><div class="cl" style="margin-top:8px">${S.notes.map((n, i) => `<div><span>${esc(n)}</span><button class="x" data-a="ndel:${i}" aria-label="Удалить заметку">×</button></div>`).join('')}</div>`,
  cal: () => `<div class="cl">${S.rem.sort((a, b) => a.at - b.at).map(r => `<div><small style="min-width:96px">${when(r.at)}</small><span>${esc(r.s)}</span></div>`).join('')}</div><form class="frow" data-f="rem" style="margin:10px 0 0"><input type="text" id="rem" maxlength="120" placeholder="Позвонить маме через 20 мин" aria-label="Напоминание словами" autocomplete="off"><button class="act go">Добавить</button></form><p class="hint">Время пишется обычными словами: 18:30, завтра 9:00, через 20 мин.</p>`,
  sys: () => `<div class="g3">${[['Процессор', '#1f86ff'], ['Видеокарта', '#34d058'], ['Память', '#bf5af2']].map(([n, c], i) => `<div class="t"><small>${n}</small><big id="s${i}"></big><span class="m"><i id="p${i}" style="background:${c}"></i></span></div>`).join('')}</div><div class="two2"><div class="t"><b>Не беспокоить</b><small>${S.dnd ? `Включено на ${S.dnd}` : 'Выключено'}</small>${['30 мин', '1 ч', '2 ч'].map(x => act3('dnd:' + x, x, S.dnd === x ? 'on' : '')).join(' ')}</div><div class="t"><b>Звук и микрофон</b><small>Нагрузка показана для примера</small>${act3('out', S.out)} ${act3('mic', S.mic ? 'Микрофон включён' : 'Микрофон')}</div></div>`,
  drop: () => `<div class="drop3"><button data-a="fshare">${ic('share')}Поделиться</button><button data-a="fzip">${ic('zip')}Сжать в ZIP</button><button data-a="fconv">${ic('swap')}${/png$/i.test(S.file) ? 'Сделать JPG' : 'Сделать PDF'}</button></div><p class="hint">${esc(S.file)}</p>`,
  cmd: () => `<form data-f="cmd"><input type="text" id="cmd" value="${esc(S.q)}" maxlength="120" placeholder="таймер 25" aria-label="Команда" autocomplete="off" spellcheck="false"></form><div class="cl" id="cmd-l" style="margin-top:8px"></div><p class="hint">Попробуйте "таймер 25", "128*4", "заметка купить хлеб" или "погода Киев".</p>`
};
const drawHead = () => {
  const i = TABS.findIndex(t => t[0] === S.page), n = i < 0 ? S.page === 'cmd' ? 'Команда' : 'Файл' : TABS[i][1];
  if (head.childElementCount && head.dataset.p) { $$('[role=tab]', head).forEach((b, j) => b.setAttribute('aria-selected', i === j)); $('b', head).textContent = n; return; }
  head.dataset.p = 1; head.innerHTML = `<div role="tablist" aria-label="Вкладки острова" style="display:flex">${TABS.map(([k, t], j) => `<button role="tab" data-a="tab:${k}" aria-selected="${i === j}" aria-label="${t}" title="${t}"></button>`).join('')}</div><b>${n}</b><span class="sp"></span><canvas data-pet="${K.pet}" width="68" height="50"></canvas><time data-clock>${clock()}</time><button class="hb" data-a="shut" aria-label="Свернуть остров">${ic('up')}</button>`;
  mount(head, {mood: petMood});
};
const petMood = () => S.play ? 'Music' : S.dnd ? 'Sleep' : 'Idle';
const drawPage = anim => {
  const w = Math.min(VW() - 20, PW[S.page]); panel.style.width = w + 'px';
  pages.innerHTML = `<div class="page"${anim ? '' : ' style="animation:none"'}>${P[S.page]()}</div>`;
  if (S.page === 'timer') num($('#t-num'), tNow()); if (S.page === 'sys') drawSys(); if (S.page === 'cmd') drawCmd(); eqs(); fit();
};
const tNow = () => S.mode === 'sw' ? mmss(S.sw) : S.tm ? mmss(Math.ceil(Math.max(0, S.tm.left))) : S.mode === 'pomo' ? '25:00' : '0:00';
const kind = () => S.msg ? 'msg' : S.acts[0] || 'idle';
const PH = matchMedia('(pointer:coarse)').matches ? 44 : 40;
const PS = {idle: 214, music: 258, timer: 166, rec: 150};
const fit = () => {
  if (S.hid) return;
  if (S.open) { const w = Math.min(VW() - 20, PW[S.page]), h = 52 + pages.offsetHeight; if (sp.h.to < 80) { sp.h.k = 300; sp.w.go(w); sp.h.go(h, .05); } else { sp.w.go(w); sp.h.go(h); } sp.r.go(32); }
  else { const k = kind(), w = S.msg ? S.msg.w : PS[k] + (K.sec && k === 'idle' ? 34 : 0) + (S.mic ? 20 : 0), h = S.msg?.h || PH; if (sp.h.to > 80) sp.h.k = 390; sp.h.go(h); sp.w.go(Math.min(VW() - 20, w), sp.h.x > 80 ? .05 : 0); sp.r.go(h / 2 * K.r); }
};
const ring = 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18';
const right = k => ({weather: `${S.w.t}°`, battery: '82%', fps: '144 FPS'}[k.right]);
const drawPill = () => {
  const k = kind(), dot = S.mic ? '<i class="dot"></i>' : '', t = TR[S.tr];
  isle.style.cssText = isle.style.cssText.replace(/--(pb|pc|pf|bw|bc|rim)[^;]*;?/g, '');
  for (const [a, b] of Object.entries({pb: K.bg, pc: K.col, pf: FF[K.font], bw: K.bw + 'px', bc: K.bc || 'transparent', rim: K.rim})) isle.style.setProperty('--' + a, b);
  pill.innerHTML = k === 'msg' ? S.msg.html + (S.msg.h ? '' : dot)
    : k === 'music' ? `${cov(26, 7, K.cov)}<span class="mid l">${t.t}</span>${eq(5)}${dot}`
    : k === 'timer' ? `<svg class="ic" viewBox="0 0 24 24" style="width:26px;height:26px;stroke-width:3"><path d="${ring}" opacity=".25"/><path id="t-ring" d="${ring}" pathLength="100" stroke-dasharray="100" stroke="#ff9f0a"/></svg><span id="p-num" style="display:flex;font-size:17px"></span>${dot}`
    : k === 'rec' ? `<i class="dot" style="background:#ff453a;width:12px;height:12px"></i><span id="p-rec">${mmss(S.rec)}</span>${dot}`
    : `<canvas data-pet="${K.pet}" width="68" height="50"></canvas><span data-clock${K.sec ? '="s"' : ''}>${clock(K.sec)}</span><span class="w">${right(K)}</span>${dot}`;
  if (k === 'timer') num($('#p-num'), tNow());
  mount(pill, {mood: petMood}); const b = !S.hid && S.acts[1] || '';
  if (b) { bubble.innerHTML = b === 'music' ? eq(3) : b === 'rec' ? '<i class="dot" style="width:12px;height:12px;border-radius:50%;background:#ff453a"></i>' : '<span id="b-num" style="display:flex"></span>'; bubble.hidden = false; sp.b.go(1); } else sp.b.go(0);
  eqs(); fit();
};
let eqL = []; const eqs = () => { eqL = [...$$('.eq i', wrap), ...$$('#mc .eq i')]; };
const setOpen = (o, page) => {
  clearTimeout(tShut); clearTimeout(tOpen); if (S.hid && o) unhide(); if (page) S.page = page;
  const was = S.open; S.open = o; S.oy = scrollY; isle.classList.toggle('open', o); pill.setAttribute('aria-expanded', o); panel.inert = !o; pill.tabIndex = o ? -1 : 0;
  if (o) { drawHead(); drawPage(was); } else if (!TABS.some(t => t[0] === S.page)) S.page = 'home';
  if (was !== o && !calm) { sp.sx.v += o ? .6 : -.8; sp.sy.v += o ? -.6 : .8; }
  if (!o) fit(); if (was !== o) document.dispatchEvent(new Event('isle'));
};
const show = page => { setOpen(true, page); if (page === 'weather' && !S.w.live) weather('Мале', true); const i = !matchMedia('(pointer:coarse)').matches && $('.page input[type=text]', panel); if (i && page === 'cmd') i.focus({preventScroll: true}); };
const act = (k, on) => { S.acts = S.acts.filter(a => a !== k); if (on) S.acts.unshift(k); drawPill(); };
const say = (html, w, h, ms = 2600) => { S.msg = {html, w, h}; drawPill(); clearTimeout(say.t); say.t = setTimeout(() => { S.msg = null; drawPill(); }, ms); };
const info = (i, t, c = '#fff') => say(`<span style="color:${c};display:grid">${ic(i)}</span><span class="mid">${esc(t)}</span>`, clamp(90 + t.length * 8.4, 190, 350));
const card = (av, c, t, s, ms = 4600) => say(`<i class="ava" style="background:${c}">${av}</i><span class="msg"><b>${esc(t)}</b><span>${esc(s)}</span></span>`, 340, 60, ms);
const flash = c => { isle.style.setProperty('--fc', c); isle.classList.remove('flash'); void isle.offsetWidth; isle.classList.add('flash'); };
const hide = () => { S.hid = true; setOpen(false); sp.w.go(12); sp.h.go(12); sp.r.go(6); sp.y.go(-60); sp.x.go(0); strip.hidden = false; bubble.hidden = true; };
const unhide = () => { S.hid = false; strip.hidden = true; sp.y.go(0); drawPill(); };
const play = on => { S.play = on; if (on) { if (!S.acts.includes('music')) act('music', true); } else act('music', false); if (S.open && (S.page === 'home' || S.page === 'music')) drawPage(); };
const track = d => { S.tr = (S.tr + d + TR.length) % TR.length; S.pos = 0; if (S.open) drawPage(); drawPill(); };
const startT = s => { S.tm = {total: s, left: s, run: true}; act('timer', true); if (S.open && S.page === 'timer') drawPage(); };
const stopT = () => { S.tm = null; act('timer', false); if (S.open && S.page === 'timer') drawPage(); };
const clip = s => { S.clips = [[s, clock()], ...S.clips.filter(c => c[0] !== s)].slice(0, 30); if (S.open && S.page === 'clip') drawPage(); };
const copy = s => { clip(s); const p = navigator.clipboard?.writeText(s), n = s.replace(/\s+/g, ' '); (p || Promise.reject()).then(() => S.open ? toast('Скопировано') : info('clip', 'Скопировано'), () => toast('Браузер не дал скопировать, но на острове текст сохранён')); };
const message = () => { if (S.dnd) { toast('Включён режим "Не беспокоить", сообщение не всплывёт'); return; }
  const land = () => { sp.sy.v -= 2.2; sp.sx.v += 1.6; flash('#37aee2'); card('А', '#2a9fd8', 'Аня', 'Скинь ссылку на этот остров'); }; if (calm) return land();
  const d = document.createElement('i'); d.className = 'dropfall'; wrap.append(d); d.animate([{transform: 'none'}, {transform: 'translateY(46px) scale(.8,1.3)'}], {duration: 260, easing: 'cubic-bezier(.5,0,.9,.6)'}).finished.then(() => { d.remove(); land(); }); };
const jump = m => { setOpen(false); AtollSite.reveal('tools'); setTool(m); glide($('#poster'), 1); };
const TX = [s => s.split(' ').map(w => { const m = w.match(/^(.*?)([!?.,:;)]*)$/); return (fix(m[1]) ?? flip(m[1])) + m[2]; }).join(' '), s => s.toUpperCase(), s => s.toLowerCase(), s => s.toLowerCase().replace(/(^|[.!?]\s+)(\S)/g, (_, a, b) => a + b.toUpperCase()),
  s => [...s].map(c => { const i = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.indexOf(c.toLowerCase()); if (i < 0) return c; const t = 'a,b,v,g,d,e,yo,zh,z,i,y,k,l,m,n,o,p,r,s,t,u,f,kh,ts,ch,sh,shch,,y,,e,yu,ya'.split(',')[i]; return c === c.toLowerCase() ? t : t.charAt(0).toUpperCase() + t.slice(1); }).join(''), s => s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(), s => btoa(String.fromCharCode(...new TextEncoder().encode(s)))];
const ACT = {
  tab: k => { S.page = k; drawHead(); drawPage(true); if (k === 'weather' && !S.w.live) weather('Мале', true); }, shut: () => { setOpen(false); pill.focus({preventScroll: true}); }, play: () => play(!S.play), next: () => track(1), prev: () => S.pos > 4 ? (S.pos = 0, drawPage()) : track(-1),
  t: s => startT(+s), tpause: () => { S.tm.run = !S.tm.run; drawPage(); }, tstop: stopT, tadd: s => { S.tm.left += +s; S.tm.total += +s; }, mode: m => { S.mode = m; drawPage(); }, swgo: () => { S.swRun = !S.swRun; drawPage(); }, sw0: () => { S.sw = 0; S.swRun = false; drawPage(); },
  copy: i => copy(S.clips[i][0]), ct: k => { S.clipTab = k; drawPage(); }, tx: i => { S.txt = TX[i]($('#txt').value).slice(0, 300); $('#txt').value = S.txt; }, txcopy: () => copy($('#txt').value), fdel: i => { S.shelf.splice(i, 1); drawPage(); }, ndel: i => { S.notes.splice(i, 1); store('notes', S.notes); drawPage(); },
  out: () => { S.out = S.out === 'Колонки' ? 'Наушники' : 'Колонки'; drawPage(); }, dnd: x => { S.dnd = S.dnd === x ? 0 : x; drawPage(); }, mic: () => mic(), jump, cmd: () => show('cmd'), qr: () => { setOpen(false); info('qr', 'QR-кодов на экране нет', '#34d058'); }, plain: () => { setOpen(false); info('erase', 'Форматирование убрано', '#5ec8ff'); },
  rec: () => { setOpen(false); if (S.rec) { S.rec = 0; act('rec', false); info('cam', 'Запись сохранена', '#ff6257'); } else { S.rec = .01; act('rec', true); } },
  shot: () => { const f = document.createElement('i'); f.className = 'shot'; document.body.append(f); setTimeout(() => f.remove(), 520); clip('Снимок экрана ' + clock(true)); setOpen(false); info('crop', 'Снимок в буфере', '#5fb0ff'); },
  fshare: () => { setOpen(false); info('share', 'Откроется меню Windows', '#5fb0ff'); }, fzip: () => work('zip'), fconv: () => work(/png$/i.test(S.file) ? 'jpg' : 'pdf'), run: i => cmds[i]?.go()
};
const mic = () => { S.mic = !S.mic; if (S.open && S.page === 'sys') drawPage(); info('mic', S.mic ? 'Микрофон включён' : 'Микрофон свободен', S.mic ? '#ff9f0a' : '#34d058'); };
const work = ext => { const n = S.file.replace(/\.\w+$/, '') + '.' + ext; setOpen(false); info('zip', 'Готовлю ' + n); setTimeout(() => { S.shelf = [n, ...S.shelf.filter(f => f !== n)].slice(0, 9); info('zip', n + ' готов', '#34d058'); }, 1300); };

/* командная строка */
const calc = s => { let i = 0; const t = s.replace(/\s/g, '').replace(/,/g, '.').match(/\d+\.?\d*|[-+*/()]/g) || []; const f = () => { if (t[i] === '-') { i++; return -f(); } if (t[i] === '(') { i++; const v = e(); i++; return v; } return parseFloat(t[i++]); }, m = () => { let v = f(); while (t[i] === '*' || t[i] === '/') v = t[i++] === '*' ? v * f() : v / f(); return v; }, e = () => { let v = m(); while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + m() : v - m(); return v; }; const v = e(); return i >= t.length && isFinite(v) ? +v.toFixed(6) : null; };
let cmds = [];
const drawCmd = () => {
  const q = S.q.trim(); let m; cmds = [];
  if (m = q.match(/^(?:таймер|помодоро)\s*(\d+)?/i)) { const n = clamp(+m[1] || 25, 1, 600); cmds.push({i: 'timer', t: `Таймер на ${n} мин`, r: 'запустить', go: () => { setOpen(false); S.mode = 'timer'; startT(n * 60); }}); }
  if (m = q.match(/^погода\s*(.*)/i)) cmds.push({i: 'sun', t: 'Погода ' + (m[1] || S.w.city), r: 'показать', go: () => { ACT.tab('weather'); if (m[1]) weather(m[1]); }});
  if (m = q.match(/^заметка\s+(.+)/i)) cmds.push({i: 'notes', t: m[1], r: 'записать', go: () => { S.notes.unshift(m[1]); store('notes', S.notes); ACT.tab('notes'); }});
  if (/^[\d\s+\-*/().,]+$/.test(q) && /\d\s*[-+*/]\s*[\d(]/.test(q)) { const v = calc(q); if (v !== null) cmds.push({i: 'calc', t: `${q} = ${String(v).replace('.', ',')}`, r: 'скопировать', go: () => copy(String(v))}); }
  if (q) cmds.push({i: 'find', t: `Искать "${q}" в интернете`, r: 'Google', go: () => open('https://www.google.com/search?q=' + encodeURIComponent(q), '_blank', 'noopener')});
  $('#cmd-l').innerHTML = cmds.map((c, i) => `<button data-a="run:${i}">${ic(c.i)}<span>${esc(c.t)}</span><small>${c.r}</small></button>`).join('');
  fit();
};
panel.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const [a, v] = b.dataset.a.split(/:(.*)/); ACT[a]?.(v); });
panel.addEventListener('input', e => { const t = e.target; if (t.id === 'm-pos') { S.pos = +t.value; t.style.setProperty('--v', S.pos / TR[S.tr].len * 100 + '%'); } if (t.id === 'm-vol') { S.vol = +t.value; t.style.setProperty('--v', S.vol + '%'); $('#m-v').textContent = S.vol + '%'; } if (t.id === 'cmd') { S.q = t.value; drawCmd(); } if (t.id === 'txt') S.txt = t.value; });
panel.addEventListener('submit', e => {
  e.preventDefault(); const i = $('input', e.target), v = i.value.trim(), f = e.target.dataset.f; if (f === 'cmd') { S.q = v || 'таймер 25'; if (!v) i.value = S.q; drawCmd(); cmds[0]?.go(); S.q = ''; return; } if (!v) return;
  if (f === 'city') weather(v);
  if (f === 'note') { S.notes.unshift(v); S.notes = S.notes.slice(0, 20); store('notes', S.notes); drawPage(); $('#note').focus({preventScroll: true}); }
  if (f === 'rem') { const r = parse(v); if (!r) { i.value = ''; i.placeholder = 'Добавьте время: завтра 9:00'; return; } S.rem.push(r); drawPage(); $('#rem').focus({preventScroll: true}); }
});
const when = t => { const d = new Date(t), days = Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5), m = Math.round((t - Date.now()) / 6e4), h = `${d.getHours()}:${two(d.getMinutes())}`; return m < 1 ? 'сейчас' : m < 60 ? `через ${m} мин` : days === 0 ? h : days === 1 ? 'завтра ' + h : `${d.getDate()}.${two(d.getMonth() + 1)} ${h}`; };
const parse = s => {
  let at = null, m, t = s;
  const U = [[/^мин/, 6e4], [/^ч/, 36e5], [/^д/, 864e5], [/^нед/, 6048e5]];
  if (m = t.match(/через\s+(\d+)?\s*(мин\S*|час\S*|ч\b|дн\S*|день|недел\S*)/i)) at = Date.now() + (+m[1] || 1) * U.find(u => u[0].test(m[2].toLowerCase()))[1];
  else if (m = t.match(/через\s+полчаса/i)) at = Date.now() + 18e5;
  else if (m = t.match(/(послезавтра|завтра|сегодня)?\s*(?:в\s+)?(\d{1,2})[:.](\d{2})/i) || t.match(/(послезавтра|завтра)\s+в\s+(\d{1,2})/i)) { const d = new Date(), a = (m[1] || '').toLowerCase(); if (+m[2] > 23 || +(m[3] || 0) > 59) return null; d.setDate(d.getDate() + (a === 'завтра' ? 1 : a === 'послезавтра' ? 2 : 0)); d.setHours(+m[2], +(m[3] || 0), 0, 0); if (!a && d < new Date()) d.setDate(d.getDate() + 1); at = +d; }
  return at && {at, s: t.replace(m[0], ' ').replace(/\s+/g, ' ').replace(/^[\s,]+|[\s,]+$/g, '') || 'Напоминание'};
};
const WMO = c => c === 0 ? 'Ясно' : c < 3 ? 'Переменная облачность' : c === 3 ? 'Пасмурно' : c < 50 ? 'Туман' : c < 60 ? 'Морось' : c < 70 ? 'Дождь' : c < 80 ? 'Снег' : c < 83 ? 'Ливень' : c < 90 ? 'Снегопад' : 'Гроза';
const weather = async (city, quiet) => {
  try {
    const g = quiet ? {name: 'Мале', latitude: 4.175, longitude: 73.509} : (await (await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=ru&name=' + encodeURIComponent(city))).json()).results?.[0];
    if (!g) { toast('Такой город не нашёлся'); return; }
    const r = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${g.latitude}&longitude=${g.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl&hourly=temperature_2m&daily=sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max&forecast_days=1&forecast_hours=8&wind_speed_unit=ms&timezone=auto`)).json(), c = r.current, d = r.daily, z = x => x?.[0];
    S.w = {live: 1, city: g.name, t: Math.round(c.temperature_2m), f: Math.round(c.apparent_temperature), hum: c.relative_humidity_2m, wind: Math.round(c.wind_speed_10m), dir: c.wind_direction_10m || 0, p: Math.round((c.pressure_msl || 1013) * .750062), uv: Math.round(z(d.uv_index_max) || 0), rain: z(d.precipitation_sum) || 0, prob: z(d.precipitation_probability_max) || 0, rise: (z(d.sunrise) || 'T06:00').split('T')[1], set: (z(d.sunset) || 'T18:00').split('T')[1], text: WMO(c.weather_code), h: r.hourly.temperature_2m.map(Math.round)};
    if (S.open && ['weather', 'home'].includes(S.page)) drawPage(); drawPill();
  } catch { if (!quiet) toast('Погода не загрузилась, показан пример'); }
};
document.addEventListener('copy', () => { const s = String(getSelection()).trim(); if (s) { clip(s.slice(0, 500)); if (!S.open) info('clip', 'Скопировано'); } });

/* наведение, касание, прокрутка */
let tOpen, tShut; const typingIn = () => panel.contains(document.activeElement) && document.activeElement.matches('input[type=text]');
isle.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; S.over = true; clearTimeout(tShut); if (!S.open && !drag) tOpen = setTimeout(() => setOpen(true), 160); });
isle.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; S.over = false; clearTimeout(tOpen); if (!S.away) return; tShut = setTimeout(() => { if (S.open && !typingIn() && !drag) setOpen(false); }, 420); });
addEventListener('pointerdown', e => { if (S.open && S.away && !wrap.contains(e.target)) setOpen(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && S.open) { setOpen(false); pill.focus({preventScroll: true}); } if (S.open && head.contains(e.target) && /^Arrow(Left|Right)$/.test(e.key)) { const i = TABS.findIndex(t => t[0] === S.page), n = (i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length; ACT.tab(TABS[n][0]); $$('[role=tab]', head)[n].focus(); } });
const onScroll = () => {
  const y = scrollY; nav.classList.toggle('on', y > 40);
  if (S.open && !S.over && !typingIn() && Math.abs(y - S.oy) > 90) setOpen(false);
};
addEventListener('scroll', onScroll, {passive: true});
let drag = null, moved = 0;
isle.addEventListener('pointerdown', e => { if (e.button || e.target.closest('input,button:not(.pill)') || S.open && e.pointerType !== 'mouse') return; drag = {id: e.pointerId, x: e.clientX - sp.x.x, y: e.clientY - sp.y.x, sx: e.clientX, sy: e.clientY, vy: 0, t: e.timeStamp, ly: e.clientY}; moved = 0; });
addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;
  if (!moved) { moved = 1; clearTimeout(tOpen); for (const k of ['x', 'y']) { sp[k].k = 1500; sp[k].c = 72; } }
  const lim = Math.max(0, VW() / 2 - sp.w.to / 2 - 8);
  sp.x.go(clamp(e.clientX - drag.x, -lim, lim)); sp.y.go(clamp(e.clientY - drag.y, -60, innerHeight - sp.h.to - 20));
  drag.vy = (e.clientY - drag.ly) / Math.max(1, e.timeStamp - drag.t); drag.ly = e.clientY; drag.t = e.timeStamp;
});
const drop = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (!moved) return; for (const k of ['x', 'y']) { sp[k].k = 260; sp[k].c = 20; } if (sp.y.to < -24 || d.vy < -.9 && sp.y.to < 40) hide(); else { sp.x.go(0); sp.y.go(0); } };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
isle.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);
let tx = null; pages.addEventListener('touchstart', e => { tx = e.touches.length > 1 || e.target.closest('input') ? null : e.touches[0]; }, {passive: true});
pages.addEventListener('touchend', e => { if (!tx) return; const t = e.changedTouches[0], dx = t.clientX - tx.clientX, dy = t.clientY - tx.clientY, i = TABS.findIndex(q => q[0] === S.page), n = TABS[i - Math.sign(dx)]; if (i >= 0 && n && Math.abs(dx) > 48 && Math.abs(dx) > 2 * Math.abs(dy)) ACT.tab(n[0]); });
pill.addEventListener('click', () => setOpen(true)); strip.addEventListener('click', unhide);
bubble.addEventListener('click', () => { S.acts.reverse(); sp.b.x = .2; drawPill(); });
addEventListener('resize', () => { if (S.open) drawPage(); else fit(); });

/* свой файл можно бросить на страницу: дальше имени он не читается */
let fdOn = 0; const hasF = e => [...e.dataTransfer?.types || []].includes('Files');
addEventListener('dragover', e => { if (!hasF(e)) return; e.preventDefault(); if (!fdOn) { S.file = 'ваш файл'; setOpen(true, 'drop'); } clearTimeout(fdOn); fdOn = setTimeout(() => { fdOn = 0; setOpen(false); }, 260); });
addEventListener('drop', e => { if (!hasF(e)) return; e.preventDefault(); clearTimeout(fdOn); fdOn = 0; S.file = e.dataTransfer.files[0]?.name || 'файл'; S.over = false; setOpen(true, 'drop'); });
const fsvg = (n, c) => `<svg viewBox="0 0 48 56"><path d="M7 2h23l13 13v35a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V6a4 4 0 0 1 2-4z" fill="#fff"/><path d="M30 2l13 13H33a3 3 0 0 1-3-3z" fill="#c3d0d8"/><rect x="5" y="32" width="38" height="15" fill="${c}"/><text x="24" y="43.5" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle" font-family="Inter,sans-serif">${n.split('.').pop().slice(0, 4).toUpperCase()}</text></svg>`;
const throwFile = btn => {
  S.file = 'отчёт.docx'; const go = () => { setOpen(true, 'drop'); sp.sy.v -= 1.4; }; if (calm) return go();
  const a = btn.getBoundingClientRect(), g = document.createElement('div'), x = a.left + 40, y = a.top + 10; g.innerHTML = fsvg(S.file, '#2f7ddb'); g.style.cssText = `position:fixed;z-index:29;left:${x}px;top:${y}px;width:52px;pointer-events:none;filter:drop-shadow(0 8px 14px rgba(0,25,45,.35))`; document.body.append(g);
  g.animate([{transform: 'none'}, {transform: `translate(${(VW() / 2 - x) * .7}px,${(20 - y) * .8 - 20}px) rotate(-8deg)`, offset: .62}, {transform: `translate(${VW() / 2 - x - 26}px,${10 - y}px) scale(.4)`, opacity: .2}], {duration: 640, easing: 'cubic-bezier(.4,0,.3,1)'}).finished.then(() => { g.remove(); go(); });
};
const ev = $('#ev');
ev.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const k = b.dataset.do; S.msg = null; if (S.hid) unhide(); if (S.open) setOpen(false);
  if (k === 'music') play(!S.play); if (k === 'msg') message(); if (k === 'timer') { S.mode = 'timer'; startT(15); } if (k === 'mic') mic(); if (k === 'file') throwFile(b); if (k === 'cmd') { S.q = 'таймер 25'; show('cmd'); $('#cmd')?.select(); }
});

/* кадр острова */
let sig = '', secs = 0; const load = [23, 41, 54];
const drawSys = () => load.forEach((v, i) => { $('#s' + i).textContent = i === 2 ? (v * .16).toFixed(1).replace('.', ',') + (VW() > 720 ? ' / 16 ГБ' : ' ГБ') : Math.round(v) + '%'; $('#p' + i).style.width = v + '%'; });
jobs.push((dt, t) => {
  if (S.play && (S.pos += dt) >= TR[S.tr].len) track(1);
  if (S.swRun) S.sw += dt; if (S.rec) S.rec += dt;
  if (S.tm?.run && (S.tm.left -= dt) <= 0) { stopT(); if (S.open && S.away) setOpen(false); info('timer', 'Время вышло', '#ff9f0a'); flash('#ff9f0a'); }
  const s = Object.values(sp), g = s.map(q => q.x).join();
  if (g !== sig || s.some(q => !q.still)) {
    sig = g;
    s.forEach(q => q.step(dt)); const w = Math.max(8, sp.w.x), h = Math.max(8, sp.h.x);
    isle.style.width = w + 'px'; isle.style.height = h + 'px'; isle.style.borderRadius = Math.min(sp.r.x, h / 2) + 'px';
    isle.style.transform = `translate3d(${sp.x.x - w / 2}px,${sp.y.x}px,0) scale(${clamp(sp.sx.x, .8, 1.2)},${clamp(sp.sy.x, .8, 1.2)})`; isle.style.visibility = S.hid && sp.w.still ? 'hidden' : '';
    const b = clamp(sp.b.x, 0, 1.3); bubble.style.transform = `translate3d(${sp.x.x + w / 2 - 38 + 46 * b}px,${sp.y.x}px,0) scale(${.35 + .65 * b})`; bubble.style.opacity = S.open ? 0 : clamp(b * 2.5, 0, 1); bubble.style.pointerEvents = S.open ? 'none' : ''; if (b < .02 && sp.b.to === 0) bubble.hidden = true;
  }
  if (S.play) eqL.forEach((e, i) => e.style.transform = `scaleY(${.18 + .82 * clamp(beat(t + i * .13) * (.7 + .3 * Math.sin(t * 9 + i * 2)), 0, 1)})`);
  if ((secs += dt) < .2) return; secs = 0;
  const now = {music: S.play, msg: S.msg?.h === 60, timer: S.tm, mic: S.mic, file: S.open && S.page === 'drop', cmd: S.open && S.page === 'cmd'}; $$('button', ev).forEach(x => x.classList.toggle('on', !!now[x.dataset.do]));
  if (S.tm || S.swRun) { for (const id of ['#p-num', '#b-num', '#t-num']) { const e = $(id); if (e) num(e, id === '#t-num' ? tNow() : S.tm ? mmss(Math.ceil(Math.max(0, S.tm.left))) : ''); } if (S.tm) { const q = 100 - S.tm.left / S.tm.total * 100; $('#t-ring')?.setAttribute('stroke-dashoffset', q); if (S.mode !== 'sw') $('#t-c')?.setAttribute('stroke-dashoffset', q); } }
  if (S.rec && $('#p-rec')) $('#p-rec').textContent = mmss(S.rec);
  if (S.open && S.page === 'music') { const T = TR[S.tr], r = $('#m-pos'); $('#m-a').textContent = mmss(S.pos); $('#m-b').textContent = '-' + mmss(T.len - S.pos); if (!r.matches(':active')) { r.value = S.pos; r.style.setProperty('--v', S.pos / T.len * 100 + '%'); } $$('#lyr p').forEach((p, i) => p.classList.toggle('on', i === (S.pos / 5 | 0) % T.l.length)); }
});
setInterval(() => {
  $$('[data-clock]').forEach(e => { const c = clock(e.dataset.clock); if (e.textContent !== c) e.textContent = c; });
  S.rem = S.rem.filter(r => { if (r.at > Date.now()) return true; if (!S.open) card('!', '#ff453a', r.s, 'Напоминание, сейчас', 5000); return false; });
  if (S.open && S.page === 'sys') { load.forEach((v, i) => load[i] = clamp(v + (Math.random() - .5) * [14, 10, 1][i], 5, 88)); drawSys(); }
}, 1000);

/* ================= раскладка ================= */
const AR = '^абвгдеёжзийклмнопрстуфхцчшщъыьэюя', AE = '^abcdefghijklmnopqrstuvwxyz', MR = '0789786268929789998988666764000735927877857856788947889556676600037746242373326046457074360222253630238924248535807747856666043384184005571316500070462580731500243000000078363385637066478565360234423530259467776467578889679894455665000144503443003300345603646004014000000046102674307041464021040000000020007857566342605566605126001230373014955867825769877866888356675400014790100410030065552238401023420000008905006112803816808667004030000010683243863480552581054611040206807787412084017056667534162033120720167913568534906008912677336553196156938988747768888867898556576500043647000083007067049394471023110540047945559554806557944668464453076047775734753070876787579644454136602998473485128075469488462235322790367466666066336666267771453665000262450000500060042260514440000001000076142130015025356253350002200001005605007000703000500003000000030000570100850070631740206500001000400036030074009055255330440000000050102600006400800003101004000000001000000000530000000000000000000000001370584460341975640556610615530000019023235404206047220740304364000054000211000000644402335030000000000060512300231135330133700226370000109036556045024456035571044515000053', ME = '098988888967898996899779475837884675736989474989766475676237202730732720753732050781528118707722843767710052974469364832555831765634061986788665635879675998576765761316611700611750726602350873128267701746640764603051884239322802445820657604062776987772325879874799572526250005000400000500030500000854237234603445520464403040894479543904854850466743271886448352801364870252712050985799594836646843488654263866776774636889783978878554774548417702735770776603250310000000100000000300702000996679564826666862677755172974738338816766774489736060984639439902645850877715374766676462624778461888133323560218000701200640121310030773137317803436730572201030640425102500100350005320320954446232401556750565314102551006002501311400001301034';
const K1 = '`qwertyuiop[]asdfghjkl;\'zxcvbnm,.~QWERTYUIOP{}ASDFGHJKL:"ZXCVBNM<>', K2 = 'ёйцукенгшщзхъфывапролджэячсмитьбюЁЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮ';
const SHORT = 'как так что это все где кто там тут или для при мне вас нас был да нет ты он она мы вы the and you yes hi for are was not can but'.split(' ');
const score = (A, M, x) => { x = '^' + x.toLowerCase() + '^'; let s = 0; for (let i = 1; i < x.length; i++) { const a = A.indexOf(x[i - 1]), b = A.indexOf(x[i]); if (a < 0 || b < 0) return -1; const v = +M[a * A.length + b]; s += v || -1.2; } return s / (x.length - 1); };
const never = new Set();
const fix = w => {
  const lat = [...w].every(c => K1.includes(c)), cyr = [...w].every(c => K2.includes(c)); if (!lat && !cyr || never.has(w.toLowerCase())) return null;
  const o = [...w].map(c => lat ? K2[K1.indexOf(c)] : K1[K2.indexOf(c)]).join(''), lo = o.toLowerCase();
  if (SHORT.includes(w.toLowerCase())) return null; if (SHORT.includes(lo)) return o;
  const a = lat ? score(AE, ME, w) : score(AR, MR, w), b = lat ? score(AR, MR, o) : score(AE, ME, o);
  return b > a + 1 && b > 2.6 ? o : null;
};
const flip = w => [...w].map(c => K1.includes(c) ? K2[K1.indexOf(c)] : K2.includes(c) ? K1[K2.indexOf(c)] : c).join('');
const typer = $('#typer'), undoB = $('#undo'); let undo = null, typing = 0;
const fl = $('#flip'), turn = (w, r, tail) => {
  if (calm || typer.scrollWidth > typer.clientWidth) return; const v = typer.value, i = v.length - r.length - tail.length - 1;
  fl.innerHTML = esc(v.slice(0, i)) + [...r].map((c, j) => `<i style="--i:${j}"><u>${esc(w[j])}</u><b>${esc(c)}</b></i>`).join('') + esc(tail); for (const e of $$('i', fl)) { const [a, b] = [...e.children].map(q => q.getBoundingClientRect().width + 'px'); e.style.setProperty('--a', a); e.style.setProperty('--b', b); }
  typer.classList.add('tr');
  clearTimeout(fl.t); fl.t = setTimeout(still, 640 + r.length * 55);
}, still = () => { clearTimeout(fl.t); typer.classList.remove('tr'); fl.textContent = ''; };
const check = () => {
  const v = typer.value; if (!/\s$/.test(v)) return; const m = v.trimEnd().match(/(\S+)$/); if (!m) return;
  let w = m[1], tail = '', r = fix(w); if (!r) { const q = w.match(/^(.*?)([!?.,:;)]+)$/); if (q && q[1]) { r = fix(q[1]); w = q[1]; tail = q[2]; } } if (!r) return;
  typer.value = v.trimEnd().slice(0, -m[1].length) + r + tail + ' '; undo = {v, w}; undoB.hidden = false; turn(w, r, tail); if (S.open) setOpen(false);
  say(`<b>${/[а-яё]/i.test(r) ? 'RU' : 'EN'}</b><span class="mid">${esc(r)}</span>`, clamp(120 + r.length * 10, 170, 320), 0, 3200);
};
const back = () => { if (!undo) return; still(); typer.value = undo.v; never.add(undo.w.toLowerCase()); undo = null; undoB.hidden = true; info('text', 'Больше не исправляю'); };
typer.addEventListener('input', () => { typing++; still(); check(); }); undoB.addEventListener('click', e => { e.stopPropagation(); back(); });
typer.addEventListener('keydown', e => { if (e.key === 'Pause' || e.key === 'Escape') { e.preventDefault(); back(); } });
$('#samples').addEventListener('click', async e => { const b = e.target.closest('button'); if (!b || b === undoB) return; const id = ++typing; never.clear(); undoB.hidden = true; typer.value = ''; still(); for (const c of b.textContent + ' ') { if (id !== typing) return; typer.value += c; check(); await new Promise(r => setTimeout(r, calm ? 0 : c === ' ' ? 420 : 85)); } });

/* ================= внешний вид ================= */
const of = $('#outfits'), tu = $('#tune'), zoo = $('#zoo');
of.innerHTML = Object.entries(SKIN).map(([n, k]) => `<button data-o="${n}" aria-pressed="${n === 'Обычный'}"><span class="of" style='background:${k.bg};color:${k.col};font-family:${FF[k.font]};border-radius:${22 * k.r}px;box-shadow:inset 0 0 0 ${k.bw || 1}px ${k.bc || 'rgba(255,255,255,.16)'}'><canvas data-pet="${k.pet}" width="68" height="50"></canvas><span data-clock>${clock()}</span><small>${right(k)}</small></span>${n}</button>`).join(''); mount(of, {hat: () => false});
const T3 = [['Часы', 'font', [['seg', 'Обычные'], ['Georgia', 'Georgia'], ['Consolas', 'Consolas'], ['Impact', 'Impact']]], ['Форма', 'r', [[1, 'Капсула'], [.5, 'Мягкая'], [.15, 'Строгая']]], ['Обложка', 'cov', [['round', 'Скруглённая'], ['circle', 'Круг'], ['vinyl', 'Пластинка']]], ['Рамка', 'bc', ['', '#7fc4de', '#ff8a3d', '#8cf56b', '#e5383b']]];
const drawTune = () => { tu.innerHTML = T3.map(([n, k, L]) => `<div role="group" aria-label="${n}"><span>${n}</span>${L.map(o => k === 'bc' ? `<button class="c" data-k="bc" data-v="${o}" aria-pressed="${K.bc === o}" aria-label="${o ? 'Рамка ' + o : 'Без рамки'}" style="--c:${o || '#000'}"></button>` : `<button class="o" data-k="${k}" data-v="${o[0]}" aria-pressed="${K[k] === o[0]}"${k === 'font' ? ` style='font-family:${FF[o[0]]}'` : ''}>${o[1]}</button>`).join('')}</div>`).join(''); };
const mc = $('#mc'), macro = $('#macro'), drawMacro = pop => {
  const m = S.acts[0] === 'music', u = mc.offsetHeight / 42;
  mc.style.cssText = `background:${K.bg};color:${K.col};font-family:${FF[K.font]};border-radius:${mc.offsetHeight / 2 * K.r}px;box-shadow:inset 0 0 0 ${K.bw * u}px ${K.bc || 'transparent'},0 ${u * 6}px ${u * 22}px rgba(0,0,0,.6)`; macro.style.setProperty('--mr', K.rim === 'transparent' ? K.bc || '#5b6a75' : K.rim);
  mc.innerHTML = m ? `${cov(28 * u, 7 * u, K.cov)}<span class="mid">${TR[S.tr].t}</span>${eq(5)}` : `<canvas data-pet="${K.pet}"></canvas><span data-clock${K.sec ? '="s"' : ''}>${clock(K.sec)}</span><small>${right(K)}</small>`; mount(mc, {mood: petMood}); eqs();
  if (pop && !calm) mc.animate([{transform: 'scale(1.035,.9)'}, {transform: 'scale(.985,1.05)', offset: .4}, {transform: 'none'}], {duration: 460, easing: 'cubic-bezier(.2,.8,.3,1)'});
};
macro.addEventListener('pointermove', e => { const b = mc.getBoundingClientRect(); mc.style.setProperty('--mx', (e.clientX - b.x) / b.width * 100 + '%'); }, {passive: true}); addEventListener('resize', () => drawMacro()); drawMacro();
const redress = () => { if (S.hid) unhide(); if (S.open) setOpen(false); S.msg = null; head.dataset.p = ''; drawPill(); if (!calm) { sp.sx.v += .8; sp.sy.v -= .8; } drawTune(); drawMacro(1); $$('button', zoo).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === K.pet)); };
of.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; K = {...SKIN[b.dataset.o]}; $$('button', of).forEach(x => x.setAttribute('aria-pressed', x === b)); redress(); });
tu.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const {k, v} = b.dataset; K[k] = k === 'r' ? +v : v; if (k === 'bc') K.bw = v ? 2 : 0; if (k === 'cov' && !S.play) play(true); if (k !== 'cov' && S.acts[0] === 'music') play(false); redress(); $(`[data-k="${k}"][data-v="${v}"]`, tu)?.focus({preventScroll: true}); });
let mood = 'Idle';
zoo.innerHTML = Pets.ALL.map(([k, n]) => `<button data-k="${k}" title="${n}" aria-label="${n}" aria-pressed="${k === K.pet}"><canvas data-pet="${k}" width="208" height="174"></canvas></button>`).join('');
const zs = mount(zoo, {pad: 1, mood: () => mood});
$$('button', zoo).forEach((b, i) => b.addEventListener('click', () => { zs[i].p.emote(); K.pet = b.dataset.k; if (S.acts[0] === 'music') play(false); redress(); say(`<canvas data-pet="${K.pet}" width="68" height="50"></canvas><span class="mid">${b.title}</span>`, clamp(120 + b.title.length * 10, 180, 300)); }));
const hb = $('#hats'); hb.setAttribute('aria-pressed', hats);
$('#moods').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b === hb) { hats = !hats; hb.setAttribute('aria-pressed', hats); return; } mood = b.dataset.m; $$('[data-m]', $('#moods')).forEach(x => x.setAttribute('aria-pressed', x === b)); });
drawTune();

/* ================= виджеты ================= */
const board = $('#board'), dt = o => new Date().toLocaleDateString('ru', o), wcov = (s, f = 'c3.webp') => `<i class="cov" style="width:${s}px;height:${s}px;background-image:url(${f})"></i>`;
const hrs = n => `<div class="hrs">${S.w.h.slice(0, n).map((t, i) => `<span>${i ? two((new Date().getHours() + i) % 24) : 'сейчас'}<b>${t}°</b></span>`).join('')}</div>`;
const face = () => { const d = new Date(), h = d.getHours() % 12 * 30 + d.getMinutes() / 2, m = d.getMinutes() * 6; return `<svg class="face" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="rgba(255,255,255,.1)"/>${Array.from({length: 12}, (_, i) => `<path d="M50 7v${i % 3 ? 4 : 8}" stroke="#fff" stroke-width="${i % 3 ? 1.2 : 2.4}" stroke-linecap="round" transform="rotate(${i * 30} 50 50)"/>`).join('')}<g stroke="#fff" stroke-linecap="round"><path d="M50 50V27" stroke-width="4.5" transform="rotate(${h} 50 50)"/><path d="M50 50V15" stroke-width="3" transform="rotate(${m} 50 50)"/></g><path d="M50 56V13" stroke="#ff7a45" stroke-width="1.2" id="w-sec" transform="rotate(${d.getSeconds() * 6} 50 50)"/><circle cx="50" cy="50" r="2.6" fill="#ff7a45"/></svg>`; };
const WK = {
  'Часы': (c, r) => c === 1 && r === 1 ? face() : c === 1 ? `<div style="height:114px">${face()}</div><div><big data-clock>${clock()}</big><small>${dt({weekday: 'long'})}</small></div>` : r === 1 ? `<div class="rw" style="height:100%"><div style="width:114px">${face()}</div><div><big data-clock>${clock()}</big><small>${dt({day: 'numeric', month: 'long'})}</small></div></div>` : `<div><big class="${c * r > 4 ? 'lg' : ''}" data-clock>${clock()}</big><small style="font-size:17px">${dt({weekday: 'long', day: 'numeric', month: 'long'})}</small></div><div class="rw" style="justify-content:center"><div style="width:${r === 3 ? 270 : 186}px">${face()}</div>${c === 3 ? '<div><small>Киото 16:20</small><small>Лиссабон 07:20</small><small>Мале 12:20</small></div>'.replace(/(Киото|Лиссабон|Мале) [\d:]+/g, (_, n) => `${n} ${new Date().toLocaleTimeString('ru', {hour: '2-digit', minute: '2-digit', timeZone: {'Киото': 'Asia/Tokyo', 'Лиссабон': 'Europe/Lisbon', 'Мале': 'Indian/Maldives'}[n]})}`) : ''}</div>`,
  'Музыка': (c, r) => { const t = TR[2], name = `<div><b>${t.t}</b><small>${t.a}</small></div>`; return r === 1 ? c === 1 ? `${wcov(50)}<div class="cut"><b>${t.t}</b><small>${t.a}</small></div>` : `<div class="rw" style="height:100%">${wcov(112)}${name}</div>` : c === 1 ? `${wcov(114)}${name}<div class="eq" style="--c:${t.c};height:34px;gap:5px">${'<i style="width:6px"></i>'.repeat(10)}</div>` : c === 3 ? `<div class="rw">${wcov(170)}<div>${name}<small style="margin-top:14px">${t.l.slice(0, 3).join('<br>')}</small></div></div><div class="eq" style="--c:${t.c};height:60px;gap:6px">${'<i style="width:7px"></i>'.repeat(33)}</div>` : `${wcov(r === 3 ? 274 : 168)}${name}<div class="eq" style="--c:${t.c};height:44px;gap:5px">${'<i style="width:6px"></i>'.repeat(24)}</div>`; },
  'Погода': (c, r) => { const w = S.w, a = `<div><big class="${c * r > 3 ? 'lg' : ''}">${w.t}°</big><small>${esc(w.city)}</small></div>`; return c === 1 && r === 1 ? a : c === 1 ? `${a}<div><small>${esc(w.text)}</small><small>Ветер ${w.wind} км/ч</small><small>Влажность ${w.hum}%</small></div>` : r === 1 ? `<div class="rw" style="height:100%;justify-content:space-between">${a}${hrs(3)}</div>` : `${a}<small style="font-size:17px">${esc(w.text)}, ощущается ${w.f}°</small>${hrs(c === 3 ? 8 : 5)}${r === 3 ? `<div><small>Ветер ${w.wind} км/ч</small><small>Влажность ${w.hum}%</small></div>` : ''}`; },
  'Календарь': (c, r) => { const d = new Date(), a = `<div><small style="color:#ff8b80;font-weight:600">${dt({weekday: 'long'})}</small><big class="${c * r > 3 ? 'lg' : ''}">${d.getDate()}</big></div>`, ev = [['11:45', 'Созвон с командой'], ['18:30', 'Забрать заказ'], ['20:30', 'Кино у маяка']].map(([t, n]) => `<small style="padding:6px 0"><b>${t}</b> ${n}</small>`); return c * r === 1 ? a : r === 1 ? `<div class="rw" style="height:100%">${a}<div>${ev.slice(0, 2).join('')}</div></div>` : `${a}<div>${ev.slice(0, c * r < 3 ? 2 : 3).join('')}</div>`; }
};
WK['Нагрузка'] = (c, r) => { const g = (v, n, q) => `<svg viewBox="0 0 80 80" width="${c === 1 ? 108 : 84}" fill="none" stroke-width="7" stroke-linecap="round"><path d="M18 64a32 32 0 1 1 44 0" stroke="#fff" stroke-opacity=".22"/><path d="M18 64a32 32 0 1 1 44 0" stroke="${q}" pathLength="100" stroke-dasharray="${v} 200"/><text x="40" y="45" fill="#fff" stroke="none" font-size="17" font-weight="600" text-anchor="middle">${v}%</text><text x="40" y="72" fill="#fff" fill-opacity=".85" stroke="none" font-size="11" text-anchor="middle">${n}</text></svg>`; return c === 1 ? `<div style="display:grid;place-items:center;height:100%">${g(23, 'ЦП', '#5ec8ff')}</div>` : `<div class="rw" style="height:100%;justify-content:space-between;gap:6px">${g(23, 'ЦП', '#5ec8ff')}${g(41, 'Видео', '#34d058')}${g(54, 'ОЗУ', '#d28bff')}</div>`; };
WK['Заметка'] = (c, r) => `<div><b style="font-size:17px">${c === 1 ? 'В дорогу' : 'Взять в дорогу'}</b><small style="margin-top:8px;font-size:15px;line-height:1.5">${c === 1 ? 'Плед<br>Термос<br>Билеты' : 'Плед, термос и билеты.<br>Зарядить наушники.'}</small></div>`;
const WS = [['Погода', '3×2', '2×1', '1×1'], ['Часы', '2×2', '1×1', '2×1'], ['Календарь', '1×2', '2×1', '1×1'], ['Музыка', '2×1', '1×1'], ['Нагрузка', '2×1', '1×1'], ['Заметка', '2×1', '1×1']].map(([k, ...z]) => ({k, z, i: 0}));
let zk = 1; const fill = (w, el) => { const [c, r] = w.z[w.i].split('×').map(Number); el.style.gridArea = `span ${r}/span ${c}`; el.setAttribute('aria-label', `${w.k}, размер ${w.z[w.i]}. Сменить размер`); el.innerHTML = `<div>${WK[w.k](c, r)}</div>`; };
board.innerHTML = WS.map((w, i) => `<button class="wid" data-i="${i}"></button>`).join(''); $$('.wid', board).forEach((el, i) => fill(WS[i], el));
board.addEventListener('click', e => {
  const el = e.target.closest('.wid'); if (!el) return; const L = $$('.wid', board), a = L.map(x => x.getBoundingClientRect()), w = WS[el.dataset.i], top = board.getBoundingClientRect().top; w.i = (w.i + 1) % w.z.length; fill(w, el); weq = $$('.eq i', board); if (calm) return;
  const d = board.getBoundingClientRect().top - top; L.forEach((x, i) => { const b = x.getBoundingClientRect(), p = a[i]; if (p.left !== b.left || p.top !== b.top - d || p.width !== b.width || p.height !== b.height) x.animate([{transformOrigin: '0 0', transform: `translate(${(p.left - b.left) / zk}px,${(p.top - b.top + d) / zk}px) scale(${p.width / b.width},${p.height / b.height})`}, {transformOrigin: '0 0', transform: 'none'}], {duration: 520, easing: 'cubic-bezier(.25,1.25,.4,1)'}); });
});
let weq = $$('.eq i', board); const zoomB = () => { const cols = VW() <= 720 ? 470 : 950; zk = Math.min(1.6, (VW() <= 720 ? VW() - 40 : board.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(board.parentElement).paddingLeft)) / cols); board.style.setProperty('--z', zk); }; zoomB(); addEventListener('resize', zoomB);
watch(board); jobs.push((d, t) => { if (!vis(board) || calm) return; weq.forEach((e, i) => e.style.transform = `scaleY(${.15 + .8 * clamp(beat(t + i * .09) * (.6 + .4 * Math.sin(t * 7 + i * 1.7)), 0, 1)})`); });
setInterval(() => $('#w-sec')?.setAttribute('transform', `rotate(${new Date().getSeconds() * 6} 50 50)`), 1000);

/* ================= текст с экрана и пипетка ================= */
const poster = $('#poster'), sel = $('#sel'), oo = $('#tool-out'), lp = $('#loupe'), lx = lp.getContext('2d'), sw = $('#pick-sw'); let od = null, otext = '', tool = 'text', hex = '', px = null; const im = new Image();
$$('.ptext p', poster).forEach(p => p.innerHTML = p.textContent.split(' ').map(w => `<w>${w}</w>`).join(' '));
const grab = test => { otext = $$('.ptext p', poster).map(p => $$('w', p).filter(w => { const on = test(w, p); w.classList.toggle('on', on); return on; }).map(w => w.textContent).join(' ')).filter(Boolean).join('\n'); oo.textContent = otext || 'Здесь текста нет'; };
const pickAt = (cx, cy) => {
  if (!px) { oo.textContent = 'Пипетка работает на самом сайте'; return; }
  const r = poster.getBoundingClientRect(), k = Math.max(r.width / 1800, r.height / 1012), X = clamp((cx - r.left - (r.width - 1800 * k) * .62) / k, 5, 1794) | 0, Y = clamp((cy - r.top - (r.height - 1012 * k) * .5) / k, 5, 1006) | 0, d = px.getImageData(X, Y, 1, 1).data;
  hex = '#' + [0, 1, 2].map(n => d[n].toString(16).padStart(2, '0')).join('').toUpperCase(); oo.textContent = hex; sw.style.background = hex;
  lx.imageSmoothingEnabled = false; lx.drawImage(px.canvas, X - 5, Y - 5, 11, 11, 0, 0, 132, 132); lx.strokeStyle = '#fff'; lx.lineWidth = 2; lx.strokeRect(60, 60, 12, 12); lp.style.transform = `translate(${cx - r.left - 66}px,${cy - r.top - 66}px)`;
};
const setTool = t => {
  tool = t; $$('#tool button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t)); poster.classList.toggle('color', t === 'color'); lp.hidden = sw.hidden = t !== 'color'; sel.style.display = 'none'; $('.ptext', poster).style.opacity = t === 'color' ? 0 : 1;
  $('#tool-p').textContent = t === 'color' ? 'Проведите по картинке. Клик скопирует цвет точки.' : 'Обведите надпись на афише мышью или нажмите на строку.';
  if (t === 'text') { const l = $$('.ptext p', poster); grab((w, p) => p === l[2] || p === l[3]); } else { const r = poster.getBoundingClientRect(); pickAt(r.left + r.width * .6, r.top + r.height * .3); }
};
im.onload = () => { const c = document.createElement('canvas'); c.width = 1800; c.height = 1012; const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(im, 0, 0, 1800, 1012); try { x.getImageData(0, 0, 1, 1); px = x; } catch {} if (tool === 'color') setTool('color'); }; im.src = 'city.webp';
$('#tool').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setTool(b.dataset.t); });
poster.addEventListener('pointerdown', e => { if (tool === 'color') return pickAt(e.clientX, e.clientY); const p = e.target.closest('p'); if (e.pointerType !== 'mouse') { od = {tap: p}; return; } od = {x: e.clientX, y: e.clientY, r: poster.getBoundingClientRect(), p}; poster.setPointerCapture(e.pointerId); });
poster.addEventListener('pointermove', e => { if (tool === 'color') return pickAt(e.clientX, e.clientY); if (!od || !od.r) return; const {r} = od, x = clamp(e.clientX, r.left, r.right), y = clamp(e.clientY, r.top, r.bottom), a = {l: Math.min(od.x, x), t: Math.min(od.y, y), R: Math.max(od.x, x), b: Math.max(od.y, y)}; od.a = a; sel.style.cssText = `display:block;left:${a.l - r.left}px;top:${a.t - r.top}px;width:${a.R - a.l}px;height:${a.b - a.t}px`; grab(w => { const q = w.getBoundingClientRect(), W = Math.min(q.right, a.R) - Math.max(q.left, a.l), H = Math.min(q.bottom, a.b) - Math.max(q.top, a.t); return W > 0 && H > 0 && W * H > q.width * q.height * .4; }); });
poster.addEventListener('pointerup', () => { if (tool === 'color') { if (hex) copy(hex); return; } if (!od) return; const {a, p, tap} = od; od = null; const q = tap || !a || a.R - a.l < 8 && a.b - a.t < 8 ? tap || p : 0; if (q) { sel.style.display = 'none'; grab((w, x) => x === q); } if (otext && (a || q)) copy(otext); });
poster.addEventListener('pointercancel', () => od = null);
$('#tool-copy').addEventListener('click', () => { const s = tool === 'color' ? hex : otext; if (s) copy(s); }); setTool('text');

/* ================= весь список ================= */
const F = {
  'Остров': [['Открывается наведением или кликом', '@home'], ['Переносится мышью, прячется движением вверх'], ['Пружинит одинаково на 60 и 144 Гц', '#glass'], ['Жидкое стекло, которое преломляет обои', '#glass'], ['Две активности сразу', '#events'], ['Живёт сверху, сбоку экрана или в панели задач'], ['Свой размер и порядок вкладок'], ['Клики проходят сквозь всё, кроме самого острова'], ['Переезжает на монитор, где курсор']],
  'Музыка': [['Любой плеер: Spotify, Яндекс Музыка, браузеры, Apple Music, AIMP', '@music'], ['Текст песни строка за строкой', '@music'], ['Перемотка, повтор, избранное', '@music'], ['Таймер сна до конца трека или на 15–90 минут'], ['Громкость отдельно для каждой программы'], ['Колонки и наушники одним нажатием', '@sys'], ['Полоски в такт цвета обложки', '#events']],
  'Время и дела': [['Таймер, помодоро и секундомер', '@timer'], ['Будильники с повтором и "Отложить"'], ['Напоминания обычными словами', '@cal'], ['Календари Google, Outlook и Яндекс по ссылке ICS'], ['Вход в звонок прямо из напоминания'], ['Утренняя и вечерняя карточки'], ['Заметки', '@notes'], ['Погода по часам, ветер, УФ и осадки', '@weather']],
  'Экран и текст': [['Снимок области и всего экрана, редактор с пером', '@home'], ['Текст с картинки, перевод, QR-коды', '#tools'], ['Пипетка', '#tools'], ['Запись экрана', '@home'], ['Буфер обмена: 30 последних текстов, картинок и файлов', '@clip'], ['Пароли из менеджеров паролей в историю не попадают'], ['Раскладка исправляется после пробела', '#layout'], ['Регистр, транслит и очистка текста', '@text'], ['Командная строка по Alt+Space', '@cmd']],
  'Файлы': [['Поделиться, сжать или сменить формат', '@drop'], ['Полка для временных файлов', '@shelf'], ['Загрузки со скоростью и временем'], ['Копирование и распаковка видны кольцом']],
  'Уведомления': [['Telegram, Discord, Viber и другие', '#events'], ['Край острова светится цветом программы', '#events'], ['Правила: свой цвет, без текста, не показывать'], ['Точки микрофона и камеры', '#events'], ['Режим "Не беспокоить" с отсчётом', '@sys'], ['Звонок Discord отдельным островком'], ['Заряд наушников и мышей']],
  'Внешний вид': [['Каждая часть острова меняется по Alt+клику', '#look'], ['Образы по программе или по времени', '#look'], ['12 тем, галерея и свои темы одной строкой'], ['Живые сцены: сакура, закат, листопад, северное сияние'], ['Снег, гирлянда и шапки с 1 декабря по 14 января'], ['40 персонажей и 7 эмоций', '#look'], ['Своя строка с погодой, песней, встречей']],
  'Рабочий стол': [['Больше 30 виджетов в шести размерах', '#widgets'], ['Стекло виджетов работает и на живых обоях'], ['Виджет-папка для программ и файлов'], ['Значки прячутся одной кнопкой'], ['Любимые программы внизу острова']],
  'Система и игры': [['Процессор, видеокарта, память, температуры', '@sys'], ['FPS и нагрузка в играх'], ['Сам прячется в играх и полноэкранном видео'], ['Wi-Fi, Bluetooth, VPN, сон и выключение'], ['Облегчённая графика для слабых ПК']],
  'ИИ': [['Чат с Claude, Gemini, DeepSeek и ещё шестью нейросетями'], ['Запросы Claude Code и Codex: разрешить или запретить прямо на острове'], ['Персонаж печатает, пока вы пишете в чат']]
};
const list = $('#list'), find = $('#find'), small = matchMedia('(max-width:720px)'); small.addEventListener('change', () => drawList());
const drawList = () => { const q = find.value.trim().toLowerCase().replace(/ё/g, 'е'), H = Object.entries(F).map(([g, L]) => { const M = L.filter(([t]) => !q || (g + ' ' + t).toLowerCase().replace(/ё/g, 'е').includes(q)); return M.length ? `<details${q ? ' open' : ''}><summary>${g}</summary><ul>${M.map(([t, h]) => `<li>${!h ? t : h[0] === '#' ? `<a href="${h}">${t}</a>` : `<button data-tab="${h.slice(1)}">${t}</button>`}</li>`).join('')}</ul></details>` : ''; }).join(''); list.innerHTML = H; $('#none').hidden = !!H; };
find.addEventListener('input', drawList); drawList();
list.addEventListener('click', e => { const k = e.target.closest('[data-tab]')?.dataset.tab; if (!k) return; if (k === 'text' || k === 'shelf') S.clipTab = k; else if (k === 'clip') S.clipTab = 'hist'; if (k === 'drop') S.file = 'отчёт.docx'; show(k === 'text' || k === 'shelf' ? 'clip' : k); });

/* ================= Atoll Lite ================= */
const cov1 = s => wcov(s, 'c2.webp'), lt = $('#lt'), scene = $('.lt-pin'), L = {m: 'music', play: true, pos: 85, vol: 45, tm: {left: 1498, run: true}, files: [['отчёт.docx', '#2f7ddb'], ['закат.png', '#ff7a45'], ['видео.mp4', '#7a5af5']]}; let ltT;
const mini = (h, w, H = 44, ms) => { lt.className = 'lt'; lt.style.setProperty('--w', w + 'px'); lt.style.setProperty('--h', H + 'px'); lt.style.setProperty('--r', H / 2 + 'px'); lt.innerHTML = `<button class="lt-c" data-l="open" aria-label="Открыть остров Lite">${h}</button>`; clearTimeout(ltT); if (ms) ltT = setTimeout(() => ltShow(ms[1]), ms[0]); };
const full = (h, warm) => { const w = Math.min(480, scene.clientWidth - 20); lt.className = 'lt' + (warm ? ' warm' : ''); lt.innerHTML = `<div class="lt-p">${h}</div>`; lt.style.setProperty('--w', w + 'px'); lt.style.setProperty('--h', lt.firstChild.offsetHeight + 'px'); lt.style.setProperty('--r', '38px'); clearTimeout(ltT); };
const ltEq = '<span class="eq" style="--c:#f0a3cf"><i></i><i></i><i></i><i></i></span>', b = (l, i, n, c = '') => `<button class="${c}" data-l="${l}" aria-label="${n}">${ic(i)}</button>`;
const ltNav = m => `<div class="lt-n">${[['home', 'Главная'], ['timer', 'Таймер'], ['tray', 'Лоток ' + L.files.length]].map(([k, n]) => `<button data-l="${k}" aria-pressed="${k === m}">${n}</button>`).join('')}<span class="xs">${ic('bat')}80%</span></div>`;
const LV = {
  mini: () => mini(`${cov1(28)}<span class="mid" data-clock>${clock()}</span>${ltEq}`, 250),
  music: () => full(`<div class="lt-m">${cov1(84).replace('"cov"', '"cov lt-cv"')}<div><b>${TR[1].t}</b><span>${TR[1].a}</span></div>${ltEq}</div><div class="bar"><span id="lt-a">${mmss(L.pos)}</span><input type="range" id="lt-pos" min="0" max="${TR[1].len}" value="${L.pos | 0}" aria-label="Перемотка" style="--on:#f0a3cf;--v:${L.pos / TR[1].len * 100}%"><span id="lt-e">-${mmss(TR[1].len - L.pos)}</span></div><div class="lt-k">${b('vol', 'spk', 'Громкость', 's')}<i></i>${b('rw', 'rw', 'Назад')}${b('pp', L.play ? 'pz' : 'pl', 'Играть или пауза', 'p')}${b('ff', 'ff', 'Дальше')}<i></i>${b('tray', 'tray', 'Лоток', 's')}</div>`, 1),
  home: () => { const d = new Date(), m = new Date(d - ((d.getDay() + 6) % 7) * 864e5); full(`${ltNav('home')}<div class="lt-h"><big data-clock>${clock()}</big><div class="wk">${['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'].map(x => `<span>${x}</span>`).join('')}${Array.from({length: 7}, (_, i) => { const x = new Date(+m + i * 864e5); return `<b class="${x.toDateString() === d.toDateString() ? 'td' : ''}">${x.getDate()}</b>`; }).join('')}</div></div><div class="lt-e"><i>${ic('cal')}</i><div>Планёрка команды<small>через 25 мин</small></div><button data-l="join">Войти</button></div>`); },
  timer: () => full(`${ltNav('timer')}<div class="lt-h"><div><big id="lt-n">${mmss(L.tm.left)}</big><small style="display:block;color:var(--soft);font-weight:400">Таймер</small></div><div class="lt-b"><button class="w" data-l="add">+1 мин</button><button class="o" data-l="tp" aria-label="Пауза или дальше">${ic(L.tm.run ? 'pz' : 'pl')}</button><button data-l="ts" aria-label="Сбросить таймер">${ic('stop')}</button></div></div>`),
  tray: () => full(`${ltNav('tray')}<div class="lt-f">${L.files.map(([n, c]) => `<span>${fsvg(n, c)}${n}</span>`).join('')}${L.files.length < 5 ? '<button data-l="put">Положить<br>файл</button>' : ''}</div>`),
  cmd: () => runCmd()
};
const ltShow = m => { if (m !== 'mini') L.m = m; $('#lt-cmd').hidden = m !== 'cmd'; $$('#lt-seg button').forEach(x => x.setAttribute('aria-pressed', x.dataset.l === m)); LV[m](); };
const runCmd = () => { const v = $('#lt-in').value, g = k => v.match(new RegExp(`--${k}\\s+(?:"([^"]*)"|(\\S+))`)), s = g('say'), t = g('text'), p = g('progress'), n = p && clamp(parseInt(p[1] ?? p[2]) || 0, 0, 100); if (!s) { toast('Нужен параметр --say "Название"'); return; } mini(`<span style="color:#ff9f0a;display:grid">${ic('gear')}</span><span class="tx">${esc(s[1] ?? s[2])}<small>${t ? esc(t[1] ?? t[2]) : ''}</small></span>${p ? `<span class="tr"><i style="width:${n}%;--on:#ff9f0a"></i></span><span>${n}%</span>` : ''}`, Math.min(360, scene.clientWidth - 20), 56); };
const LA = {
  open: () => ltShow(L.m === 'cmd' ? 'music' : L.m), pp: () => { L.play = !L.play; LV.music(); }, rw: () => { L.pos = 0; LV.music(); }, ff: () => { L.pos = Math.min(TR[1].len - 1, L.pos + 30); LV.music(); }, vol: () => { L.vol = L.vol >= 90 ? 15 : L.vol + 15; mini(`${ic('spk')}<span class="tr"><i style="width:${L.vol}%"></i></span><span>${L.vol}%</span>`, 280, 44, [1500, 'music']); },
  join: () => mini(`<span style="color:#30d158;display:grid">${ic('cam')}</span><span class="mid">Открываю звонок</span>`, 260, 44, [1800, 'home']), add: () => { L.tm.left += 60; LV.timer(); }, tp: () => { L.tm.run = !L.tm.run; LV.timer(); }, ts: () => { L.tm = {left: 1500, run: false}; LV.timer(); }, put: () => { L.files.push([['заметки.txt', '#5a6b7a'], ['песня.mp3', '#e0457b']][L.files.length - 3]); LV.tray(); }
};
lt.addEventListener('click', e => { const x = e.target.closest('[data-l]'); if (x) { const k = x.dataset.l; LA[k] ? LA[k]() : ltShow(k); } else if (!e.target.closest('input')) ltShow('mini'); });
lt.addEventListener('input', e => { if (e.target.id !== 'lt-pos') return; L.pos = +e.target.value; e.target.style.setProperty('--v', L.pos / TR[1].len * 100 + '%'); });
$('#lt-seg').addEventListener('click', e => { const x = e.target.closest('button'); if (x) ltShow(x.dataset.l); });
$('#lt-cmd').addEventListener('submit', e => { e.preventDefault(); runCmd(); });
watch(scene); jobs.push((dt, t) => { if (!vis(scene)) return; if (L.play) { L.pos = (L.pos + dt) % TR[1].len; $$('.eq i', lt).forEach((e, i) => e.style.transform = calm ? 'scaleY(.6)' : `scaleY(${.25 + .75 * clamp(beat(t + i * .15) * (.7 + .3 * Math.sin(t * 8 + i * 2)), 0, 1)})`); } if (L.tm.run && L.tm.left > 0) L.tm.left -= dt; });
setInterval(() => { if (!vis(scene)) return; const r = $('#lt-pos'), n = $('#lt-n'); if (n) n.textContent = mmss(L.tm.left); if (r && !r.matches(':active')) { r.value = L.pos; r.style.setProperty('--v', L.pos / TR[1].len * 100 + '%'); $('#lt-a').textContent = mmss(L.pos); $('#lt-e').textContent = '-' + mmss(TR[1].len - L.pos); } }, 500);
let sw0 = 0; new ResizeObserver(() => { if (scene.clientWidth !== sw0) { sw0 = scene.clientWidth; ltShow(L.m); } }).observe(scene);

/* ================= установка ================= */
const phone = /Android|iPhone|iPad|Mobile/.test(navigator.userAgent); if (phone) { $('#onphone').hidden = false; const h = $('.hero [data-get=setup]'); h.removeAttribute('data-get'); h.href = '#install'; h.textContent = 'Отправить ссылку на ПК'; h.nextElementSibling.textContent = 'Atoll ставится на Windows'; h.addEventListener('click', e => { e.preventDefault(); $('#send').click(); }); }
$('#send').addEventListener('click', async () => { const u = location.href.split('#')[0]; if (navigator.share) try { await navigator.share({title: 'Atoll для Windows', url: u}); return; } catch (e) { if (e.name === 'AbortError') return; } copy(u); });
$('#ss-more').onclick = () => { $('#ss-2').hidden = $('#ss-run').hidden = false; $('#ss-more').hidden = true; $('#ss-cap').textContent = 'Теперь видна кнопка "Выполнить в любом случае". Её и нажимайте.'; };
$('#ss-run').onclick = () => { $('#ss-cap').textContent = 'Верно. В настоящем окне после этого начнётся установка.'; }; $('#ss-no').onclick = () => { $('#ss-cap').textContent = 'Эта кнопка закроет окно, и установка не начнётся.'; };
const put = (k, v) => $$(`[data-v=${k}]`).forEach(e => e.textContent = v);
const gh = async (path, key) => { try { const c = JSON.parse(sessionStorage.getItem(key)); if (c) return c; } catch {} const r = await fetch('https://api.github.com/repos/' + REPO + path); if (!r.ok) throw 0; return r.json(); };
gh('/releases/latest', 'rel').then(j => {
  const d = j.a ? j : {v: j.tag_name.replace(/^v/, ''), at: j.published_at, a: j.assets.map(a => [a.name, a.size, a.browser_download_url])}; try { sessionStorage.setItem('rel', JSON.stringify(d)); } catch {}
  const f = q => d.a.find(a => q.test(a[0])), s = f(/setup\.exe$/i), z = f(/\.zip$/i); if (!s) return;
  put('ver', d.v); put('size', Math.round(s[1] / 1e6) + ' МБ'); put('date', new Date(d.at).toLocaleDateString('ru', {day: 'numeric', month: 'long', year: 'numeric'}).replace(' г.', '')); $$('[data-get=setup]').forEach(a => a.href = s[2]); if (z) $$('[data-get=zip]').forEach(a => a.href = z[2]);
}).catch(() => {});
gh('', 'repo').then(j => { const n = j.n || j.stargazers_count; if (n) { put('stars', n.toLocaleString('ru')); try { sessionStorage.setItem('repo', JSON.stringify({n})); } catch {} } }).catch(() => {});
$$('[data-date]').forEach(e => e.textContent = dt({weekday: 'long', day: 'numeric', month: 'long'})); $$('[data-clock]').forEach(e => e.textContent = clock(e.dataset.clock));

$('#cap-a').innerHTML = `<canvas data-pet="fox"></canvas><span data-clock>${clock()}</span><small>29°</small>`; $('#cap-l').classList.add('l'); $('#cap-l').innerHTML = `<span data-clock>${clock()}</span>${ic('cal')}`; mount($('#cap-a'), {hat: () => false});

/* ленту вкладок можно тащить мышью */
const st = $('#shots'), sx = new Spring(0, 120, 21); let sg = null, slide = false;
st.addEventListener('dragstart', e => e.preventDefault());
st.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button || e.offsetY > st.clientHeight) return; slide = false; sg = {x: e.clientX, l: st.scrollLeft, v: 0, t: e.timeStamp, px: e.clientX}; st.setPointerCapture(e.pointerId); st.classList.add('drag'); });
st.addEventListener('pointermove', e => { if (!sg) return; const q = Math.max(1, e.timeStamp - sg.t); sg.v = sg.v * .6 + (sg.px - e.clientX) / q * 400; sg.px = e.clientX; sg.t = e.timeStamp; st.scrollLeft = sg.l + sg.x - e.clientX; });
const letGo = e => {
  if (!sg) return; const v = e.timeStamp - sg.t > 90 ? 0 : sg.v, far = st.scrollWidth - st.clientWidth, base = st.firstElementChild.offsetLeft, to = clamp(st.scrollLeft + v * .32, 0, far); st.classList.remove('drag');
  const stops = [...$$('figure', st).map(f => Math.min(far, f.offsetLeft - base)), far]; if (Math.abs(sg.x - sg.px) > 4) { sx.x = st.scrollLeft; sx.v = v; sx.go(stops.reduce((a, b) => Math.abs(b - to) < Math.abs(a - to) ? b : a)); if (calm) st.scrollLeft = sx.to; else slide = true; } sg = null;
};
st.addEventListener('pointerup', letGo); st.addEventListener('pointercancel', letGo); st.addEventListener('wheel', () => slide = false, {passive: true});
jobs.push(d => { if (!slide) return; sx.step(d); st.scrollLeft = sx.x; if (sx.still) slide = false; });

/* рамка кадра раскрывается вместе с прокруткой, меню темнеет над тёмным */
const grows = $$('.grow').map(e => [e, e.closest('section'), -1]), dark = $$('[data-tone]'), seas = $$('.trip');
const frame = () => {
  const H = innerHeight; if (!calm) for (const g of grows) { const k = clamp((H * .95 - g[1].getBoundingClientRect().top) / (H * .7), 0, 1), e = k * k * (3 - 2 * k); if (e !== g[2]) g[0].style.setProperty('--e', g[2] = e); }
  nav.classList.toggle('sea', seas.some(s => { const r = s.getBoundingClientRect(); return r.top <= 28 && r.bottom > innerHeight * (document.documentElement.classList.contains('w3') ? 1.04 : .06); })); nav.classList.toggle('dk', dark.some(s => { const r = s.getBoundingClientRect(); return r.top <= 28 && r.bottom > 28; }));
};
addEventListener('scroll', frame, {passive: true}); addEventListener('resize', frame); frame();

/* запуск */
window.AtollSite = {ride: rideTo, openIsle: () => setOpen(true, 'home'), play, message, reveal: () => {}, Spring, jobs, vis, watch, mount, calm, mouse, clamp, ic, hats: () => hats, mood: () => mood,
  state: () => ({K, TR: TR[S.tr], clock: clock(), play: S.play}), setPet: k => $(`[data-k="${k}"]`, zoo).click(), tap: k => ({play: () => play(!S.play), next: () => track(1), prev: () => track(-1)})[k]()};
S.away = true; drawPill(); setOpen(false); onScroll();
requestAnimationFrame(t => { last = t; loop(t); });
}
