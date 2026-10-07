import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $x as t,
  B3 as n,
  BT as r,
  ET as i,
  Fv as a,
  GJt as o,
  Gv as s,
  Gx as c,
  Hcn as l,
  IT as u,
  Iv as ee,
  Jc as te,
  KJt as d,
  Kv as f,
  LE as p,
  ME as m,
  Oin as h,
  PE as g,
  QT as _,
  Qc as ne,
  Qcn as re,
  RE as ie,
  Rin as ae,
  Stn as oe,
  TT as se,
  Ucn as ce,
  Ux as v,
  XT as y,
  Xc as le,
  Yc as ue,
  Zc as de,
  _C as fe,
  _tn as pe,
  aE as me,
  cE as he,
  cfn as ge,
  dE as _e,
  eln as ve,
  f7t as b,
  fE as ye,
  iE as be,
  itn as xe,
  jT as Se,
  kE as Ce,
  lE as we,
  ltn as Te,
  m7t as Ee,
  pE as De,
  qc as x,
  rtn as Oe,
  sfn as ke,
  utn as S,
  vC as Ae,
  vtn as je,
  vtt as Me,
  xtn as Ne,
  y7t as Pe,
  zT as Fe,
} from "./app-shared-122c56612a72.js";
import {
  BJ as C,
  DX as Ie,
  KAn as Le,
  OX as w,
  UZ as Re,
  Vjt as ze,
  YZ as T,
  cQ as Be,
  dZt as Ve,
  fQ as He,
  fZt as Ue,
  fg as We,
  gIn as Ge,
  hIn as Ke,
  hg as qe,
  mg as Je,
  pg as Ye,
  qAn as Xe,
  rQ as Ze,
  uQ as Qe,
  zJ as $e,
} from "./app-initial-69cd8dbddec5.js";
import { Xc as et, Zc as tt } from "./app-primary-1a9a7a89414a.js";
import {
  a as nt,
  i as rt,
  o as it,
  r as at,
  s as ot,
} from "./quick-chat-floating-resize-handles-acf18e9fee9f.js";
import {
  i as st,
  n as ct,
  r as lt,
  t as ut,
} from "./quick-chat-frame-5fe77f108380.js";
function dt(e) {
  let t = (0, ft.c)(20),
    { items: n, availableHeight: r, isDockedTop: i, shouldReduceMotion: a } = e,
    [o, s] = (0, pt.useState)(null),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (e, t) => {
        let n = t.firstElementChild;
        n instanceof HTMLElement && s(n.offsetHeight);
      }),
      (t[0] = l))
    : (l = t[0]);
  let u = c(l),
    ee = Math.min(o == null ? r : o * 3 + 24, Math.max(0, r - 16)),
    te = a ? 0 : 300 / 1e3,
    d;
  t[1] === te
    ? (d = t[2])
    : ((d = { duration: te, ease: Se }), (t[1] = te), (t[2] = d));
  let f = d,
    p = ee + 16,
    m;
  t[3] === p
    ? (m = t[4])
    : ((m = { style: { maxHeight: p } }), (t[3] = p), (t[4] = m));
  let h;
  if (t[5] !== i || t[6] !== n || t[7] !== a || t[8] !== f) {
    let e;
    (t[10] !== i || t[11] !== a || t[12] !== f
      ? ((e = (e) => {
          let { id: t, content: n } = e;
          return (0, mt.jsx)(
            oe.div,
            {
              className: `shrink-0`,
              layout: !a && `position`,
              transition: f,
              children: (0, mt.jsx)(oe.div, {
                initial: {
                  opacity: 0,
                  transform: `translateY(${a ? 0 : 8 * (i ? -1 : 1)}px)`,
                },
                animate: { opacity: 1, transform: `translateY(0px)` },
                transition: { ...f, opacity: { ease: `linear` } },
                children: n,
              }),
            },
            t,
          );
        }),
        (t[10] = i),
        (t[11] = a),
        (t[12] = f),
        (t[13] = e))
      : (e = t[13]),
      (h = n.map(e)),
      (t[5] = i),
      (t[6] = n),
      (t[7] = a),
      (t[8] = f),
      (t[9] = h));
  } else h = t[9];
  let g;
  t[14] !== u || t[15] !== h
    ? ((g = (0, mt.jsx)(`div`, {
        ref: u,
        className: `relative flex flex-col gap-3`,
        children: h,
      })),
      (t[14] = u),
      (t[15] = h),
      (t[16] = g))
    : (g = t[16]);
  let _;
  return (
    t[17] !== m || t[18] !== g
      ? ((_ = (0, mt.jsx)(fe, {
          className: `-mx-6 -my-2`,
          fade: `mask`,
          scrollClassName: `overflow-y-auto overscroll-contain px-6 py-2`,
          scrollProps: m,
          children: g,
        })),
        (t[17] = m),
        (t[18] = g),
        (t[19] = _))
      : (_ = t[19]),
    _
  );
}
var ft, pt, mt;
function ht() {
  return (ht = e(() => {
    ((ft = ke()), Ne(), (pt = ge()), Ae(), v(), Ce(), u(), (mt = ve()));
  }))();
}
var gt, _t;
function vt() {
  return (vt = e(() => {
    ((gt = { type: `none` }), (_t = { type: `pending` }));
  }))();
}
function yt(e) {
  let t = (0, St.c)(27),
    {
      animateChrome: n,
      children: r,
      isChromeRevealed: i,
      isCompact: a,
      presentationToggle: o,
    } = e,
    s = !a && `shrink-0`,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = l(`relative min-h-0 overflow-hidden`, s)), (t[0] = s), (t[1] = c));
  let u = !i || void 0,
    ee = i ? 46 : 0,
    te = +!!i,
    d;
  t[2] !== ee || t[3] !== te
    ? ((d = { height: ee, opacity: te }), (t[2] = ee), (t[3] = te), (t[4] = d))
    : (d = t[4]);
  let f = !i || void 0,
    p;
  t[5] === n
    ? (p = t[6])
    : ((p = n ? { duration: 300 / 1e3, ease: Se } : { duration: 0 }),
      (t[5] = n),
      (t[6] = p));
  let m;
  t[7] !== a || t[8] !== o
    ? ((m =
        o == null
          ? null
          : (0, E.jsx)(`button`, {
              className: `pointer-events-none absolute inset-0 rounded-[inherit] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset`,
              "aria-label": o.label,
              "aria-expanded": !a,
              type: `button`,
              onClick: o.onToggle,
            })),
      (t[7] = a),
      (t[8] = o),
      (t[9] = m))
    : (m = t[9]);
  let h = o != null && a && `cursor-n-resize`,
    g = o != null && !a && `cursor-s-resize`,
    _ = o == null && `cursor-interaction`,
    ne = a && `mx-1.5 border-b border-default px-2`,
    re = !a && `px-3`,
    ie;
  t[10] !== h || t[11] !== g || t[12] !== _ || t[13] !== ne || t[14] !== re
    ? ((ie = l(
        `flex h-toolbar touch-none select-none items-center justify-between`,
        h,
        g,
        _,
        ne,
        re,
      )),
      (t[10] = h),
      (t[11] = g),
      (t[12] = _),
      (t[13] = ne),
      (t[14] = re),
      (t[15] = ie))
    : (ie = t[15]);
  let ae;
  t[16] !== r || t[17] !== ie
    ? ((ae = (0, E.jsx)(`div`, { className: ie, children: r })),
      (t[16] = r),
      (t[17] = ie),
      (t[18] = ae))
    : (ae = t[18]);
  let se;
  return (
    t[19] !== ae ||
    t[20] !== c ||
    t[21] !== u ||
    t[22] !== d ||
    t[23] !== f ||
    t[24] !== p ||
    t[25] !== m
      ? ((se = (0, E.jsxs)(oe.header, {
          className: c,
          "aria-hidden": u,
          animate: d,
          "data-quick-chat-drag-handle": !0,
          initial: !1,
          inert: f,
          transition: p,
          children: [m, ae],
        })),
        (t[19] = ae),
        (t[20] = c),
        (t[21] = u),
        (t[22] = d),
        (t[23] = f),
        (t[24] = p),
        (t[25] = m),
        (t[26] = se))
      : (se = t[26]),
    se
  );
}
function bt(e) {
  let t = (0, St.c)(11),
    { isCompact: n, onMinimize: r, standalone: i } = e,
    a = i !== void 0 && i,
    o = ae(),
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = o.formatMessage({
        id: `quickChat.minimize`,
        defaultMessage: `Minimize chat`,
        description: `Accessible label for minimizing a floating chat`,
      })),
      (t[0] = o),
      (t[1] = s));
  let c = a ? `outlineSurface` : `ghostSecondary`,
    l = n ? `composer` : `toolbar`,
    u;
  t[2] === a
    ? (u = t[3])
    : ((u = (e) => {
        a && e.preventDefault();
      }),
      (t[2] = a),
      (t[3] = u));
  let ee;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, E.jsx)(p, { "aria-hidden": !1, asset: te })), (t[4] = ee))
    : (ee = t[4]);
  let d;
  return (
    t[5] !== r || t[6] !== s || t[7] !== c || t[8] !== l || t[9] !== u
      ? ((d = (0, E.jsx)(m, {
          "aria-label": s,
          color: c,
          size: l,
          uniform: !0,
          onClick: r,
          onPointerDown: u,
          children: ee,
        })),
        (t[5] = r),
        (t[6] = s),
        (t[7] = c),
        (t[8] = l),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
function xt(e) {
  let t = (0, St.c)(10),
    { isCompact: n, label: r, onTogglePresentation: i } = e,
    a = n ? `composer` : `toolbar`,
    o = n ? ue : de,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = (0, E.jsx)(p, { asset: o })), (t[0] = o), (t[1] = s));
  let c;
  t[2] !== r || t[3] !== i || t[4] !== a || t[5] !== s
    ? ((c = (0, E.jsx)(m, {
        "aria-label": r,
        color: `ghostSecondary`,
        size: a,
        uniform: !0,
        onClick: i,
        children: s,
      })),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = s),
      (t[6] = c))
    : (c = t[6]);
  let l;
  return (
    t[7] !== r || t[8] !== c
      ? ((l = (0, E.jsx)(y, { tooltipContent: r, delayOpen: !0, children: c })),
        (t[7] = r),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
var St, E;
function Ct() {
  return (Ct = e(() => {
    ((St = ke()),
      ne(),
      le(),
      x(),
      ce(),
      Ne(),
      h(),
      g(),
      ie(),
      _(),
      Ce(),
      u(),
      (E = ve()));
  }))();
}
function wt(e) {
  let a = (0, Mt.c)(401),
    {
      ref: u,
      background: te,
      children: d,
      containerSize: f,
      footer: p,
      renderHeader: h,
      renderMenu: g,
      forceExpanded: _,
      isHidden: ne,
      unifiedDocking: re,
      isMinimized: ie,
      onDragOver: se,
      onDragEnd: ce,
      onEscape: v,
      onMinimizedChange: y,
      presentation: le,
      onPresentationChange: ue,
      title: de,
      titleContent: fe,
      statusState: pe,
      titleStatusState: me,
      renderCompletionPreviews: he,
      renderTranscript: ge,
      showComposerDivider: _e,
      showHeader: ve,
    } = e,
    b = _ !== void 0 && _,
    Ce = ne !== void 0 && ne,
    x = re !== void 0 && re,
    Oe = me === void 0 ? pe : me,
    ke = _e !== void 0 && _e,
    S = ve === void 0 || ve,
    Ae = Ee(o),
    Me = (0, D.useContext)(Ke),
    Ne = Pe(pe),
    Fe = Pe(Oe),
    C = ae(),
    Le = (0, D.useId)(),
    w = (0, D.useId)(),
    ze = De(),
    T = r(),
    Ue = ye((0, D.useSyncExternalStore)(kt, At, Et), ze),
    We = ye((0, D.useSyncExternalStore)(kt, jt, Tt), ze),
    [Ge, tt] = (0, D.useState)(0),
    [ot, ct] = (0, D.useState)(!1),
    [lt, ft] = (0, D.useState)(0),
    [pt, mt] = (0, D.useState)(null),
    ht;
  a[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ht = (e) => {
        ft(t(e).height);
      }),
      (a[0] = ht))
    : (ht = a[0]);
  let _t = c(ht),
    vt;
  a[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((vt = (e) => {
        tt(t(e).height);
      }),
      (a[1] = vt))
    : (vt = a[1]);
  let St = c(vt),
    [E, Ct] = (0, D.useState)(0),
    wt;
  a[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wt = (e) => {
        Ct(t(e).height);
      }),
      (a[2] = wt))
    : (wt = a[2]);
  let Rt = c(wt),
    k = f?.width ?? We,
    zt;
  a[3] === x
    ? (zt = a[4])
    : ((zt = () => (x ? Ye() : `bottom-right`)), (a[3] = x), (a[4] = zt));
  let [Bt] = (0, D.useState)(zt),
    A = Pe(x ? qe : Ze) ?? Bt,
    j = A.startsWith(`top`),
    Vt = Pe(Be),
    M = xe(),
    Ht = (0, D.useRef)(!1),
    N = je(0),
    P = je(0),
    Ut = (0, D.useRef)(null),
    F = (0, D.useRef)(null),
    Wt = (0, D.useRef)(null),
    Gt = (0, D.useRef)(null),
    [Kt, qt] = (0, D.useState)(`compact`),
    I = le ?? Kt,
    Jt;
  a[5] !== le || a[6] !== ue
    ? ((Jt = (e) => {
        (le ?? qt(e), ue?.(e));
      }),
      (a[5] = le),
      (a[6] = ue),
      (a[7] = Jt))
    : (Jt = a[7]);
  let L = Jt,
    [R, z] = (0, D.useState)(null),
    [Yt, B] = (0, D.useState)(!1),
    [Xt, Zt] = (0, D.useState)(!1),
    [V, H] = (0, D.useState)(!1),
    [Qt, $t] = (0, D.useState)(!1),
    [en, tn] = (0, D.useState)(!0),
    [U, W] = (0, D.useState)(null),
    nn = (0, D.useRef)(!1),
    [rn, an] = (0, D.useState)(!1),
    [on, sn] = (0, D.useState)(0),
    [cn, ln] = (0, D.useState)(0),
    un;
  a[8] === ze
    ? (un = a[9])
    : ((un = (e, t) => {
        sn(e.contentRect.height);
        let n =
          t
            .querySelector(`[data-above-composer-portal]`)
            ?.getBoundingClientRect().height ?? 0;
        ln(Math.max(0, e.contentRect.height - ye(n, ze)));
      }),
      (a[8] = ze),
      (a[9] = un));
  let dn = c(un),
    [fn, pn] = (0, D.useState)(null),
    G = ie,
    K = G || U?.stage === `minimized`,
    q = !b && I === `compact`,
    mn = x && !q && !G && !b && !V && !rn,
    hn;
  a[10] !== w || a[11] !== L || a[12] !== z
    ? ((hn = (e) => {
        F.current != null &&
          !Dt(F.current, e.target, w) &&
          (z(null), L(`compact`));
      }),
      (a[10] = w),
      (a[11] = L),
      (a[12] = z),
      (a[13] = hn))
    : (hn = a[13]);
  let gn = (0, D.useEffectEvent)(hn),
    _n;
  a[14] !== gn || a[15] !== mn
    ? ((_n = () => {
        if (mn)
          return (
            document.addEventListener(`pointerdown`, gn, !0),
            () => {
              document.removeEventListener(`pointerdown`, gn, !0);
            }
          );
      }),
      (a[14] = gn),
      (a[15] = mn),
      (a[16] = _n))
    : (_n = a[16]);
  let vn;
  (a[17] === mn ? (vn = a[18]) : ((vn = [mn]), (a[17] = mn), (a[18] = vn)),
    (0, D.useEffect)(_n, vn));
  let yn = Ne?.type === `loading`,
    bn;
  a[19] !== y || a[20] !== B || a[21] !== L || a[22] !== z
    ? ((bn = () => {
        (F.current?.focus({ preventScroll: !0 }),
          B(!1),
          z(null),
          L(`expanded`),
          y(!1));
      }),
      (a[19] = y),
      (a[20] = B),
      (a[21] = L),
      (a[22] = z),
      (a[23] = bn))
    : (bn = a[23]);
  let xn = we(bn),
    Sn;
  a[24] !== xn || a[25] !== he
    ? ((Sn = he?.({ onOpen: xn }) ?? gt),
      (a[24] = xn),
      (a[25] = he),
      (a[26] = Sn))
    : (Sn = a[26]);
  let Cn = Sn;
  Cn.type !== `ready` && Yt && B(!1);
  let J = Cn.type === `ready` && (K ? G && Yt && !V : q),
    wn = Fe?.type === `loading` || (Fe?.unread === !0 && !J),
    Tn = yn || (Ne?.unread === !0 && (G || !J)),
    En;
  a[27] !== J || a[28] !== G || a[29] !== B
    ? ((En = () => {
        if (!G || !J) return;
        let e = (e) => {
          e.key !== `Escape` ||
            e.defaultPrevented ||
            (e.preventDefault(),
            Gt.current?.contains(document.activeElement) &&
              Wt.current?.focus({ preventScroll: !0 }),
            B(!1));
        };
        return (
          document.addEventListener(`keydown`, e),
          () => document.removeEventListener(`keydown`, e)
        );
      }),
      (a[27] = J),
      (a[28] = G),
      (a[29] = B),
      (a[30] = En))
    : (En = a[30]);
  let Dn;
  (a[31] !== J || a[32] !== G
    ? ((Dn = [J, G]), (a[31] = J), (a[32] = G), (a[33] = Dn))
    : (Dn = a[33]),
    (0, D.useEffect)(En, Dn));
  let On = !G && !K && (!q || Xt || V || ot),
    kn = S && On && !G && h == null,
    An;
  a[34] === C
    ? (An = a[35])
    : ((An = C.formatMessage({
        id: `quickChat.running`,
        defaultMessage: `Running`,
        description: `Status of a running task in the floating composer`,
      })),
      (a[34] = C),
      (a[35] = An));
  let jn = An,
    Mn;
  a[36] === C
    ? (Mn = a[37])
    : ((Mn = C.formatMessage({
        id: `quickChat.unreadResponse`,
        defaultMessage: `Unread response`,
        description: `Status of a floating task with an unread response`,
      })),
      (a[36] = C),
      (a[37] = Mn));
  let Nn = Mn,
    Pn = yn ? jn : Nn,
    Fn = A.endsWith(`left`),
    In = A === `bottom-center`,
    Ln = Fn ? `left` : `right`,
    Rn = j && !K ? lt : 0,
    Y = (f == null ? 46 : 0) + (!j && !K ? lt : 0),
    zn = fn ?? Vt ?? Re,
    Bn = J && !G ? E : 0,
    X = (f?.height ?? Ue) - Ge - (j ? Bn + Rn : 0),
    Vn = Math.max(0, X - 32 - Y - (j ? 0 : Bn)),
    Hn = f == null ? k / 2 : Math.max(0, k - 20),
    Un = (on || 46) + (S && On ? 46 : 0) + 6,
    Wn = Math.min(q ? Un : Math.max(Pt, Un), Vn),
    Gn = Math.min(Ft + 12, Hn),
    Z = Ot(q ? Un : zn.height, Wn, Vn),
    Kn = je(Z),
    qn = (0, D.useRef)(!1),
    Jn = on > 0,
    Yn = T || G || rn || R != null ? 0 : 300 / 1e3,
    Xn,
    Zn;
  (a[38] !== Kn || a[39] !== Z || a[40] !== Jn || a[41] !== q || a[42] !== Yn
    ? ((Xn = () => {
        let e = !qn.current && q;
        if ((Jn && (qn.current = !0), e || Yn === 0)) {
          Kn.jump(Z);
          return;
        }
        let t = Te(Kn, Z, { duration: Yn, ease: Se });
        return () => t.stop();
      }),
      (Zn = [Kn, Z, Jn, q, Yn]),
      (a[38] = Kn),
      (a[39] = Z),
      (a[40] = Jn),
      (a[41] = q),
      (a[42] = Yn),
      (a[43] = Xn),
      (a[44] = Zn))
    : ((Xn = a[43]), (Zn = a[44])),
    (0, D.useLayoutEffect)(Xn, Zn));
  let Q = Ot(zn.width + 12, Gn, Hn),
    Qn = nt(A, { height: Z, width: Q }, X, k, 12, Y),
    $n = { height: Math.min(36, Vn), width: Math.min(36, Hn) },
    er = G ? A : (U?.dockPosition ?? A),
    tr = nt(er, $n, X, k, 0, Y),
    nr = G ? $n : { height: Z, width: Q },
    rr = G ? tr : Qn,
    ir = G ? 16 : 10,
    ar = nt(er, { height: Z, width: Q }, X, k, 12, Y),
    or = tr.x - ar.x,
    sr = tr.y - ar.y,
    cr = Q - or - $n.width,
    lr = Z - sr - $n.height,
    ur;
  a[45] !== or || a[46] !== sr || a[47] !== cr || a[48] !== lr
    ? ((ur = { top: sr, right: cr, bottom: lr, left: or }),
      (a[45] = or),
      (a[46] = sr),
      (a[47] = cr),
      (a[48] = lr),
      (a[49] = ur))
    : (ur = a[49]);
  let dr = ur,
    fr = `inset(${dr.top}px ${dr.right}px ${dr.bottom}px ${dr.left}px round var(--floating-panel-radius))`,
    pr = j ? { top: sr + $n.height } : { bottom: Z - sr },
    mr = (e) => {
      let t = { ...nr, left: rr.x + N.get(), top: rr.y + P.get() },
        n =
          f == null ? null : F.current?.parentElement?.getBoundingClientRect(),
        r = {
          x: e.point.x - ye(n?.left ?? 0, ze),
          y: e.point.y - ye(n?.top ?? 0, ze),
        },
        i = e.point.y >= Ue - 12 && r.x >= k * 0.3 && r.x <= k * 0.7,
        a = x
          ? it(
              {
                ...t,
                left: t.width >= k / 2 - ir * 2 ? r.x - t.width / 2 : t.left,
              },
              X,
              k,
            )
          : at(t, X, k);
      x && i && (a = `bottom-center`);
      let o = nt(a, nr, X, k, 12, Y),
        s = { x: Math.min(r.x, k - r.x), y: Math.min(r.y - Y, X - r.y) },
        c =
          x &&
          !G &&
          (i ||
            (a !== `bottom-center` &&
              Math.abs(t.left - o.x) <= 16 &&
              Math.abs(t.top - o.y) <= 16)),
        l = x && (i || (s.x <= 16 + $n.width && s.y <= 16 + $n.height));
      return {
        dockPosition: a,
        isNearDock: c,
        isPointerNearMinimizeTarget: l,
        shouldMinimize: c && l,
      };
    },
    hr;
  a[50] !== A ||
  a[51] !== nr ||
  a[52] !== N ||
  a[53] !== P ||
  a[54] !== G ||
  a[55] !== Ae ||
  a[56] !== T ||
  a[57] !== x ||
  a[58] !== X ||
  a[59] !== Y ||
  a[60] !== k
    ? ((hr = (e, t) => {
        let n = t === void 0 ? nr : t,
          r = nt(A, n, X, k, G ? 0 : 12, Y),
          i = { x: r.x + N.get(), y: r.y + P.get() },
          a = nt(e ?? `bottom-right`, n, X, k, G ? 0 : 12, Y);
        (N.stop(),
          P.stop(),
          N.jump(i.x - a.x),
          P.jump(i.y - a.y),
          e !== A &&
            (0, Nt.flushSync)(() => {
              x
                ? Je(Ae, e ?? `bottom-right`)
                : (e == null || e === `bottom-left` || e === `bottom-right`) &&
                  Qe(Ae, e);
            }));
        let o = T ? { duration: 0 } : Lt;
        ($t(!0),
          Promise.all([Te(N, 0, o), Te(P, 0, o)]).then(() => {
            $t(N.get() !== 0 || P.get() !== 0);
          }));
      }),
      (a[50] = A),
      (a[51] = nr),
      (a[52] = N),
      (a[53] = P),
      (a[54] = G),
      (a[55] = Ae),
      (a[56] = T),
      (a[57] = x),
      (a[58] = X),
      (a[59] = Y),
      (a[60] = k),
      (a[61] = hr))
    : (hr = a[61]);
  let gr = hr,
    _r;
  a[62] !== A ||
  a[63] !== M ||
  a[64] !== ce ||
  a[65] !== H ||
  a[66] !== W ||
  a[67] !== z ||
  a[68] !== gr
    ? ((_r = () => {
        ((Ht.current = !0),
          M.cancel(),
          ce?.(null),
          gr(A),
          W(null),
          z(null),
          H(!1));
      }),
      (a[62] = A),
      (a[63] = M),
      (a[64] = ce),
      (a[65] = H),
      (a[66] = W),
      (a[67] = z),
      (a[68] = gr),
      (a[69] = _r))
    : (_r = a[69]);
  let vr = (0, D.useEffectEvent)(_r),
    yr;
  a[70] !== vr || a[71] !== M || a[72] !== V
    ? ((yr = () => {
        if (!V) return;
        let e = (e) => {
            e.key === `Escape` &&
              (e.preventDefault(), e.stopPropagation(), vr());
          },
          t = () => vr();
        return (
          window.addEventListener(`keydown`, e, !0),
          window.addEventListener(`blur`, t),
          window.addEventListener(`pointercancel`, t, !0),
          () => {
            ((Ht.current = !0),
              M.cancel(),
              window.removeEventListener(`keydown`, e, !0),
              window.removeEventListener(`blur`, t),
              window.removeEventListener(`pointercancel`, t, !0));
          }
        );
      }),
      (a[70] = vr),
      (a[71] = M),
      (a[72] = V),
      (a[73] = yr))
    : (yr = a[73]);
  let br;
  (a[74] !== M || a[75] !== V
    ? ((br = [M, V]), (a[74] = M), (a[75] = V), (a[76] = br))
    : (br = a[76]),
    (0, D.useLayoutEffect)(yr, br));
  let xr = (e, t) => {
      let n = rt(A, e, { height: Z, width: Q }, N.get(), t.width, X, k, 12),
        r = Qn.y + P.get(),
        i = nt(A, t, X, k, 12, Y),
        a = Ot(r + (j ? 0 : Z - t.height), Y + 10, X - t.height - 10);
      (N.stop(),
        P.stop(),
        (0, Nt.flushSync)(() => {
          pn({ height: q ? zn.height : t.height, width: t.width - 12 });
        }),
        N.jump(n),
        P.jump(a - i.y));
    },
    Sr;
  a[77] !== A ||
  a[78] !== zn.height ||
  a[79] !== q ||
  a[80] !== Ae ||
  a[81] !== gr ||
  a[82] !== x
    ? ((Sr = (e) => {
        (He(
          Ae,
          { height: q ? zn.height : e.height, width: e.width - 12 },
          x ? { dockPosition: A } : void 0,
        ),
          gr(A, e));
      }),
      (a[77] = A),
      (a[78] = zn.height),
      (a[79] = q),
      (a[80] = Ae),
      (a[81] = gr),
      (a[82] = x),
      (a[83] = Sr))
    : (Sr = a[83]);
  let Cr = Sr,
    wr;
  a[84] !== V || a[85] !== y || a[86] !== B || a[87] !== W || a[88] !== z
    ? ((wr = () => {
        (B(!1), tn(!V), W(null), z({ target: `minimized` }), y(!0));
      }),
      (a[84] = V),
      (a[85] = y),
      (a[86] = B),
      (a[87] = W),
      (a[88] = z),
      (a[89] = wr))
    : (wr = a[89]);
  let $ = wr,
    Tr,
    Er,
    Dr,
    Or,
    kr,
    Ar;
  if (
    a[90] !== b ||
    a[91] !== q ||
    a[92] !== G ||
    a[93] !== v ||
    a[94] !== y ||
    a[95] !== I ||
    a[96] !== B ||
    a[97] !== L ||
    a[98] !== z
  ) {
    kr = () => {
      ((0, Nt.flushSync)(() => {
        (B(!1), z({ target: I }), y(!1));
      }),
        Dr());
    };
    let e;
    (a[105] !== q || a[106] !== L || a[107] !== z
      ? ((e = () => {
          (z(null), L(q ? `expanded` : `compact`));
        }),
        (a[105] = q),
        (a[106] = L),
        (a[107] = z),
        (a[108] = e))
      : (e = a[108]),
      (Ar = e),
      (Tr = !G && (v != null || (!q && !b))));
    let t;
    (a[109] !== v || a[110] !== L || a[111] !== z
      ? ((t = () => {
          v == null ? (z(null), L(`compact`)) : v();
        }),
        (a[109] = v),
        (a[110] = L),
        (a[111] = z),
        (a[112] = t))
      : (t = a[112]),
      (Er = t));
    let n;
    (a[113] !== Tr || a[114] !== Er
      ? ((n = (e) => {
          Tr &&
            e.key === `Escape` &&
            !e.defaultPrevented &&
            (e.preventDefault(), e.stopPropagation(), Er());
        }),
        (a[113] = Tr),
        (a[114] = Er),
        (a[115] = n))
      : (n = a[115]),
      (Or = n),
      (Dr = () => {
        Ut.current
          ?.querySelector(`[contenteditable='true']`)
          ?.focus({ preventScroll: !0 });
      }),
      (a[90] = b),
      (a[91] = q),
      (a[92] = G),
      (a[93] = v),
      (a[94] = y),
      (a[95] = I),
      (a[96] = B),
      (a[97] = L),
      (a[98] = z),
      (a[99] = Tr),
      (a[100] = Er),
      (a[101] = Dr),
      (a[102] = Or),
      (a[103] = kr),
      (a[104] = Ar));
  } else
    ((Tr = a[99]),
      (Er = a[100]),
      (Dr = a[101]),
      (Or = a[102]),
      (kr = a[103]),
      (Ar = a[104]));
  let jr;
  (a[116] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((jr = {
        enabled: !0,
        isActive: () => {
          if (
            F.current == null ||
            F.current.closest(`[hidden], [inert], [aria-hidden=true]`) != null
          )
            return !1;
          let e = Ut.current?.querySelector(`[contenteditable='true']`);
          if (e == null) return !1;
          let t = e.closest(`[hidden], [inert], [aria-hidden=true]`);
          return t == null || !Ut.current?.contains(t) || t === Ut.current;
        },
      }),
      (a[116] = jr))
    : (jr = a[116]),
    Xe(`focusMainChat`, G ? kr : Dr, jr));
  let Mr = C.formatMessage(
      q
        ? {
            id: `quickChat.expandFloatingChat`,
            defaultMessage: `Expand floating chat`,
            description: `Accessible label for expanding a compact floating chat`,
          }
        : {
            id: `quickChat.showCompactFloatingChat`,
            defaultMessage: `Show compact floating chat`,
            description: `Accessible label for collapsing a floating chat`,
          },
    ),
    Nr;
  a[117] === C
    ? (Nr = a[118])
    : ((Nr = C.formatMessage({
        id: `quickChat.resizeWidth`,
        defaultMessage: `Resize chat width`,
        description: `Accessible label for resizing the chat width`,
      })),
      (a[117] = C),
      (a[118] = Nr));
  let Pr = Nr,
    Fr;
  a[119] === C
    ? (Fr = a[120])
    : ((Fr = C.formatMessage({
        id: `quickChat.resizeHeight`,
        defaultMessage: `Resize chat height`,
        description: `Accessible label for resizing the chat height`,
      })),
      (a[119] = C),
      (a[120] = Fr));
  let Ir = Fr,
    Lr;
  a[121] === z
    ? (Lr = a[122])
    : ((Lr = () => {
        z(null);
      }),
      (a[121] = z),
      (a[122] = Lr));
  let Rr = {
      isCompact: q,
      isChromeRevealed: On,
      isDockedTop: j,
      isHidden: Ce,
      isMinimized: G,
      isMoving: V || rn || Qt,
      composerContentHeight: cn,
      dockedReservePx: on > cn ? Z + 10 : 0,
      shouldReduceMotion: T,
      onSubmitStart: Lr,
    },
    zr;
  a[123] === g
    ? (zr = a[124])
    : ((zr = function (e) {
        g != null &&
          (e.button === 2 || (e.button === 0 && e.ctrlKey)) &&
          e.target instanceof Element &&
          (F.current?.contains(e.target) ||
            e.target.closest(`[data-composer-overlay-floating-ui]`) != null) &&
          e.preventDefault();
      }),
      (a[123] = g),
      (a[124] = zr));
  let Br = zr,
    Vr;
  a[125] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Vr = function (e) {
        e.target instanceof Element &&
          (!F.current?.contains(e.target) ||
            e.target.closest(`[data-composer-overlay-floating-ui]`) != null) &&
          e.stopPropagation();
      }),
      (a[125] = Vr))
    : (Vr = a[125]);
  let Hr = Vr,
    Ur = d(Rr),
    Wr;
  a[126] === dn
    ? (Wr = a[127])
    : ((Wr = (e) => {
        ((Ut.current = e), dn(e));
      }),
      (a[126] = dn),
      (a[127] = Wr));
  let Gr;
  a[128] !== q || a[129] !== G || a[130] !== ke
    ? ((Gr =
        ke && !q && !G
          ? (0, O.jsx)(`div`, {
              "aria-hidden": !0,
              className: `border-t border-default`,
            })
          : null),
      (a[128] = q),
      (a[129] = G),
      (a[130] = ke),
      (a[131] = Gr))
    : (Gr = a[131]);
  let Kr = Tr ? Er : null,
    qr;
  a[132] === pt
    ? (qr = a[133])
    : ((qr = { target: pt, homeBannerPlacement: `inline` }),
      (a[132] = pt),
      (a[133] = qr));
  let Jr;
  a[134] !== Ur || a[135] !== qr
    ? ((Jr = (0, O.jsx)(Ve, { value: qr, children: Ur })),
      (a[134] = Ur),
      (a[135] = qr),
      (a[136] = Jr))
    : (Jr = a[136]);
  let Yr;
  a[137] !== Kr || a[138] !== Jr
    ? ((Yr = (0, O.jsx)(et, { value: Kr, children: Jr })),
      (a[137] = Kr),
      (a[138] = Jr),
      (a[139] = Yr))
    : (Yr = a[139]);
  let Xr = (0, O.jsxs)(`div`, {
      ref: Wr,
      className: l(
        s.floatingComposerInset,
        `mt-auto shrink-0`,
        q && j && `[--composer-overlay-placement:bottom]`,
      ),
      onPointerDownCapture: Br,
      onContextMenu: Hr,
      children: [
        Gr,
        (0, O.jsx)(Ke, {
          value: {
            ...Me,
            hasComposerSurface: ke,
            isQuickChatFloatingSurface: !0,
            floatingChatSurfaceRef: F,
            quickChatComposerPresentation: Rr,
          },
          children: Yr,
        }),
      ],
    }),
    Zr = h
      ? h({
          animateChrome: !T && !G && R == null,
          isCompact: q,
          isChromeRevealed: On,
          presentationToggleLabel: Mr,
          onMinimize: $,
          onTogglePresentation: Ar,
        })
      : (0, O.jsxs)(yt, {
          animateChrome: !T && !G && R == null,
          isChromeRevealed: On,
          isCompact: q,
          presentationToggle: x && !b ? { label: Mr, onToggle: Ar } : void 0,
          children: [
            (0, O.jsxs)(`div`, {
              className: `flex min-w-0 flex-1 items-center gap-1`,
              children: [
                (0, O.jsx)(bt, { isCompact: q, onMinimize: $ }),
                wn && Fe != null
                  ? (0, O.jsx)(`div`, {
                      className: `flex items-center justify-center`,
                      role: `status`,
                      "aria-label": Fe.type === `loading` ? jn : Nn,
                      children: (0, O.jsx)($e, { statusState: Fe }),
                    })
                  : null,
                (0, O.jsx)(`h2`, {
                  id: Le,
                  className: `max-w-80 min-w-0 truncate text-base font-medium text-secondary`,
                  children: fe ?? de,
                }),
              ],
            }),
            g?.({
              isCompact: q,
              isDragging: V,
              open: ot,
              onMinimize: $,
              onOpenChange: ct,
            }),
            !x &&
              (0, O.jsx)(xt, {
                isCompact: q,
                label: Mr,
                onTogglePresentation: Ar,
              }),
          ],
        }),
    Qr;
  a[140] !== Hr || a[141] !== Br || a[142] !== Zr
    ? ((Qr = (0, O.jsx)(`div`, {
        className: `contents`,
        onPointerDownCapture: Br,
        onContextMenu: Hr,
        children: Zr,
      })),
      (a[140] = Hr),
      (a[141] = Br),
      (a[142] = Zr),
      (a[143] = Qr))
    : (Qr = a[143]);
  let $r = Qr,
    ei = R != null || !G,
    ti;
  a[144] !== Z || a[145] !== Q
    ? ((ti = { height: Z, width: Q }),
      (a[144] = Z),
      (a[145] = Q),
      (a[146] = ti))
    : (ti = a[146]);
  let ni = S && On,
    ri;
  a[147] !== Vn || a[148] !== Hn
    ? ((ri = { height: Vn, width: Hn }),
      (a[147] = Vn),
      (a[148] = Hn),
      (a[149] = ri))
    : (ri = a[149]);
  let ii = !G,
    ai = G ? `quick-chat` : void 0,
    oi = +!!K,
    si;
  a[150] === oi
    ? (si = a[151])
    : ((si = { opacity: oi }), (a[150] = oi), (a[151] = si));
  let ci = !G || void 0,
    li;
  a[152] === T
    ? (li = a[153])
    : ((li = T ? { duration: 0 } : { duration: 300 / 1e3, ease: Se }),
      (a[152] = T),
      (a[153] = li));
  let ui = G ? `minimized` : `preview`,
    di = G && `pointer-events-auto`,
    fi;
  a[154] === di
    ? (fi = a[155])
    : ((fi = l(`absolute inset-0 m-auto touch-none`, di)),
      (a[154] = di),
      (a[155] = fi));
  let pi = Tn ? Pn : void 0,
    mi;
  a[156] !== C || a[157] !== de
    ? ((mi = C.formatMessage(
        {
          id: `quickChat.restoreFloatingChat`,
          defaultMessage: `Restore floating chat: {title}`,
          description: `Accessible label for restoring a minimized floating chat`,
        },
        { title: de },
      )),
      (a[156] = C),
      (a[157] = de),
      (a[158] = mi))
    : (mi = a[158]);
  let hi = G && en,
    gi;
  a[159] === kr
    ? (gi = a[160])
    : ((gi = (e) => {
        (e.detail === 0 || !nn.current) && kr();
      }),
      (a[159] = kr),
      (a[160] = gi));
  let _i;
  a[161] === B
    ? (_i = a[162])
    : ((_i = (e) => {
        e.pointerType !== `touch` && B(!0);
      }),
      (a[161] = B),
      (a[162] = _i));
  let vi;
  a[163] !== Cn.type || a[164] !== B
    ? ((vi = (e) => {
        Cn.type === `ready` &&
          (e.key === `ArrowUp` || e.key === `ArrowDown`) &&
          (e.preventDefault(),
          (0, Nt.flushSync)(() => B(!0)),
          Gt.current?.querySelector(`button`)?.focus({ preventScroll: !0 }));
      }),
      (a[163] = Cn.type),
      (a[164] = B),
      (a[165] = vi))
    : (vi = a[165]);
  let yi;
  a[166] === M
    ? (yi = a[167])
    : ((yi = (e) => {
        e.button === 0 &&
          ((nn.current = !1),
          e.currentTarget.setPointerCapture(e.pointerId),
          M.start(e));
      }),
      (a[166] = M),
      (a[167] = yi));
  let bi;
  a[168] !== Tn || a[169] !== yn || a[170] !== Ne
    ? ((bi =
        yn && Ne != null
          ? (0, O.jsx)($e, { statusState: Ne })
          : (0, O.jsx)(Ie, { badgeEnabled: Tn, children: (0, O.jsx)(n, {}) })),
      (a[168] = Tn),
      (a[169] = yn),
      (a[170] = Ne),
      (a[171] = bi))
    : (bi = a[171]);
  let xi;
  a[172] !== ui ||
  a[173] !== fi ||
  a[174] !== pi ||
  a[175] !== mi ||
  a[176] !== hi ||
  a[177] !== gi ||
  a[178] !== _i ||
  a[179] !== vi ||
  a[180] !== yi ||
  a[181] !== bi
    ? ((xi = (0, O.jsx)(
        m,
        {
          ref: Wt,
          className: fi,
          "aria-description": pi,
          "aria-label": mi,
          autoFocus: hi,
          color: `ghostSecondary`,
          size: `composer`,
          uniform: !0,
          onClick: gi,
          onPointerEnter: _i,
          onKeyDown: vi,
          onPointerDown: yi,
          children: bi,
        },
        ui,
      )),
      (a[172] = ui),
      (a[173] = fi),
      (a[174] = pi),
      (a[175] = mi),
      (a[176] = hi),
      (a[177] = gi),
      (a[178] = _i),
      (a[179] = vi),
      (a[180] = yi),
      (a[181] = bi),
      (a[182] = xi))
    : (xi = a[182]);
  let Si;
  a[183] !== ii ||
  a[184] !== ai ||
  a[185] !== si ||
  a[186] !== ci ||
  a[187] !== li ||
  a[188] !== xi
    ? ((Si = (0, O.jsx)(oe.div, {
        className: `pointer-events-none absolute inset-0`,
        "aria-hidden": ii,
        "data-pip-obstacle": ai,
        animate: si,
        initial: !1,
        inert: ci,
        transition: li,
        children: xi,
      })),
      (a[183] = ii),
      (a[184] = ai),
      (a[185] = si),
      (a[186] = ci),
      (a[187] = li),
      (a[188] = xi),
      (a[189] = Si))
    : (Si = a[189]);
  let Ci;
  a[190] !== Wn || a[191] !== Gn
    ? ((Ci = { height: Wn, width: Gn }),
      (a[190] = Wn),
      (a[191] = Gn),
      (a[192] = Ci))
    : (Ci = a[192]);
  let wi = K ? `panel` : te,
    Ti = kn ? void 0 : de,
    Ei = kn ? Le : void 0,
    Di = f != null && void 0,
    Oi = U?.stage === `approaching` ? 0.95 : 1,
    ki;
  a[193] !== Q || a[194] !== Oi
    ? ((ki = { width: Q, scale: Oi }),
      (a[193] = Q),
      (a[194] = Oi),
      (a[195] = ki))
    : (ki = a[195]);
  let Ai = q || void 0,
    ji = G ? void 0 : `quick-chat`,
    Mi;
  a[196] !== f ||
  a[197] !== ir ||
  a[198] !== nr ||
  a[199] !== rr ||
  a[200] !== X ||
  a[201] !== Y ||
  a[202] !== k
    ? ((Mi =
        f == null
          ? void 0
          : {
              left: ir - rr.x,
              right: Math.max(ir, k - nr.width - ir) - rr.x,
              top: Y + ir - rr.y,
              bottom: Math.max(ir, X - nr.height - ir) - rr.y,
            }),
      (a[196] = f),
      (a[197] = ir),
      (a[198] = nr),
      (a[199] = rr),
      (a[200] = X),
      (a[201] = Y),
      (a[202] = k),
      (a[203] = Mi))
    : (Mi = a[203]);
  let Ni = f == null ? void 0 : 0,
    Pi = f == null ? `dialog` : `region`,
    Fi = x ? -1 : void 0,
    Ii = q && Ur != null && !Jn && !x && !K ? `auto` : Kn,
    Li = j ? Y + 10 : `auto`,
    Ri = j ? `auto` : 10 + Ge,
    zi = In ? `50%` : `auto`,
    Bi;
  a[204] !== Ln || a[205] !== In
    ? ((Bi = !In && { [Ln]: 10 }), (a[204] = Ln), (a[205] = In), (a[206] = Bi))
    : (Bi = a[206]);
  let Vi = In ? `-50% 0` : void 0,
    Hi;
  a[207] === er
    ? (Hi = a[208])
    : ((Hi = er === `bottom-center` ? 0.5 : Number(er.endsWith(`right`))),
      (a[207] = er),
      (a[208] = Hi));
  let Ui = +!er.startsWith(`top`),
    Wi;
  a[209] !== N ||
  a[210] !== P ||
  a[211] !== Ii ||
  a[212] !== Li ||
  a[213] !== Ri ||
  a[214] !== zi ||
  a[215] !== Bi ||
  a[216] !== Vi ||
  a[217] !== Hi ||
  a[218] !== Ui
    ? ((Wi = {
        height: Ii,
        top: Li,
        bottom: Ri,
        left: zi,
        right: `auto`,
        ...Bi,
        translate: Vi,
        x: N,
        y: P,
        originX: Hi,
        originY: Ui,
      }),
      (a[209] = N),
      (a[210] = P),
      (a[211] = Ii),
      (a[212] = Li),
      (a[213] = Ri),
      (a[214] = zi),
      (a[215] = Bi),
      (a[216] = Vi),
      (a[217] = Hi),
      (a[218] = Ui),
      (a[219] = Wi))
    : (Wi = a[219]);
  let Gi = T ? 0 : 300 / 1e3,
    Ki;
  a[220] === Gi
    ? (Ki = a[221])
    : ((Ki = { duration: Gi, ease: Se }), (a[220] = Gi), (a[221] = Ki));
  let qi;
  a[222] !== Yn || a[223] !== Ki
    ? ((qi = { duration: Yn, ease: Se, scale: Ki }),
      (a[222] = Yn),
      (a[223] = Ki),
      (a[224] = qi))
    : (qi = a[224]);
  let Ji;
  a[225] !== w ||
  a[226] !== Zt ||
  a[227] !== B ||
  a[228] !== L ||
  a[229] !== z ||
  a[230] !== mn
    ? ((Ji = (e) => {
        if (!Dt(e.currentTarget, e.relatedTarget, w)) {
          if (e.relatedTarget == null) {
            let t = e.currentTarget;
            queueMicrotask(() => {
              (!t.ownerDocument.hasFocus() ||
                !Dt(t, t.ownerDocument.activeElement, w)) &&
                (Zt(!1), B(!1));
            });
            return;
          }
          (Zt(!1),
            B(!1),
            mn &&
              e.target.closest(`[inert]`) == null &&
              (z(null), L(`compact`)));
        }
      }),
      (a[225] = w),
      (a[226] = Zt),
      (a[227] = B),
      (a[228] = L),
      (a[229] = z),
      (a[230] = mn),
      (a[231] = Ji))
    : (Ji = a[231]);
  let Yi;
  a[232] !== b ||
  a[233] !== q ||
  a[234] !== G ||
  a[235] !== S ||
  a[236] !== Ar ||
  a[237] !== x
    ? ((Yi = (e) => {
        !x ||
          !S ||
          G ||
          b ||
          nn.current ||
          e.defaultPrevented ||
          !(e.target instanceof Element) ||
          !e.currentTarget.contains(e.target) ||
          e.target.closest(
            `button, a, select, [role='button'], [role='menuitem']`,
          ) ||
          (e.target.closest(`header[data-quick-chat-drag-handle]`) &&
            (q &&
              !e.currentTarget.contains(document.activeElement) &&
              e.currentTarget.focus({ preventScroll: !0 }),
            Ar()));
      }),
      (a[232] = b),
      (a[233] = q),
      (a[234] = G),
      (a[235] = S),
      (a[236] = Ar),
      (a[237] = x),
      (a[238] = Yi))
    : (Yi = a[238]);
  let Xi;
  a[239] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xi = (e) => {
        nn.current && e.detail > 0 && (e.preventDefault(), e.stopPropagation());
      }),
      (a[239] = Xi))
    : (Xi = a[239]);
  let Zi;
  a[240] !== mr ||
  a[241] !== U ||
  a[242] !== se ||
  a[243] !== I ||
  a[244] !== W ||
  a[245] !== z
    ? ((Zi = (e, t) => {
        let n = mr(t);
        if (
          !(se?.(n.isPointerNearMinimizeTarget ? null : e) ?? !1) &&
          n.isNearDock &&
          n.dockPosition != null
        ) {
          let e = n.shouldMinimize ? `minimized` : `approaching`;
          (U?.stage !== e || U.dockPosition !== n.dockPosition) &&
            (W({ dockPosition: n.dockPosition, stage: e }),
            (n.shouldMinimize || U?.stage === `minimized`) &&
              z({ target: n.shouldMinimize ? `minimized` : I }));
        } else
          U != null &&
            U.stage !== `restored` &&
            (W({ ...U, stage: `restored` }),
            U.stage === `minimized` && z({ target: I }));
      }),
      (a[240] = mr),
      (a[241] = U),
      (a[242] = se),
      (a[243] = I),
      (a[244] = W),
      (a[245] = z),
      (a[246] = Zi))
    : (Zi = a[246]);
  let Qi;
  a[247] !== N ||
  a[248] !== P ||
  a[249] !== mr ||
  a[250] !== $ ||
  a[251] !== U ||
  a[252] !== ce ||
  a[253] !== I ||
  a[254] !== H ||
  a[255] !== W ||
  a[256] !== z ||
  a[257] !== gr
    ? ((Qi = (e, t) => {
        if (Ht.current) return;
        let n = mr(t);
        if (ce?.(n.isPointerNearMinimizeTarget ? null : e)) {
          (N.jump(0), P.jump(0), W(null), z(null), H(!1));
          return;
        }
        (gr(n.dockPosition),
          n.shouldMinimize
            ? $()
            : U != null &&
              U.stage !== `restored` &&
              (W({ ...U, stage: `restored` }),
              U.stage === `minimized` && z({ target: I })),
          H(!1));
      }),
      (a[247] = N),
      (a[248] = P),
      (a[249] = mr),
      (a[250] = $),
      (a[251] = U),
      (a[252] = ce),
      (a[253] = I),
      (a[254] = H),
      (a[255] = W),
      (a[256] = z),
      (a[257] = gr),
      (a[258] = Qi))
    : (Qi = a[258]);
  let $i;
  a[259] !== N || a[260] !== P || a[261] !== H || a[262] !== B
    ? (($i = () => {
        (B(!1),
          (Ht.current = !1),
          (nn.current = !0),
          H(!0),
          N.stop(),
          P.stop());
      }),
      (a[259] = N),
      (a[260] = P),
      (a[261] = H),
      (a[262] = B),
      (a[263] = $i))
    : ($i = a[263]);
  let ea;
  a[264] === Zt
    ? (ea = a[265])
    : ((ea = (e) => {
        e.currentTarget.contains(e.target) &&
          e.target.closest(`[data-composer-input]`) != null &&
          Zt(!0);
      }),
      (a[264] = Zt),
      (a[265] = ea));
  let ta, na;
  a[266] === M
    ? ((ta = a[267]), (na = a[268]))
    : ((ta = (e) => {
        e.key === `Escape` && ((nn.current = !0), M.cancel());
      }),
      (na = (e) => {
        if (
          ((nn.current = !1),
          e.button !== 0 || e.ctrlKey || !(e.target instanceof Element))
        )
          return;
        let t = e.target.closest(`[data-quick-chat-drag-handle]`),
          n = e.target.closest(
            `button, a, input, textarea, select, label, [contenteditable='true'], [role='button'], [role='menuitem'], [role='separator'], [data-composer-input-layout]`,
          );
        t == null ||
          (n != null && n !== t) ||
          (e.preventDefault(), t.setPointerCapture(e.pointerId), M.start(e));
      }),
      (a[266] = M),
      (a[267] = ta),
      (a[268] = na));
  let ra;
  a[269] === B
    ? (ra = a[270])
    : ((ra = () => {
        Gt.current?.contains(document.activeElement) || B(!1);
      }),
      (a[269] = B),
      (a[270] = ra));
  let ia;
  a[271] !== M ||
  a[272] !== Or ||
  a[273] !== u ||
  a[274] !== Qi ||
  a[275] !== $i ||
  a[276] !== ea ||
  a[277] !== ta ||
  a[278] !== na ||
  a[279] !== ra ||
  a[280] !== Ti ||
  a[281] !== Ei ||
  a[282] !== Di ||
  a[283] !== ki ||
  a[284] !== Ai ||
  a[285] !== ji ||
  a[286] !== Mi ||
  a[287] !== Ni ||
  a[288] !== Pi ||
  a[289] !== Fi ||
  a[290] !== Wi ||
  a[291] !== qi ||
  a[292] !== Ji ||
  a[293] !== Yi ||
  a[294] !== Zi
    ? ((ia = {
        ref: u,
        "aria-label": Ti,
        "aria-labelledby": Ei,
        "aria-modal": Di,
        animate: ki,
        "data-quick-chat-drag-handle": Ai,
        "data-pip-obstacle": ji,
        "data-state": `open`,
        drag: !0,
        dragConstraints: Mi,
        dragElastic: Ni,
        dragControls: M,
        dragListener: !1,
        dragMomentum: !1,
        initial: !1,
        role: Pi,
        tabIndex: Fi,
        style: Wi,
        transition: qi,
        onBlurCapture: Ji,
        onClick: Yi,
        onClickCapture: Xi,
        onDrag: Zi,
        onDragEnd: Qi,
        onDragStart: $i,
        onFocusCapture: ea,
        onKeyDown: Or,
        onKeyDownCapture: ta,
        onPointerDownCapture: na,
        onPointerLeave: ra,
      }),
      (a[271] = M),
      (a[272] = Or),
      (a[273] = u),
      (a[274] = Qi),
      (a[275] = $i),
      (a[276] = ea),
      (a[277] = ta),
      (a[278] = na),
      (a[279] = ra),
      (a[280] = Ti),
      (a[281] = Ei),
      (a[282] = Di),
      (a[283] = ki),
      (a[284] = Ai),
      (a[285] = ji),
      (a[286] = Mi),
      (a[287] = Ni),
      (a[288] = Pi),
      (a[289] = Fi),
      (a[290] = Wi),
      (a[291] = qi),
      (a[292] = Ji),
      (a[293] = Yi),
      (a[294] = Zi),
      (a[295] = ia))
    : (ia = a[295]);
  let aa = f == null ? `floating` : `content`,
    oa = j ? `bottom` : `top`,
    sa;
  a[296] !== N || a[297] !== P || a[298] !== an || a[299] !== z
    ? ((sa = (e) => {
        (an(e), e && (z(null), N.stop(), P.stop()));
      }),
      (a[296] = N),
      (a[297] = P),
      (a[298] = an),
      (a[299] = z),
      (a[300] = sa))
    : (sa = a[300]);
  let ca = J
      ? (0, O.jsx)(`div`, {
          ref: i(Gt, Rt, ee),
          className: l(
            `pointer-events-auto absolute inset-x-(--floating-panel-inset)`,
            !G && (j ? `top-full` : `bottom-full`),
            j ? `pt-3` : `pb-3`,
          ),
          "data-pip-obstacle": `quick-chat`,
          onClickCapture: () => {
            ((G ? Wt.current : F.current)?.focus({ preventScroll: !0 }),
              Zt(!1));
          },
          style: G ? pr : void 0,
          children: (0, O.jsx)(dt, {
            items: Cn.value,
            availableHeight: Math.max(
              0,
              (f?.height ?? Ue) - Y - Ge - (G ? $n.height : Un) - 32 - 12,
            ),
            isDockedTop: j,
            shouldReduceMotion: T,
          }),
        })
      : null,
    la;
  a[301] !== _t || a[302] !== mt
    ? ((la = (e) => {
        (mt(e), _t(e));
      }),
      (a[301] = _t),
      (a[302] = mt),
      (a[303] = la))
    : (la = a[303]);
  let ua = j ? `top-full pt-2` : `bottom-full`,
    da;
  a[304] === ua
    ? (da = a[305])
    : ((da = l(
        `pointer-events-auto absolute inset-x-(--floating-panel-inset) flex flex-col gap-3 pb-3 empty:hidden`,
        ua,
      )),
      (a[304] = ua),
      (a[305] = da));
  let fa;
  a[306] !== K || a[307] !== la || a[308] !== da
    ? ((fa = (0, O.jsx)(`div`, { ref: la, className: da, hidden: K })),
      (a[306] = K),
      (a[307] = la),
      (a[308] = da),
      (a[309] = fa))
    : (fa = a[309]);
  let pa = Rn === 0 && `pt-2`,
    ma = j ? `w-full` : `w-80`,
    ha = In && `left-1/2 -translate-x-1/2`,
    ga = !In && (Fn ? `left-0` : `right-0`),
    _a = K && V && `invisible`,
    va;
  a[310] !== pa ||
  a[311] !== ma ||
  a[312] !== ha ||
  a[313] !== ga ||
  a[314] !== _a
    ? ((va = l(
        s.floatingComposerInset,
        `pointer-events-auto absolute top-full max-w-full empty:hidden`,
        pa,
        ma,
        ha,
        ga,
        _a,
      )),
      (a[310] = pa),
      (a[311] = ma),
      (a[312] = ha),
      (a[313] = ga),
      (a[314] = _a),
      (a[315] = va))
    : (va = a[315]);
  let ya;
  a[316] === Rn
    ? (ya = a[317])
    : ((ya = { marginTop: Rn }), (a[316] = Rn), (a[317] = ya));
  let ba;
  a[318] !== p || a[319] !== St || a[320] !== va || a[321] !== ya
    ? ((ba = (0, O.jsx)(`div`, {
        ref: St,
        className: va,
        style: ya,
        "data-pip-obstacle": `quick-chat`,
        children: p,
      })),
      (a[318] = p),
      (a[319] = St),
      (a[320] = va),
      (a[321] = ya),
      (a[322] = ba))
    : (ba = a[322]);
  let xa = K ? fr : R == null && !V ? `none` : It,
    Sa = +!K,
    Ca;
  a[323] !== xa || a[324] !== Sa
    ? ((Ca = { clipPath: xa, opacity: Sa }),
      (a[323] = xa),
      (a[324] = Sa),
      (a[325] = Ca))
    : (Ca = a[325]);
  let wa = !G && `pointer-events-auto`,
    Ta;
  a[326] === wa
    ? (Ta = a[327])
    : ((Ta = l(`relative z-0 flex min-h-0 flex-1 flex-col`, wa)),
      (a[326] = wa),
      (a[327] = Ta));
  let Ea = G ? !0 : void 0,
    Da;
  a[328] !== R || a[329] !== T
    ? ((Da =
        T || R == null ? { duration: 0 } : { duration: 300 / 1e3, ease: Se }),
      (a[328] = R),
      (a[329] = T),
      (a[330] = Da))
    : (Da = a[330]);
  let Oa;
  a[331] !== K || a[332] !== fr || a[333] !== I || a[334] !== R || a[335] !== z
    ? ((Oa = (e) => {
        R?.target === (K ? `minimized` : I) &&
          typeof e == `object` &&
          `clipPath` in e &&
          e.clipPath === (K ? fr : It) &&
          z((e) => (e === R ? null : e));
      }),
      (a[331] = K),
      (a[332] = fr),
      (a[333] = I),
      (a[334] = R),
      (a[335] = z),
      (a[336] = Oa))
    : (Oa = a[336]);
  let ka;
  a[337] !== q || a[338] !== j || a[339] !== $ || a[340] !== S
    ? ((ka =
        !S &&
        (0, O.jsx)(`div`, {
          className: l(
            st.minimizeButton,
            `absolute right-2 z-10`,
            j ? `top-full pt-1` : `bottom-full pb-1`,
          ),
          children: (0, O.jsx)(bt, {
            standalone: !0,
            isCompact: q,
            onMinimize: $,
          }),
        })),
      (a[337] = q),
      (a[338] = j),
      (a[339] = $),
      (a[340] = S),
      (a[341] = ka))
    : (ka = a[341]);
  let Aa;
  a[342] !== $r ||
  a[343] !== q ||
  a[344] !== V ||
  a[345] !== $ ||
  a[346] !== g ||
  a[347] !== S
    ? ((Aa =
        S &&
        (g?.({
          contextMenuTrigger: $r,
          isCompact: q,
          isDragging: V,
          onMinimize: $,
        }) ??
          $r)),
      (a[342] = $r),
      (a[343] = q),
      (a[344] = V),
      (a[345] = $),
      (a[346] = g),
      (a[347] = S),
      (a[348] = Aa))
    : (Aa = a[348]);
  let ja = q && `justify-end`,
    Ma;
  a[349] === ja
    ? (Ma = a[350])
    : ((Ma = l(`relative flex min-h-0 flex-1 flex-col`, ja)),
      (a[349] = ja),
      (a[350] = Ma));
  let Na;
  a[351] !== q || a[352] !== K || a[353] !== ge || a[354] !== L || a[355] !== z
    ? ((Na = q
        ? null
        : (0, O.jsx)(`div`, {
            className: `mx-(--floating-panel-inset) flex min-h-0 flex-1 flex-col`,
            children: ge(() => {
              (z(null), L(`compact`));
            }, !K),
          })),
      (a[351] = q),
      (a[352] = K),
      (a[353] = ge),
      (a[354] = L),
      (a[355] = z),
      (a[356] = Na))
    : (Na = a[356]);
  let Pa =
      g?.({
        contextMenuTrigger: Xr,
        isCompact: q,
        isDragging: V,
        onMinimize: $,
      }) ?? Xr,
    Fa;
  a[357] !== Ma || a[358] !== Na || a[359] !== Pa
    ? ((Fa = (0, O.jsxs)(`div`, { className: Ma, children: [Na, Pa] })),
      (a[357] = Ma),
      (a[358] = Na),
      (a[359] = Pa),
      (a[360] = Fa))
    : (Fa = a[360]);
  let Ia;
  a[361] !== G ||
  a[362] !== Ca ||
  a[363] !== Ta ||
  a[364] !== Ea ||
  a[365] !== Da ||
  a[366] !== Oa ||
  a[367] !== ka ||
  a[368] !== Aa ||
  a[369] !== Fa
    ? ((Ia = (0, O.jsxs)(oe.div, {
        "aria-hidden": G,
        animate: Ca,
        className: Ta,
        "data-floating-chat-surface": !0,
        initial: !1,
        inert: Ea,
        transition: Da,
        onAnimationComplete: Oa,
        children: [ka, Aa, Fa],
      })),
      (a[361] = G),
      (a[362] = Ca),
      (a[363] = Ta),
      (a[364] = Ea),
      (a[365] = Da),
      (a[366] = Oa),
      (a[367] = ka),
      (a[368] = Aa),
      (a[369] = Fa),
      (a[370] = Ia))
    : (Ia = a[370]);
  let La;
  a[371] !== Cr ||
  a[372] !== q ||
  a[373] !== K ||
  a[374] !== dr ||
  a[375] !== xr ||
  a[376] !== Ir ||
  a[377] !== Pr ||
  a[378] !== T ||
  a[379] !== ia ||
  a[380] !== aa ||
  a[381] !== oa ||
  a[382] !== sa ||
  a[383] !== ca ||
  a[384] !== fa ||
  a[385] !== ba ||
  a[386] !== Ia ||
  a[387] !== ei ||
  a[388] !== ti ||
  a[389] !== ni ||
  a[390] !== ri ||
  a[391] !== Si ||
  a[392] !== Ci ||
  a[393] !== wi ||
  a[394] !== x
    ? ((La = (0, O.jsxs)(ut, {
        allowCompactResize: x,
        animateSurface: ei,
        currentSize: ti,
        heightLabel: Ir,
        isCompact: q,
        isCompactChromeRevealed: ni,
        isMinimized: K,
        keepSurfaceInset: !0,
        maximumSize: ri,
        minimizedContent: Si,
        minimizedSurfaceBounds: dr,
        minimumSize: Ci,
        prefersCompactPresentation: !0,
        background: wi,
        sectionRef: F,
        sectionProps: ia,
        shouldReduceMotion: T,
        variant: aa,
        verticalResizeEdge: oa,
        widthLabel: Pr,
        onResize: xr,
        onResizeEnd: Cr,
        onResizingChange: sa,
        children: [ca, fa, ba, Ia],
      })),
      (a[371] = Cr),
      (a[372] = q),
      (a[373] = K),
      (a[374] = dr),
      (a[375] = xr),
      (a[376] = Ir),
      (a[377] = Pr),
      (a[378] = T),
      (a[379] = ia),
      (a[380] = aa),
      (a[381] = oa),
      (a[382] = sa),
      (a[383] = ca),
      (a[384] = fa),
      (a[385] = ba),
      (a[386] = Ia),
      (a[387] = ei),
      (a[388] = ti),
      (a[389] = ni),
      (a[390] = ri),
      (a[391] = Si),
      (a[392] = Ci),
      (a[393] = wi),
      (a[394] = x),
      (a[395] = La))
    : (La = a[395]);
  let Ra = La,
    za;
  a[396] === w
    ? (za = a[397])
    : ((za = { id: w }), (a[396] = w), (a[397] = za));
  let Ba;
  return (
    a[398] !== Ra || a[399] !== za
      ? ((Ba = (0, O.jsx)(be, { value: za, children: Ra })),
        (a[398] = Ra),
        (a[399] = za),
        (a[400] = Ba))
      : (Ba = a[400]),
    Ba
  );
}
function Tt() {
  return 0;
}
function Et() {
  return 0;
}
function Dt(e, t, n) {
  return (
    t instanceof Node &&
    (e.contains(t) ||
      (t instanceof Element &&
        (t.closest(
          `[data-composer-overlay-floating-ui], [data-content-search-bar]`,
        ) != null ||
          t.closest(`[data-floating-chat-annotation-layer]`) != null ||
          t
            .closest(`[data-overlay-owner]`)
            ?.getAttribute(`data-overlay-owner`) === n)))
  );
}
function Ot(e, t, n) {
  return Math.max(t, Math.min(e, n));
}
function kt(e) {
  return (
    window.addEventListener(`resize`, e),
    () => {
      window.removeEventListener(`resize`, e);
    }
  );
}
function At() {
  return window.visualViewport?.height ?? window.innerHeight;
}
function jt() {
  return window.visualViewport?.width ?? window.innerWidth;
}
var Mt, D, Nt, O, Pt, Ft, It, Lt;
function Rt() {
  return (Rt = e(() => {
    ((Mt = ke()),
      ce(),
      S(),
      Oe(),
      pe(),
      Ne(),
      b(),
      (D = ge()),
      (Nt = re()),
      h(),
      _e(),
      ot(),
      T(),
      Le(),
      ze(),
      Ue(),
      tt(),
      w(),
      g(),
      Me(),
      me(),
      Fe(),
      v(),
      d(),
      Ce(),
      C(),
      Ge(),
      u(),
      se(),
      he(),
      ht(),
      vt(),
      We(),
      Ct(),
      ct(),
      a(),
      lt(),
      f(),
      (O = ve()),
      (Pt = 400),
      (Ft = 360),
      (It = `inset(0px 0px 0px 0px round var(--floating-panel-radius))`),
      (Lt = { type: `spring`, bounce: 0.16, duration: 0.42 }));
  }))();
}
export {
  xt as a,
  _t as c,
  bt as i,
  vt as l,
  Rt as n,
  Ct as o,
  yt as r,
  gt as s,
  wt as t,
};
//# sourceMappingURL=quick-chat-floating-surface-f2c2239cbc8a.js.map
