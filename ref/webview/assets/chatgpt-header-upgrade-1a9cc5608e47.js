import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  DCt as n,
  FG as r,
  GJt as i,
  HMt as a,
  KJt as o,
  ME as s,
  Nin as c,
  OCt as l,
  Oin as u,
  PE as d,
  PG as f,
  Rin as p,
  V8 as m,
  W9 as h,
  WMt as g,
  ZRt as _,
  _7t as v,
  cfn as y,
  eOt as b,
  eln as x,
  f7t as S,
  gtt as C,
  m7t as w,
  qMt as T,
  rOt as E,
  sfn as D,
  vtt as O,
  y7t as k,
} from "./app-shared-122c56612a72.js";
import {
  $dn as A,
  $kn as j,
  AMt as M,
  AWt as N,
  Akn as P,
  B0t as F,
  EWt as I,
  JUt as L,
  MTt as R,
  MWt as ee,
  NMt as te,
  NTt as ne,
  PWt as re,
  SFt as ie,
  TFt as ae,
  TWt as oe,
  V0t as se,
  Wxn as z,
  YUt as B,
  _6t as V,
  b6t as H,
  bFt as U,
  bHt as W,
  bOt as G,
  c6t as K,
  h6t as q,
  lWt as ce,
  lfn as le,
  oWt as ue,
  p8t as de,
  po as fe,
  q0t as pe,
  qPt as me,
  uo as he,
  v6t as ge,
  vFt as _e,
  vOt as ve,
  wFt as ye,
  xHt as be,
  zkn as xe,
} from "./app-initial-69cd8dbddec5.js";
function Se(e) {
  let t = (0, Y.c)(8),
    {
      conversationId: n,
      isHomepage: i,
      bannerInfo: a,
      inlineBannerInfo: o,
    } = e,
    { authMethod: s, accountId: c } = r(),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { preview: !1 }), (t[0] = l))
    : (l = t[0]);
  let { data: u } = pe(void 0, l),
    { data: d } = se(),
    f = g(`3656984380`),
    p = v(A, n),
    m = k(Q),
    [h, _] = (0, X.useState)(Date.now),
    y,
    b;
  (t[1] === m
    ? ((y = t[2]), (b = t[3]))
    : ((y = () => {
        if (m == null) return;
        let e = window.setTimeout(
          () => _(Date.now()),
          Math.max(0, m - Date.now()),
        );
        return () => window.clearTimeout(e);
      }),
      (b = [m]),
      (t[1] = m),
      (t[2] = y),
      (t[3] = b)),
    (0, X.useEffect)(y, b));
  let x = k(ye),
    S = k(ae),
    C = v(P, n),
    w = v(M, C ?? n),
    T = w?.beacon,
    E = v(xe, n),
    D = v(j, n),
    O = (0, X.useContext)(he),
    N = a ?? (O == null ? o : null),
    F = v(ve, n),
    I = N?.call_to_action?.some(we),
    L =
      T != null &&
      me(T) &&
      (T.ui_info.dismiss_variant === `persistent` ||
        (!D &&
          (w?.eventMetadata.messageId == null ||
            w.eventMetadata.messageId === E))) &&
      T.action_items.some(Ce);
  if (
    f ||
    F != null ||
    p != null ||
    I ||
    L ||
    (!i && m != null && m > h) ||
    U({ activeClaims: x, isPageContextUpsellSuppressionEnabled: S }).has(
      _e.NonLegalBanners,
    ) ||
    u?.id !== c ||
    !ne({
      surface: `header`,
      authMethod: s,
      currentAccount: u,
      accounts: d?.accounts,
    })
  )
    return null;
  let R;
  return (
    t[4] !== u.id || t[5] !== u.plan_type || t[6] !== i
      ? ((R = (0, Z.jsx)(Te, {
          accountId: u.id,
          isHomepage: i,
          plan: u.plan_type,
        })),
        (t[4] = u.id),
        (t[5] = u.plan_type),
        (t[6] = i),
        (t[7] = R))
      : (R = t[7]),
    R
  );
}
function Ce(e) {
  let { action_v2: t } = e;
  return (
    t.action_enum != null &&
    [`get_plus`, `get_go`, `get_pro`, `get_team`].includes(t.action_enum)
  );
}
function we(e) {
  return ee(e) != null;
}
function Te(e) {
  let t = (0, Y.c)(8),
    { accountId: n, isHomepage: r, plan: i } = e,
    a = T(),
    { data: o, isPending: s } = v(b, n);
  if (s) return null;
  let c = o?.accounts[n]?.eligible_promo_campaigns,
    l;
  t[0] !== c || t[1] !== a || t[2] !== i
    ? ((l = N(i, c, a)), (t[0] = c), (t[1] = a), (t[2] = i), (t[3] = l))
    : (l = t[3]);
  let u = l;
  if (u == null) return null;
  let d;
  return (
    t[4] !== r || t[5] !== u || t[6] !== i
      ? ((d = (0, Z.jsx)(J, { isHomepage: r, plan: i, offer: u })),
        (t[4] = r),
        (t[5] = u),
        (t[6] = i),
        (t[7] = d))
      : (d = t[7]),
    d
  );
}
function J(e) {
  let n = (0, Y.c)(33),
    { isHomepage: r, plan: a, offer: o } = e,
    l = w(i),
    u = p(),
    d = B(),
    { promoCampaignId: f, targetPlan: g, isSpecialOffer: _ } = o,
    v =
      f == null
        ? H.CHATGPT_SUBSCRIPTION_UPSELL_PILL_TYPE_GENERIC
        : H.CHATGPT_SUBSCRIPTION_UPSELL_PILL_TYPE_GENERIC_FREE_TRIAL,
    y;
  n[0] !== v || n[1] !== l
    ? ((y = (e) => {
        t(l, ge, {
          action: e,
          entryPoint:
            V.CHATGPT_SUBSCRIPTION_UPSELL_ENTRY_POINT_THREAD_HEADER_UPGRADE_PILL,
          pillType: v,
          productExperience:
            K.CHATGPT_RATE_LIMIT_BANNER_PRODUCT_EXPERIENCE_CHAT,
        });
      }),
      (n[0] = v),
      (n[1] = l),
      (n[2] = y))
    : (y = n[2]);
  let b = y,
    x;
  n[3] === b
    ? (x = n[4])
    : ((x = () => b(q.CHATGPT_SUBSCRIPTION_UPSELL_ACTION_PRESENTED)),
      (n[3] = b),
      (n[4] = x));
  let S = (0, X.useEffectEvent)(x),
    T;
  n[5] === S
    ? (T = n[6])
    : ((T = () => {
        S();
      }),
      (n[5] = S),
      (n[6] = T));
  let E;
  (n[7] === v ? (E = n[8]) : ((E = [v]), (n[7] = v), (n[8] = E)),
    (0, X.useEffect)(T, E));
  let D;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Z.jsx)(c, {
        id: `chatgptConversations.header.upgrade`,
        defaultMessage: `Upgrade`,
        description: `Button in the chat header that opens available subscription plans`,
      })),
      (n[9] = D))
    : (D = n[9]);
  let O = D;
  if (f != null) {
    let e;
    (n[10] === _
      ? (e = n[11])
      : ((e = _
          ? (0, Z.jsx)(c, {
              id: `chatgptConversations.header.claimOffer`,
              defaultMessage: `Claim offer`,
              description: `Button in the chat header for an eligible discounted subscription offer`,
            })
          : (0, Z.jsx)(c, {
              id: `chatgptConversations.header.freeOffer`,
              defaultMessage: `Free offer`,
              description: `Button in the chat header for an eligible free subscription trial`,
            })),
        (n[10] = _),
        (n[11] = e)),
      (O = e));
  }
  let k;
  n[12] !== b ||
  n[13] !== d ||
  n[14] !== a ||
  n[15] !== f ||
  n[16] !== l ||
  n[17] !== g
    ? ((k = (e) => {
        (b(q.CHATGPT_SUBSCRIPTION_UPSELL_ACTION_ACTIVATED),
          d({
            scope: l,
            currentPlan: ue(a)?.pricePlan ?? null,
            event: e,
            source: `chatgpt_header_upgrade`,
            chatGptContext: {
              openModalLocation: f == null ? I : oe,
              promoCampaignId: f,
              targetPlan: g,
            },
          }));
      }),
      (n[12] = b),
      (n[13] = d),
      (n[14] = a),
      (n[15] = f),
      (n[16] = l),
      (n[17] = g),
      (n[18] = k))
    : (k = n[18]);
  let A;
  n[19] === f
    ? (A = n[20])
    : ((A = f == null ? (0, Z.jsx)(h, {}) : (0, Z.jsx)(m, {})),
      (n[19] = f),
      (n[20] = A));
  let j;
  n[21] !== O || n[22] !== k || n[23] !== A
    ? ((j = (0, Z.jsxs)(s, {
        color: `ghostAccent`,
        size: `toolbar`,
        onClick: k,
        children: [A, O],
      })),
      (n[21] = O),
      (n[22] = k),
      (n[23] = A),
      (n[24] = j))
    : (j = n[24]);
  let M;
  n[25] !== u || n[26] !== r || n[27] !== b || n[28] !== l
    ? ((M = r
        ? null
        : (0, Z.jsx)(s, {
            "aria-label": u.formatMessage({
              id: `chatgptConversations.header.dismissUpgrade`,
              defaultMessage: `Dismiss upgrade reminder`,
              description: `Dismiss the chat header subscription offer for 24 hours`,
            }),
            color: `ghost`,
            size: `composerSm`,
            uniform: !0,
            onClick: () => {
              (b(q.CHATGPT_SUBSCRIPTION_UPSELL_ACTION_DISMISSED),
                l.set(Q, Date.now() + 864e5));
            },
            children: (0, Z.jsx)(C, {}),
          })),
      (n[25] = u),
      (n[26] = r),
      (n[27] = b),
      (n[28] = l),
      (n[29] = M))
    : (M = n[29]);
  let N;
  return (
    n[30] !== j || n[31] !== M
      ? ((N = (0, Z.jsx)(W.HeaderAction, {
          actionId: `chatgpt-header-upgrade`,
          align: `end`,
          order: 80,
          children: (0, Z.jsxs)(`div`, {
            className: `flex items-center gap-1 select-none`,
            children: [j, M],
          }),
        })),
        (n[30] = j),
        (n[31] = M),
        (n[32] = N))
      : (N = n[32]),
    N
  );
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = D()),
      de(),
      S(),
      (X = y()),
      u(),
      be(),
      E(),
      f(),
      F(),
      d(),
      O(),
      re(),
      ce(),
      R(),
      L(),
      ie(),
      _(),
      o(),
      a(),
      n(),
      te(),
      le(),
      G(),
      z(),
      fe(),
      (Z = x()),
      (Q = l(`chatgpt-header-upgrade-dismissed-until`, null)));
  }))();
}
$();
export { Se as ChatGptHeaderUpgrade };
//# sourceMappingURL=chatgpt-header-upgrade-1a9cc5608e47.js.map
