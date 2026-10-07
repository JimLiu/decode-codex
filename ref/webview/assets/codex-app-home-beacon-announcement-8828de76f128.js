const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./home-beacon-2e583a7b4b17.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./chatgpt_finance-6f5d98dfb009.js",
      "./plaid-link-172809e4c5d5.js",
      "./plaid-link-fb2ecd2502fa.css",
      "./beacon-b946c3ac6b32.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  $un as r,
  ADt as i,
  FG as a,
  GJt as o,
  HE as s,
  Hcn as c,
  I2 as l,
  Ijt as u,
  KJt as d,
  L2 as f,
  Ljt as p,
  ME as m,
  Oin as h,
  PE as g,
  PG as _,
  QMt as v,
  Qun as y,
  Rin as b,
  TE as x,
  UPt as S,
  US as ee,
  Ucn as C,
  VE as w,
  Y5t as T,
  YPt as E,
  YS as D,
  ZS as O,
  Zft as k,
  _7t as A,
  _tt as j,
  ajt as M,
  bE as N,
  c6 as P,
  cfn as F,
  cft as I,
  cjt as L,
  d6 as R,
  dDt as z,
  dkt as te,
  dtn as B,
  eC as V,
  eNt as H,
  eln as U,
  f7t as W,
  ftn as G,
  gtt as K,
  i7t as ne,
  kDt as re,
  m7t as ie,
  mkt as q,
  nNt as ae,
  oft as oe,
  pDt as se,
  sfn as ce,
  t7t as le,
  tC as ue,
  vtt as de,
  wE as fe,
  xE as pe,
  y7t as me,
} from "./app-shared-122c56612a72.js";
import {
  $In as he,
  $Mt as ge,
  $Pt as _e,
  B0t as ve,
  CFt as ye,
  EFt as be,
  Ebt as J,
  HIn as xe,
  Ibt as Se,
  OFt as Ce,
  QPt as we,
  SFt as Te,
  TFt as Ee,
  Tbt as De,
  Yln as Oe,
  _Ft as ke,
  aFt as Ae,
  aNt as je,
  dFt as Me,
  dZt as Ne,
  eFt as Pe,
  eNt as Fe,
  eyn as Ie,
  fFt as Le,
  fZt as Re,
  gFt as ze,
  hFt as Be,
  iFt as Ve,
  iZt as He,
  jbt as Ue,
  kFt as We,
  lFt as Ge,
  lZt as Ke,
  nFt as qe,
  pFt as Je,
  q0t as Ye,
  qPt as Xe,
  qln as Ze,
  rFt as Qe,
  rZt as $e,
  tFt as et,
  tyn as tt,
  uFt as nt,
  uZt as rt,
  zbt as it,
} from "./app-initial-69cd8dbddec5.js";
import {
  $y as at,
  Bv as ot,
  By as st,
  Cb as ct,
  Gv as lt,
  Gy as ut,
  Hv as dt,
  Hy as ft,
  Jy as pt,
  My as mt,
  Ny as ht,
  Qy as gt,
  S_ as _t,
  Tb as vt,
  Uv as yt,
  Uy as bt,
  Vv as xt,
  Vy as St,
  Wv as Y,
  Wy as Ct,
  Xy as wt,
  Zy as Tt,
  _v as Et,
  dv as Dt,
  f_ as Ot,
  g_ as kt,
  hv as At,
  l_ as jt,
  p_ as Mt,
  u_ as Nt,
  uv as Pt,
  v_ as Ft,
  vv as It,
  x_ as Lt,
  y_ as Rt,
  yv as zt,
  zv as Bt,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as Vt,
  c as Ht,
  i as Ut,
  l as Wt,
  n as Gt,
  o as Kt,
  r as qt,
  s as Jt,
  t as Yt,
} from "./pca-connector-eligibility-62cb9543634a.js";
import { n as Xt, t as Zt } from "./actions-8e17a2020b24.js";
import { n as Qt, t as $t } from "./modal-431ab587c3f8.js";
import { n as en, t as tn } from "./pca-connector-action-5b619dd5f9f5.js";
var nn, rn;
function an() {
  return (an = e(() => {
    ((nn = `_heroSubtitle_1vk6h_2`), (rn = { heroSubtitle: nn }));
  }))();
}
function on(e) {
  let t = (0, sn.c)(72),
    {
      actionOverrides: n,
      allowExternalActions: r,
      allowRemoteImages: i,
      analyticsContext: a,
      beacon: o,
      eventAccountId: s,
      eventMetadata: l,
      getActionOverride: u,
      isDark: d,
      isForegroundLoaded: f,
      onActionComplete: p,
      onComposerText: m,
      onDismiss: h,
      onForegroundError: g,
      onForegroundLoad: _,
      onSendPrompt: v,
      onStartVoice: y,
    } = e,
    b = (0, cn.useId)(),
    x = o.ui_info,
    S = x.foreground_image_layout;
  if (S.type === `none`) return null;
  let ee;
  t[0] !== i || t[1] !== x || t[2] !== d
    ? ((ee = ot(x, d, i)), (t[0] = i), (t[1] = x), (t[2] = d), (t[3] = ee))
    : (ee = t[3]);
  let C = ee;
  if (C == null) return null;
  if (!f) {
    let e;
    return (
      t[4] !== C || t[5] !== g || t[6] !== _
        ? ((e = (0, X.jsx)(`img`, {
            alt: ``,
            "aria-hidden": !0,
            className: `hidden`,
            "data-testid": `homepage-takeover-foreground`,
            src: C,
            onError: g,
            onLoad: _,
          })),
          (t[4] = C),
          (t[5] = g),
          (t[6] = _),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let w =
      d && x.background_image_url_dark != null
        ? x.background_image_url_dark
        : x.background_image_url,
    T = w != null && Y(w) ? w : null,
    E = S.type === `wide`,
    D = o.custom_fields?.hero_image_size === `wide`,
    O =
      D ||
      o.custom_fields?.hero_image_size === `large` ||
      o.custom_fields?.hero_image_size === `medium`,
    k = `size-24 sm:size-11`;
  D
    ? (k = `min-h-0 w-57.5 max-w-full`)
    : E
      ? (k = `h-56 w-full max-w-full overflow-hidden sm:h-auto sm:rounded-3xl`)
      : o.custom_fields?.hero_image_size === `large`
        ? (k = `size-24 sm:size-20.5`)
        : o.custom_fields?.hero_image_size === `medium`
          ? (k = `size-12`)
          : S.size === `extra_small`
            ? (k = `size-9`)
            : S.size === `small` && (k = `size-11`);
  let A = D ? `gap-3` : `gap-4 sm:gap-6`,
    j;
  t[8] === A
    ? (j = t[9])
    : ((j = c(
        `relative isolate mx-auto flex min-h-[var(--height-token-empty-state-page)] group-data-[placement=below-composer]/home-takeover:min-h-0 w-full max-w-3xl flex-col items-center justify-end overflow-hidden px-3 py-6 text-center select-none sm:rounded-t-3xl`,
        A,
      )),
      (t[8] = A),
      (t[9] = j));
  let M;
  t[10] === T
    ? (M = t[11])
    : ((M =
        T == null
          ? null
          : (0, X.jsx)(`div`, {
              className: `pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 overflow-hidden sm:rounded-t-3xl`,
              children: (0, X.jsx)(`img`, {
                alt: ``,
                "aria-hidden": !0,
                className: `size-full mask-content-safe-area object-cover sm:relative sm:top-12`,
                draggable: !1,
                src: T,
              }),
            })),
      (t[10] = T),
      (t[11] = M));
  let N = !E && S.clip_shape === `circle` && `overflow-hidden rounded-full`,
    P;
  t[12] !== k || t[13] !== N
    ? ((P = c(`shrink-0`, k, N)), (t[12] = k), (t[13] = N), (t[14] = P))
    : (P = t[14]);
  let F;
  t[15] !== D || t[16] !== S.sizing || t[17] !== E
    ? ((F = E
        ? {
            aspectRatio: String(S.sizing.ratio),
            maxWidth: D
              ? void 0
              : `min(769px, ${S.sizing.ratio * 42}svh, ${S.sizing.ratio * 420}px)`,
          }
        : void 0),
      (t[15] = D),
      (t[16] = S.sizing),
      (t[17] = E),
      (t[18] = F))
    : (F = t[18]);
  let I = D && !E ? `h-auto w-full` : `size-full`,
    L = E || S.clip_shape === `circle` ? `object-cover` : `object-contain`,
    R;
  t[19] !== I || t[20] !== L
    ? ((R = c(`select-none`, I, L)), (t[19] = I), (t[20] = L), (t[21] = R))
    : (R = t[21]);
  let z;
  t[22] !== C || t[23] !== g || t[24] !== _ || t[25] !== R
    ? ((z = (0, X.jsx)(`img`, {
        alt: ``,
        "aria-hidden": !0,
        className: R,
        "data-testid": `homepage-takeover-foreground`,
        draggable: !1,
        src: C,
        onError: g,
        onLoad: _,
      })),
      (t[22] = C),
      (t[23] = g),
      (t[24] = _),
      (t[25] = R),
      (t[26] = z))
    : (z = t[26]);
  let te;
  t[27] !== z || t[28] !== P || t[29] !== F
    ? ((te = (0, X.jsx)(`div`, { className: P, style: F, children: z })),
      (t[27] = z),
      (t[28] = P),
      (t[29] = F),
      (t[30] = te))
    : (te = t[30]);
  let B = O && !D ? `max-w-113` : `max-w-xl`,
    V = O ? `gap-6` : `gap-4`,
    H;
  t[31] !== B || t[32] !== V
    ? ((H = c(`flex w-full flex-col items-center`, B, V)),
      (t[31] = B),
      (t[32] = V),
      (t[33] = H))
    : (H = t[33]);
  let U = O ? `text-heading-sm leading-6.5` : `text-lg leading-6`,
    W;
  t[34] === U
    ? (W = t[35])
    : ((W = c(`font-medium text-default`, U)), (t[34] = U), (t[35] = W));
  let G;
  t[36] !== x.title || t[37] !== W || t[38] !== b
    ? ((G = (0, X.jsx)(`h2`, { id: b, className: W, children: x.title })),
      (t[36] = x.title),
      (t[37] = W),
      (t[38] = b),
      (t[39] = G))
    : (G = t[39]);
  let K;
  t[40] !== O || t[41] !== D || t[42] !== x.subtitle
    ? ((K =
        x.subtitle == null
          ? null
          : (0, X.jsx)(`p`, {
              className: c(
                `text-secondary`,
                D && `max-w-72`,
                O ? rn.heroSubtitle : `text-sm`,
              ),
              children: x.subtitle,
            })),
      (t[40] = O),
      (t[41] = D),
      (t[42] = x.subtitle),
      (t[43] = K))
    : (K = t[43]);
  let ne;
  t[44] !== G || t[45] !== K
    ? ((ne = (0, X.jsxs)(`div`, {
        className: `flex flex-col items-center gap-2`,
        children: [G, K],
      })),
      (t[44] = G),
      (t[45] = K),
      (t[46] = ne))
    : (ne = t[46]);
  let re = O ? `takeoverHero` : `takeover`,
    ie;
  t[47] !== n ||
  t[48] !== r ||
  t[49] !== i ||
  t[50] !== a ||
  t[51] !== o ||
  t[52] !== s ||
  t[53] !== l ||
  t[54] !== u ||
  t[55] !== p ||
  t[56] !== m ||
  t[57] !== h ||
  t[58] !== v ||
  t[59] !== y ||
  t[60] !== re
    ? ((ie = (0, X.jsx)(`div`, {
        className: `flex flex-col items-center gap-2 sm:flex-row sm:justify-center`,
        children: (0, X.jsx)(Zt, {
          actionItems: o.action_items,
          actionOverrides: n,
          allowExternalActions: r,
          allowRemoteImages: i,
          analyticsContext: a,
          beacon: o,
          eventAccountId: s,
          eventMetadata: l,
          getActionOverride: u,
          onActionComplete: p,
          onComposerText: m,
          onDismiss: h,
          onSendPrompt: v,
          onStartVoice: y,
          variant: re,
        }),
      })),
      (t[47] = n),
      (t[48] = r),
      (t[49] = i),
      (t[50] = a),
      (t[51] = o),
      (t[52] = s),
      (t[53] = l),
      (t[54] = u),
      (t[55] = p),
      (t[56] = m),
      (t[57] = h),
      (t[58] = v),
      (t[59] = y),
      (t[60] = re),
      (t[61] = ie))
    : (ie = t[61]);
  let q;
  t[62] !== H || t[63] !== ne || t[64] !== ie
    ? ((q = (0, X.jsxs)(`div`, { className: H, children: [ne, ie] })),
      (t[62] = H),
      (t[63] = ne),
      (t[64] = ie),
      (t[65] = q))
    : (q = t[65]);
  let ae;
  return (
    t[66] !== te || t[67] !== q || t[68] !== j || t[69] !== M || t[70] !== b
      ? ((ae = (0, X.jsxs)(`section`, {
          "aria-labelledby": b,
          className: j,
          "data-homepage-takeover": !0,
          children: [M, te, q],
        })),
        (t[66] = te),
        (t[67] = q),
        (t[68] = j),
        (t[69] = M),
        (t[70] = b),
        (t[71] = ae))
      : (ae = t[71]),
    ae
  );
}
var sn, cn, X;
function ln() {
  return (ln = e(() => {
    ((sn = ce()), C(), (cn = F()), Xt(), xt(), an(), (X = U()));
  }))();
}
function un(e) {
  let t = (0, pn.c)(107),
    {
      actionOverrides: r,
      allowExternalActions: i,
      allowRemoteImages: a,
      analyticsContext: s,
      beacon: l,
      eventAccountId: u,
      eventMetadata: d,
      getActionOverride: f,
      onComposerText: p,
      onDismiss: h,
      onOpen: g,
      onPageShown: _,
      onResolve: v,
      onSendPrompt: y,
      onStartVoice: x,
    } = e,
    S = i === void 0 || i,
    C = a === void 0 || a,
    w = ie(o),
    T = b(),
    E = l.ui_info.pages,
    D;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = new Set()), (t[0] = D))
    : (D = t[0]);
  let k = (0, mn.useRef)(D),
    A = (0, mn.useRef)(0),
    [j, M] = (0, mn.useState)(0),
    N = E[j] ?? E[0];
  if (N == null) return null;
  let F = j === 0,
    I = j === E.length - 1,
    L;
  if (t[1] !== l.action_items || t[2] !== N.cta_action_item_id) {
    let e;
    (t[4] === N.cta_action_item_id
      ? (e = t[5])
      : ((e = (e) => e.id === N.cta_action_item_id),
        (t[4] = N.cta_action_item_id),
        (t[5] = e)),
      (L = l.action_items.find(e)),
      (t[1] = l.action_items),
      (t[2] = N.cta_action_item_id),
      (t[3] = L));
  } else L = t[3];
  let z = L,
    te;
  t[6] !== z || t[7] !== N.cta_text
    ? ((te = z == null ? null : { ...z, text: N.cta_text }),
      (t[6] = z),
      (t[7] = N.cta_text),
      (t[8] = te))
    : (te = t[8]);
  let B = te,
    H;
  t[9] !== s?.suppressLifecycle || t[10] !== l || t[11] !== _ || t[12] !== w
    ? ((H = (e, t, n) => {
        k.current.has(e.id) ||
          (k.current.add(e.id),
          s?.suppressLifecycle !== !0 &&
            nt(w, l, { navigationMethod: n, page: e, pageIndex: t }),
          _?.({ navigationMethod: n, pageId: e.id, pageIndex: t }));
      }),
      (t[9] = s?.suppressLifecycle),
      (t[10] = l),
      (t[11] = _),
      (t[12] = w),
      (t[13] = H))
    : (H = t[13]);
  let U = H,
    W;
  t[14] !== j || t[15] !== E || t[16] !== U
    ? ((W = (e, t) => {
        let n = Math.min(Math.max(e, 0), E.length - 1),
          r = E[n];
        n !== j && r != null && (U(r, n, t), M(n));
      }),
      (t[14] = j),
      (t[15] = E),
      (t[16] = U),
      (t[17] = W))
    : (W = t[17]);
  let G = W,
    K;
  t[18] !== g || t[19] !== N || t[20] !== j || t[21] !== U
    ? ((K = () => {
        (g?.(), U(N, j, `initial`));
      }),
      (t[18] = g),
      (t[19] = N),
      (t[20] = j),
      (t[21] = U),
      (t[22] = K))
    : (K = t[22]);
  let ne = K,
    re;
  t[23] !== F || t[24] !== I || t[25] !== G || t[26] !== j
    ? ((re = (e) => {
        e.key === `ArrowRight` && !I
          ? (e.preventDefault(), G(j + 1, `keyboard`))
          : e.key === `ArrowLeft` &&
            !F &&
            (e.preventDefault(), G(j - 1, `keyboard`));
      }),
      (t[23] = F),
      (t[24] = I),
      (t[25] = G),
      (t[26] = j),
      (t[27] = re))
    : (re = t[27]);
  let q = re,
    ae;
  t[28] !== G || t[29] !== j || t[30] !== E.length
    ? ((ae = (e) => {
        let t = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (Math.abs(t) < _n || Date.now() < A.current) return;
        let n = t > 0 ? j + 1 : j - 1;
        n < 0 ||
          n >= E.length ||
          (e.preventDefault(), (A.current = Date.now() + gn), G(n, `wheel`));
      }),
      (t[28] = G),
      (t[29] = j),
      (t[30] = E.length),
      (t[31] = ae))
    : (ae = t[31]);
  let oe = ae,
    se;
  t[32] !== s?.suppressLifecycle ||
  t[33] !== l ||
  t[34] !== G ||
  t[35] !== N ||
  t[36] !== j ||
  t[37] !== E ||
  t[38] !== w
    ? ((se = (e) => {
        let t = j + (e === `previous` ? -1 : 1),
          n = E[t];
        n != null &&
          (s?.suppressLifecycle !== !0 &&
            Ge(w, l, {
              direction: e,
              fromPage: N,
              fromPageIndex: j,
              toPage: n,
              toPageIndex: t,
            }),
          G(t, e === `previous` ? `previous_arrow` : `next_arrow`));
      }),
      (t[32] = s?.suppressLifecycle),
      (t[33] = l),
      (t[34] = G),
      (t[35] = N),
      (t[36] = j),
      (t[37] = E),
      (t[38] = w),
      (t[39] = se))
    : (se = t[39]);
  let ce = se,
    le;
  t[40] !== q || t[41] !== ne
    ? ((le = { onKeyDown: q, onOpenAutoFocus: ne }),
      (t[40] = q),
      (t[41] = ne),
      (t[42] = le))
    : (le = t[42]);
  let ue;
  t[43] !== l.ui_info.close_aria_label || t[44] !== T
    ? ((ue =
        l.ui_info.close_aria_label ??
        T.formatMessage({
          id: `beacon.multiPage.close`,
          defaultMessage: `Close`,
          description: `Short accessible label for the close button in a backend-driven multi-page Beacon announcement dialog. The label is read by assistive technology and is not visible.`,
        })),
      (t[43] = l.ui_info.close_aria_label),
      (t[44] = T),
      (t[45] = ue))
    : (ue = t[45]);
  let de;
  t[46] === h
    ? (de = t[47])
    : ((de = (e) => {
        e || h();
      }),
      (t[46] = h),
      (t[47] = de));
  let fe;
  t[48] !== C || t[49] !== N
    ? ((fe = C ? (0, Z.jsx)(dn, { page: N }, N.id) : null),
      (t[48] = C),
      (t[49] = N),
      (t[50] = fe))
    : (fe = t[50]);
  let pe;
  t[51] === N.title
    ? (pe = t[52])
    : ((pe = (0, Z.jsx)(V, { className: `heading-dialog`, children: N.title })),
      (t[51] = N.title),
      (t[52] = pe));
  let me;
  t[53] === N.description
    ? (me = t[54])
    : ((me = (0, Z.jsx)(n, {
        className: `text-base leading-snug tracking-tight text-secondary`,
        children: N.description,
      })),
      (t[53] = N.description),
      (t[54] = me));
  let he;
  t[55] === N.footnote
    ? (he = t[56])
    : ((he =
        N.footnote == null
          ? null
          : (0, Z.jsx)(`p`, {
              className: `mt-2 text-center text-xs text-codex-description select-none`,
              children: N.footnote,
            })),
      (t[55] = N.footnote),
      (t[56] = he));
  let ge;
  t[57] !== pe || t[58] !== me || t[59] !== he
    ? ((ge = (0, Z.jsxs)(`div`, {
        className: `flex flex-col items-center gap-2 px-8 pt-10 text-center select-none`,
        children: [pe, me, he],
      })),
      (t[57] = pe),
      (t[58] = me),
      (t[59] = he),
      (t[60] = ge))
    : (ge = t[60]);
  let _e;
  t[61] === B
    ? (_e = t[62])
    : ((_e = B == null ? [] : [B]), (t[61] = B), (t[62] = _e));
  let ve = F ? `min-w-37.5` : void 0,
    ye;
  t[63] !== I || t[64] !== G || t[65] !== h || t[66] !== j
    ? ((ye = () => {
        I ? h() : G(j + 1, `cta`);
      }),
      (t[63] = I),
      (t[64] = G),
      (t[65] = h),
      (t[66] = j),
      (t[67] = ye))
    : (ye = t[67]);
  let be;
  t[68] !== N.cta_text || t[69] !== ve || t[70] !== ye
    ? ((be = (0, Z.jsx)(m, {
        className: ve,
        size: `beaconCarousel`,
        onClick: ye,
        children: N.cta_text,
      })),
      (t[68] = N.cta_text),
      (t[69] = ve),
      (t[70] = ye),
      (t[71] = be))
    : (be = t[71]);
  let J;
  t[72] !== r ||
  t[73] !== S ||
  t[74] !== C ||
  t[75] !== s ||
  t[76] !== l ||
  t[77] !== u ||
  t[78] !== d ||
  t[79] !== f ||
  t[80] !== p ||
  t[81] !== h ||
  t[82] !== v ||
  t[83] !== y ||
  t[84] !== x ||
  t[85] !== _e ||
  t[86] !== be
    ? ((J = (0, Z.jsx)(`div`, {
        className: `flex justify-center px-8 pt-6`,
        children: (0, Z.jsx)(Zt, {
          actionItems: _e,
          actionOverrides: r,
          allowExternalActions: S,
          allowRemoteImages: C,
          analyticsContext: s,
          beacon: l,
          eventAccountId: u,
          eventMetadata: d,
          fallback: be,
          getActionOverride: f,
          onActionComplete: v,
          onComposerText: p,
          onDismiss: h,
          onSendPrompt: y,
          onStartVoice: x,
          useExternalBrowser: !0,
          variant: `carousel`,
        }),
      })),
      (t[72] = r),
      (t[73] = S),
      (t[74] = C),
      (t[75] = s),
      (t[76] = l),
      (t[77] = u),
      (t[78] = d),
      (t[79] = f),
      (t[80] = p),
      (t[81] = h),
      (t[82] = v),
      (t[83] = y),
      (t[84] = x),
      (t[85] = _e),
      (t[86] = be),
      (t[87] = J))
    : (J = t[87]);
  let xe;
  t[88] !== ce ||
  t[89] !== T ||
  t[90] !== F ||
  t[91] !== I ||
  t[92] !== G ||
  t[93] !== j ||
  t[94] !== E
    ? ((xe =
        E.length <= 1
          ? null
          : (0, Z.jsxs)(`div`, {
              className: `relative mt-6 flex h-6 items-center justify-center px-4`,
              children: [
                (0, Z.jsx)(m, {
                  className: c(
                    `absolute start-4 opacity-0 group-hover:opacity-100 focus-visible:opacity-100`,
                    F && `invisible`,
                  ),
                  "aria-label": T.formatMessage({
                    id: `beacon.multiPage.previous`,
                    defaultMessage: `Previous page`,
                    description: `Accessible label for the icon button that moves to the previous card in a backend-driven multi-page Beacon announcement dialog. The label is not visible.`,
                  }),
                  color: `ghost`,
                  disabled: F,
                  size: `inputIcon`,
                  radius: `full`,
                  uniform: !0,
                  onClick: () => ce(`previous`),
                  children: (0, Z.jsx)(P, {}),
                }),
                (0, Z.jsx)(`div`, {
                  "aria-label": T.formatMessage({
                    id: `beacon.multiPage.progress`,
                    defaultMessage: `Page progress`,
                    description: `Accessible group label for progress dots that show and change the current card in a backend-driven multi-page Beacon announcement dialog.`,
                  }),
                  className: `flex items-center`,
                  role: `group`,
                  children: E.map((e, t) =>
                    (0, Z.jsx)(
                      m,
                      {
                        "aria-current": t === j ? `page` : void 0,
                        "aria-label": T.formatMessage(
                          {
                            id: `beacon.multiPage.goToPage`,
                            defaultMessage: `Go to page {pageNumber}`,
                            description: `Accessible label for a progress dot that jumps to a card in a backend-driven multi-page Beacon announcement dialog. {pageNumber} is the one-based card number.`,
                          },
                          { pageNumber: t + 1 },
                        ),
                        color: `ghost`,
                        size: `paginationDot`,
                        onClick: () => G(t, `dot`),
                        children: (0, Z.jsx)(`span`, {
                          "aria-hidden": !0,
                          className: c(
                            `size-1.75 rounded-full`,
                            t === j ? `bg-text` : `bg-text/15`,
                          ),
                        }),
                      },
                      e.id,
                    ),
                  ),
                }),
                (0, Z.jsx)(m, {
                  className: c(
                    `absolute end-4 opacity-0 group-hover:opacity-100 focus-visible:opacity-100`,
                    I && `invisible`,
                  ),
                  "aria-label": T.formatMessage({
                    id: `beacon.multiPage.next`,
                    defaultMessage: `Next page`,
                    description: `Accessible label for the icon button that moves to the next card in a backend-driven multi-page Beacon announcement dialog. The label is not visible.`,
                  }),
                  color: `ghost`,
                  disabled: I,
                  size: `inputIcon`,
                  radius: `full`,
                  uniform: !0,
                  onClick: () => ce(`next`),
                  children: (0, Z.jsx)(R, {}),
                }),
              ],
            })),
      (t[88] = ce),
      (t[89] = T),
      (t[90] = F),
      (t[91] = I),
      (t[92] = G),
      (t[93] = j),
      (t[94] = E),
      (t[95] = xe))
    : (xe = t[95]);
  let Se;
  t[96] !== oe || t[97] !== fe || t[98] !== ge || t[99] !== J || t[100] !== xe
    ? ((Se = (0, Z.jsx)(ee, {
        variant: `chatgpt`,
        children: (0, Z.jsxs)(`div`, {
          className: `group pb-6`,
          onWheel: oe,
          children: [fe, ge, J, xe],
        }),
      })),
      (t[96] = oe),
      (t[97] = fe),
      (t[98] = ge),
      (t[99] = J),
      (t[100] = xe),
      (t[101] = Se))
    : (Se = t[101]);
  let Ce;
  return (
    t[102] !== le || t[103] !== ue || t[104] !== de || t[105] !== Se
      ? ((Ce = (0, Z.jsx)(O, {
          open: !0,
          contentProps: le,
          dialogCloseLabel: ue,
          size: `beacon`,
          variant: `beacon`,
          onOpenChange: de,
          children: Se,
        })),
        (t[102] = le),
        (t[103] = ue),
        (t[104] = de),
        (t[105] = Se),
        (t[106] = Ce))
      : (Ce = t[106]),
    Ce
  );
}
function dn(e) {
  let t = (0, pn.c)(18),
    { page: n } = e,
    r = G(),
    i;
  t[0] === n.video_poster_url
    ? (i = t[1])
    : ((i =
        n.video_poster_url != null && Y(n.video_poster_url)
          ? n.video_poster_url
          : null),
      (t[0] = n.video_poster_url),
      (t[1] = i));
  let a = i,
    o;
  t[2] !== n.image_variant_urls || t[3] !== n.media_type || t[4] !== n.media_url
    ? ((o = []),
      n.media_type === `image` &&
        (o = [n.media_url, ...(n.image_variant_urls ?? [])].filter(fn)),
      (t[2] = n.image_variant_urls),
      (t[3] = n.media_type),
      (t[4] = n.media_url),
      (t[5] = o))
    : (o = t[5]);
  let [s, c] = (0, mn.useState)(0),
    l;
  t[6] !== o.length || t[7] !== r
    ? ((l = () => {
        if (r || o.length <= 1) return;
        let e = window.setInterval(() => {
          c((e) => (e + 1) % o.length);
        }, hn);
        return () => window.clearInterval(e);
      }),
      (t[6] = o.length),
      (t[7] = r),
      (t[8] = l))
    : (l = t[8]);
  let u;
  if (
    (t[9] !== o.length || t[10] !== r
      ? ((u = [o.length, r]), (t[9] = o.length), (t[10] = r), (t[11] = u))
      : (u = t[11]),
    (0, mn.useEffect)(l, u),
    n.media_type === `video` && a != null)
  ) {
    let e;
    return (
      t[12] !== n.media_alt || t[13] !== a
        ? ((e = (0, Z.jsx)(`img`, {
            alt: n.media_alt,
            className: `h-62.5 w-full object-cover`,
            draggable: !1,
            src: a,
          })),
          (t[12] = n.media_alt),
          (t[13] = a),
          (t[14] = e))
        : (e = t[14]),
      e
    );
  }
  let d = o[s % o.length],
    f;
  return (
    t[15] !== d || t[16] !== n.media_alt
      ? ((f =
          d == null
            ? null
            : (0, Z.jsx)(`img`, {
                alt: n.media_alt,
                className: `h-62.5 w-full object-cover`,
                draggable: !1,
                src: d,
              })),
        (t[15] = d),
        (t[16] = n.media_alt),
        (t[17] = f))
      : (f = t[17]),
    f
  );
}
function fn(e) {
  return e != null && Y(e);
}
var pn, mn, Z, hn, gn, _n;
function vn() {
  return (vn = e(() => {
    ((pn = ce()),
      C(),
      B(),
      W(),
      (mn = F()),
      h(),
      Ve(),
      g(),
      ue(),
      D(),
      de(),
      d(),
      Xt(),
      xt(),
      (Z = U()),
      (hn = 3e3),
      (gn = 700),
      (_n = 40));
  }))();
}
function yn(e) {
  let t = (0, wn.c)(48),
    {
      actionAccountId: n,
      analyticsContext: r,
      beacon: i,
      dismissAriaLabel: a,
      eventMetadata: s,
      onDismiss: c,
      onResolve: l,
    } = e,
    u = ie(o),
    [d, f] = (0, Tn.useState)(``),
    [p, h] = (0, Tn.useState)(!1),
    [g, _] = (0, Tn.useState)(null),
    v;
  t[0] !== n || t[1] !== r?.suppressLifecycle || t[2] !== u
    ? ((v = {
        submit_personalized_information_questionnaire_feedback: (e) =>
          Sn(e)
            ? r?.suppressLifecycle === !0
              ? (_(e),
                { didComplete: !0, eventAccountId: void 0, shouldResolve: !1 })
              : (_(e),
                Me(u, e.action_v2),
                h(!0),
                Cn(e)
                  .then(() => ({
                    didComplete: !0,
                    eventAccountId: n,
                    shouldResolve: !0,
                  }))
                  .catch(xn)
                  .finally(() => h(!1)))
            : !1,
      }),
      (t[0] = n),
      (t[1] = r?.suppressLifecycle),
      (t[2] = u),
      (t[3] = v))
    : (v = t[3]);
  let y = v,
    b;
  t[4] !== r?.suppressLifecycle ||
  t[5] !== d ||
  t[6] !== p ||
  t[7] !== l ||
  t[8] !== u ||
  t[9] !== g
    ? ((b = () => {
        if (g == null || p) return;
        let e = d.trim();
        if (e.length === 0) {
          l(g);
          return;
        }
        if (r?.suppressLifecycle === !0) {
          l(g);
          return;
        }
        (h(!0),
          l(g),
          Cn(g, e)
            .then(() => {
              u.get(E).success(g.action_v2.success_toast_message);
            })
            .catch(bn)
            .finally(() => h(!1)));
      }),
      (t[4] = r?.suppressLifecycle),
      (t[5] = d),
      (t[6] = p),
      (t[7] = l),
      (t[8] = u),
      (t[9] = g),
      (t[10] = b))
    : (b = t[10]);
  let x = b,
    S;
  t[11] === x
    ? (S = t[12])
    : ((S = (e) => {
        e.key !== `Enter` ||
          e.nativeEvent.isComposing ||
          (e.preventDefault(), x());
      }),
      (t[11] = x),
      (t[12] = S));
  let ee = S,
    C;
  t[13] !== r?.suppressLifecycle ||
  t[14] !== i.action_items ||
  t[15] !== c ||
  t[16] !== u
    ? ((C = () => {
        (r?.suppressLifecycle !== !0 && Le(u, i.action_items[0].action_v2),
          c());
      }),
      (t[13] = r?.suppressLifecycle),
      (t[14] = i.action_items),
      (t[15] = c),
      (t[16] = u),
      (t[17] = C))
    : (C = t[17]);
  let w = C,
    T = i.ui_info.banner_design === "default" ? `aside` : `bodyOnNarrow`,
    D;
  t[18] === i.ui_info.description
    ? (D = t[19])
    : ((D = (0, Q.jsx)(`span`, { children: i.ui_info.description })),
      (t[18] = i.ui_info.description),
      (t[19] = D));
  let O;
  t[20] !== d || t[21] !== ee || t[22] !== p || t[23] !== g || t[24] !== x
    ? ((O =
        g == null
          ? null
          : (0, Q.jsxs)(`div`, {
              className: `flex min-w-0 items-center gap-2`,
              children: [
                (0, Q.jsx)(Ze, {
                  autoFocus: !0,
                  "aria-label": g.action_v2.details_placeholder,
                  maxLength: g.action_v2.details_max_length ?? 2e3,
                  name: `personalized-information-questionnaire-details`,
                  placeholder: g.action_v2.details_placeholder,
                  value: d,
                  variant: `ghost`,
                  onChange: (e) => f(e.currentTarget.value),
                  onKeyDown: ee,
                }),
                (0, Q.jsx)(m, {
                  disabled: p,
                  loading: p,
                  size: `composerSm`,
                  type: `button`,
                  onClick: x,
                  children: g.action_v2.details_submit_button_text,
                }),
              ],
            })),
      (t[20] = d),
      (t[21] = ee),
      (t[22] = p),
      (t[23] = g),
      (t[24] = x),
      (t[25] = O))
    : (O = t[25]);
  let k;
  t[26] !== D || t[27] !== O
    ? ((k = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-3`,
        children: [D, O],
      })),
      (t[26] = D),
      (t[27] = O),
      (t[28] = k))
    : (k = t[28]);
  let A;
  t[29] !== y ||
  t[30] !== r ||
  t[31] !== i ||
  t[32] !== s ||
  t[33] !== w ||
  t[34] !== g
    ? ((A =
        g == null
          ? (0, Q.jsx)(Zt, {
              actionItems: i.action_items,
              actionOverrides: y,
              analyticsContext: r,
              beacon: i,
              eventMetadata: s,
              onDismiss: w,
              variant: `banner`,
            })
          : null),
      (t[29] = y),
      (t[30] = r),
      (t[31] = i),
      (t[32] = s),
      (t[33] = w),
      (t[34] = g),
      (t[35] = A))
    : (A = t[35]);
  let j;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Q.jsx)(K, {})), (t[36] = j))
    : (j = t[36]);
  let M;
  t[37] !== a || t[38] !== w
    ? ((M = (0, Q.jsx)(m, {
        "aria-label": a,
        color: `ghost`,
        size: `icon`,
        type: `button`,
        uniform: !0,
        onClick: w,
        children: j,
      })),
      (t[37] = a),
      (t[38] = w),
      (t[39] = M))
    : (M = t[39]);
  let N;
  t[40] !== M || t[41] !== A
    ? ((N = (0, Q.jsxs)(Q.Fragment, { children: [A, M] })),
      (t[40] = M),
      (t[41] = A),
      (t[42] = N))
    : (N = t[42]);
  let P;
  return (
    t[43] !== i.ui_info.title || t[44] !== N || t[45] !== T || t[46] !== k
      ? ((P = (0, Q.jsx)(`div`, {
          className: Ot,
          children: (0, Q.jsx)(mt, {
            actionsPlacement: T,
            title: i.ui_info.title,
            description: k,
            additionalActions: N,
          }),
        })),
        (t[43] = i.ui_info.title),
        (t[44] = N),
        (t[45] = T),
        (t[46] = k),
        (t[47] = P))
      : (P = t[47]),
    P
  );
}
function bn() {}
function xn() {
  return !1;
}
function Sn(e) {
  return (
    e.action_v2.action_enum ===
    `submit_personalized_information_questionnaire_feedback`
  );
}
async function Cn(e, t) {
  let n = e.action_v2;
  await M.safePost(`/sidebar/personalized_information_questionnaire_feedback`, {
    requestBody: {
      answer: n.answer,
      citation: {
        citation_uuid: n.citation_uuid,
        conversation_context_type: n.conversation_context_type,
      },
      conversation_id: n.conversation_id,
      ...(t == null ? {} : { details: t }),
      message_id: n.message_id,
      question_id: n.question_id,
      questionnaire_id: n.questionnaire_id,
      surface: n.surface,
    },
  });
}
var wn, Tn, Q;
function En() {
  return (En = e(() => {
    ((wn = ce()),
      W(),
      (Tn = F()),
      g(),
      de(),
      ht(),
      Oe(),
      S(),
      Mt(),
      d(),
      L(),
      Xt(),
      Ve(),
      (Q = U()));
  }))();
}
var Dn;
function On() {
  return (On = e(() => {
    Dn = `` + new URL(`google-chrome-b97bd1d35324.svg`, import.meta.url).href;
  }))();
}
var kn;
function An() {
  return (An = e(() => {
    kn = `` + new URL(`microsoft-edge-31690c952b7e.svg`, import.meta.url).href;
  }))();
}
var jn;
function Mn() {
  return (Mn = e(() => {
    jn = `` + new URL(`brave-15a9adadc753.svg`, import.meta.url).href;
  }))();
}
var Nn;
function Pn() {
  return (Pn = e(() => {
    Nn = `` + new URL(`opera-1707594bde7f.svg`, import.meta.url).href;
  }))();
}
var Fn;
function In() {
  return (In = e(() => {
    Fn = `` + new URL(`vivaldi-7c9d729fe95b.svg`, import.meta.url).href;
  }))();
}
function Ln(e) {
  let t = (0, zn.c)(13),
    {
      accountId: n,
      beacon: r,
      children: i,
      eventMetadata: a,
      onUnsupported: s,
    } = e,
    c = ie(o),
    u = (0, Bn.useContext)(Lt),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = l()), (t[0] = d))
    : (d = t[0]);
  let f = d,
    p = me(Fe),
    m = f == null || (p && a?.suppressLifecycle !== !0),
    h,
    g;
  if (
    (t[1] !== n ||
    t[2] !== r.beacon_id ||
    t[3] !== a ||
    t[4] !== m ||
    t[5] !== s ||
    t[6] !== c
      ? ((h = () => {
          m &&
            (s == null
              ? (a ?? new ct(c).suppressUnsupportedHomeBeacon(n, r.beacon_id))
              : s());
        }),
        (g = [n, r.beacon_id, a, m, s, c]),
        (t[1] = n),
        (t[2] = r.beacon_id),
        (t[3] = a),
        (t[4] = m),
        (t[5] = s),
        (t[6] = c),
        (t[7] = h),
        (t[8] = g))
      : ((h = t[7]), (g = t[8])),
    (0, Bn.useEffect)(h, g),
    m)
  )
    return null;
  let _;
  if (t[9] !== r || t[10] !== i || t[11] !== u?.allowExternalActions) {
    let e = {
      ...r,
      ui_info: {
        ...r.ui_info,
        icon_image_url: new URL(Hn[f], window.location.href).href,
      },
    };
    ((_ =
      u?.allowExternalActions === !0
        ? (0, Vn.jsx)(Rn, { beacon: e, children: i })
        : i(e)),
      (t[9] = r),
      (t[10] = i),
      (t[11] = u?.allowExternalActions),
      (t[12] = _));
  } else _ = t[12];
  return _;
}
function Rn(e) {
  let t = (0, zn.c)(6),
    { beacon: n, children: r } = e,
    i = ie(xe),
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = (e) => {
        let t = Bt(e);
        e.type === `primary` &&
          e.action_v2.action_enum === `open_url` &&
          t != null &&
          !t.startsWith(`/`) &&
          ge(i);
      }),
      (t[0] = i),
      (t[1] = a));
  let o;
  return (
    t[2] !== n || t[3] !== r || t[4] !== a
      ? ((o = r(n, a)), (t[2] = n), (t[3] = r), (t[4] = a), (t[5] = o))
      : (o = t[5]),
    o
  );
}
var zn, Bn, Vn, Hn;
function Un() {
  return (Un = e(() => {
    ((zn = ce()),
      W(),
      (Bn = F()),
      vt(),
      xt(),
      f(),
      je(),
      _t(),
      On(),
      An(),
      d(),
      he(),
      Mn(),
      Pn(),
      In(),
      (Vn = U()),
      (Hn = { chrome: Dn, edge: kn, brave: jn, opera: Nn, vivaldi: Fn }));
  }))();
}
var Wn, Gn;
function Kn() {
  return (Kn = e(() => {
    ((Wn = `_banner_12sq8_2`), (Gn = { banner: Wn }));
  }))();
}
function qn(e) {
  let t = (0, tr.c)(26);
  if (_e(e.beacon)) {
    let n =
        e.eventMetadata?.suppressLifecycle === !0 ||
        e.analyticsContext?.suppressLifecycle === !0,
      r;
    t[0] !== e.accountId ||
    t[1] !== e.analyticsContext ||
    t[2] !== e.beacon ||
    t[3] !== e.onActionComplete ||
    t[4] !== e.onDismiss ||
    t[5] !== n
      ? ((r = (0, $.jsx)(
          ir,
          {
            accountId: e.accountId,
            analyticsContext: e.analyticsContext,
            beacon: e.beacon,
            isPreview: n,
            onActionComplete: e.onActionComplete,
            onDismiss: e.onDismiss,
          },
          e.accountId,
        )),
        (t[0] = e.accountId),
        (t[1] = e.analyticsContext),
        (t[2] = e.beacon),
        (t[3] = e.onActionComplete),
        (t[4] = e.onDismiss),
        (t[5] = n),
        (t[6] = r))
      : (r = t[6]);
    let i = r,
      a;
    return (
      t[7] !== i || t[8] !== e.renderPresentation
        ? ((a =
            e.renderPresentation == null
              ? i
              : e.renderPresentation({
                  content: i,
                  supportStatus: `supported`,
                })),
          (t[7] = i),
          (t[8] = e.renderPresentation),
          (t[9] = a))
        : (a = t[9]),
      a
    );
  }
  let n;
  t[10] === e
    ? (n = t[11])
    : ((n = (t, n, r) => {
        let i = t === void 0 ? $t : t;
        return (0, $.jsx)(
          Jn,
          {
            contentProps: { ...e, beacon: n ?? e.beacon },
            Modal: i,
            onActionSuccess: r,
          },
          JSON.stringify([
            e.accountId,
            e.actionAccountId,
            e.beacon.beacon_id,
            e.eventMetadata?.conversationId,
            e.eventMetadata?.messageId,
          ]),
        );
      }),
      (t[10] = e),
      (t[11] = n));
  let r = n;
  if (
    e.beacon.beacon_id === `home_feature_browser_extension_install_banner` &&
    Xe(e.beacon)
  ) {
    let n;
    t[12] === r
      ? (n = t[13])
      : ((n = (e, t) => r($t, e, t)), (t[12] = r), (t[13] = n));
    let i;
    return (
      t[14] !== e.accountId ||
      t[15] !== e.beacon ||
      t[16] !== e.eventMetadata ||
      t[17] !== e.onUnsupported ||
      t[18] !== n
        ? ((i = (0, $.jsx)(Ln, {
            accountId: e.accountId,
            beacon: e.beacon,
            eventMetadata: e.eventMetadata,
            onUnsupported: e.onUnsupported,
            children: n,
          })),
          (t[14] = e.accountId),
          (t[15] = e.beacon),
          (t[16] = e.eventMetadata),
          (t[17] = e.onUnsupported),
          (t[18] = n),
          (t[19] = i))
        : (i = t[19]),
      i
    );
  }
  let i;
  return (t[24] === r ? (i = t[25]) : ((i = r()), (t[24] = r), (t[25] = i)), i);
}
function Jn(e) {
  let n = (0, tr.c)(54),
    { contentProps: r, Modal: i, onActionSuccess: s } = e,
    c = ie(o),
    l = (0, nr.useContext)(pt),
    d = ne(),
    f = le(`/`),
    {
      accountId: p,
      actionAccountId: m,
      actionItems: h,
      actionOverrides: g,
      allowExternalActions: _,
      allowRemoteImages: v,
      analyticsContext: y,
      beacon: x,
      eventMetadata: S,
      getActionOverride: ee,
      localActionHandlers: C,
      onActionComplete: T,
      onComposerText: D,
      onDismiss: O,
      onUnsupported: j,
      onModalOpen: M,
      pcaConversationId: N,
      preserveOpenPageContextPresentation: P,
      onSendPrompt: F,
      onStartVoice: I,
      renderPresentation: L,
    } = r,
    R = h ?? x.action_items,
    B;
  n[0] === R
    ? (B = n[1])
    : ((B = $n(R, `update_user_personalization_setting`)),
      (n[0] = R),
      (n[1] = B));
  let V = B,
    U;
  n[2] === R
    ? (U = n[3])
    : ((U = $n(R, `request_workspace_credits`)), (n[2] = R), (n[3] = U));
  let W = U,
    G;
  n[4] === R
    ? (G = n[5])
    : ((G = $n(R, `connect_ledger_accounts`)), (n[4] = R), (n[5] = G));
  let K = G,
    q = er(R, dt),
    se;
  n[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = { name: `chatgpt.workspace-discovery` }), (n[6] = se))
    : (se = n[6]);
  let ce = A(er(R, lt) ? w : null, se),
    ue;
  n[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = { name: `automations.cloud` }), (n[7] = ue))
    : (ue = n[7]);
  let de = A(q ? w : null, ue),
    { accountId: fe, isLoading: he, userId: ge } = a(),
    { data: _e, isLoading: ve } = Ye(),
    J = me(te),
    xe;
  n[8] === V ? (xe = n[9]) : ((xe = { enabled: V }), (n[8] = V), (n[9] = xe));
  let { data: Ce, isError: Te, isLoading: Oe } = me(oe, xe),
    je = me(k),
    Me = me(It),
    Ne = b(),
    Fe = pe(),
    Ie;
  n[10] !== v || n[11] !== x || n[12] !== Fe
    ? ((Ie = we(x) ? ot(x.ui_info, Fe, v) : null),
      (n[10] = v),
      (n[11] = x),
      (n[12] = Fe),
      (n[13] = Ie))
    : (Ie = n[13]);
  let Le = Ie,
    [Re, ze] = (0, nr.useState)(null),
    Ve = Le != null && Re?.url === Le && Re.status === `loaded`,
    He = Le != null && Re?.url === Le && Re.status === `error`,
    We = (0, nr.useRef)(null),
    Ge = (0, nr.useRef)(!0),
    [Ke, Ze] = (0, nr.useState)(!1),
    $e = me(ye),
    tt = me(Ee),
    nt = S?.messageId ?? S?.conversationId ?? void 0,
    rt =
      P !== !0 &&
      S?.suppressLifecycle !== !0 &&
      be({
        activeClaims: $e,
        isCurrentHomeBeacon: S == null,
        isHomepageTakeoverOwner: we(x),
        isPageContextUpsellSuppressionEnabled: tt,
        responseLeafId: nt,
      }),
    [at, ct] = (0, nr.useState)(null),
    mt;
  n[14] !== _ || n[15] !== N || n[16] !== R
    ? ((mt = _ !== !1 && N != null ? Yt(R) : []),
      (n[14] = _),
      (n[15] = N),
      (n[16] = R),
      (n[17] = mt))
    : (mt = n[17]);
  let ht = mt,
    gt = ht.length > 0,
    _t;
  n[18] === gt
    ? (_t = n[19])
    : ((_t = { enabled: gt }), (n[18] = gt), (n[19] = _t));
  let { data: vt, isError: yt, isLoading: bt } = A(qt, ht, _t),
    xt = m ?? fe,
    Y = xt != null && ge != null && xt === fe && _e?.id === xt ? xt : void 0,
    wt =
      Y != null &&
      J.authMethod === `chatgpt` &&
      J.accountId === Y &&
      J.authenticatedAccountId === Y &&
      J.userId === ge
        ? J.accountStructure
        : null,
    Ot = he || (xt != null && xt === fe && ve),
    kt = A(K ? t : null, De),
    At = A(K ? ae : null, De),
    Mt = A(K ? H : null, De),
    Nt = A(K ? it : null, Y ?? null),
    Ft = A(K && kt ? Se : null, Y ?? null),
    Lt = A(K && kt ? Ue : null, Y ?? null),
    Rt =
      K &&
      Y != null &&
      (At === !0 ||
        Nt == null ||
        Nt.isLoading ||
        (kt && (Ft == null || Ft.isLoading || Ft.isFetching))),
    zt =
      K &&
      ((At !== !0 && Mt !== !0) ||
        Nt?.isError === !0 ||
        Nt?.data?.finances !== !0 ||
        (kt && (Ft?.isError === !0 || Lt === !0))),
    Bt = Y != null && _e?.structure === `workspace`,
    Vt = (V || W) && Bt,
    Wt;
  n[20] === Vt
    ? (Wt = n[21])
    : ((Wt = { enabled: Vt }), (n[20] = Vt), (n[21] = Wt));
  let { data: Gt, isError: Jt, isLoading: Xt } = A(re, Y ?? ``, Wt),
    Zt = !Bt || (!Jt && Gt?.beta_settings.sunshine === !0),
    Qt = Bt && Xt,
    $t;
  n[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($t = () => (
        (Ge.current = !0),
        () => {
          ((Ge.current = !1), We.current?.abort());
        }
      )),
      (n[22] = $t))
    : ($t = n[22]);
  let en;
  (n[23] === Y ? (en = n[24]) : ((en = [Y]), (n[23] = Y), (n[24] = en)),
    (0, nr.useEffect)($t, en));
  let nn = { open_connector_oauth_modal: _ === !1 ? void 0 : Xn, ...g },
    rn = (e) =>
      Ht({
        scope: c,
        allowExternalActions: _ !== !1,
        accountStructure: wt,
        isAccountStructurePending:
          J.accountStructure == null && J.accountLoading,
        isAccountPending: Ot,
        isUserSettingsError: Te,
        isUserSettingsLoading: Oe,
        isWorkspaceMemoryLoading: Qt,
        onMemoryUpdateError: () => {
          c.get(E).danger(
            Ne.formatMessage({
              id: `settings.chatGpt.updateError`,
              defaultMessage: `Could not update this setting`,
              description: `Error toast when a ChatGPT account setting cannot be saved`,
            }),
            { errorAnalytics: { toastId: `settings.chatGpt.updateError` } },
          );
        },
        onMemoryUpdateSuccess: (e) => c.get(E).success(e),
        trustedAccountId: Y,
        userId: ge,
        userSettings: Ce,
        userSettingsAccountId: je,
        workspaceMemoryEnabled: Zt,
        workspaceRequestPolicy: Gt?.usage_limit_increase_request,
        isCurrentPresentation: () => Ge.current,
      })(e),
    an = jt({
      scope: c,
      accountId: Y,
      beacon: x,
      eventMetadata: S,
      isAccountPending: Ot,
      userId: ge,
    }),
    sn = () => {
      if (
        (We.current?.abort(),
        y != null && Ae(c, { action: `dismiss`, beacon: x, ...y }),
        O != null)
      ) {
        O();
        return;
      }
      St(c, p, x);
    },
    cn;
  n[25] !== p || n[26] !== x || n[27] !== T || n[28] !== c
    ? ((cn = (e) => {
        if (T != null) {
          T(e);
          return;
        }
        st(c, p, x);
      }),
      (n[25] = p),
      (n[26] = x),
      (n[27] = T),
      (n[28] = c),
      (n[29] = cn))
    : (cn = n[29]);
  let X = cn,
    ln;
  n[30] === X
    ? (ln = n[31])
    : ((ln = (e) => {
        Et(e) && X(e);
      }),
      (n[30] = X),
      (n[31] = ln));
  let dn = ln,
    fn;
  n[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fn = (e, t) => {
        let n = e.action_v2;
        return (
          n.action_enum === `open_connector_oauth_modal` &&
          (ct({ action: e, connectorId: n.connector_id, resolveOnClose: t }),
          !0)
        );
      }),
      (n[32] = fn))
    : (fn = n[32]);
  let pn = fn,
    mn;
  n[33] !== dn || n[34] !== s
    ? ((mn = (e) => {
        (s?.(e), !pn(e, !1) && dn(e));
      }),
      (n[33] = dn),
      (n[34] = s),
      (n[35] = mn))
    : (mn = n[35]);
  let Z = mn,
    hn;
  n[36] === X
    ? (hn = n[37])
    : ((hn = (e) => {
        pn(e, !0) || X(e);
      }),
      (n[36] = X),
      (n[37] = hn));
  let gn = hn,
    _n = (e) => {
      if (lt(e)) {
        if (ce == null || ce.isLoading) return Pt;
        if (!ce.isCapable) return Dt;
      }
      if (dt(e)) {
        if (de == null || de.isLoading) return Pt;
        if (!de.isCapable) return Dt;
      }
      let t = C?.[ft({ actionId: e.id, beaconId: x.beacon_id })];
      if (t != null) return () => t({ action: e, beacon: x });
      let n = ee?.(e);
      if (n !== void 0) return n;
      let r = rn(e);
      if (r !== void 0) return r;
      let i = an(e);
      if (i !== void 0) return i;
      if (e.action_v2.action_enum === `connect_ledger_accounts`) {
        let t = e.action_v2.account_type;
        return Ot || Rt
          ? Pt
          : Y == null || _ === !1 || zt
            ? Dt
            : async () => {
                if (We.current != null) return !1;
                let e = new AbortController();
                return (
                  (We.current = e),
                  Ze(!0),
                  Zn()
                    .then(async (n) => {
                      let { connectPersonalFinanceFromHomeBeacon: r } = n;
                      return (await r(c, {
                        accountId: Y,
                        accountType: t,
                        beacon: x,
                        signal: e.signal,
                        suppressAnalytics:
                          y?.suppressLifecycle === !0 ||
                          S?.suppressLifecycle === !0,
                        onConversationStarted: (e) => {
                          d(z(e));
                        },
                      }))
                        ? {
                            didComplete: !0,
                            eventAccountId: Y,
                            shouldResolve: !0,
                          }
                        : !1;
                    })
                    .finally(() => {
                      ((We.current = null), Ze(!1));
                    })
                );
              };
      }
      if (e.action_v2.action_enum === `open_pca_connector_auth_modal`)
        return N == null
          ? Dt
          : bt
            ? Pt
            : yt || vt?.has(e.action_v2.connector_id) !== !0
              ? Dt
              : () => {
                  let t = e.action_v2;
                  if (t.action_enum !== `open_pca_connector_auth_modal`)
                    return !1;
                  let n = tn(c, {
                    connectorId: t.connector_id,
                    conversationId: N,
                    includeConnectorSystemHint:
                      t.include_connector_system_hint_after_link !== !1,
                    triggerTurnAfterLink: t.trigger_turn_after_link !== !1,
                  });
                  return (
                    n != null &&
                    (ct({
                      action: e,
                      connectorId: t.connector_id,
                      pcaResumeTarget: n,
                      resolveOnClose: !1,
                    }),
                    {
                      didComplete: !0,
                      eventAccountId: void 0,
                      shouldResolve: !1,
                    })
                  );
                };
    },
    vn = Xe(x) && qe(x),
    bn = `modal`;
  Xe(x)
    ? (bn = `banner`)
    : et(x)
      ? (bn = `carousel`)
      : we(x) && (bn = `takeover`);
  let xn;
  n[38] === d
    ? (xn = n[39])
    : ((xn = (e) => {
        d(e);
      }),
      (n[38] = d),
      (n[39] = xn));
  let Sn = {
      scope: c,
      beacon: x,
      appBaseUrl: new URL(f, window.location.origin),
      actionOverrides: nn,
      allowExternalActions: _ !== !1,
      analyticsContext: y,
      eventMetadata: S,
      getActionOverride: _n,
      navigate: xn,
      onComposerText: D,
      onDismiss: sn,
      onSendPrompt: F,
      onStartVoice: I,
      upsellHoldoutLayer: Me,
      useExternalBrowser: bn === `modal` || bn === `carousel`,
    },
    Cn = vn
      ? { status: `supported` }
      : Ut({
          actionItems: R,
          context: Sn,
          referencedActionIds: et(x) ? x.ui_info.pages.flatMap(Yn) : void 0,
          variant: bn,
        }),
    wn =
      we(x) && (Le == null || He)
        ? {
            status: `unsupported`,
            diagnostic: {
              actionEnum: `unknown`,
              actionId: `unknown`,
              reason: `invalid_takeover_artwork`,
            },
          }
        : Cn,
    Tn = wn.status,
    Q = wn.status === `unsupported` ? wn.diagnostic : null,
    En = Q?.actionEnum,
    Dn = Q?.actionId,
    On = Q?.actionIndex,
    kn = Q?.reason;
  (0, nr.useEffect)(() => {
    if (
      !(
        P !== !0 &&
        (rt ||
          (S?.suppressLifecycle !== !0 &&
            new ke(c).shouldSuppressBeaconUI({
              isCurrentHomeBeacon: S == null,
              isHomepageTakeoverOwner: we(x),
              responseLeafId: nt,
            })))
      )
    ) {
      if (Tn === `unsupported` && En != null && Dn != null && kn != null) {
        (We.current?.abort(),
          Be(c, {
            beacon: x,
            diagnostic: {
              actionEnum: En,
              actionId: Dn,
              ...(On == null ? {} : { actionIndex: On }),
              reason: kn,
            },
            placement: y?.placement ?? `codex_home`,
            suppressLifecycle: y?.suppressLifecycle ?? S?.suppressLifecycle,
            treatment: y?.treatment ?? Qe(x),
          }),
          j == null ? (S ?? ut(c, p, x)) : j());
        return;
      }
      Tn !== `supported` ||
        (we(x) && !Ve) ||
        !Ct(c, p, x, S) ||
        (y?.suppressLifecycle !== !0 &&
          vn &&
          Je(c, x.action_items[0].action_v2),
        y != null && Ae(c, { action: `impression`, beacon: x, ...y }));
    }
  }, [p, y, x, S, Ve, vn, j, Tn, bn, P, nt, c, rt, En, Dn, On, kn]);
  let An = null;
  if (!rt && wn.status === `supported` && Xe(x) && qe(x)) {
    let e;
    (n[40] === Ne
      ? (e = n[41])
      : ((e = Ne.formatMessage(
          {
            id: `codexAppHomeBeaconAnnouncement.dismiss`,
            defaultMessage: `Dismiss {appName} beacon banner`,
            description: `Accessible label for dismissing the backend-driven Codex app home banner`,
          },
          { appName: u },
        )),
        (n[40] = Ne),
        (n[41] = e)),
      (An = (0, $.jsx)(yn, {
        actionAccountId: Y,
        analyticsContext: y,
        beacon: x,
        dismissAriaLabel: e,
        eventMetadata: S,
        onDismiss: sn,
        onResolve: X,
      })));
  } else if (!rt && wn.status === `supported` && Xe(x))
    An = (0, $.jsx)(Qn, {
      actionItems: h,
      actionOverrides: nn,
      allowExternalActions: _,
      allowRemoteImages: v,
      analyticsContext: y,
      beacon: x,
      eventAccountId: m,
      eventMetadata: S,
      getActionOverride: _n,
      localActionHandlers: C,
      onActionComplete: Z,
      onComposerText: D,
      onDismiss: sn,
      onSendPrompt: F,
      onStartVoice: I,
    });
  else if (!rt && wn.status === `supported` && we(x)) {
    let e, t;
    (n[42] === Le
      ? ((e = n[43]), (t = n[44]))
      : ((e = () => {
          Le != null && ze({ url: Le, status: `error` });
        }),
        (t = () => {
          Le != null && ze({ url: Le, status: `loaded` });
        }),
        (n[42] = Le),
        (n[43] = e),
        (n[44] = t)),
      (An = (0, $.jsx)(on, {
        actionOverrides: nn,
        allowExternalActions: _,
        allowRemoteImages: v,
        analyticsContext: y,
        beacon: x,
        eventAccountId: m,
        eventMetadata: S,
        getActionOverride: _n,
        isDark: Fe === !0,
        isForegroundLoaded: Ve,
        onActionComplete: Z,
        onComposerText: D,
        onDismiss: sn,
        onForegroundError: e,
        onForegroundLoad: t,
        onSendPrompt: F,
        onStartVoice: I,
      })));
  } else
    !rt && wn.status === `supported` && Pe(x)
      ? (An = (0, $.jsx)(i, {
          actionOverrides: nn,
          allowExternalActions: _,
          allowRemoteImages: v,
          analyticsContext: y,
          beacon: x,
          eventAccountId: m,
          eventMetadata: S,
          getActionOverride: _n,
          onComposerText: D,
          onDismiss: sn,
          onOpen: M,
          onResolve: gn,
          onSendPrompt: F,
          onStartVoice: I,
        }))
      : !rt &&
        wn.status === `supported` &&
        et(x) &&
        (An = (0, $.jsx)(un, {
          actionOverrides: nn,
          allowExternalActions: _,
          allowRemoteImages: v,
          analyticsContext: y,
          beacon: x,
          eventAccountId: m,
          eventMetadata: S,
          getActionOverride: _n,
          onComposerText: D,
          onDismiss: sn,
          onOpen: M,
          onResolve: gn,
          onSendPrompt: F,
          onStartVoice: I,
        }));
  let jn;
  n[45] !== at || n[46] !== An || n[47] !== Ke || n[48] !== dn || n[49] !== X
    ? ((jn =
        An == null
          ? null
          : (0, $.jsxs)($.Fragment, {
              children: [
                at == null && !Ke ? An : null,
                at == null
                  ? null
                  : (0, $.jsx)(Kt, {
                      connectorId: at.connectorId,
                      pcaResumeTarget: at.pcaResumeTarget,
                      onOpenChange: (e) => {
                        if (!e) {
                          let e = at.action,
                            t = at.resolveOnClose;
                          (ct(null), t ? X(e) : dn(e));
                        }
                      },
                    }),
              ],
            })),
      (n[45] = at),
      (n[46] = An),
      (n[47] = Ke),
      (n[48] = dn),
      (n[49] = X),
      (n[50] = jn))
    : (jn = n[50]);
  let Mn = jn;
  if (L != null)
    return L({ content: Mn, supportStatus: rt ? `unavailable` : wn.status });
  if (S?.conversationId == null && we(x) && l.isAvailable && l.target != null) {
    let e;
    return (
      n[51] !== Mn || n[52] !== l.target
        ? ((e = Tt(Mn, l.target)),
          (n[51] = Mn),
          (n[52] = l.target),
          (n[53] = e))
        : (e = n[53]),
      e
    );
  }
  return Mn;
}
function Yn(e) {
  return e.cta_action_item_id == null ? [] : [e.cta_action_item_id];
}
function Xn() {
  return !0;
}
function Zn() {
  return y(
    () => import(`./home-beacon-2e583a7b4b17.js`),
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
    import.meta.url,
  );
}
function Qn(e) {
  let t = (0, tr.c)(51),
    {
      actionItems: n,
      actionOverrides: r,
      allowExternalActions: i,
      allowRemoteImages: a,
      analyticsContext: s,
      beacon: c,
      eventAccountId: l,
      eventMetadata: d,
      getActionOverride: f,
      localActionHandlers: p,
      onActionComplete: m,
      onComposerText: h,
      onDismiss: g,
      onSendPrompt: _,
      onStartVoice: v,
    } = e,
    y = i === void 0 || i,
    x = a === void 0 || a,
    S = ie(o),
    ee = b(),
    C = ne(),
    w = pe(),
    T = (0, nr.useContext)(Ne),
    E = w
      ? (c.ui_info.icon_image_url_dark ?? c.ui_info.icon_image_url)
      : c.ui_info.icon_image_url,
    D = c.ui_info.informational_link,
    O = D != null && yt(D.url) && (y || D.url.startsWith(`/`)) ? D : null,
    k = c.ui_info.banner_design,
    A = k === "default" && s?.placement !== `in_conversation`,
    M = s?.productExperience === `chat` ? void 0 : Ot;
  A && (M = Gn.banner);
  let N;
  if (x && E != null && Y(E)) {
    let e =
        k === "default" ? $e.responsiveImage : rr[c.ui_info.icon_image_size],
      n;
    (t[0] !== E || t[1] !== e
      ? ((n = (0, $.jsx)(`img`, { alt: ``, className: e, src: E })),
        (t[0] = E),
        (t[1] = e),
        (t[2] = n))
      : (n = t[2]),
      (N = n));
  }
  let P = M,
    F = A ? `` : void 0,
    I = k === `eyebrow_composer`,
    L = k === "default" ? `aside` : `bodyOnNarrow`,
    R = c.ui_info.title,
    z;
  t[3] !== s ||
  t[4] !== c ||
  t[5] !== l ||
  t[6] !== d ||
  t[7] !== C ||
  t[8] !== S ||
  t[9] !== O
    ? ((z =
        O == null
          ? c.ui_info.description
          : (0, $.jsxs)($.Fragment, {
              children: [
                c.ui_info.description,
                ` `,
                (0, $.jsx)(`a`, {
                  href: O.url,
                  onClick: (e) => {
                    if (
                      (We({
                        beacon: c,
                        eventType: `click`,
                        eventCtaId: O.id,
                        metadata: d,
                        accountId: l,
                      }),
                      s != null &&
                        Ae(S, {
                          action: `click`,
                          actionId: O.id,
                          actionType: `secondary`,
                          beacon: c,
                          destinationAction: `open_url`,
                          ...s,
                        }),
                      O.url.startsWith(`/`))
                    ) {
                      (e.preventDefault(), C(O.url));
                      return;
                    }
                    tt({
                      event: e,
                      href: O.url,
                      initiator: `open_in_browser_bridge`,
                    });
                  },
                  children: O.text,
                }),
              ],
            })),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l),
      (t[6] = d),
      (t[7] = C),
      (t[8] = S),
      (t[9] = O),
      (t[10] = z))
    : (z = t[10]);
  let te = N,
    B = n ?? c.action_items,
    V;
  t[11] !== c || t[12] !== f || t[13] !== p
    ? ((V = (e) => {
        let t = p?.[ft({ actionId: e.id, beaconId: c.beacon_id })];
        return t == null ? f?.(e) : () => t({ action: e, beacon: c });
      }),
      (t[11] = c),
      (t[12] = f),
      (t[13] = p),
      (t[14] = V))
    : (V = t[14]);
  let H;
  t[15] !== r ||
  t[16] !== y ||
  t[17] !== x ||
  t[18] !== s ||
  t[19] !== c ||
  t[20] !== l ||
  t[21] !== d ||
  t[22] !== m ||
  t[23] !== h ||
  t[24] !== g ||
  t[25] !== _ ||
  t[26] !== v ||
  t[27] !== B ||
  t[28] !== V
    ? ((H = (0, $.jsx)(Zt, {
        actionItems: B,
        actionOverrides: r,
        allowExternalActions: y,
        allowRemoteImages: x,
        analyticsContext: s,
        beacon: c,
        eventAccountId: l,
        eventMetadata: d,
        getActionOverride: V,
        onActionComplete: m,
        onComposerText: h,
        onDismiss: g,
        onSendPrompt: _,
        onStartVoice: v,
        variant: `banner`,
      })),
      (t[15] = r),
      (t[16] = y),
      (t[17] = x),
      (t[18] = s),
      (t[19] = c),
      (t[20] = l),
      (t[21] = d),
      (t[22] = m),
      (t[23] = h),
      (t[24] = g),
      (t[25] = _),
      (t[26] = v),
      (t[27] = B),
      (t[28] = V),
      (t[29] = H))
    : (H = t[29]);
  let U;
  t[30] === ee
    ? (U = t[31])
    : ((U = ee.formatMessage(
        {
          id: `codexAppHomeBeaconAnnouncement.dismiss`,
          defaultMessage: `Dismiss {appName} beacon banner`,
          description: `Accessible label for dismissing the backend-driven Codex app home banner`,
        },
        { appName: u },
      )),
      (t[30] = ee),
      (t[31] = U));
  let W;
  t[32] !== g || t[33] !== U
    ? ((W = { ariaLabel: U, icon: j, onClick: g }),
      (t[32] = g),
      (t[33] = U),
      (t[34] = W))
    : (W = t[34]);
  let G;
  t[35] !== c.ui_info.title ||
  t[36] !== N ||
  t[37] !== H ||
  t[38] !== W ||
  t[39] !== I ||
  t[40] !== L ||
  t[41] !== z
    ? ((G = (0, $.jsx)(mt, {
        variant: `beacon`,
        attachedToComposer: I,
        actionsPlacement: L,
        title: R,
        description: z,
        leadingVisual: te,
        additionalActions: H,
        dismissAction: W,
      })),
      (t[35] = c.ui_info.title),
      (t[36] = N),
      (t[37] = H),
      (t[38] = W),
      (t[39] = I),
      (t[40] = L),
      (t[41] = z),
      (t[42] = G))
    : (G = t[42]);
  let K;
  t[43] !== M || t[44] !== G || t[45] !== F
    ? ((K = (0, $.jsx)(`div`, {
        className: P,
        "data-home-beacon-banner": F,
        children: G,
      })),
      (t[43] = M),
      (t[44] = G),
      (t[45] = F),
      (t[46] = K))
    : (K = t[46]);
  let re = K,
    q;
  return (
    t[47] !== re || t[48] !== A || t[49] !== T
      ? ((q = A
          ? (0, $.jsx)(Ke, {
              children: (0, $.jsx)(gt, {
                active: T?.homeBannerPlacement === `footer` && T.target != null,
                claim: ze.HomeFooterBeacon,
                children: re,
              }),
            })
          : re),
        (t[47] = re),
        (t[48] = A),
        (t[49] = T),
        (t[50] = q))
      : (q = t[50]),
    q
  );
}
function $n(e, t) {
  return er(e, (e) => e.action_v2.action_enum === t);
}
function er(e, t) {
  return e.some((e) =>
    t(e)
      ? !0
      : e.action_v2.action_enum === `dropdown` && er(e.action_v2.items, t),
  );
}
var tr, nr, $, rr, ir;
function ar() {
  return (ar = e(() => {
    ((tr = ce()),
      kt(),
      W(),
      (nr = F()),
      h(),
      T(),
      s(),
      p(),
      q(),
      i(),
      _(),
      Ce(),
      Wt(),
      At(),
      Xt(),
      Ve(),
      Jt(),
      ln(),
      Qt(),
      vn(),
      En(),
      Vt(),
      zt(),
      xt(),
      Un(),
      en(),
      Gt(),
      I(),
      Nt(),
      se(),
      ve(),
      bt(),
      Re(),
      Ie(),
      de(),
      fe(),
      ht(),
      S(),
      J(),
      Mt(),
      rt(),
      wt(),
      at(),
      Te(),
      d(),
      v(),
      N(),
      He(),
      Kn(),
      ($ = U()),
      r(),
      (rr = { large: `size-12`, medium: `size-9`, small: `size-6` }),
      (ir = x(
        async () =>
          (
            await y(
              async () => {
                let { LibraryOnboardingBeacon: e } = await import(
                  `./beacon-b946c3ac6b32.js`
                );
                return { LibraryOnboardingBeacon: e };
              },
              __vite__mapDeps([9, 1, 2, 3, 4, 5, 10, 11]),
              import.meta.url,
            )
          ).LibraryOnboardingBeacon,
      )),
      x(Rt),
      x(Ft));
  }))();
}
export { Qn as n, ar as r, qn as t };
//# sourceMappingURL=codex-app-home-beacon-announcement-8828de76f128.js.map
