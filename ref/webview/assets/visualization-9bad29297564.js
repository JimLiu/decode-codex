import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { i as p, o as m, r as h } from "./format-number-input-b026fe0339b2.js";
import { o as g, r as _ } from "./input-selector-0899bf1ff342.js";
import { r as v, t as y } from "./input-selector-group-55b516b8b3e2.js";
import { a as b, t as x } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as w,
  c as T,
  l as E,
  n as D,
  o as O,
  r as k,
  s as A,
  t as j,
  u as M,
} from "./model-bbcfc45a37c2.js";
var N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (c(),
      (N = a()),
      r(),
      l(),
      g(),
      v(),
      S(),
      p(),
      b(),
      A(),
      E(),
      (P = o()),
      (F = `var(--learning-block-accent)`),
      (I = `var(--learning-block-color-companion)`),
      (L = [
        {
          scenario: `income_increase`,
          label: t({
            id: `learningBlock.consumerBudgetLine.incomeIncreaseOption`,
            defaultMessage: `Income ↑`,
          }),
          ariaLabel: t({
            id: `learningBlock.consumerBudgetLine.incomeIncreaseScenario`,
            defaultMessage: `Income rises`,
          }),
        },
        {
          scenario: `income_decrease`,
          label: t({
            id: `learningBlock.consumerBudgetLine.incomeDecreaseOption`,
            defaultMessage: `Income ↓`,
          }),
          ariaLabel: t({
            id: `learningBlock.consumerBudgetLine.incomeDecreaseScenario`,
            defaultMessage: `Income falls`,
          }),
        },
        {
          scenario: `price_x_increase`,
          label: t({
            id: `learningBlock.consumerBudgetLine.priceIncreaseOption`,
            defaultMessage: `{x} price ↑`,
          }),
          ariaLabel: t({
            id: `learningBlock.consumerBudgetLine.priceIncreaseScenario`,
            defaultMessage: `Price of {x} rises`,
          }),
        },
        {
          scenario: `price_x_decrease`,
          label: t({
            id: `learningBlock.consumerBudgetLine.priceDecreaseOption`,
            defaultMessage: `{x} price ↓`,
          }),
          ariaLabel: t({
            id: `learningBlock.consumerBudgetLine.priceDecreaseScenario`,
            defaultMessage: `Price of {x} falls`,
          }),
        },
      ]),
      (R = (e, t, n = 1) =>
        e.formatNumber(Math.abs(t) < 5e-4 ? 0 : t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (z = ({ income: e, priceX: t, priceY: n, slope: r }) =>
        `M=${C(e)},\\quad P_x=${C(t)},\\quad P_y=${C(n)},\\quad -\\frac{P_x}{P_y}=${C(r)}`),
      (B = (e) =>
        _(
          L.map(({ label: t, ariaLabel: n }, r) => ({
            value: r,
            label: e.formatMessage(t, { x: `X` }),
            ariaLabel: e.formatMessage(n, { x: `X` }),
          })),
        )),
      (V = ({
        metrics: e,
        xMaximumLabel: t,
        yMaximumLabel: n,
        isThumbnail: r,
      }) => [
        {
          x: e.xIntercept,
          y: 0,
          ...(r
            ? {}
            : { label: t, labelPosition: `above`, labelStyle: `derived_pill` }),
          appearance: { fill: F },
        },
        {
          x: 0,
          y: e.yIntercept,
          ...(r
            ? {}
            : { label: n, labelPosition: `right`, labelStyle: `derived_pill` }),
          appearance: { fill: F },
        },
      ]),
      (H = ({ values: e }) => {
        "use forget";
        let t = i(),
          r = w(e),
          a = R(t, r.income),
          o = R(t, r.priceX),
          s = R(t, r.priceY),
          c = R(t, r.slope, 2),
          l = R(t, r.opportunityCostOfX, 2),
          d =
            r.experiment === `income`
              ? r.direction === `increase`
                ? (0, P.jsx)(n, {
                    id: `learningBlock.consumerBudgetLine.incomeIncreaseTakeaway`,
                    defaultMessage: `Higher income: Purchasing power rises, so more of both X and Y are affordable; opportunity cost is unchanged.`,
                  })
                : (0, P.jsx)(n, {
                    id: `learningBlock.consumerBudgetLine.incomeDecreaseTakeaway`,
                    defaultMessage: `Lower income: Purchasing power falls, so less of both X and Y is affordable; opportunity cost is unchanged.`,
                  })
              : r.direction === `increase`
                ? (0, P.jsx)(n, {
                    id: `learningBlock.consumerBudgetLine.priceIncreaseTakeaway`,
                    defaultMessage: `Higher price of X: X becomes less affordable; the opportunity cost of one X rises to {costCount, plural, one {{cost} unit of Y} other {{cost} units of Y}}.`,
                    values: {
                      costCount: m(r.opportunityCostOfX, {
                        maximumFractionDigits: 2,
                      }),
                      cost: l,
                    },
                  })
                : (0, P.jsx)(n, {
                    id: `learningBlock.consumerBudgetLine.priceDecreaseTakeaway`,
                    defaultMessage: `Lower price of X: X becomes more affordable; the opportunity cost of one X falls to {costCount, plural, one {{cost} unit of Y} other {{cost} units of Y}}.`,
                    values: {
                      costCount: m(r.opportunityCostOfX, {
                        maximumFractionDigits: 2,
                      }),
                      cost: l,
                    },
                  });
        return (0, P.jsxs)(f, {
          children: [
            (0, P.jsx)(u, {
              content: z({ income: a, priceX: o, priceY: s, slope: c }),
              format: `katex`,
            }),
            (0, P.jsx)(u, { children: d }),
          ],
        });
      }),
      (U = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = T(e),
          o = w(a),
          c = h(r),
          l = (0, N.useMemo)(() => B(r), [r]);
        return (0, P.jsx)(d, {
          screenReaderContent: (0, P.jsx)(n, {
            id: `learningBlock.consumerBudgetLine.controlsDescription`,
            defaultMessage: `Choose one change and its magnitude. Income changes move both intercepts, while changes in the price of X move only the X-intercept.`,
          }),
          children: (0, P.jsxs)(`div`, {
            className: `grid gap-4`,
            children: [
              (0, P.jsx)(y, {
                inputs: [
                  {
                    ariaLabel: r.formatMessage({
                      id: `learningBlock.consumerBudgetLine.scenarioAriaLabel`,
                      defaultMessage: `Budget change scenario`,
                    }),
                    min: 0,
                    max: k.length - 1,
                    step: 1,
                    value: k.indexOf(a.changeScenario),
                    options: l,
                    onChange: (e) => {
                      let n = L[Math.round(e)]?.scenario ?? a.changeScenario;
                      t(
                        { ...a, changeScenario: n },
                        s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    },
                  },
                ],
              }),
              (0, P.jsx)(y, {
                inputs: [
                  {
                    variable:
                      o.experiment === `income` ? `\\Delta M` : `\\Delta P_x`,
                    variableFormat: `katex`,
                    unit: `%`,
                    ariaLabel:
                      o.experiment === `income`
                        ? r.formatMessage({
                            id: `learningBlock.consumerBudgetLine.incomeMagnitudeAriaLabel`,
                            defaultMessage: `Income change magnitude in percent`,
                          })
                        : r.formatMessage({
                            id: `learningBlock.consumerBudgetLine.priceMagnitudeAriaLabel`,
                            defaultMessage: `Price change magnitude for Good X in percent`,
                          }),
                    min: M.parameters.changeMagnitudePercent.min,
                    max: M.parameters.changeMagnitudePercent.max,
                    step: 5,
                    value: a.changeMagnitudePercent,
                    ...c,
                    onChange: (e) =>
                      t(
                        { ...a, changeMagnitudePercent: e },
                        s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  },
                ],
              }),
            ],
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = w(e),
          a = t === `thumbnail`,
          o = n.formatMessage({
            id: `learningBlock.consumerBudgetLine.xAxisLabel`,
            defaultMessage: `Quantity of good X`,
          }),
          s = n.formatMessage({
            id: `learningBlock.consumerBudgetLine.yAxisLabel`,
            defaultMessage: `Quantity of good Y`,
          }),
          c = n.formatMessage({
            id: `learningBlock.consumerBudgetLine.legend.original`,
            defaultMessage: `Original budget`,
          }),
          l = n.formatMessage({
            id: `learningBlock.consumerBudgetLine.legend.current`,
            defaultMessage: `Current budget`,
          }),
          u = n.formatMessage(
            {
              id: `learningBlock.consumerBudgetLine.xMaximumLabel`,
              defaultMessage: `X = {value}`,
            },
            { value: R(n, r.xIntercept) },
          ),
          d = n.formatMessage(
            {
              id: `learningBlock.consumerBudgetLine.yMaximumLabel`,
              defaultMessage: `Y = {value}`,
            },
            { value: R(n, r.yIntercept) },
          ),
          f = V({
            metrics: r,
            xMaximumLabel: u,
            yMaximumLabel: d,
            isThumbnail: a,
          }),
          p =
            r.experiment === `income`
              ? n.formatMessage({
                  id: `learningBlock.consumerBudgetLine.parallelMovementAria`,
                  defaultMessage: `Both intercepts change and the budget line remains parallel to the original.`,
                })
              : n.formatMessage({
                  id: `learningBlock.consumerBudgetLine.rotationAria`,
                  defaultMessage: `Only the X-intercept changes, so the budget line rotates around the unchanged Y-intercept.`,
                }),
          h = n.formatMessage(
            {
              id: `learningBlock.consumerBudgetLine.visualizationDescription`,
              defaultMessage: `Two-good budget graph comparing the original and current budget lines. Current income is {income}, the price of X is {priceX}, and the price of Y is {priceY}. The X-intercept is {xIntercept}, the Y-intercept is {yIntercept}, the slope is {slope}, and one X costs {opportunityCostCount, plural, one {{opportunityCost} unit of Y} other {{opportunityCost} units of Y}}. {movementDescription} The shaded region on or below the budget line is affordable.`,
            },
            {
              opportunityCostCount: m(r.opportunityCostOfX, {
                maximumFractionDigits: 2,
              }),
              income: R(n, r.income),
              priceX: R(n, r.priceX),
              priceY: R(n, r.priceY),
              xIntercept: R(n, r.xIntercept),
              yIntercept: R(n, r.yIntercept),
              slope: R(n, r.slope, 2),
              opportunityCost: R(n, r.opportunityCostOfX, 2),
              movementDescription: p,
            },
          );
        return (0, P.jsx)(x, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: D,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `original-budget-line`,
              kind: `line-segment`,
              from: { x: 0, y: j.yIntercept },
              to: { x: j.xIntercept, y: 0 },
              label: c,
              stroke: I,
              variant: `baseline`,
            },
            {
              id: `current-budget-line`,
              kind: `line-segment`,
              from: { x: 0, y: r.yIntercept },
              to: { x: r.xIntercept, y: 0 },
              label: l,
              stroke: F,
            },
          ],
          polygons: [{ kind: `highlight`, points: O(r), fill: F }],
          points: f,
          legend: [
            {
              label: c,
              stroke: I,
              variant: `baseline`,
              active:
                r.xIntercept !== j.xIntercept || r.yIntercept !== j.yIntercept,
            },
            { label: l, stroke: F },
          ],
          legendAreas: [
            {
              label: n.formatMessage({
                id: `learningBlock.consumerBudgetLine.legend.affordableSet`,
                defaultMessage: `Affordable set`,
              }),
              stroke: F,
              fill: F,
            },
          ],
          ariaLabel: h,
          showCoordinateTooltip: !1,
          xAxisLabel: o,
          xAxisLabelFormat: `text`,
          yAxisLabel: s,
          yAxisLabelFormat: `text`,
        });
      }));
  }))();
}
G();
export {
  H as ConsumerBudgetLineCaption,
  U as ConsumerBudgetLineControls,
  W as ConsumerBudgetLineVisualization,
};
//# sourceMappingURL=visualization-9bad29297564.js.map
