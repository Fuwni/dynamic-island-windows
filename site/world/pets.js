/* Персонажи Atoll: рисунки перенесены из Views/CharacterView*.cs, единица — пиксель поля 30 x 22 */
const Pets = (() => {
const P = (X, Y) => ({X, Y}), RC = (x, y, w, h) => ({x, y, w, h}), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const CO = (r, g, b) => `rgb(${r},${g},${b})`, CA = (a, r, g, b) => `rgba(${r},${g},${b},${(a / 255).toFixed(3)})`;
const LG = (a, b, deg) => ({lin: deg, a, b}), RD = (a, b) => ({rad: 1, a, b}), PN = (b, w) => ({b, w}), T = (k, ...a) => ({k, a});
const N = v => +v.toFixed(2);
class Geo {
  d = ''; box = [1e9, 1e9, -1e9, -1e9]; shut = false;
  _(p) { const b = this.box; b[0] = Math.min(b[0], p.X); b[1] = Math.min(b[1], p.Y); b[2] = Math.max(b[2], p.X); b[3] = Math.max(b[3], p.Y); return N(p.X) + ' ' + N(p.Y); }
  BeginFigure(p, fill, shut) { if (this.shut) this.d += 'Z'; this.shut = shut; this.d += 'M' + this._(p); }
  LineTo(p) { this.d += 'L' + this._(p); }
  QuadraticBezierTo(a, b) { this.d += `Q${this._(a)} ${this._(b)}`; }
  BezierTo(a, b, c) { this.d += `C${this._(a)} ${this._(b)} ${this._(c)}`; }
  ArcTo(p, s, rot, large, sweep) { this.d += `A${N(s.X)} ${N(s.Y)} ${rot} ${large ? 1 : 0} ${sweep} ${this._(p)}`; }
  Add(g) { this.d += g.d; for (const i of [0, 1]) { this.box[i] = Math.min(this.box[i], g.box[i]); this.box[i + 2] = Math.max(this.box[i + 2], g.box[i + 2]); } }
  get path() { return new Path2D(this.d + (this.shut ? 'Z' : '')); }
}
const EG = (c, rx, ry) => { const g = new Geo(); g.BeginFigure(P(c.X - rx, c.Y), 1, true); g.ArcTo(P(c.X + rx, c.Y), P(rx, ry), 0, 1, 1); g.ArcTo(P(c.X - rx, c.Y), P(rx, ry), 0, 1, 1); g.d += 'Z'; g.shut = false; g.box = [c.X - rx, c.Y - ry, c.X + rx, c.Y + ry]; return g; };
const RG = (r, rx) => ({get path() { const p = new Path2D(); p.roundRect(r.x, r.y, r.w, r.h, rx); return p; }});
class Without { constructor(a, b) { this.a = a; this.b = b; } }
class DC {
  constructor(c) { this.c = c; }
  ink(b, box) {
    if (typeof b === 'string') return b;
    const [x, y, X, Y] = box, w = X - x, h = Y - y; let g;
    if (b.rad) g = this.c.createRadialGradient(x + w / 2, y + h / 2, 0, x + w / 2, y + h / 2, Math.max(w, h) / 2);
    else { const a = b.lin * Math.PI / 180; g = this.c.createLinearGradient(x, y, x + Math.cos(a) * w, y + Math.sin(a) * h); }
    g.addColorStop(0, b.a); if (b.m) g.addColorStop(.55, b.m); g.addColorStop(1, b.b); return g;
  }
  paint(path, box, fill, pen) {
    const c = this.c;
    if (fill) { c.fillStyle = this.ink(fill, box); c.fill(path); }
    if (pen) { c.strokeStyle = this.ink(pen.b, box); c.lineWidth = pen.w; c.lineCap = c.lineJoin = 'round'; c.stroke(path); }
  }
  DrawEllipse(f, p, o, rx, ry) { const q = new Path2D(); q.ellipse(o.X, o.Y, Math.abs(rx), Math.abs(ry), 0, 0, 7); this.paint(q, [o.X - rx, o.Y - ry, o.X + rx, o.Y + ry], f, p); }
  DrawGeometry(f, p, g) {
    if (g instanceof Without) { const c = this.c, k = new Path2D(g.b.d); k.rect(-60, -60, 200, 200); c.save(); c.clip(k, 'evenodd'); this.paint(g.a.path, g.a.box, f, p); c.restore(); }
    else this.paint(g.path, g.box, f, p);
  }
  DrawLine(p, a, b) { const q = new Path2D(); q.moveTo(a.X, a.Y); q.lineTo(b.X, b.Y); this.paint(q, [a.X, a.Y, b.X, b.Y], null, p); }
  DrawRectangle(f, p, r) { const q = new Path2D(); q.rect(r.x, r.y, r.w, r.h); this.paint(q, [r.x, r.y, r.x + r.w, r.y + r.h], f, p); }
  DrawRoundedRectangle(f, p, r, rx) { const q = new Path2D(); q.roundRect(r.x, r.y, r.w, Math.max(0, r.h), rx); this.paint(q, [r.x, r.y, r.x + r.w, r.y + r.h], f, p); }
  PushTransform(t) { const c = this.c; c.save(); const [a, b, x, y] = t.a; if (t.k === 'r') { c.translate(b, x); c.rotate(a * Math.PI / 180); c.translate(-b, -x); } else { c.translate(x, y); c.scale(a, b); c.translate(-x, -y); } }
  PushOpacity(a) { this.c.save(); this.c.globalAlpha *= clamp(a, 0, 1); }
  PushClip(g) { this.c.save(); this.c.clip(g.path); }
  Pop() { this.c.restore(); }
}
const Ink = CO(27, 27, 31), Paper = CO(246, 246, 248), Pink = CO(255, 159, 181), Orange = CO(255, 138, 61), Yellow = CO(255, 210, 74), Green = CO(91, 194, 106), Blue = CO(90, 200, 250),
  InkThin = PN(Ink, .7), InkLine = PN(Ink, 1.1), DogFur = '#e8b87a', DogEar = '#9a6238', FoxTip = '#5a3422', BearFur = '#a9714b', BearLight = '#e6c3a1', FrogDark = '#3e9e4e',
  PenguinBody = '#2e3852', PigSkin = '#ffb0c2', PigSnout = '#f27f9c', KoalaFur = '#a7aeba', KoalaEar = '#e3e6ec', MouseFur = '#c9cdd6', OctoBody = '#b07cf5', CapRed = '#ff5a5f', Stem = '#fff1dc',
  CactusGreen = '#4cb86b', AlienSkin = '#7be08a', AlienGlow = '#d6ffdc', BatBody = '#6b57a8', MoonGold = '#ffe082', SunCore = '#ffc23a', FlameOuter = '#ff742b', FlameInner = '#ffd35a',
  PumpkinLight = '#ffa845', PumpkinGlow = '#ffe87a', PumpkinStem = '#5a9e4b', LoveBrush = '#ff5c8a', AngryBrush = '#ff453a', TearBrush = '#6cc4ff', StarBrush = '#ffd34d', ShadesBrush = '#0e0e12',
  ShadesRim = PN('#9a9ca4', .9), BlushBrush = 'rgba(255,122,156,.5)', HatVelvet = {lin: 45, a: '#f2443e', m: '#d3222a', b: '#9e121c'}, HatFur = LG('#fff', '#dce2ea', 90), HatFold = PN('rgba(110,8,16,.33)', .5),
  Skin = '#ffd7b8', SkinShade = '#f2b898', Beard = LG('#fff', '#dde4ee', 90), Fur = '#9c623a', FurLight = '#d9a87a', RedNose = RD('#ff6b6b', '#d31422'), ElfGreen = LG('#46c05c', '#1e8a3a', 70), Gold = '#ffc83d',
  AntlerPen = PN('#e8c996', 1.5);
const ALL = [['eyes', 'Глазки'], ['cat', 'Кот'], ['ghost', 'Призрак'], ['robot', 'Робот'], ['fish', 'Рыбка'], ['planet', 'Планета'], ['slime', 'Слайм'], ['pulse', 'Пульс'], ['bunny', 'Зайчик'], ['owl', 'Сова'],
  ['dino', 'Дино'], ['star', 'Звёздочка'], ['cloud', 'Облачко'], ['dog', 'Пёсик'], ['fox', 'Лиса'], ['panda', 'Панда'], ['bear', 'Мишка'], ['frog', 'Лягушка'], ['penguin', 'Пингвин'], ['chick', 'Цыплёнок'],
  ['pig', 'Хрюша'], ['koala', 'Коала'], ['mouse', 'Мышка'], ['bee', 'Пчёлка'], ['octopus', 'Осьминог'], ['mushroom', 'Грибочек'], ['cactus', 'Кактус'], ['alien', 'Пришелец'], ['bat', 'Летучая мышь'],
  ['moon', 'Луна'], ['sun', 'Солнышко'], ['flame', 'Огонёк'], ['drop', 'Капелька'], ['heart', 'Сердечко'], ['pumpkin', 'Тыква'], ['santa', 'Дед Мороз'], ['reindeer', 'Олень'], ['elf', 'Эльф']];
const EMO = ['Love', 'Angry', 'Surprised', 'Sad', 'Dizzy', 'Laugh', 'Cool'], ET = 2.4, FACE = {dino: 8.5, fish: 4.5, moon: -4}, heads = {};
class Pet {
  _fg = '#fff'; _dark = '#000'; _accent = '#30d158'; _t = Math.random() * 20; _blink = 0; _next = 0; _happy = 0; _jump = 0; _jv = 0; _lookX = 0; _lookY = 0; lookX = 0; lookY = 0;
  _beat = 0; beat = 0; _emote = ''; _emoNow = ''; _emoteLeft = 0; _measuring = false; Mood = 'Idle'; hat = false;
  constructor(kind) { this.kind = kind; }
  emote(which) { let e = which; while (!e || !which && e === this._emote) e = EMO[Math.random() * 7 | 0]; this._emote = e; this._emoteLeft = ET; this._jv -= e === 'Surprised' ? 84 : 42; return e; }
  cheer() { this._jv -= 70; this._happy = 1.3; }
  tick(dt) {
    dt = Math.min(dt, .05); this._t += dt;
    this._jv += (-260 * this._jump - 9 * this._jv) * dt; this._jump += this._jv * dt;
    this._happy -= dt; this._emoteLeft -= dt;
    this._lookX += (this.lookX - this._lookX) * Math.min(1, dt * 12); this._lookY += (this.lookY - this._lookY) * Math.min(1, dt * 12);
    this._beat += (this.beat - this._beat) * Math.min(1, dt * (this.beat > this._beat ? 30 : 6));
    if (this._t > this._next) { this._blink = 1; this._next = this._t + 2.2 + Math.random() * 4; } else this._blink = Math.max(0, this._blink - dt * 9);
  }
  body(dc, w, cx, cy, y, mood) {
    const k = this.kind, f = this['Draw' + k[0].toUpperCase() + k.slice(1)];
    if (k === 'eyes') { this.Eye(dc, cx - 6.4, y - .5, 5.9, 6.5, mood, this._fg, this._dark); this.Eye(dc, cx + 6.4, y - .5, 5.9, 6.5, mood, this._fg, this._dark); }
    else if (k === 'pulse') f.call(this, dc, w, cy, mood);
    else if (k === 'fish' || k === 'slime') f.call(this, dc, cx, cy, mood);
    else f.call(this, dc, cx, y, mood);
  }
  draw(ctx) {
    const dc = new DC(ctx), w = 30, h = 22, cx = 15, cy = 11, et = ET - this._emoteLeft, t = this._t;
    const e = this._emoNow = this._emoteLeft > 0 ? this._emote : '';
    let mood = this._happy > 0 || e === 'Laugh' ? 'Happy' : this.Mood;
    if (e && e !== 'Laugh' && (mood === 'Sleep' || mood === 'Think')) mood = 'Idle';
    ctx.save();
    if (e) {
      let rot = 0, sx = 1, sy = 1, dx = 0, dy = 0;
      if (e === 'Angry') dx = Math.sin(t * 55) * .9;
      if (e === 'Dizzy') rot = Math.sin(t * 5) * 9;
      if (e === 'Laugh') dy = -Math.abs(Math.sin(t * 16)) * 1.6;
      if (e === 'Surprised') { const k = Math.exp(-et * 6); sy = 1 + .25 * k; sx = 1 - .12 * k; }
      if (e === 'Sad') { dy = 1.2; sy = .95; }
      if (e === 'Love') sx = sy = 1 + Math.sin(t * 8) * .04;
      if (e === 'Cool') dy = Math.sin(t * 4) > .8 ? .6 : 0;
      ctx.translate(cx + dx, cy + dy); ctx.rotate(rot * Math.PI / 180); ctx.translate(-cx, -cy);
      ctx.translate(cx, h * .8); ctx.scale(sx, sy); ctx.translate(-cx, -h * .8);
    }
    const dance = mood === 'Music' ? Math.abs(Math.sin(t * 7)) * (1.2 + this._beat * 3.2) : 0, breathe = Math.sin(t * (mood === 'Sleep' ? 1.2 : 2.2)) * .5;
    const y = cy + this._jump * .1 - dance + breathe;
    this.body(dc, w, cx, cy, y, mood);
    if (this.hat && !['santa', 'elf', 'pulse'].includes(this.kind)) this.DrawHat(dc, w, h, cx, cy, y);
    if (e === 'Cool') this.Shades(dc, cx, y - .5, et);
    ctx.restore();
    if (e) this.DrawEmotion(dc, w, h, cx, cy, et);
    if (mood === 'Sleep') { const life = t * .5 % 1; ctx.save(); ctx.globalAlpha *= 1 - life; ctx.fillStyle = this._fg; ctx.font = `700 ${6 + life * 2}px Inter,sans-serif`; ctx.fillText('z', w - 5 - life * 2, 11 - life * 4); ctx.restore(); }
    if (mood === 'Think') this.DrawDots(dc, w - 8, 3);
  }
  head(w, h, cx, cy) {
    if (heads[this.kind]) return heads[this.kind];
    const k = 4, scan = y => {
      const cv = document.createElement('canvas'), pw = cv.width = w * k, ph = cv.height = h * k, c = cv.getContext('2d', {willReadFrequently: true});
      c.scale(k, k); this.body(new DC(c), w, cx, cy, y, 'Idle');
      const px = c.getImageData(0, 0, pw, ph).data, on = (x, r) => px[(r * pw + x) * 4 + 3] > 60, face = cx + (FACE[this.kind] || 0);
      const m = face * k | 0, lo = Math.max(0, (face - w * .36) * k | 0), hi = Math.min(pw - 1, (face + w * .36) * k | 0);
      for (let r = 0; r < ph; r++) { if (!on(m, r)) continue; let a = m, b = m; while (a > lo && on(a - 1, r)) a--; while (b < hi && on(b + 1, r)) b++; if (b - a + 1 >= w * k * .2) return [r / k, (a + b) / 2 / k, (b - a + 1) / k]; }
      for (let r = 0; r < ph; r++) { let n = 0, f = -1, l = -1; for (let x = lo; x <= hi; x++) if (on(x, r)) { n++; if (f < 0) f = x; l = x; } if (n >= w * k * .25) return [r / k, (f + l) / 2 / k, (l - f + 1) / k]; }
    };
    const emo = this._emoNow; this._measuring = true; this._emoNow = '';
    const a = scan(cy), u = scan(cy - 2); this._measuring = false; this._emoNow = emo;
    return heads[this.kind] = a ? {Dx: a[1] - cx, Dy: a[0] - cy, Width: clamp(a[2] * .8, w * .3, w * .46), FollowsY: u && Math.abs(a[0] - u[0] - 2) < .6 ? 1 : 0} : {Dx: 0, Dy: -h * .4, Width: w * .5, FollowsY: 1};
  }
  Eye(dc,x,y,rx,ry,mood,white,pupil,small=false){
    switch (this._emoNow) {
        case 'Love':
            dc.DrawGeometry(LoveBrush, null, this.HeartGeometry(x, y + 0.4, rx * 0.95));
            return;
        case 'Dizzy':
            this.Spiral(dc, x, y, Math.max(rx, ry) * 0.95, white, small ? 0.9 : 1.2);
            return;
        case 'Surprised':
            dc.DrawEllipse(white, null, P(x, y), rx * 1.05, ry * 1.12);
            dc.DrawEllipse(pupil, null, P(x, y), rx * 0.3, rx * 0.3);
            return;
        case 'Angry':
        case 'Sad':
        {
            let angry = this._emoNow === 'Angry';
            let side = x < 30 / 2 ? -1 : 1;
            dc.DrawEllipse(white, null, P(x, y + (angry ? 0.6 : 0.3)), rx, ry * (angry ? 0.8 : 0.9));
            let prr = rx * 0.6;
            dc.DrawEllipse(pupil, null, P(x - side * (angry ? 0.8 : 0), y + (angry ? 1 : ry * 0.35)), prr, prr);
            let brow = PN(white, small ? 1.1 : 1.5);
            let inner = angry ? y - ry * 0.55 : y - ry * 1.3, outer = angry ? y - ry * 1.3 : y - ry * 0.75;
            dc.DrawLine(brow, P(x - side * rx * 1.05, inner), P(x + side * rx * 0.95, outer));
            return;
        }
    }
    if (mood === 'Sleep') {
        let pen = PN(white, small ? 1.2 : 1.6);
        dc.DrawGeometry(null, pen, this.Arc(x - rx * 0.8, y + 1, x + rx * 0.8, y + 1, rx * 0.5));
        return;
    }
    if (mood === 'Happy') {
        let pen = PN(white, small ? 1.3 : 1.8);
        dc.DrawGeometry(null, pen, this.Arc(x - rx * 0.8, y + 1.5, x + rx * 0.8, y + 1.5, -rx * 0.9));
        return;
    }
    let open = this._measuring ? 1 : 1 - this._blink;
    let lookY = mood === 'Think' ? -0.9 : this._lookY, lookX = mood === 'Think' ? 0.5 : this._lookX;
    dc.DrawEllipse(white, null, P(x, y + (1 - open) * ry * 0.35), rx * (1 + (1 - open) * 0.12), Math.max(0.6, ry * open));
    if (open < 0.4) return;
    let pr = small ? rx * 0.66 : rx * 0.64;
    let p = P(x + lookX * (rx - pr) * 0.9, y + lookY * (ry - pr) * 0.85);
    dc.DrawEllipse(pupil, null, p, pr, pr * Math.min(1, open + 0.2));
    let shine = '#fff';
    dc.DrawEllipse(shine, null, P(p.X + pr * 0.32, p.Y - pr * 0.36), pr * (small ? 0.34 : 0.36), pr * (small ? 0.34 : 0.36));
    if (!small) dc.DrawEllipse(shine, null, P(p.X - pr * 0.38, p.Y + pr * 0.38), pr * 0.15, pr * 0.15);
  }
  Blush(dc,x,y,r){
    let a = this.Mood === 'Sleep' ? 0.5 : this._happy > 0 ? 1 : 0.8;
    dc.PushOpacity(a);
    dc.DrawEllipse(BlushBrush, null, P(x, y), r, r * 0.62);
    dc.Pop();
  }
  Mouth(dc,x,y,mood,size,brush){
    let pen = PN(brush, 1.1);
    switch (mood) {
        case 'Think':
            dc.DrawEllipse(null, pen, P(x, y), size * 0.6, size * 0.7);
            break;
        case 'Sleep':
            dc.DrawLine(pen, P(x - size * 0.6, y), P(x + size * 0.6, y));
            break;
        case 'Music':
            dc.DrawEllipse(brush, null, P(x, y), size * 0.7, size * (0.4 + this._beat * 0.8));
            break;
        default:
            let wide = this._happy > 0 ? 1.6 : 1;
            dc.DrawGeometry(null, pen, this.Arc(x - size * wide, y - 0.4, x + size * wide, y - 0.4, size * 0.55 * wide));
            break;
    }
  }
  Arc(x1,y1,x2,y2,bulge){
    let g = new Geo();
    for(const c of [g]) {
        c.BeginFigure(P(x1, y1), false, false);
        c.QuadraticBezierTo(P((x1 + x2) / 2, y1 + bulge * 2), P(x2, y2), true, true);
    }
    return g;
  }
  DrawCat(dc,cx,y,mood){
    let twitch = Math.max(0, Math.sin(this._t * 1.3 + 1)) > 0.97 ? 1.2 : 0;
    let ears = new Geo();
    for(const c of [ears]) {
        c.BeginFigure(P(cx - 9, y - 2), true, true);
        c.LineTo(P(cx - 8.5, y - 10 - twitch), true, true);
        c.LineTo(P(cx - 2.5, y - 6), true, true);
        c.BeginFigure(P(cx + 9, y - 2), true, true);
        c.LineTo(P(cx + 8.5, y - 10), true, true);
        c.LineTo(P(cx + 2.5, y - 6), true, true);
    }
    dc.DrawGeometry(this._fg, null, ears);
    dc.DrawEllipse(this._fg, null, P(cx, y + 1), 10, 7.6);
    this.Eye(dc, cx - 4.2, y, 2.6, 3, mood, this._dark, this._fg, true);
    this.Eye(dc, cx + 4.2, y, 2.6, 3, mood, this._dark, this._fg, true);
    dc.DrawEllipse((CO(0xFF, 0x8F, 0xA3)), null, P(cx, y + 3.4), 1.1, 0.8);
    let wp = PN(this._dark, 0.6);
    dc.DrawLine(wp, P(cx - 9.5, y + 3), P(cx - 5.5, y + 3.6));
    dc.DrawLine(wp, P(cx + 9.5, y + 3), P(cx + 5.5, y + 3.6));
  }
  DrawGhost(dc,cx,y,mood){
    y += Math.sin(this._t * 2.4) * 1.2;
    let g = new Geo();
    for(const c of [g]) {
        let l = cx - 8, r = cx + 8, top = y - 9, bottom = y + 8;
        c.BeginFigure(P(l, bottom), true, true);
        c.LineTo(P(l, top + 8), true, true);
        c.ArcTo(P(r, top + 8), P(8, 8), 0, false, 1, true, true);
        c.LineTo(P(r, bottom), true, true);
        for (let i = 0; i <= 8; i++) {
            let x = r - (r - l) * i / 8;
            c.LineTo(P(x, bottom + Math.sin(i * 1.6 + this._t * 6) * 1.5 - 1.5), true, true);
        }
    }
    dc.PushOpacity(0.94);
    dc.DrawGeometry(this._fg, null, g);
    dc.Pop();
    this.Eye(dc, cx - 3.4, y - 2, 2.4, 3.1, mood, this._dark, this._fg, true);
    this.Eye(dc, cx + 3.4, y - 2, 2.4, 3.1, mood, this._dark, this._fg, true);
    if (mood === 'Music') dc.DrawEllipse(this._dark, null, P(cx, y + 3), 1.6, 1 + this._beat * 2);
  }
  DrawRobot(dc,cx,y,mood){
    dc.DrawLine(PN(this._fg, 1.2), P(cx, y - 7), P(cx, y - 10));
    let on = Math.sin(this._t * (mood === 'Music' ? 12 : 3)) > 0 && mood != 'Sleep';
    dc.DrawEllipse(on ? this._accent : this._fg, null, P(cx, y - 10.5), 1.6, 1.6);
    dc.DrawRoundedRectangle(this._fg, null, RC(cx - 10, y - 7, 20, 15), 4.5, 4.5);
    dc.DrawRoundedRectangle(this._dark, null, RC(cx - 8, y - 5, 16, 8), 2.5, 2.5);
    if (mood === 'Sleep') {
        let pen = PN(this._accent, 1.2);
        dc.DrawLine(pen, P(cx - 5.5, y - 1), P(cx - 2, y - 1));
        dc.DrawLine(pen, P(cx + 2, y - 1), P(cx + 5.5, y - 1));
    }
    else
    {
        let eh = mood === 'Happy' ? 1.2 : 3.6 * (1 - this._blink);
        let ox = this._lookX * 1.3, oy = this._lookY * 0.8;
        dc.DrawRoundedRectangle(this._accent, null, RC(cx - 5.6 + ox, y - 1 - eh / 2 + oy, 3.2, Math.max(0.8, eh)), 1, 1);
        dc.DrawRoundedRectangle(this._accent, null, RC(cx + 2.4 + ox, y - 1 - eh / 2 + oy, 3.2, Math.max(0.8, eh)), 1, 1);
    }
    for (let i = 0; i < 4; i++) {
        let mh = mood === 'Music' ? 0.8 + Math.abs(Math.sin(this._t * 9 + i * 1.3)) * (1 + this._beat * 2.5) : 0.9;
        dc.DrawRectangle(this._dark, null, RC(cx - 4.4 + i * 2.4, y + 6.4 - mh, 1.5, mh));
    }
  }
  DrawFish(dc,cx,cy,mood){
    let speed = mood === 'Sleep' ? 0.25 : mood === 'Music' ? 1.5 + this._beat : 0.8;
    let phase = this._t * speed;
    let x = cx + Math.sin(phase) * 5;
    let right = Math.cos(phase) > 0;
    let dir = right ? 1 : -1;
    let y = cy + Math.sin(this._t * 3) * 1.2 + this._jump * 0.1;
    let wag = Math.sin(this._t * (9 + this._beat * 8)) * 2.4;
    let body = (CO(0xFF, 0x9F, 0x0A));
    let tail = new Geo();
    for(const c of [tail]) {
        c.BeginFigure(P(x - dir * 5.5, y), true, true);
        c.LineTo(P(x - dir * 11, y - 4.5 + wag), true, true);
        c.LineTo(P(x - dir * 11, y + 4.5 + wag), true, true);
    }
    dc.DrawGeometry(body, null, tail);
    dc.DrawEllipse(body, null, P(x, y), 7, 4.8);
    dc.DrawEllipse((CA(0x66, 0xFF, 0xFF, 0xFF)), null, P(x + dir * 1, y - 1.6), 4, 1.6);
    this.Eye(dc, x + dir * 3.6, y - 0.8, 1.9, 1.9, mood, '#fff', '#000', true);
    for (let i = 0; i < 2; i++) {
        let life = (this._t * 0.7 + i * 0.5) % 1;
        dc.DrawEllipse(null, PN(this._fg, 0.6), P(x + dir * (8 + i * 2), y - 2 - life * 9), 1 + life * 0.8, 1 + life * 0.8);
    }
  }
  DrawPlanet(dc,cx,y,mood){
    let planet = LG(CO(0x7B, 0x79, 0xF7), CO(0x3A, 0x9B, 0xFF), 60);
    let orbit = this._t * (mood === 'Music' ? 3 + this._beat * 4 : mood === 'Sleep' ? 0.4 : 1.4);
    let moon = P(cx + Math.cos(orbit) * 12, y + Math.sin(orbit) * 3.6);
    let behind = Math.sin(orbit) < 0;
    if (behind) dc.DrawEllipse(this._fg, null, moon, 1.8, 1.8);
    dc.DrawEllipse(planet, null, P(cx, y), 7.4, 7.4);
    this.Eye(dc, cx - 2.6, y - 0.6, 1.9, 2.4, mood, '#fff', '#000', true);
    this.Eye(dc, cx + 2.6, y - 0.6, 1.9, 2.4, mood, '#fff', '#000', true);
    dc.PushTransform(T('r',-14, cx, y));
    dc.DrawGeometry(null, PN((CA(0xD0, 0xFF, 0xD6, 0x0A)), 1.3),
        EG(P(cx, y + 0.5), 12, 3.2));
    dc.Pop();
    dc.DrawEllipse(planet, null, P(cx, y - 3.2), 6.2, 4.4);
    this.Eye(dc, cx - 2.6, y - 0.6, 1.9, 2.4, mood, '#fff', '#000', true);
    this.Eye(dc, cx + 2.6, y - 0.6, 1.9, 2.4, mood, '#fff', '#000', true);
    if (!behind) dc.DrawEllipse(this._fg, null, moon, 1.8, 1.8);
  }
  DrawSlime(dc,cx,cy,mood){
    let squash = Math.sin(this._t * (mood === 'Music' ? 7 : 2.4)) * (mood === 'Music' ? 0.1 + this._beat * 0.22 : 0.05)
                    + clamp(-this._jump * 0.012, -0.25, 0.25);
    let rx = 10 * (1 + squash), ry = 8 * (1 - squash);
    let baseY = cy + 8;
    let green = LG(CO(0x7C, 0xF0, 0x8D), CO(0x22, 0xB3, 0x48), 90);
    let g = new Geo();
    for(const c of [g]) {
        c.BeginFigure(P(cx - rx, baseY), true, true);
        c.BezierTo(P(cx - rx, baseY - ry * 2.3), P(cx + rx, baseY - ry * 2.3), P(cx + rx, baseY), true, true);
    }
    dc.DrawGeometry(green, null, g);
    dc.DrawEllipse((CA(0x70, 0xFF, 0xFF, 0xFF)), null, P(cx - rx * 0.4, baseY - ry * 1.25), 2.2, 1.2);
    let ey = baseY - ry * 0.85;
    this.Eye(dc, cx - 3.4, ey, 2.3, 2.7, mood, '#fff', '#000', true);
    this.Eye(dc, cx + 3.4, ey, 2.3, 2.7, mood, '#fff', '#000', true);
  }
  DrawPulse(dc,w,cy,mood){
    let speed = mood === 'Sleep' ? 0.5 : mood === 'Music' ? 2.4 : 1.2;
    let amp = mood === 'Sleep' ? 2.5 : mood === 'Music' ? 5 + this._beat * 5 : 6;
    if (this._happy > 0) amp = 9;
    let g = new Geo();
    for(const c of [g]) {
        for (let i = 0; i <= 30; i++) {
            let x = 1 + (w - 2) * i / 30;
            let p = (i / 30 * 2 + this._t * speed) % 1;
            let y = cy + (p < .12 ? 0 : p < .18 ? -amp * .25 : p < .24 ? amp * .3 : p < .32 ? -amp : p < .4 ? amp * .55 : 0);
            if (i === 0) c.BeginFigure(P(x, y), false, false);
            else c.LineTo(P(x, y), true, true);
        }
    }
    dc.DrawGeometry(null, PN(this._accent, 1.7), g);
  }
  DrawBunny(dc,cx,y,mood){
    let flop = mood === 'Music' ? Math.sin(this._t * 7) * (6 + this._beat * 14) : Math.sin(this._t * 1.4) * 3;
    let droop = mood === 'Sleep' ? 38 : 0;
    let pink = (CO(0xFF, 0xB3, 0xC6));
    for(const side of [ -1, 1 ]) {
        dc.PushTransform(T('r',side * (12 + droop) + flop * side, cx + side * 3.4, y - 3));
        dc.DrawEllipse(this._fg, null, P(cx + side * 3.4, y - 9), 2.6, 6.2);
        dc.DrawEllipse(pink, null, P(cx + side * 3.4, y - 9), 1.2, 4.4);
        dc.Pop();
    }
    dc.DrawEllipse(this._fg, null, P(cx, y + 1.5), 9, 7);
    this.Eye(dc, cx - 3.6, y + 0.8, 2.3, 2.7, mood, this._dark, this._fg, true);
    this.Eye(dc, cx + 3.6, y + 0.8, 2.3, 2.7, mood, this._dark, this._fg, true);
    dc.DrawEllipse(pink, null, P(cx, y + 4), 1, 0.7);
  }
  DrawOwl(dc,cx,y,mood){
    let body = LG(CO(0x9C, 0x7B, 0x5B), CO(0x6E, 0x52, 0x3A), 90);
    let belly = (CO(0xE9, 0xD8, 0xBF));
    dc.PushTransform(T('r',this._lookX * 9, cx, y + 4));
    let tufts = new Geo();
    for(const c of [tufts]) {
        c.BeginFigure(P(cx - 9, y - 4), true, true); c.LineTo(P(cx - 9.5, y - 10), true, true); c.LineTo(P(cx - 4, y - 7), true, true);
        c.BeginFigure(P(cx + 9, y - 4), true, true); c.LineTo(P(cx + 9.5, y - 10), true, true); c.LineTo(P(cx + 4, y - 7), true, true);
    }
    dc.DrawGeometry(body, null, tufts);
    dc.DrawEllipse(body, null, P(cx, y + 1), 10, 8.5);
    dc.DrawEllipse(belly, null, P(cx, y + 5.5), 5.5, 4);
    let amber = (CO(0xFF, 0xB3, 0x40));
    for(const side of [ -1, 1 ]) {
        dc.DrawEllipse(amber, null, P(cx + side * 4.4, y - 0.5), 4.2, 4.2);
        this.Eye(dc, cx + side * 4.4, y - 0.5, 3.4, 3.4, mood, '#fff', '#000', true);
    }
    let beak = new Geo();
    for(const c of [beak]) {
        c.BeginFigure(P(cx - 1.4, y + 2.4), true, true); c.LineTo(P(cx + 1.4, y + 2.4), true, true); c.LineTo(P(cx, y + 4.6), true, true);
    }
    dc.DrawGeometry(amber, null, beak);
    dc.Pop();
  }
  DrawDino(dc,cx,y,mood){
    let green = LG(CO(0x7C, 0xE0, 0x7A), CO(0x3C, 0xA8, 0x4E), 90);
    let stomp = mood === 'Music' ? Math.abs(Math.sin(this._t * 7)) * (1 + this._beat * 2) : 0;
    let baseY = y + 6 - stomp * 0.4;
    let tail = new Geo();
    let sway = Math.sin(this._t * (mood === 'Music' ? 8 : 2.2)) * 2;
    for(const c of [tail]) {
        c.BeginFigure(P(cx - 5, baseY - 1), true, true);
        c.QuadraticBezierTo(P(cx - 11, baseY - 1 + sway), P(cx - 14, baseY - 4 + sway), true, true);
        c.QuadraticBezierTo(P(cx - 10, baseY + 2), P(cx - 4, baseY + 2), true, true);
    }
    dc.DrawGeometry(green, null, tail);
    let plates = new Geo();
    for(const c of [plates]) {
        for (let i = 0; i < 3; i++) {
            let px = cx - 4 + i * 3.6, py = baseY - 8.2 + Math.abs(i - 1) * 1.2;
            c.BeginFigure(P(px - 1.6, py + 2), true, true); c.LineTo(P(px, py - 1.6), true, true); c.LineTo(P(px + 1.6, py + 2), true, true);
        }
    }
    dc.DrawGeometry((CO(0x2E, 0x8B, 0x3E)), null, plates);
    dc.DrawRoundedRectangle(green, null, RC(cx - 6, baseY - 8, 14, 10), 5, 5);
    dc.DrawEllipse(green, null, P(cx + 7, baseY - 6), 4.6, 3.8);
    dc.DrawRectangle(green, null, RC(cx - 4, baseY + 1, 2.4, 2.4 + stomp * 0.4));
    dc.DrawRectangle(green, null, RC(cx + 3, baseY + 1, 2.4, 2.4 + (1 - stomp * 0.2) * 0.4));
    this.Eye(dc, cx + 8, baseY - 7, 1.7, 1.9, mood, '#fff', '#000', true);
  }
  DrawStar(dc,cx,y,mood){
    let spin = mood === 'Music' ? this._t * (60 + this._beat * 160) : mood === 'Sleep' ? 0 : Math.sin(this._t * 1.2) * 10;
    let pulse = 1 + (mood === 'Music' ? this._beat * 0.18 : Math.sin(this._t * 2.4) * 0.03);
    let gold = RD(CO(0xFF, 0xE6, 0x7A), CO(0xFF, 0xB8, 0x1C));
    let star = new Geo();
    for(const c of [star]) {
        for (let i = 0; i < 10; i++) {
            let a = (-90 + i * 36) * Math.PI / 180;
            let rr = (i % 2 === 0 ? 10.5 : 5.2) * pulse;
            let pt = P(cx + Math.cos(a) * rr, y + 1 + Math.sin(a) * rr);
            if (i === 0) c.BeginFigure(pt, true, true); else c.LineTo(pt, true, true);
        }
    }
    dc.PushTransform(T('r',spin, cx, y + 1));
    dc.DrawGeometry(gold, PN(gold, 1.6), star);
    dc.Pop();
    this.Eye(dc, cx - 2.6, y + 1.2, 1.5, 1.9, mood, '#000', '#fff', true);
    this.Eye(dc, cx + 2.6, y + 1.2, 1.5, 1.9, mood, '#000', '#fff', true);
    for (let i = 0; i < 2; i++) {
        let life = (this._t * 0.8 + i * 0.5) % 1;
        dc.PushOpacity(Math.sin(life * Math.PI));
        dc.DrawEllipse('#fff', null, P(cx + (i === 0 ? 12 : -12), y - 6 + i * 9), 0.9, 0.9);
        dc.Pop();
    }
  }
  DrawCloud(dc,cx,y,mood){
    y += Math.sin(this._t * 1.8) * 1;
    let cloud = new Geo();
    cloud.Add(EG(P(cx - 5.5, y + 2), 5.5, 4.6));
    cloud.Add(EG(P(cx + 5.5, y + 2), 5.5, 4.6));
    cloud.Add(EG(P(cx - 1, y - 2), 6.4, 6));
    cloud.Add(EG(P(cx + 4, y - 0.5), 4.4, 4.4));
    dc.DrawGeometry(this._fg, null, cloud);
    this.Eye(dc, cx - 3, y + 1, 1.7, 2, mood, this._dark, this._fg, true);
    this.Eye(dc, cx + 3, y + 1, 1.7, 2, mood, this._dark, this._fg, true);
    let drop = (CO(0x64, 0xD2, 0xFF));
    if (mood === 'Sleep' || mood === 'Music') {
        for (let i = 0; i < 3; i++) {
            let life = (this._t * 1.3 + i * 0.33) % 1;
            dc.PushOpacity(1 - life);
            let pt = P(cx - 5 + i * 5, y + 8 + life * 6);
            if (mood === 'Music') dc.DrawEllipse(this._accent, null, pt, 0.9, 0.9);
            else dc.DrawEllipse(drop, null, pt, 0.7, 1.3);
            dc.Pop();
        }
    }
  }
  HeartGeometry(x,y,s){
    let g = new Geo();
    for(const c of [g]) {
        c.BeginFigure(P(x, y + s * 0.9), true, true);
        c.BezierTo(P(x - s * 1.7, y - s * 0.15), P(x - s * 0.75, y - s * 1.35), P(x, y - s * 0.45), true, true);
        c.BezierTo(P(x + s * 0.75, y - s * 1.35), P(x + s * 1.7, y - s * 0.15), P(x, y + s * 0.9), true, true);
    }
    return g;
  }
  DropGeometry(x,y,s){
    let g = new Geo();
    for(const c of [g]) {
        c.BeginFigure(P(x, y - s * 1.4), true, true);
        c.BezierTo(P(x + s * 0.4, y - s * 0.6), P(x + s, y - s * 0.1), P(x + s, y + s * 0.3), true, true);
        c.ArcTo(P(x - s, y + s * 0.3), P(s, s), 0, true, 1, true, true);
        c.BezierTo(P(x - s, y - s * 0.1), P(x - s * 0.4, y - s * 0.6), P(x, y - s * 1.4), true, true);
    }
    return g;
  }
  Spiral(dc,x,y,r,b,width){
    let g = new Geo();
    for(const c of [g]) {
        let spin = this._t * 9;
        for (let a = 0; a <= Math.PI * 5; a += 0.25) {
            let rr = r * a / (Math.PI * 5);
            let pt = P(x + Math.cos(a + spin) * rr, y + Math.sin(a + spin) * rr);
            if (a === 0) c.BeginFigure(pt, false, false); else c.LineTo(pt, true, true);
        }
    }
    dc.DrawGeometry(null, PN(b, width), g);
  }
  Star4(dc,x,y,s,b){
    let g = new Geo();
    for(const c of [g]) {
        c.BeginFigure(P(x, y - s), true, true);
        c.QuadraticBezierTo(P(x, y), P(x + s, y), true, true);
        c.QuadraticBezierTo(P(x, y), P(x, y + s), true, true);
        c.QuadraticBezierTo(P(x, y), P(x - s, y), true, true);
        c.QuadraticBezierTo(P(x, y), P(x, y - s), true, true);
    }
    dc.DrawGeometry(b, null, g);
  }
  Shades(dc,cx,y,et){
    y -= (1 - Math.min(1, et / 0.3)) * 9;
    dc.DrawLine(ShadesRim, P(cx - 1.5, y - 2.5), P(cx + 1.5, y - 2.5));
    for(const ex of [ cx - 6.6, cx + 6.6 ]) {
        dc.DrawRoundedRectangle(ShadesBrush, ShadesRim, RC(ex - 5.6, y - 4.6, 11.2, 8.6), 3.6, 3.6);
        dc.DrawRectangle('#fff', null, RC(ex - 3.6, y - 3, 3, 1));
    }
  }
  DrawEmotion(dc,w,h,cx,cy,et){
    let fadeOut = Math.min(1, this._emoteLeft / 0.35);
    dc.PushOpacity(fadeOut);
    switch (this._emoNow) {
        case 'Love':
            for (let i = 0; i < 3; i++) {
                let life = (et * 0.9 + i * 0.33) % 1;
                let x = cx + (i - 1) * 9 + Math.sin(life * 7 + i) * 1.5, y = 2 - life * 9;
                dc.PushOpacity(1 - life);
                dc.DrawGeometry(LoveBrush, null, this.HeartGeometry(x, y, 2 + (1 - life)));
                dc.Pop();
            }
            break;
        case 'Angry':
        {
            let x = w - 2, y = 1, k = 1 + Math.sin(this._t * 14) * 0.15;
            let pen = PN(AngryBrush, 1.3);
            for(const [sx, sy] of [ [-1, -1], [1, -1], [-1, 1], [1, 1] ]) {
                let g = new Geo();
                for(const c of [g]) {
                    c.BeginFigure(P(x + sx * 0.9 * k, y + sy * 3 * k), false, false);
                    c.QuadraticBezierTo(P(x + sx * 0.9 * k, y + sy * 0.9 * k), P(x + sx * 3 * k, y + sy * 0.9 * k), true, true);
                }
                dc.DrawGeometry(null, pen, g);
            }
            break;
        }
        case 'Surprised':
        {
            let pop = Math.min(1, et / 0.15), y = 3 - pop * 3;
            dc.DrawRoundedRectangle(StarBrush, null, RC(w - 3, y - 4, 2.2, 5.5 * pop), 1, 1);
            dc.DrawEllipse(StarBrush, null, P(w - 1.9, y + 3.6), 1.2, 1.2);
            break;
        }
        case 'Sad':
        {
            let life = et * 0.8 % 1;
            dc.PushOpacity(1 - life * life);
            dc.DrawGeometry(TearBrush, null, this.DropGeometry(cx - 7, cy + 3 + life * 9, 1.4));
            dc.Pop();
            break;
        }
        case 'Dizzy':
            for (let i = 0; i < 3; i++) {
                let a = this._t * 5 + i * Math.PI * 2 / 3;
                let x = cx + Math.cos(a) * 11, y = 0.5 + Math.sin(a) * 2.5;
                this.Star4(dc, x, y, 2.2 + Math.sin(a) * 0.5, StarBrush);
            }
            break;
        case 'Laugh':
            for (let i = 0; i < 2; i++) {
                let life = (et * 1.6 + i * 0.5) % 1, side = i === 0 ? -1 : 1;
                dc.PushOpacity(1 - life);
                dc.DrawGeometry(TearBrush, null, this.DropGeometry(cx + side * (11 + life * 6), cy - 2 - Math.sin(life * Math.PI) * 4, 1.2));
                dc.Pop();
            }
            break;
        case 'Cool':
            if (et > 0.3 && et < 0.9) this.Star4(dc, cx + 9, cy - 4, 2.6 * Math.sin((et - 0.3) / 0.6 * Math.PI), '#fff');
            break;
    }
    dc.Pop();
  }
  DrawDots(dc,x,y){
    for (let i = 0; i < 3; i++) {
        let up = Math.max(0, Math.sin(this._t * 6 - i * 0.9)) * 1.6;
        dc.DrawEllipse(this._accent, null, P(x + i * 3, y - up), 1, 1);
    }
  }
  Poly(...xy){
    let g = new Geo();
    for(const c of [g]) {
        c.BeginFigure(P(xy[0], xy[1]), true, true);
        for (let i = 2; i < xy.length; i += 2) c.LineTo(P(xy[i], xy[i + 1]), true, true);
    }
    return g;
  }
  DarkEyes(dc,cx,y,apart,rx,ry,mood){
    this.Eye(dc, cx - apart, y, rx, ry, mood, Ink, '#fff', true);
    this.Eye(dc, cx + apart, y, rx, ry, mood, Ink, '#fff', true);
  }
  DrawDog(dc,cx,y,mood){
    let flop = mood === 'Music' ? Math.sin(this._t * 7) * (8 + this._beat * 16) : Math.sin(this._t * 1.5) * 3;
    let hang = mood === 'Sleep' ? 10 : 0;
    for(const side of [ -1, 1 ]) {
        dc.PushTransform(T('r',side * (16 + hang) + flop * side, cx + side * 7, y - 5));
        dc.DrawEllipse(DogEar, null, P(cx + side * 8.6, y - 0.5), 3.1, 6.2);
        dc.Pop();
    }
    dc.DrawEllipse(DogFur, null, P(cx, y + 1), 9.4, 7.6);
    dc.DrawEllipse(Paper, null, P(cx, y + 4), 4.6, 3.2);
    this.DarkEyes(dc, cx, y - 0.8, 4.1, 2.1, 2.5, mood);
    dc.DrawEllipse(Ink, null, P(cx, y + 2.7), 1.5, 1.05);
    if ((mood==='Happy'||mood==='Music'))
        dc.DrawEllipse(Pink, null, P(cx, y + 6 + this._beat), 1.5, 1.7 + this._beat * 1.2);
  }
  DrawFox(dc,cx,y,mood){
    let twitch = Math.sin(this._t * 1.1 + 2) > 0.96 ? 1.3 : 0;
    dc.DrawGeometry(Orange, null, this.Poly(cx - 10, y - 1, cx - 9, y - 10.5 - twitch, cx - 2.5, y - 5.5));
    dc.DrawGeometry(Orange, null, this.Poly(cx + 10, y - 1, cx + 9, y - 10.5, cx + 2.5, y - 5.5));
    dc.DrawGeometry(FoxTip, null, this.Poly(cx - 9, y - 10.5 - twitch, cx - 9.6, y - 6.5, cx - 6.4, y - 8.4));
    dc.DrawGeometry(FoxTip, null, this.Poly(cx + 9, y - 10.5, cx + 9.6, y - 6.5, cx + 6.4, y - 8.4));
    dc.DrawEllipse(Orange, null, P(cx, y + 1), 10, 7.4);
    dc.PushClip(EG(P(cx, y + 1), 10, 7.4));
    dc.DrawEllipse(Paper, null, P(cx - 5.2, y + 6), 5.6, 4.6);
    dc.DrawEllipse(Paper, null, P(cx + 5.2, y + 6), 5.6, 4.6);
    dc.Pop();
    this.DarkEyes(dc, cx, y - 0.4, 4.2, 2.1, 2.5, mood);
    dc.DrawEllipse(Ink, null, P(cx, y + 4.2), 1.25, 0.95);
  }
  DrawPanda(dc,cx,y,mood){
    dc.DrawEllipse(Ink, null, P(cx - 7.2, y - 6), 3.4, 3.4);
    dc.DrawEllipse(Ink, null, P(cx + 7.2, y - 6), 3.4, 3.4);
    dc.DrawEllipse(Paper, InkThin, P(cx, y + 1), 9.6, 7.8);
    for(const side of [ -1, 1 ]) {
        dc.PushTransform(T('r',side * 22, cx + side * 4.2, y));
        dc.DrawEllipse(Ink, null, P(cx + side * 4.2, y), 2.9, 3.6);
        dc.Pop();
        this.Eye(dc, cx + side * 4.1, y - 0.2, 1.6, 1.9, mood, '#fff', Ink, true);
    }
    dc.DrawEllipse(Ink, null, P(cx, y + 3.4), 1.3, 0.9);
    if (mood === 'Music') dc.DrawEllipse(Ink, null, P(cx, y + 5.6), 1.1, 0.5 + this._beat * 1.4);
  }
  DrawBear(dc,cx,y,mood){
    for(const side of [ -1, 1 ]) {
        dc.DrawEllipse(BearFur, null, P(cx + side * 7.2, y - 5.8), 3.4, 3.4);
        dc.DrawEllipse(BearLight, null, P(cx + side * 7.2, y - 5.6), 1.7, 1.7);
    }
    dc.DrawEllipse(BearFur, null, P(cx, y + 1), 9.6, 7.8);
    dc.DrawEllipse(BearLight, null, P(cx, y + 3.8), 4.2, 3.1);
    this.DarkEyes(dc, cx, y - 0.8, 4.1, 2, 2.4, mood);
    dc.DrawEllipse(Ink, null, P(cx, y + 2.7), 1.5, 1.05);
    this.Mouth(dc, cx, y + 5.1, mood, 1.3, Ink);
  }
  DrawFrog(dc,cx,y,mood){
    let puff = mood === 'Music' ? this._beat * 1.6 : Math.max(0, Math.sin(this._t * 2.2)) * 0.5;
    dc.DrawEllipse(Green, null, P(cx - 5.2, y - 4.4), 3.8, 3.8);
    dc.DrawEllipse(Green, null, P(cx + 5.2, y - 4.4), 3.8, 3.8);
    dc.DrawEllipse(Green, null, P(cx, y + 2), 10, 6.6 + puff);
    this.Eye(dc, cx - 5.2, y - 4.6, 2.7, 2.9, mood, '#fff', Ink, true);
    this.Eye(dc, cx + 5.2, y - 4.6, 2.7, 2.9, mood, '#fff', Ink, true);
    dc.DrawGeometry(null, PN(FrogDark, 1.1), this.Arc(cx - 5.5, y + 2.4, cx + 5.5, y + 2.4, 1.6));
    this.Blush(dc, cx - 7, y + 3, 1.6);
    this.Blush(dc, cx + 7, y + 3, 1.6);
  }
  DrawPenguin(dc,cx,y,mood){
    let flap = mood === 'Music' ? Math.sin(this._t * 9) * (14 + this._beat * 26) : mood === 'Happy' ? Math.sin(this._t * 14) * 22 : 0;
    for(const side of [ -1, 1 ]) {
        dc.PushTransform(T('r',side * (24 + flap), cx + side * 7, y - 1));
        dc.DrawEllipse(PenguinBody, null, P(cx + side * 8, y + 2.4), 2.1, 4.8);
        dc.Pop();
        dc.DrawEllipse(Orange, null, P(cx + side * 3.2, y + 9.2), 2.5, 1.2);
    }
    dc.DrawEllipse(PenguinBody, null, P(cx, y + 0.4), 8.4, 9);
    dc.DrawEllipse(Paper, null, P(cx, y + 2.6), 5.7, 6.1);
    this.Eye(dc, cx - 2.9, y - 2.4, 1.8, 2.1, mood, Ink, '#fff', true);
    this.Eye(dc, cx + 2.9, y - 2.4, 1.8, 2.1, mood, Ink, '#fff', true);
    dc.DrawGeometry(Orange, null, this.Poly(cx - 1.7, y + 0.2, cx + 1.7, y + 0.2, cx, y + 2.6));
  }
  DrawChick(dc,cx,y,mood){
    let flap = mood === 'Music' ? Math.sin(this._t * 12) * (12 + this._beat * 24) : mood === 'Happy' ? Math.sin(this._t * 16) * 20 : 0;
    for(const side of [ -1, 1 ]) {
        dc.PushTransform(T('r',side * (30 + flap), cx + side * 7, y + 1));
        dc.DrawEllipse(Orange, null, P(cx + side * 8.6, y + 2), 2.2, 3.6);
        dc.Pop();
    }
    let tuft = PN(Yellow, 1.5);
    dc.DrawLine(tuft, P(cx, y - 7), P(cx, y - 10.4));
    dc.DrawLine(tuft, P(cx - 1.4, y - 7), P(cx - 2.8, y - 9.6));
    dc.DrawLine(tuft, P(cx + 1.4, y - 7), P(cx + 2.8, y - 9.6));
    dc.DrawEllipse(Yellow, null, P(cx, y + 1), 8.4, 8.2);
    this.DarkEyes(dc, cx, y - 0.8, 3.5, 1.9, 2.3, mood);
    let open = mood === 'Music' ? 0.6 + this._beat * 1.6 : 0;
    dc.DrawGeometry(Orange, null, this.Poly(cx - 2, y + 2, cx + 2, y + 2, cx, y + 4 + open));
    this.Blush(dc, cx - 5.6, y + 3, 1.5);
    this.Blush(dc, cx + 5.6, y + 3, 1.5);
  }
  DrawPig(dc,cx,y,mood){
    dc.DrawGeometry(PigSnout, null, this.Poly(cx - 9.5, y - 2, cx - 8, y - 9.5, cx - 3, y - 5.5));
    dc.DrawGeometry(PigSnout, null, this.Poly(cx + 9.5, y - 2, cx + 8, y - 9.5, cx + 3, y - 5.5));
    dc.DrawEllipse(PigSkin, null, P(cx, y + 1), 9.8, 7.6);
    let sniff = Math.sin(this._t * 3) * 0.25;
    dc.DrawEllipse(PigSnout, null, P(cx, y + 3 + sniff), 4.2, 2.9);
    dc.DrawEllipse(Ink, null, P(cx - 1.5, y + 3 + sniff), 0.75, 1.05);
    dc.DrawEllipse(Ink, null, P(cx + 1.5, y + 3 + sniff), 0.75, 1.05);
    this.DarkEyes(dc, cx, y - 1.4, 4.4, 1.9, 2.3, mood);
  }
  DrawKoala(dc,cx,y,mood){
    for(const side of [ -1, 1 ]) {
        dc.DrawEllipse(KoalaFur, null, P(cx + side * 8.6, y - 3.2), 4.7, 4.7);
        dc.DrawEllipse(KoalaEar, null, P(cx + side * 8.8, y - 3), 2.6, 2.6);
    }
    dc.DrawEllipse(KoalaFur, null, P(cx, y + 1), 8.6, 7.6);
    this.DarkEyes(dc, cx, y - 0.6, 4.4, 1.7, 2.1, mood);
    dc.DrawEllipse(Ink, null, P(cx, y + 2), 2, 2.8);
  }
  DrawMouse(dc,cx,y,mood){
    let wiggle = Math.sin(this._t * 9) * 0.3;
    for(const side of [ -1, 1 ]) {
        dc.DrawEllipse(MouseFur, null, P(cx + side * 7.2, y - 4.8), 5, 5);
        dc.DrawEllipse(Pink, null, P(cx + side * 7.2, y - 4.6), 3, 3);
    }
    dc.DrawEllipse(MouseFur, null, P(cx, y + 2), 8.2, 6.8);
    this.DarkEyes(dc, cx, y + 0.6, 3.6, 1.9, 2.3, mood);
    dc.DrawEllipse(Pink, null, P(cx, y + 4.4 + wiggle), 1.1, 0.85);
    dc.DrawLine(InkThin, P(cx - 8.6, y + 3.6), P(cx - 4.6, y + 4.4 + wiggle));
    dc.DrawLine(InkThin, P(cx + 8.6, y + 3.6), P(cx + 4.6, y + 4.4 + wiggle));
  }
  DrawBee(dc,cx,y,mood){
    y += Math.sin(this._t * 5) * 1.1;
    let beat = mood === 'Sleep' ? 0.15 : Math.abs(Math.sin(this._t * 38));
    dc.PushOpacity(0.75);
    for(const side of [ -1, 1 ]) {
        dc.PushTransform(T('r',side * (24 + beat * 20), cx + side * 2, y - 4));
        dc.DrawEllipse(Paper, null, P(cx + side * 4.6, y - 8), 3.1, 4.6);
        dc.Pop();
    }
    dc.Pop();
    let body = EG(P(cx, y + 1.8), 8.8, 6.4);
    dc.DrawGeometry(Yellow, null, body);
    dc.PushClip(body);
    dc.DrawRectangle(Ink, null, RC(cx + 1.6, y - 6, 2.4, 16));
    dc.DrawRectangle(Ink, null, RC(cx + 5.6, y - 6, 2.4, 16));
    dc.Pop();
    this.DarkEyes(dc, cx - 3.2, y + 1.4, 2.5, 1.7, 2.1, mood);
    dc.DrawLine(InkThin, P(cx - 4.6, y - 3.8), P(cx - 6.2, y - 7.4));
    dc.DrawLine(InkThin, P(cx - 1.8, y - 4.4), P(cx - 1.4, y - 8));
    dc.DrawEllipse(Ink, null, P(cx - 6.2, y - 7.6), 0.8, 0.8);
    dc.DrawEllipse(Ink, null, P(cx - 1.4, y - 8.2), 0.8, 0.8);
  }
  DrawOctopus(dc,cx,y,mood){
    let arm = PN(OctoBody, 2.7);
    let speed = mood === 'Music' ? 8 : mood === 'Sleep' ? 1.2 : 3.2;
    for (let i = 0; i < 4; i++) {
        let x = cx - 6 + i * 4, sway = Math.sin(this._t * speed + i * 1.4) * (1.6 + this._beat * 2);
        let g = new Geo();
        for(const c of [g]) {
            c.BeginFigure(P(x, y + 2), false, false);
            c.QuadraticBezierTo(P(x + sway, y + 6), P(x - sway * 0.7, y + 9.4), true, true);
        }
        dc.DrawGeometry(null, arm, g);
    }
    dc.DrawEllipse(OctoBody, null, P(cx, y - 1.4), 8.4, 7.2);
    this.Eye(dc, cx - 3.3, y - 1.4, 2.2, 2.6, mood, '#fff', Ink, true);
    this.Eye(dc, cx + 3.3, y - 1.4, 2.2, 2.6, mood, '#fff', Ink, true);
    this.Blush(dc, cx - 5.8, y + 1.4, 1.4);
    this.Blush(dc, cx + 5.8, y + 1.4, 1.4);
  }
  DrawMushroom(dc,cx,y,mood){
    dc.DrawEllipse(Stem, null, P(cx, y + 4.6), 5.4, 5);
    let tilt = mood === 'Music' ? Math.sin(this._t * 7) * (3 + this._beat * 6) : Math.sin(this._t * 1.6) * 1.5;
    dc.PushTransform(T('r',tilt, cx, y + 2));
    let cap = new Geo();
    for(const c of [cap]) {
        c.BeginFigure(P(cx - 10.6, y + 1.6), true, true);
        c.ArcTo(P(cx + 10.6, y + 1.6), P(10.6, 10.4), 0, false, 1, true, true);
        c.QuadraticBezierTo(P(cx, y + 4), P(cx - 10.6, y + 1.6), true, true);
    }
    dc.DrawGeometry(CapRed, null, cap);
    dc.DrawEllipse(Paper, null, P(cx - 5.4, y - 3), 1.9, 1.7);
    dc.DrawEllipse(Paper, null, P(cx + 4.4, y - 4.4), 2.2, 1.9);
    dc.DrawEllipse(Paper, null, P(cx - 0.4, y - 7), 1.4, 1.2);
    dc.DrawEllipse(Paper, null, P(cx + 7.6, y - 0.6), 1.2, 1.1);
    dc.Pop();
    this.DarkEyes(dc, cx, y + 5, 2.3, 1.4, 1.8, mood);
  }
  DrawCactus(dc,cx,y,mood){
    let lift = mood === 'Music' ? this._beat * 3 + Math.abs(Math.sin(this._t * 7)) * 1.5 : mood === 'Happy' ? 2 : 0;
    let arm = PN(CactusGreen, 3.5);
    let left = new Geo();
    for(const c of [left]) {
        c.BeginFigure(P(cx - 4, y + 3.4), false, false);
        c.LineTo(P(cx - 8.6, y + 3.4), true, true);
        c.LineTo(P(cx - 8.6, y - 1 - lift), true, true);
        c.BeginFigure(P(cx + 4, y + 0.6), false, false);
        c.LineTo(P(cx + 8.6, y + 0.6), true, true);
        c.LineTo(P(cx + 8.6, y - 4 - lift), true, true);
    }
    dc.DrawGeometry(null, arm, left);
    dc.DrawRoundedRectangle(CactusGreen, null, RC(cx - 4.8, y - 8.6, 9.6, 18), 4.8, 4.8);
    dc.DrawEllipse(Pink, null, P(cx + 1.6, y - 9), 2, 1.7);
    dc.DrawEllipse(Yellow, null, P(cx + 1.6, y - 9), 0.8, 0.8);
    this.DarkEyes(dc, cx, y - 1.6, 2.1, 1.4, 1.8, mood);
    this.Mouth(dc, cx, y + 1.9, mood, 1.1, Ink);
  }
  DrawAlien(dc,cx,y,mood){
    y += Math.sin(this._t * 2) * 0.8;
    let sway = Math.sin(this._t * 3) * 1.4 + (mood === 'Music' ? Math.sin(this._t * 9) * this._beat * 3 : 0);
    dc.DrawLine(PN(AlienSkin, 1.2), P(cx, y - 7), P(cx + sway, y - 10.6));
    dc.DrawEllipse(mood === 'Think' ? Yellow : AlienGlow, null, P(cx + sway, y - 10.8), 1.3, 1.3);
    let head = new Geo();
    for(const c of [head]) {
        c.BeginFigure(P(cx, y - 8), true, true);
        c.BezierTo(P(cx + 11.4, y - 8), P(cx + 9, y + 5.6), P(cx, y + 8.6), true, true);
        c.BezierTo(P(cx - 9, y + 5.6), P(cx - 11.4, y - 8), P(cx, y - 8), true, true);
    }
    dc.DrawGeometry(AlienSkin, null, head);
    for(const side of [ -1, 1 ]) {
        dc.PushTransform(T('r',side * -18, cx + side * 3.8, y - 0.8));
        this.Eye(dc, cx + side * 3.8, y - 0.8, 2.7, 3.5, mood, Ink, AlienGlow, true);
        dc.Pop();
    }
    if (mood != 'Sleep') dc.DrawEllipse(Ink, null, P(cx, y + 5.2), 0.9, 0.5 + (mood === 'Music' ? this._beat * 1.2 : 0));
  }
  DrawBat(dc,cx,y,mood){
    let flap = mood === 'Sleep' ? -0.6 : Math.sin(this._t * (mood === 'Music' ? 14 : 8));
    y += flap * 0.9;
    for(const side of [ -1, 1 ]) {
        dc.DrawGeometry(BatBody, null, this.Poly(
            cx + side * 4, y - 1,
            cx + side * 13, y - 4 - flap * 4.5,
            cx + side * 10.6, y + 0.8,
            cx + side * 12.4, y + 3.6 - flap * 2,
            cx + side * 8, y + 2.6,
            cx + side * 7.6, y + 5.6 - flap,
            cx + side * 4, y + 4));
    }
    dc.DrawGeometry(BatBody, null, this.Poly(cx - 5.4, y - 3, cx - 4.6, y - 9, cx - 1.2, y - 5));
    dc.DrawGeometry(BatBody, null, this.Poly(cx + 5.4, y - 3, cx + 4.6, y - 9, cx + 1.2, y - 5));
    dc.DrawEllipse(BatBody, null, P(cx, y + 0.6), 5.8, 5.6);
    this.Eye(dc, cx - 2.3, y - 0.2, 1.6, 2, mood, '#fff', Ink, true);
    this.Eye(dc, cx + 2.3, y - 0.2, 1.6, 2, mood, '#fff', Ink, true);
    dc.DrawGeometry(Paper, null, this.Poly(cx - 1.6, y + 3, cx - 0.5, y + 3, cx - 1.05, y + 4.5));
    dc.DrawGeometry(Paper, null, this.Poly(cx + 1.6, y + 3, cx + 0.5, y + 3, cx + 1.05, y + 4.5));
  }
  DrawMoon(dc,cx,y,mood){
    let rock = Math.sin(this._t * (mood === 'Music' ? 6 : 1.3)) * (mood === 'Music' ? 8 + this._beat * 10 : 5);
    dc.PushTransform(T('r',rock, cx, y + 6));
    let crescent = new Without(
        EG(P(cx - 1, y), 9.4, 9.4), EG(P(cx + 4.4, y - 2.2), 8, 8));
    dc.DrawGeometry(MoonGold, null, crescent);
    this.Eye(dc, cx - 5.6, y + 0.4, 1.5, 1.9, mood, Ink, '#fff', true);
    this.Blush(dc, cx - 5.2, y + 4, 1.3);
    dc.Pop();
    for (let i = 0; i < 2; i++) {
        let life = (this._t * 0.6 + i * 0.5) % 1;
        dc.PushOpacity(0.25 + 0.75 * Math.sin(life * Math.PI));
        dc.DrawEllipse('#fff', null, P(cx + 8 + i * 3.4, y - 5 + i * 8), 1 - i * 0.2, 1 - i * 0.2);
        dc.Pop();
    }
  }
  DrawSun(dc,cx,y,mood){
    let spin = this._t * (mood === 'Music' ? 50 + this._beat * 140 : mood === 'Sleep' ? 4 : 16);
    let grow = mood === 'Music' ? this._beat * 1.8 : Math.sin(this._t * 2.4) * 0.4;
    let ray = PN(SunCore, 1.8);
    dc.PushTransform(T('r',spin, cx, y + 0.5));
    for (let i = 0; i < 8; i++) {
        let a = i * Math.PI / 4;
        dc.DrawLine(ray, P(cx + Math.cos(a) * 8.2, y + 0.5 + Math.sin(a) * 8.2),
                         P(cx + Math.cos(a) * (10.2 + grow), y + 0.5 + Math.sin(a) * (10.2 + grow)));
    }
    dc.Pop();
    dc.DrawEllipse(SunCore, null, P(cx, y + 0.5), 6.6, 6.6);
    this.DarkEyes(dc, cx, y, 2.5, 1.5, 1.9, mood);
    this.Mouth(dc, cx, y + 3.2, mood, 1.2, Ink);
    this.Blush(dc, cx - 4.4, y + 2.4, 1.2);
    this.Blush(dc, cx + 4.4, y + 2.4, 1.2);
  }
  Teardrop(cx,y,r,tipX,tipY){
    let g = new Geo();
    for(const c of [g]) {
        c.BeginFigure(P(tipX, tipY), true, true);
        c.BezierTo(P(cx + r * 0.3, y - r * 0.6), P(cx + r * 1.08, y - r * 0.2), P(cx + r, y + r * 0.45), true, true);
        c.ArcTo(P(cx - r, y + r * 0.45), P(r, r), 0, false, 1, true, true);
        c.BezierTo(P(cx - r * 1.08, y - r * 0.2), P(cx - r * 0.3, y - r * 0.6), P(tipX, tipY), true, true);
    }
    return g;
  }
  DrawFlame(dc,cx,y,mood){
    let low = mood === 'Sleep' ? 3 : 0;
    let lean = Math.sin(this._t * 6.3) * 1.5 + Math.sin(this._t * 11.1) * 0.7;
    let tall = Math.sin(this._t * 9.7) * 0.9 + this._beat * 3.4 - low;
    dc.DrawGeometry(FlameOuter, null, this.Teardrop(cx, y + 1.6, 7.2, cx + lean, y - 9.4 - tall));
    dc.DrawGeometry(FlameInner, null, this.Teardrop(cx, y + 3.4, 4.9, cx + lean * 0.5, y - 4.4 - tall * 0.5));
    this.DarkEyes(dc, cx, y + 3, 2.1, 1.3, 1.7, mood);
  }
  DrawDrop(dc,cx,y,mood){
    let sx = 1 + Math.sin(this._t * 4) * 0.035 + this._beat * 0.07, sy = 1 - Math.sin(this._t * 4) * 0.035 - this._beat * 0.05;
    dc.PushTransform(T('s',sx, sy, cx, y + 8));
    dc.DrawGeometry(Blue, null, this.Teardrop(cx, y + 1.6, 7.4, cx, y - 9.6));
    dc.PushOpacity(0.7);
    dc.DrawEllipse('#fff', null, P(cx - 3.6, y - 0.6), 1.2, 2.1);
    dc.Pop();
    this.DarkEyes(dc, cx, y + 2.6, 2.6, 1.5, 1.9, mood);
    this.Blush(dc, cx - 4.6, y + 5, 1.2);
    this.Blush(dc, cx + 4.6, y + 5, 1.2);
    dc.Pop();
  }
  DrawHeart(dc,cx,y,mood){
    let phase = this._t * (mood === 'Sleep' ? 0.8 : 1.3) % 1;
    let beat = mood === 'Music' ? this._beat * 0.2
                : Math.max(0, Math.sin(phase * Math.PI * 6)) * (phase < 0.34 ? 0.1 : 0);
    dc.PushTransform(T('s',1 + beat, 1 + beat, cx, y + 1));
    dc.DrawGeometry(LoveBrush, null, this.HeartGeometry(cx, y + 1, 9.4));
    dc.PushOpacity(0.55);
    dc.DrawEllipse('#fff', null, P(cx - 4.4, y - 3.4), 1.4, 1);
    dc.Pop();
    this.DarkEyes(dc, cx, y + 0.4, 2.7, 1.5, 1.9, mood);
    this.Mouth(dc, cx, y + 3.6, mood, 1.1, Ink);
    dc.Pop();
  }
  DrawPumpkin(dc,cx,y,mood){
    dc.DrawRoundedRectangle(PumpkinStem, null, RC(cx - 1.3, y - 9.6, 2.6, 4), 1, 1);
    dc.DrawEllipse(Orange, null, P(cx - 5, y + 1.4), 5.4, 6.6);
    dc.DrawEllipse(Orange, null, P(cx + 5, y + 1.4), 5.4, 6.6);
    dc.DrawEllipse(PumpkinLight, null, P(cx, y + 1.4), 5.4, 7);
    let glow = 0.8 + Math.sin(this._t * 9) * 0.1 + Math.sin(this._t * 14.3) * 0.08;
    dc.PushOpacity(mood === 'Sleep' ? 0.45 : glow);
    this.Eye(dc, cx - 3.6, y - 0.4, 2, 2.3, mood, Ink, PumpkinGlow, true);
    this.Eye(dc, cx + 3.6, y - 0.4, 2, 2.3, mood, Ink, PumpkinGlow, true);
    dc.Pop();
    let grin = new Geo();
    for(const c of [grin]) {
        c.BeginFigure(P(cx - 4.6, y + 3.6), false, false);
        for (let i = 1; i <= 6; i++) c.LineTo(P(cx - 4.6 + i * 1.53, y + 3.6 + (i % 2 === 1 ? 1.5 : 0)), true, true);
    }
    dc.DrawGeometry(null, InkLine, grin);
  }
  DrawHat(dc,w,h,cx,cy,y){
    let head = this.head(w, h, cx, cy);
    let s = head.Width / 13;
    let hx = cx + head.Dx, top = cy + head.Dy + (y - cy) * head.FollowsY;
    let brim = top + 1.5 * s;
    let sway = Math.sin(this._t * 1.6) * 0.9 + (this.Mood === 'Music' ? Math.sin(this._t * 7) * 1.2 * (0.4 + this._beat) : 0);
    let tip = P(hx + 7.4 * s + sway * 0.6 * s, brim - 4.4 * s + Math.abs(sway) * 0.2 * s);
    let cap = new Geo();
    for(const c of [cap]) {
        c.BeginFigure(P(hx - 6.2 * s, brim), true, true);
        c.BezierTo(P(hx - 5.6 * s, brim - 5.2 * s), P(hx + 1.5 * s, brim - 7.6 * s), P(hx + 5.2 * s, brim - 6 * s), true, true);
        c.BezierTo(P(hx + 6.6 * s, brim - 5.4 * s), P(tip.X - 0.6 * s, tip.Y - 1.4 * s), tip, true, true);
        c.BezierTo(P(tip.X - 2.2 * s, tip.Y + 0.4 * s), P(hx + 4.8 * s, brim - 3.4 * s), P(hx + 6.2 * s, brim), true, true);
    }
    dc.DrawGeometry(HatVelvet, null, cap);
    dc.DrawLine(HatFold, P(hx + 3.4 * s, brim - 5.4 * s), P(hx + 5.4 * s, brim - 3.8 * s));
    let fur = new Geo();
    for(const c of [fur]) {
        let l = hx - 7 * s, r = hx + 7 * s, t = brim - 1.4 * s, b = brim + 1.6 * s;
        c.BeginFigure(P(l + 1.2 * s, b), true, true);
        c.ArcTo(P(l + 1.2 * s, t), P(1.5 * s, 1.5 * s), 0, false, 1, true, true);
        let bumps = 5;
        for (let i = 1; i <= bumps; i++)
            c.ArcTo(P(l + 1.2 * s + (r - l - 2.4 * s) * i / bumps, t + (i % 2 === 0 ? 0 : 0.25 * s)), P(1.6 * s, 1.1 * s), 0, false, 1, true, true);
        c.ArcTo(P(r - 1.2 * s, b), P(1.5 * s, 1.5 * s), 0, false, 1, true, true);
        for (let i = bumps - 1; i >= 0; i--)
            c.ArcTo(P(l + 1.2 * s + (r - l - 2.4 * s) * i / bumps, b - (i % 2 === 0 ? 0 : 0.2 * s)), P(1.6 * s, 1 * s), 0, false, 1, true, true);
    }
    dc.DrawGeometry(HatFur, null, fur);
    let pr = 1.9 * s;
    dc.DrawEllipse(HatFur, null, tip, pr, pr);
    dc.DrawEllipse(Paper, null, P(tip.X - pr * 0.3, tip.Y - pr * 0.3), pr * 0.45, pr * 0.45);
  }
  DrawSanta(dc,cx,y,mood){
    dc.DrawEllipse(Skin, null, P(cx, y + 0.4), 7.2, 6.4);
    let beard = new Geo();
    for(const c of [beard]) {
        c.BeginFigure(P(cx - 7.4, y + 1), true, true);
        c.BezierTo(P(cx - 8.6, y + 7), P(cx - 4, y + 11), P(cx, y + 10.6), true, true);
        c.BezierTo(P(cx + 4, y + 11), P(cx + 8.6, y + 7), P(cx + 7.4, y + 1), true, true);
        c.BezierTo(P(cx + 5, y + 4.4), P(cx - 5, y + 4.4), P(cx - 7.4, y + 1), true, true);
    }
    dc.DrawGeometry(Beard, null, beard);
    dc.DrawEllipse(Beard, null, P(cx - 2.2, y + 3.6), 2.6, 1.5);
    dc.DrawEllipse(Beard, null, P(cx + 2.2, y + 3.6), 2.6, 1.5);
    dc.DrawEllipse(CO(0xF2, 0x8C, 0x82), null, P(cx, y + 2.2), 1.3, 1.1);
    this.Blush(dc, cx - 5, y + 1.6, 1.5);
    this.Blush(dc, cx + 5, y + 1.6, 1.5);
    this.DarkEyes(dc, cx, y - 0.8, 2.7, 1.25, 1.45, mood);
    dc.DrawEllipse(Beard, null, P(cx - 2.9, y - 3), 1.9, 0.8);
    dc.DrawEllipse(Beard, null, P(cx + 2.9, y - 3), 1.9, 0.8);
    let sway = Math.sin(this._t * 1.4) * 0.6 + (mood === 'Music' ? Math.sin(this._t * 7) * (0.5 + this._beat) : 0);
    let hat = new Geo();
    for(const c of [hat]) {
        c.BeginFigure(P(cx - 7.4, y - 3.6), true, true);
        c.BezierTo(P(cx - 6.5, y - 10), P(cx + 2, y - 12), P(cx + 6, y - 9.6), true, true);
        c.BezierTo(P(cx + 8.5, y - 8.4), P(cx + 9.6 + sway, y - 6.4), P(cx + 10.2 + sway, y - 4.6), true, true);
        c.BezierTo(P(cx + 8.6, y - 5.6), P(cx + 6.6, y - 6.4), P(cx + 7.4, y - 3.6), true, true);
    }
    dc.DrawGeometry(HatVelvet, null, hat);
    dc.DrawRoundedRectangle(HatFur, null, RC(cx - 8, y - 5.4, 16, 2.8), 1.4, 1.4);
    dc.DrawEllipse(HatFur, null, P(cx + 10.2 + sway, y - 4.2), 1.8, 1.8);
    if ((mood==='Happy'||mood==='Music')) this.Mouth(dc, cx, y + 5.4, mood, 1.4, CO(0xB0, 0x3A, 0x3A));
  }
  DrawReindeer(dc,cx,y,mood){
    for(const side of [ -1, 1 ]) {
        let bx = cx + side * 3.4, by = y - 4.6;
        let g = new Geo();
        for(const c of [g]) {
            c.BeginFigure(P(bx, by), false, false);
            c.BezierTo(P(bx + side * 1.4, by - 3), P(bx + side * 4.2, by - 4.2), P(bx + side * 6.2, by - 7.2), true, true);
            c.BeginFigure(P(bx + side * 1.6, by - 2.8), false, false);
            c.LineTo(P(bx + side * 0.6, by - 6.2), true, true);
            c.BeginFigure(P(bx + side * 4, by - 4.6), false, false);
            c.LineTo(P(bx + side * 3.6, by - 7.8), true, true);
        }
        dc.DrawGeometry(null, AntlerPen, g);
        dc.PushTransform(T('r',side * 28, cx + side * 7.6, y - 2.4));
        dc.DrawEllipse(Fur, null, P(cx + side * 7.6, y - 2.4), 2.8, 1.5);
        dc.DrawEllipse(FurLight, null, P(cx + side * 7.8, y - 2.4), 1.6, 0.7);
        dc.Pop();
    }
    dc.DrawEllipse(Fur, null, P(cx, y + 0.6), 6.8, 6.6);
    dc.DrawEllipse(FurLight, null, P(cx, y + 4.4), 4.6, 3.4);
    this.DarkEyes(dc, cx, y - 0.8, 2.9, 1.35, 1.6, mood);
    let glow = mood === 'Music' ? 0.5 + this._beat * 0.5 : 0.35 + Math.sin(this._t * 2) * 0.1;
    dc.PushOpacity(glow);
    dc.DrawEllipse(RD(CA(0xC0, 0xFF, 0x50, 0x50), CA(0, 0xFF, 0x50, 0x50)), null, P(cx, y + 3.2), 4.2, 3.6);
    dc.Pop();
    dc.DrawEllipse(RedNose, null, P(cx, y + 3.2), 2, 1.7);
    dc.DrawEllipse(Paper, null, P(cx - 0.7, y + 2.6), 0.55, 0.45);
    if ((mood==='Happy'||mood==='Music')) this.Mouth(dc, cx, y + 6, mood, 1.2, Ink);
  }
  DrawElf(dc,cx,y,mood){
    for(const side of [ -1, 1 ]) {
        dc.DrawGeometry(Skin, null, this.Poly(cx + side * 5.6, y - 1.6, cx + side * 11, y - 4.6, cx + side * 6.6, y + 2.2));
        dc.DrawGeometry(SkinShade, null, this.Poly(cx + side * 6.6, y - 1, cx + side * 9.6, y - 3.6, cx + side * 7, y + 0.8));
    }
    dc.DrawEllipse(Skin, null, P(cx, y + 1), 6.6, 6.2);
    this.Blush(dc, cx - 4.4, y + 2.6, 1.4);
    this.Blush(dc, cx + 4.4, y + 2.6, 1.4);
    for(const [fx, fy] of [ [-4.6, 1.2], [-3.6, 1.9], [3.8, 1.3], [4.7, 2] ])
        dc.DrawEllipse(SkinShade, null, P(cx + fx, y + fy), 0.35, 0.35);
    this.DarkEyes(dc, cx, y + 0.2, 2.6, 1.25, 1.45, mood);
    this.Mouth(dc, cx, y + 4, mood === 'Idle' ? 'Happy' : mood, 1.4, CO(0xB0, 0x4A, 0x3A));
    let sway = Math.sin(this._t * 1.5) * 0.8 + (mood === 'Music' ? Math.sin(this._t * 7) * (0.6 + this._beat) : 0);
    let bell = P(cx - 9.4 + sway, y - 6.6);
    let hat = new Geo();
    for(const c of [hat]) {
        c.BeginFigure(P(cx - 6.8, y - 3), true, true);
        c.BezierTo(P(cx - 5, y - 9), P(cx + 0.5, y - 12.4), P(cx - 4.2, y - 11.6), true, true);
        c.BezierTo(P(cx - 7.4, y - 11), P(bell.X + 0.8, bell.Y - 2), bell, true, true);
        c.BezierTo(P(bell.X + 2.6, bell.Y - 0.6), P(cx - 2.4, y - 9.4), P(cx + 6.8, y - 3), true, true);
    }
    dc.DrawGeometry(ElfGreen, null, hat);
    dc.PushClip(RG(RC(cx - 7.6, y - 4.6, 15.2, 2.6), 1.3, 1.3));
    dc.DrawRectangle(CO(0xE5, 0x38, 0x3B), null, RC(cx - 7.6, y - 4.6, 15.2, 2.6));
    for (let x = cx - 7.6; x < cx + 7.6; x += 2.4)
        dc.DrawGeometry(Paper, null, this.Poly(x, y - 2, x + 1.2, y - 2, x + 2.4, y - 4.6, x + 1.2, y - 4.6));
    dc.Pop();
    dc.DrawEllipse(Gold, null, bell, 1.5, 1.5);
    dc.DrawEllipse(Paper, null, P(bell.X - 0.5, bell.Y - 0.5), 0.45, 0.45);
  }
}
return {ALL, EMO, Pet};
})();
