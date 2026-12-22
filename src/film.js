import { COUNTS, FIRST } from './data.js';
// Frame store: compressed blobs stay in memory, decoded bitmaps live in a small window around the playhead.
const blobs = new Map(); const queue = []; let active = 0; const MAX = 8; const pending = new Set();
const key = (c, i) => `${c}/${String(i + (FIRST[c] || 0)).padStart(3, '0')}`;
function pump() {
  while (active < MAX && queue.length) {
    const k = queue.shift(); if (blobs.has(k) || pending.has(k)) continue;
    active++; pending.add(k);
    fetch(`seq/${k}.webp`).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => blobs.set(k, b)).catch(() => {}).finally(() => { active--; pending.delete(k); pump(); });
  }
}
export function preload(film, steps, urgent) {
  const list = [];
  for (const s of steps) for (const [c] of film) for (let i = 0; i < COUNTS[c]; i += s) list.push(key(c, i));
  const seen = new Set(); const add = list.filter(k => !blobs.has(k) && !seen.has(k) && seen.add(k));
  if (urgent) { const rest = queue.filter(k => !seen.has(k)); queue.length = 0; queue.push(...add, ...rest); } else queue.push(...add);
  pump();
}
export class Film {
  constructor(canvas, film, amb) {
    this.amb = amb && amb.getContext('2d', { alpha: false });
    this.cv = canvas; this.cx = canvas.getContext('2d', { alpha: false }); this.film = film; this.bm = new Map(); this.want = new Set();
    const total = film.reduce((a, [c]) => a + Math.max(44, COUNTS[c]), 0); let t = 0;
    this.ch = film.map(([c]) => { const w = Math.max(44, COUNTS[c]) / total; const o = { c, n: COUNTS[c], a: t, b: t + w }; t += w; return o; });
    this.p = 0; this.t = 0; this.last = '';
  }
  get length() { return this.film.reduce((a, [c]) => a + Math.max(44, COUNTS[c]), 0); }
  size() { const d = Math.min(devicePixelRatio || 1, 1.75), w = this.cv.clientWidth, h = this.cv.clientHeight; if (this.cv.width !== Math.round(w * d) || this.cv.height !== Math.round(h * d)) { this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d); this.last = ''; } }
  chapter(p) { for (let i = 0; i < this.ch.length; i++) if (p < this.ch[i].b || i === this.ch.length - 1) return i; }
  decode(k) {
    if (this.bm.has(k) || this.want.has(k) || !blobs.has(k)) return; this.want.add(k);
    createImageBitmap(blobs.get(k)).then(b => { this.want.delete(k); this.bm.set(k, b); this.last = ''; }).catch(() => this.want.delete(k));
  }
  near(ch, f) { for (let d = 0; d < ch.n; d++) { for (const j of [f - d, f + d]) if (j >= 0 && j < ch.n && this.bm.has(key(ch.c, j))) return this.bm.get(key(ch.c, j)); } return null; }
  draw(b, alpha, zoom) {
    if (!b) return; const W = this.cv.width, H = this.cv.height, s = Math.max(W / b.width, H / b.height) * zoom, w = b.width * s, h = b.height * s;
    const y = b.height > b.width ? 0.44 : 0.5; this.cx.globalAlpha = alpha; this.cx.drawImage(b, (W - w) / 2, (H - h) * y, w, h); this.cx.globalAlpha = 1;
  }
  tick(target) {
    this.t = target; const d = this.t - this.p; this.p += Math.abs(d) > 0.25 ? d : d * 0.16; if (Math.abs(d) < 0.00005) this.p = this.t;
    this.size(); const i = this.chapter(this.p), c = this.ch[i], q = (this.p - c.a) / (c.b - c.a), f = Math.min(c.n - 1, Math.max(0, Math.round(q * (c.n - 1))));
    const nx = this.ch[i + 1], fade = 0.12, x = nx && q > 1 - fade ? (q - 1 + fade) / fade : 0;
    const keep = new Set(); const add = (ch, j) => { if (ch && j >= 0 && j < ch.n) { const k = key(ch.c, j); keep.add(k); this.decode(k); } };
    for (let o = 0; o <= 9; o++) { add(c, f + o); add(c, f - o); }
    if (q > 0.6) for (let o = 0; o < 6; o++) add(nx, o); if (q < 0.3) { const pv = this.ch[i - 1]; for (let o = 1; o < 5; o++) add(pv, pv ? pv.n - o : 0); }
    if (!this.near(c, f)) for (let j = 0; j < c.n; j += 8) add(c, j);
    if (this.bm.size > 40) for (const [k, b] of this.bm) if (!keep.has(k) && !this.ch.some(h => k === key(h.c, 0))) { b.close(); this.bm.delete(k); }
    const sig = `${i}:${f}:${x.toFixed(3)}:${this.cv.width}`; if (sig === this.last) return i;
    const a = this.near(c, f); if (!a) return i; this.draw(a, 1, 1 + x * 0.07); if (x > 0) this.draw(this.near(nx, 0), x * x * (3 - 2 * x), 1.05 - x * 0.05); if (this.amb) this.amb.drawImage(this.cv, 0, 0, 32, 32); this.last = sig; return i;
  }
  free() { for (const b of this.bm.values()) b.close(); this.bm.clear(); this.last = ''; }
}
