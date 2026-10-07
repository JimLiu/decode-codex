import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BD as t,
  ED as n,
  GJt as r,
  KJt as i,
  P7t as a,
  f7t as o,
  pz as s,
  rz as c,
} from "./app-shared-122c56612a72.js";
import { _st as l, dst as u } from "./app-initial-69cd8dbddec5.js";
function d(e, t) {
  return (
    e.backing_type === `drive` && !e.deleted_at && e.can_edit === !0 && t.drive
  );
}
var f, p;
function m() {
  return (m = e(() => {
    (o(),
      u(),
      c(),
      i(),
      n(),
      (f = a(r, (e, { get: n }) => n(t, e) && n(s))),
      (p = a(r, (e, { get: t }) => {
        if (!t(f, e)) return { drive: !1, loading: !1, error: !1 };
        let n = t(l);
        return {
          drive: n === `available`,
          loading: n === `loading`,
          error: n === `error`,
        };
      })));
  }))();
}
export { f as i, m as n, p as r, d as t };
//# sourceMappingURL=availability-92d422dc61d1.js.map
