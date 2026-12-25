import {rnd, vn} from './lib.js';

/* контур капсулы заполняется песком по доле загрузки */
export function loader(c) {
  const W = 300, H = 74, R = 37, d = Math.min(3, devicePixelRatio || 1), x = c.getContext('2d'), q = rnd(5), G = [], fall = []; c.width = W * d; c.height = (H + 70) * d; const Y = 66;
  const inside = (a, b) => { const e = Math.max(0, Math.abs(a - W / 2) - W / 2 + R); return Math.hypot(e, b - R) < R - 5; };
  for (let i = 0; i < 9000; i++) { const a = q() * W, b = q() * H; if (inside(a, b)) G.push([a, b + Y, .9 + q() * 1.3, ['#e9cfa2', '#d8b684', '#f6ead2', '#b98d5c', '#6d5138', '#f0ddb9'][q() * 6 | 0], H - b + 9 * Math.abs(a / W - .5) * 2 + 5 * (vn(a * .05, 3) - .5)]); } G.sort((a, b) => a[4] - b[4]);
  let to = 0, at = 0, on = true, last = performance.now();
  const step = now => { if (!on) return; requestAnimationFrame(step); const dt = Math.min(.05, (now - last) / 1000); last = now; at += (to - at) * (1 - Math.exp(-dt * 10)); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H + 70); const n = Math.round(G.length * at); for (let i = 0; i < n; i++) { const g = G[i]; x.fillStyle = g[3]; x.fillRect(g[0] - g[2] / 2, g[1] - g[2] / 2, g[2], g[2]); }
    if (at < .985) for (let i = 0; i < 5; i++) fall.push([W / 2 + (q() - .5) * 7, -4, .9 + q() * 1.1, 90 + q() * 60, (q() - .5) * 14]); const lv = Y + H - 5 - (H - 10) * at; for (let i = fall.length - 1; i >= 0; i--) { const f = fall[i]; f[3] += 620 * dt; f[1] += f[3] * dt; f[0] += f[4] * dt; if (f[1] > lv) { fall.splice(i, 1); continue; } x.fillStyle = i % 5 ? '#d8b684' : '#8a6a49'; x.fillRect(f[0], f[1], f[2], f[2] * 1.7); }
    x.strokeStyle = '#1d140b'; x.lineWidth = 2.5; x.beginPath(); x.roundRect(1.5, Y + 1.5, W - 3, H - 3, R - 1.5); x.save(); x.beginPath(); x.rect(0, 0, W, H + 70); x.rect(W / 2 - 13, Y - 3, 26, 8); x.clip('evenodd'); x.beginPath(); x.roundRect(1.5, Y + 1.5, W - 3, H - 3, R - 1.5); x.stroke(); x.restore(); };
  requestAnimationFrame(step); return {set: v => { to = v; }, get full() { return at > .97; }, stop: () => { on = false; }};
}
