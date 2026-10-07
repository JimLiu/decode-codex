import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  Lg as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Rg as s,
  Rin as c,
  US as l,
  VS as u,
  YS as d,
  ZS as f,
  c6 as p,
  eC as m,
  eln as h,
  sfn as g,
  tC as _,
  vtt as v,
} from "./app-shared-122c56612a72.js";
import { n as y, t as b } from "./json-value-8be48317c8c0.js";
function x(e) {
  let a = (0, S.c)(30),
    { message: o, onClose: s, onCloseAutoFocus: u } = e,
    d = c(),
    h;
  a[0] === u
    ? (h = a[1])
    : ((h = {
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), u());
        },
      }),
      (a[0] = u),
      (a[1] = h));
  let g;
  a[2] === s ? (g = a[3]) : ((g = (e) => !e && s()), (a[2] = s), (a[3] = g));
  let _, v;
  a[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, C.jsx)(p, {})),
      (v = (0, C.jsx)(i, {
        id: `chatgptConversations.debugPanel.backToMessages`,
        defaultMessage: `Back to messages`,
        description: `Closes the full message JSON inspector and returns an employee to the conversation debug panel`,
      })),
      (a[4] = _),
      (a[5] = v))
    : ((_ = a[4]), (v = a[5]));
  let y;
  a[6] === s
    ? (y = a[7])
    : ((y = (0, C.jsxs)(r, {
        color: `ghostActive`,
        size: `dialog`,
        onClick: s,
        children: [_, v],
      })),
      (a[6] = s),
      (a[7] = y));
  let x;
  a[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, C.jsx)(m, {
        children: (0, C.jsx)(i, {
          id: `chatgptConversations.debugPanel.messageJsonTitle`,
          defaultMessage: `Message JSON`,
          description: `Title of the internal full-screen inspector showing the complete JSON of a conversation message`,
        }),
      })),
      (a[8] = x))
    : (x = a[8]);
  let w;
  a[9] === d
    ? (w = a[10])
    : ((w = d.formatMessage({
        id: `chatgptConversations.debugPanel.copyMessageJson`,
        defaultMessage: `Copy message JSON`,
        description: `Accessible label for copying a raw ChatGPT conversation message as JSON`,
      })),
      (a[9] = d),
      (a[10] = w));
  let T;
  a[11] === o.json
    ? (T = a[12])
    : ((T = (e) => void t(o.json, e)), (a[11] = o.json), (a[12] = T));
  let E;
  a[13] !== w || a[14] !== T
    ? ((E = (0, C.jsx)(n, { ariaLabel: w, iconOnly: !0, onCopy: T })),
      (a[13] = w),
      (a[14] = T),
      (a[15] = E))
    : (E = a[15]);
  let D;
  a[16] !== y || a[17] !== E
    ? ((D = (0, C.jsxs)(`header`, {
        className: `flex items-center justify-between gap-3 border-b border-default bg-surface-secondary px-3 py-3 select-none`,
        children: [y, x, E],
      })),
      (a[16] = y),
      (a[17] = E),
      (a[18] = D))
    : (D = a[18]);
  let O;
  a[19] === o.json
    ? (O = a[20])
    : ((O = JSON.parse(o.json)), (a[19] = o.json), (a[20] = O));
  let k;
  a[21] === O
    ? (k = a[22])
    : ((k = (0, C.jsx)(b, {
        className: `min-h-0 flex-1 p-4 select-text`,
        truncateStrings: !1,
        value: O,
      })),
      (a[21] = O),
      (a[22] = k));
  let A;
  a[23] !== D || a[24] !== k
    ? ((A = (0, C.jsxs)(l, {
        className: `bg-surface text-default`,
        size: `full`,
        variant: `chatgpt`,
        children: [D, k],
      })),
      (a[23] = D),
      (a[24] = k),
      (a[25] = A))
    : (A = a[25]);
  let j;
  return (
    a[26] !== h || a[27] !== A || a[28] !== g
      ? ((j = (0, C.jsx)(f, {
          open: !0,
          unstyledContent: !0,
          viewportSized: !0,
          showDialogClose: !1,
          contentClassName: `h-full w-full`,
          contentProps: h,
          onOpenChange: g,
          children: A,
        })),
        (a[26] = h),
        (a[27] = A),
        (a[28] = g),
        (a[29] = j))
      : (j = a[29]),
    j
  );
}
var S, C;
function w() {
  return (w = e(() => {
    ((S = g()), a(), o(), s(), _(), d(), v(), u(), y(), (C = h()));
  }))();
}
w();
export { x as MessageJsonDialog };
//# sourceMappingURL=message-json-dialog-40fb19b22718.js.map
