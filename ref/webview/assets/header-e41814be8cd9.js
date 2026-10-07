const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./aeon-appearance-picker-95829c39c3df.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./aeon-appearance-picker-30868b213f86.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./editor-placeholder-b954a25ec981.js",
      "./appearance-picker-button-47dcb5f57f2c.js",
      "./card-carousel-scroll-33171fac1dbf.js",
      "./chooser-state-8d3432e18f7e.js",
      "./use-avatar-options-9bafc55f700c.js",
      "./editor-lazy-ac493c1b214e.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  $x as n,
  B_ as r,
  Ctn as i,
  D$ as a,
  Dtn as o,
  E_t as s,
  Gx as c,
  HMt as l,
  Hcn as u,
  IT as d,
  Igt as f,
  JCt as p,
  L_ as m,
  ME as ee,
  Mb as h,
  Oin as g,
  Otn as _,
  P$ as v,
  PE as y,
  QT as b,
  Qcn as x,
  Qun as S,
  R_ as te,
  Rin as ne,
  Stn as re,
  TE as C,
  T_t as w,
  UT as T,
  Ucn as E,
  Ux as D,
  Vj as ie,
  WMt as ae,
  WT as oe,
  XT as se,
  Y5t as O,
  ZA as ce,
  ZCt as le,
  _7t as k,
  _E as ue,
  _tn as de,
  cfn as fe,
  cvt as pe,
  eln as me,
  f7t as A,
  fvt as he,
  gtn as ge,
  hE as _e,
  htn as ve,
  i7t as ye,
  ikt as be,
  jT as xe,
  jb as Se,
  lkt as Ce,
  ltn as we,
  m7t as Te,
  mkt as Ee,
  n7t as De,
  rvt as Oe,
  sfn as j,
  tvt as ke,
  utn as Ae,
  vtn as je,
  vtt as Me,
  wE as Ne,
  wtn as Pe,
  xtn as M,
  y7t as N,
  z6 as Fe,
  z_ as Ie,
  zgt as P,
} from "./app-shared-122c56612a72.js";
import {
  B2 as Le,
  Bhn as F,
  D2 as Re,
  Dhn as ze,
  EU as Be,
  Ehn as Ve,
  Fhn as I,
  G2 as He,
  GFn as L,
  IHt as Ue,
  Ihn as We,
  K2 as Ge,
  LHt as Ke,
  Mhn as qe,
  O2 as R,
  PHt as Je,
  R9 as Ye,
  RHt as Xe,
  TU as z,
  Vhn as Ze,
  _Ln as B,
  bGt as V,
  bHt as Qe,
  cJt as $e,
  d4 as et,
  dUt as tt,
  f4 as nt,
  hUt as rt,
  khn as it,
  p4 as H,
  qFn as at,
  uJt as ot,
  uUt as st,
  vGt as ct,
  vLn as lt,
  xHt as U,
  z2 as ut,
  z9 as dt,
} from "./app-initial-69cd8dbddec5.js";
import { n as ft, r as pt } from "./editor-lazy-ac493c1b214e.js";
import {
  i as W,
  n as mt,
  r as ht,
} from "./dot-onboarding-handoff-state-33682fc90339.js";
import { n as gt, r as _t } from "./activity-state-label-88289f2702a1.js";
import { n as G, t as vt } from "./button-1704e7987154.js";
import { n as yt, t as bt } from "./oauth-resume-e21b0a1ed5b2.js";
import { n as xt, r as St } from "./oauth-resume-c66231ea8e68.js";
import { n as Ct, t as wt } from "./thread-overflow-menu-a4ccd491bd66.js";
function Tt(e) {
  let t = (0, K.c)(41),
    { name: r, conversationId: i, roomId: a } = e,
    s = ne(),
    l = N(oe),
    u;
  t[0] !== i || t[1] !== a
    ? ((u = { conversationId: i, roomId: a }),
      (t[0] = i),
      (t[1] = a),
      (t[2] = u))
    : (u = t[2]);
  let d = k(He, u),
    f = je(0),
    p = je(0),
    m;
  t[3] !== p || t[4] !== f
    ? ((m = () =>
        `inset(0 calc(50% - ${f.get()}px / 2) calc(100% - ${p.get()}px) round 14px)`),
      (t[3] = p),
      (t[4] = f),
      (t[5] = m))
    : (m = t[5]);
  let ee = ge(m),
    h,
    g;
  (t[6] !== p || t[7] !== f
    ? ((h = () => () => {
        (f.stop(), p.stop());
      }),
      (g = [f, p]),
      (t[6] = p),
      (t[7] = f),
      (t[8] = h),
      (t[9] = g))
    : ((h = t[8]), (g = t[9])),
    (0, Et.useEffect)(h, g));
  let _;
  t[10] !== p || t[11] !== l || t[12] !== f
    ? ((_ = (e) => {
        let t = n(e);
        l || f.get() === 0
          ? (f.jump(t.width), p.jump(t.height))
          : (we(f, t.width, J), we(p, t.height, J));
      }),
      (t[10] = p),
      (t[11] = l),
      (t[12] = f),
      (t[13] = _))
    : (_ = t[13]);
  let v = c(_),
    y;
  t[14] !== p || t[15] !== f
    ? ((y = (0, q.jsx)(re.span, {
        className: `pointer-events-none absolute top-0 left-1/2 -z-10 -translate-x-1/2 rounded-[14px] bg-surface shadow-hairline shadow-border group-hover/orbit-profile:bg-surface-secondary group-has-focus-visible/orbit-profile:ring-2 group-has-focus-visible/orbit-profile:ring-ring`,
        style: { width: f, height: p },
        "aria-hidden": !0,
      })),
      (t[14] = p),
      (t[15] = f),
      (t[16] = y))
    : (y = t[16]);
  let b;
  t[17] === ee
    ? (b = t[18])
    : ((b = { clipPath: ee }), (t[17] = ee), (t[18] = b));
  let x;
  t[19] === r
    ? (x = t[20])
    : ((x =
        r ??
        (0, q.jsx)(`span`, {
          className: `flex h-lh items-center`,
          children: (0, q.jsx)(L, {
            as: `span`,
            className: `w-16 max-w-full`,
            size: `sm`,
          }),
        })),
      (t[19] = r),
      (t[20] = x));
  let S;
  t[21] === x
    ? (S = t[22])
    : ((S = (0, q.jsx)(`span`, {
        className: `relative max-w-full truncate font-medium text-default`,
        children: x,
      })),
      (t[21] = x),
      (t[22] = S));
  let te = d == null ? void 0 : `status`,
    C = d == null,
    w;
  t[23] !== d || t[24] !== s || t[25] !== l
    ? ((w =
        d == null
          ? null
          : (0, q.jsxs)(
              re.span,
              {
                className: `relative flex max-w-full min-w-0 items-center justify-center gap-1 text-sm leading-5`,
                initial: !l && { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                transition: { ...J, duration: l ? 0 : 150 / 1e3 },
                children: [
                  d.isUsingComputer
                    ? (0, q.jsx)(Fe, {
                        "aria-label": s.formatMessage({
                          id: `restricted.aeonMessaging.usingComputer`,
                          defaultMessage: `Using computer`,
                          description: `Accessible label for the icon beside a dot's live status while it is using a computer or browser`,
                        }),
                      })
                    : null,
                  (0, q.jsx)(`span`, {
                    className: `line-clamp-2 min-w-0 text-center text-balance wrap-anywhere whitespace-normal`,
                    children: (0, q.jsx)(gt, {
                      heading: d.heading,
                      state: d.state,
                    }),
                  }),
                ],
              },
              `activity`,
            )),
      (t[23] = d),
      (t[24] = s),
      (t[25] = l),
      (t[26] = w))
    : (w = t[26]);
  let T;
  t[27] === w
    ? (T = t[28])
    : ((T = (0, q.jsx)(o, { initial: !1, children: w })),
      (t[27] = w),
      (t[28] = T));
  let E;
  t[29] !== te || t[30] !== C || t[31] !== T
    ? ((E = (0, q.jsx)(`span`, {
        className: `contents`,
        role: te,
        "aria-hidden": C,
        children: T,
      })),
      (t[29] = te),
      (t[30] = C),
      (t[31] = T),
      (t[32] = E))
    : (E = t[32]);
  let D;
  t[33] !== v || t[34] !== E || t[35] !== b || t[36] !== S
    ? ((D = (0, q.jsxs)(re.span, {
        ref: v,
        className: `flex max-w-full min-w-0 flex-col items-center px-2.5 py-1 text-[16px] leading-5 text-tertiary`,
        style: b,
        children: [S, E],
      })),
      (t[33] = v),
      (t[34] = E),
      (t[35] = b),
      (t[36] = S),
      (t[37] = D))
    : (D = t[37]);
  let ie;
  return (
    t[38] !== D || t[39] !== y
      ? ((ie = (0, q.jsxs)(`span`, {
          className: `relative isolate flex max-w-full min-w-0 justify-center`,
          children: [y, D],
        })),
        (t[38] = D),
        (t[39] = y),
        (t[40] = ie))
      : (ie = t[40]),
    ie
  );
}
var K, Et, q, J;
function Dt() {
  return (Dt = e(() => {
    ((K = j()),
      _(),
      Ae(),
      M(),
      de(),
      ve(),
      A(),
      (Et = fe()),
      g(),
      Me(),
      at(),
      D(),
      T(),
      d(),
      Ge(),
      _t(),
      (q = me()),
      (J = { type: `tween`, duration: 300 / 1e3, ease: xe }));
  }))();
}
function Ot({
  conversationId: e,
  profileOpen: t,
  accountId: n,
  userId: r,
  locationState: i,
}) {
  let a = bt(i),
    o =
      a?.orbitContactSetup === !0 &&
      a.orbitSlackSetup.accountId === n &&
      a.orbitSlackSetup.userId === r &&
      a.orbitSlackSetup.threadId === e,
    s = xt(i),
    c =
      s?.orbitContactSetup === !0 &&
      s.orbitTeamsSetup.accountId === n &&
      s.orbitTeamsSetup.userId === r &&
      s.orbitTeamsSetup.threadId === e;
  return {
    isProfileOpen: e != null && (t || o || c),
    returningToSlack: o,
    returningToTeams: c,
  };
}
function kt() {
  return (kt = e(() => {
    (yt(), St());
  }))();
}
var Y, At;
function jt() {
  return (jt = e(() => {
    ((Y = `_header_1q7sq_1`), (At = { header: Y }));
  }))();
}
function Mt(e) {
  let t = (0, Ft.c)(153),
    { conversationId: n, roomId: s, draft: c, avatar: l, disabled: d } = e,
    m = d !== void 0 && d,
    h = Te(a),
    g = k(ht, n),
    _ = (0, X.useRef)(null),
    v = g === `flying`,
    y = ne(),
    b = De(),
    x = ye(),
    S = N(be),
    C = N(Ce),
    w = N(lt),
    T = N(ot),
    E = N(Xe),
    D = E === `open`,
    ae;
  t[0] !== S || t[1] !== n || t[2] !== b.state || t[3] !== D || t[4] !== C
    ? ((ae = Ot({
        conversationId: n,
        profileOpen: D,
        accountId: S,
        userId: C,
        locationState: b.state,
      })),
      (t[0] = S),
      (t[1] = n),
      (t[2] = b.state),
      (t[3] = D),
      (t[4] = C),
      (t[5] = ae))
    : (ae = t[5]);
  let { isProfileOpen: O, returningToSlack: ce, returningToTeams: le } = ae,
    ue = (0, X.useSyncExternalStore)(rt, st, st),
    de = !O && !ue && !v,
    fe = k(ie, n),
    pe;
  t[6] !== n || t[7] !== fe
    ? ((pe = n == null ? null : { conversationId: n, hostId: fe }),
      (t[6] = n),
      (t[7] = fe),
      (t[8] = pe))
    : (pe = t[8]);
  let me = pe,
    A = k(Be, me),
    he = (0, X.useRef)(null),
    ge = (0, X.useRef)(null),
    ve = (0, X.useId)(),
    we = k(ze, n),
    Ee = k(it, n),
    { isPending: Oe } = k(f, n),
    j = k(p, n) ?? c?.appearance,
    Ae;
  t[9] !== j?.avatar || t[10] !== l || t[11] !== h
    ? ((Ae = () => {
        let e = _.current?.getPaintedBounds(),
          t = h.get(mt);
        if (e == null || t?.phase !== `flying` || t.destination != null) return;
        let n = et(j?.avatar ?? null),
          { left: r, top: i, width: a, height: o } = e;
        a > 0 &&
          o > 0 &&
          h.set(mt, {
            ...t,
            color: l == null ? nt(n) : t.color,
            destination: { left: r, top: i, width: a, height: o },
          });
      }),
      (t[9] = j?.avatar),
      (t[10] = l),
      (t[11] = h),
      (t[12] = Ae))
    : (Ae = t[12]);
  let je = (0, X.useEffectEvent)(Ae),
    Me = k(ke, n),
    Ne = we ?? Me ?? c?.name,
    Pe;
  t[13] !== Ee || t[14] !== Ne
    ? ((Pe = Ne != null && !We(Ee ?? Ne)),
      (t[13] = Ee),
      (t[14] = Ne),
      (t[15] = Pe))
    : (Pe = t[15]);
  let M = Pe,
    Fe = M ? (Ee ?? Ne) : `dot`,
    Ie;
  t[16] !== M || t[17] !== y || t[18] !== O || t[19] !== Fe
    ? ((Ie = O
        ? y.formatMessage(
            {
              id: `restricted.aeonMessaging.closeNamedProfile.dot.brandName`,
              defaultMessage: `Close {hasName, select, true {{name}’s} other {your {productName}’s}} profile`,
              description: `Accessible label for closing the dot's profile. Use its custom name when present; {productName} is the untranslated term for the user's agent.`,
            },
            { name: Fe, hasName: M, productName: `dot` },
          )
        : y.formatMessage(
            {
              id: `restricted.aeonMessaging.openNamedProfile.dot.brandName`,
              defaultMessage: `Open {hasName, select, true {{name}’s} other {your {productName}’s}} profile`,
              description: `Accessible label for opening the dot's profile. Use its custom name when present; {productName} is the untranslated term for the user's agent.`,
            },
            { name: Fe, hasName: M, productName: `dot` },
          )),
      (t[16] = M),
      (t[17] = y),
      (t[18] = O),
      (t[19] = Fe),
      (t[20] = Ie))
    : (Ie = t[20]);
  let P = Ie,
    Le = N(oe),
    F = (0, X.useContext)(ct),
    Ve;
  t[21] === F
    ? (Ve = t[22])
    : ((Ve = F?.querySelector(`[data-app-shell-main-content-layout]`) ?? F),
      (t[21] = F),
      (t[22] = Ve));
  let I = Ve,
    He;
  t[23] !== I || t[24] !== A || t[25] !== F
    ? ((He = A ? I : (F?.closest(`[data-app-shell-unified-tab-strip]`) ?? I)),
      (t[23] = I),
      (t[24] = A),
      (t[25] = F),
      (t[26] = He))
    : (He = t[26]);
  let L = He,
    Ge;
  t[27] !== je || t[28] !== v
    ? ((Ge = () => {
        if (!v) return;
        let e = requestAnimationFrame(je);
        return () => cancelAnimationFrame(e);
      }),
      (t[27] = je),
      (t[28] = v),
      (t[29] = Ge))
    : (Ge = t[29]);
  let qe;
  (t[30] !== v || t[31] !== L
    ? ((qe = [v, L]), (t[30] = v), (t[31] = L), (t[32] = qe))
    : (qe = t[32]),
    (0, X.useLayoutEffect)(Ge, qe));
  let R = `--orbit-messaging-header-${(0, X.useId)()}`,
    Je;
  t[33] !== S ||
  t[34] !== n ||
  t[35] !== b.pathname ||
  t[36] !== b.search ||
  t[37] !== b.state ||
  t[38] !== x ||
  t[39] !== ce ||
  t[40] !== le ||
  t[41] !== h ||
  t[42] !== C
    ? ((Je = (e) => {
        ((0, It.flushSync)(() => {
          (h.set(Xe, `closed`),
            h.set(Ue, null),
            n != null &&
              h.set(Ke, { accountId: S, userId: C, conversationId: n }, null));
        }),
          (ce || le) &&
            x(b.pathname + b.search, {
              replace: !0,
              state: {
                ...b.state,
                orbitContactSetup: void 0,
                ...(le ? { orbitTeamsSetup: void 0 } : {}),
              },
            }),
          e?.focus());
      }),
      (t[33] = S),
      (t[34] = n),
      (t[35] = b.pathname),
      (t[36] = b.search),
      (t[37] = b.state),
      (t[38] = x),
      (t[39] = ce),
      (t[40] = le),
      (t[41] = h),
      (t[42] = C),
      (t[43] = Je))
    : (Je = t[43]);
  let z = Je,
    Ze = A ? `z-30` : `z-50`,
    B;
  t[44] === Ze
    ? (B = t[45])
    : ((B = u(
        `pointer-events-none left-[anchor(left)] w-[anchor-size(width)] origin-top`,
        Ze,
        At.header,
      )),
      (t[44] = Ze),
      (t[45] = B));
  let V;
  t[46] === R
    ? (V = t[47])
    : ((V = { positionAnchor: R }), (t[46] = R), (t[47] = V));
  let $e = +!O,
    tt = O ? `scale(0.92)` : `scale(1)`,
    H;
  t[48] !== $e || t[49] !== tt
    ? ((H = { opacity: $e, transform: tt }),
      (t[48] = $e),
      (t[49] = tt),
      (t[50] = H))
    : (H = t[50]);
  let at = Le ? 0 : 150 / 1e3,
    U;
  t[51] === at
    ? (U = t[52])
    : ((U = { type: `tween`, duration: at, ease: xe }),
      (t[51] = at),
      (t[52] = U));
  let dt = m || O,
    ft = T ? `pt-0.5` : `pt-1.5`,
    W;
  t[53] === ft
    ? (W = t[54])
    : ((W = u(`relative flex justify-center px-4`, ft)),
      (t[53] = ft),
      (t[54] = W));
  let gt = n != null && `group/orbit-profile`,
    _t = !Le && `motion-safe:active:scale-95`,
    G;
  t[55] !== gt || t[56] !== _t
    ? ((G = u(
        `pointer-events-auto relative max-w-full min-w-0 select-none`,
        gt,
        _t,
      )),
      (t[55] = gt),
      (t[56] = _t),
      (t[57] = G))
    : (G = t[57]);
  let yt = m || n == null,
    bt;
  t[58] !== z || t[59] !== O || t[60] !== h
    ? ((bt = (e) => {
        (h.set(Ue, null),
          (ge.current = e.currentTarget),
          O ? z(e.currentTarget) : h.set(Xe, `open`));
      }),
      (t[58] = z),
      (t[59] = O),
      (t[60] = h),
      (t[61] = bt))
    : (bt = t[61]);
  let xt;
  t[62] !== O || t[63] !== P || t[64] !== ve || t[65] !== yt || t[66] !== bt
    ? ((xt = (0, Z.jsx)(ee, {
        id: ve,
        ref: he,
        className: `absolute inset-0 touch-none`,
        color: `ghostMuted`,
        focusRing: `none`,
        radius: `large`,
        size: `inline`,
        "aria-label": P,
        "aria-expanded": O,
        "aria-haspopup": `dialog`,
        disabled: yt,
        onPointerEnter: pt,
        onFocus: pt,
        onClick: bt,
      })),
      (t[62] = O),
      (t[63] = P),
      (t[64] = ve),
      (t[65] = yt),
      (t[66] = bt),
      (t[67] = xt))
    : (xt = t[67]);
  let St = T && `drop-shadow-xs`,
    Ct;
  t[68] === St
    ? (Ct = t[69])
    : ((Ct = u(
        `pointer-events-none relative flex max-w-full min-w-0 flex-col items-center`,
        St,
      )),
      (t[68] = St),
      (t[69] = Ct));
  let wt = v && `invisible`,
    K;
  t[70] === wt
    ? (K = t[71])
    : ((K = u(
        `relative z-10 -mb-0.5 size-14 before:pointer-events-none before:absolute before:-inset-2 before:-z-10 before:bg-surface before:mask-content-safe-area`,
        wt,
      )),
      (t[70] = wt),
      (t[71] = K));
  let Et = j?.avatar ?? null,
    q;
  t[72] !== j?.avatar || t[73] !== l || t[74] !== de || t[75] !== n
    ? ((q =
        l ??
        (0, Z.jsx)(Re, {
          className: `size-full`,
          avatar: j?.avatar ?? null,
          identity: n ?? `orbit-draft`,
          animated: j?.avatar === `pet`,
          active: de,
          interactionTarget: he,
        })),
      (t[72] = j?.avatar),
      (t[73] = l),
      (t[74] = de),
      (t[75] = n),
      (t[76] = q))
    : (q = t[76]);
  let J;
  t[77] !== j?.avatar || t[78] !== g
    ? ((J =
        g == null
          ? void 0
          : (0, Z.jsx)(Re, {
              className: `size-full`,
              avatar: j?.avatar ?? null,
              useSavedAvatar: !1,
            })),
      (t[77] = j?.avatar),
      (t[78] = g),
      (t[79] = J))
    : (J = t[79]);
  let Dt = de || v,
    kt;
  t[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((kt = () => he.current?.click()), (t[80] = kt))
    : (kt = t[80]);
  let Y;
  t[81] !== n ||
  t[82] !== K ||
  t[83] !== Et ||
  t[84] !== q ||
  t[85] !== J ||
  t[86] !== Dt
    ? ((Y = (0, Z.jsx)(ut, {
        ref: _,
        className: K,
        conversationId: n,
        avatar: Et,
        fallback: q,
        loadingFallback: J,
        active: Dt,
        interactionTarget: he,
        onClick: kt,
      })),
      (t[81] = n),
      (t[82] = K),
      (t[83] = Et),
      (t[84] = q),
      (t[85] = J),
      (t[86] = Dt),
      (t[87] = Y))
    : (Y = t[87]);
  let jt = n != null && !M && Oe ? null : Fe,
    Mt;
  t[88] !== n || t[89] !== s || t[90] !== jt
    ? ((Mt = (0, Z.jsx)(Tt, { name: jt, conversationId: n, roomId: s }, n)),
      (t[88] = n),
      (t[89] = s),
      (t[90] = jt),
      (t[91] = Mt))
    : (Mt = t[91]);
  let Q;
  t[92] !== Ct || t[93] !== Y || t[94] !== Mt
    ? ((Q = (0, Z.jsxs)(`div`, { className: Ct, children: [Y, Mt] })),
      (t[92] = Ct),
      (t[93] = Y),
      (t[94] = Mt),
      (t[95] = Q))
    : (Q = t[95]);
  let $;
  t[96] !== G || t[97] !== xt || t[98] !== Q
    ? (($ = (0, Z.jsxs)(`div`, { className: G, children: [xt, Q] })),
      (t[96] = G),
      (t[97] = xt),
      (t[98] = Q),
      (t[99] = $))
    : ($ = t[99]);
  let Lt;
  t[100] !== W || t[101] !== $
    ? ((Lt = (0, Z.jsx)(`div`, { className: W, children: $ })),
      (t[100] = W),
      (t[101] = $),
      (t[102] = Lt))
    : (Lt = t[102]);
  let Rt;
  t[103] !== O ||
  t[104] !== B ||
  t[105] !== V ||
  t[106] !== H ||
  t[107] !== U ||
  t[108] !== dt ||
  t[109] !== Lt
    ? ((Rt = (0, Z.jsx)(re.div, {
        className: B,
        style: V,
        initial: !1,
        animate: H,
        transition: U,
        "aria-hidden": O,
        inert: dt,
        children: Lt,
      })),
      (t[103] = O),
      (t[104] = B),
      (t[105] = V),
      (t[106] = H),
      (t[107] = U),
      (t[108] = dt),
      (t[109] = Lt),
      (t[110] = Rt))
    : (Rt = t[110]);
  let zt = Rt,
    Bt;
  t[111] !== R || t[112] !== n || t[113] !== m || t[114] !== O
    ? ((Bt =
        n == null
          ? null
          : (0, Z.jsx)(Z.Fragment, {
              children: (0, Z.jsx)(`div`, {
                className: `pointer-events-none absolute top-[anchor(bottom)] left-[anchor(left)] z-30 flex w-[anchor-size(width)] justify-end p-2`,
                style: { positionAnchor: R },
                hidden: O,
                inert: m,
                children: (0, Z.jsx)(`div`, {
                  className: `pointer-events-auto flex items-center`,
                  children: (0, Z.jsx)(vt, {
                    conversationId: n,
                    mode: `floating`,
                    alwaysVisible: !0,
                  }),
                }),
              }),
            })),
      (t[111] = R),
      (t[112] = n),
      (t[113] = m),
      (t[114] = O),
      (t[115] = Bt))
    : (Bt = t[115]);
  let Vt = Bt,
    Ht;
  t[116] === R
    ? (Ht = t[117])
    : ((Ht = (0, Z.jsx)(`div`, {
        className: `pointer-events-none absolute top-0 left-[anchor(left)] z-20 w-[anchor-size(width)] origin-top scale-y-150 ${Se.background}`,
        style: { positionAnchor: R },
        "aria-hidden": !0,
      })),
      (t[116] = R),
      (t[117] = Ht));
  let Ut = Ht,
    Wt;
  t[118] === Le
    ? (Wt = t[119])
    : ((Wt = Le
        ? { duration: 0 }
        : { type: `spring`, duration: 300 / 1e3, bounce: 0.01 }),
      (t[118] = Le),
      (t[119] = Wt));
  let Gt;
  t[120] !== z ||
  t[121] !== n ||
  t[122] !== m ||
  t[123] !== y ||
  t[124] !== O ||
  t[125] !== P ||
  t[126] !== h
    ? ((Gt =
        n == null
          ? null
          : (0, Z.jsx)(Qe.HeaderAction, {
              actionId: `orbit-messaging-actions`,
              align: `end`,
              unifiedSlotPosition: `thread`,
              children: (0, Z.jsxs)(`div`, {
                className: `flex shrink-0 items-center gap-toolbar-action`,
                inert: m,
                children: [
                  (0, Z.jsx)(Nt, { conversationId: n }),
                  null,
                  (0, Z.jsx)(se, {
                    tooltipContent: P,
                    delayOpen: !0,
                    children: (0, Z.jsx)(ee, {
                      size: `toolbar`,
                      color: O ? `secondary` : `ghost`,
                      uniform: !0,
                      "aria-label": y.formatMessage({
                        id: `restricted.aeonMessaging.toggleProfile`,
                        defaultMessage: `Toggle profile`,
                        description: `Button above the conversation that opens the dot profile side panel`,
                      }),
                      "aria-pressed": O,
                      onPointerEnter: pt,
                      onFocus: pt,
                      onClick: (e) => {
                        (h.set(Ue, null),
                          (ge.current = e.currentTarget),
                          O ? z(e.currentTarget) : h.set(Xe, `open`));
                      },
                      children: (0, Z.jsx)(_e, {
                        icon: { assets: { 16: r, 20: te } },
                      }),
                    }),
                  }),
                ],
              }),
            })),
      (t[120] = z),
      (t[121] = n),
      (t[122] = m),
      (t[123] = y),
      (t[124] = O),
      (t[125] = P),
      (t[126] = h),
      (t[127] = Gt))
    : (Gt = t[127]);
  let Kt;
  t[128] === R
    ? (Kt = t[129])
    : ((Kt = (0, Z.jsx)(`div`, {
        className: `pointer-events-none absolute inset-x-0 top-0 h-[calc(var(--thread-floating-content-top-inset)-var(--spacing)*2)]`,
        style: { anchorName: R },
        "aria-hidden": !0,
      })),
      (t[128] = R),
      (t[129] = Kt));
  let qt;
  t[130] !== Ut ||
  t[131] !== I ||
  t[132] !== zt ||
  t[133] !== L ||
  t[134] !== w ||
  t[135] !== Vt
    ? ((qt =
        !w &&
        (0, Z.jsxs)(Z.Fragment, {
          children: [
            I == null
              ? (0, Z.jsxs)(Z.Fragment, { children: [Ut, Vt] })
              : (0, Z.jsxs)(Pt, { container: I, children: [Ut, Vt] }),
            L == null ? zt : (0, Z.jsx)(Pt, { container: L, children: zt }),
          ],
        })),
      (t[130] = Ut),
      (t[131] = I),
      (t[132] = zt),
      (t[133] = L),
      (t[134] = w),
      (t[135] = Vt),
      (t[136] = qt))
    : (qt = t[136]);
  let Jt;
  t[137] !== z ||
  t[138] !== m ||
  t[139] !== A ||
  t[140] !== O ||
  t[141] !== me ||
  t[142] !== E ||
  t[143] !== h
    ? ((Jt =
        !m && me != null && (A || O || E !== `closed`)
          ? (0, Z.jsx)(Ye, {
              locator: me,
              hasCallPanel: A,
              isProfileOpen: O,
              onProfileClose: (e) => {
                let t = h.get(Ue);
                z(
                  e
                    ? ((t == null ? null : document.getElementById(t)) ??
                        ge.current ??
                        he.current)
                    : null,
                );
              },
            })
          : null),
      (t[137] = z),
      (t[138] = m),
      (t[139] = A),
      (t[140] = O),
      (t[141] = me),
      (t[142] = E),
      (t[143] = h),
      (t[144] = Jt))
    : (Jt = t[144]);
  let Yt;
  t[145] === Jt
    ? (Yt = t[146])
    : ((Yt = (0, Z.jsx)(o, { initial: !1, children: Jt })),
      (t[145] = Jt),
      (t[146] = Yt));
  let Xt;
  return (
    t[147] !== Wt ||
    t[148] !== Gt ||
    t[149] !== Kt ||
    t[150] !== qt ||
    t[151] !== Yt
      ? ((Xt = (0, Z.jsxs)(i, { transition: Wt, children: [Gt, Kt, qt, Yt] })),
        (t[147] = Wt),
        (t[148] = Gt),
        (t[149] = Kt),
        (t[150] = qt),
        (t[151] = Yt),
        (t[152] = Xt))
      : (Xt = t[152]),
    Xt
  );
}
function Nt(e) {
  let t = (0, Ft.c)(15),
    { conversationId: n } = e,
    [r, i] = (0, X.useState)(!1),
    a = k(ze, n),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = w()), (t[0] = o))
    : (o = t[0]);
  let s = o,
    c = k(Ze, n),
    l = ae(pe),
    u;
  t[1] !== l || t[2] !== c
    ? ((u = null), (t[1] = l), (t[2] = c), (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = () => i(!0)), (t[4] = d))
    : (d = t[4]);
  let f;
  t[5] !== n || t[6] !== a
    ? ((f = (0, Z.jsx)(wt, {
        conversationId: n,
        hostId: s,
        cwd: null,
        onRename: d,
        title: a,
        triggerButtonSize: `toolbar`,
      })),
      (t[5] = n),
      (t[6] = a),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] !== n || t[9] !== r
    ? ((p = r
        ? (0, Z.jsx)(Q, { conversationId: n, onClose: () => i(!1) })
        : null),
      (t[8] = n),
      (t[9] = r),
      (t[10] = p))
    : (p = t[10]);
  let m;
  return (
    t[11] !== u || t[12] !== f || t[13] !== p
      ? ((m = (0, Z.jsxs)(`div`, {
          className: `flex shrink-0 items-center gap-toolbar-action`,
          children: [u, f, p],
        })),
        (t[11] = u),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m))
      : (m = t[14]),
    m
  );
}
function Pt(e) {
  let t = (0, Ft.c)(8),
    { children: n, container: r } = e,
    i = (0, X.useRef)(null),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = () => {
        let e = i.current;
        if (e != null)
          return (
            (e.style.visibility = `visible`),
            () => {
              e.style.visibility = `hidden`;
            }
          );
      }),
      (t[0] = a))
    : (a = t[0]);
  let o;
  (t[1] === r ? (o = t[2]) : ((o = [r]), (t[1] = r), (t[2] = o)),
    (0, X.useLayoutEffect)(a, o));
  let s;
  t[3] === n
    ? (s = t[4])
    : ((s = (0, Z.jsx)(`div`, {
        ref: i,
        className: `invisible contents`,
        children: n,
      })),
      (t[3] = n),
      (t[4] = s));
  let c;
  return (
    t[5] !== r || t[6] !== s
      ? ((c = (0, It.createPortal)(s, r)), (t[5] = r), (t[6] = s), (t[7] = c))
      : (c = t[7]),
    c
  );
}
var Ft, X, It, Z, Q;
function $() {
  return ($ = e(() => {
    ((Ft = j()),
      Ie(),
      m(),
      E(),
      _(),
      Pe(),
      M(),
      A(),
      (X = fe()),
      (It = x()),
      g(),
      O(),
      ce(),
      U(),
      V(),
      B(),
      Ee(),
      he(),
      y(),
      Ne(),
      ue(),
      b(),
      s(),
      tt(),
      Ve(),
      Ct(),
      qe(),
      v(),
      T(),
      $e(),
      l(),
      d(),
      ft(),
      Le(),
      le(),
      H(),
      R(),
      Oe(),
      F(),
      I(),
      P(),
      W(),
      G(),
      z(),
      Dt(),
      kt(),
      dt(),
      Je(),
      jt(),
      h(),
      (Z = me()),
      t(),
      (Q = C(
        async () =>
          (
            await S(
              async () => {
                let { AeonAppearancePicker: e } = await import(
                  `./aeon-appearance-picker-95829c39c3df.js`
                );
                return { AeonAppearancePicker: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
              import.meta.url,
            )
          ).AeonAppearancePicker,
      )));
  }))();
}
export { kt as i, $ as n, Ot as r, Mt as t };
//# sourceMappingURL=header-e41814be8cd9.js.map
