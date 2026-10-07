const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-file-upload-eeaa0bcab865.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Ejt as n,
  Qun as r,
  ajt as i,
  cjt as a,
  kjt as o,
  vYt as s,
  wjt as c,
  x0t as l,
} from "./app-shared-122c56612a72.js";
import { Xwn as u } from "./app-initial-69cd8dbddec5.js";
function d(e) {
  return /\.(zip|tar\.gz|tgz)$/i.test(e.name)
    ? e.size > 104857600
      ? `size`
      : null
    : `type`;
}
async function f(e, t, n) {
  return (await p(e, t, n))?.can_refresh_from_source === !1;
}
async function p(e, t, n) {
  let r;
  do {
    let a = await i.safeGet(`/ps/plugins/workspace/created`, {
        surface: `plugin_management`,
        additionalHeaders: { "ChatGPT-Account-Id": t },
        parameters: { query: { limit: 100, pageToken: r } },
        signal: n,
        expectedErrorStatuses: [403, 404],
      }),
      o = a.plugins.find(({ id: t }) => t === e);
    if (o != null) return o;
    r = a.pagination.next_page_token ?? void 0;
  } while (r != null);
  return null;
}
async function m(e, t, n) {
  let r = await g(t, n, e);
  await i.safePost(`/public/plugins/workspace/{plugin_id}`, {
    surface: `plugin_management`,
    additionalHeaders: { "ChatGPT-Account-Id": t },
    parameters: { path: { plugin_id: e } },
    requestBody: r,
    expectedErrorStatuses: [400, 403, 409, 422],
  });
}
async function h(e, t) {
  let n = await g(e, t);
  return (
    await i.safePost(`/public/plugins/workspace`, {
      surface: `plugin_management`,
      additionalHeaders: { "ChatGPT-Account-Id": e },
      requestBody: n,
      expectedErrorStatuses: [400, 403, 409, 422],
    })
  ).plugin_id;
}
async function g(e, t, n) {
  if (d(t) != null) throw Error(`Invalid plugin archive`);
  let { uploadChatGptFileBytes: a } = await r(
      async () => {
        let { uploadChatGptFileBytes: e } = await import(
          `./chatgpt-file-upload-eeaa0bcab865.js`
        );
        return { uploadChatGptFileBytes: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5]),
      import.meta.url,
    ),
    s = t.name.toLowerCase().endsWith(`.zip`)
      ? `application/zip`
      : `application/gzip`;
  for (let r = 0; r < 2; r += 1) {
    let c = await i.safePost(`/public/plugins/workspace/upload-url`, {
      surface: `plugin_management`,
      additionalHeaders: { "ChatGPT-Account-Id": e },
      requestBody: {
        filename: t.name,
        mime_type: s,
        size_bytes: t.size,
        ...(n == null ? {} : { plugin_id: n }),
      },
      expectedErrorStatuses: [400, 403, 409, 413, 422],
    });
    if (!c.etag) throw Error(`Plugin upload session is missing an etag`);
    try {
      await a(void 0, {
        fileId: c.file_id,
        file: t,
        fileName: t.name,
        contentType: s,
        uploadUrl: c.upload_url,
      });
    } catch (e) {
      if (r === 0 && e instanceof o && e.status === 403) continue;
      throw e;
    }
    return { file_id: c.file_id, etag: c.etag };
  }
  throw Error(`Plugin upload failed`);
}
async function _(e, t) {
  let n = await c
    .getInstance()
    .fetch(`/ps/plugins/${encodeURIComponent(e)}/archive`, {
      headers: { "ChatGPT-Account-Id": t, [l]: `plugin_management` },
    });
  u(await n.blob(), `plugin.zip`);
}
function v() {
  return (v = e(() => {
    (s(), a(), n(), t());
  }))();
}
export { d as a, p as i, h as n, v as o, _ as r, m as s, f as t };
//# sourceMappingURL=api-103eba178bf8.js.map
