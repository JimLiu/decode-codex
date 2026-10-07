import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hdn as n,
  Oin as r,
  Rdn as i,
  _dn as a,
  jjt as o,
  kjt as s,
  udn as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  if (
    !(e instanceof s) ||
    e.status < 400 ||
    e.status >= 500 ||
    e.errorCode !== `confirmation_token_requires_new_token`
  )
    return h.save;
  try {
    let t = p.safeParse(JSON.parse(e.message));
    if (!t.success) return h.save;
    let { stripe_error_code: n, stripe_decline_code: r } = t.data.detail;
    if (n == null && r == null) return h.save;
    for (let e of [r, n]) {
      let t = m.safeParse(e);
      if (t.success) return h[t.data];
    }
    return [r, n].some(
      (e) =>
        e != null &&
        [
          `authentication_required`,
          `payment_intent_authentication_failure`,
          `setup_intent_authentication_failure`,
        ].includes(e),
    )
      ? h.authentication_failed
      : [
            `approve_with_id`,
            `do_not_honor`,
            `generic_decline`,
            `lost_card`,
            `pickup_card`,
            `restricted_card`,
            `revocation_of_all_authorizations`,
            `revocation_of_authorization`,
            `stolen_card`,
          ].includes(r ?? ``) ||
          [`card_declined`, `payment_intent_payment_attempt_failed`].includes(
            n ?? ``,
          )
        ? h.payment_method_declined
        : h.other;
  } catch {
    return h.save;
  }
}
function u(e) {
  return h[e];
}
var d, f, p, m, h;
function g() {
  return (g = e(() => {
    (r(),
      c(),
      o(),
      (d = class extends Error {}),
      (f = class extends d {}),
      (p = i({
        detail: i({
          stripe_error_code: n().nullish(),
          stripe_decline_code: n().nullish(),
        }),
      })),
      (m = a([
        `insufficient_funds`,
        `expired_card`,
        `incorrect_number`,
        `incorrect_cvc`,
        `invalid_cvc`,
        `missing_payment_method`,
        `authentication_failed`,
        `payment_method_unavailable`,
        `payment_method_declined`,
        `other`,
      ])),
      (h = t({
        save: {
          id: `settings.consumerBilling.addCardError`,
          defaultMessage: `Unable to save payment method. Please try again.`,
          description: `Error after Stripe or the billing server cannot save a new payment method`,
        },
        insufficient_funds: {
          id: `settings.consumerBilling.paymentFailure.insufficient_funds`,
          defaultMessage: `This payment method has insufficient funds. Try another payment method.`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
        expired_card: {
          id: `settings.consumerBilling.paymentFailure.expired_card`,
          defaultMessage: `This payment method has expired. Update your payment method to continue.`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
        incorrect_number: {
          id: `settings.consumerBilling.paymentFailure.incorrect_number`,
          defaultMessage: `Check your card number and try again`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
        incorrect_cvc: {
          id: `settings.consumerBilling.paymentFailure.incorrect_cvc`,
          defaultMessage: `Check your card's security code and try again`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
        invalid_cvc: {
          id: `settings.consumerBilling.paymentFailure.invalid_cvc`,
          defaultMessage: `Check your card's security code and try again`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
        missing_payment_method: {
          id: `settings.consumerBilling.paymentFailure.missing_payment_method`,
          defaultMessage: `Add a payment method to continue`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
        authentication_failed: {
          id: `settings.consumerBilling.paymentFailure.authentication_failed`,
          defaultMessage: `This payment method couldn't be authorized. Try another payment method.`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
        payment_method_unavailable: {
          id: `settings.consumerBilling.paymentFailure.payment_method_unavailable`,
          defaultMessage: `This payment method can't be used for this payment. Try another payment method.`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
        payment_method_declined: {
          id: `settings.consumerBilling.paymentFailure.payment_method_declined`,
          defaultMessage: `This payment method was declined. Try another payment method.`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
        other: {
          id: `settings.consumerBilling.paymentFailure.other`,
          defaultMessage: `We couldn't process this payment. Try another payment method.`,
          description: `Actionable error after saving a consumer payment method fails; never reveals a sensitive bank decline reason`,
        },
      })));
  }))();
}
function _({ promoCode: e, eligibleCampaign: t, isCampaignFromQueryParam: n }) {
  return {
    plan_name: `chatgptplusplan`,
    billing_details: { country: `DE`, currency: `EUR` },
    checkout_ui_mode: `custom`,
    entry_point: S,
    promo_code: e,
    promo_campaign:
      t == null
        ? void 0
        : { promo_campaign_id: t, is_coupon_from_query_param: n },
  };
}
function v(e, t) {
  return (
    t ||
    (e.total.total.minorUnitsAmount === 0 &&
      (e.discountAmounts ?? []).some(
        (e) =>
          e.percentOff === 100 &&
          e.recurring?.type === `repeating` &&
          e.recurring.durationInMonths === 1,
      ))
  );
}
function y(e) {
  return e != null && e !== `` && e.toUpperCase() !== `DE`;
}
function b(e) {
  let t = new URLSearchParams(e),
    n = t.get(`login_hint`);
  return (
    t.delete(`login_hint`),
    {
      loginHint: n,
      searchWithoutLoginHint: t.size > 0 ? `?${t}` : ``,
      promoCode: t.get(`promoCode`) ?? void 0,
      promoCampaign: t.get(`promo_campaign`)?.trim() || void 0,
    }
  );
}
function x(e) {
  let { loginHint: t, searchWithoutLoginHint: n } = b(e.search),
    r = new URLSearchParams({ next: `${e.pathname}${n}` });
  return (t != null && r.set(`login_hint`, t), `/auth/login/?${r}`);
}
var S, C;
function w() {
  return (w = e(() => {
    ((S = `paypal_promo_checkout`),
      (C = {
        fields: { billingDetails: { name: `never` } },
        terms: { card: `never`, paypal: `never` },
      }));
  }))();
}
export {
  w as a,
  C as c,
  u as d,
  l as f,
  _ as i,
  f as l,
  x as n,
  v as o,
  g as p,
  b as r,
  y as s,
  S as t,
  d as u,
};
//# sourceMappingURL=policy-1fcace2828ea.js.map
