"""растительность и живность острова в GLB для сайта"""
import json, sys
from lib import *
from palm import frond, leaf_mat, bark_mat

GA = 2.39996
ELS = [1.30, 1.02, .74, .44, .12, -.22, -.52, -.80]; AGE = [0., .03, .08, .05, .12, .22, .55, 1.]


def split(p):
    V, F, C = p
    return dict(V=V, F=F, C=C[:, :4], uv=C[:, 4:6])


def lod(M):
    """выбрасывает вершины без граней"""
    F = np.asarray(M['F']); u, i = np.unique(F, return_inverse=True)
    return {**{k: np.asarray(M[k])[u] for k in M if k not in ('F',)}, 'F': i.reshape(F.shape)}


def fronds():
    out = {}
    for i, (el, age) in enumerate(zip(ELS, AGE)):
        L = 4.6 * (.62 if i == 0 else .86 if i == 1 else 1)
        for n, kw in (('a', dict(pairs=86, seg=4, stem=(26, 6))), ('b', dict(pairs=46, seg=2, wide=1.75, flat=True, stem=(8, 3))), ('c', dict(pairs=17, seg=1, wide=5., flat=True, stem=(4, 3)))):
            rng = np.random.default_rng(300 + i); (p), _ = frond(rng, L, el, 0., age, [.03, -.05, .08, -.1, .06, -.07, .1, -.04][i], **kw); out[f'l{i}{n}'] = lod(split(p))
    return out


def stem(seed, H, lean, az, rows, sd):
    """ствол: uv = (вокруг, номер кольца)"""
    n = 150; s = np.linspace(0, 1, n); x = lean * H * (1 - (1 - s) ** 1.7) + .12 * np.sin(s * 5 + seed) * s; y = .16 * np.sin(s * 3.1 + seed * 2) * H * .12
    P = np.c_[x * math.cos(az) - y * math.sin(az), x * math.sin(az) + y * math.cos(az), H * s - .25]; m = np.linspace(0, 1, rows); Q = np.stack([np.interp(m, s, P[:, k]) for k in range(3)], 1)
    ring = np.cumsum(1 + .22 * noise1(np.linspace(0, 40, 900), seed)); ring = ring / ring[-1] * H / .085; fr = np.interp(m, np.linspace(0, 1, 900), ring)
    r = np.interp(m, [0, .035, .10, .5, .97, 1], [.29, .20, .150, .125, .112, .13]); th = np.arange(sd + 1) / sd * 6.2831853
    R = r[:, None] * (1 + .035 * vnoise(np.stack(np.broadcast_arrays(np.cos(th)[None] * 2, np.sin(th)[None] * 2, m[:, None] * 40), -1), seed)); T = unit(np.gradient(Q, axis=0)); A = unit(np.cross(T, [0, 1., 0])); B = np.cross(T, A)
    V = Q[:, None] + R[..., None] * (np.cos(th)[None, :, None] * A[:, None] + np.sin(th)[None, :, None] * B[:, None]); i, j = np.meshgrid(np.arange(rows - 1), np.arange(sd), indexing='ij'); w = sd + 1
    F = np.stack([i * w + j, i * w + j + 1, (i + 1) * w + j + 1, (i + 1) * w + j], -1).reshape(-1, 4); uv = np.stack(np.broadcast_arrays(th[None] / 6.2831853, fr[:, None]), -1).reshape(-1, 2)
    v = V.reshape(-1, 3); c = .5 + .3 * vnoise(v * 2.2, seed); base = np.exp(-np.repeat(m, w) * H / .5)
    return dict(V=v, F=F, C=np.c_[c, c, c, base], uv=uv), Q[-1]


def husk(rng, c, size=1., tone=0, ax=None):
    """кокос в кожуре: три грани, чашечка у ножки"""
    g = np.linspace(0, np.pi, 17); h = np.arange(24) / 24 * 2 * np.pi; a = np.cos(g); r = np.sin(g) ** .92 * (1 + .10 * a) * .108
    R = r[:, None] * (1 + .06 * np.cos(3 * h))[None]; v = np.stack([R * np.cos(h)[None], R * np.sin(h)[None], np.broadcast_to((.140 * a - .012 * np.exp(-((a + 1) / .12) ** 2) * -1)[:, None], R.shape)], -1).reshape(-1, 3) * size
    ax = unit(np.array(ax if ax is not None else [rng.normal(0, .35), rng.normal(0, .35), 1.])); u = unit(np.cross(ax, [.2, 1, .1])); M = np.stack([u, np.cross(ax, u), ax], 1)
    col = np.array([[.16, .20, .035], [.30, .21, .055], [.23, .135, .06], [.12, .16, .03]][tone % 4]); n = vnoise(v * 26, tone)[:, None]; st = vnoise(np.c_[np.repeat(h[None], 17, 0).ravel() * 9, v[:, 2] * 4, 0 * v[:, 2]], 3)[:, None]
    C = col * (1 + .22 * n + .18 * st) * np.interp(v[:, 2:3] / size, [-.14, -.10, .10, .14], [.6, .95, 1., .7]); i, j = np.meshgrid(np.arange(16), np.arange(24), indexing='ij'); k = (j + 1) % 24
    parts = [(v @ M.T + c, np.stack([i * 24 + j, i * 24 + k, (i + 1) * 24 + k, (i + 1) * 24 + j], -1).reshape(-1, 4), np.c_[C, np.full(len(C), .3)])]
    for q in range(6):
        t = q * 1.047 + rng.random() * .3; e = np.linspace(0, 1, 4); w = np.array([.6, 1, .75, .1]) * .034 * size; d = np.array([math.cos(t), math.sin(t), 0]); s = np.array([-math.sin(t), math.cos(t), 0]); p = d[None] * (.012 + e * .062)[:, None] * size + np.array([0, 0, 1.])[None] * (.146 - .030 * e ** 2 + .004 * (q % 2))[:, None] * size
        vv = np.stack([p + s * w[:, None], p - s * w[:, None]], 1).reshape(-1, 3) @ M.T + c; b = np.arange(3) * 2; parts.append((vv, np.stack([b, b + 1, b + 3, b + 2], 1), np.r_[np.array([.21, .145, .07]) * rng.uniform(.7, 1.3), .8]))
    return parts, c + M @ np.array([0, 0, .145 * size])


def crown(top, hang):
    """середина кроны: черешки с влагалищами, волокнистая сетка, гроздь; hang: точка крепления падающего кокоса"""
    rng = np.random.default_rng(4); P = []
    for i in range(9):
        a = i * GA; h = -.42 + i * .075; g = np.linspace(0, 1, 7); u = np.linspace(-1, 1, 9); G, U = np.meshgrid(g, u, indexing='ij'); rr = .125 + .05 * G + .07 * G ** 2; aa = a + U * (1.15 - .85 * G); z = h + G * .62 + .02 * np.cos(U * 3)
        v = np.stack([rr * np.cos(aa), rr * np.sin(aa), z], -1).reshape(-1, 3) + top; k = (np.arange(6)[:, None] * 9 + np.arange(8)[None]).ravel(); c = np.array([.20, .15, .06]) * rng.uniform(.75, 1.25) * (1 - .35 * np.abs(U).reshape(-1, 1)); P.append((v, np.stack([k, k + 1, k + 10, k + 9], 1), np.c_[c, np.full(len(c), .8)]))
    # сетка: перекрещенные волокна
    for i in range(380):
        a, h = rng.uniform(0, 6.283), rng.uniform(-.48, .40); tw = rng.choice([-1, 1]) * rng.uniform(.35, .75); l = rng.uniform(.12, .34); t = np.linspace(0, 1, 5); aa = a + tw * t * l / .15; rr = .150 + .05 * np.clip(h + t * l, 0, 1) + .035 * rng.random() * (1 + t * (rng.random() < .25) * 2.5); z = h + t * l - (rng.random() < .25) * t ** 2 * .12
        p = np.stack([rr * np.cos(aa), rr * np.sin(aa), z], -1) + top + rng.normal(0, .004, (5, 3)); v, f, _ = tube(p, np.full(5, rng.uniform(.0009, .0022)), 3); P.append((v, f, np.r_[np.array([.25, .155, .072]) * rng.uniform(.5, 1.5), .9]))
    nuts = [(.9, -.20, .30, 0), (2.3, -.34, .27, 1), (3.5, -.16, .29, 3), (4.6, -.30, .31, 2), (5.6, -.12, .27, 0), (1.6, -.46, .22, 2), (4.0, -.50, .20, 1), (.2, -.42, .27, 3)]
    for i, (a, z, r, tone) in enumerate(nuts):
        c = top + np.array([math.cos(a) * r, math.sin(a) * r, z]); q, tip = husk(rng, c, rng.uniform(.88, 1.05), tone, [math.cos(a) * -.35, math.sin(a) * -.35, 1]); P += q
        s0 = top + np.array([math.cos(a) * .12, math.sin(a) * .12, .12 + .05 * math.sin(i)]); t = np.linspace(0, 1, 9)[:, None]; m = (s0 + tip) / 2 + [math.cos(a) * .05, math.sin(a) * .05, .14]; cv = s0 * (1 - t) ** 2 + 2 * m * t * (1 - t) + tip * t ** 2; v, f, _ = tube(cv, np.interp(t[:, 0], [0, .8, 1], [.016, .009, .013]), 7); P.append((v, f, np.r_[.26, .20, .07, .5]))
    a = math.atan2(hang[1] - top[1], hang[0] - top[0]); s0 = top + np.array([math.cos(a) * .13, math.sin(a) * .13, .16]); t = np.linspace(0, 1, 16)[:, None]; m = (s0 + hang) / 2 + [0, 0, .22]; cv = s0 * (1 - t) ** 2 + 2 * m * t * (1 - t) + hang * t ** 2; v, f, _ = tube(cv, np.interp(t[:, 0], [0, .7, .93, 1], [.017, .010, .008, .012]), 9); P.append((v, f, np.r_[.24, .15, .075, .95]))
    for k in range(9):
        q = rng.uniform(.25, .85); b = cv[int(q * 15)]; d = unit(np.array([rng.normal(), rng.normal(), rng.uniform(-1, .2)])); l = rng.uniform(.08, .24); tt = np.linspace(0, 1, 6)[:, None]; v, f, _ = tube(b + d * l * tt - [0, 0, .5 * l] * tt ** 2, np.linspace(.004, .0018, 6), 4); P.append((v, f, np.r_[.27, .17, .085, .95]))
    V, F, C = join(P)
    return dict(V=V, F=F, C=C)


def bush(seed, n, k, big=1., flat=False):
    rng = np.random.default_rng(seed); P = []
    for i in range(n):
        u, v = rng.uniform(-1, 1), rng.uniform(0, 6.283); r = (1 - .28 * rng.random() ** 2) * (1 + .18 * math.sin(v * 3 + seed)); h = abs(u) ** .8
        c = np.array([math.cos(v) * math.sqrt(1 - h * h) * 1.15, math.sin(v) * math.sqrt(1 - h * h) * 1.15, h * .85]) * r; ax = unit(c + [0, 0, .75] + rng.normal(0, .22, 3)); a = unit(np.cross(ax, [.3, .9, .1])); b = np.cross(ax, a); g = np.array([.060, .125, .024]) * rng.uniform(.6, 1.35)
        for j in range(rng.integers(k, k + 4)):
            t = j * 2.4 + rng.random(); o = a * math.cos(t) + b * math.sin(t); el = .25 + .085 * j; l = rng.uniform(.13, .20) * (9 / k) ** .5 * big; d = o * math.cos(el) + ax * math.sin(el); s = unit(np.cross(d, ax)); w = l * .30
            V = np.array([c, c + d * l * .55 + s * w + ax * .012, c + d * l - ax * .3 * l, c + d * l * .55 - s * w + ax * .012, c + d * l * .55 - ax * .012]); P.append((V, np.array([[0, 1, 2, 2], [0, 2, 3, 3]] if flat else [[0, 1, 4, 4], [0, 4, 3, 3], [1, 2, 4, 4], [4, 2, 3, 3]]), np.r_[g * rng.uniform(.8, 1.25) if rng.random() > .05 else np.array([.26, .22, .05]), rng.random()]))
    V, F, C = join(P); up = unit(V * [1, 1, 1.2] + [0, 0, .25]); F = F[:, :3]
    return dict(V=V, F=F, C=np.c_[C[:, :3] * np.clip(.35 + np.linalg.norm(V, axis=1) * .75, 0, 1.1)[:, None], C[:, 3]], N=up)


def ico(sub):
    p = (1 + 5 ** .5) / 2; V = unit(np.array([[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]], float))
    F = np.array([[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]])
    for _ in range(sub):
        e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); u, i = np.unique(np.sort(e, 1), axis=0, return_inverse=True); i = i.ravel(); n = len(V); k = len(F); a, b, c = n + i[:k], n + i[k:2 * k], n + i[2 * k:]; V = np.r_[V, unit(V[u[:, 0]] + V[u[:, 1]])]; F = np.concatenate([np.stack(q, 1) for q in ((F[:, 0], a, c), (a, F[:, 1], b), (c, b, F[:, 2]), (a, b, c))])
    return V, F


def rock(seed, sub, s):
    V, F = ico(sub); v = V * s; h = .30 * fbm(V * 1.3, 3, seed) + .16 * np.abs(fbm(V * 3.2, 3, seed + 5)) - .12 * np.clip(fbm(V * 7, 2, seed + 9), 0, 1); v = v * (1 + h)[:, None]; v[:, 2] = np.maximum(v[:, 2], -.12); cav = np.clip(.75 + h * 1.6, .35, 1.25)
    return dict(V=v, F=F, C=np.c_[np.array([.30, .27, .235])[None] * (cav * (1 + .25 * vnoise(V * 5, seed)))[:, None], np.clip(V[:, 2] * .5 + .5, 0, 1)])


def drift(seed, L):
    rng = np.random.default_rng(seed); t = np.linspace(0, 1, 46); P = np.c_[(t - .5) * L, .12 * np.sin(t * 5 + seed) + .05 * noise1(t * 9, seed), .05 + .16 * np.sin(t * 2.4 + 1) ** 2 * (seed % 2 + .4)]; sd = 14; th = np.arange(sd) / sd * 6.283; R = np.interp(t, [0, .06, .5, .93, 1], [.02, .085, .075, .035, .006])[:, None] * (1 + .20 * vnoise(np.stack(np.broadcast_arrays(np.cos(th)[None] * 1.6, np.sin(th)[None] * 1.6, t[:, None] * 6), -1), seed) + .07 * np.sin(th * 5 + t[:, None] * 7)[...])
    a, f, _ = tube(P, R, sd); parts = [(a, f, np.r_[1., 1, 1, 0.])]
    for k in range(3):
        b = P[int(rng.uniform(.3, .85) * 45)]; d = unit(np.array([rng.normal(0, .6), rng.normal(), rng.uniform(.1, .9)])); q = np.linspace(0, 1, 12)[:, None]; l = rng.uniform(.15, .5); v, f, _ = tube(b + d * l * q + .05 * np.sin(q * 4 + k), np.interp(q[:, 0], [0, .9, 1], [.032, .012, .003]), 8); parts.append((v, f, np.r_[1., 1, 1, 0.]))
    V, F, C = join(parts); g = np.array([.36, .315, .265]) * (1 + .3 * vnoise(V * [9, 40, 40], seed)[:, None] - .25 * np.clip(-vnoise(V * [3, 60, 60], 4), 0, 1)[:, None])
    return dict(V=V, F=F, C=np.c_[g, np.full(len(V), .5)])


def ghost_crab():
    """краб-привидение: панцирь, восемь ног, клешни, глаза на стебельках; uv = (номер ноги / 16, вдоль ноги)"""
    P, UV = [], []; add = lambda v, f, c, leg=0., t=0.: (P.append((v, f, np.r_[c, 1.] if np.ndim(c) == 1 else np.c_[c, np.ones(len(c))])), UV.append(np.stack(np.broadcast_arrays(np.full(len(v), leg), t), 1)))
    V, F = ico(3); s = np.sign(V) * np.abs(V) ** .72; v = s * [2.15, 1.65, .92]; v[:, 1] *= 1 - .16 * (v[:, 1] < 0) * np.abs(v[:, 0]) / 2.15; v[:, 2] += .12 * vnoise(V * 5, 1); v[:, 2] = np.where(v[:, 2] < 0, v[:, 2] * .7, v[:, 2])
    c = np.array([.62, .50, .34]) * (1 + .16 * vnoise(V * 6, 2) - .22 * np.clip(vnoise(V * 11, 4), 0, 1))[:, None]; add(v + [0, 0, 1.75], np.c_[F, F[:, 2]], c)
    for sd in (-1, 1):
        for k in range(4):
            a = [.62, .22, -.22, -.68][k]; h = np.array([sd * 1.75, .95 - k * .62, 1.6]); o = np.array([sd * math.cos(a), math.sin(a), 0]); p = np.array([h, h + o * 1.35 + [0, 0, 1.05], h + o * 2.9 + [0, 0, .25], h + o * 3.75 + [0, 0, -1.62]]); t = np.linspace(0, 1, 13); q = np.stack([np.interp(t, [0, .32, .68, 1], p[:, j]) for j in range(3)], 1); v, f, _ = tube(q, np.interp(t, [0, .1, .3, .36, .64, .70, 1], [.17, .27, .22, .20, .17, .13, .02]), 7); add(v, f, np.array([.70, .54, .36]), (1 + k + (4 if sd > 0 else 0)) / 16, np.repeat(t, 7))
        big = 1.25 if sd > 0 else .85; h = np.array([sd * 1.5, 1.35, 1.35]); q = np.array([h, h + [sd * .9, .75, .15], h + [sd * .55, 1.7, -.15]]); t = np.linspace(0, 1, 8); c3 = np.stack([np.interp(t, [0, .5, 1], q[:, j]) for j in range(3)], 1); v, f, _ = tube(c3, np.interp(t, [0, .3, .5, .7, 1], [.2, .30, .24, .30, .2]) * big, 8); add(v, f, np.array([.72, .56, .38]), 9.5 / 16 if sd > 0 else 10.5 / 16, 0.)
        V2, F2 = ico(2); v = V2 * np.array([.38, .72, .52]) * big + q[2] + [-sd * .15, .55 * big, 0]; add(v, np.c_[F2, F2[:, 2]], np.array([.80, .68, .52]))
        for u in (0, 1):
            t = np.linspace(0, 1, 8); e = q[2] + [-sd * (.15 + .16 * u), 1.0 * big, -.12 + .3 * u] + np.stack([-sd * .35 * np.sin(t * 2.4), t * .95, .05 * np.sin(t * 3)], 1) * big; v, f, _ = tube(e, np.interp(t, [0, .7, 1], [.23, .13, .02]) * big, 7); add(v, f, np.array([.86, .78, .66]))
        e = np.array([[sd * .62, 1.45, 2.05], [sd * .72, 1.62, 2.55], [sd * .75, 1.66, 2.95]]); v, f, _ = tube(e, np.array([.13, .12, .14]), 7); add(v, f, np.array([.66, .52, .36])); V3, F3 = ico(1); add(V3 * [.21, .21, .36] + e[2] + [0, 0, .25], np.c_[F3, F3[:, 2]], np.array([.012, .010, .010]))
    V, F, C = join(P)
    return dict(V=V * .01 * 1.15, F=F, C=C, uv=np.concatenate(UV))


def bird():
    """крачка: uv.x = |размах|, uv.y = 1 крыло"""
    t = np.linspace(0, 1, 13); r = np.interp(t, [0, .05, .16, .22, .45, .75, 1], [.002, .008, .026, .026, .042, .028, .006]); P = np.c_[0 * t, .22 - .42 * t, .010 * np.sin(t * 3)]; v, f, _ = tube(P, r, 8); c = np.where(((t < .17) & (t > .05)).repeat(8)[:, None] & (v[:, 2:3] > .006), .02, np.where((t <= .05).repeat(8)[:, None], [[.55, .10, .02]], .86)) * np.ones((1, 3)); parts = [(v, f, np.c_[c, np.ones(len(v))])]; uv = [np.zeros((len(v), 2))]
    for sd in (-1, 1):
        s = np.linspace(0, 1, 8); x = sd * (.03 + .40 * s); lead = .06 + .05 * np.sin(s * 3.14) - .10 * s ** 2; ch = np.interp(s, [0, .4, .8, 1], [.115, .10, .055, .004]); a = np.stack([x, lead, .01 + 0 * x], 1); b = np.stack([x, lead - ch, .004 + 0 * x], 1); m = (a + b) / 2 + [0, 0, .010]; V = np.stack([a, m, b], 1).reshape(-1, 3); k = np.arange(7) * 3; F = np.concatenate([np.stack([k, k + 1, k + 4, k + 3], 1), np.stack([k + 1, k + 2, k + 5, k + 4], 1)]); g = np.repeat(np.interp(s, [0, .8, .9, 1], [.84, .80, .30, .12]), 3)[:, None] * [1, 1, 1.02]; parts.append((V, F, np.c_[g, np.ones(len(V))])); uv.append(np.c_[np.repeat(s, 3), np.ones(len(V))])
    for sd in (-1, 1):
        V = np.array([[0, -.17, 0], [sd * .025, -.19, 0], [sd * .06, -.33, 0], [sd * .012, -.21, 0]]); parts.append((V, np.array([[0, 1, 2, 3]]), np.r_[.85, .85, .86, 1])); uv.append(np.zeros((4, 2)))
    V, F, C = join(parts)
    return dict(V=V, F=F, C=C, uv=np.concatenate(uv))


HERO = dict(seed=11, H=8.6, lean=.42, az=math.atan2(-2.7, -2.9), at=(3.05, 2.75))
KIND = [dict(seed=31, H=9.5, lean=.22, az=0), dict(seed=37, H=7.4, lean=.34, az=0), dict(seed=41, H=11., lean=.12, az=0), dict(seed=23, H=6.3, lean=.52, az=0)]

if __name__ == '__main__':
    M = fronds(); t, top = stem(**{k: HERO[k] for k in ('seed', 'H', 'lean', 'az')}, rows=260, sd=18); M['trunk'] = t
    hang = np.array([-HERO['at'][0], -HERO['at'][1], top[2] - .10]); M['crown'] = crown(top, hang); info = dict(hero=dict(at=HERO['at'], top=top.tolist(), hang=hang.tolist()), top=[])
    for i, k in enumerate(KIND):
        M[f't{i}'], q = stem(**k, rows=26, sd=7); info['top'].append(q.tolist())
    M['bush0'], M['bush1'] = bush(1, 120, 8), bush(2, 100, 8); M['bushc'] = bush(1, 46, 4, 1.45, True); M['rock0'], M['rock1'], M['rock2'] = rock(3, 4, [.55, .42, .36]), rock(8, 3, [.32, .36, .22]), rock(12, 3, [.8, .5, .30]); M['drift0'], M['drift1'] = drift(1, 2.6), drift(2, 1.7); M['crabg'] = ghost_crab(); M['bird'] = bird()
    glb('veg.glb', M); json.dump(info, open(os.path.join(OUT, 'veg.json'), 'w')); print(json.dumps(info))
