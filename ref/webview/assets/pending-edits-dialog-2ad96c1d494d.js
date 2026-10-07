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
  let o = (0, _.c)(18),
    { onCancel: s, onConfirm: u, open: p } = e;
  if (!p) return null;
  let m;
  o[0] === s
    ? (m = o[1])
    : ((m = (e) => {
        e || s();
      }),
      (o[0] = s),
      (o[1] = m));
  let h;
  o[2] === u
    ? (h = o[3])
    : ((h = (e) => {
        (e.preventDefault(), u());
      }),
      (o[2] = u),
      (o[3] = h));
  let g;
  o[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, v.jsx)(f, {
        children: (0, v.jsx)(a, {
          id: `codex.writingBlock.confirmCloseTitle`,
          defaultMessage: `Close editor?`,
          description: `Title of the confirmation dialog when leaving an expanded writing block with pending AI edits.`,
        }),
      })),
      (o[4] = g))
    : (g = o[4]);
  let y;
  o[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, v.jsx)(r, {
        children: (0, v.jsx)(n, {
          title: g,
          subtitle: (0, v.jsx)(t, {
            children: (0, v.jsx)(a, {
              id: `codex.writingBlock.confirmClosePendingEdits`,
              defaultMessage: `You have pending edits - are you sure you want to close?`,
              description: `Confirmation before closing or replacing an expanded writing block with an in-progress or unresolved AI edit, matching ChatGPT.`,
            }),
          }),
        }),
      })),
      (o[5] = y))
    : (y = o[5]);
  let b;
  o[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, v.jsx)(a, {
        id: `codex.writingBlock.confirmCloseCancel`,
        defaultMessage: `Cancel`,
        description: `Cancel leaving an expanded writing block with pending AI edits.`,
      })),
      (o[6] = b))
    : (b = o[6]);
  let x;
  o[7] === s
    ? (x = o[8])
    : ((x = (0, v.jsx)(i, {
        color: `outline`,
        onClick: s,
        type: `button`,
        children: b,
      })),
      (o[7] = s),
      (o[8] = x));
  let S;
  o[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, v.jsx)(i, {
        color: `primary`,
        type: `submit`,
        children: (0, v.jsx)(a, {
          id: `codex.writingBlock.confirmCloseConfirm`,
          defaultMessage: `Close`,
          description: `Confirm leaving an expanded writing block with pending AI edits.`,
        }),
      })),
      (o[9] = S))
    : (S = o[9]);
  let C;
  o[10] === x
    ? (C = o[11])
    : ((C = (0, v.jsx)(r, { children: (0, v.jsxs)(l, { children: [x, S] }) })),
      (o[10] = x),
      (o[11] = C));
  let w;
  o[12] !== h || o[13] !== C
    ? ((w = (0, v.jsxs)(c, { as: `form`, onSubmit: h, children: [y, C] })),
      (o[12] = h),
      (o[13] = C),
      (o[14] = w))
    : (w = o[14]);
  let T;
  return (
    o[15] !== m || o[16] !== w
      ? ((T = (0, v.jsx)(d, {
          open: !0,
          onOpenChange: m,
          size: `compact`,
          children: w,
        })),
        (o[15] = m),
        (o[16] = w),
        (o[17] = T))
      : (T = o[17]),
    T
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = m()), o(), s(), h(), u(), (v = p()));
  }))();
}
export { y as n, g as t };
//# sourceMappingURL=pending-edits-dialog-2ad96c1d494d.js.map
