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
import { n as m, t as h } from "./multivariable-scene-91f13d9a2cdf.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
  s as x,
} from "./model-586bdbb25400.js";
var S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      y(),
      (S = a()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = t({
        dominantLegend: {
          id: `learningBlock.powerIteration.dominantLegend`,
          defaultMessage: `Dominant eigenvector`,
        },
        iterateLegend: {
          id: `learningBlock.powerIteration.iterateLegend`,
          defaultMessage: `Current vector`,
        },
        iterationsLabel: {
          id: `learningBlock.powerIteration.iterationsLabel`,
          defaultMessage: `Iterations`,
        },
      })),
      (E = (e, t, n = 3) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (D = (e, t) =>
        `\\begin{bmatrix}${E(e, t.x)}\\\\${E(e, t.y)}\\\\${E(e, t.z)}\\end{bmatrix}`),
      (O = (e, t) => `(${E(e, t.x)}, ${E(e, t.y)}, ${E(e, t.z)})`),
      (k = ({ values: e }) => {
        "use forget";
        let t = i(),
          r = _(e),
          a = `${b}=${D(t, v)}`,
          o = `\\mathbf{x}_{${E(t, r.values.iteration, 0)}}=${D(t, r.vector)}`,
          s = Math.max(0, r.values.iteration - 1),
          c =
            r.values.iteration === 0
              ? o
              : `\\frac{A\\mathbf{x}_{${E(t, s, 0)}}}{\\lVert A\\mathbf{x}_{${E(t, s, 0)}}\\rVert}=${o}`;
        return (0, S.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, S.jsx)(`div`, {
              className: `flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1`,
              children: (0, S.jsx)(`div`, {
                className: `shrink-0`,
                children: (0, S.jsx)(l, { content: a, format: `katex` }),
              }),
            }),
            (0, S.jsx)(l, { content: c, format: `katex` }),
            (0, S.jsx)(l, {
              children: (0, S.jsx)(n, {
                id: `learningBlock.powerIteration.angleSummary`,
                defaultMessage: `Angle to the dominant eigenvector: {angle}°`,
                values: { angle: E(t, r.angleDegrees, 1) },
              }),
            }),
          ],
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = _(e),
          s = r.formatMessage(T.iterationsLabel);
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(n, {
            id: `learningBlock.powerIteration.controlsDescription`,
            defaultMessage: `Choose an iteration count to repeatedly multiply and normalize the vector while it converges toward the dominant eigenvector.`,
          }),
          children: (0, S.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: 8,
                step: 1,
                value: a.values.iteration,
                variable: s,
                variableFormat: `text`,
                sliderStyle: `stepped`,
                ariaLabel: s,
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.powerIteration.iterationValue`,
                    defaultMessage: `{iteration, plural, =0 {No iterations} one {# iteration} other {# iterations}}; {angleCount, plural, one {{angle} degree} other {{angle} degrees}} from the dominant eigenvector`,
                  },
                  {
                    iteration: a.values.iteration,
                    angle: E(r, a.angleDegrees, 1),
                    angleCount: Math.round(a.angleDegrees * 10) / 10,
                  },
                ),
                formatValueForInput: (e) => E(r, e, 0),
                onChange: (e) =>
                  t(
                    (t) => x({ ...t, iteration: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          a = _(e),
          o = t === `thumbnail`,
          s = g(a),
          c = r.formatMessage(
            {
              id: `learningBlock.powerIteration.visualizationDescription`,
              defaultMessage: `Iteration {iteration}. Current vector {vector} approaches dominant eigenvector {eigenvector} with eigenvalue {eigenvalue}; the current eigenvalue estimate is {estimate}, and the angle between them is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}.`,
            },
            {
              iteration: E(r, a.values.iteration, 0),
              vector: O(r, a.vector),
              eigenvector: O(r, a.dominantEigenvector),
              eigenvalue: E(r, a.dominantEigenvalue),
              estimate: E(r, a.eigenvalueEstimate),
              angle: E(r, a.angleDegrees, 1),
              angleCount: Math.round(a.angleDegrees * 10) / 10,
            },
          );
        return (0, S.jsxs)(`div`, {
          className: o ? `relative h-full w-full` : `relative w-full pt-10`,
          children: [
            (0, S.jsx)(h, { scene: s, ariaLabel: c, presentationMode: t }),
            o
              ? null
              : (0, S.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `pointer-events-none absolute start-3 top-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs`,
                  children: [
                    (0, S.jsxs)(`span`, {
                      className: `flex items-center gap-1.5`,
                      children: [
                        (0, S.jsx)(`span`, {
                          className: `size-2 rounded-full`,
                          style: { backgroundColor: C },
                        }),
                        (0, S.jsx)(n, { ...T.dominantLegend }),
                      ],
                    }),
                    (0, S.jsxs)(`span`, {
                      className: `flex items-center gap-1.5`,
                      children: [
                        (0, S.jsx)(`span`, {
                          className: `size-2 rounded-full`,
                          style: { backgroundColor: w },
                        }),
                        (0, S.jsx)(n, { ...T.iterateLegend }),
                      ],
                    }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
M();
export {
  k as PowerIterationCaption,
  A as PowerIterationControls,
  j as PowerIterationVisualization,
};
//# sourceMappingURL=visualization-b7988bffacdc.js.map
