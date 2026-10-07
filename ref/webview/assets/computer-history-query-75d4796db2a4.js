import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  GJt as n,
  KJt as r,
  eA as i,
  f7t as a,
  j7t as o,
} from "./app-shared-122c56612a72.js";
var s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      i(),
      r(),
      (s = [`chronicle-history`]),
      (c = [...s, `suggestions`]),
      (l = [...s, `summary-intervals`]),
      (u = 6048e5),
      (d = o(n, () => ({
        enabled: t?.chronicle != null,
        queryKey: s,
        queryFn: () => {
          let e = t?.chronicle;
          if (e == null) throw Error(`Computer history is unavailable`);
          return e.listHistory();
        },
        refetchOnMount: !0,
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 0,
      }))),
      (f = o(n, () => ({
        enabled: t?.chronicle != null,
        queryKey: c,
        queryFn: () => {
          let e = t?.chronicle;
          if (e == null) throw Error(`Computer history is unavailable`);
          return e.listHistorySuggestions();
        },
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 0,
      }))),
      (p = o(n, () => ({
        enabled: t?.chronicle != null,
        queryKey: l,
        queryFn: () => {
          let e = t?.chronicle;
          if (e == null) throw Error(`Computer history is unavailable`);
          return e.listHistorySummaryIntervals({ sinceMs: Date.now() - u });
        },
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 0,
      }))));
  }))();
}
export { m as a, p as i, d as n, f as r, s as t };
//# sourceMappingURL=computer-history-query-75d4796db2a4.js.map
