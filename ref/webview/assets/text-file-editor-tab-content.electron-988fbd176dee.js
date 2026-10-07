import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as n,
  AJt as r,
  BS as i,
  Ben as a,
  D$ as o,
  E$ as s,
  EJt as c,
  Ev as l,
  Fen as u,
  GS as d,
  Hcn as f,
  IKt as p,
  KS as m,
  Lg as h,
  Lun as g,
  ME as _,
  Nin as v,
  Oin as y,
  P$ as b,
  PE as x,
  Qcn as S,
  R7t as C,
  RKt as ee,
  Rg as w,
  Rin as te,
  T$ as ne,
  TE as T,
  UPt as E,
  US as re,
  Ucn as ie,
  VS as ae,
  Vht as oe,
  WS as D,
  Win as se,
  YPt as ce,
  YS as O,
  ZRt as le,
  ZS as ue,
  _7t as de,
  cE as k,
  cdn as fe,
  cfn as A,
  dE as j,
  eC as M,
  eln as pe,
  ex as me,
  f7t as N,
  g4t as P,
  h4t as he,
  iQ as ge,
  k$ as _e,
  l$t as ve,
  lE as F,
  ldn as ye,
  m7t as be,
  nzt as xe,
  pE as Se,
  rdn as Ce,
  sfn as I,
  tC as L,
  tQ as R,
  tdn as we,
  vYt as z,
  wE as B,
  y7t as V,
} from "./app-shared-122c56612a72.js";
import {
  B as H,
  F as Te,
  N as U,
  ft as Ee,
  j as W,
  ot as De,
  rt as G,
  tt as Oe,
  yt as K,
} from "./dist-83074df72a1b.js";
import {
  $In as ke,
  Azt as q,
  Ba as J,
  Ean as Ae,
  Gct as Y,
  Ggn as je,
  Gin as Me,
  Gzt as Ne,
  HIn as Pe,
  Kct as Fe,
  Kzt as Ie,
  NZt as Le,
  O_n as Re,
  Tan as ze,
  Ucn as Be,
  Uin as Ve,
  Va as He,
  Win as Ue,
  Xin as We,
  Ygn as Ge,
  Yzt as Ke,
  Zzt as qe,
  dFn as Je,
  eFn as Ye,
  iFn as Xe,
  jzt as Ze,
  k_n as Qe,
  mcn as $e,
  qgn as et,
  ran as tt,
  zQt as nt,
} from "./app-initial-69cd8dbddec5.js";
import { _d as rt, gd as it } from "./app-primary-1a9a7a89414a.js";
import {
  i as at,
  n as ot,
  r as st,
  t as ct,
} from "./text-file-storage-a92c8291d09d.js";
import { n as lt, t as ut } from "./entry-53a503138513.js";
import {
  _ as dt,
  a as ft,
  b as pt,
  c as mt,
  d as ht,
  f as gt,
  g as _t,
  h as vt,
  i as yt,
  l as bt,
  m as xt,
  n as X,
  o as St,
  p as Ct,
  r as wt,
  s as Tt,
  t as Et,
  u as Dt,
  y as Ot,
} from "./pierre-file-editor-c82ff22a6323.js";
import {
  n as kt,
  r as At,
  t as jt,
} from "./artifact-preview-header-b399389569c2.js";
import { i as Mt, t as Nt } from "./surface-741f49179d52.js";
import { n as Pt, t as Ft } from "./review-file-tree-side-pane-100fc055ce62.js";
import {
  c as It,
  d as Lt,
  n as Rt,
  s as zt,
  t as Bt,
  u as Vt,
} from "./review-file-source-breadcrumb-919495f65aff.js";
import { n as Ht, t as Ut } from "./folders-ba43e346a60e.js";
import {
  _ as Wt,
  g as Gt,
  h as Kt,
  i as qt,
  m as Jt,
  p as Yt,
  r as Xt,
  u as Zt,
} from "./text-file-editor-search-panel-a96657bdcd4d.js";
import { n as Qt, t as $t } from "./read-saved-plan-content-3599b0c12ebf.js";
import { n as en, t as tn } from "./inline-file-diff-review-b86b7be9a50f.js";
import {
  i as nn,
  n as rn,
  r as an,
  t as on,
} from "./text-file-editor-extensions-ed65cc323b6a.js";
var sn;
function cn() {
  return (cn = e(() => {
    sn = class {
      activeMode;
      activeSave = null;
      hasUnsavedChanges = !1;
      constructor(e = `markdown`) {
        this.activeMode = e;
      }
      setSave(e, t) {
        e === this.activeMode && (this.activeSave = t);
      }
      setUnsavedChanges(e, t) {
        e === this.activeMode && (this.hasUnsavedChanges = t);
      }
      async switchTo(e) {
        if (e === this.activeMode) return !1;
        let t = this.activeMode,
          n = this.activeSave;
        return (this.hasUnsavedChanges && !(await this.activeSave?.())) ||
          this.activeMode !== t ||
          this.activeSave !== n
          ? !1
          : ((this.activeMode = e),
            (this.activeSave = null),
            (this.hasUnsavedChanges = !1),
            !0);
      }
    };
  }))();
}
function ln(e, t) {
  let n = e.toText(t),
    r =
      e.doc.length <= vn && n.length <= vn && e.doc.lines <= yn && n.lines <= yn
        ? a(e.doc.toString(), n.toString(), { newlineIsToken: !0, timeout: 50 })
        : void 0;
  if (r == null) return e.changes({ from: 0, to: e.doc.length, insert: n });
  let i = [],
    o = 0;
  for (let e of r)
    if (e.added) {
      let t = i.at(-1);
      t?.to === o
        ? (t.insert += e.value)
        : i.push({ from: o, to: o, insert: e.value });
    } else
      (e.removed && i.push({ from: o, to: o + e.value.length, insert: `` }),
        (o += e.value.length));
  return e.changes(i);
}
function un(e, t) {
  return (
    e.length + t.length <= gn &&
    e.split(
      `
`,
      41,
    ).length <= _n &&
    t.split(
      `
`,
      41,
    ).length <= _n
  );
}
function dn(e) {
  return [G.readOnly.of(e), U.editable.of(!e)];
}
function fn(e, t, n) {
  let r = document.createRange(),
    i = e.domAtPos(t),
    a = e.domAtPos(n);
  (r.setStart(i.node, i.offset), r.setEnd(a.node, a.offset));
  let o = Array.from(r.getClientRects()).filter(
    (e) => e.width > 0 && e.height > 0,
  );
  if (o.length > 0) {
    let e = Math.min(...o.map((e) => e.top)),
      t = o.filter((t) => Math.abs(t.top - e) < 1),
      n = Math.min(...t.map((e) => e.left));
    return { left: n + (Math.max(...t.map((e) => e.right)) - n) / 2, top: e };
  }
  let s = e.coordsAtPos(t),
    c = e.coordsAtPos(n);
  return s == null || c == null
    ? null
    : {
        left: s.top === c.top ? s.left + (c.right - s.left) / 2 : s.left,
        top: Math.min(s.top, c.top),
      };
}
var pn, mn, hn, gn, _n, vn, yn, bn, xn;
function Sn() {
  return (Sn = e(() => {
    (Yt(),
      qt(),
      K(),
      H(),
      u(),
      bt(),
      Vt(),
      xt(),
      an(),
      ot(),
      (pn = {
        canRedo: !1,
        canUndo: !1,
        externalReview: null,
        frontmatter: null,
        hasSaveError: !1,
        hasUnsavedChanges: !1,
        isReadOnly: !1,
        isSaving: !1,
        isSelectionEditPending: !1,
        loadState: `loading`,
        selectionReview: null,
      }),
      (mn = 3e3),
      (hn = 500),
      (gn = 4e3),
      (_n = 40),
      (vn = 1e6),
      (yn = 1e4),
      (bn = class {
        cloudFileAccess;
        currentFilePath;
        fileKind;
        filePath;
        hostId;
        initialScrollSnapshot;
        initialScrollTop;
        onDraftChange;
        onEdit;
        onLoad;
        onLoadError;
        onLineRevealHandled;
        openFileLink;
        onSaveError;
        onScrollChange;
        onScrollSnapshotChange;
        onSelectionChange;
        onStateChange;
        onUnsavedChangesChange;
        initialDraft;
        maximumSizeBytes;
        placeholderText;
        renderMermaidDiagram;
        searchMessages;
        abortController = new AbortController();
        editorLifetimeAbortController = new AbortController();
        readOnlyCompartment = new Oe();
        selectionEditCompartment = new Oe();
        editorWindow;
        renderSelectionReview;
        isSaving = !1;
        hasSaveError = !1;
        autosaveTimeoutId = null;
        draftSnapshotTimeoutId = null;
        savePromise = null;
        document = null;
        state = pn;
        editorView = null;
        lineToReveal = null;
        lineToGoTo = null;
        goToLinePreviewSelection = null;
        goToLinePreviewScrollTop = null;
        didPreviewGoToLine = !1;
        didReportUnsavedChanges = !1;
        hasUnsavedChanges = !1;
        isApplyingAcceptedContent = !1;
        isDisposed = !1;
        isReadOnly = !1;
        baseMtimeMs = null;
        diskReadRevision = 0;
        externalSyncRevision = 0;
        hasPendingExternalChange = !1;
        didFailToLoad = !1;
        maySaveReadOnlyReviewResolution = !1;
        reviewDiskSnapshot = null;
        selectionEdit = null;
        constructor({
          cloudFileAccess: e,
          currentFilePath: t,
          editorParentNode: n,
          fileKind: r,
          filePath: i,
          hostId: a,
          initialDraft: o = null,
          initialScrollSnapshot: s = null,
          initialScrollTop: c = null,
          maximumSizeBytes: l,
          onDraftChange: u = () => {},
          onEdit: d = () => {},
          onLoad: f = () => {},
          openFileLink: p,
          onLoadError: m,
          onLineRevealHandled: h = () => {},
          onSaveError: g,
          onScrollChange: _ = () => {},
          onScrollSnapshotChange: v,
          onSelectionChange: y = () => {},
          onStateChange: b,
          onUnsavedChangesChange: x,
          placeholderText: S,
          renderMermaidDiagram: C,
          renderSelectionReview: ee = () => () => {},
          searchMessages: w,
        }) {
          ((this.cloudFileAccess = e),
            (this.currentFilePath = t ?? i),
            (this.fileKind = r),
            (this.filePath = i),
            (this.hostId = a),
            (this.initialDraft = o),
            (this.initialScrollSnapshot = s),
            (this.initialScrollTop = c),
            (this.maximumSizeBytes = l),
            (this.onDraftChange = u),
            (this.onEdit = d),
            (this.onLoad = f),
            (this.openFileLink = p),
            (this.onLoadError = m),
            (this.onLineRevealHandled = h),
            (this.onSaveError = g),
            (this.onScrollChange = _),
            (this.onScrollSnapshotChange = v),
            (this.onSelectionChange = y),
            (this.onStateChange = b),
            (this.onUnsavedChangesChange = x),
            (this.placeholderText = S),
            (this.renderMermaidDiagram = C),
            (this.searchMessages = w),
            (this.renderSelectionReview = ee),
            (this.editorWindow = n.ownerDocument.defaultView),
            this.editorWindow?.addEventListener(
              `pagehide`,
              this.handlePageHide,
            ),
            this.load(n));
        }
        dispose({ discardUnsavedChanges: e = !1 } = {}) {
          this.isDisposed ||
            ((this.isDisposed = !0),
            this.editorLifetimeAbortController.abort(),
            this.flushScrollState(),
            this.cancelSelectionEdit(),
            this.editorWindow?.removeEventListener(
              `pagehide`,
              this.handlePageHide,
            ),
            this.clearAutosaveTimeout(),
            e ? this.onDraftChange(null) : this.flushDraftSnapshot(),
            (e ? Promise.resolve() : this.saveUntilClean()).finally(() => {
              (this.clearAutosaveTimeout(),
                this.clearDraftSnapshotTimeout(),
                this.abortController.abort(),
                this.editorView?.destroy(),
                (this.editorView = null),
                this.onSelectionChange(null));
            }));
        }
        flushScrollState() {
          let e = this.editorView;
          e != null &&
            (this.onScrollChange(e.scrollDOM.scrollTop),
            this.onScrollSnapshotChange?.({
              content: this.getContentWithLineEndings(e),
              effect: e.scrollSnapshot(),
            }));
        }
        getContent() {
          return this.editorView == null
            ? null
            : this.getContentWithLineEndings(this.editorView);
        }
        setCurrentFilePath(e) {
          this.currentFilePath !== e &&
            ((this.currentFilePath = e),
            this.editorView?.dispatch({ effects: nn.of(e) }));
        }
        getContentWithLineEndings(e) {
          let t = e.state.doc.toString(),
            n = this.document?.baseContent;
          return n == null
            ? t
            : t ===
                n.replaceAll(
                  /\r\n?/g,
                  `
`,
                )
              ? n
              : n.includes(`\r
`)
                ? t.replaceAll(
                    `
`,
                    `\r
`,
                  )
                : n.includes(`\r`)
                  ? t.replaceAll(
                      `
`,
                      `\r`,
                    )
                  : t;
        }
        getLineCount() {
          return this.editorView?.state.doc.lines ?? null;
        }
        closeFind() {
          this.editorView != null && Xt(this.editorView);
        }
        beginGoToLinePreview() {
          let e = this.editorView;
          (e != null &&
            ((this.goToLinePreviewSelection = e.state.selection),
            (this.goToLinePreviewScrollTop = e.scrollDOM.scrollTop)),
            (this.didPreviewGoToLine = !1));
        }
        cancelGoToLinePreview() {
          this.lineToGoTo = null;
          let e = this.editorView,
            t = this.goToLinePreviewSelection,
            n = this.goToLinePreviewScrollTop,
            r = this.didPreviewGoToLine;
          if (
            ((this.goToLinePreviewSelection = null),
            (this.goToLinePreviewScrollTop = null),
            (this.didPreviewGoToLine = !1),
            e == null || t == null || !r)
          )
            return;
          if (n == null) {
            e.dispatch({ selection: t });
            return;
          }
          e.scrollDOM.scrollTop = n;
          let i = e.scrollSnapshot();
          (e.dispatch({ selection: t, effects: i }),
            (e.scrollDOM.scrollTop = n));
        }
        goToLine(e) {
          ((this.goToLinePreviewSelection = null),
            (this.goToLinePreviewScrollTop = null),
            (this.didPreviewGoToLine = !1),
            this.navigateToLine(e, !1));
        }
        previewLine(e) {
          ((this.didPreviewGoToLine = !0), this.navigateToLine(e, !0));
        }
        navigateToLine(e, t) {
          let n = this.editorView;
          if (n == null) {
            t || (this.lineToGoTo = e);
            return;
          }
          (t &&
            this.goToLinePreviewSelection == null &&
            ((this.goToLinePreviewSelection = n.state.selection),
            (this.goToLinePreviewScrollTop = n.scrollDOM.scrollTop)),
            (this.lineToGoTo = null));
          let r = n.state.doc.lines,
            i = Lt(e, r),
            a = n.state.doc.line(i);
          (n.dispatch({
            selection: { anchor: a.from },
            effects: U.scrollIntoView(a.from, { y: `center` }),
          }),
            t || n.focus());
        }
        revealLine(e) {
          if (((this.lineToReveal = e), e == null)) return;
          let t = this.editorView;
          if (t == null) return;
          this.lineToReveal = null;
          let n = t.state.doc.line(Math.min(Math.max(e, 1), t.state.doc.lines));
          (t.dispatch({ effects: U.scrollIntoView(n.from, { y: `center` }) }),
            this.onLineRevealHandled(e));
        }
        async syncExternalChange() {
          if (this.isDisposed) return;
          let e = this.editorView;
          if (e == null || this.document == null) {
            this.hasPendingExternalChange = !0;
            return;
          }
          this.hasPendingExternalChange = !1;
          let t = ++this.externalSyncRevision,
            n = ++this.diskReadRevision,
            r = await this.readFile().catch(() => null);
          if (
            this.abortController.signal.aborted ||
            t !== this.externalSyncRevision
          )
            return;
          if (n !== this.diskReadRevision) return this.syncExternalChange();
          if (r == null) {
            this.onLoadError();
            return;
          }
          let i = this.document;
          if (i == null) return;
          let a = this.getContentWithLineEndings(e);
          if (
            (this.applyDiskSnapshot(r, a),
            this.document?.kind === `conflict` &&
              this.fileKind === `markdown` &&
              a === i.baseContent)
          ) {
            this.resolveExternalChange(`accept`);
            return;
          }
          (this.emitState(),
            this.flushDraftSnapshot(),
            this.scheduleAutosave());
        }
        resolveExternalChange(e) {
          let t = this.document,
            n = this.getContent();
          if (t == null || n == null) return;
          let r = _t({ action: e, content: n, document: t });
          if (r == null) return;
          let i = this.isReadOnly,
            a = this.isContentReadOnly(r.content, n);
          ((this.document = r.document),
            (this.baseMtimeMs = this.reviewDiskSnapshot?.mtimeMs ?? null),
            (this.reviewDiskSnapshot = null),
            (this.maySaveReadOnlyReviewResolution =
              a && r.content !== r.document.baseContent),
            this.setReadOnly(a),
            r.content !== n &&
              this.replaceContent(r.content, e !== `accept` && !i && !a),
            (this.hasUnsavedChanges = r.content !== r.document.baseContent),
            this.emitState(),
            this.flushDraftSnapshot(),
            this.scheduleAutosave());
        }
        focus(e) {
          let t = this.editorView;
          if (t != null) {
            if (e?.preventScroll) {
              t.contentDOM.focus(e);
              return;
            }
            t.focus();
          }
        }
        async requestSelectionEdit(e) {
          let t = this.editorView;
          if (
            t == null ||
            this.document?.kind !== `ready` ||
            this.isDisposed ||
            this.isReadOnly
          )
            return `failed`;
          let { from: n, to: r } = t.state.selection.main,
            i = t.state.doc.toString(),
            a = Dt({
              content: i,
              endOffset: r,
              instruction: e,
              startOffset: n,
            });
          if (a == null) return `failed`;
          this.cancelSelectionEdit();
          let o = new AbortController();
          ((this.selectionEdit = { abortController: o, kind: `pending` }),
            this.setSelectionEditDecorations([
              W.mark({ class: `cm-selection-edit-pending` }).range(n, r),
            ]),
            this.emitState());
          let s = await mt({
            filePath: this.currentFilePath,
            hostId: this.cloudFileAccess?.requestClient.hostId ?? this.hostId,
            request: a,
            signal: o.signal,
          });
          if (
            o.signal.aborted ||
            this.editorView?.state.doc.toString() !== i ||
            this.isDisposed
          )
            return `canceled`;
          if (
            ((this.selectionEdit = null),
            this.clearSelectionEditDecorations(),
            s == null)
          )
            return (this.emitState(), `failed`);
          let { newContent: c, replacementText: l } = s,
            u = un(a.selectedText, l);
          if (
            ((this.selectionEdit = {
              from: n,
              instruction: a.instruction,
              kind: `review`,
              replacementText: l,
              review: {
                isInline: u,
                isReadOnly: !1,
                newContent: c,
                oldContent: i,
              },
              to: r,
            }),
            u)
          ) {
            let e = t.state.doc.lineAt(r - 1).to;
            this.setSelectionEditDecorations([
              W.mark({ class: `cm-selection-edit-review` }).range(n, r),
              W.widget({
                block: !0,
                side: 1,
                widget: new xn((e) =>
                  this.renderSelectionReview({
                    host: e,
                    newContent: l,
                    oldContent: a.selectedText,
                  }),
                ),
              }).range(e),
            ]);
          }
          return (this.emitState(), `created`);
        }
        resolveSelectionEdit(e) {
          let t = this.selectionEdit,
            n = this.editorView;
          if (
            t?.kind !== `review` ||
            n == null ||
            n.state.doc.toString() !== t.review.oldContent
          )
            return null;
          if (((this.selectionEdit = null), e === `accept`)) {
            let e = t.from + t.replacementText.length;
            n.dispatch({
              changes: { from: t.from, insert: t.replacementText, to: t.to },
              effects: [
                this.selectionEditCompartment.reconfigure([]),
                n.scrollSnapshot(),
              ],
              selection: { anchor: e },
            });
          } else
            (n.dispatch({
              effects: [
                this.selectionEditCompartment.reconfigure([]),
                n.scrollSnapshot(),
              ],
            }),
              this.emitState(),
              n.focus());
          return e === `edit` ? t.instruction : null;
        }
        async saveUntilClean() {
          let e = await this.save();
          return e && this.hasUnsavedChanges ? this.saveUntilClean() : e;
        }
        async save() {
          let e = this.editorView,
            t = this.document;
          if (
            e == null ||
            t == null ||
            t.kind === `conflict` ||
            (this.isReadOnly && !this.maySaveReadOnlyReviewResolution)
          )
            return !1;
          if ((this.clearAutosaveTimeout(), this.savePromise != null))
            return (await this.savePromise) ? this.save() : !1;
          let n = this.getContentWithLineEndings(e);
          if (n === t.baseContent) return (this.flushDraftSnapshot(), !0);
          ((this.hasSaveError = !1), (this.isSaving = !0), this.emitState());
          let r = at({
            cloudFileAccess: this.cloudFileAccess,
            content: n,
            expectedMtimeMs: this.baseMtimeMs,
            filePath: this.filePath,
            hostId: this.hostId,
          })
            .then(async (e) => {
              if (this.abortController.signal.aborted) return !1;
              if ((++this.diskReadRevision, e.outcome === `saved`))
                return this.document === t
                  ? ((this.document = gt(n)),
                    (this.baseMtimeMs = e.mtimeMs),
                    (this.maySaveReadOnlyReviewResolution = !1),
                    (this.reviewDiskSnapshot = null),
                    !0)
                  : (await this.syncExternalChange(),
                    this.document?.kind === `ready` &&
                      this.document.baseContent === n);
              let r = ++this.diskReadRevision,
                i;
              try {
                i = await this.readFile();
              } catch (e) {
                if (r === this.diskReadRevision) throw e;
                return !1;
              }
              if (
                this.abortController.signal.aborted ||
                r !== this.diskReadRevision
              )
                return !1;
              let a = this.getContent() ?? n;
              return (
                i.content === n && (this.document = gt(n)),
                this.applyDiskSnapshot(i, a),
                this.flushDraftSnapshot(),
                this.scheduleAutosave(),
                i.content === n
              );
            })
            .catch(
              () => (
                this.abortController.signal.aborted ||
                  ((this.hasSaveError = !0), this.onSaveError()),
                !1
              ),
            );
          this.savePromise = r;
          let i = await r;
          if (
            (this.savePromise === r && (this.savePromise = null),
            !this.abortController.signal.aborted)
          ) {
            this.isSaving = !1;
            let e =
              i &&
              this.editorView != null &&
              this.getContentWithLineEndings(this.editorView) !== n;
            (i && (this.hasUnsavedChanges = e),
              this.emitState(),
              i && e
                ? (this.scheduleDraftSnapshot(), this.scheduleAutosave())
                : i && this.flushDraftSnapshot());
          }
          return i;
        }
        undo() {
          let e = this.editorView;
          e != null && Gt(e);
        }
        redo() {
          let e = this.editorView;
          e != null && Jt(e);
        }
        readFile() {
          return st({
            cloudFileAccess: this.cloudFileAccess,
            filePath: this.filePath,
            hostId: this.hostId,
            maximumSizeBytes: this.maximumSizeBytes,
            requireTextContent: this.maximumSizeBytes != null,
            signal: this.abortController.signal,
          });
        }
        applyDiskSnapshot(e, t) {
          let n = this.document;
          n != null &&
            ((this.document = vt({
              document: n,
              diskContent: e.content,
              localContent: t,
            })),
            (this.hasUnsavedChanges =
              this.document.kind === `conflict` ||
              t !== this.document.baseContent),
            (this.maySaveReadOnlyReviewResolution = !1),
            this.document.kind === `conflict`
              ? (this.cancelSelectionEdit(), (this.reviewDiskSnapshot = e))
              : ((this.baseMtimeMs = e.mtimeMs),
                (this.reviewDiskSnapshot = null),
                t === e.content && this.setReadOnly(e.sizeBytes > ht)));
        }
        async load(e) {
          let t;
          try {
            t = await this.readFile();
          } catch {
            if (this.abortController.signal.aborted) return;
            ((this.didFailToLoad = !0), this.emitState(), this.onLoadError());
            return;
          }
          if (this.abortController.signal.aborted) return;
          let n = this.getInitialDraft(t.content);
          ((this.document = n.document),
            (this.baseMtimeMs = t.mtimeMs),
            (this.reviewDiskSnapshot =
              this.document.kind === `conflict` ? t : null),
            (this.hasUnsavedChanges =
              this.document.kind === `conflict` ||
              n.content !== this.document.baseContent),
            this.setReadOnly(
              (n.content === t.content
                ? t.sizeBytes
                : new Blob([n.content]).size) > ht,
            ));
          let r =
            this.initialScrollSnapshot?.content === n.content
              ? this.initialScrollSnapshot.effect
              : null;
          if (
            ((this.editorView = new U({
              doc: n.content,
              parent: e,
              scrollTo: r ?? void 0,
              extensions: [
                this.initialDraft?.content === n.content
                  ? (this.initialDraft.history ?? [])
                  : [],
                this.readOnlyCompartment.of(dn(this.isReadOnly)),
                this.selectionEditCompartment.of([]),
                ...rn({
                  editorLifetimeSignal:
                    this.editorLifetimeAbortController.signal,
                  currentFilePath: this.currentFilePath,
                  fileKind: this.fileKind,
                  onChange: () => {
                    this.isApplyingAcceptedContent ||
                      (this.cancelSelectionEdit(),
                      (this.hasSaveError = !1),
                      (this.hasUnsavedChanges = !0),
                      this.onEdit(),
                      this.emitState(),
                      this.scheduleDraftSnapshot(),
                      this.scheduleAutosave());
                  },
                  openFileLink: this.openFileLink,
                  onSave: () => {
                    this.save();
                  },
                  onSelectionChange: () => {
                    this.emitSelectionChange();
                  },
                  onSelectionStart: () => {
                    this.onSelectionChange(null);
                  },
                  originHostId: this.hostId,
                  placeholderText: this.placeholderText,
                  renderMermaidDiagram: this.renderMermaidDiagram,
                  searchMessages: this.searchMessages,
                }),
              ],
            })),
            r == null &&
              this.initialScrollTop != null &&
              (this.editorView.scrollDOM.scrollTop = this.initialScrollTop),
            this.lineToReveal != null &&
              (r == null && this.initialScrollTop == null
                ? this.revealLine(this.lineToReveal)
                : (this.lineToReveal = null)),
            this.lineToGoTo != null)
          ) {
            let e = this.lineToGoTo;
            ((this.lineToGoTo = null),
              this.isReadOnly || this.navigateToLine(e, !1));
          }
          (this.emitState(),
            this.onLoad(),
            this.flushDraftSnapshot(),
            this.scheduleAutosave(),
            this.hasPendingExternalChange && this.syncExternalChange());
        }
        emitState() {
          let e = this.editorView;
          if (e == null) {
            this.updateState(
              this.didFailToLoad ? { ...pn, loadState: `error` } : pn,
            );
            return;
          }
          let t = this.document,
            n = this.getContentWithLineEndings(e),
            r = t == null ? null : Ct(t, n),
            i = {
              canRedo: Kt(e.state) > 0,
              canUndo: Wt(e.state) > 0,
              externalReview:
                r == null
                  ? null
                  : {
                      ...r,
                      isReadOnly: this.isContentReadOnly(r.newContent, n),
                    },
              frontmatter: e.state.field(on, !1)?.entries ?? null,
              hasSaveError: this.hasSaveError,
              hasUnsavedChanges: this.hasUnsavedChanges,
              isReadOnly: this.isReadOnly,
              isSaving: this.isSaving,
              isSelectionEditPending: this.selectionEdit?.kind === `pending`,
              loadState: `loaded`,
              selectionReview:
                this.selectionEdit?.kind === `review`
                  ? this.selectionEdit.review
                  : null,
            };
          ((!this.didReportUnsavedChanges ||
            i.hasUnsavedChanges !== this.state.hasUnsavedChanges ||
            i.isSaving !== this.state.isSaving) &&
            ((this.didReportUnsavedChanges = !0),
            this.onUnsavedChangesChange(i.hasUnsavedChanges || i.isSaving)),
            this.updateState(i));
        }
        updateState(e) {
          (this.state.canRedo !== e.canRedo ||
            this.state.canUndo !== e.canUndo ||
            this.state.externalReview?.newContent !==
              e.externalReview?.newContent ||
            this.state.externalReview?.oldContent !==
              e.externalReview?.oldContent ||
            this.state.externalReview?.isReadOnly !==
              e.externalReview?.isReadOnly ||
            this.state.frontmatter !== e.frontmatter ||
            this.state.hasSaveError !== e.hasSaveError ||
            this.state.hasUnsavedChanges !== e.hasUnsavedChanges ||
            this.state.isReadOnly !== e.isReadOnly ||
            this.state.isSaving !== e.isSaving ||
            this.state.isSelectionEditPending !== e.isSelectionEditPending ||
            this.state.loadState !== e.loadState ||
            this.state.selectionReview !== e.selectionReview) &&
            ((this.state = e), this.onStateChange(e));
        }
        setReadOnly(e) {
          this.isReadOnly !== e &&
            ((this.isReadOnly = e),
            this.editorView?.dispatch({
              effects: this.readOnlyCompartment.reconfigure(dn(e)),
            }));
        }
        replaceContent(e, t) {
          let n = this.editorView;
          if (n != null) {
            this.isApplyingAcceptedContent = !0;
            try {
              let r = ln(n.state, e),
                i = n.scrollSnapshot(),
                a = i.value.range.head,
                o = !1;
              r.iterChangedRanges((e, t) => {
                e === t && e === a && (o = !0);
              });
              let s = n.state.update({
                annotations: Ee.addToHistory.of(t),
                changes: r,
                effects: o
                  ? U.scrollIntoView(r.mapPos(a, 1), {
                      y: `start`,
                      yMargin: i.value.yMargin,
                    })
                  : i.map(r),
              });
              (this.goToLinePreviewSelection != null &&
                (this.goToLinePreviewSelection =
                  this.goToLinePreviewSelection.map(s.changes)),
                n.dispatch(s));
            } finally {
              this.isApplyingAcceptedContent = !1;
            }
          }
        }
        emitSelectionChange() {
          let e = this.editorView;
          if (e == null || !e.hasFocus) {
            this.onSelectionChange(null);
            return;
          }
          let t = e.state.selection.main;
          if (t.empty) {
            this.onSelectionChange(null);
            return;
          }
          let n = e.state.doc.sliceString(t.from, t.to);
          if (n.trim().length === 0) {
            this.onSelectionChange(null);
            return;
          }
          let r = fn(e, t.from, t.to);
          if (r == null) {
            this.onSelectionChange(null);
            return;
          }
          let i = e.state.doc.lineAt(t.from),
            a = e.state.doc.lineAt(t.to);
          this.onSelectionChange({
            left: r.left,
            range: {
              start: { line: i.number - 1, character: t.from - i.from },
              end: { line: a.number - 1, character: t.to - a.from },
            },
            selectedText: n,
            top: r.top,
          });
        }
        scheduleAutosave() {
          this.clearAutosaveTimeout();
          let e = this.editorView,
            t = this.document;
          e == null ||
            t == null ||
            t.kind === `conflict` ||
            (this.isReadOnly && !this.maySaveReadOnlyReviewResolution) ||
            !this.hasUnsavedChanges ||
            (this.autosaveTimeoutId = setTimeout(() => {
              ((this.autosaveTimeoutId = null), this.save());
            }, mn));
        }
        clearAutosaveTimeout() {
          this.autosaveTimeoutId != null &&
            (clearTimeout(this.autosaveTimeoutId),
            (this.autosaveTimeoutId = null));
        }
        scheduleDraftSnapshot() {
          (this.clearDraftSnapshotTimeout(),
            (this.draftSnapshotTimeoutId = setTimeout(() => {
              ((this.draftSnapshotTimeoutId = null), this.flushDraftSnapshot());
            }, hn)));
        }
        flushDraftSnapshot() {
          this.clearDraftSnapshotTimeout();
          let e = this.editorView,
            t = this.document;
          if (e == null || t == null) return;
          let n = this.getContentWithLineEndings(e),
            r = t.kind === `conflict` || n !== t.baseContent;
          if (
            (r !== this.hasUnsavedChanges &&
              ((this.hasUnsavedChanges = r), this.emitState()),
            Wt(e.state) > 0 || Kt(e.state) > 0)
          ) {
            let r = e.state.field(Zt);
            this.onDraftChange({
              content: n,
              document: t,
              history: Zt.init(() => r),
            });
            return;
          }
          this.onDraftChange(r ? { content: n, document: t } : null);
        }
        clearDraftSnapshotTimeout() {
          this.draftSnapshotTimeoutId != null &&
            (clearTimeout(this.draftSnapshotTimeoutId),
            (this.draftSnapshotTimeoutId = null));
        }
        cancelSelectionEdit() {
          let e = this.selectionEdit;
          (e?.kind === `pending` && e.abortController.abort(),
            (this.selectionEdit = null),
            e != null &&
              queueMicrotask(() => {
                this.selectionEdit ?? this.clearSelectionEditDecorations();
              }));
        }
        clearSelectionEditDecorations() {
          this.editorView?.dispatch({
            effects: this.selectionEditCompartment.reconfigure([]),
          });
        }
        setSelectionEditDecorations(e) {
          this.editorView?.dispatch({
            effects: this.selectionEditCompartment.reconfigure(
              De.highest(U.decorations.of(W.set(e, !0))),
            ),
          });
        }
        handlePageHide = () => {
          this.dispose();
        };
        getInitialDraft(e) {
          return this.initialDraft == null ||
            (this.initialDraft.content ===
              this.initialDraft.document.baseContent &&
              (this.fileKind === `markdown` ||
                this.initialDraft.document.kind === `ready`))
            ? { content: e, document: gt(e) }
            : {
                content: this.initialDraft.content,
                document: vt({
                  document: this.initialDraft.document,
                  diskContent: e,
                  localContent: this.initialDraft.content,
                }),
              };
        }
        isContentReadOnly(e, t) {
          return e === t
            ? this.isReadOnly
            : e === this.reviewDiskSnapshot?.content
              ? this.reviewDiskSnapshot.sizeBytes > ht
              : new Blob([e]).size > ht;
        }
      }),
      (xn = class extends Te {
        render;
        cleanups = new WeakMap();
        constructor(e) {
          (super(), (this.render = e));
        }
        toDOM(e) {
          let t = e.dom.ownerDocument.createElement(`div`);
          return (
            (t.className = `cm-selection-edit-review-widget`),
            (t.dataset.textFileEditorSelectionReview = ``),
            this.cleanups.set(t, this.render(t)),
            queueMicrotask(() => e.requestMeasure()),
            t
          );
        }
        destroy(e) {
          (this.cleanups.get(e)?.(), this.cleanups.delete(e));
        }
      }));
  }))();
}
function Cn(e) {
  let t = (0, En.c)(3),
    n = `${e.hostId}:${e.filePath}:${e.fileKind}`,
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = (0, Q.jsx)(wn, { ...e }, n)), (t[0] = e), (t[1] = n), (t[2] = r))
      : (r = t[2]),
    r
  );
}
function wn(e) {
  let t = (0, En.c)(208),
    {
      contentActions: n,
      cwd: i,
      editorParentClassName: a,
      fileKind: s,
      filePath: c,
      headerActions: l,
      hideFileHeader: u,
      hostId: d,
      initialDraft: p,
      initialScrollSnapshot: m,
      initialScrollTop: h,
      line: g,
      maximumSizeBytes: _,
      onAddSelectedTextToChat: y,
      onCommentSelectedRange: b,
      onDiscardChange: x,
      onDraftChange: S,
      onLineRevealHandled: C,
      onSaveChange: ee,
      onLoadError: w,
      onSelectFile: ne,
      onSaveError: T,
      onScrollChange: E,
      onScrollSnapshotChange: re,
      onScrollFlushChange: ie,
      onUnsavedChangesChange: ae,
      renderMermaidDiagram: D,
      renderSlots: se,
      sidePane: O,
      workspaceRoot: le,
    } = e,
    ue = u !== void 0 && u,
    k = be(o),
    fe;
  t[0] !== d || t[1] !== k.value
    ? ((fe = d === `durable` ? _e(k.value) : null),
      (t[0] = d),
      (t[1] = k.value),
      (t[2] = fe))
    : (fe = t[2]);
  let A = de(ct, fe),
    j = te(),
    M;
  t[3] !== s || t[4] !== j
    ? ((M =
        s === `markdown`
          ? j.formatMessage({
              id: `textFileEditor.markdownPlaceholder`,
              defaultMessage: `Write in Markdown…`,
              description: `Placeholder shown in an empty Markdown editor`,
            })
          : j.formatMessage({
              id: `textFileEditor.plainTextPlaceholder`,
              defaultMessage: `Write…`,
              description: `Placeholder shown in an empty plain-text editor`,
            })),
      (t[3] = s),
      (t[4] = j),
      (t[5] = M))
    : (M = t[5]);
  let pe = M,
    me = (0, Z.useRef)(null),
    N = (0, Z.useRef)(null),
    P = (0, Z.useRef)(null),
    he = (0, Z.useRef)(p),
    ve = (0, Z.useRef)(m),
    ye = (0, Z.useRef)(h),
    Se = (0, Z.useRef)(pe),
    I;
  t[6] === j
    ? (I = t[7])
    : ((I = j.formatMessage({
        id: `codex.threadFindBar.close`,
        defaultMessage: `Close find`,
        description: `Button label to close the find bar`,
      })),
      (t[6] = j),
      (t[7] = I));
  let L;
  t[8] === j
    ? (L = t[9])
    : ((L = j.formatMessage({
        id: `textFileEditor.find.label`,
        defaultMessage: `Find in file`,
        description: `Accessible label for find in a text file`,
      })),
      (t[8] = j),
      (t[9] = L));
  let R;
  t[10] === j
    ? (R = t[11])
    : ((R = j.formatMessage({
        id: `codex.threadFindBar.nextResult`,
        defaultMessage: `Next result`,
        description: `Button label to move to the next find match`,
      })),
      (t[10] = j),
      (t[11] = R));
  let we;
  t[12] === j
    ? (we = t[13])
    : ((we = j.formatMessage({
        id: `codex.threadFindBar.noResults`,
        defaultMessage: `0 results`,
        description: `Find-in-thread label when there are no matches`,
      })),
      (t[12] = j),
      (t[13] = we));
  let z;
  t[14] === j
    ? (z = t[15])
    : ((z = j.formatMessage({
        id: `textFileEditor.find.placeholder`,
        defaultMessage: `Find in file…`,
        description: `Placeholder for find in a text file`,
      })),
      (t[14] = j),
      (t[15] = z));
  let B;
  t[16] === j
    ? (B = t[17])
    : ((B = j.formatMessage({
        id: `codex.threadFindBar.previousResult`,
        defaultMessage: `Previous result`,
        description: `Button label to move to the previous find match`,
      })),
      (t[16] = j),
      (t[17] = B));
  let V;
  t[18] === j
    ? (V = t[19])
    : ((V = (e, t, n) =>
        j.formatMessage(
          n
            ? {
                id: `codex.threadFindBar.results.capped`,
                defaultMessage: `{active} / {matches}+ results`,
                description: `Find-in-thread label showing the active match index when matches are capped`,
              }
            : {
                id: `codex.threadFindBar.results`,
                defaultMessage: `{active} / {matches} results`,
                description: `Find-in-thread label showing the active match index`,
              },
          { active: e, matches: t },
        )),
      (t[18] = j),
      (t[19] = V));
  let H;
  t[20] !== V ||
  t[21] !== I ||
  t[22] !== L ||
  t[23] !== R ||
  t[24] !== we ||
  t[25] !== z ||
  t[26] !== B
    ? ((H = {
        close: I,
        find: L,
        next: R,
        noResults: we,
        placeholder: z,
        previous: B,
        results: V,
      }),
      (t[20] = V),
      (t[21] = I),
      (t[22] = L),
      (t[23] = R),
      (t[24] = we),
      (t[25] = z),
      (t[26] = B),
      (t[27] = H))
    : (H = t[27]);
  let Te = (0, Z.useRef)(H),
    [U, Ee] = (0, Z.useState)(pn),
    [W, De] = (0, Z.useState)(null),
    [G, Oe] = (0, Z.useState)(null),
    [K, ke] = (0, Z.useState)(null),
    q;
  t[28] === S
    ? (q = t[29])
    : ((q = (e) => {
        S?.(e);
      }),
      (t[28] = S),
      (t[29] = q));
  let J = F(q),
    Ae;
  t[30] !== i || t[31] !== c
    ? ((Ae = i == null ? c : r(i, c)), (t[30] = i), (t[31] = c), (t[32] = Ae))
    : (Ae = t[32]);
  let Y = Ae,
    je;
  t[33] === Y ? (je = t[34]) : ((je = () => Y), (t[33] = Y), (t[34] = je));
  let Me = (0, Z.useEffectEvent)(je),
    Ne;
  t[35] !== Y || t[36] !== d || t[37] !== k
    ? ((Ne = (e) => {
        let t = ge(Y, e);
        return (
          t != null &&
          (Ze({
            scope: k,
            column: t.column,
            cwd: null,
            endLine: t.endLine,
            hostId: d,
            line: t.line,
            openInSidePanel: !0,
            path: t.path,
          }),
          !0)
        );
      }),
      (t[35] = Y),
      (t[36] = d),
      (t[37] = k),
      (t[38] = Ne))
    : (Ne = t[38]);
  let Pe = F(Ne),
    Fe;
  t[39] === w
    ? (Fe = t[40])
    : ((Fe = () => {
        w();
      }),
      (t[39] = w),
      (t[40] = Fe));
  let Ie = F(Fe),
    Le;
  t[41] === C
    ? (Le = t[42])
    : ((Le = (e) => {
        C?.(e);
      }),
      (t[41] = C),
      (t[42] = Le));
  let Re = F(Le),
    ze;
  t[43] !== c || t[44] !== d || t[45] !== k
    ? ((ze = () => {
        yt(k.get(xe), { hostId: d, path: c });
      }),
      (t[43] = c),
      (t[44] = d),
      (t[45] = k),
      (t[46] = ze))
    : (ze = t[46]);
  let Be = F(ze),
    Ve;
  t[47] !== c || t[48] !== k
    ? ((Ve = () => {
        ft(k.get(xe), c);
      }),
      (t[47] = c),
      (t[48] = k),
      (t[49] = Ve))
    : (Ve = t[49]);
  let He = F(Ve),
    Ue;
  t[50] === T
    ? (Ue = t[51])
    : ((Ue = () => {
        T();
      }),
      (t[50] = T),
      (t[51] = Ue));
  let We = F(Ue),
    Ge;
  t[52] === E
    ? (Ge = t[53])
    : ((Ge = (e) => {
        E?.(e);
      }),
      (t[52] = E),
      (t[53] = Ge));
  let Ke = F(Ge),
    qe;
  t[54] === re
    ? (qe = t[55])
    : ((qe = (e) => {
        re?.(e);
      }),
      (t[54] = re),
      (t[55] = qe));
  let Je = F(qe),
    Ye = re != null,
    Xe;
  t[56] === ie
    ? (Xe = t[57])
    : ((Xe = (e) => {
        ie?.(e);
      }),
      (t[56] = ie),
      (t[57] = Xe));
  let Qe = F(Xe),
    $e;
  t[58] === ae
    ? ($e = t[59])
    : (($e = (e, t) => {
        ae?.(e, t);
      }),
      (t[58] = ae),
      (t[59] = $e));
  let et = F($e),
    tt;
  t[60] === ee
    ? (tt = t[61])
    : ((tt = (e) => {
        ee?.(e);
      }),
      (t[60] = ee),
      (t[61] = tt));
  let nt = F(tt),
    rt;
  t[62] === x
    ? (rt = t[63])
    : ((rt = (e) => {
        x?.(e);
      }),
      (t[62] = x),
      (t[63] = rt));
  let it = F(rt),
    at;
  t[64] !== W?.range || t[65] !== W?.selectedText
    ? ((at = (e) => {
        (e != null ||
          document.activeElement?.closest(
            `[data-text-file-editor-selection-toolbar]`,
          ) == null) &&
          ((e?.selectedText !== W?.selectedText ||
            !(0, On.default)(e?.range, W?.range)) &&
            Oe(null),
          De(e));
      }),
      (t[64] = W?.range),
      (t[65] = W?.selectedText),
      (t[66] = at))
    : (at = t[66]);
  let ot = F(at),
    st;
  t[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((st = (e) => {
        let t = P.current?.resolveSelectionEdit(e);
        e === `edit` && t != null
          ? Oe({ instruction: t, mode: `edit` })
          : e === `reject` && Oe({ mode: `actions-focused` });
      }),
      (t[67] = st))
    : (st = t[67]);
  let lt = F(st),
    ut;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ut = (e) => (
        ke(e),
        () => {
          ke((t) => (t?.host === e.host ? null : t));
        }
      )),
      (t[68] = ut))
    : (ut = t[68]);
  let dt = F(ut),
    pt;
  t[69] !== A ||
  t[70] !== s ||
  t[71] !== c ||
  t[72] !== Me ||
  t[73] !== it ||
  t[74] !== J ||
  t[75] !== Re ||
  t[76] !== Ie ||
  t[77] !== nt ||
  t[78] !== We ||
  t[79] !== Ke ||
  t[80] !== Qe ||
  t[81] !== Je ||
  t[82] !== ot ||
  t[83] !== Be ||
  t[84] !== He ||
  t[85] !== et ||
  t[86] !== d ||
  t[87] !== _ ||
  t[88] !== Pe ||
  t[89] !== D ||
  t[90] !== dt ||
  t[91] !== Ye
    ? ((pt = () => {
        let e = me.current;
        if (e == null) return;
        let t = () => n.saveUntilClean(),
          n = new bn({
            cloudFileAccess: A,
            currentFilePath: Me(),
            editorParentNode: e,
            fileKind: s,
            filePath: c,
            hostId: d,
            initialDraft: he.current,
            initialScrollSnapshot: ve.current,
            initialScrollTop: ye.current,
            maximumSizeBytes: _,
            onDraftChange: J,
            onEdit: Be,
            onLoad: He,
            openFileLink: Pe,
            onLoadError: Ie,
            onLineRevealHandled: Re,
            onSaveError: We,
            onScrollChange: Ke,
            onScrollSnapshotChange: Ye ? Je : void 0,
            onSelectionChange: ot,
            onStateChange: Ee,
            onUnsavedChangesChange: (e) => et(e, t),
            placeholderText: Se.current,
            renderMermaidDiagram: D,
            renderSelectionReview: dt,
            searchMessages: Te.current,
          });
        return (
          (P.current = n),
          it(() => n.dispose({ discardUnsavedChanges: !0 })),
          nt(t),
          Qe(() => n.flushScrollState()),
          () => {
            ((P.current = null), it(null), nt(null), Qe(null), n.dispose());
          }
        );
      }),
      (t[69] = A),
      (t[70] = s),
      (t[71] = c),
      (t[72] = Me),
      (t[73] = it),
      (t[74] = J),
      (t[75] = Re),
      (t[76] = Ie),
      (t[77] = nt),
      (t[78] = We),
      (t[79] = Ke),
      (t[80] = Qe),
      (t[81] = Je),
      (t[82] = ot),
      (t[83] = Be),
      (t[84] = He),
      (t[85] = et),
      (t[86] = d),
      (t[87] = _),
      (t[88] = Pe),
      (t[89] = D),
      (t[90] = dt),
      (t[91] = Ye),
      (t[92] = pt))
    : (pt = t[92]);
  let mt;
  (t[93] !== A ||
  t[94] !== s ||
  t[95] !== c ||
  t[96] !== it ||
  t[97] !== J ||
  t[98] !== Re ||
  t[99] !== Ie ||
  t[100] !== nt ||
  t[101] !== We ||
  t[102] !== Ke ||
  t[103] !== Qe ||
  t[104] !== Je ||
  t[105] !== ot ||
  t[106] !== Be ||
  t[107] !== He ||
  t[108] !== et ||
  t[109] !== d ||
  t[110] !== _ ||
  t[111] !== Pe ||
  t[112] !== D ||
  t[113] !== dt ||
  t[114] !== Ye
    ? ((mt = [
        A,
        s,
        c,
        it,
        J,
        Ie,
        Re,
        nt,
        We,
        Ke,
        Je,
        Qe,
        ot,
        Be,
        He,
        et,
        d,
        _,
        Pe,
        D,
        dt,
        Ye,
      ]),
      (t[93] = A),
      (t[94] = s),
      (t[95] = c),
      (t[96] = it),
      (t[97] = J),
      (t[98] = Re),
      (t[99] = Ie),
      (t[100] = nt),
      (t[101] = We),
      (t[102] = Ke),
      (t[103] = Qe),
      (t[104] = Je),
      (t[105] = ot),
      (t[106] = Be),
      (t[107] = He),
      (t[108] = et),
      (t[109] = d),
      (t[110] = _),
      (t[111] = Pe),
      (t[112] = D),
      (t[113] = dt),
      (t[114] = Ye),
      (t[115] = mt))
    : (mt = t[115]),
    (0, Z.useLayoutEffect)(pt, mt));
  let ht, gt;
  (t[116] === Y
    ? ((ht = t[117]), (gt = t[118]))
    : ((ht = () => {
        P.current?.setCurrentFilePath(Y);
      }),
      (gt = [Y]),
      (t[116] = Y),
      (t[117] = ht),
      (t[118] = gt)),
    (0, Z.useLayoutEffect)(ht, gt));
  let _t, vt;
  (t[119] === g
    ? ((_t = t[120]), (vt = t[121]))
    : ((_t = () => {
        P.current?.revealLine(g ?? null);
      }),
      (vt = [g]),
      (t[119] = g),
      (t[120] = _t),
      (t[121] = vt)),
    (0, Z.useLayoutEffect)(_t, vt));
  let bt, xt;
  (t[122] !== c || t[123] !== d
    ? ((bt = (e) => {
        e.hostId === d && e.path === c && P.current?.syncExternalChange();
      }),
      (xt = [c, d]),
      (t[122] = c),
      (t[123] = d),
      (t[124] = bt),
      (t[125] = xt))
    : ((bt = t[124]), (xt = t[125])),
    Ce(`open-file-changed`, bt, xt));
  let X =
      U.selectionReview?.isInline === !1 ? U.selectionReview : U.externalReview,
    St;
  t[126] !== c || t[127] !== l || t[128] !== d
    ? ((St =
        l ??
        (0, Q.jsx)(kt, {
          hostId: d,
          path: c,
          showLabel: !0,
          variant: `viewer`,
        })),
      (t[126] = c),
      (t[127] = l),
      (t[128] = d),
      (t[129] = St))
    : (St = t[129]);
  let Ct = St,
    wt;
  t[130] !== U.selectionReview || t[131] !== lt
    ? ((wt = (e) => {
        if (U.selectionReview != null) {
          lt(e);
          return;
        }
        (P.current?.resolveExternalChange(e),
          e === `edit` &&
            window.requestAnimationFrame(() => P.current?.focus()));
      }),
      (t[130] = U.selectionReview),
      (t[131] = lt),
      (t[132] = wt))
    : (wt = t[132]);
  let Tt = wt,
    Et;
  t[133] !== i ||
  t[134] !== c ||
  t[135] !== ue ||
  t[136] !== d ||
  t[137] !== ne ||
  t[138] !== Ct ||
  t[139] !== le
    ? ((Et = ue
        ? null
        : (0, Q.jsx)(Bt, {
            cwd: i,
            hostId: d,
            onSelectFile: ne,
            path: c,
            trailingContent: Ct,
            workspaceRoot: le,
          })),
      (t[133] = i),
      (t[134] = c),
      (t[135] = ue),
      (t[136] = d),
      (t[137] = ne),
      (t[138] = Ct),
      (t[139] = le),
      (t[140] = Et))
    : (Et = t[140]);
  let Dt = Et,
    At;
  t[141] === U.isReadOnly
    ? (At = t[142])
    : ((At = U.isReadOnly
        ? (0, Q.jsx)(`div`, {
            className: `shrink-0 px-4 pt-3`,
            children: (0, Q.jsx)(`div`, {
              className: `flex items-center rounded-lg border border-default px-3 py-2 text-sm text-secondary`,
              children: (0, Q.jsx)(v, {
                id: `textFileEditor.largeFileReadOnly`,
                defaultMessage: `Large file opened read-only`,
                description: `Banner shown when a text file is too large for in-place editing`,
              }),
            }),
          })
        : null),
      (t[141] = U.isReadOnly),
      (t[142] = At));
  let jt;
  t[143] === U.frontmatter
    ? (jt = t[144])
    : ((jt = U.frontmatter?.length
        ? (0, Q.jsx)(`div`, {
            className: `max-h-80 shrink-0 overflow-y-auto px-4 pt-3`,
            children: (0, Q.jsx)(Nt, { entries: U.frontmatter }),
          })
        : null),
      (t[143] = U.frontmatter),
      (t[144] = jt));
  let Mt;
  t[145] !== X || t[146] !== U.isReadOnly || t[147] !== U.loadState
    ? ((Mt =
        X == null && U.loadState !== `error` && !U.isReadOnly
          ? (0, Q.jsx)(zt, {
              appearance: `codemirror`,
              getKeyboardOwner: () =>
                N.current?.closest(`[role="tabpanel"]`) ?? null,
              getLineCount: () => P.current?.getLineCount() ?? null,
              onCancelPreview: () => {
                P.current?.cancelGoToLinePreview();
              },
              onGoToLine: (e) => {
                P.current?.goToLine(e);
              },
              onOpen: () => {
                (P.current?.closeFind(), P.current?.beginGoToLinePreview());
              },
              onPreviewLine: (e) => {
                P.current?.previewLine(e);
              },
              restoreFocus: () => {
                P.current?.focus({ preventScroll: !0 });
              },
            })
          : null),
      (t[145] = X),
      (t[146] = U.isReadOnly),
      (t[147] = U.loadState),
      (t[148] = Mt))
    : (Mt = t[148]);
  let Pt;
  t[149] === Mt
    ? (Pt = t[150])
    : ((Pt = (0, Q.jsx)(Q.Fragment, { children: Mt })),
      (t[149] = Mt),
      (t[150] = Pt));
  let Ft;
  t[151] !== c || t[152] !== K || t[153] !== lt
    ? ((Ft =
        K == null
          ? null
          : (0, kn.createPortal)(
              (0, Q.jsx)(tn, {
                canEdit: !0,
                compact: !0,
                newFile: {
                  cacheKey: `${c}:${oe(K.newContent)}`,
                  contents: K.newContent,
                  name: c,
                },
                oldFile: {
                  cacheKey: `${c}:${oe(K.oldContent)}`,
                  contents: K.oldContent,
                  name: c,
                },
                onAction: lt,
              }),
              K.host,
            )),
      (t[151] = c),
      (t[152] = K),
      (t[153] = lt),
      (t[154] = Ft))
    : (Ft = t[154]);
  let It;
  t[155] !== X || t[156] !== c || t[157] !== Tt
    ? ((It =
        X == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `absolute inset-0`,
              children: (0, Q.jsx)(tn, {
                canEdit: !X.isReadOnly,
                newFile: {
                  cacheKey: `${c}:${oe(X.newContent)}`,
                  contents: X.newContent,
                  name: c,
                },
                oldFile: {
                  cacheKey: `${c}:${oe(X.oldContent)}`,
                  contents: X.oldContent,
                  name: c,
                },
                onAction: Tt,
              }),
            })),
      (t[155] = X),
      (t[156] = c),
      (t[157] = Tt),
      (t[158] = It))
    : (It = t[158]);
  let Lt;
  t[159] !== X ||
  t[160] !== U.isReadOnly ||
  t[161] !== U.selectionReview ||
  t[162] !== j ||
  t[163] !== y ||
  t[164] !== b ||
  t[165] !== k ||
  t[166] !== G ||
  t[167] !== W
    ? ((Lt =
        X == null &&
        U.selectionReview == null &&
        W != null &&
        (!U.isReadOnly || y != null)
          ? (0, Q.jsx)(
              Tn,
              {
                onAddSelectedTextToChat: y,
                onCommentSelectedRange: U.isReadOnly ? void 0 : b,
                onEditSelectedText: U.isReadOnly
                  ? void 0
                  : async (e) =>
                      ((await P.current?.requestSelectionEdit(e)) ??
                        `failed`) === `failed`
                        ? (k.get(ce).danger(
                            j.formatMessage({
                              id: `textFileEditor.selectionEditError`,
                              defaultMessage: `Could not edit selection`,
                              description: `Toast shown when a model could not generate an edit for selected text`,
                            }),
                            {
                              errorAnalytics: {
                                toastId: `textFileEditor.selectionEditError`,
                              },
                            },
                          ),
                          `retry`)
                        : `handled`,
                resume: G,
                selection: W,
              },
              `${W.range.start.line}:${W.range.start.character}:${W.range.end.line}:${W.range.end.character}`,
            )
          : null),
      (t[159] = X),
      (t[160] = U.isReadOnly),
      (t[161] = U.selectionReview),
      (t[162] = j),
      (t[163] = y),
      (t[164] = b),
      (t[165] = k),
      (t[166] = G),
      (t[167] = W),
      (t[168] = Lt))
    : (Lt = t[168]);
  let Rt;
  t[169] !== X ||
  t[170] !== U.canRedo ||
  t[171] !== U.canUndo ||
  t[172] !== U.hasSaveError ||
  t[173] !== U.isSaving
    ? ((Rt =
        X == null
          ? (0, Q.jsx)(Ot, {
              canRedo: U.canRedo,
              canUndo: U.canUndo,
              hasSaveError: U.hasSaveError,
              isSaving: U.isSaving,
              onRedo: () => P.current?.redo(),
              onUndo: () => P.current?.undo(),
            })
          : null),
      (t[169] = X),
      (t[170] = U.canRedo),
      (t[171] = U.canUndo),
      (t[172] = U.hasSaveError),
      (t[173] = U.isSaving),
      (t[174] = Rt))
    : (Rt = t[174]);
  let Vt = X == null ? null : `pointer-events-none opacity-0`,
    Ht;
  t[175] === Vt
    ? (Ht = t[176])
    : ((Ht = f(`absolute inset-0 overflow-hidden`, Vt)),
      (t[175] = Vt),
      (t[176] = Ht));
  let Ut = X != null,
    Wt;
  t[177] !== U.isSelectionEditPending || t[178] !== Ht || t[179] !== Ut
    ? ((Wt = (0, Q.jsx)(`div`, {
        ref: me,
        "data-editor-search-surface": !0,
        className: Ht,
        "aria-busy": U.isSelectionEditPending,
        inert: Ut,
      })),
      (t[177] = U.isSelectionEditPending),
      (t[178] = Ht),
      (t[179] = Ut),
      (t[180] = Wt))
    : (Wt = t[180]);
  let Gt;
  t[181] === n
    ? (Gt = t[182])
    : ((Gt =
        n == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `absolute top-2 right-4 z-0 flex gap-1`,
              children: n,
            })),
      (t[181] = n),
      (t[182] = Gt));
  let Kt;
  t[183] !== Pt ||
  t[184] !== Ft ||
  t[185] !== It ||
  t[186] !== Lt ||
  t[187] !== Rt ||
  t[188] !== Wt ||
  t[189] !== Gt
    ? ((Kt = (0, Q.jsxs)(`div`, {
        className: `relative min-h-0 flex-1 overflow-hidden`,
        children: [Pt, Ft, It, Lt, Rt, Wt, Gt],
      })),
      (t[183] = Pt),
      (t[184] = Ft),
      (t[185] = It),
      (t[186] = Lt),
      (t[187] = Rt),
      (t[188] = Wt),
      (t[189] = Gt),
      (t[190] = Kt))
    : (Kt = t[190]);
  let qt;
  t[191] !== At || t[192] !== jt || t[193] !== Kt
    ? ((qt = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col`,
        children: [At, jt, Kt],
      })),
      (t[191] = At),
      (t[192] = jt),
      (t[193] = Kt),
      (t[194] = qt))
    : (qt = t[194]);
  let Jt;
  t[195] !== O || t[196] !== qt
    ? ((Jt = (0, Q.jsxs)(`div`, {
        className: `flex h-full min-h-0 flex-1`,
        children: [qt, O],
      })),
      (t[195] = O),
      (t[196] = qt),
      (t[197] = Jt))
    : (Jt = t[197]);
  let Yt = Jt,
    Xt;
  t[198] === a
    ? (Xt = t[199])
    : ((Xt = f(`flex h-full min-h-0 flex-col`, a)),
      (t[198] = a),
      (t[199] = Xt));
  let Zt;
  t[200] !== Yt || t[201] !== Dt || t[202] !== ue || t[203] !== se
    ? ((Zt =
        se == null
          ? (0, Q.jsxs)(Q.Fragment, { children: [Dt, Yt] })
          : se({
              headerRows: ue
                ? []
                : [{ id: `file-navigation`, height: `content`, content: Dt }],
              content: Yt,
            })),
      (t[200] = Yt),
      (t[201] = Dt),
      (t[202] = ue),
      (t[203] = se),
      (t[204] = Zt))
    : (Zt = t[204]);
  let Qt;
  return (
    t[205] !== Xt || t[206] !== Zt
      ? ((Qt = (0, Q.jsx)(`div`, { ref: N, className: Xt, children: Zt })),
        (t[205] = Xt),
        (t[206] = Zt),
        (t[207] = Qt))
      : (Qt = t[207]),
    Qt
  );
}
function Tn(e) {
  let t = (0, En.c)(28),
    {
      onAddSelectedTextToChat: n,
      onCommentSelectedRange: r,
      onEditSelectedText: i,
      resume: a,
      selection: o,
    } = e,
    s = Se(),
    [c, l] = (0, Z.useState)(a?.mode === `edit`),
    u = Math.min(432 * s, window.innerWidth - 16),
    d;
  t[0] !== u || t[1] !== c || t[2] !== o.left
    ? ((d = c
        ? (0, Dn.default)(o.left, 8 + u / 2, window.innerWidth - 8 - u / 2)
        : o.left),
      (t[0] = u),
      (t[1] = c),
      (t[2] = o.left),
      (t[3] = d))
    : (d = t[3]);
  let f = d,
    p = o.top - 8 * s,
    m;
  t[4] !== f || t[5] !== p
    ? ((m = { left: f, top: p }), (t[4] = f), (t[5] = p), (t[6] = m))
    : (m = t[6]);
  let h = `scale(${s})`,
    g = c ? u / s : void 0,
    _;
  t[7] !== h || t[8] !== g
    ? ((_ = { transform: h, transformOrigin: `bottom center`, width: g }),
      (t[7] = h),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] !== n || t[11] !== o.range
    ? ((v = n == null ? void 0 : (e) => n(e, o.range)),
      (t[10] = n),
      (t[11] = o.range),
      (t[12] = v))
    : (v = t[12]);
  let y;
  t[13] !== r || t[14] !== o.range
    ? ((y = r == null ? void 0 : () => r(o.range)),
      (t[13] = r),
      (t[14] = o.range),
      (t[15] = y))
    : (y = t[15]);
  let b;
  t[16] !== i ||
  t[17] !== a ||
  t[18] !== o.selectedText ||
  t[19] !== v ||
  t[20] !== y
    ? ((b = (0, Q.jsx)(it, {
        selectedText: o.selectedText,
        onAddSelectedText: v,
        onCommentSelectedText: y,
        onEditModeChange: l,
        onEditSelectedText: i,
        resume: a,
      })),
      (t[16] = i),
      (t[17] = a),
      (t[18] = o.selectedText),
      (t[19] = v),
      (t[20] = y),
      (t[21] = b))
    : (b = t[21]);
  let x;
  t[22] !== _ || t[23] !== b
    ? ((x = (0, Q.jsx)(`div`, {
        "data-text-file-editor-selection-toolbar": !0,
        style: _,
        children: b,
      })),
      (t[22] = _),
      (t[23] = b),
      (t[24] = x))
    : (x = t[24]);
  let S;
  return (
    t[25] !== x || t[26] !== m
      ? ((S = (0, kn.createPortal)(
          (0, Q.jsx)(`div`, {
            className: `pointer-events-none fixed z-30 -translate-x-1/2 -translate-y-full`,
            style: m,
            children: x,
          }),
          document.body,
        )),
        (t[25] = x),
        (t[26] = m),
        (t[27] = S))
      : (S = t[27]),
    S
  );
}
var En, Dn, On, Z, kn, Q;
function An() {
  return (An = e(() => {
    ((En = I()),
      ie(),
      (Dn = t(se(), 1)),
      (On = t(g(), 1)),
      N(),
      z(),
      (Z = A()),
      (kn = S()),
      y(),
      j(),
      At(),
      E(),
      pt(),
      en(),
      It(),
      q(),
      R(),
      Mt(),
      we(),
      le(),
      Rt(),
      b(),
      rt(),
      wt(),
      Sn(),
      ot(),
      c(),
      k(),
      (Q = pe()));
  }))();
}
function jn(e) {
  let t = (0, Nn.c)(112),
    {
      commentProps: n,
      conversationId: r,
      cwd: a,
      filePath: s,
      headerActions: c,
      hideFileHeader: l,
      hostId: u,
      initialMode: d,
      initialMarkdownDraft: f,
      initialMarkdownScrollSnapshot: p,
      initialMarkdownScrollTop: m,
      initialSourceDraft: g,
      initialSourceScrollTop: _,
      line: y,
      onAddSelectedTextToChat: b,
      onDiscardChange: x,
      onLoadError: S,
      onLineRevealHandled: C,
      onMarkdownDraftChange: ee,
      onMarkdownScrollChange: w,
      onMarkdownScrollSnapshotChange: ne,
      onModeChange: T,
      onSelectFile: E,
      onSaveChange: re,
      onSaveError: ie,
      onScrollFlushChange: ae,
      onSourceDraftChange: oe,
      onSourceScrollChange: D,
      onUnsavedChangesChange: se,
      renderSlots: ce,
      sidePane: O,
      workspaceRoot: le,
      workspaceRoots: ue,
    } = e,
    de = d === void 0 ? `markdown` : d,
    k = be(o),
    fe = te(),
    A;
  t[0] === de ? (A = t[1]) : ((A = () => new sn(de)), (t[0] = de), (t[1] = A));
  let [j] = (0, Pn.useState)(A),
    [M, pe] = (0, Pn.useState)(de),
    [N, P] = (0, Pn.useState)(null),
    he;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = []), (t[2] = he))
    : (he = t[2]);
  let [ge, _e] = (0, Pn.useState)(he),
    ve;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (e) => (
        _e((t) => [...t, e]),
        () => {
          _e((t) => t.filter((t) => t.host !== e.host));
        }
      )),
      (t[3] = ve))
    : (ve = t[3]);
  let ye = F(ve),
    xe;
  t[4] !== j || t[5] !== T || t[6] !== se
    ? ((xe = async (e) =>
        (await j.switchTo(e))
          ? (se?.(!1), T?.(e), pe(e), e === `markdown` && P(null), !0)
          : !1),
      (t[4] = j),
      (t[5] = T),
      (t[6] = se),
      (t[7] = xe))
    : (xe = t[7]);
  let Se = xe,
    Ce;
  t[8] !== j || t[9] !== M || t[10] !== re
    ? ((Ce = (e) => {
        (j.setSave(M, e), re?.(e));
      }),
      (t[8] = j),
      (t[9] = M),
      (t[10] = re),
      (t[11] = Ce))
    : (Ce = t[11]);
  let I = Ce,
    L;
  t[12] !== j || t[13] !== M || t[14] !== se
    ? ((L = (e, t) => {
        (j.setUnsavedChanges(M, e), se?.(e, t));
      }),
      (t[12] = j),
      (t[13] = M),
      (t[14] = se),
      (t[15] = L))
    : (L = t[15]);
  let R = L,
    we = M === `markdown` ? `source` : `markdown`,
    z;
  t[16] === fe
    ? (z = t[17])
    : ((z = fe.formatMessage({
        id: `markdownFileEditor.copyMarkdown`,
        defaultMessage: `Copy Markdown`,
        description: `Tooltip and accessible label for copying a Markdown file's source`,
      })),
      (t[16] = fe),
      (t[17] = z));
  let B = z,
    V;
  t[18] !== s ||
  t[19] !== u ||
  t[20] !== f?.content ||
  t[21] !== g?.content ||
  t[22] !== M ||
  t[23] !== k
    ? ((V = (e) => {
        let t = M === `markdown` ? f?.content : g?.content;
        if (t != null) {
          i(t, e);
          return;
        }
        Y(k.queryClient, { hostId: u, path: s });
      }),
      (t[18] = s),
      (t[19] = u),
      (t[20] = f?.content),
      (t[21] = g?.content),
      (t[22] = M),
      (t[23] = k),
      (t[24] = V))
    : (V = t[24]);
  let H;
  t[25] !== B || t[26] !== V
    ? ((H = (0, In.jsx)(h, {
        iconOnly: !0,
        ariaLabel: B,
        buttonText: B,
        iconClassName: `icon-xs`,
        onCopy: V,
      })),
      (t[25] = B),
      (t[26] = V),
      (t[27] = H))
    : (H = t[27]);
  let Te = H,
    U;
  t[28] !== we || t[29] !== Se
    ? ((U = () => void Se(we)), (t[28] = we), (t[29] = Se), (t[30] = U))
    : (U = t[30]);
  let Ee;
  t[31] === M
    ? (Ee = t[32])
    : ((Ee =
        M === `markdown`
          ? (0, In.jsx)(v, {
              id: `markdownFileEditor.mode.viewSource`,
              defaultMessage: `View source`,
              description: `Button label for switching from the rendered Markdown preview to source`,
            })
          : (0, In.jsx)(v, {
              id: `markdownFileEditor.mode.viewPreview`,
              defaultMessage: `View preview`,
              description: `Button label for switching from Markdown source to the rendered preview`,
            })),
      (t[31] = M),
      (t[32] = Ee));
  let W;
  t[33] !== U || t[34] !== Ee
    ? ((W = (0, In.jsx)(me, { onClick: U, children: Ee })),
      (t[33] = U),
      (t[34] = Ee),
      (t[35] = W))
    : (W = t[35]);
  let De;
  t[36] !== s || t[37] !== u
    ? ((De = (0, In.jsx)(kt, {
        hostId: u,
        path: s,
        showLabel: !0,
        variant: `viewer`,
      })),
      (t[36] = s),
      (t[37] = u),
      (t[38] = De))
    : (De = t[38]);
  let G;
  t[39] !== c || t[40] !== W || t[41] !== De
    ? ((G = (0, In.jsxs)(`div`, {
        className: `flex items-center gap-1.5`,
        children: [W, c, De],
      })),
      (t[39] = c),
      (t[40] = W),
      (t[41] = De),
      (t[42] = G))
    : (G = t[42]);
  let Oe = G;
  if (M === `markdown`) {
    let e = y == null ? p : null,
      r = y == null ? m : null,
      i;
    t[43] !== n?.enableComments || t[44] !== Se
      ? ((i =
          n?.enableComments === !0
            ? (e) => {
                (P(e),
                  Se(`source`).then((e) => {
                    e || P(null);
                  }));
              }
            : void 0),
        (t[43] = n?.enableComments),
        (t[44] = Se),
        (t[45] = i))
      : (i = t[45]);
    let o;
    t[46] !== Te ||
    t[47] !== a ||
    t[48] !== s ||
    t[49] !== I ||
    t[50] !== R ||
    t[51] !== Oe ||
    t[52] !== l ||
    t[53] !== u ||
    t[54] !== f ||
    t[55] !== y ||
    t[56] !== b ||
    t[57] !== x ||
    t[58] !== C ||
    t[59] !== S ||
    t[60] !== ee ||
    t[61] !== w ||
    t[62] !== ne ||
    t[63] !== ie ||
    t[64] !== ae ||
    t[65] !== E ||
    t[66] !== ye ||
    t[67] !== ce ||
    t[68] !== O ||
    t[69] !== e ||
    t[70] !== r ||
    t[71] !== i ||
    t[72] !== le
      ? ((o = (0, In.jsx)(Cn, {
          contentActions: Te,
          cwd: a,
          fileKind: `markdown`,
          filePath: s,
          headerActions: Oe,
          hideFileHeader: l,
          hostId: u,
          initialDraft: f,
          initialScrollSnapshot: e,
          initialScrollTop: r,
          line: y,
          maximumSizeBytes: St,
          onAddSelectedTextToChat: b,
          onCommentSelectedRange: i,
          onDiscardChange: x,
          onDraftChange: ee,
          onScrollChange: w,
          onScrollSnapshotChange: ne,
          onLoadError: S,
          onLineRevealHandled: C,
          onSelectFile: E,
          onSaveChange: I,
          onSaveError: ie,
          onUnsavedChangesChange: R,
          onScrollFlushChange: ae,
          renderMermaidDiagram: ye,
          renderSlots: ce,
          sidePane: O,
          workspaceRoot: le,
        })),
        (t[46] = Te),
        (t[47] = a),
        (t[48] = s),
        (t[49] = I),
        (t[50] = R),
        (t[51] = Oe),
        (t[52] = l),
        (t[53] = u),
        (t[54] = f),
        (t[55] = y),
        (t[56] = b),
        (t[57] = x),
        (t[58] = C),
        (t[59] = S),
        (t[60] = ee),
        (t[61] = w),
        (t[62] = ne),
        (t[63] = ie),
        (t[64] = ae),
        (t[65] = E),
        (t[66] = ye),
        (t[67] = ce),
        (t[68] = O),
        (t[69] = e),
        (t[70] = r),
        (t[71] = i),
        (t[72] = le),
        (t[73] = o))
      : (o = t[73]);
    let c;
    t[74] === ge ? (c = t[75]) : ((c = ge.map(Mn)), (t[74] = ge), (t[75] = c));
    let d;
    return (
      t[76] !== o || t[77] !== c
        ? ((d = (0, In.jsxs)(In.Fragment, { children: [o, c] })),
          (t[76] = o),
          (t[77] = c),
          (t[78] = d))
        : (d = t[78]),
      d
    );
  }
  let K = y == null && N == null ? _ : null,
    ke;
  t[79] !== y || t[80] !== N
    ? ((ke = N == null ? y : dt(N).lineNumber),
      (t[79] = y),
      (t[80] = N),
      (t[81] = ke))
    : (ke = t[81]);
  let q;
  t[82] !== C || t[83] !== N
    ? ((q = (e) => {
        if (N != null && e === dt(N).lineNumber) {
          P(null);
          return;
        }
        C?.(e);
      }),
      (t[82] = C),
      (t[83] = N),
      (t[84] = q))
    : (q = t[84]);
  let J;
  return (
    t[85] !== n ||
    t[86] !== Te ||
    t[87] !== r ||
    t[88] !== a ||
    t[89] !== s ||
    t[90] !== I ||
    t[91] !== R ||
    t[92] !== Oe ||
    t[93] !== u ||
    t[94] !== g ||
    t[95] !== b ||
    t[96] !== x ||
    t[97] !== S ||
    t[98] !== ie ||
    t[99] !== ae ||
    t[100] !== E ||
    t[101] !== oe ||
    t[102] !== D ||
    t[103] !== N ||
    t[104] !== ce ||
    t[105] !== O ||
    t[106] !== K ||
    t[107] !== ke ||
    t[108] !== q ||
    t[109] !== le ||
    t[110] !== ue
      ? ((J = (0, In.jsx)(Et, {
          commentProps: n,
          contentActions: Te,
          conversationId: r,
          cwd: a,
          filePath: s,
          headerActions: Oe,
          hostId: u,
          initialDraft: g,
          initialCommentRange: N,
          initialScrollTop: K,
          language: `markdown`,
          line: ke,
          onAddSelectedTextToChat: b,
          onDiscardChange: x,
          onDraftChange: oe,
          onLoadError: S,
          onLineRevealHandled: q,
          onSelectFile: E,
          onSaveChange: I,
          onSaveError: ie,
          onScrollChange: D,
          onScrollFlushChange: ae,
          onUnsavedChangesChange: R,
          renderSlots: ce,
          sidePane: O,
          workspaceRoot: le,
          workspaceRoots: ue,
        })),
        (t[85] = n),
        (t[86] = Te),
        (t[87] = r),
        (t[88] = a),
        (t[89] = s),
        (t[90] = I),
        (t[91] = R),
        (t[92] = Oe),
        (t[93] = u),
        (t[94] = g),
        (t[95] = b),
        (t[96] = x),
        (t[97] = S),
        (t[98] = ie),
        (t[99] = ae),
        (t[100] = E),
        (t[101] = oe),
        (t[102] = D),
        (t[103] = N),
        (t[104] = ce),
        (t[105] = O),
        (t[106] = K),
        (t[107] = ke),
        (t[108] = q),
        (t[109] = le),
        (t[110] = ue),
        (t[111] = J))
      : (J = t[111]),
    J
  );
}
function Mn(e) {
  return (0, Fn.createPortal)(
    (0, In.jsx)(J, {
      allowWideBlocks: !1,
      content: e.code,
      forceCodeBlockWordWrap: !1,
      isCodeFenceOpen: !1,
      language: `mermaid`,
      renderCodeBlocksAsWritingBlocks: !1,
      renderImmediately: !0,
    }),
    e.host,
    e.id.toString(),
  );
}
var Nn, Pn, Fn, In;
function Ln() {
  return (Ln = e(() => {
    ((Nn = I()),
      N(),
      (Pn = A()),
      (Fn = S()),
      y(),
      At(),
      w(),
      Fe(),
      He(),
      cn(),
      X(),
      Tt(),
      b(),
      An(),
      ae(),
      k(),
      l(),
      (In = pe()));
  }))();
}
function Rn(e) {
  let t = (0, zn.c)(17),
    { onClose: r, onConfirm: i } = e,
    a;
  t[0] !== r || t[1] !== i
    ? ((a = (e) => {
        (e.preventDefault(), i(), r());
      }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o = a,
    s;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(M, {
        className: `contents`,
        children: (0, $.jsx)(v, {
          id: `textFileEditor.discardConfirmation.title`,
          defaultMessage: `Discard file changes?`,
          description: `Title for the confirmation dialog shown when an unsaved file cannot be saved before closing its editor`,
        }),
      })),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(m, {
        children: (0, $.jsx)(d, {
          title: s,
          subtitle: (0, $.jsx)(n, {
            className: `contents`,
            children: (0, $.jsx)(v, {
              id: `textFileEditor.discardConfirmation.description`,
              defaultMessage: `Your unsaved changes to this file will be lost`,
              description: `Warning that closing an unsaved file editor will permanently discard its local changes`,
            }),
          }),
        }),
      })),
      (t[4] = c))
    : (c = t[4]);
  let l;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(v, {
        id: `textFileEditor.discardConfirmation.continueViewing`,
        defaultMessage: `Continue viewing`,
        description: `Button label for keeping an unsaved file editor open instead of discarding its changes`,
      })),
      (t[5] = l))
    : (l = t[5]);
  let u;
  t[6] === r
    ? (u = t[7])
    : ((u = (0, $.jsx)(_, {
        color: `secondary`,
        type: `button`,
        onClick: r,
        children: l,
      })),
      (t[6] = r),
      (t[7] = u));
  let f;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(_, {
        color: `danger`,
        type: `submit`,
        children: (0, $.jsx)(v, {
          id: `textFileEditor.discardConfirmation.discard`,
          defaultMessage: `Discard changes`,
          description: `Button label for discarding unsaved file changes and closing the file editor`,
        }),
      })),
      (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] === u
    ? (p = t[10])
    : ((p = (0, $.jsx)(m, { children: (0, $.jsxs)(D, { children: [u, f] }) })),
      (t[9] = u),
      (t[10] = p));
  let h;
  t[11] !== o || t[12] !== p
    ? ((h = (0, $.jsxs)(re, { as: `form`, onSubmit: o, children: [c, p] })),
      (t[11] = o),
      (t[12] = p),
      (t[13] = h))
    : (h = t[13]);
  let g;
  return (
    t[14] !== r || t[15] !== h
      ? ((g = (0, $.jsx)(ue, {
          open: !0,
          onOpenChange: r,
          showDialogClose: !1,
          size: `compact`,
          children: h,
        })),
        (t[14] = r),
        (t[15] = h),
        (t[16] = g))
      : (g = t[16]),
    g
  );
}
var zn, $;
function Bn() {
  return (Bn = e(() => {
    ((zn = I()), y(), x(), L(), O(), ($ = pe()));
  }))();
}
function Vn(e) {
  let t = (0, Hn.c)(42),
    { cwd: n, hostId: r, line: i, path: a, tabId: o } = e,
    s = be(Pe),
    c;
  t[0] === s ? (c = t[1]) : ((c = () => s), (t[0] = s), (t[1] = c));
  let l = F(c),
    u = V(Wn),
    d = n === void 0 ? u : n,
    f = te(),
    p = (0, Un.useRef)(null),
    m = (0, Un.useRef)(null),
    h = (0, Un.useRef)(null),
    g = (0, Un.useRef)(null),
    _ = (0, Un.useRef)(null),
    v;
  t[2] !== l || t[3] !== r || t[4] !== a || t[5] !== o
    ? ((v = () => {
        let e = l(),
          t = Ve(Ue(e, o) ?? `right`),
          n = e.get(t.tabById$, o);
        return n != null &&
          `path` in n.props &&
          n.props.path === a &&
          (!(`hostId` in n.props) || n.props.hostId === r)
          ? t
          : null;
      }),
      (t[2] = l),
      (t[3] = r),
      (t[4] = a),
      (t[5] = o),
      (t[6] = v))
    : (v = t[6]);
  let y = v,
    b;
  t[7] !== y || t[8] !== l || t[9] !== o
    ? ((b = function (e, t) {
        let n = l(),
          r = y();
        if (
          r == null ||
          (t != null && t !== m.current) ||
          (h.current != null &&
            n.get(r.tabById$, o)?.onBeforeClose !== h.current)
        )
          return;
        let i = p.current,
          a = m.current,
          s = async () => {
            let t = l();
            if (Ae(t, r, o)) return !1;
            if (!e) return !0;
            let n = () => {
                let e = l(),
                  t = y();
                return (
                  t != null &&
                  a === m.current &&
                  e.get(t.tabById$, o)?.onBeforeClose === h.current &&
                  !Ae(e, t, o)
                );
              },
              s = await a?.();
            return n()
              ? s
                ? !0
                : new Promise((e) => {
                    ee(l(), Rn, {
                      onClose: () => e(!1),
                      onConfirm: () => {
                        if (!n()) {
                          e(!1);
                          return;
                        }
                        (i?.(), e(!0));
                      },
                    });
                  })
              : !1;
          };
        ((h.current = s),
          r.updateTab(n, o, {
            hasUnsavedChanges: e,
            onBeforeClose: s,
            onSave:
              a == null
                ? void 0
                : () =>
                    y() != null && a === m.current ? a() : Promise.resolve(!1),
          }));
      }),
      (t[7] = y),
      (t[8] = l),
      (t[9] = o),
      (t[10] = b))
    : (b = t[10]);
  let x = b,
    S;
  t[11] !== r || t[12] !== a || t[13] !== s
    ? ((S =
        s.value.kind === `other`
          ? void 0
          : (e, t) => {
              let n = { kind: `file`, hostId: r, path: a, range: t };
              if (s.value.kind === `chatgpt`) {
                if (s.value.conversationId == null) return;
                $e(s, s.value.conversationId, e, n);
              } else Le(s, e, n);
              We();
            }),
      (t[11] = r),
      (t[12] = a),
      (t[13] = s),
      (t[14] = S))
    : (S = t[14]);
  let C;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (e) => {
        p.current = e;
      }),
      (t[15] = C))
    : (C = t[15]);
  let w;
  t[16] !== f || t[17] !== s
    ? ((w = () => {
        s.get(ce).danger(
          f.formatMessage({
            id: `textFileEditor.openError`,
            defaultMessage: `Could not open file`,
            description: `Toast shown when the text file editor cannot open a file`,
          }),
          { errorAnalytics: { toastId: `textFileEditor.openError` } },
        );
      }),
      (t[16] = f),
      (t[17] = s),
      (t[18] = w))
    : (w = t[18]);
  let ne;
  t[19] !== y || t[20] !== x || t[21] !== s || t[22] !== o
    ? ((ne = (e) => {
        if (e == null) return;
        ((m.current = e), (h.current = null));
        let t = y();
        t != null && x(s.get(t.tabById$, o)?.hasUnsavedChanges === !0, e);
      }),
      (t[19] = y),
      (t[20] = x),
      (t[21] = s),
      (t[22] = o),
      (t[23] = ne))
    : (ne = t[23]);
  let T;
  t[24] !== f || t[25] !== s
    ? ((T = () => {
        s.get(ce).danger(
          f.formatMessage({
            id: `textFileEditor.saveError`,
            defaultMessage: `Could not save file`,
            description: `Toast shown when the text file editor cannot save a file`,
          }),
          { errorAnalytics: { toastId: `textFileEditor.saveError` } },
        );
      }),
      (t[24] = f),
      (t[25] = s),
      (t[26] = T))
    : (T = t[26]);
  let E;
  t[27] !== y || t[28] !== s || t[29] !== o
    ? ((E = (e) => {
        g.current = e;
        let t = _.current ?? y();
        t != null &&
          ((_.current = t),
          t.updateTab(s, o, {
            onBeforeMove:
              e == null
                ? void 0
                : () => {
                    g.current?.();
                  },
          }));
      }),
      (t[27] = y),
      (t[28] = s),
      (t[29] = o),
      (t[30] = E))
    : (E = t[30]);
  let re;
  return (
    t[31] !== d ||
    t[32] !== r ||
    t[33] !== i ||
    t[34] !== a ||
    t[35] !== x ||
    t[36] !== S ||
    t[37] !== w ||
    t[38] !== ne ||
    t[39] !== T ||
    t[40] !== E
      ? ((re = {
          cwd: d,
          filePath: a,
          hostId: r,
          line: i,
          onAddSelectedTextToChat: S,
          onDiscardChange: C,
          onLoadError: w,
          onSaveChange: ne,
          onSaveError: T,
          onScrollFlushChange: E,
          onUnsavedChangesChange: x,
        }),
        (t[31] = d),
        (t[32] = r),
        (t[33] = i),
        (t[34] = a),
        (t[35] = x),
        (t[36] = S),
        (t[37] = w),
        (t[38] = ne),
        (t[39] = T),
        (t[40] = E),
        (t[41] = re))
      : (re = t[41]),
    re
  );
}
var Hn, Un, Wn;
function Gn() {
  return (Gn = e(() => {
    ((Hn = I()),
      N(),
      (Un = A()),
      y(),
      ze(),
      Be(),
      nt(),
      tt(),
      p(),
      E(),
      ke(),
      je(),
      Bn(),
      Me(),
      k(),
      (Wn = C(Pe, ({ get: e, scope: t }) =>
        t.value.kind === `other` ? null : e(et),
      )));
  }))();
}
function Kn(e) {
  let t = (0, Jn.c)(112),
    {
      commentProps: n,
      column: r,
      conversationId: i,
      cwd: a,
      editor: s,
      headerActions: c,
      hideFileNavigation: l,
      hostId: u,
      onContentChange: d,
      onDownload: f,
      isActive: p,
      onOpenLocation: m,
      onSelectFile: h,
      onSaveChange: g,
      onUnsavedChangesChange: _,
      path: v,
      renderSlots: y,
      setTabState: b,
      tabId: x,
      tabState: S,
      workspaceRoot: C,
      workspaceRoots: ee,
    } = e,
    w = l !== void 0 && l,
    T = be(o),
    E = (0, Xn.useRef)(null),
    re = te(),
    ie = V(Ye),
    ae;
  t[0] !== s.kind || t[1] !== v
    ? ((ae = s.kind === `pierre` && /\.tex$/i.test(v)),
      (t[0] = s.kind),
      (t[1] = v),
      (t[2] = ae))
    : (ae = t[2]);
  let oe = ae,
    D = oe ? (S.latexFileTreeOpen ?? !1) : ie,
    se = V(Ke),
    ce = V(Ge),
    O = u === `durable` && ce?.hostId === u ? ce.environmentId : void 0,
    le = O ?? null,
    ue = O == null ? null : (ce?.cwd ?? null),
    k;
  t[3] !== le || t[4] !== ue
    ? ((k = { environmentId: le, cwd: ue }),
      (t[3] = le),
      (t[4] = ue),
      (t[5] = k))
    : (k = t[5]);
  let { data: fe } = de(Re, k),
    A = he(v) || P(v) ? Yn.default.win32 : Yn.default.posix,
    j =
      ee ??
      (T.value.routeKind === `other` ? [C ?? A.dirname(A.dirname(v))] : se),
    M = C === void 0 ? (j[0] ?? null) : C;
  u === `durable` && ((M = fe ?? null), (j = M == null ? [] : [M]));
  let pe;
  t[6] !== a ||
  t[7] !== u ||
  t[8] !== v ||
  t[9] !== x ||
  t[10] !== S.lineToReveal
    ? ((pe = { cwd: a, hostId: u, line: S.lineToReveal, path: v, tabId: x }),
      (t[6] = a),
      (t[7] = u),
      (t[8] = v),
      (t[9] = x),
      (t[10] = S.lineToReveal),
      (t[11] = pe))
    : (pe = t[11]);
  let N = Vn(pe),
    ge = (0, Xn.useRef)(0),
    _e;
  t[12] !== u || t[13] !== d || t[14] !== v
    ? ((_e = (e) => {
        if (d == null) return;
        let t = (ge.current += 1);
        if (e != null) {
          d(e);
          return;
        }
        Qt({ hostId: u, path: v })
          .then((e) => {
            ge.current === t && d(e);
          })
          .catch(qn);
      }),
      (t[12] = u),
      (t[13] = d),
      (t[14] = v),
      (t[15] = _e))
    : (_e = t[15]);
  let ve = _e,
    F;
  t[16] !== b || t[17] !== ve
    ? ((F = (e) => {
        (b((t) => (t.pierreDraft === e ? t : { ...t, pierreDraft: e })),
          ve(e?.content ?? null));
      }),
      (t[16] = b),
      (t[17] = ve),
      (t[18] = F))
    : (F = t[18]);
  let ye = F,
    xe;
  t[19] === b
    ? (xe = t[20])
    : ((xe = (e) => {
        b((t) =>
          t.markdownSourceScrollTop === e
            ? t
            : { ...t, markdownSourceScrollTop: e },
        );
      }),
      (t[19] = b),
      (t[20] = xe));
  let Se = xe,
    Ce;
  t[21] === b
    ? (Ce = t[22])
    : ((Ce = (e) => {
        b((t) => ({ ...t, markdownScrollSnapshot: e }));
      }),
      (t[21] = b),
      (t[22] = Ce));
  let I = Ce,
    L;
  t[23] === b
    ? (L = t[24])
    : ((L = (e) => {
        b((t) => (t.markdownMode === e ? t : { ...t, markdownMode: e }));
      }),
      (t[23] = b),
      (t[24] = L));
  let R = L,
    we;
  t[25] !== b || t[26] !== ve
    ? ((we = (e) => {
        (b((t) => (t.textDraft === e ? t : { ...t, textDraft: e })),
          ve(e?.content ?? null));
      }),
      (t[25] = b),
      (t[26] = ve),
      (t[27] = we))
    : (we = t[27]);
  let z = we,
    B;
  t[28] === b
    ? (B = t[29])
    : ((B = (e) => {
        b((t) => (t.scrollTop === e ? t : { ...t, scrollTop: e }));
      }),
      (t[28] = b),
      (t[29] = B));
  let H = B,
    Te;
  t[30] === b
    ? (Te = t[31])
    : ((Te = (e) => {
        b((t) => (t.lineToReveal === e ? { ...t, lineToReveal: void 0 } : t));
      }),
      (t[30] = b),
      (t[31] = Te));
  let U = Te,
    Ee;
  t[32] !== N || t[33] !== g
    ? ((Ee = (e) => {
        ((E.current = e), N.onSaveChange(e), g?.(e));
      }),
      (t[32] = N),
      (t[33] = g),
      (t[34] = Ee))
    : (Ee = t[34]);
  let W = Ee,
    De;
  t[35] !== N || t[36] !== _
    ? ((De = (e, t) => {
        (N.onUnsavedChangesChange(e, t), _?.(e));
      }),
      (t[35] = N),
      (t[36] = _),
      (t[37] = De))
    : (De = t[37]);
  let G = De,
    Oe = (e, t) => {
      if (h != null) {
        h(e, t);
        return;
      }
      Ne()?.(T, e, {
        hostId: u,
        isPreview: t?.isPreview,
        target: Ue(T, x) ?? `right`,
        workspaceRoot: T.value.routeKind === `other` ? M : void 0,
      });
    },
    K =
      M == null || w
        ? void 0
        : (0, Zn.jsx)(me, {
            "aria-label": re.formatMessage({
              id: `review.fileSource.browser.toggleFileTree`,
              defaultMessage: `Toggle file tree`,
              description: `Accessible label for a button that toggles the workspace file tree`,
            }),
            "aria-pressed": D,
            variant: D ? `selected` : `default`,
            uniform: !0,
            onClick: () => {
              oe ? b((e) => ({ ...e, latexFileTreeOpen: !D })) : Je(T, !D);
            },
            children: (0, Zn.jsx)(Ut, {
              "aria-hidden": !0,
              className: `icon-sm`,
            }),
          }),
    ke;
  t[38] !== c || t[39] !== u || t[40] !== f || t[41] !== v
    ? ((ke =
        f == null
          ? c
          : (0, Zn.jsx)(jt, {
              hostId: u,
              onBeforeDownload: () => E.current?.(),
              onDownload: f,
              path: v,
            })),
      (t[38] = c),
      (t[39] = u),
      (t[40] = f),
      (t[41] = v),
      (t[42] = ke))
    : (ke = t[42]);
  let q = ke,
    J;
  t[43] !== q ||
  t[44] !== K ||
  t[45] !== u ||
  t[46] !== f ||
  t[47] !== v ||
  t[48] !== x
    ? ((J =
        K == null
          ? q
          : (0, Zn.jsxs)(`div`, {
              className: `flex items-center gap-1.5`,
              children: [
                q,
                K,
                (0, Zn.jsx)(kt, {
                  tabId: x,
                  hostId: u,
                  onDownload: f,
                  path: v,
                  showLabel: !0,
                  variant: `viewer`,
                }),
              ],
            })),
      (t[43] = q),
      (t[44] = K),
      (t[45] = u),
      (t[46] = f),
      (t[47] = v),
      (t[48] = x),
      (t[49] = J))
    : (J = t[49]);
  let Ae = J,
    Y =
      M == null || w || (oe && !D)
        ? void 0
        : (0, Zn.jsx)(
            Ft,
            {
              activeFilePath: v,
              hostId: u,
              environmentId: O,
              onSelectFile: Oe,
              roots: j,
              type: `workspace`,
            },
            JSON.stringify([u, O, M]),
          );
  switch (s.kind) {
    case `markdown`: {
      let e = q ?? K,
        r = x === ne.PLAN,
        a = w ? void 0 : Oe,
        o = w ? null : M,
        s = u === `durable` ? j : ee,
        c;
      return (
        t[50] !== n ||
        t[51] !== i ||
        t[52] !== U ||
        t[53] !== W ||
        t[54] !== G ||
        t[55] !== N ||
        t[56] !== y ||
        t[57] !== R ||
        t[58] !== I ||
        t[59] !== Se ||
        t[60] !== ye ||
        t[61] !== H ||
        t[62] !== z ||
        t[63] !== Y ||
        t[64] !== e ||
        t[65] !== r ||
        t[66] !== a ||
        t[67] !== o ||
        t[68] !== s ||
        t[69] !== S.markdownMode ||
        t[70] !== S.markdownScrollSnapshot ||
        t[71] !== S.markdownSourceScrollTop ||
        t[72] !== S.pierreDraft ||
        t[73] !== S.scrollTop ||
        t[74] !== S.textDraft
          ? ((c = (0, Zn.jsx)(jn, {
              ...N,
              commentProps: n,
              conversationId: i,
              headerActions: e,
              hideFileHeader: r,
              initialMode: S.markdownMode,
              initialMarkdownDraft: S.textDraft,
              initialMarkdownScrollSnapshot: S.markdownScrollSnapshot,
              initialMarkdownScrollTop: S.scrollTop,
              initialSourceDraft: S.pierreDraft,
              initialSourceScrollTop: S.markdownSourceScrollTop,
              onMarkdownDraftChange: z,
              onLineRevealHandled: U,
              onMarkdownScrollChange: H,
              onMarkdownScrollSnapshotChange: I,
              onModeChange: R,
              onSelectFile: a,
              onSaveChange: W,
              onSourceDraftChange: ye,
              onSourceScrollChange: Se,
              onUnsavedChangesChange: G,
              renderSlots: y,
              sidePane: Y,
              workspaceRoot: o,
              workspaceRoots: s,
            })),
            (t[50] = n),
            (t[51] = i),
            (t[52] = U),
            (t[53] = W),
            (t[54] = G),
            (t[55] = N),
            (t[56] = y),
            (t[57] = R),
            (t[58] = I),
            (t[59] = Se),
            (t[60] = ye),
            (t[61] = H),
            (t[62] = z),
            (t[63] = Y),
            (t[64] = e),
            (t[65] = r),
            (t[66] = a),
            (t[67] = o),
            (t[68] = s),
            (t[69] = S.markdownMode),
            (t[70] = S.markdownScrollSnapshot),
            (t[71] = S.markdownSourceScrollTop),
            (t[72] = S.pierreDraft),
            (t[73] = S.scrollTop),
            (t[74] = S.textDraft),
            (t[75] = c))
          : (c = t[75]),
        c
      );
    }
    case `pierre`: {
      let e = oe ? Qn : Et,
        a;
      t[76] !== e || t[77] !== u || t[78] !== v
        ? ((a = e === Qn ? JSON.stringify([u, v]) : void 0),
          (t[76] = e),
          (t[77] = u),
          (t[78] = v),
          (t[79] = a))
        : (a = t[79]);
      let o = S.lineToReveal == null ? S.scrollTop : null,
        c;
      t[80] !== w || t[81] !== m || t[82] !== T
        ? ((c =
            w || m == null
              ? void 0
              : (e) => {
                  m(T, e);
                }),
          (t[80] = w),
          (t[81] = m),
          (t[82] = T),
          (t[83] = c))
        : (c = t[83]);
      let l = w ? void 0 : Oe,
        d;
      t[84] !== T || t[85] !== x
        ? ((d = Ue(T, x) ?? void 0), (t[84] = T), (t[85] = x), (t[86] = d))
        : (d = t[86]);
      let f = w ? null : M,
        h = u === `durable` ? j : ee,
        g;
      return (
        t[87] !== e ||
        t[88] !== r ||
        t[89] !== n ||
        t[90] !== i ||
        t[91] !== s.language ||
        t[92] !== U ||
        t[93] !== W ||
        t[94] !== G ||
        t[95] !== Ae ||
        t[96] !== p ||
        t[97] !== N ||
        t[98] !== y ||
        t[99] !== ye ||
        t[100] !== H ||
        t[101] !== Y ||
        t[102] !== a ||
        t[103] !== o ||
        t[104] !== c ||
        t[105] !== l ||
        t[106] !== d ||
        t[107] !== f ||
        t[108] !== h ||
        t[109] !== x ||
        t[110] !== S.pierreDraft
          ? ((g = (0, Zn.jsx)(
              e,
              {
                ...N,
                commentProps: n,
                column: r,
                conversationId: i,
                headerActions: Ae,
                initialDraft: S.pierreDraft,
                initialScrollTop: o,
                isActive: p,
                language: s.language,
                onDraftChange: ye,
                onLineRevealHandled: U,
                onOpenLocation: c,
                onScrollChange: H,
                onSelectFile: l,
                panelId: d,
                onSaveChange: W,
                onUnsavedChangesChange: G,
                renderSlots: y,
                sidePane: Y,
                tabId: x,
                workspaceRoot: f,
                workspaceRoots: h,
              },
              a,
            )),
            (t[87] = e),
            (t[88] = r),
            (t[89] = n),
            (t[90] = i),
            (t[91] = s.language),
            (t[92] = U),
            (t[93] = W),
            (t[94] = G),
            (t[95] = Ae),
            (t[96] = p),
            (t[97] = N),
            (t[98] = y),
            (t[99] = ye),
            (t[100] = H),
            (t[101] = Y),
            (t[102] = a),
            (t[103] = o),
            (t[104] = c),
            (t[105] = l),
            (t[106] = d),
            (t[107] = f),
            (t[108] = h),
            (t[109] = x),
            (t[110] = S.pierreDraft),
            (t[111] = g))
          : (g = t[111]),
        g
      );
    }
  }
}
function qn(e) {
  ye.warning(`Failed to update saved plan content`, {
    safe: {},
    sensitive: { error: e },
  });
}
var Jn, Yn, Xn, Zn, Qn, $n;
function er() {
  return (er = e(() => {
    ((Jn = I()),
      ut(),
      N(),
      (Yn = t(ve(), 1)),
      z(),
      (Xn = A()),
      y(),
      Xe(),
      At(),
      B(),
      Qe(),
      Ie(),
      Ht(),
      Ln(),
      X(),
      qe(),
      Pt(),
      b(),
      je(),
      $t(),
      Gn(),
      Me(),
      s(),
      fe(),
      l(),
      (Zn = pe()),
      (Qn = T(lt)),
      ($n = function (e) {
        let t = (0, Jn.c)(3),
          n = e.editor.kind === `pierre` ? void 0 : e.tabId,
          r;
        return (
          t[0] !== e || t[1] !== n
            ? ((r = (0, Zn.jsx)(Kn, { ...e }, n)),
              (t[0] = e),
              (t[1] = n),
              (t[2] = r))
            : (r = t[2]),
          r
        );
      }));
  }))();
}
export { er as n, $n as t };
//# sourceMappingURL=text-file-editor-tab-content.electron-988fbd176dee.js.map
