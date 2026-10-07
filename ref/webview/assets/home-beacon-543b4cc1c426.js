import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  FG as n,
  GJt as r,
  HMt as i,
  J7t as a,
  KJt as o,
  PG as s,
  Y5t as c,
  _7t as ee,
  cfn as l,
  f7t as u,
  m7t as te,
  n7t as ne,
  qMt as re,
  sfn as d,
  y7t as f,
  zPt as p,
} from "./app-shared-122c56612a72.js";
import {
  AFt as m,
  B0t as h,
  CFt as ie,
  DFt as ae,
  MFt as oe,
  OFt as g,
  PFt as _,
  QPt as se,
  SFt as v,
  TFt as ce,
  WFt as le,
  YPt as ue,
  ZPt as de,
  bFt as fe,
  kFt as pe,
  q0t as me,
  vFt as he,
  yFt as ge,
  zFt as _e,
} from "./app-initial-69cd8dbddec5.js";
import {
  Jy as ve,
  Tb as ye,
  Uy as y,
  Xy as be,
  Yy as xe,
  _b as b,
  bb as Se,
  eb as Ce,
  gb as x,
  hb as we,
  qy as S,
  tb as C,
  vb as Te,
  wb as Ee,
  yb as w,
} from "./app-primary-1a9a7a89414a.js";
function De({ accountId: e, authMethod: t, isAuthLoading: n }) {
  return !n && t === `chatgpt` && e != null;
}
function Oe({ isAuthLoading: e }) {
  return e;
}
function T(e, t, n) {
  return n == null
    ? `${e}:session:${t}`
    : `${e}:${t}:${n.conversationId}:${n.messageId}`;
}
function E(e, t, n, r) {
  if (r?.suppressLifecycle === !0) return !1;
  let i = T(t, n.beacon_id, r);
  return (
    !e.get(S).has(i) &&
    (e.set(S, (e) => {
      let t = new Set(e);
      return (t.add(i), t);
    }),
    pe(
      r == null
        ? { beacon: n, eventType: `view`, accountId: t }
        : { beacon: n, eventType: `view`, metadata: r },
    ),
    !0)
  );
}
function D(e, i) {
  let o = (0, O.c)(32),
    s = e === void 0 ? `codex` : e,
    {
      shouldSuppressFocusedModal: c,
      clientContext: l,
      clientContextReady: u,
    } = i === void 0 ? {} : i,
    d = c === void 0 ? b : c,
    p = u === void 0 || u,
    m = ne(),
    h = te(r),
    { accountId: g, authMethod: _, isLoading: v, userId: pe } = n(),
    { data: _e } = me(),
    ye = re(),
    y = f(t),
    be = f(Te),
    x = f(oe),
    S = f(ie),
    C = (0, k.useContext)(ve),
    w = f(ge),
    T = f(ce),
    E = ye.getContext().user?.customIDs?.account_id,
    D = g ?? _e?.id ?? E ?? pe ?? null,
    j = De({ accountId: D, authMethod: _, isAuthLoading: v }),
    M;
  o[0] === v
    ? (M = o[1])
    : ((M = Oe({ isAuthLoading: v })), (o[0] = v), (o[1] = M));
  let N = M,
    P =
      D == null
        ? null
        : Ee({
            accountId: D,
            locale: y.locale,
            navigationKey: m.key,
            pathname: m.pathname,
            product: s,
          }),
    F = ee(Ce, {
      accountId: D,
      locale: y.locale,
      pathname: m.pathname,
      product: s,
      shouldFetch: j,
      clientContext: l,
      clientContextReady: p,
      shouldSuppressFocusedModal: d,
      visitKey: P ?? ``,
    }),
    I = JSON.stringify([D, y.locale, m.pathname, s, P ?? ``, l]),
    L;
  o[2] === I
    ? (L = o[3])
    : ((L = { activeKey: I, cleanupGeneration: 0 }), (o[2] = I), (o[3] = L));
  let ke = (0, k.useRef)(L),
    R,
    z;
  (o[4] !== y.locale ||
  o[5] !== l ||
  o[6] !== m.pathname ||
  o[7] !== s ||
  o[8] !== I ||
  o[9] !== D ||
  o[10] !== h ||
  o[11] !== P
    ? ((R = () => {
        let e = ke.current,
          t = (e.cleanupGeneration += 1);
        return (
          (e.activeKey = I),
          () => {
            queueMicrotask(() => {
              (e.cleanupGeneration === t || e.activeKey !== I) &&
                (a(h, we, {
                  accountId: D,
                  locale: y.locale,
                  pathname: m.pathname,
                  product: s,
                  clientContext: l,
                  shouldSuppressFocusedModal: b,
                  visitKey: P ?? ``,
                }),
                a(h, le, P ?? ``));
            });
          }
        );
      }),
      (z = [y.locale, l, m.pathname, s, I, D, h, P]),
      (o[4] = y.locale),
      (o[5] = l),
      (o[6] = m.pathname),
      (o[7] = s),
      (o[8] = I),
      (o[9] = D),
      (o[10] = h),
      (o[11] = P),
      (o[12] = R),
      (o[13] = z))
    : ((R = o[12]), (z = o[13])),
    (0, k.useEffect)(R, z));
  let B = F.status === `selected` ? F.beacon : null,
    Ae =
      !x &&
      j &&
      ae({
        activeClaims: S,
        isCurrentHomeBeacon: !0,
        isHomepageTakeoverOwner: B != null && se(B),
        isPageContextUpsellSuppressionEnabled: T,
      }),
    je = !x && j && (w || Ae),
    V;
  o[14] !== x || o[15] !== T || o[16] !== S
    ? ((V =
        !x &&
        fe({ activeClaims: S, isPageContextUpsellSuppressionEnabled: T }).has(
          he.NonLegalBanners,
        )),
      (o[14] = x),
      (o[15] = T),
      (o[16] = S),
      (o[17] = V))
    : (V = o[17]);
  let Me = V,
    H = null;
  x ? (H = A) : j && !je && (H = B);
  let U;
  o[18] === H
    ? (U = o[19])
    : ((U = H != null && de(H) ? H : null), (o[18] = H), (o[19] = U));
  let W = U;
  W != null && Se(W) && !be && (W = null);
  let G;
  o[20] === H
    ? (G = o[21])
    : ((G = H != null && ue(H) ? H : null), (o[20] = H), (o[21] = G));
  let K = G,
    q;
  o[22] !== W || o[23] !== C
    ? ((q = xe(W != null && se(W), C)), (o[22] = W), (o[23] = C), (o[24] = q))
    : (q = o[24]);
  let { isPending: J, isUnavailable: Ne } = q;
  (W?.beacon_id === `codex_fast_mode_home_banner` &&
    l?.codex_fast_mode_eligible !== !0 &&
    (W = null),
    (J || Ne) && (W = null));
  let Pe = !x && j && F.status === `pending`,
    Fe = !x && j && (F.status === `pending` || F.status === `selected`),
    Y = N || (Fe && !Ne) || W != null || Me,
    X = x ? `debug` : D,
    Z = W != null,
    Q = !x && (N || Pe || J),
    $;
  return (
    o[25] !== W ||
    o[26] !== K ||
    o[27] !== Y ||
    o[28] !== X ||
    o[29] !== Z ||
    o[30] !== Q
      ? (($ = {
          accountId: X,
          beacon: W,
          containerBeacon: K,
          isEligible: Z,
          isLoading: Q,
          shouldSuppressVanillaPromos: Y,
        }),
        (o[25] = W),
        (o[26] = K),
        (o[27] = Y),
        (o[28] = X),
        (o[29] = Z),
        (o[30] = Q),
        (o[31] = $))
      : ($ = o[31]),
    $
  );
}
var O, k, A;
function j() {
  return (j = e(() => {
    ((O = d()),
      u(),
      (k = l()),
      c(),
      s(),
      g(),
      ye(),
      x(),
      C(),
      _e(),
      h(),
      y(),
      _(),
      be(),
      p(),
      v(),
      w(),
      o(),
      i(),
      (A = {
        type: `beacon_ui_response`,
        beacon_id: m,
        beacon_name: `Codex App Home Beacon Debug`,
        show_timing: `immediate`,
        ui_info: {
          type: `beacon_banner_info`,
          title: `Codex app home banner`,
          description: `Local debug preview`,
          informational_link: null,
          icon_image_url: null,
          icon_image_url_dark: null,
          icon_image_size: `large`,
          banner_position: null,
          banner_design: `default`,
          dismiss_variant: `dismiss_on_send`,
        },
        action_items: [
          {
            id: `learn_more`,
            action_v2: { action_enum: `open_url`, url: `/settings` },
            text: `Learn more`,
            type: `primary`,
            icon_url: null,
            description: null,
          },
        ],
      }));
  }))();
}
export { E as n, D as r, j as t };
//# sourceMappingURL=home-beacon-543b4cc1c426.js.map
