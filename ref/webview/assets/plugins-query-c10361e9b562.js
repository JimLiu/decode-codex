import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  D7t as n,
  EU as r,
  GJt as i,
  Gjt as a,
  KJt as o,
  Wjt as s,
  aU as c,
  ajt as l,
  cjt as u,
  f7t as d,
  iU as f,
  pU as p,
  vW as m,
  yW as h,
} from "./app-shared-122c56612a72.js";
import { ght as g, hht as _ } from "./app-initial-69cd8dbddec5.js";
var v, y, b;
function x() {
  return (x = e(() => {
    (d(),
      t(),
      _(),
      h(),
      r(),
      o(),
      a(),
      u(),
      c(),
      (v = 50),
      (y = n(
        i,
        ({ hostId: e, isWorkspaceAccount: t }, { get: n, scope: r }) => ({
          enabled: !0,
          getNextPageParam: (e) =>
            e.cursor.userPageToken != null ||
            e.cursor.workspaceCreatedPageToken != null
              ? e.cursor
              : void 0,
          initialPageParam: null,
          queryFn: async ({ pageParam: n, signal: i }) => {
            if ((await g(r, e)) !== `chatgpt`)
              return {
                cursor: {
                  userPageToken: null,
                  workspaceCreatedPageToken: null,
                },
                plugins: [],
              };
            let a = f(i),
              [o, s] = await Promise.all([
                t && (n == null || n.workspaceCreatedPageToken != null)
                  ? l.safeGet(`/ps/plugins/workspace/created`, {
                      surface: `plugin_directory`,
                      parameters: {
                        query: {
                          limit: v,
                          pageToken: n?.workspaceCreatedPageToken ?? void 0,
                        },
                      },
                      additionalHeaders: m(),
                      signal: a,
                    })
                  : void 0,
                n == null || n.userPageToken != null
                  ? l.safeGet(`/ps/plugins/list`, {
                      surface: `plugin_directory`,
                      parameters: {
                        query: {
                          scope: `USER`,
                          limit: v,
                          pageToken: n?.userPageToken ?? void 0,
                        },
                      },
                      additionalHeaders: m(),
                      signal: a,
                    })
                  : void 0,
              ]);
            return {
              cursor: {
                userPageToken: s?.pagination.next_page_token ?? null,
                workspaceCreatedPageToken:
                  o?.pagination.next_page_token ?? null,
              },
              plugins: [...(o?.plugins ?? []), ...(s?.plugins ?? [])],
            };
          },
          queryKey: [
            ...p,
            `personal-category`,
            `created`,
            e,
            t ? `workspace` : `user`,
          ],
          retry: !1,
          select: (e) => e.pages.flatMap(({ plugins: e }) => e),
          staleTime: s.ONE_MINUTE,
        }),
      )),
      (b = n(i, (e, { get: t, scope: n }) => ({
        enabled: !0,
        getNextPageParam: (e) => e.pagination.next_page_token ?? void 0,
        initialPageParam: null,
        queryFn: async ({ pageParam: t, signal: r }) =>
          (await g(n, e)) === `chatgpt`
            ? l.safeGet(`/ps/plugins/workspace/shared`, {
                surface: `plugin_directory`,
                parameters: { query: { limit: v, pageToken: t ?? void 0 } },
                additionalHeaders: m(),
                signal: f(r),
              })
            : { plugins: [], pagination: { limit: v, next_page_token: null } },
        queryKey: [...p, `personal-category`, `shared`, e],
        retry: !1,
        select: (e) => e.pages.flatMap(({ plugins: e }) => e),
        staleTime: s.ONE_MINUTE,
      }))));
  }))();
}
export { x as n, b as r, y as t };
//# sourceMappingURL=plugins-query-c10361e9b562.js.map
