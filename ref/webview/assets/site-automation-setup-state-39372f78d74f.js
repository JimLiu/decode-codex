import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  L7t as r,
  cD as i,
  eD as a,
  f7t as o,
  iD as s,
  tD as c,
} from "./app-shared-122c56612a72.js";
import { r as l, t as u } from "./appgen-automations-state-ff9ef18eefe9.js";
function d(e, t, n) {
  if (n?.status === `saved`) return !0;
  if (n == null || n.status === `pending` || n.automationId == null) return !1;
  let r = n.automationId,
    i = e.get(a);
  if (i == null) return !1;
  let o = e.query.getData(s),
    l =
      e.query.getData(c, r) ??
      (o?.accountId === i
        ? o.items.find(({ automation: e }) => e.id === r)
        : void 0);
  return (
    l?.automation.id === r &&
    l.automation.is_enabled === !0 &&
    e.query
      .getData(u, [t])
      ?.some((e) => e.project_id === t && e.automation_ids.includes(r)) === !0
  );
}
var f;
function p() {
  return (p = e(() => {
    (o(), l(), n(), i(), (f = r(t, (e) => null)));
  }))();
}
export { d as n, f as r, p as t };
//# sourceMappingURL=site-automation-setup-state-39372f78d74f.js.map
