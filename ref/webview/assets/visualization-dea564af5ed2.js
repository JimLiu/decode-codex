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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { i as p, r as m, t as h } from "./format-number-input-b026fe0339b2.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
var v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (o(),
      n(),
      s(),
      g(),
      p(),
      d(),
      (v = i()),
      (y = { min: 0.1, max: 0.9, step: 0.01 }),
      (b = (e, t, n) => (Number.isFinite(e) ? Math.min(Math.max(e, t), n) : t)),
      (x = (e, t) =>
        h(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (S = (e) => ({
        pA: b(e.pA, y.min, y.max),
        pBGivenA: b(e.pBGivenA, y.min, y.max),
        pBGivenNotA: b(e.pBGivenNotA, y.min, y.max),
      })),
      (C = (e) => {
        let t = S(e),
          n = t.pBGivenA * t.pA,
          r = t.pBGivenNotA * (1 - t.pA),
          i = n + r;
        return {
          safeValues: t,
          evidenceFromA: n,
          evidenceFromNotA: r,
          pB: i,
          posterior: n / i,
        };
      }),
      (w = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { safeValues: o } = C(e),
          s = m(i);
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.bayesTheorem.bayesTheoremControlsAdjustPriorAndLikelihood`,
            defaultMessage: `Bayes theorem controls adjust prior and likelihood terms, then recompute evidence and posterior.`,
          }),
          children: (0, v.jsx)(_, {
            inputs: [
              {
                variable: `P(A)`,
                variableFormat: `katex`,
                min: y.min,
                max: y.max,
                step: y.step,
                value: o.pA,
                ...s,
                onChange: (e) =>
                  n(
                    S({ ...o, pA: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `P(B\\mid A)`,
                variableFormat: `katex`,
                min: y.min,
                max: y.max,
                step: y.step,
                value: o.pBGivenA,
                ...s,
                onChange: (e) =>
                  n(
                    S({ ...o, pBGivenA: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `P(B\\mid \\neg A)`,
                variableFormat: `katex`,
                min: y.min,
                max: y.max,
                step: y.step,
                value: o.pBGivenNotA,
                ...s,
                onChange: (e) =>
                  n(
                    S({ ...o, pBGivenNotA: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (T = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValues: n, evidenceFromA: i, pB: a, posterior: o } = C(e);
        return (0, v.jsx)(u, {
          children: (0, v.jsx)(c, {
            content: `P(A\\mid B)=\\frac{${x(t, n.pBGivenA)}(${x(t, n.pA)})}{${x(t, a)}}=${x(t, o)}`,
            format: `katex`,
          }),
        });
      }),
      (E = ({ color: e, latex: t, value: n }) =>
        (0, v.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-1.5 text-xs whitespace-nowrap`,
          children: [
            (0, v.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `h-2.5 w-2.5 shrink-0`,
              style: { backgroundColor: e },
            }),
            (0, v.jsx)(f, { latex: t }),
            (0, v.jsxs)(`span`, {
              className: `text-token-text-secondary`,
              children: [`= `, n],
            }),
          ],
        })),
      (D = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { evidenceFromA: i, evidenceFromNotA: a, pB: o, posterior: s } = C(e),
          c = t === `thumbnail`,
          l = o * 100,
          u = i * 100,
          d = a * 100,
          p = x(n, i),
          m = x(n, a),
          h = x(n, o),
          g = n.formatMessage(
            {
              id: `learningBlock.bayesTheorem.bayesTheoremBarViewWithEvidenceProbability`,
              defaultMessage: `Bayes theorem probability bar. Evidence from A is {evidenceFromA}, evidence from not A is {evidenceFromNotA}, total evidence probability is {pB}, and posterior probability is {posterior}.`,
            },
            {
              pB: x(n, o),
              posterior: x(n, s),
              evidenceFromA: x(n, i),
              evidenceFromNotA: x(n, a),
            },
          );
        return (0, v.jsx)(`div`, {
          role: `img`,
          "aria-label": g,
          className: `text-token-text-primary flex h-[198px] w-full items-center justify-center px-6 py-3 sm:h-[214px]`,
          children: (0, v.jsxs)(`div`, {
            className: `w-full max-w-[26rem]`,
            children: [
              (0, v.jsx)(`div`, {
                className: `relative mb-1 h-8`,
                children: (0, v.jsx)(`div`, {
                  className: `absolute inset-y-0 left-0 flex items-center justify-center`,
                  style: { width: `${l}%` },
                  children: (0, v.jsxs)(`div`, {
                    className: `flex items-center gap-1 text-xs font-semibold whitespace-nowrap`,
                    children: [
                      (0, v.jsx)(f, { latex: `P(B)` }),
                      (0, v.jsxs)(`span`, { children: [`= `, h] }),
                    ],
                  }),
                }),
              }),
              (0, v.jsxs)(`div`, {
                "aria-hidden": `true`,
                className: `border-token-border-heavy bg-token-main-surface-secondary relative h-14 w-full overflow-hidden border`,
                children: [
                  (0, v.jsx)(`div`, {
                    className: `absolute inset-y-0 left-0`,
                    style: {
                      width: `${u}%`,
                      backgroundColor: `var(--learning-block-color-primary)`,
                    },
                  }),
                  (0, v.jsx)(`div`, {
                    className: `absolute inset-y-0`,
                    style: {
                      left: `${u}%`,
                      width: `${d}%`,
                      backgroundColor: `var(--learning-block-color-companion)`,
                    },
                  }),
                  (0, v.jsx)(`div`, {
                    className: `absolute inset-y-0 w-0.5`,
                    style: {
                      left: `calc(${l}% - 1px)`,
                      backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    },
                  }),
                ],
              }),
              c
                ? (0, v.jsxs)(`div`, {
                    className: `mt-2 flex items-center gap-4 text-xs font-semibold`,
                    children: [
                      (0, v.jsx)(E, {
                        color: `var(--learning-block-color-primary)`,
                        latex: `A`,
                        value: p,
                      }),
                      (0, v.jsx)(E, {
                        color: `var(--learning-block-color-companion)`,
                        latex: `\\neg A`,
                        value: m,
                      }),
                    ],
                  })
                : (0, v.jsxs)(`div`, {
                    className: `mt-3 flex flex-col gap-y-1.5`,
                    children: [
                      (0, v.jsx)(E, {
                        color: `var(--learning-block-color-primary)`,
                        latex: `P(B\\cap A)`,
                        value: p,
                      }),
                      (0, v.jsx)(E, {
                        color: `var(--learning-block-color-companion)`,
                        latex: `P(B\\cap \\neg A)`,
                        value: m,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
O();
export {
  T as BayesTheoremCaption,
  w as BayesTheoremControls,
  D as BayesTheoremVisualization,
};
//# sourceMappingURL=visualization-dea564af5ed2.js.map
