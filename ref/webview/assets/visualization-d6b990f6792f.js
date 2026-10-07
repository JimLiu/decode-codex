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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as v,
  d as y,
  i as b,
  l as x,
  t as S,
} from "./notation-db130bf677b5.js";
import { i as C, n as w, r as T } from "./model-a37d3dac8047.js";
var E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      y(),
      g(),
      T(),
      (E = a()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--text-secondary)`),
      (A = `var(--learning-block-accent)`),
      (j = `var(--red-500)`),
      (M = `var(--text-tertiary)`),
      (N = p([
        { value: 0, label: `Monopoly` },
        { value: 1, label: `Efficient` },
      ])),
      (P = t({
        monopolyCaption: {
          id: `learningBlock.monopolyInefficiency.caption.monopoly`,
          defaultMessage: `At {marketQuantity}, {marginalRevenue} = {marginalCost}. The monopoly then charges {monopolyPrice} on demand, so output is restricted below {efficientQuantity}.`,
        },
        efficientCaption: {
          id: `learningBlock.monopolyInefficiency.caption.efficient`,
          defaultMessage: `At {efficientQuantity}, demand = {marginalCost}. The shaded triangle is deadweight loss from the forgone trades between {marketQuantity} and {efficientQuantity}.`,
        },
      })),
      (F = ({ values: e }) => {
        let t = C(e);
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, {
            content: (0, E.jsx)(n, {
              ...(t.benchmark === `monopoly`
                ? P.monopolyCaption
                : P.efficientCaption),
              values: {
                marketQuantity: S.marketQuantity,
                marginalRevenue: S.marginalRevenue,
                marginalCost: S.marginalCost,
                monopolyPrice: S.monopolyPrice,
                efficientQuantity: S.efficientBenchmarkQuantity,
              },
            }),
          }),
        });
      }),
      (I = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e);
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.monopolyInefficiency.controlsDescription`,
            defaultMessage: `Choose whether the graph emphasizes the monopoly outcome or the efficient benchmark. The demand, marginal revenue, and marginal cost curves stay fixed for comparison.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.monopolyInefficiency.controls.benchmarkAria`,
                  defaultMessage: `Highlighted benchmark`,
                }),
                variable: r.formatMessage({
                  id: `learningBlock.monopolyInefficiency.controls.benchmark`,
                  defaultMessage: `Highlight`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: a.benchmark === `monopoly` ? 0 : 1,
                options: N.map((e) => ({
                  ...e,
                  label:
                    e.value === 0
                      ? r.formatMessage({
                          id: `learningBlock.monopolyInefficiency.controls.monopoly`,
                          defaultMessage: `Monopoly`,
                        })
                      : r.formatMessage({
                          id: `learningBlock.monopolyInefficiency.controls.efficient`,
                          defaultMessage: `Efficient`,
                        }),
                })),
                onChange: (e) =>
                  t(
                    { benchmark: e === 1 ? `efficient` : `monopoly` },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = C(e).benchmark === `monopoly`;
        (r ? w.monopolyQuantity : w.efficientQuantity,
          r ? w.monopolyPrice : w.efficientPrice);
        let a = A,
          o = M,
          s = [
            {
              x: w.monopolyQuantity,
              y: w.monopolyCost,
              variant: r ? void 0 : `reference`,
              appearance: { fill: r ? a : o },
            },
            {
              x: w.monopolyQuantity,
              y: w.monopolyPrice,
              appearance: { fill: r ? a : o },
            },
            {
              x: w.efficientQuantity,
              y: w.efficientPrice,
              appearance: { fill: r ? o : a },
            },
          ],
          c = (e, t, n, r = !1) => ({
            from: e,
            to: t,
            kind: `guide`,
            variant: r ? `reference` : void 0,
            stroke: n,
          }),
          l = [
            c(
              { x: w.monopolyQuantity, y: 0 },
              { x: w.monopolyQuantity, y: w.monopolyPrice },
              r ? a : o,
              !r,
            ),
            c(
              { x: 0, y: w.monopolyPrice },
              { x: w.monopolyQuantity, y: w.monopolyPrice },
              r ? a : o,
              !r,
            ),
            c(
              { x: w.efficientQuantity, y: 0 },
              { x: w.efficientQuantity, y: w.efficientPrice },
              r ? o : a,
              r,
            ),
            c(
              { x: 0, y: w.efficientPrice },
              { x: w.efficientQuantity, y: w.efficientPrice },
              r ? o : a,
              r,
            ),
          ],
          u = [
            {
              kind: `highlight`,
              points: [
                { x: w.monopolyQuantity, y: w.monopolyPrice },
                { x: w.efficientQuantity, y: w.efficientPrice },
                { x: w.monopolyQuantity, y: w.monopolyCost },
              ],
              fill: j,
            },
          ],
          d = n.formatMessage(
            {
              id: `learningBlock.monopolyInefficiency.visualizationDescription`,
              defaultMessage: `Monopoly inefficiency graph with demand, marginal revenue, and marginal cost. Monopoly quantity Qm is below efficient quantity Qe, monopoly price Pm is above efficient price Pe, and the area between demand and marginal cost from Qm to Qe is deadweight loss. {benchmark} is highlighted.`,
            },
            {
              benchmark: r
                ? n.formatMessage({
                    id: `learningBlock.monopolyInefficiency.aria.monopolyOutcome`,
                    defaultMessage: `The monopoly outcome`,
                  })
                : n.formatMessage({
                    id: `learningBlock.monopolyInefficiency.aria.efficientBenchmark`,
                    defaultMessage: `The efficient benchmark`,
                  }),
            },
          );
        return (0, E.jsx)(_, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: w.quantityMax, yMin: 0, yMax: w.priceMax },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `demand`,
              kind: `line-segment`,
              from: { x: 0, y: 90 },
              to: { x: 70, y: 20 },
              label: `Demand`,
              stroke: D,
            },
            {
              id: `marginal-revenue`,
              kind: `line-segment`,
              variant: `baseline`,
              from: { x: 0, y: 90 },
              to: { x: 45, y: 0 },
              label: b(n, `marginalRevenue`),
              stroke: k,
            },
            {
              id: `marginal-cost`,
              kind: `line-segment`,
              from: { x: 0, y: 20 },
              to: { x: 80, y: 60 },
              label: b(n, `marginalCost`),
              stroke: O,
            },
          ],
          polygons: u,
          segments: l,
          points: s,
          legend: !0,
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.monopolyInefficiency.legend.deadweightLoss`,
                defaultMessage: `Deadweight loss`,
              }),
              stroke: j,
              fill: j,
            },
          ],
          ariaLabel: d,
          showCoordinateTooltip: !1,
          xAxisLabel: x(n),
          yAxisLabel: v(n),
        });
      }));
  }))();
}
R();
export {
  F as MonopolyInefficiencyCaption,
  I as MonopolyInefficiencyControls,
  L as MonopolyInefficiencyVisualization,
};
//# sourceMappingURL=visualization-d6b990f6792f.js.map
