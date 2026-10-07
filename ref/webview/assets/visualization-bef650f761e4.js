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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
var g, _, v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((g = -0.7),
      (_ = 0.7),
      (v = 86),
      (y = 14),
      (b = { min: -20, max: 20, step: 1 }),
      (x = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.max(b.min, Math.min(b.max, e))
          : 0),
      (S = (e) => ({
        demand_shift: x(e.demand_shift),
        supply_shift: x(e.supply_shift),
      })),
      (C = (e, t) => {
        let n = (e - t) / 1.4;
        return { equilibriumLabor: n, equilibriumWage: t + _ * n };
      }),
      (w = (e) => {
        let { demand_shift: t, supply_shift: n } = S(e),
          r = v + t,
          i = y - n,
          a =
            t !== 0 && n !== 0
              ? `both`
              : t === 0
                ? n === 0
                  ? `none`
                  : `supply`
                : `demand`,
          o =
            t > 0
              ? `product_demand_increase`
              : t < 0
                ? `product_demand_decrease`
                : n > 0
                  ? `labor_supply_increase`
                  : n < 0
                    ? `labor_supply_decrease`
                    : `baseline`,
          s = C(v, y),
          c = C(r, i),
          l = (e, t) => (e > t ? `up` : e < t ? `down` : `unchanged`);
        return {
          marketChange: o,
          demandIntercept: r,
          supplyIntercept: i,
          equilibriumLabor: c.equilibriumLabor,
          equilibriumWage: c.equilibriumWage,
          baselineLabor: s.equilibriumLabor,
          baselineWage: s.equilibriumWage,
          wageDirection: l(c.equilibriumWage, s.equilibriumWage),
          employmentDirection: l(c.equilibriumLabor, s.equilibriumLabor),
          shiftedCurve: a,
        };
      }),
      (T = (e, t = v) => t + g * e),
      (E = (e, t = y) => t + _ * e),
      (D = { demand: v, supply: y }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      O(),
      (k = a()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--icon-accent)`),
      (N = `var(--text-tertiary)`),
      (P = 8),
      (F = 92),
      (I = t({
        baselineOption: {
          id: `learningBlock.laborMarkets.option.baseline`,
          defaultMessage: `Baseline`,
        },
        productDemandDecreaseOption: {
          id: `learningBlock.laborMarkets.option.productDemandDecrease`,
          defaultMessage: `Product demand falls`,
        },
        productDemandIncreaseOption: {
          id: `learningBlock.laborMarkets.option.productDemandIncrease`,
          defaultMessage: `Product demand rises`,
        },
        laborSupplyDecreaseOption: {
          id: `learningBlock.laborMarkets.option.laborSupplyDecrease`,
          defaultMessage: `Labor supply falls`,
        },
        laborSupplyIncreaseOption: {
          id: `learningBlock.laborMarkets.option.laborSupplyIncrease`,
          defaultMessage: `Labor supply rises`,
        },
        baselineCaption: {
          id: `learningBlock.laborMarkets.caption.baseline`,
          defaultMessage: `At the baseline intersection, labor demand equals labor supply`,
        },
        productDemandDecreaseCaption: {
          id: `learningBlock.laborMarkets.caption.productDemandDecrease`,
          defaultMessage: `Product demand falls: labor demand shifts left, so wage and employment fall`,
        },
        productDemandIncreaseCaption: {
          id: `learningBlock.laborMarkets.caption.productDemandIncrease`,
          defaultMessage: `Product demand rises: labor demand shifts right, so wage and employment rise`,
        },
        laborSupplyDecreaseCaption: {
          id: `learningBlock.laborMarkets.caption.laborSupplyDecrease`,
          defaultMessage: `Labor supply falls: supply shifts left, so wage rises and employment falls`,
        },
        laborSupplyIncreaseCaption: {
          id: `learningBlock.laborMarkets.caption.laborSupplyIncrease`,
          defaultMessage: `Labor supply rises: supply shifts right, so wage falls and employment rises`,
        },
      })),
      (L = (e) => {
        switch (e) {
          case `product_demand_decrease`:
            return I.productDemandDecreaseCaption;
          case `product_demand_increase`:
            return I.productDemandIncreaseCaption;
          case `labor_supply_decrease`:
            return I.laborSupplyDecreaseCaption;
          case `labor_supply_increase`:
            return I.laborSupplyIncreaseCaption;
          default:
            return I.baselineCaption;
        }
      }),
      (R = ({ values: e }) => {
        let t = i(),
          r = w(S(e));
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(l, {
            content: (0, k.jsx)(n, {
              id: `learningBlock.laborMarkets.caption.continuous`,
              defaultMessage: `Equilibrium wage is {wage} and employment is {employment}; wages {wageDirection} and employment {employmentDirection}.`,
              values: {
                wage: t.formatNumber(r.equilibriumWage, {
                  maximumFractionDigits: 1,
                }),
                employment: t.formatNumber(r.equilibriumLabor, {
                  maximumFractionDigits: 1,
                }),
                wageDirection:
                  r.wageDirection === `up`
                    ? `rise`
                    : r.wageDirection === `down`
                      ? `fall`
                      : `are unchanged`,
                employmentDirection:
                  r.employmentDirection === `up`
                    ? `rises`
                    : r.employmentDirection === `down`
                      ? `falls`
                      : `is unchanged`,
              },
            }),
          }),
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = S(e);
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(n, {
            id: `learningBlock.laborMarkets.controlsDescription`,
            defaultMessage: `Adjust labor demand and labor supply to compare the new wage and employment with the baseline equilibrium.`,
          }),
          children: (0, k.jsx)(p, {
            inputs: [
              {
                variable: r.formatMessage({
                  id: `learningBlock.laborMarkets.control.demandShift`,
                  defaultMessage: `Labor demand`,
                }),
                ...b,
                value: a.demand_shift,
                onChange: (e) => {
                  t(
                    { ...a, demand_shift: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: r.formatMessage({
                  id: `learningBlock.laborMarkets.control.supplyShift`,
                  defaultMessage: `Labor supply`,
                }),
                ...b,
                value: a.supply_shift,
                onChange: (e) => {
                  t(
                    { ...a, supply_shift: e },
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
          r = t === `thumbnail`,
          a = w(S(e)),
          o = a.shiftedCurve !== `none`,
          s = a.shiftedCurve === `demand` || a.shiftedCurve === `both`,
          c = a.shiftedCurve === `supply` || a.shiftedCurve === `both`,
          l = [
            ...(s
              ? [
                  {
                    kind: `line-segment`,
                    variant: `reference`,
                    from: { x: P, y: T(P, D.demand) },
                    to: { x: F, y: T(F, D.demand) },
                    stroke: A,
                  },
                ]
              : []),
            ...(c
              ? [
                  {
                    kind: `line-segment`,
                    variant: `reference`,
                    from: { x: P, y: E(P, D.supply) },
                    to: { x: F, y: E(F, D.supply) },
                    stroke: j,
                  },
                ]
              : []),
            {
              kind: `line-segment`,
              from: { x: P, y: T(P, a.demandIntercept) },
              to: { x: F, y: T(F, a.demandIntercept) },
              label: `Labor demand`,
              stroke: A,
            },
            {
              kind: `line-segment`,
              from: { x: P, y: E(P, a.supplyIntercept) },
              to: { x: F, y: E(F, a.supplyIntercept) },
              label: `Labor supply`,
              stroke: j,
            },
          ],
          u = [
            ...(o && !r
              ? [
                  {
                    from: { x: 0, y: a.baselineWage },
                    to: { x: a.baselineLabor, y: a.baselineWage },
                    kind: `guide`,
                    variant: `reference`,
                  },
                  {
                    from: { x: a.baselineLabor, y: 0 },
                    to: { x: a.baselineLabor, y: a.baselineWage },
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]
              : []),
            {
              from: { x: 0, y: a.equilibriumWage },
              to: { x: a.equilibriumLabor, y: a.equilibriumWage },
              kind: `guide`,
              stroke: o ? M : N,
            },
            {
              from: { x: a.equilibriumLabor, y: 0 },
              to: { x: a.equilibriumLabor, y: a.equilibriumWage },
              kind: `guide`,
              stroke: o ? M : N,
            },
          ],
          d = [
            ...(o && !r
              ? [
                  {
                    x: a.baselineLabor,
                    y: a.baselineWage,
                    variant: `reference`,
                    appearance: { fill: N },
                  },
                ]
              : []),
            {
              x: a.equilibriumLabor,
              y: a.equilibriumWage,
              appearance: { fill: M },
            },
          ],
          f = n.formatMessage(
            {
              id: `learningBlock.laborMarkets.chartAria`,
              defaultMessage: `Labor market graph with an upward labor supply curve, a downward labor demand curve, and {state}.`,
            },
            { state: n.formatMessage(L(a.marketChange)) },
          );
        return (0, k.jsx)(h, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
            equalScale: !1,
            paddingUnits: 0,
          },
          series: l,
          segments: u,
          points: d,
          legend: !0,
          ariaLabel: f,
          showCoordinateTooltip: !1,
          xAxisLabel: r
            ? void 0
            : n.formatMessage({
                id: `learningBlock.laborMarkets.axis.quantityLabor`,
                defaultMessage: `Labor`,
              }),
          yAxisLabel: r
            ? void 0
            : n.formatMessage({
                id: `learningBlock.laborMarkets.axis.wage`,
                defaultMessage: `Wage`,
              }),
        });
      }));
  }))();
}
V();
export {
  R as FactorMarketEquilibriumCaption,
  z as FactorMarketEquilibriumControls,
  B as FactorMarketEquilibriumVisualization,
};
//# sourceMappingURL=visualization-bef650f761e4.js.map
