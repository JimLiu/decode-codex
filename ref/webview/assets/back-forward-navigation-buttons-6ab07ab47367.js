import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  LE as t,
  ME as n,
  PE as r,
  QT as i,
  RE as a,
  XT as o,
  eln as s,
  hlt as c,
  mlt as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
function d(e) {
  let r = (0, f.c)(23),
    {
      backLabel: i,
      canGoBack: a,
      canGoForward: s,
      color: c,
      forwardLabel: u,
      onBack: d,
      onForward: m,
      radius: h,
    } = e,
    g = c === void 0 ? `ghost` : c,
    _ = a ? g : `ghost`,
    v = !a,
    y;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, p.jsx)(t, { "aria-hidden": !1, asset: l })), (r[0] = y))
    : (y = r[0]);
  let b;
  r[1] !== i || r[2] !== d || r[3] !== h || r[4] !== _ || r[5] !== v
    ? ((b = (0, p.jsx)(n, {
        "aria-label": i,
        color: _,
        disabled: v,
        onClick: d,
        radius: h,
        size: `toolbar`,
        uniform: !0,
        children: y,
      })),
      (r[1] = i),
      (r[2] = d),
      (r[3] = h),
      (r[4] = _),
      (r[5] = v),
      (r[6] = b))
    : (b = r[6]);
  let x;
  r[7] !== i || r[8] !== b
    ? ((x = (0, p.jsx)(o, { tooltipContent: i, side: `bottom`, children: b })),
      (r[7] = i),
      (r[8] = b),
      (r[9] = x))
    : (x = r[9]);
  let S = s ? g : `ghost`,
    C = !s,
    w;
  r[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, p.jsx)(t, {
        className: `-scale-x-100 transform`,
        "aria-hidden": !1,
        asset: l,
      })),
      (r[10] = w))
    : (w = r[10]);
  let T;
  r[11] !== u || r[12] !== m || r[13] !== h || r[14] !== S || r[15] !== C
    ? ((T = (0, p.jsx)(n, {
        "aria-label": u,
        color: S,
        disabled: C,
        onClick: m,
        radius: h,
        size: `toolbar`,
        uniform: !0,
        children: w,
      })),
      (r[11] = u),
      (r[12] = m),
      (r[13] = h),
      (r[14] = S),
      (r[15] = C),
      (r[16] = T))
    : (T = r[16]);
  let E;
  r[17] !== u || r[18] !== T
    ? ((E = (0, p.jsx)(o, { tooltipContent: u, side: `bottom`, children: T })),
      (r[17] = u),
      (r[18] = T),
      (r[19] = E))
    : (E = r[19]);
  let D;
  return (
    r[20] !== E || r[21] !== x
      ? ((D = (0, p.jsxs)(p.Fragment, { children: [x, E] })),
        (r[20] = E),
        (r[21] = x),
        (r[22] = D))
      : (D = r[22]),
    D
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = u()), c(), r(), a(), i(), (p = s()));
  }))();
}
export { m as n, d as t };
//# sourceMappingURL=back-forward-navigation-buttons-6ab07ab47367.js.map
