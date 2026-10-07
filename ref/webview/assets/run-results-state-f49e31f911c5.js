import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AOt as t,
  Bvt as n,
  D7t as r,
  GJt as i,
  Gjt as a,
  Gvt as o,
  KJt as s,
  Wjt as c,
  f7t as l,
  ikt as u,
  k7t as d,
  kOt as f,
  mkt as p,
} from "./app-shared-122c56612a72.js";
import {
  H9 as m,
  U9 as h,
  n8 as g,
  r8 as _,
} from "./app-initial-69cd8dbddec5.js";
async function v(e, t, n) {
  await y(e, t, [n]);
}
async function y(e, r, i) {
  let a = e.get(u);
  if (a == null || !e.get(h)) return;
  let o = await Promise.allSettled(
    i.map((e) =>
      n.safePost(`/automation/{automation_id}/runs/{run_id}/read`, {
        parameters: { path: { automation_id: r, run_id: e.id } },
        requestBody: { read_at: e.updated_at },
        expectedErrorStatuses: [403, 404, 503],
      }),
    ),
  );
  if (e.get(u) !== a) return;
  await Promise.all([
    t(e.queryClient, [`cloud-automations`, `runs`, a, r]),
    t(e.queryClient, [`cloud-automations`, `run-result`, a, r]),
  ]);
  let s = o.find((e) => e.status === `rejected`);
  if (s?.status === `rejected`) throw s.reason;
}
var b, x;
function S() {
  return (S = e(() => {
    (l(),
      p(),
      _(),
      m(),
      o(),
      f(),
      s(),
      a(),
      (b = r(i, (e, { get: t }) => {
        let r = t(u);
        return {
          enabled: r != null && t(h) && t(g).isCapable,
          queryKey: [`cloud-automations`, `runs`, r, e],
          initialPageParam: null,
          queryFn: ({ pageParam: t, signal: r }) =>
            n.safeGet(`/automation/{automation_id}/runs`, {
              parameters: {
                path: { automation_id: e },
                query: { cursor: t ?? void 0, limit: 25, include_chat_ref: !0 },
              },
              signal: r,
              expectedErrorStatuses: [400, 403, 404, 503],
            }),
          getNextPageParam: (e) => e.cursor ?? void 0,
          refetchInterval: c.FIVE_SECONDS,
          refetchOnWindowFocus: `always`,
          retry: !1,
          staleTime: c.ONE_MINUTE,
        };
      })),
      (x = d(i, ({ automationId: e, runId: t }, { get: r }) => {
        let i = r(u);
        return {
          enabled: i != null && r(h) && r(g).isCapable,
          queryKey: [`cloud-automations`, `run-result`, i, e, t],
          queryFn: async ({ signal: r }) => {
            if (t == null)
              return n.safeGet(`/automation/{automation_id}/runs/latest`, {
                parameters: { path: { automation_id: e } },
                signal: r,
                expectedErrorStatuses: [403, 404, 503],
              });
            let i = await n.safeGet(
              `/automation/{automation_id}/runs/{run_id}`,
              {
                parameters: { path: { automation_id: e, run_id: t } },
                signal: r,
                expectedErrorStatuses: [403, 404, 503],
              },
            );
            return { latest_update: i, last_run: i.run };
          },
          refetchInterval: (e) => {
            let n = e.state.data?.last_run;
            return (
              e.state.status !== `error` &&
              (t == null || n?.status === `in_progress`) &&
              c.FIVE_SECONDS
            );
          },
          retry: !1,
          staleTime: t == null ? c.FIVE_SECONDS : c.ONE_MINUTE,
        };
      })));
  }))();
}
export { b as a, x as i, v as n, y as r, S as t };
//# sourceMappingURL=run-results-state-f49e31f911c5.js.map
