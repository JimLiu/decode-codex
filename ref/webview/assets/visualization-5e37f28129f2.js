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
  i as _,
  n as v,
  r as y,
  t as b,
} from "./format-currency-eb8e6670acd3.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as C,
  i as w,
  n as T,
  o as E,
  r as D,
  t as O,
} from "./model-ee512c0edf31.js";
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (x(),
      o(),
      n(),
      s(),
      p(),
      _(),
      d(),
      h(),
      C(),
      (k = i()),
      (A = 60),
      (j = 2200),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--learning-block-color-companion)`),
      (P = `var(--red-500)`),
      (F = `var(--green-500)`),
      (I = 92),
      (L = (e, t) =>
        b(e, t, {
          currencyCode: y(e),
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        })),
      (R = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: t >= 10 ? 0 : 1,
          minimumFractionDigits: 0,
          useGrouping: !0,
        })),
      (z = (e, t, n) => Math.min(Math.max(e, t), n)),
      (B = (e, t) => e * t),
      (V = (e, t, n) => t + e * n),
      (H = {
        fill: `transparent`,
        stroke: `transparent`,
        strokeWidth: 0,
        radius: 0,
      }),
      (U = { fill: `transparent`, stroke: `transparent`, text: M, divider: M }),
      (W = { fill: `transparent`, stroke: `transparent`, text: N, divider: N }),
      (G = ({ values: e }) => {
        let n = r(),
          i = (e) => S(R(n, e)),
          a = w(E(e)),
          o =
            a.hasBreakEven && a.breakEvenQuantity !== null
              ? `Q^*=\\frac{F}{p-v}=\\frac{${i(a.fixedCost)}}{${i(a.price)}-${i(a.variableCost)}}=${i(a.breakEvenQuantity)}`
              : `p\\le v\\Longrightarrow \\nexists Q^*`;
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: o, format: `katex` }),
            (0, k.jsx)(c, {
              children:
                a.hasBreakEven && a.breakEvenQuantity !== null
                  ? (0, k.jsx)(t, {
                      id: `learningBlock.breakEvenQuantity.breakEvenSummary`,
                      defaultMessage: `Q* is the break-even quantity where total revenue matches total cost.`,
                    })
                  : (0, k.jsx)(t, {
                      id: `learningBlock.breakEvenQuantity.noBreakEvenSummary`,
                      defaultMessage: `Unable to break even when the cost of each good is more than the price.`,
                    }),
            }),
          ],
        });
      }),
      (K = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = E(e),
          s = v(i, y(i)),
          c = f(i),
          u = i.formatMessage(
            {
              id: `learningBlock.breakEvenQuantity.controls.unit.usdPerUnit`,
              defaultMessage: `{currency}/unit`,
            },
            { currency: s },
          );
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.breakEvenQuantity.controls`,
            defaultMessage: `Fixed cost, variable cost per unit, and price per unit sliders update the revenue and total cost lines. Break-even quantity exists only when price exceeds variable cost.`,
          }),
          children: (0, k.jsx)(m, {
            inputs: [
              {
                variable: `F`,
                variableFormat: `katex`,
                unit: s,
                min: O.min,
                max: O.max,
                step: O.step,
                value: o.fixedCost,
                minSliderWidthPx: I,
                ...c,
                onChange: (e) => {
                  n(
                    { ...o, fixedCost: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `v`,
                variableFormat: `katex`,
                unit: u,
                min: D.min,
                max: D.max,
                step: D.step,
                value: o.variableCost,
                minSliderWidthPx: I,
                ...c,
                onChange: (e) => {
                  n(
                    { ...o, variableCost: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `p`,
                variableFormat: `katex`,
                unit: u,
                min: T.min,
                max: T.max,
                step: T.step,
                value: o.price,
                minSliderWidthPx: I,
                ...c,
                onChange: (e) => {
                  n(
                    { ...o, price: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = E(e),
          o = w(a),
          s = A,
          c = V(s, o.fixedCost, o.variableCost),
          l = B(s, o.price),
          u = o.breakEvenQuantity ?? 0,
          d = o.breakEvenRevenue ?? 0,
          f = o.hasBreakEven && u <= A && d <= j,
          p = o.hasBreakEven && !f,
          m =
            c > j && o.variableCost > 0
              ? z((j - o.fixedCost) / o.variableCost, u, A)
              : A,
          h = Math.min(B(m, o.price), j),
          _ = Math.min(V(m, o.fixedCost, o.variableCost), j),
          b = l > j ? z(j / o.price, u, m) : null,
          x =
            f && m > u
              ? [
                  { x: u, y: d },
                  ...(b === null
                    ? [{ x: m, y: h }]
                    : [{ x: b, y: j }, ...(b < m ? [{ x: m, y: j }] : [])]),
                  { x: m, y: _ },
                ]
              : [],
          S =
            o.hasBreakEven && o.breakEvenQuantity !== null
              ? n.formatMessage(
                  {
                    id: `learningBlock.breakEvenQuantity.markerLabel`,
                    defaultMessage: `Q*`,
                  },
                  {},
                )
              : ``,
          C = n.formatMessage({
            id: `learningBlock.breakEvenQuantity.noBreakEven`,
            defaultMessage: `No break-even: p <= v`,
          }),
          T =
            o.breakEvenQuantity === null
              ? ``
              : n.formatMessage(
                  {
                    id: `learningBlock.breakEvenQuantity.offChartBreakEven`,
                    defaultMessage: `Q* = {quantity} beyond chart range`,
                  },
                  { quantity: R(n, o.breakEvenQuantity) },
                ),
          D = [
            ...(i || f
              ? []
              : p
                ? [
                    {
                      x: A / 2,
                      y: 2020,
                      label: T,
                      labelPosition: `below`,
                      labelPillColorOverride: U,
                      appearance: H,
                    },
                  ]
                : [
                    {
                      x: A / 2,
                      y: 2020,
                      label: C,
                      labelPosition: `below`,
                      labelPillColorOverride: W,
                      appearance: H,
                    },
                  ]),
            { x: 0, y: o.fixedCost, appearance: { fill: N } },
            ...(f ? [{ x: u, y: d, appearance: { fill: M } }] : []),
          ],
          O =
            f && !i
              ? [
                  {
                    from: { x: u, y: 0 },
                    to: { x: u, y: d },
                    kind: `guide`,
                    stroke: M,
                  },
                  {
                    from: { x: u, y: 0 },
                    to: { x: u, y: 0 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: S,
                    labelPlacement: `right`,
                    labelOffsetPx: 4,
                  },
                ]
              : [],
          I =
            f && !i
              ? [
                  {
                    kind: `highlight`,
                    points: [
                      { x: 0, y: 0 },
                      { x: u, y: d },
                      { x: 0, y: o.fixedCost },
                    ],
                    fill: P,
                  },
                  ...(x.length >= 3
                    ? [{ kind: `highlight`, points: x, fill: F }]
                    : []),
                ]
              : [],
          G =
            o.hasBreakEven && o.breakEvenQuantity !== null
              ? n.formatMessage(
                  {
                    id: `learningBlock.breakEvenQuantity.visualizationWithBreakEven`,
                    defaultMessage: `Break-even chart with fixed cost {fixedCost}, variable cost {variableCost} per unit, price {price} per unit, and break-even quantity {quantity}.`,
                  },
                  {
                    fixedCost: L(n, o.fixedCost),
                    variableCost: L(n, o.variableCost),
                    price: L(n, o.price),
                    quantity: R(n, o.breakEvenQuantity),
                  },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.breakEvenQuantity.visualizationWithoutBreakEven`,
                    defaultMessage: `Break-even chart with fixed cost {fixedCost}, variable cost {variableCost} per unit, and price {price} per unit. No break-even quantity exists because price is not greater than variable cost.`,
                  },
                  {
                    fixedCost: L(n, o.fixedCost),
                    variableCost: L(n, o.variableCost),
                    price: L(n, o.price),
                  },
                );
        return (0, k.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: A, yMin: 0, yMax: j },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `revenue`,
              kind: `line-segment`,
              from: { x: 0, y: 0 },
              to: { x: A, y: l },
              label: n.formatMessage({
                id: `learningBlock.breakEvenQuantity.revenueLabel`,
                defaultMessage: `Revenue`,
              }),
              stroke: M,
            },
            {
              id: `total-cost`,
              kind: `line-segment`,
              from: { x: 0, y: o.fixedCost },
              to: { x: A, y: c },
              label: n.formatMessage({
                id: `learningBlock.breakEvenQuantity.totalCostLabel`,
                defaultMessage: `Total cost`,
              }),
              stroke: N,
            },
          ],
          polygons: I,
          segments: O,
          points: D,
          legend: !0,
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.breakEvenQuantity.legend.loss`,
                defaultMessage: `Loss`,
              }),
              stroke: P,
              fill: P,
              active: f,
            },
            {
              label: n.formatMessage({
                id: `learningBlock.breakEvenQuantity.legend.profit`,
                defaultMessage: `Profit`,
              }),
              stroke: F,
              fill: F,
              active: f && x.length >= 3,
            },
          ],
          ariaLabel: G,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.breakEvenQuantity.chart.axis.quantity`,
            defaultMessage: `Quantity`,
          }),
          yAxisLabel: v(n, y(n)),
        });
      }));
  }))();
}
J();
export {
  G as BreakEvenQuantityCaption,
  K as BreakEvenQuantityControls,
  q as BreakEvenQuantityVisualization,
};
//# sourceMappingURL=visualization-5e37f28129f2.js.map
