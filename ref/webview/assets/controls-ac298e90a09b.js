import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  A4t as r,
  Atn as i,
  CEt as a,
  D4t as o,
  Dd as s,
  Din as c,
  Dtn as l,
  E4t as u,
  EEt as d,
  ET as f,
  Ein as p,
  FLt as m,
  Fu as h,
  GJt as g,
  H4t as _,
  H7t as v,
  H9t as y,
  Hcn as b,
  Hy as x,
  ILt as S,
  Iu as C,
  KJt as w,
  KNt as T,
  L4t as E,
  LE as D,
  Lu as O,
  M4t as ee,
  ME as k,
  M_ as A,
  N4t as te,
  Od as j,
  Oin as M,
  Otn as N,
  PE as P,
  Q9 as ne,
  QCt as re,
  QT as F,
  Qcn as ie,
  Qh as I,
  R7t as L,
  RE as R,
  Rin as z,
  Ru as B,
  Stn as V,
  TT as H,
  Tlt as ae,
  UK as U,
  UPt as W,
  Ucn as G,
  Uw as K,
  Uy as oe,
  V4t as se,
  VXt as ce,
  Vw as le,
  W4 as q,
  W7t as J,
  W9t as ue,
  WK as de,
  Win as fe,
  XT as pe,
  YPt as Y,
  ZA as me,
  ZCt as he,
  _7t as ge,
  _it as _e,
  _tn as ve,
  a6 as ye,
  cdn as be,
  cfn as xe,
  dtn as Se,
  eA as Ce,
  eg as we,
  eln as Te,
  f7t as Ee,
  ftn as De,
  gM as Oe,
  git as ke,
  gtn as X,
  gtt as Ae,
  htn as je,
  iin as Me,
  j4t as Ne,
  jEt as Pe,
  j_ as Fe,
  ktn as Ie,
  ldn as Le,
  ltn as Re,
  m7t as ze,
  nC as Be,
  oin as Ve,
  ott as He,
  p3 as Ue,
  q7 as We,
  rC as Ge,
  rin as Ke,
  sfn as qe,
  utn as Je,
  vM as Ye,
  vYt as Xe,
  vtn as Z,
  vtt as Ze,
  w4t as Qe,
  wlt as $e,
  xEt as et,
  xtn as tt,
  y7t as nt,
} from "./app-shared-122c56612a72.js";
import {
  $c as rt,
  $l as it,
  Af as at,
  Aln as ot,
  BA as st,
  CP as ct,
  Cgt as lt,
  Cl as ut,
  Fhn as Q,
  GA as dt,
  Git as ft,
  HA as pt,
  Ht as mt,
  IA as ht,
  Ihn as gt,
  JA as _t,
  KA as vt,
  LA as yt,
  OU as bt,
  P2t as xt,
  Qc as St,
  Ql as Ct,
  RA as wt,
  SP as Tt,
  SU as Et,
  TU as Dt,
  UA as Ot,
  UXt as kt,
  Ut as At,
  VA as jt,
  WA as Mt,
  WXt as Nt,
  Wit as Pt,
  Xc as Ft,
  Xl as It,
  YA as Lt,
  Yit as Rt,
  Zc as zt,
  Zl as Bt,
  _n as Vt,
  au as Ht,
  bzt as Ut,
  cl as Wt,
  el as Gt,
  eu as Kt,
  f4 as qt,
  gn as Jt,
  jU as Yt,
  jln as Xt,
  kU as Zt,
  kf as Qt,
  lIn as $t,
  p4 as en,
  qA as tn,
  sl as nn,
  tu as rn,
  uIn as an,
  wgt as on,
  xU as sn,
  xzt as cn,
  zA as ln,
} from "./app-initial-69cd8dbddec5.js";
import { r as un, t as dn } from "./transcript-state-b9ddf09d3e99.js";
import {
  a as fn,
  c as pn,
  d as mn,
  f as hn,
  i as gn,
  m as _n,
  p as vn,
  u as yn,
} from "./avatar-mascot-button-ca321ff79dff.js";
import { c as bn, l as xn } from "./aeon-appearance-colors-d82b123297e8.js";
import { n as Sn, t as Cn } from "./mini-orbit-artwork-5c14df455215.js";
import { n as wn, t as Tn } from "./sound-on-117fb73ae3d7.js";
import {
  n as En,
  t as Dn,
} from "./realtime-voice-handoff-target-aae9f8229bd3.js";
import {
  n as On,
  t as kn,
} from "./observed-message-performance-marker-f072c6d030b2.js";
var An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    (Ee(),
      yt(),
      w(),
      (An = J(g, () => null, {
        onMount: (e, t) =>
          t.watch(({ get: t }) => {
            let n = t(jt),
              r = t(Ot),
              i = t(pt);
            e((e) => {
              if (!r || e?.accountId !== n) return null;
              if (i == null) return e;
              let t = i.find(({ id: t }) => t === e.agent.id);
              return t == null ? null : { ...e, agent: t };
            });
          }),
      })),
      (jn = L(g, ({ get: e }) => {
        let t = e(An);
        return e(Ot) && t?.accountId === e(jt) ? t.agent : null;
      })),
      (Mn = L(g, ({ get: e }) => e(jn) != null)));
  }))();
}
function Pn(e) {
  e.set(Fn, (e) => e + 1);
}
var Fn, In, Ln, Rn, zn;
function Bn() {
  return (Bn = e(() => {
    (Ee(),
      de(),
      yt(),
      w(),
      Tt(),
      tn(),
      dn(),
      Nn(),
      (Fn = J(g, 0)),
      (In = v(
        g,
        () => null,
        ({ get: e, scope: t, set: n }) => {
          let r = e(jt);
          if ((n(null), !e(Ot))) return;
          let i = new Map(),
            a = null,
            o = null,
            s,
            c;
          function l(e) {
            let t = a?.kind === `onboarding` && e?.kind !== `onboarding`;
            ((a = e), n(e), t && dt(r));
          }
          function u() {
            (clearTimeout(c), (c = setTimeout(() => l(null), 1e4)));
          }
          let d = t.watch(({ get: e }) => {
            let t = e(U) && !e(un) && e(jn) == null,
              n = e(wt),
              r = e(pt),
              d = e(Mt),
              f = e(Fn),
              p = s != null && f !== s;
            s = f;
            let m = null,
              h = !1;
            for (let t of r ?? []) {
              let { data: r } = e(ct, t.conversationId);
              if (r == null) {
                i.delete(t.id);
                continue;
              }
              let o =
                  r.latestMessage == null
                    ? null
                    : {
                        id: JSON.stringify([r.roomId, r.latestMessage.id]),
                        text:
                          r.latestMessage.text ||
                          r.latestMessage.preview ||
                          null,
                        message: r.latestMessage,
                      },
                s = i.get(t.id),
                c = s?.roomId === r.roomId && o != null && s.id !== o.id,
                l = r.hasUnread,
                u = n?.id === t.id,
                f = c && (l || u),
                p = !u && s?.hasUnread === !0 && !l;
              (i.set(t.id, {
                roomId: r.roomId,
                id: o?.id ?? null,
                hasUnread: l,
              }),
                !((n != null && !u) || d.includes(t.id)) &&
                  o != null &&
                  (f || (!p && !h && a?.agent.id === t.id && a.id === o.id)) &&
                  ((m = { kind: `message`, agent: t, ...o }), (h ||= f)));
            }
            if (r != null)
              for (let e of i.keys()) r.some((t) => t.id === e) || i.delete(e);
            let g = e(ln);
            (g == null
              ? (o = null)
              : t &&
                (g.mode === `temporary` || n?.id === g.agent.id) &&
                (o !== g.agent.id || a?.kind === `onboarding`) &&
                ((h = o !== g.agent.id),
                (o = g.agent.id),
                (m = {
                  kind: `onboarding`,
                  agent: g.agent,
                  id: `orbit-onboarding`,
                  onboarding: g,
                })),
              !t || m == null
                ? (clearTimeout(c), l(null))
                : (l(m), (h || p) && u()));
          });
          return () => {
            (d(), clearTimeout(c), a?.kind === `onboarding` && dt(r));
          };
        },
      )),
      (Ln = L(g, ({ get: e }) => {
        let t = e(wt);
        return e(U) &&
          t != null &&
          !e(Mt).includes(t.id) &&
          !e(un) &&
          e(jn) == null &&
          e(ct, t.conversationId).data?.isTyping
          ? t
          : null;
      })),
      (Rn = L(g, ({ get: e }) => e(In) != null || e(Ln) != null)),
      (zn = L(g, ({ get: e }) => {
        let t = e(In);
        return t?.kind === `onboarding` && t.onboarding.mode === `temporary`;
      })));
  }))();
}
function Vn(e) {
  return e === `primary` ? `activity-primary` : `activity-secondary`;
}
var Hn;
function Un() {
  return (Un = e(() => {
    Hn = [`activity-primary`, `activity-secondary`, `activity-tertiary`];
  }))();
}
function Wn(e) {
  let t = (0, Zn.c)(62),
    {
      children: n,
      className: r,
      animatesCssEntry: i,
      cssHeight: a,
      cssWidth: o,
      foregroundTransition: s,
      hidesForegroundImmediately: c,
      hidesMaterialForHiddenStart: l,
      isStackedBehindPrimary: u,
      retainsForeground: d,
      nativeSurfaceId: f,
      publishesLayoutMeasurement: p,
      rendersMaterial: m,
      onContextMenu: h,
      onFocusCapture: g,
      onPointerEnter: _,
      onPointerLeave: v,
      onPointerMove: y,
      onMaterialUpdate: x,
      onUpdate: S,
      overflowContent: C,
      prefersReducedMotion: w,
      presentedHeight: T,
      contentX: E,
      swipeX: D,
      contentY: O,
      attachmentContent: ee,
      prominence: k,
    } = e,
    A = i === void 0 || i,
    te = c !== void 0 && c,
    j = l !== void 0 && l,
    M = u !== void 0 && u,
    N = d !== void 0 && d,
    P = p === void 0 || p,
    ne = m === void 0 || m,
    re = w !== void 0 && w,
    F = a != null || T != null,
    ie = M && !N ? 0 : 1,
    I;
  t[0] === ie ? (I = t[1]) : ((I = { opacity: ie }), (t[0] = ie), (t[1] = I));
  let L = F ? `h-full rounded-[inherit]` : `flow-root`,
    R = te && M && `invisible`,
    z;
  t[2] !== L || t[3] !== R
    ? ((z = b(L, R)), (t[2] = L), (t[3] = R), (t[4] = z))
    : (z = t[4]);
  let B;
  t[5] === s
    ? (B = t[6])
    : ((B = s ?? { duration: 0.18, ease: `easeOut` }), (t[5] = s), (t[6] = B));
  let H = F ? `relative h-full overflow-clip rounded-[inherit]` : void 0,
    ae;
  t[7] !== E || t[8] !== O
    ? ((ae = { x: E, y: O }), (t[7] = E), (t[8] = O), (t[9] = ae))
    : (ae = t[9]);
  let U;
  t[10] !== n || t[11] !== ae
    ? ((U = (0, Qn.jsx)(V.div, {
        className: `flow-root`,
        "data-avatar-overlay-activity-content": !0,
        style: ae,
        children: n,
      })),
      (t[10] = n),
      (t[11] = ae),
      (t[12] = U))
    : (U = t[12]);
  let W;
  t[13] !== ee || t[14] !== H || t[15] !== U
    ? ((W = (0, Qn.jsxs)(`div`, { className: H, children: [ee, U] })),
      (t[13] = ee),
      (t[14] = H),
      (t[15] = U),
      (t[16] = W))
    : (W = t[16]);
  let G;
  t[17] !== C || t[18] !== I || t[19] !== z || t[20] !== B || t[21] !== W
    ? ((G = (0, Qn.jsxs)(V.div, {
        animate: I,
        className: z,
        "data-avatar-overlay-foreground": !0,
        initial: !1,
        transition: B,
        children: [W, C],
      })),
      (t[17] = C),
      (t[18] = I),
      (t[19] = z),
      (t[20] = B),
      (t[21] = W),
      (t[22] = G))
    : (G = t[22]);
  let K = G,
    oe = a == null ? o : void 0,
    se;
  t[23] !== a || t[24] !== oe
    ? ((se = { opacity: 1, height: a, width: oe }),
      (t[23] = a),
      (t[24] = oe),
      (t[25] = se))
    : (se = t[25]);
  let ce;
  t[26] === A
    ? (ce = t[27])
    : ((ce = A ? { opacity: 0 } : !1), (t[26] = A), (t[27] = ce));
  let le = P ? `notification-tray-row` : void 0,
    q;
  t[28] !== o || t[29] !== F || t[30] !== T
    ? ((q = F ? { height: T, width: o } : void 0),
      (t[28] = o),
      (t[29] = F),
      (t[30] = T),
      (t[31] = q))
    : (q = t[31]);
  let J;
  t[32] === re
    ? (J = t[33])
    : ((J = {
        duration: 0.18,
        ease: `easeOut`,
        height: re
          ? { duration: 0 }
          : { duration: 0.22, ease: [0.23, 1, 0.32, 1] },
      }),
      (t[32] = re),
      (t[33] = J));
  let ue;
  t[34] !== x || t[35] !== S
    ? ((ue = (e) => {
        (x?.(e), S?.());
      }),
      (t[34] = x),
      (t[35] = S),
      (t[36] = ue))
    : (ue = t[36]);
  let de;
  t[37] !== r ||
  t[38] !== K ||
  t[39] !== F ||
  t[40] !== te ||
  t[41] !== j ||
  t[42] !== M ||
  t[43] !== f ||
  t[44] !== S ||
  t[45] !== k ||
  t[46] !== ne ||
  t[47] !== D
    ? ((de = ne
        ? (0, Qn.jsx)($n, {
            style: { x: D },
            "data-avatar-overlay-hit-region":
              D == null ? void 0 : `activity-pill`,
            onUpdate: D == null ? void 0 : S,
            className: b(r, F && `h-full`, te && j && M && `invisible`),
            "data-avatar-overlay-stacked-behind-primary": M || void 0,
            nativeSurfaceId: f ?? Vn(k),
            variant: `activity`,
            children: K,
          })
        : (0, Qn.jsx)(`div`, { className: b(r, F && `h-full`), children: K })),
      (t[37] = r),
      (t[38] = K),
      (t[39] = F),
      (t[40] = te),
      (t[41] = j),
      (t[42] = M),
      (t[43] = f),
      (t[44] = S),
      (t[45] = k),
      (t[46] = ne),
      (t[47] = D),
      (t[48] = de))
    : (de = t[48]);
  let fe;
  return (
    t[49] !== h ||
    t[50] !== g ||
    t[51] !== _ ||
    t[52] !== v ||
    t[53] !== y ||
    t[54] !== se ||
    t[55] !== ce ||
    t[56] !== le ||
    t[57] !== q ||
    t[58] !== J ||
    t[59] !== ue ||
    t[60] !== de
      ? ((fe = (0, Qn.jsx)(V.div, {
          animate: se,
          initial: ce,
          className: `group relative z-10 w-full text-start no-drag`,
          "data-avatar-overlay-measure": le,
          role: `listitem`,
          style: q,
          transition: J,
          onContextMenu: h,
          onFocusCapture: g,
          onPointerEnter: _,
          onPointerLeave: v,
          onPointerMove: y,
          onUpdate: ue,
          children: de,
        })),
        (t[49] = h),
        (t[50] = g),
        (t[51] = _),
        (t[52] = v),
        (t[53] = y),
        (t[54] = se),
        (t[55] = ce),
        (t[56] = le),
        (t[57] = q),
        (t[58] = J),
        (t[59] = ue),
        (t[60] = de),
        (t[61] = fe))
      : (fe = t[61]),
    fe
  );
}
function Gn(e) {
  let t = (0, Zn.c)(16),
    n,
    r,
    i,
    a,
    o,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]))
    : (({
        children: n,
        className: r,
        nativeSurfaceId: i,
        size: o,
        tone: s,
        ...a
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s));
  let c = s === void 0 ? `neutral` : s,
    l;
  t[7] === r
    ? (l = t[8])
    : ((l = b(vn.CompactMaterial, r)), (t[7] = r), (t[8] = l));
  let u = o === `small` ? `compact-small` : `compact-micro`,
    d;
  return (
    t[9] !== n ||
    t[10] !== i ||
    t[11] !== a ||
    t[12] !== l ||
    t[13] !== u ||
    t[14] !== c
      ? ((d = (0, Qn.jsx)(Jn, {
          ...a,
          className: l,
          nativeSurfaceId: i,
          tone: c,
          variant: u,
          children: n,
        })),
        (t[9] = n),
        (t[10] = i),
        (t[11] = a),
        (t[12] = l),
        (t[13] = u),
        (t[14] = c),
        (t[15] = d))
      : (d = t[15]),
    d
  );
}
function Kn(e) {
  let t = (0, Zn.c)(12),
    { notificationCount: n } = e,
    r = E[1],
    i = E[2],
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = _({ height: 56, left: 0, top: 0, width: 330 }, r)), (t[0] = a))
    : (a = t[0]);
  let o = a,
    s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = _({ height: 56, left: 0, top: 0, width: 330 }, i)), (t[1] = s))
    : (s = t[1]);
  let c = s,
    l;
  t[2] === n ? (l = t[3]) : ((l = se(n)), (t[2] = n), (t[3] = l));
  let u;
  t[4] === l ? (u = t[5]) : ((u = { height: l }), (t[4] = l), (t[5] = u));
  let d;
  t[6] === n
    ? (d = t[7])
    : ((d =
        n > 2
          ? (0, Qn.jsx)(Jn, {
              className: vn.ActivityBacking,
              "data-avatar-overlay-stacked-behind-primary": !0,
              nativeSurfaceId: `activity-tertiary`,
              style: c,
              variant: `activity`,
            })
          : null),
      (t[6] = n),
      (t[7] = d));
  let f;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Qn.jsx)(Jn, {
        className: vn.ActivityBacking,
        "data-avatar-overlay-stacked-behind-primary": !0,
        nativeSurfaceId: `activity-secondary`,
        style: o,
        variant: `activity`,
      })),
      (t[8] = f))
    : (f = t[8]);
  let p;
  return (
    t[9] !== u || t[10] !== d
      ? ((p = (0, Qn.jsxs)(`div`, {
          "aria-hidden": `true`,
          className: `absolute top-0 right-0 left-0`,
          "data-avatar-overlay-measure": `notification-tray-row`,
          style: u,
          children: [d, f],
        })),
        (t[9] = u),
        (t[10] = d),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
function qn(e) {
  let t = (0, Zn.c)(19),
    {
      children: n,
      emptyWidth: r,
      onBlurCapture: i,
      onFocusCapture: a,
      onPointerDown: o,
      onPointerEnter: s,
      onPointerLeave: c,
      onSubmit: l,
      onUpdate: u,
      width: d,
    } = e,
    f;
  t[0] === d
    ? (f = t[1])
    : ((f = { opacity: 1, width: d }), (t[0] = d), (t[1] = f));
  let p;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { opacity: 0 }), (t[2] = p))
    : (p = t[2]);
  let m;
  t[3] === r
    ? (m = t[4])
    : ((m = { opacity: 0, width: r }), (t[3] = r), (t[4] = m));
  let h, g;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = {
        opacity: { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
        width: { bounce: 0.22, type: `spring`, visualDuration: 0.32 },
      }),
      (g = b(vn.Material, vn.QuickChatMaterial)),
      (t[5] = h),
      (t[6] = g))
    : ((h = t[5]), (g = t[6]));
  let _;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = { maxWidth: `calc(100vw - 12px)` }), (t[7] = _))
    : (_ = t[7]);
  let v;
  return (
    t[8] !== n ||
    t[9] !== i ||
    t[10] !== a ||
    t[11] !== o ||
    t[12] !== s ||
    t[13] !== c ||
    t[14] !== l ||
    t[15] !== u ||
    t[16] !== f ||
    t[17] !== m
      ? ((v = (0, Qn.jsx)(V.form, {
          animate: f,
          exit: p,
          initial: m,
          transition: h,
          className: g,
          "data-avatar-overlay-hit-region": `notification-composer`,
          "data-avatar-overlay-material": `css`,
          "data-avatar-overlay-native-corner-radius": `20`,
          "data-avatar-overlay-native-surface-id": `composer`,
          style: _,
          onBlurCapture: i,
          onFocusCapture: a,
          onPointerDown: o,
          onPointerEnter: s,
          onPointerLeave: c,
          onSubmit: l,
          onUpdate: u,
          children: n,
        })),
        (t[8] = n),
        (t[9] = i),
        (t[10] = a),
        (t[11] = o),
        (t[12] = s),
        (t[13] = c),
        (t[14] = l),
        (t[15] = u),
        (t[16] = f),
        (t[17] = m),
        (t[18] = v))
      : (v = t[18]),
    v
  );
}
function Jn(e) {
  let t = (0, Zn.c)(15),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({ className: n, nativeSurfaceId: r, tone: a, variant: o, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let s = o ?? r,
    c =
      (o === `quick-chat` || o === `quick-chat-stash`) && vn.QuickChatMaterial,
    l;
  t[6] !== n || t[7] !== c
    ? ((l = b(vn.Material, c, n)), (t[6] = n), (t[7] = c), (t[8] = l))
    : (l = t[8]);
  let u;
  return (
    t[9] !== s || t[10] !== r || t[11] !== i || t[12] !== l || t[13] !== a
      ? ((u = (0, Qn.jsx)(`div`, {
          ...i,
          className: l,
          "data-avatar-overlay-compact-tone": a,
          "data-avatar-overlay-material": `css`,
          "data-avatar-overlay-material-variant": s,
          "data-avatar-overlay-native-surface-id": r,
        })),
        (t[9] = s),
        (t[10] = r),
        (t[11] = i),
        (t[12] = l),
        (t[13] = a),
        (t[14] = u))
      : (u = t[14]),
    u
  );
}
function Yn(e) {
  let t = (0, Zn.c)(10),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ className: n, variant: i, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a;
  t[4] === n ? (a = t[5]) : ((a = b(vn.Control, n)), (t[4] = n), (t[5] = a));
  let o;
  return (
    t[6] !== r || t[7] !== a || t[8] !== i
      ? ((o = (0, Qn.jsx)(k, {
          ...r,
          className: a,
          "data-avatar-overlay-control": i,
          "data-avatar-overlay-material": `css`,
        })),
        (t[6] = r),
        (t[7] = a),
        (t[8] = i),
        (t[9] = o))
      : (o = t[9]),
    o
  );
}
function Xn(e) {
  let t = (0, Zn.c)(27),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d,
    f;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (u = t[9]),
      (d = t[10]),
      (f = t[11]))
    : (({
        className: n,
        as: a,
        hasInlineSubtitle: o,
        hasWaitingRequest: s,
        isExpanded: c,
        isLoading: l,
        isOverflowContent: u,
        notificationKind: r,
        truncate: d,
        variant: f,
        ...i
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f));
  let p = a === void 0 ? `span` : a,
    m = o !== void 0 && o,
    h = s !== void 0 && s,
    g = c !== void 0 && c,
    _ = l !== void 0 && l,
    v = u !== void 0 && u,
    y = d !== void 0 && d,
    x = f === void 0 ? `subtitle` : f,
    S = _ && `loading-shimmer-pure-text`,
    C;
  t[12] !== n || t[13] !== S
    ? ((C = b(vn.ActivityText, S, n)), (t[12] = n), (t[13] = S), (t[14] = C))
    : (C = t[14]);
  let w = (h && g) || void 0,
    T = m || void 0,
    E = _ || void 0,
    D = v ? `true` : void 0,
    O = y && _ ? `truncate` : void 0,
    ee = h || void 0,
    k;
  return (
    t[15] !== p ||
    t[16] !== r ||
    t[17] !== i ||
    t[18] !== C ||
    t[19] !== w ||
    t[20] !== T ||
    t[21] !== E ||
    t[22] !== D ||
    t[23] !== O ||
    t[24] !== ee ||
    t[25] !== x
      ? ((k = (0, Qn.jsx)(p, {
          ...i,
          className: C,
          "data-avatar-overlay-activity-text": x,
          "data-avatar-overlay-expanded-waiting-request": w,
          "data-avatar-overlay-inline-subtitle": T,
          "data-avatar-overlay-loading": E,
          "data-avatar-overlay-notification-kind": r,
          "data-avatar-overlay-overflow-content": D,
          "data-avatar-overlay-shimmer-overflow": O,
          "data-avatar-overlay-waiting-request": ee,
        })),
        (t[15] = p),
        (t[16] = r),
        (t[17] = i),
        (t[18] = C),
        (t[19] = w),
        (t[20] = T),
        (t[21] = E),
        (t[22] = D),
        (t[23] = O),
        (t[24] = ee),
        (t[25] = x),
        (t[26] = k))
      : (k = t[26]),
    k
  );
}
var Zn, Qn, $n;
function er() {
  return (er = e(() => {
    ((Zn = qe()),
      G(),
      tt(),
      Xe(),
      P(),
      Un(),
      _n(),
      (Qn = Te()),
      ($n = V.create(Jn)));
  }))();
}
var tr, nr;
function rr() {
  return (rr = e(() => {
    ((tr = `_Quote_1kdnj_1`), (nr = { Quote: tr }));
  }))();
}
function ir(e) {
  let t = (0, ar.c)(15),
    { reply: n, onRemove: r } = e,
    i = z(),
    a;
  t[0] === n.text ? (a = t[1]) : ((a = S(n.text)), (t[0] = n.text), (t[1] = a));
  let o = a,
    s,
    c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, or.jsx)(D, { asset: $e })),
      (c = b(`min-w-0 flex-1 truncate select-text`, nr.Quote)),
      (t[2] = s),
      (t[3] = c))
    : ((s = t[2]), (c = t[3]));
  let l;
  t[4] === i
    ? (l = t[5])
    : ((l = i.formatMessage({
        id: `avatarOverlay.transcript.quotedMessage`,
        defaultMessage: `Replying to message`,
        description: `Accessible label for the quoted original message in an orb reply`,
      })),
      (t[4] = i),
      (t[5] = l));
  let u;
  t[6] !== l || t[7] !== o
    ? ((u = (0, or.jsx)(`blockquote`, {
        className: c,
        "aria-label": l,
        title: o,
        children: o,
      })),
      (t[6] = l),
      (t[7] = o),
      (t[8] = u))
    : (u = t[8]);
  let d;
  t[9] !== i || t[10] !== r
    ? ((d =
        r == null
          ? null
          : (0, or.jsx)(k, {
              "aria-label": i.formatMessage({
                id: `avatarOverlay.transcript.removeReply`,
                defaultMessage: `Remove reply`,
                description: `Remove the quoted message from the orb composer without clearing the draft`,
              }),
              color: `ghostSecondary`,
              size: `iconCircleSm`,
              onClick: r,
              children: (0, or.jsx)(Ae, {}),
            })),
      (t[9] = i),
      (t[10] = r),
      (t[11] = d))
    : (d = t[11]);
  let f;
  return (
    t[12] !== u || t[13] !== d
      ? ((f = (0, or.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-1 rounded-xl bg-surface-secondary px-2 py-1.5 text-size-chat-sm leading-4 text-secondary`,
          children: [s, u, d],
        })),
        (t[12] = u),
        (t[13] = d),
        (t[14] = f))
      : (f = t[14]),
    f
  );
}
var ar, or;
function sr() {
  return (sr = e(() => {
    ((ar = qe()), ae(), G(), m(), M(), P(), R(), Ze(), rr(), (or = Te()));
  }))();
}
var cr, lr;
function ur() {
  return (ur = e(() => {
    ((cr = `_dot_lkvm0_1`),
      (lr = { dot: cr, "typing-bounce": `_typing-bounce_lkvm0_31` }));
  }))();
}
function dr(e) {
  let t = (0, pr.c)(13),
    { agent: n } = e,
    r = z(),
    i;
  t[0] === n.artwork
    ? (i = t[1])
    : ((i = qt(n.artwork)), (t[0] = n.artwork), (t[1] = i));
  let a;
  t[2] === i ? (a = t[3]) : ((a = { color: i }), (t[2] = i), (t[3] = a));
  let o;
  if (t[4] !== n.name || t[5] !== r) {
    let e = n.name,
      i;
    (t[7] === n.name
      ? (i = t[8])
      : ((i = gt(n.name)), (t[7] = n.name), (t[8] = i)),
      (o = r.formatMessage(
        {
          id: `mini.orbitNotification.typing.dot`,
          defaultMessage: `{hasName, select, true {{name}} other {Your dot}} is typing`,
          description: `Accessible label for the typing indicator above the dot avatar in Mini. Use its custom name when present; dot is an untranslated product name.`,
        },
        { name: e, hasName: !i },
      )),
      (t[4] = n.name),
      (t[5] = r),
      (t[6] = o));
  } else o = t[6];
  let s;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = [0, 1, 2].map(fr)), (t[9] = s))
    : (s = t[9]);
  let c;
  return (
    t[10] !== a || t[11] !== o
      ? ((c = (0, mr.jsx)(`div`, {
          className: `flex items-center justify-center gap-0.5 text-default`,
          style: a,
          role: `status`,
          "aria-label": o,
          children: s,
        })),
        (t[10] = a),
        (t[11] = o),
        (t[12] = c))
      : (c = t[12]),
    c
  );
}
function fr(e) {
  return (0, mr.jsx)(`span`, { className: lr.dot, "aria-hidden": !0 }, e);
}
var pr, mr;
function hr() {
  return (hr = e(() => {
    ((pr = qe()), M(), en(), Q(), ur(), (mr = Te()));
  }))();
}
function gr(e, t = !1) {
  if (t) return { type: `spring`, visualDuration: 0.44, bounce: 0.22 };
  let n = pn.filter,
    r = e ? 0.9 : 1.25;
  return {
    type: n.type,
    damping: n.damping / r,
    mass: n.mass,
    stiffness: n.stiffness / r ** 2,
  };
}
function _r() {
  return (_r = e(() => {
    hn();
  }))();
}
function vr(e) {
  let t = (0, yr.c)(23),
    {
      ref: n,
      className: r,
      children: a,
      placement: o,
      origin: s,
      animatesFromBar: c,
    } = e,
    l = (0, br.useRef)(null),
    u = De(),
    d = i(),
    p;
  t[0] !== c || t[1] !== d || t[2] !== s?.current || t[3] !== o || t[4] !== u
    ? ((p = () => {
        let e = l.current,
          t = s?.current;
        if (e == null || o !== `header` || !c || !d || u) return;
        e.style.visibility = `hidden`;
        let n,
          r = () => {
            let r = t?.bar,
              i = e.getBoundingClientRect();
            if (r != null && i.width > 0 && i.height > 0) {
              let t = i.width / e.offsetWidth,
                a = `translate(${(r.left - window.screenX - i.left) / t}px, ${(r.top - window.screenY - i.top) / t}px) scale(${r.width / i.width}, ${r.height / i.height})`;
              ((e.style.transformOrigin = `top left`),
                (e.style.transform = a),
                (n = Re(
                  e,
                  { transform: [a, `translate(0px, 0px) scale(1, 1)`] },
                  gr(!0, !0),
                )));
            }
            e.style.removeProperty(`visibility`);
          };
        return (
          Me.postRender(r),
          () => {
            if (t != null) {
              let n = e.getBoundingClientRect();
              t.header = {
                left: n.left + window.screenX,
                top: n.top + window.screenY,
                width: n.width,
                height: n.height,
              };
            }
            (Ke(r), n?.stop());
          }
        );
      }),
      (t[0] = c),
      (t[1] = d),
      (t[2] = s?.current),
      (t[3] = o),
      (t[4] = u),
      (t[5] = p))
    : (p = t[5]);
  let m;
  (t[6] !== c || t[7] !== d || t[8] !== s || t[9] !== o || t[10] !== u
    ? ((m = [c, d, s, o, u]),
      (t[6] = c),
      (t[7] = d),
      (t[8] = s),
      (t[9] = o),
      (t[10] = u),
      (t[11] = m))
    : (m = t[11]),
    (0, br.useLayoutEffect)(p, m));
  let h;
  t[12] !== c || t[13] !== n || t[14] !== s || t[15] !== o
    ? ((h = f(n, (e) => {
        if (((l.current = e), e != null && o === `bar` && c && s != null))
          return () => {
            let t = e.getBoundingClientRect();
            s.current.bar = {
              left: t.left + window.screenX,
              top: t.top + window.screenY,
              width: t.width,
              height: t.height,
            };
          };
      })),
      (t[12] = c),
      (t[13] = n),
      (t[14] = s),
      (t[15] = o),
      (t[16] = h))
    : (h = t[16]);
  let g;
  t[17] === r
    ? (g = t[18])
    : ((g = b(`inline-flex`, r)), (t[17] = r), (t[18] = g));
  let _;
  return (
    t[19] !== a || t[20] !== h || t[21] !== g
      ? ((_ = (0, xr.jsx)(`span`, { ref: h, className: g, children: a })),
        (t[19] = a),
        (t[20] = h),
        (t[21] = g),
        (t[22] = _))
      : (_ = t[22]),
    _
  );
}
var yr, br, xr;
function Sr() {
  return (Sr = e(() => {
    ((yr = qe()),
      G(),
      Je(),
      Ve(),
      Ie(),
      Se(),
      (br = xe()),
      H(),
      _r(),
      (xr = Te()));
  }))();
}
function Cr(e) {
  let t = (0, Tr.c)(26),
    { ref: n, compact: r, iconStyle: i, isSelected: a, onActivate: o } = e,
    s = ze(g),
    c = z(),
    l = nt(wt),
    u = nt(jn),
    d = u ?? l,
    f;
  t[0] === d
    ? (f = t[1])
    : ((f =
        d == null
          ? null
          : { conversationId: d.conversationId, hostId: d.hostId }),
      (t[0] = d),
      (t[1] = f));
  let p = f,
    m = ge(bt, p),
    h = ge(Zt, p),
    [_, v] = (0, Er.useOptimistic)(h),
    y = ge(sn, p),
    b;
  t[2] !== c || t[3] !== p || t[4] !== s
    ? ((b = async (e) => {
        if (p != null)
          try {
            (e.type === `set-microphone-muted` && v(e.muted),
              await Et(s, p, e));
          } catch {
            s.get(Y).danger(
              c.formatMessage({
                id: `restricted.orbit.voiceCall.controlFailed`,
                defaultMessage: `Couldn’t update the call. Please try again`,
                description: `Error when a dot call control fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `restricted.orbit.voiceCall.controlFailed`,
                },
              },
            );
          }
      }),
      (t[2] = c),
      (t[3] = p),
      (t[4] = s),
      (t[5] = b))
    : (b = t[5]);
  let x = b,
    S;
  t[6] !== x ||
  t[7] !== p ||
  t[8] !== o ||
  t[9] !== m ||
  t[10] !== s ||
  t[11] !== u
    ? ((S = () => {
        (Le.debug(`Mini Dot call control activated`, {
          safe: { phase: m, fromTemporaryTranscript: u != null },
        }),
          o(),
          m === `inactive` && p != null
            ? Yt(s, p)
            : (0, Er.startTransition)(() => x({ type: `stop` })));
      }),
      (t[6] = x),
      (t[7] = p),
      (t[8] = o),
      (t[9] = m),
      (t[10] = s),
      (t[11] = u),
      (t[12] = S))
    : (S = t[12]);
  let C;
  t[13] !== x || t[14] !== _
    ? ((C = () =>
        (0, Er.startTransition)(() =>
          x({ type: `set-microphone-muted`, muted: !_ }),
        )),
      (t[13] = x),
      (t[14] = _),
      (t[15] = C))
    : (C = t[15]);
  let w;
  return (
    t[16] !== r ||
    t[17] !== i ||
    t[18] !== a ||
    t[19] !== y ||
    t[20] !== _ ||
    t[21] !== m ||
    t[22] !== n ||
    t[23] !== S ||
    t[24] !== C
      ? ((w = (0, Dr.jsx)(wr, {
          ref: n,
          compact: r,
          iconStyle: i,
          isSelected: a,
          isStartAvailable: y,
          phase: m,
          microphoneMuted: _,
          onClick: S,
          onToggleMicrophoneMute: C,
        })),
        (t[16] = r),
        (t[17] = i),
        (t[18] = a),
        (t[19] = y),
        (t[20] = _),
        (t[21] = m),
        (t[22] = n),
        (t[23] = S),
        (t[24] = C),
        (t[25] = w))
      : (w = t[25]),
    w
  );
}
function wr(e) {
  let t = (0, Tr.c)(44),
    {
      ref: n,
      compact: r,
      iconStyle: i,
      isSelected: a,
      isStartAvailable: o,
      phase: s,
      microphoneMuted: c,
      onClick: l,
      onToggleMicrophoneMute: u,
    } = e,
    d = r !== void 0 && r,
    f = a !== void 0 && a,
    p = z(),
    m = (0, Er.useId)(),
    h = s !== `inactive`,
    g = d ? _e : A,
    _ = d ? C : B,
    v;
  t[0] !== h || t[1] !== p
    ? ((v = h
        ? p.formatMessage({
            id: `restricted.orbit.voiceCall.hangUp`,
            defaultMessage: `Hang up`,
            description: `End the dot voice call`,
          })
        : p.formatMessage({
            id: `restricted.orbit.voiceCall.start`,
            defaultMessage: `Start call`,
            description: `Start a voice call with this dot`,
          })),
      (t[0] = h),
      (t[1] = p),
      (t[2] = v))
    : (v = t[2]);
  let y = v,
    x;
  t[3] !== p || t[4] !== c
    ? ((x = c
        ? p.formatMessage({
            id: `restricted.orbit.voiceCall.unmuteMic`,
            defaultMessage: `Unmute microphone`,
            description: `Enable the microphone in the dot call`,
          })
        : p.formatMessage({
            id: `restricted.orbit.voiceCall.muteMic`,
            defaultMessage: `Mute microphone`,
            description: `Mute the microphone in the dot call`,
          })),
      (t[3] = p),
      (t[4] = c),
      (t[5] = x))
    : (x = t[5]);
  let S = x,
    w;
  if (s === `starting`) {
    let e;
    (t[6] === p
      ? (e = t[7])
      : ((e = p.formatMessage({
          id: `restricted.orbit.voiceCall.calling`,
          defaultMessage: `Calling…`,
          description: `Status while connecting a dot voice call`,
        })),
        (t[6] = p),
        (t[7] = e)),
      (w = e));
  }
  let T;
  t[8] !== d || t[9] !== s || t[10] !== w || t[11] !== m
    ? ((T =
        s === `starting` &&
        (0, Dr.jsx)(`span`, {
          id: m,
          className: d
            ? `sr-only`
            : `pointer-events-none absolute inset-x-10 truncate text-center text-sm text-secondary`,
          children: w,
        })),
      (t[8] = d),
      (t[9] = s),
      (t[10] = w),
      (t[11] = m),
      (t[12] = T))
    : (T = t[12]);
  let E;
  t[13] !== d || t[14] !== h || t[15] !== S || t[16] !== c || t[17] !== u
    ? ((E =
        h &&
        !d &&
        (0, Dr.jsxs)(Dr.Fragment, {
          children: [
            (0, Dr.jsx)(pe, {
              tooltipContent: S,
              children: (0, Dr.jsx)(`button`, {
                className: `flex h-full w-10 shrink-0 cursor-interaction items-center justify-center text-default focus-visible:outline-none`,
                "aria-label": S,
                "aria-pressed": c,
                "data-quick-chat-control": !0,
                type: `button`,
                onClick: u,
                children: (0, Dr.jsx)(D, { asset: c ? j : oe }),
              }),
            }),
            (0, Dr.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `pointer-events-none absolute inset-y-2 left-10 w-px bg-border`,
              "data-quick-chat-divider": `voice`,
            }),
          ],
        })),
      (t[13] = d),
      (t[14] = h),
      (t[15] = S),
      (t[16] = c),
      (t[17] = u),
      (t[18] = E))
    : (E = t[18]);
  let O = w ?? y,
    ee = s === `starting` && !d ? `ms-auto w-10 shrink-0` : `min-w-0 flex-1`,
    k;
  t[19] === ee
    ? (k = t[20])
    : ((k = b(
        `flex h-full cursor-interaction items-center justify-center rounded-full text-default`,
        ee,
      )),
      (t[19] = ee),
      (t[20] = k));
  let te = w == null ? void 0 : m,
    M = h || f,
    N = h ? `` : `surface`,
    P = !h && !o,
    ne = h ? _ : g,
    re = h ? `text-danger` : void 0,
    F;
  t[21] !== ne || t[22] !== re
    ? ((F = (0, Dr.jsx)(D, { asset: ne, className: re })),
      (t[21] = ne),
      (t[22] = re),
      (t[23] = F))
    : (F = t[23]);
  let ie;
  t[24] !== i || t[25] !== F
    ? ((ie = (0, Dr.jsx)(V.span, {
        className: `flex shrink-0 items-center justify-center`,
        style: i,
        children: F,
      })),
      (t[24] = i),
      (t[25] = F),
      (t[26] = ie))
    : (ie = t[26]);
  let I;
  t[27] !== y ||
  t[28] !== l ||
  t[29] !== n ||
  t[30] !== te ||
  t[31] !== M ||
  t[32] !== N ||
  t[33] !== P ||
  t[34] !== ie ||
  t[35] !== k
    ? ((I = (0, Dr.jsx)(`button`, {
        ref: n,
        className: k,
        "aria-label": y,
        "aria-describedby": te,
        "aria-pressed": M,
        "data-quick-chat-control": N,
        disabled: P,
        type: `button`,
        onClick: l,
        children: ie,
      })),
      (t[27] = y),
      (t[28] = l),
      (t[29] = n),
      (t[30] = te),
      (t[31] = M),
      (t[32] = N),
      (t[33] = P),
      (t[34] = ie),
      (t[35] = k),
      (t[36] = I))
    : (I = t[36]);
  let L;
  t[37] !== I || t[38] !== O
    ? ((L = (0, Dr.jsx)(pe, { tooltipContent: O, children: I })),
      (t[37] = I),
      (t[38] = O),
      (t[39] = L))
    : (L = t[39]);
  let R;
  return (
    t[40] !== L || t[41] !== T || t[42] !== E
      ? ((R = (0, Dr.jsxs)(`div`, {
          className: `relative flex size-full items-center rounded-full select-none`,
          children: [T, E, L],
        })),
        (t[40] = L),
        (t[41] = T),
        (t[42] = E),
        (t[43] = R))
      : (R = t[43]),
    R
  );
}
var Tr, Er, Dr;
function Or() {
  return (Or = e(() => {
    ((Tr = qe()),
      x(),
      s(),
      Fe(),
      ke(),
      O(),
      h(),
      G(),
      tt(),
      Ee(),
      (Er = xe()),
      M(),
      yt(),
      R(),
      W(),
      F(),
      Nn(),
      w(),
      be(),
      Dt(),
      (Dr = Te()));
  }))();
}
function kr() {
  let e = (0, Mr.c)(4),
    t = Pe(ce.petSize),
    n;
  e[0] === t
    ? (n = e[1])
    : ((n = t === Nr ? null : jr(t)), (e[0] = t), (e[1] = n));
  let r;
  return (
    e[2] === n
      ? (r = e[3])
      : ((r = { mascotWidthPx: n }), (e[2] = n), (e[3] = r)),
    r
  );
}
function Ar(e) {
  if (e != null) return { [Fr]: `${jr(e)}px` };
}
function jr(e) {
  return Number.isFinite(e) ? Math.round(Math.min(224, Math.max(80, e))) : Nr;
}
var Mr, Nr, Pr, Fr;
function Ir() {
  return (Ir = e(() => {
    ((Mr = qe()),
      Xe(),
      a(),
      (Nr = ce.petSize.default),
      (Pr = 192 / 208),
      (Fr = `--codex-pet-width`));
  }))();
}
function Lr(e, t) {
  let n = e.get(jt);
  if (!e.get(Ot) || n == null) return !1;
  let r = e.get(st);
  if (t === `orbit`) {
    let t = e.get(pt)?.[0];
    if (r != null || t == null) return !1;
    let i = et(e.get, ce.petVisible);
    (e.set(Lt, { accountId: n, agentId: t.id, petVisibleBeforeOrbit: i }),
      e.set(st, { accountId: n, agent: t, petVisibleBeforeOrbit: i }),
      d(e, ce.petVisible, !1));
  } else {
    if (r == null || r.accountId !== n) return !1;
    (e.set(Lt, {
      accountId: n,
      agentId: null,
      petVisibleBeforeOrbit: r.petVisibleBeforeOrbit,
    }),
      e.set(st, null),
      d(e, ce.petVisible, r.petVisibleBeforeOrbit));
  }
  return (Le.debug(`Mini mode preference changed`, { safe: { mode: t } }), !0);
}
function Rr(e, t) {
  return t.defaultPrevented ||
    t.isComposing ||
    t.repeat ||
    t.altKey ||
    t.shiftKey ||
    (t.ctrlKey && t.metaKey) ||
    !K(t)
    ? !1
    : t.code === `Digit0` || t.code === `Numpad0` || t.key === `0`
      ? Lr(e, `pet`)
      : (t.code === `Digit1` || t.code === `Numpad1` || t.key === `1`) &&
        Lr(e, `orbit`);
}
function zr() {
  return (zr = e(() => {
    (Xe(), yt(), le(), a(), be(), _t());
  }))();
}
var Br;
function Vr() {
  return (Vr = e(() => {
    (Ee(),
      yt(),
      w(),
      Dt(),
      (Br = L(g, ({ get: e }) => {
        let t = e(wt);
        return t == null
          ? `inactive`
          : e(bt, { conversationId: t.conversationId, hostId: t.hostId });
      })));
  }))();
}
function Hr(e) {
  return e.compactControlWidth * 2 + e.compactControlGap;
}
function Ur({
  mascot: e,
  petControlsAppearance: t,
  quickChatBar: n,
  showsNotificationBadge: r,
}) {
  if (n != null)
    return { left: n.left + n.width / 2, top: n.top + n.height + ei };
  let i = Yr({
    controlGap: t.hoverControlGap,
    controlSize: t.hoverControlSize,
    mascot: e,
    offsetX: t.hoverOffsetX,
    offsetY: t.hoverOffsetY,
    showsNotificationBadge: r,
    surfaceId: `voice-controls`,
  });
  return {
    left: e.left + e.width / 2 + i.x,
    top: e.top + i.y + t.hoverControlSize + ei,
  };
}
function Wr({
  belowAnchorTop: e,
  mascotTop: t,
  occupiedBounds: n,
  pillHeight: r,
  visibleViewportBottom: i,
  visibleViewportTop: a,
}) {
  let o = n == null ? e : n.top + n.height + ei;
  return o + r > i ? Math.max(a + $r, (n?.top ?? t) - r - ei) : o;
}
function Gr({ mascot: e, orbScale: t = 1 }) {
  return {
    left: e.left + e.width / 2,
    top: e.top + (e.height * (1 + t)) / 2 - Xr - Zr,
  };
}
function Kr({ mascot: e, visibleBounds: t }) {
  return Jr({ centerX: e.left + e.width / 2, visibleBounds: t });
}
function qr({ anchor: e, visibleBounds: t }) {
  return Jr({ centerX: e.left, visibleBounds: t });
}
function Jr({ centerX: e, visibleBounds: t }) {
  return Math.max(0, 2 * Math.min(e - t.left - $r, t.left + t.width - e - $r));
}
function Yr({
  controlGap: e = Zr,
  controlSize: t = Xr,
  layout: n = `arc`,
  mascot: r,
  offsetX: i = 0,
  offsetY: a = 0,
  showsNotificationBadge: o,
  surfaceId: s,
}) {
  let c = o ? 4 : 3,
    l;
  switch (s) {
    case `voice-microphone`:
      l = 0;
      break;
    case `voice-controls`:
      l = 1;
      break;
    case `mascot-badge`:
      l = 2;
      break;
    case `voice-output`:
      l = c - 1;
  }
  if (n === `row`) {
    let n = Math.max(0, t + e);
    return {
      x: Math.round((l - (c - 1) / 2) * n + i),
      y: Math.round(r.height + a),
    };
  }
  let u = t / 2,
    d = r.width / 2 + Qr + u,
    f = 2 * Math.asin((t + e) / (2 * d)),
    p = (l - (c - 1) / 2) * f;
  return {
    x: Math.round(Math.sin(p) * d + i),
    y: Math.round(r.height / 2 + Math.cos(p) * d - u + a),
  };
}
var Xr, Zr, Qr, $r, ei;
function ti() {
  return (ti = e(() => {
    ((Xr = 24), (Zr = 8), (Qr = 0), ($r = 8), (ei = 8));
  }))();
}
function ni(e) {
  let t = e.dom.closest(`[data-avatar-overlay-content-frame="true"]`);
  if (t == null) return null;
  let n = t.getBoundingClientRect(),
    r = e.coordsAtPos(e.state.selection.head),
    i = t.offsetWidth === 0 ? 1 : n.width / t.offsetWidth,
    a = t.offsetHeight === 0 ? 1 : n.height / t.offsetHeight;
  return { x: (r.left - n.left) / i, y: ((r.top + r.bottom) / 2 - n.top) / a };
}
function ri(e, t) {
  let n = e.closest(`[data-avatar-overlay-content-frame="true"]`);
  if (n == null) return null;
  let r = e.getBoundingClientRect(),
    i = n.getBoundingClientRect(),
    a = window.getComputedStyle(e),
    o = document.createElement(`div`);
  Object.assign(o.style, {
    border: a.border,
    boxSizing: a.boxSizing,
    direction: a.direction,
    font: a.font,
    left: `0`,
    letterSpacing: a.letterSpacing,
    overflowWrap: a.overflowWrap,
    padding: a.padding,
    position: `fixed`,
    tabSize: a.tabSize,
    textAlign: a.textAlign,
    textIndent: a.textIndent,
    textTransform: a.textTransform,
    top: `0`,
    visibility: `hidden`,
    whiteSpace: e instanceof HTMLInputElement ? `pre` : a.whiteSpace,
    width: a.width,
    wordBreak: a.wordBreak,
  });
  let s =
    t ??
    (e.selectionDirection === `backward` ? e.selectionStart : e.selectionEnd);
  o.textContent = e.value.slice(0, s ?? e.value.length);
  let c = document.createElement(`span`);
  ((c.textContent = `​`), o.append(c), document.body.append(o));
  let l = o.getBoundingClientRect(),
    u = c.getBoundingClientRect();
  o.remove();
  let d = e.offsetWidth === 0 ? 1 : r.width / e.offsetWidth;
  return {
    x: (r.left - i.left + u.left - l.left) / d - e.scrollLeft,
    y: (r.top - i.top + u.top - l.top + u.height / 2) / d - e.scrollTop,
  };
}
function ii(e) {
  return [
    e.value,
    e.selectionStart,
    e.selectionEnd,
    e.selectionDirection,
    e.scrollLeft,
    e.scrollTop,
  ].join(`\0`);
}
function ai() {
  return (ai = e(() => {}))();
}
var oi, si, ci, li, ui, di, fi, pi, mi, hi, gi;
function _i() {
  return (_i = e(() => {
    ((oi = `_barMaterial_13b6a_1`),
      (si = `_controls_13b6a_14`),
      (ci = `_quickChatCompactFirstDivider_13b6a_91`),
      (li = `_quickChatCompactSecondDivider_13b6a_99`),
      (ui = `_activityBadgeContainer_13b6a_108`),
      (di = `_activityBell_13b6a_115`),
      (fi = `_activityBadge_13b6a_108`),
      (pi = `_orb_13b6a_145`),
      (mi = `_editor_13b6a_149`),
      (hi = `_editorInput_13b6a_161`),
      (gi = {
        barMaterial: oi,
        controls: si,
        quickChatCompactFirstDivider: ci,
        quickChatCompactSecondDivider: li,
        activityBadgeContainer: ui,
        activityBell: di,
        activityBadge: fi,
        orb: pi,
        editor: mi,
        editorInput: hi,
      }));
  }))();
}
function vi(e, t, n = !1, i = 124) {
  let a = r(e, n),
    o = e.quickChat?.workArea ?? e.visibleBounds,
    s = 48 + i + (t ? 48 : 0),
    c = 48 + i / 2;
  return {
    ...a,
    left: Math.max(
      o.left + 16,
      Math.min(
        o.left + o.width - s - 16,
        e.mascot.left + e.mascot.width / 2 - c,
      ),
    ),
    width: s,
  };
}
function yi() {
  return (yi = e(() => {
    Xe();
  }))();
}
function bi(e, t, n) {
  let r = 40 * n,
    i = t / 40;
  return Math.round((i + (1 - i) * e) * r) / r;
}
function xi(e) {
  return {
    left: e.bar.left + e.target.composerLeft,
    top: e.bar.top + e.target.composerTop,
    width: e.target.composerWidth,
    height: e.target.composerHeight,
  };
}
function Si({
  draft: e,
  defersOrbMergeUntilTyping: t = !1,
  editorExtraHeight: n = 0,
  hasNotifications: i,
  hasAppshots: a = !1,
  hasReply: s = !1,
  replyHeight: c = 0,
  hasPetAccessory: l = !1,
  hasSelectedOrb: d = !1,
  hasMessageNotification: f = !1,
  isEditorActive: p = !1,
  isExpanded: m,
  isVoiceActive: h = !1,
  layout: g,
  stashAppearance: _ = o,
  ...v
}) {
  let y = v.hasUnreadOrbit === !0,
    b = v.isOrbitMode === !0,
    x = v.isOrbitAvatarInHeader === !0,
    S = v.isOrbitCallStarting === !0,
    C = b && h,
    w = b ? 40 * (S ? 4 : 2) : 124,
    T = m || C ? `expanded` : `collapsed`;
  (h && !p && !e.length && !a && !s
    ? (T = `voice`)
    : (e.length > 0 || a || s || (m && p && !t)) && !h && (T = `composing`),
    g.quickChat?.stashedEdge != null && (T = `stashed`));
  let E = T === `stashed`,
    D = b && (T === `expanded` || T === `composing`),
    O = g.quickChat?.workArea ?? g.visibleBounds,
    k = 40;
  (E ? (k = Math.min(_.tabHeight, O.height)) : a && (k = wi),
    !E && T !== `collapsed` && T !== `voice` && (k += n + (s ? c : 0)));
  let A = r(g, l),
    j = {
      ...A,
      width: D
        ? Math.min(
            A.width,
            O.width - 32 - (i && T === `expanded` && !x ? Ti : 0),
          )
        : A.width,
      left: g.mascot.left + (g.mascot.width - Qe) / 2,
    },
    M = A.left + (A.width - j.width) / 2 - j.left,
    N = E ? _.tabWidth : te(i),
    P = Ne(g, N, l).left - j.left;
  (E && (P += ((N - 26) / 2) * (g.quickChat?.stashedEdge === `left` ? 1 : -1)),
    (T === `composing` || (D && x)) &&
      (M = (0, Ci.default)(
        P + (N - j.width) / 2,
        O.left - j.left,
        O.left + O.width - j.left - j.width,
      )));
  let ne = E ? 12 : 20,
    re = E ? ne : 0,
    F = d && g.quickChat?.hasOrbPicker ? 40 : 0,
    ie = j.width - Ti * (1 + +!!i) - (C ? w - 40 : 0),
    I = T === `collapsed` || E,
    L = T === `composing`,
    R = T === `voice`,
    z = R || C ? w : 40,
    B = 1;
  E && (B = 0);
  let V = I ? P + N - j.width : M,
    H = E ? P + N / 2 - 20 : ie + 8 + (L ? M - Ti : V),
    ae = ie - F,
    U = M + F;
  I
    ? ((U = P), (ae = N), E || (H = ee(P, 1)))
    : L
      ? ((U = M + F), (ae = j.width - F))
      : R && ((U = vi(g, i, l, w).left - j.left), (ae = 40), (H = U + Ti));
  let W = H;
  i && !E && (W = R ? H + w + 8 : I ? ee(P, 2) : H + (L ? 0 : z + 8));
  let G = b && i;
  if (
    (G &&
      !E &&
      ((W = U - (L || T === `expanded` ? F : 0)),
      (U += Ti),
      (H += Ti),
      I ? (ae -= 40) : L && (ae -= Ti)),
    !E && (G || D))
  ) {
    let e = D ? 16 : 0,
      t = G ? W : U - F,
      n = L ? U + ae : Math.max(U + ae, H + z),
      r = (0, Ci.default)(
        0,
        O.left + e - j.left - t,
        O.left + O.width - e - j.left - n,
      );
    ((W += r), (U += r), (H += r));
  }
  let K = j.top + 20 >= O.top + O.height / 2,
    oe = 0;
  E
    ? (oe = (0, Ci.default)(
        (40 - k) / 2,
        O.top - j.top,
        O.top + O.height - j.top - k,
      ))
    : k > 40 &&
      (oe = (0, Ci.default)(
        K ? 40 - k : 0,
        O.top - j.top,
        O.top + O.height - j.top - k,
      ));
  let se = (G ? Ti : 0) + (!I && !R ? F : 0);
  if (y && !E) {
    let e = Math.max(U + ae, L ? 0 : H + z, !L && i ? W + 40 : 0),
      t = (0, Ci.default)(
        0,
        O.left + Ti + se - (j.left + U),
        O.left + O.width - j.left - e,
      );
    ((U += t), (H += t), (W += t));
  }
  if (f && !E) {
    let e = !b && (l || g.placement.startsWith(`bottom`));
    oe = (0, Ci.default)(
      oe,
      O.top - j.top + (e ? 0 : 61),
      O.top + O.height - j.top - k - (e ? 61 : 0),
    );
  }
  return (
    x &&
      (T === `expanded` || L) &&
      ((U = (0, Ci.default)(
        M,
        O.left + 16 - j.left,
        O.left + O.width - 16 - j.left - j.width,
      )),
      (ae = j.width)),
    {
      bar: j,
      state: T,
      hasDetachedActivity: G,
      notificationLeadingControlsWidth: se,
      growsUp: K,
      target: {
        composerLeft: U - (g.quickChat?.stashedEdge === `left` ? re : 0),
        composerWidth: ae + re,
        composerHeight: k,
        composerTop: oe,
        composerRadius: ne,
        composerEdgeBleed: re,
        stashProgress: +!!E,
        voiceLeft: H,
        voiceWidth: z,
        badgeLeft: W,
        orbScale: B,
        compactProgress: +!!I,
        inputOpacity: I || R ? 0 : 1,
        orbIconOpacity: +!L,
        orbIconBlurRadius: L ? u.contentHiddenBlurRadiusPx : 0,
      },
    }
  );
}
var Ci, wi, Ti;
function Ei() {
  return (Ei = e(() => {
    ((Ci = t(fe(), 1)), Xe(), yi(), (wi = 116), (Ti = 48));
  }))();
}
function Di(e) {
  let t = (0, Oi.c)(4),
    { artworkSize: n } = e,
    r = n === void 0 ? 20 : n,
    i = nt(wt),
    a = nt(jn) ?? i;
  if (a == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, ki.jsx)(ne, {})), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let o;
  return (
    t[1] !== a.artwork || t[2] !== r
      ? ((o = (0, ki.jsx)(Cn, { artwork: a.artwork, size: r })),
        (t[1] = a.artwork),
        (t[2] = r),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
var Oi, ki;
function Ai() {
  return (Ai = e(() => {
    ((Oi = qe()), Ee(), yt(), Ze(), Nn(), Sn(), (ki = Te()));
  }))();
}
var ji, Mi, Ni;
function Pi() {
  return (Pi = e(() => {
    ((ji = `_detached_1fyam_1`),
      (Mi = `_caption_1fyam_8`),
      (Ni = { detached: ji, caption: Mi }));
  }))();
}
function Fi(e) {
  let t = (0, Li.c)(20),
    {
      bar: n,
      anchor: r,
      placement: i,
      leadingControlsWidth: a,
      workArea: o,
      onOpen: s,
    } = e,
    c = ze(g),
    u = nt(In),
    d = nt(Mn),
    f = nt(Ln),
    p = u?.kind === `onboarding` ? u.onboarding : null,
    m = u?.kind === `message` ? u : null,
    h = p == null && f != null,
    _ = p?.agent ?? f ?? u?.agent,
    v = z();
  if (d) return null;
  let y = null;
  if (p != null) {
    let e;
    (t[0] !== v || t[1] !== p
      ? ((e = vt(p, v)), (t[0] = v), (t[1] = p), (t[2] = e))
      : (e = t[2]),
      (y = e));
  } else if (!h) {
    let e;
    (t[3] !== v || t[4] !== m?.text
      ? ((e =
          m?.text ??
          v.formatMessage({
            id: `mini.orbitNotification.attachment`,
            defaultMessage: `Sent an attachment`,
            description: `Mini notification preview for a dot message containing only an attachment`,
          })),
        (t[3] = v),
        (t[4] = m?.text),
        (t[5] = e))
      : (e = t[5]),
      (y = e));
  }
  let b;
  t[6] !== _ ||
  t[7] !== r ||
  t[8] !== n ||
  t[9] !== h ||
  t[10] !== a ||
  t[11] !== m?.message ||
  t[12] !== s ||
  t[13] !== i ||
  t[14] !== c ||
  t[15] !== y ||
  t[16] !== o
    ? ((b =
        _ != null &&
        (0, Ri.jsx)(Ii, {
          agent: _,
          bar: n,
          anchor: r,
          placement: h ? `above` : i,
          leadingControlsWidth: a,
          isTyping: h,
          workArea: o,
          message: m?.message,
          text: y,
          onPointerEnter: () => Pn(c),
          onOpen: () => {
            let e = c.get(jt);
            e != null &&
              (c.get(wt)?.id !== _.id && c.set(An, { accountId: e, agent: _ }),
              s());
          },
        })),
      (t[6] = _),
      (t[7] = r),
      (t[8] = n),
      (t[9] = h),
      (t[10] = a),
      (t[11] = m?.message),
      (t[12] = s),
      (t[13] = i),
      (t[14] = c),
      (t[15] = y),
      (t[16] = o),
      (t[17] = b))
    : (b = t[17]);
  let x;
  return (
    t[18] === b
      ? (x = t[19])
      : ((x = (0, Ri.jsx)(l, { children: b })), (t[18] = b), (t[19] = x)),
    x
  );
}
function Ii(e) {
  let t = (0, Li.c)(36),
    {
      agent: n,
      bar: r,
      anchor: a,
      placement: o,
      leadingControlsWidth: s,
      workArea: c,
      message: l,
      text: u,
      isTyping: d,
      onOpen: f,
      onPointerEnter: p,
    } = e,
    m = s === void 0 ? 0 : s,
    h = d !== void 0 && d,
    g = z(),
    _;
  if (t[0] !== n.name || t[1] !== g) {
    let e = n.name,
      r;
    (t[3] === n.name
      ? (r = t[4])
      : ((r = gt(n.name)), (t[3] = n.name), (t[4] = r)),
      (_ = g.formatMessage(
        {
          id: `mini.orbitNotification.open.dot`,
          defaultMessage: `Open {hasName, select, true {{name}} other {your dot}} in Mini`,
          description: `Accessible label for the dot avatar in a Mini notification. Use the custom name when present; dot is the untranslated term for the user's agent.`,
        },
        { name: e, hasName: !r },
      )),
      (t[0] = n.name),
      (t[1] = g),
      (t[2] = _));
  } else _ = t[2];
  let v = _,
    y = i(),
    x = De(),
    C;
  t[5] === x
    ? (C = t[6])
    : ((C = x ? { duration: 0 } : yn), (t[5] = x), (t[6] = C));
  let w = C,
    T = Math.min(h ? 39 : 220, c.width),
    E = a === `standalone` ? 32 : 40,
    D = `calc((var(--quick-chat-composer-left) - ${a === `bar` ? 0 : E + 8 + (a === `detached` ? m : 0)}) * 1px)`,
    O = `calc(${D} + ${a === `standalone` ? 0 : (E - 20) / 2}px)`,
    ee = h ? O : D,
    k = `clamp(${c.left - r.left}px, ${ee}, ${c.left + c.width - r.left - T}px)`,
    A =
      o === `below`
        ? `calc((var(--quick-chat-composer-top) + var(--quick-chat-composer-height) + 4) * 1px)`
        : `calc((var(--quick-chat-composer-top) - 4) * 1px)`;
  h &&
    (A = `calc((var(--quick-chat-composer-top) + var(--quick-chat-composer-height) - ${(40 + E) / 2 + 4}) * 1px)`);
  let te = `calc(${O} - ${k})`,
    j;
  t[7] !== k || t[8] !== A || t[9] !== te || t[10] !== T
    ? ((j = {
        left: k,
        top: A,
        width: T,
        "--avatar-overlay-caption-tail-left": te,
      }),
      (t[7] = k),
      (t[8] = A),
      (t[9] = te),
      (t[10] = T),
      (t[11] = j))
    : (j = t[11]);
  let M = j,
    N;
  t[12] !== n.artwork ||
  t[13] !== a ||
  t[14] !== D ||
  t[15] !== y ||
  t[16] !== f ||
  t[17] !== p ||
  t[18] !== v ||
  t[19] !== w
    ? ((N =
        a === `detached` &&
        (0, Ri.jsx)(V.div, {
          className: b(`absolute z-30 no-drag`, Ni.detached),
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: w,
          "aria-hidden": !y || void 0,
          inert: !y,
          style: {
            left: D,
            top: `calc((var(--quick-chat-composer-top) + var(--quick-chat-composer-height) - 40) * 1px)`,
          },
          children: (0, Ri.jsx)(Jn, {
            nativeSurfaceId: `orbit-message-avatar`,
            variant: `quick-chat-orb`,
            children: (0, Ri.jsx)(`button`, {
              className: `flex size-full cursor-interaction items-center justify-center rounded-full text-default select-none`,
              type: `button`,
              "data-avatar-overlay-hit-region": `orbit-message-avatar`,
              "data-quick-chat-control": `surface`,
              "aria-label": v,
              onClick: f,
              onFocus: p,
              children: (0, Ri.jsx)(Cn, { artwork: n.artwork, size: 20 }),
            }),
          }),
        })),
      (t[12] = n.artwork),
      (t[13] = a),
      (t[14] = D),
      (t[15] = y),
      (t[16] = f),
      (t[17] = p),
      (t[18] = v),
      (t[19] = w),
      (t[20] = N))
    : (N = t[20]);
  let P;
  t[21] !== n ||
  t[22] !== M ||
  t[23] !== y ||
  t[24] !== h ||
  t[25] !== l ||
  t[26] !== f ||
  t[27] !== p ||
  t[28] !== v ||
  t[29] !== o ||
  t[30] !== u ||
  t[31] !== w
    ? ((P =
        (u != null || h) &&
        (0, Ri.jsxs)(V.div, {
          className: b(
            `absolute z-30 no-drag`,
            o === `above` && `-translate-y-full`,
            Ni.detached,
            Ni.caption,
          ),
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: w,
          "aria-hidden": !y || void 0,
          inert: !y,
          style: M,
          "data-avatar-overlay-caption-connector-direction":
            o === `below` ? `up` : `down`,
          "data-avatar-overlay-hit-region": `orbit-message-preview`,
          onPointerEnter: p,
          children: [
            (0, Ri.jsx)(`button`, {
              className: `w-full cursor-interaction text-start select-none`,
              "aria-label": h ? v : void 0,
              type: `button`,
              onClick: f,
              onFocus: p,
              children: (0, Ri.jsx)(Jn, {
                "data-avatar-overlay-caption-typing": h || void 0,
                variant: `speech-caption`,
                children: h
                  ? (0, Ri.jsx)(dr, { agent: n })
                  : (0, Ri.jsxs)(Ri.Fragment, {
                      children: [
                        (0, Ri.jsx)(`span`, {
                          className: `line-clamp-2 text-size-chat-sm leading-4 break-words whitespace-pre-wrap text-default`,
                          role: `status`,
                          children: S(u ?? ``),
                        }),
                        y && l != null
                          ? (0, Ri.jsx)(kn, {
                              roomId: l.roomId,
                              messageId: l.id,
                              bodyText: l.text,
                            })
                          : null,
                      ],
                    }),
              }),
            }),
            (0, Ri.jsx)(Jn, {
              "aria-hidden": `true`,
              "data-avatar-overlay-caption-connector-direction":
                o === `below` ? `up` : `down`,
              "data-avatar-overlay-chromium-overflow": `true`,
              nativeSurfaceId: `orbit-message-connector`,
              variant: `speech-caption-connector`,
            }),
          ],
        })),
      (t[21] = n),
      (t[22] = M),
      (t[23] = y),
      (t[24] = h),
      (t[25] = l),
      (t[26] = f),
      (t[27] = p),
      (t[28] = v),
      (t[29] = o),
      (t[30] = u),
      (t[31] = w),
      (t[32] = P))
    : (P = t[32]);
  let ne;
  return (
    t[33] !== N || t[34] !== P
      ? ((ne = (0, Ri.jsxs)(Ri.Fragment, { children: [N, P] })),
        (t[33] = N),
        (t[34] = P),
        (t[35] = ne))
      : (ne = t[35]),
    ne
  );
}
var Li, Ri;
function zi() {
  return (zi = e(() => {
    ((Li = qe()),
      G(),
      N(),
      tt(),
      Ie(),
      Se(),
      Ee(),
      Xe(),
      m(),
      M(),
      hn(),
      er(),
      yi(),
      yt(),
      Sn(),
      w(),
      Q(),
      On(),
      tn(),
      Bn(),
      Nn(),
      hr(),
      Pi(),
      (Ri = Te()));
  }))();
}
var Bi;
function Vi() {
  return (Vi = e(() => {
    (M(),
      (Bi = p({
        id: `avatarOverlay.quickChatBar.messageOrb.dot`,
        defaultMessage: `Message {hasName, select, true {{name}} other {your dot}}`,
        description: `Placeholder in Mini's input when messaging the selected dot. Use its custom name when present; dot is an untranslated product name.`,
      })));
  }))();
}
function Hi(e) {
  let t = (0, qi.c)(166),
    {
      ref: n,
      autoFocus: r,
      focusRequested: i,
      composerController: a,
      getAttachmentActions: o,
      canStartVoice: s,
      draft: c,
      hidden: l,
      isExpanded: u,
      isSending: d,
      showsActions: f,
      menuContainer: p,
      menuPlacement: m,
      opacity: h,
      threadTarget: g,
      onCaretPointChange: _,
      onDraftChange: v,
      onExtraHeightChange: x,
      onRequestFocus: S,
      onSubmit: C,
      onVoiceSelectionChange: w,
    } = e,
    T = z(),
    E = nt(wt),
    D = nt(jn) ?? E,
    O = D != null,
    ee = ge(re, D?.conversationId ?? null),
    A;
  t[0] !== ee || t[1] !== D
    ? ((A = D == null ? null : bn(ee ?? `cyan`)),
      (t[0] = ee),
      (t[1] = D),
      (t[2] = A))
    : (A = t[2]);
  let te = A,
    j = te?.background,
    M = te?.foreground,
    N;
  t[3] !== j || t[4] !== M
    ? ((N = {
        "--color-background-composer-primary": j,
        "--color-text-composer-primary": M,
      }),
      (t[3] = j),
      (t[4] = M),
      (t[5] = N))
    : (N = t[5]);
  let P = N,
    ne = (0, Ji.useRef)(null),
    F = (0, Ji.useRef)(null),
    ie = (0, Ji.useRef)(!1),
    L = (0, Ji.useRef)(null),
    R;
  t[6] === a
    ? (R = t[7])
    : ((R = a.getPersistedText()), (t[6] = a), (t[7] = R));
  let B = (0, Ji.useRef)(R),
    H;
  t[8] === a.view
    ? (H = t[9])
    : ((H = () => a.view.hasFocus()), (t[8] = a.view), (t[9] = H));
  let [ae] = (0, Ji.useState)(H),
    U = Bt(a),
    W = Gt(a),
    G = g?.conversationId ?? null,
    K = g?.hostId ?? `local`,
    oe;
  t[10] !== G || t[11] !== K
    ? ((oe = G == null ? null : { hostId: K, threadId: G }),
      (t[10] = G),
      (t[11] = K),
      (t[12] = oe))
    : (oe = t[12]);
  let se = oe,
    ce = ge(Oe, se)?.cwd ?? null,
    le = ce === `~` ? null : ce,
    J = ge(Ye, se),
    ue;
  t[13] !== le || t[14] !== K
    ? ((ue = { hostId: K, cwd: le }), (t[13] = le), (t[14] = K), (t[15] = ue))
    : (ue = t[15]);
  let de = cn(ue),
    fe = J?.model ?? de.model,
    pe;
  t[16] === le
    ? (pe = t[17])
    : ((pe = le == null ? [] : [le]), (t[16] = le), (t[17] = pe));
  let Y = pe,
    me;
  t[18] !== a || t[19] !== C
    ? ((me = () => C(a.getPersistedText())),
      (t[18] = a),
      (t[19] = C),
      (t[20] = me))
    : (me = t[20]);
  let he = me,
    _e;
  t[21] !== a || t[22] !== S
    ? ((_e = () => {
        (S(), a.focus(), (ie.current = !1));
      }),
      (t[21] = a),
      (t[22] = S),
      (t[23] = _e))
    : (_e = t[23]);
  let ve = _e,
    ye = (0, Ji.useEffectEvent)(ve),
    be;
  t[24] === ye
    ? (be = t[25])
    : ((be = () => {
        let e = F.current;
        if (e != null)
          return (
            e.addEventListener(`cancel`, ye),
            () => {
              (e.removeEventListener(`cancel`, ye), (ie.current = !1));
            }
          );
      }),
      (t[24] = ye),
      (t[25] = be));
  let xe;
  (t[26] === O ? (xe = t[27]) : ((xe = [O]), (t[26] = O), (t[27] = xe)),
    (0, Ji.useEffect)(be, xe));
  let Se;
  t[28] === o
    ? (Se = t[29])
    : ((Se = (e) => {
        o?.().addImages(e, `paste`);
      }),
      (t[28] = o),
      (t[29] = Se));
  let Ce = (0, Ji.useEffectEvent)(Se),
    we;
  t[30] === o
    ? (we = t[31])
    : ((we = (e, t) => {
        o?.().addFileMentionsFromFiles(e, t);
      }),
      (t[30] = o),
      (t[31] = we));
  let Te = (0, Ji.useEffectEvent)(we),
    Ee;
  t[32] !== a || t[33] !== Te || t[34] !== Ce
    ? ((Ee = () => (
        a.addPastedImagesHandler(Ce),
        a.addPastedFilesHandler(Te),
        () => {
          (a.removePastedImagesHandler(Ce), a.removePastedFilesHandler(Te));
        }
      )),
      (t[32] = a),
      (t[33] = Te),
      (t[34] = Ce),
      (t[35] = Ee))
    : (Ee = t[35]);
  let De;
  (t[36] === a ? (De = t[37]) : ((De = [a]), (t[36] = a), (t[37] = De)),
    (0, Ji.useEffect)(Ee, De));
  let ke;
  t[38] !== a.view || t[39] !== _
    ? ((ke = () => {
        if (_ == null || !a.view.hasFocus() || !document.hasFocus()) return;
        let e = ni(a.view),
          t = `${e?.x}\u0000${e?.y}`;
        L.current !== t && ((L.current = t), _(e));
      }),
      (t[38] = a.view),
      (t[39] = _),
      (t[40] = ke))
    : (ke = t[40]);
  let X = ke,
    Ae;
  t[41] === _
    ? (Ae = t[42])
    : ((Ae = () => {
        ((L.current = null), _?.(null));
      }),
      (t[41] = _),
      (t[42] = Ae));
  let je = Ae,
    Me;
  (t[43] !== a || t[44] !== he || t[45] !== X
    ? ((Me = () => ({
        focus: () => a.focus(),
        blur: () => a.view.dom.blur(),
        submit: he,
        isFilePickerOpen: () => ie.current,
        prepareEscape: () => {
          if (I.getState(a.view.state)?.active === !0) return !1;
          let e = a.getPersistedText();
          return (
            e.length > 0 && e.trim().length === 0 && a.setPromptText(``),
            !0
          );
        },
        updateCaretPoint: X,
      })),
      (t[43] = a),
      (t[44] = he),
      (t[45] = X),
      (t[46] = Me))
    : (Me = t[46]),
    (0, Ji.useImperativeHandle)(n, Me));
  let Ne;
  t[47] !== a || t[48] !== v || t[49] !== X
    ? ((Ne = (e) => {
        if (e) {
          let e = a.getPersistedText();
          e !== B.current && ((B.current = e), v?.(e));
        }
        X();
      }),
      (t[47] = a),
      (t[48] = v),
      (t[49] = X),
      (t[50] = Ne))
    : (Ne = t[50]);
  let Pe = (0, Ji.useEffectEvent)(Ne),
    Fe;
  t[51] !== a.view || t[52] !== u
    ? ((Fe = () => {
        (a.view.dom.setAttribute(`tabindex`, u ? `0` : `-1`), u || it(a.view));
      }),
      (t[51] = a.view),
      (t[52] = u),
      (t[53] = Fe))
    : (Fe = t[53]);
  let Ie;
  (t[54] !== a || t[55] !== u
    ? ((Ie = [a, u]), (t[54] = a), (t[55] = u), (t[56] = Ie))
    : (Ie = t[56]),
    (0, Ji.useEffect)(Fe, Ie));
  let Le;
  t[57] !== a.view.dom || t[58] !== x
    ? ((Le = () =>
        kt({
          axis: `height`,
          target: ne.current,
          onChange: (e) => {
            let { height: t } = e,
              n = Number.parseFloat(
                window.getComputedStyle(a.view.dom).lineHeight,
              );
            x(Math.max(0, t - n));
          },
        })),
      (t[57] = a.view.dom),
      (t[58] = x),
      (t[59] = Le))
    : (Le = t[59]);
  let Re;
  (t[60] !== a || t[61] !== x
    ? ((Re = [a, x]), (t[60] = a), (t[61] = x), (t[62] = Re))
    : (Re = t[62]),
    (0, Ji.useEffect)(Le, Re));
  let ze;
  t[63] !== a.view || t[64] !== Pe
    ? ((ze = () => xt(a.view, Pe)),
      (t[63] = a.view),
      (t[64] = Pe),
      (t[65] = ze))
    : (ze = t[65]);
  let Be;
  (t[66] === a ? (Be = t[67]) : ((Be = [a]), (t[66] = a), (t[67] = Be)),
    (0, Ji.useEffect)(ze, Be));
  let Ve, He;
  (t[68] !== a || t[69] !== c
    ? ((Ve = () => {
        c !== B.current && ((B.current = c), a.setPromptText(c));
      }),
      (He = [c, a]),
      (t[68] = a),
      (t[69] = c),
      (t[70] = Ve),
      (t[71] = He))
    : ((Ve = t[70]), (He = t[71])),
    (0, Ji.useEffect)(Ve, He));
  let Ue = (0, Ji.useEffectEvent)(je),
    Ge = (0, Ji.useEffectEvent)(X),
    Ke;
  t[72] !== Ue || t[73] !== Ge
    ? ((Ke = () => (
        window.addEventListener(`blur`, Ue),
        window.addEventListener(`focus`, Ge),
        () => {
          (window.removeEventListener(`blur`, Ue),
            window.removeEventListener(`focus`, Ge),
            Ue());
        }
      )),
      (t[72] = Ue),
      (t[73] = Ge),
      (t[74] = Ke))
    : (Ke = t[74]);
  let qe;
  (t[75] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = []), (t[75] = qe))
    : (qe = t[75]),
    (0, Ji.useEffect)(Ke, qe));
  let Je = U.ui?.active === !0,
    Xe;
  t[76] !== a || t[77] !== K || t[78] !== Y || t[79] !== Je
    ? ((Xe = (0, Xi.jsx)(Kt, {
        composerController: a,
        hostId: K,
        includePluginCatalog: !1,
        roots: Y,
        shouldLoadPlugins: Je,
      })),
      (t[76] = a),
      (t[77] = K),
      (t[78] = Y),
      (t[79] = Je),
      (t[80] = Xe))
    : (Xe = t[80]);
  let Z;
  t[81] !== K ||
  t[82] !== u ||
  t[83] !== U.addMention ||
  t[84] !== U.closeAutocomplete ||
  t[85] !== U.setSelectedMention ||
  t[86] !== U.ui ||
  t[87] !== p ||
  t[88] !== m ||
  t[89] !== Y ||
  t[90] !== fe ||
  t[91] !== W
    ? ((Z =
        p == null || !u
          ? null
          : (0, Yi.createPortal)(
              (0, Xi.jsx)(`div`, {
                className: `contents`,
                onPointerDown: Ki,
                children: (0, Xi.jsx)(mt, {
                  contextualSuggestionUi: U.ui,
                  contextualSuggestions: {
                    hostId: K,
                    selectedModel: fe,
                    fileSearchRootPaths: Y,
                    skillRoots: Y,
                    onAddContext: U.addMention,
                    onRequestClose: U.closeAutocomplete,
                    onUpdateSelectedMention: U.setSelectedMention,
                  },
                  skillSuggestions: {
                    autocomplete: W,
                    roots: Y,
                    hostId: K,
                    selectedModel: fe,
                  },
                  placement: m,
                }),
              }),
              p,
            )),
      (t[81] = K),
      (t[82] = u),
      (t[83] = U.addMention),
      (t[84] = U.closeAutocomplete),
      (t[85] = U.setSelectedMention),
      (t[86] = U.ui),
      (t[87] = p),
      (t[88] = m),
      (t[89] = Y),
      (t[90] = fe),
      (t[91] = W),
      (t[92] = Z))
    : (Z = t[92]);
  let Ze;
  t[93] !== ve || t[94] !== o || t[95] !== O
    ? ((Ze = O
        ? (0, Xi.jsx)(`input`, {
            ref: F,
            type: `file`,
            hidden: !0,
            multiple: !0,
            onChange: (e) => {
              let t = Array.from(e.currentTarget.files ?? []);
              ((e.currentTarget.value = ``), o?.().addFiles(t, `drop`), ve());
            },
          })
        : null),
      (t[93] = ve),
      (t[94] = o),
      (t[95] = O),
      (t[96] = Ze))
    : (Ze = t[96]);
  let Qe;
  t[97] !== a ||
  t[98] !== o ||
  t[99] !== l ||
  t[100] !== T ||
  t[101] !== O ||
  t[102] !== U ||
  t[103] !== h ||
  t[104] !== f
    ? ((Qe =
        f && !l
          ? (0, Xi.jsx)(V.div, {
              className: `shrink-0 self-end`,
              style: { opacity: h },
              onPointerDown: Gi,
              children: (0, Xi.jsx)(k, {
                className: `enabled:active:hover:opacity-80`,
                "aria-label": O
                  ? T.formatMessage({
                      id: `avatarOverlay.quickChatBar.addFiles`,
                      defaultMessage: `Add photos and files`,
                      description: `Button opening the file picker in Mini dot mode`,
                    })
                  : T.formatMessage({
                      id: `avatarOverlay.quickChatBar.addContext`,
                      defaultMessage: `Add context`,
                      description: `Button opening the mention menu in Mini Quick Chat`,
                    }),
                "aria-expanded": O ? void 0 : U.ui?.active === !0,
                color: `secondary`,
                disabled: O && o == null,
                radius: `full`,
                size: `compact`,
                uniform: !0,
                tabIndex: -1,
                onClick: () => {
                  O
                    ? (U.closeAutocomplete(),
                      (ie.current = !0),
                      F.current?.click())
                    : a.toggleContextSuggestions();
                },
                children: (0, Xi.jsx)(We, {}),
              }),
            })
          : null),
      (t[97] = a),
      (t[98] = o),
      (t[99] = l),
      (t[100] = T),
      (t[101] = O),
      (t[102] = U),
      (t[103] = h),
      (t[104] = f),
      (t[105] = Qe))
    : (Qe = t[105]);
  let $e = !u && `pointer-events-none`,
    et = l && `invisible`,
    tt;
  t[106] !== $e || t[107] !== et
    ? ((tt = b(`min-w-0 flex-1 cursor-text font-medium`, gi.editor, $e, et)),
      (t[106] = $e),
      (t[107] = et),
      (t[108] = tt))
    : (tt = t[108]);
  let rt;
  t[109] === h
    ? (rt = t[110])
    : ((rt = { opacity: h }), (t[109] = h), (t[110] = rt));
  let at;
  t[111] !== w || t[112] !== X
    ? ((at = () => {
        (w(!1), X());
      }),
      (t[111] = w),
      (t[112] = X),
      (t[113] = at))
    : (at = t[113]);
  let ot;
  t[114] !== s || t[115] !== a || t[116] !== w
    ? ((ot = (e) => {
        e.defaultPrevented ||
          e.nativeEvent.isComposing ||
          (e.key === `ArrowRight` && a.getPersistedText().length === 0 && s
            ? (e.preventDefault(), w(!0))
            : e.key === `ArrowLeft` && w(!1));
      }),
      (t[114] = s),
      (t[115] = a),
      (t[116] = w),
      (t[117] = ot))
    : (ot = t[117]);
  let st;
  t[118] !== a.view || t[119] !== u || t[120] !== U || t[121] !== S
    ? ((st = (e) => {
        if (e.button !== 0) return;
        U.ui?.activation === `synthetic` && U.closeAutocomplete();
        let t = a.view,
          n = y.atEnd(t.state.doc),
          r = t.coordsAtPos(n.head);
        if (
          !(window.getComputedStyle(t.dom).direction === `rtl`
            ? e.clientX < r.left
            : e.clientX > r.right) ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        ) {
          (u && t.hasFocus() && !document.hasFocus() && S(),
            e.stopPropagation());
          return;
        }
        t.dispatch(t.state.tr.setSelection(n));
      }),
      (t[118] = a.view),
      (t[119] = u),
      (t[120] = U),
      (t[121] = S),
      (t[122] = st))
    : (st = t[122]);
  let ct = !r || !(ae || i),
    lt;
  t[123] !== T || t[124] !== D
    ? ((lt =
        D == null
          ? T.formatMessage({
              id: `avatarOverlay.quickChatBar.startNewChat`,
              defaultMessage: `Start new chat`,
              description: `Placeholder and accessible label for the floating Quick Chat bar, shown alone or below a pet`,
            })
          : T.formatMessage(Bi, { name: D.name, hasName: !gt(D.name) })),
      (t[123] = T),
      (t[124] = D),
      (t[125] = lt))
    : (lt = t[125]);
  let ut;
  t[126] !== U.handleMentionEvent || t[127] !== W.handleMentionEvent
    ? ((ut = (e) =>
        Ht(e, {
          onAtMention: U.handleMentionEvent,
          onSkillMention: W.handleMentionEvent,
        })),
      (t[126] = U.handleMentionEvent),
      (t[127] = W.handleMentionEvent),
      (t[128] = ut))
    : (ut = t[128]);
  let Q;
  t[129] !== w || t[130] !== X
    ? ((Q = () => {
        (w(!1), X());
      }),
      (t[129] = w),
      (t[130] = X),
      (t[131] = Q))
    : (Q = t[131]);
  let dt;
  t[132] !== a ||
  t[133] !== he ||
  t[134] !== ct ||
  t[135] !== lt ||
  t[136] !== ut ||
  t[137] !== Q
    ? ((dt = (0, Xi.jsx)(Wt, {
        className: gi.editorInput,
        composerController: a,
        disableAutoFocus: ct,
        minHeight: `0`,
        placeholder: lt,
        onSuggestionHandler: ut,
        onSubmit: he,
        onUserInput: Q,
      })),
      (t[132] = a),
      (t[133] = he),
      (t[134] = ct),
      (t[135] = lt),
      (t[136] = ut),
      (t[137] = Q),
      (t[138] = dt))
    : (dt = t[138]);
  let ft;
  t[139] !== je ||
  t[140] !== tt ||
  t[141] !== rt ||
  t[142] !== at ||
  t[143] !== ot ||
  t[144] !== st ||
  t[145] !== dt ||
  t[146] !== X
    ? ((ft = (0, Xi.jsx)(V.div, {
        ref: ne,
        className: tt,
        role: `presentation`,
        style: rt,
        onBlur: je,
        onFocus: at,
        onKeyDown: ot,
        onContextMenu: Wi,
        onPointerDown: st,
        onScrollCapture: X,
        onKeyUp: X,
        onPointerUp: X,
        children: dt,
      })),
      (t[139] = je),
      (t[140] = tt),
      (t[141] = rt),
      (t[142] = at),
      (t[143] = ot),
      (t[144] = st),
      (t[145] = dt),
      (t[146] = X),
      (t[147] = ft))
    : (ft = t[147]);
  let pt;
  t[148] !== c ||
  t[149] !== l ||
  t[150] !== T ||
  t[151] !== d ||
  t[152] !== h ||
  t[153] !== f ||
  t[154] !== te ||
  t[155] !== he ||
  t[156] !== P
    ? ((pt =
        f && !l
          ? (0, Xi.jsx)(V.div, {
              className: `shrink-0 self-end`,
              style: { ...P, opacity: h },
              onPointerDown: Ui,
              children: (0, Xi.jsx)(k, {
                "aria-label": T.formatMessage({
                  id: `avatarOverlay.quickChatBar.send`,
                  defaultMessage: `Send message`,
                  description: `Button sending the draft in Mini Quick Chat`,
                }),
                color: te == null ? `accent` : `composerPrimary`,
                disabled: d || c.trim().length === 0,
                radius: `full`,
                size: `compact`,
                uniform: !0,
                tabIndex: -1,
                onClick: he,
                children: (0, Xi.jsx)(q, {
                  className: b(te == null && `text-white`),
                }),
              }),
            })
          : null),
      (t[148] = c),
      (t[149] = l),
      (t[150] = T),
      (t[151] = d),
      (t[152] = h),
      (t[153] = f),
      (t[154] = te),
      (t[155] = he),
      (t[156] = P),
      (t[157] = pt))
    : (pt = t[157]);
  let ht;
  return (
    t[158] !== a ||
    t[159] !== Xe ||
    t[160] !== Z ||
    t[161] !== Ze ||
    t[162] !== Qe ||
    t[163] !== ft ||
    t[164] !== pt
      ? ((ht = (0, Xi.jsxs)($t.Provider, {
          value: a,
          children: [Xe, Z, Ze, Qe, ft, pt],
        })),
        (t[158] = a),
        (t[159] = Xe),
        (t[160] = Z),
        (t[161] = Ze),
        (t[162] = Qe),
        (t[163] = ft),
        (t[164] = pt),
        (t[165] = ht))
      : (ht = t[165]),
    ht
  );
}
function Ui(e) {
  (e.preventDefault(), e.stopPropagation());
}
function Wi(e) {
  return e.stopPropagation();
}
function Gi(e) {
  (e.preventDefault(), e.stopPropagation());
}
function Ki(e) {
  return e.stopPropagation();
}
var qi, Ji, Yi, Xi;
function Zi() {
  return (Zi = e(() => {
    ((qi = qe()),
      G(),
      tt(),
      Ee(),
      ue(),
      Xe(),
      (Ji = xe()),
      (Yi = ie()),
      M(),
      me(),
      At(),
      rn(),
      an(),
      we(),
      Ct(),
      It(),
      rt(),
      P(),
      Ze(),
      Ut(),
      xn(),
      he(),
      Q(),
      Vi(),
      Nn(),
      St(),
      T(),
      Nt(),
      yt(),
      _i(),
      (Xi = Te()));
  }))();
}
var Qi, $i;
function ea() {
  return (ea = e(() => {
    (xe(),
      (Qi = Te()),
      ($i = (e) =>
        (0, Qi.jsx)(`svg`, {
          width: 16,
          height: 16,
          viewBox: `0 0 16 16`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Qi.jsx)(`path`, {
            d: `M11.3493 11.5281V12.063C11.3493 13.1798 10.0585 13.8018 9.18511 13.1058L7.23518 11.5521C7.05811 11.411 6.83841 11.3342 6.61201 11.3342H5.49994C4.67151 11.3342 3.99994 10.6626 3.99994 9.83422V6.55767C3.99994 5.9113 4.17933 5.32893 4.64255 4.98367M7.69879 4.08067L9.19314 2.87858C10.0513 2.25762 11.3493 2.61663 11.3493 4.20164V7.68849M2.4375 2.43744L13.6875 13.6874`,
            stroke: `currentColor`,
            strokeWidth: 1.05,
            strokeLinecap: `round`,
          }),
        })));
  }))();
}
function ta(e) {
  let t = (0, aa.c)(30),
    { reduceMotion: n } = e,
    r = (0, oa.useId)(),
    i = (0, oa.useId)(),
    [a, o] = (0, oa.useState)(!1),
    s = n ? 0.15 : fa,
    c = !n && `pulsing-dot`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = b(`flex size-10 items-center justify-center`, c)),
      (t[0] = c),
      (t[1] = l));
  let u;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { animationDelay: `${fa}s` }), (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] !== s || t[4] !== n
    ? ((d = n
        ? null
        : (0, sa.jsx)(`animate`, {
            attributeName: `stdDeviation`,
            calcMode: `linear`,
            dur: `${s}s`,
            fill: `freeze`,
            keyTimes: pa.join(`;`),
            values: pa.map(na).join(`;`),
          })),
      (t[3] = s),
      (t[4] = n),
      (t[5] = d))
    : (d = t[5]);
  let f;
  t[6] === d
    ? (f = t[7])
    : ((f = (0, sa.jsx)(`feGaussianBlur`, {
        in: `SourceGraphic`,
        result: `blur`,
        children: d,
      })),
      (t[6] = d),
      (t[7] = f));
  let p;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, sa.jsx)(`feColorMatrix`, {
        in: `blur`,
        type: `matrix`,
        values: `1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -10`,
      })),
      (t[8] = p))
    : (p = t[8]);
  let m;
  t[9] !== r || t[10] !== f
    ? ((m = (0, sa.jsx)(`defs`, {
        children: (0, sa.jsxs)(`filter`, {
          id: r,
          colorInterpolationFilters: `sRGB`,
          height: `200%`,
          width: `200%`,
          x: `-50%`,
          y: `-50%`,
          children: [f, p],
        }),
      })),
      (t[9] = r),
      (t[10] = f),
      (t[11] = m))
    : (m = t[11]);
  let h = a ? void 0 : `url(#${r})`,
    g;
  t[12] !== s || t[13] !== a
    ? ((g = ma.map((e, t) => {
        let n = Math.abs(t - (ma.length - 1) / 2),
          r = t === Math.floor(ma.length / 2),
          i = 0.14 - n * 0.014,
          c = 0.2 + n * 0.018,
          l = 0.26 + n * 0.018,
          u = da + e.x + e.width / 2,
          d = da + e.y + e.height / 2,
          f = pa.map((t) => ra(e.width, la, ia(c, 1, t))),
          p = pa.map((t) => ra(e.height, la, ia(l, 1, t))),
          m = pa.map((e, t) => {
            let n = ia(i, 0.72, e);
            return ra(u, ua, n) - f[t] / 2;
          }),
          h = pa.map((e, t) => ra(d, ua, e) - p[t] / 2);
        return (0, sa.jsx)(
          V.rect,
          {
            animate: {
              height: p,
              rx: f.map((e, t) => Math.min(e, p[t]) / 2),
              width: f,
              x: m,
              y: h,
            },
            display: a && !r ? `none` : void 0,
            initial: {
              height: e.height,
              rx: e.width / 2,
              width: e.width,
              x: da + e.x,
              y: da + e.y,
            },
            onAnimationComplete: r
              ? () => {
                  o(!0);
                }
              : void 0,
            transition: { duration: s, ease: `linear`, times: pa },
          },
          e.x,
        );
      })),
      (t[12] = s),
      (t[13] = a),
      (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] !== h || t[16] !== g
    ? ((_ = (0, sa.jsx)(`g`, { fill: `white`, filter: h, children: g })),
      (t[15] = h),
      (t[16] = g),
      (t[17] = _))
    : (_ = t[17]);
  let v;
  t[18] !== i || t[19] !== _
    ? ((v = (0, sa.jsx)(`mask`, {
        id: i,
        height: `40`,
        maskUnits: `userSpaceOnUse`,
        width: `40`,
        x: `0`,
        y: `0`,
        children: _,
      })),
      (t[18] = i),
      (t[19] = _),
      (t[20] = v))
    : (v = t[20]);
  let y = `url(#${i})`,
    x;
  t[21] === y
    ? (x = t[22])
    : ((x = (0, sa.jsx)(`rect`, {
        fill: `currentColor`,
        height: `40`,
        mask: y,
        width: `40`,
      })),
      (t[21] = y),
      (t[22] = x));
  let S;
  t[23] !== v || t[24] !== x || t[25] !== m
    ? ((S = (0, sa.jsxs)(`svg`, {
        "aria-hidden": `true`,
        className: `size-10`,
        viewBox: `0 0 40 40`,
        children: [m, v, x],
      })),
      (t[23] = v),
      (t[24] = x),
      (t[25] = m),
      (t[26] = S))
    : (S = t[26]);
  let C;
  return (
    t[27] !== S || t[28] !== l
      ? ((C = (0, sa.jsx)(`span`, { className: l, style: u, children: S })),
        (t[27] = S),
        (t[28] = l),
        (t[29] = C))
      : (C = t[29]),
    C
  );
}
function na(e) {
  return Math.sin(e * Math.PI) * 6 * ca;
}
function ra(e, t, n) {
  return e + (t - e) * n;
}
function ia(e, t, n) {
  let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
  return r * r * (3 - 2 * r);
}
var aa, oa, sa, ca, la, ua, da, fa, pa, ma;
function ha() {
  return (ha = e(() => {
    ((aa = qe()),
      G(),
      tt(),
      (oa = xe()),
      (sa = Te()),
      (ca = 40 / 112),
      (la = 30 * ca),
      (ua = 20),
      (da = 12),
      (fa = 0.36),
      (pa = Array.from({ length: 21 }, (e, t) => t / 20)),
      (ma = [
        { height: 5.16699, width: 1.5, x: 2.25, y: 5.41675 },
        { height: 12.16695, width: 1.5, x: 5.69434, y: 1.91675 },
        { height: 8.16694, width: 1.5, x: 9.13867, y: 3.74976 },
        { height: 4.16695, width: 1.5, x: 12.584, y: 5.91675 },
      ]));
  }))();
}
function ga(e) {
  let t = (0, _a.c)(74),
    {
      audioControlOpacity: n,
      audioControlWidth: r,
      reduceMotion: i,
      showsAudioControls: a,
      voice: o,
      onReturnToVoiceControls: s,
    } = e,
    c = z(),
    l = !a || void 0,
    u;
  t[0] !== c || t[1] !== o.microphoneMuted
    ? ((u = c.formatMessage(
        o.microphoneMuted ? ya.unmuteMicrophone : ya.muteMicrophone,
      )),
      (t[0] = c),
      (t[1] = o.microphoneMuted),
      (t[2] = u))
    : (u = t[2]);
  let d = o.phase !== `active`,
    f = !a,
    p;
  t[3] !== n || t[4] !== r
    ? ((p = { opacity: n, width: r }), (t[3] = n), (t[4] = r), (t[5] = p))
    : (p = t[5]);
  let m;
  t[6] === o.microphoneMuted
    ? (m = t[7])
    : ((m = o.microphoneMuted
        ? (0, va.jsx)(Jt, { className: `icon-sm shrink-0` })
        : (0, va.jsx)(Ft, { className: `icon-sm shrink-0` })),
      (t[6] = o.microphoneMuted),
      (t[7] = m));
  let h;
  t[8] !== l ||
  t[9] !== u ||
  t[10] !== d ||
  t[11] !== f ||
  t[12] !== p ||
  t[13] !== m ||
  t[14] !== o.microphoneMuted ||
  t[15] !== o.onToggleMicrophoneMute
    ? ((h = (0, va.jsx)(V.button, {
        "aria-hidden": l,
        "aria-label": u,
        "aria-pressed": o.microphoneMuted,
        className: `flex h-full shrink-0 cursor-interaction items-center justify-center overflow-hidden text-default focus-visible:outline-none`,
        "data-quick-chat-control": !0,
        disabled: d,
        inert: f,
        initial: !1,
        style: p,
        type: `button`,
        onClick: o.onToggleMicrophoneMute,
        children: m,
      })),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f),
      (t[12] = p),
      (t[13] = m),
      (t[14] = o.microphoneMuted),
      (t[15] = o.onToggleMicrophoneMute),
      (t[16] = h))
    : (h = t[16]);
  let g;
  t[17] !== r || t[18] !== a
    ? ((g = a
        ? (0, va.jsx)(V.span, {
            "aria-hidden": `true`,
            className: `pointer-events-none absolute inset-y-2 w-px bg-border`,
            "data-quick-chat-divider": `voice`,
            style: { left: r },
          })
        : null),
      (t[17] = r),
      (t[18] = a),
      (t[19] = g))
    : (g = t[19]);
  let _;
  t[20] !== c || t[21] !== a
    ? ((_ = a
        ? c.formatMessage(ya.stop)
        : c.formatMessage({
            id: `avatarOverlay.quickChatBar.returnToVoiceControls`,
            defaultMessage: `Return to voice controls`,
            description: `Mini button to return to ongoing voice controls`,
          })),
      (t[20] = c),
      (t[21] = a),
      (t[22] = _))
    : (_ = t[22]);
  let v = a ? `` : `surface`,
    y = a ? o.onStop : s,
    b;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = { scale: 1 }), (t[23] = b))
    : (b = t[23]);
  let x;
  t[24] === i
    ? (x = t[25])
    : ((x = !i && { scale: la / 28 }), (t[24] = i), (t[25] = x));
  let S;
  t[26] === i
    ? (S = t[27])
    : ((S = i ? { duration: 0 } : pn.filter), (t[26] = i), (t[27] = S));
  let C;
  t[28] !== o.activity || t[29] !== o.phase || t[30] !== o.presentationAnchorRef
    ? ((C = (0, va.jsx)(lt, {
        glowEnabled: !1,
        placement: `center`,
        presentationAnchorRef: o.presentationAnchorRef,
        phase: o.phase,
        voiceActivity: o.activity,
      })),
      (t[28] = o.activity),
      (t[29] = o.phase),
      (t[30] = o.presentationAnchorRef),
      (t[31] = C))
    : (C = t[31]);
  let w;
  t[32] !== C ||
  t[33] !== o.handoff ||
  t[34] !== o.usesPresentationFadeTransition
    ? ((w = (0, va.jsx)(Dn, {
        className: `pointer-events-none relative size-full overflow-hidden rounded-full group-hover:opacity-70`,
        handoff: o.handoff,
        surface: `global-overlay`,
        usesFadeTransition: o.usesPresentationFadeTransition,
        children: C,
      })),
      (t[32] = C),
      (t[33] = o.handoff),
      (t[34] = o.usesPresentationFadeTransition),
      (t[35] = w))
    : (w = t[35]);
  let T;
  t[36] === a
    ? (T = t[37])
    : ((T = a
        ? (0, va.jsx)(Be, {
            className: `icon-sm pointer-events-none absolute inset-0 m-auto opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`,
          })
        : null),
      (t[36] = a),
      (t[37] = T));
  let E;
  t[38] !== x || t[39] !== S || t[40] !== w || t[41] !== T
    ? ((E = (0, va.jsxs)(V.span, {
        animate: b,
        className: `relative size-7 shrink-0`,
        initial: x,
        transition: S,
        children: [w, T],
      })),
      (t[38] = x),
      (t[39] = S),
      (t[40] = w),
      (t[41] = T),
      (t[42] = E))
    : (E = t[42]);
  let D;
  t[43] !== v || t[44] !== y || t[45] !== E || t[46] !== _
    ? ((D = (0, va.jsx)(`button`, {
        "aria-label": _,
        className: `group relative flex h-full min-w-0 flex-1 cursor-interaction items-center justify-center text-secondary focus-visible:outline-none`,
        "data-quick-chat-control": v,
        "data-quick-chat-return-to-voice": !0,
        type: `button`,
        onClick: y,
        children: E,
      })),
      (t[43] = v),
      (t[44] = y),
      (t[45] = E),
      (t[46] = _),
      (t[47] = D))
    : (D = t[47]);
  let O;
  t[48] !== r || t[49] !== a
    ? ((O = a
        ? (0, va.jsx)(V.span, {
            "aria-hidden": `true`,
            className: `pointer-events-none absolute inset-y-2 w-px bg-border`,
            "data-quick-chat-divider": `voice`,
            style: { right: r },
          })
        : null),
      (t[48] = r),
      (t[49] = a),
      (t[50] = O))
    : (O = t[50]);
  let ee = !a || void 0,
    k;
  t[51] !== c || t[52] !== o.muted
    ? ((k = c.formatMessage(o.muted ? ya.unmuteOutput : ya.muteOutput)),
      (t[51] = c),
      (t[52] = o.muted),
      (t[53] = k))
    : (k = t[53]);
  let A = o.phase !== `active`,
    te = !a,
    j;
  t[54] !== n || t[55] !== r
    ? ((j = { opacity: n, width: r }), (t[54] = n), (t[55] = r), (t[56] = j))
    : (j = t[56]);
  let M;
  t[57] === o.muted
    ? (M = t[58])
    : ((M = o.muted
        ? (0, va.jsx)($i, { className: `icon-sm shrink-0` })
        : (0, va.jsx)(Tn, { className: `icon-sm shrink-0` })),
      (t[57] = o.muted),
      (t[58] = M));
  let N;
  t[59] !== ee ||
  t[60] !== k ||
  t[61] !== A ||
  t[62] !== te ||
  t[63] !== j ||
  t[64] !== M ||
  t[65] !== o.muted ||
  t[66] !== o.onToggleMute
    ? ((N = (0, va.jsx)(V.button, {
        "aria-hidden": ee,
        "aria-label": k,
        "aria-pressed": o.muted,
        className: `flex h-full shrink-0 cursor-interaction items-center justify-center overflow-hidden text-default focus-visible:outline-none`,
        "data-quick-chat-control": !0,
        disabled: A,
        inert: te,
        initial: !1,
        style: j,
        type: `button`,
        onClick: o.onToggleMute,
        children: M,
      })),
      (t[59] = ee),
      (t[60] = k),
      (t[61] = A),
      (t[62] = te),
      (t[63] = j),
      (t[64] = M),
      (t[65] = o.muted),
      (t[66] = o.onToggleMute),
      (t[67] = N))
    : (N = t[67]);
  let P;
  return (
    t[68] !== D || t[69] !== O || t[70] !== N || t[71] !== h || t[72] !== g
      ? ((P = (0, va.jsxs)(`div`, {
          className: `relative flex size-full items-center rounded-full select-none`,
          children: [h, g, D, O, N],
        })),
        (t[68] = D),
        (t[69] = O),
        (t[70] = N),
        (t[71] = h),
        (t[72] = g),
        (t[73] = P))
      : (P = t[73]),
    P
  );
}
var _a, va, ya;
function ba() {
  return (ba = e(() => {
    ((_a = qe()),
      tt(),
      M(),
      hn(),
      Vt(),
      zt(),
      ea(),
      wn(),
      Ge(),
      on(),
      En(),
      ha(),
      (va = Te()),
      (ya = c({
        stop: {
          id: `avatarOverlay.stopRealtimeVoice`,
          defaultMessage: `Stop voice chat`,
          description: `Accessible label and tooltip for stopping realtime voice from the floating avatar`,
        },
        muteMicrophone: {
          id: `avatarOverlay.muteMicrophone`,
          defaultMessage: `Mute microphone`,
          description: `Accessible label and tooltip for muting microphone input from the floating avatar`,
        },
        unmuteMicrophone: {
          id: `avatarOverlay.unmuteMicrophone`,
          defaultMessage: `Unmute microphone`,
          description: `Accessible label and tooltip for unmuting microphone input from the floating avatar`,
        },
        muteOutput: {
          id: `avatarOverlay.muteOutput`,
          defaultMessage: `Mute voice chat`,
          description: `Accessible label and tooltip for showing realtime voice output as captions from the floating avatar`,
        },
        unmuteOutput: {
          id: `avatarOverlay.unmuteOutput`,
          defaultMessage: `Unmute voice chat`,
          description: `Accessible label and tooltip for resuming realtime voice audio output from the floating avatar`,
        },
      })));
  }))();
}
function xa(e) {
  let t = (0, Sa.c)(19),
    n,
    r,
    i,
    a,
    o,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]))
    : (({
        origin: a,
        avatarRef: r,
        avatarOrigin: n,
        morphFromName: i,
        ref: s,
        ...o
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s));
  let c = (0, Ca.useRef)(null),
    l = De(),
    u,
    d;
  (t[7] !== n || t[8] !== r || t[9] !== i || t[10] !== a || t[11] !== l
    ? ((u = () => {
        let e = c.current;
        if (e == null || !i || l) return;
        e.style.visibility = `hidden`;
        let t,
          o = r.current,
          s = () => {
            (e.style.removeProperty(`visibility`),
              e.style.removeProperty(`overflow`),
              o?.style.removeProperty(`transform`),
              o?.style.removeProperty(`transform-origin`),
              e.style.removeProperty(`width`),
              e.style.removeProperty(`height`),
              e.style.removeProperty(`transform`));
          },
          u = () => {
            let r = a?.current,
              i = n?.current.header,
              c = e.getBoundingClientRect();
            if ((r != null || i != null) && c.width > 0 && c.height > 0) {
              (a != null && (a.current = null),
                n != null && (n.current.header = null));
              let l = e.currentCSSZoom || 1,
                u = window.screenX,
                d = window.screenY,
                f = (t) => {
                  r == null ||
                    r.width <= 0 ||
                    r.height <= 0 ||
                    ((e.style.width = `${(r.width + (c.width - r.width) * t) / l}px`),
                    (e.style.height = `${(r.height + (c.height - r.height) * t) / l}px`),
                    (e.style.transform = `translate(${((r.left - u - c.left) / l) * (1 - t)}px, ${((r.top - d - c.top) / l) * (1 - t)}px)`));
                };
              f(0);
              let p = o?.getBoundingClientRect(),
                m = (t) => {
                  if (
                    (f(t),
                    o != null &&
                      i != null &&
                      p != null &&
                      p.width > 0 &&
                      p.height > 0)
                  ) {
                    let n = 1 - t;
                    ((e.style.overflow = `visible`),
                      (o.style.transformOrigin = `top left`),
                      (o.style.transform = `translate(${((i.left - u - p.left) / l) * n}px, ${((i.top - d - p.top) / l) * n}px) scale(${1 + (i.width / p.width - 1) * n}, ${1 + (i.height / p.height - 1) * n})`));
                  }
                };
              (m(0),
                (t = Re(0, 1, { ...gr(!1, !0), onUpdate: m, onComplete: s })));
            }
            e.style.removeProperty(`visibility`);
          };
        return (
          Me.postRender(u),
          () => {
            (Ke(u), t?.stop(), s());
          }
        );
      }),
      (d = [n, r, i, a, l]),
      (t[7] = n),
      (t[8] = r),
      (t[9] = i),
      (t[10] = a),
      (t[11] = l),
      (t[12] = u),
      (t[13] = d))
    : ((u = t[12]), (d = t[13])),
    (0, Ca.useLayoutEffect)(u, d));
  let p;
  t[14] === s ? (p = t[15]) : ((p = f(s, c)), (t[14] = s), (t[15] = p));
  let m;
  return (
    t[16] !== o || t[17] !== p
      ? ((m = (0, wa.jsx)(Jn, { ...o, ref: p })),
        (t[16] = o),
        (t[17] = p),
        (t[18] = m))
      : (m = t[18]),
    m
  );
}
var Sa, Ca, wa;
function Ta() {
  return (Ta = e(() => {
    ((Sa = qe()), Je(), Ve(), Se(), (Ca = xe()), H(), er(), _r(), (wa = Te()));
  }))();
}
function Ea(e) {
  let t = Si(e),
    n = e.layout.quickChat?.workArea ?? e.layout.visibleBounds,
    r = Da({
      barTop: t.bar.top,
      composerHeight: t.target.composerHeight,
      workArea: n,
    }),
    i = t.bar.left + t.target.composerLeft;
  if (r.expandsFromTop) {
    let r = Si({
        ...e,
        draft: ``,
        editorExtraHeight: 0,
        hasAppshots: !1,
        hasReply: !1,
        replyHeight: 0,
        isEditorActive: !1,
        isExpanded: !1,
        isVoiceActive: !1,
      }),
      a = r.bar.left + r.target.composerLeft + r.target.composerWidth / 2;
    i = (0, Oa.default)(
      a - t.target.composerWidth / 2,
      n.left + 16,
      n.left + n.width - t.target.composerWidth - 16,
    );
  }
  return { ...r, composerLeft: i };
}
function Da({ barTop: e, composerHeight: t, workArea: n }) {
  let r = Math.max(
      0,
      Math.min(Math.max(n.height / 2, 300), n.height - t - 32 - 20),
    ),
    i = n.top + 16,
    a = e - i < r + 20,
    o = (0, Oa.default)(e + 40 - t, i + 20, n.top + n.height - 16 - t),
    s = a ? r : Math.min(r, Math.max(0, o - i - 20)),
    c = a
      ? Math.max(i, Math.min(e, n.top + n.height - 16 - r - 20 - t))
      : o - s - 20;
  return { height: s, top: c, composerTop: c + s + 20, expandsFromTop: a };
}
var Oa;
function ka() {
  return (ka = e(() => {
    ((Oa = t(fe(), 1)), Xe(), Ei());
  }))();
}
function Aa(e) {
  let t = (0, Fa.c)(227),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    d,
    f,
    p,
    m,
    h,
    g,
    _,
    v,
    y,
    b;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (d = t[9]),
      (f = t[10]),
      (p = t[11]),
      (m = t[12]),
      (h = t[13]),
      (g = t[14]),
      (_ = t[15]),
      (v = t[16]),
      (y = t[17]),
      (b = t[18]))
    : (({
        animatesPresentation: r,
        appshotCaptureResponse: i,
        usesAppshotHandoff: b,
        hasPresentedAppshot: s,
        isMinimized: c,
        isTranscriptComposer: l,
        presentation: p,
        compact: o,
        petControlsAppearance: d,
        stashAppearance: v,
        stashEdge: y,
        activityBadgeDigits: n,
        prefersReducedMotion: f,
        presentedComposerHeight: h,
        presentedComposerTop: g,
        presentedExpansion: _,
        children: a,
        ...m
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g),
      (t[15] = _),
      (t[16] = v),
      (t[17] = y),
      (t[18] = b));
  let x = m.isOrbitTranscript === !0,
    { left: S, top: C, width: w } = p.bar,
    { target: T } = p,
    E = p.state === `composing`,
    D = p.state === `voice`,
    O = p.state === `expanded` || E,
    ee = Hr(d) / o.width,
    k = Z(+!c),
    A = _ ?? k,
    te;
  t[19] !== ee || t[20] !== A
    ? ((te = () => ee + (1 - ee) * A.get()),
      (t[19] = ee),
      (t[20] = A),
      (t[21] = te))
    : (te = t[21]);
  let j = X(te),
    M;
  t[22] !== d.compactControlHeight || t[23] !== A
    ? ((M = () => bi(A.get(), d.compactControlHeight, window.devicePixelRatio)),
      (t[22] = d.compactControlHeight),
      (t[23] = A),
      (t[24] = M))
    : (M = t[24]);
  let N = X(M),
    P = Z(+!c),
    ne;
  t[25] !== x || t[26] !== O
    ? ((ne = gr(O, x)), (t[25] = x), (t[26] = O), (t[27] = ne))
    : (ne = t[27]);
  let re = ne,
    F = i?.transitionSpringDampingFraction,
    ie = i?.transitionSpringResponse,
    I;
  t[28] !== F || t[29] !== ie
    ? ((I = Qt({
        transitionSpringDampingFraction: F,
        transitionSpringResponse: ie,
      })),
      (t[28] = F),
      (t[29] = ie),
      (t[30] = I))
    : (I = t[30]);
  let L = I,
    R = b ? L : re,
    z = Z(T.composerLeft),
    B = Z(T.composerWidth),
    V = Z(T.composerHeight),
    H = h ?? V,
    ae = Z(T.composerTop),
    U = g ?? ae,
    W = Z(T.stashProgress),
    G;
  t[31] !== H || t[32] !== U || t[33] !== W
    ? ((G = function () {
        return (U.get() + H.get() - 40) * (1 - W.get());
      }),
      (t[31] = H),
      (t[32] = U),
      (t[33] = W),
      (t[34] = G))
    : (G = t[34]);
  let K = X(G),
    oe = Z(T.composerRadius),
    se = Z(T.composerEdgeBleed),
    ce = X(W, Pa),
    le = X(W, Na),
    q = Z(T.voiceLeft),
    J = Z(T.voiceWidth),
    ue;
  t[35] === J
    ? (ue = t[36])
    : ((ue = () => Math.max(0, ((J.get() - 40) * Ba) / 84)),
      (t[35] = J),
      (t[36] = ue));
  let de = X(ue),
    fe;
  t[37] === de
    ? (fe = t[38])
    : ((fe = () => (0, Ia.default)((de.get() / Ba - 0.5) * 2, 0, 1)),
      (t[37] = de),
      (t[38] = fe));
  let pe = X(fe),
    Y = Z(T.badgeLeft),
    me = p.hasDetachedActivity && p.state !== `stashed`,
    he = Z(+!me),
    ge = Z(+!me),
    _e = Z(T.orbScale),
    ve = Z(c ? 0 : T.compactProgress),
    ye;
  t[39] !== z ||
  t[40] !== B ||
  t[41] !== W ||
  t[42] !== q ||
  t[43] !== v.glassSpacing
    ? ((ye = function () {
        let e = q.get() - z.get() - B.get(),
          t = Math.min(
            u.compactGlassSpacing,
            Math.max(0, u.hoverControlGap - e),
          ),
          n = (0, Ia.default)(W.get(), 0, 1);
        return t + (v.glassSpacing - t) * n;
      }),
      (t[39] = z),
      (t[40] = B),
      (t[41] = W),
      (t[42] = q),
      (t[43] = v.glassSpacing),
      (t[44] = ye))
    : (ye = t[44]);
  let be = ye,
    xe;
  t[45] !== be ||
  t[46] !== Y ||
  t[47] !== z ||
  t[48] !== B ||
  t[49] !== q ||
  t[50] !== J
    ? ((xe = function (e) {
        let t = { voice: q, badge: Y }[e].get(),
          n = e === `voice` ? J.get() : 40,
          r = Math.min(z.get() + B.get(), t + n) - Math.max(z.get(), t),
          i = be(),
          a = (0, Ia.default)((r + i) / (n + i), 0, 1),
          o = (0, Ia.default)((a - Ra) / 0.5700000000000001, 0, 1);
        return 40 + -20 * (o * o * (3 - 2 * o)) ** za;
      }),
      (t[45] = be),
      (t[46] = Y),
      (t[47] = z),
      (t[48] = B),
      (t[49] = q),
      (t[50] = J),
      (t[51] = xe))
    : (xe = t[51]);
  let Se = xe,
    Ce;
  t[52] === Se
    ? (Ce = t[53])
    : ((Ce = () => Se(`voice`)), (t[52] = Se), (t[53] = Ce));
  let we = X(Ce),
    Te;
  t[54] === Se
    ? (Te = t[55])
    : ((Te = () => Se(`badge`)), (t[54] = Se), (t[55] = Te));
  let Ee = X(Te),
    De = Z(T.inputOpacity),
    Oe = Z(T.orbIconOpacity),
    ke = Z(T.orbIconBlurRadius),
    Ae = X(ke, mn),
    je;
  t[56] !== p.hasDetachedActivity ||
  t[57] !== Y ||
  t[58] !== q ||
  t[59] !== J ||
  t[60] !== D
    ? ((je = () =>
        D || p.hasDetachedActivity
          ? 1
          : (0, Ia.default)((Y.get() - q.get() - J.get() + 40) / 20 - 1, 0, 1)),
      (t[56] = p.hasDetachedActivity),
      (t[57] = Y),
      (t[58] = q),
      (t[59] = J),
      (t[60] = D),
      (t[61] = je))
    : (je = t[61]);
  let Me = X(je),
    Ne;
  t[62] !== p.hasDetachedActivity ||
  t[63] !== Me ||
  t[64] !== ce ||
  t[65] !== Oe
    ? ((Ne = () =>
        (p.hasDetachedActivity ? 1 : Oe.get()) * ce.get() * Me.get()),
      (t[62] = p.hasDetachedActivity),
      (t[63] = Me),
      (t[64] = ce),
      (t[65] = Oe),
      (t[66] = Ne))
    : (Ne = t[66]);
  let Pe = X(Ne),
    Fe = X(H, Ma),
    Ie = X(B, ja),
    Le;
  t[67] !== Me || t[68] !== ve
    ? ((Le = () => ve.get() * Me.get()),
      (t[67] = Me),
      (t[68] = ve),
      (t[69] = Le))
    : (Le = t[69]);
  let ze = X(Le),
    Be;
  t[70] === Me
    ? (Be = t[71])
    : ((Be = () => (Me.get() === 1 ? `auto` : `none`)),
      (t[70] = Me),
      (t[71] = Be));
  let Ve = X(Be),
    He = X(be),
    Ue = +!c,
    We = c ? 0 : T.compactProgress,
    Ge;
  t[72] !== Ue ||
  t[73] !== We ||
  t[74] !== T.badgeLeft ||
  t[75] !== T.composerHeight ||
  t[76] !== T.composerLeft ||
  t[77] !== T.composerRadius ||
  t[78] !== T.composerTop ||
  t[79] !== T.composerWidth ||
  t[80] !== T.voiceLeft ||
  t[81] !== T.voiceWidth
    ? ((Ge = {
        "--quick-chat-controls-opacity": Ue,
        "--quick-chat-composer-left": T.composerLeft,
        "--quick-chat-composer-width": T.composerWidth,
        "--quick-chat-composer-height": T.composerHeight,
        "--quick-chat-composer-top": T.composerTop,
        "--quick-chat-composer-radius": T.composerRadius,
        "--quick-chat-voice-left": T.voiceLeft,
        "--quick-chat-voice-width": T.voiceWidth,
        "--quick-chat-badge-left": T.badgeLeft,
        "--quick-chat-compact-progress": We,
      }),
      (t[72] = Ue),
      (t[73] = We),
      (t[74] = T.badgeLeft),
      (t[75] = T.composerHeight),
      (t[76] = T.composerLeft),
      (t[77] = T.composerRadius),
      (t[78] = T.composerTop),
      (t[79] = T.composerWidth),
      (t[80] = T.voiceLeft),
      (t[81] = T.voiceWidth),
      (t[82] = Ge))
    : (Ge = t[82]);
  let Ke = Ge,
    qe;
  t[83] !== Y ||
  t[84] !== ve ||
  t[85] !== H ||
  t[86] !== z ||
  t[87] !== oe ||
  t[88] !== U ||
  t[89] !== B ||
  t[90] !== P ||
  t[91] !== q ||
  t[92] !== J
    ? ((qe = {
        "--quick-chat-controls-opacity": P,
        "--quick-chat-composer-left": z,
        "--quick-chat-composer-width": B,
        "--quick-chat-composer-height": H,
        "--quick-chat-composer-top": U,
        "--quick-chat-composer-radius": oe,
        "--quick-chat-voice-left": q,
        "--quick-chat-voice-width": J,
        "--quick-chat-badge-left": Y,
        "--quick-chat-compact-progress": ve,
      }),
      (t[83] = Y),
      (t[84] = ve),
      (t[85] = H),
      (t[86] = z),
      (t[87] = oe),
      (t[88] = U),
      (t[89] = B),
      (t[90] = P),
      (t[91] = q),
      (t[92] = J),
      (t[93] = qe))
    : (qe = t[93]);
  let Je = qe,
    Ye = +!c,
    Xe;
  t[94] !== A || t[95] !== Ye
    ? ((Xe = [A, Ye]), (t[94] = A), (t[95] = Ye), (t[96] = Xe))
    : (Xe = t[96]);
  let Ze;
  t[97] !== se || t[98] !== T.composerEdgeBleed
    ? ((Ze = [se, T.composerEdgeBleed]),
      (t[97] = se),
      (t[98] = T.composerEdgeBleed),
      (t[99] = Ze))
    : (Ze = t[99]);
  let Qe;
  t[100] !== W || t[101] !== T.stashProgress
    ? ((Qe = [W, T.stashProgress]),
      (t[100] = W),
      (t[101] = T.stashProgress),
      (t[102] = Qe))
    : (Qe = t[102]);
  let $e;
  t[103] !== _e || t[104] !== T.orbScale
    ? (($e = [_e, T.orbScale]),
      (t[103] = _e),
      (t[104] = T.orbScale),
      (t[105] = $e))
    : ($e = t[105]);
  let et;
  t[106] !== R || t[107] !== O
    ? ((et = O ? R : { duration: 0 }),
      (t[106] = R),
      (t[107] = O),
      (t[108] = et))
    : (et = t[108]);
  let tt;
  t[109] !== De || t[110] !== et || t[111] !== T.inputOpacity
    ? ((tt = [De, T.inputOpacity, et]),
      (t[109] = De),
      (t[110] = et),
      (t[111] = T.inputOpacity),
      (t[112] = tt))
    : (tt = t[112]);
  let nt;
  t[113] !== E || t[114] !== R
    ? ((nt = E ? { duration: 0 } : R),
      (t[113] = E),
      (t[114] = R),
      (t[115] = nt))
    : (nt = t[115]);
  let rt;
  t[116] !== Oe || t[117] !== nt || t[118] !== T.orbIconOpacity
    ? ((rt = [Oe, T.orbIconOpacity, nt]),
      (t[116] = Oe),
      (t[117] = nt),
      (t[118] = T.orbIconOpacity),
      (t[119] = rt))
    : (rt = t[119]);
  let it;
  t[120] !== E || t[121] !== R
    ? ((it = E ? { duration: 0 } : R),
      (t[120] = E),
      (t[121] = R),
      (t[122] = it))
    : (it = t[122]);
  let at;
  t[123] !== ke || t[124] !== it || t[125] !== T.orbIconBlurRadius
    ? ((at = [ke, T.orbIconBlurRadius, it]),
      (t[123] = ke),
      (t[124] = it),
      (t[125] = T.orbIconBlurRadius),
      (t[126] = at))
    : (at = t[126]);
  let ot;
  t[127] !== Xe ||
  t[128] !== Ze ||
  t[129] !== Qe ||
  t[130] !== $e ||
  t[131] !== tt ||
  t[132] !== rt ||
  t[133] !== at
    ? ((ot = [Xe, Ze, Qe, $e, tt, rt, at]),
      (t[127] = Xe),
      (t[128] = Ze),
      (t[129] = Qe),
      (t[130] = $e),
      (t[131] = tt),
      (t[132] = rt),
      (t[133] = at),
      (t[134] = ot))
    : (ot = t[134]);
  let st = ot,
    ct;
  t[135] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ct = new Map()), (t[135] = ct))
    : (ct = t[135]);
  let lt = (0, La.useRef)(ct),
    ut;
  t[136] !== st || t[137] !== Je || t[138] !== Ke
    ? ((ut = (e) => {
        for (let [t, n] of st) {
          if (e) t.jump(n);
          else if (!lt.current.has(t)) t.set(n);
          else continue;
          lt.current.set(t, n);
        }
        if (e) for (let [e, t] of Object.entries(Ke)) Je[e].jump(t);
      }),
      (t[136] = st),
      (t[137] = Je),
      (t[138] = Ke),
      (t[139] = ut))
    : (ut = t[139]);
  let Q = (0, La.useEffectEvent)(ut),
    dt = (0, La.useRef)(l),
    ft;
  t[140] !== r || t[141] !== l || t[142] !== Q
    ? ((ft = () => {
        (Q(!r || dt.current !== l), (dt.current = l));
      }),
      (t[140] = r),
      (t[141] = l),
      (t[142] = Q),
      (t[143] = ft))
    : (ft = t[143]);
  let pt;
  (t[144] !== r || t[145] !== c || t[146] !== l || t[147] !== A || t[148] !== T
    ? ((pt = [r, c, l, A, T]),
      (t[144] = r),
      (t[145] = c),
      (t[146] = l),
      (t[147] = A),
      (t[148] = T),
      (t[149] = pt))
    : (pt = t[149]),
    (0, La.useLayoutEffect)(ft, pt));
  let mt;
  t[150] !== r || t[151] !== st || t[152] !== f || t[153] !== R
    ? ((mt = () => {
        for (let [e, t, n] of st)
          lt.current.get(e) !== t &&
            (lt.current.set(e, t),
            Re(e, t, f || !r ? { duration: 0 } : (n ?? R)));
      }),
      (t[150] = r),
      (t[151] = st),
      (t[152] = f),
      (t[153] = R),
      (t[154] = mt))
    : (mt = t[154]);
  let ht = (0, La.useEffectEvent)(mt),
    gt;
  t[155] === ht
    ? (gt = t[156])
    : ((gt = () => {
        ht();
      }),
      (t[155] = ht),
      (t[156] = gt));
  let _t;
  (t[157] !== c || t[158] !== T
    ? ((_t = [c, T]), (t[157] = c), (t[158] = T), (t[159] = _t))
    : (_t = t[159]),
    (0, La.useEffect)(gt, _t));
  let vt, yt;
  (t[160] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((vt = () => {
        let e = lt.current;
        return () => {
          for (let t of e.keys()) t.stop();
          e.clear();
        };
      }),
      (yt = []),
      (t[160] = vt),
      (t[161] = yt))
    : ((vt = t[160]), (yt = t[161])),
    (0, La.useEffect)(vt, yt));
  let bt, xt;
  (t[162] !== p.hasDetachedActivity || t[163] !== Y || t[164] !== T.badgeLeft
    ? ((bt = () => {
        p.hasDetachedActivity && Y.jump(T.badgeLeft);
      }),
      (xt = [p.hasDetachedActivity, Y, T.badgeLeft]),
      (t[162] = p.hasDetachedActivity),
      (t[163] = Y),
      (t[164] = T.badgeLeft),
      (t[165] = bt),
      (t[166] = xt))
    : ((bt = t[165]), (xt = t[166])),
    (0, La.useLayoutEffect)(bt, xt));
  let St;
  t[167] !== r ||
  t[168] !== f ||
  t[169] !== ge ||
  t[170] !== he ||
  t[171] !== R ||
  t[172] !== me
    ? ((St = () => {
        if (!me) {
          (he.jump(1), ge.jump(1));
          return;
        }
        (he.jump(0), ge.jump(0));
        let e = f || !r ? { duration: 0 } : R,
          t = Re(he, 1, e),
          n = Re(ge, 1, e);
        return () => {
          (t.stop(), n.stop());
        };
      }),
      (t[167] = r),
      (t[168] = f),
      (t[169] = ge),
      (t[170] = he),
      (t[171] = R),
      (t[172] = me),
      (t[173] = St))
    : (St = t[173]);
  let Ct = (0, La.useEffectEvent)(St),
    wt;
  t[174] === Ct
    ? (wt = t[175])
    : ((wt = () => Ct()), (t[174] = Ct), (t[175] = wt));
  let Tt;
  (t[176] !== r || t[177] !== f || t[178] !== me
    ? ((Tt = [r, f, me]),
      (t[176] = r),
      (t[177] = f),
      (t[178] = me),
      (t[179] = Tt))
    : (Tt = t[179]),
    (0, La.useLayoutEffect)(wt, Tt));
  let Et = (o.left + o.width / 2 - S) / w,
    Dt;
  if (
    t[180] !== n ||
    t[181] !== r ||
    t[182] !== L ||
    t[183] !== a ||
    t[184] !== s ||
    t[185] !== S ||
    t[186] !== re ||
    t[187] !== f ||
    t[188] !== p.hasDetachedActivity ||
    t[189] !== Je ||
    t[190] !== Ke ||
    t[191] !== pe ||
    t[192] !== de ||
    t[193] !== Ee ||
    t[194] !== ze ||
    t[195] !== ge ||
    t[196] !== Pe ||
    t[197] !== Y ||
    t[198] !== he ||
    t[199] !== Ve ||
    t[200] !== ve ||
    t[201] !== se ||
    t[202] !== H ||
    t[203] !== z ||
    t[204] !== U ||
    t[205] !== B ||
    t[206] !== K ||
    t[207] !== ce ||
    t[208] !== He ||
    t[209] !== De ||
    t[210] !== Ie ||
    t[211] !== Ae ||
    t[212] !== Oe ||
    t[213] !== _e ||
    t[214] !== le ||
    t[215] !== j ||
    t[216] !== N ||
    t[217] !== Fe ||
    t[218] !== we ||
    t[219] !== q ||
    t[220] !== J ||
    t[221] !== R ||
    t[222] !== y ||
    t[223] !== Et ||
    t[224] !== C ||
    t[225] !== w
  ) {
    let e = {
      left: S,
      top: C,
      width: w,
      originX: Et,
      originY: 0,
      scaleX: j,
      scaleY: N,
      "--quick-chat-activity-badge-digits": n,
      "--quick-chat-glass-spacing": He,
      "--quick-chat-compact-control-step": 40,
      "--quick-chat-compact-control-size": 40,
      "--quick-chat-voice-background-size": we,
      "--quick-chat-badge-background-size": Ee,
      "--quick-chat-compact-divider-padding": 10,
      "--quick-chat-compact-edge-padding": 10,
      "--quick-chat-compact-icon-size": 20,
      ...Je,
    };
    ((Dt = a({
      group: {
        animate: Ke,
        style: e,
        transition:
          f || !r
            ? { duration: 0 }
            : {
                default: R,
                "--quick-chat-composer-height": s ? L : re,
                "--quick-chat-composer-top": s ? L : re,
                "--quick-chat-badge-left": p.hasDetachedActivity
                  ? { duration: 0 }
                  : R,
              },
      },
      stashedAttentionStyle: {
        left: z,
        top: U,
        x: y === `left` ? Ie : `calc(-100% - ${Va}px)`,
        y: Fe,
      },
      presentedComposerLeft: z,
      presentedComposerWidth: B,
      presentedComposerHeight: H,
      presentedComposerTop: U,
      presentedComposerEdgeBleed: se,
      presentedControlsTop: K,
      presentedForegroundOpacity: ce,
      presentedRestoreOpacity: le,
      presentedVoiceLeft: q,
      presentedVoiceWidth: J,
      presentedAudioControlWidth: de,
      presentedAudioControlOpacity: pe,
      presentedBadgeLeft: Y,
      presentedBadgeOpacity: he,
      presentedBadgeEntranceScale: ge,
      presentedOrbScale: _e,
      presentedCompactProgress: ve,
      presentedInputOpacity: De,
      presentedOrbIconOpacity: Oe,
      presentedBadgeIconOpacity: Pe,
      presentedBadgeDividerOpacity: ze,
      presentedOrbIconFilter: Ae,
      presentedBadgePointerEvents: Ve,
    })),
      (t[180] = n),
      (t[181] = r),
      (t[182] = L),
      (t[183] = a),
      (t[184] = s),
      (t[185] = S),
      (t[186] = re),
      (t[187] = f),
      (t[188] = p.hasDetachedActivity),
      (t[189] = Je),
      (t[190] = Ke),
      (t[191] = pe),
      (t[192] = de),
      (t[193] = Ee),
      (t[194] = ze),
      (t[195] = ge),
      (t[196] = Pe),
      (t[197] = Y),
      (t[198] = he),
      (t[199] = Ve),
      (t[200] = ve),
      (t[201] = se),
      (t[202] = H),
      (t[203] = z),
      (t[204] = U),
      (t[205] = B),
      (t[206] = K),
      (t[207] = ce),
      (t[208] = He),
      (t[209] = De),
      (t[210] = Ie),
      (t[211] = Ae),
      (t[212] = Oe),
      (t[213] = _e),
      (t[214] = le),
      (t[215] = j),
      (t[216] = N),
      (t[217] = Fe),
      (t[218] = we),
      (t[219] = q),
      (t[220] = J),
      (t[221] = R),
      (t[222] = y),
      (t[223] = Et),
      (t[224] = C),
      (t[225] = w),
      (t[226] = Dt));
  } else Dt = t[226];
  return Dt;
}
function ja(e) {
  return e + Va;
}
function Ma(e) {
  return (e - Ha) / 2;
}
function Na(e) {
  return (0, Ia.default)(e * 2 - 1, 0, 1);
}
function Pa(e) {
  return (0, Ia.default)(1 - e * 2, 0, 1);
}
var Fa, Ia, La, Ra, za, Ba, Va, Ha;
function Ua() {
  return (Ua = e(() => {
    ((Fa = qe()),
      Je(),
      ve(),
      je(),
      (Ia = t(fe(), 1)),
      Xe(),
      (La = xe()),
      hn(),
      at(),
      ti(),
      yi(),
      Ei(),
      _r(),
      (Ra = 0.43),
      (za = 4),
      (Ba = 38),
      (Va = 22),
      (Ha = 54));
  }))();
}
function Wa(e) {
  let t = (0, Qa.c)(250),
    r,
    i,
    a,
    s,
    c,
    d,
    f,
    p,
    m,
    h,
    _,
    v,
    y,
    x,
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    ee,
    k,
    A,
    j,
    M,
    N,
    P,
    re,
    F,
    ie,
    I,
    L,
    R,
    B,
    H,
    ae,
    U,
    W,
    G,
    K,
    oe,
    se,
    ce,
    le,
    q,
    J,
    ue,
    de,
    fe,
    pe,
    Y,
    me,
    he,
    ge,
    _e,
    ve;
  t[0] === e
    ? ((r = t[1]),
      (i = t[2]),
      (a = t[3]),
      (s = t[4]),
      (c = t[5]),
      (d = t[6]),
      (f = t[7]),
      (p = t[8]),
      (m = t[9]),
      (h = t[10]),
      (_ = t[11]),
      (v = t[12]),
      (y = t[13]),
      (x = t[14]),
      (S = t[15]),
      (C = t[16]),
      (w = t[17]),
      (T = t[18]),
      (E = t[19]),
      (D = t[20]),
      (O = t[21]),
      (ee = t[22]),
      (k = t[23]),
      (A = t[24]),
      (j = t[25]),
      (M = t[26]),
      (N = t[27]),
      (P = t[28]),
      (re = t[29]),
      (F = t[30]),
      (ie = t[31]),
      (I = t[32]),
      (L = t[33]),
      (R = t[34]),
      (B = t[35]),
      (H = t[36]),
      (ae = t[37]),
      (U = t[38]),
      (W = t[39]),
      (G = t[40]),
      (K = t[41]),
      (oe = t[42]),
      (se = t[43]),
      (ce = t[44]),
      (le = t[45]),
      (q = t[46]),
      (J = t[47]),
      (ue = t[48]),
      (de = t[49]),
      (fe = t[50]),
      (pe = t[51]),
      (Y = t[52]),
      (me = t[53]),
      (he = t[54]),
      (ge = t[55]),
      (_e = t[56]),
      (ve = t[57]))
    : (({
        animatesPresentation: K,
        appshotCaptureResponse: r,
        appshotCaptureStartsCollapsed: q,
        appshots: i,
        getAttachmentActions: m,
        fileAttachments: p,
        areActivityPillsVisible: a,
        areControlsVisible: J,
        canStash: ue,
        canStartVoice: s,
        children: c,
        draft: d,
        editorRef: f,
        replyTo: B,
        onRemoveReply: N,
        defersOrbMergeUntilTyping: de,
        hasNotifications: h,
        isExpanded: fe,
        onMenuAnchorChange: A,
        isAppshotCapturePending: pe,
        isSending: Y,
        isEditorActive: me,
        focusRequested: oe,
        isMinimized: se,
        transcriptComposerProgress: _e,
        transcriptAvatarOrigin: he,
        transcriptBarOrigin: ge,
        transcriptNameOrigin: ve,
        isVoiceSelected: _,
        layout: v,
        notificationBadge: y,
        petAccessory: L,
        stashedAttentionPill: G,
        stashAppearance: ce,
        realtimeVoiceSurface: R,
        threadTarget: le,
        onCaretPointChange: x,
        onDragPointerCancel: C,
        onDragPointerDown: w,
        onDragPointerMove: T,
        onDragPointerUp: E,
        onDraftChange: S,
        onEditorExtraHeightChange: D,
        onReplyHeightChange: P,
        onFocusChange: O,
        onGeometryAnimationFrame: ee,
        onLostDragPointerCapture: k,
        onOpen: j,
        onRemoveAppshots: M,
        onStartVoice: re,
        onSubmit: F,
        onToggleActivity: ie,
        onVoiceSelectionChange: I,
        presentedComposerHeight: ae,
        presentedComposerTop: U,
        presentedExpansion: W,
        ...H
      } = e),
      (t[0] = e),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = s),
      (t[5] = c),
      (t[6] = d),
      (t[7] = f),
      (t[8] = p),
      (t[9] = m),
      (t[10] = h),
      (t[11] = _),
      (t[12] = v),
      (t[13] = y),
      (t[14] = x),
      (t[15] = S),
      (t[16] = C),
      (t[17] = w),
      (t[18] = T),
      (t[19] = E),
      (t[20] = D),
      (t[21] = O),
      (t[22] = ee),
      (t[23] = k),
      (t[24] = A),
      (t[25] = j),
      (t[26] = M),
      (t[27] = N),
      (t[28] = P),
      (t[29] = re),
      (t[30] = F),
      (t[31] = ie),
      (t[32] = I),
      (t[33] = L),
      (t[34] = R),
      (t[35] = B),
      (t[36] = H),
      (t[37] = ae),
      (t[38] = U),
      (t[39] = W),
      (t[40] = G),
      (t[41] = K),
      (t[42] = oe),
      (t[43] = se),
      (t[44] = ce),
      (t[45] = le),
      (t[46] = q),
      (t[47] = J),
      (t[48] = ue),
      (t[49] = de),
      (t[50] = fe),
      (t[51] = pe),
      (t[52] = Y),
      (t[53] = me),
      (t[54] = he),
      (t[55] = ge),
      (t[56] = _e),
      (t[57] = ve));
  let be = K === void 0 || K,
    xe = q !== void 0 && q,
    Se = J === void 0 || J,
    Ce = ue !== void 0 && ue,
    we = de !== void 0 && de,
    Te = fe === void 0 || fe,
    Ee = pe !== void 0 && pe,
    Oe = Y !== void 0 && Y,
    ke = me !== void 0 && me,
    Ae = oe !== void 0 && oe,
    je = se !== void 0 && se,
    Pe = ce === void 0 ? o : ce,
    Fe = le === void 0 ? null : le,
    Ie = ze(g),
    Le = H.isOrbitMode === !0,
    Re = H.isOrbitAvatarInHeader === !0,
    Be = H.morphsOrbitTranscriptDown === !0,
    Ve = z(),
    We = Re && Be,
    Ge;
  t[58] === _e
    ? (Ge = t[59])
    : ((Ge = () => _e?.get() ?? 1), (t[58] = _e), (t[59] = Ge));
  let Ke = X(Ge),
    qe;
  t[60] === Ke
    ? (qe = t[61])
    : ((qe = (e) => Ke.on(`change`, e)), (t[60] = Ke), (t[61] = qe));
  let Je = qe,
    Ye;
  t[62] === Ke
    ? (Ye = t[63])
    : ((Ye = () => Ke.get() <= 0), (t[62] = Ke), (t[63] = Ye));
  let Xe = Ye,
    Z = (0, $a.useSyncExternalStore)(Je, Xe, Xe),
    Ze = nt(ht),
    Qe = nt(Mn),
    $e = Ze && !Qe,
    et = nt(Rn) && Se && !je,
    tt = nt(zn),
    rt = et && (!Le || tt),
    it = (0, $a.useRef)(null),
    at = (0, $a.useRef)(null),
    st = (0, $a.useRef)(null),
    ct = (0, $a.useRef)(null),
    Q = f ?? ct,
    dt;
  t[64] === d
    ? (dt = t[65])
    : ((dt = () => {
        let e = ut(d, {
          defaultTextKind: `prompt`,
          enableCodeBlocks: !1,
          enableRichText: !1,
          enableSelectedTextLinks: !1,
          enableSkillMentions: !0,
          enableSlashCommands: !1,
          enterBehavior: `enter`,
        });
        return (
          (e.view.dom.dataset.avatarOverlayCompositionAutofocus = `true`),
          e
        );
      }),
      (t[64] = d),
      (t[65] = dt));
  let [pt] = (0, $a.useState)(dt),
    mt;
  (t[66] === pt
    ? (mt = t[67])
    : ((mt = () => {
        pt.view.isDestroyed || pt.destroy();
      }),
      (t[66] = pt),
      (t[67] = mt)),
    nn(mt, pt));
  let [gt, _t] = (0, $a.useState)(0),
    vt = B != null,
    [yt, bt] = (0, $a.useState)(null),
    [xt, St] = (0, $a.useState)(0),
    Ct = (0, $a.useRef)(null),
    wt;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wt = { distance: 0, startedAt: 0, lastAt: 0, triggered: !1 }),
      (t[68] = wt))
    : (wt = t[68]);
  let Tt = (0, $a.useRef)(wt),
    Et = (0, $a.useRef)(!1),
    Dt = (0, $a.useRef)(!1),
    Ot = (0, $a.useRef)(!1),
    At = De(),
    jt = Le,
    Mt = nt(Br),
    Nt = !jt && R?.phase === `starting`,
    Ft = jt ? Mt !== `inactive` : R != null && R.phase !== `inactive`,
    It = !!i?.length || Ee || p != null,
    Lt = r !== void 0,
    Rt = !!i?.length || p != null || (Ee && Lt),
    zt = xe && Ee && !Lt,
    Bt = Mt === `starting`,
    Vt = L != null,
    Ht = Te && !zt,
    Ut = Ft && !Nt,
    Wt,
    Gt,
    Kt,
    qt,
    Jt;
  if (
    t[69] !== we ||
    t[70] !== d ||
    t[71] !== xt ||
    t[72] !== rt ||
    t[73] !== et ||
    t[74] !== h ||
    t[75] !== Rt ||
    t[76] !== vt ||
    t[77] !== $e ||
    t[78] !== It ||
    t[79] !== ke ||
    t[80] !== Re ||
    t[81] !== Le ||
    t[82] !== v ||
    t[83] !== gt ||
    t[84] !== Pe ||
    t[85] !== Bt ||
    t[86] !== Vt ||
    t[87] !== Ht ||
    t[88] !== Ut
  ) {
    let e = {
      isOrbitMode: Le,
      isOrbitAvatarInHeader: Re,
      hasUnreadOrbit: rt,
      isOrbitCallStarting: Bt,
      draft: d,
      defersOrbMergeUntilTyping: we,
      hasSelectedOrb: $e,
      hasMessageNotification: et,
      editorExtraHeight: xt,
      hasReply: vt,
      replyHeight: gt,
      hasAppshots: Rt,
      hasPetAccessory: Vt,
      hasNotifications: h,
      isEditorActive: ke,
      isExpanded: Ht,
      isVoiceActive: Ut,
      layout: v,
      stashAppearance: Pe,
    };
    qt = Si(e);
    let n =
        It && !Rt
          ? {
              ...e,
              hasAppshots: !0,
              isExpanded: !0,
              isOrbitAvatarInHeader: Le && $e,
            }
          : e,
      r = Si(n);
    if (
      (({ left: Kt } = qt.bar),
      ({ target: Jt, hasDetachedActivity: Gt } = qt),
      (Wt = xi(r)),
      Le && $e && It)
    ) {
      let e = Ea(n);
      ((Wt.left = e.composerLeft), (Wt.top = e.composerTop));
    }
    ((t[69] = we),
      (t[70] = d),
      (t[71] = xt),
      (t[72] = rt),
      (t[73] = et),
      (t[74] = h),
      (t[75] = Rt),
      (t[76] = vt),
      (t[77] = $e),
      (t[78] = It),
      (t[79] = ke),
      (t[80] = Re),
      (t[81] = Le),
      (t[82] = v),
      (t[83] = gt),
      (t[84] = Pe),
      (t[85] = Bt),
      (t[86] = Vt),
      (t[87] = Ht),
      (t[88] = Ut),
      (t[89] = Wt),
      (t[90] = Gt),
      (t[91] = Kt),
      (t[92] = qt),
      (t[93] = Jt));
  } else ((Wt = t[89]), (Gt = t[90]), (Kt = t[91]), (qt = t[92]), (Jt = t[93]));
  let Yt;
  t[94] !== h || t[95] !== v || t[96] !== L
    ? ((Yt = Ne(v, te(h), L != null)),
      (t[94] = h),
      (t[95] = v),
      (t[96] = L),
      (t[97] = Yt))
    : (Yt = t[97]);
  let Xt = Yt,
    Zt = R?.petControlsAppearance ?? u,
    Qt = je ? y?.nativeTint : void 0,
    $t = qt.state === `stashed`,
    en =
      v.quickChat?.stashedEdge ??
      v.quickChat?.nearestStashEdge ??
      (v.placement.endsWith(`start`) ? `left` : `right`),
    tn =
      v.visibleBounds.left -
      Kt +
      (en === `left`
        ? -Pe.width - Pe.offsetX
        : v.visibleBounds.width + Pe.offsetX),
    rn = Jt.composerTop + (Jt.composerHeight - Pe.height) / 2 + Pe.offsetY,
    an;
  t[98] !== Pe.height || t[99] !== Pe.width || t[100] !== tn || t[101] !== rn
    ? ((an = { left: tn, top: rn, width: Pe.width, height: Pe.height }),
      (t[98] = Pe.height),
      (t[99] = Pe.width),
      (t[100] = tn),
      (t[101] = rn),
      (t[102] = an))
    : (an = t[102]);
  let on = an,
    sn = d.length > 0,
    cn = qt.state === `composing`,
    ln = $e && (cn || qt.state === `expanded`),
    un;
  t[103] !== tt || t[104] !== Le || t[105] !== ln
    ? ((un = `detached`),
      Le && !tt && (un = ln ? `standalone` : `bar`),
      (t[103] = tt),
      (t[104] = Le),
      (t[105] = ln),
      (t[106] = un))
    : (un = t[106]);
  let dn = qt.state === `voice`,
    fn = qt.state === `expanded` || cn,
    pn = fn && (cn || ke),
    mn = Oe && !sn && !fn,
    hn;
  t[107] !== Q.current || t[108] !== O || t[109] !== I
    ? ((hn = () => {
        ((Et.current = !1), I?.(!1), Q.current?.blur(), O?.(null));
      }),
      (t[107] = Q.current),
      (t[108] = O),
      (t[109] = I),
      (t[110] = hn))
    : (hn = t[110]);
  let _n = hn,
    bn;
  t[111] !== _n || t[112] !== re
    ? ((bn = () => {
        (_n(), re?.());
      }),
      (t[111] = _n),
      (t[112] = re),
      (t[113] = bn))
    : (bn = t[113]);
  let xn = bn,
    Sn;
  t[114] !== _ || t[115] !== F || t[116] !== B
    ? ((Sn = (e) => {
        let t = e.trim().length > 0;
        if ((_ || Et.current) && !t) {
          it.current?.click();
          return;
        }
        if (!t) return;
        let n = at.current,
          r = n?.getBoundingClientRect();
        if (n == null || r == null || r.width <= 0 || r.height <= 0) {
          F?.(e, void 0, B ?? void 0);
          return;
        }
        let i = n.querySelector(`[contenteditable="true"]`),
          a = i?.getBoundingClientRect();
        F?.(
          e,
          {
            left: window.screenX + r.left,
            top: window.screenY + r.top,
            width: r.width,
            height: r.height,
            zoom: r.width / n.offsetWidth,
            textOffsetX: a == null ? void 0 : a.left - r.left,
            textOffsetY: a == null ? void 0 : a.top - r.top,
            textFontWeight:
              i == null ? void 0 : Number(getComputedStyle(i).fontWeight),
            appshots: Array.from(
              n.querySelectorAll(
                `[data-avatar-overlay-quick-chat-appshot] img`,
              ),
              (e) => {
                let t = e.getBoundingClientRect();
                return {
                  src: e.currentSrc,
                  className: e.className,
                  left: t.left - r.left,
                  top: t.top - r.top,
                  width: t.width,
                  height: t.height,
                };
              },
            ),
          },
          B ?? void 0,
        );
      }),
      (t[114] = _),
      (t[115] = F),
      (t[116] = B),
      (t[117] = Sn))
    : (Sn = t[117]);
  let Cn = Sn,
    wn;
  t[118] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wn = () => {
        Ot.current = !1;
        let e = document.activeElement;
        e instanceof HTMLButtonElement && Ct.current?.contains(e) && e.blur();
      }),
      (t[118] = wn))
    : (wn = t[118]);
  let Tn = (0, $a.useEffectEvent)(wn),
    En;
  t[119] === Tn
    ? (En = t[120])
    : ((En = () => (
        window.addEventListener(`blur`, Tn),
        () => {
          (window.removeEventListener(`blur`, Tn), Tn());
        }
      )),
      (t[119] = Tn),
      (t[120] = En));
  let Dn;
  (t[121] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Dn = []), (t[121] = Dn))
    : (Dn = t[121]),
    (0, $a.useEffect)(En, Dn));
  let On;
  t[122] !== Ce ||
  t[123] !== $t ||
  t[124] !== v.quickChat?.nearestStashEdge ||
  t[125] !== O ||
  t[126] !== L ||
  t[127] !== en
    ? ((On = (e) => {
        let t =
          e.target instanceof Element
            ? e.target.closest(`[data-composer-attachments-scroll-container]`)
            : null;
        if (t != null && t.scrollWidth > t.clientWidth) return;
        let r = n.avatarOverlay;
        if (
          r == null ||
          !Ce ||
          L != null ||
          e.ctrlKey ||
          e.deltaMode !== WheelEvent.DOM_DELTA_PIXEL ||
          Math.abs(e.deltaX) < Math.abs(e.deltaY) * 2 ||
          e.deltaX === 0
        )
          return;
        e.preventDefault();
        let i = performance.now(),
          a = Tt.current;
        if (
          ((i - a.lastAt > 180 ||
            (!a.triggered &&
              (i - a.startedAt > 220 ||
                Math.sign(a.distance) !== Math.sign(e.deltaX)))) &&
            ((a = { distance: 0, startedAt: i, lastAt: i, triggered: !1 }),
            (Tt.current = a)),
          (a.lastAt = i),
          (a.distance += e.deltaX),
          !a.triggered && Math.abs(a.distance) >= 80)
        ) {
          a.triggered = !0;
          let e = a.distance > 0 ? `left` : `right`;
          if ($t) {
            e !== en && r.setQuickChatStashed(null);
            return;
          }
          let t = v.quickChat?.nearestStashEdge;
          if (t != null && e !== t) return;
          (O?.(null, !0), r.setQuickChatStashed(e));
        }
      }),
      (t[122] = Ce),
      (t[123] = $t),
      (t[124] = v.quickChat?.nearestStashEdge),
      (t[125] = O),
      (t[126] = L),
      (t[127] = en),
      (t[128] = On))
    : (On = t[128]);
  let kn = (0, $a.useEffectEvent)(On),
    An;
  t[129] === kn
    ? (An = t[130])
    : ((An = () => {
        let e = Ct.current;
        if (e != null)
          return (
            e.addEventListener(`wheel`, kn, { passive: !1 }),
            () => e.removeEventListener(`wheel`, kn)
          );
      }),
      (t[129] = kn),
      (t[130] = An));
  let jn;
  (t[131] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((jn = []), (t[131] = jn))
    : (jn = t[131]),
    (0, $a.useEffect)(An, jn));
  let Nn = Le && $e,
    Pn;
  t[132] === Nn
    ? (Pn = t[133])
    : ((Pn = { isOrbitTranscript: Nn }), (t[132] = Nn), (t[133] = Pn));
  let Fn = xe && Ee && Lt,
    In = typeof y?.content == `number` ? String(y.content).length : 1,
    Ln = !!At,
    Bn;
  t[134] !== Wt.left ||
  t[135] !== Wt.top ||
  t[136] !== i ||
  t[137] !== a ||
  t[138] !== Se ||
  t[139] !== s ||
  t[140] !== c ||
  t[141] !== _n ||
  t[142] !== Xt ||
  t[143] !== pt ||
  t[144] !== we ||
  t[145] !== d ||
  t[146] !== xt ||
  t[147] !== Q ||
  t[148] !== We ||
  t[149] !== p ||
  t[150] !== Ae ||
  t[151] !== m ||
  t[152] !== Gt ||
  t[153] !== rt ||
  t[154] !== sn ||
  t[155] !== et ||
  t[156] !== h ||
  t[157] !== vt ||
  t[158] !== $e ||
  t[159] !== It ||
  t[160] !== mn ||
  t[161] !== Ve ||
  t[162] !== Ee ||
  t[163] !== cn ||
  t[164] !== ke ||
  t[165] !== Te ||
  t[166] !== je ||
  t[167] !== Re ||
  t[168] !== Le ||
  t[169] !== Oe ||
  t[170] !== $t ||
  t[171] !== Z ||
  t[172] !== Ft ||
  t[173] !== _ ||
  t[174] !== Nt ||
  t[175] !== v ||
  t[176] !== yt ||
  t[177] !== Qt ||
  t[178] !== Be ||
  t[179] !== un ||
  t[180] !== y ||
  t[181] !== x ||
  t[182] !== S ||
  t[183] !== C ||
  t[184] !== w ||
  t[185] !== T ||
  t[186] !== E ||
  t[187] !== D ||
  t[188] !== O ||
  t[189] !== ee ||
  t[190] !== k ||
  t[191] !== A ||
  t[192] !== j ||
  t[193] !== M ||
  t[194] !== N ||
  t[195] !== P ||
  t[196] !== ie ||
  t[197] !== I ||
  t[198] !== Mt ||
  t[199] !== L ||
  t[200] !== At ||
  t[201] !== qt.bar ||
  t[202] !== qt.growsUp ||
  t[203] !== qt.notificationLeadingControlsWidth ||
  t[204] !== qt.state ||
  t[205] !== R ||
  t[206] !== gt ||
  t[207] !== B ||
  t[208] !== Ie ||
  t[209] !== dn ||
  t[210] !== pn ||
  t[211] !== fn ||
  t[212] !== ln ||
  t[213] !== xn ||
  t[214] !== Pe ||
  t[215] !== en ||
  t[216] !== on ||
  t[217] !== G ||
  t[218] !== Cn ||
  t[219] !== Jt.badgeLeft ||
  t[220] !== Jt.composerHeight ||
  t[221] !== Jt.composerLeft ||
  t[222] !== Jt.composerTop ||
  t[223] !== Jt.composerWidth ||
  t[224] !== Fe ||
  t[225] !== he ||
  t[226] !== ge ||
  t[227] !== Ke ||
  t[228] !== ve ||
  t[229] !== jt
    ? ((Bn = (e) => {
        let {
            group: t,
            stashedAttentionStyle: r,
            presentedComposerLeft: o,
            presentedComposerWidth: u,
            presentedComposerHeight: f,
            presentedComposerTop: g,
            presentedComposerEdgeBleed: te,
            presentedControlsTop: re,
            presentedForegroundOpacity: F,
            presentedRestoreOpacity: z,
            presentedVoiceLeft: H,
            presentedVoiceWidth: ae,
            presentedAudioControlWidth: U,
            presentedAudioControlOpacity: W,
            presentedBadgeLeft: K,
            presentedBadgeOpacity: oe,
            presentedBadgeEntranceScale: se,
            presentedOrbScale: ce,
            presentedCompactProgress: le,
            presentedInputOpacity: q,
            presentedOrbIconOpacity: J,
            presentedBadgeIconOpacity: ue,
            presentedBadgeDividerOpacity: de,
            presentedOrbIconFilter: fe,
            presentedBadgePointerEvents: pe,
          } = e,
          Y = (e) => {
            if (p == null && e.length === i?.length && !Ee) {
              let { target: e } = Si({
                isOrbitMode: Le,
                hasUnreadOrbit: rt,
                isOrbitCallStarting: Mt === `starting`,
                draft: d,
                defersOrbMergeUntilTyping: we,
                hasSelectedOrb: $e,
                hasMessageNotification: et,
                editorExtraHeight: xt,
                hasReply: vt,
                replyHeight: gt,
                hasNotifications: h,
                hasPetAccessory: L != null,
                isEditorActive: ke,
                isExpanded: Te,
                isVoiceActive: Ft && !Nt,
                layout: v,
                stashAppearance: Pe,
              });
              (f.jump(e.composerHeight), g.jump(e.composerTop));
            }
            M?.(e);
          };
        return (0, $.jsxs)($.Fragment, {
          children: [
            L,
            L != null && Se
              ? (0, $.jsx)(`div`, {
                  "aria-hidden": `true`,
                  className: `pointer-events-none absolute`,
                  "data-avatar-overlay-proximity-region": `quick-chat`,
                  style: Xt,
                })
              : null,
            (0, $.jsxs)(V.div, {
              ref: (e) => {
                ((Ct.current = e), A?.(e));
              },
              ...t,
              className: b(
                `absolute z-20 h-10`,
                gi.controls,
                !Gt && !We && gi.barMaterial,
                !Se && `invisible`,
              ),
              "aria-hidden": je || !Se || void 0,
              inert: je || !Se,
              "data-quick-chat-presentation": je ? `minimized` : qt.state,
              "data-quick-chat-glass-group": `true`,
              "data-quick-chat-typing": cn || void 0,
              initial: !1,
              role: `group`,
              onBlurCapture: (e) => {
                let t = Ot.current;
                ((Ot.current = !1),
                  !(
                    Q.current?.isFilePickerOpen() ||
                    (e.relatedTarget instanceof Node &&
                      e.currentTarget.contains(e.relatedTarget)) ||
                    (e.relatedTarget instanceof Element &&
                      e.relatedTarget.closest(
                        `[data-avatar-overlay-orbit-transcript]`,
                      ) != null) ||
                    (e.relatedTarget == null && t)
                  ) &&
                    (O?.(null, Dt.current),
                    (Dt.current = !1),
                    (Et.current = !1),
                    I?.(!1)));
              },
              onFocusCapture: (e) => {
                !$t &&
                  fn &&
                  !e.target.hasAttribute(`data-quick-chat-return-to-voice`) &&
                  O?.(
                    e.target instanceof HTMLElement &&
                      e.target.dataset.avatarOverlayCompositionAutofocus ===
                        `true`
                      ? `editor`
                      : `controls`,
                  );
              },
              onKeyDownCapture: (e) => {
                if (
                  e.target instanceof Node &&
                  at.current?.contains(e.target) &&
                  Rr(Ie, e.nativeEvent)
                ) {
                  (e.preventDefault(), e.stopPropagation());
                  return;
                }
                if (
                  ((Ot.current =
                    e.key === `Tab` && !e.altKey && !e.ctrlKey && !e.metaKey),
                  !(
                    e.key !== `Escape` ||
                    e.defaultPrevented ||
                    e.nativeEvent.isComposing ||
                    Q.current?.prepareEscape() === !1
                  ))
                ) {
                  if ((e.preventDefault(), vt && N != null)) {
                    (N(), Q.current?.focus());
                    return;
                  }
                  (d.trim().length === 0 &&
                    !Ee &&
                    i?.length &&
                    M != null &&
                    Y(i),
                    (Dt.current = !0),
                    e.target instanceof HTMLElement && e.target.blur());
                }
              },
              onKeyUpCapture: () => {
                Ot.current = !1;
              },
              onPointerDownCapture: () => {
                Ot.current = !1;
              },
              onKeyDown: (e) => {
                if (
                  !e.defaultPrevented &&
                  (e.key === `ArrowLeft` || e.key === `ArrowRight`) &&
                  e.target instanceof HTMLButtonElement &&
                  e.target.hasAttribute(`data-quick-chat-control`)
                ) {
                  let t = Array.from(
                      e.currentTarget.querySelectorAll(
                        `[data-avatar-overlay-composition-autofocus], button[data-quick-chat-control]`,
                      ),
                    )
                      .filter(Za)
                      .sort(Xa),
                    n =
                      t[
                        t.indexOf(e.target) + (e.key === `ArrowRight` ? 1 : -1)
                      ];
                  if (n != null) {
                    e.preventDefault();
                    let t = fn && n === it.current;
                    ((Et.current = t),
                      I?.(t),
                      n.dataset.avatarOverlayCompositionAutofocus === `true`
                        ? Q.current?.focus()
                        : n.focus());
                  }
                }
              },
              onUpdate: () => {
                (ee?.(), Me.postRender(() => Q.current?.updateCaretPoint()));
              },
              children: [
                (0, $.jsxs)(`div`, {
                  className: b(`absolute inset-0`, Gt && gi.barMaterial),
                  children: [
                    (0, $.jsx)(Jn, {
                      "aria-hidden": `true`,
                      className: `pointer-events-none absolute`,
                      hidden: !$t,
                      nativeSurfaceId: `quick-chat-stash-extension`,
                      style: on,
                      variant: `quick-chat-stash-extension`,
                    }),
                    $t && G != null
                      ? (0, $.jsx)(V.div, {
                          className: `absolute z-30`,
                          style: r,
                          children: G,
                        })
                      : null,
                    v.quickChat?.hasOrbPicker && ln && !Re && !je && Se
                      ? (0, $.jsx)(V.div, {
                          className: `absolute top-0 z-10 flex h-10 w-8 items-center justify-center`,
                          "data-avatar-overlay-hit-region": `selected-orb`,
                          style: {
                            left: `calc(var(--quick-chat-composer-left) * 1px - 40px)`,
                            top: re,
                            scale: ce,
                            opacity: F,
                          },
                          onLostPointerCapture: k,
                          onPointerCancel: C,
                          onPointerDown: w,
                          onPointerMove: T,
                          onPointerUp: E,
                          children: (0, $.jsx)(`button`, {
                            "aria-label": Ve.formatMessage({
                              id: `avatarOverlay.quickChat.closeTranscript`,
                              defaultMessage: `Close transcript`,
                              description: `Accessible label for the selected dot button that collapses Mini and closes its conversation transcript`,
                            }),
                            className: `flex size-full cursor-interaction items-center justify-center select-none focus-visible:outline-none`,
                            type: `button`,
                            onClick: () => {
                              (Q.current?.blur(), O?.(null, !0));
                            },
                            children: (0, $.jsx)(Di, { artworkSize: 32 }),
                          }),
                        })
                      : null,
                    (0, $.jsxs)(
                      V.form,
                      {
                        ref: (e) => (
                          (at.current = e),
                          () => {
                            if (!We && ge != null) {
                              let t = e
                                ?.querySelector(
                                  `[data-avatar-overlay-native-surface-id="composer"]`,
                                )
                                ?.getBoundingClientRect();
                              t != null &&
                                (ge.current = {
                                  left: t.left + window.screenX,
                                  top: t.top + window.screenY,
                                  width: t.width,
                                  height: t.height,
                                });
                            }
                            ((at.current = null),
                              n.avatarOverlay?.setQuickChatComposerFocused(!1));
                          }
                        ),
                        className: `absolute top-0 left-0 min-w-0 cursor-grab active:cursor-grabbing`,
                        "aria-hidden": Z || void 0,
                        inert: Z,
                        style: {
                          left: We ? Jt.composerLeft : o,
                          top: We ? Jt.composerTop : g,
                          width: We ? Jt.composerWidth : u,
                        },
                        onDragOverCapture: (e) => {
                          m != null && Pt(e.dataTransfer) && e.preventDefault();
                        },
                        onDropCapture: (e) => {
                          if (m == null) return;
                          let { imageFiles: t, otherFiles: n } = ft(
                            e.dataTransfer,
                          );
                          if (t.length === 0 && n.length === 0) return;
                          (e.preventDefault(), e.stopPropagation());
                          let r = m(),
                            i = t.length === 0 || r.addImages(t, `drop`);
                          n.length > 0 &&
                            i &&
                            r.addFileMentionsFromFiles(n, e.dataTransfer);
                        },
                        onLostPointerCapture: k,
                        onFocusCapture: Ya,
                        onBlurCapture: Ja,
                        onPointerCancel: C,
                        onPointerDown: w,
                        onPointerMove: T,
                        onPointerUp: E,
                        onSubmit: (e) => {
                          (e.preventDefault(), Q.current?.submit());
                        },
                        children: [
                          (0, $.jsx)(`div`, {
                            ref: bt,
                            className: `contents no-drag`,
                            onPointerDown: qa,
                            children: (0, $.jsx)(`div`, {
                              className: `absolute bottom-full left-0 w-full`,
                              "data-above-composer-portal": !0,
                            }),
                          }),
                          (0, $.jsxs)(to, {
                            avatarRef: st,
                            avatarOrigin: he,
                            origin: ve,
                            morphFromName: Be && !We,
                            className: b(
                              `relative w-full overflow-clip`,
                              gn.nativeTint,
                            ),
                            "data-avatar-overlay-native-tint": Qt,
                            "data-avatar-overlay-quick-chat-target-left":
                              Wt.left,
                            "data-avatar-overlay-quick-chat-target-top": Wt.top,
                            "data-avatar-overlay-quick-chat-actions":
                              pn || void 0,
                            "data-avatar-overlay-quick-chat-icon-only":
                              dn || void 0,
                            "data-avatar-overlay-quick-chat-collapsed":
                              qt.state === `collapsed` || void 0,
                            "data-avatar-overlay-hit-region": `notification-composer`,
                            nativeSurfaceId: `composer`,
                            style: { opacity: Ke },
                            variant: $t ? `quick-chat-stash` : `quick-chat`,
                            children: [
                              (0, $.jsxs)(V.div, {
                                "aria-hidden": $t || void 0,
                                className: b(
                                  `flex min-w-0 flex-1`,
                                  $t
                                    ? `items-center`
                                    : `h-full flex-col items-stretch`,
                                ),
                                inert: $t,
                                style: {
                                  opacity: F,
                                  visibility:
                                    Oe && !sn && !It && !vt ? `hidden` : void 0,
                                },
                                children: [
                                  (0, $.jsx)(l, {
                                    custom: Oe,
                                    initial: !1,
                                    children: It
                                      ? (0, $.jsxs)(
                                          V.div,
                                          {
                                            "data-composer-attachments-scroll-container":
                                              !0,
                                            animate: { opacity: 1 },
                                            className: b(
                                              `hide-scrollbar absolute top-0 right-0 left-0 box-content flex h-18 min-w-0 items-start gap-2 overflow-x-auto overflow-y-hidden`,
                                              vn.QuickChatAttachmentRow,
                                            ),
                                            exit: `exit`,
                                            initial: !1,
                                            variants: {
                                              exit: (e) => ({
                                                opacity: 0,
                                                pointerEvents: `none`,
                                                transition:
                                                  e || At
                                                    ? { duration: 0 }
                                                    : yn,
                                              }),
                                            },
                                            transition: At
                                              ? { duration: 0 }
                                              : yn,
                                            children: [
                                              p,
                                              i?.map((e) => {
                                                let t = e
                                                    .transitionSnapshotDataUrl
                                                    ?.length
                                                    ? e.transitionSnapshotDataUrl
                                                    : null,
                                                  n =
                                                    t ??
                                                    e.imageDataUrl ??
                                                    e.imagePath;
                                                return (0, $.jsxs)(
                                                  `span`,
                                                  {
                                                    className: `group/appshot relative h-18 w-24 shrink-0`,
                                                    "data-avatar-overlay-quick-chat-appshot":
                                                      !0,
                                                    children: [
                                                      n == null
                                                        ? null
                                                        : (0, $.jsx)(`img`, {
                                                            alt: e.appName,
                                                            className: b(
                                                              `size-full object-contain`,
                                                              t == null &&
                                                                `composer-attachment-surface rounded-lg border border-strong`,
                                                            ),
                                                            draggable: !1,
                                                            src: n,
                                                          }),
                                                      M && !Ee
                                                        ? (0, $.jsx)(ot, {
                                                            className: `pointer-events-none top-1 right-1 opacity-0 group-hover/appshot:pointer-events-auto group-hover/appshot:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100`,
                                                            ariaLabel:
                                                              Ve.formatMessage(
                                                                {
                                                                  id: `appshotAttachment.removeAriaLabel`,
                                                                  defaultMessage: `Remove {title}`,
                                                                  description: `Aria label for the remove appshot attachment button`,
                                                                },
                                                                {
                                                                  title:
                                                                    e.appName,
                                                                },
                                                              ),
                                                            onRemove: () =>
                                                              Y([e]),
                                                          })
                                                        : null,
                                                    ],
                                                  },
                                                  `${e.bundleIdentifier}-${e.imageName ?? n}`,
                                                );
                                              }),
                                              Ee
                                                ? (0, $.jsx)(`span`, {
                                                    "aria-hidden": `true`,
                                                    className: `pointer-events-none invisible h-18 w-24 shrink-0 rounded-lg`,
                                                    "data-avatar-overlay-quick-chat-appshot-destination":
                                                      !0,
                                                  })
                                                : null,
                                            ],
                                          },
                                          `appshots`,
                                        )
                                      : null,
                                  }),
                                  B == null
                                    ? null
                                    : (0, $.jsx)(`div`, {
                                        ref: (e) => {
                                          if (e != null)
                                            return kt({
                                              axis: `height`,
                                              target: e,
                                              onChange: (e) => {
                                                let { height: t } = e;
                                                (_t(t), P?.(t));
                                              },
                                            });
                                        },
                                        className: `mt-auto min-w-0 shrink-0 pb-2`,
                                        onPointerDown: Ka,
                                        children: (0, $.jsx)(ir, {
                                          reply: B,
                                          onRemove:
                                            N == null
                                              ? void 0
                                              : () => {
                                                  (N(), Q.current?.focus());
                                                },
                                        }),
                                      }),
                                  (0, $.jsxs)(`div`, {
                                    className: b(
                                      `relative flex w-full min-w-0 items-center`,
                                      !$t && cn && `mt-auto min-h-6 shrink-0`,
                                      !$t &&
                                        !pn &&
                                        (It
                                          ? `mt-auto mb-1 min-h-5 shrink-0 translate-y-px`
                                          : `my-auto min-h-5 shrink-0`),
                                      dn ? `justify-center` : `gap-2`,
                                    ),
                                    children: [
                                      fn
                                        ? null
                                        : (0, $.jsx)(`button`, {
                                            "aria-label": Ve.formatMessage(
                                              eo.startNewChat,
                                            ),
                                            className: `flex shrink-0 cursor-interaction items-center justify-center text-default`,
                                            "data-quick-chat-control": dn
                                              ? `surface`
                                              : ``,
                                            type: `button`,
                                            onClick: () => {
                                              (j?.(),
                                                O?.(`editor`),
                                                Q.current?.focus());
                                            },
                                            children: (0, $.jsx)(vr, {
                                              ref: st,
                                              className: mn
                                                ? `invisible`
                                                : void 0,
                                              origin: he,
                                              placement: `bar`,
                                              animatesFromBar: Be,
                                              children: v.quickChat
                                                ?.hasOrbPicker
                                                ? (0, $.jsx)(Di, {})
                                                : (0, $.jsx)(ne, {}),
                                            }),
                                          }),
                                      (0, $.jsx)(V.span, {
                                        "aria-hidden": `true`,
                                        className: b(
                                          `pointer-events-none absolute h-5 w-px bg-border`,
                                          gi.quickChatCompactFirstDivider,
                                        ),
                                        "data-quick-chat-divider": `compact`,
                                        style: {
                                          opacity: le,
                                          visibility: mn ? `hidden` : void 0,
                                        },
                                      }),
                                      h && !Gt
                                        ? (0, $.jsx)(V.span, {
                                            "aria-hidden": `true`,
                                            className: b(
                                              `pointer-events-none absolute h-5 w-px bg-border`,
                                              gi.quickChatCompactSecondDivider,
                                            ),
                                            "data-quick-chat-divider": `badge`,
                                            style: {
                                              opacity: de,
                                              visibility: mn
                                                ? `hidden`
                                                : void 0,
                                            },
                                          })
                                        : null,
                                      (0, $.jsx)(Hi, {
                                        ref: Q,
                                        autoFocus: ke && !Z,
                                        focusRequested: Ae,
                                        composerController: pt,
                                        getAttachmentActions: m,
                                        canStartVoice: s,
                                        draft: d,
                                        hidden: mn,
                                        isExpanded: fn,
                                        isSending: Oe,
                                        showsActions: pn,
                                        menuContainer: yt,
                                        menuPlacement: qt.growsUp
                                          ? `top`
                                          : `bottom`,
                                        opacity: q,
                                        threadTarget: Fe,
                                        onCaretPointChange: x,
                                        onDraftChange: S,
                                        onExtraHeightChange: (e) => {
                                          (St(e), D?.(e));
                                        },
                                        onRequestFocus: () => O?.(`editor`),
                                        onSubmit: Cn,
                                        onVoiceSelectionChange: (e) => {
                                          ((Et.current = e),
                                            I?.(e),
                                            e && it.current?.focus());
                                        },
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, $.jsxs)(V.button, {
                                "aria-label": Ve.formatMessage(eo.restore),
                                "aria-hidden": !$t || void 0,
                                className: `focus-visible:ring-primary-outline absolute inset-0 flex size-full cursor-interaction items-center justify-center text-default select-none focus-visible:ring-2 focus-visible:outline-none`,
                                "data-avatar-overlay-hit-region": `quick-chat-stash`,
                                inert: !$t,
                                style: {
                                  opacity: z,
                                  paddingLeft: en === `left` ? te : 0,
                                  paddingRight: en === `right` ? te : 0,
                                },
                                type: `button`,
                                onClick: Ga,
                                children: [
                                  Nt
                                    ? (0, $.jsx)(ta, { reduceMotion: !!At })
                                    : null,
                                  Ft && !Nt && R != null
                                    ? (0, $.jsx)(`span`, {
                                        className: `pointer-events-none relative size-5 shrink-0 overflow-hidden rounded-full`,
                                        children: (0, $.jsx)(lt, {
                                          glowEnabled: !1,
                                          placement: `center`,
                                          phase: R.phase,
                                          voiceActivity: R.activity,
                                        }),
                                      })
                                    : null,
                                  Ft
                                    ? null
                                    : (0, $.jsx)(ye, {
                                        className:
                                          en === `left`
                                            ? `-rotate-90`
                                            : `rotate-90`,
                                      }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      We ? `transcript-composer` : `bar-composer`,
                    ),
                    (0, $.jsx)(V.div, {
                      animate: { opacity: +!Re },
                      initial: !1,
                      transition:
                        Be && !Re && !At ? gr(!1, !0) : { duration: 0 },
                      "aria-hidden": cn || $t || Re || void 0,
                      className: b(`absolute top-0`, gi.orb, Re && `invisible`),
                      inert: cn || $t || Re,
                      style: { left: H, top: re, scale: ce, width: ae },
                      onLostPointerCapture: k,
                      onPointerCancel: C,
                      onPointerDown: w,
                      onPointerMove: T,
                      onPointerUp: E,
                      children: (0, $.jsx)(Jn, {
                        className: gn.nativeTint,
                        "data-avatar-overlay-quick-chat-resizable-background":
                          (!dn && !(jt && Mt !== `inactive`) && !$t) || void 0,
                        "data-avatar-overlay-hit-region": `realtime-voice`,
                        "data-avatar-overlay-native-tint": Qt,
                        nativeSurfaceId: `voice-controls`,
                        variant: `quick-chat-voice`,
                        children: (0, $.jsxs)(V.div, {
                          className: `size-full`,
                          style: { opacity: F },
                          children: [
                            Le &&
                              (0, $.jsx)(Cr, {
                                ref: it,
                                iconStyle: { filter: fe, opacity: J },
                                isSelected: _,
                                onActivate: _n,
                              }),
                            !jt &&
                              (Ft && !Nt && R != null
                                ? (0, $.jsx)(ga, {
                                    audioControlOpacity: W,
                                    audioControlWidth: U,
                                    reduceMotion: !!At,
                                    showsAudioControls: dn,
                                    voice: R,
                                    onReturnToVoiceControls: () => {
                                      (S?.(``),
                                        M?.(i ?? [], `voice-return`),
                                        N?.(),
                                        Q.current?.blur(),
                                        O?.(null));
                                    },
                                  })
                                : (0, $.jsx)(`button`, {
                                    ref: it,
                                    "aria-label": Ve.formatMessage(
                                      Nt ? eo.stopVoice : eo.startVoice,
                                    ),
                                    "aria-busy": Nt || void 0,
                                    "aria-pressed": _,
                                    className: `flex size-full cursor-interaction items-center justify-center rounded-full text-default`,
                                    "data-quick-chat-control": `surface`,
                                    disabled: Nt ? R?.onStop == null : !s,
                                    type: `button`,
                                    onClick: () => {
                                      if (Nt) {
                                        R?.onStop?.();
                                        return;
                                      }
                                      xn();
                                    },
                                    children: (0, $.jsx)(V.span, {
                                      className: `flex items-center justify-center`,
                                      style: { filter: fe, opacity: J },
                                      children: Nt
                                        ? (0, $.jsx)(ta, { reduceMotion: !!At })
                                        : (0, $.jsx)(He, {}),
                                    }),
                                  })),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
                h
                  ? (0, $.jsx)(V.div, {
                      "aria-hidden": (!Gt && cn) || $t || void 0,
                      className: b(
                        `absolute top-0`,
                        Gt ? gi.barMaterial : gi.orb,
                      ),
                      inert: (!Gt && cn) || $t,
                      style: {
                        left: Gt ? Jt.badgeLeft : K,
                        top:
                          Gt && !$t
                            ? Jt.composerTop + Jt.composerHeight - 40
                            : re,
                        opacity: Gt ? oe : void 0,
                        pointerEvents: pe,
                        scale: Gt && !$t ? se : ce,
                      },
                      onLostPointerCapture: k,
                      onPointerCancel: C,
                      onPointerDown: w,
                      onPointerMove: T,
                      onPointerUp: E,
                      children: (0, $.jsx)(Jn, {
                        className: gn.nativeTint,
                        "data-avatar-overlay-quick-chat-resizable-background":
                          (!Gt && !dn && !$t) || void 0,
                        "data-avatar-overlay-hit-region": `mascot-badge`,
                        "data-avatar-overlay-native-tint": cn ? void 0 : Qt,
                        nativeSurfaceId: `mascot-badge`,
                        variant: `quick-chat-orb`,
                        children: (0, $.jsx)(`button`, {
                          "aria-label":
                            y?.ariaLabel ??
                            Ve.formatMessage(
                              a ? eo.hideActivity : eo.showActivity,
                            ),
                          className: `flex size-full cursor-interaction items-center justify-center rounded-full text-default select-none`,
                          "data-quick-chat-control": `surface`,
                          type: `button`,
                          onClick: y?.onClick ?? ie,
                          children: (0, $.jsx)(V.span, {
                            "aria-hidden": `true`,
                            className: b(
                              `relative flex items-center justify-center text-[8px] font-medium tabular-nums`,
                              gi.activityBadgeContainer,
                            ),
                            style: { filter: Gt ? void 0 : fe, opacity: ue },
                            children:
                              a && !Gt
                                ? (0, $.jsx)(ye, {
                                    className: v.placement.startsWith(`top`)
                                      ? `translate-y-px rotate-180`
                                      : `-translate-y-px`,
                                  })
                                : (0, $.jsxs)($.Fragment, {
                                    children: [
                                      (0, $.jsx)(Ue, {
                                        className: b(
                                          `text-default`,
                                          gi.activityBell,
                                        ),
                                      }),
                                      y != null && !y.isIconOnly
                                        ? (0, $.jsx)(`span`, {
                                            className: b(
                                              `absolute top-0.75 -right-0.75 flex h-3 -translate-y-1/2 items-center justify-center rounded-full leading-none whitespace-nowrap text-white`,
                                              gn.nativeTint,
                                              gi.activityBadge,
                                            ),
                                            "data-avatar-overlay-native-tint":
                                              y.nativeTint,
                                            children: y.content,
                                          })
                                        : null,
                                    ],
                                  }),
                          }),
                        }),
                      }),
                    })
                  : null,
                Se && !je && !$t
                  ? (0, $.jsx)(Fi, {
                      onOpen: () => {
                        (I?.(!1), j?.(), O?.(`editor`), Q.current?.focus());
                      },
                      bar: qt.bar,
                      anchor: un,
                      leadingControlsWidth: qt.notificationLeadingControlsWidth,
                      placement:
                        !Le && (L != null || v.placement.startsWith(`bottom`))
                          ? `below`
                          : `above`,
                      workArea: v.quickChat?.workArea ?? v.visibleBounds,
                    })
                  : null,
                (0, $.jsx)(`div`, {
                  className: $t ? `invisible` : void 0,
                  inert: $t,
                  children: c,
                }),
              ],
            }),
          ],
        });
      }),
      (t[134] = Wt.left),
      (t[135] = Wt.top),
      (t[136] = i),
      (t[137] = a),
      (t[138] = Se),
      (t[139] = s),
      (t[140] = c),
      (t[141] = _n),
      (t[142] = Xt),
      (t[143] = pt),
      (t[144] = we),
      (t[145] = d),
      (t[146] = xt),
      (t[147] = Q),
      (t[148] = We),
      (t[149] = p),
      (t[150] = Ae),
      (t[151] = m),
      (t[152] = Gt),
      (t[153] = rt),
      (t[154] = sn),
      (t[155] = et),
      (t[156] = h),
      (t[157] = vt),
      (t[158] = $e),
      (t[159] = It),
      (t[160] = mn),
      (t[161] = Ve),
      (t[162] = Ee),
      (t[163] = cn),
      (t[164] = ke),
      (t[165] = Te),
      (t[166] = je),
      (t[167] = Re),
      (t[168] = Le),
      (t[169] = Oe),
      (t[170] = $t),
      (t[171] = Z),
      (t[172] = Ft),
      (t[173] = _),
      (t[174] = Nt),
      (t[175] = v),
      (t[176] = yt),
      (t[177] = Qt),
      (t[178] = Be),
      (t[179] = un),
      (t[180] = y),
      (t[181] = x),
      (t[182] = S),
      (t[183] = C),
      (t[184] = w),
      (t[185] = T),
      (t[186] = E),
      (t[187] = D),
      (t[188] = O),
      (t[189] = ee),
      (t[190] = k),
      (t[191] = A),
      (t[192] = j),
      (t[193] = M),
      (t[194] = N),
      (t[195] = P),
      (t[196] = ie),
      (t[197] = I),
      (t[198] = Mt),
      (t[199] = L),
      (t[200] = At),
      (t[201] = qt.bar),
      (t[202] = qt.growsUp),
      (t[203] = qt.notificationLeadingControlsWidth),
      (t[204] = qt.state),
      (t[205] = R),
      (t[206] = gt),
      (t[207] = B),
      (t[208] = Ie),
      (t[209] = dn),
      (t[210] = pn),
      (t[211] = fn),
      (t[212] = ln),
      (t[213] = xn),
      (t[214] = Pe),
      (t[215] = en),
      (t[216] = on),
      (t[217] = G),
      (t[218] = Cn),
      (t[219] = Jt.badgeLeft),
      (t[220] = Jt.composerHeight),
      (t[221] = Jt.composerLeft),
      (t[222] = Jt.composerTop),
      (t[223] = Jt.composerWidth),
      (t[224] = Fe),
      (t[225] = he),
      (t[226] = ge),
      (t[227] = Ke),
      (t[228] = ve),
      (t[229] = jt),
      (t[230] = Bn))
    : (Bn = t[230]);
  let Vn;
  return (
    t[231] !== be ||
    t[232] !== r ||
    t[233] !== Xt ||
    t[234] !== We ||
    t[235] !== Rt ||
    t[236] !== je ||
    t[237] !== Zt ||
    t[238] !== qt ||
    t[239] !== ae ||
    t[240] !== U ||
    t[241] !== W ||
    t[242] !== Pe ||
    t[243] !== en ||
    t[244] !== Pn ||
    t[245] !== Fn ||
    t[246] !== In ||
    t[247] !== Ln ||
    t[248] !== Bn
      ? ((Vn = (0, $.jsx)(Aa, {
          isTranscriptComposer: We,
          ...Pn,
          animatesPresentation: be,
          appshotCaptureResponse: r,
          usesAppshotHandoff: Fn,
          hasPresentedAppshot: Rt,
          isMinimized: je,
          presentation: qt,
          compact: Xt,
          petControlsAppearance: Zt,
          stashAppearance: Pe,
          stashEdge: en,
          activityBadgeDigits: In,
          prefersReducedMotion: Ln,
          presentedComposerHeight: ae,
          presentedComposerTop: U,
          presentedExpansion: W,
          children: Bn,
        })),
        (t[231] = be),
        (t[232] = r),
        (t[233] = Xt),
        (t[234] = We),
        (t[235] = Rt),
        (t[236] = je),
        (t[237] = Zt),
        (t[238] = qt),
        (t[239] = ae),
        (t[240] = U),
        (t[241] = W),
        (t[242] = Pe),
        (t[243] = en),
        (t[244] = Pn),
        (t[245] = Fn),
        (t[246] = In),
        (t[247] = Ln),
        (t[248] = Bn),
        (t[249] = Vn))
      : (Vn = t[249]),
    Vn
  );
}
function Ga() {
  n.avatarOverlay?.setQuickChatStashed(null);
}
function Ka(e) {
  return e.stopPropagation();
}
function qa(e) {
  return e.stopPropagation();
}
function Ja(e) {
  (e.relatedTarget instanceof Node &&
    e.currentTarget.contains(e.relatedTarget)) ||
    n.avatarOverlay?.setQuickChatComposerFocused(!1);
}
function Ya(e) {
  n.avatarOverlay?.setQuickChatComposerFocused(
    e.target instanceof Node && e.currentTarget.contains(e.target),
  );
}
function Xa(e, t) {
  return e.getBoundingClientRect().left - t.getBoundingClientRect().left;
}
function Za(e) {
  return (
    !e.matches(`:disabled`) && e.tabIndex >= 0 && e.closest(`[inert]`) == null
  );
}
var Qa, $a, $, eo, to;
function no() {
  return (no = e(() => {
    ((Qa = qe()),
      G(),
      N(),
      Ve(),
      tt(),
      Se(),
      je(),
      Ee(),
      Xe(),
      ($a = xe()),
      M(),
      hn(),
      Xt(),
      Rt(),
      Ze(),
      Ai(),
      zr(),
      zi(),
      Bn(),
      Nn(),
      Or(),
      Vr(),
      St(),
      on(),
      Ce(),
      w(),
      Nt(),
      er(),
      Zi(),
      ba(),
      yi(),
      yt(),
      Sr(),
      Ta(),
      ka(),
      sr(),
      Ei(),
      Ua(),
      _r(),
      ha(),
      fn(),
      _n(),
      _i(),
      ($ = Te()),
      (eo = c({
        restore: {
          id: `avatarOverlay.quickChatBar.restore`,
          defaultMessage: `Restore Quick Chat`,
          description: `Accessible label for the screen-edge tab that brings a stashed floating Quick Chat back onscreen`,
        },
        startNewChat: {
          id: `avatarOverlay.quickChatBar.startNewChat`,
          defaultMessage: `Start new chat`,
          description: `Placeholder and accessible label for the floating Quick Chat bar, shown alone or below a pet`,
        },
        startVoice: {
          id: `avatarOverlay.quickChatBar.startVoice`,
          defaultMessage: `Start voice chat`,
          description: `Accessible label for the voice control in the floating Quick Chat bar`,
        },
        stopVoice: {
          id: `avatarOverlay.stopRealtimeVoice`,
          defaultMessage: `Stop voice chat`,
          description: `Accessible label and tooltip for stopping realtime voice from the floating avatar`,
        },
        hideActivity: {
          id: `avatarOverlay.quickChatBar.hideActivity`,
          defaultMessage: `Hide activity`,
          description: `Accessible label for hiding activity beside the floating quick-chat bar`,
        },
        showActivity: {
          id: `avatarOverlay.quickChatBar.showActivity`,
          defaultMessage: `Show activity`,
          description: `Accessible label for showing activity beside the floating quick-chat bar`,
        },
      })),
      (to = V.create(xa)));
  }))();
}
export {
  Bn as $,
  Ir as A,
  ir as B,
  Vr as C,
  Nr as D,
  Lr as E,
  Sr as F,
  Jn as G,
  Wn as H,
  gr as I,
  qn as J,
  Kn as K,
  _r as L,
  Cr as M,
  Or as N,
  Pr as O,
  vr as P,
  Rn as Q,
  dr as R,
  ti as S,
  zr as T,
  Xn as U,
  sr as V,
  Yn as W,
  Hn as X,
  er as Y,
  Un as Z,
  Ur as _,
  Si as a,
  Gr as b,
  vi as c,
  _i as d,
  Mn as et,
  ri as f,
  Yr as g,
  Hr as h,
  ka as i,
  kr as j,
  Ar as k,
  yi as l,
  ai as m,
  no as n,
  An as nt,
  bi as o,
  ii as p,
  Gn as q,
  Ea as r,
  jn as rt,
  Ei as s,
  Wa as t,
  Nn as tt,
  gi as u,
  qr as v,
  Br as w,
  Kr as x,
  Wr as y,
  hr as z,
};
//# sourceMappingURL=controls-ac298e90a09b.js.map
