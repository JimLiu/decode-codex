import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  Bvt as r,
  GJt as i,
  Gjt as a,
  Gvt as o,
  KJt as s,
  QMt as c,
  Wjt as l,
  ZG as u,
  cD as d,
  eD as f,
  f7t as p,
  k7t as m,
} from "./app-shared-122c56612a72.js";
var h, g, _;
function v() {
  return (v = e(() => {
    ((h = t(u(), 1)),
      p(),
      d(),
      o(),
      s(),
      c(),
      a(),
      (g = m(i, (e, { get: t }) => {
        let i = t(f);
        return {
          enabled: i != null && e.length > 0 && t(n, `282477705`),
          queryKey: [`site-automation-attachments`, i, e],
          queryFn: async ({ signal: t }) =>
            (
              await Promise.all(
                (0, h.default)(e, 100).map((e) =>
                  r.safeGet(`/websites/automation-attachments`, {
                    parameters: { query: { project_ids: e } },
                    signal: t,
                  }),
                ),
              )
            ).flat(),
          staleTime: l.THIRTY_SECONDS,
          refetchOnMount: `always`,
          refetchInterval: l.ONE_MINUTE,
          retry: !1,
        };
      })),
      (_ = m(i, (e, { get: t }) => {
        let i = t(f);
        return {
          enabled: i != null && t(n, `282477705`),
          queryKey: [`site-automation-backlinks`, i, e],
          queryFn: ({ signal: t }) =>
            r.safeGet(`/websites/automations/{automation_id}/sites`, {
              parameters: { path: { automation_id: e } },
              signal: t,
            }),
          staleTime: l.THIRTY_SECONDS,
          retry: !1,
        };
      })));
  }))();
}
export { _ as n, v as r, g as t };
//# sourceMappingURL=appgen-automations-state-ff9ef18eefe9.js.map
