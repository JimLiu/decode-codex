import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  c as i,
  o as a,
  r as o,
  t as s,
} from "./multivariable-geometry-1d1450791b70.js";
import { n as c, t as l } from "./multivariable-values-7824504b85e5.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./multivariable-block-745e6f5db685.js";
import { n as m, t as h } from "./type-3e5d3f81a72e.js";
var g, _, v, y, b;
function x() {
  return (x = e(() => {
    (o(),
      l(),
      h(),
      (g = (e) => {
        let t = Number(e.toFixed(3));
        return Object.is(t, -0) ? 0 : t;
      }),
      (_ = (e, t) => {
        let n = g(t);
        return `${e}${n < 0 ? `+` : `-`}${Math.abs(n)}`;
      }),
      (v = (e, t, n) => {
        let r = g(e);
        return `${r < 0 ? `-` : `+`}${Math.abs(r)}(${_(t, n)})`;
      }),
      (y = (e) => c(e, m.parameters)),
      (b = (e) => {
        let { contactX: t, contactY: n } = y(e),
          r = (e, t) => 0.34 * (e * e + t * t),
          o = r(t, n),
          c = (e, r) => o + 0.68 * t * (e - t) + 0.68 * n * (r - n),
          l = i(-1.8, 1.8, 11),
          u = l.map((e) => l.map((t) => a(e, t, r(e, t)))),
          d = [
            a(t - 0.95, n - 0.95, c(t - 0.95, n - 0.95)),
            a(t + 0.95, n - 0.95, c(t + 0.95, n - 0.95)),
            a(t + 0.95, n + 0.95, c(t + 0.95, n + 0.95)),
            a(t - 0.95, n + 0.95, c(t - 0.95, n + 0.95)),
          ],
          f = a(t, n, o);
        return {
          scene: {
            kind: `three`,
            extent: 2.6,
            surfaces: [{ grid: u, role: `secondary`, opacity: 0.15 }],
            patches: [{ corners: d, role: `accent`, opacity: 0.42 }],
            points: [{ point: f, role: `accent`, label: `P` }],
            arrows: [
              {
                from: f,
                to: s(f, a(0.75, 0, 0.51 * t)),
                role: `third`,
                label: `f_x`,
              },
              {
                from: f,
                to: s(f, a(0, 0.75, 0.51 * n)),
                role: `fourth`,
                label: `f_y`,
              },
            ],
          },
          formula: `${g(o)}${v(0.68 * t, `x`, t)}${v(0.68 * n, `y`, n)}`,
          state: `contact=(${g(t)},${g(n)},${g(o)})`,
        };
      }));
  }))();
}
var S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (n(),
      u(),
      x(),
      h(),
      (S = r()),
      (C = t({
        title: {
          id: `learningBlock.tangentPlaneLinearization.title`,
          defaultMessage: `Tangent plane and linearization`,
        },
        description: {
          id: `learningBlock.tangentPlaneLinearization.description`,
          defaultMessage: `A tangent plane remains attached to a changing point on a curved surface`,
        },
        x: {
          id: `learningBlock.tangentPlaneLinearization.x`,
          defaultMessage: `Contact point x`,
        },
        y: {
          id: `learningBlock.tangentPlaneLinearization.y`,
          defaultMessage: `Contact point y`,
        },
      })),
      (w = {
        title: C.title,
        description: C.description,
        fields: [
          {
            key: `contactX`,
            label: C.x,
            variable: `x_0`,
            min: m.parameters.contactX.min,
            max: m.parameters.contactX.max,
            step: 0.05,
          },
          {
            key: `contactY`,
            label: C.y,
            variable: `y_0`,
            min: m.parameters.contactY.min,
            max: m.parameters.contactY.max,
            step: 0.05,
          },
        ],
        analyze: b,
      }),
      (T = (e) => (0, S.jsx)(f, { definition: w, ...e })),
      (E = (e) => (0, S.jsx)(d, { definition: w, ...e })),
      (D = (e) =>
        (0, S.jsx)(p, {
          captionClassName: `text-base leading-6`,
          definition: w,
          ...e,
        })));
  }))();
}
O();
export {
  D as TangentPlaneLinearizationCaption,
  E as TangentPlaneLinearizationControls,
  T as TangentPlaneLinearizationVisualization,
};
//# sourceMappingURL=visualization-ce0b63d3aa91.js.map
