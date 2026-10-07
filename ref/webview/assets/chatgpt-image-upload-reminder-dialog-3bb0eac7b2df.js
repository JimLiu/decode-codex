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
function _(e) {
  let o = (0, y.c)(13),
    { onAcknowledge: s, onShown: u, overlayClassName: f } = e,
    m = (0, b.useRef)(!1),
    h;
  o[0] === s
    ? (h = o[1])
    : ((h = (e) => {
        (e.preventDefault(), e.stopPropagation(), s());
      }),
      (o[0] = s),
      (o[1] = h));
  let g = h,
    _;
  o[2] === u
    ? (_ = o[3])
    : ((_ = {
        onOpenAutoFocus: () => {
          m.current || ((m.current = !0), u?.());
        },
      }),
      (o[2] = u),
      (o[3] = _));
  let S;
  o[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, x.jsx)(p, {
        children: (0, x.jsx)(a, {
          id: `chatgptConversations.imageUploadReminder.title`,
          defaultMessage: `Check before sharing`,
          description: `Title of a privacy reminder asking teens to check photos for sensitive information when attaching them to ChatGPT`,
        }),
      })),
      (o[4] = S))
    : (S = o[4]);
  let C;
  o[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, x.jsx)(r, {
        children: (0, x.jsx)(n, {
          className: `select-none`,
          title: S,
          subtitle: (0, x.jsx)(t, {
            children: (0, x.jsx)(a, {
              id: `chatgptConversations.imageUploadReminder.description`,
              defaultMessage: `Before you upload, take a quick look to make sure you haven’t included anything sensitive`,
              description: `Privacy reminder asking teens to check photos for sensitive information when attaching them to ChatGPT; shown before selection or after a sensitive-image preview`,
            }),
          }),
        }),
      })),
      (o[5] = C))
    : (C = o[5]);
  let w;
  o[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, x.jsx)(r, {
        children: (0, x.jsx)(l, {
          children: (0, x.jsx)(i, {
            type: `submit`,
            children: (0, x.jsx)(a, {
              id: `chatgptConversations.imageUploadReminder.acknowledge`,
              defaultMessage: `Got it`,
              description: `Only button in the teen photo privacy reminder; acknowledges it and either opens the picker before selection or closes the reminder after an upload`,
            }),
          }),
        }),
      })),
      (o[6] = w))
    : (w = o[6]);
  let T;
  o[7] === g
    ? (T = o[8])
    : ((T = (0, x.jsxs)(c, { as: `form`, onSubmit: g, children: [C, w] })),
      (o[7] = g),
      (o[8] = T));
  let E;
  return (
    o[9] !== f || o[10] !== _ || o[11] !== T
      ? ((E = (0, x.jsx)(d, {
          open: !0,
          shouldIgnoreClickOutside: !0,
          showDialogClose: !1,
          size: `compact`,
          overlayClassName: f,
          onOpenChange: v,
          contentProps: _,
          children: T,
        })),
        (o[9] = f),
        (o[10] = _),
        (o[11] = T),
        (o[12] = E))
      : (E = o[12]),
    E
  );
}
function v() {}
var y, b, x;
function S() {
  return (S = e(() => {
    ((y = h()), (b = f()), o(), s(), g(), u(), (x = m()));
  }))();
}
export { S as n, _ as t };
//# sourceMappingURL=chatgpt-image-upload-reminder-dialog-3bb0eac7b2df.js.map
