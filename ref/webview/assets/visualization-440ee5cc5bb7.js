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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as _, i as v, t as y } from "./notation-db130bf677b5.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
  t as T,
} from "./model-b479cfaecb80.js";
var E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (o(),
      n(),
      s(),
      p(),
      _(),
      d(),
      h(),
      b(),
      (E = i()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (A = `var(--red-500)`),
      (j = `var(--learning-block-color-companion)`),
      (M = (e) => (Number.isInteger(e) ? String(e) : e.toFixed(1))),
      (N = ({ values: e }) => {
        let n = S(e),
          r = M(n.quantity);
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(c, {
            children:
              n.allocationState === `underallocated`
                ? (0, E.jsx)(t, {
                    id: `learningBlock.marginalAnalysis.caption.underallocated`,
                    defaultMessage: `Underallocated: at {quantitySymbol} = {quantity}, {benefit} > {cost}, so more units add net benefit.`,
                    values: {
                      quantity: r,
                      quantitySymbol: y.quantity,
                      benefit: y.marginalBenefit,
                      cost: y.marginalCost,
                    },
                  })
                : n.allocationState === `overallocated`
                  ? (0, E.jsx)(t, {
                      id: `learningBlock.marginalAnalysis.caption.overallocated`,
                      defaultMessage: `Overallocated: at {quantitySymbol} = {quantity}, {cost} > {benefit}, so extra units cost more than they benefit.`,
                      values: {
                        quantity: r,
                        quantitySymbol: y.quantity,
                        benefit: y.marginalBenefit,
                        cost: y.marginalCost,
                      },
                    })
                  : (0, E.jsx)(t, {
                      id: `learningBlock.marginalAnalysis.caption.efficient`,
                      defaultMessage: `Efficient: at {efficientQuantity} = {quantity}, {benefit} = {cost}.`,
                      values: {
                        quantity: r,
                        efficientQuantity: y.efficientQuantity,
                        benefit: y.marginalBenefit,
                        cost: y.marginalCost,
                      },
                    }),
          }),
        });
      }),
      (P = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = C(e),
          s = f(i);
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.marginalAnalysis.controls`,
            defaultMessage: `Move the quantity slider to compare marginal benefit and marginal cost. The efficient quantity is where MB equals MC.`,
          }),
          children: (0, E.jsx)(m, {
            inputs: [
              {
                variable: y.quantity,
                variableFormat: `katex`,
                min: T.min,
                max: T.max,
                step: T.step,
                value: o.quantity,
                ...s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.marginalAnalysis.controls.quantityAriaLabel`,
                  defaultMessage: `Selected quantity`,
                }),
                onChange: (e) => {
                  n(
                    { quantity: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = S(e),
          o = Math.min(a.marginalBenefit, a.marginalCost),
          s = Math.max(a.marginalBenefit, a.marginalCost),
          c = v(n, `marginalBenefit`),
          l = v(n, `marginalCost`),
          u = [
            {
              from: { x: 5, y: 0 },
              to: { x: 5, y: 5 },
              kind: `guide`,
              stroke: k,
            },
            {
              from: { x: a.quantity, y: 0 },
              to: { x: a.quantity, y: s },
              kind: `guide`,
              stroke: k,
            },
            {
              from: { x: a.quantity, y: o },
              to: { x: a.quantity, y: s },
              stroke: A,
            },
          ],
          d = n.formatMessage(
            {
              id: `learningBlock.marginalAnalysis.visualization`,
              defaultMessage: `Marginal analysis graph with a downward-sloping marginal benefit curve, an upward-sloping marginal cost curve, selected quantity {quantity}, marginal benefit {marginalBenefit}, marginal cost {marginalCost}, and efficient quantity {efficientQuantity} where MB equals MC. The selected quantity is {allocationState}.`,
            },
            {
              quantity: M(a.quantity),
              marginalBenefit: M(a.marginalBenefit),
              marginalCost: M(a.marginalCost),
              efficientQuantity: M(a.efficientQuantity),
              allocationState: n.formatMessage(
                a.allocationState === `underallocated`
                  ? {
                      id: `learningBlock.marginalAnalysis.aria.underallocated`,
                      defaultMessage: `underallocated`,
                      description: `Accessible state word for a selected quantity below the efficient quantity.`,
                    }
                  : a.allocationState === `overallocated`
                    ? {
                        id: `learningBlock.marginalAnalysis.aria.overallocated`,
                        defaultMessage: `overallocated`,
                        description: `Accessible state word for a selected quantity above the efficient quantity.`,
                      }
                    : {
                        id: `learningBlock.marginalAnalysis.aria.efficient`,
                        defaultMessage: `efficient`,
                        description: `Accessible state word for the quantity where marginal benefit equals marginal cost.`,
                      },
              ),
            },
          );
        return (0, E.jsx)(g, {
          wideLayoutWidth: i ? void 0 : `26rem`,
          svgStyle: i ? void 0 : { maxHeight: `250px` },
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `marginal-benefit`,
              kind: `line-segment`,
              from: { x: 0.8, y: w(0.8) },
              to: { x: 9.2, y: w(9.2) },
              label: c,
              stroke: D,
            },
            {
              id: `marginal-cost`,
              kind: `line-segment`,
              from: { x: 0.8, y: x(0.8) },
              to: { x: 9.2, y: x(9.2) },
              label: l,
              stroke: O,
            },
          ],
          segments: u,
          points: [
            { x: 5, y: 5, appearance: { fill: j } },
            { x: a.quantity, y: a.marginalBenefit, appearance: { fill: D } },
            { x: a.quantity, y: a.marginalCost, appearance: { fill: O } },
          ],
          legend: !0,
          ariaLabel: d,
          showCoordinateTooltip: !1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.marginalAnalysis.chart.quantityAxis`,
                defaultMessage: `Quantity`,
              }),
          yAxisLabel: i
            ? void 0
            : n.formatMessage(
                {
                  id: `learningBlock.marginalAnalysis.chart.marginalAxis`,
                  defaultMessage: `{benefit} / {cost}`,
                },
                { benefit: y.marginalBenefit, cost: y.marginalCost },
              ),
        });
      }));
  }))();
}
I();
export {
  N as MarginalAnalysisCaption,
  P as MarginalAnalysisControls,
  F as MarginalAnalysisVisualization,
};
//# sourceMappingURL=visualization-440ee5cc5bb7.js.map
