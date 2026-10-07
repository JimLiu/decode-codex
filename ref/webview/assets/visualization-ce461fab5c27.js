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
  d as h,
  i as g,
  l as _,
  o as v,
  t as y,
} from "./notation-db130bf677b5.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
} from "./model-46682115233b.js";
var T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      n(),
      s(),
      d(),
      h(),
      p(),
      b(),
      (T = i()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--text-secondary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-color-third)`),
      (A = `color-mix(in srgb, var(--text-secondary) 78%, transparent)`),
      (j = `var(--learning-block-color-companion)`),
      (M = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (N = ({ values: e }) => {
        let n = r(),
          i = w(e);
        return (0, T.jsx)(u, {
          children: (0, T.jsx)(c, {
            children: (0, T.jsx)(t, {
              id: `learningBlock.monopolyPricing.caption.continuous`,
              defaultMessage: `{marginalRevenue} = {marginalCost} at {quantityNotation} = {quantity}; demand sets {priceNotation} = {price}, producing {profit} in economic profit.`,
              values: {
                quantity: M(n, i.quantity),
                price: M(n, i.price),
                profit: M(n, i.totalProfit),
                marginalRevenue: y.marginalRevenue,
                marginalCost: y.marginalCost,
                quantityNotation: y.quantity,
                priceNotation: y.price,
              },
            }),
          }),
        });
      }),
      (P = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = C(e);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.monopolyPricing.controlsDescription`,
            defaultMessage: `Adjust demand and cost to see monopoly output, price, and economic profit change.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.monopolyPricing.controls.demand`,
                  defaultMessage: `Demand`,
                }),
                ...S,
                value: o.demand_change,
                onChange: (e) => {
                  n(
                    { ...o, demand_change: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.monopolyPricing.controls.cost`,
                  defaultMessage: `Cost`,
                }),
                ...S,
                value: o.cost_change,
                onChange: (e) => {
                  n(
                    { ...o, cost_change: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = w(e),
          a = i.quantity,
          o = i.price,
          s = i.averageTotalCost,
          c = x(i.atcOffset),
          l = {
            demand: n.formatMessage({
              id: `learningBlock.monopolyPricing.chart.demand`,
              defaultMessage: `Demand`,
            }),
            mr: g(n, `marginalRevenue`),
            mc: g(n, `marginalCost`),
            atc: g(n, `averageTotalCost`),
            price: v(n),
            quantity: _(n),
          },
          u = [
            {
              x: a,
              y: i.marginalCostIntercept + 0.55 * a,
              appearance: { fill: O },
            },
            { x: a, y: o, appearance: { fill: E } },
          ],
          d = [
            {
              from: { x: a, y: 0 },
              to: { x: a, y: o },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: 0, y: o },
              to: { x: a, y: o },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: 0, y: s },
              to: { x: a, y: s },
              kind: `guide`,
              stroke: A,
            },
          ],
          f = [
            {
              kind: `highlight`,
              points: [
                { x: 0, y: s },
                { x: a, y: s },
                { x: a, y: o },
                { x: 0, y: o },
              ],
              fill: j,
            },
          ],
          p = n.formatMessage(
            {
              id: `learningBlock.monopolyPricing.visualizationDescription`,
              defaultMessage: `Monopoly profit graph. Demand and marginal revenue slope downward, marginal cost slopes upward, and average total cost is U-shaped. MR equals MC at quantity {quantity}; demand sets price {price}; average total cost is {atc}; total profit is {profit}.`,
            },
            {
              quantity: M(n, a),
              price: M(n, o),
              atc: M(n, s),
              profit: M(n, i.totalProfit),
            },
          );
        return (0, T.jsx)(m, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `demand`,
              kind: `line-segment`,
              from: { x: 0, y: i.demandIntercept },
              to: { x: 100, y: i.demandIntercept - 55 },
              label: l.demand,
              stroke: E,
            },
            {
              id: `marginal-revenue`,
              kind: `line-segment`,
              variant: `baseline`,
              from: { x: 0, y: i.marginalRevenueIntercept },
              to: { x: i.marginalRevenueIntercept / 1.1, y: 0 },
              label: l.mr,
              stroke: D,
            },
            {
              id: `marginal-cost`,
              kind: `line-segment`,
              from: { x: 0, y: i.marginalCostIntercept },
              to: { x: 100, y: i.marginalCostIntercept + 55 },
              label: l.mc,
              stroke: O,
            },
            {
              id: `average-total-cost`,
              kind: `polyline`,
              points: c,
              label: l.atc,
              stroke: k,
            },
          ],
          polygons: f,
          segments: d,
          points: u,
          ariaLabel: p,
          showCoordinateTooltip: !1,
          xAxisLabel: l.quantity,
          yAxisLabel: l.price,
          legend: !0,
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.monopolyPricing.legend.profit`,
                defaultMessage: `Profit`,
              }),
              stroke: j,
              fill: j,
            },
          ],
        });
      }));
  }))();
}
I();
export {
  N as MonopolyProfitCaption,
  P as MonopolyProfitControls,
  F as MonopolyProfitVisualization,
};
//# sourceMappingURL=visualization-ce461fab5c27.js.map
