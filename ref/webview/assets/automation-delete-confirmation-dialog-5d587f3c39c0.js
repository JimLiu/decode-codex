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
  eC as f,
  eln as p,
  sfn as m,
  tC as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  let o = (0, _.c)(31),
    { isPending: s, name: u, onCancel: p, onConfirm: m, open: h } = e,
    g = !s,
    y;
  o[0] !== s || o[1] !== p
    ? ((y = (e) => {
        !e && !s && p();
      }),
      (o[0] = s),
      (o[1] = p),
      (o[2] = y))
    : (y = o[2]);
  let b;
  o[3] !== s || o[4] !== m
    ? ((b = (e) => {
        (e.preventDefault(), s || m());
      }),
      (o[3] = s),
      (o[4] = m),
      (o[5] = b))
    : (b = o[5]);
  let x;
  o[6] === u
    ? (x = o[7])
    : ((x = (0, v.jsx)(f, {
        children: (0, v.jsx)(a, {
          id: `inbox.automations.deleteConfirm.title`,
          defaultMessage: `Delete {name}?`,
          description: `Title for the delete automation confirmation dialog`,
          values: {
            name: (0, v.jsx)(`strong`, {
              className: `font-semibold text-default`,
              children: u,
            }),
          },
        }),
      })),
      (o[6] = u),
      (o[7] = x));
  let S;
  o[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, v.jsx)(t, {
        children: (0, v.jsx)(a, {
          id: `inbox.automations.deleteConfirm.descriptionNoPeriod`,
          defaultMessage: `This will permanently delete the scheduled task and stop future runs`,
          description: `Description for the delete scheduled task confirmation dialog`,
        }),
      })),
      (o[8] = S))
    : (S = o[8]);
  let C;
  o[9] === x
    ? (C = o[10])
    : ((C = (0, v.jsx)(r, {
        children: (0, v.jsx)(n, { title: x, subtitle: S }),
      })),
      (o[9] = x),
      (o[10] = C));
  let w;
  o[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, v.jsx)(a, {
        id: `inbox.automations.deleteConfirm.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for delete automation confirmation dialog`,
      })),
      (o[11] = w))
    : (w = o[11]);
  let T;
  o[12] !== s || o[13] !== p
    ? ((T = (0, v.jsx)(i, {
        color: `outline`,
        disabled: s,
        onClick: p,
        children: w,
      })),
      (o[12] = s),
      (o[13] = p),
      (o[14] = T))
    : (T = o[14]);
  let E;
  o[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, v.jsx)(a, {
        id: `inbox.automations.deleteConfirm.confirm`,
        defaultMessage: `Delete scheduled task`,
        description: `Confirm button label for delete scheduled task confirmation dialog`,
      })),
      (o[15] = E))
    : (E = o[15]);
  let D;
  o[16] === s
    ? (D = o[17])
    : ((D = (0, v.jsx)(i, {
        color: `danger`,
        loading: s,
        type: `submit`,
        children: E,
      })),
      (o[16] = s),
      (o[17] = D));
  let O;
  o[18] !== D || o[19] !== T
    ? ((O = (0, v.jsx)(r, { children: (0, v.jsxs)(l, { children: [T, D] }) })),
      (o[18] = D),
      (o[19] = T),
      (o[20] = O))
    : (O = o[20]);
  let k;
  o[21] !== O || o[22] !== b || o[23] !== C
    ? ((k = (0, v.jsxs)(c, { as: `form`, onSubmit: b, children: [C, O] })),
      (o[21] = O),
      (o[22] = b),
      (o[23] = C),
      (o[24] = k))
    : (k = o[24]);
  let A;
  return (
    o[25] !== s || o[26] !== h || o[27] !== g || o[28] !== k || o[29] !== y
      ? ((A = (0, v.jsx)(d, {
          open: h,
          showDialogClose: g,
          shouldIgnoreClickOutside: s,
          onOpenChange: y,
          children: k,
        })),
        (o[25] = s),
        (o[26] = h),
        (o[27] = g),
        (o[28] = k),
        (o[29] = y),
        (o[30] = A))
      : (A = o[30]),
    A
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = m()), o(), s(), h(), u(), (v = p()));
  }))();
}
export { y as n, g as t };
//# sourceMappingURL=automation-delete-confirmation-dialog-5d587f3c39c0.js.map
