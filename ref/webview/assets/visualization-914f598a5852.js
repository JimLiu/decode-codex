import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
  t as T,
} from "./model-6b80c8b38039.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      r(),
      c(),
      m(),
      g(),
      f(),
      v(),
      b(),
      (E = a()),
      (D = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (O = `var(--learning-block-color-companion)`),
      (k = `color-mix(in srgb, var(--text-secondary) 70%, transparent)`),
      (A = `var(--text-tertiary)`),
      (j = `TR`),
      (M = `P`),
      (N = `Q`),
      (P = t({
        elastic: {
          id: `learningBlock.elasticityTotalRevenue.elastic`,
          defaultMessage: `Elastic`,
        },
        unitElasticMode: {
          id: `learningBlock.elasticityTotalRevenue.unitElastic`,
          defaultMessage: `Unit elastic`,
        },
        inelastic: {
          id: `learningBlock.elasticityTotalRevenue.inelastic`,
          defaultMessage: `Inelastic`,
        },
        elasticPriceUp: {
          id: `learningBlock.elasticityTotalRevenue.caption.elasticPriceUp`,
          defaultMessage: `Price rises while total revenue falls: demand is elastic.`,
        },
        elasticPriceDown: {
          id: `learningBlock.elasticityTotalRevenue.caption.elasticPriceDown`,
          defaultMessage: `Price falls while total revenue rises: demand is elastic.`,
        },
        unitElastic: {
          id: `learningBlock.elasticityTotalRevenue.caption.unitElastic`,
          defaultMessage: `Price changes, but total revenue stays the same: demand is unit elastic.`,
        },
        inelasticPriceUp: {
          id: `learningBlock.elasticityTotalRevenue.caption.inelasticPriceUp`,
          defaultMessage: `Price rises and total revenue rises: demand is inelastic.`,
        },
        inelasticPriceDown: {
          id: `learningBlock.elasticityTotalRevenue.caption.inelasticPriceDown`,
          defaultMessage: `Price falls and total revenue falls: demand is inelastic.`,
        },
        reference: {
          id: `learningBlock.elasticityTotalRevenue.caption.reference`,
          defaultMessage: `At the reference price, choose another price to compare total revenue.`,
        },
        referenceRevenueLegend: {
          id: `learningBlock.elasticityTotalRevenue.legend.referenceTotalRevenue`,
          defaultMessage: `Reference {notation}`,
        },
      })),
      (F = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (I = (e, t) =>
        e.formatMessage(
          t === 0 ? P.elastic : t === 1 ? P.unitElasticMode : P.inelastic,
        )),
      (L = (e, t) =>
        t === `unchanged`
          ? P.reference
          : e === 0
            ? t === `higher`
              ? P.elasticPriceUp
              : P.elasticPriceDown
            : e === 1
              ? P.unitElastic
              : t === `higher`
                ? P.inelasticPriceUp
                : P.inelasticPriceDown),
      (R = ({ values: e }) => {
        let t = i(),
          r = w(C(e));
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, {
            children: (0, E.jsx)(n, {
              id: `learningBlock.elasticityTotalRevenue.caption.totalRevenueEquation`,
              defaultMessage: `Total revenue ({totalRevenue}) = {price} × {quantity} = {revenue}. {inference}`,
              values: {
                totalRevenue: j,
                price: M,
                quantity: N,
                revenue: F(t, r.revenue),
                inference: t.formatMessage(
                  L(r.elasticityMode, r.priceDirection),
                ),
              },
            }),
          }),
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          s = p(r),
          c = h([
            { value: 0, label: r.formatMessage(P.elastic) },
            { value: 1, label: r.formatMessage(P.unitElasticMode) },
            { value: 2, label: r.formatMessage(P.inelastic) },
          ]);
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.elasticityTotalRevenue.controls`,
            defaultMessage: `Change price to move along the demand curve. Switch elasticity to compare whether the total-revenue rectangle grows, shrinks, or stays the same.`,
          }),
          children: (0, E.jsx)(_, {
            inputs: [
              {
                variable: M,
                variableFormat: `katex`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: a.price,
                ...s,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.elasticityTotalRevenue.controls.price`,
                  defaultMessage: `Price`,
                }),
                onChange: (e) => {
                  t(
                    { ...a, price: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: r.formatMessage({
                  id: `learningBlock.elasticityTotalRevenue.controls.demand`,
                  defaultMessage: `Demand`,
                }),
                min: T.min,
                max: T.max,
                step: T.step,
                value: a.elasticityMode,
                options: c,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.elasticityTotalRevenue.controls.elasticity`,
                  defaultMessage: `Demand elasticity`,
                }),
                ariaValueText: I(r, a.elasticityMode),
                onChange: (e) => {
                  t(
                    { ...a, elasticityMode: Math.round(e) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = w(C(e)),
          a = x(r.elasticityMode),
          o = I(n, r.elasticityMode),
          s = n.formatMessage(
            {
              id: `learningBlock.elasticityTotalRevenue.visualization`,
              defaultMessage: `Demand graph for {mode} demand. Price is {price}, quantity is {quantity}, and the shaded total-revenue rectangle is {revenue}. The neutral outline is the reference revenue of {referenceRevenue}. {inference}`,
            },
            {
              mode: o,
              price: F(n, r.price),
              quantity: F(n, r.quantity),
              revenue: F(n, r.revenue),
              referenceRevenue: F(n, r.referenceRevenue),
              inference: n.formatMessage(L(r.elasticityMode, r.priceDirection)),
            },
          ),
          c = [
            {
              kind: `outline`,
              variant: `reference`,
              points: [
                { x: 0, y: 0 },
                { x: r.referenceQuantity, y: 0 },
                { x: r.referenceQuantity, y: 5 },
                { x: 0, y: 5 },
              ],
              fill: `transparent`,
              stroke: k,
            },
            {
              kind: `highlight`,
              points: [
                { x: 0, y: 0 },
                { x: r.quantity, y: 0 },
                { x: r.quantity, y: r.price },
                { x: 0, y: r.price },
              ],
              fill: O,
            },
          ];
        return (0, E.jsx)(y, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 14, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          legend: [
            { kind: `area`, label: j, stroke: O, fill: O },
            {
              kind: `area`,
              variant: `reference`,
              label: n.formatMessage(P.referenceRevenueLegend, { notation: j }),
              stroke: k,
              fill: `transparent`,
              active: r.priceDirection !== `unchanged`,
            },
          ],
          polygons: c,
          series: [{ id: `demand`, kind: `polyline`, points: a, stroke: D }],
          segments: [
            {
              from: { x: r.quantity, y: 0 },
              to: { x: r.quantity, y: r.price },
              kind: `guide`,
              stroke: A,
            },
            {
              from: { x: 0, y: r.price },
              to: { x: r.quantity, y: r.price },
              kind: `guide`,
              stroke: A,
            },
          ],
          points: [{ x: r.quantity, y: r.price, appearance: { fill: O } }],
          ariaLabel: s,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage(
            {
              id: `learningBlock.elasticityTotalRevenue.graph.quantityAxisWithNotation`,
              defaultMessage: `Quantity ({notation})`,
            },
            { notation: N },
          ),
          yAxisLabel: n.formatMessage(
            {
              id: `learningBlock.elasticityTotalRevenue.graph.priceAxisWithNotation`,
              defaultMessage: `Price ({notation})`,
            },
            { notation: M },
          ),
        });
      }));
  }))();
}
V();
export {
  R as ElasticityTotalRevenueCaption,
  z as ElasticityTotalRevenueControls,
  B as ElasticityTotalRevenueVisualization,
};
//# sourceMappingURL=visualization-914f598a5852.js.map
