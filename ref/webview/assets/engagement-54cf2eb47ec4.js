import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  ZRt as n,
  nMt as r,
  oMt as i,
} from "./app-shared-122c56612a72.js";
import {
  Akn as a,
  Wxn as o,
  mAn as s,
  ngn as c,
  pAn as l,
  tgn as u,
} from "./app-initial-69cd8dbddec5.js";
import { f as d, r as f } from "./chatgpt_engagement-c4bdc2e975a1.js";
function p(e, n) {
  try {
    t(e, f, {
      ...n,
      conversationId:
        n.conversationId == null
          ? void 0
          : (e.get(a, n.conversationId) ?? void 0),
      turnOrdinal: m(e, n.conversationId, n.assistantMessageId ?? n.messageId),
    });
  } catch {}
}
function m(e, t, n) {
  if (t == null || n == null) return;
  let i = 0,
    a = !1;
  for (let o of e.get(u, t) ?? [])
    if (
      (s(o) && (a = !1),
      o.author.role === `assistant` && !a && ((i += 1), (a = !0)),
      o.id === n)
    )
      return i > 0 ? r(i) : void 0;
}
function h() {
  return (h = e(() => {
    (d(), i(), n(), c(), o(), l());
  }))();
}
export { h as n, p as r, m as t };
//# sourceMappingURL=engagement-54cf2eb47ec4.js.map
