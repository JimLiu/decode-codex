import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, t as a } from "./multivariable-values-7824504b85e5.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./multivariable-block-745e6f5db685.js";
import { n as u, t as d } from "./type-f72a37ec91c5.js";
var f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      d(),
      (f = (e) => Number(e.toFixed(3))),
      (p = 1.25),
      (m = -0.65),
      (h = (e) => i(e, u.parameters)),
      (g = (e) => {
        let { scale: t, shear: n } = h(e),
          r = (e, t) => ({ x: -2.5 + e * p, y: m + t * p }),
          i = (e, r) => ({ x: 0.15 + p * (t * e + n * r), y: m + r * p }),
          a = [];
        for (let e of [0, 0.25, 0.5, 0.75, 1])
          (a.push(
            { from: r(e, 0), to: r(e, 1), role: `third`, opacity: 0.6 },
            { from: r(0, e), to: r(1, e), role: `third`, opacity: 0.6 },
          ),
            a.push(
              { from: i(e, 0), to: i(e, 1), role: `secondary`, opacity: 0.8 },
              { from: i(0, e), to: i(1, e), role: `secondary`, opacity: 0.8 },
            ));
        let o = [r(0.25, 0.25), r(0.5, 0.25), r(0.5, 0.5), r(0.25, 0.5)],
          s = [i(0.25, 0.25), i(0.5, 0.25), i(0.5, 0.5), i(0.25, 0.5)];
        return {
          scene: {
            kind: `plane`,
            bounds: { xMin: -3, xMax: 4.05, yMin: -1.15, yMax: 1.1 },
            polygons: [
              {
                points: [r(0, 0), r(1, 0), r(1, 1), r(0, 1)],
                role: `third`,
                opacity: 0.1,
              },
              {
                points: [i(0, 0), i(1, 0), i(1, 1), i(0, 1)],
                role: `secondary`,
                opacity: 0.14,
              },
              { points: o, role: `accent`, opacity: 0.5 },
              { points: s, role: `accent`, opacity: 0.68 },
            ],
            segments: a,
          },
          formula: `J=\\begin{pmatrix}${f(t)}&${f(n)}\\\\0&1\\end{pmatrix},\\!{|\\det J|=${f(t)}}`,
          state: `scale=${f(t)}, shear=${f(n)}, area factor=${f(t)}`,
        };
      }));
  }))();
}
var v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (n(),
      o(),
      _(),
      d(),
      (v = r()),
      (y = t({
        title: {
          id: `learningBlock.jacobianGridTransformation.title`,
          defaultMessage: `Jacobian grid transformation`,
        },
        description: {
          id: `learningBlock.jacobianGridTransformation.description`,
          defaultMessage: `A unit-square grid and its transformed parallelogram compare corresponding highlighted cells`,
        },
        scale: {
          id: `learningBlock.jacobianGridTransformation.scale`,
          defaultMessage: `Horizontal scale`,
        },
        shear: {
          id: `learningBlock.jacobianGridTransformation.shear`,
          defaultMessage: `Horizontal shear`,
        },
      })),
      (b = {
        title: y.title,
        description: y.description,
        fields: [
          {
            key: `scale`,
            label: y.scale,
            variable: `a`,
            min: u.parameters.scale.min,
            max: u.parameters.scale.max,
            step: 0.1,
          },
          {
            key: `shear`,
            label: y.shear,
            variable: `b`,
            min: u.parameters.shear.min,
            max: u.parameters.shear.max,
            step: 0.05,
          },
        ],
        analyze: g,
      }),
      (x = (e) => (0, v.jsx)(c, { definition: b, ...e })),
      (S = (e) => (0, v.jsx)(s, { definition: b, ...e })),
      (C = (e) => (0, v.jsx)(l, { definition: b, ...e })));
  }))();
}
w();
export {
  C as JacobianGridTransformationCaption,
  S as JacobianGridTransformationControls,
  x as JacobianGridTransformationVisualization,
};
//# sourceMappingURL=visualization-7fd9f8901d12.js.map
