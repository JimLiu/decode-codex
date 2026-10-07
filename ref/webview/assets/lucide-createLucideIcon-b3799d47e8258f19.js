import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t } from "./app-shared-122c56612a72.js";
var n, r;
function i() {
  return (i = e(() => {
    ((n = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase()),
      (r = (...e) =>
        e
          .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
          .join(` `)
          .trim()));
  }))();
}
var a;
function o() {
  return (o = e(() => {
    a = {
      xmlns: `http://www.w3.org/2000/svg`,
      width: 24,
      height: 24,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: 2,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
    };
  }))();
}
var s, c;
function l() {
  return (l = e(() => {
    ((s = t()),
      o(),
      i(),
      (c = (0, s.forwardRef)(
        (
          {
            color: e = `currentColor`,
            size: t = 24,
            strokeWidth: n = 2,
            absoluteStrokeWidth: i,
            className: o = ``,
            children: c,
            iconNode: l,
            ...u
          },
          d,
        ) =>
          (0, s.createElement)(
            `svg`,
            {
              ref: d,
              ...a,
              width: t,
              height: t,
              stroke: e,
              strokeWidth: i ? (Number(n) * 24) / Number(t) : n,
              className: r(`lucide`, o),
              ...u,
            },
            [
              ...l.map(([e, t]) => (0, s.createElement)(e, t)),
              ...(Array.isArray(c) ? c : [c]),
            ],
          ),
      )));
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = t()),
      i(),
      l(),
      (d = (e, t) => {
        let i = (0, u.forwardRef)(({ className: i, ...a }, o) =>
          (0, u.createElement)(c, {
            ref: o,
            iconNode: t,
            className: r(`lucide-${n(e)}`, i),
            ...a,
          }),
        );
        return ((i.displayName = `${e}`), i);
      }));
  }))();
}
export { f as n, d as t };
//# sourceMappingURL=lucide-createLucideIcon-b3799d47e8258f19.js.map
