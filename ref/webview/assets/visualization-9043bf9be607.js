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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as h, r as g, t as _ } from "./model-fa57376c055c.js";
var v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      (v = i()),
      (y = `var(--learning-block-color-primary)`),
      (b = `var(--learning-block-accent)`),
      (x = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = h(e.quantity),
          a = i.totals.map((e, t) => ({ x: t, y: e })),
          o = a.slice(0, i.quantity + 1),
          s = a[i.quantity],
          c = _.map((e, t) => {
            let n = t + 1,
              r = n === i.quantity;
            return {
              kind: `highlight`,
              points: [
                { x: n - 0.36, y: 0 },
                { x: n + 0.36, y: 0 },
                { x: n + 0.36, y: e },
                { x: n - 0.36, y: e },
              ],
              fill: r ? b : y,
            };
          }),
          l = n.formatMessage(
            {
              id: `learningBlock.diminishingMarginalUtility.totalPointLabelWithAbbreviation`,
              defaultMessage: `{abbreviation} {total, number}`,
            },
            { abbreviation: `TU`, total: i.totalUtility },
          );
        return (0, v.jsx)(m, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 9.5, yMin: -10, yMax: 100 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          polygons: c,
          series: [
            { kind: `polyline`, points: a, stroke: y, variant: `reference` },
            {
              kind: `polyline`,
              points: o,
              stroke: y,
              label: n.formatMessage(
                {
                  id: `learningBlock.diminishingMarginalUtility.legend.total`,
                  defaultMessage: `Total utility ({abbreviation})`,
                },
                { abbreviation: `TU` },
              ),
            },
          ],
          segments:
            i.quantity === 0
              ? []
              : [
                  {
                    from: { x: i.quantity, y: 0 },
                    to: s,
                    kind: `guide`,
                    stroke: b,
                  },
                ],
          points: [
            {
              ...s,
              label: l,
              labelPosition:
                i.quantity === 0 ? `right` : i.quantity >= 7 ? `left` : `above`,
              labelStyle: `active_pill`,
              active: !0,
              appearance: { fill: b },
            },
          ],
          legend: !0,
          legendAreas: [
            {
              label: n.formatMessage(
                {
                  id: `learningBlock.diminishingMarginalUtility.legend.marginal`,
                  defaultMessage: `Marginal utility ({abbreviation})`,
                },
                { abbreviation: `MU` },
              ),
              stroke: y,
              fill: y,
            },
          ],
          xAxisLabel: n.formatMessage({
            id: `learningBlock.diminishingMarginalUtility.quantityAxis`,
            defaultMessage: `Units consumed`,
          }),
          xAxisLabelPlacement: `frame`,
          yAxisLabel: n.formatMessage({
            id: `learningBlock.diminishingMarginalUtility.utilityAxis`,
            defaultMessage: `Utility`,
          }),
          showCoordinateTooltip: !1,
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.diminishingMarginalUtility.combinedGraphAria`,
              defaultMessage: `Marginal and total utility graph. {quantity, plural, =0 {No units are selected} one {Unit 1 contributes {marginal, number} utility} other {Unit {quantity, number} contributes {marginal, number} utility}}; total utility is {total, number}. Marginal utility falls with each unit, while total utility rises more slowly, levels off, and eventually falls.`,
            },
            {
              quantity: i.quantity,
              marginal: i.marginalUtility,
              total: i.totalUtility,
            },
          ),
        });
      }),
      (S = ({ values: e, setValues: n }) => {
        let i = r(),
          o = h(e.quantity);
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.diminishingMarginalUtility.instructions`,
            defaultMessage: `Select a number of identical units to compare the latest unit's marginal utility with the accumulated total.`,
          }),
          children: (0, v.jsx)(f, {
            inputs: [
              {
                min: 0,
                max: _.length,
                step: 1,
                value: o.quantity,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.diminishingMarginalUtility.quantityControl`,
                  defaultMessage: `Units consumed`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.diminishingMarginalUtility.quantityValue`,
                    defaultMessage: `{quantity, plural, =0 {No units consumed} one {1 unit consumed; marginal utility {marginal, number}} other {# units consumed; marginal utility {marginal, number}}}; total utility {total, number}`,
                  },
                  {
                    quantity: o.quantity,
                    marginal: o.marginalUtility,
                    total: o.totalUtility,
                  },
                ),
                onChange: (t) =>
                  n(
                    { ...e, quantity: h(t).quantity },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (C = ({ values: e }) => {
        let n = h(e.quantity);
        return (0, v.jsx)(u, {
          children: (0, v.jsx)(c, {
            children:
              n.quantity === 0
                ? (0, v.jsx)(t, {
                    id: `learningBlock.diminishingMarginalUtility.emptyCaption`,
                    defaultMessage: `No units yet · dotted paths show what later units could add`,
                  })
                : n.marginalUtility > 0
                  ? (0, v.jsx)(t, {
                      id: `learningBlock.diminishingMarginalUtility.positiveCaption`,
                      defaultMessage: `Positive marginal utility · total utility rises more slowly`,
                    })
                  : n.marginalUtility === 0
                    ? (0, v.jsx)(t, {
                        id: `learningBlock.diminishingMarginalUtility.zeroCaption`,
                        defaultMessage: `Zero marginal utility · total utility stays at its maximum`,
                      })
                    : (0, v.jsx)(t, {
                        id: `learningBlock.diminishingMarginalUtility.negativeCaption`,
                        defaultMessage: `Negative marginal utility · total utility falls below its maximum`,
                      }),
          }),
        });
      }));
  }))();
}
w();
export { C as Caption, S as Controls, x as Visualization };
//# sourceMappingURL=visualization-9043bf9be607.js.map
