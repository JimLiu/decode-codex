import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Hcn as t, Ucn as n, eln as r } from "./app-shared-122c56612a72.js";
import { nB as i } from "./app-initial-69cd8dbddec5.js";
function a({ viewportRef: e, label: n, children: r, className: i }) {
  return (0, o.jsx)(`section`, {
    ref: e,
    "aria-label": n,
    tabIndex: 0,
    className: t(
      `tortilla-carousel-viewport flex min-w-0 gap-4 overflow-x-auto overscroll-x-contain pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden`,
      i,
    ),
    children: r,
  });
}
var o;
function s() {
  return (s = e(() => {
    (n(), (o = r()), i());
  }))();
}
export { s as n, a as t };
//# sourceMappingURL=base-carousel-b4b1c32fa90a.js.map
