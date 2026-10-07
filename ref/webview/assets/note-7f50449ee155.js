import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import {
  Em as r,
  Om as i,
  _m as a,
  km as o,
  vm as s,
} from "./app-initial-69cd8dbddec5.js";
import { n as c, t as l } from "./document-e5cafde143b8.js";
import {
  r as u,
  t as d,
} from "./library-artifact-preview-chrome-e179db3a23d9.js";
import { i as f, r as p } from "./preview-layout-cb3bcc02ceb2.js";
import { n as m, t as h } from "./actions-menu-c5949a12269d.js";
function g(e) {
  let t = (0, _.c)(24),
    {
      accountId: n,
      accessoryOwnerId: o,
      autoFocus: s,
      bottomContent: c,
      documentId: u,
      entry: f,
      fileInfoSource: m,
      notice: g,
      onClose: y,
      onDownloaded: b,
      onShare: x,
      ownerDisabledFallback: S,
      prepareImageUpload: C,
      renderHeaderActions: w,
      saving: T,
      session: E,
      title: D,
      userId: O,
      versionHistory: k,
    } = e,
    A;
  t[0] !== o ||
  t[1] !== n ||
  t[2] !== c ||
  t[3] !== u ||
  t[4] !== f ||
  t[5] !== m ||
  t[6] !== y ||
  t[7] !== w ||
  t[8] !== D ||
  t[9] !== O ||
  t[10] !== k
    ? ((A = (e) => {
        let {
          content: t,
          editingControls: s,
          historyControls: l,
          isLoading: g,
          menuItems: _,
          sharingControls: b,
          status: x,
          title: S,
        } = e;
        return (0, v.jsx)(p, {
          assetName: null,
          bottomContent: c,
          contentOwnsHeader: !0,
          onClose: y,
          children: (0, v.jsx)(d, {
            accountId: n,
            accessoryOwnerId: o,
            actions:
              w?.(_) ??
              (0, v.jsx)(h, {
                entry: f,
                libraryFileId: u,
                menuItems: _,
                onClose: y,
                title: S,
              }),
            contentFade: !0,
            controls: { ...i, editingControls: s },
            placement: r(`text-document`),
            filePreviewKind: `text-document`,
            fileInfoSource: m,
            headerActions: [
              {
                id: `note-actions`,
                collapsePriority: 5,
                content: (0, v.jsxs)(`div`, {
                  className: `flex min-w-0 items-center gap-2 select-none`,
                  children: [
                    l == null
                      ? null
                      : (0, v.jsx)(`div`, {
                          "data-viewer-header-collapsible": !0,
                          children: l,
                        }),
                    b,
                  ],
                }),
              },
            ],
            onClose: y,
            status: x,
            title: S,
            userId: O,
            versionHistory: k,
            children: g
              ? (0, v.jsx)(a, { fileName: D, importKind: `writing-block` })
              : (0, v.jsx)(`div`, {
                  className: `relative isolate h-full min-h-0`,
                  "data-writing-block-table-controls-container": !0,
                  children: t,
                }),
          }),
        });
      }),
      (t[0] = o),
      (t[1] = n),
      (t[2] = c),
      (t[3] = u),
      (t[4] = f),
      (t[5] = m),
      (t[6] = y),
      (t[7] = w),
      (t[8] = D),
      (t[9] = O),
      (t[10] = k),
      (t[11] = A))
    : (A = t[11]);
  let j;
  return (
    t[12] !== s ||
    t[13] !== u ||
    t[14] !== g ||
    t[15] !== b ||
    t[16] !== x ||
    t[17] !== S ||
    t[18] !== C ||
    t[19] !== T ||
    t[20] !== E ||
    t[21] !== A ||
    t[22] !== D
      ? ((j = (0, v.jsx)(l, {
          appearance: `viewer`,
          autoFocus: s,
          documentId: u,
          notice: g,
          onDownloaded: b,
          onShare: x,
          ownerDisabledFallback: S,
          prepareImageUpload: C,
          saving: T,
          session: E,
          title: D,
          render: A,
        })),
        (t[12] = s),
        (t[13] = u),
        (t[14] = g),
        (t[15] = b),
        (t[16] = x),
        (t[17] = S),
        (t[18] = C),
        (t[19] = T),
        (t[20] = E),
        (t[21] = A),
        (t[22] = D),
        (t[23] = j))
      : (j = t[23]),
    j
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = n()), o(), m(), u(), s(), f(), c(), (v = t()));
  }))();
}
y();
export { g as MultiplayerNote };
//# sourceMappingURL=note-7f50449ee155.js.map
