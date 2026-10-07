import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ftn as t,
  Mtn as n,
  Ntn as r,
  Ptn as i,
  ann as a,
  cnn as o,
} from "./app-shared-122c56612a72.js";
import { $b as s, Xb as c, ex as l } from "./app-primary-1a9a7a89414a.js";
function u(e, t, n) {
  return Math.min(n, Math.max(t, e));
}
function d(e, t, n) {
  let r = Math.max(e.k, 2 ** -52);
  return { x: (t - e.x) / r, y: (n - e.y) / r };
}
function f(e, t, n) {
  return { x: t * e.k + e.x, y: n * e.k + e.y };
}
function p(e, t, n, r, i, a) {
  let o = d(e, t, n),
    s = u(r, i, a);
  return { k: s, x: t - o.x * s, y: n - o.y * s };
}
function m(e, t, n) {
  let r = Math.max(0, n.width),
    i = Math.max(0, n.height),
    a = Math.max(0, t.width),
    o = Math.max(0, t.height),
    s = Math.min(0, a - r * e.k),
    c = Math.min(0, o - i * e.k);
  return {
    ...e,
    x: Math.min(0, Math.max(s, e.x)),
    y: Math.min(0, Math.max(c, e.y)),
  };
}
function h(e) {
  return { left: -e.x, top: -e.y };
}
function g(e) {
  let t = Math.max(e.k, 2 ** -52);
  return { left: -e.x / t, top: -e.y / t };
}
function _(e) {
  let t = e.values(),
    n = t.next().value,
    r = t.next().value;
  if (!n || !r) return null;
  let i = r.x - n.x,
    a = r.y - n.y;
  return {
    centerX: (n.x + r.x) / 2,
    centerY: (n.y + r.y) / 2,
    distance: Math.max(v, Math.hypot(i, a)),
  };
}
var v;
function y() {
  return (y = e(() => {
    v = 1;
  }))();
}
function b(e, t) {
  return ((Math.round(e) % t) + t) % t;
}
function x(e, t, n) {
  let { body: r, canvas: i } = j.icons[e],
    a = i.width / 2,
    o = i.height / 2,
    s = Math.ceil((Math.hypot(i.width, i.height) + 2) / 2) * 2,
    c = s / 2,
    l = `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><g transform="translate(${c - a} ${c - o}) rotate(${t} ${a} ${o})"><g color="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round">${r}</g><g color="#0d0d0d">${r}</g></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(l)}") ${c} ${c}, ${n}`;
}
function S(e) {
  let t = Math.max(e, 1e-4),
    n = T / t;
  return {
    visibleSize: n,
    halfVisibleSize: n / 2,
    hitRadius: Math.max(4, E / t),
    cornerHitRadius: D / t,
    edgeHitRadius: O / t,
    rotationRadius: k / t,
    rotationHandleDistance: Math.max(14, A / t),
  };
}
function C(e, t = 0) {
  if (!e) return null;
  let n = b(
      (e === `e` || e === `w`
        ? 0
        : e === `n` || e === `s`
          ? 90
          : e === `nw` || e === `se`
            ? 45
            : 135) + t,
      180,
    ),
    r = M.get(n);
  if (r) return r;
  let i = [`ew-resize`, `nwse-resize`, `ns-resize`, `nesw-resize`][
      Math.round(n / 45) % 4
    ],
    a = x(`resize`, n + 45, i);
  return (M.set(n, a), a);
}
function w(e = `n`, t = 0) {
  let n = { nw: 0, ne: 90, se: 180, sw: 270, n: 45 }[e],
    r = b(n + t, 360),
    i = N.get(r);
  if (i) return i;
  let a = x(`rotate`, r, `grab`);
  return (N.set(r, a), a);
}
var T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      t(),
      r(),
      (T = 6),
      (E = 12),
      (D = 8),
      (O = 8),
      (k = 16),
      (A = 28),
      (j = a({
        id: `popcorn-drawing-cursors`,
        icons: { resize: n, rotate: i },
      })),
      (M = new Map()),
      (N = new Map()));
  }))();
}
function F(e) {
  let t = (Number.isFinite(e ?? NaN) ? Number(e) : 0) % 360;
  return (t >= 180 && (t -= 360), t < -180 && (t += 360), t);
}
function I(e, t = 45) {
  return F(Math.round(e / t) * t);
}
function L(e, t, n) {
  let r = t.x - e.x,
    i = t.y - e.y;
  if (n === `square`) {
    let t = Math.max(Math.abs(r), Math.abs(i));
    return { x: e.x + (r < 0 ? -t : t), y: e.y + (i < 0 ? -t : t) };
  }
  let a = (I((Math.atan2(i, r) * 180) / Math.PI) * Math.PI) / 180,
    o = Math.hypot(r, i),
    s = Math.cos(a) * o,
    c = Math.sin(a) * o;
  return {
    x: e.x + (Math.abs(s) < 1e-8 ? 0 : s),
    y: e.y + (Math.abs(c) < 1e-8 ? 0 : c),
  };
}
function R(e) {
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function z(e) {
  let t = R(e),
    n = e.width / 2,
    r = e.height / 2,
    i = (F(e.rotation) * Math.PI) / 180,
    a = Math.cos(i),
    o = Math.sin(i),
    s = (e, n) => ({ x: t.x + e * a - n * o, y: t.y + e * o + n * a });
  return { nw: s(-n, -r), ne: s(n, -r), sw: s(-n, r), se: s(n, r) };
}
function B(e) {
  let t = 1 / 0,
    n = 1 / 0,
    r = -1 / 0,
    i = -1 / 0;
  for (let a of e)
    if (
      !(
        ![a.left, a.top, a.width, a.height].every(Number.isFinite) ||
        a.width < 0 ||
        a.height < 0
      )
    )
      for (let e of Object.values(z(a)))
        ((t = Math.min(t, e.x)),
          (n = Math.min(n, e.y)),
          (r = Math.max(r, e.x)),
          (i = Math.max(i, e.y)));
  return Number.isFinite(t)
    ? { left: t, top: n, width: r - t, height: i - n }
    : null;
}
function V(e, t) {
  let n = R(e),
    r = (F(e.rotation) * Math.PI) / 180,
    i = Math.cos(r),
    a = Math.sin(r),
    { rotationHandleDistance: o } = S(t),
    s = -e.height / 2 - o;
  return { x: n.x + 0 * i - s * a, y: n.y + 0 * a + s * i };
}
function H(e, t) {
  let n = R(e),
    r = (-F(e.rotation) * Math.PI) / 180,
    i = Math.cos(r),
    a = Math.sin(r),
    o = t.x - n.x,
    s = t.y - n.y;
  return { x: o * i - s * a, y: o * a + s * i };
}
function U(e, t) {
  let n = H(e, t);
  return Math.abs(n.x) <= e.width / 2 && Math.abs(n.y) <= e.height / 2;
}
function W(e, t) {
  return Object.values(z(t)).every(
    (t) =>
      t.x >= e.left &&
      t.x <= e.left + e.width &&
      t.y >= e.top &&
      t.y <= e.top + e.height,
  );
}
function G(e, t, n) {
  let { cornerHitRadius: r } = S(n),
    i = H(e, t);
  for (let [t, n, a] of [
    [`nw`, -e.width / 2, -e.height / 2],
    [`ne`, e.width / 2, -e.height / 2],
    [`sw`, -e.width / 2, e.height / 2],
    [`se`, e.width / 2, e.height / 2],
  ])
    if (Math.hypot(i.x - n, i.y - a) <= r) return t;
  return null;
}
function K(e, t, n) {
  let r = G(e, t, n);
  if (r) return r;
  let i = H(e, t),
    { edgeHitRadius: a } = S(n),
    o = (e, t) => e >= -a && e <= Math.min(a, t / 4);
  if (Math.abs(i.x) <= e.width / 2) {
    if (o(i.y + e.height / 2, e.height)) return `n`;
    if (o(e.height / 2 - i.y, e.height)) return `s`;
  }
  if (Math.abs(i.y) <= e.height / 2) {
    if (o(i.x + e.width / 2, e.width)) return `w`;
    if (o(e.width / 2 - i.x, e.width)) return `e`;
  }
  return null;
}
function q(e, t) {
  let n = H(e, t);
  return n.x < 0 ? (n.y < 0 ? `nw` : `sw`) : n.y < 0 ? `ne` : `se`;
}
function J(e, t, n) {
  if (K(e, t, n) || U(e, t)) return !1;
  let r = H(e, t),
    { rotationRadius: i } = S(n);
  return (
    Math.hypot(Math.abs(r.x) - e.width / 2, Math.abs(r.y) - e.height / 2) <= i
  );
}
function Y() {
  return (Y = e(() => {
    P();
  }))();
}
function X(e, t, n) {
  let r = n.strokeStyle ?? `#2563eb`,
    i = F(t.rotation),
    a = n.snapToPixels ? e.getTransform() : null,
    o = i % 90 == 0 && a && a.b === 0 && a.c === 0 && a.a === a.d && a.a > 0,
    l = Math.max(n.zoom, 1e-4) / (o ? a.a : 1),
    u = o
      ? {
          left: t.left * a.a + a.e,
          top: t.top * a.d + a.f,
          width: t.width * a.a,
          height: t.height * a.d,
          rotation: i,
        }
      : { ...t, rotation: i },
    d = z(u),
    f = o ? Math.max(1, Math.round(s / l + 1e-6)) : s / l,
    p = (e) => {
      if (!o) return e;
      let t = f / 2;
      return { x: Math.round(e.x - t) + t, y: Math.round(e.y - t) + t };
    },
    m = [d.nw, d.ne, d.se, d.sw].map(p);
  (e.save(),
    o && e.resetTransform(),
    (e.strokeStyle = r),
    (e.lineWidth = f),
    e.setLineDash([]),
    e.beginPath(),
    e.moveTo(m[0].x, m[0].y));
  for (let t = 1; t < m.length; t += 1) e.lineTo(m[t].x, m[t].y);
  if ((e.closePath(), e.stroke(), n.showRotationHandle !== !1)) {
    let i = V(t, n.zoom);
    Z(e, u, {
      zoom: l,
      strokeStyle: r,
      snapPoint: p,
      handle: p(o ? { x: i.x * a.a + a.e, y: i.y * a.d + a.f } : i),
    });
  }
  if (n.showResizeHandles !== !1) {
    let { halfVisibleSize: t, visibleSize: n } = S(l);
    e.fillStyle = c;
    for (let r of m) {
      let a = p({ x: r.x - t, y: r.y - t }),
        s = p({ x: r.x + t, y: r.y + t }),
        c = o ? s.x - a.x : n,
        u = o ? s.y - a.y : n;
      (e.save(),
        e.translate((a.x + s.x) / 2, (a.y + s.y) / 2),
        e.rotate((i * Math.PI) / 180),
        e.beginPath(),
        e.roundRect(-c / 2, -u / 2, c, u, 2 / l),
        e.fill(),
        e.stroke(),
        e.restore());
    }
  }
  e.restore();
}
function Z(e, t, n) {
  let r = R(t),
    i = (F(t.rotation) * Math.PI) / 180,
    a = Math.cos(i),
    o = Math.sin(i),
    s = 4 / n.zoom,
    l = n.snapPoint(Q({ center: r, cos: a, sin: o, dx: 0, dy: -t.height / 2 })),
    { handle: u } = n;
  (e.beginPath(),
    e.moveTo(l.x, l.y),
    e.lineTo(u.x, u.y),
    e.stroke(),
    (e.fillStyle = c),
    e.beginPath(),
    e.arc(u.x, u.y, s, 0, Math.PI * 2),
    e.fill(),
    (e.strokeStyle = n.strokeStyle),
    e.stroke());
}
function Q(e) {
  return {
    x: e.center.x + e.dx * e.cos - e.dy * e.sin,
    y: e.center.y + e.dx * e.sin + e.dy * e.cos,
  };
}
function ee(e, t, n) {
  let r = Math.max(n.zoom, 1e-4);
  (e.save(),
    (e.strokeStyle = n.strokeStyle),
    (e.fillStyle = c),
    (e.lineWidth = 1 / r),
    e.setLineDash([]),
    e.beginPath(),
    e.arc(t.x, t.y, 4 / r, 0, Math.PI * 2),
    e.fill(),
    e.stroke(),
    e.restore());
}
function $() {
  return ($ = e(() => {
    (P(), Y(), l());
  }))();
}
export {
  _ as C,
  p as D,
  f as E,
  u as S,
  d as T,
  w as _,
  W as a,
  h as b,
  q as c,
  U as d,
  G as f,
  C as g,
  S as h,
  L as i,
  Y as l,
  J as m,
  X as n,
  z as o,
  K as p,
  $ as r,
  B as s,
  ee as t,
  F as u,
  P as v,
  y as w,
  m as x,
  g as y,
};
//# sourceMappingURL=draw-drawing-selection-6b6e3e463823.js.map
