import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as v, t as y, u as b } from "./notation-db130bf677b5.js";
import { i as x, r as S, t as C } from "./model-182295b28076.js";
var w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      n(),
      s(),
      m(),
      v(),
      d(),
      g(),
      x(),
      (w = i()),
      (T = `var(--text-primary)`),
      (E = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (D = t({
        priceLevel: {
          id: `learningBlock.lras.priceLevel`,
          defaultMessage: `Price level`,
        },
        capacityRaisesOutput: {
          id: `learningBlock.lras.capacityRaisesOutput`,
          defaultMessage: `Capacity increases {change}, so long-run aggregate supply ({notation}) shifts right and potential output rises to {output}`,
        },
        capacityLowersOutput: {
          id: `learningBlock.lras.capacityLowersOutput`,
          defaultMessage: `Capacity decreases {change}, so long-run aggregate supply ({notation}) shifts left and potential output falls to {output}`,
        },
        graphRight: {
          id: `learningBlock.lras.graphRight`,
          defaultMessage: `Long-run aggregate supply shifts right from LRAS zero to LRAS one, showing higher potential output.`,
        },
        graphLeft: {
          id: `learningBlock.lras.graphLeft`,
          defaultMessage: `Long-run aggregate supply shifts left from LRAS zero to LRAS one, showing lower potential output.`,
        },
        unchanged: {
          id: `learningBlock.lras.unchanged`,
          defaultMessage: `Capacity is unchanged, so potential output remains {output}.`,
        },
        capacityChange: {
          id: `learningBlock.lras.capacityChange`,
          defaultMessage: `Capacity change`,
        },
      })),
      (O = (e) =>
        e === `unchanged`
          ? D.unchanged
          : e === `right`
            ? D.capacityRaisesOutput
            : D.capacityLowersOutput),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = i.direction !== `unchanged`;
        return (0, w.jsx)(_, {
          presentationMode: t,
          viewport: E,
          xAxisLabel: b(n),
          yAxisLabel: n.formatMessage(D.priceLevel),
          showCoordinateTooltip: !1,
          ariaLabel: n.formatMessage(
            i.direction === `right`
              ? D.graphRight
              : i.direction === `left`
                ? D.graphLeft
                : D.unchanged,
            { output: n.formatNumber(i.shiftedPotentialOutput) },
          ),
          series: [
            ...(a
              ? [
                  {
                    id: `initial-lras`,
                    kind: `line-segment`,
                    from: { x: i.originalPotentialOutput, y: 0.6 },
                    to: { x: i.originalPotentialOutput, y: 9.3 },
                    variant: `reference`,
                    stroke: T,
                  },
                ]
              : []),
            {
              id: `current-lras`,
              kind: `line-segment`,
              from: { x: i.shiftedPotentialOutput, y: 0.6 },
              to: { x: i.shiftedPotentialOutput, y: 9.3 },
              stroke: T,
            },
          ],
          segments: a
            ? [
                {
                  id: `shift-arrow`,
                  from: { x: i.originalPotentialOutput, y: 8.1 },
                  to: { x: i.shiftedPotentialOutput, y: 8.1 },
                  kind: `shift`,
                  endMarker: `arrow`,
                  stroke: `var(--learning-block-accent)`,
                },
              ]
            : [],
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = S(e).safeValues,
          o = f(n);
        return (0, w.jsx)(l, {
          children: (0, w.jsx)(h, {
            inputs: [
              p(`capacity_change_percent`, C, i, t, {
                ...o,
                value: i.capacity_change_percent,
                variable: n.formatMessage(D.capacityChange),
                variableFormat: `text`,
                unit: `%`,
                ariaLabel: n.formatMessage(D.capacityChange),
                editType: a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              }),
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = S(e);
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(c, {
            children: t.formatMessage(O(n.direction), {
              change: t.formatNumber(
                Math.abs(n.safeValues.capacity_change_percent) / 100,
                { style: `percent` },
              ),
              output: t.formatNumber(n.shiftedPotentialOutput, {
                maximumFractionDigits: 1,
              }),
              notation: y.longRunAggregateSupply,
            }),
          }),
        });
      }));
  }))();
}
M();
export { j as LrasCaption, A as LrasControls, k as LrasVisualization };
//# sourceMappingURL=visualization-7f8a47b7ea69.js.map
