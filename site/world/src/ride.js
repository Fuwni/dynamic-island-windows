import {clamp, mix} from './lib.js';

/* шкала фильма: p и сколько экранов прокрутки до следующей точки */
const ROAD = [[10, .55], [16, .55], [22, .75], [30, .7], [33, .5], [37, .45], [40, .9], [46, 1.7], [54, 1.15], [60, 1.15], [66, 1.15], [72, 1.15], [78, 1.2], [84, 1.8], [91, 2.2], [100, 0]];
export const LONG = ROAD.reduce((a, r) => a + r[1], 0) + 1, FIRST = 24;
export const where = s => { for (let i = 0; i < ROAD.length - 1; i++) { if (s <= ROAD[i][1]) return mix(ROAD[i][0], ROAD[i + 1][0], s / ROAD[i][1]); s -= ROAD[i][1]; } return 100; };
export const place = p => { let s = 0; for (let i = 0; i < ROAD.length - 1; i++) { const [a, l] = ROAD[i], b = ROAD[i + 1][0]; if (p <= b) return s + l * clamp((p - a) / (b - a), 0, 1); s += l; } return s; };
/* где сцена показана целиком */
export const STOPS = [10, 24, 43.5, 50.4, 57.8, 63.6, 70, 76, 81.5, 88.5, 94, 100];
/* прилёт идёт сам: p в секунду */
export const PLAY = p => p < 8 ? 1.45 : p < 12 ? 2.6 : p < 16 ? 1.7 : p < 22 ? 5.4 : 0;
/* удар не проскочить: не быстрее этого */
const CAP = p => p < 16 ? 9 : p < 22 ? 6 : p < 30 ? 14 : p < 33 ? 2 : p < 37 ? 3.4 : p < 40 ? 3 : p < 46 ? 4.6 : p < 54 ? 6 : 9;
export const chase = (at, to, dt) => { const d = to - at; if (Math.abs(d) < 1e-4) return to; const far = Math.max(1, Math.abs(d) / 14), lim = CAP(d < 0 ? at - .001 : at) * (at > 29.9 && at < 33 ? 1 : far); return at + clamp(d * (1 - Math.exp(-dt * 5)), -lim * dt, lim * dt); };
