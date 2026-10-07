import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dqt as t,
  GJt as n,
  KJt as r,
  KNt as i,
  R5t as a,
  Y5t as o,
  eln as s,
  f7t as c,
  m7t as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import { E3 as d, T3 as f } from "./app-initial-69cd8dbddec5.js";
function p(e) {
  let r = (0, m.c)(6),
    { children: i, teamId: o } = e,
    s = l(n),
    c = `/settings/teams/${encodeURIComponent(o)}`,
    u;
  r[0] === s
    ? (u = r[1])
    : ((u = (e) => {
        !e.defaultPrevented &&
          e.button === 0 &&
          !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) &&
          d(s, t);
      }),
      (r[0] = s),
      (r[1] = u));
  let f;
  return (
    r[2] !== i || r[3] !== c || r[4] !== u
      ? ((f = (0, h.jsx)(a, {
          className: `-mx-1 -my-0.5 inline-flex min-w-0 cursor-interaction items-center gap-1.5 rounded-sm px-1 py-0.5 text-inherit! no-underline select-none hover:bg-primary-ghost-hover hover:text-default! focus:outline-none! focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
          to: c,
          onClick: u,
          children: i,
        })),
        (r[2] = i),
        (r[3] = c),
        (r[4] = u),
        (r[5] = f))
      : (f = r[5]),
    f
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = u()), c(), o(), r(), f(), i(), (h = s()));
  }))();
}
export { g as n, p as t };
//# sourceMappingURL=team-settings-link-dfee1de90861.js.map
