// Additions to the plan reader: drawing units, DWG import, scan tracing, client links.
// Readable source; app-*.js imports it as an ES module.
const hyp = Math.hypot;
const med = (a) => (a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : 0);

/* ---------- units ---------- */
// span: drawing width/height of the walls, arcs: radii of quarter arcs (door swings)
export function pickUnit({ span, arcs, declared, imperial }) {
  const U = { 1: 0.0254, 2: 0.3048, 4: 0.001, 5: 0.01, 6: 1, 14: 0.1 };
  const said = U[declared] || 0;
  let best = null;
  for (const u of [0.001, 0.01, 1, 0.0254, 0.3048, 0.1]) {
    let s = 0;
    const L = (typeof span === 'function' ? span(u) : span) * u;
    s += L >= 4 && L <= 90 ? 2 : L >= 2 && L <= 400 ? 0.5 : -5;
    if (arcs.length) {
      const ok = arcs.filter((r) => r * u > 0.55 && r * u < 1.3).length / arcs.length;
      const m = med(arcs) * u;
      s += ok * 4 + (m > 0.65 && m < 1.05 ? 1 : 0);
    }
    if (u === said) s += 2.5;
    if (u === 0.0254 || u === 0.3048) s += imperial ? 1 : u === said ? 0 : -1.5;
    if (u === 0.1 && u !== said) s -= 2;
    if (!best || s > best.s) best = { u, s };
  }
  const agree = arcs.length > 1 && arcs.filter((r) => r * best.u > 0.55 && r * best.u < 1.3).length >= arcs.length / 2;
  return { unit: best.u, guessed: best.u !== said && !agree, changed: !!said && best.u !== said };
}

export function extent(plan) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (const w of plan.walls) {
    const L = Math.hypot(w.x2 - w.x1, w.y2 - w.y1) || 1, nx = (Math.abs(w.y2 - w.y1) / L) * w.t / 2, ny = (Math.abs(w.x2 - w.x1) / L) * w.t / 2;
    a = Math.min(a, w.x1 - nx, w.x2 - nx); c = Math.max(c, w.x1 + nx, w.x2 + nx); b = Math.min(b, w.y1 - ny, w.y2 - ny); d = Math.max(d, w.y1 + ny, w.y2 + ny);
  }
  return c < a ? [0, 0] : [c - a, d - b];
}
// null when the measurements look like a real building, otherwise a reason
export function implausible(plan) {
  const [w, h] = extent(plan), big = Math.max(w, h), small = Math.min(w, h);
  if (big > 250 || big < 2 || small < 0.8) return "size";
  const doors = plan.ops.filter((o) => o.type === "door").map((o) => o.len);
  if (doors.length >= 2 && (med(doors) < 0.45 || med(doors) > 1.9)) return "doors";
  return null;
}

// text of a DXF: older files are in the Windows code page, newer ones in UTF-8. Decoded once, because these files are large.
export function text(b) { const head = new TextDecoder("latin1").decode(b.slice(0, 6000)); if (/ANSI_1255/i.test(head) && !/AC10(2[1-9]|3\d)/.test(head)) { const t = new TextDecoder("windows-1255").decode(b); if (!/\u05f3[\u0090-\u00aa\u2019-\u2122]/.test(t.slice(0, 4e6)) || !new TextDecoder().decode(b.slice(0, 3e6)).match(/[\u05d0-\u05ea]{3}/)) return t; }
  const t = new TextDecoder().decode(b); return t.includes("\ufffd") ? new TextDecoder("windows-1255").decode(b) : t; }

/* ---------- DWG ---------- */
export function dwgToDxf(buffer) {
  const head = new TextDecoder("latin1").decode(new Uint8Array(buffer, 0, Math.min(200, buffer.byteLength)));
  if (/SECTION/.test(head)) return Promise.resolve(new Uint8Array(buffer)); // DXF saved with a .dwg name
  if (!/^AC1/.test(head)) return Promise.reject(new Error("dwg-format"));
  return new Promise((ok, no) => {
    const w = new Worker(new URL("dwg/worker.js", new URL(location.pathname.replace(/\/?(index\.html)?$/, "/"), location.href)), { type: "module" });
    const end = (f, v) => (clearTimeout(t), w.terminate(), f(v));
    const t = setTimeout(() => end(no, new Error("dwg-timeout")), 90000);
    w.onmessage = (e) => (e.data.dxf ? end(ok, new Uint8Array(e.data.dxf)) : end(no, new Error("dwg-read")));
    w.onerror = () => end(no, new Error("dwg-read"));
    w.postMessage(buffer, [buffer]);
  });
}

/* ---------- scans ---------- */
function gray(cv) {
  const d = cv.getContext("2d").getImageData(0, 0, cv.width, cv.height).data, g = new Uint8Array(cv.width * cv.height);
  for (let i = 0; i < g.length; i++) g[i] = d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11;
  return g;
}
function binar(g, W, H) {
  const I = new Float64Array((W + 1) * (H + 1)), r = Math.round(Math.max(W, H) / 14), b = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0, s = 0; x < W; x++) { s += g[y * W + x]; I[(y + 1) * (W + 1) + x + 1] = I[y * (W + 1) + x + 1] + s; }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const x0 = Math.max(0, x - r), x1 = Math.min(W, x + r), y0 = Math.max(0, y - r), y1 = Math.min(H, y + r);
    const m = (I[y1 * (W + 1) + x1] - I[y0 * (W + 1) + x1] - I[y1 * (W + 1) + x0] + I[y0 * (W + 1) + x0]) / ((x1 - x0) * (y1 - y0));
    b[y * W + x] = g[y * W + x] < m * 0.82 && g[y * W + x] < 190 ? 1 : 0;
  }
  return b;
}
// skew angle in degrees that makes the ink rows sharpest
function skew(b, W, H) {
  const P = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (b[y * W + x]) P.push(x, y);
  const step = 2 * ([1, 3, 7, 13, 29, 53].find((n) => P.length / n < 240000) || 101);
  const score = (a) => {
    const t = Math.tan((a * Math.PI) / 180), h = new Float64Array(H + W), v = new Float64Array(H + W);
    for (let i = 0; i < P.length; i += step) { h[Math.round(P[i + 1] - P[i] * t + W / 2)]++; v[Math.round(P[i] + P[i + 1] * t)]++; }
    let s = 0;
    for (let i = 0; i < h.length; i++) s += h[i] * h[i] + (v[i] || 0) * (v[i] || 0);
    return s;
  };
  let a = 0, best = score(0) * 1.01;
  for (const [span, d] of [[5, 0.25], [0.3, 0.05]]) { const c = a; for (let q = c - span; q <= c + span; q += d) { const s = score(q); if (s > best) (best = s), (a = q); } }
  return a;
}
// straight horizontal bars: {c0,c1 (across), s,e (along)}
function bars(b, W, H, h, min, gap) {
  const n = h ? H : W, m = h ? W : H, at = h ? (l, i) => b[l * W + i] : (l, i) => b[i * W + l];
  const open = [], done = [];
  for (let l = 0; l <= n; l++) {
    const R = [];
    if (l < n) for (let i = 0, s = -1, z = 0; i <= m; i++) {
      if (i < m && at(l, i)) { if (s < 0) s = i; z = 0; }
      else if (s >= 0 && (++z > gap || i === m)) { const e = i - z + 1; if (e - s >= min) R.push([s, e]); s = -1; z = 0; }
    }
    for (let k = open.length - 1; k >= 0; k--) {
      const o = open[k], j = R.findIndex((r) => !r.u && Math.min(r[1], o.e) - Math.max(r[0], o.s) > 0.8 * Math.max(r[1] - r[0], o.e - o.s));
      if (j >= 0) { const r = R[j]; r.u = 1; o.c1 = l + 1; o.S.push(r[0]); o.E.push(r[1]); o.s = med(o.S); o.e = med(o.E); }
      else (open.splice(k, 1), done.push(o));
    }
    for (const r of R) if (!r.u) open.push({ h, c0: l, c1: l + 1, s: r[0], e: r[1], S: [r[0]], E: [r[1]] });
  }
  return done;
}
// draws the wall, door and window layers of a vector plan and traces the picture
export function redraw(n, k, kind) {
  const hasW = n.paths.some((p) => kind(p.layer).wall);
  const P = n.paths.filter((p) => { const c = kind(p.layer); return p.pts.length > 1 && !c.dim && !c.text && !c.grid && !c.hatch && (hasW ? c.wall || c.door || c.win || c.col : !c.furn && !c.san && !c.site); });
  const main = P.filter((p) => !hasW || kind(p.layer).wall).flatMap((p) => p.pts);
  if (main.length < 8) return null;
  let x0 = 1e18, y0 = 1e18, x1 = -1e18, y1 = -1e18;
  for (const q of main) (x0 = Math.min(x0, q[0])), (x1 = Math.max(x1, q[0])), (y0 = Math.min(y0, q[1])), (y1 = Math.max(y1, q[1]));
  const m = 60, s = 2280 / Math.max(x1 - x0, y1 - y0), cv = document.createElement("canvas");
  cv.width = Math.ceil((x1 - x0) * s) + 2 * m; cv.height = Math.ceil((y1 - y0) * s) + 2 * m;
  const c = cv.getContext("2d", { willReadFrequently: true });
  c.fillStyle = "#fff"; c.fillRect(0, 0, cv.width, cv.height); c.fillStyle = c.strokeStyle = "#000"; c.lineWidth = 2;
  for (const p of P) {
    c.beginPath(); p.pts.forEach((q, i) => c[i ? "lineTo" : "moveTo"]((q[0] - x0) * s + m, (q[1] - y0) * s + m));
    if (p.closed) c.closePath();
    if (p.fill && p.fc === "solid" && kind(p.layer).wall && p.pts.length < 9) c.fill();
    c.stroke();
  }
  const z = traceScan(cv, true);
  if (!z) return null;
  const T = (t) => ({ ...t, x: (t.x - x0) * s + m, y: (t.y - y0) * s + m, cx: (t.cx - x0) * s + m, cy: (t.cy - y0) * s + m, h: t.h * s, w: t.w * s });
  return { ...z.vec, texts: n.texts.map(T), unit: k / s };
}
/** Canvas of a scanned plan -> the same vector structure the PDF reader produces, or null. */
export function traceScan(src, flat, dbl) {
  let W, H, cv = document.createElement("canvas");
  const f = Math.min(1.6, 2400 / Math.max(src.width, src.height));
  W = cv.width = Math.round(src.width * f); H = cv.height = Math.round(src.height * f);
  const c = cv.getContext("2d", { willReadFrequently: true });
  c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.imageSmoothingQuality = "high"; c.drawImage(src, 0, 0, W, H);
  let b = binar(gray(cv), W, H);
  const a = flat ? 0 : skew(b, W, H);
  if (Math.abs(a) > 0.08) {
    const q = document.createElement("canvas"); q.width = W; q.height = H;
    const x = q.getContext("2d", { willReadFrequently: true });
    x.fillStyle = "#fff"; x.fillRect(0, 0, W, H); x.translate(W / 2, H / 2); x.rotate((-a * Math.PI) / 180); x.drawImage(cv, -W / 2, -H / 2);
    cv = q; b = binar(gray(cv), W, H);
  }
  const big = Math.max(W, H), min = Math.round(big * 0.011);
  const B = [...bars(b, W, H, true, min, 2), ...bars(b, W, H, false, min, 2)].filter((o) => o.e - o.s > 1.3 * (o.c1 - o.c0));
  const th = B.filter((o) => o.e - o.s > big * 0.02).map((o) => o.c1 - o.c0).sort((p, q) => p - q), pen = Math.max(1, th[Math.floor(th.length * 0.2)] || 2);
  let solid = B.filter((o) => !dbl && o.c1 - o.c0 >= Math.max(5, 2.1 * pen) && o.c1 - o.c0 < big * 0.04);
  const len = (l) => l.reduce((s, o) => s + o.e - o.s, 0);
  const lines = B.filter((o) => !solid.includes(o));
  let bands = solid.map((o) => ({ ...o })), mode = "solid";
  if (len(solid) < big * 0.9 || solid.length < 5 || dbl) {
    // walls drawn as two parallel lines
    mode = "double"; bands = [];
    const maxT = big * 0.035;
    for (const h of [true, false]) {
      const L = lines.filter((o) => o.h === h && o.e - o.s > big * 0.008).sort((p, q) => p.c0 - q.c0);
      for (let i = 0; i < L.length; i++) {
        let free = [[L[i].s, L[i].e]];
        for (let j = i + 1; j < L.length && L[j].c0 - L[i].c1 < maxT && free.length; j++) {
          if (L[j].c0 - L[i].c1 < 3) continue;
          const nf = [];
          for (const [s, e] of free) {
            const s1 = Math.max(s, L[j].s), e1 = Math.min(e, L[j].e);
            if (e1 - s1 > Math.max(min * 0.8, 1.2 * (L[j].c0 - L[i].c1))) {
              bands.push({ h, c0: L[i].c0, c1: L[j].c1, s: s1, e: e1 });
              if (s1 - s > 3) nf.push([s, s1]); if (e - e1 > 3) nf.push([e1, e]);
            } else nf.push([s, e]);
          }
          free = nf;
        }
      }
    }
    // stacked bands (glazing: a line inside the wall) become one band marked as window
    bands.sort((p, q) => p.c0 - q.c0);
    for (let i = 0; i < bands.length; i++) for (let j = i + 1; j < bands.length; j++) {
      const p = bands[i], q = bands[j];
      if (p.h === q.h && Math.abs(q.c0 - p.c1) <= pen + 2 && Math.abs(p.s - q.s) < 8 && Math.abs(p.e - q.e) < 8 && q.c1 - p.c0 < maxT * 1.2) { p.c1 = q.c1; p.win = true; bands.splice(j--, 1); }
    }
  }
  if (!bands.length) return null;
  // keep the largest connected group
  const pad = big * 0.05, id = bands.map((_, i) => i), root = (i) => { while (id[i] !== i) i = id[i]; return i; };
  const bx = (o) => (o.h ? [o.s, o.c0, o.e, o.c1] : [o.c0, o.s, o.c1, o.e]);
  for (let i = 0; i < bands.length; i++) for (let j = 0; j < i; j++) {
    const p = bx(bands[i]), q = bx(bands[j]), col = bands[i].h === bands[j].h && Math.min(bands[i].c1, bands[j].c1) - Math.max(bands[i].c0, bands[j].c0) > 0;
    const m = col ? pad * 1.8 : 6;
    if (p[0] - m < q[2] && q[0] - m < p[2] && p[1] - m < q[3] && q[1] - m < p[3]) id[root(i)] = root(j);
  }
  const G = {}; bands.forEach((o, i) => (G[root(i)] ||= []).push(o));
  bands = Object.values(G).sort((p, q) => len(q) - len(p))[0];
  if (len(bands) < big * 0.8 || bands.length < 4) return null;
  // gaps between collinear bands: door swing or glazing?
  const paths = [], dark = (x, y) => { x = Math.round(x); y = Math.round(y); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (b[(y + j) * W + x + i]) return 1; return 0; };
  let g = 0; const put = (layer, pts, fill) => paths.push({ pts, closed: !!fill, fill: !!fill, stroke: !fill, fc: fill ? "0,0,0" : "", sc: "0,0,0", lw: 1, layer, g: ++g, dashed: false });
  const glaze = (h, c0, c1, s, e) => { for (const q of [c0, (c0 + c1) / 2, c1]) put("A-GLAZ", h ? [[s, q], [e, q]] : [[q, s], [q, e]]); };
  const T = med(bands.filter((o) => !o.win).map((o) => o.c1 - o.c0));
  let doors = 0, wins = 0;
  for (const h of [true, false]) {
    const L = bands.filter((o) => o.h === h).sort((p, q) => p.s - q.s);
    for (const o of L) {
      let n = null;
      for (const q of L) if (q !== o && q.s >= o.e && Math.min(o.c1, q.c1) - Math.max(o.c0, q.c0) > 0.5 * Math.min(o.c1 - o.c0, q.c1 - q.c0) && (!n || q.s < n.s)) n = q;
      if (!n || o.win || n.win) continue;
      const s = o.e, e = n.s, d = e - s, c0 = Math.max(o.c0, n.c0), c1 = Math.min(o.c1, n.c1);
      if (d < T * 1.5 || d > big * 0.3) continue;
      let best = 0, arc = null;
      for (const [hg, dir] of [[s, 1], [e, -1]]) for (const [c, sd] of [[c0, -1], [(c0 + c1) / 2, -1], [c1, 1], [(c0 + c1) / 2, 1]]) {
        const pts = []; let hit = 0;
        for (let i = 0; i <= 24; i++) { const q = (i / 24) * (Math.PI / 2), al = hg + dir * d * Math.cos(q), ac = c + sd * d * Math.sin(q); pts.push(h ? [al, ac] : [ac, al]); if (i > 1 && i < 24) hit += dark(...pts[i]); }
        if (hit / 22 > best) (best = hit / 22), (arc = { pts, leaf: h ? [[hg, c], [hg, c + sd * d]] : [[c, hg], [c + sd * d, hg]] });
      }
      if (best > 0.7) { put("A-DOOR", arc.pts); put("A-DOOR", arc.leaf); doors++; continue; }
      const thin = lines.filter((q) => q.h === h && q.c0 > c0 - 4 && q.c1 < c1 + 4 && Math.min(q.e, e) - Math.max(q.s, s) > d * 0.8);
      if (thin.length) { glaze(h, c0, c1, s, e); wins++; }
    }
  }
  for (const o of bands) {
    if (o.win) { glaze(o.h, o.c0, o.c1, o.s, o.e); wins++; continue; }
    const [x0, y0, x1, y1] = bx(o);
    put("A-WALL", [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true);
  }
  const X = bands.map(bx), w = Math.max(...X.map((q) => q[2])) - Math.min(...X.map((q) => q[0])), hh = Math.max(...X.map((q) => q[3])) - Math.min(...X.map((q) => q[1]));
  // first scale: a typical 0.85 m door swing, else 15 cm walls; the user confirms the real width
  const R = paths.filter((p) => p.layer === "A-DOOR" && p.pts.length > 5).map((p) => hyp(p.pts[0][0] - p.pts[24][0], p.pts[0][1] - p.pts[24][1]) / Math.SQRT2);
  let k = R.length > 1 ? 0.85 / med(R) : 0.15 / T;
  k = Math.min(60 / Math.max(w, hh), Math.max(4 / Math.max(w, hh), k));
  return { vec: { paths, texts: [], w: 0, h: 0, pages: 1, unit: k }, k, canvas: cv, mode, doors, wins, skew: a };
}
