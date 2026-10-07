import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  ADt as r,
  APt as i,
  D$ as a,
  FDt as o,
  FE as s,
  FG as c,
  GS as l,
  Gkt as u,
  Gvt as d,
  Hpt as f,
  Hvt as p,
  IE as m,
  MDt as h,
  ME as g,
  NPt as _,
  Nin as v,
  Oin as y,
  P$ as b,
  PE as x,
  PG as S,
  Pkt as C,
  QMt as w,
  Qcn as T,
  R5t as E,
  Rin as ee,
  TE as D,
  UPt as O,
  US as k,
  WS as te,
  Y5t as A,
  YPt as j,
  YS as M,
  ZRt as N,
  ZS as ne,
  _7t as re,
  b7t as ie,
  cfn as P,
  dDt as F,
  eC as ae,
  eln as I,
  f6 as L,
  f7t as R,
  i7t as oe,
  iMt as z,
  ikt as se,
  lkt as ce,
  m7t as le,
  mkt as B,
  oMt as ue,
  pDt as V,
  s7t as de,
  sfn as H,
  tC as U,
  vtt as W,
  wE as G,
  y7t as K,
  zpt as fe,
} from "./app-shared-122c56612a72.js";
import {
  $In as pe,
  $qt as me,
  $xn as he,
  BIt as ge,
  CEt as q,
  CIt as _e,
  DEt as ve,
  GPn as ye,
  HIn as be,
  IIt as xe,
  Mqt as Se,
  OEt as Ce,
  QN as we,
  Qc as Te,
  Qcn as Ee,
  Qqt as De,
  SEt as Oe,
  SIt as ke,
  TEt as Ae,
  Ucn as je,
  VIt as Me,
  WIt as Ne,
  Wxn as Pe,
  ZN as Fe,
  _Ln as Ie,
  bHt as Le,
  ban as Re,
  gan as ze,
  iFn as Be,
  jEt as Ve,
  jqt as He,
  lIn as Ue,
  oJt as We,
  sJt as Ge,
  sl as Ke,
  uIn as qe,
  vLn as Je,
  vet as Ye,
  wEt as Xe,
  xEt as Ze,
  xHt as Qe,
  xcn as $e,
  yet as et,
  zIt as tt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ci as nt,
  Ef as rt,
  G as it,
  K as at,
  Si as ot,
  W as st,
  Xt as ct,
  Zt as lt,
  _t as ut,
  gt as dt,
  o as ft,
  os as pt,
  s as mt,
  ss as ht,
  wf as gt,
  wi as _t,
  xi as vt,
} from "./app-primary-1a9a7a89414a.js";
import {
  c as yt,
  d as bt,
  f as xt,
  l as St,
  o as Ct,
  u as wt,
} from "./file-d8670f11d150.js";
import {
  n as Tt,
  t as Et,
} from "./use-chatgpt-composer-controller-2efee23098d6.js";
import { r as Dt, t as Ot } from "./document-title-bf42f134362c.js";
import {
  n as kt,
  t as At,
} from "./right-panel-composer-overlay-89ea93325c48.js";
import { n as jt, t as Mt } from "./thread-scroll-layout-a27e9b1586cc.js";
import {
  c as Nt,
  d as Pt,
  f as Ft,
  l as It,
  p as Lt,
  t as Rt,
  u as zt,
} from "./chatgpt-conversation-page-9d7293dc6bf3.js";
import {
  r as Bt,
  t as Vt,
} from "./browser-composer-disclaimer-a4d189d4b9b7.js";
import {
  d as Ht,
  f as Ut,
  p as Wt,
  u as Gt,
} from "./chatgpt-conversation-turn-content-89b0b01b4e85.js";
import { n as Kt, r as qt, t as Jt } from "./image-data-d2b5879ae2fb.js";
var Yt;
function Xt() {
  return (Xt = e(() => {
    Yt = { $type: `protobuf_analytics_events.v1.ChatgptSharePostPageViewed` };
  }))();
}
function Zt(e) {
  let t = (0, $t.c)(30),
    { conversationId: n, post: r } = e,
    o = le(a),
    s = oe(),
    [c] = (0, en.useState)(Qt),
    l;
  (t[0] === c ? (l = t[1]) : ((l = () => c.abort()), (t[0] = c), (t[1] = l)),
    Ke(l, c));
  let u, d;
  (t[2] !== c || t[3] !== o
    ? ((u = () => {
        let e = o.get(se),
          t = o.get(ce),
          n = o.get(i);
        return o.watch((r) => {
          let { get: a } = r;
          (a(se) !== e || a(ce) !== t || a(i) !== n) && c.abort();
        });
      }),
      (d = [c, o]),
      (t[2] = c),
      (t[3] = o),
      (t[4] = u),
      (t[5] = d))
    : ((u = t[4]), (d = t[5])),
    (0, en.useEffect)(u, d));
  let f;
  t[6] === n
    ? (f = t[7])
    : ((f = { conversationId: n }), (t[6] = n), (t[7] = f));
  let p = Tt(f),
    m = K(Re.activeTab$),
    h = K(ye),
    g = K(Je),
    _;
  t[8] !== m || t[9] !== g || t[10] !== h
    ? ((_ = h && g && m?.tabType.showComposerInFullWidth?.(m.props) === !0),
      (t[8] = m),
      (t[9] = g),
      (t[10] = h),
      (t[11] = _))
    : (_ = t[11]);
  let v = _,
    y;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = [null]), (t[12] = y))
    : (y = t[12]);
  let b;
  t[13] !== r || t[14] !== o
    ? ((b = {
        mimeTypes: y,
        prepare: async () => {
          let e = Jt(r, Kt(r)),
            t = e.find((e) => e.id === o.get(bt)) ?? e[0];
          return [await Wt(o, t)];
        },
      }),
      (t[13] = r),
      (t[14] = o),
      (t[15] = b))
    : (b = t[15]);
  let x;
  t[16] !== n || t[17] !== s || t[18] !== r || t[19] !== o
    ? ((x = () => {
        (he(o, { conversation: null, conversationId: n, post: r }), s(F(n)));
      }),
      (t[16] = n),
      (t[17] = s),
      (t[18] = r),
      (t[19] = o),
      (t[20] = x))
    : (x = t[20]);
  let S;
  t[21] !== p || t[22] !== n || t[23] !== c.signal || t[24] !== b || t[25] !== x
    ? ((S = (0, tn.jsx)(gt, {
        children: (0, tn.jsx)(ct, {
          autoPrepare: !1,
          composerController: p,
          conversationId: n,
          disableDraftPrepare: !0,
          hideModelPicker: !0,
          signal: c.signal,
          attachmentPreparation: b,
          onSubmitAccepted: x,
          showError: !0,
        }),
      })),
      (t[21] = p),
      (t[22] = n),
      (t[23] = c.signal),
      (t[24] = b),
      (t[25] = x),
      (t[26] = S))
    : (S = t[26]);
  let C = S,
    w;
  return (
    t[27] !== C || t[28] !== v
      ? ((w = v
          ? (0, tn.jsx)(At, { reserveFullComposerHeight: !0, children: C })
          : C),
        (t[27] = C),
        (t[28] = v),
        (t[29] = w))
      : (w = t[29]),
    w
  );
}
function Qt() {
  return new AbortController();
}
var $t, en, tn;
function nn() {
  return (nn = e(() => {
    (($t = H()),
      R(),
      (en = P()),
      A(),
      Ie(),
      ze(),
      Be(),
      B(),
      rt(),
      _(),
      Te(),
      b(),
      kt(),
      lt(),
      Pe(),
      Et(),
      V(),
      qt(),
      Ut(),
      Ct(),
      (tn = I()));
  }))();
}
function rn(e) {
  let t = (0, an.c)(16),
    { reason: n } = e,
    r = oe(),
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = function () {
        r(`/`);
      }),
      (t[0] = r),
      (t[1] = i));
  let a = i,
    o;
  t[2] === a
    ? (o = t[3])
    : ((o = (e) => {
        e || a();
      }),
      (t[2] = a),
      (t[3] = o));
  let s;
  t[4] === a
    ? (s = t[5])
    : ((s = (e) => {
        (e.preventDefault(), a());
      }),
      (t[4] = a),
      (t[5] = s));
  let c;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, J.jsx)(ae, {
        children: (0, J.jsx)(v, {
          id: `postSharingModal.contentUnavailable`,
          defaultMessage: `Content Unavailable`,
          description: `Title for the post sharing modal when the content is unavailable`,
        }),
      })),
      (t[6] = c))
    : (c = t[6]);
  let u;
  t[7] === n
    ? (u = t[8])
    : ((u = (0, J.jsx)(l, {
        title: c,
        subtitle:
          n === `workspace`
            ? (0, J.jsx)(v, {
                id: `postSharingModal.unavailableReasonWorkspace`,
                defaultMessage: `This content was shared from a workspace you don’t have access to. Ask the owner to invite you if you’d like to view it. `,
                description: `Reason for why the content is unavailable due to lack of workspace access.`,
              })
            : (0, J.jsx)(v, {
                id: `postSharingModal.unavailableReasonGeneral`,
                defaultMessage: `This share link is not available because it doesn’t exist or you don’t have access to it.`,
                description: `Reason for why the content is unavailable due to a general error.`,
              }),
      })),
      (t[7] = n),
      (t[8] = u));
  let d;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, J.jsx)(te, {
        children: (0, J.jsx)(g, {
          className: `w-full`,
          type: `submit`,
          color: `primary`,
          size: `large`,
          children: (0, J.jsx)(v, {
            id: `postSharingModal.ok`,
            defaultMessage: `OK`,
            description: `Label for the OK button that closes the modal`,
          }),
        }),
      })),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] !== s || t[11] !== u
    ? ((f = (0, J.jsxs)(k, {
        as: `form`,
        variant: `chatgpt`,
        onSubmit: s,
        children: [u, d],
      })),
      (t[10] = s),
      (t[11] = u),
      (t[12] = f))
    : (f = t[12]);
  let p;
  return (
    t[13] !== o || t[14] !== f
      ? ((p = (0, J.jsx)(ne, {
          open: !0,
          onOpenChange: o,
          size: `compact`,
          variant: `chatgpt`,
          children: f,
        })),
        (t[13] = o),
        (t[14] = f),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
var an, J;
function on() {
  return (on = e(() => {
    ((an = H()), y(), A(), x(), U(), M(), (J = I()));
  }))();
}
function sn(e) {
  let t = (0, cn.c)(43),
    {
      promptShare: n,
      fallbackImageUrl: r,
      isLoggedIn: i,
      disabled: a,
      imagePickerDisabled: o,
      onTryPrompt: s,
    } = e,
    c = ee(),
    { content: l, recipient_action: u } = n,
    d = l.generated_image?.image_url ?? r,
    f = u?.image_input === `required`,
    m = u?.submission === `auto_send`,
    h;
  if (!i) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(v, {
          id: `image-gen.images-app.trending.cta.login`,
          defaultMessage: `Log in to try it`,
          description: `Button label for logging in before trying a trending Images template`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (h = e));
  } else if (f && m) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(v, {
          id: `image-gen.images-app.trending.cta.add_image`,
          defaultMessage: `Try it with an image`,
          description: `Button on a shared Images template that opens the image picker before generating with the required image`,
        })),
        (t[1] = e))
      : (e = t[1]),
      (h = e));
  } else if (f) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(v, {
          id: `image-gen.images-app.trending.cta.edit_and_add_image`,
          defaultMessage: `Edit prompt and add an image`,
          description: `Button on a shared Images template that opens an editable composer requiring an input image`,
        })),
        (t[2] = e))
      : (e = t[2]),
      (h = e));
  } else {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(v, {
          id: `image-gen.images-app.trending.cta.prompt_share`,
          defaultMessage: `Try this prompt`,
          description: `Button on a shared Images template that generates an image or opens an editable prompt according to the shared action`,
        })),
        (t[3] = e))
      : (e = t[3]),
      (h = e));
  }
  let _;
  t[4] !== l.title || t[5] !== c || t[6] !== i
    ? ((_ = i
        ? (0, Y.jsxs)(`nav`, {
            "aria-label": c.formatMessage({
              id: `image-gen.images-app.trending.breadcrumb.aria_label`,
              defaultMessage: `Images breadcrumb`,
              description: `Accessible label for navigation from a shared image prompt to Images`,
            }),
            className: `absolute start-4 top-4 z-10 flex max-w-105 items-center text-base leading-5 text-tertiary select-none`,
            children: [
              (0, Y.jsx)(E, {
                className: `inline-flex items-center rounded-full px-3 py-1 text-default hover:bg-surface-secondary focus-visible:bg-surface-secondary`,
                to: `/images`,
                children: (0, Y.jsx)(v, {
                  id: `images.page.title`,
                  defaultMessage: `Images`,
                  description: `Heading of the image discovery and creation page`,
                }),
              }),
              (0, Y.jsx)(L, {}),
              (0, Y.jsx)(`span`, {
                className: `truncate px-2`,
                "aria-current": `page`,
                children: l.title,
              }),
            ],
          })
        : null),
      (t[4] = l.title),
      (t[5] = c),
      (t[6] = i),
      (t[7] = _))
    : (_ = t[7]);
  let y;
  t[8] !== l.title || t[9] !== d
    ? ((y = d
        ? (0, Y.jsx)(`div`, {
            className: `mb-7 w-full max-w-128 overflow-hidden rounded-3xl bg-surface-secondary shadow-xs`,
            children: (0, Y.jsx)(`img`, {
              alt: l.title,
              className: `aspect-[4/3] w-full object-cover`,
              fetchPriority: `high`,
              src: p(d) ?? d,
            }),
          })
        : null),
      (t[8] = l.title),
      (t[9] = d),
      (t[10] = y))
    : (y = t[10]);
  let b;
  t[11] === l.title
    ? (b = t[12])
    : ((b = (0, Y.jsx)(`h1`, {
        className: `max-w-180 text-3xl leading-tight font-semibold text-balance text-default`,
        children: l.title,
      })),
      (t[11] = l.title),
      (t[12] = b));
  let x;
  t[13] !== l.prompt || t[14] !== l.title
    ? ((x = (0, Y.jsx)(`div`, {
        className: `mt-4 w-full max-w-128 rounded-xl border border-default px-3 py-2 focus-within:border-strong`,
        children: (0, Y.jsx)(`textarea`, {
          "aria-label": l.title,
          className: `field-sizing-content max-h-[3lh] min-h-[2lh] w-full resize-none overflow-y-auto border-0 bg-transparent p-0 text-start text-sm leading-5 text-secondary focus:ring-0 focus:outline-none`,
          readOnly: !0,
          rows: 2,
          spellCheck: !1,
          value: l.prompt,
        }),
      })),
      (t[13] = l.prompt),
      (t[14] = l.title),
      (t[15] = x))
    : (x = t[15]);
  let S;
  t[16] === s ? (S = t[17]) : ((S = () => s(!1)), (t[16] = s), (t[17] = S));
  let C;
  t[18] !== a || t[19] !== h || t[20] !== S
    ? ((C = (0, Y.jsx)(g, {
        className: `min-w-44 justify-center`,
        color: `primary`,
        size: `beaconAction`,
        radius: `full`,
        disabled: a,
        onClick: S,
        children: h,
      })),
      (t[18] = a),
      (t[19] = h),
      (t[20] = S),
      (t[21] = C))
    : (C = t[21]);
  let w;
  t[22] !== u?.image_input ||
  t[23] !== m ||
  t[24] !== a ||
  t[25] !== o ||
  t[26] !== i ||
  t[27] !== s
    ? ((w =
        i && u?.image_input === `optional` && m
          ? (0, Y.jsx)(g, {
              className: `min-w-44 justify-center`,
              color: `secondary`,
              size: `beaconAction`,
              radius: `full`,
              disabled: a || o,
              onClick: () => s(!0),
              children: (0, Y.jsx)(v, {
                id: `image-gen.images-app.trending.cta.try_with_image`,
                defaultMessage: `Try with an image`,
                description: `Secondary button on a shared Images template that opens the picker for an optional image`,
              }),
            })
          : null),
      (t[22] = u?.image_input),
      (t[23] = m),
      (t[24] = a),
      (t[25] = o),
      (t[26] = i),
      (t[27] = s),
      (t[28] = w))
    : (w = t[28]);
  let T;
  t[29] !== C || t[30] !== w
    ? ((T = (0, Y.jsxs)(`div`, {
        className: `mt-6 flex flex-wrap justify-center gap-3`,
        children: [C, w],
      })),
      (t[29] = C),
      (t[30] = w),
      (t[31] = T))
    : (T = t[31]);
  let D;
  t[32] === l.generated_image?.prompt_match
    ? (D = t[33])
    : ((D = (0, Y.jsx)(`p`, {
        className: `mt-2 text-center text-xs text-tertiary select-none`,
        children:
          l.generated_image?.prompt_match === `differs_from_shared_prompt`
            ? (0, Y.jsx)(v, {
                id: `image-gen.images-app.trending.prompt_variation.description.altered`,
                defaultMessage: `The same prompt may produce different images. This prompt was altered before sharing.`,
                description: `Disclosure that generation varies and the shared prompt was changed from the prompt used for the preview image`,
              })
            : (0, Y.jsx)(v, {
                id: `image-gen.images-app.trending.prompt_variation.description`,
                defaultMessage: `The same prompt may produce different images.`,
                description: `Disclosure that the same shared prompt may generate a different image`,
              }),
      })),
      (t[32] = l.generated_image?.prompt_match),
      (t[33] = D));
  let O;
  t[34] !== y || t[35] !== b || t[36] !== x || t[37] !== T || t[38] !== D
    ? ((O = (0, Y.jsxs)(`section`, {
        className: `mx-auto mt-12 flex w-full flex-col items-center px-4 text-center`,
        children: [y, b, x, T, D],
      })),
      (t[34] = y),
      (t[35] = b),
      (t[36] = x),
      (t[37] = T),
      (t[38] = D),
      (t[39] = O))
    : (O = t[39]);
  let k;
  return (
    t[40] !== _ || t[41] !== O
      ? ((k = (0, Y.jsxs)(Y.Fragment, { children: [_, O] })),
        (t[40] = _),
        (t[41] = O),
        (t[42] = k))
      : (k = t[42]),
    k
  );
}
var cn, Y;
function ln() {
  return (ln = e(() => {
    ((cn = H()), y(), A(), x(), W(), d(), (Y = I()));
  }))();
}
function un(e) {
  let t = (0, mn.c)(8),
    { conversationId: n, post: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = {
        kind: `chatgpt`,
        conversationId: n,
        browserTabMentionConversationId: null,
        routeConversationId: null,
      }),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] !== n || t[3] !== r
    ? ((a = (0, Z.jsx)(dn, { conversationId: n, post: r })),
      (t[2] = n),
      (t[3] = r),
      (t[4] = a))
    : (a = t[4]);
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, Z.jsx)(ie, { scope: be, value: i, children: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function dn(e) {
  let t = (0, mn.c)(97),
    { conversationId: r, post: o } = e,
    l = le(a),
    d = c(),
    f = ee(),
    p = oe(),
    m;
  t[0] === r
    ? (m = t[1])
    : ((m = { conversationId: r }), (t[0] = r), (t[1] = m));
  let h = Tt(m),
    [g, _] = (0, X.useState)(null),
    [v, y] = (0, X.useState)(!0),
    [b] = (0, X.useState)(pn),
    x;
  (t[2] === b ? (x = t[3]) : ((x = () => b.abort()), (t[2] = b), (t[3] = x)),
    Ke(x, b));
  let S = (0, X.useRef)(!1),
    C = (0, X.useRef)(!1),
    w = (0, X.useRef)(0),
    T = (0, X.useRef)(!1),
    E = re(xe, r),
    D = (0, X.useRef)(E),
    O = re($e, r),
    [k, te] = (0, X.useState)(null),
    A = o.attachments[0];
  if (A?.kind !== `prompt_share`) return null;
  let j = A.prompt_share,
    M = j.recipient_action,
    N = d.authMethod === `chatgpt`,
    ne = M?.image_input === `optional` || M?.image_input === `required`,
    ie;
  t[4] === N
    ? (ie = t[5])
    : ((ie = function () {
        return N ? !0 : (u(), !1);
      }),
      (t[4] = N),
      (t[5] = ie));
  let P = ie,
    ae;
  t[6] !== P || t[7] !== r || t[8] !== o || t[9] !== l
    ? ((ae = function () {
        return P()
          ? ((S.current ||=
              (he(l, { conversation: null, conversationId: r, post: o }),
              Ee(l, r, [`picture_v2`]),
              !0)),
            !0)
          : !1;
      }),
      (t[6] = P),
      (t[7] = r),
      (t[8] = o),
      (t[9] = l),
      (t[10] = ae))
    : (ae = t[10]);
  let I = ae,
    L;
  t[11] !== M?.submission ||
  t[12] !== h ||
  t[13] !== r ||
  t[14] !== o.id ||
  t[15] !== j.content ||
  t[16] !== l ||
  t[17] !== I
    ? ((L = function () {
        return (
          n(l, ve, {
            actor: Oe.CHATGPT_SHARE_FLOW_ACTOR_RECEIVER,
            action: Ze.CHATGPT_SHARE_FLOW_ACTION_CONTINUE_SELECTED,
            attachmentType: q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_IMAGE_SHARE,
            contentType: Ae.CHATGPT_SHARE_FLOW_CONTENT_TYPE_POST_SLICE,
            shareId: o.id,
          }),
          I()
            ? (tt(l, r),
              (D.current = null),
              h.setPromptText(j.content.prompt),
              (T.current = M?.submission === `auto_send`),
              !0)
            : !1
        );
      }),
      (t[11] = M?.submission),
      (t[12] = h),
      (t[13] = r),
      (t[14] = o.id),
      (t[15] = j.content),
      (t[16] = l),
      (t[17] = I),
      (t[18] = L))
    : (L = t[18]);
  let R = L,
    z;
  t[19] !== g || t[20] !== h || t[21] !== b.signal.aborted
    ? ((z = function (e) {
        b.signal.aborted ||
          h.view.isDestroyed ||
          ((0, hn.flushSync)(() => y(!1)),
          g?.submitPrompt(h.getText(), { fileUploadIds: e }));
      }),
      (t[19] = g),
      (t[20] = h),
      (t[21] = b.signal.aborted),
      (t[22] = z))
    : (z = t[22]);
  let B = z,
    ue;
  t[23] !== d.accountId ||
  t[24] !== d.userId ||
  t[25] !== h ||
  t[26] !== b.signal.aborted ||
  t[27] !== l
    ? ((ue = function () {
        return (
          !b.signal.aborted &&
          !h.view.isDestroyed &&
          l.get(se) === d.accountId &&
          l.get(ce) === d.userId &&
          l.get(i)?.pathname === l.value.pathname
        );
      }),
      (t[23] = d.accountId),
      (t[24] = d.userId),
      (t[25] = h),
      (t[26] = b.signal.aborted),
      (t[27] = l),
      (t[28] = ue))
    : (ue = t[28]);
  let V = ue,
    de;
  t[29] !== g ||
  t[30] !== h ||
  t[31] !== r ||
  t[32] !== V ||
  t[33] !== l ||
  t[34] !== E ||
  t[35] !== B
    ? ((de = function (e) {
        if (V() && D.current === E && l.get(xe, r) === E) {
          if (T.current) B(e);
          else {
            let e = E?.item.action ?? E?.group.action;
            ((T.current =
              e?.input_requirements?.source === `styles` &&
              (e.strategy ?? `auto_send`) === `auto_send`),
              Ne(l, r, h, E, { composer: g }));
          }
        }
      }),
      (t[29] = g),
      (t[30] = h),
      (t[31] = r),
      (t[32] = V),
      (t[33] = l),
      (t[34] = E),
      (t[35] = B),
      (t[36] = de))
    : (de = t[36]);
  let H = de,
    U;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, Z.jsx)(Le.MainContentLayout, { layout: `custom-titlebar` })),
      (t[37] = U))
    : (U = t[37]);
  let W =
      O ||
      k?.disabled !== !1 ||
      (v && (!N || M?.submission !== `auto_send` || !ne)),
    G;
  t[38] !== k || t[39] !== R || t[40] !== v
    ? ((G = (e) => {
        let t = v ? e.filter(fn) : e;
        t.length !== 0 && (!v || R()) && k?.onFilesDropped(t);
      }),
      (t[38] = k),
      (t[39] = R),
      (t[40] = v),
      (t[41] = G))
    : (G = t[41]);
  let K;
  t[42] !== ne ||
  t[43] !== M ||
  t[44] !== g ||
  t[45] !== h ||
  t[46] !== N ||
  t[47] !== O ||
  t[48] !== o.preview_image_url ||
  t[49] !== j ||
  t[50] !== l ||
  t[51] !== R ||
  t[52] !== v ||
  t[53] !== B
    ? ((K = v
        ? (0, Z.jsx)(sn, {
            promptShare: j,
            fallbackImageUrl: o.preview_image_url,
            isLoggedIn: N,
            disabled:
              N &&
              (O ||
                g == null ||
                (M?.submission === `auto_send` &&
                  M.image_input === `required` &&
                  !g.canOpenImagePicker)),
            imagePickerDisabled: O || g?.canOpenImagePicker !== !0,
            onTryPrompt: (e) => {
              R() &&
                (n(l, ot, {
                  promptId: j.prompt_share_id,
                  promptGroupId: `images_trending_template`,
                  promptGroupPresentation:
                    vt.CHATGPT_IMAGE_PROMPT_GROUP_PRESENTATION_TYPE_IMAGE_CARD,
                  position: 0,
                  surface: nt.CHATGPT_IMAGE_PROMPT_SENT_SURFACE_TYPE_IMAGES,
                }),
                T.current
                  ? ne && (M?.image_input === `required` || e)
                    ? g?.openFileDialog(!0)
                    : B([])
                  : ((0, hn.flushSync)(() => y(!1)), h.focus()));
            },
          })
        : null),
      (t[42] = ne),
      (t[43] = M),
      (t[44] = g),
      (t[45] = h),
      (t[46] = N),
      (t[47] = O),
      (t[48] = o.preview_image_url),
      (t[49] = j),
      (t[50] = l),
      (t[51] = R),
      (t[52] = v),
      (t[53] = B),
      (t[54] = K))
    : (K = t[54]);
  let fe;
  t[55] !== h ||
  t[56] !== r ||
  t[57] !== H ||
  t[58] !== f ||
  t[59] !== N ||
  t[60] !== b.signal ||
  t[61] !== p ||
  t[62] !== o.id ||
  t[63] !== j.content ||
  t[64] !== j.prompt_share_id ||
  t[65] !== l ||
  t[66] !== E ||
  t[67] !== v
    ? ((fe = N
        ? (0, Z.jsx)(`div`, {
            hidden: v,
            children: (0, Z.jsx)(gt, {
              children: (0, Z.jsx)(ct, {
                ref: _,
                autoPrepare: !1,
                composerController: h,
                conversationId: r,
                conversationOrigin: null,
                disableAutoFocus: !0,
                disableDraftPrepare: !0,
                hideModelPicker: !0,
                requiredSystemHints: [`picture_v2`],
                signal: b.signal,
                getMessageMetadata: () => {
                  if (
                    ((w.current = h.getPersistedText().length),
                    T.current || E != null)
                  )
                    return {
                      image_feature: `prompt`,
                      image_prompt_id: E?.item.id ?? j.prompt_share_id,
                      image_prompt_group_id:
                        E?.group.id ?? `images_trending_template`,
                      image_prompt_group_presentation:
                        E?.group.presentation ?? `image_card`,
                      image_send_uuid: crypto.randomUUID(),
                      ...((E?.item.action ?? E?.group.action)
                        ?.input_requirements?.source === `sketch`
                        ? { image_gen_flow_tags: [`sketch`] }
                        : {}),
                      ...(T.current ? { submission_mode: `auto_send` } : {}),
                    };
                },
                getSystemHintsForSubmission: (e) =>
                  E == null ? e : ge(E.item, e),
                onFileDropTargetChange: te,
                onFilesSelected: () => y(!1),
                onFilesUploaded: H,
                onSubmitAccepted: (e) => {
                  (C.current ||
                    ((C.current = !0),
                    at(
                      l,
                      {
                        shareId: o.id,
                        promptTextLength: j.content.prompt.length,
                      },
                      w.current,
                    ),
                    n(l, ve, {
                      actor: Oe.CHATGPT_SHARE_FLOW_ACTOR_RECEIVER,
                      action: Ze.CHATGPT_SHARE_FLOW_ACTION_FIRST_MESSAGE_SENT,
                      attachmentType:
                        q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_IMAGE_SHARE,
                      contentType:
                        Ae.CHATGPT_SHARE_FLOW_CONTENT_TYPE_POST_SLICE,
                      shareId: o.id,
                    })),
                    tt(l, r),
                    p(F(e)));
                },
                placeholder: f.formatMessage({
                  id: `images.composer.placeholder`,
                  defaultMessage: `Describe an image`,
                  description: `Placeholder in the Images page composer where a person describes an image to create`,
                }),
                showError: !0,
              }),
            }),
          })
        : null),
      (t[55] = h),
      (t[56] = r),
      (t[57] = H),
      (t[58] = f),
      (t[59] = N),
      (t[60] = b.signal),
      (t[61] = p),
      (t[62] = o.id),
      (t[63] = j.content),
      (t[64] = j.prompt_share_id),
      (t[65] = l),
      (t[66] = E),
      (t[67] = v),
      (t[68] = fe))
    : (fe = t[68]);
  let pe;
  t[69] !== O || t[70] !== v
    ? ((pe =
        v && O
          ? (0, Z.jsx)(`div`, {
              className: `flex h-14 items-center justify-center`,
              "aria-busy": !0,
              children: (0, Z.jsx)(s, { variant: `rays` }),
            })
          : null),
      (t[69] = O),
      (t[70] = v),
      (t[71] = pe))
    : (pe = t[71]);
  let me = !v && E == null,
    _e = N && (O || (k?.disabled ?? !0)),
    ye = k?.onFilesDropped,
    be;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (e) => {
        D.current = e;
        let t = e?.item.action ?? e?.group.action;
        ((T.current = t?.strategy === `auto_send`),
          e != null && !T.current && (0, hn.flushSync)(() => y(!1)));
      }),
      (t[72] = be))
    : (be = t[72]);
  let Se;
  t[73] !== P ||
  t[74] !== g ||
  t[75] !== h ||
  t[76] !== r ||
  t[77] !== H ||
  t[78] !== V ||
  t[79] !== j.prompt_share_id ||
  t[80] !== I ||
  t[81] !== B ||
  t[82] !== _e ||
  t[83] !== ye
    ? ((Se = (0, Z.jsx)(gn, {
        conversationId: r,
        composerController: h,
        composer: g,
        disabled: _e,
        excludedPromptId: j.prompt_share_id,
        promptPresentation: `dialog`,
        isConversationCurrent: V,
        onSubmitPrompt: B,
        onFilesDropped: ye,
        onReferenceImageSelected: H,
        onBeforeSelectPrompt: P,
        onBeforePrefillPrompt: I,
        onUploadSelectionChange: be,
      })),
      (t[73] = P),
      (t[74] = g),
      (t[75] = h),
      (t[76] = r),
      (t[77] = H),
      (t[78] = V),
      (t[79] = j.prompt_share_id),
      (t[80] = I),
      (t[81] = B),
      (t[82] = _e),
      (t[83] = ye),
      (t[84] = Se))
    : (Se = t[84]);
  let Ce;
  t[85] !== me || t[86] !== Se
    ? ((Ce = (0, Z.jsx)(`div`, {
        hidden: me,
        className: `px-4`,
        children: Se,
      })),
      (t[85] = me),
      (t[86] = Se),
      (t[87] = Ce))
    : (Ce = t[87]);
  let we;
  t[88] !== K || t[89] !== fe || t[90] !== pe || t[91] !== Ce
    ? ((we = (0, Z.jsxs)(`div`, {
        className: `flex flex-col gap-11 pt-10 pb-24`,
        children: [K, fe, pe, Ce],
      })),
      (t[88] = K),
      (t[89] = fe),
      (t[90] = pe),
      (t[91] = Ce),
      (t[92] = we))
    : (we = t[92]);
  let Te;
  return (
    t[93] !== W || t[94] !== G || t[95] !== we
      ? ((Te = (0, Z.jsxs)(Z.Fragment, {
          children: [
            U,
            (0, Z.jsx)(We, {
              children: (0, Z.jsx)(Mt, {
                scrollOrigin: `top`,
                children: (0, Z.jsx)(dt, {
                  className: `mx-auto w-full max-w-3xl`,
                  disabled: W,
                  onFilesDropped: G,
                  children: we,
                }),
              }),
            }),
          ],
        })),
        (t[93] = W),
        (t[94] = G),
        (t[95] = we),
        (t[96] = Te))
      : (Te = t[96]),
    Te
  );
}
function fn(e) {
  return e.type.startsWith(`image/`);
}
function pn() {
  return new AbortController();
}
var mn, X, hn, Z, gn;
function _n() {
  return (_n = e(() => {
    ((mn = H()),
      Ye(),
      _t(),
      Ve(),
      R(),
      (X = P()),
      (hn = T()),
      y(),
      A(),
      Qe(),
      B(),
      C(),
      S(),
      rt(),
      G(),
      m(),
      _(),
      N(),
      Te(),
      pe(),
      b(),
      Ge(),
      jt(),
      lt(),
      je(),
      ut(),
      Me(),
      Pe(),
      st(),
      Et(),
      V(),
      ln(),
      (Z = I()),
      (gn = D(et)));
  }))();
}
function vn(e) {
  if (e.attachments[0]?.kind === `prompt_share`)
    return { attachmentType: q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_IMAGE_SHARE };
  let t = new Set(e.attachments.map(yn)),
    n =
      t.size > 1
        ? q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_MIXED
        : t.values().next().value;
  if (n === q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_MESSAGE_SLICE) {
    let t = e.attachments.find(
        (e) => e.kind === `message_slice` && e.highlight != null,
      ),
      r = t?.kind === `message_slice` ? t.highlight : void 0;
    return {
      attachmentType: n,
      isHighlightShare: r != null,
      highlightMetadata:
        r == null
          ? void 0
          : {
              startUtf16: z(r.start),
              endUtf16: z(r.end),
              textPartIndex: z(r.text_part_index ?? 0),
            },
    };
  }
  if (n !== q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_WIDGET)
    return { attachmentType: n };
  let r = new Set(),
    i = new Set();
  for (let t of e.attachments) {
    if (t.kind !== `message_slice` || t.source_attachment_type !== `widget`)
      continue;
    let e = t.widget_name?.trim(),
      n = t.widget_type?.trim();
    (e && r.add(e), n && i.add(n));
  }
  let a = r.size === 1 ? r.values().next().value : void 0,
    o = i.size === 1 ? i.values().next().value : void 0;
  return {
    attachmentType: n,
    widgetMetadata: a || o ? { widgetName: a, widgetType: o } : void 0,
  };
}
function yn(e) {
  let t = e.kind;
  switch (
    (e.kind === `message_slice`
      ? (t = e.source_attachment_type ?? e.kind)
      : e.kind === `error` && (t = e.underlying_kind ?? e.kind),
    t)
  ) {
    case `message_slice`:
      return q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_MESSAGE_SLICE;
    case `widget`:
      return q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_WIDGET;
    case `prompt`:
      return q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_PROMPT;
    case `prompt_share`:
    case `image_share`:
      return q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_IMAGE_SHARE;
    case `media_generation`:
    case `sora`:
      return q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_MEDIA_GENERATION;
    case void 0:
    default:
      return q.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_OTHER;
  }
}
function bn() {
  return (bn = e(() => {
    (Ve(), ue());
  }))();
}
function xn() {
  let e = (0, Dn.c)(15),
    t = ee(),
    { postId: n } = de(),
    r = n === void 0 ? `` : n,
    i = c(),
    a = re(yt, i),
    o = a?.attachments[0],
    s;
  if (e[0] !== o || e[1] !== t || e[2] !== a) {
    let n =
      o?.kind === `prompt_share`
        ? o.prompt_share.content.title
        : a?.text?.trim() ||
          (o?.kind === `media_generation` ? o.title?.trim() : null);
    if (a == null) {
      let n;
      (e[4] === t
        ? (n = e[5])
        : ((n = t.formatMessage({
            id: `chatgptConversations.sharedPost.privateDocumentTitle`,
            defaultMessage: `ChatGPT - Privately Shared Content`,
            description: `Browser tab title when shared ChatGPT content is unavailable or has not loaded`,
          })),
          (e[4] = t),
          (e[5] = n)),
        (s = n));
    } else if (n)
      s = t.formatMessage(
        {
          id: `chatgptConversations.sharedPost.documentTitle`,
          defaultMessage: `ChatGPT - {title}`,
          description: `Browser tab title for shared ChatGPT content. The title is the share's text or image title.`,
        },
        { title: n },
      );
    else {
      let n;
      (e[6] === t
        ? (n = e[7])
        : ((n = t.formatMessage({
            id: `chatgptConversations.sharedPost.untitledDocumentTitle`,
            defaultMessage: `ChatGPT - Shared Content`,
            description: `Browser tab title for shared ChatGPT content without share text or an image title`,
          })),
          (e[6] = t),
          (e[7] = n)),
        (s = n));
    }
    ((e[0] = o), (e[1] = t), (e[2] = a), (e[3] = s));
  } else s = e[3];
  let l;
  e[8] === s
    ? (l = e[9])
    : ((l = (0, $.jsx)(Ot, { title: s })), (e[8] = s), (e[9] = l));
  let u = `${r}:${i.userId}:${i.accountId}`,
    d;
  e[10] === u
    ? (d = e[11])
    : ((d = (0, $.jsx)(Sn, {}, u)), (e[10] = u), (e[11] = d));
  let f;
  return (
    e[12] !== l || e[13] !== d
      ? ((f = (0, $.jsxs)($.Fragment, { children: [l, d] })),
        (e[12] = l),
        (e[13] = d),
        (e[14] = f))
      : (f = e[14]),
    f
  );
}
function Sn() {
  let e = (0, Dn.c)(123),
    r = le(a),
    i = ee(),
    o = c(),
    s = oe(),
    [l] = (0, Q.useState)(fe),
    u = (0, Q.useRef)(null),
    d = (0, Q.useRef)(!1),
    { postId: f } = de(),
    p = f === void 0 ? `` : f,
    { data: m, isError: h, isPending: _, refetch: y } = re(wt, o),
    b = re(yt, o),
    x = re(t, `1939400492`),
    S;
  e[0] === b?.attachments
    ? (S = e[1])
    : ((S = b?.attachments.flatMap(Tn)), (e[0] = b?.attachments), (e[1] = S));
  let C = S,
    w;
  e[2] === b?.attachments
    ? (w = e[3])
    : ((w = b?.attachments.some(wn) ?? !1),
      (e[2] = b?.attachments),
      (e[3] = w));
  let T = w,
    E = b?.id,
    D;
  e[4] !== l || e[5] !== b
    ? ((D = b == null ? null : xt(b, l)), (e[4] = l), (e[5] = b), (e[6] = D))
    : (D = e[6]);
  let O = D,
    k = b?.attachments[0],
    te;
  e[7] !== k || e[8] !== b?.attachments
    ? ((te =
        k?.kind === `prompt` &&
        k.prompt.trim().length > 0 &&
        b?.attachments.every(Cn)
          ? k
          : null),
      (e[7] = k),
      (e[8] = b?.attachments),
      (e[9] = te))
    : (te = e[9]);
  let A = te,
    M;
  e[10] !== k || e[11] !== b || e[12] !== A || e[13] !== x || e[14] !== r
    ? ((M = () => {
        if (b == null) return;
        if (
          (A != null &&
            it(r, {
              shareId: b.id,
              promptTextLength: A.prompt.length,
              sourceConversationIsWorkMode: A.source_conversation_is_work_mode,
            }),
          k?.kind === `prompt_share`)
        ) {
          if (x || !k.prompt_share.content.prompt.trim()) return;
          it(r, {
            shareId: b.id,
            promptTextLength: k.prompt_share.content.prompt.length,
          });
        }
        let e = b.attachments[0]?.kind;
        n(r, Yt, {
          postId: b.id,
          primaryAttachmentType: e,
          referrer: document.referrer || void 0,
        });
      }),
      (e[10] = k),
      (e[11] = b),
      (e[12] = A),
      (e[13] = x),
      (e[14] = r),
      (e[15] = M))
    : (M = e[15]);
  let N = (0, Q.useEffectEvent)(M),
    ne;
  e[16] !== N || e[17] !== E
    ? ((ne = () => {
        E != null && u.current !== E && ((u.current = E), N());
      }),
      (e[16] = N),
      (e[17] = E),
      (e[18] = ne))
    : (ne = e[18]);
  let P;
  (e[19] === E ? (P = e[20]) : ((P = [E]), (e[19] = E), (e[20] = P)),
    (0, Q.useEffect)(ne, P));
  let F;
  e[21] !== O ||
  e[22] !== k ||
  e[23] !== C ||
  e[24] !== b ||
  e[25] !== A ||
  e[26] !== x
    ? (b != null &&
        (k?.kind === `prompt_share`
          ? !x &&
            k.prompt_share.content.prompt.trim() &&
            (F =
              b.attachments.length === 1
                ? Xe.CHATGPT_SHARE_FLOW_AVAILABILITY_COMPLETE
                : Xe.CHATGPT_SHARE_FLOW_AVAILABILITY_PARTIAL)
          : A == null
            ? O == null
              ? C != null &&
                C.length > 0 &&
                (F =
                  C.length === b.attachments.length
                    ? Xe.CHATGPT_SHARE_FLOW_AVAILABILITY_COMPLETE
                    : Xe.CHATGPT_SHARE_FLOW_AVAILABILITY_PARTIAL)
              : (F = Xe.CHATGPT_SHARE_FLOW_AVAILABILITY_COMPLETE)
            : (F =
                b.attachments.length === 1
                  ? Xe.CHATGPT_SHARE_FLOW_AVAILABILITY_COMPLETE
                  : Xe.CHATGPT_SHARE_FLOW_AVAILABILITY_PARTIAL)),
      (e[21] = O),
      (e[22] = k),
      (e[23] = C),
      (e[24] = b),
      (e[25] = A),
      (e[26] = x),
      (e[27] = F))
    : (F = e[27]);
  let ae;
  e[28] !== o.authMethod ||
  e[29] !== o.isLoading ||
  e[30] !== o.requiresAuth ||
  e[31] !== F ||
  e[32] !== m ||
  e[33] !== k ||
  e[34] !== _ ||
  e[35] !== A
    ? ((ae =
        o.isLoading ||
        _ ||
        (m?.status === `unavailable` && m.reason !== `workspace`) ||
        (A != null && o.authMethod == null && o.requiresAuth) ||
        (k?.kind === `prompt_share` && !k.prompt_share.content.prompt.trim())
          ? null
          : (F ?? `failed`)),
      (e[28] = o.authMethod),
      (e[29] = o.isLoading),
      (e[30] = o.requiresAuth),
      (e[31] = F),
      (e[32] = m),
      (e[33] = k),
      (e[34] = _),
      (e[35] = A),
      (e[36] = ae))
    : (ae = e[36]);
  let I = ae,
    L;
  e[37] !== F || e[38] !== b || e[39] !== p || e[40] !== r
    ? ((L = () => {
        n(r, ve, {
          actor: Oe.CHATGPT_SHARE_FLOW_ACTOR_RECEIVER,
          ...(F == null
            ? {
                action: Ze.CHATGPT_SHARE_FLOW_ACTION_FAILED,
                failureReason:
                  Ce.CHATGPT_SHARE_FLOW_FAILURE_REASON_SHARED_CONTENT_LOAD_FAILED,
              }
            : {
                action: Ze.CHATGPT_SHARE_FLOW_ACTION_SHARED_CONTENT_VIEWED,
                availability: F,
              }),
          ...(b == null ? {} : vn(b)),
          contentType: Ae.CHATGPT_SHARE_FLOW_CONTENT_TYPE_POST_SLICE,
          shareId: b?.id ?? p,
        });
      }),
      (e[37] = F),
      (e[38] = b),
      (e[39] = p),
      (e[40] = r),
      (e[41] = L))
    : (L = e[41]);
  let R = (0, Q.useEffectEvent)(L),
    z;
  e[42] !== R || e[43] !== I
    ? ((z = () => {
        I == null || d.current || ((d.current = !0), R());
      }),
      (e[42] = R),
      (e[43] = I),
      (e[44] = z))
    : (z = e[44]);
  let se;
  (e[45] === I ? (se = e[46]) : ((se = [I]), (e[45] = I), (e[46] = se)),
    (0, Q.useEffect)(z, se));
  let ce;
  e[47] !== o.authMethod || e[48] !== i || e[49] !== s || e[50] !== r
    ? ((ce = (e) => {
        let t = r.get(j);
        (e === `deleted`
          ? t.warning(
              i.formatMessage({
                id: `chatgptConversations.sharedPost.deleted`,
                defaultMessage: `This shared message was deleted and is no longer available.`,
                description: `Toast when the owner deleted a publicly shared chat message`,
              }),
              { id: `shared-post-deleted`, duration: 5 },
            )
          : t.info(
              i.formatMessage(
                {
                  id: `globalToasts.sharedConversationInaccessible`,
                  defaultMessage: `{loggedIn, select, true {You don’t have access to this conversation. You may need to switch accounts.} other {Log in to view this conversation.}}`,
                  description: `Info toast when a shared conversation link cannot load. loggedIn indicates whether the user is signed in.`,
                },
                { loggedIn: o.authMethod === `chatgpt` },
              ),
            ),
          s(`/`, { replace: !0 }));
      }),
      (e[47] = o.authMethod),
      (e[48] = i),
      (e[49] = s),
      (e[50] = r),
      (e[51] = ce))
    : (ce = e[51]);
  let B = (0, Q.useEffectEvent)(ce),
    ue;
  e[52] !== o || e[53] !== B || e[54] !== r
    ? ((ue = () => {
        let e = null,
          t = !1,
          n = r.watch((n) => {
            let { get: r } = n,
              i = r(wt, o).data;
            if (i?.status === `unavailable` && i.reason !== `workspace` && !t) {
              ((t = !0), B(i.reason));
              return;
            }
            let a = r(yt, o);
            a != null &&
              a.id !== e &&
              ((e = a.id),
              a.attachments[0]?.kind === `prompt_share` &&
                !a.attachments[0].prompt_share.content.prompt.trim() &&
                B(`not_found`));
          });
        return () => {
          n();
          for (let e of r.get(St)) Re.closeTab(r, e, { recordCloseUndo: !1 });
          r.set(St, []);
        };
      }),
      (e[52] = o),
      (e[53] = B),
      (e[54] = r),
      (e[55] = ue))
    : (ue = e[55]);
  let V;
  if (
    (e[56] !== o || e[57] !== r
      ? ((V = [r, o]), (e[56] = o), (e[57] = r), (e[58] = V))
      : (V = e[58]),
    (0, Q.useEffect)(ue, V),
    o.isLoading || _)
  ) {
    let t;
    return (
      e[59] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(De, { fillParent: !0, debugName: `SharedContent` })),
          (e[59] = t))
        : (t = e[59]),
      t
    );
  }
  if (h) {
    let t;
    e[60] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(v, {
          id: `chatgptConversations.sharedPost.loadFailed`,
          defaultMessage: `Couldn’t load this shared content`,
          description: `Heading when a temporary error prevents shared ChatGPT content from loading`,
        })),
        (e[60] = t))
      : (t = e[60]);
    let n;
    e[61] === y
      ? (n = e[62])
      : ((n = () => void y()), (e[61] = y), (e[62] = n));
    let r;
    e[63] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(v, {
          id: `chatgptConversations.sharedPost.retry`,
          defaultMessage: `Try again`,
          description: `Button to retry loading shared ChatGPT content after a temporary error`,
        })),
        (e[63] = r))
      : (r = e[63]);
    let i;
    return (
      e[64] === n
        ? (i = e[65])
        : ((i = (0, $.jsx)(He, {
            className: `select-none`,
            layout: `page`,
            title: t,
            actions: (0, $.jsx)(g, {
              color: `secondary`,
              size: `large`,
              onClick: n,
              children: r,
            }),
          })),
          (e[64] = n),
          (e[65] = i)),
      i
    );
  }
  if (m?.status === `unavailable`) {
    let t;
    return (
      e[66] === m.reason
        ? (t = e[67])
        : ((t =
            m.reason === `workspace`
              ? (0, $.jsx)(rn, { reason: `workspace` })
              : (0, $.jsx)(De, {
                  fillParent: !0,
                  debugName: `SharedContentRedirect`,
                })),
          (e[66] = m.reason),
          (e[67] = t)),
      t
    );
  }
  if (b?.attachments[0]?.kind === `prompt_share` && x) {
    let t;
    return (
      e[68] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(rn, { reason: `general` })), (e[68] = t))
        : (t = e[68]),
      t
    );
  }
  if (b != null && A != null) {
    if (o.authMethod == null && o.requiresAuth) {
      let t;
      return (
        e[69] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, $.jsx)(pt, {})), (e[69] = t))
          : (t = e[69]),
        t
      );
    }
    let t;
    e[70] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(It, {})), (e[70] = t))
      : (t = e[70]);
    let n;
    e[71] === b.id
      ? (n = e[72])
      : ((n = (0, $.jsx)(Ft, { postId: b.id })), (e[71] = b.id), (e[72] = n));
    let i;
    e[73] !== l || e[74] !== r.value
      ? ((i = { ...r.value, routeKind: `chatgpt-thread`, conversationId: l }),
        (e[73] = l),
        (e[74] = r.value),
        (e[75] = i))
      : (i = e[75]);
    let a;
    e[76] === l
      ? (a = e[77])
      : ((a = {
          kind: `chatgpt`,
          conversationId: l,
          browserTabMentionConversationId: null,
          routeConversationId: null,
        }),
        (e[76] = l),
        (e[77] = a));
    let s;
    e[78] !== b || e[79] !== A
      ? ((s = (0, $.jsx)(En, { post: b, attachment: A })),
        (e[78] = b),
        (e[79] = A),
        (e[80] = s))
      : (s = e[80]);
    let c;
    e[81] !== a || e[82] !== s
      ? ((c = (0, $.jsx)(ie, { scope: be, value: a, children: s })),
        (e[81] = a),
        (e[82] = s),
        (e[83] = c))
      : (c = e[83]);
    let u;
    e[84] !== i || e[85] !== c
      ? ((u = (0, $.jsx)(Fe, { route: i, children: c })),
        (e[84] = i),
        (e[85] = c),
        (e[86] = u))
      : (u = e[86]);
    let d;
    return (
      e[87] !== n || e[88] !== u
        ? ((d = (0, $.jsxs)($.Fragment, { children: [t, n, u] })),
          (e[87] = n),
          (e[88] = u),
          (e[89] = d))
        : (d = e[89]),
      d
    );
  }
  if (
    b?.attachments[0]?.kind === `prompt_share` &&
    !x &&
    b.attachments[0].prompt_share.content.prompt.trim().length > 0
  ) {
    let t;
    e[90] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(It, {})), (e[90] = t))
      : (t = e[90]);
    let n;
    return (
      e[91] !== l || e[92] !== b
        ? ((n = (0, $.jsxs)($.Fragment, {
            children: [t, (0, $.jsx)(un, { conversationId: l, post: b })],
          })),
          (e[91] = l),
          (e[92] = b),
          (e[93] = n))
        : (n = e[93]),
      n
    );
  }
  if (b != null && O != null) {
    let t;
    return (
      e[94] === l
        ? (t = e[95])
        : ((t = (0, $.jsx)(Rt, {
            conversationId: l,
            isTemporaryChat: !1,
            sharedConversationId: null,
          })),
          (e[94] = l),
          (e[95] = t)),
      t
    );
  }
  if (b != null && C != null && C.length > 0) {
    let t;
    e[96] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(It, {})), (e[96] = t))
      : (t = e[96]);
    let n;
    e[97] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(Le.RightPanelOutlet, {
          children: (0, $.jsx)(Le.RightPanelTabs, {}),
        })),
        (e[97] = n))
      : (n = e[97]);
    let r;
    e[98] === l
      ? (r = e[99])
      : ((r = (0, $.jsx)(Vt, {
          conversationId: l,
          hasUserMessage: !0,
          isTemporaryChat: !1,
          regulatedConnectorKindOverride: null,
        })),
        (e[98] = l),
        (e[99] = r));
    let i;
    e[100] !== o.authMethod || e[101] !== l || e[102] !== b
      ? ((i =
          o.authMethod === `chatgpt`
            ? (0, $.jsx)(Zt, { conversationId: l, post: b })
            : null),
        (e[100] = o.authMethod),
        (e[101] = l),
        (e[102] = b),
        (e[103] = i))
      : (i = e[103]);
    let a;
    e[104] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, $.jsx)(Pt, {})), (e[104] = a))
      : (a = e[104]);
    let s;
    e[105] === l
      ? (s = e[106])
      : ((s = (0, $.jsxs)(`div`, {
          className: `flex min-h-full flex-1 flex-col gap-1.5 py-5`,
          children: [a, (0, $.jsx)(Gt, { conversationId: l })],
        })),
        (e[105] = l),
        (e[106] = s));
    let c;
    return (
      e[107] !== r || e[108] !== i || e[109] !== s
        ? ((c = (0, $.jsxs)($.Fragment, {
            children: [
              t,
              n,
              (0, $.jsx)(We, {
                children: (0, $.jsx)(Mt, {
                  threadEndContent: r,
                  footer: i,
                  children: s,
                }),
              }),
            ],
          })),
          (e[107] = r),
          (e[108] = i),
          (e[109] = s),
          (e[110] = c))
        : (c = e[110]),
      c
    );
  }
  let H;
  e[111] === T
    ? (H = e[112])
    : ((H = T
        ? (0, $.jsx)(v, {
            id: `chatgptConversations.sharedPost.unavailable`,
            defaultMessage: `This shared image is unavailable`,
            description: `Heading when a shared image was deleted, cannot load, or is unavailable`,
          })
        : (0, $.jsx)(v, {
            id: `chatgptConversations.sharedPost.unavailableContent`,
            defaultMessage: `This shared content is unavailable`,
            description: `Heading when shared ChatGPT content was deleted, cannot load, or is unavailable`,
          })),
      (e[111] = T),
      (e[112] = H));
  let U;
  e[113] === s
    ? (U = e[114])
    : ((U = () => {
        s(`/`);
      }),
      (e[113] = s),
      (e[114] = U));
  let W;
  e[115] === T
    ? (W = e[116])
    : ((W = T
        ? (0, $.jsx)(v, {
            id: `chatgptConversations.sharedPost.home`,
            defaultMessage: `Go to ChatGPT`,
            description: `Button to leave an unavailable shared image and open ChatGPT home`,
          })
        : (0, $.jsx)(v, {
            id: `chatgptConversations.sharedPost.homeContent`,
            defaultMessage: `Go to ChatGPT`,
            description: `Button to leave unavailable shared ChatGPT content and open ChatGPT home`,
          })),
      (e[115] = T),
      (e[116] = W));
  let G;
  e[117] !== U || e[118] !== W
    ? ((G = (0, $.jsx)(g, {
        color: `secondary`,
        size: `large`,
        onClick: U,
        children: W,
      })),
      (e[117] = U),
      (e[118] = W),
      (e[119] = G))
    : (G = e[119]);
  let K;
  return (
    e[120] !== H || e[121] !== G
      ? ((K = (0, $.jsx)(He, {
          className: `select-none`,
          layout: `page`,
          title: H,
          actions: G,
        })),
        (e[120] = H),
        (e[121] = G),
        (e[122] = K))
      : (K = e[122]),
    K
  );
}
function Cn(e) {
  return e.kind === `prompt`;
}
function wn(e) {
  return e.kind === `media_generation` && e.generation_type === `image_gen`;
}
function Tn(e) {
  return e.kind === `media_generation` &&
    e.generation_type === `image_gen` &&
    !e.output_blocked
    ? [e]
    : [];
}
function En(e) {
  let t = (0, Dn.c)(10),
    n = K(ke),
    r = K(h),
    i = K(o),
    a;
  t[0] !== n || t[1] !== e.attachment.prompt
    ? ((a = {
        conversationId: n,
        initialPrompt: e.attachment.prompt,
        initialPromptKind: `literal`,
      }),
      (t[0] = n),
      (t[1] = e.attachment.prompt),
      (t[2] = a))
    : (a = t[2]);
  let s = Tt(a),
    c =
      r ||
      (e.attachment.source_conversation_is_work_mode === !0 &&
        i.status === `allowed`)
        ? `work`
        : `chat`,
    l;
  t[3] !== s || t[4] !== e || t[5] !== c
    ? ((l = (0, $.jsx)(ft, {
        homeComposerController: s,
        homeComposerMode: c,
        sharedPrompt: e,
      })),
      (t[3] = s),
      (t[4] = e),
      (t[5] = c),
      (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] !== s || t[8] !== l
      ? ((u = (0, $.jsx)(Ue, { value: s, children: l })),
        (t[7] = s),
        (t[8] = l),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
var Dn, Q, $;
function On() {
  return (On = e(() => {
    ((Dn = H()),
      Ve(),
      Xt(),
      R(),
      (Q = P()),
      y(),
      A(),
      Qe(),
      ze(),
      ht(),
      r(),
      S(),
      Bt(),
      qe(),
      x(),
      Se(),
      O(),
      Dt(),
      mt(),
      me(),
      N(),
      pe(),
      b(),
      we(),
      w(),
      Ge(),
      jt(),
      Nt(),
      _e(),
      f(),
      st(),
      Et(),
      nn(),
      on(),
      Ht(),
      Lt(),
      _n(),
      zt(),
      bn(),
      Ct(),
      ($ = I()));
  }))();
}
On();
export { xn as ChatGptSharedPostPage };
//# sourceMappingURL=page-e88651362065.js.map
