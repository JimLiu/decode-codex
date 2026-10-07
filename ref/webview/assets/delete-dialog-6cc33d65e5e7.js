import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  US as c,
  WS as l,
  YS as u,
  ZS as d,
  cfn as f,
  eC as p,
  eln as m,
  sfn as h,
  tC as g,
} from "./app-shared-122c56612a72.js";
import { nZt as _, tZt as v } from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let o = (0, b.c)(37),
    {
      title: s,
      description: u,
      pending: f,
      disabled: m,
      error: h,
      onConfirm: g,
      onClose: _,
    } = e,
    y = m !== void 0 && m,
    C = (0, x.useRef)(null),
    w;
  o[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = {
        onOpenAutoFocus: () => {
          document.activeElement instanceof HTMLElement &&
            (C.current = document.activeElement);
        },
        onCloseAutoFocus: (e) => {
          C.current?.isConnected && (e.preventDefault(), C.current.focus());
        },
      }),
      (o[0] = w))
    : (w = o[0]);
  let T;
  o[1] !== _ || o[2] !== f
    ? ((T = (e) => {
        !e && !f && _();
      }),
      (o[1] = _),
      (o[2] = f),
      (o[3] = T))
    : (T = o[3]);
  let E = !f,
    D;
  o[4] !== y || o[5] !== g || o[6] !== f
    ? ((D = (e) => {
        (e.preventDefault(), !f && !y && g());
      }),
      (o[4] = y),
      (o[5] = g),
      (o[6] = f),
      (o[7] = D))
    : (D = o[7]);
  let O;
  o[8] === s
    ? (O = o[9])
    : ((O = (0, S.jsx)(p, { children: s })), (o[8] = s), (o[9] = O));
  let k;
  o[10] === u
    ? (k = o[11])
    : ((k = (0, S.jsx)(t, { children: u })), (o[10] = u), (o[11] = k));
  let A;
  o[12] !== O || o[13] !== k
    ? ((A = (0, S.jsx)(r, {
        children: (0, S.jsx)(n, { title: O, subtitle: k }),
      })),
      (o[12] = O),
      (o[13] = k),
      (o[14] = A))
    : (A = o[14]);
  let j;
  o[15] === h
    ? (j = o[16])
    : ((j =
        h != null &&
        (0, S.jsx)(r, {
          children: (0, S.jsx)(v, {
            type: `error`,
            variant: `callout`,
            role: `alert`,
            content: h,
          }),
        })),
      (o[15] = h),
      (o[16] = j));
  let M;
  o[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, S.jsx)(a, {
        id: `settings.chatGpt.cloudBrowser.delete.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel deleting saved cloud browser data`,
      })),
      (o[17] = M))
    : (M = o[17]);
  let N;
  o[18] !== _ || o[19] !== f
    ? ((N = (0, S.jsx)(i, {
        type: `button`,
        color: `secondary`,
        disabled: f,
        onClick: _,
        children: M,
      })),
      (o[18] = _),
      (o[19] = f),
      (o[20] = N))
    : (N = o[20]);
  let P = f || y,
    F;
  o[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, S.jsx)(a, {
        id: `settings.chatGpt.cloudBrowser.delete.confirm`,
        defaultMessage: `Delete`,
        description: `Confirm permanent deletion of the selected cloud browser data`,
      })),
      (o[21] = F))
    : (F = o[21]);
  let I;
  o[22] !== f || o[23] !== P
    ? ((I = (0, S.jsx)(i, {
        type: `submit`,
        color: `danger`,
        loading: f,
        disabled: P,
        children: F,
      })),
      (o[22] = f),
      (o[23] = P),
      (o[24] = I))
    : (I = o[24]);
  let L;
  o[25] !== N || o[26] !== I
    ? ((L = (0, S.jsx)(r, { children: (0, S.jsxs)(l, { children: [N, I] }) })),
      (o[25] = N),
      (o[26] = I),
      (o[27] = L))
    : (L = o[27]);
  let R;
  o[28] !== L || o[29] !== D || o[30] !== A || o[31] !== j
    ? ((R = (0, S.jsxs)(c, { as: `form`, onSubmit: D, children: [A, j, L] })),
      (o[28] = L),
      (o[29] = D),
      (o[30] = A),
      (o[31] = j),
      (o[32] = R))
    : (R = o[32]);
  let z;
  return (
    o[33] !== R || o[34] !== T || o[35] !== E
      ? ((z = (0, S.jsx)(d, {
          open: !0,
          contentProps: w,
          onOpenChange: T,
          showDialogClose: E,
          size: `compact`,
          children: R,
        })),
        (o[33] = R),
        (o[34] = T),
        (o[35] = E),
        (o[36] = z))
      : (z = o[36]),
    z
  );
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = h()), (x = f()), o(), _(), s(), g(), u(), (S = m()));
  }))();
}
export { C as n, y as t };
//# sourceMappingURL=delete-dialog-6cc33d65e5e7.js.map
