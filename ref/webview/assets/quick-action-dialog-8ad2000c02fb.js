import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  PE as n,
  QT as r,
  XT as i,
  ZS as a,
  cfn as o,
  dU as s,
  eC as c,
  eln as l,
  l1t as u,
  sfn as d,
  tC as f,
  uU as p,
  vYt as m,
} from "./app-shared-122c56612a72.js";
import { cnt as h, lnt as g } from "./app-initial-69cd8dbddec5.js";
import { n as _, t as v } from "./view-frame-2842518d8813.js";
function y(e) {
  let n = (0, b.c)(32),
    {
      action: r,
      pending: o,
      quickActionView: s,
      onOpen: l,
      view: d,
      trigger: f,
      tooltipText: m,
    } = e,
    [g, _] = (0, x.useState)(null),
    [y, C] = (0, x.useState)(null),
    w;
  n[0] !== l || n[1] !== o
    ? ((w = (e) => {
        if (!e) {
          _(null);
          return;
        }
        if (o) return;
        let t = u();
        (_({ mcpAppId: t, toolResult: null }),
          l().then((e) => {
            _((n) =>
              n?.mcpAppId === t
                ? e == null
                  ? null
                  : { mcpAppId: t, toolResult: e }
                : n,
            );
          }));
      }),
      (n[0] = l),
      (n[1] = o),
      (n[2] = w))
    : (w = n[2]);
  let T = w,
    E;
  n[3] !== r || n[4] !== o || n[5] !== g || n[6] !== f || n[7] !== d
    ? ((E =
        f ??
        (0, S.jsx)(t, {
          "aria-label": r.title,
          color: `ghost`,
          disabled: o && g == null,
          size: `compact`,
          uniform: !0,
          children: (0, S.jsx)(h, {
            icon: p(r),
            monochrome: d.tool._meta?.[`openai/iconStyle`] === `monochrome`,
          }),
        })),
      (n[3] = r),
      (n[4] = o),
      (n[5] = g),
      (n[6] = f),
      (n[7] = d),
      (n[8] = E))
    : (E = n[8]);
  let D = E,
    O = g != null,
    k;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = { "aria-describedby": void 0 }), (n[9] = k))
    : (k = n[9]);
  let A = m ?? r.title,
    j;
  n[10] !== D || n[11] !== A
    ? ((j = (0, S.jsx)(i, {
        tooltipContent: A,
        cloneCustomTrigger: !0,
        delayOpen: !0,
        children: D,
      })),
      (n[10] = D),
      (n[11] = A),
      (n[12] = j))
    : (j = n[12]);
  let M;
  n[13] === r.title
    ? (M = n[14])
    : ((M = (0, S.jsx)(c, { className: `sr-only`, children: r.title })),
      (n[13] = r.title),
      (n[14] = M));
  let N;
  n[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, S.jsx)(`div`, {
        ref: C,
        "data-mcp-app-portal-target": `true`,
        className: `relative max-h-[calc(100dvh/var(--codex-window-zoom)-6rem)] min-h-0 overflow-y-auto`,
      })),
      (n[15] = N))
    : (N = n[15]);
  let P;
  n[16] !== T || n[17] !== O || n[18] !== j || n[19] !== M
    ? ((P = (0, S.jsxs)(a, {
        open: O,
        onOpenChange: T,
        size: `compact`,
        dialogCloseClassName: `z-10`,
        contentProps: k,
        triggerContent: j,
        children: [M, N],
      })),
      (n[16] = T),
      (n[17] = O),
      (n[18] = j),
      (n[19] = M),
      (n[20] = P))
    : (P = n[20]);
  let F;
  n[21] !== r.target || n[22] !== T || n[23] !== y || n[24] !== s || n[25] !== g
    ? ((F =
        g == null
          ? null
          : (0, S.jsx)(v, {
              autoFocus: y != null,
              contentContainer: y,
              fullSurface: !1,
              inDialog: !0,
              lifetime: `component`,
              mcpAppId: g.mcpAppId,
              onRequestClose: () => T(!1),
              toolResult: g.toolResult,
              toolArguments: r.target.arguments,
              useHostThread: !0,
              view: s,
            })),
      (n[21] = r.target),
      (n[22] = T),
      (n[23] = y),
      (n[24] = s),
      (n[25] = g),
      (n[26] = F))
    : (F = n[26]);
  let I;
  n[27] === F
    ? (I = n[28])
    : ((I = (0, S.jsx)(`div`, {
        className: `pointer-events-none invisible fixed w-96`,
        inert: !0,
        children: F,
      })),
      (n[27] = F),
      (n[28] = I));
  let L;
  return (
    n[29] !== I || n[30] !== P
      ? ((L = (0, S.jsxs)(S.Fragment, { children: [P, I] })),
        (n[29] = I),
        (n[30] = P),
        (n[31] = L))
      : (L = n[31]),
    L
  );
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = d()), m(), (x = o()), n(), f(), r(), s(), g(), _(), (S = l()));
  }))();
}
export { C as n, y as t };
//# sourceMappingURL=quick-action-dialog-8ad2000c02fb.js.map
