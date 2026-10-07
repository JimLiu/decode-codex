import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, r as y } from "./tokenize-math-block-92dba400da42.js";
import { n as b, t as x } from "./null-throws-c7a886463bcb.js";
import {
  a as S,
  c as C,
  d as w,
  i as T,
  l as E,
  n as D,
  o as O,
  r as k,
  s as A,
  u as j,
} from "./model-2519c21474d3.js";
var M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      (M = i()),
      n(),
      v(),
      c(),
      f(),
      m(),
      g(),
      x(),
      E(),
      (N = a()),
      (P = -6),
      (F = 6),
      (I = b(y(`y = c / (1 + x^2 / v)^b`))),
      (L = `var(--learning-block-color-primary)`),
      (R = `var(--learning-block-accent)`),
      (z = `var(--text-secondary)`),
      (B = `color-mix(in srgb, var(--learning-block-accent) 34%, transparent)`),
      (V = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (H = (e, t) => {
        let n = e.formatNumber(t < 1e-4 ? 1e-4 : t, {
          maximumFractionDigits: 4,
          minimumFractionDigits: 4,
          useGrouping: !1,
        });
        return t > 0 && t < 1e-4 ? `<${n}` : n;
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = j(e),
          s = i.formatMessage({
            id: `learningBlock.tStatPScore.oneSidedOptionAccessibleLabel`,
            defaultMessage: `One-sided test`,
          }),
          c = i.formatMessage({
            id: `learningBlock.tStatPScore.twoSidedOptionAccessibleLabel`,
            defaultMessage: `Two-sided test`,
          }),
          l = i.formatMessage({
            id: `learningBlock.tStatPScore.sidesLabel`,
            defaultMessage: `Sides`,
          }),
          d = i.formatMessage({
            id: `learningBlock.tStatPScore.sidesAccessibleLabel`,
            defaultMessage: `Number of sides in the test`,
          });
        return (0, N.jsx)(u, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.tStatPScore.controlsDescription`,
            defaultMessage: `Adjust the observed t-statistic and degrees of freedom, then choose a one-sided or two-sided test. This block reports a one-sided p-value in the direction of the observed t-statistic.`,
          }),
          children: (0, N.jsx)(p, {
            inputs: [
              {
                variable: `t`,
                variableFormat: `katex`,
                min: S.min,
                max: S.max,
                step: O,
                value: a.tStatistic,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.tStatPScore.tStatisticInputLabel`,
                  defaultMessage: `Observed t-statistic`,
                }),
                onChange: (e) =>
                  n(
                    { ...a, tStatistic: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `df`,
                variableFormat: `text`,
                min: D.min,
                max: D.max,
                step: 1,
                value: a.degreesOfFreedom,
                displayValue: a.degreesOfFreedom,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.tStatPScore.degreesOfFreedomInputLabel`,
                  defaultMessage: `Degrees of freedom`,
                }),
                onChange: (e) =>
                  n(
                    { ...a, degreesOfFreedom: Math.round(e) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: l,
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: a.testType === `one_sided` ? 0 : 1,
                options: [
                  { value: 0, label: `1`, ariaLabel: s },
                  { value: 1, label: `2`, ariaLabel: c },
                ],
                ariaLabel: d,
                onChange: (e) =>
                  n(
                    { ...a, testType: e === 0 ? k : T },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = A(e),
          i = H(t, n.pValue),
          a = t.formatMessage({
            id: `learningBlock.tStatPScore.oneSidedCaptionTestType`,
            defaultMessage: `One-sided test`,
          }),
          o =
            n.testType === `two_sided`
              ? t.formatMessage(
                  {
                    id: `learningBlock.tStatPScore.twoSidedCaption`,
                    defaultMessage: `Two-sided p-value, magnitude {magnitude}, df {degreesOfFreedom}: {pValue}`,
                  },
                  {
                    magnitude: V(t, n.magnitude),
                    degreesOfFreedom: n.degreesOfFreedom,
                    pValue: i,
                  },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.tStatPScore.currentStateCaption`,
                    defaultMessage: `{testType} with t = {tStatistic}, df = {degreesOfFreedom}: p ≈ {pValue}.`,
                  },
                  {
                    testType: a,
                    tStatistic: V(t, n.tStatistic),
                    degreesOfFreedom: n.degreesOfFreedom,
                    pValue: i,
                  },
                );
        return (0, N.jsx)(d, { children: (0, N.jsx)(l, { content: o }) });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = A(e),
          a = t === `thumbnail`,
          o = (0, M.useMemo)(
            () =>
              (i.testType === `two_sided`
                ? [
                    [P, -i.magnitude],
                    [i.magnitude, F],
                  ]
                : i.tStatistic >= 0
                  ? [[i.tStatistic, F]]
                  : [[P, i.tStatistic]]
              ).map(([e, t]) => ({
                points: C(e, t, i.degreesOfFreedom),
                fill: B,
                opacity: 1,
              })),
            [i.degreesOfFreedom, i.magnitude, i.tStatistic, i.testType],
          ),
          s = w(i.tStatistic, i.degreesOfFreedom),
          c = [
            {
              from: { x: i.tStatistic, y: 0 },
              to: { x: i.tStatistic, y: s },
              stroke: R,
              strokeWidth: 2,
            },
            ...(i.testType === `two_sided` && i.magnitude > 0
              ? [
                  {
                    from: { x: -i.tStatistic, y: 0 },
                    to: { x: -i.tStatistic, y: s },
                    stroke: z,
                    strokeWidth: 1.5,
                    strokeDasharray: `3 3`,
                    opacity: 0.75,
                  },
                ]
              : []),
          ],
          l = a
            ? []
            : [
                {
                  x: i.tStatistic,
                  y: s,
                  label: V(n, i.tStatistic),
                  variableName: `t`,
                  labelStyle: `derived_pill`,
                },
              ],
          u = H(n, i.pValue),
          d = V(n, i.tStatistic),
          f =
            i.testType === `two_sided`
              ? n.formatMessage({
                  id: `learningBlock.tStatPScore.twoSidedAccessibleLabel`,
                  defaultMessage: `two-sided`,
                })
              : i.tStatistic < 0
                ? n.formatMessage({
                    id: `learningBlock.tStatPScore.leftTailedAccessibleLabel`,
                    defaultMessage: `left-tailed`,
                  })
                : n.formatMessage({
                    id: `learningBlock.tStatPScore.rightTailedAccessibleLabel`,
                    defaultMessage: `right-tailed`,
                  }),
          p =
            i.testType === `two_sided`
              ? n.formatMessage({
                  id: `learningBlock.tStatPScore.bothTailsAccessibleDescription`,
                  defaultMessage: `both tails are shaded`,
                })
              : i.tStatistic < 0
                ? n.formatMessage({
                    id: `learningBlock.tStatPScore.leftTailAccessibleDescription`,
                    defaultMessage: `the left tail is shaded`,
                  })
                : n.formatMessage({
                    id: `learningBlock.tStatPScore.rightTailAccessibleDescription`,
                    defaultMessage: `the right tail is shaded`,
                  }),
          m = n.formatMessage(
            {
              id: `learningBlock.tStatPScore.visualizationDescription`,
              defaultMessage: `Student's t distribution with {degreesOfFreedom, plural, one {# degree of freedom} other {# degrees of freedom}} for a {testType} test with observed t-statistic {tStatistic}; {tailDescription}, giving p-value {pValue}.`,
            },
            {
              degreesOfFreedom: i.degreesOfFreedom,
              testType: f,
              tStatistic: d,
              tailDescription: p,
              pValue: u,
            },
          ),
          g = n.formatMessage({
            id: `learningBlock.tStatPScore.densityAxisLabel`,
            defaultMessage: `Density`,
          }),
          v = {
            c: w(0, i.degreesOfFreedom),
            v: i.degreesOfFreedom,
            b: (i.degreesOfFreedom + 1) / 2,
          };
        return (0, N.jsx)(h, {
          ..._(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: P, xMax: F, yMin: 0, yMax: 0.45 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `student-t`,
              kind: `sampled-function`,
              rpn: I,
              constants: v,
              stroke: L,
              strokeWidth: 2.5,
            },
          ],
          polygons: o,
          segments: c,
          points: l,
          ariaLabel: m,
          showCoordinateTooltip: !1,
          xAxisLabel: a ? void 0 : `t`,
          xAxisLabelFormat: `katex`,
          yAxisLabel: a ? void 0 : g,
          yAxisLabelFormat: `text`,
        });
      }));
  }))();
}
K();
export {
  W as TStatPScoreCaption,
  U as TStatPScoreControls,
  G as TStatPScoreVisualization,
};
//# sourceMappingURL=visualization-7d81d056c988.js.map
