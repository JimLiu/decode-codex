import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as _,
  i as v,
  n as y,
  o as b,
  s as x,
  t as S,
} from "./model-46f085eacaa1.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      b(),
      (C = i()),
      (w = `var(--learning-block-color-companion)`),
      (T = `var(--learning-block-color-primary)`),
      (E = `color-mix(in srgb, var(--learning-block-color-primary) 68%, transparent)`),
      (D = `var(--learning-block-accent)`),
      (O = `var(--text-tertiary)`),
      (k = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (A = (e, t) => `${t > 0 ? `+` : ``}${k(e, t)}`),
      (j = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (M = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (N = ({ values: e }) => {
        let n = r(),
          i = _(e),
          a = `\\Delta Y^*=\\frac{${A(n, i.autonomousShift)}}{1-${j(n, i.marginalPropensityToConsume)}}=${A(n, i.equilibriumChange)},\\;Y^*=${k(n, i.equilibrium)}`,
          o = i.equilibrium > 140;
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: a, format: `katex` }),
            (0, C.jsx)(c, {
              content: o
                ? (0, C.jsx)(t, {
                    id: `learningBlock.keynesianCrossV5.capacityState`,
                    defaultMessage: `MPC {mpc} amplifies spending. Y* exceeds potential Y={potential}: an inflationary gap forms and real output is capacity-limited.`,
                    values: {
                      mpc: j(n, i.marginalPropensityToConsume),
                      potential: k(n, 140),
                    },
                  })
                : (0, C.jsx)(t, {
                    id: `learningBlock.keynesianCrossV5.inventoryState`,
                    defaultMessage: `MPC {mpc} amplifies spending. Y={below}: inventories fall, output rises; Y={above}: inventories rise, output falls.`,
                    values: {
                      mpc: j(n, i.marginalPropensityToConsume),
                      below: k(n, i.belowOutput),
                      above: k(n, i.aboveOutput),
                    },
                  }),
            }),
          ],
        });
      }),
      (P = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = x(e),
          s = f(i),
          c = (e) => {
            n(
              (t) => x({ ...t, ...e }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.keynesianCrossV5.controlsDescription`,
            defaultMessage: `Autonomous spending shift and marginal propensity to consume sliders move the planned expenditure schedule and update equilibrium output and the multiplier.`,
          }),
          children: (0, C.jsx)(m, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.keynesianCrossV5.autonomousShift`,
                  defaultMessage: `Autonomous shift`,
                }),
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.autonomousShift,
                ...s,
                onChange: (e) => c({ autonomousShift: e }),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.keynesianCrossV5.mpc`,
                  defaultMessage: `MPC`,
                }),
                min: v.min,
                max: v.max,
                step: v.step,
                value: o.marginalPropensityToConsume,
                ...s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.keynesianCrossV5.mpcAriaLabel`,
                  defaultMessage: `Marginal propensity to consume`,
                }),
                onChange: (e) => c({ marginalPropensityToConsume: e }),
              },
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = _(e),
          a = t === `thumbnail`,
          o = Math.abs(i.autonomousShift) > 0.001,
          s = Math.abs(i.autonomousShift) >= 4,
          c =
            i.equilibrium > 140
              ? n.formatMessage({
                  id: `learningBlock.keynesianCrossV5.capacityAriaState`,
                  defaultMessage: `The demand-determined intersection exceeds potential output, creating an inflationary gap; real output is capacity-limited.`,
                })
              : n.formatMessage({
                  id: `learningBlock.keynesianCrossV5.inventoryAriaState`,
                  defaultMessage: `Below equilibrium, planned expenditure exceeds output, inventories fall, and production rises; above equilibrium, inventories rise and production falls.`,
                }),
          l = n.formatMessage(
            {
              id: `learningBlock.keynesianCrossV5.visualizationState`,
              defaultMessage: `Keynesian cross graph. The autonomous spending shift is {shift}, the marginal propensity to consume is {mpc}, and the multiplier is {multiplier}. Original equilibrium output is {baseline}; the new equilibrium output is {equilibrium}. Potential output is {potential}. {adjustment}`,
            },
            {
              shift: A(n, i.autonomousShift),
              mpc: j(n, i.marginalPropensityToConsume),
              multiplier: M(n, i.multiplier),
              baseline: k(n, i.baselineEquilibrium),
              equilibrium: k(n, i.equilibrium),
              potential: k(n, 140),
              adjustment: c,
            },
          );
        return (0, C.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: y.min, xMax: y.max, yMin: y.min, yMax: y.max },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `identity`,
              kind: `line-segment`,
              from: { x: 0, y: 0 },
              to: { x: y.max, y: y.max },
              label: `AE = Y`,
              stroke: w,
            },
            ...(o
              ? [
                  {
                    id: `baseline-ae`,
                    kind: `line-segment`,
                    from: { x: 0, y: i.baselineIntercept },
                    to: {
                      x: y.max,
                      y:
                        i.baselineIntercept +
                        i.marginalPropensityToConsume * y.max,
                    },
                    label: `AE₀`,
                    stroke: E,
                    variant: `baseline`,
                  },
                ]
              : []),
            {
              id: `shifted-ae`,
              kind: `line-segment`,
              from: { x: 0, y: i.shiftedIntercept },
              to: {
                x: y.max,
                y: i.shiftedIntercept + i.marginalPropensityToConsume * y.max,
              },
              label: `AE`,
              stroke: T,
            },
            ...(a
              ? []
              : [
                  {
                    id: `potential-output`,
                    kind: `line-segment`,
                    from: { x: 140, y: 0 },
                    to: { x: 140, y: y.max },
                    label: `Yₚ`,
                    stroke: O,
                    variant: `guide`,
                  },
                ]),
          ],
          points: [
            ...(o
              ? [
                  {
                    x: i.baselineEquilibrium,
                    y: i.baselineEquilibrium,
                    appearance: { fill: E },
                    variant: `reference`,
                  },
                ]
              : []),
            {
              x: i.equilibrium,
              y: i.equilibrium,
              label: a ? void 0 : o ? `E₁` : `E`,
              labelPosition: `above`,
              appearance: { fill: T },
            },
            ...(a
              ? []
              : [
                  {
                    x: i.belowOutput,
                    y: i.belowOutput,
                    appearance: { fill: D },
                    variant: `reference`,
                  },
                  {
                    x: i.aboveOutput,
                    y: i.aboveOutput,
                    appearance: { fill: D },
                    variant: `reference`,
                  },
                ]),
          ],
          segments: a
            ? []
            : [
                {
                  from: { x: i.equilibrium, y: 0 },
                  to: { x: i.equilibrium, y: i.equilibrium },
                  kind: `guide`,
                  stroke: T,
                },
                {
                  from: { x: 0, y: i.equilibrium },
                  to: { x: i.equilibrium, y: i.equilibrium },
                  kind: `guide`,
                  stroke: T,
                },
                ...(s
                  ? [
                      {
                        from: {
                          x: 42,
                          y:
                            i.baselineIntercept +
                            42 * i.marginalPropensityToConsume,
                        },
                        to: {
                          x: 42,
                          y:
                            i.shiftedIntercept +
                            42 * i.marginalPropensityToConsume,
                        },
                        kind: `measurement`,
                        stroke: D,
                        label: `ΔA ${A(n, i.autonomousShift)}`,
                        labelPlacement: `right`,
                        labelOffsetPx: 6,
                      },
                      {
                        from: { x: i.baselineEquilibrium, y: 16 },
                        to: { x: i.equilibrium, y: 16 },
                        kind: `measurement`,
                        stroke: D,
                        label: `ΔY ${A(n, i.equilibriumChange)}`,
                        labelPlacement:
                          Math.min(i.baselineEquilibrium, i.equilibrium) < 45
                            ? `below`
                            : `above`,
                        labelOffsetPx: 5,
                      },
                    ]
                  : []),
                {
                  from: { x: i.belowOutput, y: i.belowOutput },
                  to: { x: i.belowOutput, y: i.belowPlannedExpenditure },
                  kind: `guide`,
                  stroke: D,
                },
                {
                  from: { x: i.aboveOutput, y: i.aboveOutput },
                  to: { x: i.aboveOutput, y: i.abovePlannedExpenditure },
                  kind: `guide`,
                  stroke: D,
                },
              ],
          legend: [
            { label: `AE = Y`, stroke: w },
            { label: `AE₀`, stroke: E, variant: `baseline`, active: o },
            { label: `AE`, stroke: T },
            { label: `Yₚ`, stroke: O, variant: `guide` },
          ],
          ariaLabel: l,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.keynesianCrossV5.xAxis`,
            defaultMessage: `Real output (Y)`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.keynesianCrossV5.yAxis`,
            defaultMessage: `Planned AE`,
          }),
        });
      }));
  }))();
}
I();
export {
  N as KeynesianCrossCaption,
  P as KeynesianCrossControls,
  F as KeynesianCrossVisualization,
};
//# sourceMappingURL=visualization-2d34924015e7.js.map
