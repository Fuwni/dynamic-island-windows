"""карты из Blender в файлы для сайта: размытое и резкое небо, песок, кокос, свет"""
import json, os, sys
import numpy as np
from PIL import Image
from lib import OUT, load, SUN, bpy

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); PEAK = 4.; LOG = float(np.log2(1 + PEAK * 16)); what = sys.argv[1:] or ['sky', 'sand', 'nut', 'leaf']
f = os.path.join(SITE, 'src', 'light.json'); J = json.load(open(f)) if os.path.exists(f) else {}


def save(a, name, q=88, size=None, **kw):
    i = Image.fromarray(np.uint8(np.clip(a, 0, 1) * 255 + .5))
    if size:
        i = i.resize(size, Image.LANCZOS)
    i.save(os.path.join(SITE, name), quality=q, method=6, **kw); print(name, os.path.getsize(os.path.join(SITE, name)) // 1024, 'КБ')


def shrink(a, k):
    h, w = a.shape[0] // k * k, a.shape[1] // k * k
    return a[:h, :w].reshape(h // k, k, w // k, k, -1).mean((1, 3))


def disc(a, deg):
    """размытие кругом постоянного углового радиуса, со стыком по кругу"""
    h, w, _ = a.shape; r = deg / 180 * h; lat = (np.arange(h) + .5) / h * np.pi; out = np.zeros_like(a); tot = np.zeros((h, 1, 1)); c = np.concatenate([a, a, a], 1).cumsum(1, dtype=np.float64); c = np.concatenate([np.zeros((h, 1, 3)), c], 1); X = np.arange(w)
    for dy in range(-int(r), int(r) + 1):
        for y in range(h):
            q = y + dy
            if not 0 <= q < h:
                continue
            hw = np.sqrt(max(0, r * r - dy * dy)) / max(.12, np.sin(lat[q])); hw = min(hw, w / 2 - 1); lo, hi = X + w + .5 - hw - .5, X + w + .5 + hw + .5; a0, a1 = np.floor(lo).astype(int), np.floor(hi).astype(int); f0, f1 = (lo - a0)[:, None], (hi - a1)[:, None]; C = c[q]
            out[y] += (C[a1] * (1 - f1) + C[a1 + 1] * f1) - (C[a0] * (1 - f0) + C[a0 + 1] * f0); tot[y] += 2 * hw + 1
    return (out / tot).astype(np.float32)


if 'sky' in what:
    E = load(os.path.join(OUT, 'pano.exr'))[..., :3]; enc = lambda a: np.log2(1 + np.minimum(a, PEAK) * 16) / LOG
    s = shrink(E, E.shape[1] // 1024); h, w, _ = s.shape; th = (np.arange(h) + .5) / h * np.pi; ph = ((np.arange(w) + .5) / w - .5) * 2 * np.pi; T, P = np.meshgrid(th, ph, indexing='ij'); x, y, z = np.sin(T) * np.sin(P), np.cos(T), -np.sin(T) * np.cos(P); W = np.sin(T) * np.pi / h * 2 * np.pi / w
    Y = [.282095 + 0 * x, .488603 * y, .488603 * z, .488603 * x, 1.092548 * x * y, 1.092548 * y * z, .315392 * (3 * z * z - 1), 1.092548 * x * z, .546274 * (x * x - y * y)]; A = [1, 2 / 3, 2 / 3, 2 / 3, .25, .25, .25, .25, .25]
    J['sh'] = [[float(round((s[..., c] * W * b).sum() * a * k, 5)) for c in range(3)] for b, a, k in zip(Y, A, [.282095, .488603, .488603, .488603, 1.092548, 1.092548, .315392, 1.092548, .546274])]
    J.update(sun=[float(round(v, 5)) for v in (SUN[0], SUN[2], -SUN[1])], sunC=[5.6, 5.6 * .885, 5.6 * .725], log=LOG); J['exp'] = 2.6; print('небо', s.mean((0, 1)), 'макс', E.max())
    save(enc(disc(s, 1.5)), 'sky-soft.webp', 100, lossless=True); save(enc(shrink(E, E.shape[1] // 1024)), 'sky-sharp.webp', 86)
if 'clear' in what:
    # верхняя половина неба, строки гуще к горизонту
    E = load(os.path.join(OUT, 'sky.exr'))[..., :3]; h, w, _ = E.shape; H = 896; v = 1 - (np.arange(H) + .5) / H; y = h / 2 - v * v * h / 2 - .5; a = np.clip(np.floor(y), 0, h // 2 - 2).astype(int); f = np.clip(y - a, 0, 1)[:, None, None]; s = E[a] * (1 - f) + E[a + 1] * f; s = np.asarray(s, np.float32)
    save(np.log2(1 + np.minimum(shrink(s, 1), PEAK) * 16) / LOG, 'sky-clear.webp', 93, (2560, H))
# sand_03, Charlotte Baglioni, polyhaven.com, CC0
if 'scan' in what:
    D = os.environ['SAND03']; rd = lambda k: np.asarray(Image.open(os.path.join(D, f'sand_03_{k}_4k.jpg')).convert('RGB'), np.float32) / 255
    n = shrink(rd('nor_gl'), 4); n[..., 2] = .5; save(n, 'sand03-nrm.webp', 62)
    c, s, e = rd('diff'), 768, 128; c = c[1400:1400 + s + e, 1500:1500 + s + e]; t = np.linspace(0, 1, e)
    for ax in (0, 1):
        w = (t[:, None, None] if ax == 0 else t[None, :, None]) ** .5; u = 1 - w * w; a, b = np.take(c, range(e), ax), np.take(c, range(s, s + e), ax); m = c.mean((0, 1)); r = np.take(c, range(s), ax).copy()
        r[(slice(None),) * ax + (slice(e),)] = m + (a - m) * w + (b - m) * np.sqrt(u); c = r
    g = c.mean(2, keepdims=True); c = g + (c - g) * 1.5; c = c / c.mean((0, 1)) * .5; save(np.clip(.5 + (c - .5) * 1.25, .24, .74), 'sand03-col.webp', 60)
if 'sand' in what:
    J['tile'] = 10.6; C, N, A, L, H = [load(os.path.join(OUT, f'sand_{k}.exr'))[..., :3] for k in ('col', 'nrm', 'ao', 'lit', 'hgt')]
    C, N, A, L, H = [shrink(a, a.shape[0] // 1024) for a in (C, N, A, L, H)]; save(np.sqrt(C), 'sand-col.webp', 74); save(np.dstack([N[..., 0], N[..., 1], np.full(N.shape[:2], .5)]), 'sand-nrm.webp', 48); save(np.dstack([L[..., 0], A[..., 0], H[..., 0]]), 'sand-lit.webp', 50)
    print('песок', C.mean((0, 1)), 'свет', L.mean(), 'солнце', SUN[2])
if 'nut' in what:
    C, N, A = [load(os.path.join(OUT, f'nut_{k}.exr'))[..., :3] for k in ('col', 'nrm', 'ao')]; print('кокос', C.mean((0, 1)), A.mean())
    A = np.asarray(Image.fromarray(A[..., 0]).resize((N.shape[1], N.shape[0]), Image.BICUBIC)).clip(0, 1); s = (1536, 768); save(np.sqrt(np.clip(C, 0, 1)), 'nut-col.webp', 78, s); save(np.dstack([N[..., 0], N[..., 1], A ** .5]), 'nut-nrm.webp', 72, s)
    Z = np.load(os.path.join(OUT, 'nut_hair.npz')); p, wd, c = Z['p'].astype(float) / 32767, Z['w'], Z['c']; t = np.diff(p, axis=1); t /= np.linalg.norm(t, axis=2, keepdims=True) + 1e-9; ok = (t[:, 1:] * t[:, :-1]).sum(2).min(1) > .72; ok &= np.abs(np.diff(p, axis=1)).max((1, 2)) < .068; p, wd, c = p[ok], wd[ok], c[ok]; step = float(np.abs(np.diff(p, axis=1)).max()); step = min(step, .07); J['step'] = step; b = bytearray(np.uint32(len(p)).tobytes())
    for q, r, k in zip(p, wd, c):
        a = np.round(q[0] * 32767).astype('<i2'); b += a.tobytes(); cur = a / 32767
        for j in range(1, 9):
            d = np.clip(np.round((q[j] - cur) / step * 127), -127, 127).astype(np.int8); b += d.tobytes(); cur = cur + d / 127 * step
        b += bytes([int(min(255, r / .004 * 255))]) + np.uint8(np.clip(np.sqrt(np.clip(k, 0, 1)) * 255, 0, 255)).tobytes()
    open(os.path.join(SITE, 'nut-hair.bin'), 'wb').write(b); print('волокна', len(b) // 1024, 'КБ')
if 'leaf' in what:
    m = load(os.path.join(OUT, 'mask.png'))[..., 0]; save(m, 'leaf-shade.webp', 80, (1024, 1024))
json.dump(J, open(f, 'w')); print(J)
