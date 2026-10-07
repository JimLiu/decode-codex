import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  jjt as r,
  kjt as i,
} from "./app-shared-122c56612a72.js";
async function a(e, n, r) {
  let a = {
    parameters: { path: { library_file_id: e } },
    additionalHeaders: { "ChatGPT-Account-ID": n },
    expectedErrorStatuses: [403, 404],
    signal: r,
  };
  r.throwIfAborted();
  try {
    let e = await t.safeGet(`/files/library/files/{library_file_id}`, a);
    return (r.throwIfAborted(), e);
  } catch (e) {
    if (!(e instanceof i) || (e.status !== 403 && e.status !== 404)) throw e;
  }
  let o;
  r.throwIfAborted();
  try {
    if (
      ((o = await t.safeGet(`/files/library/files/{library_file_id}/node`, a)),
      r.throwIfAborted(),
      o.access_kind === `owned` &&
        o.library_file_category === `image` &&
        o.library_artifact_type == null)
    ) {
      let e = await t.safeGet(
        `/files/library/files/{library_file_id}/versions`,
        { ...a, parameters: { ...a.parameters, query: { limit: 1 } } },
      );
      return (
        r.throwIfAborted(),
        {
          ...o,
          library_artifact_type:
            e.items[0]?.library_artifact_type ?? o.library_artifact_type,
        }
      );
    }
    return o;
  } catch (n) {
    if (!(n instanceof i) || (n.status !== 403 && n.status !== 404)) throw n;
    let s = null,
      c = new Set();
    do {
      r.throwIfAborted();
      let n = await t.safePost(`/files/library`, {
        requestBody: {
          cursor: s,
          limit: 100,
          include_hidden_files: !0,
          include_saved_entities: !0,
        },
        additionalHeaders: a.additionalHeaders,
        expectedErrorStatuses: [403, 404],
        signal: r,
      });
      r.throwIfAborted();
      let i = n.items.find((t) => t.id === e);
      if (i != null) return i;
      if (((s = n.cursor ?? null), s == null || c.has(s))) break;
      c.add(s);
    } while (s != null);
    if (o != null) return o;
    throw n;
  }
}
function o() {
  return (o = e(() => {
    (n(), r());
  }))();
}
export { o as n, a as t };
//# sourceMappingURL=library-file-metadata-f1f8e248f32e.js.map
