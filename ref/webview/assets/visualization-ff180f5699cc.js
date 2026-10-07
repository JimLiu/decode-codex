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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  c as _,
  d as v,
  i as y,
  l as b,
  o as x,
  t as S,
} from "./notation-db130bf677b5.js";
import { n as C, r as w } from "./tokenize-math-block-92dba400da42.js";
import { n as T, t as E } from "./null-throws-c7a886463bcb.js";
import { i as D, n as O, r as k, t as A } from "./model-aca3a1cd0c97.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      n(),
      s(),
      p(),
      v(),
      d(),
      C(),
      E(),
      h(),
      k(),
      (j = i()),
      (M = 120),
      (N = 110),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-companion)`),
      (I = `var(--learning-block-color-third)`),
      (L = `var(--learning-block-color-companion)`),
      (R = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (z = T(w(`y = 29.5 + 0.005*(x - 40)^2 + 0.01*x*(x - 40)`))),
      (B = T(w(`y = 29.5 + 0.005*(x - 40)^2 + 250/x`))),
      (V = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (H = ({ values: e }) => {
        let n = r(),
          i = O(D(e)),
          a = V(n, i.profitMaximizingOutput),
          o = V(n, i.totalProfit);
        return (0, j.jsx)(u, {
          children: (0, j.jsx)(c, {
            children: (0, j.jsx)(t, {
              id: `learningBlock.competitiveFirmProfit.caption.profitAtOptimum`,
              defaultMessage: `At profit-maximizing quantity ({optimalQuantity}) = {quantity}, {marginalRevenue} = {marginalCost} and economic profit is {profit}`,
              values: {
                quantity: a,
                profit: o,
                optimalQuantity: S.optimalQuantity,
                marginalRevenue: S.marginalRevenue,
                marginalCost: S.marginalCost,
              },
            }),
          }),
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e),
          s = f(i),
          c = i.formatMessage({
            id: `learningBlock.competitiveFirmProfit.controls.priceUnit`,
            defaultMessage: `market price`,
          });
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.competitiveFirmProfit.controls.marketPriceDescription`,
            defaultMessage: `Adjust the market price to update the profit-maximizing output where marginal revenue equals marginal cost and the shaded economic-profit rectangle.`,
          }),
          children: (0, j.jsx)(m, {
            inputs: [
              {
                variable: S.price,
                variableFormat: `katex`,
                unit: c,
                min: A.min,
                max: A.max,
                step: A.step,
                value: o.marketPrice,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.competitiveFirmProfit.controls.marketPrice`,
                  defaultMessage: `Market price`,
                }),
                ...s,
                onChange: (e) => {
                  n(
                    { ...o, marketPrice: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = O(D(e)),
          o = V(n, a.profitMaximizingOutput),
          s = V(n, a.marketPrice),
          c = V(n, a.atcAtProfitMaximizingOutput),
          l = V(n, a.totalProfit),
          u = _(n),
          d = y(n, `marginalCost`),
          f = y(n, `averageTotalCost`),
          p = {
            kind: `highlight`,
            points: [
              { x: 0, y: a.atcAtProfitMaximizingOutput },
              { x: a.profitMaximizingOutput, y: a.atcAtProfitMaximizingOutput },
              { x: a.profitMaximizingOutput, y: a.marketPrice },
              { x: 0, y: a.marketPrice },
            ],
            fill: L,
          },
          m = [
            {
              from: { x: a.profitMaximizingOutput, y: 0 },
              to: { x: a.profitMaximizingOutput, y: a.marketPrice },
              kind: `guide`,
              stroke: R,
            },
            {
              from: { x: 0, y: a.atcAtProfitMaximizingOutput },
              to: {
                x: a.profitMaximizingOutput,
                y: a.atcAtProfitMaximizingOutput,
              },
              kind: `guide`,
              stroke: R,
            },
          ],
          h = [
            {
              x: a.profitMaximizingOutput,
              y: a.marketPrice,
              appearance: { fill: P },
            },
          ],
          v = n.formatMessage(
            {
              id: `learningBlock.competitiveFirmProfit.visualization`,
              defaultMessage: `Competitive firm graph with market price {price}, profit-maximizing output {quantity}, average total cost {atc} at that output, and economic profit {profit}. The horizontal price, marginal revenue, demand, and average revenue line intersects rising marginal cost at the maximizing output.`,
            },
            { price: s, quantity: o, atc: c, profit: l },
          );
        return (0, j.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: M, yMin: 0, yMax: N },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `market-price`,
              kind: `line-segment`,
              from: { x: 0, y: a.marketPrice },
              to: { x: M, y: a.marketPrice },
              label: u,
              stroke: P,
            },
            {
              id: `marginal-cost`,
              kind: `sampled-function`,
              rpn: z,
              label: d,
              stroke: F,
            },
            {
              id: `average-total-cost`,
              kind: `sampled-function`,
              rpn: B,
              label: f,
              stroke: I,
            },
          ],
          polygons: [p],
          segments: m,
          points: h,
          legend: !0,
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.competitiveFirmProfit.legend.profit`,
                defaultMessage: `Profit`,
              }),
              stroke: L,
              fill: L,
              active: a.totalProfit > 0,
            },
          ],
          ariaLabel: v,
          showCoordinateTooltip: !1,
          xAxisLabel: i ? void 0 : b(n),
          yAxisLabel: i ? void 0 : x(n),
        });
      }));
  }))();
}
G();
export {
  H as CompetitiveFirmProfitCaption,
  U as CompetitiveFirmProfitControls,
  W as CompetitiveFirmProfitVisualization,
};
//# sourceMappingURL=visualization-ff180f5699cc.js.map
