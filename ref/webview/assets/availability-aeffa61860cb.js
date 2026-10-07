import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  GJt as n,
  KJt as r,
  Oqt as i,
  R7t as a,
  SDt as o,
  f7t as s,
  fTt as c,
  kqt as l,
  yTt as u,
} from "./app-shared-122c56612a72.js";
var d;
function f() {
  return (f = e(() => {
    (s(),
      t(),
      u(),
      r(),
      l(),
      (d = a(n, ({ get: e }) => {
        let { authLoading: t, authMethod: n } = e(o);
        if (t) return !1;
        let { data: r, isError: a } = e(c, { authMethod: n, hostId: i });
        return (
          !a &&
          r != null &&
          r.requirements?.inAppBrowser?.allowExternalBrowserSettingsImport !==
            !1
        );
      })));
  }))();
}
export { d as n, f as t };
//# sourceMappingURL=availability-aeffa61860cb.js.map
