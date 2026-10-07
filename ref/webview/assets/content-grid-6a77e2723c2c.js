import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t, sfn as n } from "./app-shared-122c56612a72.js";
function r(e) {
  let t = (0, i.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, a.jsx)(`div`, {
          className: `grid grid-cols-1 gap-3 @md:grid-cols-2 @2xl:grid-cols-3`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var i, a;
function o() {
  return (o = e(() => {
    ((i = n()), (a = t()));
  }))();
}
export { o as n, r as t };
//# sourceMappingURL=content-grid-6a77e2723c2c.js.map
