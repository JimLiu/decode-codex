import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  DCt as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  KJt as o,
  OCt as s,
  Wjt as c,
  f7t as l,
  k7t as u,
} from "./app-shared-122c56612a72.js";
import { OCt as d, lWt as f, oWt as p } from "./app-initial-69cd8dbddec5.js";
import { i as m } from "./queries-8d4ea6590a83.js";
function h(e, t) {
  return (
    e?.plan_type !== `team` &&
    e?.is_processor_stripe === !0 &&
    e.is_delinquent === !0 &&
    e.grace_period_end_timestamp != null &&
    Date.parse(e.grace_period_end_timestamp) > t.getTime()
  );
}
function g(e) {
  switch (e) {
    case `prolite`:
      return `Pro 100`;
    case `pro`:
      return `Pro 200`;
    case `promax`:
      return `Pro 500`;
    case null:
    case void 0:
    default: {
      let t = p(e)?.displayPlan ?? `pro`;
      return t.charAt(0).toUpperCase() + t.slice(1);
    }
  }
}
var _, v, y, b;
function x() {
  return (x = e(() => {
    (l(),
      a(),
      f(),
      o(),
      n(),
      i(),
      m(),
      (_ = 864e5),
      (v = s(`subscription-payment-recovery-dismissed-at`, null, {
        coerceStoredValue: (e) => (typeof e == `number` ? e : null),
      })),
      (y = u(r, (e) => ({ ...d(e), staleTime: c.ONE_MINUTE }))),
      (b = u(r, (e) => ({
        queryKey: [`subscription-complete-payment-recovery-assignment`, e],
        queryFn: ({ signal: n }) =>
          t.safePost(`/subscriptions/complete_payment/recovery_assignment`, {
            requestBody: { account_id: e },
            signal: n,
          }),
        staleTime: c.ONE_MINUTE,
        retry: !1,
      }))));
  }))();
}
export { b as a, h as i, g as n, v as o, x as r, y as s, _ as t };
//# sourceMappingURL=state-ca5348b6164e.js.map
