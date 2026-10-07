import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, r as u } from "./format-number-input-b026fe0339b2.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  t as C,
} from "./model-f4619baf1cd0.js";
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (n(),
      a(),
      d(),
      m(),
      l(),
      g(),
      v(),
      (w = i()),
      (T = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--text-tertiary)`),
      (O = (e, t) =>
        t === `elastic`
          ? e.formatMessage({
              id: `learningBlocks.demandElasticity.elastic`,
              defaultMessage: `Relatively elastic`,
            })
          : e.formatMessage({
              id: `learningBlocks.demandElasticity.inelastic`,
              defaultMessage: `Relatively inelastic`,
            })),
      (k = (e, t) =>
        t === `decrease`
          ? e.formatMessage({
              id: `learningBlocks.demandElasticity.priceFalls`,
              defaultMessage: `Price falls`,
            })
          : t === `increase`
            ? e.formatMessage({
                id: `learningBlocks.demandElasticity.priceRises`,
                defaultMessage: `Price rises`,
              })
            : e.formatMessage({
                id: `learningBlocks.demandElasticity.priceUnchanged`,
                defaultMessage: `Price stays unchanged`,
              })),
      (A = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (j = ({ presentationMode: e, values: t }) => {
        let n = r(),
          i = S(x(t)),
          a = y(i),
          o = k(n, i.priceChange),
          s = O(n, i.elasticity),
          c = n.formatMessage(
            {
              id: `learningBlocks.demandElasticity.visual.aria`,
              defaultMessage: `{elasticity} demand graph. {direction} from {startPrice} to {endPrice}, and quantity demanded moves from {startQuantity} to {endQuantity}. The quantity response is {quantityChange}.`,
            },
            {
              elasticity: s,
              direction: o,
              startPrice: n.formatNumber(i.startPrice),
              endPrice: n.formatNumber(i.endPrice),
              startQuantity: A(n, i.startQuantity),
              endQuantity: A(n, i.endQuantity),
              quantityChange: A(n, i.quantityChange),
            },
          ),
          l = [
            {
              x: i.startQuantity,
              y: i.startPrice,
              variant: `reference`,
              appearance: { fill: D },
            },
            { x: i.endQuantity, y: i.endPrice, appearance: { fill: E } },
          ],
          u = [
            {
              from: { x: 0, y: i.startPrice },
              to: { x: i.startQuantity, y: i.startPrice },
              kind: `guide`,
              variant: `reference`,
            },
            {
              from: { x: 0, y: i.endPrice },
              to: { x: i.endQuantity, y: i.endPrice },
              kind: `guide`,
              stroke: E,
            },
            {
              from: { x: i.startQuantity, y: 0 },
              to: { x: i.startQuantity, y: i.startPrice },
              kind: `guide`,
              variant: `reference`,
            },
            {
              from: { x: i.endQuantity, y: 0 },
              to: { x: i.endQuantity, y: i.endPrice },
              kind: `guide`,
              stroke: E,
            },
            {
              from: { x: i.startQuantity, y: 1.55 },
              to: { x: i.endQuantity, y: 1.55 },
              kind: `measurement`,
              stroke: E,
            },
            {
              from: { x: i.startQuantity, y: i.startPrice },
              to: { x: i.endQuantity, y: i.endPrice },
              stroke: E,
            },
          ];
        return (0, w.jsx)(_, {
          presentationMode: e,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `demand`,
              kind: `line-segment`,
              from: a.from,
              to: a.to,
              stroke: T,
            },
          ],
          points: l,
          segments: u,
          ariaLabel: c,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlocks.demandElasticity.axis.quantity`,
            defaultMessage: `Quantity`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlocks.demandElasticity.axis.price`,
            defaultMessage: `Price`,
          }),
        });
      }),
      (M = ({ values: e }) => {
        let n = r(),
          i = S(x(e));
        return (0, w.jsx)(c, {
          children: (0, w.jsx)(o, {
            children:
              i.elasticity === `elastic`
                ? (0, w.jsx)(t, {
                    id: `learningBlocks.demandElasticity.caption.elastic`,
                    defaultMessage: `Price changes by {priceChange}; elastic demand changes quantity by {quantityChange}.`,
                    values: {
                      priceChange: A(n, Math.abs(i.endPrice - i.startPrice)),
                      quantityChange: A(n, i.quantityChange),
                    },
                  })
                : (0, w.jsx)(t, {
                    id: `learningBlocks.demandElasticity.caption.inelastic`,
                    defaultMessage: `Price changes by {priceChange}; inelastic demand changes quantity by {quantityChange}.`,
                    values: {
                      priceChange: A(n, Math.abs(i.endPrice - i.startPrice)),
                      quantityChange: A(n, i.quantityChange),
                    },
                  }),
          }),
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        let n = r(),
          i = x(e),
          a = u(n),
          o = f(C.map((e, t) => ({ value: t, label: O(n, e) })));
        return (0, w.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.demandElasticity.controls.help`,
            defaultMessage: `Choose demand responsiveness and adjust the price change to compare how much quantity demanded responds.`,
          }),
          children: (0, w.jsx)(h, {
            inputs: [
              p(
                `initial_elasticity`,
                { min: 0, max: o.length - 1, step: 1 },
                e,
                t,
                {
                  ariaLabel: n.formatMessage({
                    id: `learningBlocks.demandElasticity.controls.elasticity`,
                    defaultMessage: `Demand responsiveness`,
                  }),
                  mapValue: (e) => C[Math.round(e)],
                  options: o,
                  value: C.indexOf(i.initial_elasticity),
                  variable: n.formatMessage({
                    id: `learningBlocks.demandElasticity.controls.elasticityLabel`,
                    defaultMessage: `Demand`,
                  }),
                  variableFormat: `text`,
                },
              ),
              p(`price_change`, b, e, t, {
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.demandElasticity.controls.priceChange`,
                  defaultMessage: `Price change`,
                }),
                ...a,
                value: i.price_change,
                variable: n.formatMessage({
                  id: `learningBlocks.demandElasticity.controls.priceLabel`,
                  defaultMessage: `Price change`,
                }),
                variableFormat: `text`,
              }),
            ],
          }),
        });
      }));
  }))();
}
P();
export { M as Caption, N as Controls, j as Visualization };
//# sourceMappingURL=visualization-1241e978f4c5.js.map
