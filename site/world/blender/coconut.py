"""кокос: форма, плотный войлок волокон запекается в карты, торчащие волокна уходят отдельным файлом.
   ось +Z смотрит на хвостик, полная высота 1.0 (в сцене 13,5 см)."""
import json, sys
from lib import *

A, B = .458, .5


EYES = [(.33 + 2.0944 * i, .235, w) for i, w in enumerate((.094, .074, .078))]


def eyes(th, pol):
    """три глазка у хвостика: 1 в центре, 0 снаружи"""
    e = 0
    for a, p, w in EYES:
        d = np.sqrt((pol - p) ** 2 + (2 * np.sin((th - a) / 2) * np.sin((pol + p) / 2)) ** 2); e = np.maximum(e, 1 - np.clip(d / w, 0, 1.6))
    return e


def shape(u, v):
    """u — вокруг 0…1, v — от низа к хвостику 0…1"""
    th = u * 2 * np.pi; ph = v * np.pi; z = -np.cos(ph); r = np.sin(ph)
    ridge = .030 * np.cos(3 * th + .15) + .012 * np.clip(np.cos(3 * th + .15), 0, 1) ** 10; egg = 1 + .05 * z - .035 * z * z
    p = np.stack([np.cos(th) * r, np.sin(th) * r, z], -1); lump = .020 * vnoise(p * 1.7 + 4, 3) + .008 * vnoise(p * 4.1, 4)
    k = (A * egg * (1 + ridge * r ** .6) + lump); pol = (1 - v) * np.pi; e = eyes(th, pol); pit = -.026 * np.clip(e * 1.6, 0, 1) ** 1.5 + .008 * np.exp(-((e + .06) / .10) ** 2) * (pol < .7) + .02 * np.exp(-(pol / .13) ** 2)
    return np.stack([np.cos(th) * r * k, np.sin(th) * r * k, (B + pit) * z + .5 * lump * z], -1)


def frame(u, v):
    e = 2e-3; p = shape(u, v); t = unit(shape(u, np.clip(v + e, 0, 1)) - shape(u, np.clip(v - e, 0, 1))); n = unit(p + 1e-6); s = unit(np.cross(t, n)); n = np.cross(s, t)
    return p, t, unit(n), s


TONES = np.array([[.235, .118, .048], [.150, .068, .026], [.330, .185, .085], [.085, .038, .015], [.500, .330, .180]])


def strands(rng, n, length, lift, curl, seg, wide, w, wild=0., cap=1.):
    """волокна вдоль меридианов: лежат на поверхности и отходят от неё к концу"""
    v0 = np.arccos(1 - 2 * rng.uniform(.004, .985, n)) / np.pi; u0 = rng.random(n); clump = vnoise(np.stack([u0 * 22, v0 * 9, 0 * u0], -1), 8); u0 = u0 + clump * .010
    L = length * np.exp(rng.normal(0, .38, n)) * (.65 + .7 * np.sin(v0 * np.pi)); dirn = np.where(rng.random(n) < .5 + .35 * (v0 > .5), 1, -1); t = np.linspace(0, 1, seg + 1)
    wander = rng.normal(0, curl, (n, 1)) * t[None] ** 1.4 + .35 * curl * np.sin(t[None] * rng.uniform(3, 9, (n, 1)) + rng.uniform(0, 6.28, (n, 1))) * t[None]; sn = np.maximum(np.sin(v0 * np.pi), .16)[:, None]
    v = np.clip(v0[:, None] + dirn[:, None] * L[:, None] * t[None] / 1.52, .003, .997); u = u0[:, None] + wander * L[:, None] / (2.9 * sn)
    p, tt, nn, s = frame(u, v); h = rng.uniform(.001, lift, (n, 1)) * (.35 + np.sin(t[None] * np.pi) * .65); p = p + nn * h[..., None]
    bald = (.36 + .15 * noise1(u0 * 7, 4) + .07 * rng.normal(size=n)) * cap; keep = (np.arccos(np.clip(unit(p)[..., 2], -1, 1)).min(1) > bald) & (vnoise(np.stack([np.cos(u0 * 6.283) * 2.2, np.sin(u0 * 6.283) * 2.2, v0 * 5], -1), 31) > rng.uniform(-1.3, .35, n))
    if wild:
        q = np.abs(rng.normal(0, wild, (n, 1))) * L[:, None]; p = p + nn * (q * t[None] ** 1.9)[..., None] + s * (rng.normal(0, wild * .8, (n, 1)) * L[:, None] * t[None] ** 2.1)[..., None]
        p[..., 2] -= .16 * (L[:, None] * t[None] ** 2.2) * (np.abs(nn[..., 2]) < .8)
    c = TONES[rng.choice(5, n, p=[.34, .26, .2, .12, .08])] * rng.uniform(.7, 1.3, (n, 1)); c = c * (1 + .35 * vnoise(np.stack([u0 * 9, v0 * 5, 0 * u0], -1), 5))[:, None]
    return p[keep], (w * np.exp(rng.normal(0, .35, n)) * (1.6 if wide else 1))[keep], c[keep]


def tubes(p, w, c, name, mat, taper=.25):
    n, m, _ = p.shape; T = unit(np.gradient(p, axis=1)); a = unit(np.cross(T, unit(p + 1e-5))); b = np.cross(T, a); r = w[:, None] * np.interp(np.linspace(0, 1, m), [0, .15, .8, 1], [.6, 1, .9, taper])[None]
    V = np.stack([p + (a * math.cos(k) + b * math.sin(k)) * r[..., None] for k in (0, 2.094, 4.189)], 2).reshape(-1, 3)
    o = np.arange(n)[:, None, None] * m * 3 + np.arange(m - 1)[None, :, None] * 3; j = np.arange(3)[None, None]; k = (j + 1) % 3
    F = np.stack([o + j, o + k, o + 3 + k, o + 3 + j], -1).reshape(-1, 4)
    return mesh(name, V, F, mat, col=np.repeat(c, m * 3, 0))


def base(nu, nv, mat):
    u, v = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1)); P = shape(u, v).reshape(-1, 3); w = nu + 1
    i, j = np.meshgrid(np.arange(nv), np.arange(nu), indexing='ij'); k = (i * w + j).ravel()
    o = mesh('кокос', P, np.stack([k, k + 1, k + w + 1, k + w], 1), mat, uv=np.stack([u, v], -1).reshape(-1, 2), attrs={'eye': np.clip(eyes(u * 6.28318, (1 - v) * np.pi), 0, 1).ravel()})
    a = o.data.attributes.new('par', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', np.stack([np.cos(u * 6.28318) * 26, np.sin(u * 6.28318) * 26, v * 5], -1).astype(np.float32).ravel())
    return o


def main():
    s = reset(int(sys.argv[2]) if len(sys.argv) > 2 else 24); rng = np.random.default_rng(7); size = int(sys.argv[3]) if len(sys.argv) > 3 else 1024
    m = Mat('волокно'); c = m.attr('col'); hair = m.surf(m.bsdf(c, .62, **{'Specular IOR Level': .35})); m = Mat('скорлупа'); p = m.obj(); n = m.noise(p, 9, 6, .7); gr = m.noise(m.n('ShaderNodeMapping', {'Vector': m.attr('par', 'Vector')}), 1, 6, .7); e = m.attr('eye', 'Fac')
    c = m.mix(gr, m.ramp(n, (.3, (.060, .028, .013)), (.7, (.17, .088, .040))), (.24, .135, .065)); c = m.mix(m.ramp(e, (0, (0, 0, 0)), (.25, (1, 1, 1))), c, (.045, .022, .012)); c = m.mix(m.ramp(e, (.42, (0, 0, 0)), (.75, (1, 1, 1))), c, (.17, .115, .065))
    shell = m.surf(m.bsdf(c, .7, m.bump(m.math('ADD', gr, n), .7, .012)))
    lo = base(96, 64, None)
    if sys.argv[1] == 'mesh':
        from sand import export
        t = np.linspace(0, 1, 34); z = 1.35 - 2.35 * t ** .8; r = np.where(z > 0, np.cos(np.clip(z / 1.35, 0, 1) * np.pi / 2) ** 1.35, np.sqrt(np.clip(1 - z * z, 0, 1))); r[0] = r[-1] = 1e-3
        a = np.arange(40) / 40 * 6.28318; P = np.stack([r[:, None] * np.cos(a), r[:, None] * np.sin(a), np.broadcast_to(z[:, None], (34, 40))], -1).reshape(-1, 3); i, j = np.meshgrid(np.arange(33), np.arange(40), indexing='ij'); k = (j + 1) % 40
        drop = mesh('drop', P, np.stack([i * 40 + j, (i + 1) * 40 + j, (i + 1) * 40 + k, i * 40 + k], -1).reshape(-1, 4)); lo.name = 'nut'; export([lo, drop], 'nut.glb')
        return
    hi = base(384, 256, shell)
    tubes(*strands(rng, 76000, .20, .007, .10, 9, False, .0011), 'войлок', hair); tubes(*strands(rng, 11000, .34, .012, .10, 12, True, .0017), 'пучки', hair); tubes(*strands(rng, 1500, .44, .016, .20, 14, True, .0024), 'жилы', hair); tubes(*strands(rng, 17000, .055, .010, .8, 5, False, .0009, 0., .12), 'ворс', hair)
    if sys.argv[1] == 'view':
        lo.hide_render = True; q, w, cc = strands(rng, 1500, .20, .015, .30, 12, False, .0014, .13); tubes(q, w, cc, 'торчит', hair); q, w, cc = strands(rng, 46, .36, .03, .6, 12, True, .0021, .34); tubes(q, w, cc, 'длинные', hair)
        w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.6, .75, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7
        sun(SUN, 4); 
        for o in s.objects:
            if o.type == 'MESH':
                o.rotation_euler = (math.radians(38), math.radians(-34), 0)
        camera((0, -3.2, .3), (0, 0, 0), 60); render('nut.png', 700, 700)
        return
    b = s.render.bake; b.use_selected_to_active = True; b.cage_extrusion = .06; b.max_ray_distance = .16; b.margin = 12
    im = {}; mm = Mat('запекание'); lo.data.materials.append(mm.m); node = mm.n('ShaderNodeTexImage'); mm.surf(mm.bsdf((.5, .5, .5))); mm.t.nodes.active = node
    s.cycles.use_denoising = False
    for o in s.objects:
        o.select_set(o != lo)
    bpy.context.view_layer.objects.active = lo; lo.select_set(True); w = bpy.data.worlds.new('w'); s.world = w; w.light_settings.distance = .09
    for k, kind, spp in [('col', 'DIFFUSE', 8), ('nrm', 'NORMAL', 8), ('ao', 'AO', 12)]:
        if sys.argv[4:] and k not in sys.argv[4:]:
            continue
        i = bpy.data.images.new(k, size * 2, size, float_buffer=True, alpha=False); i.colorspace_settings.name = 'Non-Color'; node.image = i; s.cycles.samples = spp
        if kind == 'DIFFUSE':
            b.use_pass_direct = b.use_pass_indirect = False; b.use_pass_color = True
        bpy.ops.object.bake(type=kind); i.filepath_raw = os.path.join(OUT, f'nut_{k}.exr'); i.file_format = 'OPEN_EXR'; i.save(); print('запечено', k)
    # торчащие волокна: 9 точек, ширина, цвет
    q, w, cc = strands(np.random.default_rng(21), 4600, .20, .016, .30, 8, False, .0013, .13); q2, w2, c2 = strands(np.random.default_rng(22), 110, .36, .03, .6, 8, True, .0021, .34); q = np.r_[q, q2]; w = np.r_[w, w2]; cc = np.r_[cc, c2]
    o = np.random.default_rng(1).permutation(len(q)); q, w, cc = q[o], w[o], cc[o]
    a = np.round(np.clip(q, -1, 1) * 32767).astype('<i2'); np.savez(os.path.join(OUT, 'nut_hair.npz'), p=a, w=w, c=cc); print('волокон', len(q), a.nbytes)


main()
