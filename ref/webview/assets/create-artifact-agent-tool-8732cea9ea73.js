const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./create-1df111c7714a.js",
      "./create-c3b95c196036.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./collaboration-schemas-7880e8ddc7f2.js",
      "./initial-update-16bb4cc8dd9b.js",
      "./initial-update-c08435671afa.js",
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
  GZ as n,
  Qun as r,
  Ywt as i,
  jjt as a,
  kjt as o,
  qZ as s,
} from "./app-shared-122c56612a72.js";
import { cy as c, sy as l } from "./app-initial-69cd8dbddec5.js";
import {
  i as u,
  n as d,
  r as f,
  t as p,
} from "./artifact-tool-metrics-3d89d5eb584b.js";
import { n as m, t as h } from "./collaboration-schemas-7880e8ddc7f2.js";
async function g({ scope: e, hostId: t, params: a, signal: s }) {
  let c = l.safeParse(a.arguments);
  if (!c.success)
    return i(`create_spaces_artifact received invalid arguments.`);
  let u = c.data,
    p = !1,
    m;
  try {
    let {
      accountId: i,
      expectedIdentity: o,
      assertTaskAuthorized: c,
    } = await f({
      scope: e,
      hostId: t,
      params: a,
      signal: s,
      requireActiveLocalTurn: !0,
    });
    m = {
      operation: `creation`,
      artifactType: u.artifact_type,
      artifactRequestId: u.idempotency_key,
      startedAt: performance.now(),
      assertTaskAuthorized: c,
      outcome: `error`,
      reason: `initialization_failed`,
    };
    let [{ createNativePage: l }, { createNativePageInitialUpdate: d }] =
      await Promise.all([
        r(
          () => import(`./create-1df111c7714a.js`),
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
          import.meta.url,
        ),
        r(
          () => import(`./initial-update-16bb4cc8dd9b.js`),
          __vite__mapDeps([
            8, 9, 2, 3, 4, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
            23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 5, 6, 33, 34, 35, 36, 37,
            38, 39, 40, 41, 42, 43, 44, 45,
          ]),
          import.meta.url,
        ),
      ]);
    c();
    let g =
        u.artifact_type === `spreadsheet`
          ? `granola_workbook`
          : `granola_presentation`,
      _ = d(g);
    m.reason = `save_failed`;
    let v = await l(e, {
      accountId: i,
      expectedIdentity: o,
      assertRequestCurrent: c,
      title: u.title,
      documentType: g,
      signal: s,
      onOutcomeUnknown: (e) => {
        m != null && (m.error = e);
      },
      attempt: {
        key: u.idempotency_key,
        requestBody: {
          document_type: g,
          title: u.title,
          initial_update: _.update,
          artifact_schema_version: _.schemaVersion,
          client_manifest: Object.fromEntries(
            Object.entries(h).map(([e, t]) => [
              e,
              {
                readableSchemas: [...t.readableSchemas],
                writableSchemas: [...t.writableSchemas],
              },
            ]),
          ),
          destination:
            u.destination.kind === `personal` ? `personal_file_drive` : void 0,
          parent_page_id:
            u.destination.kind === `page` ? u.destination.page_id : void 0,
          idempotency_key: u.idempotency_key,
          agent_provenance: {
            conversation_id: a.threadId,
            turn_id: a.turnId,
            tool_call_id: a.callId,
          },
        },
        beforeSubmit: async () => {
          (c(), (p = !0));
        },
      },
    });
    return (
      c(),
      v === `outcome_unknown`
        ? ((m.outcome = `outcome_unknown`),
          (m.reason = `page_creation_outcome_unknown`),
          {
            success: !1,
            contentItems: [
              {
                type: `inputText`,
                text: JSON.stringify({
                  status: `unknown`,
                  idempotency_key: u.idempotency_key,
                  instructions: `Creation may have succeeded. Retry create_spaces_artifact with exactly the same arguments and idempotency_key to recover the original Page. Do not use a new key for this attempt.`,
                }),
              },
            ],
          })
        : ((m.pageId = v.metadata.page_id),
          (m.outcome = `saved`),
          (m.reason = `none`),
          {
            success: !0,
            contentItems: [
              {
                type: `inputText`,
                text: JSON.stringify({
                  status: `saved`,
                  idempotency_key: u.idempotency_key,
                  metadata: v.metadata,
                  page_uri: n({ kind: `page`, id: v.metadata.page_id }),
                  instructions: `To edit, call connect_spaces_artifact with metadata.page_id and use its returned artifactRef with artifact_session. A recovered Page may already contain edits; preserve them.`,
                }),
              },
            ],
          })
    );
  } catch (e) {
    m != null && (m.error = e);
    let t =
      e instanceof Error
        ? e.message
        : `Artifact creation could not be completed.`;
    return (
      e instanceof o &&
        [401, 403, 404].includes(e.status) &&
        (t = `The destination is unavailable to the authenticated account.`),
      {
        success: !1,
        contentItems: [
          {
            type: `inputText`,
            text: JSON.stringify({
              error: t,
              idempotency_key: u.idempotency_key,
              instructions: p
                ? `If retrying this creation, reuse exactly the same arguments and idempotency_key. The request may have reached the server.`
                : void 0,
            }),
          },
        ],
      }
    );
  } finally {
    m != null && d(e, a, m);
  }
}
function _() {
  return (_ = e(() => {
    (m(), c(), s(), u(), p(), a(), t());
  }))();
}
_();
export { g as createSpacesArtifactTool };
//# sourceMappingURL=create-artifact-agent-tool-8732cea9ea73.js.map
