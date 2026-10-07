import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  S0t as r,
  jjt as i,
  kjt as a,
  vYt as o,
} from "./app-shared-122c56612a72.js";
import { dTt as s, iTt as c } from "./app-initial-69cd8dbddec5.js";
import { r as l, t as u } from "./checkout-billing-prefill-f2425cb8ba5d.js";
function d(e) {
  return { "ChatGPT-Account-ID": e, [r]: e };
}
async function f(e, n, r) {
  let { accounts: i } = await t.safeGet(`/accounts/check/{version}`, {
      parameters: { path: { version: `v4-2023-04-27` } },
      additionalHeaders: d(e),
      signal: r,
    }),
    a = i[e];
  return a?.account.account_id === e &&
    a.account.account_user_id === `${n}__${e}` &&
    a.can_access_with_session !== !1 &&
    a.account.is_deactivated !== !0
    ? a
    : null;
}
function p(e) {
  let t = e?.toUpperCase();
  return t != null && h(t) ? t : null;
}
function m(e, t) {
  return u({
    ...t,
    hasPaidSubscription: e.entitlement.has_active_subscription === !0,
    isNoPaymentTrial:
      e.last_active_subscription?.purchase_origin_platform ===
      `chatgpt_no_payment_trial`,
    getSubscriptionCurrency: () => {
      let t = p(e.entitlement.billing_currency ?? `USD`);
      if (t == null)
        throw Error(`Checkout subscription currency is unavailable`);
      return t;
    },
  });
}
function h(e) {
  return Number.isFinite(c(e));
}
function g() {
  return (g = e(() => {
    (l(), s(), o(), n());
  }))();
}
async function _({
  accountId: e,
  requestBody: n,
  integrityHeaders: r,
  signal: i,
}) {
  i.throwIfAborted();
  try {
    let a = await t.safePost(`/payments/checkout`, {
      requestBody: n,
      additionalHeaders: { ...r, ...d(e) },
      signal: i,
    });
    return (i.throwIfAborted(), a);
  } catch (e) {
    if (
      (i.throwIfAborted(),
      e instanceof a &&
        e.errorKind !== `network` &&
        e.status >= 400 &&
        e.status < 500)
    )
      throw e;
    return null;
  }
}
function v() {
  return (v = e(() => {
    (n(), i(), g());
  }))();
}
export { m as a, p as i, v as n, f as o, d as r, g as s, _ as t };
//# sourceMappingURL=one-time-session-f96c0ad93a06.js.map
