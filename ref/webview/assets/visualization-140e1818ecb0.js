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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as h, i as g, t as _ } from "./notation-db130bf677b5.js";
var v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((v = { min: -1, max: 1, step: 0.1 }),
      (y = 0.5),
      (b = 1),
      (x = -0.45),
      (S = 2),
      (C = 9),
      (w = (e) => ({
        labor_supply_shift:
          typeof e.labor_supply_shift == `number` &&
          Number.isFinite(e.labor_supply_shift)
            ? Math.max(-1, Math.min(1, e.labor_supply_shift))
            : 0,
        labor_demand_shift:
          typeof e.labor_demand_shift == `number` &&
          Number.isFinite(e.labor_demand_shift)
            ? Math.max(-1, Math.min(1, e.labor_demand_shift))
            : 0,
      })),
      (T = (e) => {
        let t = w(e),
          n = S - t.labor_supply_shift,
          r = C + t.labor_demand_shift,
          i = (r - n) / 1.45,
          a = n + y * i,
          o = (r - n) / 0.95;
        return {
          supplyIntercept: n,
          mrpIntercept: r,
          monopsonyLabor: i,
          monopsonyWage: a,
          competitiveLabor: o,
          competitiveWage: n + y * o,
          hiringWage: n + b * i,
        };
      }),
      (E = (e, t) => e.supplyIntercept + y * t),
      (D = (e, t) => e.supplyIntercept + b * t),
      (O = (e, t) => e.mrpIntercept + x * t));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      s(),
      d(),
      h(),
      p(),
      k(),
      (A = i()),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-color-third)`),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-accent)`),
      (F = `var(--text-secondary)`),
      (I = `color-mix(in srgb, var(--text-secondary) 70%, transparent)`),
      (L = (e) => e.toFixed(1).replace(/\.0$/, ``)),
      (R = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = w(e);
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.monopsonyLaborMarketPower.controlsDescription`,
            defaultMessage: `Adjust labor supply and marginal revenue product to compare monopsony and competitive outcomes.`,
          }),
          children: (0, A.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.monopsonyLaborMarketPower.laborSupplyLabel`,
                  defaultMessage: `Labor supply`,
                }),
                ...v,
                value: o.labor_supply_shift,
                onChange: (e) => {
                  n(
                    { ...o, labor_supply_shift: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.monopsonyLaborMarketPower.laborDemandLabel`,
                  defaultMessage: `Labor demand`,
                }),
                ...v,
                value: o.labor_demand_shift,
                onChange: (e) => {
                  n(
                    { ...o, labor_demand_shift: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let n = T(e);
        return (0, A.jsx)(u, {
          children: (0, A.jsx)(c, {
            children: (0, A.jsx)(t, {
              id: `learningBlock.monopsonyLaborMarketPower.caption`,
              defaultMessage: `Monopsony hires {lmCount, plural, one {{lm} worker} other {{lm} workers}} at {revenueProduct} = {factorCost}, then pays {wm} from supply. Competitive labor would be {lcCount, plural, one {{lc} worker} other {{lc} workers}} at wage {wc}.`,
              values: {
                lmCount: Number(n.monopsonyLabor.toFixed(1)),
                lcCount: Number(n.competitiveLabor.toFixed(1)),
                lm: L(n.monopsonyLabor),
                wm: L(n.monopsonyWage),
                lc: L(n.competitiveLabor),
                wc: L(n.competitiveWage),
                revenueProduct: _.marginalRevenueProduct,
                factorCost: _.marginalFactorCost,
              },
            }),
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e),
          a = [
            {
              id: `labor-supply`,
              kind: `line-segment`,
              from: { x: 0, y: E(i, 0) },
              to: { x: 11, y: E(i, 11) },
              label: n.formatMessage({
                id: `learningBlock.monopsonyLaborMarketPower.legend.laborSupply`,
                defaultMessage: `Labor supply`,
              }),
              stroke: j,
            },
            {
              id: `mfc`,
              kind: `line-segment`,
              from: { x: 0, y: D(i, 0) },
              to: { x: 7.25, y: D(i, 7.25) },
              label: g(n, `marginalFactorCost`),
              stroke: M,
            },
            {
              id: `mrp`,
              kind: `line-segment`,
              from: { x: 0, y: O(i, 0) },
              to: { x: 11, y: O(i, 11) },
              label: g(n, `marginalRevenueProduct`),
              stroke: N,
            },
          ],
          o = [
            { x: i.monopsonyLabor, y: i.hiringWage, appearance: { fill: P } },
            {
              x: i.monopsonyLabor,
              y: i.monopsonyWage,
              appearance: { fill: P },
            },
            {
              x: i.competitiveLabor,
              y: i.competitiveWage,
              appearance: { fill: F },
            },
          ];
        return (0, A.jsx)(m, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 12, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
          },
          series: a,
          segments: [
            {
              from: { x: i.monopsonyLabor, y: 0 },
              to: { x: i.monopsonyLabor, y: i.hiringWage },
              kind: `guide`,
              stroke: P,
            },
            {
              from: { x: 0, y: i.monopsonyWage },
              to: { x: i.monopsonyLabor, y: i.monopsonyWage },
              kind: `guide`,
              stroke: P,
            },
            {
              from: { x: i.competitiveLabor, y: 0 },
              to: { x: i.competitiveLabor, y: i.competitiveWage },
              kind: `guide`,
              stroke: I,
            },
            {
              from: { x: 0, y: i.competitiveWage },
              to: { x: i.competitiveLabor, y: i.competitiveWage },
              kind: `guide`,
              stroke: I,
            },
          ],
          points: o,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.monopsonyLaborMarketPower.axis.labor`,
            defaultMessage: `Labor`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.monopsonyLaborMarketPower.axis.wage`,
            defaultMessage: `Wage`,
          }),
          legend: !0,
          showCoordinateTooltip: !1,
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.monopsonyLaborMarketPower.graphAria`,
              defaultMessage: `Monopsony labor market graph. Monopsony employment is {lm} and wage is {wm}; competitive employment is {lc} and wage is {wc}.`,
            },
            {
              lm: L(i.monopsonyLabor),
              wm: L(i.monopsonyWage),
              lc: L(i.competitiveLabor),
              wc: L(i.competitiveWage),
            },
          ),
        });
      }));
  }))();
}
V();
export {
  z as MonopsonyLaborMarketPowerCaption,
  R as MonopsonyLaborMarketPowerControls,
  B as MonopsonyLaborMarketPowerVisualization,
};
//# sourceMappingURL=visualization-140e1818ecb0.js.map
