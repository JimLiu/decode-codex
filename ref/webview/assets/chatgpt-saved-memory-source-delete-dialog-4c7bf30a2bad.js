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
  let o = (0, _.c)(20),
    { title: s, onClose: u, onConfirm: p } = e,
    m;
  o[0] === u
    ? (m = o[1])
    : ((m = (e) => {
        e || u();
      }),
      (o[0] = u),
      (o[1] = m));
  let h;
  o[2] === p
    ? (h = o[3])
    : ((h = (e) => {
        (e.preventDefault(), p());
      }),
      (o[2] = p),
      (o[3] = h));
  let g;
  o[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, v.jsx)(r, {
        children: (0, v.jsx)(n, {
          title: (0, v.jsx)(f, {
            children: (0, v.jsx)(a, {
              id: `chatgptConversations.summaryPanel.sources.memory.delete.title`,
              defaultMessage: `Delete this memory?`,
              description: `Title of the confirmation dialog opened from a saved-memory citation in the ChatGPT Sources side panel before permanently deleting that account memory.`,
            }),
          }),
        }),
      })),
      (o[4] = g))
    : (g = o[4]);
  let y;
  o[5] === s
    ? (y = o[6])
    : ((y = (0, v.jsx)(r, {
        children: (0, v.jsx)(t, {
          children: (0, v.jsx)(a, {
            id: `chatgptConversations.summaryPanel.sources.memory.delete.descriptionWithTitle`,
            defaultMessage: `"{title}" will be deleted. ChatGPT may not remember this information going forward.`,
            description: `Warning in the confirmation dialog opened from a saved-memory citation in the ChatGPT Sources side panel. Explains that one account memory, not conversation history, will be deleted.`,
            values: { title: s },
          }),
        }),
      })),
      (o[5] = s),
      (o[6] = y));
  let b;
  o[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, v.jsx)(a, {
        id: `chatgptConversations.summaryPanel.sources.memory.delete.cancel`,
        defaultMessage: `Cancel`,
        description: `Secondary button that closes saved-memory deletion confirmation from the ChatGPT Sources side panel without changing account memory.`,
      })),
      (o[7] = b))
    : (b = o[7]);
  let x;
  o[8] === u
    ? (x = o[9])
    : ((x = (0, v.jsx)(i, {
        color: `secondary`,
        type: `button`,
        onClick: u,
        children: b,
      })),
      (o[8] = u),
      (o[9] = x));
  let S;
  o[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, v.jsx)(i, {
        color: `danger`,
        type: `submit`,
        children: (0, v.jsx)(a, {
          id: `chatgptConversations.summaryPanel.sources.memory.delete.confirm`,
          defaultMessage: `Delete`,
          description: `Destructive confirmation button that permanently deletes the cited saved account memory from the ChatGPT Sources side panel.`,
        }),
      })),
      (o[10] = S))
    : (S = o[10]);
  let C;
  o[11] === x
    ? (C = o[12])
    : ((C = (0, v.jsxs)(l, { children: [x, S] })), (o[11] = x), (o[12] = C));
  let w;
  o[13] !== h || o[14] !== y || o[15] !== C
    ? ((w = (0, v.jsxs)(c, { as: `form`, onSubmit: h, children: [g, y, C] })),
      (o[13] = h),
      (o[14] = y),
      (o[15] = C),
      (o[16] = w))
    : (w = o[16]);
  let T;
  return (
    o[17] !== m || o[18] !== w
      ? ((T = (0, v.jsx)(d, { open: !0, onOpenChange: m, children: w })),
        (o[17] = m),
        (o[18] = w),
        (o[19] = T))
      : (T = o[19]),
    T
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = m()), o(), s(), h(), u(), (v = p()));
  }))();
}
y();
export { g as ChatGptSavedMemorySourceDeleteDialog };
//# sourceMappingURL=chatgpt-saved-memory-source-delete-dialog-4c7bf30a2bad.js.map
