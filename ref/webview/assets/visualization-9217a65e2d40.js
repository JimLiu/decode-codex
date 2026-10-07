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
import { i as d, o as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  i as v,
  n as y,
  r as b,
  t as x,
} from "./format-currency-eb8e6670acd3.js";
import {
  n as S,
  t as C,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as w, r as T } from "./tokenize-math-block-92dba400da42.js";
import { n as E, t as D } from "./null-throws-c7a886463bcb.js";
import {
  a as O,
  i as k,
  n as A,
  o as j,
  r as M,
  t as N,
} from "./model-838233d701ed.js";
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (o(),
      n(),
      s(),
      m(),
      w(),
      v(),
      d(),
      D(),
      g(),
      S(),
      O(),
      (P = i()),
      (F = 900),
      (I = 10500),
      (L = `var(--learning-block-accent)`),
      (R = `var(--learning-block-color-secondary)`),
      (z = `var(--learning-block-color-third)`),
      (B = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (V = E(T(`y = d*s/x`))),
      (H = E(T(`y = h*x/2`))),
      (U = E(T(`y = d*s/x + h*x/2`))),
      (W = (e, t) =>
        x(e, t, {
          currencyCode: b(e),
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        })),
      (G = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: t >= 100 ? 0 : 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (K = ({ values: e }) => {
        let n = r(),
          i = k(j(e));
        return (0, P.jsxs)(u, {
          children: [
            (0, P.jsx)(c, {
              content: `Q^*=\\sqrt{\\frac{2DS}{H}}=\\sqrt{\\frac{2(${G(n, i.annualDemand)})(${G(n, i.orderCost)})}{${G(n, i.holdingCost)}}}=${G(n, i.eoq)}`,
              format: `katex`,
            }),
            (0, P.jsx)(c, {
              children: (0, P.jsx)(t, {
                id: `learningBlock.economicOrderQuantity.equalCostsSummary`,
                defaultMessage: `Ordering cost = holding cost = {cost}/yr`,
                values: { cost: W(n, i.orderingCostAtEoq) },
              }),
            }),
          ],
        });
      }),
      (q = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = j(e),
          s = y(i, b(i)),
          c = p(i),
          u = i.formatMessage({
            id: `learningBlock.economicOrderQuantity.controls.unit.unitsPerYear`,
            defaultMessage: `units/yr`,
          }),
          d = i.formatMessage(
            {
              id: `learningBlock.economicOrderQuantity.controls.unit.usdPerOrder`,
              defaultMessage: `{currency}/order`,
            },
            { currency: s },
          ),
          f = i.formatMessage(
            {
              id: `learningBlock.economicOrderQuantity.controls.unit.usdPerUnitPerYear`,
              defaultMessage: `{currency}/unit/yr`,
            },
            { currency: s },
          );
        return (0, P.jsx)(l, {
          screenReaderContent: (0, P.jsx)(t, {
            id: `learningBlock.economicOrderQuantity.controls`,
            defaultMessage: `Annual demand, order cost, and annual holding cost sliders update the EOQ cost chart. In this classic EOQ model, economic order quantity is the order size where ordering and holding costs are equal and total relevant annual cost is minimized.`,
          }),
          children: (0, P.jsx)(h, {
            inputs: [
              {
                variable: `D`,
                variableFormat: `katex`,
                unit: u,
                min: N.min,
                max: N.max,
                step: N.step,
                value: o.annualDemand,
                ...c,
                onChange: (e) => {
                  n(
                    { ...o, annualDemand: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `S`,
                variableFormat: `katex`,
                unit: d,
                min: M.min,
                max: M.max,
                step: M.step,
                value: o.orderCost,
                ...c,
                onChange: (e) => {
                  n(
                    { ...o, orderCost: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `H`,
                variableFormat: `katex`,
                unit: f,
                min: A.min,
                max: A.max,
                step: A.step,
                value: o.holdingCost,
                ...c,
                onChange: (e) => {
                  n(
                    { ...o, holdingCost: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (J = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = j(e),
          o = k(a),
          s = i
            ? void 0
            : [
                {
                  label: n.formatMessage({
                    id: `learningBlock.economicOrderQuantity.orderingCostLabel`,
                    defaultMessage: `Ordering cost`,
                  }),
                  stroke: L,
                },
                {
                  label: n.formatMessage({
                    id: `learningBlock.economicOrderQuantity.holdingCostLabel`,
                    defaultMessage: `Holding cost`,
                  }),
                  stroke: R,
                },
                {
                  label: n.formatMessage({
                    id: `learningBlock.economicOrderQuantity.totalCostLabel`,
                    defaultMessage: `Total cost`,
                  }),
                  stroke: z,
                  strokeWidth: 1.7,
                },
              ],
          c = [
            {
              x: o.eoq,
              y: o.totalCostAtEoq,
              appearance: {
                fill: z,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 1 : 1.5,
                radius: i ? 3.3 : 4.2,
              },
            },
          ],
          l = n.formatMessage({
            id: `learningBlock.economicOrderQuantity.eoqAxisLabel`,
            defaultMessage: `Q*`,
          }),
          u = [
            {
              from: { x: o.eoq, y: 0 },
              to: { x: o.eoq, y: o.totalCostAtEoq },
              kind: `guide`,
              stroke: B,
              strokeWidth: i ? 1 : 1.2,
              strokeDasharray: `4 4`,
            },
            ...(i
              ? []
              : [
                  {
                    from: { x: o.eoq, y: 0 },
                    to: { x: o.eoq, y: 0 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: l,
                    labelPlacement: `right`,
                    labelOffsetPx: 4,
                  },
                ]),
          ],
          d = n.formatMessage(
            {
              id: `learningBlock.economicOrderQuantity.visualization`,
              defaultMessage: `Classic economic order quantity chart with annual demand {demandCount, plural, one {{demand} unit} other {{demand} units}}, order cost {orderCost} per order, holding cost {holdingCost} per unit per year, and EOQ {quantity}. The minimum total relevant annual cost occurs where ordering and holding costs balance.`,
            },
            {
              demandCount: f(o.annualDemand, {
                maximumFractionDigits: o.annualDemand >= 100 ? 0 : 1,
              }),
              demand: G(n, o.annualDemand),
              orderCost: W(n, o.orderCost),
              holdingCost: W(n, o.holdingCost),
              quantity: G(n, o.eoq),
            },
          );
        return (0, P.jsx)(_, {
          className:
            t === `thumbnail` ? void 0 : `learning-block-wide-safe-bottom`,
          ...C(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: F, yMin: 0, yMax: I },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `ordering-cost`,
              kind: `sampled-function`,
              rpn: V,
              constants: { d: o.annualDemand, s: o.orderCost },
              stroke: L,
              strokeWidth: 2,
            },
            {
              id: `holding-cost`,
              kind: `sampled-function`,
              rpn: H,
              constants: { h: o.holdingCost },
              stroke: R,
              strokeWidth: 2,
            },
            {
              id: `total-cost`,
              kind: `sampled-function`,
              rpn: U,
              constants: {
                d: o.annualDemand,
                s: o.orderCost,
                h: o.holdingCost,
              },
              stroke: z,
              strokeWidth: 1.7,
              opacity: 0.92,
            },
          ],
          segments: u,
          points: c,
          legend: s,
          ariaLabel: d,
          showCoordinateTooltip: !1,
          seriesStrokeWidthScale: t === `thumbnail` ? 1.3 : 1,
          xAxisLabel:
            t === `thumbnail`
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.economicOrderQuantity.chart.axis.orderQuantity`,
                  defaultMessage: `Order quantity`,
                }),
          yAxisLabel:
            t === `thumbnail`
              ? void 0
              : n.formatMessage(
                  {
                    id: `learningBlock.economicOrderQuantity.chart.axis.annualCost.usd`,
                    defaultMessage: `{currency}/yr`,
                  },
                  { currency: y(n, b(n)) },
                ),
        });
      }));
  }))();
}
Y();
export {
  K as EconomicOrderQuantityCaption,
  q as EconomicOrderQuantityControls,
  J as EconomicOrderQuantityVisualization,
};
//# sourceMappingURL=visualization-9217a65e2d40.js.map
