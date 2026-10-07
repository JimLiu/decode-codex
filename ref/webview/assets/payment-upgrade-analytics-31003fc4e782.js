import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ZRt as n,
  hjt as r,
  iOt as i,
  pjt as a,
  sMt as o,
  vjt as s,
  yjt as c,
} from "./app-shared-122c56612a72.js";
import {
  Dtt as l,
  Ott as u,
  P4t as d,
  p8t as f,
} from "./app-initial-69cd8dbddec5.js";
var p, m;
function h() {
  return (h = e(() => {
    ((p = (function (e) {
      return (
        (e.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_UNSPECIFIED = `CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_UNSPECIFIED`),
        (e.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PRICING_PLAN_MANAGEMENT = `CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PRICING_PLAN_MANAGEMENT`),
        (e.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PRO_CHECKOUT = `CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PRO_CHECKOUT`),
        (e.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PRO_PLAN_MANAGEMENT = `CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PRO_PLAN_MANAGEMENT`),
        (e.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_TEAM_CHECKOUT = `CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_TEAM_CHECKOUT`),
        (e.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PROMOTION_REDIRECT = `CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PROMOTION_REDIRECT`),
        (e.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_VETERANS_CHECKOUT = `CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_VETERANS_CHECKOUT`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (m = {
        $type: `protobuf_analytics_events.v1.ChatgptPaymentUpgradeClicked`,
      }));
  }))();
}
function g(e, n, r, i) {
  let a = r === o.PRO || r === o.PROLITE || r === o.PROMAX;
  try {
    t(e, m, {
      ...l(document.referrer, n.accountId, n.computeResidency),
      metricValue: r,
      pricingPlanType: a ? o.PRO : r,
      entryPoint: a
        ? p.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PRO_PLAN_MANAGEMENT
        : p.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PRICING_PLAN_MANAGEMENT,
      location: i,
    });
  } catch {}
}
function _(e, n, r, i, s) {
  try {
    let u = a(),
      f = c(s ?? null) ? s : `unknown`;
    if (r === o.GO || r === o.PLUS) {
      t(e, d, {
        ...l(document.referrer, n.accountId, n.computeResidency),
        metricValue: r,
        location: i,
        source: u === `unknown` ? (f ?? void 0) : u,
      });
      return;
    }
    if (r !== o.PRO && r !== o.PROLITE && r !== o.SELF_SERVE_BUSINESS) return;
    let h = r === o.SELF_SERVE_BUSINESS;
    t(e, m, {
      ...l(document.referrer, n.accountId, n.computeResidency),
      metricValue: r,
      pricingPlanType: h ? r : o.PRO,
      entryPoint: h
        ? p.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_TEAM_CHECKOUT
        : p.CHATGPT_PAYMENT_UPGRADE_ENTRY_POINT_PRO_CHECKOUT,
      location: i,
    });
  } catch {}
}
function v() {
  return (v = e(() => {
    (s(), f(), h(), u(), n(), r(), i());
  }))();
}
export { _ as n, g as r, v as t };
//# sourceMappingURL=payment-upgrade-analytics-31003fc4e782.js.map
