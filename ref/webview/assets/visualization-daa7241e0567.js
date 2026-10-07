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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  d as _,
  i as v,
  l as y,
  n as b,
  t as x,
} from "./notation-db130bf677b5.js";
import { i as S, n as C, r as w } from "./model-15de6e80c0a0.js";
var T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      _(),
      h(),
      w(),
      (T = i()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--red-500)`),
      (A = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (j = { xMin: 0, xMax: 10, yMin: 0, yMax: 10 }),
      (M = ({ values: e }) => {
        let n = S(e);
        return (0, T.jsx)(u, {
          children: (0, T.jsx)(c, {
            children:
              n.pricingMode === `single-price`
                ? (0, T.jsx)(t, {
                    id: `learningBlock.priceDiscrimination.caption.singlePrice`,
                    defaultMessage: `Single price: output stops at monopoly quantity ({quantity}), leaving consumer surplus and deadweight loss`,
                    values: { quantity: x.marketQuantity },
                  })
                : (0, T.jsx)(t, {
                    id: `learningBlock.priceDiscrimination.caption.perfect`,
                    defaultMessage: `Perfect discrimination: output reaches efficient quantity ({quantity}); the firm captures surplus and deadweight loss disappears`,
                    values: { quantity: x.efficientBenchmarkQuantity },
                  }),
          }),
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = S(e),
          s = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.priceDiscrimination.control.singlePrice`,
                defaultMessage: `Single price`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.priceDiscrimination.control.perfect`,
                defaultMessage: `Perfect discrimination`,
              }),
            },
          ]),
          c = o.pricingMode === `single-price` ? 0 : 1;
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.priceDiscrimination.controls`,
            defaultMessage: `Choose a pricing mode to compare the monopoly output and welfare regions on the graph.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: c,
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.priceDiscrimination.control.ariaLabel`,
                  defaultMessage: `Pricing mode`,
                }),
                onChange: (e) => {
                  let t = e === 1 ? `perfect-discrimination` : `single-price`;
                  n(
                    { ...o, pricingMode: t },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = C(e),
          a = t === `thumbnail`,
          o = i.pricingMode === `single-price`,
          s = n.formatMessage({
            id: `learningBlock.priceDiscrimination.graph.demand`,
            defaultMessage: `Demand`,
          }),
          c = v(n, `marginalRevenue`),
          l = b(n),
          u = v(n, `marginalCost`),
          d = o
            ? [
                {
                  kind: `highlight`,
                  points: [
                    { x: 0, y: i.demandIntercept },
                    { x: 0, y: i.monopolyPrice },
                    { x: i.monopolyQuantity, y: i.monopolyPrice },
                  ],
                  fill: E,
                },
                {
                  kind: `highlight`,
                  points: [
                    { x: 0, y: i.monopolyPrice },
                    { x: i.monopolyQuantity, y: i.monopolyPrice },
                    { x: i.monopolyQuantity, y: i.marginalCost },
                    { x: 0, y: i.marginalCost },
                  ],
                  fill: O,
                },
                {
                  kind: `highlight`,
                  points: [
                    { x: i.monopolyQuantity, y: i.monopolyPrice },
                    { x: i.monopolyQuantity, y: i.marginalCost },
                    { x: i.efficientQuantity, y: i.marginalCost },
                  ],
                  fill: k,
                },
              ]
            : [
                {
                  kind: `highlight`,
                  points: [
                    { x: 0, y: i.demandIntercept },
                    { x: i.efficientQuantity, y: i.marginalCost },
                    { x: 0, y: i.marginalCost },
                  ],
                  fill: O,
                },
              ],
          f = o
            ? [
                {
                  from: { x: i.monopolyQuantity, y: 0 },
                  to: { x: i.monopolyQuantity, y: i.monopolyPrice },
                  kind: `guide`,
                  stroke: A,
                },
                {
                  from: { x: 0, y: i.monopolyPrice },
                  to: { x: i.monopolyQuantity, y: i.monopolyPrice },
                  kind: `guide`,
                  stroke: A,
                },
                {
                  from: { x: i.efficientQuantity, y: 0 },
                  to: { x: i.efficientQuantity, y: i.marginalCost },
                  kind: `guide`,
                  variant: `reference`,
                },
              ]
            : [
                {
                  from: { x: i.efficientQuantity, y: 0 },
                  to: { x: i.efficientQuantity, y: i.marginalCost },
                  kind: `guide`,
                  stroke: A,
                },
              ],
          p = [
            ...(o
              ? [
                  {
                    x: i.monopolyQuantity,
                    y: i.marginalCost,
                    appearance: { fill: D },
                  },
                ]
              : []),
            {
              x: o ? i.monopolyQuantity : i.efficientQuantity,
              y: o ? i.monopolyPrice : i.marginalCost,
              appearance: { fill: O },
            },
          ],
          m = o
            ? n.formatMessage({
                id: `learningBlock.priceDiscrimination.visualization.singlePrice`,
                defaultMessage: `Price and quantity graph for a single-price monopoly. Demand slopes downward, marginal revenue is steeper, and marginal cost is horizontal. The monopoly chooses Qm where MR meets MC and charges Pm from demand, leaving consumer surplus and deadweight loss.`,
              })
            : n.formatMessage({
                id: `learningBlock.priceDiscrimination.visualization.perfect`,
                defaultMessage: `Price and quantity graph for perfect price discrimination. Demand is also marginal revenue, output reaches Qe where demand meets marginal cost, and the full surplus area between demand and marginal cost goes to the firm with no deadweight loss.`,
              });
        return (0, T.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: j,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `demand`,
              kind: `line-segment`,
              from: { x: 0, y: i.demandIntercept },
              to: { x: i.demandIntercept, y: 0 },
              label: o ? s : l,
              stroke: E,
            },
            {
              id: `marginal-cost`,
              kind: `line-segment`,
              from: { x: 0, y: i.marginalCost },
              to: { x: 10, y: i.marginalCost },
              label: u,
              stroke: D,
            },
            ...(o
              ? [
                  {
                    id: `marginal-revenue`,
                    kind: `line-segment`,
                    variant: `baseline`,
                    from: { x: 0, y: i.demandIntercept },
                    to: { x: i.demandIntercept / 2, y: 0 },
                    label: c,
                    stroke: E,
                  },
                ]
              : []),
          ],
          polygons: d,
          segments: f,
          points: p,
          legend: [
            { label: s, stroke: E, active: o },
            { label: l, stroke: E, active: !o },
            { label: u, stroke: D },
            { label: c, stroke: E, variant: `baseline`, active: o },
          ],
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.priceDiscrimination.legend.consumerSurplus`,
                defaultMessage: `Consumer surplus`,
              }),
              stroke: E,
              fill: E,
              active: o,
            },
            {
              label: n.formatMessage({
                id: `learningBlock.priceDiscrimination.legend.producerSurplus`,
                defaultMessage: `Producer surplus`,
              }),
              stroke: O,
              fill: O,
            },
            {
              label: n.formatMessage({
                id: `learningBlock.priceDiscrimination.legend.deadweightLoss`,
                defaultMessage: `Deadweight loss`,
              }),
              stroke: k,
              fill: k,
              active: o,
            },
          ],
          ariaLabel: m,
          showCoordinateTooltip: !1,
          xAxisLabel: a ? void 0 : y(n),
          yAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.priceDiscrimination.graph.priceAxis`,
                defaultMessage: `Price / cost`,
              }),
        });
      }));
  }))();
}
F();
export {
  M as PriceDiscriminationCaption,
  N as PriceDiscriminationControls,
  P as PriceDiscriminationVisualization,
};
//# sourceMappingURL=visualization-daa7241e0567.js.map
