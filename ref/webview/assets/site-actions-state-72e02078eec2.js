import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  O5t as t,
  hdt as n,
  vYt as r,
  wdt as i,
} from "./app-shared-122c56612a72.js";
import { rk as a, tk as o } from "./app-initial-69cd8dbddec5.js";
import {
  o as s,
  r as c,
  s as l,
  t as u,
} from "./appgen-access-e71011dbf77a.js";
import { n as d, t as f } from "./appgen-browser-site-12ff954835b0.js";
function p(e, r, i, a) {
  let s = f(e(o, { conversationId: t(r.conversationId), hostId: a }), i);
  if (s == null) return null;
  let { data: d } = e(n, s.projectId);
  return {
    siteUrl: i,
    projectId: s.projectId,
    canManage: u(d),
    isOwnerOnly: d != null && l(c(d.access_policy)),
  };
}
function m() {
  return (m = e(() => {
    (r(), s(), d(), i(), a());
  }))();
}
m();
export { p as getBrowserSiteActionsState };
//# sourceMappingURL=site-actions-state-72e02078eec2.js.map
