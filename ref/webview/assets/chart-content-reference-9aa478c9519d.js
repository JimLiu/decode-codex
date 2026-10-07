import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  HMt as n,
  Ndn as r,
  PG as i,
  Rdn as a,
  WMt as o,
  _7t as s,
  cfn as c,
  eln as l,
  f7t as u,
  sfn as d,
  udn as f,
} from "./app-shared-122c56612a72.js";
import {
  Akn as p,
  Is as m,
  Jf as h,
  Ls as g,
  Wxn as _,
  Yf as v,
  fo as y,
  g9 as b,
  h9 as x,
  ipn as S,
  mo as C,
  po as w,
  rAn as T,
} from "./app-initial-69cd8dbddec5.js";
import { a as E, t as D } from "./fallback-2805016279aa.js";
import { n as O, t as k } from "./widget-922682397ecc.js";
function A(e) {
  let n = (0, j.c)(23),
    { contentReferenceIndex: r, reference: i, isStreaming: a } = e,
    c = C(),
    { accountId: l } = t(),
    u;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = x()), (n[0] = u))
    : (u = n[0]);
  let d = o(u),
    f = s(p, c?.conversationId ?? null),
    g = s(T, c?.conversationId ?? null),
    _ = (0, M.useContext)(m),
    v;
  n[1] === i.data
    ? (v = n[2])
    : ((v = P.safeParse(i.data)), (n[1] = i.data), (n[2] = v));
  let b = v;
  if (
    !d ||
    !l ||
    !f ||
    !c ||
    g ||
    c.shouldBlockExternalEgress ||
    _ === `restricted` ||
    !b.success
  ) {
    let e;
    return (
      n[3] === i
        ? (e = n[4])
        : ((e = (0, N.jsx)(D, { reference: i })), (n[3] = i), (n[4] = e)),
      e
    );
  }
  let S;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, N.jsx)(h, { className: `w-full`, style: { height: 416 } })),
      (n[5] = S))
    : (S = n[5]);
  let w = S;
  if (a) return w;
  let E;
  n[6] !== r || n[7] !== c
    ? ((E = y(c, r)), (n[6] = r), (n[7] = c), (n[8] = E))
    : (E = n[8]);
  let O = E,
    A = `${l}:${f}`,
    F = O?.messageId,
    I = O?.messageId,
    L;
  n[9] !== i.start_idx || n[10] !== f || n[11] !== I
    ? ((L = {
        conversationId: f,
        messageId: I,
        contentReferenceStartIndex: i.start_idx,
      }),
      (n[9] = i.start_idx),
      (n[10] = f),
      (n[11] = I),
      (n[12] = L))
    : (L = n[12]);
  let R;
  n[13] !== b.data || n[14] !== L
    ? ((R = {
        view: `recordChart`,
        snapshot: b.data,
        hostScroll: !0,
        chartContext: L,
      }),
      (n[13] = b.data),
      (n[14] = L),
      (n[15] = R))
    : (R = n[15]);
  let z;
  return (
    n[16] !== l ||
    n[17] !== f ||
    n[18] !== A ||
    n[19] !== F ||
    n[20] !== R ||
    n[21] !== c.hostId
      ? ((z = (0, N.jsx)(
          k,
          {
            accountId: l,
            conversationId: f,
            sourceMessageId: F,
            hostId: c.hostId,
            heightHint: 416,
            loadingFallback: w,
            expectedReadySignal: `openai-olympic-initial-presentation-ready-v1`,
            viewParams: R,
          },
          A,
        )),
        (n[16] = l),
        (n[17] = f),
        (n[18] = A),
        (n[19] = F),
        (n[20] = R),
        (n[21] = c.hostId),
        (n[22] = z))
      : (z = n[22]),
    z
  );
}
var j, M, N, P;
function F() {
  return (F = e(() => {
    ((j = d()),
      u(),
      (M = c()),
      f(),
      i(),
      E(),
      _(),
      w(),
      v(),
      b(),
      g(),
      n(),
      S(),
      O(),
      (N = l()),
      (P = a({ schema_version: r(1) }).loose()));
  }))();
}
F();
export { A as HealthChartContentReference };
//# sourceMappingURL=chart-content-reference-9aa478c9519d.js.map
