import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { i as p, r as m } from "./format-number-input-b026fe0339b2.js";
import { t as h } from "./interactive-chart-a6cd716b321f.js";
import { n as g, t as _ } from "./math-block-graph-13be93175bba.js";
import { t as v } from "./math-block-graph-a434ba164e72.js";
import {
  a as y,
  i as b,
  r as x,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as S, r as C, t as w } from "./input-selector-group-c5ed3d8a8382.js";
import {
  a as T,
  l as E,
  n as D,
  o as O,
  r as k,
  s as A,
  u as j,
} from "./model-e5ade770ac2f.js";
var M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (c(),
      (M = a()),
      r(),
      l(),
      C(),
      p(),
      g(),
      _(),
      y(),
      A(),
      (N = o()),
      (P = t({
        visualizationDescription: {
          id: `learningBlock.parametrizedLine2D.visualizationDescription`,
          defaultMessage: `Two-dimensional curve {functionName} with {parameter} equal to {value} pi and selected point ({x}, {y}). The highlighted curve shows the portion traced as {parameter} increases.`,
        },
        scalarVisualizationDescription: {
          id: `learningBlock.parametrizedLine2D.scalarVisualizationDescription`,
          defaultMessage: `Two-dimensional curve {functionName} with {parameter} equal to {value} and selected point ({x}, {y}). The highlighted curve shows the portion traced as {parameter} increases.`,
        },
        undefinedPointDescription: {
          id: `learningBlock.parametrizedLine2D.undefinedPointDescription`,
          defaultMessage: `Two-dimensional curve {functionName} with {parameter} equal to {value} pi. The curve is undefined at the selected parameter.`,
        },
        undefinedScalarPointDescription: {
          id: `learningBlock.parametrizedLine2D.undefinedScalarPointDescription`,
          defaultMessage: `Two-dimensional curve {functionName} with {parameter} equal to {value}. The curve is undefined at the selected parameter.`,
        },
      })),
      (F = (e, t) => {
        let n = t.match(/^([a-z])_\{?(\d+)\}?$/i);
        return n
          ? e.formatMessage(
              {
                id: `learningBlock.parametrizedLine2D.indexedParameter`,
                defaultMessage: `{name} subscript {index}`,
              },
              { name: n[1], index: n[2] },
            )
          : t.startsWith(`\\`)
            ? e.formatMessage(
                {
                  id: `learningBlock.parametrizedLine2D.greekParameter`,
                  defaultMessage: `{name, select, vartheta {theta} varphi {phi} varepsilon {epsilon} varrho {rho} varsigma {sigma} other {{name}}}`,
                },
                { name: t.slice(1) },
              )
            : t;
      }),
      (I = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = j(e),
          o = T(a, a.t),
          s = a.usesTrigonometry ? Math.PI : 1,
          c = a.t / s;
        return (0, N.jsx)(d, {
          screenReaderContent: a.usesTrigonometry
            ? (0, N.jsx)(n, {
                id: `learningBlock.parametrizedLine2D.controlsDescription`,
                defaultMessage: `Adjust the parameter from negative pi to positive pi to trace the two-dimensional curve.`,
              })
            : (0, N.jsx)(n, {
                id: `learningBlock.parametrizedLine2D.scalarControlsDescription`,
                defaultMessage: `Adjust the parameter from negative five to positive five to trace the two-dimensional curve.`,
              }),
          children: (0, N.jsx)(w, {
            inputs: [
              S(
                `t`,
                { min: o.min / s, max: o.max / s, step: D.sliderStep },
                a,
                t,
                {
                  ...m(r),
                  ariaLabel: r.formatMessage(
                    {
                      id: `learningBlock.parametrizedLine2D.parameterLabel`,
                      defaultMessage: `Curve parameter {parameter}`,
                    },
                    { parameter: F(r, a.parameter) },
                  ),
                  ariaValueText: a.usesTrigonometry
                    ? r.formatMessage(
                        {
                          id: `learningBlock.parametrizedLine2D.parameterValue`,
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
                          id: `learningBlock.parametrizedLine2D.scalarParameterValue`,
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
      (L = ({ values: e }) => {
        let t = i(),
          n = j(e),
          r = E(n.sourceContent),
          a = O(r, n.t);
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
          c = [a.x, a.y].map(o).join(`,\\,`);
        return (0, N.jsx)(f, {
          reserveLines: 1,
          children: (0, N.jsx)(u, {
            format: `katex`,
            content: `${r.functionName}\\left(${s}\\right)=\\left[${c}\\right]`,
          }),
        });
      }),
      (R = ({ content: e, values: t, presentationMode: n, logEdit: r }) => {
        "use forget";
        let a = i(),
          o = (0, M.useMemo)(() => E(e), [e]),
          c = (0, M.useMemo)(() => k(o, t), [o, t]),
          l = (0, M.useMemo)(
            () => [
              {
                id: `complete-parametric-curve`,
                paths: c.reference.map((e) => ({ points: e })),
                stroke: `var(--learning-block-color-secondary)`,
                strokeWidth: 1.8,
                opacity: 0.38,
              },
              {
                id: `traced-parametric-curve`,
                paths: c.trace.map((e) => ({ points: e })),
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: 2.8,
                opacity: 0.98,
              },
            ],
            [c.reference, c.trace],
          ),
          u = (0, M.useMemo)(() => (c.point ? [c.point] : []), [c.point]),
          d = (e) =>
            a.formatNumber(Math.abs(e) < 1e-9 ? 0 : e, {
              maximumFractionDigits: 2,
              useGrouping: !1,
            }),
          f = d(c.t / (o.usesTrigonometry ? Math.PI : 1)),
          p = c.point
            ? a.formatMessage(
                o.usesTrigonometry
                  ? P.visualizationDescription
                  : P.scalarVisualizationDescription,
                {
                  functionName: o.functionName,
                  parameter: F(a, o.parameter),
                  value: f,
                  x: d(c.point.x),
                  y: d(c.point.y),
                },
              )
            : a.formatMessage(
                o.usesTrigonometry
                  ? P.undefinedPointDescription
                  : P.undefinedScalarPointDescription,
                {
                  functionName: o.functionName,
                  parameter: F(a, o.parameter),
                  value: f,
                },
              );
        return (0, N.jsx)(`div`, {
          className: `h-full w-full`,
          children:
            n === `thumbnail`
              ? (0, N.jsx)(v, {
                  ...x(n),
                  viewport: b(c.viewport, n),
                  pathOverlays: l,
                  points: u,
                  showPointLabels: !1,
                  showHoverTooltip: !1,
                  ariaLabel: p,
                })
              : (0, N.jsx)(h, {
                  viewport: c.viewport,
                  pathOverlays: l,
                  points: u,
                  showPointLabels: !1,
                  showHoverTooltip: !1,
                  ariaLabel: p,
                  onViewportPan: () =>
                    r?.(s.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
                  onViewportReset: () =>
                    r?.(s.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
                }),
        });
      }));
  }))();
}
z();
export {
  L as ParametrizedLine2DCaption,
  I as ParametrizedLine2DControls,
  R as ParametrizedLine2DVisualization,
};
//# sourceMappingURL=visualization-c24d487d8876.js.map
