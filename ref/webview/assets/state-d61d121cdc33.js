import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as n,
  D7t as r,
  E7t as i,
  ED as a,
  GJt as o,
  Gjt as s,
  Gvt as c,
  ID as l,
  KJt as u,
  VD as d,
  Wjt as f,
  f7t as p,
  jD as m,
  kAt as h,
  lkt as g,
  mkt as _,
  zD as v,
} from "./app-shared-122c56612a72.js";
import { D5t as y, Yen as b } from "./app-initial-69cd8dbddec5.js";
import { i as x, n as S } from "./availability-92d422dc61d1.js";
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = t(h(), 1)),
      p(),
      _(),
      c(),
      y(),
      u(),
      S(),
      a(),
      s(),
      (w = r(o, (e, { get: t, scope: r }) => ({
        enabled: t(x, e.accountId),
        initialPageParam: null,
        getNextPageParam: (e) => e.next_cursor ?? void 0,
        queryFn: async ({ pageParam: t, signal: i }) => {
          if ((m(r, e.accountId), !r.get(x, e.accountId)))
            throw Error(`team_spaces_disabled`);
          let a = await n.safeGet(
            `/accounts/{account_id}/teams/{team_id}/spaces`,
            {
              parameters: {
                path: {
                  account_id: encodeURIComponent(e.accountId),
                  team_id: encodeURIComponent(e.teamId),
                },
                query: { cursor: t, limit: 50 },
              },
              signal: i,
            },
          );
          return (i.throwIfAborted(), m(r, e.accountId), a);
        },
        queryKey: [`workspace-team-spaces`, e.accountId, e.teamId, t(g)],
        select: ({ pages: e }) =>
          (0, C.default)(
            e.flatMap((e) => e.items),
            `id`,
          ),
        refetchOnMount: `always`,
        retry: !1,
        staleTime: f.ONE_MINUTE,
      }))),
      (T = i(o, ({ scope: e }) => ({
        mutationFn: async ({ accountId: t, teamId: r, changes: i }) => {
          if ((m(e, t), !e.get(x, t))) throw Error(`team_spaces_disabled`);
          let a = b(e, t);
          try {
            a.signal.throwIfAborted();
            let o = await n.safePost(
              `/accounts/{account_id}/teams/{team_id}/spaces`,
              {
                parameters: {
                  path: {
                    account_id: encodeURIComponent(t),
                    team_id: encodeURIComponent(r),
                  },
                },
                requestBody: i,
                signal: a.signal,
              },
            );
            return (a.signal.throwIfAborted(), m(e, t), o);
          } finally {
            let n = !a.signal.aborted;
            (a.stop(),
              n &&
                (i.add_space_ids?.length &&
                  (e.queryClient.invalidateQueries({
                    queryKey: [`space`, `sharing`, t],
                  }),
                  e.queryClient.invalidateQueries({
                    queryKey: [`space`, `library-shares`, e.get(g), t],
                  }),
                  e.queryClient.invalidateQueries({
                    queryKey: [`space`, `mention-access`, t],
                  })),
                Promise.all([
                  e.query.invalidate(w, { accountId: t, teamId: r }),
                  e.query.invalidate(d, t),
                  e.query.invalidate(v, { accountId: t, teamId: r }),
                  e.query.invalidate(l, { accountId: t, teamId: r }),
                ])));
          }
        },
      }))));
  }))();
}
export { w as n, T as r, E as t };
//# sourceMappingURL=state-d61d121cdc33.js.map
