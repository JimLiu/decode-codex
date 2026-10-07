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
import { i as f, o as p, r as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as y } from "./production-possibilities-ac07e1edadc7.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
  s as T,
} from "./model-80ffe0775316.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (s(),
      r(),
      c(),
      h(),
      y(),
      f(),
      _(),
      C(),
      (E = a()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `color-mix(in srgb, var(--learning-block-color-primary) 72%, var(--learning-block-color-companion))`),
      (j = `var(--text-tertiary)`),
      (M = t({
        favorableCaption: {
          id: `learningBlock.gainsFromTrade.caption.favorableTakeaway`,
          defaultMessage: `Trade enables consumption beyond the production possibilities curve {notation}`,
        },
        equalCaption: {
          id: `learningBlock.gainsFromTrade.caption.equalTakeaway`,
          defaultMessage: `Trade leaves consumption on the production possibilities curve {notation}`,
        },
        unfavorableCaption: {
          id: `learningBlock.gainsFromTrade.caption.unfavorableTakeaway`,
          defaultMessage: `Trade leaves consumption inside the production possibilities curve {notation}`,
        },
        graphView: {
          id: `learningBlock.gainsFromTrade.view.graph`,
          defaultMessage: `Graph`,
        },
        tableView: {
          id: `learningBlock.gainsFromTrade.view.table`,
          defaultMessage: `Table`,
        },
        viewLabel: {
          id: `learningBlock.gainsFromTrade.view.label`,
          defaultMessage: `View`,
        },
        viewAria: {
          id: `learningBlock.gainsFromTrade.view.aria`,
          defaultMessage: `Graph or table view`,
        },
        good1: {
          id: `learningBlock.gainsFromTrade.chart.good1`,
          defaultMessage: `Good 1`,
        },
        good2: {
          id: `learningBlock.gainsFromTrade.chart.good2`,
          defaultMessage: `Good 2`,
        },
        tableAria: {
          id: `learningBlock.gainsFromTrade.table.good1AndGood2Aria`,
          defaultMessage: `Good 1 and Good 2 production, trade, and consumption`,
        },
        stepColumn: {
          id: `learningBlock.gainsFromTrade.table.step`,
          defaultMessage: `Step`,
        },
        produceRow: {
          id: `learningBlock.gainsFromTrade.table.produce`,
          defaultMessage: `Produce`,
        },
        tradeRow: {
          id: `learningBlock.gainsFromTrade.table.trade`,
          defaultMessage: `Trade`,
        },
        consumeRow: {
          id: `learningBlock.gainsFromTrade.table.consume`,
          defaultMessage: `Consume`,
        },
        beyondPpc: {
          id: `learningBlock.gainsFromTrade.table.beyondPpc`,
          defaultMessage: `Beyond {notation}`,
        },
        onPpc: {
          id: `learningBlock.gainsFromTrade.table.onPpc`,
          defaultMessage: `On {notation}`,
        },
        insidePpc: {
          id: `learningBlock.gainsFromTrade.table.insidePpc`,
          defaultMessage: `Inside {notation}`,
        },
        beyondPpcAria: {
          id: `learningBlock.gainsFromTrade.chart.ariaBeyondDomesticPpc`,
          defaultMessage: `C is beyond the domestic {notation}.`,
        },
        notBeyondPpcAria: {
          id: `learningBlock.gainsFromTrade.chart.ariaNotBeyondDomesticPpc`,
          defaultMessage: `C is not beyond the domestic {notation}.`,
        },
      })),
      (N = (e) =>
        e === `outside`
          ? M.favorableCaption
          : e === `on`
            ? M.equalCaption
            : M.unfavorableCaption),
      (P = (e) =>
        e === `outside` ? M.beyondPpc : e === `on` ? M.onPpc : M.insidePpc),
      (F = (e, t, n = !1) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          signDisplay: n ? `exceptZero` : `auto`,
        })),
      (I = ({ values: e }) => {
        let t = i(),
          n = b(e);
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, {
            content: t.formatMessage(N(n.positionRelativeToPpc), {
              notation: `(PPC)`,
            }),
          }),
        });
      }),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = T(e),
          s = m(r),
          c = (e) => {
            t(
              (t) => T({ ...t, ...e }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.gainsFromTrade.controls.good1Good2Description`,
            defaultMessage: `Switch between graph and table views, then adjust Good 1 production and the trade rate to compare production with consumption.`,
          }),
          children: (0, E.jsx)(g, {
            inputs: [
              {
                variable: r.formatMessage(M.viewLabel),
                variableFormat: `text`,
                ariaLabel: r.formatMessage(M.viewAria),
                min: 0,
                max: 1,
                step: 1,
                value: +(a.view === `table`),
                options: [
                  { value: 0, label: r.formatMessage(M.graphView) },
                  { value: 1, label: r.formatMessage(M.tableView) },
                ],
                optionLabelFormat: `text`,
                onChange: (e) => c({ view: e === 1 ? `table` : `graph` }),
              },
              {
                variable: r.formatMessage({
                  id: `learningBlock.gainsFromTrade.controls.good1Produced`,
                  defaultMessage: `Good 1 produced`,
                }),
                min: w.min,
                max: w.max,
                step: w.step,
                value: a.production_wheat,
                ...s,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.gainsFromTrade.controls.good1ProducedAria`,
                  defaultMessage: `Good 1 produced`,
                }),
                onChange: (e) => c({ production_wheat: e }),
              },
              {
                variable: r.formatMessage({
                  id: `learningBlock.gainsFromTrade.controls.termsGood2PerGood1`,
                  defaultMessage: `Terms of trade (Good 2 per Good 1)`,
                }),
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.trade_rate,
                ...s,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.gainsFromTrade.controls.termsGood2PerGood1Aria`,
                  defaultMessage: `Terms of trade (Good 2 per Good 1)`,
                }),
                onChange: (e) => c({ trade_rate: e }),
              },
            ],
          }),
        });
      }),
      (R = ({ analysis: e }) => {
        let t = i(),
          n = t.formatMessage(P(e.positionRelativeToPpc), { notation: `PPC` });
        return (0, E.jsx)(`div`, {
          className: `text-token-text-primary absolute inset-0 flex w-full items-center px-6`,
          children: (0, E.jsxs)(`table`, {
            className: `w-full border-collapse`,
            "aria-label": t.formatMessage(M.tableAria),
            children: [
              (0, E.jsx)(`thead`, {
                children: (0, E.jsxs)(`tr`, {
                  className: `border-token-border-light border-b`,
                  children: [
                    (0, E.jsx)(`th`, {
                      className: `text-token-text-secondary pb-3 text-left text-xs font-semibold`,
                      scope: `col`,
                      children: t.formatMessage(M.stepColumn),
                    }),
                    (0, E.jsx)(`th`, {
                      className: `text-token-text-secondary pb-3 text-right text-xs font-semibold`,
                      scope: `col`,
                      children: t.formatMessage(M.good1),
                    }),
                    (0, E.jsx)(`th`, {
                      className: `text-token-text-secondary pb-3 text-right text-xs font-semibold`,
                      scope: `col`,
                      children: t.formatMessage(M.good2),
                    }),
                  ],
                }),
              }),
              (0, E.jsxs)(`tbody`, {
                children: [
                  (0, E.jsxs)(`tr`, {
                    className: `border-token-border-light border-b`,
                    children: [
                      (0, E.jsx)(`th`, {
                        className: `py-4 text-left text-lg font-normal`,
                        scope: `row`,
                        children: t.formatMessage(M.produceRow),
                      }),
                      (0, E.jsx)(`td`, {
                        className: `py-4 text-right text-lg tabular-nums`,
                        children: F(t, e.productionPoint.x),
                      }),
                      (0, E.jsx)(`td`, {
                        className: `py-4 text-right text-lg tabular-nums`,
                        children: F(t, e.productionPoint.y),
                      }),
                    ],
                  }),
                  (0, E.jsxs)(`tr`, {
                    className: `border-token-border-light border-b`,
                    children: [
                      (0, E.jsx)(`th`, {
                        className: `py-4 text-left text-lg font-normal`,
                        scope: `row`,
                        children: t.formatMessage(M.tradeRow),
                      }),
                      (0, E.jsx)(`td`, {
                        className: `py-4 text-right text-lg tabular-nums`,
                        style: { color: O },
                        children: F(t, -e.tradedGood1, !0),
                      }),
                      (0, E.jsx)(`td`, {
                        className: `py-4 text-right text-lg tabular-nums`,
                        style: { color: O },
                        children: F(t, e.receivedGood2, !0),
                      }),
                    ],
                  }),
                  (0, E.jsxs)(`tr`, {
                    children: [
                      (0, E.jsxs)(`th`, {
                        className: `py-4 text-left font-normal`,
                        scope: `row`,
                        children: [
                          (0, E.jsx)(`span`, {
                            className: `block text-lg`,
                            children: t.formatMessage(M.consumeRow),
                          }),
                          (0, E.jsx)(`span`, {
                            className: `text-token-text-secondary mt-1 block text-xs`,
                            children: n,
                          }),
                        ],
                      }),
                      (0, E.jsx)(`td`, {
                        className: `py-4 text-right text-lg tabular-nums`,
                        children: F(t, e.consumptionPoint.x),
                      }),
                      (0, E.jsx)(`td`, {
                        className: `py-4 text-right text-lg tabular-nums`,
                        children: F(t, e.consumptionPoint.y),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = b(e),
          a = t === `thumbnail`,
          o = r.safeValues.view === `table` && !a,
          s = r.gainsFromTrade ? A : j,
          c = {
            good1: n.formatMessage(M.good1),
            good2: n.formatMessage(M.good2),
            ppc: n.formatMessage(
              {
                id: `learningBlock.gainsFromTrade.chart.domesticPpc`,
                defaultMessage: `Domestic {notation}`,
              },
              { notation: `PPC` },
            ),
            tradeLine: n.formatMessage({
              id: `learningBlock.gainsFromTrade.chart.tradeLine`,
              defaultMessage: `Trade line`,
            }),
          },
          l = [
            { ...r.productionPoint, appearance: { fill: k } },
            { ...r.consumptionPoint, appearance: { fill: s } },
          ],
          u = n.formatMessage(
            {
              id: `learningBlock.gainsFromTrade.chart.ariaGood1Good2`,
              defaultMessage: `Production possibilities graph. Production point P is at {productionGood1Count, plural, one {{productionGood1} unit of Good 1} other {{productionGood1} units of Good 1}} and {productionGood2Count, plural, one {{productionGood2} unit of Good 2} other {{productionGood2} units of Good 2}}. Consumption point C is at {consumptionGood1Count, plural, one {{consumptionGood1} unit of Good 1} other {{consumptionGood1} units of Good 1}} and {consumptionGood2Count, plural, one {{consumptionGood2} unit of Good 2} other {{consumptionGood2} units of Good 2}}. {result}`,
            },
            {
              productionGood1Count: p(r.productionPoint.x, {
                maximumFractionDigits: 1,
              }),
              productionGood1: F(n, r.productionPoint.x),
              productionGood2Count: p(r.productionPoint.y, {
                maximumFractionDigits: 1,
              }),
              productionGood2: F(n, r.productionPoint.y),
              consumptionGood1Count: p(r.consumptionPoint.x, {
                maximumFractionDigits: 1,
              }),
              consumptionGood1: F(n, r.consumptionPoint.x),
              consumptionGood2Count: p(r.consumptionPoint.y, {
                maximumFractionDigits: 1,
              }),
              consumptionGood2: F(n, r.consumptionPoint.y),
              result: n.formatMessage(
                r.gainsFromTrade ? M.beyondPpcAria : M.notBeyondPpcAria,
                { notation: `PPC` },
              ),
            },
          ),
          d = (0, E.jsx)(v, {
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 10.5, yMin: 0, yMax: 11.5 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            polygons: [
              { kind: `highlight`, points: [{ x: 0, y: 0 }, ...S], fill: D },
            ],
            series: [
              {
                id: `ppc`,
                kind: `polyline`,
                points: S,
                label: c.ppc,
                stroke: D,
              },
              {
                id: `trade-line`,
                kind: `line-segment`,
                variant: `baseline`,
                from: r.tradeLine.from,
                to: r.tradeLine.to,
                label: c.tradeLine,
                stroke: O,
              },
            ],
            segments: [
              {
                from: r.productionPoint,
                to: r.consumptionPoint,
                kind: `transition`,
                stroke: O,
                endMarker: `arrow`,
              },
            ],
            points: l,
            legend: !0,
            ariaLabel: u,
            showCoordinateTooltip: !1,
            xAxisLabel: c.good1,
            yAxisLabel: c.good2,
          });
        return a
          ? d
          : (0, E.jsxs)(`div`, {
              className: `relative w-full`,
              "data-learning-block-wide-width": `full`,
              children: [
                (0, E.jsx)(`div`, {
                  "aria-hidden": o || void 0,
                  className: o ? `pointer-events-none invisible` : void 0,
                  children: d,
                }),
                o && (0, E.jsx)(R, { analysis: r }),
              ],
            });
      }));
  }))();
}
B();
export {
  I as GainsFromTradeCaption,
  L as GainsFromTradeControls,
  z as GainsFromTradeVisualization,
};
//# sourceMappingURL=visualization-8eae45fd0fa3.js.map
