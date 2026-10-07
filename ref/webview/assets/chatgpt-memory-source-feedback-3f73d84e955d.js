import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  Bvt as n,
  GJt as r,
  Gvt as i,
  KJt as a,
  L7t as o,
  UPt as s,
  YPt as c,
  f7t as l,
  zPt as u,
} from "./app-shared-122c56612a72.js";
import { ES as d, TS as f, pPt as p } from "./app-initial-69cd8dbddec5.js";
import {
  n as m,
  t as h,
} from "./chatgpt-memory-citation-analytics-87a7b9f5258e.js";
async function g(
  e,
  {
    target: r,
    source: i,
    sources: a,
    feedback: o,
    surface: s = `sources`,
    turn: l,
  },
) {
  let { conversationId: u, messageId: f, citationUuid: h } = r,
    g = e.get(_, r);
  if (u == null || h == null || !e.get(d) || g?.pending === !0) return;
  let v = (g == null ? i.feedback : g.feedback) === o ? null : o;
  m(e, {
    actionType:
      v == null
        ? p.CHATGPT_WEB_MEMORY_CITATION_INTERACTION_ACTION_TYPE_FEEDBACK_CLEARED
        : p.CHATGPT_WEB_MEMORY_CITATION_INTERACTION_ACTION_TYPE_FEEDBACK_GIVEN,
    conversationId: u,
    messageId: f,
    source: i,
    feedback: v,
    selectedFeedback: o,
    surface: s,
    experiment: l.memoryCitationExperiment ?? `none`,
  });
  let y = a.some((t) => {
    if (t.kind !== `memory` || (t.messageId ?? f) !== f) return !1;
    let n = e.get(_, { ...r, citationUuid: t.citationUuid });
    return (n == null ? t.feedback : n.feedback) != null;
  });
  (e.set(_, r, { feedback: v, pending: !0 }),
    s === `sources` &&
      v != null &&
      !y &&
      e.get(c).success(
        e.get(t).formatMessage({
          id: `chatgptConversations.summaryPanel.sources.memory.feedback.thanks`,
          defaultMessage: `Thanks for the feedback! I'll keep that in mind`,
          description: `Toast shown when adding feedback while no memory citation on the message is currently rated`,
        }),
      ));
  try {
    (await n.safePost(`/sidebar/conversation_context_citation_feedback`, {
      ...(r.accountId == null
        ? {}
        : { additionalHeaders: { "ChatGPT-Account-ID": r.accountId } }),
      requestBody: {
        conversation_id: u,
        message_id: f,
        citation_uuid: h,
        deleted: !1,
        feedback: v,
      },
    }),
      e.set(_, r, { feedback: v, pending: !1 }));
  } catch {
    e.set(_, r, g);
  }
}
var _;
function v() {
  return (v = e(() => {
    (l(), s(), f(), u(), a(), h(), i(), (_ = o(r, (e) => null)));
  }))();
}
export { v as n, g as r, _ as t };
//# sourceMappingURL=chatgpt-memory-source-feedback-3f73d84e955d.js.map
