import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DCt as t,
  GJt as n,
  Hcn as ee,
  KJt as r,
  OCt as i,
  Stn as a,
  Ucn as o,
  cfn as s,
  dtn as c,
  eln as l,
  f7t as u,
  ftn as te,
  m7t as ne,
  sfn as d,
  xtn as f,
  y7t as re,
} from "./app-shared-122c56612a72.js";
import {
  $4 as p,
  Q4 as m,
  e3 as h,
  r3 as g,
} from "./app-initial-69cd8dbddec5.js";
var _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((_ = `_Material_1emyd_2`),
      (v = `_CompactMaterial_1emyd_2`),
      (y = `_ActivityBacking_1emyd_2`),
      (b = `_QuickChatMaterial_1emyd_2`),
      (x = `_QuickChatAttachmentRow_1emyd_2`),
      (S = `_Control_1emyd_2`),
      (C = `_ActivityText_1emyd_2`),
      (w = {
        Material: _,
        CompactMaterial: v,
        ActivityBacking: y,
        QuickChatMaterial: b,
        QuickChatAttachmentRow: x,
        Control: S,
        ActivityText: C,
        "activity-shimmer": `_activity-shimmer_1emyd_2`,
      }));
  }))();
}
function ie(e) {
  return `blur(max(0px, ${e}px))`;
}
var E, D, O, ae, oe;
function k() {
  return (k = e(() => {
    ((E = { duration: 0.22, ease: [0.4, 0, 0.6, 1] }),
      (D = {
        damping: 26.18,
        mass: 1,
        stiffness: 685.3890625,
        type: `spring`,
        velocity: 0,
      }),
      (O = {
        damping: 32.67256359733385,
        mass: 1,
        stiffness: 631.6546816697189,
        type: `spring`,
        velocity: 0,
      }),
      (ae = { default: D, filter: { ...D, damping: 52.36 } }),
      (oe = {
        default: O,
        filter: { ...O, damping: 2 * Math.sqrt(O.stiffness * O.mass) },
      }));
  }))();
}
var se, ce;
function A() {
  return (A = e(() => {
    ((se = `_nativeTint_9fqu7_6`), (ce = { nativeTint: se }));
  }))();
}
function le(e) {
  let t = (0, de.c)(20),
    {
      ariaLabel: n,
      className: r,
      lookFrame: i,
      notificationBadge: a,
      onContextMenu: o,
      source: s,
      state: c,
      style: l,
      transientState: u,
    } = e,
    te = c === void 0 ? `idle` : c,
    [ne, d] = (0, M.useState)(!1),
    f = u ?? (ne ? `jumping` : te),
    re = f === `idle` || f === `running` || f === `waving`,
    p = a != null,
    h;
  n != null && (h = p ? `group` : `img`);
  let _;
  t[0] === r
    ? (_ = t[1])
    : ((_ = ee(
        `codex-avatar-button relative flex cursor-interaction items-center justify-center active:cursor-grabbing`,
        r,
      )),
      (t[0] = r),
      (t[1] = _));
  let v = (n == null && !p) || void 0,
    y,
    b;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = () => {
        d(!0);
      }),
      (b = () => {
        d(!1);
      }),
      (t[2] = y),
      (t[3] = b))
    : ((y = t[2]), (b = t[3]));
  let x = re ? i : null,
    S;
  t[4] !== f || t[5] !== s || t[6] !== x
    ? ((S = (0, N.jsx)(g, {
        assetMap: m,
        className: `codex-avatar-root relative z-10`,
        lookFrame: x,
        source: s,
        state: f,
      })),
      (t[4] = f),
      (t[5] = s),
      (t[6] = x),
      (t[7] = S))
    : (S = t[7]);
  let C;
  t[8] !== p || t[9] !== a
    ? ((C = p ? (0, N.jsx)(j, { notificationBadge: a }) : null),
      (t[8] = p),
      (t[9] = a),
      (t[10] = C))
    : (C = t[10]);
  let w;
  return (
    t[11] !== n ||
    t[12] !== o ||
    t[13] !== h ||
    t[14] !== l ||
    t[15] !== _ ||
    t[16] !== v ||
    t[17] !== S ||
    t[18] !== C
      ? ((w = (0, N.jsxs)(`div`, {
          className: _,
          "data-avatar-mascot": `true`,
          "data-testid": `avatar-mascot-button`,
          "aria-hidden": v,
          "aria-label": n,
          role: h,
          onContextMenu: o,
          onPointerEnter: y,
          onPointerLeave: b,
          style: l,
          children: [S, C],
        })),
        (t[11] = n),
        (t[12] = o),
        (t[13] = h),
        (t[14] = l),
        (t[15] = _),
        (t[16] = v),
        (t[17] = S),
        (t[18] = C),
        (t[19] = w))
      : (w = t[19]),
    w
  );
}
function j(e) {
  let t = (0, de.c)(87),
    {
      animatesExit: r,
      contentVisibilityAnimation: i,
      ignoresReducedMotion: o,
      isContentVisible: s,
      notificationBadge: c,
      nativeCornerRadius: l,
      onAnimationFrame: u,
      presentationPosition: d,
    } = e,
    f = r !== void 0 && r,
    p = o !== void 0 && o,
    m = s === void 0 || s,
    h = l === void 0 ? 12 : l,
    g = ne(n),
    _ = re(he) ?? `top-end`,
    [v, y] = (0, M.useState)(null),
    b = (0, M.useRef)(null),
    x = (0, M.useRef)(!1),
    S = te() && !p,
    C;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { duration: 0 }), (t[0] = C))
    : (C = t[0]);
  let T = C;
  i != null && (T = m ? i.revealTransition : oe);
  let E;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (e) => {
        e.button === 0 &&
          (e.stopPropagation(),
          e.currentTarget.setPointerCapture?.(e.pointerId),
          (b.current = {
            hasMoved: !1,
            pointerId: e.pointerId,
            startClientX: e.clientX,
            startClientY: e.clientY,
          }));
      }),
      (t[1] = E))
    : (E = t[1]);
  let ae = E,
    k;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (e) => {
        let t = b.current;
        if (t == null || t.pointerId !== e.pointerId) return;
        e.stopPropagation();
        let n = e.clientX - t.startClientX,
          ee = e.clientY - t.startClientY;
        (!t.hasMoved && Math.abs(n) < fe && Math.abs(ee) < fe) ||
          (e.preventDefault(), (t.hasMoved = !0), y({ x: n, y: ee }));
      }),
      (t[2] = k))
    : (k = t[2]);
  let se = k,
    A;
  t[3] === g
    ? (A = t[4])
    : ((A = (e) => {
        let t = b.current;
        if (
          t != null &&
          t.pointerId === e.pointerId &&
          (e.stopPropagation(),
          (b.current = null),
          e.currentTarget.hasPointerCapture?.(e.pointerId) &&
            e.currentTarget.releasePointerCapture?.(e.pointerId),
          t.hasMoved)
        ) {
          let t = e.currentTarget
            .closest(`[data-avatar-mascot='true']`)
            ?.getBoundingClientRect();
          (t != null &&
            g.set(
              he,
              ue({ avatarBounds: t, clientX: e.clientX, clientY: e.clientY }),
            ),
            y(null),
            e.preventDefault(),
            (x.current = !0),
            window.setTimeout(() => {
              x.current = !1;
            }, 0));
        }
      }),
      (t[3] = g),
      (t[4] = A));
  let le = A,
    j;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (e) => {
        let t = b.current;
        (e.stopPropagation(),
          (b.current = null),
          y(null),
          t != null &&
            e.currentTarget.hasPointerCapture?.(t.pointerId) &&
            e.currentTarget.releasePointerCapture?.(t.pointerId));
      }),
      (t[5] = j))
    : (j = t[5]);
  let ge = j,
    P;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = () => {
        ((b.current = null), y(null));
      }),
      (t[6] = P))
    : (P = t[6]);
  let _e = P,
    F;
  t[7] === c
    ? (F = t[8])
    : ((F = (e) => {
        if ((e.stopPropagation(), x.current)) {
          ((x.current = !1), e.preventDefault());
          return;
        }
        c.onClick();
      }),
      (t[7] = c),
      (t[8] = F));
  let ve = F,
    ye = d == null ? me[_] : null,
    be = v == null ? void 0 : `${v.x}px ${v.y}px`,
    I = c.isGlassy,
    L = I && c.isIconOnly,
    R = d == null,
    z = I && i != null && d != null,
    B = m ? D : O,
    xe;
  t[9] !== z || t[10] !== d
    ? ((xe = z
        ? { height: d.height, left: d.left, top: d.top, width: d.width }
        : {}),
      (t[9] = z),
      (t[10] = d),
      (t[11] = xe))
    : (xe = t[11]);
  let Se = xe,
    V = pe;
  if (S) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = { duration: 0 }), (t[12] = e))
      : (e = t[12]),
      (V = e));
  } else if (z) {
    let e;
    (t[13] === B
      ? (e = t[14])
      : ((e = {
          default: pe,
          borderRadius: B,
          height: B,
          left: B,
          top: B,
          width: B,
        }),
        (t[13] = B),
        (t[14] = e)),
      (V = e));
  }
  let Ce = I ? h : void 0,
    H;
  t[15] !== Se || t[16] !== Ce
    ? ((H = { ...Se, borderRadius: Ce, opacity: 1, scale: 1, y: 0 }),
      (t[15] = Se),
      (t[16] = Ce),
      (t[17] = H))
    : (H = t[17]);
  let we = c.ariaLabel,
    Te = I && w.Material,
    Ee = I && !L && ce.nativeTint,
    De = R
      ? `cursor-grab touch-none active:cursor-grabbing`
      : `cursor-interaction`,
    Oe = !I && `shadow-sm`,
    ke = !c.isGlassy && `border-border/60`,
    Ae =
      I &&
      `before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:content-[''] enabled:active:before:bg-text/12 forced-colors:!border-[ButtonBorder] forced-colors:!bg-[ButtonFace] forced-colors:!text-[ButtonText] forced-colors:backdrop-blur-none dark:enabled:active:before:bg-text/15 [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none`,
    je = I && !m && `!border-transparent`,
    Me = L && `text-default`,
    U;
  t[18] !== ye ||
  t[19] !== Te ||
  t[20] !== Ee ||
  t[21] !== De ||
  t[22] !== Oe ||
  t[23] !== ke ||
  t[24] !== Ae ||
  t[25] !== je ||
  t[26] !== Me
    ? ((U = ee(
        Te,
        Ee,
        `no-drag absolute z-40 flex select-none items-center justify-center rounded-full border text-xs leading-none font-medium focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
        De,
        ye,
        Oe,
        ke,
        Ae,
        je,
        Me,
        `size-6 p-0`,
      )),
      (t[18] = ye),
      (t[19] = Te),
      (t[20] = Ee),
      (t[21] = De),
      (t[22] = Oe),
      (t[23] = ke),
      (t[24] = Ae),
      (t[25] = je),
      (t[26] = Me),
      (t[27] = U))
    : (U = t[27]);
  let Ne = I ? h : void 0,
    Pe = I && !L ? c.nativeTint : void 0,
    Fe = I ? `mascot-badge` : void 0,
    Ie = d == null ? void 0 : `mascot-badge`,
    Le = I ? h : void 0,
    Re = S ? 1 : 0.7,
    ze = S ? 0 : 3,
    W;
  t[28] !== Le || t[29] !== Re || t[30] !== ze
    ? ((W = { borderRadius: Le, opacity: 0, scale: Re, y: ze }),
      (t[28] = Le),
      (t[29] = Re),
      (t[30] = ze),
      (t[31] = W))
    : (W = t[31]);
  let G;
  t[32] !== f || t[33] !== S
    ? ((G = f
        ? {
            opacity: 0,
            scale: S ? 1 : 0.7,
            transition: { duration: 0.16, ease: `easeOut` },
            y: S ? 0 : 3,
          }
        : void 0),
      (t[32] = f),
      (t[33] = S),
      (t[34] = G))
    : (G = t[34]);
  let Be = d == null || z ? void 0 : `position`,
    Ve = R ? _e : void 0,
    He = R ? ge : void 0,
    Ue = R ? ae : void 0,
    We = R ? se : void 0,
    Ge = R ? le : void 0,
    K;
  t[35] !== z || t[36] !== d
    ? ((K = z ? {} : d), (t[35] = z), (t[36] = d), (t[37] = K))
    : (K = t[37]);
  let q;
  t[38] !== I || t[39] !== L || t[40] !== c.backgroundColor
    ? ((q =
        I && !L
          ? { "--avatar-overlay-material-background": c.backgroundColor }
          : {}),
      (t[38] = I),
      (t[39] = L),
      (t[40] = c.backgroundColor),
      (t[41] = q))
    : (q = t[41]);
  let Ke = I ? void 0 : c.backgroundColor,
    qe = L ? void 0 : c.foregroundColor,
    J;
  t[42] !== K || t[43] !== q || t[44] !== Ke || t[45] !== qe || t[46] !== be
    ? ((J = { ...K, ...q, backgroundColor: Ke, color: qe, translate: be }),
      (t[42] = K),
      (t[43] = q),
      (t[44] = Ke),
      (t[45] = qe),
      (t[46] = be),
      (t[47] = J))
    : (J = t[47]);
  let Je = V,
    Y;
  t[48] !== I || t[49] !== S
    ? ((Y = S || I ? void 0 : { scale: 1.06 }),
      (t[48] = I),
      (t[49] = S),
      (t[50] = Y))
    : (Y = t[50]);
  let X;
  t[51] !== I || t[52] !== S
    ? ((X = S || I ? void 0 : { scale: 0.94 }),
      (t[51] = I),
      (t[52] = S),
      (t[53] = X))
    : (X = t[53]);
  let Ye = m ? 0 : (i?.hiddenBlurRadiusPx ?? 0),
    Z;
  t[54] === Ye ? (Z = t[55]) : ((Z = ie(Ye)), (t[54] = Ye), (t[55] = Z));
  let Xe = +!!m,
    Ze = m || i == null ? 1 : i.hiddenScale,
    Q;
  t[56] !== Z || t[57] !== Xe || t[58] !== Ze
    ? ((Q = { filter: Z, opacity: Xe, scale: Ze }),
      (t[56] = Z),
      (t[57] = Xe),
      (t[58] = Ze),
      (t[59] = Q))
    : (Q = t[59]);
  let $;
  t[60] !== T || t[61] !== c.content || t[62] !== Q
    ? (($ = (0, N.jsx)(a.span, {
        animate: Q,
        className: `flex items-center justify-center`,
        initial: !1,
        transition: T,
        children: c.content,
      })),
      (t[60] = T),
      (t[61] = c.content),
      (t[62] = Q),
      (t[63] = $))
    : ($ = t[63]);
  let Qe;
  return (
    t[64] !== V ||
    t[65] !== ve ||
    t[66] !== c.ariaLabel ||
    t[67] !== u ||
    t[68] !== H ||
    t[69] !== U ||
    t[70] !== Ne ||
    t[71] !== Pe ||
    t[72] !== Fe ||
    t[73] !== Ie ||
    t[74] !== W ||
    t[75] !== G ||
    t[76] !== Be ||
    t[77] !== Ve ||
    t[78] !== He ||
    t[79] !== Ue ||
    t[80] !== We ||
    t[81] !== Ge ||
    t[82] !== J ||
    t[83] !== Y ||
    t[84] !== X ||
    t[85] !== $
      ? ((Qe = (0, N.jsx)(a.button, {
          type: `button`,
          animate: H,
          "aria-label": we,
          className: U,
          "data-avatar-overlay-native-corner-radius": Ne,
          "data-avatar-overlay-native-tint": Pe,
          "data-avatar-overlay-native-surface-id": Fe,
          "data-testid": `avatar-overlay-notification-badge`,
          "data-avatar-overlay-hit-region": Ie,
          initial: W,
          exit: G,
          onClick: ve,
          onUpdate: u,
          layout: Be,
          onLostPointerCapture: Ve,
          onPointerCancel: He,
          onPointerDown: Ue,
          onPointerMove: We,
          onPointerUp: Ge,
          style: J,
          transition: Je,
          whileHover: Y,
          whileTap: X,
          children: $,
        })),
        (t[64] = V),
        (t[65] = ve),
        (t[66] = c.ariaLabel),
        (t[67] = u),
        (t[68] = H),
        (t[69] = U),
        (t[70] = Ne),
        (t[71] = Pe),
        (t[72] = Fe),
        (t[73] = Ie),
        (t[74] = W),
        (t[75] = G),
        (t[76] = Be),
        (t[77] = Ve),
        (t[78] = He),
        (t[79] = Ue),
        (t[80] = We),
        (t[81] = Ge),
        (t[82] = J),
        (t[83] = Y),
        (t[84] = X),
        (t[85] = $),
        (t[86] = Qe))
      : (Qe = t[86]),
    Qe
  );
}
function ue({ avatarBounds: e, clientX: t, clientY: n }) {
  return `${n < e.top + e.height / 2 ? `top` : `bottom`}-${t < e.left + e.width / 2 ? `start` : `end`}`;
}
var de, M, N, fe, pe, me, he;
function ge() {
  return (ge = e(() => {
    ((de = d()),
      h(),
      o(),
      f(),
      c(),
      u(),
      (M = s()),
      k(),
      r(),
      t(),
      p(),
      A(),
      T(),
      (N = l()),
      (fe = 4),
      (pe = { damping: 20, mass: 0.7, stiffness: 420, type: `spring` }),
      (me = {
        "top-start": `top-0 left-0`,
        "top-end": `top-0 right-0`,
        "bottom-start": `bottom-0 left-0`,
        "bottom-end": `right-7 bottom-0`,
      }),
      (he = i(`avatar-mascot-notification-badge-corner`, `top-end`)));
  }))();
}
export {
  A as a,
  oe as c,
  ie as d,
  k as f,
  ce as i,
  ae as l,
  T as m,
  j as n,
  O as o,
  w as p,
  ge as r,
  D as s,
  le as t,
  E as u,
};
//# sourceMappingURL=avatar-mascot-button-ca321ff79dff.js.map
