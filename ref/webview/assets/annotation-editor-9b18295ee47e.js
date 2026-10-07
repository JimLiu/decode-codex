import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  QFt as r,
  Rin as i,
  ZFt as a,
  ZS as o,
  cfn as s,
  dE as c,
  eC as l,
  eln as u,
  fE as d,
  pE as f,
  sfn as p,
  tC as m,
  vYt as h,
} from "./app-shared-122c56612a72.js";
import { bGt as g, vGt as _ } from "./app-initial-69cd8dbddec5.js";
import {
  n as v,
  t as y,
} from "./annotation-comment-editor-card-258540fbd451.js";
function b(e) {
  let n = (0, x.c)(40),
    {
      dictationProductSurface: r,
      annotation: s,
      cwd: c,
      onClose: u,
      onRemove: p,
      onSave: m,
    } = e,
    h = i(),
    g = (0, S.useContext)(_),
    v = f(),
    [b, w] = (0, S.useState)(120),
    [T, E] = (0, S.useState)(!0),
    D = s.localBrowserDesignChange?.group,
    O;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = { "aria-describedby": void 0, style: { maxWidth: 294 } }),
      (n[0] = O))
    : (O = n[0]);
  let k = !T,
    A;
  n[1] === u
    ? (A = n[2])
    : ((A = (e) => {
        e || u();
      }),
      (n[1] = u),
      (n[2] = A));
  let j;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, C.jsx)(l, {
        className: `sr-only`,
        children: (0, C.jsx)(t, {
          id: `composer.annotationEditor.title`,
          defaultMessage: `Edit annotation`,
          description: `Title of the editor for an annotation attached to the composer`,
        }),
      })),
      (n[3] = j))
    : (j = n[3]);
  let M;
  n[4] === b ? (M = n[5]) : ((M = { height: b }), (n[4] = b), (n[5] = M));
  let N =
      D != null &&
      (D.declarations.length > 0 ||
        D.text != null ||
        (D.annotationControlChanges?.length ?? 0) > 0),
    P;
  n[6] === h
    ? (P = n[7])
    : ((P = h.formatMessage({
        id: `composer.annotationEditor.comment`,
        defaultMessage: `Annotation comment`,
        description: `Accessible label for editing an annotation's comment from the composer`,
      })),
      (n[6] = h),
      (n[7] = P));
  let F;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = { mode: `edit`, commentId: `composer-annotation` }), (n[8] = F))
    : (F = n[8]);
  let I;
  n[9] !== s || n[10] !== D
    ? ((I = D == null ? a(s) : (D.comment ?? ``)),
      (n[9] = s),
      (n[10] = D),
      (n[11] = I))
    : (I = n[11]);
  let L;
  n[12] !== s.localBrowserAttachedImages || n[13] !== c || n[14] !== I
    ? ((L = {
        sessionId: `composer-annotation-edit`,
        target: F,
        body: I,
        attachedImages: s.localBrowserAttachedImages,
        cwd: c,
        previewAlignment: `center`,
        surfaceMode: `editor`,
      }),
      (n[12] = s.localBrowserAttachedImages),
      (n[13] = c),
      (n[14] = I),
      (n[15] = L))
    : (L = n[15]);
  let R;
  n[16] === m
    ? (R = n[17])
    : ((R = (e) => {
        let { body: t } = e;
        return m(t);
      }),
      (n[16] = m),
      (n[17] = R));
  let z;
  n[18] === v
    ? (z = n[19])
    : ((z = (e, t) => {
        t != null && w(d(t.height, v));
      }),
      (n[18] = v),
      (n[19] = z));
  let B;
  n[20] === m
    ? (B = n[21])
    : ((B = (e) => {
        let { body: t } = e;
        return m(t);
      }),
      (n[20] = m),
      (n[21] = B));
  let V;
  n[22] !== r ||
  n[23] !== u ||
  n[24] !== p ||
  n[25] !== L ||
  n[26] !== R ||
  n[27] !== z ||
  n[28] !== B ||
  n[29] !== N ||
  n[30] !== P
    ? ((V = (0, C.jsx)(y, {
        dictationProductSurface: r,
        allowDirectSubmit: !1,
        allowEmptySubmit: N,
        allowImageAttachments: !1,
        inputAriaLabel: P,
        session: L,
        showAdjustEntry: !1,
        windowHeight: 120,
        onCancel: u,
        onDelete: p,
        onDirectSubmit: R,
        onEscape: u,
        onLightDismissibilityChange: E,
        onMounted: z,
        onSubmit: B,
      })),
      (n[22] = r),
      (n[23] = u),
      (n[24] = p),
      (n[25] = L),
      (n[26] = R),
      (n[27] = z),
      (n[28] = B),
      (n[29] = N),
      (n[30] = P),
      (n[31] = V))
    : (V = n[31]);
  let H;
  n[32] !== V || n[33] !== M
    ? ((H = (0, C.jsx)(`div`, {
        className: `relative max-w-full`,
        style: M,
        children: V,
      })),
      (n[32] = V),
      (n[33] = M),
      (n[34] = H))
    : (H = n[34]);
  let U;
  return (
    n[35] !== g || n[36] !== H || n[37] !== k || n[38] !== A
      ? ((U = (0, C.jsxs)(o, {
          open: !0,
          contentClassName: `top-toolbar inset-x-4 mt-4`,
          contentPosition: `anchored`,
          contentProps: O,
          portalContainer: g,
          showDialogClose: !1,
          shouldIgnoreClickOutside: k,
          unstyledContent: !0,
          onOpenChange: A,
          children: [j, H],
        })),
        (n[35] = g),
        (n[36] = H),
        (n[37] = k),
        (n[38] = A),
        (n[39] = U))
      : (U = n[39]),
    U
  );
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = p()), h(), r(), (S = s()), n(), g(), c(), v(), m(), (C = u()));
  }))();
}
w();
export { b as ComposerAnnotationEditor };
//# sourceMappingURL=annotation-editor-9b18295ee47e.js.map
