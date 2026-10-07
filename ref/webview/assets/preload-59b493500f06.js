import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Gin as t,
  Ian as n,
  Man as r,
  Win as i,
  aon as a,
  pon as o,
} from "./app-initial-69cd8dbddec5.js";
async function s(e) {
  let { scope: t, descriptor: n, isDisconnected: a } = e;
  if (a() || t.value.routeKind !== `local-thread`) return `deferred`;
  let s = t.value.conversationId,
    c = () => a() || t.get(o) === s;
  return (!c() &&
    i(t, n.tabId) == null &&
    !(await r(n.kind)?.({ ...e, isDisconnected: c }))) ||
    a() ||
    i(t, n.tabId) == null
    ? `deferred`
    : `prepared`;
}
function c() {
  return (c = e(() => {
    (n(), t(), a());
  }))();
}
export { s as n, c as t };
//# sourceMappingURL=preload-59b493500f06.js.map
