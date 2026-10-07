import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
import { Wwt as r, dTt as i } from "./app-initial-69cd8dbddec5.js";
import { eo as a, io as o } from "./app-primary-1a9a7a89414a.js";
var s;
function c() {
  return (c = e(() => {
    (n(),
      (s = t({
        resetSucceeded: {
          id: `chatgpt.codex.rate_limit_reset.checkout.completion.success.toast`,
          defaultMessage: `Usage limits reset`,
          description: `Short success toast shown to a Codex customer after checkout confirms their purchased usage-limit reset was redeemed and immediately before returning them to their originating ChatGPT session or Codex desktop app.`,
        },
        purchaseSucceeded: {
          id: `chatgpt.codex.rate_limit_reset.checkout.completion.pending.toast`,
          defaultMessage: `Purchase successful`,
          description: `Short reassuring success toast shown to a Codex customer after payment succeeds but the purchased usage-limit reset is not yet confirmed. It must not state or imply that usage limits have already been reset.`,
        },
        pendingForCodex: {
          id: `checkout.resetPurchasePending`,
          defaultMessage: `Purchase successful. Your usage reset is pending.`,
          description: `Success toast on the Codex web return after payment succeeds while the purchased usage reset is still pending. It must not say the user's usage limits have already been reset.`,
        },
        paymentFailed: {
          id: `chatgpt.codex.rate_limit_reset.checkout.completion.payment_failed.toast`,
          defaultMessage: `Payment failed. Please try again.`,
          description: `Short warning toast shown to a Codex customer when a usage-limit reset checkout confirms that payment failed.`,
        },
        purchaseFailed: {
          id: `chatgpt.codex.rate_limit_reset.checkout.completion.failure.toast`,
          defaultMessage: `We couldn’t complete your purchase. Please try again.`,
          description: `Short warning toast shown to a Codex customer when a usage-limit reset checkout cannot complete its payment confirmation request.`,
        },
        unconfirmed: {
          id: `chatgpt.codex.rate_limit_reset.checkout.completion.unconfirmed.toast`,
          defaultMessage: `We couldn’t confirm your purchase yet. Check your billing activity before trying again.`,
          description: `Warning toast for a Codex customer when the payment fulfillment request has an unknown outcome. Ask them to check billing activity before attempting another usage-limit reset purchase, without implying that payment succeeded.`,
        },
      })));
  }))();
}
function l(e) {
  return e === `plus` || e === `prolite` || e === `pro`;
}
function u(e) {
  return l(e) ? `${e}_enabled` : null;
}
function d({
  billingDetails: e,
  planType: t,
  purchaseAttemptId: n,
  checkoutAppearance: r,
  cancelUrl: i,
}) {
  return {
    billing_details: e,
    checkout_ui_mode: `custom`,
    entry_point: a.CODEX_RATE_LIMIT_RESET,
    purchase_attempt_id: n,
    rate_limit_reset_purchase_data: { reset_plan_tier: t },
    checkout_appearance: r,
    cancel_url: i,
  };
}
function f(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `tag` in e &&
    e.tag === `custom_checkout_session` &&
    `checkout_kind` in e &&
    e.checkout_kind === r.RateLimitReset &&
    `entry_point` in e &&
    e.entry_point === a.CODEX_RATE_LIMIT_RESET
  );
}
function p(e, t) {
  return e != null && e >= 400 && e < 500
    ? e === 422
      ? `payment_failed`
      : `other_error`
    : t;
}
function m(e, t) {
  return e?.success === !0 && e.checkout_kind === r.RateLimitReset
    ? `reset_purchase_status` in e &&
      e.reset_purchase_status === `reset_redeemed`
      ? `redeemed`
      : `pending`
    : t;
}
async function h({
  outcome: e,
  pendingMessage: t,
  invalidateUsage: n,
  onInvalidationError: r,
  notify: i,
  returnToOrigin: a,
}) {
  if (e === `redeemed`)
    try {
      await n();
    } catch (e) {
      r?.(e);
    }
  let o = {
    redeemed: s.resetSucceeded,
    pending: s[t],
    payment_failed: s.paymentFailed,
    unconfirmed: s.unconfirmed,
    other_error: s.purchaseFailed,
  };
  (i({
    level: e === `redeemed` || e === `pending` ? `success` : `warning`,
    message: o[e],
  }),
    a());
}
function g() {
  return (g = e(() => {
    (i(), o(), c());
  }))();
}
export { u as a, l as c, p as i, h as n, g as o, m as r, f as s, d as t };
//# sourceMappingURL=rate-limit-reset-checkout-60098665b80a.js.map
