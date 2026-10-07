import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  Bvt as n,
  Ejt as r,
  GJt as i,
  Gjt as a,
  Gvt as o,
  KJt as s,
  L7t as c,
  P7t as l,
  UPt as u,
  Wjt as d,
  YPt as f,
  Zft as p,
  ajt as m,
  cft as h,
  cjt as g,
  f7t as _,
  k7t as v,
  kjt as y,
  o9t as b,
  u9t as x,
  zPt as S,
} from "./app-shared-122c56612a72.js";
import { OAn as C, jAn as w } from "./app-initial-69cd8dbddec5.js";
import {
  n as T,
  t as E,
} from "./chatgpt-memory-source-feedback-3f73d84e955d.js";
async function D(e, t) {
  try {
    if (
      !(
        await n.safeDelete(`/memories/{memory_id}`, {
          additionalHeaders: { "ChatGPT-Account-ID": t },
          parameters: { path: { memory_id: e.trim() } },
        })
      ).success
    )
      throw Error(`Memory deletion failed`);
    return `deleted`;
  } catch (e) {
    if (!O(e)) throw e;
    return `already_deleted`;
  }
}
function O(e) {
  return (
    e instanceof y &&
    (e.status === 404 || C(e)?.toLowerCase() === `memory_not_found`)
  );
}
async function k(
  e,
  {
    accountId: r,
    conversationId: i,
    messageId: a,
    source: o,
    onDeleteFailed: s,
  },
) {
  let c = o.memoryId;
  if (!(c == null || e.get(p) !== r || e.get(j, r).includes(c))) {
    e.set(j, r, (e) => [...e, c]);
    try {
      let s = await D(c, r);
      (await e.query.cancel(A, r),
        e.query.setData(A, r, (e) =>
          e == null
            ? e
            : { ...e, memories: e.memories.filter((e) => e.id.trim() !== c) },
        ));
      let l = [
        e.query.invalidate(A, r),
        e.queryClient.invalidateQueries({
          queryKey: [`chatgpt-saved-memory-history`, r],
        }),
      ];
      if (
        i != null &&
        (l.push(
          e.queryClient.invalidateQueries({
            queryKey: [`chatgpt-conversation-context-sources`, i, a],
          }),
        ),
        o.citationUuid != null)
      ) {
        let t = e.get(E, {
          accountId: r,
          conversationId: i,
          messageId: a,
          citationUuid: o.citationUuid,
        });
        l.push(
          n.safePost(`/sidebar/conversation_context_citation_feedback`, {
            additionalHeaders: { "ChatGPT-Account-ID": r },
            requestBody: {
              citation_uuid: o.citationUuid,
              conversation_id: i,
              deleted: !0,
              feedback: t == null ? (o.feedback ?? null) : t.feedback,
              message_id: a,
            },
          }),
        );
      }
      (Promise.all(l).catch(() => void 0),
        e.get(p) === r &&
          e.get(f).success(
            s === `already_deleted`
              ? e.get(t).formatMessage({
                  id: `chatgptConversations.summaryPanel.sources.memory.delete.alreadyDeleted`,
                  defaultMessage: `Memory already deleted`,
                  description: `Success toast when a memory deleted from Sources was already absent on the server.`,
                })
              : e.get(t).formatMessage({
                  id: `chatgptConversations.summaryPanel.sources.memory.delete.success`,
                  defaultMessage: `Memory deleted`,
                  description: `Success toast after an end user permanently deletes a cited saved account memory from the ChatGPT Sources side panel.`,
                }),
          ));
    } catch {
      e.get(p) === r &&
        (e.get(f).danger(
          e.get(t).formatMessage({
            id: `chatgptConversations.summaryPanel.sources.memory.delete.failed`,
            defaultMessage: `Failed to forget memory`,
            description: `Error toast when deleting a memory from Sources fails; the saved memories manager opens to let the user manage it there.`,
          }),
          { errorAnalytics: { toastId: `memory_delete_failed` } },
        ),
        s());
    } finally {
      e.set(j, r, (e) => e.filter((e) => e !== c));
    }
  }
}
var A, j, M;
function N() {
  return (N = e(() => {
    (b(),
      _(),
      u(),
      S(),
      s(),
      a(),
      g(),
      r(),
      w(),
      T(),
      o(),
      h(),
      (A = v(i, (e) => ({
        enabled: e != null,
        queryFn:
          e == null
            ? x
            : () =>
                m.safeGet(`/memories`, {
                  additionalHeaders: { "ChatGPT-Account-ID": e },
                  parameters: { query: { include_memory_entries: !0 } },
                }),
        queryKey: [`chatgpt-saved-memories`, e],
        staleTime: d.THIRTY_SECONDS,
        refetchOnMount: !0,
      }))),
      (j = c(i, (e) => [])),
      (M = l(i, ({ accountId: e, memoryId: t }, { get: n }) => {
        if (t == null) return !1;
        let { data: r, isSuccess: i } = n(A, e);
        return (
          n(j, e).includes(t) ||
          (i && !r.memories.some((e) => e.id.trim() === t))
        );
      })));
  }))();
}
export { O as a, N as i, M as n, k as r, A as t };
//# sourceMappingURL=chatgpt-saved-memory-state-2695a0ca20db.js.map
