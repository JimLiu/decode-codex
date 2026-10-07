import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AJt as t,
  EJt as n,
  Hut as r,
  Rut as i,
  Uut as a,
  ZA as o,
  _0 as s,
  g0 as c,
  gZ as l,
  hZ as u,
  l4t as d,
  mZ as f,
  pFt as p,
  sln as m,
  vA as h,
} from "./app-shared-122c56612a72.js";
function g(e, { hostId: t, originatingTurn: n, path: r, threadId: i }) {
  let a = e.value,
    o =
      a.routeKind === `local-thread` && a.conversationId === i
        ? a.conversationId
        : null,
    s =
      o == null
        ? void 0
        : _(e, { conversationId: o, fallback: n, hostId: t, path: r });
  return {
    threadId: o,
    turnId: s?.turnId ?? null,
    inputMessageId: s?.inputMessageId ?? null,
    messageId: s?.messageId ?? null,
  };
}
function _(e, { conversationId: n, fallback: a, hostId: o, path: s }) {
  let l = e.value;
  if (
    l.routeKind !== `local-thread` ||
    l.conversationId !== n ||
    (l.hostId != null && l.hostId !== o)
  )
    return;
  let p = e.get(h, o);
  if (p?.getHostId() !== o) return;
  let g = p.getConversation(l.conversationId);
  if (g == null || g.id !== n) return;
  let _ = r(g),
    v = _;
  if (i(g) == null) {
    if (g.turnHistory?.kind !== `canonical`) return;
    let { history: e } = g.turnHistory,
      t = m(e)?.entries[0],
      n = t == null ? null : e.entitiesByKey[t.value];
    if (n?.turnId == null) return;
    let r = _.findIndex((e) => e.turnId === n.turnId);
    if (r < 0) return;
    v = _.slice(r);
  }
  for (let e = v.length - 1; e >= 0; --e) {
    let n = v[e];
    if (n?.status !== `completed` || n.itemsPagination?.hasLoadedOldest === !1)
      return;
    let r = c(n);
    if (
      ![...r.outputFilePaths, ...r.editedFilePaths].some((e) =>
        d(t(n.params.cwd ?? ``, e), s),
      )
    )
      continue;
    if (n.turnId == null) return;
    let i = a?.turnId === n.turnId ? a : void 0;
    return {
      turnId: n.turnId,
      inputMessageId: f(n) ?? i?.inputMessageId ?? null,
      messageId: u(n) ?? i?.messageId ?? null,
    };
  }
}
function v() {
  return (v = e(() => {
    (p(), o(), a(), l(), s(), n());
  }))();
}
export { v as n, _ as r, g as t };
//# sourceMappingURL=artifact-originating-turn-5e432d9a35ec.js.map
