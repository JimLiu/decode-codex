const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-image-upload-reminder-dialog-1e3630587f7a.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./chatgpt-image-upload-reminder-dialog-3bb0eac7b2df.js",
      "./library-file-picker-dialog-c52d3baa076d.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-547a6c7b4fb3.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $un as r,
  D7 as i,
  FE as a,
  GJt as o,
  Go as s,
  H9 as c,
  HMt as l,
  Hcn as u,
  Ho as d,
  Hpt as f,
  IE as p,
  IKt as m,
  J7 as h,
  Jo as g,
  KJt as _,
  Ko as v,
  LE as y,
  ME as b,
  Nin as x,
  OS as S,
  Oin as C,
  PE as w,
  Q3 as ee,
  QT as T,
  Qun as te,
  RE as ne,
  RKt as re,
  Rin as ie,
  T3 as ae,
  TE as oe,
  Ucn as E,
  Uo as se,
  V0t as ce,
  Vo as le,
  Vpt as ue,
  Wo as D,
  XT as de,
  Xo as O,
  Yo as fe,
  ZRt as pe,
  _7t as k,
  _tt as me,
  c6 as he,
  cC as ge,
  cdn as A,
  cfn as j,
  cft as _e,
  d6 as ve,
  dtn as M,
  dw as ye,
  eln as N,
  f7t as be,
  fXt as xe,
  ftn as Se,
  ift as Ce,
  ikt as we,
  kAt as Te,
  kS as Ee,
  ldn as De,
  lkt as P,
  m7t as Oe,
  mkt as ke,
  nMt as F,
  oC as I,
  oMt as L,
  oft as Ae,
  pC as je,
  qMt as Me,
  qo as R,
  s7 as Ne,
  sfn as z,
  sft as Pe,
  uw as Fe,
  vYt as Ie,
  vtt as B,
  wE as Le,
  y7t as V,
} from "./app-shared-122c56612a72.js";
import {
  Akn as Re,
  Ddn as ze,
  Dln as Be,
  Edn as Ve,
  Eln as H,
  GTn as U,
  HTn as He,
  Jf as Ue,
  Jon as W,
  Kbn as We,
  MAn as Ge,
  Qpn as G,
  RTn as K,
  STn as q,
  Tbn as Ke,
  Tdn as qe,
  Ubn as Je,
  VTn as Ye,
  Vbn as Xe,
  Wxn as Ze,
  Yf as Qe,
  Yon as $e,
  _dn as et,
  aTn as tt,
  afn as nt,
  bdn as rt,
  dTn as it,
  emn as at,
  fmn as ot,
  gdn as st,
  hmn as ct,
  iIn as lt,
  jAn as ut,
  jfn as dt,
  kTn as ft,
  lfn as pt,
  mln as mt,
  mmn as ht,
  nTn as gt,
  nfn as _t,
  oIn as vt,
  ofn as yt,
  oln as bt,
  sfn as xt,
  sln as St,
  uNt as Ct,
  uTn as wt,
  ufn as Tt,
  vln as Et,
  yNt as Dt,
  yTn as Ot,
  ydn as kt,
  zTn as At,
} from "./app-initial-69cd8dbddec5.js";
import {
  $t as jt,
  Fn as Mt,
  Pn as Nt,
  Qt as Pt,
  an as Ft,
  cn as It,
  dy as Lt,
  fy as Rt,
  ln as zt,
  on as Bt,
  sn as Vt,
  uy as Ht,
} from "./app-primary-1a9a7a89414a.js";
import { n as Ut, r as Wt, t as Gt } from "./recent-uploads-98b9e88d43ac.js";
function Kt(e, t, r, i, a, o) {
  let s = r.questions[i],
    c = a[i],
    l = c.selectedOptions.length || c.files.length,
    u = c.customText.trim().length > 0,
    d = t === `answer_started`;
  n(e, Ft, {
    actionType: qt[t],
    conversationId: o,
    messageId: r.messageId,
    questionIndex: F(i),
    questionCount: F(r.questions.length),
    questionType: Yt[s.inputKind === `free_text` ? `free_text` : s.type],
    hasAnswer: d ? void 0 : l > 0 || u,
    selectedCount: d ? void 0 : F(l),
    hasCustomAnswer: d ? void 0 : u,
    isImagegen: !0,
    inputKind: Jt[s.inputKind],
    answeredQuestionCount:
      t === `submit` || t === `dismiss`
        ? F(
            a.filter(
              (e) =>
                e.selectedOptions.length > 0 ||
                e.files.length > 0 ||
                e.customText.trim().length > 0,
            ).length,
          )
        : void 0,
  });
}
var qt, Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    (zt(),
      L(),
      pe(),
      (qt = {
        shown: Bt.CHATGPT_ASK_USER_INPUT_V2_ACTION_TYPE_SHOWN,
        step_viewed: Bt.CHATGPT_ASK_USER_INPUT_V2_ACTION_TYPE_STEP_VIEWED,
        step_completed: Bt.CHATGPT_ASK_USER_INPUT_V2_ACTION_TYPE_STEP_COMPLETED,
        skip: Bt.CHATGPT_ASK_USER_INPUT_V2_ACTION_TYPE_SKIPPED,
        dismiss: Bt.CHATGPT_ASK_USER_INPUT_V2_ACTION_TYPE_DISMISSED,
        submit: Bt.CHATGPT_ASK_USER_INPUT_V2_ACTION_TYPE_SUBMITTED,
        answer_started: Bt.CHATGPT_ASK_USER_INPUT_V2_ACTION_TYPE_ANSWER_STARTED,
      }),
      (Jt = {
        text: Vt.CHATGPT_ASK_USER_INPUT_V2_INPUT_KIND_TEXT,
        free_text: Vt.CHATGPT_ASK_USER_INPUT_V2_INPUT_KIND_FREE_TEXT,
        visual: Vt.CHATGPT_ASK_USER_INPUT_V2_INPUT_KIND_VISUAL,
        upload: Vt.CHATGPT_ASK_USER_INPUT_V2_INPUT_KIND_UPLOAD,
      }),
      (Yt = {
        single_select: It.CHATGPT_ASK_USER_INPUT_V2_QUESTION_TYPE_SINGLE_SELECT,
        multi_select: It.CHATGPT_ASK_USER_INPUT_V2_QUESTION_TYPE_MULTI_SELECT,
        free_text: It.CHATGPT_ASK_USER_INPUT_V2_QUESTION_TYPE_FREE_TEXT,
      }));
  }))();
}
function Zt(e) {
  let t = (0, en.c)(23),
    { disabled: n, onOpenFilePicker: r, onOpenLibrary: i } = e,
    a = ie(),
    o = Et(),
    [s, l] = (0, tn.useState)(!1),
    u;
  t[0] === a
    ? (u = t[1])
    : ((u = a.formatMessage({
        id: `imagegen.request.freeTextAttachments.add`,
        defaultMessage: `Add photos and files`,
        description: `Accessible label for the optional attachment menu beside a free-text ImageGen questionnaire answer. Opens device upload and, when available, Library selection.`,
      })),
      (t[0] = a),
      (t[1] = u));
  let d = u,
    f = s && !n,
    p = s && !n,
    m;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, J.jsx)(h, {})), (t[2] = m))
    : (m = t[2]);
  let g;
  t[3] !== d || t[4] !== n
    ? ((g = (0, J.jsx)(b, {
        type: `button`,
        color: `ghost`,
        size: `iconCircle`,
        disabled: n,
        "aria-label": d,
        children: m,
      })),
      (t[3] = d),
      (t[4] = n),
      (t[5] = g))
    : (g = t[5]);
  let _;
  t[6] !== d || t[7] !== p || t[8] !== g
    ? ((_ = (0, J.jsx)(de, {
        cloneCustomTrigger: !0,
        tooltipContent: d,
        triggerPopupOpen: p,
        children: g,
      })),
      (t[6] = d),
      (t[7] = p),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, J.jsx)(Ne, {})), (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, J.jsx)(x, {
        id: `imagegen.request.freeTextAttachments.upload`,
        defaultMessage: `Upload photos & files`,
        description: `Menu item to choose photos or documents from the device as references for a free-text ImageGen questionnaire answer`,
      })),
      (t[11] = y))
    : (y = t[11]);
  let S;
  t[12] === r
    ? (S = t[13])
    : ((S = (0, J.jsx)(ge.Item, { leftIcon: v, onSelect: r, children: y })),
      (t[12] = r),
      (t[13] = S));
  let C;
  t[14] !== o || t[15] !== i
    ? ((C =
        i == null
          ? null
          : (0, J.jsx)(ge.Item, {
              leftIcon: o ? (0, J.jsx)(c, {}) : (0, J.jsx)(ae, {}),
              onSelect: i,
              children: o
                ? (0, J.jsx)(x, {
                    id: `imagegen.request.freeTextAttachments.library.space`,
                    defaultMessage: `Add from Space`,
                    description: `Menu item to choose existing Space files as references for a free-text ImageGen questionnaire answer. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  })
                : (0, J.jsx)(x, {
                    id: `imagegen.request.freeTextAttachments.library`,
                    defaultMessage: `Add from Library`,
                    description: `Menu item to choose existing Library files as references for a free-text ImageGen questionnaire answer`,
                  }),
            })),
      (t[14] = o),
      (t[15] = i),
      (t[16] = C))
    : (C = t[16]);
  let w;
  return (
    t[17] !== n || t[18] !== C || t[19] !== f || t[20] !== _ || t[21] !== S
      ? ((w = (0, J.jsxs)(I, {
          disabled: n,
          open: f,
          onOpenChange: l,
          side: `top`,
          align: `start`,
          onEscapeKeyDown: Qt,
          triggerButton: _,
          children: [S, C],
        })),
        (t[17] = n),
        (t[18] = C),
        (t[19] = f),
        (t[20] = _),
        (t[21] = S),
        (t[22] = w))
      : (w = t[22]),
    w
  );
}
function Qt(e) {
  return e.stopPropagation();
}
function $t(e) {
  let t = (0, en.c)(11),
    { uploads: n, disabled: r, onRemove: i } = e,
    a = ie();
  if (n.length === 0) return null;
  let o;
  if (t[0] !== r || t[1] !== a || t[2] !== i || t[3] !== n) {
    let e;
    (t[5] !== r || t[6] !== a || t[7] !== i
      ? ((e = (e) => {
          let t = (0, J.jsx)(Fe, {
            fileName: e.name,
            mimeType: e.mimeType ?? void 0,
          });
          return (
            e.status === `uploading`
              ? (t = (0, J.jsx)(S, { percent: e.progress }))
              : e.previewSrc != null &&
                (t = (0, J.jsx)(`img`, {
                  className: `size-full object-cover`,
                  src: e.previewSrc,
                  alt: ``,
                })),
            (0, J.jsx)(
              H,
              {
                filename: e.name,
                icon: (0, J.jsx)(Fe, {
                  fileName: e.name,
                  mimeType: e.mimeType ?? void 0,
                  size: 16,
                }),
                preview: t,
                onRemove: r ? void 0 : () => i(e.uploadId),
                removeAriaLabel: a.formatMessage(
                  {
                    id: `imagegen.request.freeTextAttachments.remove`,
                    defaultMessage: `Remove {name}`,
                    description: `Accessible label to remove an attached photo or document from a free-text ImageGen questionnaire answer. name is the attachment filename.`,
                  },
                  { name: e.name },
                ),
              },
              e.uploadId,
            )
          );
        }),
        (t[5] = r),
        (t[6] = a),
        (t[7] = i),
        (t[8] = e))
      : (e = t[8]),
      (o = n.map(e)),
      (t[0] = r),
      (t[1] = a),
      (t[2] = i),
      (t[3] = n),
      (t[4] = o));
  } else o = t[4];
  let s;
  return (
    t[9] === o
      ? (s = t[10])
      : ((s = (0, J.jsx)(`div`, {
          className: `flex gap-3 overflow-x-auto px-1 py-2`,
          children: o,
        })),
        (t[9] = o),
        (t[10] = s)),
    s
  );
}
var en, tn, J;
function nn() {
  return (nn = e(() => {
    ((en = z()),
      (tn = j()),
      C(),
      Be(),
      w(),
      je(),
      B(),
      Ee(),
      T(),
      ye(),
      mt(),
      (J = N()));
  }))();
}
function rn(e) {
  let t = (0, on.c)(21),
    { children: n, ariaLabel: r } = e,
    i = ie(),
    a = Se(),
    o = (0, sn.useRef)(null),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { start: !1, end: !1 }), (t[0] = s))
    : (s = t[0]);
  let [c, l] = (0, sn.useState)(s),
    u;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = function (e) {
        let t = e.getBoundingClientRect(),
          n = e.firstElementChild?.getBoundingClientRect(),
          r = e.lastElementChild?.getBoundingClientRect(),
          i = {
            start: n != null && n.left < t.left - 1,
            end: r != null && r.right > t.right + 1,
          };
        l((e) => (e.start === i.start && e.end === i.end ? e : i));
      }),
      (t[1] = u))
    : (u = t[1]);
  let d = u,
    f;
  t[2] === a
    ? (f = t[3])
    : ((f = function (e) {
        let t = o.current;
        t?.scrollBy({
          left: e * Math.max(1, t.clientWidth - 64),
          behavior: a ? `instant` : `smooth`,
        });
      }),
      (t[2] = a),
      (t[3] = f));
  let p = f,
    m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (e) => {
        if (((o.current = e), e == null)) return;
        let t = () => d(e);
        t();
        let n = new ResizeObserver(t);
        n.observe(e);
        let r = new MutationObserver(t);
        return (
          r.observe(e, { childList: !0 }),
          () => {
            (n.disconnect(), r.disconnect(), (o.current = null));
          }
        );
      }),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (e) => d(e.currentTarget)), (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] !== r || t[7] !== n
    ? ((g = (0, Y.jsx)(`div`, {
        ref: m,
        className: `-mx-2 -mt-1 hide-scrollbar flex touch-pan-x snap-x scroll-px-2 items-start gap-3 overflow-x-auto overscroll-x-contain px-2 pt-1 pb-1 motion-safe:scroll-smooth`,
        "aria-label": r,
        role: `group`,
        onScroll: h,
        children: n,
      })),
      (t[6] = r),
      (t[7] = n),
      (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] !== c.start || t[10] !== i || t[11] !== p
    ? ((_ = c.start
        ? (0, Y.jsx)(`button`, {
            type: `button`,
            className: `absolute start-2 top-16 z-10 flex size-8 -translate-y-1/2 cursor-interaction items-center justify-center rounded-full border border-strong bg-surface shadow-sm hover:bg-surface-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
            "aria-label": i.formatMessage({
              id: `imagegen.request.previousMedia`,
              defaultMessage: `Previous images`,
              description: `Scroll the ImageGen questionnaire media rail toward earlier photos and visual choices`,
            }),
            onClick: () => p(-1),
            children: (0, Y.jsx)(y, { asset: se }),
          })
        : null),
      (t[9] = c.start),
      (t[10] = i),
      (t[11] = p),
      (t[12] = _))
    : (_ = t[12]);
  let v;
  t[13] !== c.end || t[14] !== i || t[15] !== p
    ? ((v = c.end
        ? (0, Y.jsx)(`button`, {
            type: `button`,
            className: `absolute end-2 top-16 z-10 flex size-8 -translate-y-1/2 cursor-interaction items-center justify-center rounded-full border border-strong bg-surface shadow-sm hover:bg-surface-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
            "aria-label": i.formatMessage({
              id: `imagegen.request.nextMedia`,
              defaultMessage: `Next images`,
              description: `Scroll the ImageGen questionnaire media rail toward later photos and visual choices`,
            }),
            onClick: () => p(1),
            children: (0, Y.jsx)(y, { asset: le }),
          })
        : null),
      (t[13] = c.end),
      (t[14] = i),
      (t[15] = p),
      (t[16] = v))
    : (v = t[16]);
  let b;
  return (
    t[17] !== g || t[18] !== _ || t[19] !== v
      ? ((b = (0, Y.jsxs)(`div`, {
          className: `relative mt-3 flow-root`,
          children: [g, _, v],
        })),
        (t[17] = g),
        (t[18] = _),
        (t[19] = v),
        (t[20] = b))
      : (b = t[20]),
    b
  );
}
function an(e) {
  let t = (0, on.c)(26),
    {
      children: n,
      ariaLabel: r,
      selected: i,
      pending: o,
      disabled: c,
      autoFocus: l,
      onClick: d,
      caption: f,
    } = e,
    p = i && !o,
    m = !p && `hover:opacity-80`,
    h;
  t[0] === m
    ? (h = t[1])
    : ((h = u(
        `group relative flex w-32 shrink-0 cursor-interaction snap-start flex-col text-start select-none focus-visible:outline-none disabled:opacity-50`,
        m,
      )),
      (t[0] = m),
      (t[1] = h));
  let g = o || i,
    _ = o || void 0,
    v = p && `ring-2 ring-text ring-inset`,
    b;
  t[2] === v
    ? (b = t[3])
    : ((b = u(
        `relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:border after:border-default after:content-[''] group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-ring`,
        v,
      )),
      (t[2] = v),
      (t[3] = b));
  let S;
  t[4] === o
    ? (S = t[5])
    : ((S = o
        ? (0, Y.jsxs)(`span`, {
            className: `absolute inset-0 flex items-center justify-center bg-surface/70`,
            role: `status`,
            children: [
              (0, Y.jsx)(a, { as: `span`, className: `size-5` }),
              (0, Y.jsx)(`span`, {
                className: `sr-only`,
                children: (0, Y.jsx)(x, {
                  id: `imagegen.request.uploadingPhoto`,
                  defaultMessage: `Uploading photo`,
                  description: `Screen-reader status while a reference photo is uploading in the ImageGen questionnaire`,
                }),
              }),
            ],
          })
        : null),
      (t[4] = o),
      (t[5] = S));
  let C;
  t[6] === p
    ? (C = t[7])
    : ((C = p
        ? (0, Y.jsx)(`span`, {
            "aria-hidden": !0,
            className: `absolute end-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-primary-solid text-primary-solid`,
            children: (0, Y.jsx)(y, { asset: s }),
          })
        : null),
      (t[6] = p),
      (t[7] = C));
  let w;
  t[8] !== n || t[9] !== b || t[10] !== S || t[11] !== C
    ? ((w = (0, Y.jsxs)(`span`, { className: b, children: [n, S, C] })),
      (t[8] = n),
      (t[9] = b),
      (t[10] = S),
      (t[11] = C),
      (t[12] = w))
    : (w = t[12]);
  let ee;
  t[13] !== f || t[14] !== p
    ? ((ee =
        f == null
          ? null
          : (0, Y.jsx)(`span`, {
              className: u(
                `mt-2 w-full min-w-0 px-0.5 text-sm leading-5 wrap-break-word whitespace-normal text-default`,
                p && `font-medium`,
              ),
              children: f,
            })),
      (t[13] = f),
      (t[14] = p),
      (t[15] = ee))
    : (ee = t[15]);
  let T;
  return (
    t[16] !== r ||
    t[17] !== l ||
    t[18] !== c ||
    t[19] !== d ||
    t[20] !== ee ||
    t[21] !== h ||
    t[22] !== g ||
    t[23] !== _ ||
    t[24] !== w
      ? ((T = (0, Y.jsxs)(`button`, {
          className: h,
          type: `button`,
          "aria-label": r,
          "aria-pressed": g,
          "aria-busy": _,
          autoFocus: l,
          disabled: c,
          onClick: d,
          children: [w, ee],
        })),
        (t[16] = r),
        (t[17] = l),
        (t[18] = c),
        (t[19] = d),
        (t[20] = ee),
        (t[21] = h),
        (t[22] = g),
        (t[23] = _),
        (t[24] = w),
        (t[25] = T))
      : (T = t[25]),
    T
  );
}
var on, sn, Y;
function cn() {
  return (cn = e(() => {
    ((on = z()),
      v(),
      D(),
      d(),
      E(),
      M(),
      (sn = j()),
      C(),
      ne(),
      p(),
      (Y = N()));
  }))();
}
function ln(e) {
  let t = (0, vn.c)(128),
    {
      request: n,
      conversationId: r,
      uploadsByQuestionIndex: i,
      hasPendingUploads: a,
      uploadErrorContext: s,
      uploadDisabled: c,
      renderRecentPhotos: l,
      onBeforeOpenFilePicker: d,
      onOpenLibrary: f,
      onUploadFiles: p,
      onClearUploads: m,
      onRemoveUpload: h,
      onSubmit: _,
      onDismiss: v,
    } = e,
    S = a !== void 0 && a,
    C = c !== void 0 && c,
    w = Oe(o),
    T = ie(),
    te;
  t[0] === T
    ? (te = t[1])
    : ((te = T.formatMessage({
        id: `imagegen.request.previousQuestion`,
        defaultMessage: `Previous question`,
        description: `Return to the previous question in the ImageGen questionnaire`,
      })),
      (t[0] = T),
      (t[1] = te));
  let ne = te,
    re;
  t[2] === T
    ? (re = t[3])
    : ((re = T.formatMessage({
        id: `imagegen.request.nextQuestion`,
        defaultMessage: `Next question`,
        description: `Continue to the next question in the ImageGen questionnaire`,
      })),
      (t[2] = T),
      (t[3] = re));
  let ae = re,
    [oe, E] = (0, X.useState)(0),
    se;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = []), (t[4] = se))
    : (se = t[4]);
  let [ce, le] = (0, X.useState)(se),
    ue;
  t[5] === n.questions
    ? (ue = t[6])
    : ((ue = n.questions.map(Ht)), (t[5] = n.questions), (t[6] = ue));
  let D = ue,
    [O, pe] = (0, X.useState)(D);
  if (O.some((e, t) => e !== D[t]) || O.length !== D.length) {
    let e = O.flatMap((e, t) => (e === D[t] ? [] : [t]));
    (pe(D),
      e.length > 0 &&
        (le(
          ce.map((t, n) =>
            e.includes(n)
              ? {
                  selectedOptions: [],
                  selectedVisualAssetId: null,
                  customText: ``,
                }
              : t,
          ),
        ),
        E(Math.min(oe, ...e, n.questions.length - 1))));
  }
  let k = Math.min(oe, n.questions.length - 1),
    ge;
  t[7] === ce
    ? (ge = t[8])
    : ((ge = (e, t) =>
        ce[t] ?? {
          selectedOptions: [],
          selectedVisualAssetId: null,
          customText: ``,
        }),
      (t[7] = ce),
      (t[8] = ge));
  let A = n.questions.map(ge),
    [j, _e] = (0, X.useState)(!1),
    [M, ye] = (0, X.useState)(!1),
    N = (0, X.useRef)(!1),
    be = (0, X.useRef)(null),
    xe = (0, X.useRef)(null),
    Se = (0, X.useRef)(n.questions),
    Ce,
    we;
  (t[9] === n.questions
    ? ((Ce = t[10]), (we = t[11]))
    : ((Ce = () => {
        Se.current = n.questions;
      }),
      (we = [n.questions]),
      (t[9] = n.questions),
      (t[10] = Ce),
      (t[11] = we)),
    (0, X.useLayoutEffect)(Ce, we));
  let Te = (0, X.useRef)(!1),
    Ee = (0, X.useRef)(null),
    De = (0, X.useRef)(new Map()),
    P = n.questions[k],
    ke = D[k],
    F = A[k],
    I = i[k] ?? [],
    L = I.filter(At),
    Ae;
  t[12] !== S || t[13] !== i
    ? ((Ae = S || Object.values(i).some(mn)),
      (t[12] = S),
      (t[13] = i),
      (t[14] = Ae))
    : (Ae = t[14]);
  let je = Ae,
    Me = k === n.questions.length - 1,
    R = P.inputKind === `upload`,
    Ne = P.inputKind === `visual` || R,
    z = Ne || !P.allowCustomText,
    Pe = P.inputKind === `free_text` || n.questions.some(pn),
    Fe =
      F.selectedOptions.length > 0 ||
      F.customText.trim().length > 0 ||
      L.length > 0,
    Ie = !Fe && !R,
    B;
  if (t[15] !== n.questions || t[16] !== i) {
    let e;
    (t[18] === i
      ? (e = t[19])
      : ((e = (e, t) => e.inputKind === `upload` && !(i[t]?.some(At) ?? !1)),
        (t[18] = i),
        (t[19] = e)),
      (B = n.questions.some(e)),
      (t[15] = n.questions),
      (t[16] = i),
      (t[17] = B));
  } else B = t[17];
  let Le = B,
    V =
      j ||
      je ||
      (R && L.length === 0) ||
      (Me && (Le || n.isReceivingQuestions === !0)),
    Re = function (e, t) {
      return (e === void 0 ? A : e).map((e, n) => ({
        ...e,
        files: n === t ? [] : (i[n] ?? []).filter(At),
      }));
    },
    ze = function (e, t, i) {
      Kt(w, e, n, k, Re(t === void 0 ? A : t, i), r);
    },
    Be = (0, X.useEffectEvent)(() => {
      Te.current || ((Te.current = !0), ze(`shown`));
      let e = `${k}:${ke}`;
      Ee.current !== e && ((Ee.current = e), ze(`step_viewed`));
    }),
    Ve;
  t[20] === Be
    ? (Ve = t[21])
    : ((Ve = () => {
        Be();
      }),
      (t[20] = Be),
      (t[21] = Ve));
  let H;
  (t[22] !== ke || t[23] !== k
    ? ((H = [k, ke]), (t[22] = ke), (t[23] = k), (t[24] = H))
    : (H = t[24]),
    (0, X.useEffect)(Ve, H));
  let U = function (e) {
      let t = e === void 0 ? k : e;
      De.current.get(t) !== D[t] &&
        (De.current.set(t, D[t]), Kt(w, `answer_started`, n, t, Re(), r));
    },
    He = async function (e, t, i) {
      if (N.current || n.isReceivingQuestions) return;
      ((N.current = !0), _e(!0), ye(!1));
      let a = Re(e, i);
      t && ze(`dismiss`, e, i);
      try {
        (await _(a, { dismiss: t })) ? Kt(w, `submit`, n, k, a, r) : ye(!0);
      } catch {
        ye(!0);
      }
      ((N.current = !1), _e(!1));
    },
    Ue = function () {
      n.isReceivingQuestions ? (ze(`dismiss`), v?.()) : He(A, !0);
    },
    W = function (e, t) {
      let n = e === void 0 ? A : e;
      if (V) return;
      let r = Re(n, t)[k];
      (ze(
        r.selectedOptions.length > 0 ||
          r.customText.trim().length > 0 ||
          r.files.length > 0
          ? `step_completed`
          : `skip`,
        n,
        t,
      ),
        Me ? He(n, !1, t) : E(k + 1));
    },
    We = function (e) {
      if (j || je) return;
      let t = P.options[e],
        n = [t];
      P.type === `multi_select` &&
        (n = F.selectedOptions.includes(t)
          ? F.selectedOptions.filter((e) => e !== t)
          : [...F.selectedOptions, t]);
      let r = A.map((t, r) =>
        r === k
          ? {
              selectedOptions: n,
              selectedVisualAssetId:
                P.inputKind === `visual` ? P.visualOptions[e].assetId : null,
              customText: P.type === `multi_select` ? t.customText : ``,
            }
          : t,
      );
      (m(k), le(r), P.type === `multi_select` ? n.length > 0 && U() : W(r, k));
    },
    Ge;
  t[25] !== d || t[26] !== P || t[27] !== k
    ? ((Ge = async function () {
        let e = { index: k, identity: Ht(P) };
        if (((xe.current = e), d != null && !(await d()))) return;
        let t = Se.current[e.index];
        !N.current && t != null && Ht(t) === e.identity && be.current?.click();
      }),
      (t[25] = d),
      (t[26] = P),
      (t[27] = k),
      (t[28] = Ge))
    : (Ge = t[28]);
  let G = Ge,
    K = Pe ? `p-5` : `px-5 pt-5 pb-0.5`,
    q;
  t[29] === K
    ? (q = t[30])
    : ((q = u(`bg-surface`, K)), (t[29] = K), (t[30] = q));
  let Ke = Pe ? `gap-4` : `gap-3`,
    qe;
  t[31] === Ke
    ? (qe = t[32])
    : ((qe = u(`flex items-center justify-between`, Ke)),
      (t[31] = Ke),
      (t[32] = qe));
  let Je = Pe ? `leading-5` : `leading-6`,
    Ye;
  t[33] === Je
    ? (Ye = t[34])
    : ((Ye = u(
        `min-w-0 flex-1 text-base font-medium wrap-break-word text-default`,
        Je,
      )),
      (t[33] = Je),
      (t[34] = Ye));
  let Xe;
  t[35] !== P.question || t[36] !== Ye
    ? ((Xe = (0, Z.jsx)(`h3`, { className: Ye, children: P.question })),
      (t[35] = P.question),
      (t[36] = Ye),
      (t[37] = Xe))
    : (Xe = t[37]);
  let Ze = Pe ? `gap-2` : `gap-3`,
    Qe;
  t[38] === Ze
    ? (Qe = t[39])
    : ((Qe = u(`flex shrink-0 items-center select-none`, Ze)),
      (t[38] = Ze),
      (t[39] = Qe));
  let $e;
  t[40] === T
    ? ($e = t[41])
    : (($e = T.formatMessage({
        id: `imagegen.request.close`,
        defaultMessage: `Close`,
        description: `Close the ImageGen questionnaire and submit answers provided so far`,
      })),
      (t[40] = T),
      (t[41] = $e));
  let et;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = (0, Z.jsx)(me, {})), (t[42] = et))
    : (et = t[42]);
  let tt;
  t[43] === P.type
    ? (tt = t[44])
    : ((tt =
        P.type === `multi_select`
          ? (0, Z.jsx)(`p`, {
              className: `mt-1 text-sm text-secondary`,
              children: (0, Z.jsx)(x, {
                id: `imagegen.request.selectAllThatApply`,
                defaultMessage: `Select all that apply`,
                description: `Helper text for an ImageGen question where multiple options can be selected`,
              }),
            })
          : null),
      (t[43] = P.type),
      (t[44] = tt));
  let nt = !Ne && (Pe ? `mt-1` : `mt-3`),
    rt;
  t[45] === nt ? (rt = t[46]) : ((rt = u(nt)), (t[45] = nt), (t[46] = rt));
  let it =
      P.inputKind === `text`
        ? (0, Z.jsx)(
            `fieldset`,
            {
              className: `-mx-2 max-h-70 overflow-y-auto overscroll-contain px-2`,
              "aria-label": P.question,
              disabled: j || je,
              children: P.options.map((e, t) =>
                (0, Z.jsxs)(
                  `button`,
                  {
                    type: `button`,
                    autoFocus: t === 0,
                    "aria-pressed": F.selectedOptions.includes(e),
                    className: u(
                      `group relative -mx-2 flex min-h-11.5 w-[calc(100%+1rem)] cursor-interaction items-center gap-4 py-1.75 ps-2 pe-4.25 text-start hover:bg-primary-ghost-hover focus-visible:bg-primary-ghost-hover focus-visible:outline-none disabled:cursor-default disabled:text-tertiary`,
                      P.type === `single_select`
                        ? `rounded-xl after:pointer-events-none after:absolute after:inset-x-2 after:bottom-0 after:border-b after:border-default last:after:hidden`
                        : `rounded-3xl`,
                    ),
                    onClick: () => We(t),
                    onKeyDown: fn,
                    children: [
                      P.type === `multi_select`
                        ? (0, Z.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: u(
                              `flex size-6 shrink-0 items-center justify-center rounded-full border`,
                              F.selectedOptions.includes(e)
                                ? `border-text bg-primary-solid text-primary-solid`
                                : `border-primary-outline text-transparent`,
                            ),
                            children: (0, Z.jsx)(ee, {}),
                          })
                        : null,
                      (0, Z.jsx)(`span`, {
                        className: u(
                          `min-w-0 flex-1 text-base leading-7 text-default`,
                          P.type === `single_select` &&
                            F.selectedOptions.includes(e) &&
                            `font-medium`,
                        ),
                        children: e,
                      }),
                      P.type === `single_select`
                        ? (0, Z.jsx)(y, {
                            asset: fe,
                            className: `ms-auto text-secondary opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`,
                          })
                        : null,
                    ],
                  },
                  e,
                ),
              ),
            },
            k,
          )
        : null,
    at = Ne
      ? (0, Z.jsxs)(
          rn,
          {
            ariaLabel: P.question,
            children: [
              P.imageUpload == null
                ? null
                : (0, Z.jsx)(an, {
                    autoFocus: !0,
                    disabled: j || C,
                    ariaLabel: T.formatMessage({
                      id: `imagegen.request.upload`,
                      defaultMessage: `Upload a photo`,
                      description: `Choose reference photos for an ImageGen question`,
                    }),
                    caption:
                      P.inputKind === `visual`
                        ? (0, Z.jsx)(x, {
                            id: `imagegen.request.upload`,
                            defaultMessage: `Upload a photo`,
                            description: `Choose reference photos for an ImageGen question`,
                          })
                        : void 0,
                    onClick: () => void G(),
                    children: (0, Z.jsx)(y, { asset: g }),
                  }),
              I.filter(dn).map((e) =>
                (0, Z.jsx)(
                  an,
                  {
                    disabled: j,
                    selected: e.status === `ready`,
                    pending: e.status === `uploading`,
                    ariaLabel: T.formatMessage(
                      {
                        id: `imagegen.request.removePhoto`,
                        defaultMessage: `Remove {name}`,
                        description: `Remove a selected reference photo from an ImageGen question`,
                      },
                      { name: e.name },
                    ),
                    caption:
                      P.inputKind === `visual`
                        ? (0, Z.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `block h-5`,
                          })
                        : void 0,
                    onClick: () => h(k, e.uploadId),
                    children: (0, Z.jsx)(gn, { upload: e }),
                  },
                  e.uploadId,
                ),
              ),
              P.inputKind === `visual`
                ? P.visualOptions.map((e, t) =>
                    (0, Z.jsx)(
                      an,
                      {
                        autoFocus: t === 0 && P.imageUpload == null,
                        disabled: j || je,
                        selected: F.selectedVisualAssetId === e.assetId,
                        ariaLabel: e.label,
                        caption: e.label,
                        onClick: () => We(t),
                        children: (0, Z.jsx)(`img`, {
                          className: `size-full object-cover`,
                          src: e.imageUrl,
                          alt: ``,
                          loading: `lazy`,
                          draggable: !1,
                        }),
                      },
                      e.assetId,
                    ),
                  )
                : null,
              P.inputKind === `upload` && l != null
                ? (0, Z.jsx)(_n, {
                    questionIndex: k,
                    disabled: j || C,
                    render: l,
                    onSelected: () => U(),
                  })
                : null,
            ],
          },
          k,
        )
      : null,
    ot;
  t[47] !== j ||
  t[48] !== h ||
  t[49] !== P.inputKind ||
  t[50] !== k ||
  t[51] !== I
    ? ((ot =
        P.inputKind === `free_text`
          ? (0, Z.jsx)($t, {
              uploads: I,
              disabled: j,
              onRemove: (e) => h(k, e),
            })
          : null),
      (t[47] = j),
      (t[48] = h),
      (t[49] = P.inputKind),
      (t[50] = k),
      (t[51] = I),
      (t[52] = ot))
    : (ot = t[52]);
  let st;
  t[53] !== P.inputKind || t[54] !== s || t[55] !== I
    ? ((st = I.some(un)
        ? (0, Z.jsx)(`div`, {
            ref: (e) => {
              if (e != null && s != null)
                for (let e of I) e.status === `error` && e.onErrorShown(s);
            },
            role: `alert`,
            className: `px-2 text-sm text-danger`,
            children:
              P.inputKind === `free_text`
                ? (0, Z.jsx)(x, {
                    id: `imagegen.request.freeTextAttachments.uploadError`,
                    defaultMessage: `Couldn't attach a file. Remove it and try again`,
                    description: `A reference photo or document failed to attach to a free-text ImageGen answer; the user can remove it and select it again`,
                  })
                : (0, Z.jsx)(x, {
                    id: `imagegen.request.uploadError`,
                    defaultMessage: `Couldn't attach a photo. Remove it and try again`,
                    description: `An ImageGen reference photo upload failed and can be retried by removing and choosing it again`,
                  }),
          })
        : null),
      (t[53] = P.inputKind),
      (t[54] = s),
      (t[55] = I),
      (t[56] = st))
    : (st = t[56]);
  let ct = Ne && (R ? `mt-3.5` : `mt-6`),
    ut =
      !Ne &&
      ((P.type === `single_select` && P.inputKind !== `free_text`) ||
        z ||
        P.options.length > 4) &&
      `border-t border-default`,
    dt =
      !Ne &&
      P.type !== `single_select` &&
      (z || P.options.length > 4) &&
      `mt-2 pt-3`,
    ft;
  t[57] !== ct || t[58] !== ut || t[59] !== dt
    ? ((ft = u(ct, ut, dt)),
      (t[57] = ct),
      (t[58] = ut),
      (t[59] = dt),
      (t[60] = ft))
    : (ft = t[60]);
  let pt = u(
      `flex items-center`,
      z ? `min-h-10` : `-mx-2 min-h-12.5 gap-4 py-1.75 ps-2`,
      !z &&
        P.inputKind !== `free_text` &&
        (P.type === `single_select` ? `rounded-xl` : `rounded-3xl`),
      !z &&
        P.inputKind !== `free_text` &&
        `hover:bg-primary-ghost-hover focus-within:bg-primary-ghost-hover`,
      !z &&
        P.inputKind !== `free_text` &&
        F.customText.trim() &&
        `bg-primary-ghost-hover`,
    ),
    mt =
      P.type === `multi_select` && P.allowCustomText
        ? (0, Z.jsx)(`span`, {
            "aria-hidden": !0,
            className: u(
              `flex size-6 shrink-0 items-center justify-center rounded-full border`,
              F.customText.trim()
                ? `border-text bg-primary-solid text-primary-solid`
                : `border-primary-outline text-transparent`,
            ),
            children: (0, Z.jsx)(ee, {}),
          })
        : null,
    ht;
  t[61] !== j ||
  t[62] !== f ||
  t[63] !== G ||
  t[64] !== P.inputKind ||
  t[65] !== k ||
  t[66] !== U ||
  t[67] !== C
    ? ((ht =
        P.inputKind === `free_text`
          ? (0, Z.jsx)(Zt, {
              disabled: j || C,
              onOpenFilePicker: () => void G(),
              onOpenLibrary: f == null ? void 0 : () => f(k, () => U()),
            })
          : null),
      (t[61] = j),
      (t[62] = f),
      (t[63] = G),
      (t[64] = P.inputKind),
      (t[65] = k),
      (t[66] = U),
      (t[67] = C),
      (t[68] = ht))
    : (ht = t[68]);
  let gt;
  t[69] !== F ||
  t[70] !== A ||
  t[71] !== W ||
  t[72] !== T ||
  t[73] !== j ||
  t[74] !== m ||
  t[75] !== P.allowCustomText ||
  t[76] !== P.freeTextPlaceholder ||
  t[77] !== P.inputKind ||
  t[78] !== P.question ||
  t[79] !== P.type ||
  t[80] !== k ||
  t[81] !== U
    ? ((gt = P.allowCustomText
        ? (0, Z.jsx)(
            `input`,
            {
              type: `text`,
              name: `imagegen-custom-answer`,
              autoFocus: P.inputKind === `free_text`,
              "aria-label": P.freeTextPlaceholder || P.question,
              placeholder:
                P.freeTextPlaceholder ||
                T.formatMessage({
                  id: `imagegen.request.typeYourAnswer`,
                  defaultMessage: `Type your answer`,
                  description: `Placeholder for the custom answer field in the ImageGen questionnaire when the question provides no placeholder`,
                }),
              className: `block h-7 min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 text-base leading-7 text-default shadow-none ring-0 outline-none placeholder:ps-px placeholder:text-tertiary`,
              disabled: j,
              value: F.customText,
              onChange: (e) => {
                let t = e.currentTarget.value;
                (t.trim() &&
                  (P.inputKind !== `upload` &&
                    P.inputKind !== `free_text` &&
                    m(k),
                  U()),
                  le(
                    A.map((e, n) =>
                      n === k
                        ? {
                            ...e,
                            customText: t,
                            selectedOptions:
                              t.trim() && P.type === `single_select`
                                ? []
                                : e.selectedOptions,
                            selectedVisualAssetId: t.trim()
                              ? null
                              : e.selectedVisualAssetId,
                          }
                        : e,
                    ),
                  ));
              },
              onKeyDown: (e) => {
                e.key === `Enter` &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing &&
                  (e.preventDefault(), W());
              },
            },
            k,
          )
        : null),
      (t[69] = F),
      (t[70] = A),
      (t[71] = W),
      (t[72] = T),
      (t[73] = j),
      (t[74] = m),
      (t[75] = P.allowCustomText),
      (t[76] = P.freeTextPlaceholder),
      (t[77] = P.inputKind),
      (t[78] = P.question),
      (t[79] = P.type),
      (t[80] = k),
      (t[81] = U),
      (t[82] = gt))
    : (gt = t[82]);
  let _t = Fe || R ? `primary` : `outline`,
    vt = z ? void 0 : `me-2`,
    yt;
  t[83] === j
    ? (yt = t[84])
    : ((yt = j
        ? (0, Z.jsx)(`span`, {
            role: `status`,
            children: (0, Z.jsx)(x, {
              id: `imagegen.request.sending`,
              defaultMessage: `Sending…`,
              description: `Status while ImageGen questionnaire answers are waiting for submission to be accepted`,
            }),
          })
        : null),
      (t[83] = j),
      (t[84] = yt));
  let bt;
  t[85] !== j || t[86] !== Ie
    ? ((bt =
        !j && Ie
          ? (0, Z.jsx)(x, {
              id: `imagegen.request.skip`,
              tagName: `span`,
              defaultMessage: `Skip`,
              description: `Continue past an optional ImageGen question without adding an answer`,
            })
          : null),
      (t[85] = j),
      (t[86] = Ie),
      (t[87] = bt))
    : (bt = t[87]);
  let xt;
  t[88] !== j || t[89] !== Ie
    ? ((xt =
        !j && !Ie
          ? (0, Z.jsx)(x, {
              id: `imagegen.request.next`,
              tagName: `span`,
              defaultMessage: `Next`,
              description: `Continue to the next ImageGen question, or submit the answers on the final question`,
            })
          : null),
      (t[88] = j),
      (t[89] = Ie),
      (t[90] = xt))
    : (xt = t[90]);
  let St;
  t[91] !== V ||
  t[92] !== j ||
  t[93] !== _t ||
  t[94] !== vt ||
  t[95] !== yt ||
  t[96] !== bt ||
  t[97] !== xt
    ? ((St = (0, Z.jsxs)(b, {
        type: `submit`,
        color: _t,
        size: `dialogAction`,
        className: vt,
        disabled: V,
        loading: j,
        children: [yt, bt, xt],
      })),
      (t[91] = V),
      (t[92] = j),
      (t[93] = _t),
      (t[94] = vt),
      (t[95] = yt),
      (t[96] = bt),
      (t[97] = xt),
      (t[98] = St))
    : (St = t[98]);
  let Ct;
  t[99] !== ht || t[100] !== gt || t[101] !== St
    ? ((Ct = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-center justify-end gap-3`,
        children: [ht, gt, St],
      })),
      (t[99] = ht),
      (t[100] = gt),
      (t[101] = St),
      (t[102] = Ct))
    : (Ct = t[102]);
  let wt;
  t[103] !== pt || t[104] !== mt || t[105] !== Ct
    ? ((wt = (0, Z.jsxs)(`div`, { className: pt, children: [mt, Ct] })),
      (t[103] = pt),
      (t[104] = mt),
      (t[105] = Ct),
      (t[106] = wt))
    : (wt = t[106]);
  let Tt;
  t[107] !== ft || t[108] !== wt
    ? ((Tt = (0, Z.jsx)(`div`, { className: ft, children: wt })),
      (t[107] = ft),
      (t[108] = wt),
      (t[109] = Tt))
    : (Tt = t[109]);
  let Et;
  t[110] !== rt ||
  t[111] !== it ||
  t[112] !== at ||
  t[113] !== ot ||
  t[114] !== st ||
  t[115] !== Tt
    ? ((Et = (0, Z.jsxs)(`div`, {
        className: rt,
        children: [it, at, ot, st, Tt],
      })),
      (t[110] = rt),
      (t[111] = it),
      (t[112] = at),
      (t[113] = ot),
      (t[114] = st),
      (t[115] = Tt),
      (t[116] = Et))
    : (Et = t[116]);
  let Dt;
  t[117] === M
    ? (Dt = t[118])
    : ((Dt = M
        ? (0, Z.jsx)(`p`, {
            role: `alert`,
            className: `mt-2 text-sm text-danger`,
            children: (0, Z.jsx)(x, {
              id: `imagegen.request.submitError`,
              defaultMessage: `Couldn't send your answers. Please try again`,
              description: `ImageGen questionnaire submission failed. The answers and selected photos are kept so the user can retry.`,
            }),
          })
        : null),
      (t[117] = M),
      (t[118] = Dt));
  let Ot = P.inputKind === `free_text` ? void 0 : `image/*`,
    kt;
  t[119] !== A ||
  t[120] !== j ||
  t[121] !== p ||
  t[122] !== n.questions ||
  t[123] !== U
    ? ((kt = (e) => {
        let t = Array.from(e.currentTarget.files ?? []);
        if (((e.currentTarget.value = ``), t.length === 0 || j)) return;
        let r = xe.current;
        if (((xe.current = null), r == null)) return;
        let i = r.index,
          a = n.questions[i];
        a != null &&
          Ht(a) === r.identity &&
          (a.inputKind !== `upload` &&
            a.inputKind !== `free_text` &&
            le(
              A.map((e, t) =>
                t === i
                  ? {
                      selectedOptions: [],
                      selectedVisualAssetId: null,
                      customText: ``,
                    }
                  : e,
              ),
            ),
          U(i),
          p(i, t));
      }),
      (t[119] = A),
      (t[120] = j),
      (t[121] = p),
      (t[122] = n.questions),
      (t[123] = U),
      (t[124] = kt))
    : (kt = t[124]);
  let jt;
  return (
    t[125] !== Ot || t[126] !== kt
      ? ((jt = (0, Z.jsx)(`input`, {
          ref: be,
          type: `file`,
          accept: Ot,
          multiple: !0,
          hidden: !0,
          onChange: kt,
        })),
        (t[125] = Ot),
        (t[126] = kt),
        (t[127] = jt))
      : (jt = t[127]),
    (0, Z.jsx)(lt, {
      radiusVariant: `large`,
      surfaceVariant: `opaque`,
      className: `overflow-hidden`,
      children: (0, Z.jsxs)(`form`, {
        className: q,
        onKeyDown: (e) => {
          if (
            !(e.defaultPrevented || e.nativeEvent.isComposing) &&
            (e.key === `Escape` &&
              (e.preventDefault(), e.stopPropagation(), Ue()),
            P.inputKind === `text` &&
              !(e.target instanceof HTMLInputElement) &&
              !(e.target instanceof HTMLTextAreaElement) &&
              !e.metaKey &&
              !e.ctrlKey &&
              !e.altKey &&
              /^[1-9]$/.test(e.key))
          ) {
            let t = Number(e.key) - 1;
            t < P.options.length && (e.preventDefault(), We(t));
          }
        },
        onSubmit: (e) => {
          (e.preventDefault(), W());
        },
        children: [
          (0, Z.jsxs)(`div`, {
            className: qe,
            children: [
              Xe,
              (0, Z.jsxs)(`div`, {
                className: Qe,
                children: [
                  n.questions.length > 1 || n.isReceivingQuestions
                    ? (0, Z.jsxs)(`div`, {
                        className: `flex shrink-0 items-center gap-1.25`,
                        children: [
                          (0, Z.jsx)(de, {
                            tooltipContent: ne,
                            cloneCustomTrigger: !0,
                            children: (0, Z.jsx)(b, {
                              color: `ghost`,
                              size: `iconCircleSm`,
                              radius: `small`,
                              disabled: k === 0 || j,
                              "aria-label": ne,
                              onClick: () => E(k - 1),
                              children: (0, Z.jsx)(he, {}),
                            }),
                          }),
                          (0, Z.jsx)(`span`, {
                            className: `text-center text-xs text-secondary`,
                            children: n.isReceivingQuestions
                              ? (0, Z.jsx)(x, {
                                  id: `imagegen.request.streamingProgress`,
                                  defaultMessage: `{index}`,
                                  description: `Current ImageGen question number while more questions are arriving and the total is not yet known`,
                                  values: { index: k + 1 },
                                })
                              : (0, Z.jsx)(x, {
                                  id: `imagegen.request.progress`,
                                  defaultMessage: `{index} of {count}`,
                                  description: `Current ImageGen question number and total question count`,
                                  values: {
                                    index: k + 1,
                                    count: n.questions.length,
                                  },
                                }),
                          }),
                          (0, Z.jsx)(de, {
                            tooltipContent: ae,
                            cloneCustomTrigger: !0,
                            children: (0, Z.jsx)(b, {
                              color: `ghost`,
                              size: `iconCircleSm`,
                              radius: `small`,
                              disabled: Me || V,
                              "aria-label": ae,
                              onClick: () => W(),
                              children: (0, Z.jsx)(ve, {}),
                            }),
                          }),
                        ],
                      })
                    : null,
                  (0, Z.jsx)(b, {
                    color: `ghost`,
                    size: Pe ? `iconCircle` : `inputIcon`,
                    radius: `large`,
                    disabled: j,
                    "aria-label": $e,
                    onClick: Ue,
                    children: et,
                  }),
                ],
              }),
            ],
          }),
          tt,
          Et,
          Dt,
          jt,
        ],
      }),
    })
  );
}
function un(e) {
  return e.status === `error`;
}
function dn(e) {
  return e.source !== `library`;
}
function fn(e) {
  if (e.key !== `ArrowDown` && e.key !== `ArrowUp`) return;
  e.preventDefault();
  let t =
    e.key === `ArrowDown`
      ? e.currentTarget.nextElementSibling
      : e.currentTarget.previousElementSibling;
  t instanceof HTMLButtonElement && t.focus();
}
function pn(e) {
  return (
    e.inputKind === `visual` || e.inputKind === `upload` || !e.allowCustomText
  );
}
function mn(e) {
  return e.some(hn);
}
function hn(e) {
  return e.status === `uploading`;
}
function gn(e) {
  let t = (0, vn.c)(4),
    { upload: n } = e;
  if (n.previewSrc == null) {
    let e;
    return (
      t[0] === n.status
        ? (e = t[1])
        : ((e = n.status === `uploading` ? null : (0, Z.jsx)(i, {})),
          (t[0] = n.status),
          (t[1] = e)),
      e
    );
  }
  let r;
  return (
    t[2] === n.previewSrc
      ? (r = t[3])
      : ((r = (0, Z.jsx)(`img`, {
          className: `block h-full w-full object-cover`,
          src: n.previewSrc,
          alt: ``,
        })),
        (t[2] = n.previewSrc),
        (t[3] = r)),
    r
  );
}
function _n({ questionIndex: e, disabled: t, render: n, onSelected: r }) {
  return n(e, r, t);
}
var vn, X, Z;
function yn() {
  return (yn = e(() => {
    ((vn = z()),
      O(),
      R(),
      E(),
      be(),
      (X = j()),
      C(),
      vt(),
      w(),
      ne(),
      B(),
      T(),
      _(),
      K(),
      Xt(),
      nn(),
      cn(),
      Lt(),
      (Z = N()));
  }))();
}
function bn(e) {
  let t = (0, Sn.c)(21),
    { disabled: n, selectedFileIds: r, isUploading: i, onSelect: a } = e,
    o = ie(),
    { data: s, isPending: c, isError: l, refetch: u } = k(Wt, !1);
  if (c) return null;
  if (l) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(x, {
          id: `chatgpt.imagegenInput.recentPhotosError`,
          defaultMessage: `Recent photos couldn't be loaded`,
          description: `Error in the image-generation questionnaire when recent reference photos cannot be retrieved. Uploading a new photo is still available.`,
        })),
        (t[0] = e))
      : (e = t[0]);
    let n;
    t[1] === u ? (n = t[2]) : ((n = () => void u()), (t[1] = u), (t[2] = n));
    let r;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Q.jsx)(x, {
          id: `chatgpt.imagegenInput.retryRecentPhotos`,
          defaultMessage: `Retry`,
          description: `Button that retries loading recent photos in the image-generation questionnaire`,
        })),
        (t[3] = r))
      : (r = t[3]);
    let i;
    return (
      t[4] === n
        ? (i = t[5])
        : ((i = (0, Q.jsxs)(`div`, {
            role: `alert`,
            className: `flex items-center gap-2 text-sm text-secondary`,
            children: [
              e,
              (0, Q.jsx)(b, {
                color: `ghostSecondary`,
                onClick: n,
                children: r,
              }),
            ],
          })),
          (t[4] = n),
          (t[5] = i)),
      i
    );
  }
  if (s == null || s.items.length === 0) return null;
  let d;
  if (
    t[6] !== s.items ||
    t[7] !== n ||
    t[8] !== o ||
    t[9] !== i ||
    t[10] !== a ||
    t[11] !== r
  ) {
    let e;
    (t[13] !== n || t[14] !== o || t[15] !== i || t[16] !== a || t[17] !== r
      ? ((e = (e, t) =>
          (0, Q.jsx)(
            an,
            {
              selected: r.includes(e.file_id),
              disabled: n,
              pending: i(e.file_id),
              ariaLabel: o.formatMessage(
                {
                  id: `chatgpt.imagegenInput.recentPhoto`,
                  defaultMessage: `Photo {index}`,
                  description: `Label for a recent photo in the image-generation questionnaire. index is its one-based position.`,
                },
                { index: t + 1 },
              ),
              onClick: () => a(e),
              children: (0, Q.jsx)(xn, { image: e }),
            },
            e.file_id,
          )),
        (t[13] = n),
        (t[14] = o),
        (t[15] = i),
        (t[16] = a),
        (t[17] = r),
        (t[18] = e))
      : (e = t[18]),
      (d = s.items.map(e)),
      (t[6] = s.items),
      (t[7] = n),
      (t[8] = o),
      (t[9] = i),
      (t[10] = a),
      (t[11] = r),
      (t[12] = d));
  } else d = t[12];
  let f;
  return (
    t[19] === d
      ? (f = t[20])
      : ((f = (0, Q.jsx)(Q.Fragment, { children: d })),
        (t[19] = d),
        (t[20] = f)),
    f
  );
}
function xn(e) {
  let t = (0, Sn.c)(12),
    { image: n } = e,
    r = V(we),
    a = V(P),
    o = r ?? `unscoped`,
    s = a ?? `unscoped`,
    c;
  t[0] !== o || t[1] !== s
    ? ((c = [`chatgpt-images-recent-upload`, o, s]),
      (t[0] = o),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === n.download_url
    ? (l = t[4])
    : ((l = async () => ({
        kind: `available`,
        ...Ot({ download_url: n.download_url }),
      })),
      (t[3] = n.download_url),
      (t[4] = l));
  let u;
  t[5] !== c || t[6] !== l
    ? ((u = { cacheKey: c, resolveAsset: l, useDownloadUrlAsImageSrc: !0 }),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u))
    : (u = t[7]);
  let { src: d, isError: f } = tt(n.download_url, u);
  if (d == null) {
    let e;
    return (
      t[8] === f
        ? (e = t[9])
        : ((e = f
            ? (0, Q.jsx)(i, {})
            : (0, Q.jsx)(Ue, { className: `size-full` })),
          (t[8] = f),
          (t[9] = e)),
      e
    );
  }
  let p;
  return (
    t[10] === d
      ? (p = t[11])
      : ((p = (0, Q.jsx)(`img`, {
          className: `size-full object-cover`,
          src: d,
          alt: ``,
          loading: `lazy`,
        })),
        (t[10] = d),
        (t[11] = p)),
    p
  );
}
var Sn, Q;
function Cn() {
  return (Cn = e(() => {
    ((Sn = z()),
      be(),
      C(),
      ke(),
      q(),
      w(),
      B(),
      Qe(),
      gt(),
      Ut(),
      cn(),
      (Q = N()));
  }))();
}
function wn(e) {
  let t = (0, zn.c)(89),
    {
      request: n,
      conversationId: r,
      fileUploadLimitsQueryKey: i,
      isTemporaryChat: a,
      uploadDisabled: s,
      onSubmit: c,
      onDismiss: l,
    } = e,
    u = s !== void 0 && s,
    d = Oe(o),
    f = ie(),
    p = Me(),
    m = V(ht),
    h = k(Ct, a ? r : null),
    [g, _] = (0, $.useState)(null),
    { data: v } = V($e),
    y = V(Ce),
    b = k(Pe, y),
    x = v?.age_status === `under_18`,
    S = x && !b,
    C;
  t[0] === S ? (C = t[1]) : ((C = { enabled: S }), (t[0] = S), (t[1] = C));
  let { data: w, status: ee } = V(Ae, C),
    T = w?.eligibleAnnouncements,
    te;
  t[2] !== b || t[3] !== x || t[4] !== T || t[5] !== ee
    ? ((te = Xe({
        eligibleAnnouncements: T,
        enabled: x,
        hasAcknowledged: b,
        userSettingsStatus: ee,
      })),
      (t[2] = b),
      (t[3] = x),
      (t[4] = T),
      (t[5] = ee),
      (t[6] = te))
    : (te = t[6]);
  let ne = te,
    [ae, oe] = (0, $.useState)(!1),
    E = (0, $.useRef)(null),
    se;
  t[7] === r ? (se = t[8]) : ((se = ue(r)), (t[7] = r), (t[8] = se));
  let le = k(Re, se),
    D = n.questions.map(Ln),
    de;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = {}), (t[9] = de))
    : (de = t[9]);
  let [O, fe] = (0, $.useState)(de),
    pe = JSON.stringify(D),
    [me, he] = (0, $.useState)(pe);
  me !== pe &&
    (he(pe),
    g != null && D[g.index] !== g.key && _(null),
    fe(
      Object.fromEntries(
        Object.entries(O).filter((e) => {
          let [t] = e;
          return D.includes(t);
        }),
      ),
    ));
  let ge;
  t[10] === O
    ? (ge = t[11])
    : ((ge = (e, t) => [t, O[e] ?? []]), (t[10] = O), (t[11] = ge));
  let A = Object.fromEntries(D.map(ge)),
    j;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = {}), (t[12] = j))
    : (j = t[12]);
  let [_e, ve] = (0, $.useState)(j),
    M = (0, $.useRef)(O),
    ye;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = new Map()), (t[13] = ye))
    : (ye = t[13]);
  let N = (0, $.useRef)(ye),
    be;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = new Map()), (t[14] = be))
    : (be = t[14]);
  let Se = (0, $.useRef)(be),
    Te;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = { pending: [], active: 0 }), (t[15] = Te))
    : (Te = t[15]);
  let Ee = (0, $.useRef)(Te),
    De;
  (t[16] === pe ? (De = t[17]) : ((De = [pe]), (t[16] = pe), (t[17] = De)),
    (0, $.useEffect)(() => {
      let e = JSON.parse(pe);
      M.current = Object.fromEntries(
        Object.entries(M.current).filter((t) => {
          let [n] = t;
          return e.includes(n);
        }),
      );
      for (let [t, n] of N.current)
        if (!e.includes(n.questionKey)) {
          (n.controller.abort(), N.current.delete(t));
          let e = Se.current.get(t);
          (e != null && URL.revokeObjectURL(e), Se.current.delete(t));
        }
    }, De));
  let ke, F;
  (t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = () => {
        let e = N.current,
          t = Se.current,
          n = Ee.current.pending;
        return () => {
          for (let { controller: t } of e.values()) t.abort();
          (e.clear(), (n.length = 0));
          for (let e of t.values()) URL.revokeObjectURL(e);
          (t.clear(), E.current?.resolve(!1), (E.current = null));
        };
      }),
      (F = []),
      (t[18] = ke),
      (t[19] = F))
    : ((ke = t[18]), (F = t[19])),
    (0, $.useEffect)(ke, F));
  let I = function (e, t) {
      ((M.current = { ...M.current, [D[e]]: t(M.current[D[e]] ?? []) }),
        fe(M.current));
    },
    L = function (e, t) {
      (N.current.get(t)?.controller.abort(), N.current.delete(t));
      let n = Se.current.get(t);
      (n != null && URL.revokeObjectURL(n),
        Se.current.delete(t),
        I(e, (e) => e.filter((e) => e.uploadId !== t)));
    },
    je = function (e) {
      ve((t) =>
        Object.fromEntries(
          Object.entries(t).filter((t) => {
            let [, n] = t;
            return n !== D[e];
          }),
        ),
      );
      for (let [t, n] of N.current)
        n.questionKey === D[e] && (n.controller.abort(), N.current.delete(t));
      for (let t of M.current[D[e]] ?? []) L(e, t.uploadId);
    },
    R = async function (e, t, o) {
      if (u) return;
      let s = new AbortController(),
        c = crypto.randomUUID();
      (N.current.set(c, { controller: s, questionKey: D[e] }),
        ve((t) => ({ ...t, [c]: D[e] })));
      let l = d.get(we),
        p = d.get(P),
        m = () => !s.signal.aborted && l === d.get(we) && p === d.get(P),
        h = d.get(dt, r) ?? (await d.query.fetch(_t, i).catch(In));
      if ((N.current.delete(c), !m())) return;
      ve((e) => {
        let t = { ...e };
        return (delete t[c], t);
      });
      let g = Object.values(M.current).flat(),
        _ = (0, Bn.default)(g.filter(Fn), Pn).length,
        v =
          `libraryFiles` in t
            ? (0, Bn.default)(t.libraryFiles, `id`).filter(
                (t) =>
                  (t.file_id.length > 0 || He(t.id) != null) &&
                  !g.some(
                    (e) => e.status === `uploading` && e.libraryFileId === t.id,
                  ) &&
                  !(M.current[D[e]] ?? []).some(
                    (e) =>
                      e.status !== `error` &&
                      (e.libraryFileId === t.id ||
                        (e.status === `ready` &&
                          (e.id === t.file_id ||
                            e.mountedLibraryFileId === t.id))),
                  ),
              )
            : [],
        y = v.filter((e) =>
          g.some(
            (t) =>
              t.status !== `error` &&
              (t.libraryFileId === e.id ||
                (t.status === `ready` &&
                  (t.id === e.file_id || t.mountedLibraryFileId === e.id))),
          ),
        ),
        b = [];
      `files` in t
        ? (b =
            n.questions[e].inputKind === `free_text`
              ? t.files
              : t.files.filter(xe))
        : `libraryFiles` in t &&
          (b = [...y, ...v.filter((e) => !y.includes(e))].map(Nn));
      let x =
        `recentPhoto` in t
          ? nt({
              currentAttachmentCount: _,
              maxUploads: xt(d),
              metadata: h,
              requestedFileCount: 1,
            })
          : yt({
              currentAttachmentCount: _ - y.length,
              files: b,
              maxUploads: xt(d),
              metadata: h,
            });
      if ((x.banner != null && Tt(d, r, x.banner), x.blocked)) return;
      let S = [];
      if (
        (`acceptedFiles` in x
          ? (S = x.acceptedFiles.map(Mn))
          : `recentPhoto` in t &&
            x.acceptedCount > 0 &&
            !(M.current[D[e]] ?? []).some(
              (n) =>
                n.status !== `error` &&
                (n.uploadId === `recent:${e}:${t.recentPhoto.file_id}` ||
                  (n.status === `ready` && n.id === t.recentPhoto.file_id)),
            ) &&
            (S = [t.recentPhoto]),
        S.length !== 0)
      ) {
        o?.();
        for (let t of S) {
          let n = t instanceof File ? t : null,
            i = !(t instanceof File) && `id` in t ? t : null,
            o = !(t instanceof File) && !(`id` in t) ? t : null,
            s =
              i == null
                ? void 0
                : g.find(
                    (e) =>
                      e.status === `ready` &&
                      (e.libraryFileId === i.id ||
                        e.mountedLibraryFileId === i.id ||
                        e.id === i.file_id),
                  ),
            c = o == null ? crypto.randomUUID() : `recent:${e}:${o.file_id}`,
            u = new AbortController();
          N.current.set(c, { controller: u, questionKey: D[e] });
          let h = n == null ? void 0 : ft(n);
          h != null && Se.current.set(c, h);
          let _ =
              n?.name ??
              i?.file_name ??
              f.formatMessage({
                id: `chatgpt.imagegenInput.recentPhotoName`,
                defaultMessage: `Reference photo`,
                description: `Temporary filename shown while a recent reference photo is being attached to an image-generation questionnaire`,
              }),
            v = n == null ? `library` : `local`;
          I(e, (e) => [
            ...e.filter((e) => e.uploadId !== c),
            {
              uploadId: c,
              name: _,
              source: v,
              libraryFileId: i?.id,
              status: `uploading`,
              progress: 0,
              mimeType: n?.type ?? i?.mime_type ?? null,
              previewSrc: h ?? i?.thumbnail_url ?? void 0,
            },
          ]);
          let y = async () => {
            let t = () =>
              N.current.get(c)?.controller === u && !u.signal.aborted && m();
            if (!t()) return;
            let f =
              n == null
                ? void 0
                : Ve(d, {
                    attemptId: c,
                    conversationId: r,
                    fileSizeBytes: n.size,
                    hasClientPreparation: !0,
                    isTemporaryChat: a,
                    signal: u.signal,
                  });
            try {
              let r;
              if (s?.status === `ready`) r = s;
              else if (i != null) {
                let e = He(i.id),
                  t =
                    e == null
                      ? null
                      : await it(
                          { ...i, file_id: i.id },
                          { indexForRetrieval: !0, signal: u.signal },
                        );
                r = {
                  id: t?.file_id ?? i.file_id,
                  name: t?.file_name ?? i.file_name,
                  mimeType: t?.mime_type ?? i.mime_type,
                  size: t?.file_size_bytes ?? i.file_size_bytes ?? void 0,
                  height: i.height ?? void 0,
                  width: i.width ?? void 0,
                  previewSrc: i.thumbnail_url ?? void 0,
                  libraryArtifactType: i.library_artifact_type ?? void 0,
                  libraryEntrypoint: `composer_library_picker`,
                  libraryFileId: t == null ? i.id : void 0,
                  libraryProvider: e ?? `native`,
                  mountedLibraryFileId: t == null ? void 0 : i.id,
                  mountedLibraryMimeType: t == null ? void 0 : i.mime_type,
                  source: v,
                };
              } else if (o != null) r = Gt(o, _);
              else if (n != null) {
                let i = await rt(d, n, u.signal),
                  o = xe(i) ? await et(i, u.signal) : { file: i };
                if (!t()) {
                  f?.finish({ result: `canceled` });
                  return;
                }
                let s = !a && (await ct(d, u.signal)),
                  [l, p] = await Promise.all([
                    at(d, o.file, {
                      isTemporaryChat: a,
                      eventLogger: f,
                      signal: u.signal,
                      storeInLibrary: s,
                      beforeRequest: () => {
                        (t() || u.abort(), u.signal.throwIfAborted());
                      },
                      onProgress: (n) => {
                        t() &&
                          I(e, (e) =>
                            e.map((e) =>
                              e.uploadId === c && e.status === `uploading`
                                ? { ...e, progress: n }
                                : e,
                            ),
                          );
                      },
                    }),
                    Ye(o.file),
                  ]);
                r = {
                  ...l,
                  source: v,
                  height: o.height ?? p?.height,
                  width: o.width ?? p?.width,
                  previewSrc: p?.previewSrc,
                };
              } else return;
              if (!t()) {
                f?.finish({ result: `canceled` });
                return;
              }
              (I(e, (e) =>
                e.map((e) =>
                  e.uploadId === c ? { ...r, uploadId: c, status: `ready` } : e,
                ),
              ),
                f?.finish({ result: `success`, fileId: r.id }),
                n != null &&
                  r.libraryStorageLimitFallback === !0 &&
                  re(d, bt, {
                    accountId: l,
                    fileName: r.name,
                    fileSizeBytes: r.size ?? n.size,
                    uploadId: c,
                    userId: p,
                    variant: `downgrade`,
                  }));
            } catch (r) {
              let i = r;
              (f?.finish(
                t() ? { result: `error`, error: i } : { result: `canceled` },
              ),
                t() &&
                  (I(e, (e) =>
                    e.map((e) =>
                      e.uploadId === c
                        ? {
                            uploadId: c,
                            name: _,
                            source: v,
                            status: `error`,
                            error: `upload_failed`,
                            onErrorShown: qe(c),
                          }
                        : e,
                    ),
                  ),
                  n != null &&
                    Ge(i) &&
                    re(d, bt, {
                      accountId: l,
                      fileName: n.name,
                      fileSizeBytes: n.size,
                      uploadId: c,
                      userId: p,
                      variant: `uploadFailed`,
                    })));
            }
          };
          Ee.current.pending.push(() =>
            y().finally(() => {
              if (N.current.get(c)?.controller === u) {
                N.current.delete(c);
                let e = Se.current.get(c);
                (e != null && URL.revokeObjectURL(e), Se.current.delete(c));
              }
            }),
          );
        }
        Rn(Ee.current);
      }
    },
    Ne = Pt,
    z;
  t[20] === r ? (z = t[21]) : ((z = ue(r)), (t[20] = r), (t[21] = z));
  let Fe = n.messageId,
    Ie = !a,
    B;
  t[22] !== r || t[23] !== i || t[24] !== Ie
    ? ((B = (0, Vn.jsx)(Nt, {
        allowUpgrade: Ie,
        conversationId: r,
        metadataQueryKey: i,
        showBlockedFeatureBanner: !0,
        trackImpression: !0,
      })),
      (t[22] = r),
      (t[23] = i),
      (t[24] = Ie),
      (t[25] = B))
    : (B = t[25]);
  let Le = ln,
    ze = le ?? void 0,
    Be = u || ne === `loading`,
    H;
  t[26] !== r || t[27] !== d
    ? ((H = { scope: d, conversationId: r, isWorkConversation: !1 }),
      (t[26] = r),
      (t[27] = d),
      (t[28] = H))
    : (H = t[28]);
  let U = Object.values(_e).some((e) => D.includes(e)),
    Ue;
  t[29] === R
    ? (Ue = t[30])
    : ((Ue = (e, t) => {
        R(e, { files: t });
      }),
      (t[29] = R),
      (t[30] = Ue));
  let W;
  t[31] !== m || t[32] !== D || t[33] !== h
    ? ((W =
        m && h ? (e, t) => _({ index: e, key: D[e], onSelected: t }) : void 0),
      (t[31] = m),
      (t[32] = D),
      (t[33] = h),
      (t[34] = W))
    : (W = t[34]);
  let G;
  t[35] !== ne || t[36] !== d || t[37] !== p || t[38] !== u
    ? ((G = () =>
        u || ne === `loading` || E.current != null
          ? Promise.resolve(!1)
          : (We(d, p),
            ne === `eligible`
              ? ((E.current = ce()), oe(!0), E.current.promise)
              : Promise.resolve(!0))),
      (t[35] = ne),
      (t[36] = d),
      (t[37] = p),
      (t[38] = u),
      (t[39] = G))
    : (G = t[39]);
  let K;
  t[40] !== R || t[41] !== D || t[42] !== L || t[43] !== u || t[44] !== A
    ? ((K = (e, t, n) =>
        (0, Vn.jsx)(bn, {
          disabled: u || n,
          selectedFileIds: (A[e] ?? []).flatMap(jn),
          isUploading: (t) =>
            (A[e] ?? []).some(
              (n) =>
                n.status === `uploading` && n.uploadId === `recent:${e}:${t}`,
            ),
          onSelect: (n) => {
            let r = (M.current[D[e]] ?? []).find(
              (t) =>
                t.uploadId === `recent:${e}:${n.file_id}` ||
                (t.status === `ready` && t.id === n.file_id),
            );
            if (r != null) {
              L(e, r.uploadId);
              return;
            }
            R(e, { recentPhoto: n }, t);
          },
        })),
      (t[40] = R),
      (t[41] = D),
      (t[42] = L),
      (t[43] = u),
      (t[44] = A),
      (t[45] = K))
    : (K = t[45]);
  let q;
  t[46] !== f ||
  t[47] !== c ||
  t[48] !== D ||
  t[49] !== L ||
  t[50] !== n ||
  t[51] !== ve
    ? ((q = async (e, t) => {
        let { dismiss: r } = t;
        if (
          n.isReceivingQuestions ||
          (!r &&
            Array.from(N.current.values()).some((e) => {
              let { questionKey: t } = e;
              return D.includes(t);
            }))
        )
          return !1;
        if (r) {
          ve({});
          for (let { controller: e } of N.current.values()) e.abort();
          N.current.clear();
          for (let [e, t] of D.entries()) {
            let n = M.current[t] ?? [];
            for (let t of n) t.status === `uploading` && L(e, t.uploadId);
          }
        }
        return c(Rt({ request: n, answers: e, intl: f }));
      }),
      (t[46] = f),
      (t[47] = c),
      (t[48] = D),
      (t[49] = L),
      (t[50] = n),
      (t[51] = ve),
      (t[52] = q))
    : (q = t[52]);
  let Je;
  t[53] !== Le ||
  t[54] !== je ||
  t[55] !== l ||
  t[56] !== L ||
  t[57] !== n ||
  t[58] !== ze ||
  t[59] !== Be ||
  t[60] !== H ||
  t[61] !== U ||
  t[62] !== Ue ||
  t[63] !== W ||
  t[64] !== G ||
  t[65] !== K ||
  t[66] !== q ||
  t[67] !== A
    ? ((Je = (0, Vn.jsx)(Le, {
        request: n,
        conversationId: ze,
        uploadsByQuestionIndex: A,
        uploadDisabled: Be,
        uploadErrorContext: H,
        hasPendingUploads: U,
        onDismiss: l,
        onUploadFiles: Ue,
        onOpenLibrary: W,
        onRemoveUpload: L,
        onClearUploads: je,
        onBeforeOpenFilePicker: G,
        renderRecentPhotos: K,
        onSubmit: q,
      })),
      (t[53] = Le),
      (t[54] = je),
      (t[55] = l),
      (t[56] = L),
      (t[57] = n),
      (t[58] = ze),
      (t[59] = Be),
      (t[60] = H),
      (t[61] = U),
      (t[62] = Ue),
      (t[63] = W),
      (t[64] = G),
      (t[65] = K),
      (t[66] = q),
      (t[67] = A),
      (t[68] = Je))
    : (Je = t[68]);
  let Ze;
  t[69] !== R ||
  t[70] !== r ||
  t[71] !== m ||
  t[72] !== g ||
  t[73] !== D ||
  t[74] !== h ||
  t[75] !== u ||
  t[76] !== O
    ? ((Ze =
        m && h && g != null && D[g.index] === g.key
          ? (0, Vn.jsx)(Un, {
              open: !0,
              disabled: u,
              conversationId: r,
              attachments: (0, Bn.default)(
                Object.values(O).flat().filter(An),
                kn,
              ),
              attachedFileIds: new Set(
                [
                  ...(O[g.key] ?? []),
                  ...Object.values(O).flat().filter(On),
                ].flatMap(En),
              ),
              onOpenChange: (e) => {
                e || _(null);
              },
              onAttachFiles: (e) => {
                (R(g.index, { libraryFiles: e }, g.onSelected), _(null));
              },
            })
          : null),
      (t[69] = R),
      (t[70] = r),
      (t[71] = m),
      (t[72] = g),
      (t[73] = D),
      (t[74] = h),
      (t[75] = u),
      (t[76] = O),
      (t[77] = Ze))
    : (Ze = t[77]);
  let Qe;
  t[78] !== ae || t[79] !== d
    ? ((Qe = ae
        ? (0, Vn.jsx)(Hn, {
            onAcknowledge: () => {
              (Ke(d).catch(Tn),
                oe(!1),
                E.current?.resolve(!0),
                (E.current = null));
            },
          })
        : null),
      (t[78] = ae),
      (t[79] = d),
      (t[80] = Qe))
    : (Qe = t[80]);
  let tt;
  return (
    t[81] !== Ne ||
    t[82] !== n.messageId ||
    t[83] !== z ||
    t[84] !== B ||
    t[85] !== Je ||
    t[86] !== Ze ||
    t[87] !== Qe
      ? ((tt = (0, Vn.jsxs)(Ne, {
          conversationId: z,
          messageId: Fe,
          children: [B, Je, Ze, Qe],
        })),
        (t[81] = Ne),
        (t[82] = n.messageId),
        (t[83] = z),
        (t[84] = B),
        (t[85] = Je),
        (t[86] = Ze),
        (t[87] = Qe),
        (t[88] = tt))
      : (tt = t[88]),
    tt
  );
}
function Tn() {
  De.warning(`Failed to acknowledge ChatGPT image upload reminder`);
}
function En(e) {
  return e.status === `error`
    ? []
    : [
        e.libraryFileId,
        ...(e.status === `ready` ? [e.id, e.mountedLibraryFileId] : []),
      ].filter(Dn);
}
function Dn(e) {
  return e != null;
}
function On(e) {
  return e.status === `uploading`;
}
function kn(e) {
  return (
    e.libraryFileId ??
    (e.status === `ready` ? (e.mountedLibraryFileId ?? e.id) : e.uploadId)
  );
}
function An(e) {
  return e.status !== `error`;
}
function jn(e) {
  return e.status === `ready` ? [e.id] : [];
}
function Mn(e) {
  return e instanceof File ? e : e.file;
}
function Nn(e) {
  return { file: e, size: e.file_size_bytes ?? 0 };
}
function Pn(e) {
  return (
    e.libraryFileId ??
    (e.status === `ready` ? (e.mountedLibraryFileId ?? e.id) : e.uploadId)
  );
}
function Fn(e) {
  return e.status !== `error`;
}
function In() {
  return null;
}
function Ln(e, t) {
  return `${t}:${Ht(e)}`;
}
function Rn(e) {
  for (; e.active < 5; ) {
    let t = e.pending.shift();
    if (t == null) return;
    (e.active++,
      t().finally(() => {
        (e.active--, Rn(e));
      }));
  }
}
var zn, Bn, $, Vn, Hn, Un;
function Wn() {
  return (Wn = e(() => {
    ((zn = z()),
      (Bn = t(Te(), 1)),
      be(),
      Ie(),
      ($ = j()),
      C(),
      ke(),
      Le(),
      m(),
      ot(),
      U(),
      wt(),
      W(),
      _(),
      l(),
      A(),
      ut(),
      pt(),
      Je(),
      K(),
      G(),
      ze(),
      Mt(),
      Dt(),
      f(),
      Ze(),
      _e(),
      kt(),
      st(),
      Ut(),
      St(),
      jt(),
      Lt(),
      yn(),
      Cn(),
      (Vn = N()),
      r(),
      (Hn = oe(
        async () =>
          (
            await te(
              async () => {
                let { ChatGptImageUploadReminderDialog: e } = await import(
                  `./chatgpt-image-upload-reminder-dialog-1e3630587f7a.js`
                );
                return { ChatGptImageUploadReminderDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4]),
              import.meta.url,
            )
          ).ChatGptImageUploadReminderDialog,
      )),
      (Un = oe(
        async () =>
          (
            await te(
              async () => {
                let { LibraryFilePickerDialog: e } = await import(
                  `./library-file-picker-dialog-c52d3baa076d.js`
                );
                return { LibraryFilePickerDialog: e };
              },
              __vite__mapDeps([5, 1, 2, 3, 6, 7, 8, 9]),
              import.meta.url,
            )
          ).LibraryFilePickerDialog,
      )));
  }))();
}
Wn();
export { wn as ImagegenRequestForm };
//# sourceMappingURL=request-53af23d02ef1.js.map
