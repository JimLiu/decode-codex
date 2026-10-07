import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Bvt as n,
  FG as r,
  Gvt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  PG as l,
  Y5t as u,
  YS as d,
  bjt as ee,
  d7t as f,
  dYt as te,
  eln as p,
  i7t as ne,
  n7t as re,
  qS as ie,
  sfn as m,
  t7t as ae,
  uYt as h,
  vjt as oe,
} from "./app-shared-122c56612a72.js";
import {
  $wt as se,
  DTt as ce,
  SWt as g,
  Wwt as _,
  _9 as le,
  dF as v,
  dTt as y,
  fF as b,
  nTt as ue,
  v9 as x,
  xWt as de,
} from "./app-initial-69cd8dbddec5.js";
import { Ev as fe, Sv as S, Tv as C } from "./app-primary-1a9a7a89414a.js";
import { n as w, t as pe } from "./secure-form-status-d69769843fcd.js";
import { r as T, t as E } from "./pure-98fbcd3a7769.js";
import { i as D, r as me } from "./shell-c29543a27c93.js";
import { n as he, r as O } from "./education-return-7a5de250c921.js";
import {
  a as ge,
  f as _e,
  i as k,
  l as ve,
  s as A,
  u as j,
} from "./session-3d8f3afe963f.js";
function M() {
  let e = (0, Se.c)(14),
    [n] = f(),
    i = ae(`/`),
    a,
    o;
  e[0] !== n || e[1] !== i
    ? ((a = new URL(i, window.location.origin)),
      (o = S(n, a)),
      (e[0] = n),
      (e[1] = i),
      (e[2] = a),
      (e[3] = o))
    : ((a = e[2]), (o = e[3]));
  let s = o,
    { accountId: c } = r(),
    l;
  e[4] === n
    ? (l = e[5])
    : ((l = k.safeParse({
        processorEntity: n.get(`processor_entity`),
        checkoutSessionId: n.get(`stripe_session_id`),
      })),
      (e[4] = n),
      (e[5] = l));
  let u = l;
  if (!u.success) {
    let n;
    return (
      e[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, P.jsx)(t, { to: de(), replace: !0 })), (e[6] = n))
        : (n = e[6]),
      n
    );
  }
  if (c == null) {
    let t;
    return (
      e[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, P.jsx)(le, {})), (e[7] = t))
        : (t = e[7]),
      t
    );
  }
  let d;
  return (
    e[8] !== c || e[9] !== a || e[10] !== s || e[11] !== n || e[12] !== u.data
      ? ((d = (0, P.jsx)(N, {
          accountId: c,
          route: u.data,
          params: n,
          appBaseUrl: a,
          beaconReturnPath: s,
        })),
        (e[8] = c),
        (e[9] = a),
        (e[10] = s),
        (e[11] = n),
        (e[12] = u.data),
        (e[13] = d))
      : (d = e[13]),
    d
  );
}
function N(e) {
  let i = (0, Se.c)(111),
    {
      accountId: s,
      route: c,
      params: l,
      appBaseUrl: u,
      beaconReturnPath: d,
    } = e,
    f = r(),
    p = ne(),
    m = re().state,
    h = ae(`/`),
    oe = ae(`/payments/success-team`),
    g;
  i[0] === l
    ? (g = i[1])
    : ((g = l.get(`redirectResult`)), (i[0] = l), (i[1] = g));
  let v = g,
    y;
  i[2] === l
    ? (y = i[3])
    : ((y = l.get(`conditional_offer_preflight`)), (i[2] = l), (i[3] = y));
  let b = y === `true`,
    x = v != null || b,
    S;
  i[4] === l
    ? (S = i[5])
    : ((S = l.get(`wallet_covered`)), (i[4] = l), (i[5] = S));
  let C = S === `true`,
    w;
  i[6] !== b ||
  i[7] !== v ||
  i[8] !== c.checkoutSessionId ||
  i[9] !== c.processorEntity
    ? ((w = [
        `checkout-payment-continuation`,
        c.processorEntity,
        c.checkoutSessionId,
        v,
        b,
      ]),
      (i[6] = b),
      (i[7] = v),
      (i[8] = c.checkoutSessionId),
      (i[9] = c.processorEntity),
      (i[10] = w))
    : (w = i[10]);
  let T;
  i[11] !== s || i[12] !== b || i[13] !== v || i[14] !== c
    ? ((T = async (e) => {
        let { signal: t } = e;
        if (b)
          return xe(c, t).then(
            () => ({
              accountId: s,
              response: { status: `pending` },
              failed: !1,
            }),
            () => ({ accountId: s, response: null, failed: !0 }),
          );
        if (v == null) throw Error(`Invalid payment return`);
        return n
          .safePost(`/payments/checkout/custom_payment_method/continue`, {
            requestBody: {
              checkout_session_id: c.checkoutSessionId,
              action_result: { redirectResult: v },
            },
            signal: t,
          })
          .then(
            (e) => ({ accountId: s, response: e, failed: !1 }),
            () => ({ accountId: s, response: null, failed: !0 }),
          );
      }),
      (i[11] = s),
      (i[12] = b),
      (i[13] = v),
      (i[14] = c),
      (i[15] = T))
    : (T = i[15]);
  let E;
  i[16] !== x || i[17] !== w || i[18] !== T
    ? ((E = {
        queryKey: w,
        enabled: x,
        queryFn: T,
        staleTime: 1 / 0,
        retry: !1,
        refetchOnMount: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (i[16] = x),
      (i[17] = w),
      (i[18] = T),
      (i[19] = E))
    : (E = i[19]);
  let { data: D, isPending: O, refetch: k } = te(E),
    A = D != null && D.accountId !== s,
    j = D?.response?.status === `pending` || D?.response?.status === `success`,
    M;
  i[20] !== j || i[21] !== l || i[22] !== v
    ? ((M = (v != null && j) || l.get(`pending`) === `true`),
      (i[20] = j),
      (i[21] = l),
      (i[22] = v),
      (i[23] = M))
    : (M = i[23]);
  let N = M,
    F,
    I,
    L;
  if (i[24] !== s || i[25] !== c) {
    let e = ge(s, c);
    ((F = te),
      (I = e),
      (L = [...e.queryKey, `verification`]),
      (i[24] = s),
      (i[25] = c),
      (i[26] = F),
      (i[27] = I),
      (i[28] = L));
  } else ((F = i[26]), (I = i[27]), (L = i[28]));
  let R;
  i[29] !== c.checkoutSessionId || i[30] !== c.processorEntity || i[31] !== N
    ? ((R = async (e) => {
        let { signal: t } = e;
        for (let e = 0; ; e++) {
          t.throwIfAborted();
          let r = await n.safeGet(
            `/payments/checkout/{processor_entity}/{checkout_session_id}`,
            {
              parameters: {
                path: {
                  processor_entity: c.processorEntity,
                  checkout_session_id: c.checkoutSessionId,
                },
              },
              signal: t,
            },
          );
          if (
            r.tag !== `custom_checkout_session` ||
            r.status !== `open` ||
            N ||
            (r.checkout_kind === _.StandaloneCredit &&
              r.credit_payment_state != null &&
              (r.checkout_provider === `open_ai` ||
                ue(r.credit_payment_state) !== `succeeded`)) ||
            e === 2
          )
            return r;
          await new Promise(ye);
        }
      }),
      (i[29] = c.checkoutSessionId),
      (i[30] = c.processorEntity),
      (i[31] = N),
      (i[32] = R))
    : (R = i[32]);
  let Ce = !C && !A && (!x || j),
    z;
  i[33] !== j || i[34] !== N
    ? ((z = (e) => {
        let t = e.state.data;
        return be(t) === `processing` || (e.state.data == null && j)
          ? 5e3
          : e.state.data?.tag !== `custom_checkout_session` ||
              e.state.data.status !== `open`
            ? !1
            : N
              ? 5e3
              : !1;
      }),
      (i[33] = j),
      (i[34] = N),
      (i[35] = z))
    : (z = i[35]);
  let we;
  i[36] !== R || i[37] !== Ce || i[38] !== z || i[39] !== I || i[40] !== L
    ? ((we = {
        ...I,
        queryKey: L,
        staleTime: 0,
        queryFn: R,
        enabled: Ce,
        refetchInterval: z,
      }),
      (i[36] = R),
      (i[37] = Ce),
      (i[38] = z),
      (i[39] = I),
      (i[40] = L),
      (i[41] = we))
    : (we = i[41]);
  let { data: B, error: V, isPending: Te, refetch: Ee, isFetching: H } = F(we),
    U = B?.tag === `custom_checkout_session` ? B.status : void 0,
    De;
  i[42] === B ? (De = i[43]) : ((De = be(B)), (i[42] = B), (i[43] = De));
  let W = De,
    G,
    K;
  if (
    i[44] !== u ||
    i[45] !== W ||
    i[46] !== l ||
    i[47] !== h ||
    i[48] !== c.checkoutSessionId ||
    i[49] !== c.processorEntity ||
    i[50] !== B ||
    i[51] !== C
  ) {
    K = fe(
      l,
      ee(
        l,
        new URLSearchParams({
          processor_entity: c.processorEntity,
          stripe_session_id: c.checkoutSessionId,
        }),
      ),
      u,
    );
    let e = ve(l);
    (e.size === 0 && _e(c.checkoutSessionId, e),
      e.forEach((e, t) => K.append(t, e)),
      C && K.set(`wallet_covered`, `true`));
    let t = l.get(`return_to`);
    (t != null && K.set(`return_to`, t),
      ((B?.tag === `custom_checkout_session` &&
        B.checkout_kind === _.StandaloneCredit) ||
        (B?.tag === `hosted_checkout_session` && W != null)) &&
        K.set(`checkout_kind`, _.StandaloneCredit));
    let n =
      B?.tag === `custom_checkout_session` && B.confirm_return_url != null
        ? new URL(B.confirm_return_url, window.location.origin).searchParams
        : null;
    for (let e of [`plan_type`, `campaign`]) {
      let t = n?.get(e) ?? l.get(e);
      t != null && K.set(e, t);
    }
    let r = l.get(`account_id`),
      a;
    (i[54] !== l || i[55] !== h || i[56] !== B
      ? ((a =
          B?.tag === `custom_checkout_session` &&
          B.checkout_kind === _.RateLimitReset
            ? ce(l.get(`return_to`), h)
            : null),
        (i[54] = l),
        (i[55] = h),
        (i[56] = B),
        (i[57] = a))
      : (a = i[57]),
      (G = a),
      r != null && K.set(`account_id`, r),
      (i[44] = u),
      (i[45] = W),
      (i[46] = l),
      (i[47] = h),
      (i[48] = c.checkoutSessionId),
      (i[49] = c.processorEntity),
      (i[50] = B),
      (i[51] = C),
      (i[52] = G),
      (i[53] = K));
  } else ((G = i[52]), (K = i[53]));
  if (
    !A &&
    (C ||
      (B?.tag === `hosted_checkout_session` && W === `succeeded`) ||
      (B?.tag === `custom_checkout_session` &&
        B.checkout_provider === `open_ai` &&
        U === `open` &&
        W === `succeeded`) ||
      (U === `complete` && (W == null || W === `succeeded`)) ||
      (D?.response?.status === `success` &&
        B?.tag === `custom_checkout_session` &&
        B.status !== `expired`))
  ) {
    let e =
        B?.tag === `custom_checkout_session` &&
        B.checkout_kind === _.RateLimitReset
          ? `/payments/success-rate-limit-reset`
          : `/payments/success`,
      n;
    i[58] !== oe || i[59] !== l || i[60] !== K || i[61] !== B || i[62] !== e
      ? ((n =
          B?.tag === `custom_checkout_session`
            ? (se(B, l, oe) ?? `${e}?${K}`)
            : `${e}?${K}`),
        (i[58] = oe),
        (i[59] = l),
        (i[60] = K),
        (i[61] = B),
        (i[62] = e),
        (i[63] = n))
      : (n = i[63]);
    let r;
    return (
      i[64] === n
        ? (r = i[65])
        : ((r = (0, P.jsx)(t, { to: n, replace: !0 })),
          (i[64] = n),
          (i[65] = r)),
      r
    );
  }
  let q =
    A ||
    (D != null && !j) ||
    U === `expired` ||
    W === `failed` ||
    W === `requires_action`;
  if (!q && V == null && (x ? O : Te)) {
    let e;
    return (
      i[66] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, P.jsx)(le, {})), (i[66] = e))
        : (e = i[66]),
      e
    );
  }
  let Oe = G ?? d ?? void 0,
    J;
  i[67] !== A ||
  i[68] !== f ||
  i[69] !== d ||
  i[70] !== m?.checkoutReturnLocation ||
  i[71] !== G ||
  i[72] !== c ||
  i[73] !== B
    ? ((J =
        !A && G == null && d == null && m?.checkoutReturnLocation == null
          ? he(B, c.checkoutSessionId, f)
          : void 0),
      (i[67] = A),
      (i[68] = f),
      (i[69] = d),
      (i[70] = m?.checkoutReturnLocation),
      (i[71] = G),
      (i[72] = c),
      (i[73] = B),
      (i[74] = J))
    : (J = i[74]);
  let Y;
  i[75] === G
    ? (Y = i[76])
    : ((Y = G == null ? void 0 : () => window.location.assign(G)),
      (i[75] = G),
      (i[76] = Y));
  let X;
  i[77] !== A ||
  i[78] !== j ||
  i[79] !== D?.failed ||
  i[80] !== O ||
  i[81] !== W ||
  i[82] !== V ||
  i[83] !== q ||
  i[84] !== x ||
  i[85] !== H ||
  i[86] !== Te ||
  i[87] !== p ||
  i[88] !== Ee ||
  i[89] !== k ||
  i[90] !== N
    ? ((X =
        (N || W === `processing`) && !q && (V == null || j)
          ? (0, P.jsx)(`p`, {
              role: `status`,
              children: (0, P.jsx)(o, {
                id: `checkout.paymentPending`,
                defaultMessage: `Your payment is still processing. We’ll check for confirmation automatically.`,
                description: `The payment provider has not reported a final outcome. The page polls server-owned status without submitting another payment.`,
              }),
            })
          : (0, P.jsx)(pe, {
              kind: `payment`,
              loading: !q && ((x && O) || Te || H),
              error: V ?? (q ? Error(`Payment verification failed`) : void 0),
              onRetry: () => {
                A ? p(de()) : D?.failed ? k() : Ee();
              },
            })),
      (i[77] = A),
      (i[78] = j),
      (i[79] = D?.failed),
      (i[80] = O),
      (i[81] = W),
      (i[82] = V),
      (i[83] = q),
      (i[84] = x),
      (i[85] = H),
      (i[86] = Te),
      (i[87] = p),
      (i[88] = Ee),
      (i[89] = k),
      (i[90] = N),
      (i[91] = X))
    : (X = i[91]);
  let Z;
  i[92] !== A ||
  i[93] !== u ||
  i[94] !== W ||
  i[95] !== H ||
  i[96] !== p ||
  i[97] !== l ||
  i[98] !== G ||
  i[99] !== c ||
  i[100] !== U ||
  i[101] !== N
    ? ((Z =
        U === `open` && !A && !N && W !== `processing` && !H
          ? (0, P.jsx)(a, {
              onClick: () => {
                let e = fe(l, new URLSearchParams(), u);
                (G != null && e.set(`return_to`, G),
                  p(
                    `/checkout/${c.processorEntity}/${c.checkoutSessionId}${e.size === 0 ? `` : `?${e}`}`,
                    { replace: !0 },
                  ));
              },
              children: (0, P.jsx)(o, {
                id: `checkout.resumePayment`,
                defaultMessage: `Return to payment details`,
                description: `Return to the existing unpaid checkout after payment verification did not report completion`,
              }),
            })
          : null),
      (i[92] = A),
      (i[93] = u),
      (i[94] = W),
      (i[95] = H),
      (i[96] = p),
      (i[97] = l),
      (i[98] = G),
      (i[99] = c),
      (i[100] = U),
      (i[101] = N),
      (i[102] = Z))
    : (Z = i[102]);
  let Q;
  i[103] !== X || i[104] !== Z
    ? ((Q = (0, P.jsxs)(ie, { children: [X, Z] })),
      (i[103] = X),
      (i[104] = Z),
      (i[105] = Q))
    : (Q = i[105]);
  let $;
  return (
    i[106] !== Oe || i[107] !== J || i[108] !== Y || i[109] !== Q
      ? (($ = (0, P.jsx)(me, {
          returnPath: Oe,
          documentReturnPath: J,
          onBack: Y,
          children: Q,
        })),
        (i[106] = Oe),
        (i[107] = J),
        (i[108] = Y),
        (i[109] = Q),
        (i[110] = $))
      : ($ = i[110]),
    $
  );
}
function ye(e) {
  return window.setTimeout(e, 500);
}
function be(e) {
  return e?.credit_payment_state == null ||
    (e.tag === `custom_checkout_session` &&
      e.checkout_kind !== _.StandaloneCredit)
    ? null
    : e.tag === `hosted_checkout_session` &&
        e.credit_payment_state.payment_status === `unpaid` &&
        e.credit_payment_state.payment_intent_status === `succeeded`
      ? `processing`
      : ue(e.credit_payment_state);
}
async function xe(e, t) {
  let r = await n.safeGet(
    `/payments/checkout/{processor_entity}/{checkout_session_id}`,
    {
      parameters: {
        path: {
          processor_entity: e.processorEntity,
          checkout_session_id: e.checkoutSessionId,
        },
      },
      signal: t,
    },
  );
  if (r.tag === `custom_checkout_session` && r.status === `complete`) return;
  let i = await T(r.publishable_key);
  if (i == null) throw Error(`Stripe failed to load`);
  let a = await v(`checkout_session_approval`);
  t.throwIfAborted();
  let o = await n.safePost(`/payments/checkout/confirm`, {
    requestBody: { checkout_session_id: e.checkoutSessionId },
    additionalHeaders: a,
    signal: t,
  });
  if (
    o.status !== `success` ||
    o.type !== `payment_intent` ||
    o.conditional_offer_preflight !== !0 ||
    o.client_secret == null
  )
    throw Error(`Conditional offer did not return a payment intent`);
  if (
    (t.throwIfAborted(),
    (
      await i.confirmPayment({
        clientSecret: o.client_secret,
        redirect: `if_required`,
      })
    ).error != null)
  )
    throw Error(`Conditional offer payment confirmation failed`);
}
var Se, P;
function F() {
  return (F = e(() => {
    ((Se = m()),
      y(),
      oe(),
      j(),
      E(),
      h(),
      s(),
      u(),
      l(),
      b(),
      i(),
      c(),
      d(),
      C(),
      g(),
      x(),
      w(),
      O(),
      A(),
      D(),
      (P = p()));
  }))();
}
F();
export { M as CheckoutVerifyPage };
//# sourceMappingURL=verify-page-8996f207e190.js.map
