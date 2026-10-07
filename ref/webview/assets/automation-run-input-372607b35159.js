import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  O5t as t,
  ZA as n,
  hj as r,
  vYt as i,
  xj as a,
  yj as o,
} from "./app-shared-122c56612a72.js";
import { CE as s, bE as c, xE as l } from "./app-initial-69cd8dbddec5.js";
function u(e, n) {
  if (n.id == null) return null;
  let i = n.kind === `heartbeat` ? n.targetThreadId : null,
    s = i == null ? null : t(i);
  return {
    id: n.id,
    collaborationMode: s == null ? null : (e.get(r, s) ?? null),
    permissions: s == null ? null : c(e.get(a, s), e.get(o, s), e.get(l)?.[s]),
  };
}
function d() {
  return (d = e(() => {
    (i(), n(), s());
  }))();
}
export { d as n, u as t };
//# sourceMappingURL=automation-run-input-372607b35159.js.map
