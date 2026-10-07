import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Qcn as s,
  Rin as ee,
  cfn as c,
  eln as l,
  f7t as u,
  m7t as d,
  sfn as f,
} from "./app-shared-122c56612a72.js";
import {
  Ma as p,
  Na as m,
  Yln as h,
  gt as g,
  hc as _,
  mt as v,
  qln as y,
  vc as b,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as te,
  t as ne,
} from "./image-tools-toolbar-e75e4683a53c.js";
import { n as T, t as re } from "./image-generation-addac2131b0e.js";
function E(e) {
  let n = (0, A.c)(53),
    { image: a, onClose: o } = e,
    s = d(t),
    c = ee(),
    [l, u] = (0, j.useState)(`view`),
    [f, m] = (0, j.useState)(``),
    [h, g] = (0, j.useState)(!1),
    [_, v] = (0, j.useState)(!1),
    [b, S] = (0, j.useState)(!1),
    [C, w] = (0, j.useState)(null),
    T = (0, j.useRef)(null),
    E = (0, j.useRef)(null),
    P = (0, j.useRef)(`pen`),
    F = (0, j.useRef)(null),
    I,
    L;
  (n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = () => () => F.current?.abort()), (L = []), (n[0] = I), (n[1] = L))
    : ((I = n[0]), (L = n[1])),
    (0, j.useEffect)(I, L));
  let R = (a.naturalWidth ?? 0) * (a.naturalHeight ?? 0) > 2e7,
    z;
  n[2] === R
    ? (z = n[3])
    : ((z = (e) => {
        if (R) {
          S(!0);
          return;
        }
        ((P.current = e), T.current?.editor.setTool(e), u(`markup`));
      }),
      (n[2] = R),
      (n[3] = z));
  let B = z,
    V;
  n[4] !== a || n[5] !== l || n[6] !== o || n[7] !== f || n[8] !== s
    ? ((V = async (e) => {
        if (a.onApply == null || F.current != null) return;
        let t = new AbortController();
        ((F.current = t), S(!1), v(!0));
        try {
          let n = a.file,
            r = f.trim();
          if (l === `markup` && T.current != null) {
            (T.current.commitComment(),
              T.current.editor.commitPendingTextEdit());
            let e = T.current.editor.getSnapshot().effectiveDocument,
              t = await O(a.file, e, r);
            ((n = t.image),
              (r = `Apply the edits indicated by the markup and comments on this image. Preserve everything else.\n${t.prompt}`));
          } else
            e != null &&
              ((n = await k(a.file, e)),
              (r = `Remove the areas highlighted in red and fill them naturally to match their surroundings. Remove the red highlight. Preserve everything else.\n${r}`));
          let i = await re({ scope: s, prompt: r, image: n, signal: t.signal });
          if ((t.signal.throwIfAborted(), !(await a.onApply(i, t.signal)))) {
            ((F.current = null), v(!1), S(!0));
            return;
          }
          o();
        } catch {
          t.signal.aborted || ((F.current = null), v(!1), S(!0));
        }
      }),
      (n[4] = a),
      (n[5] = l),
      (n[6] = o),
      (n[7] = f),
      (n[8] = s),
      (n[9] = V))
    : (V = n[9]);
  let H = V,
    U = a.title ?? void 0,
    W;
  n[10] === o
    ? (W = n[11])
    : ((W = (e) => {
        e || (F.current?.abort(), o());
      }),
      (n[10] = o),
      (n[11] = W));
  let G, K;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (e) => {
        (e != null &&
          E.current !== e.editor &&
          ((E.current = e.editor), e.editor.setTool(P.current)),
          (T.current = e));
      }),
      (K = () => u(`view`)),
      (n[12] = G),
      (n[13] = K))
    : ((G = n[12]), (K = n[13]));
  let q;
  n[14] === C
    ? (q = n[15])
    : ((q = (e) => (C == null ? null : (0, M.createPortal)(e, C))),
      (n[14] = C),
      (n[15] = q));
  let J;
  n[16] !== B ||
  n[17] !== R ||
  n[18] !== a.onApply ||
  n[19] !== c ||
  n[20] !== h ||
  n[21] !== _
    ? ((J =
        a.onApply == null
          ? null
          : (0, N.jsx)(ne, {
              canEditImage: !_,
              downloadAction: null,
              isLoading: _,
              isSubmittingBackgroundRemoval: _,
              isSubmittingResize: _,
              onMarkup: () => B(`pen`),
              onComment: () => B(`comment`),
              onErase: () => {
                if (R) {
                  S(!0);
                  return;
                }
                u(`remove`);
              },
              onRemoveBackground: () => {
                m(
                  c.formatMessage({
                    id: `multiplayer.image.removeBackground`,
                    defaultMessage: `Remove the background and make it transparent, preserving the foreground subjects`,
                    description: `Editable instruction in a shared note's image editor after selecting Remove BG. Apply edits runs this instruction without opening a chat.`,
                  }),
                );
              },
              onResize: (e) => {
                m(
                  c.formatMessage(
                    {
                      id: `multiplayer.image.resize`,
                      defaultMessage: `Resize to {ratio}, preserving the subjects and extending the surrounding scene as needed`,
                      description: `Editable image generation instruction in a shared note after selecting an aspect ratio. The ratio placeholder is an aspect ratio such as 16:9.`,
                    },
                    { ratio: e },
                  ),
                );
              },
              resizeMenuOpen: h,
              onResizeMenuOpenChange: g,
              variant: `imageTools`,
            })),
      (n[16] = B),
      (n[17] = R),
      (n[18] = a.onApply),
      (n[19] = c),
      (n[20] = h),
      (n[21] = _),
      (n[22] = J))
    : (J = n[22]);
  let Y;
  n[23] !== H || n[24] !== l || n[25] !== _
    ? ((Y = (e, t, n) =>
        l === `remove`
          ? (0, N.jsx)(te, {
              imageSize: t,
              isSubmitting: _,
              onCancel: () => u(`view`),
              onSubmit: (e) => void H(e),
              renderToolbar: n,
              toolbarVariant: `imageTools`,
              viewport: e,
            })
          : null),
      (n[23] = H),
      (n[24] = l),
      (n[25] = _),
      (n[26] = Y))
    : (Y = n[26]);
  let X;
  n[27] !== a.alt ||
  n[28] !== a.src ||
  n[29] !== l ||
  n[30] !== _ ||
  n[31] !== J ||
  n[32] !== Y ||
  n[33] !== q
    ? ((X = (0, N.jsx)(x, {
        mode: l,
        src: a.src,
        alt: a.alt,
        imageId: a.src,
        isSubmitting: _,
        showCommentTool: !0,
        previewOverlay: !0,
        toolbarVariant: `imageTools`,
        zoomControlContainer: null,
        markupEditorRef: G,
        onCancel: K,
        renderToolbar: q,
        toolbarControls: J,
        renderOverlay: Y,
      })),
      (n[27] = a.alt),
      (n[28] = a.src),
      (n[29] = l),
      (n[30] = _),
      (n[31] = J),
      (n[32] = Y),
      (n[33] = q),
      (n[34] = X))
    : (X = n[34]);
  let Z;
  n[35] !== H ||
  n[36] !== b ||
  n[37] !== a.onApply ||
  n[38] !== c ||
  n[39] !== l ||
  n[40] !== f ||
  n[41] !== _
    ? ((Z =
        a.onApply == null
          ? null
          : (0, N.jsxs)(`form`, {
              className: `@container flex w-full shrink-0 flex-col items-center gap-2 pt-4`,
              onSubmit: (e) => {
                (e.preventDefault(), l !== `remove` && H());
              },
              children: [
                (0, N.jsxs)(`div`, {
                  className: `flex w-full max-w-6xl flex-wrap items-center justify-center gap-3`,
                  children: [
                    (0, N.jsx)(`div`, {
                      ref: w,
                      className: `max-w-full shrink-0`,
                      inert: _,
                    }),
                    (0, N.jsxs)(`div`, {
                      className: `flex min-w-0 flex-1 basis-96 items-center gap-2`,
                      children: [
                        (0, N.jsx)(y, {
                          name: `note-image-instruction`,
                          "aria-label": c.formatMessage({
                            id: `multiplayer.image.editPrompt`,
                            defaultMessage: `Describe your image edits`,
                            description: `Accessible label and placeholder for the instruction field in a shared Library note image editor. Changes are applied directly to the note image, not sent to a chat.`,
                          }),
                          placeholder: c.formatMessage({
                            id: `multiplayer.image.editPrompt`,
                            defaultMessage: `Describe your image edits`,
                            description: `Accessible label and placeholder for the instruction field in a shared Library note image editor. Changes are applied directly to the note image, not sent to a chat.`,
                          }),
                          value: f,
                          disabled: _,
                          onChange: (e) => m(e.target.value),
                        }),
                        l === `remove`
                          ? null
                          : (0, N.jsx)(r, {
                              type: `submit`,
                              color: `primary`,
                              loading: _,
                              disabled: _ || (l === `view` && f.trim() === ``),
                              children: (0, N.jsx)(i, {
                                id: `multiplayer.image.applyEdits`,
                                defaultMessage: `Apply edits`,
                                description: `Button in a shared Library note image editor. Generates the requested image changes and replaces this image in the note without starting a chat.`,
                              }),
                            }),
                      ],
                    }),
                  ],
                }),
                b
                  ? (0, N.jsx)(`p`, {
                      role: `alert`,
                      className: `text-sm text-danger`,
                      children: (0, N.jsx)(i, {
                        id: `multiplayer.image.editError`,
                        defaultMessage: `Couldn’t apply the edits. Your original image hasn’t changed`,
                        description: `Error in a shared Library note image editor after generation or saving fails. The original note image is preserved and the user can retry.`,
                      }),
                    })
                  : null,
              ],
            })),
      (n[35] = H),
      (n[36] = b),
      (n[37] = a.onApply),
      (n[38] = c),
      (n[39] = l),
      (n[40] = f),
      (n[41] = _),
      (n[42] = Z))
    : (Z = n[42]);
  let Q;
  n[43] !== X || n[44] !== Z
    ? ((Q = (0, N.jsxs)(`div`, {
        className: `flex h-full min-h-0 w-full flex-col`,
        children: [X, Z],
      })),
      (n[43] = X),
      (n[44] = Z),
      (n[45] = Q))
    : (Q = n[45]);
  let $;
  return (
    n[46] !== a.alt ||
    n[47] !== a.file.name ||
    n[48] !== a.src ||
    n[49] !== Q ||
    n[50] !== U ||
    n[51] !== W
      ? (($ = (0, N.jsx)(p, {
          src: a.src,
          alt: a.alt,
          caption: U,
          downloadFileName: a.file.name,
          open: !0,
          showZoomControls: !1,
          onOpenChange: W,
          onCloseAutoFocus: D,
          previewContent: Q,
        })),
        (n[46] = a.alt),
        (n[47] = a.file.name),
        (n[48] = a.src),
        (n[49] = Q),
        (n[50] = U),
        (n[51] = W),
        (n[52] = $))
      : ($ = n[52]),
    $
  );
}
function D(e) {
  return e.preventDefault();
}
async function O(e, t, n) {
  let r = await createImageBitmap(e);
  try {
    let { exportImageMarkup: e } = await g(),
      i = await e(t, r, n, (e, t) => {
        e.drawImage(r, 0, 0, t.width, t.height);
      });
    if (i == null) throw Error(`Could not export image edits`);
    return {
      image: new File([i.overlay], `note-image-markup.png`, {
        type: `image/png`,
      }),
      prompt: i.promptText,
    };
  } finally {
    r.close();
  }
}
async function k(e, t) {
  let n = await createImageBitmap(e),
    r;
  try {
    if (n.width * n.height > 2e7)
      throw Error(`Image exceeds the markup canvas pixel budget`);
    r = await createImageBitmap(_(t, `mask.png`).file);
    let e = document.createElement(`canvas`);
    ((e.width = n.width), (e.height = n.height));
    let i = e.getContext(`2d`);
    if (i == null) throw Error(`Could not prepare erase selection`);
    i.drawImage(r, 0, 0, e.width, e.height);
    let a = i.getImageData(0, 0, e.width, e.height);
    for (let e = 0; e < a.data.length; e += 4)
      ((a.data[e + 3] = Math.round(a.data[e] * 0.65)),
        (a.data[e] = 255),
        (a.data[e + 1] = 0),
        (a.data[e + 2] = 0));
    (i.putImageData(a, 0, 0),
      (i.globalCompositeOperation = `destination-over`),
      i.drawImage(n, 0, 0));
    let o = await new Promise((t) => e.toBlob(t, `image/png`));
    if (o == null) throw Error(`Could not export erase selection`);
    return new File([o], `note-image-erase.png`, { type: `image/png` });
  } finally {
    (n.close(), r?.close());
  }
}
var A, j, M, N;
function P() {
  return (P = e(() => {
    ((A = f()),
      v(),
      u(),
      (j = c()),
      (M = s()),
      a(),
      o(),
      h(),
      w(),
      S(),
      C(),
      m(),
      n(),
      b(),
      T(),
      (N = l()));
  }))();
}
P();
export { E as NoteImageEditor };
//# sourceMappingURL=image-editor-329db65aed69.js.map
