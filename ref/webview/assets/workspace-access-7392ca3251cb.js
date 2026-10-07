import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  R7t as r,
  eOt as i,
  f7t as a,
  ikt as o,
  mkt as s,
  rOt as c,
} from "./app-shared-122c56612a72.js";
var l;
function u() {
  return (u = e(() => {
    (a(),
      c(),
      s(),
      n(),
      (l = r(t, ({ get: e }) => {
        let t = e(o);
        if (t == null) return `loading`;
        let { data: n, status: r } = e(i, t);
        if (r === `pending`) return `loading`;
        let a = n?.accounts[t]?.account;
        return r === `error` || a?.structure == null
          ? `error`
          : a.structure === `personal` || a.tbo_config?.tbo_available
            ? `continue`
            : a.plan_type === `team` && a.tbo_config?.plan_eligible === !1
              ? a.account_user_role === `account-owner`
                ? `business-owner`
                : `business-member`
              : `unavailable`;
      })));
  }))();
}
export { l as n, u as t };
//# sourceMappingURL=workspace-access-7392ca3251cb.js.map
