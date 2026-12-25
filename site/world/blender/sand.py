"""песчинки: 12 форм для живой геометрии и бесшовная плитка из них же"""
import sys
from lib import *
import bmesh

#         кварц            медовый          ракушка          базальт           рыжий            коралл          серый
PAL = np.array([[.80, .71, .57], [.74, .56, .35], [.90, .86, .78], [.085, .072, .062], [.47, .25, .11], [.82, .57, .46], [.50, .46, .40]])
ODDS = np.array([.44, .22, .13, .055, .055, .04, .06])


def ico(sub):
    b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=sub, radius=1); V = np.array([v.co for v in b.verts]); F = np.array([[v.index for v in f.verts] for f in b.faces]); b.free()
    return V, F


def decimate(V, F, faces):
    o = mesh('д', V, F); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, faces / len(F)); e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); e.calc_loop_triangles()
    v = np.empty(len(e.vertices) * 3, np.float32); e.vertices.foreach_get('co', v); f = np.empty(len(e.loop_triangles) * 3, np.int32); e.loop_triangles.foreach_get('vertices', f); bpy.data.objects.remove(o)
    return v.reshape(-1, 3), f.reshape(-1, 3)


def grains(faces=90):
    rng = np.random.default_rng(4); out = []; S, SF = ico(4)
    for i in range(8):
        d = S.copy(); ax = np.array([1, rng.uniform(.72, .95), rng.uniform(.58, .82)]); cut = 9 if i < 5 else 3
        r = np.ones(len(d))
        for _ in range(cut):
            n = unit(rng.normal(size=3)); k = rng.uniform(.62, .90) if i < 5 else rng.uniform(.8, .95); q = d @ n; lim = np.where(q > 1e-3, k / np.maximum(q, 1e-3), 9); r = -np.log(np.exp(-14 * r) + np.exp(-14 * lim)) / 14
        r = r * (1 + (.07 if i < 5 else .05) * vnoise(d * 1.8, i) + .03 * vnoise(d * 5, i + 9)); out.append((d * r[:, None] * ax, SF))
    for i in range(2):
        u, v = np.meshgrid(np.linspace(-1, 1, 17), np.linspace(-1, 1, 17), indexing='ij'); a = np.arctan2(v, u); m = np.maximum(abs(u), abs(v)) / np.maximum(np.hypot(u, v), 1e-6); R = np.stack([u * m, v * m * .72], -1) * (1 + .16 * noise1(a * 1.6 + i * 7, i)[..., None]); q = np.hypot(u * m, v * m)
        top = np.dstack([R, .34 * (1 - q ** 2) + .02 * np.sin(R[..., 0] * 19)]); bot = np.dstack([R, .34 * (1 - q ** 2) - .13 * (1 - q ** 6)]); V = np.concatenate([top.reshape(-1, 3), bot.reshape(-1, 3)]); k = (np.arange(16)[:, None] * 17 + np.arange(16)[None]).ravel()
        out.append((V - [0, 0, .12], np.concatenate([np.stack([k, k + 17, k + 18], 1), np.stack([k, k + 18, k + 1], 1), np.stack([k, k + 18, k + 17], 1) + 289, np.stack([k, k + 1, k + 18], 1) + 289])))
    d = S.copy(); q = d * [1.35, .42, .42]; q *= (1 + .16 * np.sin(q[:, :1] * 9) * .4 + .10 * vnoise(d * 6, 3)[:, None]); out.append((q, SF))
    a = np.arctan2(S[:, 1], S[:, 0]); r = .42 + .62 * np.exp(-((np.abs(((a / (2 * np.pi) * 6) % 1) - .5) * 2 - 0) / .42) ** 2) * (1 - abs(S[:, 2])) ** .7; out.append((S * r[:, None] * [1, 1, .55] * (1 + .06 * vnoise(S * 6, 5))[:, None], SF))
    return [decimate(v, f, faces if i < 8 else faces * 1.5) for i, (v, f) in enumerate(out)]


def quat(rng, n, flat):
    """случайный поворот: чем больше flat, тем чаще песчинка лежит плашмя"""
    a, b, c = rng.uniform(0, 6.283, n), rng.normal(0, 1, n) * (1 - flat) * 1.3, rng.uniform(0, 6.283, n); ca, sa, cb, sb, cc, sc = np.cos(a), np.sin(a), np.cos(b), np.sin(b), np.cos(c), np.sin(c)
    return np.stack([np.stack([ca * cc - sa * cb * sc, -ca * sc - sa * cb * cc, sa * sb], -1), np.stack([sa * cc + ca * cb * sc, -sa * sc + ca * cb * cc, -ca * sb], -1), np.stack([sb * sc, sb * cc, cb], -1)], 1)


def tile(size, only=None, side=.085):
    rng = np.random.default_rng(12); G = grains(130); n = 30000; mean = .00062
    r = mean * np.exp(rng.normal(0, .34, n)); r = np.clip(r, .00022, .0019); o = np.argsort(r); r = r[o]; x, y = rng.uniform(0, side, n), rng.uniform(0, side, n)
    # высота: крупные ложатся сверху, соседи раздвигаются
    from scipy.spatial import cKDTree
    for _ in range(14):
        t = cKDTree(np.c_[x, y] % side, boxsize=side); p = t.query_pairs(.0021, output_type='ndarray'); d = np.c_[x[p[:, 0]] - x[p[:, 1]], y[p[:, 0]] - y[p[:, 1]]]; d -= side * np.round(d / side); l = np.hypot(*d.T) + 1e-9; want = (r[p[:, 0]] + r[p[:, 1]]) * .62; f = np.maximum(want - l, 0) * .25
        for a, s in ((0, 1), (1, -1)):
            np.add.at(x, p[:, a], s * f * d[:, 0] / l); np.add.at(y, p[:, a], s * f * d[:, 1] / l)
        x %= side; y %= side
    z = rng.uniform(-.0011, .0002, n) + r * .35 + .00045 * (np.sin(x / side * 6.283 * 3 + 2 * np.sin(y / side * 6.283)) + np.cos(y / side * 6.283 * 4 + x / side * 6.283))
    kind = rng.choice(12, n, p=[.13, .13, .13, .12, .11, .09, .08, .07, .05, .045, .04, .005]); col = PAL[rng.choice(7, n, p=ODDS)] * np.exp(rng.normal(0, .13, (n, 1))) * np.exp(rng.normal(0, .035, (n, 3))); M = quat(rng, n, .45); parts = []
    for k in range(12):
        V, F = G[k]
        for dx in (-side, 0, side):
            for dy in (-side, 0, side):
                X, Y = x + dx, y + dy; q = np.where((kind == k) & (X > -.003) & (X < side + .003) & (Y > -.003) & (Y < side + .003))[0]
                if not len(q):
                    continue
                v = np.einsum('nij,vj->nvi', M[q], V) * r[q, None, None] + np.stack([X[q], Y[q], z[q]], -1)[:, None]; f = F[None] + np.arange(len(q))[:, None, None] * len(V); parts.append((v.reshape(-1, 3), f.reshape(-1, 3), np.repeat(col[q], len(V), 0)))
    V, F, C = join(parts); print('плитка', len(F)); o = mesh('плитка', V, F, None, col=C); mesh('дно', [[-1, -1, -.0016], [1, -1, -.0016], [1, 1, -.0016], [-1, 1, -.0016]], [[0, 1, 2, 3]], None, col=np.full((4, 3), .3))
    s = bpy.context.scene; s.cycles.use_denoising = False; s.cycles.max_bounces = 0; camera((side / 2, side / 2, .1), (side / 2, side / 2, 0), ortho=side)
    m = Mat('карты'); e = m.n('ShaderNodeEmission'); m.surf(e)
    for q in s.objects:
        if q.type == 'MESH':
            q.data.materials.append(m.m)
    geo = m.n('ShaderNodeNewGeometry'); p = m.n('ShaderNodeSeparateXYZ', {0: geo.outputs['Position']}); ao = m.n('ShaderNodeAmbientOcclusion', {'Distance': .0028}, samples=2)
    for name, src in [('col', m.attr('col')), ('nrm', m.n('ShaderNodeVectorMath', {0: geo.outputs['Normal'], 1: (.5, .5, .5), 2: (.5, .5, .5)}, operation='MULTIPLY_ADD').outputs[0]), ('hgt', m.math('MULTIPLY_ADD', p.outputs[2], 1 / .0045, .42)), ('ao', ao.outputs['AO'])]:
        if only and name not in only:
            continue
        s.cycles.samples = 48 if name == 'ao' else 24; m.set(e.inputs[0], src); render(f'sand_{name}.exr', size, size, exr=True); print('готово', name)
    d = m.n('ShaderNodeBsdfDiffuse', {'Color': (1, 1, 1)}); m.surf(d); sun(SUN, math.pi, (1, 1, 1)); s.world = bpy.data.worlds.new('w'); s.world.use_nodes = True; s.world.node_tree.nodes['Background'].inputs[0].default_value = (0, 0, 0, 1)
    s.cycles.samples = 48; render('sand_lit.exr', size, size, exr=True); print('готово lit')


def export(objs, path):
    for o in bpy.context.scene.objects:
        o.select_set(o in objs)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, path), export_format='GLB', use_selection=True, export_yup=False, export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_normals=True, export_texcoords=True, export_apply=True)


if __name__ == '__main__':
    s = reset(24)
    if sys.argv[1] == 'tile':
        tile(int(sys.argv[2]), sys.argv[3:])
    if sys.argv[1] == 'shapes':
        o = []
        for i, (V, F) in enumerate(grains(84)):
            o.append(mesh(f'g{i:02d}', V, F))
        export(o, 'grains.glb'); print([len(q.data.polygons) for q in o])
        if len(sys.argv) > 2:
            m = Mat('m'); m.surf(m.bsdf((.7, .6, .45), .5))
            for i, q in enumerate(o):
                q.data.materials.append(m.m); q.location = (i % 6 * 2.7, -(i // 6) * 2.7, 0)
            w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = .8; sun(SUN, 4); camera((6.7, -8, 9), (6.7, -1.2, 0), 32); render('grains.png', 1000, 440)
