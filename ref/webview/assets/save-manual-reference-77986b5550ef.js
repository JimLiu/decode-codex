import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Bvt as t, Gvt as n } from "./app-shared-122c56612a72.js";
import {
  Ddn as r,
  Edn as i,
  Qpn as a,
  emn as o,
} from "./app-initial-69cd8dbddec5.js";
import { a as s, o as c } from "./query-5a12c60d5267.js";
async function l(
  e,
  n,
  {
    accountId: r,
    entityName: a,
    entityType: s,
    onUploaded: l,
    signal: u,
    assertActive: d,
  },
) {
  d();
  let f = n.assetPointer;
  if (f == null) {
    let t = i(e, {
      attemptId: crypto.randomUUID(),
      conversationId: void 0,
      fileSizeBytes: n.file.size,
      hasClientPreparation: !1,
      isTemporaryChat: !1,
      signal: u ?? new AbortController().signal,
    });
    try {
      let r = await o(e, n.file, {
        beforeRequest: d,
        eventLogger: t,
        referenceImage: !0,
        signal: u,
        storeInLibrary: !1,
      });
      (d(),
        t.finish({ result: `success`, fileId: r.id }),
        (f = `sediment://${r.id}`),
        l({ ...n, assetPointer: f }));
    } catch (e) {
      throw (
        t.finish(
          u?.aborted ? { result: `canceled` } : { result: `error`, error: e },
        ),
        e
      );
    }
  }
  let p = { additionalHeaders: c(r), signal: u };
  d();
  let m = await t.safePost(`/files/library/reference-images`, {
    ...p,
    requestBody: {
      asset_pointer: f,
      entity_name: a,
      entity_type: s,
      idempotency_key: n.idempotencyKey,
      image_index: 0,
      request_kind: `manual_asset`,
    },
  });
  if ((d(), m.entity_name === a && m.entity_type === s)) return m;
  let h = await t.safePatch(
    `/files/library/reference-images/{reference_image_id}`,
    {
      ...p,
      parameters: { path: { reference_image_id: m.id } },
      requestBody: { entity_name: a, entity_type: s },
    },
  );
  return (d(), h);
}
function u() {
  return (u = e(() => {
    (a(), r(), n(), s());
  }))();
}
export { l as n, u as t };
//# sourceMappingURL=save-manual-reference-77986b5550ef.js.map
