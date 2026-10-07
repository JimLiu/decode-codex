import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
function r(e) {
  let t = (0, i.c)(3),
    { ariaLabel: n, icon: r } = e,
    o;
  return (
    t[0] !== n || t[1] !== r
      ? ((o = (0, a.jsx)(`span`, {
          role: `img`,
          "aria-label": n,
          className: `flex h-7 w-7 items-center justify-center rounded-md text-codex-description`,
          children: r,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = o))
      : (o = t[2]),
    o
  );
}
var i, a;
function o() {
  return (o = e(() => {
    ((i = n()), (a = t()));
  }))();
}
export { o as n, r as t };
//# sourceMappingURL=card-status-indicator-c2e8133ec4fd.js.map
