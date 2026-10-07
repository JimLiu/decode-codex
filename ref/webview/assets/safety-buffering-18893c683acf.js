import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DCt as t,
  GJt as n,
  KJt as r,
  L7t as i,
  Nin as a,
  OCt as o,
  Oin as s,
  Qcn as c,
  UPt as l,
  Vj as u,
  YPt as d,
  ZA as f,
  _7t as p,
  cdn as m,
  eln as h,
  f7t as g,
  ldn as _,
  m7t as v,
  sfn as y,
  y7t as b,
} from "./app-shared-122c56612a72.js";
import {
  Ljt as x,
  Rjt as S,
  Ujt as C,
  Wjt as w,
} from "./app-initial-69cd8dbddec5.js";
import {
  Iy as T,
  Ly as E,
  Ty as D,
  wy as O,
} from "./app-primary-1a9a7a89414a.js";
function k(e) {
  let t = (0, M.c)(11),
    { children: n, conversationId: r } = e,
    i = p(u, r),
    a;
  if (
    (t[0] !== r || t[1] !== i
      ? ((a = { conversationId: r, hostId: i }),
        (t[0] = r),
        (t[1] = i),
        (t[2] = a))
      : (a = t[2]),
    p(E, a) == null)
  ) {
    let e;
    return (
      t[3] === n ? (e = t[4]) : ((e = n(null, !1)), (t[3] = n), (t[4] = e)),
      e
    );
  }
  let o;
  t[5] === n
    ? (o = t[6])
    : ((o = (e) => n(e, e != null)), (t[5] = n), (t[6] = o));
  let s;
  return (
    t[7] !== r || t[8] !== i || t[9] !== o
      ? ((s = (0, P.jsx)(A, { conversationId: r, hostId: i, children: o })),
        (t[7] = r),
        (t[8] = i),
        (t[9] = o),
        (t[10] = s))
      : (s = t[10]),
    s
  );
}
function A(e) {
  let t = (0, M.c)(23),
    { children: r, conversationId: i, hostId: o } = e,
    s = v(n),
    c;
  t[0] !== i || t[1] !== o
    ? ((c = { conversationId: i, hostId: o }),
      (t[0] = i),
      (t[1] = o),
      (t[2] = c))
    : (c = t[2]);
  let l = p(E, c);
  if (l == null) {
    let e;
    return (
      t[3] === r
        ? (e = t[4])
        : ((e = r == null ? null : r(null)), (t[3] = r), (t[4] = e)),
      e
    );
  }
  let u;
  t[5] !== i ||
  t[6] !== o ||
  t[7] !== l.canRetry ||
  t[8] !== l.turnId ||
  t[9] !== s
    ? ((u = async (e) => {
        l.canRetry &&
          l.turnId != null &&
          (await w(s, o, i, l.turnId, e).catch((e) => {
            (_.error(`Failed to retry safety-buffered turn`, {
              safe: {},
              sensitive: { error: e },
            }),
              s.get(d).danger(
                (0, P.jsx)(a, {
                  id: `safetyBuffering.retryFailed`,
                  defaultMessage: `Couldn’t retry with the faster model`,
                  description: `Error shown when a safety-buffered request cannot be retried with the suggested faster model`,
                }),
                {
                  errorAnalytics: { toastId: `safetyBuffering.retryFailed` },
                },
              ));
          }));
      }),
      (t[5] = i),
      (t[6] = o),
      (t[7] = l.canRetry),
      (t[8] = l.turnId),
      (t[9] = s),
      (t[10] = u))
    : (u = t[10]);
  let f;
  return (
    t[11] !== r ||
    t[12] !== i ||
    t[13] !== o ||
    t[14] !== l.canRetry ||
    t[15] !== l.fasterModel ||
    t[16] !== l.isVisible ||
    t[17] !== l.reasons ||
    t[18] !== l.turnId ||
    t[19] !== l.turnKey ||
    t[20] !== l.useCases ||
    t[21] !== u
      ? ((f = (0, P.jsx)(j, {
          canRetry: l.canRetry,
          conversationId: i,
          fasterModel: l.fasterModel,
          hostId: o,
          isVisible: l.isVisible,
          onRetry: u,
          reasons: l.reasons,
          turnKey: l.turnKey,
          turnId: l.turnId,
          useCases: l.useCases,
          children: r,
        })),
        (t[11] = r),
        (t[12] = i),
        (t[13] = o),
        (t[14] = l.canRetry),
        (t[15] = l.fasterModel),
        (t[16] = l.isVisible),
        (t[17] = l.reasons),
        (t[18] = l.turnId),
        (t[19] = l.turnKey),
        (t[20] = l.useCases),
        (t[21] = u),
        (t[22] = f))
      : (f = t[22]),
    f
  );
}
function j(e) {
  let t = (0, M.c)(38),
    {
      children: r,
      canRetry: i,
      conversationId: a,
      fasterModel: o,
      hostId: s,
      isVisible: c,
      onRetry: l,
      reasons: u,
      turnKey: d,
      turnId: f,
      useCases: m,
    } = e,
    h = v(n),
    g;
  t[0] !== a || t[1] !== d
    ? ((g = { conversationId: a, turnKey: d }),
      (t[0] = a),
      (t[1] = d),
      (t[2] = g))
    : (g = t[2]);
  let _ = g,
    y = p(F, _),
    x = b(I),
    C = S(a),
    w = c && !y && x === !1;
  if (C == null || (r != null && !w)) {
    let e;
    return (
      t[3] === r
        ? (e = t[4])
        : ((e = r == null ? null : r(null)), (t[3] = r), (t[4] = e)),
      e
    );
  }
  let T;
  if (
    t[5] !== i ||
    t[6] !== r ||
    t[7] !== a ||
    t[8] !== _ ||
    t[9] !== o ||
    t[10] !== s ||
    t[11] !== l ||
    t[12] !== u ||
    t[13] !== h ||
    t[14] !== C ||
    t[15] !== f ||
    t[16] !== d ||
    t[17] !== m ||
    t[18] !== w
  ) {
    let e;
    t[20] !== _ || t[21] !== h
      ? ((e = () => {
          h.set(F, _, !0);
        }),
        (t[20] = _),
        (t[21] = h),
        (t[22] = e))
      : (e = t[22]);
    let n;
    t[23] === h
      ? (n = t[24])
      : ((n = () => {
          h.set(I, !0);
        }),
        (t[23] = h),
        (t[24] = n));
    let c;
    t[25] !== i ||
    t[26] !== a ||
    t[27] !== o ||
    t[28] !== s ||
    t[29] !== l ||
    t[30] !== u ||
    t[31] !== e ||
    t[32] !== n ||
    t[33] !== f ||
    t[34] !== d ||
    t[35] !== m ||
    t[36] !== w
      ? ((c = (0, P.jsx)(
          O,
          {
            canRetry: i,
            fasterModel: o,
            hostId: s,
            isVisible: w,
            onDismissForTurn: e,
            onDismissPermanently: n,
            onRetry: l,
            reasons: u,
            threadId: a,
            turnId: f,
            useCases: m,
          },
          d,
        )),
        (t[25] = i),
        (t[26] = a),
        (t[27] = o),
        (t[28] = s),
        (t[29] = l),
        (t[30] = u),
        (t[31] = e),
        (t[32] = n),
        (t[33] = f),
        (t[34] = d),
        (t[35] = m),
        (t[36] = w),
        (t[37] = c))
      : (c = t[37]);
    let p = (0, N.createPortal)(c, C);
    ((T = r == null ? p : r(p)),
      (t[5] = i),
      (t[6] = r),
      (t[7] = a),
      (t[8] = _),
      (t[9] = o),
      (t[10] = s),
      (t[11] = l),
      (t[12] = u),
      (t[13] = h),
      (t[14] = C),
      (t[15] = f),
      (t[16] = d),
      (t[17] = m),
      (t[18] = w),
      (t[19] = T));
  } else T = t[19];
  return T;
}
var M, N, P, F, I;
function L() {
  return (L = e(() => {
    ((M = y()),
      g(),
      (N = c()),
      s(),
      f(),
      C(),
      x(),
      l(),
      T(),
      D(),
      r(),
      m(),
      t(),
      (P = h()),
      (F = i(n, (e) => !1)),
      (I = o(`safety-buffering-banner-dismissed-v1`, !1)));
  }))();
}
L();
export { k as UnifiedSafetyBufferingAnnouncement };
//# sourceMappingURL=safety-buffering-18893c683acf.js.map
