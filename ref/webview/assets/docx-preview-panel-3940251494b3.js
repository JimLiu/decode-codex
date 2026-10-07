const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./docx-preview-8513c2dacad2.js",
      "./rolldown-runtime-2d059c5e81f4.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as t,
  $un as n,
  D$ as r,
  Din as i,
  Ev as a,
  GJt as o,
  Gx as s,
  HMt as c,
  Hcn as l,
  Hdn as u,
  J4t as d,
  K4t as ee,
  KJt as f,
  M$ as te,
  Nin as p,
  Oin as m,
  P$ as h,
  QT as g,
  Qcn as _,
  Qun as v,
  Rdn as y,
  Rin as ne,
  Sdn as b,
  UPt as x,
  Ucn as S,
  Ux as C,
  WMt as w,
  XT as re,
  YPt as ie,
  Zv as T,
  _7t as E,
  cE as D,
  cfn as O,
  dE as ae,
  eln as k,
  f7t as oe,
  hbt as A,
  ix as j,
  lE as M,
  m7t as se,
  ndn as ce,
  pE as le,
  pK as ue,
  rK as N,
  sfn as P,
  tdn as de,
  u8 as fe,
  uK as F,
  udn as pe,
  vYt as I,
  vbt as L,
  vtt as me,
  y7t as he,
} from "./app-shared-122c56612a72.js";
import {
  Em as ge,
  Fct as _e,
  Jst as ve,
  Mct as ye,
  Rct as be,
  S2t as R,
  Ust as z,
  Yst as xe,
  ah as Se,
  ih as Ce,
  qst as we,
  w2t as Te,
  x2t as Ee,
} from "./app-initial-69cd8dbddec5.js";
import {
  Hu as B,
  Ju as De,
  Uu as Oe,
  Vu as ke,
  Xu as Ae,
  Yu as V,
  Zu as je,
  cd as H,
  ld as Me,
  nd as Ne,
  od as Pe,
  rd as Fe,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as Ie,
  t as Le,
} from "./PopcornManualEditHeaderControls-1f0616bc3159.js";
import {
  c as Re,
  i as ze,
  l as Be,
  n as Ve,
  o as He,
  s as Ue,
  u as We,
} from "./artifact-annotation-batch-controls-97361ca4b4b6.js";
import { n as Ge, t as Ke } from "./PopcornReviewBarOverlay-d505cb784019.js";
import { n as qe, t as Je } from "./annotation-mode-icon-775f8ddb5895.js";
import { t as Ye, u as Xe } from "./panel-state-1e9acefa7a03.js";
import { n as Ze, t as Qe } from "./layout-ffcccb5cf8f3.js";
import { r as $e } from "./artifact-accessories-c70444a0fe5f.js";
import {
  o as et,
  r as tt,
} from "./artifact-annotation-comment-58597e3ef2ae.js";
import {
  i as nt,
  n as rt,
  r as it,
  t as at,
} from "./presentation-annotation-cursor-coachmark-fa8d24595c9f.js";
import { n as ot, t as st } from "./menu-items-e6f6a863c5c9.js";
import { n as ct, t as lt } from "./header-6a0a28b1ff98.js";
import { n as ut, t as dt } from "./artifact-originating-turn-5e432d9a35ec.js";
import {
  n as ft,
  r as pt,
  t as mt,
} from "./artifact-preview-header-b399389569c2.js";
import { n as ht, t as gt } from "./artifact-preview-status-4eea62ee280d.js";
import {
  a as _t,
  i as vt,
  n as yt,
  o as bt,
  r as xt,
} from "./artifact-preview-zoom-be9e5386c42a.js";
import {
  a as St,
  c as Ct,
  i as wt,
  l as Tt,
  n as Et,
  r as U,
  s as Dt,
  t as Ot,
} from "./paged-thumbnail-rail-layout-274c5845f219.js";
import {
  n as kt,
  t as At,
} from "./annotation-comment-editor-card-258540fbd451.js";
function jt({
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
        ? e.selectionKind == null
          ? H(e.rect)
          : Ae(e)
        : e.point;
  return {
    sessionId:
      o.mode === `edit`
        ? `docx-comment-edit:${o.commentId}`
        : e.kind === `region`
          ? [
              `docx-comment`,
              r,
              `region`,
              e.rect.x,
              e.rect.y,
              e.rect.width,
              e.rect.height,
            ].join(`:`)
          : [`docx-comment`, r, `point`, e.point.x, e.point.y].join(`:`),
    conversationId: n,
    target: o,
    anchorState: {
      anchor: {
        kind: `region`,
        pageUrl: a,
        frameUrl: null,
        title: s,
        elementPath: `docx-page-${r}`,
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
function Mt({ anchor: e, pageCount: t, pageNumber: n, pageSize: r }) {
  return e.kind === `region`
    ? e.selectionKind == null
      ? {
          target: {
            type: `document-page-region`,
            anchorPoint: H(e.rect),
            pageCount: t,
            pageNumber: n,
            pageSize: r,
            rect: e.rect,
          },
        }
      : {
          contentPreview: e.contentPreview,
          target: {
            type: `document-element-selection`,
            selectionKind: e.selectionKind,
            anchorPoint: Ae(e),
            pageCount: t,
            pageNumber: n,
            pageSize: r,
            rect: e.rect,
            selectionRects: e.selectionRects,
            selectedText: e.selectedText,
            nearbyText: e.nearbyText,
          },
        }
    : {
        target: {
          type: `document-page-point`,
          pageCount: t,
          pageNumber: n,
          pageSize: r,
          point: e.point,
        },
      };
}
function Nt(e, t) {
  return e.kind === `region` && e.selectionKind != null
    ? `Page ${t} ${e.selectionKind}`
    : e.kind === `region`
      ? `Page ${t} region`
      : `Page ${t} point`;
}
function Pt(e) {
  let t = e.localArtifactAnnotationMetadata?.target;
  return t?.type === `document-page-point` ||
    t?.type === `document-page-region` ||
    t?.type === `document-element-selection`
    ? t.pageNumber
    : null;
}
function Ft(e) {
  let t = e.localArtifactAnnotationMetadata?.target;
  return t?.type === `document-page-point` ||
    t?.type === `document-page-region` ||
    t?.type === `document-element-selection`
    ? t.pageSize
    : null;
}
function It(e) {
  let t = e.localArtifactAnnotationMetadata?.target;
  return t?.type === `document-page-region`
    ? { kind: `region`, rect: t.rect }
    : t?.type === `document-element-selection`
      ? {
          kind: `region`,
          ...(t.selectionKind === `text`
            ? { askForEditAnchor: { placement: `above`, point: t.anchorPoint } }
            : {}),
          rect: t.rect,
          contentPreview: e.localArtifactAnnotationMetadata?.contentPreview,
          selectionRects: t.selectionRects,
          selectionKind: t.selectionKind,
          selectedText: t.selectedText,
          nearbyText: t.nearbyText,
        }
      : t?.type === `document-page-point`
        ? { kind: `point`, point: t.point }
        : null;
}
function Lt(e) {
  return e.content.flatMap((e) => (e.content_type === `text` ? [e.text] : []))
    .join(`
`);
}
function Rt(e) {
  return [
    e.position.path,
    e.position.line,
    e.localArtifactAnnotationContext?.label ?? ``,
  ].join(`:`);
}
function W() {
  return (W = e(() => {
    (je(), Me());
  }))();
}
function zt(e) {
  let t = (0, Vt.c)(86),
    {
      ref: n,
      annotationBatchingEnabled: r,
      annotationSourcePath: i,
      comments: a,
      conversationId: s,
      editingDisabled: c,
      getOriginatingTurn: l,
      isCommentMode: u,
      nextCommentNumber: d,
      onCommentsChange: f,
      onFocusAnnotation: te,
      onInteractionChange: p,
      onStarted: m,
      onSendBatch: h,
      requestEditsEnabled: g,
      onTouchCancel: _,
      onTouchEnd: v,
      onTouchMove: y,
      onTouchStart: b,
      onWheel: x,
      originatingTurn: S,
      pageCount: C,
      pageNumber: w,
      pageSize: re,
      path: T,
      threadId: E,
      title: D,
      zoomScale: O,
    } = e,
    ae = c !== void 0 && c,
    k = g !== void 0 && g,
    oe = O === void 0 ? 1 : O,
    A = se(o),
    j = ne(),
    M = k || r,
    ue = le(),
    N;
  if (t[0] !== a || t[1] !== w || t[2] !== T) {
    N = [];
    for (let e of a) {
      if (e.localArtifactAnnotationContext?.path !== T || Pt(e) !== w) continue;
      let t = It(e),
        n = Ft(e);
      t != null &&
        n != null &&
        N.push({
          id: Rt(e),
          label: e.position.line,
          body: Lt(e),
          anchor: t,
          pageSize: n,
        });
    }
    ((t[0] = a), (t[1] = w), (t[2] = T), (t[3] = N));
  } else N = t[3];
  let P;
  t[4] !== a || t[5] !== f
    ? ((P = (e, t) => {
        f((n) => Dt(n, a, e, t, Rt));
      }),
      (t[4] = a),
      (t[5] = f),
      (t[6] = P))
    : (P = t[6]);
  let de = P,
    fe = `${s}:${T}:${w}`,
    F;
  t[7] === j
    ? (F = t[8])
    : ((F = j.formatMessage({
        id: `artifactDocxPreview.addAnnotation`,
        defaultMessage: `Add document annotation`,
        description: `Accessible label for the overlay that adds a DOCX document annotation`,
      })),
      (t[7] = j),
      (t[8] = F));
  let pe;
  t[9] !== j || t[10] !== k
    ? ((pe = k
        ? j.formatMessage({
            id: `artifactViewer.requestEdits`,
            defaultMessage: `Request edits`,
            description: `Button label for requesting edits to an artifact`,
          })
        : j.formatMessage({
            id: `artifactDocxPreview.askForChange`,
            defaultMessage: `Ask for change`,
            description: `Button label for starting a contextual DOCX annotation from the selected document element`,
          })),
      (t[9] = j),
      (t[10] = k),
      (t[11] = pe))
    : (pe = t[11]);
  let I;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = Oe()), (t[12] = I))
    : (I = t[12]);
  let L;
  t[13] === j
    ? (L = t[14])
    : ((L = (e) =>
        j.formatMessage(
          {
            id: `artifactDocxPreview.commentMarkerLabel`,
            defaultMessage: `Document annotation {commentNumber}`,
            description: `Accessible label for a placed DOCX annotation marker`,
          },
          { commentNumber: e },
        )),
      (t[13] = j),
      (t[14] = L));
  let me;
  t[15] !== M ||
  t[16] !== s ||
  t[17] !== j ||
  t[18] !== w ||
  t[19] !== T ||
  t[20] !== N ||
  t[21] !== D
    ? ((me = (e) => {
        let t = e.target.mode === `edit` ? e.target.annotationId : null,
          n = t == null ? e.body : (N.find((e) => e.id === t)?.body ?? e.body),
          r = jt({
            anchor: e.anchor,
            body: n,
            conversationId: s,
            pageNumber: w,
            pageSize: e.pageSize,
            path: T,
            target:
              e.target.mode === `edit`
                ? { mode: `edit`, commentId: e.target.annotationId }
                : e.target,
            title: D,
          });
        return (0, Ht.jsx)(
          At,
          {
            allowImageAttachments: !1,
            allowDirectSubmitOnEdit: M,
            createSubmitButtonSize: `formatToolbar`,
            defaultCreateSubmitMode: M ? `saved` : `direct`,
            inputAriaLabel: j.formatMessage({
              id: `artifactDocxPreview.commentInput`,
              defaultMessage: `Document annotation comment`,
              description: `Aria label for the DOCX annotation comment input`,
            }),
            keyboardEventTarget: typeof window > `u` ? void 0 : window,
            placeholder: j.formatMessage({
              id: `artifactAnnotationComment.placeholder`,
              defaultMessage: `Describe a change or ask a question`,
              description: `Placeholder text for an artifact annotation comment editor`,
            }),
            session: { ...r, draftBody: e.body },
            windowHeight: 208,
            onCancel: e.onCancel,
            onDelete: e.onDelete,
            onEscape: e.onEscape,
            onBodyChange: e.onBodyChange,
            onDictationBusyChange: e.onDictationBusyChange,
            onLightDismissibilityChange: Ut,
            onMounted: Ut,
            onDirectSubmit: e.onDirectSubmit,
            onSubmit: e.onSubmit,
          },
          r.sessionId,
        );
      }),
      (t[15] = M),
      (t[16] = s),
      (t[17] = j),
      (t[18] = w),
      (t[19] = T),
      (t[20] = N),
      (t[21] = D),
      (t[22] = me))
    : (me = t[22]);
  let he;
  t[23] !== i ||
  t[24] !== M ||
  t[25] !== s ||
  t[26] !== l ||
  t[27] !== u ||
  t[28] !== d ||
  t[29] !== f ||
  t[30] !== h ||
  t[31] !== S ||
  t[32] !== C ||
  t[33] !== w ||
  t[34] !== T ||
  t[35] !== A ||
  t[36] !== E ||
  t[37] !== D
    ? ((he = (e) => {
        let t = Mt({
            anchor: e.anchor,
            pageCount: C,
            pageNumber: w,
            pageSize: e.pageSize,
          }),
          n = ee({
            artifactKind: `document`,
            body: e.body,
            label: Nt(e.anchor, w),
            line: d,
            metadata: t,
            path: T,
            sourcePath: i,
            title: D,
          });
        return (
          xe(
            A,
            {
              artifactType: `document`,
              importKind: `docx`,
              originatingTurn: l == null ? S : l(),
              threadId: E,
            },
            {
              annotationModeEnabled: u,
              annotationTargetKind: t.target.type,
              submitMode: e.submitMode,
              submitSource: e.submitSource,
            },
          ),
          e.submitMode === `direct` && !M
            ? ce.dispatchHostMessage({
                type: `artifact-direct-comment`,
                body: e.body,
                comment: n,
                conversationId: s,
                sessionId: crypto.randomUUID(),
              })
            : (f((e) => [...e, n]), e.submitMode === `direct` && h?.()),
          `submitted`
        );
      }),
      (t[23] = i),
      (t[24] = M),
      (t[25] = s),
      (t[26] = l),
      (t[27] = u),
      (t[28] = d),
      (t[29] = f),
      (t[30] = h),
      (t[31] = S),
      (t[32] = C),
      (t[33] = w),
      (t[34] = T),
      (t[35] = A),
      (t[36] = E),
      (t[37] = D),
      (t[38] = he))
    : (he = t[38]);
  let ge;
  t[39] !== j || t[40] !== A
    ? ((ge = () => {
        A.get(ie).danger(
          j.formatMessage({
            id: `artifactAnnotation.saveFailed`,
            defaultMessage: `Could not save annotation`,
            description: `Error when an artifact annotation cannot be saved or submitted`,
          }),
          { errorAnalytics: { toastId: `artifactAnnotation.saveFailed` } },
        );
      }),
      (t[39] = j),
      (t[40] = A),
      (t[41] = ge))
    : (ge = t[41]);
  let _e;
  t[42] !== M || t[43] !== de || t[44] !== h
    ? ((_e = M
        ? (e, t) => {
            (de(e, t), h?.());
          }
        : void 0),
      (t[42] = M),
      (t[43] = de),
      (t[44] = h),
      (t[45] = _e))
    : (_e = t[45]);
  let ye;
  t[46] === f
    ? (ye = t[47])
    : ((ye = (e) => {
        f((t) => t.filter((t) => Rt(t) !== e));
      }),
      (t[46] = f),
      (t[47] = ye));
  let be;
  t[48] !== l ||
  t[49] !== u ||
  t[50] !== m ||
  t[51] !== S ||
  t[52] !== A ||
  t[53] !== E
    ? ((be = (e) => {
        (ve(
          A,
          {
            artifactType: `document`,
            importKind: `docx`,
            originatingTurn: l == null ? S : l(),
            threadId: E,
          },
          { annotationModeEnabled: u, startSource: e },
        ),
          m?.());
      }),
      (t[48] = l),
      (t[49] = u),
      (t[50] = m),
      (t[51] = S),
      (t[52] = A),
      (t[53] = E),
      (t[54] = be))
    : (be = t[54]);
  let R;
  t[55] !== A || t[56] !== E
    ? ((R = () => {
        we(A, { artifactType: `document`, importKind: `docx`, threadId: E });
      }),
      (t[55] = A),
      (t[56] = E),
      (t[57] = R))
    : (R = t[57]);
  let z;
  return (
    t[58] !== de ||
    t[59] !== ae ||
    t[60] !== u ||
    t[61] !== d ||
    t[62] !== te ||
    t[63] !== p ||
    t[64] !== _ ||
    t[65] !== v ||
    t[66] !== y ||
    t[67] !== b ||
    t[68] !== x ||
    t[69] !== re ||
    t[70] !== N ||
    t[71] !== n ||
    t[72] !== me ||
    t[73] !== he ||
    t[74] !== ge ||
    t[75] !== _e ||
    t[76] !== ye ||
    t[77] !== be ||
    t[78] !== R ||
    t[79] !== fe ||
    t[80] !== F ||
    t[81] !== pe ||
    t[82] !== L ||
    t[83] !== ue ||
    t[84] !== oe
      ? ((z = (0, Ht.jsx)(
          De,
          {
            ref: n,
            theme: `codex`,
            records: N,
            onFocusAnnotation: te,
            onInteractionChange: p,
            pageSize: re,
            isAnnotationMode: u,
            editingDisabled: ae,
            nextAnnotationNumber: d,
            zoomScale: oe,
            windowZoom: ue,
            onTouchCancel: _,
            onTouchEnd: v,
            onTouchMove: y,
            onTouchStart: b,
            onWheel: x,
            addAnnotationLabel: F,
            askForEditLabel: pe,
            shortcutLabel: I,
            getAnnotationMarkerLabel: L,
            renderPreviewBody: Bt,
            renderEditor: me,
            onCreate: he,
            onCreateError: ge,
            onEdit: de,
            onEditDirectSubmit: _e,
            onDelete: ye,
            onStarted: be,
            onPillShown: R,
          },
          fe,
        )),
        (t[58] = de),
        (t[59] = ae),
        (t[60] = u),
        (t[61] = d),
        (t[62] = te),
        (t[63] = p),
        (t[64] = _),
        (t[65] = v),
        (t[66] = y),
        (t[67] = b),
        (t[68] = x),
        (t[69] = re),
        (t[70] = N),
        (t[71] = n),
        (t[72] = me),
        (t[73] = he),
        (t[74] = ge),
        (t[75] = _e),
        (t[76] = ye),
        (t[77] = be),
        (t[78] = R),
        (t[79] = fe),
        (t[80] = F),
        (t[81] = pe),
        (t[82] = L),
        (t[83] = ue),
        (t[84] = oe),
        (t[85] = z))
      : (z = t[85]),
    z
  );
}
function Bt(e) {
  return (0, Ht.jsx)(ke, { body: e });
}
var Vt, Ht, Ut;
function Wt() {
  return (Wt = e(() => {
    ((Vt = P()),
      V(),
      Pe(),
      oe(),
      I(),
      m(),
      ae(),
      kt(),
      x(),
      de(),
      f(),
      z(),
      W(),
      B(),
      (Ht = k()),
      (Ut = () => {}));
  }))();
}
function Gt(e) {
  let t = (0, Kt.c)(4),
    { pageElement: n } = e,
    r = (0, K.useRef)(null),
    i,
    a;
  (t[0] === n
    ? ((i = t[1]), (a = t[2]))
    : ((i = () => {
        let e = r.current;
        if (e == null) return;
        let t = null,
          i = !1,
          a = () => {
            (t?.disconnect(),
              (t = null),
              (i = !1),
              (e.style.height = ``),
              e.replaceChildren());
          },
          o = () => {
            if (i || e.clientWidth <= 0) return;
            let r = n.cloneNode(!0);
            if (!(r instanceof HTMLElement)) return;
            ((i = !0), r.removeAttribute(`id`));
            for (let e of r.querySelectorAll(`[id]`)) e.removeAttribute(`id`);
            for (let e of r.querySelectorAll(`.popcorn-paged-annotation-layer`))
              e.remove();
            for (let e of r.querySelectorAll(
              `button, input, select, textarea, [contenteditable]`,
            ))
              e.remove();
            for (let e of r.querySelectorAll(`a`))
              (e.removeAttribute(`href`), e.removeAttribute(`tabindex`));
            (r.classList.add(
              `pointer-events-none`,
              `absolute`,
              `top-0`,
              `left-0`,
              `select-none`,
            ),
              (r.ariaHidden = `true`),
              (r.inert = !0),
              e.replaceChildren(r));
            let a = -1,
              o = -1,
              s = -1,
              c = () => {
                let t = e.clientWidth,
                  i = n.offsetWidth,
                  c = n.offsetHeight;
                if (
                  t <= 0 ||
                  i <= 0 ||
                  c <= 0 ||
                  (t === a && i === o && c === s)
                )
                  return;
                ((a = t), (o = i), (s = c));
                let l = t / i;
                ((e.style.height = `${c * l}px`),
                  (r.style.width = `${i}px`),
                  (r.style.height = `${c}px`),
                  (r.style.transform = `scale(${l})`),
                  (r.style.transformOrigin = `top left`));
              };
            (c(),
              typeof ResizeObserver < `u` &&
                ((t = new ResizeObserver(c)), t.observe(e), t.observe(n)));
          };
        if (typeof IntersectionObserver > `u`)
          return (o(), () => t?.disconnect());
        let s = new IntersectionObserver(
          (e) => {
            e.some(G) ? o() : a();
          },
          { rootMargin: `160px 0px` },
        );
        return (
          s.observe(e),
          () => {
            (s.disconnect(), a());
          }
        );
      }),
      (a = [n]),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a)),
    (0, K.useEffect)(i, a));
  let o;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, qt.jsx)(`div`, {
          ref: r,
          className: `relative aspect-3/4 w-full overflow-hidden bg-white`,
        })),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function G(e) {
  return e.isIntersecting;
}
var Kt, K, qt;
function Jt() {
  return (Jt = e(() => {
    ((Kt = P()), (K = O()), (qt = k()));
  }))();
}
function Yt(e) {
  let t = q.safeParse(e);
  return (
    t.success &&
    t.data.parts.some(
      (e) => Xt(e.body) || Xt(e.rootElement) || e.notes?.some(Xt),
    )
  );
}
function Xt(e) {
  return (
    e != null &&
    (e.type === `inserted` ||
      e.type === `deleted` ||
      e.type === `deletedText` ||
      e.children?.some(Xt) === !0)
  );
}
var Zt, q;
function Qt() {
  return (Qt = e(() => {
    (pe(),
      (Zt = y({
        type: u(),
        get children() {
          return b(Zt).optional();
        },
      })),
      (q = y({
        parts: b(
          y({
            body: Zt.optional(),
            rootElement: Zt.optional(),
            notes: b(Zt).optional(),
          }),
        ),
      })));
  }))();
}
function $t(e) {
  let n = (0, Sn.c)(257),
    {
      annotationBatchingEnabled: i,
      requestEditsEnabled: a,
      annotationHandleRef: o,
      annotationSourcePath: s,
      bytes: c,
      chromeMode: u,
      disableAnnotations: d,
      disableFileActions: ee,
      downloadPending: f,
      fallbackHeader: m,
      fileInfoOwnerId: h,
      fileInfoSource: g,
      getAnnotationOriginatingTurn: _,
      headerPlacement: v,
      headerRightContent: y,
      headerSupplementalActions: b,
      headerTitleContent: x,
      headerFavoriteAction: S,
      headerZoomLeadingContent: C,
      environmentId: ie,
      hostId: D,
      libraryFile: O,
      onBeforeOpen: ae,
      onBatchAction: k,
      onClose: oe,
      onRefresh: ce,
      onDownload: P,
      onShare: de,
      onImportError: F,
      onReady: pe,
      originatingTurn: I,
      path: L,
      ref: me,
      refreshQueryCacheKey: _e,
      renderLayout: ve,
      tabId: R,
      title: z,
      versionHistoryEnabled: xe,
    } = e,
    Se = a !== void 0 && a,
    we = u === void 0 ? `default` : u,
    B = d !== void 0 && d,
    De = ee !== void 0 && ee,
    Oe = f !== void 0 && f,
    ke = v === void 0 ? `overlay` : v,
    Ae = xe !== void 0 && xe,
    V = se(r),
    je = E(h == null ? null : Ye, h ?? ``)?.phase === `open` ? 312 : 0,
    H = Se || i,
    Me = ne(),
    Ne = w(`1292007209`),
    [Pe, Ie] = (0, X.useState)(!0),
    [He, Ue] = (0, X.useState)(!1),
    [We, Ge] = (0, X.useState)(an),
    qe;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = (e, t) => {
        Ge((n) => {
          if (n.has(e) === t) return n;
          let r = new Set(n);
          return (t ? r.add(e) : r.delete(e), r);
        });
      }),
      (n[0] = qe))
    : (qe = n[0]);
  let Xe = qe,
    [Ze, $e] = (0, X.useState)(!1),
    et = he(be),
    nt = (0, X.use)(jn),
    rt = le(),
    ot = (0, X.useRef)(null),
    ct = (0, X.useRef)(null),
    ut = (0, X.useRef)(En),
    [pt, gt] = (0, X.useState)(En),
    _t;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_t = (e) => {
        ((ut.current = e), gt((t) => (t === e ? t : e)));
      }),
      (n[1] = _t))
    : (_t = n[1]);
  let vt = _t,
    yt;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((yt = () => {
        ct.current != null &&
          (window.cancelAnimationFrame(ct.current), (ct.current = null));
      }),
      (n[2] = yt))
    : (yt = n[2]);
  let bt = yt,
    xt;
  n[3] !== je || n[4] !== pe || n[5] !== rt
    ? ((xt = (e) => {
        let t = mn({
          bodyContainer: e,
          bodyContainerWidth: null,
          endViewportInset: je,
          thumbnailRailSafeInset: Et({
            isDocked: !1,
            totalPages: _n(e).length,
          }),
          zoomPercent: ut.current,
        });
        t != null && vt(t);
        let n = ot.current;
        (n != null && vn(e, n, ct, rt) && (ot.current = null), pe?.());
      }),
      (n[3] = je),
      (n[4] = pe),
      (n[5] = rt),
      (n[6] = xt))
    : (xt = n[6]);
  let St = xt,
    Ct;
  n[7] !== c || n[8] !== nt || n[9] !== St || n[10] !== F
    ? ((Ct = {
        bytes: c,
        onImportError: F,
        onPagesRendered: St,
        renderer: nt,
        renderChanges: !1,
      }),
      (n[7] = c),
      (n[8] = nt),
      (n[9] = St),
      (n[10] = F),
      (n[11] = Ct))
    : (Ct = n[11]);
  let U = on(Ct),
    Dt;
  n[12] !== c ||
  n[13] !== U.hasRedlines ||
  n[14] !== nt ||
  n[15] !== St ||
  n[16] !== F
    ? ((Dt = {
        bytes: c,
        enabled: U.hasRedlines,
        onImportError: F,
        onPagesRendered: St,
        renderer: nt,
        renderChanges: !0,
      }),
      (n[12] = c),
      (n[13] = U.hasRedlines),
      (n[14] = nt),
      (n[15] = St),
      (n[16] = F),
      (n[17] = Dt))
    : (Dt = n[17]);
  let kt = on(Dt),
    { bodyContainerRef: At, styleContainerRef: jt } = kt,
    { bodyContainerRef: Mt, styleContainerRef: Nt } = U,
    Pt = Pe && U.hasRedlines ? kt : U,
    Ft = Pt === kt ? U : kt,
    {
      bodyContainerElementRef: It,
      loadState: Lt,
      pageElements: Rt,
      totalPages: W,
    } = Pt,
    Bt = { isDocked: Ze, totalPages: W },
    Vt = Ot(Bt),
    Ht = Et(Bt),
    { bodyContainerElementRef: Ut } = Ft,
    Wt;
  n[18] === V.value
    ? (Wt = n[19])
    : ((Wt = te(V.value)), (n[18] = V.value), (n[19] = Wt));
  let G = Wt,
    Kt;
  n[20] === G
    ? (Kt = n[21])
    : ((Kt = G ?? A({ entrypoint: `home` })), (n[20] = G), (n[21] = Kt));
  let K = Kt,
    qt = (0, X.useRef)(H),
    Jt,
    Yt;
  (n[22] === H
    ? ((Jt = n[23]), (Yt = n[24]))
    : ((Jt = () => {
        qt.current = H;
      }),
      (Yt = [H]),
      (n[22] = H),
      (n[23] = Jt),
      (n[24] = Yt)),
    (0, X.useEffect)(Jt, Yt));
  let Xt = E(Ee, K),
    Zt;
  n[25] !== K || n[26] !== V
    ? ((Zt = (e) => {
        Te(V, K, e);
      }),
      (n[25] = K),
      (n[26] = V),
      (n[27] = Zt))
    : (Zt = n[27]);
  let q = Zt,
    Qt;
  n[28] !== K || n[29] !== D || n[30] !== L
    ? ((Qt = { conversationId: K, hostId: D, path: L }),
      (n[28] = K),
      (n[29] = D),
      (n[30] = L),
      (n[31] = Qt))
    : (Qt = n[31]);
  let $t = E(N, Qt),
    cn;
  n[32] !== K || n[33] !== D || n[34] !== L
    ? ((cn = { conversationId: K, hostId: D, path: L }),
      (n[32] = K),
      (n[33] = D),
      (n[34] = L),
      (n[35] = cn))
    : (cn = n[35]);
  let ln = E(Be, cn),
    J = Se && ln,
    un;
  n[36] === We.size
    ? (un = n[37])
    : ((un = () => {
        We.size === 0 && Ue(!1);
      }),
      (n[36] = We.size),
      (n[37] = un));
  let dn = M(un),
    fn;
  n[38] !== K || n[39] !== D || n[40] !== L || n[41] !== Se || n[42] !== V
    ? ((fn = () => Se && V.get(Be, { conversationId: K, hostId: D, path: L })),
      (n[38] = K),
      (n[39] = D),
      (n[40] = L),
      (n[41] = Se),
      (n[42] = V),
      (n[43] = fn))
    : (fn = n[43]);
  let Y = M(fn),
    hn;
  n[44] !== K || n[45] !== D || n[46] !== L || n[47] !== V
    ? ((hn = (e) => {
        ue(V, { conversationId: K, hostId: D, path: L }, e);
      }),
      (n[44] = K),
      (n[45] = D),
      (n[46] = L),
      (n[47] = V),
      (n[48] = hn))
    : (hn = n[48]);
  let gn = hn,
    yn = H ? [...Xt, ...$t] : Xt,
    Q;
  n[49] !== H || n[50] !== Y || n[51] !== gn || n[52] !== q
    ? ((Q = (e) => {
        if (!Y()) {
          if (H) {
            gn(e);
            return;
          }
          q(e);
        }
      }),
      (n[49] = H),
      (n[50] = Y),
      (n[51] = gn),
      (n[52] = q),
      (n[53] = Q))
    : (Q = n[53]);
  let Dn = Q,
    kn;
  n[54] === L
    ? (kn = n[55])
    : ((kn = (e) => xn(e, L)), (n[54] = L), (n[55] = kn));
  let An = Array.from(new Map(yn.filter(kn).map(rn)).values()),
    Nn;
  n[56] === L
    ? (Nn = n[57])
    : ((Nn = (e) => xn(e, L)), (n[56] = L), (n[57] = Nn));
  let Pn = $t.filter(Nn),
    Fn = tt(An),
    {
      fitEndInset: In,
      fitToWidth: Ln,
      isZoomToFitSelected: Rn,
      previewStyle: zn,
      resizeRef: Bn,
      setZoomPercent: Vn,
      zoomPercent: Hn,
    } = sn(It, je, Ht, pt, vt),
    $ = Lt === `ready`,
    Un = $ || Ae || O != null || x != null,
    Wn;
  n[58] !== It || n[59] !== $ || n[60] !== W
    ? ((Wn = {
        containerRef: It,
        isPageLayoutReady: $,
        pageSelector: On,
        totalPages: W,
      }),
      (n[58] = It),
      (n[59] = $),
      (n[60] = W),
      (n[61] = Wn))
    : (Wn = n[61]);
  let { currentPage: Gn, goToPage: Kn } = Tt(Wn),
    qn = Pn.flatMap(nn),
    Jn;
  n[62] === Kn
    ? (Jn = n[63])
    : ((Jn = (e) => Kn(e, `instant`)), (n[62] = Kn), (n[63] = Jn));
  let Yn;
  n[64] !== o || n[65] !== J || n[66] !== qn || n[67] !== Jn
    ? ((Yn = {
        ref: o,
        editingDisabled: J,
        annotations: qn,
        onNavigateToPage: Jn,
      }),
      (n[64] = o),
      (n[65] = J),
      (n[66] = qn),
      (n[67] = Jn),
      (n[68] = Yn))
    : (Yn = n[68]);
  let Xn = Fe(Yn),
    Zn;
  n[69] !== It || n[70] !== rt
    ? ((Zn = (e) => {
        let t = It.current;
        if (t == null || !vn(t, e, ct, rt)) {
          ot.current = e;
          return;
        }
        ot.current = null;
      }),
      (n[69] = It),
      (n[70] = rt),
      (n[71] = Zn))
    : (Zn = n[71]);
  let Qn = Zn,
    $n,
    er;
  (n[72] === Qn
    ? (($n = n[73]), (er = n[74]))
    : (($n = () => ({ navigateToPage: Qn })),
      (er = [Qn]),
      (n[72] = Qn),
      (n[73] = $n),
      (n[74] = er)),
    (0, X.useImperativeHandle)(me, $n, er));
  let tr, nr;
  (n[75] !== L || n[76] !== q
    ? ((tr = () => () => {
        (bt(),
          !qt.current &&
            q((e) => {
              let t = e.filter((e) => !xn(e, L));
              return t.length === e.length ? e : t;
            }));
      }),
      (nr = [bt, L, q]),
      (n[75] = L),
      (n[76] = q),
      (n[77] = tr),
      (n[78] = nr))
    : ((tr = n[77]), (nr = n[78])),
    (0, X.useEffect)(tr, nr));
  let rr;
  n[79] !== h || n[80] !== g || n[81] !== S || n[82] !== O
    ? ((rr = (e) =>
        (0, Z.jsx)(st, {
          favoriteAction: S,
          file: O,
          fileInfoOwnerId: h,
          fileInfoSource: g,
          children: e,
        })),
      (n[79] = h),
      (n[80] = g),
      (n[81] = S),
      (n[82] = O),
      (n[83] = rr))
    : (rr = n[83]);
  let ir = rr,
    ar;
  n[84] === O
    ? (ar = n[85])
    : ((ar =
        O == null
          ? void 0
          : (0, Z.jsx)(Ce, { libraryFileId: O.libraryFileId })),
      (n[84] = O),
      (n[85] = ar));
  let or = ar,
    sr;
  n[86] === O
    ? (sr = n[87])
    : ((sr =
        O == null
          ? void 0
          : (0, Z.jsx)(Ce, {
              libraryFileId: O.libraryFileId,
              variant: `text`,
            })),
      (n[86] = O),
      (n[87] = sr));
  let cr = sr,
    lr = I?.turnId ?? null,
    ur = I?.inputMessageId ?? null,
    dr = I?.messageId ?? null,
    fr;
  n[88] !== lr || n[89] !== ur || n[90] !== dr || n[91] !== G
    ? ((fr = { threadId: G, turnId: lr, inputMessageId: ur, messageId: dr }),
      (n[88] = lr),
      (n[89] = ur),
      (n[90] = dr),
      (n[91] = G),
      (n[92] = fr))
    : (fr = n[92]);
  let pr;
  n[93] !== D || n[94] !== I || n[95] !== L || n[96] !== V || n[97] !== G
    ? ((pr = () =>
        dt(V, { hostId: D, originatingTurn: I, path: L, threadId: G })),
      (n[93] = D),
      (n[94] = I),
      (n[95] = L),
      (n[96] = V),
      (n[97] = G),
      (n[98] = pr))
    : (pr = n[98]);
  let mr;
  n[99] !== I || n[100] !== G
    ? ((mr = {
        artifactType: `document`,
        importKind: `docx`,
        originatingTurn: I,
        threadId: G,
      }),
      (n[99] = I),
      (n[100] = G),
      (n[101] = mr))
    : (mr = n[101]);
  let hr;
  n[102] === z ? (hr = n[103]) : ((hr = pn(z)), (n[102] = z), (n[103] = hr));
  let gr;
  n[104] !== ie ||
  n[105] !== D ||
  n[106] !== or ||
  n[107] !== ae ||
  n[108] !== L ||
  n[109] !== ir ||
  n[110] !== fr ||
  n[111] !== pr ||
  n[112] !== mr ||
  n[113] !== hr ||
  n[114] !== R ||
  n[115] !== cr
    ? ((gr = (0, Z.jsx)(ft, {
        tabId: R,
        environmentId: ie,
        analyticsContext: fr,
        getAnalyticsContext: pr,
        downloadAnalyticsMetadata: mr,
        hostId: D,
        libraryBreadcrumb: or,
        tooltipBreadcrumb: cr,
        onBeforeOpen: ae,
        path: L,
        renderMenuItems: ir,
        showDownloadAction: !1,
        title: hr,
        variant: `title`,
      })),
      (n[104] = ie),
      (n[105] = D),
      (n[106] = or),
      (n[107] = ae),
      (n[108] = L),
      (n[109] = ir),
      (n[110] = fr),
      (n[111] = pr),
      (n[112] = mr),
      (n[113] = hr),
      (n[114] = R),
      (n[115] = cr),
      (n[116] = gr))
    : (gr = n[116]);
  let _r = gr,
    vr;
  n[117] !== we ||
  n[118] !== De ||
  n[119] !== D ||
  n[120] !== P ||
  n[121] !== I ||
  n[122] !== L ||
  n[123] !== G
    ? ((vr =
        we === "default" && !De
          ? (0, Z.jsx)(mt, {
              analyticsMetadata: {
                artifactType: `document`,
                importKind: `docx`,
                originatingTurn: I,
                threadId: G,
              },
              hostId: D,
              onDownload: P,
              path: L,
            })
          : void 0),
      (n[117] = we),
      (n[118] = De),
      (n[119] = D),
      (n[120] = P),
      (n[121] = I),
      (n[122] = L),
      (n[123] = G),
      (n[124] = vr))
    : (vr = n[124]);
  let yr = vr,
    br;
  n[125] !== J ||
  n[126] !== It ||
  n[127] !== U.hasRedlines ||
  n[128] !== Ut ||
  n[129] !== Me ||
  n[130] !== Y ||
  n[131] !== L ||
  n[132] !== gn ||
  n[133] !== q ||
  n[134] !== Pe
    ? ((br = U.hasRedlines
        ? (0, Z.jsx)(re, {
            tooltipContent: Pe
              ? (0, Z.jsx)(p, { ...Mn.hideRedlines })
              : (0, Z.jsx)(p, { ...Mn.showRedlines }),
            children: (0, Z.jsx)(j, {
              "aria-label": Me.formatMessage(Mn.showRedlines),
              "aria-pressed": Pe,
              disabled: J,
              uniform: !0,
              onClick: () => {
                if (Y()) return;
                let e = It.current,
                  t = Ut.current;
                (e != null &&
                  t != null &&
                  t.scrollTo({ top: e.scrollTop, left: e.scrollLeft }),
                  bt(),
                  q((e) => e.filter((e) => !xn(e, L))),
                  gn([]),
                  e?.ownerDocument.getSelection()?.removeAllRanges(),
                  Ie(tn));
              },
              children: (0, Z.jsx)(fe, {}),
            }),
          })
        : null),
      (n[125] = J),
      (n[126] = It),
      (n[127] = U.hasRedlines),
      (n[128] = Ut),
      (n[129] = Me),
      (n[130] = Y),
      (n[131] = L),
      (n[132] = gn),
      (n[133] = q),
      (n[134] = Pe),
      (n[135] = br))
    : (br = n[135]);
  let xr = br,
    Sr = at,
    Cr = it,
    wr;
  n[136] === V
    ? (wr = n[137])
    : ((wr = () => {
        ye(V);
      }),
      (n[136] = V),
      (n[137] = wr));
  let Tr = $ && !B && et,
    Er;
  n[138] === jt
    ? (Er = n[139])
    : ((Er = (0, Z.jsx)(`div`, {
        ref: jt,
        "aria-hidden": !0,
        className: `hidden`,
      })),
      (n[138] = jt),
      (n[139] = Er));
  let Dr;
  n[140] === Nt
    ? (Dr = n[141])
    : ((Dr = (0, Z.jsx)(`div`, {
        ref: Nt,
        "aria-hidden": !0,
        className: `hidden`,
      })),
      (n[140] = Nt),
      (n[141] = Dr));
  let Or;
  n[142] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Or = (0, Z.jsx)(`style`, { children: Tn })), (n[142] = Or))
    : (Or = n[142]);
  let kr;
  n[143] !== We.size ||
  n[144] !== H ||
  n[145] !== He ||
  n[146] !== Xn ||
  n[147] !== K ||
  n[148] !== B ||
  n[149] !== D ||
  n[150] !== Y ||
  n[151] !== $ ||
  n[152] !== dn ||
  n[153] !== k ||
  n[154] !== ce ||
  n[155] !== L ||
  n[156] !== Pn ||
  n[157] !== _e ||
  n[158] !== gn
    ? ((kr =
        $ && !B && H
          ? (0, Z.jsx)(Ke, {
              children: (0, Z.jsx)(Ve, {
                annotationCount: Pn.length,
                isAnnotating: He,
                isAnnotationInteractionActive: We.size > 0,
                conversationId: K,
                hostId: D,
                onBatchAction: k,
                onAnnotationsSubmitted: dn,
                onDismissAnnotations: () =>
                  Y() || !Xn.dismissAnnotationEditor()
                    ? !1
                    : (gn([]), Ue(!1), !0),
                onNavigate: Xn.onNavigate,
                onRefresh: ce,
                path: L,
                refreshQueryCacheKey: _e,
              }),
            })
          : null),
      (n[143] = We.size),
      (n[144] = H),
      (n[145] = He),
      (n[146] = Xn),
      (n[147] = K),
      (n[148] = B),
      (n[149] = D),
      (n[150] = Y),
      (n[151] = $),
      (n[152] = dn),
      (n[153] = k),
      (n[154] = ce),
      (n[155] = L),
      (n[156] = Pn),
      (n[157] = _e),
      (n[158] = gn),
      (n[159] = kr))
    : (kr = n[159]);
  let Ar;
  n[160] !== Gn ||
  n[161] !== Kn ||
  n[162] !== $ ||
  n[163] !== Ze ||
  n[164] !== Rt ||
  n[165] !== W
    ? ((Ar = $
        ? (0, Z.jsx)(wt, {
            currentPage: Gn,
            isDocked: Ze,
            onDockedChange: $e,
            onPageSelect: Kn,
            renderThumbnail: (e) => {
              let t = Rt.at(e - 1);
              return t == null ? null : (0, Z.jsx)(Gt, { pageElement: t });
            },
            totalPages: W,
          })
        : null),
      (n[160] = Gn),
      (n[161] = Kn),
      (n[162] = $),
      (n[163] = Ze),
      (n[164] = Rt),
      (n[165] = W),
      (n[166] = Ar))
    : (Ar = n[166]);
  let jr = Qe,
    Mr = $ && Un && ke === `overlay` ? `overlay` : void 0,
    Nr;
  n[167] !== He ||
  n[168] !== J ||
  n[169] !== we ||
  n[170] !== U.hasRedlines ||
  n[171] !== B ||
  n[172] !== De ||
  n[173] !== yr ||
  n[174] !== Oe ||
  n[175] !== m ||
  n[176] !== Ln ||
  n[177] !== ke ||
  n[178] !== y ||
  n[179] !== b ||
  n[180] !== x ||
  n[181] !== C ||
  n[182] !== Me ||
  n[183] !== Y ||
  n[184] !== Rn ||
  n[185] !== or ||
  n[186] !== O ||
  n[187] !== Ne ||
  n[188] !== oe ||
  n[189] !== P ||
  n[190] !== de ||
  n[191] !== _r ||
  n[192] !== xr ||
  n[193] !== ir ||
  n[194] !== Vn ||
  n[195] !== Un ||
  n[196] !== R ||
  n[197] !== z ||
  n[198] !== cr ||
  n[199] !== Ae ||
  n[200] !== Hn
    ? ((Nr = Un
        ? (0, Z.jsx)(lt, {
            enabled: Ae || O != null,
            placement: ke === `overlay` ? ge(`docx`) : void 0,
            downloadControl: yr,
            downloadPending: Oe,
            onClose: oe,
            onDownload:
              De && P != null
                ? () => {
                    P();
                  }
                : void 0,
            onShare: de,
            tabId: R,
            title: pn(z),
            actions:
              x ??
              (we === "default" && !De
                ? _r
                : (0, Z.jsx)(t, {
                    fileName: z,
                    libraryBreadcrumb: or,
                    tooltipBreadcrumb: cr,
                    title: pn(z),
                    children: ir(null),
                  })),
            controls: {
              editingControls: null,
              annotationControl: B
                ? null
                : (0, Z.jsx)(Le, {
                    label: Me.formatMessage({
                      id: `artifactViewer.requestEdits`,
                      defaultMessage: `Request edits`,
                      description: `Button label for requesting edits to an artifact`,
                    }),
                    pressed: He,
                    disabled: J,
                    size: `default`,
                    variant: `annotation`,
                    onClick: () => {
                      Y() || Ue(en);
                    },
                    children: (0, Z.jsx)(Je, { active: He }),
                  }),
              commentsControl: null,
              zoomControl: (0, Z.jsx)(T, {
                triggerTestId: `docx-preview-zoom-trigger`,
                zoomPercent: Hn,
                onZoomPercentChange: Vn,
                fitOption: { selected: Rn, onSelect: Ln },
              }),
              navigationControl: null,
              supplementalActions:
                C != null || (Ne && U.hasRedlines) || y != null || b != null
                  ? (0, Z.jsxs)(Z.Fragment, {
                      children: [C, Ne ? xr : null, y, b],
                    })
                  : null,
            },
          })
        : m),
      (n[167] = He),
      (n[168] = J),
      (n[169] = we),
      (n[170] = U.hasRedlines),
      (n[171] = B),
      (n[172] = De),
      (n[173] = yr),
      (n[174] = Oe),
      (n[175] = m),
      (n[176] = Ln),
      (n[177] = ke),
      (n[178] = y),
      (n[179] = b),
      (n[180] = x),
      (n[181] = C),
      (n[182] = Me),
      (n[183] = Y),
      (n[184] = Rn),
      (n[185] = or),
      (n[186] = O),
      (n[187] = Ne),
      (n[188] = oe),
      (n[189] = P),
      (n[190] = de),
      (n[191] = _r),
      (n[192] = xr),
      (n[193] = ir),
      (n[194] = Vn),
      (n[195] = Un),
      (n[196] = R),
      (n[197] = z),
      (n[198] = cr),
      (n[199] = Ae),
      (n[200] = Hn),
      (n[201] = Nr))
    : (Nr = n[201]);
  let Pr;
  n[202] === Lt
    ? (Pr = n[203])
    : ((Pr = ht(Lt, `docx`)), (n[202] = Lt), (n[203] = Pr));
  let Fr = [Pt, Ft].map((e) => {
      let t = e !== Pt || !$;
      return (0, Z.jsx)(
        `div`,
        {
          ref: e === kt ? At : Mt,
          "aria-hidden": t,
          "aria-label": z,
          className: l(wn, `absolute inset-0`, t && `invisible`),
          "data-testid": e === Pt ? `docx-preview-panel` : void 0,
          inert: t,
          style: { ...Vt, paddingInlineEnd: In || void 0 },
        },
        e === kt ? `redlines` : `clean`,
      );
    }),
    Ir;
  n[204] !== ke ||
  n[205] !== zn ||
  n[206] !== Bn ||
  n[207] !== Pr ||
  n[208] !== Fr
    ? ((Ir = (0, Z.jsxs)(`div`, {
        ref: Bn,
        className: `relative min-h-0 flex-1`,
        "data-viewer-header-placement": ke,
        style: zn,
        children: [Pr, Fr],
      })),
      (n[204] = ke),
      (n[205] = zn),
      (n[206] = Bn),
      (n[207] = Pr),
      (n[208] = Fr),
      (n[209] = Ir))
    : (Ir = n[209]);
  let Lr;
  n[210] !== jr ||
  n[211] !== ve ||
  n[212] !== Mr ||
  n[213] !== Nr ||
  n[214] !== Ir
    ? ((Lr = (0, Z.jsx)(jr, {
        headerPlacement: Mr,
        renderLayout: ve,
        header: Nr,
        content: Ir,
      })),
      (n[210] = jr),
      (n[211] = ve),
      (n[212] = Mr),
      (n[213] = Nr),
      (n[214] = Ir),
      (n[215] = Lr))
    : (Lr = n[215]);
  let Rr;
  n[216] !== H ||
  n[217] !== He ||
  n[218] !== Xn ||
  n[219] !== s ||
  n[220] !== J ||
  n[221] !== K ||
  n[222] !== B ||
  n[223] !== An ||
  n[224] !== _ ||
  n[225] !== D ||
  n[226] !== Me ||
  n[227] !== Y ||
  n[228] !== $ ||
  n[229] !== Fn ||
  n[230] !== dn ||
  n[231] !== k ||
  n[232] !== I ||
  n[233] !== Rt ||
  n[234] !== L ||
  n[235] !== Se ||
  n[236] !== V ||
  n[237] !== Dn ||
  n[238] !== G ||
  n[239] !== z ||
  n[240] !== W ||
  n[241] !== Hn
    ? ((Rr =
        $ && !B
          ? Rt.map((e, t) => {
              let n = t + 1;
              return (0, Cn.createPortal)(
                (0, Z.jsx)(zt, {
                  ref: (e) => {
                    Xn.onPageHandleChange(n, e);
                  },
                  annotationBatchingEnabled: H,
                  requestEditsEnabled: Se,
                  annotationSourcePath: s,
                  comments: An,
                  conversationId: K,
                  getOriginatingTurn: _,
                  isCommentMode: He,
                  editingDisabled: J,
                  nextCommentNumber: Fn,
                  onCommentsChange: Dn,
                  onStarted: () => {
                    Se && !Y() && Ue(!0);
                  },
                  onSendBatch: () => {
                    Y() ||
                      Re(
                        V,
                        Me,
                        { conversationId: K, hostId: D, path: L },
                        k,
                        dn,
                      );
                  },
                  onFocusAnnotation: Xn.onFocusAnnotation,
                  onInteractionChange: (e) => Xe(n, e),
                  originatingTurn: I,
                  pageCount: W,
                  pageNumber: n,
                  pageSize: bn(e, Hn),
                  path: L,
                  threadId: G,
                  title: z,
                  zoomScale: Hn / 100,
                }),
                e,
                `${L}:${n}:browse`,
              );
            })
          : null),
      (n[216] = H),
      (n[217] = He),
      (n[218] = Xn),
      (n[219] = s),
      (n[220] = J),
      (n[221] = K),
      (n[222] = B),
      (n[223] = An),
      (n[224] = _),
      (n[225] = D),
      (n[226] = Me),
      (n[227] = Y),
      (n[228] = $),
      (n[229] = Fn),
      (n[230] = dn),
      (n[231] = k),
      (n[232] = I),
      (n[233] = Rt),
      (n[234] = L),
      (n[235] = Se),
      (n[236] = V),
      (n[237] = Dn),
      (n[238] = G),
      (n[239] = z),
      (n[240] = W),
      (n[241] = Hn),
      (n[242] = Rr))
    : (Rr = n[242]);
  let zr;
  n[243] !== Er ||
  n[244] !== Dr ||
  n[245] !== Or ||
  n[246] !== kr ||
  n[247] !== Ar ||
  n[248] !== Lr ||
  n[249] !== Rr
    ? ((zr = (0, Z.jsxs)(`section`, {
        className: `relative flex h-full min-h-0 flex-col bg-background-artifact-preview`,
        children: [Er, Dr, Or, kr, Ar, Lr, Rr],
      })),
      (n[243] = Er),
      (n[244] = Dr),
      (n[245] = Or),
      (n[246] = kr),
      (n[247] = Ar),
      (n[248] = Lr),
      (n[249] = Rr),
      (n[250] = zr))
    : (zr = n[250]);
  let Br;
  if (
    n[251] !== Sr ||
    n[252] !== Cr.document ||
    n[253] !== wr ||
    n[254] !== Tr ||
    n[255] !== zr
  ) {
    let e = (0, Z.jsx)(Sr, {
      contentSelector: `[data-testid='docx-preview-panel']`,
      message: Cr.document,
      onDismiss: wr,
      open: Tr,
      children: zr,
    });
    ((Br = (0, Z.jsx)(ze, { children: e })),
      (n[251] = Sr),
      (n[252] = Cr.document),
      (n[253] = wr),
      (n[254] = Tr),
      (n[255] = zr),
      (n[256] = Br));
  } else Br = n[256];
  return Br;
}
function en(e) {
  return !e;
}
function tn(e) {
  return !e;
}
function nn(e) {
  let t = Pt(e);
  return t == null ? [] : [{ id: Rt(e), pageNumber: t }];
}
function rn(e) {
  return [Rt(e), e];
}
function an() {
  return new Set();
}
function on(e) {
  let t = (0, Sn.c)(21),
    {
      bytes: n,
      enabled: r,
      onImportError: i,
      onPagesRendered: a,
      renderer: o,
      renderChanges: s,
    } = e,
    c = r === void 0 || r,
    l = (0, X.useRef)(null),
    u = (0, X.useRef)(null),
    d = (0, X.useRef)(0),
    ee = (0, X.useRef)(!1),
    [f, te] = (0, X.useState)(o == null ? `error` : `loading`),
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = []), (t[0] = p))
    : (p = t[0]);
  let [m, h] = (0, X.useState)(p),
    [g, _] = (0, X.useState)(!1),
    [v, y] = (0, X.useState)(0),
    ne;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = () => {
        let e = l.current,
          t = u.current;
        e != null &&
          t != null &&
          (Y({ bodyContainer: e, styleContainer: t }), h([]), y(0));
      }),
      (t[1] = ne))
    : (ne = t[1]);
  let b = ne,
    x;
  t[2] !== n ||
  t[3] !== c ||
  t[4] !== i ||
  t[5] !== a ||
  t[6] !== s ||
  t[7] !== o
    ? ((x = () => {
        let e = l.current,
          t = u.current;
        if (!c || e == null || t == null || ee.current) return;
        if (((ee.current = !0), b(), o == null)) {
          (te(`error`), i?.());
          return;
        }
        let r = d.current + 1;
        ((d.current = r),
          te(`loading`),
          cn({
            bytes: n,
            bodyContainer: e,
            renderer: o,
            renderChanges: s,
            styleContainer: t,
          }).then((n) => {
            if (d.current !== r) return;
            if (n == null) {
              (Y({ bodyContainer: e, styleContainer: t }), te(`error`), i?.());
              return;
            }
            let o = _n(e);
            (_(n),
              h(o),
              y(Math.max(o.length, 1)),
              te(`ready`),
              (s || !n) && a(e));
          }));
      }),
      (t[2] = n),
      (t[3] = c),
      (t[4] = i),
      (t[5] = a),
      (t[6] = s),
      (t[7] = o),
      (t[8] = x))
    : (x = t[8]);
  let S = x,
    C;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => {
        ((d.current += 1), (ee.current = !1), b());
      }),
      (t[9] = C))
    : (C = t[9]);
  let w = C,
    re;
  t[10] === S
    ? (re = t[11])
    : ((re = (e) => {
        if (e == null) {
          (w(), (l.current = null));
          return;
        }
        ((l.current = e), S());
      }),
      (t[10] = S),
      (t[11] = re));
  let ie = re,
    T;
  t[12] === S
    ? (T = t[13])
    : ((T = (e) => {
        if (e == null) {
          (w(), (u.current = null));
          return;
        }
        ((u.current = e), S());
      }),
      (t[12] = S),
      (t[13] = T));
  let E = T,
    D;
  return (
    t[14] !== g ||
    t[15] !== f ||
    t[16] !== m ||
    t[17] !== ie ||
    t[18] !== E ||
    t[19] !== v
      ? ((D = {
          bodyContainerElementRef: l,
          bodyContainerRef: ie,
          hasRedlines: g,
          loadState: f,
          pageElements: m,
          styleContainerRef: E,
          totalPages: v,
        }),
        (t[14] = g),
        (t[15] = f),
        (t[16] = m),
        (t[17] = ie),
        (t[18] = E),
        (t[19] = v),
        (t[20] = D))
      : (D = t[20]),
    D
  );
}
function sn(e, t, n, r, i) {
  let a = (0, X.useRef)(null),
    o = (0, X.useRef)(null),
    [c, l] = (0, X.useState)(null),
    [u, d] = (0, X.useState)({ kind: `fit-width` }),
    ee =
      u.kind === `fit-width`
        ? mn({
            bodyContainer: e.current,
            bodyContainerWidth: c,
            endViewportInset: t,
            thumbnailRailSafeInset: n,
            zoomPercent: En,
          })
        : null,
    f = u.kind === `fit-width` ? (ee ?? r) : u.zoomPercent,
    te = s((r) => {
      let a = Math.floor(e.current?.clientWidth || r.contentRect.width),
        o = mn({
          bodyContainer: e.current,
          bodyContainerWidth: a,
          endViewportInset: t,
          thumbnailRailSafeInset: n,
          zoomPercent: f,
        });
      (o != null && i(o), l((e) => (e === a ? e : a)));
    }),
    p = M(() => {
      a.current = null;
    }),
    m = (e) => {
      d({ kind: `percentage`, zoomPercent: yt(e) });
    },
    h = () => {
      let r = u.kind === `fit-width` ? null : yn(e.current);
      mn({
        bodyContainer: e.current,
        bodyContainerWidth: c,
        endViewportInset: t,
        thumbnailRailSafeInset: n,
        zoomPercent: f,
      }) != null &&
        (d({ kind: `fit-width` }),
        r != null &&
          window.requestAnimationFrame(() => {
            r.scrollIntoView({ block: `center`, inline: `center` });
          }));
    },
    g = M((e) => {
      e.ctrlKey &&
        (e.preventDefault(),
        d((t) => ({
          kind: `percentage`,
          zoomPercent: vt(
            t.kind === `percentage` ? t.zoomPercent : f,
            e.deltaY,
          ),
        })));
    }),
    _ = M((e) => {
      if (e.touches.length !== 2) {
        p();
        return;
      }
      e.preventDefault();
      let t = e.touches.item(0),
        n = e.touches.item(1);
      t != null &&
        n != null &&
        (a.current = {
          distance: _t(t.clientX, t.clientY, n.clientX, n.clientY),
          zoomPercent: f,
        });
    }),
    v = M((e) => {
      let t = a.current;
      if (e.touches.length !== 2 || t == null) return;
      e.preventDefault();
      let n = e.touches.item(0),
        r = e.touches.item(1);
      if (n == null || r == null) return;
      let i = _t(n.clientX, n.clientY, r.clientX, r.clientY);
      i <= 0 ||
        t.distance <= 0 ||
        d({
          kind: `percentage`,
          zoomPercent: xt({
            initialDistance: t.distance,
            initialZoomPercent: t.zoomPercent,
            nextDistance: i,
          }),
        });
    }),
    y = (0, X.useCallback)(
      (e) => {
        let t = o.current;
        t !== e &&
          (t != null &&
            (t.removeEventListener(`touchcancel`, p, !0),
            t.removeEventListener(`touchend`, p, !0),
            t.removeEventListener(`touchmove`, v, !0),
            t.removeEventListener(`touchstart`, _, !0),
            t.removeEventListener(`wheel`, g, !0)),
          (o.current = e),
          te(e),
          e != null &&
            (e.addEventListener(`touchcancel`, p, !0),
            e.addEventListener(`touchend`, p, !0),
            e.addEventListener(`touchmove`, v, { capture: !0, passive: !1 }),
            e.addEventListener(`touchstart`, _, { capture: !0, passive: !1 }),
            e.addEventListener(`wheel`, g, { capture: !0, passive: !1 })));
      },
      [p, v, _, g, te],
    );
  return {
    fitEndInset: u.kind === `fit-width` ? t : 0,
    fitToWidth: h,
    isZoomToFitSelected: u.kind === `fit-width`,
    previewStyle: { "--codex-docx-preview-zoom": `${f / 100}` },
    resizeRef: y,
    setZoomPercent: m,
    zoomPercent: f,
  };
}
async function cn({
  bytes: e,
  bodyContainer: t,
  renderer: n,
  renderChanges: r,
  styleContainer: i,
}) {
  try {
    let a = { ...kn, renderChanges: r },
      o = await n.parseAsync(e, a);
    if (ln(o)) return null;
    let s = Yt(o);
    return (await n.renderDocument(o, t, i, a), fn(t), s);
  } catch {
    return null;
  }
}
function ln(e) {
  return (
    !dn(e) ||
    !Array.isArray(e.parts) ||
    e.parts.some((e) => !dn(e) || An.some((t) => J(e[t])))
  );
}
function J(e) {
  return Array.isArray(e)
    ? e.some(J)
    : dn(e)
      ? e.type === `symbol`
        ? !un(e.char)
        : J(e.children)
      : !1;
}
function un(e) {
  if (typeof e != `string` || !/^[\da-f]{1,6}$/i.test(e)) return !1;
  let t = Number.parseInt(e, 16);
  return t <= 1114111 && (t < 55296 || t > 57343);
}
function dn(e) {
  return typeof e == `object` && !!e;
}
function fn(e) {
  for (let t of e.querySelectorAll(`a[href]`)) {
    let e = t.getAttribute(`href`);
    if (e != null) {
      try {
        let t = new URL(e, window.location.href).protocol;
        if (t === `http:` || t === `https:`) continue;
      } catch {}
      t.removeAttribute(`href`);
    }
  }
}
function Y({ bodyContainer: e, styleContainer: t }) {
  (e.replaceChildren(), t.replaceChildren());
}
function pn(e) {
  return e.replace(/\.docx$/i, ``);
}
function mn({
  bodyContainer: e,
  bodyContainerWidth: t,
  endViewportInset: n,
  thumbnailRailSafeInset: r,
  zoomPercent: i,
}) {
  if (e == null) return null;
  let a = e.querySelector(On);
  if (a == null) return null;
  let o = a.parentElement ?? e,
    s = o === e ? 0 : hn(o),
    c = n + r + s,
    l = Math.max(1, (e.clientWidth || t || o.clientWidth) - c),
    u = Number.parseFloat(window.getComputedStyle(a).width),
    d =
      u > 0 ? u : a.getBoundingClientRect().width / Math.max(i / 100, 2 ** -52);
  return !Number.isFinite(d) || d <= 0
    ? null
    : Math.min(100, yt(Math.round((l / d) * 100)));
}
function hn(e) {
  return Math.max(gn(window.getComputedStyle(e)), gn(e.style));
}
function gn(e) {
  let t = Number.parseFloat(e.paddingInlineStart),
    n = Number.parseFloat(e.paddingInlineEnd),
    r = (Number.isFinite(t) ? t : 0) + (Number.isFinite(n) ? n : 0),
    i = Number.parseFloat(e.paddingLeft),
    a = Number.parseFloat(e.paddingRight),
    o = (Number.isFinite(i) ? i : 0) + (Number.isFinite(a) ? a : 0),
    s = e.paddingInline
      .split(` `)
      .map((e) => Number.parseFloat(e))
      .filter(Number.isFinite),
    c = s.length === 1 ? s[0] * 2 : (s[0] ?? 0) + (s[1] ?? 0);
  return Math.max(r, o, c);
}
function _n(e) {
  return Array.from(e.querySelectorAll(On));
}
function vn(e, t, n, r) {
  if (!Number.isInteger(t) || t < 1) return !1;
  let i = _n(e)[t - 1];
  if (i == null) return !1;
  n.current != null &&
    (window.cancelAnimationFrame(n.current), (n.current = null));
  let a = Dn,
    o = () => {
      let t = e.getBoundingClientRect(),
        s = i.getBoundingClientRect(),
        c = e.scrollTop + (s.top - t.top) / Math.max(r, 2 ** -52);
      if ((e.scrollTo({ top: c }), --a, a > 0)) {
        n.current = window.requestAnimationFrame(o);
        return;
      }
      n.current = null;
    };
  return ((n.current = window.requestAnimationFrame(o)), !0);
}
function yn(e) {
  if (e == null) return null;
  let t = _n(e);
  if (t.length === 0) return null;
  let n = e.getBoundingClientRect(),
    r = n.top + n.height / 2,
    i = t[0],
    a = 1 / 0;
  for (let e of t) {
    let t = e.getBoundingClientRect(),
      n = t.top + t.height / 2,
      o = Math.abs(n - r);
    o < a && ((i = e), (a = o));
  }
  return i;
}
function bn(e, t) {
  let n = window.getComputedStyle(e),
    r = Number.parseFloat(n.width),
    i = Number.parseFloat(n.height),
    a = e.getBoundingClientRect(),
    o = Math.max(t / 100, 2 ** -52);
  return {
    height: Number.isFinite(i) && i > 0 ? i : a.height / o,
    width: Number.isFinite(r) && r > 0 ? r : a.width / o,
  };
}
function xn(e, t) {
  return (
    d(e) &&
    e.localArtifactAnnotationContext?.artifactKind === `document` &&
    e.localArtifactAnnotationContext.path === t
  );
}
var Sn, X, Cn, Z, Q, wn, Tn, En, Dn, On, kn, An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    ((Sn = P()),
      Ne(),
      Ge(),
      Ie(),
      S(),
      oe(),
      I(),
      (X = O()),
      (Cn = _()),
      m(),
      ae(),
      ot(),
      Xe(),
      ct(),
      qe(),
      R(),
      me(),
      g(),
      L(),
      Se(),
      C(),
      h(),
      c(),
      D(),
      a(),
      Ze(),
      $e(),
      He(),
      We(),
      F(),
      Ue(),
      et(),
      nt(),
      ut(),
      pt(),
      Ct(),
      gt(),
      bt(),
      Wt(),
      W(),
      Jt(),
      Qt(),
      rt(),
      _e(),
      St(),
      U(),
      (Z = k()),
      n(),
      (Q = `codex-docx-preview`),
      (wn = `h-full min-h-0 overflow-auto bg-background-artifact-preview overscroll-contain`),
      (Tn = `
  .${Q}-wrapper {
    min-height: 100%;
    display: flex;
    flex-flow: column;
    align-items: center;
    gap: 0.875rem;
    padding: calc(var(--spacing) * 24) 1.5rem 1.5rem;
    background: var(--color-background-artifact-preview) !important;
  }

  [data-viewer-header-placement="inline"] .${Q}-wrapper {
    padding-top: calc(var(--spacing) * 6);
  }

  .${Q}-wrapper > section.${Q} {
    margin: 0 !important;
    border: 1px solid var(--color-border);
    background: white !important;
    box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.05);
    transform-origin: top center;
    border-radius: 0;
    zoom: var(--codex-docx-preview-zoom, 1);
    position: relative;
    overflow: hidden;
  }

  /* Preserve document text colors instead of the app's dark-mode selection foreground. */
  .${Q}::selection,
  .${Q} ::selection {
    color: currentColor;
  }

  .${Q} ins {
    background: var(--color-codex-diff-added);
    text-decoration: underline;
  }

  .${Q} del {
    background: var(--color-codex-diff-deleted);
    text-decoration: line-through;
  }

  :root:where(
    [data-codex-window-type="browser"],
    [data-codex-window-type="chrome-extension"],
    [data-codex-window-type="electron"]
  ) .${Q}-wrapper > section.${Q} {
    border-color: transparent;
    box-shadow: var(--elevation-prominent);
  }

  .${Q} [data-paged-annotation-ask-for-edit="true"],
  .${Q} [data-paged-annotation-ask-for-edit="true"] * {
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro", "Segoe UI", sans-serif !important;
    font-size: 12px !important;
    letter-spacing: -0.3px !important;
    line-height: 18px !important;
    white-space: nowrap !important;
  }

  .${Q} [data-paged-annotation-ask-for-edit-label="true"] {
    font-weight: 400 !important;
  }

  .${Q} [data-paged-annotation-ask-for-edit-shortcut="true"] {
    font-weight: 500 !important;
  }
`),
      (En = 75),
      (Dn = 12),
      (On = `section.${Q}`),
      (kn = { className: Q, renderAltChunks: !1, useBase64URL: !0 }),
      (An = [`body`, `rootElement`, `notes`, `comments`]),
      (jn = v(
        () =>
          import(`./docx-preview-8513c2dacad2.js`).then(
            (e) => e,
            () => null,
          ),
        __vite__mapDeps([0, 1]),
        import.meta.url,
      )),
      (Mn = i({
        showRedlines: {
          id: `artifactTab.docx.showRedlines`,
          defaultMessage: `Show redlines`,
          description: `Tooltip and accessible label for toggling tracked insertions and deletions in a Word document preview`,
        },
        hideRedlines: {
          id: `artifactTab.docx.hideRedlines`,
          defaultMessage: `Hide redlines`,
          description: `Tooltip for hiding tracked insertions and deletions to show the clean version of a Word document preview`,
        },
      })));
  }))();
}
Nn();
export { $t as DocxPreviewPanel };
//# sourceMappingURL=docx-preview-panel-3940251494b3.js.map
