import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { a as d, t as f } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as p,
  c as m,
  i as h,
  l as g,
  n as _,
  o as v,
  r as y,
  s as b,
  t as x,
  u as S,
} from "./model-cc02c8adab2a.js";
var C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (t(),
      i(),
      l(),
      d(),
      p(),
      g(),
      (C = r()),
      (w = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (T = 1.2),
      (E = 8.8),
      (D = `var(--text-tertiary)`),
      (O = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (k = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (A = k),
      (j = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (M = ({ presentationMode: e, values: t }) => {
        "use forget";
        let r = n(),
          i = _(t),
          a = (e) => j(r, e),
          o = a(i.buyerPrice),
          s = a(i.sellerPrice),
          c = a(i.newQuantity),
          l = a(i.subsidyPerUnit),
          u = a(i.originalQuantity),
          d = h(T, i.subsidyPerUnit),
          p = r.formatMessage({
            id: `learningBlocks.taxesAndSubsidies.graph.demand`,
            defaultMessage: `Demand`,
          }),
          g = r.formatMessage({
            id: `learningBlocks.taxesAndSubsidies.graph.supply`,
            defaultMessage: `Supply`,
          }),
          v = r.formatMessage({
            id: `learningBlocks.taxesAndSubsidies.graph.subsidizedSupply`,
            defaultMessage: `Supply after subsidy`,
          }),
          x = r.formatMessage({
            id: `learningBlocks.taxesAndSubsidies.graph.priceAxis`,
            defaultMessage: `Price`,
          }),
          S = r.formatMessage({
            id: `learningBlocks.taxesAndSubsidies.graph.quantityAxis`,
            defaultMessage: `Quantity`,
          }),
          M = r.formatMessage(
            {
              id: `learningBlocks.taxesAndSubsidies.graph.aria`,
              defaultMessage: `Supply and demand graph with a subsidy of {subsidy} per unit. Buyers pay {buyerPrice}, sellers receive {sellerPrice}, and quantity rises from {originalQuantity} to {quantity}.`,
            },
            {
              subsidy: l,
              buyerPrice: o,
              sellerPrice: s,
              originalQuantity: u,
              quantity: c,
            },
          ),
          N = [
            {
              kind: `line-segment`,
              from: { x: T, y: y(T) },
              to: { x: E, y: y(E) },
              label: p,
              stroke: O,
            },
            {
              kind: `line-segment`,
              variant: `reference`,
              from: { x: T, y: m(T) },
              to: { x: E, y: m(E) },
              stroke: k,
            },
            {
              kind: `line-segment`,
              from: { x: d, y: b(d, i.subsidyPerUnit) },
              to: { x: E, y: b(E, i.subsidyPerUnit) },
              label: i.subsidyPerUnit === 0 ? g : v,
              stroke: A,
            },
          ],
          P = [
            {
              from: { x: i.newQuantity, y: 0 },
              to: { x: i.newQuantity, y: i.sellerPrice },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: 0, y: i.buyerPrice },
              to: { x: i.newQuantity, y: i.buyerPrice },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: 0, y: i.sellerPrice },
              to: { x: i.newQuantity, y: i.sellerPrice },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: i.newQuantity, y: i.buyerPrice },
              to: { x: i.newQuantity, y: i.sellerPrice },
              kind: `measurement`,
              stroke: A,
            },
          ],
          F = [
            {
              x: i.originalQuantity,
              y: i.originalPrice,
              variant: `reference`,
              appearance: { fill: D },
            },
            { x: i.newQuantity, y: i.buyerPrice, appearance: { fill: A } },
            { x: i.newQuantity, y: i.sellerPrice, appearance: { fill: A } },
          ];
        return (0, C.jsx)(f, {
          presentationMode: e,
          ariaLabel: M,
          viewport: w,
          xAxisLabel: S,
          yAxisLabel: x,
          series: N,
          legend: [
            { label: p, stroke: O },
            { label: g, stroke: k },
          ],
          segments: P,
          points: F,
          showCoordinateTooltip: !1,
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = v(e),
          { subsidy_per_unit: a } = S.parameters;
        return (0, C.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlocks.taxesAndSubsidies.controls.help`,
            defaultMessage: `Change the per-unit subsidy to compare the buyer price, seller price, and traded quantity.`,
          }),
          children: (0, C.jsx)(u, {
            inputs: [
              c(`subsidy_per_unit`, { min: a.min, max: a.max, step: x }, e, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlocks.taxesAndSubsidies.controls.subsidyAria`,
                  defaultMessage: `Subsidy per unit`,
                }),
                value: i.subsidy_per_unit,
                variable: r.formatMessage({
                  id: `learningBlocks.taxesAndSubsidies.controls.subsidyLabel`,
                  defaultMessage: `Subsidy`,
                }),
                unit: r.formatMessage({
                  id: `learningBlocks.taxesAndSubsidies.controls.perUnit`,
                  defaultMessage: `per unit`,
                }),
              }),
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = _(e),
          i = (e) => j(t, e),
          o =
            r.subsidyPerUnit === 0
              ? t.formatMessage(
                  {
                    id: `learningBlocks.taxesAndSubsidies.caption.noSubsidyOutcome`,
                    defaultMessage: `No subsidy. Quantity is {quantity}; buyers pay {buyerPrice}; sellers receive {sellerPrice}`,
                  },
                  {
                    quantity: i(r.newQuantity),
                    buyerPrice: i(r.buyerPrice),
                    sellerPrice: i(r.sellerPrice),
                  },
                )
              : t.formatMessage(
                  {
                    id: `learningBlocks.taxesAndSubsidies.caption.shiftedSupplyOutcome`,
                    defaultMessage: `Subsidy shifts supply right. Quantity is {quantity}; buyers pay {buyerPrice}; sellers receive {sellerPrice}`,
                  },
                  {
                    quantity: i(r.newQuantity),
                    buyerPrice: i(r.buyerPrice),
                    sellerPrice: i(r.sellerPrice),
                  },
                );
        return (0, C.jsx)(s, { children: (0, C.jsx)(a, { children: o }) });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-31f0858557fb.js.map
