import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  GJt as n,
  KJt as r,
  R7t as i,
  _2 as a,
  eA as o,
  f7t as s,
  j7t as c,
  v2 as l,
} from "./app-shared-122c56612a72.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      a(),
      o(),
      r(),
      (u = i(
        n,
        ({ get: e }) =>
          e(l).data?.platform === `darwin` &&
          t.systemPermissions != null &&
          t.notificationPermissionsSupported !== !1,
      )),
      (d = c(n, ({ get: e }) => ({
        queryKey: [`settings`, `notification-permission-status`],
        enabled: e(u),
        queryFn: async () =>
          (await t.systemPermissions?.getNotificationPermissionStatus()) ??
          null,
        refetchOnWindowFocus: `always`,
        staleTime: 0,
      }))),
      (f = i(n, ({ get: e }) => {
        let { data: t } = e(d);
        return e(u) && (t === `disabled` || t === `not-determined`);
      })));
  }))();
}
export { f as i, d as n, u as r, p as t };
//# sourceMappingURL=system-notification-permission-f4eb16b0a863.js.map
