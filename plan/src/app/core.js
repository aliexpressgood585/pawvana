import { cleanMade } from './made.js';
import { cleanLab } from './labdata.js';
import { cleanStairs } from './stairs.js';
import { cleanTops, cleanShafts } from './ceil.js';
// Plan geometry. All units are metres. Plan x = 3D x, plan y (down) = 3D z.
let seq = 1;
export const uid = () => 'i' + (seq++).toString(36) + Math.random().toString(36).slice(2, 6);
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const wallInfo = w => {
  const dx = w.x2 - w.x1, dy = w.y2 - w.y1, L = Math.hypot(dx, dy) || 1e-6;
  return { L, ux: dx / L, uy: dy / L, nx: -dy / L, ny: dx / L };
};
const word = v => typeof v === 'string' && /^(#[0-9a-f]{6}|[A-Za-z][A-Za-z0-9]{1,16}|my\d{1,3})$/i.test(v) ? v : undefined;
function cleanFin(f) { if (!f || typeof f !== 'object') return null; const o = {}; for (const k of ['floor', 'wall', 'wood', 'cab', 'cab2', 'metal', 'handle', 'fabric', 'fabric2', 'stone', 'wet', 'accent', 'door']) { const v = word(f[k]); if (v) o[k] = v; } if (Array.isArray(f.rooms)) o.rooms = f.rooms.slice(0, 80).map(r => ({ x: +r.x || 0, y: +r.y || 0, floor: word(r.floor), wall: word(r.wall), wet: word(r.wet) })).filter(r => r.floor || r.wall || r.wet); return Object.keys(o).length ? o : null; }
function cleanCustom(c) { if (!c || typeof c !== 'object') return null; const o = {}; for (const k in c) if (/^my\d{1,3}$/.test(k) && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(c[k]?.img || '') && c[k].img.length < 900000) o[k] = { name: String(c[k].name || 'חומר שלי').slice(0, 30), img: c[k].img, w: Math.max(.05, Math.min(10, +c[k].w || 1)), h: Math.max(.05, Math.min(10, +c[k].h || +c[k].w || 1)) }; return Object.keys(o).length ? o : null; }
// pictures of furniture: small, and only those that are used
function cleanPhotos(c, items, lab) { if (!c || typeof c !== 'object' || !Array.isArray(items ||= [])) return null; const used = new Set([...items, ...(lab?.xr || [])].map(i => i.ph)), ok = s => typeof s === 'string' && s.length < 700000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s), o = {}; for (const k of Object.keys(c).slice(0, 80)) if (/^ph[a-z0-9]{1,12}$/.test(k) && used.has(k) && ok(c[k]?.img)) o[k] = { name: String(c[k].name || '').slice(0, 40), img: c[k].img, al: ok(c[k].al) ? c[k].al : undefined }; return Object.keys(o).length ? o : null; }
const cleanTint = m => { if (!m || typeof m !== 'object') return undefined; const o = {}; for (const k of Object.keys(m).slice(0, 8)) if (/^[a-z]{2,10}\d?$/.test(k) && /^#[0-9a-f]{6}$/i.test(m[k])) o[k] = m[k].toLowerCase(); return Object.keys(o).length ? o : undefined; };
// settings of a joinery piece or a door: a few short numbers, words and lists
export const cleanJ = o => { if (!o || typeof o !== 'object' || Array.isArray(o)) return undefined; const v = x => typeof x === 'string' ? x.slice(0, 240) : typeof x === 'boolean' ? x : Number.isFinite(x) ? x : undefined, r = {}; for (const k of Object.keys(o).slice(0, 40)) if (/^[a-z]{1,6}$/i.test(k)) { const q = Array.isArray(o[k]) ? o[k].slice(0, 24).map(v).filter(x => x !== undefined) : v(o[k]); if (q !== undefined) r[k] = q; } return Object.keys(r).length ? r : undefined; };
export function sampleClean(p) {
  const num = (v, d) => Number.isFinite(+v) ? +v : d;
  const walls = (p.walls || []).map(w => ({ id: String(w.id || uid()), x1: num(w.x1, 0), y1: num(w.y1, 0), x2: num(w.x2, 0), y2: num(w.y2, 0), t: clamp(num(w.t, .1), .04, 1.5) }))
    .filter(w => Math.hypot(w.x2 - w.x1, w.y2 - w.y1) > .08);
  const ids = new Set(walls.map(w => w.id)), nn = v => num(v, 0), mt = m => /^[a-zA-Z0-9]{2,12}$/.test(m) ? m : 'white';
  const part = q => q[0] === 'p' ? ['p', (q[1] || []).slice(0, 200).map(v => [nn(v[0]), nn(v[1])]), nn(q[2]), nn(q[3]), mt(q[4]), nn(q[5])] : [['b', 'r', 'c', 'l'].includes(q[0]) ? q[0] : 'b', ...q.slice(1, 7).map(nn), q[0] === 'l' && q.length > 7 ? mt(q[7]) : mt(q[7])];
  return {
    name: String(p.name || 'פרויקט'), h: clamp(num(p.h, 2.7), 2, 6), north: num(p.north, 0), walls,
    ops: (p.ops || []).filter(o => ids.has(o.w)).map(o => ({ id: String(o.id || uid()), w: o.w, p: num(o.p, 0), len: clamp(num(o.len, .9), .3, 12), type: ['door', 'window', 'slide', 'open', 'gdoor'].includes(o.type) ? o.type : 'door', sill: num(o.sill, 0), head: num(o.head, 2.1), flip: !!o.flip, side: !!o.side, j: cleanJ(o.j) })), jn: cleanJ(p.jn),
    boxes: (p.boxes || []).map(b => ({ x: nn(b.x), y: nn(b.y), w: nn(b.w), d: nn(b.d), lo: nn(b.lo), hi: nn(b.hi), r: b.r ? 1 : undefined })), items: Array.isArray(p.items) ? p.items.slice(0, 400).map(i => ({ k: String(i.k), x: nn(i.x), y: nn(i.y), r: nn(i.r), a: (i.a || []).slice(0, 4).map((v, n) => i.k === 'seat' && n === 3 ? (v > 0 ? clamp(Math.ceil(+v), 1, 7) : 0) : typeof v === 'boolean' ? v : nn(v)), p: i.k === 'raw' ? (i.p || []).slice(0, 200).map(part) : undefined, c: Array.isArray(i.c) ? i.c.slice(0, 4).map(nn) : undefined, flat: !!i.flat, m: cleanTint(i.m), ph: /^ph[a-z0-9]{1,12}$/.test(i.ph) ? i.ph : undefined, g: /^m[a-z0-9]{1,16}$/.test(i.g) ? i.g : undefined, e: Number.isFinite(i.e) ? clamp(i.e, 0, 6) : undefined, n: i.n ? String(i.n).slice(0, 40) : undefined, f: /^[a-z]{2,8}$/.test(i.f) ? i.f : undefined, j: cleanJ(i.j), q: i.k === 'made' ? cleanMade(i.q) : undefined })) : null, style: String(p.style || ''), env: String(p.env || ''), face: num(p.face, 0), fin: cleanFin(p.fin), custom: cleanCustom(p.custom), photos: cleanPhotos(p.photos, p.items, p.lab), deco: typeof p.deco === 'boolean' ? p.deco : undefined, level: num(p.level, 0), hour: p.hour >= 6 && p.hour <= 20 ? +p.hour : undefined, tops: cleanTops(p.tops), shafts: cleanShafts(p.shafts), stairs: cleanStairs(p.stairs), lab: cleanLab(p.lab), fn: p.fn ? String(p.fn).slice(0, 30) : undefined, marks: Array.isArray(p.marks) && p.marks.length ? p.marks.slice(0, 40).filter(m => ['open', 'door', 'name', 'shut'].includes(m?.k)).map(m => ({ k: m.k, x: nn(m.x), y: nn(m.y), id: m.id ? String(m.id).slice(0, 20) : undefined, s: m.s ? String(m.s).slice(0, 40) : undefined })) : undefined, start: Array.isArray(p.start) ? p.start.slice(0, 3).map(nn) : null,
    labels: (p.labels || []).map(l => ({ id: String(l.id || uid()), x: num(l.x, 0), y: num(l.y, 0), name: String(l.name || '').slice(0, 40) }))
  };
}
export const opDefaults = type => ({ gdoor: { len: 1, sill: 0, head: 2.4 }, door: { len: .9, sill: 0, head: 2.1 }, window: { len: 1.4, sill: .95, head: 2.15 }, slide: { len: 2.4, sill: 0, head: 2.25 }, open: { len: 1.2, sill: 0, head: 9 } })[type];

export function samplePlan() {
  const W = (id, x1, y1, x2, y2, t) => ({ id, x1, y1, x2, y2, t });
  const O = (w, p, len, type, sill, head, flip, side) => ({ id: uid(), w, p, len, type, sill, head, flip, side });
  return sampleClean({
    name: 'דירה לדוגמה', h: 2.75, north: 0,
    walls: [W('t', 0, 0, 12, 0, .25), W('r', 12, 0, 12, 8.5, .25), W('b', 12, 8.5, 0, 8.5, .25), W('l', 0, 8.5, 0, 0, .25),
      W('m', 6.6, 0, 6.6, 8.5, .1), W('h1', 6.6, 3.5, 12, 3.5, .1), W('h2', 6.6, 4.9, 12, 4.9, .1), W('v2', 8.9, 4.9, 8.9, 8.5, .1)],
    ops: [O('b', 9.2, 3.4, 'slide', 0, 2.35), O('l', 6.2, 1.8, 'window', .6, 2.35), O('l', 1.9, 1.3, 'window', 1.05, 2.2),
      O('t', 9.4, 1.9, 'window', .8, 2.3), O('b', 1.5, 1.6, 'window', .9, 2.25), O('b', 4.3, .7, 'window', 1.4, 2.2),
      O('m', 4.2, 1.3, 'open', 0, 9), O('r', 4.2, 1, 'door', 0, 2.1, false, true),
      O('h1', 1, .8, 'door', 0, 2.1, true, true), O('h2', 1, .75, 'door', 0, 2.1, true, false), O('h2', 3.3, .8, 'door', 0, 2.1, true, false)],
    labels: [{ x: 3.2, y: 5.8, name: 'סלון' }, { x: 3.2, y: 1.7, name: 'מטבח' }, { x: 9.2, y: 1.7, name: 'חדר הורים' }, { x: 9.3, y: 4.2, name: 'מסדרון' }, { x: 7.7, y: 6.6, name: 'חדר רחצה' }, { x: 10.5, y: 6.6, name: 'חדר ילדים' }]
  });
}

export function roomType(n) {
  const T = [['bath', /רחצ|אמבט|שירות|מקלח|bath|toilet|\bwc\b|shower|(?<![a-z])ba[nñ]o|banheiro|toilette|badezimmer|^bad\b|salle de bain|lavabo|санузел|ванн/i], ['kitchen', /מטבח|kitchen|cocina|cozinha|cuisine|k[uü]che|cucina|mutfak|кухн/i], ['dining', /אוכל|dining|comedor|sala de jantar|salle [aà] manger|esszimmer/i], ['balcony', /מרפסת|גינה|פטיו|balc[oó]n|terrace|terraza|varanda|sacada|terrasse|patio/i],
    ['living', /סלון|סטודיו|great room|family|טרקלין|מגורים|אורחים|living|lounge|sal[oó]n|(?<![a-z])sala(?![a-z])|s[eé]jour|wohnzimmer|гостин|פינת ישיבה|לאונג|המתנה|קבלה|reception/i], ['office', /עבודה|משרד|מנהל|הנהלה|מזכיר|אדמיניסט|ישיבות|office|study|estudio|escrit[oó]rio|bureau|arbeitszimmer/i], ['store', /מחסן|מזווה|מזוה|pantry|ארונות|כביסה|שירותים|laundry|lavander[ií]a|lavadero|dep[oó]sito|storage|closet|abstell/i],
    ['big', /חנות|אולם תצוגה|shop|store\b|היכל|תפילה|מדרש|אולם|אודיטור|עזרת|ספרי|סיפרי|חלל כפול|auditor|sanctuary|gallery|library/i], ['lift', /מעלית|elevator|\blift/i], ['steps', /מדרגות|stairs/i], ['hall', /רחבת|רחבה|מסדרון|מבואה|כניסה|הול|פרוזדור|לובי|hall|corridor|entry|foyer|pasillo|circula[cç]|corredor|couloir|entr[eé]e|flur|diele|vest[ií]bulo|коридор|прихож/i], ['master', /הורים|master|principal|su[ií]te/i], ['bed', /חדר|שינה|ילדים|ממ|bed|room|dormitorio|habitaci|rec[aá]mara|quarto|chambre|schlafzimmer|kinderzimmer|zimmer|спальн/i]];
  for (const [t, r] of T) if (r.test(n)) return t;
  return 'other';
}

// ---- wall ends and pieces
const segDist = (px, py, w) => {
  const i = wallInfo(w), s = clamp((px - w.x1) * i.ux + (py - w.y1) * i.uy, 0, i.L);
  return { d: Math.hypot(px - w.x1 - i.ux * s, py - w.y1 - i.uy * s), s, L: i.L };
};
export { segDist };
export function wallExt(plan) { // extension at each end so L corners close; free = no neighbour
  const out = {};
  for (const w of plan.walls) {
    const a = wallInfo(w), e = [0, 0], free = [true, true];
    [[w.x1, w.y1], [w.x2, w.y2]].forEach(([x, y], k) => {
      for (const o of plan.walls) if (o !== w) {
        const q = segDist(x, y, o), b = wallInfo(o), cross = Math.abs(a.ux * b.uy - a.uy * b.ux);
        if (q.d > o.t / 2 + .03) continue;
        free[k] = false;
        if (!(q.s < .06 || q.s > q.L - .06)) continue; const sg = (k ? 1 : -1) * (q.s < q.L / 2 ? 1 : -1), cs = (a.ux * b.ux + a.uy * b.uy) * sg; // turn at the joint: 1 straight on, 0 square
        if (cross > .97) e[k] = Math.max(e[k], o.t / 2); else if (cross > .015) e[k] = Math.max(e[k], clamp((o.t - w.t * cs) / 2 / cross, 0, Math.max(o.t, w.t) * .75));
      }
    });
    out[w.id] = { e0: e[0], e1: e[1], f0: free[0], f1: free[1] };
  }
  return out;
}
export function wallOps(plan, w) {
  const L = wallInfo(w).L;
  return plan.ops.filter(o => o.w === w.id).map(o => ({ o, a: clamp(o.p - o.len / 2, .02, L), b: clamp(o.p + o.len / 2, 0, L - .02), lo: clamp(o.sill, 0, plan.h), hi: clamp(o.head, .3, plan.h) }))
    .filter(q => q.b - q.a > .1).sort((p, q) => p.a - q.a).filter((q, i, A) => !i || q.a >= A[i - 1].b - 1e-6);
}

// ---- raster: rooms, floors, walking
export function raster(plan, fine, pad = 1) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const w of plan.walls) { x0 = Math.min(x0, w.x1, w.x2); x1 = Math.max(x1, w.x1, w.x2); y0 = Math.min(y0, w.y1, w.y2); y1 = Math.max(y1, w.y1, w.y2); }
  if (!plan.walls.length) { x0 = y0 = 0; x1 = y1 = 4; }
  x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const c = fine || (Math.max(x1 - x0, y1 - y0) > 45 ? .1 : .05), nx = Math.ceil((x1 - x0) / c), ny = Math.ceil((y1 - y0) / c), N = nx * ny;
  const solid = new Uint8Array(N), block = new Uint8Array(N), ext = wallExt(plan);
  const paint = (arr, w, a, b, val, extra = 0) => {
    const i = wallInfo(w), ht = Math.max(w.t / 2, c * .8) + extra;
    const P = [[a, -ht], [a, ht], [b, -ht], [b, ht]].map(([s, n]) => [w.x1 + i.ux * s + i.nx * n, w.y1 + i.uy * s + i.ny * n]);
    const ax = Math.max(0, Math.floor((Math.min(...P.map(p => p[0])) - x0) / c)), bx = Math.min(nx - 1, Math.ceil((Math.max(...P.map(p => p[0])) - x0) / c));
    const ay = Math.max(0, Math.floor((Math.min(...P.map(p => p[1])) - y0) / c)), by = Math.min(ny - 1, Math.ceil((Math.max(...P.map(p => p[1])) - y0) / c));
    for (let y = ay; y <= by; y++) for (let x = ax; x <= bx; x++) {
      const px = x0 + (x + .5) * c - w.x1, py = y0 + (y + .5) * c - w.y1, s = px * i.ux + py * i.uy, n = px * i.nx + py * i.ny;
      if (s >= a && s <= b && Math.abs(n) <= ht) arr[y * nx + x] = val;
    }
  };
  for (const w of plan.walls) { const e = ext[w.id], L = wallInfo(w).L; paint(solid, w, -e.e0, L + e.e1, 1); }
  for (const b of plan.boxes || []) if (b.lo < .1 && b.hi > 1.5) for (let y = Math.max(0, Math.round((b.y - y0) / c)); y < Math.min(ny, Math.round((b.y + b.d - y0) / c)); y++) for (let x = Math.max(0, Math.round((b.x - x0) / c)); x < Math.min(nx, Math.round((b.x + b.w - x0) / c)); x++) solid[y * nx + x] = 1;
  block.set(solid);
  for (const w of plan.walls) for (const q of wallOps(plan, w)) if (q.lo < .15 && q.hi > 1.7) paint(block, w, q.a, q.b, 0, c);
  // regions: 0 none, 1 outside, 2.. rooms
  const reg = new Int16Array(N), st = new Int32Array(N); let nr = 1; const cnt = [0, 0];
  const fill = (s, id) => {
    let h = 0, n = 0; st[h++] = s; reg[s] = id;
    while (h) { const k = st[--h]; n++; const x = k % nx, y = (k / nx) | 0;
      if (x > 0 && !solid[k - 1] && !reg[k - 1]) { reg[k - 1] = id; st[h++] = k - 1; } if (x < nx - 1 && !solid[k + 1] && !reg[k + 1]) { reg[k + 1] = id; st[h++] = k + 1; }
      if (y > 0 && !solid[k - nx] && !reg[k - nx]) { reg[k - nx] = id; st[h++] = k - nx; } if (y < ny - 1 && !solid[k + nx] && !reg[k + nx]) { reg[k + nx] = id; st[h++] = k + nx; } }
    return n;
  };
  fill(0, 1);
  for (let k = 0; k < N; k++) if (!solid[k] && !reg[k]) { nr++; const n = fill(k, nr); if (n * c * c < .3) { for (let j = 0; j < N; j++) if (reg[j] === nr) { reg[j] = 0; solid[j] = 1; block[j] = 1; } nr--; } else cnt[nr] = n; }
  // grow rooms under the walls
  const grown = Int16Array.from(reg); let fr = []; for (let k = 0; k < N; k++) if (reg[k]) fr.push(k);
  while (fr.length) { const nx2 = []; for (const k of fr) { const x = k % nx; for (const j of [x > 0 ? k - 1 : -1, x < nx - 1 ? k + 1 : -1, k - nx, k + nx]) if (j >= 0 && j < N && !grown[j]) { grown[j] = grown[k]; nx2.push(j); } } fr = nx2; }
  const R = { x0, y0, c, nx, ny, N, solid, block, reg, grown, nr };
  R.at = (x, y) => { const i = Math.floor((x - x0) / c), j = Math.floor((y - y0) / c); return i < 0 || j < 0 || i >= nx || j >= ny ? -1 : j * nx + i; };
  R.pos = k => [x0 + (k % nx + .5) * c, y0 + (((k / nx) | 0) + .5) * c];
  // rooms (a region may hold several labels: open space)
  R.rooms = [];
  for (let id = 2; id <= nr; id++) {
    const ls = plan.labels.filter(l => { const k = R.at(l.x, l.y); return k >= 0 && reg[k] === id; });
    R.rooms.push({ reg: id, area: cnt[id] * c * c, labels: ls.length ? ls : [{ name: '', x: null, y: null }] });
  }
  const zones = []; R.zone = new Int16Array(N).fill(-1);
  for (const r of R.rooms) { r.z0 = zones.length; for (const l of r.labels) zones.push({ name: l.name, type: roomType(l.name), reg: r.reg, x: l.x, y: l.y, n: 0, open: r.labels.length > 1 }); r.z1 = zones.length; }
  const byReg = {}; for (const r of R.rooms) byReg[r.reg] = r;
  for (let k = 0; k < N; k++) { const r = byReg[reg[k]]; if (!r) continue; let b = r.z0;
    if (r.z1 - r.z0 > 1) { const [x, y] = R.pos(k); let bd = 1e9; for (let z = r.z0; z < r.z1; z++) { const d = Math.hypot(x - zones[z].x, y - zones[z].y); if (d < bd) { bd = d; b = z; } } }
    R.zone[k] = b; zones[b].n++; }
  const dist = distance(R, k => reg[k] < 2);
  zones.forEach((z, i) => { let b = -1, bd = -1, sx = 0, sy = 0; for (let k = 0; k < N; k++) if (R.zone[k] === i) { const p = R.pos(k); sx += p[0]; sy += p[1]; if (dist[k] > bd) { bd = dist[k]; b = k; } }
    z.area = z.n * c * c; const m = [sx / (z.n || 1), sy / (z.n || 1)], mk = R.at(...m); z.c = mk >= 0 && R.zone[mk] === i && dist[mk] > .5 * bd ? m : (b >= 0 ? R.pos(b) : m); if (!z.name) z.name = z.area < 2.2 ? 'גומחה' : 'חדר'; if (z.type === 'other' && z.area >= 7) z.type = 'bed'; });
  R.zones = zones; R.dist0 = dist;
  return R;
}
export function distance(R, isWall) { // chamfer distance in metres
  const { nx, ny, N, c } = R, d = new Float32Array(N), a = c, b = c * 1.4142;
  for (let k = 0; k < N; k++) d[k] = isWall(k) ? 0 : 1e6;
  for (let y = 0, k = 0; y < ny; y++) for (let x = 0; x < nx; x++, k++) { let v = d[k]; if (x) v = Math.min(v, d[k - 1] + a); if (y) { v = Math.min(v, d[k - nx] + a); if (x) v = Math.min(v, d[k - nx - 1] + b); if (x < nx - 1) v = Math.min(v, d[k - nx + 1] + b); } d[k] = v; }
  for (let y = ny - 1, k = N - 1; y >= 0; y--) for (let x = nx - 1; x >= 0; x--, k--) { let v = d[k]; if (x < nx - 1) v = Math.min(v, d[k + 1] + a); if (y < ny - 1) { v = Math.min(v, d[k + nx] + a); if (x < nx - 1) v = Math.min(v, d[k + nx + 1] + b); if (x) v = Math.min(v, d[k + nx - 1] + b); } d[k] = v; }
  return d;
}
export function findPath(R, clear, from, to, rad = .24) { // A* keeping away from walls
  const { nx, N, c } = R; let s = R.at(...from), g = R.at(...to); if (s < 0 || g < 0) return null;
  const near = k0 => { if (clear[k0] > rad) return k0; let b = -1, bd = 1e9; const [x, y] = R.pos(k0); for (let k = 0; k < N; k++) if (clear[k] > rad) { const p = R.pos(k), d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; b = k; } } return bd < 2 ? b : -1; };
  s = near(s); g = near(g); if (s < 0 || g < 0) return null;
  const G = new Float32Array(N).fill(1e9), P = new Int32Array(N).fill(-1), heap = [[0, s]], gx = g % nx, gy = (g / nx) | 0; G[s] = 0;
  const push = e => { let i = heap.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= e[0]) break; heap[i] = heap[p]; i = p; } heap[i] = e; };
  const pop = () => { const r = heap[0], e = heap.pop(); if (heap.length) { let i = 0; for (;;) { let j = 2 * i + 1; if (j >= heap.length) break; if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0]) j++; if (heap[j][0] >= e[0]) break; heap[i] = heap[j]; i = j; } heap[i] = e; } return r; };
  const D = [[1, 1], [-1, 1], [nx, 1], [-nx, 1], [nx + 1, 1.414], [nx - 1, 1.414], [-nx + 1, 1.414], [-nx - 1, 1.414]];
  const seen = new Uint8Array(N);
  while (heap.length) { const k = pop()[1]; if (seen[k]) continue; seen[k] = 1; if (k === g) break;
    for (const [o, w] of D) { const j = k + o; if (j < 0 || j >= N || clear[j] <= rad || seen[j]) continue; const v = G[k] + w * c * (1 + 1.6 * Math.max(0, .75 - clear[j]) / .5);
      if (v < G[j]) { G[j] = v; P[j] = k; push([v + Math.hypot(j % nx - gx, ((j / nx) | 0) - gy) * c, j]); } } }
  if (!seen[g]) return null;
  let path = []; for (let k = g; k >= 0; k = P[k]) path.push(R.pos(k)); path.reverse();
  path = path.filter((_, i) => i % 4 === 0 || i === path.length - 1);
  // round the corners, but never closer to a wall than allowed
  for (let n = 0; n < 14; n++) path = path.map((p, i) => { if (!i || i === path.length - 1) return p; const q = [(path[i - 1][0] + 2 * p[0] + path[i + 1][0]) / 4, (path[i - 1][1] + 2 * p[1] + path[i + 1][1]) / 4], k = R.at(...q), k0 = R.at(...p); return k >= 0 && (clear[k] > rad + .02 || k0 < 0 || clear[k] >= clear[k0]) ? q : p; });
  return path;
}

// ---- joining walls that nearly meet
export function joinEnds(walls, tol) {
  const src = walls.map(w => ({ ...w }));
  walls.forEach((w, n) => { const i = wallInfo(src[n]);
    for (const k of [0, 1]) { const x = k ? src[n].x2 : src[n].x1, y = k ? src[n].y2 : src[n].y1; let best = null, bd = 1e9;
      src.forEach((o, m) => { if (m === n) return; const j = wallInfo(o), cr = i.ux * j.uy - i.uy * j.ux; if (Math.abs(cr) < .25) return;
        const s = ((o.x1 - x) * j.uy - (o.y1 - y) * j.ux) / cr, X = x + i.ux * s, Y = y + i.uy * s, al = (X - o.x1) * j.ux + (Y - o.y1) * j.uy;
        const lim = tol + o.t / 2 + w.t / 2; if (al < -lim || al > j.L + lim || Math.abs(s) > lim) return; if (Math.abs(s) < bd) { bd = Math.abs(s); best = [X, Y]; } });
      if (best) { if (k) { w.x2 = best[0]; w.y2 = best[1]; } else { w.x1 = best[0]; w.y1 = best[1]; } } } });
  return walls.filter(w => Math.hypot(w.x2 - w.x1, w.y2 - w.y1) > .08);
}
export function normalise(plan) { // move origin to the corner
  if (!plan.walls.length) return plan; let x0 = 1e9, y0 = 1e9; for (const w of plan.walls) { x0 = Math.min(x0, w.x1, w.x2); y0 = Math.min(y0, w.y1, w.y2); }
  for (const w of plan.walls) { w.x1 -= x0; w.x2 -= x0; w.y1 -= y0; w.y2 -= y0; } for (const l of [...plan.labels, ...(plan.boxes || []), ...(plan.items || [])]) { l.x -= x0; l.y -= y0; } plan.off = [x0, y0]; return plan;
}

// ---- DXF
export function parseDXF(txt) {
  const L = txt.split(/\r\n|\r|\n/), P = []; for (let i = 0; i + 1 < L.length; i += 2) P.push([parseInt(L[i], 10), L[i + 1].trim()]);
  if (!P.some(p => p[0] === 0 && p[1] === 'SECTION')) throw new Error('not-dxf');
  let units = 0, i = 0; const blocks = {}, ents = [];
  for (let k = 0; k < P.length; k++) if (P[k][0] === 9 && P[k][1] === '$INSUNITS') { units = +P[k + 1][1]; break; }
  const readEnts = (out, stop) => { let poly = null;
    while (i < P.length) { if (P[i][0] !== 0) { i++; continue; } const type = P[i][1]; if (stop.includes(type)) return; i++; const g = []; while (i < P.length && P[i][0] !== 0) g.push(P[i++]);
      const f = (c, d = 0) => { const q = g.find(p => p[0] === c); return q ? parseFloat(q[1]) : d; }, s = c => (g.find(p => p[0] === c) || [0, ''])[1], e = { type, layer: s(8) || '0' };
      if (type === 'LINE') out.push({ ...e, pts: [[f(10), f(20)], [f(11), f(21)]] });
      else if (type === 'LWPOLYLINE') { const pts = []; for (const [c, v] of g) if (c === 10) pts.push([+v, 0]); else if (c === 20 && pts.length) pts[pts.length - 1][1] = +v; out.push({ ...e, pts, closed: f(70) & 1 }); }
      else if (type === 'POLYLINE') { poly = { ...e, type: 'LWPOLYLINE', pts: [], closed: f(70) & 1 }; out.push(poly); }
      else if (type === 'VERTEX' && poly) poly.pts.push([f(10), f(20)]); else if (type === 'SEQEND') poly = null;
      else if (type === 'ARC') out.push({ ...e, c: [f(10), f(20)], r: f(40), a0: f(50), a1: f(51) });
      else if (type === 'INSERT') out.push({ ...e, name: s(2), p: [f(10), f(20)], sx: f(41, 1), sy: f(42, 1), rot: f(50) * Math.PI / 180 });
      else if (type === 'TEXT' || type === 'MTEXT') out.push({ ...e, type: 'TEXT', p: type === 'TEXT' && g.some(q => q[0] === 11) && f(72) ? [f(11), f(21)] : [f(10), f(20)], text: g.filter(q => q[0] === 3 || q[0] === 1).map(q => q[1]).join('') });
    } };
  while (i < P.length) { if (P[i][0] === 2 && P[i][1] === 'BLOCKS') { i++;
      while (i < P.length && !(P[i][0] === 0 && P[i][1] === 'ENDSEC')) { if (P[i][0] === 0 && P[i][1] === 'BLOCK') { i++; let nm = '', b = [0, 0]; while (P[i] && P[i][0] !== 0) { if (P[i][0] === 2) nm = P[i][1]; if (P[i][0] === 10) b[0] = +P[i][1]; if (P[i][0] === 20) b[1] = +P[i][1]; i++; } const a = []; readEnts(a, ['ENDBLK', 'ENDSEC']); blocks[nm] = { b, a }; } else i++; } }
    else if (P[i][0] === 2 && P[i][1] === 'ENTITIES' && P[i - 1][1] === 'SECTION') { i++; readEnts(ents, ['ENDSEC']); } else i++; }
  // flatten inserts
  const flat = { segs: [], arcs: [], texts: [], ins: [] };
  const uni = t => t.replace(/\\U\+([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\P/g, ' ').replace(/\\[A-Za-z][^;\\]*;/g, '').replace(/[{}]/g, '').replace(/%%./g, '').trim();
  const walk = (list, T, layer, blk, d) => { for (const e of list) { const la = e.layer === '0' && layer ? layer : e.layer;
      if (e.pts) { const q = e.pts.map(T); for (let k = 1; k < q.length; k++) flat.segs.push({ a: q[k - 1], b: q[k], layer: la, blk }); if (e.closed && q.length > 2) flat.segs.push({ a: q[q.length - 1], b: q[0], layer: la, blk }); }
      else if (e.type === 'ARC') { const c = T(e.c), r = T([e.c[0] + e.r, e.c[1]]); let sw = e.a1 - e.a0; if (sw < 0) sw += 360; const m = a => T([e.c[0] + e.r * Math.cos(a * Math.PI / 180), e.c[1] + e.r * Math.sin(a * Math.PI / 180)]); flat.arcs.push({ c, r: Math.hypot(r[0] - c[0], r[1] - c[1]), sw, p0: m(e.a0), p1: m(e.a0 + sw), layer: la, blk }); }
      else if (e.type === 'TEXT') flat.texts.push({ p: T(e.p), text: uni(e.text), layer: la });
      else if (e.type === 'INSERT' && blocks[e.name] && d < 6) { const B = blocks[e.name], co = Math.cos(e.rot), si = Math.sin(e.rot); const T2 = p => { const x = (p[0] - B.b[0]) * e.sx, y = (p[1] - B.b[1]) * e.sy; return T([e.p[0] + x * co - y * si, e.p[1] + x * si + y * co]); }; flat.ins.push({ p: T(e.p), name: e.name, layer: la }); walk(B.a, T2, la, blk || e.name, d + 1); } } };
  walk(ents, p => p, '', '', 0);
  if (!flat.segs.length) throw new Error('empty-dxf');
  let f = { 1: .0254, 2: .3048, 4: .001, 5: .01, 6: 1, 14: .1 }[units];
  let a = 1e18, b = -1e18; for (const s of flat.segs) for (const p of [s.a, s.b]) { a = Math.min(a, p[0]); b = Math.max(b, p[0]); }
  const span = b - a, guess = span > 3000 ? .001 : span > 200 ? .01 : 1; let guessed = false; if (!f || span * f < 1.5 || span * f > 400) { f = guess; guessed = true; }
  const S = p => [p[0] * f, -p[1] * f];
  for (const s of flat.segs) { s.a = S(s.a); s.b = S(s.b); } for (const s of flat.arcs) { s.c = S(s.c); s.p0 = S(s.p0); s.p1 = S(s.p1); s.r *= f; } for (const s of flat.texts) s.p = S(s.p); for (const s of flat.ins) s.p = S(s.p);
  const cnt = {}; for (const s of flat.segs) cnt[s.layer] = (cnt[s.layer] || 0) + 1;
  const isWall = n => /wall|קיר|muro|mur\b|wand|kir/i.test(n) && !/hatch|patt|text|dim/i.test(n);
  const names = Object.keys(cnt).sort((p, q) => cnt[q] - cnt[p]), hit = names.filter(isWall);
  return { ...flat, unit: f, guessed, layers: names.map(n => ({ name: n, n: cnt[n], on: hit.length ? isWall(n) : !/dim|text|furn|hatch|ריהוט|מידות|טקסט|defpoints|door|win|דלת|חלון/i.test(n) })), found: hit.length > 0 };
}
export function wallsFromLines(D, layerNames, name) {
  const on = new Set(layerNames), segs = [];
  for (const s of D.segs) if (on.has(s.layer)) { const dx = s.b[0] - s.a[0], dy = s.b[1] - s.a[1], L = Math.hypot(dx, dy); if (L < .04) continue; let a = Math.atan2(dy, dx); if (a < -1e-4) a += Math.PI; if (a >= Math.PI - 1e-4) a -= Math.PI; a = Math.abs(a) < 1e-4 ? 0 : a;
    const ux = Math.cos(a), uy = Math.sin(a), s0 = s.a[0] * ux + s.a[1] * uy, s1 = s.b[0] * ux + s.b[1] * uy; segs.push({ a, ux, uy, off: -s.a[0] * uy + s.a[1] * ux, s0: Math.min(s0, s1), s1: Math.max(s0, s1) }); }
  // group by direction, then pair neighbouring parallel lines
  const groups = []; for (const s of segs) { let g = groups.find(g => Math.abs(g.a - s.a) < .006 || Math.abs(Math.abs(g.a - s.a) - Math.PI) < .006); if (!g) groups.push(g = { a: s.a, ux: s.ux, uy: s.uy, s: [] }); const m = (s.s0 + s.s1) / 2, fl = g.ux * s.ux + g.uy * s.uy < 0 ? -1 : 1; g.s.push({ off: s.off * fl, s0: fl > 0 ? s.s0 : -s.s1, s1: fl > 0 ? s.s1 : -s.s0 }); }
  const merge = (A, eo, gap) => { A.sort((p, q) => p.off - q.off || p.s0 - q.s0); const lines = []; for (const s of A) { let l = lines.find(l => Math.abs(l.off - s.off) < eo); if (!l) lines.push(l = { off: s.off, r: [] }); l.r.push([s.s0, s.s1]); }
    for (const l of lines) { l.r.sort((p, q) => p[0] - q[0]); const o = []; for (const r of l.r) { const z = o[o.length - 1]; if (z && r[0] <= z[1] + gap) z[1] = Math.max(z[1], r[1]); else o.push([...r]); } l.r = o; } return lines; };
  const walls = [];
  for (const g of groups) { const lines = merge(g.s, .004, .004), pieces = [];
    for (let i = 0; i < lines.length; i++) { let free = lines[i].r.map(r => [...r]);
      for (let j = i + 1; j < lines.length && lines[j].off - lines[i].off <= .46; j++) { const t = lines[j].off - lines[i].off, next = [];
        for (const f of free) { let rest = [f]; for (const r of lines[j].r) { const nr = []; for (const q of rest) { const a = Math.max(q[0], r[0]), b = Math.min(q[1], r[1]); if (b - a > .03) { if (t >= .055 && b - a > .05) pieces.push({ off: (lines[i].off + lines[j].off) / 2, t, s0: a, s1: b }); if (a - q[0] > .02) nr.push([q[0], a]); if (q[1] - b > .02) nr.push([b, q[1]]); } else nr.push(q); } rest = nr; } next.push(...rest); }
        free = next; if (!free.length) break; } }
    // the short sides of stubs are not walls
    g.pieces = pieces.filter(p => p.s1 - p.s0 > p.t * .55 || p.s1 - p.s0 > .3); }
  let single = false;
  if (!groups.some(g => g.pieces.length)) { single = true; for (const g of groups) g.pieces = merge(g.s, .02, .01).flatMap(l => l.r.map(r => ({ off: l.off, t: .15, s0: r[0], s1: r[1] }))).filter(p => p.s1 - p.s0 > .3); }
  const ops = [], doorish = n => /door|דלת/i.test(n || ''), winish = n => /win|glaz|חלון|glass|זכוכית/i.test(n || '');
  for (const g of groups) { const A = g.pieces.sort((p, q) => p.off - q.off || p.s0 - q.s0), used = new Set(); const xy = (s, o) => [s * g.ux - o * g.uy, s * g.uy + o * g.ux], loc = p => [p[0] * g.ux + p[1] * g.uy, -p[0] * g.uy + p[1] * g.ux];
    for (const p of A) { if (used.has(p)) continue; used.add(p); const run = [p]; let cur = { ...p }; const O = [];
      const cand = A.filter(q => !used.has(q) && Math.abs(q.off - p.off) < .035 && Math.abs(q.t - p.t) < .035).sort((a, b) => a.s0 - b.s0);
      for (const q of cand) { const gap = q.s0 - cur.s1; if (q.s1 <= cur.s1 + .01) { used.add(q); continue; } if (gap <= .02) { cur.s1 = q.s1; used.add(q); continue; } if (gap > 6.5) break;
        const a = cur.s1, b = q.s0, near = (pt, m) => { const [s, o] = loc(pt); return s > a - m && s < b + m && Math.abs(o - p.off) < p.t / 2 + m; };
        const arc = D.arcs.find(r => r.r > .45 && r.r < 1.6 && r.sw > 40 && r.sw < 125 && near(r.c, .15) && (near(r.p0, .15) || near(r.p1, .15)));
        const din = D.ins.some(r => doorish(r.name + r.layer) && near(r.p, .1)); const wl = D.segs.filter(s => near([(s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2], 0) && Math.abs(loc(s.a)[1] - loc(s.b)[1]) < .02 && Math.abs(loc(s.a)[0] - loc(s.b)[0]) > gap * .4);
        const win = wl.some(s => winish(s.layer + s.blk)) || D.ins.some(r => winish(r.name + r.layer) && near(r.p, .1)) || (wl.length >= 1 && !arc && !din);
        let type = arc || (din && gap < 1.5) ? 'door' : win ? 'window' : null; const cross = groups.some(h => h !== g && h.pieces.some(w => { const m = xy((a + b) / 2, p.off), o = -m[0] * h.uy + m[1] * h.ux, s = m[0] * h.ux + m[1] * h.uy; return Math.abs(o - w.off) < w.t / 2 + .02 && s > w.s0 - .3 && s < w.s1 + .3 && Math.abs(w.t - gap) < .08; }));
        if (!type && gap <= .5 && (cross || gap < .3)) { cur.s1 = q.s1; used.add(q); continue; }
        if (!type && gap > .55 && gap <= 1.3) type = 'open'; if (!type) break;
        const d = opDefaults(type === 'window' && gap > 2.3 ? 'slide' : type); let flip = false, side = false; if (arc) { const h = loc(arc.c)[0], e = loc(Math.abs(loc(arc.p0)[1] - p.off) > Math.abs(loc(arc.p1)[1] - p.off) ? arc.p0 : arc.p1); flip = h > (a + b) / 2; side = e[1] > p.off; }
        O.push({ s: (a + b) / 2, len: gap, type: type === 'window' && gap > 2.3 ? 'slide' : type, sill: d.sill, head: d.head, flip, side }); cur.s1 = q.s1; used.add(q); }
      if (cur.s1 - cur.s0 < .12) continue; const s = xy(cur.s0, p.off), e = xy(cur.s1, p.off), id = uid(); walls.push({ id, x1: s[0], y1: s[1], x2: e[0], y2: e[1], t: Math.round(p.t * 1000) / 1000, _s: cur.s0, _g: g }); for (const o of O) ops.push({ id: uid(), w: id, s: o.s, len: o.len, type: o.type, sill: o.sill, head: o.head, flip: o.flip, side: o.side }); } }
  const J = joinEnds(walls, .12);
  for (const o of ops) { const w = J.find(w => w.id === o.w); if (w) o.p = o.s - (w.x1 * w._g.ux + w.y1 * w._g.uy); }
  const labels = D.texts.filter(t => t.text.length > 1 && t.text.length < 30 && !/^[\d.,\s+±x×*m'"%-]+$/.test(t.text) && roomType(t.text) !== 'other').map(t => ({ x: t.p[0], y: t.p[1], name: t.text }));
  J.forEach(w => { delete w._s; delete w._g; });
  // keep the main cluster, drop title blocks and details far away
  const plan = normalise(sampleClean({ name, walls: J, ops, labels })); plan.single = single; return plan;
}

// ---- picture of a plan: pull each wall onto the real dark band
export function refineWalls(walls, img) { // px coordinates, img = {w,h,d:Uint8 darkness}
  for (const w of walls) { const hor = Math.abs(w.y2 - w.y1) < Math.abs(w.x2 - w.x1) * .06, ver = Math.abs(w.x2 - w.x1) < Math.abs(w.y2 - w.y1) * .06; if (!hor && !ver) continue;
    const mid = hor ? (w.y1 + w.y2) / 2 : (w.x1 + w.x2) / 2, a = Math.round(hor ? Math.min(w.x1, w.x2) : Math.min(w.y1, w.y2)), b = Math.round(hor ? Math.max(w.x1, w.x2) : Math.max(w.y1, w.y2));
    const R = Math.round(Math.max(12, w.t * 1.6)), M = Math.round(mid), prof = new Float32Array(2 * R + 1);
    for (let k = -R; k <= R; k++) { let s = 0, n = 0; for (let q = a + 3; q < b - 3; q += 2) { const x = hor ? q : M + k, y = hor ? M + k : q; if (x < 0 || y < 0 || x >= img.w || y >= img.h) continue; s += img.d[y * img.w + x]; n++; } prof[k + R] = n ? s / n / 255 : 0; }
    const P = k => prof[clamp(k + R, 0, 2 * R)]; let best = -1, bc = 0, bt = w.t;
    for (let e0 = -R + 2; e0 < R - 2; e0++) for (let e1 = e0 + 2; e1 < R - 1 && e1 - e0 < w.t * 2.2 + 4; e1++) { const t = e1 - e0 + 1, c = (e0 + e1) / 2; const sc = P(e0) + P(e1) - P(e0 - 2) - P(e1 + 2) - Math.abs(c) * .012 - Math.abs(t - w.t) * .015; if (sc > best) { best = sc; bc = c; bt = t; } }
    const v = best > .25 ? M + bc + .5 : mid; if (best > .25) w.t = bt; if (hor) w.y1 = w.y2 = v; else w.x1 = w.x2 = v; }
  return walls;
}
export function planFromPixels(J, img, name) {
  let W = (Array.isArray(J.walls) ? J.walls : []).map(w => ({ id: uid(), x1: +w.x1, y1: +w.y1, x2: +w.x2, y2: +w.y2, t: clamp(+w.t || 8, 2, 80) })).filter(w => [w.x1, w.y1, w.x2, w.y2].every(Number.isFinite) && Math.hypot(w.x2 - w.x1, w.y2 - w.y1) > 6);
  if (W.length < 3) throw new Error('no-walls'); if (img) refineWalls(W, img);
  const mt = W.map(w => w.t).sort((a, b) => a - b)[W.length >> 1]; W = joinEnds(W, mt * 1.2);
  const dims = (J.dimensions || []).map(d => ({ px: Math.hypot(d.x2 - d.x1, d.y2 - d.y1), m: +d.meters })).filter(d => d.px > 20 && d.m > .3 && d.m < 100), r = dims.map(d => d.m / d.px).sort((a, b) => a - b);
  let doors = (J.openings || []).filter(o => o.type === 'door').map(o => Math.hypot(o.x2 - o.x1, o.y2 - o.y1)).filter(v => v > 4).sort((a, b) => a - b);
  let sc, from; if (r.length) { sc = r[r.length >> 1]; from = 'dims'; } else if (doors.length) { sc = .85 / doors[doors.length >> 1]; from = 'door'; } else { sc = .2 / mt; from = 'wall'; }
  const good = r.filter(v => Math.abs(v / sc - 1) < .04).length;
  for (const w of W) for (const k of ['x1', 'y1', 'x2', 'y2', 't']) w[k] *= sc; W.forEach(w => w.t = clamp(Math.round(w.t * 100) / 100, .07, .6));
  const ops = []; for (const o of J.openings || []) { const mx = (o.x1 + o.x2) / 2 * sc, my = (o.y1 + o.y2) / 2 * sc; let b = null, bd = 1e9; for (const w of W) { const q = segDist(mx, my, w); if (q.d < bd) { bd = q.d; b = { w, s: q.s }; } } if (!b || !(bd < .5)) continue;
    const type = ['door', 'window', 'slide', 'open'].includes(o.type) ? o.type : 'door', d = opDefaults(type), i = wallInfo(b.w); let flip = false, side = false; if (o.hinge) flip = (o.hinge[0] * sc - b.w.x1) * i.ux + (o.hinge[1] * sc - b.w.y1) * i.uy > b.s; if (o.swing) side = (o.swing[0] * sc - b.w.x1) * i.nx + (o.swing[1] * sc - b.w.y1) * i.ny > 0;
    ops.push({ id: uid(), w: b.w.id, p: b.s, len: clamp(Math.hypot(o.x2 - o.x1, o.y2 - o.y1) * sc, .4, 8), type, sill: d.sill, head: d.head, flip, side }); }
  const plan = normalise(sampleClean({ name, walls: W, ops, labels: (J.rooms || []).map(r => ({ x: r.x * sc, y: r.y * sc, name: r.name })) }));
  plan.scale = { sc, from, good, n: r.length }; return plan;
}
