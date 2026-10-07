import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  dE as i,
  eln as a,
  fE as o,
  pE as ee,
  sfn as s,
  vYt as c,
} from "./app-shared-122c56612a72.js";
import {
  n as l,
  t as te,
} from "./annotation-comment-editor-card-258540fbd451.js";
import {
  i as ne,
  r as u,
  t as re,
} from "./comment-light-dismiss-2e7d3c108ee9.js";
function d(e) {
  let t = (0, f.c)(54),
    {
      draftBody: r,
      editAnnotation: i,
      onBodyChange: a,
      onCancel: s,
      onDirectSubmit: c,
      onEscape: l,
      onLightDismissibilityChange: u,
      onSubmit: d,
    } = e,
    h = n(),
    g = ee(),
    _ = (0, p.useRef)(!1),
    v = (0, p.useRef)(!0),
    y = (0, p.useRef)(!1),
    b = (0, p.useRef)(!1),
    x = (0, p.useRef)(void 0),
    S = (0, p.useRef)(null),
    { shake: C } = ne(S),
    [w, T] = (0, p.useState)(i == null ? 44 : 120),
    E = i == null ? 0 : 88,
    D =
      i == null
        ? `response-text-annotation`
        : `response-text-annotation-${i.id}`,
    O;
  t[0] === i
    ? (O = t[1])
    : ((O = i == null ? { mode: `create` } : { mode: `edit`, commentId: i.id }),
      (t[0] = i),
      (t[1] = O));
  let k = i?.body ?? ``,
    A;
  t[2] !== r || t[3] !== D || t[4] !== O || t[5] !== k
    ? ((A = {
        sessionId: D,
        target: O,
        body: k,
        draftBody: r,
        cwd: null,
        previewAlignment: `end`,
        surfaceMode: `editor`,
      }),
      (t[2] = r),
      (t[3] = D),
      (t[4] = O),
      (t[5] = k),
      (t[6] = A))
    : (A = t[6]);
  let j = A,
    M;
  t[7] === g
    ? (M = t[8])
    : ((M = (e, t) => {
        t != null && t.height > 0 && T(o(t.height, g));
      }),
      (t[7] = g),
      (t[8] = M));
  let N = M,
    P;
  t[9] === u
    ? (P = t[10])
    : ((P = (e) => {
        ((v.current = e), (_.current = !1), u?.(e));
      }),
      (t[9] = u),
      (t[10] = P));
  let F = P,
    I;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (e) => {
        ((y.current = e), (_.current = !1));
      }),
      (t[11] = I))
    : (I = t[11]);
  let ie = I,
    L;
  t[12] === C
    ? (L = t[13])
    : ((L = () =>
        (y.current
          ? `shake`
          : re({
              isLightDismissArmed: _.current,
              isLightDismissible: v.current,
            })) === `dismiss` || ((_.current = !0), C(), !1)),
      (t[12] = C),
      (t[13] = L));
  let R = L,
    z,
    B;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = { width: 294 }),
      (z = (e) => {
        x.current != null &&
          e.currentTarget.ownerDocument.defaultView?.cancelAnimationFrame(
            x.current,
          );
      }),
      (t[14] = z),
      (t[15] = B))
    : ((z = t[14]), (B = t[15]));
  let V;
  t[16] !== s || t[17] !== R
    ? ((V = (e) => {
        let t = e.currentTarget;
        x.current = t.ownerDocument.defaultView?.requestAnimationFrame(() => {
          if (t.isConnected && t.ownerDocument.hasFocus() && !b.current) {
            if (R()) {
              s();
              return;
            }
            t.querySelector(
              `[contenteditable="true"], input, textarea`,
            )?.focus();
          }
        });
      }),
      (t[16] = s),
      (t[17] = R),
      (t[18] = V))
    : (V = t[18]);
  let H;
  t[19] === E
    ? (H = t[20])
    : ((H = (0, m.jsx)(`div`, {
        className: `hidden group-has-[[data-browser-comment-editor-tray-surface]]/annotation-editor:block`,
        style: { height: E },
      })),
      (t[19] = E),
      (t[20] = H));
  let U = -E,
    W;
  t[21] !== w || t[22] !== U
    ? ((W = { height: w, top: U }), (t[21] = w), (t[22] = U), (t[23] = W))
    : (W = t[23]);
  let G;
  t[24] === h
    ? (G = t[25])
    : ((G = h.formatMessage({
        id: `selectedTextAnnotationEditor.noteAriaLabel`,
        defaultMessage: `Note`,
        description: `Accessible label for a note attached to selected response text`,
      })),
      (t[24] = h),
      (t[25] = G));
  let K;
  t[26] === h
    ? (K = t[27])
    : ((K = h.formatMessage({
        id: `selectedTextAnnotationEditor.placeholder`,
        defaultMessage: `Add an optional comment…`,
        description: `Placeholder for a note attached to selected response text`,
      })),
      (t[26] = h),
      (t[27] = K));
  let q = 120 + E,
    J;
  t[28] === i
    ? (J = t[29])
    : ((J = () => i?.onDelete()), (t[28] = i), (t[29] = J));
  let Y;
  t[30] === c
    ? (Y = t[31])
    : ((Y = (e) => {
        let { body: t } = e;
        b.current ||
          ((b.current = !0),
          (async () => c(t))().finally(() => {
            b.current = !1;
          }));
      }),
      (t[30] = c),
      (t[31] = Y));
  let X;
  t[32] === d
    ? (X = t[33])
    : ((X = (e) => {
        let { body: t } = e;
        return d(t);
      }),
      (t[32] = d),
      (t[33] = X));
  let Z;
  t[34] !== F ||
  t[35] !== N ||
  t[36] !== a ||
  t[37] !== s ||
  t[38] !== l ||
  t[39] !== j ||
  t[40] !== G ||
  t[41] !== K ||
  t[42] !== q ||
  t[43] !== J ||
  t[44] !== Y ||
  t[45] !== X
    ? ((Z = (0, m.jsx)(te, {
        enableRichText: !0,
        enableSuggestions: !1,
        allowImageAttachments: !1,
        allowEmptySubmit: !0,
        defaultCreateSubmitMode: `saved`,
        inputAriaLabel: G,
        keyboardEventTarget: window,
        placeholder: K,
        session: j,
        showAdjustEntry: !1,
        windowHeight: q,
        onBodyChange: a,
        onCancel: s,
        onDelete: J,
        onDirectSubmit: Y,
        onEscape: l,
        onDictationBusyChange: ie,
        onLightDismissibilityChange: F,
        onMounted: N,
        onSubmit: X,
      })),
      (t[34] = F),
      (t[35] = N),
      (t[36] = a),
      (t[37] = s),
      (t[38] = l),
      (t[39] = j),
      (t[40] = G),
      (t[41] = K),
      (t[42] = q),
      (t[43] = J),
      (t[44] = Y),
      (t[45] = X),
      (t[46] = Z))
    : (Z = t[46]);
  let Q;
  t[47] !== W || t[48] !== Z
    ? ((Q = (0, m.jsx)(`div`, {
        ref: S,
        className: `relative w-full`,
        style: W,
        children: Z,
      })),
      (t[47] = W),
      (t[48] = Z),
      (t[49] = Q))
    : (Q = t[49]);
  let $;
  return (
    t[50] !== V || t[51] !== H || t[52] !== Q
      ? (($ = (0, m.jsxs)(`div`, {
          "data-selected-text-annotation-editor": !0,
          className: `group/annotation-editor pointer-events-auto relative max-w-full overflow-visible`,
          style: B,
          onFocusCapture: z,
          onBlurCapture: V,
          children: [H, Q],
        })),
        (t[50] = V),
        (t[51] = H),
        (t[52] = Q),
        (t[53] = $))
      : ($ = t[53]),
    $
  );
}
var f, p, m;
function h() {
  return (h = e(() => {
    ((f = s()), c(), (p = r()), t(), i(), l(), u(), (m = a()));
  }))();
}
h();
export { d as SelectedTextAnnotationEditor };
//# sourceMappingURL=annotation-editor-78c9fe8a9b9d.js.map
