import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  UJt as t,
  Vj as n,
  W1t as r,
  WJt as i,
  ZA as a,
  rj as o,
} from "./app-shared-122c56612a72.js";
import { n as s, r as c, t as l } from "./open-target-7e097268a7f2.js";
import { n as u, t as d } from "./verify-descendant-d3b68582ee5f.js";
async function f(
  { revealAndFocus: e, descriptor: r, insertPosition: i, scope: a },
  c,
  d,
) {
  if (a.value.routeKind !== `local-thread`) return !1;
  let f = a.value.conversationId,
    p = a.get(n, f);
  if (
    !(await u(a, {
      hostId: p,
      hydrateMissingAncestors: !0,
      parentConversationId: f,
      selectedConversationId: c,
    }))
  )
    return !1;
  let m = s(a, f, c),
    h = m ?? l(a, f, p, c);
  if (
    p !== `durable` &&
    m == null &&
    h?.canInteract !== !0 &&
    a.get(o, f) !== !0
  )
    try {
      (await t(a, p).ensureConversationHistoryLoaded(f),
        (h = s(a, f, c) ?? l(a, f, p, c) ?? h));
    } catch {}
  return (
    h != null &&
    (await d(a, {
      revealAndFocus: e,
      backgroundAgent: h,
      hostId: p,
      insertPosition: i,
      tabId: r.tabId,
    })) === r.tabId
  );
}
function p() {
  return (p = e(() => {
    (r(), i(), a(), d(), c());
  }))();
}
p();
export { f as restoreBackgroundAgentTabRoute };
//# sourceMappingURL=restoration-287dbdf3efd5.js.map
