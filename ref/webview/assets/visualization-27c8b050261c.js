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
import {
  a as m,
  i as h,
  t as g,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as _,
  d as v,
  l as y,
  r as b,
  t as x,
} from "./notation-db130bf677b5.js";
import {
  a as S,
  i as C,
  n as w,
  o as T,
  r as E,
  s as D,
} from "./model-418b6b077683.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      r(),
      c(),
      f(),
      v(),
      m(),
      T(),
      (O = a()),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-companion)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--text-tertiary)`),
      (N = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (P = t({
        marketDemand: {
          id: `learningBlock.perfectCompetitionMarketFirm.controls.marketDemand`,
          defaultMessage: `Market demand`,
        },
        lower: {
          id: `learningBlock.perfectCompetitionMarketFirm.option.lower`,
          defaultMessage: `Lower`,
        },
        baseline: {
          id: `learningBlock.perfectCompetitionMarketFirm.option.baseline`,
          defaultMessage: `Baseline`,
        },
        higher: {
          id: `learningBlock.perfectCompetitionMarketFirm.option.higher`,
          defaultMessage: `Higher`,
        },
        market: {
          id: `learningBlock.perfectCompetitionMarketFirm.panel.market`,
          defaultMessage: `Market`,
        },
        firm: {
          id: `learningBlock.perfectCompetitionMarketFirm.panel.firm`,
          defaultMessage: `Individual firm`,
        },
        price: {
          id: `learningBlock.perfectCompetitionMarketFirm.axis.price`,
          defaultMessage: `Price`,
        },
        demand: {
          id: `learningBlock.perfectCompetitionMarketFirm.legend.demand`,
          defaultMessage: `Demand`,
        },
        supply: {
          id: `learningBlock.perfectCompetitionMarketFirm.legend.supply`,
          defaultMessage: `Supply`,
        },
        marketQuantity: {
          id: `learningBlock.perfectCompetitionMarketFirm.axis.marketQuantity`,
          defaultMessage: `Market quantity`,
        },
        firmQuantity: {
          id: `learningBlock.perfectCompetitionMarketFirm.axis.firmQuantity`,
          defaultMessage: `Firm quantity`,
        },
        controlsDescription: {
          id: `learningBlock.perfectCompetitionMarketFirm.controlsDescription`,
          defaultMessage: `Choose market demand to see the market equilibrium price and the price-taking firm's demand, average revenue, and marginal revenue line move together.`,
        },
        graphDescription: {
          id: `learningBlock.perfectCompetitionMarketFirm.graphDescription`,
          defaultMessage: `A market graph and an individual firm graph. With {demandState} market demand, the market equilibrium price is {price}; the firm's horizontal demand, average revenue, and marginal revenue line is at the same price.`,
        },
        lowerCaption: {
          id: `learningBlock.perfectCompetitionMarketFirm.caption.lower`,
          defaultMessage: `Lower market demand lowers equilibrium price ({price}); the firm's {demand} = {averageRevenue} = {marginalRevenue} line falls to that price`,
        },
        baselineCaption: {
          id: `learningBlock.perfectCompetitionMarketFirm.caption.baseline`,
          defaultMessage: `Market equilibrium sets price ({price}); the price-taking firm faces {demand} = {averageRevenue} = {marginalRevenue} at that price`,
        },
        higherCaption: {
          id: `learningBlock.perfectCompetitionMarketFirm.caption.higher`,
          defaultMessage: `Higher market demand raises equilibrium price ({price}); the firm's {demand} = {averageRevenue} = {marginalRevenue} line rises to that price`,
        },
      })),
      (F = (e) => (e < 0 ? P.lower : e > 0 ? P.higher : P.baseline)),
      (I = (e) =>
        e < 0 ? P.lowerCaption : e > 0 ? P.higherCaption : P.baselineCaption),
      (L = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (R = ({ values: e }) => {
        let t = D(e);
        return (0, O.jsx)(d, {
          children: (0, O.jsx)(l, {
            content: (0, O.jsx)(n, {
              ...I(t.demand_shift),
              values: {
                price: x.equilibriumPrice,
                demand: x.demand,
                averageRevenue: x.averageRevenue,
                marginalRevenue: x.marginalRevenue,
              },
            }),
          }),
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = D(e);
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(n, { ...P.controlsDescription }),
          children: (0, O.jsx)(p, {
            inputs: [
              {
                variable: r.formatMessage(P.marketDemand),
                ...w,
                value: a.demand_shift,
                onChange: (e) =>
                  t(
                    (t) => D({ ...t, demand_shift: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = D(e),
          a = E(r),
          o = t === `thumbnail`,
          s = L(n, a.equilibrium.price),
          c = n.formatMessage(F(r.demand_shift)),
          l = n.formatMessage(P.graphDescription, { demandState: c, price: s }),
          u = a.equilibrium;
        return o
          ? (0, O.jsx)(g, {
              presentationMode: t,
              viewport: N,
              series: [
                { kind: `line-segment`, ...C(a.demandIntercept), stroke: k },
                { kind: `line-segment`, ...S(), stroke: A },
              ],
              points: [{ x: u.quantity, y: u.price, appearance: { fill: j } }],
              ariaLabel: l,
            })
          : (0, O.jsx)(h, {
              ariaLabel: l,
              legend: [
                { label: n.formatMessage(P.demand), stroke: k },
                { label: n.formatMessage(P.supply), stroke: A },
                { label: b(n), stroke: k },
              ],
              panels: [
                {
                  title: n.formatMessage(P.market),
                  visualization: (0, O.jsx)(g, {
                    presentationMode: t,
                    viewport: N,
                    xAxisLabel: y(n),
                    yAxisLabel: _(n),
                    showCoordinateTooltip: !1,
                    series: [
                      {
                        kind: `line-segment`,
                        ...C(a.demandIntercept),
                        label: n.formatMessage(P.demand),
                        stroke: k,
                      },
                      {
                        kind: `line-segment`,
                        ...S(),
                        label: n.formatMessage(P.supply),
                        stroke: A,
                      },
                    ],
                    segments: [
                      {
                        from: { x: 0, y: u.price },
                        to: { x: u.quantity, y: u.price },
                        kind: `guide`,
                        stroke: M,
                      },
                      {
                        from: { x: u.quantity, y: 0 },
                        to: { x: u.quantity, y: u.price },
                        kind: `guide`,
                        stroke: M,
                      },
                    ],
                    points: [
                      { x: u.quantity, y: u.price, appearance: { fill: j } },
                    ],
                    ariaLabel: l,
                  }),
                },
                {
                  title: n.formatMessage(P.firm),
                  visualization: (0, O.jsx)(g, {
                    presentationMode: t,
                    viewport: N,
                    xAxisLabel: y(n),
                    yAxisLabel: _(n),
                    showCoordinateTooltip: !1,
                    series: [
                      {
                        kind: `line-segment`,
                        from: { x: 8, y: a.firmPrice },
                        to: { x: 92, y: a.firmPrice },
                        label: b(n),
                        stroke: k,
                      },
                    ],
                    segments: [
                      {
                        from: { x: 0, y: a.firmPrice },
                        to: { x: 92, y: a.firmPrice },
                        kind: `guide`,
                        stroke: M,
                      },
                    ],
                    ariaLabel: l,
                  }),
                },
              ],
            });
      }));
  }))();
}
V();
export {
  R as PerfectCompetitionMarketFirmCaption,
  z as PerfectCompetitionMarketFirmControls,
  B as PerfectCompetitionMarketFirmVisualization,
};
//# sourceMappingURL=visualization-27c8b050261c.js.map
