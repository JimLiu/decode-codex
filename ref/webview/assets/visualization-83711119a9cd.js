import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as m,
  n as h,
  t as g,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
var _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((_ = 100),
      (v = [0.65, 1, 2]),
      (y = (e, t, n) => Math.min(n, Math.max(t, e))),
      (b = (e, t) => (Number.isFinite(e) ? e : t)),
      (x = (e, t) => _ * (1 - y(e, 0, 100) / 100) ** t),
      (S = (e, t) => (y(e, 0, 100) / 100) * x(e, t)),
      (C = (e) => {
        let t = y(b(e.taxRatePercent, 35), 0, 100),
          n = y(Math.round(b(e.responsiveness, 1)), 0, 2),
          r = v[n],
          i = 100 / (1 + r),
          a = x(t, r),
          o = (t / 100) * a,
          s = S(i, r),
          c = t - i;
        return {
          taxRatePercent: t,
          responsiveness: n,
          exponent: r,
          taxableBase: a,
          revenue: o,
          peakRatePercent: i,
          peakRevenue: s,
          position: Math.abs(c) < 0.55 ? `peak` : c < 0 ? `lower` : `higher`,
        };
      }));
  }))();
}
var T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      w(),
      (T = i()),
      (E = t({
        rate: {
          id: `learningBlock.lafferCurveV5.rate`,
          defaultMessage: `Tax rate`,
        },
        response: {
          id: `learningBlock.lafferCurveV5.response`,
          defaultMessage: `Response`,
        },
        low: { id: `learningBlock.lafferCurveV5.low`, defaultMessage: `Low` },
        moderate: {
          id: `learningBlock.lafferCurveV5.moderate`,
          defaultMessage: `Moderate`,
        },
        high: {
          id: `learningBlock.lafferCurveV5.high`,
          defaultMessage: `High`,
        },
        base: {
          id: `learningBlock.lafferCurveV5.base`,
          defaultMessage: `Taxable base`,
        },
        revenueAxis: {
          id: `learningBlock.lafferCurveV5.revenueAxis`,
          defaultMessage: `Revenue (units)`,
        },
        peak: {
          id: `learningBlock.lafferCurveV5.peak`,
          defaultMessage: `Peak {rate}%`,
        },
        current: {
          id: `learningBlock.lafferCurveV5.current`,
          defaultMessage: `Now {rate}%`,
        },
        lower: {
          id: `learningBlock.lafferCurveV5.lower`,
          defaultMessage: `Below the peak: raising the rate raises revenue`,
        },
        atPeak: {
          id: `learningBlock.lafferCurveV5.atPeak`,
          defaultMessage: `At the peak: a small rate change does not raise revenue`,
        },
        higher: {
          id: `learningBlock.lafferCurveV5.higher`,
          defaultMessage: `Above the peak: raising the rate lowers revenue`,
        },
        aria: {
          id: `learningBlock.lafferCurveV5.aria`,
          defaultMessage: `Laffer curve with {response} responsiveness. At a {rate}% tax rate, the taxable base is {baseCount, plural, one {{base} unit} other {{base} units}} and revenue is {revenueCount, plural, one {{revenue} unit} other {{revenue} units}}. The revenue-maximizing rate is {peak}%.`,
        },
        screenReader: {
          id: `learningBlock.lafferCurveV5.screenReader`,
          defaultMessage: `Adjust the tax rate or taxable-base responsiveness to compare revenue on either side of the peak.`,
        },
      })),
      (D = (e, t) =>
        e.formatMessage(t === 0 ? E.low : t === 1 ? E.moderate : E.high)),
      (O = (e) => (Number.isInteger(e) ? String(e) : e.toFixed(1))),
      (k = ({ values: e, setValues: t }) => {
        let n = r(),
          i = C(e),
          a = u([
            { value: 0, label: n.formatMessage(E.low) },
            { value: 1, label: n.formatMessage(E.moderate) },
            { value: 2, label: n.formatMessage(E.high) },
          ]);
        return (0, T.jsx)(s, {
          screenReaderContent: n.formatMessage(E.screenReader),
          children: (0, T.jsx)(p, {
            inputs: [
              d(`taxRatePercent`, { min: 0, max: 100, step: 1 }, e, t, {
                value: i.taxRatePercent,
                variable: n.formatMessage(E.rate),
                variableFormat: `text`,
                unit: `%`,
                ariaLabel: n.formatMessage(E.rate),
                ariaValueText: `${O(i.taxRatePercent)}%`,
              }),
              d(`responsiveness`, { min: 0, max: 2, step: 1 }, e, t, {
                value: i.responsiveness,
                variable: n.formatMessage(E.response),
                variableFormat: `text`,
                options: a,
                ariaLabel: n.formatMessage(E.response),
                ariaValueText: D(n, i.responsiveness),
              }),
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = r(),
          n = C(e),
          i =
            n.position === `lower`
              ? E.lower
              : n.position === `peak`
                ? E.atPeak
                : E.higher;
        return (0, T.jsxs)(c, {
          children: [
            (0, T.jsx)(o, {
              format: `katex`,
              content: `\\text{Revenue}=${O(n.taxRatePercent)}\\%\\times ${O(n.taxableBase)}=${O(n.revenue)}\\text{ units}`,
            }),
            (0, T.jsx)(o, { content: t.formatMessage(i) }),
          ],
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = C(e),
          a = t === `thumbnail`,
          o = [
            {
              id: `revenue`,
              kind: `polyline`,
              points: Array.from({ length: 101 }, (e, t) => ({
                x: t,
                y: S(t, i.exponent),
              })),
              stroke: `var(--learning-block-color-primary)`,
            },
            {
              id: `peak-guide`,
              kind: `line-segment`,
              from: { x: i.peakRatePercent, y: 0 },
              to: { x: i.peakRatePercent, y: i.peakRevenue },
              stroke: `var(--text-tertiary)`,
              variant: `guide`,
            },
          ],
          s = [
            {
              x: i.peakRatePercent,
              y: i.peakRevenue,
              label: n.formatMessage(E.peak, {
                rate: Math.round(i.peakRatePercent),
              }),
              labelPosition: `above`,
              labelStyle: `derived_pill`,
              style: `dot`,
              appearance: { fill: `var(--learning-block-color-companion)` },
            },
            {
              x: i.taxRatePercent,
              y: i.revenue,
              label: a
                ? void 0
                : n.formatMessage(E.current, {
                    rate: Math.round(i.taxRatePercent),
                  }),
              labelPosition:
                i.taxRatePercent < 12
                  ? `right`
                  : i.taxRatePercent > 88
                    ? `left`
                    : `below`,
              labelStyle: `active_pill`,
              style: `dot`,
              appearance: { fill: `var(--learning-block-accent)` },
            },
          ],
          c = n.formatMessage(E.aria, {
            response: D(n, i.responsiveness),
            rate: O(i.taxRatePercent),
            base: O(i.taxableBase),
            baseCount: i.taxableBase,
            revenue: O(i.revenue),
            revenueCount: i.revenue,
            peak: O(i.peakRatePercent),
          });
        return (0, T.jsxs)(`div`, {
          "data-learning-block-wide-width": `full`,
          className: `text-token-text-primary w-full min-w-0`,
          children: [
            (0, T.jsx)(g, {
              presentationMode: t,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 38 },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: o,
              points: s,
              xAxisLabel: n.formatMessage(E.rate),
              yAxisLabel: n.formatMessage(E.revenueAxis),
              ariaLabel: c,
            }),
            a
              ? null
              : (0, T.jsxs)(h, {
                  className: `text-token-text-secondary mt-1 flex items-center gap-3 text-xs`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `shrink-0`,
                      children: n.formatMessage(E.base),
                    }),
                    (0, T.jsx)(`div`, {
                      className: `bg-token-bg-tertiary h-2 min-w-0 flex-1 overflow-hidden rounded-full`,
                      "aria-hidden": !0,
                      children: (0, T.jsx)(`div`, {
                        className: `h-full rounded-full`,
                        style: {
                          width: `${i.taxableBase}%`,
                          backgroundColor: `var(--learning-block-color-companion)`,
                        },
                      }),
                    }),
                    (0, T.jsx)(`span`, {
                      className: `text-token-text-primary w-10 shrink-0 text-right`,
                      children: O(i.taxableBase),
                    }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
M();
export { A as Caption, k as Controls, j as Visualization };
//# sourceMappingURL=visualization-83711119a9cd.js.map
