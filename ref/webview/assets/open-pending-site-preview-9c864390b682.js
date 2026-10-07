import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  cfn as r,
  f7t as i,
  m7t as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import {
  KPn as s,
  _A as c,
  avn as l,
  ban as u,
  gA as d,
  gan as f,
  iFn as p,
  ivn as m,
  tvn as h,
} from "./app-initial-69cd8dbddec5.js";
import { Ec as g, Tc as _ } from "./app-primary-1a9a7a89414a.js";
function v(e) {
  let n = (0, y.c)(4),
    { pending: r } = e,
    i = a(t),
    o,
    l;
  return (
    n[0] !== r || n[1] !== i
      ? ((o = () => {
          let e = r.url;
          if (e == null) return;
          let t = !1;
          return i.watch((n) => {
            if (
              !(
                t ||
                n.get(g) !== r ||
                (n.value.routeKind === `home` && n.get(h) !== `disabled`) ||
                (n.value.routeKind === `chatgpt-thread` &&
                  n.get(m, n.value.conversationId))
              )
            ) {
              if (
                n.get(s) &&
                n.get(u.activeTab$)?.tabId === `site-preview:${r.projectId}`
              ) {
                ((t = !0), n.set(g, null));
                return;
              }
              ((t = c(n, {
                type: `appgen-app`,
                projectId: r.projectId,
                title: r.title,
                url: e,
              })),
                t && n.set(g, null));
            }
          });
        }),
        (l = [r, i]),
        (n[0] = r),
        (n[1] = i),
        (n[2] = o),
        (n[3] = l))
      : ((o = n[2]), (l = n[3])),
    (0, b.useEffect)(o, l),
    null
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = o()), i(), (b = r()), f(), p(), l(), n(), d(), _());
  }))();
}
x();
export { v as OpenPendingSitePreview };
//# sourceMappingURL=open-pending-site-preview-9c864390b682.js.map
