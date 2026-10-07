import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  S0t as r,
  ikt as i,
  jjt as a,
  kjt as o,
  lkt as s,
  mkt as c,
  vYt as l,
} from "./app-shared-122c56612a72.js";
import {
  $T as u,
  ACt as d,
  CCt as f,
  TCt as p,
  eE as m,
  tE as h,
} from "./app-initial-69cd8dbddec5.js";
import { n as g, r as _ } from "./subscription-update-plan-c4639aa28585.js";
import {
  a as v,
  n as y,
  o as b,
  r as x,
  t as S,
} from "./stripe-payment-confirmation-ff492adf70b6.js";
function C({ stripe: e, paymentIntentClientSecret: t, sdkMethod: n }) {
  return n === `confirmPixPayment`
    ? e.confirmPixPayment(t)
    : n === `confirmPayment`
      ? e.confirmPayment({
          clientSecret: t,
          redirect: `if_required`,
          confirmParams: { return_url: window.location.href },
        })
      : e.confirmCardPayment(t);
}
async function w({
  updateResult: e,
  stripePromise: t,
  isStripeClientBootstrapError: n,
  isPaymentMethodRecoveryEnabled: r,
  isOpen: i,
  cleanupPendingSubscriptionUpdate: a,
  onDiagnostic: o,
}) {
  if (e.status !== `requires_action`) return { status: `complete` };
  let s = {
    paymentIntentId: e.payment_intent.id,
    invoiceId: e.pending_update_invoice_id,
    recoveryEnabled: r,
  };
  E(o, { ...s, type: `confirmation_started` });
  let c = (e) => (
      E(o, {
        ...s,
        type: `confirmation_resolved`,
        outcome: e.status,
        failureReason: e.status === `payment_method_failed` ? e.reason : void 0,
      }),
      e
    ),
    l = (t) => (
      a(e.payment_intent.id, e.pending_update_invoice_id),
      c({ status: `payment_method_failed`, reason: t })
    );
  try {
    let u = e.payment_intent?.client_secret,
      d =
        e.payment_intent &&
        `next_action_type` in e.payment_intent &&
        typeof e.payment_intent.next_action_type == `string`
          ? e.payment_intent.next_action_type
          : null;
    if (
      (E(o, { ...s, type: `phase_started`, phase: `stripe_bootstrap` }),
      n || !t || !u)
    )
      throw (
        E(o, {
          ...s,
          type: `phase_settled`,
          phase: `stripe_bootstrap`,
          outcome: `unavailable`,
        }),
        Error(`Payment confirmation is still loading. Please try again.`)
      );
    let f;
    try {
      f = await t;
    } catch (e) {
      throw (
        E(o, {
          ...s,
          type: `phase_settled`,
          phase: `stripe_bootstrap`,
          outcome: `rejected`,
        }),
        e
      );
    }
    if (
      (E(o, {
        ...s,
        type: `phase_settled`,
        phase: `stripe_bootstrap`,
        outcome: f ? `resolved` : `unavailable`,
      }),
      !f)
    )
      throw Error(`Payment confirmation is still loading. Please try again.`);
    if (!i())
      return (
        a(e.payment_intent.id, e.pending_update_invoice_id),
        c({ status: `closed` })
      );
    let p =
        r && d === O
          ? `confirmPixPayment`
          : r && d === D
            ? `confirmPayment`
            : `confirmCardPayment`,
      m = 0,
      h = await S({
        confirmPaymentIntent: () => {
          let e = () =>
            C({ stripe: f, paymentIntentClientSecret: u, sdkMethod: p });
          if (!o) return e();
          let t = {
            ...s,
            phase: `stripe_confirmation`,
            sdkCallNumber: ++m,
            sdkMethod: p,
            nextActionType: d,
          };
          E(o, { ...t, type: `phase_started` });
          let n;
          try {
            n = e();
          } catch (e) {
            throw (
              E(o, { ...t, type: `phase_settled`, outcome: `rejected` }),
              e
            );
          }
          return n.then(
            (e) => (
              E(o, {
                ...t,
                type: `phase_settled`,
                outcome:
                  e.error?.code === `lock_timeout`
                    ? `returned_lock_timeout`
                    : e.error
                      ? `returned_error`
                      : `resolved`,
                paymentIntentStatus: e.paymentIntent?.status,
                failureReason: e.error ? v(e.error) : void 0,
              }),
              e
            ),
            (e) => {
              throw (
                E(o, { ...t, type: `phase_settled`, outcome: `rejected` }),
                e
              );
            },
          );
        },
        shouldRetry: i,
      });
    if (!i())
      return (
        a(e.payment_intent.id, e.pending_update_invoice_id),
        c({ status: `closed` })
      );
    if (h.error) {
      if (h.error.code === `lock_timeout`) throw Error(h.error.message);
      if (r) return l(v(h.error));
      throw Error(h.error.message);
    }
    let g = `paymentIntent` in h ? h.paymentIntent : null;
    if (
      g?.status === `processing` ||
      (r && g?.status === `requires_action` && d === O)
    )
      return c({ status: `pending` });
    if (g != null) {
      let e = y(g);
      if (e != null && (g.status === `requires_payment_method` || r))
        return l(e);
    }
    if (r) {
      if (g?.status === `requires_action`) return l(`authentication_failed`);
      if (g?.status !== `succeeded`) return l(`other`);
    }
  } catch (t) {
    throw (
      E(o, { ...s, type: `confirmation_rejected` }),
      a(e.payment_intent.id, e.pending_update_invoice_id),
      t
    );
  }
  return c({ status: `complete` });
}
async function T({
  updateResult: e,
  stripePromise: t,
  isStripeClientBootstrapError: n,
  isPaymentMethodRecoveryEnabled: r,
  isOpen: i,
  cleanupPendingSubscriptionUpdate: a,
  onDiagnostic: o,
}) {
  if (e.status === `pending`) return { status: `pending` };
  if (e.status === `payment_method_failed`)
    return (
      a(e.pending_update_payment_intent_id, e.pending_update_invoice_id),
      {
        status: `payment_method_failed`,
        reason: e.payment_method_failure_reason ?? `other`,
        detail: e.payment_method_failure_detail ?? null,
        source: `update`,
      }
    );
  if (e.status === `setup_required`)
    return {
      status: `setup_required`,
      setupIntentClientSecret: e.setup_intent_client_secret,
    };
  let s = await w({
    updateResult: e,
    stripePromise: t,
    isStripeClientBootstrapError: n,
    isPaymentMethodRecoveryEnabled: r,
    isOpen: i,
    cleanupPendingSubscriptionUpdate: a,
    onDiagnostic: o,
  });
  return s.status === `payment_method_failed`
    ? { ...s, source: `confirmation` }
    : s;
}
function E(e, t) {
  try {
    e?.(t);
  } catch {}
}
var D, O;
function k() {
  return (k = e(() => {
    (x(),
      b(),
      (D = `upi_handle_redirect_or_display_qr_code`),
      (O = `pix_display_qr_code`));
  }))();
}
async function A(e, n) {
  let { accountId: a, updatedPlan: c, userId: l } = n,
    p =
      m(n.signal) ??
      u(e, n.signal, { accountId: a, userId: l, targetPlan: g(c) }),
    h = !1,
    _ = !1,
    y = !1,
    b,
    x,
    S = async () => {
      h &&
        e.get(i) === a &&
        e.get(s) === l &&
        ((h = !1),
        await t.safePost(`/subscriptions/cancel`, {
          requestBody: { account_id: a },
          additionalHeaders: { [r]: a },
        }));
    };
  try {
    for (;;) {
      if (((_ = !1), (y = !1), !n.isActive())) return { status: `closed` };
      if (!n.willRenew && !n.promoCode) {
        if (
          (await t.safePost(`/subscriptions/renew`, {
            requestBody: { account_id: a },
            signal: n.signal,
            additionalHeaders: { [r]: a },
          }),
          (h = !0),
          !n.isActive())
        )
          return { status: `closed` };
        if (!(await n.revalidatePaymentMethod()))
          return (
            await S(),
            {
              status: `payment_method_failed`,
              reason: `payment_method_unavailable`,
              source: `update`,
            }
          );
      }
      (n.onSubmit?.(), (_ = !0));
      let o = await d({
        accountId: a,
        updatedPlan: c,
        promoCampaign: n.promoCampaign,
        promoCode: n.promoCode,
        paymentMethodId: b == null ? n.paymentMethodId : void 0,
        setupIntentId: b,
        signal: n.signal,
        expectedAccountId: a,
      });
      y = !0;
      let u = null;
      (o.status === `requires_action`
        ? (u = o.payment_intent.id)
        : o.status === `payment_method_failed` &&
          (u = o.pending_update_payment_intent_id),
        p?.record(
          `update_result_received`,
          { outcome: o.status ?? `complete`, modalOpen: n.isActive() },
          {
            paymentIntentId: u,
            invoiceId:
              `pending_update_invoice_id` in o
                ? o.pending_update_invoice_id
                : null,
          },
        ));
      let m = p?.startPhase(`update_result_handling`),
        g,
        C = await T({
          updateResult: o,
          stripePromise: Promise.resolve(n.stripe),
          isStripeClientBootstrapError: !1,
          isPaymentMethodRecoveryEnabled: n.isPaymentMethodRecoveryEnabled,
          isOpen: n.isActive,
          onDiagnostic: p?.observePayment,
          cleanupPendingSubscriptionUpdate: (t, n) => {
            e.get(i) === a &&
              e.get(s) === l &&
              (g = f({
                accountId: a,
                expectedPaymentIntentId: t ?? void 0,
                pendingUpdateInvoiceId: n ?? void 0,
                expectedAccountId: a,
              }).then(
                () => void 0,
                (e) => {
                  x =
                    e instanceof Error
                      ? e
                      : Error(`Unable to clear pending subscription update`, {
                          cause: e,
                        });
                },
              ));
          },
        })
          .finally(() => g)
          .then(
            (e) => (m?.settle(`resolved`), e),
            (e) => {
              throw (m?.settle(`rejected`), e);
            },
          );
      if (!n.isActive()) return { status: `closed` };
      if (x != null) throw x;
      if (C.status === `setup_required`) {
        if ((await S(), !n.isActive())) return { status: `closed` };
        if (!n.mandateRecovery || b != null)
          return {
            status: `payment_method_failed`,
            reason: `other`,
            source: `update`,
          };
        let e = p?.startPhase(`stripe_confirmation`, {
            sdkMethod: `confirmSetup`,
            recoveryEnabled: n.isPaymentMethodRecoveryEnabled,
          }),
          t;
        try {
          t = await n.stripe.confirmSetup({
            clientSecret: C.setupIntentClientSecret,
            redirect: `if_required`,
            confirmParams: { return_url: window.location.href },
          });
        } catch (t) {
          throw (
            e?.settle(`rejected`),
            p?.record(`confirmation_result_rejected`, {
              outcome: `rejected`,
              sdkMethod: `confirmSetup`,
              recoveryEnabled: n.isPaymentMethodRecoveryEnabled,
            }),
            t
          );
        }
        if ((e?.settle(t.error ? `returned_error` : `returned`), !n.isActive()))
          return (
            p?.record(`confirmation_result_resolved`, {
              outcome: `closed`,
              sdkMethod: `confirmSetup`,
              recoveryEnabled: n.isPaymentMethodRecoveryEnabled,
            }),
            { status: `closed` }
          );
        if (t.error) {
          let e = v(t.error);
          return (
            p?.record(`confirmation_result_resolved`, {
              outcome: `payment_method_failed`,
              failureReason: e,
              sdkMethod: `confirmSetup`,
              recoveryEnabled: n.isPaymentMethodRecoveryEnabled,
            }),
            {
              status: `payment_method_failed`,
              reason: e,
              source: `confirmation`,
            }
          );
        }
        if (t.setupIntent?.status !== `succeeded`)
          return (
            p?.record(`confirmation_result_resolved`, {
              outcome: `payment_method_failed`,
              failureReason: `authentication_failed`,
              sdkMethod: `confirmSetup`,
              recoveryEnabled: n.isPaymentMethodRecoveryEnabled,
            }),
            {
              status: `payment_method_failed`,
              reason: `authentication_failed`,
              source: `confirmation`,
            }
          );
        (p?.record(`confirmation_result_resolved`, {
          outcome: `complete`,
          sdkMethod: `confirmSetup`,
          recoveryEnabled: n.isPaymentMethodRecoveryEnabled,
        }),
          (b = t.setupIntent.id));
        continue;
      }
      return (C.status === `payment_method_failed` && (await S()), C);
    }
  } catch (e) {
    if (!n.isActive()) return { status: `closed` };
    if (x != null) return { status: `unknown` };
    let t =
      e instanceof o && e.status >= 400 && e.status < 500 && e.status !== 408;
    return _ && !y && (n.isPendingUpdateError(e) || !t)
      ? { status: `unknown` }
      : (await S().catch(() => void 0),
        {
          status: `request_failed`,
          error:
            e instanceof Error
              ? e
              : Error(`Unable to confirm subscription update`, { cause: e }),
        });
  } finally {
    _ || (await S().catch(() => void 0));
  }
}
function j() {
  return (j = e(() => {
    (k(), l(), c(), n(), h(), _(), p(), a());
  }))();
}
export { j as n, k as r, A as t };
//# sourceMappingURL=confirm-subscription-upgrade-79e97dc7fa67.js.map
