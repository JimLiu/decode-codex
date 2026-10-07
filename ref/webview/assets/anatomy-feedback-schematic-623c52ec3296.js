import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
import { i as n, r } from "./learning-block-stroke-9948196f3e51.js";
import { n as i, t as a } from "./learning-block-path-6cee608f096f.js";
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (i(),
      n(),
      (o = t()),
      (s = `var(--text-tertiary)`),
      (c = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (l = `M195 78 C174 82 160 94 157 119 L145 190 M225 78 C246 82 260 94 263 119 L275 190 M180 91 C173 129 173 174 181 216 L179 326 M240 91 C247 129 247 174 239 216 L241 326 M181 216 C190 226 199 230 210 230 C221 230 230 226 239 216 M210 230 L201 326 M210 230 L219 326`),
      (u = ({ children: e, outlineColor: t = s, surfaceColor: n = c }) =>
        (0, o.jsxs)(`g`, {
          "data-anatomy-body": `endocrine`,
          children: [
            (0, o.jsx)(`circle`, {
              cx: 210,
              cy: 44,
              r: 27,
              fill: n,
              stroke: t,
              strokeWidth: 2.5,
            }),
            (0, o.jsx)(`path`, {
              d: l,
              fill: `none`,
              stroke: t,
              strokeWidth: 2.5,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            e,
          ],
        })),
      (d = ({
        capOrientation: e = `vertical`,
        color: t,
        endTangent: n,
        opacity: i,
        path: s,
        strokeWidth: c = 3,
        target: l,
      }) => {
        let u =
            e === `vertical` ? { x: l.x, y: l.y - 8 } : { x: l.x - 8, y: l.y },
          d =
            e === `vertical` ? { x: l.x, y: l.y + 8 } : { x: l.x + 8, y: l.y };
        return (0, o.jsxs)(`g`, {
          opacity: i,
          "data-negative-feedback-path": !0,
          children: [
            (0, o.jsx)(a, {
              path: s,
              endTangent: n,
              variant: `guideDashed`,
              color: t,
              strokeWidth: c,
            }),
            (0, o.jsx)(r, {
              from: u,
              to: d,
              variant: `solidAccent`,
              color: t,
              strokeWidth: c,
            }),
          ],
        });
      }));
  }))();
}
export { d as n, f as r, u as t };
//# sourceMappingURL=anatomy-feedback-schematic-623c52ec3296.js.map
