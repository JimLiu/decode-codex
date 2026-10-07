import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $T as t,
  aWt as n,
  eE as r,
  lWt as i,
  oWt as a,
  tE as o,
} from "./app-initial-69cd8dbddec5.js";
import { i as s, n as c } from "./queries-b1b92c41449e.js";
import { n as l, r as u } from "./subscription-update-plan-c4639aa28585.js";
import { r as d } from "./payment-method-display-ffff0d3ecb4f.js";
import { n as f } from "./payment-methods-cafa99dd62be.js";
import { n as p } from "./queries-89fe9d2a29ee.js";
import { n as m, r as h } from "./stripe-client-5b76b0755c70.js";
import { r as g } from "./billing-state-8665b37187da.js";
import { n as _, t as v } from "./display-114d83666abf.js";
import { n as y, t as b } from "./confirm-subscription-upgrade-79e97dc7fa67.js";
import {
  n as x,
  t as S,
} from "./delinquent-upgrade-preparation-d2f1bf668d6e.js";
async function C({
  scope: e,
  accountId: i,
  userId: o,
  initialPlan: s,
  updatedPlan: u,
  promoCampaign: d,
  promoCode: f,
  paymentMethodId: p,
  statsigClient: m,
  signal: g,
  isActive: _,
}) {
  if (!_()) return { status: `closed` };
  let v = (
      r(g) ?? t(e, g, { accountId: i, userId: o, targetPlan: l(u) })
    )?.startPhase(`stripe_bootstrap`),
    [y, x] = await Promise.all([
      e.queryClient.fetchQuery(c(i)),
      e.queryClient.fetchQuery(h(i)).then(
        (e) => (v?.settle(`resolved`), e),
        (e) => {
          throw (v?.settle(`rejected`), e);
        },
      ),
    ]);
  if (!_()) return { status: `closed` };
  let C = y.accounts[i];
  if (
    C?.account.structure !== `personal` ||
    C.account.plan_type !== s ||
    C.account.account_id !== i ||
    C.account.account_user_id?.split(`__`)[0] !== o
  )
    return { status: `closed` };
  if (p != null && (await w(e, i, p)) == null)
    return {
      status: `payment_method_failed`,
      reason: `payment_method_unavailable`,
      source: `update`,
    };
  if (!_()) return { status: `closed` };
  let T = a(s),
    E =
      T != null &&
      n({ currentPlan: T.pricePlan, targetPlan: l(u) }) === `upgrade`
        ? m.getLayer(`2797915223`)
        : null,
    D = E?.get(`payment_method_recovery_enabled`, !1) ?? !1,
    O = E?.get(`mandate_recovery_payment_method_types`, []) ?? [];
  return b(e, {
    accountId: i,
    userId: o,
    updatedPlan: u,
    promoCampaign: d,
    promoCode: f,
    paymentMethodId: p,
    signal: g,
    stripe: x.stripe,
    willRenew: C.last_active_subscription.will_renew === !0,
    mandateRecovery: D && Array.isArray(O) && O.length > 0,
    isPaymentMethodRecoveryEnabled: D,
    isActive: _,
    revalidatePaymentMethod: async () =>
      (p == null || (await w(e, i, p)) != null) && _(),
    isPendingUpdateError: (e) => S(e) === `subscription_update_pending`,
  });
}
async function w(e, t, n) {
  return (await e.queryClient.fetchQuery(f(t))).payment_methods.find(
    (e) => e.id === n && !d(e),
  );
}
async function T(e, t) {
  let n = await e.queryClient.fetchQuery(f(t)),
    r = n.payment_methods.find(
      (e) => e.id === n.default_payment_method_id && !d(e),
    );
  return r == null ? null : v(r).label;
}
function E() {
  return (E = e(() => {
    (s(), i(), o(), u(), g(), _(), p(), m(), y(), x());
  }))();
}
E();
export {
  C as confirmPricingPlanUpgrade,
  T as getPricingPlanDefaultPaymentMethod,
  w as getPricingPlanPaymentMethod,
};
//# sourceMappingURL=confirm-pricing-plan-upgrade-dd032d029424.js.map
