import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  Hdn as r,
  Rdn as i,
  S0t as a,
  Wdn as o,
  ikt as s,
  jjt as c,
  kjt as l,
  lkt as u,
  mkt as d,
  udn as f,
  vYt as p,
} from "./app-shared-122c56612a72.js";
import { i as m, n as h } from "./queries-b1b92c41449e.js";
async function g({
  scope: e,
  accountId: n,
  userId: r,
  initialPlan: i,
  updatedPlan: o,
  hasPromotion: c,
  statsigClient: l,
  signal: d,
  previewError: f,
  pricingInfo: p,
}) {
  if (c || (i !== `go` && i !== `plus` && i !== `prolite` && i !== `pro`))
    return null;
  let m = await e.queryClient.fetchQuery(h(n));
  d.throwIfAborted();
  let g = m.accounts[n];
  if (
    e.get(s) !== n ||
    e.get(u) !== r ||
    g?.account.structure !== `personal` ||
    g.account.account_id !== n ||
    g.account.account_user_id?.split(`__`)[0] !== r ||
    g.account.plan_type !== i ||
    (g.entitlement.is_delinquent !== !0 && _(f) !== `delinquent_subscription`)
  )
    return null;
  let v = await t.safePost(`/subscriptions/complete_payment/invoice_details`, {
    requestBody: { account_id: n },
    signal: d,
    additionalHeaders: { [a]: n },
  });
  if (
    (d.throwIfAborted(),
    e.get(s) !== n ||
      e.get(u) !== r ||
      !v.available ||
      v.delinquent_upgrade_recovery_supported !== !0 ||
      !v.payment_retry_safe)
  )
    return null;
  let y = l.getLayer(`2797915223`);
  if (
    !y.get(`payment_method_recovery_enabled`, !1) ||
    !l.getLayer(`2626479667`).get(`split_card_recovery_enabled`, !1)
  )
    return null;
  let b = y.get(`mandate_recovery_payment_method_types`, []);
  return {
    accountId: n,
    userId: r,
    initialPlan: i,
    updatedPlan: o,
    invoice: v,
    mandateRecovery: Array.isArray(b) && b.length > 0,
    billingPeriod: g.entitlement.billing_period,
    pricingInfo: p,
    attemptId: crypto.randomUUID(),
    startedAtMs: Date.now(),
  };
}
function _(e) {
  if (e instanceof Error)
    try {
      let t = v.safeParse(JSON.parse(e.message));
      if (!t.success) return;
      let n = t.data.detail;
      if (typeof n != `string`) return n.error_type;
      if (
        e instanceof l &&
        e.status === 409 &&
        n === `Subscription update already in progress`
      )
        return `subscription_update_pending`;
      if (
        e instanceof l &&
        e.status === 503 &&
        n === `Delinquent upgrade payment recovery is temporarily unavailable`
      )
        return `unavailable`;
    } catch {}
}
var v;
function y() {
  return (y = e(() => {
    (p(),
      f(),
      d(),
      n(),
      m(),
      c(),
      (v = i({ detail: o([r(), i({ error_type: r() })]) })));
  }))();
}
export { y as n, g as r, _ as t };
//# sourceMappingURL=delinquent-upgrade-preparation-d2f1bf668d6e.js.map
