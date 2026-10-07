import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  bE as t,
  eln as n,
  sfn as r,
  xE as ee,
} from "./app-shared-122c56612a72.js";
import { ALt as te, jLt as i } from "./app-initial-69cd8dbddec5.js";
import {
  A as a,
  B as o,
  C as s,
  D as c,
  E as l,
  F as u,
  G as d,
  H as f,
  I as ne,
  J as re,
  K as ie,
  L as ae,
  M as oe,
  N as se,
  O as ce,
  P as p,
  R as m,
  S as h,
  T as g,
  U as _,
  V as v,
  W as y,
  _ as b,
  a as x,
  b as S,
  c as C,
  d as w,
  f as T,
  g as E,
  h as D,
  i as O,
  j as k,
  k as A,
  l as j,
  m as M,
  n as le,
  o as N,
  p as P,
  q as F,
  r as I,
  s as L,
  t as R,
  u as z,
  v as B,
  w as V,
  x as H,
  y as U,
  z as W,
} from "./text-bubble-figure-light-c974e4c8b638.js";
function G(e) {
  let t = e.icon_small?.trim();
  if (!t) return null;
  if (t.startsWith(`data:`)) return t;
  let n = `image/png`;
  return (
    t.startsWith(`PHN2Zy`) || t.startsWith(`PD94bWw`)
      ? (n = `image/svg+xml`)
      : t.startsWith(`/9j/`)
        ? (n = `image/jpeg`)
        : t.startsWith(`R0lGOD`)
          ? (n = `image/gif`)
          : t.startsWith(`UklGR`) && (n = `image/webp`),
    `data:${n};base64,${t}`
  );
}
function ue(e) {
  return e.toSorted(
    (e, t) =>
      Date.parse(t.updated_at) - Date.parse(e.updated_at) ||
      e.name.localeCompare(t.name) ||
      e.id.localeCompare(t.id),
  );
}
function de(e, t) {
  let n = (e) =>
    e
      .toLowerCase()
      .replaceAll(/[-_\s]+/g, ` `)
      .trim();
  return n(
    `${e.name} ${e.display_name ?? ``} ${e.description} ${e.short_description ?? ``}`,
  ).includes(n(t));
}
function K() {
  return (K = e(() => {}))();
}
function q(e, t) {
  let n = Y[e.iconography ?? `default`] ?? Y.default;
  return t ? n.dark : n.light;
}
function J(e, t) {
  return new URL(G(e) ?? q(e, t), window.location.href).href;
}
var Y;
function X() {
  return (X = e(() => {
    (re(),
      ie(),
      y(),
      f(),
      o(),
      m(),
      ne(),
      p(),
      oe(),
      a(),
      c(),
      g(),
      s(),
      H(),
      U(),
      b(),
      D(),
      P(),
      w(),
      j(),
      L(),
      x(),
      I(),
      R(),
      (Y = {
        default: { light: v, dark: _ },
        bolt: { light: l, dark: ce },
        chart: { light: d, dark: F },
        chat: { light: le, dark: O },
        code: { light: ae, dark: W },
        cursor: { light: z, dark: T },
        heart: { light: se, dark: u },
        hierarchy: { light: A, dark: k },
        pdf: { light: B, dark: S },
        pen: { light: M, dark: E },
        radar: { light: N, dark: C },
        search: { light: h, dark: V },
      }));
  }))();
}
function fe(e) {
  let t = (0, Z.c)(12),
    { skill: n, variant: r } = e,
    i = r === void 0 ? `default` : r,
    a = ee(),
    o;
  t[0] === n ? (o = t[1]) : ((o = G(n)), (t[0] = n), (t[1] = o));
  let s = o,
    c = i === `menu` ? `icon-leading shrink-0` : `size-6`,
    l;
  t[2] !== a || t[3] !== n
    ? ((l = q(n, a)), (t[2] = a), (t[3] = n), (t[4] = l))
    : (l = t[4]);
  let u;
  t[5] !== c || t[6] !== l
    ? ((u = (0, Q.jsx)(`img`, { className: c, alt: ``, src: l })),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u))
    : (u = t[7]);
  let d = u,
    f;
  return (
    t[8] !== s || t[9] !== d || t[10] !== i
      ? ((f =
          s == null
            ? d
            : (0, Q.jsx)(
                te,
                {
                  className:
                    i === `menu` ? `icon-leading shrink-0` : `size-full`,
                  alt: ``,
                  src: s,
                  fallback: d,
                },
                s,
              )),
        (t[8] = s),
        (t[9] = d),
        (t[10] = i),
        (t[11] = f))
      : (f = t[11]),
    f
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = r()), i(), t(), X(), (Q = n()));
  }))();
}
export { K as a, X as i, $ as n, de as o, J as r, ue as s, fe as t };
//# sourceMappingURL=skill-icon-7e9e3531369e.js.map
