import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  VS as o,
  bE as s,
  cfn as c,
  eln as l,
  sfn as u,
  xE as d,
} from "./app-shared-122c56612a72.js";
import { M$t as f, j$t as p } from "./app-initial-69cd8dbddec5.js";
import { i as m, r as h } from "./writing-block-surface-e355e6d61607.js";
import { n as g, t as _ } from "./writing-block-copy-button-323335c9d4b7.js";
function v(e) {
  let i = (0, b.c)(21),
    {
      className: a,
      content: o,
      onAddSelectedTextToChat: s,
      showCopyButton: c,
    } = e,
    l = c === void 0 || c,
    u = (0, x.useRef)(null),
    f = d(),
    m;
  i[0] !== o || i[1] !== s
    ? ((m = () => {
        let e = o.trim(),
          t = u.current;
        if (e.length === 0 || t == null) return;
        let n = t.ownerDocument.createRange();
        (n.selectNodeContents(t), s?.(e, n));
      }),
      (i[0] = o),
      (i[1] = s),
      (i[2] = m))
    : (m = i[2]);
  let g = m,
    v;
  i[3] === o ? (v = i[4]) : ((v = (e) => t(o, e)), (i[3] = o), (i[4] = v));
  let C = v,
    w = f ? `dark` : `light`,
    T;
  i[5] !== g || i[6] !== s
    ? ((T =
        s == null
          ? null
          : (0, S.jsxs)(n, {
              color: `outline`,
              size: `composer`,
              onMouseDown: y,
              onClick: g,
              children: [
                (0, S.jsx)(p, { "aria-hidden": `true`, className: `icon-2xs` }),
                (0, S.jsx)(r, {
                  id: `selectedTextOverlay.addToCodex`,
                  defaultMessage: `Add to chat`,
                  description: `Button label for adding currently selected text from an overlay anchored to that selection to the chat`,
                }),
              ],
            })),
      (i[5] = g),
      (i[6] = s),
      (i[7] = T))
    : (T = i[7]);
  let E;
  i[8] !== C || i[9] !== l
    ? ((E = l ? (0, S.jsx)(_, { className: `ms-auto`, onCopy: C }) : null),
      (i[8] = C),
      (i[9] = l),
      (i[10] = E))
    : (E = i[10]);
  let D;
  i[11] !== T || i[12] !== E
    ? ((D = (0, S.jsxs)(`div`, {
        "data-markdown-copy": `exclude`,
        className: `flex items-center px-2 pt-2 pb-2 font-sans text-sm text-codex-description select-none`,
        children: [T, E],
      })),
      (i[11] = T),
      (i[12] = E),
      (i[13] = D))
    : (D = i[13]);
  let O;
  i[14] === o
    ? (O = i[15])
    : ((O = (0, S.jsx)(`div`, {
        ref: u,
        className: `overflow-auto px-4 pt-2 pb-4 text-size-chat whitespace-pre-wrap [unicode-bidi:plaintext]`,
        dir: `auto`,
        children: o,
      })),
      (i[14] = o),
      (i[15] = O));
  let k;
  return (
    i[16] !== a || i[17] !== w || i[18] !== D || i[19] !== O
      ? ((k = (0, S.jsxs)(h, {
          "data-markdown-copy": `code-block`,
          className: a,
          "data-theme": w,
          children: [D, O],
        })),
        (i[16] = a),
        (i[17] = w),
        (i[18] = D),
        (i[19] = O),
        (i[20] = k))
      : (k = i[20]),
    k
  );
}
function y(e) {
  e.preventDefault();
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = u()), (x = c()), i(), a(), f(), o(), s(), g(), m(), (S = l()));
  }))();
}
C();
export { v as MarkdownWritingBlock };
//# sourceMappingURL=writing-block-a826abd0b5d3.js.map
