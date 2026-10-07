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
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as v, i as y, t as b, u as x } from "./notation-db130bf677b5.js";
import {
  a as S,
  c as C,
  i as w,
  n as T,
  o as E,
  r as D,
  s as O,
} from "./model-c4006dd24cb3.js";
var k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (s(),
      r(),
      c(),
      m(),
      v(),
      f(),
      g(),
      E(),
      (k = a()),
      (A = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (j = `color-mix(in srgb, var(--learning-block-color-companion) 84%, var(--text-primary))`),
      (M = `var(--text-primary)`),
      (N = `var(--text-tertiary)`),
      (P = `var(--red-500)`),
      (F = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (I = t({
        demandShiftControl: {
          id: `learningBlock.demandShock.controls.demandShift`,
          defaultMessage: `Demand shift`,
        },
        inflationaryGapCaption: {
          id: `learningBlock.demandShock.caption.inflationaryGap`,
          defaultMessage: `{ad} shifts right; actual output {actual} exceeds potential output {potential}, creating an inflationary gap of {gap}`,
        },
        recessionaryGapCaption: {
          id: `learningBlock.demandShock.caption.recessionaryGap`,
          defaultMessage: `{ad} shifts left; actual output {actual} falls below potential output {potential}, creating a recessionary gap of {gap}`,
        },
        fullEmploymentCaption: {
          id: `learningBlock.demandShock.caption.fullEmployment`,
          defaultMessage: `Actual output equals potential output {potential}; there is no output gap`,
        },
        signedShiftDescription: {
          id: `learningBlock.demandShock.controls.signedShiftDescription`,
          defaultMessage: `Adjust the signed demand shock to shift aggregate demand left or right while short-run and long-run aggregate supply stay fixed.`,
        },
        yAxis: {
          id: `learningBlock.demandShock.axis.priceLevel`,
          defaultMessage: `Price level`,
        },
        outputGapLabel: {
          id: `learningBlock.demandShock.legend.outputGap`,
          defaultMessage: `Output gap`,
        },
        visualizationInflationaryGap: {
          id: `learningBlock.demandShock.visualization.inflationaryGap`,
          defaultMessage: `AD-AS graph for a positive demand shock. Aggregate demand shifts right while short-run and long-run aggregate supply stay fixed. Actual output {actual} exceeds potential output {potential}, creating an inflationary gap of {gap}.`,
        },
        visualizationRecessionaryGap: {
          id: `learningBlock.demandShock.visualization.recessionaryGap`,
          defaultMessage: `AD-AS graph for a negative demand shock. Aggregate demand shifts left while short-run and long-run aggregate supply stay fixed. Actual output {actual} falls below potential output {potential}, creating a recessionary gap of {gap}.`,
        },
        visualizationFullEmployment: {
          id: `learningBlock.demandShock.visualization.fullEmployment`,
          defaultMessage: `AD-AS graph with no demand shock. Actual output equals potential output {potential}; there is no recessionary or inflationary gap.`,
        },
      })),
      (L = ({ values: e }) => {
        let t = i(),
          r = O(e);
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(l, {
            content: (0, k.jsx)(n, {
              ...(r.gapType === `inflationary`
                ? I.inflationaryGapCaption
                : r.gapType === `recessionary`
                  ? I.recessionaryGapCaption
                  : I.fullEmploymentCaption),
              values: {
                ad: b.aggregateDemand,
                actual: t.formatNumber(r.newEquilibrium.x, {
                  maximumFractionDigits: 1,
                }),
                potential: t.formatNumber(r.potentialOutput, {
                  maximumFractionDigits: 1,
                }),
                gap: t.formatNumber(Math.abs(r.outputGap), {
                  maximumFractionDigits: 1,
                }),
              },
            }),
          }),
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          s = p(r);
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(n, { ...I.signedShiftDescription }),
          children: (0, k.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage(I.demandShiftControl),
                min: T.min,
                max: T.max,
                step: T.step,
                value: a.demand_shift,
                ...s,
                ariaLabel: r.formatMessage(I.demandShiftControl),
                onChange: (e) =>
                  t(
                    (t) => C({ ...t, demand_shift: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = O(e),
          a = D,
          o = r.initialEquilibrium,
          s = r.newEquilibrium,
          c = r.direction !== `none`,
          l = [
            ...(c
              ? [
                  {
                    x: o.x,
                    y: o.y,
                    variant: `reference`,
                    appearance: { fill: N },
                  },
                ]
              : []),
            { x: s.x, y: s.y, appearance: { fill: A } },
          ],
          u = [
            ...(c
              ? [
                  {
                    id: `p0`,
                    from: { x: 0, y: o.y },
                    to: { x: o.x, y: o.y },
                    kind: `guide`,
                    variant: `reference`,
                  },
                  {
                    id: `y0`,
                    from: { x: o.x, y: 0 },
                    to: { x: o.x, y: o.y },
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]
              : []),
            {
              id: `p1`,
              from: { x: 0, y: s.y },
              to: { x: s.x, y: s.y },
              kind: `guide`,
              stroke: A,
            },
            {
              id: `y1`,
              from: { x: s.x, y: 0 },
              to: { x: s.x, y: s.y },
              kind: `guide`,
              stroke: A,
            },
            ...(c
              ? [
                  {
                    id: `output-gap`,
                    from: { x: r.potentialOutput, y: 17 },
                    to: { x: s.x, y: 17 },
                    kind: `measurement`,
                    stroke: P,
                  },
                ]
              : []),
          ];
        return (0, k.jsx)(_, {
          presentationMode: t,
          ariaLabel: n.formatMessage(
            r.gapType === `inflationary`
              ? I.visualizationInflationaryGap
              : r.gapType === `recessionary`
                ? I.visualizationRecessionaryGap
                : I.visualizationFullEmployment,
            {
              actual: n.formatNumber(s.x, { maximumFractionDigits: 1 }),
              potential: n.formatNumber(r.potentialOutput, {
                maximumFractionDigits: 1,
              }),
              gap: n.formatNumber(Math.abs(r.outputGap), {
                maximumFractionDigits: 1,
              }),
            },
          ),
          viewport: F,
          xAxisLabel: x(n),
          yAxisLabel: n.formatMessage(I.yAxis),
          series: [
            ...(c
              ? [
                  {
                    id: `initial-ad`,
                    kind: `line-segment`,
                    ...w(),
                    variant: `reference`,
                    stroke: A,
                  },
                ]
              : []),
            {
              id: `shifted-ad`,
              kind: `line-segment`,
              ...w(r.demandShift),
              label: y(n, `aggregateDemand`),
              stroke: A,
            },
            {
              id: `sras`,
              kind: `line-segment`,
              from: { x: a.curveXMin, y: S(a.curveXMin) },
              to: { x: a.curveXMax, y: S(a.curveXMax) },
              label: y(n, `shortRunAggregateSupply`),
              stroke: j,
            },
            {
              id: `lras`,
              kind: `line-segment`,
              from: { x: a.lrasX, y: 5 },
              to: { x: a.lrasX, y: 95 },
              label: y(n, `longRunAggregateSupply`),
              variant: `secondary`,
              stroke: M,
            },
          ],
          legend: !0,
          legendAreas: [
            {
              label: n.formatMessage(I.outputGapLabel),
              stroke: P,
              fill: P,
              active: c,
            },
          ],
          polygons: c
            ? [
                {
                  kind: `highlight`,
                  points: [
                    { x: r.potentialOutput, y: 14 },
                    { x: s.x, y: 14 },
                    { x: s.x, y: 20 },
                    { x: r.potentialOutput, y: 20 },
                  ],
                  fill: P,
                },
              ]
            : [],
          segments: u,
          points: l,
          showCoordinateTooltip: !1,
        });
      }));
  }))();
}
B();
export {
  L as DemandShockCaption,
  R as DemandShockControls,
  z as DemandShockVisualization,
};
//# sourceMappingURL=visualization-62332e080bc2.js.map
