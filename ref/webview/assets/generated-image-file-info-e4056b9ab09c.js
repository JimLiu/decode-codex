import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  KJt as i,
  f7t as a,
  k7t as o,
} from "./app-shared-122c56612a72.js";
import { nTn as s, rTn as c } from "./app-initial-69cd8dbddec5.js";
function l(e) {
  return e.status !== `completed` || e.isPreview || e.src == null || !c(e.src)
    ? null
    : e.src.slice(e.src.indexOf(`://`) + 3);
}
function u(e, t, n) {
  if (e == null) return;
  let r = l(e);
  if (r != null)
    return {
      conversationId: t,
      identity: { type: `file`, fileId: r },
      mimeType: e.chatGptImageMetadata?.mimeType,
      name: n,
    };
}
var d;
function f() {
  return (f = e(() => {
    (a(),
      i(),
      s(),
      r(),
      (d = o(
        n,
        ({ accountId: e, conversationId: n, fileId: r, userId: i }) => ({
          queryKey: [`library-api`, e, i, `generated-image-info`, r, n],
          staleTime: 3e4,
          queryFn: ({ signal: i }) =>
            t.safeGet(`/files/{file_id}/simple`, {
              additionalHeaders: { "ChatGPT-Account-ID": e },
              parameters: {
                path: { file_id: r },
                query: { conversation_id: n },
              },
              signal: i,
            }),
          refetchInterval: (e) =>
            e.state.status === `success` &&
            e.state.data?.library_file_id == null &&
            e.state.dataUpdateCount < 6 &&
            Math.min(2e3 * 2 ** (e.state.dataUpdateCount - 1), 8e3),
        }),
      )));
  }))();
}
export { f as i, l as n, u as r, d as t };
//# sourceMappingURL=generated-image-file-info-e4056b9ab09c.js.map
