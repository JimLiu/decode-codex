import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  KF as n,
  Q$ as r,
  QMt as i,
  V5t as a,
  WF as o,
  Y5t as s,
  Z$ as c,
  a_t as l,
  eln as u,
  f7t as d,
  n7t as f,
  q$ as p,
  rNt as m,
  sfn as h,
  t1 as g,
  u_t as _,
  y7t as v,
} from "./app-shared-122c56612a72.js";
import {
  D8t as y,
  Dnn as b,
  Tnn as x,
  Xqt as S,
  Zqt as C,
} from "./app-initial-69cd8dbddec5.js";
import { n as w, t as T } from "./workspace-access-7392ca3251cb.js";
function E() {
  let e = (0, D.c)(9),
    i = v(n),
    o = v(_),
    s = v(b),
    l = v(m),
    u = f(),
    d;
  e[0] === u.pathname
    ? (d = e[1])
    : ((d = u.pathname.startsWith(`${p}/`)), (e[0] = u.pathname), (e[1] = d));
  let h = d,
    g;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = y()), (e[2] = g))
    : (g = e[2]);
  let x = g,
    C = v(u.pathname === r ? w : null),
    T =
      i ||
      (u.pathname === r && x) ||
      (u.pathname === r && C !== `continue`) ||
      ((o || s) && h);
  if (!T && l) {
    let t;
    return (
      e[3] === h
        ? (t = e[4])
        : ((t = h
            ? (0, O.jsx)(S, { delay: !1, debugName: `FeatureNavigationRoute` })
            : null),
          (e[3] = h),
          (e[4] = t)),
      t
    );
  }
  if (h && u.pathname !== r && x) {
    let n;
    return (
      e[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, O.jsx)(t, { to: r, replace: !0 })), (e[5] = n))
        : (n = e[5]),
      n
    );
  }
  if (
    T &&
    u.pathname === c &&
    (u.state?.aeonDraft == null || u.state.prefillAeonStartTarget == null)
  ) {
    let n;
    return (
      e[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, O.jsx)(t, { to: r, replace: !0 })), (e[6] = n))
        : (n = e[6]),
      n
    );
  }
  let E;
  return (
    e[7] === T
      ? (E = e[8])
      : ((E = T ? (0, O.jsx)(a, {}) : (0, O.jsx)(t, { to: `/`, replace: !0 })),
        (e[7] = T),
        (e[8] = E)),
    E
  );
}
var D, O;
function k() {
  return (k = e(() => {
    ((D = h()), d(), s(), C(), x(), g(), l(), T(), o(), i(), (O = u()));
  }))();
}
k();
export { E as FeatureNavigationRoute };
//# sourceMappingURL=route-66d4e71421ea.js.map
