import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Bvt as n,
  FG as r,
  GJt as i,
  Gvt as a,
  HMt as o,
  KJt as s,
  PG as c,
  S0t as l,
  Y5t as u,
  _7t as ee,
  bE as d,
  cfn as f,
  dYt as te,
  eOt as ne,
  eln as p,
  f7t as m,
  i7t as re,
  jjt as h,
  kjt as g,
  m7t as ie,
  n7t as ae,
  qMt as oe,
  rOt as _,
  sfn as v,
  t7t as y,
  uYt as b,
  vYt as x,
  xE as se,
} from "./app-shared-122c56612a72.js";
import { dF as ce, fF as S } from "./app-initial-69cd8dbddec5.js";
import { f as le, y as C } from "./plan-names-c0397f7cf7f2.js";
import { n as w, t as T } from "./secure-form-status-d69769843fcd.js";
import { a as E, i as ue, n as D, r as O } from "./policy-1fcace2828ea.js";
import { i as k, r as de } from "./checkout-page-c9dde35a8486.js";
import { A, i as j, k as fe, r as M } from "./shell-c29543a27c93.js";
import { d as pe, u as N } from "./session-3d8f3afe963f.js";
function P() {
  let e = (0, L.c)(15),
    n = r(),
    i = ae(),
    a = y(i);
  if (!n.isLoading && n.requiresAuth && !n.authMethod) {
    let n;
    e[0] === a
      ? (n = e[1])
      : ((n = D(new URL(a, window.location.origin))), (e[0] = a), (e[1] = n));
    let r;
    return (
      e[2] === n
        ? (r = e[3])
        : ((r = (0, z.jsx)(t, { to: n, replace: !0 })), (e[2] = n), (e[3] = r)),
      r
    );
  }
  if (n.accountId == null || n.userId == null) {
    let t;
    return (
      e[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, z.jsx)(M, {
            children: (0, z.jsx)(T, {
              kind: `payment`,
              loading: !0,
              onRetry: F,
            }),
          })),
          (e[4] = t))
        : (t = e[4]),
      t
    );
  }
  let o;
  e[5] === i.search
    ? (o = e[6])
    : ((o = O(i.search)), (e[5] = i.search), (e[6] = o));
  let { loginHint: s, searchWithoutLoginHint: c } = o;
  if (s != null) {
    let n;
    return (
      e[7] !== i.hash || e[8] !== i.pathname || e[9] !== c
        ? ((n = (0, z.jsx)(t, {
            to: { pathname: i.pathname, search: c, hash: i.hash },
            replace: !0,
          })),
          (e[7] = i.hash),
          (e[8] = i.pathname),
          (e[9] = c),
          (e[10] = n))
        : (n = e[10]),
      n
    );
  }
  let l = `${n.userId}:${n.accountId}`,
    u;
  return (
    e[11] !== n.accountId || e[12] !== n.userId || e[13] !== l
      ? ((u = (0, z.jsx)(I, { accountId: n.accountId, userId: n.userId }, l)),
        (e[11] = n.accountId),
        (e[12] = n.userId),
        (e[13] = l),
        (e[14] = u))
      : (u = e[14]),
    u
  );
}
function F() {}
function I(e) {
  let r = (0, L.c)(63),
    { accountId: a, userId: o } = e,
    s = ie(i),
    c = re(),
    u = oe(),
    d = ae(),
    f = se(),
    [p] = (0, R.useState)(me),
    { data: m, isLoading: h, error: _ } = ee(ne, a),
    v = m?.accounts[a],
    b;
  r[0] !== v || r[1] !== m
    ? ((b =
        m != null && v == null
          ? Error(`Selected checkout account is unavailable`)
          : null),
      (r[0] = v),
      (r[1] = m),
      (r[2] = b))
    : (b = r[2]);
  let x = b,
    S = v?.entitlement.has_active_subscription === !0,
    { promoCode: C, promoCampaign: w } = O(d.search),
    E =
      w ??
      le(`plus`, v?.account.plan_type, v?.eligible_promo_campaigns?.plus)?.id,
    {
      data: D,
      error: k,
      isFetching: A,
      isLoading: j,
      refetch: N,
    } = te({
      queryKey: [`paypal-promotion`, a, o, E, w != null],
      enabled: v != null && !S && E != null,
      queryFn: (e) => {
        let { signal: t } = e;
        return n.safeGet(`/promo_campaign/check_coupon`, {
          parameters: {
            query: { coupon: E ?? ``, is_coupon_from_query_param: w != null },
          },
          additionalHeaders: { "ChatGPT-Account-ID": a, [l]: a },
          signal: t,
        });
      },
      staleTime: 0,
      retry: !1,
      refetchOnWindowFocus: !1,
    }),
    P = E == null || D?.state === `eligible`,
    F = v != null && !S && !j && !A && P && k == null,
    I;
  r[3] !== F || r[4] !== u
    ? ((I =
        F && u.getLayer(`662604060`).get(`paypal_promo_checkout_enabled`, !1)),
      (r[3] = F),
      (r[4] = u),
      (r[5] = I))
    : (I = r[5]);
  let B = I,
    V = ue({
      promoCode: C,
      eligibleCampaign: D?.state === `eligible` ? D.coupon : void 0,
      isCampaignFromQueryParam: w != null,
    }),
    H;
  r[6] === d.search
    ? (H = r[7])
    : ((H = { pathname: `/`, search: d.search, hash: `#pricing` }),
      (r[6] = d.search),
      (r[7] = H));
  let U = y(H),
    W;
  r[8] !== a || r[9] !== p || r[10] !== V || r[11] !== o
    ? ((W = [`paypal-checkout-create`, a, o, p, V]),
      (r[8] = a),
      (r[9] = p),
      (r[10] = V),
      (r[11] = o),
      (r[12] = W))
    : (W = r[12]);
  let G;
  r[13] !== a ||
  r[14] !== p ||
  r[15] !== U ||
  r[16] !== f ||
  r[17] !== d.search ||
  r[18] !== V
    ? ((G = async (e) => {
        let { signal: t } = e,
          r = await ce(`chatgpt_checkout`);
        t.throwIfAborted();
        let i = await n.safePost(`/payments/checkout`, {
          requestBody: {
            ...V,
            checkout_appearance: f ? `dark` : `light`,
            cancel_url: new URL(U, window.location.origin).href,
            purchase_attempt_id: p,
          },
          additionalHeaders: { ...r, "ChatGPT-Account-ID": a, [l]: a },
          signal: t,
        });
        return (
          t.throwIfAborted(),
          `tag` in i &&
            i.tag === `custom_checkout_session` &&
            pe(i.checkout_session_id, d.search),
          i
        );
      }),
      (r[13] = a),
      (r[14] = p),
      (r[15] = U),
      (r[16] = f),
      (r[17] = d.search),
      (r[18] = V),
      (r[19] = G))
    : (G = r[19]);
  let K;
  r[20] !== B || r[21] !== W || r[22] !== G
    ? ((K = {
        queryKey: W,
        enabled: B,
        queryFn: G,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (r[20] = B),
      (r[21] = W),
      (r[22] = G),
      (r[23] = K))
    : (K = r[23]);
  let { data: q, error: J, isFetching: he, refetch: Y } = te(K);
  if (S) {
    let e;
    r[24] === d.search
      ? (e = r[25])
      : ((e = new URLSearchParams(d.search)),
        e.set(`plan`, `plus`),
        (r[24] = d.search),
        (r[25] = e));
    let n = `/pricing-plan?${e}`,
      i;
    return (
      r[26] === n
        ? (i = r[27])
        : ((i = (0, z.jsx)(t, { to: n, replace: !0 })),
          (r[26] = n),
          (r[27] = i)),
      i
    );
  }
  if ((k != null || (D != null && !P)) && !A) {
    let e;
    r[28] === N
      ? (e = r[29])
      : ((e = () => void N()), (r[28] = N), (r[29] = e));
    let t;
    return (
      r[30] !== k || r[31] !== e
        ? ((t = (0, z.jsx)(M, {
            children: (0, z.jsx)(T, {
              kind: `payment`,
              loading: !1,
              error: k,
              onRetry: e,
            }),
          })),
          (r[30] = k),
          (r[31] = e),
          (r[32] = t))
        : (t = r[32]),
      t
    );
  }
  if (F && !B) {
    let e;
    r[33] !== d.hash || r[34] !== d.search
      ? ((e = { pathname: `/purchase/plus`, search: d.search, hash: d.hash }),
        (r[33] = d.hash),
        (r[34] = d.search),
        (r[35] = e))
      : (e = r[35]);
    let n = w == null && D?.state === `eligible` ? D.coupon : void 0,
      i;
    r[36] === n
      ? (i = r[37])
      : ((i = { paypalPromoCampaign: n }), (r[36] = n), (r[37] = i));
    let a;
    return (
      r[38] !== i || r[39] !== e
        ? ((a = (0, z.jsx)(t, { to: e, state: i, replace: !0 })),
          (r[38] = i),
          (r[39] = e),
          (r[40] = a))
        : (a = r[40]),
      a
    );
  }
  if (J != null && !he) {
    let e = J instanceof g ? J.errorCode : void 0,
      t = J instanceof g ? J.diagnosticError?.message : J.message,
      n;
    r[41] === c
      ? (n = r[42])
      : ((n = () => void c(`/purchase/plus`)), (r[41] = c), (r[42] = n));
    let i;
    r[43] === Y
      ? (i = r[44])
      : ((i = () => void Y()), (r[43] = Y), (r[44] = i));
    let a;
    return (
      r[45] !== n || r[46] !== i || r[47] !== e || r[48] !== t
        ? ((a = (0, z.jsx)(M, {
            children: (0, z.jsx)(fe, {
              errorCode: e,
              errorMessage: t,
              onContinue: n,
              onRetry: i,
            }),
          })),
          (r[45] = n),
          (r[46] = i),
          (r[47] = e),
          (r[48] = t),
          (r[49] = a))
        : (a = r[49]),
      a
    );
  }
  if (q != null && `tag` in q && q.tag === `custom_checkout_session`) {
    let e = `/checkout/${q.processor_entity}/${q.checkout_session_id}${d.search}`,
      n;
    r[50] === V
      ? (n = r[51])
      : ((n = { checkoutRequest: V }), (r[50] = V), (r[51] = n));
    let i = n,
      a;
    return (
      r[52] !== i || r[53] !== e
        ? ((a = (0, z.jsx)(t, { to: e, state: i, replace: !0 })),
          (r[52] = i),
          (r[53] = e),
          (r[54] = a))
        : (a = r[54]),
      a
    );
  }
  if (q != null && `url` in q && q.url != null) {
    let e;
    return (
      r[55] === q.url
        ? (e = r[56])
        : ((e = (0, z.jsx)(de, { url: q.url })), (r[55] = q.url), (r[56] = e)),
      e
    );
  }
  let X = h || (_ == null && x == null),
    Z = _ ?? x,
    Q;
  r[57] === s.queryClient
    ? (Q = r[58])
    : ((Q = () => {
        s.queryClient.invalidateQueries({
          queryKey: [`usage-settings`, `accounts-check`],
        });
      }),
      (r[57] = s.queryClient),
      (r[58] = Q));
  let $;
  return (
    r[59] !== Q || r[60] !== X || r[61] !== Z
      ? (($ = (0, z.jsx)(M, {
          children: (0, z.jsx)(T, {
            kind: `payment`,
            loading: X,
            error: Z,
            onRetry: Q,
          }),
        })),
        (r[59] = Q),
        (r[60] = X),
        (r[61] = Z),
        (r[62] = $))
      : ($ = r[62]),
    $
  );
}
function me() {
  return crypto.randomUUID();
}
var L, R, z;
function B() {
  return (B = e(() => {
    ((L = v()),
      N(),
      A(),
      E(),
      C(),
      b(),
      m(),
      x(),
      (R = f()),
      u(),
      _(),
      c(),
      S(),
      a(),
      s(),
      o(),
      d(),
      h(),
      w(),
      k(),
      j(),
      (z = p()));
  }))();
}
B();
export { P as PaypalPurchasePage };
//# sourceMappingURL=purchase-page-1daec3a71ae3.js.map
