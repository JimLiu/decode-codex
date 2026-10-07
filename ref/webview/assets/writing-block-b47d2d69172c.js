import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  GJt as n,
  KJt as r,
  ME as i,
  Oin as a,
  PE as o,
  QT as s,
  Rin as c,
  XT as l,
  Y4 as u,
  Y5t as d,
  eln as f,
  ex as p,
  f7t as m,
  i7t as h,
  ikt as g,
  m7t as _,
  mkt as v,
  oC as y,
  pC as b,
  sfn as x,
  t8 as S,
  vtt as C,
  y7t as w,
} from "./app-shared-122c56612a72.js";
import {
  dst as T,
  hst as E,
  lh as D,
  oh as O,
} from "./app-initial-69cd8dbddec5.js";
import { i as k, n as A } from "./writing-block-surface-e355e6d61607.js";
import { n as j, t as M } from "./document-e5cafde143b8.js";
function N(e) {
  let t = (0, P.c)(25),
    {
      appearance: r,
      documentId: a,
      isExpanded: o,
      renderFrame: s,
      showOpenNote: d,
      title: f,
    } = e,
    m = o !== void 0 && o,
    v = d === void 0 || d,
    b = _(n),
    x = c(),
    C = h(),
    T = w(g),
    O = w(E),
    k = r !== `viewer` && !m,
    j;
  t[0] === x
    ? (j = t[1])
    : ((j = x.formatMessage({
        id: `multiplayer.openNote`,
        defaultMessage: `Open note`,
        description: `Tooltip and accessible name for opening a shared note from a conversation in the Library editor`,
      })),
      (t[0] = x),
      (t[1] = j));
  let N = j,
    I;
  t[2] !== T || t[3] !== a || t[4] !== b || t[5] !== O || t[6] !== f
    ? ((I =
        O && T != null
          ? () => {
              D(b, {
                accountId: T,
                fileName: f,
                libraryFileId: a,
                resourceKind: `file`,
                showOrganizationSharing: !1,
              });
            }
          : void 0),
      (t[2] = T),
      (t[3] = a),
      (t[4] = b),
      (t[5] = O),
      (t[6] = f),
      (t[7] = I))
    : (I = t[7]);
  let L;
  t[8] !== r ||
  t[9] !== a ||
  t[10] !== k ||
  t[11] !== x ||
  t[12] !== m ||
  t[13] !== C ||
  t[14] !== N ||
  t[15] !== s ||
  t[16] !== v
    ? ((L = (e) => {
        let {
            content: t,
            editingControls: n,
            historyControls: o,
            isLoading: c,
            menuItems: d,
            sharingControls: f,
            status: h,
            themeStyle: g,
            title: _,
          } = e,
          b = k && g?.[`--color-surface`] != null,
          w = b ? p : i,
          T = {
            inlineControlsAppearance: b ? `viewer` : void 0,
            style: g,
            viewerEditingControls: n,
            viewerMenuItems: d,
            status: h,
            title: _,
            headerActions: [
              {
                id: `note-actions`,
                collapsePriority: 1,
                content: (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsxs)(`div`, {
                      className: `flex min-w-0 items-center gap-2 select-none`,
                      children: [
                        o == null
                          ? null
                          : (0, F.jsx)(`div`, {
                              "data-viewer-header-collapsible": !0,
                              children: o,
                            }),
                        f,
                      ],
                    }),
                    r === `viewer`
                      ? null
                      : (0, F.jsx)(y, {
                          align: `end`,
                          contentWidth: `menu`,
                          triggerButton: (0, F.jsx)(w, {
                            "aria-label": x.formatMessage({
                              id: `multiplayer.moreActions`,
                              defaultMessage: `Note actions`,
                              description: `Accessible label for a shared Library note menu containing undo, redo, and download actions`,
                            }),
                            color: b ? void 0 : `ghostActive`,
                            size: b ? void 0 : `imageToolbar`,
                            uniform: !0,
                            children: (0, F.jsx)(S, {}),
                          }),
                          children: d,
                        }),
                    v &&
                      !m &&
                      r !== `viewer` &&
                      (0, F.jsx)(l, {
                        tooltipContent: N,
                        children: (0, F.jsx)(w, {
                          "aria-label": N,
                          color: b ? void 0 : `ghostActive`,
                          size: b ? void 0 : `imageToolbar`,
                          uniform: !0,
                          onClick: () =>
                            void C(`/library/file/${encodeURIComponent(a)}`),
                          children: (0, F.jsx)(u, {}),
                        }),
                      }),
                  ],
                }),
              },
            ],
            children: t,
          };
        return s == null ? (0, F.jsx)(A, { ...T }) : s(T, c);
      }),
      (t[8] = r),
      (t[9] = a),
      (t[10] = k),
      (t[11] = x),
      (t[12] = m),
      (t[13] = C),
      (t[14] = N),
      (t[15] = s),
      (t[16] = v),
      (t[17] = L))
    : (L = t[17]);
  let R;
  return (
    t[18] !== r ||
    t[19] !== a ||
    t[20] !== k ||
    t[21] !== I ||
    t[22] !== L ||
    t[23] !== f
      ? ((R = (0, F.jsx)(M, {
          appearance: r,
          documentId: a,
          themeInMenu: k,
          title: f,
          onShare: I,
          render: L,
        })),
        (t[18] = r),
        (t[19] = a),
        (t[20] = k),
        (t[21] = I),
        (t[22] = L),
        (t[23] = f),
        (t[24] = R))
      : (R = t[24]),
    R
  );
}
var P, F;
function I() {
  return (I = e(() => {
    ((P = x()),
      m(),
      a(),
      d(),
      v(),
      o(),
      b(),
      C(),
      s(),
      O(),
      T(),
      r(),
      t(),
      k(),
      j(),
      (F = f()));
  }))();
}
I();
export { N as MultiplayerWritingBlock };
//# sourceMappingURL=writing-block-b47d2d69172c.js.map
