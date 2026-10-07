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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as y, r as b, t as x } from "./button-a9047f567576.js";
import {
  n as S,
  t as C,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as w, t as T } from "./type-c608c5f26be7.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (T(),
      (E = w.parameters.sample_size),
      (D = w.parameters.population_shape),
      (O = [`right-skewed`, `uniform`, `bimodal`, `normal`]),
      (k = (e, t, n) => Math.min(n, Math.max(t, e))),
      (A = (e) => typeof e == `string` && O.includes(e)),
      (j = (e) => ({
        population_shape: A(e.population_shape)
          ? e.population_shape
          : D.defaultValue,
        sample_size: Math.round(
          k(
            Number.isFinite(e.sample_size)
              ? (e.sample_size ?? E.defaultValue)
              : E.defaultValue,
            E.min,
            E.max,
          ),
        ),
        batches: Math.round(
          k(Number.isFinite(e.batches) ? (e.batches ?? 1) : 1, 1, 20),
        ),
      })),
      (M = (e, t = 1) =>
        Math.exp(-0.5 * (e / t) ** 2) / (Math.sqrt(2 * Math.PI) * t)),
      (N = (e, t) => {
        if (e === `right-skewed`) return t < -1 ? 0 : Math.exp(-(t + 1));
        if (e === `uniform`)
          return Math.abs(t) <= Math.sqrt(3) ? 1 / (2 * Math.sqrt(3)) : 0;
        if (e === `bimodal`) {
          let e = 0.84,
            n = Math.sqrt(1 - e ** 2);
          return (M(t - e, n) + M(t + e, n)) / 2;
        }
        return M(t);
      }),
      (P = (e) => {
        let t = e >>> 0;
        return () => (
          (t = (Math.imul(1664525, t) + 1013904223) >>> 0),
          (t + 0.5) / 4294967296
        );
      }),
      (F = (e) => Math.sqrt(-2 * Math.log(e())) * Math.cos(2 * Math.PI * e())),
      (I = (e, t) => {
        if (e === `right-skewed`) return -Math.log(t()) - 1;
        if (e === `uniform`) return (t() * 2 - 1) * Math.sqrt(3);
        if (e === `bimodal`) {
          let e = 0.84;
          return (t() < 0.5 ? -0.84 : e) + Math.sqrt(1 - e ** 2) * F(t);
        }
        return F(t);
      }),
      (L = (e) => 1 / Math.sqrt(e)),
      (R = (e) => {
        let t = k(e / 2, 0.08, 0.25);
        return Math.ceil(8 / t);
      }),
      (z = (e) => {
        let t = j(e),
          n = L(t.sample_size),
          r = t.batches * 60,
          i = O.indexOf(t.population_shape),
          a = P(2654435769 ^ Math.imul(i + 1, 2246822507) ^ t.sample_size),
          o = R(n),
          s = Array.from({ length: o }, () => 0),
          c = [],
          l = 8 / o,
          u = 0;
        for (let e = 0; e < r; e += 1) {
          let n = 0,
            i = [];
          for (let o = 0; o < t.sample_size; o += 1) {
            let s = I(t.population_shape, a);
            ((n += s), e >= r - 3 && o < 8 && i.push(s));
          }
          let o = n / t.sample_size;
          if (o < -4 || o >= 4) u += 1;
          else {
            let e = Math.floor((o - -4) / l);
            s[e] = (s[e] ?? 0) + 1;
          }
          e >= r - 3 && c.push({ values: i, mean: o });
        }
        let d = [],
          f = [];
        for (let e = 0; e <= 160; e += 1) {
          let r = -4 + (e / 160) * 8;
          (d.push({ x: r, y: N(t.population_shape, r) }),
            f.push({ x: r, y: M(r, n) }));
        }
        return {
          ...t,
          standardError: n,
          repetitions: r,
          outsideCount: u,
          histogramBinWidth: l,
          population: d,
          normalCurve: f,
          histogram: s.map((e) => e / (r * l)),
          previews: c,
        };
      }));
  }))();
}
var V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (o(),
      n(),
      b(),
      s(),
      p(),
      h(),
      _(),
      d(),
      C(),
      B(),
      (V = i()),
      (H = {
        histogram: `var(--learning-block-color-primary)`,
        latest: `var(--learning-block-accent)`,
        mean: `var(--text-secondary)`,
        normal: `var(--learning-block-color-companion)`,
        population: `var(--learning-block-color-primary)`,
        populationFill: `color-mix(in srgb, var(--learning-block-color-secondary) 20%, transparent)`,
        secondary: `var(--learning-block-color-secondary)`,
      }),
      (U = {
        mode: `bounds`,
        bounds: { xMin: -4, xMax: 4, yMin: 0, yMax: 1.15 },
        equalScale: !1,
        paddingUnits: 0,
        refreshOnDataChange: !1,
      }),
      (W = (e, t) => {
        switch (t) {
          case `right-skewed`:
            return e.formatMessage({
              id: `learningBlock.centralLimitTheorem.rightSkewed`,
              defaultMessage: `Right-skewed`,
            });
          case `uniform`:
            return e.formatMessage({
              id: `learningBlock.centralLimitTheorem.uniform`,
              defaultMessage: `Uniform`,
            });
          case `bimodal`:
            return e.formatMessage({
              id: `learningBlock.centralLimitTheorem.bimodal`,
              defaultMessage: `Bimodal`,
            });
          case `normal`:
            return e.formatMessage({
              id: `learningBlock.centralLimitTheorem.normal`,
              defaultMessage: `Normal`,
            });
        }
      }),
      (G = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = j(e),
          s = O.indexOf(o.population_shape),
          c = m(O.map((e, t) => ({ value: t, label: W(i, e) })));
        return (0, V.jsxs)(l, {
          screenReaderContent: (0, V.jsx)(t, {
            id: `learningBlock.centralLimitTheorem.controlsDescription`,
            defaultMessage: `Choose a population shape, change the number of observations averaged in each sample, or draw another batch of samples. The population stays fixed while the distribution of sample means updates.`,
          }),
          children: [
            (0, V.jsx)(`div`, {
              className: `rounded-md focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--learning-block-accent)]`,
              children: (0, V.jsx)(g, {
                inputs: [
                  {
                    min: 0,
                    max: O.length - 1,
                    step: 1,
                    value: s,
                    variable: i.formatMessage({
                      id: `learningBlock.centralLimitTheorem.shapeControl`,
                      defaultMessage: `Shape`,
                    }),
                    options: c,
                    ariaLabel: i.formatMessage({
                      id: `learningBlock.centralLimitTheorem.populationAriaLabel`,
                      defaultMessage: `Population shape`,
                    }),
                    onChange: (e) =>
                      n(
                        {
                          ...o,
                          population_shape: O[Math.round(e)] ?? `normal`,
                          batches: 1,
                        },
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  },
                  {
                    min: E.min,
                    max: E.max,
                    step: 1,
                    value: o.sample_size,
                    variable: `n`,
                    variableFormat: `katex`,
                    formatValueForInput: (e) => String(Math.round(e)),
                    ariaLabel: i.formatMessage({
                      id: `learningBlock.centralLimitTheorem.sampleSizeAriaLabel`,
                      defaultMessage: `Observations averaged in each sample`,
                    }),
                    ariaValueText: i.formatMessage(
                      {
                        id: `learningBlock.centralLimitTheorem.sampleSizeAriaValue`,
                        defaultMessage: `{count, plural, one {# observation} other {# observations}} per sample`,
                      },
                      { count: o.sample_size },
                    ),
                    onChange: (e) =>
                      n(
                        { ...o, sample_size: Math.round(e), batches: 1 },
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  },
                ],
              }),
            }),
            (0, V.jsx)(y, {
              children: (0, V.jsx)(x, {
                disabled: o.batches >= 20,
                onClick: () =>
                  n(
                    { ...o, batches: Math.min(20, o.batches + 1) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
                children: (0, V.jsx)(t, {
                  id: `learningBlock.centralLimitTheorem.drawBatch`,
                  defaultMessage: `Draw {count} more samples`,
                  values: { count: 60 },
                }),
              }),
            }),
          ],
        });
      }),
      (K = ({ values: e }) => {
        "use forget";
        let t = r(),
          { sample_size: n } = j(e),
          i = L(n),
          a = Math.round(i * 100) / 100,
          o = Math.abs(a - i) < 1e-10 ? `=` : `\\approx`,
          s = t.formatNumber(i, {
            maximumFractionDigits: 2,
            minimumFractionDigits: i < 1 ? 2 : 0,
          });
        return (0, V.jsx)(u, {
          children: (0, V.jsx)(c, {
            format: `katex`,
            content: `\\operatorname{SE}(\\bar X)=\\frac{\\sigma}{\\sqrt{${n}}}${o}${s}\\sigma`,
          }),
        });
      }),
      (q = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = z(e),
          o = n === `thumbnail`,
          { isWideLayout: s, visualizationRef: c } = S({ disabled: o }),
          l = a.previews.slice(-2),
          u = new Set(
            l.flatMap((e) =>
              e.mean >= -4 && e.mean < 4
                ? [Math.floor((e.mean - -4) / a.histogramBinWidth)]
                : [],
            ),
          ),
          d = a.histogram.map((e, t) => {
            let n = -4 + t * a.histogramBinWidth,
              r = n + a.histogramBinWidth,
              i = u.has(t);
            return {
              points: [
                { x: n, y: 0 },
                { x: r, y: 0 },
                { x: r, y: e },
                { x: n, y: e },
              ],
              fill: i ? H.latest : H.histogram,
              opacity: i ? 0.9 : 0.42,
            };
          }),
          p = 1 / (Math.sqrt(2 * Math.PI) * a.standardError),
          m = Math.max(1.4, p * 1.4),
          h = {
            mode: `bounds`,
            bounds: { xMin: -4, xMax: 4, yMin: 0, yMax: m },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          g = W(i, a.population_shape),
          _ = i.formatNumber(a.standardError, {
            maximumFractionDigits: 2,
            minimumFractionDigits: a.standardError < 1 ? 2 : 0,
          }),
          y =
            a.outsideCount > 0
              ? i.formatMessage(
                  {
                    id: `learningBlock.centralLimitTheorem.outsideRange`,
                    defaultMessage: `{count} outside scale`,
                  },
                  { count: a.outsideCount },
                )
              : void 0,
          b =
            a.outsideCount > 0
              ? i.formatMessage(
                  {
                    id: `learningBlock.centralLimitTheorem.outsideRangeAria`,
                    defaultMessage: `{count, plural, one {# mean is} other {# means are}} outside the visible value scale.`,
                  },
                  { count: a.outsideCount },
                )
              : ``,
          x =
            i.formatMessage(
              {
                id: `learningBlock.centralLimitTheorem.visualizationSummary`,
                defaultMessage: `A {shape} population with mean zero is repeatedly sampled. {repetitions, plural, one {# sample} other {# samples}} of {sampleSize, plural, one {# observation} other {# observations}} produce a histogram of sample means centered on zero. The standard error is {error} times the population standard deviation. Highlighted bars contain the latest displayed means, and the dashed curve is the normal reference.`,
              },
              {
                shape: g,
                repetitions: a.repetitions,
                sampleSize: a.sample_size,
                error: _,
              },
            ) + b;
        if (o) {
          let e = [
            ...d.map((e) => ({
              ...e,
              points: e.points.map((e) => ({
                x: e.x,
                y: 0.1 + (e.y / m) * 0.85,
              })),
            })),
            {
              points: [
                { x: -4, y: 1.18 },
                ...a.population.map((e) => ({ x: e.x, y: 1.18 + e.y * 0.75 })),
                { x: 4, y: 1.18 },
              ],
              fill: H.population,
              opacity: 0.15,
            },
          ];
          return (0, V.jsx)(`div`, {
            role: `img`,
            "aria-label": x,
            className: `text-token-text-primary h-full w-full`,
            children: (0, V.jsx)(v, {
              viewport: {
                mode: `bounds`,
                bounds: { xMin: -4, xMax: 4, yMin: 0, yMax: 2.2 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              polygons: e,
              series: [
                {
                  kind: `polyline`,
                  points: a.population.map((e) => ({
                    x: e.x,
                    y: 1.18 + e.y * 0.75,
                  })),
                  stroke: H.population,
                  strokeWidth: 2.5,
                },
                {
                  kind: `polyline`,
                  points: a.normalCurve.map((e) => ({
                    x: e.x,
                    y: 0.1 + (e.y / m) * 0.85,
                  })),
                  stroke: H.normal,
                  strokeWidth: 2.5,
                },
                {
                  kind: `line-segment`,
                  from: { x: 0, y: 0.1 },
                  to: { x: 0, y: 2.08 },
                  stroke: H.mean,
                  strokeWidth: 1,
                  strokeDasharray: `3 3`,
                },
              ],
              presentationMode: n,
              showCoordinateTooltip: !1,
              ariaLabel: x,
            }),
          });
        }
        return (0, V.jsxs)(`div`, {
          ref: c,
          role: `img`,
          "aria-label": x,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex w-full min-w-0 flex-col gap-2`,
          children: [
            (0, V.jsxs)(`div`, {
              className: `w-full`,
              children: [
                (0, V.jsxs)(`div`, {
                  className: `text-token-text-secondary mb-1 flex flex-wrap items-center justify-between gap-x-2 text-xs`,
                  children: [
                    (0, V.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, V.jsx)(t, {
                        id: `learningBlock.centralLimitTheorem.populationHeading`,
                        defaultMessage: `Population values`,
                      }),
                    }),
                    (0, V.jsx)(f, {
                      className: `whitespace-nowrap`,
                      latex: `\\mu = 0 \\;\\cdot\\; \\sigma = 1`,
                    }),
                  ],
                }),
                (0, V.jsx)(v, {
                  canvasSize: { width: s ? 680 : 320, height: 94, padding: 0 },
                  viewport: U,
                  series: [
                    {
                      kind: `polyline`,
                      points: a.population,
                      stroke: H.population,
                      strokeWidth: 2.5,
                      fill: H.populationFill,
                    },
                    {
                      kind: `line-segment`,
                      from: { x: 0, y: 0 },
                      to: { x: 0, y: 1.08 },
                      stroke: H.mean,
                      strokeWidth: 1,
                      strokeDasharray: `4 4`,
                      opacity: 0.8,
                    },
                  ],
                  showAxisLabels: !1,
                  showCoordinateTooltip: !1,
                  ariaLabel: x,
                }),
              ],
            }),
            (0, V.jsxs)(`div`, {
              className: `flex w-full flex-col items-center gap-1`,
              children: [
                (0, V.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs font-semibold`,
                  children: (0, V.jsx)(t, {
                    id: `learningBlock.centralLimitTheorem.sampleHeading`,
                    defaultMessage: `Samples of {count}`,
                    values: { count: a.sample_size },
                  }),
                }),
                (0, V.jsx)(`div`, {
                  className: `flex w-full flex-wrap items-center justify-center gap-2`,
                  children: l.map((e, t) =>
                    (0, V.jsxs)(
                      `div`,
                      {
                        className: `bg-token-bg-secondary flex shrink-0 items-center gap-1 rounded-full px-2 py-1`,
                        children: [
                          (0, V.jsxs)(`span`, {
                            className: `flex items-center gap-0.5`,
                            children: [
                              e.values.slice(0, 5).map((e, t) =>
                                (0, V.jsx)(
                                  `span`,
                                  {
                                    "aria-hidden": !0,
                                    className: `h-1.5 w-1.5 rounded-full`,
                                    style: {
                                      backgroundColor:
                                        e >= 0 ? H.population : H.secondary,
                                    },
                                  },
                                  `observation-${t}`,
                                ),
                              ),
                              a.sample_size > 5
                                ? (0, V.jsx)(`span`, {
                                    className: `text-token-text-tertiary text-xs`,
                                    children: `…`,
                                  })
                                : null,
                            ],
                          }),
                          (0, V.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `text-token-text-tertiary text-xs`,
                            children: `→`,
                          }),
                          (0, V.jsx)(`span`, {
                            className: `text-xs font-semibold text-[var(--learning-block-accent)] tabular-nums`,
                            children: i.formatNumber(e.mean, {
                              maximumFractionDigits: 1,
                              minimumFractionDigits: 1,
                            }),
                          }),
                        ],
                      },
                      `sample-${t}`,
                    ),
                  ),
                }),
              ],
            }),
            (0, V.jsxs)(`div`, {
              className: `w-full`,
              children: [
                (0, V.jsxs)(`div`, {
                  className: `text-token-text-secondary mb-1 flex flex-wrap items-center justify-between gap-x-2 text-xs`,
                  children: [
                    (0, V.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, V.jsx)(t, {
                        id: `learningBlock.centralLimitTheorem.samplingHeading`,
                        defaultMessage: `Sample means`,
                      }),
                    }),
                    (0, V.jsxs)(`span`, {
                      className: `text-end`,
                      children: [
                        (0, V.jsx)(t, {
                          id: `learningBlock.centralLimitTheorem.repetitionCount`,
                          defaultMessage: `{count} means · normal (dashed)`,
                          values: { count: a.repetitions },
                        }),
                        y ? ` · ${y}` : ``,
                      ],
                    }),
                  ],
                }),
                (0, V.jsx)(v, {
                  canvasSize: { width: s ? 680 : 320, height: 114, padding: 0 },
                  viewport: h,
                  polygons: d,
                  series: [
                    {
                      kind: `polyline`,
                      points: a.normalCurve,
                      stroke: H.normal,
                      strokeWidth: 2,
                      strokeDasharray: `5 4`,
                    },
                    {
                      kind: `line-segment`,
                      from: { x: 0, y: 0 },
                      to: { x: 0, y: m * 0.95 },
                      stroke: H.mean,
                      strokeWidth: 1,
                      strokeDasharray: `4 4`,
                      opacity: 0.8,
                    },
                  ],
                  showAxisLabels: !1,
                  showCoordinateTooltip: !1,
                  ariaLabel: x,
                }),
                (0, V.jsxs)(`div`, {
                  className: `text-token-text-tertiary flex items-center justify-between text-xs leading-none`,
                  children: [
                    (0, V.jsx)(`span`, { children: `−4` }),
                    (0, V.jsx)(`span`, { children: `−2` }),
                    (0, V.jsx)(f, { latex: `\\mu = 0` }),
                    (0, V.jsx)(`span`, { children: `2` }),
                    (0, V.jsx)(`span`, { children: `4` }),
                  ],
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
J();
export {
  K as CentralLimitTheoremCaption,
  G as CentralLimitTheoremControls,
  q as CentralLimitTheoremVisualization,
};
//# sourceMappingURL=visualization-2654622d906a.js.map
