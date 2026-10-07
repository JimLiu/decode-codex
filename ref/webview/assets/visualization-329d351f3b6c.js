import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { n as h, t as g } from "./type-592d41260a2e.js";
var _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (g(),
      (_ = h.parameters.price.min),
      (v = h.parameters.price.max),
      (y = 0.1),
      (b = h.parameters.price.defaultValue),
      (x = { ...h.parameters.supplyShift, step: 0.1 }),
      (S = (e) => ({
        price: Math.min(v, Math.max(_, Number.isFinite(e.price) ? e.price : b)),
        supplyShift: Number.isFinite(e.supplyShift)
          ? Math.min(x.max, Math.max(x.min, e.supplyShift))
          : x.defaultValue,
      })),
      (C = (e, t) => 1.4 + e * 0.72 + t * 1.35),
      (w = (e) => ({
        from: { x: C(1.2, e), y: 1.2 },
        to: { x: C(8.8, e), y: 8.8 },
      })),
      (T = ({ price: e, supplyShift: t }) => {
        let n = C(e, t),
          r = C(e, 0);
        return {
          baselineQuantity: r,
          quantity: n,
          quantityDifference: n - r,
          shiftDirection: t < 0 ? `left` : t > 0 ? `right` : `none`,
        };
      }));
  }))();
}
var D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      E(),
      (D = i()),
      (O = t({
        price: {
          id: `learningBlock.supplyCurve.price`,
          defaultMessage: `Price`,
        },
        quantity: {
          id: `learningBlock.supplyCurve.quantity`,
          defaultMessage: `Quantity`,
        },
        supplyCondition: {
          id: `learningBlock.supplyCurve.supplyCondition`,
          defaultMessage: `Supply shift`,
        },
        graphAria: {
          id: `learningBlock.supplyCurve.graphAria`,
          defaultMessage: `Supply curve graph at price {price}, with quantity supplied {quantity} and a supply shift of {shift}.`,
        },
        pointAria: {
          id: `learningBlock.supplyCurve.pointAria`,
          defaultMessage: `At price {price}, quantity supplied is {quantity} on the current supply curve.`,
        },
        alongCaption: {
          id: `learningBlock.supplyCurve.alongCaption`,
          defaultMessage: `Price {price} selects quantity {quantity} on the same S curve: a change in quantity supplied.`,
        },
        rightCaption: {
          id: `learningBlock.supplyCurve.rightCaption`,
          defaultMessage: `Supply shifts right. At price {price}, quantity supplied rises from {previousQuantity} to {quantity}.`,
        },
        leftCaption: {
          id: `learningBlock.supplyCurve.leftCaption`,
          defaultMessage: `Supply shifts left. At price {price}, quantity supplied falls from {previousQuantity} to {quantity}.`,
        },
        priceAria: {
          id: `learningBlock.supplyCurve.priceAria`,
          defaultMessage: `Price`,
        },
        costsAria: {
          id: `learningBlock.supplyCurve.costsAria`,
          defaultMessage: `Supply shift`,
        },
      })),
      (k = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (A = `var(--text-tertiary)`),
      (j = k),
      (M = (e) => (Number.isInteger(e) ? String(e) : e.toFixed(1))),
      (N = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = S(e);
        return (0, D.jsx)(l, {
          children: (0, D.jsx)(f, {
            inputs: [
              {
                variable: n.formatMessage(O.price),
                min: _,
                max: v,
                step: y,
                value: i.price,
                ariaLabel: n.formatMessage(O.priceAria),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, price: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: n.formatMessage(O.supplyCondition),
                min: x.min,
                max: x.max,
                step: x.step,
                value: i.supplyShift,
                ariaLabel: n.formatMessage(O.costsAria),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, supplyShift: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = S(e),
          { quantity: i } = T(n),
          a = t.formatNumber(n.price),
          o = t.formatNumber(i, { maximumFractionDigits: 1 }),
          s =
            n.supplyShift > 0
              ? O.rightCaption
              : n.supplyShift < 0
                ? O.leftCaption
                : O.alongCaption;
        return (0, D.jsx)(u, {
          children: (0, D.jsx)(c, {
            children: t.formatMessage(s, {
              price: a,
              previousQuantity: t.formatNumber(C(n.price, 0), {
                maximumFractionDigits: 2,
              }),
              quantity: o,
            }),
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = T(i),
          o = w(i.supplyShift),
          s = w(0),
          c = { x: a.quantity, y: i.price },
          l = i.supplyShift !== 0,
          u = l
            ? { x: C(i.price, 0), y: i.price }
            : { x: C(b, i.supplyShift), y: b },
          d = l || i.price !== b;
        return (0, D.jsx)(m, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 9.5, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
          },
          showShiftArrows: !0,
          xAxisLabel: n.formatMessage(O.quantity),
          yAxisLabel: n.formatMessage(O.price),
          showCoordinateTooltip: !1,
          ariaLabel: n.formatMessage(O.graphAria, {
            price: n.formatNumber(i.price),
            quantity: n.formatNumber(a.quantity, { maximumFractionDigits: 2 }),
            shift: n.formatNumber(i.supplyShift),
          }),
          series: [
            ...(l
              ? [
                  {
                    id: `baseline-supply`,
                    kind: `line-segment`,
                    variant: `reference`,
                    from: s.from,
                    to: s.to,
                    stroke: k,
                  },
                ]
              : []),
            {
              id: `active-supply`,
              kind: `line-segment`,
              from: o.from,
              to: o.to,
              stroke: k,
            },
          ],
          segments: [
            ...(d
              ? [
                  {
                    id: `previous-price-guide`,
                    from: { x: 0, y: u.y },
                    to: u,
                    kind: `guide`,
                    variant: `reference`,
                  },
                  {
                    id: `previous-quantity-guide`,
                    from: { x: u.x, y: 0 },
                    to: u,
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]
              : []),
            {
              id: `price-guide`,
              from: { x: 0, y: i.price },
              to: c,
              kind: `guide`,
              stroke: j,
            },
            {
              id: `quantity-guide`,
              from: { x: c.x, y: 0 },
              to: c,
              kind: `guide`,
              stroke: j,
            },
          ],
          points: [
            ...(d
              ? [{ ...u, appearance: { fill: A }, variant: `reference` }]
              : []),
            {
              ...c,
              style: `dot`,
              appearance: { fill: j },
              ariaLabel: n.formatMessage(O.pointAria, {
                price: n.formatNumber(i.price),
                quantity: n.formatNumber(a.quantity, {
                  maximumFractionDigits: 1,
                }),
              }),
            },
          ],
          formatCoordinateValue: M,
        });
      }));
  }))();
}
I();
export {
  P as SupplyCurveCaption,
  N as SupplyCurveControls,
  F as SupplyCurveVisualization,
};
//# sourceMappingURL=visualization-329d351f3b6c.js.map
