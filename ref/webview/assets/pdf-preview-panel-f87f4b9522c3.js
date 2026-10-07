import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $b as n,
  D$ as r,
  Ev as i,
  GJt as a,
  Gx as o,
  KJt as s,
  M$ as c,
  ME as l,
  MKt as u,
  Nin as d,
  Oin as f,
  P$ as p,
  PE as m,
  QJt as h,
  QT as g,
  Rin as ee,
  UPt as _,
  Ux as v,
  XT as y,
  YPt as te,
  ZHt as b,
  ZJt as x,
  ZRt as S,
  Zv as C,
  _7t as w,
  cE as T,
  cfn as E,
  eln as D,
  f$t as O,
  f7t as k,
  hbt as A,
  lE as j,
  m7t as ne,
  nHt as re,
  ndn as ie,
  pK as M,
  rK as N,
  sfn as P,
  tdn as ae,
  u$t as oe,
  uK as se,
  vYt as F,
  vbt as I,
  y7t as L,
} from "./app-shared-122c56612a72.js";
import {
  Em as ce,
  Fct as le,
  Fqt as ue,
  Ict as de,
  Jst as fe,
  Kst as pe,
  Nct as R,
  Nqt as me,
  S2t as he,
  Ust as z,
  Yst as B,
  ah as V,
  ih as ge,
  jct as H,
  qst as U,
  w2t as _e,
  x2t as ve,
  zct as ye,
} from "./app-initial-69cd8dbddec5.js";
import {
  $u as be,
  Hu as xe,
  Qu as Se,
  Uu as Ce,
  Vu as we,
  ld as Te,
  nd as Ee,
  od as W,
  rd as De,
  sd as Oe,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as ke,
  t as Ae,
} from "./PopcornManualEditHeaderControls-1f0616bc3159.js";
import {
  c as je,
  i as Me,
  l as Ne,
  n as Pe,
  o as Fe,
  s as Ie,
  u as Le,
} from "./artifact-annotation-batch-controls-97361ca4b4b6.js";
import { n as Re, t as ze } from "./PopcornReviewBarOverlay-d505cb784019.js";
import { n as Be, t as Ve } from "./annotation-mode-icon-775f8ddb5895.js";
import { t as He, u as Ue } from "./panel-state-1e9acefa7a03.js";
import { n as We, t as Ge } from "./layout-ffcccb5cf8f3.js";
import { r as Ke } from "./artifact-accessories-c70444a0fe5f.js";
import {
  n as qe,
  t as Je,
} from "./presentation-annotation-coachmark-f3c53dc72c4a.js";
import { n as Ye, t as Xe } from "./menu-items-e6f6a863c5c9.js";
import { n as Ze, t as Qe } from "./header-6a0a28b1ff98.js";
import { n as $e, t as et } from "./artifact-originating-turn-5e432d9a35ec.js";
import {
  n as tt,
  r as G,
  t as nt,
} from "./artifact-preview-header-b399389569c2.js";
import { n as rt, t as it } from "./artifact-preview-status-4eea62ee280d.js";
import { o as at, t as ot } from "./artifact-preview-zoom-be9e5386c42a.js";
import {
  a as st,
  c as ct,
  i as lt,
  l as ut,
  r as dt,
  s as ft,
  t as pt,
} from "./paged-thumbnail-rail-layout-274c5845f219.js";
import {
  n as mt,
  t as ht,
} from "./annotation-comment-editor-card-258540fbd451.js";
import { n as gt, r as _t, t as vt } from "./document-962c832feba6.js";
function K(e) {
  return `${e.localPdfContext?.path ?? ``}:${e.localPdfContext?.pageNumber ?? 0}:${e.position.line}`;
}
function yt(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `num` in e &&
    typeof e.num == `number` &&
    `gen` in e &&
    typeof e.gen == `number`
  );
}
var q;
function bt() {
  return (bt = e(() => {
    q = class {
      isInPresentationMode = !1;
      externalLinksEnabled = !0;
      constructor({ pageSelector: e, pdfDocument: t, scrollRootRef: n }) {
        ((this.pageSelector = e),
          (this.pdfDocument = t),
          (this.scrollRootRef = n));
      }
      pageSelector;
      pdfDocument;
      scrollRootRef;
      get pagesCount() {
        return this.pdfDocument.numPages;
      }
      set page(e) {
        this.scrollToPage(e);
      }
      get page() {
        return 1;
      }
      set rotation(e) {}
      get rotation() {
        return 0;
      }
      set externalLinkEnabled(e) {
        this.externalLinksEnabled = e;
      }
      get externalLinkEnabled() {
        return this.externalLinksEnabled;
      }
      async goToDestination(e) {
        let t =
            typeof e == `string` ? await this.pdfDocument.getDestination(e) : e,
          n = t == null ? null : await this.getDestinationPageNumber(t);
        n != null && this.scrollToPage(n);
      }
      goToPage(e) {
        let t = Number(e);
        Number.isInteger(t) && this.scrollToPage(t);
      }
      goToXY(e) {
        this.scrollToPage(e);
      }
      addLinkAttributes(e, t) {
        if (!t || !this.externalLinksEnabled) {
          ((e.href = ``), (e.onclick = null));
          return;
        }
        ((e.href = t),
          (e.title = t),
          (e.target = `_blank`),
          (e.rel = `noopener noreferrer nofollow`),
          (e.onclick = null));
      }
      getDestinationHash(e) {
        return typeof e == `string` && e.length > 0
          ? this.getAnchorUrl(`#${window.encodeURIComponent(e)}`)
          : this.getAnchorUrl(``);
      }
      getAnchorUrl(e) {
        return typeof e == `string` ? e : ``;
      }
      setHash(e) {}
      executeNamedAction(e) {}
      executeSetOCGState(e) {}
      async getDestinationPageNumber(e) {
        let t = e[0];
        if (typeof t == `number` && Number.isInteger(t)) return t + 1;
        if (!yt(t)) return null;
        let n = this.pdfDocument.cachedPageNumber(t);
        if (n != null) return n;
        try {
          return (await this.pdfDocument.getPageIndex(t)) + 1;
        } catch {
          return null;
        }
      }
      scrollToPage(e) {
        e < 1 ||
          e > this.pdfDocument.numPages ||
          (
            this.scrollRootRef.current?.querySelector(
              `${this.pageSelector}[data-page-number="${e}"]`,
            ) ?? null
          )?.scrollIntoView({ block: `start`, inline: `nearest` });
      }
    };
  }))();
}
function xt(e) {
  let t = (0, St.c)(8),
    {
      deferMs: n,
      page: r,
      pageSelector: i,
      pdfDocument: a,
      scrollRootRef: o,
    } = e,
    s = (0, Ct.useRef)(null),
    c,
    l;
  (t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a || t[4] !== o
    ? ((c = () => {
        let e = s.current;
        if (e == null) return;
        let t = e;
        t.innerHTML = ``;
        let c = !1,
          l = null,
          u = async function () {
            let e = await vt(),
              n = await r.getAnnotations();
            if (c || n.length === 0) return;
            let s = r.getViewport({ scale: 1 }),
              l = new q({ pageSelector: i, pdfDocument: a, scrollRootRef: o });
            await new e.AnnotationLayer({
              accessibilityManager: void 0,
              annotationCanvasMap: void 0,
              annotationEditorUIManager: void 0,
              annotationStorage: void 0,
              commentManager: void 0,
              div: t,
              linkService: l,
              page: r,
              structTreeLayer: void 0,
              viewport: s,
            }).render({
              annotations: n,
              div: t,
              linkService: l,
              page: r,
              renderForms: !1,
              viewport: s,
            });
          };
        return (
          (l = setTimeout(() => {
            u();
          }, n)),
          () => {
            ((c = !0), l != null && clearTimeout(l), (t.innerHTML = ``));
          }
        );
      }),
      (l = [n, r, i, a, o]),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = c),
      (t[6] = l))
    : ((c = t[5]), (l = t[6])),
    (0, Ct.useEffect)(c, l));
  let u;
  return (
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (0, wt.jsx)(`div`, { ref: s, className: `annotationLayer` })),
        (t[7] = u))
      : (u = t[7]),
    u
  );
}
var St, Ct, wt;
function Tt() {
  return (Tt = e(() => {
    ((St = P()), (Ct = E()), gt(), bt(), (wt = D()));
  }))();
}
function Et(e) {
  let n = (0, Lt.c)(89),
    {
      ref: r,
      annotationBatchingEnabled: i,
      annotationSourcePath: o,
      comments: s,
      editingDisabled: c,
      getOriginatingTurn: l,
      isCommentMode: u,
      nextCommentNumber: d,
      onCommentsChange: f,
      onDraftActiveChange: p,
      onFocusAnnotation: m,
      onInteractionChange: h,
      onStarted: g,
      onSendBatch: _,
      requestEditsEnabled: v,
      originatingTurn: y,
      conversationId: b,
      page: x,
      pageCount: S,
      pageNumber: C,
      pageSize: w,
      path: T,
      threadId: E,
      title: D,
    } = e,
    O = c !== void 0 && c,
    k = v !== void 0 && v,
    A = ne(a),
    M = ee(),
    N = k || i,
    P;
  n[0] === O ? (P = n[1]) : ((P = () => O), (n[0] = O), (n[1] = P));
  let ae = j(P),
    se = (0, Rt.useRef)(null),
    F;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = () => (
        (se.current = Symbol()),
        () => {
          se.current = null;
        }
      )),
      (n[2] = F))
    : (F = n[2]);
  let I;
  (n[3] !== b || n[4] !== x || n[5] !== C || n[6] !== T
    ? ((I = [b, x, C, T]),
      (n[3] = b),
      (n[4] = x),
      (n[5] = C),
      (n[6] = T),
      (n[7] = I))
    : (I = n[7]),
    (0, Rt.useEffect)(F, I));
  let L;
  if (n[8] !== s || n[9] !== C) {
    L = [];
    for (let e of s) {
      if (e.localPdfContext?.pageNumber !== C) continue;
      let t = At(e),
        n = e.localPdfCommentMetadata;
      t != null &&
        n != null &&
        L.push({
          id: K(e),
          label: e.position.line,
          body: jt(e),
          anchor: t,
          pageSize: n.pageSize,
        });
    }
    ((n[8] = s), (n[9] = C), (n[10] = L));
  } else L = n[10];
  let ce;
  n[11] !== s || n[12] !== f
    ? ((ce = (e, t) => {
        f((n) => ft(n, s, e, t, K));
      }),
      (n[11] = s),
      (n[12] = f),
      (n[13] = ce))
    : (ce = n[13]);
  let le = ce,
    ue = `${b}:${T}:${C}`,
    de;
  n[14] !== M || n[15] !== k
    ? ((de = k
        ? M.formatMessage({
            id: `artifactViewer.requestEdits`,
            defaultMessage: `Request edits`,
            description: `Button label for requesting edits to an artifact`,
          })
        : M.formatMessage({
            id: `artifactPdfPreview.askForChange`,
            defaultMessage: `Ask for change`,
            description: `Button label for starting a contextual PDF annotation from selected text`,
          })),
      (n[14] = M),
      (n[15] = k),
      (n[16] = de))
    : (de = n[16]);
  let pe;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = Ce()), (n[17] = pe))
    : (pe = n[17]);
  let R;
  n[18] === M
    ? (R = n[19])
    : ((R = (e) =>
        M.formatMessage(
          {
            id: `artifactPdfPreview.commentMarkerLabel`,
            defaultMessage: `PDF annotation {commentNumber}`,
            description: `Accessible label for a placed PDF annotation marker`,
          },
          { commentNumber: e },
        )),
      (n[18] = M),
      (n[19] = R));
  let me;
  n[20] !== p || n[21] !== C
    ? ((me = (e) => p?.(C, e)), (n[20] = p), (n[21] = C), (n[22] = me))
    : (me = n[22]);
  let he;
  n[23] !== l ||
  n[24] !== u ||
  n[25] !== g ||
  n[26] !== y ||
  n[27] !== A ||
  n[28] !== E
    ? ((he = (e) => {
        (fe(
          A,
          {
            artifactType: `pdf`,
            importKind: `pdf`,
            originatingTurn: l == null ? y : l(),
            threadId: E,
          },
          { annotationModeEnabled: u, startSource: e },
        ),
          g?.());
      }),
      (n[23] = l),
      (n[24] = u),
      (n[25] = g),
      (n[26] = y),
      (n[27] = A),
      (n[28] = E),
      (n[29] = he))
    : (he = n[29]);
  let z;
  n[30] !== A || n[31] !== E
    ? ((z = () =>
        U(A, { artifactType: `pdf`, importKind: `pdf`, threadId: E })),
      (n[30] = A),
      (n[31] = E),
      (n[32] = z))
    : (z = n[32]);
  let V;
  n[33] !== N || n[34] !== le || n[35] !== _
    ? ((V = N
        ? (e, t) => {
            (le(e, t), _?.());
          }
        : void 0),
      (n[33] = N),
      (n[34] = le),
      (n[35] = _),
      (n[36] = V))
    : (V = n[36]);
  let ge;
  n[37] === f
    ? (ge = n[38])
    : ((ge = (e) => f((t) => t.filter((t) => K(t) !== e))),
      (n[37] = f),
      (n[38] = ge));
  let H;
  n[39] !== o ||
  n[40] !== N ||
  n[41] !== b ||
  n[42] !== l ||
  n[43] !== u ||
  n[44] !== ae ||
  n[45] !== d ||
  n[46] !== f ||
  n[47] !== _ ||
  n[48] !== y ||
  n[49] !== x ||
  n[50] !== S ||
  n[51] !== C ||
  n[52] !== T ||
  n[53] !== A ||
  n[54] !== E ||
  n[55] !== D
    ? ((H = async (e) => {
        let {
            anchor: n,
            pageSize: r,
            body: i,
            submitMode: a,
            submitSource: s,
          } = e,
          c = se.current,
          p = kt({ anchor: n, pageSize: r }),
          m = crypto.randomUUID(),
          h;
        try {
          h = await Mt({
            anchor: n,
            commentId: m,
            markerLabel: String(d),
            page: x,
            pageNumber: C,
            pageSize: r,
          });
        } catch {
          h = void 0;
        }
        if (ae() || c == null || se.current !== c) return `canceled`;
        let g = oe({
          body: i,
          line: d,
          metadata: p,
          pageCount: S,
          pageNumber: C,
          path: T,
          screenshot: h,
          sourcePath: o,
          title: D,
        });
        return (
          t(A, re, { commentType: p.kind, submitMode: a }),
          B(
            A,
            {
              artifactType: `pdf`,
              importKind: `pdf`,
              originatingTurn: l == null ? y : l(),
              threadId: E,
            },
            {
              annotationModeEnabled: u,
              annotationTargetKind: p.kind,
              submitMode: a,
              submitSource: s,
            },
          ),
          a === `direct` && !N
            ? ie.dispatchHostMessage({
                type: `pdf-direct-comment`,
                body: i,
                comment: g,
                conversationId: b,
                sessionId: m,
              })
            : (f((e) => [...e, g]), a === `direct` && _?.()),
          `submitted`
        );
      }),
      (n[39] = o),
      (n[40] = N),
      (n[41] = b),
      (n[42] = l),
      (n[43] = u),
      (n[44] = ae),
      (n[45] = d),
      (n[46] = f),
      (n[47] = _),
      (n[48] = y),
      (n[49] = x),
      (n[50] = S),
      (n[51] = C),
      (n[52] = T),
      (n[53] = A),
      (n[54] = E),
      (n[55] = D),
      (n[56] = H))
    : (H = n[56]);
  let _e;
  n[57] !== M || n[58] !== A
    ? ((_e = () =>
        A.get(te).danger(
          M.formatMessage({
            id: `artifactAnnotationComment.submitError`,
            defaultMessage: `Unable to submit annotation`,
            description: `Toast shown when preparing an annotation for saving or sending fails`,
          }),
          {
            errorAnalytics: {
              toastId: `artifactAnnotationComment.submitError`,
            },
          },
        )),
      (n[57] = M),
      (n[58] = A),
      (n[59] = _e))
    : (_e = n[59]);
  let ve;
  n[60] !== N ||
  n[61] !== b ||
  n[62] !== M ||
  n[63] !== C ||
  n[64] !== T ||
  n[65] !== L ||
  n[66] !== D
    ? ((ve = (e) => {
        let t = e.body;
        if (e.target.mode === `edit`) {
          let n = e.target.annotationId;
          t = L.find((e) => e.id === n)?.body ?? e.body;
        }
        let n = Ot({
          anchor: e.anchor,
          body: t,
          conversationId: b,
          pageNumber: C,
          pageSize: e.pageSize,
          path: T,
          target:
            e.target.mode === `edit`
              ? { mode: `edit`, commentId: e.target.annotationId }
              : e.target,
          title: D,
        });
        return (0, zt.jsx)(
          ht,
          {
            allowImageAttachments: !1,
            allowDirectSubmitOnEdit: N,
            createSubmitButtonSize: `formatToolbar`,
            defaultCreateSubmitMode: N ? `saved` : `direct`,
            inputAriaLabel: M.formatMessage({
              id: `artifactPdfPreview.commentInput`,
              defaultMessage: `PDF annotation comment`,
              description: `Aria label for the PDF annotation comment input`,
            }),
            keyboardEventTarget: typeof window > `u` ? void 0 : window,
            placeholder: M.formatMessage({
              id: `artifactAnnotationComment.placeholder`,
              defaultMessage: `Describe a change or ask a question`,
              description: `Placeholder text for an artifact annotation comment editor`,
            }),
            session: { ...n, draftBody: e.body },
            windowHeight: 208,
            onCancel: e.onCancel,
            onDelete: e.onDelete,
            onDirectSubmit: e.onDirectSubmit,
            onEscape: e.onEscape,
            onBodyChange: e.onBodyChange,
            onDictationBusyChange: e.onDictationBusyChange,
            onLightDismissibilityChange: Bt,
            onMounted: Bt,
            onSubmit: e.onSubmit,
          },
          n.sessionId,
        );
      }),
      (n[60] = N),
      (n[61] = b),
      (n[62] = M),
      (n[63] = C),
      (n[64] = T),
      (n[65] = L),
      (n[66] = D),
      (n[67] = ve))
    : (ve = n[67]);
  let ye;
  return (
    n[68] !== le ||
    n[69] !== O ||
    n[70] !== u ||
    n[71] !== d ||
    n[72] !== m ||
    n[73] !== h ||
    n[74] !== w ||
    n[75] !== L ||
    n[76] !== r ||
    n[77] !== R ||
    n[78] !== me ||
    n[79] !== he ||
    n[80] !== z ||
    n[81] !== V ||
    n[82] !== ge ||
    n[83] !== H ||
    n[84] !== _e ||
    n[85] !== ve ||
    n[86] !== ue ||
    n[87] !== de
      ? ((ye = (0, zt.jsx)(
          Se,
          {
            ref: r,
            theme: `codex`,
            records: L,
            onFocusAnnotation: m,
            onInteractionChange: h,
            pageSize: w,
            isAnnotationMode: u,
            editingDisabled: O,
            nextAnnotationNumber: d,
            askForEditLabel: de,
            shortcutLabel: pe,
            getAnnotationMarkerLabel: R,
            onDraftActiveChange: me,
            onStarted: he,
            onPillShown: z,
            onEdit: le,
            onEditDirectSubmit: V,
            onDelete: ge,
            onCreate: H,
            onCreateError: _e,
            renderPreviewBody: Dt,
            renderEditor: ve,
          },
          ue,
        )),
        (n[68] = le),
        (n[69] = O),
        (n[70] = u),
        (n[71] = d),
        (n[72] = m),
        (n[73] = h),
        (n[74] = w),
        (n[75] = L),
        (n[76] = r),
        (n[77] = R),
        (n[78] = me),
        (n[79] = he),
        (n[80] = z),
        (n[81] = V),
        (n[82] = ge),
        (n[83] = H),
        (n[84] = _e),
        (n[85] = ve),
        (n[86] = ue),
        (n[87] = de),
        (n[88] = ye))
      : (ye = n[88]),
    ye
  );
}
function Dt(e) {
  return (0, zt.jsx)(we, { body: e });
}
function Ot({
  anchor: e,
  body: t,
  conversationId: n,
  pageNumber: r,
  pageSize: i,
  path: a,
  target: o,
  title: s,
}) {
  let c =
      e.kind === `region`
        ? e.rect
        : { x: e.point.x, y: e.point.y, width: 1, height: 1 },
    l =
      e.kind === `region`
        ? { x: e.rect.x + e.rect.width, y: e.rect.y }
        : e.point;
  return {
    sessionId:
      o.mode === `edit`
        ? `pdf-comment-edit:${o.commentId}`
        : e.kind === `region`
          ? [
              `pdf-comment`,
              r,
              `region`,
              e.rect.x,
              e.rect.y,
              e.rect.width,
              e.rect.height,
            ].join(`:`)
          : [`pdf-comment`, r, `point`, e.point.x, e.point.y].join(`:`),
    conversationId: n,
    target: o,
    anchorState: {
      anchor: {
        kind: `region`,
        pageUrl: a,
        frameUrl: null,
        title: s,
        elementPath: `pdf-page-${r}`,
        point: { xPercent: i.width === 0 ? 0 : (l.x / i.width) * 100, y: l.y },
        rect: c,
        isFixed: !1,
        role: null,
        name: null,
        selector: null,
        framePath: [],
        nearbyText: null,
      },
      viewportRect: c,
      viewportPoint: l,
      viewportSize: i,
    },
    body: t,
    cwd: null,
    placementStrategy: `anchored`,
    previewAlignment: `end`,
    surfaceMode: `editor`,
  };
}
function kt({ anchor: e, pageSize: t }) {
  return e.kind === `region`
    ? {
        kind: `region`,
        pageRect: e.rect,
        pageSize: t,
        nearbyText: e.nearbyText,
        selectedText: e.selectedText,
        selectionKind: e.selectionKind,
        selectionRects: e.selectionRects,
      }
    : { kind: `point`, pagePoint: e.point, pageSize: t };
}
function At(e) {
  let t = e.localPdfCommentMetadata;
  return t == null
    ? null
    : t.kind === `region`
      ? {
          kind: `region`,
          nearbyText: t.nearbyText,
          rect: t.pageRect,
          selectedText: t.selectedText,
          selectionKind: t.selectionKind,
          selectionRects: t.selectionRects,
        }
      : { kind: `point`, point: t.pagePoint };
}
function jt(e) {
  return e.content.flatMap((e) => (e.content_type === `text` ? [e.text] : []))
    .join(`
`);
}
async function Mt({
  anchor: e,
  commentId: t,
  markerLabel: n,
  page: r,
  pageNumber: i,
  pageSize: a,
}) {
  let o = Nt(e, a),
    s = Math.min(2, Math.max(1, 1200 / o.width)),
    c = document.createElement(`canvas`);
  if (
    ((c.width = Math.ceil(a.width * s)),
    (c.height = Math.ceil(a.height * s)),
    c.getContext(`2d`) == null)
  )
    throw Error(`Unable to create PDF screenshot canvas context`);
  await r.render({ canvas: c, viewport: r.getViewport({ scale: s }) }).promise;
  let l = document.createElement(`canvas`);
  ((l.width = Math.ceil(o.width * s)), (l.height = Math.ceil(o.height * s)));
  let u = l.getContext(`2d`);
  if (u == null) throw Error(`Unable to create PDF crop canvas context`);
  return (
    u.drawImage(
      c,
      o.x * s,
      o.y * s,
      o.width * s,
      o.height * s,
      0,
      0,
      l.width,
      l.height,
    ),
    Pt({ anchor: e, context: u, crop: o, markerLabel: n, scale: s }),
    {
      commentId: t,
      dataUrl: l.toDataURL(`image/png`),
      height: l.height,
      pageNumber: i,
      width: l.width,
    }
  );
}
function Nt(e, t) {
  if (e.kind === `region`) {
    let n = Math.max(
      24,
      Math.min(72, Math.min(e.rect.width, e.rect.height) * 0.25),
    );
    return J(
      {
        x: e.rect.x - n,
        y: e.rect.y - n,
        width: e.rect.width + n * 2,
        height: e.rect.height + n * 2,
      },
      t,
    );
  }
  return J(
    { x: e.point.x - 180, y: e.point.y - 120, width: 360, height: 240 },
    t,
  );
}
function J(e, t) {
  let n = Math.min(Math.max(e.width, 1), t.width),
    r = Math.min(Math.max(e.height, 1), t.height);
  return {
    x: It(e.x, 0, t.width - n),
    y: It(e.y, 0, t.height - r),
    width: n,
    height: r,
  };
}
function Pt({ anchor: e, context: t, crop: n, markerLabel: r, scale: i }) {
  if (
    (t.save(),
    (t.strokeStyle = Oe),
    (t.fillStyle = Oe),
    (t.lineWidth = 3),
    (t.font = `bold 14px sans-serif`),
    (t.textAlign = `center`),
    (t.textBaseline = `middle`),
    e.kind === `region`)
  ) {
    let a = (e.rect.x - n.x) * i,
      o = (e.rect.y - n.y) * i,
      s = e.rect.width * i,
      c = e.rect.height * i;
    (t.strokeRect(a, o, s, c), Ft(t, r, a + s, o));
  } else Ft(t, r, (e.point.x - n.x) * i, (e.point.y - n.y) * i);
  t.restore();
}
function Ft(e, t, n, r) {
  (e.beginPath(),
    e.arc(n, r, 11, 0, Math.PI * 2),
    e.fill(),
    (e.lineWidth = 2),
    (e.strokeStyle = `#fff`),
    e.stroke(),
    (e.fillStyle = `#fff`),
    e.fillText(t, n, r + 0.5));
}
function It(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
var Lt, Rt, zt, Bt;
function Vt() {
  return (Vt = e(() => {
    ((Lt = P()),
      u(),
      Te(),
      W(),
      be(),
      k(),
      F(),
      (Rt = E()),
      f(),
      mt(),
      _(),
      ae(),
      S(),
      s(),
      T(),
      z(),
      xe(),
      (zt = D()),
      (Bt = () => {}));
  }))();
}
function Ht(e) {
  let t = (0, Ut.c)(5),
    { deferMs: n, page: r } = e,
    i = (0, Wt.useRef)(null),
    a,
    o;
  (t[0] !== n || t[1] !== r
    ? ((a = () => {
        let e = i.current;
        if (e == null) return;
        let t = e;
        t.innerHTML = ``;
        let a = !1,
          o = null,
          s = null,
          c = async function () {
            let e = await vt();
            if (a) return;
            o = new e.TextLayer({
              container: t,
              textContentSource: r.streamTextContent({
                includeMarkedContent: !0,
              }),
              viewport: r.getViewport({ scale: 1 }),
            });
            try {
              await o.render();
            } catch {
              return;
            }
            if (a) return;
            let n = document.createElement(`div`);
            ((n.className = `endOfContent`), t.append(n));
          };
        return (
          (s = setTimeout(() => {
            c();
          }, n)),
          () => {
            ((a = !0),
              s != null && clearTimeout(s),
              o?.cancel(),
              (t.innerHTML = ``));
          }
        );
      }),
      (o = [n, r]),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = o))
    : ((a = t[2]), (o = t[3])),
    (0, Wt.useEffect)(a, o));
  let s;
  return (
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, Gt.jsx)(`div`, { ref: i, className: `textLayer` })),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
var Ut, Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    ((Ut = P()), (Wt = E()), gt(), (Gt = D()));
  }))();
}
function qt(e) {
  let t = (0, $t.c)(36),
    { onBeforeZoom: n, pageViewportSize: r, pageWidth: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { kind: `page-width` }), (t[0] = a))
    : (a = t[0]);
  let [o, s] = (0, X.useState)(a),
    [c, l] = (0, X.useState)(!1),
    [u, d] = (0, X.useState)(0),
    f = (0, X.useRef)(null),
    p = (0, X.useRef)(null),
    m = (0, X.useRef)(null),
    h;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = () => {
        (l(!0),
          f.current != null && window.clearTimeout(f.current),
          (f.current = window.setTimeout(() => {
            ((f.current = null), l(!1), d(Jt));
          }, 120)));
      }),
      (t[1] = h))
    : (h = t[1]);
  let g = h,
    ee,
    _;
  (t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = () => () => {
        (f.current != null && window.clearTimeout(f.current),
          m.current != null && window.clearTimeout(m.current));
      }),
      (_ = []),
      (t[2] = ee),
      (t[3] = _))
    : ((ee = t[2]), (_ = t[3])),
    (0, X.useEffect)(ee, _));
  let v;
  t[4] === n
    ? (v = t[5])
    : ((v = (e) => {
        (n({ kind: `center` }), g(), s(e));
      }),
      (t[4] = n),
      (t[5] = v));
  let y = v,
    te;
  t[6] !== r || t[7] !== i
    ? ((te = (e) => Yt({ pageViewportSize: r, pageWidth: i, resize: e })),
      (t[6] = r),
      (t[7] = i),
      (t[8] = te))
    : (te = t[8]);
  let b = te,
    x;
  t[9] === y
    ? (x = t[10])
    : ((x = () => {
        y({ kind: `page-width` });
      }),
      (t[9] = y),
      (t[10] = x));
  let S = x,
    C;
  t[11] === y
    ? (C = t[12])
    : ((C = (e) => {
        y({ kind: `percentage`, value: Y(e / 100) });
      }),
      (t[11] = y),
      (t[12] = C));
  let w = C,
    T;
  t[13] !== b || t[14] !== n
    ? ((T = () => {
        (n({ kind: `center` }),
          g(),
          s((e) => ({ kind: `percentage`, value: Zt(b(e), `out`) })));
      }),
      (t[13] = b),
      (t[14] = n),
      (t[15] = T))
    : (T = t[15]);
  let E = T,
    D;
  t[16] !== b || t[17] !== n
    ? ((D = () => {
        (n({ kind: `center` }),
          g(),
          s((e) => ({ kind: `percentage`, value: Zt(b(e), `in`) })));
      }),
      (t[16] = b),
      (t[17] = n),
      (t[18] = D))
    : (D = t[18]);
  let O = D,
    k;
  t[19] !== b || t[20] !== n
    ? ((k = (e) => {
        e.ctrlKey &&
          (e.preventDefault(),
          e.deltaY !== 0 &&
            (m.current != null && window.clearTimeout(m.current),
            (m.current = window.setTimeout(() => {
              ((p.current = null), (m.current = null));
            }, ln)),
            n({ clientX: e.clientX, clientY: e.clientY, kind: `point` }),
            g(),
            s((t) => {
              let n = b(t),
                r = Math.max(-20, Math.min(sn, e.deltaY)),
                i = Y((p.current?.rawZoom ?? n) * Math.exp(-r * on));
              return (
                (p.current = { rawZoom: i }),
                { kind: `percentage`, value: Qt(i) }
              );
            })));
      }),
      (t[19] = b),
      (t[20] = n),
      (t[21] = k))
    : (k = t[21]);
  let A = k,
    j;
  t[22] !== b || t[23] !== o
    ? ((j = Math.round(b(o) * 100)), (t[22] = b), (t[23] = o), (t[24] = j))
    : (j = t[24]);
  let ne;
  return (
    t[25] !== E ||
    t[26] !== S ||
    t[27] !== A ||
    t[28] !== O ||
    t[29] !== c ||
    t[30] !== o ||
    t[31] !== y ||
    t[32] !== w ||
    t[33] !== j ||
    t[34] !== u
      ? ((ne = {
          beginScaleChange: g,
          decreaseZoom: E,
          fitToWidth: S,
          handleWheel: A,
          increaseZoom: O,
          isZooming: c,
          resize: o,
          setResize: y,
          setZoomPercent: w,
          zoomEndTick: u,
          zoomPercent: j,
        }),
        (t[25] = E),
        (t[26] = S),
        (t[27] = A),
        (t[28] = O),
        (t[29] = c),
        (t[30] = o),
        (t[31] = y),
        (t[32] = w),
        (t[33] = j),
        (t[34] = u),
        (t[35] = ne))
      : (ne = t[35]),
    ne
  );
}
function Jt(e) {
  return e + 1;
}
function Yt({ pageViewportSize: e, pageWidth: t, resize: n }) {
  if (n.kind === `percentage`) return Y(n.value);
  let r = (e?.width ?? en.width) * tn;
  return t == null || t <= 0 || r <= 0 ? 1 : Math.min(1, t / r);
}
function Xt({ pageViewportSize: e, pageWidth: t, resize: n }) {
  let r = e ?? en,
    i = r.width / r.height,
    a = r.width * tn * Yt({ pageViewportSize: e, pageWidth: t, resize: n });
  return { height: Math.round(a / i), width: Math.round(a) };
}
function Zt(e, t) {
  let n = Y(e);
  if (t === `in`) {
    for (let e of un) if (e > n + an) return e;
    return un[un.length - 1];
  }
  for (let e = un.length - 1; e >= 0; --e) {
    let t = un[e];
    if (t < n - an) return t;
  }
  return un[0];
}
function Qt(e) {
  for (let t of un) if (Math.abs(e - t) <= t * cn) return t;
  return e;
}
function Y(e) {
  return Math.min(rn, Math.max(nn, e));
}
var $t, X, en, tn, nn, rn, an, on, sn, cn, ln, un;
function dn() {
  return (dn = e(() => {
    (($t = P()),
      (X = E()),
      (en = { height: 792, width: 612 }),
      (tn = 96 / 72),
      (nn = 0.3),
      (rn = 8),
      (an = 1e-4),
      (on = 0.005),
      (sn = 20),
      (cn = 0.02),
      (ln = 200),
      (un = [
        nn,
        0.4,
        0.5,
        0.67,
        0.75,
        0.9,
        1,
        1.1,
        1.25,
        1.5,
        1.75,
        2,
        2.5,
        3,
        4,
        5,
        6,
        7,
        rn,
      ]));
  }))();
}
function fn(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `name` in e &&
    e.name === `RenderingCancelledException`
  );
}
var pn, Z, mn, hn;
function gn() {
  return (gn = e(() => {
    ((pn = P()),
      (Z = E()),
      f(),
      Tt(),
      Vt(),
      Kt(),
      dn(),
      (mn = D()),
      (hn = (0, Z.memo)(function (e) {
        let t = (0, pn.c)(87),
          {
            commentLayer: n,
            currentPage: r,
            pageNumber: i,
            pageSelector: a,
            pageViewportSize: o,
            pageWidth: s,
            pdfDocument: c,
            resize: l,
            renderRequestKey: u,
            scrollRootRef: d,
            isZooming: f,
            onRenderError: p,
            onRendered: m,
            onViewportReady: h,
            onSourceClick: g,
            zoomEndTick: _,
          } = e,
          v = ee(),
          y = (0, Z.useRef)(null),
          te = (0, Z.useRef)(null),
          [b, x] = (0, Z.useState)(null),
          [S, C] = (0, Z.useState)(null),
          [w, T] = (0, Z.useState)(!1),
          E = b?.pdfDocument === c && b.pageNumber === i,
          D = E ? b.page : null,
          O = E ? b.viewportSize : null,
          k = O ?? o,
          A;
        t[0] !== s || t[1] !== l || t[2] !== k
          ? ((A = Xt({ pageViewportSize: k, pageWidth: s, resize: l })),
            (t[0] = s),
            (t[1] = l),
            (t[2] = k),
            (t[3] = A))
          : (A = t[3]);
        let j = A,
          ne = O != null && O.width > 0 ? j.width / O.width : 1,
          re = Math.abs(r - i),
          ie = w || re <= 2,
          M = w || re <= 2,
          N = w ? 50 : 50 + re * 40,
          P = N + re * 60,
          ae,
          oe;
        (t[4] !== i || t[5] !== c || t[6] !== u
          ? ((ae = () => {
              let e = !1;
              return (
                (async function () {
                  try {
                    let t = await c.getPage(i);
                    if (e) return;
                    let n = t.getViewport({ scale: 1 });
                    x({
                      page: t,
                      pageNumber: i,
                      pdfDocument: c,
                      viewportSize: { height: n.height, width: n.width },
                    });
                  } catch {
                    e ||
                      C({ pdfDocument: c, pageNumber: i, renderRequestKey: u });
                  }
                })(),
                () => {
                  e = !0;
                }
              );
            }),
            (oe = [i, c, u]),
            (t[4] = i),
            (t[5] = c),
            (t[6] = u),
            (t[7] = ae),
            (t[8] = oe))
          : ((ae = t[7]), (oe = t[8])),
          (0, Z.useEffect)(ae, oe));
        let se, F;
        (t[9] !== r ||
        t[10] !== S ||
        t[11] !== w ||
        t[12] !== p ||
        t[13] !== i ||
        t[14] !== c ||
        t[15] !== u
          ? ((se = () => {
              S?.pdfDocument !== c ||
                S.pageNumber !== i ||
                S.renderRequestKey !== u ||
                (!w && r !== i) ||
                p?.();
            }),
            (F = [r, S, w, p, i, c, u]),
            (t[9] = r),
            (t[10] = S),
            (t[11] = w),
            (t[12] = p),
            (t[13] = i),
            (t[14] = c),
            (t[15] = u),
            (t[16] = se),
            (t[17] = F))
          : ((se = t[16]), (F = t[17])),
          (0, Z.useEffect)(se, F));
        let I, L;
        (t[18] !== O || t[19] !== h
          ? ((I = () => {
              O != null && h?.();
            }),
            (L = [O, h]),
            (t[18] = O),
            (t[19] = h),
            (t[20] = I),
            (t[21] = L))
          : ((I = t[20]), (L = t[21])),
          (0, Z.useLayoutEffect)(I, L));
        let ce, le;
        (t[22] === d
          ? ((ce = t[23]), (le = t[24]))
          : ((le = () => {
              let e = te.current;
              if (e == null) return;
              if (typeof IntersectionObserver > `u`) {
                T(!0);
                return;
              }
              let t = new IntersectionObserver(
                (e) => {
                  let t = e[0];
                  t != null && T(t.isIntersecting || t.intersectionRatio > 0);
                },
                { root: d.current, rootMargin: `200px 0px`, threshold: 0.01 },
              );
              return (
                t.observe(e),
                () => {
                  t.disconnect();
                }
              );
            }),
            (ce = [d]),
            (t[22] = d),
            (t[23] = ce),
            (t[24] = le)),
          (0, Z.useEffect)(le, ce));
        let ue;
        t[25] !== j.height ||
        t[26] !== j.width ||
        t[27] !== w ||
        t[28] !== f ||
        t[29] !== p ||
        t[30] !== m ||
        t[31] !== D ||
        t[32] !== ie
          ? ((ue = () => {
              let e = y.current;
              if (e == null) return;
              if (D == null || !ie) {
                ((e.width = 0), (e.height = 0));
                return;
              }
              if (f) return;
              let t = D.getViewport({ scale: 1 });
              if (t.width <= 0 || j.width <= 0 || j.height <= 0) return;
              let n = !1,
                r = null,
                i = window.devicePixelRatio || 1,
                a = Math.ceil(j.width * i),
                o = Math.ceil(j.height * i);
              ((e.width = a),
                (e.height = o),
                e.getContext(`2d`)?.clearRect(0, 0, a, o));
              try {
                ((r = D.render({
                  canvas: e,
                  viewport: D.getViewport({ scale: a / t.width }),
                })),
                  r.promise.then(
                    () => {
                      !n && w && m?.();
                    },
                    (e) => {
                      !n && w && !fn(e) && p?.();
                    },
                  ));
              } catch (e) {
                w && !fn(e) && p?.();
                return;
              }
              return () => {
                ((n = !0), r?.cancel());
              };
            }),
            (t[25] = j.height),
            (t[26] = j.width),
            (t[27] = w),
            (t[28] = f),
            (t[29] = p),
            (t[30] = m),
            (t[31] = D),
            (t[32] = ie),
            (t[33] = ue))
          : (ue = t[33]);
        let de;
        (t[34] !== j.height ||
        t[35] !== j.width ||
        t[36] !== w ||
        t[37] !== f ||
        t[38] !== p ||
        t[39] !== m ||
        t[40] !== D ||
        t[41] !== u ||
        t[42] !== ie ||
        t[43] !== _
          ? ((de = [j.height, j.width, w, f, p, m, D, u, ie, _]),
            (t[34] = j.height),
            (t[35] = j.width),
            (t[36] = w),
            (t[37] = f),
            (t[38] = p),
            (t[39] = m),
            (t[40] = D),
            (t[41] = u),
            (t[42] = ie),
            (t[43] = _),
            (t[44] = de))
          : (de = t[44]),
          (0, Z.useEffect)(ue, de));
        let fe = g == null ? void 0 : 0,
          pe;
        t[45] !== v || t[46] !== g || t[47] !== i
          ? ((pe =
              g == null
                ? void 0
                : v.formatMessage(
                    {
                      id: `latex.pdf.sourceNavigation`,
                      defaultMessage: `PDF page {page}. Click to locate source, or press Enter to locate the middle of this page`,
                      description: `Accessible label for a PDF page that supports navigating to its LaTeX source.`,
                    },
                    { page: i },
                  )),
            (t[45] = v),
            (t[46] = g),
            (t[47] = i),
            (t[48] = pe))
          : (pe = t[48]);
        let R;
        t[49] !== O || t[50] !== g || t[51] !== i
          ? ((R =
              g == null
                ? void 0
                : (e) => {
                    e.key === `Enter` &&
                      e.target === e.currentTarget &&
                      O != null &&
                      (e.preventDefault(), g(i, O.width / 2, O.height / 2));
                  }),
            (t[49] = O),
            (t[50] = g),
            (t[51] = i),
            (t[52] = R))
          : (R = t[52]);
        let me;
        t[53] !== O || t[54] !== g || t[55] !== i
          ? ((me =
              g == null
                ? void 0
                : (e) => {
                    if (
                      O == null ||
                      (e.target instanceof Element &&
                        e.target.closest(`a,button,input`)) ||
                      window.getSelection()?.toString()
                    )
                      return;
                    let t = e.currentTarget.getBoundingClientRect();
                    t.width > 0 &&
                      t.height > 0 &&
                      g(
                        i,
                        ((e.clientX - t.left) / t.width) * O.width,
                        ((e.clientY - t.top) / t.height) * O.height,
                      );
                  }),
            (t[53] = O),
            (t[54] = g),
            (t[55] = i),
            (t[56] = me))
          : (me = t[56]);
        let he = O == null ? void 0 : ``,
          z = D?.userUnit ?? 1,
          B;
        t[57] !== j.height || t[58] !== j.width || t[59] !== ne || t[60] !== z
          ? ((B = {
              "--scale-factor": ne,
              "--user-unit": z,
              height: j.height,
              width: j.width,
            }),
            (t[57] = j.height),
            (t[58] = j.width),
            (t[59] = ne),
            (t[60] = z),
            (t[61] = B))
          : (B = t[61]);
        let V = B,
          ge;
        t[62] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ge = (0, mn.jsx)(`canvas`, {
              ref: y,
              className: `absolute inset-0 size-full`,
            })),
            (t[62] = ge))
          : (ge = t[62]);
        let H;
        t[63] !== P ||
        t[64] !== f ||
        t[65] !== D ||
        t[66] !== a ||
        t[67] !== c ||
        t[68] !== d ||
        t[69] !== M ||
        t[70] !== N
          ? ((H =
              D == null || f || !M
                ? null
                : (0, mn.jsxs)(mn.Fragment, {
                    children: [
                      (0, mn.jsx)(Ht, { page: D, deferMs: N }),
                      (0, mn.jsx)(xt, {
                        deferMs: P,
                        page: D,
                        pageSelector: a,
                        pdfDocument: c,
                        scrollRootRef: d,
                      }),
                    ],
                  })),
            (t[63] = P),
            (t[64] = f),
            (t[65] = D),
            (t[66] = a),
            (t[67] = c),
            (t[68] = d),
            (t[69] = M),
            (t[70] = N),
            (t[71] = H))
          : (H = t[71]);
        let U;
        t[72] !== n || t[73] !== O || t[74] !== D || t[75] !== i
          ? ((U =
              D == null || O == null || n == null
                ? null
                : (0, mn.jsx)(
                    Et,
                    {
                      ref: (e) => n.onAnnotationHandleChange?.(i, e),
                      annotationBatchingEnabled: n.annotationBatchingEnabled,
                      requestEditsEnabled: n.requestEditsEnabled,
                      annotationSourcePath: n.annotationSourcePath,
                      comments: n.comments,
                      conversationId: n.conversationId,
                      editingDisabled: n.editingDisabled,
                      getOriginatingTurn: n.getOriginatingTurn,
                      isCommentMode: n.isCommentMode,
                      nextCommentNumber: n.nextCommentNumber,
                      onCommentsChange: n.onCommentsChange,
                      onStarted: n.onStarted,
                      onSendBatch: n.onSendBatch,
                      onDraftActiveChange: n.onDraftActiveChange,
                      onFocusAnnotation: n.onFocusAnnotation,
                      onInteractionChange: (e) => n.onInteractionChange?.(i, e),
                      originatingTurn: n.originatingTurn,
                      page: D,
                      pageCount: n.pageCount,
                      pageNumber: i,
                      pageSize: O,
                      path: n.path,
                      threadId: n.threadId,
                      title: n.title,
                    },
                    n.requestEditsEnabled || n.isCommentMode
                      ? `comment`
                      : `browse`,
                  )),
            (t[72] = n),
            (t[73] = O),
            (t[74] = D),
            (t[75] = i),
            (t[76] = U))
          : (U = t[76]);
        let _e;
        return (
          t[77] !== i ||
          t[78] !== fe ||
          t[79] !== pe ||
          t[80] !== R ||
          t[81] !== me ||
          t[82] !== he ||
          t[83] !== V ||
          t[84] !== H ||
          t[85] !== U
            ? ((_e = (0, mn.jsxs)(`div`, {
                ref: te,
                className: `pdfPreviewPage relative shrink-0 overflow-hidden border border-default bg-white shadow-sm`,
                "data-artifact-pdf-page": !0,
                "data-page-number": i,
                role: `group`,
                tabIndex: fe,
                "aria-label": pe,
                onKeyDown: R,
                onClick: me,
                "data-page-viewport-ready": he,
                style: V,
                children: [ge, H, U],
              })),
              (t[77] = i),
              (t[78] = fe),
              (t[79] = pe),
              (t[80] = R),
              (t[81] = me),
              (t[82] = he),
              (t[83] = V),
              (t[84] = H),
              (t[85] = U),
              (t[86] = _e))
            : (_e = t[86]),
          _e
        );
      })));
  }))();
}
function _n(e) {
  let t = (0, bn.c)(8),
    { pageNumber: n, pdfDocument: r } = e,
    i = (0, xn.useRef)(null),
    a = (0, xn.useRef)(null),
    [o, s] = (0, xn.useState)(vn),
    c,
    l;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = () => {
        let e = a.current;
        if (e == null || typeof IntersectionObserver > `u`) return;
        let t = new IntersectionObserver(
          (e) => {
            let t = e[0];
            s(t != null && (t.isIntersecting || t.intersectionRatio > 0));
          },
          { rootMargin: `160px 0px` },
        );
        return (t.observe(e), () => t.disconnect());
      }),
      (l = []),
      (t[0] = c),
      (t[1] = l))
    : ((c = t[0]), (l = t[1])),
    (0, xn.useEffect)(c, l));
  let u, d;
  (t[2] !== o || t[3] !== n || t[4] !== r
    ? ((u = () => {
        let e = i.current,
          t = a.current;
        if (e == null || t == null) return;
        if (!o) {
          ((e.width = 0), (e.height = 0));
          return;
        }
        let s = !1,
          c = null;
        return (
          (async () => {
            try {
              let i = await r.getPage(n);
              if (s || t.clientWidth <= 0) return;
              let a = i.getViewport({ scale: 1 });
              t.style.aspectRatio = `${a.width} / ${a.height}`;
              let o = window.devicePixelRatio || 1,
                l = Math.ceil(t.clientWidth * o),
                u = i.getViewport({ scale: l / a.width });
              ((e.width = l),
                (e.height = Math.ceil(u.height)),
                (c = i.render({ canvas: e, viewport: u })),
                await c.promise);
            } catch (t) {
              !s && !yn(t) && ((e.width = 0), (e.height = 0));
            }
          })(),
          () => {
            ((s = !0), c?.cancel());
          }
        );
      }),
      (d = [o, n, r]),
      (t[2] = o),
      (t[3] = n),
      (t[4] = r),
      (t[5] = u),
      (t[6] = d))
    : ((u = t[5]), (d = t[6])),
    (0, xn.useEffect)(u, d));
  let f;
  return (
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, Sn.jsx)(`div`, {
          ref: a,
          className: `relative aspect-3/4 w-full bg-surface-secondary`,
          children: (0, Sn.jsx)(`canvas`, {
            ref: i,
            "aria-hidden": !0,
            className: `absolute inset-0 size-full`,
          }),
        })),
        (t[7] = f))
      : (f = t[7]),
    f
  );
}
function vn() {
  return typeof IntersectionObserver > `u`;
}
function yn(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `name` in e &&
    e.name === `RenderingCancelledException`
  );
}
var bn, xn, Sn;
function Cn() {
  return (Cn = e(() => {
    ((bn = P()), (xn = E()), (Sn = D()));
  }))();
}
function wn({ anchor: e, container: t, pageSelector: n }) {
  let r = t.getBoundingClientRect(),
    i = e.kind === `point` ? e.clientX : r.left + r.width / 2,
    a = e.kind === `point` ? e.clientY : r.top + r.height / 2,
    o = En({
      anchorClientX: i,
      anchorClientY: a,
      container: t,
      pageSelector: n,
    });
  if (o == null) return null;
  let s = Number(o.dataset.pageNumber);
  if (!Number.isFinite(s)) return null;
  let c = o.getBoundingClientRect();
  return c.width <= 0 || c.height <= 0
    ? null
    : {
        anchorContainerOffsetX: i - r.left,
        anchorContainerOffsetY: a - r.top,
        pageNumber: s,
        ratioX: An((i - c.left) / c.width),
        ratioY: An((a - c.top) / c.height),
      };
}
function Tn({ anchorState: e, container: t, pageSelector: n }) {
  let r = Dn({ container: t, pageNumber: e.pageNumber, pageSelector: n });
  if (r == null) return !1;
  let i = t.getBoundingClientRect(),
    a = r.getBoundingClientRect(),
    o = a.left + a.width * e.ratioX,
    s = a.top + a.height * e.ratioY,
    c = i.left + e.anchorContainerOffsetX,
    l = i.top + e.anchorContainerOffsetY,
    u = t.currentCSSZoom || 1;
  return ((t.scrollLeft += (o - c) / u), (t.scrollTop += (s - l) / u), !0);
}
function En({
  anchorClientX: e,
  anchorClientY: t,
  container: n,
  pageSelector: r,
}) {
  let i = document.elementFromPoint(e, t),
    a = i instanceof HTMLElement ? i.closest(r) : null;
  if (a != null && n.contains(a)) return a;
  let o = null,
    s = 1 / 0;
  for (let i of On(n, r)) {
    let n = i.getBoundingClientRect(),
      r =
        kn({ max: n.bottom, min: n.top, value: t }) +
        kn({ max: n.right, min: n.left, value: e });
    r < s && ((s = r), (o = i));
  }
  return o;
}
function Dn({ container: e, pageNumber: t, pageSelector: n }) {
  return On(e, n).find((e) => Number(e.dataset.pageNumber) === t) ?? null;
}
function On(e, t) {
  return Array.from(e.querySelectorAll(t));
}
function kn({ max: e, min: t, value: n }) {
  return n < t ? t - n : n > e ? n - e : 0;
}
function An(e) {
  return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 0;
}
function jn(e) {
  let t = (0, Hn.c)(60),
    {
      annotationBatchingEnabled: n,
      requestEditsEnabled: r,
      annotationHandleRef: i,
      annotationSourcePath: a,
      annotationsEnabled: o,
      chromeMode: s,
      downloadPending: c,
      fallbackHeader: l,
      fileInfoOwnerId: u,
      fileInfoSource: d,
      fileDataUrl: f,
      getAnnotationOriginatingTurn: p,
      headerFavoriteAction: m,
      headerMenuContent: h,
      headerPlacement: g,
      headerRightContent: ee,
      headerTitleContent: _,
      environmentId: v,
      hostId: y,
      importKind: te,
      initialPage: b,
      libraryFile: x,
      onBeforeOpen: S,
      onBatchAction: C,
      onClose: w,
      onRefresh: T,
      onDownload: E,
      onShare: D,
      onDocumentReady: O,
      onError: k,
      onPageChange: A,
      onSourceClick: j,
      onReady: ne,
      originatingTurn: re,
      path: ie,
      previewRequestKey: M,
      refreshQueryCacheKey: N,
      renderLayout: P,
      tabId: ae,
      title: oe,
      versionHistoryEnabled: se,
    } = e,
    F = r !== void 0 && r,
    I = o === void 0 || o,
    L = s === void 0 ? `default` : s,
    ce = c !== void 0 && c,
    le = g === void 0 ? `overlay` : g,
    ue = te === void 0 ? `pdf` : te,
    de = se !== void 0 && se,
    [fe, pe] = (0, Q.useState)(0),
    R = `${M ?? `initial`}:${fe}`,
    he = `${y}\0${ie}\0${f}\0${R}`,
    z;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = () => pe(Mn)), (t[0] = z))
    : (z = t[0]);
  let B;
  t[1] !== T || t[2] !== he
    ? ((B = (0, $.jsx)(Nn, { onRefresh: T, onRetry: z }, he)),
      (t[1] = T),
      (t[2] = he),
      (t[3] = B))
    : (B = t[3]);
  let V = B,
    ge = `${y}\0${ie}\0${f}\0${R}`,
    H;
  t[4] !== l || t[5] !== V
    ? ((H =
        l == null
          ? rt(`error`, `pdf`, V)
          : (0, $.jsx)(`div`, {
              className: `min-h-0 flex-1`,
              children: rt(`error`, `pdf`, V),
            })),
      (t[4] = l),
      (t[5] = V),
      (t[6] = H))
    : (H = t[6]);
  let U;
  t[7] !== l || t[8] !== P || t[9] !== H
    ? ((U = (0, $.jsx)(`section`, {
        className: `flex h-full min-h-0 flex-col bg-background-artifact-preview`,
        children: (0, $.jsx)(Ge, { renderLayout: P, header: l, content: H }),
      })),
      (t[7] = l),
      (t[8] = P),
      (t[9] = H),
      (t[10] = U))
    : (U = t[10]);
  let _e = F || n,
    ve;
  t[11] !== i ||
  t[12] !== a ||
  t[13] !== I ||
  t[14] !== L ||
  t[15] !== ce ||
  t[16] !== v ||
  t[17] !== l ||
  t[18] !== f ||
  t[19] !== u ||
  t[20] !== d ||
  t[21] !== p ||
  t[22] !== m ||
  t[23] !== h ||
  t[24] !== le ||
  t[25] !== ee ||
  t[26] !== _ ||
  t[27] !== y ||
  t[28] !== ue ||
  t[29] !== b ||
  t[30] !== x ||
  t[31] !== C ||
  t[32] !== S ||
  t[33] !== w ||
  t[34] !== O ||
  t[35] !== E ||
  t[36] !== k ||
  t[37] !== A ||
  t[38] !== ne ||
  t[39] !== T ||
  t[40] !== D ||
  t[41] !== j ||
  t[42] !== re ||
  t[43] !== ie ||
  t[44] !== M ||
  t[45] !== N ||
  t[46] !== P ||
  t[47] !== F ||
  t[48] !== R ||
  t[49] !== V ||
  t[50] !== _e ||
  t[51] !== ae ||
  t[52] !== oe ||
  t[53] !== de
    ? ((ve = (0, $.jsx)(Pn, {
        environmentId: v,
        annotationBatchingEnabled: _e,
        requestEditsEnabled: F,
        annotationHandleRef: i,
        annotationSourcePath: a,
        annotationsEnabled: I,
        chromeMode: L,
        downloadPending: ce,
        fallbackHeader: l,
        fileInfoOwnerId: u,
        fileInfoSource: d,
        fileDataUrl: f,
        getAnnotationOriginatingTurn: p,
        headerFavoriteAction: m,
        headerMenuContent: h,
        headerPlacement: le,
        headerRightContent: ee,
        headerTitleContent: _,
        hostId: y,
        importKind: ue,
        initialPage: b,
        libraryFile: x,
        onBeforeOpen: S,
        onBatchAction: C,
        onClose: w,
        onRefresh: T,
        onDownload: E,
        onShare: D,
        onDocumentReady: O,
        onError: k,
        onPageChange: A,
        onSourceClick: j,
        onReady: ne,
        originatingTurn: re,
        path: ie,
        previewRequestKey: M,
        refreshQueryCacheKey: N,
        renderLayout: P,
        requestKey: R,
        retryButton: V,
        tabId: ae,
        title: oe,
        versionHistoryEnabled: de,
      })),
      (t[11] = i),
      (t[12] = a),
      (t[13] = I),
      (t[14] = L),
      (t[15] = ce),
      (t[16] = v),
      (t[17] = l),
      (t[18] = f),
      (t[19] = u),
      (t[20] = d),
      (t[21] = p),
      (t[22] = m),
      (t[23] = h),
      (t[24] = le),
      (t[25] = ee),
      (t[26] = _),
      (t[27] = y),
      (t[28] = ue),
      (t[29] = b),
      (t[30] = x),
      (t[31] = C),
      (t[32] = S),
      (t[33] = w),
      (t[34] = O),
      (t[35] = E),
      (t[36] = k),
      (t[37] = A),
      (t[38] = ne),
      (t[39] = T),
      (t[40] = D),
      (t[41] = j),
      (t[42] = re),
      (t[43] = ie),
      (t[44] = M),
      (t[45] = N),
      (t[46] = P),
      (t[47] = F),
      (t[48] = R),
      (t[49] = V),
      (t[50] = _e),
      (t[51] = ae),
      (t[52] = oe),
      (t[53] = de),
      (t[54] = ve))
    : (ve = t[54]);
  let ye;
  return (
    t[55] !== k || t[56] !== ge || t[57] !== U || t[58] !== ve
      ? ((ye = (0, $.jsx)(me, {
          name: `PdfPreviewPanel`,
          onError: k,
          resetKey: ge,
          fallback: U,
          children: ve,
        })),
        (t[55] = k),
        (t[56] = ge),
        (t[57] = U),
        (t[58] = ve),
        (t[59] = ye))
      : (ye = t[59]),
    ye
  );
}
function Mn(e) {
  return e + 1;
}
function Nn(e) {
  let t = (0, Hn.c)(9),
    { onRefresh: n, onRetry: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = { mutationFn: async () => n?.(), networkMode: `always` }),
      (t[0] = n),
      (t[1] = i));
  let { isPending: a, mutate: o } = h(i),
    s;
  t[2] !== o || t[3] !== r
    ? ((s = () => {
        o(void 0, {
          onSuccess: (e) => {
            e !== !1 && r();
          },
        });
      }),
      (t[2] = o),
      (t[3] = r),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(d, {
        id: `artifactPdfPreview.retry`,
        defaultMessage: `Retry`,
        description: `Button that reloads a PDF after its preview failed to load or render`,
      })),
      (t[5] = c))
    : (c = t[5]);
  let u;
  return (
    t[6] !== a || t[7] !== s
      ? ((u = (0, $.jsx)(l, {
          color: `secondary`,
          loading: a,
          onClick: s,
          children: c,
        })),
        (t[6] = a),
        (t[7] = s),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
function Pn(e) {
  let i = (0, Hn.c)(364),
    {
      annotationBatchingEnabled: a,
      requestEditsEnabled: s,
      annotationHandleRef: l,
      annotationSourcePath: u,
      annotationsEnabled: d,
      chromeMode: f,
      downloadPending: p,
      fallbackHeader: m,
      fileInfoOwnerId: h,
      fileInfoSource: g,
      fileDataUrl: _,
      getAnnotationOriginatingTurn: v,
      headerFavoriteAction: te,
      headerMenuContent: x,
      headerPlacement: S,
      headerRightContent: T,
      headerTitleContent: E,
      environmentId: D,
      hostId: k,
      importKind: re,
      initialPage: ie,
      libraryFile: P,
      onBeforeOpen: ae,
      onBatchAction: oe,
      onClose: se,
      onRefresh: F,
      onDownload: I,
      onShare: le,
      onDocumentReady: ue,
      onError: fe,
      onPageChange: me,
      onSourceClick: he,
      onReady: z,
      originatingTurn: B,
      path: V,
      previewRequestKey: U,
      refreshQueryCacheKey: be,
      renderLayout: xe,
      requestKey: Se,
      retryButton: Ce,
      tabId: we,
      title: Te,
      versionHistoryEnabled: Ee,
    } = e,
    W = ne(r),
    Oe = w(h == null ? null : He, h ?? ``),
    ke = L(de),
    Fe = L(H),
    Ie = L(ye),
    Le = ee(),
    Re = (0, Q.useRef)(null),
    Be = (0, Q.useRef)(!1),
    Ue = (0, Q.useRef)(!1),
    We = (0, Q.useRef)(!1),
    Ke = (0, Q.useRef)(null),
    qe = (0, Q.useRef)(_),
    Ye = (0, Q.useRef)(null),
    Ze;
  i[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ze = new Set()), (i[0] = Ze))
    : (Ze = i[0]);
  let $e = (0, Q.useRef)(Ze),
    [G, it] = (0, Q.useState)(!1),
    [at, st] = (0, Q.useState)(Bn),
    [ct, dt] = (0, Q.useState)(!1),
    [ft, mt] = (0, Q.useState)(null),
    ht = Oe?.phase === `open` ? 312 : 0,
    gt = ft == null ? null : Math.max(0, ft - ht),
    vt;
  i[1] === W.value
    ? (vt = i[2])
    : ((vt = c(W.value)), (i[1] = W.value), (i[2] = vt));
  let K = vt,
    yt;
  i[3] === K
    ? (yt = i[4])
    : ((yt = K ?? A({ entrypoint: `home` })), (i[3] = K), (i[4] = yt));
  let q = yt,
    bt = (0, Q.useRef)(a),
    xt,
    St;
  (i[5] === a
    ? ((xt = i[6]), (St = i[7]))
    : ((xt = () => {
        bt.current = a;
      }),
      (St = [a]),
      (i[5] = a),
      (i[6] = xt),
      (i[7] = St)),
    (0, Q.useEffect)(xt, St));
  let Ct = w(ve, q),
    wt;
  i[8] !== q || i[9] !== W
    ? ((wt = (e) => {
        _e(W, q, e);
      }),
      (i[8] = q),
      (i[9] = W),
      (i[10] = wt))
    : (wt = i[10]);
  let Tt = wt,
    Et;
  i[11] !== q || i[12] !== k || i[13] !== V
    ? ((Et = { conversationId: q, hostId: k, path: V }),
      (i[11] = q),
      (i[12] = k),
      (i[13] = V),
      (i[14] = Et))
    : (Et = i[14]);
  let Dt = w(N, Et),
    Ot;
  i[15] !== q || i[16] !== k || i[17] !== V
    ? ((Ot = { conversationId: q, hostId: k, path: V }),
      (i[15] = q),
      (i[16] = k),
      (i[17] = V),
      (i[18] = Ot))
    : (Ot = i[18]);
  let kt = w(Ne, Ot),
    At = s && kt,
    jt;
  i[19] === at.size
    ? (jt = i[20])
    : ((jt = () => {
        at.size === 0 && it(!1);
      }),
      (i[19] = at.size),
      (i[20] = jt));
  let Mt = j(jt),
    Nt;
  i[21] !== q || i[22] !== k || i[23] !== V || i[24] !== s || i[25] !== W
    ? ((Nt = () => s && W.get(Ne, { conversationId: q, hostId: k, path: V })),
      (i[21] = q),
      (i[22] = k),
      (i[23] = V),
      (i[24] = s),
      (i[25] = W),
      (i[26] = Nt))
    : (Nt = i[26]);
  let J = j(Nt),
    Pt;
  i[27] !== q || i[28] !== k || i[29] !== V || i[30] !== W
    ? ((Pt = (e) => {
        M(W, { conversationId: q, hostId: k, path: V }, e);
      }),
      (i[27] = q),
      (i[28] = k),
      (i[29] = V),
      (i[30] = W),
      (i[31] = Pt))
    : (Pt = i[31]);
  let Ft = Pt,
    It;
  i[32] !== a || i[33] !== Dt || i[34] !== Ct
    ? ((It = a ? [...Ct, ...Dt] : Ct),
      (i[32] = a),
      (i[33] = Dt),
      (i[34] = Ct),
      (i[35] = It))
    : (It = i[35]);
  let Lt = It,
    Rt;
  i[36] !== a || i[37] !== J || i[38] !== Ft || i[39] !== Tt
    ? ((Rt = (e) => {
        if (!J()) {
          if (a) {
            Ft(e);
            return;
          }
          Tt(e);
        }
      }),
      (i[36] = a),
      (i[37] = J),
      (i[38] = Ft),
      (i[39] = Tt),
      (i[40] = Rt))
    : (Rt = i[40]);
  let zt = Rt,
    Bt;
  if (i[41] !== Lt || i[42] !== V) {
    let e;
    (i[44] === V
      ? (e = i[45])
      : ((e = (e) => O(e) && e.localPdfContext?.path === V),
        (i[44] = V),
        (i[45] = e)),
      (Bt = Array.from(new Map(Lt.filter(e).map(zn)).values())),
      (i[41] = Lt),
      (i[42] = V),
      (i[43] = Bt));
  } else Bt = i[43];
  let Vt = Bt,
    Ht;
  if (i[46] !== Dt || i[47] !== V) {
    let e;
    (i[49] === V
      ? (e = i[50])
      : ((e = (e) => O(e) && e.localPdfContext?.path === V),
        (i[49] = V),
        (i[50] = e)),
      (Ht = Dt.filter(e)),
      (i[46] = Dt),
      (i[47] = V),
      (i[48] = Ht));
  } else Ht = i[48];
  let Ut = Ht,
    Wt;
  i[51] === Vt ? (Wt = i[52]) : ((Wt = Vt.map(Rn)), (i[51] = Vt), (i[52] = Wt));
  let Gt = Math.max(0, ...Wt) + 1,
    Kt,
    Jt;
  (i[53] !== V || i[54] !== Tt
    ? ((Kt = () => () => {
        bt.current ||
          Tt((e) => {
            let t = e.filter((e) => !(O(e) && e.localPdfContext?.path === V));
            return t.length === e.length ? e : t;
          });
      }),
      (Jt = [V, Tt]),
      (i[53] = V),
      (i[54] = Tt),
      (i[55] = Kt),
      (i[56] = Jt))
    : ((Kt = i[55]), (Jt = i[56])),
    (0, Q.useEffect)(Kt, Jt));
  let Yt;
  i[57] !== _ || i[58] !== Se
    ? ((Yt = { fileDataUrl: _, requestKey: Se }),
      (i[57] = _),
      (i[58] = Se),
      (i[59] = Yt))
    : (Yt = i[59]);
  let {
      loadedFileDataUrl: Xt,
      loadState: Zt,
      loadStateFileDataUrl: Qt,
      numPages: Y,
      pageViewportSize: $t,
      pdfDocument: X,
    } = _t(Yt),
    [en, tn] = (0, Q.useState)(0),
    nn = `${Se}:${en}`,
    [rn, an] = (0, Q.useState)(null),
    on = X != null && rn?.pdfDocument === X && rn.requestKey === nn,
    sn;
  i[60] !== ct || i[61] !== Y
    ? ((sn = pt({ isDocked: ct, totalPages: Y })),
      (i[60] = ct),
      (i[61] = Y),
      (i[62] = sn))
    : (sn = i[62]);
  let cn = sn,
    ln = $t != null && gt != null,
    un;
  i[63] !== ie || i[64] !== Y || i[65] !== me || i[66] !== ln
    ? ((un = {
        containerRef: Re,
        initialPage: ie,
        isPageLayoutReady: ln,
        onPageChange: me,
        pageSelector: `[data-artifact-pdf-page]`,
        totalPages: Y,
      }),
      (i[63] = ie),
      (i[64] = Y),
      (i[65] = me),
      (i[66] = ln),
      (i[67] = un))
    : (un = i[67]);
  let { currentPage: dn, goToPage: fn } = ut(un),
    pn;
  i[68] === Ut
    ? (pn = i[69])
    : ((pn = Ut.flatMap(Ln)), (i[68] = Ut), (i[69] = pn));
  let Z;
  i[70] === fn
    ? (Z = i[71])
    : ((Z = (e) => fn(e, `instant`)), (i[70] = fn), (i[71] = Z));
  let mn;
  i[72] !== l || i[73] !== At || i[74] !== pn || i[75] !== Z
    ? ((mn = {
        ref: l,
        editingDisabled: At,
        annotations: pn,
        onNavigateToPage: Z,
      }),
      (i[72] = l),
      (i[73] = At),
      (i[74] = pn),
      (i[75] = Z),
      (i[76] = mn))
    : (mn = i[76]);
  let gn = De(mn),
    vn;
  i[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((vn = (e) => {
        let t = Re.current;
        if (t == null) {
          Ke.current = null;
          return;
        }
        Ke.current = wn({
          anchor: e,
          container: t,
          pageSelector: `[data-artifact-pdf-page]`,
        });
      }),
      (i[77] = vn))
    : (vn = i[77]);
  let yn = vn,
    bn;
  i[78] !== gt || i[79] !== $t
    ? ((bn = { onBeforeZoom: yn, pageViewportSize: $t, pageWidth: gt }),
      (i[78] = gt),
      (i[79] = $t),
      (i[80] = bn))
    : (bn = i[80]);
  let {
      beginScaleChange: xn,
      fitToWidth: Sn,
      handleWheel: Cn,
      isZooming: En,
      resize: Dn,
      setZoomPercent: On,
      zoomPercent: kn,
      zoomEndTick: An,
    } = qt(bn),
    jn;
  i[81] !== dn || i[82] !== Sn || i[83] !== Dn.kind
    ? ((jn = () => {
        let e =
          Dn.kind === `page-width`
            ? null
            : Re.current?.querySelector(
                `[data-artifact-pdf-page][data-page-number="${dn}"]`,
              );
        (Sn(),
          e != null &&
            window.requestAnimationFrame(() => {
              e.scrollIntoView({ block: `center`, inline: `center` });
            }));
      }),
      (i[81] = dn),
      (i[82] = Sn),
      (i[83] = Dn.kind),
      (i[84] = jn))
    : (jn = i[84]);
  let Mn = jn,
    Pn;
  i[85] === xn
    ? (Pn = i[86])
    : ((Pn = (e) => {
        if (e.contentRect.width <= 0) return;
        let t = Math.max(0, Math.floor(e.contentRect.width) - 48),
          n = Ye.current;
        n !== t &&
          (n != null && (yn({ kind: `center` }), xn()),
          (Ye.current = t),
          mt(t));
      }),
      (i[85] = xn),
      (i[86] = Pn));
  let Wn = o(Pn),
    Gn;
  i[87] !== Y || i[88] !== X
    ? ((Gn = () => {
        let e = Ke.current,
          t = Re.current;
        e == null ||
          t == null ||
          X == null ||
          Y < 1 ||
          (Tn({
            anchorState: { ...e, pageNumber: Math.min(e.pageNumber, Y) },
            container: t,
            pageSelector: `[data-artifact-pdf-page][data-page-viewport-ready]`,
          }) &&
            (Ke.current = null));
      }),
      (i[87] = Y),
      (i[88] = X),
      (i[89] = Gn))
    : (Gn = i[89]);
  let Kn = Gn,
    qn;
  i[90] === Kn
    ? (qn = i[91])
    : ((qn = () => {
        Kn();
      }),
      (i[90] = Kn),
      (i[91] = qn));
  let Jn;
  (i[92] !== gt || i[93] !== $t || i[94] !== Dn || i[95] !== Kn
    ? ((Jn = [gt, $t, Dn, Kn]),
      (i[92] = gt),
      (i[93] = $t),
      (i[94] = Dn),
      (i[95] = Kn),
      (i[96] = Jn))
    : (Jn = i[96]),
    (0, Q.useLayoutEffect)(qn, Jn));
  let Yn, Xn;
  (i[97] === _
    ? ((Yn = i[98]), (Xn = i[99]))
    : ((Yn = () => {
        qe.current !== _ && ((qe.current = _), yn({ kind: `center` }));
      }),
      (Xn = [yn, _]),
      (i[97] = _),
      (i[98] = Yn),
      (i[99] = Xn)),
    (0, Q.useLayoutEffect)(Yn, Xn));
  let Zn;
  i[100] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Zn = () => {
        ((Be.current = !1), it(!1));
      }),
      (i[100] = Zn))
    : (Zn = i[100]);
  let Qn;
  (i[101] === _ ? (Qn = i[102]) : ((Qn = [_]), (i[101] = _), (i[102] = Qn)),
    (0, Q.useEffect)(Zn, Qn));
  let $n;
  i[103] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($n = () => {
        ((Ue.current = !1), (We.current = !1));
      }),
      (i[103] = $n))
    : ($n = i[103]);
  let er;
  (i[104] !== _ || i[105] !== Se
    ? ((er = [_, Se]), (i[104] = _), (i[105] = Se), (i[106] = er))
    : (er = i[106]),
    (0, Q.useEffect)($n, er));
  let tr;
  i[107] === Cn
    ? (tr = i[108])
    : ((tr = (e) => {
        let t = Re.current;
        t !== e &&
          (t?.removeEventListener(`wheel`, Cn),
          (Re.current = e),
          e?.addEventListener(`wheel`, Cn, { passive: !1 }));
      }),
      (i[107] = Cn),
      (i[108] = tr));
  let nr = tr,
    rr = Zt === `ready` && X != null && Xt === _,
    ir = rr || Ee || P != null,
    ar = rr,
    or = rr ? X : null,
    sr;
  i[109] !== v || i[110] !== Y || i[111] !== B || i[112] !== W || i[113] !== K
    ? ((sr = () => {
        Be.current = !0;
        let e = v == null ? B : v();
        t(W, b, {
          pageCount: Y,
          threadId: K ?? void 0,
          turnId: e?.turnId,
          inputMessageId: e?.inputMessageId ?? void 0,
          messageId: e?.messageId ?? void 0,
        });
      }),
      (i[109] = v),
      (i[110] = Y),
      (i[111] = B),
      (i[112] = W),
      (i[113] = K),
      (i[114] = sr))
    : (sr = i[114]);
  let cr = (0, Q.useEffectEvent)(sr),
    lr;
  i[115] !== Y || i[116] !== z
    ? ((lr = () => {
        We.current ||
          !Number.isSafeInteger(Y) ||
          Y <= 0 ||
          ((We.current = !0), z?.(Y));
      }),
      (i[115] = Y),
      (i[116] = z),
      (i[117] = lr))
    : (lr = i[117]);
  let ur = j(lr),
    dr;
  i[118] === ue
    ? (dr = i[119])
    : ((dr = () => {
        Ue.current || ((Ue.current = !0), ue?.());
      }),
      (i[118] = ue),
      (i[119] = dr));
  let fr = j(dr),
    pr;
  i[120] === fe
    ? (pr = i[121])
    : ((pr = () => {
        We.current || ((We.current = !0), fe?.());
      }),
      (i[120] = fe),
      (i[121] = pr));
  let mr = j(pr),
    hr;
  i[122] !== X || i[123] !== nn || i[124] !== mr
    ? ((hr = () => {
        (an({ pdfDocument: X, requestKey: nn }), mr());
      }),
      (i[122] = X),
      (i[123] = nn),
      (i[124] = mr),
      (i[125] = hr))
    : (hr = i[125]);
  let gr = hr,
    _r;
  i[126] !== cr || i[127] !== ar
    ? ((_r = () => {
        ar && !Be.current && cr();
      }),
      (i[126] = cr),
      (i[127] = ar),
      (i[128] = _r))
    : (_r = i[128]);
  let vr;
  (i[129] === ar ? (vr = i[130]) : ((vr = [ar]), (i[129] = ar), (i[130] = vr)),
    (0, Q.useEffect)(_r, vr));
  let yr;
  i[131] !== rr || i[132] !== fr
    ? ((yr = () => {
        rr && !Ue.current && fr();
      }),
      (i[131] = rr),
      (i[132] = fr),
      (i[133] = yr))
    : (yr = i[133]);
  let br;
  (i[134] !== rr || i[135] !== U || i[136] !== fr
    ? ((br = [rr, U, fr]),
      (i[134] = rr),
      (i[135] = U),
      (i[136] = fr),
      (i[137] = br))
    : (br = i[137]),
    (0, Q.useEffect)(yr, br));
  let xr;
  i[138] !== _ || i[139] !== Zt || i[140] !== Qt || i[141] !== mr
    ? ((xr = () => {
        Zt !== `error` || Qt !== _ || We.current || mr();
      }),
      (i[138] = _),
      (i[139] = Zt),
      (i[140] = Qt),
      (i[141] = mr),
      (i[142] = xr))
    : (xr = i[142]);
  let Sr;
  (i[143] !== _ ||
  i[144] !== Zt ||
  i[145] !== Qt ||
  i[146] !== U ||
  i[147] !== mr
    ? ((Sr = [_, Zt, Qt, U, mr]),
      (i[143] = _),
      (i[144] = Zt),
      (i[145] = Qt),
      (i[146] = U),
      (i[147] = mr),
      (i[148] = Sr))
    : (Sr = i[148]),
    (0, Q.useEffect)(xr, Sr));
  let Cr;
  i[149] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Cr = (e, t) => {
        if (t) {
          $e.current.add(e);
          return;
        }
        $e.current.delete(e);
      }),
      (i[149] = Cr))
    : (Cr = i[149]);
  let wr = Cr,
    Tr,
    Er;
  (i[150] !== J || i[151] !== G
    ? ((Tr = () => {
        if (!G) {
          $e.current.clear();
          return;
        }
        let e = (e) => {
          J() ||
            e.defaultPrevented ||
            e.key !== `Escape` ||
            $e.current.size > 0 ||
            (e.preventDefault(), e.stopPropagation(), it(!1));
        };
        return (
          window.addEventListener(`keydown`, e),
          () => {
            window.removeEventListener(`keydown`, e);
          }
        );
      }),
      (Er = [J, G]),
      (i[150] = J),
      (i[151] = G),
      (i[152] = Tr),
      (i[153] = Er))
    : ((Tr = i[152]), (Er = i[153])),
    (0, Q.useEffect)(Tr, Er));
  let Dr;
  i[154] === Le
    ? (Dr = i[155])
    : ((Dr = Le.formatMessage({
        id: `artifactViewer.requestEdits`,
        defaultMessage: `Request edits`,
        description: `Button label for requesting edits to an artifact`,
      })),
      (i[154] = Le),
      (i[155] = Dr));
  let Or = Dr,
    [kr, Ar] = (0, Q.useState)(!1),
    jr = Fe && ke && Ie,
    Mr;
  i[156] !== gn ||
  i[157] !== v ||
  i[158] !== J ||
  i[159] !== jr ||
  i[160] !== G ||
  i[161] !== B ||
  i[162] !== s ||
  i[163] !== W ||
  i[164] !== K
    ? ((Mr = () => {
        J() ||
          (Ar(!1),
          G ||
            (jr && R(W),
            pe(W, {
              artifactType: `pdf`,
              importKind: `pdf`,
              originatingTurn: v == null ? B : v(),
              threadId: K,
            })),
          !(s && G && !gn.dismissAnnotationEditor()) && it(In));
      }),
      (i[156] = gn),
      (i[157] = v),
      (i[158] = J),
      (i[159] = jr),
      (i[160] = G),
      (i[161] = B),
      (i[162] = s),
      (i[163] = W),
      (i[164] = K),
      (i[165] = Mr))
    : (Mr = i[165]);
  let Nr = Mr,
    Pr;
  i[166] === W
    ? (Pr = i[167])
    : ((Pr = () => {
        R(W);
      }),
      (i[166] = W),
      (i[167] = Pr));
  let Fr = !G && !jr && kr,
    Ir;
  i[168] !== jr || i[169] !== G
    ? ((Ir = (e) => {
        G || jr || Ar(e);
      }),
      (i[168] = jr),
      (i[169] = G),
      (i[170] = Ir))
    : (Ir = i[170]);
  let Lr;
  i[171] === G
    ? (Lr = i[172])
    : ((Lr = (0, $.jsx)(Ve, { active: G })), (i[171] = G), (i[172] = Lr));
  let Rr;
  i[173] !== Or ||
  i[174] !== At ||
  i[175] !== G ||
  i[176] !== Lr ||
  i[177] !== Nr
    ? ((Rr = (0, $.jsx)(Ae, {
        label: Or,
        pressed: G,
        disabled: At,
        size: `default`,
        variant: `annotation`,
        onClick: Nr,
        children: Lr,
      })),
      (i[173] = Or),
      (i[174] = At),
      (i[175] = G),
      (i[176] = Lr),
      (i[177] = Nr),
      (i[178] = Rr))
    : (Rr = i[178]);
  let zr;
  i[179] !== Or || i[180] !== Fr || i[181] !== Ir || i[182] !== Rr
    ? ((zr = (0, $.jsx)(`span`, {
        className: `inline-flex`,
        children: (0, $.jsx)(y, {
          openWhen: `visibility-target-hidden`,
          tooltipContent: Or,
          open: Fr,
          onOpenChange: Ir,
          children: Rr,
        }),
      })),
      (i[179] = Or),
      (i[180] = Fr),
      (i[181] = Ir),
      (i[182] = Rr),
      (i[183] = zr))
    : (zr = i[183]);
  let Br;
  i[184] !== jr || i[185] !== Pr || i[186] !== zr
    ? ((Br = (0, $.jsx)(Je, { onDismiss: Pr, open: jr, children: zr })),
      (i[184] = jr),
      (i[185] = Pr),
      (i[186] = zr),
      (i[187] = Br))
    : (Br = i[187]);
  let Vr = Br,
    Hr = d && G,
    Ur;
  i[188] !== J || i[189] !== s
    ? ((Ur = () => {
        s && !J() && it(!0);
      }),
      (i[188] = J),
      (i[189] = s),
      (i[190] = Ur))
    : (Ur = i[190]);
  let Wr;
  i[191] !== q ||
  i[192] !== k ||
  i[193] !== Le ||
  i[194] !== J ||
  i[195] !== Mt ||
  i[196] !== oe ||
  i[197] !== V ||
  i[198] !== W
    ? ((Wr = () => {
        J() || je(W, Le, { conversationId: q, hostId: k, path: V }, oe, Mt);
      }),
      (i[191] = q),
      (i[192] = k),
      (i[193] = Le),
      (i[194] = J),
      (i[195] = Mt),
      (i[196] = oe),
      (i[197] = V),
      (i[198] = W),
      (i[199] = Wr))
    : (Wr = i[199]);
  let Gr;
  i[200] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Gr = (e, t) => {
        st((n) => {
          if (n.has(e) === t) return n;
          let r = new Set(n);
          return (t ? r.add(e) : r.delete(e), r);
        });
      }),
      (i[200] = Gr))
    : (Gr = i[200]);
  let Kr;
  i[201] !== a ||
  i[202] !== gn.onFocusAnnotation ||
  i[203] !== gn.onPageHandleChange ||
  i[204] !== u ||
  i[205] !== At ||
  i[206] !== q ||
  i[207] !== v ||
  i[208] !== Gt ||
  i[209] !== Y ||
  i[210] !== B ||
  i[211] !== V ||
  i[212] !== Vt ||
  i[213] !== s ||
  i[214] !== zt ||
  i[215] !== Hr ||
  i[216] !== Ur ||
  i[217] !== Wr ||
  i[218] !== K ||
  i[219] !== Te
    ? ((Kr = {
        comments: Vt,
        requestEditsEnabled: s,
        annotationBatchingEnabled: a,
        annotationSourcePath: u,
        editingDisabled: At,
        conversationId: q,
        getOriginatingTurn: v,
        isCommentMode: Hr,
        nextCommentNumber: Gt,
        onCommentsChange: zt,
        onStarted: Ur,
        onSendBatch: Wr,
        onAnnotationHandleChange: gn.onPageHandleChange,
        onFocusAnnotation: gn.onFocusAnnotation,
        onInteractionChange: Gr,
        onDraftActiveChange: wr,
        originatingTurn: B,
        pageCount: Y,
        path: V,
        threadId: K,
        title: Te,
      }),
      (i[201] = a),
      (i[202] = gn.onFocusAnnotation),
      (i[203] = gn.onPageHandleChange),
      (i[204] = u),
      (i[205] = At),
      (i[206] = q),
      (i[207] = v),
      (i[208] = Gt),
      (i[209] = Y),
      (i[210] = B),
      (i[211] = V),
      (i[212] = Vt),
      (i[213] = s),
      (i[214] = zt),
      (i[215] = Hr),
      (i[216] = Ur),
      (i[217] = Wr),
      (i[218] = K),
      (i[219] = Te),
      (i[220] = Kr))
    : (Kr = i[220]);
  let qr = Kr,
    Jr;
  i[221] !== h || i[222] !== g || i[223] !== te || i[224] !== P
    ? ((Jr = (e) =>
        (0, $.jsx)(Xe, {
          favoriteAction: te,
          file: P,
          fileInfoOwnerId: h,
          fileInfoSource: g,
          children: e,
        })),
      (i[221] = h),
      (i[222] = g),
      (i[223] = te),
      (i[224] = P),
      (i[225] = Jr))
    : (Jr = i[225]);
  let Yr = Jr,
    Xr;
  i[226] === P
    ? (Xr = i[227])
    : ((Xr =
        P == null
          ? void 0
          : (0, $.jsx)(ge, { libraryFileId: P.libraryFileId })),
      (i[226] = P),
      (i[227] = Xr));
  let Zr = Xr,
    Qr;
  i[228] === P
    ? (Qr = i[229])
    : ((Qr =
        P == null
          ? void 0
          : (0, $.jsx)(ge, {
              libraryFileId: P.libraryFileId,
              variant: `text`,
            })),
      (i[228] = P),
      (i[229] = Qr));
  let $r = Qr,
    ei;
  i[230] === Te ? (ei = i[231]) : ((ei = Vn(Te)), (i[230] = Te), (i[231] = ei));
  let ti = ei,
    ni;
  i[232] !== f ||
  i[233] !== D ||
  i[234] !== x ||
  i[235] !== E ||
  i[236] !== k ||
  i[237] !== re ||
  i[238] !== Zr ||
  i[239] !== ae ||
  i[240] !== B ||
  i[241] !== V ||
  i[242] !== Yr ||
  i[243] !== W ||
  i[244] !== we ||
  i[245] !== K ||
  i[246] !== Te ||
  i[247] !== ti ||
  i[248] !== $r
    ? ((ni =
        E ??
        (f === "default"
          ? (0, $.jsx)(tt, {
              tabId: we,
              environmentId: D,
              analyticsContext: {
                threadId: K,
                turnId: B?.turnId ?? null,
                inputMessageId: B?.inputMessageId ?? null,
                messageId: B?.messageId ?? null,
              },
              downloadAnalyticsMetadata: {
                artifactType: `pdf`,
                importKind: re,
                originatingTurn: B,
                threadId: K,
              },
              getAnalyticsContext: () =>
                et(W, { hostId: k, originatingTurn: B, path: V, threadId: K }),
              hostId: k,
              libraryBreadcrumb: Zr,
              tooltipBreadcrumb: $r,
              onBeforeOpen: ae,
              path: V,
              renderMenuItems: Yr,
              showDownloadAction: !1,
              title: ti,
              variant: `title`,
              children: x,
            })
          : (0, $.jsx)(n, {
              fileName: Te,
              libraryBreadcrumb: Zr,
              tooltipBreadcrumb: $r,
              title: ti,
              children: Yr(null),
            }))),
      (i[232] = f),
      (i[233] = D),
      (i[234] = x),
      (i[235] = E),
      (i[236] = k),
      (i[237] = re),
      (i[238] = Zr),
      (i[239] = ae),
      (i[240] = B),
      (i[241] = V),
      (i[242] = Yr),
      (i[243] = W),
      (i[244] = we),
      (i[245] = K),
      (i[246] = Te),
      (i[247] = ti),
      (i[248] = $r),
      (i[249] = ni))
    : (ni = i[249]);
  let ri = ni,
    ii;
  i[250] !== f ||
  i[251] !== k ||
  i[252] !== re ||
  i[253] !== I ||
  i[254] !== B ||
  i[255] !== V ||
  i[256] !== K
    ? ((ii =
        f === "default"
          ? (0, $.jsx)(nt, {
              analyticsMetadata: {
                artifactType: `pdf`,
                importKind: re,
                originatingTurn: B,
                threadId: K,
              },
              hostId: k,
              onDownload: I,
              path: V,
            })
          : void 0),
      (i[250] = f),
      (i[251] = k),
      (i[252] = re),
      (i[253] = I),
      (i[254] = B),
      (i[255] = V),
      (i[256] = K),
      (i[257] = ii))
    : (ii = i[257]);
  let ai = ii,
    oi = m;
  if (ir) {
    let e = Ee || P != null,
      t;
    i[258] === S
      ? (t = i[259])
      : ((t = S === `overlay` ? ce(`pdf`) : void 0),
        (i[258] = S),
        (i[259] = t));
    let n = d ? Vr : null,
      r = Dn.kind === `page-width`,
      a;
    i[260] !== Mn || i[261] !== r
      ? ((a = { selected: r, onSelect: Mn }),
        (i[260] = Mn),
        (i[261] = r),
        (i[262] = a))
      : (a = i[262]);
    let o;
    i[263] !== On || i[264] !== a || i[265] !== kn
      ? ((o = (0, $.jsx)(C, {
          triggerTestId: `pdf-preview-zoom-trigger`,
          zoomPercent: kn,
          zoomOptions: ot,
          onZoomPercentChange: On,
          fitOption: a,
        })),
        (i[263] = On),
        (i[264] = a),
        (i[265] = kn),
        (i[266] = o))
      : (o = i[266]);
    let s;
    i[267] !== T || i[268] !== n || i[269] !== o
      ? ((s = {
          editingControls: null,
          annotationControl: n,
          annotationControlOwnsTooltip: !0,
          commentsControl: null,
          zoomControl: o,
          navigationControl: null,
          supplementalActions: T,
        }),
        (i[267] = T),
        (i[268] = n),
        (i[269] = o),
        (i[270] = s))
      : (s = i[270]);
    let c;
    i[271] !== f || i[272] !== I
      ? ((c =
          f === `standalone` && I != null
            ? () => {
                I();
              }
            : void 0),
        (i[271] = f),
        (i[272] = I),
        (i[273] = c))
      : (c = i[273]);
    let l;
    (i[274] !== ai ||
    i[275] !== p ||
    i[276] !== se ||
    i[277] !== le ||
    i[278] !== e ||
    i[279] !== t ||
    i[280] !== s ||
    i[281] !== c ||
    i[282] !== we ||
    i[283] !== ri ||
    i[284] !== ti
      ? ((l = (0, $.jsx)(Qe, {
          enabled: e,
          actions: ri,
          placement: t,
          downloadControl: ai,
          downloadPending: p,
          controls: s,
          onClose: se,
          onDownload: c,
          onShare: le,
          tabId: we,
          title: ti,
        })),
        (i[274] = ai),
        (i[275] = p),
        (i[276] = se),
        (i[277] = le),
        (i[278] = e),
        (i[279] = t),
        (i[280] = s),
        (i[281] = c),
        (i[282] = we),
        (i[283] = ri),
        (i[284] = ti),
        (i[285] = l))
      : (l = i[285]),
      (oi = l));
  }
  let si;
  i[286] !== at.size ||
  i[287] !== a ||
  i[288] !== gn ||
  i[289] !== d ||
  i[290] !== q ||
  i[291] !== on ||
  i[292] !== k ||
  i[293] !== J ||
  i[294] !== G ||
  i[295] !== rr ||
  i[296] !== Mt ||
  i[297] !== oe ||
  i[298] !== F ||
  i[299] !== V ||
  i[300] !== Ut.length ||
  i[301] !== be ||
  i[302] !== Ft
    ? ((si =
        rr && !on && d && a
          ? (0, $.jsx)(ze, {
              children: (0, $.jsx)(Pe, {
                annotationCount: Ut.length,
                isAnnotating: G,
                isAnnotationInteractionActive: at.size > 0,
                conversationId: q,
                hostId: k,
                onBatchAction: oe,
                onAnnotationsSubmitted: Mt,
                onDismissAnnotations: () =>
                  J() || !gn.dismissAnnotationEditor()
                    ? !1
                    : (Ft([]), it(!1), !0),
                onNavigate: gn.onNavigate,
                onRefresh: F,
                path: V,
                refreshQueryCacheKey: be,
              }),
            })
          : null),
      (i[286] = at.size),
      (i[287] = a),
      (i[288] = gn),
      (i[289] = d),
      (i[290] = q),
      (i[291] = on),
      (i[292] = k),
      (i[293] = J),
      (i[294] = G),
      (i[295] = rr),
      (i[296] = Mt),
      (i[297] = oe),
      (i[298] = F),
      (i[299] = V),
      (i[300] = Ut.length),
      (i[301] = be),
      (i[302] = Ft),
      (i[303] = si))
    : (si = i[303]);
  let ci;
  i[304] !== dn ||
  i[305] !== fn ||
  i[306] !== on ||
  i[307] !== ct ||
  i[308] !== Y ||
  i[309] !== or
    ? ((ci =
        or == null || on
          ? null
          : (0, $.jsx)(lt, {
              currentPage: dn,
              isDocked: ct,
              onDockedChange: dt,
              onPageSelect: fn,
              renderThumbnail: (e) =>
                (0, $.jsx)(_n, { pageNumber: e, pdfDocument: or }),
              totalPages: Y,
            })),
      (i[304] = dn),
      (i[305] = fn),
      (i[306] = on),
      (i[307] = ct),
      (i[308] = Y),
      (i[309] = or),
      (i[310] = ci))
    : (ci = i[310]);
  let li = rr && !on && ir && S === `overlay` ? `overlay` : void 0,
    ui = oi,
    di =
      rr && !on
        ? `min-h-0 flex-1 overflow-auto bg-background-artifact-preview`
        : `hidden`,
    fi = S === `overlay` ? `min-h-full pt-24 pb-6` : `min-h-full pt-6 pb-6`,
    pi = Un + (Dn.kind === `page-width` ? ht : 0),
    mi;
  i[311] === pi
    ? (mi = i[312])
    : ((mi = { paddingInlineStart: Un, paddingInlineEnd: pi }),
      (i[311] = pi),
      (i[312] = mi));
  let hi;
  i[313] !== d ||
  i[314] !== qr ||
  i[315] !== dn ||
  i[316] !== gt ||
  i[317] !== gr ||
  i[318] !== En ||
  i[319] !== Y ||
  i[320] !== he ||
  i[321] !== $t ||
  i[322] !== or ||
  i[323] !== nn ||
  i[324] !== ur ||
  i[325] !== Dn ||
  i[326] !== Kn ||
  i[327] !== An
    ? ((hi =
        or == null
          ? null
          : Array.from({ length: Y }, (e, t) => {
              let n = t + 1;
              return (0, $.jsx)(
                hn,
                {
                  commentLayer: d ? qr : null,
                  currentPage: dn,
                  onSourceClick: he,
                  isZooming: En,
                  onRenderError: gr,
                  onRendered: ur,
                  onViewportReady: Kn,
                  pdfDocument: or,
                  pageSelector: `[data-artifact-pdf-page]`,
                  pageViewportSize: $t,
                  pageNumber: n,
                  pageWidth: gt,
                  resize: Dn,
                  renderRequestKey: nn,
                  scrollRootRef: Re,
                  zoomEndTick: An,
                },
                n,
              );
            })),
      (i[313] = d),
      (i[314] = qr),
      (i[315] = dn),
      (i[316] = gt),
      (i[317] = gr),
      (i[318] = En),
      (i[319] = Y),
      (i[320] = he),
      (i[321] = $t),
      (i[322] = or),
      (i[323] = nn),
      (i[324] = ur),
      (i[325] = Dn),
      (i[326] = Kn),
      (i[327] = An),
      (i[328] = hi))
    : (hi = i[328]);
  let gi;
  i[329] !== mi || i[330] !== hi
    ? ((gi = (0, $.jsx)(`div`, {
        className: `flex min-h-full w-max min-w-full flex-col items-center gap-6`,
        style: mi,
        children: hi,
      })),
      (i[329] = mi),
      (i[330] = hi),
      (i[331] = gi))
    : (gi = i[331]);
  let _i;
  i[332] !== Wn || i[333] !== fi || i[334] !== gi
    ? ((_i = (0, $.jsx)(`div`, { ref: Wn, className: fi, children: gi })),
      (i[332] = Wn),
      (i[333] = fi),
      (i[334] = gi),
      (i[335] = _i))
    : (_i = i[335]);
  let vi;
  i[336] !== nr ||
  i[337] !== di ||
  i[338] !== _i ||
  i[339] !== cn ||
  i[340] !== Te
    ? ((vi = (0, $.jsx)(`div`, {
        ref: nr,
        "aria-label": Te,
        className: di,
        "data-testid": `artifact-pdf-preview-panel`,
        style: cn,
        children: _i,
      })),
      (i[336] = nr),
      (i[337] = di),
      (i[338] = _i),
      (i[339] = cn),
      (i[340] = Te),
      (i[341] = vi))
    : (vi = i[341]);
  let yi = on ? `error` : Zt,
    bi;
  i[342] !== _ ||
  i[343] !== on ||
  i[344] !== k ||
  i[345] !== V ||
  i[346] !== nn ||
  i[347] !== Ce
    ? ((bi = on
        ? (0, $.jsx)(
            Nn,
            {
              onRetry: () => {
                ((We.current = !1), tn(Fn));
              },
            },
            `${k}\0${V}\0${_}\0${nn}`,
          )
        : Ce),
      (i[342] = _),
      (i[343] = on),
      (i[344] = k),
      (i[345] = V),
      (i[346] = nn),
      (i[347] = Ce),
      (i[348] = bi))
    : (bi = i[348]);
  let xi;
  i[349] !== yi || i[350] !== bi
    ? ((xi = rt(yi, `pdf`, bi)), (i[349] = yi), (i[350] = bi), (i[351] = xi))
    : (xi = i[351]);
  let Si;
  i[352] !== vi || i[353] !== xi
    ? ((Si = (0, $.jsxs)($.Fragment, { children: [vi, xi] })),
      (i[352] = vi),
      (i[353] = xi),
      (i[354] = Si))
    : (Si = i[354]);
  let Ci;
  i[355] !== oi || i[356] !== xe || i[357] !== li || i[358] !== Si
    ? ((Ci = (0, $.jsx)(Ge, {
        headerPlacement: li,
        renderLayout: xe,
        header: ui,
        content: Si,
      })),
      (i[355] = oi),
      (i[356] = xe),
      (i[357] = li),
      (i[358] = Si),
      (i[359] = Ci))
    : (Ci = i[359]);
  let wi;
  return (
    i[360] !== si || i[361] !== ci || i[362] !== Ci
      ? ((wi = (0, $.jsx)(Me, {
          children: (0, $.jsxs)(`section`, {
            className: `relative flex h-full min-h-0 flex-col bg-background-artifact-preview`,
            children: [si, ci, Ci],
          }),
        })),
        (i[360] = si),
        (i[361] = ci),
        (i[362] = Ci),
        (i[363] = wi))
      : (wi = i[363]),
    wi
  );
}
function Fn(e) {
  return e + 1;
}
function In(e) {
  return !e;
}
function Ln(e) {
  let t = e.localPdfContext?.pageNumber;
  return t == null ? [] : [{ id: K(e), pageNumber: t }];
}
function Rn(e) {
  return e.position.line;
}
function zn(e) {
  return [K(e), e];
}
function Bn() {
  return new Set();
}
function Vn(e) {
  return e.replace(/\.pdf$/i, ``);
}
var Hn, Q, $, Un;
function Wn() {
  return (Wn = e(() => {
    ((Hn = P()),
      u(),
      Ee(),
      Re(),
      ke(),
      x(),
      k(),
      F(),
      (Q = E()),
      f(),
      Ye(),
      Ue(),
      Ze(),
      Be(),
      he(),
      m(),
      ue(),
      g(),
      I(),
      V(),
      S(),
      v(),
      p(),
      T(),
      i(),
      We(),
      Ke(),
      z(),
      Fe(),
      Le(),
      se(),
      Ie(),
      $e(),
      G(),
      ct(),
      it(),
      at(),
      qe(),
      le(),
      st(),
      dt(),
      gt(),
      gn(),
      Cn(),
      dn(),
      ($ = D()),
      (Un = 24));
  }))();
}
Wn();
export { jn as PdfPreviewPanel };
//# sourceMappingURL=pdf-preview-panel-f87f4b9522c3.js.map
