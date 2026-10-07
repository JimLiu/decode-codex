import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  UJt as n,
  Vj as r,
  WJt as i,
  ZA as a,
  jj as o,
  zPt as s,
} from "./app-shared-122c56612a72.js";
import { t as c } from "./command-execution-command-615dea847916.js";
function l(e, t) {
  for (let n = e.length - 1; n >= 0; --n) {
    let r = e[n];
    if (r != null) {
      for (let e of r.items ?? [])
        if (e?.type === `commandExecution` && e.id === t) return u(e);
    }
  }
  return null;
}
function u(e) {
  return {
    id: e.id,
    command: c(e),
    cwd: e.cwd ?? null,
    processId: e.processId,
  };
}
function d() {
  return (d = e(() => {}))();
}
async function f(
  { revealAndFocus: e, descriptor: i, insertPosition: a, scope: s },
  c,
  u,
) {
  if (s.value.routeKind !== `local-thread`) return !1;
  let d = s.value.conversationId,
    f = l(s.get(o, d) ?? [], c);
  return (
    (f ??=
      (await n(s, s.get(r, d)).hydrateBackgroundThreads([d], {
        includeTurns: !0,
      }),
      l(s.get(o, d) ?? [], c))),
    f != null &&
      u({
        scope: s,
        revealAndFocus: e,
        backgroundTerminal: f,
        conversationId: d,
        fallbackTitle: s.get(t).formatMessage({
          id: `codex.localConversation.backgroundTerminalTab.title`,
          defaultMessage: `Background terminal`,
          description: `Title for a background terminal output tab when the command text is unavailable`,
        }),
        insertPosition: a,
        tabId: i.tabId,
      }) === i.tabId
  );
}
function p() {
  return (p = e(() => {
    (i(), a(), s(), d());
  }))();
}
p();
export { f as restoreBackgroundTerminalTabRoute };
//# sourceMappingURL=restoration-63b6f4e5b416.js.map
