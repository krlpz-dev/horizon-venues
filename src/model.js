import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import geo from './geo.json';

const INK = 0x0b1410, GREEN = 0x04da8d, CLAY = 0xe4e8df, WARM = 0xcfd6cc, SEAT = 0x3f5048;
const rad = d => d * Math.PI / 180;
const pol = (r, a, y = 0) => new T.Vector3(r * Math.cos(rad(a)), y, -r * Math.sin(rad(a)));
const ease = t => t * t * (3 - 2 * t), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;

function shape(r) {
  const p = f => { const o = []; for (let i = 0; i < f.length; i += 2) o.push(new T.Vector2(f[i], f[i + 1])); return o; };
  const s = new T.Shape(p(r[0])); for (let i = 1; i < r.length; i++) s.holes.push(new T.Path(p(r[i]))); return s;
}
const extrude = (s, h, y = 0, curve = 48) => { const g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: curve }); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); return g; };
function sector(r0, r1, a0, a1) {
  const s = new T.Shape(), n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 3)); const P = (r, a) => [r * Math.cos(rad(a)), r * Math.sin(rad(a))];
  for (let i = 0; i <= n; i++) { const q = P(r1, lerp(a0, a1, i / n)); i ? s.lineTo(...q) : s.moveTo(...q); }
  for (let i = n; i >= 0; i--) s.lineTo(...P(r0, lerp(a0, a1, i / n))); return s;
}
function disc(r0, r1) { const s = new T.Shape(); s.absarc(0, 0, r1, 0, Math.PI * 2); if (r0 > 0.1) { const q = new T.Path(); q.absarc(0, 0, r0, 0, Math.PI * 2, true); s.holes.push(q); } return s; }
const ring = (r0, r1, h, y, a0 = 0, a1 = 360) => a1 - a0 >= 360 ? extrude(disc(r0, r1), h, y, 120) : extrude(sector(r0, r1, a0, a1), h, y);
function box(w, h, d, p, ry = 0) { const g = new T.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); g.rotateY(ry); g.translate(p.x, p.y, p.z); return g; }
const cyl = (r, h, p, r2 = r, n = 16) => { const g = new T.CylinderGeometry(r, r2, h, n); g.translate(p.x, p.y + h / 2, p.z); return g; };

class Base {
  constructor() {
    this.scene = new T.Scene(); this.root = new T.Group(); this.scene.add(this.root); this.fades = []; this.routes = {}; this.uW = { value: 0.3 }; this.scene.fog = new T.Fog(INK, 240, 560);
    this.scene.add(new T.HemisphereLight(0xf3f4ef, 0x16241d, 1.5));
    const k = new T.DirectionalLight(0xfff6e6, 2.6); k.position.set(-90, 130, 70); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.radius = 4; k.shadow.bias = -0.0006; k.shadow.normalBias = 0.25;
    Object.assign(k.shadow.camera, { left: -130, right: 130, top: 130, bottom: -130, near: 10, far: 360 }); this.scene.add(k);
    const f = new T.DirectionalLight(0x9fd8c0, 0.5); f.position.set(80, 50, -90); this.scene.add(f);
  }
  mat(c, o = {}) { return new T.MeshStandardMaterial({ color: c, roughness: 0.92, metalness: 0, ...o }); }
  mesh(g, m, sh = true) { if (Array.isArray(g)) g = mergeGeometries(g.map(x => { const q = x.index ? x.toNonIndexed() : x; for (const k of Object.keys(q.attributes)) if (!['position', 'normal'].includes(k)) q.deleteAttribute(k); return q; })); const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = sh; this.root.add(o); return o; }
  lines(g, c, op, ang = 30) { const l = new T.LineSegments(new T.EdgesGeometry(g, ang), new T.LineBasicMaterial({ color: c, transparent: true, opacity: op })); this.root.add(l); return l; }
  // a fading solid: [mesh, opacity when open, vertical lift when open, open range]
  fade(m, to, lift, a, b, from = 1) { m.material.transparent = true; this.fades.push({ m, to, lift, a, b, from }); return m; }
  ctx(d, tone) { this.mesh(d.ctx.map(([h, r]) => extrude(shape(r), h, 0)), this.mat(tone)); }
  route(name, pts, marks, cams) {
    const c = new T.CatmullRomCurve3(pts.map(p => p.clone()), false, 'centripetal', 0.5), n = 420, mk = (r, o) => { const mt = new T.MeshBasicMaterial({ color: GREEN, transparent: true, fog: false, toneMapped: false, ...o }); mt.onBeforeCompile = q => { q.uniforms.uW = this.uW; q.vertexShader = 'uniform float uW;\n' + q.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normal * uW * ${r.toFixed(2)};`); }; mt.customProgramCacheKey = () => 'w' + r; const tg = new T.TubeGeometry(c, n, 0.001, 8), m = new T.Mesh(tg, mt); this.scene.add(m); m.renderOrder = 5; m.frustumCulled = false; return m; };
    const w = 1; const g = new T.Group(); this.scene.add(g);
    const base = mk(w, { opacity: 1 }), ghost = mk(w, { opacity: 0.38, depthTest: false }), glow = mk(2.6, { opacity: 0.1, depthWrite: false });
    g.add(base, ghost, glow);
    const walkers = new T.InstancedMesh(new T.BoxGeometry(3, 3, 3), new T.MeshBasicMaterial({ color: 0xf3f4ef, toneMapped: false, fog: false }), 7); g.add(walkers); walkers.frustumCulled = false;
    this.routes[name] = { g, c, tubes: [base, ghost, glow], n: base.geometry.index.count, marks: marks.map(u => ({ u, p: c.getPointAt(u) })), cams, walkers }; g.visible = false;
  }
  // p: 0..1 along the section. k: step position (0..n), t: seconds
  update(name, p, k, t) {
    for (const f of this.fades) { const e = ease(clamp((k - f.a) / (f.b - f.a))); f.m.material.opacity = lerp(f.from, f.to, e); f.m.position.y = f.lift * e; f.m.visible = f.m.material.opacity > 0.01; f.m.material.depthWrite = f.m.material.opacity > 0.9; f.m.castShadow = f.m.material.opacity > 0.6; }
    for (const [n, r] of Object.entries(this.routes)) r.g.visible = n === name;
    if (this.doors) for (const n in this.doors) this.doors[n].visible = n === name;
    const r = this.routes[name], M = r.marks, i = clamp(Math.floor(k), 0, M.length), q = clamp(k - i);
    let u = i === 0 ? M[0].u + 0.0001 : i >= M.length ? 1 : lerp(M[i - 1].u, M[i].u, ease(clamp(q / 0.8))); if (k < 0.5) u = 0; r.u = u;
    const cnt = Math.floor(r.n * u / 48) * 48; for (const m of r.tubes) m.geometry.setDrawRange(0, cnt);
    const o = new T.Object3D(); for (let j = 0; j < 7; j++) { let v = ((t * 0.035 + j / 7) % 1); v *= 1; o.position.copy(r.c.getPointAt(clamp(v))); o.scale.setScalar(this.uW.value * (v < u ? Math.min(1, (u - v) * 30, v * 40 + 0.01) : 0.0001)); o.rotation.y = t * 0.4 + j; o.updateMatrix(); r.walkers.setMatrixAt(j, o.matrix); } r.walkers.instanceMatrix.needsUpdate = true;
    const C = r.cams, ci = clamp(Math.floor(k), 0, C.length - 2), e = ease(clamp(k - ci)); const a = C[ci], b = C[ci + 1];
    return { t: new T.Vector3(...a.t).lerp(new T.Vector3(...b.t), e), az: lerp(a.az, b.az, e), el: lerp(a.el, b.el, e), d: lerp(a.d, b.d, e) };
  }
}

export class Bourse extends Base {
  constructor() {
    super(); this.w = 0.28; const d = geo.bdc, clay = this.mat(CLAY), dark = this.mat(SEAT), stone = () => this.mat(0xeeece2), L = -9;
    // City, with the ground opened around the building so that the lower level can be seen
    this.fade(this.mesh(d.ctx.map(([h, r]) => extrude(shape(r), h, 0)), this.mat(0x33453c)), 0.05, 0, 0.45, 1.1);
    this.fade(this.mesh(ring(33, 180, 0.4, -0.4), this.mat(0x1b2923)), 0.25, 0, 1.9, 2.8);
    this.fade(this.mesh(ring(0.01, 33, 0.4, -0.4), this.mat(0x9aa69e)), 0, 0, 1.9, 2.7);
    // Building above ground
    const bays = 25, A = i => 270 + i * 360 / bays, sh = [ring(20.2, 32.4, 18.6, 0), ring(20, 33.2, 0.8, 18.6), ring(32.2, 33, 0.5, 9.2), ring(20.2, 21, 3.4, 19.4)];
    for (let i = 0; i < bays * 2; i++) sh.push(box(0.9, 18.6, 0.8, pol(32.6, A(i / 2 + 0.25)), rad(A(i / 2 + 0.25) + 90)));
    sh.push(box(13, 19.6, 7, pol(31.4, 270))); const col = []; for (const x of [-5.4, -3.2, 3.2, 5.4]) col.push(cyl(0.75, 16.6, new T.Vector3(x, 0, 35.6), 0.85)); sh.push(...col, box(13.4, 2.4, 2.6, new T.Vector3(0, 16.6, 35.4)));
    const ped = new T.Shape([[-6.9, 0], [6.9, 0], [0, 3]].map(q => new T.Vector2(...q))); const pg = new T.ExtrudeGeometry(ped, { depth: 2.6, bevelEnabled: false }); pg.translate(0, 19, 34.1); sh.push(pg);
    const up = 0; this.fade(this.mesh(sh, stone()), 0.07, up, 1.7, 2.8);
    const win = []; for (let i = 1; i < bays; i++) { const a = A(i); if (Math.abs(a - 270) < 11 || Math.abs(a - 630) < 11) continue; win.push(box(3.3, 6.4, 0.5, pol(32.35, a, 0.3), rad(a + 90)), box(1.5, 4.2, 0.5, pol(32.35, a - 2, 11.4), rad(a + 88)), box(1.5, 4.2, 0.5, pol(32.35, a + 2, 11.4), rad(a + 92))); }
    this.fade(this.mesh(win, this.mat(0x22332b)), 0.05, up, 1.7, 2.8);
    this.fade(this.mesh([box(2.6, 6.6, 0.4, new T.Vector3(0, 0, 35)), box(1.7, 5, 0.4, new T.Vector3(-4.3, 0, 35)), box(1.7, 5, 0.4, new T.Vector3(4.3, 0, 35))], this.mat(0xe0a24a, { emissive: 0xc07820, emissiveIntensity: 0.6 })), 0.05, up, 1.7, 2.8);
    const dome = new T.SphereGeometry(20.2, 50, 14, 0, Math.PI * 2, 0, Math.PI / 2); dome.scale(1, 0.72, 1); dome.translate(0, 22.6, 0);
    this.fade(this.mesh(dome, this.mat(0xbfd3ca, { roughness: 0.35, side: T.DoubleSide })), 0, up, 1.6, 2.5, 0.5);
    const dl = new T.LineSegments(new T.WireframeGeometry(new T.SphereGeometry(20.3, 25, 9, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.72, 1).translate(0, 22.6, 0)), new T.LineBasicMaterial({ color: 0xf3f4ef })); this.root.add(dl); this.fade(dl, 0.05, up, 1.6, 2.5, 0.55);
    this.fade(this.mesh(ring(14.2, 14.7, 9, 0), this.mat(0xb9beb8)), 0.05, up, 1.7, 2.8);
    // Doors on rue de Viarmes
    this.doors = {}; const door = (n, a, lit) => this.doors[n] = this.fade(this.mesh(box(3.6, 6.8, 0.7, pol(32.7, a, 0.1), rad(a + 90)), this.mat(lit ? 0xffc65c : 0x2d5247, lit ? { emissive: 0xffab30, emissiveIntensity: 0.9 } : {}), false), 0.3, 0, 2, 2.8); door('evening', A(-3), 1); door('morning', A(-4), 0);
    // Lower level, from the venue plan. Plan pixels to metres, centre of the drum at the origin.
    const P = (x, y, h = L) => new T.Vector3((x - 888) * 0.0603, h, (y - 565) * 0.0603), H = 3.4;
    this.mesh(ring(0.01, 31.6, 0.5, L - 0.5), this.mat(0x26352d)); this.mesh(ring(0.01, 19.6, 0.16, L), this.mat(0xd5d8d1));
    this.mesh([ring(19.6, 20.2, H, L, -56, 160), ring(19.6, 20.2, H, L, 168, 223), ring(19.6, 20.2, H, L, 234, 262), ring(19.6, 20.2, H, L, 278, 304), ring(31.2, 31.7, 1.2, L)], this.mat(0xb7beb7));
    // Curved concrete wall between stage and foyer
    const wall = []; const wc = -21.5, wr = 24.3; const ws = new T.Shape(); const N = 40, wa = i => rad(lerp(238, 302, i / N)); const gaps = [[0, 6], [34, 40]];
    const seg = (i0, i1) => { const s = new T.Shape(); for (let i = i0; i <= i1; i++) { const x = wr * Math.cos(wa(i)), y = -wc * 0 + wr * Math.sin(wa(i)) - wc; i === i0 ? s.moveTo(x, y) : s.lineTo(x, y); } for (let i = i1; i >= i0; i--) s.lineTo((wr + 0.5) * Math.cos(wa(i)), (wr + 0.5) * Math.sin(wa(i)) - wc); return extrude(s, H, L); }; wall.push(seg(5, 36)); this.mesh(wall, this.mat(0xc9cec8));
    // Hemicycle, 284 seats
    const c0 = P(888, 548), seats = [], tiers = []; let left = 284; const rows = 11; for (let r = 0; r < rows; r++) { const R = 6.2 + r * 1.02, y = L + 0.15 + r * 0.3; const s = sector(R - 0.5, R + 0.52, 12, 168); const g = extrude(s, 0.3 + r * 0.3, 0); g.translate(c0.x, L, c0.z); tiers.push(g); const n = Math.min(left, Math.round(18 + r * 1.8)); left -= n; for (let i = 0; i < n; i++) { let a = lerp(17, 163, (i + 0.5) / n); if (Math.abs(a - 62) < 2.4 || Math.abs(a - 118) < 2.4) a += a < 62 || (a > 90 && a < 118) ? -2.2 : 2.2; seats.push([c0.x + R * Math.cos(rad(a)), y + 0.16, c0.z - R * Math.sin(rad(a)), rad(a + 90)]); } }
    this.mesh(tiers, this.mat(0xa9b2aa)); this.seats(seats, SEAT);
    const st = extrude(sector(0.01, 4.7, 0, 180), 0.45, 0); st.translate(c0.x, L + 0.1, c0.z); this.mesh([st, box(9.4, 0.45, 1.6, new T.Vector3(c0.x, L + 0.1, c0.z + 0.8))], this.mat(0xf3f4ef));
    this.mesh(box(6, 2.4, 0.12, new T.Vector3(0, L + 1, c0.z + 1.5)), this.mat(0x022a1c, { emissive: 0x04da8d, emissiveIntensity: 0.14 }));
    // Foyer: columns, tables, the Line
    const cols = []; for (const a of [205, 228, 250, 290, 312, 335]) cols.push(cyl(0.24, H, pol(14.6, a, L)), cyl(0.5, 0.9, pol(14.6, a, L), 0.75, 4)); this.mesh(cols, this.mat(0x1c2722));
    const tab = []; for (const [r, a] of [[11, 238], [16.8, 244], [12, 262], [16.6, 268], [12, 280], [16.8, 292], [11, 302]]) tab.push(cyl(0.45, 0.06, pol(r, a, L + 1.1)), cyl(0.05, 1.1, pol(r, a, L)), cyl(0.3, 0.05, pol(r, a, L + 0.1))); this.mesh(tab, this.mat(0x10201a));
    const line = []; for (let i = -2; i <= 2; i++) line.push(box(1.5, 1.5, 0.16, pol(19.45, 251 + i * 5, L + 0.9), rad(251 + i * 5 + 90))); this.mesh(line, new T.MeshBasicMaterial({ color: GREEN, toneMapped: false }), false);
    // Side staircase and grand staircase
    const stairs = []; const sa = A(-3), n1 = 9; const flight = (p, q, n) => { for (let i = 0; i < n; i++) { const t = i / (n - 1), v = p.clone().lerp(q, t); stairs.push(box(1.8, 0.28, 0.42, v, Math.atan2(q.x - p.x, q.z - p.z))); } };
    const s0 = pol(30.6, sa, 0), s1 = pol(26.2, sa - 7, 0), F = [[s0, 0], [pol(27.2, sa + 1), -2.2], [pol(23, sa + 1), -2.2], [pol(23, sa - 7), -5], [pol(26.6, sa - 8), -5], [pol(27, sa), -7], [pol(24, sa + 2), L]]; for (let i = 0; i < F.length - 1; i++) flight(F[i][0].clone().setY(F[i][1]), F[i + 1][0].clone().setY(F[i + 1][1]), 11);
    for (let i = 0; i < 26; i++) stairs.push(box(6.6, 0.3, 0.5, new T.Vector3(0, lerp(L, -0.6, i / 25), 20.4 + i * 0.44))); this.mesh(stairs, clay);
    const dn = F.map(([v, y]) => v.clone().setY(y + 0.7)), y = L + 0.75, foy = [pol(20.4, sa - 5, y), pol(16.6, 226, y)], seat = [new T.Vector3(-13, y, 5.4), new T.Vector3(-11.2, y, 0.5), new T.Vector3(-5.5, y + 0.2, -3.4)], lunch = [new T.Vector3(-11.2, y, 1.5), new T.Vector3(-13.2, y, 6.6), pol(15.4, 240, y), pol(15.8, 262, y), pol(16, 280, y)];
    const arc = (r, a0, a1, h, n = 7) => Array.from({ length: n }, (_, i) => pol(r, lerp(a0, a1, i / (n - 1)), h));
    this.route('evening', [pol(45, A(-5.9), 0.7), ...arc(38.5, A(-5.1), A(-3.3), 0.7, 5), pol(34.5, sa, 0.7), ...dn, ...foy, ...seat, ...lunch], [0.03, 0.205, 0.5, 0.69, 1], [
      { t: [0, 8, 4], az: -4, el: 40, d: 168 }, { t: [-12, 5, 4], az: -82, el: 26, d: 118 }, { t: [-20, 2, 13], az: -60, el: 24, d: 76 }, { t: [-16, -5, 13], az: -38, el: 44, d: 66 }, { t: [0, -8, -2], az: -16, el: 54, d: 66 }, { t: [0, -8, 5], az: 8, el: 48, d: 64 }]);
    const sb = A(-4), dn2 = [pol(30, sb, 0.7), pol(28, sb + 4, 0.2), pol(28.6, sa + 0.5, -0.2), ...dn.slice(1)];
    this.route('morning', [new T.Vector3(0, 0.7, 50), new T.Vector3(0, 0.7, 42), ...arc(38.5, 262, sb + 3, 0.7, 6), pol(34.5, sb, 0.7), ...dn2, ...foy, ...seat, ...lunch], [0.05, 0.38, 0.65, 0.78, 1], [
      { t: [0, 8, 4], az: -2, el: 40, d: 168 }, { t: [0, 8, 14], az: -2, el: 24, d: 122 }, { t: [-18, 3, 15], az: -50, el: 26, d: 84 }, { t: [-13, -5, 10], az: -34, el: 46, d: 66 }, { t: [0, -8, -2], az: -16, el: 54, d: 66 }, { t: [0, -8, 5], az: 8, el: 48, d: 64 }]);
  }
}
Base.prototype.seats = function (list, c, s = 0.52) {
  const g = mergeGeometries([new T.BoxGeometry(s, 0.4, s), new T.BoxGeometry(s, 0.55, 0.12).translate(0, 0.35, 0.24)]); const m = new T.InstancedMesh(g, this.mat(c), list.length), o = new T.Object3D();
  list.forEach(([x, y, z, r], i) => { o.position.set(x, y + 0.2, z); o.rotation.y = r; o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = true; this.root.add(m); return m;
};

export class Radio extends Base {
  constructor() {
    super(); this.w = 0.5; const d = geo.radio, part = i => d.parts.filter(p => p[0] === i); this.scene.fog.near = 330; this.scene.fog.far = 760;
    this.fade(this.mesh(d.ctx.map(([h, r]) => extrude(shape(r), h, 0)), this.mat(0x33453c)), 0.22, 0, 2.6, 3.6);
    this.mesh(ring(0.01, 330, 0.4, -0.8), this.mat(0x16231d)); this.mesh(ring(0.01, 96, 0.3, -0.35), this.mat(0x24342c));
    if (d.water.length) this.mesh(d.water.map(r => extrude(shape(r), 0.3, -0.35)), this.mat(0x2b5a5a, { roughness: 0.3 }));
    const white = () => this.mat(0xf0efe8), A = 1.6, B = 2.7;
    // Outer ring: the western quarter, where the event takes place, opens; the rest thins out
    const outer = part(14).map(p => extrude(shape(p[3]), 31, 0)); this.fade(this.mesh(outer, white()), 0.06, 0, A, B);
    const bands = []; for (let f = 1; f < 9; f++) for (let a = 41; a < 216; a += 3.5) if (f > 1) bands.push(box(3, 1.3, 0.3, pol(77.35, a, 1.5 + f * 3.2), rad(a + 90))); this.fade(this.mesh(bands, this.mat(0x2a3d34)), 0.03, 0, A, B);
    this.fade(this.mesh(part(10).map(p => extrude(shape(p[3]), 34, 0)), this.mat(0xdedfd7)), 0.08, 0, A, B);
    this.fade(this.mesh(part(11).map(p => extrude(shape(p[3]), 14, 0)), this.mat(0xc9cfc7)), 0.05, 0, 0.6, 1.4);
    this.fade(this.mesh([...part(0), ...part(8), ...part(9)].map(p => extrude(shape(p[3]), 15.2, 0)), this.mat(0xb9c1b9)), 0.14, 0, 0.6, 1.5);
    this.fade(this.mesh(part(2).map(p => extrude(shape(p[3]), 3, 20)), white()), 0.1, 0, 0.6, 1.5);
    this.fade(this.mesh(part(18).map(p => extrude(shape(p[3]), 10, 0)), this.mat(0xaab4ac)), 0.05, 0, A, B);
    this.fade(this.mesh(part(16).map(p => extrude(shape(p[3]), 3, 15)), this.mat(0xdedfd7)), 0.12, 0, A, B);
    this.fade(this.mesh(part(17).map(p => extrude(shape(p[3]), 24, 0)), this.mat(0xc2cac3)), 0.08, 0, 0.9, 1.9);
    this.fade(this.mesh(part(19).map(p => extrude(shape(p[3]), 65, 0)), white()), 0.12, 0, A, B);
    const tf = []; for (let f = 3; f < 21; f++) { const s = shape(part(19)[0][3]); tf.push(extrude(s, 0.35, f * 3)); } const tm = this.mesh(tf, this.mat(0x6b7f75)); tm.scale.set(1.008, 1, 1.008); this.fade(tm, 0.04, 0, A, B);
    // Ground floor
    this.mesh(ring(0.01, 78, 0.2, 0), this.mat(0x223129)); this.mesh(ring(0.01, 13, 0.1, 0.2), this.mat(0xd5d8d1)); this.mesh(ring(24, 30, 0.1, 0.2), this.mat(0xc2c9c2));
    this.mesh([box(11, 0.1, 74, new T.Vector3(0, 0.2, 49))], this.mat(0xd5d8d1)); this.mesh([box(0.6, 7, 34, new T.Vector3(6.4, 0.2, 48))], this.mat(0x2e7d4f)); const cw = [0xd8402a, 0xe8702a, 0xf0a028, 0xb82a2a]; for (let i = 0; i < 9; i++) this.mesh(box(0.6, 7, 3.7, new T.Vector3(-6.4, 0.2, 33 + i * 3.8)), this.mat(cw[i * 7 % 4]));
    this.mesh([ring(13, 13.4, 1.4, 0.2, -80, 82), ring(13, 13.4, 1.4, 0.2, 98, 258)], this.mat(0x33443b));
    this.mesh(extrude(sector(24, 66, 153, 157), 0.1, 0.2), this.mat(0xd5d8d1));
    // Lower foyer (gate C), stairs, Foyer Bazaine (gate B), one floor up
    const U = 5, r0 = 65, r1 = 76.1; this.mesh(ring(r0, r1, 0.25, 0.2, 153, 181), this.mat(0x8c9890)); this.mesh([ring(r0, r1, 0.4, U, 184, 213)], this.mat(0xd5d8d1));
    this.mesh([ring(r0 - 0.5, r0, 4.4, 0.2, 158, 181), ring(r0 - 0.5, r0, 3.6, U, 184, 196), ring(r0 - 0.5, r0, 3.6, U, 202, 213)], this.mat(0xeeece2));
    const pil = []; for (let a = 155; a < 214; a += 4.1) pil.push(box(1.1, a < 182 ? 4.6 : 4.6, 1.1, pol(r1, a, a < 182 ? 0.2 : U), rad(a + 90))); this.mesh(pil, white());
    this.mesh(box(9.6, 3.4, 0.4, pol(70.5, 212.6, U + 0.4), rad(212.6)), this.mat(0x2a5a9c, { emissive: 0x143a6c, emissiveIntensity: 0.5 })); this.mesh(box(7, 2.6, 0.3, pol(70.5, 180.4, 0.8), rad(180.4)), this.mat(0x5a3424));
    const lamps = []; for (let a = 186; a < 211; a += 2.4) for (let r = 67; r < 75; r += 2) lamps.push(cyl(0.16, 0.7, pol(r, a, U + 4.2), 0.16, 8)); this.mesh(lamps, new T.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false }), false);
    const tb = []; for (const [r, a] of [[68, 189], [72, 192], [68, 205], [72, 207], [73, 200]]) tb.push(cyl(0.6, 0.08, pol(r, a, U + 1.5)), cyl(0.08, 1.2, pol(r, a, U + 0.4))); this.mesh(tb, this.mat(0x10201a));
    const ln = []; for (let i = 0; i < 5; i++) ln.push(box(1.5, 1.5, 0.2, pol(r0 + 0.25, 187 + i * 1.6, U + 1.1), rad(187 + i * 1.6 + 90))); this.mesh(ln, new T.MeshBasicMaterial({ color: GREEN, toneMapped: false }), false);
    const stp = []; for (let i = 0; i < 18; i++) stp.push(box(2.6, 0.3, 0.55, pol(68, lerp(177.5, 184.4, i / 17), lerp(0.4, U, i / 17)), rad(lerp(177.5, 184.4, i / 17)))); this.mesh(stp, this.mat(0xe4e8df));
    // Studio 105, real footprint: flat stage towards the centre, seats towards the foyer
    const s5 = shape(part(1)[0][3]); this.mesh(extrude(s5, 0.4, 1.6), this.mat(0xd9b57c)); const w5 = this.mesh(extrude(s5, 11, 1.6), this.mat(0x8a5f3c)); this.fade(w5, 0.1, 0, A, B); const e5 = this.lines(extrude(s5, 11, 1.6), 0xf0c890, 0.0, 40); this.fade(e5, 0.6, 0, A, B, 0);
    const list = [], tier = []; let left = 237; for (let r = 0; r < 10; r++) { const R = 50.6 + r * 1.02, half = 9.2 / R * 57.3, n = Math.min(left, 23 + Math.floor(r / 3)); left -= n; tier.push(extrude(sector(R - 0.5, R + 0.52, 200 - half - 0.6, 200 + half + 0.6), 0.2 + r * 0.32, 2)); for (let i = 0; i < n; i++) { let a = lerp(200 - half, 200 + half, (i + 0.5) / n); list.push([...pol(R, a, 2.2 + r * 0.32).toArray(), rad(a + 90)]); } }
    this.mesh(tier, this.mat(0xc49a62)); this.seats(list, 0x3d4a66, 0.6); this.mesh(box(9, 4, 0.2, pol(38.4, 199.5, 3.2), rad(199.5 + 90)), this.mat(0x022a1c, { emissive: 0x04da8d, emissiveIntensity: 0.16 }));
    for (const i of [7]) this.fade(this.mesh(part(i).map(p => extrude(shape(p[3]), 9, 0)), this.mat(0x9aa69e)), 0.1, 0, A, B);
    const y = 1.3, g = (r, a, h = y) => pol(r, a, h), V = (x, z, h = y) => new T.Vector3(x, h, z), arc = (r, a, b, h, n = 5) => Array.from({ length: n }, (_, i) => pol(r, lerp(a, b, i / (n - 1)), h));
    this.route('main', [V(0, 108), V(0, 90), V(0, 66), V(0, 40), V(0, 20), V(-1, 6), V(-9, 5), ...arc(27, 205, 165, y, 5), g(33, 155), g(48, 155), g(62, 155), g(68, 158), ...arc(69, 163, 174, y, 3), g(68, 177.5, 1.6), g(68, 184.4, U + 1.3), g(69, 190, U + 1.3), g(67, 199, U + 1.3), g(61, 199.5, U + 1), g(56, 199.5, 4.8), g(60, 200.5, U + 1), g(67, 201, U + 1.3), g(71, 206, U + 1.3)], [0.07, 0.37, 0.66, 0.925, 1], [
      { t: [0, 14, 0], az: 24, el: 32, d: 330 }, { t: [0, 8, 50], az: 14, el: 22, d: 190 }, { t: [0, 4, 24], az: -8, el: 50, d: 130 }, { t: [-36, 4, 2], az: -46, el: 48, d: 140 }, { t: [-56, 4, 16], az: -66, el: 44, d: 88 }, { t: [-64, 6, 18], az: -96, el: 40, d: 80 }]);
  }
}

export class Viewer {
  constructor(canvas) {
    this.cv = canvas; const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' }); r.setClearColor(INK); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 0.92; r.shadowMap.autoUpdate = false;
    this.cam = new T.PerspectiveCamera(30, 1, 1, 1400); this.models = {}; this.drag = 0; this.dragT = 0; this.v = new T.Vector3();
  }
  get(n) { return this.models[n] ||= n === 'bdc' ? new Bourse() : new Radio(); }
  warm() { for (const n of ['bdc', 'radio']) { const m = this.get(n); this.r.compile(m.scene, this.cam); } }
  render(n, route, k, t, layout) {
    const m = this.get(n), w = this.cv.clientWidth, h = this.cv.clientHeight, d = Math.min(devicePixelRatio || 1, 1.75); if (!w) return null; if (this.W !== w || this.H !== h || this.D !== d) { this.W = w; this.H = h; this.D = d; this.r.setPixelRatio(d); this.r.setSize(w, h, false); }
    const c = m.update(route, 0, k, t); this.drag += (this.dragT - this.drag) * 0.12; const az = rad(c.az + this.drag + Math.sin(t * 0.12) * 2), el = rad(c.el); const portrait = h > w, dist = c.d * (portrait ? Math.max(1.12, 0.98 * h / w * 0.78) : 1.02);
    const cam = this.cam; cam.aspect = w / h; cam.fov = 30; cam.position.set(c.t.x + dist * Math.cos(el) * Math.sin(az), c.t.y + dist * Math.sin(el), c.t.z + dist * Math.cos(el) * Math.cos(az)); cam.lookAt(c.t); m.uW.value = dist * (portrait ? 0.0036 : 0.0031);
    if (portrait) cam.setViewOffset(w, h, 0, h * 0.13, w, h); else cam.setViewOffset(w, h, -w * 0.15, 0, w, h); cam.updateProjectionMatrix();
    const sk = n + Math.round(clamp(k, 0, 4) * 12); if (sk !== this.sk) { this.sk = sk; this.r.shadowMap.needsUpdate = true; }
    this.r.render(m.scene, cam); const R = m.routes[route]; return R.marks.map(q => { const v = this.v.copy(q.p); v.y += 0.6; v.project(cam); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h, R.u >= q.u - 0.02]; });
  }
}
