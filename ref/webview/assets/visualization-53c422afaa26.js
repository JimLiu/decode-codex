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
import { d as b, t as x } from "./notation-db130bf677b5.js";
import { i as S, n as C, r as w, t as T } from "./model-810f62e56c58.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      r(),
      c(),
      m(),
      g(),
      b(),
      f(),
      v(),
      w(),
      (E = a()),
      (D = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (O = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (k = `var(--text-secondary)`),
      (A = `var(--text-tertiary)`),
      (j = `var(--red-500)`),
      (M = 0),
      (N = 105),
      (P = t({
        ceiling: {
          id: `learningBlock.priceCeilingsAndFloors.ceiling`,
          defaultMessage: `Price ceiling`,
        },
        floor: {
          id: `learningBlock.priceCeilingsAndFloors.floor`,
          defaultMessage: `Price floor`,
        },
        demand: {
          id: `learningBlock.priceCeilingsAndFloors.demand`,
          defaultMessage: `Demand`,
        },
        supply: {
          id: `learningBlock.priceCeilingsAndFloors.supply`,
          defaultMessage: `Supply`,
        },
        shortage: {
          id: `learningBlock.priceCeilingsAndFloors.shortage`,
          defaultMessage: `Shortage`,
        },
        surplus: {
          id: `learningBlock.priceCeilingsAndFloors.surplus`,
          defaultMessage: `Surplus`,
        },
        bindingCeilingCaption: {
          id: `learningBlock.priceCeilingsAndFloors.bindingCeilingCaption`,
          defaultMessage: `Binding ceiling: quantity demanded ({demandNotation}) {quantityDemanded} > quantity supplied ({supplyNotation}) {quantitySupplied}, so shortage = {gap}.`,
        },
        bindingFloorCaption: {
          id: `learningBlock.priceCeilingsAndFloors.bindingFloorCaption`,
          defaultMessage: `Binding floor: quantity supplied ({supplyNotation}) {quantitySupplied} > quantity demanded ({demandNotation}) {quantityDemanded}, so surplus = {gap}.`,
        },
        nonbindingCeilingCaption: {
          id: `learningBlock.priceCeilingsAndFloors.nonbindingCeilingCaption`,
          defaultMessage: `Nonbinding ceiling: the market stays at equilibrium.`,
        },
        nonbindingFloorCaption: {
          id: `learningBlock.priceCeilingsAndFloors.nonbindingFloorCaption`,
          defaultMessage: `Nonbinding floor: the market stays at equilibrium.`,
        },
      })),
      (F = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (I = ({ values: e }) => {
        let t = i(),
          r = C(e),
          a = r.isBinding
            ? r.outcome === `shortage`
              ? P.bindingCeilingCaption
              : P.bindingFloorCaption
            : r.policyType === `ceiling`
              ? P.nonbindingCeilingCaption
              : P.nonbindingFloorCaption;
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, {
            children: (0, E.jsx)(n, {
              ...a,
              values: {
                quantityDemanded: F(t, r.quantityDemanded),
                quantitySupplied: F(t, r.quantitySupplied),
                gap: F(t, r.gap),
                demandNotation: x.quantityDemanded,
                supplyNotation: x.quantitySupplied,
              },
            }),
          }),
        });
      }),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = S(e),
          s = p(r),
          c = h([
            { value: 0, label: r.formatMessage(P.ceiling) },
            { value: 1, label: r.formatMessage(P.floor) },
          ]);
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.priceCeilingsAndFloors.controlsDescription`,
            defaultMessage: `Choose a price ceiling or floor and move the controlled price. The graph shows whether the policy binds and whether it creates a shortage or surplus.`,
          }),
          children: (0, E.jsx)(_, {
            inputs: [
              {
                variable: r.formatMessage({
                  id: `learningBlock.priceCeilingsAndFloors.policyControl`,
                  defaultMessage: `Policy`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: a.policyType === `ceiling` ? 0 : 1,
                options: c,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (e) => {
                  t(
                    { ...a, policyType: e === 0 ? `ceiling` : `floor` },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: r.formatMessage({
                  id: `learningBlock.priceCeilingsAndFloors.controlledPrice`,
                  defaultMessage: `Controlled price`,
                }),
                min: T.min,
                max: T.max,
                step: T.step,
                value: a.controlledPrice,
                ...s,
                onChange: (e) => {
                  t(
                    { ...a, controlledPrice: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = C(e),
          a = n.formatMessage(r.policyType === `ceiling` ? P.ceiling : P.floor),
          o =
            r.outcome === `shortage`
              ? n.formatMessage(P.shortage)
              : n.formatMessage(P.surplus),
          s = [
            {
              x: 50,
              y: 50,
              variant: r.isBinding ? `reference` : void 0,
              appearance: { fill: A },
            },
            ...(r.isBinding
              ? [
                  {
                    x: r.quantityDemanded,
                    y: r.controlledPrice,
                    appearance: { fill: D },
                  },
                  {
                    x: r.quantitySupplied,
                    y: r.controlledPrice,
                    appearance: { fill: O },
                  },
                ]
              : []),
          ],
          c = Math.min(r.quantityDemanded, r.quantitySupplied),
          l = Math.max(r.quantityDemanded, r.quantitySupplied),
          u = [
            {
              from: { x: 50, y: 0 },
              to: { x: 50, y: 50 },
              kind: `guide`,
              variant: r.isBinding ? `reference` : void 0,
              stroke: A,
            },
            {
              from: { x: 0, y: 50 },
              to: { x: 50, y: 50 },
              kind: `guide`,
              variant: r.isBinding ? `reference` : void 0,
              stroke: A,
            },
            ...(r.isBinding
              ? [
                  {
                    from: { x: r.quantityDemanded, y: 0 },
                    to: { x: r.quantityDemanded, y: r.controlledPrice },
                    kind: `guide`,
                    stroke: D,
                  },
                  {
                    from: { x: r.quantitySupplied, y: 0 },
                    to: { x: r.quantitySupplied, y: r.controlledPrice },
                    kind: `guide`,
                    stroke: O,
                  },
                  {
                    from: { x: c, y: r.controlledPrice },
                    to: { x: l, y: r.controlledPrice },
                    kind: `measurement`,
                    stroke: j,
                  },
                ]
              : []),
          ],
          d = n.formatMessage(
            {
              id: `learningBlock.priceCeilingsAndFloors.visualizationDescription`,
              defaultMessage: `Supply and demand graph with a {policy} at price {price}. The policy is {binding}. Quantity demanded is {quantityDemanded}, quantity supplied is {quantitySupplied}, and the outcome is {outcome}.`,
            },
            {
              policy: a,
              price: F(n, r.controlledPrice),
              binding: r.isBinding
                ? n.formatMessage({
                    id: `learningBlock.priceCeilingsAndFloors.binding`,
                    defaultMessage: `binding`,
                  })
                : n.formatMessage({
                    id: `learningBlock.priceCeilingsAndFloors.nonbinding`,
                    defaultMessage: `nonbinding`,
                  }),
              quantityDemanded: F(n, r.quantityDemanded),
              quantitySupplied: F(n, r.quantitySupplied),
              outcome: r.isBinding
                ? o
                : n.formatMessage({
                    id: `learningBlock.priceCeilingsAndFloors.equilibriumOutcome`,
                    defaultMessage: `equilibrium`,
                  }),
            },
          );
        return (0, E.jsx)(y, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: M, xMax: N, yMin: M, yMax: N },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `demand`,
              kind: `line-segment`,
              from: { x: 10, y: 90 },
              to: { x: 90, y: 10 },
              label: n.formatMessage(P.demand),
              stroke: D,
            },
            {
              id: `supply`,
              kind: `line-segment`,
              from: { x: 10, y: 10 },
              to: { x: 90, y: 90 },
              label: n.formatMessage(P.supply),
              stroke: O,
            },
            {
              id: `price-control`,
              kind: `line-segment`,
              from: { x: 0, y: r.controlledPrice },
              to: { x: 100, y: r.controlledPrice },
              label: a,
              variant: `baseline`,
              stroke: k,
            },
          ],
          legend: [
            { label: n.formatMessage(P.demand), stroke: D },
            { label: n.formatMessage(P.supply), stroke: O },
            {
              label: n.formatMessage(P.ceiling),
              stroke: k,
              variant: `baseline`,
              active: r.policyType === `ceiling`,
            },
            {
              label: n.formatMessage(P.floor),
              stroke: k,
              variant: `baseline`,
              active: r.policyType === `floor`,
            },
          ],
          segments: u,
          points: s,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.priceCeilingsAndFloors.quantityAxis`,
            defaultMessage: `Quantity`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.priceCeilingsAndFloors.priceAxis`,
            defaultMessage: `Price`,
          }),
          formatCoordinateValue: (e) => F(n, e),
          ariaLabel: d,
        });
      }));
  }))();
}
z();
export {
  I as PriceCeilingsAndFloorsCaption,
  L as PriceCeilingsAndFloorsControls,
  R as PriceCeilingsAndFloorsVisualization,
};
//# sourceMappingURL=visualization-53c422afaa26.js.map
