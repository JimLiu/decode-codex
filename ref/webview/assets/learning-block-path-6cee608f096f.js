import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
import {
  i as n,
  o as r,
  s as i,
} from "./learning-block-stroke-9948196f3e51.js";
var a, o, s;
function c() {
  return (c = e(() => {
    (n(),
      (a = t()),
      (o = (e) => {
        let [t, ...n] = e;
        return t
          ? n.reduce((e, t) => `${e} L ${t.x} ${t.y}`, `M ${t.x} ${t.y}`)
          : null;
      }),
      (s = ({
        arrowHeadHalfWidth: e,
        arrowHeadLength: t,
        color: n,
        dashArray: s,
        endTangent: c,
        opacity: l,
        path: u,
        points: d,
        strokeWidth: f,
        variant: p = `solidAccent`,
        ...m
      }) => {
        let h = r({
            color: n,
            dashArray: s,
            opacity: l,
            strokeWidth: f,
            variant: p,
          }),
          g = u ?? o(d ?? []);
        if (!g) return null;
        let _ =
            c ??
            (d && d.length >= 2
              ? { from: d[d.length - 2], to: d[d.length - 1] }
              : void 0),
          v = _
            ? i({
                from: _.from,
                to: _.to,
                variant: p,
                arrowHeadLength: t,
                arrowHeadHalfWidth: e,
              })?.arrowHead
            : void 0,
          y = v
            ? `${g} M ${v.left.x} ${v.left.y} L ${v.tip.x} ${v.tip.y} L ${v.right.x} ${v.right.y}`
            : g;
        return (0, a.jsx)(`path`, {
          ...m,
          d: y,
          fill: `none`,
          opacity: h.opacity,
          stroke: h.color,
          strokeDasharray: h.dashArray,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          strokeWidth: h.strokeWidth,
        });
      }));
  }))();
}
export { c as n, s as t };
//# sourceMappingURL=learning-block-path-6cee608f096f.js.map
