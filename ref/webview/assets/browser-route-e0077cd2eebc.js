import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  D$ as n,
  P$ as r,
  Y5t as i,
  cfn as a,
  eln as o,
  f7t as s,
  m7t as c,
  n7t as l,
  sfn as u,
  y7t as d,
} from "./app-shared-122c56612a72.js";
import {
  $F as f,
  Bin as p,
  Bp as m,
  D5t as h,
  GF as g,
  Gin as _,
  Jen as v,
  Lk as y,
  Q8 as b,
  Rk as x,
  Rp as S,
  UF as C,
  VF as w,
  WF as T,
  Win as E,
  Z8 as D,
  _Ln as O,
  a5 as k,
  aon as A,
  dLn as j,
  frt as M,
  hrt as N,
  i5 as P,
  ion as F,
  mon as I,
  mrt as L,
  n5 as R,
  nI as z,
  r5 as B,
  t5 as V,
  tI as H,
  urt as U,
} from "./app-initial-69cd8dbddec5.js";
import { a as W, n as G } from "./actions-61ae8b004001.js";
function K(e) {
  let r = (0, q.c)(16),
    i = c(n),
    a = l(),
    o = d(k),
    s;
  r[0] === a.pathname
    ? (s = r[1])
    : ((s = R(a.pathname)), (r[0] = a.pathname), (r[1] = s));
  let u = s,
    m;
  r[2] !== a || r[3] !== i || r[4] !== u
    ? ((m = () => {
        let e = i.get(C),
          t = i.get(W);
        if (
          u == null ||
          e.workspaceId !== D(a.pathname) ||
          e.clientThreadId !== i.value.clientThreadId ||
          S(a) != null ||
          i.get(T) === a.key ||
          (t?.clientThreadId === i.value.clientThreadId &&
            t.navigationKey === a.key)
        )
          return;
        let n = V(e.accountKey),
          r = E(i, n);
        if (r != null) {
          i.get(z) !== a.key && p(i, r, n);
          return;
        }
        i.get(L).has(n) ||
          i.get(F).has(n) ||
          (x(i),
          M(i, {
            browserTabId: n,
            initialUrl: u,
            initiator: a.state?.spaceBrowserOpen?.initiator ?? `sites_library`,
            source: a.state?.spaceBrowserOpen?.source ?? `manual`,
          }));
      }),
      (r[2] = a),
      (r[3] = i),
      (r[4] = u),
      (r[5] = m))
    : (m = r[5]);
  let h = (0, J.useEffectEvent)(m),
    _;
  r[6] !== h || r[7] !== i
    ? ((_ = () =>
        i.watch((e) => {
          let { get: t } = e,
            n = t(g),
            r = t(I);
          if (n || r) return;
          let i = t(f),
            a = t(C);
          t(v) != null &&
            t(k) &&
            t(j) &&
            (a.conversationId != null || i === `ready`) &&
            i !== `failed` &&
            i !== `skipped` &&
            h();
        })),
      (r[6] = h),
      (r[7] = i),
      (r[8] = _))
    : (_ = r[8]);
  let y;
  (r[9] !== a.key || r[10] !== i || r[11] !== u
    ? ((y = [a.key, i, u]),
      (r[9] = a.key),
      (r[10] = i),
      (r[11] = u),
      (r[12] = y))
    : (y = r[12]),
    (0, J.useLayoutEffect)(_, y));
  let b;
  return (
    r[13] !== u || r[14] !== o
      ? ((b =
          u != null && o ? null : (0, Y.jsx)(t, { to: `/space`, replace: !0 })),
        (r[13] = u),
        (r[14] = o),
        (r[15] = b))
      : (b = r[15]),
    b
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = u()),
      s(),
      (J = a()),
      i(),
      O(),
      U(),
      N(),
      h(),
      r(),
      _(),
      A(),
      y(),
      H(),
      m(),
      G(),
      P(),
      B(),
      b(),
      w(),
      (Y = o()));
  }))();
}
X();
export { K as SpacesWorkspaceBrowserRoute };
//# sourceMappingURL=browser-route-e0077cd2eebc.js.map
