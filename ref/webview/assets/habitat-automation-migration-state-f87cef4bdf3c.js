import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $k as n,
  COt as r,
  EOt as i,
  GJt as a,
  Gjt as o,
  KJt as s,
  QMt as c,
  W7t as l,
  Wjt as u,
  eA as d,
  f7t as f,
  ikt as p,
  j7t as m,
  lkt as h,
  mkt as g,
} from "./app-shared-122c56612a72.js";
var _, v;
function y() {
  return (y = e(() => {
    (f(),
      g(),
      d(),
      s(),
      c(),
      o(),
      i(),
      (_ = l(a, null)),
      (v = m(a, ({ get: e, scope: i }) => {
        let a = e(p),
          o = e(h),
          s = e(t, `4020418403`),
          c = n?.automations;
        return {
          enabled: c != null && a != null && o != null,
          queryFn: async () => {
            if (c == null)
              throw Error(`Local automation migration is unavailable`);
            let e = await c.getState();
            return (
              e.status === `complete` &&
                i.queryClient.invalidateQueries({
                  queryKey: r(`list-automations`),
                }),
              e
            );
          },
          queryKey: [`local-automation-habitat-migration`, a, o],
          refetchInterval: (e) =>
            s &&
            e.state.data?.status === `unavailable` &&
            e.state.dataUpdateCount < 15
              ? 1e3
              : !1,
          retry: !1,
          staleTime: u.ONE_MINUTE,
        };
      })));
  }))();
}
export { v as n, _ as r, y as t };
//# sourceMappingURL=habitat-automation-migration-state-f87cef4bdf3c.js.map
