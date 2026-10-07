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
import {
  a as _,
  c as v,
  l as y,
  o as b,
  s as x,
} from "./model-dff7e5b52187.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      x(),
      (S = i()),
      (C = `var(--learning-block-accent)`),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-companion)`),
      (E = `color-mix(in srgb, var(--learning-block-accent) 26%, transparent)`),
      (D = `color-mix(in srgb, var(--learning-block-color-companion) 15%, transparent)`),
      (O = `color-mix(in srgb, var(--learning-block-accent) 42%, transparent)`),
      (k = (e, t, n = 2) =>
        e.formatNumber(t, {
          minimumFractionDigits: 0,
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (A = (e, t) =>
        t > 0 && t < 5e-5
          ? `<0.0001`
          : e.formatNumber(t, {
              minimumFractionDigits: 4,
              maximumFractionDigits: 4,
              useGrouping: !1,
            })),
      (j = (e) => (e === `at_most` ? 0 : e === `at_least` ? 1 : 2)),
      (M = (e) => (e === 0 ? `at_most` : e === 1 ? `at_least` : `exactly`)),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = y(e),
          s = i.formatMessage({
            id: `learningBlock.normalApproximationToBinomial.eventLabel`,
            defaultMessage: `Event`,
          }),
          c = i.formatMessage({
            id: `learningBlock.normalApproximationToBinomial.atMostOption`,
            defaultMessage: `At most k`,
          }),
          u = i.formatMessage({
            id: `learningBlock.normalApproximationToBinomial.atLeastOption`,
            defaultMessage: `At least k`,
          }),
          d = i.formatMessage({
            id: `learningBlock.normalApproximationToBinomial.exactlyOption`,
            defaultMessage: `Exactly k`,
          });
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.normalApproximationToBinomial.controlsDescription`,
            defaultMessage: `Change the success count and probability event. The included binomial bars and continuity-corrected normal area update together.`,
          }),
          children: (0, S.jsx)(f, {
            inputs: [
              {
                variable: `k`,
                variableFormat: `katex`,
                min: 0,
                max: o.trials,
                step: 1,
                value: Math.min(o.success_count, o.trials),
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.normalApproximationToBinomial.successCountAccessibleLabel`,
                  defaultMessage: `Integer success count k`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, success_count: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: s,
                variableFormat: `text`,
                min: 0,
                max: 2,
                step: 1,
                value: j(o.event),
                options: [
                  { value: 0, label: c, ariaLabel: c },
                  { value: 1, label: u, ariaLabel: u },
                  { value: 2, label: d, ariaLabel: d },
                ],
                ariaLabel: s,
                onChange: (e) =>
                  n(
                    { ...o, event: M(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = _(e),
          i =
            n.event === `at_most`
              ? t.formatMessage(
                  {
                    id: `learningBlock.normalApproximationToBinomial.atMostCaptionEvent`,
                    defaultMessage: `P(X ≤ {count})`,
                  },
                  { count: n.success_count },
                )
              : n.event === `at_least`
                ? t.formatMessage(
                    {
                      id: `learningBlock.normalApproximationToBinomial.atLeastCaptionEvent`,
                      defaultMessage: `P(X ≥ {count})`,
                    },
                    { count: n.success_count },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.normalApproximationToBinomial.exactlyCaptionEvent`,
                      defaultMessage: `P(X = {count})`,
                    },
                    { count: n.success_count },
                  ),
          a = n.meetsRuleOfTen
            ? t.formatMessage({
                id: `learningBlock.normalApproximationToBinomial.ruleOfTen`,
                defaultMessage: `expected counts ≥ 10`,
              })
            : n.meetsRuleOfFive
              ? t.formatMessage({
                  id: `learningBlock.normalApproximationToBinomial.ruleOfFive`,
                  defaultMessage: `expected counts ≥ 5, but below 10`,
                })
              : t.formatMessage({
                  id: `learningBlock.normalApproximationToBinomial.weakApproximation`,
                  defaultMessage: `an expected count is below 5; approximation may be weak`,
                }),
          o =
            n.event === `at_most`
              ? t.formatMessage(
                  {
                    id: `learningBlock.normalApproximationToBinomial.atMostCorrectedInterval`,
                    defaultMessage: `Y ≤ {upper}`,
                  },
                  { upper: k(t, n.upperBoundary ?? 0, 1) },
                )
              : n.event === `at_least`
                ? t.formatMessage(
                    {
                      id: `learningBlock.normalApproximationToBinomial.atLeastCorrectedInterval`,
                      defaultMessage: `Y ≥ {lower}`,
                    },
                    { lower: k(t, n.lowerBoundary ?? 0, 1) },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.normalApproximationToBinomial.exactlyCorrectedInterval`,
                      defaultMessage: `{lower} ≤ Y ≤ {upper}`,
                    },
                    {
                      lower: k(t, n.lowerBoundary ?? 0, 1),
                      upper: k(t, n.upperBoundary ?? 0, 1),
                    },
                  ),
          s = t.formatMessage(
            {
              id: `learningBlock.normalApproximationToBinomial.currentStateCaption`,
              defaultMessage: `{event} = {exact}; {interval} ≈ {approx}. np = {successes}, n(1 − p) = {failures}; {suitability}`,
            },
            {
              event: i,
              exact: A(t, n.exactProbability),
              interval: o,
              approx: A(t, n.approximateProbability),
              successes: k(t, n.expectedSuccesses, 2),
              failures: k(t, n.expectedFailures, 2),
              suitability: a,
            },
          );
        return (0, S.jsx)(u, { children: (0, S.jsx)(c, { content: s }) });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = _(e),
          a = t === `thumbnail`,
          o = -0.75,
          s = Math.max(i.trials, i.success_count) + 0.75,
          c = Math.max(...i.bars.map((e) => e.probability)),
          l = v(i.expectedSuccesses, i.expectedSuccesses, i.standardDeviation),
          u = Math.max(c, l) * 1.2,
          d = Array.from({ length: 161 }, (e, t) => {
            let n = o + (t / 160) * (s - o);
            return { x: n, y: v(n, i.expectedSuccesses, i.standardDeviation) };
          }),
          f = Math.max(o, i.lowerBoundary ?? o),
          p = Math.min(s, i.upperBoundary ?? s),
          h =
            p > f
              ? [
                  {
                    points: b(f, p, i.expectedSuccesses, i.standardDeviation),
                    fill: E,
                    opacity: 1,
                  },
                ]
              : [],
          y = i.bars.map((e) => ({
            points: [
              { x: e.count - 0.5, y: 0 },
              { x: e.count + 0.5, y: 0 },
              { x: e.count + 0.5, y: e.probability },
              { x: e.count - 0.5, y: e.probability },
            ],
            fill: e.selected ? O : D,
            stroke: e.selected ? C : T,
            strokeWidth: e.selected ? 1.2 : 0.8,
            opacity: e.selected ? 1 : 0.85,
          })),
          x = [i.lowerBoundary, i.upperBoundary].filter((e) => e !== void 0),
          j = [
            {
              from: { x: i.expectedSuccesses, y: 0 },
              to: { x: i.expectedSuccesses, y: u * 0.92 },
              stroke: w,
              strokeWidth: 1.2,
              strokeDasharray: `4 3`,
              opacity: 0.65,
            },
            ...x.map((e) => ({
              from: { x: e, y: 0 },
              to: { x: e, y: u * 0.98 },
              stroke: C,
              strokeWidth: 1.6,
              strokeDasharray: `3 2`,
              opacity: 0.95,
            })),
          ],
          M = a
            ? []
            : [
                {
                  x: i.expectedSuccesses,
                  y: u * 0.92,
                  label: `μ = np = ${k(n, i.expectedSuccesses, 2)}`,
                  labelStyle: `derived_pill`,
                  appearance: {
                    fill: `transparent`,
                    stroke: `transparent`,
                    radius: 0,
                  },
                },
              ],
          N =
            i.event === `at_most`
              ? n.formatMessage(
                  {
                    id: `learningBlock.normalApproximationToBinomial.atMostSummary`,
                    defaultMessage: `at most {count}, with upper boundary {boundary}`,
                  },
                  {
                    count: i.success_count,
                    boundary: k(n, i.upperBoundary ?? 0, 1),
                  },
                )
              : i.event === `at_least`
                ? n.formatMessage(
                    {
                      id: `learningBlock.normalApproximationToBinomial.atLeastSummary`,
                      defaultMessage: `at least {count}, with lower boundary {boundary}`,
                    },
                    {
                      count: i.success_count,
                      boundary: k(n, i.lowerBoundary ?? 0, 1),
                    },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.normalApproximationToBinomial.exactlySummary`,
                      defaultMessage: `exactly {count}, from {lower} to {upper}`,
                    },
                    {
                      count: i.success_count,
                      lower: k(n, i.lowerBoundary ?? 0, 1),
                      upper: k(n, i.upperBoundary ?? 0, 1),
                    },
                  ),
          P = n.formatMessage(
            {
              id: `learningBlock.normalApproximationToBinomial.visualizationSummary`,
              defaultMessage: `Binomial probability histogram for {trials, plural, one {# trial} other {# trials}} with success probability {probability}, overlaid with a normal curve centered at {mean} with standard deviation {sd}. The selected event is {event}. Exact probability {exact}; corrected normal approximation {approx}.`,
            },
            {
              trials: i.trials,
              probability: k(n, i.success_probability, 3),
              mean: k(n, i.expectedSuccesses, 2),
              sd: k(n, i.standardDeviation, 2),
              event: N,
              exact: A(n, i.exactProbability),
              approx: A(n, i.approximateProbability),
            },
          );
        return (0, S.jsx)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary w-full`,
          children: (0, S.jsx)(m, {
            ...g(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: o, xMax: s, yMin: 0, yMax: u },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `matching-normal`,
                kind: `polyline`,
                points: d,
                stroke: w,
                strokeWidth: a ? 2 : 2.5,
              },
            ],
            polygons: [...h, ...y],
            segments: j,
            points: M,
            ariaLabel: P,
            showCoordinateTooltip: !1,
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.normalApproximationToBinomial.countAxis`,
                  defaultMessage: `Success count`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.normalApproximationToBinomial.probabilityAxis`,
                  defaultMessage: `Probability`,
                }),
          }),
        });
      }));
  }))();
}
I();
export {
  P as NormalApproximationCaption,
  N as NormalApproximationControls,
  F as NormalApproximationVisualization,
};
//# sourceMappingURL=visualization-8dca1f7bab0d.js.map
