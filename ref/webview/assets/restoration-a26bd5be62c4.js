import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Vj as t, ZA as n } from "./app-shared-122c56612a72.js";
async function r(
  { revealAndFocus: e, descriptor: n, insertPosition: r, reason: i, scope: a },
  o,
  s,
) {
  if (a.value.routeKind !== `local-thread`) return !1;
  let c = a.value.conversationId;
  return (
    (await s(a, {
      revealAndFocus: e,
      hostId: a.get(t, c),
      insertPosition: r,
      openOverviewWhenSelectionUnavailable: !0,
      parentConversationId: c,
      selectedConversationId: i === `persistence` ? null : o,
      tabId: n.tabId,
    })) === n.tabId
  );
}
function i() {
  return (i = e(() => {
    n();
  }))();
}
i();
export { r as restoreSubagentsTabRoute };
//# sourceMappingURL=restoration-a26bd5be62c4.js.map
