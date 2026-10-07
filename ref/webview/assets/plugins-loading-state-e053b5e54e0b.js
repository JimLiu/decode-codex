import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  Nin as r,
  Oin as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
function s() {
  let e = (0, c.c)(2),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, l.jsx)(t, { className: `icon-lg text-secondary` })), (e[0] = n))
    : (n = e[0]);
  let i;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, l.jsxs)(`div`, {
          className: `flex h-full min-h-64 flex-1 items-center justify-center`,
          role: `status`,
          children: [
            n,
            (0, l.jsx)(`span`, {
              className: `sr-only`,
              children: (0, l.jsx)(r, {
                id: `settings.teams.plugins.loading`,
                defaultMessage: `Loading Plugins`,
                description: `Status announced while the team plugin browser or a connection view is loading`,
              }),
            }),
          ],
        })),
        (e[1] = i))
      : (i = e[1]),
    i
  );
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = o()), i(), n(), (l = a()));
  }))();
}
export { u as n, s as t };
//# sourceMappingURL=plugins-loading-state-e053b5e54e0b.js.map
