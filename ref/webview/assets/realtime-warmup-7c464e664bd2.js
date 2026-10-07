import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Ez as t, wz as n } from "./app-shared-122c56612a72.js";
import {
  D5t as r,
  R5t as i,
  Ren as a,
  W5t as o,
  a$ as s,
  d$ as c,
  zen as l,
} from "./app-initial-69cd8dbddec5.js";
import { n as u, t as d } from "./editor-startup-4c7fdeeb8293.js";
async function f(e, n, r, a) {
  if (r() || l(n)) return;
  let c = e.get(o, n) ?? (await e.query.getOrFetch(i, n)).metadata;
  if (!r() && c.access.can_read && c.deleted_at == null && t(c) === `page`)
    return s({
      scope: e,
      pageId: n,
      requestedScope: d(c.access, `content`),
      speculative: !0,
      onPromote: a,
    });
}
function p() {
  return (p = e(() => {
    (a(), n(), u(), c(), r());
  }))();
}
p();
export { f as acquirePageHoverRealtime };
//# sourceMappingURL=realtime-warmup-7c464e664bd2.js.map
