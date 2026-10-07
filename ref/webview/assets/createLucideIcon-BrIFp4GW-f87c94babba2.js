import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t } from "./app-shared-122c56612a72.js";
var n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((n = t()),
      (r = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase()),
      (i = (...e) =>
        e
          .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
          .join(` `)
          .trim()),
      (a = {
        xmlns: `http://www.w3.org/2000/svg`,
        width: 24,
        height: 24,
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: 2,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
      }),
      (o = (0, n.forwardRef)(
        (
          {
            color: e = `currentColor`,
            size: t = 24,
            strokeWidth: r = 2,
            absoluteStrokeWidth: o,
            className: s = ``,
            children: c,
            iconNode: l,
            ...u
          },
          d,
        ) =>
          (0, n.createElement)(
            `svg`,
            {
              ref: d,
              ...a,
              width: t,
              height: t,
              stroke: e,
              strokeWidth: o ? (Number(r) * 24) / Number(t) : r,
              className: i(`lucide`, s),
              ...u,
            },
            [
              ...l.map(([e, t]) => (0, n.createElement)(e, t)),
              ...(Array.isArray(c) ? c : [c]),
            ],
          ),
      )),
      (s = (e, t) => {
        let a = (0, n.forwardRef)(({ className: a, ...s }, c) =>
          (0, n.createElement)(o, {
            ref: c,
            iconNode: t,
            className: i(`lucide-${r(e)}`, a),
            ...s,
          }),
        );
        return ((a.displayName = `${e}`), a);
      }));
  }))();
}
export { c as n, s as t };
//# sourceMappingURL=createLucideIcon-BrIFp4GW-f87c94babba2.js.map
