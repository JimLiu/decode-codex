import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  $yt as ee,
  B5t as n,
  D$ as r,
  H6t as i,
  IA as te,
  Oin as a,
  P$ as o,
  Q6t as s,
  Rin as c,
  U6t as l,
  Uyt as u,
  Vj as d,
  Y5t as f,
  ZA as p,
  _7t as m,
  cfn as h,
  eA as g,
  eln as _,
  f7t as v,
  l0t as y,
  m7t as b,
  s7t as x,
  sfn as S,
  tM as C,
  vYt as w,
  x8t as T,
  y7t as E,
} from "./app-shared-122c56612a72.js";
import {
  Bpt as D,
  Dhn as ne,
  Ehn as O,
  Gg as re,
  Kg as k,
  MFn as A,
  NFn as j,
  Vpt as M,
  nW as N,
} from "./app-initial-69cd8dbddec5.js";
import { i as P, s as F } from "./local-conversation-thread-f2e68fdfadf8.js";
import {
  i as I,
  n as L,
  r as R,
  t as z,
} from "./local-conversation-stream-role-product-event-6c1b08672070.js";
import { r as B, t as V } from "./use-thread-summary-panel-2e6d8c37589b.js";
import {
  n as H,
  r as U,
} from "./use-hotkey-window-detail-layout-e44b296513ca.js";
function W() {
  let e = (0, G.c)(38),
    a = b(r),
    o = c(),
    { conversationId: u } = x(),
    { clientThreadId: f } = a.value,
    p = E(ee),
    h;
  e[0] !== f || e[1] !== p
    ? ((h = p == null && T(f) ? f : null), (e[0] = f), (e[1] = p), (e[2] = h))
    : (h = e[2]);
  let g = h,
    _ = m(j, g),
    { data: v } = E(re),
    S = v == null || v.configuredHotkey != null,
    w;
  e[3] === S ? (w = e[4]) : ((w = s(S)), (e[3] = S), (e[4] = w));
  let O = w,
    k = m(ne, p),
    A = m(C, p),
    M = m(d, p),
    F = m(te, p),
    I;
  if (e[5] !== F) {
    let t = F ? y(F) : null;
    ((I = N(t)), (e[5] = F), (e[6] = I));
  } else I = e[6];
  let L = I,
    V = `/`;
  if (p != null) {
    let t;
    (e[7] !== p || e[8] !== M
      ? ((t = D(l(p), M)), (e[7] = p), (e[8] = M), (e[9] = t))
      : (t = e[9]),
      (V = t));
  } else if (g != null) {
    let t;
    (e[10] === g ? (t = e[11]) : ((t = l(g)), (e[10] = g), (e[11] = t)),
      (V = t));
  }
  let H;
  e[12] !== f || e[13] !== p || e[14] !== M
    ? ((H = () => {
        T(f) && p != null && t.hotkeyWindowHotkeys?.open({ path: D(i(p), M) });
      }),
      (e[12] = f),
      (e[13] = p),
      (e[14] = M),
      (e[15] = H))
    : (H = e[15]);
  let W = (0, K.useEffectEvent)(H),
    J;
  e[16] === W
    ? (J = e[17])
    : ((J = () => {
        W();
      }),
      (e[16] = W),
      (e[17] = J));
  let Y;
  (e[18] !== f || e[19] !== p || e[20] !== M
    ? ((Y = [f, p, M]), (e[18] = f), (e[19] = p), (e[20] = M), (e[21] = Y))
    : (Y = e[21]),
    (0, K.useEffect)(J, Y),
    B(a));
  let X;
  if (
    (e[22] !== M ||
    e[23] !== o ||
    e[24] !== V ||
    e[25] !== _?.label ||
    e[26] !== L ||
    e[27] !== u ||
    e[28] !== A ||
    e[29] !== k
      ? ((X =
          u == null
            ? null
            : {
                title: (0, q.jsxs)(`div`, {
                  className: `flex max-w-full min-w-0 items-baseline gap-2`,
                  children: [
                    (0, q.jsx)(`div`, {
                      className: `min-w-0 shrink-[999] truncate text-default`,
                      children:
                        _?.label ??
                        k ??
                        o.formatMessage({
                          id: `hotkeyWindow.defaultTitle`,
                          defaultMessage: `Codex`,
                          description: `Fallback title for hotkey window thread header`,
                        }),
                    }),
                    L == null
                      ? null
                      : (0, q.jsx)(`div`, {
                          className: `flex shrink-0 items-center gap-1 whitespace-nowrap text-codex-description`,
                          children: (0, q.jsx)(`span`, {
                            className: `truncate`,
                            children: L,
                          }),
                        }),
                  ],
                }),
                mainWindowPath: V,
                onBack:
                  A == null
                    ? void 0
                    : () => {
                        t.hotkeyWindowHotkeys?.open({ path: D(i(A), M) });
                      },
              }),
        (e[22] = M),
        (e[23] = o),
        (e[24] = V),
        (e[25] = _?.label),
        (e[26] = L),
        (e[27] = u),
        (e[28] = A),
        (e[29] = k),
        (e[30] = X))
      : (X = e[30]),
    U(X),
    u == null)
  ) {
    let t;
    return (
      e[31] === O
        ? (t = e[32])
        : ((t = (0, q.jsx)(n, { to: O, replace: !0 })),
          (e[31] = O),
          (e[32] = t)),
      t
    );
  }
  let Z;
  e[33] === p
    ? (Z = e[34])
    : ((Z =
        p == null
          ? null
          : (0, q.jsxs)(q.Fragment, {
              children: [
                (0, q.jsx)(z, { conversationId: p }),
                (0, q.jsx)(R, { conversationId: p }),
              ],
            })),
      (e[33] = p),
      (e[34] = Z));
  let Q;
  e[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Q = (0, q.jsx)(`div`, {
        className: `h-full [--padding-panel:calc(var(--padding-panel-base)/2)]`,
        children: (0, q.jsx)(P, {
          allowMissingConversation: !0,
          showUtilityBar: !0,
        }),
      })),
      (e[35] = Q))
    : (Q = e[35]);
  let $;
  return (
    e[36] === Z
      ? ($ = e[37])
      : (($ = (0, q.jsxs)(q.Fragment, { children: [Z, Q] })),
        (e[36] = Z),
        (e[37] = $)),
    $
  );
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = S()),
      v(),
      w(),
      (K = h()),
      a(),
      f(),
      p(),
      I(),
      L(),
      F(),
      O(),
      g(),
      o(),
      u(),
      V(),
      M(),
      A(),
      k(),
      H(),
      (q = _()));
  }))();
}
J();
export { W as HotkeyWindowThreadPage };
//# sourceMappingURL=hotkey-window-thread-page-e28ab8338ff4.js.map
