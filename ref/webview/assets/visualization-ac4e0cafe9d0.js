import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { n as p, t as m } from "./multivariable-scene-91f13d9a2cdf.js";
import { n as h, r as g, t as _ } from "./input-selector-group-c5ed3d8a8382.js";
import {
  a as v,
  l as y,
  n as b,
  o as x,
  r as S,
  s as C,
  u as w,
} from "./model-2139461cc43f.js";
var T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    ((T = a()),
      r(),
      s(),
      g(),
      d(),
      p(),
      C(),
      (E = o()),
      (D = t({
        visualizationDescription: {
          id: `learningBlock.parametrizedLine3D.visualizationDescription`,
          defaultMessage: `Three-dimensional curve {functionName} with {parameter} equal to {value} pi and selected point ({x}, {y}, {z}). The highlighted curve shows the portion traced as {parameter} increases.`,
        },
        scalarVisualizationDescription: {
          id: `learningBlock.parametrizedLine3D.scalarVisualizationDescription`,
          defaultMessage: `Three-dimensional curve {functionName} with {parameter} equal to {value} and selected point ({x}, {y}, {z}). The highlighted curve shows the portion traced as {parameter} increases.`,
        },
        undefinedPointDescription: {
          id: `learningBlock.parametrizedLine3D.undefinedPointDescription`,
          defaultMessage: `Three-dimensional curve {functionName} with {parameter} equal to {value} pi. The curve is undefined at the selected parameter.`,
        },
        undefinedScalarPointDescription: {
          id: `learningBlock.parametrizedLine3D.undefinedScalarPointDescription`,
          defaultMessage: `Three-dimensional curve {functionName} with {parameter} equal to {value}. The curve is undefined at the selected parameter.`,
        },
      })),
      (O = (e, t) => {
        let n = t.match(/^([a-z])_\{?(\d+)\}?$/i);
        return n
          ? e.formatMessage(
              {
                id: `learningBlock.parametrizedLine3D.indexedParameter`,
                defaultMessage: `{name} subscript {index}`,
              },
              { name: n[1], index: n[2] },
            )
          : t.startsWith(`\\`)
            ? e.formatMessage(
                {
                  id: `learningBlock.parametrizedLine3D.greekParameter`,
                  defaultMessage: `{name, select, vartheta {theta} varphi {phi} varepsilon {epsilon} varrho {rho} varsigma {sigma} other {{name}}}`,
                },
                { name: t.slice(1) },
              )
            : t;
      }),
      (k = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = w(e),
          o = v(a, a.t),
          s = a.usesTrigonometry ? Math.PI : 1,
          c = a.t / s;
        return (0, E.jsx)(l, {
          screenReaderContent: a.usesTrigonometry
            ? (0, E.jsx)(n, {
                id: `learningBlock.parametrizedLine3D.controlsDescription`,
                defaultMessage: `Adjust the parameter from negative four pi to positive four pi to trace the three-dimensional curve.`,
              })
            : (0, E.jsx)(n, {
                id: `learningBlock.parametrizedLine3D.scalarControlsDescription`,
                defaultMessage: `Adjust the parameter from negative five to positive five to trace the three-dimensional curve.`,
              }),
          children: (0, E.jsx)(_, {
            inputs: [
              h(
                `t`,
                { min: o.min / s, max: o.max / s, step: b.sliderStep },
                a,
                t,
                {
                  ...f(r),
                  ariaLabel: r.formatMessage(
                    {
                      id: `learningBlock.parametrizedLine3D.parameterLabel`,
                      defaultMessage: `Curve parameter {parameter}`,
                    },
                    { parameter: O(r, a.parameter) },
                  ),
                  ariaValueText: a.usesTrigonometry
                    ? r.formatMessage(
                        {
                          id: `learningBlock.parametrizedLine3D.parameterValue`,
                          defaultMessage: `{coefficient} pi`,
                        },
                        {
                          coefficient: r.formatNumber(c, {
                            maximumFractionDigits: 2,
                            useGrouping: !1,
                          }),
                        },
                      )
                    : r.formatMessage(
                        {
                          id: `learningBlock.parametrizedLine3D.scalarParameterValue`,
                          defaultMessage: `{value}`,
                        },
                        {
                          value: r.formatNumber(c, {
                            maximumFractionDigits: 2,
                            useGrouping: !1,
                          }),
                        },
                      ),
                  mapValue: (e) => e * s,
                  inlineUnit: a.usesTrigonometry,
                  unit: a.usesTrigonometry ? `π` : void 0,
                  value: c,
                  variable: a.parameter,
                  variableFormat: `katex`,
                },
              ),
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = i(),
          n = w(e),
          r = y(n.sourceContent),
          a = x(r, n.t);
        if (!a) return null;
        let o = (e) =>
            t
              .formatNumber(Math.abs(e) < 1e-9 ? 0 : e, {
                maximumFractionDigits: 2,
                useGrouping: !1,
              })
              .replaceAll(`,`, `{,}`),
          s = r.usesTrigonometry
            ? Math.abs(n.t) < 1e-9
              ? `0`
              : Math.abs(n.t - Math.PI) < 1e-9
                ? `\\pi`
                : Math.abs(n.t + Math.PI) < 1e-9
                  ? `-\\pi`
                  : `${o(n.t / Math.PI)}\\pi`
            : o(n.t),
          l = [a.x, a.y, a.z].map(o).join(`,\\,`);
        return (0, E.jsx)(u, {
          reserveLines: 1,
          children: (0, E.jsx)(c, {
            className: `text-sm leading-6 sm:text-base`,
            format: `katex`,
            content: `${r.functionName}\\left(${s}\\right)=\\left[${l}\\right]`,
            noWrap: !0,
          }),
        });
      }),
      (j = ({ content: e, values: t, presentationMode: n }) => {
        "use forget";
        let r = i(),
          a = (0, T.useMemo)(() => y(e), [e]),
          o = (0, T.useMemo)(() => S(a, t), [a, t]),
          s = (e) =>
            r.formatNumber(Math.abs(e) < 1e-9 ? 0 : e, {
              maximumFractionDigits: 2,
              useGrouping: !1,
            }),
          c = s(o.t / (a.usesTrigonometry ? Math.PI : 1)),
          l = o.point
            ? r.formatMessage(
                a.usesTrigonometry
                  ? D.visualizationDescription
                  : D.scalarVisualizationDescription,
                {
                  functionName: a.functionName,
                  parameter: O(r, a.parameter),
                  value: c,
                  x: s(o.point.x),
                  y: s(o.point.y),
                  z: s(o.point.z),
                },
              )
            : r.formatMessage(
                a.usesTrigonometry
                  ? D.undefinedPointDescription
                  : D.undefinedScalarPointDescription,
                {
                  functionName: a.functionName,
                  parameter: O(r, a.parameter),
                  value: c,
                },
              );
        return (0, E.jsx)(m, {
          ariaLabel: l,
          presentationMode: n,
          scene: o.scene,
        });
      }));
  }))();
}
M();
export {
  A as ParametrizedLine3DCaption,
  k as ParametrizedLine3DControls,
  j as ParametrizedLine3DVisualization,
};
//# sourceMappingURL=visualization-ac4e0cafe9d0.js.map
