import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Ejt as n,
  Gvt as r,
  kjt as i,
  v0t as a,
  vYt as o,
  wjt as s,
} from "./app-shared-122c56612a72.js";
import {
  $pn as c,
  M9t as l,
  N9t as u,
  Qpn as d,
  STn as f,
  Zpn as p,
  eTn as m,
  f7t as h,
  j9t as g,
  nTn as _,
  qpn as v,
  tmn as y,
  yTn as b,
} from "./app-initial-69cd8dbddec5.js";
async function x({
  scope: e,
  beforeRequest: n,
  file: r,
  hideFromFileSearch: i,
  onStage: a,
  page: o,
  signal: s,
}) {
  a?.(`select_destination`);
  let c = h(o);
  if (
    (o.drive_scope === `personal` &&
      (o.file_upload_page_id !== o.page_id ||
        o.library_container_id == null)) ||
    (!c &&
      (o.drive_space_id === void 0 ||
        o.site_project_id == null ||
        (o.projects?.length ?? 0) > 0))
  )
    throw new j();
  if (!o.access.can_write)
    throw Error(`The Page has no unambiguous writable file destination.`);
  let l = await S({
    scope: e,
    beforeRequest: n,
    file: r,
    hideFromFileSearch: i,
    onStage: a,
    pageId: c ? (o.file_upload_page_id ?? o.page_id) : void 0,
    signal: s,
  });
  return c
    ? l
    : (a?.(`share_library_file`),
      n(),
      await t.safePost(
        `/pages/{page_id}/library-files/{library_file_id}/shares`,
        {
          parameters: { path: { page_id: o.page_id, library_file_id: l } },
          signal: s,
        },
      ),
      l);
}
async function S({
  scope: e,
  beforeRequest: t,
  file: n,
  hideFromFileSearch: r,
  onStage: a,
  pageId: o,
  signal: s,
}) {
  let l = n.type || null;
  (a?.(`create_file`), t());
  let {
    file_id: d,
    upload_url: f,
    upload_headers: m,
    preparation_id: h,
  } = await p(
    {
      entry_surface: `codex_pages`,
      file_name: n.name,
      file_size: n.size,
      page_id: o,
      library_persistence_mode: `required`,
      mime_type: l,
      reset_rate_limits: !1,
      store_in_library: !0,
      supports_direct_azure_multipart: !1,
      timezone_offset_min: new Date().getTimezoneOffset(),
      upload_source: `user`,
      use_case: `my_files`,
    },
    s,
  );
  if (o == null && u(d) !== `project`)
    throw Error(`The upload did not return a valid file ID.`);
  (a?.(`upload_bytes`),
    t(),
    await y(e, {
      contentType: l,
      file: n,
      fileId: d,
      fileName: n.name,
      requiredHeaders: m ?? void 0,
      signal: s,
      uploadUrl: f,
    }),
    a?.(`process_file`),
    t());
  let g = {
      allow_async_retrieval_indexing: o != null || void 0,
      entry_surface: `codex_pages`,
      file_id: d,
      file_name: n.name,
      page_id: o,
      index_for_retrieval: o != null,
      preparation_id: o == null ? void 0 : h,
      library_persistence_mode: `required`,
      metadata: {
        store_in_library: !0,
        ...(r ? { library_file_info: { hide_from_file_search: !0 } } : {}),
      },
      mime_type: l,
      upload_source: `user`,
      use_case: `my_files`,
    },
    _ = () =>
      c(g, {
        signal: s,
        requireCompletionEvent: o != null,
        unhandledMimeTypePolicy: `reject`,
      }),
    b;
  try {
    ({ libraryFileId: b } = await _());
  } catch (e) {
    if (
      (s?.throwIfAborted(),
      o == null ||
        (!(e instanceof i && e.errorKind === `network`) &&
          !(e instanceof Error && e.name === `TimeoutError`) &&
          !(e instanceof v)))
    )
      throw e;
    (t(), ({ libraryFileId: b } = await _()));
  }
  if ((t(), b == null || u(b) !== `library`))
    throw Error(`The file was not persisted in Library.`);
  return b;
}
async function C({
  beforeRequest: e,
  downloadIntent: n = !1,
  fileId: r,
  pageMetadata: i,
  pageId: a,
  signal: o,
}) {
  e?.();
  let s = /^fde[123]_/u.test(r) && i == null ? null : await A(a, o, i);
  if ((e?.(), s == null || h(s)))
    return k({ downloadIntent: n, fileId: r, pageId: a, signal: o });
  let c = await t.safeGet(
    n
      ? `/files/library/files/{library_file_id}/download_url`
      : `/files/library/files/{library_file_id}/content_url`,
    { parameters: { path: { library_file_id: r } }, signal: o },
  );
  return b({
    download_url: `content_url` in c ? c.content_url : c.download_url,
  });
}
async function w({
  beforeRequest: e,
  fileId: n,
  pageMetadata: r,
  pageId: i,
  signal: a,
}) {
  if (u(n) === `project`) return null;
  e?.();
  let o = await A(i, a, r);
  if ((e?.(), h(o))) return null;
  let s = await t
    .safeGet(`/files/library/files/{library_file_id}/thumbnail_url`, {
      parameters: { path: { library_file_id: n } },
      signal: a,
    })
    .catch(() => null);
  return (
    a?.throwIfAborted(),
    e?.(),
    s?.thumbnail_url == null || s.thumbnail_url.trim() === ``
      ? null
      : b({ download_url: s.thumbnail_url })
  );
}
async function T({
  beforeRequest: e,
  fileId: n,
  pageMetadata: r,
  pageId: i,
  range: o,
  signal: s,
}) {
  return h(r)
    ? (l.parse(n),
      e(),
      await A(i, s, r),
      t.getResponse(`/files/library/files/{library_file_id}/content_redirect`, {
        parameters: { path: { library_file_id: n }, query: { page_id: i } },
        additionalHeaders: { [a]: `1`, ...(o == null ? {} : { Range: o }) },
        assertRequestCurrent: e,
        signal: s,
      }))
    : null;
}
async function E({
  beforeRequest: e,
  fileId: t,
  maxBytes: n,
  pageMetadata: r,
  pageId: i,
  signal: a,
  thumbnail: o = !1,
}) {
  (a.throwIfAborted(), e());
  let c = {
      beforeRequest: e,
      fileId: t,
      pageId: i,
      pageMetadata: r,
      signal: a,
    },
    l = null;
  if (
    (o ||
      ((c.pageMetadata = await A(i, a, r)),
      (l = await T({
        ...c,
        pageMetadata: c.pageMetadata,
        range: `bytes=0-${n}`,
      }))),
    l == null)
  ) {
    let t = o ? await w(c) : await C(c);
    if ((a.throwIfAborted(), e(), t == null)) return { status: `unavailable` };
    l = await s.getInstance().fetch(t.downloadUrl, {
      headers: { ...t.requestHeaders, Range: `bytes=0-${n}` },
      signal: a,
    });
  }
  return D({ response: l, maxBytes: n, beforeRequest: e, signal: a });
}
async function D({ response: e, maxBytes: t, beforeRequest: n, signal: r }) {
  let i = e.body?.getReader();
  try {
    if ((r.throwIfAborted(), n(), Number(e.headers.get(`content-length`)) > t))
      return { status: `too_large` };
    let a = [],
      o = 0;
    if (i != null)
      for (;;) {
        let { done: e, value: s } = await i.read();
        if ((r.throwIfAborted(), n(), e)) break;
        if (((o += s.byteLength), o > t)) return { status: `too_large` };
        a.push(new Uint8Array(s));
      }
    let s = /^bytes 0-(\d+)\/(\d+)$/u.exec(
      e.headers.get(`content-range`) ?? ``,
    );
    return {
      status: `ready`,
      blob: new Blob(a, { type: e.headers.get(`content-type`) ?? `` }),
      isComplete:
        e.status === 200 ||
        (e.status === 206 &&
          s != null &&
          Number(s[1]) + 1 === o &&
          Number(s[2]) === o),
    };
  } finally {
    (await i?.cancel(), i?.releaseLock());
  }
}
async function O({ fileId: e, maxBytes: t, pageId: n, signal: r }) {
  r.throwIfAborted();
  let i = await k({ fileId: e, pageId: n, signal: r });
  r.throwIfAborted();
  let a = await m(
    { ...i, requestHeaders: { ...i.requestHeaders, Range: `bytes=0-${t}` } },
    r,
    t,
  );
  return (r.throwIfAborted(), a.text());
}
async function k({ downloadIntent: e = !1, fileId: n, pageId: r, signal: i }) {
  let o = await t.safeGet(
      e
        ? `/files/library/files/{library_file_id}/download_url`
        : `/files/library/files/{library_file_id}/content_url`,
      {
        parameters: { path: { library_file_id: n }, query: { page_id: r } },
        signal: i,
      },
    ),
    s = b({
      download_url: `content_url` in o ? o.content_url : o.download_url,
    });
  return /^\/files\/library\/files\/[^/?#\\]+\/(?:content_redirect|download_redirect)(?:[?#]|$)/u.test(
    s.downloadUrl,
  )
    ? { downloadUrl: s.downloadUrl, requestHeaders: { [a]: `1` } }
    : s;
}
async function A(e, n, r) {
  let i =
    r ??
    (
      await t.safeGet(`/pages/{page_id}`, {
        parameters: { path: { page_id: e }, query: { include_content: !1 } },
        signal: n,
      })
    ).metadata;
  if (
    (n?.throwIfAborted(),
    i.page_id !== e || !i.access.can_read || i.deleted_at != null)
  )
    throw Error(`The Page is not readable.`);
  if (
    !h(i) &&
    (i.drive_space_id === void 0 ||
      i.site_project_id == null ||
      (i?.projects?.length ?? 0) > 0)
  )
    throw new j();
  return i;
}
var j;
function M() {
  return (M = e(() => {
    (o(),
      d(),
      r(),
      f(),
      g(),
      _(),
      n(),
      (j = class extends Error {
        constructor() {
          super(`The Page file destination is unavailable.`);
        }
      }));
  }))();
}
export {
  M as a,
  O as c,
  w as i,
  x as l,
  T as n,
  E as o,
  C as r,
  D as s,
  j as t,
  S as u,
};
//# sourceMappingURL=api-7f99260b4d9e.js.map
