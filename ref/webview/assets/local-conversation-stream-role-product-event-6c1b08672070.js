import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  D$ as n,
  GJt as r,
  KJt as i,
  MKt as a,
  P$ as o,
  Qj as s,
  ZA as c,
  ZRt as l,
  _7t as u,
  cfn as d,
  f7t as f,
  hj as p,
  m7t as m,
  ndn as h,
  sfn as g,
  tdn as _,
  uKt as v,
  xj as y,
  y7t as b,
  yj as x,
} from "./app-shared-122c56612a72.js";
import {
  $U as S,
  CE as C,
  QU as w,
  SE as T,
  bE as E,
  vE as D,
  xE as O,
  yE as k,
} from "./app-initial-69cd8dbddec5.js";
function A(e) {
  let t = (0, j.c)(15),
    { conversationId: n } = e,
    i = m(r),
    a = u(w, n),
    o = u(p, n),
    s = u(T, n),
    c = b(O)?.[n],
    l;
  t[0] !== c ||
  t[1] !== n ||
  t[2] !== a.isEligible ||
  t[3] !== a.reason ||
  t[4] !== o ||
  t[5] !== i
    ? ((l = () => {
        let e = i.get(y, n),
          t = i.get(x, n),
          r = k(e, t),
          s = E(e, t, c);
        (r != null && i.set(O, (e) => D(e ?? {}, n, r)),
          h.dispatchMessage(`heartbeat-automation-thread-state-changed`, {
            threadId: n,
            isEligible: a.isEligible,
            collaborationMode: o,
            permissions: s,
            reason: a.reason,
          }));
      }),
      (t[0] = c),
      (t[1] = n),
      (t[2] = a.isEligible),
      (t[3] = a.reason),
      (t[4] = o),
      (t[5] = i),
      (t[6] = l))
    : (l = t[6]);
  let d;
  return (
    t[7] !== c ||
    t[8] !== n ||
    t[9] !== a.isEligible ||
    t[10] !== a.reason ||
    t[11] !== s ||
    t[12] !== o ||
    t[13] !== i
      ? ((d = [c, n, a.isEligible, a.reason, s, o, i]),
        (t[7] = c),
        (t[8] = n),
        (t[9] = a.isEligible),
        (t[10] = a.reason),
        (t[11] = s),
        (t[12] = o),
        (t[13] = i),
        (t[14] = d))
      : (d = t[14]),
    (0, M.useEffect)(l, d),
    null
  );
}
var j, M;
function N() {
  return (N = e(() => {
    ((j = g()), f(), (M = d()), c(), _(), i(), S(), C());
  }))();
}
function P(e) {
  let r = (0, F.c)(4),
    { conversationId: i } = e,
    a = m(n),
    o,
    c;
  return (
    r[0] !== i || r[1] !== a
      ? ((o = () => {
          let e = !1;
          return a.watch((n) => {
            let { get: r } = n,
              o = r(s, i);
            o == null || e || ((e = !0), t(a, v, { streamRole: o.role }));
          });
        }),
        (c = [i, a]),
        (r[0] = i),
        (r[1] = a),
        (r[2] = o),
        (r[3] = c))
      : ((o = r[2]), (c = r[3])),
    (0, I.useEffect)(o, c),
    null
  );
}
var F, I;
function L() {
  return (L = e(() => {
    ((F = g()), a(), f(), (I = d()), c(), l(), o());
  }))();
}
export { N as i, L as n, A as r, P as t };
//# sourceMappingURL=local-conversation-stream-role-product-event-6c1b08672070.js.map
