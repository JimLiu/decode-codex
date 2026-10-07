import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  $yt as n,
  BT as r,
  C$ as i,
  D$ as a,
  H2 as o,
  Hcn as s,
  L7t as c,
  LE as l,
  Nin as u,
  Oin as d,
  P$ as f,
  R7t as p,
  RE as m,
  S$ as h,
  Stn as ee,
  Tst as g,
  U2 as _,
  Ucn as v,
  Uyt as te,
  cfn as y,
  dE as b,
  eA as x,
  eln as ne,
  f7t as S,
  fE as C,
  lv as w,
  m7t as re,
  ndn as ie,
  oE as ae,
  p8t as T,
  pE as oe,
  sE as se,
  sfn as E,
  tdn as ce,
  uv as le,
  vYt as ue,
  w$ as de,
  wst as D,
  xtn as fe,
  y$ as pe,
  y7t as O,
  zT as me,
} from "./app-shared-122c56612a72.js";
import {
  CI as he,
  GPn as k,
  GUt as ge,
  KPn as _e,
  OI as ve,
  TI as ye,
  Vjt as A,
  Xin as be,
  _I as xe,
  _In as Se,
  _Ln as Ce,
  _Ut as j,
  bGt as we,
  bI as Te,
  ban as Ee,
  cI as De,
  fpn as Oe,
  gI as ke,
  gIn as Ae,
  gUt as je,
  gan as Me,
  hI as M,
  hIn as Ne,
  iFn as N,
  iJt as Pe,
  lI as Fe,
  mI as Ie,
  mIn as Le,
  pIn as Re,
  ppn as P,
  qUt as ze,
  ran as F,
  sI as Be,
  sJt as I,
  uI as Ve,
  vGt as He,
  vI as Ue,
  vIn as We,
  vLn as Ge,
  wI as Ke,
  xI as qe,
  yI as Je,
} from "./app-initial-69cd8dbddec5.js";
import {
  Mt as Ye,
  Nt as Xe,
  df as Ze,
  uf as Qe,
} from "./app-primary-1a9a7a89414a.js";
import {
  r as $e,
  t as et,
} from "./right-panel-composer-overlay-alignment-27af3e83d4bd.js";
import { n as L, t as tt } from "./wheel-swipe-gesture-a0588361c8c1.js";
function nt(e, t) {
  let n = Symbol();
  return (
    e.set(R, t, n),
    () => {
      e.get(R, t) === n && e.set(R, t, null);
    }
  );
}
var R, rt;
function it() {
  return (it = e(() => {
    (S(),
      Ce(),
      Me(),
      N(),
      f(),
      (R = c(a, (e) => null)),
      (rt = p(a, ({ get: e }) => {
        let t = e(Ee.activeTab$)?.tabId;
        return t != null && e(k) && e(_e) && e(Ge) && e(R, t) != null;
      })));
  }))();
}
function at(e) {
  let t = (0, ct.c)(12),
    { isVisible: n, onClick: r, onWheel: i } = e,
    a = !n,
    o =
      n &&
      `group-hover/floating-composer:pointer-events-auto group-hover/floating-composer:translate-y-0 group-hover/floating-composer:delay-75 group-focus-within/floating-composer:pointer-events-auto group-focus-within/floating-composer:translate-y-0 group-focus-within/floating-composer:delay-0 focus-visible:pointer-events-auto focus-visible:translate-y-0 focus-visible:delay-0`,
    c;
  t[0] === o
    ? (c = t[1])
    : ((c = s(
        `composer-surface-chrome pointer-events-none absolute top-full left-1/2 z-0 mt-0.5 flex h-3 w-8 -translate-x-1/2 -translate-y-4 origin-top cursor-interaction items-center justify-center rounded-full bg-surface-elevated-secondary text-tertiary transition-[color,scale,translate] duration-basic ease-enter-snappy before:absolute before:-inset-x-2 before:-top-1 before:h-8 before:content-[''] hover:scale-105 hover:text-default focus:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 motion-reduce:transition-none`,
        o,
      )),
      (t[0] = o),
      (t[1] = c));
  let d = !n,
    f;
  t[2] === i
    ? (f = t[3])
    : ((f = (e) => st(e, `hide`, i)), (t[2] = i), (t[3] = f));
  let p;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, z.jsx)(l, { asset: D, "aria-hidden": !0 })), (t[4] = p))
    : (p = t[4]);
  let m;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, z.jsx)(`span`, {
        className: `sr-only`,
        children: (0, z.jsx)(u, { ...w.hideFloatingComposer }),
      })),
      (t[5] = m))
    : (m = t[5]);
  let h;
  return (
    t[6] !== r || t[7] !== a || t[8] !== c || t[9] !== d || t[10] !== f
      ? ((h = (0, z.jsxs)(`button`, {
          "aria-hidden": a,
          className: c,
          inert: d,
          type: `button`,
          onClick: r,
          onWheel: f,
          children: [p, m],
        })),
        (t[6] = r),
        (t[7] = a),
        (t[8] = c),
        (t[9] = d),
        (t[10] = f),
        (t[11] = h))
      : (h = t[11]),
    h
  );
}
function ot(e) {
  let t = (0, ct.c)(17),
    {
      isActive: n,
      isVisible: r,
      onClick: i,
      onPointerEnter: a,
      onPointerLeave: c,
      onTransitionEnd: l,
      onWheel: d,
    } = e,
    f = n !== void 0 && n,
    p = !r,
    m =
      r && f
        ? `pointer-events-auto translate-y-0`
        : `pointer-events-none translate-y-full`,
    h =
      r && !f
        ? `duration-relaxed ease-(--cubic-exit)`
        : `duration-basic ease-enter-snappy`,
    ee =
      r &&
      `group-focus-within/floating-composer-reveal-zone:pointer-events-auto group-focus-within/floating-composer-reveal-zone:translate-y-0 focus-visible:pointer-events-auto focus-visible:translate-y-0`,
    g;
  t[0] !== m || t[1] !== h || t[2] !== ee
    ? ((g = s(
        `group/floating-composer-reveal composer-surface-chrome relative flex h-7 w-15 origin-bottom cursor-interaction items-center justify-center rounded-t-2xl bg-surface-elevated-secondary text-codex-description transition-[height,scale,translate] hover:h-8 focus:outline-none focus-visible:h-8 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 motion-reduce:transition-none`,
        m,
        h,
        ee,
      )),
      (t[0] = m),
      (t[1] = h),
      (t[2] = ee),
      (t[3] = g))
    : (g = t[3]);
  let _ = !r,
    v;
  t[4] === d
    ? (v = t[5])
    : ((v = (e) => st(e, `reveal`, d)), (t[4] = d), (t[5] = v));
  let te;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, z.jsx)(o, {
        "aria-hidden": !0,
        className: `icon-xs shrink-0 opacity-60 transition-[color,rotate] duration-relaxed ease-enter-snappy group-hover/floating-composer-reveal:rotate-90 group-hover/floating-composer-reveal:text-secondary group-hover/floating-composer-reveal:opacity-100 group-focus-visible/floating-composer-reveal:rotate-90 group-focus-visible/floating-composer-reveal:text-secondary group-focus-visible/floating-composer-reveal:opacity-100 motion-reduce:transition-none`,
      })),
      (t[6] = te))
    : (te = t[6]);
  let y;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, z.jsx)(`span`, {
        className: `sr-only`,
        children: (0, z.jsx)(u, { ...w.showFloatingComposer }),
      })),
      (t[7] = y))
    : (y = t[7]);
  let b;
  return (
    t[8] !== i ||
    t[9] !== a ||
    t[10] !== c ||
    t[11] !== l ||
    t[12] !== p ||
    t[13] !== g ||
    t[14] !== _ ||
    t[15] !== v
      ? ((b = (0, z.jsxs)(`button`, {
          "aria-hidden": p,
          className: g,
          "data-testid": `floating-composer-reveal-handle`,
          inert: _,
          type: `button`,
          onClick: i,
          onPointerEnter: a,
          onPointerLeave: c,
          onTransitionEnd: l,
          onWheel: v,
          children: [te, y],
        })),
        (t[8] = i),
        (t[9] = a),
        (t[10] = c),
        (t[11] = l),
        (t[12] = p),
        (t[13] = g),
        (t[14] = _),
        (t[15] = v),
        (t[16] = b))
      : (b = t[16]),
    b
  );
}
function st(e, t, n) {
  !(t === `hide` ? e.deltaY < 0 : e.deltaY > 0) ||
    Math.abs(e.deltaY) <= Math.abs(e.deltaX) ||
    (e.stopPropagation(), n?.(e));
}
var ct, z;
function lt() {
  return (lt = e(() => {
    ((ct = E()), g(), v(), d(), le(), m(), _(), (z = ne()));
  }))();
}
function ut(e) {
  let t = (0, V.c)(19),
    {
      enabled: n,
      shouldRenderOverlay: r,
      isComposerPeeked: i,
      interactiveContentRef: a,
      composerGestureSurfaceRef: o,
      latestTurnContentRef: s,
      isCompact: c,
      hasComposerFocus: l,
      onLatestTurnExpandedChange: u,
    } = e,
    [d] = (0, H.useState)(B),
    f;
  t[0] !== o ||
  t[1] !== n ||
  t[2] !== d ||
  t[3] !== l ||
  t[4] !== a ||
  t[5] !== c ||
  t[6] !== i ||
  t[7] !== s ||
  t[8] !== u
    ? ((f = (e) => {
        d.handleWheel(e, {
          enabled: n && !i,
          interactiveContent: a.current,
          composerGestureSurface: o.current,
          latestTurnContent: s.current,
          isCompact: c,
          hasComposerFocus: l,
          onLatestTurnExpandedChange: u,
        });
      }),
      (t[0] = o),
      (t[1] = n),
      (t[2] = d),
      (t[3] = l),
      (t[4] = a),
      (t[5] = c),
      (t[6] = i),
      (t[7] = s),
      (t[8] = u),
      (t[9] = f))
    : (f = t[9]);
  let p = (0, H.useEffectEvent)(f),
    m;
  t[10] !== n || t[11] !== p || t[12] !== a || t[13] !== r
    ? ((m = () => {
        let e = a.current;
        if (!n || !r || e == null) return;
        let t = (e) => {
            p(e);
          },
          i = e.ownerDocument;
        return (
          i.addEventListener(`wheel`, t, { capture: !0, passive: !1 }),
          () => {
            i.removeEventListener(`wheel`, t, !0);
          }
        );
      }),
      (t[10] = n),
      (t[11] = p),
      (t[12] = a),
      (t[13] = r),
      (t[14] = m))
    : (m = t[14]);
  let h;
  return (
    t[15] !== n || t[16] !== a || t[17] !== r
      ? ((h = [n, a, r]), (t[15] = n), (t[16] = a), (t[17] = r), (t[18] = h))
      : (h = t[18]),
    (0, H.useEffect)(m, h),
    d
  );
}
function B() {
  return new pt();
}
var V, H, dt, ft, pt;
function mt() {
  return (mt = e(() => {
    ((V = E()),
      (H = y()),
      L(),
      (dt = 400),
      (ft = 150),
      (pt = class {
        swipeTracker = new tt();
        beginSwipe(e, t) {
          this.swipeTracker.begin(e, t === `peek` ? dt : ft);
        }
        handleWheel(
          e,
          {
            enabled: t,
            interactiveContent: n,
            composerGestureSurface: r,
            latestTurnContent: i,
            isCompact: a,
            hasComposerFocus: o,
            onLatestTurnExpandedChange: s,
          },
        ) {
          if (
            !t ||
            Math.abs(e.deltaY) <= Math.abs(e.deltaX) ||
            !(e.target instanceof Element) ||
            n == null ||
            r == null
          )
            return;
          let c = r.contains(e.target)
            ? e.target
            : n.ownerDocument.elementFromPoint?.(e.clientX, e.clientY);
          if (!(c instanceof Element) || !r.contains(c) || i?.contains(c))
            return;
          let l = r.querySelector(`[data-codex-composer]`),
            u = l?.parentElement;
          if (a) {
            e.deltaY > 0 &&
              l != null &&
              (e.preventDefault(),
              e.stopPropagation(),
              this.beginSwipe(e, `composer`),
              l.focus());
            return;
          }
          if (this.swipeTracker.isContinuation(e)) {
            (e.preventDefault(), e.stopPropagation());
            return;
          }
          o &&
            u != null &&
            u.scrollHeight <= u.clientHeight &&
            s != null &&
            (e.preventDefault(), e.stopPropagation(), s(e.deltaY > 0));
        }
      }));
  }))();
}
function ht(e, t) {
  let n = (0, gt.c)(3),
    r;
  n[0] !== e || n[1] !== t
    ? ((r = () => {
        if (e == null || t == null) return `ready`;
        let n = je.getSnapshot(e, t);
        return n == null ||
          n.tabType !== T.WEB ||
          n.url.trim().length === 0 ||
          n.isSuspended ||
          n.securityState != null
          ? `unavailable`
          : n.isLoading
            ? `loading`
            : `ready`;
      }),
      (n[0] = e),
      (n[1] = t),
      (n[2] = r))
    : (r = n[2]);
  let i = r;
  return (0, U.useSyncExternalStore)(je.subscribe, i, i);
}
var gt, U;
function _t() {
  return (_t = e(() => {
    ((gt = E()), ue(), (U = y()), j());
  }))();
}
var W, vt, yt;
function G() {
  return (G = e(() => {
    ((W = `_Overlay_4xrhc_1`),
      (vt = `_composerOverlayEnter_4xrhc_65`),
      (yt = { Overlay: W, composerOverlayEnter: vt }));
  }))();
}
function bt(e) {
  let i = (0, wt.c)(218),
    {
      children: o,
      expandComposerContentImmediately: c,
      forceExpanded: l,
      inline: u,
      isHidden: d,
      latestTurnContentRef: f,
      reserveFullComposerHeight: p,
      onLatestTurnExpandedChange: m,
    } = e,
    g = c !== void 0 && c,
    _ = l !== void 0 && l,
    v = u !== void 0 && u,
    te = d !== void 0 && d,
    y = p !== void 0 && p,
    b = re(a),
    x = O(rt) || te,
    ne = (0, K.useContext)(ge),
    S = r(),
    w = oe(),
    T = (0, K.useContext)(He),
    se = O($e),
    E = (0, K.useContext)(Qe),
    ce = (0, K.useContext)(Le),
    le = (0, K.useContext)(Ne),
    ue = (0, K.useContext)(Re),
    D = O(Ee.activeTab$),
    fe =
      y ||
      D?.tabType.kind === `latex-document` ||
      D?.tabType.kind === `image-preview`,
    me;
  i[0] !== D || i[1] !== v
    ? ((me = v ? null : h(D)), (i[0] = D), (i[1] = v), (i[2] = me))
    : (me = i[2]);
  let k = me,
    _e = O(Se),
    A = k != null && _e === k,
    Ce;
  i[3] === b ? (Ce = i[4]) : ((Ce = pe(b)), (i[3] = b), (i[4] = Ce));
  let j = Ce,
    we = ht(j, k),
    Ae = we === `ready`,
    je = O(Ge),
    Me;
  i[5] !== D || i[6] !== v || i[7] !== je
    ? ((Me = !v && de(D) && je),
      (i[5] = D),
      (i[6] = v),
      (i[7] = je),
      (i[8] = Me))
    : (Me = i[8]);
  let M = Me,
    N = O(M ? We : !1),
    P = O(Je),
    ze = O(Ke),
    F = M && Ae && ze && !P && !N,
    I = O(he),
    Xe = O(Te),
    Ze = (0, K.useRef)(null),
    et = (0, K.useRef)(null),
    L = (0, K.useRef)(null),
    [tt, nt] = (0, K.useState)(null),
    R = (0, K.useRef)(null),
    it = (0, K.useRef)(null),
    st = (0, K.useRef)(null),
    ct = f ?? st,
    z = (0, K.useRef)(!1),
    lt = (0, K.useRef)(N),
    B = (0, K.useRef)(null),
    V = (0, K.useRef)(null),
    H = (0, K.useRef)(null),
    [dt, ft] = (0, K.useState)(0),
    [pt, mt] = (0, K.useState)(null),
    [gt, U] = (0, K.useState)(!1),
    [_t, W] = (0, K.useState)(!1),
    [vt, G] = (0, K.useState)(!0),
    bt;
  i[9] === k
    ? (bt = i[10])
    : ((bt = { browserTabId: k, shouldAnimate: !0 }), (i[9] = k), (i[10] = bt));
  let [Dt, Ot] = (0, K.useState)(bt),
    kt = Dt.browserTabId !== k,
    J = Dt.shouldAnimate && !kt;
  kt && (Ot({ browserTabId: k, shouldAnimate: !1 }), G(!0));
  let At = m != null,
    jt = !x && M && Ae,
    Y = !v && (!M || !Ae || P || N),
    Mt;
  i[11] !== I || i[12] !== Y
    ? ((Mt = Ct(Y, I)), (i[11] = I), (i[12] = Y), (i[13] = Mt))
    : (Mt = i[13]);
  let Nt = Mt,
    Pt = F ? 16 : Y ? 118 + dt : 0,
    X = !v && (Nt !== `hidden` || F),
    Z = !v && Nt === `visible`,
    Q;
  i[14] !== _ || i[15] !== A || i[16] !== N || i[17] !== M
    ? ((Q = `default`),
      M && (Q = _ || A || N ? `expanded` : `compact`),
      (i[14] = _),
      (i[15] = A),
      (i[16] = N),
      (i[17] = M),
      (i[18] = Q))
    : (Q = i[18]);
  let [Ft, It] = (0, K.useState)(Q);
  Ft !== Q &&
    (It(Q), Ft === `compact` && Q === `expanded` && !S && J && !g && G(!1));
  let Lt = !v && (Nt === `entering` || Nt === `exiting`),
    Rt = Lt ? Xe : Pt,
    zt = M ? 0 : Rt,
    Bt = M ? `0px` : `${118 - Math.min(Rt, 118)}px`,
    Vt;
  i[19] !== zt || i[20] !== T?.style
    ? ((Vt = () => {
        T?.style.setProperty(Ve, `${zt}px`);
      }),
      (i[19] = zt),
      (i[20] = T?.style),
      (i[21] = Vt))
    : (Vt = i[21]);
  let Ht = (0, K.useEffectEvent)(Vt),
    Ut;
  i[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ut = () => {
        H.current != null &&
          (window.clearTimeout(H.current), (H.current = null));
      }),
      (i[22] = Ut))
    : (Ut = i[22]);
  let Wt = Ut,
    Gt;
  i[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Gt = () => {
        (Wt(),
          W(!0),
          (H.current = window.setTimeout(() => {
            ((H.current = null), U(!1), W(!1));
          }, Et)));
      }),
      (i[23] = Gt))
    : (Gt = i[23]);
  let Kt = Gt,
    qt;
  i[24] === m
    ? (qt = i[25])
    : ((qt = () => {
        m?.(!1);
      }),
      (i[24] = m),
      (i[25] = qt));
  let Jt = (0, K.useEffectEvent)(qt),
    Yt;
  i[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Yt = (e, t) => {
        if (t) {
          (Wt(), W(!1), mt(e));
          return;
        }
        (mt(null), U(!1));
      }),
      (i[26] = Yt))
    : (Yt = i[26]);
  let Xt = (0, K.useEffectEvent)(Yt),
    Zt;
  i[27] !== se ||
  i[28] !== F ||
  i[29] !== T ||
  i[30] !== b ||
  i[31] !== fe ||
  i[32] !== Y ||
  i[33] !== w
    ? ((Zt = () => {
        let e = Ze.current,
          t = T?.getBoundingClientRect();
        if (t != null && e != null) {
          let n = {
            height: `${C(t.height, w)}px`,
            left: `${C(se?.left ?? t.left, w)}px`,
            top: `${C(t.top, w)}px`,
            width: `${C(se?.width ?? t.width, w)}px`,
          };
          (Object.assign(e.style, n),
            et.current != null && Object.assign(et.current.style, n));
        }
        let n = F ? null : L.current?.getBoundingClientRect(),
          r = t == null || n == null ? 0 : Math.max(0, C(t.right - n.right, w));
        b.get(qe) !== r && b.set(qe, r);
        let i =
            F || L.current == null
              ? null
              : L.current.querySelector(Tt)?.getBoundingClientRect(),
          a = i == null ? 0 : Math.max(0, Math.ceil(C(i.height, w))),
          o =
            L.current
              ?.querySelector(`[data-above-composer-portal]`)
              ?.getBoundingClientRect().height ?? 0,
          s = a + Math.ceil(C(o, w));
        ft(
          Math.max(
            s,
            (fe || se != null) && n != null
              ? Math.ceil(C(n.height, w)) - 102
              : 0,
          ),
        );
        let c =
          (n == null ? 0 : Math.max(0, Math.ceil(C(n.height - o, w)))) >
            102 + a ||
          L.current?.querySelector(
            `[aria-haspopup="dialog"][aria-expanded="true"]`,
          ) != null;
        b.get(xe) !== c && b.set(xe, c);
        let l = Y ? De + a : 0;
        T?.style.setProperty(Be, `0 0 ${l}px`);
      }),
      (i[27] = se),
      (i[28] = F),
      (i[29] = T),
      (i[30] = b),
      (i[31] = fe),
      (i[32] = Y),
      (i[33] = w),
      (i[34] = Zt))
    : (Zt = i[34]);
  let $ = Zt,
    Qt,
    $t;
  (i[35] !== v || i[36] !== b
    ? ((Qt = () => {
        if (!v)
          return () => {
            (((b.value.routeKind !== `home` &&
              b.value.routeKind !== `new-thread-panel`) ||
              b.get(n) == null) &&
              b.set(Se, null),
              Ie(b),
              b.get(Te) !== 0 && b.set(Te, 0),
              b.get(qe) !== 0 && b.set(qe, 0),
              b.get(Ue) && b.set(Ue, !1),
              b.get(xe) && b.set(xe, !1),
              B.current != null && window.cancelAnimationFrame(B.current),
              V.current != null && window.cancelAnimationFrame(V.current),
              H.current != null && window.clearTimeout(H.current));
          };
      }),
      ($t = [v, b]),
      (i[35] = v),
      (i[36] = b),
      (i[37] = Qt),
      (i[38] = $t))
    : ((Qt = i[37]), ($t = i[38])),
    (0, K.useLayoutEffect)(Qt, $t));
  let en, tn;
  (i[39] !== we || i[40] !== ze || i[41] !== P || i[42] !== M || i[43] !== b
    ? ((en = () => {
        M &&
          we === `unavailable` &&
          ze &&
          !P &&
          ke(b, { prefersReducedMotion: !0 });
      }),
      (tn = [we, ze, P, b, M]),
      (i[39] = we),
      (i[40] = ze),
      (i[41] = P),
      (i[42] = M),
      (i[43] = b),
      (i[44] = en),
      (i[45] = tn))
    : ((en = i[44]), (tn = i[45])),
    (0, K.useLayoutEffect)(en, tn));
  let nn, rn;
  (i[46] !== k || i[47] !== M
    ? ((nn = () => {
        if (!M || k == null) return;
        let e = it.current,
          t = e?.ownerDocument.activeElement;
        t instanceof HTMLElement &&
          e?.contains(t) &&
          ((z.current = !0), t.blur(), (z.current = !1));
      }),
      (rn = [k, M]),
      (i[46] = k),
      (i[47] = M),
      (i[48] = nn),
      (i[49] = rn))
    : ((nn = i[48]), (rn = i[49])),
    (0, K.useLayoutEffect)(nn, rn));
  let an;
  i[50] !== A || i[51] !== M || i[52] !== Y
    ? ((an = () => {
        M && A && Y && be();
      }),
      (i[50] = A),
      (i[51] = M),
      (i[52] = Y),
      (i[53] = an))
    : (an = i[53]);
  let on = (0, K.useEffectEvent)(an),
    sn;
  i[54] !== N || i[55] !== on
    ? ((sn = () => {
        let e = lt.current;
        ((lt.current = N), e && !N && on());
      }),
      (i[54] = N),
      (i[55] = on),
      (i[56] = sn))
    : (sn = i[56]);
  let cn;
  (i[57] === N ? (cn = i[58]) : ((cn = [N]), (i[57] = N), (i[58] = cn)),
    (0, K.useEffect)(sn, cn));
  let ln, un;
  (i[59] !== v || i[60] !== T || i[61] !== b || i[62] !== X || i[63] !== $
    ? ((ln = () => {
        if (v) return;
        if (!X) {
          (b.get(qe) !== 0 && b.set(qe, 0), b.get(xe) && b.set(xe, !1));
          return;
        }
        $();
        let e = L.current;
        if (e == null || typeof ResizeObserver > `u`) return;
        let t = new ResizeObserver($),
          n = new MutationObserver($);
        return (
          n.observe(e, {
            attributes: !0,
            attributeFilter: [`aria-expanded`],
            childList: !0,
            subtree: !0,
          }),
          t.observe(e),
          T != null && t.observe(T),
          window.addEventListener(`resize`, $),
          () => {
            (t.disconnect(),
              n.disconnect(),
              window.removeEventListener(`resize`, $));
          }
        );
      }),
      (un = [v, T, b, X, $]),
      (i[59] = v),
      (i[60] = T),
      (i[61] = b),
      (i[62] = X),
      (i[63] = $),
      (i[64] = ln),
      (i[65] = un))
    : ((ln = i[64]), (un = i[65])),
    (0, K.useLayoutEffect)(ln, un));
  let dn;
  i[66] !== Ht || i[67] !== T || i[68] !== X
    ? ((dn = () => {
        if (X && T != null)
          return (
            T.style.setProperty(Fe, `102px`),
            Ht(),
            () => {
              (T.style.removeProperty(Fe),
                T.style.removeProperty(Ve),
                T.style.removeProperty(Be));
            }
          );
      }),
      (i[66] = Ht),
      (i[67] = T),
      (i[68] = X),
      (i[69] = dn))
    : (dn = i[69]);
  let fn;
  (i[70] !== T || i[71] !== X
    ? ((fn = [T, X]), (i[70] = T), (i[71] = X), (i[72] = fn))
    : (fn = i[72]),
    (0, K.useLayoutEffect)(dn, fn));
  let pn, mn;
  (i[73] !== v || i[74] !== P || i[75] !== M || i[76] !== I || i[77] !== b
    ? ((pn = () => {
        v ||
          M ||
          (I !== `entering` && I !== `exiting`) ||
          (Ie(b), b.set(he, P ? `visible` : `hidden`));
      }),
      (mn = [v, P, M, I, b]),
      (i[73] = v),
      (i[74] = P),
      (i[75] = M),
      (i[76] = I),
      (i[77] = b),
      (i[78] = pn),
      (i[79] = mn))
    : ((pn = i[78]), (mn = i[79])),
    (0, K.useLayoutEffect)(pn, mn));
  let hn, gn;
  (i[80] !== v || i[81] !== Lt || i[82] !== b || i[83] !== Pt
    ? ((hn = () => {
        !v && !Lt && ye(b, Pt);
      }),
      (gn = [v, Lt, b, Pt]),
      (i[80] = v),
      (i[81] = Lt),
      (i[82] = b),
      (i[83] = Pt),
      (i[84] = hn),
      (i[85] = gn))
    : ((hn = i[84]), (gn = i[85])),
    (0, K.useLayoutEffect)(hn, gn));
  let _n, vn;
  (i[86] !== zt || i[87] !== T || i[88] !== X
    ? ((_n = () => {
        X && T != null && T.style.setProperty(Ve, `${zt}px`);
      }),
      (vn = [zt, T, X]),
      (i[86] = zt),
      (i[87] = T),
      (i[88] = X),
      (i[89] = _n),
      (i[90] = vn))
    : ((_n = i[89]), (vn = i[90])),
    (0, K.useLayoutEffect)(_n, vn));
  let yn = Q === `compact`,
    bn;
  i[91] !== A ||
  i[92] !== F ||
  i[93] !== M ||
  i[94] !== ct ||
  i[95] !== m ||
  i[96] !== X ||
  i[97] !== yn
    ? ((bn = {
        enabled: M,
        shouldRenderOverlay: X,
        isComposerPeeked: F,
        interactiveContentRef: R,
        composerGestureSurfaceRef: it,
        latestTurnContentRef: ct,
        isCompact: yn,
        hasComposerFocus: A,
        onLatestTurnExpandedChange: m,
      }),
      (i[91] = A),
      (i[92] = F),
      (i[93] = M),
      (i[94] = ct),
      (i[95] = m),
      (i[96] = X),
      (i[97] = yn),
      (i[98] = bn))
    : (bn = i[98]);
  let xn = ut(bn),
    Sn;
  i[99] !== Jt || i[100] !== At || i[101] !== x || i[102] !== Z
    ? ((Sn = () => {
        if (x || !At || !Z) return;
        let e = (e) => {
          let t = e.target;
          t instanceof Node && (R.current?.contains(t) || St(t) || Jt());
        };
        return (
          document.addEventListener(`pointerdown`, e, !0),
          () => {
            document.removeEventListener(`pointerdown`, e, !0);
          }
        );
      }),
      (i[99] = Jt),
      (i[100] = At),
      (i[101] = x),
      (i[102] = Z),
      (i[103] = Sn))
    : (Sn = i[103]);
  let Cn;
  (i[104] !== At || i[105] !== x || i[106] !== Z
    ? ((Cn = [At, x, Z]),
      (i[104] = At),
      (i[105] = x),
      (i[106] = Z),
      (i[107] = Cn))
    : (Cn = i[107]),
    (0, K.useEffect)(Sn, Cn));
  let wn;
  i[108] !== j || i[109] !== k || i[110] !== Xt || i[111] !== F || i[112] !== w
    ? ((wn = () => {
        let e = t?.browserHost;
        if (!F || k == null || j == null || e == null) return;
        let n = ie.subscribe(
          `browser-sidebar-floating-composer-reveal`,
          (e) => {
            e.browserTabId === k &&
              e.conversationId === j &&
              Xt(e.browserTabId, e.isPointerNearBottom);
          },
        );
        return (
          e.setFloatingComposerRevealTracking({
            activationHeightPx: 48 * w,
            browserTabId: k,
            conversationId: j,
            enabled: !0,
          }),
          () => {
            (n(),
              e.setFloatingComposerRevealTracking({
                activationHeightPx: 48 * w,
                browserTabId: k,
                conversationId: j,
                enabled: !1,
              }));
          }
        );
      }),
      (i[108] = j),
      (i[109] = k),
      (i[110] = Xt),
      (i[111] = F),
      (i[112] = w),
      (i[113] = wn))
    : (wn = i[113]);
  let Tn;
  (i[114] !== j || i[115] !== k || i[116] !== F || i[117] !== w
    ? ((Tn = [j, k, F, w]),
      (i[114] = j),
      (i[115] = k),
      (i[116] = F),
      (i[117] = w),
      (i[118] = Tn))
    : (Tn = i[118]),
    (0, K.useEffect)(wn, Tn));
  let En = ne ?? `0px`,
    Dn;
  i[119] === En
    ? (Dn = i[120])
    : ((Dn = {
        "--right-panel-composer-overlay-bottom-panel-height": En,
        bottom: `var(--right-panel-composer-overlay-bottom-panel-height)`,
      }),
      (i[119] = En),
      (i[120] = Dn));
  let On = Dn,
    kn = `translateY(${Bt})`,
    An;
  i[121] !== On || i[122] !== kn
    ? ((An = { ...On, transform: kn }),
      (i[121] = On),
      (i[122] = kn),
      (i[123] = An))
    : (An = i[123]);
  let jn = An,
    Mn;
  i[124] !== k || i[125] !== m || i[126] !== S || i[127] !== b || i[128] !== w
    ? ((Mn = (e) => {
        m?.(!1);
        let t = e.type === `click` && e.detail === 0,
          n =
            et.current?.firstElementChild?.getBoundingClientRect().bottom ??
            window.innerHeight;
        (k != null &&
          !t &&
          e.clientY <= n &&
          n - e.clientY <= 48 * w &&
          (mt(k), Kt()),
          ve(b, { prefersReducedMotion: S || t }));
      }),
      (i[124] = k),
      (i[125] = m),
      (i[126] = S),
      (i[127] = b),
      (i[128] = w),
      (i[129] = Mn))
    : (Mn = i[129]);
  let Nn = Mn,
    Pn;
  i[130] !== S || i[131] !== b
    ? ((Pn = (e) => {
        (Wt(),
          mt(null),
          U(!1),
          W(!1),
          ke(b, {
            prefersReducedMotion: S || (e.type === `click` && e.detail === 0),
          }),
          be());
      }),
      (i[130] = S),
      (i[131] = b),
      (i[132] = Pn))
    : (Pn = i[132]);
  let Fn = Pn,
    In;
  i[133] !== k || i[134] !== Q || i[135] !== b
    ? ((In = () => {
        Q === `compact` &&
          k != null &&
          h(b.get(Ee.activeTab$)) === k &&
          (ke(b, { prefersReducedMotion: !0 }), b.set(Se, k), be());
      }),
      (i[133] = k),
      (i[134] = Q),
      (i[135] = b),
      (i[136] = In))
    : (In = i[136]);
  let Ln = In,
    Rn;
  i[137] !== k || i[138] !== M || i[139] !== m || i[140] !== b || i[141] !== J
    ? ((Rn = () => {
        (!J && !z.current && Ot({ browserTabId: k, shouldAnimate: !0 }),
          b.set(Se, null),
          M && !z.current && m?.(!1));
      }),
      (i[137] = k),
      (i[138] = M),
      (i[139] = m),
      (i[140] = b),
      (i[141] = J),
      (i[142] = Rn))
    : (Rn = i[142]);
  let zn = Rn,
    Bn = !M && !Z,
    Vn = M ? `floating` : `default`,
    Hn = M ? `pb-8` : `pb-4`,
    Un;
  i[143] === Hn
    ? (Un = i[144])
    : ((Un = s(Pe, Hn)), (i[143] = Hn), (i[144] = Un));
  let Wn =
      !S &&
      J &&
      `transition-[max-width,opacity] duration-basic ease-enter-snappy`,
    Gn = F || Q === `compact` ? `max-w-56` : `max-w-full`,
    Kn = F ? `opacity-0` : `opacity-100`,
    qn;
  i[145] !== Wn || i[146] !== Gn || i[147] !== Kn
    ? ((qn = s(`mx-auto w-full`, Wn, Gn, Kn)),
      (i[145] = Wn),
      (i[146] = Gn),
      (i[147] = Kn),
      (i[148] = qn))
    : (qn = i[148]);
  let Jn;
  i[149] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Jn = (e) => {
        e.target === e.currentTarget && e.propertyName === `max-width` && G(!0);
      }),
      (i[149] = Jn))
    : (Jn = i[149]);
  let Yn = Z ? `pointer-events-auto` : `pointer-events-none`,
    Xn;
  i[150] === Yn
    ? (Xn = i[151])
    : ((Xn = s(`group/floating-composer relative isolate`, Yn)),
      (i[150] = Yn),
      (i[151] = Xn));
  let Zn;
  i[152] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Zn = (0, q.jsx)(`div`, { ref: nt, className: `contents` })),
      (i[152] = Zn))
    : (Zn = i[152]);
  let Qn;
  i[153] !== jt || i[154] !== Nn || i[155] !== Z
    ? ((Qn = jt
        ? (0, q.jsx)(at, { isVisible: Z, onClick: Nn, onWheel: Nn })
        : null),
      (i[153] = jt),
      (i[154] = Nn),
      (i[155] = Z),
      (i[156] = Qn))
    : (Qn = i[156]);
  let $n;
  i[157] !== x || i[158] !== Xn || i[159] !== Qn
    ? (($n = (0, q.jsxs)(`div`, {
        ref: R,
        className: Xn,
        hidden: x,
        inert: x,
        children: [Zn, Qn],
      })),
      (i[157] = x),
      (i[158] = Xn),
      (i[159] = Qn),
      (i[160] = $n))
    : ($n = i[160]);
  let er;
  i[161] !== qn || i[162] !== $n
    ? ((er = (0, q.jsx)(`div`, {
        ref: L,
        "data-right-panel-composer-overlay-content": `true`,
        className: qn,
        onTransitionEnd: Jn,
        children: $n,
      })),
      (i[161] = qn),
      (i[162] = $n),
      (i[163] = er))
    : (er = i[163]);
  let tr;
  i[164] !== Un || i[165] !== er
    ? ((tr = (0, q.jsx)(`div`, { className: Un, children: er })),
      (i[164] = Un),
      (i[165] = er),
      (i[166] = tr))
    : (tr = i[166]);
  let nr;
  i[167] !== Nt ||
  i[168] !== F ||
  i[169] !== jn ||
  i[170] !== Bn ||
  i[171] !== Vn ||
  i[172] !== tr
    ? ((nr = (0, q.jsx)(ee.div, {
        "aria-hidden": Bn,
        className: yt.Overlay,
        "data-composer-peeked": F,
        "data-presentation": Vn,
        "data-testid": `right-panel-composer-overlay`,
        "data-transition-state": Nt,
        style: jn,
        children: tr,
      })),
      (i[167] = Nt),
      (i[168] = F),
      (i[169] = jn),
      (i[170] = Bn),
      (i[171] = Vn),
      (i[172] = tr),
      (i[173] = nr))
    : (nr = i[173]);
  let rr = nr,
    ir;
  i[174] !== k ||
  i[175] !== On ||
  i[176] !== jt ||
  i[177] !== xn ||
  i[178] !== Fn ||
  i[179] !== pt ||
  i[180] !== F ||
  i[181] !== gt ||
  i[182] !== _t
    ? ((ir = jt
        ? (0, q.jsx)(ee.div, {
            className: `group/floating-composer-reveal-zone pointer-events-none absolute inset-x-0 z-[42] flex h-12 items-end justify-center overflow-hidden`,
            style: On,
            children: (0, q.jsx)(ot, {
              isActive: pt === k || gt || _t,
              isVisible: F,
              onPointerEnter: () => {
                (Wt(), W(!1), U(!0));
              },
              onPointerLeave: () => U(!1),
              onTransitionEnd: (e) => {
                e.target === e.currentTarget &&
                  e.propertyName === `translate` &&
                  _t &&
                  (Wt(), W(!1));
              },
              onWheel: (e) => {
                (xn.beginSwipe(e, `peek`), Fn(e));
              },
              onClick: Fn,
            }),
          })
        : null),
      (i[174] = k),
      (i[175] = On),
      (i[176] = jt),
      (i[177] = xn),
      (i[178] = Fn),
      (i[179] = pt),
      (i[180] = F),
      (i[181] = gt),
      (i[182] = _t),
      (i[183] = ir))
    : (ir = i[183]);
  let ar = ir,
    or;
  i[184] !== M || i[185] !== T || i[186] !== rr || i[187] !== ar || i[188] !== w
    ? ((or =
        T == null
          ? (0, q.jsxs)(q.Fragment, { children: [rr, ar] })
          : (0, q.jsxs)(ae, {
              container: T.ownerDocument.body,
              children: [
                (0, q.jsx)(`div`, {
                  ref: Ze,
                  className: s(
                    `pointer-events-none fixed z-[41]`,
                    M ? `overflow-hidden` : `overflow-visible`,
                  ),
                  "data-testid": `right-panel-composer-overlay-host`,
                  style: { zoom: w },
                  children: rr,
                }),
                ar == null
                  ? null
                  : (0, q.jsx)(`div`, {
                      ref: et,
                      className: `pointer-events-none fixed z-[42] overflow-hidden`,
                      style: { zoom: w },
                      children: ar,
                    }),
              ],
            })),
      (i[184] = M),
      (i[185] = T),
      (i[186] = rr),
      (i[187] = ar),
      (i[188] = w),
      (i[189] = or))
    : (or = i[189]);
  let sr = X ? or : null,
    cr = v ? null : tt,
    lr;
  i[190] !== k ||
  i[191] !== o ||
  i[192] !== Q ||
  i[193] !== g ||
  i[194] !== Ln ||
  i[195] !== zn ||
  i[196] !== A ||
  i[197] !== N ||
  i[198] !== ue ||
  i[199] !== ce ||
  i[200] !== le ||
  i[201] !== v ||
  i[202] !== F ||
  i[203] !== vt ||
  i[204] !== M ||
  i[205] !== T ||
  i[206] !== S ||
  i[207] !== b ||
  i[208] !== J ||
  i[209] !== X ||
  i[210] !== E
    ? ((lr =
        v || X
          ? (0, q.jsx)(Re, {
              value: v ? ue : F,
              children: (0, q.jsx)(Ne, {
                value: v
                  ? le
                  : {
                      activeBrowserTabId: k,
                      isExpanding: Q === `expanded` && !vt && J,
                      isInsideOverlay: !0,
                      onAttachmentAdded: Ln,
                      shouldAnimate: J,
                    },
                children: (0, q.jsx)(Le, {
                  value: v ? ce : Q,
                  children: (0, q.jsx)(`div`, {
                    ref: it,
                    "aria-hidden": F,
                    className: s(
                      v
                        ? `contents`
                        : `relative z-10 min-w-0 transition-opacity duration-basic ease-enter-snappy motion-reduce:transition-none`,
                      !v && (F ? `opacity-0` : `opacity-100`),
                    ),
                    "data-prevent-composer-focus-restoration": N && !A,
                    inert: F,
                    onPointerDownCapture: (e) => {
                      v ||
                        (e.target instanceof Element &&
                          e.target.closest(
                            `:disabled, [aria-disabled="true"]`,
                          ) != null &&
                          e.preventDefault());
                    },
                    onFocusCapture: () => {
                      M &&
                        !F &&
                        (J || Ot({ browserTabId: k, shouldAnimate: !0 }),
                        V.current != null &&
                          (window.cancelAnimationFrame(V.current),
                          (V.current = null)),
                        !S && Q === `compact` && !g
                          ? (G(!1),
                            B.current != null &&
                              window.cancelAnimationFrame(B.current),
                            (B.current = window.requestAnimationFrame(() => {
                              B.current = window.requestAnimationFrame(() => {
                                B.current = null;
                                let e = L.current;
                                if (e?.getAnimations?.().some(xt)) return;
                                let t = e?.parentElement;
                                if (e != null && t != null) {
                                  let n = window.getComputedStyle(t),
                                    r =
                                      t.clientWidth -
                                      Number.parseFloat(n.paddingLeft) -
                                      Number.parseFloat(n.paddingRight);
                                  if (
                                    r > 0 &&
                                    e.getBoundingClientRect().width < r - 1
                                  )
                                    return;
                                }
                                G(!0);
                              });
                            })))
                          : g && G(!0),
                        (!N || A) && b.set(Se, k));
                    },
                    onBlurCapture: (e) => {
                      if (
                        v ||
                        (N && A) ||
                        (M && e.target.closest(`[inert]`) != null)
                      )
                        return;
                      let t = e.relatedTarget;
                      if (
                        !(
                          t instanceof Element &&
                          (R.current?.contains(t) ||
                            St(t) ||
                            (t.closest(`[data-radix-popper-content-wrapper]`) !=
                              null &&
                              e.currentTarget.querySelector(
                                `[aria-haspopup][data-state="open"]`,
                              ) != null))
                        )
                      ) {
                        if (t == null && M && !z.current) {
                          if (b.get(Oe) === !1) return;
                          (V.current != null &&
                            window.cancelAnimationFrame(V.current),
                            (V.current = window.requestAnimationFrame(() => {
                              ((V.current = null), b.get(Oe) !== !1 && zn());
                            })));
                          return;
                        }
                        zn();
                      }
                    },
                    children: (0, q.jsx)(Qe, {
                      value: M ? (T ?? E) : E,
                      children: o,
                    }),
                  }),
                }),
              }),
            })
          : null),
      (i[190] = k),
      (i[191] = o),
      (i[192] = Q),
      (i[193] = g),
      (i[194] = Ln),
      (i[195] = zn),
      (i[196] = A),
      (i[197] = N),
      (i[198] = ue),
      (i[199] = ce),
      (i[200] = le),
      (i[201] = v),
      (i[202] = F),
      (i[203] = vt),
      (i[204] = M),
      (i[205] = T),
      (i[206] = S),
      (i[207] = b),
      (i[208] = J),
      (i[209] = X),
      (i[210] = E),
      (i[211] = lr))
    : (lr = i[211]);
  let ur;
  i[212] !== cr || i[213] !== lr
    ? ((ur = (0, q.jsx)(Ye, { target: cr, children: lr })),
      (i[212] = cr),
      (i[213] = lr),
      (i[214] = ur))
    : (ur = i[214]);
  let dr;
  return (
    i[215] !== sr || i[216] !== ur
      ? ((dr = (0, q.jsxs)(q.Fragment, { children: [sr, ur] })),
        (i[215] = sr),
        (i[216] = ur),
        (i[217] = dr))
      : (dr = i[217]),
    dr
  );
}
function xt(e) {
  return (
    `transitionProperty` in e &&
    e.transitionProperty === `max-width` &&
    e.playState === `running`
  );
}
function St(e) {
  return (
    e instanceof Element &&
    e.closest(`[role="dialog"], [role="alertdialog"]`) != null &&
    e.ownerDocument.querySelector(
      `[data-right-panel-composer-overlay-content="true"] [aria-haspopup="dialog"][aria-expanded="true"]`,
    ) != null
  );
}
function Ct(e, t) {
  return e
    ? t === `entering`
      ? `entering`
      : `visible`
    : t === `exiting`
      ? `exiting`
      : `hidden`;
}
var wt, K, q, Tt, Et;
function Dt() {
  return (Dt = e(() => {
    ((wt = E()),
      v(),
      fe(),
      S(),
      ue(),
      (K = y()),
      ze(),
      we(),
      Ce(),
      Me(),
      P(),
      b(),
      i(),
      A(),
      Ze(),
      F(),
      Xe(),
      se(),
      me(),
      it(),
      ce(),
      x(),
      f(),
      te(),
      lt(),
      mt(),
      et(),
      Ae(),
      M(),
      I(),
      _t(),
      G(),
      (q = ne()),
      (Tt = `[data-right-panel-composer-overlay-safe-area-header="true"]`),
      (Et = 150));
  }))();
}
export { nt as i, Dt as n, it as r, bt as t };
//# sourceMappingURL=right-panel-composer-overlay-89ea93325c48.js.map
