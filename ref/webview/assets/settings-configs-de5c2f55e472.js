import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  GJt as n,
  KJt as r,
  dkt as i,
  eA as a,
  f7t as o,
  ikt as s,
  j7t as c,
  lkt as l,
  mkt as u,
  qKt as d,
} from "./app-shared-122c56612a72.js";
var f;
function p() {
  return (p = e(() => {
    (o(),
      u(),
      a(),
      r(),
      (f = c(n, ({ get: e }) => {
        let n = e(i).authLoading ? null : e(s),
          r = e(l);
        return {
          queryKey: [`cloud-v2-settings-configs`, n, r],
          enabled: n != null && r != null,
          staleTime: 0,
          gcTime: 0,
          refetchOnMount: `always`,
          retry: !1,
          queryFn: async ({ signal: e }) => {
            let i = t?.environmentConfigs;
            if (i == null || n == null || r == null)
              throw Error(`Environment configuration service is unavailable`);
            let a = new Map(),
              o;
            do
              try {
                var s = d();
                e.throwIfAborted();
                let t = s.u(
                  await i.list({ accountId: n, userId: r, cursor: o }),
                );
                if (!t.ok)
                  throw Error(`Environment configurations could not be loaded`);
                for (let e of t.page.data) a.set(e.id, e);
                o = t.page.nextCursor ?? void 0;
              } catch (e) {
                s.e = e;
              } finally {
                s.d();
              }
            while (o != null);
            return [...a.values()];
          },
        };
      })));
  }))();
}
export { f as n, p as t };
//# sourceMappingURL=settings-configs-de5c2f55e472.js.map
