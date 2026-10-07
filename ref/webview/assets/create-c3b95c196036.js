const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./initial-update-16bb4cc8dd9b.js",
      "./initial-update-c08435671afa.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./workbook-6948ac8b06bb.js",
      "./linear-679e303fb101.js",
      "./string-963febbec52f.js",
      "./defaultLocale-1a6eeada7f42.js",
      "./init-cd6c1f803e47.js",
      "./ordinal-654830f58ee1.js",
      "./pow-8b9b02ff1564.js",
      "./nice-2b3cc20611af.js",
      "./band-7f9eb19564f9.js",
      "./treemap-4d58692b5de2.js",
      "./Tableau10-232fa539940a.js",
      "./arc-a62fdff23ebe.js",
      "./path-3b8129ebc7ff.js",
      "./constant-363a14bf6d8f.js",
      "./math-de3a0e0db4e2.js",
      "./linear-51abf1a86c3b.js",
      "./line-5171f1d885cc.js",
      "./array-15adaa1bc228.js",
      "./area-76377dfd01aa.js",
      "./pie-f34043ff89c8.js",
      "./catmullRom-b244076d0269.js",
      "./monotone-68fb4f84bd88.js",
      "./expand-f3906952405c.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./presentation-b15e27d58b86.js",
      "./presentation-image-assets-5c37f32aaac7.js",
      "./address-utils-9482ac1b51ec.js",
      "./spreadsheet-d74081890a07.js",
      "./font-metrics-1f28ced166ed.js",
      "./merged-range-index-40f5524b9dda.js",
      "./three.core-cb39b1271a0d.js",
      "./three.module-b65ff644899d.js",
      "./artifact-session-image-references-bd448f94ed2c.js",
      "./core-51383d4e7880.js",
      "./union-2f12e2dfc01f.js",
      "./zipObject-b39425e8947b.js",
      "./map-3ea4bc6d7205.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Qun as n,
  ajt as r,
  cjt as i,
  iz as a,
  jjt as o,
  kjt as s,
  rz as c,
} from "./app-shared-122c56612a72.js";
import {
  D5t as l,
  GQ as u,
  WQ as d,
  Yen as f,
  f7t as p,
  g5t as m,
  m5t as h,
  qQ as g,
} from "./app-initial-69cd8dbddec5.js";
import { n as _, t as v } from "./collaboration-schemas-7880e8ddc7f2.js";
async function y(
  e,
  {
    accountId: t,
    expectedIdentity: i,
    assertRequestCurrent: o,
    title: c,
    documentType: l,
    parentPageId: g,
    initialUpdate: _,
    attempt: y,
    onOutcomeUnknown: b,
    signal: x,
  },
) {
  let S =
    y?.requestBody?.agent_provenance != null &&
    y.requestBody.idempotency_key != null;
  if (!S && !e.get(a, l)) throw Error(`native_page_creation_disabled`);
  let C = f(e, t),
    w = x == null ? C.signal : AbortSignal.any([C.signal, x]);
  try {
    w.throwIfAborted();
    let f = y?.requestBody;
    if (f == null) {
      u(e, g);
      let t = !1;
      if (g != null) {
        let { metadata: e } = await r.safeGet(`/pages/{page_id}`, {
          parameters: { path: { page_id: g }, query: { include_content: !1 } },
          signal: w,
        });
        if (!e.access.can_write || e.deleted_at != null)
          throw Error(`The parent Page is not writable.`);
        if ((e.projects?.length ?? 0) > 0) throw new d(`project`);
        if (e.site_project_id != null || !p(e))
          throw new d(e.drive_space_id === void 0 ? `unknown` : `native`);
        t = e.drive_scope === `personal`;
      }
      w.throwIfAborted();
      let i =
        l === `granola_document`
          ? _
          : (_ ??
            (
              await n(
                async () => {
                  let { createNativePageInitialUpdate: e } = await import(
                    `./initial-update-16bb4cc8dd9b.js`
                  );
                  return { createNativePageInitialUpdate: e };
                },
                __vite__mapDeps([
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                  18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32,
                  33, 34, 35, 36, 37, 38, 39, 40, 41, 42,
                ]),
                import.meta.url,
              )
            ).createNativePageInitialUpdate(l));
      w.throwIfAborted();
      let a = g == null ? `personal_file_drive` : void 0,
        o = typeof i == `string` ? void 0 : i;
      ((f = {
        client_manifest: o
          ? Object.fromEntries(
              Object.entries(v).map(([e, t]) => [
                e,
                {
                  readableSchemas: [...t.readableSchemas],
                  writableSchemas: [...t.writableSchemas],
                },
              ]),
            )
          : void 0,
        artifact_schema_version: o?.schemaVersion,
        destination: a,
        document_type: l,
        title: c,
        initial_update: typeof i == `string` ? i : i.update,
        parent_page_id: g,
        idempotency_key:
          y?.key ?? (a != null || t ? crypto.randomUUID() : void 0),
      }),
        y != null && (y.requestBody = f));
    }
    if (f.project_ids?.length) throw new d(`project`);
    if ((await y?.beforeSubmit(f), w.throwIfAborted(), !S && !e.get(a, l)))
      throw Error(`native_page_creation_disabled`);
    let x;
    try {
      x = await e.get(m).mutateAsync({
        accountId: t,
        expectedIdentity: i,
        assertRequestCurrent: o,
        requestBody: f,
        signal: w,
      });
    } catch (e) {
      if (
        e instanceof s &&
        (e.retryable === !1 ||
          (e.status >= 400 && e.status < 500 && e.status !== 499))
      )
        throw e;
      try {
        b?.(e);
      } catch {}
      return `outcome_unknown`;
    }
    return (w.throwIfAborted(), h(e, t, x), x);
  } finally {
    C.stop();
  }
}
function b() {
  return (b = e(() => {
    (_(), c(), l(), i(), o(), g(), t());
  }))();
}
export { b as n, y as t };
//# sourceMappingURL=create-c3b95c196036.js.map
