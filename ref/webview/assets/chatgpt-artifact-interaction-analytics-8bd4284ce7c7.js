import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Ww as n,
  Yw as r,
  ZRt as i,
  eT as a,
  mDt as o,
  pDt as s,
  qw as c,
} from "./app-shared-122c56612a72.js";
import {
  ANt as l,
  GPt as u,
  Lkn as d,
  MNt as f,
  NNt as p,
  Wxn as m,
  jNt as h,
  kNt as g,
  rAn as _,
} from "./app-initial-69cd8dbddec5.js";
function v(e, t) {
  return {
    onPreviewOpened: () =>
      y(e, {
        ...t,
        action: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_OPEN_PREVIEW,
      }),
    onDownload: () =>
      y(e, {
        ...t,
        action: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_DOWNLOAD,
      }),
    onClose: () =>
      y(e, {
        ...t,
        action: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_CLOSE_PREVIEW,
      }),
    onInteractionAttempt: (n) => {
      y(e, { ...t, action: x[n] });
    },
  };
}
function y(
  e,
  { action: r, importKind: i, source: s, isEditing: u, originatingTurn: m },
) {
  if (s == null || u) return;
  let { conversationId: v, target: y } = s;
  if (
    e.value.routeKind !== `chatgpt-thread` ||
    e.value.conversationId !== v ||
    s.sharedConversationId != null ||
    s.artifactInteractionExcluded === !0 ||
    e.get(_, v) != null
  )
    return;
  let x;
  if (i === `pptx`) x = p.CHATGPT_WEB_ARTIFACT_KIND_PRESENTATION;
  else if (i === `xlsx` || i === `csv` || i === `tsv`)
    x = p.CHATGPT_WEB_ARTIFACT_KIND_SPREADSHEET;
  else return;
  let S = e.get(d, v),
    C = S === `tpp` || S === `flora`;
  if (!(C && r === g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_OPEN_PREVIEW))
    try {
      let i = `fileId` in y ? y.fileId : void 0,
        s = `libraryFileId` in y ? y.libraryFileId : void 0,
        u = n(
          y.type === `mounted-library` ? y.mountedLibraryFileId : void 0,
          s,
          i,
        ),
        d = u != null && (c(u) != null || a(u)) ? u : void 0;
      t(e, l, {
        action: r,
        artifactKind: x,
        conversationId: v,
        fileId: b(i),
        libraryFileId: b(s),
        mountedLibraryFileId: d,
        messageId:
          m?.messageId ?? (y.type === `sandbox` ? y.messageId : void 0),
        inputMessageId: m?.inputMessageId ?? void 0,
        turnExchangeId: m?.turnId,
        interactionMode: h.CHATGPT_WEB_ARTIFACT_INTERACTION_MODE_VIEW_ONLY,
        isTemporaryChat: o(e.value.search ?? ``),
        productExperience: C
          ? f.CHATGPT_WEB_ARTIFACT_INTERACTION_PRODUCT_EXPERIENCE_WORK
          : f.CHATGPT_WEB_ARTIFACT_INTERACTION_PRODUCT_EXPERIENCE_CHAT,
      });
    } catch {}
}
function b(e) {
  return e?.replace(/^(?:file-library:)+/u, ``).startsWith(`external-`)
    ? void 0
    : e || void 0;
}
var x;
function S() {
  return (S = e(() => {
    (r(),
      u(),
      i(),
      m(),
      s(),
      (x = {
        "autofit-column":
          g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_AUTOFIT_COLUMN,
        "autofit-row": g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_AUTOFIT_ROW,
        "click-formula-bar":
          g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_CLICK_FORMULA_BAR,
        copy: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_COPY,
        cut: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_CUT,
        "delete-selection":
          g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_DELETE_SELECTION,
        "double-click-content":
          g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_DOUBLE_CLICK_CONTENT,
        "fit-to-viewport":
          g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_FIT_TO_VIEWPORT,
        paste: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_PASTE,
        "paste-without-formatting":
          g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_PASTE_WITHOUT_FORMATTING,
        redo: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_REDO,
        "resize-column":
          g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_RESIZE_COLUMN,
        "resize-row": g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_RESIZE_ROW,
        save: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_SAVE,
        search: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_SEARCH,
        "select-all": g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_SELECT_ALL,
        undo: g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_UNDO,
        "zoom-in": g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_ZOOM_IN,
        "zoom-out": g.CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_ZOOM_OUT,
      }));
  }))();
}
export { S as n, y as r, v as t };
//# sourceMappingURL=chatgpt-artifact-interaction-analytics-8bd4284ce7c7.js.map
