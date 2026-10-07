import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { a as i, n as a, t as o } from "./control-panel-8a714d48e044.js";
import {
  a as s,
  c,
  n as l,
  r as u,
  s as d,
  t as f,
} from "./constant-acceleration-visualization-4419f836f28b.js";
var p, m, h, g, _;
function v() {
  return (v = e(() => {
    (t(),
      i(),
      d(),
      s(),
      (p = r()),
      (m = (e, t) => {
        let n = c(t),
          r = u(e, n.initialVelocity),
          i = u(e, n.finalVelocity),
          a = u(e, n.time),
          o = u(e, n.displacement);
        return String.raw`\Delta x=\frac{1}{2}((${r}\,\mathrm{m/s})+(${i}\,\mathrm{m/s}))(${a}\,\mathrm{s})\approx${o}\,\mathrm{m}`;
      }),
      (h = ({ values: e }) => {
        let t = n();
        return (0, p.jsx)(o, {
          children: (0, p.jsx)(a, { content: m(t, e), format: `katex` }),
        });
      }),
      (g = f),
      (_ = ({ values: e, presentationMode: t }) =>
        (0, p.jsx)(l, {
          values: e,
          presentationMode: t,
          focus: `averageVelocity`,
        })));
  }))();
}
v();
export {
  h as KinematicsPositionCaption,
  g as KinematicsPositionControls,
  _ as KinematicsPositionVisualization,
};
//# sourceMappingURL=visualization-e8576e1e03f2.js.map
