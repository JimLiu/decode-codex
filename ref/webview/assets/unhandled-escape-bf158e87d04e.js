import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { R9t as t, W9t as n } from "./app-shared-122c56612a72.js";
function r(e) {
  return i.has(e);
}
var i, a;
function o() {
  return (o = e(() => {
    (n(),
      (i = new WeakSet()),
      (a = new t({
        props: {
          handleKeyDown: (e, t) => (
            t.key === `Escape` && !t.defaultPrevented && i.add(t),
            !1
          ),
        },
      })));
  }))();
}
export { r as n, a as r, o as t };
//# sourceMappingURL=unhandled-escape-bf158e87d04e.js.map
