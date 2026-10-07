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
  a as _,
  c as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
} from "./model-49a33d251c4c.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      C(),
      (w = i()),
      (T = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (E = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (D = `var(--red-500)`),
      (O = `var(--text-tertiary)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = [`balanced`, `demand_more_inelastic`, `supply_more_inelastic`]),
      (j = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (M = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 0 })),
      (N = (e, t) => {
        switch (t) {
          case `demand_more_inelastic`:
            return e.formatMessage({
              id: `learningBlock.taxIncidenceAndElasticity.elasticityDemandInelastic`,
              defaultMessage: `Demand less elastic`,
            });
          case `supply_more_inelastic`:
            return e.formatMessage({
              id: `learningBlock.taxIncidenceAndElasticity.elasticitySupplyInelastic`,
              defaultMessage: `Supply less elastic`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.taxIncidenceAndElasticity.elasticityBalanced`,
              defaultMessage: `Balanced`,
            });
        }
      }),
      (P = (e, t) => {
        let n = t.buyerBurden / t.taxPerUnit,
          r = t.sellerBurden / t.taxPerUnit,
          i = {
            buyerShare: M(e, n),
            sellerShare: M(e, r),
            quantity: j(e, t.taxedQuantity),
          };
        return t.relativeElasticity === `demand_more_inelastic`
          ? e.formatMessage(
              {
                id: `learningBlock.taxIncidenceAndElasticity.captionDemandInelastic`,
                defaultMessage: `Demand is less elastic, so buyers bear {buyerShare} of the tax; quantity falls to {quantity}`,
              },
              i,
            )
          : t.relativeElasticity === `supply_more_inelastic`
            ? e.formatMessage(
                {
                  id: `learningBlock.taxIncidenceAndElasticity.captionSupplyInelastic`,
                  defaultMessage: `Supply is less elastic, so sellers bear {sellerShare} of the tax; quantity falls to {quantity}`,
                },
                i,
              )
            : e.formatMessage(
                {
                  id: `learningBlock.taxIncidenceAndElasticity.captionBalanced`,
                  defaultMessage: `With balanced elasticity, buyers and sellers split the tax; quantity falls to {quantity}`,
                },
                i,
              );
      }),
      (F = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = y(e);
        return (0, w.jsx)(u, { children: (0, w.jsx)(c, { content: P(t, n) }) });
      }),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = f(i),
          c = i.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.taxControl`,
            defaultMessage: `Tax`,
          }),
          u = i.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.perUnit`,
            defaultMessage: `per unit`,
          }),
          d = i.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.elasticityControl`,
            defaultMessage: `Relative elasticity`,
          }),
          p = A.map((e, t) => ({
            value: t,
            label: N(i, e),
            ariaLabel: N(i, e),
          })),
          h = A.indexOf(o.relativeElasticity);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.taxIncidenceAndElasticity.controlsDescription`,
            defaultMessage: `Adjust the tax and relative elasticity. The tax wedge, traded quantity, revenue region, and deadweight-loss region update together.`,
          }),
          children: (0, w.jsx)(m, {
            inputs: [
              {
                variable: c,
                variableFormat: `text`,
                unit: u,
                min: S.min,
                max: S.max,
                step: S.step,
                value: o.taxPerUnit,
                displayValue: o.taxPerUnit,
                ariaLabel: c,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.taxIncidenceAndElasticity.taxAriaValue`,
                    defaultMessage: `{value} per unit`,
                  },
                  { value: j(i, o.taxPerUnit) },
                ),
                ...s,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, taxPerUnit: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: d,
                variableFormat: `text`,
                min: 0,
                max: A.length - 1,
                step: 1,
                value: h,
                displayValue: h,
                options: p,
                optionLabelFormat: `text`,
                showValueInput: !1,
                ariaLabel: d,
                ariaValueText: N(i, o.relativeElasticity),
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      relativeElasticity: A[Math.round(e)] ?? `balanced`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ analysis: e, isThumbnail: t }) => [
        { x: e.taxedQuantity, y: e.buyerPrice, appearance: { fill: T } },
        { x: e.taxedQuantity, y: e.sellerPrice, appearance: { fill: E } },
        ...(t
          ? []
          : [
              {
                x: e.untaxedQuantity,
                y: e.untaxedPrice,
                variant: `reference`,
                appearance: { fill: O },
              },
            ]),
      ]),
      (R = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = t === `thumbnail`,
          o = n.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.quantityAxis`,
            defaultMessage: `Quantity`,
          }),
          s = n.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.priceAxis`,
            defaultMessage: `Price`,
          }),
          c = n.formatMessage(
            {
              id: `learningBlock.taxIncidenceAndElasticity.graphAriaLabelIncidence`,
              defaultMessage: `Supply and demand graph with a tax of {tax} per unit. A tax wedge means buyers pay {buyerPrice}, sellers receive {sellerPrice}, and quantity falls from {originalQuantity} to {taxedQuantity}. Buyers bear {buyerShare} and sellers bear {sellerShare} of the tax. Shaded regions show buyer tax burden, seller tax burden, and deadweight loss.`,
            },
            {
              tax: j(n, i.taxPerUnit),
              buyerPrice: j(n, i.buyerPrice),
              sellerPrice: j(n, i.sellerPrice),
              originalQuantity: j(n, i.untaxedQuantity),
              taxedQuantity: j(n, i.taxedQuantity),
              buyerShare: M(n, i.buyerBurden / i.taxPerUnit),
              sellerShare: M(n, i.sellerBurden / i.taxPerUnit),
            },
          ),
          l = n.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.legend.demand`,
            defaultMessage: `Demand`,
          }),
          u = n.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.legend.supply`,
            defaultMessage: `Supply`,
          }),
          d = n.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.legend.buyerBurden`,
            defaultMessage: `Buyer tax`,
          }),
          f = n.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.legend.sellerBurden`,
            defaultMessage: `Seller tax`,
          }),
          p = n.formatMessage({
            id: `learningBlock.taxIncidenceAndElasticity.legend.deadweightLoss`,
            defaultMessage: `Deadweight loss`,
          }),
          m = [
            {
              id: `demand`,
              kind: `line-segment`,
              from: { x: 0, y: _(0, i) },
              to: { x: 100, y: _(100, i) },
              label: l,
              stroke: T,
            },
            {
              id: `supply`,
              kind: `line-segment`,
              from: { x: 0, y: x(0, i) },
              to: { x: 100, y: x(100, i) },
              label: u,
              stroke: E,
            },
          ],
          h = [
            { label: l, stroke: T },
            { label: u, stroke: E },
            { kind: `area`, label: d, stroke: T, fill: T },
            { kind: `area`, label: f, stroke: E, fill: E },
            { kind: `area`, label: p, stroke: D, fill: D },
          ],
          v = [
            {
              kind: `highlight`,
              points: [
                { x: 0, y: i.untaxedPrice },
                { x: i.taxedQuantity, y: i.untaxedPrice },
                { x: i.taxedQuantity, y: i.buyerPrice },
                { x: 0, y: i.buyerPrice },
              ],
              fill: T,
            },
            {
              kind: `highlight`,
              points: [
                { x: 0, y: i.sellerPrice },
                { x: i.taxedQuantity, y: i.sellerPrice },
                { x: i.taxedQuantity, y: i.untaxedPrice },
                { x: 0, y: i.untaxedPrice },
              ],
              fill: E,
            },
            {
              kind: `highlight`,
              points: [
                { x: i.taxedQuantity, y: i.buyerPrice },
                { x: i.taxedQuantity, y: i.sellerPrice },
                { x: i.untaxedQuantity, y: i.untaxedPrice },
              ],
              fill: D,
            },
          ],
          S = [
            {
              id: `buyer-price-guide`,
              from: { x: 0, y: i.buyerPrice },
              to: { x: i.taxedQuantity, y: i.buyerPrice },
              kind: `guide`,
              stroke: T,
            },
            {
              id: `seller-price-guide`,
              from: { x: 0, y: i.sellerPrice },
              to: { x: i.taxedQuantity, y: i.sellerPrice },
              kind: `guide`,
              stroke: E,
            },
            {
              id: `taxed-quantity-guide`,
              from: { x: i.taxedQuantity, y: 0 },
              to: { x: i.taxedQuantity, y: i.sellerPrice },
              kind: `guide`,
              stroke: O,
            },
            {
              id: `burden-separator`,
              from: { x: 0, y: i.untaxedPrice },
              to: { x: i.taxedQuantity, y: i.untaxedPrice },
              kind: `measurement`,
              stroke: k,
            },
            {
              id: `seller-tax-wedge`,
              from: { x: i.taxedQuantity, y: i.sellerPrice },
              to: { x: i.taxedQuantity, y: i.untaxedPrice },
              kind: `measurement`,
              stroke: E,
            },
            {
              id: `buyer-tax-wedge`,
              from: { x: i.taxedQuantity, y: i.untaxedPrice },
              to: { x: i.taxedQuantity, y: i.buyerPrice },
              kind: `measurement`,
              stroke: T,
            },
          ];
        return (0, w.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: b,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: m,
          legend: h,
          polygons: v,
          segments: S,
          points: L({ analysis: i, isThumbnail: a }),
          ariaLabel: c,
          showCoordinateTooltip: !1,
          formatCoordinateValue: (e) => j(n, e),
          xAxisLabel: o,
          yAxisLabel: s,
        });
      }));
  }))();
}
z();
export {
  F as ExciseTaxCaption,
  I as ExciseTaxControls,
  R as ExciseTaxVisualization,
};
//# sourceMappingURL=visualization-f0dd2fdec683.js.map
