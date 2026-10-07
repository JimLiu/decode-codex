import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ldn as n,
  QRt as r,
  Rdn as i,
  Wdn as a,
  nzt as o,
  udn as s,
} from "./app-shared-122c56612a72.js";
import {
  APt as c,
  DNt as l,
  ENt as u,
  GPt as d,
  ONt as f,
  TNt as p,
} from "./app-initial-69cd8dbddec5.js";
import { i as m, r as h } from "./queries-8d4ea6590a83.js";
import { n as g, r as _ } from "./billing-state-8665b37187da.js";
function v(e) {
  return (
    e.account.structure === `personal` &&
    e.entitlement.has_active_subscription === !0 &&
    !e.entitlement.is_active_subscription_gratis &&
    e.account.plan_type === `plus` &&
    !e.entitlement.is_delinquent &&
    !e.entitlement.trial?.is_trialing &&
    !e.account.reseller_hosted_account &&
    e.entitlement.scheduled_plan_change == null &&
    g(e) == null
  );
}
function y(e, t, n, r = Date.now()) {
  if (
    !v(e) ||
    t == null ||
    n == null ||
    t.plan_type !== `plus` ||
    t.is_delinquent ||
    !t.is_processor_stripe ||
    h(t) == null ||
    t.billing_currency !== n.currency_config.symbol_code
  )
    return null;
  let i = t.billing_period,
    a = t.scheduled_billing_period ?? null,
    o = new Date(t.active_until ?? ``),
    s = !t.will_renew;
  if (
    i == null ||
    a === i ||
    !Number.isFinite(o.getTime()) ||
    (s && o.getTime() <= r)
  )
    return null;
  let c = n.currency_config.plus?.month,
    l = n.currency_config.plus?.year;
  if (
    c == null ||
    l == null ||
    c.tax == null ||
    l.tax == null ||
    c.amount <= 0 ||
    l.amount <= 0
  )
    return null;
  let u = (c.amount - l.amount) * 12,
    d = u > 0 ? Math.floor(((c.amount - l.amount) / c.amount) * 100 + 1e-9) : 0;
  return {
    currentCadence: i,
    scheduledCadence: a,
    effectiveNextCadence: a ?? i,
    renewalDate: o,
    requiresReactivation: s,
    billingCurrency: t.billing_currency,
    displayPricingSource:
      `checkout-pricing:` + n.country_code + `:` + t.billing_currency,
    monthlyPrice: { amount: c.amount, tax: c.tax },
    annualPrice: { amount: l.amount, tax: l.tax },
    annualSavingsAmount: u,
    annualSavingsPercentage: d,
    isAcquisitionCandidate:
      e.is_eligible_for_yearly_plus_existing_user_subscription === !0 &&
      i === `monthly` &&
      a == null &&
      u > 0,
    isRetentionCandidate: i === `yearly` && a === `monthly` && u > 0,
  };
}
function b(e, t) {
  return e.currentCadence === t && e.scheduledCadence != null
    ? t === `monthly`
      ? `monthly_will_continue`
      : `annual_will_continue`
    : t === `monthly`
      ? `change_to_monthly`
      : `change_to_annual`;
}
function x(e) {
  return (
    e?.amount_due.amount === 0 &&
    e.renewal_date != null &&
    Number.isFinite(Date.parse(e.renewal_date))
  );
}
function S(e, t) {
  let n = C.safeParse(e);
  if (!n.success) return `unknown`;
  let { detail: r, status: i, message: a } = n.data;
  if (typeof r == `object` && r.error_type === `subscription_update_pending`)
    return `update_processing`;
  let o = (
    typeof r == `string` ? r : (r?.message ?? r?.description ?? a ?? ``)
  ).toLowerCase();
  return o.includes(`matches the current subscription`) ||
    o.includes(`matches the scheduled subscription`)
    ? `stale_state`
    : o.includes(`non-cadence future update`) ||
        o.includes(`another plan change`) ||
        o.includes(`future update scheduled`)
      ? `conflicting_plan_change`
      : o.includes(`not configured for this subscription`) ||
          o.includes(`target price`) ||
          o.includes(`target sku`) ||
          o.includes(`unable to resolve`)
        ? `missing_price_configuration`
        : t === `yearly` &&
            (i === 403 ||
              o.includes(`annual plus subscriptions are not enabled`) ||
              o.includes(`trialing subscription`) ||
              o.includes(`policy does not allow`))
          ? `eligibility_changed`
          : `unknown`;
}
var C;
function w() {
  return (w = e(() => {
    (s(),
      _(),
      m(),
      (C = i({
        status: n().optional(),
        message: t().optional(),
        detail: a([
          t(),
          i({
            error_type: t().optional(),
            message: t().optional(),
            description: t().optional(),
          }),
        ]).optional(),
      })));
  }))();
}
function T(
  e,
  {
    accountId: t,
    state: n,
    entryPoint: r,
    action: i = r,
    fromCadence: a,
    toCadence: s,
  },
) {
  e.get(o).logProductEvent(p, {
    accountId: t,
    actionType: D[i],
    entryPoint: E[r],
    liveCadence: O[n.currentCadence],
    scheduledCadence:
      n.scheduledCadence == null ? void 0 : O[n.scheduledCadence],
    effectiveNextCadence: O[n.effectiveNextCadence],
    billingCurrency: n.billingCurrency,
    displayPricingSource: n.displayPricingSource,
    monthlyPrice: n.monthlyPrice.amount,
    annualMonthlyEquivalent: n.annualPrice.amount,
    annualSavingsAmount: n.annualSavingsAmount,
    renewalUtcDate: n.renewalDate.toISOString(),
    requiresReactivation: n.requiresReactivation,
    fromCadence: a == null ? void 0 : O[a],
    toCadence: s == null ? void 0 : O[s],
    updateKind: s == null ? void 0 : k[b(n, s)],
  });
}
var E, D, O, k;
function A() {
  return (A = e(() => {
    (d(),
      r(),
      w(),
      (E = {
        annual_offer:
          l.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ENTRY_POINT_ANNUAL_OFFER,
        keep_saving:
          l.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ENTRY_POINT_KEEP_SAVING,
        manage_billing_schedule:
          l.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ENTRY_POINT_MANAGE_BILLING_SCHEDULE,
      }),
      (D = {
        annual_offer:
          u.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_VIEW_OFFER_CLICKED,
        keep_saving:
          u.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_KEEP_SAVING_CLICKED,
        manage_billing_schedule:
          u.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_MANAGE_SCHEDULE_CLICKED,
        selected:
          u.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_CADENCE_SELECTED,
        succeeded:
          u.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_ACTION_TYPE_CADENCE_UPDATE_SUCCEEDED,
      }),
      (O = {
        monthly: c.CHATGPT_WEB_SUBSCRIPTION_BILLING_INTERVAL_MONTH,
        yearly: c.CHATGPT_WEB_SUBSCRIPTION_BILLING_INTERVAL_YEAR,
      }),
      (k = {
        monthly_will_continue:
          f.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_UPDATE_KIND_MONTHLY_WILL_CONTINUE,
        annual_will_continue:
          f.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_UPDATE_KIND_ANNUAL_WILL_CONTINUE,
        change_to_monthly:
          f.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_UPDATE_KIND_CHANGE_TO_MONTHLY,
        change_to_annual:
          f.CHATGPT_WEB_ANNUAL_PLUS_BILLING_SETTINGS_UPDATE_KIND_CHANGE_TO_ANNUAL,
      }));
  }))();
}
export { b as a, x as c, y as i, T as n, w as o, S as r, v as s, A as t };
//# sourceMappingURL=cadence-events-790b745960c9.js.map
