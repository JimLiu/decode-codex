import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  EA as n,
  UJt as r,
  Vj as i,
  W1t as a,
  WJt as o,
  ZA as s,
  hEt as c,
  jj as l,
  l0t as u,
  mEt as d,
  vYt as f,
  zPt as p,
} from "./app-shared-122c56612a72.js";
import { Ggn as m, qgn as h } from "./app-initial-69cd8dbddec5.js";
import {
  n as g,
  t as _,
} from "./local-conversation-plan-model-3dd85f53c244.js";
async function v(
  { revealAndFocus: e, descriptor: a, insertPosition: o, scope: s },
  d,
  f,
) {
  if (s.value.routeKind !== `local-thread`) return !1;
  let p = s.value.conversationId,
    m = s.get(n, p),
    g = _(m ?? s.get(l, p) ?? [], d);
  if (
    (s.get(i, p) !== `durable` &&
      g == null &&
      m == null &&
      (await r(s, s.get(i, p)).ensureConversationHistoryLoaded(p),
      (m = s.get(n, p)),
      (g = _(m ?? s.get(l, p) ?? [], d))),
    g == null)
  )
    return !1;
  let v = s.get(h);
  return (
    f(
      s,
      {
        content: g.content,
        conversationId: p,
        cwd: v == null ? null : u(v),
        hideCodeBlocks: s.get(c),
        key: g.key,
        planKey: g.key,
        title: s.get(t).formatMessage({
          id: `localConversation.planSummary.title`,
          defaultMessage: `Plan`,
          description: `Title for the plan summary card header`,
        }),
      },
      { revealAndFocus: e, insertPosition: o, tabId: a.tabId },
    ) === a.tabId
  );
}
function y() {
  return (y = e(() => {
    (f(), a(), o(), s(), p(), m(), d(), g());
  }))();
}
y();
export { v as restorePlanTabRoute };
//# sourceMappingURL=restoration-6ea607762dc3.js.map
