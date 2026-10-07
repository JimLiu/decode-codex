import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Lbt as n,
  V5t as r,
  X5t as i,
  Y5t as a,
  eln as o,
  n7t as s,
  s7t as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import {
  $9 as u,
  Q9 as d,
  Z9 as f,
  eet as p,
  tet as m,
} from "./app-initial-69cd8dbddec5.js";
import { n as h, t as g } from "./appgen-site-detail-layout-6fb37ad74e4a.js";
function _() {
  let e = (0, b.c)(4),
    { pathname: n } = s(),
    { projectId: r } = c();
  if (r == null) {
    let n;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, x.jsx)(t, { replace: !0, to: `/sites` })), (e[0] = n))
        : (n = e[0]),
      n
    );
  }
  let a = `analytics`;
  i(`/sites/:projectId/settings`, n) == null
    ? i(`/sites/:projectId/automations`, n) == null
      ? i(`/sites/:projectId/database`, n) != null && (a = `database`)
      : (a = `automations`)
    : (a = `settings`);
  let o;
  return (
    e[1] !== r || e[2] !== a
      ? ((o = (0, x.jsx)(g, {
          prefetchTab: y,
          projectId: r,
          selectedTab: a,
          children: v,
        })),
        (e[1] = r),
        (e[2] = a),
        (e[3] = o))
      : (o = e[3]),
    o
  );
}
function v() {
  return (0, x.jsx)(r, {});
}
function y(e) {
  switch (e) {
    case `analytics`:
      return f.prefetch();
    case `database`:
      return u.prefetch();
    case `automations`:
      return d.prefetch();
    case `settings`:
      return p.prefetch();
  }
}
var b, x;
function S() {
  return (S = e(() => {
    ((b = l()), a(), m(), n(), h(), (x = o()));
  }))();
}
S();
export { _ as AppgenSiteDetailRoute };
//# sourceMappingURL=appgen-site-detail-route-523825b757bf.js.map
