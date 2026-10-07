import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  ADt as n,
  GJt as r,
  KJt as i,
  P7t as a,
  QMt as o,
  f7t as s,
  ikt as c,
  kDt as l,
  mkt as u,
} from "./app-shared-122c56612a72.js";
var d;
function f() {
  return (f = e(() => {
    (s(),
      u(),
      n(),
      i(),
      o(),
      (d = a(r, (e, { get: n }) => {
        if (!n(t, `105093358`)) return null;
        if (n(c) !== e) return `unavailable`;
        let { data: r, isPending: i, isError: a } = n(l, e);
        return i
          ? `loading`
          : a || r?.permissions == null
            ? `unavailable`
            : r.permissions.includes(`*`) ||
                r.permissions.includes(`chatgpt.workspace.team.create`)
              ? null
              : `denied`;
      })));
  }))();
}
export { d as n, f as t };
//# sourceMappingURL=team-creation-policy-baad9842552f.js.map
