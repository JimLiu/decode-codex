import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  P$ as n,
  eln as r,
  f7t as i,
  k$ as a,
  m7t as o,
  sfn as s,
  y7t as c,
} from "./app-shared-122c56612a72.js";
import "./app-initial-69cd8dbddec5.js";
import { n as l, t as u } from "./mcp-app-host-styles-c4dc136c9e91.js";
import {
  m as d,
  n as f,
  o as p,
  p as m,
  r as h,
  s as g,
} from "./composer-controls-9c50a390b732.js";
import { n as _, t as v } from "./header-e41814be8cd9.js";
function y() {
  let e = (0, b.c)(7),
    n = o(t),
    r = c(l),
    i;
  e[0] === n.value
    ? (i = e[1])
    : ((i = a(n.value)), (e[0] = n.value), (e[1] = i));
  let s = i;
  if (s == null) return null;
  let u;
  e[2] === s
    ? (u = e[3])
    : ((u = (0, x.jsx)(f, {
        active: !1,
        children: (0, x.jsx)(m, {
          controller: null,
          active: !0,
          header: (0, x.jsx)(v, { conversationId: s, disabled: !0 }),
          statusContent: !1,
          showEmptyState: !1,
          renderComposerSurface: p,
        }),
      })),
      (e[2] = s),
      (e[3] = u));
  let d;
  return (
    e[4] !== r || e[5] !== u
      ? ((d = (0, x.jsx)(`div`, {
          className: `absolute inset-0`,
          style: r,
          inert: !0,
          children: u,
        })),
        (e[4] = r),
        (e[5] = u),
        (e[6] = d))
      : (d = e[6]),
    d
  );
}
var b, x;
function S() {
  return (S = e(() => {
    ((b = s()), i(), u(), n(), h(), g(), _(), d(), (x = r()));
  }))();
}
S();
export { y as OrbitLoadingChrome };
//# sourceMappingURL=loading-chrome-2ed9d867ee70.js.map
