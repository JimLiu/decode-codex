import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  GJt as n,
  H7t as r,
  KJt as i,
  eA as a,
  f7t as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./profile-94a95f6ab525.js";
function l() {
  return c.initialize(t?.browserHost);
}
var u;
function d() {
  return (d = e(() => {
    (o(),
      a(),
      i(),
      s(),
      (u = r(n, c.getSnapshot, ({ set: e }) =>
        c.subscribe(() => e(c.getSnapshot())),
      )));
  }))();
}
export { d as n, l as r, u as t };
//# sourceMappingURL=profile-state-4ccfafa3a8a0.js.map
