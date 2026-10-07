import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  ZS as r,
  cfn as i,
  eC as a,
  eln as o,
  sfn as s,
  tC as c,
} from "./app-shared-122c56612a72.js";
import { n as l, t as u } from "./preview-e4d22276e03c.js";
function d(e) {
  let n = (0, p.c)(25),
    {
      libraryFileId: i,
      initialCardId: o,
      initialCard: s,
      analyticsContext: c,
      onSaved: l,
      onCardsChanged: d,
      onRecoverDraft: g,
      onClose: _,
    } = e,
    v;
  n[0] === o
    ? (v = n[1])
    : ((v = () =>
        o != null && typeof document < `u`
          ? document.querySelector(
              `[data-app-shell-main-surface]:not([data-app-shell-active-page="false"] *)`,
            )
          : null),
      (n[0] = o),
      (n[1] = v));
  let [y] = (0, m.useState)(v),
    b = `flex h-full w-full flex-col text-default ${o == null ? `bg-surface` : `bg-transparent`}`,
    x;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { onInteractOutside: f }), (n[2] = x))
    : (x = n[2]);
  let S;
  n[3] === _
    ? (S = n[4])
    : ((S = (e) => {
        e || _();
      }),
      (n[3] = _),
      (n[4] = S));
  let C;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, h.jsx)(a, {
        className: `sr-only`,
        children: (0, h.jsx)(t, {
          id: `libraryNext.flashcards.dialogTitle`,
          defaultMessage: `Flashcards`,
          description: `Accessible dialog title for viewing and editing a saved flashcard deck opened from a conversation.`,
        }),
      })),
      (n[5] = C))
    : (C = n[5]);
  let w;
  n[6] !== o || n[7] !== i
    ? ((w = JSON.stringify([i, o])), (n[6] = o), (n[7] = i), (n[8] = w))
    : (w = n[8]);
  let T = o == null ? void 0 : _,
    E;
  n[9] !== c ||
  n[10] !== s ||
  n[11] !== o ||
  n[12] !== i ||
  n[13] !== d ||
  n[14] !== _ ||
  n[15] !== g ||
  n[16] !== l ||
  n[17] !== w ||
  n[18] !== T
    ? ((E = (0, h.jsx)(
        u,
        {
          libraryFileId: i,
          initialCardId: o,
          initialCard: s,
          analyticsContext: c,
          onSaved: l,
          onCardsChanged: d,
          onRecoverDraft: g,
          onEditorClose: T,
          onViewerClose: _,
        },
        w,
      )),
      (n[9] = c),
      (n[10] = s),
      (n[11] = o),
      (n[12] = i),
      (n[13] = d),
      (n[14] = _),
      (n[15] = g),
      (n[16] = l),
      (n[17] = w),
      (n[18] = T),
      (n[19] = E))
    : (E = n[19]);
  let D;
  return (
    n[20] !== y || n[21] !== b || n[22] !== S || n[23] !== E
      ? ((D = (0, h.jsxs)(r, {
          open: !0,
          modal: !1,
          unstyledContent: !0,
          viewportSized: !0,
          portalContainer: y,
          contentClassName: b,
          showDialogClose: !1,
          contentProps: x,
          onOpenChange: S,
          children: [C, E],
        })),
        (n[20] = y),
        (n[21] = b),
        (n[22] = S),
        (n[23] = E),
        (n[24] = D))
      : (D = n[24]),
    D
  );
}
function f(e) {
  return e.preventDefault();
}
var p, m, h;
function g() {
  return (g = e(() => {
    ((p = s()), (m = i()), n(), c(), l(), (h = o()));
  }))();
}
g();
export { d as FlashcardsDialog };
//# sourceMappingURL=dialog-ce77c03f944a.js.map
