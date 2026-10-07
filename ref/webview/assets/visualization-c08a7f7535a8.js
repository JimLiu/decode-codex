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
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      m(),
      s(),
      g(),
      d(),
      (v = i()),
      (y = {
        min: 0,
        max: 1,
        step: 0.01,
        defaults: { pA: 0.6, pBGivenA: 0.35 },
      }),
      (b = 260),
      (x = 220),
      (S = 140),
      (C = 94),
      (w = 40),
      (T = {
        sampleStroke: `var(--border-heavy)`,
        areaAFill: `var(--learning-block-color-primary)`,
        areaAStroke: `var(--learning-block-color-primary)`,
        conditionalLine: `var(--learning-block-color-companion)`,
        intersectionFill: `var(--learning-block-color-companion)`,
        intersectionText: `var(--text-primary)`,
      }),
      (E = (e, t, n) => Math.min(Math.max(e, t), n)),
      (D = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (O = (e) => ({
        pA: E(e.pA, y.min, y.max),
        pBGivenA: E(e.pBGivenA, y.min, y.max),
      })),
      (k = (e) => {
        let t = O(e);
        return E(t.pA * t.pBGivenA, y.min, y.max);
      }),
      (A = ({ values: e }) => {
        let t = r(),
          n = O(e),
          i = `P(A\\cap B)=${_(D(t, n.pA))}\\cdot${_(D(t, n.pBGivenA))}=${_(D(t, k(n)))}`;
        return (0, v.jsx)(u, {
          children: (0, v.jsx)(c, { content: i, format: `katex` }),
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = O(e),
          s = f(i);
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(v.Fragment, {
            children: (0, v.jsx)(t, {
              id: `learningBlock.probabilityIntersection.intersectionProbabilityControlsAdjustPAAnd`,
              defaultMessage: `Intersection probability controls adjust P(A) and P(B given A), then recompute P(A intersection B).`,
            }),
          }),
          children: (0, v.jsx)(h, {
            inputs: [
              {
                variable: `P(A)`,
                variableFormat: `katex`,
                min: y.min,
                max: y.max,
                step: y.step,
                value: o.pA,
                ...s,
                onChange: (e) => {
                  n(
                    O({ ...o, pA: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `P(B\\mid A)`,
                variableFormat: `katex`,
                min: y.min,
                max: y.max,
                step: y.step,
                value: o.pBGivenA,
                ...s,
                onChange: (e) => {
                  n(
                    O({ ...o, pBGivenA: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = O(e),
          a = k(i),
          o = S * i.pA,
          s = S * i.pBGivenA,
          c = o >= 64 && s >= 34,
          l = E(C + o / 2, 116, 212),
          u = E(w + s / 2 + 4, 54, 172),
          d = n.formatMessage(
            {
              id: `learningBlock.probabilityIntersection.areaModelForIntersectionProbabilityWithP`,
              defaultMessage: `Area model for intersection probability with P(A) {pA}, P(B given A) {pBGivenA}, and P(A intersection B) {pIntersection}.`,
            },
            {
              pA: D(n, i.pA),
              pBGivenA: D(n, i.pBGivenA),
              pIntersection: D(n, a),
            },
          );
        return (0, v.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, v.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${b} ${x}`,
            role: `img`,
            "aria-label": d,
            className: `max-h-[240px] max-w-[280px]`,
            children: [
              (0, v.jsx)(`rect`, {
                x: C,
                y: w,
                width: S,
                height: S,
                fill: `var(--bg-primary)`,
                stroke: T.sampleStroke,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`rect`, {
                x: C,
                y: w,
                width: o,
                height: S,
                fill: T.areaAFill,
                fillOpacity: 0.45,
                stroke: `none`,
              }),
              (0, v.jsx)(`rect`, {
                x: C,
                y: w,
                width: o,
                height: s,
                fill: T.intersectionFill,
                fillOpacity: 0.62,
                stroke: `none`,
              }),
              (0, v.jsx)(`line`, {
                x1: C + o,
                y1: w,
                x2: C + o,
                y2: 180,
                stroke: T.areaAStroke,
                strokeWidth: 1.2,
                strokeDasharray: `3 2`,
              }),
              (0, v.jsx)(`line`, {
                x1: C,
                y1: w + s,
                x2: C + o,
                y2: w + s,
                stroke: T.conditionalLine,
                strokeWidth: 1.2,
                strokeDasharray: `3 2`,
              }),
              (0, v.jsx)(`rect`, {
                x: C,
                y: w,
                width: S,
                height: S,
                fill: `none`,
                stroke: T.sampleStroke,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`text`, {
                x: l,
                y: 30,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[11px]`,
                children: `P(A) = ${D(n, i.pA)}`,
              }),
              (0, v.jsx)(`text`, {
                x: 84,
                y: u,
                textAnchor: `end`,
                fill: `var(--text-primary)`,
                className: `text-[10px]`,
                children: `P(B|A) = ${D(n, i.pBGivenA)}`,
              }),
              c
                ? (0, v.jsx)(`text`, {
                    x: C + o / 2,
                    y: w + s / 2 + 4,
                    textAnchor: `middle`,
                    fill: T.intersectionText,
                    className: `text-[10px]`,
                    children: D(n, a),
                  })
                : (0, v.jsx)(`text`, {
                    x: 164,
                    y: 196,
                    textAnchor: `middle`,
                    fill: T.intersectionText,
                    className: `text-[10px]`,
                    children: (0, v.jsx)(t, {
                      id: `learningBlock.probabilityIntersection.intersectionProbabilityLabel`,
                      defaultMessage: `P(A and B) = {probability}`,
                      values: { probability: D(n, a) },
                    }),
                  }),
            ],
          }),
        });
      }));
  }))();
}
N();
export {
  A as ProbabilityIntersectionCaption,
  j as ProbabilityIntersectionControls,
  M as ProbabilityIntersectionVisualization,
};
//# sourceMappingURL=visualization-c08a7f7535a8.js.map
