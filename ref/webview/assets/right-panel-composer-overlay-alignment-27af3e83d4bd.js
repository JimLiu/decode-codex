import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Con as t,
  D$ as n,
  P$ as r,
  W7t as i,
  f7t as a,
  von as o,
} from "./app-shared-122c56612a72.js";
function s(e, n) {
  let r = !0,
    i = null,
    a = t(n, null, () => {
      if (!r) return;
      let { left: t, width: a } = n.getBoundingClientRect();
      (i?.left !== t || i.width !== a) &&
        ((i = { left: t, width: a }), e.set(c, i));
    });
  return () => {
    ((r = !1), a(), e.get(c) === i && e.set(c, null));
  };
}
var c;
function l() {
  return (l = e(() => {
    (o(), a(), r(), (c = i(n, () => null)));
  }))();
}
export { s as n, c as r, l as t };
//# sourceMappingURL=right-panel-composer-overlay-alignment-27af3e83d4bd.js.map
