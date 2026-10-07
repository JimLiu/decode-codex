import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as g, t as _ } from "./type-1a390930447d.js";
var v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (_(),
      (v = { ...g.parameters.demand_shift, step: 0.1 }),
      (y = 2),
      (b = 0.5),
      (x = 12),
      (S = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(v.max, Math.max(v.min, e))
          : v.defaultValue),
      (C = (e) => {
        let t = S(e.demand_shift),
          n = 8 + t,
          r = (n - y) / (2 * b),
          i = y + b * r;
        return {
          demandShift: t,
          demandIntercept: n,
          equilibrium: { quantity: r, price: i },
          demandLine: { from: { x: 0, y: n }, to: { x, y: n - b * x } },
          supplyLine: { from: { x: 0, y }, to: { x, y: 8 } },
          consumerSurplus: [
            { x: 0, y: n },
            { x: r, y: i },
            { x: 0, y: i },
          ],
          producerSurplus: [
            { x: 0, y },
            { x: r, y: i },
            { x: 0, y: i },
          ],
          consumerSurplusValue: (r * (n - i)) / 2,
          producerSurplusValue: (r * (i - y)) / 2,
        };
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (s(),
      (T = i()),
      n(),
      c(),
      f(),
      m(),
      w(),
      (E = a()),
      (D = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (O = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (k = t({
        demand: {
          id: `learningBlock.consumerAndProducerSurplus.legend.demand`,
          defaultMessage: `Demand`,
        },
        supply: {
          id: `learningBlock.consumerAndProducerSurplus.legend.supply`,
          defaultMessage: `Supply`,
        },
        price: {
          id: `learningBlock.consumerAndProducerSurplus.price`,
          defaultMessage: `Price`,
        },
        quantity: {
          id: `learningBlock.consumerAndProducerSurplus.quantity`,
          defaultMessage: `Quantity`,
        },
        consumerSurplus: {
          id: `learningBlock.consumerAndProducerSurplus.consumerSurplus`,
          defaultMessage: `Consumer surplus`,
        },
        producerSurplus: {
          id: `learningBlock.consumerAndProducerSurplus.producerSurplus`,
          defaultMessage: `Producer surplus`,
        },
        marketCondition: {
          id: `learningBlock.consumerAndProducerSurplus.marketCondition`,
          defaultMessage: `Demand shift`,
        },
        marketConditionAria: {
          id: `learningBlock.consumerAndProducerSurplus.marketConditionAria`,
          defaultMessage: `Demand shift`,
        },
        lowerCaption: {
          id: `learningBlock.consumerAndProducerSurplus.lowerCaption`,
          defaultMessage: `Demand falls: consumer surplus is {consumerSurplus}; producer surplus is {producerSurplus}`,
        },
        baselineCaption: {
          id: `learningBlock.consumerAndProducerSurplus.baselineCaption`,
          defaultMessage: `Consumer surplus is {consumerSurplus}; producer surplus is {producerSurplus}`,
        },
        higherCaption: {
          id: `learningBlock.consumerAndProducerSurplus.higherCaption`,
          defaultMessage: `Demand rises: consumer surplus is {consumerSurplus}; producer surplus is {producerSurplus}`,
        },
        graphAria: {
          id: `learningBlock.consumerAndProducerSurplus.graphAria`,
          defaultMessage: `Supply and demand graph with {condition}. Equilibrium price is {price} and equilibrium quantity is {quantity}. Consumer surplus is shaded above price and below demand; producer surplus is shaded below price and above supply.`,
        },
        lowerCondition: {
          id: `learningBlock.consumerAndProducerSurplus.lowerCondition`,
          defaultMessage: `lower demand`,
        },
        baselineCondition: {
          id: `learningBlock.consumerAndProducerSurplus.baselineCondition`,
          defaultMessage: `baseline demand`,
        },
        higherCondition: {
          id: `learningBlock.consumerAndProducerSurplus.higherCondition`,
          defaultMessage: `higher demand`,
        },
      })),
      (A = (e) =>
        e < 0
          ? k.lowerCondition
          : e > 0
            ? k.higherCondition
            : k.baselineCondition),
      (j = (e) =>
        e < 0 ? k.lowerCaption : e > 0 ? k.higherCaption : k.baselineCaption),
      (M = ({ values: e, presentationMode: t, onRenderReady: n }) => {
        "use forget";
        let i = r(),
          a = C(e);
        (0, T.useEffect)(() => {
          n?.();
        }, [n]);
        let o = i.formatMessage(A(a.demandShift)),
          s = (e) => i.formatNumber(e, { maximumFractionDigits: 1 }),
          c = i.formatMessage(k.graphAria, {
            condition: o,
            price: s(a.equilibrium.price),
            quantity: s(a.equilibrium.quantity),
          }),
          l = { x: a.equilibrium.quantity, y: a.equilibrium.price };
        return (0, E.jsx)(h, {
          ariaLabel: c,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 12, yMin: 0, yMax: 11 },
            paddingUnits: 0,
            equalScale: !1,
          },
          xAxisLabel: i.formatMessage(k.quantity),
          yAxisLabel: i.formatMessage(k.price),
          formatCoordinateValue: s,
          polygons: [
            { kind: `highlight`, points: a.consumerSurplus, fill: D },
            { kind: `highlight`, points: a.producerSurplus, fill: O },
          ],
          series: [
            {
              id: `demand`,
              kind: `line-segment`,
              from: a.demandLine.from,
              to: a.demandLine.to,
              label: i.formatMessage(k.demand),
              stroke: D,
            },
            {
              id: `supply`,
              kind: `line-segment`,
              from: a.supplyLine.from,
              to: a.supplyLine.to,
              label: i.formatMessage(k.supply),
              stroke: O,
            },
          ],
          legend: [
            { label: i.formatMessage(k.demand), stroke: D },
            { label: i.formatMessage(k.supply), stroke: O },
            {
              kind: `area`,
              label: i.formatMessage(k.consumerSurplus),
              stroke: D,
              fill: D,
            },
            {
              kind: `area`,
              label: i.formatMessage(k.producerSurplus),
              stroke: O,
              fill: O,
            },
          ],
          segments: [
            {
              kind: `guide`,
              from: { x: 0, y: a.equilibrium.price },
              to: l,
              stroke: `var(--text-tertiary)`,
            },
            {
              kind: `guide`,
              from: { x: a.equilibrium.quantity, y: 0 },
              to: l,
              stroke: `var(--text-tertiary)`,
            },
          ],
          points: [{ ...l, appearance: { fill: D } }],
          presentationMode: t,
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = C(e);
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(p, {
            inputs: [
              {
                min: v.min,
                max: v.max,
                step: v.step,
                value: i.demandShift,
                variable: n.formatMessage(k.marketCondition),
                variableFormat: `text`,
                ariaLabel: n.formatMessage(k.marketConditionAria),
                onChange: (e) => {
                  t(
                    (t) => ({ ...t, demand_shift: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = C(e);
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, {
            content: t.formatMessage(j(n.demandShift), {
              consumerSurplus: t.formatNumber(n.consumerSurplusValue, {
                maximumFractionDigits: 2,
              }),
              producerSurplus: t.formatNumber(n.producerSurplusValue, {
                maximumFractionDigits: 2,
              }),
            }),
          }),
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-57fed6b2cb36.js.map
