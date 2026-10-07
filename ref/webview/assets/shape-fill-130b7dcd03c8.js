import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
var n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((n = t()),
      (r = `var(--icon-accent)`),
      (i = 6),
      (a = 1),
      (o = 15),
      (s = 30),
      (c = (e) => (e.pattern === `solid` ? (e.color ?? r) : `url(#${e.id})`)),
      (l = (e) => {
        if (e.pattern === `solid`) return null;
        let t = e.color ?? r;
        return e.pattern === `dotted`
          ? (0, n.jsx)(`pattern`, {
              id: e.id,
              width: i,
              height: i,
              patternUnits: `userSpaceOnUse`,
              children: (0, n.jsx)(`circle`, { cx: a, cy: a, r: a, fill: t }),
            })
          : (0, n.jsx)(`pattern`, {
              id: e.id,
              width: o,
              height: o,
              patternUnits: `userSpaceOnUse`,
              patternTransform: `rotate(${s})`,
              children: (0, n.jsx)(`line`, {
                x1: `0`,
                y1: `0`,
                x2: `0`,
                y2: o,
                stroke: t,
                strokeWidth: `1`,
              }),
            });
      }));
  }))();
}
export { c as n, u as r, l as t };
//# sourceMappingURL=shape-fill-130b7dcd03c8.js.map
