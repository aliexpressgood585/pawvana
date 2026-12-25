// What the checks and drawings window keeps inside a plan (`plan.lab`), cleaned on every load. All lengths in metres.
const N = (v, a, b, d) => { v = +v; return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d; }, r3 = v => Math.round(v * 1000) / 1000;
import { cleanTrust } from './trust.js';
export const POINTS = { sk: 'שקע', wp: 'שקע מוגן מים', sw: 'מתג', lt: 'נקודת מאור', wl: 'מאור קיר', tv: 'טלוויזיה', net: 'תקשורת', ac: 'מזגן', oven: 'שקע כוח', wm: 'מכונת כביסה' };
export const strokes = L => (Array.isArray(L) ? L : []).slice(0, 80).map(q => (Array.isArray(q) ? q : []).slice(0, 800).map(v => N(v, 0, 1000, 0) | 0));
// a short mark of everything that was agreed on: it changes when a wall, an opening or a piece of furniture changes
export function finger(F) { const c = v => Math.round((+v || 0) * 50), s = JSON.stringify(F.map(p => [c(p.h), p.walls.map(w => [w.x1, w.y1, w.x2, w.y2, w.t].map(c)), p.ops.map(o => [c(o.p), c(o.len), o.type, o.flip ? 1 : 0, o.side ? 1 : 0]), p.items ? p.items.filter(i => i.k !== 'raw').map(i => [i.k, c(i.x), c(i.y), Math.round(i.r || 0)]) : 0])); let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const k = s.charCodeAt(i); a = (a * 33 ^ k) >>> 0; b = (b * 31 + k) >>> 0; } return a.toString(36) + b.toString(36); }
export function cleanLab(o) { if (!o || typeof o !== 'object') return undefined; const r = {};
  if (Array.isArray(o.el)) r.el = o.el.slice(0, 500).filter(p => p && POINTS[p.k] && Number.isFinite(+p.x) && Number.isFinite(+p.y)).map(p => ({ k: p.k, x: r3(+p.x), y: r3(+p.y), nx: r3(N(p.nx, -1, 1, 0)), ny: r3(N(p.ny, -1, 1, 0)), h: r3(N(p.h, 0, 6, .3)), n: N(p.n, 1, 6, 1) | 0 }));
  if (o.lift && typeof o.lift === 'object') r.lift = { on: o.lift.on !== false, w: N(o.lift.w, .5, 4, 1.1), d: N(o.lift.d, .5, 4, 1.4), h: N(o.lift.h, 1.8, 4, 2.1), dw: N(o.lift.dw, .5, 3, .8), dh: N(o.lift.dh, 1.8, 4, 2), st: N(o.lift.st, .7, 4, 1.1), lob: N(o.lift.lob, .9, 6, 1.6) };
  { const t = cleanTrust(o.trust); if (t) r.trust = t; }
  if (o.site && typeof o.site === 'object') r.site = { c: /^[a-z]{2,12}$/.test(o.site.c) ? o.site.c : 'jeru', d: /^\d{4}-\d\d-\d\d$/.test(o.site.d) ? o.site.d : undefined };
  if (o.ent != null) r.ent = N(o.ent, 0, 999, 0) | 0;
  if (o.fam && typeof o.fam === 'object') r.fam = { ad: N(o.fam.ad, 1, 4, 2) | 0, ki: N(o.fam.ki, 0, 10, 2) | 0, el: N(o.fam.el, 0, 3, 0) | 0, wh: !!o.fam.wh, wake: N(o.fam.wake, 5, 9, 6.5) };
  if (Array.isArray(o.pins)) r.pins = o.pins.slice(0, 100).map(p => ({ x: r3(N(p?.x, -500, 500, 0)), y: r3(N(p?.y, -500, 500, 0)), z: r3(N(p?.z, -5, 60, 1.2)), t: String(p?.t || '').slice(0, 300), w: String(p?.w || '').slice(0, 40), at: N(p?.at, 0, 9e12, 0), ok: !!p?.ok }));
  if (Array.isArray(o.xr)) r.xr = o.xr.slice(0, 40).filter(q => /^ph[a-z0-9]{1,12}$/.test(q?.ph)).map(q => ({ ph: q.ph, x: r3(N(q.x, -500, 500, 0)), y: r3(N(q.y, -500, 500, 0)), nx: r3(N(q.nx, -1, 1, 0)), ny: r3(N(q.ny, -1, 1, 0)), w: r3(N(q.w, .1, 40, 1)), h: r3(N(q.h, .1, 12, 2.7)), t: String(q.t || '').slice(0, 60), at: N(q.at, 0, 9e12, 0) }));
  if (typeof o.base === 'string' && o.base.length < 600000) r.base = o.base; if (o.baseAt) r.baseAt = N(o.baseAt, 0, 9e12, 0); if (o.stage) r.stage = N(o.stage, 0, 3, 0) | 0;
  if (o.price && typeof o.price === 'object') { r.price = {}; for (const k of Object.keys(o.price).slice(0, 40)) if (/^[a-z]{2,8}$/i.test(k)) r.price[k] = N(o.price[k], 0, 1e6, 0); }
  if (o.sign && typeof o.sign === 'object') r.sign = { by: String(o.sign.by || '').slice(0, 60), at: N(o.sign.at, 0, 9e12, 0), s: strokes(o.sign.s), fp: String(o.sign.fp || '').slice(0, 20) };
  return Object.keys(r).length ? r : undefined; }
