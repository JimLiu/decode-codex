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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as _, r as v } from "./tokenize-math-block-92dba400da42.js";
import { n as y, t as b } from "./null-throws-c7a886463bcb.js";
import {
  a as x,
  c as S,
  i as C,
  n as w,
  o as T,
  r as E,
  s as D,
  t as O,
} from "./model-1f7a57227d2e.js";
var k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      s(),
      d(),
      _(),
      b(),
      p(),
      h(),
      D(),
      (k = i()),
      (A = 1.08),
      (j = y(v(`y = a * exp(-a*x)`))),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--learning-block-accent)`),
      (P = `var(--learning-block-accent-surface)`),
      (F = (e, t, n = 2) =>
        e.formatNumber(t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (I = (e, t) =>
        t > 0 && t < 1e-4
          ? e.formatNumber(t, {
              notation: `scientific`,
              maximumFractionDigits: 2,
              useGrouping: !1,
            })
          : e.formatNumber(t, {
              maximumFractionDigits: 4,
              minimumFractionDigits: 4,
              useGrouping: !1,
            })),
      (L = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = S(e),
          s = i.formatMessage({
            id: `learningBlock.exponentialDistribution.timeUnit`,
            defaultMessage: `time units`,
          });
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.exponentialDistribution.controlsDescription`,
            defaultMessage: `Adjust the constant event rate and the continuous waiting-time threshold. The shaded area shows the probability of waiting longer, not the density height at one time.`,
          }),
          children: (0, k.jsx)(f, {
            inputs: [
              {
                variable: `\\lambda`,
                variableFormat: `katex`,
                unit: i.formatMessage({
                  id: `learningBlock.exponentialDistribution.rateUnit`,
                  defaultMessage: `events/time unit`,
                }),
                min: O.min,
                max: O.max,
                step: w,
                value: o.rate,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.exponentialDistribution.rateAccessibleLabel`,
                  defaultMessage: `Constant event rate`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, rate: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `t`,
                variableFormat: `katex`,
                unit: s,
                min: C.min,
                max: C.max,
                step: x,
                value: o.waiting_time,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.exponentialDistribution.timeAccessibleLabel`,
                  defaultMessage: `Waiting-time threshold`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, waiting_time: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = T(e);
        return (0, k.jsx)(u, {
          children: (0, k.jsx)(c, {
            content: t.formatMessage(
              {
                id: `learningBlock.exponentialDistribution.currentStateCaption`,
                defaultMessage: `Mean wait: {mean} time units · Chance of a longer wait: {probability}`,
              },
              {
                mean: F(t, n.meanWaitingTime, 2),
                probability: I(t, n.survivalProbability),
              },
            ),
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e),
          a = t === `thumbnail`,
          o = a ? Math.min(E, Math.max(8, i.waiting_time + 5 / i.rate)) : E,
          s = [
            {
              x: i.waiting_time,
              y: 0,
              label: a ? void 0 : F(n, i.waiting_time, 2),
              variableName: a ? void 0 : `t`,
              labelPosition: i.waiting_time === 0 ? `right` : `above`,
              labelStyle: `derived_pill`,
              appearance: {
                fill: N,
                stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                strokeWidth: a ? 1 : 1.25,
                radius: 3.5,
              },
            },
          ],
          c = [
            {
              id: `threshold-guide`,
              from: { x: i.waiting_time, y: 0 },
              to: { x: i.waiting_time, y: i.densityAtThreshold },
              kind: `guide`,
              stroke: N,
              strokeWidth: a ? 2 : 1.5,
            },
            {
              id: `tail-continuation`,
              from: { x: i.waiting_time, y: 0 },
              to: { x: o, y: 0 },
              kind: `guide`,
              stroke: N,
              strokeWidth: a ? 2.5 : 1.75,
              endMarker: `arrow`,
            },
          ],
          l = n.formatMessage(
            {
              id: `learningBlock.exponentialDistribution.visualizationDescription`,
              defaultMessage: `Exponential density for a continuous nonnegative waiting time with constant event rate {rate}. The mean wait is {mean} time units. The area to the right of {time} time units is shaded, giving probability {probability} of waiting longer.`,
            },
            {
              rate: F(n, i.rate, 2),
              mean: F(n, i.meanWaitingTime, 2),
              time: F(n, i.waiting_time, 2),
              probability: I(n, i.survivalProbability),
            },
          );
        return (0, k.jsx)(m, {
          ...g(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: o, yMin: 0, yMax: a ? i.rate * 1.12 : A },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: a,
          },
          series: [
            {
              id: `exponential-density`,
              kind: `sampled-function`,
              rpn: j,
              constants: { a: i.rate },
              stroke: M,
              strokeWidth: a ? 3.25 : 2.5,
            },
          ],
          shadedArea: {
            xStart: i.waiting_time,
            xEnd: o,
            seriesId: `exponential-density`,
            fill: P,
            opacity: 1,
          },
          segments: c,
          points: s,
          ariaLabel: l,
          showCoordinateTooltip: !1,
          xAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.exponentialDistribution.timeAxisLabel`,
                defaultMessage: `Waiting time`,
              }),
          xAxisLabelFormat: `text`,
          yAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.exponentialDistribution.densityAxisLabel`,
                defaultMessage: `Density`,
              }),
          yAxisLabelFormat: `text`,
        });
      }));
  }))();
}
B();
export {
  R as ExponentialDistributionCaption,
  L as ExponentialDistributionControls,
  z as ExponentialDistributionVisualization,
};
//# sourceMappingURL=visualization-641bd3c45e31.js.map
