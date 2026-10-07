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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as y,
  i as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-353d6b580655.js";
var T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      y(),
      (T = i()),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-accent)`),
      (k = f([
        { value: 0, label: `A` },
        { value: 1, label: `B` },
      ])),
      (A = f([
        { value: 1, label: `1×` },
        { value: 2, label: `2×` },
        { value: 3, label: `3×` },
        { value: 4, label: `4×` },
      ])),
      (j = (e, t) => {
        switch (t) {
          case `zero`:
            return e.formatMessage({
              id: `learningBlock.initialRateExperiment.order.zero`,
              defaultMessage: `zero order`,
            });
          case `first`:
            return e.formatMessage({
              id: `learningBlock.initialRateExperiment.order.first`,
              defaultMessage: `first order`,
            });
          case `second`:
            return e.formatMessage({
              id: `learningBlock.initialRateExperiment.order.second`,
              defaultMessage: `second order`,
            });
        }
      }),
      (M = ({ values: e }) => {
        let n = r(),
          i = S(e),
          a = n.formatNumber(i.concentrationRatio),
          o = n.formatNumber(i.rateRatio);
        return (0, T.jsx)(u, {
          reserveLines: 2,
          children: (0, T.jsx)(c, {
            children: i.canInferOrder
              ? (0, T.jsx)(t, {
                  id: `learningBlock.initialRateExperiment.caption.order`,
                  defaultMessage: `{reactant} is {order}: {concentrationRatio}× concentration gives {rateRatio}× initial rate`,
                  values: {
                    reactant: i.variedReactant,
                    order: j(n, i.order),
                    concentrationRatio: a,
                    rateRatio: o,
                  },
                })
              : (0, T.jsx)(t, {
                  id: `learningBlock.initialRateExperiment.caption.inconclusive`,
                  defaultMessage: `Both runs start at 1×, so the order in {reactant} cannot be determined`,
                  values: { reactant: i.variedReactant },
                }),
          }),
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        let i = r(),
          o = C(e),
          s = k.map((e) => ({
            ...e,
            ariaLabel: i.formatMessage(
              {
                id: `learningBlock.initialRateExperiment.controls.reactantOption`,
                defaultMessage: `Vary reactant {reactant}`,
              },
              { reactant: e.label },
            ),
          })),
          c = A.map((e) => ({
            ...e,
            ariaLabel: i.formatMessage(
              {
                id: `learningBlock.initialRateExperiment.controls.factorOption`,
                defaultMessage: `{value} times the baseline starting concentration`,
              },
              { value: i.formatNumber(e.value) },
            ),
          }));
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.initialRateExperiment.controls.description`,
            defaultMessage: `Choose the reactant whose starting concentration changes, then choose its concentration factor. The other starting concentration and temperature stay fixed while the comparison trace and its initial tangent update.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.initialRateExperiment.controls.reactant`,
                  defaultMessage: `Reactant varied`,
                }),
                variable: i.formatMessage({
                  id: `learningBlock.initialRateExperiment.controls.vary`,
                  defaultMessage: `Vary`,
                }),
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: o.variedReactant === `A` ? 0 : 1,
                options: s,
                onChange: (e) =>
                  n(
                    { ...o, variedReactant: e === 0 ? `A` : `B` },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.initialRateExperiment.controls.multiplier`,
                  defaultMessage: `Starting-concentration factor`,
                }),
                variable: `[${o.variedReactant}]_0`,
                variableFormat: `katex`,
                min: w.min,
                max: w.max,
                step: w.step,
                value: o.concentrationMultiplier,
                options: c,
                onChange: (e) =>
                  n(
                    C({ ...o, concentrationMultiplier: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = S(e),
          o = n.formatNumber(a.concentrationRatio),
          s = n.formatNumber(a.rateRatio),
          c = {
            from: { x: 0, y: 0 },
            to: { x: a.tangentEndTime, y: a.comparisonRate * a.tangentEndTime },
            kind: `guide`,
            stroke: O,
            strokeWidth: i ? 3 : 2.4,
            strokeDasharray: i ? `5 2` : `6 3`,
            ...(i
              ? {}
              : {
                  label: `t = 0`,
                  labelStyle: `background_text`,
                  labelPlacement: `right`,
                  labelOffsetPx: 8,
                }),
          },
          l = i
            ? []
            : [
                {
                  id: `baseline-label`,
                  from: { x: 2.8, y: x(2.8, a.baselineRate) },
                  to: { x: 3.8, y: x(3.8, a.baselineRate) },
                  kind: `guide`,
                  stroke: `transparent`,
                  strokeWidth: 0,
                  label: `1 · 1× → 1×`,
                  labelStyle: `background_text`,
                  labelPlacement: `below`,
                  labelOffsetPx: 5,
                },
                {
                  id: `comparison-label`,
                  from: { x: 2.8, y: x(2.8, a.comparisonRate) },
                  to: { x: 3.8, y: x(3.8, a.comparisonRate) },
                  kind: `guide`,
                  stroke: `transparent`,
                  strokeWidth: 0,
                  label: `2 · ${o}× → ${s}×`,
                  labelStyle: `foreground_text`,
                  labelPlacement: `above`,
                  labelOffsetPx: 5,
                },
              ],
          u = i
            ? void 0
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: 5.38,
                  label: n.formatMessage(
                    {
                      id: `learningBlock.initialRateExperiment.graph.heldConstant`,
                      defaultMessage: `Product formed · [{reactant}]₀, T fixed`,
                    },
                    { reactant: a.heldReactant },
                  ),
                  labelStyle: `foreground_text`,
                  anchor: `left`,
                  line: `none`,
                  offsetPx: 4,
                },
              ],
          d = a.canInferOrder
            ? n.formatMessage(
                {
                  id: `learningBlock.initialRateExperiment.graph.ariaLabel`,
                  defaultMessage: `Product-formed versus time graph comparing two kinetic runs. Reactant {varied} changes from one to {concentrationRatio} times its baseline starting concentration while reactant {held} and temperature are fixed. The baseline initial rate is one and the comparison initial rate is {rateRatio}; the highlighted tangent at time zero shows the comparison rate. The inferred order in {varied} is {order}.`,
                },
                {
                  varied: a.variedReactant,
                  held: a.heldReactant,
                  concentrationRatio: o,
                  rateRatio: s,
                  order: j(n, a.order),
                },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.initialRateExperiment.graph.ariaLabel.inconclusive`,
                  defaultMessage: `Product-formed versus time graph comparing two identical kinetic runs. Reactant {varied} has the same starting concentration in both runs while reactant {held} and temperature are fixed. Both initial rates are one, so these runs cannot determine the order in {varied}.`,
                },
                { varied: a.variedReactant, held: a.heldReactant },
              );
        return (0, T.jsx)(g, {
          wideLayoutWidth: i ? void 0 : `44rem`,
          className: i ? void 0 : `w-full`,
          ...v(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: i ? 2.4 : 4, yMin: 0, yMax: 5.7 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `baseline`,
              kind: `polyline`,
              points: b(a.baselineRate),
              stroke: E,
              strokeWidth: i ? 3 : 2.4,
            },
            {
              id: `comparison`,
              kind: `polyline`,
              points: b(a.comparisonRate),
              stroke: D,
              strokeWidth: i ? 3.2 : 2.6,
            },
          ],
          segments: [c, ...l],
          annotations: u,
          ariaLabel: d,
          showCoordinateTooltip: !1,
          xAxisLabelAxisPosition: `middle`,
          xAxisLabelAxisSide: `above`,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.initialRateExperiment.graph.timeAxis`,
                defaultMessage: `Time`,
              }),
        });
      }));
  }))();
}
F();
export {
  M as InitialRateExperimentCaption,
  N as InitialRateExperimentControls,
  P as InitialRateExperimentVisualization,
};
//# sourceMappingURL=visualization-578f2f567bae.js.map
