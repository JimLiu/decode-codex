import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  Gjt as n,
  KJt as r,
  Wjt as i,
  ajt as a,
  cjt as o,
  f7t as s,
  k7t as c,
} from "./app-shared-122c56612a72.js";
function l(e, t) {
  if (
    e?.is_delinquent !== !0 ||
    !e.will_renew ||
    e.became_delinquent_timestamp == null ||
    e.grace_period_end_timestamp == null
  )
    return null;
  let n = t.getTime(),
    r = Date.parse(e.became_delinquent_timestamp),
    i = Date.parse(e.grace_period_end_timestamp);
  return n > r + u && n < i ? e.grace_period_end_timestamp : null;
}
var u, d;
function f() {
  return (f = e(() => {
    (s(),
      r(),
      n(),
      o(),
      (u = 1728e5),
      (d = c(t, (e) => ({
        enabled: e != null,
        queryKey: [`workspace-renewal-subscription`, e],
        queryFn: () =>
          a.safeGet(`/subscriptions`, {
            parameters: { query: { account_id: e ?? void 0 } },
          }),
        refetchInterval: i.ONE_MINUTE,
        staleTime: i.ONE_MINUTE,
      }))));
  }))();
}
export { f as n, d as r, l as t };
//# sourceMappingURL=state-e7bcd7b88868.js.map
