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
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
} from "./model-4933d5348437.js";
var w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      g(),
      x(),
      (w = a()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--text-tertiary)`),
      (O = `var(--border-heavy)`),
      (k = t({
        moneySupply: {
          id: `learningBlock.moneyMarket.control.moneySupply`,
          defaultMessage: `Money supply`,
        },
        moneyDemand: {
          id: `learningBlock.moneyMarket.control.moneyDemand`,
          defaultMessage: `Money demand`,
        },
        controlsDescription: {
          id: `learningBlock.moneyMarket.controlsDescription`,
          defaultMessage: `Adjust money supply and money demand to compare the new nominal interest rate with the original equilibrium.`,
        },
        xAxis: {
          id: `learningBlock.moneyMarket.xAxis`,
          defaultMessage: `Quantity of money`,
        },
        yAxis: {
          id: `learningBlock.moneyMarket.yAxis`,
          defaultMessage: `Nominal interest rate`,
        },
        graphLabel: {
          id: `learningBlock.moneyMarket.graphLabel`,
          defaultMessage: `Money market graph`,
        },
      })),
      (A = ({ values: e }) => {
        let t = i(),
          r = v(e);
        return (0, w.jsx)(d, {
          children: (0, w.jsx)(l, {
            children: (0, w.jsx)(n, {
              id: `learningBlock.moneyMarket.caption.currentRate`,
              defaultMessage: `The nominal interest rate is {rate}, {direction, select, higher {above} lower {below} other {unchanged from}} its original level`,
              values: {
                rate: t.formatNumber(r.activeEquilibrium.y, {
                  maximumFractionDigits: 2,
                }),
                direction: r.interestDirection,
              },
            }),
          }),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          s = p(r);
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(n, { ...k.controlsDescription }),
          children: (0, w.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage(k.moneySupply),
                min: S.min,
                max: S.max,
                step: S.step,
                value: a.money_supply_change,
                ...s,
                onChange: (e) =>
                  t(
                    (t) => C({ ...t, money_supply_change: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: r.formatMessage(k.moneyDemand),
                min: b.min,
                max: b.max,
                step: b.step,
                value: a.money_demand_change,
                ...s,
                onChange: (e) =>
                  t(
                    (t) => C({ ...t, money_demand_change: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = v(C(e)),
          a = t === `thumbnail`,
          o = y(r.baselineDemandIntercept),
          s = y(r.activeDemandIntercept),
          c = r.shiftedCurve !== `none`,
          l = [
            ...(c && !a
              ? [
                  {
                    ...r.baselineEquilibrium,
                    appearance: { fill: D },
                    variant: `reference`,
                  },
                ]
              : []),
            { ...r.activeEquilibrium, appearance: { fill: T } },
          ],
          u = [
            ...(c && !a
              ? [
                  {
                    from: { x: r.baselineEquilibrium.x, y: 0 },
                    to: r.baselineEquilibrium,
                    kind: `guide`,
                    variant: `reference`,
                  },
                  {
                    from: { x: 0, y: r.baselineEquilibrium.y },
                    to: r.baselineEquilibrium,
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]
              : []),
            {
              from: { x: r.activeEquilibrium.x, y: 0 },
              to: r.activeEquilibrium,
              kind: `guide`,
              stroke: O,
            },
            {
              from: { x: 0, y: r.activeEquilibrium.y },
              to: r.activeEquilibrium,
              kind: `guide`,
              stroke: O,
            },
          ],
          d = [
            ...(r.activeDemandIntercept !== r.baselineDemandIntercept && !a
              ? [
                  {
                    kind: `line-segment`,
                    variant: `reference`,
                    from: o.from,
                    to: o.to,
                    stroke: T,
                  },
                ]
              : []),
            ...(r.activeSupplyX !== r.baselineSupplyX && !a
              ? [
                  {
                    kind: `line-segment`,
                    variant: `reference`,
                    from: { x: r.baselineSupplyX, y: 0.8 },
                    to: { x: r.baselineSupplyX, y: 8.4 },
                    stroke: E,
                  },
                ]
              : []),
            {
              kind: `line-segment`,
              from: s.from,
              to: s.to,
              label: n.formatMessage(k.moneyDemand),
              stroke: T,
            },
            {
              kind: `line-segment`,
              from: { x: r.activeSupplyX, y: 0.8 },
              to: { x: r.activeSupplyX, y: 8.4 },
              label: n.formatMessage(k.moneySupply),
              stroke: E,
            },
          ];
        return (0, w.jsx)(_, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 9 },
            paddingUnits: 0,
            equalScale: !1,
          },
          xAxisLabel: n.formatMessage(k.xAxis),
          yAxisLabel: n.formatMessage(k.yAxis),
          series: d,
          legend: !0,
          segments: u,
          points: l,
          ariaLabel: n.formatMessage(k.graphLabel),
        });
      }));
  }))();
}
N();
export {
  A as MoneyMarketCaption,
  j as MoneyMarketControls,
  M as MoneyMarketVisualization,
};
//# sourceMappingURL=visualization-4f3e186816c4.js.map
