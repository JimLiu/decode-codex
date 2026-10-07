import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  R7t as r,
  ZA as i,
  f7t as a,
  xj as o,
} from "./app-shared-122c56612a72.js";
var s;
function c() {
  return (c = e(() => {
    (a(),
      i(),
      n(),
      (s = r(t, ({ get: e, scope: t }) => {
        if (t.value.routeKind !== `local-thread`) return null;
        let n = e(o, t.value.conversationId);
        return n?.turnId == null
          ? null
          : { threadId: t.value.conversationId, turnId: n.turnId };
      })));
  }))();
}
export { s as n, c as t };
//# sourceMappingURL=codex-analytics-attribution-38415e08a301.js.map
