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
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./escape-latex-text-77b4ee5f398b.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      m(),
      s(),
      g(),
      d(),
      (v = i()),
      (y = { min: 0, max: 1, step: 0.01 }),
      (b = 280),
      (x = 220),
      (S = 18),
      (C = 92),
      (w = 244),
      (T = 86),
      (E = {
        sampleStroke: `var(--border-heavy)`,
        bRegionFill: `var(--learning-block-color-companion)`,
        bRegionStroke: `var(--learning-block-color-companion)`,
        intersectionFill: `var(--learning-block-color-primary)`,
        intersectionStroke: `var(--learning-block-color-primary)`,
        text: `var(--text-primary)`,
        textMuted: `var(--text-secondary)`,
      }),
      (D = (e, t, n) => Math.min(Math.max(e, t), n)),
      (O = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (k = (e) => {
        let t = D(e.pB, y.min, y.max);
        return { pB: t, pIntersection: D(e.pIntersection, 0, t) };
      }),
      (A = (e) => (e.pB <= 0 ? 0 : D(e.pIntersection / e.pB, 0, 1))),
      (j = ({ values: e }) => {
        let t = r(),
          n = k(e),
          i = A(n);
        return (0, v.jsx)(u, {
          children: (0, v.jsx)(c, {
            content: `P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}=\\frac{${_(O(t, n.pIntersection))}}{${_(O(t, n.pB))}}=${_(O(t, i))}`,
            format: `katex`,
          }),
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = k(e),
          s = f(i);
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(v.Fragment, {
            children: (0, v.jsx)(t, {
              id: `learningBlock.conditionalProbabilityDefinition.conditionalProbabilityControlsAdjustPBAnd`,
              defaultMessage: `Conditional probability controls adjust P(B) and P(A intersection B), then recompute P(A given B).`,
            }),
          }),
          children: (0, v.jsx)(h, {
            inputs: [
              {
                variable: `P(B)`,
                variableFormat: `katex`,
                min: y.min,
                max: y.max,
                step: y.step,
                value: o.pB,
                ...s,
                onChange: (e) => {
                  n(
                    k({ ...o, pB: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `P(A\\cap B)`,
                variableFormat: `katex`,
                min: y.min,
                max: o.pB,
                step: y.step,
                value: o.pIntersection,
                disabled: o.pB <= 0,
                ...s,
                onChange: (e) => {
                  n(
                    k({ ...o, pIntersection: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = k(e),
          a = A(i),
          o = w * i.pB,
          s = w * i.pIntersection,
          c = D(S + o / 2, 54, 226),
          l = D(S + s / 2, 54, 226),
          u = n.formatMessage(
            {
              id: `learningBlock.conditionalProbabilityDefinition.areaModelForConditionalProbabilityWithP`,
              defaultMessage: `Area model for conditional probability with P(B) {pB}, P(A intersection B) {pIntersection}, and P(A given B) {conditionalProbability}.`,
            },
            {
              pB: O(n, i.pB),
              pIntersection: O(n, i.pIntersection),
              conditionalProbability: O(n, a),
            },
          );
        return (0, v.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${b} ${x}`,
          role: `img`,
          "aria-label": u,
          className: `mx-auto block h-full max-h-[240px] w-full max-w-[320px] p-4`,
          children: [
            (0, v.jsx)(`rect`, {
              x: S,
              y: C,
              width: w,
              height: T,
              fill: `var(--bg-primary)`,
              stroke: E.sampleStroke,
              strokeWidth: 1.2,
            }),
            (0, v.jsx)(`rect`, {
              x: S,
              y: C,
              width: o,
              height: T,
              fill: E.bRegionFill,
              fillOpacity: 0.45,
              stroke: E.bRegionStroke,
              strokeWidth: 1,
            }),
            (0, v.jsx)(`rect`, {
              x: S,
              y: C,
              width: s,
              height: T,
              fill: E.intersectionFill,
              fillOpacity: 0.58,
              stroke: E.intersectionStroke,
              strokeWidth: 1,
            }),
            (0, v.jsx)(`text`, {
              x: c,
              y: 84,
              textAnchor: `middle`,
              fill: E.text,
              className: `text-[10px]`,
              children: `P(B)=${O(n, i.pB)}`,
            }),
            (0, v.jsx)(`text`, {
              x: l,
              y: 194,
              textAnchor: `middle`,
              fill: E.text,
              className: `text-[10px]`,
              children: `P(A\u2229B)=${O(n, i.pIntersection)}`,
            }),
            (0, v.jsx)(`text`, {
              x: 20,
              y: 36,
              textAnchor: `start`,
              fill: E.text,
              className: `text-[11px]`,
              children: `P(A|B) \u2248 ${O(n, a)}`,
            }),
            (0, v.jsx)(`text`, {
              x: 20,
              y: 52,
              textAnchor: `start`,
              fill: E.text,
              className: `text-[9px]`,
              children: (0, v.jsx)(t, {
                id: `learningBlock.conditionalProbabilityDefinition.intersectionExplanation`,
                defaultMessage: `A∩B is the part of B where A also happens`,
              }),
            }),
          ],
        });
      }));
  }))();
}
P();
export {
  j as ConditionalProbabilityDefinitionCaption,
  M as ConditionalProbabilityDefinitionControls,
  N as ConditionalProbabilityDefinitionVisualization,
};
//# sourceMappingURL=visualization-b46314e3d4da.js.map
