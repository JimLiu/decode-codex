import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, r as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, t as y } from "./type-62bcf9304582.js";
var b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (y(),
      (b = { ...v.parameters.common_change, step: 0.01 }),
      (x = { ...v.parameters.treatment_effect, step: 0.01 }),
      (S = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return Math.min(t.max, Math.max(t.min, n));
      }),
      (C = (e) => ({
        treated_pre_outcome: S(
          e.treated_pre_outcome,
          v.parameters.treated_pre_outcome,
        ),
        control_pre_outcome: S(
          e.control_pre_outcome,
          v.parameters.control_pre_outcome,
        ),
        common_change: S(e.common_change, b),
        treatment_effect: S(e.treatment_effect, x),
      })),
      (w = (e, t) => (e === 0 ? 0 : Number(e.toPrecision(t)))),
      (T = (e, t = 6) => {
        let n = w(e.treated_post_outcome, t),
          r = w(e.treated_pre_outcome, t),
          i = w(e.control_post_outcome, t),
          a = w(e.control_pre_outcome, t),
          o = w(e.did_effect, t);
        return Math.abs(n - r - (i - a) - o) < 10 ** -t;
      }),
      (E = (e) => {
        let t = C(e),
          n = t.control_pre_outcome + t.common_change,
          r = t.treated_pre_outcome + t.common_change,
          i = r + t.treatment_effect,
          a = i - t.treated_pre_outcome,
          o = n - t.control_pre_outcome;
        return {
          ...t,
          treated_post_outcome: i,
          control_post_outcome: n,
          treated_counterfactual_post: r,
          treated_change: a,
          control_change: o,
          did_effect: a - o,
        };
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (n(),
      a(),
      f(),
      l(),
      m(),
      g(),
      D(),
      (O = i()),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-companion)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--text-secondary)`),
      (N = -20),
      (P = 120),
      (F = 6),
      (I = {
        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        stroke: `transparent`,
        text: k,
        divider: k,
      }),
      (L = {
        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        stroke: `transparent`,
        text: A,
        divider: A,
      }),
      (R = {
        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        stroke: `transparent`,
        text: `var(--text-secondary)`,
        divider: `var(--text-secondary)`,
      }),
      (z = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumSignificantDigits: F,
          useGrouping: !1,
        })),
      (B = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumSignificantDigits: F,
          signDisplay: `exceptZero`,
          useGrouping: !1,
        })),
      (V = ({ values: e }) => {
        let n = r(),
          i = E(e),
          a = T(i, F) ? `=` : `\\approx`,
          s =
            i.did_effect > 0
              ? n.formatMessage({
                  id: `learningBlock.differenceInDifferences.positiveEffect`,
                  defaultMessage: `positive`,
                })
              : i.did_effect < 0
                ? n.formatMessage({
                    id: `learningBlock.differenceInDifferences.negativeEffect`,
                    defaultMessage: `negative`,
                  })
                : n.formatMessage({
                    id: `learningBlock.differenceInDifferences.zeroEffect`,
                    defaultMessage: `zero`,
                  });
        return (0, O.jsxs)(c, {
          children: [
            (0, O.jsx)(o, {
              format: `katex`,
              content: `\\widehat{\\tau}_{DiD}=(${z(n, i.treated_post_outcome)}-${z(n, i.treated_pre_outcome)})-(${z(n, i.control_post_outcome)}-${z(n, i.control_pre_outcome)})${a}${B(n, i.did_effect)}`,
            }),
            (0, O.jsx)(o, {
              children: (0, O.jsx)(t, {
                id: `learningBlock.differenceInDifferences.effectSummary`,
                defaultMessage: `Assuming parallel trends, the {direction} post-period gap is the estimated effect`,
                values: { direction: s },
              }),
            }),
          ],
        });
      }),
      (H = ({ values: e, setValues: n }) => {
        let i = r(),
          a = C(e),
          o = u(i),
          c = i.formatMessage({
            id: `learningBlock.differenceInDifferences.effectControl`,
            defaultMessage: `Treatment effect`,
          }),
          l = i.formatMessage({
            id: `learningBlock.differenceInDifferences.trendControl`,
            defaultMessage: `Common trend`,
          });
        return (0, O.jsx)(s, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.differenceInDifferences.controlsDescription`,
            defaultMessage: `Adjust the treatment effect to move the observed treated post outcome away from its counterfactual. Adjust the common trend to move the control outcome and the treated counterfactual together.`,
          }),
          children: (0, O.jsx)(p, {
            inputs: [
              d(`treatment_effect`, x, a, n, {
                variable: c,
                ariaLabel: c,
                ...o,
              }),
              d(`common_change`, b, a, n, { variable: l, ariaLabel: l, ...o }),
            ],
          }),
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = E(e),
          a = t === `thumbnail`,
          o = n.formatMessage({
            id: `learningBlock.differenceInDifferences.treatedLegend`,
            defaultMessage: `Treated`,
          }),
          s = n.formatMessage({
            id: `learningBlock.differenceInDifferences.controlLegend`,
            defaultMessage: `Control`,
          }),
          c = n.formatMessage({
            id: `learningBlock.differenceInDifferences.intervention`,
            defaultMessage: `Intervention`,
          }),
          l = n.formatMessage({
            id: `learningBlock.differenceInDifferences.pre`,
            defaultMessage: `Pre`,
          }),
          u = n.formatMessage({
            id: `learningBlock.differenceInDifferences.post`,
            defaultMessage: `Post`,
          }),
          d = n.formatMessage({
            id: `learningBlock.differenceInDifferences.outcomeAxis`,
            defaultMessage: `Outcome`,
          }),
          f = n.formatMessage({
            id: `learningBlock.differenceInDifferences.counterfactual`,
            defaultMessage: `No-treatment path`,
          }),
          p = n.formatMessage({
            id: `learningBlock.differenceInDifferences.didGap`,
            defaultMessage: `DiD`,
          }),
          m = [
            i.treated_pre_outcome,
            i.control_pre_outcome,
            i.treated_post_outcome,
            i.control_post_outcome,
            i.treated_counterfactual_post,
          ],
          g = Math.min(...m),
          v = Math.max(...m),
          y = (g + v) / 2,
          b = Math.max(25, (v - g) / 2 + 8),
          x = [
            {
              x: 0,
              y: i.treated_pre_outcome,
              label: o,
              labelPosition: `above`,
              labelStyle: `background_text`,
              labelPillColorOverride: I,
              appearance: { fill: k, stroke: k, radius: 3.6 },
            },
            {
              x: 1,
              y: i.treated_post_outcome,
              appearance: {
                fill: k,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: 4.3,
              },
            },
            {
              x: 0,
              y: i.control_pre_outcome,
              label: s,
              labelPosition: `below`,
              labelStyle: `background_text`,
              labelPillColorOverride: L,
              appearance: { fill: A, stroke: A, radius: 3.6 },
            },
            {
              x: 1,
              y: i.control_post_outcome,
              appearance: { fill: A, stroke: A, radius: 3.6 },
            },
            {
              x: 1,
              y: i.treated_counterfactual_post,
              appearance: {
                fill: `var(--bg-primary)`,
                stroke: k,
                strokeWidth: 1.6,
                radius: a ? 3 : 3.8,
              },
            },
            ...(a
              ? []
              : [
                  {
                    x: 0.03,
                    y: 98,
                    label: d,
                    labelPosition: `right`,
                    labelStyle: `background_text`,
                    labelPillColorOverride: R,
                    appearance: {
                      fill: `transparent`,
                      stroke: `transparent`,
                      strokeWidth: 0,
                      radius: 0,
                    },
                  },
                  {
                    x: 0.56,
                    y:
                      i.treated_pre_outcome +
                      0.56 * i.common_change +
                      (i.did_effect >= 0 ? 20 : 0),
                    label: f,
                    labelPosition: i.did_effect >= 0 ? `below` : `above`,
                    labelStyle: `background_text`,
                    labelPillColorOverride: I,
                    appearance: {
                      fill: `transparent`,
                      stroke: `transparent`,
                      strokeWidth: 0,
                      radius: 0,
                    },
                  },
                ]),
          ],
          S = a
            ? [
                {
                  from: { x: 1.08, y: i.treated_counterfactual_post },
                  to: { x: 1.08, y: i.treated_post_outcome },
                  kind: `measurement`,
                  stroke: j,
                  strokeWidth: 2.2,
                },
              ]
            : [
                {
                  from: { x: 0.5, y: -16 },
                  to: { x: 0.5, y: 116 },
                  kind: `guide`,
                  stroke: M,
                  strokeWidth: 1,
                  strokeDasharray: `4 4`,
                },
                {
                  from: { x: 1.06, y: i.treated_counterfactual_post },
                  to: { x: 1.06, y: i.treated_post_outcome },
                  kind: `measurement`,
                  stroke: j,
                  strokeWidth: 2,
                  label: p,
                  labelPlacement: `right`,
                  labelOffsetPx: 5,
                },
                {
                  from: { x: 0, y: -6 },
                  to: { x: 0, y: -6 },
                  kind: `guide`,
                  stroke: `transparent`,
                  strokeWidth: 0,
                  label: l,
                  labelPlacement: `below`,
                  labelOffsetPx: 4,
                },
                {
                  from: { x: 1, y: -6 },
                  to: { x: 1, y: -6 },
                  kind: `guide`,
                  stroke: `transparent`,
                  strokeWidth: 0,
                  label: u,
                  labelPlacement: `below`,
                  labelOffsetPx: 4,
                },
              ],
          C = n.formatMessage(
            {
              id: `learningBlock.differenceInDifferences.visualizationDescription`,
              defaultMessage: `Difference-in-differences chart. Treated outcome changes from {treatedPre} before to {treatedPost} after the intervention, a change of {treatedChange}. Control changes from {controlPre} to {controlPost}, a change of {controlChange}. Assuming parallel trends, the treated no-treatment counterfactual is {counterfactual}, so the signed estimated effect is {effect}.`,
            },
            {
              treatedPre: z(n, i.treated_pre_outcome),
              treatedPost: z(n, i.treated_post_outcome),
              treatedChange: B(n, i.treated_change),
              controlPre: z(n, i.control_pre_outcome),
              controlPost: z(n, i.control_post_outcome),
              controlChange: B(n, i.control_change),
              counterfactual: z(n, i.treated_counterfactual_post),
              effect: B(n, i.did_effect),
            },
          );
        return (0, O.jsx)(h, {
          ..._(t),
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: a ? -0.08 : -0.13,
              xMax: a ? 1.16 : 1.25,
              yMin: a ? y - b : N,
              yMax: a ? y + b : P,
            },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `treated-observed`,
              kind: `line-segment`,
              from: { x: 0, y: i.treated_pre_outcome },
              to: { x: 1, y: i.treated_post_outcome },
              stroke: k,
              strokeWidth: a ? 4 : 2.6,
            },
            {
              id: `control-observed`,
              kind: `line-segment`,
              from: { x: 0, y: i.control_pre_outcome },
              to: { x: 1, y: i.control_post_outcome },
              stroke: A,
              strokeWidth: a ? 4 : 2.6,
            },
            {
              id: `treated-counterfactual`,
              kind: `line-segment`,
              from: { x: 0, y: i.treated_pre_outcome },
              to: { x: 1, y: i.treated_counterfactual_post },
              stroke: k,
              strokeWidth: a ? 3.4 : 2.2,
              strokeDasharray: a ? `9 5` : `6 4`,
              opacity: 1,
            },
          ],
          segments: S,
          points: x,
          annotations: a
            ? void 0
            : [
                {
                  kind: `frameLabel`,
                  label: c,
                  anchor: `top-center`,
                  labelStyle: `foreground_text`,
                },
              ],
          ariaLabel: C,
          showAxisLabels: !1,
          showCoordinateTooltip: !1,
          wideLayoutWidth: a ? void 0 : `full`,
          className: `min-w-0`,
        });
      }));
  }))();
}
W();
export { V as Caption, H as Controls, U as Visualization };
//# sourceMappingURL=visualization-671bd1f0548c.js.map
