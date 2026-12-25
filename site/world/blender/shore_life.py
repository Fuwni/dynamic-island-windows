"""рак-отшельник, ракушки, коралл, сухая ветка. Единица длины — сантиметр."""
import sys
from lib import *
from sand import export


def spiral(whorls, top, grow, mouth, nu=26, nv=190, knob=0., seed=0, drop=1.35, open_=1.):
    """витая раковина: трубка растущего радиуса вокруг оси Z, устье внизу"""
    t = np.linspace(0, 1, nv); a = t * whorls * 2 * np.pi; r = top * np.exp(grow * t); R = r * 1.02; z = -np.cumsum(np.r_[0, np.diff(a)] * r) * drop / 6.283 * 1.25
    P = np.c_[np.cos(a) * R, np.sin(a) * R, z]; er = np.c_[np.cos(a), np.sin(a), 0 * a]; ez = np.array([0, 0, 1.]); th = np.linspace(0, 2 * np.pi, nu, endpoint=False)
    ribs = 1 + .035 * np.sin(a * 9)[:, None] + knob * np.exp(-((np.cos(a * 4.5) - 1) / .22) ** 2)[:, None] * np.exp(-((np.cos(th - .9) - 1) / .25) ** 2)[None] + .018 * np.sin(th * 11)[None]
    flare = 1 + (mouth - 1) * np.clip((t - .93) / .07, 0, 1)[:, None] ** 1.5; rr = r[:, None] * ribs * flare
    V = P[:, None] + rr[..., None] * (np.cos(th)[None, :, None] * er[:, None] * 1.0 + np.sin(th)[None, :, None] * ez * 1.12)
    i, j = np.meshgrid(np.arange(nv - 1), np.arange(nu), indexing='ij'); k = (j + 1) % nu; F = np.stack([i * nu + j, i * nu + k, (i + 1) * nu + k, (i + 1) * nu + j], -1).reshape(-1, 4)
    # толщина и внутренность устья
    m = 9; t0 = nv - 1; inner = []; base_ = V[t0]; c = P[t0]
    for q in range(1, m + 1):
        s = nv - 1 - int(q * 3.2); f = [.93, .86, .80, .76, .72, .68, .62, .5, .3][q - 1]; inner.append(P[s] + (V[s] - P[s]) * f)
    I = np.stack(inner); V2 = np.concatenate([base_[None], I]); i, j = np.meshgrid(np.arange(m), np.arange(nu), indexing='ij'); k = (j + 1) % nu; F2 = np.stack([i * nu + j, (i + 1) * nu + j, (i + 1) * nu + k, i * nu + k], -1).reshape(-1, 4)
    n1 = vnoise(np.stack([a * 1.3, a * .11, 0 * a], -1), seed)[:, None]; n2 = vnoise(np.concatenate([np.broadcast_to(np.stack([np.cos(th) * 1.6, np.sin(th) * 1.6], -1)[None], (nv, nu, 2)), np.broadcast_to(a[:, None, None] * 1.1, (nv, nu, 1))], -1), seed + 5)
    return V, F[:, ::-1], V2, F2[:, ::-1], th, a, n1, n2


def turbo(seed=1):
    V, F, V2, F2, th, a, n1, n2 = spiral(5.2, .07, 2.62, 1.10, 40, 300, .10, seed, 1.12)
    base = np.array([.64, .53, .40]); dark = np.array([.24, .115, .055]); white = np.array([.82, .76, .66]); band = np.clip((np.sin(th * 3 + .6)[None] * .8 + n2 * 1.3 + n1 * .7 - .15) * 2.6, 0, 1)[..., None]; w = np.clip(n2 * 2 - .5, 0, 1)[..., None]
    c = base * (1 - band) + dark * band; c = c * (1 - w * .7) + white * w * .7; c = c * (1 - .28 * np.clip(np.sin(a * 9), -1, 0)[:, None, None] ** 2); grime = np.clip(-np.sin(th)[None, :, None] * 1.2, 0, 1); c = c * (1 - .18 * grime)
    ci = np.broadcast_to(np.array([.80, .66, .52]), V2.shape) * np.linspace(1, .30, len(V2))[:, None, None]
    return join([(V.reshape(-1, 3), F, (0, 0, 0)), (V2.reshape(-1, 3), F2, (0, 0, 0))])[:2] + (np.concatenate([c.reshape(-1, 3), ci.reshape(-1, 3)]),), V


def limb(pts, rad, col, tip, sides=10, n=26, seed=0, spikes=.05):
    """членистая нога: суставы сужены, цвет к кончику светлее"""
    P = np.asarray(pts, float); seg = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; s = np.linspace(0, seg[-1], n * (len(P) - 1)); Q = np.stack([np.interp(s, seg, P[:, k]) for k in range(3)], 1)
    for _ in range(3):
        Q[1:-1] = .25 * Q[:-2] + .5 * Q[1:-1] + .25 * Q[2:]
    R = np.interp(s, seg, rad); J = sum(np.exp(-((s - q) / (.035 * seg[-1])) ** 2) for q in seg[1:-1]); R = R * (1 - .26 * J)
    th = np.arange(sides) / sides * 6.283; RR = R[:, None] * (1 + spikes * vnoise(np.stack(np.broadcast_arrays(np.cos(th)[None] * 3, np.sin(th)[None] * 3, s[:, None] * 16), -1), seed) + .02); v, f, _ = tube(Q, RR, sides)
    k = np.repeat(s / seg[-1], sides)[:, None]; b = np.repeat(J, sides)[:, None]; mott = np.clip(vnoise(v * 7, seed + 3) * 1.4, 0, 1)[:, None]; c = np.asarray(col) * (1 - k) + np.asarray(tip) * k; c = c * (1 - .35 * mott) + np.array([.60, .38, .22]) * .35 * mott; c = c * (1 - .35 * np.clip(b, 0, 1)) + np.array([.62, .30, .15]) * .35 * np.clip(b, 0, 1)
    return v, f, c


def claw(o, d, up, size, col, tip, seed):
    """клешня: толстая ладонь и два пальца"""
    d, up = unit(np.asarray(d, float)), np.asarray(up, float); up = unit(up - d * np.dot(up, d)); s = np.cross(d, up); u, v = np.meshgrid(np.linspace(0, np.pi, 15), np.arange(18) / 18 * 6.283, indexing='ij'); parts = []
    q = np.stack([-np.cos(u) * .62, np.sin(u) * np.cos(v) * .46, np.sin(u) * np.sin(v) * .36], -1); q *= (1 + .10 * vnoise(q * 6, seed)[..., None]); V = np.asarray(o) + size * (q[..., :1] * d + q[..., 1:2] * up + q[..., 2:] * s) + d * size * .5
    i, j = np.meshgrid(np.arange(14), np.arange(18), indexing='ij'); k = (j + 1) % 18; F = np.stack([i * 18 + j, i * 18 + k, (i + 1) * 18 + k, (i + 1) * 18 + j], -1).reshape(-1, 4); m = np.clip(vnoise(V.reshape(-1, 3) * 9, seed)[:, None] + .3, 0, 1); parts.append((V.reshape(-1, 3), F, np.asarray(col) * (1 - .45 * m) + np.array([.62, .36, .22]) * .45 * m))
    p = lambda x, y: np.asarray(o) + d * size * x + up * size * y
    parts.append(limb([p(.78, .20), p(1.12, .30), p(1.42, .16), p(1.56, .02)], np.array([.25, .20, .11, .02]) * size, col, tip, 10, 8, seed + 1, .10)); parts.append(limb([p(.80, -.18), p(1.15, -.22), p(1.42, -.12), p(1.54, -.02)], np.array([.24, .18, .10, .02]) * size, col, tip, 10, 8, seed + 2, .10))
    return parts


def crab():
    (V, F, C), S = turbo(); V = np.asarray(V, float); lip = S[-1].mean(0); T = unit(lip - S[-7].mean(0)); up = np.array([0, 0, 1.]); up = unit(up - T * np.dot(up, T)); src = np.stack([T, np.cross(up, T), up], 1)
    ap = unit(np.array([-.42, .52, .74])); t = np.array([1., 0, -.12]); t = unit(t - ap * np.dot(t, ap)); dst = np.stack([t, np.cross(ap, t), ap], 1); V = (V - lip) @ (src @ dst.T); V *= 2.3 / np.ptp(V[:, 0]); V += [-.34, 0, .10]; shell_low = V[:, 2].min(); g = shell_low + .03
    red, pale, tipc = np.array([.30, .085, .035]), np.array([.52, .235, .115]), np.array([.66, .46, .31]); parts = []
    for side_, z in ((1, 0), (-1, 0)):
        for i, (rx, ry) in enumerate([(1.30, .90), (.88, 1.28)]):
            o = np.array([-.06 - .1 * i, side_ * (.17 + .05 * i), .02]); k = o + np.array([rx * .42, side_ * ry * .52, .42 - .08 * i]); f = o + np.array([rx * .86, side_ * ry * .92, .02]); e = np.array([o[0] + rx * 1.12, o[1] + side_ * ry * 1.10, g + .01]); parts.append(limb([o, k, f, e], [.13, .125, .085, .015], red, tipc, 10, 12, i * 7 + (side_ > 0) * 3, .10))
    parts.append(limb([[-.1, -.12, -.05], [.30, -.34, .08], [.52, -.40, -.05]], [.15, .17, .14], red, pale, 10, 8, 41, .1)); parts += claw([.46, -.38, -.08], [1, .28, -.22], [.1, .25, 1], .56, red * 1.1, tipc, 51)
    parts.append(limb([[-.1, .12, -.05], [.26, .30, .05], [.44, .32, -.06]], [.12, .13, .10], red, pale, 10, 8, 43, .1)); parts += claw([.40, .30, -.10], [1, -.25, -.2], [0, -.2, 1], .36, red * 1.1, tipc, 57)
    u, v = np.meshgrid(np.linspace(0, np.pi, 13), np.arange(16) / 16 * 6.283, indexing='ij'); q = np.stack([-np.cos(u) * .42, np.sin(u) * np.cos(v) * .26, np.sin(u) * np.sin(v) * .20], -1); i, j = np.meshgrid(np.arange(12), np.arange(16), indexing='ij'); k = (j + 1) % 16; BF = np.stack([i * 16 + j, i * 16 + k, (i + 1) * 16 + k, (i + 1) * 16 + j], -1).reshape(-1, 4); parts.append((q.reshape(-1, 3) + [.02, 0, .12], BF, pale))
    for s in (1, -1):
        parts.append(limb([[.30, s * .07, .20], [.46, s * .11, .42], [.52, s * .13, .56]], [.040, .034, .040], pale, tipc, 8, 7, 60 + s, .03)); e = q.reshape(-1, 3) * [.15, .22, .32]; parts.append((e + [.535, s * .135, .60], BF, (.008, .007, .006)))
        w = np.linspace(0, 1, 16); parts.append(limb(np.c_[.36 + 1.25 * w, s * (.10 + .62 * w ** 1.4), .16 + .62 * np.sin(w * 2.5) * (1 - .3 * w)], np.linspace(.026, .006, 16), red, pale, 6, 2, 0, .0)); parts.append(limb([[.34, s * .04, .22], [.56, s * .05, .50], [.74, s * .07, .52], [.84, s * .08, .46]], [.018, .016, .012, .006], pale, tipc, 6, 5, 0, .0))
    v, f, c = join(parts); lift = -shell_low
    return (V + [0, 0, lift], F, C), (v + [0, 0, lift], f, c)


def cockle(seed, size, col):
    """створка сердцевидки: веер рёбер"""
    n, m = 14, 60; r = np.linspace(.03, 1, n); a = np.linspace(-1.32, 1.32, m); R, A_ = np.meshgrid(r, a, indexing='ij'); rib = np.abs(np.sin(A_ * 9.5)); out = R * (1 - .10 * np.abs(A_) ** 2.2) * (1 + .03 * rib * R); x, y = out * np.sin(A_) * .98, out * np.cos(A_); h = .46 * np.sin(np.clip(R, 0, 1) ** .8 * 2.45) * np.cos(A_ * .95) ** .6 + .035 * rib * R
    rng = np.random.default_rng(seed); ring = .85 + .15 * np.sin(R * 26 + rng.random() * 6); c = (np.asarray(col) * ring[..., None]) * (1 - .22 * (1 - rib))[..., None]; k = (np.arange(n - 1)[:, None] * m + np.arange(m - 1)[None]).ravel(); F = np.stack([k, k + 1, k + m + 1, k + m], 1)
    P = np.stack([x, y, h], -1).reshape(-1, 3); Pi = P * [.95, .95, 1] - [0, 0, .06]; return join([(P * size, F, (0, 0, 0)), (Pi * size, F[:, ::-1], (0, 0, 0))])[:2] + (np.concatenate([c.reshape(-1, 3), np.broadcast_to([.86, .80, .72], P.shape)]),)


def cerith(seed, size, col):
    (V, F, V2, F2, th, a, n1, n2) = spiral(9, .05, 1.75, 1.10, 18, 260, .10, seed, 1.75); c = np.asarray(col) * (1 - .45 * np.clip(n2 * 2.2, 0, 1)[..., None]); v, f, _ = join([(V.reshape(-1, 3), F, (0, 0, 0)), (V2.reshape(-1, 3), F2, (0, 0, 0))]); v = v - v.mean(0); return v * size / np.ptp(v[:, 2]), f, np.concatenate([c.reshape(-1, 3), np.broadcast_to([.5, .38, .28], (V2.shape[0] * V2.shape[1], 3))])


def coral(seed, size):
    rng = np.random.default_rng(seed); parts = []
    def grow(p, d, l, r, n):
        k = 5; Q = [p]
        for _ in range(k):
            d = unit(d + rng.normal(0, .16, 3)); Q.append(Q[-1] + d * l / k)
        Q += [Q[-1] + d * r * .3, Q[-1] + d * r * .5]; rr = np.r_[np.linspace(r, r * .8, k + 1), r * .55, .004]; v, f, _ = tube(Q, rr[:, None] * (1 + .22 * rng.random((k + 3, 12))), 12); parts.append((v, f, np.array([.80, .74, .64]) * rng.uniform(.92, 1.05)))
        if n:
            for _ in range(2):
                grow(Q[-3], unit(d + rng.normal(0, .62, 3)), l * rng.uniform(.55, .85), r * .8, n - 1)
    grow(np.zeros(3), np.array([1, .2, .1]), .9, .20, 2); v, f, c = join(parts); return v * size, f, c


def ao_bake(o, dist, spp=48):
    s = bpy.context.scene; me = o.data; a = me.color_attributes.new('ao', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = a; s.cycles.samples = spp
    if not me.materials:
        me.materials.append(Mat('ao').m); m = me.materials[0]; m.node_tree.links.new(m.node_tree.nodes.new('ShaderNodeBsdfDiffuse').outputs[0], m.node_tree.nodes[0].inputs[0])
    s.world = s.world or bpy.data.worlds.new('w'); s.world.light_settings.distance = dist
    for q in s.objects:
        q.select_set(q == o)
    bpy.context.view_layer.objects.active = o; s.render.bake.use_selected_to_active = False; bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
    n = len(me.vertices); A_ = np.empty(n * 4, np.float32); a.data.foreach_get('color', A_); A_ = A_.reshape(-1, 4)[:, 0]; c = me.color_attributes['col']; q = np.empty(n * 4, np.float32); c.data.foreach_get('color', q); q = q.reshape(-1, 4); q[:, 3] = A_; c.data.foreach_set('color', q.ravel()); me.color_attributes.remove(a); me.color_attributes.active_color = c; c_i = me.color_attributes.find('col'); me.color_attributes.render_color_index = max(0, c_i); me.materials.clear()


if __name__ == '__main__':
    s = reset(32); (sv, sf, sc), (cv, cf, cc) = crab(); objs = [mesh('shell', sv, sf, col=sc), mesh('crab', cv, cf, col=cc)]
    small = [('cockle', cockle(3, .62, (.80, .60, .46))), ('cockle2', cockle(8, .40, (.86, .80, .72))), ('cerith', cerith(5, 1.5, (.62, .47, .33))), ('coral', coral(5, .62))]
    objs += [mesh(n, v, f, col=c) for n, (v, f, c) in small]
    if sys.argv[1] == 'view':
        m = Mat('m'); m.surf(m.bsdf(m.attr('col'), .42)); g = Mat('g'); g.surf(g.bsdf((.6, .5, .36), .9)); mesh('g', [[-30, -30, 0], [30, -30, 0], [30, 30, 0], [-30, 30, 0]], [[0, 1, 2, 3]], g.m)
        for o in objs:
            o.data.materials.append(m.m)
        for o, p, r in zip(objs[2:], [(2.4, -.9, .05), (3.2, .4, 0), (-1.7, -1.3, .16), (.6, -2, .12)], [(0, 0, 1), (0, 0, 2), (0, 1.5, .4), (0, 0, .5)]):
            o.location = p; o.rotation_euler = r
        w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.5, .7, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7; sun((.3, -.6, .6), 4); camera((3.4, -6.2, 2.6), (.3, -.2, .7), 50); render('crab.png', 1000, 640)
    else:
        for o in objs:
            ao_bake(o, .5)
        export(objs, 'life.glb'); print([(o.name, len(o.data.polygons)) for o in objs])
