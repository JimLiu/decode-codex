import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { a as o, n as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as b, r as x, t as S } from "./button-a9047f567576.js";
import {
  a as C,
  i as w,
  n as T,
  r as E,
  s as D,
  t as O,
} from "./model-7e5397a87b87.js";
var k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (l(),
      (k = i()),
      n(),
      x(),
      u(),
      m(),
      g(),
      v(),
      s(),
      D(),
      (A = a()),
      (j = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.bootstrapDistribution.statistic`,
            defaultMessage: `{statistic, select, mean {mean} median {median} proportion {proportion} other {statistic}}`,
          },
          { statistic: t },
        )),
      (M = (e, t, n) =>
        t === `proportion`
          ? e.formatNumber(n, { style: `percent`, maximumFractionDigits: 1 })
          : e.formatNumber(n, { maximumFractionDigits: 2 })),
      (N = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: 1,
        })),
      (P = ({
        label: e,
        values: t,
        statistic: n,
        result: i,
        accent: a = !1,
      }) => {
        let o = r();
        return (0, A.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-1`,
          children: [
            (0, A.jsxs)(`div`, {
              className: `flex min-w-0 items-baseline justify-between gap-2`,
              children: [
                (0, A.jsx)(`span`, {
                  className: `text-token-text-secondary min-w-0 text-xs font-semibold`,
                  children: e,
                }),
                (0, A.jsx)(`span`, {
                  className: `text-token-text-primary min-w-0 text-right text-xs font-semibold`,
                  children: i,
                }),
              ],
            }),
            (0, A.jsx)(`div`, {
              className: `grid min-w-0 grid-cols-8 gap-1`,
              children: t.map((e, t) =>
                (0, A.jsx)(
                  `span`,
                  {
                    className: `flex h-5 min-w-0 items-center justify-center rounded-full text-xs`,
                    style: {
                      backgroundColor: a
                        ? `var(--learning-block-accent-surface)`
                        : `var(--bg-secondary)`,
                      color: `var(--text-primary)`,
                    },
                    children: o.formatNumber(e, {
                      maximumFractionDigits: n === `proportion` ? 0 : 2,
                    }),
                  },
                  `${t}-${e}`,
                ),
              ),
            }),
          ],
        });
      }),
      (F = ({ values: e }) => {
        let n = r(),
          i = w(e);
        return (0, A.jsx)(p, {
          children: (0, A.jsx)(d, {
            children:
              i.statistics.length === 0
                ? (0, A.jsx)(t, {
                    id: `learningBlock.bootstrapDistribution.emptyCaption`,
                    defaultMessage: `Generate resamples to build the distribution`,
                  })
                : (0, A.jsx)(t, {
                    id: `learningBlock.bootstrapDistribution.caption`,
                    defaultMessage: `{confidence} CI: {lower}–{upper} · SE ≈ {standardError}`,
                    values: {
                      confidence: N(n, i.confidenceLevel),
                      lower: M(n, i.statistic, i.lower),
                      upper: M(n, i.statistic, i.upper),
                      standardError: M(n, i.statistic, i.standardError),
                    },
                  }),
          }),
        });
      }),
      (I = ({ values: e, setValues: n }) => {
        let i = r(),
          a = w(e),
          s = o(`bootstrap-distribution-${a.statistic}`),
          l = T - a.statistics.length,
          u = Math.min(100, l),
          d = h(O.map((e, t) => ({ value: t, label: N(i, e) }))),
          p = (e) => {
            (0, k.startTransition)(() => {
              n((t) => E(t, e, s), c.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED);
            });
          };
        return (0, A.jsxs)(f, {
          screenReaderContent: i.formatMessage(
            {
              id: `learningBlock.bootstrapDistribution.controlsHelp`,
              defaultMessage: `Choose the central confidence level, then generate same-size bootstrap resamples with replacement. Each resample contributes one statistic to the histogram. Up to {maximum} resamples are retained.`,
            },
            { maximum: i.formatNumber(T) },
          ),
          children: [
            (0, A.jsx)(_, {
              inputs: [
                {
                  min: 0,
                  max: O.length - 1,
                  step: 1,
                  value: O.indexOf(a.confidenceLevel),
                  variable: i.formatMessage({
                    id: `learningBlock.bootstrapDistribution.confidence`,
                    defaultMessage: `Confidence`,
                  }),
                  variableFormat: `text`,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.bootstrapDistribution.confidenceAria`,
                    defaultMessage: `Central confidence level`,
                  }),
                  options: d,
                  onChange: (e) => {
                    let t = O[Math.round(e)];
                    n(
                      (e) => ({ ...e, confidenceLevel: t }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                },
              ],
            }),
            (0, A.jsxs)(b, {
              columns: 2,
              role: `group`,
              "aria-label": i.formatMessage({
                id: `learningBlock.bootstrapDistribution.actions`,
                defaultMessage: `Bootstrap resampling actions`,
              }),
              children: [
                (0, A.jsx)(S, {
                  onClick: () => p(1),
                  disabled: l === 0,
                  children: (0, A.jsx)(t, {
                    id: `learningBlock.bootstrapDistribution.addOne`,
                    defaultMessage: `Resample once`,
                  }),
                }),
                (0, A.jsx)(S, {
                  onClick: () => p(u),
                  disabled: l === 0,
                  children: (0, A.jsx)(t, {
                    id: `learningBlock.bootstrapDistribution.addHundred`,
                    defaultMessage: `Add {count} resamples`,
                    values: { count: i.formatNumber(u || 100) },
                  }),
                }),
                (0, A.jsx)(S, {
                  onClick: () => {
                    (0, k.startTransition)(() => {
                      n(
                        () => C(a.statistic),
                        c.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED,
                      );
                    });
                  },
                  disabled: a.statistics.length === 0,
                  children: (0, A.jsx)(t, {
                    id: `learningBlock.bootstrapDistribution.reset`,
                    defaultMessage: `Start over`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (L = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = w(e),
          o = j(i, a.statistic),
          s = n === `thumbnail`,
          c = a.statistics.length,
          l = (a.binMax - a.binMin) / a.binCounts.length,
          u = Math.min(
            a.binCounts.length - 1,
            Math.max(
              0,
              Math.floor((a.latestStatistic - a.binMin) / Math.max(l, 1e-9)),
            ),
          ),
          d = Math.max(2, a.maxCount * 1.28),
          f = c ? (a.lowerTailCount / c) * 100 : 0,
          p = c ? (a.centralCount / c) * 100 : 0,
          m = c ? (a.upperTailCount / c) * 100 : 0,
          h = i.formatMessage(
            {
              id: `learningBlock.bootstrapDistribution.visualAria`,
              defaultMessage: `Bootstrap distribution of the sample {statistic}. The fixed observed sample has {sampleSizeCount, plural, one {{sampleSize} observation} other {{sampleSize} observations}} and {statistic} {observed}. {count} same-size resamples give a {confidence} percentile interval from {lower} to {upper}. The realized fractions are {lowerTail} below, {central} inside, and {upperTail} above the interval. Latest resample {statistic}: {latest}.`,
            },
            {
              statistic: o,
              sampleSize: i.formatNumber(a.observed.length),
              sampleSizeCount: a.observed.length,
              observed: M(i, a.statistic, a.observedStatistic),
              count: i.formatNumber(c),
              confidence: N(i, a.confidenceLevel),
              lower: M(i, a.statistic, a.lower),
              upper: M(i, a.statistic, a.upper),
              lowerTail: N(i, f),
              central: N(i, p),
              upperTail: N(i, m),
              latest: M(i, a.statistic, a.latestStatistic),
            },
          ),
          g = a.binCounts.flatMap((e, t) => {
            let n = a.binTailCounts[t],
              r = a.binMin + t * l,
              i = r + l,
              o = [];
            return (
              n > 0 &&
                o.push({
                  kind: `highlight`,
                  points: [
                    { x: r, y: 0 },
                    { x: r, y: n },
                    { x: i, y: n },
                    { x: i, y: 0 },
                  ],
                  fill: `var(--learning-block-color-companion)`,
                  opacity: 0.62,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: 1,
                }),
              e > n &&
                o.push({
                  kind: `highlight`,
                  points: [
                    { x: r, y: n },
                    { x: r, y: e },
                    { x: i, y: e },
                    { x: i, y: n },
                  ],
                  fill: `var(--learning-block-color-primary)`,
                  opacity: 0.84,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: 1,
                }),
              o
            );
          }),
          _ = c
            ? [
                {
                  from: { x: a.lower, y: 0 },
                  to: { x: a.lower, y: d },
                  kind: `guide`,
                  stroke: `var(--learning-block-accent)`,
                  strokeWidth: s ? 1.5 : 2,
                  strokeDasharray: `0`,
                  opacity: 0.95,
                },
                {
                  from: { x: a.upper, y: 0 },
                  to: { x: a.upper, y: d },
                  kind: `guide`,
                  stroke: `var(--learning-block-accent)`,
                  strokeWidth: s ? 1.5 : 2,
                  strokeDasharray: `0`,
                  opacity: 0.95,
                },
                {
                  from: { x: a.observedStatistic, y: 0 },
                  to: { x: a.observedStatistic, y: d },
                  kind: `guide`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: s ? 1 : 1.5,
                  opacity: 0.9,
                },
              ]
            : [
                {
                  from: { x: a.observedStatistic, y: 0 },
                  to: { x: a.observedStatistic, y: d },
                  kind: `guide`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: s ? 1 : 1.5,
                  opacity: 0.9,
                },
              ],
          v =
            c > 0 && !s
              ? [
                  {
                    x: a.latestStatistic,
                    y: Math.min(d * 0.88, a.binCounts[u] + d * 0.08),
                    label: i.formatMessage({
                      id: `learningBlock.bootstrapDistribution.latest`,
                      defaultMessage: `Latest`,
                    }),
                    labelPosition:
                      a.latestStatistic <
                      a.binMin + (a.binMax - a.binMin) * 0.32
                        ? `right`
                        : `above`,
                    labelStyle: `background_text`,
                    style: `dot`,
                    appearance: {
                      fill: `var(--learning-block-accent)`,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: 1.5,
                      radius: 4,
                    },
                  },
                ]
              : [],
          b = (0, A.jsx)(y, {
            presentationMode: n,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: a.binMin, xMax: a.binMax, yMin: 0, yMax: d },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !0,
            },
            polygons: g,
            segments: _,
            points: v,
            showCoordinateTooltip: !1,
            xAxisLabel: s
              ? void 0
              : i.formatMessage(
                  {
                    id: `learningBlock.bootstrapDistribution.xAxis`,
                    defaultMessage: `Sample {statistic}`,
                  },
                  { statistic: o },
                ),
            xAxisLabelFormat: `text`,
            yAxisLabel: s
              ? void 0
              : i.formatMessage({
                  id: `learningBlock.bootstrapDistribution.count`,
                  defaultMessage: `Count`,
                }),
            yAxisLabelFormat: `text`,
            formatCoordinateValue: (e) => M(i, a.statistic, e),
            ariaLabel: h,
          });
        return s
          ? b
          : (0, A.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full flex-col gap-1.5`,
              children: [
                (0, A.jsxs)(`div`, {
                  className: `flex flex-col gap-1.5`,
                  children: [
                    (0, A.jsx)(P, {
                      label: i.formatMessage({
                        id: `learningBlock.bootstrapDistribution.observed`,
                        defaultMessage: `Observed`,
                      }),
                      values: a.observed,
                      statistic: a.statistic,
                      result: i.formatMessage(
                        {
                          id: `learningBlock.bootstrapDistribution.observedResult`,
                          defaultMessage: `{statistic}: {value}`,
                        },
                        {
                          statistic: o,
                          value: M(i, a.statistic, a.observedStatistic),
                        },
                      ),
                    }),
                    (0, A.jsx)(P, {
                      label: i.formatMessage({
                        id: `learningBlock.bootstrapDistribution.resample`,
                        defaultMessage: `Resample`,
                      }),
                      values: a.latestResample,
                      statistic: a.statistic,
                      result: i.formatMessage(
                        {
                          id: `learningBlock.bootstrapDistribution.resampleResult`,
                          defaultMessage: `{statistic}: {value}`,
                        },
                        {
                          statistic: o,
                          value: M(i, a.statistic, a.latestStatistic),
                        },
                      ),
                      accent: !0,
                    }),
                  ],
                }),
                (0, A.jsxs)(`div`, {
                  className: `flex min-h-7 flex-col justify-end gap-0.5 text-xs`,
                  children: [
                    (0, A.jsx)(`span`, {
                      className: `text-token-text-secondary font-semibold`,
                      children: (0, A.jsx)(t, {
                        id: `learningBlock.bootstrapDistribution.histogramTitle`,
                        defaultMessage: `{count} bootstrap {statistic}s`,
                        values: { statistic: o, count: i.formatNumber(c) },
                      }),
                    }),
                    c > 0
                      ? (0, A.jsx)(`span`, {
                          className: `text-token-text-tertiary`,
                          children: (0, A.jsx)(t, {
                            id: `learningBlock.bootstrapDistribution.realizedFractions`,
                            defaultMessage: `Actual: {lower} · {central} · {upper}`,
                            values: {
                              lower: N(i, f),
                              central: N(i, p),
                              upper: N(i, m),
                            },
                          }),
                        })
                      : (0, A.jsx)(`span`, {
                          className: `text-token-text-tertiary`,
                          children: (0, A.jsx)(t, {
                            id: `learningBlock.bootstrapDistribution.emptyHistogram`,
                            defaultMessage: `Waiting for the first bootstrap statistic`,
                          }),
                        }),
                  ],
                }),
                b,
              ],
            });
      }));
  }))();
}
R();
export {
  F as BootstrapDistributionCaption,
  I as BootstrapDistributionControls,
  L as BootstrapDistributionVisualization,
};
//# sourceMappingURL=visualization-61466e3fae3a.js.map
