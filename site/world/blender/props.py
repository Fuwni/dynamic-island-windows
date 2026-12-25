"""предметы сцен 4–6: плоский камень, половинки кокоса, бутылка, лист, костёр; риф и рыбы. Единица длины: сантиметр."""
import sys
from lib import *
from shore_life import ao_bake
from veg import ico, rock, drift

q4 = lambda F: np.c_[F, F[:, 2]]
one = lambda V, F, C, **k: dict(V=np.asarray(V) * .01, F=F, C=np.c_[C, np.ones(len(V))] if np.shape(C)[1] == 3 else C, **k)


def lathe(R, Z, n=96, wob=None):
    th = np.arange(n) / n * 6.283185; V = np.stack([R[:, None] * np.cos(th), R[:, None] * np.sin(th), np.broadcast_to(np.asarray(Z)[:, None], (len(R), n))], -1)
    if wob is not None: V = wob(V, th)
    i, j = np.meshgrid(np.arange(len(R) - 1), np.arange(n), indexing='ij'); k = (j + 1) % n
    return V.reshape(-1, 3), np.stack([i * n + j, i * n + k, (i + 1) * n + k, (i + 1) * n + j], -1).reshape(-1, 4)


def slab():
    n = 150; th = np.arange(n) / n * 6.283185; e = 1 + .09 * np.sin(2 * th + .6) + .05 * np.sin(3 * th + 2) + .035 * noise1(th * 3.2, 2) + .012 * noise1(th * 11, 5)
    t = np.r_[np.linspace(.001, .93, 26), .96, .98]; s = np.linspace(0, 1, 26)[1:]; r = np.r_[t, .98 + .055 * np.sin(s * np.pi * .62)]; z = np.r_[np.full(len(t), 2.6), 2.6 - .10 * np.minimum(1, s * 8) ** 2 - 3.1 * s ** 1.1]
    V = np.stack([r[:, None] * e * 9.6 * np.cos(th), r[:, None] * e * 7.9 * np.sin(th), np.broadcast_to(z[:, None], (len(r), n))], -1); V = V.reshape(-1, 3); side = np.clip((2.55 - V[:, 2]) * 3, 0, 1)
    out = V * [1, 1, 0]; V = V + unit(out) * (side * (.42 * fbm(V * .34, 4, 3) + .20 * np.abs(fbm(V * 1.1, 3, 8))))[:, None]; V[:, 2] += side * .25 * fbm(V * .5, 3, 12) + (1 - side) * .012 * fbm(V * .5, 2, 1)
    i, j = np.meshgrid(np.arange(len(r) - 1), np.arange(n), indexing='ij'); k = (j + 1) % n; F = np.stack([i * n + j, (i + 1) * n + j, (i + 1) * n + k, i * n + k], -1).reshape(-1, 4)
    g = 1 + .22 * fbm(V * .7, 4, 21) + .20 * np.clip(vnoise(V * 5, 9), 0, 1); vein = np.exp(-np.abs(fbm(V * [.16, .3, .5], 3, 30)) * 34); C = np.array([.105, .110, .118])[None] * g[:, None] * (1 - .12 * side[:, None]) + vein[:, None] * np.array([.10, .10, .095])
    return one(V, F, C)


def bowl(seed, hole):
    """половинка скорлупы: снаружи бурые волокна, внутри белая мякоть"""
    a = np.linspace(.12 if hole else .001, np.pi / 2, 30); R0, sh, fl = 6.35, .38, .92; m = 14; b = np.linspace(np.pi / 2, .16 if hole else .001, 26)
    R = np.r_[R0 * np.sin(a), np.linspace(R0, R0 - sh - fl, m)[1:-1], (R0 - sh - fl) * np.sin(b)]; Z = np.r_[-R0 * 1.06 * np.cos(a), np.zeros(m - 2), -(R0 * 1.06 - sh - fl) * np.cos(b)]; part = np.r_[np.zeros(len(a)), np.linspace(0, 1, m)[1:-1], np.full(len(b), 2)]
    if hole: R, Z, part = np.r_[R, R[0]], np.r_[Z, Z[0]], np.r_[part, 2]
    n = 120; P = np.repeat(part, n); rim = lambda th: .26 * noise1(th * 2.1, seed) + .16 * noise1(th * 7, seed + 1) + .05 * noise1(th * 23, seed + 2)
    def wob(V, th):
        up = np.clip(1 + V[..., 2] / (R0 * .55), 0, 1) ** 2; V[..., 2] += up * rim(th); k = (part[:, None] == 0) * 1.; d = unit(V + [0, 0, .001]); f = noise1(th * 60 / 6.283 * 3, seed + 5)[None] * .05 + .06 * vnoise(V * [1.6, 1.6, .7], seed); return V + d * (k * f)[..., None]
    V, F = lathe(R, Z, n, wob); th = np.arctan2(V[:, 1], V[:, 0]); fib = vnoise(np.stack([np.cos(th) * 24, np.sin(th) * 24, V[:, 2] * .55], 1), seed) * .5 + vnoise(np.stack([np.cos(th) * 60, np.sin(th) * 60, V[:, 2] * .8], 1), seed + 3) * .5
    out = np.array([.125, .066, .034]) * (1 + .75 * fib[:, None]); fl_ = np.array([.86, .82, .72]) * (1 + .05 * vnoise(V * 1.4, seed + 7))[:, None]; shell = np.array([.10, .055, .032]) * (1 + .3 * vnoise(V * 6, seed + 8))[:, None]; C = np.where(P[:, None] == 0, out, np.where((P[:, None] <= .30), shell, fl_))
    return V, F, C


def rope(A, B, r=.13, seed=0, sag=0., turns=1.35):
    A, B = np.asarray(A, float), np.asarray(B, float); L = np.linalg.norm(B - A); n = int(L * 7); t = np.linspace(0, 1, n)[:, None]; P = A + (B - A) * t + [0, 0, -sag] * (4 * t * (1 - t)); d = unit(B - A); u = unit(np.cross(d, [.3, .9, .1])); w = np.cross(d, u); parts = []
    for k in range(3):
        a = t * L * turns * 2.6 + k * 2.094; Q = P + (u * np.cos(a) + w * np.sin(a)) * r * .62; v, f, _ = tube(Q, r * .60 * (1 + .12 * noise1(t[:, 0] * L * 3, seed + k)), 7); c = np.array([.44, .325, .20]) * (1 + .30 * vnoise(v * [9, 9, 9], seed + k))[:, None]; parts.append((v, f, c))
    rng = np.random.default_rng(seed)
    for _ in range(int(L * 2.2)):
        i = rng.integers(2, n - 2); d2 = unit(rng.normal(0, 1, 3) + d * .8); s = np.linspace(0, 1, 5)[:, None]; v, f, _ = tube(P[i] + d2 * s * rng.uniform(.25, .7) + [0, 0, -.12] * s ** 2, np.interp(s[:, 0], [0, 1], [.012, .004]), 3); parts.append((v, f, np.array([.56, .43, .27])))
    return parts


def upper():
    parts = [bowl(4, True)]; K = [0, 0, 19.]
    for i in range(3):
        a = i * 2.094 + .5; e = np.array([math.cos(a), math.sin(a), 0]); parts += rope(e * 5.9 + [0, 0, -1.0], K, .12, i * 7); V, F = ico(2); parts.append((V * [.34, .34, .30] * (1 + .2 * vnoise(V * 4, i))[:, None] + e * 6.55 + [0, 0, -1.15], q4(F), np.array([.42, .31, .19]))); parts += rope(e * 5.7 + [0, 0, -1.0], e * 6.5 + [0, 0, -1.1], .12, i * 7 + 3)
    V, F = ico(3); parts.append((V * [.55, .55, .7] * (1 + .25 * vnoise(V * 3, 3))[:, None] + K, q4(F), np.array([.42, .31, .19]))); parts += rope(K, [0, 0, 60], .17, 31); return one(*join(parts))


def bottle():
    x = np.array([0, .3, .9, 2.0, 5, 9, 10.6, 11.6, 12.4, 13.2, 15.2, 15.5, 15.6, 16.2, 16.3]); r = np.array([.02, 2.6, 3.15, 3.3, 3.3, 3.3, 3.05, 2.4, 1.65, 1.25, 1.12, 1.15, 1.42, 1.42, 1.14]); t = np.linspace(0, 1, 90); d = np.r_[0, np.cumsum(np.hypot(np.diff(x), np.diff(r)))]; d /= d[-1]; R, X = np.interp(t, d, r), np.interp(t, d, x)
    for _ in range(2): R[1:-1] = .25 * R[:-2] + .5 * R[1:-1] + .25 * R[2:]
    V, F = lathe(R, X, 72); V = V[:, [2, 0, 1]]; glass = one(V, F, np.tile([[.55, .72, .62]], (len(V), 1)))
    rc, zc = np.r_[.01, 1.0, 1.08, 1.08, 1.18, 1.18, 1.05, .01], np.r_[14.4, 14.4, 14.5, 16.2, 16.6, 17.5, 17.65, 17.65]; v, f = lathe(rc, zc, 40, lambda V, th: V + .05 * vnoise(V * 5, 2)[..., None]); v = v[:, [2, 0, 1]]; cork = (v, f, np.array([.50, .335, .195]) * (1 + .35 * vnoise(v * 6, 4))[:, None])
    th = np.linspace(0, 11.5, 130); rr = .62 + .075 * th; L = np.linspace(2.2, 11.0, 16); a = np.stack([np.broadcast_to(L[None], (130, 16)), (rr * np.cos(th))[:, None] + 0 * L, (rr * np.sin(th))[:, None] + 0 * L], -1); a[..., 0] += .22 * noise1(th * 1.4, 3)[:, None] * np.linspace(-1, 1, 16); a[..., 2] -= 1.55; i, j = np.meshgrid(np.arange(129), np.arange(15), indexing='ij'); f = np.stack([i * 16 + j, i * 16 + j + 1, (i + 1) * 16 + j + 1, (i + 1) * 16 + j], -1).reshape(-1, 4); a = a.reshape(-1, 3); paper = (a, f, np.array([.80, .70, .50]) * (1 + .10 * vnoise(a * 1.7, 6) - .25 * np.clip(vnoise(a * .8, 9), 0, 1))[:, None])
    tie = []; t2 = np.linspace(0, 6.4, 40); tie.append(tube(np.stack([6.6 + .05 * np.sin(t2 * 2), 1.62 * np.cos(t2), 1.62 * np.sin(t2) - 1.55], 1), np.full(40, .075), 6)); return glass, one(*join([cork, paper] + [(v, f, np.array([.40, .10, .07])) for v, f, _ in tie]))


def sheet():
    """лист с загнутым углом, uv под рисунок"""
    n, m = 34, 44; u, w = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 1, m), indexing='xy'); x, y = (u - .5) * 6.0, (w - .5) * 7.8; z = .10 * np.sin(u * 3 + w * 2) + .34 * (w - .5) ** 2 * 2 + .05 * vnoise(np.stack([u * 5, w * 6, u * 0], -1), 3); k = (u + w * 1.3 - 1.86); f = np.clip(k * 4.2, 0, None); a = np.clip(f * 1.7, 0, 2.7); r = .62; dx = np.where(a > 0, r * np.sin(a) - f * 1.0, 0); z = z + np.where(a > 0, r * (1 - np.cos(a)), 0); x, y = x + dx * .61, y + dx * .79
    V = np.stack([x, y, z], -1).reshape(-1, 3); i, j = np.meshgrid(np.arange(m - 1), np.arange(n - 1), indexing='ij'); F = np.stack([i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j], -1).reshape(-1, 4); return one(V, F, np.tile([[.92, .91, .88]], (len(V), 1)), uv=np.stack([u, w], -1).reshape(-1, 2))


def log(L, r, seed):
    t = np.linspace(0, 1, 40); sd = 18; th = np.arange(sd) / sd * 6.283; R = r * (1 + .10 * vnoise(np.stack(np.broadcast_arrays(np.cos(th)[None] * 2.2, np.sin(th)[None] * 2.2, t[:, None] * 6), -1), seed) + .05 * noise1(th * 5, seed)[None]); R[0] *= .02; R[1] *= .98; R[-1] *= .02; R[-2] *= .98; q = np.r_[0, 0, np.linspace(0, 1, 36), 1, 1]; v, f, _ = tube(np.stack([(q - .5) * L, .05 * L * np.sin(q * 3 + seed), 0 * q], 1), R, sd); end = np.repeat((np.arange(40) < 2) | (np.arange(40) > 37), sd)
    c = np.where(end[:, None], np.array([.46, .34, .22]), np.array([.17, .125, .09]) * (1 + .5 * vnoise(v * [.12, .7, .7], seed))[:, None]); return v, f, c


def turn(p, z=0., y=0., at=(0, 0, 0)):
    v, f, c = p; a, b = math.cos(y), math.sin(y); v = np.stack([v[:, 0] * a + v[:, 2] * b, v[:, 1], v[:, 2] * a - v[:, 0] * b], 1); a, b = math.cos(z), math.sin(z); return np.stack([v[:, 0] * a - v[:, 1] * b, v[:, 0] * b + v[:, 1] * a, v[:, 2]], 1) + at, f, c


def camp():
    parts = []
    for i in range(6):
        a = i * 1.047 + .2; p = turn(log(58, 4.2, i), 0, .62, (0, 0, 0)); v = p[0] - [16, 0, -14]; c = p[2] * np.clip((v[:, 2:3] / 34) ** .5, .12, 1); parts.append(turn((v, p[1], np.clip(p[2] * np.clip(1.25 - v[:, 2:3] / 26, .10, 1), 0, 1)), a))
    for i in range(11):
        a = i * .571; m = rock(i + 40, 2, [.105, .085, .075]); parts.append((m['V'] * 100 + [math.cos(a) * 44, math.sin(a) * 44, 3], q4(m['F']), m['C'][:, :3] * 1.1))
    for a, L in ((2.2, 130), (3.9, 118), (.3, 124)):
        parts.append(turn(log(L, 11, int(a * 9)), a + 1.571, 0, (math.cos(a) * 112, math.sin(a) * 112, 9)))
    return one(*join(parts))


# ---------- риф ----------
def stag(seed, big=1.):
    rng = np.random.default_rng(seed); parts = []
    def grow(p, d, l, r, n, t0):
        k = 7; Q = [p]
        for _ in range(k): d = unit(d + rng.normal(0, .13, 3) + [0, 0, .10]); Q.append(Q[-1] + d * l / k)
        tip = n == 0; Q = np.array(Q + ([Q[-1] + d * r * .7, Q[-1] + d * r * 1.0] if tip else [])); rr = np.linspace(r, r * (.55 if tip else .82), k + 1); rr = np.r_[rr, rr[-1] * .72, .01] if tip else rr; sd = 9; v, f, _ = tube(Q, rr[:, None] * (1 + .20 * rng.random((len(Q), sd))), sd); g = np.repeat(np.linspace(0, 1, len(Q)), sd)[:, None] if tip else np.zeros((len(v), 1)); parts.append((v, f, np.array([.36, .245, .150]) * (1 - g) + np.array([.62, .60, .78]) * g))
        if n:
            for _ in range(3 if n > 1 else 2): grow(Q[-1 - rng.integers(0, 3)], unit(d + rng.normal(0, .62, 3) + [0, 0, .15]), l * rng.uniform(.62, .95), r * .80, n - 1, t0)
    for i in range(7): a = i * .9 + rng.random() * .5; grow(np.array([math.cos(a) * 2.5, math.sin(a) * 2.5, -2]), unit(np.array([math.cos(a) * .75, math.sin(a) * .75, 1.])), 11, 1.25, 3, 0)
    v, f, c = join(parts); return one(v * big, f, c)


def brain(seed):
    V, F = ico(5); r = 1 + .10 * fbm(V * 1.3, 3, seed); g = fbm(V * 3.4 + .5 * vnoise(V * 6, 4)[:, None], 2, seed + 2); m = np.abs(np.sin(g * 21)); v = V * [17, 15, 12.5] * r[:, None] + unit(V) * (m[:, None] - .5) * .85; v[:, 2] = np.maximum(v[:, 2], -3); c = np.array([.175, .185, .070]) * (1 - m[:, None]) + np.array([.42, .36, .17]) * m[:, None]; return one(v, F, c)


def table(seed):
    n, m = 120, 40; th = np.arange(n) / n * 6.283185; e = 1 + .10 * noise1(th * 2, seed) + .05 * noise1(th * 6, seed + 1); t = np.linspace(.02, 1, m); top = np.stack([t[:, None] * e * 27 * np.cos(th), t[:, None] * e * 23 * np.sin(th), 13 + 2.5 * t[:, None] ** 2 + 0 * th], -1); rib = np.abs(np.sin(th[None] * 46 + 3 * np.sin(t[:, None] * 9))) * np.clip(t[:, None] * 2, 0, 1); lump = vnoise(top * .55, seed + 4); top[..., 2] += .55 * rib + .9 * np.clip(lump, 0, 1) + 1.2 * fbm(top * .06, 2, seed)
    bot = top[::-1] * [.985, .985, 1] - [0, 0, 1.2]; tt = t[::-1, None]; bot[..., 2] -= (1 - tt) ** 2.4 * 14 + .3; V = np.concatenate([top, bot]).reshape(-1, 3); M = 2 * m; i, j = np.meshgrid(np.arange(M - 1), np.arange(n), indexing='ij'); k = (j + 1) % n; F = np.stack([i * n + j, (i + 1) * n + j, (i + 1) * n + k, i * n + k], -1).reshape(-1, 4)
    ed = np.repeat(np.r_[t, t[::-1]], n)[:, None]; c = np.array([.24, .165, .175]) * (1 + .5 * vnoise(V * .5, 3))[:, None] * (1 - ed ** 8) + np.array([.62, .56, .60]) * ed ** 8; return one(V, F, c)


def sponge(seed):
    rng = np.random.default_rng(seed); parts = []
    for i in range(7):
        a = i * .95 + rng.random(); h = rng.uniform(10, 24); r = rng.uniform(2.1, 3.4); d = np.array([math.cos(a), math.sin(a), 0]) * rng.uniform(1.5, 6); t = np.linspace(0, 1, 22); P = np.c_[d[0] * (.5 + t), d[1] * (.5 + t), t * h - 1]; R = r * np.interp(t, [0, .5, .94, 1], [.8, 1.05, .96, .86]); P = np.r_[P, P[::-1][:14] * [1, 1, 1]]; R = np.r_[R, R[::-1][:14] * .70]; v, f, _ = tube(P[:22], R[:22], 18); w, g, _ = tube(P[22:], R[22:], 18); w = w.copy(); k = np.arange(18); br = np.stack([21 * 18 + k, 21 * 18 + (k + 1) % 18, 22 * 18 + (k + 1) % 18, 22 * 18 + k], 1); V = np.r_[v, w]; F = np.r_[f, br, g + len(v)]; V = V + (unit(V - np.c_[np.zeros((len(V), 2)), V[:, 2]]) * (.35 * vnoise(V * .55, i))[:, None]); c = np.array([.20, .085, .26]) * (1 + .5 * vnoise(V * .9, i + 5))[:, None]; c[len(v):] *= .35; parts.append((V, F, c))
    return one(*join(parts))


def fan(seed):
    rng = np.random.default_rng(seed); parts = []
    def grow(p, a, l, r, n):
        k = 6; Q = [p]
        for _ in range(k): a += rng.normal(0, .10); Q.append(Q[-1] + np.array([math.sin(a), .06 * rng.normal(), math.cos(a)]) * l / k)
        v, f, _ = tube(np.array(Q), np.linspace(r, r * .72, k + 1), 5); parts.append((v, f, np.array([.33, .09, .26]) * rng.uniform(.8, 1.25)))
        if n:
            for s in (-1, 1): grow(Q[-1], a + s * rng.uniform(.24, .52), l * rng.uniform(.74, .92), max(.13, r * .72), n - 1)
            if rng.random() < .5: grow(Q[3], a + rng.choice([-1, 1]) * .7, l * .6, max(.12, r * .55), n - 1)
    grow(np.zeros(3), 0., 6.5, .75, 6); return one(*join(parts))


def fish(kind):
    """рыба головой в +X; альфа: насколько гнётся хвост"""
    L = 9.; t = np.linspace(0, 1, 26); h = np.interp(t, [0, .06, .2, .42, .7, .88, 1], [.02, .55, 1.35, 1.75, 1.05, .38, .30] if kind == 0 else [.02, .35, .75, .92, .62, .26, .2]); w = np.interp(t, [0, .06, .2, .42, .7, .88, 1], [.02, .32, .58, .62, .36, .12, .05]); n = 14; th = np.arange(n) / n * 6.283; V = np.stack([np.broadcast_to((.5 - t)[:, None] * L, (26, n)), w[:, None] * np.sin(th), h[:, None] * np.cos(th)], -1).reshape(-1, 3); i, j = np.meshgrid(np.arange(25), np.arange(n), indexing='ij'); k = (j + 1) % n; F = np.stack([i * n + j, i * n + k, (i + 1) * n + k, (i + 1) * n + j], -1).reshape(-1, 4); T = np.repeat(t, n); zz = V[:, 2] / np.repeat(h, n)
    if kind == 0: s = ((np.abs(T - .20) < .035) | (np.abs(T - .50) < .05) | (np.abs(T - .80) < .035)); C = np.where(s[:, None], [.03, .035, .05], np.array([.74, .70, .40]) * (1 - .25 * (zz < -.3))[:, None])
    else: C = np.where((np.abs(zz - .15) < .22)[:, None], [.05, .16, .42], np.where((zz > .3)[:, None], [.16, .20, .24], [.72, .76, .78]))
    e = (np.hypot(V[:, 0] - (.5 - .10) * L, (V[:, 2] - .22)) < .24); C[e] = .008; parts = [(V, F, np.c_[C, T ** 2])]
    def fin(P, c, a): P = np.asarray(P, float); m = len(P) // 2; parts.append((P, np.array([[i, i + 1, m + i + 1, m + i] for i in range(m - 1)]), np.c_[np.tile(c, (len(P), 1)), a]))
    s = np.linspace(-1, 1, 9); fin(np.r_[np.c_[np.full(9, -.49 * L), 0 * s, s * .28], np.c_[-.5 * L - 1.0 - .9 * np.abs(s) ** 1.6, 0 * s, s * (1.7 if kind == 0 else 1.25)]], [.70, .66, .42] if kind == 0 else [.35, .42, .48], np.r_[np.ones(9), np.full(9, 1.35)])
    x = np.linspace(.22, .84, 9); hh = np.interp(x, t, h)
    for sg in (1, -1): q = x if sg > 0 else np.linspace(.52, .86, 9); hh = np.interp(q, t, h); fin(np.r_[np.c_[(.5 - q) * L, 0 * q, sg * hh * .94], np.c_[(.5 - q) * L - .55, 0 * q, sg * (hh + .75 * np.sin(np.linspace(.35, 3.0, 9)))]], [.55, .52, .30] if kind == 0 else [.20, .26, .32], np.r_[q ** 2, q ** 2])
    for sg in (1, -1): fin(np.array([[1.3, sg * .55, -.1], [1.0, sg * .55, -.45], [.1, sg * 1.25, -.5], [-.1, sg * 1.05, -1.0]]), [.62, .60, .42] if kind == 0 else [.5, .56, .6], np.zeros(4))
    return one(*join(parts))


if __name__ == '__main__':
    what = sys.argv[1]; s = reset(32)
    if what == 'props': g, i = bottle(); M = dict(slab=slab(), upper=upper(), lower=one(*join([bowl(9, False)])), glass=g, inside=i, sheet=sheet(), camp=camp()); AO = dict(slab=.05, upper=.05, lower=.05, inside=.02, camp=.5)
    else: rk = rock(77, 5, [.42, .34, .26]); M = dict(stag=stag(3), stag2=stag(8, .7), brain=brain(4), table=table(6), sponge=sponge(5), fan=fan(9), rockr=rk, fish0=fish(0), fish1=fish(1)); rk['C'][:, :3] = np.array([.20, .15, .135]) * (1 + .5 * fbm(rk['V'] * 14, 3, 5))[:, None] + np.clip(vnoise(rk['V'] * 9, 2), 0, 1)[:, None] * np.array([.10, .02, .07]); AO = dict(stag=.25, stag2=.2, brain=.05, table=.4, sponge=.2, rockr=.4)
    for k, d in AO.items():
        m = M[k]; o = mesh(k, m['V'], m['F'], col=m['C'][:, :3]); ao_bake(o, d, 40); c = np.empty(len(o.data.vertices) * 4, np.float32); o.data.color_attributes['col'].data.foreach_get('color', c); c = c.reshape(-1, 4)
        if len(c) == len(m['V']): m['C'] = np.c_[m['C'][:, :3], c[:, 3]]
        o.hide_render = True
    if what.startswith('view') or len(sys.argv) > 2: pass
    glb(what + '.glb', M)
