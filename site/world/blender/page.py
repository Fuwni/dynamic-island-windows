"""песок и тени листьев для обычной части страницы"""
import os
import numpy as np
from PIL import Image, ImageFilter

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); rd = lambda f: Image.open(os.path.join(SITE, f)).convert('RGB'); n = 1024
g = np.asarray(rd('sand03-nrm.webp').resize((n, n), Image.LANCZOS), float) / 255 * 2 - 1; g = np.dstack([g[..., :2] * .9, np.sqrt(np.clip(1 - (g[..., :2] * .9) ** 2 @ np.ones((2, 1)), .05, 1))])
L = np.array([-.56, .60, .57]); L /= np.linalg.norm(L); lit = np.clip(g @ L / L[2], 0, 2)
c = np.asarray(rd('sand03-col.webp').resize((n, n), Image.LANCZOS), float) / 255; c = (c / c.mean((0, 1))) ** 1.5
med = np.asarray(Image.fromarray(np.uint8(np.clip(c / 2, 0, 1) * 255)).filter(ImageFilter.GaussianBlur(9)), float) / 255 * 2; dev = np.abs(np.asarray(Image.fromarray(np.uint8(np.clip(c / 2, 0, 1) * 255)).filter(ImageFilter.GaussianBlur(2.5)), float) / 255 * 2 - med).max(2, keepdims=True); k0 = np.clip((dev - .10) / .10, 0, 1); c = c * (1 - k0) + (med * .3 + .7) * k0 * (1 + .12 * np.random.default_rng(5).normal(size=(n, n, 1)))
rng = np.random.default_rng(3); k = rng.normal(size=(n, n)); f = np.fft.fft2(k); fx, fy = np.meshgrid(np.fft.fftfreq(n), np.fft.fftfreq(n)); r = np.hypot(fx, fy) * n; big = np.real(np.fft.ifft2(f * np.exp(-(r / 5) ** 2))); big /= big.std()
x = c * (.36 + .64 * lit[..., None]) * (1 + .018 * big[..., None]); x = x / x.mean((0, 1)) * np.array([.70, .555, .365]); s = np.clip(x, 0, 1) ** (1 / 2.2); m = s.mean((0, 1)); s = m + (s - m) * .72
Image.fromarray(np.uint8(np.clip(s, 0, 1) * 255 + .5)).save(os.path.join(SITE, 'sand.webp'), quality=60, method=6)
a = np.asarray(Image.open(os.path.join(SITE, 'leaf-shade.webp')).convert('L').filter(ImageFilter.GaussianBlur(3)), float) / 255; h, w = a.shape; v, u = np.meshgrid(np.linspace(-1, 1, w), np.linspace(-1, 1, h)); e = np.clip((1 - np.maximum(abs(u), abs(v))) / .10, 0, 1); e = e * e * (3 - 2 * e); o = np.zeros((h, w, 4), np.uint8); o[..., :3] = (58, 40, 38); o[..., 3] = np.uint8((1 - a) * e * 88)
Image.fromarray(o).resize((820, 820), Image.LANCZOS).save(os.path.join(SITE, 'leaf-page.webp'), quality=50, method=6, alpha_quality=60)
for q in ('sand.webp', 'leaf-page.webp'):
    print(q, os.path.getsize(os.path.join(SITE, q)) // 1024, 'КБ', np.uint8(m * 255))
