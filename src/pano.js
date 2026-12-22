import * as T from 'three';
// Real stitched photos on a sphere patch: width and height in degrees, elevation of the image centre, first heading.
export const PANOS = { s105: [231, 101, 18, 0], s105stage: [189, 98.5, 4, 0], foyerC2: [266.7, 113, 9.6, 48] };
const rad = d => d * Math.PI / 180;
export class Pano {
  constructor(canvas) {
    this.cv = canvas; this.r = new T.WebGLRenderer({ canvas, antialias: true }); this.r.setClearColor(0x0b1410); this.s = new T.Scene(); this.cam = new T.PerspectiveCamera(52, 1, 0.1, 50); this.m = {}; this.yaw = 0; this.pitch = 0; this.ty = 0; this.tp = 0; this.cur = null; this.auto = 1;
  }
  load() {
    for (const [n, [w, h, off]] of Object.entries(PANOS)) { const g = new T.SphereGeometry(10, 96, 48, -Math.PI / 2 - rad(w) / 2, rad(w), Math.PI / 2 - rad(h) / 2 - rad(off), rad(h)); g.scale(-1, 1, 1); const x = new T.TextureLoader().load(`assets/pano-${n}.webp`, () => { this.r.initTexture(x); this.dirty = true; }); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 4; x.generateMipmaps = false; x.minFilter = T.LinearFilter; const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: x, transparent: true, opacity: 0, depthTest: false })); this.s.add(m); this.m[n] = m; }
    this.show('s105');
  }
  show(n) { this.cur = n; this.ty = this.yaw = this.ty * 0.2 + PANOS[n][3] * 1; this.tp = 0; this.pitch *= 0.3; this.dirty = true; for (const k in this.m) this.m[k].renderOrder = k === n ? 2 : 1; }
  move(dx, dy) { const s = this.cam.fov / this.cv.clientHeight; this.ty -= dx * s * 1.1; this.tp += dy * s; this.auto = 0; }
  render(t) {
    const w = this.cv.clientWidth, h = this.cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!w || !this.cur) return; if (this.W !== w || this.H !== h) { this.W = w; this.H = h; this.r.setPixelRatio(d); this.r.setSize(w, h, false); }
    const [pw, ph, up] = PANOS[this.cur], vf = this.cam.fov = h > w ? 68 : 54, hf = 2 * Math.atan(Math.tan(rad(vf / 2)) * w / h) * 180 / Math.PI, lim = Math.max(0, (pw - 34 - hf) / 2), pl = Math.max(2, (ph - 12 - vf) / 2);
    if (this.auto) this.ty = Math.max(-lim, Math.min(lim, PANOS[this.cur][3])) + Math.sin(t * 0.16) * Math.min(18, lim); this.ty = Math.max(-lim, Math.min(lim, this.ty)); this.tp = Math.max(up - pl, Math.min(up + pl, this.tp)); this.yaw += (this.ty - this.yaw) * 0.09; this.pitch += (this.tp - this.pitch) * 0.09;
    for (const k in this.m) { const m = this.m[k].material, to = k === this.cur ? 1 : this.m[this.cur].material.opacity > 0.98 ? 0 : m.opacity; m.opacity += (to - m.opacity) * 0.1; if (k !== this.cur && m.opacity < 0.02) m.opacity = 0; this.m[k].visible = m.opacity > 0; }
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.cam.rotation.set(rad(this.pitch), rad(-this.yaw), 0, 'YXZ'); this.r.render(this.s, this.cam);
  }
}
