import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  H7 as n,
  Hcn as r,
  IE as i,
  ME as a,
  PE as o,
  Q3 as s,
  Ucn as c,
  d6 as l,
  eln as u,
  sfn as d,
  vtt as f,
} from "./app-shared-122c56612a72.js";
import { OLt as p, kLt as m } from "./app-initial-69cd8dbddec5.js";
var h, g;
function _() {
  return (_ = e(() => {
    ((h = `_Bubble_nur7j_2`), (g = { Bubble: h }));
  }))();
}
function v(e) {
  let i = (0, y.c)(22),
    {
      className: o,
      children: c,
      logoUrl: u,
      icon: d,
      busy: f,
      connected: m,
      disabled: h,
      onClick: _,
      "data-plugin-impression-id": v,
    } = e,
    x;
  i[0] === o
    ? (x = i[1])
    : ((x = r(
        `message-bubble gap-2 bg-(--orbit-connection-tint) text-[var(--orbit-message-link-color,var(--color-text-info))] data-[owl-native-source-underlay]:bg-transparent`,
        g.Bubble,
        o,
      )),
      (i[0] = o),
      (i[1] = x));
  let S;
  i[2] !== d || i[3] !== u
    ? ((S =
        d ??
        (0, b.jsx)(`span`, {
          className: `flex size-5 shrink-0 overflow-hidden rounded-full bg-brand-logo-background text-brand-logo-foreground`,
          children: (0, b.jsx)(p, {
            alt: ``,
            className: `size-5 object-contain`,
            logoUrl: u,
            fallback: (0, b.jsx)(n, {}),
          }),
        })),
      (i[2] = d),
      (i[3] = u),
      (i[4] = S))
    : (S = i[4]);
  let C;
  i[5] === c
    ? (C = i[6])
    : ((C = (0, b.jsx)(`span`, {
        className: `message-bubble-label truncate text-inherit`,
        children: c,
      })),
      (i[5] = c),
      (i[6] = C));
  let w;
  i[7] === f
    ? (w = i[8])
    : ((w = f && (0, b.jsx)(t, { as: `span`, className: `size-4` })),
      (i[7] = f),
      (i[8] = w));
  let T;
  i[9] !== f || i[10] !== m
    ? ((T = !f && (m ? (0, b.jsx)(s, {}) : (0, b.jsx)(l, {}))),
      (i[9] = f),
      (i[10] = m),
      (i[11] = T))
    : (T = i[11]);
  let E;
  return (
    i[12] !== f ||
    i[13] !== h ||
    i[14] !== v ||
    i[15] !== _ ||
    i[16] !== x ||
    i[17] !== S ||
    i[18] !== C ||
    i[19] !== w ||
    i[20] !== T
      ? ((E = (0, b.jsxs)(a, {
          className: x,
          "data-plugin-impression-id": v,
          allowShrink: !0,
          unstyled: !0,
          disabled: h,
          "aria-busy": f,
          onClick: _,
          children: [S, C, w, T],
        })),
        (i[12] = f),
        (i[13] = h),
        (i[14] = v),
        (i[15] = _),
        (i[16] = x),
        (i[17] = S),
        (i[18] = C),
        (i[19] = w),
        (i[20] = T),
        (i[21] = E))
      : (E = i[21]),
    E
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = d()), c(), m(), o(), f(), i(), _(), (b = u()));
  }))();
}
export { x as n, v as t };
//# sourceMappingURL=connection-bubble-50d8b1e5b037.js.map
