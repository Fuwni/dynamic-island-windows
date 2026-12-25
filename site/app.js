{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), two = n => String(n).padStart(2, '0'), mmss = s => `${s / 60 | 0}:${two(s % 60 | 0)}`;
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
  swap: '<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>', down: '<path d="M7 10l5 5 5-5"/>', cam: '<rect x="3.5" y="7" width="12" height="10" rx="2.5"/><path d="M15.5 11l5-3v8l-5-3"/>', tray: '<path d="M4 13l2.5-7.5h11L20 13v5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18zM4 13h4.5l1.5 2.5h4l1.5-2.5H20"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 4v2.5M12 17.5V20M4 12h2.5M17.5 12H20M6.3 6.3l1.8 1.8M15.9 15.9l1.8 1.8M17.7 6.3l-1.8 1.8M8.1 15.9l-1.8 1.8"/>'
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
const jobs = []; let last = 0;
const loop = t => { const dt = Math.min(.1, (t - last) / 1000); last = t; for (const j of jobs) j(dt, t / 1000); requestAnimationFrame(loop); };
const seen = new Map(), eye = new IntersectionObserver(l => l.forEach(e => seen.set(e.target, e.isIntersecting)), {rootMargin: '80px'});
const watch = el => { seen.set(el, false); eye.observe(el); }, vis = el => seen.get(el);
const beat = t => Math.abs(Math.sin(t * 5.6)) ** 5 * .8 + Math.abs(Math.sin(t * 2.8 + .6)) ** 9 * .5;
const mouse = {x: innerWidth * .7, y: innerHeight * .7};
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

/* ================= остров на первом экране ================= */
const desk = $('#top'), wrap = $('#wrap'), isle = $('#isle'), pill = $('#pill'), panel = $('#panel'), head = $('#head'), pages = $('#pages'), bubble = $('#bubble'), strip = $('#strip');
const TR = [
  {t: 'Прибой', a: 'Северный берег', len: 204, bg: 'wall-day.webp', p: '92% 48%', c: '#5fd8d3', l: ['Волна считает камни', 'Маяк молчит с утра', 'Останься до прилива', 'Нам некуда пора']},
  {t: 'Лагуна в полночь', a: 'Тихий эфир', len: 178, bg: 'wall-night.webp', p: '12% 40%', c: '#59b9ff', l: ['Вода темнее неба', 'И звёзды под веслом', 'Плывём не зная, где мы', 'И хорошо вдвоём']},
  {t: 'Последний паром', a: 'Причал №4', len: 231, bg: 'wall-dusk.webp', p: '88% 72%', c: '#ff9b76', l: ['Закат уходит в воду', 'Билет в один конец', 'Огни на том причале', 'И чай на дне небес']}
];
const S = {open: true, pin: false, page: 'home', play: false, tr: 0, pos: 64, like: {}, vol: 70, src: 'Spotify', sleep: '', sleepAt: 0, tm: null, acts: [], msg: null, mic: false, dnd: false, out: 'Колонки', light: false, hid: false, used: false,
  clips: ['https://t.me/atollisland', '#2BA6B0', 'Причал №4, вход со двора'], notes: store('notes') || ['Купить плед и термос'], rem: [{at: Date.now() + 25 * 6e4, s: 'Созвон с командой'}],
  w: {city: 'Мале', t: 29, f: 33, hum: 78, wind: 14, text: 'Переменная облачность', h: [29, 30, 30, 29, 28, 28, 27, 27]}};
const cov = (s, r = 8) => `<i class="cov" style="width:${s}px;height:${s}px;border-radius:${r}px;background:url(${TR[S.tr].bg}) ${TR[S.tr].p}/${s * 9}px"></i>`;
const eq = n => `<span class="eq" style="--c:${TR[S.tr].c}">${'<i></i>'.repeat(n)}</span>`;
const sp = {w: new Spring(12), h: new Spring(12, 300, 22), r: new Spring(6, 322, 36), x: new Spring(0, 560, 38), y: new Spring(0, 560, 38), sx: new Spring(1, 420, 12, .002), sy: new Spring(1, 420, 12, .002), b: new Spring(0, 246, 17, .004)};

const TABS = [['home', 'Главная'], ['music', 'Музыка'], ['weather', 'Погода'], ['timer', 'Таймер'], ['clip', 'Буфер'], ['notes', 'Заметки'], ['cal', 'Календарь'], ['sys', 'Система']];
const PW = {home: 580, music: 600, weather: 580, timer: 500, clip: 500, notes: 500, cal: 560, sys: 540, drop: 480};
const nowPlaying = () => `<div class="t now">${cov(44, 11)}<div><b>${TR[S.tr].t}</b><span>${TR[S.tr].a}</span></div><span class="ctl"><button data-a="prev" aria-label="Назад">${ic('prev')}</button><button data-a="play" aria-label="Играть или пауза">${ic(S.play ? 'pause' : 'play')}</button><button data-a="next" aria-label="Дальше">${ic('next')}</button></span></div>`;
const P = {
  home: () => `<div class="qk">${[['shot', 'shot', 'Снимок', '#2f8dff'], ['jump:ocr', 'text', 'Текст с экрана', '#ff9f2e'], ['jump:pick', 'drop', 'Пипетка', '#ff5c8a'], ['light', 'sun', 'Тема', '#ffd04a', S.light], ['out', 'out', S.out, '#4ccf7a'], ['dnd', 'moon', 'Не беспокоить', '#a58bff', S.dnd]]
    .map(([a, i, n, c, on]) => `<button data-a="${a}" style="--c:${c}" aria-label="${n}"${on === undefined ? '' : ` aria-pressed="${on}"`}><i>${ic(i)}</i>${n}</button>`).join('')}</div>
    <div class="duo">${nowPlaying()}<button class="t now we-t" data-a="tab:weather" style="text-align:left"><b style="font-size:26px">${S.w.t}°</b><div><b>${esc(S.w.city)}</b><span>${esc(S.w.text)}</span></div></button></div>`,
  music: () => { const t = TR[S.tr]; return `<div class="mus"><div class="t"><div class="now">${cov(64, 14)}<div><b style="font-size:17px">${t.t}</b><span>${t.a}</span><button class="src" data-a="src" aria-label="Выбрать плеер">${S.src}${ic('down')}</button></div></div>
    <div class="bar"><span id="m-a">${mmss(S.pos)}</span><input type="range" id="m-pos" min="0" max="${t.len}" value="${S.pos | 0}" aria-label="Перемотка" style="--v:${S.pos / t.len * 100}%;--on:${t.c}"><span id="m-b">−${mmss(t.len - S.pos)}</span></div>
    <div class="ctl"><button data-a="like" aria-label="В избранное" aria-pressed="${!!S.like[S.tr]}">${ic(S.like[S.tr] ? 'hearted' : 'heart')}</button><button data-a="prev" aria-label="Назад">${ic('prev')}</button><button class="big-play" data-a="play" aria-label="Играть или пауза">${ic(S.play ? 'pause' : 'play')}</button><button data-a="next" aria-label="Дальше">${ic('next')}</button><button data-a="sleep" aria-label="Таймер сна" aria-pressed="${!!S.sleep}">${ic('moon')}</button></div>
    <div class="hint" id="m-s">${S.sleep ? 'Таймер сна: ' + S.sleep : 'Луна — таймер сна'}</div></div><div class="t lyr" id="lyr">${t.l.map(x => `<p>${x}</p>`).join('')}</div></div>`; },
  weather: () => { const w = S.w, lo = Math.min(...w.h), hi = Math.max(...w.h), h0 = new Date().getHours(); return `<div class="we"><div class="t"><strong>${w.t}°</strong><p style="font-weight:600;margin-top:6px">${esc(w.city)}</p><p style="color:var(--soft);font-size:14px">${esc(w.text)}</p></div><div class="t"><div class="hrs">${w.h.map((t, i) => `<span>${i ? two((h0 + i) % 24) : 'сейчас'}<b>${t}°</b><i style="height:${10 + (hi > lo ? (t - lo) / (hi - lo) : .5) * 26}px"></i></span>`).slice(0, 7).join('')}</div><p class="dl"><span>Ощущается ${w.f}°</span><span>Влажность ${w.hum}%</span><span>Ветер ${w.wind} км/ч</span></p></div></div><form data-f="city" style="margin-top:10px"><input type="text" id="city" maxlength="60" placeholder="Впишите свой город и нажмите Enter" aria-label="Город" autocomplete="off"></form>`; },
  timer: () => S.tm ? `<div class="t tm"><span class="num" id="t-num"></span><button class="act go" data-a="tpause">${S.tm.run ? 'Пауза' : 'Дальше'}</button><button class="act stop" data-a="tstop">Стоп</button></div><div class="prs"><button data-a="tadd:60">+1 мин</button><button data-a="tadd:300">+5 мин</button></div>`
    : `<div class="t tm"><span class="num" id="t-num"></span></div><div class="prs"><button data-a="t:15">15 с</button><button data-a="t:60">1 мин</button><button data-a="t:300">5 мин</button><button data-a="t:600">10 мин</button><button data-a="t:1500">Помодоро 25</button></div>`,
  clip: () => `<div class="cl">${S.clips.map((c, i) => `<button data-a="copy:${i}">${/^#[0-9a-f]{6}$/i.test(c) ? `<i style="background:${c}"></i>` : ''}<span>${esc(c)}</span><small>${i ? '' : 'последнее'}</small></button>`).join('')}</div><p class="hint">Скопируйте любой текст на странице — он появится здесь.</p>`,
  notes: () => `<form data-f="note"><input type="text" id="note" maxlength="300" placeholder="Новая заметка, Enter — сохранить" aria-label="Новая заметка" autocomplete="off"></form><div class="cl" style="margin-top:8px">${S.notes.map((n, i) => `<div><span>${esc(n)}</span><button data-a="ndel:${i}" aria-label="Удалить" style="width:44px;background:none;justify-content:center;padding:0">×</button></div>`).join('')}</div>`,
  cal: () => { const d = new Date(), y = d.getFullYear(), m = d.getMonth(), f = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(); return `<div class="duo cal2"><div class="t cal we-t">${['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'].map(x => `<span>${x}</span>`).join('')}${'<b></b>'.repeat(f)}${Array.from({length: n}, (_, i) => `<b class="${i + 1 === d.getDate() ? 'td' : ''}">${i + 1}</b>`).join('')}</div><div><form data-f="rem"><input type="text" id="rem" maxlength="120" placeholder="Позвонить маме через 20 мин" aria-label="Напоминание словами" autocomplete="off"></form><div class="cl" style="margin-top:8px;max-height:132px">${S.rem.sort((a, b) => a.at - b.at).map(r => `<div><span>${esc(r.s)}</span><small>${when(r.at)}</small></div>`).join('')}</div></div></div>`; },
  sys: () => `<div class="sys">${['Процессор', 'Видеокарта', 'Память'].map((n, i) => `<div class="t"><span>${n}</span><b id="s${i}"></b><svg viewBox="0 0 100 38" preserveAspectRatio="none"><polyline id="p${i}" fill="none" stroke="${['#5fd8d3', '#ff9b76', '#a58bff'][i]}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg></div>`).join('')}</div><div class="prs"><button data-a="out">Звук: ${S.out}</button><button data-a="dnd">${S.dnd ? 'Не беспокоить: ещё 30 мин' : 'Не беспокоить 30 мин'}</button><button data-a="mic">${S.mic ? 'Микрофон включён' : 'Микрофон выключен'}</button></div><p class="hint">Нагрузка показана для примера.</p>`,
  drop: () => `<div class="drop3"><button data-a="fshare">${ic('share')}Поделиться</button><button data-a="fzip">${ic('zip')}Сжать в ZIP</button><button data-a="fconv">${ic('swap')}${/png$/.test(S.file) ? 'Сделать JPG' : 'Сделать PDF'}</button></div><p class="hint">${esc(S.file || '')}</p>`
};
const when = t => { const d = new Date(t), days = Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5), m = Math.round((t - Date.now()) / 6e4), h = `${d.getHours()}:${two(d.getMinutes())}`; return m < 1 ? 'сейчас' : m < 60 ? `через ${m} мин` : days === 0 ? h : days === 1 ? 'завтра ' + h : `${d.getDate()}.${two(d.getMonth() + 1)} ${h}`; };

const drawHead = () => {
  head.innerHTML = TABS.map(([k, n]) => `<button role="tab" data-a="tab:${k}" aria-selected="${S.page === k}" aria-label="${n}" title="${n}">${ic(k)}<span>${n}</span></button>`).join('') + `<span class="sp"></span><canvas data-pet="fox" width="68" height="50"></canvas><time data-clock>${clock()}</time><button class="pin" data-a="pin" aria-pressed="${S.pin}" aria-label="Закрепить открытым" title="Закрепить открытым">${ic('pin')}</button>`;
  head.setAttribute('role', 'tablist'); mount(head, {mood: () => S.play ? 'Music' : S.dnd ? 'Sleep' : 'Idle'});
};
const drawPage = anim => {
  const w = Math.min(innerWidth - 24, PW[S.page]); panel.style.width = w + 'px';
  pages.innerHTML = `<div class="page"${anim ? '' : ' style="animation:none"'}>${P[S.page]()}</div>`;
  if (S.page === 'timer') num($('#t-num'), S.tm ? mmss(Math.ceil(S.tm.left)) : '0:00');
  if (S.page === 'sys') drawSys(); eqs(); fit();
};
const pillKind = () => S.msg ? 'msg' : S.acts[0] || 'idle';
const PS = {idle: [204, 42], music: [262, 42], timer: [172, 42], msg: [344, 60], info: [280, 42]};
const fit = () => {
  if (S.hid) return;
  if (S.open) { const w = Math.min(innerWidth - 24, PW[S.page]), h = 52 + pages.offsetHeight; if (sp.h.to < 80) { sp.h.k = 300; sp.w.go(w); sp.h.go(h, .05); sp.r.go(34); } else { sp.w.go(w); sp.h.go(h); sp.r.go(34); } }
  else { const k = S.msg ? S.msg.wide ? 'msg' : 'info' : pillKind(), [w, h] = PS[k]; if (sp.h.to > 80) sp.h.k = 390; sp.h.go(h); sp.w.go(Math.min(innerWidth - 24, w + (S.mic && k !== 'msg' ? 18 : 0)), sp.h.x > 80 ? .05 : 0); sp.r.go(h / 2); }
};
const ring = 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18';
const drawPill = () => {
  const k = pillKind(), dot = S.mic ? '<i class="dot" title="Микрофон включён"></i>' : '', t = TR[S.tr];
  pill.innerHTML = k === 'msg' ? (S.msg.wide ? `<i class="ava" style="background:${S.msg.c}">${S.msg.i}</i><span class="msg"><b>${esc(S.msg.t)}</b><span>${esc(S.msg.s)}</span></span>` : `<span style="color:${S.msg.c};display:grid">${ic(S.msg.i)}</span><span style="flex:1;text-align:center;overflow:hidden;text-overflow:ellipsis">${esc(S.msg.t)}</span>${dot}`)
    : k === 'music' ? `${cov(27)}<span style="flex:1;overflow:hidden;text-overflow:ellipsis;text-align:left">${t.t}</span>${eq(5)}${dot}`
    : k === 'timer' ? `<svg class="ic" viewBox="0 0 24 24" style="width:26px;height:26px;stroke-width:3"><path d="${ring}" opacity=".25"/><path id="t-ring" d="${ring}" pathLength="100" stroke-dasharray="100" stroke="#ff9f2e"/></svg><span id="p-num" style="display:flex;font-size:17px"></span>${dot}`
    : `<canvas data-pet="fox" width="68" height="50"></canvas><span data-clock>${clock()}</span><span class="w">${S.w.t}°</span>${dot}`;
  if (k === 'timer') num($('#p-num'), mmss(Math.ceil(S.tm.left)));
  mount(pill); const b = S.acts[1] && !S.hid ? S.acts[1] : '';
  if (b) { bubble.innerHTML = b === 'music' ? eq(3) : '<span id="b-num"></span>'; bubble.hidden = false; sp.b.go(1); } else sp.b.go(0);
  eqs(); fit();
};
let eqL = []; const eqs = () => { eqL = $$('.eq i', wrap); };
const setOpen = (o, page) => {
  clearTimeout(tShut); clearTimeout(tOpen);
  if (S.hid && o) unhide();
  if (page) S.page = page;
  const was = S.open; S.open = o; isle.classList.toggle('open', o); pill.setAttribute('aria-expanded', o); panel.inert = !o; pill.tabIndex = o ? -1 : 0;
  if (o) { drawHead(); drawPage(was); } else if (!TABS.some(t => t[0] === S.page)) S.page = 'home';
  if (was !== o && !calm) { sp.sx.v += o ? .7 : -.9; sp.sy.v += o ? -.7 : .9; }
  if (!o) fit();
};
const act = (k, on) => { S.acts = S.acts.filter(a => a !== k); if (on) S.acts.unshift(k); drawPill(); };
const say = (m, ms = 2600) => { S.msg = m; drawPill(); clearTimeout(say.t); say.t = setTimeout(() => { S.msg = null; drawPill(); }, ms); };
const info = (i, t, c = '#fff') => say({i, t, c});
const hide = () => { S.hid = true; setOpen(false); sp.w.go(12); sp.h.go(12); sp.r.go(6); sp.y.go(-60); sp.x.go(0); strip.hidden = false; bubble.hidden = true; };
const unhide = () => { S.hid = false; strip.hidden = true; sp.y.go(0); drawPill(); };
const play = on => { S.play = on; if (on) { if (!S.acts.includes('music')) act('music', true); } else act('music', false); if (S.open && (S.page === 'home' || S.page === 'music')) drawPage(); };
const track = d => { S.tr = (S.tr + d + TR.length) % TR.length; S.pos = 0; if (S.open) drawPage(); drawPill(); };
const startT = s => { S.tm = {total: s, left: s, run: true}; act('timer', true); if (S.open && S.page === 'timer') drawPage(); };
const stopT = () => { S.tm = null; act('timer', false); if (S.open && S.page === 'timer') drawPage(); };
const copy = (s, quiet) => { S.clips = [s, ...S.clips.filter(c => c !== s)].slice(0, 30); if (S.open && S.page === 'clip') drawPage(); const p = navigator.clipboard?.writeText(s); (p || Promise.reject()).then(() => quiet || toast('Скопировано: ' + (s.length > 40 ? s.slice(0, 40) + '…' : s)), () => quiet || toast('Браузер не дал скопировать, но на острове текст сохранён')); };
const message = () => {
  if (S.dnd) { toast('На острове включён режим "Не беспокоить", сообщение придёт без показа'); return; }
  const land = () => { sp.sy.v -= 2.4; sp.sx.v += 1.8; isle.style.setProperty('--fc', '#37aee2'); isle.classList.remove('flash'); void isle.offsetWidth; isle.classList.add('flash'); say({wide: 1, i: 'А', c: '#2a9fd8', t: 'Аня', s: 'Скинь ссылку на этот остров'}, 4600); };
  if (calm) return land();
  const d = document.createElement('i'); d.className = 'dropfall'; d.style.background = '#2a9fd8'; d.style.marginLeft = sp.x.x + 'px'; wrap.append(d);
  d.animate([{transform: 'translateY(0) scale(.4,.5)'}, {transform: 'translateY(18px) scale(.9,1.1)', offset: .3}, {transform: `translateY(${sp.y.x + 74}px) scale(.8,1.3)`}], {duration: 420, easing: 'cubic-bezier(.5,0,.9,.6)'}).finished.then(() => { d.remove(); land(); });
};
const setLight = on => { S.light = on; isle.classList.toggle('light', on); };
const jump = id => { setOpen(false); $('#' + id).scrollIntoView({block: 'center'}); };
const ACT = {
  tab: k => { S.page = k; drawHead(); drawPage(true); if (k === 'weather' && !S.w.live) weather('Мале', true); }, pin: () => { S.pin = !S.pin; drawHead(); }, play: () => play(!S.play), next: () => track(1), prev: () => S.pos > 4 ? (S.pos = 0, drawPage()) : track(-1),
  like: () => { S.like[S.tr] = !S.like[S.tr]; drawPage(); }, src: () => { const L = ['Spotify', 'Браузер', 'Яндекс Музыка']; S.src = L[(L.indexOf(S.src) + 1) % 3]; drawPage(); },
  sleep: () => { const L = ['', '15 минут', '30 минут', '60 минут', 'до конца трека']; S.sleep = L[(L.indexOf(S.sleep) + 1) % 5]; S.sleepAt = parseInt(S.sleep) ? Date.now() + parseInt(S.sleep) * 6e4 : 0; drawPage(); },
  t: s => startT(+s), tpause: () => { S.tm.run = !S.tm.run; drawPage(); }, tstop: stopT, tadd: s => { S.tm.left += +s; S.tm.total += +s; }, copy: i => copy(S.clips[i]), ndel: i => { S.notes.splice(i, 1); store('notes', S.notes); drawPage(); },
  out: () => { S.out = S.out === 'Колонки' ? 'Наушники' : 'Колонки'; drawPage(); }, dnd: () => { S.dnd = !S.dnd; drawPage(); }, light: () => { setLight(!S.light); drawPage(); }, mic: () => mic(), jump,
  shot: () => { const f = document.createElement('i'); f.className = 'shot'; desk.append(f); setTimeout(() => f.remove(), 520); S.clips.unshift('Снимок экрана ' + clock(true)); setOpen(false); info('shot', 'Снимок в буфере', '#5fb0ff'); },
  fshare: () => { setOpen(false); info('share', 'Откроется меню Windows', '#5fb0ff'); }, fzip: () => work('zip'), fconv: () => work(/png$/.test(S.file) ? 'jpg' : 'pdf')
};
const mic = () => { S.mic = !S.mic; if (S.open && S.page === 'sys') drawPage(); info('mic', S.mic ? 'Микрофон включён' : 'Микрофон свободен', S.mic ? '#ff9f2e' : '#4ccf7a'); };
const work = ext => { const n = S.file.replace(/\.\w+$/, '.' + ext); setOpen(false); info('gear', `Готовлю ${n}`); setTimeout(() => { if (!FL.some(f => f.n === n)) { FL.push({n, c: {zip: '#e8b339', jpg: '#ff7a45', pdf: '#e5484d'}[ext]}); drawFiles(); } info('zip', `${n} готов`, '#4ccf7a'); $$('canvas[data-pet]', pill); }, 1300); };
panel.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; S.used = true; const [a, v] = b.dataset.a.split(/:(.*)/); ACT[a]?.(v); });
panel.addEventListener('input', e => { if (e.target.id === 'm-pos') { S.pos = +e.target.value; e.target.style.setProperty('--v', S.pos / TR[S.tr].len * 100 + '%'); } });
panel.addEventListener('submit', e => {
  e.preventDefault(); const i = $('input', e.target), v = i.value.trim(); if (!v) return;
  if (e.target.dataset.f === 'city') weather(v);
  if (e.target.dataset.f === 'note') { S.notes.unshift(v); S.notes = S.notes.slice(0, 20); store('notes', S.notes); drawPage(); $('#note').focus(); }
  if (e.target.dataset.f === 'rem') { const r = parse(v); if (!r) { i.value = ''; i.placeholder = 'Добавьте время: через 20 мин, завтра 9:00'; return; } S.rem.push(r); drawPage(); $('#rem').focus(); }
});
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
    const r = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${g.latitude}&longitude=${g.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&hourly=temperature_2m&forecast_hours=8&timezone=auto`)).json(), c = r.current;
    S.w = {live: 1, city: g.name, t: Math.round(c.temperature_2m), f: Math.round(c.apparent_temperature), hum: c.relative_humidity_2m, wind: Math.round(c.wind_speed_10m), text: WMO(c.weather_code), h: r.hourly.temperature_2m.map(Math.round)};
    if (S.open && ['weather', 'home'].includes(S.page)) drawPage(); drawPill();
  } catch { if (!quiet) toast('Погода не загрузилась, показан пример'); }
};
document.addEventListener('copy', () => { const s = String(getSelection()).trim(); if (s) { S.clips = [s.slice(0, 500), ...S.clips].slice(0, 30); if (S.open && S.page === 'clip') drawPage(); else if (!S.open) info('clip', 'Скопировано', '#5fb0ff'); } });

/* наведение, касание, перетаскивание */
let tOpen, tShut; const busy = () => S.pin || drag || panel.contains(document.activeElement) && document.activeElement.matches('input[type=text]');
isle.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; S.used = true; clearTimeout(tShut); if (!S.open && !drag) tOpen = setTimeout(() => setOpen(true), 140); });
isle.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; clearTimeout(tOpen); tShut = setTimeout(() => { if (S.open && !busy()) setOpen(false); }, 420); });
addEventListener('pointerdown', e => { if (S.open && !S.pin && S.used && !wrap.contains(e.target) && !e.target.closest('.try,.files')) setOpen(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && S.open) { setOpen(false); pill.focus({preventScroll: true}); } });
let drag = null, moved = 0;
isle.addEventListener('pointerdown', e => { if (e.button || e.target.closest('input,.pages button,.pages a')) return; if (S.open && !e.target.closest('.head') && e.pointerType !== 'mouse') return; drag = {id: e.pointerId, x: e.clientX - sp.x.x, y: e.clientY - sp.y.x, sx: e.clientX, sy: e.clientY, vy: 0, t: e.timeStamp, ly: e.clientY}; moved = 0; });
addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;
  if (!moved) { moved = 1; clearTimeout(tOpen); for (const k of ['x', 'y']) { sp[k].k = 1500; sp[k].c = 72; } S.used = true; }
  const lim = Math.max(0, desk.clientWidth / 2 - sp.w.to / 2 - 8);
  sp.x.go(clamp(e.clientX - drag.x, -lim, lim)); sp.y.go(clamp(e.clientY - drag.y, -60, desk.clientHeight - sp.h.to - 40));
  drag.vy = (e.clientY - drag.ly) / Math.max(1, e.timeStamp - drag.t); drag.ly = e.clientY; drag.t = e.timeStamp;
});
const drop = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (!moved) return; for (const k of ['x', 'y']) { sp[k].k = 560; sp[k].c = 38; } if (sp.y.to < -24 || d.vy < -.9 && sp.y.to < 40) hide(); else if (Math.hypot(sp.x.to, sp.y.to) < 46) { sp.x.go(0); sp.y.go(0); } else sp.y.go(Math.max(0, sp.y.to)); };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
isle.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);
pill.addEventListener('click', () => { S.used = true; setOpen(true); });
strip.addEventListener('click', unhide);
bubble.addEventListener('click', () => { S.acts.reverse(); sp.b.x = .2; drawPill(); });
addEventListener('resize', () => { if (S.open) drawPage(); else fit(); });

/* файлы на рабочем столе */
const FL = [{n: 'отчёт.docx', c: '#2f7ddb'}, {n: 'закат.png', c: '#ff7a45'}], filesEl = $('#files');
const fsvg = f => `<svg viewBox="0 0 48 56"><path d="M7 2h23l13 13v35a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V6a4 4 0 0 1 2-4z" fill="#fff"/><path d="M30 2l13 13H33a3 3 0 0 1-3-3z" fill="#cfdbe6"/><rect x="5" y="32" width="38" height="15" fill="${f.c}"/><text x="24" y="43.5" font-size="10.5" font-weight="700" fill="#fff" text-anchor="middle" font-family="Inter,sans-serif">${f.n.split('.').pop().toUpperCase()}</text></svg>`;
const drawFiles = () => { filesEl.innerHTML = FL.map((f, i) => `<div class="file" data-i="${i}">${fsvg(f)}${f.n}</div>`).join(''); };
const near = (x, y) => { const r = isle.getBoundingClientRect(); return x > r.left - 50 && x < r.right + 50 && y > r.top - 40 && y < r.bottom + 50; };
let fd = null;
filesEl.addEventListener('pointerdown', e => { const el = e.target.closest('.file'); if (!el) return; fd = {el, x: e.clientX, y: e.clientY, over: false}; el.setPointerCapture(e.pointerId); el.classList.add('drag'); });
filesEl.addEventListener('pointermove', e => { if (!fd) return; fd.el.style.transform = `translate(${e.clientX - fd.x}px,${e.clientY - fd.y}px) rotate(-3deg)`; const o = near(e.clientX, e.clientY); if (o !== fd.over) { fd.over = o; S.file = FL[fd.el.dataset.i].n; if (o) { S.used = true; setOpen(true, 'drop'); } else setOpen(false); } });
const fdrop = () => { if (!fd) return; const {el} = fd; fd = null; el.classList.remove('drag'); el.style.transition = 'transform .35s cubic-bezier(.2,1.2,.4,1)'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 360); };
filesEl.addEventListener('pointerup', fdrop); filesEl.addEventListener('pointercancel', fdrop);
const throwFile = btn => {
  S.file = FL[0].n; const go = () => { setOpen(true, 'drop'); sp.sy.v -= 1.6; };
  if (calm) return go();
  const src = $('.file', filesEl), a = (src?.offsetWidth ? src : btn).getBoundingClientRect(), b = isle.getBoundingClientRect(), g = document.createElement('div');
  g.innerHTML = fsvg(FL[0]); g.style.cssText = `position:fixed;z-index:30;left:${a.left + a.width / 2 - 24}px;top:${a.top}px;width:48px;pointer-events:none`; document.body.append(g);
  g.animate([{transform: 'none'}, {transform: `translate(${(b.left + b.width / 2 - a.left - a.width / 2) * .6}px,${(b.top - a.top) * .8 - 30}px) rotate(-8deg)`, offset: .6}, {transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top - a.top}px) scale(.4)`, opacity: .2}], {duration: 620, easing: 'cubic-bezier(.4,0,.3,1)'}).finished.then(() => { g.remove(); go(); });
};

/* снег */
const snowC = $('#snow'), sx = snowC.getContext('2d'); let snow = winter && !calm, flakes = [], cap = 0, SW = 0, SH = 0;
const snowBtn = $('[data-do=snow]'); snowBtn.setAttribute('aria-pressed', snow);
const sizeSnow = () => { SW = desk.clientWidth; SH = desk.clientHeight; const r = Math.min(1.5, devicePixelRatio || 1); snowC.width = SW * r; snowC.height = SH * r; sx.setTransform(r, 0, 0, r, 0, 0); flakes = Array.from({length: Math.min(150, SW / 9) | 0}, () => ({x: Math.random() * SW, y: Math.random() * SH, r: .8 + Math.random() * 2.4, p: Math.random() * 7})); };
new ResizeObserver(sizeSnow).observe(desk);
let shed = [];
jobs.push((dt, t) => {
  if (!vis(desk) || !snow && !flakes.live) return; flakes.live = snow; sx.clearRect(0, 0, SW, SH); if (!snow) return;
  sx.fillStyle = 'rgba(255,255,255,.9)'; sx.beginPath();
  for (const f of flakes) { f.y += (16 + f.r * 17) * dt; f.x += Math.sin(t * .7 + f.p) * 12 * dt; if (f.y > SH + 4) { f.y = -4; f.x = Math.random() * SW; } sx.moveTo(f.x + f.r, f.y); sx.arc(f.x, f.y, f.r, 0, 7); }
  const w = sp.w.x, x0 = SW / 2 + sp.x.x - w / 2, y0 = 16 + sp.y.x, calmIsle = sp.w.still && sp.x.still && sp.h.still && !S.hid;
  if (calmIsle) cap = Math.min(1, cap + dt / 14); else if (cap > .12) { for (let i = 0; i < 26; i++) shed.push({x: x0 + Math.random() * w, y: y0 - 3, vx: (Math.random() - .5) * 90, vy: -Math.random() * 60, r: 1 + Math.random() * 2.2, a: 1}); cap = 0; }
  if (cap > .05) {
    const r = Math.min(sp.r.x, sp.h.x / 2), a = r * .42, n = Math.max(10, w / 12 | 0), P = Array.from({length: n + 1}, (_, i) => { const d = a + (w - 2 * a) * i / n, m = Math.min(d, w - d), y = m < r ? r - Math.sqrt(r * r - (r - m) ** 2) : 0; return [x0 + d, y0 + y, Math.sin(i / n * Math.PI) ** .5 * cap * (5 + Math.sin(i * 2.3) * 1.6 + Math.sin(i * .9) * 1.2)]; });
    P.forEach(([x, y, e], i) => sx[i ? 'lineTo' : 'moveTo'](x, y - e)); P.reverse().forEach(([x, y]) => sx.lineTo(x, y + 2)); sx.closePath();
  }
  for (const s of shed) { s.vy += 420 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.a -= dt * 1.1; sx.moveTo(s.x + s.r, s.y); sx.arc(s.x, s.y, s.r, 0, 7); } shed = shed.filter(s => s.a > 0); sx.fill();
});

$('#chips').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; S.used = true; const k = b.dataset.do;
  if (k === 'snow') { snow = !snow; b.setAttribute('aria-pressed', snow); return; }
  if (S.hid) unhide(); if (S.open && k !== 'file') setOpen(false);
  if (k === 'music') { play(!S.play); b.textContent = S.play ? 'Выключить музыку' : 'Включить музыку'; }
  if (k === 'msg') message(); if (k === 'timer') startT(15); if (k === 'mic') mic(); if (k === 'file') throwFile(b);
});

/* кадр острова */
watch(desk); let secs = 0, load = [[], [], []];
const drawSys = () => load.forEach((l, i) => { while (l.length < 24) l.push([18, 9, 46][i] + Math.random() * [16, 12, 3][i]); $('#s' + i).textContent = Math.round(l[23]) + '%'; $('#p' + i).setAttribute('points', l.map((v, x) => `${x / 23 * 100},${36 - v * .34}`).join(' ')); });
jobs.push((dt, t) => {
  if (S.play) {
    S.pos += dt; const T = TR[S.tr];
    if (S.pos >= T.len) { if (S.sleep === 'до конца трека') { S.sleep = ''; S.pos = 0; play(false); } else track(1); }
    if (S.sleepAt && Date.now() > S.sleepAt) { S.sleepAt = 0; S.sleep = ''; play(false); }
  }
  if (S.tm?.run) { S.tm.left -= dt; if (S.tm.left <= 0) { stopT(); if (S.open) setOpen(false); info('timer', 'Время вышло', '#ff9f2e'); isle.style.setProperty('--fc', '#ff9f2e'); isle.classList.remove('flash'); void isle.offsetWidth; isle.classList.add('flash'); } }
  if (!vis(desk)) return;
  const s = Object.values(sp);
  if (s.some(q => !q.still)) {
    s.forEach(q => q.step(dt)); const w = Math.max(8, sp.w.x), h = Math.max(8, sp.h.x);
    isle.style.width = w + 'px'; isle.style.height = h + 'px'; isle.style.borderRadius = Math.min(sp.r.x, h / 2) + 'px';
    isle.style.transform = `translate3d(${sp.x.x - w / 2}px,${sp.y.x}px,0) scale(${clamp(sp.sx.x, .8, 1.2)},${clamp(sp.sy.x, .8, 1.2)})`; isle.style.visibility = S.hid && sp.w.still ? 'hidden' : '';
    const b = clamp(sp.b.x, 0, 1.3); bubble.style.transform = `translate3d(${sp.x.x + w / 2 - 40 + 48 * b}px,${sp.y.x}px,0) scale(${.35 + .65 * b})`; bubble.style.opacity = clamp(b * 2.5, 0, 1); if (b < .02 && sp.b.to === 0) bubble.hidden = true;
  }
  if (S.play) eqL.forEach((e, i) => e.style.transform = `scaleY(${.18 + .82 * clamp(beat(t + i * .13) * (.7 + .3 * Math.sin(t * 9 + i * 2)), 0, 1)})`);
  if ((secs += dt) < .2) return; secs = 0;
  if (S.tm) { const v = mmss(Math.ceil(Math.max(0, S.tm.left))); for (const id of ['#p-num', '#t-num', '#b-num']) { const e = $(id); if (e) num(e, v); } $('#t-ring')?.setAttribute('stroke-dashoffset', 100 - S.tm.left / S.tm.total * 100); }
  if (S.open && S.page === 'music') { const T = TR[S.tr], r = $('#m-pos'); $('#m-a').textContent = mmss(S.pos); $('#m-b').textContent = '−' + mmss(T.len - S.pos); if (document.activeElement !== r || !r.matches(':active')) { r.value = S.pos; r.style.setProperty('--v', S.pos / T.len * 100 + '%'); } $$('#lyr p').forEach((p, i) => p.classList.toggle('on', i === (S.pos / 5 | 0) % T.l.length)); }
});
setInterval(() => {
  $$('[data-clock]').forEach(e => { const c = clock(); if (e.textContent !== c) e.textContent = c; });
  S.rem = S.rem.filter(r => { if (r.at > Date.now()) return true; if (!S.open) say({wide: 1, i: '!', c: '#ff453a', t: r.s, s: 'Напоминание, сейчас'}, 5000); return false; });
  if (S.open && S.page === 'sys' && vis(desk)) { load.forEach((l, i) => { l.push(clamp(l.at(-1) + (Math.random() - .5) * [14, 10, 1.5][i], 3, 92)); l.shift(); }); drawSys(); }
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
const typer = $('#typer'), layI = $('#lay-isle'); let undo = null, typing = 0;
const layNote = (h, on) => { layI.classList.toggle('on', !!on); layI.innerHTML = h; };
const check = () => {
  const v = typer.value; if (!/\s$/.test(v)) return; const m = v.trimEnd().match(/(\S+)$/); if (!m) return;
  let w = m[1], tail = '', r = fix(w); if (!r) { const q = w.match(/^(.*?)([!?.,:;)]+)$/); if (q && q[1]) { r = fix(q[1]); w = q[1]; tail = q[2]; } } if (!r) return;
  const pre = v.trimEnd().slice(0, -m[1].length); typer.value = pre + r + tail + ' '; undo = {v, w};
  const ru = /[а-яё]/i.test(r); layNote(`<span>${ru ? 'RU' : 'EN'}</span><span>${esc(w)} → ${esc(r)}</span><button id="lay-undo">Вернуть</button>`, true);
  $('#lay-undo').onclick = back; clearTimeout(check.t); check.t = setTimeout(() => layNote(`<span>${ru ? 'RU' : 'EN'}</span>`), 6000);
};
const back = () => { if (!undo) return; typer.value = undo.v; never.add(undo.w.toLowerCase()); layNote(`<span>"${esc(undo.w)}" больше не трогаю</span>`, true); undo = null; clearTimeout(check.t); check.t = setTimeout(() => layNote('<span>EN</span>'), 3000); };
typer.addEventListener('input', () => { typing++; check(); });
typer.addEventListener('keydown', e => { if (e.key === 'Pause' || e.key === 'Escape') { e.preventDefault(); back(); } });
$('#samples').addEventListener('click', async e => { const b = e.target.closest('button'); if (!b) return; const id = ++typing; never.clear(); typer.value = ''; for (const c of b.textContent + ' ') { if (id !== typing) return; typer.value += c; check(); await new Promise(r => setTimeout(r, calm ? 0 : c === ' ' ? 420 : 85)); } });

/* ================= ателье ================= */
const A = {font: 'Inter', size: 40, wt: 600, col: '#ffffff', blink: true, sec: false, cov: 'round', csz: 56, pet: 'fox', r: 46, h: 92, bw: 0, bc: '#5fd8d3', bg: '#07080b', right: 'weather', sel: 'clock'};
const OUT = {
  'Работа': {font: 'Consolas', size: 34, wt: 500, col: '#d7e3ea', sec: true, blink: false, cov: 'square', pet: 'robot', r: 18, h: 78, bw: 0, right: 'battery', bg: '#07080b'},
  'Игра': {font: 'Impact', size: 42, wt: 400, col: '#8cf56b', sec: false, blink: true, cov: 'square', pet: 'alien', r: 10, h: 84, bw: 2, bc: '#8cf56b', right: 'fps', bg: '#07080b'},
  'Вечер': {font: 'Georgia', size: 44, wt: 400, col: '#ffd9b0', sec: false, blink: false, cov: 'vinyl', pet: 'moon', r: 60, h: 104, bw: 0, right: 'weather', bg: '#241a33'},
  'Праздник': {font: 'Inter', size: 40, wt: 750, col: '#ffffff', sec: false, blink: true, cov: 'round', pet: 'santa', r: 46, h: 92, bw: 3, bc: '#e5383b', right: 'weather', bg: '#0d2a1c'}
};
const FF = {Inter: 'Inter,sans-serif', Georgia: 'Georgia,"Noto Serif",serif', Consolas: 'Consolas,ui-monospace,monospace', Impact: 'Impact,"Arial Narrow",sans-serif'};
const at = $('#at-isle'), ap = $('#at-panel');
const drawAt = () => {
  at.style.cssText = `--r:${Math.min(A.r, A.h / 2)}px;--h:${A.h}px;--bw:${A.bw}px;--bc:${A.bc};background:${A.bg}`;
  at.innerHTML = `<button data-s="pet" aria-label="Персонаж"><canvas data-pet="${A.pet}" width="104" height="80" style="width:58px;height:46px"></canvas></button><button data-s="cover" aria-label="Обложка"><i class="at-cov ${A.cov === 'vinyl' ? 'vinyl' : ''}" style="border-radius:${{square: 0, round: 14, circle: 50, vinyl: 50}[A.cov]}${A.cov === 'round' ? 'px' : '%'};width:${A.csz}px;height:${A.csz}px"></i></button>
    <button data-s="clock" class="at-clock${A.blink ? ' blink' : ''}" aria-label="Часы" style="font:${A.wt} min(${A.size}px,9.5vw)/1 ${FF[A.font].replace(/"/g, "'")};color:${A.col}">${atClock()}</button>${A.right === 'none' ? '' : `<button data-s="right" aria-label="Правая сторона">${{weather: S.w.t + '°', battery: '82%', fps: '144 FPS'}[A.right]}</button>`}`;
  $(`[data-s=${A.sel}]`, at)?.classList.add('sel'); mount(at, {pad: 1});
};
const atClock = () => clock(A.sec).replace(/:/g, '<i>:</i>');
setInterval(() => { const c = $('.at-clock', at); if (c) c.innerHTML = atClock(); }, 1000);
const opt = (k, L) => L.map(([v, n]) => `<button class="opt" data-k="${k}" data-v="${v}" aria-pressed="${String(A[k]) === String(v)}">${n}</button>`).join('');
const sw = (k, L) => L.map(c => `<button class="sw" data-k="${k}" data-v="${c}" aria-pressed="${A[k] === c}" aria-label="Цвет ${c}" style="background:${c}"></button>`).join('');
const rg = (k, a, b) => `<input type="range" data-r="${k}" min="${a}" max="${b}" value="${A[k]}" aria-label="${k}" style="--v:${(A[k] - a) / (b - a) * 100}%">`;
const ln = (n, h) => `<div class="ln"><span>${n}</span>${h}</div>`;
const AP = {
  clock: () => '<h3>Часы</h3>' + ln('Шрифт', opt('font', Object.keys(FF).map(f => [f, `<span style='font-family:${FF[f]}'>${f}</span>`]))) + ln('Размер', rg('size', 24, 56)) + ln('Цвет', sw('col', ['#ffffff', '#ffd9b0', '#8cf56b', '#5fd8d3', '#ff8fb0'])) + ln('Что ещё', opt('sec', [[true, 'С секундами'], [false, 'Без секунд']]) + opt('blink', [[true, 'Мигают'], [false, 'Не мигают']])),
  cover: () => '<h3>Обложка</h3>' + ln('Форма', opt('cov', [['square', 'Квадрат'], ['round', 'Скруглённая'], ['circle', 'Круг'], ['vinyl', 'Пластинка']])) + ln('Размер', rg('csz', 32, 70)),
  pet: () => '<h3>Персонаж</h3>' + `<div class="ln">${['eyes', 'cat', 'fox', 'panda', 'frog', 'robot', 'octopus', 'alien', 'moon', 'santa'].map(p => `<button class="pt" data-k="pet" data-v="${p}" aria-pressed="${A.pet === p}" aria-label="${Pets.ALL.find(a => a[0] === p)[1]}"><canvas data-pet="${p}" width="92" height="68"></canvas></button>`).join('')}</div>`,
  right: () => '<h3>Правая сторона</h3>' + ln('Показывать', opt('right', [['weather', 'Погоду'], ['battery', 'Батарею'], ['fps', 'FPS в игре'], ['none', 'Ничего']])),
  pill: () => '<h3>Пилюля</h3>' + ln('Скругление', rg('r', 0, 60)) + ln('Высота', rg('h', 72, 124)) + ln('Обводка', rg('bw', 0, 6)) + ln('Цвет обводки', sw('bc', ['#5fd8d3', '#ff7a45', '#8cf56b', '#e5383b', '#ffffff'])) + ln('Фон', sw('bg', ['#07080b', '#241a33', '#0d2a1c', '#0b2c47', '#3a1520']))
};
const drawAp = () => { ap.innerHTML = AP[A.sel](); mount(ap, {hat: () => false}); };
at.addEventListener('click', e => { A.sel = e.target.closest('[data-s]')?.dataset.s || 'pill'; drawAt(); drawAp(); });
ap.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const {k, v} = b.dataset; A[k] = v === 'true' ? true : v === 'false' ? false : v; if (k === 'right' && v === 'none') A.sel = 'right'; drawAt(); drawAp(); });
ap.addEventListener('input', e => { const k = e.target.dataset.r; if (!k) return; A[k] = +e.target.value; e.target.style.setProperty('--v', (A[k] - e.target.min) / (e.target.max - e.target.min) * 100 + '%'); drawAt(); });
const of = $('#outfits'); of.innerHTML = Object.keys(OUT).map(k => `<button data-o="${k}" aria-pressed="false">${k}</button>`).join('');
of.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; Object.assign(A, OUT[b.dataset.o]); $$('button', of).forEach(x => x.setAttribute('aria-pressed', x === b)); drawAt(); drawAp(); });
drawAt(); drawAp();

/* ================= персонажи ================= */
const zoo = $('#zoo'); let mood = 'Idle';
zoo.innerHTML = Pets.ALL.map(([k, n]) => `<button data-n="${n}"><canvas data-pet="${k}" width="200" height="168"></canvas>${n}</button>`).join('');
const zs = mount(zoo, {pad: 1, mood: () => mood});
$$('button', zoo).forEach((b, i) => b.addEventListener('click', () => zs[i].p.emote()));
const hb = $('#hats'); hb.setAttribute('aria-pressed', hats);
$('#moods').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b === hb) { hats = !hats; hb.setAttribute('aria-pressed', hats); return; } mood = b.dataset.m; $$('[data-m]', $('#moods')).forEach(x => x.setAttribute('aria-pressed', x === b)); });

/* ================= виджеты ================= */
const SZ = {'1×1': [150, 150], '2×1': [310, 150], '1×2': [150, 310], '2×2': [310, 310], '3×2': [470, 310], '2×3': [310, 470]}, board = $('#board'), wid = $('#wid'), win = $('#wid-in'), ws = {w: new Spring(310), h: new Spring(310, 300, 22)};
const hrs = n => `<div class="hrs">${S.w.h.slice(0, n).map((t, i) => `<span>${i ? two((new Date().getHours() + i) % 24) : 'сейчас'}<b>${t}°</b></span>`).join('')}</div>`;
const face = () => { const d = new Date(), h = d.getHours() % 12 * 30 + d.getMinutes() / 2, m = d.getMinutes() * 6; return `<svg class="face" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="rgba(255,255,255,.1)"/>${Array.from({length: 12}, (_, i) => `<path d="M50 7v${i % 3 ? 4 : 8}" stroke="#fff" stroke-width="${i % 3 ? 1.2 : 2.4}" stroke-linecap="round" transform="rotate(${i * 30} 50 50)"/>`).join('')}<g stroke="#fff" stroke-linecap="round"><path d="M50 50V27" stroke-width="4.5" transform="rotate(${h} 50 50)"/><path d="M50 50V15" stroke-width="3" transform="rotate(${m} 50 50)"/></g><path d="M50 56V13" stroke="#ff7a45" stroke-width="1.2" id="w-sec" transform="rotate(${d.getSeconds() * 6} 50 50)"/><circle cx="50" cy="50" r="2.6" fill="#ff7a45"/></svg>`; };
const dt = o => new Date().toLocaleDateString('ru', o), wcov = s => `<i class="cov" style="width:${s}px;height:${s}px;background:url(wall-dusk.webp) 88% 72%/${s * 8}px"></i>`;
const WK = {
  'Часы': (c, r) => c === 1 && r === 1 ? face() : c === 1 ? `<div style="height:114px">${face()}</div><div><big data-clock>${clock()}</big><small>${dt({weekday: 'long'})}</small></div>` : r === 1 ? `<div class="rw" style="height:100%"><div style="width:114px">${face()}</div><div><big data-clock>${clock()}</big><small>${dt({day: 'numeric', month: 'long'})}</small></div></div>` : `<div><big class="${c * r > 4 ? 'lg' : ''}" data-clock>${clock()}</big><small style="font-size:17px">${dt({weekday: 'long', day: 'numeric', month: 'long'})}</small></div><div class="rw"><div style="width:${r === 3 ? 270 : 186}px">${face()}</div>${c === 3 ? '<div><small>Киото 16:20</small><small>Лиссабон 07:20</small><small>Мале 12:20</small></div>'.replace(/(Киото|Лиссабон|Мале) [\d:]+/g, (_, n) => `${n} ${new Date().toLocaleTimeString('ru', {hour: '2-digit', minute: '2-digit', timeZone: {'Киото': 'Asia/Tokyo', 'Лиссабон': 'Europe/Lisbon', 'Мале': 'Indian/Maldives'}[n]})}`) : ''}</div>`,
  'Музыка': (c, r) => { const t = TR[2], name = `<div><b>${t.t}</b><small>${t.a}</small></div>`; return r === 1 ? c === 1 ? `${wcov(50)}<div class="cut"><b>${t.t}</b><small>${t.a}</small></div>` : `<div class="rw" style="height:100%">${wcov(112)}${name}</div>` : c === 1 ? `${wcov(114)}${name}<div class="eq" style="--c:${t.c};height:34px;gap:5px">${'<i style="width:6px"></i>'.repeat(10)}</div>` : c === 3 ? `<div class="rw">${wcov(170)}<div>${name}<small style="margin-top:14px">${t.l.slice(0, 3).join('<br>')}</small></div></div><div class="eq" style="--c:${t.c};height:60px;gap:6px">${'<i style="width:7px"></i>'.repeat(33)}</div>` : `${wcov(r === 3 ? 274 : 168)}${name}<div class="eq" style="--c:${t.c};height:44px;gap:5px">${'<i style="width:6px"></i>'.repeat(24)}</div>`; },
  'Погода': (c, r) => { const w = S.w, a = `<div><big class="${c * r > 3 ? 'lg' : ''}">${w.t}°</big><small>${esc(w.city)}</small></div>`; return c === 1 && r === 1 ? a : c === 1 ? `${a}<div><small>${esc(w.text)}</small><small>Ветер ${w.wind} км/ч</small><small>Влажность ${w.hum}%</small></div>` : r === 1 ? `<div class="rw" style="height:100%;justify-content:space-between">${a}${hrs(3)}</div>` : `${a}<small style="font-size:17px">${esc(w.text)}, ощущается ${w.f}°</small>${hrs(c === 3 ? 8 : 5)}${r === 3 ? `<div><small>Ветер ${w.wind} км/ч</small><small>Влажность ${w.hum}%</small></div>` : ''}`; },
  'Календарь': (c, r) => { const d = new Date(), a = `<div><small style="color:#ff8b80;font-weight:600">${dt({weekday: 'long'})}</small><big class="${c * r > 3 ? 'lg' : ''}">${d.getDate()}</big></div>`, ev = [['11:45', 'Созвон с командой'], ['18:30', 'Забрать заказ'], ['20:30', 'Кино у маяка']].map(([t, n]) => `<small style="padding:6px 0"><b>${t}</b> ${n}</small>`); return c * r === 1 ? a : r === 1 ? `<div class="rw" style="height:100%">${a}<div>${ev.slice(0, 2).join('')}</div></div>` : `${a}<div>${ev.slice(0, c * r < 3 ? 2 : 3).join('')}</div>`; }
};
let wk = 'Часы', wz = '2×2', zk = 1;
const drawW = () => { const [c, r] = wz.split('×').map(Number); win.innerHTML = WK[wk](c, r); win.style.animation = 'none'; void win.offsetWidth; win.style.animation = ''; ws.w.go(SZ[wz][0]); ws.h.go(SZ[wz][1]); weq = $$('.eq i', win); $$('#w-kind button').forEach(b => b.setAttribute('aria-pressed', b.textContent === wk)); $$('#w-size button').forEach(b => b.setAttribute('aria-pressed', b.textContent === wz)); };
let weq = [], gd = null; wid.style.width = wid.style.height = '310px';
$('#w-kind').innerHTML = Object.keys(WK).map(k => `<button>${k}</button>`).join(''); $('#w-size').innerHTML = Object.keys(SZ).map(k => `<button>${k}</button>`).join('');
$('#w-kind').addEventListener('click', e => { if (e.target.matches('button')) { wk = e.target.textContent; drawW(); } }); $('#w-size').addEventListener('click', e => { if (e.target.matches('button')) { wz = e.target.textContent; drawW(); } });
const grip = $('#grip');
grip.addEventListener('pointerdown', e => { gd = {x: e.clientX, y: e.clientY, w: ws.w.x, h: ws.h.x}; grip.setPointerCapture(e.pointerId); });
grip.addEventListener('pointermove', e => { if (!gd) return; const w = clamp(gd.w + (e.clientX - gd.x) * 2 / zk, 130, 500), h = clamp(gd.h + (e.clientY - gd.y) * 2 / zk, 130, 490), n = Object.keys(SZ).sort((a, b) => Math.hypot(SZ[a][0] - w, SZ[a][1] - h) - Math.hypot(SZ[b][0] - w, SZ[b][1] - h))[0]; if (n !== wz) { wz = n; drawW(); } ws.w.go(w); ws.h.go(h); });
const gup = () => { if (gd) { gd = null; drawW(); } }; grip.addEventListener('pointerup', gup); grip.addEventListener('pointercancel', gup);
grip.addEventListener('click', e => { if (e.detail) return; const L = Object.keys(SZ); wz = L[(L.indexOf(wz) + 1) % 6]; drawW(); });
new ResizeObserver(() => { zk = Math.min(1, (board.clientWidth - 32) / 470, (board.clientHeight - 32) / 470); wid.style.zoom = zk; }).observe(board);
watch(board); jobs.push((d, t) => { if (!vis(board)) return; ws.w.step(d); ws.h.step(d); wid.style.width = ws.w.x + 'px'; wid.style.height = ws.h.x + 'px'; if (!calm) weq.forEach((e, i) => e.style.transform = `scaleY(${.15 + .8 * clamp(beat(t + i * .09) * (.6 + .4 * Math.sin(t * 7 + i * 1.7)), 0, 1)})`); });
setInterval(() => $('#w-sec')?.setAttribute('transform', `rotate(${new Date().getSeconds() * 6} 50 50)`), 1000); drawW();

/* ================= текст с экрана и пипетка ================= */
const poster = $('#poster'), sel = $('#sel'), oo = $('#ocr-out'); let od = null, otext = '';
$$('p', poster).forEach(p => p.innerHTML = p.textContent.split(' ').map(w => `<w>${w}</w>`).join(' '));
const grab = test => { const L = $$('p', poster).map(p => $$('w', p).filter(w => { const on = test(w, p); w.classList.toggle('on', on); return on; }).map(w => w.textContent).join(' ')).filter(Boolean); otext = L.join('\n'); oo.textContent = otext || 'Здесь текста нет, обведите надпись'; };
poster.addEventListener('pointerdown', e => { const p = e.target.closest('p'); if (e.pointerType !== 'mouse') { od = {tap: p}; return; } const r = poster.getBoundingClientRect(); od = {x: e.clientX, y: e.clientY, r, p}; poster.setPointerCapture(e.pointerId); });
poster.addEventListener('pointermove', e => { if (!od || !od.r) return; const {r} = od, x = clamp(e.clientX, r.left, r.right), y = clamp(e.clientY, r.top, r.bottom), a = {l: Math.min(od.x, x), t: Math.min(od.y, y), R: Math.max(od.x, x), b: Math.max(od.y, y)}; od.a = a; sel.style.cssText = `display:block;left:${a.l - r.left}px;top:${a.t - r.top}px;width:${a.R - a.l}px;height:${a.b - a.t}px`; grab(w => { const q = w.getBoundingClientRect(), W = Math.min(q.right, a.R) - Math.max(q.left, a.l), H = Math.min(q.bottom, a.b) - Math.max(q.top, a.t); return W > 0 && H > 0 && W * H > q.width * q.height * .4; }); });
poster.addEventListener('pointerup', () => { if (!od) return; const {a, p, tap} = od; od = null; const q = tap || !a || a.R - a.l < 8 && a.b - a.t < 8 ? tap || p : 0; if (q) { sel.style.display = 'none'; grab((w, x) => x === q); } if (otext && a) copy(otext); });
poster.addEventListener('pointercancel', () => od = null);
$('#ocr-copy').addEventListener('click', () => otext && copy(otext)); { const l = $$('p', poster); grab((w, p) => p === l[2] || p === l[3]); }
const pc = $('#pick-c'), px = pc.getContext('2d', {willReadFrequently: true}), lp = $('#loupe'), lx = lp.getContext('2d'), picker = $('#picker'), im = new Image(); let hex = '#FFFFFF', data = null;
const pickAt = (cx, cy) => {
  const r = picker.getBoundingClientRect(), k = Math.max(r.width / 800, r.height / 500), x = clamp((cx - r.left - r.width / 2) / k + 400, 0, 799) | 0, y = clamp((cy - r.top - r.height / 2) / k + 250, 0, 499) | 0;
  if (!data) return; const i = (y * 800 + x) * 4; hex = '#' + [0, 1, 2].map(n => data[i + n].toString(16).padStart(2, '0')).join('').toUpperCase();
  lx.imageSmoothingEnabled = false; lx.clearRect(0, 0, 132, 132); lx.drawImage(pc, x - 5, y - 5, 11, 11, 0, 0, 132, 132); lx.strokeStyle = 'rgba(255,255,255,.25)'; lx.beginPath(); for (let n = 12; n < 132; n += 12) { lx.moveTo(n, 0); lx.lineTo(n, 132); lx.moveTo(0, n); lx.lineTo(132, n); } lx.stroke(); lx.strokeStyle = '#fff'; lx.lineWidth = 2; lx.strokeRect(60, 60, 12, 12); lx.lineWidth = 1;
  lp.style.transform = `translate(${cx - r.left - 66}px,${cy - r.top - 66}px)`; $('#pick-out').textContent = hex; $('#pick-sw').style.background = hex;
};
im.onload = () => { px.drawImage(im, 620, 180, 1360, 850, 0, 0, 800, 500); try { data = px.getImageData(0, 0, 800, 500).data; } catch { $('#pick-out').textContent = 'Пипетка работает на сайте'; } const r = picker.getBoundingClientRect(); pickAt(r.left + r.width * .62, r.top + r.height * .36); };
im.src = 'wall-dusk.webp';
picker.addEventListener('pointermove', e => pickAt(e.clientX, e.clientY)); picker.addEventListener('pointerdown', e => pickAt(e.clientX, e.clientY)); picker.addEventListener('click', () => copy(hex)); $('#pick-copy').addEventListener('click', () => copy(hex));

/* ================= весь список ================= */
const F = {
  'Остров': [['Открывается наведением или кликом, места не занимает', '#top'], ['Перетаскивается куда угодно, прячется смахиванием вверх', '#top'], ['Движение на настоящих пружинах, одинаковое на 60 и 144 Гц', '#glass'], ['Жидкое стекло, которое преломляет обои', '#glass'], ['Две активности сразу: вторая отрывается пузырём', '#top'], ['Живёт сверху, сбоку экрана или в панели задач'], ['Размер, своя раскладка вкладок и плиток, закрепление открытым', '#top'], ['Клики проходят сквозь всё, кроме самого острова'], ['Переезжает на монитор, где курсор']],
  'Музыка': [['Любой плеер: Spotify, Яндекс Музыка, браузеры, Apple Music, AIMP', '#top'], ['Выбор, за каким плеером следить', '#top'], ['Текст песни строка за строкой, можно прямо в пилюле', '#top'], ['Перемотка, повтор, избранное', '#top'], ['Таймер сна на 15–90 минут или до конца трека', '#top'], ['Громкость отдельно для каждой программы'], ['Колонки и наушники переключаются одним нажатием', '#top'], ['Полоски в такт и тень цвета обложки', '#top']],
  'Время и дела': [['Таймер, помодоро и секундомер', '#top'], ['Будильники с повтором минуту и "Отложить"'], ['Напоминания обычными словами: "завтра 9:00"', '#top'], ['Календари Google, Outlook и Яндекс по ссылке ICS'], ['Вход в звонок прямо из напоминания'], ['Утренняя и вечерняя карточки: погода, первая встреча'], ['Заметки', '#top'], ['Погода по часам с ветром, УФ и осадками', '#top']],
  'Экран и текст': [['Скриншот области и всего экрана, редактор с пером и ластиком', '#top'], ['Текст с картинки, перевод, QR-коды', '#ocr'], ['Пипетка', '#pick'], ['Запись экрана'], ['Буфер обмена: 30 последних текстов, картинок и файлов', '#top'], ['Пароли из менеджеров паролей в историю не попадают'], ['Раскладка исправляется после пробела', '#layout'], ['Регистр, транслит и очистка текста'], ['Командная строка по Alt+Space']],
  'Файлы': [['Бросьте файл на остров: поделиться, сжать, конвертировать', '#top'], ['Полка для временных файлов'], ['Загрузки со скоростью и временем'], ['Копирование и распаковка видны кольцом в пилюле']],
  'Уведомления': [['Telegram, Discord, Viber и другие всплывают на острове', '#top'], ['Край острова светится цветом программы', '#top'], ['Правила: свой цвет, без текста, не показывать'], ['Точки микрофона и камеры, как на телефоне', '#top'], ['Режим "Не беспокоить" с отсчётом', '#top'], ['Звонок Discord отдельным островком'], ['Заряд наушников и мышей']],
  'Внешний вид': [['Ателье: каждая часть острова меняется на глазах', '#atelier'], ['Образы по программе или по времени', '#atelier'], ['12 тем, галерея и свои темы одной строкой'], ['Живые сцены: сакура, закат, листопад, северное сияние'], ['Снег, гирлянда и шапки сами с 1 декабря по 14 января', '#top'], ['40 персонажей и 7 эмоций', '#pets'], ['Своя строка в пилюле с погодой, песней, встречей']],
  'Рабочий стол': [['Больше 30 виджетов в шести размерах', '#widgets'], ['Стекло виджетов работает и на живых обоях'], ['Виджет-папка для программ и файлов'], ['Значки прячутся одной кнопкой'], ['Любимые программы внизу острова']],
  'Система и игры': [['Процессор, видеокарта, память, температуры', '#top'], ['FPS и нагрузка в играх'], ['Сам прячется в играх и полноэкранном видео'], ['Wi-Fi, Bluetooth, VPN, сон и выключение'], ['Облегчённая графика для слабых ПК']],
  'ИИ': [['Чат с Claude, Gemini, DeepSeek и ещё шестью нейросетями'], ['Запросы Claude Code и Codex: разрешить или запретить прямо на острове'], ['Персонаж печатает, пока вы пишете в чат']]
};
const list = $('#list'), find = $('#find'), small = matchMedia('(max-width:700px)'); small.addEventListener('change', () => drawList());
const drawList = () => { const q = find.value.trim().toLowerCase().replace(/ё/g, 'е'), H = Object.entries(F).map(([g, L]) => { const M = L.filter(([t]) => !q || (g + ' ' + t).toLowerCase().replace(/ё/g, 'е').includes(q)); return M.length ? `<details${q || !small.matches ? ' open' : ''}><summary>${g}<small>${M.length}</small></summary><ul>${M.map(([t, h]) => `<li>${h ? `<a href="${h}">${t}</a>` : t}</li>`).join('')}</ul></details>` : ''; }).join(''); list.innerHTML = H; $('#none').hidden = !!H; };
find.addEventListener('input', drawList); drawList();

/* ================= Atoll Lite ================= */
const lt = $('#lt-pill'), L = {lang: 'РУ', caps: false, cam: false, tray: 0, act: null}; let ltT;
const lite = (h, w = 300, H = 56, ms = 2200) => { lt.style.setProperty('--w', w + 'px'); lt.style.setProperty('--h', H + 'px'); lt.innerHTML = h; clearTimeout(ltT); if (ms) ltT = setTimeout(L.act ? ltAct : ltIdle, ms); };
const ltIdle = () => lite(`${wcov(36)}<span class="mid" data-clock>${clock()}</span>${L.cam ? `<span style="color:#30d158;display:grid">${ic('cam')}</span>` : ''}<span class="eq" style="--c:#ff9b9b"><i style="scale:1 .5"></i><i style="scale:1 .9"></i><i style="scale:1 .7"></i><i style="scale:1 .4"></i></span>`, 300, 56, 0);
const ltAct = () => { const a = L.act; lite(`<span style="color:#ff9f0a;display:grid">${ic('gear')}</span><span class="tx">${esc(a.say)}<small>${esc(a.text)}</small></span>${a.p === null ? '' : `<span class="tr" style="max-width:120px"><i style="width:${a.p}%;background:#ff9f0a"></i></span><span>${a.p}%</span>`}`, 400, 68, 0); clearTimeout(ltT); ltT = setTimeout(() => { L.act = null; ltIdle(); }, a.ms); };
const sides = () => { $('#lt-l').innerHTML = L.caps ? '⇪' : L.lang; $('#lt-l').style.color = L.caps ? '#30d158' : ''; $('#lt-r').innerHTML = L.tray || ic('tray'); };
const pop = el => calm || el.animate([{scale: .7}, {scale: 1.12}, {scale: 1}], {duration: 380, easing: 'ease-out'});
const lang = () => { L.lang = L.lang === 'РУ' ? 'EN' : 'РУ'; sides(); pop($('#lt-l')); lite(`<span class="mid">${L.lang === 'РУ' ? 'Русский' : 'English'}</span>`, 210); };
const caps = on => { if (on === L.caps) return; L.caps = on; sides(); pop($('#lt-l')); lite(`<span class="mid">Caps Lock ${on ? 'включён' : 'выключен'}</span>`, 300); };
const tray = () => { L.tray++; sides(); pop($('#lt-r')); lite(`<span style="display:grid">${ic('tray')}</span><span class="mid" style="font-size:17px">В лотке: ${L.tray}</span>`, 240); };
const lvl = i => e => { const v = e.target.value; e.target.style.setProperty('--v', v + '%'); lite(`<span style="display:grid">${ic(i)}</span><span class="tr"><i style="width:${v}%"></i></span><span style="width:46px;text-align:right">${v}%</span>`, 320); };
$('#lt-vol').addEventListener('input', lvl('spk')); $('#lt-br').addEventListener('input', lvl('sun')); $('#lt-lang').onclick = $('#lt-l').onclick = lang; $('#lt-caps').onclick = () => caps(!L.caps); $('#lt-tray').onclick = $('#lt-r').onclick = tray;
$('#lt-cam').onclick = () => { L.cam = !L.cam; lite(`<span style="color:${L.cam ? '#30d158' : '#fff'};display:grid">${ic('cam')}</span><span class="mid" style="font-size:17px">Камера ${L.cam ? 'включена' : 'выключена'}</span>`, 290); };
addEventListener('keydown', e => { if (e.key === 'CapsLock' && vis($('#lite'))) setTimeout(() => caps(e.getModifierState('CapsLock')), 0); }); addEventListener('keyup', e => { if (e.key === 'CapsLock' && vis($('#lite'))) caps(e.getModifierState('CapsLock')); });
$('#lt-cmd').addEventListener('submit', e => { e.preventDefault(); const v = $('#lt-in').value, g = k => v.match(new RegExp(`--${k}\\s+(?:"([^"]*)"|(\\S+))`)); if (/--end\b/.test(v)) { L.act = null; ltIdle(); return; } const s = g('say'); if (!s) { toast('Нужен параметр --say "Название"'); return; } const t = g('text'), p = g('progress'), f = g('for'); L.act = {say: s[1] ?? s[2], text: t ? t[1] ?? t[2] : '', p: p ? clamp(parseInt(p[2] || p[1]) || 0, 0, 100) : null, ms: clamp(f ? +(f[2] || f[1]) || 60 : 60, 1, 600) * 1000}; ltAct(); });
watch($('#lite')); sides(); ltIdle();

/* ================= установка ================= */
const win10 = /Windows/.test(navigator.userAgent), phone = /Android|iPhone|iPad|Mobile/.test(navigator.userAgent);
if (phone) { $('#onphone').hidden = $('#sendrow').hidden = false; $('.copy .btn').textContent = 'Отправить себе на ПК'; $('.copy .btn').removeAttribute('data-get'); $('.copy .btn').href = '#install'; }
$('#send').addEventListener('click', async () => { const u = location.href.split('#')[0]; if (navigator.share) try { await navigator.share({title: 'Atoll для Windows', url: u}); return; } catch (e) { if (e.name === 'AbortError') return; } copy(u); });
$('#ss-more').onclick = () => { $('#ss-2').hidden = $('#ss-run').hidden = false; $('#ss-more').hidden = true; $('#ss-cap').textContent = 'Теперь видна кнопка "Выполнить в любом случае". Её и нажимайте.'; };
$('#ss-run').onclick = () => { $('#ss-cap').textContent = 'Всё верно. В настоящем окне после этого начнётся установка.'; }; $('#ss-no').onclick = () => { $('#ss-cap').textContent = 'Эта кнопка закроет окно, и установка не начнётся.'; };
const put = (k, v) => $$(`[data-v=${k}]`).forEach(e => e.textContent = v);
const gh = async (path, key) => { try { const c = JSON.parse(sessionStorage.getItem(key)); if (c) return c; } catch {} const r = await fetch('https://api.github.com/repos/' + REPO + path); if (!r.ok) throw 0; const j = await r.json(); return j; };
gh('/releases/latest', 'rel').then(j => {
  const d = j.a ? j : {v: j.tag_name.replace(/^v/, ''), at: j.published_at, a: j.assets.map(a => [a.name, a.size, a.browser_download_url])}; try { sessionStorage.setItem('rel', JSON.stringify(d)); } catch {}
  const f = q => d.a.find(a => q.test(a[0])), s = f(/setup\.exe$/i), z = f(/\.zip$/i); if (!s) return;
  put('ver', d.v); put('size', Math.round(s[1] / 1e6) + ' МБ'); put('date', new Date(d.at).toLocaleDateString('ru', {day: 'numeric', month: 'long', year: 'numeric'}).replace(' г.', '')); $$('[data-get=setup]').forEach(a => a.href = s[2]); if (z) $$('[data-get=zip]').forEach(a => a.href = z[2]);
}).catch(() => {});
gh('', 'repo').then(j => { const n = j.n || j.stargazers_count; if (n) { put('stars', n.toLocaleString('ru')); try { sessionStorage.setItem('repo', JSON.stringify({n})); } catch {} } }).catch(() => {});
$$('[data-date]').forEach(e => e.textContent = dt({weekday: 'long', day: 'numeric', month: 'long'})); $$('[data-clock]').forEach(e => e.textContent = clock());

$$('#lite input[type=range]').forEach(e => e.style.setProperty('--v', e.value + '%'));

/* запуск: остров появляется из точки и раскрывается */
window.AtollSite = {Spring, jobs, vis, watch, mount, calm, mouse, clamp};
drawFiles(); drawPill(); S.open = false; setOpen(false); isle.style.visibility = '';
setTimeout(() => { if (!S.used) setOpen(true); }, calm ? 0 : 420);
requestAnimationFrame(t => { last = t; loop(t); });
}
