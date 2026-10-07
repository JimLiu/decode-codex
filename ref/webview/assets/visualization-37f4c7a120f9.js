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
import {
  a as _,
  i as v,
  n as y,
  o as b,
  r as x,
} from "./model-d8d7a108a79b.js";
var S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      _(),
      (S = i()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-companion)`),
      (T = `var(--learning-block-accent)`),
      (E = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (D = `color-mix(in srgb, var(--text-secondary) 48%, transparent)`),
      (O = { xMin: 0, xMax: 100, yMin: 0, yMax: 100 }),
      (k = ({ values: e }) => {
        let n = r(),
          i = v(e);
        return (0, S.jsx)(u, {
          children: (0, S.jsx)(c, {
            children: (0, S.jsx)(t, {
              id: `learningBlock.loanableFunds.caption.equilibriumValues`,
              defaultMessage: `Real interest rate: {rate}; loanable funds: {quantity}`,
              values: {
                rate: n.formatNumber(i.current.realInterestRate, {
                  maximumFractionDigits: 1,
                }),
                quantity: n.formatNumber(i.current.quantity, {
                  maximumFractionDigits: 1,
                }),
              },
            }),
          }),
        });
      }),
      (A = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = b(e),
          s = f(i);
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.loanableFunds.controls.description`,
            defaultMessage: `Adjust saving supply and borrowing demand to see how each shifts the equilibrium real interest rate and quantity of loanable funds.`,
          }),
          children: (0, S.jsx)(m, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.loanableFunds.controls.saving`,
                  defaultMessage: `Saving supply`,
                }),
                min: x.min,
                max: x.max,
                step: x.step,
                value: o.saving_change,
                ...s,
                onChange: (e) =>
                  n(
                    (t) => b({ ...t, saving_change: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.loanableFunds.controls.borrowing`,
                  defaultMessage: `Borrowing demand`,
                }),
                min: x.min,
                max: x.max,
                step: x.step,
                value: o.borrowing_change,
                ...s,
                onChange: (e) =>
                  n(
                    (t) => b({ ...t, borrowing_change: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = v(e),
          a = i.shiftedCurve !== `none`,
          o = [
            {
              from: { x: 0, y: i.current.realInterestRate },
              to: { x: i.current.quantity, y: i.current.realInterestRate },
              kind: `guide`,
              stroke: a ? T : E,
            },
            {
              from: { x: i.current.quantity, y: 0 },
              to: { x: i.current.quantity, y: i.current.realInterestRate },
              kind: `guide`,
              stroke: a ? T : E,
            },
          ],
          s = a
            ? [
                {
                  from: { x: 0, y: i.baseline.realInterestRate },
                  to: {
                    x: i.baseline.quantity,
                    y: i.baseline.realInterestRate,
                  },
                  kind: `guide`,
                  variant: `reference`,
                },
                {
                  from: { x: i.baseline.quantity, y: 0 },
                  to: {
                    x: i.baseline.quantity,
                    y: i.baseline.realInterestRate,
                  },
                  kind: `guide`,
                  variant: `reference`,
                },
              ]
            : [],
          c = [
            ...(a
              ? [
                  {
                    x: i.baseline.quantity,
                    y: i.baseline.realInterestRate,
                    variant: `reference`,
                    appearance: { fill: D },
                  },
                ]
              : []),
            {
              x: i.current.quantity,
              y: i.current.realInterestRate,
              appearance: { fill: a ? T : C },
            },
          ],
          l = n.formatMessage(
            {
              id: `learningBlock.loanableFunds.visualization.description`,
              defaultMessage: `Loanable-funds graph. Saving supply shifts by {saving}, and borrowing demand shifts by {borrowing}. The equilibrium real interest rate is {rate}, and the quantity of loanable funds is {quantity}.`,
            },
            {
              saving: n.formatNumber(i.supplyShift),
              borrowing: n.formatNumber(i.demandShift),
              rate: n.formatNumber(i.current.realInterestRate, {
                maximumFractionDigits: 1,
              }),
              quantity: n.formatNumber(i.current.quantity, {
                maximumFractionDigits: 1,
              }),
            },
          );
        return (0, S.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: O,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            ...(i.demandShift === 0
              ? []
              : [
                  {
                    id: `baseline-demand`,
                    kind: `line-segment`,
                    variant: `reference`,
                    from: { x: 8, y: y.demandIntercept - y.slope * 8 },
                    to: { x: 92, y: y.demandIntercept - y.slope * 92 },
                    stroke: C,
                  },
                ]),
            ...(i.supplyShift === 0
              ? []
              : [
                  {
                    id: `baseline-supply`,
                    kind: `line-segment`,
                    variant: `reference`,
                    from: { x: 8, y: y.supplyIntercept + y.slope * 8 },
                    to: { x: 92, y: y.supplyIntercept + y.slope * 92 },
                    stroke: w,
                  },
                ]),
            {
              id: `demand`,
              kind: `line-segment`,
              from: {
                x: 8,
                y: y.demandIntercept - y.slope * 8 + y.slope * i.demandShift,
              },
              to: {
                x: 92,
                y: y.demandIntercept - y.slope * 92 + y.slope * i.demandShift,
              },
              label: n.formatMessage({
                id: `learningBlock.loanableFunds.legend.demand`,
                defaultMessage: `Borrowing demand`,
              }),
              stroke: C,
            },
            {
              id: `supply`,
              kind: `line-segment`,
              from: {
                x: 8,
                y: y.supplyIntercept + y.slope * 8 - y.slope * i.supplyShift,
              },
              to: {
                x: 92,
                y: y.supplyIntercept + y.slope * 92 - y.slope * i.supplyShift,
              },
              label: n.formatMessage({
                id: `learningBlock.loanableFunds.legend.supply`,
                defaultMessage: `Saving supply`,
              }),
              stroke: w,
            },
          ],
          legend: !0,
          segments: [...s, ...o],
          points: c,
          ariaLabel: l,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.loanableFunds.axis.quantity`,
            defaultMessage: `Loanable funds`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.loanableFunds.axis.realInterestRate`,
            defaultMessage: `Real interest rate`,
          }),
        });
      }));
  }))();
}
M();
export {
  k as LoanableFundsCaption,
  A as LoanableFundsControls,
  j as LoanableFundsVisualization,
};
//# sourceMappingURL=visualization-37f4c7a120f9.js.map
