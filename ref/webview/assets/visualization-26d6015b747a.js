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
var v, y, b, x;
function S() {
  return (S = e(() => {
    ((v = { min: 52, max: 76, step: 1 }),
      (y = (e, t, n) => Math.min(n, Math.max(t, e))),
      (b = (e) => {
        let t = Number.isFinite(e.worldPrice) ? e.worldPrice : 60;
        return { worldPrice: y(Math.round(t), v.min, v.max) };
      }),
      (x = (e) => {
        let { worldPrice: t } = b(e),
          n = 90 - t,
          r = t - 10;
        return {
          worldPrice: t,
          quantityDemanded: n,
          quantitySupplied: r,
          exports: r - n,
        };
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      g(),
      S(),
      (C = a()),
      (w = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (T = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (E = `var(--text-tertiary)`),
      (D = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 80, yMin: 0, yMax: 100 },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (O = t({
        quantityAxis: {
          id: `learningBlock.exports.axis.quantity`,
          defaultMessage: `Quantity`,
        },
        priceAxis: {
          id: `learningBlock.exports.axis.price`,
          defaultMessage: `Price`,
        },
        worldPrice: {
          id: `learningBlock.exports.worldPrice`,
          defaultMessage: `World price`,
        },
        autarky: {
          id: `learningBlock.exports.autarky`,
          defaultMessage: `Autarky`,
        },
        exports: {
          id: `learningBlock.exports.exports`,
          defaultMessage: `Exports`,
        },
        demand: {
          id: `learningBlock.exports.demand`,
          defaultMessage: `Demand`,
        },
        supply: {
          id: `learningBlock.exports.supply`,
          defaultMessage: `Supply`,
        },
        caption: {
          id: `learningBlock.exports.caption`,
          defaultMessage: `At world price {price}, domestic supply is {supplied} and domestic demand is {demanded}, so {exports, plural, one {# unit is exported} other {# units are exported}}.`,
        },
        controlsDescription: {
          id: `learningBlock.exports.controlsDescription`,
          defaultMessage: `The world-price slider changes domestic quantity supplied, domestic quantity demanded, and exports.`,
        },
        visualizationAria: {
          id: `learningBlock.exports.visualizationAria`,
          defaultMessage: `Domestic supply and demand graph. The world price is {price}, above the autarky price of {autarkyPrice}. Domestic quantity demanded is {demanded}, domestic quantity supplied is {supplied}, and exports are {exports}.`,
        },
      })),
      (k = ({ values: e }) => {
        let t = i(),
          r = x(e);
        return (0, C.jsx)(d, {
          children: (0, C.jsx)(l, {
            content: (0, C.jsx)(n, {
              ...O.caption,
              values: {
                price: t.formatNumber(r.worldPrice),
                supplied: t.formatNumber(r.quantitySupplied),
                demanded: t.formatNumber(r.quantityDemanded),
                exports: r.exports,
              },
            }),
          }),
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = b(e),
          s = p(r);
        return (0, C.jsx)(u, {
          screenReaderContent: (0, C.jsx)(n, { ...O.controlsDescription }),
          children: (0, C.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage(O.worldPrice),
                min: v.min,
                max: v.max,
                step: v.step,
                value: a.worldPrice,
                ...s,
                formatValueForInput: (e) =>
                  r.formatNumber(e, { maximumFractionDigits: 0 }),
                ariaLabel: r.formatMessage(O.worldPrice),
                onChange: (e) =>
                  t(
                    (t) => b({ ...t, worldPrice: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = x(e),
          a = [
            {
              id: `demand`,
              kind: `line-segment`,
              from: { x: 5, y: 85 },
              to: { x: 80, y: 10 },
              label: n.formatMessage(O.demand),
              stroke: w,
            },
            {
              id: `supply`,
              kind: `line-segment`,
              from: { x: 5, y: 15 },
              to: { x: 75, y: 85 },
              label: n.formatMessage(O.supply),
              stroke: T,
            },
            {
              id: `world-price`,
              kind: `line-segment`,
              variant: `baseline`,
              from: { x: 0, y: r.worldPrice },
              to: { x: 80, y: r.worldPrice },
              label: n.formatMessage(O.worldPrice),
              stroke: E,
            },
          ],
          o = [
            { x: 40, y: 50, variant: `reference`, appearance: { fill: E } },
            { x: r.quantityDemanded, y: r.worldPrice, appearance: { fill: w } },
            { x: r.quantitySupplied, y: r.worldPrice, appearance: { fill: T } },
          ],
          s = n.formatMessage(O.visualizationAria, {
            price: n.formatNumber(r.worldPrice),
            autarkyPrice: n.formatNumber(50),
            demanded: n.formatNumber(r.quantityDemanded),
            supplied: n.formatNumber(r.quantitySupplied),
            exports: n.formatNumber(r.exports),
          });
        return (0, C.jsx)(_, {
          presentationMode: t,
          viewport: D,
          series: a,
          legend: !0,
          segments: [
            {
              from: { x: 40, y: 0 },
              to: { x: 40, y: 50 },
              kind: `guide`,
              variant: `reference`,
            },
            {
              from: { x: 0, y: 50 },
              to: { x: 40, y: 50 },
              kind: `guide`,
              variant: `reference`,
            },
            {
              from: { x: r.quantityDemanded, y: 0 },
              to: { x: r.quantityDemanded, y: r.worldPrice },
              kind: `guide`,
              stroke: w,
            },
            {
              from: { x: r.quantitySupplied, y: 0 },
              to: { x: r.quantitySupplied, y: r.worldPrice },
              kind: `guide`,
              stroke: T,
            },
            {
              from: { x: r.quantityDemanded, y: r.worldPrice },
              to: { x: r.quantitySupplied, y: r.worldPrice },
              kind: `measurement`,
              stroke: T,
            },
          ],
          points: o,
          xAxisLabel: n.formatMessage(O.quantityAxis),
          yAxisLabel: n.formatMessage(O.priceAxis),
          showCoordinateTooltip: !1,
          ariaLabel: s,
        });
      }));
  }))();
}
M();
export { k as ExportsCaption, A as ExportsControls, j as ExportsVisualization };
//# sourceMappingURL=visualization-26d6015b747a.js.map
