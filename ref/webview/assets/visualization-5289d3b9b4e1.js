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
  i as w,
  l as T,
  n as E,
  o as D,
  r as O,
  s as k,
  u as A,
} from "./model-a9901c18f348.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (s(),
      (j = i()),
      n(),
      v(),
      c(),
      f(),
      m(),
      g(),
      x(),
      T(),
      (M = a()),
      (N = -4.5),
      (P = 4.5),
      (F = b(y(`y = 0.39894228 * exp(-x^2/2)`))),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-accent)`),
      (R = `var(--text-secondary)`),
      (z = `var(--learning-block-accent-surface)`),
      (B = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 3,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (V = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 4,
          minimumFractionDigits: 4,
          useGrouping: !1,
        })),
      (H = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = A(e),
          s = i.formatMessage({
            id: `learningBlock.zScorePValue.oneSidedOptionAccessibleLabel`,
            defaultMessage: `One-sided test`,
          }),
          c = i.formatMessage({
            id: `learningBlock.zScorePValue.twoSidedOptionAccessibleLabel`,
            defaultMessage: `Two-sided test`,
          }),
          l = i.formatMessage({
            id: `learningBlock.zScorePValue.sidesLabel`,
            defaultMessage: `Sides`,
          }),
          d = i.formatMessage({
            id: `learningBlock.zScorePValue.sidesAccessibleLabel`,
            defaultMessage: `Number of sides in the test`,
          }),
          f =
            a.testType === `two-sided`
              ? (0, M.jsx)(t, {
                  id: `learningBlock.zScorePValue.twoSidedControlsDescription`,
                  defaultMessage: `Adjust the observed z-score or switch test sides. In the current two-sided test, the p-value combines both shaded tails beyond the z-score's magnitude.`,
                })
              : (0, M.jsx)(t, {
                  id: `learningBlock.zScorePValue.oneSidedControlsDescription`,
                  defaultMessage: `Adjust the observed z-score or switch test sides. In the current one-sided test, the p-value uses the shaded tail in the z-score's direction.`,
                });
        return (0, M.jsx)(u, {
          screenReaderContent: f,
          children: (0, M.jsx)(p, {
            inputs: [
              {
                variable: `z`,
                variableFormat: `katex`,
                min: w.min,
                max: w.max,
                step: S,
                value: a.zScore,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.zScorePValue.zScoreInputLabel`,
                  defaultMessage: `Observed z-score`,
                }),
                onChange: (e) =>
                  n(
                    { ...a, zScore: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: l,
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: a.testType === `one-sided` ? 0 : 1,
                options: [
                  { value: 0, label: `1`, ariaLabel: s },
                  { value: 1, label: `2`, ariaLabel: c },
                ],
                ariaLabel: d,
                onChange: (e) =>
                  n(
                    { ...a, testType: e === 0 ? E : O },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = D(e),
          i = V(t, n.pValue),
          a =
            n.testType === `two-sided`
              ? t.formatMessage(
                  {
                    id: `learningBlock.zScorePValue.twoSidedResult`,
                    defaultMessage: `Two-sided: both shaded tails combine to p ≈ {pValue}`,
                  },
                  { pValue: i },
                )
              : n.zScore < 0
                ? t.formatMessage(
                    {
                      id: `learningBlock.zScorePValue.leftTailedResult`,
                      defaultMessage: `One-sided: the shaded left tail is p ≈ {pValue}`,
                    },
                    { pValue: i },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.zScorePValue.rightTailedResult`,
                      defaultMessage: `One-sided: the shaded right tail is p ≈ {pValue}`,
                    },
                    { pValue: i },
                  );
        return (0, M.jsx)(d, { children: (0, M.jsx)(l, { content: a }) });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e),
          a = t === `thumbnail`,
          o = (0, j.useMemo)(
            () =>
              (i.testType === `two-sided`
                ? [
                    [N, -i.magnitude],
                    [i.magnitude, P],
                  ]
                : i.zScore >= 0
                  ? [[i.zScore, P]]
                  : [[N, i.zScore]]
              ).map(([e, t]) => ({
                points: k(e, t),
                fill: a ? L : z,
                opacity: a ? 0.3 : 1,
              })),
            [i.magnitude, i.testType, i.zScore, a],
          ),
          s = [
            {
              from: { x: i.zScore, y: 0 },
              to: { x: i.zScore, y: C(i.zScore) },
              stroke: L,
              strokeWidth: a ? 5 : 2,
            },
            ...(i.testType === `two-sided` && i.magnitude > 0
              ? [
                  {
                    from: { x: -i.zScore, y: 0 },
                    to: { x: -i.zScore, y: C(i.zScore) },
                    stroke: R,
                    strokeWidth: a ? 4 : 1.5,
                    strokeDasharray: `3 3`,
                    opacity: 0.75,
                  },
                ]
              : []),
          ],
          c = [
            {
              x: i.zScore,
              y: C(i.magnitude),
              ...(a
                ? {}
                : {
                    label: B(n, i.zScore),
                    variableName: `z`,
                    labelStyle: `derived_pill`,
                  }),
            },
            ...(a && i.testType === `two-sided` && i.magnitude > 0
              ? [{ x: -i.zScore, y: C(i.magnitude) }]
              : []),
          ],
          l = V(n, i.pValue),
          u = B(n, i.zScore),
          d =
            i.testType === `two-sided`
              ? n.formatMessage({
                  id: `learningBlock.zScorePValue.twoSidedAccessibleLabel`,
                  defaultMessage: `two-sided`,
                })
              : i.zScore < 0
                ? n.formatMessage({
                    id: `learningBlock.zScorePValue.leftTailedAccessibleLabel`,
                    defaultMessage: `left-tailed`,
                  })
                : n.formatMessage({
                    id: `learningBlock.zScorePValue.rightTailedAccessibleLabel`,
                    defaultMessage: `right-tailed`,
                  }),
          f =
            i.testType === `two-sided`
              ? n.formatMessage({
                  id: `learningBlock.zScorePValue.bothTailsAccessibleDescription`,
                  defaultMessage: `both tails are shaded`,
                })
              : i.zScore < 0
                ? n.formatMessage({
                    id: `learningBlock.zScorePValue.leftTailAccessibleDescription`,
                    defaultMessage: `the left tail is shaded`,
                  })
                : n.formatMessage({
                    id: `learningBlock.zScorePValue.rightTailAccessibleDescription`,
                    defaultMessage: `the right tail is shaded`,
                  }),
          p = n.formatMessage(
            {
              id: `learningBlock.zScorePValue.visualizationDescription`,
              defaultMessage: `Standard normal curve for a {testType} test with observed z-score {zScore}; {tailDescription}, giving p-value {pValue}.`,
            },
            { testType: d, zScore: u, tailDescription: f, pValue: l },
          );
        return (0, M.jsx)(h, {
          ..._(t),
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: a ? -3.25 : N,
              xMax: a ? 3.25 : P,
              yMin: 0,
              yMax: 0.45,
            },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `standard-normal`,
              kind: `sampled-function`,
              rpn: F,
              stroke: I,
              strokeWidth: a ? 3.5 : 2.5,
            },
          ],
          polygons: o,
          segments: s,
          points: c,
          ariaLabel: p,
          showCoordinateTooltip: !1,
          xAxisLabel: a ? void 0 : `z`,
          xAxisLabelFormat: `katex`,
          yAxisLabel: a ? void 0 : `f(z)`,
          yAxisLabelFormat: `katex`,
        });
      }));
  }))();
}
G();
export {
  U as ZScorePValueCaption,
  H as ZScorePValueControls,
  W as ZScorePValueVisualization,
};
//# sourceMappingURL=visualization-5289d3b9b4e1.js.map
