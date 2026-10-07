import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  L7t as n,
  P$ as r,
  R7t as i,
  f7t as a,
} from "./app-shared-122c56612a72.js";
import {
  Ain as o,
  Cin as s,
  OFn as c,
  ban as l,
  gan as u,
  wFn as d,
} from "./app-initial-69cd8dbddec5.js";
function f(e, t) {
  let n = Symbol();
  return (
    e.set(p, t, n),
    () => {
      e.get(p, t) === n && e.set(p, t, null);
    }
  );
}
var p, m;
function h() {
  return (h = e(() => {
    (a(),
      u(),
      r(),
      d(),
      s(),
      (p = n(t, (e) => null)),
      (m = i(t, ({ get: e }) => {
        if (e(o) === `content`) {
          let t = e(l.activeTab$)?.tabId;
          return t != null && e(p, t) != null;
        }
        return !e(c) && e(p, null) != null;
      })));
  }))();
}
export { f as n, m as r, h as t };
//# sourceMappingURL=selection-composer-visibility-7e892b5baea0.js.map
