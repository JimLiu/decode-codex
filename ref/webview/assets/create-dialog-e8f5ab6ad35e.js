import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
import {
  IPn as r,
  LPn as i,
  QN as a,
  ZN as o,
} from "./app-initial-69cd8dbddec5.js";
import { n as s, t as c } from "./automations-page-d52bf0983109.js";
function l(e) {
  let t = (0, u.c)(3),
    { onDismiss: n } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { pathname: r(), routeTemplate: r(), routeKind: `other` }),
      (t[0] = i))
    : (i = t[0]);
  let a;
  return (
    t[1] === n
      ? (a = t[2])
      : ((a = (0, d.jsx)(o, {
          route: i,
          children: (0, d.jsx)(c, {
            presentation: `create-dialog`,
            onDismiss: n,
          }),
        })),
        (t[1] = n),
        (t[2] = a)),
    a
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = n()), i(), s(), a(), (d = t()));
  }))();
}
f();
export { l as ScheduledTaskCreateDialog };
//# sourceMappingURL=create-dialog-e8f5ab6ad35e.js.map
