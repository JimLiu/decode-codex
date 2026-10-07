import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { iOt as t, sMt as n } from "./app-shared-122c56612a72.js";
import {
  aWt as r,
  iWt as i,
  lWt as a,
  oWt as o,
} from "./app-initial-69cd8dbddec5.js";
function s(e) {
  let t = o(e.account.plan_type),
    a = e.last_active_subscription.purchase_origin_platform;
  if (
    e.account.structure !== `personal` ||
    !e.entitlement.has_active_subscription ||
    e.entitlement.is_active_subscription_gratis ||
    t == null ||
    t.pricePlan === n.FREE ||
    a === `chatgpt_no_payment_trial` ||
    a === `partner_managed` ||
    i(a) != null
  )
    return !1;
  let s = o(e.entitlement.scheduled_plan_change?.plan_type),
    c =
      s != null &&
      r({ currentPlan: t.pricePlan, targetPlan: s.pricePlan }) === `downgrade`;
  return (
    !e.last_active_subscription.will_renew ||
    e.entitlement.cancels_at != null ||
    c
  );
}
function c() {
  return (c = e(() => {
    (t(), a());
  }))();
}
export { c as n, s as t };
//# sourceMappingURL=beacon-renewal-eligibility-6ea1ac57b06e.js.map
