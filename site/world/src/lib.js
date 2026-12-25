import {Vector3} from 'three';
export const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export const V3 = (x, y, z) => new Vector3(x, y, z), rnd = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hs = (i, j) => { const a = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return a - Math.floor(a); };
export const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f *= f * (3 - 2 * f); g *= g * (3 - 2 * g); return mix(mix(hs(i, j), hs(i + 1, j), f), mix(hs(i, j + 1), hs(i + 1, j + 1), f), g); };
