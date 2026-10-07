import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AZ as n,
  C1 as r,
  FNt as i,
  Hcn as a,
  IA as o,
  INt as s,
  Kbt as c,
  Nj as l,
  SSt as u,
  Ucn as d,
  Vj as f,
  ZA as p,
  _7t as m,
  b7t as h,
  eln as g,
  f7t as _,
  fMt as v,
  jM as y,
  jZ as b,
  kQt as x,
  l0t as S,
  nxt as C,
  pMt as w,
  sfn as T,
  vYt as E,
  x1 as D,
  xSt as O,
  y7t as k,
} from "./app-shared-122c56612a72.js";
import {
  eMn as A,
  iJt as j,
  rMn as M,
  sJt as N,
} from "./app-initial-69cd8dbddec5.js";
import { Ad as P, jd as F } from "./app-primary-1a9a7a89414a.js";
import { r as I, t as L } from "./local-conversation-turn-1432d9d2675d.js";
import { n as R, t as z } from "./agent-activity-item-110615244d49.js";
import {
  c as B,
  l as V,
} from "./generated-image-output-visibility-cf8c28582744.js";
function H(
  e,
  { hostId: t, timeline: n, openAIFormElicitationsEnabled: i = !1 },
) {
  let a = e.map((e) => ({
    turn: e,
    turnState: r(e, [], {
      openAIFormElicitationsEnabled: i,
      preserveServerUserMessages: !0,
    }),
  }));
  if (n == null || n.filter((e) => e.type === `content`).length !== e.length)
    return a.filter(({ turnState: e }) => e.items.length > 0);
  let o = [],
    s = (0, W.default)(
      a,
      ({ turnState: e }) => B(e.items, !0, !0, { hostId: t }).length > 0,
    ),
    c = null,
    l = 0;
  for (let e of n) {
    if (e.type === `gap`) {
      c = null;
      continue;
    }
    let n = a[l++],
      r = n !== s && U(n, t);
    (r && c != null
      ? c.turnState.items.push(...n.turnState.items)
      : n.turnState.items.length > 0 && o.push(n),
      (c = r ? (c ?? n) : null));
  }
  return o;
}
function U({ turn: e, turnState: t }, r) {
  if (
    e.status !== `completed` ||
    e.turnId == null ||
    e.error != null ||
    e.itemsPagination?.hasLoadedOldest === !1 ||
    (e.hookRuns?.length ?? 0) > 0 ||
    Object.values(t.artifacts).some((e) => e.length > 0)
  )
    return !1;
  let i = B(t.items, !0, !0, { hostId: r }).filter(
    (e) =>
      e.type !== `reasoning` &&
      (e.type !== `automatic-approval-review` || e.status !== `approved`),
  );
  return (
    i.length > 0 &&
    i.every(
      (e) =>
        (e.type === `external-event` && !e.subscriptionEnded) ||
        (e.type === `mcp-tool-call` &&
          e.result?.type === `success` &&
          z(e)?.grouping === `groupable` &&
          !u({ isCodexAppsServer: w(e.invocation.server), result: e.result })),
    ) &&
    n({ assistantContent: null, includeAppgenResources: !0, turn: t })
      .length === 0
  );
}
var W;
function G() {
  return (G = e(() => {
    ((W = t(x(), 1)), v(), V(), R(), D(), O(), b());
  }))();
}
function K(e) {
  let t = (0, J.c)(27),
    { conversationId: n } = e,
    r = m(y, n),
    i = k(s),
    c = m(o, n),
    u = m(f, n),
    d;
  t[0] !== n || t[1] !== u
    ? ((d = { hostId: u, threadId: n }), (t[0] = n), (t[1] = u), (t[2] = d))
    : (d = t[2]);
  let p = m(C, d),
    g = m(l, n),
    _;
  t[3] === u ? (_ = t[4]) : ((_ = { hostId: u }), (t[3] = u), (t[4] = _));
  let { data: v } = M(_),
    b;
  t[5] === c
    ? (b = t[6])
    : ((b = c == null ? null : S(c)), (t[5] = c), (t[6] = b));
  let x = b,
    w;
  t[7] !== r || t[8] !== u || t[9] !== i || t[10] !== p
    ? ((w =
        r == null
          ? null
          : H(r, { hostId: u, timeline: p, openAIFormElicitationsEnabled: i })),
      (t[7] = r),
      (t[8] = u),
      (t[9] = i),
      (t[10] = p),
      (t[11] = w))
    : (w = t[11]);
  let T = w,
    E;
  t[12] === n
    ? (E = t[13])
    : ((E = { footer: null, turnKey: n }), (t[12] = n), (t[13] = E));
  let D;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = a(j, `flex flex-col gap-3 py-5`)), (t[14] = D))
    : (D = t[14]);
  let O;
  t[15] !== n ||
  t[16] !== x ||
  t[17] !== T ||
  t[18] !== u ||
  t[19] !== g ||
  t[20] !== v
    ? ((O =
        T == null
          ? null
          : T.map((e, t) => {
              let { turn: r, turnState: i } = e;
              return (0, Y.jsx)(
                L,
                {
                  commentaryDisplay: `all`,
                  conversationId: n,
                  cwd: x,
                  hostId: u,
                  isAeonThread: !0,
                  isMostRecentTurn: t === T.length - 1,
                  isReadOnly: !0,
                  modelProvider: g,
                  preserveServerUserMessages: !0,
                  resolvedApps: v,
                  showFullTranscript: !0,
                  showInProgressFixedContent: !1,
                  totalTurnCount: T.length,
                  turn: r,
                  turnState: i,
                  turnNumber: t + 1,
                  turnSearchKey: r.turnId ?? `aeon-detail-turn-${String(t)}`,
                },
                r.turnId ?? `aeon-detail-turn-${String(t)}`,
              );
            })),
      (t[15] = n),
      (t[16] = x),
      (t[17] = T),
      (t[18] = u),
      (t[19] = g),
      (t[20] = v),
      (t[21] = O))
    : (O = t[21]);
  let A;
  t[22] === O
    ? (A = t[23])
    : ((A = (0, Y.jsx)(`div`, {
        className: `h-full min-h-0 overflow-x-hidden overflow-y-auto`,
        ref: q,
        children: (0, Y.jsx)(`div`, { className: D, children: O }),
      })),
      (t[22] = O),
      (t[23] = A));
  let N;
  return (
    t[24] !== E || t[25] !== A
      ? ((N = (0, Y.jsx)(h, { scope: P, value: E, children: A })),
        (t[24] = E),
        (t[25] = A),
        (t[26] = N))
      : (N = t[26]),
    N
  );
}
function q(e) {
  e != null && (e.scrollTop = e.scrollHeight);
}
var J, Y;
function X() {
  return (X = e(() => {
    ((J = T()),
      d(),
      _(),
      E(),
      p(),
      i(),
      c(),
      A(),
      F(),
      I(),
      N(),
      G(),
      (Y = g()));
  }))();
}
X();
export { K as AeonThreadDetail };
//# sourceMappingURL=aeon-thread-detail-7c85719e409e.js.map
