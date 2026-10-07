import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
import {
  Wwt as r,
  _Tt as i,
  dTt as a,
  pTt as o,
  sTt as s,
  vTt as c,
} from "./app-initial-69cd8dbddec5.js";
import { go as l, ho as u } from "./app-primary-1a9a7a89414a.js";
var d;
function f() {
  return (f = e(() => {
    (n(),
      (d = t({
        nativeSaveChoiceError: {
          id: `chatgpt.checkout.saved_payment.reuse.native_choice_error`,
          defaultMessage: `Start a new checkout to review whether this card is saved for future purchases`,
          description: `Checkout error when Stripe's visible card-saving choice is unavailable or no longer matches the choice allowed by this checkout's billing country or earlier payment attempt. The customer must start a new checkout to review the card-saving option before paying. Saving here means offering the card for later OpenAI purchases, separate from Link signup and subscription renewals.`,
        },
        expressAutoReloadError: {
          id: `chatgpt.checkout.saved_payment.reuse.express.auto_reload_error`,
          defaultMessage: `Choose a card and review the save and auto-reload options before paying.`,
          description: `Temporary placeholder checkout error when a standalone credit customer enrolled in the saved-payment experiment tries express checkout while auto-reload is on. They must choose a card in the payment form so the two separate consent choices are visible. Replace with approved localized language before launch.`,
        },
        retryCountryError: {
          id: `chatgpt.checkout.saved_payment.reuse.retry_country_error`,
          defaultMessage: `Your billing country changed. Start a new checkout to continue.`,
          description: `Temporary placeholder checkout error when an OAICS customer chose to save a new card on an earlier payment attempt, but changed billing country to one where default-on saving is unavailable. The same payment attempt cannot change a persisted save choice. Replace with approved localized language before launch.`,
        },
        unsupportedMethodError: {
          id: `chatgpt.checkout.saved_payment.reuse.unsupported_method_error`,
          defaultMessage: `Choose a card or Link to continue this checkout.`,
          description: `Temporary placeholder checkout error if Stripe unexpectedly shows a non-card, non-Link method in a saved-payment experiment session that was enrolled only for card and Link. The customer may switch to an eligible method without losing the form. Replace with approved localized language before launch.`,
        },
        autoReloadCardError: {
          id: `chatgpt.checkout.saved_payment.reuse.auto_reload_card_error`,
          defaultMessage: `Choose a card or turn off auto-reload to continue.`,
          description: `Temporary placeholder checkout error when a standalone credit purchaser selects a non-card payment method with auto-reload on. Auto-reload requires a saved eligible card or a new card with the separate save consent. Replace with approved localized language before launch.`,
        },
        autoReloadSaveError: {
          id: `chatgpt.checkout.saved_payment.reuse.auto_reload_save_error`,
          defaultMessage: `Save this card or turn off auto-reload to continue.`,
          description: `Temporary placeholder checkout error when a standalone credit purchaser opts out of saving a new card but enables auto-reload. Their save opt-out remains effective and they must actively check saving or turn auto-reload off. Replace with approved localized language before launch.`,
        },
      })));
  }))();
}
function p({
  enabled: e,
  selectedPaymentMethod: t,
  expressPaymentType: n,
  saveForReuse: r,
}) {
  return e
    ? n == null
      ? t.type === `link` || t.isLinkWallet
        ? `link`
        : t.type === `card`
          ? t.isSaved
            ? `saved_card`
            : r
              ? `new_card_saved`
              : `new_card_unsaved`
          : `none`
      : n === `link`
        ? `link`
        : `express_wallet`
    : `none`;
}
function m({
  checkoutSessionId: e,
  arm: t,
  billingCountry: n,
  selectedPaymentMethod: r,
  expressPaymentType: a,
  saveForReuse: o,
  nativeSaveChoice: s,
  lockedSaveChoice: u,
  isStandaloneCredit: d,
  autoReloadEnabled: f,
  hasPaymentMethod: m = !0,
}) {
  let h = l(e) && i(t),
    g = c(t, n),
    _ = d && f,
    v = u ?? (g && o),
    y = p({
      enabled: h && m,
      selectedPaymentMethod: r,
      expressPaymentType: a,
      saveForReuse: v,
    }),
    b = y === `new_card_saved` || y === `new_card_unsaved`;
  return {
    hasOpenAIControlledSaveChoice: h,
    hasEligibleSaveBillingCountry: g,
    isAutoReloadSavingRequired: _,
    isSaveChoiceChecked: v,
    savedPaymentConsentMode: y,
    isNewCardInSavedPaymentTreatment: b,
    nativeSaveChoice: s,
    hasLockedIneligibleSaveChoice: u === !0 && !g,
    isAutoReloadSaveChoiceBlocked: b && _ && !v,
    isAutoReloadPaymentMethodBlocked:
      h && _ && r.type != null && (r.type !== `card` || r.isLinkWallet),
    isUnexpectedTreatmentPaymentMethod:
      h && r.type != null && r.type !== `card` && r.type !== `link`,
  };
}
function h({
  policy: e,
  saveForReuse: t,
  nativeSaveChoice: n = e.nativeSaveChoice,
  selectedPaymentMethod: r,
  expressPaymentType: i,
  hasPaymentMethod: a,
}) {
  let o;
  e.isNewCardInSavedPaymentTreatment && e.hasLockedIneligibleSaveChoice
    ? (o = d.retryCountryError)
    : e.isNewCardInSavedPaymentTreatment &&
        n !== void 0 &&
        n !== (e.hasEligibleSaveBillingCountry && t)
      ? (o = d.nativeSaveChoiceError)
      : e.isNewCardInSavedPaymentTreatment &&
        e.isAutoReloadSavingRequired &&
        (!t || !e.hasEligibleSaveBillingCountry) &&
        (o = d.autoReloadSaveError);
  let s = o;
  e.hasOpenAIControlledSaveChoice && e.isAutoReloadSavingRequired && i != null
    ? (s = d.expressAutoReloadError)
    : o !== d.retryCountryError &&
        a &&
        e.hasOpenAIControlledSaveChoice &&
        i == null &&
        r.type != null &&
        r.type !== `card` &&
        r.type !== `link`
      ? (s = d.unsupportedMethodError)
      : o !== d.retryCountryError &&
        a &&
        e.hasOpenAIControlledSaveChoice &&
        e.isAutoReloadSavingRequired &&
        r.type != null &&
        (r.type !== `card` || r.isLinkWallet) &&
        (s = d.autoReloadCardError);
  let c;
  return (
    e.isNewCardInSavedPaymentTreatment
      ? (c = e.hasEligibleSaveBillingCountry && t)
      : e.hasOpenAIControlledSaveChoice &&
        (i === `apple_pay` || i === `google_pay`) &&
        (c = !1),
    { errorMessage: s, saveChoiceError: o, savePaymentMethodForReuse: c }
  );
}
function g({
  arm: e,
  savedPaymentMethodsEnabled: t,
  savePaymentMethodCheckboxEnabled: n = !0,
  disableSavedPaymentMethods: r = !1,
  requireExplicitDisabledOptions: a = !1,
}) {
  if (r) return { enableSave: `never`, enableRedisplay: `never` };
  let o = i(e);
  return t || o
    ? {
        enableSave: e === `save_default` || (!o && n) ? `auto` : `never`,
        enableRedisplay: `auto`,
      }
    : a
      ? { enableSave: `never`, enableRedisplay: `never` }
      : void 0;
}
function _() {
  return (_ = e(() => {
    (a(), f(), u());
  }))();
}
function v(e = r.Standard, t, n, i, a) {
  let o = e === r.StandaloneCredit && s(t) !== `unknown`;
  return g({
    arm: a,
    savedPaymentMethodsEnabled: n ?? !1,
    savePaymentMethodCheckboxEnabled: !o || i !== !1,
    disableSavedPaymentMethods: t === `paypal_promo_checkout`,
    requireExplicitDisabledOptions: o,
  });
}
function y(e) {
  let t = e?.[S];
  if (t === `true`) return !0;
  if (t === `false`) return !1;
}
function b(e) {
  return e?.[C] !== `false`;
}
function x({
  customerSessionClientSecret: e,
  checkoutState: t,
  checkoutKind: n = r.Standard,
  checkoutEntryPoint: i,
  requiresSavedPaymentMethod: a = !1,
  savedPaymentMethodsEnabled: s,
  savePaymentMethodCheckboxEnabled: c,
  savedPaymentLinkArm: l,
  appearance: u,
  paymentMethodTypes: d,
  customPaymentMethods: f,
}) {
  if (e == null || t == null) return null;
  let p = v(n, i, s, c, l),
    m = t.total.total.minorUnitsAmount,
    h = o(n, t, a),
    g =
      n === r.StandaloneCredit
        ? m > 0
          ? `payment`
          : h
            ? `setup`
            : `subscription`
        : n === r.RateLimitReset
          ? `payment`
          : `subscription`,
    _ = {
      mode: g,
      ...(g === `setup` ? void 0 : { amount: m }),
      ...(g === `payment` && a ? { setupFutureUsage: `off_session` } : void 0),
      currency: t.currency,
      appearance: u,
      customerSessionClientSecret: e,
      ...(p ? { savedPaymentMethod: p } : void 0),
    };
  return (
    d != null && (_.paymentMethodTypes = d),
    f != null && (_.customPaymentMethods = f),
    _
  );
}
var S, C;
function w() {
  return (w = e(() => {
    (_(),
      a(),
      (S = `saved_payment_methods_enabled`),
      (C = `save_payment_method_checkbox_enabled`));
  }))();
}
export { w as a, _ as c, y as i, b as n, m as o, v as r, h as s, x as t };
//# sourceMappingURL=elements-options-f94fc1a5c921.js.map
