import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C8t as t,
  EOt as n,
  GJt as r,
  Gjt as i,
  KJt as a,
  Wjt as o,
  m0t as s,
  vYt as c,
  wOt as l,
} from "./app-shared-122c56612a72.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (c(),
      a(),
      i(),
      n(),
      (u = l(r, `read-file-metadata`, ({ hostId: e, path: n }) => ({
        params: {
          hostId: e,
          path: n,
          contentSampleByteLimit: s,
          contentSampleMaxFileBytes: t,
        },
        staleTime: o.FIVE_SECONDS,
      }))),
      (d = l(r, `read-file`, ({ hostId: e, path: t }) => ({
        params: { hostId: e, path: t },
        staleTime: o.FIVE_SECONDS,
      }))),
      (f = l(r, `read-file-binary`, ({ hostId: e, path: t }) => ({
        params: { path: t, hostId: e },
        retry: !1,
        gcTime: o.FIVE_MINUTES,
        staleTime: o.INFINITE,
      }))));
  }))();
}
export { p as i, u as n, d as r, f as t };
//# sourceMappingURL=queries-efc82da14bf1.js.map
