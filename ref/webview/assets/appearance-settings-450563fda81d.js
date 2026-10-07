import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import {
  GD as i,
  WD as a,
  aO as o,
  cO as s,
  lO as c,
  sO as l,
} from "./app-initial-69cd8dbddec5.js";
import { n as u, o as d } from "./general-settings-11fa5e255445.js";
function f() {
  let e = (0, p.c)(4),
    t = (0, m.useContext)(s),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, h.jsx)(a, { slug: `appearance` })), (e[0] = n))
    : (n = e[0]);
  let r = t?.navigationKey,
    i = t?.targetId != null || t?.targetText != null,
    c;
  return (
    e[1] !== r || e[2] !== i
      ? ((c = (0, h.jsx)(o, {
          title: n,
          children: (0, h.jsx)(u, { defaultAdvancedExpanded: i }, r),
        })),
        (e[1] = r),
        (e[2] = i),
        (e[3] = c))
      : (c = e[3]),
    c
  );
}
var p, m, h;
function g() {
  return (g = e(() => {
    ((p = r()), (m = t()), l(), c(), i(), d(), (h = n()));
  }))();
}
g();
export { f as AppearanceSettings };
//# sourceMappingURL=appearance-settings-450563fda81d.js.map
