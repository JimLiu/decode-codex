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
      (y = { min: 0, max: 1, step: 0.01, defaults: { pA: 0.6, pB: 0.45 } }),
      (b = 260),
      (x = 220),
      (S = 42),
      (C = 28),
      (w = 140),
      (T = {
        text: `var(--text-primary)`,
        textMuted: `var(--text-secondary)`,
        sampleStroke: `var(--border-heavy)`,
        intersectionText: `var(--text-primary)`,
      }),
      (E = (e, t, n) => Math.min(Math.max(e, t), n)),
      (D = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (O = (e) => ({ pA: E(e.pA, y.min, y.max), pB: E(e.pB, y.min, y.max) })),
      (k = (e) => E(e.pA * e.pB, y.min, y.max)),
      (A = ({ values: e }) => {
        let t = r(),
          n = O(e);
        return (0, v.jsx)(u, {
          children: (0, v.jsx)(c, {
            content: `P(A\\cap B)=P(A)P(B)=(${_(D(t, n.pA))})(${_(D(t, n.pB))})=${_(D(t, k(n)))}`,
            format: `katex`,
          }),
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
              id: `learningBlock.independentProbabilityIntersection.independentProbabilityControlsAdjustPAAnd`,
              defaultMessage: `Independent probability controls adjust P(A) and P(B), then recompute P(A intersection B) as a product.`,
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
                variable: `P(B)`,
                variableFormat: `katex`,
                min: y.min,
                max: y.max,
                step: y.step,
                value: o.pB,
                ...s,
                onChange: (e) => {
                  n(
                    O({ ...o, pB: e }),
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
          o = `var(--learning-block-color-primary)`,
          s = `var(--learning-block-color-companion)`,
          c = w * i.pA,
          l = w * i.pB,
          u = w - l,
          d = w - c,
          f = c >= 64 && l >= 42,
          p = c >= 28 && u >= 24,
          m = d >= 28 && l >= 24,
          h = E(S + c / 2, 64, 160),
          g = E(C + l / 2 + 4, 44, 160),
          _ = n.formatMessage(
            {
              id: `learningBlock.independentProbabilityIntersection.areaModelForIndependentEventsWithP`,
              defaultMessage: `Area model for independent events with P(A) {pA}, P(B) {pB}, and P(A intersection B) {pIntersection}.`,
            },
            { pA: D(n, i.pA), pB: D(n, i.pB), pIntersection: D(n, a) },
          );
        return (0, v.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, v.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${b} ${x}`,
            role: `img`,
            "aria-label": _,
            className: `max-h-[240px] max-w-[280px]`,
            children: [
              (0, v.jsx)(`rect`, {
                x: S,
                y: C,
                width: w,
                height: w,
                fill: `var(--bg-primary)`,
                stroke: T.sampleStroke,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`rect`, {
                x: S,
                y: C,
                width: c,
                height: w,
                fill: o,
                fillOpacity: 0.48,
                stroke: `none`,
              }),
              (0, v.jsx)(`rect`, {
                x: S,
                y: C,
                width: w,
                height: l,
                fill: s,
                fillOpacity: 0.48,
                stroke: `none`,
              }),
              (0, v.jsx)(`line`, {
                x1: S + c,
                y1: C,
                x2: S + c,
                y2: 168,
                stroke: o,
                strokeWidth: 1.2,
                strokeDasharray: `3 2`,
              }),
              (0, v.jsx)(`line`, {
                x1: S,
                y1: C + l,
                x2: 182,
                y2: C + l,
                stroke: s,
                strokeWidth: 1.2,
                strokeDasharray: `3 2`,
              }),
              (0, v.jsx)(`rect`, {
                x: S,
                y: C,
                width: w,
                height: w,
                fill: `none`,
                stroke: T.sampleStroke,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`text`, {
                x: h,
                y: 18,
                textAnchor: `middle`,
                fill: T.text,
                className: `text-[11px]`,
                children: `P(A) = ${D(n, i.pA)}`,
              }),
              (0, v.jsx)(`text`, {
                x: 190,
                y: g,
                textAnchor: `start`,
                fill: T.text,
                className: `text-[11px]`,
                children: `P(B) = ${D(n, i.pB)}`,
              }),
              p &&
                (0, v.jsx)(`text`, {
                  x: S + c / 2,
                  y: C + l + u / 2 + 4,
                  textAnchor: `middle`,
                  fill: T.text,
                  className: `text-[11px] font-medium`,
                  children: `A`,
                }),
              m &&
                (0, v.jsx)(`text`, {
                  x: S + c + d / 2,
                  y: C + l / 2 + 4,
                  textAnchor: `middle`,
                  fill: T.text,
                  className: `text-[11px] font-medium`,
                  children: `B`,
                }),
              f
                ? (0, v.jsxs)(`text`, {
                    x: S + c / 2,
                    y: C + l / 2 - 3,
                    textAnchor: `middle`,
                    fill: T.intersectionText,
                    className: `text-[10px]`,
                    children: [
                      (0, v.jsx)(`tspan`, { x: S + c / 2, children: `A ∩ B` }),
                      (0, v.jsx)(`tspan`, {
                        x: S + c / 2,
                        dy: `12`,
                        children: D(n, a),
                      }),
                    ],
                  })
                : (0, v.jsx)(`text`, {
                    x: 112,
                    y: 184,
                    textAnchor: `middle`,
                    fill: T.intersectionText,
                    className: `text-[10px]`,
                    children: (0, v.jsx)(t, {
                      id: `learningBlock.independentProbabilityIntersection.intersectionProbabilityLabel`,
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
  A as IndependentProbabilityIntersectionCaption,
  j as IndependentProbabilityIntersectionControls,
  M as IndependentProbabilityIntersectionVisualization,
};
//# sourceMappingURL=visualization-2a2b5f7eaffc.js.map
