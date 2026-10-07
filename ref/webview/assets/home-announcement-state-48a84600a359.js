import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $E as t,
  $Rt as n,
  Bk as r,
  CZt as i,
  DCt as a,
  DG as o,
  DHt as s,
  Dqt as c,
  EHt as l,
  FB as u,
  FG as d,
  GJt as f,
  Gvt as p,
  HMt as m,
  IKt as h,
  KJt as g,
  KNt as _,
  L7t as v,
  MKt as y,
  NPt as b,
  Nin as x,
  OCt as S,
  Oin as C,
  PG as w,
  QMt as T,
  R7t as E,
  RE as D,
  RKt as O,
  Rin as ee,
  Rk as k,
  THt as A,
  TZt as j,
  W7t as M,
  XNt as N,
  ZE as P,
  ZMt as F,
  ZNt as I,
  ZRt as te,
  _7t as ne,
  _Vt as re,
  aqt as L,
  cdn as ie,
  cfn as R,
  eln as z,
  f7t as B,
  gVt as ae,
  hVt as oe,
  jG as se,
  kB as ce,
  lB as le,
  m7t as V,
  nC as ue,
  qMt as de,
  rC as H,
  rFt as fe,
  rNt as pe,
  rqt as me,
  sfn as U,
  tNt as he,
  uB as ge,
  y7t as W,
  zk as _e,
} from "./app-shared-122c56612a72.js";
import {
  B0t as ve,
  Dyt as ye,
  Eyt as be,
  FBt as xe,
  Ixn as Se,
  Kyt as Ce,
  MLt as we,
  NBt as Te,
  NLt as Ee,
  PFt as De,
  Szt as Oe,
  TCt as ke,
  Ucn as Ae,
  Wxn as je,
  YLn as Me,
  axt as Ne,
  b$t as Pe,
  bVt as Fe,
  bzt as Ie,
  czt as Le,
  dSt as Re,
  eyn as ze,
  kyt as Be,
  lzt as Ve,
  nZt as He,
  n_n as Ue,
  oxt as We,
  ozt as Ge,
  q0t as Ke,
  qFt as qe,
  r_n as Je,
  szt as Ye,
  uSt as Xe,
  vVt as Ze,
  y$t as Qe,
  zFt as $e,
} from "./app-initial-69cd8dbddec5.js";
import {
  C_ as et,
  My as G,
  Ny as K,
  S_ as tt,
  Tb as nt,
  a_ as rt,
  gb as it,
  hv as at,
  tb as ot,
  w_ as st,
} from "./app-primary-1a9a7a89414a.js";
import { n as ct, t as lt } from "./team-9c213a298e41.js";
function ut() {
  return (ut = e(() => {
    (U(), B(), R(), w(), p(), He(), ze(), D(), ke(), te(), g(), m(), z());
  }))();
}
function dt(e) {
  let t = (0, ft.c)(29),
    {
      content: r,
      fastModeModel: i,
      hasLoggedViewRef: a,
      intl: o,
      isSubmitting: s,
      setHasSeenFastModeHomeBanner: c,
      setIsSubmitting: l,
      setServiceTier: u,
    } = e,
    d = V(f),
    p,
    m;
  (t[0] !== a || t[1] !== d
    ? ((p = () => {
        a.current || ((a.current = !0), n(d, re, {}));
      }),
      (m = [a, d]),
      (t[0] = a),
      (t[1] = d),
      (t[2] = p),
      (t[3] = m))
    : ((p = t[2]), (m = t[3])),
    (0, pt.useEffect)(p, m));
  let h;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, q.jsx)(x, {
        id: `codex.fastModeHomeBanner.title`,
        defaultMessage: `Enable Fast mode`,
        description: `Title shown in the Fast mode home banner`,
      })),
      (t[4] = h))
    : (h = t[4]);
  let g, _;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, q.jsx)(Ne, { className: `icon-sm text-chart-yellow` })),
      (_ = (0, q.jsx)(x, {
        id: `codex.fastModeHomeBanner.cta.primary`,
        defaultMessage: `Enable now`,
        description: `Primary CTA shown in the Fast mode home banner`,
      })),
      (t[5] = g),
      (t[6] = _))
    : ((g = t[5]), (_ = t[6]));
  let v;
  t[7] !== i || t[8] !== d || t[9] !== c || t[10] !== l || t[11] !== u
    ? ((v = () => {
        i != null &&
          (l(!0),
          n(d, oe, {}),
          u(j(i)?.id ?? `priority`, `home_banner`).finally(() => {
            (c(!0), l(!1));
          }));
      }),
      (t[7] = i),
      (t[8] = d),
      (t[9] = c),
      (t[10] = l),
      (t[11] = u),
      (t[12] = v))
    : (v = t[12]);
  let y;
  t[13] !== s || t[14] !== v
    ? ((y = { label: _, onClick: v, disabled: s }),
      (t[13] = s),
      (t[14] = v),
      (t[15] = y))
    : (y = t[15]);
  let b;
  t[16] === o
    ? (b = t[17])
    : ((b = o.formatMessage({
        id: `codex.fastModeHomeBanner.dismissLabel`,
        defaultMessage: `Dismiss Fast mode banner`,
        description: `Accessible label for dismissing the Fast mode home banner`,
      })),
      (t[16] = o),
      (t[17] = b));
  let S;
  t[18] !== d || t[19] !== c
    ? ((S = () => {
        (n(d, ae, {}), c(!0));
      }),
      (t[18] = d),
      (t[19] = c),
      (t[20] = S))
    : (S = t[20]);
  let C;
  t[21] !== s || t[22] !== b || t[23] !== S
    ? ((C = { ariaLabel: b, icon: ue, onClick: S, disabled: s }),
      (t[21] = s),
      (t[22] = b),
      (t[23] = S),
      (t[24] = C))
    : (C = t[24]);
  let w;
  return (
    t[25] !== r || t[26] !== C || t[27] !== y
      ? ((w = (0, q.jsx)(G, {
          title: h,
          description: r,
          leadingVisual: g,
          primaryAction: y,
          dismissAction: C,
        })),
        (t[25] = r),
        (t[26] = C),
        (t[27] = y),
        (t[28] = w))
      : (w = t[28]),
    w
  );
}
var ft, pt, q;
function mt() {
  return (mt = e(() => {
    ((ft = U()),
      y(),
      B(),
      (pt = R()),
      C(),
      K(),
      We(),
      H(),
      te(),
      g(),
      u(),
      (q = z()));
  }))();
}
function ht() {
  let e = (0, gt.c)(30),
    t = V(f),
    n = ee(),
    { isServiceTierAllowed: r, isLoading: a } = Ye(),
    { data: o, isLoading: s } = xe(),
    c = W(pe),
    l = W(J) ?? me(yt, !1),
    { modelSettings: u } = Oe(),
    { serviceTierSettings: d, setServiceTier: p } = Ee(),
    [m, h] = (0, _t.useState)(!1),
    g = (0, _t.useRef)(!1),
    _ = o?.models,
    v;
  e[0] !== u.model || e[1] !== _
    ? ((v = ce(_, u.model, i)), (e[0] = u.model), (e[1] = _), (e[2] = v))
    : (v = e[2]);
  let y = v,
    b = r && y != null && !l && d.selectedServiceTier == null && !d.isLoading,
    { estimate: S, estimateStatus: C, isEstimateSnapshotReady: w } = st(b || m),
    T = !l && b && C !== `ready` && C !== `failed`,
    E = b && C === `ready` && S != null,
    D;
  e[3] !== S || e[4] !== E
    ? ((D =
        !E || S == null
          ? null
          : (0, vt.jsx)(x, {
              id: `codex.fastModeHomeBanner.body.personalizedEstimate`,
              defaultMessage: `Based on your work last week across {threadCount, plural, one {# chat} other {# chats}}, Fast could have saved about {savedHours, plural, =0 {{savedMinutes, plural, one {# minute} other {# minutes}}} one {# hour{savedMinutes, plural, =0 {} one { # minute} other { # minutes}}} other {# hours{savedMinutes, plural, =0 {} one { # minute} other { # minutes}}}}. Increases plan usage.`,
              description: `Personalized estimate shown in the Fast mode home banner`,
              values: {
                savedHours: S.savedHours,
                savedMinutes: S.savedMinutes,
                threadCount: S.threadCount,
              },
            })),
      (e[3] = S),
      (e[4] = E),
      (e[5] = D))
    : (D = e[5]);
  let O = D,
    k = S?.estimatedSavedMs ?? null,
    A = S?.threadCount ?? null,
    M = !c && !a && !s && !u.isLoading && !d.isLoading && w,
    N;
  e[6] !== y || e[7] !== E || e[8] !== m || e[9] !== t || e[10] !== p
    ? ((N = async () =>
        !E || y == null || m
          ? !1
          : (h(!0),
            p(j(y)?.id ?? `priority`, `home_banner`)
              .then((e) => (e && t.set(J, !0), e))
              .finally(() => h(!1)))),
      (e[6] = y),
      (e[7] = E),
      (e[8] = m),
      (e[9] = t),
      (e[10] = p),
      (e[11] = N))
    : (N = e[11]);
  let P;
  e[12] === t
    ? (P = e[13])
    : ((P = () => t.set(J, !0)), (e[12] = t), (e[13] = P));
  let F;
  e[14] === t
    ? (F = e[15])
    : ((F = (e) => t.set(J, e)), (e[14] = t), (e[15] = F));
  let I;
  return (
    e[16] !== O ||
    e[17] !== y ||
    e[18] !== n ||
    e[19] !== E ||
    e[20] !== T ||
    e[21] !== m ||
    e[22] !== p ||
    e[23] !== k ||
    e[24] !== A ||
    e[25] !== M ||
    e[26] !== N ||
    e[27] !== P ||
    e[28] !== F
      ? ((I = {
          content: O,
          estimatedSavedMs: k,
          threadCount: A,
          isBeaconContextReady: M,
          enableFastMode: N,
          dismissFastMode: P,
          intl: n,
          isEligible: E,
          isLoading: T,
          isSubmitting: m,
          fastModeModel: y,
          hasLoggedViewRef: g,
          setHasSeenFastModeHomeBanner: F,
          setIsSubmitting: h,
          setServiceTier: p,
        }),
        (e[16] = O),
        (e[17] = y),
        (e[18] = n),
        (e[19] = E),
        (e[20] = T),
        (e[21] = m),
        (e[22] = p),
        (e[23] = k),
        (e[24] = A),
        (e[25] = M),
        (e[26] = N),
        (e[27] = P),
        (e[28] = F),
        (e[29] = I))
      : (I = e[29]),
    I
  );
}
var gt, _t, vt, yt, J, bt;
function xt() {
  return (xt = e(() => {
    ((gt = U()),
      B(),
      (_t = R()),
      C(),
      et(),
      Ie(),
      Ge(),
      we(),
      Te(),
      g(),
      T(),
      P(),
      L(),
      a(),
      u(),
      (vt = z()),
      (yt = `has-seen-fast-mode-home-banner`),
      (J = S(yt, !1)),
      (bt = E(
        f,
        ({ get: e }) =>
          e(t, {
            layer: `4170052905`,
            parameter: `4170052905_enabled`,
            disableExposureLog: !0,
          }) &&
          e(t, {
            layer: `4170052905`,
            parameter: `is_codex_fast_mode_home_banner_migrated`,
            disableExposureLog: !0,
          }),
      )));
  }))();
}
var Y;
function St() {
  return (St = e(() => {
    (U(),
      B(),
      w(),
      nt(),
      g(),
      T(),
      (Y = M(f, () => new Map())),
      v(
        f,
        (e, { scope: t }) => (e == null ? null : (t.get(Y).get(e) ?? null)),
        {
          onMount: (e, t) => {
            let n = t.key;
            if (n == null) {
              e(null);
              return;
            }
            return t.watch((t) => {
              let r = t.get(Y),
                i = r.get(n);
              if (i != null) {
                e(i);
                return;
              }
              if (t.get(pe) || t.get(he) == null) return;
              let a = F(t, `1208354782`) ? `tooltip` : `ordinary`,
                o = new Map(r);
              if ((o.set(n, a), o.size > 20)) {
                let e = o.keys().next().value;
                e != null && o.delete(e);
              }
              (t.set(Y, o), e(a));
            });
          },
        },
        { autoDispose: !0 },
      ));
  }))();
}
function Ct() {
  return (Ct = e(() => {
    (U(), B(), R(), fe(), w(), nt(), it(), ot(), qe(), $e(), De(), Me(), g());
  }))();
}
function wt() {
  return (wt = e(() => {
    (U(),
      B(),
      R(),
      tt(),
      Ae(),
      je(),
      b(),
      Ce(),
      g(),
      ie(),
      rt(),
      Se(),
      at(),
      z());
  }))();
}
function Tt() {
  let e = (0, Dt.c)(5),
    t = Ve(),
    { hostId: n } = Je(t),
    r = Be(),
    i = W(X) ?? me(`has-seen-multi-agent-composer-banner`, !1),
    { data: a, isLoading: o } = ne(k, n),
    s;
  e[0] === a ? (s = e[1]) : ((s = a?.some(Et) ?? !1), (e[0] = a), (e[1] = s));
  let c = s,
    l = r && !i && o,
    u = r && !i && !c,
    d;
  return (
    e[2] !== l || e[3] !== u
      ? ((d = { isEligible: u, isLoading: l }),
        (e[2] = l),
        (e[3] = u),
        (e[4] = d))
      : (d = e[4]),
    d
  );
}
function Et(e) {
  return e.name === Ot && e.enabled;
}
var Dt, Ot, kt, X;
function At() {
  return (At = e(() => {
    ((Dt = U()),
      B(),
      Le(),
      Ue(),
      _e(),
      L(),
      a(),
      (Ot = `multi_agent`),
      (kt = `has-seen-multi-agent-composer-banner`),
      (X = S(kt, !1)));
  }))();
}
function jt(e) {
  let t = (0, Mt.c)(29),
    { onTryNow: i } = e,
    a = V(f),
    o = ee(),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { hostId: c }), (t[0] = u))
    : (u = t[0]);
  let d = r(u),
    [, p] = I(`composer_prefill`),
    m = W(X) ?? me(`has-seen-multi-agent-composer-banner`, !1),
    [h, g] = (0, Z.useState)(!1),
    _ = (0, Z.useRef)(!1),
    v = !m,
    y,
    b;
  if (
    (t[1] !== v || t[2] !== a
      ? ((y = () => {
          v && !_.current && ((_.current = !0), n(a, s, {}));
        }),
        (b = [a, v]),
        (t[1] = v),
        (t[2] = a),
        (t[3] = y),
        (t[4] = b))
      : ((y = t[3]), (b = t[4])),
    (0, Z.useEffect)(y, b),
    !v)
  )
    return null;
  let S, C, w, T;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Q.jsx)(x, {
        id: `codex.multiAgentComposerBanner.title`,
        defaultMessage: `Subagents in Codex`,
        description: `Title shown in the multi-agent composer banner`,
      })),
      (C = (0, Q.jsx)(x, {
        id: `codex.multiAgentComposerBanner.body`,
        defaultMessage: `Delegate work to subagents that work in parallel. Note: may increase token usage.`,
        description: `Body shown in the multi-agent composer banner`,
      })),
      (w = (0, Q.jsx)(lt, { className: `icon-sm` })),
      (T = (0, Q.jsx)(x, {
        id: `codex.multiAgentComposerBanner.cta.primary`,
        defaultMessage: `Try now`,
        description: `Primary CTA shown in the multi-agent composer banner`,
      })),
      (t[5] = S),
      (t[6] = C),
      (t[7] = w),
      (t[8] = T))
    : ((S = t[5]), (C = t[6]), (w = t[7]), (T = t[8]));
  let E;
  t[9] !== o || t[10] !== i || t[11] !== a || t[12] !== p || t[13] !== d
    ? ((E = () => {
        g(!0);
        let e = o.formatMessage({
          id: `composer.multiAgentBanner.tryNow.prompt`,
          defaultMessage: `Spawn a subagent to explore this repo.`,
          description: `Prompt inserted when the user clicks Try now on the multi-agent composer banner`,
        });
        (n(a, A, { action: `try_now` }),
          d.mutateAsync({ featureName: Nt, enabled: !0 }).finally(() => {
            (i ? i() : p({ text: e }), a.set(X, !0), g(!1));
          }));
      }),
      (t[9] = o),
      (t[10] = i),
      (t[11] = a),
      (t[12] = p),
      (t[13] = d),
      (t[14] = E))
    : (E = t[14]);
  let D;
  t[15] !== h || t[16] !== E
    ? ((D = { label: T, onClick: E, disabled: h }),
      (t[15] = h),
      (t[16] = E),
      (t[17] = D))
    : (D = t[17]);
  let O;
  t[18] === o
    ? (O = t[19])
    : ((O = o.formatMessage({
        id: `codex.multiAgentComposerBanner.dismissLabel`,
        defaultMessage: `Dismiss subagent banner`,
        description: `Accessible label for dismissing the multi-agent composer banner`,
      })),
      (t[18] = o),
      (t[19] = O));
  let k;
  t[20] === a
    ? (k = t[21])
    : ((k = () => {
        (n(a, l, {}), a.set(X, !0));
      }),
      (t[20] = a),
      (t[21] = k));
  let j;
  t[22] !== h || t[23] !== O || t[24] !== k
    ? ((j = { ariaLabel: O, icon: ue, onClick: k, disabled: h }),
      (t[22] = h),
      (t[23] = O),
      (t[24] = k),
      (t[25] = j))
    : (j = t[25]);
  let M;
  return (
    t[26] !== j || t[27] !== D
      ? ((M = (0, Q.jsx)(G, {
          title: S,
          description: C,
          leadingVisual: w,
          primaryAction: D,
          dismissAction: j,
        })),
        (t[26] = j),
        (t[27] = D),
        (t[28] = M))
      : (M = t[28]),
    M
  );
}
var Mt, Z, Q, Nt;
function Pt() {
  return (Pt = e(() => {
    ((Mt = U()),
      y(),
      B(),
      (Z = R()),
      C(),
      K(),
      ct(),
      H(),
      te(),
      _e(),
      g(),
      _(),
      N(),
      L(),
      At(),
      (Q = z()),
      (Nt = `multi_agent`));
  }))();
}
function Ft() {
  return (Ft = e(() => {
    (U(), ze(), K(), H(), z());
  }))();
}
var It;
function Lt() {
  return (Lt = e(() => {
    (U(),
      B(),
      w(),
      se(),
      o(),
      g(),
      L(),
      a(),
      z(),
      (It = `has-seen-app-upsell-banner`),
      S(It, !1));
  }))();
}
function Rt(e) {
  let t = (0, Vt.c)(6),
    { availableCount: n, onDismiss: r } = e,
    i = V(f),
    a;
  t[0] !== n || t[1] !== i
    ? ((a = () => {
        O(i, Xe, {
          initialAvailableCount: n,
          isRateLimitReached: !1,
          onResetComplete: zt,
        });
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o;
  return (
    t[3] !== r || t[4] !== a
      ? ((o = (0, $.jsx)(Bt, { onDismiss: r, onSeeResets: a })),
        (t[3] = r),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function zt() {}
function Bt(e) {
  let t = (0, Vt.c)(14),
    { onDismiss: n, onSeeResets: r } = e,
    i = ee(),
    a,
    o,
    s,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(x, {
        id: `codex.rateLimitResetHomeBanner.title`,
        defaultMessage: `You have a new rate limit reset available`,
        description: `Title shown in the home banner when a Codex rate limit reset credit is available`,
      })),
      (o = (0, $.jsx)(x, {
        id: `codex.rateLimitResetHomeBanner.description`,
        defaultMessage: `You were granted a rate limit reset that will expire in 30 days.`,
        description: `Description shown in the home banner when a Codex rate limit reset credit is available`,
      })),
      (s = (0, $.jsx)(Qe, { className: `size-8` })),
      (c = (0, $.jsx)(x, {
        id: `codex.rateLimitResetHomeBanner.seeResets`,
        defaultMessage: `See resets`,
        description: `Button label that opens the available Codex rate limit resets modal`,
      })),
      (t[0] = a),
      (t[1] = o),
      (t[2] = s),
      (t[3] = c))
    : ((a = t[0]), (o = t[1]), (s = t[2]), (c = t[3]));
  let l;
  t[4] === r
    ? (l = t[5])
    : ((l = { label: c, onClick: r }), (t[4] = r), (t[5] = l));
  let u;
  t[6] === i
    ? (u = t[7])
    : ((u = i.formatMessage({
        id: `codex.rateLimitResetHomeBanner.dismiss`,
        defaultMessage: `Dismiss rate limit reset banner`,
        description: `Accessible label for dismissing the Codex rate limit reset home banner`,
      })),
      (t[6] = i),
      (t[7] = u));
  let d;
  t[8] !== n || t[9] !== u
    ? ((d = { ariaLabel: u, icon: ue, onClick: n }),
      (t[8] = n),
      (t[9] = u),
      (t[10] = d))
    : (d = t[10]);
  let f;
  return (
    t[11] !== l || t[12] !== d
      ? ((f = (0, $.jsx)(G, {
          title: a,
          description: o,
          leadingVisual: s,
          primaryAction: l,
          dismissAction: d,
        })),
        (t[11] = l),
        (t[12] = d),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
var Vt, $;
function Ht() {
  return (Ht = e(() => {
    ((Vt = U()), B(), C(), h(), K(), Re(), Pe(), H(), g(), ($ = z()));
  }))();
}
function Ut() {
  let e = (0, Wt.c)(13),
    t = V(f),
    { accountId: n, isLoading: r } = d(),
    { data: i, isLoading: a } = Ke(),
    o = de(),
    s = W(Kt),
    { data: c, isLoading: l } = W(ge),
    u = c?.rate_limit_reset_credits?.available_count ?? 0,
    p = c ?? null,
    m;
  e[0] === p ? (m = e[1]) : ((m = Ze(p)), (e[0] = p), (e[1] = m));
  let h = m,
    g;
  e[2] !== i || e[3] !== o
    ? ((g = be(o, { currentAccount: i, disableExposureLog: !0 })),
      (e[2] = i),
      (e[3] = o),
      (e[4] = g))
    : (g = e[4]);
  let { config: _ } = g,
    v = n == null ? null : s?.[n],
    y = Date.now(),
    b;
  e[5] !== n || e[6] !== t
    ? ((b = () => {
        n != null &&
          t.set(Kt, (e) => ({ ...e, [n]: { dismissedAtMs: Date.now() } }));
      }),
      (e[5] = n),
      (e[6] = t),
      (e[7] = b))
    : (b = e[7]);
  let x =
      n != null &&
      u > 0 &&
      h != null &&
      h.remainingPercent <= _.remainingThresholdPercent &&
      (v == null || y - v.dismissedAtMs >= Gt),
    S = r || a || (c == null && l),
    C;
  return (
    e[8] !== u || e[9] !== b || e[10] !== x || e[11] !== S
      ? ((C = { availableCount: u, dismiss: b, isEligible: x, isLoading: S }),
        (e[8] = u),
        (e[9] = b),
        (e[10] = x),
        (e[11] = S),
        (e[12] = C))
      : (C = e[12]),
    C
  );
}
var Wt, Gt, Kt;
function qt() {
  return (qt = e(() => {
    ((Wt = U()),
      B(),
      w(),
      ve(),
      Fe(),
      ye(),
      le(),
      g(),
      m(),
      a(),
      (Gt = 864e5),
      (Kt = S(
        `rate-limit-reset-home-announcement-dismissal-by-account-id`,
        {},
      )));
  }))();
}
export {
  dt as _,
  Lt as a,
  Pt as c,
  wt as d,
  Ct as f,
  ht as g,
  xt as h,
  Ht as i,
  At as l,
  bt as m,
  Ut as n,
  Ft as o,
  St as p,
  Rt as r,
  jt as s,
  qt as t,
  Tt as u,
  mt as v,
  ut as y,
};
//# sourceMappingURL=home-announcement-state-48a84600a359.js.map
