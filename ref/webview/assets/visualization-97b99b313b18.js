import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
var v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((v = 5),
      (y = 5),
      (b = { defaultValue: 1.2, min: -3, max: 3, step: 0.1 }),
      (x = (e) => ({
        interest_rate_difference:
          typeof e.interest_rate_difference == `number` &&
          Number.isFinite(e.interest_rate_difference)
            ? Math.min(b.max, Math.max(b.min, e.interest_rate_difference))
            : b.defaultValue,
      })),
      (S = (e) => {
        let { interest_rate_difference: t } = x(e),
          n = t > 0 ? `domestic-higher` : t < 0 ? `foreign-higher` : `equal`,
          r = Math.abs(t) * 1.2,
          i = 4 + t / 2,
          a = 4 - t / 2;
        if (n === `equal`)
          return {
            rateComparison: n,
            domesticRate: i,
            foreignRate: a,
            flow: `none`,
            shiftedCurve: `none`,
            shiftMagnitude: r,
            currentQuantity: v,
            currentExchangeRate: y,
            baselineQuantity: v,
            baselineExchangeRate: y,
          };
        let o = n === `domestic-higher`;
        return {
          rateComparison: n,
          domesticRate: i,
          foreignRate: a,
          flow: o ? `inflow` : `outflow`,
          shiftedCurve: o ? `demand` : `supply`,
          shiftMagnitude: r,
          currentQuantity: v + r / 2,
          currentExchangeRate: y + ((o ? 1 : -1) * r) / 2,
          baselineQuantity: v,
          baselineExchangeRate: y,
        };
      }),
      (C = (e, t = 0) => 10 + t - e),
      (w = (e, t = 0) => e - t));
  }))();
}
var E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      g(),
      T(),
      (E = a()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-accent)`),
      (A = `var(--text-tertiary)`),
      (j = {
        inflow: t({
          id: `learningBlock.capitalFlows.domesticInflowCaption`,
          defaultMessage: `Domestic returns of {domestic}% exceed {foreign}% abroad; capital flows in and the exchange rate rises to {exchange}`,
        }),
        none: t({
          id: `learningBlock.capitalFlows.domesticEqualCaption`,
          defaultMessage: `Both domestic and foreign real interest rates are {domestic}%; no rate-driven capital flow changes the exchange rate of {exchange}`,
        }),
        outflow: t({
          id: `learningBlock.capitalFlows.domesticOutflowCaption`,
          defaultMessage: `Foreign returns of {foreign}% exceed {domestic}% domestically; capital flows out and the exchange rate falls to {exchange}`,
        }),
      }),
      (M = {
        inflow: t({
          id: `learningBlock.capitalFlows.domesticInflowAria`,
          defaultMessage: `Domestic real interest rate is higher. Capital flows in, demand for the domestic currency shifts right, and the exchange rate rises from {initialRate} to {currentRate}.`,
        }),
        none: t({
          id: `learningBlock.capitalFlows.domesticEqualAria`,
          defaultMessage: `Domestic and foreign real interest rates are equal. There is no rate-driven capital flow and the exchange rate remains {currentRate}.`,
        }),
        outflow: t({
          id: `learningBlock.capitalFlows.domesticOutflowAria`,
          defaultMessage: `Foreign real interest rate is higher. Capital flows out, supply of the domestic currency shifts right, and the exchange rate falls from {initialRate} to {currentRate}.`,
        }),
      }),
      (N = ({ values: e, setValues: t }) => {
        let r = i(),
          a = x(e),
          s = p(r);
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.capitalFlows.domesticControlsDescription`,
            defaultMessage: `Compare domestic and foreign real interest rates to trace the resulting capital flow and currency-market shift.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                min: b.min,
                max: b.max,
                step: b.step,
                value: a.interest_rate_difference,
                ...s,
                variable: r.formatMessage({
                  id: `learningBlock.capitalFlows.domesticRateComparisonLabel`,
                  defaultMessage: `Domestic rate advantage`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.capitalFlows.domesticRateComparisonAriaLabel`,
                  defaultMessage: `Domestic versus foreign real interest rate`,
                }),
                onChange: (e) =>
                  t(
                    (t) => x({ ...t, interest_rate_difference: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        let t = i(),
          r = S(e);
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, {
            content: (0, E.jsx)(n, {
              ...j[r.flow],
              values: {
                domestic: t.formatNumber(r.domesticRate, {
                  maximumFractionDigits: 1,
                }),
                foreign: t.formatNumber(r.foreignRate, {
                  maximumFractionDigits: 1,
                }),
                exchange: t.formatNumber(r.currentExchangeRate, {
                  maximumFractionDigits: 2,
                }),
              },
            }),
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = S(e),
          a = r.shiftedCurve !== `none`,
          o = r.shiftedCurve === `demand`,
          s = r.shiftedCurve === `supply`,
          c =
            r.flow === `inflow`
              ? M.inflow
              : r.flow === `outflow`
                ? M.outflow
                : M.none,
          l = n.formatMessage(c, {
            initialRate: n.formatNumber(r.baselineExchangeRate, {
              maximumFractionDigits: 2,
            }),
            currentRate: n.formatNumber(r.currentExchangeRate, {
              maximumFractionDigits: 2,
            }),
          });
        return (0, E.jsx)(_, {
          presentationMode: t,
          ariaLabel: l,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          xAxisLabel: n.formatMessage({
            id: `learningBlock.capitalFlows.domesticCurrencyQuantityAxis`,
            defaultMessage: `Quantity of domestic currency`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.capitalFlows.foreignCurrencyPerDomesticCurrencyAxis`,
            defaultMessage: `Foreign currency per unit of domestic currency`,
          }),
          series: [
            ...(o
              ? [
                  {
                    id: `baseline-demand`,
                    kind: `line-segment`,
                    variant: `reference`,
                    from: { x: 1, y: C(1) },
                    to: { x: 10, y: C(10) },
                    stroke: D,
                  },
                ]
              : []),
            {
              id: `current-demand`,
              kind: `line-segment`,
              from: { x: 1 + (o ? r.shiftMagnitude : 0), y: 9 },
              to: { x: 10, y: C(10, o ? r.shiftMagnitude : 0) },
              label: n.formatMessage({
                id: `learningBlock.capitalFlows.legend.demand`,
                defaultMessage: `Demand`,
              }),
              stroke: D,
            },
            ...(s
              ? [
                  {
                    id: `baseline-supply`,
                    kind: `line-segment`,
                    variant: `reference`,
                    from: { x: 1, y: w(1) },
                    to: { x: 10, y: w(10) },
                    stroke: O,
                  },
                ]
              : []),
            {
              id: `current-supply`,
              kind: `line-segment`,
              from: { x: 1 + (s ? r.shiftMagnitude : 0), y: 1 },
              to: { x: 10, y: w(10, s ? r.shiftMagnitude : 0) },
              label: n.formatMessage({
                id: `learningBlock.capitalFlows.legend.supply`,
                defaultMessage: `Supply`,
              }),
              stroke: O,
            },
          ],
          legend: !0,
          segments: [
            ...(a
              ? [
                  {
                    from: { x: 0, y: r.baselineExchangeRate },
                    to: { x: r.baselineQuantity, y: r.baselineExchangeRate },
                    kind: `guide`,
                    variant: `reference`,
                  },
                  {
                    from: { x: r.baselineQuantity, y: 0 },
                    to: { x: r.baselineQuantity, y: r.baselineExchangeRate },
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]
              : []),
            {
              from: { x: 0, y: r.currentExchangeRate },
              to: { x: r.currentQuantity, y: r.currentExchangeRate },
              kind: `guide`,
              stroke: k,
            },
            {
              from: { x: r.currentQuantity, y: 0 },
              to: { x: r.currentQuantity, y: r.currentExchangeRate },
              kind: `guide`,
              stroke: k,
            },
          ],
          points: [
            ...(a
              ? [
                  {
                    x: r.baselineQuantity,
                    y: r.baselineExchangeRate,
                    variant: `reference`,
                    appearance: { fill: A },
                  },
                ]
              : []),
            {
              x: r.currentQuantity,
              y: r.currentExchangeRate,
              appearance: { fill: k },
            },
          ],
        });
      }));
  }))();
}
I();
export {
  P as CapitalFlowsCaption,
  N as CapitalFlowsControls,
  F as CapitalFlowsVisualization,
};
//# sourceMappingURL=visualization-97b99b313b18.js.map
