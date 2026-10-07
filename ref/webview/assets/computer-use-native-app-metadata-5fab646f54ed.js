import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EOt as t,
  GJt as n,
  Gjt as r,
  KJt as i,
  Wjt as a,
  _7t as o,
  f7t as s,
  wOt as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  let { data: t } = o(u, e?.kind === `appId` ? e.appId : null),
    { data: n } = o(d, e?.kind === `displayName` ? e.displayName : null);
  return t ?? n ?? null;
}
var u, d;
function f() {
  return (f = e(() => {
    (s(),
      i(),
      r(),
      t(),
      (u = c(n, `native-desktop-app-by-bundle-id`, (e) => ({
        enabled: e != null,
        params: e == null ? void 0 : { bundleId: e },
        refetchOnWindowFocus: !1,
        select: (e) => e.app,
        staleTime: a.FIVE_MINUTES,
      }))),
      (d = c(n, `native-desktop-apps`, (e) => ({
        cacheKey: [`computer-use-tool-row-display-name`, e],
        enabled: e != null,
        params: { order: `usage` },
        refetchOnWindowFocus: !1,
        select: (t) =>
          t.apps.find(
            (t) => t.displayName.toLowerCase() === e?.toLowerCase(),
          ) ?? null,
        staleTime: a.FIVE_MINUTES,
      }))));
  }))();
}
export { l as n, f as t };
//# sourceMappingURL=computer-use-native-app-metadata-5fab646f54ed.js.map
