"""две кучи песка: объёмы относятся как размеры загрузки Atoll и Atoll Lite"""
import sys
from lib import *
from sand import PAL, ODDS, grains, quat

RATIO = (60 / .8) ** (1 / 3); R1 = 4.1; R2 = R1 / RATIO; SPOT = [(-3.1, 0, R1), (5.6, -1.2, R2)]; TAN = .60; rng = np.random.default_rng(8)


def hgt(x, y, r, s):
    d = np.hypot(x, y) / r; a = np.arctan2(y, x); w = 1 + .05 * vnoise(np.stack([np.cos(a) * 1.7, np.sin(a) * 1.7, 0 * a + s], -1), s) + .025 * vnoise(np.stack([np.cos(a) * 5, np.sin(a) * 5, d * 1.5], -1), s + 4); d = d / w
    h = .035 * np.logaddexp(0, (1 - d) / .035) - .012; h = np.where(d > .93, h, h); return r * TAN * (h - .05 * np.exp(-(d / .10) ** 2) + np.clip(1.2 - d, 0, .2) * 5 * (.016 * vnoise(np.stack([x / r * 6, y / r * 6, 0 * x], -1), s + 9) + .011 * np.clip(d * 4 - .4, 0, 1) * vnoise(np.stack([np.cos(a) * 8, np.sin(a) * 8, d * 2.4 + s], -1), s + 2)))


s = reset(int(sys.argv[2]) if len(sys.argv) > 2 else 48); parts = []; base = []; G = grains(18)
for i, (cx, cy, r) in enumerate(SPOT):
    g = np.linspace(-1.12 * r, 1.12 * r, 260); X, Y = np.meshgrid(g, g); Z = hgt(X, Y, r, i); k = (np.arange(259)[:, None] * 260 + np.arange(259)[None]).ravel(); base.append((np.stack([X + cx, Y + cy, Z - .035], -1).reshape(-1, 3), np.stack([k, k + 1, k + 261, k + 260], 1), np.array([[.62, .47, .29]])))
    n = int(430000 * (r / R1) ** 2); q = np.concatenate([np.sqrt(rng.uniform(0, 1, n)) * r * 1.02, r * (1 + rng.exponential(.035 if i == 0 else .08, n // 18))]); a = rng.uniform(0, 6.283, len(q)); x, y = q * np.cos(a), q * np.sin(a); z = np.maximum(hgt(x, y, r, i), 0); t = .0135 * np.exp(rng.normal(0, .28, len(q))); t = np.where(rng.uniform(size=len(q)) < .002, t * 2.4, t)
    e = .02; N = unit(np.stack([-(hgt(x + e, y, r, i) - hgt(x - e, y, r, i)) / (2 * e), -(hgt(x, y + e, r, i) - hgt(x, y - e, r, i)) / (2 * e), 0 * x + 1], -1)); P = np.stack([x + cx, y + cy, z], -1) + N * (rng.uniform(-.018, .007, len(q)) + t * .3)[:, None]
    col = (PAL[rng.choice(7, len(q), p=ODDS)] * .45 + .55 * np.array([.68, .56, .40])) * [1.0, .90, .74] * np.exp(rng.normal(0, .12, (len(q), 1))) * np.exp(rng.normal(0, .03, (len(q), 3))); kind = rng.choice(8, len(q)); M = quat(rng, len(q), .3)
    for j in range(8):
        V, F = G[j]; w = np.where(kind == j)[0]; v = np.einsum('nij,vj->nvi', M[w], V) * t[w, None, None] + P[w, None]; f = F[None] + np.arange(len(w))[:, None, None] * len(V); parts.append((v.reshape(-1, 3), f.reshape(-1, 3), np.repeat(col[w], len(V), 0)))
m = Mat('песок'); m.surf(m.n('ShaderNodeBsdfDiffuse', {'Color': m.attr('col')})); V, F, C = join(parts); mesh('зёрна', V, F, m.m, col=C); print('граней', len(F))
for b in base:
    mesh('дно', b[0], b[1], m.m, col=np.repeat(b[2], len(b[0]), 0))
p = mesh('земля', [[-40, -40, 0], [40, -40, 0], [40, 40, 0], [-40, 40, 0]], [[0, 1, 2, 3]]); p.is_shadow_catcher = True
w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.62, .76, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .62; sun((-.62, .42, .48), 4.4, (1, .90, .74), .012)
s.render.film_transparent = True; el = math.radians(50); camera((.2, -40 * math.cos(el), 40 * math.sin(el) + .3), (.2, 0, .3), ortho=15.4); W = int(sys.argv[1]); r = s.render; r.resolution_x, r.resolution_y, r.resolution_percentage = W, int(W * .50), 100; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.filepath = os.path.join(OUT, 'piles.png'); bpy.ops.render.render(write_still=True)
from PIL import Image
im = np.asarray(Image.open(r.filepath).convert('RGBA'), float); U = W / 15.4; k = 900 / (9.7 * U)
for name, cx, cy, hw in (('pile-a', -3.3, .2, 4.85), ('pile-l', 5.4, -.95, 1.86)):
    X, Y = int(W / 2 + cx * U), int(W * .25 - cy * U); h = int(hw * U); y0, y1 = max(0, Y - int(h * .82)), min(im.shape[0], Y + int(h * .82)); q = im[y0:y1, max(0, X - h):X + h].copy(); a = q[..., 3]; a = np.clip((a - 9) / 246, 0, 1); v, u = np.meshgrid(np.linspace(-1, 1, a.shape[1]), np.linspace(-1, 1, a.shape[0])); e = np.clip((1 - np.maximum(abs(u), abs(v))) / .07, 0, 1); q[..., 3] = a * e * 255
    o = Image.fromarray(np.uint8(q)); o = o.resize((int(o.width * k), int(o.height * k)), Image.LANCZOS); p = os.path.join(HERE, '..', name + '.webp'); o.save(p, quality=74, method=6, alpha_quality=80); print(name, o.size, os.path.getsize(p) // 1024, 'КБ')
