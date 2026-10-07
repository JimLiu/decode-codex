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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as g, t as _, u as v } from "./notation-db130bf677b5.js";
import { i as y, n as b, r as x, t as S } from "./model-c321168479ec.js";
var C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (s(),
      r(),
      c(),
      f(),
      g(),
      m(),
      x(),
      (C = a()),
      (w = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (T = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
        paddingUnits: 0,
        equalScale: !1,
      }),
      (E = t({
        increase: {
          id: `learningBlock.aggregateDemand.direction.increase`,
          defaultMessage: `increases`,
        },
        decrease: {
          id: `learningBlock.aggregateDemand.direction.decrease`,
          defaultMessage: `decreases`,
        },
        shiftsRight: {
          id: `learningBlock.aggregateDemand.direction.shiftsRight`,
          defaultMessage: `right`,
        },
        shiftsLeft: {
          id: `learningBlock.aggregateDemand.direction.shiftsLeft`,
          defaultMessage: `left`,
        },
      })),
      (D = (e) => (e === `left` ? E.shiftsLeft : E.shiftsRight)),
      (O = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = b(e);
        return n.shiftDirection === `none`
          ? (0, C.jsx)(d, {
              children: (0, C.jsx)(l, {
                content: t.formatMessage(
                  {
                    id: `learningBlock.aggregateDemand.caption.spendingUnchanged`,
                    defaultMessage: `Total spending is unchanged, so aggregate demand ({notation}) stays at its original position`,
                  },
                  { notation: _.aggregateDemand },
                ),
              }),
            })
          : (0, C.jsx)(d, {
              children: (0, C.jsx)(l, {
                content: t.formatMessage(
                  {
                    id: `learningBlock.aggregateDemand.caption.spendingShift`,
                    defaultMessage: `Total spending {change}, so aggregate demand ({notation}) shifts {direction}`,
                  },
                  {
                    change: t.formatMessage(
                      n.shiftDirection === `right` ? E.increase : E.decrease,
                    ),
                    direction: t.formatMessage(D(n.shiftDirection)),
                    notation: _.aggregateDemand,
                  },
                ),
              }),
            });
      }),
      (k = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = b(e),
          s = r.formatMessage({
            id: `learningBlock.aggregateDemand.control.change`,
            defaultMessage: `Change in spending`,
          }),
          c = r.formatMessage(
            {
              id: `learningBlock.aggregateDemand.control.changeValue`,
              defaultMessage: `{change, select, 0 {no change} other {{amount, number} spending change}}`,
            },
            {
              change: a.change_size === 0 ? `0` : `other`,
              amount: a.change_size,
            },
          );
        return (0, C.jsx)(u, {
          screenReaderContent: (0, C.jsx)(n, {
            id: `learningBlock.aggregateDemand.controls.shiftDescription`,
            defaultMessage: `Adjust the signed change in total spending to shift the aggregate-demand curve left or right.`,
          }),
          children: (0, C.jsx)(p, {
            inputs: [
              {
                variable: `Δ`,
                variableFormat: `katex`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: a.change_size,
                ariaLabel: s,
                ariaValueText: c,
                onChange: (e) =>
                  t(
                    y({ ...a, change_size: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = b(e),
          a = r.shiftDirection === `none`,
          o = [
            ...(a
              ? []
              : [
                  {
                    id: `original-ad`,
                    kind: `line-segment`,
                    from: r.originalCurve.from,
                    to: r.originalCurve.to,
                    variant: `reference`,
                    stroke: w,
                  },
                ]),
            {
              id: `shifted-ad`,
              kind: `line-segment`,
              from: r.shiftedCurve.from,
              to: r.shiftedCurve.to,
              stroke: w,
            },
          ],
          s = a
            ? []
            : [
                {
                  id: `shift-arrow`,
                  from: r.arrow.from,
                  to: r.arrow.to,
                  kind: `shift`,
                  stroke: w,
                  endMarker: `arrow`,
                },
              ],
          c =
            r.shiftDirection === `none`
              ? n.formatMessage({
                  id: `learningBlock.aggregateDemand.visual.noChange`,
                  defaultMessage: `Aggregate demand graph. The original and changed AD curves overlap because the selected spending change is zero.`,
                })
              : n.formatMessage(
                  {
                    id: `learningBlock.aggregateDemand.visual.spendingShift`,
                    defaultMessage: `Aggregate demand graph. A downward-sloping AD curve shifts {direction} when total spending changes.`,
                  },
                  { direction: n.formatMessage(D(r.shiftDirection)) },
                );
        return (0, C.jsx)(h, {
          presentationMode: t,
          viewport: T,
          series: o,
          segments: s,
          xAxisLabel: v(n),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.aggregateDemand.axis.priceLevel`,
            defaultMessage: `Price level`,
          }),
          showCoordinateTooltip: !1,
          ariaLabel: c,
        });
      }));
  }))();
}
j();
export {
  O as AggregateDemandCaption,
  k as AggregateDemandControls,
  A as AggregateDemandVisualization,
};
//# sourceMappingURL=visualization-26b29d4c7dec.js.map
