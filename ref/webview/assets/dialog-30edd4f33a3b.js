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
  let o = (0, _.c)(24),
    { onClose: s, onCloseAutoFocus: u, onStop: p } = e,
    m;
  o[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, v.jsx)(a, {
        id: `chatgptConversations.keyboardStop.title`,
        defaultMessage: `Stop this response?`,
        description: `Title of the confirmation dialog shown when a user presses Escape after ChatGPT has been generating a response for at least ten seconds. Asks whether to stop that response.`,
      })),
      (o[0] = m))
    : (m = o[0]);
  let h = m,
    g;
  o[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, v.jsx)(a, {
        id: `chatgptConversations.keyboardStop.description`,
        defaultMessage: `You can ask again or send a follow-up anytime`,
        description: `Reassuring body in the Escape stop-response confirmation dialog. Stopping generation does not prevent the user from asking again or sending a follow-up in this chat.`,
      })),
      (o[1] = g))
    : (g = o[1]);
  let y = g,
    b;
  o[2] === s
    ? (b = o[3])
    : ((b = (e) => {
        e || s();
      }),
      (o[2] = s),
      (o[3] = b));
  let x;
  o[4] === u
    ? (x = o[5])
    : ((x = { onCloseAutoFocus: u }), (o[4] = u), (o[5] = x));
  let S;
  o[6] === p
    ? (S = o[7])
    : ((S = (e) => {
        (e.preventDefault(), p());
      }),
      (o[6] = p),
      (o[7] = S));
  let C, w;
  o[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, v.jsx)(f, { className: `sr-only`, children: h })),
      (w = (0, v.jsx)(t, { className: `sr-only`, children: y })),
      (o[8] = C),
      (o[9] = w))
    : ((C = o[8]), (w = o[9]));
  let T;
  o[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, v.jsx)(r, {
        children: (0, v.jsx)(n, { title: h, subtitle: y }),
      })),
      (o[10] = T))
    : (T = o[10]);
  let E;
  o[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, v.jsx)(a, {
        id: `chatgptConversations.keyboardStop.keepThinking`,
        defaultMessage: `Keep thinking`,
        description: `Button in the Escape stop-response confirmation dialog. Closes the dialog and lets ChatGPT continue generating its current response without stopping it.`,
      })),
      (o[11] = E))
    : (E = o[11]);
  let D;
  o[12] === s
    ? (D = o[13])
    : ((D = (0, v.jsx)(i, {
        autoFocus: !0,
        color: `secondary`,
        type: `button`,
        onClick: s,
        children: E,
      })),
      (o[12] = s),
      (o[13] = D));
  let O;
  o[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, v.jsx)(i, {
        type: `submit`,
        children: (0, v.jsx)(a, {
          id: `chatgptConversations.keyboardStop.stop`,
          defaultMessage: `Stop`,
          description: `Primary confirmation button in the Escape stop-response dialog. Stops the current ChatGPT response without sending the user's draft.`,
        }),
      })),
      (o[14] = O))
    : (O = o[14]);
  let k;
  o[15] === D
    ? (k = o[16])
    : ((k = (0, v.jsx)(r, { children: (0, v.jsxs)(l, { children: [D, O] }) })),
      (o[15] = D),
      (o[16] = k));
  let A;
  o[17] !== k || o[18] !== S
    ? ((A = (0, v.jsxs)(c, {
        as: `form`,
        onSubmit: S,
        children: [C, w, T, k],
      })),
      (o[17] = k),
      (o[18] = S),
      (o[19] = A))
    : (A = o[19]);
  let j;
  return (
    o[20] !== A || o[21] !== b || o[22] !== x
      ? ((j = (0, v.jsx)(d, {
          open: !0,
          onOpenChange: b,
          size: `compact`,
          contentProps: x,
          children: A,
        })),
        (o[20] = A),
        (o[21] = b),
        (o[22] = x),
        (o[23] = j))
      : (j = o[23]),
    j
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = m()), o(), s(), h(), u(), (v = p()));
  }))();
}
y();
export { g as KeyboardStopDialog };
//# sourceMappingURL=dialog-30edd4f33a3b.js.map
