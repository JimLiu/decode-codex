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
import { a as ee, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as m, i as h, o as g, t as _ } from "./notation-db130bf677b5.js";
import { n as v, r as y } from "./tokenize-math-block-92dba400da42.js";
import { n as b, t as x } from "./null-throws-c7a886463bcb.js";
import { n as S, t as C } from "./type-1d713bfd423d.js";
var w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (C(),
      (w = {
        min: S.parameters.entry_progress.min,
        max: S.parameters.entry_progress.max,
        step: 1,
      }),
      (T = 55),
      (E = 72),
      (D = 4.8),
      (O = 0.0018),
      (k = (e) => D + O * (e - E) ** 2),
      (A = (e) => k(e) + 2 * O * e * (e - E)),
      (j = (e) => {
        let t = e / 100,
          n = 2 * O * 17,
          r = k(T) + n * T;
        return {
          demandSlope: 0.08 + -0.018800000000000004 * t,
          demandIntercept: 13.65 + (r - 13.65) * t,
        };
      }),
      (M = (e, t) => {
        let n = 20,
          r = 90;
        for (let i = 0; i < 48; i += 1) {
          let i = (n + r) / 2;
          e - 2 * t * i - A(i) > 0 ? (n = i) : (r = i);
        }
        return (n + r) / 2;
      }),
      (N = (e) => ({
        entry_progress:
          typeof e.entry_progress == `number` &&
          Number.isFinite(e.entry_progress)
            ? Math.max(w.min, Math.min(w.max, e.entry_progress))
            : S.parameters.entry_progress.defaultValue,
      })),
      (P = (e) => {
        let { entry_progress: t } = N(e),
          { demandIntercept: n, demandSlope: r } = j(t),
          i = M(n, r),
          a = n - r * i,
          o = k(i),
          s = A(i);
        return {
          stage:
            t === 0
              ? `short_run_profit`
              : t >= 100
                ? `long_run_equilibrium`
                : `entry_underway`,
          demandIntercept: n,
          demandSlope: r,
          quantity: i,
          price: a,
          atc: o,
          mc: s,
          economicProfitPerUnit: Math.max(0, a - o),
        };
      }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      v(),
      x(),
      ee(),
      F(),
      (I = i()),
      (L = 110),
      (R = 12),
      (z = `var(--learning-block-color-primary)`),
      (B = `var(--text-secondary)`),
      (V = `var(--learning-block-color-companion)`),
      (H = `var(--learning-block-color-third)`),
      (U = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (W = `var(--learning-block-color-companion)`),
      (G = b(y(`y = a - s*x`))),
      (K = b(y(`y = a - 2*s*x`))),
      (q = b(y(`y = m + c*(x-q)^2`))),
      (J = b(y(`y = m + c*(x-q)^2 + 2*c*x*(x-q)`))),
      (Y = (e, t) => {
        switch (e) {
          case `entry_underway`:
            return t.formatMessage({
              id: `learningBlock.monopolisticCompetition.stage.entryUnderway`,
              defaultMessage: `Entry underway`,
            });
          case `long_run_equilibrium`:
            return t.formatMessage({
              id: `learningBlock.monopolisticCompetition.stage.longRun`,
              defaultMessage: `Long-run equilibrium`,
            });
          default:
            return t.formatMessage({
              id: `learningBlock.monopolisticCompetition.stage.shortRun`,
              defaultMessage: `Short-run profit`,
            });
        }
      }),
      (X = ({ values: e }) => {
        let n = P(N(e));
        return (0, I.jsx)(u, {
          children: (0, I.jsx)(c, {
            children:
              n.stage === `long_run_equilibrium`
                ? (0, I.jsx)(t, {
                    id: `learningBlock.monopolisticCompetition.caption.longRun`,
                    defaultMessage: `Demand is tangent to {averageCost}, so {price} = {averageCost} and economic profit is zero.`,
                    values: { price: _.price, averageCost: _.averageTotalCost },
                  })
                : n.stage === `entry_underway`
                  ? (0, I.jsx)(t, {
                      id: `learningBlock.monopolisticCompetition.caption.entry`,
                      defaultMessage: `Entry shifts this firm's demand and {marginalRevenue} inward, shrinking the profit area.`,
                      values: { marginalRevenue: _.marginalRevenue },
                    })
                  : (0, I.jsx)(t, {
                      id: `learningBlock.monopolisticCompetition.caption.shortRun`,
                      defaultMessage: `At {marginalRevenue} = {marginalCost}, price from demand is above {averageCost}, so the firm earns economic profit.`,
                      values: {
                        marginalRevenue: _.marginalRevenue,
                        marginalCost: _.marginalCost,
                        averageCost: _.averageTotalCost,
                      },
                    }),
          }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = N(e),
          s = i.formatMessage({
            id: `learningBlock.monopolisticCompetition.controls.marketEntry`,
            defaultMessage: `Market entry`,
          });
        return (0, I.jsx)(l, {
          screenReaderContent: (0, I.jsx)(t, {
            id: `learningBlock.monopolisticCompetition.controls.description`,
            defaultMessage: `Adjust market entry. The firm's demand and marginal revenue curves shift inward while its cost curves stay fixed.`,
          }),
          children: (0, I.jsx)(f, {
            inputs: [
              {
                variable: s,
                ...w,
                value: o.entry_progress,
                ariaLabel: s,
                ariaValueText: i.formatNumber(o.entry_progress / 100, {
                  style: `percent`,
                  maximumFractionDigits: 0,
                }),
                onChange: (e) => {
                  n(
                    { entry_progress: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = P(N(e)),
          o = a.economicProfitPerUnit > 0.05,
          s = [
            {
              x: a.quantity,
              y: a.mc,
              appearance: { fill: `var(--learning-block-accent)` },
            },
            { x: a.quantity, y: a.price, appearance: { fill: z } },
          ],
          c = [
            {
              from: { x: a.quantity, y: 0 },
              to: { x: a.quantity, y: a.price },
              kind: `guide`,
              stroke: U,
            },
            {
              from: { x: 0, y: a.price },
              to: { x: a.quantity, y: a.price },
              kind: `guide`,
              stroke: U,
            },
          ],
          l = o
            ? [
                {
                  kind: `highlight`,
                  points: [
                    { x: 0, y: a.atc },
                    { x: a.quantity, y: a.atc },
                    { x: a.quantity, y: a.price },
                    { x: 0, y: a.price },
                  ],
                  fill: W,
                },
              ]
            : [],
          u = n.formatMessage(
            {
              id: `learningBlock.monopolisticCompetition.visualization`,
              defaultMessage: `Monopolistic competition firm graph at {stage}. Demand and marginal revenue are downward sloping; marginal cost and average total cost remain fixed. The firm chooses quantity {quantity} where marginal revenue equals marginal cost, and price {price} is read from demand.`,
            },
            {
              stage: Y(a.stage, n),
              quantity: n.formatNumber(a.quantity, {
                maximumFractionDigits: 0,
              }),
              price: n.formatNumber(a.price, { maximumFractionDigits: 1 }),
            },
          );
        return (0, I.jsx)(p, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: L, yMin: 0, yMax: R },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `demand`,
              kind: `sampled-function`,
              rpn: G,
              constants: { a: a.demandIntercept, s: a.demandSlope },
              label: `Demand`,
              stroke: z,
            },
            {
              id: `marginal-revenue`,
              kind: `sampled-function`,
              variant: `baseline`,
              rpn: K,
              constants: { a: a.demandIntercept, s: a.demandSlope },
              label: h(n, `marginalRevenue`),
              stroke: B,
            },
            {
              id: `average-total-cost`,
              kind: `sampled-function`,
              rpn: q,
              constants: { m: 4.8, c: 0.0018, q: 72 },
              label: h(n, `averageTotalCost`),
              stroke: H,
            },
            {
              id: `marginal-cost`,
              kind: `sampled-function`,
              rpn: J,
              constants: { m: 4.8, c: 0.0018, q: 72 },
              label: h(n, `marginalCost`),
              stroke: V,
            },
          ],
          polygons: l,
          segments: c,
          points: s,
          legend: !0,
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.monopolisticCompetition.legend.profit`,
                defaultMessage: `Profit`,
              }),
              stroke: W,
              fill: W,
              active: o,
            },
          ],
          ariaLabel: u,
          showCoordinateTooltip: !1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.monopolisticCompetition.axis.quantity`,
                defaultMessage: `Firm output`,
              }),
          yAxisLabel: i ? void 0 : g(n),
        });
      }));
  }))();
}
$();
export {
  X as MonopolisticCompetitionCaption,
  Z as MonopolisticCompetitionControls,
  Q as MonopolisticCompetitionVisualization,
};
//# sourceMappingURL=visualization-7c7b6c752695.js.map
