import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n, eln as r } from "./app-shared-122c56612a72.js";
import { o as i, r as a } from "./multivariable-geometry-1d1450791b70.js";
import { n as o, t as s } from "./multivariable-values-7824504b85e5.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./multivariable-block-745e6f5db685.js";
import { n as f, t as p } from "./type-2a06847ff944.js";
var m, h, g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      s(),
      p(),
      (m = [-1, 0, 1]),
      (h = 0.32),
      (g = (e) => Number(e.toFixed(3))),
      (_ = (e) => o(e, f.parameters)),
      (v = (e) => {
        let { field: t, strength: n } = _(e),
          r = (e, r, a) =>
            t === `source`
              ? i(n * e, n * r, n * a)
              : t === `sink`
                ? i(-n * e, -n * r, -n * a)
                : t === `rotation`
                  ? i(-n * r, n * e, 0)
                  : i(n * e, -n * r, 0),
          a = [];
        for (let e of m)
          for (let n of m)
            for (let o of m) {
              let s = r(e, n, o);
              Math.hypot(s.x, s.y, s.z) < 0.2 ||
                a.push({
                  from: i(e, n, o),
                  to: i(e + s.x * h, n + s.y * h, o + s.z * h),
                  role:
                    t === `rotation`
                      ? `third`
                      : t === `sink`
                        ? `fourth`
                        : `accent`,
                });
            }
        let o = t === `source` ? 3 * n : t === `sink` ? -3 * n : 0,
          s = t === `rotation` ? 2 * n : 0;
        return {
          scene: {
            kind: `three`,
            extent: 1.8,
            arrows: a,
            spheres: [{ radius: 0.24, role: `neutral`, opacity: 0.12 }],
          },
          formula: `\\operatorname{div}\\mathbf F=${g(o)},\\,\\operatorname{curl}\\mathbf F=\\langle0{,}0{,}${g(s)}\\rangle`,
          state: `${t}, divergence=${g(o)}, curl=(0,0,${g(s)})`,
        };
      }));
  }))();
}
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (n(),
      c(),
      y(),
      p(),
      (b = r()),
      (x = t({
        title: {
          id: `learningBlock.vectorFieldCurlDivergence.title`,
          defaultMessage: `Vector field: curl and divergence`,
        },
        description: {
          id: `learningBlock.vectorFieldCurlDivergence.description`,
          defaultMessage: `Compare three-dimensional source, sink, rotational, and saddle vector fields`,
        },
        field: {
          id: `learningBlock.vectorFieldCurlDivergence.field`,
          defaultMessage: `Vector-field type`,
        },
        strength: {
          id: `learningBlock.vectorFieldCurlDivergence.strength`,
          defaultMessage: `Field strength`,
        },
        option_source: {
          id: `learningBlock.vectorFieldCurlDivergence.option.source`,
          defaultMessage: `Source`,
        },
        option_sink: {
          id: `learningBlock.vectorFieldCurlDivergence.option.sink`,
          defaultMessage: `Sink`,
        },
        option_rotation: {
          id: `learningBlock.vectorFieldCurlDivergence.option.rotation`,
          defaultMessage: `Rotation`,
        },
        option_saddle: {
          id: `learningBlock.vectorFieldCurlDivergence.option.saddle`,
          defaultMessage: `Saddle`,
        },
      })),
      (S = {
        title: x.title,
        description: x.description,
        fields: [
          {
            key: `field`,
            label: x.field,
            min: 0,
            max: 3,
            step: 1,
            options: [
              { value: `source`, label: x.option_source },
              { value: `sink`, label: x.option_sink },
              { value: `rotation`, label: x.option_rotation },
              { value: `saddle`, label: x.option_saddle },
            ],
          },
          {
            key: `strength`,
            label: x.strength,
            variable: `k`,
            min: f.parameters.strength.min,
            max: f.parameters.strength.max,
            step: 0.05,
          },
        ],
        analyze: v,
      }),
      (C = (e) => (0, b.jsx)(u, { definition: S, ...e })),
      (w = (e) => (0, b.jsx)(l, { definition: S, ...e })),
      (T = (e) => (0, b.jsx)(d, { definition: S, ...e })));
  }))();
}
E();
export {
  T as VectorFieldCurlDivergenceCaption,
  w as VectorFieldCurlDivergenceControls,
  C as VectorFieldCurlDivergenceVisualization,
};
//# sourceMappingURL=visualization-96eb3b35dcc9.js.map
