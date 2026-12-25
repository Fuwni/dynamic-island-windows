import math, os
import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get('ISLE_OUT', os.path.join(HERE, 'out'))
os.makedirs(OUT, exist_ok=True)


def reset(samples=64, engine='CYCLES'):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = engine
    s.cycles.device = 'CPU'
    s.cycles.samples = samples
    s.cycles.use_adaptive_sampling = True
    s.cycles.use_denoising = True
    s.cycles.max_bounces = 8
    s.cycles.transparent_max_bounces = 16
    s.render.use_persistent_data = True
    s.view_settings.view_transform = 'Standard'
    return s


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


def mesh(name, V, F, mat=None, uv=None, col=None, smooth=True, attrs=None):
    V, F = np.asarray(V, np.float32), np.asarray(F, np.int32)
    me = bpy.data.meshes.new(name)
    n = F.shape[1]
    me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel())
    me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.ravel())
    me.polygons.add(len(F))
    me.polygons.foreach_set('loop_start', np.arange(0, F.size, n, dtype=np.int32))
    if uv is not None:
        l = me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', np.asarray(uv, np.float32)[F.ravel()].ravel())
    if col is not None:
        c = np.asarray(col, np.float32)
        if c.shape[1] == 3:
            c = np.c_[c, np.ones(len(c), np.float32)]
        a = me.color_attributes.new('col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', c.ravel())
    for k, v in (attrs or {}).items():
        a = me.attributes.new(k, 'FLOAT', 'POINT'); a.data.foreach_set('value', np.asarray(v, np.float32))
    me.update(calc_edges=True); me.validate()
    me.polygons.foreach_set('use_smooth', np.full(len(me.polygons), smooth))
    if mat:
        me.materials.append(mat)
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    return o


def inst(o, loc=(0, 0, 0), rot=(0, 0, 0), scale=1):
    q = bpy.data.objects.new(o.name + '_i', o.data); q.location = loc; q.rotation_euler = rot
    q.scale = (scale,) * 3 if np.isscalar(scale) else scale
    bpy.context.scene.collection.objects.link(q)
    return q


class Mat:
    """короткая запись узлов материала"""
    def __init__(self, name):
        self.m = bpy.data.materials.new(name); self.m.use_nodes = True
        self.t = self.m.node_tree; self.t.nodes.clear()
        self.out = self.n('ShaderNodeOutputMaterial')

    def n(self, kind, inp=None, **kw):
        q = self.t.nodes.new(kind)
        for k, v in kw.items():
            setattr(q, k, v)
        for k, v in (inp or {}).items():
            self.set(q.inputs[k], v)
        return q

    def set(self, sock, v):
        if hasattr(v, 'outputs'):
            v = v.outputs[0]
        if isinstance(v, bpy.types.NodeSocket):
            self.t.links.new(v, sock)
        else:
            sock.default_value = v if np.isscalar(v) or len(v) != 3 or sock.type == 'VECTOR' else (*v, 1)

    def math(self, op, a, b=0., c=None):
        q = self.n('ShaderNodeMath', operation=op); self.set(q.inputs[0], a); self.set(q.inputs[1], b)
        if c is not None:
            self.set(q.inputs[2], c)
        return q.outputs[0]

    def noise(self, vec, scale, detail=4, rough=.55, dist=0.):
        q = self.n('ShaderNodeTexNoise', {'Scale': scale, 'Detail': detail, 'Roughness': rough, 'Distortion': dist}); self.set(q.inputs['Vector'], vec)
        return q.outputs['Fac']

    def ramp(self, f, *stops):
        q = self.n('ShaderNodeValToRGB'); e = q.color_ramp.elements
        while len(e) < len(stops):
            e.new(.5)
        for i, (p, c) in enumerate(stops):
            e[i].position = p; e[i].color = (*c, 1) if len(c) == 3 else c
        self.set(q.inputs[0], f)
        return q.outputs[0]

    def mix(self, f, a, b, blend='MIX'):
        q = self.n('ShaderNodeMix', data_type='RGBA', blend_type=blend)
        self.set(q.inputs[0], f); self.set(q.inputs[6], a); self.set(q.inputs[7], b)
        return q.outputs[2]

    def geo(self, k='Position'):
        return self.n('ShaderNodeNewGeometry').outputs[k]

    def obj(self):
        return self.n('ShaderNodeTexCoord').outputs['Object']

    def attr(self, k, o='Color'):
        return self.n('ShaderNodeAttribute', attribute_name=k).outputs[o]

    def bump(self, h, s=.3, d=.01):
        return self.n('ShaderNodeBump', {'Strength': s, 'Distance': d, 'Height': h}).outputs[0]

    def surf(self, s):
        self.set(self.out.inputs[0], s)
        return self.m

    def bsdf(self, color, rough=.6, normal=None, **inp):
        q = self.n('ShaderNodeBsdfPrincipled', {'Base Color': color, 'Roughness': rough, **inp})
        if normal is not None:
            self.set(q.inputs['Normal'], normal)
        return q


def tube(P, R, sides=8, cap=False, twist=None):
    """трубка вдоль ломаной: P (n,3), R (n,) либо (n,sides)"""
    P = np.asarray(P, float); n = len(P)
    T = unit(np.gradient(P, axis=0))
    N = np.zeros_like(P); a = np.array([0, 0, 1.]) if abs(T[0][2]) < .9 else np.array([1., 0, 0])
    N[0] = unit(np.cross(T[0], a))
    for i in range(1, n):
        N[i] = unit(N[i - 1] - T[i] * np.dot(N[i - 1], T[i]))
    B = np.cross(T, N); th = np.arange(sides) / sides * 2 * np.pi
    R = np.asarray(R, float); R = np.repeat(R[:, None], sides, 1) if R.ndim == 1 else R
    V = P[:, None] + R[..., None] * (np.cos(th)[None, :, None] * N[:, None] + np.sin(th)[None, :, None] * B[:, None])
    i, j = np.meshgrid(np.arange(n - 1), np.arange(sides), indexing='ij'); k = (j + 1) % sides
    F = np.stack([i * sides + j, i * sides + k, (i + 1) * sides + k, (i + 1) * sides + j], -1).reshape(-1, 4)
    uv = np.stack(np.broadcast_arrays(th[None] / (2 * np.pi), (np.arange(n) / (n - 1))[:, None]), -1).reshape(-1, 2)
    return V.reshape(-1, 3), F, uv


def join(parts):
    V, F, C, o = [], [], [], 0
    for v, f, c in parts:
        V.append(v); F.append(np.asarray(f) + o); C.append(np.broadcast_to(c, (len(v), np.shape(c)[-1]))); o += len(v)
    return np.concatenate(V), np.concatenate(F), np.concatenate(C)


def glb(path, meshes):
    """треугольники в GLB, координаты сайта: сантиметры, Y вверх; m = dict(V, F, C (n,4) 0…1, uv (n,2))"""
    import json, struct
    buf, views, acc, nodes, ms = b'', [], [], [], []
    def put(a, kind, ct, norm=False, target=34962, mm=False):
        nonlocal buf
        buf += b'\0' * (-len(buf) % 4); views.append(dict(buffer=0, byteOffset=len(buf), byteLength=a.nbytes, target=target)); buf += a.tobytes()
        q = dict(bufferView=len(views) - 1, componentType=ct, count=len(a) if kind != 'SCALAR' else a.size, type=kind)
        if norm: q['normalized'] = True
        if mm: q['min'], q['max'] = a.min(0).tolist(), a.max(0).tolist()
        acc.append(q); return len(acc) - 1
    for name, m in meshes.items():
        V, F = np.asarray(m['V'], np.float32), np.asarray(m['F'], np.int64)
        if F.shape[1] == 4: F = np.concatenate([F[:, :3], F[:, [0, 2, 3]]])
        n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); F = F[np.linalg.norm(n, axis=1) > 1e-12]; n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]])
        N = np.zeros_like(V)
        for k in range(3): np.add.at(N, F[:, k], n)
        N = m['N'] if 'N' in m else unit(N); t = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1).astype(np.float32)
        at = dict(POSITION=put(t(V) * 100, 'VEC3', 5126, mm=True), NORMAL=put(t(N), 'VEC3', 5126))
        if 'C' in m:
            c = np.asarray(m['C']); c = np.c_[c, np.ones(len(c))] if c.shape[1] == 3 else c.copy(); c[:, :3] = np.sqrt(np.clip(c[:, :3], 0, 1)); at['COLOR_0'] = put(np.uint8(np.clip(c, 0, 1) * 255 + .5), 'VEC4', 5121, True)
        if 'uv' in m: at['TEXCOORD_0'] = put(np.asarray(m['uv'], np.float32), 'VEC2', 5126)
        ms.append(dict(name=name, primitives=[dict(attributes=at, indices=put(F.astype(np.uint32).ravel(), 'SCALAR', 5125, target=34963))])); nodes.append(dict(name=name, mesh=len(ms) - 1)); print(name, len(V), 'вершин', len(F), 'треугольников')
    J = json.dumps(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=ms, accessors=acc, bufferViews=views, buffers=[dict(byteLength=len(buf))])).encode(); J += b' ' * (-len(J) % 4); buf += b'\0' * (-len(buf) % 4)
    with open(path if os.path.isabs(path) else os.path.join(OUT, path), 'wb') as f: f.write(struct.pack('<III', 0x46546C67, 2, 28 + len(J) + len(buf)) + struct.pack('<II', len(J), 0x4E4F534A) + J + struct.pack('<II', len(buf), 0x004E4942) + buf)


def noise1(x, seed=0):
    """гладкий одномерный шум −1…1"""
    x = np.asarray(x, float); i = np.floor(x).astype(int); f = x - i; f = f * f * (3 - 2 * f)
    h = lambda k: np.modf(np.abs(np.sin((k + seed * 57.31) * 12.9898) * 43758.5453))[0] * 2 - 1
    return h(i) * (1 - f) + h(i + 1) * f


def vnoise(p, seed=0):
    """гладкий трёхмерный шум −1…1, p (…,3)"""
    p = np.asarray(p, float); i = np.floor(p).astype(np.int64); f = p - i; f = f * f * (3 - 2 * f)
    def h(o):
        q = i + o
        return np.modf(np.abs(np.sin(q[..., 0] * 127.1 + q[..., 1] * 311.7 + q[..., 2] * 74.7 + seed * 19.19) * 43758.5453))[0]
    r = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1):
                w = (f[..., 0] if a else 1 - f[..., 0]) * (f[..., 1] if b else 1 - f[..., 1]) * (f[..., 2] if c else 1 - f[..., 2])
                r = r + w * h(np.array([a, b, c]))
    return r * 2 - 1


def fbm(p, o=4, seed=0):
    return sum(vnoise(np.asarray(p) * 2 ** k, seed + k) * .5 ** (k + 1) for k in range(o))


def camera(loc, look, lens=35, ortho=None, pano=False):
    from mathutils import Vector
    c = bpy.data.cameras.new('cam'); o = bpy.data.objects.new('cam', c); o.location = loc
    o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    c.lens = lens; c.clip_start = .001; c.clip_end = 5000
    if ortho:
        c.type = 'ORTHO'; c.ortho_scale = ortho
    if pano:
        c.type = 'PANO'
        (c if hasattr(c, 'panorama_type') else c.cycles).panorama_type = 'EQUIRECTANGULAR'
    bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o
    return o


def sun(direction, strength=4., color=(1, .9, .76), angle=.0093):
    from mathutils import Vector
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = strength; l.color = color; l.angle = angle
    o = bpy.data.objects.new('sun', l); o.rotation_euler = Vector(direction).to_track_quat('Z', 'Y').to_euler()
    bpy.context.scene.collection.objects.link(o)
    return o


def render(path, w, h, exr=False):
    s = bpy.context.scene; r = s.render; r.resolution_x, r.resolution_y, r.resolution_percentage = w, h, 100
    r.image_settings.file_format = 'OPEN_EXR' if exr else 'PNG'
    r.image_settings.color_mode = 'RGB'
    if exr:
        r.image_settings.color_depth = '16'
    r.filepath = path if os.path.isabs(path) else os.path.join(OUT, path)
    bpy.ops.render.render(write_still=True)


def load(path):
    i = bpy.data.images.load(path if os.path.isabs(path) else os.path.join(OUT, path)); w, h = i.size
    a = np.empty(w * h * i.channels, np.float32); i.pixels.foreach_get(a)
    return a.reshape(h, w, i.channels)[::-1]


SUN_AZ, SUN_EL = math.radians(-56), math.radians(33)
SUN = np.array([math.sin(SUN_AZ) * math.cos(SUN_EL), math.cos(SUN_AZ) * math.cos(SUN_EL), math.sin(SUN_EL)])
