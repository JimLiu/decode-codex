import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Ejt as n,
  Gjt as r,
  Gvt as i,
  Wjt as a,
  ajt as o,
  cjt as s,
  kjt as c,
} from "./app-shared-122c56612a72.js";
import { N9t as l, f7t as u, j9t as d } from "./app-initial-69cd8dbddec5.js";
function f({
  accountId: e,
  canRead: t,
  canReadNow: n,
  fileId: r,
  getLoadedPageMetadata: i,
  pageId: o,
}) {
  return {
    enabled: e != null && t,
    gcTime: 0,
    queryKey: [`page-file-link-info`, e, o, r],
    queryFn: ({ signal: e }) =>
      p({
        beforeRequest: () => {
          if ((e.throwIfAborted(), !n()))
            throw Error(`The Page file is no longer readable.`);
        },
        fileId: r,
        loadedPageMetadata: i?.(),
        pageId: o,
        signal: e,
      }),
    retry: !1,
    staleTime: a.ONE_MINUTE,
  };
}
async function p({
  beforeRequest: e,
  fileId: n,
  loadedPageMetadata: r,
  pageId: i,
  signal: a,
}) {
  let s = l(n);
  e();
  let d =
    s === `library` &&
    /^fde[123]_/.test(n) &&
    r?.page_id === i &&
    u(r) &&
    r.access.can_read &&
    r.deleted_at == null
      ? r
      : (
          await o.safeGet(`/pages/{page_id}`, {
            parameters: {
              path: { page_id: i },
              query: { include_content: !1 },
            },
            signal: a,
          })
        ).metadata;
  if ((e(), !d.access.can_read)) throw Error(`The Page is not readable.`);
  if (u(d)) {
    if (s !== `library`) return null;
    try {
      e();
      let r = await t.safeGet(`/files/library/files/{library_file_id}/node`, {
        parameters: { path: { library_file_id: n }, query: { page_id: i } },
        signal: a,
      });
      return (e(), { fileName: r.name, mimeType: r.mime_type ?? null });
    } catch (t) {
      if ((a.throwIfAborted(), e(), t instanceof c)) return null;
      throw t;
    }
  }
  if (d.drive_space_id === void 0) return null;
  try {
    if (s === `library`) {
      e();
      let t = await o.safeGet(
        `/files/library/files/{library_file_id}/versions`,
        {
          parameters: { path: { library_file_id: n }, query: { limit: 1 } },
          signal: a,
        },
      );
      e();
      let r = t.items.find((e) => e.is_current);
      return r == null
        ? null
        : { fileName: r.file_name, mimeType: r.mime_type ?? null };
    }
    return null;
  } catch (t) {
    if ((a.throwIfAborted(), e(), t instanceof c)) return null;
    throw t;
  }
}
function m() {
  return (m = e(() => {
    (i(), d(), r(), s(), n());
  }))();
}
export { f as n, m as t };
//# sourceMappingURL=metadata-e458c99c360d.js.map
