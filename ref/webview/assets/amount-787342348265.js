import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { M9 as t, dTt as n, iTt as r } from "./app-initial-69cd8dbddec5.js";
function i(e) {
  return e === `prolite`
    ? u.proPlanTitle
    : e === `team`
      ? u.businessPlanTrialTitle
      : e === `go`
        ? u.goPlanTrialTitle
        : u.plusPlanTitle;
}
var a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((a = t({
      errorProcessingPayment: {
        id: `CheckoutVerifyRoute.errorProcessingPayment`,
        description: `Text displayed when there was an error processing the user's payment.`,
        defaultMessage: `There was an error processing your payment`,
      },
      returnButtonText: {
        id: `CheckoutVerifyRoute.returnButtonText`,
        description: `Text displayed on button that takes user back to ChatGPT after a failed payment`,
        defaultMessage: `Return to ChatGPT`,
      },
    })),
      (o = t({
        promoRemoved: {
          id: `checkout.promo_removed.error.checkout_failed`,
          defaultMessage: `We couldn’t complete checkout with this promotion. Review the updated price and try again without it.`,
          description: `Inline error on the subscription checkout form after an unsuccessful promotional checkout and removal of the promotion. Describe this checkout attempt, without implying the promotion expired or the customer is ineligible. The checkout now shows the price without the promotion. Ask the customer to review that price and submit again; this submission has not charged them. Plain text, no placeholders.`,
        },
        subscriptionLimit: {
          id: `CheckoutForm.bannerMessageSubscriptionLimit`,
          defaultMessage: `Unable to purchase an additional subscription.`,
          description: `Error message in the ChatGPT checkout form or wallet payment sheet when a customer's attempt to buy another subscription is blocked by the subscription limit. Calmly explain that the additional purchase cannot proceed. Keep this a short plain-text sentence.`,
        },
        invalidBillingDetails: {
          id: `CheckoutForm.bannerMessageInvalidBillingDetails`,
          defaultMessage: `Check your billing details and try again.`,
          description: `Inline error on the checkout payment form after the server rejects the customer's billing details before payment confirmation. Ask the customer to review their billing details, including those attached to a selected payment method or wallet, before submitting again. Short actionable sentence with no placeholders.`,
        },
        taxIdVerificationPending: {
          id: `CheckoutForm.bannerMessageTaxIdVerificationPending`,
          defaultMessage: `Your tax ID is still being verified. Please try again shortly.`,
          description: `Inline error on the checkout payment form after a customer tries to pay while their business tax ID is still being verified. Reassure the customer that verification is in progress and ask them to retry payment shortly. Keep to two short sentences.`,
        },
        creditPriceRefreshRequired: {
          id: `StandaloneCreditCheckout.priceReview.refreshRequired`,
          defaultMessage: `Refresh checkout to review the latest price.`,
          description: `Inline notice in standalone credit checkout when the server cannot verify which total the customer approved. Ask the customer to refresh the page before trying the purchase again.`,
        },
        expressPaymentStatus: {
          id: `StandaloneCreditCheckout.priceReview.expressPaymentStatusNotice`,
          defaultMessage: `Check your purchase status before trying again.`,
          description: `Message that dismisses an express payment sheet when a standalone credit checkout has ended and its payment outcome must be checked. Do not imply that the price changed or that payment failed.`,
        },
        expressPriceReview: {
          id: `StandaloneCreditCheckout.priceReview.expressPaymentNotice`,
          defaultMessage: `Review the updated total before confirming your purchase.`,
          description: `Message that dismisses an express payment sheet for a standalone credit purchase when its quoted price changes. Direct the customer back to checkout to review the new total and confirm explicitly.`,
        },
      })),
      (s = t({
        title: {
          id: `checkout.promo_removed.modal.title.offer_unavailable`,
          defaultMessage: `This offer can’t be applied`,
          description: `Title of the subscription checkout dialog shown when an attempted purchase cannot use its promotional offer. Reassure the customer that they can still review the regular price; no purchase has completed. Short heading with no placeholders.`,
        },
        description: {
          id: `checkout.promo_removed.modal.description.offer_unavailable`,
          defaultMessage: `You can still subscribe without the offer. Review the regular price before subscribing.`,
          description: `Body of the subscription checkout dialog after a promotional purchase attempt fails and the server prepares a checkout without the offer. Explain that the customer can review the regular price before deciding whether to submit a new purchase. The current attempt has not charged them. Plain text with no placeholders.`,
        },
        reviewPrice: {
          id: `checkout.promo_removed.modal.button.review_price`,
          defaultMessage: `Review price`,
          description: `Primary button in the subscription checkout offer-removal dialog. Opens the replacement checkout at the regular price for review; clicking it does not purchase or charge. The other button returns to plans. Short button label with no placeholders.`,
        },
        backToPlans: {
          id: `checkout.promo_removed.modal.button.back_to_plans`,
          defaultMessage: `Back to plans`,
          description: `Secondary button in the subscription checkout offer-removal dialog. Leaves the unpaid checkout and returns to the plan choices without accepting the regular price. The other button reviews the price. Short button label with no placeholders.`,
        },
      })),
      (c = t({
        standardUsage: {
          id: `CheckoutPlanSelector.usageTier.standard`,
          defaultMessage: `Standard`,
          description: `Short label for the lowest of three paid Pro usage tiers in checkout. Selecting it chooses the Pro 100 monthly subscription. The other options offer More usage and Max usage; Standard is a usage level, not a separate plan name.`,
        },
        moreUsage: {
          id: `CheckoutPlanSelector.usageTier.more`,
          defaultMessage: `More usage`,
          description: `Short label for the middle of three paid Pro usage tiers in checkout. Selecting it chooses the Pro 200 monthly subscription, between Standard and Max usage. More describes the usage allowance, not the tier name.`,
        },
        maxUsage: {
          id: `CheckoutPlanSelector.usageTier.max`,
          defaultMessage: `Max usage`,
          description: `Short label for the highest of three paid Pro usage tiers in checkout. Selecting it chooses the Pro 500 monthly subscription. Max means the largest usage allowance, not unlimited usage.`,
        },
        upgradeToPro: {
          id: `CheckoutPlanSelector.usageTier.upgrade`,
          defaultMessage: `Upgrade to Pro`,
          description: `Primary payment confirmation button in Pro subscription checkout, shown for any of the three usage tiers. Clicking it purchases the selected monthly subscription. Pro is the subscription name; keep the label short.`,
        },
        pricePerMonth: {
          id: `CheckoutPlanSelector.pricePerMonth`,
          defaultMessage: `{price}/month`,
          description: `Monthly price shown under each Pro checkout plan option card title.`,
        },
      })),
      (l = t({
        offerApplied: {
          id: `CheckoutOfferTopBanner.offerApplied`,
          defaultMessage: `Offer applied: {offerName}`,
          description: `Banner copy shown when a promotional discount is active on the checkout page. {offerName} is the user visible name of the applied offer.`,
        },
        additionalOfferApplied: {
          id: `chatgpt.checkout.paypal_promo.banner.additional_offer_applied`,
          defaultMessage: `Additional offer applied: {offerName}`,
          description: `Banner shown on the PayPal Germany ChatGPT Plus cashback checkout when an additional OpenAI promotion is applied. {offerName} is the localized name of the additional OpenAI promotion.`,
        },
        firstMonthFreeOfferApplied: {
          id: `CheckoutOfferTopBanner.firstMonthFreeOfferApplied`,
          defaultMessage: `Offer applied: First month free.`,
          description: `Banner copy shown at the top of the redesigned checkout page when a first-month-free monthly offer is active. It confirms the offer has been applied. Short sentence; keep the period.`,
        },
        viewTerms: {
          id: `CheckoutOfferTopBanner.viewTerms`,
          defaultMessage: `View terms`,
          description: `Link text that lets the user read the terms and conditions of the applied promotional offer.`,
        },
      })),
      (u = t({
        checkoutPersonalButtonText: {
          id: `CheckoutSummary.checkoutPersonalButtonText`,
          defaultMessage: `Purchase ChatGPT {planName}`,
          description: `label for the checkout button. planName is something like Go/Plus/Pro`,
        },
        skipButtonText: {
          id: `CheckoutSummary.skipButtonText`,
          defaultMessage: `Skip trial, continue with Free plan`,
          description: `Surface: checkout summary CTA button in onboarding checkout (under the order summary). Trigger: shown when onboarding offers a paid plan with free trial and user can skip. Audience/intent: end users; decline the offer and continue with the free plan. Constraints: keep under ~40 chars if possible, sentence case, fits a button; should read as a polite decline. Placeholders: none. Edge expectations: should still make sense if shown without surrounding text and must not imply a cancel/refund action.`,
        },
        freePlan: {
          id: `CheckoutSummary.headingFree`,
          defaultMessage: `Free plan`,
          description: `Heading shown in checkout when the user selects the Free plan`,
        },
        goPlan: {
          id: `CheckoutSummary.headingGo`,
          defaultMessage: `Go plan`,
          description: `Heading shown in checkout when the user selects the Go plan`,
        },
        plusPlan: {
          id: `CheckoutSummary.headingChatGPTPlus`,
          defaultMessage: `ChatGPT Plus`,
          description: `Short heading at the top of the checkout summary card after an end user selects the ChatGPT Plus plan. Keep 'ChatGPT Plus' as the official product name with this capitalization. Plain text only, with no placeholders.`,
        },
        proPlan: {
          id: `CheckoutSummary.headingPro`,
          defaultMessage: `Pro plan`,
          description: `Heading shown in checkout when the user selects the Pro plan`,
        },
        prolitePlan: {
          id: `CheckoutSummary.headingProlite`,
          defaultMessage: `Pro plan`,
          description: `Heading shown in checkout when the user selects the Prolite plan`,
        },
        sophiaPlan: {
          id: `CheckoutSummary.headingSophia`,
          defaultMessage: `Academic Researcher plan`,
          description: `Plan heading in the checkout order summary when an eligible user selects the Academic Researcher subscription. Short single-line heading.`,
        },
        businessPlan: {
          id: `CheckoutSummary.headingBusiness`,
          defaultMessage: `Business plan`,
          description: `Heading shown in checkout when the user selects the Business plan`,
        },
        plusPlanTitle: {
          id: `CheckoutSummary.plusPlanTitle`,
          defaultMessage: `Start your free Plus trial`,
          description: `Title shown in checkout when the user selects the Plus plan`,
        },
        prolitePlanTitle: {
          id: `CheckoutSummary.prolitePlanTitle`,
          defaultMessage: `Start your free Pro trial`,
          description: `Title shown in checkout when the user selects the Prolite plan`,
        },
        proPlanTitle: {
          id: `CheckoutSummary.proPlanTitle`,
          defaultMessage: `Start your free Pro trial`,
          description: `Title shown in checkout when the user selects the Pro plan`,
        },
        businessPlanTrialTitle: {
          id: `CheckoutSummary.businessPlanTrialTitle`,
          defaultMessage: `Start your free Business trial`,
          description: `Title shown in checkout when the user selects the Business plan`,
        },
        goPlanTrialTitle: {
          id: `CheckoutSummary.goPlanTrialTitle`,
          defaultMessage: `Start your free Go trial`,
          description: `Title shown in checkout when the user selects the Go plan`,
        },
      })),
      (d = t({
        annualBillingName: {
          id: `PlusCheckoutPlanSelector.annualBillingName`,
          defaultMessage: `Annual billing`,
          description: `Plan label for the yearly Plus cadence option in checkout.`,
        },
        costStructure: {
          id: `PlusCheckoutPlanSelector.costStructure`,
          defaultMessage: `/mo`,
          description: `Short cost structure suffix for the Plus checkout selector; mo abbreviates month.`,
        },
        monthlyBillingName: {
          id: `PlusCheckoutPlanSelector.monthlyBillingName`,
          defaultMessage: `Monthly billing`,
          description: `Plan label for the monthly Plus cadence option in checkout.`,
        },
      })),
      (f = t({
        businessAnnualPlanSavingsAmount: {
          id: `teamBilling.businessAnnualPlanSavingsAmount.v2`,
          defaultMessage: `You’re saving {savingsAmountMonthly}/month by choosing an annual plan. That’s {savingsAmountYearly}/year.`,
          description: `Amount saved for the Annual billing plan`,
        },
        discountUnselectedLabel: {
          id: `teamBilling.discountUnselectedLabel`,
          defaultMessage: `Save {discountedRate}%`,
          description: `Label to indicate user can save a discounted rate`,
        },
      })));
  }))();
}
function m({
  amountMinorUnits: e,
  currency: t,
  locale: n,
  maximumFractionDigits: i,
}) {
  let a = r(t),
    o = e / 10 ** a,
    s = i ?? a;
  return new Intl.NumberFormat(n, {
    style: `currency`,
    currency: t,
    minimumFractionDigits: Math.min(a, s),
    maximumFractionDigits: s,
  }).format(o);
}
function h({ intl: e, amount: t, currency: n }) {
  let i = r(n);
  return e.formatNumber(t, {
    currency: n,
    style: `currency`,
    currencyDisplay: `symbol`,
    minimumFractionDigits: i,
    maximumFractionDigits: i,
    trailingZeroDisplay: `stripIfInteger`,
  });
}
function g({ annualMonthlyEquivalent: e, monthlyAmount: t }) {
  if (!Number.isFinite(t) || !Number.isFinite(e) || t <= 0 || e < 0 || e >= t)
    return 0;
  let n = ((t - e) / t) * 100;
  return !Number.isFinite(n) || n <= 0 ? 0 : Math.floor(n + y);
}
function _(e, t) {
  return Math.floor(100 - (t / e) * 100);
}
function v({
  intl: e,
  currency: t,
  standardMonthlyAmount: n,
  standardAnnualMonthlyAmount: r,
  standardQuantity: i,
  premiumMonthlyAmount: a,
  premiumAnnualMonthlyAmount: o,
  premiumQuantity: s = 0,
}) {
  let c = (n - r) * i;
  if (s > 0) {
    if (a == null || o == null) return null;
    c += (a - o) * s;
  }
  let l = (n) =>
    e.formatNumber(n, {
      style: `currency`,
      currency: t,
      currencyDisplay: `narrowSymbol`,
      trailingZeroDisplay: `stripIfInteger`,
    });
  return e.formatMessage(f.businessAnnualPlanSavingsAmount, {
    savingsAmountMonthly: l(c),
    savingsAmountYearly: l(c * 12),
  });
}
var y;
function b() {
  return (b = e(() => {
    (p(), n(), (y = 1e-9));
  }))();
}
export {
  _ as a,
  u as c,
  a as d,
  f,
  c as g,
  p as h,
  v as i,
  s as l,
  d as m,
  h as n,
  b as o,
  i as p,
  g as r,
  l as s,
  m as t,
  o as u,
};
//# sourceMappingURL=amount-787342348265.js.map
