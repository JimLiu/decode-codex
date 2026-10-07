import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ZRt as n,
  Zdt as r,
  cft as i,
} from "./app-shared-122c56612a72.js";
import {
  $fn as a,
  BAn as o,
  D6t as s,
  GPt as c,
  Xfn as l,
  Yfn as u,
  dPt as d,
  f8t as f,
  fPt as p,
  gPt as m,
  hPt as h,
  mPt as g,
  p8t as _,
  pPt as v,
  zAn as y,
} from "./app-initial-69cd8dbddec5.js";
function b(
  e,
  {
    actionType: n,
    conversationId: r,
    experiment: i,
    messageId: a,
    source: o,
    feedback: s,
    selectedFeedback: c,
    surface: l = `sources`,
  },
) {
  let u = d.CHATGPT_WEB_MEMORY_CITATION_FEEDBACK_UNSPECIFIED;
  s === `positive`
    ? (u = d.CHATGPT_WEB_MEMORY_CITATION_FEEDBACK_POSITIVE)
    : s === `negative`
      ? (u = d.CHATGPT_WEB_MEMORY_CITATION_FEEDBACK_NEGATIVE)
      : Object.is(s, null) &&
        (u = d.CHATGPT_WEB_MEMORY_CITATION_FEEDBACK_CLEARED);
  let f =
    o == null
      ? g.CHATGPT_WEB_MEMORY_CITATION_INTERACTION_ENTRYPOINT_TURN_SOURCES_BUTTON
      : g.CHATGPT_WEB_MEMORY_CITATION_INTERACTION_ENTRYPOINT_SOURCES_SIDEBAR_ACTION_MENU;
  (l === `explainer` &&
    (f =
      g.CHATGPT_WEB_MEMORY_CITATION_INTERACTION_ENTRYPOINT_ENTITY_SIDEBAR_FEEDBACK_BUTTON),
    t(e, p, {
      actionType: n,
      conversationId: r ?? void 0,
      messageId: a,
      citationUuid: o?.citationUuid ?? void 0,
      sourceType: C(o),
      feedback: u,
      selectedFeedback:
        c == null
          ? void 0
          : {
              positive: d.CHATGPT_WEB_MEMORY_CITATION_FEEDBACK_POSITIVE,
              negative: d.CHATGPT_WEB_MEMORY_CITATION_FEEDBACK_NEGATIVE,
            }[c],
      entrypoint: f,
      target:
        l === `explainer` ||
        n ===
          v.CHATGPT_WEB_MEMORY_CITATION_INTERACTION_ACTION_TYPE_SIDEBAR_CITATION_CLICKED
          ? h.CHATGPT_WEB_MEMORY_CITATION_INTERACTION_TARGET_ENTITY_SIDEBAR
          : h.CHATGPT_WEB_MEMORY_CITATION_INTERACTION_TARGET_SEARCH_SOURCES_SIDEBAR,
      memoryCitationExperiment: i,
    }),
    n ===
      v.CHATGPT_WEB_MEMORY_CITATION_INTERACTION_ACTION_TYPE_SIDEBAR_OPENED &&
      x(e, `chatgpt_memory_citations_sidebar_open_clicked`, i));
}
function x(e, n, r) {
  let i = {
    entrypoint: `turn_sources_button`,
    memory_citation_experiment: r,
    target: `search_sources_sidebar`,
  };
  (n === `memory_footnote_shown` && t(e, u, { memoryCitationExperiment: r }),
    e.get(y).count(`default`, n, i));
}
function S(e, n) {
  (n === `dismissed` && t(e, l, { announcementKey: r }),
    n === `shown` &&
      t(e, s, {
        eventId: `${r}_tooltip_shown`,
        type: f.UPSELL_OR_MODAL_TYPE_NUX_TOOLTIP,
      }));
}
function C(e) {
  switch (e?.conversationContextType) {
    case `user_memory`:
      return m.CHATGPT_WEB_MEMORY_CITATION_SOURCE_TYPE_SAVED_MEMORY;
    case `general_memory`:
      return m.CHATGPT_WEB_MEMORY_CITATION_SOURCE_TYPE_GENERAL_MEMORY;
    case `past_conversation`:
      return m.CHATGPT_WEB_MEMORY_CITATION_SOURCE_TYPE_PAST_CONVERSATION;
    case `user_instructions`:
      return m.CHATGPT_WEB_MEMORY_CITATION_SOURCE_TYPE_CUSTOM_INSTRUCTIONS;
    case null:
    case void 0:
      return m.CHATGPT_WEB_MEMORY_CITATION_SOURCE_TYPE_UNSPECIFIED;
  }
}
function w() {
  return (w = e(() => {
    (_(), c(), a(), o(), n(), i());
  }))();
}
export { x as i, b as n, S as r, w as t };
//# sourceMappingURL=chatgpt-memory-citation-analytics-87a7b9f5258e.js.map
