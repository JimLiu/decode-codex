const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./PopcornElectronDocumentPanel-855c95277cc4.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./workbook-6948ac8b06bb.js",
      "./linear-679e303fb101.js",
      "./string-963febbec52f.js",
      "./defaultLocale-1a6eeada7f42.js",
      "./init-cd6c1f803e47.js",
      "./ordinal-654830f58ee1.js",
      "./pow-8b9b02ff1564.js",
      "./nice-2b3cc20611af.js",
      "./band-7f9eb19564f9.js",
      "./treemap-4d58692b5de2.js",
      "./Tableau10-232fa539940a.js",
      "./arc-a62fdff23ebe.js",
      "./path-3b8129ebc7ff.js",
      "./constant-363a14bf6d8f.js",
      "./math-de3a0e0db4e2.js",
      "./linear-51abf1a86c3b.js",
      "./line-5171f1d885cc.js",
      "./array-15adaa1bc228.js",
      "./area-76377dfd01aa.js",
      "./pie-f34043ff89c8.js",
      "./catmullRom-b244076d0269.js",
      "./monotone-68fb4f84bd88.js",
      "./expand-f3906952405c.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./presentation-b15e27d58b86.js",
      "./presentation-image-assets-5c37f32aaac7.js",
      "./address-utils-9482ac1b51ec.js",
      "./spreadsheet-d74081890a07.js",
      "./font-metrics-1f28ced166ed.js",
      "./merged-range-index-40f5524b9dda.js",
      "./three.core-cb39b1271a0d.js",
      "./three.module-b65ff644899d.js",
      "./artifact-session-image-references-bd448f94ed2c.js",
      "./core-51383d4e7880.js",
      "./union-2f12e2dfc01f.js",
      "./zipObject-b39425e8947b.js",
      "./map-3ea4bc6d7205.js",
      "./document-50c351056424.js",
      "./PopcornIcons-fca0954ea5ae.js",
      "./PopcornChartHoverTooltip-6d56a8aa8daf.js",
      "./artifact-source-bootstrap-3954430b35dc.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./PopcornManualEditHeaderControls-1f0616bc3159.js",
      "./draw-drawing-selection-6b6e3e463823.js",
      "./artifact-source-bootstrap-c4c481274826.css",
      "./freeze-panes-22e6cbb61979.js",
      "./TextUnderlineIcon-ab64797e3aa9.js",
      "./presentation-panel-2a24f7e675bc.js",
      "./font-face-utils-fe93ca9bfec0.js",
      "./ensure-fonts-loaded-7e4460e9b2ad.js",
      "./ensure-fonts-loaded-cc781733d401.css",
      "./inspector-font-size-menu-cfb1b06476af.js",
      "./artifact-comments-header-48e5c859fc4a.js",
      "./PopcornCommentsSidebarLayout-2bd70ffdbb16.js",
      "./PopcornCommentMessageLayout-14a8d03be050.js",
      "./artifact-annotation-batch-controls-97361ca4b4b6.js",
      "./use-command-hotkey-93eac5e896c5.js",
      "./arrow-rotate-ccw-cd80242ce931.js",
      "./artifact-annotation-batch-controls-84ae7e0fceaf.css",
      "./dist-185f8c1cf5a9.js",
      "./inspector-font-size-menu-990496bc006b.css",
      "./PopcornReviewBarOverlay-d505cb784019.js",
      "./annotation-mode-icon-775f8ddb5895.js",
      "./annotation-mode-icon-443b825e9772.css",
      "./artifact-accessories-c70444a0fe5f.js",
      "./panel-state-1e9acefa7a03.js",
      "./layout-ffcccb5cf8f3.js",
      "./worker-preparation-5784a9255e7d.js",
      "./generation-progress-118d7fb30917.js",
      "./presentation-review-utils-8cc9bc91f541.js",
      "./controller-worker-77f235fd16a2.js",
      "./image-loading-state-6a89c07f66ba.js",
      "./image-loading-state-8c612077a546.css",
      "./insertion-button-180d8ae8dba8.js",
      "./presentation-panel-c46655fb3ef3.css",
      "./PopcornElectronDocumentPanel-5ece609ce256.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  HMt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Qun as s,
  TE as c,
  WMt as l,
  cfn as u,
  eln as d,
  sfn as f,
  wE as p,
} from "./app-shared-122c56612a72.js";
import {
  $L as m,
  $qt as h,
  QL as g,
  Qqt as _,
  nZt as v,
  tZt as y,
} from "./app-initial-69cd8dbddec5.js";
function b(e) {
  let t = (0, S.c)(18),
    { document: n, handoff: r } = e,
    i = l(`1292007209`),
    a = (0, C.useRef)(null),
    o = n?.status.error == null ? T.fallback : null;
  if (n?.granolaDocument != null) {
    let e = `${n.editorId}:${n.generation}`,
      s;
    t[0] !== n.isCurrent || t[1] !== r
      ? ((s = (e) => {
          ((a.current = n.isCurrent), r?.onError(e));
        }),
        (t[0] = n.isCurrent),
        (t[1] = r),
        (t[2] = s))
      : (s = t[2]);
    let c;
    t[3] === r
      ? (c = t[4])
      : ((c = (e) => {
          let { header: t, content: n } = e;
          return (0, w.jsxs)(w.Fragment, {
            children: [
              t,
              n,
              (0, w.jsx)(g, {
                requireVisibleAtPaint: !0,
                onPaint: () => {
                  a.current?.() !== !0 && r?.onReady();
                },
              }),
            ],
          });
        }),
        (t[3] = r),
        (t[4] = c));
    let l;
    (t[5] !== i ||
    t[6] !== n.granolaDocument.proto ||
    t[7] !== n.granolaDocument.version ||
    t[8] !== n.status.title ||
    t[9] !== e ||
    t[10] !== s ||
    t[11] !== c
      ? ((l = (0, w.jsx)(
          E,
          {
            contentDarkModeEnabled: i,
            documentProtoVersion: n.granolaDocument.version,
            headerTitleContent: !1,
            initialDocumentProto: n.granolaDocument.proto,
            onImportError: s,
            renderLayout: c,
            isEditing: !1,
            title: n.status.title,
            enablePageNavigation: !0,
            artifactSearchEnabled: !0,
          },
          e,
        )),
        (t[5] = i),
        (t[6] = n.granolaDocument.proto),
        (t[7] = n.granolaDocument.version),
        (t[8] = n.status.title),
        (t[9] = e),
        (t[10] = s),
        (t[11] = c),
        (t[12] = l))
      : (l = t[12]),
      (o = l));
  }
  let s;
  t[13] === n
    ? (s = t[14])
    : ((s =
        n?.status.error != null &&
        n.granolaDocument == null &&
        (0, w.jsx)(x, { onRetry: n.reconnect })),
      (t[13] = n),
      (t[14] = s));
  let c;
  return (
    t[15] !== o || t[16] !== s
      ? ((c = (0, w.jsxs)(`section`, {
          className: `relative flex h-full min-h-0 flex-col`,
          children: [s, o],
        })),
        (t[15] = o),
        (t[16] = s),
        (t[17] = c))
      : (c = t[17]),
    c
  );
}
function x(e) {
  let t = (0, S.c)(4),
    { onRetry: n } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, w.jsx)(i, {
        id: `pages.docs.previewFailed`,
        defaultMessage: `This doc could not be opened`,
        description: `Error when a native Doc cannot load or synchronize`,
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, w.jsx)(i, {
        id: `pages.native.retry`,
        defaultMessage: `Retry`,
        description: `Retry native document synchronization`,
      })),
      (t[1] = o))
    : (o = t[1]);
  let s;
  return (
    t[2] === n
      ? (s = t[3])
      : ((s = (0, w.jsx)(`div`, {
          className: `pt-[var(--pane-overlay-header-height,0px)]`,
          children: (0, w.jsx)(y, {
            type: `error`,
            content: a,
            customCtas: (0, w.jsx)(r, { onClick: n, children: o }),
          }),
        })),
        (t[2] = n),
        (t[3] = s)),
    s
  );
}
var S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((S = f()),
      (C = u()),
      a(),
      v(),
      o(),
      p(),
      h(),
      m(),
      n(),
      (w = d()),
      t(),
      (T = {
        fallback: (0, w.jsx)(`div`, {
          className: `absolute inset-x-0 top-[var(--pane-overlay-header-height,0px)] bottom-0`,
          children: (0, w.jsx)(_, { fillParent: !0 }),
        }),
        errorFallback: (0, w.jsx)(x, {
          onRetry: () => window.location.reload(),
        }),
      }),
      (E = c(
        async () =>
          (
            await s(
              async () => {
                let { PopcornElectronDocumentPanel: e } = await import(
                  `./PopcornElectronDocumentPanel-855c95277cc4.js`
                );
                return { PopcornElectronDocumentPanel: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
                34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49,
                50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65,
                66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81,
              ]),
              import.meta.url,
            )
          ).PopcornElectronDocumentPanel,
        T,
      )));
  }))();
}
D();
export { b as GranolaDocumentPreview };
//# sourceMappingURL=preview-a8aefa66c4bb.js.map
