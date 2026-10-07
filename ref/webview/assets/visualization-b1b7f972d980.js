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
import { o as m, r as ee } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as _,
  i as v,
  t as y,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  d as b,
  i as x,
  o as S,
  s as C,
  t as w,
} from "./notation-db130bf677b5.js";
import {
  a as T,
  c as E,
  i as D,
  n as O,
  o as k,
  r as A,
  s as j,
  t as M,
} from "./model-3deda9c55881.js";
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      r(),
      c(),
      h(),
      m(),
      b(),
      f(),
      _(),
      j(),
      (N = a()),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-companion)`),
      (I = `var(--learning-block-color-third)`),
      (L = `var(--learning-block-color-companion)`),
      (R = `var(--learning-block-color-primary)`),
      (z = `var(--learning-block-color-companion)`),
      (B = `var(--red-500)`),
      (V = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 8.5, yMin: 0, yMax: 10 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (H = { ...V, bounds: { ...V.bounds, xMax: 11 } }),
      (U = t({
        market: {
          id: `learningBlock.perfectCompetition.market`,
          defaultMessage: `Market`,
        },
        firm: {
          id: `learningBlock.perfectCompetition.firm`,
          defaultMessage: `Representative firm`,
        },
        quantity: {
          id: `learningBlock.perfectCompetition.quantity`,
          defaultMessage: `Quantity`,
        },
        price: {
          id: `learningBlock.perfectCompetition.price`,
          defaultMessage: `Price`,
        },
        priceCost: {
          id: `learningBlock.perfectCompetition.priceCost`,
          defaultMessage: `Price, cost`,
        },
        entry: {
          id: `learningBlock.perfectCompetition.entry`,
          defaultMessage: `Entry`,
        },
        exit: {
          id: `learningBlock.perfectCompetition.exit`,
          defaultMessage: `Exit`,
        },
        profit: {
          id: `learningBlock.perfectCompetition.profit`,
          defaultMessage: `Profit`,
        },
        loss: {
          id: `learningBlock.perfectCompetition.loss`,
          defaultMessage: `Loss`,
        },
        zeroProfit: {
          id: `learningBlock.perfectCompetition.zeroProfit`,
          defaultMessage: `Zero profit`,
        },
        adjustmentLabel: {
          id: `learningBlock.perfectCompetition.adjustmentLabel`,
          defaultMessage: `Starting condition`,
        },
        progressLabel: {
          id: `learningBlock.perfectCompetition.progressLabel`,
          defaultMessage: `Adjustment`,
        },
        profitEntryOption: {
          id: `learningBlock.perfectCompetition.profitEntryOption`,
          defaultMessage: `Profit`,
        },
        lossExitOption: {
          id: `learningBlock.perfectCompetition.lossExitOption`,
          defaultMessage: `Loss`,
        },
        demand: {
          id: `learningBlock.perfectCompetition.demand`,
          defaultMessage: `Demand`,
        },
        supply: {
          id: `learningBlock.perfectCompetition.supply`,
          defaultMessage: `Supply`,
        },
        controlsDescription: {
          id: `learningBlock.perfectCompetition.continuousControlsDescription`,
          defaultMessage: `Choose whether firms enter after profit or exit after loss, then adjust progress toward long-run equilibrium.`,
        },
        initialProfitSummary: {
          id: `learningBlock.perfectCompetition.initialProfitSummary`,
          defaultMessage: `Price {price} exceeds {averageCost} {atc}: profit of {gap} per unit attracts entry`,
        },
        adjustingProfitSummary: {
          id: `learningBlock.perfectCompetition.adjustingProfitSummary`,
          defaultMessage: `Entry shifts supply right: price falls to {price}; profit shrinks to {gap} per unit`,
        },
        longRunProfitSummary: {
          id: `learningBlock.perfectCompetition.longRunProfitSummary`,
          defaultMessage: `Entry ends at {priceNotation} = {marginalCost} = minimum {averageCost} = {price}: zero economic profit`,
        },
        initialLossSummary: {
          id: `learningBlock.perfectCompetition.initialLossSummary`,
          defaultMessage: `Price {price} is below {averageCost} {atc}: loss of {gap} per unit causes exit`,
        },
        adjustingLossSummary: {
          id: `learningBlock.perfectCompetition.adjustingLossSummary`,
          defaultMessage: `Exit shifts supply left: price rises to {price}; loss shrinks to {gap} per unit`,
        },
        longRunLossSummary: {
          id: `learningBlock.perfectCompetition.longRunLossSummary`,
          defaultMessage: `Exit ends at {priceNotation} = {marginalCost} = minimum {averageCost} = {price}: zero economic profit`,
        },
        ariaSummary: {
          id: `learningBlock.perfectCompetition.ariaSummary`,
          defaultMessage: `{path}, {stage}: market price is {price}; the representative firm is at {outcome}.`,
        },
        pathEntry: {
          id: `learningBlock.perfectCompetition.pathEntry`,
          defaultMessage: `profit-driven entry`,
        },
        pathExit: {
          id: `learningBlock.perfectCompetition.pathExit`,
          defaultMessage: `loss-driven exit`,
        },
        stageInitial: {
          id: `learningBlock.perfectCompetition.stageInitial`,
          defaultMessage: `initial state`,
        },
        stageAdjusting: {
          id: `learningBlock.perfectCompetition.stageAdjusting`,
          defaultMessage: `adjustment underway`,
        },
        stageLongRun: {
          id: `learningBlock.perfectCompetition.stageLongRun`,
          defaultMessage: `long-run equilibrium`,
        },
        outcomeProfit: {
          id: `learningBlock.perfectCompetition.outcomeProfit`,
          defaultMessage: `economic profit`,
        },
        outcomeLoss: {
          id: `learningBlock.perfectCompetition.outcomeLoss`,
          defaultMessage: `economic loss`,
        },
        outcomeZero: {
          id: `learningBlock.perfectCompetition.outcomeZero`,
          defaultMessage: `zero economic profit`,
        },
      })),
      (W = (e, t) =>
        e === `profit_entry`
          ? t === `initial`
            ? U.initialProfitSummary
            : t === `adjusting`
              ? U.adjustingProfitSummary
              : U.longRunProfitSummary
          : t === `initial`
            ? U.initialLossSummary
            : t === `adjusting`
              ? U.adjustingLossSummary
              : U.longRunLossSummary),
      (G = (e) =>
        e === `initial`
          ? U.stageInitial
          : e === `adjusting`
            ? U.stageAdjusting
            : U.stageLongRun),
      (K = () =>
        Array.from({ length: 25 }, (e, t) => {
          let n = 1 + t * 0.32;
          return { x: n, y: A(n) };
        })),
      (q = () =>
        Array.from({ length: 23 }, (e, t) => {
          let n = 1.6 + t * 0.32;
          return { x: n, y: T(n) };
        })),
      (J = (e, t) =>
        e.formatMessage(t === `profit_entry` ? U.pathEntry : U.pathExit)),
      (Y = (e, t) => [
        { label: x(e, `averageTotalCost`), stroke: I },
        { label: x(e, `marginalCost`), stroke: L },
        { label: C(e), stroke: R },
        {
          label: e.formatMessage(U.profit),
          kind: `area`,
          stroke: z,
          fill: z,
          active: t.economicProfitPerUnit > 0,
        },
        {
          label: e.formatMessage(U.loss),
          kind: `area`,
          stroke: B,
          fill: B,
          active: t.economicProfitPerUnit < 0,
        },
      ]),
      (X = ({ values: e }) => {
        let t = i(),
          n = O(e),
          r = (e) => t.formatNumber(e, { maximumFractionDigits: 2 });
        return (0, N.jsx)(d, {
          children: (0, N.jsx)(l, {
            content: t.formatMessage(W(n.adjustment, n.stage), {
              price: r(n.currentPrice),
              atc: r(n.atcAtOutput),
              gap: r(Math.abs(n.economicProfitPerUnit)),
              averageCost: w.averageTotalCost,
              marginalCost: w.marginalCost,
              priceNotation: w.price,
            }),
          }),
        });
      }),
      (Z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = E(e),
          s = p(r),
          c = ee([
            { value: 0, label: r.formatMessage(U.profitEntryOption) },
            { value: 1, label: r.formatMessage(U.lossExitOption) },
          ]),
          l = a.adjustment === `profit_entry` ? 0 : 1;
        return (0, N.jsx)(u, {
          screenReaderContent: (0, N.jsx)(n, { ...U.controlsDescription }),
          children: (0, N.jsx)(g, {
            inputs: [
              {
                variable: r.formatMessage(U.adjustmentLabel),
                min: 0,
                max: 1,
                step: 1,
                value: l,
                options: c,
                showValueInput: !1,
                ariaLabel: r.formatMessage(U.adjustmentLabel),
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...E(t),
                      adjustment: e === 0 ? `profit_entry` : `loss_exit`,
                      adjustment_progress: M.min,
                    }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: r.formatMessage(U.progressLabel),
                variableFormat: `text`,
                unit: `%`,
                min: M.min,
                max: M.max,
                step: M.step,
                value: a.adjustment_progress,
                ...s,
                ariaLabel: r.formatMessage(U.progressLabel),
                ariaValueText: r.formatNumber(a.adjustment_progress / 100, {
                  style: `percent`,
                  maximumFractionDigits: 1,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...E(t), adjustment_progress: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = O(e),
          a = t === `thumbnail`,
          o = r.stage !== `initial`,
          s = r.gapKind !== `zero`,
          c = r.isEntry ? z : B,
          l =
            r.gapKind === `profit`
              ? U.outcomeProfit
              : r.gapKind === `loss`
                ? U.outcomeLoss
                : U.outcomeZero,
          u = n.formatMessage(U.ariaSummary, {
            path: J(n, r.adjustment),
            stage: n.formatMessage(G(r.stage)),
            price: n.formatNumber(r.currentPrice, {
              maximumFractionDigits: 1,
              minimumFractionDigits: 1,
            }),
            outcome: n.formatMessage(l),
          }),
          d = [
            {
              x: r.currentMarketQuantity,
              y: r.currentPrice,
              appearance: { fill: R },
            },
          ],
          f = [
            { x: r.firmOutput, y: r.currentPrice, appearance: { fill: R } },
            ...(s
              ? [{ x: r.firmOutput, y: r.atcAtOutput, appearance: { fill: I } }]
              : []),
          ];
        return a
          ? (0, N.jsx)(y, {
              presentationMode: t,
              viewport: V,
              series: [
                {
                  kind: `line-segment`,
                  from: { x: 0.8, y: D(0.8) },
                  to: { x: 9.2, y: D(9.2) },
                  stroke: P,
                },
                {
                  kind: `line-segment`,
                  ...k(r.marketCurrentSupplyShift),
                  stroke: F,
                },
              ],
              points: d,
              ariaLabel: u,
            })
          : (0, N.jsx)(v, {
              ariaLabel: u,
              legend: [
                { label: n.formatMessage(U.demand), stroke: P },
                { label: n.formatMessage(U.supply), stroke: F },
                ...Y(n, r),
              ],
              panels: [
                {
                  title: n.formatMessage(U.market),
                  visualization: (0, N.jsx)(y, {
                    presentationMode: t,
                    ariaLabel: u,
                    viewport: V,
                    xAxisLabel: n.formatMessage(U.quantity),
                    yAxisLabel: n.formatMessage(U.price),
                    showCoordinateTooltip: !1,
                    series: [
                      {
                        id: `demand`,
                        kind: `line-segment`,
                        from: { x: 0.8, y: D(0.8) },
                        to: { x: 9.2, y: D(9.2) },
                        label: n.formatMessage(U.demand),
                        stroke: P,
                      },
                      ...(o
                        ? [
                            {
                              id: `initial-supply`,
                              kind: `line-segment`,
                              variant: `reference`,
                              ...k(r.marketInitialSupplyShift),
                              stroke: F,
                            },
                          ]
                        : []),
                      {
                        id: `current-supply`,
                        kind: `line-segment`,
                        ...k(r.marketCurrentSupplyShift),
                        label: n.formatMessage(U.supply),
                        stroke: F,
                      },
                    ],
                    segments: [
                      {
                        from: { x: 0, y: r.currentPrice },
                        to: { x: r.currentMarketQuantity, y: r.currentPrice },
                        kind: `guide`,
                        stroke: R,
                      },
                      {
                        from: { x: r.currentMarketQuantity, y: 0 },
                        to: { x: r.currentMarketQuantity, y: r.currentPrice },
                        kind: `guide`,
                        stroke: R,
                      },
                    ],
                    points: d,
                  }),
                },
                {
                  title: n.formatMessage(U.firm),
                  visualization: (0, N.jsx)(y, {
                    presentationMode: t,
                    ariaLabel: u,
                    viewport: H,
                    xAxisLabel: n.formatMessage(U.quantity),
                    yAxisLabel: S(n),
                    showCoordinateTooltip: !1,
                    series: [
                      {
                        id: `atc`,
                        kind: `polyline`,
                        points: K(),
                        label: x(n, `averageTotalCost`),
                        stroke: I,
                      },
                      {
                        id: `mc`,
                        kind: `polyline`,
                        points: q(),
                        label: x(n, `marginalCost`),
                        stroke: L,
                      },
                      ...(o
                        ? [
                            {
                              id: `initial-price`,
                              kind: `line-segment`,
                              variant: `reference`,
                              from: { x: 0.8, y: r.initialPrice },
                              to: { x: 9.2, y: r.initialPrice },
                              stroke: R,
                            },
                          ]
                        : []),
                      {
                        id: `current-price`,
                        kind: `line-segment`,
                        from: { x: 0.8, y: r.currentPrice },
                        to: { x: 9.2, y: r.currentPrice },
                        label: C(n),
                        stroke: R,
                      },
                    ],
                    polygons: s
                      ? [
                          {
                            kind: `highlight`,
                            points: [
                              { x: 0, y: r.atcAtOutput },
                              { x: r.firmOutput, y: r.atcAtOutput },
                              { x: r.firmOutput, y: r.currentPrice },
                              { x: 0, y: r.currentPrice },
                            ],
                            fill: c,
                          },
                        ]
                      : [],
                    segments: [
                      {
                        from: { x: r.firmOutput, y: 0 },
                        to: { x: r.firmOutput, y: r.currentPrice },
                        kind: `guide`,
                        stroke: R,
                      },
                      ...(s
                        ? [
                            {
                              from: { x: 0, y: r.atcAtOutput },
                              to: { x: r.firmOutput, y: r.atcAtOutput },
                              kind: `guide`,
                              stroke: I,
                            },
                            {
                              from: { x: r.firmOutput, y: r.atcAtOutput },
                              to: { x: r.firmOutput, y: r.currentPrice },
                              kind: `measurement`,
                              stroke: c,
                            },
                          ]
                        : []),
                    ],
                    points: f,
                  }),
                },
              ],
            });
      }));
  }))();
}
$();
export {
  X as LongRunCompetitiveEquilibriumCaption,
  Z as LongRunCompetitiveEquilibriumControls,
  Q as LongRunCompetitiveEquilibriumVisualization,
};
//# sourceMappingURL=visualization-b1b7f972d980.js.map
