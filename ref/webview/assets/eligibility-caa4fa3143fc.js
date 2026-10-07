import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Hdn as t, Sdn as n, udn as r } from "./app-shared-122c56612a72.js";
function i(e) {
  return typeof e == `string` && Object.hasOwn(s, e);
}
function a(e) {
  return e == null ? `generic` : s[e];
}
function o(e, t, n) {
  let r = (t?.currency ?? e?.billingCurrency)?.trim().toLowerCase(),
    i = e?.hasCustomerObject === !0,
    a = i && r === `usd`,
    o = e != null && !i && !e.hasPaidSubscription,
    s = i && t != null && t.balance === 0 && r == null,
    c =
      t?.balances?.usd ??
      (t?.currency?.toLowerCase() === `usd` ? t.balance : 0),
    l = c < 0,
    u = !n.countryRestrictionsEnabled || (n.isCountryEligible && (a || o || s));
  return {
    isUsdCustomer: a,
    isUnprovisioned: o,
    usdBalance: c,
    hasUsdWalletCredit: l,
    canRedeemGiftCard: u,
    shouldShowWallet:
      u ||
      (t?.has_redeemed_gift_card !== !1 &&
        (l || (t?.has_redeemed_gift_card === !0 && a))),
  };
}
var s;
function c() {
  return (c = e(() => {
    s = {
      invalid_or_unavailable: `generic`,
      redemption_attempt_limit_exceeded: `attempt_limit`,
      serial_number_required: `serial_number_required`,
      account_ineligible: `generic`,
      currency_ineligible: `currency_ineligible`,
      customer_balance_limit_exceeded: `daily_limit`,
      temporarily_unavailable: `temporarily_unavailable`,
    };
  }))();
}
function l(e) {
  let r = e.getLayer(`225453312`),
    i = r.get(`redemption_country_restrictions_enabled`, !1),
    a = e.getContext().user?.country?.trim().toUpperCase(),
    o = n(t().catch(``))
      .catch([])
      .parse(r.get(`redemption_eligible_countries`, [`US`]))
      .map((e) => e.trim().toUpperCase());
  return {
    restrictionsEnabled: i,
    countryEligible: !i || (a != null && o.includes(a)),
    usOnly: o.length > 0 && o.every((e) => e === `US`),
  };
}
function u(e, t, n) {
  let {
    canRedeemGiftCard: r,
    shouldShowWallet: i,
    usdBalance: a,
  } = o(
    e == null
      ? void 0
      : {
          hasCustomerObject:
            e.account.processor?.a001?.has_customer_object === !0,
          hasPaidSubscription: e.entitlement.has_active_subscription === !0,
          billingCurrency: e.entitlement.billing_currency,
        },
    t,
    {
      countryRestrictionsEnabled: n.restrictionsEnabled,
      isCountryEligible: n.countryEligible,
    },
  );
  return { canRedeem: r, showWallet: i, usdBalance: a };
}
function d() {
  return (d = e(() => {
    (c(), r());
  }))();
}
export { c as a, a as i, l as n, i as o, d as r, u as t };
//# sourceMappingURL=eligibility-caa4fa3143fc.js.map
