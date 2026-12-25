from lib import *


def haze(m, s):
    """воздушная дымка для дальних островков"""
    f = m.math('SUBTRACT', 1., m.math('EXPONENT', m.math('MULTIPLY', m.n('ShaderNodeCameraData').outputs['View Distance'], -1 / 900)))
    return m.n('ShaderNodeMixShader', {0: f, 1: s, 2: m.n('ShaderNodeEmission', {0: (.62, .74, .86), 1: .62})})


def leaf_mat():
    m = Mat('лист'); c = m.attr('col'); p = m.obj()
    v = m.noise(p, 9, 3); c2 = m.mix(.55, c, m.mix(v, (.35, .42, .30), (1.5, 1.45, 1.2)), 'MULTIPLY')
    b = m.bsdf(c2, .38, **{'Specular IOR Level': .45})
    t = m.n('ShaderNodeBsdfTranslucent', {'Color': m.mix(1., c2, (2.3, 2.5, .75), 'MULTIPLY')})
    return m.surf(haze(m, m.n('ShaderNodeMixShader', {0: .42, 1: b, 2: t})))


def bark_mat():
    m = Mat('ствол'); c = m.attr('col'); p = m.obj()
    n = m.noise(p, 14, 8, .7); f = m.noise(p, 60, 4, .7)
    s = m.n('ShaderNodeMapping', {'Vector': p, 'Scale': (55, 55, 5)}); st = m.noise(s, 1., 5, .75)
    c = m.mix(.8, c, m.mix(n, (.45, .42, .40), (1.5, 1.5, 1.5)), 'MULTIPLY'); c = m.mix(.55, c, m.mix(st, (.4, .38, .36), (1.5, 1.48, 1.45)), 'MULTIPLY')
    h = m.math('ADD', m.math('MULTIPLY', st, .7), m.math('MULTIPLY', f, .4))
    return m.surf(m.bsdf(c, .9, m.bump(h, .8, .02)))


def frond(rng, L, el, az, age, curl=0., pairs=96, seg=5, wide=1., flat=False, stem=(40, 6)):
    """лист: дуга жилки и узкие листочки по обе стороны; age 0 молодой, 1 сухой"""
    n = 40; s = np.linspace(0, 1, n); droop = 1.25 + 1.1 * age + rng.uniform(-.2, .3)
    ang = el - droop * s ** 1.55 * (1.15 if el > .2 else .75); ds = L / (n - 1)
    r = np.r_[0, np.cumsum(np.cos((ang[1:] + ang[:-1]) / 2))] * ds; z = np.r_[0, np.cumsum(np.sin((ang[1:] + ang[:-1]) / 2))] * ds
    side = curl * s ** 2 * L; ca, sa = math.cos(az), math.sin(az)
    P = np.c_[r * ca - side * sa, r * sa + side * ca, z]
    T = unit(np.gradient(P, axis=0)); S = unit(np.cross(T, [0, 0, 1.])); U = np.cross(S, T)
    tw = rng.uniform(-.5, .5) * s ** 1.3 + rng.uniform(-.15, .15); S, U = S * np.cos(tw)[:, None] + U * np.sin(tw)[:, None], U * np.cos(tw)[:, None] - S * np.sin(tw)[:, None]
    green = np.array([.055, .115, .018]) * rng.uniform(.75, 1.25); yel = np.array([.23, .22, .035]); dry = np.array([.26, .165, .075])
    base = green * (1 - min(1, age * 1.6)) + yel * min(1, age * 1.6) if age < .62 else yel * (1 - (age - .62) / .38) + dry * (age - .62) / .38
    parts = []; R = np.interp(s, [0, .06, .2, 1], [.046, .030, .020, .003])
    ks = np.unique(np.linspace(0, n - 1, stem[0]).astype(int)); v, f, _ = tube(P[ks], R[ks], stem[1]); parts.append((v, f, np.r_[base * .6 + np.array([.16, .13, .04]) * (1 - age) + dry * age * .4, .5, .5, 0]))
    p0 = .17; at = np.linspace(p0, .995, pairs); w = seg + 1; t = np.linspace(0, 1, w)
    prof = np.interp((at - p0) / (1 - p0), [0, .08, .3, .6, .85, 1], [.42, .72, 1., .92, .55, .24])
    for sd in (-1, 1):
        a = np.clip(at + rng.normal(0, .0025, pairs), 0, 1)
        c = np.stack([np.interp(a, s, P[:, k]) for k in range(3)], 1); tt = np.stack([np.interp(a, s, T[:, k]) for k in range(3)], 1)
        ss_ = np.stack([np.interp(a, s, S[:, k]) for k in range(3)], 1); uu = np.stack([np.interp(a, s, U[:, k]) for k in range(3)], 1)
        ln = prof * L * .185 * rng.uniform(.88, 1.1, pairs); broken = rng.random(pairs) < .05 + .28 * age; ln[broken] *= rng.uniform(.15, .75, broken.sum())
        gone = rng.random(pairs) < .015 + .12 * age ** 2; ln[gone] = 0
        sw = np.interp(a, [p0, .5, 1], [1.12, .88, .42]) + rng.normal(0, .07, pairs); lift = np.interp(a, [p0, 1], [.42, .15]) * (1 - age) + rng.normal(0, .10, pairs) - .35 * age
        d0 = unit(tt * np.cos(sw)[:, None] + ss_ * (sd * np.sin(sw))[:, None] + uu * lift[:, None])
        sag = (.42 + .75 * age + rng.uniform(-.1, .35, pairs)) * np.minimum(1, ln / .5)
        q = c[:, None] + d0[:, None] * (ln[:, None] * t[None])[..., None]; q[..., 2] -= (ln[:, None] * sag[:, None] * t[None] ** 2.1)
        q += (tt * rng.normal(0, .035, (pairs, 1)))[:, None] * (ln[:, None] * t[None] ** 2)[..., None]
        dq = unit(np.gradient(q, axis=1)); nn = unit(uu[:, None] - dq * np.sum(uu[:, None] * dq, -1, keepdims=True)); bb = np.cross(dq, nn)
        roll = rng.normal(0, .35, pairs)[:, None, None] * t[None, :, None]; nn, bb = nn * np.cos(roll) + bb * np.sin(roll), bb * np.cos(roll) - nn * np.sin(roll)
        wd = .021 * wide * (L / 4.6) * np.interp(t, [0, .12, .45, .8, 1], [.35, .9, 1., .62, .04])[None] * rng.uniform(.8, 1.15, (pairs, 1)); wd = np.where(broken[:, None] & (t[None] > .85), wd * 1.8, wd)
        l = q + (bb * .92 + nn * .36) * wd[..., None]; rr = q + (-bb * .92 + nn * .36) * wd[..., None]
        rnd = rng.random((pairs, 1, 1)); keep = ln > 0
        if flat:
            m_ = keep.nonzero()[0]; vv = np.stack([l[:, :-1], rr[:, :-1]], 2).reshape(pairs, -1, 3); vv = np.concatenate([vv, q[:, -1:]], 1)[m_]; nv = 2 * seg + 1; cc = base * rng.uniform(.72, 1.28, (len(m_), 1, 1)); al = np.r_[np.repeat(t[:-1], 2), 1.]; ac = np.r_[np.tile([0., 1.], seg), .5]
            tri = [[2 * j, 2 * j + 1, 2 * j + 3] for j in range(seg - 1)] + [[2 * j, 2 * j + 3, 2 * j + 2] for j in range(seg - 1)] + [[2 * seg - 2, 2 * seg - 1, 2 * seg]]; ff = (np.arange(len(m_))[:, None, None] * nv + np.array(tri)[None]).reshape(-1, 3); ff = np.c_[ff, ff[:, 2]]
            parts.append((vv.reshape(-1, 3), ff, np.concatenate([np.broadcast_to(cc, (len(m_), nv, 3)), np.broadcast_to(rnd[m_], (len(m_), nv, 1)), np.broadcast_to(ac[None, :, None], (len(m_), nv, 1)), np.broadcast_to(al[None, :, None], (len(m_), nv, 1))], -1).reshape(-1, 6))); continue
        vv = np.stack([l, q, rr], 2).reshape(-1, 3); k = keep.nonzero()[0][:, None] * w * 3; i = np.arange(seg)[None] * 3; b = (k + i).ravel()
        ff = np.concatenate([np.stack([b, b + 1, b + 4, b + 3], 1), np.stack([b + 1, b + 2, b + 5, b + 4], 1)])
        k2 = rng.uniform(.72, 1.28, (pairs, 1, 1)); tip = np.clip((t[None, :, None] - .72) * 3.4, 0, 1) * rng.uniform(0, 1, (pairs, 1, 1)) * (.35 + .65 * age)
        cc = (base * k2) * (1 - tip) + dry * tip; yl = (rng.random((pairs, 1, 1)) < .06 + age * .2) * .7; cc = cc * (1 - yl) + yel * yl
        parts.append((vv, ff, np.concatenate([np.repeat(np.broadcast_to(cc, (pairs, w, 3))[:, :, None], 3, 2), np.broadcast_to(rnd[:, :, None], (pairs, w, 3, 1)), np.broadcast_to(np.array([0, .5, 1])[None, None, :, None], (pairs, w, 3, 1)), np.broadcast_to(t[None, :, None, None], (pairs, w, 3, 1))], -1).reshape(-1, 6)))
    return join(parts), P


def palm(seed, H=9., lean=.35, az=0., nf=27, L=4.6, nuts=9, leaf=None, bark=None):
    rng = np.random.default_rng(seed); n = 150; s = np.linspace(0, 1, n)
    x = lean * H * (1 - (1 - s) ** 1.7) + .12 * np.sin(s * 5 + seed) * s; y = .16 * np.sin(s * 3.1 + seed * 2) * H * .12
    P = np.c_[x * math.cos(az) - y * math.sin(az), x * math.sin(az) + y * math.cos(az), H * s - .25]
    m = np.arange(n * 6) / (n * 6 - 1); P6 = np.stack([np.interp(m, s, P[:, k]) for k in range(3)], 1)
    ring = np.cumsum(1 + .22 * noise1(m * 40, seed)); ring = ring / ring[-1] * H / .085; fr = ring % 1
    r = np.interp(m, [0, .035, .10, .5, 1], [.27, .19, .150, .125, .105]) * (1 + .045 * (1 - fr) ** 3 - .03 * np.exp(-((fr - .04) / .05) ** 2)); sd = 22
    R = r[:, None] * (1 + .03 * vnoise(np.stack(np.broadcast_arrays(np.cos(np.arange(sd) / sd * 6.283)[None] * 2, np.sin(np.arange(sd) / sd * 6.283)[None] * 2, m[:, None] * 40), -1), seed))
    v, f, uv = tube(P6, R, sd); dk = np.repeat((.62 + .38 * np.clip(fr * 3, 0, 1)) * (1 - .25 * np.exp(-((1 - fr) / .12) ** 2)), sd)[:, None]
    col = np.array([.215, .178, .142]) * dk * (1 + .22 * vnoise(v * 3, seed)[:, None]); trunk = mesh(f'ствол{seed}', v, f, bark, col=col)
    top = P6[-1]; parts = []; ga = 2.39996
    for i in range(nf):
        q = i / (nf - 1); el = 1.38 - 2.25 * q ** .92 + rng.normal(0, .07); age = max(0, (q - .74) / .26) ** 1.2 if i > nf * .74 else rng.uniform(0, .13)
        (vv, ff, cc), _ = frond(rng, L * (rng.uniform(.88, 1.08) if q > .12 else .55 + q * 3), el, i * ga + seed + rng.normal(0, .12), min(1, age), rng.normal(0, .10))
        off = np.array([math.cos(i * ga + seed), math.sin(i * ga + seed), 0]) * .07; parts.append((vv + top + off + [0, 0, .28 * (1 - q)], ff, cc))
    V, F, C = join(parts); crown = mesh(f'крона{seed}', V, F, leaf, col=C[:, :3])
    parts = []
    for i in range(26):
        a, h = rng.uniform(0, 6.283), rng.uniform(-.15, .55); w = rng.uniform(.10, .2); g = np.linspace(0, 1, 7); u = np.linspace(-1, 1, 7)
        G, Uu = np.meshgrid(g, u, indexing='ij'); rr = .12 + .10 * G ** 2 + .03 * rng.random(G.shape); aa = a + Uu * w / .13 * (1 - .5 * G)
        vv = np.stack([rr * np.cos(aa), rr * np.sin(aa), h + G * .38 - .10 + .02 * rng.random(G.shape)], -1).reshape(-1, 3) + top; k = np.arange(6)[:, None] * 7 + np.arange(6)[None]; k = k.ravel()
        parts.append((vv, np.stack([k, k + 1, k + 8, k + 7], 1), np.array([.19, .115, .055]) * rng.uniform(.6, 1.3)))
    V, F, C = join(parts); net = mesh(f'сетка{seed}', V, F, bark, col=C)
    fruit = []
    if nuts:
        g = np.linspace(0, np.pi, 13); h = np.arange(18) / 18 * 2 * np.pi
        for i in range(nuts):
            a = i * 2.1 + seed + rng.normal(0, .3); c = top + np.array([math.cos(a) * rng.uniform(.24, .36), math.sin(a) * rng.uniform(.24, .36), rng.uniform(-.42, -.08)])
            rr = (1 + .055 * np.cos(3 * h))[None] * .105; vv = np.stack([rr * np.sin(g)[:, None] * np.cos(h)[None], rr * np.sin(g)[:, None] * np.sin(h)[None], np.broadcast_to(.135 * np.cos(g)[:, None] + .02 * np.cos(g)[:, None] ** 3, (13, 18))], -1).reshape(-1, 3) + c
            ii, jj = np.meshgrid(np.arange(12), np.arange(18), indexing='ij'); kk = (jj + 1) % 18
            fruit.append((vv, np.stack([ii * 18 + jj, ii * 18 + kk, (ii + 1) * 18 + kk, (ii + 1) * 18 + jj], -1).reshape(-1, 4), [(.12, .15, .03), (.22, .16, .045), (.17, .10, .05)][i % 3]))
        V, F, C = join(fruit); fr_ = mesh(f'плоды{seed}', V, F, bark, col=C)
    else:
        fr_ = None
    return [o for o in (trunk, crown, net, fr_) if o], top


if __name__ == '__main__':
    s = reset(48); leaf, bark = leaf_mat(), bark_mat()
    for i, (H, l) in enumerate([(8.5, .42), (10.5, .12), (7, .25)]):
        o, top = palm(i + 3, H, l, .3 + i, leaf=leaf, bark=bark)
        for q in o:
            q.location.x += i * 8 - 9
        print(sum(len(q.data.polygons) for q in o))
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.35, .55, .9, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .8
    sun(SUN, 5); camera((-2, -22, 3), (0, 0, 6), 32); render('palms.png', 1100, 700)
    camera((-5, -1.5, 5.2), (-5.6, 1.2, 8.2), 28); render('crown.png', 900, 700)
