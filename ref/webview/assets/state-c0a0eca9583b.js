const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./snapshot-8d5b2af8796e.js",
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
      "./task-artifact-session-25338235c727.js",
      "./artifact-session-binding-e7a8eae909f3.js",
      "./api-7f99260b4d9e.js",
      "./state-6d618be1b45d.js",
      "./worker-preparation-5784a9255e7d.js",
      "./controller-worker-77f235fd16a2.js",
      "./worker-8049d2169a90.js",
      "./collaboration-schemas-7880e8ddc7f2.js",
      "./snapshot-300cc4129e5d.js",
      "./document-50c351056424.js",
      "./editor-startup-4c7fdeeb8293.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  $un as n,
  Bvt as r,
  Gvt as i,
  Qun as a,
  eA as o,
  jjt as s,
  kjt as c,
  qKt as l,
} from "./app-shared-122c56612a72.js";
import {
  $r as u,
  D5t as d,
  GQ as f,
  Qr as p,
  Xr as m,
  Yen as h,
  Yr as g,
  ei as _,
  ii as v,
  qQ as y,
  ri as b,
} from "./app-initial-69cd8dbddec5.js";
import { n as x, t as S } from "./create-c3b95c196036.js";
async function C(e, n, i, o) {
  let s = t.artifactPageHandoffs,
    u = t.artifactSessions;
  if (s == null || u == null) throw Error(`artifact_handoff_unavailable`);
  let d = async (t) => {
      let r = await w(e, t);
      return (await s.acknowledge(n, r), r);
    },
    m = h(e, n.accountId, n.userId);
  try {
    try {
      var y = l();
      m.signal.throwIfAborted();
      let t = await _(e, n);
      if (t != null) return { pageId: t.pageId, connect: () => d(t) };
      let h = e.get(p).find((e) => v(e.source, n));
      (h == null ||
        !(`attemptId` in h) ||
        (h.pageId == null &&
          (h.sourceReleased === !0 ||
            (h.snapshotSha256 == null && h.initialUpdate == null)))) &&
        f(e);
      let x = y.u(
        await s.reserve({
          source: n,
          attemptId: crypto.randomUUID(),
          title: o,
          documentType:
            i === `spreadsheet` ? `granola_workbook` : `granola_presentation`,
          destination: `personal_file_drive`,
        }),
      );
      (m.signal.throwIfAborted(),
        x.initialUpdate == null && x.pageId == null && f(e));
      let C = x.pageId;
      if (
        C != null &&
        (
          await r.safeGet(`/pages/{page_id}`, {
            parameters: {
              path: { page_id: C },
              query: { include_content: !1 },
            },
            signal: m.signal,
          })
        ).metadata.deleted_at != null
      )
        throw Error(`artifact_handoff_page_deleted`);
      let w = {
        artifactRef: n.artifactRef,
        threadId: n.threadId,
        attemptId: x.attemptId,
      };
      if (
        (await s.setSourceReleased(n, x.attemptId, !1),
        y.u(await u.beginHandoff(w)).attemptId !== x.attemptId)
      )
        throw Error(`artifact_handoff_attempt_changed`);
      let T = x.initialUpdate;
      if (C == null && T == null)
        try {
          try {
            var b = l();
            let e = b.u(await u.readHandoffSnapshot(w));
            m.signal.throwIfAborted();
            let { createPageHandoffUpdate: t } = await a(
              async () => {
                let { createPageHandoffUpdate: e } = await import(
                  `./snapshot-8d5b2af8796e.js`
                );
                return { createPageHandoffUpdate: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
                34, 35, 36, 37, 38, 39, 40, 41,
              ]),
              import.meta.url,
            );
            ((T = await t(e, m.signal)),
              await s.saveSnapshot(n, x.attemptId, T));
          } catch (e) {
            b.e = e;
          } finally {
            b.d();
          }
        } catch (e) {
          throw (
            await u.finishHandoff(w),
            await s.setSourceReleased(n, x.attemptId, !0),
            e
          );
        }
      if ((m.signal.throwIfAborted(), C == null)) {
        if (T == null) throw Error(`artifact_handoff_snapshot_missing`);
        let t = await S(e, {
          accountId: n.accountId,
          title: x.title,
          documentType: x.documentType,
          initialUpdate: T,
          attempt: {
            key: x.attemptId,
            requestBody: {
              idempotency_key: x.attemptId,
              title: x.title,
              document_type: x.documentType,
              destination: x.destination,
              initial_update: T,
            },
            beforeSubmit: async () => m.signal.throwIfAborted(),
          },
        }).catch(async (e) => {
          throw (
            e instanceof c &&
              e.status >= 400 &&
              e.status < 500 &&
              e.status !== 499 &&
              (await u.finishHandoff(w),
              await s.setSourceReleased(n, x.attemptId, !0)),
            e
          );
        });
        if (t === `outcome_unknown`)
          throw Error(`artifact_handoff_outcome_unknown`);
        ((C = t.metadata.page_id), await s.complete(n, x.attemptId, C));
      }
      let E = `artifact_external_${x.attemptId}`;
      (await u.finishHandoff({
        ...w,
        targetArtifactRef: E,
        targetUri: g(n.accountId, C),
      }),
        m.signal.throwIfAborted());
      let D = { ...x, pageId: C, targetArtifactRef: E };
      return { pageId: C, connect: () => d(D) };
    } catch (e) {
      y.e = e;
    } finally {
      y.d();
    }
  } finally {
    m.stop();
  }
}
async function w(e, t) {
  let n = h(e, t.source.accountId, t.source.userId);
  try {
    n.signal.throwIfAborted();
    let { connectPageArtifactForTask: r } = await a(
      async () => {
        let { connectPageArtifactForTask: e } = await import(
          `./task-artifact-session-25338235c727.js`
        );
        return { connectPageArtifactForTask: e };
      },
      __vite__mapDeps([
        42, 1, 2, 3, 27, 28, 43, 44, 45, 37, 46, 47, 48, 49, 50, 51, 29, 32, 52,
      ]),
      import.meta.url,
    );
    if (
      (await r(
        e,
        {
          artifactRef: t.targetArtifactRef,
          accountId: t.source.accountId,
          hostId: t.source.hostId,
          threadId: t.source.threadId,
          pageId: t.pageId,
          title: t.title,
        },
        t.documentType,
      )) == null
    )
      throw Error(`artifact_handoff_binding_unsupported`);
    return (n.signal.throwIfAborted(), t.pageId);
  } finally {
    n.stop();
  }
}
function T() {
  return (T = e(() => {
    (b(), i(), o(), s(), y(), m(), x(), d(), u(), n());
  }))();
}
export { C as n, T as r, w as t };
//# sourceMappingURL=state-c0a0eca9583b.js.map
