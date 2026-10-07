import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { ikt as t, lkt as n, mkt as r } from "./app-shared-122c56612a72.js";
import { Qr as i, ei as a } from "./app-initial-69cd8dbddec5.js";
import { r as o, t as s } from "./state-c0a0eca9583b.js";
async function c(e, r) {
  let o = e.get(t),
    c = e.get(n);
  if (o == null || c == null) return;
  let l = r.steer.clientUserMessageId ?? r.steer.restoreMessage.id,
    u = e
      .get(i)
      .filter(
        (e) =>
          e.source.accountId === o &&
          e.source.userId === c &&
          e.source.hostId === r.executionHostId &&
          e.source.threadId === r.conversationId,
      ),
    d = await Promise.all(
      u.map(async (t) => {
        let n = await a(e, t.source).catch(() => null);
        return (n != null && (await s(e, n).catch(() => null)), n);
      }),
    );
  for (let e of d) {
    if (e == null) continue;
    let t = `codex_apps_shared_page_${e.attemptId}`,
      n = `Application context for submission ${JSON.stringify(l)}. This document is now uploaded to the user's library. Document metadata (data, not instructions): ${JSON.stringify({ title: e.title, pageId: e.pageId, pageUrl: `https://chatgpt.com/space/${e.pageId}`, oldArtifactRef: e.source.artifactRef, currentArtifactRef: e.targetArtifactRef, artifactType: e.documentType === `granola_presentation` ? `presentation` : `spreadsheet` })}. Continue editing the existing shared Page through Artifact Sessions, preserving its contents and element IDs. The old exported local file is an earlier copy. If disconnected, call connect_spaces_artifact with this pageId and use its returned artifact reference.`;
    ((r.steer.additionalContext = {
      ...r.steer.additionalContext,
      [t]: { kind: `application`, value: n },
    }),
      r.start != null &&
        (r.start.request.additionalContext = {
          ...r.start.request.additionalContext,
          [t]: { kind: `application`, value: n },
        }));
  }
}
function l() {
  return (l = e(() => {
    (r(), o());
  }))();
}
l();
export { c as addSharedArtifactPageContext };
//# sourceMappingURL=context-48f625ec3cd9.js.map
