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
  n as C,
  o as w,
  r as T,
} from "./model-f7ade7ae434f.js";
var E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      p(),
      _(),
      d(),
      h(),
      x(),
      (E = i()),
      (D = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (O = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (k = `var(--text-primary)`),
      (A = `var(--text-tertiary)`),
      (j = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = w(e),
          s = f(i);
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.supplyShock.signedShiftDescription`,
            defaultMessage: `Adjust the signed supply shock to shift SRAS left or right while AD and LRAS stay fixed.`,
          }),
          children: (0, E.jsx)(m, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.supplyShock.supplyShiftLabel`,
                  defaultMessage: `Supply shock`,
                }),
                min: C.min,
                max: C.max,
                step: C.step,
                value: o.supply_shift,
                ...s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.supplyShock.supplyShiftAriaLabel`,
                  defaultMessage: `Signed supply shock`,
                }),
                onChange: (e) =>
                  n(
                    (t) => w({ ...t, supply_shift: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let { direction: n, shift: r } = T(e);
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(c, {
            children:
              n === `none`
                ? (0, E.jsx)(t, {
                    id: `learningBlock.supplyShock.unchangedCaption`,
                    defaultMessage: `With no supply shock, the price level and real {gdp} remain unchanged`,
                    values: { gdp: y.grossDomesticProduct },
                  })
                : n === `adverse`
                  ? (0, E.jsx)(t, {
                      id: `learningBlock.supplyShock.adverseCaption`,
                      defaultMessage: `A {size, number, ::.####################}-unit adverse shock shifts {sras} left: price level rises while real {gdp} falls.`,
                      values: {
                        size: Math.abs(r),
                        sras: y.shortRunAggregateSupply,
                        gdp: y.grossDomesticProduct,
                      },
                    })
                  : (0, E.jsx)(t, {
                      id: `learningBlock.supplyShock.favorableCaption`,
                      defaultMessage: `A {size, number, ::.####################}-unit favorable shock shifts {sras} right: price level falls while real {gdp} rises.`,
                      values: {
                        size: Math.abs(r),
                        sras: y.shortRunAggregateSupply,
                        gdp: y.grossDomesticProduct,
                      },
                    }),
          }),
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e),
          a = i.initialEquilibrium,
          o = i.newEquilibrium,
          s = i.direction !== `none`,
          c =
            i.direction === `adverse`
              ? n.formatMessage({
                  id: `learningBlock.supplyShock.priceRises`,
                  defaultMessage: `rises`,
                })
              : n.formatMessage({
                  id: `learningBlock.supplyShock.priceFalls`,
                  defaultMessage: `falls`,
                }),
          l =
            i.direction === `adverse`
              ? n.formatMessage({
                  id: `learningBlock.supplyShock.outputFalls`,
                  defaultMessage: `falls`,
                })
              : n.formatMessage({
                  id: `learningBlock.supplyShock.outputRises`,
                  defaultMessage: `rises`,
                }),
          u = s
            ? n.formatMessage(
                {
                  id: `learningBlock.supplyShock.visualizationAriaLabel`,
                  defaultMessage: `AD-AS graph with fixed aggregate demand and long-run aggregate supply. The short-run aggregate supply curve shifts {direction}; the price level {priceDirection} and real GDP {outputDirection}.`,
                },
                {
                  direction:
                    i.direction === `adverse`
                      ? n.formatMessage({
                          id: `learningBlock.supplyShock.left`,
                          defaultMessage: `left`,
                        })
                      : n.formatMessage({
                          id: `learningBlock.supplyShock.right`,
                          defaultMessage: `right`,
                        }),
                  priceDirection: c,
                  outputDirection: l,
                },
              )
            : n.formatMessage({
                id: `learningBlock.supplyShock.visualizationUnchanged`,
                defaultMessage: `AD-AS graph with no supply shock. Aggregate demand, short-run aggregate supply, long-run aggregate supply, and equilibrium remain unchanged.`,
              }),
          d = [
            ...(s
              ? [
                  {
                    from: { x: 0, y: a.y },
                    to: a,
                    kind: `guide`,
                    variant: `reference`,
                  },
                  {
                    from: { x: a.x, y: 0 },
                    to: a,
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]
              : []),
            { from: { x: 0, y: o.y }, to: o, kind: `guide`, stroke: O },
            { from: { x: o.x, y: 0 }, to: o, kind: `guide`, stroke: O },
          ],
          f = [
            ...(s
              ? [
                  {
                    x: a.x,
                    y: a.y,
                    variant: `reference`,
                    appearance: { fill: A },
                  },
                ]
              : []),
            { x: o.x, y: o.y, appearance: { fill: O } },
          ];
        return (0, E.jsx)(g, {
          presentationMode: t,
          viewport: j,
          series: [
            {
              id: `aggregate-demand`,
              kind: `line-segment`,
              from: { x: 12, y: 92 },
              to: { x: 88, y: 16 },
              label: v(n, `aggregateDemand`),
              stroke: D,
            },
            ...(s
              ? [
                  {
                    id: `initial-sras`,
                    kind: `line-segment`,
                    ...S(),
                    variant: `reference`,
                    stroke: O,
                  },
                ]
              : []),
            {
              id: `shifted-sras`,
              kind: `line-segment`,
              ...S(i.shift),
              label: v(n, `shortRunAggregateSupply`),
              stroke: O,
            },
            {
              id: `lras`,
              kind: `line-segment`,
              from: { x: 52, y: 8 },
              to: { x: 52, y: 92 },
              label: v(n, `longRunAggregateSupply`),
              variant: `secondary`,
              stroke: k,
            },
          ],
          legend: !0,
          segments: d,
          points: f,
          ariaLabel: u,
          showCoordinateTooltip: !1,
          xAxisLabel: b(n),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.supplyShock.priceLevelAxis`,
            defaultMessage: `Price level`,
          }),
        });
      }));
  }))();
}
F();
export {
  N as SupplyShockCaption,
  M as SupplyShockControls,
  P as SupplyShockVisualization,
};
//# sourceMappingURL=visualization-c7d83a10b551.js.map
