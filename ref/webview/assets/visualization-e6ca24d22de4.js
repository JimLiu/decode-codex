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
import { d as h, i as g, o as _, t as v } from "./notation-db130bf677b5.js";
import { a as y, i as b, n as x, r as S } from "./model-191c8f4eecc7.js";
var C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      s(),
      d(),
      h(),
      p(),
      b(),
      (C = i()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-companion)`),
      (E = `var(--learning-block-color-third)`),
      (D = `var(--learning-block-accent)`),
      (O = (e, t, n, r = 36) =>
        Array.from({ length: r }, (i, a) => {
          let o = t + ((n - t) * a) / (r - 1);
          return { x: o, y: e(o) };
        })),
      (k = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 1,
        })),
      (A = (e, t) =>
        t === `fair_return`
          ? e.formatMessage({
              id: `learningBlock.naturalMonopoly.choice.fairReturn`,
              defaultMessage: `Fair return`,
            })
          : e.formatMessage({
              id: `learningBlock.naturalMonopoly.choice.marginalCost`,
              defaultMessage: `Marginal cost`,
            })),
      (j = ({ values: e }) => {
        let n = S(e);
        return (0, C.jsx)(u, {
          children: (0, C.jsx)(c, {
            children:
              n.regulation === `fair_return`
                ? (0, C.jsx)(t, {
                    id: `learningBlock.naturalMonopoly.caption.fairReturn`,
                    defaultMessage: `Fair return sets {price} = {averageCost}: the firm covers cost, but {price} remains above {marginalCost}.`,
                    values: {
                      price: v.price,
                      averageCost: v.averageTotalCost,
                      marginalCost: v.marginalCost,
                    },
                  })
                : (0, C.jsx)(t, {
                    id: `learningBlock.naturalMonopoly.caption.marginalCost`,
                    defaultMessage: `Marginal-cost pricing sets {price} = {marginalCost}: output is efficient, but price is below {averageCost}.`,
                    values: {
                      price: v.price,
                      marginalCost: v.marginalCost,
                      averageCost: v.averageTotalCost,
                    },
                  }),
          }),
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        let i = r(),
          o = y(e),
          s = [
            {
              value: 0,
              label: A(i, `fair_return`),
              ariaLabel: i.formatMessage({
                id: `learningBlock.naturalMonopoly.control.fairReturn`,
                defaultMessage: `Choose fair-return pricing`,
              }),
            },
            {
              value: 1,
              label: A(i, `marginal_cost`),
              ariaLabel: i.formatMessage({
                id: `learningBlock.naturalMonopoly.control.marginalCost`,
                defaultMessage: `Choose marginal-cost pricing`,
              }),
            },
          ];
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.naturalMonopoly.controls.description`,
            defaultMessage: `Choose a regulated price rule. The graph keeps demand, marginal revenue, marginal cost, and average total cost fixed while the selected price and quantity guides move.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.naturalMonopoly.control.label`,
                  defaultMessage: `Regulated price rule`,
                }),
                variable: i.formatMessage({
                  id: `learningBlock.naturalMonopoly.control.visibleLabel`,
                  defaultMessage: `Pricing rule`,
                }),
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: o.regulation === `fair_return` ? 0 : 1,
                options: s,
                onChange: (e) =>
                  n(
                    { regulation: e === 0 ? `fair_return` : `marginal_cost` },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = S(e),
          o = [
            {
              from: { x: a.quantity, y: 0 },
              to: { x: a.quantity, y: a.price },
              kind: `guide`,
              stroke: D,
            },
            {
              from: { x: 0, y: a.price },
              to: { x: a.quantity, y: a.price },
              kind: `guide`,
              stroke: D,
            },
          ],
          s = A(n, a.regulation),
          c = n.formatMessage(
            {
              id: `learningBlock.naturalMonopoly.visualization`,
              defaultMessage: `Natural monopoly graph with falling average total cost, demand, marginal revenue, and marginal cost. {choice} pricing selects price {price} and quantity {quantity}.`,
            },
            { choice: s, price: k(n, a.price), quantity: k(n, a.quantity) },
          );
        return (0, C.jsx)(m, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 11.3, yMin: 0, yMax: 10.8 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `demand`,
              kind: `line-segment`,
              from: { x: 0.5, y: x.demand(0.5) },
              to: { x: 11, y: x.demand(11) },
              label: `Demand`,
              stroke: w,
            },
            {
              id: `marginal-revenue`,
              kind: `line-segment`,
              variant: `baseline`,
              from: { x: 0.5, y: x.marginalRevenue(0.5) },
              to: { x: 6.6, y: x.marginalRevenue(6.6) },
              label: g(n, `marginalRevenue`),
              stroke: w,
            },
            {
              id: `marginal-cost`,
              kind: `line-segment`,
              from: { x: 0.5, y: x.marginalCost(0.5) },
              to: { x: 11, y: x.marginalCost(11) },
              label: g(n, `marginalCost`),
              stroke: T,
            },
            {
              id: `average-total-cost`,
              kind: `polyline`,
              points: O(x.averageTotalCost, 0.55, 11),
              label: g(n, `averageTotalCost`),
              stroke: E,
            },
          ],
          segments: o,
          points: [{ x: a.quantity, y: a.price, appearance: { fill: D } }],
          legend: !0,
          ariaLabel: c,
          showCoordinateTooltip: !1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.naturalMonopoly.axis.quantity`,
                defaultMessage: `Quantity`,
              }),
          yAxisLabel: i ? void 0 : _(n),
        });
      }));
  }))();
}
P();
export {
  j as NaturalMonopolyCaption,
  M as NaturalMonopolyControls,
  N as NaturalMonopolyVisualization,
};
//# sourceMappingURL=visualization-e6ca24d22de4.js.map
