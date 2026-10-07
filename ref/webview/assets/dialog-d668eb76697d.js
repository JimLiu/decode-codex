import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GS as t,
  KS as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Ry as s,
  US as c,
  WS as l,
  YS as u,
  ZS as d,
  cfn as f,
  eC as p,
  eln as m,
  sfn as h,
  tC as g,
  zy as _,
} from "./app-shared-122c56612a72.js";
function v(e) {
  let a = (0, y.c)(32),
    { onClose: o, onConfirm: u } = e,
    [f, m] = (0, b.useState)(!1),
    h = (0, b.useId)(),
    g;
  a[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, x.jsx)(i, {
        id: `desktop.windowCloseConfirmation.title`,
        defaultMessage: `Are you sure you want to close the window?`,
        description: `Title asking the user to confirm closing the current app window`,
      })),
      (a[0] = g))
    : (g = a[0]);
  let _ = g,
    v;
  a[1] === o
    ? (v = a[2])
    : ((v = (e) => {
        e || o();
      }),
      (a[1] = o),
      (a[2] = v));
  let S;
  a[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = { "aria-describedby": void 0 }), (a[3] = S))
    : (S = a[3]);
  let C;
  a[4] !== f || a[5] !== o || a[6] !== u
    ? ((C = (e) => {
        (e.preventDefault(), u(f), o());
      }),
      (a[4] = f),
      (a[5] = o),
      (a[6] = u),
      (a[7] = C))
    : (C = a[7]);
  let w;
  a[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, x.jsx)(p, { className: `sr-only`, children: _ })), (a[8] = w))
    : (w = a[8]);
  let T;
  a[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, x.jsx)(n, { children: (0, x.jsx)(t, { title: _ }) })),
      (a[9] = T))
    : (T = a[9]);
  let E;
  a[10] !== h || a[11] !== f
    ? ((E = (0, x.jsx)(s, { id: h, checked: f, onCheckedChange: m })),
      (a[10] = h),
      (a[11] = f),
      (a[12] = E))
    : (E = a[12]);
  let D;
  a[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, x.jsx)(i, {
        id: `desktop.windowCloseConfirmation.doNotAskAgain`,
        defaultMessage: `Do not ask me again`,
        description: `Checkbox that disables future window-close confirmations when the user confirms closing this window`,
      })),
      (a[13] = D))
    : (D = a[13]);
  let O;
  a[14] === h
    ? (O = a[15])
    : ((O = (0, x.jsx)(`label`, {
        className: `cursor-interaction text-sm text-default`,
        htmlFor: h,
        children: D,
      })),
      (a[14] = h),
      (a[15] = O));
  let k;
  a[16] !== E || a[17] !== O
    ? ((k = (0, x.jsx)(n, {
        children: (0, x.jsxs)(`div`, {
          className: `relative flex min-w-0 items-center gap-2`,
          children: [E, O],
        }),
      })),
      (a[16] = E),
      (a[17] = O),
      (a[18] = k))
    : (k = a[18]);
  let A;
  a[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, x.jsx)(i, {
        id: `desktop.windowCloseConfirmation.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that keeps the current app window open`,
      })),
      (a[19] = A))
    : (A = a[19]);
  let j;
  a[20] === o
    ? (j = a[21])
    : ((j = (0, x.jsx)(r, {
        autoFocus: !0,
        color: `secondary`,
        type: `button`,
        onClick: o,
        children: A,
      })),
      (a[20] = o),
      (a[21] = j));
  let M;
  a[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, x.jsx)(r, {
        type: `submit`,
        children: (0, x.jsx)(i, {
          id: `desktop.windowCloseConfirmation.confirm`,
          defaultMessage: `Close Window`,
          description: `Button that confirms closing the current app window`,
        }),
      })),
      (a[22] = M))
    : (M = a[22]);
  let N;
  a[23] === j
    ? (N = a[24])
    : ((N = (0, x.jsx)(n, { children: (0, x.jsxs)(l, { children: [j, M] }) })),
      (a[23] = j),
      (a[24] = N));
  let P;
  a[25] !== k || a[26] !== N || a[27] !== C
    ? ((P = (0, x.jsxs)(c, {
        className: `select-none`,
        as: `form`,
        onSubmit: C,
        children: [w, T, k, N],
      })),
      (a[25] = k),
      (a[26] = N),
      (a[27] = C),
      (a[28] = P))
    : (P = a[28]);
  let F;
  return (
    a[29] !== P || a[30] !== v
      ? ((F = (0, x.jsx)(d, {
          open: !0,
          onOpenChange: v,
          contentProps: S,
          showDialogClose: !1,
          size: `compact`,
          children: P,
        })),
        (a[29] = P),
        (a[30] = v),
        (a[31] = F))
      : (F = a[31]),
    F
  );
}
var y, b, x;
function S() {
  return (S = e(() => {
    ((y = h()), (b = f()), a(), o(), _(), g(), u(), (x = m()));
  }))();
}
S();
export { v as WindowCloseConfirmationDialog };
//# sourceMappingURL=dialog-d668eb76697d.js.map
