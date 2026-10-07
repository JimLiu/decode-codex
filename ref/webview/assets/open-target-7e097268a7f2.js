import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Y1 as t,
  ZA as n,
  Zj as r,
  aRt as i,
  jj as a,
  pFt as o,
  rRt as s,
  tM as c,
} from "./app-shared-122c56612a72.js";
import { $l as l, Ql as u } from "./app-primary-1a9a7a89414a.js";
function d(e, t, n, r) {
  return (
    e
      .get(u, { conversationId: t, hostId: n })
      .find((e) => e.conversationId === r) ?? f(e, t, r)
  );
}
function f(e, n, o) {
  let l = e.get(a, n) ?? [];
  for (let a of l)
    for (let l of a.items) {
      if (
        l.type === `collabAgentToolCall` &&
        l.tool === `spawnAgent` &&
        l.senderThreadId === n &&
        l.receiverThreadIds.includes(o)
      ) {
        let t = l.receiverThreads.find((e) => e.threadId === o)?.thread,
          a = i(t?.source ?? e.get(r, o)),
          u = e.get(c, o);
        if (
          (a?.parentThreadId != null && a.parentThreadId !== n) ||
          (u != null && u !== n)
        )
          continue;
        let d = s(t) ?? a?.agentNickname?.trim();
        if (d == null || d.length === 0) continue;
        return { canInteract: !0, conversationId: o, displayName: d };
      }
      if (
        l.type === `subAgentActivity` &&
        l.kind === `started` &&
        l.agentThreadId === o
      ) {
        let e = t(l.agentPath);
        if (e != null)
          return { canInteract: !1, conversationId: o, displayName: e };
      }
    }
  return null;
}
function p() {
  return (p = e(() => {
    (o(), n(), l());
  }))();
}
export { f as n, p as r, d as t };
//# sourceMappingURL=open-target-7e097268a7f2.js.map
