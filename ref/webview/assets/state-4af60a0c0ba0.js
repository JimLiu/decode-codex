import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  Igt as o,
  KJt as s,
  L_t as c,
  Lun as l,
  P7t as u,
  R_t as d,
  Wjt as f,
  cD as p,
  cO as m,
  f7t as h,
  iO as g,
  ikt as _,
  k7t as v,
  lkt as y,
  mkt as b,
  oD as x,
  tD as S,
  zgt as C,
} from "./app-shared-122c56612a72.js";
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = t(l(), 1)),
      h(),
      b(),
      m(),
      p(),
      a(),
      s(),
      i(),
      d(),
      C(),
      (T = v(r, (e, { get: t, scope: r }) => {
        let i = t(_),
          a = t(y);
        return {
          enabled: i != null && a != null,
          queryKey: [`cloud-automations`, `aeon`, i, a, e],
          queryFn: async ({ signal: t }) => {
            let a = r.query.getData(o, e) ?? (await c(e, t));
            if (a == null) return null;
            let s = [],
              l = null;
            do {
              let e = await n.safeGet(`/tbo/{tbo_id}/automations`, {
                parameters: {
                  path: { tbo_id: a.id },
                  query: { cursor: l, limit: 100 },
                },
                signal: t,
              });
              t.throwIfAborted();
              for (let t of e.items)
                (s.push(t.id),
                  r.queryClient.setQueryData(x(t.id, i).queryKey, (e) =>
                    e != null && e.automation.updated_at > t.updated_at
                      ? e
                      : { automation: t, teamId: t.team_id ?? void 0 },
                  ));
              l = e.cursor ?? null;
            } while (l != null);
            return s;
          },
          retry: !1,
          staleTime: f.ONE_MINUTE,
        };
      })),
      (E = u(
        r,
        (e, { get: t }) => {
          let n = t(T, e),
            r = n.data?.map((e) => t(S, e));
          return {
            items: r?.flatMap(({ data: e }) =>
              e != null && g(e.automation) !== `completed` ? [e] : [],
            ),
            isLoading: n.isLoading || r?.some((e) => e.isLoading) === !0,
            error: n.error ?? r?.find((e) => e.error != null)?.error ?? null,
          };
        },
        { isEqual: w.default },
      )));
  }))();
}
export { D as n, E as t };
//# sourceMappingURL=state-4af60a0c0ba0.js.map
