import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  Fy as n,
  IE as r,
  Ny as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let n = (0, c.c)(3),
    { children: r } = e,
    a;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, l.jsx)(t, { className: `icon-xs shrink-0 text-secondary` })),
      (n[0] = a))
    : (a = n[0]);
  let o;
  return (
    n[1] === r
      ? (o = n[2])
      : ((o = (0, l.jsx)(`div`, {
          role: `status`,
          children: (0, l.jsx)(i, {
            label: (0, l.jsxs)(`span`, {
              className: `flex items-center gap-2 font-normal text-secondary`,
              children: [
                a,
                (0, l.jsx)(`span`, { className: `text-balance`, children: r }),
              ],
            }),
            control: null,
          }),
        })),
        (n[1] = r),
        (n[2] = o)),
    o
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = o()), r(), n(), (l = a()));
  }))();
}
export { u as n, s as t };
//# sourceMappingURL=settings-loading-row-6008cab4f8c4.js.map
