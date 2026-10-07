import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  f7t as r,
  j7t as i,
} from "./app-shared-122c56612a72.js";
import { lot as a, tot as o } from "./app-initial-69cd8dbddec5.js";
async function s(e, n, r) {
  (await t.safePatch(`/files/library/files/{library_file_id}/move`, {
    additionalHeaders: { "ChatGPT-Account-ID": e.value.accountId },
    parameters: { path: { library_file_id: n } },
    requestBody: { directory_id: r },
  }),
    await e.queryClient.invalidateQueries({
      queryKey: [`library-api`, e.value.accountId, e.value.userId],
    }));
}
var c;
function l() {
  return (l = e(() => {
    (r(),
      n(),
      a(),
      (c = i(o, ({ scope: e }) => ({
        queryKey: [
          `library-api`,
          e.value.accountId,
          e.value.userId,
          `favorite-folders`,
        ],
        staleTime: 3e4,
        queryFn: async ({ signal: n }) =>
          (
            await t.safeGet(`/files/library/nodes`, {
              additionalHeaders: { "ChatGPT-Account-ID": e.value.accountId },
              parameters: {
                query: {
                  parent_directory_id: null,
                  cursor: null,
                  include_files: !1,
                  hydrate_folder_thumbnails: !0,
                },
              },
              signal: n,
            })
          ).items
            .filter(
              (e) =>
                e.kind === `directory` &&
                e.is_root !== !0 &&
                e.direct_share_id == null &&
                e.shared_by == null &&
                e.access_kind !== `shared` &&
                e.access_kind !== `mounted` &&
                !e.id.startsWith(`library:`) &&
                !e.id.startsWith(`external-`) &&
                e.name.trim().length > 0,
            )
            .sort((e, t) => e.name.localeCompare(t.name)),
      }))));
  }))();
}
export { l as n, s as r, c as t };
//# sourceMappingURL=favorite-folders-e097d21259fe.js.map
