import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { a as o, r as s } from "./control-panel-8a714d48e044.js";
import { i as c, r as l } from "./format-number-input-b026fe0339b2.js";
import { n as u, t as d } from "./multivariable-scene-91f13d9a2cdf.js";
import { n as f, r as p, t as m } from "./input-selector-group-c5ed3d8a8382.js";
import { a as h, i as g, n as _, o as v } from "./model-cd6f9ed22dd2.js";
var y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((y = i()),
      n(),
      o(),
      p(),
      c(),
      u(),
      g(),
      (b = a()),
      (x = (e, t) =>
        Math.abs(t - e) >= Math.PI / 2 &&
        [e, t].every((e) => {
          let t = (e / Math.PI) * 4;
          return Math.abs(t - Math.round(t)) < 1e-8;
        })),
      (S = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          o = x(a.lowerBound, a.upperBound) ? Math.PI : 1,
          c = a.lowerBound / o,
          u = a.upperBound / o,
          d = c + (u - c) * a.progress,
          p = Math.max(Math.abs(u - c) / 200, Number.MIN_VALUE),
          h = i.formatNumber(d, {
            maximumFractionDigits: Math.min(
              20,
              Math.max(2, Math.ceil(-Math.log10(p))),
            ),
            useGrouping: !1,
          }),
          g = Math.round(a.progress * 100),
          _ =
            o === Math.PI
              ? i.formatMessage(
                  {
                    id: `learningBlock.lineIntegral.parameterValuePi`,
                    defaultMessage: `{parameter} equals {value} pi; {progress, plural, one {# percent of the path accumulated} other {# percent of the path accumulated}}`,
                  },
                  { parameter: a.parameter, value: h, progress: g },
                )
              : i.formatMessage(
                  {
                    id: `learningBlock.lineIntegral.parameterValueNumber`,
                    defaultMessage: `{parameter} equals {value}; {progress, plural, one {# percent of the path accumulated} other {# percent of the path accumulated}}`,
                  },
                  { parameter: a.parameter, value: h, progress: g },
                );
        return (0, b.jsx)(s, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.lineIntegral.controlsDescription`,
            defaultMessage: `Move the parameter to accumulate the scalar arc-length integral or vector-field work and reveal each signed contribution.`,
          }),
          children: (0, b.jsx)(m, {
            inputs: [
              f(
                `progress`,
                { min: Math.min(c, u), max: Math.max(c, u), step: p },
                a,
                n,
                {
                  ...l(i),
                  ariaLabel: i.formatMessage(
                    {
                      id: `learningBlock.lineIntegral.parameterLabel`,
                      defaultMessage: `Line-integral parameter {parameter}`,
                    },
                    { parameter: a.parameter },
                  ),
                  ariaValueText: _,
                  mapValue: (e) => (e - c) / (u - c),
                  inlineUnit: o === Math.PI,
                  unit: o === Math.PI ? `π` : void 0,
                  value: d,
                  variable: a.parameter,
                  variableFormat: `katex`,
                },
              ),
            ],
          }),
        });
      }),
      (C = ({ content: e, values: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, y.useMemo)(() => h(e), [e]),
          o = (0, y.useMemo)(() => (a ? _(a, t) : null), [a, t]);
        if (!a || !o) return null;
        let s = (e) => {
            let t = Math.abs(e);
            return t === 0
              ? i.formatNumber(0)
              : i.formatNumber(e, {
                  maximumFractionDigits:
                    t < 1e-6
                      ? 3
                      : Math.min(
                          12,
                          Math.max(2, Math.ceil(-Math.log10(t)) + 2),
                        ),
                  notation: t < 1e-6 ? `scientific` : `standard`,
                  useGrouping: !1,
                });
          },
          c = () =>
            i.formatMessage({
              id: `learningBlock.lineIntegral.undefinedValue`,
              defaultMessage: `an undefined value`,
            }),
          l = {
            functionName: a.curve.functionName,
            fieldName: a.fieldName ?? a.curve.functionName,
            parameter: a.curve.parameter,
            lower: s(a.lowerBound),
            upper: s(a.upperBound),
            current: s(o.parameter),
            integrand: o.integrand == null ? c() : s(o.integrand),
            speed: o.speed == null ? c() : s(o.speed),
            value: o.accumulated == null ? c() : s(o.accumulated),
          },
          u =
            a.kind === `scalar-arc-length`
              ? i.formatMessage(
                  {
                    id: `learningBlock.lineIntegral.scalarArcLengthDescription`,
                    defaultMessage: `Scalar arc-length integral along {functionName}({parameter}), from {lower} to {upper}. At {parameter} equal to {current}, the path speed is {speed}, the density times speed is {integrand}, and the shaded curtain has accumulated {value}.`,
                  },
                  l,
                )
              : a.kind === `vector-work`
                ? i.formatMessage(
                    {
                      id: `learningBlock.lineIntegral.vectorWorkDescription`,
                      defaultMessage: `Vector-field work integral along {functionName}({parameter}), from {lower} to {upper}. At {parameter} equal to {current}, the {fieldName} field dotted with the path tangent is {integrand}, and the shaded curtain has accumulated {value}.`,
                    },
                    l,
                  )
                : i.formatMessage(
                    {
                      id: `learningBlock.lineIntegral.visualizationDescription`,
                      defaultMessage: `Three-dimensional line integral along {functionName}({parameter}), from {lower} to {upper}. At {parameter} equal to {current}, the shaded curtain has accumulated {value}.`,
                    },
                    l,
                  );
        return (0, b.jsx)(d, {
          ariaLabel: u,
          presentationMode: n,
          scene: o.scene,
        });
      }));
  }))();
}
w();
export { S as LineIntegralControls, C as LineIntegralVisualization };
//# sourceMappingURL=visualization-6f2d10c5d076.js.map
