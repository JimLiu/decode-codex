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
import {
  a as v,
  c as y,
  i as b,
  l as x,
  n as S,
  o as C,
  r as w,
  s as T,
  t as E,
  u as D,
} from "./model-a66b5ddc2f62.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (s(),
      (O = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      x(),
      (k = a()),
      (A = [
        `color-mix(in srgb, var(--learning-block-color-primary) 84%, var(--text-primary))`,
        `color-mix(in srgb, var(--learning-block-color-secondary) 84%, var(--text-primary))`,
        `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`,
        `color-mix(in srgb, var(--learning-block-color-third) 84%, var(--text-primary))`,
        `color-mix(in srgb, var(--learning-block-color-fourth) 84%, var(--text-primary))`,
        `var(--text-secondary)`,
      ]),
      (j = `var(--learning-block-accent)`),
      (M = `color-mix(in srgb, var(--learning-block-accent) 54%, transparent)`),
      (N = 1e-4),
      (P = (e) => {
        let t = S.indexOf(e);
        return t < 0 ? `var(--text-secondary)` : A[t];
      }),
      (F = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (I = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 4,
          minimumFractionDigits: 4,
          useGrouping: !1,
        })),
      (L = (e) => e > 0 && e < N),
      (R = (e, t) =>
        L(t)
          ? e.formatMessage(
              {
                id: `learningBlock.chiSquareDistribution.smallProbabilityDescription`,
                defaultMessage: `less than {threshold}`,
              },
              { threshold: I(e, N) },
            )
          : e.formatMessage(
              {
                id: `learningBlock.chiSquareDistribution.probabilityDescription`,
                defaultMessage: `approximately {probability}`,
              },
              { probability: I(e, t) },
            )),
      (z = (e, t) =>
        t === `above-density-scale`
          ? e.formatMessage({
              id: `learningBlock.chiSquareDistribution.aboveDensityScale`,
              defaultMessage: `The df 1 curve rises beyond the density scale near zero`,
            })
          : t === `beyond-horizontal-axis`
            ? e.formatMessage({
                id: `learningBlock.chiSquareDistribution.beyondHorizontalAxis`,
                defaultMessage: `The shaded tail continues beyond the horizontal axis`,
              })
            : ``),
      (B = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = D(e);
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.chiSquareDistribution.controlsDescription`,
            defaultMessage: `Choose degrees of freedom and move the observed chi-square value to compare the selected upper-tail probability.`,
          }),
          children: (0, k.jsx)(p, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.chiSquareDistribution.dfControlLabel`,
                  defaultMessage: `df`,
                }),
                variableFormat: `text`,
                min: E.min,
                max: E.max,
                step: 1,
                value: a.degrees_of_freedom,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.chiSquareDistribution.dfAccessibleLabel`,
                  defaultMessage: `Degrees of freedom`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.chiSquareDistribution.dfAccessibleValue`,
                    defaultMessage: `{value, plural, one {# degree of freedom} other {# degrees of freedom}}`,
                  },
                  { value: a.degrees_of_freedom },
                ),
                onChange: (e) =>
                  n(
                    { ...a, degrees_of_freedom: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `\\chi^2`,
                variableFormat: `katex`,
                min: w.min,
                max: w.max,
                step: b,
                value: a.observed_value,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.chiSquareDistribution.observedAccessibleLabel`,
                  defaultMessage: `Observed chi-square value`,
                }),
                onChange: (e) =>
                  n(
                    { ...a, observed_value: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (V = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = C(e),
          i = L(n.upperTailProbability),
          a = I(t, i ? N : n.upperTailProbability),
          o = z(t, n.plotContinuation);
        return (0, k.jsxs)(d, {
          children: [
            (0, k.jsx)(l, {
              format: `katex`,
              content: `P\\!\\left(\\chi^2_{${n.degrees_of_freedom}} \\ge ${F(t, n.observed_value)}\\right) ${i ? `<` : `\\approx`} ${a}`,
            }),
            o ? (0, k.jsx)(l, { content: o }) : null,
          ],
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = C(e),
          a = t === `thumbnail`,
          o = (0, O.useMemo)(
            () =>
              a
                ? [i.degrees_of_freedom]
                : S.includes(i.degrees_of_freedom)
                  ? [...S]
                  : [...S, i.degrees_of_freedom].sort((e, t) => e - t),
            [i.degrees_of_freedom, a],
          ),
          s = (0, O.useMemo)(
            () =>
              o.map((e) => ({
                id: `chi-square-${e}`,
                label: n.formatMessage(
                  {
                    id: `learningBlock.chiSquareDistribution.legendLabel`,
                    defaultMessage: `df {df}`,
                  },
                  { df: e },
                ),
                kind: `polyline`,
                points: T(e),
                stroke: e === i.degrees_of_freedom ? j : P(e),
                strokeWidth: e === i.degrees_of_freedom ? 3.1 : 2.2,
                opacity: e === i.degrees_of_freedom ? 1 : 0.9,
              })),
            [i.degrees_of_freedom, o, n],
          ),
          c = (0, O.useMemo)(
            () => y(i.observed_value, i.degrees_of_freedom),
            [i.degrees_of_freedom, i.observed_value],
          ),
          l = F(n, i.observed_value),
          u = R(n, i.upperTailProbability),
          d = z(n, i.plotContinuation),
          f = Math.min(
            Math.max(i.densityAtObserved, a ? 0.14 : 0.12),
            v - 0.12,
          ),
          p = n.formatMessage(
            {
              id: `learningBlock.chiSquareDistribution.visualizationDescription`,
              defaultMessage: `Chi-square density curves start at zero and extend to the right. The selected curve has {df, plural, one {# degree of freedom} other {# degrees of freedom}}. At observed value {observed}, the shaded area to the right is the upper-tail probability, {probability}. {continuation}`,
            },
            {
              df: i.degrees_of_freedom,
              observed: l,
              probability: u,
              continuation: d,
            },
          ),
          m = n.formatMessage({
            id: `learningBlock.chiSquareDistribution.densityAxisLabel`,
            defaultMessage: `Density`,
          });
        return (0, k.jsx)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: a
            ? `text-token-text-primary h-full w-full`
            : `text-token-text-primary w-full min-w-0`,
          children: (0, k.jsx)(h, {
            ..._(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 40, yMin: 0, yMax: v },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: s,
            polygons: [{ points: c, fill: M, opacity: 1 }],
            segments: [
              {
                from: { x: i.observed_value, y: 0 },
                to: { x: i.observed_value, y: f },
                stroke: j,
                strokeWidth: a ? 3 : 2,
              },
            ],
            points: a
              ? []
              : [
                  {
                    x: i.observed_value,
                    y: f,
                    variableName: `χ²`,
                    label: l,
                    labelStyle: `derived_pill`,
                  },
                ],
            legend: a
              ? void 0
              : [
                  ...S.map((e) => ({
                    label: n.formatMessage(
                      {
                        id: `learningBlock.chiSquareDistribution.legendLabel`,
                        defaultMessage: `df {df}`,
                      },
                      { df: e },
                    ),
                    stroke: e === i.degrees_of_freedom ? j : P(e),
                    active: e === i.degrees_of_freedom,
                  })),
                  {
                    label: n.formatMessage({
                      id: `learningBlock.chiSquareDistribution.legend.selected`,
                      defaultMessage: `Selected`,
                    }),
                    stroke: j,
                    active: !S.includes(i.degrees_of_freedom),
                  },
                ],
            ariaLabel: p,
            showCoordinateTooltip: !1,
            xAxisLabel: a ? void 0 : `χ²`,
            yAxisLabel: a ? void 0 : m,
          }),
        });
      }));
  }))();
}
U();
export {
  V as ChiSquareDistributionCaption,
  B as ChiSquareDistributionControls,
  H as ChiSquareDistributionVisualization,
};
//# sourceMappingURL=visualization-2964e484a051.js.map
