import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  GJt as n,
  Gjt as r,
  KJt as i,
  Wjt as a,
  eA as o,
  f7t as s,
  j7t as c,
} from "./app-shared-122c56612a72.js";
var l;
function u() {
  return (u = e(() => {
    (s(),
      o(),
      i(),
      r(),
      (l = c(n, () => ({
        queryFn: async () => {
          let e = t.libraryFiles;
          if (e == null) throw Error(`Library files are unavailable`);
          return e.listOutputFiles();
        },
        queryKey: [`projectless-output-files`],
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: a.FIVE_SECONDS,
      }))));
  }))();
}
export { l as n, u as t };
//# sourceMappingURL=output-files-query-ff89a8b6c420.js.map
