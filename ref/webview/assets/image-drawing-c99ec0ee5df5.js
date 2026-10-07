import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  Oin as r,
  Rin as i,
  TE as a,
  UPt as o,
  YPt as s,
  bE as c,
  cfn as l,
  eln as u,
  f7t as d,
  m7t as f,
  sfn as p,
  wE as m,
  xE as h,
} from "./app-shared-122c56612a72.js";
import { mt as g, vt as _ } from "./app-initial-69cd8dbddec5.js";
import { n as v, t as y } from "./sketch-df4e03bdab5b.js";
import { n as b, t as x } from "./image-generation-addac2131b0e.js";
function S(e) {
  let n = (0, C.c)(25),
    { onInsert: r, onClose: a } = e,
    o = f(t),
    c = i(),
    l = h(),
    u;
  n[0] === l
    ? (u = n[1])
    : ((u = () => v({ style: { color: l ? `#ffffff` : `#111827` } })),
      (n[0] = l),
      (n[1] = u));
  let [d] = (0, w.useState)(u),
    [p, m] = (0, w.useState)(!1),
    g = (0, w.useRef)(null),
    _,
    y;
  (n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = () => () => g.current?.abort()), (y = []), (n[2] = _), (n[3] = y))
    : ((_ = n[2]), (y = n[3])),
    (0, w.useEffect)(_, y));
  let b;
  n[4] !== c || n[5] !== o
    ? ((b = (e) => {
        e.signal.aborted ||
          (o.get(s).danger(
            c.formatMessage({
              id: `multiplayer.image.generateError`,
              defaultMessage: `Couldn’t create the image. Your drawing is still here`,
              description: `Toast in a shared Library note after generating an image from a drawing fails. Reassures the user that their drawing is preserved so they can retry.`,
            }),
            {
              errorAnalytics: { toastId: `multiplayer.image.generateError` },
            },
          ),
          (g.current = null),
          m(!1));
      }),
      (n[4] = c),
      (n[5] = o),
      (n[6] = b))
    : (b = n[6]);
  let S = b,
    D;
  n[7] !== d ||
  n[8] !== l ||
  n[9] !== a ||
  n[10] !== r ||
  n[11] !== S ||
  n[12] !== o
    ? ((D = async () => {
        if (g.current != null) return;
        let e = new AbortController();
        ((g.current = e), m(!0));
        try {
          d.commitPendingTextEdit();
          let t = await d.export({
            backgroundColor: l ? `#212121` : `#ffffff`,
          });
          if (t.kind !== `success`) {
            S(e);
            return;
          }
          let n = await x({
            scope: o,
            prompt: `Create an image from this sketch. Preserve its composition, subjects, colors, and handwritten details. Return only the image.`,
            image: new File([t.blob], `note-sketch.png`, { type: `image/png` }),
            signal: e.signal,
          });
          if ((e.signal.throwIfAborted(), !r(n))) {
            S(e);
            return;
          }
          a();
        } catch {
          S(e);
        }
      }),
      (n[7] = d),
      (n[8] = l),
      (n[9] = a),
      (n[10] = r),
      (n[11] = S),
      (n[12] = o),
      (n[13] = D))
    : (D = n[13]);
  let O = D,
    k;
  n[14] === c
    ? (k = n[15])
    : ((k = c.formatMessage({
        id: `multiplayer.image.generate`,
        defaultMessage: `Generate image`,
        description: `Accessible label and tooltip on the drawing canvas submit button in a shared Library note. Generates an image from the drawing and inserts it into the note without opening a chat.`,
      })),
      (n[14] = c),
      (n[15] = k));
  let A = l === !0,
    j;
  n[16] === a
    ? (j = n[17])
    : ((j = () => {
        (g.current?.abort(), a());
      }),
      (n[16] = a),
      (n[17] = j));
  let M;
  return (
    n[18] !== d ||
    n[19] !== O ||
    n[20] !== p ||
    n[21] !== k ||
    n[22] !== A ||
    n[23] !== j
      ? ((M = (0, T.jsx)(E, {
          allowCloseWhileSaving: !0,
          editor: d,
          canSave: !0,
          doneLabel: k,
          isSaving: p,
          isDarkMode: A,
          onDone: O,
          onRequestClose: j,
        })),
        (n[18] = d),
        (n[19] = O),
        (n[20] = p),
        (n[21] = k),
        (n[22] = A),
        (n[23] = j),
        (n[24] = M))
      : (M = n[24]),
    M
  );
}
var C, w, T, E;
function D() {
  return (D = e(() => {
    ((C = p()),
      g(),
      y(),
      d(),
      (w = l()),
      r(),
      m(),
      o(),
      n(),
      c(),
      b(),
      (T = u()),
      (E = a(_)));
  }))();
}
D();
export { S as NoteImageDrawing };
//# sourceMappingURL=image-drawing-c99ec0ee5df5.js.map
