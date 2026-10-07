import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { i as c, r as l } from "./format-number-input-b026fe0339b2.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
var _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((_ = [`persistent`, `alternating`, `seasonal`, `uncorrelated`]),
      (v = (e, t = 0) => {
        let n = Math.sin((e + 1) * 127.1 + 17.7 + t) * 43758.5453;
        return 2 * (n - Math.floor(n)) - 1;
      }),
      (y = (e) => ({
        example_pattern: _.includes(e.example_pattern)
          ? e.example_pattern
          : `persistent`,
        lag: Number.isFinite(e.lag)
          ? Math.min(18, Math.max(0, Math.round(e.lag)))
          : 1,
      })),
      (b = (e) => {
        if (e === `persistent`) {
          let e = 0;
          return Array.from(
            { length: 48 },
            (t, n) => ((e = 0.88 * e + 0.55 * v(n)), e),
          );
        }
        return e === `alternating`
          ? Array.from(
              { length: 48 },
              (e, t) => (t % 2 == 0 ? 1 : -1) * (1 + 0.22 * v(t)),
            )
          : e === `seasonal`
            ? Array.from(
                { length: 48 },
                (e, t) =>
                  Math.sin((2 * Math.PI * t) / 6) +
                  0.25 * Math.cos((2 * Math.PI * t) / 12) +
                  0.24 * v(t),
              )
            : Array.from({ length: 48 }, (e, t) => v(t, 1.46));
      }),
      (x = (e, t = 18) => {
        let n = e.reduce((e, t) => e + t, 0) / e.length,
          r = e.map((e) => e - n),
          i = r.reduce((e, t) => e + t * t, 0);
        return Array.from(
          { length: t + 1 },
          (e, t) => r.slice(t).reduce((e, t, n) => e + t * r[n], 0) / i,
        );
      }),
      (S = ({ coefficient: e, guide: t, lag: n }) => ({
        relation:
          n === 0
            ? `same`
            : Math.abs(e) < 0.18
              ? `weak`
              : e > 0
                ? `positive`
                : `negative`,
        referenceComparison:
          n === 0 ? `zero` : Math.abs(e) > t ? `outside` : `inside`,
      })),
      (C = (e) => {
        let t = y(e),
          n = b(t.example_pattern),
          r = n.reduce((e, t) => e + t, 0) / n.length,
          i = n.map((e) => e - r),
          a = x(n),
          o = a[t.lag],
          s = 1.96 / Math.sqrt(n.length);
        return {
          pattern: t.example_pattern,
          lag: t.lag,
          series: n,
          centeredSeries: i,
          acf: a,
          selectedAcf: o,
          pairCount: n.length - t.lag,
          guide: s,
          maxMagnitude: Math.max(...i.map(Math.abs)),
          ...S({ coefficient: o, guide: s, lag: t.lag }),
        };
      }));
  }))();
}
var T, E, D, O;
function k() {
  return (k = e(() => {
    ((T = `_narrowPlot_61e91_1`),
      (E = `_widePlot_61e91_6`),
      (D = `_pairGrid_61e91_11`),
      (O = { narrowPlot: T, widePlot: E, pairGrid: D }));
  }))();
}
var A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (t(),
      i(),
      u(),
      p(),
      c(),
      h(),
      w(),
      k(),
      (A = r()),
      (j = ({ values: e, offset: t, pairCount: n, maxMagnitude: r }) =>
        (0, A.jsx)(`div`, {
          className: `flex h-6 min-w-0 flex-1 items-center gap-px`,
          children: Array.from({ length: 48 }, (i, a) => {
            let o = a < n,
              s = o ? e[a + t] : 0,
              c = o ? 3 + (Math.abs(s) / r) * 9 : 2;
            return (0, A.jsx)(
              `span`,
              {
                "aria-hidden": !0,
                className: `relative block h-full min-w-0 flex-1`,
                children: (0, A.jsx)(`span`, {
                  className: `absolute left-0 w-full rounded-sm`,
                  style: {
                    backgroundColor: o
                      ? s >= 0
                        ? `var(--learning-block-color-primary)`
                        : `var(--learning-block-color-companion)`
                      : `var(--border-light)`,
                    height: c,
                    opacity: o ? 0.92 : 0.36,
                    top: s >= 0 ? `calc(50% - ${c}px)` : `50%`,
                  },
                }),
              },
              `${t}-${a}`,
            );
          }),
        })),
      (M = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (N = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = C(e),
          a = t === `thumbnail`,
          o = i.acf.map((e, t) => ({
            id: `lag-${t}`,
            kind: `line-segment`,
            from: { x: t, y: 0 },
            to: { x: t, y: e },
            stroke:
              t === i.lag
                ? `var(--learning-block-accent)`
                : `var(--learning-block-color-primary)`,
            strokeWidth: t === i.lag ? 3.5 : 2,
            opacity: t === i.lag ? 1 : 0.82,
          })),
          s = [
            {
              id: `zero-baseline`,
              kind: `line-segment`,
              from: { x: 0, y: 0 },
              to: { x: 18, y: 0 },
              stroke: `var(--text-tertiary)`,
              strokeWidth: 1.5,
              opacity: 0.9,
            },
            {
              id: `upper-guide`,
              kind: `line-segment`,
              from: { x: 0, y: i.guide },
              to: { x: 18, y: i.guide },
              stroke: `var(--learning-block-color-secondary)`,
              strokeDasharray: `5 4`,
              strokeWidth: 1.5,
              opacity: 0.9,
            },
            {
              id: `lower-guide`,
              kind: `line-segment`,
              from: { x: 0, y: -i.guide },
              to: { x: 18, y: -i.guide },
              stroke: `var(--learning-block-color-secondary)`,
              strokeDasharray: `5 4`,
              strokeWidth: 1.5,
              opacity: 0.9,
            },
            ...o,
            {
              id: `selected-tip`,
              kind: `point-collection`,
              points: [{ x: i.lag, y: i.selectedAcf }],
              radius: a ? 3 : 4,
              fill: `var(--learning-block-accent)`,
              stroke: `var(--learning-block-accent)`,
            },
          ],
          c = r.formatMessage(
            {
              id: `learning-block.autocorrelation.pattern-label`,
              defaultMessage: `{pattern, select, persistent {Persistent} alternating {Alternating} seasonal {Seasonal} other {Uncorrelated}}`,
            },
            { pattern: i.pattern },
          ),
          l = r.formatMessage(
            {
              id: `learning-block.autocorrelation.visual-aria`,
              defaultMessage: `{pattern} time series autocorrelation plot. At lag {lag}, the autocorrelation is {coefficient}; {pairs} ordered observation pairs overlap. Approximate reference bounds are plus or minus {guide}.`,
            },
            {
              pattern: c,
              lag: i.lag,
              coefficient: M(r, i.selectedAcf),
              pairs: i.pairCount,
              guide: M(r, i.guide),
            },
          );
        return a
          ? (0, A.jsx)(`div`, {
              "aria-label": l,
              className: `text-token-text-primary flex size-full min-h-0 min-w-0 items-center justify-center`,
              role: `img`,
              children: (0, A.jsx)(g, {
                ariaLabel: l,
                presentationMode: `thumbnail`,
                series: s,
                showCoordinateTooltip: !1,
                viewport: {
                  mode: `bounds`,
                  bounds: { xMin: 0, xMax: 18, yMin: -1, yMax: 1 },
                  paddingUnits: 0,
                  equalScale: !1,
                },
              }),
            })
          : (0, A.jsxs)(`div`, {
              "aria-label": l,
              "data-learning-block-wide-width": `full`,
              className: `text-token-text-primary flex w-full min-w-0 flex-col`,
              role: `img`,
              children: [
                (0, A.jsx)(g, {
                  ariaLabel: l,
                  formatCoordinateValue: (e) =>
                    r.formatNumber(e, { maximumFractionDigits: 1 }),
                  presentationMode: t,
                  series: s,
                  showCoordinateTooltip: !1,
                  viewport: {
                    mode: `bounds`,
                    bounds: {
                      xMin: -0.55,
                      xMax: 18.55,
                      yMin: -1.12,
                      yMax: 1.12,
                    },
                    paddingUnits: 0,
                    equalScale: !1,
                  },
                  xAxisLabel: r.formatMessage({
                    id: `learning-block.autocorrelation.lag-axis`,
                    defaultMessage: `Lag`,
                  }),
                  yAxisLabel: r.formatMessage({
                    id: `learning-block.autocorrelation.acf-axis`,
                    defaultMessage: `ACF`,
                  }),
                }),
                (0, A.jsxs)(`div`, {
                  className: `mt-2 min-w-0`,
                  children: [
                    (0, A.jsx)(`div`, {
                      className: `text-token-text-secondary mb-1 text-xs font-semibold`,
                      children: r.formatMessage(
                        {
                          id: `learning-block.autocorrelation.pairs-title`,
                          defaultMessage: `Lag {lag} · {pairs, plural, one {# pair} other {# pairs}}`,
                        },
                        { lag: i.lag, pairs: i.pairCount },
                      ),
                    }),
                    (0, A.jsxs)(`div`, {
                      className: O.pairGrid,
                      children: [
                        (0, A.jsx)(`span`, {
                          className: `text-token-text-secondary text-xs`,
                          children: r.formatMessage({
                            id: `learning-block.autocorrelation.earlier-row`,
                            defaultMessage: `Earlier`,
                          }),
                        }),
                        (0, A.jsx)(j, {
                          maxMagnitude: i.maxMagnitude,
                          offset: 0,
                          pairCount: i.pairCount,
                          values: i.centeredSeries,
                        }),
                        (0, A.jsx)(`span`, {
                          className: `text-token-text-secondary text-xs`,
                          children: r.formatMessage(
                            {
                              id: `learning-block.autocorrelation.later-row`,
                              defaultMessage: `+{lag, plural, one {# step} other {# steps}}`,
                            },
                            { lag: i.lag },
                          ),
                        }),
                        (0, A.jsx)(j, {
                          maxMagnitude: i.maxMagnitude,
                          offset: i.lag,
                          pairCount: i.pairCount,
                          values: i.centeredSeries,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (P = ({ values: e, setValues: t }) => {
        let r = n(),
          i = C(e),
          a = d(
            _.map((e, t) => ({
              value: t,
              label: r.formatMessage(
                {
                  id: `learning-block.autocorrelation.pattern-option`,
                  defaultMessage: `{pattern, select, persistent {Persistent} alternating {Alternating} seasonal {Seasonal} other {Uncorrelated}}`,
                },
                { pattern: e },
              ),
            })),
          );
        return (0, A.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learning-block.autocorrelation.controls-help`,
            defaultMessage: `Choose a time-series pattern and a lag to compare the highlighted autocorrelation with its ordered observation pairs.`,
          }),
          children: (0, A.jsx)(m, {
            inputs: [
              f(
                `example_pattern`,
                { min: 0, max: _.length - 1, step: 1, variable: `` },
                e,
                t,
                {
                  ariaLabel: r.formatMessage({
                    id: `learning-block.autocorrelation.pattern-control`,
                    defaultMessage: `Time-series pattern`,
                  }),
                  mapValue: (e) => _[Math.round(e)],
                  options: a,
                  value: _.indexOf(i.pattern),
                  variable: ``,
                },
              ),
              f(`lag`, { min: 0, max: 18, step: 1, variable: `Lag` }, e, t, {
                ariaLabel: r.formatMessage({
                  id: `learning-block.autocorrelation.lag-control`,
                  defaultMessage: `Selected lag`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learning-block.autocorrelation.lag-value`,
                    defaultMessage: `Lag {lag}, autocorrelation {coefficient}`,
                  },
                  { lag: i.lag, coefficient: M(r, i.selectedAcf) },
                ),
                ...l(r),
                formatValueForInput: (e) =>
                  r.formatNumber(Math.round(e), {
                    maximumFractionDigits: 0,
                    useGrouping: !1,
                  }),
                value: i.lag,
                variable: r.formatMessage({
                  id: `learning-block.autocorrelation.lag-variable`,
                  defaultMessage: `Lag`,
                }),
                variableFormat: `text`,
              }),
            ],
          }),
        });
      }),
      (F = ({ values: e }) => {
        let t = n(),
          r = C(e);
        return (0, A.jsxs)(s, {
          reserveLines: 3,
          children: [
            (0, A.jsx)(a, {
              content: `r_{${r.lag}} = ${M(t, r.selectedAcf)}`,
              format: `katex`,
            }),
            (0, A.jsx)(a, {
              content: t.formatMessage(
                {
                  id: `learning-block.autocorrelation.caption`,
                  defaultMessage: `{relation, select, same {Each value pairs with itself} positive {Similar deviations align} negative {Highs align with lows} other {Little linear alignment}}; {comparison, select, outside {beyond the reference guides} inside {within the reference guides} other {lag 0 reference}}`,
                },
                { relation: r.relation, comparison: r.referenceComparison },
              ),
            }),
          ],
        });
      }));
  }))();
}
I();
export { F as Caption, P as Controls, N as Visualization };
//# sourceMappingURL=visualization-403f8b228a75.js.map
