import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $nt as n,
  $v as r,
  Aj as i,
  BT as a,
  Bnt as o,
  Cen as s,
  D$ as c,
  DCt as l,
  Din as u,
  Dj as d,
  ET as f,
  Ev as p,
  GJt as m,
  Gx as h,
  HMt as g,
  Hcn as _,
  Hpt as v,
  KJt as y,
  KNt as b,
  LE as x,
  LV as S,
  ME as C,
  Nin as w,
  OCt as T,
  Oin as E,
  P$ as D,
  PE as O,
  Qcn as k,
  Qnt as A,
  RE as j,
  RV as M,
  Rin as ee,
  Rst as N,
  Sen as P,
  Sin as F,
  Stn as te,
  TT as ne,
  UPt as re,
  Ucn as I,
  Ux as L,
  Vnt as ie,
  Vpt as R,
  WMt as ae,
  XA as oe,
  YPt as se,
  ZA as ce,
  ZRt as z,
  Zv as le,
  _7t as ue,
  _Yt as de,
  aC as fe,
  cE as pe,
  cfn as me,
  dE as he,
  eln as ge,
  f7t as _e,
  fE as ve,
  gYt as ye,
  hW as be,
  iC as xe,
  l8 as Se,
  lE as Ce,
  l_ as we,
  m7t as Te,
  ny as Ee,
  ox as De,
  pE as Oe,
  pW as ke,
  sfn as B,
  ty as Ae,
  u_ as je,
  vtt as Me,
  xtn as Ne,
  y7t as Pe,
  zT as V,
  zst as H,
} from "./app-shared-122c56612a72.js";
import {
  $In as U,
  $d as W,
  Cr as Fe,
  Dhn as G,
  Dr as K,
  Ehn as q,
  Er as Ie,
  F2 as J,
  HIn as Le,
  I2 as Re,
  JZt as ze,
  Ju as Y,
  K as Be,
  Kbt as Ve,
  P2 as He,
  SFn as Ue,
  Sr as We,
  Tr as Ge,
  U as Ke,
  V as qe,
  W as Je,
  Wxn as Ye,
  Xw as Xe,
  Zw as Ze,
  _Ln as Qe,
  _f as $e,
  _r as et,
  ar as tt,
  avn as nt,
  br as rt,
  cr as it,
  dL as at,
  dP as ot,
  dr as st,
  eQt as ct,
  eT as lt,
  ef as ut,
  ir as dt,
  ivn as ft,
  j2 as pt,
  jr as mt,
  kr as ht,
  nr as gt,
  oQt as _t,
  oc as X,
  or as vt,
  qbt as yt,
  qu as bt,
  rAn as xt,
  rr as St,
  sAn as Ct,
  sc as wt,
  tQt as Tt,
  uL as Et,
  uP as Dt,
  vFn as Ot,
  vLn as kt,
  vf as At,
  vr as jt,
  wr as Mt,
  zQt as Nt,
} from "./app-initial-69cd8dbddec5.js";
import { Am as Pt, Mm as Ft } from "./app-primary-1a9a7a89414a.js";
import { n as It, t as Lt } from "./image-loading-state-6a89c07f66ba.js";
import {
  n as Rt,
  t as zt,
} from "./generated-image-placeholder-6f1e50ba9d0c.js";
import { n as Bt, t as Vt } from "./generated-image-source-3981c1fd9c6a.js";
import {
  n as Ht,
  t as Ut,
} from "./generated-image-context-menu-dc7998d82da8.js";
import { r as Wt, t as Gt } from "./image-data-d2b5879ae2fb.js";
import { n as Kt, t as qt } from "./image-edit-toolbar-2aedf6299baf.js";
import { n as Jt, t as Yt } from "./deleted-image-placeholder-b1b63c145756.js";
import {
  a as Xt,
  c as Zt,
  d as Qt,
  f as $t,
  i as en,
  l as tn,
  n as nn,
  o as rn,
  r as an,
  s as on,
  t as sn,
  u as cn,
} from "./image-side-panel-71c65b9e2f4b.js";
async function ln(
  e,
  {
    hostId: t,
    image: n,
    imageAssetResolver: r,
    onFailure: i,
    queryClient: a,
    updateComments: o,
  },
) {
  let s = dt(n.id);
  (o(un(e, s)).length > 0 &&
    !(await it(e, {
      displaySrc: n.previewSrc,
      hostId: t,
      image: n,
      imageAssetResolver: r,
      onFailure: i,
      queryClient: a,
    }))) ||
    wt(
      {
        composerScope: e,
        absoluteImageFilePath: ke(n.src),
        attachmentId: s,
        attachmentSrc: n.src,
        downloadFileName: tt(n),
        downloadSrc: n.src,
        hostId: t,
        isCloudComposer: e.get(_t) === `cloud`,
        queryClient: a,
        src: n.previewSrc,
      },
      o(un(e, s)),
    );
}
function un(e, t) {
  return e.get(Tt).find((e) => e.attachmentId === t)?.comments ?? [];
}
function dn() {
  return (dn = e(() => {
    (Nt(), be(), vt(), X());
  }))();
}
function fn(e) {
  let t = (0, mn.c)(32),
    {
      active: n,
      comments: r,
      conversationId: i,
      image: a,
      imageAssetResolver: o,
      imageRef: s,
      isDraftActive: c,
      isViewTransitioning: l,
      selected: u,
      tool: d,
      onActivate: f,
      onAddToChat: p,
      onDeleteComment: m,
      onDraftActiveChange: h,
      onSubmitComment: g,
    } = e,
    v = Te(Le),
    y = ee(),
    b;
  t[0] !== i || t[1] !== a.previewSrc || t[2] !== o
    ? ((b = {
        src: a.previewSrc,
        conversationId: i,
        imageAssetResolver: o,
        shouldLoadFileDataUrl: !1,
      }),
      (t[0] = i),
      (t[1] = a.previewSrc),
      (t[2] = o),
      (t[3] = b))
    : (b = t[3]);
  let { previewSrc: x } = Bt(b),
    S = x ?? a.previewSrc,
    C;
  t[4] !== S ||
  t[5] !== a ||
  t[6] !== o ||
  t[7] !== y ||
  t[8] !== p ||
  t[9] !== v
    ? ((C = () =>
        Ut(v, {
          displaySrc: S,
          image: a,
          imageAssetResolver: o,
          intl: y,
          onAddToChat: p,
        })),
      (t[4] = S),
      (t[5] = a),
      (t[6] = o),
      (t[7] = y),
      (t[8] = p),
      (t[9] = v),
      (t[10] = C))
    : (C = t[10]);
  let w = l && `z-10`,
    T;
  t[11] === w
    ? (T = t[12])
    : ((T = _(`relative max-w-full shrink-0`, w)), (t[11] = w), (t[12] = T));
  let E;
  t[13] !== n ||
  t[14] !== r ||
  t[15] !== S ||
  t[16] !== a ||
  t[17] !== s ||
  t[18] !== c ||
  t[19] !== f ||
  t[20] !== m ||
  t[21] !== h ||
  t[22] !== g ||
  t[23] !== u ||
  t[24] !== d
    ? ((E =
        d === `comment` && Ge(a).canEdit
          ? (0, hn.jsx)(`div`, {
              className: _(
                `relative flex max-w-full shrink-0 items-center rounded-xl bg-surface-secondary/85 outline-none`,
                (c || r.length > 0) && `ring-2 ring-chart-blue`,
              ),
              onContextMenuCapture: pn,
              children: (0, hn.jsx)(Qt, {
                alt: a.alt,
                comments: r,
                imageRef: s,
                isDraftActive: c,
                layout: `playground`,
                onDraftActiveChange: h,
                referrerPolicy: `no-referrer`,
                src: S,
                onDeleteComment: m,
                onSubmitComment: g,
              }),
            })
          : (0, hn.jsxs)(`button`, {
              ref: s,
              type: `button`,
              "aria-label": a.alt,
              "aria-pressed": d === `select` ? u : n,
              className: _(
                `relative block max-w-full shrink-0 cursor-interaction overflow-hidden rounded-xl bg-surface-secondary/85 outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.995]`,
                (d === `select` ? u : n) && `ring-2 ring-chart-blue`,
              ),
              onClick: () => {
                f(S);
              },
              children: [
                (0, hn.jsx)(`img`, {
                  alt: ``,
                  className: `block h-auto !max-h-[292px] w-auto max-w-full object-contain`,
                  decoding: `async`,
                  draggable: !1,
                  referrerPolicy: `no-referrer`,
                  src: S,
                }),
                d === `select` && u
                  ? (0, hn.jsx)(`span`, {
                      className: `absolute top-2 right-2 rounded-full bg-surface text-chart-blue shadow-sm`,
                      children: (0, hn.jsx)(we, { className: `size-5` }),
                    })
                  : null,
              ],
            })),
      (t[13] = n),
      (t[14] = r),
      (t[15] = S),
      (t[16] = a),
      (t[17] = s),
      (t[18] = c),
      (t[19] = f),
      (t[20] = m),
      (t[21] = h),
      (t[22] = g),
      (t[23] = u),
      (t[24] = d),
      (t[25] = E))
    : (E = t[25]);
  let D;
  t[26] !== T || t[27] !== E
    ? ((D = (0, hn.jsx)(`div`, { className: T, children: E })),
      (t[26] = T),
      (t[27] = E),
      (t[28] = D))
    : (D = t[28]);
  let O;
  return (
    t[29] !== C || t[30] !== D
      ? ((O = (0, hn.jsx)(xe, { getItems: C, children: D })),
        (t[29] = C),
        (t[30] = D),
        (t[31] = O))
      : (O = t[31]),
    O
  );
}
function pn(e) {
  e.target instanceof HTMLElement &&
    (e.target.isContentEditable ||
      e.target.closest(`input, textarea, [contenteditable='true']`) != null) &&
    e.stopPropagation();
}
var mn, hn;
function gn() {
  return (gn = e(() => {
    ((mn = B()),
      I(),
      _e(),
      E(),
      fe(),
      je(),
      Ie(),
      U(),
      Ht(),
      Vt(),
      $t(),
      (hn = ge()));
  }))();
}
var _n, vn;
function yn() {
  return (yn = e(() => {
    (me(),
      (_n = ge()),
      (vn = (e) =>
        (0, _n.jsx)(`svg`, {
          width: 13,
          height: 13,
          viewBox: `0 0 13 13`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, _n.jsx)(`path`, {
            d: `M0 2.44444C0 1.09442 1.09442 0 2.44444 0H3.33333C3.70152 0 4 0.298477 4 0.666667C4 1.03486 3.70152 1.33333 3.33333 1.33333H2.44444C1.83079 1.33333 1.33333 1.83079 1.33333 2.44444V3.33333C1.33333 3.70152 1.03486 4 0.666667 4C0.298477 4 0 3.70152 0 3.33333V2.44444ZM8 0.666667C8 0.298477 8.29848 0 8.66667 0H9.55556C10.9056 0 12 1.09442 12 2.44444V3.33333C12 3.70152 11.7015 4 11.3333 4C10.9651 4 10.6667 3.70152 10.6667 3.33333V2.44444C10.6667 1.83079 10.1692 1.33333 9.55556 1.33333H8.66667C8.29848 1.33333 8 1.03486 8 0.666667ZM7.09363 7.09256L8.43971 10.9065L9.0609 9.57534C9.16686 9.34829 9.34937 9.16578 9.57642 9.05983L10.9075 8.43864L7.09363 7.09256ZM5.65074 7.01053C5.35243 6.16531 6.16639 5.35136 7.01161 5.64967L11.9666 7.39849C12.8673 7.71639 12.9282 8.96701 12.0627 9.37094L10.2281 10.2271L9.37202 12.0616C8.96808 12.9272 7.71747 12.8663 7.39956 11.9655L5.65074 7.01053ZM0.666667 8C1.03486 8 1.33333 8.29848 1.33333 8.66667V9.55556C1.33333 10.1692 1.83079 10.6667 2.44444 10.6667H3.33333C3.70152 10.6667 4 10.9651 4 11.3333C4 11.7015 3.70152 12 3.33333 12H2.44444C1.09442 12 0 10.9056 0 9.55556V8.66667C0 8.29848 0.298477 8 0.666667 8Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function bn(e) {
  let t = (0, xn.c)(50),
    {
      activeTool: n,
      commentCount: r,
      isUnifiedViewerEnabled: i,
      onActiveToolChange: a,
    } = e,
    o = i !== void 0 && i,
    s = ee(),
    c = o ? `ghostSecondary` : `ghostActive`,
    l = o ? `imageToolbar` : `composerSm`,
    u = o ? `large` : `default`,
    d;
  t[0] !== c || t[1] !== l || t[2] !== u
    ? ((d = { color: c, size: l, radius: u }),
      (t[0] = c),
      (t[1] = l),
      (t[2] = u),
      (t[3] = d))
    : (d = t[3]);
  let f = d,
    p = o ? `[@container_(max-width:450px)]:sr-only` : `text-base`,
    m;
  t[4] === s
    ? (m = t[5])
    : ((m = s.formatMessage({
        id: `codex.localConversation.imagePlayground.tools`,
        defaultMessage: `Image playground tools`,
        description: `Accessible label for the image playground toolbar.`,
      })),
      (t[4] = s),
      (t[5] = m));
  let h = m;
  if (n === `comment`) {
    let e;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Sn.jsx)(w, {
          id: `codex.localConversation.imagePlayground.commentHelper`,
          defaultMessage: `Add comments on multiple images to batch edit them`,
          description: `Helper text shown in canvas comment mode before the user has added comments to any images.`,
        })),
        (t[6] = e))
      : (e = t[6]);
    let n;
    t[7] === a
      ? (n = t[8])
      : ((n = () => {
          a(`navigate`);
        }),
        (t[7] = a),
        (t[8] = n));
    let i = o ? `embedded` : `compact`,
      s;
    return (
      t[9] !== r || t[10] !== n || t[11] !== i || t[12] !== h
        ? ((s = (0, Sn.jsx)(tn, {
            ariaLabel: h,
            commentCount: r,
            emptyMessage: e,
            onCancel: n,
            variant: i,
          })),
          (t[9] = r),
          (t[10] = n),
          (t[11] = i),
          (t[12] = h),
          (t[13] = s))
        : (s = t[13]),
      s
    );
  }
  let g = o ? `embedded` : `compact`,
    _;
  t[14] !== s || t[15] !== o
    ? ((_ = o ? s.formatMessage(Cn.comment) : void 0),
      (t[14] = s),
      (t[15] = o),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  t[17] === a
    ? (v = t[18])
    : ((v = () => {
        a(`comment`);
      }),
      (t[17] = a),
      (t[18] = v));
  let y;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Sn.jsx)(x, { "aria-hidden": !1, asset: N })), (t[19] = y))
    : (y = t[19]);
  let b;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Sn.jsx)(w, { ...Cn.comment })), (t[20] = b))
    : (b = t[20]);
  let S;
  t[21] === p
    ? (S = t[22])
    : ((S = (0, Sn.jsx)(`span`, { className: p, children: b })),
      (t[21] = p),
      (t[22] = S));
  let T;
  t[23] !== f || t[24] !== S || t[25] !== _ || t[26] !== v
    ? ((T = (0, Sn.jsxs)(C, { ...f, title: _, onClick: v, children: [y, S] })),
      (t[23] = f),
      (t[24] = S),
      (t[25] = _),
      (t[26] = v),
      (t[27] = T))
    : (T = t[27]);
  let E = n === `select`,
    D = n === `select` ? `secondary` : f.color,
    O;
  t[28] !== s || t[29] !== o
    ? ((O = o ? s.formatMessage(Cn.multiSelect) : void 0),
      (t[28] = s),
      (t[29] = o),
      (t[30] = O))
    : (O = t[30]);
  let k;
  t[31] !== n || t[32] !== a
    ? ((k = () => {
        a(n === `select` ? `navigate` : `select`);
      }),
      (t[31] = n),
      (t[32] = a),
      (t[33] = k))
    : (k = t[33]);
  let A;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Sn.jsx)(vn, {})), (t[34] = A))
    : (A = t[34]);
  let j;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Sn.jsx)(w, { ...Cn.multiSelect })), (t[35] = j))
    : (j = t[35]);
  let M;
  t[36] === p
    ? (M = t[37])
    : ((M = (0, Sn.jsx)(`span`, { className: p, children: j })),
      (t[36] = p),
      (t[37] = M));
  let P;
  t[38] !== f ||
  t[39] !== E ||
  t[40] !== D ||
  t[41] !== O ||
  t[42] !== k ||
  t[43] !== M
    ? ((P = (0, Sn.jsxs)(C, {
        ...f,
        "aria-pressed": E,
        color: D,
        title: O,
        onClick: k,
        children: [A, M],
      })),
      (t[38] = f),
      (t[39] = E),
      (t[40] = D),
      (t[41] = O),
      (t[42] = k),
      (t[43] = M),
      (t[44] = P))
    : (P = t[44]);
  let F;
  return (
    t[45] !== T || t[46] !== P || t[47] !== g || t[48] !== h
      ? ((F = (0, Sn.jsxs)(qt, { ariaLabel: h, variant: g, children: [T, P] })),
        (t[45] = T),
        (t[46] = P),
        (t[47] = g),
        (t[48] = h),
        (t[49] = F))
      : (F = t[49]),
    F
  );
}
var xn, Sn, Cn;
function wn() {
  return (wn = e(() => {
    ((xn = B()),
      H(),
      E(),
      O(),
      j(),
      yn(),
      cn(),
      Kt(),
      (Sn = ge()),
      (Cn = u({
        comment: {
          id: `codex.localConversation.imagePlayground.commentAction`,
          defaultMessage: `Comment`,
          description: `Toolbar action that enters canvas image comment mode.`,
        },
        multiSelect: {
          id: `codex.localConversation.imagePlayground.multiSelectAction`,
          defaultMessage: `Multi-select`,
          description: `Toolbar action that enters canvas image multi-select mode.`,
        },
      })));
  }))();
}
function Tn(e) {
  let t = (0, En.c)(29),
    {
      children: n,
      onZoomPercentChange: i,
      renderHeader: a,
      toolbar: o,
      zoomPercent: s,
    } = e,
    c;
  t[0] !== i || t[1] !== s
    ? ((c = { onZoomPercentChange: i, zoomPercent: s }),
      (t[0] = i),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let {
      zoomTargetRef: l,
      handleClickCapture: u,
      handlePointerMoveCapture: d,
      setScrollContainerRef: f,
      setZoomAtViewportCenter: p,
    } = Zt(c),
    m;
  t[3] !== a || t[4] !== p || t[5] !== s
    ? ((m =
        a == null
          ? (0, Dn.jsx)(`div`, {
              className: `absolute top-2 right-2 z-40 flex h-8 items-center`,
              children: (0, Dn.jsx)(r, {
                zoomPercent: s,
                onZoomPercentChange: p,
              }),
            })
          : a(
              (0, Dn.jsx)(le, {
                zoomOptions: [25, 50, 100, 150, 200],
                zoomPercent: s,
                onZoomPercentChange: p,
              }),
            )),
      (t[3] = a),
      (t[4] = p),
      (t[5] = s),
      (t[6] = m))
    : (m = t[6]);
  let h = a == null ? `contents` : `relative flex min-h-0 flex-1 flex-col`,
    g =
      a == null
        ? `scroll-pt-14 ps-3 pe-16 pt-[max(calc(var(--spacing)*14),var(--right-panel-composer-overlay-top-reserve,0px))] pb-[calc(var(--right-panel-composer-overlay-reserve,0px)+var(--spacing)*6)]`
        : `scroll-pt-6 px-3 py-6`,
    v;
  t[7] === g
    ? (v = t[8])
    : ((v = _(`h-full min-h-0 overflow-auto`, g)), (t[7] = g), (t[8] = v));
  let y = s / 100,
    b;
  t[9] === y ? (b = t[10]) : ((b = { zoom: y }), (t[9] = y), (t[10] = b));
  let x;
  t[11] !== n || t[12] !== b || t[13] !== l
    ? ((x = (0, Dn.jsx)(`div`, {
        ref: l,
        className: `flex min-w-max flex-col items-start gap-6`,
        style: b,
        children: n,
      })),
      (t[11] = n),
      (t[12] = b),
      (t[13] = l),
      (t[14] = x))
    : (x = t[14]);
  let S;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Dn.jsx)(`div`, { className: `h-1/2` })), (t[15] = S))
    : (S = t[15]);
  let C;
  t[16] !== u || t[17] !== d || t[18] !== f || t[19] !== v || t[20] !== x
    ? ((C = (0, Dn.jsxs)(`div`, {
        ref: f,
        "data-generated-image-playground-scroll": !0,
        className: v,
        onClickCapture: u,
        onPointerMoveCapture: d,
        children: [x, S],
      })),
      (t[16] = u),
      (t[17] = d),
      (t[18] = f),
      (t[19] = v),
      (t[20] = x),
      (t[21] = C))
    : (C = t[21]);
  let w;
  t[22] !== C || t[23] !== h || t[24] !== o
    ? ((w = (0, Dn.jsxs)(`div`, { className: h, children: [o, C] })),
      (t[22] = C),
      (t[23] = h),
      (t[24] = o),
      (t[25] = w))
    : (w = t[25]);
  let T;
  return (
    t[26] !== w || t[27] !== m
      ? ((T = (0, Dn.jsxs)(Dn.Fragment, { children: [m, w] })),
        (t[26] = w),
        (t[27] = m),
        (t[28] = T))
      : (T = t[28]),
    T
  );
}
var En, Dn;
function On() {
  return (On = e(() => {
    ((En = B()), I(), p(), Ae(), on(), (Dn = ge()));
  }))();
}
function kn(e) {
  let t = (0, Nn.c)(142),
    {
      activeImageId: n,
      conversationId: r,
      focusedImageRef: i,
      groups: a,
      imageAssetResolver: o,
      initialTool: c,
      isViewTransitioning: l,
      onGeneratedImageSelection: u,
      onSelectImage: d,
      onZoomPercentChange: p,
      renderHeader: m,
      zoomPercent: h,
    } = e,
    g = c === void 0 ? `navigate` : c,
    v = Te(Le),
    y = de(),
    b = ee(),
    x = m != null,
    [S, C] = (0, Pn.useState)(null),
    w;
  t[0] !== r || t[1] !== b || t[2] !== v
    ? ((w = { scope: v, conversationId: r, intl: b }),
      (t[0] = r),
      (t[1] = b),
      (t[2] = v),
      (t[3] = w))
    : (w = t[3]);
  let { notifyImageInputUnsupported: T, supportsImageInputs: E } = At(w),
    D = ue(oe, r) ?? `local`,
    O = Pe(ze),
    k = Pe(ct),
    A = Pe(Tt),
    [j, M] = (0, Pn.useState)(g),
    [N, P] = (0, Pn.useState)(null),
    F = (0, Pn.useRef)(null),
    [te, ne] = (0, Pn.useState)(O);
  te !== O && (ne(O), M(`navigate`), P(null));
  let re;
  t[4] === k
    ? (re = t[5])
    : ((re = new Set(k.map(jn))), (t[4] = k), (t[5] = re));
  let I = re,
    L;
  t[6] === A ? (L = t[7]) : ((L = new Map(A.map(An))), (t[6] = A), (t[7] = L));
  let ie = L,
    R,
    ae,
    ce;
  if (t[8] !== n || t[9] !== a) {
    ((R = new Set()), (ae = []));
    for (let e of a)
      for (let t of e.images) t.loading || (ae.push(t), R.add(dt(t.id)));
    let e;
    (t[13] === n
      ? (e = t[14])
      : ((e = (e) => e.id === n), (t[13] = n), (t[14] = e)),
      (ce = ae.find(e)),
      (t[8] = n),
      (t[9] = a),
      (t[10] = R),
      (t[11] = ae),
      (t[12] = ce));
  } else ((R = t[10]), (ae = t[11]), (ce = t[12]));
  let z = ce,
    le;
  if (t[15] !== A || t[16] !== R) {
    let e;
    (t[18] === R
      ? (e = t[19])
      : ((e = (e, t) => (R.has(t.attachmentId) ? e + t.comments.length : e)),
        (t[18] = R),
        (t[19] = e)),
      (le = A.reduce(e, 0)),
      (t[15] = A),
      (t[16] = R),
      (t[17] = le));
  } else le = t[17];
  let fe = le,
    pe;
  t[20] !== b || t[21] !== v
    ? ((pe = () => {
        v.get(se).danger(
          b.formatMessage({
            id: `codex.localConversation.imagePlayground.commentFailed`,
            defaultMessage: `Could not add image comment`,
            description: `Error shown when an image comment could not be added in the image playground.`,
          }),
          {
            errorAnalytics: {
              toastId: `codex.localConversation.imagePlayground.commentFailed`,
            },
          },
        );
      }),
      (t[20] = b),
      (t[21] = v),
      (t[22] = pe))
    : (pe = t[22]);
  let me = Ce(pe),
    he;
  t[23] !== b || t[24] !== v
    ? ((he = () => {
        v.get(se).danger(
          b.formatMessage({
            id: `codex.localConversation.imagePlayground.selectFailed`,
            defaultMessage: `Could not select image`,
            description: `Error shown when a generated image could not be added to the composer.`,
          }),
          {
            errorAnalytics: {
              toastId: `codex.localConversation.imagePlayground.selectFailed`,
            },
          },
        );
      }),
      (t[23] = b),
      (t[24] = v),
      (t[25] = he))
    : (he = t[25]);
  let ge = Ce(he),
    _e;
  t[26] !== T || t[27] !== u || t[28] !== E
    ? ((_e = () => (E ? (u?.(), !0) : (T(), !1))),
      (t[26] = T),
      (t[27] = u),
      (t[28] = E),
      (t[29] = _e))
    : (_e = t[29]);
  let ve = Ce(_e),
    ye;
  t[30] !== D ||
  t[31] !== o ||
  t[32] !== u ||
  t[33] !== y ||
  t[34] !== v ||
  t[35] !== ge
    ? ((ye = (e, t, n) => {
        (u?.(),
          it(v, {
            displaySrc: t,
            hostId: D,
            image: e,
            imageAssetResolver: o,
            onFailure: ge,
            queryClient: y,
            selectionMode: n,
          }));
      }),
      (t[30] = D),
      (t[31] = o),
      (t[32] = u),
      (t[33] = y),
      (t[34] = v),
      (t[35] = ge),
      (t[36] = ye))
    : (ye = t[36]);
  let be = Ce(ye),
    xe;
  t[37] !== z || t[38] !== j || t[39] !== be || t[40] !== v || t[41] !== E
    ? ((xe = (e) => {
        if (e != null && j === `navigate` && E && z != null) {
          if (!Ge(z).canSelect) {
            (gt(v), (F.current = null));
            return;
          }
          be(z, z.previewSrc, `single`);
        }
      }),
      (t[37] = z),
      (t[38] = j),
      (t[39] = be),
      (t[40] = v),
      (t[41] = E),
      (t[42] = xe))
    : (xe = t[42]);
  let Se = Ce(xe),
    we = E ? Se : void 0,
    Ee;
  t[43] !== i || t[44] !== we
    ? ((Ee = f(i, we)), (t[43] = i), (t[44] = we), (t[45] = Ee))
    : (Ee = t[45]);
  let De = Ee,
    Oe;
  t[46] !== j ||
  t[47] !== be ||
  t[48] !== T ||
  t[49] !== d ||
  t[50] !== v ||
  t[51] !== E
    ? ((Oe = (e, t, n) => {
        if (!Ge(e).canSelect) {
          (gt(v), (F.current = null), d(e));
          return;
        }
        if (j === `navigate`) {
          (d(e), E && be(e, n, `single`));
          return;
        }
        if (t) {
          (St(v, e.id), F.current?.image.id === e.id && (F.current = null));
          return;
        }
        if (!E) {
          T();
          return;
        }
        ((F.current = { displaySrc: n, image: e }), be(e, n, `multiple`));
      }),
      (t[46] = j),
      (t[47] = be),
      (t[48] = T),
      (t[49] = d),
      (t[50] = v),
      (t[51] = E),
      (t[52] = Oe))
    : (Oe = t[52]);
  let ke = Ce(Oe),
    B;
  t[53] !== D || t[54] !== o || t[55] !== y || t[56] !== v || t[57] !== me
    ? ((B = (e, t) => {
        ln(v, {
          hostId: D,
          image: e,
          imageAssetResolver: o,
          onFailure: me,
          queryClient: y,
          updateComments: (e) => e.filter((e) => e.id !== t),
        });
      }),
      (t[53] = D),
      (t[54] = o),
      (t[55] = y),
      (t[56] = v),
      (t[57] = me),
      (t[58] = B))
    : (B = t[58]);
  let Ae = Ce(B),
    je;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (e, t) => {
        P(t ? e : null);
      }),
      (t[59] = je))
    : (je = t[59]);
  let Me = Ce(je),
    Ne;
  t[60] !== D ||
  t[61] !== o ||
  t[62] !== T ||
  t[63] !== y ||
  t[64] !== v ||
  t[65] !== me ||
  t[66] !== E
    ? ((Ne = (e, t) => {
        if (!E) {
          T();
          return;
        }
        let n = { ...t, id: t.id ?? s() };
        ln(v, {
          hostId: D,
          image: e,
          imageAssetResolver: o,
          onFailure: me,
          queryClient: y,
          updateComments: (e) =>
            t.id == null ? [...e, n] : e.map((e) => (e.id === t.id ? n : e)),
        });
      }),
      (t[60] = D),
      (t[61] = o),
      (t[62] = T),
      (t[63] = y),
      (t[64] = v),
      (t[65] = me),
      (t[66] = E),
      (t[67] = Ne))
    : (Ne = t[67]);
  let V = Ce(Ne),
    H;
  t[68] !== n ||
  t[69] !== j ||
  t[70] !== be ||
  t[71] !== d ||
  t[72] !== R ||
  t[73] !== ae ||
  t[74] !== v ||
  t[75] !== E
    ? ((H = (e) => {
        if (
          (e !== j &&
            e !== `navigate` &&
            ht(v, { imageSource: `generated`, mode: e, view: `canvas` }),
          j !== `select` && e === `select` && (F.current = null),
          j === `select` && e === `navigate`)
        ) {
          let e = F.current,
            t = e,
            r = v.get(ct);
          if (
            (e != null &&
              (!r.some((t) => t.id === dt(e.image.id)) ||
                !ae.some(
                  (t) => t.id === e.image.id && t.src === e.image.src,
                )) &&
              (t = null),
            t == null)
          ) {
            let e;
            for (let t of r) R.has(t.id) && (e = t.id);
            let i =
              e == null
                ? ae.find((e) => e.id === n)
                : ae.find((t) => dt(t.id) === e);
            i != null && (t = { displaySrc: i.previewSrc, image: i });
          }
          (t != null &&
            Ge(t.image).canSelect &&
            E &&
            (d(t.image), be(t.image, t.displaySrc, `single`)),
            (F.current = null));
        }
        (M(e), j === `comment` && e !== `comment` && (P(null), gt(v)));
      }),
      (t[68] = n),
      (t[69] = j),
      (t[70] = be),
      (t[71] = d),
      (t[72] = R),
      (t[73] = ae),
      (t[74] = v),
      (t[75] = E),
      (t[76] = H))
    : (H = t[76]);
  let U;
  t[77] !== j || t[78] !== fe || t[79] !== x || t[80] !== H
    ? ((U = (0, Z.jsx)(bn, {
        isUnifiedViewerEnabled: x,
        activeTool: j,
        commentCount: fe,
        onActiveToolChange: H,
      })),
      (t[77] = j),
      (t[78] = fe),
      (t[79] = x),
      (t[80] = H),
      (t[81] = U))
    : (U = t[81]);
  let W = U,
    Fe = x ? C : void 0,
    G =
      x &&
      `flex flex-col pt-[var(--right-panel-composer-overlay-top-reserve,0px)] pb-[var(--right-panel-composer-overlay-reserve,0px)]`,
    K;
  t[82] === G
    ? (K = t[83])
    : ((K = _(`@container relative h-full min-h-0 bg-surface-secondary`, G)),
      (t[82] = G),
      (t[83] = K));
  let q;
  t[84] !== z || t[85] !== x || t[86] !== l || t[87] !== W
    ? ((q =
        !x && Ge(z).canEdit
          ? (0, Z.jsx)(`div`, {
              className: `pointer-events-none absolute top-2 right-0 left-0 z-40 flex justify-center px-4 [@container_(max-width:630px)]:hidden`,
              children: (0, Z.jsx)(`div`, {
                className: l ? void 0 : `pointer-events-auto`,
                children: W,
              }),
            })
          : null),
      (t[84] = z),
      (t[85] = x),
      (t[86] = l),
      (t[87] = W),
      (t[88] = q))
    : (q = t[88]);
  let Ie;
  t[89] !== j || t[90] !== m
    ? ((Ie =
        m == null
          ? void 0
          : (e) => m({ zoomControl: e, navigationDisabled: j === `comment` })),
      (t[89] = j),
      (t[90] = m),
      (t[91] = Ie))
    : (Ie = t[91]);
  let J;
  t[92] !== z || t[93] !== S || t[94] !== x || t[95] !== l || t[96] !== W
    ? ((J =
        x && Ge(z).canEdit
          ? (0, Z.jsx)(`div`, {
              className: `contents [@container_(max-width:630px)]:hidden`,
              inert: l,
              children: (0, Z.jsx)(Xt, { dragBoundary: S, children: W }),
            })
          : null),
      (t[92] = z),
      (t[93] = S),
      (t[94] = x),
      (t[95] = l),
      (t[96] = W),
      (t[97] = J))
    : (J = t[97]);
  let Re;
  if (
    t[98] !== N ||
    t[99] !== n ||
    t[100] !== j ||
    t[101] !== I ||
    t[102] !== r ||
    t[103] !== i ||
    t[104] !== a ||
    t[105] !== ve ||
    t[106] !== Ae ||
    t[107] !== Me ||
    t[108] !== ke ||
    t[109] !== V ||
    t[110] !== o ||
    t[111] !== ie ||
    t[112] !== l ||
    t[113] !== De
  ) {
    let e;
    (t[115] !== N ||
    t[116] !== n ||
    t[117] !== j ||
    t[118] !== I ||
    t[119] !== r ||
    t[120] !== i ||
    t[121] !== ve ||
    t[122] !== Ae ||
    t[123] !== Me ||
    t[124] !== ke ||
    t[125] !== V ||
    t[126] !== o ||
    t[127] !== ie ||
    t[128] !== l ||
    t[129] !== De
      ? ((e = (e) =>
          (0, Z.jsx)(
            In,
            {
              activeDraftImageId: N,
              activeImageId: n,
              attachmentIds: I,
              conversationId: r,
              focusedImageRef: De,
              group: e,
              imageAssetResolver: o,
              imageCommentsByAttachmentId: ie,
              isViewTransitioning: l,
              loadingImageRef: i,
              tool: j,
              onAddToChat: ve,
              onDeleteComment: Ae,
              onDraftActiveChange: Me,
              onImageActivate: ke,
              onSubmitComment: V,
            },
            e.id,
          )),
        (t[115] = N),
        (t[116] = n),
        (t[117] = j),
        (t[118] = I),
        (t[119] = r),
        (t[120] = i),
        (t[121] = ve),
        (t[122] = Ae),
        (t[123] = Me),
        (t[124] = ke),
        (t[125] = V),
        (t[126] = o),
        (t[127] = ie),
        (t[128] = l),
        (t[129] = De),
        (t[130] = e))
      : (e = t[130]),
      (Re = a.map(e)),
      (t[98] = N),
      (t[99] = n),
      (t[100] = j),
      (t[101] = I),
      (t[102] = r),
      (t[103] = i),
      (t[104] = a),
      (t[105] = ve),
      (t[106] = Ae),
      (t[107] = Me),
      (t[108] = ke),
      (t[109] = V),
      (t[110] = o),
      (t[111] = ie),
      (t[112] = l),
      (t[113] = De),
      (t[114] = Re));
  } else Re = t[114];
  let Y;
  t[131] !== p || t[132] !== Ie || t[133] !== J || t[134] !== Re || t[135] !== h
    ? ((Y = (0, Z.jsx)(Tn, {
        renderHeader: Ie,
        toolbar: J,
        onZoomPercentChange: p,
        zoomPercent: h,
        children: Re,
      })),
      (t[131] = p),
      (t[132] = Ie),
      (t[133] = J),
      (t[134] = Re),
      (t[135] = h),
      (t[136] = Y))
    : (Y = t[136]);
  let Be;
  return (
    t[137] !== Fe || t[138] !== K || t[139] !== q || t[140] !== Y
      ? ((Be = (0, Z.jsxs)(`div`, { ref: Fe, className: K, children: [q, Y] })),
        (t[137] = Fe),
        (t[138] = K),
        (t[139] = q),
        (t[140] = Y),
        (t[141] = Be))
      : (Be = t[141]),
    Be
  );
}
function An(e) {
  return [e.attachmentId, e.comments];
}
function jn(e) {
  return e.id;
}
function Mn(e) {
  return e.loading;
}
var Nn, Pn, Z, Fn, In;
function Ln() {
  return (Ln = e(() => {
    ((Nn = B()),
      ye(),
      I(),
      Ne(),
      _e(),
      (Pn = me()),
      E(),
      P(),
      ce(),
      Nt(),
      re(),
      $e(),
      Ie(),
      U(),
      b(),
      ne(),
      pe(),
      K(),
      dn(),
      gn(),
      vt(),
      wn(),
      On(),
      rn(),
      It(),
      (Z = ge()),
      (Fn = []),
      (In = (0, Pn.memo)(function (e) {
        let t = (0, Nn.c)(49),
          {
            activeDraftImageId: n,
            activeImageId: r,
            attachmentIds: i,
            conversationId: a,
            focusedImageRef: o,
            group: s,
            imageAssetResolver: c,
            imageCommentsByAttachmentId: l,
            isViewTransitioning: u,
            loadingImageRef: d,
            tool: f,
            onAddToChat: p,
            onDeleteComment: m,
            onDraftActiveChange: h,
            onImageActivate: g,
            onSubmitComment: v,
          } = e,
          y = !u || s.images.some((e) => e.id === r) ? 1 : 0,
          b;
        t[0] === y
          ? (b = t[1])
          : ((b = { opacity: y }), (t[0] = y), (t[1] = b));
        let x;
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = { opacity: 1 }), (t[2] = x))
          : (x = t[2]);
        let S = u ? 0.24 : 0,
          C;
        t[3] === S
          ? (C = t[4])
          : ((C = { duration: 0.14, delay: S }), (t[3] = S), (t[4] = C));
        let w;
        t[5] !== s.images || t[6] !== s.turnStartedAtMs
          ? ((w = _(
              `relative flex max-w-full gap-2`,
              (s.turnStartedAtMs != null || s.images.some(Mn)) && `pt-6`,
            )),
            (t[5] = s.images),
            (t[6] = s.turnStartedAtMs),
            (t[7] = w))
          : (w = t[7]);
        let T;
        t[8] === s.turnStartedAtMs
          ? (T = t[9])
          : ((T =
              s.turnStartedAtMs == null
                ? null
                : (0, Z.jsx)(`time`, {
                    className: `absolute top-0 text-xs text-tertiary select-none`,
                    dateTime: new Date(s.turnStartedAtMs).toISOString(),
                    children: (0, Z.jsx)(F, {
                      value: s.turnStartedAtMs,
                      dateStyle: `medium`,
                      timeStyle: `short`,
                    }),
                  })),
            (t[8] = s.turnStartedAtMs),
            (t[9] = T));
        let E;
        if (
          t[10] !== n ||
          t[11] !== r ||
          t[12] !== i ||
          t[13] !== a ||
          t[14] !== o ||
          t[15] !== s.images ||
          t[16] !== c ||
          t[17] !== l ||
          t[18] !== u ||
          t[19] !== d ||
          t[20] !== p ||
          t[21] !== m ||
          t[22] !== h ||
          t[23] !== g ||
          t[24] !== v ||
          t[25] !== f
        ) {
          let e;
          (t[27] !== n ||
          t[28] !== r ||
          t[29] !== i ||
          t[30] !== a ||
          t[31] !== o ||
          t[32] !== c ||
          t[33] !== l ||
          t[34] !== u ||
          t[35] !== d ||
          t[36] !== p ||
          t[37] !== m ||
          t[38] !== h ||
          t[39] !== g ||
          t[40] !== v ||
          t[41] !== f
            ? ((e = (e) => {
                if (e.loading)
                  return (0, Z.jsx)(
                    `div`,
                    {
                      ref: e.id === r ? d : void 0,
                      className: `w-72 max-w-full shrink-0`,
                      children: (0, Z.jsx)(Lt, { presentation: `playground` }),
                    },
                    e.id,
                  );
                let t = dt(e.id),
                  s = e.id === r,
                  _ = i.has(t),
                  y = l.get(t) ?? Fn;
                return (0, Z.jsx)(
                  fn,
                  {
                    active: s,
                    comments: y,
                    conversationId: a,
                    image: e,
                    imageAssetResolver: c,
                    imageRef: s ? o : void 0,
                    isDraftActive: n === e.id,
                    isViewTransitioning: s && u,
                    selected: _,
                    tool: f,
                    onActivate: (t) => {
                      g(e, _, t);
                    },
                    onAddToChat: p,
                    onDeleteComment: (t) => {
                      m(e, t);
                    },
                    onDraftActiveChange: (t) => {
                      h(e.id, t);
                    },
                    onSubmitComment: (t) => {
                      v(e, t);
                    },
                  },
                  e.id,
                );
              }),
              (t[27] = n),
              (t[28] = r),
              (t[29] = i),
              (t[30] = a),
              (t[31] = o),
              (t[32] = c),
              (t[33] = l),
              (t[34] = u),
              (t[35] = d),
              (t[36] = p),
              (t[37] = m),
              (t[38] = h),
              (t[39] = g),
              (t[40] = v),
              (t[41] = f),
              (t[42] = e))
            : (e = t[42]),
            (E = s.images.map(e)),
            (t[10] = n),
            (t[11] = r),
            (t[12] = i),
            (t[13] = a),
            (t[14] = o),
            (t[15] = s.images),
            (t[16] = c),
            (t[17] = l),
            (t[18] = u),
            (t[19] = d),
            (t[20] = p),
            (t[21] = m),
            (t[22] = h),
            (t[23] = g),
            (t[24] = v),
            (t[25] = f),
            (t[26] = E));
        } else E = t[26];
        let D;
        return (
          t[43] !== b ||
          t[44] !== C ||
          t[45] !== w ||
          t[46] !== T ||
          t[47] !== E
            ? ((D = (0, Z.jsxs)(te.div, {
                initial: b,
                animate: x,
                transition: C,
                className: w,
                children: [T, E],
              })),
              (t[43] = b),
              (t[44] = C),
              (t[45] = w),
              (t[46] = T),
              (t[47] = E),
              (t[48] = D))
            : (D = t[48]),
          D
        );
      })));
  }))();
}
function Rn(e) {
  let r = (0, zn.c)(37),
    {
      placement: i,
      shouldShowCoachmark: a,
      onDismissCoachmark: o,
      view: s,
      onViewChange: c,
    } = e,
    l = i === void 0 ? `overlay` : i,
    u = Te(m),
    d = ee(),
    f;
  r[0] === d
    ? (f = r[1])
    : ((f = d.formatMessage({
        id: `codex.localConversation.imagePlayground.view`,
        defaultMessage: `Image view`,
        description: `Accessible label for the image view toggle.`,
      })),
      (r[0] = d),
      (r[1] = f));
  let p;
  r[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Bn.jsx)(x, { "aria-hidden": !1, asset: n })), (r[2] = p))
    : (p = r[2]);
  let h;
  r[3] === d
    ? (h = r[4])
    : ((h = d.formatMessage({
        id: `codex.localConversation.imagePlayground.singleView`,
        defaultMessage: `Focused view`,
        description: `Accessible label for the focused image view.`,
      })),
      (r[3] = d),
      (r[4] = h));
  let g;
  r[5] === h
    ? (g = r[6])
    : ((g = { id: `single`, label: p, ariaLabel: h }), (r[5] = h), (r[6] = g));
  let v;
  r[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Bn.jsx)(x, { "aria-hidden": !1, asset: ie })), (r[7] = v))
    : (v = r[7]);
  let y;
  r[8] === d
    ? (y = r[9])
    : ((y = d.formatMessage({
        id: `codex.localConversation.imagePlayground.playgroundView`,
        defaultMessage: `Canvas view`,
        description: `Accessible label for the image canvas view.`,
      })),
      (r[8] = d),
      (r[9] = y));
  let b;
  r[10] === y
    ? (b = r[11])
    : ((b = { id: `playground`, label: v, ariaLabel: y }),
      (r[10] = y),
      (r[11] = b));
  let S;
  r[12] !== g || r[13] !== b
    ? ((S = [g, b]), (r[12] = g), (r[13] = b), (r[14] = S))
    : (S = r[14]);
  let C;
  r[15] !== o || r[16] !== c || r[17] !== u || r[18] !== a || r[19] !== s
    ? ((C = (e) => {
        (a && s === `single` && e === `playground` && t(u, Xe, {}), o(), c(e));
      }),
      (r[15] = o),
      (r[16] = c),
      (r[17] = u),
      (r[18] = a),
      (r[19] = s),
      (r[20] = C))
    : (C = r[20]);
  let T;
  r[21] !== C || r[22] !== f || r[23] !== S || r[24] !== s
    ? ((T = (0, Bn.jsx)(bt, {
        ariaLabel: f,
        buttonClassName: `size-6 rounded-md`,
        className: `rounded-lg bg-surface p-1 shadow-sm ring-1 ring-border`,
        options: S,
        selectedId: s,
        size: `icon`,
        onSelect: C,
      })),
      (r[21] = C),
      (r[22] = f),
      (r[23] = S),
      (r[24] = s),
      (r[25] = T))
    : (T = r[25]);
  let E = T,
    D = l === `overlay` && `absolute top-2 left-2 z-40`,
    O;
  r[26] === D ? (O = r[27]) : ((O = _(D)), (r[26] = D), (r[27] = O));
  let k;
  r[28] !== d || r[29] !== o || r[30] !== a || r[31] !== E || r[32] !== s
    ? ((k = a
        ? (0, Bn.jsx)(Dt, {
            align: `start`,
            description: (0, Bn.jsx)(w, {
              id: `codex.localConversation.imagePlayground.canvasViewCoachmarkDescription`,
              defaultMessage: `Switch between a focused image and all generated images`,
              description: `Body copy shown in the image view toggle coachmark.`,
            }),
            dismissLabel: d.formatMessage({
              id: `codex.localConversation.imagePlayground.canvasViewCoachmarkDismiss`,
              defaultMessage: `Dismiss`,
              description: `Accessible label for dismissing the image view toggle coachmark.`,
            }),
            onDismiss: o,
            open: !0,
            side: `right`,
            sideOffset: 12,
            title:
              s === `single`
                ? (0, Bn.jsx)(w, {
                    id: `codex.localConversation.imagePlayground.canvasViewCoachmarkTitle`,
                    defaultMessage: `Try Canvas view`,
                    description: `Title shown in the image view toggle coachmark when Canvas view is closed.`,
                  })
                : (0, Bn.jsx)(w, {
                    id: `codex.localConversation.imagePlayground.focusedViewCoachmarkTitle`,
                    defaultMessage: `Try focused view`,
                    description: `Title shown in the image view toggle coachmark when Canvas view is open.`,
                  }),
            children: E,
          })
        : E),
      (r[28] = d),
      (r[29] = o),
      (r[30] = a),
      (r[31] = E),
      (r[32] = s),
      (r[33] = k))
    : (k = r[33]);
  let A;
  return (
    r[34] !== O || r[35] !== k
      ? ((A = (0, Bn.jsx)(`div`, { className: O, children: k })),
        (r[34] = O),
        (r[35] = k),
        (r[36] = A))
      : (A = r[36]),
    A
  );
}
var zn, Bn;
function Vn() {
  return (Vn = e(() => {
    ((zn = B()),
      lt(),
      A(),
      o(),
      I(),
      _e(),
      E(),
      j(),
      Y(),
      z(),
      y(),
      ot(),
      (Bn = ge()));
  }))();
}
function Hn(e) {
  let n = (0, er.c)(157),
    {
      conversationId: r,
      fallbackImage: i,
      historicalGeneratedImageGroups: o,
      imageAssetResolver: s,
      initialImageId: c,
      initialPlaygroundTool: l,
      liveTailGeneratedImageGroup: u,
      onActiveImageChange: d,
      onGeneratedImageSelection: f,
      onViewChange: p,
      optimisticImageEditMessageId: m,
      view: g,
    } = e,
    v = Te(Le),
    y = ee(),
    b = Pe(st),
    x = Pe(Ft),
    S = (b != null && b === i.tabId) || (x != null && x === i.tabId),
    C = Pe(at),
    T = i.presentation === `overlay`,
    E = T || (C && i.tabId != null),
    D = Pe(kt),
    O = a(),
    k;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = new Set()), (n[0] = k))
    : (k = n[0]);
  let A = (0, Q.useRef)(k),
    j = Oe(),
    M;
  n[1] === c ? (M = n[2]) : ((M = { id: c }), (n[1] = c), (n[2] = M));
  let [N, P] = (0, Q.useState)(M),
    F = (0, Q.useId)(),
    te = i.viewerId ?? F,
    ne = ue(We, te),
    [re, I] = (0, Q.useState)(u?.id),
    [L, ie] = (0, Q.useState)(null),
    [R, oe] = (0, Q.useState)(ar),
    [se, ce] = (0, Q.useState)(i.zoom?.manualZoomPercent ?? null),
    [z, le] = (0, Q.useState)(!1),
    [de, fe] = (0, Q.useState)(null),
    [pe, me] = (0, Q.useState)(null),
    [he, ge] = (0, Q.useState)(null),
    [_e, ve] = (0, Q.useState)(null),
    [ye, be] = (0, Q.useState)(O),
    xe = Pe(or),
    [Se, we] = (0, Q.useState)(!1),
    ke = (0, Q.useRef)(!1),
    [B, Ae] = (0, Q.useState)(null),
    je = (0, Q.useRef)(null),
    Me = (0, Q.useRef)(c),
    Ne = (0, Q.useRef)(null),
    V = m == null ? null : `optimistic-image-edit:` + m,
    H,
    U,
    W,
    Fe,
    G,
    K;
  if (
    n[3] !== N ||
    n[4] !== o ||
    n[5] !== u ||
    n[6] !== m ||
    n[7] !== V ||
    n[8] !== re ||
    n[9] !== L ||
    n[10] !== ne
  ) {
    let e =
        V == null
          ? null
          : { id: V, turnStartedAtMs: null, images: [{ id: V, loading: !0 }] },
      t = [...o, ...(u == null ? [] : [u]), ...(e == null ? [] : [e])];
    if (
      ((Fe = t.flatMap(Jn)),
      (G = (e) => Fe.find((t) => !t.loading && t.id === e.id) ?? e),
      (U = t.map((e) => ({
        ...e,
        images: e.images.map((e) => (e.loading ? e : rt(ne, e))),
      }))),
      (W = U.flatMap(qn)),
      (K = W.filter(Kn)),
      m !== L &&
        (ie(m),
        V != null &&
          (P({
            id: V,
            pendingLiveTailGroupId: u?.id,
            pendingLiveTailImageIndex: u?.images.length ?? 0,
            previousImageId: N.id,
          }),
          ce(null))),
      u?.id !== re)
    ) {
      I(u?.id);
      let e = u?.images.find(Gn);
      u != null &&
        e != null &&
        V == null &&
        L == null &&
        N.pendingLiveTailImageIndex == null &&
        (P({
          id: e.id,
          pendingLiveTailGroupId: u.id,
          pendingLiveTailImageIndex: u.images.indexOf(e),
          previousImageId: N.id,
        }),
        ce(null));
    }
    ((H = W.find((e) => e.id === N.id)),
      H == null &&
        N.pendingLiveTailImageIndex != null &&
        u != null &&
        (H =
          u.id === N.pendingLiveTailGroupId
            ? u.images[N.pendingLiveTailImageIndex]
            : u.images.at(-1)),
      (H ??= K.find((e) => e.id === N.previousImageId) ?? K.at(-1)),
      H != null &&
        N.pendingLiveTailImageIndex != null &&
        (H.id !== N.id || !H.loading) &&
        P(H.loading ? { ...N, id: H.id } : { id: H.id }),
      (
        U.find((e) => e.images.some((e) => e.id === H?.id))?.images ?? []
      ).filter(Wn),
      (n[3] = N),
      (n[4] = o),
      (n[5] = u),
      (n[6] = m),
      (n[7] = V),
      (n[8] = re),
      (n[9] = L),
      (n[10] = ne),
      (n[11] = H),
      (n[12] = U),
      (n[13] = W),
      (n[14] = Fe),
      (n[15] = G),
      (n[16] = K));
  } else
    ((H = n[11]),
      (U = n[12]),
      (W = n[13]),
      (Fe = n[14]),
      (G = n[15]),
      (K = n[16]));
  let q = (T || D) && W.length > 1,
    Ie;
  n[17] !== H || n[18] !== Fe
    ? ((Ie = Fe.find((e) => e.id === H?.id)),
      (n[17] = H),
      (n[18] = Fe),
      (n[19] = Ie))
    : (Ie = n[19]);
  let J = Ie,
    Re = ae(J != null && !J.loading && J.isAnimated ? `3380420130` : !1),
    ze = !i.readOnly && H != null && !H.loading && H.id === de,
    Y = S || ze || (H != null && (H.id === pe || H.id === he)),
    Be;
  n[20] !== H ||
  n[21] !== N ||
  n[22] !== Y ||
  n[23] !== u?.id ||
  n[24] !== u?.images ||
  n[25] !== d ||
  n[26] !== V ||
  n[27] !== G
    ? ((Be = (e) => {
        Y ||
          H == null ||
          e.id === H.id ||
          (P(
            e.loading && e.id === V
              ? {
                  id: e.id,
                  pendingLiveTailGroupId: u?.id,
                  pendingLiveTailImageIndex: u?.images.length ?? 0,
                  previousImageId: H.loading ? N.previousImageId : H.id,
                }
              : { id: e.id },
          ),
          ce(null),
          e.loading || ((Me.current = e.id), d?.(G(e))));
      }),
      (n[20] = H),
      (n[21] = N),
      (n[22] = Y),
      (n[23] = u?.id),
      (n[24] = u?.images),
      (n[25] = d),
      (n[26] = V),
      (n[27] = G),
      (n[28] = Be))
    : (Be = n[28]);
  let Ve = Be,
    He = !T && r != null && H != null && ye && !Se && xe === !1,
    Ue,
    Ge;
  (n[29] !== v || n[30] !== He || n[31] !== g
    ? ((Ue = () => {
        He &&
          g === `single` &&
          !ke.current &&
          ((ke.current = !0), t(v, Ze, {}));
      }),
      (Ge = [v, He, g]),
      (n[29] = v),
      (n[30] = He),
      (n[31] = g),
      (n[32] = Ue),
      (n[33] = Ge))
    : ((Ue = n[32]), (Ge = n[33])),
    (0, Q.useEffect)(Ue, Ge));
  let Ke, qe;
  (n[34] === O
    ? ((Ke = n[35]), (qe = n[36]))
    : ((Ke = () => {
        let e = window.setTimeout(
          () => {
            be(!0);
          },
          O ? 0 : Ot.duration * 1e3,
        );
        return () => {
          window.clearTimeout(e);
        };
      }),
      (qe = [O]),
      (n[34] = O),
      (n[35] = Ke),
      (n[36] = qe)),
    (0, Q.useEffect)(Ke, qe));
  let Je, Ye;
  (n[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ye = () => () => {
        Ne.current?.cancel();
      }),
      (Je = []),
      (n[37] = Je),
      (n[38] = Ye))
    : ((Je = n[37]), (Ye = n[38])),
    (0, Q.useEffect)(Ye, Je));
  let Xe;
  n[39] === g
    ? (Xe = n[40])
    : ((Xe = () => {
        let e = je.current;
        g === `playground` && e != null && Qn(e);
      }),
      (n[39] = g),
      (n[40] = Xe));
  let Qe = h(Xe),
    $e,
    et;
  (n[41] !== Qe || n[42] !== g
    ? (($e = () => {
        let e = je.current;
        if (g !== `playground` || e == null) {
          Qe(null);
          return;
        }
        return (
          Qe(e.closest(`[data-generated-image-playground-scroll]`)),
          Qn(e),
          () => {
            Qe(null);
          }
        );
      }),
      (et = [Qe, g]),
      (n[41] = Qe),
      (n[42] = g),
      (n[43] = $e),
      (n[44] = et))
    : (($e = n[43]), (et = n[44])),
    (0, Q.useLayoutEffect)($e, et));
  let tt;
  n[45] !== H || n[46] !== d || n[47] !== V || n[48] !== G || n[49] !== g
    ? ((tt = (e) => {
        ((je.current = e),
          e != null && g === `playground` && H?.id === V && Qn(e),
          e != null &&
            H != null &&
            !H.loading &&
            Me.current !== H.id &&
            ((Me.current = H.id), d?.(G(H))));
      }),
      (n[45] = H),
      (n[46] = d),
      (n[47] = V),
      (n[48] = G),
      (n[49] = g),
      (n[50] = tt))
    : (tt = n[50]);
  let nt = Ce(tt),
    it;
  n[51] !== H || n[52] !== W || n[53] !== T || n[54] !== Ve
    ? ((it = (e) => {
        if (
          e.defaultPrevented ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey ||
          e.isComposing ||
          e.keyCode === 229 ||
          (e.key !== `ArrowUp` && e.key !== `ArrowDown`) ||
          !(e.target instanceof HTMLElement) ||
          H == null
        )
          return;
        let t =
          T &&
          e.target.closest(
            `[data-image-preview-composer] [contenteditable="true"], [data-image-preview-composer] textarea`,
          ) != null;
        if (
          !t &&
          (e.target.isContentEditable ||
            e.target.closest(
              `input, textarea, select, button, [role="slider"], [contenteditable="true"]`,
            ) != null)
        )
          return;
        let n = W.findIndex((e) => e.id === H.id);
        if (n < 0) return;
        (e.preventDefault(), t && e.stopPropagation());
        let r = W[n + (e.key === `ArrowUp` ? -1 : 1)];
        r != null && Ve(r);
      }),
      (n[51] = H),
      (n[52] = W),
      (n[53] = T),
      (n[54] = Ve),
      (n[55] = it))
    : (it = n[55]);
  let ot = (0, Q.useEffectEvent)(it),
    ct = !Y && g === `single` && H != null && W.length > 1,
    lt;
  n[56] !== ot || n[57] !== T || n[58] !== B || n[59] !== ct
    ? ((lt = () => {
        let e = B?.closest(`[role="tabpanel"], [role="dialog"]`);
        if (ct && e != null)
          return (
            e.addEventListener(`keydown`, ot, T),
            () => {
              e.removeEventListener(`keydown`, ot, T);
            }
          );
      }),
      (n[56] = ot),
      (n[57] = T),
      (n[58] = B),
      (n[59] = ct),
      (n[60] = lt))
    : (lt = n[60]);
  let ut;
  if (
    (n[61] !== T || n[62] !== B || n[63] !== ct
      ? ((ut = [T, B, ct]),
        (n[61] = T),
        (n[62] = B),
        (n[63] = ct),
        (n[64] = ut))
      : (ut = n[64]),
    (0, Q.useEffect)(lt, ut),
    H == null)
  ) {
    let e;
    n[65] !== i.zoom || n[66] !== se
      ? ((e = i.zoom ?? {
          manualZoomPercent: se,
          onZoomPercentChange: ce,
          onZoomToFit: () => ce(null),
        }),
        (n[65] = i.zoom),
        (n[66] = se),
        (n[67] = e))
      : (e = n[67]);
    let t;
    return (
      n[68] !== i || n[69] !== e
        ? ((t = (0, $.jsx)(sn, { ...i, zoom: e })),
          (n[68] = i),
          (n[69] = e),
          (n[70] = t))
        : (t = n[70]),
      t
    );
  }
  let dt;
  n[71] !== Y ||
  n[72] !== p ||
  n[73] !== R ||
  n[74] !== K ||
  n[75] !== v ||
  n[76] !== O ||
  n[77] !== g ||
  n[78] !== j
    ? ((dt = (e) => {
        if (Y || e === g) return;
        let t = Ne.current;
        (t != null &&
          ((Ne.current = null),
          (t.oncancel = null),
          (t.onfinish = null),
          t.cancel(),
          le(!1)),
          mt(v, {
            availableImageCount: K.length,
            entrypoint: `view_toggle`,
            imageSource: `generated`,
            view: e === `playground` ? `canvas` : `single`,
          }));
        let n = Zn(je.current);
        (le(!0),
          (0, tr.flushSync)(() => {
            p(e);
          }));
        let r = je.current;
        e === `playground` && r != null && Qn(r);
        let i = Zn(r);
        if (
          O ||
          n == null ||
          i == null ||
          r == null ||
          typeof r.animate != `function`
        ) {
          le(!1);
          return;
        }
        let a = r.animate(
          [
            {
              transform: $n(n, i, j, e === `playground` ? R / 100 : 1),
              transformOrigin: `top left`,
            },
            { transform: `none`, transformOrigin: `top left` },
          ],
          {
            duration: 450,
            easing: `cubic-bezier(0.22, 1, 0.36, 1)`,
            fill: `both`,
          },
        );
        Ne.current = a;
        let o = () => {
          Ne.current === a &&
            ((Ne.current = null),
            (a.oncancel = null),
            (a.onfinish = null),
            le(!1),
            a.cancel());
        };
        ((a.oncancel = o), (a.onfinish = o));
      }),
      (n[71] = Y),
      (n[72] = p),
      (n[73] = R),
      (n[74] = K),
      (n[75] = v),
      (n[76] = O),
      (n[77] = g),
      (n[78] = j),
      (n[79] = dt))
    : (dt = n[79]);
  let ft = dt,
    pt;
  n[80] !== ft ||
  n[81] !== r ||
  n[82] !== Y ||
  n[83] !== T ||
  n[84] !== v ||
  n[85] !== He ||
  n[86] !== g
    ? ((pt =
        !T && r != null
          ? (0, $.jsx)(`div`, {
              className: _(`contents`, Y && `invisible`),
              inert: Y,
              children: (0, $.jsx)(Rn, {
                placement: `flow`,
                shouldShowCoachmark: He && !Y,
                onDismissCoachmark: () => {
                  (we(!0), v.set(or, !0));
                },
                view: g,
                onViewChange: ft,
              }),
            })
          : null),
      (n[80] = ft),
      (n[81] = r),
      (n[82] = Y),
      (n[83] = T),
      (n[84] = v),
      (n[85] = He),
      (n[86] = g),
      (n[87] = pt))
    : (pt = n[87]);
  let ht = pt,
    gt;
  n[88] === J
    ? (gt = n[89])
    : ((gt = J != null && !J.loading ? (J.displayVariants ?? []) : []),
      (n[88] = J),
      (n[89] = gt));
  let _t = gt,
    X = E || (Re && _t.length > 0),
    vt = H.loading ? `original` : (H.displayVariantId ?? `original`),
    yt;
  n[90] !== H.id ||
  n[91] !== _t ||
  n[92] !== y ||
  n[93] !== Y ||
  n[94] !== J ||
  n[95] !== v ||
  n[96] !== vt ||
  n[97] !== te
    ? ((yt = (e) =>
        J != null && !J.loading && _t.length > 0
          ? (0, $.jsx)(De, {
              label: y.formatMessage({
                id: `codex.imageGen.displayVariant`,
                defaultMessage: `Image display`,
                description: `Accessible label for choosing which version of an image to display, such as an animation, a grid of frames, or the original image.`,
              }),
              children: (0, $.jsx)(bt, {
                variant: `viewer`,
                selectedId: vt,
                options: [
                  ..._t.map(Un),
                  {
                    id: `original`,
                    label: J.isAnimated
                      ? (0, $.jsx)(w, {
                          id: `codex.imageGen.animationGif`,
                          defaultMessage: `Gif`,
                          description: `Compact image viewer toggle option. Plays the animated GIF. The other option, Sheet, shows the editable grid of frames. Keep the GIF file format name.`,
                        })
                      : (0, $.jsx)(w, {
                          id: `codex.imageGen.displayVariant.original`,
                          defaultMessage: `Original`,
                          description: `Compact image viewer option that displays the original image instead of one of its alternate versions.`,
                        }),
                  },
                ].map((t) => ({ ...t, disabled: Y || e })),
                onSelect: (e) => {
                  e !== vt && (St(v, H.id), Mt(v, te, H.id, e), ce(null));
                },
              }),
            })
          : null),
      (n[90] = H.id),
      (n[91] = _t),
      (n[92] = y),
      (n[93] = Y),
      (n[94] = J),
      (n[95] = v),
      (n[96] = vt),
      (n[97] = te),
      (n[98] = yt))
    : (yt = n[98]);
  let xt = yt,
    Ct;
  n[99] !== H ||
  n[100] !== r ||
  n[101] !== i ||
  n[102] !== X ||
  n[103] !== s ||
  n[104] !== ze ||
  n[105] !== B ||
  n[106] !== xt ||
  n[107] !== nt ||
  n[108] !== q ||
  n[109] !== se ||
  n[110] !== _e ||
  n[111] !== ht ||
  n[112] !== te
    ? ((Ct = H.loading
        ? (0, $.jsx)(sn, {
            ...i,
            showViewerHeader: X,
            belowHeader: ht,
            renderHeaderLeadingControls: (e) => {
              let { navigationDisabled: t } = e;
              return xt(t);
            },
            hasImageRail: q,
            loadingContent: (0, $.jsx)(Lt, { presentation: `single` }),
          })
        : (0, $.jsx)(
            Xn,
            {
              activeImage: H,
              clipboardScope: B,
              conversationId: r,
              fallbackImage: {
                ...i,
                viewerId: te,
                showViewerHeader: X,
                onGifCommentDraftActiveChange: (e) => {
                  (me((t) => (e ? H.id : t === H.id ? null : t)),
                    i.onGifCommentDraftActiveChange?.(e));
                },
                onImageEditSubmitStatusChange: (e) => {
                  (ge((t) => (e === `pending` ? H.id : t === H.id ? null : t)),
                    i.onImageEditSubmitStatusChange?.(e));
                },
              },
              focusedImageRef: nt,
              hasImageRail: q,
              imageAssetResolver: s,
              manualZoomPercent: se,
              onManualZoomPercentChange: ce,
              onPanoramaInteraction: (e, t) => {
                if (t === `360Impression`) {
                  if (A.current.has(e)) return;
                  A.current.add(e);
                }
                i.onPanoramaInteraction?.(e, t);
              },
              removeMode: {
                active: ze,
                onActiveChange: (e) =>
                  fe((t) => (e ? H.id : t === H.id ? null : t)),
              },
              sizeControlContainer: _e,
              belowHeader: ht,
              renderHeaderLeadingControls: (e) => {
                let { navigationDisabled: t } = e;
                return xt(t);
              },
            },
            H.id,
          )),
      (n[99] = H),
      (n[100] = r),
      (n[101] = i),
      (n[102] = X),
      (n[103] = s),
      (n[104] = ze),
      (n[105] = B),
      (n[106] = xt),
      (n[107] = nt),
      (n[108] = q),
      (n[109] = se),
      (n[110] = _e),
      (n[111] = ht),
      (n[112] = te),
      (n[113] = Ct))
    : (Ct = n[113]);
  let wt = Ct,
    Tt = !T && `bg-surface-secondary`,
    Et = X && `flex flex-col`,
    Dt = z && `pointer-events-none`,
    At;
  n[114] !== Tt || n[115] !== Et || n[116] !== Dt
    ? ((At = _(`relative h-full min-h-0 min-w-0 w-full`, Tt, Et, Dt)),
      (n[114] = Tt),
      (n[115] = Et),
      (n[116] = Dt),
      (n[117] = At))
    : (At = n[117]);
  let jt;
  n[118] !== X || n[119] !== xt || n[120] !== ht
    ? ((jt = X
        ? null
        : (0, $.jsxs)(`div`, {
            className: `absolute top-2 left-2 z-40 flex items-center gap-2`,
            children: [ht, xt(!1)],
          })),
      (n[118] = X),
      (n[119] = xt),
      (n[120] = ht),
      (n[121] = jt))
    : (jt = n[121]);
  let Nt;
  n[122] !== r || n[123] !== Y || n[124] !== T
    ? ((Nt = null), (n[122] = r), (n[123] = Y), (n[124] = T), (n[125] = Nt))
    : (Nt = n[125]);
  let Pt;
  n[126] !== H.id ||
  n[127] !== H.loading ||
  n[128] !== H.sourceImage ||
  n[129] !== H.tabTitle ||
  n[130] !== wt ||
  n[131] !== r ||
  n[132] !== i ||
  n[133] !== U ||
  n[134] !== W ||
  n[135] !== X ||
  n[136] !== s ||
  n[137] !== l ||
  n[138] !== Y ||
  n[139] !== T ||
  n[140] !== z ||
  n[141] !== f ||
  n[142] !== V ||
  n[143] !== R ||
  n[144] !== xt ||
  n[145] !== Ve ||
  n[146] !== nt ||
  n[147] !== q ||
  n[148] !== O ||
  n[149] !== g ||
  n[150] !== ht
    ? ((Pt =
        !T && g === `playground` && r != null
          ? (0, $.jsx)(`div`, {
              className: X ? `relative min-h-0 flex-1` : `contents`,
              children: (0, $.jsx)(kn, {
                activeImageId: H.id,
                conversationId: r,
                focusedImageRef: nt,
                groups: U,
                imageAssetResolver: s,
                initialTool: l,
                isViewTransitioning: z && !O,
                onGeneratedImageSelection: f,
                onSelectImage: Ve,
                onZoomPercentChange: oe,
                renderHeader: X
                  ? (e) => {
                      let { zoomControl: t, navigationDisabled: n } = e,
                        r = (e) =>
                          (0, $.jsx)(an, {
                            title: H.loading ? (i.title ?? i.alt) : H.tabTitle,
                            image: H.loading ? void 0 : H.sourceImage,
                            navigationDisabled: Y || n,
                            readOnly: i.readOnly ?? !1,
                            children: e,
                          });
                      return (0, $.jsxs)($.Fragment, {
                        children: [
                          (0, $.jsx)(Ee, {
                            density: `surface`,
                            leading: [
                              {
                                id: `title`,
                                content:
                                  i.renderHeaderMenuActions?.({
                                    image: H.loading ? void 0 : H.sourceImage,
                                    imageId: H.id,
                                    isImageActionsDisabled: Y || n,
                                    isUnifiedViewerEnabled: !0,
                                    renderMenu: r,
                                  }) ?? r(null),
                                hidePriority: 4,
                              },
                              { id: `animation-view`, content: xt(n) },
                            ],
                            trailing: [
                              { id: `zoom`, content: t, hidePriority: 3 },
                              {
                                id: `window-controls`,
                                content: i.headerWindowControls,
                              },
                            ],
                          }),
                          (0, $.jsx)(`div`, {
                            className: `relative z-30 flex shrink-0 px-2 pb-2`,
                            children: ht,
                          }),
                        ],
                      });
                    }
                  : void 0,
                zoomPercent: R,
              }),
            })
          : (0, $.jsxs)(`div`, {
              className: `flex h-full min-h-0`,
              children: [
                q
                  ? (0, $.jsxs)(`div`, {
                      className: `pointer-events-none relative flex h-full w-18 shrink-0`,
                      children: [
                        (0, $.jsx)(Yn, {
                          activeId: H.id,
                          autoScrollImageId: V,
                          images: W,
                          conversationId: r,
                          imageAssetResolver: s,
                          hidden: Y,
                          hasHeaderViewToggle: X && ht != null,
                          isUnifiedViewerEnabled: X,
                          onAddToChat: f,
                          onDownloaded: i.onDownloaded,
                          onSelect: Ve,
                        }),
                        (0, $.jsx)(`div`, {
                          ref: ve,
                          className: `[container-type:size] pointer-events-none absolute inset-0 z-30 flex items-center justify-center pt-[var(--right-panel-composer-overlay-top-reserve,0px)] pb-[var(--right-panel-composer-overlay-reserve,0px)]`,
                        }),
                      ],
                    })
                  : null,
                (0, $.jsx)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: wt,
                }),
              ],
            })),
      (n[126] = H.id),
      (n[127] = H.loading),
      (n[128] = H.sourceImage),
      (n[129] = H.tabTitle),
      (n[130] = wt),
      (n[131] = r),
      (n[132] = i),
      (n[133] = U),
      (n[134] = W),
      (n[135] = X),
      (n[136] = s),
      (n[137] = l),
      (n[138] = Y),
      (n[139] = T),
      (n[140] = z),
      (n[141] = f),
      (n[142] = V),
      (n[143] = R),
      (n[144] = xt),
      (n[145] = Ve),
      (n[146] = nt),
      (n[147] = q),
      (n[148] = O),
      (n[149] = g),
      (n[150] = ht),
      (n[151] = Pt))
    : (Pt = n[151]);
  let It;
  return (
    n[152] !== At || n[153] !== jt || n[154] !== Nt || n[155] !== Pt
      ? ((It = (0, $.jsxs)(`div`, {
          ref: Ae,
          className: At,
          children: [jt, Nt, Pt],
        })),
        (n[152] = At),
        (n[153] = jt),
        (n[154] = Nt),
        (n[155] = Pt),
        (n[156] = It))
      : (It = n[156]),
    It
  );
}
function Un(e) {
  return { id: e.id, label: (0, $.jsx)(w, { ...e.label }) };
}
function Wn(e) {
  return !e.loading;
}
function Gn(e) {
  return e.loading;
}
function Kn(e) {
  return !e.loading;
}
function qn(e) {
  return e.images;
}
function Jn(e) {
  return e.images;
}
function Yn(e) {
  let t = (0, er.c)(48),
    {
      activeId: n,
      autoScrollImageId: r,
      images: i,
      conversationId: a,
      imageAssetResolver: o,
      hidden: s,
      hasHeaderViewToggle: c,
      isUnifiedViewerEnabled: l,
      onAddToChat: u,
      onDownloaded: d,
      onSelect: f,
    } = e,
    p = ee(),
    m;
  if (t[0] !== n || t[1] !== i) {
    let e;
    (t[3] === n
      ? (e = t[4])
      : ((e = (e) => e.id === n), (t[3] = n), (t[4] = e)),
      (m = i.findIndex(e)),
      (t[0] = n),
      (t[1] = i),
      (t[2] = m));
  } else m = t[2];
  let h = Math.max(m, 0),
    g = (0, Q.useRef)(null),
    v = (0, Q.useRef)(null),
    y = (0, Q.useRef)(ir + h * rr + nr / 2),
    b = 12 + (i.length - 1) * rr + nr,
    x,
    S;
  (t[5] !== n || t[6] !== r || t[7] !== i.length
    ? ((x = () => {
        let e = g.current;
        e != null &&
          r != null &&
          r === n &&
          v.current !== r &&
          ((v.current = r),
          (y.current = ir + (i.length - 1) * rr + nr / 2),
          e.scrollTo({ top: e.scrollHeight }));
      }),
      (S = [n, r, i.length]),
      (t[5] = n),
      (t[6] = r),
      (t[7] = i.length),
      (t[8] = x),
      (t[9] = S))
    : ((x = t[8]), (S = t[9])),
    (0, Q.useLayoutEffect)(x, S));
  let C;
  t[10] === b
    ? (C = t[11])
    : ((C = (e, t) => {
        let n = Math.min(b, t.clientHeight) / 2;
        return Math.min(Math.max(e - n, 0), t.scrollHeight - t.clientHeight);
      }),
      (t[10] = b),
      (t[11] = C));
  let w = C,
    T,
    E,
    D,
    O,
    k;
  if (
    t[12] !== n ||
    t[13] !== h ||
    t[14] !== a ||
    t[15] !== w ||
    t[16] !== c ||
    t[17] !== s ||
    t[18] !== o ||
    t[19] !== i ||
    t[20] !== p ||
    t[21] !== l ||
    t[22] !== u ||
    t[23] !== d ||
    t[24] !== f
  ) {
    let e = (e) => {
      let t = i[e];
      if (t == null) return;
      let n = ir + e * rr + nr / 2;
      ((y.current = n), f(t));
      let r = g.current;
      r?.scrollTo({ top: w(n, r) });
    };
    t[30] === w
      ? (T = t[31])
      : ((T = (e) => {
          e != null &&
            g.current == null &&
            ((e.scrollTop = w(y.current, e)), (g.current = e));
        }),
        (t[30] = w),
        (t[31] = T));
    let r = !l && `mt-10`,
      m = l && (c ? `mt-24` : `mt-14`),
      v = s && `invisible`;
    (t[32] !== r || t[33] !== m || t[34] !== v
      ? ((E = _(
          `pointer-events-auto relative z-10 w-18 shrink-0 [scrollbar-width:none] overflow-y-auto py-1.5 ps-0.5 [&::-webkit-scrollbar]:hidden`,
          r,
          m,
          v,
        )),
        (t[32] = r),
        (t[33] = m),
        (t[34] = v),
        (t[35] = E))
      : (E = t[35]),
      (D = s),
      t[36] !== n || t[37] !== w || t[38] !== i || t[39] !== f
        ? ((O = (e) => {
            if (e.ctrlKey) return;
            e.preventDefault();
            let t =
                e.deltaMode === WheelEvent.DOM_DELTA_LINE
                  ? e.deltaY * 16
                  : e.deltaMode === WheelEvent.DOM_DELTA_PAGE
                    ? e.deltaY * e.currentTarget.clientHeight
                    : e.deltaY,
              r = Math.min(
                Math.max(y.current + t, 29),
                ir + (i.length - 1) * rr + nr / 2,
              );
            ((y.current = r),
              (e.currentTarget.scrollTop = w(r, e.currentTarget)));
            let a = Math.round((r - ir - nr / 2) / rr),
              o = i[a];
            o != null && o.id !== n && f(o);
          }),
          (t[36] = n),
          (t[37] = w),
          (t[38] = i),
          (t[39] = f),
          (t[40] = O))
        : (O = t[40]),
      (k = i.map((t, r) => {
        let s = t.id === n;
        return (0, $.jsx)(
          te.button,
          {
            type: `button`,
            animate: { opacity: s ? 1 : 0.34, scale: s ? 1.2 : 0.95 },
            "aria-current": s ? `true` : void 0,
            "aria-label": t.loading
              ? p.formatMessage({
                  id: `codex.chatGptConversation.imageGeneration.loadingLabel`,
                  defaultMessage: `Generating image...`,
                  description: `Aria label for the image generation loading placeholder`,
                })
              : t.alt,
            className: _(
              `mx-auto mb-2 flex cursor-interaction overflow-hidden rounded-lg border border-default focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
              !t.loading && `bg-surface-secondary/85`,
            ),
            style: { height: nr, width: nr },
            initial: !1,
            transition: { duration: 0.12 },
            onClick: () => {
              e(r);
            },
            onKeyDown: (t) => {
              let n =
                t.key === `ArrowUp` || t.key === `ArrowLeft`
                  ? -1
                  : +(t.key === `ArrowDown` || t.key === `ArrowRight`);
              if (n === 0) return;
              t.preventDefault();
              let r = h + n;
              r < 0 || r >= i.length || e(r);
            },
            children: t.loading
              ? (0, $.jsx)(Lt, { presentation: `thumbnail` })
              : (0, $.jsx)(sr, {
                  image: t,
                  conversationId: a,
                  imageAssetResolver: o,
                  onAddToChat: u,
                  onDownloaded: () => d?.(t.id),
                }),
          },
          t.id,
        );
      })),
      (t[12] = n),
      (t[13] = h),
      (t[14] = a),
      (t[15] = w),
      (t[16] = c),
      (t[17] = s),
      (t[18] = o),
      (t[19] = i),
      (t[20] = p),
      (t[21] = l),
      (t[22] = u),
      (t[23] = d),
      (t[24] = f),
      (t[25] = T),
      (t[26] = E),
      (t[27] = D),
      (t[28] = O),
      (t[29] = k));
  } else ((T = t[25]), (E = t[26]), (D = t[27]), (O = t[28]), (k = t[29]));
  let A;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, $.jsx)(`div`, {
        style: { height: `calc(50% - ${nr / 2}px)` },
      })),
      (t[41] = A))
    : (A = t[41]);
  let j;
  return (
    t[42] !== T || t[43] !== E || t[44] !== D || t[45] !== O || t[46] !== k
      ? ((j = (0, $.jsxs)(`div`, {
          ref: T,
          className: E,
          inert: D,
          onWheel: O,
          children: [k, A],
        })),
        (t[42] = T),
        (t[43] = E),
        (t[44] = D),
        (t[45] = O),
        (t[46] = k),
        (t[47] = j))
      : (j = t[47]),
    j
  );
}
function Xn(e) {
  let t = (0, er.c)(54),
    {
      activeImage: n,
      clipboardScope: r,
      conversationId: i,
      fallbackImage: a,
      focusedImageRef: o,
      hasImageRail: s,
      imageAssetResolver: c,
      manualZoomPercent: l,
      onPanoramaInteraction: u,
      removeMode: d,
      sizeControlContainer: p,
      footerActions: m,
      belowHeader: h,
      renderHeaderLeadingControls: g,
      onManualZoomPercentChange: _,
    } = e,
    v = ee(),
    { onImageEditSubmit: y } = a,
    b;
  t[0] !== n.src || t[1] !== i || t[2] !== c
    ? ((b = {
        src: n.src,
        conversationId: i,
        imageAssetResolver: c,
        shouldLoadFileDataUrl: !1,
      }),
      (t[0] = n.src),
      (t[1] = i),
      (t[2] = c),
      (t[3] = b))
    : (b = t[3]);
  let {
      downloadSrc: x,
      previewSrc: S,
      isError: T,
      refetch: E,
      deleted: D,
    } = Bt(b),
    O;
  if (S == null) {
    let e;
    (t[4] !== v || t[5] !== T || t[6] !== E
      ? ((e = T
          ? (0, $.jsxs)(W, {
              className: `flex-col gap-3 select-none`,
              children: [
                (0, $.jsx)(`span`, {
                  role: `status`,
                  children: (0, $.jsx)(w, {
                    id: `codex.generatedImage.sourceUnavailable`,
                    defaultMessage: `Image unavailable`,
                    description: `Shown when a generated image could not be downloaded for the image viewer`,
                  }),
                }),
                (0, $.jsx)(C, {
                  color: `secondary`,
                  onClick: E,
                  children: (0, $.jsx)(w, {
                    id: `codex.generatedImage.retrySource`,
                    defaultMessage: `Retry`,
                    description: `Button to retry downloading a generated image that failed to load in the image viewer`,
                  }),
                }),
              ],
            })
          : (0, $.jsx)(Lt, {
              ariaLabel: v.formatMessage({
                id: `codex.generatedImage.loadingSource`,
                defaultMessage: `Loading image…`,
                description: `Accessible label while an existing generated image is being downloaded for display`,
              }),
              presentation: `single`,
            })),
        (t[4] = v),
        (t[5] = T),
        (t[6] = E),
        (t[7] = e))
      : (e = t[7]),
      (O = e));
  }
  if (D != null) {
    let e;
    if (
      (t[8] !== D || t[9] !== c
        ? ((e = (0, $.jsx)(Yt, { deleted: D, imageAssetResolver: c })),
          (t[8] = D),
          (t[9] = c),
          (t[10] = e))
        : (e = t[10]),
      (O = e),
      a.presentation !== `overlay` && n.displayVariantId == null)
    )
      return O;
  }
  if (
    a.presentation !== `overlay` &&
    n.displayVariantId == null &&
    c?.validationSessionId != null &&
    S == null
  ) {
    let e;
    return (
      t[11] === O
        ? (e = t[12])
        : ((e = (0, $.jsx)(`div`, {
            className: `[container-type:size] flex size-full items-center justify-center overflow-hidden p-4`,
            children: O,
          })),
          (t[11] = O),
          (t[12] = e)),
      e
    );
  }
  let k = n.alt,
    A;
  t[13] === n.id ? (A = t[14]) : ((A = dt(n.id)), (t[13] = n.id), (t[14] = A));
  let j = n.src,
    M = x ?? S ?? n.src,
    N = O,
    P;
  t[15] !== a.imageRef || t[16] !== o
    ? ((P = f(o, a.imageRef)), (t[15] = a.imageRef), (t[16] = o), (t[17] = P))
    : (P = t[17]);
  let F = n.id === a.imageId ? a.initialEditTool : void 0,
    te = S == null ? void 0 : n,
    ne;
  t[18] !== n.displayVariantId || t[19] !== n.id || t[20] !== y
    ? ((ne =
        y == null
          ? void 0
          : (e, t) =>
              y({ ...e, imageId: n.id, imageVariant: n.displayVariantId }, t)),
      (t[18] = n.displayVariantId),
      (t[19] = n.id),
      (t[20] = y),
      (t[21] = ne))
    : (ne = t[21]);
  let re = S ?? ``,
    I;
  t[22] === _ ? (I = t[23]) : ((I = () => _(null)), (t[22] = _), (t[23] = I));
  let L;
  t[24] !== l || t[25] !== _ || t[26] !== I
    ? ((L = { manualZoomPercent: l, onZoomPercentChange: _, onZoomToFit: I }),
      (t[24] = l),
      (t[25] = _),
      (t[26] = I),
      (t[27] = L))
    : (L = t[27]);
  let ie;
  return (
    t[28] !== n.alt ||
    t[29] !== n.id ||
    t[30] !== n.isAnimated ||
    t[31] !== n.sourceImage ||
    t[32] !== n.src ||
    t[33] !== n.tabTitle ||
    t[34] !== h ||
    t[35] !== r ||
    t[36] !== a ||
    t[37] !== m ||
    t[38] !== s ||
    t[39] !== c ||
    t[40] !== u ||
    t[41] !== d ||
    t[42] !== g ||
    t[43] !== p ||
    t[44] !== ne ||
    t[45] !== re ||
    t[46] !== L ||
    t[47] !== A ||
    t[48] !== M ||
    t[49] !== P ||
    t[50] !== F ||
    t[51] !== te ||
    t[52] !== O
      ? ((ie = (0, $.jsx)(sn, {
          ...a,
          alt: k,
          attachmentId: A,
          attachmentSrc: j,
          imageAssetResolver: c,
          clipboardScope: r,
          downloadSrc: M,
          hasImageRail: s,
          loadingContent: N,
          imageRef: P,
          imageId: n.id,
          initialEditTool: F,
          onPanoramaInteraction: u,
          panoramaImage: te,
          sourceImage: n.sourceImage,
          isAnimated: n.isAnimated,
          readOnly: a.readOnly,
          removeMode: d,
          sizeControlContainer: p,
          footerActions: m,
          title: n.tabTitle,
          belowHeader: h,
          renderHeaderLeadingControls: g,
          onImageEditSubmit: ne,
          referrerPolicy: `no-referrer`,
          src: re,
          zoom: L,
        })),
        (t[28] = n.alt),
        (t[29] = n.id),
        (t[30] = n.isAnimated),
        (t[31] = n.sourceImage),
        (t[32] = n.src),
        (t[33] = n.tabTitle),
        (t[34] = h),
        (t[35] = r),
        (t[36] = a),
        (t[37] = m),
        (t[38] = s),
        (t[39] = c),
        (t[40] = u),
        (t[41] = d),
        (t[42] = g),
        (t[43] = p),
        (t[44] = ne),
        (t[45] = re),
        (t[46] = L),
        (t[47] = A),
        (t[48] = M),
        (t[49] = P),
        (t[50] = F),
        (t[51] = te),
        (t[52] = O),
        (t[53] = ie))
      : (ie = t[53]),
    ie
  );
}
function Zn(e) {
  let t = e?.getBoundingClientRect();
  return t == null || t.width <= 0 || t.height <= 0 ? null : t;
}
function Qn(e) {
  let t = e.closest(`[data-generated-image-playground-scroll]`),
    n =
      t != null &&
      e.getBoundingClientRect().right > t.getBoundingClientRect().right;
  e.scrollIntoView({ block: `start`, inline: n ? `center` : `nearest` });
}
function $n(e, t, n, r) {
  return `translate(${Number((ve(e.left - t.left, n) / r).toFixed(4))}px, ${Number((ve(e.top - t.top, n) / r).toFixed(4))}px) scale(${Number((e.width / t.width).toFixed(4))}, ${Number((e.height / t.height).toFixed(4))})`;
}
var er, Q, tr, $, nr, rr, ir, ar, or, sr;
function cr() {
  return (cr = e(() => {
    ((er = B()),
      lt(),
      I(),
      Ne(),
      _e(),
      (Q = me()),
      (tr = k()),
      E(),
      Ue(),
      Qe(),
      he(),
      et(),
      O(),
      fe(),
      Me(),
      ut(),
      Y(),
      V(),
      Fe(),
      Et(),
      z(),
      L(),
      U(),
      g(),
      l(),
      ne(),
      pe(),
      p(),
      Jt(),
      K(),
      Ht(),
      Rt(),
      Ln(),
      vt(),
      Vn(),
      Vt(),
      en(),
      It(),
      nn(),
      Pt(),
      ($ = ge()),
      (nr = 46),
      (rr = 54),
      (ir = 6),
      (ar = 100),
      (or = T(`has-dismissed-image-canvas-view-coachmark-v1`, !1)),
      (sr = (0, Q.memo)(function (e) {
        let t = (0, er.c)(22),
          {
            image: n,
            conversationId: r,
            imageAssetResolver: i,
            onAddToChat: a,
            onDownloaded: o,
          } = e,
          s = Te(Le),
          c = ee(),
          l = i?.validationSessionId == null ? n.previewSrc : n.src,
          u;
        t[0] !== r || t[1] !== i || t[2] !== l
          ? ((u = {
              src: l,
              conversationId: r,
              imageAssetResolver: i,
              shouldLoadFileDataUrl: !1,
            }),
            (t[0] = r),
            (t[1] = i),
            (t[2] = l),
            (t[3] = u))
          : (u = t[3]);
        let { previewSrc: d, isError: f, deleted: p } = Bt(u);
        if (p != null) {
          let e;
          return (
            t[4] === p
              ? (e = t[5])
              : ((e = (0, $.jsx)(Yt, { deleted: p, compact: !0 })),
                (t[4] = p),
                (t[5] = e)),
            e
          );
        }
        if (d == null) {
          let e;
          return (
            t[6] !== c || t[7] !== f
              ? ((e = f
                  ? (0, $.jsx)(`span`, {
                      className: `flex size-full items-center justify-center text-secondary`,
                      role: `img`,
                      "aria-label": c.formatMessage({
                        id: `codex.generatedImage.thumbnailUnavailable`,
                        defaultMessage: `Image unavailable`,
                        description: `Accessible label for a generated image thumbnail whose download failed; selecting it opens the viewer with a retry button`,
                      }),
                      children: (0, $.jsx)(Se, {}),
                    })
                  : (0, $.jsx)(zt, {
                      className: `size-full`,
                      "aria-busy": !0,
                    })),
                (t[6] = c),
                (t[7] = f),
                (t[8] = e))
              : (e = t[8]),
            e
          );
        }
        let m;
        t[9] !== n ||
        t[10] !== i ||
        t[11] !== c ||
        t[12] !== a ||
        t[13] !== o ||
        t[14] !== d ||
        t[15] !== s
          ? ((m = () =>
              Ut(s, {
                displaySrc: d,
                image: n,
                imageAssetResolver: i,
                intl: c,
                onAddToChat: a,
                onDownloaded: o,
              })),
            (t[9] = n),
            (t[10] = i),
            (t[11] = c),
            (t[12] = a),
            (t[13] = o),
            (t[14] = d),
            (t[15] = s),
            (t[16] = m))
          : (m = t[16]);
        let h;
        t[17] === d
          ? (h = t[18])
          : ((h = (0, $.jsx)(`img`, {
              alt: ``,
              className: `size-full rounded-lg object-cover`,
              decoding: `async`,
              loading: `lazy`,
              referrerPolicy: `no-referrer`,
              src: d,
            })),
            (t[17] = d),
            (t[18] = h));
        let g;
        return (
          t[19] !== m || t[20] !== h
            ? ((g = (0, $.jsx)(xe, { getItems: m, children: h })),
              (t[19] = m),
              (t[20] = h),
              (t[21] = g))
            : (g = t[21]),
          g
        );
      })));
  }))();
}
function lr(e) {
  let t = (0, fr.c)(26),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ initialImages: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = Te(c),
    a = Pe(J),
    o = i.value,
    s;
  t[3] !== o.conversationId || t[4] !== o.routeKind
    ? ((s = o.routeKind === `chatgpt-thread` ? R(o.conversationId) : null),
      (t[3] = o.conversationId),
      (t[4] = o.routeKind),
      (t[5] = s))
    : (s = t[5]);
  let l = s,
    u = ee(),
    d = ue(Je, l),
    f = ue(Ct, l),
    p = ue(xt, l),
    m = ue(pt, l),
    h = ue(qe, l),
    g = ue(ft, l),
    _,
    v;
  if (
    t[6] !== f ||
    t[7] !== n ||
    t[8] !== u ||
    t[9] !== p ||
    t[10] !== g ||
    t[11] !== d
  ) {
    let e = d?.flatMap(dr) ?? [],
      r = jt({
        conversationTitle: f,
        images: p?.kind === `post` ? Gt(p.post, e) : e,
        intl: u,
      }),
      i = new Map(r.map(ur));
    _ = [];
    for (let e of d ?? []) {
      let t = [];
      for (let n of e.images) {
        let e = i.get(n.id);
        n.src == null || n.status !== `completed`
          ? t.push({ id: n.id, loading: !0 })
          : e != null && t.push(e);
      }
      _.push({ id: e.id, turnStartedAtMs: e.turnStartedAtMs, images: t });
    }
    let a = n.flatMap((e) =>
      i.has(e.id) || (g && yt(e.src))
        ? []
        : [g && yt(e.previewSrc) ? { ...e, previewSrc: e.src } : e],
    );
    ((v = _.slice(0, -1)),
      a.length > 0 &&
        v.unshift({ id: `opening-images`, images: a, turnStartedAtMs: null }),
      (t[6] = f),
      (t[7] = n),
      (t[8] = u),
      (t[9] = p),
      (t[10] = g),
      (t[11] = d),
      (t[12] = _),
      (t[13] = v));
  } else ((_ = t[12]), (v = t[13]));
  let y = r.imageAssetResolver ?? m ?? void 0,
    b;
  t[14] !== y || t[15] !== a
    ? ((b =
        y?.validationSessionId == null ? y : { ...y, validationSessionId: a }),
      (t[14] = y),
      (t[15] = a),
      (t[16] = b))
    : (b = t[16]);
  let x;
  t[17] === _
    ? (x = t[18])
    : ((x = _.at(-1) ?? null), (t[17] = _), (t[18] = x));
  let S;
  return (
    t[19] !== f ||
    t[20] !== v ||
    t[21] !== h ||
    t[22] !== r ||
    t[23] !== b ||
    t[24] !== x
      ? ((S = (0, pr.jsx)(Hn, {
          ...r,
          imageAssetResolver: b,
          conversationId: null,
          conversationTitle: f,
          historicalGeneratedImageGroups: v,
          liveTailGeneratedImageGroup: x,
          optimisticImageEditMessageId: h,
        })),
        (t[19] = f),
        (t[20] = v),
        (t[21] = h),
        (t[22] = r),
        (t[23] = b),
        (t[24] = x),
        (t[25] = S))
      : (S = t[25]),
    S
  );
}
function ur(e) {
  return [e.id, e];
}
function dr(e) {
  return e.images;
}
var fr, pr;
function mr() {
  return (mr = e(() => {
    ((fr = B()),
      _e(),
      E(),
      cr(),
      Fe(),
      Ve(),
      D(),
      He(),
      v(),
      Ye(),
      nt(),
      Wt(),
      Be(),
      Re(),
      Ke(),
      (pr = ge()));
  }))();
}
function hr(e) {
  let t = (0, yr.c)(19),
    n,
    r,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (a = t[3]))
    : (({ initialImages: n, restrictLiveTailToInitialImages: a, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a));
  let o = a !== void 0 && a,
    s = Te(Le),
    c = ee(),
    l = r.fallbackImage.sourceConversationId ?? s.value.routeConversationId,
    u = ue(i, l),
    f = ue(d, l),
    p = ue(M, l),
    m = ue(G, l),
    h,
    g;
  t[4] !== m ||
  t[5] !== u ||
  t[6] !== n ||
  t[7] !== c ||
  t[8] !== f ||
  t[9] !== o
    ? ((h =
        u == null
          ? []
          : _r({
              conversationTitle: m,
              metadataImages: n,
              generatedImageTurns: vr(u, n),
              imageNumberOffset: 0,
              intl: c,
            })),
      (g =
        f == null
          ? null
          : (_r({
              conversationTitle: m,
              metadataImages: n,
              generatedImageTurns: o ? vr([f], n) : [f],
              imageNumberOffset: h.reduce(gr, 0),
              intl: c,
            })[0] ?? null)),
      (t[4] = m),
      (t[5] = u),
      (t[6] = n),
      (t[7] = c),
      (t[8] = f),
      (t[9] = o),
      (t[10] = h),
      (t[11] = g))
    : ((h = t[10]), (g = t[11]));
  let _ = g,
    v;
  return (
    t[12] !== l ||
    t[13] !== m ||
    t[14] !== h ||
    t[15] !== _ ||
    t[16] !== p ||
    t[17] !== r
      ? ((v = (0, br.jsx)(Hn, {
          ...r,
          conversationId: l,
          conversationTitle: m,
          historicalGeneratedImageGroups: h,
          liveTailGeneratedImageGroup: _,
          optimisticImageEditMessageId: p,
        })),
        (t[12] = l),
        (t[13] = m),
        (t[14] = h),
        (t[15] = _),
        (t[16] = p),
        (t[17] = r),
        (t[18] = v))
      : (v = t[18]),
    v
  );
}
function gr(e, t) {
  return e + t.images.length;
}
function _r({
  conversationTitle: e,
  metadataImages: t,
  generatedImageTurns: n,
  imageNumberOffset: r,
  intl: i,
}) {
  let a = new Map(t.map((e) => [e.id, e])),
    o = r;
  return n.map((t) => ({
    id: t.id,
    turnStartedAtMs: t.turnStartedAtMs,
    images: t.images.map((t) => {
      if (((o += 1), t.src == null)) return { id: t.id, loading: !0 };
      let n = a.get(t.id),
        r =
          n?.alt ??
          i.formatMessage(
            {
              id: `codex.localConversation.generatedImage`,
              defaultMessage: `Generated image {imageNumber}`,
              description: `Alt text for an assistant-generated image shown in the final response`,
            },
            { imageNumber: o },
          );
      return {
        alt: r,
        isAnimated: n?.isAnimated,
        displayVariants: n?.displayVariants,
        height: n?.height,
        id: t.id,
        previewSrc: n?.previewSrc ?? t.src,
        hasPanoramaPrompt: t.hasPanoramaPrompt ?? n?.hasPanoramaPrompt,
        sourceImage: n?.sourceImage,
        src: t.src,
        tabTitle:
          n?.tabTitle ??
          (e == null
            ? r
            : i.formatMessage(
                {
                  id: `codex.localConversation.generatedImageTabTitle`,
                  defaultMessage: `{conversationTitle} - Generated image {imageNumber}`,
                  description: `Title for a generated image preview tab, prefixed by the conversation title`,
                },
                { conversationTitle: e, imageNumber: o },
              )),
        width: n?.width,
      };
    }),
  }));
}
function vr(e, t) {
  let n = new Set(t.map((e) => e.id));
  return e.flatMap((e) => {
    let t = e.images.filter((e) => n.has(e.id));
    return t.length === 0 ? [] : [{ ...e, images: t }];
  });
}
var yr, br;
function xr() {
  return (xr = e(() => {
    ((yr = B()), _e(), E(), ce(), q(), U(), cr(), S(), (br = ge()));
  }))();
}
export { Hn as a, mr as i, xr as n, cr as o, lr as r, hr as t };
//# sourceMappingURL=local-generated-image-side-panel-bec035d10b44.js.map
