import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  BD as n,
  Bvt as r,
  ED as i,
  GJt as a,
  Gjt as o,
  Gvt as s,
  KJt as c,
  P7t as l,
  QMt as u,
  Wjt as d,
  ckt as f,
  f7t as p,
  jD as m,
  k7t as h,
  mkt as g,
} from "./app-shared-122c56612a72.js";
function _(e, t) {
  if ((m(e, t.accountId), t.userId == null || e.get(f) !== t.userId))
    throw Error(`Authenticated request identity changed or is unavailable`);
  return t.userId;
}
var v, y;
function b() {
  return (b = e(() => {
    (p(),
      g(),
      s(),
      c(),
      u(),
      i(),
      o(),
      (v = l(
        a,
        (e, { get: r }) => r(n, e) && r(f) != null && r(t, `971852422`),
      )),
      (y = h(a, (e, { get: t, scope: n }) => ({
        enabled: t(v, e.accountId) && e.userId != null && t(f) === e.userId,
        queryKey: [
          `workspace-connection-request`,
          e.accountId,
          e.pluginId,
          e.userId,
        ],
        queryFn: async ({ signal: t }) => {
          let i = _(n, e),
            a = await r.safePost(`/admin-requests`, {
              additionalHeaders: { "x-openai-use-sheep": `1` },
              expectedIdentity: { accountId: e.accountId, userId: i },
              requestBody: {
                request: {
                  operation: `get_latest`,
                  subject: {
                    request_type: `workspace_connection`,
                    target_id: e.pluginId,
                  },
                },
              },
              signal: t,
              retry: !1,
              assertRequestCurrent: () => _(n, e),
            });
          return (t.throwIfAborted(), _(n, e), a);
        },
        refetchOnMount: `always`,
        retry: !1,
        staleTime: d.ONE_MINUTE,
      }))));
  }))();
}
export { v as i, _ as n, y as r, b as t };
//# sourceMappingURL=requests-state-95d3a12da301.js.map
