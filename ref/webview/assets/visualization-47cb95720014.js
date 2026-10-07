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
import {
  a as v,
  c as y,
  i as b,
  l as x,
  o as S,
  r as C,
  s as w,
  t as T,
} from "./model-4017459b0c00.js";
var E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      g(),
      y(),
      (E = a()),
      (D = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (O = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (k = `var(--text-tertiary)`),
      (A = D),
      (j = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (M = t({
        demandShift: {
          id: `learningBlock.supplyAndDemand.controls.demandShift`,
          defaultMessage: `Demand shift`,
        },
        supplyShift: {
          id: `learningBlock.supplyAndDemand.controls.supplyShift`,
          defaultMessage: `Supply shift`,
        },
        demandLegend: {
          id: `learningBlock.supplyAndDemand.legend.demand`,
          defaultMessage: `Demand`,
        },
        supplyLegend: {
          id: `learningBlock.supplyAndDemand.legend.supply`,
          defaultMessage: `Supply`,
        },
        price: {
          id: `learningBlock.supplyAndDemand.axis.price`,
          defaultMessage: `Price`,
        },
        quantity: {
          id: `learningBlock.supplyAndDemand.axis.quantity`,
          defaultMessage: `Quantity`,
        },
        controlsDescription: {
          id: `learningBlock.supplyAndDemand.controlsDescription`,
          defaultMessage: `Demand and supply shift sliders move the market curves and update the equilibrium price and quantity.`,
        },
        graphDescription: {
          id: `learningBlock.supplyAndDemand.graphDescription`,
          defaultMessage: `Market graph. Demand shift is {demandShift}. Supply shift is {supplyShift}. The equilibrium price is {price}, and the equilibrium quantity is {quantity}.`,
        },
        supplyIncreaseSummary: {
          id: `learningBlock.supplyAndDemand.caption.supplyIncrease`,
          defaultMessage: `An increase in supply causes price to decrease and quantity to increase.`,
        },
        supplyDecreaseSummary: {
          id: `learningBlock.supplyAndDemand.caption.supplyDecrease`,
          defaultMessage: `A decrease in supply causes price to increase and quantity to decrease.`,
        },
        demandIncreaseSummary: {
          id: `learningBlock.supplyAndDemand.caption.demandIncrease`,
          defaultMessage: `An increase in demand causes price to increase and quantity to increase.`,
        },
        demandDecreaseSummary: {
          id: `learningBlock.supplyAndDemand.caption.demandDecrease`,
          defaultMessage: `A decrease in demand causes price to decrease and quantity to decrease.`,
        },
        demandSupplyIncreaseSummary: {
          id: `learningBlock.supplyAndDemand.caption.demandSupplyIncrease`,
          defaultMessage: `Demand and supply both increase, so quantity increases. Price is ambiguous because demand pushes price up while supply pushes price down.`,
        },
        demandSupplyDecreaseSummary: {
          id: `learningBlock.supplyAndDemand.caption.demandSupplyDecrease`,
          defaultMessage: `Demand and supply both decrease, so quantity decreases. Price is ambiguous because demand pushes price down while supply pushes price up.`,
        },
        demandIncreaseSupplyDecreaseSummary: {
          id: `learningBlock.supplyAndDemand.caption.demandIncreaseSupplyDecrease`,
          defaultMessage: `Demand increases and supply decreases, so price increases. Quantity is ambiguous because demand pushes quantity up while supply pushes quantity down.`,
        },
        demandDecreaseSupplyIncreaseSummary: {
          id: `learningBlock.supplyAndDemand.caption.demandDecreaseSupplyIncrease`,
          defaultMessage: `Demand decreases and supply increases, so price decreases. Quantity is ambiguous because demand pushes quantity down while supply pushes quantity up.`,
        },
        noShiftSummary: {
          id: `learningBlock.supplyAndDemand.caption.noShift`,
          defaultMessage: `Modify demand or supply to see how equilibrium changes.`,
        },
      })),
      (N = (e) => {
        let t = x(e),
          n = S(t.demand_shift),
          r = S(t.supply_shift);
        return r === `increase` && n === `unchanged`
          ? M.supplyIncreaseSummary
          : r === `decrease` && n === `unchanged`
            ? M.supplyDecreaseSummary
            : n === `increase` && r === `unchanged`
              ? M.demandIncreaseSummary
              : n === `decrease` && r === `unchanged`
                ? M.demandDecreaseSummary
                : n === `increase` && r === `increase`
                  ? M.demandSupplyIncreaseSummary
                  : n === `decrease` && r === `decrease`
                    ? M.demandSupplyDecreaseSummary
                    : n === `increase` && r === `decrease`
                      ? M.demandIncreaseSupplyDecreaseSummary
                      : n === `decrease` && r === `increase`
                        ? M.demandDecreaseSupplyIncreaseSummary
                        : M.noShiftSummary;
      }),
      (P = (e) => ({ x: e.quantity, y: e.price })),
      (F = ({ values: e }) => {
        let t = x(e);
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, { content: (0, E.jsx)(n, { ...N(t) }) }),
        });
      }),
      (I = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = x(e),
          s = p(r),
          c = (e, n) =>
            t(
              (t) => x({ ...t, [e]: n }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, { ...M.controlsDescription }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage(M.demandShift),
                min: C.min,
                max: C.max,
                step: C.step,
                value: a.demand_shift,
                ...s,
                onChange: (e) => c(`demand_shift`, e),
              },
              {
                variable: r.formatMessage(M.supplyShift),
                min: C.min,
                max: C.max,
                step: C.step,
                value: a.supply_shift,
                ...s,
                onChange: (e) => c(`supply_shift`, e),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = x(e),
          a = v(r),
          o = P(a),
          s = P(T),
          c = r.demand_shift !== 0,
          l = r.supply_shift !== 0,
          u = b(0),
          d = b(r.demand_shift),
          f = w(0),
          p = w(r.supply_shift),
          m = (e) =>
            n.formatNumber(e, {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
              useGrouping: !1,
            }),
          h = n.formatMessage(M.graphDescription, {
            demandShift: m(r.demand_shift),
            supplyShift: m(r.supply_shift),
            price: m(a.price),
            quantity: m(a.quantity),
          }),
          g = [
            ...(c
              ? [
                  {
                    kind: `line-segment`,
                    ...u,
                    variant: `reference`,
                    stroke: D,
                  },
                ]
              : []),
            ...(l
              ? [
                  {
                    kind: `line-segment`,
                    ...f,
                    variant: `reference`,
                    stroke: O,
                  },
                ]
              : []),
            {
              kind: `line-segment`,
              ...d,
              label: n.formatMessage(M.demandLegend),
              stroke: D,
            },
            {
              kind: `line-segment`,
              ...p,
              label: n.formatMessage(M.supplyLegend),
              stroke: O,
            },
          ],
          y = [
            ...(c || l
              ? [
                  {
                    from: { x: 0, y: T.price },
                    to: s,
                    kind: `guide`,
                    variant: `reference`,
                  },
                  {
                    from: { x: T.quantity, y: 0 },
                    to: s,
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]
              : []),
            { from: { x: 0, y: a.price }, to: o, kind: `guide`, stroke: A },
            { from: { x: a.quantity, y: 0 }, to: o, kind: `guide`, stroke: A },
          ],
          S = [
            ...(c || l
              ? [{ ...s, appearance: { fill: k }, variant: `reference` }]
              : []),
            { ...o, appearance: { fill: A } },
          ];
        return (0, E.jsx)(_, {
          presentationMode: t,
          viewport: j,
          series: g,
          segments: y,
          points: S,
          legend: !0,
          xAxisLabel: n.formatMessage(M.quantity),
          yAxisLabel: n.formatMessage(M.price),
          showCoordinateTooltip: !1,
          ariaLabel: h,
        });
      }));
  }))();
}
R();
export {
  F as MarketEquilibriumShiftsCaption,
  I as MarketEquilibriumShiftsControls,
  L as MarketEquilibriumShiftsVisualization,
};
//# sourceMappingURL=visualization-47cb95720014.js.map
