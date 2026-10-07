import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./multivariable-block-745e6f5db685.js";
import { n as c, r as l, t as u } from "./model-c7ef6fcdd27a.js";
var d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      i(),
      l(),
      (d = r()),
      (f = t({
        title: {
          id: `learningBlock.lineIntegralWork.title`,
          defaultMessage: `Line integral and work`,
        },
        description: {
          id: `learningBlock.lineIntegralWork.description`,
          defaultMessage: `Follow an oriented path through a rotational vector field and accumulate tangential work`,
        },
        progress: {
          id: `learningBlock.lineIntegralWork.progress`,
          defaultMessage: `Path progress`,
        },
      })),
      (p = {
        title: f.title,
        description: f.description,
        fields: [
          {
            key: `progress`,
            label: f.progress,
            variable: `t`,
            min: u.min,
            max: u.max,
            step: 0.02,
          },
        ],
        analyze: c,
      }),
      (m = (e) => (0, d.jsx)(o, { definition: p, ...e })),
      (h = (e) => (0, d.jsx)(a, { definition: p, ...e })),
      (g = (e) => (0, d.jsx)(s, { definition: p, ...e })));
  }))();
}
_();
export {
  g as LineIntegralWorkCaption,
  h as LineIntegralWorkControls,
  m as LineIntegralWorkVisualization,
};
//# sourceMappingURL=visualization-de1d9032ec6f.js.map
