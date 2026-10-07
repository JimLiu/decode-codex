import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { i as _, n as v, r as y, t as b } from "./model-e1e151a91d6e.js";
var x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      y(),
      (x = i()),
      (S = t({
        demandFalls: {
          id: `learningBlock.foreignExchangeMarket.demandFalls`,
          defaultMessage: `Demand falls`,
        },
        noShift: {
          id: `learningBlock.foreignExchangeMarket.noShift`,
          defaultMessage: `No shift`,
        },
        demandRises: {
          id: `learningBlock.foreignExchangeMarket.demandRises`,
          defaultMessage: `Demand rises`,
        },
        supplyFalls: {
          id: `learningBlock.foreignExchangeMarket.supplyFalls`,
          defaultMessage: `Supply falls`,
        },
        supplyRises: {
          id: `learningBlock.foreignExchangeMarket.supplyRises`,
          defaultMessage: `Supply rises`,
        },
        selectorLabel: {
          id: `learningBlock.foreignExchangeMarket.selectorLabel`,
          defaultMessage: `Shift`,
        },
        xAxis: {
          id: `learningBlock.foreignExchangeMarket.xAxis.foreignCurrencyQuantity`,
          defaultMessage: `Quantity of foreign currency`,
        },
        yAxis: {
          id: `learningBlock.foreignExchangeMarket.yAxis.domesticCurrencyPerForeignCurrencyUnit`,
          defaultMessage: `Domestic currency per unit of foreign currency`,
        },
        equilibriumCaption: {
          id: `learningBlock.foreignExchangeMarket.equilibriumCaption`,
          defaultMessage: `Demand and supply meet at equilibrium`,
        },
        appreciatesCaption: {
          id: `learningBlock.foreignExchangeMarket.foreignCurrencyAppreciatesCaption`,
          defaultMessage: `Higher rate: the foreign currency appreciates`,
        },
        depreciatesCaption: {
          id: `learningBlock.foreignExchangeMarket.foreignCurrencyDepreciatesCaption`,
          defaultMessage: `Lower rate: the foreign currency depreciates`,
        },
        equilibriumAria: {
          id: `learningBlock.foreignExchangeMarket.foreignCurrencyEquilibriumAria`,
          defaultMessage: `Foreign-exchange graph. Foreign-currency demand and foreign-currency supply intersect at the equilibrium exchange rate.`,
        },
        appreciatesAria: {
          id: `learningBlock.foreignExchangeMarket.foreignCurrencyAppreciatesAria`,
          defaultMessage: `Foreign-exchange graph. The new equilibrium exchange rate is above the original equilibrium, so the foreign currency appreciates.`,
        },
        depreciatesAria: {
          id: `learningBlock.foreignExchangeMarket.foreignCurrencyDepreciatesAria`,
          defaultMessage: `Foreign-exchange graph. The new equilibrium exchange rate is below the original equilibrium, so the foreign currency depreciates.`,
        },
      })),
      (C = { from: { x: 1, y: 9 }, to: { x: 9, y: 1 } }),
      (w = { from: { x: 1, y: 1 }, to: { x: 9, y: 9 } }),
      (T = { x: 5, y: 5 }),
      (E = (e, t) => ({
        from: { x: e.from.x + t, y: e.from.y },
        to: { x: e.to.x + t, y: e.to.y },
      })),
      (D = (e) =>
        e === `appreciates`
          ? S.appreciatesCaption
          : e === `depreciates`
            ? S.depreciatesCaption
            : S.equilibriumCaption),
      (O = (e) =>
        e === `appreciates`
          ? S.appreciatesAria
          : e === `depreciates`
            ? S.depreciatesAria
            : S.equilibriumAria),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = v(e),
          a = i.changedCurve !== `none`,
          o = E(C, i.demandShift),
          s = E(w, i.supplyShift),
          c = [
            ...(i.demandShift === 0
              ? []
              : [
                  {
                    kind: `line-segment`,
                    variant: `reference`,
                    ...C,
                    stroke: `var(--learning-block-color-primary)`,
                  },
                ]),
            ...(i.supplyShift === 0
              ? []
              : [
                  {
                    kind: `line-segment`,
                    variant: `reference`,
                    ...w,
                    stroke: `var(--learning-block-color-companion)`,
                  },
                ]),
            {
              kind: `line-segment`,
              ...o,
              label: n.formatMessage({
                id: `learningBlock.foreignExchangeMarket.legend.demand`,
                defaultMessage: `Demand`,
              }),
              stroke: `var(--learning-block-color-primary)`,
            },
            {
              kind: `line-segment`,
              ...s,
              label: n.formatMessage({
                id: `learningBlock.foreignExchangeMarket.legend.supply`,
                defaultMessage: `Supply`,
              }),
              stroke: `var(--learning-block-color-companion)`,
            },
          ],
          l = [
            {
              from: { x: 0, y: i.equilibrium.y },
              to: i.equilibrium,
              kind: `guide`,
              stroke: `var(--learning-block-accent)`,
            },
            {
              from: { x: i.equilibrium.x, y: 0 },
              to: i.equilibrium,
              kind: `guide`,
              stroke: `var(--learning-block-accent)`,
            },
          ];
        a &&
          l.push(
            {
              from: { x: 0, y: T.y },
              to: T,
              kind: `guide`,
              variant: `reference`,
            },
            {
              from: { x: T.x, y: 0 },
              to: T,
              kind: `guide`,
              variant: `reference`,
            },
          );
        let u = [
          ...(a
            ? [
                {
                  ...T,
                  appearance: { fill: `var(--text-tertiary)` },
                  variant: `reference`,
                },
              ]
            : []),
          {
            ...i.equilibrium,
            appearance: { fill: `var(--learning-block-color-primary)` },
          },
        ];
        return (0, x.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
            paddingUnits: 0,
            equalScale: !1,
          },
          series: c,
          legend: !0,
          segments: l,
          points: u,
          xAxisLabel: n.formatMessage(S.xAxis),
          yAxisLabel: n.formatMessage(S.yAxis),
          showCoordinateTooltip: !1,
          ariaLabel: n.formatMessage(O(i.direction)),
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = _(e),
          o = f(n);
        return (0, x.jsx)(l, {
          children: (0, x.jsx)(m, {
            inputs: [
              {
                min: b.min,
                max: b.max,
                step: b.step,
                value: i.demand_shift,
                ...o,
                variable: n.formatMessage({
                  id: `learningBlock.foreignExchangeMarket.controls.foreignCurrencyDemand`,
                  defaultMessage: `Foreign-currency demand`,
                }),
                onChange: (e) =>
                  t(
                    (t) => _({ ...t, demand_shift: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: b.min,
                max: b.max,
                step: b.step,
                value: i.supply_shift,
                ...o,
                variable: n.formatMessage({
                  id: `learningBlock.foreignExchangeMarket.controls.foreignCurrencySupply`,
                  defaultMessage: `Foreign-currency supply`,
                }),
                onChange: (e) =>
                  t(
                    (t) => _({ ...t, supply_shift: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = v(e);
        return (0, x.jsx)(u, {
          children: (0, x.jsx)(c, { content: t.formatMessage(D(n.direction)) }),
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-12e81b612ab6.js.map
