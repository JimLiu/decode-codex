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
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as v, t as y } from "./notation-db130bf677b5.js";
import { n as b, t as x } from "./type-df5248337cc3.js";
var S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (x(),
      (S = { ...b.parameters.world_price, step: 1 }),
      (C = { quantityMin: 0, quantityMax: 100, priceMin: 0, priceMax: 100 }),
      (w = 10),
      (T = 90),
      (E = 0.8),
      (D = (e) => w + E * e),
      (O = (e) => T - E * e),
      (k = { quantity: 80 / (2 * E), price: 50 }),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e) => ({
        world_price: Number.isFinite(e.world_price)
          ? A(e.world_price, S.min, S.max)
          : S.defaultValue,
      })),
      (M = (e) => {
        let t = j(e),
          n = (t.world_price - w) / E,
          r = (T - t.world_price) / E,
          i = r - n;
        return {
          worldPrice: t.world_price,
          quantitySupplied: n,
          quantityDemanded: r,
          imports: Math.max(i, 0),
          exports: Math.max(-i, 0),
          tradeVolume: Math.abs(i),
          tradeDirection: i > 0 ? `imports` : i < 0 ? `exports` : `none`,
        };
      }));
  }))();
}
var P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      r(),
      c(),
      m(),
      v(),
      f(),
      g(),
      N(),
      (P = a()),
      (F = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (I = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (L = `var(--text-tertiary)`),
      (R = 10),
      (z = 90),
      (B = {
        mode: `bounds`,
        bounds: {
          xMin: C.quantityMin,
          xMax: C.quantityMax,
          yMin: C.priceMin,
          yMax: C.priceMax,
        },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (V = t({
        importsCaption: {
          id: `learningBlock.internationalTradeWorldPrice.caption.imports`,
          defaultMessage: `World price is below equilibrium: quantity supplied ({supplyNotation}) is {qs}, quantity demanded ({demandNotation}) is {qd}, and imports are {imports}`,
        },
        exportsCaption: {
          id: `learningBlock.internationalTradeWorldPrice.caption.exports`,
          defaultMessage: `World price is above equilibrium: quantity supplied ({supplyNotation}) is {qs}, quantity demanded ({demandNotation}) is {qd}, and exports are {exports}`,
        },
        balancedCaption: {
          id: `learningBlock.internationalTradeWorldPrice.caption.balanced`,
          defaultMessage: `World price equals equilibrium: quantity supplied ({supplyNotation}) and quantity demanded ({demandNotation}) are both {quantity}, so there are no imports or exports`,
        },
        worldPrice: {
          id: `learningBlock.internationalTradeWorldPrice.worldPrice`,
          defaultMessage: `World price`,
        },
        price: {
          id: `learningBlock.internationalTradeWorldPrice.price`,
          defaultMessage: `Price`,
        },
        quantity: {
          id: `learningBlock.internationalTradeWorldPrice.quantity`,
          defaultMessage: `Quantity`,
        },
        demand: {
          id: `learningBlock.internationalTradeWorldPrice.demand`,
          defaultMessage: `Demand`,
        },
        supply: {
          id: `learningBlock.internationalTradeWorldPrice.supply`,
          defaultMessage: `Supply`,
        },
        controlsDescription: {
          id: `learningBlock.internationalTradeWorldPrice.controlsDescription`,
          defaultMessage: `Move the world price slider below or above domestic equilibrium to compare domestic quantity supplied, domestic quantity demanded, and imports or exports.`,
        },
        importsVisualizationDescription: {
          id: `learningBlock.internationalTradeWorldPrice.visualization.imports`,
          defaultMessage: `Domestic supply and demand graph. The world price is {price}, below the autarky equilibrium price of {autarkyPrice}. Domestic quantity supplied is {qs}, domestic quantity demanded is {qd}, and imports are {imports}.`,
        },
        exportsVisualizationDescription: {
          id: `learningBlock.internationalTradeWorldPrice.visualization.exports`,
          defaultMessage: `Domestic supply and demand graph. The world price is {price}, above the autarky equilibrium price of {autarkyPrice}. Domestic quantity supplied is {qs}, domestic quantity demanded is {qd}, and exports are {exports}.`,
        },
        balancedVisualizationDescription: {
          id: `learningBlock.internationalTradeWorldPrice.visualization.balanced`,
          defaultMessage: `Domestic supply and demand graph. The world price equals the autarky equilibrium price of {price}. Domestic quantity supplied and domestic quantity demanded are both {quantity}, so there are no imports or exports.`,
        },
      })),
      (H = (e, t) =>
        t.formatNumber(e, { maximumFractionDigits: 1, useGrouping: !1 })),
      (U = ({ values: e }) => {
        let t = i(),
          r = M(e),
          a =
            r.tradeDirection === `imports`
              ? V.importsCaption
              : r.tradeDirection === `exports`
                ? V.exportsCaption
                : V.balancedCaption;
        return (0, P.jsx)(d, {
          children: (0, P.jsx)(l, {
            content: (0, P.jsx)(n, {
              ...a,
              values: {
                qs: H(r.quantitySupplied, t),
                qd: H(r.quantityDemanded, t),
                supplyNotation: y.quantitySupplied,
                demandNotation: y.quantityDemanded,
                imports: H(r.imports, t),
                exports: H(r.exports, t),
                quantity: H(r.quantitySupplied, t),
              },
            }),
          }),
        });
      }),
      (W = ({ values: e, setValues: t }) => {
        let r = i(),
          a = j(e),
          s = p(r);
        return (0, P.jsx)(u, {
          screenReaderContent: (0, P.jsx)(n, { ...V.controlsDescription }),
          children: (0, P.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage(V.worldPrice),
                min: S.min,
                max: S.max,
                step: S.step,
                value: a.world_price,
                ...s,
                onChange: (e) =>
                  t(
                    (t) => j({ ...t, world_price: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = M(e),
          a = (e) => n.formatMessage(e),
          o = r.quantitySupplied,
          s = r.quantityDemanded,
          c = r.tradeDirection !== `none`,
          l = r.worldPrice + (r.tradeDirection === `exports` ? 8 : -8),
          u =
            r.tradeDirection === `imports`
              ? V.importsVisualizationDescription
              : r.tradeDirection === `exports`
                ? V.exportsVisualizationDescription
                : V.balancedVisualizationDescription,
          d = n.formatMessage(u, {
            price: H(r.worldPrice, n),
            autarkyPrice: H(k.price, n),
            qs: H(o, n),
            qd: H(s, n),
            imports: H(r.imports, n),
            exports: H(r.exports, n),
            quantity: H(o, n),
          });
        return (0, P.jsx)(_, {
          presentationMode: t,
          viewport: B,
          series: [
            {
              id: `demand`,
              kind: `line-segment`,
              from: { x: R, y: O(R) },
              to: { x: z, y: O(z) },
              label: a(V.demand),
              stroke: F,
            },
            {
              id: `supply`,
              kind: `line-segment`,
              from: { x: R, y: D(R) },
              to: { x: z, y: D(z) },
              label: a(V.supply),
              stroke: I,
            },
            {
              id: `world-price`,
              kind: `line-segment`,
              from: { x: 0, y: r.worldPrice },
              to: { x: 100, y: r.worldPrice },
              label: a(V.worldPrice),
              variant: `baseline`,
              stroke: L,
            },
          ],
          legend: !0,
          segments: c
            ? [
                {
                  from: { x: o, y: 0 },
                  to: { x: o, y: r.worldPrice },
                  kind: `guide`,
                  stroke: L,
                },
                {
                  from: { x: s, y: 0 },
                  to: { x: s, y: r.worldPrice },
                  kind: `guide`,
                  stroke: L,
                },
                {
                  from: { x: Math.min(o, s), y: l },
                  to: { x: Math.max(o, s), y: l },
                  kind: `measurement`,
                  stroke: r.tradeDirection === `exports` ? I : F,
                },
              ]
            : [],
          points: [
            {
              x: k.quantity,
              y: k.price,
              variant: c ? `reference` : void 0,
              appearance: { fill: L },
            },
            ...(c
              ? [
                  { x: o, y: r.worldPrice, appearance: { fill: I } },
                  { x: s, y: r.worldPrice, appearance: { fill: F } },
                ]
              : []),
          ],
          xAxisLabel: a(V.quantity),
          yAxisLabel: a(V.price),
          showCoordinateTooltip: !1,
          ariaLabel: d,
        });
      }));
  }))();
}
K();
export {
  U as InternationalTradeWorldPriceCaption,
  W as InternationalTradeWorldPriceControls,
  G as InternationalTradeWorldPriceVisualization,
};
//# sourceMappingURL=visualization-c71dcabd36eb.js.map
