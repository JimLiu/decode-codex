import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { M9 as t } from "./app-initial-69cd8dbddec5.js";
var n;
function r() {
  return (r = e(() => {
    n = t({
      applyToSubscription: {
        id: `pricingPlanConstants.promo.callToAction`,
        defaultMessage: `Apply to My Subscription`,
        description: `Payment call to action for existing subscribers adding a discount to their plan`,
      },
      promotionalRenewalSucceeded: {
        id: `planManagement.successfullyRenewedSubscriptionPromotion2`,
        defaultMessage: `Your subscription has been updated and will auto-renew at your promotional rate of {promotionalCost} on {renewalDate}.`,
        description: `Subscription renewal success toast text`,
      },
      promotionalDowngradeSucceeded: {
        id: `planManagement.updatedSubscription.numberedTiers`,
        defaultMessage: `Your subscription has been updated. Your subscription will change to {planType, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {ChatGPT}} on {renewalDateFormatted}.`,
        description: `Success toast for a scheduled promotional subscription change. planType is the internal target plan identifier; Pro tier names are Pro 100, Pro 200, and Pro 500. Preserve these fixed names and numbers without a colon or currency symbol; they are not localized prices. renewalDateFormatted is the localized effective date.`,
      },
      promotionClaimSuccess: {
        id: `AccountPaymentModal.primaryCTA.promotionClaimSuccess`,
        description: `Success toast when claiming a promotion directly`,
        defaultMessage: `You've successfully claimed your promotion`,
      },
      promotionClaimError: {
        id: `AccountPaymentModal.primaryCTA.promotionClaimError`,
        description: `Error toast when claiming a promotion directly fails`,
        defaultMessage: `There was a problem claiming your promotion`,
      },
      promotionEmailRequired: {
        id: `pricing.promotionEmailRequired`,
        defaultMessage: `Add and verify an email address in ChatGPT before claiming this promotion`,
        description: `A phone-only account must use ChatGPT's existing email verification flow before redeeming a promotion; no claim is submitted.`,
      },
      subscriptionUpdateUnavailable: {
        id: `pricing.subscriptionUpdateUnavailable`,
        defaultMessage: `We couldn't complete this plan change. Please try again.`,
        description: `Error when a subscriber's plan change cannot be safely completed. The reviewed plan stays open and confirmation is disabled; closing and opening it again retrieves a fresh subscription preview. This must not imply that payment succeeded or that no payment was attempted.`,
      },
      goToPlusNativeTrialBillingCycle: {
        id: `planUpgradeModal.goToPlusNativeTrialBillingCycle`,
        defaultMessage: `Free for 1 month, then {currencyCode} {currencySign}{planCost}/month starting {renewalDateFormatted}`,
        description: `Billing cycle information for a ChatGPT Go subscriber starting a one-month ChatGPT Plus trial. Placeholder {currencyCode} is the ISO currency code, such as USD; {currencySign} is the currency symbol, such as $; {planCost} is the formatted numeric monthly price without a currency code or symbol; and {renewalDateFormatted} is the localized renewal date. Keep both {currencyCode} and {currencySign}; translators may reorder the currency placeholders and spacing when natural for the locale. 'Go' and 'Plus' are plan names and should not be translated.`,
      },
      percentageDiscount: {
        id: `percentageDiscount`,
        defaultMessage: `{discount_percentage}% OFF`,
        description: `Promo badge for promotional plans`,
      },
      flatDiscount: {
        id: `flatDiscount`,
        defaultMessage: `{discounted_cost} OFF`,
        description: `Promo badge for promotional plans`,
      },
      promo: {
        id: `promo`,
        defaultMessage: `PROMO`,
        description: `Promotion badge for promotional plans`,
      },
      limitedTime: {
        id: `pricingPlanBadgeConstants.limitedTime`,
        defaultMessage: `LIMITED TIME`,
        description: `Badge label for limited time offers`,
      },
      resurrectionPromoPlanDisclaimer: {
        id: `pricingPlanConstants.resurrectionPromoPlanDisclaimer`,
        defaultMessage: `Payment details required. The offer applies to your first month. After that, ChatGPT {plan_name} renews at {cost}/month unless you cancel.`,
        description: `Disclosure below a returning Free user's Go or Plus promotional price on the pricing card. The first month is discounted or free, payment details are still required, and the subscription renews at the regular monthly price unless canceled. {plan_name} is the plan name Go or Plus; {cost} is the localized regular monthly price including currency. Keep these billing terms explicit.`,
      },
      promoStandardSeatDisclaimerForMonths: {
        id: `pricingPlanConstants.promoStandardSeatDisclaimerForMonths`,
        defaultMessage: `Promo pricing applies for {num_periods, plural, one {# month} other {# months}}. Starting {date}, Standard seats will continue at {cost}/month. Cancel anytime.`,
        description: `Monthly Business promotion disclaimer when both Standard and Premium seats are available. The renewal price applies only to Standard seats.`,
      },
      promoStandardSeatDisclaimerForYears: {
        id: `pricingPlanConstants.promoStandardSeatDisclaimerForYears`,
        defaultMessage: `Promo pricing applies for {num_periods, plural, one {# year} other {# years}}. Starting {date}, Standard seats will continue at {cost}/month (billed annually). Cancel anytime.`,
        description: `Annual Business promotion disclaimer when both Standard and Premium seats are available. The renewal price applies only to Standard seats.`,
      },
      promoPlanDisclaimerForPluralMonths: {
        id: `pricingPlanConstants.promoPlanDisclaimerForPluralMonths`,
        defaultMessage: `Promo pricing applies for {num_months} months. Starting {date}, ChatGPT {plan_name} will continue at {cost}/month. Cancel anytime.`,
        description: `Disclaimer for promo plan telling the user that promo pricing applies for {num_months} months and that after {date}, ChatGPT {plan_name} will continue at {cost}/month. The user can cancel anytime.`,
      },
      promoPlanDisclaimerScheduledForPluralMonths: {
        id: `pricingPlanConstants.promoPlanDisclaimerScheduledForPluralMonths`,
        defaultMessage: `Promo pricing applies for {num_months} months starting {start_date}. Starting {end_date}, ChatGPT {plan_name} will continue at {cost}/month. Cancel anytime.`,
        description: `Disclaimer for scheduled promo plan indicating promo period length, start date, and when regular pricing resumes (monthly).`,
      },
      promoPlanDisclaimerScheduledForSingleMonth: {
        id: `pricingPlanConstants.promoPlanDisclaimerScheduledForSingleMonth`,
        defaultMessage: `Promo pricing applies for 1 month starting {start_date}. Starting {end_date}, ChatGPT {plan_name} will continue at {cost}/month. Cancel anytime.`,
        description: `Disclaimer for scheduled promo plan indicating a 1‑month promo starting in the future and when regular pricing resumes (monthly).`,
      },
      promoPlanDisclaimerScheduledForPluralYears: {
        id: `pricingPlanConstants.promoPlanDisclaimerScheduledForPluralYears`,
        defaultMessage: `Promo pricing applies for {num_years} years starting {start_date}. Starting {end_date}, ChatGPT {plan_name} will continue at {cost}/year. Cancel anytime.`,
        description: `Disclaimer for scheduled promo plan indicating promo period length, start date, and when regular pricing resumes (yearly).`,
      },
      promoPlanDisclaimerScheduledForSingleYear: {
        id: `pricingPlanConstants.promoPlanDisclaimerScheduledForSingleYear`,
        defaultMessage: `Promo pricing applies for 1 year starting {start_date}. Starting {end_date}, ChatGPT {plan_name} will continue at {cost}/year. Cancel anytime.`,
        description: `Disclaimer for scheduled promo plan indicating a 1‑year promo starting in the future and when regular pricing resumes (yearly).`,
      },
      promoPlanDisclaimerForSingleMonth: {
        id: `pricingPlanConstants.promoPlanDisclaimerForSingleMonth`,
        defaultMessage: `Promo pricing applies for 1 month. Starting {date}, ChatGPT {plan_name} will continue at {cost}/month. Cancel anytime.`,
        description: `Disclaimer for promo plan telling the user that promo pricing applies for 1 month and that after {date}, ChatGPT {plan_name} will continue at {cost}/month. The user can cancel anytime.`,
      },
      plusFreeForGoPromoPlanDisclaimerForSingleMonthWithoutDate: {
        id: `pricingPlanConstants.plusFreeForGoPromoPlanDisclaimerForSingleMonthWithoutDate`,
        defaultMessage: `Promo pricing applies for 1 month. After the free month, ChatGPT {plan_name} will continue at {cost}/month. Return to Go anytime.`,
        description: `Disclaimer below the Plus plan price for eligible Go subscribers on the one-month Plus trial. It states that paid renewal follows the free month without showing an estimated date; the exact Stripe-preview renewal date appears on the confirmation screen. 'Go' is the ChatGPT plan name and should not be translated. Placeholders {plan_name} and {cost} identify the Plus plan name and paid monthly price.`,
      },
      promoPlanDisclaimerNoRenewForPluralMonths: {
        id: `pricingPlanConstants.promoPlanDisclaimerNoRenewForPluralMonths`,
        defaultMessage: `Promo pricing applies for {num_months} months.`,
        description: `Disclaimer without renewal sentence when promo does not auto-renew (monthly, plural).`,
      },
      promoPlanDisclaimerNoRenewForSingleMonth: {
        id: `pricingPlanConstants.promoPlanDisclaimerNoRenewForSingleMonth`,
        defaultMessage: `Promo pricing applies for 1 month.`,
        description: `Disclaimer without renewal sentence when promo does not auto-renew (monthly, single).`,
      },
      promoCostSubtitleScheduledForPluralMonths: {
        id: `pricingPlanConstants.promoCostSubtitleScheduledForPluralMonths`,
        defaultMessage: `Starting {start_date}: {discounted_cost}/month for {num_months} months`,
        description: `Cost subtitle for scheduled promo plan indicating when the discounted monthly price starts and for how many months.`,
      },
      promoCostSubtitleScheduledForSingleMonth: {
        id: `pricingPlanConstants.promoCostSubtitleScheduledForSingleMonth`,
        defaultMessage: `Starting {start_date}: {discounted_cost}/month for 1 month`,
        description: `Cost subtitle for scheduled promo plan indicating when the discounted monthly price starts and that it lasts for 1 month.`,
      },
      promoCostSubtitleScheduledForPluralYears: {
        id: `pricingPlanConstants.promoCostSubtitleScheduledForPluralYears`,
        defaultMessage: `Starting {start_date}: {discounted_cost}/year for {num_years} years`,
        description: `Cost subtitle for scheduled promo plan indicating when the discounted yearly price starts and for how many years.`,
      },
      promoCostSubtitleScheduledForSingleYear: {
        id: `pricingPlanConstants.promoCostSubtitleScheduledForSingleYear`,
        defaultMessage: `Starting {start_date}: {discounted_cost}/year for 1 year`,
        description: `Cost subtitle for scheduled promo plan indicating when the discounted yearly price starts and that it lasts for 1 year.`,
      },
      promoPlanDisclaimerForPluralYears: {
        id: `pricingPlanConstants.promoPlanDisclaimerForPluralYears`,
        defaultMessage: `Promo pricing applies for {num_years} years. Starting {date}, ChatGPT {plan_name} will continue at {cost}/month (billed annually). Cancel anytime.`,
        description: `Disclaimer for promo plan telling the user that promo pricing applies for {num_years} years and that after {date}, ChatGPT {plan_name} will continue at {cost}/year. The user can cancel anytime.`,
      },
      promoPlanDisclaimerForSingleYear: {
        id: `pricingPlanConstants.promoPlanDisclaimerForSingleYear`,
        defaultMessage: `Promo pricing applies for 1 year. Starting {date}, ChatGPT {plan_name} will continue at {cost}/month (billed annually). Cancel anytime.`,
        description: `Disclaimer for promo plan telling the user that promo pricing applies for 1 year and that after {date}, ChatGPT {plan_name} will continue at {cost}/year. The user can cancel anytime.`,
      },
      promoPlanDisclaimerNoRenewForPluralYears: {
        id: `pricingPlanConstants.promoPlanDisclaimerNoRenewForPluralYears`,
        defaultMessage: `Promo pricing applies for {num_years} years.`,
        description: `Disclaimer without renewal sentence when promo does not auto-renew (yearly, plural).`,
      },
      promoPlanDisclaimerNoRenewForSingleYear: {
        id: `pricingPlanConstants.promoPlanDisclaimerNoRenewForSingleYear`,
        defaultMessage: `Promo pricing applies for 1 year.`,
        description: `Disclaimer without renewal sentence when promo does not auto-renew (yearly, single).`,
      },
      termsApply: {
        id: `pricingPlanConstants.termsApply`,
        defaultMessage: `Promo terms apply.`,
        description: `Disclaimer for promo plan telling the user that terms apply.`,
      },
      promoSummaryScheduledForPluralMonths: {
        id: `pricingPlanConstants.promoSummaryScheduledForPluralMonths`,
        defaultMessage: `Pay for the first month, then the next {num_months} months are {discounted_cost}.`,
        description: `Summary for a scheduled promo (e.g., buy 1 get N). Shows the actual discounted price and duration.`,
      },
      promoSummaryScheduledForSingleMonth: {
        id: `pricingPlanConstants.promoSummaryScheduledForSingleMonth`,
        defaultMessage: `Pay for the first month, then the next month is {discounted_cost}.`,
        description: `Summary for a scheduled promo (e.g., buy 1 get 1). Shows the actual discounted price for 1 month.`,
      },
      promoSummaryScheduledForPluralYears: {
        id: `pricingPlanConstants.promoSummaryScheduledForPluralYears`,
        defaultMessage: `Pay for the first year, then the next {num_years} years are {discounted_cost}.`,
        description: `Summary for a scheduled promo (e.g., buy 1 get N years). Shows the actual discounted price and duration.`,
      },
      promoSummaryScheduledForSingleYear: {
        id: `pricingPlanConstants.promoSummaryScheduledForSingleYear`,
        defaultMessage: `Pay for the first year, then the next year is {discounted_cost}.`,
        description: `Summary for a scheduled promo (e.g., buy 1 get 1 year). Shows the actual discounted price for 1 year.`,
      },
      promoSummaryWithCreditGrant: {
        id: `pricingPlanConstants.promoSummaryWithCreditGrant.v2`,
        defaultMessage: `Includes {creditCount, number} bonus credits, on us.`,
        description: `Summary line shown in the promo redemption pricing card when the offer includes bonus usage credits. Use a friendly, promotional tone. The credits are not limited to a single product and are not acknowledgments or compensation. Placeholder {creditCount} is the number of credits granted. 'On us' means free of charge / our treat.`,
      },
      claimFreeOffer: {
        id: `pricingColumn.freeTrial.claimFreeOffer`,
        defaultMessage: `Claim free offer`,
        description: `CTA copy shown when a user is eligible to claim a free trial offer.`,
      },
      redeemFreeOffer: {
        id: `pricingColumn.freeTrial.redeemFreeOffer`,
        defaultMessage: `Redeem free offer`,
        description: `CTA copy shown when a user is eligible to redeem a free trial offer.`,
      },
      startFreeTrial: {
        id: `pricingColumn.freeTrial.startFreeTrial`,
        defaultMessage: `Start free trial`,
        description: `Button label; imperative. Appears on the Plus plan card in the All Plans pricing modal when the user is eligible for a limited-time free trial; starts the trial.`,
      },
      tryPlusFree: {
        id: `pricingColumn.freeTrial.tryPlusFree`,
        defaultMessage: `Try Plus free`,
        description: `Button label; imperative. Appears on the Plus plan card in the All Plans pricing modal when the user is eligible for a limited-time free trial; invites the user to try Plus for free (trial).`,
      },
      claimPlusFreeOffer: {
        id: `pricingColumn.freeTrial.claimPlusFreeOffer`,
        defaultMessage: `Claim Plus free offer`,
        description: `Button label; imperative. Appears on the Plus plan card in the All Plans pricing modal when the user is eligible for a limited-time free-trial promotion; claims the free-trial offer.`,
      },
      claimSpecialOffer: {
        id: `pricingColumn.specialOffer.claimSpecialOffer`,
        defaultMessage: `Claim special offer`,
        description: `CTA copy shown when a user is eligible for a special promotional offer.`,
      },
      renew: {
        id: `pricingColumn.renew`,
        defaultMessage: `Renew`,
        description: `Button label on the current plan card in the All Plans pricing modal. Imperative verb. Re-activates the user's canceled subscription and opens the plan management renewal modal.`,
      },
      promoCostSubtitleForSingleYear: {
        id: `pricingPlanConstants.promoCostSubtitleForSingleYear`,
        defaultMessage: `per month for the first year`,
        description: `Cost subtitle for promo plan telling the user that the monthly cost is for the first year`,
      },
      promoCostPerMonthSubtitleForPluralYears: {
        id: `pricingPlanConstants.promoCostPerMonthSubtitleForPluralYears`,
        defaultMessage: `per month for the first {num_years} years`,
        description: `Cost subtitle for promo plan telling the user that the monthly cost is for the first {num_years} years`,
      },
      promoCostSubtitleForSingleMonth: {
        id: `pricingPlanConstants.promoCostSubtitleForSingleMonth`,
        defaultMessage: `for the first month`,
        description: `Cost subtitle for promo plan telling the user that the cost is for the first month`,
      },
      promoCostSubtitleForPluralMonths: {
        id: `pricingPlanConstants.promoCostSubtitleForPluralMonths`,
        defaultMessage: `for the first {num_months} months`,
        description: `Cost subtitle for promo plan telling the user that the cost is for the first {num_months} months`,
      },
      goHeadline: {
        id: `pricing.goRedesign.headline`,
        defaultMessage: `More access to popular features`,
        description: `Short description under Go plan title`,
      },
      plusHeadline: {
        id: `pricing.plusRedesign.headline`,
        defaultMessage: `More access to advanced intelligence`,
        description: `Short description under Plus plan title`,
      },
      specialOffer: {
        id: `pricingPlanConstants.specialOffer`,
        defaultMessage: `SPECIAL OFFER`,
        description: `Badge label for special promotional offers`,
      },
      goNotNow: {
        id: `GoColumn.notNow`,
        description: `Button to indicate the user is not interested in the promo redemption at this time and return to homepage`,
        defaultMessage: `Not Now`,
      },
      notNow: {
        id: `AccountPaymentModal.notNow`,
        description: `Button to indicate the user is not interested in the promo redemption at this time and return to homepage`,
        defaultMessage: `Not Now`,
      },
    });
  }))();
}
var i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((i = 365.2425),
      (a = 10 ** 8 * 24 * 60 * 60 * 1e3),
      -a,
      (o = 3600),
      (s = o * 24),
      s * 7,
      (c = s * i),
      (l = c / 12),
      l * 3,
      (u = Symbol.for(`constructDateFrom`)));
  }))();
}
function f(e, t) {
  return typeof e == `function`
    ? e(t)
    : e && typeof e == `object` && u in e
      ? e[u](t)
      : e instanceof Date
        ? new e.constructor(t)
        : new Date(t);
}
function p() {
  return (p = e(() => {
    d();
  }))();
}
function m(e, t) {
  return f(t || e, e);
}
function h() {
  return (h = e(() => {
    p();
  }))();
}
function g(e, t, n) {
  let r = m(e, n?.in);
  return isNaN(t) ? f(n?.in || e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
function _() {
  return (_ = e(() => {
    (p(), h());
  }))();
}
function v(e, t, n) {
  let r = m(e, n?.in);
  if (isNaN(t)) return f(n?.in || e, NaN);
  if (!t) return r;
  let i = r.getDate(),
    a = f(n?.in || e, r.getTime());
  return (
    a.setMonth(r.getMonth() + t + 1, 0),
    i >= a.getDate() ? a : (r.setFullYear(a.getFullYear(), a.getMonth(), i), r)
  );
}
function y() {
  return (y = e(() => {
    (p(), h());
  }))();
}
function b(e, t, n) {
  return v(e, t * 12, n);
}
function x() {
  return (x = e(() => {
    y();
  }))();
}
function S(e) {
  return e ? (J[e] ?? null) : null;
}
function C(e) {
  return e ? (Y[e] ?? null) : null;
}
function w({
  requestedPromoCampaignId: e,
  eligiblePlusPromoCampaignId: t,
  eligibleGoPromoCampaignId: n,
  promoCampaignHandoffId: r,
  shouldAutoApplyPlusOneMonthFreePromo: i = !0,
}) {
  if (
    e !== `plus-1-month-free-for-go` ||
    (t === `plus-1-month-free-for-go` && r === `plus-1-month-free-for-go`)
  ) {
    if (e != null && (e === t || e === n)) return e;
    if (t !== `plus-1-month-free` || i)
      return t === `plus-1-month-free-for-go` ? void 0 : t;
  }
}
function T(e) {
  let t = S(e);
  return t
    ? {
        discount: { percentage: t.discountPercentage },
        duration: { num_periods: t.durationNumPeriods, period: `month` },
      }
    : e === `plus-10-for-1-month`
      ? {
          discount: { percentage: 50 },
          duration: { num_periods: 1, period: `month` },
        }
      : null;
}
function E({
  plan: e,
  promoCampaignId: t,
  eligiblePromoCampaignId: n,
  suppressGoFallback: r = !1,
}) {
  let i = t?.startsWith(`resurrection-discount-v1-`) ?? !1;
  return e === `plus` ? (i ? n : t) : ((i ? void 0 : t) ?? (r ? void 0 : n));
}
function D(e, t, r) {
  let i = e === `go` ? C(t) : null,
    a = e === `plus` ? T(t) : null;
  return (
    i != null &&
      (a = {
        discount: { percentage: i.discountPercentage },
        duration: { num_periods: i.durationNumPeriods, period: `month` },
      }),
    a == null
      ? null
      : {
          plan_name: e === `plus` ? `chatgptplusplan` : `chatgptgoplan`,
          title: ``,
          summary: r.formatMessage(
            e === `plus` ? n.plusHeadline : n.goHeadline,
          ),
          ...a,
          price_period: `recurring`,
          promotion_type: `discount`,
          promotion_type_label: r.formatMessage(n.specialOffer),
        }
  );
}
function O(e, t, n) {
  return n == null ||
    (e === `plus` &&
      t !== (n.id === `plus-1-month-free-for-go` ? `go` : `free`)) ||
    (n.id.startsWith(`resurrection-discount-v1-`) &&
      (!(e === `plus` ? [...W, ...G] : [...K, ...q]).some((e) => e === n.id) ||
        n.metadata.plan_name !==
          (e === `plus` ? `chatgptplusplan` : `chatgptgoplan`)))
    ? null
    : n;
}
function k(e, t) {
  if (e)
    switch (t) {
      case `start_free_trial`:
        return n.startFreeTrial;
      case `try_plus_free`:
        return n.tryPlusFree;
      case `claim_plus_free_offer`:
        return n.claimPlusFreeOffer;
    }
  return n.claimFreeOffer;
}
function A(e, t) {
  return t.period === `year`
    ? t.num_periods === 1
      ? e.formatMessage(n.promoCostSubtitleForSingleYear)
      : e.formatMessage(n.promoCostPerMonthSubtitleForPluralYears, {
          num_years: t.num_periods,
        })
    : t.num_periods === 1
      ? e.formatMessage(n.promoCostSubtitleForSingleMonth)
      : e.formatMessage(n.promoCostSubtitleForPluralMonths, {
          num_months: t.num_periods,
        });
}
function j({ daysUntilPlanRenews: e, daysUntilSubscriptionCancelAt: t }) {
  return typeof e != `number` || !(e > 0)
    ? null
    : g(new Date(), typeof t == `number` && t > 0 && t > e ? t : e);
}
function M(e, t, n) {
  let r = new Date(),
    i;
  return (
    e === `year` ? (i = b(r, t)) : e === `month` && (i = v(r, t)),
    n && i != null && (i = g(i, n)),
    i ?? r
  );
}
function N(e, t, n, r) {
  return new Intl.DateTimeFormat(n, {
    year: `numeric`,
    month: `short`,
    day: `numeric`,
  }).format(M(e, t, r));
}
function P(e) {
  let t = e.credit_grant?.amount;
  if (t == null) return null;
  let n = Number.parseFloat(String(t));
  return Number.isFinite(n) && n > 0 ? n : null;
}
function ee({
  intl: e,
  planName: t,
  promoMetadata: r,
  promoCampaignId: i,
  formattedCost: a,
  formattedDiscountedCost: o,
  daysUntilPlanRenews: s,
  qualifyStandardSeatRenewal: c = !1,
}) {
  let l = t.charAt(0).toUpperCase() + t.slice(1).toLowerCase(),
    { schedule: u } = r,
    d = r.duration?.period ?? `month`,
    f = r.duration?.num_periods ?? 1,
    p = u?.start_after_num_periods ?? 0,
    m = u?.period ?? d,
    h = p > 0 ? N(m, p, e.locale) : void 0,
    g = i ?? null,
    _ = g === U,
    v = r.plan_type_change === `upgrade` || _ ? void 0 : s,
    y = M(d, f + (p > 0 ? p : 0), v),
    b = new Intl.DateTimeFormat(e.locale, {
      year: `numeric`,
      month: `short`,
      day: `numeric`,
    }).format(y),
    x = r?.no_auto_renewal_at_discount_end === !0,
    S;
  switch (d) {
    case `month`:
      S =
        p > 0
          ? f === 1
            ? e.formatMessage(n.promoPlanDisclaimerScheduledForSingleMonth, {
                start_date: h,
                end_date: b,
                cost: a,
                plan_name: l,
              })
            : e.formatMessage(n.promoPlanDisclaimerScheduledForPluralMonths, {
                num_months: f,
                start_date: h,
                end_date: b,
                cost: a,
                plan_name: l,
              })
          : f === 1
            ? x
              ? e.formatMessage(n.promoPlanDisclaimerNoRenewForSingleMonth, {})
              : e.formatMessage(
                  _
                    ? n.plusFreeForGoPromoPlanDisclaimerForSingleMonthWithoutDate
                    : n.promoPlanDisclaimerForSingleMonth,
                  { date: b, cost: a, plan_name: l },
                )
            : x
              ? e.formatMessage(n.promoPlanDisclaimerNoRenewForPluralMonths, {
                  num_months: f,
                })
              : e.formatMessage(n.promoPlanDisclaimerForPluralMonths, {
                  num_months: f,
                  date: b,
                  cost: a,
                  plan_name: l,
                });
      break;
    case `year`:
      S =
        p > 0
          ? f === 1
            ? e.formatMessage(n.promoPlanDisclaimerScheduledForSingleYear, {
                start_date: h,
                end_date: b,
                cost: a,
                plan_name: l,
              })
            : e.formatMessage(n.promoPlanDisclaimerScheduledForPluralYears, {
                num_years: f,
                start_date: h,
                end_date: b,
                cost: a,
                plan_name: l,
              })
          : f === 1
            ? x
              ? e.formatMessage(n.promoPlanDisclaimerNoRenewForSingleYear, {})
              : e.formatMessage(n.promoPlanDisclaimerForSingleYear, {
                  date: b,
                  cost: a,
                  plan_name: l,
                })
            : x
              ? e.formatMessage(n.promoPlanDisclaimerNoRenewForPluralYears, {
                  num_years: f,
                })
              : e.formatMessage(n.promoPlanDisclaimerForPluralYears, {
                  num_years: f,
                  date: b,
                  cost: a,
                  plan_name: l,
                });
      break;
    case `hour`:
      throw Error(`Period 'hour' is not supported`);
  }
  if (c && !x) {
    let t =
      d === `year`
        ? n.promoStandardSeatDisclaimerForYears
        : n.promoStandardSeatDisclaimerForMonths;
    S = e.formatMessage(t, { num_periods: f, date: b, cost: a });
  }
  g?.startsWith(`resurrection-discount-v1-`) &&
    (S = e.formatMessage(n.resurrectionPromoPlanDisclaimer, {
      cost: a,
      plan_name: l,
    }));
  let C = `<article>` + e.formatMessage(n.termsApply) + `</article> ` + S,
    w = te(t, g),
    T = r.summary;
  if (p > 0) {
    let t = o;
    switch (d) {
      case `month`:
        T =
          f === 1
            ? e.formatMessage(n.promoSummaryScheduledForSingleMonth, {
                discounted_cost: t,
              })
            : e.formatMessage(n.promoSummaryScheduledForPluralMonths, {
                discounted_cost: t,
                num_months: f,
              });
        break;
      case `year`:
        T =
          f === 1
            ? e.formatMessage(n.promoSummaryScheduledForSingleYear, {
                discounted_cost: t,
              })
            : e.formatMessage(n.promoSummaryScheduledForPluralYears, {
                discounted_cost: t,
                num_years: f,
              });
    }
  }
  let E = P(r);
  E != null &&
    (T = e.formatMessage(n.promoSummaryWithCreditGrant, { creditCount: E }));
  let D;
  if (p > 0)
    switch (d) {
      case `month`:
        D =
          f === 1
            ? e.formatMessage(n.promoCostSubtitleScheduledForSingleMonth, {
                start_date: h,
                discounted_cost: o,
              })
            : e.formatMessage(n.promoCostSubtitleScheduledForPluralMonths, {
                start_date: h,
                discounted_cost: o,
                num_months: f,
              });
        break;
      case `year`:
        D =
          f === 1
            ? e.formatMessage(n.promoCostSubtitleScheduledForSingleYear, {
                start_date: h,
                discounted_cost: o,
              })
            : e.formatMessage(n.promoCostSubtitleScheduledForPluralYears, {
                start_date: h,
                discounted_cost: o,
                num_years: f,
              });
    }
  return {
    disclaimer: { id: `promoDisclaimer`, defaultMessage: C, article: w },
    fullPriceResumeDate: b,
    fullPriceResumeDateTimestamp: y.getTime(),
    summary: T,
    scheduledCostDuration: D,
  };
}
function te(e, t) {
  return e === `go`
    ? `https://help.openai.com/en/articles/12501659-chatgpt-go-promotions-and-referrals`
    : `https://help.openai.com/en/articles/10492689-chatgpt-plus-promotions-referrals`;
}
function ne(e) {
  return (
    e != null && `percentage` in e.discount && e.discount.percentage === 100
  );
}
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (_(),
      y(),
      x(),
      r(),
      (F = `go-1-month-free`),
      (I = `go-2-months-50-pct-off`),
      (L = `go-1-month-50-pct-off`),
      (R = `go-3-months-50-pct-off`),
      (z = `plus-1-month-free`),
      (B = `plus-1-month-50-pct-off`),
      (V = `plus-2-months-50-pct-off`),
      (H = `plus-3-months-50-pct-off`),
      (U = `plus-1-month-free-for-go`),
      (W = [z, U, `resurrection-discount-v1-plus-1-month-100-pct-off`]),
      (G = [
        B,
        V,
        H,
        `resurrection-discount-v1-plus-1-month-25-pct-off`,
        `resurrection-discount-v1-plus-1-month-50-pct-off`,
        `resurrection-discount-v1-plus-1-month-75-pct-off`,
      ]),
      (K = [F, `resurrection-discount-v1-go-1-month-100-pct-off`]),
      (q = [
        L,
        I,
        R,
        `resurrection-discount-v1-go-1-month-25-pct-off`,
        `resurrection-discount-v1-go-1-month-50-pct-off`,
        `resurrection-discount-v1-go-1-month-75-pct-off`,
      ]),
      (J = {
        [z]: { discountPercentage: 100, durationNumPeriods: 1 },
        [U]: { discountPercentage: 100, durationNumPeriods: 1 },
        [B]: { discountPercentage: 50, durationNumPeriods: 1 },
        [V]: { discountPercentage: 50, durationNumPeriods: 2 },
        [H]: { discountPercentage: 50, durationNumPeriods: 3 },
      }),
      (Y = {
        [F]: { discountPercentage: 100, durationNumPeriods: 1 },
        [L]: { discountPercentage: 50, durationNumPeriods: 1 },
        [I]: { discountPercentage: 50, durationNumPeriods: 2 },
        [R]: { discountPercentage: 50, durationNumPeriods: 3 },
      }));
  }))();
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = t({
      free: { id: `pricingPlanConstants.free.name`, defaultMessage: `Free` },
      plus: { id: `pricingPlanConstants.plus.name`, defaultMessage: `Plus` },
      go: { id: `pricingPlanConstants.go.name`, defaultMessage: `Go` },
      team: {
        id: `pricingPlanConstants.teams.teamPlanName`,
        defaultMessage: `Business`,
      },
      pro: { id: `pricingPlanConstants.pro.name`, defaultMessage: `Pro` },
    })),
      (Q = t({
        subscription: {
          id: `planUpgradeModal.subscription.numberedTiers`,
          defaultMessage: `ChatGPT {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{plan}}} subscription`,
        },
        targetPlan: {
          id: `chatgpt.delinquent_upgrade.confirmation.target_plan.numberedTiers`,
          defaultMessage: `ChatGPT {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{plan}}}`,
        },
        proratedCredit: {
          id: `planUpgradeModal.proratedCreditInfo.numberedTiers`,
          defaultMessage: `Prorated credit for the remainder of your {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{plan}}} subscription`,
        },
      })));
  }))();
}
export {
  n as S,
  A as _,
  q as a,
  ne as b,
  z as c,
  w as d,
  O as f,
  ee as g,
  E as h,
  F as i,
  G as l,
  D as m,
  Z as n,
  K as o,
  k as p,
  $ as r,
  U as s,
  Q as t,
  W as u,
  j as v,
  r as x,
  X as y,
};
//# sourceMappingURL=plan-names-c0397f7cf7f2.js.map
