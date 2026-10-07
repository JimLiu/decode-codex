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
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as v, r as y, t as b } from "./button-a9047f567576.js";
import {
  a as x,
  i as S,
  l as C,
  n as w,
  o as T,
  r as E,
  s as D,
  t as O,
  u as k,
} from "./model-935d6fe1930e.js";
var A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (l(),
      (A = i()),
      n(),
      y(),
      u(),
      m(),
      g(),
      s(),
      T(),
      (j = a()),
      (M = 2.58),
      (N = 0.52),
      (P = 1.92),
      (F = 0.16),
      (I = 1.06),
      (L = 0.88),
      (R = {
        fill: `transparent`,
        stroke: `transparent`,
        text: `var(--text-primary)`,
      }),
      (z = (e, t, n, r) => ({
        points: [
          { x: e[0]?.x ?? 0, y: t },
          ...e,
          { x: e.at(-1)?.x ?? 0, y: t },
        ],
        fill: n,
        opacity: r,
      })),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = S(e),
          i = (e) =>
            t.formatNumber(e, { maximumFractionDigits: 2, useGrouping: !1 });
        return (0, j.jsx)(p, {
          children: (0, j.jsx)(d, {
            format: `katex`,
            children: `SE(\\bar{x})=\\frac{${i(n.population_standard_deviation)}}{\\sqrt{${n.sample_size}}}\\approx ${i(n.standardError)}`,
          }),
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = o(`sampling-distribution`),
          s = S(e),
          l = (e) =>
            n(
              (t) => D({ ...t, ...e }),
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            ),
          u = (e) =>
            (0, A.startTransition)(() => {
              n(
                (t) => E(t, e, a),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
        return (0, j.jsxs)(f, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.samplingDistribution.controlsDescription`,
            defaultMessage: `Choose the population shape and sample size. Drawing one or twenty samples adds one mean per sample; changing either setting or resetting clears the recorded means.`,
          }),
          children: [
            (0, j.jsx)(h, {
              inputs: [
                {
                  min: 0,
                  max: 1,
                  step: 1,
                  value: s.population_shape === `normal` ? 0 : 1,
                  options: [
                    {
                      value: 0,
                      label: i.formatMessage({
                        id: `learningBlock.samplingDistribution.normal`,
                        defaultMessage: `Normal`,
                      }),
                    },
                    {
                      value: 1,
                      label: i.formatMessage({
                        id: `learningBlock.samplingDistribution.skewed`,
                        defaultMessage: `Right-skewed`,
                      }),
                    },
                  ],
                  variable: i.formatMessage({
                    id: `learningBlock.samplingDistribution.population`,
                    defaultMessage: `Shape`,
                  }),
                  variableFormat: `text`,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.samplingDistribution.populationAria`,
                    defaultMessage: `Population shape`,
                  }),
                  onChange: (e) =>
                    l({
                      population_shape: e === 0 ? `normal` : `right-skewed`,
                    }),
                },
                {
                  min: 2,
                  max: 100,
                  step: 1,
                  value: s.sample_size,
                  formatValueForInput: (e) =>
                    i.formatNumber(e, {
                      maximumFractionDigits: 0,
                      useGrouping: !1,
                    }),
                  variable: i.formatMessage({
                    id: `learningBlock.samplingDistribution.sampleSize`,
                    defaultMessage: `Sample size · n`,
                  }),
                  variableFormat: `text`,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.samplingDistribution.sampleSizeAria`,
                    defaultMessage: `Observations in each sample`,
                  }),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.samplingDistribution.sampleSizeAriaValue`,
                      defaultMessage: `{count, plural, one {# observation} other {# observations}} in each sample`,
                    },
                    { count: s.sample_size },
                  ),
                  onChange: (e) => l({ sample_size: Math.round(e) }),
                },
              ],
            }),
            (0, j.jsxs)(v, {
              columns: 2,
              role: `group`,
              "aria-label": i.formatMessage({
                id: `learningBlock.samplingDistribution.actionsAria`,
                defaultMessage: `Sampling actions`,
              }),
              children: [
                (0, j.jsx)(b, {
                  onClick: () => u(1),
                  children: (0, j.jsx)(t, {
                    id: `learningBlock.samplingDistribution.drawOne`,
                    defaultMessage: `Draw 1 sample`,
                  }),
                }),
                (0, j.jsx)(b, {
                  onClick: () => u(20),
                  children: (0, j.jsx)(t, {
                    id: `learningBlock.samplingDistribution.drawTwenty`,
                    defaultMessage: `Draw 20 samples`,
                  }),
                }),
                (0, j.jsx)(b, {
                  onClick: () => l({}),
                  disabled: s.repetitions === 0,
                  children: (0, j.jsx)(t, {
                    id: `learningBlock.samplingDistribution.reset`,
                    defaultMessage: `Reset`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = i.population_mean + w * i.population_standard_deviation,
          s = i.population_mean + O * i.population_standard_deviation,
          c = (0, A.useMemo)(
            () =>
              x({
                density: (e) => C(i.population_shape, e),
                populationMean: i.population_mean,
                populationStandardDeviation: i.population_standard_deviation,
                baseline: M,
                height: N,
              }),
            [
              i.population_mean,
              i.population_shape,
              i.population_standard_deviation,
            ],
          ),
          l = (0, A.useMemo)(
            () =>
              x({
                density: (e) => k(i.population_shape, e, i.sample_size),
                populationMean: i.population_mean,
                populationStandardDeviation: i.population_standard_deviation,
                baseline: F,
                height: I,
              }),
            [
              i.population_mean,
              i.population_shape,
              i.population_standard_deviation,
              i.sample_size,
            ],
          ),
          u = Math.max(...i.histogramCounts, 1),
          d = (s - o) / 96,
          f = i.histogramCounts.flatMap((e, t) => {
            if (e === 0 || a) return [];
            let n = o + t * d,
              r = n + d,
              i = F + (e / u) * L;
            return [
              {
                points: [
                  { x: n, y: F },
                  { x: n, y: i },
                  { x: r, y: i },
                  { x: r, y: F },
                ],
                fill: `var(--learning-block-color-primary)`,
                opacity: 0.74,
              },
            ];
          }),
          p = i.sample_size > 30 ? 7 : 3,
          m = [...i.latestSample]
            .sort((e, t) => e - t)
            .map((e, t) => ({ x: e, y: P + ((t % p) - (p - 1) / 2) * 0.055 })),
          h = [
            {
              id: `population`,
              kind: `polyline`,
              points: c,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: a ? 2.6 : 2.2,
            },
            {
              id: `sampling-reference`,
              kind: `polyline`,
              points: l,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: a ? 2.6 : 2.2,
              strokeDasharray: a ? void 0 : `5 3`,
            },
            ...(!a && m.length > 0
              ? [
                  {
                    id: `observations`,
                    kind: `point-collection`,
                    points: m,
                    radius: i.sample_size > 30 ? 2.6 : 3.2,
                    fill: `var(--learning-block-color-secondary)`,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: 1,
                  },
                ]
              : []),
          ],
          g = [
            z(c, M, `var(--learning-block-color-secondary)`, 0.18),
            z(l, F, `var(--learning-block-accent-surface)`, 0.74),
            ...f,
          ],
          v = [
            {
              from: { x: o, y: M },
              to: { x: s, y: M },
              kind: `axis`,
              stroke: `var(--learning-block-color-secondary)`,
              opacity: 0.66,
            },
            {
              from: { x: o, y: F },
              to: { x: s, y: F },
              kind: `axis`,
              stroke: `var(--learning-block-color-primary)`,
              opacity: 0.7,
            },
            {
              from: { x: i.population_mean, y: F },
              to: { x: i.population_mean, y: 3.1 },
              kind: `guide`,
              stroke: `var(--text-tertiary)`,
              strokeDasharray: `4 4`,
              opacity: 0.7,
            },
          ];
        if (!a) {
          let e = i.population_mean + i.standardError;
          v.push(
            {
              from: { x: i.population_mean, y: 1.34 },
              to: { x: e, y: 1.34 },
              kind: `measurement`,
              label: `SE`,
              labelPlacement: `below`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: 1.8,
            },
            {
              from: { x: e, y: 1.28 },
              to: { x: e, y: 1.4 },
              kind: `measurement`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: 1.8,
            },
          );
        }
        !a &&
          i.latestMean != null &&
          v.push({
            from: { x: i.latestMean, y: 1.66 },
            to: { x: i.latestMean, y: F },
            kind: `guide`,
            stroke: `var(--learning-block-accent)`,
            strokeDasharray: `3 3`,
            opacity: 0.75,
          });
        let y = [
            {
              x: i.population_mean,
              y: M,
              label: `μ`,
              labelPosition: `right`,
              labelStyle: `foreground_text`,
              labelPillColorOverride: R,
              appearance: {
                fill: `transparent`,
                radius: 0,
                stroke: `transparent`,
                strokeWidth: 0,
              },
            },
            ...(!a && i.latestMean != null
              ? [
                  {
                    x: i.latestMean,
                    y: P,
                    label: `x̄`,
                    labelPosition: `right`,
                    labelStyle: `foreground_text`,
                    labelPillColorOverride: R,
                    appearance: {
                      fill: `var(--learning-block-accent)`,
                      radius: 3.5,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: 1.5,
                    },
                  },
                  {
                    x: i.latestMean,
                    y: F,
                    appearance: {
                      fill: `var(--learning-block-accent)`,
                      radius: 3.5,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: 1.5,
                    },
                  },
                ]
              : []),
          ],
          b = n.formatMessage({
            id: `learningBlock.samplingDistribution.populationTitle`,
            defaultMessage: `Population`,
          }),
          T =
            i.latestMean == null
              ? n.formatMessage({
                  id: `learningBlock.samplingDistribution.emptySampleTitle`,
                  defaultMessage: `Current sample · empty`,
                })
              : n.formatMessage(
                  {
                    id: `learningBlock.samplingDistribution.sampleTitle`,
                    defaultMessage: `Current sample · n = {size}`,
                  },
                  { size: i.sample_size },
                ),
          E = n.formatMessage(
            {
              id: `learningBlock.samplingDistribution.meansTitle`,
              defaultMessage: `Sample means · {count, plural, =0 {none yet} other {#}} · reference`,
            },
            { count: i.repetitions },
          ),
          D = a
            ? []
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: 3.25,
                  label: b,
                  line: `none`,
                  anchor: `left`,
                  offsetPx: 0,
                  labelStyle: `foreground_text`,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: 2.28,
                  label: T,
                  line: `none`,
                  anchor: `left`,
                  offsetPx: 0,
                  labelStyle: `foreground_text`,
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: 1.6,
                  label: E,
                  line: `none`,
                  anchor: `left`,
                  offsetPx: 0,
                  labelStyle: `foreground_text`,
                },
              ],
          B =
            i.population_shape === `normal`
              ? n.formatMessage({
                  id: `learningBlock.samplingDistribution.normalLabel`,
                  defaultMessage: `normal`,
                })
              : n.formatMessage({
                  id: `learningBlock.samplingDistribution.skewedLabel`,
                  defaultMessage: `right-skewed`,
                }),
          V = (e) =>
            n.formatNumber(e, { maximumFractionDigits: 2, useGrouping: !1 }),
          H =
            i.latestMean == null
              ? n.formatMessage({
                  id: `learningBlock.samplingDistribution.emptySampleAria`,
                  defaultMessage: `No sample has been drawn yet.`,
                })
              : n.formatMessage(
                  {
                    id: `learningBlock.samplingDistribution.currentSampleAria`,
                    defaultMessage: `The current sample has {size, plural, one {# observation} other {# observations}} and mean {mean}.`,
                  },
                  { size: i.sample_size, mean: V(i.latestMean) },
                ),
          U = n.formatMessage(
            {
              id: `learningBlock.samplingDistribution.visualizationAria`,
              defaultMessage: `{shape} population with mean {mean} and standard deviation {sd}. {sampleSummary} {repetitions, plural, =0 {No sample means have been recorded.} one {One sample mean has been recorded.} other {# sample means have been recorded.}} The reference curve is centered at the population mean with standard error {se}.`,
            },
            {
              shape: B,
              mean: V(i.population_mean),
              sd: V(i.population_standard_deviation),
              sampleSummary: H,
              repetitions: i.repetitions,
              se: V(i.standardError),
            },
          );
        return (0, j.jsx)(_, {
          viewport: {
            mode: `bounds`,
            bounds: { xMin: o, xMax: s, yMin: 0, yMax: 3.42 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: h,
          polygons: g,
          segments: v,
          points: y,
          annotations: D,
          ariaLabel: U,
          presentationMode: t,
          showAxisLabels: !1,
          showCoordinateTooltip: !1,
          targetGridSpacingPx: 240,
        });
      }));
  }))();
}
U();
export {
  B as SamplingDistributionCaption,
  V as SamplingDistributionControls,
  H as SamplingDistributionVisualization,
};
//# sourceMappingURL=visualization-4c170fb67fad.js.map
