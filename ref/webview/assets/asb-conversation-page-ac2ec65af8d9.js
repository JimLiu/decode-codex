import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $yt as t,
  ADt as n,
  Ayt as r,
  F$ as i,
  Gyt as a,
  P$ as o,
  Uyt as s,
  _7t as c,
  eln as l,
  f7t as u,
  m7t as d,
  sfn as f,
  vYt as p,
  x8t as m,
  y7t as h,
  zDt as g,
} from "./app-shared-122c56612a72.js";
import {
  Bq as _,
  Drt as v,
  Ggn as y,
  dW as b,
  e_n as x,
  fW as S,
  wrt as C,
  zq as w,
} from "./app-initial-69cd8dbddec5.js";
import { Eu as T, Tu as E } from "./app-primary-1a9a7a89414a.js";
import { i as D, s as O } from "./local-conversation-thread-f2e68fdfadf8.js";
import { a as k, o as A } from "./composer-policy-e1f904d54ae6.js";
import { r as j, t as M } from "./local-conversation-page-3fc0943471b8.js";
import {
  l as N,
  u as P,
} from "./unavailable-local-conversation-page-6d305fd919bc.js";
import { n as F, t as I } from "./thread-emoji-e4b1f31276e2.js";
import { n as L, t as R } from "./thread-overflow-menu-a4ccd491bd66.js";
import {
  a as z,
  c as B,
  n as V,
  r as H,
} from "./chatgpt-conversation-page-9d7293dc6bf3.js";
function U() {
  let e = (0, G.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, K.jsx)(M, { children: (0, K.jsx)(W, {}) })), (e[0] = t))
      : (t = e[0]),
    t
  );
}
function W() {
  let e = (0, G.c)(47),
    { clientThreadId: n } = d(r).value,
    o = h(t),
    s = h(x),
    l = h(i),
    u = h(g),
    f = u.status === `denied` && u.reason === `go-plan`,
    p;
  e[0] === n ? (p = e[1]) : ((p = m(n) ? n : null), (e[0] = n), (e[1] = p));
  let _ = c(a, p),
    y = c(S, o == null ? null : { hostId: s, threadId: o }) ?? _?.title ?? null,
    { renameThread: b } = v(),
    C;
  e[2] !== s || e[3] !== l
    ? ((C = l ? null : (0, K.jsx)(k, { hostId: s })),
      (e[2] = s),
      (e[3] = l),
      (e[4] = C))
    : (C = e[4]);
  let T = C,
    O = !l,
    A;
  e[5] === o
    ? (A = e[6])
    : ((A = (0, K.jsx)(I, { threadId: o })), (e[5] = o), (e[6] = A));
  let j;
  e[7] !== o || e[8] !== s || e[9] !== l || e[10] !== b || e[11] !== y
    ? ((j =
        o == null || l
          ? void 0
          : (e) => {
              b({
                conversationId: o,
                hostId: s,
                previousTitle: y ?? void 0,
                title: e,
              });
            }),
      (e[7] = o),
      (e[8] = s),
      (e[9] = l),
      (e[10] = b),
      (e[11] = y),
      (e[12] = j))
    : (j = e[12]);
  let M;
  e[13] !== j || e[14] !== y
    ? ((M = (0, K.jsx)(w, {
        className: `max-w-[320px]`,
        variant: void 0,
        title: y,
        titleValue: y,
        onRename: j,
      })),
      (e[13] = j),
      (e[14] = y),
      (e[15] = M))
    : (M = e[15]);
  let P;
  e[16] !== A || e[17] !== M
    ? ((P = (0, K.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-1`,
        children: [A, M],
      })),
      (e[16] = A),
      (e[17] = M),
      (e[18] = P))
    : (P = e[18]);
  let F;
  e[19] !== T || e[20] !== O || e[21] !== P
    ? ((F = (0, K.jsx)(V, {
        isCloudTask: O,
        breadcrumbHeader: null,
        start: P,
        startActions: T,
      })),
      (e[19] = T),
      (e[20] = O),
      (e[21] = P),
      (e[22] = F))
    : (F = e[22]);
  let L;
  e[23] !== o || e[24] !== s || e[25] !== l || e[26] !== y
    ? ((L = l
        ? null
        : (0, K.jsxs)(H, {
            children: [
              o == null
                ? null
                : (0, K.jsx)(E, { conversationId: o, hostId: s }),
              (0, K.jsx)(R, {
                includePlugins: !0,
                conversationId: o,
                hostId: s,
                cwd: null,
                title: y,
              }),
            ],
          })),
      (e[23] = o),
      (e[24] = s),
      (e[25] = l),
      (e[26] = y),
      (e[27] = L))
    : (L = e[27]);
  let B;
  e[28] !== l || e[29] !== F || e[30] !== L || e[31] !== y
    ? ((B = (0, K.jsx)(z, {
        conversationId: null,
        title: y,
        isArchivedPreview: l,
        header: F,
        children: L,
      })),
      (e[28] = l),
      (e[29] = F),
      (e[30] = L),
      (e[31] = y),
      (e[32] = B))
    : (B = e[32]);
  let U;
  e[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = { hideRunLocationDropdownOverride: !0 }), (e[33] = U))
    : (U = e[33]);
  let W = l || f,
    q = !l && !f,
    J = !l,
    Y = !l,
    X;
  e[34] !== o || e[35] !== s || e[36] !== l
    ? ((X =
        l && o != null
          ? (0, K.jsx)(N, { conversationId: o, hostId: s })
          : void 0),
      (e[34] = o),
      (e[35] = s),
      (e[36] = l),
      (e[37] = X))
    : (X = e[37]);
  let Z;
  e[38] !== W || e[39] !== q || e[40] !== J || e[41] !== Y || e[42] !== X
    ? ((Z = (0, K.jsx)(D, {
        showUtilityBar: !1,
        composerPresentation: U,
        isReadOnly: W,
        showComposer: q,
        showSummaryPanel: J,
        shouldResume: Y,
        footerContent: X,
      })),
      (e[38] = W),
      (e[39] = q),
      (e[40] = J),
      (e[41] = Y),
      (e[42] = X),
      (e[43] = Z))
    : (Z = e[43]);
  let Q;
  return (
    e[44] !== Z || e[45] !== B
      ? ((Q = (0, K.jsxs)(K.Fragment, { children: [B, Z] })),
        (e[44] = Z),
        (e[45] = B),
        (e[46] = Q))
      : (Q = e[46]),
    Q
  );
}
var G, K;
function q() {
  return (q = e(() => {
    ((G = f()),
      u(),
      p(),
      n(),
      A(),
      j(),
      O(),
      C(),
      L(),
      o(),
      y(),
      s(),
      T(),
      P(),
      b(),
      F(),
      _(),
      B(),
      (K = l()));
  }))();
}
q();
export { U as AsbConversationPage };
//# sourceMappingURL=asb-conversation-page-ac2ec65af8d9.js.map
