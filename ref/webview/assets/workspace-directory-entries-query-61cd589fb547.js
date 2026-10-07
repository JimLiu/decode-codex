import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  COt as t,
  EOt as n,
  GJt as r,
  Gjt as i,
  KJt as a,
  P7t as o,
  SOt as s,
  U_t as c,
  W_t as l,
  Wjt as u,
  f7t as d,
  k7t as f,
  o9t as p,
  s9t as m,
} from "./app-shared-122c56612a72.js";
import { Xct as h, qct as g } from "./app-initial-69cd8dbddec5.js";
function _(e, t) {
  if (t != null)
    for (let n of t) e.add(n.type === `directory` ? `${n.path}/` : n.path);
}
var v, y;
function b() {
  return (b = e(() => {
    (p(),
      d(),
      c(),
      h(),
      a(),
      i(),
      n(),
      (v = f(
        r,
        ({
          directoryPath: e,
          hostId: n,
          environmentId: r,
          includeHidden: i,
          refreshKey: a,
          workspaceRoot: o,
        }) => {
          if (l(n))
            return g(
              r == null
                ? null
                : {
                    environmentId: r,
                    workspaceRoot: o,
                    directoryPath: e,
                    includeHidden: i,
                  },
              a,
            );
          let c = {
            hostId: n,
            workspaceRoot: o,
            directoryPath: e,
            includeHidden: i,
          };
          return {
            queryKey: t(`workspace-directory-entries`, c, [
              n,
              o,
              ...(a == null ? [] : [a]),
            ]),
            queryFn: ({ signal: e }) =>
              s(`workspace-directory-entries`, { params: c, signal: e }),
            placeholderData: m,
            staleTime: u.FIVE_SECONDS,
          };
        },
      )),
      (y = o(r, (e, { get: t }) => {
        let { expandedPaths: n, ...r } = e,
          i = t(v, r),
          a = new Set();
        _(a, i.data?.entries);
        for (let e of n)
          e.length !== 0 &&
            _(a, t(v, { ...r, directoryPath: e }).data?.entries);
        return {
          error: i.error,
          files: Array.from(a),
          isEmpty: i.data?.entries.length === 0,
          isLoading: i.isLoading && i.data == null,
        };
      })));
  }))();
}
export { v as n, y as r, b as t };
//# sourceMappingURL=workspace-directory-entries-query-61cd589fb547.js.map
