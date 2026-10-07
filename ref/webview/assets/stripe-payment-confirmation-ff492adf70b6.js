import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return e != null && Object.prototype.hasOwnProperty.call(i, e);
}
function n(e) {
  for (let n of [e.decline_code, e.code]) if (t(n)) return n;
  return a.has(e.decline_code ?? ``) || a.has(e.code ?? ``)
    ? `authentication_failed`
    : s.has(e.decline_code ?? ``) || o.has(e.code ?? ``)
      ? `payment_method_declined`
      : `other`;
}
var r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((r = `lock_timeout`),
      (i = {
        insufficient_funds: !0,
        expired_card: !0,
        incorrect_number: !0,
        incorrect_cvc: !0,
        invalid_cvc: !0,
        missing_payment_method: !0,
        authentication_failed: !0,
        payment_method_unavailable: !0,
        payment_method_declined: !0,
        other: !0,
      }),
      (a = new Set([
        `authentication_required`,
        `payment_intent_authentication_failure`,
        `setup_intent_authentication_failure`,
      ])),
      (o = new Set([`card_declined`, `payment_intent_payment_attempt_failed`])),
      (s = new Set([
        `approve_with_id`,
        `do_not_honor`,
        `generic_decline`,
        `lost_card`,
        `pickup_card`,
        `restricted_card`,
        `revocation_of_all_authorizations`,
        `revocation_of_authorization`,
        `stolen_card`,
      ])));
  }))();
}
function l(e) {
  return new Promise((t) => {
    window.setTimeout(t, e);
  });
}
async function u({ confirmPaymentIntent: e, shouldRetry: t }) {
  let n = await e();
  for (let r of f) {
    if (n.error?.code !== `lock_timeout` || !t() || (await l(r), !t()))
      return n;
    n = await e();
  }
  return n;
}
function d(e) {
  return e.status === `requires_payment_method`
    ? n(e.last_payment_error ?? {})
    : e.status === `requires_action`
      ? `authentication_failed`
      : null;
}
var f;
function p() {
  return (p = e(() => {
    (c(), (f = [100, 250]));
  }))();
}
export { n as a, r as i, d as n, c as o, p as r, u as t };
//# sourceMappingURL=stripe-payment-confirmation-ff492adf70b6.js.map
