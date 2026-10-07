import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  _7t as r,
  cfn as i,
  eln as a,
  f7t as o,
  m7t as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import {
  EA as l,
  Ktt as u,
  TA as d,
  Xtt as f,
  Yx as p,
  _O as m,
  bHt as h,
  ban as g,
  gO as _,
  gan as v,
  jFn as y,
  kFn as b,
  qx as x,
  rI as S,
  tI as C,
  xHt as w,
} from "./app-initial-69cd8dbddec5.js";
import { Om as T, km as E } from "./app-primary-1a9a7a89414a.js";
import { r as D, t as O } from "./local-conversation-page-3fc0943471b8.js";
import { a as k, i as A } from "./thread-app-shell-chrome-4b6f063df9ab.js";
import { n as j, t as M } from "./chat-tab-metadata-bridge-98a21af297fe.js";
function N(e) {
  let n = (0, P.c)(33),
    {
      view: i,
      mcpAppId: a,
      deepLink: o,
      workspace: c,
      session: l,
      homeTabTitle: u,
      homeTabTooltip: m,
      mainToolbar: v,
      children: b,
    } = e,
    x = s(t),
    C = r(T, l.conversationId),
    w;
  n[0] !== l.clientThreadId || n[1] !== l.conversationId || n[2] !== l.hostId
    ? ((w = {
        clientThreadId: l.clientThreadId,
        conversationId: l.conversationId,
        hostId: l.hostId,
      }),
      (n[0] = l.clientThreadId),
      (n[1] = l.conversationId),
      (n[2] = l.hostId),
      (n[3] = w))
    : (w = n[3]);
  let E = r(y, w),
    D,
    k;
  (n[4] !== o ||
  n[5] !== u ||
  n[6] !== m ||
  n[7] !== a ||
  n[8] !== x ||
  n[9] !== l.workspaceId ||
  n[10] !== i ||
  n[11] !== c
    ? ((D = () => {
        let e = x.get(g.tabById$, x.value.persistentWorkspace?.homeTabId ?? ``);
        f(
          x,
          { type: `global`, view: i, mcpAppId: a, deepLink: o },
          e == null &&
            !x.get(c.draftRestoring$) &&
            x.get(g.activeTab$) == null &&
            x.get(p, {
              pathname: x.value.pathname,
              hostId: i.hostId,
              resourceId: l.workspaceId,
            }) == null,
          { title: u, tooltip: m },
        );
      }),
      (k = [o, u, m, a, x, l.workspaceId, i, c]),
      (n[4] = o),
      (n[5] = u),
      (n[6] = m),
      (n[7] = a),
      (n[8] = x),
      (n[9] = l.workspaceId),
      (n[10] = i),
      (n[11] = c),
      (n[12] = D),
      (n[13] = k))
    : ((D = n[12]), (k = n[13])),
    (0, F.useLayoutEffect)(D, k));
  let j;
  n[14] === x
    ? (j = n[15])
    : ((j = () => () => {
        (g.closeWorkspaceHomeTab(x), x.set(S, null));
      }),
      (n[14] = x),
      (n[15] = j));
  let N = (0, F.useEffectEvent)(j),
    L;
  n[16] === N ? (L = n[17]) : ((L = () => N()), (n[16] = N), (n[17] = L));
  let R;
  (n[18] === l.clientThreadId
    ? (R = n[19])
    : ((R = [l.clientThreadId]), (n[18] = l.clientThreadId), (n[19] = R)),
    (0, F.useLayoutEffect)(L, R));
  let z;
  n[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, I.jsx)(d, {})), (n[20] = z))
    : (z = n[20]);
  let B = l.chatTabVisible || l.conversationId != null || E != null,
    V = C ?? null,
    H;
  n[21] !== B || n[22] !== V
    ? ((H = (0, I.jsx)(M, { isVisible: B, title: V })),
      (n[21] = B),
      (n[22] = V),
      (n[23] = H))
    : (H = n[23]);
  let U;
  n[24] === v
    ? (U = n[25])
    : ((U = (0, I.jsx)(A, { mainToolbar: v })), (n[24] = v), (n[25] = U));
  let W;
  n[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, I.jsx)(h.MainContentLayout, { layout: `thread-edge-scroll` })),
      (n[26] = W))
    : (W = n[26]);
  let G;
  n[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, I.jsx)(h.RightPanelTabListAfterSticky, {
        children: (0, I.jsx)(_, {}),
      })),
      (n[27] = G))
    : (G = n[27]);
  let K;
  n[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, I.jsx)(h.RightPanelOutlet, {
        children: (0, I.jsx)(h.RightPanelTabs, {}),
      })),
      (n[28] = K))
    : (K = n[28]);
  let q;
  return (
    n[29] !== b || n[30] !== H || n[31] !== U
      ? ((q = (0, I.jsxs)(O, { children: [z, H, U, W, G, K, b] })),
        (n[29] = b),
        (n[30] = H),
        (n[31] = U),
        (n[32] = q))
      : (q = n[32]),
    q
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = c()),
      o(),
      (F = i()),
      w(),
      l(),
      v(),
      E(),
      D(),
      b(),
      n(),
      j(),
      C(),
      k(),
      m(),
      u(),
      x(),
      (I = a()));
  }))();
}
export { L as n, N as t };
//# sourceMappingURL=layout-be286b93b489.js.map
