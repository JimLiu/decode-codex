import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as m, t as h } from "./type-759e4fab0713.js";
var g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (h(),
      (g = m.parameters.price.min),
      (_ = m.parameters.price.max),
      (v = 0.1),
      (y = { ...m.parameters.demand_shift, step: 0.1 }),
      (b = (e) => ({
        price:
          typeof e.price == `number` && Number.isFinite(e.price)
            ? Math.min(_, Math.max(g, e.price))
            : m.parameters.price.defaultValue,
        demand_shift:
          typeof e.demand_shift == `number` && Number.isFinite(e.demand_shift)
            ? Math.min(y.max, Math.max(y.min, e.demand_shift))
            : y.defaultValue,
      })),
      (x = (e, t) => 10 - e + t),
      (S = (e) => ({ from: { x: 1 + e, y: 9 }, to: { x: 9 + e, y: 1 } })));
  }))();
}
var w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (n(),
      a(),
      u(),
      f(),
      C(),
      (w = i()),
      (T = t({
        priceAxis: {
          id: `learningBlock.demandCurve.priceAxis`,
          defaultMessage: `Price`,
        },
        quantityAxis: {
          id: `learningBlock.demandCurve.quantityAxis`,
          defaultMessage: `Quantity`,
        },
        priceControl: {
          id: `learningBlock.demandCurve.priceControl`,
          defaultMessage: `Price`,
        },
        priceControlAria: {
          id: `learningBlock.demandCurve.priceControlAria`,
          defaultMessage: `Own price`,
        },
        priceValueAria: {
          id: `learningBlock.demandCurve.priceValueAria`,
          defaultMessage: `Price {price}`,
        },
        demandConditionAria: {
          id: `learningBlock.demandCurve.demandConditionAria`,
          defaultMessage: `Demand shift`,
        },
        demandControl: {
          id: `learningBlock.demandCurve.demandControl`,
          defaultMessage: `Demand shift`,
        },
        movementCaption: {
          id: `learningBlock.demandCurve.movementCaption`,
          defaultMessage: `At price {price}, quantity demanded is {quantity}: movement along the demand curve`,
        },
        increaseCaption: {
          id: `learningBlock.demandCurve.increaseCaption`,
          defaultMessage: `At price {price}, demand increases: quantity rises from {previousQuantity} to {quantity}`,
        },
        decreaseCaption: {
          id: `learningBlock.demandCurve.decreaseCaption`,
          defaultMessage: `At price {price}, demand decreases: quantity falls from {previousQuantity} to {quantity}`,
        },
        visualMovementAria: {
          id: `learningBlock.demandCurve.visualMovementAria`,
          defaultMessage: `Demand graph with price {price} and quantity demanded {quantity}. The point moves along one unchanged downward-sloping demand curve.`,
        },
        visualIncreaseAria: {
          id: `learningBlock.demandCurve.visualIncreaseAria`,
          defaultMessage: `Demand graph at price {price}. Demand shifts right, increasing quantity demanded from {originalQuantity} to {quantity}.`,
        },
        visualDecreaseAria: {
          id: `learningBlock.demandCurve.visualDecreaseAria`,
          defaultMessage: `Demand graph at price {price}. Demand shifts left, decreasing quantity demanded from {originalQuantity} to {quantity}.`,
        },
      })),
      (E = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (D = `var(--text-tertiary)`),
      (O = 5),
      (k = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = S(i.demand_shift),
          o = S(0),
          s = x(i.price, i.demand_shift),
          c = i.demand_shift !== 0,
          l = { x: s, y: i.price },
          u = c
            ? { x: x(i.price, 0), y: i.price }
            : { x: x(O, i.demand_shift), y: O },
          d = c || i.price !== O,
          f =
            i.demand_shift > 0
              ? n.formatMessage(T.visualIncreaseAria, {
                  price: i.price,
                  originalQuantity: 10 - i.price,
                  quantity: s,
                })
              : i.demand_shift < 0
                ? n.formatMessage(T.visualDecreaseAria, {
                    price: i.price,
                    originalQuantity: 10 - i.price,
                    quantity: s,
                  })
                : n.formatMessage(T.visualMovementAria, {
                    price: i.price,
                    quantity: s,
                  });
        return (0, w.jsx)(p, {
          presentationMode: t,
          viewport: k,
          showShiftArrows: !0,
          xAxisLabel: n.formatMessage(T.quantityAxis),
          yAxisLabel: n.formatMessage(T.priceAxis),
          showCoordinateTooltip: !1,
          ariaLabel: f,
          series: [
            ...(c
              ? [
                  {
                    id: `original-demand`,
                    kind: `line-segment`,
                    variant: `reference`,
                    from: o.from,
                    to: o.to,
                    stroke: E,
                  },
                ]
              : []),
            {
              id: `current-demand`,
              kind: `line-segment`,
              from: a.from,
              to: a.to,
              stroke: E,
            },
          ],
          segments: [
            ...(d
              ? [
                  {
                    from: { x: 0, y: u.y },
                    to: u,
                    kind: `guide`,
                    variant: `reference`,
                  },
                  {
                    from: { x: u.x, y: 0 },
                    to: u,
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]
              : []),
            { from: { x: 0, y: i.price }, to: l, kind: `guide`, stroke: E },
            { from: { x: s, y: 0 }, to: l, kind: `guide`, stroke: E },
          ],
          points: [
            ...(d
              ? [{ ...u, appearance: { fill: D }, variant: `reference` }]
              : []),
            { ...l, appearance: { fill: E } },
          ],
        });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = b(e),
          i = x(n.price, n.demand_shift),
          a =
            n.demand_shift > 0
              ? T.increaseCaption
              : n.demand_shift < 0
                ? T.decreaseCaption
                : T.movementCaption;
        return (0, w.jsx)(c, {
          children: (0, w.jsx)(o, {
            children: t.formatMessage(a, {
              price: t.formatNumber(n.price),
              previousQuantity: t.formatNumber(x(n.price, 0)),
              quantity: t.formatNumber(i, { maximumFractionDigits: 2 }),
            }),
          }),
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = b(e);
        return (0, w.jsx)(s, {
          children: (0, w.jsx)(d, {
            inputs: [
              l(
                `price`,
                {
                  variable: n.formatMessage(T.priceControl),
                  min: g,
                  max: _,
                  step: v,
                },
                i,
                t,
                {
                  ariaLabel: n.formatMessage(T.priceControlAria),
                  ariaValueText: n.formatMessage(T.priceValueAria, {
                    price: i.price,
                  }),
                },
              ),
              l(
                `demand_shift`,
                {
                  variable: n.formatMessage(T.demandControl),
                  min: y.min,
                  max: y.max,
                  step: y.step,
                },
                i,
                t,
                { ariaLabel: n.formatMessage(T.demandConditionAria) },
              ),
            ],
          }),
        });
      }));
  }))();
}
N();
export { j as Caption, M as Controls, A as Visualization };
//# sourceMappingURL=visualization-389cd5bc389d.js.map
