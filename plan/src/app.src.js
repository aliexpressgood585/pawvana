import * as Plus from "./plus.js";
import {
  Bd as Ys,
  Cd as is,
  Fa as Da,
  Fd as wn,
  Gd as $a,
  Ha as Vs,
  Hd as Po,
  Id as Va,
  Kd as Xa,
  Ld as Qa,
  Ma as Lo,
  Nd as Mn,
  Od as $n,
  Pc as Rs,
  Pe as Ka,
  Qe as vn,
  Rb as ja,
  Rf as ni,
  Sd as Ho,
  Td as Ya,
  Tf as Do,
  Ud as Za,
  Vb as yn,
  Wc as _a,
  We as ti,
  Yc as Xs,
  Yd as qa,
  Ye as ei,
  Zd as Ja,
  af as si,
  be as Fo,
  cd as Ua,
  da as Oa,
  dd as He,
  hd as Qs,
  id as Wa,
  if as Oo,
  j as Fa,
  je as xn,
  m as Na,
  md as ge,
  me as No,
  n as ms,
  na as bn,
  od as As,
  pd as Ga,
  qd as gn,
  tg as oi,
  va as as,
  ya as Gn,
  zd as qe,
  ze as Vn,
} from "./chunk-QMS6SJYJ.js";
var _r = 1,
  we = () => "i" + (_r++).toString(36) + Math.random().toString(36).slice(2, 6),
  Ht = (e, t, s) => Math.max(t, Math.min(s, e)),
  oe = (e) => {
    let t = e.x2 - e.x1,
      s = e.y2 - e.y1,
      n = Math.hypot(t, s) || 1e-6;
    return { L: n, ux: t / n, uy: s / n, nx: -s / n, ny: t / n };
  },
  Xn = (e) =>
    typeof e == "string" &&
    /^(#[0-9a-f]{6}|[A-Za-z][A-Za-z0-9]{1,16}|my\d{1,3})$/i.test(e)
      ? e
      : void 0;
function Ur(e) {
  if (!e || typeof e != "object") return null;
  let t = {};
  for (let s of [
    "floor",
    "wall",
    "wood",
    "cab",
    "cab2",
    "metal",
    "handle",
    "fabric",
    "fabric2",
    "stone",
    "wet",
    "accent",
    "door",
  ]) {
    let n = Xn(e[s]);
    n && (t[s] = n);
  }
  return (
    Array.isArray(e.rooms) &&
      (t.rooms = e.rooms
        .slice(0, 80)
        .map((s) => ({
          x: +s.x || 0,
          y: +s.y || 0,
          floor: Xn(s.floor),
          wall: Xn(s.wall),
          wet: Xn(s.wet),
        }))
        .filter((s) => s.floor || s.wall || s.wet)),
    Object.keys(t).length ? t : null
  );
}
function Wr(e) {
  if (!e || typeof e != "object") return null;
  let t = {};
  for (let s in e)
    /^my\d{1,3}$/.test(s) &&
      /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(
        e[s]?.img || "",
      ) &&
      e[s].img.length < 9e5 &&
      (t[s] = {
        name: String(
          e[s].name || "\u05D7\u05D5\u05DE\u05E8 \u05E9\u05DC\u05D9",
        ).slice(0, 30),
        img: e[s].img,
        w: Math.max(0.05, Math.min(10, +e[s].w || 1)),
        h: Math.max(0.05, Math.min(10, +e[s].h || +e[s].w || 1)),
      });
  return Object.keys(t).length ? t : null;
}
function Re(e) {
  let t = (i, h) => (Number.isFinite(+i) ? +i : h),
    s = (e.walls || [])
      .map((i) => ({
        id: String(i.id || we()),
        x1: t(i.x1, 0),
        y1: t(i.y1, 0),
        x2: t(i.x2, 0),
        y2: t(i.y2, 0),
        t: Ht(t(i.t, 0.1), 0.04, 1.5),
      }))
      .filter((i) => Math.hypot(i.x2 - i.x1, i.y2 - i.y1) > 0.08),
    n = new Set(s.map((i) => i.id)),
    o = (i) => t(i, 0),
    a = (i) => (/^[a-zA-Z0-9]{2,12}$/.test(i) ? i : "white"),
    r = (i) =>
      i[0] === "p"
        ? [
            "p",
            (i[1] || []).slice(0, 200).map((h) => [o(h[0]), o(h[1])]),
            o(i[2]),
            o(i[3]),
            a(i[4]),
            o(i[5]),
          ]
        : [
            ["b", "r", "c", "l"].includes(i[0]) ? i[0] : "b",
            ...i.slice(1, 7).map(o),
            (i[0] === "l" && i.length > 7, a(i[7])),
          ];
  return {
    name: String(e.name || "\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8"),
    h: Ht(t(e.h, 2.7), 2, 6),
    north: t(e.north, 0),
    walls: s,
    ops: (e.ops || [])
      .filter((i) => n.has(i.w))
      .map((i) => ({
        id: String(i.id || we()),
        w: i.w,
        p: t(i.p, 0),
        len: Ht(t(i.len, 0.9), 0.3, 12),
        type: ["door", "window", "slide", "open", "gdoor"].includes(i.type)
          ? i.type
          : "door",
        sill: t(i.sill, 0),
        head: t(i.head, 2.1),
        flip: !!i.flip,
        side: !!i.side,
      })),
    boxes: (e.boxes || []).map((i) => ({
      x: o(i.x),
      y: o(i.y),
      w: o(i.w),
      d: o(i.d),
      lo: o(i.lo),
      hi: o(i.hi),
    })),
    items: Array.isArray(e.items)
      ? e.items
          .slice(0, 400)
          .map((i) => ({
            k: String(i.k),
            x: o(i.x),
            y: o(i.y),
            r: o(i.r),
            a: (i.a || [])
              .slice(0, 4)
              .map((h) => (typeof h == "boolean" ? h : o(h))),
            p: i.k === "raw" ? (i.p || []).slice(0, 200).map(r) : void 0,
            c: Array.isArray(i.c) ? i.c.slice(0, 4).map(o) : void 0,
            flat: !!i.flat,
          }))
      : null,
    style: String(e.style || ""),
    env: String(e.env || ""),
    face: t(e.face, 0),
    fin: Ur(e.fin),
    custom: Wr(e.custom),
    deco: typeof e.deco == "boolean" ? e.deco : void 0,
    level: t(e.level, 0),
    start: Array.isArray(e.start) ? e.start.slice(0, 3).map(o) : null,
    labels: (e.labels || []).map((i) => ({
      id: String(i.id || we()),
      x: t(i.x, 0),
      y: t(i.y, 0),
      name: String(i.name || "").slice(0, 40),
    })),
  };
}
var Qn = (e) =>
  ({
    gdoor: { len: 1, sill: 0, head: 2.4 },
    door: { len: 0.9, sill: 0, head: 2.1 },
    window: { len: 1.4, sill: 0.95, head: 2.15 },
    slide: { len: 2.4, sill: 0, head: 2.25 },
    open: { len: 1.2, sill: 0, head: 9 },
  })[e];
function jo() {
  let e = (s, n, o, a, r, i) => ({ id: s, x1: n, y1: o, x2: a, y2: r, t: i }),
    t = (s, n, o, a, r, i, h, f) => ({
      id: we(),
      w: s,
      p: n,
      len: o,
      type: a,
      sill: r,
      head: i,
      flip: h,
      side: f,
    });
  return Re({
    name: "\u05D3\u05D9\u05E8\u05D4 \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4",
    h: 2.75,
    north: 0,
    walls: [
      e("t", 0, 0, 12, 0, 0.25),
      e("r", 12, 0, 12, 8.5, 0.25),
      e("b", 12, 8.5, 0, 8.5, 0.25),
      e("l", 0, 8.5, 0, 0, 0.25),
      e("m", 6.6, 0, 6.6, 8.5, 0.1),
      e("h1", 6.6, 3.5, 12, 3.5, 0.1),
      e("h2", 6.6, 4.9, 12, 4.9, 0.1),
      e("v2", 8.9, 4.9, 8.9, 8.5, 0.1),
    ],
    ops: [
      t("b", 9.2, 3.4, "slide", 0, 2.35),
      t("l", 6.2, 1.8, "window", 0.6, 2.35),
      t("l", 1.9, 1.3, "window", 1.05, 2.2),
      t("t", 9.4, 1.9, "window", 0.8, 2.3),
      t("b", 1.5, 1.6, "window", 0.9, 2.25),
      t("b", 4.3, 0.7, "window", 1.4, 2.2),
      t("m", 4.2, 1.3, "open", 0, 9),
      t("r", 4.2, 1, "door", 0, 2.1, !1, !0),
      t("h1", 1, 0.8, "door", 0, 2.1, !0, !0),
      t("h2", 1, 0.75, "door", 0, 2.1, !0, !1),
      t("h2", 3.3, 0.8, "door", 0, 2.1, !0, !1),
    ],
    labels: [
      { x: 3.2, y: 5.8, name: "\u05E1\u05DC\u05D5\u05DF" },
      { x: 3.2, y: 1.7, name: "\u05DE\u05D8\u05D1\u05D7" },
      {
        x: 9.2,
        y: 1.7,
        name: "\u05D7\u05D3\u05E8 \u05D4\u05D5\u05E8\u05D9\u05DD",
      },
      { x: 9.3, y: 4.2, name: "\u05DE\u05E1\u05D3\u05E8\u05D5\u05DF" },
      { x: 7.7, y: 6.6, name: "\u05D7\u05D3\u05E8 \u05E8\u05D7\u05E6\u05D4" },
      {
        x: 10.5,
        y: 6.6,
        name: "\u05D7\u05D3\u05E8 \u05D9\u05DC\u05D3\u05D9\u05DD",
      },
    ],
  });
}
function Zs(e) {
  let t = [
    ["bath", /רחצ|אמבט|שירות|מקלח|bath|toilet|wc|shower/i],
    ["kitchen", /מטבח|kitchen/i],
    ["dining", /אוכל|dining/i],
    ["balcony", /מרפסת|גינה|פטיו|balcon|terrace|patio/i],
    [
      "living",
      /סלון|מגורים|אורחים|living|lounge|salon|פינת ישיבה|לאונג|המתנה|קבלה|reception/i,
    ],
    ["office", /עבודה|משרד|office|study/i],
    ["store", /מחסן|ארונות|כביסה|שירותים|laundry|storage|closet/i],
    ["hall", /מסדרון|מבואה|כניסה|פרוזדור|לובי|hall|corridor|entry|foyer/i],
    ["master", /הורים|master/i],
    ["bed", /חדר|שינה|ילדים|ממ|bed|room/i],
  ];
  for (let [s, n] of t) if (n.test(e)) return s;
  return "other";
}
var bs = (e, t, s) => {
  let n = oe(s),
    o = Ht((e - s.x1) * n.ux + (t - s.y1) * n.uy, 0, n.L);
  return {
    d: Math.hypot(e - s.x1 - n.ux * o, t - s.y1 - n.uy * o),
    s: o,
    L: n.L,
  };
};
function kn(e) {
  let t = {};
  for (let s of e.walls) {
    let n = oe(s),
      o = [0, 0],
      a = [!0, !0];
    ([
      [s.x1, s.y1],
      [s.x2, s.y2],
    ].forEach(([r, i], h) => {
      for (let f of e.walls)
        if (f !== s) {
          let d = bs(r, i, f),
            M = oe(f),
            y = Math.abs(n.ux * M.uy - n.uy * M.ux);
          if (d.d > f.t / 2 + 0.03) continue;
          ((a[h] = !1),
            y > 0.2 &&
              (d.s < 0.06 || d.s > d.L - 0.06) &&
              (o[h] = Math.max(o[h], f.t / 2)));
        }
    }),
      (t[s.id] = { e0: o[0], e1: o[1], f0: a[0], f1: a[1] }));
  }
  return t;
}
function Ce(e, t) {
  let s = oe(t).L;
  return e.ops
    .filter((n) => n.w === t.id)
    .map((n) => ({
      o: n,
      a: Ht(n.p - n.len / 2, 0.02, s),
      b: Ht(n.p + n.len / 2, 0, s - 0.02),
      lo: Ht(n.sill, 0, e.h),
      hi: Ht(n.head, 0.3, e.h),
    }))
    .filter((n) => n.b - n.a > 0.1)
    .sort((n, o) => n.a - o.a)
    .filter((n, o, a) => !o || n.a >= a[o - 1].b - 1e-6);
}
function Je(e) {
  let t = 1e9,
    s = 1e9,
    n = -1e9,
    o = -1e9;
  for (let S of e.walls)
    ((t = Math.min(t, S.x1, S.x2)),
      (n = Math.max(n, S.x1, S.x2)),
      (s = Math.min(s, S.y1, S.y2)),
      (o = Math.max(o, S.y1, S.y2)));
  (e.walls.length || ((t = s = 0), (n = o = 4)),
    (t -= 1),
    (s -= 1),
    (n += 1),
    (o += 1));
  let a = Math.max(n - t, o - s) > 45 ? 0.1 : 0.05,
    r = Math.ceil((n - t) / a),
    i = Math.ceil((o - s) / a),
    h = r * i,
    f = new Uint8Array(h),
    d = new Uint8Array(h),
    M = kn(e),
    y = (S, j, E, z, B, F = 0) => {
      let Y = oe(j),
        Z = Math.max(j.t / 2, a * 0.8) + F,
        T = [
          [E, -Z],
          [E, Z],
          [z, -Z],
          [z, Z],
        ].map(([Q, ot]) => [
          j.x1 + Y.ux * Q + Y.nx * ot,
          j.y1 + Y.uy * Q + Y.ny * ot,
        ]),
        C = Math.max(0, Math.floor((Math.min(...T.map((Q) => Q[0])) - t) / a)),
        G = Math.min(
          r - 1,
          Math.ceil((Math.max(...T.map((Q) => Q[0])) - t) / a),
        ),
        et = Math.max(0, Math.floor((Math.min(...T.map((Q) => Q[1])) - s) / a)),
        nt = Math.min(
          i - 1,
          Math.ceil((Math.max(...T.map((Q) => Q[1])) - s) / a),
        );
      for (let Q = et; Q <= nt; Q++)
        for (let ot = C; ot <= G; ot++) {
          let q = t + (ot + 0.5) * a - j.x1,
            st = s + (Q + 0.5) * a - j.y1,
            mt = q * Y.ux + st * Y.uy,
            rt = q * Y.nx + st * Y.ny;
          mt >= E && mt <= z && Math.abs(rt) <= Z && (S[Q * r + ot] = B);
        }
    };
  for (let S of e.walls) {
    let j = M[S.id],
      E = oe(S).L;
    y(f, S, -j.e0, E + j.e1, 1);
  }
  for (let S of e.boxes || [])
    if (S.lo < 0.1 && S.hi > 1.5)
      for (
        let j = Math.max(0, Math.round((S.y - s) / a));
        j < Math.min(i, Math.round((S.y + S.d - s) / a));
        j++
      )
        for (
          let E = Math.max(0, Math.round((S.x - t) / a));
          E < Math.min(r, Math.round((S.x + S.w - t) / a));
          E++
        )
          f[j * r + E] = 1;
  d.set(f);
  for (let S of e.walls)
    for (let j of Ce(e, S))
      j.lo < 0.15 && j.hi > 1.7 && y(d, S, j.a, j.b, 0, a);
  let c = new Int16Array(h),
    g = new Int32Array(h),
    p = 1,
    k = [0, 0],
    A = (S, j) => {
      let E = 0,
        z = 0;
      for (g[E++] = S, c[S] = j; E;) {
        let B = g[--E];
        z++;
        let F = B % r,
          Y = (B / r) | 0;
        (F > 0 && !f[B - 1] && !c[B - 1] && ((c[B - 1] = j), (g[E++] = B - 1)),
          F < r - 1 &&
            !f[B + 1] &&
            !c[B + 1] &&
            ((c[B + 1] = j), (g[E++] = B + 1)),
          Y > 0 && !f[B - r] && !c[B - r] && ((c[B - r] = j), (g[E++] = B - r)),
          Y < i - 1 &&
            !f[B + r] &&
            !c[B + r] &&
            ((c[B + r] = j), (g[E++] = B + r)));
      }
      return z;
    };
  A(0, 1);
  for (let S = 0; S < h; S++)
    if (!f[S] && !c[S]) {
      p++;
      let j = A(S, p);
      if (j * a * a < 0.3) {
        for (let E = 0; E < h; E++)
          c[E] === p && ((c[E] = 0), (f[E] = 1), (d[E] = 1));
        p--;
      } else k[p] = j;
    }
  let v = Int16Array.from(c),
    u = [];
  for (let S = 0; S < h; S++) c[S] && u.push(S);
  for (; u.length;) {
    let S = [];
    for (let j of u) {
      let E = j % r;
      for (let z of [E > 0 ? j - 1 : -1, E < r - 1 ? j + 1 : -1, j - r, j + r])
        z >= 0 && z < h && !v[z] && ((v[z] = v[j]), S.push(z));
    }
    u = S;
  }
  let m = {
    x0: t,
    y0: s,
    c: a,
    nx: r,
    ny: i,
    N: h,
    solid: f,
    block: d,
    reg: c,
    grown: v,
    nr: p,
  };
  ((m.at = (S, j) => {
    let E = Math.floor((S - t) / a),
      z = Math.floor((j - s) / a);
    return E < 0 || z < 0 || E >= r || z >= i ? -1 : z * r + E;
  }),
    (m.pos = (S) => [t + ((S % r) + 0.5) * a, s + (((S / r) | 0) + 0.5) * a]),
    (m.rooms = []));
  for (let S = 2; S <= p; S++) {
    let j = e.labels.filter((E) => {
      let z = m.at(E.x, E.y);
      return z >= 0 && c[z] === S;
    });
    m.rooms.push({
      reg: S,
      area: k[S] * a * a,
      labels: j.length ? j : [{ name: "", x: null, y: null }],
    });
  }
  let x = [];
  m.zone = new Int16Array(h).fill(-1);
  for (let S of m.rooms) {
    S.z0 = x.length;
    for (let j of S.labels)
      x.push({
        name: j.name,
        type: Zs(j.name),
        reg: S.reg,
        x: j.x,
        y: j.y,
        n: 0,
        open: S.labels.length > 1,
      });
    S.z1 = x.length;
  }
  let N = {};
  for (let S of m.rooms) N[S.reg] = S;
  for (let S = 0; S < h; S++) {
    let j = N[c[S]];
    if (!j) continue;
    let E = j.z0;
    if (j.z1 - j.z0 > 1) {
      let [z, B] = m.pos(S),
        F = 1e9;
      for (let Y = j.z0; Y < j.z1; Y++) {
        let Z = Math.hypot(z - x[Y].x, B - x[Y].y);
        Z < F && ((F = Z), (E = Y));
      }
    }
    ((m.zone[S] = E), x[E].n++);
  }
  let H = En(m, (S) => c[S] < 2);
  return (
    x.forEach((S, j) => {
      let E = -1,
        z = -1,
        B = 0,
        F = 0;
      for (let T = 0; T < h; T++)
        if (m.zone[T] === j) {
          let C = m.pos(T);
          ((B += C[0]), (F += C[1]), H[T] > z && ((z = H[T]), (E = T)));
        }
      S.area = S.n * a * a;
      let Y = [B / (S.n || 1), F / (S.n || 1)],
        Z = m.at(...Y);
      ((S.c =
        Z >= 0 && m.zone[Z] === j && H[Z] > 0.5 * z
          ? Y
          : E >= 0
            ? m.pos(E)
            : Y),
        S.name ||
          (S.name =
            S.area < 2.2
              ? "\u05D2\u05D5\u05DE\u05D7\u05D4"
              : "\u05D7\u05D3\u05E8"),
        S.type === "other" && S.area >= 7 && (S.type = "bed"));
    }),
    (m.zones = x),
    (m.dist0 = H),
    m
  );
}
function En(e, t) {
  let { nx: s, ny: n, N: o, c: a } = e,
    r = new Float32Array(o),
    i = a,
    h = a * 1.4142;
  for (let f = 0; f < o; f++) r[f] = t(f) ? 0 : 1e6;
  for (let f = 0, d = 0; f < n; f++)
    for (let M = 0; M < s; M++, d++) {
      let y = r[d];
      (M && (y = Math.min(y, r[d - 1] + i)),
        f &&
          ((y = Math.min(y, r[d - s] + i)),
          M && (y = Math.min(y, r[d - s - 1] + h)),
          M < s - 1 && (y = Math.min(y, r[d - s + 1] + h))),
        (r[d] = y));
    }
  for (let f = n - 1, d = o - 1; f >= 0; f--)
    for (let M = s - 1; M >= 0; M--, d--) {
      let y = r[d];
      (M < s - 1 && (y = Math.min(y, r[d + 1] + i)),
        f < n - 1 &&
          ((y = Math.min(y, r[d + s] + i)),
          M < s - 1 && (y = Math.min(y, r[d + s + 1] + h)),
          M && (y = Math.min(y, r[d + s - 1] + h))),
        (r[d] = y));
    }
  return r;
}
function Yn(e, t, s, n, o = 0.24) {
  let { nx: a, N: r, c: i } = e,
    h = e.at(...s),
    f = e.at(...n);
  if (h < 0 || f < 0) return null;
  let d = (x) => {
    if (t[x] > o) return x;
    let N = -1,
      H = 1e9,
      [S, j] = e.pos(x);
    for (let E = 0; E < r; E++)
      if (t[E] > o) {
        let z = e.pos(E),
          B = Math.hypot(z[0] - S, z[1] - j);
        B < H && ((H = B), (N = E));
      }
    return H < 2 ? N : -1;
  };
  if (((h = d(h)), (f = d(f)), h < 0 || f < 0)) return null;
  let M = new Float32Array(r).fill(1e9),
    y = new Int32Array(r).fill(-1),
    c = [[0, h]],
    g = f % a,
    p = (f / a) | 0;
  M[h] = 0;
  let k = (x) => {
      let N = c.push(x) - 1;
      for (; N;) {
        let H = (N - 1) >> 1;
        if (c[H][0] <= x[0]) break;
        ((c[N] = c[H]), (N = H));
      }
      c[N] = x;
    },
    A = () => {
      let x = c[0],
        N = c.pop();
      if (c.length) {
        let H = 0;
        for (;;) {
          let S = 2 * H + 1;
          if (
            S >= c.length ||
            (S + 1 < c.length && c[S + 1][0] < c[S][0] && S++, c[S][0] >= N[0])
          )
            break;
          ((c[H] = c[S]), (H = S));
        }
        c[H] = N;
      }
      return x;
    },
    v = [
      [1, 1],
      [-1, 1],
      [a, 1],
      [-a, 1],
      [a + 1, 1.414],
      [a - 1, 1.414],
      [-a + 1, 1.414],
      [-a - 1, 1.414],
    ],
    u = new Uint8Array(r);
  for (; c.length;) {
    let x = A()[1];
    if (!u[x]) {
      if (((u[x] = 1), x === f)) break;
      for (let [N, H] of v) {
        let S = x + N;
        if (S < 0 || S >= r || t[S] <= o || u[S]) continue;
        let j = M[x] + H * i * (1 + (0.5 * Math.max(0, 0.6 - t[S])) / 0.4);
        j < M[S] &&
          ((M[S] = j),
          (y[S] = x),
          k([j + Math.hypot((S % a) - g, ((S / a) | 0) - p) * i, S]));
      }
    }
  }
  if (!u[f]) return null;
  let m = [];
  for (let x = f; x >= 0; x = y[x]) m.push(e.pos(x));
  (m.reverse(), (m = m.filter((x, N) => N % 4 === 0 || N === m.length - 1)));
  for (let x = 0; x < 6; x++)
    m = m.map((N, H) =>
      !H || H === m.length - 1
        ? N
        : [
            (m[H - 1][0] + 2 * N[0] + m[H + 1][0]) / 4,
            (m[H - 1][1] + 2 * N[1] + m[H + 1][1]) / 4,
          ],
    );
  return m;
}
function ai(e, t) {
  let s = e.map((n) => ({ ...n }));
  return (
    e.forEach((n, o) => {
      let a = oe(s[o]);
      for (let r of [0, 1]) {
        let i = r ? s[o].x2 : s[o].x1,
          h = r ? s[o].y2 : s[o].y1,
          f = null,
          d = 1e9;
        (s.forEach((M, y) => {
          if (y === o) return;
          let c = oe(M),
            g = a.ux * c.uy - a.uy * c.ux;
          if (Math.abs(g) < 0.25) return;
          let p = ((M.x1 - i) * c.uy - (M.y1 - h) * c.ux) / g,
            k = i + a.ux * p,
            A = h + a.uy * p,
            v = (k - M.x1) * c.ux + (A - M.y1) * c.uy,
            u = t + M.t / 2 + n.t / 2;
          v < -u ||
            v > c.L + u ||
            Math.abs(p) > u ||
            (Math.abs(p) < d && ((d = Math.abs(p)), (f = [k, A])));
        }),
          f &&
            (r
              ? ((n.x2 = f[0]), (n.y2 = f[1]))
              : ((n.x1 = f[0]), (n.y1 = f[1]))));
      }
    }),
    e.filter((n) => Math.hypot(n.x2 - n.x1, n.y2 - n.y1) > 0.08)
  );
}
function ii(e) {
  if (!e.walls.length) return e;
  let t = 1e9,
    s = 1e9;
  for (let n of e.walls)
    ((t = Math.min(t, n.x1, n.x2)), (s = Math.min(s, n.y1, n.y2)));
  for (let n of e.walls) ((n.x1 -= t), (n.x2 -= t), (n.y1 -= s), (n.y2 -= s));
  for (let n of [...e.labels, ...(e.boxes || []), ...(e.items || [])])
    ((n.x -= t), (n.y -= s));
  return ((e.off = [t, s]), e);
}
function _o(e, t, s) {
  let n = new Set(t),
    o = [];
  for (let p of e.segs)
    if (n.has(p.layer)) {
      let k = p.b[0] - p.a[0],
        A = p.b[1] - p.a[1];
      if (Math.hypot(k, A) < 0.04) continue;
      let u = Math.atan2(A, k);
      (u < -1e-4 && (u += Math.PI),
        u >= Math.PI - 1e-4 && (u -= Math.PI),
        (u = Math.abs(u) < 1e-4 ? 0 : u));
      let m = Math.cos(u),
        x = Math.sin(u),
        N = p.a[0] * m + p.a[1] * x,
        H = p.b[0] * m + p.b[1] * x;
      o.push({
        a: u,
        ux: m,
        uy: x,
        off: -p.a[0] * x + p.a[1] * m,
        s0: Math.min(N, H),
        s1: Math.max(N, H),
      });
    }
  let a = [];
  for (let p of o) {
    let k = a.find(
      (u) =>
        Math.abs(u.a - p.a) < 0.006 ||
        Math.abs(Math.abs(u.a - p.a) - Math.PI) < 0.006,
    );
    k || a.push((k = { a: p.a, ux: p.ux, uy: p.uy, s: [] }));
    let A = (p.s0 + p.s1) / 2,
      v = k.ux * p.ux + k.uy * p.uy < 0 ? -1 : 1;
    k.s.push({
      off: p.off * v,
      s0: v > 0 ? p.s0 : -p.s1,
      s1: v > 0 ? p.s1 : -p.s0,
    });
  }
  let r = (p, k, A) => {
      p.sort((u, m) => u.off - m.off || u.s0 - m.s0);
      let v = [];
      for (let u of p) {
        let m = v.find((x) => Math.abs(x.off - u.off) < k);
        (m || v.push((m = { off: u.off, r: [] })), m.r.push([u.s0, u.s1]));
      }
      for (let u of v) {
        u.r.sort((x, N) => x[0] - N[0]);
        let m = [];
        for (let x of u.r) {
          let N = m[m.length - 1];
          N && x[0] <= N[1] + A
            ? (N[1] = Math.max(N[1], x[1]))
            : m.push([...x]);
        }
        u.r = m;
      }
      return v;
    },
    i = [];
  for (let p of a) {
    let k = r(p.s, 0.004, 0.004),
      A = [];
    for (let v = 0; v < k.length; v++) {
      let u = k[v].r.map((m) => [...m]);
      for (let m = v + 1; m < k.length && k[m].off - k[v].off <= 0.46; m++) {
        let x = k[m].off - k[v].off,
          N = [];
        for (let H of u) {
          let S = [H];
          for (let j of k[m].r) {
            let E = [];
            for (let z of S) {
              let B = Math.max(z[0], j[0]),
                F = Math.min(z[1], j[1]);
              F - B > 0.03
                ? (x >= 0.055 &&
                    F - B > 0.05 &&
                    A.push({
                      off: (k[v].off + k[m].off) / 2,
                      t: x,
                      s0: B,
                      s1: F,
                    }),
                  B - z[0] > 0.02 && E.push([z[0], B]),
                  z[1] - F > 0.02 && E.push([F, z[1]]))
                : E.push(z);
            }
            S = E;
          }
          N.push(...S);
        }
        if (((u = N), !u.length)) break;
      }
    }
    p.pieces = A.filter((v) => v.s1 - v.s0 > v.t * 0.55 || v.s1 - v.s0 > 0.3);
  }
  let h = !1;
  if (!a.some((p) => p.pieces.length)) {
    h = !0;
    for (let p of a)
      p.pieces = r(p.s, 0.02, 0.01)
        .flatMap((k) =>
          k.r.map((A) => ({ off: k.off, t: 0.15, s0: A[0], s1: A[1] })),
        )
        .filter((k) => k.s1 - k.s0 > 0.3);
  }
  let f = [],
    d = (p) => /door|דלת/i.test(p || ""),
    M = (p) => /win|glaz|חלון|glass|זכוכית/i.test(p || "");
  for (let p of a) {
    let k = p.pieces.sort((m, x) => m.off - x.off || m.s0 - x.s0),
      A = new Set(),
      v = (m, x) => [m * p.ux - x * p.uy, m * p.uy + x * p.ux],
      u = (m) => [m[0] * p.ux + m[1] * p.uy, -m[0] * p.uy + m[1] * p.ux];
    for (let m of k) {
      if (A.has(m)) continue;
      A.add(m);
      let x = [m],
        N = { ...m },
        H = [],
        S = k
          .filter(
            (B) =>
              !A.has(B) &&
              Math.abs(B.off - m.off) < 0.035 &&
              Math.abs(B.t - m.t) < 0.035,
          )
          .sort((B, F) => B.s0 - F.s0);
      for (let B of S) {
        let F = B.s0 - N.s1;
        if (B.s1 <= N.s1 + 0.01) {
          A.add(B);
          continue;
        }
        if (F <= 0.02) {
          ((N.s1 = B.s1), A.add(B));
          continue;
        }
        if (F > 6.5) break;
        let Y = N.s1,
          Z = B.s0,
          T = (rt, lt) => {
            let [V, I] = u(rt);
            return (
              V > Y - lt && V < Z + lt && Math.abs(I - m.off) < m.t / 2 + lt
            );
          },
          C = e.arcs.find(
            (rt) =>
              rt.r > 0.45 &&
              rt.r < 1.6 &&
              rt.sw > 40 &&
              rt.sw < 125 &&
              T(rt.c, 0.15) &&
              (T(rt.p0, 0.15) || T(rt.p1, 0.15)),
          ),
          G = e.ins.some((rt) => d(rt.name + rt.layer) && T(rt.p, 0.1)),
          et = e.segs.filter(
            (rt) =>
              T([(rt.a[0] + rt.b[0]) / 2, (rt.a[1] + rt.b[1]) / 2], 0) &&
              Math.abs(u(rt.a)[1] - u(rt.b)[1]) < 0.02 &&
              Math.abs(u(rt.a)[0] - u(rt.b)[0]) > F * 0.4,
          ),
          nt =
            et.some((rt) => M(rt.layer + rt.blk)) ||
            e.ins.some((rt) => M(rt.name + rt.layer) && T(rt.p, 0.1)) ||
            (et.length >= 1 && !C && !G),
          Q = C || (G && F < 1.5) ? "door" : nt ? "window" : null,
          ot = a.some(
            (rt) =>
              rt !== p &&
              rt.pieces.some((lt) => {
                let V = v((Y + Z) / 2, m.off),
                  I = -V[0] * rt.uy + V[1] * rt.ux,
                  _ = V[0] * rt.ux + V[1] * rt.uy;
                return (
                  Math.abs(I - lt.off) < lt.t / 2 + 0.02 &&
                  _ > lt.s0 - 0.3 &&
                  _ < lt.s1 + 0.3 &&
                  Math.abs(lt.t - F) < 0.08
                );
              }),
          );
        if (!Q && F <= 0.5 && (ot || F < 0.3)) {
          ((N.s1 = B.s1), A.add(B));
          continue;
        }
        if ((!Q && F > 0.55 && F <= 1.3 && (Q = "open"), !Q)) break;
        let q = Qn(Q === "window" && F > 2.3 ? "slide" : Q),
          st = !1,
          mt = !1;
        if (C) {
          let rt = u(C.c)[0],
            lt = u(
              Math.abs(u(C.p0)[1] - m.off) > Math.abs(u(C.p1)[1] - m.off)
                ? C.p0
                : C.p1,
            );
          ((st = rt > (Y + Z) / 2), (mt = lt[1] > m.off));
        }
        (H.push({
          s: (Y + Z) / 2,
          len: F,
          type: Q === "window" && F > 2.3 ? "slide" : Q,
          sill: q.sill,
          head: q.head,
          flip: st,
          side: mt,
        }),
          (N.s1 = B.s1),
          A.add(B));
      }
      if (N.s1 - N.s0 < 0.12) continue;
      let j = v(N.s0, m.off),
        E = v(N.s1, m.off),
        z = we();
      i.push({
        id: z,
        x1: j[0],
        y1: j[1],
        x2: E[0],
        y2: E[1],
        t: Math.round(m.t * 1e3) / 1e3,
        _s: N.s0,
        _g: p,
      });
      for (let B of H)
        f.push({
          id: we(),
          w: z,
          s: B.s,
          len: B.len,
          type: B.type,
          sill: B.sill,
          head: B.head,
          flip: B.flip,
          side: B.side,
        });
    }
  }
  let y = ai(i, 0.12);
  for (let p of f) {
    let k = y.find((A) => A.id === p.w);
    k && (p.p = p.s - (k.x1 * k._g.ux + k.y1 * k._g.uy));
  }
  let c = e.texts
    .filter(
      (p) =>
        p.text.length > 1 &&
        p.text.length < 30 &&
        !/^[\d.,\s+±x×*m'"%-]+$/.test(p.text) &&
        Zs(p.text) !== "other",
    )
    .map((p) => ({ x: p.p[0], y: p.p[1], name: p.text }));
  y.forEach((p) => {
    (delete p._s, delete p._g);
  });
  let g = ii(Re({ name: s, walls: y, ops: f, labels: c }));
  return ((g.single = h), g);
}
function Gr(e, t) {
  for (let s of e) {
    let n = Math.abs(s.y2 - s.y1) < Math.abs(s.x2 - s.x1) * 0.06,
      o = Math.abs(s.x2 - s.x1) < Math.abs(s.y2 - s.y1) * 0.06;
    if (!n && !o) continue;
    let a = n ? (s.y1 + s.y2) / 2 : (s.x1 + s.x2) / 2,
      r = Math.round(n ? Math.min(s.x1, s.x2) : Math.min(s.y1, s.y2)),
      i = Math.round(n ? Math.max(s.x1, s.x2) : Math.max(s.y1, s.y2)),
      h = Math.round(Math.max(12, s.t * 1.6)),
      f = Math.round(a),
      d = new Float32Array(2 * h + 1);
    for (let k = -h; k <= h; k++) {
      let A = 0,
        v = 0;
      for (let u = r + 3; u < i - 3; u += 2) {
        let m = n ? u : f + k,
          x = n ? f + k : u;
        m < 0 ||
          x < 0 ||
          m >= t.w ||
          x >= t.h ||
          ((A += t.d[x * t.w + m]), v++);
      }
      d[k + h] = v ? A / v / 255 : 0;
    }
    let M = (k) => d[Ht(k + h, 0, 2 * h)],
      y = -1,
      c = 0,
      g = s.t;
    for (let k = -h + 2; k < h - 2; k++)
      for (let A = k + 2; A < h - 1 && A - k < s.t * 2.2 + 4; A++) {
        let v = A - k + 1,
          u = (k + A) / 2,
          m =
            M(k) +
            M(A) -
            M(k - 2) -
            M(A + 2) -
            Math.abs(u) * 0.012 -
            Math.abs(v - s.t) * 0.015;
        m > y && ((y = m), (c = u), (g = v));
      }
    let p = y > 0.25 ? f + c + 0.5 : a;
    (y > 0.25 && (s.t = g), n ? (s.y1 = s.y2 = p) : (s.x1 = s.x2 = p));
  }
  return e;
}
function ri(e, t, s) {
  let n = (Array.isArray(e.walls) ? e.walls : [])
    .map((c) => ({
      id: we(),
      x1: +c.x1,
      y1: +c.y1,
      x2: +c.x2,
      y2: +c.y2,
      t: Ht(+c.t || 8, 2, 80),
    }))
    .filter(
      (c) =>
        [c.x1, c.y1, c.x2, c.y2].every(Number.isFinite) &&
        Math.hypot(c.x2 - c.x1, c.y2 - c.y1) > 6,
    );
  if (n.length < 3) throw new Error("no-walls");
  t && Gr(n, t);
  let o = n.map((c) => c.t).sort((c, g) => c - g)[n.length >> 1];
  n = ai(n, o * 1.2);
  let a = (e.dimensions || [])
      .map((c) => ({ px: Math.hypot(c.x2 - c.x1, c.y2 - c.y1), m: +c.meters }))
      .filter((c) => c.px > 20 && c.m > 0.3 && c.m < 100),
    r = a.map((c) => c.m / c.px).sort((c, g) => c - g),
    i = (e.openings || [])
      .filter((c) => c.type === "door")
      .map((c) => Math.hypot(c.x2 - c.x1, c.y2 - c.y1))
      .filter((c) => c > 4)
      .sort((c, g) => c - g),
    h,
    f;
  r.length
    ? ((h = r[r.length >> 1]), (f = "dims"))
    : i.length
      ? ((h = 0.85 / i[i.length >> 1]), (f = "door"))
      : ((h = 0.2 / o), (f = "wall"));
  let d = r.filter((c) => Math.abs(c / h - 1) < 0.04).length;
  for (let c of n) for (let g of ["x1", "y1", "x2", "y2", "t"]) c[g] *= h;
  n.forEach((c) => (c.t = Ht(Math.round(c.t * 100) / 100, 0.07, 0.6)));
  let M = [];
  for (let c of e.openings || []) {
    let g = ((c.x1 + c.x2) / 2) * h,
      p = ((c.y1 + c.y2) / 2) * h,
      k = null,
      A = 1e9;
    for (let H of n) {
      let S = bs(g, p, H);
      S.d < A && ((A = S.d), (k = { w: H, s: S.s }));
    }
    if (!k || !(A < 0.5)) continue;
    let v = ["door", "window", "slide", "open"].includes(c.type)
        ? c.type
        : "door",
      u = Qn(v),
      m = oe(k.w),
      x = !1,
      N = !1;
    (c.hinge &&
      (x =
        (c.hinge[0] * h - k.w.x1) * m.ux + (c.hinge[1] * h - k.w.y1) * m.uy >
        k.s),
      c.swing &&
        (N =
          (c.swing[0] * h - k.w.x1) * m.nx + (c.swing[1] * h - k.w.y1) * m.ny >
          0),
      M.push({
        id: we(),
        w: k.w.id,
        p: k.s,
        len: Ht(Math.hypot(c.x2 - c.x1, c.y2 - c.y1) * h, 0.4, 8),
        type: v,
        sill: u.sill,
        head: u.head,
        flip: x,
        side: N,
      }));
  }
  let y = ii(
    Re({
      name: s,
      walls: n,
      ops: M,
      labels: (e.rooms || []).map((c) => ({
        x: c.x * h,
        y: c.y * h,
        name: c.name,
      })),
    }),
  );
  return ((y.scale = { sc: h, from: f, good: d, n: r.length }), y);
}
var Jn = Math.PI * 2,
  qs = (e, t = 0) => {
    let s = Math.sin(e * 12.9898 + t * 78.233) * 43758.5453;
    return s - Math.floor(s);
  },
  gs = (e, t, s) =>
    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].map(([n, o]) => s((n * e) / 2, (o * t) / 2, n, o)),
  $r = (e, t, s, n = "metal", o = 0.034, a = 0.03) =>
    gs(e, t, (r, i, h, f) => [
      "g",
      r,
      0,
      i,
      o,
      s,
      o,
      n,
      { k: 0.62, dx: h * a, dz: f * a },
    ]),
  Vr = (e, t) => Array.from({ length: e }, (s, n) => t(n)).flat(),
  Is = [
    [0, 0],
    [0.55, 0],
    [0.78, 0.06],
    [1, 0.3],
    [0.96, 0.5],
    [0.62, 0.76],
    [0.4, 0.86],
    [0.42, 1],
    [0.34, 1],
    [0.32, 0.86],
    [0, 0.8],
  ],
  ys = [
    [0, 0],
    [0.7, 0],
    [0.92, 0.1],
    [1, 0.4],
    [0.9, 0.72],
    [0.55, 0.9],
    [0.5, 1],
    [0.42, 1],
    [0.42, 0.9],
    [0, 0.8],
  ],
  Xr = [
    [0, 0],
    [0.72, 0],
    [0.78, 0.03],
    [1, 0.96],
    [1, 1],
    [0.92, 1],
    [0.9, 0.93],
    [0, 0.92],
  ],
  rs = [
    [0, 0],
    [0.4, 0],
    [0.46, 0.1],
    [0.82, 0.52],
    [1, 1],
    [0.95, 1],
    [0.76, 0.56],
    [0, 0.24],
  ],
  yi = [
    [1, 0],
    [0.72, 1],
    [0.7, 1],
    [0.98, 0],
  ],
  gi = [
    [1, 0],
    [0.97, 0.22],
    [0.8, 0.58],
    [0.45, 0.88],
    [0.12, 1],
    [0, 1],
  ];
var Tn = (e, t, s, n, o, a = {}) => [
    "q",
    e,
    t,
    s,
    n,
    n,
    n * 0.3,
    o,
    { r: n * 0.1, p: n * 0.1, t: -0.34, y: 0.22, ...a },
  ],
  li = (e, t, s = 0.3) => {
    let n = [
        ["v", 0, 0, 0, s, s * 0.95, s, "ceramic2", { f: Xr }],
        ["c", 0, s * 0.82, 0, s * 0.86, 0.012, s * 0.86, "soil"],
      ],
      o = e > 0.9 ? 3 : 1,
      a = Math.round(e > 0.9 ? 34 : 18);
    for (let r = 0; r < o; r++) {
      let i = r * 2.2 + 0.4;
      n.push([
        "g",
        Math.cos(i) * 0.1 * t,
        s * 0.8,
        Math.sin(i) * 0.1 * t,
        0.012,
        e * 0.78 - s * 0.8,
        0.012,
        "bark",
        { k: 1.7, dx: -Math.cos(i) * 0.07 * t, dz: -Math.sin(i) * 0.07 * t },
      ]);
    }
    for (let r = 0; r < a; r++) {
      let i = (r + 0.5) / a,
        h = r * 2.39996,
        f = s * 0.9 + (e - s) * (o > 1 ? 0.24 + 0.7 * i : 0.05 + 0.35 * i),
        d = t * (0.09 + 0.1 * Math.sin(i * 3.1)),
        M =
          (0.6 + 0.5 * qs(r, 1)) *
          (o > 1 ? 0.3 : 0.34) *
          Math.min(1.15, 0.55 + e * 0.4);
      n.push([
        "l",
        Math.cos(h) * d,
        f,
        Math.sin(h) * d,
        M * 0.46,
        M * (0.95 - 0.75 * (1 - i)),
        h + qs(r, 2) * 0.5,
        r % 3 ? "leaf" : "leaf2",
        M,
      ]);
    }
    return { w: t * 0.8, d: t * 0.8, p: n };
  },
  Kn = (e, t, s, n, o, a, r = "wood") => {
    let i = [],
      h = e / o,
      f = s / a;
    for (let d = 0; d < o; d++)
      for (let M = 0; M < a; M++)
        i.push(
          [
            "b",
            (d - (o - 1) / 2) * h,
            n + M * f + 0.002,
            t / 2 + 0.004,
            h - 0.006,
            f - 0.006,
            0.018,
            r,
          ],
          [
            "b",
            (d - (o - 1) / 2) * h,
            n + (M + 1) * f - 0.03,
            t / 2 + 0.02,
            Math.min(0.16, h * 0.4),
            0.01,
            0.016,
            "handle",
          ],
        );
    return i;
  },
  ci = (e, t) => {
    let s = Math.min(0.2, e * 0.13),
      n = Math.max(1, Math.round((e - 2 * s) / 0.82)),
      o = (e - 2 * s) / n,
      a = Math.min(0.22, t * 0.24),
      r = t - a,
      i = [
        ...gs(e - 0.16, t - 0.16, (h, f) => [
          "g",
          h,
          0,
          f,
          0.04,
          0.11,
          0.04,
          "metal",
          { k: 0.7 },
        ]),
        ["q", 0, 0.1, 0, e - 0.02, 0.2, t - 0.04, "fabric", { r: 0.03 }],
        [
          "q",
          0,
          0.16,
          -t / 2 + a / 2,
          e - 0.01,
          0.56,
          a,
          "fabric",
          { r: 0.07, p: 0.012 },
        ],
        [
          "q",
          -e / 2 + s / 2,
          0.1,
          a * 0.1,
          s,
          0.5,
          t - 0.02,
          "fabric",
          { r: 0.065, p: 0.012 },
        ],
        [
          "q",
          e / 2 - s / 2,
          0.1,
          a * 0.1,
          s,
          0.5,
          t - 0.02,
          "fabric",
          { r: 0.065, p: 0.012 },
        ],
      ];
    for (let h = 0; h < n; h++) {
      let f = -e / 2 + s + (h + 0.5) * o;
      i.push(
        [
          "q",
          f,
          0.28,
          a / 2 - 0.01,
          o - 0.006,
          0.185,
          r - 0.02,
          "fabric",
          { r: 0.055, p: 0.026 },
        ],
        [
          "q",
          f,
          0.42,
          -t / 2 + a + 0.1,
          o - 0.02,
          0.44,
          0.2,
          "fabric",
          { r: 0.075, p: 0.045, t: -0.2 },
        ],
      );
    }
    return (
      n > 1 &&
        i.push(
          Tn(-e / 2 + s + 0.27, 0.44, -t / 2 + a + 0.27, 0.46, "accent", {
            y: 0.3,
          }),
          Tn(-e / 2 + s + 0.6, 0.43, -t / 2 + a + 0.31, 0.4, "fabric2", {
            y: -0.16,
            t: -0.42,
          }),
        ),
      e > 1.9 &&
        i.push(
          Tn(e / 2 - s - 0.28, 0.44, -t / 2 + a + 0.27, 0.46, "fabric2", {
            y: -0.32,
          }),
        ),
      { w: e, d: t, p: i }
    );
  },
  hi = (e, t, s) => {
    let n = e > 1.25,
      o = Math.max(2, Math.round(e / 0.24)),
      a = [
        ["q", 0, 0.06, 0.05, e + 0.02, 0.26, t - 0.1, "fabric2", { r: 0.03 }],
        [
          "q",
          0,
          0.3,
          0.05,
          e - 0.02,
          0.22,
          t - 0.12,
          "white",
          { r: 0.06, p: 0.012 },
        ],
        [
          "q",
          0,
          0.345,
          t * 0.15,
          e + 0.07,
          0.225,
          t * 0.72,
          "linen",
          { r: 0.07, p: 0.03 },
        ],
        [
          "q",
          0,
          0.5,
          -t * 0.165,
          e + 0.06,
          0.085,
          t * 0.13,
          "white",
          { r: 0.036, p: 0.012 },
        ],
        [
          "q",
          0,
          0.37,
          t * 0.36,
          e + 0.1,
          0.22,
          t * 0.19,
          "accent",
          { r: 0.06, p: 0.024 },
        ],
        ["b", 0, 0, -t / 2 + 0.03, e + 0.1, 1.02, 0.05, "fabric"],
      ];
    for (let r = 0; r < o; r++)
      a.push([
        "q",
        -(e + 0.1) / 2 + ((r + 0.5) * (e + 0.1)) / o,
        0.3,
        -t / 2 + 0.085,
        (e + 0.1) / o - 0.004,
        0.8,
        0.1,
        "fabric",
        { r: 0.045, p: 0.018 },
      ]);
    for (let r of n ? [-e * 0.245, e * 0.245] : [0]) {
      let i = Math.min(0.7, e * 0.46 + (n ? 0 : 0.24));
      a.push(
        [
          "q",
          r,
          0.52,
          -t / 2 + 0.24,
          i,
          0.44,
          0.17,
          "white",
          { r: 0.07, p: 0.05, t: -0.42 },
        ],
        [
          "q",
          r,
          0.5,
          -t / 2 + 0.46,
          i * 0.98,
          0.17,
          0.42,
          "white",
          { r: 0.07, p: 0.05, t: 0.26 },
        ],
      );
    }
    if (
      (n &&
        a.push(Tn(0, 0.53, -t / 2 + 0.52, 0.4, "accent", { t: -0.5, y: 0 })),
      s)
    )
      for (let r of [-1, 1])
        a.push(
          ...wi(0.46, 0.4).p.map((i) => [
            i[0],
            i[1] + r * (e / 2 + 0.33),
            i[2],
            i[3] - t / 2 + 0.24,
            ...i.slice(4),
          ]),
        );
    return { w: s ? e + 1.12 : e + 0.12, d: t + 0.02, clear: 0.3, p: a };
  };
function wi(e = 0.46, t = 0.4) {
  return {
    w: e,
    d: t,
    p: [
      ["r", 0, 0.14, 0, e, 0.34, t, "wood"],
      ...Kn(e - 0.02, t, 0.32, 0.15, 1, 2),
      ...gs(e - 0.08, t - 0.08, (s, n) => [
        "g",
        s,
        0,
        n,
        0.026,
        0.14,
        0.026,
        "metal",
        { k: 0.7 },
      ]),
      ["v", -e * 0.12, 0.48, -0.03, 0.15, 0.24, 0.15, "ceramic2", { f: ys }],
      ["c", -e * 0.12, 0.7, -0.03, 0.012, 0.1, 0.012, "handle"],
      ["v", -e * 0.12, 0.75, -0.03, 0.3, 0.2, 0.3, "shade", { f: yi }],
      ["b", e * 0.24, 0.48, 0.06, 0.13, 0.028, 0.19, "books"],
    ],
  };
}
var Zn = (e, t, s, n = 0.48, o = 0.5) => {
    let a = s,
      r = a < 0 ? Math.PI : 0;
    return [
      ...gs(n - 0.1, o - 0.1, (h, f, d, M) => [
        "g",
        e + h,
        0,
        t + f,
        0.03,
        0.44,
        0.03,
        "chairleg",
        { k: 0.6, dx: d * 0.035, dz: M * 0.035 },
      ]),
      ["q", e, 0.41, t, n, 0.085, o - 0.02, "fabric2", { r: 0.035, p: 0.014 }],
      [
        "q",
        e,
        0.53,
        t - a * (o / 2 - 0.035),
        n - 0.02,
        0.32,
        0.06,
        "fabric2",
        { r: 0.03, p: 0.014, t: -a * 0.13 },
      ],
      [
        "g",
        e - n * 0.34,
        0.42,
        t - a * (o / 2 - 0.045),
        0.022,
        0.22,
        0.022,
        "chairleg",
        { k: 1 },
      ],
      [
        "g",
        e + n * 0.34,
        0.42,
        t - a * (o / 2 - 0.045),
        0.022,
        0.22,
        0.022,
        "chairleg",
        { k: 1 },
      ],
    ];
  },
  Qr = (e, t) => ({
    w: e,
    d: t,
    p: [
      ...gs(e - 0.2, t - 0.2, (s, n, o, a) => [
        "g",
        s,
        0,
        n,
        0.036,
        0.2,
        0.036,
        "chairleg",
        { k: 0.6, dx: o * 0.03, dz: a * 0.03 },
      ]),
      ["q", 0, 0.17, 0.02, e - 0.06, 0.16, t - 0.06, "fabric", { r: 0.06 }],
      [
        "q",
        0,
        0.29,
        0.06,
        e - 0.26,
        0.17,
        t - 0.22,
        "fabric",
        { r: 0.06, p: 0.03 },
      ],
      [
        "q",
        0,
        0.22,
        -t / 2 + 0.1,
        e - 0.04,
        0.58,
        0.18,
        "fabric",
        { r: 0.08, p: 0.03, t: -0.12 },
      ],
      [
        "q",
        -e / 2 + 0.075,
        0.2,
        0.02,
        0.15,
        0.4,
        t - 0.08,
        "fabric",
        { r: 0.07, p: 0.014 },
      ],
      [
        "q",
        e / 2 - 0.075,
        0.2,
        0.02,
        0.15,
        0.4,
        t - 0.08,
        "fabric",
        { r: 0.07, p: 0.014 },
      ],
      Tn(0.02, 0.43, -t / 2 + 0.27, Math.min(0.42, e * 0.5), "accent", {
        y: 0.1,
      }),
    ],
  }),
  Mi = (e, t, s) => [["v", e, t, s, 0.3, 0.09, 0.3, "ceramic2", { f: rs }]],
  fi = (e, t, s, n = "stone") => ({
    w: e,
    d: t,
    p: [
      ["q", 0, s - 0.04, 0, e, 0.04, t, n, { r: 0.016 }],
      ...(e > 1.3
        ? [-1, 1].map((o) => [
            "q",
            o * e * 0.3,
            0,
            0,
            0.09,
            s - 0.04,
            t * 0.62,
            "wood",
            { r: 0.035 },
          ])
        : [
            [
              "v",
              0,
              0,
              0,
              Math.min(e, t) * 0.62,
              s - 0.04,
              Math.min(e, t) * 0.62,
              "metal",
              {
                f: [
                  [0, 0],
                  [1, 0],
                  [1, 0.02],
                  [0.3, 0.05],
                  [0.17, 0.12],
                  [0.15, 0.9],
                  [0.4, 1],
                  [0, 1],
                ],
              },
            ],
          ]),
      ...Mi(-e * 0.08, s, 0),
      ...(e > 1.5
        ? [
            [
              "v",
              e * 0.16,
              s,
              t * 0.06,
              0.13,
              0.26,
              0.13,
              "ceramic2",
              { f: Is },
            ],
          ]
        : []),
    ],
  }),
  Yr = (e, t, s) => {
    let n = Math.max(1, Math.round(e / 0.62)),
      o = 0.022,
      a = [
        ["b", 0, 0, 0, e, 0.06, t - 0.03, "metal"],
        ["b", 0, 0.06, 0, e, 0.74, t - 0.02, "graphite"],
        ["b", 0, s - o, 0, e, o, t, "veneer"],
        ["b", 0, 0.8, 0, e, 0.025, t, "stone"],
        ["b", 0, 0.825, -t / 2 + 0.008, e, s - 0.845, 0.016, "graphite"],
      ];
    for (let r = 0; r <= n; r++)
      a.push([
        "b",
        -e / 2 + o / 2 + ((e - o) * r) / n,
        0.06,
        0,
        o,
        s - 0.06,
        t,
        "veneer",
      ]);
    for (let r = 0; r < n; r++) {
      let i = -e / 2 + ((r + 0.5) * e) / n,
        h = e / n - 0.026,
        f = 0.01,
        d = Math.min(0.17, t * 0.55);
      a.push(
        ["b", i, 0.075, t / 2 - 0.012, h, 0.71, 0.02, "veneer"],
        [
          "b",
          i + (r % 2 ? -1 : 1) * (h / 2 - 0.03),
          0.5,
          t / 2 + 0.006,
          0.01,
          0.2,
          0.014,
          "handle",
        ],
      );
      let M = [0.825, 1.27, 1.72, 2.16].filter((y) => y < s - 0.2);
      for (let y of M.slice(1))
        a.push(["b", i, y - 0.002, 0.005, h, 0.022, t - 0.04, "graphite"]);
      M.forEach((y, c) => {
        let g = (r * 3 + c * 5 + Math.round(e * 10)) % 6,
          p = y + (c ? 0.02 : 0),
          k = (M[c + 1] || s) - p - 0.05;
        g === 0
          ? a.push(
              [
                "v",
                i - h * 0.2,
                p,
                f,
                0.15,
                Math.min(0.3, k),
                0.15,
                "ceramic2",
                { f: Is },
              ],
              [
                "v",
                i + h * 0.2,
                p,
                f,
                0.16,
                Math.min(0.12, k),
                0.16,
                "stone",
                { f: rs },
              ],
            )
          : g === 1
            ? a.push(
                [
                  "b",
                  i - h * 0.16,
                  p,
                  f,
                  h * 0.52,
                  Math.min(0.255, k),
                  d,
                  "books",
                ],
                ["v", i + h * 0.3, p, f, 0.1, 0.16, 0.1, "accent", { f: ys }],
              )
            : g === 2
              ? a.push(
                  ["b", i + h * 0.12, p, f, 0.24, 0.035, d, "books"],
                  [
                    "b",
                    i + h * 0.13,
                    p + 0.035,
                    f,
                    0.22,
                    0.03,
                    d * 0.95,
                    "white",
                  ],
                  [
                    "v",
                    i - h * 0.24,
                    p,
                    f,
                    0.13,
                    Math.min(0.24, k),
                    0.13,
                    "accent",
                    { f: ys },
                  ],
                )
              : g === 3
                ? a.push([
                    "b",
                    i + h * 0.17,
                    p,
                    f,
                    h * 0.46,
                    Math.min(0.25, k),
                    d,
                    "books",
                  ])
                : g === 4
                  ? a.push([
                      "v",
                      i,
                      p,
                      f,
                      0.24,
                      Math.min(0.2, k),
                      Math.min(0.24, t * 0.7),
                      "ceramic2",
                      { f: ys },
                    ])
                  : a.push([
                      "r",
                      i - h * 0.1,
                      p,
                      f,
                      h * 0.5,
                      Math.min(0.2, k),
                      d,
                      "fabric",
                    ]);
      });
    }
    return { w: e, d: t, tall: !0, p: a };
  },
  xi = (e, t, s) => [
    ["c", e, t, s, 0.028, 0.2, 0.028, "handle"],
    ["c", e, t + 0.19, s + 0.07, 0.02, 0.02, 0.02, "handle"],
    ["b", e, t + 0.185, s + 0.07, 0.02, 0.018, 0.15, "handle"],
    ["b", e + 0.05, t, s, 0.02, 0.05, 0.02, "handle"],
  ],
  Zr = (e, t, s = 1.12, n = 0.86) => [
    ["r", 0, s, -t / 2 + 0.018, e, n, 0.024, "mirror"],
    ["b", 0, s - 0.012, -t / 2 + 0.01, e + 0.024, n + 0.024, 0.016, "metal"],
  ],
  qn = (e, t) => {
    let s = Math.max(1, Math.round(e / 0.5)),
      n = Math.min(0.5, e * 0.7);
    return {
      w: e,
      d: t,
      clear: 0.5,
      noWin: !0,
      p: [
        ["b", 0, 0.38, 0, e, 0.42, t - 0.03, "wood"],
        ...Kn(e, t - 0.03, 0.42, 0.38, s, 2),
        ["r", 0, 0.8, 0, e + 0.01, 0.035, t, "stone"],
        [
          "v",
          0,
          0.835,
          0.02,
          n,
          0.13,
          Math.min(t * 0.76, n * 0.8),
          "ceramic",
          { f: rs, n: 40 },
        ],
        ...xi(-n * 0.1, 0.835, -t / 2 + 0.06),
        ...Zr(Math.max(0.5, e - 0.08), t),
        ...(e > 0.8
          ? [
              [
                "v",
                e * 0.38,
                0.835,
                -0.04,
                0.08,
                0.17,
                0.08,
                "ceramic2",
                { f: ys },
              ],
            ]
          : []),
      ],
    };
  },
  qr = () => ({
    w: 0.4,
    d: 0.56,
    clear: 0.4,
    p: [
      [
        "v",
        0,
        0.16,
        0.04,
        0.37,
        0.26,
        0.5,
        "ceramic",
        {
          f: [
            [0, 0],
            [0.5, 0],
            [0.72, 0.25],
            [0.96, 0.8],
            [1, 1],
            [0, 1],
          ],
          n: 40,
        },
      ],
      [
        "v",
        0,
        0.42,
        0.04,
        0.38,
        0.035,
        0.51,
        "ceramic",
        {
          f: [
            [0, 0],
            [1, 0],
            [1, 0.7],
            [0.94, 1],
            [0, 1],
          ],
          n: 40,
        },
      ],
      ["q", 0, 0.16, -0.2, 0.34, 0.27, 0.16, "ceramic", { r: 0.03 }],
      ["b", 0, 0, -0.285, 0.56, 1.1, 0.02, "ceramic"],
      ["r", 0, 0.92, -0.27, 0.22, 0.14, 0.012, "handle"],
    ],
  }),
  ui = (e, t) => ({
    w: e,
    d: t,
    noWin: !0,
    p: [
      ["b", 0, 0, 0, e, 0.02, t, "stone"],
      ["b", 0, 0.02, t / 2 - 0.01, e, 2, 0.01, "glass"],
      ["b", 0, 2.02, t / 2 - 0.01, e, 0.02, 0.02, "handle"],
      ["c", 0, 2.12, -0.02, 0.26, 0.012, 0.26, "handle"],
      ["b", 0, 2.13, -t / 4, 0.02, 0.02, t / 2, "handle"],
      ["c", 0, 0.95, -t / 2 + 0.04, 0.024, 1.18, 0.024, "handle"],
      ["r", 0, 1.02, -t / 2 + 0.04, 0.2, 0.05, 0.05, "handle"],
      ["b", e * 0.3, 0.02, -t / 2 + 0.1, 0.3, 0.001, 0.1, "handle"],
    ],
  }),
  Jr = (e, t) => {
    let s = [],
      n = [];
    for (let a = 0; a < 48; a++) {
      let r = (a / 48) * Jn,
        i = Math.cos(r),
        h = Math.sin(r),
        f = (d) => Math.sign(d) * Math.pow(Math.abs(d), 0.55);
      s.push([(e / 2) * f(i), (t / 2) * f(h)]);
    }
    return {
      w: e,
      d: t,
      p: [
        [
          "v",
          0,
          0,
          0,
          e,
          0.56,
          t,
          "ceramic",
          {
            n: 56,
            f: [
              [0, 0],
              [0.8, 0],
              [0.86, 0.04],
              [0.94, 0.5],
              [1, 0.97],
              [1, 1],
              [0.95, 1],
              [0.93, 0.95],
              [0.84, 0.45],
              [0.74, 0.24],
              [0, 0.2],
            ],
          },
        ],
        ["c", -e * 0.3, 0, -t / 2 + 0.05, 0.03, 0.8, 0.03, "handle"],
        ["b", -e * 0.3, 0.78, -t / 2 + 0.15, 0.024, 0.02, 0.22, "handle"],
      ],
    };
  },
  vi = (e, t) => {
    let s = Math.max(1, Math.round(e / 0.6)),
      n = [
        ["b", 0, 0.1, -0.012, e, 0.76, t - 0.03, "cab"],
        ["b", 0, 0, -0.05, e, 0.1, t - 0.12, "metal"],
        ["r", 0, 0.86, 0, e + 0.004, 0.03, t + 0.015, "stone"],
      ];
    for (let o = 0; o < s; o++) {
      let a = -e / 2 + ((o + 0.5) * e) / s;
      n.push(
        ["b", a, 0.105, t / 2 - 0.02, e / s - 0.005, 0.72, 0.02, "cab"],
        ["b", a, 0.832, t / 2 - 0.02, e / s - 0.005, 0.022, 0.012, "metal"],
      );
    }
    return n;
  },
  Kr = (e = 3.6, t = !0) => {
    let s = [],
      n = e - 0.72,
      o = Math.max(2, Math.round(n / 0.6)),
      a = 0.72,
      r = -e / 2 + a,
      i = r + n / 2,
      h = 0.62,
      f = t ? 2.32 : 2.1;
    if (
      (s.push(
        ["b", -e / 2 + a / 2, 0.02, 0, a - 0.01, f - 0.02, 0.62, "cab"],
        ["b", -e / 2 + a / 2, 0.74, 0.312, a - 0.02, 0.004, 0.006, "metal"],
        ["b", -e / 2 + a - 0.05, 0.95, 0.325, 0.014, 0.6, 0.02, "handle"],
        ["b", -e / 2 + a - 0.05, 0.3, 0.325, 0.014, 0.36, 0.02, "handle"],
        ...vi(n, h).map((d) => [d[0], d[1] + i, ...d.slice(2)]),
        ["b", i, 0.89, -0.3, n, t ? 0.54 : 0.12, 0.02, "stone"],
      ),
      t)
    ) {
      for (let d = 0; d < o; d++)
        s.push([
          "b",
          r + ((d + 0.5) * n) / o,
          1.45,
          -0.13,
          n / o - 0.005,
          f - 1.45,
          0.36,
          "cab2",
        ]);
      s.push(
        ["b", i, 1.438, -0.1, n - 0.04, 0.012, 0.02, "led"],
        ["b", r + n * 0.72, 1.43, -0.12, 0.56, 0.02, 0.32, "metal"],
      );
    }
    return (
      s.push(
        ["r", r + n * 0.72, 0.888, 0, 0.58, 0.008, 0.5, "screen"],
        ["b", r + n * 0.28, 0.884, 0.02, 0.52, 0.01, 0.4, "metal"],
        ["b", r + n * 0.28, 0.8915, 0.02, 0.46, 0.004, 0.34, "graphite"],
        ...xi(r + n * 0.28, 0.89, -0.22),
        ["v", r + n * 0.52, 0.89, -0.14, 0.1, 0.2, 0.1, "ceramic2", { f: ys }],
        ["r", r + n * 0.5, 0.89, -0.24, 0.3, 0.4, 0.022, "wood"],
        [
          "v",
          r + n * 0.92,
          0.89,
          -0.06,
          0.28,
          0.1,
          0.28,
          "ceramic2",
          { f: rs },
        ],
      ),
      { w: e, d: 0.66, clear: 0.85, tall: t, noWin: t, p: s }
    );
  },
  di = (e, t) => [
    ["c", e, 0.62, t, 0.36, 0.06, 0.36, "fabric2"],
    ["q", e, 0.7, t + 0.15, 0.36, 0.16, 0.05, "fabric2", { r: 0.024 }],
    ...gs(0.28, 0.28, (s, n, o, a) => [
      "g",
      e + s * 0.7,
      0,
      t + n * 0.7,
      0.024,
      0.62,
      0.024,
      "chairleg",
      { k: 0.8, dx: o * 0.05, dz: a * 0.05 },
    ]),
    ["b", e, 0.2, t + 0.16, 0.26, 0.016, 0.016, "chairleg"],
  ],
  pi = (e, t, s) => {
    let n = Math.max(1, Math.round(e / 0.5)),
      o = [["b", 0, 0, -0.012, e, s, t - 0.026, "cab"]];
    for (let a = 0; a < n; a++) {
      let r = ((a - (n - 1) / 2) * e) / n;
      o.push(
        ["b", r, 0.06, t / 2 - 0.012, e / n - 0.005, s - 0.075, 0.022, "cab"],
        [
          "b",
          r + (a % 2 ? -1 : 1) * (e / n / 2 - 0.03),
          0.85,
          t / 2 + 0.007,
          0.012,
          0.5,
          0.018,
          "handle",
        ],
      );
    }
    return { w: e, d: t, clear: 0.6, tall: !0, p: o };
  },
  mi = (e, t, s) => [
    ["r", e, t, s, 0.32, 0.014, 0.22, "metal"],
    ["r", e, t + 0.012, s - 0.115, 0.32, 0.21, 0.01, "screen", { t: 0.22 }],
  ],
  bi = (e, t, s) => [
    ["c", e, t, s, 0.15, 0.015, 0.15, "metal"],
    ["c", e, t, s, 0.012, 0.38, 0.012, "metal"],
    ["v", e, t + 0.36, s, 0.2, 0.1, 0.2, "metal", { f: gi }],
  ],
  $t = {
    bed2: (e = 1.6, t = 2) => ({ ...hi(e, t, !1), w: e, d: t }),
    sofa2: (e = 2.2, t = 0.95) => ci(e, t),
    oval: (e = 1.2, t = 0.8, s = 0.75) => {
      let n = [];
      for (let a = 0; a < 64; a++)
        n.push([
          (e / 2) * Math.cos((a * Jn) / 64),
          (t / 2) * Math.sin((a * Jn) / 64),
        ]);
      let o = Math.min(e, t);
      return {
        w: e,
        d: t,
        p: [
          ["p", n, s - 0.035, 0.035, "stone", 0.014],
          [
            "v",
            0,
            0,
            0,
            o * 0.56,
            s - 0.035,
            o * 0.56,
            "metal",
            {
              f: [
                [0, 0],
                [1, 0],
                [1, 0.03],
                [0.9, 0.05],
                [0.34, 0.12],
                [0.2, 0.3],
                [0.18, 0.8],
                [0.36, 0.97],
                [0.5, 1],
                [0, 1],
              ],
            },
          ],
          ...(o > 0.5 && s > 0.6
            ? Mi(0, s, 0)
            : o > 0.34
              ? [["v", o * 0.08, s, 0, 0.1, 0.15, 0.1, "ceramic2", { f: ys }]]
              : []),
        ],
      };
    },
    desk2: (e = 1.2, t = 0.5, s = 0.75) => ({
      w: e,
      d: t,
      p: [
        ["r", 0, s - 0.035, 0, e, 0.035, t, "veneer"],
        ["b", -e / 2 + 0.02, 0, 0, 0.035, s - 0.035, t - 0.02, "veneer"],
        ["b", e / 2 - 0.02, 0, 0, 0.035, s - 0.035, t - 0.02, "veneer"],
        ["b", 0, s - 0.17, -0.01, e - 0.08, 0.13, t - 0.06, "veneer"],
        ...(e > 0.8
          ? [
              ...mi(-e * 0.08, s, 0.02),
              ...bi(e * 0.36, s, -t * 0.24),
              ["b", -e * 0.38, s, -t * 0.2, 0.2, 0.24, 0.15, "books"],
            ]
          : [["v", 0, s, 0, 0.1, 0.16, 0.1, "ceramic2", { f: Is }]]),
      ],
    }),
    square2: (e = 0.7, t = 0.7, s = 0.4) => ({
      w: e,
      d: t,
      p: [
        ["q", 0, s - 0.05, 0, e, 0.05, t, "stone", { r: 0.012 }],
        ["q", 0, 0, 0, e * 0.6, s - 0.05, t * 0.6, "veneer", { r: 0.02 }],
        ...(e > 0.5
          ? [
              ["b", e * 0.1, s, t * 0.06, 0.24, 0.03, 0.17, "books"],
              [
                "v",
                -e * 0.2,
                s,
                -t * 0.1,
                0.12,
                0.12,
                0.12,
                "ceramic2",
                { f: ys },
              ],
            ]
          : []),
      ],
    }),
    counter: (e = 2, t = 0.6) => ({ w: e, d: t, p: vi(e, t) }),
    island2: (e = 1.8, t = 0.9) => ({
      w: e,
      d: t,
      p: [
        ["b", 0, 0.08, 0, e - 0.06, 0.79, t - 0.1, "cab"],
        ["b", 0, 0, 0, e - 0.16, 0.08, t - 0.2, "metal"],
        ["r", 0, 0.87, 0, e, 0.04, t, "stone"],
        ...Vr(Math.max(1, Math.round(e / 0.6)), (s) => {
          let n = Math.max(1, Math.round(e / 0.6)),
            o = (e - 0.06) / n;
          return [
            [
              "b",
              (s - (n - 1) / 2) * o,
              0.1,
              t / 2 - 0.045,
              o - 0.005,
              0.75,
              0.016,
              "cab",
            ],
          ];
        }),
        ["v", -e * 0.22, 0.91, 0, 0.32, 0.1, 0.32, "ceramic2", { f: rs }],
      ],
    }),
    closet: (e = 1.8, t = 0.6, s = 2.35) => pi(e, t, s),
    dresser: (e = 1.2, t = 0.45) => ({
      w: e,
      d: t,
      p: [
        ["r", 0, 0.14, 0, e, 0.6, t - 0.02, "wood"],
        ...Kn(
          e - 0.02,
          t - 0.02,
          0.57,
          0.155,
          Math.max(1, Math.round(e / 0.6)),
          2,
        ),
        ...gs(e - 0.12, t - 0.1, (s, n, o, a) => [
          "g",
          s,
          0,
          n,
          0.03,
          0.14,
          0.03,
          "metal",
          { k: 0.6 },
        ]),
        ...(e > 0.7
          ? [
              ["v", -e * 0.3, 0.74, 0, 0.17, 0.3, 0.17, "ceramic2", { f: Is }],
              ["b", e * 0.2, 0.74, 0, 0.26, 0.035, 0.19, "books"],
              ["v", e * 0.2, 0.775, 0, 0.12, 0.08, 0.12, "accent", { f: rs }],
            ]
          : []),
      ],
    }),
    nightstand: (e = 0.45, t = 0.4) => ({ ...wi(e, t) }),
    basin2: (e = 0.5, t = 0.4) => ({ ...qn(e, t) }),
    vanity2: (e = 0.95, t = 0.5) => qn(e, t),
    tub: (e = 1.7, t = 0.75) => Jr(e, t),
    shower2: (e = 0.9, t = 0.9) => ui(e, t),
    panel: (e = 1.2, t = 0.05) => ({
      w: e,
      d: t,
      p: [
        [
          "r",
          0,
          0.95,
          0,
          e,
          e * 0.57 > 0.85 ? 0.85 : e * 0.57,
          Math.min(t, 0.04),
          "screen",
        ],
        ["b", 0, 1.1, -0.02, e * 0.5, 0.3, 0.02, "metal"],
      ],
    }),
    greenwall: (e = 1.2, t = 0.05, s = 2.4) => {
      let n = [["b", 0, 0.3, 0, e, s - 0.3, t, "moss"]];
      for (let o = 0; o < e * (s - 0.3) * 70; o++) {
        let a = 0.13 + 0.13 * qs(o, 3);
        n.push([
          "l",
          (qs(o, 1) - 0.5) * (e - 0.12),
          0.33 + qs(o, 2) * (s - 0.5),
          t / 2 - 0.03,
          a * 0.5,
          a * 0.5,
          0.3 + qs(o, 4) * 2.5,
          o % 3 ? "leaf" : "leaf2",
          a,
        ]);
      }
      return { w: e, d: t, p: n };
    },
    plant2: (e = 0.5) =>
      li(
        Math.max(0.55, Math.min(1.7, e * 3)),
        Math.max(0.4, e * 1.25),
        Math.max(0.2, Math.min(0.36, e * 0.62)),
      ),
    leaf: (e = 0.7, t = 0.04, s = 2.1) => ({
      w: e,
      d: t,
      flat: !1,
      p: [
        ["b", 0, 0.01, 0, e, s - 0.02, t, "veneer"],
        ["b", e / 2 - 0.08, 1.02, 0.04, 0.12, 0.016, 0.04, "handle"],
        ["b", e / 2 - 0.08, 1.02, -0.04, 0.12, 0.016, 0.04, "handle"],
      ],
    }),
    cabinet: (e = 1.8, t = 0.4, s = 2.6) => Yr(e, t, s),
    stool: (e = 0.46) => ({
      w: 0.4,
      d: 0.4,
      p:
        e > 0.55
          ? di(0, 0).map((t) =>
              t[0] === "g"
                ? [...t.slice(0, 5), e - 0.05, ...t.slice(6)]
                : [t[0], t[1], t[2] + e - 0.65, ...t.slice(3)],
            )
          : [
              ["c", 0, e - 0.09, 0, 0.38, 0.09, 0.38, "fabric2"],
              ...gs(0.24, 0.24, (t, s, n, o) => [
                "g",
                t,
                0,
                s,
                0.026,
                e - 0.08,
                0.026,
                "chairleg",
                { k: 0.7, dx: n * 0.03, dz: o * 0.03 },
              ]),
            ],
    }),
    task: () => ({
      w: 0.62,
      d: 0.62,
      p: [
        ...Array.from({ length: 5 }, (e, t) => {
          let s = (t * Jn) / 5 + 0.3;
          return [
            [
              "g",
              Math.cos(s) * 0.14,
              0.05,
              Math.sin(s) * 0.14,
              0.036,
              0.05,
              0.036,
              "metal",
              { k: 0.7, dx: Math.cos(s) * 0.16, dz: Math.sin(s) * 0.16 },
            ],
            [
              "c",
              Math.cos(s) * 0.29,
              0,
              Math.sin(s) * 0.29,
              0.055,
              0.055,
              0.055,
              "metal",
            ],
          ];
        }).flat(),
        ["c", 0, 0.08, 0, 0.05, 0.36, 0.05, "metal"],
        [
          "q",
          0,
          0.43,
          0.02,
          0.5,
          0.08,
          0.48,
          "fabric2",
          { r: 0.036, p: 0.012 },
        ],
        [
          "q",
          0,
          0.58,
          -0.23,
          0.46,
          0.52,
          0.05,
          "fabric2",
          { r: 0.025, p: 0.012, t: -0.14 },
        ],
        ["b", 0, 0.44, -0.24, 0.05, 0.24, 0.02, "metal"],
        ...[-1, 1].flatMap((e) => [
          ["g", e * 0.27, 0.46, 0.02, 0.024, 0.2, 0.024, "metal", { k: 1 }],
          ["r", e * 0.27, 0.65, 0.02, 0.05, 0.025, 0.26, "metal"],
        ]),
      ],
    }),
    seat: (e = 0.48, t = 0.5) =>
      e > 0.62 && t > 0.58 ? Qr(e, t) : { w: e, d: t, p: Zn(0, 0, 1, e, t) },
    table: (e = 1.8, t = 0.8, s = 0.75) => fi(e, t, s),
    square: (e = 0.66, t = 0.4) => $t.square2(e, e, t),
    round: (e = 0.3, t = 0.42) => $t.oval(2 * e, 2 * e, t),
    basin: () => qn(0.5, 0.36),
    sofa: (e = 2.4) => ({ ...ci(e, 0.98), clear: 0.5 }),
    coffee: () => ({
      w: 1.25,
      d: 0.72,
      p: [
        ["q", -0.12, 0.3, 0, 0.98, 0.055, 0.68, "stone", { r: 0.02 }],
        ...[-0.4, 0.16].map((e) => [
          "q",
          e,
          0,
          0,
          0.1,
          0.3,
          0.46,
          "wood",
          { r: 0.03 },
        ]),
        ["c", 0.42, 0.39, 0.1, 0.46, 0.03, 0.46, "wood"],
        ["c", 0.42, 0, 0.1, 0.05, 0.39, 0.05, "metal"],
        ["c", 0.42, 0, 0.1, 0.3, 0.015, 0.3, "metal"],
        ["b", -0.26, 0.355, 0.06, 0.3, 0.035, 0.22, "books"],
        ["b", -0.25, 0.39, 0.06, 0.24, 0.028, 0.18, "white"],
        ["v", 0.08, 0.355, -0.1, 0.15, 0.2, 0.15, "ceramic2", { f: Is }],
        ["v", 0.44, 0.42, 0.1, 0.2, 0.07, 0.2, "ceramic2", { f: rs }],
      ],
    }),
    tv: () => ({
      w: 2.2,
      d: 0.42,
      clear: 0.5,
      p: [
        ["r", 0, 0.2, 0, 2.2, 0.32, 0.4, "wood"],
        ...Kn(2.18, 0.4, 0.3, 0.21, 3, 1),
        ["b", 0, 0.16, -0.03, 2, 0.04, 0.3, "metal"],
        ["r", 0, 0.8, -0.19, 1.45, 0.83, 0.03, "screen"],
        ["v", -0.9, 0.52, 0, 0.17, 0.3, 0.17, "ceramic2", { f: Is }],
        ["b", 0.8, 0.52, 0.02, 0.34, 0.24, 0.16, "books"],
      ],
    }),
    rug: (e = 2.8, t = 2) => ({
      w: e,
      d: t,
      flat: !0,
      p: [["r", 0, 0, 0, e, 0.014, t, "rug"]],
    }),
    plant: () => ({ ...li(1.65, 0.7, 0.34), w: 0.5, d: 0.5 }),
    floorlamp: () => ({
      w: 0.4,
      d: 0.4,
      p: [
        ["c", 0, 0, 0, 0.28, 0.02, 0.28, "metal"],
        ["c", 0, 0, 0, 0.018, 1.42, 0.018, "metal"],
        ["v", 0, 1.36, 0, 0.4, 0.28, 0.4, "shade", { f: yi }],
      ],
    }),
    dining: (e = 6) => {
      let t = e > 4 ? 1.9 : 1.35,
        s = fi(t, 0.92, 0.75, "wood").p,
        n = e / 2;
      for (let o = 0; o < n; o++) {
        let a = (o - (n - 1) / 2) * (t / n);
        s.push(...Zn(a, 0.6, -1), ...Zn(a, -0.6, 1));
      }
      return { w: t + 0.1, d: 1.75, p: s, pend: !0 };
    },
    bed: (e = 1.6, t = !0) => hi(e, 2.05, t),
    wardrobe: (e = 1.8) => pi(e, 0.62, 2.4),
    kitchen: Kr,
    island: () => ({
      w: 1.9,
      d: 1.4,
      pend: !0,
      p: [
        ["b", 0, 0.08, -0.2, 1.8, 0.79, 0.8, "cab"],
        ["b", 0, 0, -0.2, 1.7, 0.08, 0.7, "metal"],
        ["r", 0, 0.87, -0.08, 1.9, 0.04, 1.1, "stone"],
        ["v", -0.45, 0.91, -0.1, 0.32, 0.1, 0.32, "ceramic2", { f: rs }],
        ...[-0.55, 0, 0.55].flatMap((e) => di(e, 0.52)),
      ],
    }),
    vanity: () => qn(0.95, 0.5),
    toilet: qr,
    shower: () => ui(1.2, 0.9),
    desk: () => ({
      w: 1.4,
      d: 1.2,
      p: [
        ["r", 0, 0.72, -0.25, 1.4, 0.032, 0.66, "wood"],
        ...$r(1.28, 0.54, 0.72).map((e) => [
          e[0],
          e[1],
          e[2],
          e[3] - 0.25,
          ...e.slice(4),
        ]),
        ...mi(0, 0.752, -0.2),
        ...bi(0.55, 0.752, -0.44),
        ["b", -0.52, 0.752, -0.46, 0.26, 0.24, 0.16, "books"],
        ...Zn(0, 0.36, -1),
      ],
    }),
    shelf: () => ({
      w: 1,
      d: 0.32,
      clear: 0.4,
      tall: !0,
      noWin: !0,
      p: [
        ["b", -0.49, 0, 0, 0.022, 2, 0.3, "wood"],
        ["b", 0.49, 0, 0, 0.022, 2, 0.3, "wood"],
        ...[0, 0.4, 0.8, 1.2, 1.6, 1.98].map((e) => [
          "b",
          0,
          e,
          0,
          0.96,
          0.022,
          0.3,
          "wood",
        ]),
        ["b", -0.2, 0.422, 0, 0.5, 0.26, 0.18, "books"],
        ["v", 0.28, 0.422, 0, 0.17, 0.26, 0.17, "ceramic2", { f: Is }],
        ["b", 0.12, 0.822, 0, 0.6, 0.25, 0.18, "books"],
        ["v", -0.3, 1.222, 0, 0.24, 0.1, 0.24, "ceramic2", { f: rs }],
        ["b", 0.2, 1.222, 0, 0.42, 0.24, 0.18, "books"],
        ["r", -0.2, 0.022, 0, 0.42, 0.26, 0.26, "fabric"],
        ["r", 0.25, 0.022, 0, 0.42, 0.26, 0.26, "fabric"],
      ],
    }),
    pendant: (e = 0.2) => ({
      w: 0.34,
      d: 0.34,
      p: [["v", 0, 0, 0, 0.34, e, 0.34, "metal", { f: gi }]],
    }),
  };
function to(e) {
  let t = [];
  for (let s of e.items) {
    let n =
      s.k === "raw"
        ? { w: 0, d: 0, p: s.p, flat: s.flat }
        : typeof $t[s.k] == "function" && Object.hasOwn($t, s.k)
          ? $t[s.k](...s.a)
          : null;
    if (!n) continue;
    let o = (s.r * Math.PI) / 180;
    t.push({
      src: s,
      k: s.k,
      x: s.x,
      z: s.y,
      ux: s.k === "raw" ? 1 : Math.sin(o),
      uz: s.k === "raw" ? 0 : -Math.cos(o),
      P: n,
      room: -1,
    });
  }
  return { items: t };
}
function ki(e, t) {
  let { c: s, N: n, zone: o } = t,
    a = Uint8Array.from(t.solid),
    r = [],
    i = (u, m, x, N, H, S, j) => {
      let E = Math.max(2, Math.ceil(H / s) + 1),
        z = Math.max(2, Math.ceil(S / s) + 1);
      for (let B = 0; B < z; B++)
        for (let F = 0; F < E; F++) {
          let Y = -H / 2 + (H * F) / (E - 1),
            Z = -S / 2 + (S * B) / (z - 1),
            T = t.at(u + x * Y - N * Z, m + N * Y + x * Z);
          if (j(T) === !1) return !1;
        }
      return !0;
    },
    h = [],
    f = new Uint8Array(n);
  for (let u of e.walls) {
    let m = oe(u);
    for (let x of Ce(e, u)) {
      let N = (x.a + x.b) / 2,
        H = u.x1 + m.ux * N,
        S = u.y1 + m.uy * N,
        j = x.b - x.a;
      if (x.lo < 0.3) {
        let E = x.o.type === "door" ? 0.95 : 0.8;
        i(H, S, m.ux, m.uy, j + 0.1, u.t + 2 * E, (z) => {
          z >= 0 && (a[z] = Math.max(a[z], 2));
        });
      } else
        i(H, S, m.ux, m.uy, j, u.t + 0.7, (E) => {
          E >= 0 && (f[E] = 1);
        });
    }
  }
  let d = (u, m, x, N, H, S, j) =>
      i(
        x,
        N,
        H,
        S,
        m.w - 0.02,
        m.d - 0.02,
        (E) => !!(E >= 0 && u.has(o[E]) && !a[E] && !(j && f[E])),
      ),
    M = (u, m, x, N, H, S) => {
      if ((r.push({ x: m, z: x, ux: N, uz: H, P: u, room: S }), !u.flat))
        return (
          i(m, x, N, H, u.w, u.d, (j) => {
            j >= 0 && !a[j] && (a[j] = 3);
          }),
          u.clear &&
            i(
              m - (H * (u.d + u.clear)) / 2,
              x + (N * (u.d + u.clear)) / 2,
              N,
              H,
              u.w,
              u.clear,
              (j) => {
                j >= 0 && !a[j] && (a[j] = 4);
              },
            ),
          r[r.length - 1]
        );
    },
    y = (u, m, x = () => 0) => {
      let N = new Set([u]),
        H = null,
        S = -1e9;
      for (let j of e.walls) {
        let E = oe(j);
        for (let z of [1, -1]) {
          let B = E.nx * z,
            F = E.ny * z,
            Y = F,
            Z = -B,
            T = j.t / 2 + m.d / 2 + 0.012,
            C = [],
            G = () => {
              if (!C.length) return;
              let et = (C[0] + C[C.length - 1]) / 2,
                nt = C[C.length - 1] - C[0],
                Q = [
                  et,
                  C[0],
                  C[C.length - 1],
                  ...C.filter((ot, q) => q % 5 === 0),
                ];
              for (let ot of Q) {
                let q = j.x1 + E.ux * ot + B * T,
                  st = j.y1 + E.uy * ot + F * T,
                  mt = x(
                    q,
                    st,
                    B,
                    F,
                    ot === et,
                    nt,
                    ot === C[0] || ot === C[C.length - 1],
                  );
                mt > S &&
                  ((S = mt), (H = { x: q, z: st, ux: Y, uz: Z, nx: B, nz: F }));
              }
              C = [];
            };
          for (let et = m.w / 2; et <= E.L - m.w / 2 + 1e-6; et += 0.1) {
            let nt = j.x1 + E.ux * et + B * T,
              Q = j.y1 + E.uy * et + F * T;
            d(N, m, nt, Q, Y, Z, m.noWin) &&
            (!m.clear ||
              i(
                nt + (B * (m.d + m.clear)) / 2,
                Q + (F * (m.d + m.clear)) / 2,
                Y,
                Z,
                m.w - 0.1,
                m.clear,
                (q) => q >= 0 && t.reg[q] > 1 && a[q] !== 3 && !t.solid[q],
              ))
              ? C.push(et)
              : G();
          }
          G();
        }
      }
      return H;
    },
    c = (u, m, x) => {
      for (let N of m) {
        let H = y(u, N, x);
        if (H)
          return Object.assign(H, {
            item: M(N, H.x, H.z, H.ux, H.uz, u),
            P: N,
          });
      }
      return null;
    },
    g = [];
  for (let u of e.walls) {
    let m = oe(u);
    for (let x of Ce(e, u))
      x.lo < 0.3 &&
        x.o.type !== "slide" &&
        g.push([u.x1 + m.ux * x.o.p, u.y1 + m.uy * x.o.p]);
  }
  let p = (u, m) =>
      Math.min(6, ...g.map((x) => Math.hypot(x[0] - u, x[1] - m))),
    k = (u, m, x = 0.5) => {
      let N = En(t, (j) => o[j] !== u || a[j] === 3 || a[j] === 1),
        H = null,
        S = -1;
      for (let [j, E] of [
        [1, 0],
        [0, 1],
      ])
        for (let z = 0; z < n; z += 3) {
          if (N[z] < m.d / 2 + x * 0.6 || N[z] <= S) continue;
          let [B, F] = t.pos(z);
          d(new Set([u]), m, B, F, j, E) &&
            ((S = N[z]), (H = { x: B, z: F, ux: j, uz: E }));
        }
      return (H && M(m, H.x, H.z, H.ux, H.uz, u), H);
    },
    A = (u) => t.zones.some((m) => m.type === u),
    v = t.zones.map((u, m) => [u, m]);
  for (let [u, m] of v) {
    let x = u.c,
      N = (H, S, j, E, z, B) => B * 0.4 + (z ? 0.5 : 0) + p(H, S) * 0.35;
    if (u.type === "living") {
      let H = c(
        m,
        [$t.sofa(2.7), $t.sofa(2.3), $t.sofa(1.8)].filter(
          (j) => u.area > 16 || j.w < 2.5,
        ),
        (j, E, z, B, F, Y) =>
          (F ? 1 : 0) +
          p(j, E) * 0.3 +
          ((x[0] - j) * z + (x[1] - E) * B) * 0.6 -
          Math.abs((x[0] - j) * B - (x[1] - E) * z) * 0.8,
      );
      if (H) {
        let j = (F) => [H.x + H.nx * F, H.z + H.nz * F],
          E = j(1.15);
        u.area > 13 && M($t.rug(3, 2.1), ...E, H.ux, H.uz, m);
        let z = $t.coffee(),
          B = j(1.25);
        ((d(new Set([m]), z, ...B, H.ux, H.uz) || t.zone[t.at(...B)] === m) &&
          M(z, ...B, H.ux, H.uz, m),
          c(
            m,
            [$t.tv()],
            (F, Y, Z, T) =>
              (Z * H.nx + T * H.nz < -0.9
                ? 6
                : Z * H.nx + T * H.nz < 0.5
                  ? 1
                  : -4) -
              Math.abs((F - H.x) * H.ux + (Y - H.z) * H.uz) * 1.5,
          ));
      }
      !A("dining") && !A("kitchen") && u.area > 26 && k(m, $t.dining(6));
      let S = (j, E, z, B, F, Y, Z) => (Z ? 2 : 0) + p(j, E) * 0.1;
      (c(m, [$t.plant()], S),
        c(
          m,
          [$t.floorlamp()],
          (j, E, ...z) =>
            S(j, E, ...z) - (H ? Math.hypot(j - H.x, E - H.z) * 0.7 : 0),
        ));
    } else if (u.type === "kitchen") {
      let H = c(
        m,
        [4.8, 4.2, 3.6, 3, 2.4, 1.9]
          .flatMap((S) => [$t.kitchen(S, !0)])
          .concat([3.6, 2.4, 1.8].map((S) => $t.kitchen(S, !1))),
        N,
      );
      u.area > 17
        ? A("dining") || k(m, $t.dining(6), 0.8)
        : u.area > 12
          ? k(m, $t.island(), 0.8)
          : u.area > 9 && !A("dining") && k(m, $t.dining(4), 0.4);
    } else if (u.type === "dining") k(m, $t.dining(u.area > 9 ? 6 : 4), 0.3);
    else if (u.type === "master" || u.type === "bed") {
      let H = u.type === "master" || u.area > 13,
        S = c(
          m,
          H
            ? [
                $t.bed(1.8),
                $t.bed(1.6),
                $t.bed(1.4),
                $t.bed(1.4, !1),
                $t.bed(0.9, !1),
              ]
            : [$t.bed(1.2, !1), $t.bed(0.9, !1)],
          (j, E, z, B, F, Y, Z) =>
            p(j, E) * 0.5 +
            (H ? (F ? 1.2 : 0) : Z ? 1 : 0) +
            (f[t.at(j - z * 0.7, E - B * 0.7)] ? -1 : 0),
        );
      (S &&
        H &&
        u.area > 12 &&
        M(
          $t.rug(2.6, 1.7),
          S.x + S.nx * 0.55,
          S.z + S.nz * 0.55,
          S.ux,
          S.uz,
          m,
        ),
        c(
          m,
          [2.4, 1.8, 1.2, 0.9].map((j) => $t.wardrobe(j)),
          (j, E, z, B, F, Y, Z) => (Z ? 1 : 0) + Y * 0.1,
        ),
        !H && u.area > 7.5 && c(m, [$t.desk()], (j, E) => p(j, E) * 0.3),
        H &&
          u.area > 14 &&
          c(m, [$t.plant()], (j, E, z, B, F, Y, Z) => (Z ? 1 : 0)));
    } else
      u.type === "bath"
        ? (u.area > 2.6 &&
            c(
              m,
              [$t.shower()],
              (H, S, j, E, z, B, F) => (F ? 2 : 0) + p(H, S) * 0.8,
            ),
          c(m, [$t.toilet()], (H, S, j, E, z, B, F) => p(H, S) * 0.4),
          u.area > 1.8 &&
            c(m, [$t.vanity()], (H, S, j, E, z) => (z ? 1 : 0) - p(H, S) * 0.2))
        : u.type === "office"
          ? (c(m, [$t.desk()], (H, S, j, E, z) => (z ? 1 : 0) + p(H, S) * 0.3),
            c(m, [$t.shelf()], N),
            u.area > 9 &&
              c(m, [$t.plant()], (H, S, j, E, z, B, F) => (F ? 1 : 0)))
          : u.type === "store"
            ? c(m, [$t.shelf(), $t.wardrobe(1.2)], N)
            : u.type === "balcony" &&
              c(m, [$t.plant()], (H, S, j, E, z, B, F) => (F ? 1 : 0));
  }
  return { items: r, busy: a };
}
var eo = class {
  constructor(t, s, n) {
    ((this.cv = t),
      (this.g = t.getContext("2d")),
      (this.tool = "sel"),
      (this.sel = null),
      (this.v = { s: 50, x: 0, y: 0 }),
      (this.hist = []),
      (this.onchange = s),
      (this.onselect = n),
      (this.under = null),
      (this.showU = !0),
      (this.P = new Map()),
      (this.draft = null),
      t.addEventListener("pointerdown", (o) => this.down(o)),
      t.addEventListener("pointermove", (o) => this.move(o)));
    for (let o of ["pointerup", "pointercancel"])
      t.addEventListener(o, (a) => this.up(a));
    t.addEventListener(
      "wheel",
      (o) => {
        (o.preventDefault(),
          this.zoom(Math.exp(-o.deltaY * 0.0015), o.offsetX, o.offsetY));
      },
      { passive: !1 },
    );
  }
  set(t) {
    ((this.plan = t),
      (this.sel = null),
      (this.R = null),
      (this.hist = []),
      this.calc());
  }
  snap() {
    (this.hist.push(JSON.stringify(this.plan)),
      this.hist.length > 60 && this.hist.shift());
  }
  undo() {
    let t = this.hist.pop();
    if (!t) return;
    let s = JSON.parse(t);
    for (let n in this.plan) delete this.plan[n];
    (Object.assign(this.plan, s),
      (this.sel = null),
      this.onselect(null),
      this.changed());
  }
  changed() {
    (this.onchange(),
      this.draw(),
      clearTimeout(this.t),
      (this.t = setTimeout(() => this.calc(), 200)));
  }
  calc() {
    try {
      this.R = this.plan.walls.length ? Je(this.plan) : null;
    } catch {
      this.R = null;
    }
    this.draw();
  }
  size(t, s) {
    let n = (this.d = Math.min(devicePixelRatio || 1, 2));
    ((this.cv.width = t * n),
      (this.cv.height = s * n),
      (this.w = t),
      (this.h = s),
      this.draw());
  }
  fit() {
    let t = 1e9,
      s = 1e9,
      n = -1e9,
      o = -1e9;
    for (let r of this.plan.walls)
      ((t = Math.min(t, r.x1, r.x2)),
        (n = Math.max(n, r.x1, r.x2)),
        (s = Math.min(s, r.y1, r.y2)),
        (o = Math.max(o, r.y1, r.y2)));
    if (this.plan.walls.length === 0) {
      let r = this.under;
      r
        ? ((t = r.x),
          (s = r.y),
          (n = r.x + r.cv.width * r.s),
          (o = r.y + r.cv.height * r.s))
        : ((t = s = 0), (n = 12), (o = 9));
    }
    let a = (this.v.s = Math.min(
      (this.w - 90) / (n - t + 0.1),
      (this.h - 90) / (o - s + 0.1),
    ));
    ((this.v.x = this.w / 2 - ((t + n) / 2) * a),
      (this.v.y = this.h / 2 - ((s + o) / 2) * a),
      this.draw());
  }
  zoom(t, s, n) {
    let o = this.v,
      a = Ht(o.s * t, 4, 900);
    ((t = a / o.s),
      (o.x = s - (s - o.x) * t),
      (o.y = n - (n - o.y) * t),
      (o.s = a),
      this.draw());
  }
  m(t) {
    return [
      (t.offsetX - this.v.x) / this.v.s,
      (t.offsetY - this.v.y) / this.v.s,
    ];
  }
  hit(t, s) {
    let n = 12 / this.v.s,
      o = this.plan.labels.find(
        (h) =>
          Math.abs(h.x - t) < 34 / this.v.s &&
          Math.abs(h.y - s) < 18 / this.v.s,
      ),
      a = o ? { k: "label", id: o.id } : null;
    if (((this.alt = null), a && !this.fp)) return a;
    let r = null,
      i = 1e9;
    for (let h of this.plan.ops) {
      let f = this.wall(h.w),
        d = oe(f),
        M = bs(t, s, f);
      Math.abs(M.s - h.p) < h.len / 2 + n * 0.3 &&
        M.d < f.t / 2 + n &&
        M.d < i &&
        ((i = M.d), (r = { k: "op", id: h.id }));
    }
    if (r && !a) return r;
    if (((r = null), (i = 1e9), this.fp))
      for (let h = this.fp.length - 1; h >= 0; h--) {
        let f = this.fp[h];
        if (f.P.flat) continue;
        let d = this.ibox(f);
        if (
          Math.abs((t - d[0]) * f.ux + (s - d[1]) * f.uz) <
            d[2] / 2 + n * 0.3 &&
          Math.abs(-(t - d[0]) * f.uz + (s - d[1]) * f.ux) < d[3] / 2 + n * 0.3
        )
          return (
            (this.alt = a),
            { k: "item", id: this.plan.items.indexOf(f.src) }
          );
      }
    if (a) return a;
    for (let h of this.plan.walls) {
      let f = bs(t, s, h).d - h.t / 2;
      f < n && f < i && ((i = f), (r = { k: "wall", id: h.id }));
    }
    return r;
  }
  ibox(t) {
    if (t.P.w) return [t.x, t.z, t.P.w, t.P.d];
    let s = t.src.c;
    return s ? [t.x + s[0], t.z + s[1], s[2], s[3]] : [t.x, t.z, 0.5, 0.5];
  }
  wall(t) {
    return this.plan.walls.find((s) => s.id === t);
  }
  get() {
    let t = this.sel;
    return t
      ? t.k === "item"
        ? this.plan.items?.[t.id]
        : this.plan[{ wall: "walls", op: "ops", label: "labels" }[t.k]].find(
            (s) => s.id === t.id,
          )
      : null;
  }
  snapPt(t, s, n, o) {
    let a = 11 / this.v.s,
      r = Math.round(t * 20) / 20,
      i = Math.round(s * 20) / 20,
      h = a,
      f = a;
    n &&
      (Math.abs(t - n[0]) < a * 1.4 && (r = n[0]),
      Math.abs(s - n[1]) < a * 1.4 && (i = n[1]));
    for (let d of this.plan.walls)
      if (!o?.has(d.id))
        for (let [M, y] of [
          [d.x1, d.y1],
          [d.x2, d.y2],
        ])
          (Math.abs(M - t) < h && ((h = Math.abs(M - t)), (r = M)),
            Math.abs(y - s) < f && ((f = Math.abs(y - s)), (i = y)));
    if (h === a && f === a) {
      for (let d of this.plan.walls)
        if (!o?.has(d.id)) {
          let M = bs(t, s, d),
            y = oe(d);
          M.d < a && ((r = d.x1 + y.ux * M.s), (i = d.y1 + y.uy * M.s));
        }
    }
    return [r, i];
  }
  ends(t, s) {
    let n = [];
    for (let o of this.plan.walls)
      for (let a of [1, 2])
        Math.hypot(o["x" + a] - t, o["y" + a] - s) < 0.03 && n.push([o, a]);
    return n;
  }
  down(t) {
    if (
      (this.cv.setPointerCapture(t.pointerId),
      this.P.set(t.pointerId, [t.offsetX, t.offsetY]),
      this.P.size === 2)
    ) {
      ((this.drag = null), (this.draft = null), (this.pinch = this.pd()));
      return;
    }
    let [s, n] = this.m(t),
      o = this.tool;
    if (((this.start = [t.offsetX, t.offsetY]), o === "wall")) {
      let f = this.snapPt(s, n);
      this.draft = [...f, ...f];
      return;
    }
    if (o === "label") {
      this.snap();
      let f = { id: we(), x: s, y: n, name: "\u05D7\u05D3\u05E8" };
      (this.plan.labels.push(f),
        this.pick({ k: "label", id: f.id }),
        this.changed());
      return;
    }
    if (o !== "sel") {
      let f = null,
        d = 30 / this.v.s;
      for (let M of this.plan.walls) {
        let y = bs(s, n, M);
        y.d < d && ((d = y.d), (f = [M, y]));
      }
      if (f) {
        this.snap();
        let M = Qn(o),
          y = f[1].L,
          c = Math.min(M.len, y * 0.9),
          g = {
            id: we(),
            w: f[0].id,
            p: Ht(f[1].s, c / 2, y - c / 2),
            len: c,
            type: o,
            sill: M.sill,
            head: M.head,
            flip: !1,
            side: !1,
          };
        (this.plan.ops.push(g),
          this.pick({ k: "op", id: g.id }),
          this.changed());
      }
      return;
    }
    let a = this.get();
    if (this.sel?.k === "wall" && a) {
      for (let f of [1, 2])
        if (Math.hypot(a["x" + f] - s, a["y" + f] - n) < 15 / this.v.s) {
          this.drag = {
            k: "end",
            L: this.ends(a["x" + f], a["y" + f]),
            o: f === 1 ? [a.x2, a.y2] : [a.x1, a.y1],
          };
          return;
        }
    }
    let r = this.sel,
      i = this.hit(s, n);
    if (
      ((i && r?.k === i.k && r.id === i.id) || (this.alt = null),
      this.pick(i),
      !i)
    ) {
      this.drag = { k: "pan", x: t.offsetX, y: t.offsetY };
      return;
    }
    let h = this.get();
    this.drag =
      i.k === "wall"
        ? {
            k: "wall",
            o: h,
            A: this.ends(h.x1, h.y1),
            B: this.ends(h.x2, h.y2),
            i: oe(h),
            b: [h.x1, h.y1, h.x2, h.y2],
            s: [s, n],
          }
        : { k: i.k, o: h, dx: h.x - s, dy: h.y - n };
  }
  pd() {
    let [t, s] = [...this.P.values()];
    return [
      Math.hypot(t[0] - s[0], t[1] - s[1]),
      (t[0] + s[0]) / 2,
      (t[1] + s[1]) / 2,
    ];
  }
  move(t) {
    if (!this.P.has(t.pointerId)) return;
    if ((this.P.set(t.pointerId, [t.offsetX, t.offsetY]), this.P.size === 2)) {
      let a = this.pd(),
        r = this.pinch;
      ((this.v.x += a[1] - r[1]),
        (this.v.y += a[2] - r[2]),
        this.zoom(a[0] / r[0], a[1], a[2]),
        (this.pinch = a));
      return;
    }
    let [s, n] = this.m(t);
    if (this.draft) {
      let a = this.snapPt(s, n, this.draft);
      return ((this.draft[2] = a[0]), (this.draft[3] = a[1]), this.draw());
    }
    let o = this.drag;
    if (o) {
      if (o.k === "pan")
        return (
          (this.v.x += t.offsetX - o.x),
          (this.v.y += t.offsetY - o.y),
          (o.x = t.offsetX),
          (o.y = t.offsetY),
          this.draw()
        );
      if (!o.on) {
        if (
          Math.hypot(t.offsetX - this.start[0], t.offsetY - this.start[1]) < 5
        )
          return;
        ((o.on = !0), this.snap());
      }
      if (o.k === "end") {
        let a = this.snapPt(s, n, o.o, new Set(o.L.map((r) => r[0].id)));
        for (let [r, i] of o.L) ((r["x" + i] = a[0]), (r["y" + i] = a[1]));
      } else if (o.k === "wall") {
        let a =
          Math.round(((s - o.s[0]) * o.i.nx + (n - o.s[1]) * o.i.ny) * 20) / 20;
        for (let [r, i] of o.A)
          ((r["x" + i] = o.b[0] + o.i.nx * a),
            (r["y" + i] = o.b[1] + o.i.ny * a));
        for (let [r, i] of o.B)
          ((r["x" + i] = o.b[2] + o.i.nx * a),
            (r["y" + i] = o.b[3] + o.i.ny * a));
      } else if (o.k === "op") {
        let a = bs(s, n, this.wall(o.o.w));
        o.o.p = Ht(
          Math.round(a.s * 20) / 20,
          o.o.len / 2,
          Math.max(o.o.len / 2, a.L - o.o.len / 2),
        );
      } else ((o.o.x = s + o.dx), (o.o.y = n + o.dy));
      (this.onselect(this.sel, !0), this.changed());
    }
  }
  up(t) {
    if ((this.P.delete(t.pointerId), this.draft)) {
      let [s, n, o, a] = this.draft;
      if (((this.draft = null), Math.hypot(o - s, a - n) > 0.15)) {
        this.snap();
        let r = this.plan.walls.map((h) => h.t).sort((h, f) => h - f),
          i = {
            id: we(),
            x1: s,
            y1: n,
            x2: o,
            y2: a,
            t: r[r.length >> 1] || 0.2,
          };
        (this.plan.walls.push(i),
          this.pick({ k: "wall", id: i.id }),
          this.changed());
      } else this.draw();
    }
    (this.alt && this.drag && !this.drag.on && this.pick(this.alt),
      (this.alt = null),
      (this.drag = null));
  }
  pick(t) {
    ((this.sel = t), this.onselect(t), this.draw());
  }
  del() {
    let t = this.sel;
    if (!t) return;
    if ((this.snap(), t.k === "item"))
      return (
        (this.plan.items = this.plan.items.filter((n, o) => o !== t.id)),
        this.pick(null),
        this.changed()
      );
    let s = { wall: "walls", op: "ops", label: "labels" }[t.k];
    ((this.plan[s] = this.plan[s].filter((n) => n.id !== t.id)),
      t.k === "wall" &&
        (this.plan.ops = this.plan.ops.filter((n) => n.w !== t.id)),
      this.pick(null),
      this.changed());
  }
  length(t, s) {
    let n = oe(t),
      o = this.ends(t.x2, t.y2);
    this.snap();
    for (let [a, r] of o)
      ((a["x" + r] = t.x1 + n.ux * s), (a["y" + r] = t.y1 + n.uy * s));
    this.changed();
  }
  scale(t) {
    this.snap();
    let s = this.plan;
    for (let o of s.walls) for (let a of ["x1", "y1", "x2", "y2"]) o[a] *= t;
    for (let o of s.ops) ((o.p *= t), (o.len *= t));
    for (let o of [...s.labels, ...(s.boxes || []), ...(s.items || [])])
      ((o.x *= t), (o.y *= t));
    for (let o of s.boxes || []) ((o.w *= t), (o.d *= t));
    let n = this.under;
    (n && ((n.s *= t), (n.x *= t), (n.y *= t)),
      (this.hist = []),
      this.fit(),
      this.changed());
  }
  draw() {
    if (!this.plan || !this.w) return;
    let t = this.g,
      { s, x: n, y: o } = this.v,
      a = getComputedStyle(this.cv),
      r = getComputedStyle(document.body).color,
      i =
        (matchMedia("(prefers-color-scheme:dark)").matches &&
          document.documentElement.dataset.theme !== "light") ||
        document.documentElement.dataset.theme === "dark",
      h = i ? "#6db3f2" : "#1667b7",
      f = a.backgroundColor;
    (t.setTransform(this.d, 0, 0, this.d, 0, 0),
      t.clearRect(0, 0, this.w, this.h));
    let d = (v) => v * s + n,
      M = (v) => v * s + o;
    if (s > 14) {
      ((t.strokeStyle = i ? "#262523" : "#eeece8"),
        (t.lineWidth = 1),
        t.beginPath());
      for (let v = Math.floor(-n / s); v < (this.w - n) / s; v++)
        (t.moveTo(d(v), 0), t.lineTo(d(v), this.h));
      for (let v = Math.floor(-o / s); v < (this.h - o) / s; v++)
        (t.moveTo(0, M(v)), t.lineTo(this.w, M(v)));
      t.stroke();
    }
    let y = this.under;
    y &&
      this.showU &&
      ((t.globalAlpha = this.plan.walls.length ? 0.5 : 0.9),
      t.drawImage(
        y.cv,
        d(y.x),
        M(y.y),
        y.cv.width * y.s * s,
        y.cv.height * y.s * s,
      ),
      (t.globalAlpha = 1));
    let c = kn(this.plan),
      g = y && this.showU;
    for (let v of this.plan.walls) {
      let u = oe(v),
        m = c[v.id],
        x = this.sel?.id === v.id,
        N = (S, j, E, z) => {
          ((t.strokeStyle = E),
            (t.lineWidth = Math.max(z * s, 1.5)),
            t.beginPath(),
            t.moveTo(d(v.x1 + u.ux * S), M(v.y1 + u.uy * S)),
            t.lineTo(d(v.x1 + u.ux * j), M(v.y1 + u.uy * j)),
            t.stroke());
        };
      t.globalAlpha = g ? 0.72 : 1;
      let H = -m.e0;
      for (let S of Ce(this.plan, v)) (N(H, S.a, x ? h : r, v.t), (H = S.b));
      (N(H, u.L + m.e1, x ? h : r, v.t), (t.globalAlpha = 1));
      for (let S of Ce(this.plan, v)) {
        let j = S.o,
          E = this.sel?.id === j.id,
          z = E ? h : r,
          B = (Y, Z) => [
            d(v.x1 + u.ux * Y + u.nx * Z),
            M(v.y1 + u.uy * Y + u.ny * Z),
          ];
        ((t.strokeStyle = z), (t.lineWidth = E ? 2.5 : 1.3));
        let F = (...Y) => {
          (t.beginPath(), Y.forEach((Z) => t.lineTo(...Z)), t.stroke());
        };
        if (j.type === "window" || j.type === "slide") {
          ((t.fillStyle = f), t.beginPath());
          for (let Y of [
            B(S.a, -v.t / 2),
            B(S.b, -v.t / 2),
            B(S.b, v.t / 2),
            B(S.a, v.t / 2),
          ])
            t.lineTo(...Y);
          (t.closePath(), t.fill(), t.stroke(), F(B(S.a, 0), B(S.b, 0)));
        } else if (j.type === "door" || j.type === "gdoor") {
          let Y = j.flip ? S.b : S.a,
            Z = j.side ? 1 : -1,
            T = S.b - S.a,
            C = B(Y, (Z * v.t) / 2),
            G = B(Y, Z * (v.t / 2 + T)),
            et = B(j.flip ? S.a : S.b, (Z * v.t) / 2);
          F(C, G);
          let nt = Math.atan2(G[1] - C[1], G[0] - C[0]),
            Q = Math.atan2(et[1] - C[1], et[0] - C[0]),
            ot = Q - nt;
          (ot > Math.PI && (ot -= 2 * Math.PI),
            ot < -Math.PI && (ot += 2 * Math.PI),
            (t.lineWidth = E ? 2 : 0.8),
            t.beginPath(),
            t.arc(...C, T * s, nt, Q, ot < 0),
            t.stroke());
        } else
          (t.setLineDash([5, 4]),
            F(B(S.a, v.t / 2), B(S.b, v.t / 2)),
            F(B(S.a, -v.t / 2), B(S.b, -v.t / 2)),
            t.setLineDash([]));
      }
    }
    for (let v of this.plan.boxes || [])
      ((t.fillStyle = v.lo < 0.1 ? "#808080" : "transparent"),
        (t.strokeStyle = i ? "#77736c" : "#a5a19a"),
        (t.lineWidth = 1),
        t.setLineDash(v.lo < 0.1 ? [] : [7, 5]),
        t.fillRect(d(v.x), M(v.y), v.w * s, v.d * s),
        t.strokeRect(d(v.x), M(v.y), v.w * s, v.d * s));
    if (
      (t.setLineDash([]), this.plan.items || (this.fp = null), this.plan.items)
    ) {
      {
        let u = this.plan.items
          .map((m) => m.k + m.x + "|" + m.y + "|" + m.r + (m.a || []))
          .join();
        this.itm !== u && ((this.itm = u), (this.fp = to(this.plan).items));
      }
      let v = this.sel?.k === "item" ? this.plan.items[this.sel.id] : null;
      ((t.strokeStyle = i ? "#8d8981" : "#8a867f"), (t.lineWidth = 0.8));
      for (let u of this.fp)
        for (let m of u.P.p) {
          if (m[0] === "l") continue;
          ((t.strokeStyle = u.src === v ? h : i ? "#8d8981" : "#8a867f"),
            (t.lineWidth = u.src === v ? 2 : 0.8));
          let x =
            m[0] === "p"
              ? m[1]
              : m[0] === "c"
                ? Array.from({ length: 20 }, (N, H) => [
                    m[1] + (Math.cos(H * 0.314) * m[4]) / 2,
                    m[3] + (Math.sin(H * 0.314) * m[6]) / 2,
                  ])
                : [
                    [-1, -1],
                    [1, -1],
                    [1, 1],
                    [-1, 1],
                  ].map((N) => [
                    m[1] + (N[0] * m[4]) / 2,
                    m[3] + (N[1] * m[6]) / 2,
                  ]);
          t.beginPath();
          for (let [N, H] of x)
            t.lineTo(
              d(u.x + u.ux * N - u.uz * H),
              M(u.z + u.uz * N + u.ux * H),
            );
          (t.closePath(), t.stroke());
        }
    }
    ((t.textAlign = "center"), (t.textBaseline = "middle"));
    let p = (v, u) =>
        (t.font = `${u || 400} ${v}px "IBM Plex Sans Hebrew",Arial`),
      k = (v, u, m, x, N = "rtl") => {
        ((t.direction = N),
          (t.lineWidth = 4),
          (t.strokeStyle = f),
          t.strokeText(v, u, m),
          (t.fillStyle = x),
          t.fillText(v, u, m));
      },
      A = this.sel?.k === "wall" && this.get();
    if (s > 24 || A)
      for (let v of this.plan.walls) {
        if (v !== A && s <= 24) continue;
        let u = oe(v);
        if (u.L * s < 46) continue;
        let m = Math.abs(u.ux) > 0.7,
          x = (v.t / 2) * s + 12,
          N = d((v.x1 + v.x2) / 2),
          H = M((v.y1 + v.y2) / 2);
        (p(13, v === A ? 700 : 400),
          t.save(),
          t.translate(N + (m ? 0 : -x), H + (m ? -x : 0)),
          m || t.rotate(-Math.PI / 2),
          k(
            u.L.toFixed(2),
            0,
            0,
            v === A ? h : i ? "#aaa69f" : "#5d5b57",
            "ltr",
          ),
          t.restore());
      }
    if (A)
      for (let v of [1, 2])
        ((t.fillStyle = f),
          (t.strokeStyle = h),
          (t.lineWidth = 3),
          t.beginPath(),
          t.arc(d(A["x" + v]), M(A["y" + v]), 7, 0, 7),
          t.fill(),
          t.stroke());
    for (let v of this.plan.labels) {
      let u = this.R?.at(v.x, v.y),
        m = u >= 0 && this.R ? this.R.zone[u] : -1,
        x = this.sel?.id === v.id;
      (s < 34 &&
        m >= 0 &&
        !x &&
        (this.R.zones[m].open || this.R.zones[m].area * s * s < 5200)) ||
        (p(15, 700),
        k(v.name, d(v.x), M(v.y) - 8, x ? h : r),
        p(13),
        this.R &&
          k(
            m >= 0
              ? this.R.zones[m].open
                ? "\u05D7\u05DC\u05DC \u05E4\u05EA\u05D5\u05D7"
                : this.R.zones[m].area.toFixed(1) + " \u05DE\u05F4\u05E8"
              : "\u05D7\u05D3\u05E8 \u05DC\u05D0 \u05E1\u05D2\u05D5\u05E8",
            d(v.x),
            M(v.y) + 10,
            m >= 0 ? (i ? "#aaa69f" : "#5d5b57") : h,
          ));
    }
    if (this.draft) {
      let [v, u, m, x] = this.draft;
      ((t.strokeStyle = h),
        (t.lineWidth = 4),
        t.beginPath(),
        t.moveTo(d(v), M(u)),
        t.lineTo(d(m), M(x)),
        t.stroke(),
        p(15, 700),
        k(
          Math.hypot(m - v, x - u).toFixed(2),
          d((v + m) / 2),
          M((u + x) / 2) - 16,
          h,
          "ltr",
        ));
    }
  }
};
var Ei = `let S=null;const CELL=.5,HC=.3;onmessage=a=>{const f=a.data;f.init&&(S=f.init,setup()),sunPass(f.sun);const r=compose();postMessage({id:f.id,out:r},[r.buffer])};const NC=5;let Dsky,Dlamp,gx,gz,gw,gd,cells,HX,HY,HZ,key,lk,cnt,hits,R,valid,Esky,Elamp,Esun,dirSun,sun;function setup(){const{box:a,nb:f,x0:r,z0:n,x1:o,z1:i,h:c,n:e,pos:t,nor:l}=S;gx=r,gz=n,gw=Math.ceil((o-r)/CELL),gd=Math.ceil((i-n)/CELL),cells=Array.from({length:gw*gd},()=>[]);for(let h=0;h<f;h++){const s=h*9,b=Math.abs(a[s+2])*a[s+4]+Math.abs(a[s+3])*a[s+5],v=Math.abs(a[s+3])*a[s+4]+Math.abs(a[s+2])*a[s+5],D=Math.max(0,Math.floor((a[s]-b-r)/CELL)),F=Math.min(gw-1,Math.floor((a[s]+b-r)/CELL)),w=Math.max(0,Math.floor((a[s+1]-v-n)/CELL)),E=Math.min(gd-1,Math.floor((a[s+1]+v-n)/CELL));for(let C=w;C<=E;C++)for(let q=D;q<=F;q++)cells[C*gw+q].push(h)}HX=Math.ceil((o-r)/HC)+1,HZ=Math.ceil((i-n)/HC)+1,HY=Math.ceil(c/HC)+1,lk=new Int32Array(HX*HY*HZ*6).fill(-1),key=new Int32Array(e).fill(-1),valid=new Uint8Array(e);let k=0;cnt=[];for(let h=0;h<e;h++){const s=h*3;if(inside(t[s],t[s+1],t[s+2]))continue;valid[h]=1;const b=hk(t[s],t[s+1],t[s+2],l[s],l[s+1],l[s+2]);b<0||(lk[b]<0&&(lk[b]=k++,cnt.push(0)),key[h]=lk[b],cnt[lk[b]]++)}R=Math.max(32,Math.min(S.fine?256:144,Math.floor((S.fine?15e6:7e6)/e))),hits=new Int32Array(e*R);const u=[];for(let h=0;h<R;h++){const s=Math.sqrt((h+.5)/R),b=h*2.399963;u.push([s*Math.cos(b),s*Math.sin(b),Math.sqrt(1-s*s)])}Esky=new Float32Array(e),Elamp=new Float32Array(e);const p={};for(let h=0;h<e;h++){if(!valid[h])continue;const s=h*3,b=t[s],v=t[s+1],D=t[s+2],F=l[s],w=l[s+1],E=l[s+2];let C,q,g;if(Math.abs(w)>.9)C=1,q=0,g=0;else{const x=Math.hypot(F,E);C=-E/x,q=0,g=F/x}const H=w*g-E*q,B=E*C-F*g,T=F*q-w*C,P=h*.754877%1*6.2832,j=Math.cos(P),N=Math.sin(P);let I=0;for(let x=0;x<R;x++){const z=u[x],y=z[0]*j-z[1]*N,M=z[0]*N+z[1]*j,m=y*C+M*H+z[2]*F,A=y*q+M*B+z[2]*w,U=y*g+M*T+z[2]*E,X=trace(b,v,D,m,A,U,p);hits[h*R+x]=X,X===-1&&(I+=.55+.45*Math.max(0,A))}Esky[h]=I/R;let L=0;for(const x of S.lamps){const z=x[0]-b,y=x[1]-v,M=x[2]-D,m=z*z+y*y+M*M;if(m>80)continue;const A=Math.sqrt(m),U=(z*F+y*w+M*E)/A;U<=0||y<=0||blocked(b,v,D,z/A,y/A,M/A,A-.02)||(L+=U*(y/A)/Math.max(m,.15))}Elamp[h]=L}Dsky=Esky,Dlamp=Elamp,Esky=bounce(Esky,.22),Elamp=bounce(Elamp,0)}function hk(a,f,r,n,o,i){const c=Math.floor((a-S.x0)/HC),e=Math.min(HY-1,Math.max(0,Math.floor(f/HC))),t=Math.floor((r-S.z0)/HC);if(c<0||t<0||c>=HX||t>=HZ)return-1;const l=Math.abs(n),k=Math.abs(o),u=Math.abs(i),p=k>=l&&k>=u?o>0?2:3:l>=u?n>0?0:1:i>0?4:5;return((t*HX+c)*HY+e)*6+p}function inside(a,f,r){const n=Math.floor((a-gx)/CELL),o=Math.floor((r-gz)/CELL);if(n<0||o<0||n>=gw||o>=gd)return!1;const i=S.box;for(const c of cells[o*gw+n]){const e=c*9,t=a-i[e],l=r-i[e+1];if(Math.abs(t*i[e+2]+l*i[e+3])<i[e+4]&&Math.abs(-t*i[e+3]+l*i[e+2])<i[e+5]&&f>i[e+6]&&f<i[e+7])return!0}return!1}let hn=[0,0,0];function boxes(a,f,r,n,o,i,c,e){let t=Math.floor((a-gx)/CELL),l=Math.floor((r-gz)/CELL),k=c;const u=n>0?1:-1,p=i>0?1:-1,h=Math.abs(n)>1e-9?1/n:1e18,s=Math.abs(i)>1e-9?1/i:1e18;let b=Math.abs(h)>1e17?1e18:((t+(n>0?1:0))*CELL+gx-a)*h,v=Math.abs(s)>1e17?1e18:((l+(i>0?1:0))*CELL+gz-r)*s;const D=Math.abs(CELL*h),F=Math.abs(CELL*s),w=S.box;let E=0;for(;t>=0&&l>=0&&t<gw&&l<gd&&E<k;){const C=cells[l*gw+t];for(let q=0;q<C.length;q++){const g=C[q]*9,H=w[g+2],B=w[g+3],T=a-w[g],P=r-w[g+1],j=T*H+P*B,N=-T*B+P*H,I=n*H+i*B,L=-n*B+i*H;let x=-1e9,z=1e9,y=0,M,m;if(Math.abs(I)<1e-9){if(Math.abs(j)>w[g+4])continue}else{if(M=(-w[g+4]-j)/I,m=(w[g+4]-j)/I,M>m){const A=M;M=m,m=A}M>x&&(x=M,y=0),m<z&&(z=m)}if(Math.abs(L)<1e-9){if(Math.abs(N)>w[g+5])continue}else{if(M=(-w[g+5]-N)/L,m=(w[g+5]-N)/L,M>m){const A=M;M=m,m=A}M>x&&(x=M,y=1),m<z&&(z=m)}if(Math.abs(o)<1e-9){if(f<w[g+6]||f>w[g+7])continue}else{if(M=(w[g+6]-f)/o,m=(w[g+7]-f)/o,M>m){const A=M;M=m,m=A}M>x&&(x=M,y=2),m<z&&(z=m)}if(!(x>z||x<1e-4||x>=k)){if(e)return x;if(k=x,y===0){const A=I>0?-1:1;hn=[H*A,0,B*A]}else if(y===1){const A=L>0?-1:1;hn=[-B*A,0,H*A]}else hn=[0,o>0?-1:1,0]}}b<v?(E=b,b+=D,t+=u):(E=v,v+=F,l+=p)}return k}function covered(a,f){const r=Math.floor((a-S.x0)/S.c),n=Math.floor((f-S.z0)/S.c);return r>=0&&n>=0&&r<S.nx&&n<S.nz&&S.cover[n*S.nx+r]}function trace(a,f,r,n,o,i){let c=1e9,e=0;if(o<-1e-6)c=-f/o,e=1;else if(o>1e-6){const b=(S.h-f)/o;b>0&&(c=b,e=-1)}const t=boxes(a,f,r,n,o,i,Math.min(c,60),!1);let l,k,u,p;if(t<Math.min(c,60))p=hn;else{if(c>60)return-1;if(l=a+n*c,u=r+i*c,!covered(l,u))return e>0?-2:-1;p=[0,e,0]}const h=Math.min(t,c),s=hk(a+n*h+p[0]*.03,f+o*h+p[1]*.03,r+i*h+p[2]*.03,p[0],p[1],p[2]);return s<0||lk[s]<0?-3:lk[s]}function blocked(a,f,r,n,o,i,c){if(boxes(a,f,r,n,o,i,c,!0)<c)return!0;if(o>1e-6){const e=(S.h-f)/o;if(e<c&&covered(a+n*e,r+i*e))return!0}return!1}function bounce(a,f){const r=S.n,n=cnt.length;let o=Float32Array.from(a);const i=new Float32Array(n);for(let c=0;c<5;c++){i.fill(0);for(let t=0;t<r;t++)key[t]>=0&&(i[key[t]]+=o[t]*S.alb[t]);for(let t=0;t<n;t++)i[t]/=cnt[t];const e=new Float32Array(r);for(let t=0;t<r;t++){if(!valid[t])continue;let l=0;const k=t*R;for(let u=0;u<R;u++){const p=hits[k+u];p>=0?l+=i[p]:p===-2&&(l+=f)}e[t]=a[t]+l/R}o=e}return o}function sunPass(a){const f=S.n,{pos:r,nor:n}=S;sun=a;const o=new Float32Array(f);if(a[1]>.02)for(let c=0;c<f;c++){if(!valid[c])continue;const e=c*3,t=n[e]*a[0]+n[e+1]*a[1]+n[e+2]*a[2];t>0&&!blocked(r[e],r[e+1],r[e+2],a[0],a[1],a[2],60)&&(o[c]=t)}Esun=bounce(o,.22*Math.max(0,a[1])).map((c,e)=>c-o[e])}function compose(){const a=S.n,f=new Float32Array(a*NC),r=Uint8Array.from(valid);for(let n=0;n<a;n++){const o=n*NC;f[o]=Esky[n],f[o+1]=Elamp[n],f[o+2]=Esun[n],f[o+3]=Math.max(0,Esky[n]-Dsky[n]),f[o+4]=Math.max(0,Elamp[n]-Dlamp[n])}for(const[n,o,i]of S.grids){for(let c=0;c<o+i;c++){const e=[];for(let t=0;t<i;t++)for(let l=0;l<o;l++){const k=n+t*o+l;if(r[k])continue;let u=0;const p=[0,0,0,0,0];for(const[h,s]of[[-1,0],[1,0],[0,-1],[0,1]]){const b=l+h,v=t+s;if(b<0||v<0||b>=o||v>=i)continue;const D=n+v*o+b;if(r[D]){u++;for(let F=0;F<NC;F++)p[F]+=f[D*NC+F]}}u&&e.push([k,p.map(h=>h/u)])}for(const[t,l]of e)r[t]=1,f.set(l,t*NC);if(!e.length)break}if(!(o<3&&i<3))for(let c=0;c<2;c++)for(const e of[1,0]){const t=new Float32Array(o*i*NC);for(let l=0;l<i;l++)for(let k=0;k<o;k++){const u=n+l*o+k,p=e?k?u-1:u:l?u-o:u,h=e?k<o-1?u+1:u:l<i-1?u+o:u;for(let s=0;s<NC;s++)t[(l*o+k)*NC+s]=.25*f[p*NC+s]+.5*f[u*NC+s]+.25*f[h*NC+s]}f.set(t,n*NC)}}return f}
`;
function Ti(e, t = 1e-4) {
  t = Math.max(t, Number.EPSILON);
  let s = {},
    n = e.getIndex(),
    o = e.getAttribute("position"),
    a = n ? n.count : o.count,
    r = 0,
    i = Object.keys(e.attributes),
    h = {},
    f = {},
    d = [],
    M = ["getX", "getY", "getZ", "getW"],
    y = ["setX", "setY", "setZ", "setW"];
  for (let v = 0, u = i.length; v < u; v++) {
    let m = i[v],
      x = e.attributes[m];
    h[m] = new gn(
      new x.array.constructor(x.count * x.itemSize),
      x.itemSize,
      x.normalized,
    );
    let N = e.morphAttributes[m];
    N &&
      (f[m] = new gn(
        new N.array.constructor(N.count * N.itemSize),
        N.itemSize,
        N.normalized,
      ));
  }
  let c = t * 0.5,
    g = Math.log10(1 / t),
    p = Math.pow(10, g),
    k = c * p;
  for (let v = 0; v < a; v++) {
    let u = n ? n.getX(v) : v,
      m = "";
    for (let x = 0, N = i.length; x < N; x++) {
      let H = i[x],
        S = e.getAttribute(H),
        j = S.itemSize;
      for (let E = 0; E < j; E++) m += `${~~(S[M[E]](u) * p + k)},`;
    }
    if (m in s) d.push(s[m]);
    else {
      for (let x = 0, N = i.length; x < N; x++) {
        let H = i[x],
          S = e.getAttribute(H),
          j = e.morphAttributes[H],
          E = S.itemSize,
          z = h[H],
          B = f[H];
        for (let F = 0; F < E; F++) {
          let Y = M[F],
            Z = y[F];
          if ((z[Z](r, S[Y](u)), j))
            for (let T = 0, C = j.length; T < C; T++) B[T][Z](r, j[T][Y](u));
        }
      }
      ((s[m] = r), d.push(r), r++);
    }
  }
  let A = e.clone();
  for (let v in e.attributes) {
    let u = h[v];
    if (
      (A.setAttribute(
        v,
        new gn(u.array.slice(0, r * u.itemSize), u.itemSize, u.normalized),
      ),
      v in f)
    )
      for (let m = 0; m < f[v].length; m++) {
        let x = f[v][m];
        A.morphAttributes[v][m] = new gn(
          x.array.slice(0, r * x.itemSize),
          x.itemSize,
          x.normalized,
        );
      }
  }
  return (A.setIndex(d), A);
}
var Sn = new Map(),
  tl = (e) => (
    e.deleteAttribute("uv"),
    e.deleteAttribute("normal"),
    (e = Ti(e, 1e-5)),
    e.computeVertexNormals(),
    e
  ),
  Uo = (e, t, s) => {
    let n = [];
    for (let r of [0, 0.35, 0.7, 1]) n.push(-e / 2 + t * r);
    let o = -e / 2 + t,
      a = e / 2 - t;
    for (let r = 1; r < s; r++) n.push(o + ((a - o) * r) / s);
    for (let r of [1, 0.7, 0.35, 0]) n.push(e / 2 - t * r);
    return n;
  };
function Si(e, t, s, n, o, a = 4) {
  n = Math.min(n, e / 2 - 0.001, t / 2 - 0.001, s / 2 - 0.001);
  let r = Uo(e, n, a),
    i = Uo(t, n, Math.max(1, a - 2)),
    h = Uo(s, n, a),
    f = [],
    d = [e / 2 - n, t / 2 - n, s / 2 - n],
    M = [e / 2, t / 2, s / 2],
    y = (p, k, A) => {
      let v = [p, k, A],
        u = v.map((H, S) => Math.max(-d[S], Math.min(d[S], H))),
        m = v.map((H, S) => H - u[S]),
        x = Math.hypot(...m) || 1,
        N = u.map((H, S) => H + (m[S] / x) * n);
      if (o) {
        let H = v.map((j, E) => j / M[E]),
          S = (j) => {
            let E = H[(j + 1) % 3],
              z = H[(j + 2) % 3];
            return (1 - E * E) * (1 - z * z) * H[j] * Math.abs(H[j]);
          };
        N = N.map(
          (j, E) => j + S(E) * o * (M[E] === Math.min(...M) ? 1 : 0.35),
        );
      }
      return N;
    },
    c = (p, k, A) => {
      for (let v = 0; v < p.length - 1; v++)
        for (let u = 0; u < k.length - 1; u++) {
          let m = A(p[v], k[u]),
            x = A(p[v + 1], k[u]),
            N = A(p[v + 1], k[u + 1]),
            H = A(p[v], k[u + 1]);
          f.push(...m, ...x, ...N, ...m, ...N, ...H);
        }
    };
  (c(r, i, (p, k) => y(p, k, s / 2)),
    c(r, i, (p, k) => y(-p, k, -s / 2)),
    c(h, i, (p, k) => y(e / 2, k, -p)),
    c(h, i, (p, k) => y(-e / 2, k, p)),
    c(r, h, (p, k) => y(p, t / 2, -k)),
    c(r, h, (p, k) => y(p, -t / 2, k)));
  let g = new Ys();
  return (g.setAttribute("position", new qe(f, 3)), tl(g));
}
function el(e, t, s) {
  let n = (r, i) => Math.atan2((i[1] - r[1]) * s, (i[0] - r[0]) * t),
    o = e.map((r, i) => {
      if (!i || i === e.length - 1) return !0;
      let h = Math.abs(n(e[i - 1], r) - n(r, e[i + 1]));
      return (h > Math.PI && (h = 2 * Math.PI - h), h > 0.95);
    }),
    a = [e[0]];
  for (let r = 0; r < e.length - 1; r++) {
    let i = e[r],
      h = e[r + 1],
      f = o[r] ? i : e[r - 1],
      d = o[r + 1] ? h : e[r + 2],
      M = o[r] && o[r + 1] ? 1 : 5;
    for (let y = 1; y <= M; y++) {
      let c = y / M,
        g = (p) =>
          0.5 *
          (2 * i[p] +
            (h[p] - f[p]) * c +
            (2 * f[p] - 5 * i[p] + 4 * h[p] - d[p]) * c * c +
            (3 * i[p] - f[p] - 3 * h[p] + d[p]) * c * c * c);
      a.push(M === 1 ? h : [Math.max(0, g(0)), g(1), o[r + 1] && y === M]);
    }
  }
  return a;
}
function sl(e, t, s, n, o = 36) {
  let a = el(n, e / 2, t),
    r = [],
    i = [],
    h = a.map((c, g) => {
      if (g === a.length - 1) return null;
      let p = c,
        k = a[g + 1],
        A = ((k[0] - p[0]) * e) / 2,
        v = (k[1] - p[1]) * t,
        u = Math.hypot(A, v) || 1;
      return [v / u, -A / u];
    }),
    f = 0;
  for (let c = 0; c < a.length - 1; c++)
    f += (a[c][0] + a[c + 1][0]) ** 2 * (a[c + 1][1] - a[c][1]);
  let d = f >= 0 ? 1 : -1,
    M = (c, g) => {
      let p = h[g ? c : c - 1],
        k = h[g ? c - 1 : c];
      if (!p) return k;
      if (!k || p[0] * k[0] + p[1] * k[1] < 0.55) return p;
      let A = p[0] + k[0],
        v = p[1] + k[1],
        u = Math.hypot(A, v) || 1;
      return [A / u, v / u];
    };
  for (let c = 0; c < a.length - 1; c++) {
    let g = a[c],
      p = a[c + 1];
    if (Math.hypot((g[0] - p[0]) * e, (g[1] - p[1]) * t) < 1e-6) continue;
    let k = M(c, !0),
      A = M(c + 1, !1);
    for (let v = 0; v < o; v++) {
      let u = (v / o) * 2 * Math.PI,
        m = ((v + 1) / o) * 2 * Math.PI,
        x = (S, j, E) => {
          let z = Math.cos(E),
            B = Math.sin(E),
            F = (j[0] * z) / (e / s > 1, 1),
            Y = [j[0] * z * d, j[1] * d, j[0] * B * d];
          return [
            [(S[0] * z * e) / 2, (S[1] - 0.5) * t, (S[0] * B * s) / 2],
            Y,
          ];
        },
        N = [x(g, k, u), x(g, k, m), x(p, A, m), x(p, A, u)],
        H = d > 0 ? [0, 3, 2, 0, 2, 1] : [0, 2, 3, 0, 1, 2];
      for (let S of H) (r.push(...N[S][0]), i.push(...N[S][1]));
    }
  }
  let y = new Ys();
  return (
    y.setAttribute("position", new qe(r, 3)),
    y.setAttribute("normal", new qe(i, 3)),
    y
  );
}
function zi(e) {
  return ((e = e.toNonIndexed()), e.deleteAttribute("uv"), e);
}
function nl(e, t, s, n, o, a = 12) {
  let r = new vn(e / 2, (e / 2) * s, t, a, 1),
    i = r.attributes.position;
  for (let h = 0; h < i.count; h++) {
    let f = 0.5 - i.getY(h) / t;
    (i.setX(h, i.getX(h) + n * f), i.setZ(h, i.getZ(h) + o * f));
  }
  return (r.computeVertexNormals(), zi(r));
}
function Wo(e, t, s, n, o = {}) {
  let a = [
      e,
      t.toFixed(3),
      s.toFixed(3),
      n.toFixed(3),
      JSON.stringify(o),
    ].join(),
    r = Sn.get(a);
  if (r) return r;
  if (Sn.size > 900) {
    for (let i of Sn.values()) i.dispose();
    Sn.clear();
  }
  return (
    e === "q"
      ? (r = Si(
          t,
          s,
          n,
          o.r ?? Math.min(t, s, n) * 0.4,
          o.p || 0,
          Math.max(t, n) > 0.5 ? 5 : 3,
        ))
      : e === "v"
        ? (r = sl(t, s, n, o.f, o.n))
        : e === "g"
          ? (r = nl(t, s, o.k ?? 0.7, o.dx || 0, o.dz || 0))
          : e === "c"
            ? (r = zi(
                new vn(t / 2, (t / 2) * (o.k || 1), s, t > 0.5 ? 48 : 24).scale(
                  1,
                  1,
                  n / t,
                ),
              ))
            : (r = Si(t, s, n, Math.min(Math.min(t, s, n) * 0.32, 0.03), 0, 1)),
    r.index && (r = r.toNonIndexed()),
    (o.t || o.y || o.z) &&
      r.applyMatrix4(
        new Qs().makeRotationFromEuler(
          new Wa(o.t || 0, o.y || 0, o.z || 0, "YXZ"),
        ),
      ),
    Sn.set(a, r),
    r
  );
}
function Ri(e, t, s) {
  let n = [],
    o = e.h,
    a = [],
    r = (h, f) => {
      let d = t.at(h, f);
      return d < 0 || t.solid[d] ? null : t.zones[t.zone[d]];
    };
  for (let h of e.walls) {
    let f = oe(h),
      d = Ce(e, h);
    for (let M of d)
      if (!(!["window", "slide"].includes(M.o.type) || M.b - M.a < 0.8))
        for (let y of [1, -1]) {
          let c = (M.a + M.b) / 2,
            g = (x, N) => [
              h.x1 + f.ux * x + f.nx * N,
              h.y1 + f.uy * x + f.ny * N,
            ],
            p = g(c, y * (h.t / 2 + 0.25)),
            k = r(...p);
          if (
            !k ||
            !["living", "bed", "master", "dining", "office", "other"].includes(
              k.type,
            ) ||
            k.area < 7
          )
            continue;
          let A = h.t / 2 + 0.085,
            v = Math.min(o - 0.03, Math.max(M.hi + 0.28, o - 0.35)),
            u = Math.min(0.42, Math.max(0.24, (M.b - M.a) * 0.17)),
            m = 0;
          for (let x of [-1, 1]) {
            let N = x < 0 ? M.a - u * 0.62 : M.b + u * 0.62,
              H = g(N, y * A);
            if (
              !r(...g(N, y * (A + 0.1))) ||
              N - u / 2 < 0.02 ||
              N + u / 2 > f.L - 0.02 ||
              s.some(
                (B) =>
                  !B.P.flat &&
                  B.P.w &&
                  (() => {
                    let F = H[0] - B.x,
                      Y = H[1] - B.z;
                    return (
                      Math.abs(F * B.ux + Y * B.uz) < B.P.w / 2 + u * 0.4 &&
                      Math.abs(-F * B.uz + Y * B.ux) < B.P.d / 2 + 0.06
                    );
                  })(),
              )
            )
              continue;
            m++;
            let j = [],
              E = 40,
              z = Math.round(u / 0.085);
            for (let B = 0; B <= E; B++) {
              let F = B / E;
              j.push([
                (F - 0.5) * u,
                Math.sin(F * Math.PI * 2 * z) * 0.034 + 0.012,
              ]);
            }
            for (let B = E; B >= 0; B--) {
              let F = B / E;
              j.push([(F - 0.5) * u, Math.sin(F * Math.PI * 2 * z) * 0.034]);
            }
            n.push({
              k: "deco",
              x: H[0],
              z: H[1],
              ux: f.ux,
              uz: f.uy,
              P: {
                w: u,
                d: 0.08,
                flat: !0,
                p: [["p", j, 0.015, v - 0.03, "curtain", 0]],
              },
              room: -1,
            });
          }
          if (m) {
            let x = g(c, y * A);
            n.push({
              k: "deco",
              x: x[0],
              z: x[1],
              ux: f.ux,
              uz: f.uy,
              P: {
                w: 1,
                d: 0.03,
                flat: !0,
                p: [
                  [
                    "b",
                    0,
                    v - 0.02,
                    0,
                    M.b - M.a + 2 * u + 0.1,
                    0.022,
                    0.022,
                    "metal",
                  ],
                ],
              },
              room: -1,
            });
          }
        }
  }
  let i = 0;
  for (let h of s) {
    if (!/^(sofa2?|bed2?|dresser)$/.test(h.k || "")) continue;
    let f = h.uz,
      d = -h.ux,
      M = [h.x + (f * h.P.d) / 2, h.z + (d * h.P.d) / 2],
      y = null;
    for (let H of e.walls) {
      let S = oe(H),
        j = (M[0] - H.x1) * S.ux + (M[1] - H.y1) * S.uy,
        E = (M[0] - H.x1) * S.nx + (M[1] - H.y1) * S.ny;
      if (
        j < 0.5 ||
        j > S.L - 0.5 ||
        Math.abs(Math.abs(f * S.nx + d * S.ny) - 1) > 0.05 ||
        Math.abs(E) - H.t / 2 > 0.3
      )
        continue;
      let z = Math.min(1.5, h.P.w * 0.52),
        B = Math.sign(E);
      if (
        !Ce(e, H).some(
          (F) => F.hi > 0.9 && F.a < j + z / 2 + 0.1 && F.b > j - z / 2 - 0.1,
        )
      ) {
        y = { w: H, i: S, s: j, sd: B, W: z };
        break;
      }
    }
    if (!y) continue;
    let { w: c, i: g, s: p, sd: k, W: A } = y,
      v = Math.min(0.95, A * 0.72),
      u = Math.max(1.32, Math.min(1.5, o - v - 0.4)),
      m = [
        c.x1 + g.ux * p + g.nx * k * (c.t / 2 + 0.02),
        c.y1 + g.uy * p + g.ny * k * (c.t / 2 + 0.02),
      ];
    if (a.some((H) => Math.hypot(H[0] - m[0], H[1] - m[1]) < 1.2)) continue;
    a.push(m);
    let x = g.nx * k,
      N = g.ny * k;
    n.push({
      k: "deco",
      x: m[0],
      z: m[1],
      ux: N,
      uz: -x,
      P: {
        w: A,
        d: 0.03,
        flat: !0,
        p: [
          ["b", 0, u, 0, A, v, 0.03, "chairleg"],
          ["b", 0, u + 0.02, 0.004, A - 0.04, v - 0.04, 0.03, "white"],
          ["pic", 0, u + 0.09, 0.021, A - 0.18, v - 0.18, 0, "art" + (i++ % 3)],
        ],
      },
      room: -1,
    });
  }
  return n;
}
var ls = {
    oak: {
      name: "\u05D0\u05DC\u05D5\u05DF \u05D8\u05D1\u05E2\u05D9",
      c: "#c39a69",
      r: 0.46,
      t: ["wood", { a: "#cda779", b: "#8c6238", vary: 0.42 }],
    },
    oakLight: {
      name: "\u05D0\u05DC\u05D5\u05DF \u05DE\u05D5\u05DC\u05D1\u05DF",
      c: "#d8c4a4",
      r: 0.52,
      t: ["wood", { a: "#dccaae", b: "#a98d68", vary: 0.34, grain: 0.8 }],
    },
    oakSmoked: {
      name: "\u05D0\u05DC\u05D5\u05DF \u05DE\u05E2\u05D5\u05E9\u05DF",
      c: "#6d4f38",
      r: 0.44,
      t: ["wood", { a: "#7b5b42", b: "#33231a", vary: 0.4 }],
    },
    walnut: {
      name: "\u05D0\u05D2\u05D5\u05D6",
      c: "#6b442c",
      r: 0.4,
      t: ["wood", { a: "#7d5336", b: "#2f1a10", vary: 0.5, w: 0.16 }],
    },
    herring: {
      name: "\u05E4\u05D9\u05E9\u05D1\u05D5\u05DF \u05D0\u05DC\u05D5\u05DF",
      c: "#bf9566",
      r: 0.44,
      t: ["wood", { a: "#caa275", b: "#875c34", vary: 0.5 }, "herring"],
    },
    herringDark: {
      name: "\u05E4\u05D9\u05E9\u05D1\u05D5\u05DF \u05DB\u05D4\u05D4",
      c: "#5d4231",
      r: 0.42,
      t: ["wood", { a: "#6b4e3a", b: "#2a1c14", vary: 0.5 }, "herring"],
    },
    carrara: {
      name: "\u05E9\u05D9\u05E9 \u05E7\u05E8\u05E8\u05D4",
      c: "#e6e5e2",
      r: 0.14,
      t: ["marble", { a: "#e9e8e5", b: "#8d9196", c: "#a9adb0" }, 1.2],
    },
    calacatta: {
      name: "\u05E9\u05D9\u05E9 \u05E7\u05DC\u05E7\u05D8\u05D4",
      c: "#efebe3",
      r: 0.13,
      t: [
        "marble",
        { a: "#f0ece5", b: "#a88f6c", c: "#8f8b86", vein: 1.1, f: 0.67 },
        1.2,
      ],
    },
    marquina: {
      name: "\u05E9\u05D9\u05E9 \u05E9\u05D7\u05D5\u05E8",
      c: "#1f1f21",
      r: 0.12,
      t: [
        "marble",
        { a: "#1d1d1f", b: "#d9d5cd", c: "#77757a", vein: 0.8 },
        1.2,
      ],
    },
    limestone: {
      name: "\u05D0\u05D1\u05DF \u05D2\u05D9\u05E8",
      c: "#cfc6b7",
      r: 0.34,
      t: [
        "marble",
        { a: "#cdc4b5", b: "#a89c8a", c: "#b7ac9b", vein: 0.55 },
        0.8,
      ],
    },
    travertine: {
      name: "\u05D8\u05E8\u05D5\u05D5\u05E8\u05D8\u05D9\u05DF",
      c: "#d3bf9f",
      r: 0.36,
      t: ["travertine", { a: "#ddccb0", b: "#b99b75" }],
    },
    porcelain: {
      name: "\u05E4\u05D5\u05E8\u05E6\u05DC\u05DF \u05D0\u05E4\u05D5\u05E8 60",
      c: "#b3b0aa",
      r: 0.3,
      t: ["concrete", { a: "#b4b1ab", vary: 0.55 }, 1.2, 0.6],
    },
    porcelainBig: {
      name: "\u05E4\u05D5\u05E8\u05E6\u05DC\u05DF \u05D1\u05D4\u05D9\u05E8 120",
      c: "#d9d5cd",
      r: 0.26,
      t: ["concrete", { a: "#d8d4cc", vary: 0.4 }, 2.4, 1.2],
    },
    micro: {
      name: "\u05DE\u05D9\u05E7\u05E8\u05D5\u05D8\u05D5\u05E4\u05D9\u05E0\u05D2",
      c: "#a9a49b",
      r: 0.48,
      t: ["concrete", { a: "#aaa59c" }, 3],
    },
    concrete: {
      name: "\u05D1\u05D8\u05D5\u05DF \u05DE\u05D5\u05D7\u05DC\u05E7",
      c: "#8c8a86",
      r: 0.3,
      t: ["concrete", { a: "#8f8d89", vary: 1.4 }, 3],
    },
    terrazzo: {
      name: "\u05D8\u05E8\u05E6\u05D5",
      c: "#d6d0c5",
      r: 0.2,
      t: [
        "terrazzo",
        {
          a: "#dcd7cd",
          chips: [
            "#8c8a84",
            "#b99a76",
            "#5e5f60",
            "#f3f0ea",
            "#a65f42",
            "#c8c2b6",
          ],
        },
      ],
    },
  },
  ws = {
    snow: ["\u05DC\u05D1\u05DF \u05E0\u05E7\u05D9", "#f4f3f0"],
    cream: ["\u05E9\u05DE\u05E0\u05EA", "#f1ece2"],
    sand: ["\u05D7\u05D5\u05DC", "#e6ddd0"],
    greige: ["\u05D2\u05E8\u05D9\u05D6\u05F3", "#d2c8ba"],
    clay: ["\u05D7\u05D9\u05DE\u05E8", "#c5a48b"],
    sage: ["\u05DE\u05E8\u05D5\u05D5\u05D4", "#b5bba7"],
    olive: ["\u05D6\u05D9\u05EA", "#84846a"],
    sky: ["\u05EA\u05DB\u05DC\u05EA \u05DE\u05E2\u05D5\u05E9\u05DF", "#b9c4c9"],
    blue: ["\u05DB\u05D7\u05D5\u05DC \u05D3\u05D9\u05D5", "#3a4857"],
    stone: ["\u05D0\u05E4\u05D5\u05E8 \u05D0\u05D1\u05DF", "#a9a6a0"],
    char: ["\u05E4\u05D7\u05DD", "#45454a"],
  },
  We = {
    oak: {
      name: "\u05D0\u05DC\u05D5\u05DF",
      c: "#c39a69",
      t: ["wood", { a: "#c8a071", b: "#89603a", vary: 0.3 }, "veneer"],
    },
    ash: {
      name: "\u05DE\u05D9\u05DC\u05D4 \u05D1\u05D4\u05D9\u05E8",
      c: "#ddcdb2",
      t: ["wood", { a: "#dfd0b6", b: "#b59b76", grain: 0.8 }, "veneer"],
    },
    walnut: {
      name: "\u05D0\u05D2\u05D5\u05D6",
      c: "#6b442c",
      t: ["wood", { a: "#76503a", b: "#2f1b11" }, "veneer"],
    },
    wenge: {
      name: "\u05D5\u05E0\u05D2\u05D4",
      c: "#33251d",
      t: ["wood", { a: "#42332a", b: "#130d0a", grain: 0.8 }, "veneer"],
    },
    black: {
      name: "\u05D0\u05DC\u05D5\u05DF \u05E9\u05D7\u05D5\u05E8",
      c: "#26241f",
      t: ["wood", { a: "#2c2a27", b: "#0f0e0d", grain: 0.7 }, "veneer"],
    },
    white: {
      name: "\u05D0\u05E4\u05D5\u05E7\u05E1\u05D9 \u05DC\u05D1\u05DF",
      c: "#f0eeea",
      r: 0.34,
    },
    greige: {
      name: "\u05D0\u05E4\u05D5\u05E7\u05E1\u05D9 \u05D2\u05E8\u05D9\u05D6\u05F3",
      c: "#c4b9aa",
      r: 0.36,
    },
    sage: {
      name: "\u05D0\u05E4\u05D5\u05E7\u05E1\u05D9 \u05DE\u05E8\u05D5\u05D5\u05D4",
      c: "#8f9a84",
      r: 0.38,
    },
    navy: {
      name: "\u05D0\u05E4\u05D5\u05E7\u05E1\u05D9 \u05DB\u05D7\u05D5\u05DC",
      c: "#2c3947",
      r: 0.36,
    },
    graphite: {
      name: "\u05D0\u05E4\u05D5\u05E7\u05E1\u05D9 \u05D2\u05E8\u05E4\u05D9\u05D8",
      c: "#38393b",
      r: 0.36,
    },
  },
  Ms = {
    black: ["\u05E9\u05D7\u05D5\u05E8 \u05DE\u05D8", "#1d1d1f", 0.46, 0.5],
    brass: ["\u05E4\u05DC\u05D9\u05D6", "#b98f4c", 0.28, 1],
    bronze: ["\u05D1\u05E8\u05D5\u05E0\u05D6\u05D4", "#6b5139", 0.34, 1],
    nickel: [
      "\u05E0\u05D9\u05E7\u05DC \u05DE\u05D5\u05D1\u05E8\u05E9",
      "#a9a7a2",
      0.3,
      1,
    ],
    chrome: ["\u05DB\u05E8\u05D5\u05DD", "#d3d6d8", 0.08, 1],
  },
  cs = {
    boucle: [
      "\u05D1\u05D5\u05E7\u05DC\u05D4 \u05E9\u05DE\u05E0\u05EA",
      "#e6ddcf",
      "boucle",
    ],
    linen: ["\u05E4\u05E9\u05EA\u05DF \u05D7\u05D5\u05DC", "#cdbfa9", "weave"],
    grey: ["\u05D0\u05E4\u05D5\u05E8 \u05D7\u05DD", "#9b958c", "weave"],
    olive: ["\u05D6\u05D9\u05EA", "#76785c", "weave"],
    camel: ["\u05E7\u05D0\u05DE\u05DC", "#b1835a", "weave"],
    blue: [
      "\u05DB\u05D7\u05D5\u05DC \u05E2\u05DE\u05D5\u05E7",
      "#3f4f60",
      "weave",
    ],
    char: ["\u05E4\u05D7\u05DD", "#46454a", "weave"],
  },
  Js = {
    carrara: {
      name: "\u05E7\u05E8\u05E8\u05D4",
      c: "#e6e5e2",
      t: ["marble", { a: "#eceae7", b: "#8f9397", c: "#a9adb0" }, 1.5, !1],
    },
    calacatta: {
      name: "\u05E7\u05DC\u05E7\u05D8\u05D4",
      c: "#efebe3",
      t: [
        "marble",
        { a: "#f1ede6", b: "#a88f6c", c: "#8f8b86", f: 0.67 },
        1.5,
        !1,
      ],
    },
    marquina: {
      name: "\u05E9\u05D7\u05D5\u05E8",
      c: "#1f1f21",
      t: [
        "marble",
        { a: "#1d1d1f", b: "#d9d5cd", c: "#77757a", vein: 0.8 },
        1.5,
        !1,
      ],
    },
    travertine: {
      name: "\u05D8\u05E8\u05D5\u05D5\u05E8\u05D8\u05D9\u05DF",
      c: "#d3bf9f",
      t: ["travertine", { a: "#ddccb0", b: "#b99b75" }, 1.6, 0.8],
    },
    quartz: {
      name: "\u05E7\u05D5\u05D5\u05E8\u05E5 \u05D0\u05E4\u05D5\u05E8",
      c: "#b7b3ac",
      t: ["concrete", { a: "#bab6af", vary: 0.4 }, 1.6],
    },
  },
  xs = {
    sand: {
      name: "\u05E4\u05D5\u05E8\u05E6\u05DC\u05DF \u05D7\u05D5\u05DC",
      c: "#cfc3b0",
      t: ["concrete", { a: "#d0c5b3", vary: 0.5 }, 1.2, 0.6],
      w: ["concrete", { a: "#d6ccbc", vary: 0.45 }, 1.2, 0.6],
    },
    white: {
      name: "\u05DC\u05D1\u05DF \u05DE\u05D1\u05E8\u05D9\u05E7",
      c: "#efefec",
      t: ["concrete", { a: "#c9c6c0", vary: 0.5 }, 1.2, 0.6],
      w: ["tiles", { a: "#f0efec", grout: "#c9c7c2", wavy: 1 }, 0.2, 0.1, !0],
    },
    grey: {
      name: "\u05D0\u05E4\u05D5\u05E8 \u05D1\u05D8\u05D5\u05DF",
      c: "#9d9a94",
      t: ["concrete", { a: "#96938d" }, 1.2, 0.6],
      w: ["concrete", { a: "#a5a29c", vary: 0.8 }, 1.2, 0.6],
    },
    green: {
      name: "\u05D9\u05E8\u05D5\u05E7 \u05D6\u05DC\u05D9\u05D2\u05F3",
      c: "#66786a",
      t: ["concrete", { a: "#c4bfb4", vary: 0.5 }, 1.2, 0.6],
      w: [
        "tiles",
        { a: "#6b7d6e", grout: "#4f5c52", wavy: 1, vary: 0.3 },
        0.2,
        0.1,
        !0,
      ],
    },
    marble: {
      name: "\u05E9\u05D9\u05E9",
      c: "#e6e5e2",
      t: ["marble", { a: "#e9e8e5", b: "#8d9196", c: "#a9adb0" }, 1.2],
      w: ["marble", { a: "#ecebe8", b: "#8d9196", c: "#a9adb0" }, 1.2],
    },
  },
  Ge = {
    spec: {
      name: "\u05DC\u05E4\u05D9 \u05DE\u05E4\u05E8\u05D8 \u05D4\u05E0\u05D2\u05E8\u05D5\u05EA",
      floor: "limestone",
      wall: "cream",
      wood: "walnut",
      cab: "wenge",
      metal: "black",
      handle: "brass",
      fabric: "boucle",
      fabric2: "grey",
      stone: "carrara",
      wet: "sand",
      accent: "#a9803f",
      door: "black",
    },
    light: {
      name: "\u05D8\u05D1\u05E2\u05D9 \u05D5\u05D1\u05D4\u05D9\u05E8",
      floor: "oak",
      wall: "cream",
      wood: "oak",
      cab: "white",
      metal: "black",
      handle: "nickel",
      fabric: "boucle",
      fabric2: "olive",
      stone: "calacatta",
      wet: "sand",
      accent: "#a65f42",
      door: "white",
    },
    dark: {
      name: "\u05D9\u05D5\u05E7\u05E8\u05D4 \u05DB\u05D4\u05D4",
      floor: "herringDark",
      wall: "greige",
      wood: "walnut",
      cab: "black",
      metal: "black",
      handle: "brass",
      fabric: "boucle",
      fabric2: "char",
      stone: "marquina",
      wet: "grey",
      accent: "#a9803f",
      door: "black",
    },
    white: {
      name: "\u05DE\u05D5\u05D3\u05E8\u05E0\u05D9 \u05DC\u05D1\u05DF",
      floor: "porcelainBig",
      wall: "snow",
      wood: "ash",
      cab: "white",
      metal: "black",
      handle: "black",
      fabric: "grey",
      fabric2: "char",
      stone: "carrara",
      wet: "white",
      accent: "#3a4857",
      door: "white",
    },
    japandi: {
      name: "\u05D9\u05E4\u05E0\u05D3\u05D9",
      floor: "oakLight",
      wall: "cream",
      wood: "ash",
      cab: "greige",
      metal: "black",
      handle: "black",
      fabric: "linen",
      fabric2: "camel",
      stone: "travertine",
      wet: "sand",
      accent: "#6d2f22",
      door: "white",
    },
    loft: {
      name: "\u05DC\u05D5\u05E4\u05D8 \u05EA\u05E2\u05E9\u05D9\u05D9\u05EA\u05D9",
      floor: "concrete",
      wall: "stone",
      wood: "walnut",
      cab: "graphite",
      metal: "black",
      handle: "bronze",
      fabric: "camel",
      fabric2: "char",
      stone: "quartz",
      wet: "grey",
      accent: "#8a3b22",
      door: "black",
    },
  };
var Ai = `const LN=256,LT=new Float32Array(65536);{let t=1234567;for(let s=0;s<LT.length;s++)t=t*16807%2147483647,LT[s]=t/2147483647}const vn=(t,s,r,a,u=0)=>{const h=Math.floor(t),f=Math.floor(s);let o=t-h,n=s-f;o=o*o*(3-2*o),n=n*n*(3-2*n);const e=(h%r+r)%r,l=(e+1)%r,c=(f%a+a)%a,i=(c+1)%a,M=u*71,b=(v,w)=>LT[(w*37+M*13&255)*256+(v+w*5+M&255)],d=b(e,c),m=b(l,c),p=b(e,i),g=b(l,i);return d+(m-d)*o+(p-d+(d-m-p+g)*o)*n},fbm=(t,s,r,a,u,h)=>{let f=0,o=.5,n=0;for(let e=0;e<u;e++)f+=o*vn(t,s,r,a,h+e*3),n+=o,o*=.5,t*=2,s*=2,r*=2,a*=2;return f/n},hash=(t,s,r=0)=>{const a=Math.sin(t*127.1+s*311.7+r*74.7)*43758.5453;return a-Math.floor(a)},rgb=t=>[parseInt(t.slice(1,3),16),parseInt(t.slice(3,5),16),parseInt(t.slice(5,7),16)],clp=(t,s,r)=>t<s?s:t>r?r:t,sm=(t,s,r)=>(r=clp((r-t)/(s-t),0,1),r*r*(3-2*r));let SIZE=0;function bake(t,s,r,a,u=0){t=SIZE||t;const h=new Uint8ClampedArray(t*t*4),f=new Uint8ClampedArray(t*t*4);for(let o=0,n=0;o<t;o++)for(let e=0;e<t;e++,n+=4){const l=s((e+.5)/t,(o+.5)/t);h[n]=l[0],h[n+1]=l[1],h[n+2]=l[2],h[n+3]=255,f[n]=l[3]*255,f[n+1]=l[4]*255,f[n+3]=255}return{N:t,a:h,b:f,mx:r,my:a,rot:u}}let BIG=1024;const N0=()=>BIG,board=(t,s,r,a,u,h)=>{const f=hash(a,3),o=a*7.31,n=s*1,e=fbm(n*1.6+o,r*2+o,1e4,1e4,2,1)-.5,l=hash(a,9)>.45?1:0,c=.2+.6*hash(a,5),i=(r-c)*(u/.16);let b=(l?Math.sqrt(i*i*3.2+Math.pow((s-1+1.4*hash(a,6))*.34,2))*13:r*9*(u/.16))+e*3.2;b=b-Math.floor(b),b=sm(0,.7,b)*(1-sm(.82,1,b));const d=vn(n*9+o,r*150*(u/.16)+o,1e4,1e4,4),m=vn(n*40+o,r*330*(u/.16),1e4,1e4,5),p=sm(.74,.9,vn(n*14+o,r*210*(u/.16)+o,1e4,1e4,7)),g=fbm(n*.8+o,r*1.2+o,1e4,1e4,2,8)-.5;let v=(1-b)*.42*t.grain+(d-.5)*.34*t.grain+(m-.5)*.12+p*.5*t.grain+g*.45+(f-.5)*t.vary;return v=clp(v,-.6,1.2),[t.a[0]+(t.b[0]-t.a[0])*v,t.a[1]+(t.b[1]-t.a[1])*v,t.a[2]+(t.b[2]-t.a[2])*v,.72-p*.4*t.grain-(d-.5)*.2,.5+(d-.5)*.35+p*.3]},edge=(t,s,r)=>{const a=sm(0,r,s);return[t[0]*(.42+.58*a),t[1]*(.4+.6*a),t[2]*(.38+.62*a),t[3]*a,1-(1-t[4])*a]};function wood(t,s="plank"){t={a:rgb(t.a),b:rgb(t.b),grain:t.grain??1,vary:t.vary??.5,w:t.w||.19};const r=N0(),a=t.w;if(s==="veneer")return t.grain*=.62,bake(r,(f,o)=>{const e=1+Math.floor(o*4),l=o*4%1;return board({...t,vary:t.vary*.15},f*1.28,l,e,.32)},1.28,1.28);if(s==="herring"){const n=1.2000000000000002;return bake(r,(e,l)=>{const c=e*2*6,i=l*2*6,M=Math.floor(c),b=Math.floor(i),d=((M-b)%12+12)%12,m=c-M,p=i-b;let g,v,w,I;if(d<6)g=(d+m)*.1,v=p,w=(M-d+24)%12*31+b,I=Math.min(p,1-p,d+m,6-d-m)*.1;else{const q=11-d;g=(q+p)*.1,v=m,w=M*29+(b-q+24)%12+500,I=Math.min(m,1-m,q+p,6-q-p)*.1}return edge(board(t,g+hash(w,1)*3,v,w,.1),I,.0016)},n,n,Math.PI/4)}const u=Math.round(1.14/a),h=2.2;return bake(r,(f,o)=>{const n=Math.floor(o*u),e=o*u-n,l=hash(n,2),c=(f+l)%1*2,i=Math.floor(c),M=n*2+i+1,b=Math.min(Math.min(e,1-e)*a,Math.min(c-i,1-(c-i))*h/2*1);return edge(board(t,(c-i)*h/2+hash(M,1)*3,e,M,a),b,.0014)},h,u*a)}function marble(t,s=1.2,r=!0){const a=rgb(t.a),u=rgb(t.b),h=t.c?rgb(t.c):u,f=N0(),o=t.f||1,n=t.vein??1;return bake(f,(e,l)=>{const c=o<1?2:3,i=fbm(e*c,l*c,c,c,5,1)-.5,M=fbm(e*c*2,l*c*2,c*2,c*2,4,11)-.5,b=fbm(e*c,l*c,c,c,4,41)-.5,d=sm(.36,.66,fbm(e*c,l*c,c,c,3,51)),m=sm(.4,.7,fbm(e*4,l*4,4,4,3,61)),p=(W,X)=>{const S=Math.abs(W-Math.round(W));return 1-sm(0,X,S)},g=e*c+l*(c-1)+i*1.9+M*.5,v=e*(c+1)-l*c*1+i*2.6-M*.9,w=e*3+l*6+M*2.4+i*1.6,I=Math.pow(p(g,.16),2.6)*(.12+.88*d)*n,q=Math.pow(p(g,.02),1.5)*d*.8*n,Y=Math.pow(p(v,.022),1.6)*m*.6*n,R=Math.pow(p(w,.03),1.6)*d*m*.5*n,L=clp(b*.5*n,-.1,.3);let C=[0,1,2].map(W=>{let X=a[W]+(u[W]-a[W])*clp(I*.5+q*.5+L*.5,-.04,1);return X+(h[W]-X)*clp(Y+R,0,1)*.8}),A=.9,N=.25+q*.15;if(r){const W=Math.min(e,1-e,l,1-l)*s,X=sm(6e-4,.0018,W);C=C.map(S=>S*(.74+.26*X)),A*=X,N=1-(1-N)*X}return[...C,A,N]},s,s)}function travertine(t,s=1.2,r=.6){const a=rgb(t.a),u=rgb(t.b),h=N0();return bake(h,(f,o)=>{const n=Math.floor(o*2),e=o*2-n,l=fbm(f*3,o*4,3,4,3,2)-.5,c=fbm(f*2+n*.37,(o+l*.1)*26,2,26,4,5),i=fbm(f*5,(o+l*.06)*90,5,90,2,9),M=sm(.7,.8,vn(f*42,o*150,42,150,13))*sm(.5,.7,c),b=clp((c-.5)*1.7+.4+(i-.5)*.5,0,1),d=Math.min(Math.min(e,1-e)*r,Math.min(f,1-f)*s),m=sm(7e-4,.002,d);return[...[0,1,2].map(g=>(a[g]+(u[g]-a[g])*b)*(1-M*.28)*(.76+.24*m)),(.85-M*.6)*m,1-(1-(.42+M*.4))*m]},s,r*2)}function concrete(t,s=2.4,r=0){const a=rgb(t.a),u=N0(),h=t.vary??1;return bake(u,(f,o)=>{const n=fbm(f*3,o*3,3,3,5,3)-.5,e=fbm(f*11,o*11,11,11,3,7)-.5,l=vn(f*230,o*230,230,230,5)-.5,c=fbm(f*4+n,o*14,4,14,3,17)-.5,i=1+(n*.3+e*.12+l*.05+c*.12)*h,M=sm(.86,.9,vn(f*60,o*60,60,60,23));let b=.8+e*.25+l*.2-M*.3,d=.5+n*.5+M*.2,m=1;if(r){const p=f*s/r%1,g=o*s/r%1;m=sm(.001,.0026,Math.min(p,1-p,g,1-g)*r)}return[a[0]*i*(.7+.3*m),a[1]*i*(.7+.3*m),a[2]*i*(.7+.3*m),b*m,1-(1-d)*m]},s,s)}function terrazzo(t){const s=rgb(t.a),r=t.chips.map(rgb),a=N0(),u=26;return bake(a,(h,f)=>{const o=(vn(h*160,f*160,160,160,3)-.5)*.06;let n=s.map(e=>e*(1+o));for(const[e,l,c]of[[u,0,.36],[u*2,50,.34],[u*4,90,.3]]){const i=h*e,M=f*e,b=Math.floor(i),d=Math.floor(M);let m=9,p=9,g=0;for(let v=-1;v<2;v++)for(let w=-1;w<2;w++){const I=(b+v+e)%e,q=(d+w+e)%e,Y=b+v+hash(I,q,l)-i,R=d+w+hash(I,q,l+1)-M,L=Y*Y+R*R;L<m?(p=m,m=L,g=I*131+q):L<p&&(p=L)}if(hash(g,7,l)<c&&Math.sqrt(p)-Math.sqrt(m)>.16&&m<.2+.2*hash(g,2)){n=r[Math.floor(hash(g,4)*r.length)].map(w=>w*(.94+.12*hash(g,8)));break}}return[...n,.9,.22]},1.2,1.2)}function tiles(t,s=.6,r=.3,a){const u=rgb(t.a),h=512,f=t.grout?rgb(t.grout):u.map(o=>o*.78);return bake(h,(o,n)=>{const e=n*4,l=Math.floor(e),c=o*2+(a&&l%2?.5:0),i=Math.floor(c),M=c-i,b=e-l,d=Math.min(Math.min(M,1-M)*s,Math.min(b,1-b)*r),m=sm(.0012,.0024,d),p=1+(hash(i%2,l)-.5)*(t.vary??.04)+(fbm(o*6,n*6,6,6,3,3)-.5)*.07;return[0,1,2].map(g=>f[g]+(u[g]*p-f[g])*m).concat([m*.9+(t.wavy?(fbm(o*9,n*9,9,9,2,5)-.5)*.3:0),.9-.72*m])},s*2,r*4)}function plaster(t=1){return bake(512,(s,r)=>{const a=fbm(s*6,r*6,6,6,4,3),u=vn(s*170,r*170,170,170,9),h=.5+(a-.5)*.7*t+(u-.5)*.3;return[128,128,128,clp(h,0,1),.5]},1.6,1.6)}function weave(){return bake(512,(t,s)=>{const a=t*64,u=s*64,h=Math.floor(a),f=Math.floor(u),o=(h+f)%2,n=a-h,e=u-f,l=o?Math.sin(e*3.1416)*(.6+.4*Math.sin(n*3.1416)):Math.sin(n*3.1416)*(.6+.4*Math.sin(e*3.1416)),c=fbm(t*5,s*5,5,5,3,3)-.5,i=hash(h%64,f%64)-.5,M=.55+.4*l+i*.16;return[clp(225+(l-.5)*26+i*26+c*34,0,255),clp(225+(l-.5)*26+i*24+c*34,0,255),clp(224+(l-.5)*26+i*22+c*34,0,255),clp(M+c*.3,0,1),.8]},.22,.22)}function boucle(){return bake(512,(t,s)=>{let a=9,u=0;const h=t*34,f=s*34,o=Math.floor(h),n=Math.floor(f);for(let i=-1;i<2;i++)for(let M=-1;M<2;M++){const b=(o+i+34)%34,d=(n+M+34)%34,m=o+i+hash(b,d)-h,p=n+M+hash(b,d,1)-f,g=Math.sqrt(m*m+p*p);g<a&&(a=g,u=b*57+d)}const e=1-sm(0,.8,a),l=vn(t*150,s*150,150,150,2)-.5,c=206+e*44+l*22+(hash(u,3)-.5)*14;return[c,c,c*.995,clp(e*.9+l*.3,0,1),.95].map((i,M)=>M<3?clp(i,0,255):i)},.26,.26)}function rug(t){const s=rgb(t.a),r=rgb(t.b);return bake(768,(a,u)=>{const h=a*4,f=u*4,o=(fbm(a*8,u*8,8,8,3,3)-.5)*.09,n=Math.abs(((h+o)%1+1)%1-.5),e=Math.abs(((f+o)%1+1)%1-.5),l=1-sm(.012,.05,Math.abs(n+e-.5)),c=150,i=vn(a*c,u*c,c,c,3),M=l*.5*(.55+.45*i),b=1+(i-.5)*.16;return[0,1,2].map(d=>(s[d]+(r[d]-s[d])*M)*b).concat([.35+i*.65,1])},2.4,2.4)}function books(t){const s=t.map(rgb),r=64,a=[0];for(let h=0;h<r;h++)a.push(a[h]+.5+hash(h,1));const u=a[r];return bake(1024,(h,f)=>{const o=h*u;let n=0,e=0,l=r;for(;l-e>1;){const v=e+l>>1;a[v]<=o?e=v:l=v}n=e;const c=a[n+1]-a[n],i=(o-a[n])/c,M=s[Math.floor(hash(n,4)*s.length)],b=.72+.27*hash(n,7),d=Math.min(i,1-i)*c,m=sm(0,.16,d),p=f>.1&&(Math.abs(f-.16)<.008||Math.abs(f-b+.1)<.008)&&hash(n,9)>.4?.35:0,g=i>.36&&i<.64&&f>.3&&f<.3+.34*hash(n,10)&&hash(n,11)>.3?.28:0;return f>b?[26,24,22,.1,1]:[0,1,2].map(v=>(M[v]+(235-M[v])*(p+g))*(.55+.45*m)).concat([m*.8+.1,.8])},1.6,.27)}function art(t){const s=[["#e9e3d8","#2e2c2a","#b8895a","#8c9a8b"],["#ece8e1","#a7a097","#3f4a4f","#c9b491"],["#efeae0","#6d2f22","#1f2326","#d2b88f"]][t%3],r=s.map(rgb);return bake(512,(u,h)=>{h=1-h;const f=fbm(u*5,h*5,5,5,4,3+t)-.5;let o=r[0].map(d=>d*(1+(vn(u*200,h*200,200,200,3)-.5)*.05));const n=(d,m)=>{o=o.map((p,g)=>p+(d[g]-p)*m)},e=.62+f*.1+.08*Math.sin(u*4+t),l=.78+f*.06-.06*Math.sin(u*3+t*2);n(r[3],sm(e-.004,e+.004,h)*.9),n(r[1],sm(l-.004,l+.004,h)*.95);const c=u-(.34+.3*hash(t,2)),i=h-.34,M=Math.hypot(c,i)+f*.02;n(r[2],(1-sm(.15,.156,M))*.95);const b=Math.abs(u-.7-Math.sin(h*5+t)*.06);return n(r[1],(1-sm(.003,.006,b))*(h>.1&&h<.9?.9:0)),[...o,.6+f,.9]},1,1,0)}const GEN={wood,marble,travertine,concrete,terrazzo,tiles,plaster,weave,boucle,rug,books,art};onmessage=t=>{const{id:s,spec:r,big:a,size:u}=t.data;BIG=a,SIZE=u||0;const h=GEN[r[0]](...r.slice(1));postMessage({id:s,...h},[h.a.buffer,h.b.buffer])};
`;
var Pi = matchMedia("(pointer:coarse)").matches,
  $o = null,
  ol = 0,
  Ii = null,
  Vo = new Map(),
  Go = new Map(),
  Xo = [];
async function al() {
  Ii ||= (async () =>
    URL.createObjectURL(new Blob([Ai], { type: "text/javascript" })))();
  let e = await Ii;
  $o ||
    ($o = Array.from(
      {
        length: Math.max(
          1,
          Math.min(Pi ? 2 : 4, (navigator.hardwareConcurrency || 2) - 1),
        ),
      },
      () => {
        let t = new Worker(e);
        return (
          (t.busy = 0),
          (t.onmessage = (s) => {
            t.busy = 0;
            let n = Vo.get(s.data.id);
            (Vo.delete(s.data.id), n?.(s.data), Hi());
          }),
          t
        );
      },
    ));
}
function Hi() {
  for (let e of $o || [])
    e.busy || !Xo.length || ((e.busy = 1), e.postMessage(Xo.shift()));
}
async function Qo(e, t) {
  await al();
  let s = ++ol;
  return new Promise((n) => {
    (Vo.set(s, n),
      Xo.push({ id: s, spec: e, big: Pi ? 768 : 1024, size: t }),
      Hi());
  });
}
var Bi = (e, t) => {
    let s = new xn(new Uint8Array(e), 1, 1);
    return (
      (s.wrapS = s.wrapT = bn),
      (s.magFilter = as),
      t && (s.colorSpace = yn),
      (s.needsUpdate = !0),
      s
    );
  },
  Li = (e, t, s) => {
    (e.dispose(),
      (e.image = { data: t, width: s.N, height: s.N }),
      e.repeat.set(1 / s.mx, 1 / s.my),
      (e.rotation = s.rot),
      (e.generateMipmaps = !0),
      (e.minFilter = Gn),
      (e.anisotropy = 8),
      (e.needsUpdate = !0));
  },
  Yo = { f: () => {} },
  so = 0;
function Ks(e, t = "#bbbbbb") {
  let s = JSON.stringify(e);
  if (Go.has(s)) return Go.get(s);
  let n = new ge(t),
    o = n.getHex(),
    a = {
      map: Bi([o >> 16, (o >> 8) & 255, o & 255, 255], !0),
      bump: Bi([128, 128, 0, 255]),
      ready: !1,
    };
  return (
    Go.set(s, a),
    so++,
    (a.done = Qo(e).then((r) => {
      (Li(a.map, r.a, r), Li(a.bump, r.b, r), (a.ready = !0), so--, Yo.f(so));
    })),
    a
  );
}
var Fi = () => so;
function Ni(e, t, s) {
  let n = new Vn(e);
  return (
    (n.wrapS = n.wrapT = bn),
    n.repeat.set(1 / t, 1 / s),
    (n.anisotropy = 8),
    (n.colorSpace = yn),
    { map: n, bump: null }
  );
}
$n.tonemapping_pars_fragment = $n.tonemapping_pars_fragment.replace(
  "vec3 CustomToneMapping( vec3 color ) { return color; }",
  "vec3 CustomToneMapping(vec3 c){c*=toneMappingExposure;float l=max(dot(c,vec3(.2126,.7152,.0722)),1e-5),m=l*pow(l/.42,.16);m=mix(m,l,smoothstep(.5,1.4,l));c*=m/l;const float s=.7,d=.3;float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o*.6;float p=max(c.r,max(c.g,c.b));if(p<s)return c;float e=1.-s,n=1.-e*e/(p+e-s);c*=n/p;float g=1.-1./(d*(p-n)+1.);return mix(c,vec3(n),g);}",
);
var il = 0.16,
  rl = new As({ colorWrite: !1, depthWrite: !1, side: ms }),
  Dt = {
    uGI: { value: null },
    uGS: { value: new Rs(1, 1) },
    uSky: { value: new ge() },
    uLamp: { value: new ge() },
    uSunB: { value: new ge() },
    uReady: { value: 0 },
    uOpen: { value: 0 },
    uGI2: { value: null },
    uPh: { value: 0 },
    uB0: { value: new He() },
    uB1: { value: new He() },
    uBC: { value: new He(0, -99, 0) },
    uRT: { value: null },
    uRD: { value: null },
    uRM: { value: new Qs() },
    uRf: { value: 0 },
    uRn: { value: new _a(0.05, 400, 1, 1) },
    uAsp: { value: 1 },
    uGrow: { value: 99 },
  },
  ll = $n.envmap_physical_pars_fragment.replace(
    "vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );",
    `if(uBC.y>-50.&&all(greaterThan(vWP,uB0-.3))&&all(lessThan(vWP,uB1+.3))){vec3 a=(uB1-vWP)/reflectVec,b=(uB0-vWP)/reflectVec,m=max(a,b);float t=min(min(m.x,m.y),m.z);reflectVec=normalize(vWP+reflectVec*max(t,0.)-uBC);}
vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );`,
  ),
  cl =
    "if(uRf>.5){vec4 q=uRM*vec4(vWP.x,0.,vWP.z,1.);vec2 c=q.xy/q.w*.5+.5;vec3 dn=normal-nonPerturbedNormal;c.y+=1.6/uRn.w;float a=max(.0005,material.roughness*material.roughness),dc=length(vWP-cameraPosition),D=1e6;for(int i=0;i<5;i++){float f=float(i)*2.4;vec2 o=vec2(cos(f),sin(f))*sqrt(float(i)/5.)*a*.12;float z=texture2D(uRD,clamp(c+o,.001,.999)).x;D=min(D,uRn.x*uRn.y/(uRn.y-z*(uRn.y-uRn.x)));}D/=q.w;float dr=dc*max(D-1.,0.);c+=dn.xy*.035*min(1.,dr/1.2);float R=dr/(dc+dr+.001)*a*1.5*uRn.z,L=max(0.,log2(max(R,.001)*uRn.w*.95));vec3 S=vec3(0.);float w=0.;for(int i=0;i<9;i++){float f=float(i)*2.39996+.5,k=sqrt((float(i)+.5)/9.);vec2 o=vec2(cos(f),abs(sin(f))*1.5+.55)*k*R*.75;o.y+=R*.5;float g=1.-k*k*.6;S+=min(textureLod(uRT,clamp(c+o*vec2(uAsp,1.),.001,.999),L).rgb,vec3(14.))*g;w+=g;}radiance=S/w;}";
function hl(e, t) {
  return (
    (e.onBeforeCompile = (s) => {
      (Object.assign(s.uniforms, Dt),
        (s.vertexShader = s.vertexShader
          .replace(
            "#include <common>",
            `#include <common>
attribute vec2 uvl;varying vec2 vL;varying vec3 vWP;uniform float uGrow;`,
          )
          .replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
transformed.y=min(transformed.y,uGrow);vL=uvl;vWP=(modelMatrix*vec4(position,1.)).xyz;`,
          )),
        (s.fragmentShader = s.fragmentShader
          .replace(
            "#include <common>",
            `#include <common>
varying vec2 vL;varying vec3 vWP;uniform vec3 uB0,uB1,uBC;uniform float uPh;uniform sampler2D uGI2;uniform sampler2D uGI;uniform vec2 uGS;uniform vec3 uSky,uLamp,uSunB;uniform float uReady,uOpen;` +
              (t
                ? `
uniform sampler2D uRT,uRD;uniform mat4 uRM;uniform float uRf,uAsp;uniform vec4 uRn;`
                : ""),
          )
          .replace("#include <envmap_physical_pars_fragment>", ll)
          .replace(
            "#include <lights_fragment_maps>",
            `#include <lights_fragment_maps>
{vec3 g=mix(vec3(.12,.12,.02),texture2D(uGI,(vL+.5)/uGS).rgb,uReady);if(uPh>.5){vec2 h=texture2D(uGI2,(vL+.5)/uGS).rg;g.x=h.x;g.y=h.y;}g.x+=uOpen;vec3 e=g.x*uSky+g.y*uLamp+g.z*uSunB;irradiance+=e;
#ifdef USE_ENVMAP
iblIrradiance=vec3(0.);
#endif
}` +
              (t
                ? `
` + cl
                : ""),
          )));
    }),
    (e.customProgramCacheKey = () => (t ? "gif" : "gi")),
    e
  );
}
var Oi = (e, t, s) => {
    let n = !1;
    for (let o = 0, a = e.length - 1; o < e.length; a = o++)
      e[o][1] > s != e[a][1] > s &&
        t <
          ((e[a][0] - e[o][0]) * (s - e[o][1])) / (e[a][1] - e[o][1]) +
            e[o][0] &&
        (n = !n);
    return n;
  },
  no = class {
    constructor() {
      ((this.p = []), (this.n = []), (this.u = []), (this.l = []));
    }
    quad(t, s, n, o, a, r, i, h, f, d, M, y, c) {
      for (let [g, p, k] of [
        [t, r, d],
        [s, i, M],
        [n, h, y],
        [t, r, d],
        [n, h, y],
        [o, f, c],
      ])
        (this.p.push(g[0], g[1], g[2]),
          this.n.push(a[0], a[1], a[2]),
          this.u.push(p[0], p[1]),
          this.l.push(k[0], k[1]));
    }
    mesh(t) {
      let s = new Ys();
      return (
        s.setAttribute("position", new qe(this.p, 3)),
        s.setAttribute("normal", new qe(this.n, 3)),
        s.setAttribute("uv", new qe(this.u, 2)),
        s.setAttribute("uvl", new qe(this.l, 2)),
        new is(s, t)
      );
    }
  },
  Zo = class {
    constructor() {
      ((this.W = 1024),
        (this.x = 0),
        (this.y = 0),
        (this.row = 0),
        (this.g = []),
        (this.pos = []),
        (this.nor = []),
        (this.alb = []),
        (this.px = []));
    }
    grid(t, s, n, o, a, r = il) {
      let i = Math.hypot(...s),
        h = Math.hypot(...n),
        f = Ht(Math.round(i / r) + 1, 2, 1e3),
        d = Ht(Math.round(h / r) + 1, 2, 1e3);
      this.x + f > this.W &&
        ((this.x = 0), (this.y += this.row), (this.row = 0));
      let M = this.x,
        y = this.y;
      ((this.x += f),
        (this.row = Math.max(this.row, d)),
        this.g.push([this.pos.length / 3, f, d, M, y]));
      for (let c = 0; c < d; c++)
        for (let g = 0; g < f; g++) {
          let p = Ht(g / (f - 1), 0.02, 0.98),
            k = Ht(c / (d - 1), 0.02, 0.98);
          for (let A = 0; A < 3; A++)
            (this.pos.push(t[A] + s[A] * p + n[A] * k + o[A] * 0.015),
              this.nor.push(o[A]));
          this.alb.push(a);
        }
      return (c, g) => [M + Ht(c, 0, 1) * (f - 1), y + Ht(g, 0, 1) * (d - 1)];
    }
    strip(t, s, n, o, a, r = 0.16) {
      let i = t.length,
        h = [0];
      for (let g = 0; g < i; g++) {
        let p = t[g],
          k = t[(g + 1) % i];
        h.push(h[g] + Math.hypot(k[0] - p[0], k[1] - p[1]));
      }
      let f = h[i],
        d = Ht(Math.round(f / r) + 1, 4, 1e3),
        M = Ht(Math.round(o / r) + 1, 2, 100);
      this.x + d > this.W &&
        ((this.x = 0), (this.y += this.row), (this.row = 0));
      let y = this.x,
        c = this.y;
      ((this.x += d),
        (this.row = Math.max(this.row, M)),
        this.g.push([this.pos.length / 3, d, M, y, c]));
      for (let g = 0; g < M; g++)
        for (let p = 0; p < d; p++) {
          let k = (p / (d - 1)) * f * 0.9999,
            A = 0;
          for (; h[A + 1] < k;) A++;
          let v = t[A],
            u = t[(A + 1) % i],
            m = (k - h[A]) / (h[A + 1] - h[A] || 1),
            x = s[A];
          (this.pos.push(
            v[0] + (u[0] - v[0]) * m + x[0] * 0.02,
            n + o * Ht(g / (M - 1), 0.03, 0.97),
            v[1] + (u[1] - v[1]) * m + x[1] * 0.02,
          ),
            this.nor.push(x[0], 0, x[1]),
            this.alb.push(a));
        }
      return (g, p, k) => [
        y + ((h[g] + (h[g + 1] - h[g]) * p) / f) * (d - 1),
        c + k * (M - 1),
      ];
    }
  };
function fl(e, t, s) {
  let n = (31.8 * Math.PI) / 180,
    o = (t * Math.PI) / 180,
    a = ((e - 12) * Math.PI) / 12,
    r = Math.asin(
      Math.sin(n) * Math.sin(o) + Math.cos(n) * Math.cos(o) * Math.cos(a),
    ),
    i = Math.atan2(
      Math.sin(a),
      Math.cos(a) * Math.sin(n) - Math.tan(o) * Math.cos(n),
    ),
    h = -Math.sin(i) * Math.cos(r),
    f = Math.cos(i) * Math.cos(r),
    d = (s * Math.PI) / 180;
  return {
    v: [
      h * Math.cos(d) - f * Math.sin(d),
      Math.sin(r),
      h * Math.sin(d) + f * Math.cos(d),
    ],
    alt: r,
  };
}
var oo = class {
  constructor(t) {
    this.mobile = matchMedia("(pointer:coarse)").matches;
    let s = (this.r = new Ja({
      canvas: t,
      antialias: !0,
      powerPreference: "high-performance",
      preserveDrawingBuffer: !1,
    }));
    (s.setPixelRatio(Math.min(devicePixelRatio || 1, 2)),
      (s.shadowMap.enabled = !0),
      (s.shadowMap.type = Fa),
      (s.shadowMap.autoUpdate = !1),
      (s.toneMapping = Oa),
      (this.scene = new Fo()),
      (this.cam = new Po(68, 1, 0.05, 400)),
      (this.cam.rotation.order = "YXZ"),
      (this.sun = new Do(16777215, 1)),
      (this.sun.castShadow = !0));
    let n = this.mobile ? 2048 : 4096;
    (this.sun.shadow.mapSize.set(n, n),
      (this.sun.shadow.bias = -4e-4),
      (this.sun.shadow.normalBias = 0.018),
      this.scene.add(this.sun, this.sun.target),
      (this.sky = new is(
        new si(180, 32, 20),
        new wn({
          side: Na,
          depthWrite: !1,
          uniforms: {
            t: { value: new ge() },
            b: { value: new ge() },
            k: { value: 1 },
            w: { value: 0 },
          },
          vertexShader:
            "varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader: `varying vec3 v;uniform vec3 t,b;uniform float k,w;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(v);float a=atan(d.z,d.x),y=d.y,L=dot(b,vec3(.33));vec3 c=mix(b*1.06,t,pow(clamp(y,0.,1.),.62));c=mix(c,vec3(L)*1.12,smoothstep(.45,.8,n2(vec2(a*3.,y*9.))*.6+n2(vec2(a*7.,y*22.))*.4)*.55*smoothstep(.02,.25,y));
if(w<.5){float s=a*2.8648;vec2 q=vec2(s*3.,y*16.);float e=.11+.10*n2(vec2(s*2.,1.))+.05*n2(vec2(s*6.,4.)),g=smoothstep(e+.045,e-.045,y),f=n2(q*2.)*.6+n2(q*5.)*.4;vec3 T=mix(vec3(.20,.29,.12),vec3(.62,.74,.36),f)*L;T=mix(T,b,.16);c=mix(c,T,g);vec3 G=mix(vec3(.42,.52,.25),vec3(.60,.66,.38),n2(vec2(s*4.,1./(abs(y)+.05))))*L;c=mix(c,G,smoothstep(.012,-.03,y));}
else if(w>1.5){float s=a*2.8648;float col=floor(s*9.),H=(.015+.075*h2(vec2(col,3.))*step(.35,h2(vec2(col,9.)))),fx=fract(s*9.);float g=smoothstep(H+.006,H-.006,y)*smoothstep(0.,.08,fx)*smoothstep(1.,.92,fx);vec3 B=mix(vec3(.62,.6,.57),vec3(.8,.78,.74),h2(vec2(col,5.)))*L*(.86+.14*step(.5,fract(y*180.)));c=mix(c,mix(B,b,.45),g);vec3 G=mix(vec3(.66,.63,.58),vec3(.52,.55,.45),n2(vec2(s*8.,y*30.)))*L;G=mix(G,vec3(.74,.72,.68)*L,step(.55,h2(floor(vec2(s*26.,60./(abs(y)+.12)*.12))))*.5);c=mix(c,mix(G,b,smoothstep(-.35,0.,y)*.65),smoothstep(.004,-.004,y));}
gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
        }),
      )),
      this.scene.add(this.sky),
      (this.ground = new is(
        new Ka(170, 48),
        new wn({
          uniforms: {
            q: { value: 0 },
            c: { value: new ge() },
            f: { value: new ge() },
          },
          vertexShader:
            "varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader: `varying vec2 p;uniform vec3 c,f;float n(vec2 q){return fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5);}float s(vec2 q){vec2 i=floor(q),u=fract(q);u=u*u*(3.-2.*u);return mix(mix(n(i),n(i+vec2(1,0)),u.x),mix(n(i+vec2(0,1)),n(i+vec2(1,1)),u.x),u.y);}uniform float q;void main(){if(q>.5){gl_FragColor=vec4(f,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
return;}float d=length(p);vec3 g=c*(.82+.2*s(p*.6)+.16*s(p*2.7));gl_FragColor=vec4(mix(g,f,smoothstep(20.,150.,d)*.85),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
        }),
      )),
      (this.ground.rotation.x = -Math.PI / 2),
      (this.ground.position.y = -0.12),
      this.scene.add(this.ground),
      (this.tree = new No(
        new ei(1, 2),
        new wn({
          uniforms: { c: { value: new ge() }, s: { value: new He() } },
          vertexShader:
            "varying vec3 n;varying float r;void main(){vec4 w=instanceMatrix*vec4(position,1.);float b=sin(w.x*5.)*sin(w.y*6.)*sin(w.z*5.);w.xyz+=normalize(position)*b*.16;n=normalize(position)+b*.4;r=fract(instanceMatrix[3].x*3.7);gl_Position=projectionMatrix*modelViewMatrix*w;}",
          fragmentShader: `varying vec3 n;varying float r;uniform vec3 c,s;void main(){float l=.42+.42*max(dot(normalize(n),s),0.)+.16*n.y;gl_FragColor=vec4(c*l*(.8+.4*r),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
        }),
        160,
      )),
      (this.tree.frustumCulled = !1),
      this.scene.add(this.tree),
      (this.street = this.facade()),
      this.scene.add(this.street),
      t.addEventListener("webglcontextlost", (o) => {
        (o.preventDefault(), (this.lost = !0), this.onlost?.(!0));
      }),
      t.addEventListener("webglcontextrestored", () => {
        ((this.lost = !1),
          (this.mrt = null),
          (this.rt = null),
          (this.envs = {}),
          (this.envZone = null),
          (this.pm = new Ho(s)),
          this.plan && this.build(this.plan, !0),
          this.onlost?.(!1));
      }),
      (Yo.f = () => {
        ((this.dirty = 3), Fi() || ((this.envs = {}), (this.envZone = null)));
      }),
      (this.style = "light"),
      (this.hour = 15),
      (this.decl = 0),
      (this.lamps = !1),
      (this.furn = !0),
      (this.mode = "walk"),
      (this.yaw = 0),
      (this.pitch = 0),
      (this.pos = [0, 0]),
      (this.keys = {}),
      (this.joy = [0, 0]),
      (this.path = null),
      (this.mats = {}),
      (this.bakeId = 0),
      (this.orb = { az: 0.7, el: 0.95, d: 16, x: 0, z: 0 }),
      (this.pm = new Ho(s)),
      (this.envs = {}),
      (this.onroom = () => {}),
      (this.onbake = () => {}),
      (this.dirty = 2));
  }
  facade() {
    let t = document.createElement("canvas");
    ((t.width = 1024), (t.height = 512));
    let s = t.getContext("2d");
    ["#d9cdb9", "#cfc8bd", "#e0d6c4", "#c9bfae"].forEach((i, h) => {
      ((s.fillStyle = i),
        s.fillRect(h * 256, 0, 256, 512),
        (s.fillStyle = "#0002"),
        s.fillRect(h * 256, 0, 3, 512));
      for (let f = 0; f < 4; f++)
        for (let d = 0; d < 3; d++) {
          let M = h * 256 + 26 + d * 76,
            y = 28 + f * 98;
          ((s.fillStyle = "#4a5358"),
            s.fillRect(M, y, 48, 56),
            (s.fillStyle = "#a7b3b8"),
            s.fillRect(M + 3, y + 3, 20, 50),
            (s.fillStyle = "#efe8da"),
            s.fillRect(M - 4, y + 56, 56, 5),
            (d + f + h) % 3 === 0 &&
              ((s.fillStyle = "#b9ae9c"), s.fillRect(M - 10, y + 44, 68, 24)));
        }
      ((s.fillStyle = "#5a5248"),
        s.fillRect(h * 256 + 14, 424, 228, 88),
        (s.fillStyle = "#8c969a"),
        s.fillRect(h * 256 + 24, 446, 208, 66),
        (s.fillStyle = ["#7d3a2c", "#2f4a5a", "#5b5a3a", "#4a3a55"][h]),
        s.fillRect(h * 256 + 14, 420, 228, 22));
    });
    let o = t;
    for (let i of [2, 4, 7]) {
      let h = document.createElement("canvas");
      ((h.width = 1024 / i), (h.height = 512 / i));
      let f = h.getContext("2d");
      ((f.imageSmoothingQuality = "high"),
        f.drawImage(o, 0, 0, h.width, h.height),
        (o = h));
    }
    let a = new Vn(o);
    ((a.colorSpace = yn),
      (a.wrapS = bn),
      (a.generateMipmaps = !1),
      (a.minFilter = as));
    let r = new is(new Mn(96, 15), new As({ map: a, side: ms }));
    return ((a.repeat.x = 2), (r.visible = !1), r);
  }
  fin() {
    return { ...Ge[this.style], ...(this.plan?.fin || {}) };
  }
  materials() {
    for (let t of Object.values(this.mats)) t.dispose();
    ((this.mats = {}), (this.fx = this.fin()), this.applySun(!0));
  }
  mat(t) {
    return (this.mats[t] ||= this.make(t));
  }
  make(t) {
    let s = (this.fx ||= this.fin()),
      n = (y, c) =>
        hl(
          new Oo({
            shadowSide: ms,
            roughness: 0.8,
            envMapIntensity: 1.1,
            ...y,
          }),
          c,
        ),
      o = (y, c, g = {}, p) => {
        let k = Ks(y, c);
        return n(
          {
            map: k.map,
            bumpMap: k.bump,
            roughnessMap: k.bump,
            bumpScale: 0.4,
            roughness: 0.6,
            ...g,
          },
          p,
        );
      },
      a = { side: ms },
      [r, i] = t.split("@"),
      h = (y, c = {}) => {
        let g = We[y] || We.oak;
        return g.t
          ? o(g.t, g.c, { roughness: 0.82, bumpScale: 0.3, ...c })
          : n({ color: g.c, roughness: g.r, ...c });
      },
      f = (y, c = {}) => {
        let g = Ms[y] || Ms.black;
        return n({ color: g[1], roughness: g[2], metalness: g[3], ...c });
      },
      d = (y, c = {}) => {
        let g = cs[y] || cs.linen;
        return o([g[2]], "#e8e8e8", {
          color: g[1],
          roughness: 1,
          bumpScale: g[2] === "boucle" ? 1.6 : 0.7,
          ...c,
        });
      },
      M = (y) => ws[y]?.[1] || (/^#[0-9a-f]{6}$/i.test(y) ? y : "#f1ece2");
    switch (r) {
      case "floor": {
        let y = i || s.floor,
          c = this.plan?.custom?.[y];
        if (c) {
          let p = this.custom(y, c);
          return n({ map: p.map, roughness: 0.4 }, !0);
        }
        let g = ls[y] || ls.oak;
        return o(
          g.t,
          g.c,
          { roughness: Math.min(1, g.r * 1.7), bumpScale: 0.55 },
          !0,
        );
      }
      case "floorTile": {
        let y = xs[i || s.wet] || xs.sand;
        return o(y.t, y.c, { roughness: 0.62, bumpScale: 0.5 }, !0);
      }
      case "wallTile": {
        let y = xs[i || s.wet] || xs.sand;
        return o(y.w, y.c, { roughness: 0.55, bumpScale: 0.6 });
      }
      case "deck":
        return o(
          ["concrete", { a: "#b3aa9b", vary: 0.6 }, 1.2, 0.6],
          "#b3aa9b",
          { roughness: 0.95 },
        );
      case "wall":
        return n({
          color: M(i || s.wall),
          bumpMap: Ks(["plaster"]).bump,
          bumpScale: 0.22,
          roughness: 0.94,
        });
      case "wallExt":
        return n({
          color: 15130579,
          bumpMap: Ks(["plaster", 1.4]).bump,
          bumpScale: 0.9,
          roughness: 0.96,
        });
      case "ceil": {
        let y = n({ color: 16316404, roughness: 0.97, ...a });
        return (y.color.multiplyScalar(1.2), y);
      }
      case "beam":
        return n({ color: 16316404, roughness: 0.97 });
      case "skirt":
        return s.door === "black"
          ? n({ color: 2302498, roughness: 0.5 })
          : n({ color: 16447990, roughness: 0.5 });
      case "door":
        return s.door === "black"
          ? n({ color: 2302498, roughness: 0.45 })
          : s.door === "wood"
            ? h(s.wood)
            : n({ color: 16118766, roughness: 0.42 });
      case "frame":
        return f(s.metal, { roughness: 0.42 });
      case "metal":
        return f("black", { metalness: 0.6 });
      case "handle":
        return f(s.handle || s.metal);
      case "chairleg":
        return s.metal === "black" && /oak|ash/.test(s.wood)
          ? h(s.wood)
          : f("black");
      case "wood":
        return h(s.wood);
      case "veneer":
        return h(s.wood);
      case "cab":
        return h(s.cab);
      case "cab2":
        return h(s.cab2 || s.cab);
      case "graphite":
        return n({ color: 3947839, roughness: 0.6 });
      case "stone": {
        let y = Js[s.stone] || Js.carrara;
        return o(y.t, y.c, { roughness: 0.5, bumpScale: 0 });
      }
      case "fabric":
        return d(s.fabric);
      case "fabric2":
        return d(s.fabric2);
      case "linen":
        return o(["weave"], "#e8e8e8", {
          color:
            cs[s.fabric]?.[0] ===
            "\u05D1\u05D5\u05E7\u05DC\u05D4 \u05E9\u05DE\u05E0\u05EA"
              ? "#cfc4b2"
              : "#ded6c9",
          roughness: 1,
          bumpScale: 0.5,
        });
      case "curtain":
        return o(["weave"], "#e8e8e8", {
          color: "#efe9de",
          roughness: 1,
          bumpScale: 0.3,
          ...a,
        });
      case "white":
        return o(["weave"], "#f2f2f2", {
          color: "#ffffff",
          roughness: 1,
          bumpScale: 0.3,
        });
      case "accent":
        return o(["weave"], "#e8e8e8", {
          color: s.accent,
          roughness: 1,
          bumpScale: 0.5,
        });
      case "rug":
        return o(
          [
            "rug",
            { a: "#ddd4c5", b: s.door === "black" ? "#6f675c" : "#a89a86" },
          ],
          "#ddd4c5",
          { roughness: 1, bumpScale: 2.4 },
        );
      case "books":
        return o(
          [
            "books",
            [
              "#7a3b2a",
              "#d8cdb8",
              "#2e3a40",
              "#8c8a7a",
              "#c7a46b",
              "#3b3a38",
              "#a9b0a2",
              "#e7e1d6",
              "#59483c",
            ],
          ],
          "#7d7468",
          { roughness: 1, bumpScale: 0.8 },
        );
      case "art0":
      case "art1":
      case "art2":
        return o(["art", +r[3]], "#e9e3d8", { roughness: 1, bumpScale: 0.1 });
      case "ceramic":
        return n({ color: 16514042, roughness: 0.1 });
      case "ceramic2":
        return n({
          color: s.door === "black" ? "#b9ab98" : "#efe9df",
          roughness: 0.5,
          bumpMap: Ks(["plaster"]).bump,
          bumpScale: 0.5,
        });
      case "screen":
        return n({ color: 658189, roughness: 0.12 });
      case "mirror":
        return n({ color: 15659506, roughness: 0.03, metalness: 1 });
      case "shade":
        return n({
          color: 16050904,
          roughness: 0.9,
          emissive: 16767392,
          emissiveIntensity: this.lamps ? 1.6 : 0.05,
          ...a,
        });
      case "led":
        return new As({
          color: new ge(
            this.lamps ? 4 : 1,
            this.lamps ? 3.4 : 0.97,
            this.lamps ? 2.6 : 0.92,
          ),
        });
      case "leaf":
        return n({ color: 5072438, roughness: 0.5, ...a });
      case "leaf2":
        return n({ color: 7045704, roughness: 0.52, ...a });
      case "moss":
        return n({
          color: 4873265,
          bumpMap: Ks(["boucle"]).bump,
          bumpScale: 2,
          roughness: 1,
        });
      case "soil":
        return n({ color: 3089693, roughness: 1 });
      case "bark":
        return n({ color: 6113848, roughness: 0.95 });
      case "poche":
      case "poche2":
        return new As({ color: 1842204 });
      case "glass":
        return new Oo({
          color: 14675694,
          transparent: !0,
          opacity: 0.12,
          roughness: 0.03,
          metalness: 0.1,
          depthWrite: !1,
        });
      case "bulb":
        return new As({
          color: new ge(...(this.lamps ? [6, 5, 3.6] : [0.75, 0.75, 0.73])),
        });
      default:
        return n({ color: 13421772 });
    }
  }
  custom(t, s) {
    if (((this.cust ||= {}), this.cust[t]?.src === s.img)) return this.cust[t];
    let n = new Image(),
      o = document.createElement("canvas");
    o.width = o.height = 4;
    let a = o.getContext("2d");
    ((a.fillStyle = "#bbb"), a.fillRect(0, 0, 4, 4));
    let r = Ni(o, s.w, s.h || s.w);
    return (
      (r.src = s.img),
      (n.onload = () => {
        let h = document.createElement("canvas");
        ((h.width = h.height = 1024),
          h.getContext("2d").drawImage(n, 0, 0, 1024, 1024),
          r.map.dispose(),
          (r.map.image = h),
          (r.map.needsUpdate = !0),
          (this.dirty = 3),
          (this.envs = {}),
          (this.envZone = null));
      }),
      (n.src = s.img),
      (this.cust[t] = r)
    );
  }
  refin() {
    let t =
      this.style +
      JSON.stringify([
        this.plan?.fin,
        Object.keys(this.plan?.custom || {}).map((s) => [
          s,
          this.plan.custom[s].img.length,
          this.plan.custom[s].w,
        ]),
      ]);
    if (t === this.finKey) return !1;
    this.finKey = t;
    for (let s of Object.values(this.mats)) s.dispose();
    return ((this.mats = {}), (this.fx = this.fin()), !0);
  }
  build(t, s, n) {
    ((this.plan = t), this.refin());
    let o =
        n && this.A && Dt.uReady.value
          ? {
              n: this.A.pos.length,
              W: this.A.W,
              H: Math.max(1, this.A.y + this.A.row),
            }
          : null,
      a = (this.Q = Je(t)),
      r = t.h,
      i = (this.A = new Zo()),
      h = {},
      f = (C) => h[C] || (h[C] = new no()),
      d = [],
      M = kn(t),
      y = [];
    (this.root &&
      (this.scene.remove(this.root),
      this.root.traverse((C) => C.geometry?.dispose())),
      (this.beam = null),
      (this.cutM = null),
      (this.rb = null),
      (Dt.uBC.value.y = -99),
      (this.root = new qa()),
      this.scene.add(this.root),
      (this.envs = {}));
    let c = (C, G) => {
        let et = a.at(C, G);
        return et < 0 ? -1 : a.solid[et] ? -2 : a.zone[et];
      },
      g = (C) => a.zones[C]?.type,
      p = new Uint8Array(a.N),
      k = new Set(
        a.rooms
          .filter((C) =>
            a.zones.slice(C.z0, C.z1).every((G) => G.type === "balcony"),
          )
          .map((C) => C.reg),
      );
    for (let C = 0; C < a.N; C++)
      p[C] = a.solid[C] || (a.reg[C] > 1 && !k.has(a.reg[C])) ? 1 : 0;
    this.cover = p;
    let A = new Map();
    for (let C of t.fin?.rooms || []) {
      let G = a.at(C.x, C.y);
      G >= 0 && a.reg[G] > 1 && A.set(a.reg[G], C);
    }
    let v = (C) => {
        let G = new ge(C);
        return Ht(
          0.05 + 0.9 * (0.21 * G.r + 0.72 * G.g + 0.07 * G.b),
          0.06,
          0.86,
        );
      },
      u = this.fin(),
      m = (C) => ws[C]?.[1] || (/^#/.test(C) ? C : "#f1ece2"),
      x = v(m(u.wall)),
      N = v((ls[u.floor] || { c: "#aaa29a" }).c),
      H = (C, G, et, nt, Q, ot, q, st) => d.push(C, G, et, nt, Q, ot, q, st, 0),
      S = (C, G, et, nt, Q, ot, q, st, mt, rt = {}) => {
        let lt = (P, U, J) => [
            G + (nt * P * ot) / 2 - (Q * U * q) / 2,
            J,
            et + (Q * P * ot) / 2 + (nt * U * q) / 2,
          ],
          V = f(C),
          I = rt.alb ?? 0.5,
          _ = mt - st,
          L = [
            [[1, 1], [1, -1], [nt, 0, Q], q],
            [[-1, -1], [-1, 1], [-nt, 0, -Q], q],
            [[-1, 1], [1, 1], [-Q, 0, nt], ot],
            [[1, -1], [-1, -1], [Q, 0, -nt], ot],
          ],
          R = rt.step || 0.3;
        L.forEach(([P, U, J, $], it) => {
          if (rt.skip?.includes(it)) return;
          let at = lt(...P, st),
            pt = lt(...U, st),
            xt = lt(...U, mt),
            vt = lt(...P, mt),
            kt = i.grid(
              at,
              [pt[0] - at[0], 0, pt[2] - at[2]],
              [0, _, 0],
              J,
              I,
              R,
            ),
            Rt = _ > $,
            Ft = (Ut, Et) => (Rt ? [Et, Ut] : [Ut, Et]);
          V.quad(
            at,
            pt,
            xt,
            vt,
            J,
            Ft(0, 0),
            Ft($, 0),
            Ft($, _),
            Ft(0, _),
            kt(0, 0),
            kt(1, 0),
            kt(1, 1),
            kt(0, 1),
          );
        });
        for (let [P, U] of [
          [mt, 1],
          [st, -1],
        ]) {
          if (U < 0 && st < 0.02) continue;
          let J =
              U > 0
                ? [lt(-1, 1, P), lt(1, 1, P), lt(1, -1, P), lt(-1, -1, P)]
                : [lt(-1, -1, P), lt(1, -1, P), lt(1, 1, P), lt(-1, 1, P)],
            $ = [0, U, 0],
            it = i.grid(
              J[0],
              J[1].map((at, pt) => at - J[0][pt]),
              J[3].map((at, pt) => at - J[0][pt]),
              $,
              I,
              R,
            );
          V.quad(
            ...J,
            $,
            [0, 0],
            [ot, 0],
            [ot, q],
            [0, q],
            it(0, 0),
            it(1, 0),
            it(1, 1),
            it(0, 1),
          );
        }
      };
    this.leaves = [];
    for (let C of t.walls) {
      let G = oe(C),
        et = M[C.id],
        nt = -et.e0,
        Q = G.L + et.e1,
        ot = Ce(t, C),
        q = C.t / 2,
        st = (V, I, _) => [
          C.x1 + G.ux * V + G.nx * I,
          _,
          C.y1 + G.uy * V + G.ny * I,
        ],
        mt = [],
        rt = nt;
      for (let V of ot)
        (mt.push([rt, V.a, 0, r]),
          V.lo > 0.02 && mt.push([V.a, V.b, 0, V.lo]),
          V.hi < r - 0.02 && mt.push([V.a, V.b, V.hi, r]),
          (rt = V.b));
      mt.push([rt, Q, 0, r]);
      for (let [V, I, _, L] of mt)
        if (I - V > 0.005) {
          let R = st((V + I) / 2, 0, 0);
          H(R[0], R[2], G.ux, G.uy, (I - V) / 2, q, _, L);
          let P = [st(V, q, L), st(I, q, L), st(I, -q, L), st(V, -q, L)];
          if (r > 3 && _ < 2.65 && L > 2.66) {
            let U = (J) => [J[0], 2.655, J[2]];
            f("poche2").quad(...P.map(U), [0, 1, 0], ...Array(8).fill([0, 0]));
          }
          L > r - 0.01 &&
            f("poche").quad(
              ...P,
              [0, 1, 0],
              [0, 0],
              [0, 0],
              [0, 0],
              [0, 0],
              [0, 0],
              [0, 0],
              [0, 0],
              [0, 0],
            );
        }
      for (let V of [1, -1]) {
        let I = [G.nx * V, 0, G.ny * V],
          _ = i.grid(
            st(nt, q * V, 0),
            [G.ux * (Q - nt), 0, G.uy * (Q - nt)],
            [0, r, 0],
            I,
            x,
          ),
          L = (P, U) => _((P - nt) / (Q - nt), U / r),
          R = (P) => {
            let U = st(P, V * (q + a.c * 1.6), 0),
              J = c(U[0], U[2]);
            return J === -1
              ? "wallExt"
              : J === -2
                ? null
                : g(J) === "bath"
                  ? "wallTile" +
                    (A.get(a.zones[J].reg)?.wet
                      ? "@" + A.get(a.zones[J].reg).wet
                      : "")
                  : g(J) === "balcony"
                    ? "wallExt"
                    : "wall" +
                      (A.get(a.zones[J].reg)?.wall
                        ? "@" + A.get(a.zones[J].reg).wall
                        : "");
          };
        for (let [P, U, J, $] of mt) {
          if (U - P < 0.005) continue;
          let it = [],
            at = Math.max(1, Math.ceil((U - P) / 0.05));
          for (let pt = 0; pt < at; pt++) {
            let xt = P + ((U - P) * pt) / at,
              vt = P + ((U - P) * (pt + 1)) / at,
              kt = R((xt + vt) / 2),
              Rt = it[it.length - 1];
            Rt && (Rt.t === kt || !kt)
              ? (Rt.b = vt)
              : Rt && !Rt.t
                ? ((Rt.t = kt), (Rt.b = vt))
                : it.push({ a: xt, b: vt, t: kt });
          }
          for (let pt of it) {
            let xt = st(pt.a, V * q, J),
              vt = st(pt.b, V * q, J),
              kt = (zt) => [zt[0], $, zt[2]],
              Rt = [xt, vt, kt(vt), kt(xt)],
              Ft = [
                [pt.a, J],
                [pt.b, J],
                [pt.b, $],
                [pt.a, $],
              ],
              Ut = [L(pt.a, J), L(pt.b, J), L(pt.b, $), L(pt.a, $)],
              Et = pt.t || "wall";
            if (
              (V > 0
                ? f(Et).quad(...Rt, I, ...Ft, ...Ut)
                : f(Et).quad(
                    Rt[1],
                    Rt[0],
                    Rt[3],
                    Rt[2],
                    I,
                    Ft[1],
                    Ft[0],
                    Ft[3],
                    Ft[2],
                    Ut[1],
                    Ut[0],
                    Ut[3],
                    Ut[2],
                  ),
              J === 0 && (Et === "wall" || Et.startsWith("wall@")))
            ) {
              let zt = V * (q + 0.012),
                Xt = [
                  st(pt.a, zt, 0),
                  st(pt.b, zt, 0),
                  st(pt.b, zt, 0.075),
                  st(pt.a, zt, 0.075),
                ],
                Zt = [
                  st(pt.a, zt, 0.075),
                  st(pt.b, zt, 0.075),
                  st(pt.b, V * q, 0.075),
                  st(pt.a, V * q, 0.075),
                ],
                ce = L(pt.a, 0.12),
                re = L(pt.b, 0.12),
                fe = (Nt, xe) =>
                  V > 0
                    ? f("skirt").quad(...Nt, xe, ...Ft, ce, re, re, ce)
                    : f("skirt").quad(
                        Nt[1],
                        Nt[0],
                        Nt[3],
                        Nt[2],
                        xe,
                        Ft[1],
                        Ft[0],
                        Ft[3],
                        Ft[2],
                        re,
                        ce,
                        ce,
                        re,
                      );
              (fe(Xt, I), fe(Zt, I));
            }
          }
        }
      }
      let lt = (V, I, _, L, R) => {
        let P = st(V, -q * I, _),
          U = st(V, q * I, _),
          J = [G.ux * I, 0, G.uy * I],
          $ = [U, P, [P[0], L, P[2]], [U[0], L, U[2]]],
          it = i.grid(
            $[0],
            [$[1][0] - $[0][0], 0, $[1][2] - $[0][2]],
            [0, L - _, 0],
            J,
            0.75,
          );
        f(R).quad(
          ...$,
          J,
          [0, _],
          [C.t, _],
          [C.t, L],
          [0, L],
          it(0, 0),
          it(1, 0),
          it(1, 1),
          it(0, 1),
        );
      };
      (lt(nt, -1, 0, r, "wall"), lt(Q, 1, 0, r, "wall"));
      for (let V of ot) {
        (lt(V.a, 1, V.lo, V.hi, "wall"), lt(V.b, -1, V.lo, V.hi, "wall"));
        let I = V.b - V.a,
          _ = st((V.a + V.b) / 2, 0, 0),
          L = (P, U, J) => {
            let $ = U
                ? [st(V.a, q, P), st(V.b, q, P), st(V.b, -q, P), st(V.a, -q, P)]
                : [
                    st(V.a, -q, P),
                    st(V.b, -q, P),
                    st(V.b, q, P),
                    st(V.a, q, P),
                  ],
              it = i.grid(
                $[0],
                $[1].map((at, pt) => at - $[0][pt]),
                $[3].map((at, pt) => at - $[0][pt]),
                [0, U ? 1 : -1, 0],
                0.7,
              );
            f(J).quad(
              ...$,
              [0, U ? 1 : -1, 0],
              [0, 0],
              [I, 0],
              [I, C.t],
              [0, C.t],
              it(0, 0),
              it(1, 0),
              it(1, 1),
              it(0, 1),
            );
          };
        (V.hi < r - 0.02 && L(V.hi, !1, "wall"),
          V.lo > 0.02 && L(V.lo, !0, "stone"));
        let R = (P, U, J, $, it, at = "frame", pt = 0) => {
          let xt = st((P + U) / 2, pt, 0);
          S(at, xt[0], xt[2], G.ux, G.uy, U - P, it, J, $, { step: 0.6 });
        };
        if (V.o.type === "window" || V.o.type === "slide") {
          (R(V.a, V.a + 0.05, V.lo, V.hi, 0.07),
            R(V.b - 0.05, V.b, V.lo, V.hi, 0.07),
            R(V.a + 0.05, V.b - 0.05, V.hi - 0.05, V.hi, 0.07),
            R(
              V.a + 0.05,
              V.b - 0.05,
              V.lo,
              V.lo + (V.o.type === "slide" ? 0.025 : 0.05),
              0.07,
            ));
          let U = Math.max(
            1,
            Math.round(I / (V.o.type === "slide" ? 1.3 : 1.05)),
          );
          for (let $ = 1; $ < U; $++) {
            let it = V.a + (I * $) / U;
            R(it - 0.028, it + 0.028, V.lo, V.hi, 0.055);
          }
          let J = new is(
            new Mn(I - 0.06, V.hi - V.lo - 0.06),
            this.mat("glass"),
          );
          (J.position.set(_[0], (V.lo + V.hi) / 2, _[2]),
            (J.rotation.y = -Math.atan2(G.uy, G.ux)),
            (J.userData.k = "glass"),
            y.push(J));
        }
        if (V.o.type === "gdoor") {
          (R(V.a, V.a + 0.05, 0, V.hi, 0.08),
            R(V.b - 0.05, V.b, 0, V.hi, 0.08),
            R(V.a + 0.05, V.b - 0.05, V.hi - 0.05, V.hi, 0.08));
          let U = V.o.flip ? V.b - 0.05 : V.a + 0.05,
            J = V.o.side ? 1 : -1,
            $ = I - 2 * 0.05,
            it = st(U, 0, 0),
            at = G.nx * J,
            pt = G.ny * J,
            xt = [it[0] + (at * $) / 2, it[2] + (pt * $) / 2];
          for (let [kt, Rt, Ft, Ut] of [
            [0, 0.05, 0.01, V.hi - 0.05],
            [$ - 0.05, $, 0.01, V.hi - 0.05],
            [0.05, $ - 0.05, 0.01, 0.1],
            [0.05, $ - 0.05, V.hi - 0.05 - 0.05, V.hi - 0.05],
          ]) {
            let Et = (kt + Rt) / 2;
            S(
              "frame",
              it[0] + at * Et,
              it[2] + pt * Et,
              at,
              pt,
              Rt - kt,
              0.045,
              Ft,
              Ut,
              { step: 0.6 },
            );
          }
          S(
            "handle",
            it[0] + at * ($ - 0.13),
            it[2] + pt * ($ - 0.13),
            at,
            pt,
            0.03,
            0.14,
            0.8,
            1.7,
            { step: 0.6 },
          );
          let vt = new is(new Mn($ - 0.1, V.hi - 0.15), this.mat("glass"));
          (vt.position.set(xt[0], V.hi / 2, xt[1]),
            (vt.rotation.y = -Math.atan2(pt, at)),
            (vt.userData.k = "glass"),
            y.push(vt));
        }
        if (V.o.type === "door") {
          let U = C.t + 0.03;
          (R(V.a, V.a + 0.04, 0, V.hi, U, "door"),
            R(V.b - 0.04, V.b, 0, V.hi, U, "door"),
            R(V.a + 0.04, V.b - 0.04, V.hi - 0.04, V.hi, U, "door"));
          let J = V.o.flip ? V.b - 0.04 : V.a + 0.04,
            $ = V.o.side ? 1 : -1,
            it = I - 2 * 0.04 - 0.01,
            at = V.o.flip ? -1 : 1,
            pt = st(J, $ * (q + 0.01), 0),
            xt = (86 * Math.PI) / 180,
            vt = G.ux * at * Math.cos(xt) + G.nx * $ * Math.sin(xt),
            kt = G.uy * at * Math.cos(xt) + G.ny * $ * Math.sin(xt),
            Rt = [pt[0] + (vt * it) / 2, pt[2] + (kt * it) / 2];
          S(
            "door",
            Rt[0],
            Rt[1],
            vt,
            kt,
            it,
            0.042,
            0.008,
            V.hi - 0.04 - 0.005,
            { step: 0.4 },
          );
          for (let Ft of [1, -1])
            S(
              "handle",
              pt[0] + vt * (it - 0.1) - kt * Ft * 0.05,
              pt[2] + kt * (it - 0.1) + vt * Ft * 0.05,
              vt,
              kt,
              0.12,
              0.016,
              1.02,
              1.04,
              { step: 1 },
            );
        }
      }
    }
    for (let C of t.boxes || []) {
      let G = C.x + C.w / 2,
        et = C.y + C.d / 2,
        nt = C.lo < 0.1,
        Q = Math.min(C.hi, r);
      (S(nt ? "wall" : "beam", G, et, 1, 0, C.w, C.d, C.lo, Q, {
        alb: 0.75,
        step: 0.16,
      }),
        H(G, et, 1, 0, C.w / 2, C.d / 2, C.lo, Q),
        nt &&
          r > 3 &&
          f("poche2").quad(
            [C.x, 2.655, C.y + C.d],
            [C.x + C.w, 2.655, C.y + C.d],
            [C.x + C.w, 2.655, C.y],
            [C.x, 2.655, C.y],
            [0, 1, 0],
            ...Array(8).fill([0, 0]),
          ),
        nt &&
          f("poche").quad(
            [C.x, Q + 0.002, C.y + C.d],
            [C.x + C.w, Q + 0.002, C.y + C.d],
            [C.x + C.w, Q + 0.002, C.y],
            [C.x, Q + 0.002, C.y],
            [0, 1, 0],
            ...Array(8).fill([0, 0]),
          ));
    }
    let j = (C, G) => {
        let et = new Uint8Array(a.N);
        for (let nt = 0; nt < a.ny; nt++)
          for (let Q = 0; Q < a.nx; Q++) {
            let ot = nt * a.nx + Q;
            if (et[ot] || !C(ot)) continue;
            let q = Q;
            for (; q + 1 < a.nx && !et[ot + q + 1 - Q] && C(ot + q + 1 - Q);)
              q++;
            let st = nt;
            for (; st + 1 < a.ny; st++) {
              let mt = !0;
              for (let rt = Q; rt <= q; rt++) {
                let lt = (st + 1) * a.nx + rt;
                if (et[lt] || !C(lt)) {
                  mt = !1;
                  break;
                }
              }
              if (!mt) break;
            }
            for (let mt = nt; mt <= st; mt++)
              for (let rt = Q; rt <= q; rt++) et[mt * a.nx + rt] = 1;
            G(
              a.x0 + Q * a.c,
              a.y0 + nt * a.c,
              a.x0 + (q + 1) * a.c,
              a.y0 + (st + 1) * a.c,
            );
          }
      },
      E = (C, G, et, nt, Q) => {
        let ot = 1e9,
          q = 1e9,
          st = -1e9,
          mt = -1e9,
          rt = [];
        if (
          (j(C, (..._) => {
            (rt.push(_),
              (ot = Math.min(ot, _[0])),
              (q = Math.min(q, _[1])),
              (st = Math.max(st, _[2])),
              (mt = Math.max(mt, _[3])));
          }),
          !rt.length)
        )
          return;
        let lt = [0, nt ? 1 : -1, 0],
          V = i.grid([ot, et, q], [st - ot, 0, 0], [0, 0, mt - q], lt, Q),
          I = (_, L) => V((_ - ot) / (st - ot), (L - q) / (mt - q));
        for (let [_, L, R, P] of rt) {
          let U = nt
            ? [
                [_, P],
                [R, P],
                [R, L],
                [_, L],
              ]
            : [
                [_, L],
                [R, L],
                [R, P],
                [_, P],
              ];
          f(G).quad(
            ...U.map((J) => [J[0], et, J[1]]),
            lt,
            ...U,
            ...U.map((J) => I(...J)),
          );
        }
      };
    for (let C of a.rooms) {
      let G = a.zones[C.z0].type;
      E(
        (et) => a.grown[et] === C.reg && p[et] | k.has(C.reg),
        G === "bath"
          ? "floorTile" + (A.get(C.reg)?.wet ? "@" + A.get(C.reg).wet : "")
          : G === "balcony"
            ? "deck"
            : "floor" + (A.get(C.reg)?.floor ? "@" + A.get(C.reg).floor : ""),
        0,
        !0,
        A.get(C.reg)?.floor
          ? v((ls[A.get(C.reg).floor] || { c: "#aaa29a" }).c)
          : N,
      );
    }
    E((C) => p[C], "ceil", r, !1, 0.85);
    {
      let C = new no(),
        G = 0.06;
      (j(
        (et) => p[et],
        (et, nt, Q, ot) => {
          ((et -= G),
            (nt -= G),
            (Q += G),
            (ot += G),
            C.quad(
              [et, r + 0.02, nt],
              [Q, r + 0.02, nt],
              [Q, r + 0.02, ot],
              [et, r + 0.02, ot],
              [0, 1, 0],
              ...Array(8).fill([0, 0]),
            ));
        },
      ),
        (this.roof = C.mesh(
          new As({ colorWrite: !1, depthWrite: !1, side: ms, shadowSide: ms }),
        )),
        (this.roof.castShadow = !0),
        (this.roof.userData.k = "glassroof"),
        this.root.add(this.roof));
    }
    let z = [];
    for (let [C, G] of a.zones.entries()) {
      if (G.type === "balcony" || G.area < 1) continue;
      let et = Ht(Math.round(G.area / 5.5), 1, 8),
        nt = [],
        Q = a.dist0;
      for (let ot = 0; ot < et; ot++) {
        let q = -1,
          st = -1;
        for (let rt = 0; rt < a.N; rt += 2) {
          if (a.zone[rt] !== C) continue;
          let lt = a.pos(rt),
            V = Math.min(Q[rt], 1.1);
          for (let I of nt)
            V = Math.min(V, Math.hypot(I[0] - lt[0], I[1] - lt[1]) * 0.5);
          V > st + 1e-6 && ((st = V), (q = rt));
        }
        if (q < 0 || st < 0.3) break;
        let mt = a.pos(q);
        (nt.push(mt), z.push([mt[0], r - 0.03, mt[1]]));
      }
    }
    ((this.F = this.furn
      ? t.items
        ? to(t)
        : ki(t, a)
      : { items: [], busy: a.solid }),
      this.furn &&
        (t.deco ?? !t.items) &&
        t.env !== "street" &&
        (this.F = {
          ...this.F,
          items: [...this.F.items, ...Ri(t, a, this.F.items)],
        }));
    let B = Uint8Array.from(a.block);
    for (let C of this.F.items) {
      let { x: G, z: et, ux: nt, uz: Q, P: ot } = C;
      for (let q of ot.p) {
        if (q[0] === "p") {
          this.poly(
            f(q[4]),
            i,
            q,
            (U, J) => [G + nt * U - Q * J, et + Q * U + nt * J],
            H,
            ot.flat,
          );
          continue;
        }
        let [st, mt, rt, lt, V, I, _, L] = q,
          R = G + nt * mt - Q * lt,
          P = et + Q * mt + nt * lt;
        if (st === "b")
          (S(L, R, P, nt, Q, V, _, rt, rt + I, { step: 0.3 }),
            L !== "glass" &&
              Math.min(V, _) > 0.04 &&
              H(R, P, nt, Q, V / 2, _ / 2, rt, rt + I));
        else if (st === "pic") {
          let U = [
              [-1, 0],
              [1, 0],
              [1, 1],
              [-1, 1],
            ].map(([it, at]) => [
              R + (nt * it * V) / 2,
              rt + at * I,
              P + (Q * it * V) / 2,
            ]),
            J = [-Q, 0, nt],
            $ = i.grid(
              U[0],
              U[1].map((it, at) => it - U[0][at]),
              [0, I, 0],
              J,
              0.5,
              0.3,
            );
          f(L).quad(
            ...U,
            J,
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1],
            $(0, 0),
            $(1, 0),
            $(1, 1),
            $(0, 1),
          );
        } else if (st === "l")
          this.blade(
            f(L),
            i,
            R,
            rt,
            P,
            V,
            I,
            _ + (C.k === "greenwall" ? Math.atan2(Q, nt) : 0),
            q[8] || 0.28,
          );
        else {
          let U = q[8] || {},
            J = Wo(st, V, I, _, U),
            $ = J.attributes.position,
            it = J.attributes.normal,
            at = f(L),
            pt = (kt, Rt, Ft) => [
              R + nt * kt - Q * Ft,
              rt + I / 2 + Rt,
              P + Q * kt + nt * Ft,
            ],
            xt = {},
            vt = (kt) =>
              xt[kt] ||
              (xt[kt] = (() => {
                let Rt = kt % 2 ? -1 : 1,
                  Ft = kt >> 1,
                  Ut = V / 2,
                  Et = I / 2,
                  zt = _ / 2,
                  Xt =
                    Ft === 0
                      ? pt(Rt * Ut, -Et, -zt)
                      : Ft === 1
                        ? pt(-Ut, Rt * Et, -zt)
                        : pt(-Ut, -Et, Rt * zt),
                  Zt = Ft === 0 ? [-Q * _, 0, nt * _] : [nt * V, 0, Q * V],
                  ce = Ft === 1 ? [-Q * _, 0, nt * _] : [0, I, 0],
                  re =
                    Ft === 0
                      ? [nt * Rt, 0, Q * Rt]
                      : Ft === 1
                        ? [0, Rt, 0]
                        : [-Q * Rt, 0, nt * Rt];
                return i.grid(Xt, Zt, ce, re, 0.5, 0.25);
              })());
          if (st === "v" || st === "c" || st === "g") {
            let kt = [],
              Rt = [];
            for (let Et = 0; Et < 8; Et++) {
              let zt = (-Et * Math.PI) / 4,
                Xt = Math.cos(zt),
                Zt = Math.sin(zt);
              (Rt.push([
                R + (nt * Xt * V - Q * Zt * _) * 0.47,
                P + (Q * Xt * V + nt * Zt * _) * 0.47,
              ]),
                kt.push([
                  nt * Math.cos(zt - Math.PI / 8) -
                    Q * Math.sin(zt - Math.PI / 8),
                  Q * Math.cos(zt - Math.PI / 8) +
                    nt * Math.sin(zt - Math.PI / 8),
                ]));
            }
            let Ft = i.strip(
                Rt,
                kt,
                rt,
                I,
                0.5,
                Math.max(0.06, (V + _) * 0.45),
              ),
              Ut = (I > 0.03 || V < 0.3, null);
            for (let Et = 0; Et < $.count; Et += 3) {
              let zt = [0, 1, 2].map((Nt) => [
                  $.getX(Et + Nt),
                  $.getY(Et + Nt),
                  $.getZ(Et + Nt),
                  it.getX(Et + Nt),
                  it.getY(Et + Nt),
                  it.getZ(Et + Nt),
                ]),
                Xt = Math.abs(zt[0][4] + zt[1][4] + zt[2][4]) > 2.3,
                Zt = zt[0][4] + zt[1][4] + zt[2][4] > 0,
                ce = (zt[0][0] + zt[1][0] + zt[2][0]) / V,
                re = (zt[0][2] + zt[1][2] + zt[2][2]) / _,
                fe = -Math.atan2(re, ce);
              for (let Nt of zt) {
                if (
                  (at.p.push(...pt(Nt[0], Nt[1], Nt[2])),
                  at.n.push(
                    nt * Nt[3] - Q * Nt[5],
                    Nt[4],
                    Q * Nt[3] + nt * Nt[5],
                  ),
                  at.u.push(
                    ...(Xt
                      ? [Nt[0], Nt[2]]
                      : I > V * 2
                        ? [Nt[1], Math.atan2(Nt[2], Nt[0]) * V * 0.5]
                        : [Math.atan2(Nt[2], Nt[0]) * V * 0.5, Nt[1]]),
                  ),
                  Xt && V > 0.1)
                ) {
                  at.l.push(
                    ...vt(Zt ? 2 : 3)(Nt[0] / V + 0.5, Nt[2] / _ + 0.5),
                  );
                  continue;
                }
                let xe = -Math.atan2(Nt[2] / _, Nt[0] / V);
                for (; xe - fe > Math.PI;) xe -= 2 * Math.PI;
                for (; xe - fe < -Math.PI;) xe += 2 * Math.PI;
                let ns = (fe < 0 ? fe + 2 * Math.PI : fe) + (xe - fe);
                ns = Ht(ns, 0, 2 * Math.PI - 1e-4) / (Math.PI / 4);
                let ut = Math.min(7, Math.floor(ns));
                at.l.push(...Ft(ut, ns - ut, Ht(Nt[1] / I + 0.5, 0, 1)));
              }
            }
          } else
            for (let kt = 0; kt < $.count; kt += 3) {
              let Rt = [0, 1, 2].map((Xt) => [
                  it.getX(kt + Xt),
                  it.getY(kt + Xt),
                  it.getZ(kt + Xt),
                ]),
                Ft = [0, 1, 2].map((Xt) => Rt[0][Xt] + Rt[1][Xt] + Rt[2][Xt]),
                Ut = Ft.map(Math.abs),
                Et =
                  Ut[1] >= Ut[0] && Ut[1] >= Ut[2] ? 1 : Ut[0] >= Ut[2] ? 0 : 2,
                zt = vt(Et * 2 + (Ft[Et] < 0 ? 1 : 0));
              for (let Xt = 0; Xt < 3; Xt++) {
                let Zt = $.getX(kt + Xt),
                  ce = $.getY(kt + Xt),
                  re = $.getZ(kt + Xt),
                  fe = Rt[Xt];
                (at.p.push(...pt(Zt, ce, re)),
                  at.n.push(
                    nt * fe[0] - Q * fe[2],
                    fe[1],
                    Q * fe[0] + nt * fe[2],
                  ),
                  at.u.push(
                    ...(I > V && I > _ * 1.2 && Et !== 1
                      ? Et === 0
                        ? [ce, re]
                        : [ce, Zt]
                      : Et === 0
                        ? [re, ce]
                        : Et === 1
                          ? _ > V * 1.3
                            ? [re, Zt]
                            : [Zt, re]
                          : [Zt, ce]),
                  ),
                  at.l.push(
                    ...(Et === 0
                      ? zt(re / _ + 0.5, ce / I + 0.5)
                      : Et === 1
                        ? zt(Zt / V + 0.5, re / _ + 0.5)
                        : zt(Zt / V + 0.5, ce / I + 0.5)),
                  ));
              }
            }
          Math.min(V, _) > 0.07 &&
            I > 0.02 &&
            H(
              R,
              P,
              nt,
              Q,
              V * (st === "c" ? 0.42 : st === "v" ? 0.33 : U.t ? 0.44 : 0.48),
              _ * (st === "c" ? 0.42 : st === "v" ? 0.33 : U.t ? 0.6 : 0.48),
              rt + 0.01,
              rt + I - 0.01,
            );
        }
      }
      if (ot.pend) {
        z.push([G, 1.72, et]);
        for (let q of [-0.45, 0.45]) {
          let st = G + nt * q,
            mt = et + Q * q;
          S("metal", st, mt, 1, 0, 0.006, 0.006, 1.95, r, { step: 2 });
          let rt = Wo("v", 0.36, 0.2, 0.36, {
              f: [
                [1, 0],
                [0.97, 0.22],
                [0.8, 0.58],
                [0.45, 0.88],
                [0.12, 1],
                [0, 1],
              ],
            }),
            lt = rt.attributes.position,
            V = rt.attributes.normal,
            I = f("metal"),
            _ = i.grid(
              [st - 0.18, 1.86, mt],
              [0.36, 0, 0],
              [0, 0.1, 0],
              [0, 0, 1],
              0.4,
              0.2,
            );
          for (let L = 0; L < lt.count; L++)
            (I.p.push(st + lt.getX(L), 1.86 + lt.getY(L), mt + lt.getZ(L)),
              I.n.push(V.getX(L), V.getY(L), V.getZ(L)),
              I.u.push(0, 0),
              I.l.push(..._(lt.getX(L) / 0.36 + 0.5, 0.5)));
        }
      }
      if (!ot.flat)
        for (let q of ot.p) {
          let st = q[0] === "p",
            mt = q[2],
            rt = st ? q[3] : q[5];
          if (mt > 1.7 || mt + rt < 0.12 || q[0] === "l") continue;
          let lt = st
              ? q[1]
              : [
                  [-1, -1],
                  [1, -1],
                  [1, 1],
                  [-1, 1],
                ].map((P) => [
                  q[1] + (P[0] * q[4]) / 2,
                  q[3] + (P[1] * q[6]) / 2,
                ]),
            V = lt.map(([P, U]) => [G + nt * P - Q * U, et + Q * P + nt * U]),
            I = Math.min(...V.map((P) => P[0])),
            _ = Math.max(...V.map((P) => P[0])),
            L = Math.min(...V.map((P) => P[1])),
            R = Math.max(...V.map((P) => P[1]));
          for (let P = L + a.c / 2; P < R; P += a.c)
            for (let U = I + a.c / 2; U < _; U += a.c)
              if (Oi(V, U, P)) {
                let J = a.at(U, P);
                J >= 0 && (B[J] = 1);
              }
        }
      if (!ot.flat && !t.items) {
        let q = Math.ceil(ot.w / a.c),
          st = Math.ceil(ot.d / a.c);
        for (let mt = 0; mt <= st; mt++)
          for (let rt = 0; rt <= q; rt++) {
            let lt = (rt / q - 0.5) * ot.w,
              V = (mt / st - 0.5) * ot.d,
              I = a.at(G + nt * lt - Q * V, et + Q * lt + nt * V);
            I >= 0 && (B[I] = 1);
          }
      }
    }
    for (let C = 0; C < a.N; C++) a.reg[C] === 1 && (B[C] = 1);
    ((this.clear = En(a, (C) => B[C])),
      (this.lampPos = z),
      (this.fx = this.fin()));
    for (let [C, G] of Object.entries(h)) {
      let et = G.mesh(this.mat(C));
      if (
        ((et.userData.k = C),
        (et.castShadow = C !== "glass" && C !== "poche" && C !== "poche2"),
        (et.receiveShadow = !0),
        this.root.add(et),
        C === "ceil")
      ) {
        this.ceil = et;
        let nt = new is(et.geometry, rl);
        ((nt.position.y = 0.16), (nt.castShadow = !0), et.add(nt));
      }
      (C === "beam" && (this.beam = et), C === "poche2" && (this.cutM = et));
    }
    for (let C of y) this.root.add(C);
    let F = new No(
        new vn(0.045, 0.045, 0.012, 20),
        this.mat("bulb"),
        z.length || 1,
      ),
      Y = new Qs();
    (z.forEach((C, G) =>
      F.setMatrixAt(
        G,
        Y.makeTranslation(C[0], C[1] > r - 0.1 ? r - 0.006 : 1.775, C[2]),
      ),
    ),
      (F.count = z.length),
      (F.userData.k = "bulb"),
      (this.spots = F),
      this.root.add(F));
    let Z = Math.max(1, i.y + i.row),
      T = o && o.n === i.pos.length && o.H === Z;
    if (!T) {
      (Dt.uGS.value.set(i.W, Z),
        (Dt.uReady.value = 0),
        (this.lm = new Float32Array(i.W * Z * 4)),
        Dt.uGI.value?.dispose());
      let C = (Dt.uGI.value = new xn(
        new Uint16Array(i.W * Z * 4),
        i.W,
        Z,
        Lo,
        Vs,
      ));
      ((C.minFilter = C.magFilter = as),
        (C.needsUpdate = !0),
        Dt.uGI2.value?.dispose());
      let G = (Dt.uGI2.value = new xn(
        new Uint16Array(i.W * Z * 4),
        i.W,
        Z,
        Lo,
        Vs,
      ));
      ((G.minFilter = G.magFilter = as), (G.needsUpdate = !0));
    }
    ((this.cx = a.x0 + (a.nx * a.c) / 2),
      (this.cz = a.y0 + (a.ny * a.c) / 2),
      (this.rad = (Math.hypot(a.nx, a.ny) * a.c) / 2),
      (this.orb.x = this.cx),
      (this.orb.z = this.cz));
    {
      let C = new Qs(),
        G = new Ua(),
        et = (a.nx * a.c) / 2,
        nt = (a.ny * a.c) / 2,
        Q = 0,
        ot = (st) => {
          let mt = Math.sin(st * 91.7) * 4375.5;
          return mt - Math.floor(mt);
        };
      for (let st = 0; st < 32; st++) {
        let mt = (st / 32) * 6.283 + ot(st) * 0.15,
          rt = 5 + ot(st + 50) * 16,
          lt = this.cx + Math.cos(mt) * (et * 1.3 + rt),
          V = this.cz + Math.sin(mt) * (nt * 1.3 + rt),
          I = 1.3 + ot(st + 90) * 2.6;
        for (let _ = 0; _ < 5; _++) {
          let L = I * (0.36 + 0.22 * ot(st * 5 + _));
          (C.compose(
            new He(
              lt + (ot(st * 7 + _) - 0.5) * I * 0.8,
              I * (0.35 + 0.16 * _),
              V + (ot(st * 9 + _) - 0.5) * I * 0.8,
            ),
            G,
            new He(L, L * 0.85, L),
          ),
            this.tree.setMatrixAt(Q++, C));
        }
      }
      this.tree.instanceMatrix.needsUpdate = !0;
      let q = t.env === "street";
      ((this.tree.visible = !1), (this.street.visible = q));
      {
        let st = ((t.face || 0) * Math.PI) / 180,
          mt =
            (Math.abs(Math.cos(st)) * a.nx * a.c) / 2 +
            (Math.abs(Math.sin(st)) * a.ny * a.c) / 2 +
            11;
        (this.street.position.set(
          this.cx + Math.cos(st) * mt,
          7.35,
          this.cz + Math.sin(st) * mt,
        ),
          (this.street.rotation.y = -st - Math.PI / 2));
      }
      ((this.ground.position.x = this.cx), (this.ground.position.z = this.cz));
    }
    (s ||
      ((this.orb.d = this.rad * 2.35),
      (this.orbNew = !0),
      this.spawn(),
      this.mode === "orbit" && this.home()),
      (this.bakeInit = {
        box: new Float32Array(d),
        nb: d.length / 9,
        x0: a.x0,
        z0: a.y0,
        x1: a.x0 + a.nx * a.c,
        z1: a.y0 + a.ny * a.c,
        h: r,
        n: i.pos.length / 3,
        pos: new Float32Array(i.pos),
        nor: new Float32Array(i.nor),
        alb: new Float32Array(i.alb),
        fine: !this.mobile,
        lamps: z,
        cover: p,
        nx: a.nx,
        nz: a.ny,
        c: a.c,
        grids: i.g.map((C) => C.slice(0, 3)),
      }),
      this.applySun(!1),
      T
        ? ((this.envs = {}),
          (this.envZone = null),
          this.wk && (this.stale = !0))
        : this.bake(!0),
      this.setMode(this.mode),
      this.onbuilt && this.onbuilt());
  }
  poly(t, s, n, o, a, r) {
    let i = n[1].map((E) => o(E[0], E[1])),
      h = 0,
      f = n[2],
      d = n[3],
      M = Math.min(n[5] || 0, d * 0.45),
      y = i.length;
    for (let E = 0; E < y; E++) {
      let z = (E + 1) % y;
      h += i[E][0] * i[z][1] - i[z][0] * i[E][1];
    }
    h < 0 && i.reverse();
    let c = i.map((E, z) => {
        let B = i[(z + 1) % y],
          F = Math.hypot(B[0] - E[0], B[1] - E[1]) || 1;
        return [(B[1] - E[1]) / F, -(B[0] - E[0]) / F, F];
      }),
      g = i.map((E, z) => {
        let B = c[(z + y - 1) % y],
          F = c[z];
        if (B[0] * F[0] + B[1] * F[1] < 0.5) return null;
        let Z = B[0] + F[0],
          T = B[1] + F[1],
          C = Math.hypot(Z, T);
        return [Z / C, T / C];
      }),
      p = i.map((E, z) => {
        let B = c[(z + y - 1) % y],
          F = c[z],
          Y = B[0] + F[0],
          Z = B[1] + F[1],
          T = Math.hypot(Y, Z) || 1,
          C = M / Math.max(0.4, T / 2);
        return [E[0] - (Y / T) * C, E[1] - (Z / T) * C];
      }),
      k = f + d - M,
      A = f + d,
      v = 0,
      u = s.strip(i, c, f, d, 0.5);
    for (let E = 0; E < y; E++) {
      let z = (E + 1) % y,
        B = c[E],
        F = i[E],
        Y = i[z],
        Z = g[E] || B,
        T = g[z] || B,
        C = (nt, Q) => u(E, nt, Q),
        G = (nt, Q, ot, q) => {
          for (let st of [0, 2, 1, 0, 3, 2])
            (t.p.push(...nt[st]),
              t.n.push(...Q[st]),
              t.u.push(...ot[st]),
              t.l.push(...q[st]));
        },
        et = 0.7071;
      if (
        (G(
          [
            [F[0], f, F[1]],
            [Y[0], f, Y[1]],
            [Y[0], k, Y[1]],
            [F[0], k, F[1]],
          ],
          [
            [Z[0], 0, Z[1]],
            [T[0], 0, T[1]],
            [T[0], 0, T[1]],
            [Z[0], 0, Z[1]],
          ],
          [
            [v, f],
            [v + B[2], f],
            [v + B[2], k],
            [v, k],
          ],
          [C(0, 0), C(1, 0), C(1, 1), C(0, 1)],
        ),
        M)
      ) {
        let nt = M > 0.02 ? 4 : 2,
          Q = (q, st, mt) => {
            let rt = Math.sin((mt * Math.PI) / 2),
              lt = 1 - Math.cos((mt * Math.PI) / 2);
            return [
              q[0] + (st[0] - q[0]) * lt,
              k + M * rt,
              q[1] + (st[1] - q[1]) * lt,
            ];
          },
          ot = (q, st) => {
            let mt = Math.cos((st * Math.PI) / 2),
              rt = Math.sin((st * Math.PI) / 2);
            return [q[0] * mt, rt, q[1] * mt];
          };
        for (let q = 0; q < nt; q++) {
          let st = q / nt,
            mt = (q + 1) / nt;
          G(
            [Q(F, p[E], st), Q(Y, p[z], st), Q(Y, p[z], mt), Q(F, p[E], mt)],
            [ot(Z, st), ot(T, st), ot(T, mt), ot(Z, mt)],
            [
              [v, k + M * st],
              [v + B[2], k + M * st],
              [v + B[2], k + M * mt],
              [v, k + M * mt],
            ],
            [
              C(0, 0.8 + 0.2 * st),
              C(1, 0.8 + 0.2 * st),
              C(1, 0.8 + 0.2 * mt),
              C(0, 0.8 + 0.2 * mt),
            ],
          );
        }
      }
      v += B[2];
    }
    let m = Math.min(...i.map((E) => E[0])),
      x = Math.max(...i.map((E) => E[0])),
      N = Math.min(...i.map((E) => E[1])),
      H = Math.max(...i.map((E) => E[1])),
      S = s.grid([m, A, N], [x - m, 0, 0], [0, 0, H - N], [0, 1, 0], 0.5, 0.16),
      j = ti.triangulateShape(
        p.map((E) => new Rs(...E)),
        [],
      );
    for (let E of j) {
      let [z, B, F] = E.map((Z) => p[Z]),
        Y = (B[0] - z[0]) * (F[1] - z[1]) - (B[1] - z[1]) * (F[0] - z[0]) < 0;
      for (let Z of Y ? [z, B, F] : [z, F, B])
        (t.p.push(Z[0], A, Z[1]),
          t.n.push(0, 1, 0),
          t.u.push(Z[0], Z[1]),
          t.l.push(...S((Z[0] - m) / (x - m), (Z[1] - N) / (H - N))));
    }
    if (!r)
      for (let z = N + 0.14 / 2; z < H; z += 0.14) {
        let B = null;
        for (let F = m + 0.14 / 2; F < x + 0.14; F += 0.14) {
          let Y = F < x && Oi(i, F, z);
          (Y && B === null && (B = F),
            !Y &&
              B !== null &&
              (a(
                (B + F - 0.14) / 2,
                z,
                1,
                0,
                (F - B) / 2 - 0.02,
                0.14 / 2,
                f + 0.01,
                A - 0.02,
              ),
              (B = null)));
        }
      }
  }
  blade(t, s, n, o, a, r, i, h, f) {
    let M = Math.cos(h),
      y = Math.sin(h),
      c = [],
      g = s.grid(
        [n, o + 0.1, a],
        [M * f, 0, y * f],
        [0, Math.max(0.05, i), 0],
        [0, 1, 0],
        0.2,
        0.4,
      ),
      p = Math.atan2(i, f) + 0.5,
      k = 0,
      A = 0;
    for (let v = 0; v <= 5; v++) {
      let u = v / 5,
        m = p - u * 1.25,
        x =
          r *
          0.5 *
          Math.pow(Math.sin(Math.PI * Math.min(0.985, 0.06 + u * 0.94)), 0.75),
        N = x * 0.35;
      (c.push([
        [n + M * k - y * x, o + A + N, a + y * k + M * x],
        [n + M * k, o + A, a + y * k],
        [n + M * k + y * x, o + A + N, a + y * k - M * x],
        m,
      ]),
        (k += (Math.cos(m) * f) / 5),
        (A += (Math.sin(m) * f) / 5));
    }
    for (let v = 0; v < 5; v++) {
      let u = c[v],
        m = c[v + 1],
        x = (S) => {
          let j = Math.sin((u[3] + m[3]) / 2),
            E = Math.cos((u[3] + m[3]) / 2),
            z = [-M * j + y * 0.35 * S, E, -y * j - M * 0.35 * S],
            B = Math.hypot(...z);
          return z.map((F) => F / B);
        },
        N = v / 5,
        H = (v + 1) / 5;
      (t.quad(
        u[1],
        u[0],
        m[0],
        m[1],
        x(1),
        [0.5, N],
        [0, N],
        [0, H],
        [0.5, H],
        g(N, 0.3),
        g(N, 0.3),
        g(H, 0.7),
        g(H, 0.7),
      ),
        t.quad(
          u[2],
          u[1],
          m[1],
          m[2],
          x(-1),
          [1, N],
          [0.5, N],
          [0.5, H],
          [1, H],
          g(N, 0.3),
          g(N, 0.3),
          g(H, 0.7),
          g(H, 0.7),
        ));
    }
  }
  async bake(t) {
    if (!this.wk) {
      let s = Ei;
      ((this.wk = new Worker(
        URL.createObjectURL(new Blob([s], { type: "text/javascript" })),
      )),
        (this.wk.onmessage = (n) => {
          if (n.data.id !== this.bakeId) return;
          let o = n.data.out,
            a = Dt.uGI.value,
            r = a.image.data,
            i = Dt.uGI2.value,
            h = i.image.data,
            f = 5,
            d = this.A.W,
            M = Ga.toHalfFloat;
          for (let [y, c, g, p, k] of this.A.g)
            for (let A = 0; A < g; A++)
              for (let v = 0; v < c; v++) {
                let u = ((k + A) * d + p + v) * 4,
                  m = (y + A * c + v) * f;
                ((r[u] = M(o[m])),
                  (r[u + 1] = M(o[m + 1])),
                  (r[u + 2] = M(o[m + 2])),
                  (r[u + 3] = 15360),
                  (h[u] = M(o[m + 3])),
                  (h[u + 1] = M(o[m + 4])),
                  (h[u + 3] = 15360));
              }
          ((a.needsUpdate = !0), (i.needsUpdate = !0), (Dt.uReady.value = 1));
          {
            let y = this.A.pos,
              c = this.A.nor,
              g = this.Q.zones.map(() => [0, 0, 0, 0]);
            for (let p = 0; p < y.length / 3; p++) {
              if (c[p * 3 + 1] < -0.5 || y[p * 3 + 1] > 2.2) continue;
              let k = this.Q.at(y[p * 3], y[p * 3 + 2]),
                A = k < 0 ? -1 : this.Q.zone[k];
              if (A < 0) continue;
              let v = g[A];
              ((v[0] += o[p * f]),
                (v[1] += o[p * f + 1]),
                (v[2] += o[p * f + 2]),
                v[3]++);
            }
            ((this.zl = g.map((p) => [
              p[0] / (p[3] || 1),
              p[1] / (p[3] || 1),
              p[2] / (p[3] || 1),
            ])),
              this.expose(this.target()));
          }
          ((this.envs = {}),
            (this.envZone = null),
            (this.dirty = 2),
            this.onbake(!0));
        }));
    }
    (this.bakeId++,
      this.onbake(!1),
      this.wk.postMessage({
        id: this.bakeId,
        init: t || this.stale ? this.bakeInit : null,
        sun: this.sunV,
      }),
      (this.stale = !1));
  }
  applySun(t) {
    let { v: s, alt: n } = fl(this.hour, this.decl, this.plan?.north || 0);
    this.sunV = s;
    let o = Ht(Math.sin(n) * 3 + 0.25, 0, 1),
      a = Ht(1 - n / 0.55, 0, 1),
      r = n > 0 ? Ht(n / 0.08, 0, 1) : 0,
      i = new ge(1, 0.965 - 0.2 * a, 0.91 - 0.46 * a);
    (this.sun.color.copy(i),
      (this.sun.intensity = 6.5 * r * (1 - 0.45 * a)),
      (this.sun.castShadow = r > 0),
      Dt.uSunB.value.copy(i).multiplyScalar(this.sun.intensity * 1.25),
      Dt.uSky.value.setRGB(1, 0.98, 0.95).multiplyScalar(9 * o + 0.12),
      Dt.uLamp.value
        .setRGB(1, 0.95, 0.885)
        .multiplyScalar(
          this.lamps
            ? 3.1 * Math.pow(Math.max(1, (this.plan?.h || 2.7) / 2.75), 1.7)
            : 0,
        ),
      this.mats.shade &&
        (this.mats.shade.emissiveIntensity = this.lamps ? 1.6 : 0.05),
      this.mats.led &&
        this.mats.led.color.setRGB(
          ...(this.lamps ? [4, 3.4, 2.6] : [1, 0.97, 0.92]),
        ),
      this.mats.bulb &&
        this.mats.bulb.color.setRGB(
          ...(this.lamps ? [6, 5, 3.6] : [0.75, 0.75, 0.73]),
        ));
    let h = this.target(),
      f = this.sky.material.uniforms;
    if (
      (f.t.value.setRGB(0.2, 0.42, 0.85).lerp(new ge(0.012, 0.02, 0.06), 1 - o),
      f.b.value
        .setRGB(0.8, 0.88, 0.96)
        .lerp(new ge(1.1, 0.52, 0.22), a * o * 0.8)
        .lerp(new ge(0.05, 0.06, 0.12), 1 - o),
      (this.day = o),
      this.expose(h),
      this.rad)
    ) {
      let d = this.rad + 6,
        M = this.sun.shadow.camera;
      (this.sun.target.position.set(this.cx, 0, this.cz),
        this.sun.position.set(
          this.cx + s[0] * d,
          s[1] * d,
          this.cz + s[2] * d,
        ));
      let y = this.rad + 1;
      ((M.left = -y),
        (M.right = y),
        (M.top = y),
        (M.bottom = -y),
        (M.near = 0.5),
        (M.far = d * 2 + 4),
        M.updateProjectionMatrix());
    }
    ((this.r.shadowMap.needsUpdate = !0),
      (this.dirty = 2),
      t &&
        this.bakeInit &&
        (clearTimeout(this.bt),
        (this.bt = setTimeout(() => this.bake(!1), 160))),
      (this.envs = {}),
      (this.envZone = null));
  }
  expose(t) {
    ((this.expo = t), (this.r.toneMappingExposure = t));
    let s = (0.05 + 0.95 * this.day) / t,
      n = this.sky.material.uniforms,
      o = this.ground.material.uniforms,
      a = this.tree.material.uniforms;
    ((n.k.value = 2.3 / t),
      (n.w.value =
        this.plan?.env === "street" ? 1 : this.plan?.env === "high" ? 2 : 0),
      this.plan?.env === "street"
        ? (o.c.value.setRGB(0.3, 0.295, 0.285),
          this.street.material.color.setScalar(2.1 * s))
        : o.c.value.setRGB(0.34, 0.4, 0.22).multiplyScalar(1.15 * s),
      o.f.value.copy(n.b.value).multiplyScalar(1.15 / t),
      (o.q.value = this.mode === "orbit" ? 1 : 0),
      this.mode === "orbit" &&
        o.f.value.setRGB(0.86, 0.84, 0.8).multiplyScalar(0.9 / t),
      a.c.value.setRGB(0.24, 0.33, 0.15).multiplyScalar(1.5 * s),
      a.s.value.set(...this.sunV));
  }
  target() {
    if (this.mode === "orbit") return 0.5 + 0.35 * (1 - (this.day ?? 1));
    let t = this.zl?.[this.zoneHere()];
    if (!t) return 1;
    let s =
      t[0] * Dt.uSky.value.g +
      t[1] * Dt.uLamp.value.g +
      t[2] * Dt.uSunB.value.g;
    return Ht(2.75 / Math.pow(Math.max(s, 0.02), 0.86), 0.3, 9);
  }
  setStyle(t) {
    ((this.style = t),
      this.refin(),
      this.applySun(!1),
      this.root?.traverse((s) => {
        s.isMesh &&
          s.userData.k &&
          s.userData.k !== "glassroof" &&
          (s.material = this.mat(s.userData.k));
      }),
      (this.envs = {}),
      (this.envZone = null),
      (this.dirty = 2));
  }
  spawn() {
    if (this.plan.start) {
      ((this.pos = this.plan.start.slice(0, 2)),
        (this.yaw = (this.plan.start[2] * Math.PI) / 180),
        (this.pitch = -0.03));
      return;
    }
    let t = this.Q,
      s = t.zones.reduce(
        (r, i, h) => (i.area > (t.zones[r]?.area || 0) ? h : r),
        0,
      ),
      n = t.zones.some((r) => r.type === "living")
        ? t.zones.findIndex((r) => r.type === "living")
        : s,
      o = t.zones[n];
    if (o)
      try {
        let r = this.shots().find((i) => i.z === n && i.vis > 0);
        if (r) {
          ((this.pos = [...r.pos]), (this.yaw = r.yaw), (this.pitch = -0.04));
          return;
        }
      } catch {}
    if (!o) {
      this.pos = [this.cx, this.cz];
      return;
    }
    let a = -1;
    for (let r = 0; r < t.N; r += 11) {
      if (t.zone[r] !== n || this.clear[r] < 0.4) continue;
      let i = t.pos(r);
      for (let h = 0; h < 16; h++) {
        let f = (h * Math.PI) / 8,
          d = 0;
        for (let y of [-0.45, -0.2, 0, 0.2, 0.45]) {
          let c = 0;
          for (; c < 9;) {
            c += 0.2;
            let g = t.at(
              i[0] - Math.sin(f + y) * c,
              i[1] - Math.cos(f + y) * c,
            );
            if (g < 0 || t.solid[g] || t.reg[g] < 2) break;
          }
          d += Math.min(c, 7);
        }
        let M = Math.hypot(
          o.c[0] - (i[0] - Math.sin(f) * 2.5),
          o.c[1] - (i[1] - Math.cos(f) * 2.5),
        );
        ((d -= M * 2.2), d > a && ((a = d), (this.pos = i), (this.yaw = f)));
      }
    }
    this.pitch = -0.09;
  }
  setMode(t) {
    ((this.mode = t), (this.wide = 0));
    {
      let s = t === "orbit",
        n = s && this.plan?.h > 3;
      if (
        ((this.tree.visible = !1),
        (this.ground.visible = s || this.plan?.env === "street"),
        (this.street.visible = !s && this.plan?.env === "street"),
        this.cutM && (this.cutM.visible = !!n),
        (this.r.localClippingEnabled = !0),
        (this.cutP ||= new Qa(new He(0, -1, 0), 2.66)),
        this.isCut !== !!n || this.cutFor !== this.mats)
      ) {
        ((this.isCut = !!n), (this.cutFor = this.mats));
        for (let [o, a] of Object.entries(this.mats))
          o !== "poche2" &&
            ((a.clippingPlanes = n ? [this.cutP] : null),
            (a.clipShadows = !0),
            (a.needsUpdate = !0));
      }
    }
    ((this.path = null),
      (this.tour = null),
      this.ceil && (this.ceil.visible = t === "walk"),
      this.beam && (this.beam.visible = t === "walk"),
      this.spots && (this.spots.visible = t === "walk"),
      this.roof && (this.roof.visible = t === "walk"),
      (Dt.uOpen.value = t === "orbit" ? 0.22 : 0),
      this.sunV && this.expose(this.target()),
      (this.r.shadowMap.needsUpdate = !0),
      (this.scene.environment = null),
      (this.envZone = null),
      (this.dirty = 2));
  }
  fovFix() {
    let t = this.cam.aspect;
    ((this.cam.fov =
      this.mode === "orbit"
        ? t < 1
          ? 58
          : 38
        : (t < 0.8 ? 76 : t < 1.2 ? 64 : 56) + (this.wide || 0)),
      this.cam.updateProjectionMatrix());
  }
  size(t, s) {
    if (this.held) {
      this.held.next = [t, s];
      return;
    }
    (this.r.setSize(t, s, !1), (this.cam.aspect = t / s), (this.dirty = 2));
  }
  zoneHere() {
    let t = this.Q.at(...this.pos);
    return t < 0 ? -1 : this.Q.zone[t];
  }
  env(t) {
    if (t < 0 || !Dt.uReady.value) return;
    if (!this.envs[t]) {
      let o = new Xa(this.mobile ? 128 : 256, { type: Vs }),
        a = new Va(0.1, 60, o),
        r = this.Q.zones[t].c;
      a.position.set(r[0], 1.35, r[1]);
      let i = this.r.toneMapping;
      ((this.scene.environment = null),
        (Dt.uBC.value.y = -99),
        this.scene.add(a),
        a.update(this.r, this.scene),
        this.scene.remove(a),
        (this.r.toneMapping = i),
        (this.envs[t] = this.pm.fromCubemap(o.texture).texture),
        o.dispose());
    }
    this.scene.environment = this.envs[t];
    let s = this.roomBox(t),
      n = this.Q.zones[t].c;
    (Dt.uB0.value.set(s[0], 0, s[1]),
      Dt.uB1.value.set(s[2], this.plan.h, s[3]),
      Dt.uBC.value.set(n[0], 1.35, n[1]));
  }
  roomBox(t) {
    let s = this.Q.zones[t].reg;
    if (((this.rb ||= {}), !this.rb[s])) {
      let n = this.Q,
        o = 1e9,
        a = 1e9,
        r = -1,
        i = -1;
      for (let h = 0; h < n.N; h++)
        if (n.reg[h] === s) {
          let f = h % n.nx,
            d = (h / n.nx) | 0;
          ((o = Math.min(o, f)),
            (r = Math.max(r, f)),
            (a = Math.min(a, d)),
            (i = Math.max(i, d)));
        }
      this.rb[s] = [
        n.x0 + o * n.c,
        n.y0 + a * n.c,
        n.x0 + (r + 1) * n.c,
        n.y0 + (i + 1) * n.c,
      ];
    }
    return this.rb[s];
  }
  goTo(t, s) {
    let n = Yn(this.Q, this.clear, this.pos, [t, s]);
    return n && n.length > 1
      ? ((this.path = { p: n, s: 0 }), (this.dirty = 2), !0)
      : !1;
  }
  tallMask() {
    if (this.tm && this.tmF === this.F) return this.tm;
    let t = this.Q,
      s = Uint8Array.from(t.solid);
    for (let n of this.F.items)
      for (let o of n.P.p) {
        if (
          o[0] === "p" ||
          o[0] === "l" ||
          o[2] + o[5] < 1.45 ||
          o[2] > 1.7 ||
          o[7] === "glass"
        )
          continue;
        let [, a, , r, i, , h] = o;
        for (let f = 0; f <= Math.ceil(i / t.c); f++)
          for (let d = 0; d <= Math.ceil(h / t.c); d++) {
            let M = a - i / 2 + (i * f) / Math.ceil(i / t.c || 1),
              y = r - h / 2 + (h * d) / Math.ceil(h / t.c || 1),
              c = t.at(n.x + n.ux * M - n.uz * y, n.z + n.uz * M + n.ux * y);
            c >= 0 && (s[c] = 1);
          }
      }
    return ((this.tmF = this.F), (this.tm = s));
  }
  sees(t, s) {
    let n = this.tallMask(),
      o = Math.hypot(s[0] - t[0], s[1] - t[1]),
      a = Math.ceil(o / 0.08),
      r = 0;
    for (let i = 1; i < a && !(o * (1 - i / a) < 0.35); i++) {
      let h = this.Q.at(
        t[0] + ((s[0] - t[0]) * i) / a,
        t[1] + ((s[1] - t[1]) * i) / a,
      );
      (h < 0 || n[h]) && r++;
    }
    return r === 0;
  }
  viewLen(t, s) {
    let n = this.Q,
      o = this.tallMask(),
      a = 0;
    for (let r of [-0.5, -0.25, 0, 0.25, 0.5]) {
      let i = 0;
      for (; i < 10;) {
        i += 0.15;
        let h = n.at(t[0] - Math.sin(s + r) * i, t[1] - Math.cos(s + r) * i);
        if (h < 0 || o[h] || n.reg[h] < 2) break;
      }
      a += Math.min(i, 8) - (i < 1.15 ? 3 : 0);
    }
    return a;
  }
  itemAt() {
    return (
      this.ia !== this.F &&
        ((this.ia = this.F),
        (this.ic = this.F.items
          .filter((t) => !t.P.flat)
          .map((t) => {
            if (t.P.w) return [t.x, t.z, t.P.w * t.P.d];
            let s = 0,
              n = 0,
              o = 0;
            for (let a of t.P.p)
              for (let r of a[0] === "p" ? a[1] : [[a[1], a[3]]])
                ((s += r[0]), (n += r[1]), o++);
            return [t.x + s / (o || 1), t.z + n / (o || 1), 0.8];
          }))),
      this.ic
    );
  }
  bestYaw(t, s) {
    let n = 0,
      o = -1e9,
      a = this.itemAt();
    for (let r = 0; r < 24; r++) {
      let i = (r * Math.PI) / 12,
        h = this.viewLen(t, i) * 0.5;
      for (let f of a) {
        let d = f[0] - t[0],
          M = f[1] - t[1],
          y = Math.hypot(d, M);
        if (y < 0.7 || y > 8) continue;
        let c = (-Math.sin(i) * d - Math.cos(i) * M) / y;
        if (c < 0.72 || !this.sees(t, f)) continue;
        let g = this.Q.at(f[0], f[1]);
        h +=
          ((g >= 0 && this.Q.zone[g] === s ? 3 : 1.2) *
            Math.min(1.4, 0.5 + f[2]) *
            c) /
          Math.max(1, y / 3.2);
      }
      h > o && ((o = h), (n = i));
    }
    return n;
  }
  startTour() {
    let t = this.Q,
      s = new Map(
        this.shots()
          .filter((i) => i.pos)
          .map((i) => [i.z, i]),
      ),
      n = t.zones
        .map((i, h) => h)
        .filter((i) => s.has(i) || t.zones[i].area > 11)
        .filter(
          (i) =>
            t.zones[i].area > 2.4 &&
            t.zones[i].type !== "store" &&
            (t.zones.length < 3 ||
              t.zones[i].open ||
              t.zones[i].area > 11 ||
              this.itemAt().some((h) => {
                let f = t.at(h[0], h[1]);
                return f >= 0 && t.zone[f] === i;
              })),
        ),
      o = this.pos,
      a = [],
      r = (i) => {
        let h = null,
          f = -1;
        for (let d = 0; d < t.N; d += 5)
          if (t.zone[d] === i && this.clear[d] > 0.27) {
            let M = t.pos(d),
              y =
                Math.min(this.clear[d], 0.8) -
                0.18 *
                  Math.hypot(M[0] - t.zones[i].c[0], M[1] - t.zones[i].c[1]);
            y > f && ((f = y), (h = M));
          }
        return h;
      };
    for (; n.length;) {
      let i = -1,
        h = 1e9,
        f;
      for (let d of n) {
        let M = null,
          y = s.get(d);
        if ((y && (M = Yn(t, this.clear, o, y.pos)), !M)) {
          s.delete(d);
          let g = r(d);
          if (!g) continue;
          M = Yn(t, this.clear, o, g);
        }
        if (!M) continue;
        let c = 0;
        for (let g = 1; g < M.length; g++)
          c += Math.hypot(M[g][0] - M[g - 1][0], M[g][1] - M[g - 1][1]);
        c < h && ((h = c), (i = d), (f = M));
      }
      if (i < 0) break;
      (a.push({
        p: f,
        z: i,
        look: s.get(i)?.yaw ?? this.bestYaw(f[f.length - 1], i),
        t: t.zones[i].area < 5 && !t.zones[i].open ? 2.8 : 4.4,
      }),
        (o = f[f.length - 1]),
        n.splice(n.indexOf(i), 1));
    }
    return a.length
      ? ((this.tour = { legs: a, i: 0, pan: 0 }),
        (this.path = { p: a[0].p, s: 0 }),
        !0)
      : !1;
  }
  pace(t) {
    if (
      this.dirty > 0 &&
      (this.path ||
        this.tour ||
        Math.abs(this.joy[0]) + Math.abs(this.joy[1]) > 0.05 ||
        Object.values(this.keys).some(Boolean))
    ) {
      if (
        ((this.pn = (this.pn || 0) + 1),
        (this.pt = (this.pt || 0) + t),
        this.pn >= 50)
      ) {
        let s = this.pt / this.pn;
        ((this.pn = this.pt = 0),
          s > 0.03 &&
            (this.noMirror
              ? this.r.getPixelRatio() > 1.05 &&
                (this.r.setPixelRatio(
                  Math.max(1, this.r.getPixelRatio() * 0.72),
                ),
                (this.dirty = 3))
              : (this.noMirror = !0)));
      }
    } else this.pn = this.pt = 0;
  }
  tick(t, s) {
    let n = this.cam;
    if (!(!this.Q || this.lost || ((this.busy || this.film) && !s))) {
      if ((s || this.pace(t), this.mode === "orbit")) {
        let o = this.orb;
        (n.position.set(
          o.x + Math.sin(o.az) * Math.cos(o.el) * o.d,
          Math.sin(o.el) * o.d,
          o.z + Math.cos(o.az) * Math.cos(o.el) * o.d,
        ),
          n.lookAt(o.x, 0.6, o.z));
      } else {
        let o = this.keys,
          a = (o.f ? 1 : 0) - (o.b ? 1 : 0) - this.joy[1],
          r = (o.r ? 1 : 0) - (o.l ? 1 : 0) + this.joy[0];
        if (
          ((o.tl || o.tr) &&
            ((this.yaw += (o.tl ? 1 : -1) * 1.6 * t), (this.dirty = 2)),
          Math.abs(a) + Math.abs(r) > 0.05)
        ) {
          ((this.path = null),
            this.tour && ((this.tour = null), this.ontour?.(!1)));
          let f = (o.run ? 3 : 1.7) * t,
            d = (-Math.sin(this.yaw) * a + Math.cos(this.yaw) * r) * f,
            M = (-Math.cos(this.yaw) * a - Math.sin(this.yaw) * r) * f,
            y = (c, g) => {
              let p = this.Q.at(c, g);
              return (
                p >= 0 &&
                (this.clear[p] > 0.2 ||
                  this.clear[p] > this.clear[this.Q.at(...this.pos)])
              );
            };
          (y(this.pos[0] + d, this.pos[1]) && (this.pos[0] += d),
            y(this.pos[0], this.pos[1] + M) && (this.pos[1] += M),
            (this.dirty = 2));
        }
        let i = (f, d) => {
          let M = (f - this.yaw) % (2 * Math.PI);
          return (
            M > Math.PI && (M -= 2 * Math.PI),
            M < -Math.PI && (M += 2 * Math.PI),
            (this.yaw += M * Math.min(1, d * t)),
            Math.abs(M)
          );
        };
        if (this.path) {
          this.dirty = 2;
          let f = this.path.p,
            d = this.tour?.legs[this.tour.i];
          (d &&
            this.path.len == null &&
            (this.path.len = f.reduce(
              (u, m, x) =>
                x ? u + Math.hypot(m[0] - f[x - 1][0], m[1] - f[x - 1][1]) : 0,
              0,
            )),
            (this.path.s +=
              t *
              (d
                ? 1.05 *
                  Ht(
                    Math.min(
                      this.path.s + 0.25,
                      this.path.len - this.path.s + 0.15,
                    ) / 0.8,
                    0.3,
                    1,
                  )
                : 2)));
          let M = this.path.s,
            y = 1,
            c = (u) => {
              let m = 1;
              for (; m < f.length; m++) {
                let x = Math.hypot(
                  f[m][0] - f[m - 1][0],
                  f[m][1] - f[m - 1][1],
                );
                if (u <= x || m === f.length - 1) {
                  let N = Ht(u / (x || 1), 0, 1);
                  return [
                    f[m - 1][0] + (f[m][0] - f[m - 1][0]) * N,
                    f[m - 1][1] + (f[m][1] - f[m - 1][1]) * N,
                    u > x && m === f.length - 1,
                  ];
                }
                u -= x;
              }
              return [...f[0], !0];
            },
            g = c(M),
            p = c(M + (d ? 1.5 : 1.1));
          this.pos = [g[0], g[1]];
          let k = Math.hypot(p[0] - g[0], p[1] - g[1]),
            A = this.Q.at(g[0], g[1]),
            v = d && A >= 0 && this.Q.zone[A] === d.z;
          (v && (this.path.inn = (this.path.inn || 0) + t),
            v && this.path.inn > 0.35
              ? i(d.look - (d.t > 3 ? 0.24 : 0.12), 1.5)
              : k > 0.25 &&
                i(
                  Math.atan2(-(p[0] - g[0]), -(p[1] - g[1])),
                  this.tour ? 2 : 3.5,
                ),
            (this.pitch += (-0.07 - this.pitch) * Math.min(1, 2 * t)),
            g[2] && ((this.path = null), this.tour && (this.tour.pan = 0)));
        } else if (this.tour) {
          this.dirty = 2;
          let f = this.tour;
          f.pan += t;
          let d = f.legs[f.i],
            M = Ht(f.pan / d.t, 0, 1),
            y = M * M * (3 - 2 * M);
          if (f.pan <= t * 1.5) {
            let g =
              (d.look - (d.t > 3 ? 0.24 : 0.12) - this.yaw) % (2 * Math.PI);
            (g > Math.PI && (g -= 2 * Math.PI),
              g < -Math.PI && (g += 2 * Math.PI),
              (f.y0 = this.yaw),
              (f.yd = g));
          }
          let c = d.t > 3 ? 0.48 : 0.24;
          ((this.yaw =
            f.y0 +
            f.yd * Math.min(1, y * 1.9) * (2 - Math.min(1, y * 1.9)) +
            c * Math.max(0, (M - 0.3) / 0.7) ** 1 * (d.t > 3, 1)),
            f.pan > d.t &&
              (f.i++,
              f.i < f.legs.length
                ? (this.path = { p: f.legs[f.i].p, s: 0 })
                : ((this.tour = null), this.ontour?.(!1))));
        }
        (n.position.set(this.pos[0], 1.62, this.pos[1]),
          n.rotation.set(this.pitch, this.yaw, 0));
        let h = this.zoneHere();
        (h !== this.lastZ && ((this.lastZ = h), this.onroom(this.Q.zones[h])),
          h >= 0 &&
            h !== this.envZone &&
            Dt.uReady.value &&
            ((this.envZone = h), this.env(h), (this.dirty = 2)));
      }
      {
        let o = this.target();
        Math.abs(o - this.expo) > 0.012 * o &&
          (this.expose(
            this.expo + (o - this.expo) * Math.min(1, t * 2.6 + 0.02),
          ),
          (this.dirty = Math.max(this.dirty, 2)));
      }
      if (this.film) {
        this.dirty = 0;
        return;
      }
      this.dirty > 0
        ? ((this.ref = null),
          (this.idle = 0),
          this.dirty--,
          this.fovFix(),
          this.sky.position.copy(n.position),
          this.mirror(),
          this.r.render(this.scene, n),
          (Dt.uRf.value = 0),
          this.onframe?.())
        : this.refine !== !1 &&
          !this.film &&
          Dt.uReady.value &&
          !this.path &&
          !this.tour &&
          ((this.idle = (this.idle || 0) + t),
          this.idle > 0.4 && this.refineStep());
    }
  }
  pick(t, s) {
    let n = new oi();
    return (
      n.setFromCamera(new Rs(t, s), this.cam),
      n.intersectObjects(
        this.root.children.filter(
          (o) =>
            o.visible &&
            o.userData.k !== "glassroof" &&
            o.userData.k !== "glass" &&
            o.userData.k !== "bulb",
        ),
      )[0]
    );
  }
  project(t) {
    let s = new He(...t).project(this.cam);
    return [s.x, s.y, s.z];
  }
  grow(t) {
    let s = t < 1,
      n = Math.min(this.plan.h, this.isCut ? 2.66 : 99);
    ((Dt.uGrow.value = s ? Math.max(0.004, t * n) : 99),
      this.depthM ||
        ((this.depthM = new Za({ depthPacking: ja, side: ms })),
        (this.depthM.onBeforeCompile = (o) => {
          ((o.uniforms.uGrow = Dt.uGrow),
            (o.vertexShader = o.vertexShader
              .replace(
                "#include <common>",
                `#include <common>
uniform float uGrow;`,
              )
              .replace(
                "#include <begin_vertex>",
                `#include <begin_vertex>
transformed.y=min(transformed.y,uGrow);`,
              )));
        })),
      this.root.traverse((o) => {
        if (!o.isMesh) return;
        let a = o.userData.k;
        a !== "glassroof" &&
          (/^(glass|bulb|poche2?|led)$/.test(a)
            ? a.startsWith("poche")
              ? (o.position.y = s
                  ? t * n - (a === "poche2" ? 2.655 : this.plan.h) + 0.004
                  : 0)
              : (o.visible = !s && !(a === "bulb" && this.mode !== "walk"))
            : (o.customDepthMaterial = s ? this.depthM : void 0));
      }),
      (this.r.shadowMap.needsUpdate = !0),
      (this.dirty = 2));
  }
  async reveal(t = 2400) {
    if (this.mode !== "orbit" || this.busy) return;
    let s = this.orb.az,
      n = this.orb.d;
    this.revealing = !0;
    let o = performance.now();
    (await new Promise((a) => {
      let r = () => {
        let i = Math.min(1, (performance.now() - o) / t),
          h = i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2;
        ((this.orb.az = s + (1 - h) * 0.5),
          (this.orb.d = n * (1 + 0.12 * (1 - h))),
          this.grow(h),
          i < 1 && this.mode === "orbit"
            ? requestAnimationFrame(r)
            : ((this.orb.az = s), (this.orb.d = n), this.grow(1), a()));
      };
      r();
    }),
      (this.revealing = !1));
  }
  mirror() {
    if (
      this.mode !== "walk" ||
      (this.noMirror && !this.held) ||
      !Dt.uReady.value
    ) {
      Dt.uRf.value = 0;
      return;
    }
    let t = this.r,
      s = t.getRenderTarget() ? null : t.getDrawingBufferSize(new Rs()),
      n = this.held ? 0.75 : this.mobile ? 0.4 : 0.5,
      o = Math.max(64, Math.round(s.x * n)),
      a = Math.max(64, Math.round(s.y * n));
    if (!this.mrt || this.mrt.width !== o || this.mrt.height !== a) {
      (this.mrt?.depthTexture?.dispose(), this.mrt?.dispose());
      let M = new Ya(o, a, Da);
      ((this.mrt = new Xs(o, a, {
        type: Vs,
        generateMipmaps: !0,
        minFilter: Gn,
        magFilter: as,
        depthTexture: M,
      })),
        (this.mc ||= new Po()),
        (this.mc.matrixAutoUpdate = !0));
    }
    let r = this.cam,
      i = this.mc;
    (r.updateMatrixWorld(),
      (i.near = r.near),
      (i.far = r.far),
      i.position.set(r.position.x, -r.position.y, r.position.z),
      i.rotation.set(-r.rotation.x, r.rotation.y, 0, "YXZ"),
      i.projectionMatrix.copy(r.projectionMatrix),
      (i.projectionMatrix.elements[9] *= -1),
      i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),
      i.updateMatrixWorld(),
      i.matrixWorldInverse.copy(i.matrixWorld).invert());
    let h = this.sky.position.clone();
    (this.sky.position.copy(i.position),
      (Dt.uRf.value = 0),
      (Dt.uRT.value = Dt.uRD.value = null));
    let f = t.shadowMap.needsUpdate,
      d = t.toneMapping;
    (t.setRenderTarget(this.mrt),
      t.clear(),
      t.render(this.scene, i),
      t.setRenderTarget(null),
      this.sky.position.copy(h),
      (Dt.uRT.value = this.mrt.texture),
      (Dt.uRD.value = this.mrt.depthTexture),
      Dt.uRM.value.multiplyMatrices(i.projectionMatrix, i.matrixWorldInverse),
      Dt.uRn.value.set(
        r.near,
        r.far,
        1 / Math.tan((r.fov * Math.PI) / 360) / 2,
        a,
      ),
      (Dt.uAsp.value = 1 / r.aspect),
      (Dt.uRf.value = 1));
  }
  rig() {
    if (this.skyL) return;
    let t = this.mobile;
    ((this.skyL = new Do(16777215, 1)),
      (this.skyL.castShadow = !0),
      this.skyL.shadow.mapSize.set(t ? 1024 : 2048, t ? 1024 : 2048),
      (this.skyL.shadow.bias = -8e-4),
      (this.skyL.shadow.normalBias = 0.035),
      (this.lampL = new ni(16777215, 1, 0, 1.45, 1, 2)),
      (this.lampL.castShadow = !0),
      this.lampL.shadow.mapSize.set(1024, 1024),
      (this.lampL.shadow.bias = -0.0012),
      (this.lampL.shadow.normalBias = 0.025),
      (this.lampL.shadow.camera.near = 0.04),
      (this.lampL.shadow.camera.far = 22));
    for (let o of [this.skyL, this.lampL])
      ((o.visible = !1), this.scene.add(o, o.target));
    let s =
        "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
      n = (o, a) =>
        new wn({
          uniforms: o,
          vertexShader: s,
          fragmentShader: a,
          depthTest: !1,
          depthWrite: !1,
        });
    ((this.addM = n(
      { a: { value: null }, b: { value: null } },
      "varying vec2 v;uniform sampler2D a,b;void main(){gl_FragColor=min(texture2D(a,v)+min(texture2D(b,v),vec4(24.)),vec4(60000.));}",
    )),
      (this.addM.toneMapped = !1),
      (this.outM = n(
        {
          a: { value: null },
          b: { value: null },
          n: { value: 1 },
          w: { value: 1 },
        },
        `varying vec2 v;uniform sampler2D a,b;uniform float n,w;void main(){gl_FragColor=vec4(mix(texture2D(b,v).rgb,texture2D(a,v).rgb/n,w),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
      )),
      (this.fq = new is(new Mn(2, 2), this.outM)),
      (this.fq.frustumCulled = !1),
      (this.fs = new Fo()),
      this.fs.add(this.fq),
      (this.fc = new $a()));
  }
  frame(t, s, n, o) {
    this.cam.setViewOffset(t, s, n, o + (this.shift || 0) * s, t, s);
  }
  begin(t, s) {
    if (
      (this.rig(),
      !this.rt || this.rt[0].width !== t || this.rt[0].height !== s)
    ) {
      this.rt?.forEach((i) => i.dispose());
      let r = { type: Vs, minFilter: as, magFilter: as };
      this.rt = [
        new Xs(t, s, r),
        new Xs(t, s, { ...r, depthBuffer: !1 }),
        new Xs(t, s, { ...r, depthBuffer: !1 }),
        new Xs(t, s, { ...r, samples: 4 }),
      ];
    }
    let n = this.r,
      o = new ge();
    (n.getClearColor(o),
      n.setRenderTarget(this.rt[1]),
      n.clear(),
      n.setRenderTarget(null),
      this.shift && this.frame(t, s, 0, 0),
      this.mirror(),
      n.setRenderTarget(this.rt[3]),
      n.render(this.scene, this.cam),
      this.cam.clearViewOffset(),
      n.setRenderTarget(null),
      (this.sm = 0));
    let a = this.lamps && this.lampPos.length ? this.lampPos.length : 1;
    return Math.max(a, Math.ceil(84 / a) * a);
  }
  sampleOnce() {
    let t = this.sm++,
      s = (T, C) => {
        let G = 1,
          et = 0;
        for (T++; T > 0;)
          ((G /= C), (et += G * (T % C)), (T = Math.floor(T / C)));
        return et;
      },
      n = this.r,
      o = this.mode === "orbit",
      a = this.skyL,
      r = this.lampL,
      i = this.sun.position.clone(),
      h = Dt.uOpen.value,
      f = this.rad + 6,
      d = s(t, 2) * 6.2832,
      M = 0.013 * Math.sqrt(s(t, 3)),
      y = new He(...this.sunV),
      c = new He(-y.z, 0, y.x).normalize(),
      g = new He().crossVectors(y, c);
    (y.addScaledVector(c, M * Math.cos(d)).addScaledVector(g, M * Math.sin(d)),
      this.sun.position.set(this.cx + y.x * f, y.y * f, this.cz + y.z * f));
    let p = 0.03 + 0.97 * s(t, 5),
      k = s(t, 7) * 6.2832,
      A = Math.sqrt(1 - p * p);
    (a.target.position.set(this.cx, 0, this.cz),
      a.position.set(
        this.cx + Math.cos(k) * A * f,
        p * f,
        this.cz + Math.sin(k) * A * f,
      ),
      a.color.copy(Dt.uSky.value),
      (a.intensity = 2 * (0.55 + 0.45 * p) * (o ? 0.34 : 1)));
    let v = a.shadow.camera,
      u = this.rad + 1;
    ((v.left = -u),
      (v.right = u),
      (v.top = u),
      (v.bottom = -u),
      (v.near = 0.5),
      (v.far = f * 2 + 4),
      v.updateProjectionMatrix());
    let m = this.lampPos.length,
      x = this.lampPos[t % Math.max(1, m)] || [this.cx, 2, this.cz],
      N = this.lamps && m && !o,
      H = s(t, 11) * 6.2832,
      S = 0.06 * Math.sqrt(s(t, 13));
    (r.position.set(
      x[0] + S * Math.cos(H),
      x[1] - 0.02,
      x[2] + S * Math.sin(H),
    ),
      r.target.position.set(r.position.x, 0, r.position.z + 0.001),
      r.color.copy(Dt.uLamp.value),
      (r.intensity = N ? m : 0),
      (a.visible = r.visible = !0),
      (Dt.uPh.value = o && this.lamps ? 0 : 1),
      o && ((Dt.uOpen.value = 0.06), this.lamps && (a.intensity *= 0.5)),
      (n.shadowMap.needsUpdate = !0));
    let j = this.rt[0].width,
      E = this.rt[0].height;
    (this.frame(j, E, s(t, 2) - 0.5, s(t, 3) - 0.5),
      this.mode === "walk" && this.mrt && (Dt.uRf.value = 1),
      n.setRenderTarget(this.rt[0]),
      n.render(this.scene, this.cam),
      (Dt.uRf.value = 0),
      this.cam.clearViewOffset());
    let [, z, B] = this.rt,
      F = t % 2 ? B : z,
      Y = t % 2 ? z : B;
    ((this.addM.uniforms.a.value = F.texture),
      (this.addM.uniforms.b.value = this.rt[0].texture),
      (this.fq.material = this.addM),
      n.setRenderTarget(Y));
    let Z = n.autoClear;
    ((n.autoClear = !1),
      (n.shadowMap.needsUpdate = !1),
      n.render(this.fs, this.fc),
      n.setRenderTarget(null),
      (n.autoClear = Z),
      (this.acc = Y),
      (a.visible = r.visible = !1),
      (Dt.uPh.value = 0),
      (Dt.uOpen.value = h),
      this.sun.position.copy(i),
      (n.shadowMap.needsUpdate = !0));
  }
  show(t) {
    let s = this.outM.uniforms;
    ((s.a.value = this.acc.texture),
      (s.b.value = this.rt[3].texture),
      (s.n.value = this.sm),
      (s.w.value = t),
      (this.fq.material = this.outM),
      this.r.setRenderTarget(null));
    let n = this.r.shadowMap.needsUpdate;
    ((this.r.shadowMap.needsUpdate = !1),
      this.r.render(this.fs, this.fc),
      (this.r.shadowMap.needsUpdate = n));
  }
  refineStep() {
    if (!this.ref) {
      let n = new Rs();
      (this.r.getDrawingBufferSize(n),
        (this.ref = { N: this.begin(n.x, n.y), t: performance.now(), k: 0 }));
    }
    let t = this.ref;
    if (this.sm >= t.N) return;
    this.sampleOnce();
    let s = Math.min(1, this.sm / 26);
    (this.show(s * s * (3 - 2 * s)),
      t.k++,
      t.k === 6 &&
        (performance.now() - t.t) / 6 > 170 &&
        ((this.refine = !1), (this.dirty = 2)));
  }
  hold(t, s) {
    let n = new Rs();
    (this.r.getSize(n),
      (this.held = {
        x: n.x,
        y: n.y,
        pr: this.r.getPixelRatio(),
        a: this.cam.aspect,
      }),
      this.r.setPixelRatio(1),
      this.r.setSize(t, s, !1),
      (this.cam.aspect = t / s),
      (this.busy = !0),
      (this.ref = null),
      this.fovFix());
  }
  release() {
    let t = this.held;
    (this.r.setPixelRatio(t.pr),
      this.r.setSize(t.x, t.y, !1),
      (this.cam.aspect = t.a),
      (this.busy = !1),
      (this.held = null),
      (this.ref = null),
      this.rt?.forEach((s) => s.dispose()),
      (this.rt = null),
      t.next && this.size(...t.next),
      (this.dirty = 3),
      this.fovFix());
  }
  place() {
    let t = this.cam;
    if (this.mode === "orbit") {
      let s = this.orb;
      (t.position.set(
        s.x + Math.sin(s.az) * Math.cos(s.el) * s.d,
        Math.sin(s.el) * s.d,
        s.z + Math.cos(s.az) * Math.cos(s.el) * s.d,
      ),
        t.lookAt(s.x, 0.6, s.z));
    } else {
      (t.position.set(this.pos[0], 1.62, this.pos[1]),
        t.rotation.set(this.pitch, this.yaw, 0));
      let s = this.zoneHere();
      s >= 0 &&
        s !== this.envZone &&
        Dt.uReady.value &&
        ((this.envZone = s), this.env(s));
    }
    (this.sky.position.copy(t.position),
      this.fovFix(),
      this.expose(this.target()));
  }
  room(t, s, n, o) {
    let a = this.Q,
      r = a.reg[a.at(t[0], t[1])],
      i = 0;
    for (; i < o; i += 0.06) {
      let h = a.at(t[0] + s * (i + 0.06), t[1] + n * (i + 0.06));
      if (h < 0 || a.reg[h] !== r || this.clear[h] < 0.24) break;
    }
    return i;
  }
  aimAt(t, s) {
    if (s > 1.1) return t;
    let n = this.Q,
      o = 0,
      a = 0;
    for (let r of this.itemAt()) {
      let i = n.at(r[0], r[1]);
      if (i < 0 || n.zone[i] !== t.z) continue;
      let h = r[0] - t.pos[0],
        f = r[1] - t.pos[1],
        d = Math.hypot(h, f);
      if (d < 0.5) continue;
      let M = (Math.atan2(-h, -f) - t.yaw) % (2 * Math.PI);
      if (
        (M > Math.PI && (M -= 2 * Math.PI),
        M < -Math.PI && (M += 2 * Math.PI),
        Math.abs(M) > 1)
      )
        continue;
      let y = Math.min(1.5, 0.4 + r[2]) / Math.max(1, d * 0.5);
      ((o += M * y), (a += y));
    }
    return a ? { ...t, yaw: t.yaw + Ht(o / a, -0.5, 0.5) * 0.85 } : t;
  }
  scenes(t = 1.8) {
    let s = this.shots()
        .filter((i) => i.pos)
        .map((i) => this.aimAt(i, t)),
      n = (i) => this.Q.zones[i.z].area,
      o = new Set([...s].sort((i, h) => n(h) - n(i)).slice(0, 10)),
      a = s
        .filter((i) => o.has(i))
        .sort(
          (i, h) =>
            this.Q.zones[h.z].open - this.Q.zones[i.z].open || n(h) - n(i),
        ),
      r = [];
    for (; a.length;) {
      let i = r[r.length - 1],
        h = 0;
      if (i) {
        let f = 1e9;
        a.forEach((d, M) => {
          let y = Math.hypot(d.pos[0] - i.pos[0], d.pos[1] - i.pos[1]);
          y < f && ((f = y), (h = M));
        });
      }
      r.push(a.splice(h, 1)[0]);
    }
    return r.map((i, h) => {
      let f = Math.sin(i.yaw),
        d = Math.cos(i.yaw),
        M = [-f, -d],
        y = [d, -f],
        c = this.room(i.pos, ...M, 0.9),
        g = this.room(i.pos, ...y, 0.8),
        p = this.room(i.pos, -y[0], -y[1], 0.8),
        k = g + p,
        A;
      if (k > 0.55 && (h % 2 || c < 0.4)) {
        let v = h % 4 < 2 ? 1 : -1,
          u = -p * Math.min(1, 0.8 / k),
          m = g * Math.min(1, 0.8 / k);
        ((A = { d: y, a: v > 0 ? u : m, b: v > 0 ? m : u }),
          (A.turn = (A.b - A.a) * 0.13));
      } else
        c > 0.3
          ? (A = {
              d: M,
              a: 0,
              b: Math.min(c, 0.75),
              turn: h % 2 ? 0.05 : -0.05,
            })
          : (A = { d: y, a: 0, b: 0, turn: h % 2 ? 0.2 : -0.2 });
      return { ...i, m: A };
    });
  }
  async movie(t, s, n, o, a, r, i) {
    (this.hold(t, s), (this.film = !0));
    let h = {
      mode: this.mode,
      pos: [...this.pos],
      yaw: this.yaw,
      pitch: this.pitch,
      orb: { ...this.orb },
    };
    try {
      let f = this.face(t / s),
        d = 0,
        M = Math.round(n * 4.2),
        y = async () => {
          ((this.dirty = 0),
            this.sky.position.copy(this.cam.position),
            this.shift && this.frame(t, s, 0, 0),
            this.mirror(),
            this.r.render(this.scene, this.cam),
            (Dt.uRf.value = 0));
          let B =
            c > 0 && g
              ? (() => {
                  let F = A.getContext("2d");
                  return (
                    (F.globalAlpha = 1),
                    F.drawImage(this.r.domElement, 0, 0),
                    (F.globalAlpha = c),
                    F.drawImage(g, 0, 0),
                    A
                  );
                })()
              : null;
          (p &&
            ((g ||= k()),
            g.getContext("2d").drawImage(B || this.r.domElement, 0, 0)),
            await o(d++, B),
            this.cam.clearViewOffset());
        },
        c = 0,
        g = null,
        p = !1,
        k = () => {
          let B = document.createElement("canvas");
          return ((B.width = t), (B.height = s), B);
        },
        A = k(),
        v = Math.round(n * 0.4),
        u = (B, F) => {
          ((c = B < v ? 1 - (B + 1) / (v + 1) : 0), (p = B === F - 1));
        };
      (this.setMode("walk"), this.spawn(), (this.pitch = 0));
      let m = i ? [] : this.scenes(t / s),
        x = Math.round(n * 3.5);
      if (i && !this.startTour()) return 0;
      let N = i ? this.tour.legs : [],
        H = 0;
      for (let B of N)
        for (let F = 1; F < B.p.length; F++)
          H += Math.hypot(B.p[F][0] - B.p[F - 1][0], B.p[F][1] - B.p[F - 1][1]);
      let S =
          M +
          m.length * x +
          Math.round(n * (3 + H / 1.05 + N.reduce((B, F) => B + F.t + 0.9, 0))),
        j = this.tour,
        E = this.path;
      this.setMode("orbit");
      for (let B = 0; B < M; B++) {
        let F = B / M,
          Y = F * F * (3 - 2 * F);
        ((this.orb.az = f + 0.62 - 0.42 * Y),
          (this.orb.el = 1.12 - 0.3 * Y),
          (this.orb.d =
            this.fit(this.orb.az, this.orb.el, t / s) * (1.06 - 0.12 * Y)),
          (this.orb.x = this.cx),
          (this.orb.z = this.cz));
        {
          let Z = Math.min(1, B / (M * 0.55));
          this.grow(Z < 1 ? Z * Z * (3 - 2 * Z) : 1);
        }
        if ((this.place(), u(B + v, M + v), await y(), a?.(d / S), r?.()))
          return 0;
      }
      (this.grow(1), this.setMode("walk"), this.spawn(), (this.shift = 0.055));
      for (let B of m)
        for (let F = 0; F < x; F++) {
          let Y = (F / (x - 1)) * 0.86 + 0.07,
            Z = B.m,
            T = Z.a + (Z.b - Z.a) * Y;
          if (
            ((this.wide = B.wide || 0),
            (this.pos = [B.pos[0] + Z.d[0] * T, B.pos[1] + Z.d[1] * T]),
            (this.yaw = B.yaw + Z.turn * (Y - 0.5)),
            (this.pitch = 0),
            F || (this.place(), this.expose(this.target())),
            this.cam.position.set(this.pos[0], 1.5, this.pos[1]),
            this.cam.rotation.set(0, this.yaw, 0),
            u(F, x),
            await y(),
            a?.(Math.min(0.99, d / S)),
            r?.())
          )
            return 0;
        }
      for (
        this.wide = 0,
          i && this.spawn(),
          this.tour = j,
          this.path = E,
          this.fovFix(),
          this.expose(this.target());
        this.tour && d < S + n * 6;
      ) {
        ((this.pitch = 0), this.tick(1 / n, !0), (this.pitch = 0));
        let B = this.cam;
        if (
          (B.position.set(this.pos[0], 1.55, this.pos[1]),
          B.rotation.set(0, this.yaw, 0),
          await y(),
          a?.(Math.min(0.99, d / S)),
          r?.())
        )
          return 0;
      }
      ((this.shift = 0),
        (this.tour = this.path = null),
        this.setMode("orbit"),
        this.fovFix());
      let z = Math.round(n * 3);
      for (let B = 0; B < z; B++) {
        let F = B / z,
          Y = 1 - (1 - F) * (1 - F);
        if (
          ((this.orb.az = f + 0.2 - 0.2 * Y),
          (this.orb.el = 0.95 + 0.45 * Y),
          (this.orb.d =
            this.fit(this.orb.az, this.orb.el, t / s) * (0.96 + 0.08 * Y)),
          (this.orb.x = this.cx),
          (this.orb.z = this.cz),
          this.place(),
          u(B, z),
          i && (c = 0),
          await y(),
          a?.(Math.min(0.99, d / S)),
          r?.())
        )
          return 0;
      }
      return (a?.(1), d);
    } finally {
      (this.grow(1),
        (this.film = !1),
        (this.shift = 0),
        (this.tour = null),
        (this.path = null),
        this.setMode(h.mode),
        (this.pos = h.pos),
        (this.yaw = h.yaw),
        (this.pitch = h.pitch),
        Object.assign(this.orb, h.orb),
        this.release());
    }
  }
  async still(t, s, n, o = 1, a = !0) {
    this.hold(t, s);
    let r = this.pitch;
    try {
      (a &&
        this.mode === "walk" &&
        ((this.shift = Ht(-this.pitch * 0.8, -0.2, 0.2)), (this.pitch = 0)),
        this.place());
      let i = Math.round(this.begin(t, s) * o);
      for (let f = 0; f < i; f++)
        (this.sampleOnce(),
          f % 4 === 3 &&
            (n?.((f + 1) / i), await new Promise((d) => setTimeout(d))));
      this.show(1);
      let h = document.createElement("canvas");
      return (
        (h.width = t),
        (h.height = s),
        h.getContext("2d").drawImage(this.r.domElement, 0, 0),
        await new Promise((f) => h.toBlob(f, "image/jpeg", 0.94))
      );
    } finally {
      ((this.pitch = r), (this.shift = 0), this.release());
    }
  }
  shots() {
    let t = this.Q,
      s = [],
      n = this.itemAt(),
      doorsAt = this.plan.ops.filter((o) => o.type === "door").map((o) => {
        let w = this.plan.walls.find((a) => a.id === o.w),
          L = Math.hypot(w.x2 - w.x1, w.y2 - w.y1) || 1;
        return [w.x1 + ((w.x2 - w.x1) * o.p) / L, w.y1 + ((w.y2 - w.y1) * o.p) / L, o.len * 0.5 + 0.85];
      });
    return (
      t.zones.forEach((o, a) => {
        if (o.area < 3 && !o.open) return;
        let r = n.some((f) => {
          let d = t.at(f[0], f[1]);
          return d >= 0 && t.zone[d] === a;
        });
        if (!r && o.area < 7 && t.zones.length > 3) return;
        let i = null,
          h = -1e9;
        for (let f = 0; f < t.N; f += t.N > 6e4 ? 23 : 11) {
          if (this.clear[f] < 0.16 || t.reg[f] !== o.reg) continue;
          let d = t.pos(f),
            M = Math.hypot(d[0] - o.c[0], d[1] - o.c[1]);
          if (doorsAt.some((q) => Math.hypot(d[0] - q[0], d[1] - q[1]) < q[2])) continue;
          if (M > 6.5 || (t.zone[f] !== a && !o.open)) continue;
          let y = Math.atan2(-(o.c[0] - d[0]), -(o.c[1] - d[1]));
          for (let c of [-0.35, 0, 0.35]) {
            let g = y + c,
              p = 0,
              k =
                this.viewLen(d, g) * (o.area < 9 && !o.open ? 0.08 : 0.2) -
                Math.abs(M - Math.min(3.4, Math.sqrt(o.area) * 0.8)) * 1.6;
            for (let A of n) {
              let v = A[0] - d[0],
                u = A[1] - d[1],
                m = Math.hypot(v, u);
              if (m > 9) continue;
              let x = (-Math.sin(g) * v - Math.cos(g) * u) / (m || 1);
              if (m < 0.75) {
                x > 0.3 && (k -= 4);
                continue;
              }
              if (x < 0.74 || !this.sees(d, A)) continue;
              let N = t.at(A[0], A[1]);
              (N >= 0 && t.zone[N] === a && p++,
                (k +=
                  (N >= 0 && t.zone[N] === a ? 1.3 : 0.3) *
                  Math.min(1.5, 0.5 + A[2])));
            }
            for (let A = 0.1; A < 1.3; A += 0.15) {
              let v = t.at(d[0] - Math.sin(g) * A, d[1] - Math.cos(g) * A);
              if (v < 0 || t.solid[v] || this.clear[v] < 0.02) {
                k -= 3;
                break;
              }
            }
            if ((!p && r && (k -= 9), k > h)) {
              let A = this.tallMask();
              for (let v of [-0.8, -0.62, 0.62, 0.8])
                for (let u = 0.1; u < 1.7; u += 0.12) {
                  let m = t.at(
                    d[0] - Math.sin(g + v) * u,
                    d[1] - Math.cos(g + v) * u,
                  );
                  if (m < 0 || A[m]) {
                    k -=
                      ((v > -0.7 && v < 0.7 ? 3 : 1.8) * (1.9 - u)) /
                      (o.area < 9 && !o.open ? 3 : 1);
                    break;
                  }
                }
            }
            k > h &&
              ((h = k),
              (i = {
                vis: p,
                z: a,
                wide: o.area < 7 ? 14 : o.area < 12 ? 8 : 0,
                name: o.name,
                pos: d,
                yaw: g,
                pitch: -0.1,
              }));
          }
        }
        i && (i.vis || !r) && s.push(i);
      }),
      s.push(
        {
          name: "\u05DE\u05D1\u05D8 \u05E2\u05DC",
          orbit: { az: 0.55, el: 0.95 },
        },
        {
          name: "\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05DC\u05DE\u05E2\u05DC\u05D4",
          orbit: { az: 0, el: 1.56 },
        },
      ),
      s
    );
  }
  fit(t, s, n, o = 0.92) {
    let a = this.Q,
      r = Math.min(this.plan.h, 2.7),
      i = (a.nx * a.c) / 2 - 0.5,
      h = (a.ny * a.c) / 2 - 0.5,
      f = Math.tan(((n < 1 ? 58 : 38) * Math.PI) / 360) * o,
      d = Math.sin(t),
      M = Math.cos(t),
      y = Math.sin(s),
      c = Math.cos(s),
      g = 3;
    for (let p of [-i, i])
      for (let k of [-h, h])
        for (let A of [-0.6, r - 0.6]) {
          let v = p * d * c + A * y + k * M * c,
            u = Math.abs(p * M - k * d),
            m = Math.abs(-p * d * y + A * c - k * M * y);
          g = Math.max(g, v + u / (f * n), v + m / f);
        }
    return g;
  }
  home() {
    let t = this.cam.aspect;
    ((this.orbNew = !1),
      Object.assign(this.orb, {
        az: this.face(t) + 0.5,
        el: 0.98,
        x: this.cx,
        z: this.cz,
      }),
      (this.orb.d = this.fit(this.orb.az, this.orb.el, t)),
      (this.dirty = 3));
  }
  face(t) {
    return this.Q.nx > this.Q.ny == t >= 1 ? 0 : Math.PI / 2;
  }
  aim(t, s) {
    (t.pos && (t = this.aimAt(t, s)),
      t.orbit
        ? (this.setMode("orbit"),
          Object.assign(this.orb, t.orbit, { x: this.cx, z: this.cz }),
          (this.orb.d = this.fit(t.orbit.az, t.orbit.el, s)))
        : (this.setMode("walk"),
          (this.wide = t.wide || 0),
          (this.pos = [...t.pos]),
          (this.yaw = t.yaw),
          (this.pitch = t.pitch)));
  }
};
var ee = Math.hypot,
  $e = (e) => Math.round(e * 1e3) / 1e3,
  ao = (e) => {
    let t = 1e9,
      s = 1e9,
      n = -1e9,
      o = -1e9;
    for (let a of e)
      ((t = Math.min(t, a[0])),
        (n = Math.max(n, a[0])),
        (s = Math.min(s, a[1])),
        (o = Math.max(o, a[1])));
    return [t, s, n, o];
  },
  ji = (e) => {
    let t = 0;
    for (let s = 0, n = e.length - 1; s < e.length; n = s++)
      t += e[n][0] * e[s][1] - e[s][0] * e[n][1];
    return Math.abs(t / 2);
  };
function ul(e) {
  e = [...e].sort((s, n) => s[0] - n[0] || s[1] - n[1]);
  let t = (s) => {
    let n = [];
    for (let o of s) {
      for (
        ;
        n.length > 1 &&
        (n[n.length - 1][0] - n[n.length - 2][0]) *
          (o[1] - n[n.length - 2][1]) -
          (n[n.length - 1][1] - n[n.length - 2][1]) *
            (o[0] - n[n.length - 2][0]) <=
          1e-9;
      )
        n.pop();
      n.push(o);
    }
    return (n.pop(), n);
  };
  return [...t(e), ...t([...e].reverse())];
}
function en(e) {
  let t = ul(e),
    s = null,
    n = (o, a) => {
      let r = Math.cos(o),
        i = Math.sin(o),
        h = 1e9,
        f = -1e9,
        d = 1e9,
        M = -1e9;
      for (let c of t) {
        let g = c[0] * r + c[1] * i,
          p = -c[0] * i + c[1] * r;
        ((h = Math.min(h, g)),
          (f = Math.max(f, g)),
          (d = Math.min(d, p)),
          (M = Math.max(M, p)));
      }
      let y = (f - h) * (M - d) * a;
      if (!s || y < s.A) {
        let c = (h + f) / 2,
          g = (d + M) / 2;
        s = {
          A: y,
          a: o,
          x: c * r - g * i,
          y: c * i + g * r,
          w: f - h,
          d: M - d,
        };
      }
    };
  n(0, 0.95);
  for (let o = 0; o < t.length; o++) {
    let a = t[(o + 1) % t.length];
    if (ee(a[0] - t[o][0], a[1] - t[o][1]) < 0.05) continue;
    let i = Math.atan2(a[1] - t[o][1], a[0] - t[o][0]) % (Math.PI / 2);
    (i > Math.PI / 4 && (i -= Math.PI / 2),
      i < -Math.PI / 4 && (i += Math.PI / 2),
      Math.abs(i) > 0.01 && n(i, 1));
  }
  return s;
}
var io = (e, t) => {
  let s = [],
    n = e.closed ? [...e.pts, e.pts[0]] : e.pts;
  for (let o = 1; o < n.length; o++) {
    let a = ee(n[o][0] - n[o - 1][0], n[o][1] - n[o - 1][1]),
      r = Math.max(1, Math.ceil(a / t));
    for (let i = o === 1 ? 0 : 1; i <= r; i++)
      s.push([
        n[o - 1][0] + ((n[o][0] - n[o - 1][0]) * i) / r,
        n[o - 1][1] + ((n[o][1] - n[o - 1][1]) * i) / r,
      ]);
  }
  return s;
};
function Di(e, t = 0.014) {
  let s = e.map((r, i) => i),
    n = (r) => {
      for (; s[r] !== r;) r = s[r] = s[s[r]];
      return r;
    },
    o = new Map();
  e.forEach((r, i) => {
    for (let h of (r.smp ||= io(r, t * 0.9))) {
      let f = Math.floor(h[0] / t),
        d = Math.floor(h[1] / t);
      for (let y = -1; y <= 1; y++)
        for (let c = -1; c <= 1; c++) {
          let g = o.get((f + y) * 100003 + d + c);
          g !== void 0 && n(g) !== n(i) && (s[n(g)] = n(i));
        }
      let M = f * 100003 + d;
      o.has(M) || o.set(M, i);
    }
  });
  let a = {};
  return (e.forEach((r, i) => (a[n(i)] ||= []).push(r)), Object.values(a));
}
var qo = (e) => e.flatMap((t) => t.pts);
function Cn(e) {
  if (
    (!e.closed &&
      ee(
        e.pts[0][0] - e.pts[e.pts.length - 1][0],
        e.pts[0][1] - e.pts[e.pts.length - 1][1],
      ) > 0.02) ||
    e.pts.length < 9
  )
    return null;
  let t = en(e.pts);
  if (t.w < 0.08 || t.d < 0.08) return null;
  let s = ji(e.pts) / (t.w * t.d);
  if (Math.abs(s - Math.PI / 4) > 0.035) return null;
  let n = Math.cos(t.a),
    o = Math.sin(t.a);
  for (let a of e.pts) {
    let r = a[0] - t.x,
      i = a[1] - t.y,
      h = (r * n + i * o) / (t.w / 2),
      f = (-r * o + i * n) / (t.d / 2);
    if (Math.abs(ee(h, f) - 1) > 0.07) return null;
  }
  return t;
}
function tn(e) {
  let t = [];
  for (let o of e) {
    let a = o.closed ? [...o.pts, o.pts[0]] : o.pts;
    for (let r = 1; r < a.length; r++) {
      let i = ee(a[r][0] - a[r - 1][0], a[r][1] - a[r - 1][1]);
      i > 0.16 && t.push({ a: a[r - 1], b: a[r], l: i, p: o });
    }
  }
  let s = [];
  if (t.length > 260) return s;
  let n = (o, a) => {
    let r = ee(a[0] - o[0], a[1] - o[1]),
      i = (a[0] - o[0]) / r,
      h = (a[1] - o[1]) / r,
      f = [];
    for (let y of t) {
      let c = (A) => Math.abs(-(A[0] - o[0]) * h + (A[1] - o[1]) * i);
      if (c(y.a) > 0.02 || c(y.b) > 0.02) continue;
      let g = (A) => (A[0] - o[0]) * i + (A[1] - o[1]) * h,
        p = g(y.a),
        k = g(y.b);
      f.push([Math.max(0, Math.min(p, k)), Math.min(r, Math.max(p, k))]);
    }
    f = f.filter((y) => y[1] > y[0]).sort((y, c) => y[0] - c[0]);
    let d = 0,
      M = 0;
    for (let y of f) y[1] <= d || ((M += y[1] - Math.max(d, y[0])), (d = y[1]));
    return M / r;
  };
  for (let o = 0; o < t.length; o++)
    for (let a = o + 1; a < t.length; a++) {
      let r = t[o],
        i = t[a];
      if (Math.abs(r.l - i.l) > 0.04 + r.l * 0.02) continue;
      let h = (r.b[0] - r.a[0]) / r.l,
        f = (r.b[1] - r.a[1]) / r.l,
        d = h * (i.b[0] - i.a[0]) + f * (i.b[1] - i.a[1]);
      if (Math.abs(d) < i.l * 0.999) continue;
      let [M, y] = d > 0 ? [i.a, i.b] : [i.b, i.a],
        c = (M[0] - r.a[0]) * h + (M[1] - r.a[1]) * f,
        g = -(M[0] - r.a[0]) * f + (M[1] - r.a[1]) * h;
      Math.abs(c) > 0.035 ||
        Math.abs(g) < 0.15 ||
        Math.abs(g) > r.l * 1.01 + 0.02 ||
        n(r.a, M) < 0.72 ||
        n(r.b, y) < 0.72 ||
        s.push({
          x: (r.a[0] + y[0]) / 2,
          y: (r.a[1] + y[1]) / 2,
          w: r.l,
          d: Math.abs(g),
          a: Math.atan2(f, h),
          on: (p) => {
            let k =
                Math.abs(
                  (p[0] - (r.a[0] + y[0]) / 2) * h +
                    (p[1] - (r.a[1] + y[1]) / 2) * f,
                ) -
                r.l / 2,
              A =
                Math.abs(
                  -(p[0] - (r.a[0] + y[0]) / 2) * f +
                    (p[1] - (r.a[1] + y[1]) / 2) * h,
                ) -
                Math.abs(g) / 2;
            return Math.abs(Math.max(k, A)) < 0.02 && Math.min(k, A) < 0.02;
          },
        });
    }
  return (
    s.sort((o, a) => a.w * a.d - o.w * o.d),
    s.filter(
      (o, a) =>
        s.findIndex(
          (r) =>
            ee(r.x - o.x, r.y - o.y) < 0.03 &&
            Math.abs(r.w * r.d - o.w * o.d) < 0.05 * o.w * o.d,
        ) === a,
    )
  );
}
var Ve = (e, t) => {
  let s = Math.cos(e.a),
    n = Math.sin(e.a),
    o = t[0] - e.x,
    a = t[1] - e.y;
  return [o * s + a * n, -o * n + a * s];
};
function dl(e, t) {
  let o = Math.ceil(t.b[2] / 0.012 - t.b[0] / 0.012) + 8,
    a = Math.ceil(t.b[3] / 0.012 - t.b[1] / 0.012) + 8;
  if (o * a > 4e5) return [];
  let r = new Int32Array(o * a),
    i = (y) =>
      Math.floor((y[0] - t.b[0]) / 0.012) +
      4 +
      (Math.floor((y[1] - t.b[1]) / 0.012) + 4) * o;
  for (let y of e) for (let c of io(y, 0.012 * 0.45)) r[i(c)] = -1;
  let h = [0],
    f = [];
  r[0] = 1;
  let d = (y, c) => {
    let g = [y],
      p = [];
    for (r[y] = c; g.length;) {
      let k = g.pop();
      p.push(k);
      let A = k % o;
      for (let [v, u] of [
        [A > 0, k - 1],
        [A < o - 1, k + 1],
        [k >= o, k - o],
        [k < o * (a - 1), k + o],
      ])
        v && r[u] === 0 && ((r[u] = c), g.push(u));
    }
    return p;
  };
  ((r[0] = 0), d(0, 1));
  let M = 1;
  for (let y = 0; y < o * a; y++)
    if (r[y] === 0) {
      let c = d(y, ++M);
      c.length * 0.012 * 0.012 > 0.006 &&
        f.push({ id: M, cells: c, A: c.length * 0.012 * 0.012 });
    }
  for (let y of f) {
    let c = 0,
      g = 0,
      p = new Map(),
      k = [];
    for (let z of y.cells) {
      let B = !1;
      for (let [F, Y] of [
        [-1, -2],
        [1, 2],
        [-o, -2 * o],
        [o, 2 * o],
      ])
        r[z + F] !== y.id &&
          ((B = !0),
          c++,
          (r[z + F] === 1 || r[z + Y] === 1 || r[z + F + Y] === 1) && g++);
      B && (p.set(z, 1), k.push(z));
    }
    let A = 1;
    for (; k.length;) {
      let z = [];
      for (let B of k)
        for (let F of [-1, 1, -o, o])
          r[B + F] === y.id &&
            !p.has(B + F) &&
            (p.set(B + F, A + 1), z.push(B + F));
      if (!z.length) break;
      ((k = z), A++);
    }
    ((y.t = 2 * A * 0.012), (y.out = g / (c || 1)), (y.L = y.A / y.t));
    let v = y.cells.reduce((z, B) => Math.min(z, B)),
      u = (z, B) => r[B * o + z] === y.id,
      m = v % o,
      x = (v / o) | 0,
      N = 0,
      H = [],
      S = m,
      j = x;
    for (let z = 0; z < 6e4; z++) {
      H.push([m, x]);
      let B = [
          [1, 0],
          [0, 1],
          [-1, 0],
          [0, -1],
        ],
        F = [
          [0, 0],
          [-1, 0],
          [-1, -1],
          [0, -1],
        ],
        Y = [
          [0, -1],
          [0, 0],
          [-1, 0],
          [-1, -1],
        ];
      ((m += B[N][0]), (x += B[N][1]));
      let Z = u(m + F[N][0], x + F[N][1]);
      if (
        (u(m + Y[N][0], x + Y[N][1])
          ? (N = (N + 3) % 4)
          : Z || (N = (N + 1) % 4),
        m === S && x === j)
      )
        break;
    }
    let E = H.map((z) => [
      (z[0] - 4) * 0.012 + t.b[0],
      (z[1] - 4) * 0.012 + t.b[1],
    ]);
    y.pts = pl(E, 0.012);
  }
  return f.filter((y) => y.pts.length >= 3);
}
function ro(e, t) {
  if (e.length < 3) return e;
  let s = e[0],
    n = e[e.length - 1],
    o = ee(n[0] - s[0], n[1] - s[1]) || 1e-9,
    a = 0,
    r = 0;
  for (let i = 1; i < e.length - 1; i++) {
    let h =
      o < 1e-6
        ? ee(e[i][0] - s[0], e[i][1] - s[1])
        : Math.abs(
            (e[i][0] - s[0]) * (n[1] - s[1]) - (e[i][1] - s[1]) * (n[0] - s[0]),
          ) / o;
    h > a && ((a = h), (r = i));
  }
  return a > t
    ? [...ro(e.slice(0, r + 1), t).slice(0, -1), ...ro(e.slice(r), t)]
    : [s, n];
}
function pl(e, t) {
  let s = e.length,
    n = 3,
    o = e.map((i, h) => {
      let f = 0,
        d = 0;
      for (let M = -n; M <= n; M++) {
        let y = e[(h + M + s * 9) % s];
        ((f += y[0]), (d += y[1]));
      }
      return [f / (2 * n + 1), d / (2 * n + 1)];
    }),
    a = s >> 1,
    r = [
      ...ro(o.slice(0, a + 1), t * 0.55).slice(0, -1),
      ...ro([...o.slice(a), o[0]], t * 0.55).slice(0, -1),
    ];
  return r.length > 90 ? r.filter((i, h) => h % 2 === 0) : r;
}
function _i({
  P: e,
  A: t,
  T: s,
  Q: n,
  plan: o,
  cov: a,
  cat: r,
  segsOf: i,
  pend: h,
  boxes: f,
  W: d,
  flipText: M,
  D2: y,
}) {
  let c = [],
    g = [],
    p = [],
    k = 0,
    A = o.h,
    v = Math.min(2.6, A - 0.12),
    u = (I, _, L, R, P, U) => {
      (c.push({ k: I, x: $e(_), y: $e(L), r: $e(R), a: (P || []).map($e) }),
        U && p.push({ m: U, x: _, y: L, s: U === "bed" ? 3 : 2 }));
    },
    m = (I, _, L, R, P) => {
      (c.push({ k: "raw", x: 0, y: 0, r: 0, p: I, flat: !!P }),
        _ && p.push({ m: _, x: L, y: R, s: 2 }));
    },
    x = (I, _) => {
      let L = n.at(I, _);
      return L < 0 || n.solid[L];
    },
    N = (I, _) => {
      let L = n.at(I, _);
      return L < 0 ? 1 : n.reg[L];
    },
    H = (I, _, L, R, P = 6) => {
      let U = 0;
      for (; U < P && !x(I + L * U, _ + R * U);) U += 0.05;
      return U;
    },
    S = (I) => r(I.layer),
    j = (I, _) =>
      a(I, _) ||
      a(I + 0.03, _) ||
      a(I - 0.03, _) ||
      a(I, _ + 0.03) ||
      a(I, _ - 0.03),
    E = e.filter((I) => {
      if (!I.stroke || I.dashed || (I.dash && !S(I).furn)) return !1;
      {
        let U = ao(I.pts),
          J = (U[0] + U[2]) / 2,
          $ = (U[1] + U[3]) / 2;
        if (
          d.some((it) => {
            let at = it.h ? J : $,
              pt = it.h ? $ : J,
              xt = it.h ? U[3] - U[1] : U[2] - U[0];
            return (
              at > it.s0 &&
              at < it.s1 &&
              Math.abs(pt - it.c) < it.t / 2 &&
              xt < it.t + 0.06
            );
          })
        )
          return !1;
      }
      let _ = S(I);
      if (
        _.door ||
        _.dim ||
        _.text ||
        _.grid ||
        _.beam ||
        _.clng ||
        _.stair ||
        _.site ||
        _.win ||
        (_.hatch && !_.furn) ||
        y.some((U) => U.path.includes(I))
      )
        return !1;
      let L = ao(I.pts);
      if (
        L[2] - L[0] > 9 ||
        L[3] - L[1] > 9 ||
        (L[2] - L[0] < 0.004 && L[3] - L[1] < 0.004)
      )
        return !1;
      let R = (I.smp2 = io(I, 0.06));
      return R.filter((U) => j(U[0], U[1])).length / R.length > 0.8
        ? !1
        : R.filter((U) => N(U[0], U[1]) > 1).length / R.length > 0.35;
    });
  E = E.flatMap((I) => {
    if (I.closed || I.curved) return [I];
    let _ = i(I),
      L = _.filter(([R, P]) => ee(P[0] - R[0], P[1] - R[1]) < 3.6);
    return L.length === _.length
      ? [I]
      : L.map(([R, P]) => ({ ...I, pts: [R, P], smp: null }));
  });
  {
    let I = E.filter(($) => $.curved && !$.closed),
      _ = ($) => Math.round($[0] * 200) + "," + Math.round($[1] * 200),
      L = new Map();
    I.forEach(($) => {
      for (let it of [$.pts[0], $.pts[$.pts.length - 1]]) {
        let at = _(it);
        (L.get(at) || L.set(at, []).get(at)).push($);
      }
    });
    let R = new Set(),
      P = [],
      U = ($, it) => {
        for (let at = -1; at <= 1; at++)
          for (let pt = -1; pt <= 1; pt++)
            for (let xt of L.get(
              Math.round($[0] * 200) + at + "," + (Math.round($[1] * 200) + pt),
            ) || [])
              if (xt !== it && !R.has(xt) && xt.layer === it.layer) {
                let vt = xt.pts[0],
                  kt = xt.pts[xt.pts.length - 1];
                if (ee(vt[0] - $[0], vt[1] - $[1]) < 0.004) return [xt, xt.pts];
                if (ee(kt[0] - $[0], kt[1] - $[1]) < 0.004)
                  return [xt, [...xt.pts].reverse()];
              }
        return null;
      },
      J = ($, it) => {
        let at = $[$.length - 2],
          pt = $[$.length - 1],
          xt = it[1],
          vt =
            Math.atan2(xt[1] - pt[1], xt[0] - pt[0]) -
            Math.atan2(pt[1] - at[1], pt[0] - at[0]);
        for (; vt > Math.PI;) vt -= 2 * Math.PI;
        for (; vt < -Math.PI;) vt += 2 * Math.PI;
        return Math.abs(vt);
      };
    for (let $ of I) {
      if (R.has($)) continue;
      R.add($);
      let it = [...$.pts],
        at = 1;
      for (let pt = 0; pt < 80; pt++) {
        let xt = U(it[it.length - 1], $);
        if (!xt || J(it, xt[1]) > 0.6) break;
        (R.add(xt[0]), it.push(...xt[1].slice(1)), at++);
      }
      at > 1
        ? P.push({
            ...$,
            pts: it,
            closed:
              ee(
                it[0][0] - it[it.length - 1][0],
                it[0][1] - it[it.length - 1][1],
              ) < 0.01,
            smp: null,
          })
        : P.push($);
    }
    E = [...E.filter(($) => !($.curved && !$.closed)), ...P];
  }
  for (let I of E) {
    if (I.closed || I.pts.length !== 4) continue;
    let [_, L, R, P] = I.pts,
      U = ee(L[0] - _[0], L[1] - _[1]),
      J = ee(P[0] - R[0], P[1] - R[1]),
      $ = (L[0] - _[0]) / U,
      it = (L[1] - _[1]) / U;
    if (
      Math.abs(U - J) > 0.06 ||
      U < 0.15 ||
      Math.abs($ * (R[0] - L[0]) + it * (R[1] - L[1])) > 0.04
    )
      continue;
    let at = [(_[0] + P[0]) / 2 - $ * 0.12, (_[1] + P[1]) / 2 - it * 0.12];
    (x(...at) ||
      x((_[0] + P[0]) / 2 - $ * 0.03, (_[1] + P[1]) / 2 - it * 0.03)) &&
      (I.closed = !0);
  }
  let z = new Set(),
    B = () => E.filter((I) => !z.has(I)),
    F = (I, _) =>
      d.some((L) => {
        let R = L.h ? I : _,
          P = L.h ? _ : I;
        return R > L.s0 && R < L.s1 && Math.abs(P - L.c) < L.t / 2 + 0.01;
      });
  for (let I of t) {
    if (I.r < 0.9 || I.r > 3 || Math.abs(I.sw) < 2.4) continue;
    let _ = I.path.filter((R) => E.includes(R));
    if (!_.length) continue;
    _.forEach((R) => z.add(R));
    let L = [];
    for (let R = 0; R < 72; R++) {
      let P = (R * Math.PI) / 36,
        U = I.r;
      for (let J = 0.2; J < I.r; J += 0.02)
        if (F(I.c[0] + J * Math.cos(P), I.c[1] + J * Math.sin(P))) {
          U = J - 0.01;
          break;
        }
      L.push([$e(I.c[0] + U * Math.cos(P)), $e(I.c[1] + U * Math.sin(P))]);
    }
    m([["p", L, 0, 0.012, "rug", 0]], null, 0, 0, !0);
  }
  let Y = [];
  {
    let I = [];
    for (let R of B())
      for (let [P, U] of i(R)) {
        let J = Math.abs(P[0] - U[0]),
          $ = Math.abs(P[1] - U[1]);
        J > 0.14 &&
          $ > 0.14 &&
          ee(J, $) > 0.32 &&
          I.push({
            a: P,
            b: U,
            w: J,
            d: $,
            x: (P[0] + U[0]) / 2,
            y: (P[1] + U[1]) / 2,
            s: Math.sign((U[0] - P[0]) * (U[1] - P[1])),
            p: R,
          });
      }
    for (let R = 0; R < I.length; R++)
      for (let P = R + 1; P < I.length; P++) {
        let U = I[R],
          J = I[P];
        if (
          U.s === J.s ||
          ee(U.x - J.x, U.y - J.y) > 0.035 ||
          Math.abs(U.w - J.w) > 0.05 ||
          Math.abs(U.d - J.d) > 0.05
        )
          continue;
        let $ = {
          x: (U.x + J.x) / 2,
          y: (U.y + J.y) / 2,
          w: Math.max(U.w, J.w),
          d: Math.max(U.d, J.d),
        };
        Math.max($.w, $.d) > 5 ||
          Y.some((it) => ee(it.x - $.x, it.y - $.y) < 0.06) ||
          Y.push($);
      }
    let _ = (R, P, U) =>
      Math.abs(P[0] - R.x) < R.w / 2 + U && Math.abs(P[1] - R.y) < R.d / 2 + U;
    E = E.flatMap((R) => {
      if (z.has(R)) return [R];
      let P = Y.filter(($) => R.pts.some((it) => _($, it, 0.03)));
      if (!P.length) return [R];
      let U = R.curved ? null : i(R);
      if (!U)
        return P.some(($) => R.pts.every((it) => _($, it, 0.03))) ? [] : [R];
      let J = U.filter(
        ([$, it]) => !P.some((at) => _(at, $, 0.035) && _(at, it, 0.035)),
      );
      return J.length === U.length
        ? [R]
        : J.map(([$, it]) => ({ ...R, pts: [$, it], closed: !1, smp: null }));
    });
    let L = (R, P, U) => x(R, P) || Y.some((J) => J !== U && _(J, [R, P], 0));
    for (let R of Y) {
      let P = R.w >= R.d,
        U = P ? R.w : R.d,
        J = P ? R.d : R.w;
      if (J > 0.95 && U > 0.95 && U / J < 1.6) {
        o.boxes.push({
          x: R.x - R.w / 2,
          y: R.y - R.d / 2,
          w: R.w,
          d: R.d,
          lo: 0,
          hi: A,
        });
        continue;
      }
      let $ = [[1], [-1]].map(([at]) => {
          let pt = 0,
            xt = 0;
          for (let vt = -0.45; vt <= 0.46; vt += 0.15) {
            let kt = 0.06;
            for (
              ;
              kt < 3 &&
              !L(
                R.x + (P ? vt * U : at * (J / 2 + kt)),
                R.y + (P ? at * (J / 2 + kt) : vt * U),
                R,
              );
            )
              kt += 0.06;
            ((pt += kt), xt++);
          }
          return pt / xt;
        }),
        it = $[0] >= $[1] ? 1 : -1;
      u("cabinet", R.x, R.y, P ? it * 90 : it > 0 ? 0 : 180, [U, J, v]);
    }
  }
  for (let I of B()) {
    let _ = ao(I.pts),
      L = _[2] - _[0],
      R = _[3] - _[1],
      P = [(_[0] + _[2]) / 2, (_[1] + _[3]) / 2];
    ((I.pts.length > 30 &&
      L > 0.2 &&
      L < 2.6 &&
      Math.abs(L - R) < 0.3 * L &&
      (() => {
        let J = 0,
          $ = null;
        for (let at = 1; at < I.pts.length; at++) {
          let pt =
            ee(I.pts[at][0] - P[0], I.pts[at][1] - P[1]) >
            ee(I.pts[at - 1][0] - P[0], I.pts[at - 1][1] - P[1]);
          ($ !== null && pt !== $ && J++, ($ = pt));
        }
        let it = I.pts.map((at) => ee(at[0] - P[0], at[1] - P[1]));
        return J > 14 && Math.min(...it) < 0.72 * Math.max(...it);
      })()) ||
      (S(I).plant && L > 0.2 && R > 0.2 && L < 2.6)) &&
      (z.add(I),
      c.some((J) => J.k === "plant2" && ee(J.x - P[0], J.y - P[1]) < 0.12) ||
        u("plant2", P[0], P[1], 0, [Math.min(1.5, Math.max(L, R))]));
  }
  for (let I of B()) {
    let _ = en(I.pts),
      L = Math.max(_.w, _.d),
      R = Math.min(_.w, _.d);
    if (R > 0.1 || L < 0.45 || L > 3.2 || R < 0.015 || I.pts.length < 4)
      continue;
    let P = _.w > _.d,
      U = [[1], [-1]].map(([$]) =>
        x(
          _.x + (P ? 0 : $ * (R / 2 + 0.08)),
          _.y + (P ? $ * (R / 2 + 0.08) : 0),
        ),
      );
    if (U[0] === U[1]) continue;
    z.add(I);
    let J = U[0] ? -1 : 1;
    Y.some(
      ($) =>
        Math.abs($.x - _.x) < $.w / 2 && Math.abs($.y - _.y) < $.d / 2 + 0.1,
    ) ||
      u(
        S(I).plant ? "greenwall" : "panel",
        _.x,
        _.y,
        P ? J * 90 : J > 0 ? 0 : 180,
        [L, Math.max(0.03, R), Math.min(2.4, A - 0.3)],
      );
  }
  let Z = Di(B()).map((I) => ({ c: I })),
    T = [],
    C = [],
    G = [],
    et = (I) => {
      let _ = qo(I),
        L = en(_);
      return (
        (L.b = ao(_)),
        (L.san = I.filter((R) => S(R).san).length > I.length / 2),
        (L.fur = I.some((R) => S(R).furn)),
        (L.n = I.length),
        L
      );
    },
    nt = (I, _ = 0.35) => {
      let L = null,
        R = 1e9;
      for (let P = 0; P < 4; P++) {
        let U = I.a + (P * Math.PI) / 2,
          J = Math.cos(U),
          $ = Math.sin(U),
          it = P % 2 ? I.d / 2 : I.w / 2,
          at = 0;
        for (; at < _ && !x(I.x + J * (it + at), I.y + $ * (it + at));)
          at += 0.02;
        (at < R - 0.03 || (Math.abs(at - R) <= 0.03 && it < L.half - 0.04)) &&
          ((R = at), (L = { dx: J, dy: $, d: at, half: it, i: P }));
      }
      return R < _ ? L : null;
    },
    Q = (I, _) => (Math.atan2(_, I) * 180) / Math.PI,
    ot = (I, _, L) => {
      if (I.e) {
        let it = Ve(I, [_, L]),
          at = ee(it[0] / (I.w / 2), it[1] / (I.d / 2)),
          pt = at > 1e-6 ? [it[0] / at, it[1] / at] : [0, I.d / 2];
        return {
          in: at < 1,
          d: ee(it[0] - pt[0], it[1] - pt[1]),
          dir: at > 1e-6 ? [-it[0], -it[1]] : [0, -1],
        };
      }
      let R = Ve(I, [_, L]),
        P = Math.abs(R[0]) - I.w / 2,
        U = Math.abs(R[1]) - I.d / 2,
        J = P < 0 && U < 0,
        $ = P > U;
      return {
        in: J,
        d: J ? -Math.max(P, U) : ee(Math.max(0, P), Math.max(0, U)),
        dir: $ ? [-Math.sign(R[0]), 0] : [0, -Math.sign(R[1])],
      };
    },
    q = (I, _, L) => {
      let R = ot(_, I.x, I.y),
        P = Math.cos(_.a),
        U = Math.sin(_.a),
        J = R.dir[0] * P - R.dir[1] * U,
        $ = R.dir[0] * U + R.dir[1] * P,
        it = ee(J, $) || 1;
      ((J /= it), ($ /= it), T.push(I));
      let at =
          Math.abs(J * Math.cos(I.a) + $ * Math.sin(I.a)) * I.w +
          Math.abs(-J * Math.sin(I.a) + $ * Math.cos(I.a)) * I.d,
        pt =
          Math.abs(-$ * Math.cos(I.a) + J * Math.sin(I.a)) * I.w +
          Math.abs($ * Math.sin(I.a) + J * Math.cos(I.a)) * I.d,
        xt = at < 0.3,
        vt = L ? 0.4 : xt ? 0.5 : Math.max(0.36, Math.min(0.6, at)),
        kt = Math.max(0, vt - at) / 2;
      if (I.n >= 10 && Math.max(I.w, I.d) > 0.5) {
        u("task", I.x, I.y, Q(J, $), []);
        return;
      }
      u(
        L ? "stool" : "seat",
        I.x + J * kt,
        I.y + $ * kt,
        Q(J, $),
        L ? [0.46] : [Math.max(0.36, Math.min(0.6, pt)), vt],
      );
    },
    st = (I) =>
      Math.max(I.w, I.d) < 0.82 &&
      Math.min(I.w, I.d) > 0.2 &&
      Math.max(I.w, I.d) > 0.26,
    mt = (I, _) => {
      C.push({ ...I, n: _ });
      let L = I.w,
        R = I.d,
        P = Math.max(L, R);
      if (I.e)
        u(
          "oval",
          I.x,
          I.y,
          (I.a * 180) / Math.PI + 90,
          [L, R, _ || P > 0.95 ? 0.75 : 0.42],
          _ > 1 ? "dining" : null,
        );
      else {
        let U = L >= R,
          J = U ? L : R,
          $ = U ? R : L,
          it = ((I.a + (U ? 0 : Math.PI / 2)) * 180) / Math.PI + 90,
          at = nt(I, 0.3),
          pt = _ && _ <= 3 && ($ < 0.62 || at);
        !_ && P < 1.25 && Math.min(L, R) / P > 0.6
          ? u("square2", I.x, I.y, it, [J, $, 0.4])
          : u(
              pt ? "desk2" : "table",
              I.x,
              I.y,
              pt && at ? Q(-at.dx, -at.dy) : it,
              pt && at
                ? at.i % 2
                  ? [L, R, 0.75]
                  : [R, L, 0.75]
                : [J, $, _ || P > 1.25 ? 0.75 : 0.4],
              _ > 2 ? "dining" : _ ? "desk" : null,
            );
      }
    },
    rt = (I) => {
      if (I.length > 4) return null;
      if (I.length === 1 || I.every((R) => Cn(R))) {
        let R = I.map(Cn)
          .filter(Boolean)
          .sort((P, U) => U.w - P.w)[0];
        if (R) return { ...R, e: !0 };
      }
      let _ = en(qo(I));
      if (
        I.length === 1 &&
        (I[0].closed ||
          ee(
            I[0].pts[0][0] - I[0].pts[I[0].pts.length - 1][0],
            I[0].pts[0][1] - I[0].pts[I[0].pts.length - 1][1],
          ) < 0.02) &&
        ji(I[0].pts) > 0.88 * _.w * _.d
      )
        return { ..._, rect: !0 };
      let L = I.every((R) => !R.curved) ? tn(I) : [];
      return L.length === 1 && L[0].w * L[0].d > 0.9 * _.w * _.d
        ? { ..._, rect: !0 }
        : null;
    };
  {
    let I = Z.map((L) => ({ t: L, o: et(L.c), s: rt(L.c) })),
      _ = new Set();
    for (let L of I.filter(
      (R) =>
        R.s &&
        R.s.w * R.s.d > 0.2 &&
        Math.min(R.s.w, R.s.d) > 0.38 &&
        Math.max(R.s.w, R.s.d) < 4,
    ).sort((R, P) => P.s.w * P.s.d - R.s.w * R.s.d)) {
      if (_.has(L.t)) continue;
      let R = I.filter(
          ($) =>
            $ !== L &&
            !_.has($.t) &&
            st($.o) &&
            $.o.w * $.o.d < 0.6 * L.s.w * L.s.d &&
            (() => {
              let it = ot(L.s, $.o.x, $.o.y);
              return (
                (!it.in && it.d < Math.max($.o.w, $.o.d) / 2 + 0.32) ||
                (it.in && it.d < 0.25)
              );
            })(),
        ),
        P = new Set(
          R.map(($) => {
            let it = Ve(L.s, [$.o.x, $.o.y]);
            return Math.round(
              Math.atan2(it[1] / L.s.d, it[0] / L.s.w) / (Math.PI / 4),
            );
          }),
        );
      if (R.length < 2 || P.size < 2 || (R.length < 3 && L.o.san)) continue;
      let U = n.zone[n.at(L.o.x, L.o.y)],
        J = U >= 0 && n.zones[U] ? n.zones[U].type : "";
      if (!(
        J === "bath" ||
        ((J === "bed" || J === "master") && Math.max(L.s.w, L.s.d) > 1.7)
      )) {
        (_.add(L.t), mt(L.s, R.length));
        for (let $ of R) (_.add($.t), q($.o, L.s, !!($.s && $.s.e)));
      }
    }
    for (let L = Z.length - 1; L >= 0; L--) _.has(Z[L]) && Z.splice(L, 1);
  }
  let lt = 0;
  for (; Z.length && lt++ < 600;) {
    let { c: I, sub: _ } = Z.shift(),
      L = et(I),
      R = Math.max(L.w, L.d),
      P = Math.min(L.w, L.d);
    if (R < 0.1 || R > 8) continue;
    let U = I.every((ut) => !ut.curved);
    if (P < 0.05 && R < 4) continue;
    let J = I.map((ut) => ({ p: ut, e: Cn(ut) })).filter(
        (ut) =>
          ut.e &&
          Math.max(ut.e.w, ut.e.d) > 0.27 &&
          Math.max(ut.e.w, ut.e.d) < 3.2,
      ),
      $ = tn(I).filter(
        (ut) => ut.w > 0.5 && ut.d > 0.28 && ut.w < 5 && ut.d < 1.9,
      ),
      it = !1;
    if (I.length > 1 && !L.san) {
      let ut = null;
      for (let ct of [
        ...J.map((Mt) => ({ ...Mt.e, e: !0, p: Mt.p })),
        ...$.slice(0, 12),
      ]) {
        let Mt = I.flatMap((Ot) => {
            if (Ot === ct.p) return [];
            if (ct.e) return [Ot];
            let te = Ot.curved ? null : i(Ot);
            if (!te) return [Ot];
            let De = te.filter(
              ([Qe, Ue]) =>
                !(
                  ct.on(Qe) &&
                  ct.on(Ue) &&
                  ct.on([(Qe[0] + Ue[0]) / 2, (Qe[1] + Ue[1]) / 2])
                ),
            );
            return De.length === te.length
              ? [Ot]
              : De.map(([Qe, Ue]) => ({
                  ...Ot,
                  pts: [Qe, Ue],
                  closed: !1,
                  smp: null,
                }));
          }),
          wt = Di(Mt),
          Bt = wt.map((Ot) => ({ q: Ot, o: et(Ot) })),
          se = Bt.filter((Ot) => {
            if (
              !st(Ot.o) ||
              Ot.q.length < 1 ||
              qo(Ot.q).length < 4 ||
              Ot.o.w * Ot.o.d > 0.62 * ct.w * ct.d
            )
              return !1;
            let te = ot(ct, Ot.o.x, Ot.o.y);
            return te.d < (te.in ? 0.3 : 0.62) && !(te.in && te.d > 0.3);
          }),
          qt = Bt.filter(
            (Ot) =>
              !se.includes(Ot) &&
              Math.max(Ot.o.w, Ot.o.d) > 0.5 &&
              !(
                Ot.q.every((te) => !te.curved) &&
                Ot.q.reduce((te, De) => te + De.pts.length - 1, 0) < 5
              ),
          ),
          ue = se.filter((Ot) => !ot(ct, Ot.o.x, Ot.o.y).in || ct.e).length;
        if (!ue || ct.w * ct.d < (ct.e ? 0.3 : 0.2)) continue;
        let Pt = ue * 2 - qt.length * 1.5 + (ct.w * ct.d > 0.5 ? 0.6 : 0);
        (!ut || Pt > ut.score) &&
          (ut = { t: ct, S: Bt, ch: se, n: ue, score: Pt });
      }
      if (
        ut &&
        ((ut.n >= 2 && ut.score > 1.5) ||
          (ut.n === 1 &&
            ut.score > 1.4 &&
            !_ &&
            I.length < 200 &&
            Math.min(ut.t.w, ut.t.d) < 1))
      ) {
        let { t: ct, S: Mt, ch: wt } = ut;
        mt(ct, ut.n);
        for (let Bt of Mt)
          wt.includes(Bt)
            ? q(
                Bt.o,
                ct,
                Bt.q.some((se) => {
                  let qt = Cn(se);
                  return qt && qt.w > 0.16 && qt.w < 0.42;
                }) && Math.max(Bt.o.w, Bt.o.d) < 0.5,
              )
            : Math.max(Bt.o.w, Bt.o.d) > 0.3 && Z.push({ c: Bt.q, sub: !0 });
        it = !0;
      }
    }
    if (it) continue;
    let at = nt(L),
      pt = () => {
        let ct = new Uint8Array(576);
        for (let wt of I)
          for (let Bt of io(wt, 0.015)) {
            let se = Ve(L, Bt),
              qt = Math.min(
                23,
                Math.max(0, Math.floor((se[0] / L.w + 0.5) * 24)),
              ),
              ue = Math.min(
                23,
                Math.max(0, Math.floor((se[1] / L.d + 0.5) * 24)),
              );
            ct[ue * 24 + qt] = 1;
          }
        let Mt = (wt) => {
          let Bt = 0;
          for (let se = 0; se < 24; se++)
            for (let qt = 0; qt < 24; qt++)
              ct[se * 24 + qt] && wt(qt / 24, se / 24) && Bt++;
          return Bt;
        };
        return {
          xm: Mt((wt) => wt < 0.35),
          xp: Mt((wt) => wt >= 0.65),
          ym: Mt((wt, Bt) => Bt < 0.35),
          yp: Mt((wt, Bt) => Bt >= 0.65),
        };
      },
      xt = I.map((ut) => ({
        p: ut,
        o: ut.pts.length > 3 ? en(ut.pts) : null,
      })).filter(
        (ut) =>
          ut.o && Math.max(ut.o.w, ut.o.d) < L.w * L.d && ut.p.pts.length > 3,
      ),
      vt = (ut, ct) => {
        let Mt = Math.cos(L.a),
          wt = Math.sin(L.a);
        return Q(ut * Mt - ct * wt, ut * wt + ct * Mt);
      },
      kt = I.some((ut) => {
        if (ut.pts.length < 11) return !1;
        let ct = en(ut.pts);
        return (
          Math.max(ct.w, ct.d) < 0.72 &&
          Math.max(ct.w, ct.d) > 0.25 &&
          Math.min(ct.w, ct.d) > 0.19
        );
      });
    if (
      R < 0.85 &&
      P > 0.28 &&
      P < 0.5 &&
      R > 0.42 &&
      kt &&
      (L.san || (!L.fur && at)) &&
      R / P > 1.15
    ) {
      let ut = L.w > L.d,
        ct = at && (ut ? at.i % 2 === 0 : at.i % 2 === 1) ? at : null,
        Mt = pt(),
        wt = ct
          ? -Math.sign(Ve({ ...L, x: 0, y: 0 }, [ct.dx, ct.dy])[ut ? 0 : 1])
          : ut
            ? Mt.xm > Mt.xp
              ? 1
              : -1
            : Mt.ym > Mt.yp
              ? 1
              : -1,
        Bt = ut ? vt(wt, 0) : vt(0, wt),
        se = (R - 0.68) / 2;
      (u(
        "toilet",
        L.x - Math.cos((Bt * Math.PI) / 180) * se,
        L.y - Math.sin((Bt * Math.PI) / 180) * se,
        Bt,
        [],
      ),
        G.push(L));
      continue;
    }
    let Rt = n.zone[n.at(L.x, L.y)],
      Ft = Rt >= 0 && n.zones[Rt] ? n.zones[Rt].type : "",
      Ut = rt(I);
    if (!L.san && Ft === "bath" && Ut && Ut.e && R > 0.33 && R < 0.75) {
      let ut =
        L.w > L.d
          ? at && at.i % 2 === 0
            ? Q(-at.dx, -at.dy)
            : vt(1, 0)
          : at && at.i % 2
            ? Q(-at.dx, -at.dy)
            : vt(0, 1);
      (u(
        "toilet",
        L.x - Math.cos((ut * Math.PI) / 180) * 0.09,
        L.y - Math.sin((ut * Math.PI) / 180) * 0.09,
        ut,
        [],
      ),
        G.push(L));
      continue;
    }
    if (L.san && R < 1.35 && P > 0.68) {
      (u("shower2", L.x, L.y, at ? Q(-at.dx, -at.dy) : 0, [L.w, L.d]),
        G.push({ ...L, tub: !0 }));
      continue;
    }
    if (L.san && R > 1.3 && R < 2.1 && P > 0.52 && P < 1) {
      (u("tub", L.x, L.y, L.w > L.d ? vt(0, 1) : vt(1, 0), [R, P]),
        G.push({ ...L, tub: !0 }));
      continue;
    }
    if (L.san && R > 0.25 && R < 1.6 && P > 0.2 && P < 0.75) {
      if (P > 0.65 && R < 1.25 && R / P < 1.5) {
        (u("shower2", L.x, L.y, at ? Q(-at.dx, -at.dy) : 0, [L.w, L.d]),
          G.push({ ...L, tub: !0 }));
        continue;
      }
      let ut = at ? [-at.dx, -at.dy] : null,
        ct = L.w > L.d,
        Mt = ut ? Q(ut[0], ut[1]) : ct ? vt(0, 1) : vt(1, 0),
        wt = at ? (at.i % 2 ? [L.w, L.d] : [L.d, L.w]) : [R, P];
      if (!at) {
        let Bt = Math.atan2(0, 1);
      }
      (u(wt[0] > 0.75 ? "vanity2" : "basin2", L.x, L.y, Mt, wt),
        G.push({ ...L, sink: !0 }));
      continue;
    }
    let Et = $.concat(tn(I)).filter(
      (ut) =>
        Math.min(ut.w, ut.d) > 0.75 &&
        Math.max(ut.w, ut.d) > 1.75 &&
        Math.max(ut.w, ut.d) < 2.35 &&
        Math.min(ut.w, ut.d) < 2.25,
    );
    if (R > 1.75 && R < 2.75 && P > 0.78 && P < 2.6 && !L.san) {
      let ut = Et.sort((Mt, wt) => wt.w * wt.d - Mt.w * Mt.d)[0],
        ct =
          ut && ut.w * ut.d > 0.45 * L.w * L.d
            ? ut
            : P > 1.3 && R / P < 1.4 && !J.length
              ? L
              : null;
      if (ct) {
        let Mt = xt
            .filter((Pt) => {
              let Ot = Math.max(Pt.o.w, Pt.o.d),
                te = Math.min(Pt.o.w, Pt.o.d);
              return (
                Ot > 0.28 &&
                Ot < 1.25 &&
                te > 0.16 &&
                te < 0.75 &&
                Pt.o.w * Pt.o.d < 0.35 * ct.w * ct.d
              );
            })
            .map((Pt) => Ve(ct, [Pt.o.x, Pt.o.y])),
          wt = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ]
            .map(([Pt, Ot]) => ({
              u: Pt,
              v: Ot,
              L: Pt ? ct.w : ct.d,
              X: Pt ? ct.d : ct.w,
              n: Mt.filter(
                (te) => (Pt ? (te[0] * Pt) / ct.w : (te[1] * Ot) / ct.d) > 0.2,
              ).length,
            }))
            .filter((Pt) => Pt.L > 1.75 && Pt.X > 0.75),
          Bt = wt.sort((Pt, Ot) => Ot.n - Pt.n || Ot.L - Pt.L)[0],
          se = Bt && Bt.X < 1.15,
          qt = pt(),
          ue = se && !Bt.n;
        if (
          Bt &&
          (Bt.n || (ut && ct.w > 1.3 && ct.d > 1.3 && I.length < 12)) &&
          !ue
        ) {
          let Pt = Bt;
          if (!Bt.n) {
            let Ae = nt({ ...ct });
            if (Ae) {
              let Ws = Ve({ ...ct, x: 0, y: 0 }, [Ae.dx, Ae.dy]);
              Pt =
                wt.find(
                  (Ye) =>
                    Ye.u === Math.round(Ws[0]) && Ye.v === Math.round(Ws[1]),
                ) || Bt;
            }
          }
          let Ot = Math.cos(ct.a),
            te = Math.sin(ct.a),
            De = -(Pt.u * Ot - Pt.v * te),
            Qe = -(Pt.u * te + Pt.v * Ot),
            Ue = Pt.X;
          if (ct === L) {
            let Ae = 0;
            for (let Ws of I)
              for (let [Ye, un] of i(Ws)) {
                let Gs = Ve(ct, Ye),
                  Es = Ve(ct, un),
                  Ts = (dn) => (Pt.u ? -dn[0] * Pt.u : -dn[1] * Pt.v),
                  Ss = ee(Ye[0] - un[0], Ye[1] - un[1]);
                Ts(Gs) > Pt.L / 2 - 0.08 &&
                  Ts(Es) > Pt.L / 2 - 0.08 &&
                  Ss > Ae &&
                  (Ae = Ss);
              }
            Ae > 0.8 && (Ue = Math.min(Ue, Ae));
          }
          u("bed2", ct.x, ct.y, Q(De, Qe), [Ue, Pt.L], "bed");
          continue;
        }
      }
    }
    let zt =
        (I.reduce((ut, ct) => ut + ct.pts.length, 0) < 14 && U) ||
        !!(Ut && Ut.rect),
      Xt = J.length === 1 && I.length <= 2 ? J[0].e : null;
    if (Xt) {
      if (Math.max(Xt.w, Xt.d) < 0.16) continue;
      mt({ ...Xt, e: !0 }, 0);
      continue;
    }
    if (I.length > 1 && J.length && I.length <= 4 && J.length === I.length) {
      for (let ut of J) ut.e.w > 0.2 && mt({ ...ut.e, e: !0 }, 0);
      continue;
    }
    {
      let ut =
          Ft === "kitchen" && I.length < 40
            ? tn(I).filter(
                (Mt) =>
                  Math.min(Mt.w, Mt.d) > 0.44 &&
                  Math.min(Mt.w, Mt.d) < 0.85 &&
                  Math.max(Mt.w, Mt.d) > 0.55,
              )
            : [],
        ct = [];
      for (let Mt of ut)
        ct.some(
          (wt) =>
            Math.abs(Ve(wt, [Mt.x, Mt.y])[0]) < wt.w / 2 &&
            Math.abs(Ve(wt, [Mt.x, Mt.y])[1]) < wt.d / 2,
        ) || ct.push(Mt);
      if (ct.length > 1) {
        for (let Mt of ct) {
          let wt = nt(Mt, 0.25),
            Bt = wt ? Q(-wt.dx, -wt.dy) : (Mt.a * 180) / Math.PI + 90;
          u(
            "counter",
            Mt.x,
            Mt.y,
            Bt,
            wt && wt.i % 2 === 0 ? [Mt.d, Mt.w] : [Mt.w, Mt.d],
          );
        }
        continue;
      }
    }
    if (zt && ((Ut && Ut.rect) || $.length + tn(I).length)) {
      let ut = Ut && Ut.rect ? [Ut] : tn(I),
        ct = ut[0];
      if (
        ut.length > 1 &&
        ut
          .slice(1)
          .some(
            (Ot) =>
              Ot.w * Ot.d > 0.25 * ct.w * ct.d &&
              ee(Ot.x - ct.x, Ot.y - ct.y) > 0.15,
          ) &&
        !at
      ) {
        let Ot = [
          ct,
          ...ut
            .slice(1)
            .filter(
              (te) =>
                te.w * te.d > 0.7 * ct.w * ct.d &&
                ee(te.x - ct.x, te.y - ct.y) > 0.15,
            )
            .slice(0, 1),
        ];
        if (Ot.length === 2) {
          (Ot.forEach((te, De) =>
            u("square2", te.x, te.y, (te.a * 180) / Math.PI + 90, [
              te.w,
              te.d,
              De ? 0.3 : 0.42,
            ]),
          ),
            C.push(...Ot));
          continue;
        }
      }
      let Mt = Math.max(ct.w, ct.d),
        wt = Math.min(ct.w, ct.d),
        Bt = nt(ct, 0.25);
      if (wt < 0.12) continue;
      let se = n.zone[n.at(ct.x, ct.y)],
        qt = se >= 0 && n.zones[se] ? n.zones[se].type : "",
        ue = Bt ? (Bt.i % 2 ? [ct.w, ct.d] : [ct.d, ct.w]) : [Mt, wt],
        Pt = Bt
          ? Q(-Bt.dx, -Bt.dy)
          : ((ct.a + (ct.w >= ct.d ? 0 : Math.PI / 2)) * 180) / Math.PI + 90;
      if (qt === "bath" || (qt === "kitchen" && wt > 0.5)) {
        qt === "bath"
          ? Mt > 1.35 && wt > 0.6
            ? u(
                "tub",
                ct.x,
                ct.y,
                Pt,
                Bt && Bt.i % 2 === (ct.w > ct.d ? 1 : 0) ? [Mt, wt] : [Mt, wt],
              )
            : wt > 0.68
              ? u("shower2", ct.x, ct.y, Pt, [ct.w, ct.d])
              : Mt < 0.75 && wt > 0.32 && wt < 0.5 && Mt > 0.5 && Bt
                ? u("toilet", ct.x, ct.y, Pt, [])
                : u(Mt > 0.75 ? "vanity2" : "basin2", ct.x, ct.y, Pt, ue)
          : u(Bt ? "counter" : "island2", ct.x, ct.y, Pt, ue);
        continue;
      }
      if (qt === "bed" || qt === "master") {
        if (Mt > 1.7 && wt > 0.8) {
          u("bed2", ct.x, ct.y, Pt, Bt ? ue : [wt, Mt], "bed");
          continue;
        }
        if (Mt < 0.62) {
          u("nightstand", ct.x, ct.y, Pt, ue);
          continue;
        }
        if (Bt && wt < 0.75 && ue[0] >= ue[1]) {
          u(
            wt > 0.5 ? "closet" : "dresser",
            ct.x,
            ct.y,
            Pt,
            wt > 0.5 ? [...ue, Math.min(2.35, A - 0.15)] : ue,
          );
          continue;
        }
      }
      if (
        Ut &&
        Ut.rect &&
        I[0].curved &&
        Mt > 1.4 &&
        Mt < 3.4 &&
        wt > 0.7 &&
        wt < 1.2 &&
        qt !== "bed" &&
        qt !== "master"
      ) {
        u("sofa2", ct.x, ct.y, Pt, Bt ? ue : [Mt, wt], "sofa");
        continue;
      }
      if (qt === "living" && Bt && Mt < 1.1 && wt > 0.68) {
        u("sofa2", ct.x, ct.y, Pt, ue);
        continue;
      }
      if (qt === "living" && Mt > 1.5 && wt > 0.7 && wt < 1.15) {
        u("sofa2", ct.x, ct.y, Pt, Bt ? ue : [Mt, wt], "sofa");
        continue;
      }
      if (Bt && wt < 0.62 && Mt > 0.7) {
        u(
          qt === "living"
            ? "dresser"
            : Mt < 1.9 && wt < 0.5
              ? "desk2"
              : "dresser",
          ct.x,
          ct.y,
          Pt,
          qt === "living" || !(Mt < 1.9 && wt < 0.5) ? ue : [...ue, 0.75],
        );
        continue;
      }
      mt(ct, 0);
      continue;
    }
    if (R < 0.16) continue;
    if (
      /office|store/.test(Ft) &&
      U &&
      I.length < 14 &&
      P > 0.33 &&
      P < 0.75 &&
      R > 0.8 &&
      R < 2.4
    ) {
      let ut = L.w >= L.d;
      u(
        "desk2",
        L.x,
        L.y,
        at && (ut ? at.i % 2 : at.i % 2 === 0)
          ? Q(-at.dx, -at.dy)
          : ut
            ? vt(0, 1)
            : vt(1, 0),
        [R, P, 0.74],
      );
      continue;
    }
    let Zt = dl(I, L).sort((ut, ct) => ct.A - ut.A),
      ce = Zt.reduce((ut, ct) => ut + ct.A, 0);
    if (!Zt.length || ce < 0.05) {
      R > 0.5 && k++;
      continue;
    }
    let re = I.map(Cn).find((ut) => ut && ut.w > 0.16 && ut.w < 0.42);
    if (st(L) && (R < 0.56 || (L.n >= 10 && R < 0.82))) {
      let ut = re && R < 0.5,
        ct = pt(),
        Mt;
      if (ut) Mt = Q(re.x - L.x, re.y - L.y);
      else {
        let se = Math.max(ct.xm, ct.xp, ct.ym, ct.yp);
        Mt =
          se === ct.xm
            ? vt(1, 0)
            : se === ct.xp
              ? vt(-1, 0)
              : se === ct.ym
                ? vt(0, 1)
                : vt(0, -1);
      }
      let wt = null,
        Bt = 0.75;
      for (let se of C) {
        let qt = ot(se, L.x, L.y);
        qt.d < Bt && ((Bt = qt.d), (wt = se));
      }
      wt
        ? q(L, wt, ut)
        : u(ut ? "stool" : "seat", L.x, L.y, Mt, ut ? [0.46] : []);
      continue;
    }
    let fe = 0,
      Nt = [],
      xe = R > 1.25,
      ns = xe || c.length % 2 ? "fabric" : "fabric2";
    if (Zt.length === 1 && Zt[0].A > 0.3 && U && R < 3.6) {
      if (R > 1.3 && P > 0.6 && P < 1.15) {
        u(
          "sofa2",
          L.x,
          L.y,
          at ? Q(-at.dx, -at.dy) : L.w > L.d ? vt(0, 1) : vt(1, 0),
          at ? (at.i % 2 ? [L.w, L.d] : [L.d, L.w]) : [R, P],
          "sofa",
        );
        continue;
      }
      mt(L, 0);
      continue;
    }
    for (let ut of Zt.slice(0, 40)) {
      if (ut.A < 0.012) continue;
      let ct = ut.t < 0.33 && ut.L / ut.t > 1.8 && ut.out > 0.24,
        Mt = ct && ut.L < 0.95 && xe;
      Nt.push([
        "p",
        ut.pts.map((wt) => wt.map($e)),
        ct ? 0.06 : 0.08,
        ct
          ? Mt
            ? 0.52
            : 0.68
          : ut.t < 0.26 && ut.A < 0.16 && Zt.length > 3
            ? 0.5
            : 0.34,
        ct || !(ut.t < 0.26 && ut.A < 0.16 && Zt.length > 3)
          ? ns
          : fe++ % 3 === 1 && fe < 6
            ? "accent"
            : ns,
        Math.min(0.05, ut.t * 0.22),
      ]);
    }
    if (Nt.length) {
      if (!Nt.some((ut) => ut[3] > 0.5) && R < 1.2 && Zt.length < 3)
        for (let ut of Nt) ut[3] = 0.4;
      (m(Nt, xe && P > 0.5 ? "sofa" : null, L.x, L.y),
        (c[c.length - 1].c = [$e(L.x), $e(L.y), $e(L.w), $e(L.d)]));
    } else R > 0.5 && k++;
  }
  for (let I of h) {
    let _ = (xt) =>
        e.some(
          (vt) =>
            vt !== I.path[0] &&
            S(vt).door &&
            i(vt).some(([kt, Rt]) => {
              if (ee(Rt[0] - kt[0], Rt[1] - kt[1]) < I.r * 0.6) return !1;
              let Ut = (xt[0] - I.c[0]) / I.r,
                Et = (xt[1] - I.c[1]) / I.r;
              return [kt, Rt].every(
                (zt) =>
                  Math.abs(-(zt[0] - I.c[0]) * Et + (zt[1] - I.c[1]) * Ut) <
                    0.08 &&
                  (zt[0] - I.c[0]) * Ut + (zt[1] - I.c[1]) * Et > -0.1,
              );
            }),
        )
          ? 0
          : 1,
      [L, R] = [I.p0, I.p1]
        .map((xt) => ({ q: xt, w: _(xt) }))
        .sort((xt, vt) => xt.w - vt.w);
    if (!Y.length || N(I.c[0], I.c[1]) < 2) continue;
    let P = R.q,
      U = Math.abs(P[0] - I.c[0]) > Math.abs(P[1] - I.c[1]),
      J = L.q,
      $ = (I.c[0] + J[0]) / 2,
      it = (I.c[1] + J[1]) / 2,
      at = J[0] - I.c[0],
      pt = J[1] - I.c[1];
    u("leaf", $, it, Q(-pt, at), [I.r, 0.04, 2.1]);
  }
  let V = {
    bed: "\u05D0\u05D6\u05D5\u05E8 \u05E9\u05D9\u05E0\u05D4",
    sofa: "\u05E4\u05D9\u05E0\u05EA \u05D9\u05E9\u05D9\u05D1\u05D4",
    dining: "\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05DB\u05DC",
    desk: "\u05E4\u05D9\u05E0\u05EA \u05E2\u05D1\u05D5\u05D3\u05D4",
    entry: "\u05DB\u05E0\u05D9\u05E1\u05D4",
    wash: "\u05D0\u05D6\u05D5\u05E8 \u05DB\u05D9\u05D5\u05E8",
  };
  for (let I of n.rooms) {
    if (I.labels.length && I.labels[0].name) continue;
    let _ = p.filter(($) => N($.x, $.y) === I.reg),
      L = G.filter(($) => N($.x, $.y) === I.reg),
      R = n.zones[I.z0],
      P = R.c;
    if (L.some(($) => !$.sink)) {
      g.push({
        x: P[0],
        y: P[1],
        name: L.some(($) => $.tub)
          ? "\u05D7\u05D3\u05E8 \u05E8\u05D7\u05E6\u05D4"
          : "\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD",
      });
      continue;
    }
    if (L.length && I.area < 9) {
      g.push({ x: P[0], y: P[1], name: V.wash });
      continue;
    }
    if (I.area < 26) {
      let $ = _.find((it) => it.m === "bed");
      g.push({
        x: P[0],
        y: P[1],
        name: $
          ? "\u05D7\u05D3\u05E8 \u05E9\u05D9\u05E0\u05D4"
          : _[0]
            ? {
                sofa: "\u05E1\u05DC\u05D5\u05DF",
                dining: "\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05DB\u05DC",
                desk: "\u05D7\u05D3\u05E8 \u05E2\u05D1\u05D5\u05D3\u05D4",
              }[_[0].m]
            : I.area < 2.2
              ? "\u05D2\u05D5\u05DE\u05D7\u05D4"
              : "\u05D7\u05D3\u05E8",
      });
      continue;
    }
    let U = [];
    for (let $ of _.sort((it, at) => at.s - it.s))
      U.some((it) => ee(it.x - $.x, it.y - $.y) < 2.3) ||
        U.push({ x: $.x, y: $.y, name: V[$.m] });
    let J = {};
    for (let $ of U)
      ((J[$.name] = (J[$.name] || 0) + 1),
        J[$.name] > 1 && ($.name += " " + J[$.name]));
    g.push(
      ...(U.length
        ? U
        : [
            {
              x: P[0],
              y: P[1],
              name: "\u05D7\u05DC\u05DC \u05DE\u05E8\u05DB\u05D6\u05D9",
            },
          ]),
    );
  }
  return { items: c, labels: g, count: c.length, unknown: k };
}
var Ui = {
    t: "\u05D0",
    c: "\u05D1",
    d: "\u05D2",
    s: "\u05D3",
    v: "\u05D4",
    u: "\u05D5",
    z: "\u05D6",
    j: "\u05D7",
    y: "\u05D8",
    h: "\u05D9",
    f: "\u05DB",
    l: "\u05DA",
    k: "\u05DC",
    n: "\u05DE",
    o: "\u05DD",
    b: "\u05E0",
    i: "\u05DF",
    x: "\u05E1",
    g: "\u05E2",
    p: "\u05E4",
    ";": "\u05E3",
    m: "\u05E6",
    ".": "\u05E5",
    e: "\u05E7",
    r: "\u05E8",
    a: "\u05E9",
    ",": "\u05EA",
    "/": ".",
    "'": ",",
    q: "/",
    w: "'",
  },
  lo =
    /משרד|סלון|מטבח|חדר|שינה|שירות|מקלח|אמבט|רחצ|מרפסת|מסדרון|מבואה|כניסה|מחסן|ממ.?ד|הורים|ילדים|אוכל|ישיב|עבודה|ארונות|כביסה|לובי|קבלה|המתנה|תקרה|תקרת|קורה|קורת|גובה|בטון|הנמכ|המנכ|נמוכ|מטבחון|ארכיב|חנות|יחידה|פינת|קנ"מ|מעבר|פטיו|גינה|מדרגות|מעלית/,
  co = (e) => [...e].reverse().join("");
function Gi(e) {
  if (/[\u05d0-\u05ea]/.test(e)) {
    if (lo.test(e)) return e;
    let n = co(e).replace(/\d[\d.,:/]*/g, co);
    return lo.test(n) ? n : e;
  }
  if (!/[a-z]{2}/.test(e) || /[A-Z]{2}/.test(e)) return e;
  let t = [...e]
    .map((n) => Ui[n] ?? n)
    .join("")
    .replace(/\d[\d.,:/]*\d/g, co);
  if (lo.test(t)) return t;
  let s = [...co(e)].map((n) => Ui[n] ?? n).join("");
  return lo.test(s) ? s : e;
}
var Wi = (e) => {
  let t = [...e].sort((s, n) => s - n);
  return t[t.length >> 1] || 0;
};
function $i(e, t) {
  let s = new Map();
  e.forEach((a, r) => {
    if (!a.stroke || a.fill || a.closed || a.pts.length < 2 || t(a.layer))
      return;
    let i = a.layer + "|" + a.sc + "|" + a.lw;
    (s.get(i) || s.set(i, []).get(i)).push(r);
  });
  let n = new Set(),
    o = [];
  for (let a of s.values()) {
    if (a.length < 6) continue;
    let r = a.map((p) => {
        let k = e[p].pts,
          A = 0;
        for (let v = 1; v < k.length; v++)
          A += Math.hypot(k[v][0] - k[v - 1][0], k[v][1] - k[v - 1][1]);
        return { i: p, P: k, l: A };
      }),
      i = Wi(r.map((p) => p.l));
    if (!(i > 0)) continue;
    let h = r.filter((p) => p.l < i * 4 && p.l > 1e-6);
    if (h.length < 6) continue;
    let f = i * 1.3,
      d = f || 1,
      M = new Map(),
      y = (p, k) => Math.floor(p / d) + "," + Math.floor(k / d),
      c = [];
    for (let p of h) {
      let k = p.P,
        A = k.length,
        v = (u, m) => {
          let x = Math.hypot(u[0] - m[0], u[1] - m[1]) || 1;
          return [(u[0] - m[0]) / x, (u[1] - m[1]) / x];
        };
      p.e = [
        { e: p, k: 0, p: k[0], t: v(k[0], k[1]) },
        { e: p, k: 1, p: k[A - 1], t: v(k[A - 1], k[A - 2]) },
      ];
      for (let u of p.e) {
        c.push(u);
        let m = y(...u.p);
        (M.get(m) || M.set(m, []).get(m)).push(u);
      }
    }
    for (let p of c) {
      let k = null,
        A = f,
        v = Math.floor(p.p[0] / d),
        u = Math.floor(p.p[1] / d);
      for (let m = -1; m < 2; m++)
        for (let x = -1; x < 2; x++)
          for (let N of M.get(v + m + "," + (u + x)) || []) {
            if (N.e === p.e) continue;
            let H = N.p[0] - p.p[0],
              S = N.p[1] - p.p[1],
              j = Math.hypot(H, S);
            j >= A ||
              (j > 0.001 * i &&
                (p.t[0] * H + p.t[1] * S < 0.95 * j ||
                  -(N.t[0] * H + N.t[1] * S) < 0.95 * j)) ||
              -(p.t[0] * N.t[0] + p.t[1] * N.t[1]) < 0.9 ||
              ((A = j), (k = N));
          }
      ((p.n = k), (p.g = A));
    }
    let g = new Set();
    for (let p of h) {
      if (g.has(p)) continue;
      let k = (z) => {
        let B = [],
          F = z;
        for (; F.n && F.n.n === F && !g.has(F.n.e);) {
          let Y = F.n.e;
          (g.add(Y),
            B.push({ e: Y, r: F.n.k === 1, g: F.g }),
            (F = Y.e[1 - F.n.k]));
        }
        return B;
      };
      g.add(p);
      let A = k(p.e[1]),
        u = [
          ...k(p.e[0])
            .reverse()
            .map((z) => ({ ...z, r: !z.r })),
          { e: p, r: !1, g: 0 },
          ...A,
        ],
        m = u.filter((z) => z.g > 0.02 * i).length;
      if (u.length < 4 || m < 2) continue;
      {
        let z = u.map((Z) => Z.e.l).sort((Z, T) => Z - T),
          B = z[z.length - 2],
          F = u.filter((Z) => Z.g > 0.02 * i).map((Z) => Z.g),
          Y = Wi(F);
        if (
          z.filter((Z) => (Z > B * 0.6 && Z < B * 1.5) || Z < B * 0.3).length <
            z.length * 0.7 ||
          F.filter((Z) => Math.abs(Z - Y) < Y * 0.5).length < F.length * 0.7
        )
          continue;
      }
      let x = [];
      for (let z of u) {
        let B = z.r ? [...z.e.P].reverse() : z.e.P;
        (x.push(...B), n.add(z.e.i));
      }
      let N = e[p.i],
        H = x[0],
        S = x[x.length - 1],
        j = Math.hypot(S[0] - H[0], S[1] - H[1]),
        E = x.every(
          (z) =>
            Math.abs(
              (z[0] - H[0]) * (S[1] - H[1]) - (z[1] - H[1]) * (S[0] - H[0]),
            ) <
            j * Math.max(j * 0.002, i * 0.05),
        );
      o.push({
        ...N,
        pts: E ? [H, S] : x,
        closed: !1,
        dashed: !0,
        g: "d" + p.i,
      });
    }
  }
  return n.size ? [...e.filter((a, r) => !n.has(r)), ...o] : e;
}
function Vi(e, t, s) {
  let n = (u) =>
      u.beam ||
      u.clng ||
      u.text ||
      u.dim ||
      u.furn ||
      u.san ||
      u.plant ||
      u.win ||
      u.grid ||
      u.door ||
      u.stair,
    o = new Map();
  for (let u of e) {
    let m = t(u.layer);
    if (!(!u.stroke || u.dashed || n(m)))
      for (let [x, N] of s(u)) {
        let H = N[0] - x[0],
          S = N[1] - x[1],
          j = Math.hypot(H, S);
        j < 0.004 ||
          j > 1.1 ||
          ((Math.abs(H) < 0.004 || Math.abs(S) < 0.004) &&
            j > 0.3 &&
            !m.hatch) ||
          (o.get(u.layer) || o.set(u.layer, []).get(u.layer)).push([
            x,
            N,
            Math.round((((Math.atan2(S, H) * 180) / Math.PI + 180) % 180) / 4) %
              45,
          ]);
      }
  }
  let a = [];
  for (let [u, m] of o)
    if (!(m.length < 14)) {
      if (!t(u).hatch) {
        let x = {};
        for (let H of m) x[H[2]] = (x[H[2]] || 0) + 1;
        let N = Object.values(x).sort((H, S) => S - H);
        if (m.length < 40 || (N[0] + (N[1] || 0)) / m.length < 0.75) continue;
      }
      a.push(...m);
    }
  if (!a.length) return [];
  let r = 1e9,
    i = 1e9,
    h = -1e9,
    f = -1e9;
  for (let [u, m] of a)
    ((r = Math.min(r, u[0], m[0])),
      (h = Math.max(h, u[0], m[0])),
      (i = Math.min(i, u[1], m[1])),
      (f = Math.max(f, u[1], m[1])));
  let d = Math.max(0.02, (h - r) / 3600, (f - i) / 3600),
    M = Math.ceil((h - r) / d) + 8,
    y = Math.ceil((f - i) / d) + 8,
    c = new Uint8Array(M * y),
    g = Math.max(1, Math.round(0.04 / d));
  for (let [u, m] of a) {
    let x = Math.max(1, Math.ceil(Math.hypot(m[0] - u[0], m[1] - u[1]) / d));
    for (let N = 0; N <= x; N++) {
      let H = Math.round((u[0] + ((m[0] - u[0]) * N) / x - r) / d) + 4,
        S = Math.round((u[1] + ((m[1] - u[1]) * N) / x - i) / d) + 4;
      for (let j = -g; j <= g; j++)
        for (let E = -g; E <= g; E++) {
          let z = (S + j) * M + H + E;
          H + E >= 0 && H + E < M && z >= 0 && z < c.length && (c[z] = 1);
        }
    }
  }
  let p = (u, m) => {
      let x = Math.round((u - r) / d) + 4,
        N = Math.round((m - i) / d) + 4;
      return x >= 0 && N >= 0 && x < M && N < y && c[N * M + x] === 1;
    },
    k = { h: [], v: [] };
  for (let u of e) {
    let m = t(u.layer);
    if (!(
      !u.stroke ||
      u.dashed ||
      m.text ||
      m.dim ||
      m.furn ||
      m.san ||
      m.plant ||
      m.grid ||
      m.hatch
    ))
      for (let [x, N] of s(u))
        Math.abs(x[1] - N[1]) < 0.006 && Math.abs(x[0] - N[0]) > 0.1
          ? k.h.push({
              c: (x[1] + N[1]) / 2,
              s: Math.min(x[0], N[0]),
              e: Math.max(x[0], N[0]),
            })
          : Math.abs(x[0] - N[0]) < 0.006 &&
            Math.abs(x[1] - N[1]) > 0.1 &&
            k.v.push({
              c: (x[0] + N[0]) / 2,
              s: Math.min(x[1], N[1]),
              e: Math.max(x[1], N[1]),
            });
  }
  let A = [];
  for (let u of [!0, !1]) {
    let m = (u ? k.h : k.v)
        .filter((E) => {
          let z = 0;
          for (let B = 0; B < 7; B++) {
            let F = E.s + ((E.e - E.s) * (B + 0.5)) / 7;
            (u
              ? p(F, E.c + 0.03) || p(F, E.c - 0.03)
              : p(E.c + 0.03, F) || p(E.c - 0.03, F)) && z++;
          }
          return z > 0;
        })
        .sort((E, z) => E.c - z.c),
      x = (u ? k.v : k.h).map((E) => E.c),
      N = u ? p : (E, z) => p(z, E),
      H = a.map(([E, z]) =>
        u
          ? [(E[0] + z[0]) / 2, (E[1] + z[1]) / 2]
          : [(E[1] + z[1]) / 2, (E[0] + z[0]) / 2],
      ),
      S = (E, z, B, F) => {
        let Y = 0,
          Z = Math.max(3, (z - E) * (F - B) * 25);
        for (let T of H)
          if (
            T[0] > E &&
            T[0] < z &&
            T[1] > B + 0.008 &&
            T[1] < F - 0.008 &&
            ++Y >= Z
          )
            return !0;
        return !1;
      },
      j = (E) => {
        let z = E,
          B = 0.075;
        for (let F of x)
          Math.abs(F - E) < B && ((B = Math.abs(F - E)), (z = F));
        return z;
      };
    for (let E = 0; E < m.length; E++)
      for (let z = E + 1; z < m.length && m[z].c - m[E].c < 0.8; z++) {
        let B = m[z].c - m[E].c,
          F = Math.max(m[E].s, m[z].s),
          Y = Math.min(m[E].e, m[z].e);
        if (B < 0.045 || Y - F < 0.08) continue;
        let Z = Math.max(2, Math.round((Y - F) / 0.05)),
          T = Math.max(1, Math.round((B - 0.04) / 0.03)),
          C = null;
        for (let G = 0; G <= Z; G++) {
          let et = F + ((Y - F) * (G + 0.5)) / Z,
            nt = 0;
          if (G < Z)
            for (let ot = 0; ot < T; ot++)
              N(et, m[E].c + (B * (ot + 0.5)) / T) && nt++;
          let Q = G < Z && nt >= T * 0.85;
          if (
            (Q && C == null && (C = et - ((Y - F) * 0.5) / Z), !Q && C != null)
          ) {
            let ot = Math.min(Y, et - ((Y - F) * 0.5) / Z),
              q = (I) => {
                let _ = 0;
                for (let L = 0; L < T; L++)
                  N(I, m[E].c + (B * (L + 0.5)) / T) && _++;
                return _ >= T * 0.85;
              },
              st = (I, _) => {
                let L = 0;
                for (; L < 0.85 && q(I + _ * (L + 0.02));) L += 0.02;
                return L > 0.05 && L < 0.8 ? I + _ * Math.max(0, L - 0.02) : I;
              },
              mt = st(C, -1),
              rt = st(ot, 1),
              lt = j(mt),
              V = j(rt);
            ((C = null),
              V - lt > 0.08 &&
                S(lt, V, m[E].c, m[z].c) &&
                A.push(u ? [lt, m[E].c, V, m[z].c] : [m[E].c, lt, m[z].c, V]));
          }
        }
      }
  }
  A.sort(
    (u, m) => (m[2] - m[0]) * (m[3] - m[1]) - (u[2] - u[0]) * (u[3] - u[1]),
  );
  let v = [];
  for (let u of A)
    v.some(
      (m) =>
        u[0] > m[0] - 0.01 &&
        u[1] > m[1] - 0.01 &&
        u[2] < m[2] + 0.01 &&
        u[3] < m[3] + 0.01,
    ) || v.push(u);
  return v;
}
function ml(e) {
  let t = 0,
    s = 0;
  for (let [n, o] of e) {
    let a = Math.hypot(o[0] - n[0], o[1] - n[1]);
    if (a < 0.15) continue;
    t += a;
    let r = (o[0] - n[0]) / a,
      i = (o[1] - n[1]) / a;
    for (let [h, f] of e) {
      let d = Math.hypot(f[0] - h[0], f[1] - h[1]);
      if (d < 0.1 || Math.abs((f[0] - h[0]) * i - (f[1] - h[1]) * r) > d * 0.03)
        continue;
      let M = Math.abs(-(h[0] - n[0]) * i + (h[1] - n[1]) * r);
      if (M < 0.055 || M > 0.27) continue;
      let y = (h[0] - n[0]) * r + (h[1] - n[1]) * i,
        c = (f[0] - n[0]) * r + (f[1] - n[1]) * i;
      if (Math.min(a, Math.max(y, c)) - Math.max(0, Math.min(y, c)) > a * 0.5) {
        s += a;
        break;
      }
    }
  }
  return t > 0 && s > t * 0.5;
}
function Xi(e, t, s, n, o) {
  let a = e
      .filter((c) => c.stroke && o(c) && c.pts.length < 6)
      .map((c) => [
        (c.pts[0][0] + c.pts[c.pts.length - 1][0]) / 2,
        (c.pts[0][1] + c.pts[c.pts.length - 1][1]) / 2,
      ]),
    r = e.filter((c) => c.stroke && s(c) && !c.dashed),
    i = r.map((c) => {
      let g = 1e9,
        p = 1e9,
        k = -1e9,
        A = -1e9;
      for (let v of c.pts)
        ((g = Math.min(g, v[0])),
          (p = Math.min(p, v[1])),
          (k = Math.max(k, v[0])),
          (A = Math.max(A, v[1])));
      return [g, p, k, A];
    }),
    h = r.map((c, g) => g),
    f = (c) => {
      for (; h[c] !== c;) c = h[c] = h[h[c]];
      return c;
    },
    d = (c, g, p) => {
      let k = p[0] - g[0],
        A = p[1] - g[1],
        v = k * k + A * A || 1e-9,
        u = Math.max(
          0,
          Math.min(1, ((c[0] - g[0]) * k + (c[1] - g[1]) * A) / v),
        );
      return Math.hypot(c[0] - g[0] - k * u, c[1] - g[1] - A * u) < 0.13;
    };
  if (r.length > 2500) return 0;
  for (let c = 0; c < r.length; c++)
    for (let g = c + 1; g < r.length; g++) {
      if (f(c) === f(g)) continue;
      let p = i[c],
        k = i[g];
      if (
        p[0] > k[2] + 0.13 ||
        k[0] > p[2] + 0.13 ||
        p[1] > k[3] + 0.13 ||
        k[1] > p[3] + 0.13
      )
        continue;
      let A = n(r[c]),
        v = n(r[g]);
      A.some((u) =>
        v.some(
          (m) =>
            d(u[0], ...m) || d(u[1], ...m) || d(m[0], ...u) || d(m[1], ...u),
        ),
      ) && (h[f(c)] = f(g));
    }
  let M = new Map();
  r.forEach((c, g) => {
    let p = f(g),
      k = M.get(p) || { l: [], b: [1e9, 1e9, -1e9, -1e9] };
    k.l.push(c);
    let A = i[g];
    ((k.b = [
      Math.min(k.b[0], A[0]),
      Math.min(k.b[1], A[1]),
      Math.max(k.b[2], A[2]),
      Math.max(k.b[3], A[3]),
    ]),
      M.set(p, k));
  });
  let y = 0;
  for (let c of M.values()) {
    let g = c.b[2] - c.b[0],
      p = c.b[3] - c.b[1];
    if (Math.max(g, p) > 2.6 || M.size < 2) continue;
    {
      let A = 0;
      for (let v of a)
        if (
          v[0] > c.b[0] &&
          v[0] < c.b[2] &&
          v[1] > c.b[1] &&
          v[1] < c.b[3] &&
          ++A > 3
        )
          break;
      if (A > 3) continue;
    }
    if (
      t.some(
        (A) => A.cx > c.b[0] && A.cx < c.b[2] && A.cy > c.b[1] && A.cy < c.b[3],
      ) &&
      Math.min(g, p) < 0.5
    ) {
      for (let A of c.l) A.gone = !0;
      y++;
    } else if (
      Math.min(g, p) > 0.36 &&
      c.l.length < 40 &&
      (c.l.some((A) => {
        let v = A.pts[0],
          u = A.pts[A.pts.length - 1];
        if (
          A.pts.length < 4 ||
          (!A.closed && Math.hypot(v[0] - u[0], v[1] - u[1]) > 0.02)
        )
          return !1;
        let m = A.pts.map((j) => j[0]),
          x = A.pts.map((j) => j[1]),
          N = Math.max(...m) - Math.min(...m),
          H = Math.max(...x) - Math.min(...x),
          S = 0;
        for (let j = 0, E = A.pts.length - 1; j < A.pts.length; E = j++)
          S += A.pts[E][0] * A.pts[j][1] - A.pts[j][0] * A.pts[E][1];
        return (
          Math.min(N, H) > 0.42 &&
          Math.max(N, H) < 2.2 &&
          Math.abs(S / 2) > 0.8 * N * H
        );
      }) ||
        !ml(c.l.flatMap(n)))
    ) {
      for (let A of c.l) A.layer = "FURN-loose";
      y++;
    }
  }
  return y;
}
var bl = {
    wall: /wall|קיר|muro\b|\bmur\b|wand|beton|concrete|masonry|בטון|בלוק|גבס|gypsum/i,
    col: /col[su]|-cols?\b|\bcols?\b|עמוד|pillar/i,
    door: /door|דלת/i,
    win: /glaz|wind(?!er)|-win\b|\bwin\b|חלונ?|curt|זיגוג|vitr|store.?front|אלומיניום/i,
    dim: /dim|מידות|מידה/i,
    text: /text|txt|anno|iden|note|טקסט|symb|title|legend|טבלה|leader/i,
    hatch: /patt?\b|hatch|-pat|מילוי/i,
    grid: /grid|axis|axes|צירים/i,
    beam: /beam|fstn|קורה|קורות|girder/i,
    clng: /clng|ceil|תקרה|light|elec|חשמל|תאורה/i,
    san: /sanr|sanit|plumb|fixt|כלים|סניט|אינסטל|toilet|bath/i,
    plant: /plnt|plant|tree|צמח|עצים/i,
    furn: /furn|ריהוט|רהוט|equip|casework|carpent|millwork|נגר/i,
    stair: /stair|strs|מדרג/i,
    site: /site|pave|prop|slab|area|footprint|courtyard|גבול|frame|vport|viewport|מסגרת/i,
  },
  yl = {},
  Qi = (e) =>
    Object.fromEntries(Object.entries(bl).map(([t, s]) => [t, s.test(e)])),
  Gt = (e) =>
    (yl[e] ||= (() => {
      let t = String(e || ""),
        s = t.split(/\$\d+\$|\|/).pop(),
        n = Qi(s);
      if (s !== t) {
        let o = Qi(t.slice(0, t.length - s.length));
        (Object.values(n).some(Boolean) ||
          ((n = o), (n.hatch = n.dim = n.text = !1)),
          o.win && ((n.win = !0), (n.wall = n.col = n.furn = !1)));
      }
      return n;
    })()),
  zn = (e) => {
    let t = 1e18,
      s = 1e18,
      n = -1e18,
      o = -1e18;
    for (let a of e)
      (a[0] < t && (t = a[0]),
        a[0] > n && (n = a[0]),
        a[1] < s && (s = a[1]),
        a[1] > o && (o = a[1]));
    return [t, s, n, o];
  },
  sn = (e) => {
    let t = 0;
    for (let s = 0, n = e.length - 1; s < e.length; n = s++)
      t += e[n][0] * e[s][1] - e[s][0] * e[n][1];
    return t / 2;
  },
  Rn = (e) =>
    e.reduce(
      (t, s, n) =>
        t +
        Math.hypot(
          s[0] - e[(n + 1) % e.length][0],
          s[1] - e[(n + 1) % e.length][1],
        ),
      0,
    ),
  ze = (e) => {
    let t = [];
    for (let s = 1; s < e.pts.length; s++) t.push([e.pts[s - 1], e.pts[s]]);
    return (
      e.closed &&
        e.pts.length > 2 &&
        t.push([e.pts[e.pts.length - 1], e.pts[0]]),
      t
    );
  };
function Yi(e) {
  let t = 0,
    s = 0,
    n = e.length;
  for (let A of e) ((t += A[0]), (s += A[1]));
  ((t /= n), (s /= n));
  let o = 0,
    a = 0,
    r = 0,
    i = 0,
    h = 0;
  for (let A of e) {
    let v = A[0] - t,
      u = A[1] - s,
      m = v * v + u * u;
    ((o += v * v),
      (a += u * u),
      (r += v * u),
      (i += (v * m) / 2),
      (h += (u * m) / 2));
  }
  let f = o * a - r * r;
  if (Math.abs(f) < 1e-12) return null;
  let d = (i * a - h * r) / f,
    M = (h * o - i * r) / f,
    y = [t + d, s + M],
    c = 0;
  for (let A of e) c += Math.hypot(A[0] - y[0], A[1] - y[1]);
  c /= n;
  let g = 0,
    p = 0,
    k = 0;
  for (let A of e)
    g = Math.max(g, Math.abs(Math.hypot(A[0] - y[0], A[1] - y[1]) - c));
  for (let A = 1; A < n; A++) {
    let v =
      Math.atan2(e[A][1] - y[1], e[A][0] - y[0]) -
      Math.atan2(e[A - 1][1] - y[1], e[A - 1][0] - y[0]);
    for (; v > Math.PI;) v -= 2 * Math.PI;
    for (; v < -Math.PI;) v += 2 * Math.PI;
    ((p += v), (k = Math.max(k, Math.abs(v))));
  }
  return { c: y, r: c, e: g, sw: p, st: k };
}
function Zi(e) {
  let t = [],
    s = null,
    n = () => {
      if (s && s.pts.length >= 5) {
        let o = Yi(s.pts);
        o &&
          o.e < o.r * 0.025 &&
          o.st < 0.75 &&
          t.push({
            ...o,
            p0: s.pts[0],
            p1: s.pts[s.pts.length - 1],
            layer: s.layer,
            path: s.src,
          });
      }
      s = null;
    };
  for (let o of e)
    if (o.stroke) {
      if (o.pts.length >= 5) {
        if (
          (n(),
          (s = { pts: o.pts, layer: o.layer, src: [o] }),
          o.closed && o.pts.length > 5 && (s.pts = [...o.pts, o.pts[0]]),
          n(),
          !t.length || t[t.length - 1].path[0] !== o)
        )
          for (let [a, r] of [
            [1, 0],
            [2, 0],
            [0, 1],
            [0, 2],
          ]) {
            let i = o.pts.slice(a, o.pts.length - r);
            if (i.length < 6) continue;
            let h = Yi(i);
            if (h && h.e < h.r * 0.012 && h.st < 0.75 && Math.abs(h.sw) > 0.7) {
              t.push({
                ...h,
                p0: i[0],
                p1: i[i.length - 1],
                layer: o.layer,
                path: [o],
              });
              break;
            }
          }
        continue;
      }
      if (o.pts.length === 2) {
        let a = s && s.pts[s.pts.length - 1];
        s &&
        s.layer === o.layer &&
        Math.hypot(a[0] - o.pts[0][0], a[1] - o.pts[0][1]) <
          0.001 * (1 + Math.abs(a[0]))
          ? (s.pts.push(o.pts[1]), s.src.push(o))
          : (n(), (s = { pts: [...o.pts], layer: o.layer, src: [o] }));
      } else n();
    }
  return (n(), t);
}
function qi(e, t) {
  let s = e.texts
      .map((c) => ({
        t: c,
        m: c.s.replace(",", ".").match(/^(\d{1,5}(?:\.\d+)?)$/),
      }))
      .filter((c) => c.m)
      .map((c) => ({ ...c.t, v: +c.m[1] }))
      .filter((c) => c.v > 0),
    n = e.paths.some((c) => Gt(c.layer).dim),
    o = [];
  for (let c of e.paths)
    if (c.stroke && (!n || Gt(c.layer).dim))
      for (let [g, p] of ze(c)) {
        let k = Math.hypot(p[0] - g[0], p[1] - g[1]);
        k > (e.w || 1e3) * 0.002 &&
          o.push({
            a: g,
            b: p,
            l: k,
            ux: (p[0] - g[0]) / k,
            uy: (p[1] - g[1]) / k,
          });
      }
  let a = [];
  for (let c of s) {
    let g = 0;
    for (let p of o) {
      if (Math.abs(p.ux * c.uy - p.uy * c.ux) > 0.02) continue;
      let k = c.cx - p.a[0],
        A = c.cy - p.a[1],
        v = k * p.ux + A * p.uy;
      if (
        !(
          Math.abs(-k * p.uy + A * p.ux) > c.h * 2.3 ||
          v < -c.h * 2.5 ||
          v > p.l + c.h * 2.5
        ) &&
        (a.push({
          q: c,
          v: c.v,
          l: p.l,
          off: Math.abs(v - p.l / 2) / p.l,
          s: p,
        }),
        ++g > 7)
      )
        break;
    }
  }
  let r = null,
    i = (c, g) => {
      let p = new Map();
      for (let A of a) {
        let v = Math.abs(A.l - c * A.v - g);
        v < 0.25 + 0.004 * A.l &&
          (!p.has(A.q) || v < p.get(A.q).e) &&
          p.set(A.q, { c: A, e: v });
      }
      let k = new Set([...p.values()].map((A) => A.c.v));
      return { a: c, b: g, hit: p, n: p.size, u: k.size };
    },
    h = new Set(a.map((c) => c.q)).size,
    f = Math.min(a.length, 260),
    d = (c, g) => {
      if (!(c > 0)) return;
      let p = i(c, g);
      (!r || p.u * 3 + p.n > r.u * 3 + r.n + (g ? 0.5 : 0)) && (r = p);
    };
  for (let c = 0; c < f; c++) {
    d(a[c].l / a[c].v, 0);
    for (let g = c + 1; g < f; g++) {
      let p = a[c].v - a[g].v;
      if (Math.abs(p) < 0.2 * Math.max(a[c].v, a[g].v) || a[c].q === a[g].q)
        continue;
      let k = (a[c].l - a[g].l) / p,
        A = a[c].l - k * a[c].v;
      k <= 0 ||
        A < -0.5 ||
        A > 24 ||
        (f > 120 && (c * 7 + g) % Math.ceil(f / 90)) ||
        d(k, A);
    }
  }
  if (r && r.u >= 2)
    for (let c = 0; c < 3; c++) {
      let g = [...r.hit.values()].map((S) => S.c),
        p = 0,
        k = 0,
        A = 0,
        v = 0;
      for (let S of g)
        ((p += S.v), (k += S.l), (A += S.v * S.v), (v += S.v * S.l));
      let u = g.length,
        m = u * A - p * p;
      if (Math.abs(m) < 1e-9) break;
      let x = r.b ? (u * v - p * k) / m : v / A,
        N = r.b ? (k - x * p) / u : 0,
        H = i(x, N);
      H.n >= r.n && (r = H);
    }
  else r = null;
  let M = t
      .filter(
        (c) =>
          Math.abs(Math.abs(c.sw) - Math.PI / 2) < 0.35 &&
          (!e.paths.some((g) => Gt(g.layer).door) || Gt(c.layer).door),
      )
      .map((c) => c.r)
      .sort((c, g) => c - g),
    y = M[M.length >> 1];
  if (r) {
    let c = [...r.hit.values()].map((v) => v.c.v).sort((v, u) => v - u),
      g = c[c.length - 1],
      p = c[c.length >> 1],
      k = 0,
      A = -1;
    for (let v of [0.01, 0.001, 1]) {
      let u = v / r.a,
        m = 0;
      (y && y * u > 0.5 && y * u < 1.5 && (m += 3),
        g * v > 2 && g * v < 90 && (m += 1.5),
        p * v > 0.15 && p * v < 25 && (m += 1),
        e.w && u / 35278e-8 > 15 && u / 35278e-8 < 520 && (m += 1),
        v === 1 && c.every((x) => Number.isInteger(x) && x > 30) && (m -= 3),
        m > A && ((A = m), (k = u)));
    }
    return {
      k,
      from: "dims",
      n: r.n,
      tot: h,
      unit: k * r.a,
      miss: [...new Set(a.map((v) => v.q))]
        .filter((v) => !r.hit.has(v))
        .map((v) => v.v),
    };
  }
  for (let c of e.texts) {
    let g =
      c.s.match(/1\s*[:/]\s*(\d{2,3})\b/) ||
      (/^\d{2,3}:1$/.test(c.s)
        ? [0, [...c.s.split(":")[0]].reverse().join("")]
        : null);
    if (g && e.w && +g[1] >= 20 && +g[1] <= 500) {
      let p = 35278e-8 * +g[1];
      if (!y || (y * p > 0.55 && y * p < 1.3))
        return { k: p, from: "page", n: 0, tot: h };
    }
  }
  return y ? { k: 0.82 / y, from: "door", n: 0, tot: h } : null;
}
function gl(e, t) {
  let s = new Set(
    t.rooms
      .filter((c) => c.area >= 1 || c.labels.some((g) => g.name))
      .map((c) => c.reg),
  );
  if (s.size < 2) return !1;
  let n = JSON.stringify([e.walls, e.ops, e.boxes]),
    o = t.rooms.filter((c) => s.has(c.reg)).reduce((c, g) => c + g.area, 0),
    a = (c, g) => {
      let p = t.at(c, g);
      return p >= 0 && s.has(t.reg[p]);
    },
    r = !1,
    i = (c) => {
      let g = Math.hypot(c.x2 - c.x1, c.y2 - c.y1);
      return { L: g, ux: (c.x2 - c.x1) / g, uy: (c.y2 - c.y1) / g };
    },
    h = [];
  for (let c of e.walls) {
    let { L: g, ux: p, uy: k } = i(c),
      A = 1e9,
      v = -1e9;
    for (let N = 0.02; N < g; N += 0.04)
      for (let H of [1, -1])
        for (let S of [1.2, 2.4]) {
          let j = H * (c.t / 2 + t.c * S);
          a(c.x1 + p * N - k * j, c.y1 + k * N + p * j) &&
            ((A = Math.min(A, N)), (v = Math.max(v, N)));
        }
    if (v < A) {
      r = !0;
      continue;
    }
    let u = (N, H) => {
        let S = N + H * 0.2;
        for (let j of e.walls) {
          if (j === c) continue;
          let E = i(j);
          if (Math.abs(E.ux * p + E.uy * k) > 0.3) continue;
          let z = (j.x1 - c.x1) * p + (j.y1 - c.y1) * k,
            B = Math.abs(-(j.x1 - c.x1) * k + (j.y1 - c.y1) * p);
          if ((z - N) * H > -0.1 && (z - N) * H < 1.05) {
            let F = [c.x1 + p * z, c.y1 + k * z],
              Y = (F[0] - j.x1) * E.ux + (F[1] - j.y1) * E.uy;
            if (Y > -0.3 && Y < E.L + 0.3) {
              S = z;
              break;
            }
          }
        }
        return S;
      },
      m = 0,
      x = g;
    if (
      (A > 0.45 && (m = Math.max(0, u(A, -1))),
      v < g - 0.45 && (x = Math.min(g, u(v, 1))),
      m > 0.05 || x < g - 0.05)
    ) {
      r = !0;
      for (let S of e.ops)
        if (S.w === c.id) {
          let j = Math.max(S.p - S.len / 2, m + 0.06),
            E = Math.min(S.p + S.len / 2, x - 0.06);
          ((S.p < m - 0.02 && S.type.endsWith("door")) ||
          E - j < Math.min(0.35, S.len * 0.5)
            ? (S.gone = !0)
            : (j > S.p - S.len / 2 + 0.01 || E < S.p + S.len / 2 - 0.01) &&
              ((S.p = (j + E) / 2), (S.len = E - j)),
            (S.p -= m));
        }
      let N = c.x1,
        H = c.y1;
      ((c.x1 = N + p * m),
        (c.y1 = H + k * m),
        (c.x2 = N + p * x),
        (c.y2 = H + k * x));
    }
    h.push(c);
  }
  let f = (e.boxes || []).filter((c) => {
    if (c.lo > 0.1) return !0;
    let g = 8;
    for (let p = 0; p <= g; p++)
      for (let k of [0.08, 0.16])
        if (
          a(c.x + (c.w * p) / g, c.y - k) ||
          a(c.x + (c.w * p) / g, c.y + c.d + k) ||
          a(c.x - k, c.y + (c.d * p) / g) ||
          a(c.x + c.w + k, c.y + (c.d * p) / g)
        )
          return c.w * c.d > 0.012;
    return !1;
  });
  if ((f.length < (e.boxes || []).length && (r = !0), !r)) return !1;
  let d = new Set(h.map((c) => c.id));
  ((e.walls = h),
    (e.ops = e.ops.filter((c) => d.has(c.w) && !c.gone)),
    (e.boxes = f));
  let M = Je(e),
    y = M.rooms
      .filter((c) => c.area >= 1 || c.labels.some((g) => g.name))
      .reduce((c, g) => c + g.area, 0);
  if (Math.abs(y - o) > 0.03 * o + 0.3) {
    let [c, g, p] = JSON.parse(n);
    return (
      (e.walls = c),
      (e.ops = g.map((k) => (delete k.gone, k))),
      (e.boxes = p),
      !1
    );
  }
  return !0;
}
function Ji(e, t, s) {
  if (!s.map || s.map.th) return null;
  let { k: n, O: o } = s.map,
    a = s.scale.unit || (s.scale.from === "units" ? s.vunit : 0) || 0.01,
    r = t.walls.map((f) => {
      let d = Math.hypot(f.x2 - f.x1, f.y2 - f.y1) || 1,
        M = (f.x2 - f.x1) / d,
        y = (f.y2 - f.y1) / d;
      return { w: f, L: d, ux: M, uy: y };
    }),
    i = (f, d, M, y) => {
      let c = 1e9;
      for (let { w: g, L: p, ux: k, uy: A } of r)
        for (let v of [1, -1]) {
          let u = -A * v,
            m = k * v,
            x = M * u + y * m;
          if (Math.abs(x) < 0.9) continue;
          let N =
            ((g.x1 + (u * g.t) / 2 - f) * u + (g.y1 + (m * g.t) / 2 - d) * m) /
            x;
          if (N < 0) continue;
          let H = (f + M * N - g.x1) * k + (d + y * N - g.y1) * A;
          H > -0.12 && H < p + 0.12 && (c = Math.min(c, N));
        }
      for (let g of t.boxes || [])
        if (!(g.lo > 0.1)) {
          if (Math.abs(M) > 0.9 && d > g.y && d < g.y + g.d) {
            let p = ((M > 0 ? g.x : g.x + g.w) - f) / M;
            p > 0 && (c = Math.min(c, p));
          }
          if (Math.abs(y) > 0.9 && f > g.x && f < g.x + g.w) {
            let p = ((y > 0 ? g.y : g.y + g.d) - d) / y;
            p > 0 && (c = Math.min(c, p));
          }
        }
      return c;
    },
    h = [];
  for (let f of e.texts) {
    let d = f.s.replace(",", ".").match(/^\d{1,5}(\.\d+)?$/);
    if (!d) continue;
    let M = +d[0] * a;
    if (M < 0.6 || M > 30) continue;
    let y = f.cx * n - o[0],
      c = f.cy * n - o[1],
      g = i(y, c, f.ux, f.uy) + i(y, c, -f.ux, -f.uy);
    g < 60 && h.push({ v: M, L: g });
  }
  return h;
}
function wallShare(n, r) {
  let a = n.paths.filter((s) => s.stroke && !s.dashed && Gt(s.layer).wall && !Gt(s.layer).hatch);
  if (a.length < 8 || !r.report.map) return 1;
  let k = r.report.map.k,
    L = a.reduce((s, o) => s + ze(o).reduce((u, [p, q]) => u + Math.hypot(p[0] - q[0], p[1] - q[1]), 0), 0) * k;
  return (2 * r.plan.walls.reduce((s, o) => s + Math.hypot(o.x2 - o.x1, o.y2 - o.y1), 0)) / (L || 1);
}
function Jo(e, t = {}) {
  let s, err;
  try {
    s = Ki(e, t);
  } catch (x) {
    err = x;
  }
  if (!t.ras && (!s || !s.report.rooms)) {
    // the vector reading found no closed room: trace the drawn walls as a picture, at the known scale
    let k = t.k || s?.report.scale.k || e.unit;
    try {
      let z = k && Plus.redraw(e, k, Gt),
        o = z && Jo(z, { ...t, k: z.unit, ras: !0 });
      if (o && o.report.rooms > (s?.report.rooms || 0)) {
        ((o.report.scale = { ...(s?.report.scale || { from: "units", n: 0, tot: 0 }), k }), (o.report.ras = !0), (o.report.map = { ...o.report.map, th: 1 }));
        o.plan.h > 4.5 && ((o.plan.h = 2.75), (o.report.h = null));
        return o;
      }
    } catch (x) {
      console.warn("redraw", x);
    }
  }
  if (!s) throw err;
  s.report.share = wallShare(e, s);
  if (s.report.share < 0.55 && e.paths.some((q) => q.fill))
    try {
      let m = { ...e, paths: e.paths.filter((q) => !q.fill) },
        o = Ki(m, t);
      o.report.share = wallShare(m, o);
      if (o.report.share > s.report.share * 1.3 && o.report.rooms >= s.report.rooms) ((s = o), (e = m));
    } catch {}
  let n = Ji(e, s.plan, s.report);
  if (n && s.report.scale.from === "dims" && !t.k) {
    let o = n
        .filter((r) => Math.abs(r.L / r.v - 1) < 0.022 && r.v > 1.2)
        .map((r) => r.L / r.v)
        .sort((r, i) => r - i),
      a = o[o.length >> 1];
    if (o.length > 4 && Math.abs(a - 1) > 0.0012) {
      let r = Ki(e, { ...t, k: s.report.scale.k / a }),
        i = Ji(e, r.plan, r.report),
        h = (f) => f.filter((d) => Math.abs(d.L - d.v) < 0.015).length;
      r.report.rooms >= s.report.rooms && h(i) > h(n) && ((s = r), (n = i));
    }
  }
  return (
    n &&
      (s.report.fit = [
        n.filter((o) => Math.abs(o.L - o.v) < 0.015).length,
        n.length,
      ]),
    s
  );
}
function Ki(e, t) {
  e = {
    ...e,
    texts: e.texts.map((l) => {
      let b = Gi(l.s);
      return b === l.s ? l : { ...l, s: b };
    }),
    paths: $i(e.paths, (l) => {
      let b = Gt(l);
      return b.text || b.dim || b.hatch || b.wall;
    }),
  };
  let s = { notes: [], layers: new Set(e.paths.map((l) => l.layer)).size },
    n = Zi(e.paths),
    o = e.unit ? { k: e.unit, from: "units", n: 0, tot: 0 } : qi(e, n);
  if (e.unit) {
    let l = qi({ ...e, w: 0 }, n);
    l &&
      l.from === "dims" &&
      ((s.dims = [l.n, l.tot]),
      ((e.guessed && l.n >= 3) ||
        (Math.abs(l.k / e.unit - 1) > 0.02 &&
          l.n >= 4 &&
          l.k / e.unit > 1.5)) &&
        (o = l));
  }
  (o || (o = { k: e.w ? 0.01764 : 1, from: "guess", n: 0, tot: 0 }),
    t.k && (o = { ...o, k: t.k }),
    (s.scale = o),
    (s.map = null),
    o.from === "dims" && (s.dims = [o.n, o.tot]));
  let a = o.k,
    r = (l) => [l[0] * a, l[1] * a],
    i = e.paths.map((l) => ({ ...l, pts: l.pts.map(r), src: l })),
    h = e.texts.map((l) => ({
      ...l,
      x: l.x * a,
      y: l.y * a,
      cx: l.cx * a,
      cy: l.cy * a,
      h: l.h * a,
      w: l.w * a,
    })),
    f = i.some((l) => Gt(l.layer).wall),
    d = (l) => /^(25[0-5]|24\d),(25[0-5]|24\d),(25[0-5]|24\d)$/.test(l),
    M = (l) => (2 * Math.abs(sn(l.pts))) / (Rn(l.pts) || 1),
    y = (l) => {
      let b = Gt(l.layer);
      return (b.wall || b.col) && !b.text && !b.dim && !b.furn;
    },
    c = (l) => {
      let b = new Map();
      for (let w of l) {
        let O = b.get(w.g) || [];
        (O.push(w), b.set(w.g, O));
      }
      return [...b.values()];
    },
    g = i.filter((l) => l.fill && !d(l.fc) && Math.abs(sn(l.pts)) > 4e-4),
    p = (l) => Math.abs(sn(l.pts)) > 0.012 && M(l) > 0.018 && M(l) < 0.42;
  if (f) g = g.filter((l) => y(l) && (p(l) || Gt(l.layer).col || M(l) < 0.3));
  else {
    let l = {};
    for (let b of g.filter(p)) (l[b.layer + b.fc] ||= []).push(b);
    g = Object.values(l)
      .filter(
        (b) =>
          b.length >= 3 && b.reduce((w, O) => w + Math.abs(sn(O.pts)), 0) > 0.5,
      )
      .flat();
  }
  let k = "fill",
    A = (l) => l.reduce((b, w) => b + Math.abs(sn(w.pts)), 0);
  if (A(g) < 0.8) {
    let l = i.filter(
      (b) =>
        b.stroke &&
        (b.closed ||
          Math.hypot(
            b.pts[0][0] - b.pts[b.pts.length - 1][0],
            b.pts[0][1] - b.pts[b.pts.length - 1][1],
          ) < 0.01) &&
        b.pts.length > 3 &&
        (!f || y(b)) &&
        p(b),
    );
    f && A(l) > 0.8 ? ((g = l), (k = "outline")) : ((g = []), (k = "lines"));
  }
  let v = {},
    u = g.length ? g : i.filter((l) => l.stroke && (!f || y(l)));
  for (let l of u)
    for (let [b, w] of ze(l)) {
      let O = Math.hypot(w[0] - b[0], w[1] - b[1]);
      if (O < 0.25) continue;
      let W = (Math.atan2(w[1] - b[1], w[0] - b[0]) * 180) / Math.PI;
      W = ((W % 90) + 90) % 90;
      let D = (Math.round(W * 2) / 2) % 90;
      ((v[D] ||= [0, 0]),
        (v[D][0] += O),
        (v[D][1] += O * (W > 89.7 ? W - 90 : W)));
    }
  let m = Object.values(v).sort((l, b) => b[0] - l[0])[0],
    x = m ? m[1] / m[0] : 0;
  if ((x > 45 && (x -= 90), Math.abs(x) < 0.12 && (x = 0), x)) {
    let l = Math.cos((-x * Math.PI) / 180),
      b = Math.sin((-x * Math.PI) / 180),
      w = (O) => [O[0] * l - O[1] * b, O[0] * b + O[1] * l];
    for (let O of i) O.pts = O.pts.map(w);
    for (let O of h)
      (([O.x, O.y] = w([O.x, O.y])),
        ([O.cx, O.cy] = w([O.cx, O.cy])),
        ([O.ux, O.uy] = w([O.ux, O.uy])));
    s.turn = x;
  }
  (f &&
    (s.loose = Xi(
      i,
      h,
      (l) => y(l) && !Gt(l.layer).hatch,
      ze,
      (l) => Gt(l.layer).hatch,
    )),
    (i = i.filter((l) => !l.gone)),
    s.loose && (g = g.filter((l) => !/^FURN-loose/.test(l.layer) && !l.gone)));
  {
    let l = Vi(i, Gt, ze);
    ((s.hatch = l.length),
      (l.reduce((b, w) => b + (w[2] - w[0]) * (w[3] - w[1]), 0) > 0.8 ||
        (l.length && k === "fill")) &&
        (k !== "fill" && (g = []),
        (k = "fill"),
        l.forEach((b, w) => {
          let O = {
            fill: !0,
            stroke: !1,
            fc: "0,0,0",
            layer: "A-WALL",
            g: "hatch" + w,
            pts: [
              [b[0], b[1]],
              [b[2], b[1]],
              [b[2], b[3]],
              [b[0], b[3]],
            ],
            closed: !0,
          };
          (g.push(O), i.push(O));
        })));
  }
  let N = (
      g.length
        ? [
            ...g,
            ...i.filter(
              (l) =>
                l.stroke &&
                !l.dashed &&
                (Gt(l.layer).win ||
                  Gt(l.layer).door ||
                  (f && y(l) && !Gt(l.layer).hatch)) &&
                Rn(l.pts) < 60 &&
                Rn(l.pts) > 0.45,
            ),
          ]
        : i.filter((l) => l.stroke && (!f || y(l)) && !Gt(l.layer).hatch)
    ).map((l) => ({ p: l, b: zn(l.pts) })),
    H = N.map((l, b) => b),
    S = (l) => {
      for (; H[l] !== l;) l = H[l] = H[H[l]];
      return l;
    },
    j = 1.6;
  if ((N.sort((l, b) => l.b[0] - b.b[0]), N.length < 9e3))
    for (let l = 0; l < N.length; l++)
      for (let b = l + 1; b < N.length; b++) {
        let w = N[l].b,
          O = N[b].b;
        if (O[0] - j > w[2]) break;
        w[0] - j < O[2] &&
          O[0] - j < w[2] &&
          w[1] - j < O[3] &&
          O[1] - j < w[3] &&
          (H[S(l)] = S(b));
      }
  let E = {};
  N.forEach((l, b) => {
    let w = (E[S(b)] ||= { b: [1e9, 1e9, -1e9, -1e9], n: 0, s: 0 });
    ((w.b = [
      Math.min(w.b[0], l.b[0]),
      Math.min(w.b[1], l.b[1]),
      Math.max(w.b[2], l.b[2]),
      Math.max(w.b[3], l.b[3]),
    ]),
      w.n++,
      (w.s += g.length
        ? l.p.fill
          ? Math.abs(sn(l.p.pts))
          : y(l.p)
            ? Rn(l.p.pts) * 0.02
            : 0
        : Rn(l.p.pts) * 0.1));
  });
  let z = Object.values(E).sort((l, b) => b.s - l.s)[0];
  if (!z) throw new Error("no-walls");
  s.others = Object.values(E).filter((l) => l !== z && l.s > z.s * 0.3).length;
  let B = [z.b[0] - 2.2, z.b[1] - 2.2, z.b[2] + 2.2, z.b[3] + 2.2],
    F = [z.b[0], z.b[1]],
    Y = (l) =>
      (l[0] + l[2]) / 2 > B[0] &&
      (l[0] + l[2]) / 2 < B[2] &&
      (l[1] + l[3]) / 2 > B[1] &&
      (l[1] + l[3]) / 2 < B[3];
  ((i = i.filter((l) => Y(zn(l.pts)))), (g = g.filter((l) => Y(zn(l.pts)))));
  for (let l of i) l.pts = l.pts.map((b) => [b[0] - F[0], b[1] - F[1]]);
  h = h.filter(
    (l) =>
      l.cx > B[0] - 1 && l.cx < B[2] + 1 && l.cy > B[1] - 1 && l.cy < B[3] + 1,
  );
  for (let l of h)
    ((l.x -= F[0]), (l.y -= F[1]), (l.cx -= F[0]), (l.cy -= F[1]));
  ((s.map = { k: a, th: x, O: F }), (n = Zi(i)));
  let Z = (l) =>
      ze(l).every(
        ([b, w]) =>
          Math.abs(b[0] - w[0]) < 0.004 || Math.abs(b[1] - w[1]) < 0.004,
      ),
    T = [],
    C = [],
    G = (l) => {
      let b = 0,
        w = [];
      for (let O of [!0, !1]) {
        let W = l.filter((D) => D.h === O).sort((D, K) => D.c - K.c);
        for (let D = 0; D < W.length; D++) {
          let K = [[W[D].s, W[D].e]];
          for (
            let X = D + 1;
            X < W.length && W[X].c - W[D].c < 0.46 && K.length;
            X++
          ) {
            let ht = W[X].c - W[D].c,
              yt = [];
            for (let [dt, bt] of K) {
              let At = Math.max(dt, W[X].s),
                St = Math.min(bt, W[X].e);
              St - At > 0.02
                ? (ht > 0.045 &&
                    St - At > Math.max(0.14, ht * 0.7) &&
                    (w.push({ h: O, c0: W[D].c, c1: W[X].c, a: At, b: St }),
                    St - At > 0.8 && (b += St - At)),
                  At - dt > 0.02 && yt.push([dt, At]),
                  bt - St > 0.02 && yt.push([St, bt]))
                : yt.push([dt, bt]);
            }
            K = yt;
          }
        }
      }
      return { n: b, g: w };
    },
    et = (l) =>
      ze(l)
        .map(([b, w]) =>
          Math.abs(b[1] - w[1]) < 0.004
            ? {
                h: !0,
                c: (b[1] + w[1]) / 2,
                s: Math.min(b[0], w[0]),
                e: Math.max(b[0], w[0]),
              }
            : Math.abs(b[0] - w[0]) < 0.004
              ? {
                  h: !1,
                  c: (b[0] + w[0]) / 2,
                  s: Math.min(b[1], w[1]),
                  e: Math.max(b[1], w[1]),
                }
              : null,
        )
        .filter((b) => b && b.e - b.s > 0.015),
    nt = (l) =>
      ze(l)
        .map(([b, w]) => {
          let O = Math.abs(b[0] - w[0]),
            W = Math.abs(b[1] - w[1]);
          return W < Math.max(0.004, Math.min(0.03, O * 0.015))
            ? {
                h: !0,
                c: (b[1] + w[1]) / 2,
                s: Math.min(b[0], w[0]),
                e: Math.max(b[0], w[0]),
              }
            : O < Math.max(0.004, Math.min(0.03, W * 0.015))
              ? {
                  h: !1,
                  c: (b[0] + w[0]) / 2,
                  s: Math.min(b[1], w[1]),
                  e: Math.max(b[1], w[1]),
                }
              : null;
        })
        .filter((b) => b && b.e - b.s > 0.015),
    Q = null;
  if (k === "lines" && !f) {
    let l = {};
    for (let O of i) {
      let W = Gt(O.layer);
      !O.stroke ||
        W.dim ||
        W.text ||
        W.hatch ||
        W.furn ||
        W.san ||
        W.plant ||
        W.grid ||
        W.win ||
        W.door ||
        (l[[O.layer, O.sc, O.lw.toFixed(2)].join("|")] ||= []).push(O);
    }
    let b = Object.values(l)
        .map((O) => ({
          l: O,
          lw: O[0].lw,
          n: O.length < 6e3 ? G(O.flatMap(et)).n : 0,
        }))
        .sort((O, W) => W.n - O.n),
      w = b[0];
    if (w && w.n > 4) {
      let O = b.filter((W) => W.n > w.n * 0.4).sort((W, D) => D.lw - W.lw)[0];
      Q = new Set(
        b
          .filter((W) => W === O || (W.lw >= O.lw && W.n > 1))
          .flatMap((W) => W.l),
      );
    }
  }
  if (k === "lines") {
    for (let l of i)
      if (
        l.stroke &&
        (Q ? Q.has(l) : !f || y(l)) &&
        !Gt(l.layer).hatch &&
        !Gt(l.layer).dim &&
        !Gt(l.layer).text
      )
        for (let b of ze(l)) T.push(b);
  }
  let ot = g.filter(
      (l) =>
        l.pts.length === 3 ||
        (l.pts.length === 4 &&
          Math.hypot(l.pts[0][0] - l.pts[3][0], l.pts[0][1] - l.pts[3][1]) <
            1e-6),
    ),
    q = g.filter((l) => !ot.includes(l)),
    st = [];
  {
    let l = new Map();
    for (let b of ot) {
      let w = zn(b.pts),
        O = w.map((D) => Math.round(D * 250)).join(),
        W = l.get(O);
      W
        ? W.done ||
          ((W.done = !0),
          st.push({
            g: "q" + st.length,
            pts: [
              [w[0], w[1]],
              [w[2], w[1]],
              [w[2], w[3]],
              [w[0], w[3]],
            ],
          }))
        : l.set(O, { t: b });
    }
    for (let b of l.values()) b.done || q.push(b.t);
  }
  let mt = c([...q, ...st]),
    rt = [],
    lt = [],
    V = [];
  for (let l of mt)
    if (l.every(Z)) {
      rt.push(l);
      for (let b of l) for (let w of b.pts) (lt.push(w[0]), V.push(w[1]));
    } else C.push(...l);
  let I = (l) => {
      l.sort((D, K) => D - K);
      let b = [],
        w = 0,
        O = 0,
        W = -1e9;
      for (let D of l)
        (D - W > 0.004 && O && (b.push(w / O), (w = O = 0)),
          (w += D),
          O++,
          (W = D));
      return (O && b.push(w / O), b);
    },
    _ = [],
    L = [],
    R = 0,
    P = 0,
    U = new Uint8Array(0),
    J = (l, b) => {
      let w = 0,
        O = l.length - 1;
      if (b < l[0] || b >= l[O]) return -1;
      for (; O - w > 1;) {
        let W = (w + O) >> 1;
        l[W] <= b ? (w = W) : (O = W);
      }
      return w;
    },
    $ = (l, b) => {
      let w = J(_, l),
        O = J(L, b);
      return w >= 0 && O >= 0 && U[O * R + w] === 1;
    },
    it = (l, b, w) => {
      let O = !1;
      for (let W of l) {
        let D = W.pts;
        for (let K = 0, X = D.length - 1; K < D.length; X = K++)
          D[K][1] > w != D[X][1] > w &&
            b <
              ((D[X][0] - D[K][0]) * (w - D[K][1])) / (D[X][1] - D[K][1]) +
                D[K][0] &&
            (O = !O);
      }
      return O;
    },
    at = () => {
      ((_ = I(lt)),
        (L = I(V)),
        (R = _.length - 1),
        (P = L.length - 1),
        (U = new Uint8Array(Math.max(0, R * P))));
    },
    pt = [];
  if (k === "fill" && f) {
    let l = i
      .filter((b) => b.stroke && y(b) && !Gt(b.layer).hatch && !b.dashed)
      .flatMap(nt);
    if (
      (l.length > 1 &&
        l.length < 9e3 &&
        (pt = G(l).g.filter((b) => b.c1 - b.c0 < 0.34 && b.b - b.a > 0.09)),
      pt.length)
    ) {
      let b = i
          .filter((X) => X.stroke && !Gt(X.layer).hatch)
          .flatMap(ze)
          .filter(
            ([X, ht]) =>
              Math.abs(X[0] - ht[0]) > 0.05 && Math.abs(X[1] - ht[1]) > 0.05,
          ),
        w = new Set(g.map((X) => X.layer)),
        O = i.filter((X) => X.stroke && y(X) && w.has(X.layer)).flatMap(et),
        W = new Map();
      for (let [X, ht] of Object.entries(
        i
          .filter(
            (yt) => yt.stroke && y(yt) && !Gt(yt.layer).hatch && !yt.dashed,
          )
          .reduce((yt, dt) => ((yt[dt.layer] ||= []).push(dt), yt), {}),
      )) {
        let yt = {};
        for (let dt of G(ht.flatMap(et)).g) {
          let bt = Math.round((dt.c1 - dt.c0) * 100);
          bt > 4 && bt < 26 && (yt[bt] = (yt[bt] || 0) + dt.b - dt.a);
        }
        for (let dt in yt) {
          let bt = (yt[dt] || 0) + (yt[+dt - 1] || 0) + (yt[+dt + 1] || 0);
          bt > 5 &&
            (W.set(+dt, bt),
            dt > 6 && dt < 17 && !w.has(X) && (s.part ||= new Set()).add(X));
        }
      }
      ((s.usual = [...W.keys()]),
        (pt = pt.filter((X) => {
          let ht = (X.a + X.b) / 2,
            yt = X.b - X.a,
            dt = (St) =>
              X.h
                ? St[1] > X.c0 - 0.03 &&
                  St[1] < X.c1 + 0.03 &&
                  St[0] > X.a - 0.06 &&
                  St[0] < X.b + 0.06
                : St[0] > X.c0 - 0.03 &&
                  St[0] < X.c1 + 0.03 &&
                  St[1] > X.a - 0.06 &&
                  St[1] < X.b + 0.06,
            bt = (St) =>
              X.h
                ? St[1] > X.c0 - 0.03 && St[1] < X.c1 + 0.03
                : St[0] > X.c0 - 0.03 && St[0] < X.c1 + 0.03;
          return b.some(([St, It]) => {
            let Jt = X.h ? St[0] : St[1],
              ne = X.h ? It[0] : It[1];
            return (
              bt(St) &&
              bt(It) &&
              Math.abs(X.h ? St[1] - It[1] : St[0] - It[0]) >
                (X.c1 - X.c0) * 0.6 &&
              Math.min(X.b, Math.max(Jt, ne)) -
                Math.max(X.a, Math.min(Jt, ne)) >
                yt * 0.45
            );
          })
            ? !1
            : O.some(
                (St) =>
                  St.h === X.h &&
                  (Math.abs(St.c - X.c0) < 0.006 ||
                    Math.abs(St.c - X.c1) < 0.006) &&
                  St.s < ht &&
                  St.e > ht,
              ) ||
                (W.has(Math.round((X.c1 - X.c0) * 100)) && yt > 0.1) ||
                (X.c1 - X.c0 < 0.17 && yt > 0.8);
        })));
      let D = [],
        K = (X, ht, yt, dt) =>
          l.some(
            (bt) =>
              bt.h === X &&
              Math.abs(bt.c - ht) < 0.012 &&
              bt.s < yt + 0.02 &&
              bt.e > dt - 0.02,
          );
      for (let X of pt)
        for (let ht of pt)
          X !== ht &&
            X.h === ht.h &&
            Math.abs(X.c0 - ht.c0) < 0.03 &&
            Math.abs(X.c1 - ht.c1) < 0.03 &&
            ht.a - X.b > 0.004 &&
            ht.a - X.b < 0.6 &&
            (K(X.h, X.c0, X.b, ht.a) || K(X.h, X.c1, X.b, ht.a)) &&
            D.push({ ...X, a: X.b, b: ht.a });
      for (let X of pt)
        for (let [ht, yt] of [
          [X.a, -1],
          [X.b, 1],
        ]) {
          let dt = (X.c0 + X.c1) / 2,
            bt = l
              .filter(
                (At) =>
                  At.h !== X.h &&
                  (At.c - ht) * yt > 0.03 &&
                  (At.c - ht) * yt < 0.3 &&
                  At.s < dt &&
                  At.e > dt &&
                  At.e - At.s < 0.75,
              )
              .sort((At, St) => (At.c - St.c) * yt)[0];
          bt &&
            D.push({
              h: !X.h,
              c0: Math.min(ht, bt.c),
              c1: Math.max(ht, bt.c),
              a: Math.min(bt.s, X.c0),
              b: Math.max(bt.e, X.c1),
            });
        }
      pt.push(...D);
    }
    for (let b of pt)
      b.h
        ? (V.push(b.c0, b.c1), lt.push(b.a, b.b))
        : (lt.push(b.c0, b.c1), V.push(b.a, b.b));
  }
  if (rt.length) {
    at();
    for (let l of rt) {
      let b = zn(l.flatMap((w) => w.pts));
      for (let w = 0; w < P; w++) {
        let O = (L[w] + L[w + 1]) / 2;
        if (!(O < b[1] || O > b[3]))
          for (let W = 0; W < R; W++) {
            let D = (_[W] + _[W + 1]) / 2;
            D > b[0] &&
              D < b[2] &&
              !U[w * R + W] &&
              it(l, D, O) &&
              (U[w * R + W] = 1);
          }
      }
    }
  }
  if (pt.length) {
    let l = U.slice(),
      b = (w, O) => {
        let W = J(_, w),
          D = J(L, O);
        return W >= 0 && D >= 0 && l[D * R + W] === 1;
      };
    for (let w of pt) {
      let O = (w.c0 + w.c1) / 2,
        W = 5,
        D = 0,
        K = 0;
      for (let bt = 0; bt < W; bt++) {
        let At = w.a + ((w.b - w.a) * (bt + 0.5)) / W,
          St = (It) => (w.h ? b(At, It) : b(It, At));
        (St(O) && D++, St(w.c0 - 0.012) && St(w.c1 + 0.012) && K++);
      }
      if (D > 3 || K > 1) continue;
      s.thin = (s.thin || 0) + 1;
      let [X, ht, yt, dt] = w.h
        ? [w.a, w.b, w.c0, w.c1]
        : [w.c0, w.c1, w.a, w.b];
      for (let bt = Math.max(0, J(L, yt) - 1); bt < P && L[bt] < dt; bt++) {
        let At = (L[bt] + L[bt + 1]) / 2;
        if (!(At < yt || At > dt))
          for (let St = Math.max(0, J(_, X) - 1); St < R && _[St] < ht; St++) {
            let It = (_[St] + _[St + 1]) / 2;
            It > X && It < ht && (U[bt * R + St] = 1);
          }
      }
    }
  }
  let xt = null;
  if (k === "lines") {
    let l = T.map(([w, O]) =>
      Math.abs(w[1] - O[1]) < 0.004
        ? {
            h: !0,
            c: (w[1] + O[1]) / 2,
            s: Math.min(w[0], O[0]),
            e: Math.max(w[0], O[0]),
          }
        : Math.abs(w[0] - O[0]) < 0.004
          ? {
              h: !1,
              c: (w[0] + O[0]) / 2,
              s: Math.min(w[1], O[1]),
              e: Math.max(w[1], O[1]),
            }
          : null,
    ).filter((w) => w && w.e - w.s > 0.015);
    for (let w of l)
      w.h ? (V.push(w.c), lt.push(w.s, w.e)) : (lt.push(w.c), V.push(w.s, w.e));
    if (l.length > 5) {
      at();
      let w = new Uint8Array((R + 1) * (P + 1)),
        O = new Uint8Array((R + 1) * (P + 1)),
        W = (X, ht) => {
          let yt = 0,
            dt = 1e9,
            bt = Math.max(0, J(X, ht) - 1);
          for (let At = bt; At < Math.min(X.length, bt + 4); At++)
            Math.abs(X[At] - ht) < dt &&
              ((dt = Math.abs(X[At] - ht)), (yt = At));
          return (ht >= X[X.length - 1] - 0.005 && (yt = X.length - 1), yt);
        };
      for (let X of l)
        if (X.h) {
          let ht = W(L, X.c);
          for (let yt = W(_, X.s); yt < W(_, X.e); yt++)
            w[ht * (R + 1) + yt] = 1;
        } else {
          let ht = W(_, X.c);
          for (let yt = W(L, X.s); yt < W(L, X.e); yt++)
            O[yt * (R + 1) + ht] = 1;
        }
      let D = new Int32Array(R * P).fill(-1),
        K = 0;
      for (let X = 0; X < R * P; X++) {
        if (D[X] >= 0) continue;
        let ht = [X],
          yt = [];
        D[X] = K;
        let dt = 0,
          bt = 0,
          At = !1;
        for (; ht.length;) {
          let It = ht.pop(),
            Jt = It % R,
            ne = (It / R) | 0,
            Pe = _[Jt + 1] - _[Jt],
            de = L[ne + 1] - L[ne];
          (yt.push(It), (dt += Pe * de));
          for (let [Cs, Ze, Wt, Qt] of [
            [w[ne * (R + 1) + Jt], ne > 0, -R, Pe],
            [w[(ne + 1) * (R + 1) + Jt], ne < P - 1, R, Pe],
            [O[ne * (R + 1) + Jt], Jt > 0, -1, de],
            [O[ne * (R + 1) + Jt + 1], Jt < R - 1, 1, de],
          ]) {
            if (Cs) {
              bt += Qt;
              continue;
            }
            if (!Ze) {
              At = !0;
              continue;
            }
            D[It + Wt] < 0 && ((D[It + Wt] = K), ht.push(It + Wt));
          }
        }
        let St = (2 * dt) / (bt || 1);
        if (!At && St > 0.02 && St < 0.42) {
          let It = 1e9;
          for (let Jt of yt) U[Jt] = 2;
          if (St > 0.02) for (let Jt of yt) U[Jt] = 1;
        }
        K++;
      }
    }
    if (l.length > 5)
      for (let w of G(l).g) {
        let [O, W, D, K] = w.h
          ? [w.a, w.b, w.c0, w.c1]
          : [w.c0, w.c1, w.a, w.b];
        for (let X = Math.max(0, J(L, D) - 1); X < P && L[X] < K; X++) {
          let ht = (L[X] + L[X + 1]) / 2;
          if (!(ht < D || ht > K))
            for (let yt = Math.max(0, J(_, O) - 1); yt < R && _[yt] < W; yt++) {
              let dt = (_[yt] + _[yt + 1]) / 2;
              dt > O && dt < W && (U[X * R + yt] = 1);
            }
        }
      }
    let b = 0;
    for (let w = 0; w < P; w++)
      for (let O = 0; O < R; O++)
        U[w * R + O] && (b += (_[O + 1] - _[O]) * (L[w + 1] - L[w]));
    if (b < 0.8) {
      let w = [...new Set(i.map((K) => K.layer))],
        O = new Set(
          f
            ? w.filter((K) => Gt(K).wall)
            : w.filter((K) => {
                let X = Gt(K);
                return !(
                  X.dim ||
                  X.text ||
                  X.hatch ||
                  X.furn ||
                  X.san ||
                  X.plant ||
                  X.grid ||
                  X.door ||
                  X.win
                );
              }),
        ),
        W = {
          segs: i
            .filter((K) => K.stroke)
            .flatMap((K) =>
              ze(K).map(([X, ht]) => ({
                a: X,
                b: ht,
                layer: K.layer,
                blk: "",
              })),
            ),
          arcs: n.map((K) => ({
            c: K.c,
            r: K.r,
            sw: (Math.abs(K.sw) * 180) / Math.PI,
            p0: K.p0,
            p1: K.p1,
            layer: K.layer,
          })),
          texts: [],
          ins: [],
        };
      if (
        ((xt = _o(W, [...O], t.name || "")),
        (k = xt.single ? "single" : "pairs"),
        xt.walls.length < 3)
      )
        throw new Error("no-walls");
      let D = xt.off || [0, 0];
      for (let K of xt.walls)
        ((K.x1 += D[0]), (K.x2 += D[0]), (K.y1 += D[1]), (K.y2 += D[1]));
    }
  }
  s.mode = k;
  for (let l = 0; l < 2; l++)
    for (let [b, w, O, W] of [
      [P, R, _, (D, K) => D * R + K],
      [R, P, L, (D, K) => K * R + D],
    ])
      for (let D = 0; D < b; D++)
        for (let K = 0; K < w;) {
          if (U[W(D, K)]) {
            K++;
            continue;
          }
          let X = K;
          for (; X < w && !U[W(D, X)];) X++;
          if (K > 0 && X < w && O[X] - O[K] < 0.03)
            for (let ht = K; ht < X; ht++) U[W(D, ht)] = 1;
          K = X;
        }
  let vt = new Map(),
    kt = (l, b, w, O) => {
      let W = [l, b, w, O].join();
      vt.has(W) ||
        vt.set(W, {
          i0: l,
          i1: b,
          j0: w,
          j1: O,
          x0: _[l],
          x1: _[b + 1],
          y0: L[w],
          y1: L[O + 1],
        });
    },
    Rt = (l, b, w, O) => {
      for (let W = w; W <= O; W++)
        for (let D = l; D <= b; D++) if (!U[W * R + D]) return !1;
      return !0;
    };
  for (let l = 0; l < P; l++)
    for (let b = 0; b < R; b++)
      if (U[l * R + b] && (!b || !U[l * R + b - 1])) {
        let w = b;
        for (; w + 1 < R && U[l * R + w + 1];) w++;
        let O = l,
          W = l;
        for (; O > 0 && Rt(b, w, O - 1, O - 1);) O--;
        for (; W < P - 1 && Rt(b, w, W + 1, W + 1);) W++;
        kt(b, w, O, W);
      }
  for (let l = 0; l < R; l++)
    for (let b = 0; b < P; b++)
      if (U[b * R + l] && (!b || !U[(b - 1) * R + l])) {
        let w = b;
        for (; w + 1 < P && U[(w + 1) * R + l];) w++;
        let O = l,
          W = l;
        for (; O > 0 && Rt(O - 1, O - 1, b, w);) O--;
        for (; W < R - 1 && Rt(W + 1, W + 1, b, w);) W++;
        kt(O, W, b, w);
      }
  let Ft = new Uint8Array(R * P),
    Ut = (l) => {
      let b = 0;
      for (let w = l.j0; w <= l.j1; w++)
        for (let O = l.i0; O <= l.i1; O++)
          Ft[w * R + O] || (b += (_[O + 1] - _[O]) * (L[w + 1] - L[w]));
      return b;
    },
    Et = [];
  for (let l of [...vt.values()]
    .map((b) => {
      let w = b.x1 - b.x0,
        O = b.y1 - b.y0;
      return { ...b, h: w >= O, L: Math.max(w, O), t: Math.min(w, O) };
    })
    .filter((b) => b.t > 0.035 && b.t <= 0.55 && b.L > 0.12 && b.L > 1.7 * b.t)
    .sort((b, w) => w.L - b.L))
    if (!(Ut(l) < 0.45 * l.L * l.t || Ut(l) < 0.008)) {
      for (let b = l.j0; b <= l.j1; b++)
        for (let w = l.i0; w <= l.i1; w++) Ft[b * R + w] = 1;
      Et.push({
        h: l.h,
        c: l.h ? (l.y0 + l.y1) / 2 : (l.x0 + l.x1) / 2,
        t: l.t,
        s0: l.h ? l.x0 : l.y0,
        s1: l.h ? l.x1 : l.y1,
        ops: [],
      });
    }
  let zt = [];
  for (let l = 0; l < P; l++)
    for (let b = 0; b < R; b++) {
      if (!U[l * R + b] || Ft[l * R + b]) continue;
      let w = b,
        O = (yt, dt) => U[dt * R + yt] && !Ft[dt * R + yt];
      for (; w + 1 < R && O(w + 1, l);) w++;
      let W = l;
      for (; W + 1 < P; W++) {
        let yt = !0;
        for (let dt = b; dt <= w; dt++) O(dt, W + 1) || (yt = !1);
        if (!yt) break;
      }
      for (let yt = l; yt <= W; yt++)
        for (let dt = b; dt <= w; dt++) Ft[yt * R + dt] = 1;
      let D = _[b],
        K = L[l],
        X = _[w + 1] - D,
        ht = L[W + 1] - K;
      X > 0.02 &&
        ht > 0.02 &&
        X * ht > 0.004 &&
        zt.push({ x: D, y: K, w: X, d: ht });
    }
  let Xt = (l, b, w) => (l ? [w, b] : [b, w]),
    Zt = (l, b, w) => $(...Xt(l, b, w)),
    ce = (l, b, w, O, W) => {
      for (let D = 0.005; D <= W; D += 0.01)
        if (Zt(l, b, w + O * D)) return D - 0.005;
      return null;
    },
    re = (l, b, w, O) => {
      let W = l ? _ : L,
        D = w + O * 0.02,
        K = w,
        X = 0.03;
      for (let ht of W)
        Math.abs(ht - w) < X && ((X = Math.abs(ht - w)), (K = ht));
      return K;
    },
    fe = (l, b, w, O = 0.02) =>
      l.h === b && Math.abs(l.c - w) < Math.max(l.t / 2, 0.04) + O,
    Nt = (l, b, w) =>
      Et.find(
        (O) =>
          O.h !== l &&
          Math.abs(O.c - w) <= O.t / 2 + 0.03 &&
          b > O.s0 - 0.03 &&
          b < O.s1 + 0.03,
      );
  function xe(l, b, w, O, W) {
    let D = Et.find((dt) => fe(dt, l, b) && Math.abs(dt.s1 - O) < 0.06),
      K = Et.find(
        (dt) => dt !== D && fe(dt, l, b) && Math.abs(dt.s0 - W) < 0.06,
      );
    if (D && K)
      return (
        (D.s1 = K.s1),
        D.ops.push(...K.ops),
        K.s1 - K.s0 > D.s1 - D.s0 && ((D.c = K.c), (D.t = K.t)),
        Et.splice(Et.indexOf(K), 1),
        D
      );
    if (D) {
      D.s1 = W;
      let dt = Nt(l, D.c, W + 0.03);
      return (dt ? (D.s1 = dt.c) : (D.s1 += 0.02), D);
    }
    if (K) {
      K.s0 = O;
      let dt = Nt(l, K.c, O - 0.03);
      return (dt ? (K.s0 = dt.c) : (K.s0 -= 0.02), K);
    }
    let X = { h: l, c: b, t: w, s0: O - 0.02, s1: W + 0.02, ops: [] },
      ht = Nt(l, b, O - 0.03),
      yt = Nt(l, b, W + 0.03);
    return (ht && (X.s0 = ht.c), yt && (X.s1 = yt.c), Et.push(X), X);
  }
  let ns = h
      .map((l) => ({ ...l, v: +(l.s.match(/^(\d{3,4})$/) || [])[1] }))
      .filter((l) => l.v)
      .map((l) => ({
        ...l,
        m: o.unit ? l.v * o.unit : l.v > 1e3 ? l.v / 1e3 : l.v / 100,
      }))
      .filter((l) => l.m >= 1.9 && l.m <= 3.2),
    ut = (l, b) => {
      let w = null,
        O = 0.9;
      for (let W of ns) {
        let D = Math.hypot(W.cx - l, W.cy - b);
        D < O && ((O = D), (w = W.m));
      }
      return w;
    },
    ct = i.some((l) => Gt(l.layer).door),
    Mt = n.filter(
      (l) =>
        l.r > 0.42 &&
        l.r < 2.2 &&
        Math.abs(l.sw) > 0.7 &&
        Math.abs(l.sw) < 2.1 &&
        (!ct || Gt(l.layer).door) &&
        !(
          Gt(l.layer).furn ||
          Gt(l.layer).san ||
          Gt(l.layer).plant ||
          Gt(l.layer).dim ||
          Gt(l.layer).text ||
          /^FURN/.test(l.layer)
        ),
    );
  Mt = Mt.map((l) => {
    let b = (W) => {
        let D = Math.atan2(W[1] - l.c[1], W[0] - l.c[0]),
          K = (Math.round(D / (Math.PI / 2)) * Math.PI) / 2;
        return Math.abs(D - K) < 0.5
          ? [l.c[0] + l.r * Math.cos(K), l.c[1] + l.r * Math.sin(K)]
          : W;
      },
      w = b(l.p0),
      O = b(l.p1);
    return Math.abs(l.sw) > 0.95 &&
      Math.abs(l.sw) < 1.9 &&
      Math.hypot(w[0] - O[0], w[1] - O[1]) > l.r
      ? { ...l, p0: w, p1: O }
      : l;
  });
  let wt = [],
    Bt = [];
  ((Mt = Mt.filter((l) =>
    Bt.some(
      (b) =>
        Math.hypot(l.c[0] - b.c[0], l.c[1] - b.c[1]) < 0.08 &&
        Math.abs(l.r - b.r) < 0.05 &&
        Math.hypot(l.p0[0] - b.p0[0], l.p0[1] - b.p0[1]) < 0.2,
    )
      ? !1
      : (Bt.push(l), !0),
  )),
    (s.arcs = Mt.length));
  let se = (l, b) => {
    let w = null;
    for (let [O, W] of [
      [l.p0, l.p1],
      [l.p1, l.p0],
    ]) {
      let D = O[0] - l.c[0],
        K = O[1] - l.c[1],
        X = Math.abs(D) > Math.abs(K);
      if (Math.min(Math.abs(D), Math.abs(K)) > l.r * 0.22) continue;
      let ht = X ? l.c[0] : l.c[1],
        yt = X ? O[0] : O[1],
        dt = X ? l.c[1] : l.c[0],
        bt = Math.sign(yt - ht),
        At = Math.sign((X ? W[1] : W[0]) - dt),
        St = [],
        It = null;
      for (let Qt = -0.34; Qt <= 0.341; Qt += 0.02) {
        let me = dt + Qt,
          ds = (ht + yt) / 2;
        if (Zt(X, me, ds)) continue;
        let zs = ce(X, me, ds, bt, l.r / 2 + b),
          ps = ce(X, me, ds, -bt, l.r / 2 + b);
        if (ps == null) continue;
        let Bo = Mt.some(
          (Wn) =>
            Wn !== l &&
            Math.abs(Wn.r - l.r) < 0.15 &&
            [Wn.p0, Wn.p1].some(
              (Ha) => Math.hypot(Ha[0] - O[0], Ha[1] - O[1]) < 0.16,
            ),
        );
        (zs == null && !Bo) ||
          St.push({ c: me, s0: ps, s1: zs ?? l.r / 2, dbl: zs == null });
      }
      if (!St.length) continue;
      St.sort((Qt, me) => Qt.s0 + Qt.s1 - (me.s0 + me.s1));
      let Jt = St[0].s0 + St[0].s1,
        ne = St.filter((Qt) => Qt.s0 + Qt.s1 < Jt + 0.05);
      It = ne.sort((Qt, me) => Math.abs(Qt.c - dt) - Math.abs(me.c - dt))[0];
      let Pe = (ht + yt) / 2,
        de = re(X, It.c, bt > 0 ? Pe - It.s0 : Pe - It.s1),
        Cs = re(X, It.c, bt > 0 ? Pe + It.s1 : Pe + It.s0),
        Ze = ne.length * 0.1 - Math.abs(It.c - dt) - Math.abs(Jt - l.r),
        Wt = Et.filter(
          (Qt) =>
            Qt.h === X &&
            (Math.abs(Qt.s1 - de) < 0.06 || Math.abs(Qt.s0 - Cs) < 0.06) &&
            Math.abs(Qt.c - dt) < Qt.t / 2 + 0.2,
        ).sort((Qt, me) => Math.abs(Qt.c - dt) - Math.abs(me.c - dt))[0];
      (!w || Ze + (Wt ? 1 : 0) > w.score) &&
        (w = {
          score: Ze + (Wt ? 1 : 0),
          h: X,
          c: Wt ? Wt.c : (ne[0].c + ne[ne.length - 1].c) / 2,
          t: Wt ? Wt.t : Ht(ne[ne.length - 1].c - ne[0].c + 0.02, 0.08, 0.25),
          g0: de,
          g1: Cs,
          flip: bt < 0,
          sw: At,
          dbl: It.dbl,
          cs: ht,
          es: yt,
          r: l.r,
        });
    }
    return w;
  };
  for (let l of Mt) {
    let b = se(l, 0.3);
    if (!b) {
      wt.push(l);
      continue;
    }
    let w = b.g0,
      O = b.g1;
    if (b.dbl) {
      let ht = ce(b.h, b.c, b.es, Math.sign(b.es - b.cs), 2.4);
      if (ht == null) {
        wt.push(l);
        continue;
      }
      b.es > b.cs
        ? (O = re(b.h, b.c, b.es + ht))
        : (w = re(b.h, b.c, b.es - ht));
    }
    if (O - w > 4.2) {
      wt.push(l);
      continue;
    }
    let W = Et.find(
      (ht) => fe(ht, b.h, b.c) && ht.s0 < w - 0.001 && ht.s1 > O + 0.001,
    );
    W || (W = xe(b.h, b.c, b.t, w, O));
    let D = w,
      K = O;
    if (
      (b.dbl
        ? b.es > b.cs
          ? (K = b.es)
          : (D = b.es)
        : O - w > b.r + 0.35 &&
          (b.es > b.cs
            ? (K = Math.min(O, w + b.r + 0.06))
            : (D = Math.max(w, O - b.r - 0.06))),
      W.ops.some((ht) => Math.min(ht.o1, K) - Math.max(ht.o0, D) > 0.15))
    )
      continue;
    let X = Xt(b.h, W.c, (D + K) / 2);
    W.ops.push({
      o0: D,
      o1: K,
      type: "door",
      flip: b.flip,
      sw: b.sw,
      head: ut(...X) || 2.1,
    });
  }
  for (let l of [...wt])
    for (let [b, w] of [
      [l.p0, l.p1],
      [l.p1, l.p0],
    ]) {
      let O = b[0] - l.c[0],
        W = b[1] - l.c[1],
        D = Math.abs(O) > Math.abs(W);
      if (Math.min(Math.abs(O), Math.abs(W)) > l.r * 0.12) continue;
      let K = D ? l.c[0] : l.c[1],
        X = D ? b[0] : b[1],
        ht = D ? l.c[1] : l.c[0],
        yt = Math.min(K, X),
        dt = Math.max(K, X),
        bt = Et.filter(
          (At) =>
            At.h === D &&
            Math.abs(At.c - ht) < At.t / 2 + 0.13 &&
            yt > At.s0 - 0.05 &&
            dt < At.s1 + 0.05,
        ).sort((At, St) => Math.abs(At.c - ht) - Math.abs(St.c - ht))[0];
      if (!(
        !bt ||
        !Zt(D, bt.c, (yt + dt) / 2) ||
        bt.ops.some((At) => Math.min(At.o1, dt) - Math.max(At.o0, yt) > 0.1)
      )) {
        (bt.ops.push({
          o0: yt,
          o1: dt,
          type: "door",
          flip: X < K,
          sw: Math.sign((D ? w[1] : w[0]) - ht),
          head: ut(...Xt(D, bt.c, (yt + dt) / 2)) || 2.1,
        }),
          wt.splice(wt.indexOf(l), 1));
        break;
      }
    }
  let qt = i.some((l) => Gt(l.layer).win),
    ue = (l) => {
      let b = Gt(l.layer);
      return (
        l.stroke &&
        !l.dashed &&
        (b.win ||
          !(
            b.dim ||
            b.wall ||
            b.col ||
            b.text ||
            b.hatch ||
            b.grid ||
            b.beam ||
            b.clng ||
            b.furn ||
            b.san ||
            b.plant ||
            b.site
          ))
      );
    },
    Pt = i
      .filter(ue)
      .flatMap((l) => ze(l).map((b) => [...b, !!Gt(l.layer).win]))
      .map(([l, b, w]) =>
        Math.abs(l[1] - b[1]) < 0.006
          ? {
              w,
              h: !0,
              c: l[1],
              s0: Math.min(l[0], b[0]),
              s1: Math.max(l[0], b[0]),
            }
          : Math.abs(l[0] - b[0]) < 0.006
            ? {
                w,
                h: !1,
                c: l[0],
                s0: Math.min(l[1], b[1]),
                s1: Math.max(l[1], b[1]),
              }
            : null,
      )
      .filter((l) => l && l.s1 - l.s0 > 0.2),
    Ot = (l) => {
      l.sort((w, O) => w[0] - O[0]);
      let b = [];
      for (let w of l) {
        let O = b[b.length - 1];
        O && w[0] <= O[1] + 0.09
          ? (O[1] = Math.max(O[1], w[1]))
          : b.push([...w]);
      }
      return b;
    },
    te = t.h || 0,
    De = (l, b, w, O, W) => {
      let D = Pt.filter(
          (bt) =>
            bt.h === l &&
            Math.abs(bt.c - b) < w / 2 + 0.07 &&
            bt.s1 > O + 0.02 &&
            bt.s0 < W - 0.02,
        ),
        K = (bt) =>
          Ot(bt.map((At) => [Math.max(O, At.s0), Math.min(W, At.s1)])).reduce(
            (At, St) => At + St[1] - St[0],
            0,
          ) /
          (W - O),
        X = D.filter(
          (bt) => Math.min(W, bt.s1) - Math.max(O, bt.s0) > 0.7 * (W - O),
        ),
        ht = K(D),
        yt = new Set(X.map((bt) => Math.round(bt.c * 60))).size,
        dt = K(D.filter((bt) => bt.w));
      return {
        f: ht,
        n: yt,
        w: dt > 0.62,
        ok: dt > 0.62 || (ht > 0.62 && yt >= (qt ? 3 : 2)),
      };
    },
    Qe = (l, b, w, O, W) =>
      i
        .filter((K) => K.stroke && !Gt(K.layer).hatch && !Gt(K.layer).win)
        .flatMap(ze)
        .filter(([K, X]) => {
          let ht = l ? [K[0], X[0], K[1], X[1]] : [K[1], X[1], K[0], X[0]];
          return (
            Math.min(ht[0], ht[1]) > O - 0.3 &&
            Math.max(ht[0], ht[1]) < W + 0.3 &&
            Math.min(Math.max(ht[0], ht[1]), W) -
              Math.max(Math.min(ht[0], ht[1]), O) >
              (W - O) * 0.5 &&
            Math.abs(ht[2] - b) < w / 2 + 0.04 &&
            Math.abs(ht[3] - b) < w / 2 + 0.04 &&
            Math.abs(ht[2] - ht[3]) > w * 0.6 &&
            Math.abs(ht[0] - ht[1]) > (W - O) * 0.5
          );
        }).length > 1,
    Ue = (l, b, w, O, W) =>
      i.some(
        (D) =>
          Gt(D.layer).door &&
          ze(D).some(([K, X]) => {
            let ht = l ? [K[1], X[1], K[0], X[0]] : [K[0], X[0], K[1], X[1]];
            return (
              Math.abs(ht[0] - b) < w / 2 + 0.1 &&
              Math.abs(ht[1] - b) < w / 2 + 0.1 &&
              Math.abs(ht[2] - ht[3]) > 0.3 &&
              Math.min(ht[2], ht[3]) > O - 0.3 &&
              Math.max(ht[2], ht[3]) < W + 0.3
            );
          }),
      ),
    Ae = (l, b) => {
      let w = b - l;
      return { o0: l, o1: b, type: w > 2.25 ? "slide" : "window" };
    };
  for (let l = !0, b = 0; l && b < 400; b++) {
    l = !1;
    for (let w of Et) {
      let O = Et.filter(
        (bt) =>
          bt !== w &&
          fe(bt, w.h, w.c, 0.01) &&
          Math.abs(bt.t - w.t) < 0.16 &&
          bt.s0 >= w.s1 - 0.01,
      ).sort((bt, At) => bt.s0 - At.s0)[0];
      if (!O) continue;
      let W = w.s1,
        D = O.s0,
        K = D - W;
      if (K > 7.5) continue;
      if (
        K < 0.03 ||
        (K < 0.34 &&
          !Mt.some(
            (bt) =>
              Math.abs((w.h ? bt.c[1] : bt.c[0]) - w.c) < 0.3 &&
              (w.h ? bt.c[0] : bt.c[1]) > W - bt.r &&
              (w.h ? bt.c[0] : bt.c[1]) < D + bt.r &&
              bt.r < K + 0.2,
          ))
      ) {
        (xe(w.h, w.c, w.t, W, D), (l = !0));
        break;
      }
      let X = !1;
      for (let bt = W + 0.02; bt < D - 0.01; bt += 0.05)
        if (Zt(w.h, w.c, bt)) {
          X = !0;
          break;
        }
      if (X) continue;
      let ht = De(
        w.h,
        Math.abs(w.t - O.t) < 0.03 ? w.c : (w.c + O.c) / 2,
        Math.max(w.t, O.t),
        W,
        D,
      );
      if (K < 1.6 && Qe(w.h, w.c, Math.max(w.t, O.t), W, D)) {
        (xe(w.h, w.c, w.t, W, D), (l = !0));
        break;
      }
      let yt = null;
      if (
        (ht.ok
          ? (yt = Ae(W, D))
          : Ue(w.h, w.c, w.t, W, D) && K < 6.5
            ? (yt = { o0: W, o1: D, type: "open", head: K > 3.2 ? 2.4 : 2.1 })
            : K <= 1.45 && (yt = { o0: W, o1: D, type: "open" }),
        !yt)
      )
        continue;
      (xe(w.h, w.c, w.t, W, D).ops.push(yt), (l = !0));
      break;
    }
  }
  let Ws = () => {
      let l = Et.map((w, O) => {
          let W = Xt(w.h, w.c, w.s0),
            D = Xt(w.h, w.c, w.s1);
          return {
            id: "k" + O,
            x1: W[0],
            y1: W[1],
            x2: D[0],
            y2: D[1],
            t: w.t,
          };
        }),
        b = Je(
          Re({ walls: l, boxes: zt.map((w) => ({ ...w, lo: 0, hi: 3 })) }),
        );
      return (
        Math.max(0, ...b.rooms.map((w) => w.area)) <
        0.4 * (_[_.length - 1] - _[0]) * (L[L.length - 1] - L[0])
      );
    },
    Ye = !qt && !xt && _.length > 2 && Ws(),
    un = (l, b) => {
      let w = l ? L : _;
      return Math.min(Math.abs(b - w[0]), Math.abs(b - w[w.length - 1])) < 0.4;
    };
  if (qt || Ye) {
    let l = Pt.filter((W) => (qt ? W.w : un(W.h, W.c))).map((W, D) => ({
        ...W,
        i: D,
      })),
      b = l.map((W, D) => D),
      w = (W) => {
        for (; b[W] !== W;) W = b[W] = b[b[W]];
        return W;
      };
    for (let W = 0; W < l.length; W++)
      for (let D = W + 1; D < l.length; D++)
        l[W].h === l[D].h &&
          Math.abs(l[W].c - l[D].c) < 0.3 &&
          l[W].s0 < l[D].s1 + 0.16 &&
          l[D].s0 < l[W].s1 + 0.16 &&
          (b[w(W)] = w(D));
    let O = {};
    l.forEach((W, D) => (O[w(D)] ||= []).push(W));
    for (let W of Object.values(O)) {
      let D = W[0].h,
        K = Math.min(...W.map((It) => It.c)),
        X = Math.max(...W.map((It) => It.c)),
        ht = Math.min(...W.map((It) => It.s0)),
        yt = Math.max(...W.map((It) => It.s1));
      if (yt - ht < 0.4 || X - K > 0.5) continue;
      let dt = (K + X) / 2,
        bt = Math.max(0.01, (X - K) / 2 - 0.01),
        At = [],
        St = null;
      for (let It = ht + 0.005; It <= yt + 0.001; It += 0.01) {
        let Jt =
          [dt - bt, dt, dt + bt].some((ne) => Zt(D, ne, It)) ||
          Et.some((ne) => fe(ne, D, dt, -0.02) && It > ne.s0 && It < ne.s1);
        (!Jt && St == null && (St = It),
          (Jt || It + 0.01 > yt) &&
            St != null &&
            (At.push([St - 0.005, It]), (St = null)));
      }
      for (let [It, Jt] of At) {
        if (Jt - It < 0.4) continue;
        let ne = Math.min(
            ...[dt - bt, dt, dt + bt].map(
              (Wt) => ce(D, Wt, It + 0.01, -1, 0.4) ?? 9,
            ),
          ),
          Pe = Math.min(
            ...[dt - bt, dt, dt + bt].map(
              (Wt) => ce(D, Wt, Jt - 0.01, 1, 0.4) ?? 9,
            ),
          );
        if ((ne > 1 && Pe > 1) || (Ye && (ne > 1 || Pe > 1 || Jt - It < 1)))
          continue;
        if (Ye) {
          let Wt = 0,
            Qt = 0;
          for (let me = It + 0.1; me < Jt - 0.1; me += 0.2)
            (Wt++,
              (Zt(D, dt - bt - 0.12, me) || Zt(D, dt + bt + 0.12, me)) && Qt++);
          if (Qt > Wt * 0.25) continue;
        }
        (ne < 1 && (It = re(D, dt, It + 0.01 - ne)),
          Pe < 1 && (Jt = re(D, dt, Jt - 0.01 + Pe)));
        let de = xe(D, dt, Ht(X - K, 0.08, 0.3), It, Jt);
        de.t > 0.3 && (de.t = Ht(X - K, 0.08, 0.3));
        for (let Wt of [0, 1]) {
          let Qt =
            Nt(D, de.c, Wt ? de.s1 + 0.45 : de.s0 - 0.45) ||
            Nt(D, de.c, Wt ? de.s1 + 0.2 : de.s0 - 0.2);
          Qt &&
            Math.abs(Qt.c - (Wt ? de.s1 : de.s0)) < 0.75 &&
            (Wt ? (de.s1 = Qt.c) : (de.s0 = Qt.c));
        }
        let Cs = wt
            .map((Wt) => {
              let Qt = D ? Wt.c[0] : Wt.c[1],
                me = D ? Wt.c[1] : Wt.c[0];
              if (Math.abs(me - de.c) > 0.25 || Qt < It - 0.2 || Qt > Jt + 0.2)
                return null;
              for (let [ds, zs] of [
                [Wt.p0, Wt.p1],
                [Wt.p1, Wt.p0],
              ]) {
                let ps = D ? ds[0] : ds[1],
                  Bo = D ? ds[1] : ds[0];
                if (
                  Math.abs(Bo - me) < Wt.r * 0.2 &&
                  ps > It - 0.2 &&
                  ps < Jt + 0.2
                )
                  return {
                    p: Wt,
                    o0: Math.min(Qt, ps),
                    o1: Math.max(Qt, ps),
                    flip: ps < Qt,
                    sw: Math.sign((D ? zs[1] : zs[0]) - me),
                  };
              }
              return null;
            })
            .filter(Boolean)
            .sort((Wt, Qt) => Wt.o0 - Qt.o0),
          Ze = It;
        for (let Wt of Cs)
          (wt.splice(wt.indexOf(Wt.p), 1),
            (Wt.o0 -= 0.03),
            (Wt.o1 += 0.03),
            Wt.o0 - Ze > 0.12 && de.ops.push({ ...Ae(Ze, Wt.o0), store: !0 }),
            de.ops.push({
              o0: Wt.o0,
              o1: Wt.o1,
              type: "gdoor",
              flip: Wt.flip,
              sw: Wt.sw,
            }),
            (Ze = Wt.o1));
        Jt - Ze > 0.12 &&
          de.ops.push({ ...Ae(Ze, Jt), store: Cs.length > 0 || Jt - It > 2.6 });
      }
    }
  }
  for (let l of Et) {
    let b = Pt.filter(
      (w) =>
        (!qt || w.w) &&
        w.h === l.h &&
        Math.abs(w.c - l.c) < l.t / 2 - 0.012 &&
        w.s1 - w.s0 > 0.35 &&
        w.s0 > l.s0 - 0.05 &&
        w.s1 < l.s1 + 0.05,
    );
    if (!(!qt && k !== "lines"))
      for (let [w, O] of Ot(b.map((W) => [W.s0, W.s1])))
        O - w > 0.35 &&
          O - w < (l.s1 - l.s0) * 0.97 &&
          !l.ops.some((W) => Math.min(W.o1, O) - Math.max(W.o0, w) > 0.1) &&
          l.ops.push(Ae(w, O));
  }
  for (let l of [...Et])
    for (let b of [0, 1]) {
      let w = b ? l.s1 : l.s0,
        O = b ? 1 : -1;
      if (Zt(l.h, l.c, w + O * 0.02) || Nt(l.h, l.c, w)) continue;
      let W = ce(l.h, l.c, w + O * 0.01, O, 1.35);
      if (W == null || W < 0.05) continue;
      let D = w + O * (W + 0.01),
        K = De(l.h, l.c, l.t, Math.min(w, D), Math.max(w, D));
      b ? (l.s1 = D) : (l.s0 = D);
      let X = Nt(l.h, l.c, D + O * 0.03);
      (X && (b ? (l.s1 = X.c) : (l.s0 = X.c)),
        (K.ok || W > 0.42) &&
          l.ops.push(
            K.ok
              ? Ae(Math.min(w, D), Math.max(w, D))
              : { o0: Math.min(w, D), o1: Math.max(w, D), type: "open" },
          ));
    }
  for (let l of [...wt]) {
    let b = null,
      w = 0.6;
    for (let O of Et)
      for (let W of O.ops)
        if (W.type === "open" && Math.abs(W.o1 - W.o0 - l.r) < 0.25)
          for (let [D, K] of [
            [W.o0, !1],
            [W.o1, !0],
          ]) {
            let X = Xt(O.h, O.c, D),
              ht = Math.hypot(X[0] - l.c[0], X[1] - l.c[1]);
            ht < w && ((w = ht), (b = { q: W, w: O, fl: K }));
          }
    if (b) {
      let { q: O, w: W, fl: D } = b,
        K = [l.p0, l.p1]
          .map((X) => (W.h ? X[1] : X[0]) - W.c)
          .sort((X, ht) => Math.abs(ht) - Math.abs(X))[0];
      ((O.type = "door"),
        (O.flip = D),
        (O.sw = Math.sign(K)),
        (O.head = 2.1),
        wt.splice(wt.indexOf(l), 1));
    }
  }
  for (let l of Et)
    for (let b of [0, 1]) {
      let w = b ? l.s1 : l.s0,
        O = b ? 1 : -1,
        W = Et.find(
          (D) =>
            D.h !== l.h &&
            l.c > D.s0 - 0.03 &&
            l.c < D.s1 + 0.03 &&
            (b
              ? w >= D.c - D.t / 2 - 0.03 && w <= D.c + D.t / 2 + 0.03
              : w <= D.c + D.t / 2 + 0.03 && w >= D.c - D.t / 2 - 0.03),
        );
      W && (b ? (l.s1 = W.c) : (l.s0 = W.c));
    }
  let Gs = [(_[0] + _[_.length - 1]) / 2, (L[0] + L[L.length - 1]) / 2];
  for (let l of Et)
    for (let b of Et)
      if (
        b !== l &&
        b.h === l.h &&
        Math.abs(Math.abs(b.c - l.c) - (b.t + l.t) / 2) < 0.02
      ) {
        if (
          !(
            Math.abs(l.c - (l.h ? Gs[1] : Gs[0])) >
            Math.abs(b.c - (l.h ? Gs[1] : Gs[0]))
          )
        )
          continue;
        Math.abs(l.s1 - b.s0) < 0.03
          ? (l.s1 += 0.2)
          : Math.abs(l.s0 - b.s1) < 0.03 && (l.s0 -= 0.2);
      }
  if (s.part)
    for (let l of i
      .filter(
        (b) =>
          b.stroke && s.part.has(b.layer) && !Gt(b.layer).hatch && !b.dashed,
      )
      .flatMap(nt)) {
      if (l.e - l.s < 1) continue;
      let b = (O, W) =>
        O.h === l.h &&
        Math.abs(O.c - l.c) < W &&
        Math.min(O.s1, l.e) - Math.max(O.s0, l.s) > 0.4 * (l.e - l.s);
      if (Et.some((O) => b(O, O.t / 2 + 0.62))) continue;
      let w = [
        [l.s, -1],
        [l.e, 1],
      ].map(([O, W]) => {
        let D = Nt(l.h, l.c, O + W * 0.06) || Nt(l.h, l.c, O);
        if (D) return D.c;
        for (let K = -0.1; K <= 0.16; K += 0.02)
          for (let X of [-0.05, 0, 0.05])
            if (Zt(l.h, l.c + X, O + W * K)) return O + W * 0.1;
        return null;
      });
      w[0] == null ||
        w[1] == null ||
        (Et.push({
          h: l.h,
          c: l.c,
          t: 0.1,
          s0: Math.min(...w),
          s1: Math.max(...w),
          ops: [],
        }),
        (s.single = (s.single || 0) + 1));
    }
  for (let l of Et)
    l.ops = l.ops.filter(
      (b) =>
        !(
          b.type === "window" &&
          !De(l.h, l.c, l.t, b.o0, b.o1).w &&
          Qe(l.h, l.c, l.t + 0.2, b.o0, b.o1)
        ),
    );
  let Es = [],
    Ts = [];
  for (let l of Et) {
    if (l.s1 - l.s0 < 0.1) continue;
    let b = we(),
      w = Xt(l.h, l.c, l.s0),
      O = Xt(l.h, l.c, l.s1);
    Es.push({ id: b, x1: w[0], y1: w[1], x2: O[0], y2: O[1], t: l.t });
    for (let W of l.ops)
      Ts.push({
        id: we(),
        w: b,
        p: (W.o0 + W.o1) / 2 - l.s0,
        len: W.o1 - W.o0,
        type: W.type,
        flip: !!W.flip,
        side: l.h ? W.sw > 0 : W.sw < 0,
        head: W.head,
        store: W.store,
      });
  }
  if ((xt && (Es.push(...xt.walls), Ts.push(...xt.ops)), C.length)) {
    let l = [],
      b = C.flatMap((w) => ze(w)).map(([w, O]) => ({
        a: w,
        b: O,
        layer: "w",
        blk: "",
      }));
    try {
      let w = _o({ segs: b, arcs: [], texts: [], ins: [] }, ["w"], ""),
        O = w.off || [0, 0];
      if (!w.single)
        for (let W of w.walls)
          Es.push({
            ...W,
            x1: W.x1 + O[0],
            x2: W.x2 + O[0],
            y1: W.y1 + O[1],
            y2: W.y2 + O[1],
          });
    } catch {}
  }
  if (Es.length < 3) throw new Error("no-walls");
  let Ss = (l) => [...l].reverse().join(""),
    dn = (l, b) => b.test(l.s) || b.test(Ss(l.s)),
    Or = (l) =>
      o.unit ? l * o.unit : l > 1e3 ? l / 1e3 : l > 20 ? l / 100 : l,
    pn = [];
  for (let l of h) {
    let b =
        l.s.match(/H\s*=?\s*\+?(\d+(?:\.\d+)?)/i) ||
        l.s.match(/(\d+(?:\.\d+)?)\s*=\s*H/i),
      w = b ? +b[1] : null;
    if (!b && /^H\s*=?$|^=\s*H$/i.test(l.s)) {
      let K = null,
        X = 1.1;
      for (let ht of h) {
        if (
          !/^\d{3,4}$|^\d\.\d+$/.test(ht.s) ||
          Math.abs(ht.ux * l.uy - ht.uy * l.ux) > 0.05
        )
          continue;
        let yt = Math.hypot(ht.cx - l.cx, ht.cy - l.cy);
        yt < X && ((X = yt), (K = ht));
      }
      K && (w = +K.s);
    }
    if (w == null) continue;
    let O = Or(w);
    if (O < 2 || O > 9) continue;
    let W = null,
      D = 1.6;
    for (let K of h)
      for (let [X, ht] of [
        ["ceil", /תקר|ceil|cl\.?h/i],
        ["beam", /קור[הות]|beam/i],
      ])
        if (dn(K, ht)) {
          let yt = Math.hypot(K.cx - l.cx, K.cy - l.cy);
          yt < D && ((D = yt), (W = X));
        }
    pn.push({ h: O, kw: W, x: l.cx, y: l.cy });
  }
  for (let l of e.texts)
    if (/הנמכ|המנכ|נמוכ|lowered|drop/i.test(l.s) && !/קור/.test(l.s)) {
      let b = l.s.match(/(\d\.\d{1,2})|\b(2\d\d|3[0-4]\d)\b/),
        w = b ? (b[1] ? +b[1] : +b[2] / 100) : 0;
      w > 2.1 && w < 4.5 && (s.low = w);
    }
  let Ao = pn.filter((l) => l.kw === "ceil").map((l) => l.h),
    Io = pn.filter((l) => l.kw !== "beam").map((l) => l.h),
    Be = Ht(
      s.low
        ? s.low
        : Ao.length
          ? Math.max(...Ao)
          : Io.length
            ? Math.max(...Io)
            : 2.75,
      2.2,
      8,
    );
  ((s.h = Ao.length || Io.length ? Be : null),
    s.low && !(s.h && s.h < s.low) && (s.h = s.low));
  let $s = Math.min(
    ...pn.filter((l) => l.kw === "beam" && l.h < Be - 0.05).map((l) => l.h),
  );
  $s === 1 / 0 &&
    ($s = Math.min(
      ...pn
        .filter((l) => !l.kw && l.h < Be - 0.1 && l.h > Be * 0.6)
        .map((l) => l.h),
    ));
  let Ba = {
    name: t.name || "\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8",
    h: Be,
    walls: Es,
    ops: Ts,
    labels: [],
    boxes: zt.map((l) => ({ ...l, lo: 0, hi: Be })),
  };
  for (let l of Ts) {
    let b = l.store && Be > 3.1;
    (l.type === "window"
      ? ((l.sill = b ? 0 : l.len < 0.75 ? 1.4 : 0.95),
        (l.head = b ? 3 : Math.min(2.2, Be - 0.2)))
      : l.type === "slide"
        ? ((l.sill = 0), (l.head = b ? 3 : Math.min(2.35, Be - 0.15)))
        : l.type === "gdoor"
          ? ((l.sill = 0), (l.head = Be > 3.1 ? 3 : 2.3))
          : ((l.sill = 0),
            (l.head = l.type === "open" ? l.head || 9 : l.head || 2.1)),
      b && l.type === "window" && (l.type = "slide"));
  }
  if ($s < 9) {
    let l = i
        .filter((D) => {
          let K = Gt(D.layer);
          return (
            D.stroke &&
            !(
              K.wall ||
              K.col ||
              K.door ||
              K.win ||
              K.dim ||
              K.text ||
              K.furn ||
              K.san
            )
          );
        })
        .flatMap((D) => ze(D))
        .map(([D, K]) =>
          Math.abs(D[1] - K[1]) < 0.01
            ? {
                h: !0,
                c: D[1],
                s0: Math.min(D[0], K[0]),
                s1: Math.max(D[0], K[0]),
              }
            : Math.abs(D[0] - K[0]) < 0.01
              ? {
                  h: !1,
                  c: D[0],
                  s0: Math.min(D[1], K[1]),
                  s1: Math.max(D[1], K[1]),
                }
              : null,
        )
        .filter((D) => D && D.s1 - D.s0 > 1.2),
      b = [],
      w = new Set(),
      O = [],
      W = [];
    for (let D of l) {
      let K = W.find(
        (X) =>
          X.h === D.h &&
          Math.abs(X.c - D.c) < 0.02 &&
          D.s0 < X.s1 + 1.3 &&
          D.s1 > X.s0 - 1.3,
      );
      K
        ? ((K.s0 = Math.min(K.s0, D.s0)), (K.s1 = Math.max(K.s1, D.s1)))
        : W.push({ ...D });
    }
    for (let D of Et)
      for (let K of [-1, 1])
        W.push({ h: D.h, c: D.c + (K * D.t) / 2, s0: D.s0, s1: D.s1, f: !0 });
    for (let D of W)
      for (let K of W) {
        if ((D.f && K.f) || D.h !== K.h || K.c - D.c < 0.15 || K.c - D.c > 1.5)
          continue;
        let X = Math.max(D.s0, K.s0),
          ht = Math.min(D.s1, K.s1);
        if (ht - X < 1.2) continue;
        zt
          .filter((dt) => dt.w > 0.12 && dt.d > 0.12)
          .some((dt) => {
            let bt = D.h ? dt.y : dt.x,
              At = D.h ? dt.y + dt.d : dt.x + dt.w,
              St = D.h ? dt.x : dt.y,
              It = D.h ? dt.x + dt.w : dt.y + dt.d;
            return (
              Math.min(At, K.c) - Math.max(bt, D.c) >
                0.5 * Math.min(At - bt, K.c - D.c) &&
              It > X - 0.3 &&
              St < ht + 0.3
            );
          }) && O.push({ h: D.h, c0: D.c, c1: K.c, s0: X, s1: ht });
      }
    O.sort((D, K) => D.c1 - D.c0 - (K.c1 - K.c0));
    for (let D of O)
      b.some(
        (K) =>
          K.h === D.h &&
          Math.min(K.c1, D.c1) - Math.max(K.c0, D.c0) > 0.05 &&
          Math.min(K.s1, D.s1) - Math.max(K.s0, D.s0) > 0.5,
      ) ||
        (b.push(D),
        Ba.boxes.push(
          D.h
            ? {
                x: D.s0,
                y: D.c0,
                w: D.s1 - D.s0,
                d: D.c1 - D.c0,
                lo: $s,
                hi: Be,
              }
            : {
                x: D.c0,
                y: D.s0,
                w: D.c1 - D.c0,
                d: D.s1 - D.s0,
                lo: $s,
                hi: Be,
              },
        ));
    s.beams = [b.length, $s];
  }
  let Dr = (l) =>
      /[\u0590-\u05ff]/.test(l)
        ? Zs(l) !== "other"
          ? l
          : Zs(Ss(l)) !== "other"
            ? Ss(l)
            : null
        : Zs(l) !== "other"
          ? l
          : null,
    La = [];
  for (let l of h) {
    if (l.s.length > 28 || /\d{3,}/.test(l.s)) continue;
    let b = Dr(l.s);
    b &&
      !/^(room|חדר|door|דלת)$/i.test(b) &&
      !Gt(l.layer || "").dim &&
      La.push({
        x: l.w ? l.cx : l.x + l.ux * l.s.length * l.h * 0.3,
        y: l.w ? l.cy : l.y,
        name: b.trim(),
      });
  }
  let ye = wl(Re(Ba)),
    os = Je(ye),
    jr = (l) => {
      let b = os.at(l.x, l.y);
      return b >= 0 && os.reg[b] > 1;
    };
  ((ye.labels = La.filter(jr)
    .filter(
      (l, b, w) =>
        w.findIndex(
          (O) => O.name === l.name && Math.hypot(O.x - l.x, O.y - l.y) < 1,
        ) === b,
    )
    .map((l) => ({ id: we(), ...l }))),
    (os = Je(ye)),
    gl(ye, os) && ((os = Je(ye)), (s.trim = !0)),
    (s.rooms = os.rooms.filter((l) => l.area > 0.9).length));
  for (let l of e.texts) {
    let b = l.s.match(/^[+]\s?(\d{1,3}\.\d{2})$/);
    b && +b[1] >= 6 && ((ye.env = "high"), (s.level = +b[1]));
  }
  let mn = _i({
    P: i,
    A: n,
    T: h,
    Q: os,
    plan: ye,
    cov: $,
    cat: Gt,
    segsOf: ze,
    pend: wt,
    boxes: zt,
    W: Et,
    flipText: Ss,
    D2: Mt,
  });
  ((ye.items = mn.count ? mn.items : null),
    ye.labels.push(...mn.labels.map((l) => ({ id: we(), ...l }))),
    (s.furn = mn.count),
    (s.unk = mn.unknown),
    wt.length && s.notes.push("doors:" + wt.length),
    (s.walls = ye.walls.length),
    (s.cols = zt.filter((l) => l.w > 0.15 && l.d > 0.15).length),
    (s.ops = ye.ops.filter((l) => l.type !== "open").length));
  let Le = null,
    Pa = -1;
  for (let l of ye.ops) {
    if (l.type !== "door" && l.type !== "gdoor") continue;
    let b = ye.walls.find((bt) => bt.id === l.w),
      w = Math.hypot(b.x2 - b.x1, b.y2 - b.y1),
      O = (b.x2 - b.x1) / w,
      W = (b.y2 - b.y1) / w,
      D = b.x1 + O * l.p,
      K = b.y1 + W * l.p,
      X = [1, -1].map((bt) => {
        let At = os.at(
          D - W * bt * (b.t / 2 + 0.35),
          K + O * bt * (b.t / 2 + 0.35),
        );
        return At < 0 ? 1 : os.reg[At];
      }),
      ht = X[0] === 1 && X[1] > 1 ? 1 : X[1] === 1 && X[0] > 1 ? -1 : 0;
    if (!ht) continue;
    let yt = h.some(
        (bt) =>
          dn(bt, /כניסה|entran|entry/i) && Math.hypot(bt.cx - D, bt.cy - K) < 3,
      ),
      dt = l.len + (l.type === "gdoor" ? 2 : 0) + (yt ? 3 : 0);
    dt > Pa &&
      ((Pa = dt), (Le = { x: D, y: K, nx: -W * ht, ny: O * ht, t: b.t }));
  }
  if (Le) {
    let l = [
      Le.x - Le.nx * (Le.t / 2 + 0.75),
      Le.y - Le.ny * (Le.t / 2 + 0.75),
    ];
    ((ye.start = [l[0], l[1], (Math.atan2(Le.nx, Le.ny) * 180) / Math.PI]),
      ye.ops.some((b) => b.type === "gdoor") && Be > 3.1
        ? ((ye.env = "street"),
          (ye.face = (Math.atan2(Le.ny, Le.nx) * 180) / Math.PI))
        : delete ye.start);
  }
  return (
    (s.entry = !!Le),
    {
      plan: ye,
      report: s,
      dbg: t.dbg
        ? i
            .filter((l) => l.stroke && !Gt(l.layer).dim)
            .map((l) => (l.closed ? [...l.pts, l.pts[0]] : l.pts))
        : null,
    }
  );
}
function wl(e) {
  let t = e.walls.map((s) => ({
    w: s,
    h: Math.abs(s.y2 - s.y1) < 0.01,
    v: Math.abs(s.x2 - s.x1) < 0.01,
  }));
  for (let s of t)
    if (s.h !== s.v)
      for (let n of [0, 1]) {
        let o = s.w,
          a = s.h ? "x" : "y",
          r = s.h ? "y" : "x",
          i = o[a + (n ? 2 : 1)],
          h = Math.sign(o[a + (n ? 2 : 1)] - o[a + (n ? 1 : 2)]),
          f = o[r + "1"],
          d = null;
        for (let M of t)
          if (M !== s && M.h !== M.v && M.h === s.v) {
            let y = M.w,
              c = y[a + "1"],
              g = Math.min(y[r + "1"], y[r + "2"]) - 0.03,
              p = Math.max(y[r + "1"], y[r + "2"]) + 0.03;
            if (f < g || f > p) continue;
            let k = (c - i) * h - y.t / 2;
            if (k > -y.t - 0.02 && k < 0.02) {
              d = null;
              break;
            }
            k >= 0.02 && k < 0.35 && (!d || k < d.g) && (d = { g: k, bc: c });
          }
        if (d) {
          if (!n)
            for (let M of e.ops) M.w === o.id && (M.p += Math.abs(d.bc - i));
          o[a + (n ? 2 : 1)] = d.bc;
        }
      }
  return e;
}
function tr(e) {
  let t = e.split(/\r\n|\r|\n/),
    s = [];
  for (let x = 0; x + 1 < t.length; x += 2)
    s.push([parseInt(t[x], 10), t[x + 1].trim()]);
  if (!s.some((x) => x[0] === 0 && x[1] === "SECTION"))
    throw new Error("not-dxf");
  let n = 0,
    o = 0,
    a = {},
    r = [],
    i = new Set();
  for (let x = 0; x < s.length; x++)
    if (s[x][0] === 9 && s[x][1] === "$INSUNITS") {
      n = +s[x + 1][1];
      break;
    }
  let h = (x, N, H) => {
      if (!H) return [N];
      let S = 4 * Math.atan(H),
        j = N[0] - x[0],
        E = N[1] - x[1],
        z = Math.hypot(j, E),
        B = z / 2 / Math.sin(S / 2),
        F = (x[0] + N[0]) / 2,
        Y = (x[1] + N[1]) / 2,
        Z = B * Math.cos(S / 2),
        T = F - (E / z) * Z,
        C = Y + (j / z) * Z,
        G = Math.atan2(x[1] - C, x[0] - T),
        et = Math.max(3, Math.ceil(Math.abs(S) / 0.2)),
        nt = [];
      for (let Q = 1; Q <= et; Q++)
        nt.push([
          T + Math.abs(B) * Math.cos(G + (S * Q) / et),
          C + Math.abs(B) * Math.sin(G + (S * Q) / et),
        ]);
      return nt;
    },
    f = (x, N, H, S, j, E, z) => {
      let B = Math.max(6, Math.ceil(Math.abs(z - E) / 0.13)),
        F = [],
        Y = Math.cos(j),
        Z = Math.sin(j);
      for (let T = 0; T <= B; T++) {
        let C = E + ((z - E) * T) / B,
          G = H * Math.cos(C),
          et = S * Math.sin(C);
        F.push([x + G * Y - et * Z, N + G * Z + et * Y]);
      }
      return F;
    },
    d = (x, N) => {
      if (x.length < 2) return x.map((S) => [S[0], S[1]]);
      let H = [[x[0][0], x[0][1]]];
      for (let S = 1; S < x.length; S++)
        H.push(...h(x[S - 1], x[S], x[S - 1][2]));
      return (
        N &&
          x[x.length - 1][2] &&
          H.push(...h(x[x.length - 1], x[0], x[x.length - 1][2])),
        H
      );
    },
    M = (x) => {
      let N = [],
        H = x.findIndex((S) => S[0] === 91);
      if (H < 0) return N;
      for (; H < x.length && !(x[H][0] === 75 || x[H][0] === 98); H++) {
        if (x[H][0] !== 92) continue;
        let S = +x[H][1];
        if ((H++, S & 2)) {
          let j = [];
          for (; H < x.length && ![92, 97, 75].includes(x[H][0]); H++) {
            let [E, z] = x[H];
            E === 10
              ? j.push([+z, 0, 0])
              : E === 20 && j.length
                ? (j[j.length - 1][1] = +z)
                : E === 42 && j.length && (j[j.length - 1][2] = +z);
          }
          N.push(d(j, !0));
        } else {
          let j = [],
            E = null,
            z = () => {
              if (E) {
                if (E.t === 1) j.push([E[10], E[20]], [E[11], E[21]]);
                else if (E.t === 2) {
                  let B = E[73] ? 1 : -1;
                  j.push(
                    ...f(
                      E[10],
                      E[20],
                      E[40],
                      E[40],
                      0,
                      (B * E[50] * Math.PI) / 180,
                      (B * E[51] * Math.PI) / 180,
                    ),
                  );
                }
                E = null;
              }
            };
          for (; H < x.length && ![92, 97, 75].includes(x[H][0]); H++) {
            let [B, F] = x[H];
            B === 72 ? (z(), (E = { t: +F })) : E && !(B in E) && (E[B] = +F);
          }
          (z(), j.length > 2 && N.push(j));
        }
        H--;
      }
      return N;
    },
    y = (x, N) => {
      let H = null;
      for (; o < s.length;) {
        if (s[o][0] !== 0) {
          o++;
          continue;
        }
        let S = s[o][1];
        if (N.includes(S)) return;
        o++;
        let j = [];
        for (; o < s.length && s[o][0] !== 0;) j.push(s[o++]);
        let E = (Y, Z = 0) => {
            let T = j.find((C) => C[0] === Y);
            return T ? parseFloat(T[1]) : Z;
          },
          z = (Y) => (j.find((Z) => Z[0] === Y) || [0, ""])[1],
          B = { type: S, layer: z(8) || "0" },
          F = Math.PI / 180;
        if (!E(67))
          if (S === "LINE")
            x.push({
              ...B,
              pts: [
                [E(10), E(20)],
                [E(11), E(21)],
              ],
            });
          else if (S === "LWPOLYLINE") {
            let Y = [];
            for (let [T, C] of j)
              T === 10
                ? Y.push([+C, 0, 0])
                : Y.length && T === 20
                  ? (Y[Y.length - 1][1] = +C)
                  : Y.length && T === 42 && (Y[Y.length - 1][2] = +C);
            let Z = !!(E(70) & 1);
            x.push({
              ...B,
              pts: d(Y, Z),
              closed: Z,
              curved: Y.some((T) => T[2]),
            });
          } else if (S === "POLYLINE")
            ((H = { ...B, V: [], closed: !!(E(70) & 1) }), x.push(H));
          else if (S === "VERTEX" && H) H.V.push([E(10), E(20), E(42)]);
          else if (S === "SEQEND")
            H && ((H.pts = d(H.V, H.closed)), (H = null));
          else if (S === "ARC") {
            let Y = E(50) * F,
              Z = E(51) * F;
            (Z <= Y && (Z += 2 * Math.PI),
              x.push({
                ...B,
                pts: f(E(10), E(20), E(40), E(40), 0, Y, Z),
                curved: !0,
              }));
          } else if (S === "CIRCLE")
            x.push({
              ...B,
              pts: f(E(10), E(20), E(40), E(40), 0, 0, 2 * Math.PI),
              closed: !0,
              curved: !0,
            });
          else if (S === "ELLIPSE") {
            let Y = E(11),
              Z = E(21),
              T = Math.hypot(Y, Z),
              C = E(41),
              G = E(42, 2 * Math.PI);
            (G <= C && (G += 2 * Math.PI),
              x.push({
                ...B,
                pts: f(E(10), E(20), T, T * E(40, 1), Math.atan2(Z, Y), C, G),
                closed: G - C > 6.2,
                curved: !0,
              }));
          } else if (S === "SPLINE") {
            let Y = [],
              Z = [];
            for (let [C, G] of j)
              C === 11
                ? Y.push([+G, 0])
                : C === 21 && Y.length
                  ? (Y[Y.length - 1][1] = +G)
                  : C === 10
                    ? Z.push([+G, 0])
                    : C === 20 && Z.length && (Z[Z.length - 1][1] = +G);
            let T = Y.length > 1 ? Y : Z;
            T.length > 1 &&
              x.push({ ...B, pts: T, closed: !!(E(70) & 1), curved: !0 });
          } else if (S === "SOLID" || S === "TRACE")
            x.push({
              ...B,
              pts: [
                [E(10), E(20)],
                [E(11), E(21)],
                [E(13, E(12)), E(23, E(22))],
                [E(12), E(22)],
              ],
              closed: !0,
              fill: !0,
            });
          else if (S === "HATCH") {
            let Y = M(j).filter((Z) => Z.length > 2);
            Y.length && x.push({ ...B, loops: Y, solid: E(70) === 1 });
          } else
            S === "INSERT"
              ? x.push({
                  ...B,
                  name: z(2),
                  p: [E(10), E(20)],
                  sx: E(41, 1),
                  sy: E(42, 1),
                  rot: E(50) * F,
                })
              : S === "DIMENSION"
                ? x.push({
                    ...B,
                    dim: !0,
                    name: z(2),
                    p: [0, 0],
                    sx: 1,
                    sy: 1,
                    rot: 0,
                    abs: !0,
                  })
                : (S === "TEXT" || S === "MTEXT" || S === "ATTRIB") &&
                  x.push({
                    ...B,
                    type: "TEXT",
                    p:
                      S !== "MTEXT" && j.some((Y) => Y[0] === 11) && E(72)
                        ? [E(11), E(21)]
                        : [E(10), E(20)],
                    h: E(40, 1),
                    rot: E(50) * 1 * F,
                    text: j
                      .filter((Y) => Y[0] === 3 || Y[0] === 1)
                      .map((Y) => Y[1])
                      .join(""),
                  });
      }
    };
  for (; o < s.length;)
    if (s[o][0] === 2 && s[o][1] === "BLOCKS")
      for (o++; o < s.length && !(s[o][0] === 0 && s[o][1] === "ENDSEC");)
        if (s[o][0] === 0 && s[o][1] === "BLOCK") {
          o++;
          let x = "",
            N = [0, 0];
          for (; s[o] && s[o][0] !== 0;)
            (s[o][0] === 2 && (x = s[o][1]),
              s[o][0] === 10 && (N[0] = +s[o][1]),
              s[o][0] === 20 && (N[1] = +s[o][1]),
              o++);
          let H = [];
          (y(H, ["ENDBLK", "ENDSEC"]), (a[x] = { b: N, a: H }));
        } else o++;
    else if (s[o][0] === 2 && s[o][1] === "LAYER" && s[o - 1][1] === "TABLE")
      for (o++; o < s.length && !(s[o][0] === 0 && s[o][1] === "ENDTAB");)
        if (s[o][0] === 0 && s[o][1] === "LAYER") {
          o++;
          let x = "",
            N = !1;
          for (; s[o] && s[o][0] !== 0;)
            (s[o][0] === 2 && (x = s[o][1]),
              s[o][0] === 62 && +s[o][1] < 0 && (N = !0),
              s[o][0] === 70 && +s[o][1] & 1 && (N = !0),
              o++);
          N && i.add(x);
        } else o++;
    else
      s[o][0] === 2 && s[o][1] === "ENTITIES" && s[o - 1][1] === "SECTION"
        ? (o++, y(r, ["ENDSEC"]))
        : o++;
  let c = { paths: [], texts: [], w: 0, h: 0, pages: 1 },
    g = 0,
    p = (x) =>
      x
        .replace(/\\U\+([0-9a-f]{4})/gi, (N, H) =>
          String.fromCharCode(parseInt(H, 16)),
        )
        .replace(/\\P/g, " ")
        .replace(/\\[A-Za-z][^;\\]*;/g, "")
        .replace(/[{}]/g, "")
        .replace(/%%./g, "")
        .trim(),
    k = (x, N, H, S, j, E) => {
      for (let z of x) {
        let B = z.layer === "0" && H ? H : z.layer;
        if (!i.has(z.layer)) {
          if (z.loops) {
            g++;
            for (let F of z.loops)
              c.paths.push({
                pts: F.map(N),
                closed: !0,
                fill: !0,
                stroke: !1,
                fc: z.solid ? "solid" : "pattern",
                sc: "",
                lw: 0,
                layer: B,
                g,
                blk: S,
                ins: j,
              });
          } else if (z.pts && z.pts.length > 1)
            c.paths.push({
              pts: z.pts.map(N),
              closed: !!z.closed,
              curved: !!z.curved,
              stroke: !z.fill,
              fill: !!z.fill,
              fc: z.fill ? "solid" : "",
              sc: "",
              lw: 1,
              layer: B,
              g: ++g,
              blk: S,
              ins: j,
            });
          else if (z.type === "TEXT") {
            let F = N(z.p),
              Y = N([z.p[0] + Math.cos(z.rot), z.p[1] + Math.sin(z.rot)]),
              Z = Math.hypot(Y[0] - F[0], Y[1] - F[1]) || 1,
              T = p(z.text),
              C = z.h * Z;
            T &&
              c.texts.push({
                s: T,
                x: F[0],
                y: F[1],
                ux: (Y[0] - F[0]) / Z,
                uy: (Y[1] - F[1]) / Z,
                w: 0,
                h: C,
                cx: F[0],
                cy: F[1],
                layer: B,
              });
          } else if (z.name && a[z.name] && E < 8) {
            let F = a[z.name],
              Y = Math.cos(z.rot),
              Z = Math.sin(z.rot),
              T = z.abs
                ? N
                : (C) => {
                    let G = (C[0] - F.b[0]) * z.sx,
                      et = (C[1] - F.b[1]) * z.sy;
                    return N([
                      z.p[0] + G * Y - et * Z,
                      z.p[1] + G * Z + et * Y,
                    ]);
                  };
            k(
              F.a,
              T,
              z.dim ? "dim " + B : B,
              z.dim ? "" : S || z.name,
              j || ++g,
              E + 1,
            );
          }
        }
      }
    };
  if ((k(r, (x) => [x[0], -x[1]], "", "", 0, 0), !c.paths.length))
    throw new Error("empty-dxf");
  for (let x of c.paths) /^dim /.test(x.layer) && (x.layer = "dims");
  for (let x of c.texts) /^dim /.test(x.layer) && (x.layer = "dims");
  let A = { 1: 0.0254, 2: 0.3048, 4: 0.001, 5: 0.01, 6: 1, 14: 0.1 }[n],
    v = 1e18,
    u = -1e18;
  for (let x of c.paths)
    if (!/dim|text|anno|title/i.test(x.layer))
      for (let N of x.pts) ((v = Math.min(v, N[0])), (u = Math.max(u, N[0])));
  {
    let wl = c.paths.filter((E) => Gt(E.layer).wall),
      B = zn((wl.length > 3 ? wl : c.paths.filter((E) => !/dim|text|anno|title/i.test(E.layer))).flatMap((E) => E.pts)),
      q = Zi(c.paths).filter((E) => Math.abs(Math.abs(E.sw) - Math.PI / 2) < 0.35),
      dr = q.filter((E) => Gt(E.layer).door || /open/i.test(E.layer)),
      R = (dr.length ? dr : q.filter((E) => !Gt(E.layer).furn && !Gt(E.layer).san)).map((E) => E.r),
      ms = s.findIndex((E) => E[0] === 9 && E[1] === "$MEASUREMENT"),
      P = Plus.pickUnit({ span: Math.max(B[2] - B[0], B[3] - B[1]), arcs: R, declared: n,
        imperial: (ms >= 0 && +s[ms + 1][1] === 0) || c.texts.some((E) => /\d'\s*-?\s*\d+/.test(E.s)) });
    ((c.unit = P.unit), (c.guessed = P.guessed));
    // door swings drawn on a generic "openings" layer
    for (let E of q)
      if (!Gt(E.layer).door && /open/i.test(E.layer) && E.r * P.unit > 0.45 && E.r * P.unit < 1.4)
        for (let A of E.path) A.layer = "A-DOOR";
  }
  return c;
}
async function er(e, t, s) {
  let n = await e.getPage(t),
    o = n.getViewport({ scale: 1 }),
    a = await n.getOperatorList(),
    r = {};
  try {
    let z = await e.getOptionalContentConfig(),
      B = z.getGroups() || {};
    for (let F in B) r[F] = B[F].name;
  } catch {}
  let i = (z, B) => [
      z[0] * B[0] + z[2] * B[1],
      z[1] * B[0] + z[3] * B[1],
      z[0] * B[2] + z[2] * B[3],
      z[1] * B[2] + z[3] * B[3],
      z[0] * B[4] + z[2] * B[5] + z[4],
      z[1] * B[4] + z[3] * B[5] + z[5],
    ],
    h = { m: o.transform, lw: 1, sc: "0,0,0", fc: "0,0,0", dash: !1 },
    f = [],
    d = [],
    M = [],
    y = null,
    c = 0,
    g = (z) => Array.from(Object.values(z)).slice(0, 3).join(","),
    p = (z, B) => [
      h.m[0] * z + h.m[2] * B + h.m[4],
      h.m[1] * z + h.m[3] * B + h.m[5],
    ],
    k = [],
    A = null,
    v = 1,
    u = [1, 0, 0, 1, 0, 0],
    m = u,
    x = 1,
    N = (z) =>
      z >= 672 && z <= 698
        ? String.fromCharCode(1488 + z - 672)
        : z >= 3 && z <= 97
          ? String.fromCharCode(z + 29)
          : null,
    H = (z) => {
      if (!A?.arial || !Array.isArray(z)) return;
      let B = "",
        F = 0;
      for (let et of z) {
        if (typeof et == "number") {
          F -= (et / 1e3) * v * x;
          continue;
        }
        if (!et) continue;
        let nt = N(et.originalCharCode);
        if (nt == null) return;
        ((B += nt), (F += ((et.width || 500) / 1e3) * v * x));
      }
      if (!B.trim()) return;
      let Y = i(h.m, u),
        Z = Math.hypot(Y[0], Y[1]) || 1,
        T = Y[0] / Z,
        C = Y[1] / Z,
        G = v * Math.hypot(Y[2], Y[3]);
      ((F *= Z),
        k.push({
          s: B.trim(),
          x: Y[4],
          y: Y[5],
          ux: T,
          uy: C,
          w: F,
          h: G,
          cx: Y[4] + (T * F) / 2 + C * G * 0.33,
          cy: Y[5] + (C * F) / 2 - T * G * 0.33,
        }));
    },
    S = (z, B, F) => {
      if (!y) return;
      c++;
      let Y = Math.sqrt(Math.abs(h.m[0] * h.m[3] - h.m[1] * h.m[2]));
      for (let Z of y)
        Z.pts.length < 2 ||
          (F && (Z.closed = !0),
          M.push({
            pts: Z.pts,
            closed: Z.closed,
            curved: Z.curved,
            stroke: z,
            fill: B,
            sc: h.sc,
            fc: h.fc,
            lw: h.lw * Y,
            dash: h.dash,
            layer: (d.length && d[d.length - 1]) || "",
            g: c,
          }));
      y = null;
    };
  for (let z = 0; z < a.fnArray.length; z++) {
    let B = a.fnArray[z],
      F = a.argsArray[z];
    switch (B) {
      case s.beginText:
        u = m = [1, 0, 0, 1, 0, 0];
        break;
      case s.setTextMatrix:
        u = m = Array.from(Array.isArray(F[0]) || F[0]?.length ? F[0] : F);
        break;
      case s.moveText:
        u = m = i(m, [1, 0, 0, 1, F[0], F[1]]);
        break;
      case s.setHScale:
        x = F[0] > 3 ? F[0] / 100 : F[0];
        break;
      case s.setFont: {
        v = F[1];
        let Y = null;
        try {
          Y = n.commonObjs.get(F[0]);
        } catch {}
        A = {
          arial:
            !!Y &&
            /arial/i.test(Y.name || "") &&
            !!Y.composite &&
            /TrueType|CIDFontType2/i.test(Y.type || Y.subtype || "TrueType"),
        };
        break;
      }
      case s.showText:
        H(F[0]);
        break;
      case s.save:
        f.push({ ...h });
        break;
      case s.restore:
        f.length && (h = f.pop());
        break;
      case s.transform:
        h = { ...h, m: i(h.m, F) };
        break;
      case s.paintFormXObjectBegin:
        (f.push({ ...h }), F[0] && (h = { ...h, m: i(h.m, F[0]) }));
        break;
      case s.paintFormXObjectEnd:
        f.length && (h = f.pop());
        break;
      case s.setLineWidth:
        h.lw = F[0];
        break;
      case s.setDash:
        h.dash = !!(F[0] && F[0].length);
        break;
      case s.setStrokeRGBColor:
        h.sc = g(F);
        break;
      case s.setFillRGBColor:
        h.fc = g(F);
        break;
      case s.setFillColorN:
        h.fc = "pattern";
        break;
      case s.beginMarkedContentProps:
        d.push(
          F[0] === "OC" && F[1]
            ? (r[F[1].id] ?? (F[1].ids ? r[F[1].ids[0]] : "") ?? "")
            : d[d.length - 1] || "",
        );
        break;
      case s.beginMarkedContent:
        d.push(d[d.length - 1] || "");
        break;
      case s.endMarkedContent:
        d.pop();
        break;
      case s.constructPath: {
        let Y = F[0],
          Z = F[1],
          T = 0,
          C = null,
          G = [0, 0];
        y ||= [];
        let et = (Q, ot) => {
            ((C = { pts: [p(Q, ot)], closed: !1, curved: !1 }),
              y.push(C),
              (G = [Q, ot]));
          },
          nt = (Q, ot, q, st, mt, rt) => {
            C || et(G[0], G[1]);
            let lt = 8;
            for (let V = 1; V <= lt; V++) {
              let I = V / lt,
                _ = 1 - I;
              C.pts.push(
                p(
                  _ * _ * _ * G[0] +
                    3 * _ * _ * I * Q +
                    3 * _ * I * I * q +
                    I * I * I * mt,
                  _ * _ * _ * G[1] +
                    3 * _ * _ * I * ot +
                    3 * _ * I * I * st +
                    I * I * I * rt,
                ),
              );
            }
            ((C.curved = !0), (G = [mt, rt]));
          };
        for (let Q of Y)
          if (Q === s.moveTo) (et(Z[T], Z[T + 1]), (T += 2));
          else if (Q === s.lineTo)
            (C || et(G[0], G[1]),
              C.pts.push(p(Z[T], Z[T + 1])),
              (G = [Z[T], Z[T + 1]]),
              (T += 2));
          else if (Q === s.curveTo)
            (nt(Z[T], Z[T + 1], Z[T + 2], Z[T + 3], Z[T + 4], Z[T + 5]),
              (T += 6));
          else if (Q === s.curveTo2)
            (nt(G[0], G[1], Z[T], Z[T + 1], Z[T + 2], Z[T + 3]), (T += 4));
          else if (Q === s.curveTo3)
            (nt(Z[T], Z[T + 1], Z[T + 2], Z[T + 3], Z[T + 2], Z[T + 3]),
              (T += 4));
          else if (Q === s.rectangle) {
            let [ot, q, st, mt] = Z.slice(T, T + 4);
            ((T += 4),
              et(ot, q),
              C.pts.push(p(ot + st, q), p(ot + st, q + mt), p(ot, q + mt)),
              (C.closed = !0),
              (G = [ot, q]),
              (C = null));
          } else Q === s.closePath && C && (C.closed = !0);
        break;
      }
      case s.stroke:
        S(!0, !1);
        break;
      case s.closeStroke:
        S(!0, !1, !0);
        break;
      case s.fill:
      case s.eoFill:
        S(!1, !0, !0);
        break;
      case s.fillStroke:
      case s.eoFillStroke:
        S(!0, !0);
        break;
      case s.closeFillStroke:
      case s.closeEOFillStroke:
        S(!0, !0, !0);
        break;
      case s.endPath:
        y = null;
        break;
    }
  }
  let j = await n.getTextContent(),
    E = [];
  for (let z of j.items) {
    let B = (z.str || "").trim();
    if (!B) continue;
    let F = i(o.transform, z.transform),
      Y = Math.hypot(F[0], F[1]) || 1,
      Z = Math.hypot(F[2], F[3]),
      T = F[0] / Y,
      C = F[1] / Y;
    E.push({
      s: B,
      x: F[4],
      y: F[5],
      ux: T,
      uy: C,
      w: z.width,
      h: Z,
      cx: F[4] + (T * z.width) / 2 + C * Z * 0.33,
      cy: F[5] + (C * z.width) / 2 - T * Z * 0.33,
    });
  }
  for (let z of k) {
    let B = E.findIndex(
      (F) => Math.hypot(F.x - z.x, F.y - z.y) < Math.max(1, z.h * 0.3),
    );
    B >= 0 ? (E[B] = z) : E.push(z);
  }
  try {
    for (let z of await n.getAnnotations()) {
      let B = (z.contentsObj?.str || z.contents || "").trim();
      if (!B || B.length > 60 || !/SHX/i.test(z.titleObj?.str || z.title || ""))
        continue;
      let F = o.convertToViewportRectangle(z.rect),
        Y = Math.min(F[0], F[2]),
        Z = Math.max(F[0], F[2]),
        T = Math.min(F[1], F[3]),
        C = Math.max(F[1], F[3]),
        G = B.length > 1 && C - T > (Z - Y) * 1.2,
        et = G ? C - T : Z - Y,
        nt = G ? Z - Y : C - T,
        Q = (Y + Z) / 2,
        ot = (T + C) / 2;
      E.some((q) => q.s === B && Math.hypot(q.cx - Q, q.cy - ot) < nt) ||
        E.push({
          s: B,
          ux: G ? 0 : 1,
          uy: G ? -1 : 0,
          x: G ? Z : Y,
          y: C,
          w: et,
          h: nt,
          cx: Q,
          cy: ot,
        });
    }
  } catch {}
  return { w: o.width, h: o.height, paths: M, texts: E, pages: e.numPages };
}
var ca = (e, t, s) => {
    if (!t.has(e)) throw TypeError("Cannot " + s);
  },
  tt = (e, t, s) => (
    ca(e, t, "read from private field"),
    s ? s.call(e) : t.get(e)
  ),
  Vt = (e, t, s) => {
    if (t.has(e))
      throw TypeError("Cannot add the same private member more than once");
    t instanceof WeakSet ? t.add(e) : t.set(e, s);
  },
  ke = (e, t, s, n) => (
    ca(e, t, "write to private field"),
    n ? n.call(e, s) : t.set(e, s),
    s
  ),
  Ml = (e, t, s, n) => ({
    set _(o) {
      ke(e, t, o, s);
    },
    get _() {
      return tt(e, t, n);
    },
  }),
  Yt = (e, t, s) => (ca(e, t, "access private method"), s),
  Kt = new Uint8Array(8),
  ss = new DataView(Kt.buffer),
  Me = (e) => [((e % 256) + 256) % 256],
  ae = (e) => (ss.setUint16(0, e, !1), [Kt[0], Kt[1]]),
  xl = (e) => (ss.setInt16(0, e, !1), [Kt[0], Kt[1]]),
  nr = (e) => (ss.setUint32(0, e, !1), [Kt[1], Kt[2], Kt[3]]),
  Ct = (e) => (ss.setUint32(0, e, !1), [Kt[0], Kt[1], Kt[2], Kt[3]]),
  vl = (e) => (ss.setInt32(0, e, !1), [Kt[0], Kt[1], Kt[2], Kt[3]]),
  Ns = (e) => (
    ss.setUint32(0, Math.floor(e / 2 ** 32), !1),
    ss.setUint32(4, e, !1),
    [Kt[0], Kt[1], Kt[2], Kt[3], Kt[4], Kt[5], Kt[6], Kt[7]]
  ),
  ha = (e) => (ss.setInt16(0, 2 ** 8 * e, !1), [Kt[0], Kt[1]]),
  ts = (e) => (ss.setInt32(0, 2 ** 16 * e, !1), [Kt[0], Kt[1], Kt[2], Kt[3]]),
  Ko = (e) => (ss.setInt32(0, 2 ** 30 * e, !1), [Kt[0], Kt[1], Kt[2], Kt[3]]),
  je = (e, t = !1) => {
    let s = Array(e.length)
      .fill(null)
      .map((n, o) => e.charCodeAt(o));
    return (t && s.push(0), s);
  },
  bo = (e) => e && e[e.length - 1],
  fa = (e) => {
    let t;
    for (let s of e)
      (!t || s.presentationTimestamp > t.presentationTimestamp) && (t = s);
    return t;
  },
  es = (e, t, s = !0) => {
    let n = e * t;
    return s ? Math.round(n) : n;
  },
  or = (e) => {
    let t = e * (Math.PI / 180),
      s = Math.cos(t),
      n = Math.sin(t);
    return [s, n, 0, -n, s, 0, 0, 0, 1];
  },
  ar = or(0),
  ir = (e) => [
    ts(e[0]),
    ts(e[1]),
    Ko(e[2]),
    ts(e[3]),
    ts(e[4]),
    Ko(e[5]),
    ts(e[6]),
    ts(e[7]),
    Ko(e[8]),
  ],
  Bn = (e) =>
    !e || typeof e != "object"
      ? e
      : Array.isArray(e)
        ? e.map(Bn)
        : Object.fromEntries(Object.entries(e).map(([t, s]) => [t, Bn(s)])),
  rn = (e) => e >= 0 && e < 2 ** 32,
  be = (e, t, s) => ({
    type: e,
    contents: t && new Uint8Array(t.flat(10)),
    children: s,
  }),
  he = (e, t, s, n, o) => be(e, [Me(t), nr(s), n ?? []], o),
  kl = (e) => {
    let t = 512;
    return e.fragmented
      ? be("ftyp", [je("iso5"), Ct(t), je("iso5"), je("iso6"), je("mp41")])
      : be("ftyp", [
          je("isom"),
          Ct(t),
          je("isom"),
          e.holdsAvc ? je("avc1") : [],
          je("mp41"),
        ]);
  },
  ta = (e) => ({ type: "mdat", largeSize: e }),
  El = (e) => ({ type: "free", size: e }),
  ho = (e, t, s = !1) =>
    be("moov", null, [Tl(t, e), ...e.map((n) => Sl(n, t)), s ? nc(e) : null]),
  Tl = (e, t) => {
    let s = es(
        Math.max(
          0,
          ...t
            .filter((r) => r.samples.length > 0)
            .map((r) => {
              let i = fa(r.samples);
              return i.presentationTimestamp + i.duration;
            }),
        ),
        na,
      ),
      n = Math.max(...t.map((r) => r.id)) + 1,
      o = !rn(e) || !rn(s),
      a = o ? Ns : Ct;
    return he("mvhd", +o, 0, [
      a(e),
      a(e),
      Ct(na),
      a(s),
      ts(1),
      ha(1),
      Array(10).fill(0),
      ir(ar),
      Array(24).fill(0),
      Ct(n),
    ]);
  },
  Sl = (e, t) => be("trak", null, [Cl(e, t), zl(e, t)]),
  Cl = (e, t) => {
    let s = fa(e.samples),
      n = es(s ? s.presentationTimestamp + s.duration : 0, na),
      o = !rn(t) || !rn(n),
      a = o ? Ns : Ct,
      r;
    return (
      e.info.type === "video"
        ? (r =
            typeof e.info.rotation == "number"
              ? or(e.info.rotation)
              : e.info.rotation)
        : (r = ar),
      he("tkhd", +o, 3, [
        a(t),
        a(t),
        Ct(e.id),
        Ct(0),
        a(n),
        Array(8).fill(0),
        ae(0),
        ae(0),
        ha(e.info.type === "audio" ? 1 : 0),
        ae(0),
        ir(r),
        ts(e.info.type === "video" ? e.info.width : 0),
        ts(e.info.type === "video" ? e.info.height : 0),
      ])
    );
  },
  zl = (e, t) =>
    be("mdia", null, [
      Rl(e, t),
      Al(e.info.type === "video" ? "vide" : "soun"),
      Il(e),
    ]),
  Rl = (e, t) => {
    let s = fa(e.samples),
      n = es(s ? s.presentationTimestamp + s.duration : 0, e.timescale),
      o = !rn(t) || !rn(n),
      a = o ? Ns : Ct;
    return he("mdhd", +o, 0, [
      a(t),
      a(t),
      Ct(e.timescale),
      a(n),
      ae(21956),
      ae(0),
    ]);
  },
  Al = (e) =>
    he("hdlr", 0, 0, [
      je("mhlr"),
      je(e),
      Ct(0),
      Ct(0),
      Ct(0),
      je("mp4-muxer-hdlr", !0),
    ]),
  Il = (e) =>
    be("minf", null, [e.info.type === "video" ? Bl() : Ll(), Pl(), Nl(e)]),
  Bl = () => he("vmhd", 0, 1, [ae(0), ae(0), ae(0), ae(0)]),
  Ll = () => he("smhd", 0, 0, [ae(0), ae(0)]),
  Pl = () => be("dinf", null, [Hl()]),
  Hl = () => he("dref", 0, 0, [Ct(1)], [Fl()]),
  Fl = () => he("url ", 0, 1),
  Nl = (e) => {
    let t =
      e.compositionTimeOffsetTable.length > 1 ||
      e.compositionTimeOffsetTable.some(
        (s) => s.sampleCompositionTimeOffset !== 0,
      );
    return be("stbl", null, [
      Ol(e),
      ql(e),
      Jl(e),
      Kl(e),
      tc(e),
      ec(e),
      t ? sc(e) : null,
    ]);
  },
  Ol = (e) =>
    he(
      "stsd",
      0,
      0,
      [Ct(1)],
      [
        e.info.type === "video"
          ? Dl(dc[e.info.codec], e)
          : Ql(mc[e.info.codec], e),
      ],
    ),
  Dl = (e, t) =>
    be(
      e,
      [
        Array(6).fill(0),
        ae(1),
        ae(0),
        ae(0),
        Array(12).fill(0),
        ae(t.info.width),
        ae(t.info.height),
        Ct(4718592),
        Ct(4718592),
        Ct(0),
        ae(1),
        Array(32).fill(0),
        ae(24),
        xl(65535),
      ],
      [pc[t.info.codec](t), t.info.decoderConfig.colorSpace ? Wl(t) : null],
    ),
  jl = { bt709: 1, bt470bg: 5, smpte170m: 6 },
  _l = { bt709: 1, smpte170m: 6, "iec61966-2-1": 13 },
  Ul = { rgb: 0, bt709: 1, bt470bg: 5, smpte170m: 6 },
  Wl = (e) =>
    be("colr", [
      je("nclx"),
      ae(jl[e.info.decoderConfig.colorSpace.primaries]),
      ae(_l[e.info.decoderConfig.colorSpace.transfer]),
      ae(Ul[e.info.decoderConfig.colorSpace.matrix]),
      Me((e.info.decoderConfig.colorSpace.fullRange ? 1 : 0) << 7),
    ]),
  Gl = (e) =>
    e.info.decoderConfig &&
    be("avcC", [...new Uint8Array(e.info.decoderConfig.description)]),
  $l = (e) =>
    e.info.decoderConfig &&
    be("hvcC", [...new Uint8Array(e.info.decoderConfig.description)]),
  Vl = (e) => {
    if (!e.info.decoderConfig) return null;
    let t = e.info.decoderConfig;
    if (!t.colorSpace)
      throw new Error(
        "'colorSpace' is required in the decoder config for VP9.",
      );
    let s = t.codec.split("."),
      n = Number(s[1]),
      o = Number(s[2]),
      i = (Number(s[3]) << 4) + (0 << 1) + Number(t.colorSpace.fullRange);
    return he("vpcC", 1, 0, [Me(n), Me(o), Me(i), Me(2), Me(2), Me(2), ae(0)]);
  },
  Xl = () => {
    let s = (1 << 7) + 1;
    return be("av1C", [s, 0, 0, 0]);
  },
  Ql = (e, t) =>
    be(
      e,
      [
        Array(6).fill(0),
        ae(1),
        ae(0),
        ae(0),
        Ct(0),
        ae(t.info.numberOfChannels),
        ae(16),
        ae(0),
        ae(0),
        ts(t.info.sampleRate),
      ],
      [bc[t.info.codec](t)],
    ),
  Yl = (e) => {
    let t = new Uint8Array(e.info.decoderConfig.description);
    return he("esds", 0, 0, [
      Ct(58753152),
      Me(32 + t.byteLength),
      ae(1),
      Me(0),
      Ct(75530368),
      Me(18 + t.byteLength),
      Me(64),
      Me(21),
      nr(0),
      Ct(130071),
      Ct(130071),
      Ct(92307584),
      Me(t.byteLength),
      ...t,
      Ct(109084800),
      Me(1),
      Me(2),
    ]);
  },
  Zl = (e) => {
    let t = 3840,
      s = 0,
      n = e.info.decoderConfig?.description;
    if (n) {
      if (n.byteLength < 18)
        throw new TypeError(
          "Invalid decoder description provided for Opus; must be at least 18 bytes long.",
        );
      let o = ArrayBuffer.isView(n)
        ? new DataView(n.buffer, n.byteOffset, n.byteLength)
        : new DataView(n);
      ((t = o.getUint16(10, !0)), (s = o.getInt16(14, !0)));
    }
    return be("dOps", [
      Me(0),
      Me(e.info.numberOfChannels),
      ae(t),
      Ct(e.info.sampleRate),
      ha(s),
      Me(0),
    ]);
  },
  ql = (e) =>
    he("stts", 0, 0, [
      Ct(e.timeToSampleTable.length),
      e.timeToSampleTable.map((t) => [Ct(t.sampleCount), Ct(t.sampleDelta)]),
    ]),
  Jl = (e) => {
    if (e.samples.every((s) => s.type === "key")) return null;
    let t = [...e.samples.entries()].filter(([, s]) => s.type === "key");
    return he("stss", 0, 0, [Ct(t.length), t.map(([s]) => Ct(s + 1))]);
  },
  Kl = (e) =>
    he("stsc", 0, 0, [
      Ct(e.compactlyCodedChunkTable.length),
      e.compactlyCodedChunkTable.map((t) => [
        Ct(t.firstChunk),
        Ct(t.samplesPerChunk),
        Ct(1),
      ]),
    ]),
  tc = (e) =>
    he("stsz", 0, 0, [
      Ct(0),
      Ct(e.samples.length),
      e.samples.map((t) => Ct(t.size)),
    ]),
  ec = (e) =>
    e.finalizedChunks.length > 0 && bo(e.finalizedChunks).offset >= 2 ** 32
      ? he("co64", 0, 0, [
          Ct(e.finalizedChunks.length),
          e.finalizedChunks.map((t) => Ns(t.offset)),
        ])
      : he("stco", 0, 0, [
          Ct(e.finalizedChunks.length),
          e.finalizedChunks.map((t) => Ct(t.offset)),
        ]),
  sc = (e) =>
    he("ctts", 0, 0, [
      Ct(e.compositionTimeOffsetTable.length),
      e.compositionTimeOffsetTable.map((t) => [
        Ct(t.sampleCount),
        Ct(t.sampleCompositionTimeOffset),
      ]),
    ]),
  nc = (e) => be("mvex", null, e.map(oc)),
  oc = (e) => he("trex", 0, 0, [Ct(e.id), Ct(1), Ct(0), Ct(0), Ct(0)]),
  sr = (e, t) => be("moof", null, [ac(e), ...t.map(ic)]),
  ac = (e) => he("mfhd", 0, 0, [Ct(e)]),
  rr = (e) => {
    let t = 0,
      s = 0,
      n = 0,
      o = 0,
      a = e.type === "delta";
    return (
      (s |= +a),
      a ? (t |= 1) : (t |= 2),
      (t << 24) | (s << 16) | (n << 8) | o
    );
  },
  ic = (e) => be("traf", null, [rc(e), lc(e), cc(e)]),
  rc = (e) => {
    let t = 0;
    ((t |= 8), (t |= 16), (t |= 32), (t |= 131072));
    let s = e.currentChunk.samples[1] ?? e.currentChunk.samples[0],
      n = {
        duration: s.timescaleUnitsToNextSample,
        size: s.size,
        flags: rr(s),
      };
    return he("tfhd", 0, t, [
      Ct(e.id),
      Ct(n.duration),
      Ct(n.size),
      Ct(n.flags),
    ]);
  },
  lc = (e) =>
    he("tfdt", 1, 0, [Ns(es(e.currentChunk.startTimestamp, e.timescale))]),
  cc = (e) => {
    let t = e.currentChunk.samples.map((p) => p.timescaleUnitsToNextSample),
      s = e.currentChunk.samples.map((p) => p.size),
      n = e.currentChunk.samples.map(rr),
      o = e.currentChunk.samples.map((p) =>
        es(p.presentationTimestamp - p.decodeTimestamp, e.timescale),
      ),
      a = new Set(t),
      r = new Set(s),
      i = new Set(n),
      h = new Set(o),
      f = i.size === 2 && n[0] !== n[1],
      d = a.size > 1,
      M = r.size > 1,
      y = !f && i.size > 1,
      c = h.size > 1 || [...h].some((p) => p !== 0),
      g = 0;
    return (
      (g |= 1),
      (g |= 4 * +f),
      (g |= 256 * +d),
      (g |= 512 * +M),
      (g |= 1024 * +y),
      (g |= 2048 * +c),
      he("trun", 1, g, [
        Ct(e.currentChunk.samples.length),
        Ct(e.currentChunk.offset - e.currentChunk.moofOffset || 0),
        f ? Ct(n[0]) : [],
        e.currentChunk.samples.map((p, k) => [
          d ? Ct(t[k]) : [],
          M ? Ct(s[k]) : [],
          y ? Ct(n[k]) : [],
          c ? vl(o[k]) : [],
        ]),
      ])
    );
  },
  hc = (e) => be("mfra", null, [...e.map(fc), uc()]),
  fc = (e, t) =>
    he("tfra", 1, 0, [
      Ct(e.id),
      Ct(63),
      Ct(e.finalizedChunks.length),
      e.finalizedChunks.map((n) => [
        Ns(es(n.startTimestamp, e.timescale)),
        Ns(n.moofOffset),
        Ct(t + 1),
        Ct(1),
        Ct(1),
      ]),
    ]),
  uc = () => he("mfro", 0, 0, [Ct(0)]),
  dc = { avc: "avc1", hevc: "hvc1", vp9: "vp09", av1: "av01" },
  pc = { avc: Gl, hevc: $l, vp9: Vl, av1: Xl },
  mc = { aac: "mp4a", opus: "Opus" },
  bc = { aac: Yl, opus: Zl };
var vo = class {},
  ua = class extends vo {
    constructor() {
      (super(...arguments), (this.buffer = null));
    }
  },
  lr = class extends vo {
    constructor(e) {
      if ((super(), (this.options = e), typeof e != "object"))
        throw new TypeError(
          "StreamTarget requires an options object to be passed to its constructor.",
        );
      if (e.onData) {
        if (typeof e.onData != "function")
          throw new TypeError(
            "options.onData, when provided, must be a function.",
          );
        if (e.onData.length < 2)
          throw new TypeError(
            "options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.",
          );
      }
      if (e.chunked !== void 0 && typeof e.chunked != "boolean")
        throw new TypeError(
          "options.chunked, when provided, must be a boolean.",
        );
      if (
        e.chunkSize !== void 0 &&
        (!Number.isInteger(e.chunkSize) || e.chunkSize < 1024)
      )
        throw new TypeError(
          "options.chunkSize, when provided, must be an integer and not smaller than 1024.",
        );
    }
  },
  yc = class extends vo {
    constructor(e, t) {
      if (
        (super(),
        (this.stream = e),
        (this.options = t),
        !(e instanceof FileSystemWritableFileStream))
      )
        throw new TypeError(
          "FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.",
        );
      if (t !== void 0 && typeof t != "object")
        throw new TypeError(
          "FileSystemWritableFileStreamTarget's options, when provided, must be an object.",
        );
      if (
        t &&
        t.chunkSize !== void 0 &&
        (!Number.isInteger(t.chunkSize) || t.chunkSize <= 0)
      )
        throw new TypeError(
          "options.chunkSize, when provided, must be a positive integer",
        );
    }
  },
  Bs,
  nn,
  cr = class {
    constructor() {
      ((this.pos = 0),
        Vt(this, Bs, new Uint8Array(8)),
        Vt(this, nn, new DataView(tt(this, Bs).buffer)),
        (this.offsets = new WeakMap()));
    }
    seek(e) {
      this.pos = e;
    }
    writeU32(e) {
      (tt(this, nn).setUint32(0, e, !1),
        this.write(tt(this, Bs).subarray(0, 4)));
    }
    writeU64(e) {
      (tt(this, nn).setUint32(0, Math.floor(e / 2 ** 32), !1),
        tt(this, nn).setUint32(4, e, !1),
        this.write(tt(this, Bs).subarray(0, 8)));
    }
    writeAscii(e) {
      for (let t = 0; t < e.length; t++)
        (tt(this, nn).setUint8(t % 8, e.charCodeAt(t)),
          t % 8 === 7 && this.write(tt(this, Bs)));
      e.length % 8 !== 0 && this.write(tt(this, Bs).subarray(0, e.length % 8));
    }
    writeBox(e) {
      if ((this.offsets.set(e, this.pos), e.contents && !e.children))
        (this.writeBoxHeader(e, e.size ?? e.contents.byteLength + 8),
          this.write(e.contents));
      else {
        let t = this.pos;
        if (
          (this.writeBoxHeader(e, 0),
          e.contents && this.write(e.contents),
          e.children)
        )
          for (let o of e.children) o && this.writeBox(o);
        let s = this.pos,
          n = e.size ?? s - t;
        (this.seek(t), this.writeBoxHeader(e, n), this.seek(s));
      }
    }
    writeBoxHeader(e, t) {
      (this.writeU32(e.largeSize ? 1 : t),
        this.writeAscii(e.type),
        e.largeSize && this.writeU64(t));
    }
    measureBoxHeader(e) {
      return 8 + (e.largeSize ? 8 : 0);
    }
    patchBox(e) {
      let t = this.pos;
      (this.seek(this.offsets.get(e)), this.writeBox(e), this.seek(t));
    }
    measureBox(e) {
      if (e.contents && !e.children)
        return this.measureBoxHeader(e) + e.contents.byteLength;
      {
        let t = this.measureBoxHeader(e);
        if ((e.contents && (t += e.contents.byteLength), e.children))
          for (let s of e.children) s && (t += this.measureBox(s));
        return t;
      }
    }
  };
Bs = new WeakMap();
nn = new WeakMap();
var fo,
  Fs,
  Nn,
  An,
  uo,
  ea,
  gc = class extends cr {
    constructor(e) {
      (super(),
        Vt(this, uo),
        Vt(this, fo, void 0),
        Vt(this, Fs, new ArrayBuffer(2 ** 16)),
        Vt(this, Nn, new Uint8Array(tt(this, Fs))),
        Vt(this, An, 0),
        ke(this, fo, e));
    }
    write(e) {
      (Yt(this, uo, ea).call(this, this.pos + e.byteLength),
        tt(this, Nn).set(e, this.pos),
        (this.pos += e.byteLength),
        ke(this, An, Math.max(tt(this, An), this.pos)));
    }
    finalize() {
      (Yt(this, uo, ea).call(this, this.pos),
        (tt(this, fo).buffer = tt(this, Fs).slice(
          0,
          Math.max(tt(this, An), this.pos),
        )));
    }
  };
fo = new WeakMap();
Fs = new WeakMap();
Nn = new WeakMap();
An = new WeakMap();
uo = new WeakSet();
ea = function (e) {
  let t = tt(this, Fs).byteLength;
  for (; t < e;) t *= 2;
  if (t === tt(this, Fs).byteLength) return;
  let s = new ArrayBuffer(t),
    n = new Uint8Array(s);
  (n.set(tt(this, Nn), 0), ke(this, Fs, s), ke(this, Nn, n));
};
var wc = 2 ** 24,
  Mc = 2,
  Ln,
  Ls,
  In,
  fs,
  Ne,
  yo,
  sa,
  da,
  hr,
  pa,
  fr,
  Pn,
  go,
  ma = class extends cr {
    constructor(e) {
      (super(),
        Vt(this, yo),
        Vt(this, da),
        Vt(this, pa),
        Vt(this, Pn),
        Vt(this, Ln, void 0),
        Vt(this, Ls, []),
        Vt(this, In, void 0),
        Vt(this, fs, void 0),
        Vt(this, Ne, []),
        ke(this, Ln, e),
        ke(this, In, e.options?.chunked ?? !1),
        ke(this, fs, e.options?.chunkSize ?? wc));
    }
    write(e) {
      (tt(this, Ls).push({ data: e.slice(), start: this.pos }),
        (this.pos += e.byteLength));
    }
    flush() {
      if (tt(this, Ls).length === 0) return;
      let e = [],
        t = [...tt(this, Ls)].sort((s, n) => s.start - n.start);
      e.push({ start: t[0].start, size: t[0].data.byteLength });
      for (let s = 1; s < t.length; s++) {
        let n = e[e.length - 1],
          o = t[s];
        o.start <= n.start + n.size
          ? (n.size = Math.max(n.size, o.start + o.data.byteLength - n.start))
          : e.push({ start: o.start, size: o.data.byteLength });
      }
      for (let s of e) {
        s.data = new Uint8Array(s.size);
        for (let n of tt(this, Ls))
          s.start <= n.start &&
            n.start < s.start + s.size &&
            s.data.set(n.data, n.start - s.start);
        tt(this, In)
          ? (Yt(this, yo, sa).call(this, s.data, s.start),
            Yt(this, Pn, go).call(this))
          : tt(this, Ln).options.onData?.(s.data, s.start);
      }
      tt(this, Ls).length = 0;
    }
    finalize() {
      tt(this, In) && Yt(this, Pn, go).call(this, !0);
    }
  };
Ln = new WeakMap();
Ls = new WeakMap();
In = new WeakMap();
fs = new WeakMap();
Ne = new WeakMap();
yo = new WeakSet();
sa = function (e, t) {
  let s = tt(this, Ne).findIndex(
    (i) => i.start <= t && t < i.start + tt(this, fs),
  );
  s === -1 && (s = Yt(this, pa, fr).call(this, t));
  let n = tt(this, Ne)[s],
    o = t - n.start,
    a = e.subarray(0, Math.min(tt(this, fs) - o, e.byteLength));
  n.data.set(a, o);
  let r = { start: o, end: o + a.byteLength };
  if (
    (Yt(this, da, hr).call(this, n, r),
    n.written[0].start === 0 &&
      n.written[0].end === tt(this, fs) &&
      (n.shouldFlush = !0),
    tt(this, Ne).length > Mc)
  ) {
    for (let i = 0; i < tt(this, Ne).length - 1; i++)
      tt(this, Ne)[i].shouldFlush = !0;
    Yt(this, Pn, go).call(this);
  }
  a.byteLength < e.byteLength &&
    Yt(this, yo, sa).call(this, e.subarray(a.byteLength), t + a.byteLength);
};
da = new WeakSet();
hr = function (e, t) {
  let s = 0,
    n = e.written.length - 1,
    o = -1;
  for (; s <= n;) {
    let a = Math.floor(s + (n - s + 1) / 2);
    e.written[a].start <= t.start ? ((s = a + 1), (o = a)) : (n = a - 1);
  }
  for (
    e.written.splice(o + 1, 0, t),
      (o === -1 || e.written[o].end < t.start) && o++;
    o < e.written.length - 1 && e.written[o].end >= e.written[o + 1].start;
  )
    ((e.written[o].end = Math.max(e.written[o].end, e.written[o + 1].end)),
      e.written.splice(o + 1, 1));
};
pa = new WeakSet();
fr = function (e) {
  let s = {
    start: Math.floor(e / tt(this, fs)) * tt(this, fs),
    data: new Uint8Array(tt(this, fs)),
    written: [],
    shouldFlush: !1,
  };
  return (
    tt(this, Ne).push(s),
    tt(this, Ne).sort((n, o) => n.start - o.start),
    tt(this, Ne).indexOf(s)
  );
};
Pn = new WeakSet();
go = function (e = !1) {
  for (let t = 0; t < tt(this, Ne).length; t++) {
    let s = tt(this, Ne)[t];
    if (!(!s.shouldFlush && !e)) {
      for (let n of s.written)
        tt(this, Ln).options.onData?.(
          s.data.subarray(n.start, n.end),
          s.start + n.start,
        );
      tt(this, Ne).splice(t--, 1);
    }
  }
};
var xc = class extends ma {
    constructor(e) {
      super(
        new lr({
          onData: (t, s) =>
            e.stream.write({ type: "write", data: t, position: s }),
          chunked: !0,
          chunkSize: e.options?.chunkSize,
        }),
      );
    }
  },
  na = 1e3,
  vc = ["avc", "hevc", "vp9", "av1"],
  kc = ["aac", "opus"],
  Ec = 2082844800,
  Tc = ["strict", "offset", "cross-track-offset"],
  Lt,
  _t,
  wo,
  Fe,
  Te,
  ve,
  on,
  an,
  ba,
  Ps,
  Hs,
  Hn,
  oa,
  ur,
  aa,
  dr,
  ya,
  pr,
  ia,
  mr,
  ga,
  br,
  po,
  ra,
  Ke,
  hs,
  wa,
  yr,
  Fn,
  Mo,
  xo,
  Ma,
  ln,
  On,
  mo,
  la,
  gr = class {
    constructor(e) {
      if (
        (Vt(this, oa),
        Vt(this, aa),
        Vt(this, ya),
        Vt(this, ia),
        Vt(this, ga),
        Vt(this, po),
        Vt(this, Ke),
        Vt(this, wa),
        Vt(this, Fn),
        Vt(this, xo),
        Vt(this, ln),
        Vt(this, mo),
        Vt(this, Lt, void 0),
        Vt(this, _t, void 0),
        Vt(this, wo, void 0),
        Vt(this, Fe, void 0),
        Vt(this, Te, null),
        Vt(this, ve, null),
        Vt(this, on, Math.floor(Date.now() / 1e3) + Ec),
        Vt(this, an, []),
        Vt(this, ba, 1),
        Vt(this, Ps, []),
        Vt(this, Hs, []),
        Vt(this, Hn, !1),
        Yt(this, oa, ur).call(this, e),
        (e.video = Bn(e.video)),
        (e.audio = Bn(e.audio)),
        (e.fastStart = Bn(e.fastStart)),
        (this.target = e.target),
        ke(this, Lt, { firstTimestampBehavior: "strict", ...e }),
        e.target instanceof ua)
      )
        ke(this, _t, new gc(e.target));
      else if (e.target instanceof lr) ke(this, _t, new ma(e.target));
      else if (e.target instanceof yc) ke(this, _t, new xc(e.target));
      else throw new Error(`Invalid target: ${e.target}`);
      (Yt(this, ia, mr).call(this), Yt(this, aa, dr).call(this));
    }
    addVideoChunk(e, t, s, n) {
      if (!(e instanceof EncodedVideoChunk))
        throw new TypeError(
          "addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.",
        );
      if (t && typeof t != "object")
        throw new TypeError(
          "addVideoChunk's second argument (meta), when provided, must be an object.",
        );
      if (s !== void 0 && (!Number.isFinite(s) || s < 0))
        throw new TypeError(
          "addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.",
        );
      if (n !== void 0 && !Number.isFinite(n))
        throw new TypeError(
          "addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.",
        );
      let o = new Uint8Array(e.byteLength);
      (e.copyTo(o),
        this.addVideoChunkRaw(o, e.type, s ?? e.timestamp, e.duration, t, n));
    }
    addVideoChunkRaw(e, t, s, n, o, a) {
      if (!(e instanceof Uint8Array))
        throw new TypeError(
          "addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.",
        );
      if (t !== "key" && t !== "delta")
        throw new TypeError(
          "addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.",
        );
      if (!Number.isFinite(s) || s < 0)
        throw new TypeError(
          "addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.",
        );
      if (!Number.isFinite(n) || n < 0)
        throw new TypeError(
          "addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.",
        );
      if (o && typeof o != "object")
        throw new TypeError(
          "addVideoChunkRaw's fifth argument (meta), when provided, must be an object.",
        );
      if (a !== void 0 && !Number.isFinite(a))
        throw new TypeError(
          "addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.",
        );
      if ((Yt(this, mo, la).call(this), !tt(this, Lt).video))
        throw new Error("No video track declared.");
      if (
        typeof tt(this, Lt).fastStart == "object" &&
        tt(this, Te).samples.length ===
          tt(this, Lt).fastStart.expectedVideoChunks
      )
        throw new Error(
          `Cannot add more video chunks than specified in 'fastStart' (${tt(this, Lt).fastStart.expectedVideoChunks}).`,
        );
      let r = Yt(this, po, ra).call(this, tt(this, Te), e, t, s, n, o, a);
      if (tt(this, Lt).fastStart === "fragmented" && tt(this, ve)) {
        for (
          ;
          tt(this, Hs).length > 0 &&
          tt(this, Hs)[0].decodeTimestamp <= r.decodeTimestamp;
        ) {
          let i = tt(this, Hs).shift();
          Yt(this, Ke, hs).call(this, tt(this, ve), i);
        }
        r.decodeTimestamp <= tt(this, ve).lastDecodeTimestamp
          ? Yt(this, Ke, hs).call(this, tt(this, Te), r)
          : tt(this, Ps).push(r);
      } else Yt(this, Ke, hs).call(this, tt(this, Te), r);
    }
    addAudioChunk(e, t, s) {
      if (!(e instanceof EncodedAudioChunk))
        throw new TypeError(
          "addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.",
        );
      if (t && typeof t != "object")
        throw new TypeError(
          "addAudioChunk's second argument (meta), when provided, must be an object.",
        );
      if (s !== void 0 && (!Number.isFinite(s) || s < 0))
        throw new TypeError(
          "addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.",
        );
      let n = new Uint8Array(e.byteLength);
      (e.copyTo(n),
        this.addAudioChunkRaw(n, e.type, s ?? e.timestamp, e.duration, t));
    }
    addAudioChunkRaw(e, t, s, n, o) {
      if (!(e instanceof Uint8Array))
        throw new TypeError(
          "addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.",
        );
      if (t !== "key" && t !== "delta")
        throw new TypeError(
          "addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.",
        );
      if (!Number.isFinite(s) || s < 0)
        throw new TypeError(
          "addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.",
        );
      if (!Number.isFinite(n) || n < 0)
        throw new TypeError(
          "addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.",
        );
      if (o && typeof o != "object")
        throw new TypeError(
          "addAudioChunkRaw's fifth argument (meta), when provided, must be an object.",
        );
      if ((Yt(this, mo, la).call(this), !tt(this, Lt).audio))
        throw new Error("No audio track declared.");
      if (
        typeof tt(this, Lt).fastStart == "object" &&
        tt(this, ve).samples.length ===
          tt(this, Lt).fastStart.expectedAudioChunks
      )
        throw new Error(
          `Cannot add more audio chunks than specified in 'fastStart' (${tt(this, Lt).fastStart.expectedAudioChunks}).`,
        );
      let a = Yt(this, po, ra).call(this, tt(this, ve), e, t, s, n, o);
      if (tt(this, Lt).fastStart === "fragmented" && tt(this, Te)) {
        for (
          ;
          tt(this, Ps).length > 0 &&
          tt(this, Ps)[0].decodeTimestamp <= a.decodeTimestamp;
        ) {
          let r = tt(this, Ps).shift();
          Yt(this, Ke, hs).call(this, tt(this, Te), r);
        }
        a.decodeTimestamp <= tt(this, Te).lastDecodeTimestamp
          ? Yt(this, Ke, hs).call(this, tt(this, ve), a)
          : tt(this, Hs).push(a);
      } else Yt(this, Ke, hs).call(this, tt(this, ve), a);
    }
    finalize() {
      if (tt(this, Hn))
        throw new Error("Cannot finalize a muxer more than once.");
      if (tt(this, Lt).fastStart === "fragmented") {
        for (let t of tt(this, Ps))
          Yt(this, Ke, hs).call(this, tt(this, Te), t);
        for (let t of tt(this, Hs))
          Yt(this, Ke, hs).call(this, tt(this, ve), t);
        Yt(this, xo, Ma).call(this, !1);
      } else
        (tt(this, Te) && Yt(this, Fn, Mo).call(this, tt(this, Te)),
          tt(this, ve) && Yt(this, Fn, Mo).call(this, tt(this, ve)));
      let e = [tt(this, Te), tt(this, ve)].filter(Boolean);
      if (tt(this, Lt).fastStart === "in-memory") {
        let t;
        for (let n = 0; n < 2; n++) {
          let o = ho(e, tt(this, on)),
            a = tt(this, _t).measureBox(o);
          t = tt(this, _t).measureBox(tt(this, Fe));
          let r = tt(this, _t).pos + a + t;
          for (let i of tt(this, an)) {
            i.offset = r;
            for (let { data: h } of i.samples)
              ((r += h.byteLength), (t += h.byteLength));
          }
          if (r < 2 ** 32) break;
          t >= 2 ** 32 && (tt(this, Fe).largeSize = !0);
        }
        let s = ho(e, tt(this, on));
        (tt(this, _t).writeBox(s),
          (tt(this, Fe).size = t),
          tt(this, _t).writeBox(tt(this, Fe)));
        for (let n of tt(this, an))
          for (let o of n.samples)
            (tt(this, _t).write(o.data), (o.data = null));
      } else if (tt(this, Lt).fastStart === "fragmented") {
        let t = tt(this, _t).pos,
          s = hc(e);
        tt(this, _t).writeBox(s);
        let n = tt(this, _t).pos - t;
        (tt(this, _t).seek(tt(this, _t).pos - 4), tt(this, _t).writeU32(n));
      } else {
        let t = tt(this, _t).offsets.get(tt(this, Fe)),
          s = tt(this, _t).pos - t;
        ((tt(this, Fe).size = s),
          (tt(this, Fe).largeSize = s >= 2 ** 32),
          tt(this, _t).patchBox(tt(this, Fe)));
        let n = ho(e, tt(this, on));
        if (typeof tt(this, Lt).fastStart == "object") {
          (tt(this, _t).seek(tt(this, wo)), tt(this, _t).writeBox(n));
          let o = t - tt(this, _t).pos;
          tt(this, _t).writeBox(El(o));
        } else tt(this, _t).writeBox(n);
      }
      (Yt(this, ln, On).call(this), tt(this, _t).finalize(), ke(this, Hn, !0));
    }
  };
Lt = new WeakMap();
_t = new WeakMap();
wo = new WeakMap();
Fe = new WeakMap();
Te = new WeakMap();
ve = new WeakMap();
on = new WeakMap();
an = new WeakMap();
ba = new WeakMap();
Ps = new WeakMap();
Hs = new WeakMap();
Hn = new WeakMap();
oa = new WeakSet();
ur = function (e) {
  if (typeof e != "object")
    throw new TypeError(
      "The muxer requires an options object to be passed to its constructor.",
    );
  if (!(e.target instanceof vo))
    throw new TypeError(
      "The target must be provided and an instance of Target.",
    );
  if (e.video) {
    if (!vc.includes(e.video.codec))
      throw new TypeError(`Unsupported video codec: ${e.video.codec}`);
    if (!Number.isInteger(e.video.width) || e.video.width <= 0)
      throw new TypeError(
        `Invalid video width: ${e.video.width}. Must be a positive integer.`,
      );
    if (!Number.isInteger(e.video.height) || e.video.height <= 0)
      throw new TypeError(
        `Invalid video height: ${e.video.height}. Must be a positive integer.`,
      );
    let t = e.video.rotation;
    if (typeof t == "number" && ![0, 90, 180, 270].includes(t))
      throw new TypeError(
        `Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`,
      );
    if (
      Array.isArray(t) &&
      (t.length !== 9 || t.some((s) => typeof s != "number"))
    )
      throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);
    if (
      e.video.frameRate !== void 0 &&
      (!Number.isInteger(e.video.frameRate) || e.video.frameRate <= 0)
    )
      throw new TypeError(
        `Invalid video frame rate: ${e.video.frameRate}. Must be a positive integer.`,
      );
  }
  if (e.audio) {
    if (!kc.includes(e.audio.codec))
      throw new TypeError(`Unsupported audio codec: ${e.audio.codec}`);
    if (
      !Number.isInteger(e.audio.numberOfChannels) ||
      e.audio.numberOfChannels <= 0
    )
      throw new TypeError(
        `Invalid number of audio channels: ${e.audio.numberOfChannels}. Must be a positive integer.`,
      );
    if (!Number.isInteger(e.audio.sampleRate) || e.audio.sampleRate <= 0)
      throw new TypeError(
        `Invalid audio sample rate: ${e.audio.sampleRate}. Must be a positive integer.`,
      );
  }
  if (e.firstTimestampBehavior && !Tc.includes(e.firstTimestampBehavior))
    throw new TypeError(
      `Invalid first timestamp behavior: ${e.firstTimestampBehavior}`,
    );
  if (typeof e.fastStart == "object") {
    if (e.video) {
      if (e.fastStart.expectedVideoChunks === void 0)
        throw new TypeError(
          "'fastStart' is an object but is missing property 'expectedVideoChunks'.",
        );
      if (
        !Number.isInteger(e.fastStart.expectedVideoChunks) ||
        e.fastStart.expectedVideoChunks < 0
      )
        throw new TypeError(
          "'expectedVideoChunks' must be a non-negative integer.",
        );
    }
    if (e.audio) {
      if (e.fastStart.expectedAudioChunks === void 0)
        throw new TypeError(
          "'fastStart' is an object but is missing property 'expectedAudioChunks'.",
        );
      if (
        !Number.isInteger(e.fastStart.expectedAudioChunks) ||
        e.fastStart.expectedAudioChunks < 0
      )
        throw new TypeError(
          "'expectedAudioChunks' must be a non-negative integer.",
        );
    }
  } else if (![!1, "in-memory", "fragmented"].includes(e.fastStart))
    throw new TypeError(
      "'fastStart' option must be false, 'in-memory', 'fragmented' or an object.",
    );
  if (
    e.minFragmentDuration !== void 0 &&
    (!Number.isFinite(e.minFragmentDuration) || e.minFragmentDuration < 0)
  )
    throw new TypeError("'minFragmentDuration' must be a non-negative number.");
};
aa = new WeakSet();
dr = function () {
  if (
    (tt(this, _t).writeBox(
      kl({
        holdsAvc: tt(this, Lt).video?.codec === "avc",
        fragmented: tt(this, Lt).fastStart === "fragmented",
      }),
    ),
    ke(this, wo, tt(this, _t).pos),
    tt(this, Lt).fastStart === "in-memory")
  )
    ke(this, Fe, ta(!1));
  else if (tt(this, Lt).fastStart !== "fragmented") {
    if (typeof tt(this, Lt).fastStart == "object") {
      let e = Yt(this, ya, pr).call(this);
      tt(this, _t).seek(tt(this, _t).pos + e);
    }
    (ke(this, Fe, ta(!0)), tt(this, _t).writeBox(tt(this, Fe)));
  }
  Yt(this, ln, On).call(this);
};
ya = new WeakSet();
pr = function () {
  if (typeof tt(this, Lt).fastStart != "object") return;
  let e = 0,
    t = [
      tt(this, Lt).fastStart.expectedVideoChunks,
      tt(this, Lt).fastStart.expectedAudioChunks,
    ];
  for (let s of t)
    s &&
      ((e += 8 * Math.ceil((2 / 3) * s)),
      (e += 4 * s),
      (e += 12 * Math.ceil((2 / 3) * s)),
      (e += 4 * s),
      (e += 8 * s));
  return ((e += 4096), e);
};
ia = new WeakSet();
mr = function () {
  if (
    (tt(this, Lt).video &&
      ke(this, Te, {
        id: 1,
        info: {
          type: "video",
          codec: tt(this, Lt).video.codec,
          width: tt(this, Lt).video.width,
          height: tt(this, Lt).video.height,
          rotation: tt(this, Lt).video.rotation ?? 0,
          decoderConfig: null,
        },
        timescale: tt(this, Lt).video.frameRate ?? 57600,
        samples: [],
        finalizedChunks: [],
        currentChunk: null,
        firstDecodeTimestamp: void 0,
        lastDecodeTimestamp: -1,
        timeToSampleTable: [],
        compositionTimeOffsetTable: [],
        lastTimescaleUnits: null,
        lastSample: null,
        compactlyCodedChunkTable: [],
      }),
    tt(this, Lt).audio &&
      (ke(this, ve, {
        id: tt(this, Lt).video ? 2 : 1,
        info: {
          type: "audio",
          codec: tt(this, Lt).audio.codec,
          numberOfChannels: tt(this, Lt).audio.numberOfChannels,
          sampleRate: tt(this, Lt).audio.sampleRate,
          decoderConfig: null,
        },
        timescale: tt(this, Lt).audio.sampleRate,
        samples: [],
        finalizedChunks: [],
        currentChunk: null,
        firstDecodeTimestamp: void 0,
        lastDecodeTimestamp: -1,
        timeToSampleTable: [],
        compositionTimeOffsetTable: [],
        lastTimescaleUnits: null,
        lastSample: null,
        compactlyCodedChunkTable: [],
      }),
      tt(this, Lt).audio.codec === "aac"))
  ) {
    let e = Yt(this, ga, br).call(
      this,
      2,
      tt(this, Lt).audio.sampleRate,
      tt(this, Lt).audio.numberOfChannels,
    );
    tt(this, ve).info.decoderConfig = {
      codec: tt(this, Lt).audio.codec,
      description: e,
      numberOfChannels: tt(this, Lt).audio.numberOfChannels,
      sampleRate: tt(this, Lt).audio.sampleRate,
    };
  }
};
ga = new WeakSet();
br = function (e, t, s) {
  let o = [
      96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3,
      7350,
    ].indexOf(t),
    a = s,
    r = "";
  ((r += e.toString(2).padStart(5, "0")),
    (r += o.toString(2).padStart(4, "0")),
    o === 15 && (r += t.toString(2).padStart(24, "0")),
    (r += a.toString(2).padStart(4, "0")));
  let i = Math.ceil(r.length / 8) * 8;
  r = r.padEnd(i, "0");
  let h = new Uint8Array(r.length / 8);
  for (let f = 0; f < r.length; f += 8)
    h[f / 8] = parseInt(r.slice(f, f + 8), 2);
  return h;
};
po = new WeakSet();
ra = function (e, t, s, n, o, a, r) {
  let i = n / 1e6,
    h = (n - (r ?? 0)) / 1e6,
    f = o / 1e6,
    d = Yt(this, wa, yr).call(this, i, h, e);
  return (
    (i = d.presentationTimestamp),
    (h = d.decodeTimestamp),
    a?.decoderConfig &&
      (e.info.decoderConfig === null
        ? (e.info.decoderConfig = a.decoderConfig)
        : Object.assign(e.info.decoderConfig, a.decoderConfig)),
    {
      presentationTimestamp: i,
      decodeTimestamp: h,
      duration: f,
      data: t,
      size: t.byteLength,
      type: s,
      timescaleUnitsToNextSample: es(f, e.timescale),
    }
  );
};
Ke = new WeakSet();
hs = function (e, t) {
  tt(this, Lt).fastStart !== "fragmented" && e.samples.push(t);
  let s = es(t.presentationTimestamp - t.decodeTimestamp, e.timescale);
  if (e.lastTimescaleUnits !== null) {
    let o = es(t.decodeTimestamp, e.timescale, !1),
      a = Math.round(o - e.lastTimescaleUnits);
    if (
      ((e.lastTimescaleUnits += a),
      (e.lastSample.timescaleUnitsToNextSample = a),
      tt(this, Lt).fastStart !== "fragmented")
    ) {
      let r = bo(e.timeToSampleTable);
      r.sampleCount === 1
        ? ((r.sampleDelta = a), r.sampleCount++)
        : r.sampleDelta === a
          ? r.sampleCount++
          : (r.sampleCount--,
            e.timeToSampleTable.push({ sampleCount: 2, sampleDelta: a }));
      let i = bo(e.compositionTimeOffsetTable);
      i.sampleCompositionTimeOffset === s
        ? i.sampleCount++
        : e.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: s,
          });
    }
  } else
    ((e.lastTimescaleUnits = 0),
      tt(this, Lt).fastStart !== "fragmented" &&
        (e.timeToSampleTable.push({
          sampleCount: 1,
          sampleDelta: es(t.duration, e.timescale),
        }),
        e.compositionTimeOffsetTable.push({
          sampleCount: 1,
          sampleCompositionTimeOffset: s,
        })));
  e.lastSample = t;
  let n = !1;
  if (!e.currentChunk) n = !0;
  else {
    let o = t.presentationTimestamp - e.currentChunk.startTimestamp;
    if (tt(this, Lt).fastStart === "fragmented") {
      let a = tt(this, Te) ?? tt(this, ve),
        r = tt(this, Lt).minFragmentDuration ?? 1;
      e === a &&
        t.type === "key" &&
        o >= r &&
        ((n = !0), Yt(this, xo, Ma).call(this));
    } else n = o >= 0.5;
  }
  (n &&
    (e.currentChunk && Yt(this, Fn, Mo).call(this, e),
    (e.currentChunk = {
      startTimestamp: t.presentationTimestamp,
      samples: [],
    })),
    e.currentChunk.samples.push(t));
};
wa = new WeakSet();
yr = function (e, t, s) {
  let n = tt(this, Lt).firstTimestampBehavior === "strict",
    o = s.lastDecodeTimestamp === -1;
  if (n && o && t !== 0)
    throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);
  if (
    tt(this, Lt).firstTimestampBehavior === "offset" ||
    tt(this, Lt).firstTimestampBehavior === "cross-track-offset"
  ) {
    s.firstDecodeTimestamp === void 0 && (s.firstDecodeTimestamp = t);
    let r;
    (tt(this, Lt).firstTimestampBehavior === "offset"
      ? (r = s.firstDecodeTimestamp)
      : (r = Math.min(
          tt(this, Te)?.firstDecodeTimestamp ?? 1 / 0,
          tt(this, ve)?.firstDecodeTimestamp ?? 1 / 0,
        )),
      (t -= r),
      (e -= r));
  }
  if (t < s.lastDecodeTimestamp)
    throw new Error(
      `Timestamps must be monotonically increasing (DTS went from ${s.lastDecodeTimestamp * 1e6} to ${t * 1e6}).`,
    );
  return (
    (s.lastDecodeTimestamp = t),
    { presentationTimestamp: e, decodeTimestamp: t }
  );
};
Fn = new WeakSet();
Mo = function (e) {
  if (tt(this, Lt).fastStart === "fragmented")
    throw new Error(
      "Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.",
    );
  if (e.currentChunk) {
    if (
      (e.finalizedChunks.push(e.currentChunk),
      tt(this, an).push(e.currentChunk),
      (e.compactlyCodedChunkTable.length === 0 ||
        bo(e.compactlyCodedChunkTable).samplesPerChunk !==
          e.currentChunk.samples.length) &&
        e.compactlyCodedChunkTable.push({
          firstChunk: e.finalizedChunks.length,
          samplesPerChunk: e.currentChunk.samples.length,
        }),
      tt(this, Lt).fastStart === "in-memory")
    ) {
      e.currentChunk.offset = 0;
      return;
    }
    e.currentChunk.offset = tt(this, _t).pos;
    for (let t of e.currentChunk.samples)
      (tt(this, _t).write(t.data), (t.data = null));
    Yt(this, ln, On).call(this);
  }
};
xo = new WeakSet();
Ma = function (e = !0) {
  if (tt(this, Lt).fastStart !== "fragmented")
    throw new Error(
      "Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.",
    );
  let t = [tt(this, Te), tt(this, ve)].filter((i) => i && i.currentChunk);
  if (t.length === 0) return;
  let s = Ml(this, ba)._++;
  if (s === 1) {
    let i = ho(t, tt(this, on), !0);
    tt(this, _t).writeBox(i);
  }
  let n = tt(this, _t).pos,
    o = sr(s, t);
  tt(this, _t).writeBox(o);
  {
    let i = ta(!1),
      h = 0;
    for (let d of t) for (let M of d.currentChunk.samples) h += M.size;
    let f = tt(this, _t).measureBox(i) + h;
    (f >= 2 ** 32 && ((i.largeSize = !0), (f = tt(this, _t).measureBox(i) + h)),
      (i.size = f),
      tt(this, _t).writeBox(i));
  }
  for (let i of t) {
    ((i.currentChunk.offset = tt(this, _t).pos),
      (i.currentChunk.moofOffset = n));
    for (let h of i.currentChunk.samples)
      (tt(this, _t).write(h.data), (h.data = null));
  }
  let a = tt(this, _t).pos;
  tt(this, _t).seek(tt(this, _t).offsets.get(o));
  let r = sr(s, t);
  (tt(this, _t).writeBox(r), tt(this, _t).seek(a));
  for (let i of t)
    (i.finalizedChunks.push(i.currentChunk),
      tt(this, an).push(i.currentChunk),
      (i.currentChunk = null));
  e && Yt(this, ln, On).call(this);
};
ln = new WeakSet();
On = function () {
  tt(this, _t) instanceof ma && tt(this, _t).flush();
};
mo = new WeakSet();
la = function () {
  if (tt(this, Hn))
    throw new Error(
      "Cannot add new video or audio chunks after the file has been finalized.",
    );
};
async function Sc(e, t, s) {
  if (!("VideoEncoder" in self)) return null;
  for (let n of [
    "avc1.640033",
    "avc1.64002a",
    "avc1.640028",
    "avc1.4d0028",
    "avc1.42e028",
    "avc1.42001f",
  ])
    for (let o of ["prefer-hardware", "no-preference"]) {
      let a = {
        codec: n,
        width: e,
        height: t,
        bitrate: e * t > 15e5 ? 9e6 : 6e6,
        framerate: s,
        hardwareAcceleration: o,
        avc: { format: "avc" },
      };
      try {
        if ((await VideoEncoder.isConfigSupported(a)).supported) return a;
      } catch {}
    }
  return null;
}
async function xa(e, t, s, n, o, a, r) {
  let h = await Sc(t, s, 30),
    f = e.r.domElement;
  if (h) {
    let A = new gr({
        target: new ua(),
        video: { codec: "avc", width: t, height: s, frameRate: 30 },
        fastStart: "in-memory",
      }),
      v = null,
      u = new VideoEncoder({
        output: (x, N) => A.addVideoChunk(x, N),
        error: (x) => {
          v = x;
        },
      });
    u.configure(h);
    let m = await e.movie(
      t,
      s,
      30,
      async (x, N) => {
        if (v) throw v;
        let H = new VideoFrame(N || f, {
          timestamp: Math.round((x * 1e6) / 30),
          duration: Math.round(1e6 / 30),
        });
        for (
          u.encode(H, { keyFrame: x % 60 === 0 }), H.close();
          u.encodeQueueSize > 3;
        )
          await new Promise((S) => setTimeout(S, 4));
        x % 3 === 0 && (await new Promise((S) => setTimeout(S)));
      },
      n,
      o,
      r,
    );
    if (!m) return (u.close(), null);
    if (a) {
      let x = document.createElement("canvas");
      ((x.width = t), (x.height = s));
      let N = Math.round(30 * 2.6);
      for (let H = 0; H < N; H++) {
        a(x, Math.min(1, H / (30 * 0.5)));
        let S = new VideoFrame(x, {
          timestamp: Math.round(((m + H) * 1e6) / 30),
          duration: Math.round(1e6 / 30),
        });
        for (
          u.encode(S, { keyFrame: H % 60 === 0 }), S.close();
          u.encodeQueueSize > 3;
        )
          await new Promise((j) => setTimeout(j, 4));
      }
    }
    return (
      await u.flush(),
      u.close(),
      A.finalize(),
      new Blob([A.target.buffer], { type: "video/mp4" })
    );
  }
  let d = [
    "video/mp4;codecs=avc1",
    "video/mp4",
    "video/webm;codecs=vp9",
    "video/webm",
  ].find((A) => self.MediaRecorder && MediaRecorder.isTypeSupported(A));
  if (!d || !f.captureStream) throw new Error("no-video");
  let M = [],
    y = f.captureStream(30),
    c = new MediaRecorder(y, { mimeType: d, videoBitsPerSecond: 12e6 }),
    g = new Promise((A) => (c.onstop = A));
  c.ondataavailable = (A) => A.data.size && M.push(A.data);
  let p = 0,
    k = await e.movie(
      t,
      s,
      30,
      async (A) => {
        A || (c.start(1e3), (p = performance.now()));
        let v = p + (A * 1e3) / 30 - performance.now();
        await new Promise((u) => setTimeout(u, Math.max(0, v)));
      },
      n,
      o,
      r,
    );
  return (
    c.stop(),
    await g,
    y.getTracks().forEach((A) => A.stop()),
    k ? new Blob(M, { type: d.split(";")[0] }) : null
  );
}
async function va(e) {
  let t = new Uint32Array(256).map((h, f) => {
      for (let d = 0; d < 8; d++) f = f & 1 ? 3988292384 ^ (f >>> 1) : f >>> 1;
      return f;
    }),
    s = new TextEncoder(),
    n = [],
    o = [],
    a = 0;
  for (let h of e) {
    let f = new Uint8Array(await h.blob.arrayBuffer()),
      d = s.encode(h.name),
      M = -1;
    for (let g of f) M = t[(M ^ g) & 255] ^ (M >>> 8);
    M = (M ^ -1) >>> 0;
    let y = (g, p) => {
      let k = new DataView(new ArrayBuffer(p ? 46 : 30)),
        A = 0,
        v = (m) => {
          (k.setUint32(A, m, !0), (A += 4));
        },
        u = (m) => {
          (k.setUint16(A, m, !0), (A += 2));
        };
      return (
        v(g),
        p && u(20),
        u(20),
        u(2048),
        u(0),
        u(0),
        u(23585),
        v(M),
        v(f.length),
        v(f.length),
        u(d.length),
        u(0),
        p && (u(0), u(0), u(0), v(0), v(a)),
        new Uint8Array(k.buffer)
      );
    };
    o.push(y(33639248, !0), d);
    let c = y(67324752);
    (n.push(c, d, f), (a += c.length + d.length + f.length));
  }
  let r = o.reduce((h, f) => h + f.length, 0),
    i = new DataView(new ArrayBuffer(22));
  return (
    i.setUint32(0, 101010256, !0),
    i.setUint16(8, e.length, !0),
    i.setUint16(10, e.length, !0),
    i.setUint32(12, r, !0),
    i.setUint32(16, a, !0),
    new Blob([...n, ...o, new Uint8Array(i.buffer)], {
      type: "application/zip",
    })
  );
}
async function wr(e, t = 841.89, s = 595.28) {
  let n = new TextEncoder(),
    o = [],
    a = [],
    r = 0,
    i = (y) => {
      let c = typeof y == "string" ? n.encode(y) : y;
      (o.push(c), (r += c.length));
    },
    h = (y, c) => {
      ((a[y] = r),
        i(`${y} 0 obj
`),
        c(),
        i(`
endobj
`));
    };
  i(`%PDF-1.4
%\xE2\xE3
`);
  let f = e.length;
  (h(1, () => i("<</Type/Catalog/Pages 2 0 R>>")),
    h(2, () =>
      i(
        `<</Type/Pages/Count ${f}/Kids[${e.map((y, c) => `${3 + c * 3} 0 R`).join(" ")}]>>`,
      ),
    ));
  for (let [y, c] of e.entries()) {
    let g = 3 + y * 3,
      p = new Uint8Array(await c.blob.arrayBuffer()),
      k = `q ${t} 0 0 ${s} 0 0 cm /I Do Q`;
    (h(g, () =>
      i(
        `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${t} ${s}]/Resources<</XObject<</I ${g + 1} 0 R>>>>/Contents ${g + 2} 0 R>>`,
      ),
    ),
      h(g + 1, () => {
        (i(`<</Type/XObject/Subtype/Image/Width ${c.w}/Height ${c.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.length}>>stream
`),
          i(p),
          i(`
endstream`));
      }),
      h(g + 2, () =>
        i(`<</Length ${k.length}>>stream
${k}
endstream`),
      ));
  }
  let d = r,
    M = 3 + f * 3;
  return (
    i(
      `xref
0 ${M}
0000000000 65535 f 
` +
        Array.from(
          { length: M - 1 },
          (y, c) =>
            String(a[c + 1]).padStart(10, "0") +
            ` 00000 n 
`,
        ).join("") +
        `trailer<</Size ${M}/Root 1 0 R>>
startxref
${d}
%%EOF`,
    ),
    new Blob(o, { type: "application/pdf" })
  );
}
var Mr = ["door", "window", "slide", "open", "gdoor"],
  Se = (e) => Math.round((+e || 0) * 1e3),
  le = (e) => (e || 0) / 1e3,
  Cc = (e) => {
    let t = "";
    for (let s = 0; s < e.length; s += 8192)
      t += String.fromCharCode(...e.subarray(s, s + 8192));
    return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  },
  zc = (e) =>
    Uint8Array.from(atob(e.replace(/-/g, "+").replace(/_/g, "/")), (t) =>
      t.charCodeAt(0),
    ),
  xr = async (e, t) =>
    new Uint8Array(
      await new Response(new Blob([e]).stream().pipeThrough(t)).arrayBuffer(),
    );
async function vr(e, t = {}) {
  let s = new Map(e.walls.map((a, r) => [a.id, r])),
    n = (a) =>
      a[0] === "p"
        ? [
            "p",
            a[1].flatMap((r) => [
              Math.round(r[0] * 200),
              Math.round(r[1] * 200),
            ]),
            Se(a[2]),
            Se(a[3]),
            a[4],
            Se(a[5]),
          ]
        : [a[0], ...a.slice(1, 7).map(Se), a[7]],
    o = {
      n: e.name,
      h: Se(e.h),
      o: e.north || void 0,
      w: e.walls.flatMap((a) => [a.x1, a.y1, a.x2, a.y2, a.t].map(Se)),
      p: e.ops.map((a) => [
        s.get(a.w),
        Se(a.p),
        Se(a.len),
        Mr.indexOf(a.type),
        Se(a.sill),
        Se(a.head),
        (a.flip ? 1 : 0) + (a.side ? 2 : 0),
      ]),
      b: (e.boxes || []).flatMap((a) =>
        [a.x, a.y, a.w, a.d, a.lo, a.hi].map(Se),
      ),
      l: e.labels.map((a) => [Se(a.x), Se(a.y), a.name]),
      i: e.items
        ? e.items.map((a) =>
            a.k === "raw"
              ? ["raw", a.p.map(n), a.flat ? 1 : 0, a.c?.map(Se)]
              : [
                  a.k,
                  Se(a.x),
                  Se(a.y),
                  Math.round(a.r * 10) / 10,
                  a.a.map((r) => (typeof r == "boolean" ? +r : Se(r))),
                ],
          )
        : void 0,
      s: t.style || e.style || void 0,
      e: e.env || void 0,
      f: e.face || void 0,
      t: e.start || void 0,
      c: e.fin || void 0,
      d: e.deco,
      x: t.meta,
    };
  return Cc(
    await xr(
      new TextEncoder().encode(JSON.stringify(o)),
      new CompressionStream("deflate-raw"),
    ),
  );
}
async function kr(e) {
  let t = JSON.parse(
      new TextDecoder().decode(
        await xr(zc(e), new DecompressionStream("deflate-raw")),
      ),
    ),
    s = (a, r) =>
      Array.from({ length: Math.floor(a.length / r) }, (i, h) =>
        a.slice(h * r, h * r + r),
      ),
    n = (a) =>
      a[0] === "p"
        ? [
            "p",
            s(a[1], 2).map((r) => [r[0] / 200, r[1] / 200]),
            le(a[2]),
            le(a[3]),
            a[4],
            le(a[5]),
          ]
        : [a[0], ...a.slice(1, 7).map(le), a[7]];
  return {
    plan: Re({
      name: t.n,
      h: le(t.h),
      north: t.o || 0,
      walls: s(t.w, 5).map((a, r) => ({
        id: "w" + r,
        x1: le(a[0]),
        y1: le(a[1]),
        x2: le(a[2]),
        y2: le(a[3]),
        t: le(a[4]),
      })),
      ops: t.p.map((a) => ({
        w: "w" + a[0],
        p: le(a[1]),
        len: le(a[2]),
        type: Mr[a[3]],
        sill: le(a[4]),
        head: le(a[5]),
        flip: !!(a[6] & 1),
        side: !!(a[6] & 2),
      })),
      boxes: s(t.b || [], 6).map((a) => ({
        x: le(a[0]),
        y: le(a[1]),
        w: le(a[2]),
        d: le(a[3]),
        lo: le(a[4]),
        hi: le(a[5]),
      })),
      labels: (t.l || []).map((a) => ({
        x: le(a[0]),
        y: le(a[1]),
        name: a[2],
      })),
      items: t.i
        ? t.i.map((a) =>
            a[0] === "raw"
              ? {
                  k: "raw",
                  x: 0,
                  y: 0,
                  r: 0,
                  p: a[1].map(n),
                  flat: !!a[2],
                  c: a[3]?.map(le),
                }
              : { k: a[0], x: le(a[1]), y: le(a[2]), r: a[3], a: a[4].map(le) },
          )
        : null,
      style: t.s || "",
      env: t.e || "",
      face: t.f || 0,
      start: t.t,
      fin: t.c,
      deco: t.d,
    }),
    meta: t.x || {},
  };
}
var Ee = (e, t = {}, ...s) => {
  let n = document.createElement(e);
  for (let o in t)
    o === "on"
      ? (n.onclick = t[o])
      : o in n
        ? (n[o] = t[o])
        : n.setAttribute(o, t[o]);
  return (n.append(...s), n);
};
function Er(e) {
  let { $: t, S: s, st: n, note: o, store: a, press: r } = e,
    i = (e.brand = (() => {
      try {
        return JSON.parse(a.get("plan3d-studio") || "{}");
      } catch {
        return {};
      }
    })()),
    h = null,
    f = {
      mat: "\u05D7\u05D5\u05DE\u05E8\u05D9\u05DD",
      light: "\u05EA\u05D0\u05D5\u05E8\u05D4",
      look: "\u05EA\u05E6\u05D5\u05D2\u05D4 \u05D5\u05E7\u05D1\u05E6\u05D9\u05DD",
      studio: "\u05D4\u05DE\u05E9\u05E8\u05D3",
    },
    d = (T) => {
      ((h = h === T ? null : T), (t("panel").hidden = !h));
      for (let C of document.querySelectorAll("[data-p]"))
        r(C, C.dataset.p === h);
      for (let C of document.querySelectorAll(".sec"))
        C.hidden = C.id !== "p-" + h;
      h && ((t("pt").textContent = f[h]), h === "mat" && v());
    };
  e.panel = { show: d, close: () => h && d(h), sync: () => h === "mat" && v() };
  for (let T of document.querySelectorAll("[data-p]"))
    T.onclick = () => {
      (s.view === "plan" && e.view("walk"), d(T.dataset.p));
    };
  t("pclose").onclick = () => d(h);
  let M = new Map(),
    y = (T, C, G) => {
      if (((T.style.backgroundColor = G), !C)) return;
      let et = JSON.stringify(C);
      if (M.has(et)) {
        let Q = M.get(et);
        typeof Q == "string"
          ? (T.style.backgroundImage = `url(${Q})`)
          : Q.push(T);
        return;
      }
      let nt = [T];
      (M.set(et, nt),
        Qo(C, 160).then((Q) => {
          let ot = document.createElement("canvas");
          ((ot.width = ot.height = Q.N),
            ot
              .getContext("2d")
              .putImageData(new ImageData(Q.a, Q.N, Q.N), 0, 0));
          let q = ot.toDataURL("image/jpeg", 0.85);
          M.set(et, q);
          for (let st of nt) st.style.backgroundImage = `url(${q})`;
        }));
    },
    c = "all";
  for (let T of t("scope").children)
    T.onclick = () => {
      c = T.dataset.s;
      for (let C of t("scope").children) r(C, C === T);
      v();
    };
  let g = () => {
      let T = n.Q?.zones[n.zoneHere()];
      return T ? { z: T, reg: T.reg } : null;
    },
    p = (T, C) => {
      let G = (s.plan.fin ||= {}),
        et = (G.rooms ||= []),
        nt = et.find((Q) => {
          let ot = n.Q.at(Q.x, Q.y);
          return ot >= 0 && n.Q.reg[ot] === T.reg;
        });
      return (
        !nt &&
          C &&
          ((nt = {
            x: Math.round(T.z.c[0] * 100) / 100,
            y: Math.round(T.z.c[1] * 100) / 100,
          }),
          et.push(nt)),
        nt
      );
    },
    k = (T, C) => {
      if (c === "room" && (T === "floor" || T === "wall" || T === "wet")) {
        let G = g();
        if (!G) return;
        p(G, !0)[T] = C;
      } else if (
        (((s.plan.fin ||= {})[T] = C),
        s.plan.fin.rooms && (T === "floor" || T === "wall" || T === "wet"))
      )
        for (let G of s.plan.fin.rooms) delete G[T];
      ((s.sample = s.sample && !s.id?.startsWith("p")),
        e.build(!0, !0),
        e.save(),
        v());
    },
    A = (T, C, G) =>
      Ee(
        "div",
        { className: "sw" },
        ...C.map(([et, nt, Q, ot]) => {
          let q = Ee("i");
          typeof ot == "string"
            ? (q.style.backgroundImage = `url(${ot})`)
            : y(q, ot, Q);
          let st = Ee("button", { type: "button", on: () => k(T, et) }, q, nt);
          return (r(st, G === et), st);
        }),
      );
  function v() {
    let T = t("mats"),
      C = n.fin(),
      G = g(),
      et = (G && p(G, !1)) || {},
      nt = c === "room",
      Q = G?.z.type === "bath";
    ((t("scopet").textContent = nt
      ? G
        ? `${G.z.name || "\u05D4\u05D7\u05D3\u05E8 \u05D4\u05D6\u05D4"}: \u05E8\u05E6\u05E4\u05D4 \u05D5\u05E7\u05D9\u05E8\u05D5\u05EA. \u05DB\u05D3\u05D9 \u05DC\u05E2\u05D1\u05D5\u05E8 \u05DC\u05D7\u05D3\u05E8 \u05D0\u05D7\u05E8, \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD \u05D0\u05DC\u05D9\u05D5 \u05D1\u05E1\u05D9\u05D5\u05E8.`
        : "\u05E0\u05DB\u05E0\u05E1\u05D9\u05DD \u05DC\u05D7\u05D3\u05E8 \u05D1\u05E1\u05D9\u05D5\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05DC\u05D5 \u05D7\u05D5\u05DE\u05E8\u05D9\u05DD."
      : ""),
      (t("scopet").hidden = !nt));
    let ot = [],
      q = (rt, lt) => ot.push(Ee("h3", {}, rt), lt),
      st = T.parentElement.scrollTop,
      mt = Object.entries(s.plan.custom || {}).map(([rt, lt]) => [
        rt,
        lt.name,
        "#bbb",
        lt.img,
      ]);
    if (!nt && !e.client) {
      let rt = Ee(
        "div",
        { className: "sets" },
        ...Object.entries(Ge).map(([lt, V]) => {
          let I = ls[V.floor],
            _ = We[V.wood],
            L = [Ee("i"), Ee("i"), Ee("i"), Ee("i")];
          (y(L[0], I.t, I.c),
            (L[1].style.background = ws[V.wall][1]),
            y(L[2], _.t, _.c),
            (L[3].style.background = cs[V.fabric2][1]));
          let R = Ee(
            "button",
            {
              type: "button",
              on: () => {
                (delete s.plan.fin,
                  (s.plan.style = lt),
                  n.setStyle(lt),
                  e.build(!0, !0),
                  a.set("plan3d-style", lt),
                  e.save(),
                  v());
              },
            },
            Ee("b", {}, V.name),
            Ee("span", {}, ...L),
          );
          return (r(R, n.style === lt && !s.plan.fin), R);
        }),
      );
      ot.push(
        Ee(
          "h3",
          {},
          "\u05E2\u05E8\u05DB\u05D5\u05EA \u05DE\u05D5\u05DB\u05E0\u05D5\u05EA",
        ),
        rt,
      );
    }
    if (
      ((nt && Q) ||
        q(
          "\u05E8\u05D9\u05E6\u05D5\u05E3",
          A(
            "floor",
            [
              ...mt,
              ...Object.entries(ls).map(([rt, lt]) => [
                rt,
                lt.name,
                lt.c,
                lt.t,
              ]),
            ],
            (nt && et.floor) || C.floor,
          ),
        ),
      !(nt && Q) &&
        !e.client &&
        ot.push(
          Ee(
            "button",
            { type: "button", style: "margin-top:12px", on: () => u() },
            "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E8\u05D9\u05E6\u05D5\u05E3 \u05DE\u05EA\u05DE\u05D5\u05E0\u05D4",
          ),
        ),
      !(nt && Q))
    ) {
      q(
        "\u05E7\u05D9\u05E8\u05D5\u05EA",
        A(
          "wall",
          Object.entries(ws).map(([V, I]) => [V, I[0], I[1]]),
          (nt && et.wall) || C.wall,
        ),
      );
      let rt = (nt && et.wall) || C.wall,
        lt = Ee("input", {
          type: "color",
          value: /^#/.test(rt) ? rt : ws[rt]?.[1] || "#f1ece2",
          id: "wc",
          style: "width:64px;padding:2px",
        });
      ((lt.onchange = () => k("wall", lt.value)),
        ot.push(
          Ee(
            "div",
            { className: "fld" },
            Ee(
              "label",
              { htmlFor: "wc" },
              "\u05D2\u05D5\u05D5\u05DF \u05D0\u05D7\u05E8 \u05DC\u05E7\u05D9\u05E8",
            ),
            lt,
          ),
        ));
    }
    ((!nt || Q) &&
      q(
        "\u05D7\u05D3\u05E8\u05D9\u05DD \u05E8\u05D8\u05D5\u05D1\u05D9\u05DD",
        A(
          "wet",
          Object.entries(xs).map(([rt, lt]) => [rt, lt.name, lt.c, lt.w]),
          (nt && et.wet) || C.wet,
        ),
      ),
      nt ||
        (q(
          "\u05E0\u05D2\u05E8\u05D5\u05EA \u05D5\u05E2\u05E5",
          A(
            "wood",
            Object.entries(We)
              .filter(([, rt]) => rt.t)
              .map(([rt, lt]) => [rt, lt.name, lt.c, lt.t]),
            C.wood,
          ),
        ),
        q(
          "\u05D0\u05E8\u05D5\u05E0\u05D5\u05EA \u05D5\u05DE\u05D8\u05D1\u05D7",
          A(
            "cab",
            Object.entries(We).map(([rt, lt]) => [rt, lt.name, lt.c, lt.t]),
            C.cab,
          ),
        ),
        q(
          "\u05DE\u05E9\u05D8\u05D7\u05D9 \u05D0\u05D1\u05DF",
          A(
            "stone",
            Object.entries(Js).map(([rt, lt]) => [rt, lt.name, lt.c, lt.t]),
            C.stone,
          ),
        ),
        q(
          "\u05D9\u05D3\u05D9\u05D5\u05EA \u05D5\u05D1\u05E8\u05D6\u05D9\u05DD",
          A(
            "handle",
            Object.entries(Ms).map(([rt, lt]) => [rt, lt[0], lt[1]]),
            C.handle,
          ),
        ),
        q(
          "\u05E4\u05E8\u05D5\u05E4\u05D9\u05DC\u05D9\u05DD \u05D5\u05D7\u05DC\u05D5\u05E0\u05D5\u05EA",
          A(
            "metal",
            Object.entries(Ms).map(([rt, lt]) => [rt, lt[0], lt[1]]),
            C.metal,
          ),
        ),
        q(
          "\u05E1\u05E4\u05D5\u05EA \u05D5\u05DB\u05D5\u05E8\u05E1\u05D0\u05D5\u05EA",
          A(
            "fabric",
            Object.entries(cs).map(([rt, lt]) => [rt, lt[0], lt[1]]),
            C.fabric,
          ),
        ),
        q(
          "\u05DB\u05D9\u05E1\u05D0\u05D5\u05EA",
          A(
            "fabric2",
            Object.entries(cs).map(([rt, lt]) => [rt, lt[0], lt[1]]),
            C.fabric2,
          ),
        ),
        q(
          "\u05D3\u05DC\u05EA\u05D5\u05EA \u05D5\u05D7\u05D9\u05E4\u05D5\u05D9\u05D9\u05DD",
          A(
            "door",
            [
              ["white", "\u05DC\u05D1\u05DF", "#f5f3ee"],
              ["black", "\u05E9\u05D7\u05D5\u05E8", "#232222"],
              [
                "wood",
                "\u05DB\u05DE\u05D5 \u05D4\u05E0\u05D2\u05E8\u05D5\u05EA",
                We[C.wood]?.c || "#8a6a4c",
                We[C.wood]?.t,
              ],
            ],
            C.door,
          ),
        )),
      T.replaceChildren(...ot),
      (T.parentElement.scrollTop = st));
  }
  let u = () => {
    let T = Ee("input", { type: "file", accept: "image/*" });
    ((T.onchange = async () => {
      let C = T.files[0];
      if (C)
        try {
          let G = await createImageBitmap(C),
            et = Math.min(G.width, G.height),
            nt = document.createElement("canvas");
          ((nt.width = nt.height = 512),
            nt
              .getContext("2d")
              .drawImage(
                G,
                (G.width - et) / 2,
                (G.height - et) / 2,
                et,
                et,
                0,
                0,
                512,
                512,
              ));
          let Q = parseFloat(
            prompt(
              "\u05DB\u05DE\u05D4 \u05E1\u05F4\u05DE \u05D1\u05E8\u05D5\u05D7\u05D1 \u05DE\u05D5\u05E4\u05D9\u05E2\u05D9\u05DD \u05D1\u05EA\u05DE\u05D5\u05E0\u05D4? \u05DC\u05DE\u05E9\u05DC 60 \u05DC\u05D0\u05E8\u05D9\u05D7 \u05D0\u05D7\u05D3 \u05E9\u05DC 60.",
              "60",
            ),
          );
          if (!(Q > 0)) return;
          let ot = (s.plan.custom ||= {}),
            q = 1;
          for (; ot["my" + q];) q++;
          ((ot["my" + q] = {
            name: C.name.replace(/\.[^.]+$/, "").slice(0, 24),
            img: nt.toDataURL("image/jpeg", 0.82),
            w: Q / 100,
            h: Q / 100,
          }),
            k("floor", "my" + q));
        } catch {
          o(
            "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D6\u05D0\u05EA \u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA JPG \u05D0\u05D5 PNG.",
          );
        }
    }),
      T.click());
  };
  ((e.mats = v),
    (t("deco").onclick = () => {
      let T = !(s.plan.deco ?? !s.plan.items);
      ((s.plan.deco = T), e.build(!0), e.save(), e.looks());
    }),
    (e.looks = () => {
      let T = s.plan.deco ?? !s.plan.items;
      (r(t("deco"), T),
        (t("deco").textContent = T
          ? "\u05DE\u05D5\u05E6\u05D2\u05D9\u05DD"
          : "\u05DE\u05D5\u05E1\u05EA\u05E8\u05D9\u05DD"),
        r(t("furn"), n.furn),
        (t("furn").textContent = n.furn
          ? "\u05DE\u05D5\u05E6\u05D2"
          : "\u05DE\u05D5\u05E1\u05EA\u05E8"),
        r(t("lamps"), n.lamps),
        (t("lamps").textContent = n.lamps
          ? "\u05D3\u05D5\u05DC\u05E7\u05D9\u05DD"
          : "\u05DB\u05D1\u05D5\u05D9\u05D9\u05DD"),
        (t("ch").value = +s.plan.h.toFixed(2)));
    }),
    (t("ch").onchange = () => {
      let T = parseFloat(t("ch").value);
      T >= 2 && T <= 8 && e.height(T);
    }));
  let m = () => {
    (a.set("plan3d-studio", JSON.stringify(i)), e.showBrand());
  };
  for (let [T, C] of [
    ["sn", "name"],
    ["sp", "phone"],
    ["sw", "web"],
  ])
    ((t(T).value = i[C] || ""),
      (t(T).onchange = () => {
        ((i[C] = t(T).value.trim()), m());
      }));
  ((t("slb").onclick = () => t("sl").click()),
    (t("sl").onchange = async (T) => {
      let C = T.target.files[0];
      if (((T.target.value = ""), !!C))
        try {
          let G = URL.createObjectURL(C),
            et = new Image();
          ((et.src = G), await et.decode());
          let nt = Math.min(1, 600 / Math.max(et.width, et.height)),
            Q = document.createElement("canvas");
          ((Q.width = Math.max(1, et.width * nt)),
            (Q.height = Math.max(1, et.height * nt)),
            Q.getContext("2d").drawImage(et, 0, 0, Q.width, Q.height),
            (i.logo = Q.toDataURL("image/png")),
            i.logo.length > 6e5 && (i.logo = Q.toDataURL("image/jpeg", 0.85)),
            URL.revokeObjectURL(G),
            m());
        } catch {
          o(
            "\u05D4\u05DC\u05D5\u05D2\u05D5 \u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA PNG \u05D0\u05D5 JPG.",
          );
        }
    }),
    (e.showBrand = () => {
      ((t("slp").hidden = !i.logo), i.logo && (t("slp").src = i.logo));
    }),
    e.showBrand());
  let x = async () => {
      if (!i.logo) return null;
      let T = new Image();
      T.src = i.logo;
      try {
        return (await T.decode(), T);
      } catch {
        return null;
      }
    },
    N = async () => {
      let T = await x();
      if (!T) return "";
      for (let C of [200, 150, 110, 80]) {
        let G = Math.min(1, C / Math.max(T.width, T.height)),
          et = document.createElement("canvas");
        ((et.width = Math.max(1, T.width * G)),
          (et.height = Math.max(1, T.height * G)));
        let nt = et.getContext("2d");
        ((nt.fillStyle = "#fff"),
          nt.fillRect(0, 0, et.width, et.height),
          nt.drawImage(T, 0, 0, et.width, et.height));
        let Q = et.toDataURL("image/jpeg", 0.72);
        if (Q.length < 3400) return Q;
      }
      return "";
    },
    H = async () => {
      let T = {
        b: i.name || void 0,
        p: i.phone || void 0,
        w: i.web || void 0,
        g: (await N()) || void 0,
        m: t("shM").checked ? 1 : 0,
        l: n.lamps ? 1 : 0,
        u: n.hour,
      };
      return (
        location.origin +
        location.pathname +
        "#v." +
        (await vr(s.plan, { style: n.style, meta: T }))
      );
    },
    S = async () => {
      try {
        let T = await H();
        ((t("lk").value = T),
          (t("lkn").textContent = Object.keys(s.plan.custom || {}).length
            ? "\u05E8\u05D9\u05E6\u05D5\u05E3 \u05E9\u05E0\u05D5\u05E1\u05E3 \u05DE\u05EA\u05DE\u05D5\u05E0\u05D4 \u05DC\u05D0 \u05E2\u05D5\u05D1\u05E8 \u05D1\u05E7\u05D9\u05E9\u05D5\u05E8. \u05D0\u05E6\u05DC \u05D4\u05DC\u05E7\u05D5\u05D7 \u05D9\u05D5\u05E4\u05D9\u05E2 \u05D1\u05DE\u05E7\u05D5\u05DE\u05D5 \u05D0\u05DC\u05D5\u05DF \u05D8\u05D1\u05E2\u05D9."
            : ""));
      } catch (T) {
        (console.error(T),
          (t("lkn").textContent =
            "\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05D9\u05D5\u05D3\u05E2 \u05DC\u05D9\u05E6\u05D5\u05E8 \u05E7\u05D9\u05E9\u05D5\u05E8. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05D5\u05EA\u05D5."));
      }
    };
  ((t("share").onclick = () => {
    ((t("lk").value = ""), t("dShare").showModal(), S());
  }),
    (t("shM").onchange = S),
    (t("lkc").onclick = async () => {
      try {
        (await navigator.clipboard.writeText(t("lk").value),
          (t("lkc").textContent = "\u05D4\u05D5\u05E2\u05EA\u05E7"));
      } catch {
        (t("lk").select(),
          document.execCommand("copy"),
          (t("lkc").textContent = "\u05D4\u05D5\u05E2\u05EA\u05E7"));
      }
      setTimeout(
        () => (t("lkc").textContent = "\u05D4\u05E2\u05EA\u05E7\u05D4"),
        2500,
      );
    }),
    (t("lkw").onclick = async () => {
      let T = `${s.plan.name}: \u05E1\u05D9\u05D5\u05E8 \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3\u05D9${i.name ? " \u05DE\u05D0\u05EA " + i.name : ""}`;
      try {
        if (e.touch && navigator.share)
          return await navigator.share({
            title: s.plan.name,
            text: T,
            url: t("lk").value,
          });
      } catch (C) {
        if (C?.name === "AbortError") return;
      }
      window.open(
        "https://wa.me/?text=" +
          encodeURIComponent(
            T +
              `
` +
              t("lk").value,
          ),
        "_blank",
        "noopener",
      );
    }));
  let j = '"Miriam Lib",Arial',
    E = '"Plex Heb",Arial',
    z = "#18222b",
    B = (T, C, G, et, nt, Q, ot) => {
      ((T.fillStyle = "#fff"), T.fillRect(0, 0, C, G));
      let q = C / 2480,
        st = 56 * q,
        mt = 150 * q;
      ((T.strokeStyle = z),
        (T.lineWidth = 3 * q),
        T.strokeRect(st, st, C - 2 * st, G - 2 * st),
        T.beginPath(),
        T.moveTo(st, G - st - mt),
        T.lineTo(C - st, G - st - mt),
        T.stroke(),
        (T.direction = "rtl"),
        (T.textBaseline = "middle"));
      let rt = G - st - mt / 2,
        lt = [],
        V = C - st,
        I = (R, P, U) => {
          ((T.lineWidth = 1.5 * q),
            T.beginPath(),
            T.moveTo(V - R, G - st - mt),
            T.lineTo(V - R, G - st),
            T.stroke(),
            (T.textAlign = "right"),
            (T.fillStyle = "#566571"),
            (T.font = `400 ${26 * q}px ${E}`),
            T.fillText(P, V - 24 * q, rt - 30 * q),
            (T.fillStyle = z),
            (T.font = `700 ${36 * q}px ${E}`),
            T.fillText(U, V - 24 * q, rt + 22 * q, R - 40 * q),
            (V -= R));
        };
      (I(760 * q, "\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8", s.plan.name),
        I(560 * q, "\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF", et),
        I(
          250 * q,
          "\u05EA\u05D0\u05E8\u05D9\u05DA",
          new Date().toLocaleDateString("he-IL"),
        ),
        I(
          170 * q,
          "\u05E2\u05DE\u05D5\u05D3",
          `${nt} \u05DE\u05EA\u05D5\u05DA ${Q}`,
        ));
      let _ = st + 30 * q,
        L = V - st - 60 * q;
      if (ot) {
        let R = Math.min((L * 0.5) / ot.width, (mt - 36 * q) / ot.height);
        T.drawImage(
          ot,
          _,
          rt - (ot.height * R) / 2,
          ot.width * R,
          ot.height * R,
        );
      }
      return (
        i.name &&
          ((T.textAlign = "right"),
          (T.font = `700 ${34 * q}px ${j}`),
          T.fillText(
            i.name,
            V - 24 * q,
            rt - (i.phone ? 18 * q : 0),
            L * (ot ? 0.46 : 1),
          ),
          i.phone &&
            ((T.font = `400 ${26 * q}px ${E}`),
            T.fillText(i.phone, V - 24 * q, rt + 26 * q))),
        { x: st, y: st, w: C - 2 * st, h: G - 2 * st - mt, u: q }
      );
    },
    F = (T, C, G) => {
      let et = s.plan,
        nt = 1e9,
        Q = 1e9,
        ot = -1e9,
        q = -1e9;
      for (let R of et.walls)
        ((nt = Math.min(nt, R.x1, R.x2)),
          (ot = Math.max(ot, R.x1, R.x2)),
          (Q = Math.min(Q, R.y1, R.y2)),
          (q = Math.max(q, R.y1, R.y2)));
      let st = Math.min((C.w - 260 * G) / (ot - nt), (C.h - 260 * G) / (q - Q)),
        mt = C.x + C.w / 2 - ((nt + ot) / 2) * st,
        rt = C.y + C.h / 2 - ((Q + q) / 2) * st,
        lt = (R) => mt + R * st,
        V = (R) => rt + R * st,
        I = n.F?.items || [];
      (T.save(), (T.strokeStyle = "#9aa6ae"), (T.lineWidth = 1.4 * G));
      for (let R of I)
        if (R.k !== "deco")
          for (let P of R.P.p) {
            if (P[0] === "l" || P[0] === "g" || P[0] === "pic" || P[2] > 1.2)
              continue;
            let U =
              P[0] === "p"
                ? P[1]
                : P[0] === "c" || P[0] === "v"
                  ? Array.from({ length: 24 }, (J, $) => [
                      P[1] + (Math.cos($ * 0.2618) * P[4]) / 2,
                      P[3] + (Math.sin($ * 0.2618) * P[6]) / 2,
                    ])
                  : [
                      [-1, -1],
                      [1, -1],
                      [1, 1],
                      [-1, 1],
                    ].map((J) => [
                      P[1] + (J[0] * P[4]) / 2,
                      P[3] + (J[1] * P[6]) / 2,
                    ]);
            T.beginPath();
            for (let [J, $] of U)
              T.lineTo(
                lt(R.x + R.ux * J - R.uz * $),
                V(R.z + R.uz * J + R.ux * $),
              );
            (T.closePath(), (T.fillStyle = "#ffffff"), T.fill(), T.stroke());
          }
      T.lineCap = "square";
      for (let R of et.walls) {
        let P = oe(R),
          U = ($, it, at, pt) => {
            ((T.strokeStyle = at),
              (T.lineWidth = pt),
              T.beginPath(),
              T.moveTo(lt(R.x1 + P.ux * $), V(R.y1 + P.uy * $)),
              T.lineTo(lt(R.x1 + P.ux * it), V(R.y1 + P.uy * it)),
              T.stroke());
          };
        T.lineCap = "butt";
        let J = -R.t / 2;
        for (let $ of Ce(et, R)) {
          (U(J, $.a, z, R.t * st), (J = $.b));
          let it = (at, pt) => [
            lt(R.x1 + P.ux * at + P.nx * pt),
            V(R.y1 + P.uy * at + P.ny * pt),
          ];
          if ($.o.type === "window" || $.o.type === "slide")
            for (let at of [-R.t / 2, 0, R.t / 2])
              ((T.strokeStyle = z),
                (T.lineWidth = 2 * G),
                T.beginPath(),
                T.moveTo(...it($.a, at)),
                T.lineTo(...it($.b, at)),
                T.stroke());
          else if (/door/.test($.o.type)) {
            let at = $.o.flip ? $.b : $.a,
              pt = $.o.flip ? $.a : $.b,
              xt = $.o.side ? 1 : -1,
              vt = $.b - $.a;
            ((T.strokeStyle = z), (T.lineWidth = 2 * G));
            let kt = it(at, (xt * R.t) / 2),
              Rt = it(at, xt * (R.t / 2 + vt)),
              Ft = it(pt, (xt * R.t) / 2),
              Ut = Math.atan2(Rt[1] - kt[1], Rt[0] - kt[0]),
              Et = Math.atan2(Ft[1] - kt[1], Ft[0] - kt[0]),
              zt = Et - Ut;
            (zt > Math.PI && (zt -= 2 * Math.PI),
              zt < -Math.PI && (zt += 2 * Math.PI),
              T.beginPath(),
              T.moveTo(...kt),
              T.lineTo(...Rt),
              T.stroke(),
              (T.lineWidth = 1.2 * G),
              T.beginPath(),
              T.arc(...kt, vt * st, Ut, Et, zt < 0),
              T.stroke());
          }
        }
        U(J, P.L + R.t / 2, z, R.t * st);
      }
      for (let R of et.boxes || [])
        R.lo < 0.1 &&
          ((T.fillStyle = z), T.fillRect(lt(R.x), V(R.y), R.w * st, R.d * st));
      ((T.textAlign = "center"), (T.direction = "rtl"));
      for (let R of n.Q.zones) {
        if (!R.area || R.area < 1.4) continue;
        let P = lt(R.x ?? R.c[0]),
          U = V(R.y ?? R.c[1]),
          J = R.open ? "" : R.area.toFixed(1) + " \u05DE\u05F4\u05E8";
        for (let [$, it, at] of [
          [R.name, `700 ${30 * G}px ${E}`, J ? -15 : 0],
          [J, `400 ${25 * G}px ${E}`, 17],
        ])
          $ &&
            ((T.font = it),
            (T.lineWidth = 8 * G),
            (T.strokeStyle = "#fff"),
            (T.lineJoin = "round"),
            T.strokeText($, P, U + at * G),
            (T.fillStyle = z),
            T.fillText($, P, U + at * G));
      }
      let _ = (R, P, U, J, $) => {
          ((T.strokeStyle = "#1667b7"),
            (T.fillStyle = "#1667b7"),
            (T.lineWidth = 2 * G),
            T.beginPath(),
            T.moveTo(R, P),
            T.lineTo(U, J),
            T.stroke());
          for (let [it, at] of [
            [R, P],
            [U, J],
          ])
            (T.beginPath(),
              T.moveTo(it - 9 * G, at + 9 * G),
              T.lineTo(it + 9 * G, at - 9 * G),
              T.stroke());
          (T.save(),
            T.translate((R + U) / 2, (P + J) / 2),
            Math.abs(U - R) < 1 && T.rotate(-Math.PI / 2),
            (T.font = `700 ${28 * G}px ${E}`),
            (T.direction = "ltr"),
            T.fillText($, 0, -20 * G),
            T.restore());
        },
        L = Math.max(...et.walls.map((R) => R.t)) / 2;
      (_(
        lt(nt - L),
        V(q) + 80 * G,
        lt(ot + L),
        V(q) + 80 * G,
        (ot - nt + 2 * L).toFixed(2),
      ),
        _(
          lt(nt) - 80 * G,
          V(Q - L),
          lt(nt) - 80 * G,
          V(q + L),
          (q - Q + 2 * L).toFixed(2),
        ));
      {
        let R = (-(et.north || 0) * Math.PI) / 180;
        (T.translate(C.x + C.w - 90 * G, C.y + 90 * G),
          T.rotate(-R),
          (T.fillStyle = z),
          T.beginPath(),
          T.moveTo(0, -46 * G),
          T.lineTo(22 * G, 40 * G),
          T.lineTo(0, 24 * G),
          T.lineTo(-22 * G, 40 * G),
          T.fill(),
          (T.font = `700 ${26 * G}px ${E}`),
          T.fillText("\u05E6", 0, -66 * G));
      }
      T.restore();
    },
    Y = () => {
      let T = n.fin(),
        C = (G, et) =>
          s.plan.custom?.[et]?.name ||
          G[et]?.name ||
          G[et]?.[0] ||
          (et || "").toUpperCase();
      return [
        ["\u05E8\u05D9\u05E6\u05D5\u05E3", C(ls, T.floor)],
        ["\u05E7\u05D9\u05E8\u05D5\u05EA", C(ws, T.wall)],
        [
          "\u05D7\u05D3\u05E8\u05D9\u05DD \u05E8\u05D8\u05D5\u05D1\u05D9\u05DD",
          C(xs, T.wet),
        ],
        ["\u05E0\u05D2\u05E8\u05D5\u05EA", C(We, T.wood)],
        ["\u05D0\u05E8\u05D5\u05E0\u05D5\u05EA", C(We, T.cab)],
        ["\u05DE\u05E9\u05D8\u05D7\u05D9 \u05D0\u05D1\u05DF", C(Js, T.stone)],
        ["\u05D9\u05D3\u05D9\u05D5\u05EA", C(Ms, T.handle)],
        ["\u05E4\u05E8\u05D5\u05E4\u05D9\u05DC\u05D9\u05DD", C(Ms, T.metal)],
        ["\u05E8\u05D9\u05E4\u05D5\u05D3", C(cs, T.fabric)],
      ];
    },
    Z = (T) => new Promise((C) => T.toBlob(C, "image/jpeg", 0.9));
  ((t("svBook").onclick = () =>
    e.making(
      "\u05DE\u05DB\u05D9\u05DF \u05D7\u05D5\u05D1\u05E8\u05EA \u05DE\u05E6\u05D2\u05EA",
      async (T) => {
        (await document.fonts.load(`700 40px ${j}`, "\u05D0").catch(() => {}),
          await document.fonts.load(`400 40px ${E}`, "\u05D0").catch(() => {}));
        let C = await x(),
          G = 2480,
          et = 1754,
          nt = n.shots(),
          Q = nt
            .filter((P) => P.pos)
            .sort((P, U) => n.Q.zones[U.z].area - n.Q.zones[P.z].area)
            .slice(0, 8),
          ot = nt.find((P) => P.orbit),
          q = Q.length + 1,
          st = 3 + Q.length,
          mt = [],
          rt = window.__t?.size?.[0] || (e.touch ? 1800 : 2368),
          lt = (P) => Math.round(rt * P),
          V = async (P, U, J) => {
            n.aim(P, 1 / U);
            let $ = await n.still(rt, lt(U), (it) =>
              T(
                (J + it) / (q + 1),
                `${P.name || "\u05E9\u05E2\u05E8"} (${J + 1} \u05DE\u05EA\u05D5\u05DA ${q})`,
              ),
            );
            return createImageBitmap($);
          },
          I = async (P) => {
            let U = document.createElement("canvas");
            ((U.width = G),
              (U.height = et),
              await P(U.getContext("2d")),
              mt.push({ blob: await Z(U), w: G, h: et }),
              (U.width = U.height = 1));
          },
          _ = (P, U, J) => {
            let $ = Math.max(J.w / U.width, J.h / U.height),
              it = J.w / $,
              at = J.h / $;
            P.drawImage(
              U,
              (U.width - it) / 2,
              (U.height - at) / 2,
              it,
              at,
              J.x,
              J.y,
              J.w,
              J.h,
            );
          },
          L = [];
        for (let [P, U] of Q.entries()) L.push(await V(U, 1492 / 2368, P));
        let R = ot && (await V(ot, 1492 / 2368, Q.length));
        (await I((P) => {
          let U = B(P, G, et, "\u05E9\u05E2\u05E8", 1, st, C);
          (_(P, L[0] || R, { x: U.x, y: U.y, w: U.w, h: U.h }),
            (P.fillStyle = "#f5d547"));
          let J = 1180;
          (P.fillRect(U.x + U.w - J, U.y + U.h - 330, J, 330),
            (P.fillStyle = z),
            (P.textAlign = "right"),
            (P.direction = "rtl"),
            (P.textBaseline = "middle"));
          let $ = 104;
          for (
            P.font = `700 ${$}px ${j}`;
            P.measureText(s.plan.name).width > J - 120 && $ > 44;
          )
            P.font = `700 ${($ -= 4)}px ${j}`;
          (P.fillText(s.plan.name, U.x + U.w - 60, U.y + U.h - 205),
            (P.font = `400 46px ${E}`),
            P.fillText(
              "\u05D4\u05D3\u05DE\u05D9\u05D4 \u05DC\u05E4\u05D9 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA, \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05D0\u05DE\u05D9\u05EA\u05D9\u05D5\u05EA",
              U.x + U.w - 60,
              U.y + U.h - 100,
            ));
        }),
          await I((P) => {
            let U = B(
              P,
              G,
              et,
              "\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA",
              2,
              st,
              C,
            );
            F(P, U, 1);
          }));
        for (let [P, U] of Q.entries())
          await I((J) => {
            let $ = B(
              J,
              G,
              et,
              U.name +
                (n.Q.zones[U.z].open
                  ? ""
                  : `, ${n.Q.zones[U.z].area.toFixed(1)} \u05DE\u05F4\u05E8`),
              3 + P,
              st,
              C,
            );
            _(J, L[P], $);
          });
        return (
          await I((P) => {
            let U = B(
                P,
                G,
                et,
                "\u05D7\u05D5\u05DE\u05E8\u05D9\u05DD \u05D5\u05E9\u05D8\u05D7\u05D9\u05DD",
                st,
                st,
                C,
              ),
              J = Y(),
              $ = n.Q.zones.filter((xt) => xt.area > 1.4 && !xt.open),
              it = U.y + 90;
            (R && _(P, R, { x: U.x, y: U.y, w: U.w * 0.46, h: U.h }),
              (P.textAlign = "right"),
              (P.direction = "rtl"),
              (P.textBaseline = "middle"));
            let at = (xt, vt, kt, Rt) => {
                ((P.fillStyle = z),
                  (P.font = `700 50px ${j}`),
                  P.fillText(xt, kt, it),
                  vt.forEach(([Ft, Ut], Et) => {
                    let zt =
                      it + 90 + Et * Math.min(74, (U.h - 260) / vt.length);
                    ((P.fillStyle = "#566571"),
                      (P.font = `400 34px ${E}`),
                      P.fillText(Ft, kt, zt, Rt * 0.5),
                      (P.fillStyle = z),
                      (P.font = `700 34px ${E}`),
                      P.fillText(Ut, kt - Rt * 0.52, zt, Rt * 0.46),
                      (P.strokeStyle = "#cdd5da"),
                      (P.lineWidth = 1.5),
                      P.beginPath(),
                      P.moveTo(kt, zt + 34),
                      P.lineTo(kt - Rt, zt + 34),
                      P.stroke());
                  }));
              },
              pt = n.Q.rooms.reduce((xt, vt) => xt + vt.area, 0);
            (at("\u05D7\u05D5\u05DE\u05E8\u05D9\u05DD", J, U.x + U.w - 60, 560),
              at(
                "\u05E9\u05D8\u05D7\u05D9\u05DD",
                [
                  ...$.slice(0, 16).map((xt) => [
                    xt.name,
                    xt.area.toFixed(1) + " \u05DE\u05F4\u05E8",
                  ]),
                  [
                    "\u05E1\u05DA \u05D4\u05DB\u05D5\u05DC",
                    pt.toFixed(1) + " \u05DE\u05F4\u05E8",
                  ],
                  [
                    "\u05D2\u05D5\u05D1\u05D4 \u05EA\u05E7\u05E8\u05D4",
                    s.plan.h.toFixed(2) + " \u05DE\u05F3",
                  ],
                ],
                U.x + U.w - 700,
                520,
              ));
          }),
          T(1),
          [
            {
              name:
                e.safe(s.plan.name) + " - \u05D7\u05D5\u05D1\u05E8\u05EA.pdf",
              blob: await wr(mt),
            },
          ]
        );
      },
    )),
    (e.card = async () => {
      await document.fonts.load(`700 40px ${j}`, "\u05D0").catch(() => {});
      let T = await x();
      return (C, G) => {
        let et = C.getContext("2d"),
          nt = C.width,
          Q = C.height,
          ot = Math.min(nt, Q) / 1080;
        ((et.fillStyle = "#fff"),
          et.fillRect(0, 0, nt, Q),
          (et.globalAlpha = G),
          (et.strokeStyle = z),
          (et.lineWidth = 3 * ot),
          et.strokeRect(50 * ot, 50 * ot, nt - 100 * ot, Q - 100 * ot),
          (et.direction = "rtl"),
          (et.textAlign = "center"),
          (et.textBaseline = "middle"),
          (et.fillStyle = z));
        let q = Q / 2 - (T ? 40 * ot : 60 * ot);
        if (T) {
          let rt = Math.min((nt * 0.5) / T.width, (Q * 0.26) / T.height);
          (et.drawImage(
            T,
            nt / 2 - (T.width * rt) / 2,
            q - T.height * rt,
            T.width * rt,
            T.height * rt,
          ),
            (q += 80 * ot));
        }
        let st = 76 * ot;
        et.font = `700 ${st}px ${j}`;
        let mt = i.name || s.plan.name;
        for (; et.measureText(mt).width > nt - 180 * ot && st > 30 * ot;)
          et.font = `700 ${(st -= 3 * ot)}px ${j}`;
        (et.fillText(mt, nt / 2, q),
          (et.font = `400 ${42 * ot}px ${E}`),
          et.fillText(
            i.name
              ? s.plan.name
              : "\u05D4\u05D3\u05DE\u05D9\u05D4 \u05DC\u05E4\u05D9 \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA",
            nt / 2,
            q + 86 * ot,
          ),
          (i.phone || i.web) &&
            ((et.direction = "ltr"),
            (et.fillStyle = "#566571"),
            et.fillText(
              [i.phone, i.web].filter(Boolean).join("   "),
              nt / 2,
              q + 156 * ot,
            )),
          (et.globalAlpha = 1));
      };
    }),
    (t("glb").onclick = () =>
      e.making(
        "\u05DE\u05DB\u05D9\u05DF \u05D3\u05D2\u05DD \u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3",
        async (T) => {
          let [{ GLTFExporter: C }, G] = await Promise.all([
            import("./chunk-XIFZSA3Y.js"),
            import("./chunk-YVRHNNIV.js"),
          ]);
          T(0.2);
          let et = new G.Scene();
          et.name = s.plan.name;
          let nt = {};
          (n.root.traverse((ot) => {
            let q = ot.userData.k;
            if (
              !ot.isMesh ||
              ot.isInstancedMesh ||
              !q ||
              /^(poche|glassroof|bulb)/.test(q) ||
              !ot.geometry.attributes.position?.count
            )
              return;
            let st = ot.material,
              mt = new G.BufferGeometry();
            for (let V of ["position", "normal", "uv"])
              ot.geometry.attributes[V] &&
                mt.setAttribute(V, ot.geometry.attributes[V]);
            let rt = (nt[q] ||= (() => {
                let V = new G.MeshStandardMaterial({
                  name: q,
                  color: st.color?.clone(),
                  roughness: st.roughness ?? 0.8,
                  metalness: st.metalness ?? 0,
                  side: st.side,
                });
                if (st.map?.image?.data && st.map.image.width > 1) {
                  let I = st.map.image,
                    _ = document.createElement("canvas");
                  ((_.width = I.width),
                    (_.height = I.height),
                    _.getContext("2d").putImageData(
                      new ImageData(
                        new Uint8ClampedArray(I.data),
                        I.width,
                        I.height,
                      ),
                      0,
                      0,
                    ));
                  let L = new G.CanvasTexture(_);
                  ((L.flipY = !1),
                    (L.wrapS = L.wrapT = G.RepeatWrapping),
                    (L.colorSpace = G.SRGBColorSpace),
                    L.repeat.copy(st.map.repeat),
                    (L.rotation = st.map.rotation),
                    (V.map = L));
                }
                return (
                  q === "glass" && ((V.transparent = !0), (V.opacity = 0.25)),
                  V
                );
              })()),
              lt = new G.Mesh(mt, rt);
            ((lt.name = q), lt.applyMatrix4(ot.matrixWorld), et.add(lt));
          }),
            await new Promise((ot) => setTimeout(ot, 30)),
            T(0.5));
          let Q = await new C().parseAsync(et, {
            binary: !0,
            maxTextureSize: 1024,
          });
          return [
            {
              name: e.safe(s.plan.name) + ".glb",
              blob: new Blob([Q], { type: "model/gltf-binary" }),
            },
          ];
        },
      )),
    (e.facts = () => {
      let T = n.Q;
      T &&
        ((t("c-a").textContent =
          T.rooms
            .filter((C) => C.area > 0.9)
            .reduce((C, G) => C + G.area, 0)
            .toFixed(1) + " \u05DE\u05F4\u05E8"),
        (t("c-h").textContent = s.plan.h.toFixed(2) + " \u05DE\u05F3"),
        (t("c-r").textContent = T.rooms
          .filter((C) => C.area > 0.9)
          .reduce(
            (C, G) =>
              C +
              Math.max(
                1,
                (T.zones || []).filter(
                  (et) => et.reg === G.id && /\d/.test(et.name || ""),
                ).length,
              ),
            0,
          )),
        (t("c-n").style.transform = `rotate(${s.plan.north || 0}deg)`));
    }));
}
var ft = (e) => document.getElementById(e),
  Tt = {
    plan: jo(),
    id: null,
    sample: !0,
    dirty3: !1,
    view: "walk",
    dxf: null,
  },
  Tr,
  ie = (e, t = 5e3) => {
    (clearTimeout(Tr),
      (ft("note").textContent = e),
      (ft("note").hidden = !e),
      e && t && (Tr = setTimeout(() => (ft("note").hidden = !0), t)));
  },
  Oe = {
    get(e) {
      try {
        return localStorage.getItem(e);
      } catch {
        return null;
      }
    },
    set(e, t) {
      try {
        localStorage.setItem(e, t);
      } catch {}
    },
  },
  gt;
try {
  gt = new oo(ft("gl"));
} catch (e) {
  throw (
    ie(
      "\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05EA\u05D5\u05DE\u05DA \u05D1\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL). \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E0\u05E1\u05D5\u05EA \u05D3\u05E4\u05D3\u05E4\u05DF \u05D0\u05D7\u05E8.",
      0,
    ),
    e
  );
}
var Us = matchMedia("(pointer:coarse)").matches;
ft("joy").hidden = !Us;
gt.onbake = (e) => {
  e
    ? ft("note").textContent.startsWith("\u05DE\u05D7\u05E9\u05D1") &&
      ie(
        Us
          ? "\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC, \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E8\u05E6\u05E4\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05DC\u05DB\u05EA."
          : "\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05E8\u05E6\u05E4\u05D4 \u05D0\u05D5 \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05D7\u05E6\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05DC\u05DB\u05EA.",
      )
    : ie(
        "\u05DE\u05D7\u05E9\u05D1 \u05EA\u05D0\u05D5\u05E8\u05D4 \u05D8\u05D1\u05E2\u05D9\u05EA\u2026",
        0,
      );
};
gt.onroom = (e) => {
  ((ft("room").children[0].textContent = e?.name || ""),
    (ft("room").children[1].textContent = e
      ? e.open
        ? "\u05D7\u05DC\u05DC \u05E4\u05EA\u05D5\u05D7"
        : `${e.area.toFixed(1)} \u05DE\u05F4\u05E8`
      : ""));
};
gt.ontour = (e) => {
  ((ft("tour").lastElementChild.textContent = e
    ? "\u05E2\u05E6\u05D9\u05E8\u05D4"
    : "\u05E1\u05D9\u05D5\u05E8 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9"),
    (ft("tour").firstElementChild.innerHTML = e
      ? '<path d="M7 5v14M17 5v14"/>'
      : '<path d="M7 4l13 8-13 8z"/>'));
};
gt.onlost = (e) =>
  ie(
    e
      ? "\u05D4\u05D8\u05DC\u05E4\u05D5\u05DF \u05E4\u05D9\u05E0\u05D4 \u05D6\u05D9\u05DB\u05E8\u05D5\u05DF \u05D2\u05E8\u05E4\u05D9. \u05D8\u05D5\u05E2\u05DF \u05DE\u05D7\u05D3\u05E9\u2026"
      : "",
    0,
  );
gt.onbuilt = () => pe.facts?.();
var jt = new eo(
    ft("ed"),
    () => {
      ((Tt.dirty3 = !0), (Tt.sample = !1), Un());
    },
    Ds,
  ),
  pe = {},
  fn = (e, t) => {
    try {
      (gt.build(Tt.plan, e, t), (Tt.dirty3 = !1), Ac());
    } catch (s) {
      (console.error(s),
        ie(
          "\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05D3\u05D2\u05DD \u05E0\u05DB\u05E9\u05DC\u05D4. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05F4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4.",
          8e3,
        ));
    }
  },
  _s = (e, t = {}) => {
    ((Tt.plan = e),
      (Tt.id = t.id || "p" + Date.now().toString(36) + we()),
      (Tt.sample = !!t.sample),
      (jt.under = t.under || null),
      (ft("under").hidden = !jt.under),
      (ft("name").value = e.name),
      jt.set(e),
      Ds(null),
      za(),
      (gt.style = Ge[e.style]
        ? e.style
        : Ge[Oe.get("plan3d-style")]
          ? Oe.get("plan3d-style")
          : e.env === "high"
            ? "japandi"
            : "light"),
      Br(e),
      fn(),
      pe.looks?.(),
      pe.panel?.sync(),
      jt.fit(),
      !t.sample && !t.loaded && Un());
  };
function Ie(e) {
  Tt.view = e;
  for (let s of document.querySelectorAll("[data-v]"))
    s.setAttribute("aria-pressed", s.dataset.v === e);
  let t = e === "plan";
  (t && ie(""),
    (ft("ed").hidden = !t),
    (ft("b2").hidden = ft("insp").hidden = !t),
    (ft("sheet").hidden = t),
    t && pe.panel?.close(),
    (ft("gl").style.visibility = t ? "hidden" : ""),
    (ft("joy").hidden = !Us || e !== "walk"),
    (ft("map").hidden = ft("room").hidden = e !== "walk"),
    za(),
    t
      ? ((gt.path = gt.tour = null), gt.ontour(!1), Ea(), jt.fit(), Ds(jt.sel))
      : (Tt.dirty3 && fn(!0),
        gt.setMode(e),
        Ea(),
        e === "orbit" && gt.orbNew && gt.home()));
}
function Ea() {
  let e = document.querySelector("main").getBoundingClientRect();
  e.width < 2 ||
    (Tt.view === "plan"
      ? jt.size(e.width, e.height)
      : gt.size(e.width, e.height));
}
new ResizeObserver(Ea).observe(document.querySelector("main"));
for (let e of document.querySelectorAll("[data-v]"))
  e.onclick = () => Ie(e.dataset.v);
var ka = performance.now(),
  Rc = 0;
(function e(t) {
  requestAnimationFrame(e);
  let s = Math.min(0.06, (t - ka) / 1e3 || 0);
  if (((ka = t), Tt.view !== "plan" && !document.hidden))
    try {
      gt.tick(s);
    } catch (n) {
      Rc++ || console.error(n);
    }
})(ka);
var ks = ft("gl"),
  Os = new Map(),
  Eo = 0,
  ko = 0;
ks.onpointerdown = (e) => {
  (ks.setPointerCapture(e.pointerId),
    Os.set(e.pointerId, [e.clientX, e.clientY]),
    Os.size === 1 ? (Eo = 0) : (ko = 0),
    gt.tour && ((gt.tour = null), (gt.path = null), gt.ontour(!1)));
};
ks.onpointermove = (e) => {
  let t = Os.get(e.pointerId);
  if (!t) return;
  let s = e.clientX - t[0],
    n = e.clientY - t[1];
  if (
    ((t[0] = e.clientX),
    (t[1] = e.clientY),
    (Eo += Math.abs(s) + Math.abs(n)),
    Eo < 6)
  )
    return;
  let o = gt.orb;
  if (Os.size === 2) {
    let [a, r] = [...Os.values()],
      i = Math.hypot(a[0] - r[0], a[1] - r[1]);
    (ko && gt.mode === "orbit" && (o.d = Ht((o.d * ko) / i, 3, 90)),
      (ko = i),
      gt.mode === "orbit" && Sr(s / 2, n / 2));
  } else if (gt.mode === "orbit")
    e.buttons === 2 || e.shiftKey
      ? Sr(s, n)
      : ((o.az -= s * 0.006), (o.el = Ht(o.el + n * 0.006, 0.12, 1.55)));
  else {
    let a = Us ? 0.0052 : 0.0036;
    ((gt.yaw += s * a), (gt.pitch = Ht(gt.pitch + n * a, -1.3, 1.3)));
  }
  gt.dirty = 2;
};
var Sr = (e, t) => {
  let s = gt.orb,
    n = s.d * 0.0013;
  ((s.x -= (Math.cos(s.az) * e + Math.sin(s.az) * t) * n),
    (s.z -= (-Math.sin(s.az) * e + Math.cos(s.az) * t) * n));
};
ks.onpointerup = ks.onpointercancel = (e) => {
  if (!Os.delete(e.pointerId) || Eo >= 6 || Os.size || e.type !== "pointerup")
    return;
  let s = ks.getBoundingClientRect(),
    n = gt.pick(
      ((e.clientX - s.left) / s.width) * 2 - 1,
      1 - ((e.clientY - s.top) / s.height) * 2,
    );
  if (n) {
    if (Tt.meas) return Ic(n.point);
    gt.mode === "walk" &&
      !gt.goTo(n.point.x, n.point.z) &&
      ie(
        "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D2\u05D9\u05E2 \u05DC\u05E9\u05DD. \u05D0\u05D5\u05DC\u05D9 \u05D7\u05E1\u05E8\u05D4 \u05D3\u05DC\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA?",
      );
  }
};
ks.oncontextmenu = (e) => e.preventDefault();
ks.addEventListener(
  "wheel",
  (e) => {
    (e.preventDefault(),
      gt.mode === "orbit" &&
        ((gt.orb.d = Ht(gt.orb.d * Math.exp(e.deltaY * 0.001), 3, 90)),
        (gt.dirty = 2)));
  },
  { passive: !1 },
);
var To = {
  KeyW: "f",
  ArrowUp: "f",
  KeyS: "b",
  ArrowDown: "b",
  KeyA: "l",
  KeyD: "r",
  ArrowLeft: "tl",
  ArrowRight: "tr",
  ShiftLeft: "run",
};
addEventListener("keydown", (e) => {
  if (!(
    /INPUT|SELECT/.test(e.target.tagName) ||
    document.querySelector("dialog[open]")
  )) {
    if (Tt.view === "plan") {
      ((e.key === "Delete" || e.key === "Backspace") &&
        (e.preventDefault(), jt.del()),
        (e.ctrlKey || e.metaKey) &&
          e.code === "KeyZ" &&
          (e.preventDefault(), jt.undo()));
      return;
    }
    Tt.view === "walk" &&
      To[e.code] &&
      ((gt.keys[To[e.code]] = !0), e.preventDefault());
  }
});
addEventListener("keyup", (e) => {
  To[e.code] && (gt.keys[To[e.code]] = !1);
});
addEventListener("blur", () => (gt.keys = {}));
var us = ft("joy"),
  Ar = (e) => {
    let t = us.getBoundingClientRect(),
      s = ((e.clientX - t.left) / t.width) * 2 - 1,
      n = ((e.clientY - t.top) / t.height) * 2 - 1,
      o = Math.max(1, Math.hypot(s, n));
    ((s /= o),
      (n /= o),
      (gt.joy = [s, n]),
      (us.firstChild.style.transform = `translate(${s * 34}px,${n * 34}px)`));
  };
us.onpointerdown = (e) => {
  (us.setPointerCapture(e.pointerId), Ar(e));
};
us.onpointermove = (e) => us.hasPointerCapture(e.pointerId) && Ar(e);
us.onpointerup = us.onpointercancel = () => {
  ((gt.joy = [0, 0]), (us.firstChild.style.transform = ""));
};
var vs,
  _e = 1,
  Dn = 0,
  jn = 0;
function Ac() {
  let e = ft("map"),
    t = gt.Q,
    s = t.nx * t.c - 1.4,
    n = t.ny * t.c - 1.4;
  ((_e = (innerWidth < 700 ? 108 : 160) / Math.max(s, n)),
    (Dn = t.x0 + 0.7),
    (jn = t.y0 + 0.7));
  let a = Math.ceil(s * _e),
    r = Math.ceil(n * _e);
  ((e.width = a * 2),
    (e.height = r * 2),
    (e.style.width = a + "px"),
    (e.style.height = r + "px"),
    (vs = document.createElement("canvas")),
    (vs.width = a * 2),
    (vs.height = r * 2));
  let i = vs.getContext("2d");
  (i.scale(2, 2), (i.strokeStyle = "#141414"));
  for (let h of Tt.plan.walls) {
    let f = oe(h),
      d = 0;
    i.lineWidth = Math.max(1.5, h.t * _e);
    for (let M of [...Ce(Tt.plan, h), { a: f.L, b: 0 }])
      (i.beginPath(),
        i.moveTo((h.x1 + f.ux * d - Dn) * _e, (h.y1 + f.uy * d - jn) * _e),
        i.lineTo((h.x1 + f.ux * M.a - Dn) * _e, (h.y1 + f.uy * M.a - jn) * _e),
        i.stroke(),
        (d = M.b));
  }
}
gt.onframe = () => {
  if (gt.mode === "walk" && vs) {
    let e = ft("map").getContext("2d");
    (e.setTransform(1, 0, 0, 1, 0, 0),
      e.clearRect(0, 0, vs.width, vs.height),
      e.drawImage(vs, 0, 0),
      e.scale(2, 2));
    let t = (gt.pos[0] - Dn) * _e,
      s = (gt.pos[1] - jn) * _e,
      n = -gt.yaw - Math.PI / 2;
    ((e.fillStyle = "#1667b744"),
      e.beginPath(),
      e.moveTo(t, s),
      e.arc(t, s, 26, n - 0.55, n + 0.55),
      e.fill(),
      (e.fillStyle = "#1667b7"),
      e.beginPath(),
      e.arc(t, s, 4.5, 0, 7),
      e.fill());
  }
  Ir();
};
ft("map").onclick = (e) => {
  gt.goTo(e.offsetX / _e + Dn, e.offsetY / _e + jn) ||
    ie(
      "\u05D0\u05D9\u05DF \u05D3\u05E8\u05DA \u05E4\u05E0\u05D5\u05D9\u05D4 \u05DC\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05D6\u05D0\u05EA.",
    );
};
var Xe = [],
  za = () => {
    ((Xe = []), Ir());
  };
function Ic(e) {
  (Xe.length === 2 && (Xe = []),
    Xe.push([e.x, e.y, e.z]),
    (gt.dirty = 2),
    ie(
      Xe.length === 1
        ? "\u05E2\u05DB\u05E9\u05D9\u05D5 \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05E9\u05E0\u05D9\u05D9\u05D4."
        : `\u05D4\u05DE\u05E8\u05D7\u05E7: ${Math.hypot(...Xe[0].map((t, s) => t - Xe[1][s])).toFixed(2)} \u05DE\u05F3`,
      8e3,
    ));
}
function Ir() {
  let e = ft("meas");
  if (!Xe.length) {
    e.childNodes.length && e.replaceChildren();
    return;
  }
  let t = e.getBoundingClientRect(),
    s = Xe.map((n) => gt.project(n)).map((n) => [
      ((n[0] + 1) / 2) * t.width,
      ((1 - n[1]) / 2) * t.height,
      n[2],
    ]);
  if (s.some((n) => n[2] > 1)) return e.replaceChildren();
  e.innerHTML =
    s
      .map(
        (n) =>
          `<circle cx="${n[0]}" cy="${n[1]}" r="6" fill="#1667b7" stroke="#fff" stroke-width="2"/>`,
      )
      .join("") +
    (s[1]
      ? `<line x1="${s[0][0]}" y1="${s[0][1]}" x2="${s[1][0]}" y2="${s[1][1]}" stroke="#1667b7" stroke-width="3"/><text x="${(s[0][0] + s[1][0]) / 2}" y="${(s[0][1] + s[1][1]) / 2 - 12}" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" stroke="#141414" stroke-width="5" paint-order="stroke">${Math.hypot(...Xe[0].map((n, o) => n - Xe[1][o])).toFixed(2)} m</text>`
      : "");
}
var Br = (e) => {
    gt.lamps = e.env === "street" || e.env === "high" || (gt.lamps && !e.env);
  },
  _n = (e, t) => e.setAttribute("aria-pressed", t);
ft("tour").onclick = () => {
  (Tt.view !== "walk" && Ie("walk"),
    gt.tour
      ? ((gt.tour = gt.path = null), gt.ontour(!1))
      : gt.startTour()
        ? (ie(""), gt.ontour(!0))
        : ie(
            "\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D1\u05D9\u05DF \u05D4\u05D7\u05D3\u05E8\u05D9\u05DD. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05E9\u05D9\u05E9 \u05D3\u05DC\u05EA\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.",
          ));
};
ft("lamps").onclick = () => {
  ((gt.lamps = !gt.lamps), gt.applySun(!1), pe.looks());
};
ft("furn").onclick = () => {
  ((gt.furn = !gt.furn), fn(!0), pe.looks());
};
ft("hour").oninput = (e) => {
  ((gt.hour = +e.target.value),
    (ft("hourv").textContent =
      `${Math.floor(gt.hour)}:${String(Math.round((gt.hour % 1) * 60)).padStart(2, "0")}`),
    gt.applySun(!0));
};
ft("season").onchange = (e) => {
  ((gt.decl = +e.target.value), gt.applySun(!0));
};
ft("measure").onclick = () => {
  (Tt.view === "plan" && Ie("walk"),
    (Tt.meas = !Tt.meas),
    _n(ft("measure"), Tt.meas),
    za(),
    (gt.dirty = 2),
    Tt.meas &&
      ie(
        "\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E9\u05EA\u05D9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D1\u05D7\u05DC\u05DC \u05DB\u05D3\u05D9 \u05DC\u05DE\u05D3\u05D5\u05D3 \u05D1\u05D9\u05E0\u05D9\u05D4\u05DF.",
      ));
};
for (let e of document.querySelectorAll("[data-t]"))
  e.onclick = () => {
    jt.tool = e.dataset.t;
    for (let t of document.querySelectorAll("[data-t]")) _n(t, t === e);
    ie(
      {
        sel: "",
        wall: "\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05DE\u05EA\u05D7\u05D9\u05DC\u05EA \u05D4\u05E7\u05D9\u05E8 \u05D5\u05E2\u05D3 \u05E1\u05D5\u05E4\u05D5.",
        label:
          "\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05DE\u05E8\u05DB\u05D6 \u05D4\u05D7\u05D3\u05E8.",
      }[jt.tool] ??
        "\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E7\u05D9\u05E8 \u05D1\u05DE\u05E7\u05D5\u05DD \u05D4\u05E8\u05E6\u05D5\u05D9.",
    );
  };
ft("undo").onclick = () => jt.undo();
ft("fit").onclick = () => jt.fit();
ft("under").onclick = () => {
  ((jt.showU = !jt.showU), _n(ft("under"), jt.showU), jt.draw());
};
ft("name").onchange = () => {
  ((Tt.plan.name =
    ft("name").value.trim() || "\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8"),
    (Tt.sample = !1),
    Un());
};
function Ds(e, t) {
  let s = ft("insp");
  if (t && s.contains(document.activeElement)) return;
  s.replaceChildren();
  let n = e && jt.get(),
    o = (i, h, f, d, M = 0.01) => {
      let y = document.createElement("label"),
        c = document.createElement("input");
      ((c.type = "number"),
        (c.id = i),
        (c.step = M),
        (c.value = +f.toFixed(3)),
        (c.inputMode = "decimal"),
        (c.onchange = () => {
          let g = parseFloat(c.value);
          Number.isFinite(g) && d(g);
        }),
        y.append(h, c),
        s.append(y));
    },
    a = (i, h, f) => {
      let d = document.createElement("button");
      ((d.textContent = i),
        (d.onclick = h),
        f !== void 0 && _n(d, f),
        s.append(d));
    },
    r = (i, h, f) => (d) => {
      (jt.snap(), (n[i] = Ht(d, h, f)), jt.changed());
    };
  if (!n) {
    (o(
      "i-h",
      "\u05D2\u05D5\u05D1\u05D4 \u05EA\u05E7\u05E8\u05D4 (\u05DE\u05F3)",
      Tt.plan.h,
      (h) => {
        (jt.snap(), (Tt.plan.h = Ht(h, 2, 6)), jt.changed());
      },
    ),
      o(
        "i-n",
        "\u05DB\u05D9\u05D5\u05D5\u05DF \u05E6\u05E4\u05D5\u05DF (\u05DE\u05E2\u05DC\u05D5\u05EA)",
        Tt.plan.north,
        (h) => {
          (jt.snap(), (Tt.plan.north = h), jt.changed());
        },
        5,
      ));
    let i = document.createElement("span");
    ((i.textContent =
      "\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E7\u05D9\u05E8, \u05E4\u05EA\u05D7 \u05D0\u05D5 \u05E8\u05D4\u05D9\u05D8 \u05DB\u05D3\u05D9 \u05DC\u05E9\u05E0\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5."),
      s.append(i));
    return;
  }
  if (e.k === "wall") {
    let i = oe(n).L;
    (o(
      "i-l",
      "\u05D0\u05D5\u05E8\u05DA (\u05DE\u05F3)",
      i,
      (h) => h > 0.1 && jt.length(n, h),
    ),
      o("i-t", "\u05E2\u05D5\u05D1\u05D9 (\u05DE\u05F3)", n.t, r("t", 0.04, 1)),
      a(
        "\u05DB\u05D9\u05D5\u05DC \u05DB\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05E4\u05D9 \u05D4\u05D0\u05D5\u05E8\u05DA",
        () => {
          if (ft("i-c")) return;
          let f = document.createElement("label"),
            d = document.createElement("input");
          ((d.type = "number"),
            (d.id = "i-c"),
            (d.step = 0.01),
            f.append(
              "\u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9 (\u05DE\u05F3)",
              d,
            ),
            s.append(f),
            d.focus(),
            (d.onchange = () => {
              let M = parseFloat(d.value);
              M > 0.1 &&
                (jt.scale(M / oe(n).L),
                Ds(e),
                ie(
                  "\u05DB\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D5\u05EA\u05D0\u05DE\u05D4 \u05DC\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4.",
                ));
            }),
            f.scrollIntoView({ inline: "nearest" }));
        },
      ));
  } else if (e.k === "op") {
    let i = document.createElement("select");
    ((i.id = "i-k"), i.setAttribute("aria-label", "\u05E1\u05D5\u05D2"));
    for (let [h, f] of [
      ["door", "\u05D3\u05DC\u05EA"],
      ["gdoor", "\u05D3\u05DC\u05EA \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA"],
      ["window", "\u05D7\u05DC\u05D5\u05DF"],
      ["slide", "\u05D5\u05D9\u05D8\u05E8\u05D9\u05E0\u05D4"],
      ["open", "\u05E4\u05EA\u05D7"],
    ])
      i.add(new Option(f, h, !1, n.type === h));
    ((i.onchange = () => {
      (jt.snap(), (n.type = i.value), jt.changed(), Ds(e));
    }),
      s.append(i),
      o("i-w", "\u05E8\u05D5\u05D7\u05D1", n.len, r("len", 0.3, 12)),
      n.type === "window" && o("i-s", "\u05E1\u05E3", n.sill, r("sill", 0, 3)),
      o(
        "i-e",
        "\u05D2\u05D5\u05D1\u05D4 \u05E2\u05DC\u05D9\u05D5\u05DF",
        Math.min(n.head, Tt.plan.h),
        r("head", 0.3, 9),
      ),
      (n.type === "door" || n.type === "gdoor") &&
        (a("\u05D4\u05D9\u05E4\u05D5\u05DA \u05E6\u05D9\u05E8", () => {
          (jt.snap(), (n.flip = !n.flip), jt.changed());
        }),
        a(
          "\u05D4\u05D9\u05E4\u05D5\u05DA \u05DB\u05D9\u05D5\u05D5\u05DF",
          () => {
            (jt.snap(), (n.side = !n.side), jt.changed());
          },
        )));
  } else if (e.k === "item") {
    let i = document.createElement("select");
    ((i.id = "i-f"),
      i.setAttribute(
        "aria-label",
        "\u05E1\u05D5\u05D2 \u05D4\u05E8\u05D4\u05D9\u05D8",
      ));
    let h = jt.ibox(jt.fp.find((y) => y.src === n)),
      f = h[2],
      d = h[3],
      M = {
        sofa2: "\u05E1\u05E4\u05D4",
        seat: "\u05DB\u05D9\u05E1\u05D0",
        table: "\u05E9\u05D5\u05DC\u05D7\u05DF",
        oval: "\u05E9\u05D5\u05DC\u05D7\u05DF \u05E2\u05D2\u05D5\u05DC",
        square2: "\u05E9\u05D5\u05DC\u05D7\u05DF \u05E0\u05DE\u05D5\u05DA",
        desk2: "\u05E9\u05D5\u05DC\u05D7\u05DF \u05E2\u05D1\u05D5\u05D3\u05D4",
        bed2: "\u05DE\u05D9\u05D8\u05D4",
        cabinet: "\u05D0\u05E8\u05D5\u05DF \u05DE\u05D3\u05E4\u05D9\u05DD",
        closet: "\u05D0\u05E8\u05D5\u05DF \u05E1\u05D2\u05D5\u05E8",
        dresser: "\u05E9\u05D9\u05D3\u05D4",
        counter: "\u05DE\u05E9\u05D8\u05D7 \u05DE\u05D8\u05D1\u05D7",
        island2: "\u05D0\u05D9",
        nightstand: "\u05E9\u05D9\u05D3\u05EA \u05DC\u05D9\u05DC\u05D4",
        toilet: "\u05D0\u05E1\u05DC\u05D4",
        basin2: "\u05DB\u05D9\u05D5\u05E8",
        vanity2:
          "\u05D0\u05E8\u05D5\u05DF \u05D0\u05DE\u05D1\u05D8\u05D9\u05D4",
        tub: "\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4",
        shower2: "\u05DE\u05E7\u05DC\u05D7\u05D5\u05DF",
        plant2: "\u05E2\u05E6\u05D9\u05E5",
        panel: "\u05DE\u05E1\u05DA",
        greenwall: "\u05E7\u05D9\u05E8 \u05D9\u05E8\u05D5\u05E7",
      };
    n.k in M ||
      i.add(
        new Option(
          "\u05DB\u05E4\u05D9 \u05E9\u05E9\u05D5\u05E8\u05D8\u05D8",
          n.k,
          !0,
          !0,
        ),
      );
    for (let y in M) i.add(new Option(M[y], y, !1, y === n.k));
    ((i.onchange = () => {
      jt.snap();
      let y = i.value;
      (n.k === "raw" &&
        ((n.x += n.c?.[0] || 0),
        (n.y += n.c?.[1] || 0),
        delete n.p,
        delete n.c,
        (n.r = 90)),
        (n.k = y),
        (n.a = {
          plant2: [Math.max(f, d)],
          toilet: [],
          bed2: [f, d],
          cabinet: [f, d, 2.6],
          closet: [f, d, 2.35],
          oval: [f, d, 0.75],
          desk2: [f, d, 0.75],
          square2: [f, d, 0.4],
          table: [f, d, 0.75],
          panel: [f, 0.05, 2.4],
          greenwall: [f, 0.05, 2.4],
        }[y] || [f, d]),
        (n.a = n.a.map((c) => Math.round(c * 1e3) / 1e3)),
        jt.changed(),
        Ds(e));
    }),
      s.append(i),
      n.k !== "raw" &&
        (a("\u05E1\u05D9\u05D1\u05D5\u05D1", () => {
          (jt.snap(), (n.r = (n.r + 90) % 360), jt.changed());
        }),
        n.a?.length > 1 &&
          (o("i-fw", "\u05E8\u05D5\u05D7\u05D1", n.a[0], (y) => {
            (jt.snap(), (n.a[0] = Ht(y, 0.1, 8)), jt.changed());
          }),
          o("i-fd", "\u05E2\u05D5\u05DE\u05E7", n.a[1], (y) => {
            (jt.snap(), (n.a[1] = Ht(y, 0.03, 5)), jt.changed());
          })),
        n.a?.length > 2 &&
          o("i-fh", "\u05D2\u05D5\u05D1\u05D4", n.a[2], (y) => {
            (jt.snap(), (n.a[2] = Ht(y, 0.1, 6)), jt.changed());
          })));
  } else {
    let i = document.createElement("input");
    ((i.type = "text"),
      (i.id = "i-m"),
      (i.value = n.name),
      (i.maxLength = 40),
      i.setAttribute("aria-label", "\u05E9\u05DD \u05D4\u05D7\u05D3\u05E8"),
      i.setAttribute("list", "names"),
      (i.onchange = () => {
        (jt.snap(),
          (n.name = i.value.trim() || "\u05D7\u05D3\u05E8"),
          jt.changed());
      }));
    let h = document.createElement("datalist");
    h.id = "names";
    for (let f of [
      "\u05E1\u05DC\u05D5\u05DF",
      "\u05DE\u05D8\u05D1\u05D7",
      "\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05DB\u05DC",
      "\u05D7\u05D3\u05E8 \u05D4\u05D5\u05E8\u05D9\u05DD",
      "\u05D7\u05D3\u05E8 \u05D9\u05DC\u05D3\u05D9\u05DD",
      "\u05D7\u05D3\u05E8 \u05E8\u05D7\u05E6\u05D4",
      "\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD",
      "\u05DE\u05DE\u05F4\u05D3",
      "\u05D7\u05D3\u05E8 \u05E2\u05D1\u05D5\u05D3\u05D4",
      "\u05DE\u05E1\u05D3\u05E8\u05D5\u05DF",
      "\u05DE\u05D7\u05E1\u05DF",
      "\u05DE\u05E8\u05E4\u05E1\u05EA",
    ])
      h.append(new Option(f));
    s.append(i, h);
  }
  a("\u05DE\u05D7\u05D9\u05E7\u05D4", () => jt.del());
}
for (let e of document.querySelectorAll("dialog"))
  e.addEventListener("click", (t) => {
    t.target.closest("[data-x]") && e.close();
  });
ft("open").onclick = () => ft("dOpen").showModal();
ft("file").onchange = (e) => {
  let t = e.target.files[0];
  ((e.target.value = ""), t && Ra(t));
};
for (let e of [ft("drop"), document.body])
  (e.addEventListener("dragover", (t) => {
    (t.preventDefault(), ft("drop").classList.add("on"));
  }),
    e.addEventListener("drop", (t) => {
      (t.preventDefault(),
        t.stopPropagation(),
        ft("drop").classList.remove("on"));
      let s = t.dataTransfer.files[0];
      s && Ra(s);
    }));
ft("blank").onclick = () => {
  ft("dOpen").close();
  let e = Re({
    name: "\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D7\u05D3\u05E9",
    walls: [
      { id: "a", x1: 0, y1: 0, x2: 5, y2: 0, t: 0.2 },
      { id: "b", x1: 5, y1: 0, x2: 5, y2: 4, t: 0.2 },
      { id: "c", x1: 5, y1: 4, x2: 0, y2: 4, t: 0.2 },
      { id: "d", x1: 0, y1: 4, x2: 0, y2: 0, t: 0.2 },
    ],
    ops: [
      { w: "c", p: 1, len: 0.9, type: "door", head: 2.1 },
      { w: "a", p: 2.5, len: 1.8, type: "window", sill: 0.9, head: 2.2 },
    ],
    labels: [{ x: 2.5, y: 2, name: "\u05E1\u05DC\u05D5\u05DF" }],
  });
  (_s(e), Ie("plan"));
};
async function Ra(e) {
  let t = e.name.replace(/\.[^.]+$/, ""),
    s = e.name.split(".").pop().toLowerCase();
  ft("dOpen").close();
  try {
    if (s === "json") {
      let n = JSON.parse(await e.text());
      return (_s(Re(n)), Ie("walk"));
    }
    if (s === "dxf" || s === "dwg") {
      (Ia(
        "\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8",
        "\u05DE\u05D0\u05EA\u05E8 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E4\u05EA\u05D7\u05D9\u05DD, \u05DE\u05D9\u05D3\u05D5\u05EA \u05D5\u05E8\u05D9\u05D4\u05D5\u05D8.",
      ),
        await So());
      let n = new Uint8Array(s === "dwg" ? await Plus.dwgToDxf(await e.arrayBuffer()) : await e.arrayBuffer());
      if (new TextDecoder().decode(n.slice(0, 22)).startsWith("AutoCAD Binary"))
        return ie(
          "\u05D6\u05D4 DXF \u05D1\u05D9\u05E0\u05D0\u05E8\u05D9. \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05DE\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DB\u05BEDXF \u05E8\u05D2\u05D9\u05DC (ASCII).",
          12e3,
        );
      let o = new TextDecoder().decode(n);
      o.includes("\uFFFD") && (o = new TextDecoder("windows-1255").decode(n));
      let d = tr(o),
        a = Jo(d, { name: t });
      return (ft("dRun").close(), Pr(a, null, (k) => [Jo(d, { name: t, k })]));
    }
    if (s === "pdf" || e.type === "application/pdf") return await Lc(e, t);
    if (e.type.startsWith("image/")) return Fr(await Pc(e), t);
    ie(
      "\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05E0\u05EA\u05DE\u05DA. \u05D0\u05E4\u05E9\u05E8 DXF, PDF, JPG \u05D0\u05D5 PNG.",
      8e3,
    );
  } catch (n) {
    (console.error(n),
      ft("dRun").close(),
      ie(
        /^dwg/.test(n.message)
          ? "לא הצלחתי לקרוא את קובץ ה־DWG. אפשר לשמור אותו כ־DXF או PDF ולהעלות שוב."
          : n.message === "not-dxf" || n.message === "empty-dxf"
          ? "\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05E7\u05D5\u05D1\u05E5 \u05D4\u05BEDXF."
          : n.message === "no-walls"
            ? "\u05DC\u05D0 \u05D6\u05D9\u05D4\u05D9\u05EA\u05D9 \u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05E8\u05D8\u05D5\u05D8 \u05D4\u05D6\u05D4. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D9\u05D9\u05E6\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05BEAutoCAD \u05DC\u05BEPDF \u05D5\u05DC\u05D4\u05E2\u05DC\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5."
            : "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D4\u05D5\u05D0 \u05E4\u05D2\u05D5\u05DD \u05D0\u05D5 \u05DE\u05D5\u05D2\u05DF.",
        9e3,
      ));
  }
}
var Lr = location.pathname.replace(/\/?(index\.html)?$/, "/"),
  Bc = Lr,
  So = () => new Promise((e) => setTimeout(e, 40));
var redo = null;
function Pr({ plan: e, report: t }, s, again, ask) {
  (pe.panel?.close(), Ie("orbit"), _s(e, { under: s }));
  let n = [],
    o = [],
    a = t.scale,
    ex = Plus.extent(e),
    bad = ask || Plus.implausible(e) || (a.from === "guess" ? "guess" : null);
  redo = again ? { again, w: ex[0], k: a.k, bad } : null;
  ft("dRep").querySelector("h2").textContent = bad ? "צריך לאשר את המידות" : "התוכנית נבנתה";
  ft("repWw").hidden = !redo;
  ft("repWd").value = bad ? "" : ex[0].toFixed(2);
  ft("dRep").dataset.bad = redo && bad ? bad : "";
  bad
    ? o.push(
        (bad === "scan" ? "בסריקה אין מידות מדויקות. " : "המידות שיצאו לא הגיוניות למבנה. ") +
          "כותבים את הרוחב הכולל של המבנה מקיר חוץ לקיר חוץ, וכל התוכנית תותאם.",
      )
    : n.push(["מידות כלליות", `${ex[0].toFixed(2)} על ${ex[1].toFixed(2)} מ׳`]);
  t.ras && o.push("השרטוט לא היה נקי, ולכן הקירות נקראו בדיוק של כ־2 ס״מ. צריך לעבור על הקירות והפתחים בלשונית ״תוכנית״ לפני ששולחים ללקוח.");
  t.rooms > 1 && !e.ops.some((q) => /door|open/.test(q.type)) && o.push("לא זוהו דלתות. צריך להוסיף אותן בלשונית ״תוכנית״ לפני ששולחים ללקוח.");
  t.share < 0.55 && o.push("נראה שחלק מהקירות שבשרטוט לא נבנו. כדאי להשוות בלשונית ״תוכנית״ לפני ששולחים ללקוח.");
  (n.push(
    ask === "scan"
      ? ["קנה מידה", "ייקבע לפי הרוחב שתכתבו"]
      : a.from === "units"
      ? [
          "\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4",
          "\u05DC\u05E4\u05D9 \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8" +
            (t.dims?.[0] >= 2
              ? `, \u05D5\u05BE${t.dims[0]} \u05DE\u05D9\u05D3\u05D5\u05EA \u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05EA\u05D5\u05D0\u05DE\u05D5\u05EA`
              : ""),
        ]
      : a.from === "dims"
        ? [
            "\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4",
            `\u05D7\u05D5\u05E9\u05D1 \u05DE\u05D4\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA. ${a.n} \u05DE\u05D4\u05DF \u05EA\u05D5\u05D0\u05DE\u05D5\u05EA \u05DC\u05E9\u05E8\u05D8\u05D5\u05D8${t.fit?.[0] > 4 ? `, \u05D5\u05BE${t.fit[0]} \u05E0\u05DE\u05D3\u05D3\u05D5 \u05D1\u05D3\u05D2\u05DD \u05D5\u05D9\u05E6\u05D0\u05D5 \u05D6\u05D4\u05D5\u05EA` : ""}`,
          ]
        : a.from === "page"
          ? [
              "\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4",
              "\u05DC\u05E4\u05D9 \u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05D1\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF",
            ]
          : [
              "\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4",
              "\u05DE\u05E9\u05D5\u05E2\u05E8",
            ],
  ),
    n.push(
      [
        "\u05E7\u05D9\u05E8\u05D5\u05EA",
        `${t.walls}${t.cols ? (t.cols === 1 ? ", \u05D5\u05E2\u05D5\u05D3 \u05E2\u05DE\u05D5\u05D3 \u05D0\u05D7\u05D3" : `, \u05D5\u05E2\u05D5\u05D3 ${t.cols} \u05E2\u05DE\u05D5\u05D3\u05D9\u05DD`) : ""}`,
      ],
      [
        "\u05E4\u05EA\u05D7\u05D9\u05DD",
        `${e.ops.filter((h) => /door/.test(h.type)).length} \u05D3\u05DC\u05EA\u05D5\u05EA, ${e.ops.filter((h) => h.type === "window" || h.type === "slide").length} \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA \u05D5\u05D6\u05D9\u05D2\u05D5\u05D2\u05D9\u05DD`,
      ],
    ),
    t.beams?.[0] &&
      n.push([
        "\u05E7\u05D5\u05E8\u05D5\u05EA",
        `${t.beams[0]}, \u05D1\u05D2\u05D5\u05D1\u05D4 ${t.beams[1].toFixed(2)} \u05DE\u05F3`,
      ]),
    n.push([
      "\u05E8\u05D9\u05D4\u05D5\u05D8",
      t.furn
        ? `${t.furn} \u05E4\u05E8\u05D9\u05D8\u05D9\u05DD \u05D1\u05DE\u05E7\u05D5\u05DD \u05E9\u05D1\u05D5 \u05E9\u05D5\u05E8\u05D8\u05D8\u05D5`
        : "\u05DC\u05D0 \u05E9\u05D5\u05E8\u05D8\u05D8. \u05D4\u05D5\u05E1\u05E4\u05EA\u05D9 \u05E8\u05D9\u05D4\u05D5\u05D8 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9, \u05D5\u05D0\u05E4\u05E9\u05E8 \u05DC\u05DB\u05D1\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5",
    ]),
    a.from !== "dims" &&
      a.from !== "units" &&
      o.push(
        "\u05DC\u05D0 \u05DE\u05E6\u05D0\u05EA\u05D9 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05D9\u05D3\u05D5\u05EA \u05DB\u05EA\u05D5\u05D1\u05D5\u05EA. \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05F4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E7\u05D9\u05E8 \u05E9\u05D0\u05D5\u05E8\u05DB\u05D5 \u05D9\u05D3\u05D5\u05E2 \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05F4\u05DB\u05D9\u05D5\u05DC\u05F4.",
      ),
    a.from === "dims" &&
      a.n < 4 &&
      o.push(
        "\u05E0\u05DE\u05E6\u05D0\u05D5 \u05DE\u05E2\u05D8 \u05DE\u05D9\u05D3\u05D5\u05EA \u05DB\u05EA\u05D5\u05D1\u05D5\u05EA. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05D5\u05E8\u05DA \u05E9\u05DC \u05E7\u05D9\u05E8 \u05D0\u05D7\u05D3.",
      ));
  let r = t.notes.find((h) => /^doors/.test(h));
  (r &&
    +r.split(":")[1] > 1 &&
    o.push(
      `${r.split(":")[1]} \u05D3\u05DC\u05EA\u05D5\u05EA \u05DC\u05D0 \u05E9\u05D5\u05D1\u05E6\u05D5 \u05D1\u05E7\u05D9\u05E8. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D1\u05D5\u05E8 \u05E2\u05DC\u05D9\u05D4\u05DF \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05F4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4.`,
    ),
    t.others &&
      o.push(
        "\u05D9\u05E9 \u05D1\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05E2\u05D5\u05D3 \u05E9\u05E8\u05D8\u05D5\u05D8. \u05E0\u05D1\u05E0\u05D4 \u05D4\u05D2\u05D3\u05D5\u05DC \u05DE\u05D1\u05D9\u05E0\u05D9\u05D4\u05DD.",
      ));
  {
    let h = (Tt.plan.labels || [])
        .map((d) => d.name)
        .filter((d) => /\d/.test(d)),
      f = [...new Set(h.filter((d, M) => h.indexOf(d) !== M))];
    f.length &&
      o.push(
        `\u05D4\u05E9\u05DD \u05F4${f.join("\u05F4, \u05F4")}\u05F4 \u05DE\u05D5\u05E4\u05D9\u05E2 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E4\u05E2\u05DE\u05D9\u05D9\u05DD. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05D5\u05E8.`,
      );
  }
  (t.unk > 1 &&
    o.push(
      `${t.unk} \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD \u05DC\u05D0 \u05D6\u05D5\u05D4\u05D5 \u05D5\u05DC\u05D0 \u05E0\u05D1\u05E0\u05D5.`,
    ),
    t.mode === "single" &&
      o.push(
        "\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05E9\u05D5\u05E8\u05D8\u05D8\u05D9\u05DD \u05D1\u05E7\u05D5 \u05D9\u05D7\u05D9\u05D3, \u05DC\u05DB\u05DF \u05D4\u05E2\u05D5\u05D1\u05D9 \u05E0\u05E7\u05D1\u05E2 \u05DC\u05BE15 \u05E1\u05F4\u05DE.",
      ),
    t.rooms ||
      o.push(
        "\u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DC\u05D0 \u05E1\u05D5\u05D2\u05E8\u05D9\u05DD \u05D7\u05D3\u05E8. \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D7\u05E1\u05E8 \u05E7\u05D9\u05E8 \u05D0\u05D5 \u05E4\u05EA\u05D7.",
      ),
    ft("repL").replaceChildren(
      ...n.flatMap(([h, f]) => {
        let d = document.createElement("dt"),
          M = document.createElement("dd");
        return ((d.textContent = h), (M.textContent = f), [d, M]);
      }),
    ),
    ft("repW").replaceChildren(
      ...o.map((h) => {
        let f = document.createElement("p");
        return ((f.textContent = h), f);
      }),
    ),
    (ft("repH").value = +e.h.toFixed(2)),
    (ft("repT").textContent = t.h
      ? "\u05D2\u05D5\u05D1\u05D4 \u05D4\u05EA\u05E7\u05E8\u05D4 \u05E0\u05E7\u05E8\u05D0 \u05DE\u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA."
      : "\u05D2\u05D5\u05D1\u05D4 \u05D4\u05EA\u05E7\u05E8\u05D4 \u05DC\u05D0 \u05DB\u05EA\u05D5\u05D1 \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05DE\u05D4 \u05D4\u05D2\u05D5\u05D1\u05D4?"));
  let i = matchMedia("(prefers-reduced-motion:reduce)").matches;
  (async () => {
    if (!i && !bad) {
      Tt.saving = !0;
      try {
        await gt.reveal(2600);
      } finally {
        Tt.saving = !1;
      }
      await new Promise((h) => setTimeout(h, 350));
    }
    ft("dRep").showModal();
  })();
}
pe.height = (e) => {
  if (Math.abs(e - Tt.plan.h) < 0.006) return;
  let t = Tt.plan.h;
  Tt.plan.h = e;
  for (let s of Tt.plan.boxes || []) s.hi >= t - 0.01 && (s.hi = e);
  for (let s of Tt.plan.ops)
    s.type !== "open" && (s.head = Math.min(s.head, e - 0.1));
  (fn(!0), Un());
};
ft("dRep").addEventListener("cancel", (e) => ft("dRep").dataset.bad && e.preventDefault());
var Hr = (e) => {
  let t = parseFloat(ft("repH").value),
    w = parseFloat(ft("repWd").value);
  if (redo) {
    if (redo.bad && !(w >= 2 && w <= 250)) return ft("repWd").focus();
    if (w >= 2 && w <= 250 && Math.abs(w - redo.w) > 0.006) {
      let q = redo,
        k = q.k,
        cw = q.w,
        r;
      try {
        for (let z = 0; z < 4 && Math.abs(cw - w) > 0.004; z++)
          ((k *= w / cw), (r = q.again(k)), (cw = Plus.extent(r[0].plan)[0]));
      } catch (x) {
        (console.error(x), (r = null));
      }
      r && Math.abs(cw - w) < 0.05
        ? _s(r[0].plan, { under: r[1] || null })
        : jt.scale(w / (Plus.extent(Tt.plan)[0] || w));
      (fn(!0), Un());
    }
    redo = null;
  }
  (ft("dRep").close(),
    t >= 2 && t <= 8 && pe.height(t),
    Ie(e),
    e === "walk" && (gt.spawn(), (gt.dirty = 3)));
};
ft("repOk").onclick = () => Hr("walk");
ft("repPlan").onclick = () => Hr("plan");
var hn = (e) => (e || "").replace(/[^\p{L}\p{N} _-]/gu, "").trim() || "plan",
  cn = !1,
  Aa = () => window.__t?.size || (Us ? [2048, 1152] : [2560, 1440]);
async function Ro(e, t) {
  ((cn = !1),
    (Tt.saving = !0),
    ft("dSave").close(),
    (ft("mkT").textContent = e),
    (ft("mkB").value = 0),
    (ft("mkP").textContent = "0%"),
    (ft("mkGo").hidden = !0),
    (ft("mkStop").textContent = "\u05E2\u05E6\u05D9\u05E8\u05D4"),
    ft("mkV").replaceChildren(),
    ft("dMake").showModal(),
    (gt.path = gt.tour = null),
    gt.ontour(!1),
    await So());
  let s = {
      mode: gt.mode,
      pos: [...gt.pos],
      yaw: gt.yaw,
      pitch: gt.pitch,
      orb: { ...gt.orb },
    },
    n = null;
  try {
    n = await navigator.wakeLock?.request("screen").catch(() => null);
    let o = await t((a, r) => {
      if (cn) throw "stop";
      ((ft("mkB").value = a),
        (ft("mkP").textContent = r || Math.round(a * 100) + "%"));
    });
    if (!o || cn) {
      ft("dMake").close();
      return;
    }
    ((ft("mkT").textContent =
      o.length > 1
        ? `${o.length} \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05DE\u05D5\u05DB\u05E0\u05D5\u05EA`
        : o[0].blob.type.startsWith("video")
          ? "\u05D4\u05E1\u05E8\u05D8\u05D5\u05DF \u05DE\u05D5\u05DB\u05DF"
          : /pdf/.test(o[0].blob.type)
            ? "\u05D4\u05D7\u05D5\u05D1\u05E8\u05EA \u05DE\u05D5\u05DB\u05E0\u05D4"
            : /gltf/.test(o[0].blob.type)
              ? "\u05D4\u05D3\u05D2\u05DD \u05DE\u05D5\u05DB\u05DF"
              : "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05DE\u05D5\u05DB\u05E0\u05D4"),
      (ft("mkB").value = 1),
      (ft("mkP").textContent = o[0].blob.type.startsWith("image")
        ? ""
        : `${(o[0].blob.size / 1048576).toFixed(1)} \u05DE\u05D2\u05D4`),
      (ft("mkGo").hidden = !1),
      (ft("mkStop").textContent = "\u05E1\u05D2\u05D9\u05E8\u05D4"),
      (ft("mkGo").onclick = () => Cr(o)),
      ft("mkV").replaceChildren(
        ...o
          .filter((a) => /^(image|video)/.test(a.blob.type))
          .map((a) => {
            let r = URL.createObjectURL(a.blob),
              i = document.createElement(
                a.blob.type.startsWith("video") ? "video" : "img",
              );
            return (
              (i.src = r),
              i.tagName === "VIDEO"
                ? (i.controls = i.playsInline = i.muted = i.loop = !0)
                : ((i.alt = a.name), (i.onclick = () => Cr([a]))),
              i
            );
          }),
      ));
  } catch (o) {
    (ft("dMake").close(),
      o !== "stop" &&
        (console.error(o),
        ie(
          o.message === "no-video"
            ? "\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05D9\u05D5\u05D3\u05E2 \u05DC\u05D9\u05E6\u05D5\u05E8 \u05E1\u05E8\u05D8\u05D5\u05DF. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E2\u05D3\u05DB\u05DF \u05D0\u05D5\u05EA\u05D5 \u05D0\u05D5 \u05DC\u05E0\u05E1\u05D5\u05EA \u05D1\u05DE\u05D7\u05E9\u05D1."
            : "\u05D4\u05D9\u05E6\u05D9\u05E8\u05D4 \u05E0\u05DB\u05E9\u05DC\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1, \u05D5\u05D0\u05DD \u05D6\u05D4 \u05D7\u05D5\u05D6\u05E8, \u05DC\u05E1\u05D2\u05D5\u05E8 \u05DC\u05E9\u05D5\u05E0\u05D9\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05EA.",
          9e3,
        )));
  } finally {
    ((Tt.saving = !1),
      n?.release?.(),
      gt.setMode(s.mode),
      (gt.pos = s.pos),
      (gt.yaw = s.yaw),
      (gt.pitch = s.pitch),
      Object.assign(gt.orb, s.orb),
      (gt.dirty = 3));
  }
}
async function Cr(e) {
  try {
    if (Us && !window.claude) {
      let t = e.map((s) => new File([s.blob], s.name, { type: s.blob.type }));
      if (navigator.canShare?.({ files: t }))
        return await navigator.share({ files: t });
    }
    e.length > 1
      ? await Ta.save({
          filename: hn(Tt.plan.name) + ".zip",
          data: await va(e),
        })
      : await Ta.save({ filename: e[0].name, data: e[0].blob });
  } catch (t) {
    t?.name !== "AbortError" &&
      ie(
        "\u05D4\u05E7\u05D5\u05D1\u05E5 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1.",
      );
  }
}
ft("mkStop").onclick = () => {
  if (((cn = !0), !Tt.saving)) {
    for (let e of ft("mkV").children) URL.revokeObjectURL(e.src);
    (ft("mkV").replaceChildren(), ft("dMake").close());
  }
};
ft("dMake").addEventListener("cancel", (e) => {
  Tt.saving && e.preventDefault();
});
ft("svOne").onclick = () =>
  Ro(
    "\u05DE\u05E6\u05DC\u05DD \u05D0\u05EA \u05D4\u05DE\u05D1\u05D8 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D9",
    async (e) => {
      let [t, s] = Aa();
      return [
        { name: hn(Tt.plan.name) + ".jpg", blob: await gt.still(t, s, e) },
      ];
    },
  );
ft("svAll").onclick = () =>
  Ro(
    "\u05DE\u05E6\u05DC\u05DD \u05D0\u05EA \u05DB\u05DC \u05D4\u05D0\u05D6\u05D5\u05E8\u05D9\u05DD",
    async (e) => {
      let [t, s] = Aa(),
        n = gt.shots(),
        o = [];
      for (let [a, r] of n.entries()) {
        if (cn) return null;
        (gt.aim(r, t / s),
          o.push({
            name: `${hn(Tt.plan.name)} - ${String(a + 1).padStart(2, "0")} ${hn(r.name)}.jpg`,
            blob: await gt.still(t, s, (i) =>
              e(
                (a + i) / n.length,
                `${r.name} (${a + 1} \u05DE\u05EA\u05D5\u05DA ${n.length})`,
              ),
            ),
          }));
      }
      return o;
    },
  );
for (let [e, t, s, n] of [
  ["svWide", 1920, 1080],
  ["svTall", 1080, 1920],
  ["svWalk", 1920, 1080, !0],
])
  ft(e).onclick = () =>
    Ro(
      "\u05DE\u05E6\u05DC\u05DD \u05E1\u05E8\u05D8\u05D5\u05DF \u05E1\u05D9\u05D5\u05E8",
      async (o) => {
        let a = window.__t?.vsize,
          r = await xa(
            gt,
            a ? a[t > s ? 0 : 1] : t,
            a ? a[t > s ? 1 : 0] : s,
            o,
            () => cn,
            await pe.card(),
            n,
          );
        return (
          r && [
            {
              name: `\u05E1\u05D9\u05D5\u05E8 ${hn(Tt.plan.name)}.${r.type.includes("webm") ? "webm" : "mp4"}`,
              blob: r,
            },
          ]
        );
      },
    );
var zr = (e) =>
  new Promise((t, s) => {
    let n = document.createElement("script");
    ((n.src = e), (n.onload = t), (n.onerror = s), document.head.append(n));
  });
async function Lc(e, t) {
  (Ia(
    "\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA",
    "\u05DE\u05D0\u05EA\u05E8 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E4\u05EA\u05D7\u05D9\u05DD, \u05DE\u05D9\u05D3\u05D5\u05EA \u05D5\u05E8\u05D9\u05D4\u05D5\u05D8.",
  ),
    await So());
  let s = Bc;
  window.pdfjsLib ||
    (await zr(s + "pdf.min.js"), await zr(s + "pdf.worker.min.js"));
  let n = await pdfjsLib.getDocument({ data: await e.arrayBuffer() }).promise,
    o = null;
  for (let r = 1; r <= Math.min(8, n.numPages); r++) {
    try {
      let i = await er(n, r, pdfjsLib.OPS);
      if (i.paths.length < 20) continue;
      let h = Jo(i, { name: t }),
        f =
          h.report.walls +
          h.report.rooms * 4 +
          (h.report.scale.from === "dims" ? 8 : 0);
      (!o || f > o.v) && (o = { v: f, n: r, q: h, raw: i });
    } catch (i) {
      i.message !== "no-walls" && console.warn("page", r, i);
    }
    await So();
  }
  let a = async (r, i) => {
    let h = await n.getPage(r),
      f = h.getViewport({ scale: 1 }),
      d = Math.sqrt(i / (f.width * f.height)),
      M = h.getViewport({ scale: d }),
      y = document.createElement("canvas");
    ((y.width = M.width), (y.height = M.height));
    let c = y.getContext("2d");
    return (
      (c.fillStyle = "#fff"),
      c.fillRect(0, 0, y.width, y.height),
      await h.render({ canvasContext: c, viewport: M }).promise,
      [y, d]
    );
  };
  if (o && o.q.report.rooms) {
    let r = o.q.report.map,
      i = null;
    if (!r.th)
      try {
        let [h, f] = await a(o.n, 7e6);
        i = { cv: h, s: r.k / f, x: -r.O[0], y: -r.O[1] };
      } catch {}
    let base = i && { ...i };
    return (
      ft("dRun").close(),
      Pr(o.q, i, (k) => {
        let q = Jo(o.raw, { name: t, k }),
          m = q.report.map;
        return [q, base && !m.th ? { cv: base.cv, s: (base.s * m.k) / r.k, x: -m.O[0], y: -m.O[1] } : null];
      })
    );
  }
  return (
    n.numPages > 1 && (Tt.pages = n.numPages),
    Fr((await a(1, 9e6))[0], t)
  );
}
async function Pc(e) {
  let t = await createImageBitmap(e),
    s = Math.min(1, Math.sqrt(9e6 / (t.width * t.height))),
    n = document.createElement("canvas");
  ((n.width = t.width * s), (n.height = t.height * s));
  let o = n.getContext("2d");
  return (
    (o.fillStyle = "#fff"),
    o.fillRect(0, 0, n.width, n.height),
    o.drawImage(t, 0, 0, n.width, n.height),
    n
  );
}
function Hc(e) {
  let t = Math.min(1, 700 / Math.max(e.width, e.height)),
    s = document.createElement("canvas");
  ((s.width = e.width * t), (s.height = e.height * t));
  let n = s.getContext("2d");
  n.drawImage(e, 0, 0, s.width, s.height);
  let o = n.getImageData(0, 0, s.width, s.height).data,
    a = 1e9,
    r = 1e9,
    i = -1,
    h = -1;
  for (let p = 0; p < s.height; p++)
    for (let k = 0; k < s.width; k++) {
      let A = (p * s.width + k) * 4;
      o[A] + o[A + 1] + o[A + 2] < 600 &&
        ((a = Math.min(a, k)),
        (i = Math.max(i, k)),
        (r = Math.min(r, p)),
        (h = Math.max(h, p)));
    }
  if (i < 0) return e;
  let f = 10,
    d = Math.max(0, (a - f) / t),
    M = Math.max(0, (r - f) / t),
    y = Math.min(e.width, (i + f) / t) - d,
    c = Math.min(e.height, (h + f) / t) - M,
    g = document.createElement("canvas");
  return (
    (g.width = y),
    (g.height = c),
    g.getContext("2d").drawImage(e, -d, -M),
    g
  );
}
var Co;
function Ia(e, t) {
  ((ft("runh").textContent = e),
    (ft("runp").textContent = t),
    ft("dRun").open || ft("dRun").showModal());
}
ft("stop").onclick = () => {
  (Co?.abort(), ft("dRun").close());
};
ft("dRun").addEventListener("cancel", () => Co?.abort());
var Fc = (
  e,
  t,
) => `You are an expert at reading architectural floor plans. Image 1 is a floor plan, ${e} x ${t} pixels. Image 2 is the same picture with a labelled pixel grid every 100 px, to help you read coordinates. Digitise ONE floor (the largest plan if several). All coordinates are pixels of the ${e} x ${t} picture, origin top-left, x right, y down. Precision matters: aim for an error under 3 px.

Reply with only this JSON:
{"walls":[{"x1":0,"y1":0,"x2":0,"y2":0,"t":10}],
"openings":[{"type":"door|window|slide|open","x1":0,"y1":0,"x2":0,"y2":0,"hinge":[0,0],"swing":[0,0]}],
"rooms":[{"name":"","x":0,"y":0}],
"dimensions":[{"x1":0,"y1":0,"x2":0,"y2":0,"meters":0.0}]}

walls: centre lines, t = thickness in px. Every structural and partition wall, exterior and interior. One wall runs straight THROUGH its doors and windows, never cut at an opening. Ends meet the centre lines of the walls they join. Do not include furniture, stairs, dimension lines, text, or the sheet frame. Close every room.
openings: the two ends of the gap on the wall. door = hinged; hinge = hinge point, swing = tip of the open leaf. slide = floor-to-ceiling glazing or a balcony door. window = window. open = passage with no door.
rooms: the name as written on the plan (keep its language; if none, name it in Hebrew by its fixtures) and a point inside the room, clear of walls.
dimensions: only dimension strings printed on the plan whose two end points you can locate exactly. Convert to metres (365 or 3.65 -> 3.65; 3650 -> 3.65). Give up to 8, the longest and clearest. If there are none give [].`;
async function Fr(e, t) {
  if (!window.claude?.use) {
    Ia("קורא את הסריקה", "מאתר קירות, דלתות וחלונות.");
    await So();
    try {
      let z, r;
      for (let dbl of [!1, !0]) {
        z = Plus.traceScan(e, !1, dbl);
        try {
          r = z && Jo(z.vec, { name: t, ras: !0 });
        } catch {}
        if (r?.report.rooms) break;
      }
      if (r?.report.rooms) {
        let un = (q) =>
          q.report.map.th ? null : { cv: z.canvas, s: q.report.map.k, x: -q.report.map.O[0], y: -q.report.map.O[1] };
        ft("dRun").close();
        return Pr(r, un(r), (k) => { let q = Jo(z.vec, { name: t, k, ras: !0 }); return [q, un(q)]; }, "scan");
      }
    } catch (x) {
      console.warn("scan", x);
    }
  }
  let s = Hc(e),
    n = Math.min(
      1,
      Math.sqrt(112e4 / (s.width * s.height)),
      1500 / Math.max(s.width, s.height),
    ),
    o = document.createElement("canvas");
  ((o.width = Math.round(s.width * n)), (o.height = Math.round(s.height * n)));
  let a = o.getContext("2d", { willReadFrequently: !0 });
  ((a.imageSmoothingQuality = "high"), a.drawImage(s, 0, 0, o.width, o.height));
  let r = a.getImageData(0, 0, o.width, o.height).data,
    i = new Uint8Array(o.width * o.height);
  for (let d = 0; d < i.length; d++)
    i[d] = 255 - (r[d * 4] * 0.3 + r[d * 4 + 1] * 0.59 + r[d * 4 + 2] * 0.11);
  Ia(
    "\u05E4\u05D5\u05EA\u05D7 \u05D0\u05EA \u05D4\u05EA\u05DE\u05D5\u05E0\u05D4",
    "",
  );
  let h = (d) => ({ cv: s, s: d * n ** 1, x: 0, y: 0 }),
    f = "";
  try {
    let d = await Oc();
    if (!d)
      throw (
        (f =
          "\u05E1\u05E8\u05D9\u05E7\u05D4 \u05D0\u05D5 \u05E6\u05D9\u05DC\u05D5\u05DD \u05DC\u05D0 \u05E0\u05E7\u05E8\u05D0\u05D9\u05DD \u05DB\u05D0\u05DF \u05DC\u05D1\u05D3."),
        0
      );
    let M = (await d.limits().catch(() => null))?.images;
    if (!M)
      throw (
        (f =
          "\u05E7\u05E8\u05D9\u05D0\u05EA \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05D0\u05D9\u05E0\u05D4 \u05D6\u05DE\u05D9\u05E0\u05D4 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05D4\u05D6\u05D4."),
        0
      );
    let y = document.createElement("canvas");
    ((y.width = o.width), (y.height = o.height));
    let c = y.getContext("2d");
    (c.drawImage(o, 0, 0), (c.font = "700 13px Arial"), (c.lineWidth = 1));
    for (let [x, N] of [
      [o.width, 1],
      [o.height, 0],
    ])
      for (let H = 0; H < x; H += 100)
        ((c.strokeStyle = "rgba(255,0,60,.4)"),
          c.beginPath(),
          N
            ? (c.moveTo(H, 0), c.lineTo(H, o.height))
            : (c.moveTo(0, H), c.lineTo(o.width, H)),
          c.stroke(),
          (c.fillStyle = "#e0002f"),
          N ? c.fillText(H, H + 2, 12) : c.fillText(H, 2, H + 12));
    let g = (x) => new Promise((N) => x.toBlob(N, "image/png")),
      p = [await g(o), await g(y)].slice(0, M.maxCount || 1);
    Co = new AbortController();
    let k = Date.now(),
      A = setInterval(() => {
        ft("runp").textContent =
          `\u05DE\u05D0\u05EA\u05E8 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E4\u05EA\u05D7\u05D9\u05DD, \u05D7\u05D3\u05E8\u05D9\u05DD \u05D5\u05DE\u05D9\u05D3\u05D5\u05EA. \u05E2\u05D1\u05E8\u05D5 ${Math.round((Date.now() - k) / 1e3)} \u05E9\u05E0\u05D9\u05D5\u05EA.`;
      }, 1e3),
      v;
    try {
      v = await d.json(Fc(o.width, o.height), {
        images: p,
        modelTier: "complex",
        signal: Co.signal,
      });
    } finally {
      clearInterval(A);
    }
    let u = ri(v, { w: o.width, h: o.height, d: i }, t),
      m = u.scale;
    (ft("dRun").close(),
      _s(u, { under: { cv: s, s: m.sc * n, x: -u.off[0], y: -u.off[1] } }),
      Ie("plan"),
      ie(
        `\u05D6\u05D5\u05D4\u05D5 ${u.walls.length} \u05E7\u05D9\u05E8\u05D5\u05EA \u05D5\u05BE${u.ops.length} \u05E4\u05EA\u05D7\u05D9\u05DD. ` +
          (m.from === "dims" && m.good >= 2
            ? `\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 ${m.good} \u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05DC\u05EA\u05DE\u05D5\u05E0\u05D4 \u05E9\u05D1\u05E8\u05E7\u05E2.`
            : "\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05DE\u05E9\u05D5\u05E2\u05E8: \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E7\u05D9\u05E8 \u05E9\u05D0\u05D5\u05E8\u05DB\u05D5 \u05D9\u05D3\u05D5\u05E2 \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05F4\u05DB\u05D9\u05D5\u05DC \u05DB\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4.") +
          (Tt.pages
            ? " \u05E0\u05E7\u05E8\u05D0 \u05D4\u05E2\u05DE\u05D5\u05D3 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05D1\u05DC\u05D1\u05D3."
            : ""),
        16e3,
      ),
      (Tt.pages = 0));
  } catch (d) {
    if ((ft("dRun").close(), d?.code === "cancelled")) return;
    (d && console.error(d),
      (f ||=
        {
          rate_limited:
            "\u05D4\u05D2\u05E2\u05EA \u05DC\u05DE\u05D2\u05D1\u05DC\u05EA \u05D4\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D1\u05BEClaude \u05DB\u05E8\u05D2\u05E2.",
          not_granted:
            "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05D0\u05D9\u05E9\u05D5\u05E8 \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05BEClaude.",
          invalid_json:
            "Claude \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D6\u05D0\u05EA.",
        }[d?.code] ||
        "\u05D4\u05E7\u05E8\u05D9\u05D0\u05D4 \u05D4\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7\u05D4."));
    let M = 12 / s.width,
      y = Re({ name: t });
    (_s(y, { under: { cv: s, s: M, x: 0, y: 0 } }),
      Ie("plan"),
      ie(
        f +
          " \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05D5\u05E6\u05D2\u05EA \u05DB\u05E8\u05E7\u05E2 \u05D5\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05E8\u05D8\u05D8 \u05E2\u05DC\u05D9\u05D4 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05D5\u05D0\u05D6 \u05DC\u05DB\u05D9\u05D9\u05DC \u05DC\u05E4\u05D9 \u05D0\u05D5\u05E8\u05DA \u05D9\u05D3\u05D5\u05E2.",
        16e3,
      ));
  }
}
var Nc = {},
  zo = (e) =>
    (Nc[e] ||= Promise.race([
      window.claude?.use ? claude.use(e).catch(() => null) : null,
      new Promise((t) => setTimeout(t, 15e3, null)),
    ])),
  Oc = () => zo("sample"),
  Rr;
function Un() {
  (clearTimeout(Rr),
    (Rr = setTimeout(async () => {
      if (Tt.sample) return;
      let e = {
        name: Tt.plan.name,
        at: Date.now(),
        json: JSON.stringify({
          ...Tt.plan,
          off: void 0,
          scale: void 0,
          single: void 0,
        }),
      };
      {
        let n = {};
        try {
          n = JSON.parse(Oe.get("plan3d-all") || "{}");
        } catch {}
        n[Tt.id] = e;
        let o = Object.keys(n).sort((a, r) => n[r].at - n[a].at);
        for (let a of o.slice(40)) delete n[a];
        for (let a = Math.min(40, o.length); a > 0; a--)
          try {
            localStorage.setItem("plan3d-all", JSON.stringify(n));
            break;
          } catch {
            delete n[o[a - 1]];
          }
      }
      let t = Tt.id,
        s = await Nr();
      if (s)
        try {
          await s.doc(t).set(e);
        } catch (n) {
          console.warn("save", n?.code);
        }
    }, 900)));
}
var Dc,
  Nr = () =>
    (Dc ||= (async () => {
      let [e, t] = await Promise.all([zo("db"), zo("user")]),
        s = e && t && (await t.id().catch(() => null));
      return s ? e.collection("data/users/" + s) : null;
    })());
ft("projects2").onclick = ft("projects").onclick = async () => {
  let e = ft("list"),
    t = ft("projp");
  (e.replaceChildren(),
    (t.textContent = "\u05D8\u05D5\u05E2\u05DF\u2026"),
    ft("dProj").showModal());
  let s = (r, i, h, f) => {
      let d = document.createElement("button"),
        M = document.createElement("b"),
        y = document.createElement("span");
      if (
        ((M.textContent = r),
        (y.textContent = i),
        d.append(M, y),
        (d.onclick = () => {
          (ft("dProj").close(), h());
        }),
        !f)
      )
        return e.append(d);
      let c = document.createElement("div"),
        g = document.createElement("button");
      ((c.className = "r"),
        (g.textContent = "\u05DE\u05D7\u05D9\u05E7\u05D4"),
        (g.onclick = () => {
          g.dataset.sure
            ? (f(), c.remove())
            : ((g.dataset.sure = 1),
              (g.textContent = "\u05DC\u05DE\u05D7\u05D5\u05E7?"));
        }),
        c.append(d, g),
        e.append(c));
    },
    n = (r, i) => {
      try {
        (_s(Re(JSON.parse(i.json)), { id: r, loaded: !0 }), Ie("walk"));
      } catch {
        ie(
          "\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7.",
        );
      }
    },
    o = [],
    a = await Nr();
  if (a)
    try {
      ((o = (await a.get()).docs
        .map((r) => [r.id, r.data()])
        .filter((r) => r[1]?.json)),
        (t.textContent = o.length
          ? "\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD \u05D1\u05D0\u05D5\u05E4\u05DF \u05E4\u05E8\u05D8\u05D9 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05E9\u05DC\u05DA. \u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05E8\u05E7\u05E2 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8\u05EA."
          : "\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF \u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD. \u05DB\u05DC \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05DE\u05E2\u05DC\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05EA \u05DB\u05D0\u05DF."));
    } catch {
      t.textContent =
        "\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D8\u05E2\u05D5\u05DF \u05DB\u05E8\u05D2\u05E2 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD.";
    }
  else {
    try {
      o = Object.entries(JSON.parse(Oe.get("plan3d-all") || "{}"));
    } catch {}
    let r = Oe.get("plan3d-last");
    if (r)
      try {
        let i = JSON.parse(r);
        o.some((h) => h[0] === i.id) || o.push([i.id, i]);
      } catch {}
    t.textContent = o.length
      ? "\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05E9\u05DC \u05D4\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4 \u05D1\u05DC\u05D1\u05D3."
      : "\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF \u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD. \u05DB\u05DC \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05DE\u05E2\u05DC\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05EA \u05DB\u05D0\u05DF, \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4 \u05D1\u05DC\u05D1\u05D3.";
  }
  o.sort((r, i) => i[1].at - r[1].at);
  for (let [r, i] of o)
    s(
      i.name,
      new Date(i.at).toLocaleDateString("he-IL"),
      () => n(r, i),
      async () => {
        if (a)
          return a
            .doc(r)
            .delete()
            .catch(() => {});
        try {
          let h = JSON.parse(Oe.get("plan3d-all") || "{}");
          (delete h[r], Oe.set("plan3d-all", JSON.stringify(h)));
          let f = Oe.get("plan3d-last");
          f && JSON.parse(f).id === r && localStorage.removeItem("plan3d-last");
        } catch {}
      },
    );
  s("\u05D3\u05D9\u05E8\u05D4 \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4", "", () => {
    (_s(jo(), { sample: !0 }), Ie("walk"));
  });
};
var Ta = null;
zo("downloads").then((e) => {
  if (
    (!e &&
      self === top &&
      (e = {
        save: async ({ filename: n, data: o }) => {
          let a = document.createElement("a");
          ((a.href = URL.createObjectURL(o)),
            (a.download = n),
            document.body.append(a),
            a.click(),
            a.remove(),
            setTimeout(() => URL.revokeObjectURL(a.href), 6e4));
        },
      }),
    !e)
  )
    return;
  ((ft("photo").hidden = ft("json").hidden = !1), (Ta = e));
  let t = async (n, o) => {
      try {
        await e.save({ filename: n, data: o });
      } catch (a) {
        a?.code &&
          ie(
            "\u05D4\u05E7\u05D5\u05D1\u05E5 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8.",
          );
      }
    },
    s = () =>
      (Tt.plan.name || "plan").replace(/[^\p{L}\p{N} _-]/gu, "").trim() ||
      "plan";
  ((ft("photo").onclick = () => {
    (Tt.view === "plan" && Ie("walk"),
      Tt.saving ||
        ((ft("saveP").textContent =
          "\u05D4\u05DB\u05D5\u05DC \u05E0\u05D5\u05E6\u05E8 \u05DB\u05D0\u05DF \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8. \u05DC\u05D0 \u05DC\u05E1\u05D2\u05D5\u05E8 \u05D0\u05EA \u05D4\u05E2\u05DE\u05D5\u05D3 \u05E2\u05D3 \u05D4\u05E1\u05D5\u05E3."),
        ft("dSave").showModal()));
  }),
    (ft("json").onclick = () =>
      t(
        s() + ".json",
        new Blob([JSON.stringify({ ...Tt.plan, off: void 0, scale: void 0 })], {
          type: "application/json",
        }),
      )));
});
Object.assign(pe, {
  $: ft,
  S: Tt,
  st: gt,
  ed: jt,
  note: ie,
  store: Oe,
  press: _n,
  build: fn,
  save: Un,
  view: Ie,
  making: Ro,
  safe: hn,
  touch: Us,
  shotSize: Aa,
});
{
  let e = Oe.get("plan3d-style");
  Ge[e] && (gt.style = e);
}
var js = location.hash.match(/^#([a-z0-9-]+)\.([\w-]{43})$/);
if (js)
  try {
    let e = await (await fetch(`${Lr}p/${js[1]}.bin`)).arrayBuffer(),
      t = await crypto.subtle.importKey(
        "raw",
        Uint8Array.from(
          atob(js[2].replace(/-/g, "+").replace(/_/g, "/")),
          (s) => s.charCodeAt(0),
        ),
        "AES-GCM",
        !1,
        ["decrypt"],
      );
    ((Tt.plan = Re(
      JSON.parse(
        new TextDecoder().decode(
          await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: e.slice(0, 12) },
            t,
            e.slice(12),
          ),
        ),
      ),
    )),
      Ge[Tt.plan.style] && (gt.style = Tt.plan.style));
  } catch (e) {
    (console.error(e),
      ie(
        "\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D0\u05D5 \u05DC\u05D0 \u05DE\u05DC\u05D0.",
        9e3,
      ));
  }
var Sa = location.hash.match(/^#v\.([\w-]{40,})$/);
if (Sa)
  try {
    let { plan: e, meta: t } = await kr(Sa[1]);
    ((Tt.plan = e),
      (Tt.sample = !0),
      (pe.client = !0),
      (pe.meta = t),
      Ge[e.style] && (gt.style = e.style),
      t.l && (gt.lamps = !0),
      t.u >= 6 && t.u <= 20 && (gt.hour = t.u),
      document.body.classList.add("client"),
      (ft("name").readOnly = !0),
      /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(t.g || "") &&
        ((ft("logo").src = t.g), (ft("logo").hidden = !1)),
      (document.title = e.name + (t.b ? " | " + String(t.b).slice(0, 50) : "")),
      t.m || (document.querySelector("[data-p=mat]").hidden = !0));
  } catch (e) {
    (console.error(e),
      ie(
        "\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05E1\u05D9\u05D5\u05E8 \u05DC\u05D0 \u05E9\u05DC\u05DD. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05E7\u05E9 \u05D0\u05D5\u05EA\u05D5 \u05E9\u05D5\u05D1.",
        0,
      ));
  }
var Ca = null;
if (!js && !Sa)
  try {
    let e = Object.entries(JSON.parse(Oe.get("plan3d-all") || "{}")).sort(
      (t, s) => s[1].at - t[1].at,
    )[0];
    if (e && Date.now() - e[1].at < 3e9) {
      let t = Re(JSON.parse(e[1].json));
      t.walls.length > 2 &&
        ((Tt.plan = t),
        (Tt.sample = !1),
        (Ca = e[0]),
        Ge[t.style] && (gt.style = t.style));
    }
  } catch {}
addEventListener("hashchange", () => location.reload());
Er(pe);
pe.meta?.l || Br(Tt.plan);
Ca ? (Tt.id = Ca) : Tt.plan.env && (Tt.id = js ? "link-" + js[1] : null);
pe.looks();
ft("name").value = Tt.plan.name;
jt.set(Tt.plan);
Ie("walk");
fn();
Ds(null);
ft("hour").value = gt.hour;
ft("hour").oninput({ target: ft("hour") });
!pe.client &&
  !js &&
  !Oe.get("plan3d-hi") &&
  (Oe.set("plan3d-hi", "1"), ft("dHi").showModal());
ft("hiGo").onclick = () => {
  (ft("dHi").close(), ft("dOpen").showModal());
};
if (pe.client && pe.meta.b) {
  let e = ft("client");
  ((e.hidden = !1),
    (e.querySelector("b").textContent = String(pe.meta.b).slice(0, 50)));
  let t = String(pe.meta.p || "")
      .replace(/[^\d+\- ()*]/g, "")
      .slice(0, 24),
    s = e.querySelector("a");
  t
    ? ((s.href = "tel:" + t.replace(/[^\d+*]/g, "")),
      (s.textContent = t),
      (ft("call").href = s.href),
      (ft("call").hidden = !1))
    : (s.hidden = !0);
}
/^(app\.test|localhost)$/.test(location.hostname) &&
  (window.__t = {
    S: Tt,
    st: gt,
    ed: jt,
    take: Ra,
    note: ie,
    film: xa,
    zip: va,
    X: pe,
  });
