import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  FG as n,
  HMt as r,
  Nin as i,
  Oin as a,
  PG as o,
  Y5t as s,
  bE as c,
  cfn as l,
  d7t as u,
  dYt as d,
  eln as f,
  qMt as p,
  sfn as m,
  t7t as h,
  uYt as g,
  xE as _,
} from "./app-shared-122c56612a72.js";
import {
  Bwt as v,
  DTt as y,
  Vwt as b,
  dF as x,
  fF as S,
} from "./app-initial-69cd8dbddec5.js";
import { n as C, t as w } from "./billing-pricing-3e016ebd634c.js";
import { i as T, r as E } from "./shell-c29543a27c93.js";
import {
  a as D,
  c as O,
  i as k,
  r as A,
  s as j,
} from "./return-d30332168b79.js";
import {
  a as M,
  i as N,
  n as P,
  o as F,
  s as I,
  t as L,
} from "./one-time-session-f96c0ad93a06.js";
import {
  a as R,
  c as z,
  o as B,
  s as V,
  t as H,
} from "./rate-limit-reset-checkout-60098665b80a.js";
function U() {
  let e = (0, Y.c)(5),
    { accountId: t, userId: r, isLoading: i } = n();
  if (i || t == null || r == null) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Z.jsx)(j, { loading: !0, onRetry: W })), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let a = `${t}:${r}`,
    o;
  return (
    e[1] !== t || e[2] !== a || e[3] !== r
      ? ((o = (0, Z.jsx)(G, { accountId: t, userId: r }, a)),
        (e[1] = t),
        (e[2] = a),
        (e[3] = r),
        (e[4] = o))
      : (o = e[4]),
    o
  );
}
function W() {}
function G(e) {
  let n = (0, Y.c)(37),
    { accountId: r, userId: a } = e,
    [o] = u(),
    s = p(),
    c = _(),
    l = h(`/`),
    f;
  n[0] !== l || n[1] !== o
    ? ((f = y(o.get(`return_to`), l)), (n[0] = l), (n[1] = o), (n[2] = f))
    : (f = n[2]);
  let m = f,
    [g] = (0, X.useState)(K),
    v;
  n[3] !== r || n[4] !== g || n[5] !== a
    ? ((v = [`rate-limit-reset-checkout`, r, a, g]),
      (n[3] = r),
      (n[4] = g),
      (n[5] = a),
      (n[6] = v))
    : (v = n[6]);
  let S;
  n[7] !== r ||
  n[8] !== g ||
  n[9] !== c ||
  n[10] !== m ||
  n[11] !== s ||
  n[12] !== a
    ? ((S = async (e) => {
        let { signal: t } = e,
          n = await F(r, a, t),
          i = n?.account.plan_type;
        if (
          n?.account.structure !== `personal` ||
          n.entitlement.has_active_subscription !== !0 ||
          !z(i)
        )
          return { status: `unavailable` };
        let o = R(i);
        if (
          o == null ||
          s.getLayer(`766733809`, { disableExposureLog: !0 }).get(o, !1) !== !0
        )
          return { status: `unavailable` };
        let l = s.getContext().user.country?.trim().toUpperCase();
        if (l == null || !b(l))
          throw Error(`Reset checkout billing country is unavailable`);
        let u = await w({
            country: l,
            isPricingEnabled: (e) => s.getLayer(`3768341700`).get(e, !1),
            signal: t,
          }),
          d = N(u.currency_config.symbol_code);
        if (d == null)
          throw Error(`Reset checkout billing currency is unavailable`);
        let f = M(n, {
            country: l,
            localCurrency: d,
            useSubscriptionCurrency: !0,
          }),
          p = H({
            billingDetails: f,
            planType: i,
            purchaseAttemptId: g,
            checkoutAppearance: c ? `dark` : `light`,
            cancelUrl: new URL(m, window.location.origin).href,
          }),
          h = await x(`chatgpt_checkout`),
          _ = await L({
            accountId: r,
            requestBody: p,
            integrityHeaders: h,
            signal: t,
          });
        if (_ == null) return { status: `uncertain` };
        if (!V(_))
          throw Error(`The checkout session was not created for a usage reset`);
        return (
          k(_.checkout_session_id, r, a, m),
          { status: `checkout`, response: _ }
        );
      }),
      (n[7] = r),
      (n[8] = g),
      (n[9] = c),
      (n[10] = m),
      (n[11] = s),
      (n[12] = a),
      (n[13] = S))
    : (S = n[13]);
  let C;
  n[14] !== v || n[15] !== S
    ? ((C = {
        queryKey: v,
        queryFn: S,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnMount: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (n[14] = v),
      (n[15] = S),
      (n[16] = C))
    : (C = n[16]);
  let { data: T, error: O, isPending: A, refetch: P } = d(C);
  if (T?.status === `checkout`) {
    let e = `/checkout/${T.response.processor_entity}/${T.response.checkout_session_id}?${o}`,
      r;
    return (
      n[17] === e
        ? (r = n[18])
        : ((r = (0, Z.jsx)(t, { to: e, replace: !0 })),
          (n[17] = e),
          (n[18] = r)),
      r
    );
  }
  if (T?.status === `unavailable`) {
    let e;
    return (
      n[19] === m
        ? (e = n[20])
        : ((e = (0, Z.jsx)(q, { path: m })), (n[19] = m), (n[20] = e)),
      e
    );
  }
  if (T?.status === `uncertain`) {
    let e;
    n[21] === m ? (e = n[22]) : ((e = () => D(m)), (n[21] = m), (n[22] = e));
    let t;
    n[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(`p`, {
          role: `status`,
          children: (0, Z.jsx)(i, {
            id: `checkout.resetCreationUncertain`,
            defaultMessage: `We couldn’t confirm whether checkout was created. Check your billing activity before starting another purchase`,
            description: `A usage reset checkout creation had an unknown outcome; no second payment session is started automatically`,
          }),
        })),
        (n[23] = t))
      : (t = n[23]);
    let r;
    return (
      n[24] !== m || n[25] !== e
        ? ((r = (0, Z.jsx)(E, { returnPath: m, onBack: e, children: t })),
          (n[24] = m),
          (n[25] = e),
          (n[26] = r))
        : (r = n[26]),
      r
    );
  }
  let I;
  n[27] === m ? (I = n[28]) : ((I = () => D(m)), (n[27] = m), (n[28] = I));
  let B;
  n[29] === P ? (B = n[30]) : ((B = () => void P()), (n[29] = P), (n[30] = B));
  let U;
  return (
    n[31] !== O || n[32] !== A || n[33] !== m || n[34] !== I || n[35] !== B
      ? ((U = (0, Z.jsx)(j, {
          loading: A,
          error: O,
          returnPath: m,
          onBack: I,
          onRetry: B,
        })),
        (n[31] = O),
        (n[32] = A),
        (n[33] = m),
        (n[34] = I),
        (n[35] = B),
        (n[36] = U))
      : (U = n[36]),
    U
  );
}
function K() {
  return crypto.randomUUID();
}
function q(e) {
  let t = (0, Y.c)(4),
    { path: n } = e,
    r,
    i;
  (t[0] === n
    ? ((r = t[1]), (i = t[2]))
    : ((r = () => D(n)), (i = [n]), (t[0] = n), (t[1] = r), (t[2] = i)),
    (0, X.useEffect)(r, i));
  let a;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Z.jsx)(j, { loading: !0, onRetry: J })), (t[3] = a))
      : (a = t[3]),
    a
  );
}
function J() {}
var Y, X, Z;
function Q() {
  return (Q = e(() => {
    ((Y = m()),
      v(),
      B(),
      g(),
      (X = l()),
      a(),
      s(),
      o(),
      S(),
      r(),
      c(),
      C(),
      O(),
      P(),
      I(),
      T(),
      A(),
      (Z = f()));
  }))();
}
Q();
export { U as ResetPurchasePage };
//# sourceMappingURL=purchase-page-19d78327dfa1.js.map
