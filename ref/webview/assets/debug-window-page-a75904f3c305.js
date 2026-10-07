import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Ckt as n,
  S4t as r,
  Y5t as i,
  cfn as a,
  eln as o,
  rdn as s,
  sfn as c,
  tdn as l,
  vYt as u,
} from "./app-shared-122c56612a72.js";
import { n as d, t as f } from "./panel-e840fb082c73.js";
function p() {
  let e = (0, h.c)(7),
    [i, a] = (0, g.useState)(null),
    o;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = []), (e[0] = o))
    : (o = e[0]);
  let [c, l] = (0, g.useState)(o),
    u;
  (e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (e) => {
        let { conversationId: t } = e;
        a(t);
      }),
      (e[1] = u))
    : (u = e[1]),
    s(`debug-window-origin-conversation-changed`, u));
  let d;
  if (
    (e[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((d = (e) => {
          let { events: t } = e;
          l(t);
        }),
        (e[2] = d))
      : (d = e[2]),
    s(`debug-window-client-analytics-history-changed`, d),
    !r.allowDebugMenu(n()))
  ) {
    let n;
    return (
      e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, _.jsx)(t, { to: `/`, replace: !0 })), (e[3] = n))
        : (n = e[3]),
      n
    );
  }
  let p;
  return (
    e[4] !== c || e[5] !== i
      ? ((p = (0, _.jsx)(_.Fragment, {
          children: (0, _.jsx)(`main`, {
            className: `h-dvh w-full overflow-hidden bg-surface text-default`,
            children: (0, _.jsx)(f, {
              clientAnalyticsHistory: c,
              conversationIdOverride: i,
              onClose: m,
              showHeader: !1,
              detached: !0,
            }),
          }),
        })),
        (e[4] = c),
        (e[5] = i),
        (e[6] = p))
      : (p = e[6]),
    p
  );
}
function m() {
  return window.close();
}
var h, g, _;
function v() {
  return (v = e(() => {
    ((h = c()), u(), (g = a()), i(), l(), d(), (_ = o()));
  }))();
}
v();
export { p as DebugWindowPage };
//# sourceMappingURL=debug-window-page-a75904f3c305.js.map
