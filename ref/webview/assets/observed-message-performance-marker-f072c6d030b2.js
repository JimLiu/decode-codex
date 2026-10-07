import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  cfn as r,
  eln as i,
  f7t as a,
  ikt as o,
  lkt as s,
  m7t as c,
  mkt as l,
  r_t as u,
  rkt as d,
  sfn as f,
  skt as p,
  t_t as m,
  y7t as h,
} from "./app-shared-122c56612a72.js";
import {
  $L as g,
  Evt as _,
  HP as v,
  QL as y,
  Tvt as b,
  UP as x,
} from "./app-initial-69cd8dbddec5.js";
function S(e) {
  let n = (0, T.c)(17),
    { roomId: r, messageId: i, bodyText: a } = e,
    l = c(t),
    u = h(m),
    f = h(p),
    g = h(o),
    _ = h(s),
    y = h(d),
    x = h(b),
    S =
      y.status === `loaded` && y.structure === `personal`
        ? _
        : x?.accountUserId;
  if (!u || !f || y.status !== `loaded` || g == null || _ == null || S == null)
    return null;
  let w;
  n[0] !== g || n[1] !== S || n[2] !== i || n[3] !== r || n[4] !== _
    ? ((w = JSON.stringify([g, _, S, r, i])),
      (n[0] = g),
      (n[1] = S),
      (n[2] = i),
      (n[3] = r),
      (n[4] = _),
      (n[5] = w))
    : (w = n[5]);
  let E;
  n[6] !== g || n[7] !== S || n[8] !== r || n[9] !== l || n[10] !== _
    ? ((E = v(
        l,
        { accountId: g, userId: _, accountUserId: S, roomId: r },
        `orbit`,
      )),
      (n[6] = g),
      (n[7] = S),
      (n[8] = r),
      (n[9] = l),
      (n[10] = _),
      (n[11] = E))
    : (E = n[11]);
  let O;
  return (
    n[12] !== a || n[13] !== i || n[14] !== w || n[15] !== E
      ? ((O = (0, D.jsx)(C, { performance: E, messageId: i, bodyText: a }, w)),
        (n[12] = a),
        (n[13] = i),
        (n[14] = w),
        (n[15] = E),
        (n[16] = O))
      : (O = n[16]),
    O
  );
}
function C(e) {
  let t = (0, T.c)(15),
    { performance: n, messageId: r, bodyText: i } = e,
    [a] = (0, E.useState)(w),
    o,
    s;
  (t[0] !== a || t[1] !== n
    ? ((o = () => () => n.release(a)),
      (s = [a, n]),
      (t[0] = a),
      (t[1] = n),
      (t[2] = o),
      (t[3] = s))
    : ((o = t[2]), (s = t[3])),
    (0, E.useLayoutEffect)(o, s));
  let c;
  t[4] !== i || t[5] !== r || t[6] !== a || t[7] !== n
    ? ((c = () => {
        (n.setActive(!0, a), n.observeRenderedMessage(r, i), n.committed(r));
      }),
      (t[4] = i),
      (t[5] = r),
      (t[6] = a),
      (t[7] = n),
      (t[8] = c))
    : (c = t[8]);
  let l;
  t[9] !== r || t[10] !== n
    ? ((l = () => n.paintOpportunity(r)), (t[9] = r), (t[10] = n), (t[11] = l))
    : (l = t[11]);
  let u;
  return (
    t[12] !== c || t[13] !== l
      ? ((u = (0, D.jsx)(y, {
          onCommit: c,
          onPaint: l,
          requireVisibleAtPaint: !0,
        })),
        (t[12] = c),
        (t[13] = l),
        (t[14] = u))
      : (u = t[14]),
    u
  );
}
function w() {
  return {};
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = f()), a(), (E = r()), l(), _(), g(), n(), u(), x(), (D = i()));
  }))();
}
export { O as n, S as t };
//# sourceMappingURL=observed-message-performance-marker-f072c6d030b2.js.map
