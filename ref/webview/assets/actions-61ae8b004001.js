import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  Ayt as n,
  D$ as r,
  G7t as i,
  GJt as a,
  Gyt as o,
  KJt as s,
  NPt as c,
  P$ as l,
  R7t as u,
  Uyt as d,
  W7t as f,
  f7t as p,
  m9t as m,
  v8t as h,
  vYt as g,
  x8t as _,
} from "./app-shared-122c56612a72.js";
import {
  $In as v,
  BF as y,
  DI as b,
  GF as x,
  HIn as S,
  KF as C,
  LQt as w,
  MFn as T,
  NFn as E,
  QF as D,
  UF as O,
  VF as k,
  WF as A,
  XF as j,
  YF as M,
  hI as N,
  i5 as P,
  o5 as F,
  tI as I,
  yI as L,
  zQt as R,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as z,
  i as B,
  n as V,
  o as H,
  r as U,
  t as W,
} from "./outgoing-chat-checkpoint-a83a053e5266.js";
async function G(e, n) {
  let r = y(e);
  if (
    r == null ||
    r.clientThreadId !== e.value.clientThreadId ||
    e.get(Y) ||
    n(e)
  )
    return null;
  if (r.conversationId == null) {
    if (e.get(D)) return null;
    let t = i(e, S, r.clientThreadId);
    return t != null && !w(t) ? r : null;
  }
  K(e);
  let a = e.get(J);
  if (a == null) return null;
  await e.when(
    (e) => n(e) || e.get(J) !== a || y(e)?.clientThreadId !== r.clientThreadId,
  );
  let o = y(e);
  return !n(e) &&
    o?.clientThreadId === a.clientThreadId &&
    o.accountKey === r.accountKey &&
    o.conversationId == null &&
    (e.get(t)?.key ?? null) === a.navigationKey
    ? o
    : null;
}
function K(e) {
  if (e.get(Y)) return;
  let n = e.get(O);
  if (n.clientThreadId !== e.value.clientThreadId) return;
  if (n.conversationId == null) {
    (z(e), e.get(L) || b(e, { prefersReducedMotion: !0 }));
    return;
  }
  let r = {
    clientThreadId: h(),
    sourceSession: n,
    navigationKey: e.get(t)?.key ?? null,
  };
  e.set(J, r);
}
function q(e, a) {
  let o = e.get(O);
  if (
    e.get(J) !== a ||
    e.value.clientThreadId !== a.clientThreadId ||
    o.accountKey !== a.sourceSession.accountKey ||
    o.clientThreadId !== a.sourceSession.clientThreadId ||
    o.conversationId == null ||
    !e.get(F) ||
    y(e)?.accountKey !== o.accountKey ||
    (e.get(t)?.key ?? null) !== a.navigationKey
  )
    return !1;
  let s = i(e, n, o.clientThreadId),
    c = s == null ? null : i(s, r, `/space`);
  if (c == null) return !1;
  let l = o.conversationId,
    u = !1;
  return (
    m(e, () => {
      B(c, e, (e) => {
        V(c, l, e);
      }) && (e.set(A, a.navigationKey), M(e, C), e.set(J, null), (u = !0));
    }),
    u
  );
}
var J, Y;
function X() {
  return (X = e(() => {
    (p(),
      g(),
      R(),
      c(),
      s(),
      v(),
      l(),
      d(),
      N(),
      H(),
      I(),
      j(),
      U(),
      W(),
      T(),
      P(),
      k(),
      (J = f(a, null)),
      (Y = u(r, ({ get: e, scope: t }) => {
        if (e(x)) return !0;
        let { clientThreadId: n } = t.value;
        if (
          e(J)?.clientThreadId === n ||
          e(J)?.sourceSession.clientThreadId === n
        )
          return !0;
        if (e(O).conversationId != null || !_(n)) return !1;
        let r = e(o, n),
          i = e(E, n);
        return (
          i === void 0 ||
          (r != null && r.status !== `failed`) ||
          (i != null && i.phase !== `failed`)
        );
      })));
  }))();
}
export { J as a, Y as i, X as n, K as o, G as r, q as t };
//# sourceMappingURL=actions-61ae8b004001.js.map
