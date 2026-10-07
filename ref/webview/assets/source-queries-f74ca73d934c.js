import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gjt as r,
  Gvt as i,
  KJt as a,
  L7t as o,
  Wjt as s,
  f7t as c,
  ikt as l,
  k7t as u,
  mkt as d,
} from "./app-shared-122c56612a72.js";
import { Dpn as f, Opn as p } from "./app-initial-69cd8dbddec5.js";
async function m(e, t) {
  let n = [],
    r = null;
  do {
    e.throwIfAborted();
    let i = await t({ cursor: r, limit: 100 });
    (n.push(...i.items), (r = i.cursor ?? null));
  } while (r != null);
  return n;
}
var h, g;
function _() {
  return (_ = e(() => {
    (c(),
      d(),
      a(),
      r(),
      p(),
      i(),
      (h = o(n, (e) => new Map(), void 0, { autoDispose: 6e4 })),
      (g = u(n, (e, { get: n, scope: r }) => {
        let i = n(l),
          a = n(f, e).data,
          o = n(h, { accountId: i, projectId: e }),
          c = null,
          u = 5e3,
          d = 3e4;
        return {
          queryKey: [`chatgpt-project-connector-scopes`, e, `all`, i],
          enabled: i != null && a != null && a.gizmo.gizmo_snorlax_type == null,
          staleTime: s.ONE_MINUTE,
          refetchOnWindowFocus: !0,
          refetchInterval: ({ state: e }) => {
            if (
              o.size === 0 &&
              !e.data?.some((e) => e.last_sync_status === `running`)
            )
              return ((c = null), (u = 5e3), (d = 3e4), !1);
            c ??= Date.now();
            let t = Date.now() - c;
            if (t >= 6e5) return !1;
            for (; t >= d; ) ((u = Math.min(3e4, u * 1.5)), (d += u));
            return u;
          },
          queryFn: async ({ signal: n }) => {
            let a = await m(n, (r) =>
                t.safeGet(`/projects/{project_id}/connector_scopes`, {
                  additionalHeaders:
                    i == null ? void 0 : { "ChatGPT-Account-ID": i },
                  parameters: { path: { project_id: e }, query: r },
                  signal: n,
                }),
              ),
              o = r.get(h, { accountId: i, projectId: e });
            if (
              a.some(
                (e) => o.has(e.scope_id) && e.last_sync_status === `running`,
              )
            ) {
              let t = new Map(o);
              for (let e of a)
                e.last_sync_status === `running` && t.delete(e.scope_id);
              r.set(h, { accountId: i, projectId: e }, t);
            }
            return a;
          },
        };
      })));
  }))();
}
export { h as i, _ as n, g as r, m as t };
//# sourceMappingURL=source-queries-f74ca73d934c.js.map
