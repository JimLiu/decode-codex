import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gjt as r,
  Gvt as i,
  K0 as a,
  KJt as o,
  W0 as s,
  Wjt as c,
  f7t as l,
  k7t as u,
} from "./app-shared-122c56612a72.js";
var d;
function f() {
  return (f = e(() => {
    (a(),
      l(),
      o(),
      r(),
      i(),
      (d = u(n, ({ accountId: e, userId: n, url: r }) => {
        let i = r == null ? null : s(r),
          a =
            i?.workspaceDocument == null
              ? null
              : `external-gdrive:file:${i.nativeFileId}`;
        return {
          enabled: e != null && n != null && a != null,
          queryKey: [`google-file-title`, e, n, a],
          staleTime: c.FIVE_MINUTES,
          retry: !1,
          queryFn: async ({ signal: r }) => {
            if (e == null || n == null || a == null) return null;
            try {
              let i = await t.safePost(
                `/files/library/mounted/{provider_key}/file_metadata`,
                {
                  additionalHeaders: { "ChatGPT-Account-ID": e },
                  expectedIdentity: { accountId: e, userId: n },
                  expectedErrorStatuses: [
                    400, 401, 403, 404, 409, 429, 502, 503, 504,
                  ],
                  parameters: { path: { provider_key: `google_drive` } },
                  requestBody: { file_id: a },
                  retry: !1,
                  signal: r,
                },
              );
              return (
                r.throwIfAborted(),
                (i.file_id === a && i.name.trim()) || null
              );
            } catch {
              return (r.throwIfAborted(), null);
            }
          },
        };
      })));
  }))();
}
export { f as n, d as t };
//# sourceMappingURL=chatgpt-google-file-title-query-256299936538.js.map
