import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  eln as n,
  f7t as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { i as a, n as o } from "./availability-92d422dc61d1.js";
import { n as s, t as c } from "./setup-dialog-f9a35c0c90ef.js";
function l(e) {
  let n = (0, u.c)(5),
    { accountId: r, team: i, onClose: o } = e,
    s = t(a, r),
    l;
  return (
    n[0] !== r || n[1] !== s || n[2] !== o || n[3] !== i
      ? ((l = s
          ? (0, d.jsx)(c, { accountId: r, team: i, onClose: o, mode: `manage` })
          : null),
        (n[0] = r),
        (n[1] = s),
        (n[2] = o),
        (n[3] = i),
        (n[4] = l))
      : (l = n[4]),
    l
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = i()), r(), o(), s(), (d = n()));
  }))();
}
f();
export { l as AddTeamSpacesDialog };
//# sourceMappingURL=add-dialog-23f7d938560e.js.map
