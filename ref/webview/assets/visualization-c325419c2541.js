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
import { d as _, i as v, t as y, u as b } from "./notation-db130bf677b5.js";
import {
  a as x,
  i as S,
  o as C,
  r as w,
  s as T,
  t as E,
} from "./model-e92d364c8275.js";
var D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (o(),
      n(),
      s(),
      p(),
      _(),
      d(),
      h(),
      C(),
      (D = i()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--text-tertiary)`),
      (A = `var(--learning-block-color-companion)`),
      (j = `var(--text-primary)`),
      (M = `var(--learning-block-accent)`),
      (N = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 1, useGrouping: !1 })),
      (P = (e, t) => {
        switch (t) {
          case `recessionary`:
            return e.formatMessage({
              id: `learningBlock.fiscalPolicy.gap.recessionary`,
              defaultMessage: `recessionary gap`,
            });
          case `inflationary`:
            return e.formatMessage({
              id: `learningBlock.fiscalPolicy.gap.inflationary`,
              defaultMessage: `inflationary gap`,
            });
          case `none`:
            return e.formatMessage({
              id: `learningBlock.fiscalPolicy.gap.none`,
              defaultMessage: `no output gap`,
            });
        }
      }),
      (F = ({ values: e }) => {
        let n = r(),
          i = x(e),
          a = P(n, i.gapType);
        return (0, D.jsx)(u, {
          children: (0, D.jsx)(c, {
            children:
              i.policy_size === 0
                ? (0, D.jsx)(t, {
                    id: `learningBlock.fiscalPolicy.caption.zero`,
                    defaultMessage: `At zero policy size, {notation} stays unchanged and the recessionary gap remains`,
                    values: { notation: y.aggregateDemand },
                  })
                : i.isExpansionary
                  ? (0, D.jsx)(t, {
                      id: `learningBlock.fiscalPolicy.caption.expansionaryShift`,
                      defaultMessage: `Expansionary fiscal policy shifts {notation} right; the new equilibrium has {gap}`,
                      values: { gap: a, notation: y.aggregateDemand },
                    })
                  : (0, D.jsx)(t, {
                      id: `learningBlock.fiscalPolicy.caption.contractionaryShift`,
                      defaultMessage: `Contractionary fiscal policy shifts {notation} left; the new equilibrium has {gap}`,
                      values: { gap: a, notation: y.aggregateDemand },
                    }),
          }),
        });
      }),
      (I = ({ values: e, setValues: n }) => {
        let i = r(),
          o = T(e),
          s = f(i);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.fiscalPolicy.controls.signedPolicyDescription`,
            defaultMessage: `Adjust fiscal policy from contractionary to expansionary. Aggregate demand, equilibrium, and the output gap update while short-run and long-run aggregate supply stay fixed.`,
          }),
          children: (0, D.jsx)(m, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.fiscalPolicy.controls.signedPolicy`,
                  defaultMessage: `Fiscal policy`,
                }),
                min: w.min,
                max: w.max,
                step: w.step,
                value: o.policy_size,
                ...s,
                onChange: (e) =>
                  n(
                    T({ ...o, policy_size: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = x(e),
          a = t === `thumbnail`,
          o = Math.abs(i.signedShift) > 0.01,
          s = P(n, i.gapType),
          c = o
            ? n.formatMessage(
                {
                  id: `learningBlock.fiscalPolicy.visualization.signedPolicy`,
                  defaultMessage: `AD-AS graph. Fiscal policy shifts aggregate demand {direction} by {size}. Original real output is {originalOutput}; new real output is {output}; potential output is {potential}. The new equilibrium has {gap}. SRAS and LRAS stay fixed.`,
                },
                {
                  direction: i.isExpansionary
                    ? n.formatMessage({
                        id: `learningBlock.fiscalPolicy.aria.right`,
                        defaultMessage: `right`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.fiscalPolicy.aria.left`,
                        defaultMessage: `left`,
                      }),
                  size: N(n, Math.abs(i.policy_size)),
                  originalOutput: N(n, i.originalOutput),
                  output: N(n, i.output),
                  potential: N(n, 65),
                  gap: s,
                },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.fiscalPolicy.visualization.unchanged`,
                  defaultMessage: `AD-AS graph with no fiscal-policy change. Real output is {output}, potential output is {potential}, and the equilibrium has {gap}. SRAS and LRAS stay fixed.`,
                },
                { output: N(n, i.output), potential: N(n, 65), gap: s },
              ),
          l = (e) => ({ x: 28, y: e + -28 }),
          u = (e) => ({ x: 92, y: e + -92 }),
          d = { x: 10, y: 14 + S * 10 },
          f = { x: 95, y: 14 + S * 95 };
        return (0, D.jsx)(g, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: E.min, xMax: E.max, yMin: E.min, yMax: E.max },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `sras`,
              kind: `line-segment`,
              from: d,
              to: f,
              label: v(n, `shortRunAggregateSupply`),
              stroke: A,
            },
            {
              id: `lras`,
              kind: `line-segment`,
              variant: `secondary`,
              from: { x: 65, y: 8 },
              to: { x: 65, y: 96 },
              label: v(n, `longRunAggregateSupply`),
              stroke: j,
            },
            ...(o
              ? [
                  {
                    id: `ad-baseline`,
                    kind: `line-segment`,
                    variant: `reference`,
                    from: l(102),
                    to: u(102),
                    stroke: O,
                  },
                ]
              : []),
            {
              id: `ad-current`,
              kind: `line-segment`,
              from: l(i.shiftedAdIntercept),
              to: u(i.shiftedAdIntercept),
              label: v(n, `aggregateDemand`),
              stroke: O,
            },
          ],
          points: [
            ...(o
              ? [
                  {
                    x: i.originalOutput,
                    y: i.originalPriceLevel,
                    variant: `reference`,
                    appearance: { fill: k },
                  },
                ]
              : []),
            { x: i.output, y: i.priceLevel, appearance: { fill: O } },
          ],
          segments: a
            ? []
            : [
                ...(o
                  ? [
                      {
                        from: { x: i.originalOutput, y: 0 },
                        to: { x: i.originalOutput, y: i.originalPriceLevel },
                        kind: `guide`,
                        variant: `reference`,
                      },
                    ]
                  : []),
                {
                  from: { x: i.output, y: 0 },
                  to: { x: i.output, y: i.priceLevel },
                  kind: `guide`,
                  stroke: O,
                },
                {
                  from: { x: 0, y: i.priceLevel },
                  to: { x: i.output, y: i.priceLevel },
                  kind: `guide`,
                  stroke: O,
                },
                ...(i.gapType === `none`
                  ? []
                  : [
                      {
                        from: { x: Math.min(i.output, 65), y: 12 },
                        to: { x: Math.max(i.output, 65), y: 12 },
                        kind: `measurement`,
                        stroke: M,
                      },
                    ]),
              ],
          legend: !0,
          ariaLabel: c,
          showCoordinateTooltip: !1,
          xAxisLabel: a ? void 0 : b(n),
          yAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.fiscalPolicy.axis.priceLevel`,
                defaultMessage: `Price level`,
              }),
        });
      }));
  }))();
}
R();
export {
  F as FiscalPolicyCaption,
  I as FiscalPolicyControls,
  L as FiscalPolicyVisualization,
};
//# sourceMappingURL=visualization-c325419c2541.js.map
