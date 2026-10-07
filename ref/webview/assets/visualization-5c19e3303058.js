import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
import { a as h, n as g } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, t as b } from "./type-8848a63b92ff.js";
var x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (b(),
      (x = y.parameters.initial_mean_difference),
      (S = y.parameters.pooled_standard_deviation),
      (C = { baseMin: x.min, baseMax: x.max, step: 0.1 }),
      (w = { baseMin: S.min, baseMax: S.max, step: 0.05 }),
      (T = (e, t, n) => Math.min(Math.max(e, t), n)),
      (E = (e, t) =>
        T(
          Number.isFinite(e) ? (e ?? t.defaultValue) : t.defaultValue,
          t.min,
          t.max,
        )),
      (D = (e) => {
        if (e === 0) return 0;
        let t = e < 0 ? -1 : 1,
          n = Math.abs(e),
          r = 1 / (1 + 0.3275911 * n);
        return (
          t *
          (1 -
            ((((1.061405429 * r - 1.453152027) * r + 1.421413741) * r -
              0.284496736) *
              r +
              0.254829592) *
              r *
              Math.exp(-n * n))
        );
      }),
      (O = (e) => 0.5 * (1 + D(e / Math.sqrt(2)))),
      (k = (e) => {
        let t = Math.abs(e) + 2 ** -52;
        return t < 0.2
          ? `belowSmall`
          : t < 0.5
            ? `small`
            : t < 0.8
              ? `medium`
              : `large`;
      }),
      (A = (e) => {
        let t = E(e.initial_mean_difference, x),
          n = E(e.pooled_standard_deviation, S),
          r = t / n;
        return {
          meanDifference: t,
          pooledStandardDeviation: n,
          mean1: -t / 2,
          mean2: t / 2,
          d: r,
          overlap: T(2 * O(-Math.abs(r) / 2), 0, 1),
        };
      }),
      (j = (e, t, n) =>
        Math.exp(-0.5 * ((e - t) / n) ** 2) / (n * Math.sqrt(2 * Math.PI))));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (o(),
      (N = r()),
      t(),
      g(),
      s(),
      d(),
      p(),
      _(),
      M(),
      (P = i()),
      (F = -7),
      (I = 7),
      (L = 0.58),
      (R = -0.065),
      (z = -0.125),
      (B = -0.2),
      (V = 180),
      (H = {
        group1: `var(--learning-block-color-primary)`,
        group2: `var(--learning-block-color-companion)`,
        overlap: `var(--learning-block-color-third)`,
        measurement: `var(--text-secondary)`,
      }),
      (U = (e, t) =>
        Array.from({ length: 181 }, (n, r) => {
          let i = F + (r / V) * 14;
          return { x: i, y: j(i, e, t) };
        })),
      (W = (e, t, n) => ({
        points: [
          { x: F, y: 0 },
          ...Array.from({ length: 181 }, (r, i) => {
            let a = F + (i / V) * 14;
            return { x: a, y: Math.min(j(a, e, n), j(a, t, n)) };
          }),
          { x: I, y: 0 },
        ],
        fill: H.overlap,
        opacity: 0.34,
      })),
      (G = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (K = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          o = h({
            allowed: x,
            control: C,
            value: e.initial_mean_difference,
            valuesVersion: t,
            onChange: (t) =>
              r(
                { ...e, initial_mean_difference: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
          }),
          s = h({
            allowed: S,
            control: w,
            value: e.pooled_standard_deviation,
            valuesVersion: t,
            onChange: (t) =>
              r(
                { ...e, pooled_standard_deviation: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
          });
        return (0, P.jsx)(l, {
          children: (0, P.jsx)(f, {
            inputs: [
              {
                variable: `\\bar{x}_2-\\bar{x}_1`,
                ...o.inputSelectorProps,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.cohensD.meanDifferenceControl`,
                  defaultMessage: `Signed difference between group 2 and group 1 means`,
                }),
              },
              {
                variable: `s_{\\mathrm{pooled}}`,
                ...s.inputSelectorProps,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.cohensD.pooledSdControl`,
                  defaultMessage: `Pooled within-group standard deviation`,
                }),
              },
            ],
          }),
        });
      }),
      (q = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = A(e),
          i = k(r.d),
          a =
            i === `belowSmall`
              ? t.formatMessage({
                  id: `learningBlock.cohensD.belowSmall`,
                  defaultMessage: `magnitude below the small reference`,
                })
              : i === `small`
                ? t.formatMessage({
                    id: `learningBlock.cohensD.small`,
                    defaultMessage: `magnitude near the small reference`,
                  })
                : i === `medium`
                  ? t.formatMessage({
                      id: `learningBlock.cohensD.medium`,
                      defaultMessage: `magnitude near the medium reference`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.cohensD.large`,
                      defaultMessage: `magnitude at or above the large reference`,
                    });
        return (0, P.jsxs)(u, {
          children: [
            (0, P.jsx)(c, {
              content: `d=\\frac{${G(t, r.meanDifference)}}{${G(t, r.pooledStandardDeviation)}}=${G(t, r.d)}`,
              format: `katex`,
            }),
            (0, P.jsx)(c, {
              content: t.formatMessage(
                {
                  id: `learningBlock.cohensD.interpretation`,
                  defaultMessage: `{benchmark}; about {overlap} overlap`,
                },
                {
                  benchmark: a,
                  overlap: t.formatNumber(r.overlap, {
                    style: `percent`,
                    maximumFractionDigits: 0,
                  }),
                },
              ),
            }),
          ],
        });
      }),
      (J = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = A(e),
          a = t === `thumbnail`,
          o = (0, N.useMemo)(
            () => U(i.mean1, i.pooledStandardDeviation),
            [i.mean1, i.pooledStandardDeviation],
          ),
          s = (0, N.useMemo)(
            () => U(i.mean2, i.pooledStandardDeviation),
            [i.mean2, i.pooledStandardDeviation],
          ),
          c = (0, N.useMemo)(
            () => W(i.mean1, i.mean2, i.pooledStandardDeviation),
            [i.mean1, i.mean2, i.pooledStandardDeviation],
          ),
          l = G(r, i.meanDifference),
          u = G(r, i.pooledStandardDeviation),
          d = r.formatNumber(i.overlap, {
            style: `percent`,
            maximumFractionDigits: 0,
          }),
          f = Math.min(i.mean1, i.mean2),
          p = Math.max(i.mean1, i.mean2),
          h = j(i.mean1, i.mean1, i.pooledStandardDeviation),
          g = [
            {
              id: `group-1`,
              kind: `polyline`,
              points: o,
              stroke: H.group1,
              strokeWidth: a ? 3 : 2.8,
            },
            {
              id: `group-2`,
              kind: `polyline`,
              points: s,
              stroke: H.group2,
              strokeWidth: a ? 3 : 2.8,
            },
          ],
          _ = [
            {
              id: `group-1-mean`,
              from: { x: i.mean1, y: 0 },
              to: { x: i.mean1, y: h },
              kind: `guide`,
              stroke: H.group1,
              strokeWidth: a ? 1.4 : 1.5,
              strokeDasharray: `4 4`,
            },
            {
              id: `group-2-mean`,
              from: { x: i.mean2, y: 0 },
              to: { x: i.mean2, y: h },
              kind: `guide`,
              stroke: H.group2,
              strokeWidth: a ? 1.4 : 1.5,
              strokeDasharray: `4 4`,
            },
            ...(!a && i.meanDifference !== 0
              ? [
                  {
                    id: `mean-difference`,
                    from: { x: f, y: R },
                    to: { x: p, y: R },
                    kind: `measurement`,
                    stroke: H.measurement,
                    strokeWidth: 1.5,
                    label: r.formatMessage(
                      {
                        id: `learningBlock.cohensD.differenceSpan`,
                        defaultMessage: `Δ {difference}`,
                      },
                      { difference: l },
                    ),
                    labelStyle: `background_text`,
                    labelPlacement: `above`,
                    labelOffsetPx: 3,
                  },
                ]
              : []),
            ...(a
              ? []
              : [
                  {
                    id: `pooled-standard-deviation`,
                    from: { x: f, y: z },
                    to: { x: f + i.pooledStandardDeviation, y: z },
                    kind: `measurement`,
                    stroke: H.measurement,
                    strokeWidth: 1.5,
                    label: r.formatMessage(
                      {
                        id: `learningBlock.cohensD.sdSpan`,
                        defaultMessage: `1 SD {sd}`,
                      },
                      { sd: u },
                    ),
                    labelStyle: `background_text`,
                    labelPlacement: `below`,
                    labelOffsetPx: 3,
                  },
                ]),
          ];
        return (0, P.jsx)(`div`, {
          className: `text-token-text-primary w-full`,
          children: (0, P.jsx)(m, {
            ...v(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: F, xMax: I, yMin: a ? 0 : B, yMax: L },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: g,
            polygons: [c],
            segments: _,
            legend: a
              ? void 0
              : [
                  {
                    label: r.formatMessage({
                      id: `learningBlock.cohensD.legend.group1`,
                      defaultMessage: `Group 1`,
                    }),
                    stroke: H.group1,
                    strokeWidth: 2.8,
                  },
                  {
                    label: r.formatMessage({
                      id: `learningBlock.cohensD.legend.group2`,
                      defaultMessage: `Group 2`,
                    }),
                    stroke: H.group2,
                    strokeWidth: 2.8,
                  },
                ],
            ariaLabel: r.formatMessage(
              {
                id: `learningBlock.cohensD.visualizationDescription`,
                defaultMessage: `Two equal-spread normal distributions. Group 1 mean is {mean1}, group 2 mean is {mean2}, their signed difference is {difference}, pooled standard deviation is {sd}, Cohen's d is {d}, and the distributions overlap by about {overlap}.`,
              },
              {
                mean1: G(r, i.mean1),
                mean2: G(r, i.mean2),
                difference: l,
                sd: u,
                d: G(r, i.d),
                overlap: d,
              },
            ),
            showCoordinateTooltip: !1,
            formatTickValue: (e, t) => (t === `y` && e < 0 ? `` : G(r, e)),
            xAxisLabel: a
              ? void 0
              : r.formatMessage({
                  id: `learningBlock.cohensD.outcomeAxis`,
                  defaultMessage: `Outcome value`,
                }),
            xAxisLabelFormat: `text`,
            yAxisLabel: a
              ? void 0
              : r.formatMessage({
                  id: `learningBlock.cohensD.densityAxis`,
                  defaultMessage: `Density`,
                }),
            yAxisLabelFormat: `text`,
          }),
        });
      }));
  }))();
}
Y();
export { q as CohensDCaption, K as CohensDControls, J as CohensDVisualization };
//# sourceMappingURL=visualization-5c19e3303058.js.map
