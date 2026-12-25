"""берег вокруг кокоса: панорама неба и острова, маска теней от листьев. Кокос в начале координат, камера смотрит вдоль +Y."""
import sys
from lib import *
from palm import palm, frond, leaf_mat, bark_mat


def shore(x):
    return 9 + .30 * x + .006 * np.maximum(x, 0) ** 2 + 1.1 * noise1(np.asarray(x) * .16, 3) + .35 * noise1(np.asarray(x) * .6, 5)


def side(x, y):
    x, y = np.asarray(x, float), np.asarray(y, float); e = (np.hypot((x - 52) / 41, (y - 60) / 47) - 1) * 40 + 2.2 * noise1(np.arctan2(y - 60, x - 52) * 5, 9)
    return np.minimum((y - shore(np.clip(x, -300, 300))) * .92, e)


def ground(x, y):
    d = side(x, y); z = np.where(d > 0, -.075 * d, -.055 * d); z = np.where(d < -9, .495 + .55 * (1 - np.exp((d + 9) * .16)), z) - .5 + .008
    p = np.stack([x, y, 0 * x], -1); near = 1 - np.exp(-(np.hypot(x, y) / 2.5) ** 2)
    return z + near * (.10 * vnoise(p * .35, 1) + .035 * vnoise(p * 1.3, 2)) * np.clip(-d * .3, 0, 1), d


def terrain(mat):
    r = np.r_[0, np.geomspace(.05, 900, 230)]; a = np.arange(720) / 720 * 2 * np.pi; R, A_ = np.meshgrid(r, a, indexing='ij')
    x, y = R * np.sin(A_), R * np.cos(A_); z, d = ground(x, y); z = np.maximum(z, -6); n, m = R.shape
    i, j = np.meshgrid(np.arange(n - 1), np.arange(m), indexing='ij'); k = (j + 1) % m
    F = np.stack([i * m + j, i * m + k, (i + 1) * m + k, (i + 1) * m + j], -1).reshape(-1, 4)
    return mesh('берег', np.stack([x, y, z], -1).reshape(-1, 3), F, mat, attrs={'d': d.ravel()})


def sand_mat():
    m = Mat('песок'); p = m.geo(); d = m.attr('d', 'Fac'); big = m.noise(p, .8, 5); fine = m.noise(p, 260, 3, .8); mid = m.noise(p, 22, 5, .65)
    c = m.mix(big, (.52, .405, .27), (.64, .52, .365)); c = m.mix(.75, c, m.mix(fine, (.55, .5, .45), (1.35, 1.35, 1.35)), 'MULTIPLY')
    wet = m.math('ADD', d, m.math('MULTIPLY', m.math('SUBTRACT', m.noise(p, .5, 3), .5), 2.)); wt = m.ramp(m.math('MULTIPLY_ADD', wet, .4, .72), (0, (0, 0, 0)), (.34, (1, 1, 1)))
    c = m.mix(wt, c, (.20, .145, .092)); foam = m.math('MULTIPLY', m.ramp(m.math('MULTIPLY_ADD', wet, .5, .5), (.42, (0, 0, 0)), (.50, (1, 1, 1)), (.60, (0, 0, 0))), m.ramp(m.noise(p, 5, 6, .7), (.40, (0, 0, 0)), (.55, (1, 1, 1))))
    c = m.mix(foam, c, (.85, .87, .88)); w = m.n('ShaderNodeTexWave', {'Scale': 5.5, 'Distortion': 7, 'Detail': 3, 'Detail Scale': .6}, bands_direction='Y'); m.set(w.inputs['Vector'], p)
    h = m.math('ADD', m.math('ADD', m.math('MULTIPLY', w.outputs['Fac'], .5), m.math('MULTIPLY', mid, .5)), m.math('MULTIPLY', fine, .10))
    return m.surf(m.bsdf(c, m.math('MULTIPLY_ADD', wt, -.62, .92), m.bump(h, .7, .02)))


def sea_mat():
    m = Mat('море'); p = m.geo(); d = m.attr('d', 'Fac'); s = m.n('ShaderNodeMapping', {'Vector': p, 'Scale': (.55, 1, 1), 'Rotation': (0, 0, .3)})
    c = m.ramp(m.math('MULTIPLY', m.math('POWER', m.math('MAXIMUM', d, 0.), .5), .055), (0, (.24, .46, .42)), (.18, (.05, .36, .37)), (.42, (.014, .19, .25)), (.8, (.006, .06, .14)))
    patch = m.ramp(m.noise(p, .035, 5, .6), (.45, (1, 1, 1)), (.62, (.42, .55, .62))); c = m.mix(.8, c, patch, 'MULTIPLY')
    h = m.math('ADD', m.math('ADD', m.math('MULTIPLY', m.noise(s, .9, 3, .5), 1.0), m.math('MULTIPLY', m.noise(s, 3.6, 4, .55), .34)), m.math('MULTIPLY', m.noise(s, 14, 3, .6), .07))
    fo = m.math('MULTIPLY', m.ramp(m.math('MULTIPLY', d, .35), (0, (1, 1, 1)), (.55, (0, 0, 0))), m.ramp(m.noise(p, 3.2, 8, .72), (.44, (0, 0, 0)), (.56, (1, 1, 1)))); c = m.mix(fo, c, (.88, .9, .9))
    return m.surf(m.bsdf(c, m.math('MULTIPLY_ADD', fo, .6, .06), m.bump(h, .55, .22), **{'IOR': 1.333}))


def shrub(seed, mat):
    """куст сцеволы: розетки гладких овальных листьев"""
    rng = np.random.default_rng(seed); parts = []; n = 230; g = np.linspace(0, 1, 6)
    for i in range(n):
        u, v = rng.uniform(-1, 1), rng.uniform(0, 6.283); r = (1 - .28 * rng.random() ** 2) * (1 + .18 * math.sin(v * 3 + seed)); h = abs(u) ** .8
        c = np.array([math.cos(v) * math.sqrt(1 - h * h) * 1.15, math.sin(v) * math.sqrt(1 - h * h) * 1.15, h * .85]) * r; ax = unit(c + [0, 0, .75] + rng.normal(0, .22, 3)); a = unit(np.cross(ax, [.3, .9, .1])); b = np.cross(ax, a); green = np.array([.075, .165, .03]) * rng.uniform(.6, 1.35)
        for k in range(rng.integers(9, 14)):
            t = k * 2.4 + rng.random(); o = a * math.cos(t) + b * math.sin(t); el = .25 + .085 * k; l = rng.uniform(.11, .17); d = o * math.cos(el) + ax * math.sin(el); s = np.cross(d, ax); s = unit(s); nn = np.cross(s, d)
            w = np.array([.10, .24, .40, .5, .42, .06]) * l * .62; q = c + d * (g * l)[:, None] - ax * (.35 * l * g ** 2)[:, None]
            V = np.stack([q + s * w[:, None] + nn * (w * .22)[:, None], q, q - s * w[:, None] + nn * (w * .22)[:, None]], 1).reshape(-1, 3); j = np.arange(5) * 3
            parts.append((V, np.concatenate([np.stack([j, j + 1, j + 4, j + 3], 1), np.stack([j + 1, j + 2, j + 5, j + 4], 1)]), green * rng.uniform(.8, 1.25) if rng.random() > .05 else np.array([.3, .27, .05])))
    V, F, C = join(parts)
    return mesh(f'куст{seed}', V, F, mat, col=C)


def world(strength=.05, clear=False):
    s = bpy.context.scene; w = bpy.data.worlds.new('небо'); s.world = w; w.use_nodes = True; t = w.node_tree; bg = t.nodes['Background']
    m = Mat.__new__(Mat); m.t = t; sky = m.n('ShaderNodeTexSky'); sky.sky_type = 'MULTIPLE_SCATTERING'; sky.sun_disc = False; sky.sun_elevation = SUN_EL; sky.sun_rotation = SUN_AZ; sky.altitude = 0
    sky.air_density = 1.; sky.ozone_density = 1.2
    if hasattr(sky, 'aerosol_density'):
        sky.aerosol_density = .9
    d = m.n('ShaderNodeTexCoord').outputs['Generated']; x = m.n('ShaderNodeSeparateXYZ', {0: d}); z = m.math('ADD', m.math('MAXIMUM', x.outputs[2], 0.), .10)
    pl = m.n('ShaderNodeCombineXYZ', {0: m.math('DIVIDE', x.outputs[0], z), 1: m.math('DIVIDE', x.outputs[1], z)}); ci = m.ramp(m.noise(pl, .55, 9, .62, .6), (.50, (0, 0, 0)), (.86, (1, 1, 1)))
    cu = m.math('MULTIPLY', m.ramp(m.noise(m.n('ShaderNodeMapping', {'Vector': d, 'Scale': (3.2, 3.2, 9)}), 1.6, 10, .56), (.52, (0, 0, 0)), (.62, (1, 1, 1))), m.ramp(x.outputs[2], (.015, (0, 0, 0)), (.05, (1, 1, 1)), (.16, (1, 1, 1)), (.26, (0, 0, 0))))
    c = m.mix(m.math('MULTIPLY', ci, .30), sky.outputs[0], (13, 13.2, 13.6)); c = m.mix(m.math('MULTIPLY', cu, .62), c, (19, 17.8, 16.4))
    if clear:
        # кучевые облака над горизонтом: плотность по высоте, свет со стороны солнца
        def puff(off):
            v = m.n('ShaderNodeVectorMath', {0: d, 1: tuple(off)}, operation='ADD'); q = m.n('ShaderNodeMapping', {'Vector': v, 'Scale': (2.6, 2.6, 7.5)}); return m.math('ADD', m.noise(q, 1.15, 12, .60, .25), m.math('MULTIPLY', m.noise(q, .42, 2, .5), .55))
        el = m.n('ShaderNodeMapRange', {0: x.outputs[2], 1: .02, 2: .30, 3: .0, 4: .20}).outputs[0]; low = m.ramp(x.outputs[2], (.006, (0, 0, 0)), (.035, (1, 1, 1))); a = m.math('SUBTRACT', puff((0, 0, 0)), el); b = m.math('SUBTRACT', puff(SUN * .035), el)
        al = m.math('MULTIPLY', m.ramp(a, (.775, (0, 0, 0)), (.88, (1, 1, 1))), low); lit = m.math('MULTIPLY_ADD', m.math('SUBTRACT', a, b), 4.5, .55); c = m.mix(m.math('MULTIPLY', ci, .22), sky.outputs[0], (15, 15.2, 15.6)); c = m.mix(m.math('MULTIPLY', al, .92), c, m.ramp(lit, (.15, (9.5, 10.4, 12.2)), (.55, (17, 16.8, 16.6)), (.95, (30, 28, 25.5))))
    t.links.new(c, bg.inputs[0]); bg.inputs[1].default_value = strength


def build():
    leaf, bark = leaf_mat(), bark_mat(); rng = np.random.default_rng(5)
    down = lambda x, y: float(ground(np.array([x]), np.array([y]))[0][0])
    put = lambda os_, x, y, z=None: [setattr(o, 'location', (x, y, down(x, y) if z is None else z)) for o in os_]
    # пальма над кокосом и пальма, чья тень ложится на песок у кокоса
    g, _ = palm(11, 8.6, .42, math.atan2(-2.7, -2.9), 27, 4.7, 9, leaf, bark); put(g, 3.05, 2.75)
    g, _ = palm(23, 6.3, .52, math.atan2(4.4, -2.9), 25, 4.5, 6, leaf, bark); put(g, -7.6, -1.0)
    terrain(sand_mat())
    r = np.r_[0, np.geomspace(.5, 4500, 90)]; a = np.arange(360) / 360 * 2 * np.pi; R, A_ = np.meshgrid(r, a, indexing='ij'); x, y = R * np.sin(A_), R * np.cos(A_); n, k = R.shape
    i, j = np.meshgrid(np.arange(n - 1), np.arange(k), indexing='ij'); q = (j + 1) % k
    mesh('море', np.stack([x, y, 0 * x - .5], -1).reshape(-1, 3), np.stack([i * k + j, i * k + q, (i + 1) * k + q, (i + 1) * k + j], -1).reshape(-1, 4), sea_mat(), attrs={'d': side(x, y).ravel()})
    kinds = [palm(31, 9.5, .22, .4, 26, 4.6, 6, leaf, bark)[0], palm(37, 7.4, .34, 2.2, 28, 4.3, 5, leaf, bark)[0], palm(41, 11, .12, 4., 25, 4.8, 7, leaf, bark)[0]]
    spots = [(14, 6), (17, 2), (15, -4), (-3, -9), (-9, -12), (4, -11), (10, -8), (-15, -10), (0, -16), (8, -15), (17, 55), (19, 66), (16, 74), (22, 48), (24, 60), (21, 84), (27, 41), (30, 70), (28, 92), (33, 52), (36, 80), (34, 34), (40, 62), (39, 98), (25, 73), (46, 48), (29, 57), (18, 61), (44, 88), (50, 70), (23, 90), (38, 44)]
    for i, (x, y) in enumerate(spots):
        for o in kinds[i % 3]:
            if i < 3:
                o.location = (x, y, down(x, y)); o.rotation_euler = (0, 0, i * 1.7)
            else:
                inst(o, (x, y, down(x, y)), (0, 0, rng.uniform(0, 6.28)), rng.uniform(.78, 1.12))
    bush = [shrub(i, leaf) for i in range(3)]; c = 0
    while c < 210:
        x, y = (rng.uniform(10, 60), rng.uniform(15, 105)) if c > 70 else (rng.uniform(-26, 24), rng.uniform(-16, 12)); d = float(side(x, y))
        if math.hypot(x, y) < 6.5 or d > -3.6 or d < -14:
            continue
        s = rng.uniform(.55, 1.5) * (1 if c < 100 else 1.3); inst(bush[c % 3], (x, y, down(x, y) - .1), (0, 0, rng.uniform(0, 6.28)), (s, s, s * rng.uniform(.75, 1.1))); c += 1
    for o in bush:
        o.location = (0, -400, 0)
    # дальние островки атолла
    im = Mat('островок'); im.surf(im.bsdf((.55, .45, .31), .9))
    for ax, ds, w in [(-33, 640, 70), (-9, 900, 80), (-62, 480, 80)]:
        cx, cy = math.sin(math.radians(ax)) * ds, math.cos(math.radians(ax)) * ds; t = np.linspace(0, 6.283, 40, endpoint=False); q = np.linspace(0, 1, 8); T, Q = np.meshgrid(t, q); vx = cx + np.cos(T) * w * (1 - Q); vy = cy + np.sin(T) * w * .3 * (1 - Q); vz = -.6 + 2.2 * Q ** .5
        ii, jj = np.meshgrid(np.arange(7), np.arange(40), indexing='ij'); kk = (jj + 1) % 40; mesh('островок', np.stack([vx, vy, vz], -1).reshape(-1, 3), np.stack([ii * 40 + jj, ii * 40 + kk, (ii + 1) * 40 + kk, (ii + 1) * 40 + jj], -1).reshape(-1, 4), im.m)
        for _ in range(int(w * .5)):
            for o in kinds[rng.integers(3)][:2]:
                pass
            u, v = rng.uniform(-.85, .85), rng.uniform(-.7, .7); z = rng.uniform(.8, 1.25); rz = rng.uniform(0, 6.28); kd = kinds[rng.integers(3)]
            for o in kd[:2]:
                inst(o, (cx + u * w, cy + v * w * .2, .6), (0, 0, rz), z)
        for _ in range(int(w * .7)):
            inst(bush[rng.integers(3)], (cx + rng.uniform(-.85, .85) * w, cy + rng.uniform(-.2, .1) * w, .8), (0, 0, rng.uniform(0, 6.28)), rng.uniform(2, 4))


if __name__ == '__main__':
    k = sys.argv[1]; s = reset(int(sys.argv[2]) if len(sys.argv) > 2 else 48)
    if k == 'mask':
        leaf = leaf_mat()
        for i, (az, x, y, z, age) in enumerate([(2.2, 1.9, -1.5, 1.35, .1), (.35, -2.6, .35, 1.7, .25), (3.6, 1.5, 1.9, 2.0, .05)]):
            (V, F, C), _ = frond(np.random.default_rng(50 + i), 3.6, .42, az, age, .05); off = SUN[:2] / SUN[2] * z; mesh(f'л{i}', V + [x + off[0], y + off[1], z], F, leaf, col=C[:, :3])
        s.cycles.use_denoising = True; m = Mat('белый'); m.surf(m.n('ShaderNodeBsdfDiffuse', {'Color': (1, 1, 1)})); mesh('стол', [[-9, -9, 0], [9, -9, 0], [9, 9, 0], [-9, 9, 0]], [[0, 1, 2, 3]], m.m)
        for o in s.objects:
            if o.name != 'стол' and o.type == 'MESH':
                o.visible_camera = False
        w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0, 0, 0, 1)
        s.cycles.max_bounces = 0; sun(SUN, math.pi / SUN[2], (1, 1, 1)); camera((0, 0, 40), (0, 0, 0), ortho=3.6); render('mask.png', 1024, 1024)
    elif k == 'sky':
        w = int(sys.argv[3]); world(clear=True); s.cycles.use_denoising = False; camera((0, 0, .09), (0, 1, .09), pano=True); render('sky.exr', w, w // 2, exr=True)
    else:
        build(); world(); sun(SUN, 4.6, (1, .885, .735))
        if k == 'view':
            camera((0, -.38, .06), (0, 1, .16), 38); render('view.png', 960, 600); camera((0, -.38, .06), (-1.9, 1, .3), 20); render('viewL.png', 960, 600)
        if k == 'pano':
            w = int(sys.argv[3]); camera((0, 0, .09), (0, 1, .09), pano=True); render('pano.exr', w, w // 2, exr=True)
