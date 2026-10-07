import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Al as t,
  Cst as n,
  LE as r,
  Nin as i,
  Oin as a,
  RE as o,
  Sst as s,
  eln as c,
  kl as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import {
  $Y as d,
  QY as f,
  ZY as p,
  eX as m,
  nX as h,
  tX as g,
} from "./app-initial-69cd8dbddec5.js";
function _(e) {
  let t = (0, y.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, b.jsx)(p, { ...e, renderPagination: v })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function v(e) {
  let { isExpanded: t, isLoadingMore: n, onToggle: a } = e;
  return (0, b.jsxs)(d, {
    tone: `tertiary`,
    disabled: n,
    "aria-busy": n,
    onClick: a,
    children: [
      (0, b.jsx)(g, {
        variant: `custom`,
        children: (0, b.jsx)(r, { asset: t ? l : s }),
      }),
      (0, b.jsx)(m, {
        children: t
          ? (0, b.jsx)(i, {
              id: `codex.dynamicIsle.showLess`,
              defaultMessage: `Show less`,
              description: `Restore the initial page of items in a Dynamic Isle section`,
            })
          : (0, b.jsx)(i, {
              id: `codex.dynamicIsle.showMore`,
              defaultMessage: `Show more`,
              description: `Show the next page of items in a Dynamic Isle section`,
            }),
      }),
    ],
  });
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = u()), n(), t(), a(), o(), f(), h(), (b = c()));
  }))();
}
export { x as n, _ as t };
//# sourceMappingURL=dynamic-isle-list-498714ad96f9.js.map
