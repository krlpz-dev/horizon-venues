import gsap from 'gsap';
import Lenis from 'lenis';
import { VISITS } from './data.js';
import { Film, preload } from './film.js';
import { Viewer } from './model.js';
import { Pano } from './pano.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, D = calm ? 0.01 : 1, tallQ = matchMedia('(orientation:portrait)');
const root = document.documentElement, home = $('#home'), pages = $('#pages'), top = $('#top');
history.scrollRestoration = 'manual';

// ---------- markup
const pic = h => `<picture><source media="(orientation:portrait)" srcset="assets/hero-${h}-p.webp"><img src="assets/hero-${h}.webp" alt="" fetchpriority="high"></picture>`;
$('#heroes').innerHTML = VISITS.map(v => `<div class="layer">${pic(v.hero)}</div>`).join('') + '<div class="shade"></div>';
const short = ['Bourse morning', 'Bourse evening', 'Radio'];
top.innerHTML = `<a class="brand" href="#/"><i></i>Horizon France 2027</a><nav aria-label="Visits">${VISITS.map((v, i) => `<a href="#/${v.id}"><span class="long">${v.venue}${i < 2 ? ', ' + (i ? 'evening' : 'morning') : ''}</span><span class="short">${short[i]}</span></a>`).join('')}</nav>`;
home.innerHTML = VISITS.map(v => `<a class="slice" href="#/${v.id}"><div class="in-s"><div class="sq"></div><h2>${v.venue}</h2><p>${v.part}</p><p>${v.hours}</p></div></a>`).join('');
const title = (v, tag) => `<${tag}>${v.venue.replace('Maison de la Radio', 'Maison|de la Radio').replace('Bourse de Commerce', 'Bourse de|Commerce').split('|').map(l => `<span class="ln"><span>${l}</span></span>`).join('')}</${tag}>`;
pages.innerHTML = VISITS.map((v, i) => {
  const n = VISITS[(i + 1) % 3];
  return `<article class="page" id="p-${v.id}">
  <section class="hero">${title(v, 'h1')}<div class="row"><b>${v.part}</b><span>${v.hours}</span><span>Thursday 3 June 2027</span></div></section>
  <section class="info"><p class="lead">${v.intro}</p>
    <ul class="facts">${v.facts.map(f => `<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join('')}</ul>
    <ol class="day">${v.day.map((d, j) => `<li style="--f:${d[3]}" class="${d[1] === 'Plenary' ? 'main' : d[3] > 100 ? 'eve' : d[3] ? '' : 'end'}"><div class="bar">${d[1]}</div><div class="t">${d[0]}<span>${d[2]}</span></div></li>`).join('')}</ol>
    ${v.note ? `<p class="note">${v.note}</p>` : ''}</section>
  <section class="model" style="height:${(v.steps.length + 1.6) * 85}vh"><div class="stick"><div class="cv"></div>${v.steps.map((s, j) => `<div class="pin"><b>${j + 1}</b><span>${s[0]}</span></div>`).join('')}
    <div class="side"><h2>Guest route</h2><ol class="steps">${v.steps.map((s, j) => `<li><i>${j + 1}</i><b>${s[0]}</b><p>${s[1]}</p></li>`).join('')}</ol></div><div class="hint">Drag to turn</div></div></section>
  <section class="film ${v.model === 'bdc' ? 'tall' : ''}"><div class="stick"><canvas class="amb" width="32" height="32"></canvas><div class="fr"><canvas></canvas></div><ul class="cap">${v.film.map(f => `<li>${f[3] ? '<div class="tag">Visualisation</div>' : ''}<h2>${f[1]}</h2><p>${f[2]}</p></li>`).join('')}</ul><div class="prog">${v.film.map(() => '<i></i>').join('')}</div></div></section>
  ${v.panos ? `<section class="pano"><canvas></canvas><div class="eyebrow">Look around</div><div class="tabs">${v.panos.map((p, j) => `<button data-p="${p[0]}" class="${j ? '' : 'on'}">${p[1]}<span>${p[2]}</span></button>`).join('')}</div></section>` : ''}
  ${v.acts.map(a => `<section class="act" style="height:${a.from ? 300 : 170}vh"><div class="stick"><div class="im"><img src="assets/${a.to}.webp" alt="${a.title}, visualisation" decoding="async">${a.from ? `<img class="real" src="assets/${a.from}.webp" alt="${a.title}, empty room" decoding="async">` : ''}</div>${a.from ? '<div class="edge"></div>' : ''}<div class="cap"><div><div class="eyebrow">${a.tag}</div><h2>${a.title}</h2><p>${a.text}</p></div><div class="tag">Visualisation</div></div></div></section>`).join('')}
  <section class="access"><h2>Getting there</h2><dl>${v.access.map(a => `<div><dt>${a[0]}</dt><dd>${a[1]}</dd></div>`).join('')}</dl></section>
  <footer class="foot"><span>Trustpilot Horizon France 2027, Pavillon Noir</span><span>Building footprints © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, Overture Maps Foundation</span></footer>
  <a class="next" href="#/${n.id}"><div class="eyebrow">Next visit</div>${title(n, 'h2')}<div class="row"><b>${n.part}</b><span>${n.hours}</span></div></a></article>`;
}).join('');

// ---------- fixed photographs. Each layer shows the band [a, b] of the screen.
const layers = $$('.layer').map((el, i) => ({ el, img: $('img', el), a: i / 3, b: (i + 1) / 3, z: 1, s: 1 })), shade = $('.shade'), slices = $$('.slice');
function paint() {
  const v = tallQ.matches;
  layers.forEach((l, i) => {
    const hid = l.b - l.a < 0.0005; l.el.style.visibility = hid ? 'hidden' : 'visible'; if (hid) return;
    const a = (l.a * 100).toFixed(3) + '%', b = ((1 - l.b) * 100).toFixed(3) + '%', sh = ((l.a + l.b) / 2 - 0.5) * 100;
    l.el.style.clipPath = v ? `inset(${a} 0 ${b} 0)` : `inset(0 ${b} 0 ${a})`; l.el.style.zIndex = l.z;
    l.img.style.transform = v ? `translate3d(0,${sh.toFixed(3)}%,0) scale(${l.s})` : `translate3d(${sh.toFixed(3)}%,0,0) scale(${l.s})`;
  });
  if (!cur) slices.forEach((s, i) => { const l = layers[i]; if (v) { s.style.top = l.a * 100 + '%'; s.style.height = (l.b - l.a) * 100 + '%'; s.style.width = ''; } else { s.style.left = l.a * 100 + '%'; s.style.width = (l.b - l.a) * 100 + '%'; s.style.top = s.style.height = ''; } });
}
const full = i => { layers.forEach((l, j) => { l.a = 0; l.b = j === i ? 1 : 0; l.z = 1; l.s = 1; }); shown = i; paint(); };
const thirds = i => { const w = i == null || i < 0 ? [1, 1, 1] : [0, 1, 2].map(j => (j === i ? 1.42 : 0.79)); let c = 0; return w.map(x => { const r = [c / 3, (c + x) / 3]; c += x; return r; }); };
let cur = null, shown = -1, busy = false, wantRoute = null;
const spread = (i, d = 0.9, e = 'power3.out') => { const t = thirds(i); layers.forEach((l, j) => gsap.to(l, { a: t[j][0], b: t[j][1], s: 1, duration: d * D, ease: e, overwrite: true, onUpdate: j ? null : paint })); };
slices.forEach((s, i) => { s.addEventListener('pointerenter', e => e.pointerType === 'mouse' && !busy && !cur && spread(i)); s.addEventListener('focus', () => !busy && !cur && s.matches(':focus-visible') && spread(i)); }); home.addEventListener('pointerleave', () => !busy && !cur && spread(-1));

// ---------- scroll and sections
const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, autoRaf: false, anchors: false, prevent: () => false });
const viewCv = document.createElement('canvas'); let viewer, pano; const byId = {};
VISITS.forEach((v, i) => {
  const el = $('#p-' + v.id), film = $('.film', el), px = tallQ.matches ? 12 : 15; const F = new Film($('.fr canvas', film), v.film, v.model === 'bdc' && $('.amb', film)); film.style.height = `calc(${Math.round(F.length * px)}px + 100vh)`;
  byId[v.id] = { v, i, el, F, film, model: $('.model', el), pano: $('.pano', el), acts: $$('.act', el).map((a, j) => ({ el: a, im: $('.im', a), real: $('.real', a), edge: $('.edge', a), tag: $('.tag', a), z: v.acts[j].zone || [0, 0, 1920, 1080] })), pins: $$('.pin', el), steps: $$('.steps li', el), caps: $$('.film .cap li', el), prog: $$('.prog i', el), next: $('.next', el), light: $$('.info,.access,.foot', el), hint: $('.hint', el) };
});
let vh = innerHeight, vw = innerWidth;
const measure = () => { vw = innerWidth; vh = innerHeight; if (cur) for (const k of ['model', 'film', 'pano', 'next']) if (cur[k]) cur['_' + k] = box(cur[k]); if (cur) cur.acts.forEach(a => (a.b = box(a.el))), cur._light = cur.light.map(box); };
const box = e => { const r = e.getBoundingClientRect(); return { t: r.top + scrollY, h: r.height }; };
const inView = (b, y, m = 0) => b && y + vh + m > b.t && y - m < b.t + b.h, prog = (b, y) => clamp((y - b.t) / Math.max(1, b.h - vh));
let kS = 0, time = 0;
function sections(y, dt) {
  const c = cur; if (!c || !c._next) return;
  // which photograph sits behind the page
  const near = y > c._next.t - vh * 1.4, want = near ? (c.i + 1) % 3 : c.i; if (!busy && want !== shown) full(want);
  if (!busy) { const l = layers[shown], q = near ? clamp((c._next.t - y) / vh) : clamp(y / vh); const s = 1 + q * 0.12; shade.style.opacity = q * 0.5; if (Math.abs(l.s - s) > 0.0002) { l.s = s; paint(); } }
  if (!busy) { const dy = y - (c.y || 0); if (y < vh * 0.5 || dy < -3) top.classList.remove('up'); else if (dy > 3) top.classList.add('up'); } c.y = y;
  top.classList.toggle('dark', !busy && c._light.some(b => b.t - y < 44 && b.t + b.h - y > 44));
  if (viewer && !busy && inView(c._model, y, 60)) {
    const n = c.v.steps.length, p = prog(c._model, y), k = clamp(p * 1.04) * (n + 0.35) + 0.001; kS += (k - kS) * (1 - Math.pow(0.0008, dt)); if (Math.abs(k - kS) > 2) kS = k;
    const m = viewer.render(c.v.model, c.v.route, Math.min(kS, n), time), on = kS < 0.55 ? -1 : clamp(Math.floor(kS + 0.35), 1, n) - 1;
    if (m) m.forEach((q, j) => { const P = c.pins[j]; P.style.transform = `translate3d(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px,0)`; P.classList.toggle('ok', q[2] && kS > 0.6 && (tallQ.matches ? q[1] < vh * 0.72 && q[0] > 12 && q[0] < vw - 12 : q[0] > vw * 0.36)); P.classList.toggle('lf', q[0] > vw - 190); P.classList.toggle('cur', j === on); });
    if (kS > 1.6) c.hint.style.opacity = 0;
    c.steps.forEach((s, j) => s.classList.toggle('on', j === Math.max(on, tallQ.matches ? 0 : -1)));
  }
  if (!busy && inView(c._film, y, vh * 0.5)) {
    const p = prog(c._film, y), i = c.F.tick(p), F = c.F; c.live = 1;
    c.caps.forEach((l, j) => { l.classList.toggle('on', j === i); l.classList.toggle('off', j < i); }); c.prog.forEach((l, j) => l.style.setProperty('--p', clamp((F.p - F.ch[j].a) / (F.ch[j].b - F.ch[j].a)).toFixed(3)));
  } else if (!busy && c.live) { c.F.free(); c.live = 0; }
  if (pano && !busy && inView(c._pano, y)) pano.render(time);
  for (const a of c.acts) if (inView(a.b, y, 40)) {
    const p = prog(a.b, y), z = a.z, e = a.real ? ease(clamp((p - 0.14) / 0.5)) : 1, o = a.real ? ease(clamp((p - 0.58) / 0.36)) : 1, zw = z[2] - z[0], zh = z[3] - z[1];
    const s0 = Math.max(vw / zw, vh / zh), s1 = Math.max(vw / 1920, vh / 1080); const pan = vw / vh < 1.2 ? lerp(-0.12, 0.12, p) * 1920 : 0;
    const s = lerp(s0, s1, o) * (a.real ? 1 : lerp(1.1, 1, p)), cx = lerp((z[0] + z[2]) / 2, clamp(960 + pan, vw / 2 / s, 1920 - vw / 2 / s), o), cy = lerp((z[1] + z[3]) / 2, 540, o); a.im.style.transform = `scale(${s.toFixed(4)}) translate(${(-cx).toFixed(2)}px,${(-cy).toFixed(2)}px)`;
    if (a.real) { const sx = lerp(vw + 6, -6, e), ix = Math.min((sx - vw / 2) / s + cx, z[2] - 1); a.real.style.clipPath = `inset(0 ${(1920 - ix).toFixed(1)}px 0 0)`; a.edge.style.transform = `translateX(${((ix - cx) * s + vw / 2).toFixed(1)}px)`; a.edge.style.opacity = e > 0.001 && e < 0.999 ? 1 : 0; const t = e < 0.5 ? 'Empty room' : 'Visualisation'; if (a.tag.textContent !== t) a.tag.textContent = t; }
  }
}
let last = performance.now();
function frame(now) { requestAnimationFrame(frame); const dt = Math.min(0.1, (now - last) / 1000); last = now; time += dt; lenis.raf(now); sections(scrollY, dt); }

// ---------- navigation
const lines = (el, sel = '.hero') => $$(`${sel} .ln>span`, el);
function mount(c) { Object.values(byId).forEach(o => { o.el.classList.toggle('on', o === c); if (o !== c && o.live) { o.F.free(); o.live = 0; } }); cur = c; if (c) { const h = $('.cv', c.model); if (viewCv.parentNode !== h) h.appendChild(viewCv); kS = 0; } window.scrollTo(0, 0); lenis.resize(); lenis.scrollTo(0, { immediate: true, force: true }); measure(); $$('nav a', top).forEach((a, i) => { a.classList.toggle('on', !!c && c.i === i); c && c.i === i ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }); root.classList.toggle('in', !!c); document.title = c ? `${c.v.venue}, ${c.v.part.toLowerCase()}` : 'Horizon France 2027, venue visits'; home.inert = !!c; }
const fade = (el, o, d, x = {}) => gsap.to(el, { opacity: o, duration: d * D, ease: 'power2.inOut', ...x }).then();
const layersTo = (fn, d, e = 'expo.inOut') => new Promise(r => { const tl = gsap.timeline({ onUpdate: paint, onComplete: r }); layers.forEach((l, i) => { const t = fn(i); if (t) tl.to(l, { ...t, duration: d * D, ease: e, overwrite: true }, 0); }); });
const reveal = c => { gsap.fromTo(lines(c.el), { yPercent: 108 }, { yPercent: 0, duration: 1.1 * D, ease: 'expo.out', stagger: 0.09 * D, overwrite: true }); gsap.fromTo($('.hero .row', c.el), { opacity: 0 }, { opacity: 1, duration: 0.9 * D, delay: 0.35 * D, overwrite: true }); };
async function go(id, first) {
  const c = byId[id] || null; if (busy) { wantRoute = { c: id }; return; } if (c === cur && !first) return; busy = true; const from = cur; lenis.stop(); top.classList.remove('dark', 'up');
  if (c) queueFilms(c);
  if (first) { if (c) { full(c.i); home.style.display = 'none'; mount(c); reveal(c); } else { layers.forEach((l, i) => { l.a = l.b = (i + 0.5) / 3; }); paint(); mount(null); gsap.from($$('.in-s', home), { opacity: 0, y: 24, duration: 1 * D, delay: 0.5 * D, stagger: 0.08 }); await layersTo(i => ({ a: i / 3, b: (i + 1) / 3 }), 1.2); } }
  else if (!from) { // home to visit: the chosen slice opens to the full screen
    layers.forEach((l, i) => (l.z = i === c.i ? 3 : 1)); fade($$('.in-s', home), 0, 0.35); const p = layersTo(i => (i === c.i ? { a: 0, b: 1 } : i < c.i ? { a: 0, b: 0 } : { a: 1, b: 1 }), 1.15); await new Promise(r => setTimeout(r, 620 * D)); gsap.set(lines(c.el), { yPercent: 108 }); gsap.set($('.hero .row', c.el), { opacity: 0 }); mount(c); reveal(c); await p; home.style.display = 'none'; full(c.i);
  } else {
    const y = scrollY, atEnd = c && y > from._next.t - vh * 0.5 && c.i === (from.i + 1) % 3;
    if (atEnd) { // the next photograph is already behind the page: finish the scroll, then swap in place
      await new Promise(r => lenis.scrollTo(from._next.t, { duration: 0.7 * D, force: true, onComplete: r, lock: true })); mount(c); gsap.set(lines(c.el), { yPercent: 0 }); gsap.set($('.hero .row', c.el), { opacity: 1 }); gsap.fromTo($$('.hero .row>:nth-child(3)', c.el), { opacity: 0 }, { opacity: 0.84, duration: 0.8 * D }); full(c.i);
    } else {
      const deep = y > vh * 0.6; if (deep) { full(from.i); shade.style.opacity = 0; } await fade(pages, 0, deep ? 0.45 : 0.3); gsap.to(shade, { opacity: 0, duration: 0.4 });
      if (c) { const l = layers[c.i], right = c.i > from.i; Object.assign(l, { a: right ? 1 : 0, b: right ? 1 : 0, z: 5, s: 1 }); gsap.set(lines(c.el), { yPercent: 108 }); gsap.set($('.hero .row', c.el), { opacity: 0 }); const p = layersTo(i => (i === c.i ? { a: 0, b: 1 } : null), 1.05); await new Promise(r => setTimeout(r, 520 * D)); mount(c); pages.style.opacity = 1; reveal(c); await p; full(c.i); }
      else { mount(null); pages.style.opacity = 1; home.style.display = ''; gsap.set($$('.in-s', home), { opacity: 0 }); const f = layers[from.i]; layers.forEach((l, i) => { l.s = 1; if (i !== from.i) { l.a = l.b = i < from.i ? 0 : 1; l.z = 3; } }); const p = layersTo(i => ({ a: i / 3, b: (i + 1) / 3 }), 1.1); await new Promise(r => setTimeout(r, 560 * D)); gsap.fromTo($$('.in-s', home), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 * D, stagger: 0.07, overwrite: true }); await p; shown = -1; }
    }
  }
  if (!c) { gsap.set($$('.in-s', home), { clearProps: first ? '' : 'transform' }); fade($$('.in-s', home), 1, 0.3); lenis.stop(); } else lenis.start(); shade.style.opacity = 0; busy = false; if (wantRoute) { const w = wantRoute; wantRoute = null; if (w.c !== (cur ? cur.v.id : '')) go(w.c); }
}
const route = () => location.hash.replace(/^#\/?/, '');
addEventListener('hashchange', () => go(route()));

// ---------- warm everything up in the background, nearest first
const queueFilms = c => { preload(c.v.film, [4, 2, 1], true); };
function warm() {
  const save = navigator.connection && navigator.connection.saveData; const all = VISITS.map(v => v.film);
  all.forEach(f => preload(f, [8])); if (!save) [4, 2, 1].forEach(s => all.forEach(f => preload(f, [s]))); if (cur) queueFilms(cur);
  $$('.act img').forEach(i => i.decode && i.decode().catch(() => {}));
  const idle = window.requestIdleCallback || (f => setTimeout(f, 60)); idle(() => { try { viewer = new Viewer(viewCv); } catch (e) { root.classList.add('nogl'); return; } idle(() => { viewer.get('bdc'); idle(() => { viewer.get('radio'); idle(() => { viewer.warm(); idle(() => { pano = new Pano($('.pano canvas')); pano.load(); }); }); }); }); });
}
// ---------- drag
function drag(el, fn) { let x, y, on = false; el.addEventListener('pointerdown', e => { on = true; x = e.clientX; y = e.clientY; if (e.pointerType === 'mouse') el.setPointerCapture(e.pointerId); }); el.addEventListener('pointermove', e => { if (!on) return; fn(e.clientX - x, e.clientY - y); x = e.clientX; y = e.clientY; }); for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => (on = false)); }
drag(viewCv, dx => { if (viewer) viewer.dragT -= dx * 0.32; if (cur && cur.hint) cur.hint.style.opacity = 0; });
const pc = $('.pano canvas'); drag(pc, (dx, dy) => pano && pano.move(dx, dy)); pc.tabIndex = 0; pc.setAttribute('aria-label', 'Panorama, use the arrow keys to look around'); pc.addEventListener('keydown', e => { const s = { ArrowLeft: 60, ArrowRight: -60 }[e.key]; if (s && pano) { pano.move(s, 0); e.preventDefault(); } });
$$('.pano .tabs button').forEach(b => b.addEventListener('click', () => { if (!pano) return; pano.show(b.dataset.p); $$('.pano .tabs button').forEach(o => o.classList.toggle('on', o === b)); }));

addEventListener('resize', () => { measure(); paint(); }); new ResizeObserver(measure).observe(pages); tallQ.addEventListener('change', () => { paint(); measure(); });
window.__site = { byId, lenis, get viewer() { return viewer; }, get pano() { return pano; }, sections, go };
Promise.race([Promise.all([document.fonts.load('800 40px Inter'), ...layers.map(l => l.img.decode().catch(() => {}))]), new Promise(r => setTimeout(r, 2500))]).then(() => { root.classList.add('ready'); go(route(), true).then(warm); requestAnimationFrame(frame); });
