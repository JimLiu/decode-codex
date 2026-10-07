import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $5 as n,
  $ct as r,
  A7 as i,
  Ab as a,
  Am as o,
  C2t as s,
  CT as c,
  Cb as l,
  DT as u,
  Db as d,
  Dtn as f,
  Ev as p,
  FE as m,
  FRt as h,
  Fct as g,
  Fg as _,
  Fh as v,
  Gl as y,
  Hcn as b,
  IE as x,
  IRt as S,
  IT as C,
  Ig as w,
  Jl as T,
  Kl as E,
  LE as ee,
  LRt as D,
  ME as te,
  MKt as O,
  Mg as k,
  Nin as A,
  OC as j,
  OS as M,
  Oin as N,
  Otn as P,
  Ott as ne,
  P7 as re,
  PE as F,
  PRt as I,
  Pct as ie,
  Pg as L,
  Ph as ae,
  QT as R,
  Qcn as z,
  Qct as B,
  Ql as oe,
  RC as V,
  RE as H,
  RRt as U,
  Rh as W,
  Rin as se,
  Rit as ce,
  Rrt as le,
  S2t as ue,
  Sb as de,
  Stn as fe,
  Tb as pe,
  Ub as G,
  Ucn as K,
  Ul as me,
  Wb as he,
  Wl as ge,
  XT as _e,
  Xl as ve,
  Yb as ye,
  Yl as be,
  Zl as xe,
  _u as Se,
  aS as Ce,
  art as we,
  bb as Te,
  cC as q,
  cE as Ee,
  cfn as De,
  d6 as Oe,
  dE as ke,
  dYt as Ae,
  dat as je,
  dtn as Me,
  e8 as Ne,
  eln as J,
  ex as Pe,
  ftn as Fe,
  gC as Ie,
  gb as Le,
  hot as Re,
  irt as ze,
  jm as Be,
  kC as Ve,
  kS as He,
  ktt as Ue,
  lE as We,
  lS as Ge,
  lW as Ke,
  l_ as qe,
  lv as Je,
  mC as Ye,
  mot as Xe,
  nS as Ze,
  oC as Qe,
  oS as $e,
  ox as et,
  pC as tt,
  pE as nt,
  qKt as rt,
  qb as it,
  ql as at,
  rS as ot,
  sfn as st,
  tHt as ct,
  tS as lt,
  uS as ut,
  uYt as dt,
  u_ as ft,
  uat as pt,
  uv as mt,
  vYt as ht,
  vlt as gt,
  vtt as _t,
  vu as vt,
  w2t as yt,
  wT as bt,
  xb as xt,
  xtn as St,
  yb as Ct,
  ylt as wt,
  zC as Tt,
  zRt as Et,
  zh as Dt,
  zit as Ot,
  zrt as kt,
} from "./app-shared-122c56612a72.js";
import { n as At, t as jt } from "./toolbar-row-3ff377c7256f.js";
import {
  l as Mt,
  u as Nt,
} from "./browser-clear-browsing-data-dialog-view-68a74574ab05.js";
import { n as Pt, t as Ft } from "./profile-94a95f6ab525.js";
function It(e, t) {
  return Math.round(e * t);
}
function Lt({ renderedZoomPercent: e, viewportScale: t }) {
  return yt(t <= 0 ? e : Math.round(e / t));
}
function Rt({ command: e, currentRenderedZoomPercent: t, viewportScale: n }) {
  let r = zt(t, e);
  if (n === 1) return { command: e, renderedZoomPercent: r };
  let i = Lt({ renderedZoomPercent: r, viewportScale: n });
  return {
    command: { type: `set-zoom-percent`, zoomPercent: i },
    renderedZoomPercent: It(i, n),
  };
}
function zt(e, t) {
  switch (t.type) {
    case `set-zoom-percent`:
      return yt(t.zoomPercent);
    case `reset-zoom`:
      return 100;
    case `step-zoom`:
      return Bt(e, t.delta);
  }
}
function Bt(e, t) {
  if (t > 0) {
    for (let t of ue) if (t > e) return t;
    return s;
  }
  for (let t = ue.length - 1; t >= 0; --t) {
    let n = ue[t];
    if (n < e) return n;
  }
  return e;
}
function Vt() {
  return (Vt = e(() => {
    ht();
  }))();
}
function Ht(e) {
  let t = (0, Wt.c)(22),
    {
      bounds: n,
      bottomInset: r,
      children: i,
      clipBounds: a,
      inert: o,
      opacity: s,
      windowZoom: c,
    } = e,
    l = r === void 0 ? 0 : r,
    u = o !== void 0 && o,
    [d] = (0, Gt.useState)(Ut),
    f,
    p;
  (t[0] === d
    ? ((f = t[1]), (p = t[2]))
    : ((f = () => (G().append(d), () => d.remove())),
      (p = [d]),
      (t[0] = d),
      (t[1] = f),
      (t[2] = p)),
    (0, Gt.useLayoutEffect)(f, p));
  let m, h, g, _;
  if (
    t[3] !== l ||
    t[4] !== n ||
    t[5] !== a ||
    t[6] !== u ||
    t[7] !== s ||
    t[8] !== c
  ) {
    let e = n == null ? null : { ...n, height: Math.max(0, n.height - l) };
    ((_ = Kt.createPortal),
      (m = `pointer-events-none fixed overflow-hidden`),
      (h = u || e == null),
      (g =
        e == null
          ? { display: `none` }
          : {
              ...ye(e, c),
              clipPath: a == null ? void 0 : it(e, a),
              opacity: s,
            }),
      (t[3] = l),
      (t[4] = n),
      (t[5] = a),
      (t[6] = u),
      (t[7] = s),
      (t[8] = c),
      (t[9] = m),
      (t[10] = h),
      (t[11] = g),
      (t[12] = _));
  } else ((m = t[9]), (h = t[10]), (g = t[11]), (_ = t[12]));
  let v;
  t[13] !== i || t[14] !== m || t[15] !== h || t[16] !== g
    ? ((v = (0, qt.jsx)(`div`, {
        className: m,
        inert: h,
        style: g,
        children: i,
      })),
      (t[13] = i),
      (t[14] = m),
      (t[15] = h),
      (t[16] = g),
      (t[17] = v))
    : (v = t[17]);
  let y;
  return (
    t[18] !== d || t[19] !== _ || t[20] !== v
      ? ((y = _(v, d)), (t[18] = d), (t[19] = _), (t[20] = v), (t[21] = y))
      : (y = t[21]),
    y
  );
}
function Ut() {
  return document.createElement(`div`);
}
var Wt, Gt, Kt, qt;
function Jt() {
  return (Jt = e(() => {
    ((Wt = st()), (Gt = De()), (Kt = z()), he(), (qt = J()));
  }))();
}
function Yt(e) {
  let t = (0, Xt.c)(3),
    { children: n, inert: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, Zt.jsx)(`div`, {
          className: `relative h-12 w-full border-b border-default bg-surface`,
          inert: r,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var Xt, Zt;
function Qt() {
  return (Qt = e(() => {
    ((Xt = st()), (Zt = J()));
  }))();
}
var $t;
function en() {
  return (en = e(() => {
    $t = [50, 75, 100, 125, 150, 200];
  }))();
}
var tn, nn, rn;
function an() {
  return (an = e(() => {
    ((tn = `_Rotate_rw7ci_1`),
      (nn = `_rotateDevice_rw7ci_41`),
      (rn = { Rotate: tn, rotateDevice: nn }));
  }))();
}
function on(e) {
  let t = (0, gn.c)(189),
    {
      currentZoomPercent: n,
      layout: r,
      onClose: i,
      onRotate: a,
      onStateChange: o,
      onToolbarAction: s,
      onViewportResizeActiveChange: c,
      onZoomPercentChange: u,
      panelBounds: f,
      reducedMotion: p,
      render: m,
      state: h,
      toolbarWidth: g,
    } = e,
    _ = se(),
    v = (0, _n.useRef)(null),
    y = (0, _n.useRef)(null),
    x = (0, _n.useRef)(null),
    S = (0, _n.useRef)(null),
    C = (0, _n.useRef)(null),
    [w, T] = (0, _n.useState)(null),
    [E, D] = (0, _n.useState)(null),
    [te, O] = (0, _n.useState)(null),
    k;
  t[0] !== r?.fitHeight ||
  t[1] !== r?.fitWidth ||
  t[2] !== r?.scale ||
  t[3] !== o ||
  t[4] !== h
    ? ((k = () => {
        y.current = null;
        let e = v.current,
          t = x.current;
        if (e == null || t == null) return;
        x.current = null;
        let n = d({
          drag: e,
          fitHeight: r?.fitHeight ?? h.height,
          fitWidth: r?.fitWidth ?? h.width,
          pointerX: t.pointerX,
          pointerY: t.pointerY,
          scale: r?.scale ?? 1,
        });
        ((S.current = n), o({ ...h, presetId: xt, ...n }));
      }),
      (t[0] = r?.fitHeight),
      (t[1] = r?.fitWidth),
      (t[2] = r?.scale),
      (t[3] = o),
      (t[4] = h),
      (t[5] = k))
    : (k = t[5]);
  let j = We(k),
    M;
  t[6] === c
    ? (M = t[7])
    : ((M = () => {
        c(!1);
      }),
      (t[6] = c),
      (t[7] = M));
  let N = (0, _n.useEffectEvent)(M),
    P;
  t[8] !== r || t[9] !== f
    ? ((P =
        r != null && f != null
          ? {
              height: r.visualBounds.height,
              left: r.visualBounds.x - f.x,
              top: r.visualBounds.y - f.y,
              width: r.visualBounds.width,
            }
          : void 0),
      (t[8] = r),
      (t[9] = f),
      (t[10] = P))
    : (P = t[10]);
  let ne = P,
    re;
  t[11] === r
    ? (re = t[12])
    : ((re = r == null ? void 0 : { height: r.visualBounds.height, top: 0 }),
      (t[11] = r),
      (t[12] = re));
  let F = re,
    I = ne != null && h.presetId === `responsive`,
    ie;
  t[13] === s
    ? (ie = t[14])
    : ((ie = (e) => {
        (C.current != null && window.clearTimeout(C.current),
          (C.current = window.setTimeout(() => {
            ((C.current = null), s(e));
          }, bn)));
      }),
      (t[13] = s),
      (t[14] = ie));
  let L = ie,
    ae;
  t[15] !== N || t[16] !== I
    ? ((ae = () => {
        let e = () => {
          let e = y.current != null || v.current != null || x.current != null;
          (y.current != null &&
            (window.cancelAnimationFrame(y.current), (y.current = null)),
            (v.current = null),
            (x.current = null),
            (S.current = null),
            e && N());
        };
        if (!I) {
          e();
          return;
        }
        return e;
      }),
      (t[15] = N),
      (t[16] = I),
      (t[17] = ae))
    : (ae = t[17]);
  let R;
  if (
    (t[18] === I ? (R = t[19]) : ((R = [I]), (t[18] = I), (t[19] = R)),
    (0, _n.useLayoutEffect)(ae, R),
    !h.isEnabled)
  ) {
    let e;
    return (
      t[20] === m
        ? (e = t[21])
        : ((e = m({ toolbar: null, resizeHandles: null })),
          (t[20] = m),
          (t[21] = e)),
      e
    );
  }
  let z;
  t[22] === _
    ? (z = t[23])
    : ((z = _.formatMessage({
        id: `thread.browser.deviceToolbar.width`,
        defaultMessage: `Viewport width`,
        description: `Accessible label for browser device toolbar width input`,
      })),
      (t[22] = _),
      (t[23] = z));
  let B = z,
    V;
  t[24] === _
    ? (V = t[25])
    : ((V = _.formatMessage({
        id: `thread.browser.deviceToolbar.height`,
        defaultMessage: `Viewport height`,
        description: `Accessible label for browser device toolbar height input`,
      })),
      (t[24] = _),
      (t[25] = V));
  let H = V,
    U;
  t[26] === _
    ? (U = t[27])
    : ((U = _.formatMessage({
        id: `thread.browser.deviceToolbar.zoom`,
        defaultMessage: `Browser zoom`,
        description: `Accessible label for browser device toolbar zoom select`,
      })),
      (t[26] = _),
      (t[27] = U));
  let W = U,
    ce;
  t[28] === _
    ? (ce = t[29])
    : ((ce = _.formatMessage({
        id: `thread.browser.deviceToolbar.resizeLeft`,
        defaultMessage: `Resize device viewport from the left edge`,
        description: `Accessible label for the browser device toolbar left resize handle`,
      })),
      (t[28] = _),
      (t[29] = ce));
  let le = ce,
    ue;
  t[30] === _
    ? (ue = t[31])
    : ((ue = _.formatMessage({
        id: `thread.browser.deviceToolbar.resizeRight`,
        defaultMessage: `Resize device viewport from the right edge`,
        description: `Accessible label for the browser device toolbar right resize handle`,
      })),
      (t[30] = _),
      (t[31] = ue));
  let fe = ue,
    G;
  t[32] === _
    ? (G = t[33])
    : ((G = _.formatMessage({
        id: `thread.browser.deviceToolbar.resizeBottom`,
        defaultMessage: `Resize device viewport from the bottom edge`,
        description: `Accessible label for the browser device toolbar bottom resize handle`,
      })),
      (t[32] = _),
      (t[33] = G));
  let K = G,
    me;
  t[34] === _
    ? (me = t[35])
    : ((me = _.formatMessage({
        id: `thread.browser.deviceToolbar.resizeBottomLeft`,
        defaultMessage: `Resize device viewport from the bottom-left corner`,
        description: `Accessible label for the browser device toolbar bottom-left resize handle`,
      })),
      (t[34] = _),
      (t[35] = me));
  let he = me,
    ge;
  t[36] === _
    ? (ge = t[37])
    : ((ge = _.formatMessage({
        id: `thread.browser.deviceToolbar.resizeBottomRight`,
        defaultMessage: `Resize device viewport from the bottom-right corner`,
        description: `Accessible label for the browser device toolbar bottom-right resize handle`,
      })),
      (t[36] = _),
      (t[37] = ge));
  let ve = ge,
    ye;
  t[38] === _
    ? (ye = t[39])
    : ((ye = _.formatMessage({
        id: `thread.browser.deviceToolbar.close`,
        defaultMessage: `Exit device toolbar mode`,
        description: `Accessible label for closing the browser device toolbar mode`,
      })),
      (t[38] = _),
      (t[39] = ye));
  let be = ye,
    xe;
  t[40] === _
    ? (xe = t[41])
    : ((xe = _.formatMessage({
        id: `thread.browser.deviceToolbar.rotate`,
        defaultMessage: `Rotate viewport`,
        description: `Accessible label for rotating the browser device viewport`,
      })),
      (t[40] = _),
      (t[41] = xe));
  let Se = xe,
    Ce,
    we,
    q,
    Ee,
    De,
    Oe,
    ke,
    Ae,
    je,
    Me,
    Ne,
    J,
    Pe,
    Fe;
  if (
    t[42] !== j ||
    t[43] !== n ||
    t[44] !== E ||
    t[45] !== H ||
    t[46] !== i ||
    t[47] !== a ||
    t[48] !== o ||
    t[49] !== s ||
    t[50] !== c ||
    t[51] !== u ||
    t[52] !== p ||
    t[53] !== te ||
    t[54] !== Se ||
    t[55] !== L ||
    t[56] !== h ||
    t[57] !== g ||
    t[58] !== w ||
    t[59] !== B ||
    t[60] !== W
  ) {
    let e = $t.includes(n) ? $t : [...$t, n].sort(dn),
      r = (g ?? 1 / 0) < vn,
      d = (g ?? 1 / 0) < yn;
    je = !r;
    let f = w ?? String(h.width),
      m = E ?? String(h.height),
      _;
    t[75] !== o || t[76] !== L || t[77] !== h
      ? ((_ = (e) => {
          let t = pe(e.currentTarget.value);
          t != null &&
            ((t.id !== h.presetId ||
              (t.id !== `responsive` &&
                (t.width !== h.width || t.height !== h.height))) &&
              L(xn),
            T(null),
            D(null),
            o(
              t.id === `responsive`
                ? { ...h, presetId: t.id }
                : { ...h, presetId: t.id, width: t.width, height: t.height },
              { shouldResetPageZoom: !0 },
            ),
            e.currentTarget.blur());
        }),
        (t[75] = o),
        (t[76] = L),
        (t[77] = h),
        (t[78] = _))
      : (_ = t[78]);
    let C = _,
      k;
    t[79] !== o || t[80] !== L || t[81] !== h
      ? ((k = (e) => {
          let t = l(e);
          ((h.presetId !== `responsive` || h.width !== t) && L(xn),
            o({ ...h, presetId: xt, width: t }));
        }),
        (t[79] = o),
        (t[80] = L),
        (t[81] = h),
        (t[82] = k))
      : (k = t[82]);
    let M = k,
      N;
    t[83] === M
      ? (N = t[84])
      : ((N = (e) => {
          T(e.currentTarget.value);
          let t = e.currentTarget.valueAsNumber;
          Number.isNaN(t) || t < 240 || t > 4096 || M(t);
        }),
        (t[83] = M),
        (t[84] = N));
    let P = N,
      ne;
    t[85] === M
      ? (ne = t[86])
      : ((ne = (e) => {
          T(null);
          let t = e.currentTarget.valueAsNumber;
          Number.isNaN(t) || M(t);
        }),
        (t[85] = M),
        (t[86] = ne));
    let re = ne,
      F;
    t[87] !== o || t[88] !== L || t[89] !== h
      ? ((F = (e) => {
          let t = de(e);
          ((h.presetId !== `responsive` || h.height !== t) && L(xn),
            o({ ...h, presetId: xt, height: t }));
        }),
        (t[87] = o),
        (t[88] = L),
        (t[89] = h),
        (t[90] = F))
      : (F = t[90]);
    let I = F,
      ie;
    t[91] === I
      ? (ie = t[92])
      : ((ie = (e) => {
          D(e.currentTarget.value);
          let t = e.currentTarget.valueAsNumber;
          Number.isNaN(t) || t < 160 || t > 4096 || I(t);
        }),
        (t[91] = I),
        (t[92] = ie));
    let ae = ie,
      R;
    t[93] === I
      ? (R = t[94])
      : ((R = (e) => {
          D(null);
          let t = e.currentTarget.valueAsNumber;
          Number.isNaN(t) || I(t);
        }),
        (t[93] = I),
        (t[94] = R));
    let z = R,
      V;
    t[95] === u
      ? (V = t[96])
      : ((V = (e) => {
          (u(Number(e.currentTarget.value)), e.currentTarget.blur());
        }),
        (t[95] = u),
        (t[96] = V));
    let U = V,
      se = un,
      ce;
    t[97] !== a || t[98] !== s || t[99] !== p
      ? ((ce = (e) => {
          (s(
            ct.CODEX_IN_APP_BROWSER_TOOLBAR_ACTION_TYPE_DEVICE_TOOLBAR_ROTATED,
          ),
            T(null),
            D(null),
            p || O(ln),
            a(),
            e.currentTarget.blur());
        }),
        (t[97] = a),
        (t[98] = s),
        (t[99] = p),
        (t[100] = ce))
      : (ce = t[100]);
    let le = ce,
      ue;
    (t[101] === i
      ? (ue = t[102])
      : ((ue = (e) => {
          (i(), e.currentTarget.blur());
        }),
        (t[101] = i),
        (t[102] = ue)),
      (q = ue));
    let fe;
    (t[103] !== c || t[104] !== h.height || t[105] !== h.width
      ? ((fe = (e, t) => {
          (e.preventDefault(),
            T(null),
            D(null),
            e.currentTarget.setPointerCapture(e.pointerId),
            (v.current = {
              edge: t,
              startHeight: h.height,
              startPointerX: e.clientX,
              startPointerY: e.clientY,
              startWidth: h.width,
            }),
            (S.current = null),
            c(!0));
        }),
        (t[103] = c),
        (t[104] = h.height),
        (t[105] = h.width),
        (t[106] = fe))
      : (fe = t[106]),
      (Ee = fe));
    let G;
    (t[107] === j
      ? (G = t[108])
      : ((G = (e) => {
          v.current != null &&
            ((x.current = { pointerX: e.clientX, pointerY: e.clientY }),
            (y.current ??= window.requestAnimationFrame(j)));
        }),
        (t[107] = j),
        (t[108] = G)),
      (Oe = G));
    let K;
    (t[109] !== j || t[110] !== c || t[111] !== L
      ? ((K = () => {
          let e = v.current,
            t = e != null;
          y.current != null && (window.cancelAnimationFrame(y.current), j());
          let n = S.current;
          ((v.current = null),
            (x.current = null),
            (S.current = null),
            t &&
              (n != null &&
                (n.width !== e.startWidth || n.height !== e.startHeight) &&
                L(Sn),
              c(!1)));
        }),
        (t[109] = j),
        (t[110] = c),
        (t[111] = L),
        (t[112] = K))
      : (K = t[112]),
      (De = K));
    let me = d && `sr-only`,
      he;
    t[113] === me
      ? (he = t[114])
      : ((he = b(`max-w-28 shrink min-w-0 truncate text-sm font-medium`, me)),
        (t[113] = me),
        (t[114] = he));
    let ge;
    t[115] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ge = (0, Y.jsx)(A, {
          id: `thread.browser.deviceToolbar.dimensions`,
          defaultMessage: `Dimensions:`,
          description: `Label for browser device toolbar viewport dimensions`,
        })),
        (t[115] = ge))
      : (ge = t[115]);
    let ve;
    (t[116] === he
      ? (ve = t[117])
      : ((ve = (0, Y.jsx)(`label`, {
          className: he,
          htmlFor: `browser-device-preset`,
          children: ge,
        })),
        (t[116] = he),
        (t[117] = ve)),
      (we = ve));
    let ye = h.presetId,
      be = r ? `w-[100px] max-w-[100px]` : `max-w-44`,
      xe;
    t[118] === be
      ? (xe = t[119])
      : ((xe = b(
          `h-7 min-w-[100px] cursor-interaction truncate rounded-md border border-transparent bg-transparent px-1 text-sm font-medium text-codex-description outline-none [color-scheme:light] hover:bg-primary-ghost-hover focus:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
          be,
        )),
        (t[118] = be),
        (t[119] = xe));
    let Ie;
    t[120] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Ie = Le.map(cn)), (t[120] = Ie))
      : (Ie = t[120]);
    let Re;
    (t[121] !== C || t[122] !== h.presetId || t[123] !== xe
      ? ((Re = (0, Y.jsx)(`select`, {
          id: `browser-device-preset`,
          value: ye,
          onChange: C,
          className: xe,
          children: Ie,
        })),
        (t[121] = C),
        (t[122] = h.presetId),
        (t[123] = xe),
        (t[124] = Re))
      : (Re = t[124]),
      (ke = Re));
    let ze;
    t[125] === h.width
      ? (ze = t[126])
      : ((ze = () => T(String(h.width))), (t[125] = h.width), (t[126] = ze));
    let Be;
    t[127] !== re ||
    t[128] !== P ||
    t[129] !== ze ||
    t[130] !== f ||
    t[131] !== B
      ? ((Be = (0, Y.jsx)(fn, {
          "aria-label": B,
          min: 240,
          max: Te,
          onBlur: re,
          onChange: P,
          onFocus: ze,
          onKeyDown: se,
          value: f,
        })),
        (t[127] = re),
        (t[128] = P),
        (t[129] = ze),
        (t[130] = f),
        (t[131] = B),
        (t[132] = Be))
      : (Be = t[132]);
    let Ve;
    t[133] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Ve = (0, Y.jsx)(`span`, {
          className: `text-sm text-codex-description`,
          children: (0, Y.jsx)(A, {
            id: `thread.browser.deviceToolbar.dimensionSeparator`,
            defaultMessage: `×`,
            description: `Separator between browser device toolbar viewport width and height`,
          }),
        })),
        (t[133] = Ve))
      : (Ve = t[133]);
    let He;
    t[134] === h.height
      ? (He = t[135])
      : ((He = () => D(String(h.height))), (t[134] = h.height), (t[135] = He));
    let Ue;
    t[136] !== z ||
    t[137] !== ae ||
    t[138] !== m ||
    t[139] !== H ||
    t[140] !== He
      ? ((Ue = (0, Y.jsx)(fn, {
          "aria-label": H,
          min: 160,
          max: Ct,
          onBlur: z,
          onChange: ae,
          onFocus: He,
          onKeyDown: se,
          value: m,
        })),
        (t[136] = z),
        (t[137] = ae),
        (t[138] = m),
        (t[139] = H),
        (t[140] = He),
        (t[141] = Ue))
      : (Ue = t[141]);
    let We;
    (t[142] !== Be || t[143] !== Ue
      ? ((We = (0, Y.jsxs)(`div`, {
          className: `flex shrink-0 items-center gap-1`,
          children: [Be, Ve, Ue],
        })),
        (t[142] = Be),
        (t[143] = Ue),
        (t[144] = We))
      : (We = t[144]),
      (Ce = We));
    let Ge;
    t[145] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Ge = (0, Y.jsx)(A, {
          id: `thread.browser.deviceToolbar.rotate`,
          defaultMessage: `Rotate viewport`,
          description: `Accessible label for rotating the browser device viewport`,
        })),
        (t[145] = Ge))
      : (Ge = t[145]);
    let Ke = `rotate-device-icon-${te ?? 0}`,
      qe = te != null,
      Je,
      Ye;
    t[146] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Je = () => {
          O(null);
        }),
        (Ye = (0, Y.jsx)(ee, { "aria-hidden": !1, asset: oe })),
        (t[146] = Je),
        (t[147] = Ye))
      : ((Je = t[146]), (Ye = t[147]));
    let Xe;
    t[148] !== Ke || t[149] !== qe
      ? ((Xe = (0, Y.jsx)(
          `span`,
          {
            className: rn.Rotate,
            "data-animating": qe,
            onAnimationEnd: Je,
            children: Ye,
          },
          Ke,
        )),
        (t[148] = Ke),
        (t[149] = qe),
        (t[150] = Xe))
      : (Xe = t[150]);
    let Ze;
    (t[151] !== le || t[152] !== Se || t[153] !== Xe
      ? ((Ze = (0, Y.jsx)(_e, {
          tooltipContent: Ge,
          children: (0, Y.jsx)(`button`, {
            type: `button`,
            "aria-label": Se,
            className: `flex size-7 shrink-0 cursor-interaction items-center justify-center rounded-md text-codex-description outline-none hover:bg-primary-ghost-hover hover:text-default focus:bg-primary-ghost-hover focus:text-default focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
            onClick: le,
            children: Xe,
          }),
        })),
        (t[151] = le),
        (t[152] = Se),
        (t[153] = Xe),
        (t[154] = Ze))
      : (Ze = t[154]),
      (Ae = Ze),
      (Me = W),
      (Ne = `h-7 shrink-0 cursor-interaction rounded-md border border-transparent bg-transparent px-1 text-sm font-medium text-codex-description [color-scheme:light] outline-none hover:bg-primary-ghost-hover focus:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`),
      (J = U),
      (Pe = n),
      (Fe = e.map(sn)),
      (t[42] = j),
      (t[43] = n),
      (t[44] = E),
      (t[45] = H),
      (t[46] = i),
      (t[47] = a),
      (t[48] = o),
      (t[49] = s),
      (t[50] = c),
      (t[51] = u),
      (t[52] = p),
      (t[53] = te),
      (t[54] = Se),
      (t[55] = L),
      (t[56] = h),
      (t[57] = g),
      (t[58] = w),
      (t[59] = B),
      (t[60] = W),
      (t[61] = Ce),
      (t[62] = we),
      (t[63] = q),
      (t[64] = Ee),
      (t[65] = De),
      (t[66] = Oe),
      (t[67] = ke),
      (t[68] = Ae),
      (t[69] = je),
      (t[70] = Me),
      (t[71] = Ne),
      (t[72] = J),
      (t[73] = Pe),
      (t[74] = Fe));
  } else
    ((Ce = t[61]),
      (we = t[62]),
      (q = t[63]),
      (Ee = t[64]),
      (De = t[65]),
      (Oe = t[66]),
      (ke = t[67]),
      (Ae = t[68]),
      (je = t[69]),
      (Me = t[70]),
      (Ne = t[71]),
      (J = t[72]),
      (Pe = t[73]),
      (Fe = t[74]));
  let Ie;
  t[155] !== Me ||
  t[156] !== Ne ||
  t[157] !== J ||
  t[158] !== Pe ||
  t[159] !== Fe
    ? ((Ie = (0, Y.jsx)(`select`, {
        "aria-label": Me,
        className: Ne,
        onChange: J,
        value: Pe,
        children: Fe,
      })),
      (t[155] = Me),
      (t[156] = Ne),
      (t[157] = J),
      (t[158] = Pe),
      (t[159] = Fe),
      (t[160] = Ie))
    : (Ie = t[160]);
  let Re = Ie,
    ze;
  t[161] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = (0, Y.jsx)(A, {
        id: `thread.browser.deviceToolbar.close`,
        defaultMessage: `Exit device toolbar mode`,
        description: `Accessible label for closing the browser device toolbar mode`,
      })),
      (t[161] = ze))
    : (ze = t[161]);
  let Be;
  t[162] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = (0, Y.jsx)(ee, { "aria-hidden": !1, asset: Ue })), (t[162] = Be))
    : (Be = t[162]);
  let Ve;
  t[163] !== be || t[164] !== q
    ? ((Ve = (0, Y.jsx)(_e, {
        tooltipContent: ze,
        children: (0, Y.jsx)(`button`, {
          type: `button`,
          "aria-label": be,
          className: `ms-auto flex size-7 shrink-0 cursor-interaction items-center justify-center rounded-md text-codex-description outline-none hover:bg-primary-ghost-hover hover:text-default focus:bg-primary-ghost-hover focus:text-default focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
          onClick: q,
          children: Be,
        }),
      })),
      (t[163] = be),
      (t[164] = q),
      (t[165] = Ve))
    : (Ve = t[165]);
  let He = Ve,
    Ge = je ? Re : null,
    Ke;
  t[166] !== He ||
  t[167] !== Ce ||
  t[168] !== we ||
  t[169] !== ke ||
  t[170] !== Ae ||
  t[171] !== Ge
    ? ((Ke = (0, Y.jsxs)(jt, { children: [we, ke, Ce, Ae, Ge, He] })),
      (t[166] = He),
      (t[167] = Ce),
      (t[168] = we),
      (t[169] = ke),
      (t[170] = Ae),
      (t[171] = Ge),
      (t[172] = Ke))
    : (Ke = t[172]);
  let qe;
  t[173] !== he ||
  t[174] !== K ||
  t[175] !== ve ||
  t[176] !== ne ||
  t[177] !== Ee ||
  t[178] !== De ||
  t[179] !== Oe ||
  t[180] !== le ||
  t[181] !== fe ||
  t[182] !== I ||
  t[183] !== F
    ? ((qe = I
        ? (0, Y.jsxs)(`div`, {
            className: `pointer-events-none absolute z-40`,
            style: ne,
            children: [
              (0, Y.jsx)(hn, {
                className: `-left-5 w-5 cursor-ew-resize`,
                edge: `left`,
                label: le,
                style: F,
                onPointerDown: Ee,
                onPointerMove: Oe,
                onPointerUp: De,
              }),
              (0, Y.jsx)(hn, {
                className: `-right-5 w-5 cursor-ew-resize`,
                edge: `right`,
                label: fe,
                style: F,
                onPointerDown: Ee,
                onPointerMove: Oe,
                onPointerUp: De,
              }),
              (0, Y.jsx)(hn, {
                className: `top-full -right-5 -left-5 h-5 cursor-ns-resize`,
                edge: `bottom`,
                label: K,
                onPointerDown: Ee,
                onPointerMove: Oe,
                onPointerUp: De,
              }),
              (0, Y.jsx)(mn, {
                className: `top-full -left-5 cursor-nesw-resize`,
                edge: `bottom-left`,
                label: he,
                onPointerDown: Ee,
                onPointerMove: Oe,
                onPointerUp: De,
              }),
              (0, Y.jsx)(mn, {
                className: `top-full -right-5 cursor-nwse-resize`,
                edge: `bottom-right`,
                label: ve,
                onPointerDown: Ee,
                onPointerMove: Oe,
                onPointerUp: De,
              }),
            ],
          })
        : null),
      (t[173] = he),
      (t[174] = K),
      (t[175] = ve),
      (t[176] = ne),
      (t[177] = Ee),
      (t[178] = De),
      (t[179] = Oe),
      (t[180] = le),
      (t[181] = fe),
      (t[182] = I),
      (t[183] = F),
      (t[184] = qe))
    : (qe = t[184]);
  let Je;
  return (
    t[185] !== m || t[186] !== Ke || t[187] !== qe
      ? ((Je = m({ toolbar: Ke, resizeHandles: qe })),
        (t[185] = m),
        (t[186] = Ke),
        (t[187] = qe),
        (t[188] = Je))
      : (Je = t[188]),
    Je
  );
}
function sn(e) {
  return (0, Y.jsx)(
    `option`,
    {
      className: `bg-[Canvas] text-[CanvasText]`,
      value: e,
      children: (0, Y.jsx)(A, {
        id: `thread.browser.zoomPercent`,
        defaultMessage: `{zoomPercent}%`,
        description: `Zoom percentage shown in in-app browser controls`,
        values: { zoomPercent: e },
      }),
    },
    e,
  );
}
function cn(e) {
  return (0, Y.jsx)(
    `option`,
    {
      className: `bg-[Canvas] text-[CanvasText]`,
      value: e.id,
      children: (0, Y.jsx)(pn, { presetId: e.id }),
    },
    e.id,
  );
}
function ln(e) {
  return (e ?? 0) + 1;
}
function un(e) {
  e.key === `Enter` && e.currentTarget.blur();
}
function dn(e, t) {
  return e - t;
}
function fn(e) {
  let t = (0, gn.c)(4),
    n;
  t[0] === e ? (n = t[1]) : (({ ...n } = e), (t[0] = e), (t[1] = n));
  let r;
  return (
    t[2] === n
      ? (r = t[3])
      : ((r = (0, Y.jsx)(`input`, {
          ...n,
          className: `h-6 w-[72px] rounded-lg border border-transparent bg-text/5 px-2 text-center text-sm font-semibold text-default tabular-nums outline-none hover:bg-primary-ghost-hover focus:border-ring focus:bg-surface-secondary`,
          type: `number`,
        })),
        (t[2] = n),
        (t[3] = r)),
    r
  );
}
function pn(e) {
  let t = (0, gn.c)(13),
    { presetId: n } = e;
  switch (n) {
    case xt: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.responsive`,
              defaultMessage: `Responsive`,
              description: `Option label for responsive browser device toolbar sizing`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `4k`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.4k`,
              defaultMessage: `4K`,
              description: `Option label for a 4K browser device toolbar preset`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `laptop-l`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.laptopLarge`,
              defaultMessage: `Laptop L`,
              description: `Option label for a large laptop browser device toolbar preset`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `laptop`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.laptop`,
              defaultMessage: `Laptop`,
              description: `Option label for a laptop browser device toolbar preset`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `surface-pro-7`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.surfacePro7`,
              defaultMessage: `Surface Pro 7`,
              description: `Option label for a Surface Pro 7 browser device toolbar preset`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `ipad-air`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.ipadAir`,
              defaultMessage: `iPad Air`,
              description: `Option label for an iPad Air browser device toolbar preset`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    case `ipad-mini`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.ipadMini`,
              defaultMessage: `iPad Mini`,
              description: `Option label for an iPad Mini browser device toolbar preset`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `surface-duo`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.surfaceDuo`,
              defaultMessage: `Surface Duo`,
              description: `Option label for a Surface Duo browser device toolbar preset`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
    case `iphone-15-pro-max`: {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.iphone15ProMax`,
              defaultMessage: `iPhone 15 Pro Max`,
              description: `Option label for an iPhone 15 Pro Max browser device toolbar preset`,
            })),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    case `pixel-8`: {
      let e;
      return (
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.pixel8`,
              defaultMessage: `Pixel 8`,
              description: `Option label for a Pixel 8 browser device toolbar preset`,
            })),
            (t[9] = e))
          : (e = t[9]),
        e
      );
    }
    case `iphone-15-pro`: {
      let e;
      return (
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.iphone15Pro`,
              defaultMessage: `iPhone 15 Pro`,
              description: `Option label for an iPhone 15 Pro browser device toolbar preset`,
            })),
            (t[10] = e))
          : (e = t[10]),
        e
      );
    }
    case `samsung-galaxy-s24-ultra`: {
      let e;
      return (
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.samsungGalaxyS24Ultra`,
              defaultMessage: `Samsung Galaxy S24 Ultra`,
              description: `Option label for a Samsung Galaxy S24 Ultra browser device toolbar preset`,
            })),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
    case `iphone-se`: {
      let e;
      return (
        t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(A, {
              id: `thread.browser.deviceToolbar.iphoneSe`,
              defaultMessage: `iPhone SE`,
              description: `Option label for an iPhone SE browser device toolbar preset`,
            })),
            (t[12] = e))
          : (e = t[12]),
        e
      );
    }
  }
}
function mn(e) {
  let t = (0, gn.c)(18),
    {
      className: n,
      edge: r,
      label: i,
      onPointerDown: a,
      onPointerMove: o,
      onPointerUp: s,
    } = e,
    c;
  t[0] === n
    ? (c = t[1])
    : ((c = b(
        `pointer-events-auto absolute z-10 flex size-5 cursor-interaction items-center justify-center bg-device-handle outline-none hover:bg-device-handle-hover`,
        n,
      )),
      (t[0] = n),
      (t[1] = c));
  let l;
  t[2] !== r || t[3] !== a
    ? ((l = (e) => a(e, r)), (t[2] = r), (t[3] = a), (t[4] = l))
    : (l = t[4]);
  let u = r === `bottom-left` && `-scale-x-100`,
    d;
  t[5] === u ? (d = t[6]) : ((d = b(`size-5`, u)), (t[5] = u), (t[6] = d));
  let f, p;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Y.jsx)(`path`, {
        d: `M6 11.75L11.75 6`,
        stroke: `var(--color-device-handle-detail)`,
        strokeLinecap: `round`,
        strokeWidth: `2.4`,
      })),
      (p = (0, Y.jsx)(`path`, {
        d: `M7 15.5L15.5 7`,
        stroke: `var(--color-device-handle-detail)`,
        strokeLinecap: `round`,
        strokeWidth: `2.4`,
      })),
      (t[7] = f),
      (t[8] = p))
    : ((f = t[7]), (p = t[8]));
  let m;
  t[9] === d
    ? (m = t[10])
    : ((m = (0, Y.jsxs)(`svg`, {
        "aria-hidden": `true`,
        className: d,
        fill: `none`,
        viewBox: `0 0 20 20`,
        children: [f, p],
      })),
      (t[9] = d),
      (t[10] = m));
  let h;
  return (
    t[11] !== i ||
    t[12] !== o ||
    t[13] !== s ||
    t[14] !== c ||
    t[15] !== l ||
    t[16] !== m
      ? ((h = (0, Y.jsx)(`button`, {
          type: `button`,
          "aria-label": i,
          tabIndex: -1,
          className: c,
          onPointerDown: l,
          onPointerMove: o,
          onPointerUp: s,
          onPointerCancel: s,
          onLostPointerCapture: s,
          children: m,
        })),
        (t[11] = i),
        (t[12] = o),
        (t[13] = s),
        (t[14] = c),
        (t[15] = l),
        (t[16] = m),
        (t[17] = h))
      : (h = t[17]),
    h
  );
}
function hn(e) {
  let t = (0, gn.c)(27),
    {
      className: n,
      edge: r,
      label: i,
      onPointerDown: a,
      onPointerMove: o,
      onPointerUp: s,
      style: c,
    } = e,
    l = r === `bottom`,
    u;
  t[0] === n
    ? (u = t[1])
    : ((u = b(
        `pointer-events-auto absolute flex cursor-interaction items-center justify-center bg-device-handle outline-none hover:bg-device-handle-hover`,
        n,
      )),
      (t[0] = n),
      (t[1] = u));
  let d;
  t[2] !== r || t[3] !== a
    ? ((d = (e) => a(e, r)), (t[2] = r), (t[3] = a), (t[4] = d))
    : (d = t[4]);
  let f = l ? `h-5 w-9 flex-col` : `h-9 w-5`,
    p;
  t[5] === f
    ? (p = t[6])
    : ((p = b(`flex items-center justify-center gap-0.5`, f)),
      (t[5] = f),
      (t[6] = p));
  let m = l ? `h-0.5 w-8` : `h-8 w-0.5`,
    h;
  t[7] === m
    ? (h = t[8])
    : ((h = b(`rounded-full bg-device-handle-detail`, m)),
      (t[7] = m),
      (t[8] = h));
  let g;
  t[9] === h
    ? (g = t[10])
    : ((g = (0, Y.jsx)(`span`, { className: h })), (t[9] = h), (t[10] = g));
  let _ = l ? `h-0.5 w-8` : `h-8 w-0.5`,
    v;
  t[11] === _
    ? (v = t[12])
    : ((v = b(`rounded-full bg-device-handle-detail`, _)),
      (t[11] = _),
      (t[12] = v));
  let y;
  t[13] === v
    ? (y = t[14])
    : ((y = (0, Y.jsx)(`span`, { className: v })), (t[13] = v), (t[14] = y));
  let x;
  t[15] !== y || t[16] !== p || t[17] !== g
    ? ((x = (0, Y.jsxs)(`span`, { className: p, children: [g, y] })),
      (t[15] = y),
      (t[16] = p),
      (t[17] = g),
      (t[18] = x))
    : (x = t[18]);
  let S;
  return (
    t[19] !== i ||
    t[20] !== o ||
    t[21] !== s ||
    t[22] !== c ||
    t[23] !== u ||
    t[24] !== x ||
    t[25] !== d
      ? ((S = (0, Y.jsx)(`button`, {
          type: `button`,
          "aria-label": i,
          tabIndex: -1,
          className: u,
          style: c,
          onPointerDown: d,
          onPointerMove: o,
          onPointerUp: s,
          onPointerCancel: s,
          onLostPointerCapture: s,
          children: x,
        })),
        (t[19] = i),
        (t[20] = o),
        (t[21] = s),
        (t[22] = c),
        (t[23] = u),
        (t[24] = x),
        (t[25] = d),
        (t[26] = S))
      : (S = t[26]),
    S
  );
}
var gn, _n, Y, vn, yn, bn, xn, Sn;
function Cn() {
  return (Cn = e(() => {
    ((gn = st()),
      O(),
      xe(),
      ne(),
      K(),
      (_n = De()),
      N(),
      H(),
      At(),
      R(),
      Ee(),
      en(),
      a(),
      an(),
      (Y = J()),
      (vn = 600),
      (yn = 460),
      (bn = 5e3),
      (xn =
        ct.CODEX_IN_APP_BROWSER_TOOLBAR_ACTION_TYPE_DEVICE_TOOLBAR_DIMENSIONS_INPUT_CHANGED),
      (Sn =
        ct.CODEX_IN_APP_BROWSER_TOOLBAR_ACTION_TYPE_DEVICE_TOOLBAR_DIMENSIONS_DRAG_CHANGED));
  }))();
}
function wn(e) {
  let t = (0, En.c)(10),
    { floating: n, onClick: r } = e,
    i = n !== void 0 && n,
    a = se(),
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = a.formatMessage({
        id: `thread.browser.sites.settings`,
        defaultMessage: `Site settings`,
        description: `Accessible label for opening Site settings from the browser toolbar`,
      })),
      (t[0] = a),
      (t[1] = o));
  let s = o,
    c = i ? `full` : `default`,
    l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Dn.jsx)(ee, { asset: we })), (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] !== s || t[4] !== r || t[5] !== c
    ? ((u = (0, Dn.jsx)(te, {
        "aria-label": s,
        color: `ghostActive`,
        radius: c,
        "data-browser-sidebar-skip-address-commit": `true`,
        size: `toolbar`,
        uniform: !0,
        onClick: r,
        children: l,
      })),
      (t[3] = s),
      (t[4] = r),
      (t[5] = c),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== s || t[8] !== u
      ? ((d = (0, Dn.jsx)(_e, {
          tooltipContent: s,
          side: `bottom`,
          children: u,
        })),
        (t[7] = s),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function Tn(e) {
  let t = (0, En.c)(7),
    { floating: n, isOwnerOnly: r, onClick: i } = e,
    a = n !== void 0 && n ? `full` : `default`,
    o;
  t[0] === r
    ? (o = t[1])
    : ((o = r ? (0, Dn.jsx)(ee, { asset: je }) : (0, Dn.jsx)(ee, { asset: B })),
      (t[0] = r),
      (t[1] = o));
  let s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Dn.jsx)(A, {
        id: `thread.browser.sites.share`,
        defaultMessage: `Share`,
        description: `Button label for sharing the current Site from the browser toolbar`,
      })),
      (t[2] = s))
    : (s = t[2]);
  let c;
  return (
    t[3] !== i || t[4] !== a || t[5] !== o
      ? ((c = (0, Dn.jsxs)(te, {
          className: `!text-default`,
          color: `outline`,
          radius: a,
          "data-browser-sidebar-skip-address-commit": `true`,
          size: `toolbar`,
          onClick: i,
          children: [o, s],
        })),
        (t[3] = i),
        (t[4] = a),
        (t[5] = o),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
var En, Dn;
function On() {
  return (On = e(() => {
    ((En = st()), r(), pt(), ze(), N(), F(), H(), R(), (Dn = J()));
  }))();
}
function kn(e) {
  let t = (0, An.c)(4),
    { children: n, floating: r } = e,
    i = se(),
    a;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i
      ? ((a = r
          ? (0, jn.jsx)(`div`, {
              className: `flex not-has-[button]:hidden @max-lg/browser-toolbar:not-has-[button:not([data-browser-toolbar-overflow])]:hidden @max-lg/browser-toolbar:not-has-[button:not([data-browser-toolbar-overflow]):not([tabindex='-1'])]:invisible`,
              children: (0, jn.jsx)(et, {
                label: i.formatMessage({
                  id: `browserToolbar.actions`,
                  defaultMessage: `Browser actions`,
                  description: `Accessible label for browser toolbar actions`,
                }),
                variant: `joined`,
                children: n,
              }),
            })
          : (0, jn.jsx)(jn.Fragment, { children: n })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
var An, jn;
function Mn() {
  return (Mn = e(() => {
    ((An = st()), N(), p(), (jn = J()));
  }))();
}
function Nn(e, t) {
  let n = [e?.annotations];
  t && n.push(e?.webMcp);
  for (let e of [`available`, `pending-available`, `pending-unavailable`])
    if (n.includes(e)) return e;
  return `unavailable`;
}
function Pn(e) {
  return e === `containers` || e === `controls`
    ? e
    : e === `metadata-with-targets`
      ? `metadata`
      : null;
}
function Fn() {
  return (Fn = e(() => {}))();
}
function In(e) {
  let t = (0, Hn.c)(33),
    {
      enabled: n,
      features: r,
      onEnabledChange: i,
      onPreviewChange: a,
      previewKey: o,
    } = e,
    s = (0, Wn.useId)(),
    [c, l] = (0, Wn.useState)(!1),
    d;
  t[0] !== c || t[1] !== a
    ? ((d = () => {
        (c && a?.(null), l(Ln));
      }),
      (t[0] = c),
      (t[1] = a),
      (t[2] = d))
    : (d = t[2]);
  let p;
  t[3] === r.length
    ? (p = t[4])
    : ((p = (0, X.jsx)(`span`, {
        className: `min-w-0 truncate`,
        children: (0, X.jsx)(A, {
          id: `thread.browser.siteTools.annotationFeaturesWithCount`,
          defaultMessage: `Annotation features ({count, number})`,
          description: `Disclosure heading for the types of annotation features detected on the current browser page, followed by the number of feature types`,
          values: { count: r.length },
        }),
      })),
      (t[3] = r.length),
      (t[4] = p));
  let m;
  t[5] !== n || t[6] !== c
    ? ((m =
        !n &&
        !c &&
        (0, X.jsx)(`span`, {
          className: `text-xs text-secondary`,
          children: (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationFeaturesDisabled`,
            defaultMessage: `Custom annotation features are disabled. Standard annotation mode still works.`,
            description: `Explanation shown while a website's custom annotation features are disabled; the standard annotation mode remains available`,
          }),
        })),
      (t[5] = n),
      (t[6] = c),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] !== p || t[9] !== m
    ? ((h = (0, X.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 flex-col`,
        children: [p, m],
      })),
      (t[8] = p),
      (t[9] = m),
      (t[10] = h))
    : (h = t[10]);
  let g = c && `rotate-90`,
    _;
  t[11] === g
    ? (_ = t[12])
    : ((_ = b(`text-tertiary transition-transform`, g)),
      (t[11] = g),
      (t[12] = _));
  let v;
  t[13] === _
    ? (v = t[14])
    : ((v = (0, X.jsx)(Oe, { className: _ })), (t[13] = _), (t[14] = v));
  let y;
  t[15] !== c || t[16] !== d || t[17] !== h || t[18] !== v
    ? ((y = (0, X.jsxs)(`button`, {
        className: `group flex w-full cursor-interaction items-center gap-1.5 rounded-lg px-[var(--padding-row-x)] py-2 text-start text-sm text-default outline-hidden no-drag hover:bg-primary-ghost-hover focus-visible:bg-primary-ghost-hover`,
        type: `button`,
        "aria-expanded": c,
        onClick: d,
        children: [h, v],
      })),
      (t[15] = c),
      (t[16] = d),
      (t[17] = h),
      (t[18] = v),
      (t[19] = y))
    : (y = t[19]);
  let x;
  t[20] !== n ||
  t[21] !== r ||
  t[22] !== c ||
  t[23] !== i ||
  t[24] !== a ||
  t[25] !== o ||
  t[26] !== s
    ? ((x =
        c &&
        (0, X.jsx)(fe.div, {
          className: `grid min-h-0`,
          animate: { gridTemplateRows: `1fr`, opacity: 1 },
          exit: { gridTemplateRows: `0fr`, opacity: 0 },
          initial: { gridTemplateRows: `0fr`, opacity: 0 },
          transition: u,
          children: (0, X.jsx)(`div`, {
            className: `flex min-h-0 flex-col overflow-hidden`,
            children: (0, X.jsxs)(q.Section, {
              className: `max-h-96 min-h-0 overflow-y-auto`,
              children: [
                (0, X.jsx)(
                  Rn,
                  {
                    enabled: n,
                    features: r,
                    onPreviewChange: n && c ? a : void 0,
                  },
                  `${o}:${n && c && a != null}`,
                ),
                (0, X.jsxs)(`div`, {
                  className: `flex items-center gap-2 p-2`,
                  children: [
                    (0, X.jsx)(Ye, {
                      id: s,
                      checked: n,
                      size: `sm`,
                      tone: `neutral`,
                      onChange: (e) => {
                        (a?.(null), i(e));
                      },
                    }),
                    (0, X.jsx)(`label`, {
                      className: `flex-1 cursor-interaction text-xs text-secondary select-none`,
                      htmlFor: s,
                      children: n
                        ? (0, X.jsx)(A, {
                            id: `thread.browser.siteTools.customAnnotationFeaturesEnabled`,
                            defaultMessage: `Annotation features are enabled`,
                            description: `Label beside the checked switch indicating that the website's custom annotation features are enabled`,
                          })
                        : (0, X.jsx)(A, {
                            id: `thread.browser.siteTools.customAnnotationFeaturesDisabled`,
                            defaultMessage: `Annotation features are disabled`,
                            description: `Label beside the unchecked switch indicating that the website's custom annotation features are disabled`,
                          }),
                    }),
                  ],
                }),
              ],
            }),
          }),
        })),
      (t[20] = n),
      (t[21] = r),
      (t[22] = c),
      (t[23] = i),
      (t[24] = a),
      (t[25] = o),
      (t[26] = s),
      (t[27] = x))
    : (x = t[27]);
  let S;
  t[28] === x
    ? (S = t[29])
    : ((S = (0, X.jsx)(f, { initial: !1, children: x })),
      (t[28] = x),
      (t[29] = S));
  let C;
  return (
    t[30] !== S || t[31] !== y
      ? ((C = (0, X.jsxs)(`div`, { className: `shrink-0`, children: [y, S] })),
        (t[30] = S),
        (t[31] = y),
        (t[32] = C))
      : (C = t[32]),
    C
  );
}
function Ln(e) {
  return !e;
}
function Rn(e) {
  let t = (0, Hn.c)(13),
    { enabled: n, features: r, onPreviewChange: i } = e,
    a = (0, Wn.useId)(),
    o = (0, Wn.useRef)(null),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { hovered: void 0, focused: null }), (t[0] = s))
    : (s = t[0]);
  let [c, l] = (0, Wn.useState)(s),
    u = c.hovered != null && !r.includes(c.hovered),
    d = u ? void 0 : c.hovered,
    f;
  t[1] !== r || t[2] !== u || t[3] !== c.focused
    ? ((f =
        !u && c.focused != null && r.includes(c.focused) ? c.focused : null),
      (t[1] = r),
      (t[2] = u),
      (t[3] = c.focused),
      (t[4] = f))
    : (f = t[4]);
  let p = f;
  (d !== c.hovered || p !== c.focused) && l({ hovered: d, focused: p });
  let m = d ?? p,
    h;
  t[5] !== m || t[6] !== i
    ? ((h = i != null && m != null ? Pn(m) : null),
      (t[5] = m),
      (t[6] = i),
      (t[7] = h))
    : (h = t[7]);
  let g = h,
    _ = (e) => {
      l(e);
      let t = e.hovered ?? e.focused,
        n = t == null ? null : Pn(t);
      i?.(
        n != null && o.current != null
          ? { feature: n, color: getComputedStyle(o.current).color }
          : null,
      );
    },
    v = !n && `text-secondary`,
    y;
  t[8] === v
    ? (y = t[9])
    : ((y = b(`flex flex-col px-2 py-1`, v)), (t[8] = v), (t[9] = y));
  let x = (0, Un.default)(r, Bn).map((e) => {
      let t = i == null ? null : Pn(e);
      return (0, X.jsx)(
        `div`,
        {
          className: b(
            `-mx-2 flex flex-col gap-1 rounded-lg px-2 py-1 outline-hidden select-none`,
            t != null && g === t && `bg-text-info/10 text-info`,
          ),
          role: `group`,
          "aria-labelledby": `${a}-${e}`,
          tabIndex: t == null ? void 0 : 0,
          onPointerEnter: () => {
            _({ hovered: e, focused: p });
          },
          onPointerLeave: () => {
            _({ hovered: void 0, focused: p });
          },
          onPointerDown: zn,
          onFocus: () => {
            _({ hovered: d, focused: e });
          },
          onBlur: () => {
            _({ hovered: d, focused: null });
          },
          children: (0, X.jsx)(Vn, {
            enabled: n,
            feature: e,
            titleId: `${a}-${e}`,
          }),
        },
        e,
      );
    }),
    S;
  return (
    t[10] !== y || t[11] !== x
      ? ((S = (0, X.jsx)(`dl`, { className: y, children: x })),
        (t[10] = y),
        (t[11] = x),
        (t[12] = S))
      : (S = t[12]),
    (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsx)(`span`, {
          ref: o,
          className: `hidden text-info`,
          "aria-hidden": !0,
        }),
        S,
      ],
    })
  );
}
function zn(e) {
  e.button === 0 && e.preventDefault();
}
function Bn(e) {
  return e === `surfaces`;
}
function Vn(e) {
  let t = (0, Hn.c)(68),
    { enabled: n, feature: r, titleId: i } = e;
  switch (r) {
    case `containers`: {
      let e;
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationRegions`,
            defaultMessage: `Annotatable content`,
            description: `Annotation feature identifying website content that the site has made available for annotation`,
          })),
          (t[0] = e))
        : (e = t[0]);
      let r;
      t[1] === i
        ? (r = t[2])
        : ((r = (0, X.jsx)(`dt`, {
            id: i,
            className: `text-sm font-medium`,
            children: e,
          })),
          (t[1] = i),
          (t[2] = r));
      let a = n && `text-codex-description`,
        o;
      t[3] === a ? (o = t[4]) : ((o = b(`text-xs`, a)), (t[3] = a), (t[4] = o));
      let s;
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationRegionsDescription`,
            defaultMessage: `This site specifies which elements on the page can be selected to annotate`,
            description: `Explanation that the website specifies which page elements users can select for annotation`,
          })),
          (t[5] = s))
        : (s = t[5]);
      let c;
      t[6] === o
        ? (c = t[7])
        : ((c = (0, X.jsx)(`dd`, { className: o, children: s })),
          (t[6] = o),
          (t[7] = c));
      let l;
      return (
        t[8] !== r || t[9] !== c
          ? ((l = (0, X.jsxs)(X.Fragment, { children: [r, c] })),
            (t[8] = r),
            (t[9] = c),
            (t[10] = l))
          : (l = t[10]),
        l
      );
    }
    case `controls`: {
      let e;
      t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationControls`,
            defaultMessage: `Custom controls`,
            description: `Annotation feature for controls supplied by a website in the annotation editor`,
          })),
          (t[11] = e))
        : (e = t[11]);
      let r;
      t[12] === i
        ? (r = t[13])
        : ((r = (0, X.jsx)(`dt`, {
            id: i,
            className: `text-sm font-medium`,
            children: e,
          })),
          (t[12] = i),
          (t[13] = r));
      let a = n && `text-codex-description`,
        o;
      t[14] === a
        ? (o = t[15])
        : ((o = b(`text-xs`, a)), (t[14] = a), (t[15] = o));
      let s;
      t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationControlsDescription`,
            defaultMessage: `This site provides custom controls to adjust while annotating certain elements`,
            description: `Explanation that the website supplies adjustable controls when users annotate particular page elements`,
          })),
          (t[16] = s))
        : (s = t[16]);
      let c;
      t[17] === o
        ? (c = t[18])
        : ((c = (0, X.jsx)(`dd`, { className: o, children: s })),
          (t[17] = o),
          (t[18] = c));
      let l;
      return (
        t[19] !== r || t[20] !== c
          ? ((l = (0, X.jsxs)(X.Fragment, { children: [r, c] })),
            (t[19] = r),
            (t[20] = c),
            (t[21] = l))
          : (l = t[21]),
        l
      );
    }
    case `surfaces`: {
      let e;
      t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationSurfaces`,
            defaultMessage: `Interactive surfaces`,
            description: `Annotation feature for selecting website-defined custom elements using the pointer position`,
          })),
          (t[22] = e))
        : (e = t[22]);
      let r;
      t[23] === i
        ? (r = t[24])
        : ((r = (0, X.jsx)(`dt`, {
            id: i,
            className: `text-sm font-medium`,
            children: e,
          })),
          (t[23] = i),
          (t[24] = r));
      let a = n && `text-codex-description`,
        o;
      t[25] === a
        ? (o = t[26])
        : ((o = b(`text-xs`, a)), (t[25] = a), (t[26] = o));
      let s;
      t[27] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationSurfacesDescription`,
            defaultMessage: `Part of this site supports annotating custom elements based on your pointer position`,
            description: `Explanation that a region of the website determines which custom element to annotate from the user's pointer position`,
          })),
          (t[27] = s))
        : (s = t[27]);
      let c;
      t[28] === o
        ? (c = t[29])
        : ((c = (0, X.jsx)(`dd`, { className: o, children: s })),
          (t[28] = o),
          (t[29] = c));
      let l;
      return (
        t[30] !== r || t[31] !== c
          ? ((l = (0, X.jsxs)(X.Fragment, { children: [r, c] })),
            (t[30] = r),
            (t[31] = c),
            (t[32] = l))
          : (l = t[32]),
        l
      );
    }
    case `mode-toggle`: {
      let e;
      t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationModeToggle`,
            defaultMessage: `Annotation mode toggle`,
            description: `Annotation feature for a website button that turns annotation mode on or off`,
          })),
          (t[33] = e))
        : (e = t[33]);
      let r;
      t[34] === i
        ? (r = t[35])
        : ((r = (0, X.jsx)(`dt`, {
            id: i,
            className: `text-sm font-medium`,
            children: e,
          })),
          (t[34] = i),
          (t[35] = r));
      let a = n && `text-codex-description`,
        o;
      t[36] === a
        ? (o = t[37])
        : ((o = b(`text-xs`, a)), (t[36] = a), (t[37] = o));
      let s;
      t[38] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationModeToggleDescription`,
            defaultMessage: `This site has a button that toggles annotation mode on or off`,
            description: `Explanation shown after the website has used the annotation mode toggle API, describing a site button that turns annotation mode on or off`,
          })),
          (t[38] = s))
        : (s = t[38]);
      let c;
      t[39] === o
        ? (c = t[40])
        : ((c = (0, X.jsx)(`dd`, { className: o, children: s })),
          (t[39] = o),
          (t[40] = c));
      let l;
      return (
        t[41] !== r || t[42] !== c
          ? ((l = (0, X.jsxs)(X.Fragment, { children: [r, c] })),
            (t[41] = r),
            (t[42] = c),
            (t[43] = l))
          : (l = t[43]),
        l
      );
    }
    case `requests`:
    case `requests-with-prompts`: {
      let e;
      t[44] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationRequests`,
            defaultMessage: `Site-started annotations`,
            description: `Annotation feature for websites that have opened the annotation editor for the user`,
          })),
          (t[44] = e))
        : (e = t[44]);
      let a;
      t[45] === i
        ? (a = t[46])
        : ((a = (0, X.jsx)(`dt`, {
            id: i,
            className: `text-sm font-medium`,
            children: e,
          })),
          (t[45] = i),
          (t[46] = a));
      let o = n && `text-codex-description`,
        s;
      t[47] === o
        ? (s = t[48])
        : ((s = b(`text-xs`, o)), (t[47] = o), (t[48] = s));
      let c;
      t[49] === r
        ? (c = t[50])
        : ((c =
            r === `requests-with-prompts`
              ? (0, X.jsx)(A, {
                  id: `thread.browser.siteTools.annotationRequestsWithPromptsDescription`,
                  defaultMessage: `This site has a button that opens an annotation editor and suggests a comment`,
                  description: `Explanation shown after the website has opened the annotation editor with a suggested comment, describing a site button that opens the editor and supplies a comment`,
                })
              : (0, X.jsx)(A, {
                  id: `thread.browser.siteTools.annotationRequestsDescription`,
                  defaultMessage: `This site has a button that opens an annotation editor`,
                  description: `Explanation shown after the website has opened the annotation editor, describing a site button that opens the editor`,
                })),
          (t[49] = r),
          (t[50] = c));
      let l;
      t[51] !== s || t[52] !== c
        ? ((l = (0, X.jsx)(`dd`, { className: s, children: c })),
          (t[51] = s),
          (t[52] = c),
          (t[53] = l))
        : (l = t[53]);
      let u;
      return (
        t[54] !== a || t[55] !== l
          ? ((u = (0, X.jsxs)(X.Fragment, { children: [a, l] })),
            (t[54] = a),
            (t[55] = l),
            (t[56] = u))
          : (u = t[56]),
        u
      );
    }
    case `metadata`:
    case `metadata-with-targets`: {
      let e;
      t[57] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationMetadata`,
            defaultMessage: `Additional context`,
            description: `Annotation feature for additional information supplied by the website about annotated content`,
          })),
          (t[57] = e))
        : (e = t[57]);
      let r;
      t[58] === i
        ? (r = t[59])
        : ((r = (0, X.jsx)(`dt`, {
            id: i,
            className: `text-sm font-medium`,
            children: e,
          })),
          (t[58] = i),
          (t[59] = r));
      let a = n && `text-codex-description`,
        o;
      t[60] === a
        ? (o = t[61])
        : ((o = b(`text-xs`, a)), (t[60] = a), (t[61] = o));
      let s;
      t[62] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = (0, X.jsx)(A, {
            id: `thread.browser.siteTools.annotationMetadataDescription`,
            defaultMessage: `This site includes extra details when annotating certain elements`,
            description: `Explanation that the website includes additional information with annotations of certain page elements`,
          })),
          (t[62] = s))
        : (s = t[62]);
      let c;
      t[63] === o
        ? (c = t[64])
        : ((c = (0, X.jsx)(`dd`, { className: o, children: s })),
          (t[63] = o),
          (t[64] = c));
      let l;
      return (
        t[65] !== r || t[66] !== c
          ? ((l = (0, X.jsxs)(X.Fragment, { children: [r, c] })),
            (t[65] = r),
            (t[66] = c),
            (t[67] = l))
          : (l = t[67]),
        l
      );
    }
  }
}
var Hn, Un, Wn, X;
function Gn() {
  return (Gn = e(() => {
    ((Hn = st()),
      K(),
      P(),
      St(),
      (Un = t(Ke(), 1)),
      (Wn = De()),
      N(),
      tt(),
      _t(),
      Ie(),
      C(),
      (X = J()));
  }))();
}
var Kn, qn, Jn, Yn, Xn, Zn, Qn, $n, er;
function tr() {
  return (tr = e(() => {
    ((Kn = `_ArrivalPulse_16dt5_1`),
      (qn = `_webMcpToolArrival_16dt5_101`),
      (Jn = `_AnimatedDisclosure_16dt5_16`),
      (Yn = `_StickyContent_16dt5_41`),
      (Xn = `_StickyClipWindow_16dt5_48`),
      (Zn = `_StickyClipContent_16dt5_49`),
      (Qn = `_webMcpStickyClipWindow_16dt5_101`),
      ($n = `_webMcpStickyClipContent_16dt5_101`),
      (er = {
        ArrivalPulse: Kn,
        webMcpToolArrival: qn,
        AnimatedDisclosure: Jn,
        StickyContent: Yn,
        StickyClipWindow: Xn,
        StickyClipContent: Zn,
        webMcpStickyClipWindow: Qn,
        webMcpStickyClipContent: $n,
      }));
  }))();
}
function nr(e) {
  let t = (0, ar.c)(21),
    { className: n, children: r, name: i, tool: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = b(er.AnimatedDisclosure, `group/site-tool shrink-0`)), (t[0] = o))
    : (o = t[0]);
  let s = a?.title ?? i,
    c = a?.title ?? i,
    l;
  t[1] === c
    ? (l = t[2])
    : ((l = (0, or.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate text-sm font-medium select-text`,
        "data-tooltip-overflow-target": !0,
        children: c,
      })),
      (t[1] = c),
      (t[2] = l));
  let u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, or.jsx)(V, {
        "aria-hidden": !0,
        className: `icon-xs shrink-0 text-codex-description transition-transform group-open/site-tool:rotate-90`,
      })),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === l
    ? (d = t[5])
    : ((d = (0, or.jsxs)(`summary`, {
        className: `-mx-2 flex cursor-interaction list-none items-center gap-1 rounded-lg px-2 py-1.5 text-start select-none group-open/site-tool:sticky group-open/site-tool:top-0 group-open/site-tool:z-10 marker:hidden hover:bg-primary-ghost-hover`,
        onClick: ir,
        children: [l, u],
      })),
      (t[4] = l),
      (t[5] = d));
  let f;
  t[6] !== s || t[7] !== d
    ? ((f = (0, or.jsx)(_e, {
        tooltipContent: s,
        openWhen: `trigger-overflows`,
        children: d,
      })),
      (t[6] = s),
      (t[7] = d),
      (t[8] = f))
    : (f = t[8]);
  let p = n ?? `gap-2`,
    m;
  t[9] === p
    ? (m = t[10])
    : ((m = b(er.StickyClipContent, `flex flex-col pb-2`, p)),
      (t[9] = p),
      (t[10] = m));
  let h;
  t[11] !== i || t[12] !== a
    ? ((h = (0, or.jsx)(rr, { name: i, tool: a })),
      (t[11] = i),
      (t[12] = a),
      (t[13] = h))
    : (h = t[13]);
  let g;
  t[14] !== r || t[15] !== h || t[16] !== m
    ? ((g = (0, or.jsx)(`div`, {
        className: er.StickyContent,
        children: (0, or.jsx)(`div`, {
          className: er.StickyClipWindow,
          children: (0, or.jsxs)(`div`, { className: m, children: [h, r] }),
        }),
      })),
      (t[14] = r),
      (t[15] = h),
      (t[16] = m),
      (t[17] = g))
    : (g = t[17]);
  let _;
  return (
    t[18] !== g || t[19] !== f
      ? ((_ = (0, or.jsxs)(`details`, { className: o, children: [f, g] })),
        (t[18] = g),
        (t[19] = f),
        (t[20] = _))
      : (_ = t[20]),
    _
  );
}
function rr(e) {
  let t = (0, ar.c)(21),
    { name: n, tool: r } = e,
    i = se();
  if (r == null || (r.title == null && r.annotations == null)) return null;
  let a;
  t[0] !== i || t[1] !== r.annotations?.readOnlyHint
    ? ((a =
        r.annotations?.readOnlyHint === !0
          ? (0, or.jsx)(ee, {
              className: `shrink-0`,
              asset: y,
              "aria-label": i.formatMessage({
                id: `thread.browser.webMcpTools.read`,
                defaultMessage: `Read`,
                description: `Label indicating a WebMCP tool that only reads page data`,
              }),
            })
          : null),
      (t[0] = i),
      (t[1] = r.annotations?.readOnlyHint),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] !== i || t[4] !== r.annotations?.readOnlyHint
    ? ((o =
        r.annotations?.readOnlyHint === !1
          ? (0, or.jsx)(ee, {
              className: `shrink-0`,
              asset: ge,
              "aria-label": i.formatMessage({
                id: `thread.browser.webMcpTools.readWrite`,
                defaultMessage: `Write`,
                description: `Label indicating a WebMCP tool that can modify page data`,
              }),
            })
          : null),
      (t[3] = i),
      (t[4] = r.annotations?.readOnlyHint),
      (t[5] = o))
    : (o = t[5]);
  let s;
  t[6] !== n || t[7] !== r.title
    ? ((s =
        r.title == null
          ? null
          : (0, or.jsx)(`span`, { className: `truncate`, children: n })),
      (t[6] = n),
      (t[7] = r.title),
      (t[8] = s))
    : (s = t[8]);
  let c;
  t[9] !== r.annotations?.readOnlyHint || t[10] !== r.title
    ? ((c =
        r.title == null && r.annotations?.readOnlyHint === !0
          ? (0, or.jsx)(A, {
              id: `thread.browser.webMcpTools.read`,
              defaultMessage: `Read`,
              description: `Label indicating a WebMCP tool that only reads page data`,
            })
          : null),
      (t[9] = r.annotations?.readOnlyHint),
      (t[10] = r.title),
      (t[11] = c))
    : (c = t[11]);
  let l;
  t[12] !== r.annotations?.readOnlyHint || t[13] !== r.title
    ? ((l =
        r.title == null && r.annotations?.readOnlyHint === !1
          ? (0, or.jsx)(A, {
              id: `thread.browser.webMcpTools.readWrite`,
              defaultMessage: `Write`,
              description: `Label indicating a WebMCP tool that can modify page data`,
            })
          : null),
      (t[12] = r.annotations?.readOnlyHint),
      (t[13] = r.title),
      (t[14] = l))
    : (l = t[14]);
  let u;
  return (
    t[15] !== a || t[16] !== o || t[17] !== s || t[18] !== c || t[19] !== l
      ? ((u = (0, or.jsxs)(`span`, {
          className: `flex items-center gap-1 text-xs text-codex-description select-text`,
          children: [a, o, s, c, l],
        })),
        (t[15] = a),
        (t[16] = o),
        (t[17] = s),
        (t[18] = c),
        (t[19] = l),
        (t[20] = u))
      : (u = t[20]),
    u
  );
}
function ir(e) {
  let t = e.currentTarget,
    n = t.closest(`details`),
    r = t.closest(`[data-webmcp-tool-scroll]`)?.parentElement;
  if (n == null || !n.open || r == null) return;
  let i = n.getBoundingClientRect().top,
    a = t.getBoundingClientRect().top,
    o = r.getBoundingClientRect(),
    s = o.top + r.clientTop;
  a > s + 1 ||
    i >= a - 1 ||
    (r.scrollTop += (i - s) / (o.height / r.offsetHeight));
}
var ar, or;
function sr() {
  return (sr = e(() => {
    ((ar = st()), E(), me(), K(), N(), H(), R(), Tt(), tr(), (or = J()));
  }))();
}
function cr(e) {
  let t = (0, pr.c)(32),
    { refreshInspectorData: n, tools: r } = e,
    [i, a] = (0, mr.useState)(!1);
  if (r == null) return null;
  let o;
  t[0] === r ? (o = t[1]) : ((o = r.filter(fr)), (t[0] = r), (t[1] = o));
  let s = o.length,
    c;
  t[2] === r ? (c = t[3]) : ((c = r.filter(dr)), (t[2] = r), (t[3] = c));
  let l = c.length,
    d;
  t[4] !== i || t[5] !== n
    ? ((d = () => {
        (i || n(), a(ur));
      }),
      (t[4] = i),
      (t[5] = n),
      (t[6] = d))
    : (d = t[6]);
  let p;
  t[7] === r.length
    ? (p = t[8])
    : ((p = (0, hr.jsx)(`span`, {
        className: `min-w-0 truncate`,
        children: (0, hr.jsx)(A, {
          id: `thread.browser.webMcpTools.availableSiteToolsWithCount`,
          defaultMessage: `Available site tools ({count, number})`,
          description: `Section heading for all WebMCP tools available on the current browser site, followed by their count`,
          values: { count: r.length },
        }),
      })),
      (t[7] = r.length),
      (t[8] = p));
  let m;
  t[9] !== s || t[10] !== l
    ? ((m =
        s + l === 0
          ? null
          : (0, hr.jsx)(`span`, {
              className: `min-w-0 truncate text-xs leading-4 text-codex-description`,
              children: (0, hr.jsx)(A, {
                id: `thread.browser.webMcpTools.accessSummary`,
                defaultMessage: `{readCount} read, {writeCount, plural, one {# write tool} other {# write tools}}`,
                description: `Summary describing how many available site tools only read the page and how many can modify it`,
                values: { readCount: s, writeCount: l },
              }),
            })),
      (t[9] = s),
      (t[10] = l),
      (t[11] = m))
    : (m = t[11]);
  let h;
  t[12] !== p || t[13] !== m
    ? ((h = (0, hr.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 flex-col`,
        children: [p, m],
      })),
      (t[12] = p),
      (t[13] = m),
      (t[14] = h))
    : (h = t[14]);
  let g = i && `rotate-90`,
    _;
  t[15] === g
    ? (_ = t[16])
    : ((_ = b(`icon-xs shrink-0 text-tertiary transition-transform`, g)),
      (t[15] = g),
      (t[16] = _));
  let v;
  t[17] === _
    ? (v = t[18])
    : ((v = (0, hr.jsx)(V, { "aria-hidden": !0, className: _ })),
      (t[17] = _),
      (t[18] = v));
  let y;
  t[19] !== i || t[20] !== d || t[21] !== h || t[22] !== v
    ? ((y = (0, hr.jsxs)(`button`, {
        type: `button`,
        "aria-expanded": i,
        className: `group flex w-full cursor-interaction items-center gap-1.5 rounded-lg px-[var(--padding-row-x)] py-2 text-start text-sm text-default outline-hidden no-drag hover:bg-primary-ghost-hover focus-visible:bg-primary-ghost-hover`,
        onClick: d,
        children: [h, v],
      })),
      (t[19] = i),
      (t[20] = d),
      (t[21] = h),
      (t[22] = v),
      (t[23] = y))
    : (y = t[23]);
  let x;
  t[24] !== i || t[25] !== r
    ? ((x =
        i &&
        (0, hr.jsx)(fe.div, {
          animate: { gridTemplateRows: `1fr`, opacity: 1 },
          className: `grid min-h-0`,
          exit: { gridTemplateRows: `0fr`, opacity: 0 },
          initial: { gridTemplateRows: `0fr`, opacity: 0 },
          transition: u,
          children: (0, hr.jsx)(`div`, {
            className: `flex min-h-0 flex-col overflow-hidden`,
            children: (0, hr.jsx)(q.Section, {
              className: `max-h-96 min-h-0 overflow-y-auto`,
              children: (0, hr.jsx)(`div`, {
                className: `flex flex-col gap-1 px-2 py-1`,
                "data-webmcp-tool-scroll": ``,
                children: r.map(lr),
              }),
            }),
          }),
        })),
      (t[24] = i),
      (t[25] = r),
      (t[26] = x))
    : (x = t[26]);
  let S;
  t[27] === x
    ? (S = t[28])
    : ((S = (0, hr.jsx)(f, { initial: !1, children: x })),
      (t[27] = x),
      (t[28] = S));
  let C;
  return (
    t[29] !== y || t[30] !== S
      ? ((C = (0, hr.jsxs)(hr.Fragment, { children: [y, S] })),
        (t[29] = y),
        (t[30] = S),
        (t[31] = C))
      : (C = t[31]),
    C
  );
}
function lr(e) {
  return (0, hr.jsxs)(
    nr,
    {
      className: `gap-1.5`,
      name: e.name,
      tool: e,
      children: [
        e.description == null
          ? null
          : (0, hr.jsxs)(`details`, {
              className: b(
                er.AnimatedDisclosure,
                `group/description flex shrink-0 flex-col open:mb-0.5 open:gap-1`,
              ),
              open: !0,
              children: [
                (0, hr.jsxs)(`summary`, {
                  className: `-mx-1 flex cursor-interaction list-none items-center gap-1 rounded-md px-1 text-start select-none marker:hidden`,
                  children: [
                    (0, hr.jsx)(`span`, {
                      className: `min-w-0 text-xs text-codex-description`,
                      children: (0, hr.jsx)(A, {
                        id: `thread.browser.webMcpTools.availableToolDescription`,
                        defaultMessage: `Description`,
                        description: `Label for the explanation of what an available WebMCP site tool does`,
                      }),
                    }),
                    (0, hr.jsx)(ee, {
                      className: `shrink-0 text-codex-description transition-transform group-open/description:rotate-90`,
                      asset: at,
                      "aria-hidden": !0,
                    }),
                  ],
                }),
                (0, hr.jsx)(`p`, {
                  className: `rounded-md bg-text/5 p-2 text-xs text-codex-description select-text`,
                  children: e.description,
                }),
              ],
            }),
        e.inputSchema == null
          ? null
          : (0, hr.jsxs)(`details`, {
              className: b(
                er.AnimatedDisclosure,
                `group/input-schema flex shrink-0 flex-col open:gap-1`,
              ),
              children: [
                (0, hr.jsxs)(`summary`, {
                  className: `-mx-1 flex cursor-interaction list-none items-center gap-1 rounded-md px-1 text-start select-none marker:hidden`,
                  children: [
                    (0, hr.jsx)(`span`, {
                      className: `min-w-0 text-xs text-codex-description`,
                      children: (0, hr.jsx)(A, {
                        id: `thread.browser.webMcpTools.availableToolInputSchema`,
                        defaultMessage: `Input schema`,
                        description: `Label for the JSON Schema defining the input accepted by an available WebMCP site tool`,
                      }),
                    }),
                    (0, hr.jsx)(ee, {
                      className: `shrink-0 text-codex-description transition-transform group-open/input-schema:rotate-90`,
                      asset: at,
                      "aria-hidden": !0,
                    }),
                  ],
                }),
                (0, hr.jsx)(ae, {
                  codeClassName: `text-xs`,
                  codeContainerClassName: `max-h-48 overflow-auto`,
                  content: JSON.stringify(e.inputSchema, null, 2),
                  language: `json`,
                  showActionBar: !1,
                }),
              ],
            }),
      ],
    },
    JSON.stringify([e.frameId, e.name]),
  );
}
function ur(e) {
  return !e;
}
function dr(e) {
  return e.annotations?.readOnlyHint === !1;
}
function fr(e) {
  return e.annotations?.readOnlyHint === !0;
}
var pr, mr, hr;
function gr() {
  return (gr = e(() => {
    ((pr = st()),
      T(),
      K(),
      P(),
      St(),
      (mr = De()),
      N(),
      v(),
      tt(),
      H(),
      Tt(),
      C(),
      sr(),
      tr(),
      (hr = J()));
  }))();
}
function _r(e) {
  let t = (0, vr.c)(12),
    {
      onOpenSources: n,
      onRecordAction: r,
      recentToolCallCount: i,
      sourcesConversationId: a,
    } = e;
  if (n == null || a == null || i === 0) return null;
  let o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, yr.jsx)(q.Separator, { className: `shrink-0` })), (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] !== n || t[2] !== r
    ? ((s = () => {
        (r(k.CODEX_BROWSER_INTERACTIONS_SITE_TOOLS_ACTION_HISTORY_OPENED), n());
      }),
      (t[1] = n),
      (t[2] = r),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] === i
    ? (c = t[5])
    : ((c = (0, yr.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate`,
        children: (0, yr.jsx)(A, {
          id: `thread.browser.webMcpTools.recentlyUsedSiteToolsWithCount`,
          defaultMessage: `Recently used ({count, number})`,
          description: `Button opening Sources for WebMCP tools invoked on the current website, followed by the number of saved tool invocations`,
          values: { count: i },
        }),
      })),
      (t[4] = i),
      (t[5] = c));
  let l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, yr.jsx)(ee, {
        className: `shrink-0 text-tertiary`,
        asset: Ot,
      })),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === c
    ? (u = t[8])
    : ((u = (0, yr.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 items-center gap-1.5 px-[var(--padding-row-x)] py-2 text-sm`,
        children: [c, l],
      })),
      (t[7] = c),
      (t[8] = u));
  let d;
  return (
    t[9] !== s || t[10] !== u
      ? ((d = (0, yr.jsxs)(yr.Fragment, {
          children: [
            o,
            (0, yr.jsx)(te, {
              className: `w-full shrink-0 text-start`,
              color: `ghostActive`,
              radius: `large`,
              size: `inline`,
              onClick: s,
              children: u,
            }),
          ],
        })),
        (t[9] = s),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
var vr, yr;
function br() {
  return (br = e(() => {
    ((vr = st()), L(), ce(), N(), F(), tt(), H(), (yr = J()));
  }))();
}
function xr(e) {
  let t = (0, Er.c)(85),
    {
      browserTabId: n,
      conversationId: r,
      currentUrl: i,
      getWebMcpInspectorData: a,
      isBrowserPanelVisible: o,
      isBrowserUseActive: s,
      canUseWebMcp: c,
      lastToolCall: l,
      onOpenChange: d,
      onOpenHelp: p,
      onOpenSources: m,
      onRecordAction: h,
      onSiteAnnotationFeaturesEnabledChange: g,
      open: _,
      setSiteAnnotationFeaturePreview: v,
      shouldReduceMotion: y,
      siteAnnotationFeatures: x,
      siteAnnotationFeaturesEnabled: S,
      sourcesConversationId: C,
      siteToolsAvailability: w,
      siteToolsHelpUrl: T,
      toolsRevision: E,
      recentToolCallCount: ee,
    } = e,
    D = Fe(),
    te;
  t[0] !== c || t[1] !== w
    ? ((te = Nn(w, c)), (t[0] = c), (t[1] = w), (t[2] = te))
    : (te = t[2]);
  let O = te,
    k;
  t[3] === O
    ? (k = t[4])
    : ((k = () => O !== `available`), (t[3] = O), (t[4] = k));
  let [A] = (0, Dr.useState)(k),
    j = (0, Dr.useRef)(null),
    M = O === `pending-available`,
    N = O === `available` || M,
    P = _ && o && !s && S && w?.annotations === `available` && v != null,
    ne;
  t[5] !== n || t[6] !== r || t[7] !== i || t[8] !== v
    ? ((ne = (e) => {
        v == null ||
          (e == null && j.current == null) ||
          ((j.current = e?.feature ?? null),
          v({
            browserTabId: n,
            conversationId: r,
            siteUrl: i,
            preview: e,
          }).catch(Cr));
      }),
      (t[5] = n),
      (t[6] = r),
      (t[7] = i),
      (t[8] = v),
      (t[9] = ne))
    : (ne = t[9]);
  let re = ne,
    F;
  t[10] === re
    ? (F = t[11])
    : ((F = () => re(null)), (t[10] = re), (t[11] = F));
  let I = (0, Dr.useEffectEvent)(F),
    ie;
  t[12] !== P || t[13] !== I || t[14] !== x
    ? ((ie = () => {
        (!P || (j.current != null && !x?.some((e) => Pn(e) === j.current))) &&
          I();
      }),
      (t[12] = P),
      (t[13] = I),
      (t[14] = x),
      (t[15] = ie))
    : (ie = t[15]);
  let L;
  (t[16] !== P || t[17] !== x
    ? ((L = [P, x]), (t[16] = P), (t[17] = x), (t[18] = L))
    : (L = t[18]),
    (0, Dr.useEffect)(ie, L));
  let ae, R;
  (t[19] !== n || t[20] !== r || t[21] !== i || t[22] !== v
    ? ((ae = () => () => {
        j.current != null &&
          ((j.current = null),
          v?.({
            browserTabId: n,
            conversationId: r,
            siteUrl: i,
            preview: null,
          }).catch(Sr));
      }),
      (R = [n, r, i, v]),
      (t[19] = n),
      (t[20] = r),
      (t[21] = i),
      (t[22] = v),
      (t[23] = ae),
      (t[24] = R))
    : ((ae = t[23]), (R = t[24])),
    (0, Dr.useEffect)(ae, R));
  let z = w?.webMcp,
    B;
  t[25] !== n || t[26] !== r || t[27] !== _ || t[28] !== z || t[29] !== E
    ? ((B = [`browser-sidebar-webmcp-inspector`, r, n, _, z, E]),
      (t[25] = n),
      (t[26] = r),
      (t[27] = _),
      (t[28] = z),
      (t[29] = E),
      (t[30] = B))
    : (B = t[30]);
  let oe = B,
    V;
  t[31] !== n || t[32] !== r || t[33] !== a
    ? ((V = () =>
        a == null
          ? Promise.resolve(null)
          : a({ browserTabId: n, conversationId: r })),
      (t[31] = n),
      (t[32] = r),
      (t[33] = a),
      (t[34] = V))
    : (V = t[34]);
  let H = _ && c && w?.webMcp === `available`,
    U;
  t[35] !== n || t[36] !== r || t[37] !== _ || t[38] !== w?.webMcp
    ? ((U = (e, t) =>
        _ &&
        t?.queryKey[1] === r &&
        t.queryKey[2] === n &&
        t.queryKey[3] === !0 &&
        t.queryKey[4] === w?.webMcp
          ? e
          : void 0),
      (t[35] = n),
      (t[36] = r),
      (t[37] = _),
      (t[38] = w?.webMcp),
      (t[39] = U))
    : (U = t[39]);
  let W;
  t[40] !== oe || t[41] !== V || t[42] !== H || t[43] !== U
    ? ((W = {
        queryKey: oe,
        queryFn: V,
        enabled: H,
        gcTime: 0,
        placeholderData: U,
        staleTime: 0,
      }),
      (t[40] = oe),
      (t[41] = V),
      (t[42] = H),
      (t[43] = U),
      (t[44] = W))
    : (W = t[44]);
  let { data: se, refetch: ce } = Ae(W),
    le = !N,
    ue = N
      ? `translate-x-0 scale-100 overflow-visible opacity-100 motion-safe:delay-300`
      : `pointer-events-none translate-x-1 scale-90 overflow-hidden opacity-0`,
    de;
  t[45] === ue
    ? (de = t[46])
    : ((de = b(
        `ease-basic origin-center transition-[opacity,transform] duration-relaxed will-change-transform empty:hidden motion-reduce:transition-none`,
        ue,
      )),
      (t[45] = ue),
      (t[46] = de));
  let pe;
  t[47] === d ? (pe = t[48]) : ((pe = () => d(!1)), (t[47] = d), (t[48] = pe));
  let G;
  t[49] !== n ||
  t[50] !== P ||
  t[51] !== c ||
  t[52] !== r ||
  t[53] !== i ||
  t[54] !== re ||
  t[55] !== se ||
  t[56] !== o ||
  t[57] !== M ||
  t[58] !== N ||
  t[59] !== l ||
  t[60] !== d ||
  t[61] !== p ||
  t[62] !== m ||
  t[63] !== h ||
  t[64] !== g ||
  t[65] !== _ ||
  t[66] !== D ||
  t[67] !== ee ||
  t[68] !== ce ||
  t[69] !== A ||
  t[70] !== y ||
  t[71] !== x ||
  t[72] !== S ||
  t[73] !== w?.annotations ||
  t[74] !== w?.webMcp ||
  t[75] !== T ||
  t[76] !== C
    ? ((G =
        N &&
        (0, Or.jsx)(fe.div, {
          animate: { opacity: 1, transform: `translateX(0) scale(1)` },
          className: `origin-center will-change-transform`,
          exit: {
            opacity: 0,
            transform: `translateX(var(--spacing)) scale(0.9)`,
            transition: y ? { duration: 0 } : u,
          },
          initial: !y && {
            opacity: 0,
            transform: `translateX(var(--spacing)) scale(0.9)`,
          },
          transition: y ? { duration: 0 } : { ...u, delay: u.duration },
          children: (0, Or.jsx)(
            wr,
            {
              animateArrival: A,
              annotationPreviewKey: `${r}:${n}:${i}`,
              inspectorData: c && w?.webMcp === `available` ? se : void 0,
              isPending: M,
              lastToolCall: c && o ? l : null,
              onOpenChange: d,
              onOpenHelp: p,
              onOpenSources: m,
              onRecordAction: h,
              onSiteAnnotationFeaturesEnabledChange: g,
              onAnnotationPreviewChange: P ? re : void 0,
              open: _,
              prefersReducedMotion: D,
              refreshInspectorData: () => {
                ce();
              },
              siteAnnotationFeatures:
                w?.annotations === `available` ? x : void 0,
              siteAnnotationFeaturesEnabled: S,
              siteToolsHelpUrl: T,
              recentToolCallCount: ee,
              sourcesConversationId: c ? C : void 0,
            },
            `${r}:${n}`,
          ),
        })),
      (t[49] = n),
      (t[50] = P),
      (t[51] = c),
      (t[52] = r),
      (t[53] = i),
      (t[54] = re),
      (t[55] = se),
      (t[56] = o),
      (t[57] = M),
      (t[58] = N),
      (t[59] = l),
      (t[60] = d),
      (t[61] = p),
      (t[62] = m),
      (t[63] = h),
      (t[64] = g),
      (t[65] = _),
      (t[66] = D),
      (t[67] = ee),
      (t[68] = ce),
      (t[69] = A),
      (t[70] = y),
      (t[71] = x),
      (t[72] = S),
      (t[73] = w?.annotations),
      (t[74] = w?.webMcp),
      (t[75] = T),
      (t[76] = C),
      (t[77] = G))
    : (G = t[77]);
  let K;
  t[78] !== pe || t[79] !== G
    ? ((K = (0, Or.jsx)(f, { initial: !1, onExitComplete: pe, children: G })),
      (t[78] = pe),
      (t[79] = G),
      (t[80] = K))
    : (K = t[80]);
  let me;
  return (
    t[81] !== le || t[82] !== de || t[83] !== K
      ? ((me = (0, Or.jsx)(`div`, {
          "aria-hidden": le,
          className: de,
          children: K,
        })),
        (t[81] = le),
        (t[82] = de),
        (t[83] = K),
        (t[84] = me))
      : (me = t[84]),
    me
  );
}
function Sr() {}
function Cr() {}
function wr(e) {
  let t = (0, Er.c)(64),
    {
      animateArrival: n,
      annotationPreviewKey: r,
      inspectorData: i,
      isPending: a,
      lastToolCall: o,
      onOpenChange: s,
      onOpenHelp: c,
      onOpenSources: l,
      onRecordAction: d,
      onSiteAnnotationFeaturesEnabledChange: f,
      onAnnotationPreviewChange: p,
      open: m,
      prefersReducedMotion: h,
      refreshInspectorData: g,
      siteAnnotationFeatures: _,
      siteAnnotationFeaturesEnabled: v,
      siteToolsHelpUrl: y,
      recentToolCallCount: x,
      sourcesConversationId: S,
    } = e,
    C = se(),
    w = o != null,
    T;
  t[0] === w
    ? (T = t[1])
    : ((T = { isActive: w, minimumDurationPending: w }),
      (t[0] = w),
      (t[1] = T));
  let [E, D] = (0, Dr.useState)(T);
  E.isActive !== w &&
    D({ isActive: w, minimumDurationPending: E.minimumDurationPending || w });
  let te, O;
  (t[2] === E.minimumDurationPending
    ? ((te = t[3]), (O = t[4]))
    : ((te = () => {
        if (!E.minimumDurationPending) return;
        let e = setTimeout(() => {
          D(Tr);
        }, kr);
        return () => clearTimeout(e);
      }),
      (O = [E.minimumDurationPending]),
      (t[2] = E.minimumDurationPending),
      (t[3] = te),
      (t[4] = O)),
    (0, Dr.useEffect)(te, O));
  let j = w || E.minimumDurationPending,
    M;
  t[5] === C
    ? (M = t[6])
    : ((M = C.formatMessage({
        id: `thread.browser.webMcpTools`,
        defaultMessage: `Site tools`,
        description: `Accessible label for the browser toolbar button that opens the current page's site tools and annotation features`,
      })),
      (t[5] = C),
      (t[6] = M));
  let N = M,
    P = j && !h,
    ne = h ? 0 : u.duration * 1.5,
    re;
  t[7] === ne
    ? (re = t[8])
    : ((re = { ...u, duration: ne }), (t[7] = ne), (t[8] = re));
  let F = re,
    I;
  t[9] !== s || t[10] !== d
    ? ((I = (e) => {
        (e && d(k.CODEX_BROWSER_INTERACTIONS_SITE_TOOLS_ACTION_MENU_OPENED),
          s(e));
      }),
      (t[9] = s),
      (t[10] = d),
      (t[11] = I))
    : (I = t[11]);
  let ie = m && `before:bg-text/5`,
    L = j ? `text-info` : `text-default`,
    ae;
  t[12] !== ie || t[13] !== L
    ? ((ae = b(
        `relative flex size-7 cursor-interaction items-center justify-center overflow-hidden rounded-md ps-1.5 outline-none before:pointer-events-none before:absolute before:inset-y-1 before:end-px before:w-5 before:rounded-sm before:transition-[background-color] hover:before:bg-text/5 focus-visible:before:bg-text/5 focus-visible:before:ring-2 focus-visible:before:ring-ring focus-visible:before:ring-inset disabled:opacity-100 motion-reduce:before:transition-none`,
        ie,
        L,
        `disabled:text-codex-description`,
      )),
      (t[12] = ie),
      (t[13] = L),
      (t[14] = ae))
    : (ae = t[14]);
  let R = n && er.ArrivalPulse,
    z;
  t[15] === R
    ? (z = t[16])
    : ((z = b(`relative inline-flex`, R)), (t[15] = R), (t[16] = z));
  let B;
  t[17] === P
    ? (B = t[18])
    : ((B = P ? [1, 0.45, 1] : 1), (t[17] = P), (t[18] = B));
  let oe;
  t[19] === B
    ? (oe = t[20])
    : ((oe = { opacity: B }), (t[19] = B), (t[20] = oe));
  let V;
  t[21] !== F || t[22] !== P
    ? ((V = P
        ? { delay: F.duration, duration: 1, ease: `easeInOut`, repeat: 1 / 0 }
        : F),
      (t[21] = F),
      (t[22] = P),
      (t[23] = V))
    : (V = t[23]);
  let H = j && `activity-glow`,
    U;
  t[24] === H ? (U = t[25]) : ((U = b(H)), (t[24] = H), (t[25] = U));
  let W;
  t[26] === U
    ? (W = t[27])
    : ((W = (0, Or.jsx)(ee, { className: U, "aria-hidden": !0, asset: be })),
      (t[26] = U),
      (t[27] = W));
  let ce;
  t[28] !== oe || t[29] !== V || t[30] !== W
    ? ((ce = (0, Or.jsx)(fe.span, {
        animate: oe,
        className: `inline-flex`,
        transition: V,
        children: W,
      })),
      (t[28] = oe),
      (t[29] = V),
      (t[30] = W),
      (t[31] = ce))
    : (ce = t[31]);
  let le;
  t[32] !== z || t[33] !== ce
    ? ((le = (0, Or.jsx)(`span`, { className: z, children: ce })),
      (t[32] = z),
      (t[33] = ce),
      (t[34] = le))
    : (le = t[34]);
  let ue;
  t[35] !== a || t[36] !== N || t[37] !== ae || t[38] !== le
    ? ((ue = (0, Or.jsx)(`button`, {
        type: `button`,
        "aria-label": N,
        className: ae,
        "data-browser-sidebar-skip-address-commit": `true`,
        disabled: a,
        children: le,
      })),
      (t[35] = a),
      (t[36] = N),
      (t[37] = ae),
      (t[38] = le),
      (t[39] = ue))
    : (ue = t[39]);
  let de;
  t[40] !== N || t[41] !== m || t[42] !== ue
    ? ((de = (0, Or.jsx)(Ce, {
        asChild: !0,
        children: (0, Or.jsx)(_e, {
          tooltipContent: N,
          side: `bottom`,
          triggerPopupOpen: m,
          children: ue,
        }),
      })),
      (t[40] = N),
      (t[41] = m),
      (t[42] = ue),
      (t[43] = de))
    : (de = t[43]);
  let pe;
  t[44] !== r ||
  t[45] !== i?.tools ||
  t[46] !== a ||
  t[47] !== p ||
  t[48] !== c ||
  t[49] !== l ||
  t[50] !== d ||
  t[51] !== f ||
  t[52] !== x ||
  t[53] !== g ||
  t[54] !== _ ||
  t[55] !== v ||
  t[56] !== y ||
  t[57] !== S
    ? ((pe = a
        ? null
        : (0, Or.jsxs)(ot, {
            align: `end`,
            className: `select-none no-drag`,
            sideOffset: 1,
            style: {
              maxHeight: `calc(min(var(--radix-popover-content-available-height), 100vh - 16px) / var(--codex-window-zoom, 1))`,
            },
            children: [
              (0, Or.jsxs)(`div`, {
                className: `shrink-0 px-2 py-1 select-none`,
                children: [
                  (0, Or.jsx)(`span`, {
                    className: `truncate text-sm font-medium`,
                    children: (0, Or.jsx)(A, {
                      id: `thread.browser.webMcpTools.siteToolsHeading`,
                      defaultMessage: `Site tools`,
                      description: `Heading for the menu of site tools and annotation features provided by the current browser site`,
                    }),
                  }),
                  (0, Or.jsx)(`p`, {
                    className: `mt-2 text-xs text-codex-description`,
                    children: (0, Or.jsx)(A, {
                      id: `thread.browser.webMcpTools.siteToolsDescriptionWithLearnMore`,
                      defaultMessage: `Site tools help you and ChatGPT use this website to complete tasks more accurately and with fewer steps. <learnMore>Learn more</learnMore>`,
                      description: `Explanation of site tools and annotation features followed by a link to documentation about site tools`,
                      values: {
                        learnMore: (e) =>
                          (0, Or.jsx)(`a`, {
                            className: `cursor-interaction text-info underline underline-offset-2`,
                            href: y,
                            rel: `noreferrer`,
                            target: `_blank`,
                            onClick: (e) => {
                              (d(
                                k.CODEX_BROWSER_INTERACTIONS_SITE_TOOLS_ACTION_LEARN_MORE_CLICKED,
                              ),
                                c(e, y));
                            },
                            children: e,
                          }),
                      },
                    }),
                  }),
                ],
              }),
              (0, Or.jsx)(q.Separator, {}),
              (0, Or.jsx)(cr, { refreshInspectorData: g, tools: i?.tools }),
              _ != null &&
                _.length > 0 &&
                (0, Or.jsxs)(Or.Fragment, {
                  children: [
                    i?.tools == null ? null : (0, Or.jsx)(q.Separator, {}),
                    (0, Or.jsx)(In, {
                      enabled: v,
                      features: _,
                      onEnabledChange: f,
                      onPreviewChange: p,
                      previewKey: r,
                    }),
                  ],
                }),
              (0, Or.jsx)(_r, {
                onOpenSources: l,
                onRecordAction: d,
                recentToolCallCount: x,
                sourcesConversationId: S,
              }),
            ],
          })),
      (t[44] = r),
      (t[45] = i?.tools),
      (t[46] = a),
      (t[47] = p),
      (t[48] = c),
      (t[49] = l),
      (t[50] = d),
      (t[51] = f),
      (t[52] = x),
      (t[53] = g),
      (t[54] = _),
      (t[55] = v),
      (t[56] = y),
      (t[57] = S),
      (t[58] = pe))
    : (pe = t[58]);
  let G;
  return (
    t[59] !== m || t[60] !== de || t[61] !== pe || t[62] !== I
      ? ((G = (0, Or.jsxs)(lt, {
          open: m,
          onOpenChange: I,
          children: [de, pe],
        })),
        (t[59] = m),
        (t[60] = de),
        (t[61] = pe),
        (t[62] = I),
        (t[63] = G))
      : (G = t[63]),
    G
  );
}
function Tr(e) {
  return { ...e, minimumDurationPending: !1 };
}
var Er, Dr, Or, kr;
function Ar() {
  return (Ar = e(() => {
    ((Er = st()),
      L(),
      ve(),
      dt(),
      K(),
      P(),
      St(),
      Me(),
      (Dr = De()),
      N(),
      tt(),
      H(),
      $e(),
      R(),
      C(),
      Gn(),
      gr(),
      br(),
      tr(),
      (Or = J()),
      (kr = 3e3));
  }))();
}
function jr(e) {
  Kr === e && (zr(), (Kr = null), (qr = 0), (Xr = 0), Wr.clear(), Br());
}
function Mr() {
  return Kr;
}
function Nr(e, t) {
  Kr === e &&
    (Wr.add(t), Jr != null && ((Xr = Math.max(0, qr - Date.now())), zr()));
}
function Pr(e, t) {
  Kr === e && (Wr.delete(t), Wr.size === 0 && Jr == null && Rr(e, Xr));
}
function Fr(e) {
  return (
    Ur.add(e),
    () => {
      Ur.delete(e);
    }
  );
}
function Ir() {
  let e = h();
  if (
    e == null ||
    e.sequence === Yr ||
    ((Yr = e.sequence),
    !Lr(e) ||
      !e.userInitiated ||
      e.browserTabId == null ||
      e.conversationId == null)
  )
    return;
  let t = Date.now();
  Kr != null ||
    t < Gr ||
    (Wr.clear(),
    zr(),
    (Kr = e),
    (Gr = t + Hr),
    (Xr = Vr),
    Wr.size === 0 && Rr(e, Xr),
    Br());
}
function Lr(e) {
  return e.status === `complete` || e.status === `failed`;
}
function Rr(e, t) {
  ((qr = Date.now() + t),
    (Jr = setTimeout(() => {
      ((Jr = null), jr(e));
    }, t)));
}
function zr() {
  Jr != null && (clearTimeout(Jr), (Jr = null));
}
function Br() {
  for (let e of Ur) e();
}
var Vr, Hr, Ur, Wr, Gr, Kr, qr, Jr, Yr, Xr;
function Zr() {
  return (Zr = e(() => {
    (D(),
      (Vr = 5e3),
      (Hr = 15e3),
      (Ur = new Set()),
      (Wr = new Set()),
      (Gr = 0),
      (Kr = null),
      (qr = 0),
      (Jr = null),
      (Yr = null),
      (Xr = Vr),
      U(Ir));
  }))();
}
function Qr(e) {
  let t = (0, ei.c)(47),
    {
      download: n,
      downloadsService: r,
      event: i,
      onDismiss: a,
      onError: o,
      onViewDownloads: s,
    } = e,
    c = se(),
    [l, u] = (0, ti.useState)(null),
    d = i.status === `complete` && (n?.status !== `complete` || n.fileExists),
    f;
  t[0] !== i.filename || t[1] !== i.status || t[2] !== c
    ? ((f =
        i.status === `complete`
          ? c.formatMessage(
              {
                id: `downloads.peek.completeLabel`,
                defaultMessage: `Download complete: {filename}`,
                description: `Accessible label for the completed download peek`,
              },
              { filename: i.filename },
            )
          : c.formatMessage(
              {
                id: `downloads.peek.failedLabel`,
                defaultMessage: `Download failed: {filename}`,
                description: `Accessible label for the failed download peek`,
              },
              { filename: i.filename },
            )),
      (t[0] = i.filename),
      (t[1] = i.status),
      (t[2] = c),
      (t[3] = f))
    : (f = t[3]);
  let p = f,
    m;
  t[4] !== c || t[5] !== a || t[6] !== o
    ? ((m = async (e, t) => {
        u(e);
        try {
          if ((await t()).ok) {
            (u(null), a());
            return;
          }
        } catch {}
        (u(null),
          o(
            e === `open`
              ? c.formatMessage({
                  id: `downloads.peek.openError`,
                  defaultMessage: `Unable to open the downloaded file`,
                  description: `Error shown when a completed download cannot be opened`,
                })
              : c.formatMessage({
                  id: `downloads.peek.showInFolderError`,
                  defaultMessage: `Unable to show the downloaded file in its folder`,
                  description: `Error shown when a completed download cannot be revealed`,
                }),
            `downloadAttentionPeek.runAction`,
          ));
      }),
      (t[4] = c),
      (t[5] = a),
      (t[6] = o),
      (t[7] = m))
    : (m = t[7]);
  let h = m,
    g;
  t[8] === i
    ? (g = t[9])
    : ((g = (e) => {
        (e.relatedTarget instanceof Node &&
          e.currentTarget.contains(e.relatedTarget)) ||
          Pr(i, `focus`);
      }),
      (t[8] = i),
      (t[9] = g));
  let _ = g,
    v,
    y;
  (t[10] === i
    ? ((v = t[11]), (y = t[12]))
    : ((v = () => () => {
        (Pr(i, `focus`), Pr(i, `pointer`));
      }),
      (y = [i]),
      (t[10] = i),
      (t[11] = v),
      (t[12] = y)),
    (0, ti.useEffect)(v, y));
  let b;
  t[13] === i
    ? (b = t[14])
    : ((b = () => {
        Nr(i, `focus`);
      }),
      (t[13] = i),
      (t[14] = b));
  let x, S;
  t[15] === i
    ? ((x = t[16]), (S = t[17]))
    : ((x = () => {
        Nr(i, `pointer`);
      }),
      (S = () => {
        Pr(i, `pointer`);
      }),
      (t[15] = i),
      (t[16] = x),
      (t[17] = S));
  let C;
  t[18] === i.status
    ? (C = t[19])
    : ((C =
        i.status === `complete`
          ? (0, ni.jsx)(qe, { className: `icon-sm shrink-0 text-chart-green` })
          : (0, ni.jsx)(W, { className: `icon-sm shrink-0 text-danger` })),
      (t[18] = i.status),
      (t[19] = C));
  let w;
  t[20] === i.status
    ? (w = t[21])
    : ((w = (0, ni.jsx)(`div`, {
        className: `text-sm font-medium`,
        children:
          i.status === `complete`
            ? (0, ni.jsx)(A, {
                id: `downloads.peek.completeTitle`,
                defaultMessage: `Download complete`,
                description: `Title for the completed download peek`,
              })
            : (0, ni.jsx)(A, {
                id: `downloads.peek.failedTitle`,
                defaultMessage: `Download failed`,
                description: `Title for the failed download peek`,
              }),
      })),
      (t[20] = i.status),
      (t[21] = w));
  let T;
  t[22] === i.filename
    ? (T = t[23])
    : ((T = (0, ni.jsx)(`div`, {
        className: `truncate text-xs text-tertiary`,
        children: i.filename,
      })),
      (t[22] = i.filename),
      (t[23] = T));
  let E;
  t[24] !== w || t[25] !== T
    ? ((E = (0, ni.jsxs)(`div`, {
        className: `min-w-0 flex-1`,
        children: [w, T],
      })),
      (t[24] = w),
      (t[25] = T),
      (t[26] = E))
    : (E = t[26]);
  let ee;
  t[27] !== E || t[28] !== C
    ? ((ee = (0, ni.jsxs)(`div`, {
        className: `flex items-start gap-2`,
        children: [C, E],
      })),
      (t[27] = E),
      (t[28] = C),
      (t[29] = ee))
    : (ee = t[29]);
  let D;
  t[30] !== d ||
  t[31] !== r ||
  t[32] !== i.id ||
  t[33] !== s ||
  t[34] !== l ||
  t[35] !== h
    ? ((D = (0, ni.jsx)(`div`, {
        className: `mt-2 flex justify-end gap-1`,
        children: d
          ? (0, ni.jsxs)(ni.Fragment, {
              children: [
                (0, ni.jsx)(te, {
                  color: `secondary`,
                  disabled: l != null,
                  loading: l === `show-in-folder`,
                  onClick: () => {
                    h(`show-in-folder`, () => r.showInFolder({ id: i.id }));
                  },
                  children: (0, ni.jsx)(A, {
                    id: `downloads.peek.showInFolder`,
                    defaultMessage: `Show in folder`,
                    description: `Button that reveals a completed download`,
                  }),
                }),
                (0, ni.jsx)(te, {
                  disabled: l != null,
                  loading: l === `open`,
                  onClick: () => {
                    h(`open`, () => r.open({ id: i.id }));
                  },
                  children: (0, ni.jsx)(A, {
                    id: `downloads.peek.open`,
                    defaultMessage: `Open`,
                    description: `Button that opens a completed download`,
                  }),
                }),
              ],
            })
          : (0, ni.jsx)(te, {
              onClick: s,
              children: (0, ni.jsx)(A, {
                id: `downloads.peek.viewDownloads`,
                defaultMessage: `View downloads`,
                description: `Button that opens the full downloads manager`,
              }),
            }),
      })),
      (t[30] = d),
      (t[31] = r),
      (t[32] = i.id),
      (t[33] = s),
      (t[34] = l),
      (t[35] = h),
      (t[36] = D))
    : (D = t[36]);
  let O;
  t[37] !== ee || t[38] !== D
    ? ((O = (0, ni.jsxs)(`div`, {
        className: `p-2 select-none`,
        children: [ee, D],
      })),
      (t[37] = ee),
      (t[38] = D),
      (t[39] = O))
    : (O = t[39]);
  let k;
  return (
    t[40] !== p ||
    t[41] !== _ ||
    t[42] !== O ||
    t[43] !== b ||
    t[44] !== x ||
    t[45] !== S
      ? ((k = (0, ni.jsx)(ot, {
          align: `end`,
          "aria-label": p,
          opaque: !0,
          onBlurCapture: _,
          onFocusCapture: b,
          onOpenAutoFocus: $r,
          onPointerEnter: x,
          onPointerLeave: S,
          children: O,
        })),
        (t[40] = p),
        (t[41] = _),
        (t[42] = O),
        (t[43] = b),
        (t[44] = x),
        (t[45] = S),
        (t[46] = k))
      : (k = t[46]),
    k
  );
}
function $r(e) {
  e.preventDefault();
}
var ei, ti, ni;
function ri() {
  return (ri = e(() => {
    ((ei = st()), (ti = De()), N(), F(), $e(), ft(), Dt(), Zr(), (ni = J()));
  }))();
}
function ii(e) {
  let t = !0,
    n = S(),
    r = n?.unacknowledgedIds ?? [],
    i = U(() => {
      let t = h();
      t == null ||
        (t.status !== `complete` && t.status !== `failed`) ||
        (ai(), e.acknowledge({ ids: [t.id] }).catch(() => void 0));
    });
  return (
    ai(),
    a(),
    () => {
      ((t = !1), i());
    }
  );
  async function a() {
    try {
      if ((r.length > 0 && (await e.acknowledge({ ids: r })), !t)) return;
      let i = await e.getSnapshot();
      if (!t) return;
      S() === n && I.stateChanged(i);
      let a = S()?.unacknowledgedIds ?? [];
      if (a.length === 0 || (await e.acknowledge({ ids: a }), !t)) return;
      let o = S();
      if (o != null) {
        let e = new Set(a),
          t = o.unacknowledgedIds.filter((t) => !e.has(t));
        if (t.length === o.unacknowledgedIds.length) return;
        I.stateChanged({ ...o, unacknowledgedIds: t });
      }
    } catch {}
  }
}
function ai() {
  let e = Mr();
  e != null && jr(e);
}
function oi() {
  return (oi = e(() => {
    (D(), Zr());
  }))();
}
function si(e) {
  if (e == null)
    return { activeCount: 0, attention: null, indicator: { kind: `idle` } };
  let t = e.downloads.filter((e) => di.has(e.status));
  return { activeCount: t.length, attention: ci(e), indicator: li(t) };
}
function ci(e) {
  let t = new Set(e.unacknowledgedIds),
    n = 0,
    r = 0;
  for (let i of e.downloads)
    t.has(i.id) &&
      (i.status === `failed` ? (r += 1) : i.status === `complete` && (n += 1));
  return r > 0
    ? { count: r, kind: `failure` }
    : n > 0
      ? { count: n, kind: `completion` }
      : null;
}
function li(e) {
  if (e.length === 0) return { kind: `idle` };
  let t = e.every((e) => e.status === `paused`),
    n = ui(e);
  return t
    ? { kind: `paused`, progressPercent: n }
    : n == null
      ? { kind: `indeterminate` }
      : { kind: `progress`, progressPercent: n };
}
function ui(e) {
  if (e.some((e) => e.totalBytes <= 0)) return null;
  let t = 0,
    n = 0;
  for (let r of e)
    ((t += Math.min(r.totalBytes, Math.max(0, r.receivedBytes))),
      (n += r.totalBytes));
  return Math.round((t / n) * 100);
}
var di;
function fi() {
  return (fi = e(() => {
    di = new Set([`started`, `in_progress`, `paused`]);
  }))();
}
function pi(e) {
  let t = (0, Si.c)(59),
    {
      floating: n,
      browserTabId: r,
      conversationId: i,
      defaultOpen: a,
      downloadsService: o,
      isVisible: s,
      onError: c,
      onOpenChange: l,
      open: u,
      platform: d,
      reducedMotion: f,
    } = e,
    p = n !== void 0 && n,
    m = a !== void 0 && a,
    h = hi(),
    g = vi(),
    _ = se(),
    [v, y] = (0, Ci.useState)(null),
    [b, x] = (0, Ci.useState)(m),
    [S, C] = (0, Ci.useState)(!1),
    w = u ?? b,
    T = h?.downloads,
    E,
    D,
    O;
  if (t[0] !== _ || t[1] !== h) {
    O = si(h);
    let e;
    (t[5] === _
      ? (e = t[6])
      : ((e = _.formatMessage({
          id: `downloads.popover.openFolder`,
          defaultMessage: `Open folder`,
          description: `Button that opens the system downloads folder`,
        })),
        (t[5] = _),
        (t[6] = e)),
      (E = e),
      (D = xi(_, O)),
      (t[0] = _),
      (t[1] = h),
      (t[2] = E),
      (t[3] = D),
      (t[4] = O));
  } else ((E = t[2]), (D = t[3]), (O = t[4]));
  let k = D,
    j = g?.browserTabId === r && g.conversationId === i ? g : null,
    M = j != null && s && !w,
    N;
  t[7] !== j?.id || t[8] !== h?.downloads
    ? ((N = h?.downloads.find((e) => e.id === j?.id) ?? null),
      (t[7] = j?.id),
      (t[8] = h?.downloads),
      (t[9] = N))
    : (N = t[9]);
  let P = N,
    ne;
  t[10] !== g || t[11] !== l
    ? ((ne = (e) => {
        (x(e), l?.(e), e && g != null && jr(g));
      }),
      (t[10] = g),
      (t[11] = l),
      (t[12] = ne))
    : (ne = t[12]);
  let re = ne,
    F,
    I;
  (t[13] !== o || t[14] !== s || t[15] !== w
    ? ((F = () => {
        if (w && s) return ii(o);
      }),
      (I = [o, s, w]),
      (t[13] = o),
      (t[14] = s),
      (t[15] = w),
      (t[16] = F),
      (t[17] = I))
    : ((F = t[16]), (I = t[17])),
    (0, Ci.useEffect)(F, I));
  let ie;
  t[18] !== o || t[19] !== _ || t[20] !== c
    ? ((ie = async () => {
        (C(!0),
          !(await (async () => {
            try {
              return (await o.showDownloadsFolder()).ok;
            } catch {
              return !1;
            }
          })().finally(() => {
            C(!1);
          })) &&
            c(
              _.formatMessage({
                id: `downloads.popover.openFolderError`,
                defaultMessage: `Unable to open the downloads folder`,
                description: `Error shown when the system downloads folder cannot be opened`,
              }),
              `downloads.popover.openFolderError`,
            ));
      }),
      (t[18] = o),
      (t[19] = _),
      (t[20] = c),
      (t[21] = ie))
    : (ie = t[21]);
  let L = ie,
    ae = w || j != null || (T?.length ?? 0) > 0,
    R;
  t[22] === j
    ? (R = t[23])
    : ((R = (e) => {
        !e && j != null && jr(j);
      }),
      (t[22] = j),
      (t[23] = R));
  let z;
  t[24] === v
    ? (z = t[25])
    : ((z = v == null ? null : (0, Z.jsx)(Ze, { virtualRef: { current: v } })),
      (t[24] = v),
      (t[25] = z));
  let B;
  t[26] !== o ||
  t[27] !== p ||
  t[28] !== S ||
  t[29] !== c ||
  t[30] !== w ||
  t[31] !== L ||
  t[32] !== E ||
  t[33] !== d ||
  t[34] !== f ||
  t[35] !== re ||
  t[36] !== ae ||
  t[37] !== h ||
  t[38] !== k ||
  t[39] !== O
    ? ((B = ae
        ? (0, Z.jsx)(`div`, {
            className: `origin-right scale-100 overflow-visible opacity-100 transition-[opacity,transform] duration-basic ease-basic motion-reduce:transition-none`,
            children: (0, Z.jsx)(Qe, {
              align: `end`,
              contentWidth: `panelWide`,
              surface: `opaque`,
              open: w,
              onOpenChange: re,
              triggerButton: (0, Z.jsx)(_e, {
                tooltipContent: k,
                children: (0, Z.jsx)(te, {
                  ref: y,
                  className: `relative`,
                  type: `button`,
                  color: `ghostActive`,
                  radius: p ? `full` : `default`,
                  size: `toolbar`,
                  uniform: !0,
                  "aria-label": k,
                  "data-browser-sidebar-skip-address-commit": `true`,
                  "data-state": w ? `open` : void 0,
                  children: (0, Z.jsx)(mi, { reducedMotion: f, state: O }),
                }),
              }),
              children: (0, Z.jsxs)(`div`, {
                className: `flex max-h-[480px] flex-col`,
                children: [
                  (0, Z.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-3 ps-2 pe-[calc(var(--spacing-panel-header-inset)-var(--app-menu-gutter,var(--spacing)))] pt-[calc(var(--spacing-panel-header-inset)-var(--app-menu-gutter,var(--spacing)))]`,
                    children: [
                      (0, Z.jsx)(`div`, {
                        className: `min-w-0`,
                        children: (0, Z.jsx)(`div`, {
                          className: `text-base font-medium`,
                          children: (0, Z.jsx)(A, {
                            id: `downloads.popover.title`,
                            defaultMessage: `Downloads`,
                            description: `Title for the downloads popover`,
                          }),
                        }),
                      }),
                      (0, Z.jsx)(_e, {
                        tooltipContent: E,
                        children: (0, Z.jsx)(te, {
                          type: `button`,
                          color: `ghost`,
                          size: `toolbar`,
                          uniform: !0,
                          "aria-label": E,
                          loading: S,
                          onClick: () => {
                            L();
                          },
                          children: (0, Z.jsx)(ee, {
                            "aria-hidden": !1,
                            asset: Xe,
                          }),
                        }),
                      }),
                    ],
                  }),
                  (0, Z.jsx)(Mt, {
                    downloadsService: o,
                    onError: c,
                    platform: d,
                    reducedMotion: f,
                    snapshot: h,
                  }),
                ],
              }),
            }),
          })
        : null),
      (t[26] = o),
      (t[27] = p),
      (t[28] = S),
      (t[29] = c),
      (t[30] = w),
      (t[31] = L),
      (t[32] = E),
      (t[33] = d),
      (t[34] = f),
      (t[35] = re),
      (t[36] = ae),
      (t[37] = h),
      (t[38] = k),
      (t[39] = O),
      (t[40] = B))
    : (B = t[40]);
  let oe;
  t[41] !== P ||
  t[42] !== o ||
  t[43] !== c ||
  t[44] !== j ||
  t[45] !== re ||
  t[46] !== M
    ? ((oe = M
        ? (0, Z.jsx)(
            Qr,
            {
              download: P,
              downloadsService: o,
              event: j,
              onDismiss: () => {
                jr(j);
              },
              onError: c,
              onViewDownloads: () => {
                re(!0);
              },
            },
            `${j.id}:${j.sequence}`,
          )
        : null),
      (t[41] = P),
      (t[42] = o),
      (t[43] = c),
      (t[44] = j),
      (t[45] = re),
      (t[46] = M),
      (t[47] = oe))
    : (oe = t[47]);
  let V;
  t[48] !== M || t[49] !== z || t[50] !== B || t[51] !== oe || t[52] !== R
    ? ((V = (0, Z.jsxs)(lt, {
        open: M,
        onOpenChange: R,
        children: [z, B, oe],
      })),
      (t[48] = M),
      (t[49] = z),
      (t[50] = B),
      (t[51] = oe),
      (t[52] = R),
      (t[53] = V))
    : (V = t[53]);
  let H;
  t[54] === s
    ? (H = t[55])
    : ((H = s ? (0, Z.jsx)(yi, {}) : null), (t[54] = s), (t[55] = H));
  let U;
  return (
    t[56] !== V || t[57] !== H
      ? ((U = (0, Z.jsxs)(Z.Fragment, { children: [V, H] })),
        (t[56] = V),
        (t[57] = H),
        (t[58] = U))
      : (U = t[58]),
    U
  );
}
function mi(e) {
  let t = (0, Si.c)(11),
    { reducedMotion: n, state: r } = e,
    i = null;
  bb0: switch (r.indicator.kind) {
    case `idle`:
      break bb0;
    case `indeterminate`: {
      let e;
      (t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(m, { className: `icon-base text-chart-blue` })),
          (t[0] = e))
        : (e = t[0]),
        (i = e));
      break bb0;
    }
    case `paused`: {
      let e = r.indicator.progressPercent ?? 0,
        n;
      (t[1] === e
        ? (n = t[2])
        : ((n = (0, Z.jsx)(M, {
            className: `text-tertiary`,
            percent: e,
            reducedMotion: !0,
            size: 20,
            transitionDurationMs: 0,
          })),
          (t[1] = e),
          (t[2] = n)),
        (i = n));
      break bb0;
    }
    case `progress`: {
      let e;
      (t[3] !== n || t[4] !== r.indicator.progressPercent
        ? ((e = (0, Z.jsx)(M, {
            className: `text-chart-blue`,
            percent: r.indicator.progressPercent,
            reducedMotion: n,
            size: 20,
          })),
          (t[3] = n),
          (t[4] = r.indicator.progressPercent),
          (t[5] = e))
        : (e = t[5]),
        (i = e));
    }
  }
  let a =
      r.indicator.kind === `paused`
        ? `relative inline-flex size-5 items-center justify-center text-tertiary`
        : r.indicator.kind !== `idle` || r.attention != null
          ? `relative inline-flex size-5 items-center justify-center text-chart-blue`
          : `relative inline-flex size-5 items-center justify-center`,
    o;
  t[6] === i
    ? (o = t[7])
    : ((o =
        i == null
          ? (0, Z.jsx)(ee, { "aria-hidden": !1, asset: gt })
          : (0, Z.jsxs)(Z.Fragment, {
              children: [
                i,
                (0, Z.jsx)(c, { className: `icon-xs absolute rotate-180` }),
                (0, Z.jsx)(`span`, {
                  className: `absolute -bottom-1 h-0.5 w-3 rounded-full bg-current`,
                }),
              ],
            })),
      (t[6] = i),
      (t[7] = o));
  let s;
  return (
    t[8] !== a || t[9] !== o
      ? ((s = (0, Z.jsx)(`span`, {
          className: a,
          "aria-hidden": `true`,
          children: o,
        })),
        (t[8] = a),
        (t[9] = o),
        (t[10] = s))
      : (s = t[10]),
    s
  );
}
function hi() {
  return (0, Ci.useSyncExternalStore)(Et, S, S);
}
function gi() {
  let [e] = (0, Ci.useState)(_i),
    t = (0, Ci.useSyncExternalStore)(U, h, h);
  return t === e ? null : t;
}
function _i() {
  return h();
}
function vi() {
  return (0, Ci.useSyncExternalStore)(Fr, Mr, Mr);
}
function yi() {
  let e = (0, Si.c)(4),
    t = gi(),
    n;
  e[0] === t
    ? (n = e[1])
    : ((n =
        t == null
          ? null
          : (0, Z.jsx)(bi, { event: t }, `${t.id}:${t.sequence}`)),
      (e[0] = t),
      (e[1] = n));
  let r;
  return (
    e[2] === n
      ? (r = e[3])
      : ((r = (0, Z.jsx)(`span`, {
          className: `sr-only`,
          "aria-atomic": `true`,
          "aria-live": `polite`,
          role: `status`,
          children: n,
        })),
        (e[2] = n),
        (e[3] = r)),
    r
  );
}
function bi(e) {
  let t = (0, Si.c)(13),
    { event: n } = e;
  switch (n.status) {
    case `started`: {
      let e;
      return (
        t[0] === n.filename
          ? (e = t[1])
          : ((e = (0, Z.jsx)(A, {
              id: `downloads.lifecycle.started`,
              defaultMessage: `Downloading {filename}`,
              description: `Polite accessibility announcement when a download starts`,
              values: { filename: n.filename },
            })),
            (t[0] = n.filename),
            (t[1] = e)),
        e
      );
    }
    case `in_progress`: {
      let e;
      return (
        t[2] !== n.filename || t[3] !== n.previousStatus
          ? ((e =
              n.previousStatus === `paused`
                ? (0, Z.jsx)(A, {
                    id: `downloads.lifecycle.resumed`,
                    defaultMessage: `{filename} download resumed`,
                    description: `Polite accessibility announcement when a download resumes`,
                    values: { filename: n.filename },
                  })
                : null),
            (t[2] = n.filename),
            (t[3] = n.previousStatus),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `paused`: {
      let e;
      return (
        t[5] === n.filename
          ? (e = t[6])
          : ((e = (0, Z.jsx)(A, {
              id: `downloads.lifecycle.paused`,
              defaultMessage: `{filename} download paused`,
              description: `Polite accessibility announcement when a download is paused`,
              values: { filename: n.filename },
            })),
            (t[5] = n.filename),
            (t[6] = e)),
        e
      );
    }
    case `failed`: {
      let e;
      return (
        t[7] === n.filename
          ? (e = t[8])
          : ((e = (0, Z.jsx)(A, {
              id: `downloads.lifecycle.failed`,
              defaultMessage: `{filename} failed to download`,
              description: `Polite accessibility announcement when a download fails`,
              values: { filename: n.filename },
            })),
            (t[7] = n.filename),
            (t[8] = e)),
        e
      );
    }
    case `canceled`: {
      let e;
      return (
        t[9] === n.filename
          ? (e = t[10])
          : ((e = (0, Z.jsx)(A, {
              id: `downloads.lifecycle.canceled`,
              defaultMessage: `{filename} download canceled`,
              description: `Polite accessibility announcement when a download is canceled`,
              values: { filename: n.filename },
            })),
            (t[9] = n.filename),
            (t[10] = e)),
        e
      );
    }
    case `complete`: {
      let e;
      return (
        t[11] === n.filename
          ? (e = t[12])
          : ((e = (0, Z.jsx)(A, {
              id: `downloads.lifecycle.complete`,
              defaultMessage: `{filename} downloaded`,
              description: `Polite accessibility announcement when a download completes`,
              values: { filename: n.filename },
            })),
            (t[11] = n.filename),
            (t[12] = e)),
        e
      );
    }
  }
}
function xi(e, t) {
  let n;
  switch (t.indicator.kind) {
    case `idle`:
      n = e.formatMessage({
        id: `downloads.popover.title`,
        defaultMessage: `Downloads`,
        description: `Title for the downloads popover`,
      });
      break;
    case `indeterminate`:
      n = e.formatMessage(
        {
          id: `downloads.toolbar.activeIndeterminate`,
          defaultMessage: `Downloads, {count, plural, one {# active download} other {# active downloads}} in progress`,
          description: `Toolbar download button label when active downloads have unknown progress`,
        },
        { count: t.activeCount },
      );
      break;
    case `paused`:
      n = e.formatMessage(
        {
          id: `downloads.toolbar.paused`,
          defaultMessage: `Downloads, {count, plural, one {# download paused} other {# downloads paused}}`,
          description: `Toolbar download button label when all active downloads are paused`,
        },
        { count: t.activeCount },
      );
      break;
    case `progress`:
      n = e.formatMessage(
        {
          id: `downloads.toolbar.activeProgress`,
          defaultMessage: `Downloads, {count, plural, one {# active download} other {# active downloads}}, {progress}% complete`,
          description: `Toolbar download button label with aggregate download progress`,
        },
        { count: t.activeCount, progress: t.indicator.progressPercent },
      );
  }
  return t.attention?.kind === `failure`
    ? e.formatMessage(
        {
          id: `downloads.toolbar.failedAttention`,
          defaultMessage: `{label}, {count, plural, one {# failed download needs attention} other {# failed downloads need attention}}`,
          description: `Toolbar download button label when failed downloads need attention`,
        },
        { count: t.attention.count, label: n },
      )
    : t.attention?.kind === `completion`
      ? e.formatMessage(
          {
            id: `downloads.toolbar.completedAttention`,
            defaultMessage: `{label}, {count, plural, one {# completed download ready} other {# completed downloads ready}}`,
            description: `Toolbar download button label when completed downloads are unacknowledged`,
          },
          { count: t.attention.count, label: n },
        )
      : n;
}
var Si, Ci, Z;
function wi() {
  return (wi = e(() => {
    ((Si = st()),
      wt(),
      Re(),
      (Ci = De()),
      N(),
      F(),
      tt(),
      H(),
      $e(),
      He(),
      x(),
      R(),
      bt(),
      D(),
      ri(),
      Zr(),
      oi(),
      fi(),
      Nt(),
      (Z = J()));
  }))();
}
function Ti(e, t, n) {
  return {
    enabled: n,
    gcTime: 0,
    queryFn: async () =>
      (await e?.getExtensionActions(t)) ?? { status: `unsupported` },
    queryKey: ki(t),
    refetchOnMount: `always`,
    retry: !1,
    staleTime: 0,
  };
}
async function Ei({ service: e, intl: t, notifyError: n }, r, i) {
  let a = await Promise.resolve(
    e?.triggerExtensionAction(r) ?? `unsupported`,
  ).catch(() => `popup-failed`);
  return (
    a !== `triggered` &&
      n(
        a === `side-panel-unsupported`
          ? t.formatMessage(
              {
                id: `thread.browser.extensions.sidePanelUnsupported`,
                defaultMessage: `{name} uses an extension side panel that isn’t supported yet`,
                description: `Error shown when a browser extension tries to open a side panel that the in-app browser does not support`,
              },
              { name: i },
            )
          : t.formatMessage(
              {
                id: `thread.browser.extensions.openError`,
                defaultMessage: `Unable to open {name}`,
                description: `Error shown when an installed browser extension action or popup fails to open`,
              },
              { name: i },
            ),
        `state.triggerBrowserExtensionAction`,
      ),
    a
  );
}
async function Di(
  { service: e, queryClient: t, intl: n, notifyError: r },
  i,
  a,
) {
  let o = await Promise.resolve(
    e?.setExtensionPinned(i) ?? `unsupported`,
  ).catch(() => `invalid-target`);
  return (
    await t.invalidateQueries({ queryKey: ki(i) }),
    o !== `updated` &&
      o !== `unchanged` &&
      r(
        n.formatMessage(
          {
            id: `thread.browser.extensions.pinError`,
            defaultMessage: `Unable to update the pinned state of {name}`,
            description: `Error shown when pinning or unpinning an installed browser extension fails`,
          },
          { name: a },
        ),
        `thread.browser.extensions.pinError`,
      ),
    o
  );
}
async function Oi(
  { service: e, queryClient: t, intl: n, notifyError: r },
  i,
  a,
) {
  let o = await Promise.resolve(
    e?.showExtensionActionContextMenu(i) ?? `unsupported`,
  ).catch(() => `menu-failed`);
  return (
    t.invalidateQueries({ queryKey: ki(i) }),
    o !== `closed` &&
      r(
        n.formatMessage(
          {
            id: `thread.browser.extensions.menuError`,
            defaultMessage: `Unable to open the menu for {name}`,
            description: `Error shown when the native menu for an installed browser extension fails to open`,
          },
          { name: a },
        ),
        `thread.browser.extensions.menuError`,
      ),
    o
  );
}
function ki(e) {
  return [`browser-extension-actions`, e.conversationId, e.browserTabId];
}
function Ai(e) {
  if (e != null)
    try {
      var t = rt();
      (t.u(e.unsubscribe()), e[Symbol.dispose]());
    } catch (e) {
      t.e = e;
    } finally {
      t.d();
    }
}
var ji;
function Mi() {
  return (Mi = e(() => {
    (Pt(),
      (ji = class {
        service;
        options;
        queryClient;
        subscribeToAttachment;
        snapshot = { popupActionId: null, ready: !1 };
        listeners = new Set();
        currentAttempt = null;
        subscription = null;
        unsubscribeAttachment = null;
        constructor(e, t, n, r) {
          ((this.service = e),
            (this.options = t),
            (this.queryClient = n),
            (this.subscribeToAttachment = r));
        }
        getSnapshot = () => this.snapshot;
        subscribeToProfile = (e) => {
          let t = Ft.subscribe(e);
          return (Ft.initialize(this.service), t);
        };
        subscribe = (e) => (
          this.listeners.add(e),
          this.listeners.size === 1 &&
            ((this.unsubscribeAttachment = this.subscribeToAttachment(() => {
              (this.queryClient.cancelQueries({
                exact: !0,
                queryKey: ki(this.options),
              }),
                this.reconnect());
            })),
            this.reconnect()),
          () => {
            (this.listeners.delete(e),
              this.listeners.size === 0 &&
                ((this.currentAttempt = null),
                this.unsubscribeAttachment?.(),
                (this.unsubscribeAttachment = null),
                Ai(this.subscription),
                (this.subscription = null),
                (this.snapshot = { popupActionId: null, ready: !1 })));
          }
        );
        reconnect() {
          Ft.retry(this.service);
          let e = {};
          ((this.currentAttempt = e),
            Ai(this.subscription),
            (this.subscription = null),
            this.update({ popupActionId: null, ready: !1 }),
            Promise.resolve(
              this.service.subscribeExtensionActionEvents(this.options, (t) => {
                this.currentAttempt === e &&
                  (t.type === `changed`
                    ? this.snapshot.ready &&
                      this.queryClient.invalidateQueries({
                        queryKey: ki(this.options),
                      })
                    : t.type === `popup-opening` || t.type === `popup-opened`
                      ? this.update({
                          ...this.snapshot,
                          popupActionId: t.actionId,
                        })
                      : this.snapshot.popupActionId === t.actionId &&
                        this.update({ ...this.snapshot, popupActionId: null }));
              }),
            ).then(
              (t) => {
                if (this.currentAttempt !== e) {
                  Ai(t);
                  return;
                }
                ((this.subscription = t),
                  this.update({ ...this.snapshot, ready: !0 }),
                  this.queryClient.invalidateQueries({
                    exact: !0,
                    queryKey: ki(this.options),
                  }));
              },
              () => {
                this.currentAttempt === e &&
                  (this.update({ ...this.snapshot, ready: !0 }),
                  this.queryClient.invalidateQueries({
                    exact: !0,
                    queryKey: ki(this.options),
                  }));
              },
            ));
        }
        update(e) {
          if (
            e.popupActionId !== this.snapshot.popupActionId ||
            e.ready !== this.snapshot.ready
          ) {
            this.snapshot = e;
            for (let e of this.listeners) e();
          }
        }
      }));
  }))();
}
function Ni(e) {
  let t = (0, Pi.c)(12),
    { action: n, iconDataUrl: r, showBadge: i, size: a } = e,
    o = i !== void 0 && i,
    s = a === void 0 ? `toolbar` : a,
    [c, l] = (0, Fi.useState)(!1),
    u = s === `menu` ? `icon-xxs` : `icon-xs`,
    d;
  t[0] === u
    ? (d = t[1])
    : ((d = b(`relative inline-flex shrink-0`, u)), (t[0] = u), (t[1] = d));
  let f;
  t[2] !== c || t[3] !== r
    ? ((f =
        r == null || c
          ? (0, Ii.jsx)(Ge, {
              "aria-hidden": !0,
              className: `size-full`,
              "data-testid": `extension-action-fallback-icon`,
            })
          : (0, Ii.jsx)(`img`, {
              alt: ``,
              className: `size-full`,
              src: r,
              onError: () => l(!0),
            })),
      (t[2] = c),
      (t[3] = r),
      (t[4] = f))
    : (f = t[4]);
  let p;
  t[5] !== n || t[6] !== o
    ? ((p =
        o && n?.badgeText
          ? (0, Ii.jsx)(`span`, {
              "aria-hidden": !0,
              className: `absolute -right-1 -bottom-1 max-w-7 truncate rounded-sm bg-primary-solid px-0.5 text-xs leading-none font-medium text-primary-solid`,
              style: {
                backgroundColor: n.badgeBackgroundColor ?? void 0,
                color: n.badgeTextColor ?? void 0,
              },
              children: n.badgeText,
            })
          : null),
      (t[5] = n),
      (t[6] = o),
      (t[7] = p))
    : (p = t[7]);
  let m;
  return (
    t[8] !== d || t[9] !== f || t[10] !== p
      ? ((m = (0, Ii.jsxs)(`span`, { className: d, children: [f, p] })),
        (t[8] = d),
        (t[9] = f),
        (t[10] = p),
        (t[11] = m))
      : (m = t[11]),
    m
  );
}
var Pi, Fi, Ii;
function Li() {
  return (Li = e(() => {
    ((Pi = st()), K(), (Fi = De()), ut(), (Ii = J()));
  }))();
}
var Ri, zi;
function Bi() {
  return (Bi = e(() => {
    (De(),
      (Ri = J()),
      (zi = (e) =>
        (0, Ri.jsx)(`svg`, {
          fill: `none`,
          height: 16,
          viewBox: `0 0 16 16`,
          width: 16,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Ri.jsx)(`path`, {
            clipRule: `evenodd`,
            d: `m8.69891 2.27345c.61298-.91267 1.85279-1.0459 2.67379-.40625l.1582.13867.003.00196 2.4433 2.41504.002.00195c.4266.42674.5579.99703.499 1.50586-.0582.50163-.3073 1.00104-.7187 1.31836l-.0069.00586-.0078.00586-2.415 1.7246c-.1659.11864-.2814.29628-.3223.4961l-.5293 2.59084-.0029.0166-.0039.0156c-.1932.7147-.70508 1.2981-1.36526 1.5254-.68313.2349-1.44732.0609-2.04883-.585l-1.69336-1.6679-2.99316 2.9941c-.20505.2047-.53727.2049-.74219 0-.2047-.2049-.20464-.5372 0-.7422l2.98731-2.9883-1.59571-1.57125c-.58829-.57126-.78753-1.34848-.59179-2.04199.19649-.69522.77365-1.25029 1.60644-1.41309l2.48047-.57226c.19499-.04518.367-.16098.48145-.3252zm2.02639.4209c-.371-.28905-.90826-.20853-1.15822.16894l-.00684.01075-1.70215 2.44238c-.26325.37786-.65778.64527-1.10644.74902l-2.48047.57227-.01074.00195-.01074.00293c-.46996.08744-.72571.36997-.81055.66992-.07571.26809-.02825.59512.20312.88379l.11133.1211.00293.0039 4.03809 3.9756.00976.0098.00977.0107c.34353.3766.68604.4105.95117.3193.29254-.101.57406-.3851.68848-.7959l.52539-2.57028c.09401-.45959.35861-.86689.74021-1.13965l2.4024-1.71679c.1553-.12183.2834-.34601.3134-.6045.0292-.25251-.0393-.48226-.1962-.64062l-2.4415-2.41211z`,
            fill: `currentColor`,
            fillRule: `evenodd`,
          }),
        })));
  }))();
}
var Vi, Hi;
function Ui() {
  return (Ui = e(() => {
    (De(),
      (Vi = J()),
      (Hi = (e) =>
        (0, Vi.jsx)(`svg`, {
          fill: `none`,
          height: 16,
          viewBox: `0 0 16 16`,
          width: 16,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Vi.jsx)(`path`, {
            d: `m8.69891 2.27336c.61298-.91267 1.85279-1.04591 2.67379-.40625l.1582.13867.003.00195 2.4433 2.41504.002.00195c.4266.42675.5579.99704.499 1.50586-.0582.50163-.3073 1.00104-.7187 1.31836l-.0069.00586-.0078.00586-2.415 1.72461c-.1659.11864-.2814.29628-.3223.49609l-.5293 2.59084-.0029.0166-.0039.0156c-.1932.7147-.70508 1.2981-1.36526 1.5254-.68313.2349-1.44732.0609-2.04883-.585l-1.69336-1.6679-2.99316 2.9941c-.20505.2047-.53727.2049-.74219 0-.2047-.2049-.20464-.5372 0-.7422l2.98731-2.9883-1.59571-1.57125c-.58829-.57126-.78754-1.34847-.59179-2.04199.19649-.69522.77364-1.25029 1.60644-1.41308l2.48047-.57227c.19499-.04517.367-.16097.48145-.3252z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function Wi(e) {
  let t = (0, qi.c)(15),
    {
      disabled: n,
      items: r,
      label: i,
      onOpenChange: a,
      onSelect: s,
      open: c,
    } = e,
    l = (0, Ji.useRef)(!1),
    u = (0, Ji.useRef)(!1),
    d,
    f,
    p,
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = () => {
        l.current = !0;
      }),
      (f = (e) => {
        (e.key === `Enter` || e.key === ` `) && (u.current = !0);
      }),
      (p = () => {
        u.current = !1;
      }),
      (m = (e) => {
        (l.current || e.preventDefault(), (l.current = !1), (u.current = !1));
      }),
      (t[0] = d),
      (t[1] = f),
      (t[2] = p),
      (t[3] = m))
    : ((d = t[0]), (f = t[1]), (p = t[2]), (m = t[3]));
  let h;
  t[4] !== n || t[5] !== i
    ? ((h = (0, Yi.jsx)(o, {
        className: `relative`,
        variant: `transparent`,
        disabled: n,
        iconClassName: `rotate-90`,
        label: i,
        size: `xs`,
      })),
      (t[4] = n),
      (t[5] = i),
      (t[6] = h))
    : (h = t[6]);
  let g;
  t[7] !== r || t[8] !== s
    ? ((g =
        r == null
          ? null
          : (0, Yi.jsx)(Gi, {
              items: r,
              onSelect: (e) => {
                ((l.current = u.current), s(e));
              },
            })),
      (t[7] = r),
      (t[8] = s),
      (t[9] = g))
    : (g = t[9]);
  let _;
  return (
    t[10] !== a || t[11] !== c || t[12] !== h || t[13] !== g
      ? ((_ = (0, Yi.jsx)(Qe, {
          align: `end`,
          contentWidth: `menu`,
          open: c,
          onOpenChange: a,
          onEscapeKeyDown: d,
          onContentKeyDownCapture: f,
          onContentPointerDownCapture: p,
          onCloseAutoFocus: m,
          triggerButton: h,
          children: g,
        })),
        (t[10] = a),
        (t[11] = c),
        (t[12] = h),
        (t[13] = g),
        (t[14] = _))
      : (_ = t[14]),
    _
  );
}
function Gi(e) {
  let t = (0, qi.c)(3),
    { items: n, onSelect: r } = e,
    i;
  if (t[0] !== n || t[1] !== r) {
    let e = [];
    for (let t of n) {
      let n = e.at(-1);
      t.type === `radio`
        ? Array.isArray(n) && n[0]?.groupId === t.groupId
          ? n.push(t)
          : e.push([t])
        : e.push(t);
    }
    ((i = (0, Yi.jsx)(Yi.Fragment, {
      children: e.map((e, t) => {
        if (Array.isArray(e))
          return (0, Yi.jsx)(
            q.RadioGroup,
            {
              value: e.find(Ki)?.commandId,
              children: e.map((e) =>
                (0, Yi.jsx)(
                  q.RadioItem,
                  {
                    disabled: !e.enabled || !e.actionable,
                    value: e.commandId,
                    onSelect: (t) => {
                      (t.preventDefault(), r(e.commandId));
                    },
                    children: e.label,
                  },
                  e.commandId,
                ),
              ),
            },
            e[0]?.commandId,
          );
        if (e.type === `separator`)
          return (0, Yi.jsx)(q.Separator, {}, `separator-${t}`);
        if (e.type === `submenu` || e.type === `actionable-submenu`) {
          let t = e.type === `actionable-submenu` && e.actionable;
          return (0, Yi.jsxs)(
            Ji.Fragment,
            {
              children: [
                t
                  ? (0, Yi.jsx)(q.Item, {
                      disabled: !e.enabled,
                      onSelect: (t) => {
                        (t.preventDefault(), r(e.commandId));
                      },
                      children: e.label,
                    })
                  : null,
                (0, Yi.jsx)(q.FlyoutSubmenuItem, {
                  disabled: !e.enabled,
                  label: t
                    ? (0, Yi.jsx)(A, {
                        id: `browser.extensionMenu.commandOptions`,
                        defaultMessage: `More options for {command}`,
                        description: `Submenu entry next to an extension command that can also be run directly. Opens that command's child menu.`,
                        values: { command: e.label },
                      })
                    : e.label,
                  children: (0, Yi.jsx)(Gi, {
                    items: e.submenu ?? [],
                    onSelect: r,
                  }),
                }),
              ],
            },
            e.commandId,
          );
        }
        return e.type === `checkbox`
          ? (0, Yi.jsx)(
              q.CheckboxItem,
              {
                checked: e.checked,
                disabled: !e.enabled || !e.actionable,
                onSelect: () => r(e.commandId),
                children: e.label,
              },
              e.commandId,
            )
          : (0, Yi.jsx)(
              q.Item,
              {
                disabled: !e.enabled || !e.actionable,
                onSelect: (t) => {
                  (t.preventDefault(), r(e.commandId));
                },
                children: e.label,
              },
              e.commandId,
            );
      }),
    })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i));
  } else i = t[2];
  return i;
}
function Ki(e) {
  return e.checked;
}
var qi, Ji, Yi;
function Xi() {
  return (Xi = e(() => {
    ((qi = st()), (Ji = De()), N(), tt(), Be(), (Yi = J()));
  }))();
}
function Zi(e) {
  let t = (0, na.c)(76),
    {
      action: n,
      actionDisabled: r,
      extension: i,
      menuOpen: a,
      menuOptions: o,
      menuService: s,
      onLaunch: c,
      onError: l,
      onMenuOpen: u,
      onMenuClose: d,
      onPin: f,
      onRefreshActions: p,
      supportsContextMenu: m,
      toolbar: h,
    } = e,
    g = se(),
    _ = (0, ra.useRef)(null),
    [v, y] = (0, ra.useState)(null),
    b,
    x;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = () => () => _.current?.close()), (x = []), (t[0] = b), (t[1] = x))
    : ((b = t[0]), (x = t[1])),
    (0, ra.useEffect)(b, x));
  let S;
  t[2] !== i.id ||
  t[3] !== i.name ||
  t[4] !== g ||
  t[5] !== o ||
  t[6] !== s ||
  t[7] !== l ||
  t[8] !== d ||
  t[9] !== u ||
  t[10] !== p
    ? ((S = () => {
        if (_.current != null) return;
        let e = !1,
          t = {
            extensionId: i.id,
            menuId: null,
            close: () => {
              _.current === t &&
                ((_.current = null),
                y(null),
                d(t),
                t.menuId != null &&
                  (s
                    ?.closeExtensionActionMenu({ ...o, menuId: t.menuId })
                    .catch(ta),
                  p()));
            },
            execute: (n) => {
              _.current !== t ||
                t.menuId == null ||
                e ||
                ((e = !0),
                Promise.resolve(
                  s?.executeExtensionActionMenuCommand({
                    ...o,
                    commandId: n,
                    menuId: t.menuId,
                  }) ?? !1,
                )
                  .catch(ea)
                  .then((e) => {
                    e ||
                      l(
                        g.formatMessage({
                          id: `thread.browser.extensions.commandError`,
                          defaultMessage: `Unable to use this extension menu action`,
                          description: `Error shown when a browser extension menu command fails or is no longer available`,
                        }),
                      );
                  })
                  .finally(t.close));
            },
          };
        u(t) &&
          ((_.current = t),
          Promise.resolve(
            s?.beginExtensionActionMenu(
              { ...o, actionId: i.id, source: `menu` },
              (e) => {
                let { menuId: n } = e;
                (t.menuId == null || t.menuId === n) && t.close();
              },
            ) ?? { status: `unsupported` },
          )
            .catch($i)
            .then((e) => {
              if (_.current !== t) {
                e.status === `opened` &&
                  s
                    ?.closeExtensionActionMenu({ ...o, menuId: e.menuId })
                    .catch(Qi);
                return;
              }
              if (e.status !== `opened`) {
                (l(
                  g.formatMessage(
                    {
                      id: `thread.browser.extensions.menuError`,
                      defaultMessage: `Unable to open the menu for {name}`,
                      description: `Error shown when the menu for an installed browser extension fails to open`,
                    },
                    { name: i.name },
                  ),
                ),
                  t.close());
                return;
              }
              ((t.menuId = e.menuId), y(e));
            }));
      }),
      (t[2] = i.id),
      (t[3] = i.name),
      (t[4] = g),
      (t[5] = o),
      (t[6] = s),
      (t[7] = l),
      (t[8] = d),
      (t[9] = u),
      (t[10] = p),
      (t[11] = S))
    : (S = t[11]);
  let C = S,
    w;
  t[12] !== i.id || t[13] !== h.pinnedExtensionIds
    ? ((w = h.pinnedExtensionIds.includes(i.id)),
      (t[12] = i.id),
      (t[13] = h.pinnedExtensionIds),
      (t[14] = w))
    : (w = t[14]);
  let T = w,
    E;
  t[15] !== i.id || t[16] !== h.forcePinnedExtensionIds
    ? ((E = h.forcePinnedExtensionIds.includes(i.id)),
      (t[15] = i.id),
      (t[16] = h.forcePinnedExtensionIds),
      (t[17] = E))
    : (E = t[17]);
  let ee = E,
    D;
  t[18] !== i.name || t[19] !== g || t[20] !== T
    ? ((D = T
        ? g.formatMessage(
            {
              id: `thread.browser.extensions.unpin`,
              defaultMessage: `Unpin {name}`,
              description: `Accessible label for unpinning a browser extension from the toolbar`,
            },
            { name: i.name },
          )
        : g.formatMessage(
            {
              id: `thread.browser.extensions.pin`,
              defaultMessage: `Pin {name}`,
              description: `Accessible label for pinning a browser extension to the toolbar`,
            },
            { name: i.name },
          )),
      (t[18] = i.name),
      (t[19] = g),
      (t[20] = T),
      (t[21] = D))
    : (D = t[21]);
  let O = D,
    k;
  t[22] !== g || t[23] !== ee || t[24] !== O
    ? ((k = ee
        ? g.formatMessage({
            id: `thread.browser.extensions.pinnedByPolicy`,
            defaultMessage: `Pinned by your organization`,
            description: `Explanation for a browser extension that cannot be unpinned because an organization policy requires it`,
          })
        : O),
      (t[22] = g),
      (t[23] = ee),
      (t[24] = O),
      (t[25] = k))
    : (k = t[25]);
  let A = k,
    j;
  t[26] !== i.name || t[27] !== g
    ? ((j = g.formatMessage(
        {
          id: `thread.browser.extensions.more`,
          defaultMessage: `More options for {name}`,
          description: `Accessible label for the menu of an installed browser extension`,
        },
        { name: i.name },
      )),
      (t[26] = i.name),
      (t[27] = g),
      (t[28] = j))
    : (j = t[28]);
  let M = j,
    N = T ? Hi : zi,
    P = n?.iconDataUrl ?? i.iconDataUrl,
    ne = a ? `open` : `closed`,
    re = n?.title || i.name,
    F = r || n == null || !n.enabled,
    I;
  t[29] !== n || t[30] !== c
    ? ((I = () => {
        n != null && c(n);
      }),
      (t[29] = n),
      (t[30] = c),
      (t[31] = I))
    : (I = t[31]);
  let ie;
  t[32] === P
    ? (ie = t[33])
    : ((ie = (0, ia.jsx)(Ni, { iconDataUrl: P, size: `menu` }, P)),
      (t[32] = P),
      (t[33] = ie));
  let L;
  t[34] === i.name
    ? (L = t[35])
    : ((L = (0, ia.jsx)(`span`, {
        className: `min-w-0 truncate`,
        "data-tooltip-overflow-target": !0,
        children: i.name,
      })),
      (t[34] = i.name),
      (t[35] = L));
  let ae;
  t[36] !== ie || t[37] !== L
    ? ((ae = (0, ia.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [ie, L],
      })),
      (t[36] = ie),
      (t[37] = L),
      (t[38] = ae))
    : (ae = t[38]);
  let R;
  t[39] !== re || t[40] !== F || t[41] !== I || t[42] !== ae
    ? ((R = (0, ia.jsx)(te, {
        className: `relative min-w-0 flex-1 justify-start`,
        "aria-label": re,
        color: `ghostMuted`,
        disabled: F,
        size: `menuRow`,
        onClick: I,
        children: ae,
      })),
      (t[39] = re),
      (t[40] = F),
      (t[41] = I),
      (t[42] = ae),
      (t[43] = R))
    : (R = t[43]);
  let z;
  t[44] !== i.name || t[45] !== R
    ? ((z = (0, ia.jsx)(_e, {
        cloneCustomTrigger: !0,
        openWhen: `trigger-overflows`,
        tooltipContent: i.name,
        children: R,
      })),
      (t[44] = i.name),
      (t[45] = R),
      (t[46] = z))
    : (z = t[46]);
  let B = T ? `ghostMuted` : `ghostTertiary`,
    oe = r || n == null || ee,
    V;
  t[47] !== T || t[48] !== f
    ? ((V = () => f(!T)), (t[47] = T), (t[48] = f), (t[49] = V))
    : (V = t[49]);
  let H;
  t[50] === N
    ? (H = t[51])
    : ((H = (0, ia.jsx)(N, { "aria-hidden": !0, className: `icon-xxs` })),
      (t[50] = N),
      (t[51] = H));
  let U;
  t[52] !== T ||
  t[53] !== O ||
  t[54] !== B ||
  t[55] !== oe ||
  t[56] !== V ||
  t[57] !== H
    ? ((U = (0, ia.jsx)(te, {
        className: `relative`,
        "aria-label": O,
        "aria-pressed": T,
        color: B,
        disabled: oe,
        size: `compact`,
        uniform: !0,
        onClick: V,
        children: H,
      })),
      (t[52] = T),
      (t[53] = O),
      (t[54] = B),
      (t[55] = oe),
      (t[56] = V),
      (t[57] = H),
      (t[58] = U))
    : (U = t[58]);
  let W;
  t[59] !== A || t[60] !== U
    ? ((W = (0, ia.jsx)(_e, {
        side: `bottom`,
        tooltipContent: A,
        children: U,
      })),
      (t[59] = A),
      (t[60] = U),
      (t[61] = W))
    : (W = t[61]);
  let ce = r || !m,
    le = v?.items ?? null,
    ue = v != null,
    de;
  t[62] === C
    ? (de = t[63])
    : ((de = (e) => (e ? C() : _.current?.close())), (t[62] = C), (t[63] = de));
  let fe;
  t[64] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (e) => _.current?.execute(e)), (t[64] = fe))
    : (fe = t[64]);
  let pe;
  t[65] !== M || t[66] !== ce || t[67] !== le || t[68] !== ue || t[69] !== de
    ? ((pe = (0, ia.jsx)(Wi, {
        disabled: ce,
        items: le,
        label: M,
        open: ue,
        onOpenChange: de,
        onSelect: fe,
      })),
      (t[65] = M),
      (t[66] = ce),
      (t[67] = le),
      (t[68] = ue),
      (t[69] = de),
      (t[70] = pe))
    : (pe = t[70]);
  let G;
  return (
    t[71] !== z || t[72] !== W || t[73] !== pe || t[74] !== ne
      ? ((G = (0, ia.jsxs)(`div`, {
          className: `relative flex h-7 min-w-0 items-center before:pointer-events-none before:absolute before:inset-x-0.5 before:-inset-y-0.5 before:rounded-sm hover:before:bg-primary-ghost-hover data-[state=open]:before:bg-primary-ghost-hover`,
          "data-state": ne,
          children: [z, W, pe],
        })),
        (t[71] = z),
        (t[72] = W),
        (t[73] = pe),
        (t[74] = ne),
        (t[75] = G))
      : (G = t[75]),
    G
  );
}
function Qi() {}
function $i() {
  return { status: `menu-failed` };
}
function ea() {
  return !1;
}
function ta() {}
var na, ra, ia;
function aa() {
  return (aa = e(() => {
    ((na = st()),
      (ra = De()),
      N(),
      F(),
      R(),
      Bi(),
      Ui(),
      Li(),
      Xi(),
      (ia = J()));
  }))();
}
function oa(e, t) {
  let n = new Map(e.map((e) => [e.id, e]));
  return t.pinnedExtensionIds.flatMap((e) => {
    let t = n.get(e);
    return t == null ? [] : [t];
  });
}
function sa(e, t, n) {
  let r = new Set(e.map((e) => e.id)),
    i = new Set();
  for (let a of [...t, ...e.map((e) => e.id).reverse()]) {
    if (i.size >= n) break;
    r.has(a) && i.add(a);
  }
  return i;
}
function ca() {
  return (ca = e(() => {}))();
}
function la({
  floating: e = !1,
  actionsData: t,
  actionsIsError: r,
  layout: i,
  menuOptions: a,
  menuService: o,
  onContextMenu: s,
  onCloseAutoFocus: c,
  onManageExtensions: l,
  onMenuError: u,
  onOpenChange: d,
  onPin: f,
  onRefreshActions: p,
  onTriggerAction: m,
  onVisitWebStore: h,
  overflowAnchorRef: g,
  open: _,
  popupActionId: v,
  profile: y,
  ready: x,
  renderVisibilityButton: S,
  showPuzzle: C,
}) {
  let w = nt(),
    T = se(),
    E = (0, ma.useId)(),
    [D, O] = (0, ma.useState)(!1),
    k = (0, ma.useRef)(null),
    j = (0, ma.useRef)(null),
    { handleOpenChange: M, open: N } = Ve(_ ?? D, (e) => {
      (e || (k.current == null && j.current == null)) && (O(e), d?.(e));
    }),
    P = ua(N, k, j),
    [ne, re] = (0, ma.useState)(!1),
    [F, I] = (0, ma.useState)(!1),
    [ie, L] = (0, ma.useState)(null),
    [ae, R] = (0, ma.useState)(0),
    [z, B] = (0, ma.useState)(null),
    [oe, V] = (0, ma.useState)(null),
    [H, U] = (0, ma.useState)(null),
    [W, ce] = (0, ma.useState)(null),
    le = (0, ma.useRef)(null),
    ue = (0, ma.useRef)({ getBoundingClientRect: () => new DOMRect() }),
    de = (0, ma.useRef)(!1),
    fe = (0, ma.useRef)(!1),
    pe = y == null ? null : oa(y.extensions, y.toolbar),
    G = y != null && (C || (pe?.length ?? 0) > 0),
    K = i?.toolbarRef,
    me = i?.addressContainerRef,
    he = i?.addressContentsRef,
    ge = i?.addressInputRef,
    ve = (0, ma.useEffectEvent)((e) => {
      let t = le.current ?? g?.current;
      e === 0 &&
        F &&
        z == null &&
        oe == null &&
        H == null &&
        v == null &&
        W != null &&
        t != null &&
        W.contains(W.ownerDocument.activeElement) &&
        W.ownerDocument.activeElement !== t &&
        t.focus();
    });
  if (
    ((0, ma.useLayoutEffect)(() => {
      let t = K?.current,
        n = me?.current,
        r = he?.current,
        i = ge?.current?.parentElement,
        a = le.current;
      if (!G || t == null || n == null || r == null || i == null || W == null)
        return;
      let o = () => {
          let i = ge?.current,
            o = a ?? W.querySelector(`button`);
          if (i == null || o == null) return;
          let s =
            o.offsetWidth || Number.parseFloat(getComputedStyle(o).height);
          if (s === 0) return;
          let c = getComputedStyle(t),
            l = getComputedStyle(n),
            u = getComputedStyle(W),
            d = Number.parseFloat(u.columnGap) || 0,
            f = Array.from(t.children),
            p =
              W.offsetWidth -
              W.clientWidth +
              Number.parseFloat(u.paddingLeft) +
              Number.parseFloat(u.paddingRight),
            m =
              (e
                ? W.offsetWidth - (a?.offsetWidth ?? 0)
                : (W.getBoundingClientRect().width -
                    (a?.getBoundingClientRect().width ?? 0)) /
                  w) - p,
            h = n.nextElementSibling,
            g = h instanceof HTMLElement ? h.offsetWidth : 0,
            _ =
              (e
                ? g
                : f.reduce(
                    (e, t) =>
                      e + (t === n ? 0 : t.getBoundingClientRect().width / w),
                    0,
                  )) - m,
            v =
              Number.parseFloat(c.paddingLeft) +
              Number.parseFloat(c.paddingRight) +
              (f.length - 1) * (Number.parseFloat(c.columnGap) || 0) +
              Number.parseFloat(l.paddingLeft) +
              Number.parseFloat(l.paddingRight),
            y =
              r.scrollWidth -
              (e
                ? (i.closest(`[data-browser-address-text]`)?.offsetWidth ??
                  i.offsetWidth)
                : i.offsetWidth),
            b = Math.max(
              0,
              Math.floor(
                ((t.clientWidth - v - y - i.offsetHeight) / (e ? 2 : 1) -
                  _ +
                  (a == null ? d : 0)) /
                  (s + d),
              ),
            );
          (ve(b), R(b));
        },
        s = new ResizeObserver(o);
      for (let e of new Set([t, ...t.children, r, i, W])) s.observe(e);
      return (o(), () => s.disconnect());
    }, [me, he, ge, e, w, W, G, C, K]),
    y == null || pe == null)
  )
    return null;
  let { extensions: ye, recentlyUsedExtensionIds: be, toolbar: xe } = y,
    Se =
      t?.status === `available`
        ? new Map(t.actions.map((e) => [e.id, e]))
        : null,
    we = t?.status === `available` && t.supportsContextMenu,
    Te = i == null ? pe.length : ae,
    q = sa(pe, be, Math.min(3, Te)),
    Ee = sa(
      pe,
      [F ? ie : null, v, oe, H, z, ...be].filter((e) => e != null),
      Te,
    ),
    De = ne || F || N || oe != null || H != null || z != null || v != null,
    Oe = !x || r || !xe.ready || Se == null,
    ke = T.formatMessage({
      id: `thread.browser.extensions.toolbar`,
      defaultMessage: `Extensions`,
      description: `Accessible label for the browser toolbar button that opens the installed extensions list`,
    }),
    Ae = (e, t) => {
      if (
        e.pointerType !== `touch` &&
        e.target instanceof Node &&
        e.currentTarget.contains(e.target) &&
        !(
          e.relatedTarget instanceof Node &&
          e.currentTarget.contains(e.relatedTarget)
        ) &&
        (re(t), !t)
      ) {
        let t = e.currentTarget.ownerDocument.activeElement;
        I(
          t instanceof Element &&
            e.currentTarget.contains(t) &&
            t.matches(`:focus-visible`),
        );
      }
    },
    je = (e) => {
      N && ((de.current = e), (fe.current = !e), M(!1));
    },
    Me = (e, t) => {
      (je(e.hasPopup),
        B(e.id),
        m(e, t).finally(() => {
          B((t) => (t === e.id ? null : t));
        }));
    },
    Ne = (e, t, n, r) => {
      k.current ??
        (n === `toolbar` && je(!0),
        (k.current = e.id),
        V(e.id),
        s(e, t, n, r).finally(() => {
          ((k.current = null), V((t) => (t === e.id ? null : t)));
        }));
    };
  return (0, Q.jsxs)(lt, {
    open: N,
    onOpenChange: (e) => {
      (e && p(), M(e));
    },
    children: [
      g == null
        ? null
        : (0, Q.jsx)(Ze, {
            virtualRef: C
              ? ue
              : {
                  current: {
                    getBoundingClientRect: () =>
                      g.current?.getBoundingClientRect() ?? new DOMRect(),
                  },
                },
          }),
      G
        ? (0, Q.jsxs)(`div`, {
            ref: ce,
            className: b(
              `no-drag -mx-0.5 flex h-8 shrink-0 items-center gap-1.5 overflow-hidden border-2 select-none`,
              e ? `rounded-full` : `rounded-lg`,
              e && pe.length === 0 && `@max-lg/browser-toolbar:hidden`,
              ne && pe.length > 0 ? `border-strong` : `border-transparent`,
            ),
            "aria-label": ke,
            "data-browser-sidebar-skip-address-commit": `true`,
            role: `group`,
            onBlurCapture: (e) => {
              e.currentTarget.contains(e.relatedTarget) || (I(!1), L(null));
            },
            onFocusCapture: (e) => {
              e.currentTarget.contains(e.target) &&
                I(e.target.matches(`:focus-visible`));
            },
            onKeyDownCapture: (e) => {
              e.target instanceof Node &&
                e.currentTarget.contains(e.target) &&
                I(!0);
            },
            onPointerOut: (e) => Ae(e, !1),
            onPointerOver: (e) => Ae(e, !0),
            children: [
              pe.map((t) => {
                let n = Se?.get(t.id),
                  r = Ee.has(t.id),
                  i = r && (De || q.has(t.id)),
                  a = Oe || !n?.enabled || !i,
                  o = n?.title || t.name,
                  s = n?.iconDataUrl ?? t.iconDataUrl;
                return (0, Q.jsx)(
                  `div`,
                  {
                    "aria-hidden": !i,
                    className: b(
                      `origin-right shrink-0 transition-[max-width,margin-inline-end,scale,opacity] duration-relaxed ease-out motion-reduce:transition-none`,
                      !r && `hidden`,
                      i
                        ? `me-0 max-w-7 scale-100 overflow-visible opacity-100`
                        : `pointer-events-none -me-1.5 max-w-0 scale-10 overflow-hidden opacity-0`,
                    ),
                    inert: !i,
                    children: (0, Q.jsx)(_e, {
                      side: `bottom`,
                      tooltipContent: o,
                      children: (0, Q.jsx)(te, {
                        "aria-label": o,
                        color: a ? `ghost` : `ghostActive`,
                        "data-state": v === t.id ? `open` : `closed`,
                        disabled: a,
                        focusRing: `inset`,
                        radius: e ? `full` : `small`,
                        size: `toolbar`,
                        tabIndex: i ? void 0 : -1,
                        uniform: !0,
                        onClick: (e) => {
                          n != null && Me(n, da(e.currentTarget));
                        },
                        onContextMenu: (e) => {
                          !Oe &&
                            we &&
                            (e.preventDefault(),
                            Ne(t, da(e.currentTarget), `toolbar`, fa(e)));
                        },
                        onFocus: () => L(t.id),
                        children: (0, Q.jsx)(
                          Ni,
                          { action: n, iconDataUrl: s, showBadge: !0 },
                          s,
                        ),
                      }),
                    }),
                  },
                  t.id,
                );
              }),
              C
                ? (0, Q.jsx)(Ce, {
                    asChild: !0,
                    children: (0, Q.jsx)(_e, {
                      tooltipContent: ke,
                      side: `bottom`,
                      cloneCustomTrigger: !0,
                      children: (0, Q.jsx)(te, {
                        ref: (e) => {
                          ((le.current = e), e != null && (ue.current = e));
                        },
                        className: e
                          ? `@max-lg/browser-toolbar:hidden`
                          : void 0,
                        "aria-label": ke,
                        "data-browser-toolbar-overflow": !0,
                        color: `ghostActive`,
                        focusRing: `inset`,
                        radius: e ? `full` : `small`,
                        size: `toolbar`,
                        uniform: !0,
                        onFocus: () => L(null),
                        children: (0, Q.jsx)(`span`, {
                          className: `icon-xs flex items-center justify-center`,
                          children: (0, Q.jsx)(ee, {
                            asset: vt,
                            alignment: `composite`,
                          }),
                        }),
                      }),
                    }),
                  })
                : null,
            ],
          })
        : null,
      (0, Q.jsxs)(ot, {
        "aria-labelledby": E,
        align: `end`,
        className: `gap-1 select-none`,
        size: `menuWide`,
        variant: `menu`,
        onInteractOutside: (e) => {
          let t = j.current;
          (t != null && t.menuId == null && t.close(),
            (k.current != null ||
              j.current != null ||
              P(e.detail.originalEvent)) &&
              e.preventDefault());
        },
        onEscapeKeyDown: (e) => {
          let t = j.current;
          t != null && t.menuId == null
            ? (t.close(), e.preventDefault())
            : k.current != null || j.current != null
              ? e.preventDefault()
              : (fe.current = !0);
        },
        onCloseAutoFocus: (e) => {
          (j.current?.close(),
            c?.(e),
            e.defaultPrevented || de.current
              ? (e.preventDefault(), (de.current = !1))
              : fe.current
                ? (e.preventDefault(), (le.current ?? g?.current)?.focus())
                : C || e.preventDefault(),
            (fe.current = !1));
        },
        children: [
          (0, Q.jsx)(`div`, {
            id: E,
            className: `flex h-9 items-center px-2 text-xs leading-4 text-tertiary`,
            children: (0, Q.jsx)(A, {
              id: `thread.browser.extensions.titleWithCount`,
              defaultMessage: `Extensions ({count, number})`,
              description: `Heading of the installed browser extensions list, including the installed extension count`,
              values: { count: ye.length },
            }),
          }),
          r
            ? (0, Q.jsx)(`p`, {
                className: `px-2 py-1 text-xs text-secondary`,
                children: (0, Q.jsx)(A, {
                  id: `thread.browser.extensions.loadError`,
                  defaultMessage: `Unable to load extensions`,
                  description: `Status shown when the browser extension list could not be refreshed`,
                }),
              })
            : null,
          xe.ready
            ? null
            : (0, Q.jsx)(`p`, {
                className: `px-2 py-1 text-xs text-secondary`,
                children: (0, Q.jsx)(A, {
                  id: `thread.browser.extensions.loading`,
                  defaultMessage: `Loading extensions…`,
                  description: `Status shown while the browser extension system is starting`,
                }),
              }),
          xe.ready && ye.length === 0
            ? (0, Q.jsx)(`p`, {
                className: `px-2 py-1 text-xs text-secondary`,
                children: (0, Q.jsx)(A, {
                  id: `thread.browser.extensions.empty`,
                  defaultMessage: `No extensions installed`,
                  description: `Empty state in the installed browser extensions list`,
                }),
              })
            : null,
          ye.length > 0
            ? (0, Q.jsx)(`div`, {
                className: `flex flex-col gap-1`,
                children: ye.map((e) =>
                  (0, Q.jsx)(
                    Zi,
                    {
                      action: Se?.get(e.id),
                      actionDisabled: Oe,
                      extension: e,
                      menuOpen: oe === e.id || H === e.id,
                      menuOptions: a,
                      menuService: o,
                      supportsContextMenu: we,
                      toolbar: xe,
                      onLaunch: (e) => {
                        let t = le.current ?? g?.current;
                        Me(e, t == null ? void 0 : da(t));
                      },
                      onError: u,
                      onMenuOpen: (e) =>
                        j.current != null || k.current != null
                          ? !1
                          : ((j.current = e), U(e.extensionId), !0),
                      onMenuClose: (e) => {
                        j.current === e && ((j.current = null), U(null));
                      },
                      onPin: (t) => {
                        f(e, t);
                      },
                      onRefreshActions: p,
                    },
                    e.id,
                  ),
                ),
              })
            : null,
          (0, Q.jsx)(`div`, {
            "aria-hidden": !0,
            className: `mx-2 h-px shrink-0 bg-border`,
          }),
          (0, Q.jsx)(`div`, {
            className: `pt-1`,
            children: (0, Q.jsxs)(te, {
              className: `w-full justify-between`,
              color: `ghostActive`,
              size: `menuRow`,
              onClick: () => {
                (M(!1), l());
              },
              children: [
                (0, Q.jsx)(A, {
                  id: `thread.browser.extensions.manage`,
                  defaultMessage: `Manage extensions`,
                  description: `Menu item that opens the in-app browser extension manager`,
                }),
                (0, Q.jsx)(n, { className: `text-tertiary` }),
              ],
            }),
          }),
          (0, Q.jsxs)(te, {
            className: `w-full justify-between`,
            color: `ghostActive`,
            size: `menuRow`,
            onClick: (e) => {
              (M(!1), h(e));
            },
            children: [
              (0, Q.jsx)(A, {
                id: `thread.browser.extensions.webStore`,
                defaultMessage: `Visit Web Store`,
                description: `Menu item that opens the Chrome Web Store in the in-app browser`,
              }),
              (0, Q.jsx)(n, { className: `text-tertiary` }),
            ],
          }),
          g != null && S != null
            ? S(() => {
                ((fe.current = !0), M(!1));
              })
            : null,
        ],
      }),
    ],
  });
}
function ua(e, t, n) {
  let r = (0, pa.c)(6),
    i = (0, ma.useRef)(null),
    a,
    o;
  (r[0] !== n || r[1] !== t || r[2] !== e
    ? ((a = () => {
        if (!e) return;
        let r = (e) => {
          i.current = t.current != null || n.current != null ? e : null;
        };
        return (
          document.addEventListener(`pointerdown`, r, !0),
          () => {
            (document.removeEventListener(`pointerdown`, r, !0),
              (i.current = null));
          }
        );
      }),
      (o = [e, t, n]),
      (r[0] = n),
      (r[1] = t),
      (r[2] = e),
      (r[3] = a),
      (r[4] = o))
    : ((a = r[3]), (o = r[4])),
    (0, ma.useEffect)(a, o));
  let s;
  return (
    r[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (e) => i.current === e), (r[5] = s))
      : (s = r[5]),
    s
  );
}
function da(e) {
  let { height: t, width: n, x: r, y: i } = e.getBoundingClientRect();
  return { height: t, width: n, x: r, y: i };
}
function fa(e) {
  return `pointerType` in e.nativeEvent && e.nativeEvent.pointerType === `touch`
    ? `touch`
    : e.detail === 0 && e.button === 0
      ? `keyboard`
      : `mouse`;
}
var pa, ma, Q;
function ha() {
  return (ha = e(() => {
    ((pa = st()),
      Se(),
      K(),
      (ma = De()),
      N(),
      ke(),
      F(),
      j(),
      H(),
      _t(),
      $e(),
      R(),
      Li(),
      aa(),
      ca(),
      (Q = J()));
  }))();
}
function ga(e) {
  let t = (0, _a.c)(10),
    { onClick: n, saving: r, visible: a } = e,
    o = a ? re : i,
    s;
  t[0] === a
    ? (s = t[1])
    : ((s = a
        ? (0, va.jsx)(A, {
            id: `thread.browser.extensions.hideFromToolbar`,
            defaultMessage: `Hide from toolbar`,
            description: `Hides the extensions puzzle button from the browser toolbar; extensions remain accessible in the browser options menu`,
          })
        : (0, va.jsx)(A, {
            id: `thread.browser.extensions.pinToToolbar`,
            defaultMessage: `Pin to toolbar`,
            description: `Restores the extensions puzzle button to the browser toolbar`,
          })),
      (t[0] = a),
      (t[1] = s));
  let c;
  t[2] !== o || t[3] !== r
    ? ((c = r
        ? (0, va.jsx)(m, {
            className: `size-4 text-tertiary`,
            as: `span`,
            containerClassName: `shrink-0`,
          })
        : (0, va.jsx)(o, { className: `text-tertiary` })),
      (t[2] = o),
      (t[3] = r),
      (t[4] = c))
    : (c = t[4]);
  let l;
  return (
    t[5] !== n || t[6] !== r || t[7] !== s || t[8] !== c
      ? ((l = (0, va.jsxs)(te, {
          className: `w-full justify-between`,
          "aria-busy": r,
          color: `ghostActive`,
          disabled: r,
          size: `menuRow`,
          onClick: n,
          children: [s, c],
        })),
        (t[5] = n),
        (t[6] = r),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
var _a, va;
function ya() {
  return (ya = e(() => {
    ((_a = st()), N(), F(), _t(), x(), (va = J()));
  }))();
}
function ba(e) {
  let t = (0, Ca.c)(137),
    {
      floating: n,
      currentZoomPercent: r,
      direction: i,
      onOpenChange: a,
      triggerRef: s,
      pageActionsDisabled: c,
      isDeviceToolbarEnabled: l,
      isDeviceToolbarVisible: u,
      isFloatingComposerMenuItemVisible: d,
      isFloatingComposerVisible: f,
      isPrintMenuItemVisible: p,
      isScreenshotCaptureEnabled: m,
      onCaptureScreenshot: h,
      onOpenFindInPage: g,
      onPrint: _,
      onResetZoom: v,
      onToggleFloatingComposer: y,
      onToggleDeviceToolbar: b,
      onZoomIn: x,
      onZoomOut: S,
      open: C,
      showExtensionsOverflow: T,
      onOpenExtensions: E,
      onImportBrowserProfile: D,
      onOpenPasswordManager: O,
      onOpenContactInfo: k,
      onOpenDownloads: j,
      onOpenHistory: M,
      onOpenBrowserSettings: N,
      clearBrowsingData: P,
    } = e,
    ne = n !== void 0 && n,
    re = u !== void 0 && u,
    F = d !== void 0 && d,
    I = f === void 0 || f,
    L = p !== void 0 && p,
    ae = (0, wa.useRef)(!1),
    R = se(),
    z;
  t[0] === R
    ? (z = t[1])
    : ((z = R.formatMessage({
        id: `thread.browser.options`,
        defaultMessage: `Browser options`,
        description: `Accessible label for the in-app browser options menu`,
      })),
      (t[0] = R),
      (t[1] = z));
  let B = z,
    oe;
  t[2] === R
    ? (oe = t[3])
    : ((oe = R.formatMessage({
        id: `thread.browser.zoom`,
        defaultMessage: `Zoom`,
        description: `Label for in-app browser zoom controls`,
      })),
      (t[2] = R),
      (t[3] = oe));
  let V = oe,
    H;
  t[4] === R
    ? (H = t[5])
    : ((H = R.formatMessage({
        id: `browserSidebar.zoomBanner.zoomOut`,
        defaultMessage: `Zoom out`,
        description: `Accessible label for the zoom out action in the browser zoom banner`,
      })),
      (t[4] = R),
      (t[5] = H));
  let U = H,
    W;
  t[6] === R
    ? (W = t[7])
    : ((W = R.formatMessage({
        id: `browserSidebar.zoomBanner.zoomIn`,
        defaultMessage: `Zoom in`,
        description: `Accessible label for the zoom in action in the browser zoom banner`,
      })),
      (t[6] = R),
      (t[7] = W));
  let ce = W,
    le;
  t[8] === R
    ? (le = t[9])
    : ((le = R.formatMessage({
        id: `browserSidebar.zoomBanner.reset`,
        defaultMessage: `Reset`,
        description: `Button label for the reset action in the browser zoom banner`,
      })),
      (t[8] = R),
      (t[9] = le));
  let ue = le,
    de = Sa,
    fe =
      D != null ||
      O != null ||
      k != null ||
      j != null ||
      M != null ||
      P != null,
    pe = F && y != null,
    G = l && b != null,
    K = m && h != null,
    me = pe || G || K || fe || N != null,
    he;
  t[10] !== E || t[11] !== s
    ? ((he = (e) => {
        ae.current &&
          ((ae.current = !1), e.preventDefault(), s?.current?.focus(), E?.());
      }),
      (t[10] = E),
      (t[11] = s),
      (t[12] = he))
    : (he = t[12]);
  let ge;
  t[13] !== ne || t[14] !== B || t[15] !== s
    ? ((ge = ne
        ? (0, $.jsx)(Pe, {
            ref: s,
            "aria-label": B,
            "data-browser-sidebar-skip-address-commit": `true`,
            uniform: !0,
            onClick: xa,
            children: (0, $.jsx)(Ne, {}),
          })
        : (0, $.jsx)(o, {
            ref: s,
            color: `primary`,
            "data-browser-sidebar-skip-address-commit": `true`,
            label: B,
          })),
      (t[13] = ne),
      (t[14] = B),
      (t[15] = s),
      (t[16] = ge))
    : (ge = t[16]);
  let ve;
  t[17] !== C || t[18] !== B || t[19] !== ge
    ? ((ve = (0, $.jsx)(_e, {
        cloneCustomTrigger: !0,
        tooltipContent: B,
        triggerPopupOpen: C,
        children: ge,
      })),
      (t[17] = C),
      (t[18] = B),
      (t[19] = ge),
      (t[20] = ve))
    : (ve = t[20]);
  let ye;
  t[21] !== a || t[22] !== E || t[23] !== T
    ? ((ye =
        T && E != null
          ? (0, $.jsx)(q.Item, {
              onSelect: () => {
                ((ae.current = !0), a(!1));
              },
              children: (0, $.jsx)(A, {
                id: `thread.browser.extensions.overflow`,
                defaultMessage: `Extensions`,
                description: `Browser options menu item that opens the installed extensions list when the puzzle button is hidden`,
              }),
            })
          : null),
      (t[21] = a),
      (t[22] = E),
      (t[23] = T),
      (t[24] = ye))
    : (ye = t[24]);
  let be;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, $.jsx)(A, {
        id: `thread.browser.findInPage`,
        defaultMessage: `Find in page`,
        description: `Menu item that opens find in page for the in-app browser`,
      })),
      (t[25] = be))
    : (be = t[25]);
  let xe;
  t[26] !== g || t[27] !== c
    ? ((xe = (0, $.jsx)(q.Item, { disabled: c, onSelect: g, children: be })),
      (t[26] = g),
      (t[27] = c),
      (t[28] = xe))
    : (xe = t[28]);
  let Se;
  t[29] !== L || t[30] !== _ || t[31] !== c
    ? ((Se =
        L && _ != null
          ? (0, $.jsx)(q.Item, {
              disabled: c,
              onSelect: _,
              children: (0, $.jsx)(A, {
                id: `thread.browser.print`,
                defaultMessage: `Print`,
                description: `Menu item that opens the print dialog for the current in-app browser page`,
              }),
            })
          : null),
      (t[29] = L),
      (t[30] = _),
      (t[31] = c),
      (t[32] = Se))
    : (Se = t[32]);
  let Ce;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = (0, $.jsx)(q.Separator, {})), (t[33] = Ce))
    : (Ce = t[33]);
  let we;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = (0, $.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate`,
        children: (0, $.jsx)(A, {
          id: `thread.browser.zoom`,
          defaultMessage: `Zoom`,
          description: `Label for in-app browser zoom controls`,
        }),
      })),
      (t[34] = we))
    : (we = t[34]);
  let Te;
  t[35] === S
    ? (Te = t[36])
    : ((Te = (e) => de(e, S)), (t[35] = S), (t[36] = Te));
  let Ee;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = (0, $.jsx)(ee, { "aria-hidden": !1, asset: w })), (t[37] = Ee))
    : (Ee = t[37]);
  let De;
  t[38] !== c || t[39] !== Te || t[40] !== U
    ? ((De = (0, $.jsx)(te, {
        className: `h-6 w-6 justify-center`,
        type: `button`,
        "aria-label": U,
        color: `ghost`,
        focusRing: `inset`,
        size: `inline`,
        disabled: c,
        onClick: Te,
        children: Ee,
      })),
      (t[38] = c),
      (t[39] = Te),
      (t[40] = U),
      (t[41] = De))
    : (De = t[41]);
  let Oe;
  t[42] !== De || t[43] !== U
    ? ((Oe = (0, $.jsx)(_e, {
        tooltipContent: U,
        side: `bottom`,
        children: De,
      })),
      (t[42] = De),
      (t[43] = U),
      (t[44] = Oe))
    : (Oe = t[44]);
  let ke;
  t[45] === r
    ? (ke = t[46])
    : ((ke = (0, $.jsx)(`div`, {
        className: `w-11 border-x border-default py-0.5 text-center tabular-nums`,
        children: (0, $.jsx)(A, {
          id: `thread.browser.zoomPercent`,
          defaultMessage: `{zoomPercent}%`,
          description: `Zoom percentage shown in in-app browser controls`,
          values: { zoomPercent: r },
        }),
      })),
      (t[45] = r),
      (t[46] = ke));
  let Ae;
  t[47] === x
    ? (Ae = t[48])
    : ((Ae = (e) => de(e, x)), (t[47] = x), (t[48] = Ae));
  let je;
  t[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, $.jsx)(ee, { "aria-hidden": !1, asset: kt })), (t[49] = je))
    : (je = t[49]);
  let Me;
  t[50] !== c || t[51] !== Ae || t[52] !== ce
    ? ((Me = (0, $.jsx)(te, {
        className: `h-6 w-6 justify-center`,
        type: `button`,
        "aria-label": ce,
        color: `ghost`,
        focusRing: `inset`,
        size: `inline`,
        disabled: c,
        onClick: Ae,
        children: je,
      })),
      (t[50] = c),
      (t[51] = Ae),
      (t[52] = ce),
      (t[53] = Me))
    : (Me = t[53]);
  let J;
  t[54] !== Me || t[55] !== ce
    ? ((J = (0, $.jsx)(_e, {
        tooltipContent: ce,
        side: `bottom`,
        children: Me,
      })),
      (t[54] = Me),
      (t[55] = ce),
      (t[56] = J))
    : (J = t[56]);
  let Fe;
  t[57] !== Oe || t[58] !== ke || t[59] !== J
    ? ((Fe = (0, $.jsxs)(`div`, {
        className: `flex shrink-0 items-center overflow-hidden rounded-md border border-default bg-text/5 text-xs`,
        children: [Oe, ke, J],
      })),
      (t[57] = Oe),
      (t[58] = ke),
      (t[59] = J),
      (t[60] = Fe))
    : (Fe = t[60]);
  let Ie = c || r === 100,
    Le;
  t[61] === v
    ? (Le = t[62])
    : ((Le = (e) => de(e, v)), (t[61] = v), (t[62] = Le));
  let Re;
  t[63] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (0, $.jsx)(ee, { "aria-hidden": !1, asset: ie })), (t[63] = Re))
    : (Re = t[63]);
  let ze;
  t[64] !== ue || t[65] !== Ie || t[66] !== Le
    ? ((ze = (0, $.jsx)(te, {
        "aria-label": ue,
        color: `ghost`,
        radius: `small`,
        size: `compact`,
        uniform: !0,
        disabled: Ie,
        onClick: Le,
        children: Re,
      })),
      (t[64] = ue),
      (t[65] = Ie),
      (t[66] = Le),
      (t[67] = ze))
    : (ze = t[67]);
  let Be;
  t[68] !== ue || t[69] !== ze
    ? ((Be = (0, $.jsx)(_e, {
        tooltipContent: ue,
        side: `bottom`,
        children: ze,
      })),
      (t[68] = ue),
      (t[69] = ze),
      (t[70] = Be))
    : (Be = t[70]);
  let Ve;
  t[71] !== Fe || t[72] !== Be || t[73] !== V
    ? ((Ve = (0, $.jsxs)(`div`, {
        role: `group`,
        "aria-label": V,
        className: `flex items-center gap-1 rounded-lg px-[var(--padding-row-x)] py-0.5 text-sm`,
        children: [we, Fe, Be],
      })),
      (t[71] = Fe),
      (t[72] = Be),
      (t[73] = V),
      (t[74] = Ve))
    : (Ve = t[74]);
  let He;
  t[75] === me
    ? (He = t[76])
    : ((He = me ? (0, $.jsx)(q.Separator, {}) : null),
      (t[75] = me),
      (t[76] = He));
  let Ue;
  t[77] !== fe ||
  t[78] !== I ||
  t[79] !== N ||
  t[80] !== y ||
  t[81] !== G ||
  t[82] !== pe ||
  t[83] !== K
    ? ((Ue = pe
        ? (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(q.Item, {
                onSelect: y,
                children: I
                  ? (0, $.jsx)(A, { ...Je.hideFloatingComposer })
                  : (0, $.jsx)(A, { ...Je.showFloatingComposer }),
              }),
              G || K || fe || N != null ? (0, $.jsx)(q.Separator, {}) : null,
            ],
          })
        : null),
      (t[77] = fe),
      (t[78] = I),
      (t[79] = N),
      (t[80] = y),
      (t[81] = G),
      (t[82] = pe),
      (t[83] = K),
      (t[84] = Ue))
    : (Ue = t[84]);
  let We;
  t[85] !== re || t[86] !== b || t[87] !== c || t[88] !== G
    ? ((We = G
        ? (0, $.jsx)(q.Item, {
            disabled: c,
            onSelect: b,
            children: re
              ? (0, $.jsx)(A, {
                  id: `thread.browser.options.hideDeviceToolbar`,
                  defaultMessage: `Hide device toolbar`,
                  description: `Menu item that hides the browser device toolbar viewport controls`,
                })
              : (0, $.jsx)(A, {
                  id: `thread.browser.options.showDeviceToolbar`,
                  defaultMessage: `Show device toolbar`,
                  description: `Menu item that shows the browser device toolbar viewport controls`,
                }),
          })
        : null),
      (t[85] = re),
      (t[86] = b),
      (t[87] = c),
      (t[88] = G),
      (t[89] = We))
    : (We = t[89]);
  let Ge;
  t[90] !== h || t[91] !== c || t[92] !== K
    ? ((Ge = K
        ? (0, $.jsx)(q.Item, {
            disabled: c,
            onSelect: h,
            children: (0, $.jsx)(A, { ...Je.captureScreenshot }),
          })
        : null),
      (t[90] = h),
      (t[91] = c),
      (t[92] = K),
      (t[93] = Ge))
    : (Ge = t[93]);
  let Ke;
  t[94] !== fe || t[95] !== N || t[96] !== G || t[97] !== K
    ? ((Ke =
        (G || K) && (fe || N != null) ? (0, $.jsx)(q.Separator, {}) : null),
      (t[94] = fe),
      (t[95] = N),
      (t[96] = G),
      (t[97] = K),
      (t[98] = Ke))
    : (Ke = t[98]);
  let qe;
  t[99] === D
    ? (qe = t[100])
    : ((qe =
        D == null
          ? null
          : (0, $.jsx)(q.Item, {
              onSelect: D,
              children: (0, $.jsx)(A, {
                id: `thread.browser.importCookiesAndPasswords`,
                defaultMessage: `Import cookies and passwords…`,
                description: `Menu item that opens the browser profile import dialog`,
              }),
            })),
      (t[99] = D),
      (t[100] = qe));
  let Ye;
  t[101] !== k || t[102] !== O
    ? ((Ye =
        O != null || k != null
          ? (0, $.jsxs)(q.FlyoutSubmenuItem, {
              label: (0, $.jsx)(A, {
                id: `thread.browser.passwordsAndAutofill`,
                defaultMessage: `Passwords and autofill`,
                description: `Submenu containing the in-app browser password and autofill managers`,
              }),
              children: [
                O == null
                  ? null
                  : (0, $.jsx)(q.Item, {
                      onSelect: O,
                      children: (0, $.jsx)(A, {
                        id: `thread.browser.passwordManager`,
                        defaultMessage: `Password manager`,
                        description: `Menu item that opens the in-app browser password manager`,
                      }),
                    }),
                k == null
                  ? null
                  : (0, $.jsx)(q.Item, {
                      onSelect: k,
                      children: (0, $.jsx)(A, {
                        id: `thread.browser.contactInfo`,
                        defaultMessage: `Contact info`,
                        description: `Menu item that opens the in-app browser contact info manager`,
                      }),
                    }),
              ],
            })
          : null),
      (t[101] = k),
      (t[102] = O),
      (t[103] = Ye))
    : (Ye = t[103]);
  let Xe;
  t[104] === j
    ? (Xe = t[105])
    : ((Xe =
        j == null
          ? null
          : (0, $.jsx)(q.Item, {
              onSelect: j,
              children: (0, $.jsx)(A, {
                id: `thread.browser.downloads`,
                defaultMessage: `Downloads`,
                description: `Menu item that opens the global downloads manager`,
              }),
            })),
      (t[104] = j),
      (t[105] = Xe));
  let Ze;
  t[106] === M
    ? (Ze = t[107])
    : ((Ze =
        M == null
          ? null
          : (0, $.jsx)(q.Item, {
              onSelect: M,
              children: (0, $.jsx)(A, {
                id: `thread.browser.history`,
                defaultMessage: `History`,
                description: `Menu item that opens the in-app browser history`,
              }),
            })),
      (t[106] = M),
      (t[107] = Ze));
  let $e;
  t[108] === P
    ? ($e = t[109])
    : (($e =
        P?.kind === `dialog`
          ? (0, $.jsx)(q.Item, {
              disabled: P.isOpening,
              onSelect: P.onOpen,
              children: (0, $.jsx)(A, {
                id: `thread.browser.clearBrowsingData`,
                defaultMessage: `Clear browsing data`,
                description: `Submenu containing actions to clear in-app browser data`,
              }),
            })
          : null),
      (t[108] = P),
      (t[109] = $e));
  let et;
  t[110] === P
    ? (et = t[111])
    : ((et =
        P?.kind === `submenu`
          ? (0, $.jsxs)(q.FlyoutSubmenuItem, {
              disabled: P.isClearing,
              label: (0, $.jsx)(A, {
                id: `thread.browser.clearBrowsingData`,
                defaultMessage: `Clear browsing data`,
                description: `Submenu containing actions to clear in-app browser data`,
              }),
              children: [
                (0, $.jsx)(q.Item, {
                  disabled: P.isClearing,
                  onSelect: () => P.onClear(`cookies`),
                  children: (0, $.jsx)(A, {
                    id: `thread.browser.clearCookies`,
                    defaultMessage: `Clear cookies`,
                    description: `Menu item that clears in-app browser cookies`,
                  }),
                }),
                (0, $.jsx)(q.Item, {
                  disabled: P.isClearing,
                  onSelect: () => P.onClear(`cache`),
                  children: (0, $.jsx)(A, {
                    id: `thread.browser.clearCache`,
                    defaultMessage: `Clear cache`,
                    description: `Menu item that clears the in-app browser cache`,
                  }),
                }),
                (0, $.jsx)(q.Item, {
                  disabled: P.isClearing,
                  onSelect: () => P.onClear(`downloads`),
                  children: (0, $.jsx)(A, {
                    id: `settings.browserUse.browser.clearDownloads`,
                    defaultMessage: `Delete download history`,
                    description: `Button label to delete browser download history`,
                  }),
                }),
              ],
            })
          : null),
      (t[110] = P),
      (t[111] = et));
  let tt;
  t[112] !== fe || t[113] !== N
    ? ((tt =
        N == null
          ? null
          : (0, $.jsxs)($.Fragment, {
              children: [
                fe ? (0, $.jsx)(q.Separator, {}) : null,
                (0, $.jsx)(q.Item, {
                  onSelect: N,
                  children: (0, $.jsx)(A, {
                    id: `thread.browser.browserSettings`,
                    defaultMessage: `Browser settings`,
                    description: `Menu item that opens the in-app browser settings`,
                  }),
                }),
              ],
            })),
      (t[112] = fe),
      (t[113] = N),
      (t[114] = tt))
    : (tt = t[114]);
  let nt;
  return (
    t[115] !== i ||
    t[116] !== a ||
    t[117] !== C ||
    t[118] !== he ||
    t[119] !== ve ||
    t[120] !== ye ||
    t[121] !== xe ||
    t[122] !== Se ||
    t[123] !== Ve ||
    t[124] !== He ||
    t[125] !== Ue ||
    t[126] !== We ||
    t[127] !== Ge ||
    t[128] !== Ke ||
    t[129] !== qe ||
    t[130] !== Ye ||
    t[131] !== Xe ||
    t[132] !== Ze ||
    t[133] !== $e ||
    t[134] !== et ||
    t[135] !== tt
      ? ((nt = (0, $.jsxs)(Qe, {
          align: `end`,
          contentWidth: `menuWide`,
          dir: i,
          open: C,
          onOpenChange: a,
          onCloseAutoFocus: he,
          triggerButton: ve,
          children: [
            ye,
            xe,
            Se,
            Ce,
            Ve,
            He,
            Ue,
            We,
            Ge,
            Ke,
            qe,
            Ye,
            Xe,
            Ze,
            $e,
            et,
            tt,
          ],
        })),
        (t[115] = i),
        (t[116] = a),
        (t[117] = C),
        (t[118] = he),
        (t[119] = ve),
        (t[120] = ye),
        (t[121] = xe),
        (t[122] = Se),
        (t[123] = Ve),
        (t[124] = He),
        (t[125] = Ue),
        (t[126] = We),
        (t[127] = Ge),
        (t[128] = Ke),
        (t[129] = qe),
        (t[130] = Ye),
        (t[131] = Xe),
        (t[132] = Ze),
        (t[133] = $e),
        (t[134] = et),
        (t[135] = tt),
        (t[136] = nt))
      : (nt = t[136]),
    nt
  );
}
function xa(e) {
  return e.stopPropagation();
}
function Sa(e, t) {
  (e.preventDefault(), e.stopPropagation(), t());
}
var Ca, wa, $;
function Ta() {
  return (Ta = e(() => {
    ((Ca = st()),
      g(),
      _(),
      le(),
      ht(),
      (wa = De()),
      N(),
      F(),
      tt(),
      H(),
      _t(),
      Be(),
      R(),
      p(),
      mt(),
      ($ = J()));
  }))();
}
export {
  Jt as A,
  Tn as C,
  Yt as D,
  Cn as E,
  Rt as M,
  Vt as N,
  Qt as O,
  wn as S,
  on as T,
  Ar as _,
  la as a,
  kn as b,
  ki as c,
  Di as d,
  Oi as f,
  xr as g,
  wi as h,
  ya as i,
  It as j,
  Ht as k,
  Ti as l,
  pi as m,
  Ta as n,
  ha as o,
  Ei as p,
  ga as r,
  ji as s,
  ba as t,
  Mi as u,
  Nn as v,
  On as w,
  Mn as x,
  Fn as y,
};
//# sourceMappingURL=options-menu-view-69bdb98dca96.js.map
