import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Cyt as n,
  Lun as r,
  _7t as i,
  ayt as a,
  b7t as o,
  eln as s,
  f7t as c,
  g7t as l,
  gbt as u,
  ryt as d,
  sfn as f,
  vbt as p,
  wyt as m,
  y7t as h,
} from "./app-shared-122c56612a72.js";
import {
  $In as g,
  B6 as _,
  CA as v,
  GIn as y,
  HIn as b,
  KIn as x,
  U6 as S,
  aS as C,
  cS as w,
  iS as T,
  jFn as E,
  kFn as D,
  sS as O,
  wA as k,
} from "./app-initial-69cd8dbddec5.js";
import { n as A, t as j } from "./review-chat-8285b78cf955.js";
import { n as M, t as N } from "./layout-be286b93b489.js";
function P(e) {
  let t = (0, I.c)(3),
    n = h(C),
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = n == null ? null : (0, R.jsx)(F, { ...e, request: n })),
        (t[0] = e),
        (t[1] = n),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function F(e) {
  let t = (0, I.c)(27),
    r,
    s;
  t[0] === e
    ? ((r = t[1]), (s = t[2]))
    : (({ request: s, ...r } = e), (t[0] = e), (t[1] = r), (t[2] = s));
  let c = h(S),
    d = i(a, s),
    f = u(d),
    p = l(T, { request: s, draftLocationId: f }),
    m = h(p.session$),
    g = i(O, s),
    _ = i(E, m),
    C;
  if (_ != null) C = x(f, _);
  else if (m.conversationId != null) {
    let e;
    (t[3] !== m.clientThreadId || t[4] !== m.conversationId
      ? ((e = y(m.conversationId, `main`, m.conversationId, m.clientThreadId)),
        (t[3] = m.clientThreadId),
        (t[4] = m.conversationId),
        (t[5] = e))
      : (e = t[5]),
      (C = e));
  } else C = x(f, m.clientThreadId);
  let w;
  t[6] === C
    ? (w = t[7])
    : ((w = {
        ...C,
        supportsRealtimeVoice: !1,
        turnTrigger: `pull_request_review_chat`,
      }),
      (t[6] = C),
      (t[7] = w));
  let D;
  t[8] === p
    ? (D = t[9])
    : ((D = (0, R.jsx)(v, { workspace: p })), (t[8] = p), (t[9] = D));
  let k;
  t[10] === s ? (k = t[11]) : ((k = n(s)), (t[10] = s), (t[11] = k));
  let A;
  t[12] !== f || t[13] !== c || t[14] !== s
    ? ((A =
        c != null &&
        (0, L.default)(c.request, s) &&
        c.draftThreadLocationId === f &&
        c.linkedTask !== void 0 &&
        (0, R.jsx)(j, { open: c, inWorkspace: !0 }, f)),
      (t[12] = f),
      (t[13] = c),
      (t[14] = s),
      (t[15] = A))
    : (A = t[15]);
  let M;
  t[16] !== g ||
  t[17] !== r ||
  t[18] !== m ||
  t[19] !== k ||
  t[20] !== A ||
  t[21] !== p
    ? ((M = (0, R.jsx)(N, {
        ...r,
        workspace: p,
        session: m,
        homeTabTitle: g,
        homeTabTooltip: k,
        children: A,
      })),
      (t[16] = g),
      (t[17] = r),
      (t[18] = m),
      (t[19] = k),
      (t[20] = A),
      (t[21] = p),
      (t[22] = M))
    : (M = t[22]);
  let P;
  return (
    t[23] !== w || t[24] !== D || t[25] !== M
      ? ((P = (0, R.jsxs)(o, { scope: b, value: w, children: [D, M] })),
        (t[23] = w),
        (t[24] = D),
        (t[25] = M),
        (t[26] = P))
      : (P = t[26]),
    P
  );
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = f()),
      (L = t(r(), 1)),
      c(),
      p(),
      _(),
      A(),
      D(),
      M(),
      m(),
      d(),
      g(),
      k(),
      w(),
      (R = s()));
  }))();
}
z();
export { P as CodeReviewWorkspace };
//# sourceMappingURL=view-5bf1212fa320.js.map
