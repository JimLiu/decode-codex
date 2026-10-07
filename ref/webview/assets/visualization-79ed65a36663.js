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
} from "./model-7393bb1ed478.js";
var S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      (S = a()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = t({
        targetLegend: {
          id: `learningBlock.shiftedInverseIteration.targetLegend`,
          defaultMessage: `Target eigenvector`,
        },
        iterateLegend: {
          id: `learningBlock.shiftedInverseIteration.iterateLegend`,
          defaultMessage: `Current vector`,
        },
        modeSelector: {
          id: `learningBlock.shiftedInverseIteration.modeSelector`,
          defaultMessage: `Iteration method`,
        },
        shiftedMode: {
          id: `learningBlock.shiftedInverseIteration.shiftedMode`,
          defaultMessage: `Shifted`,
        },
        inverseMode: {
          id: `learningBlock.shiftedInverseIteration.inverseMode`,
          defaultMessage: `Inverse`,
        },
        shiftedInverseMode: {
          id: `learningBlock.shiftedInverseIteration.shiftedInverseMode`,
          defaultMessage: `Shifted inverse`,
        },
        iterationsLabel: {
          id: `learningBlock.shiftedInverseIteration.iterationsLabel`,
          defaultMessage: `Iterations`,
        },
        coordinates: {
          id: `learningBlock.shiftedInverseIteration.coordinates`,
          defaultMessage: `({x}, {y}, {z})`,
        },
      })),
      (E = {
        shifted: T.shiftedMode,
        inverse: T.inverseMode,
        shifted_inverse: T.shiftedInverseMode,
      }),
      (D = (e, t, n = 3) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (O = (e, t) =>
        `\\begin{bmatrix}${D(e, t.x)}\\\\${D(e, t.y)}\\\\${D(e, t.z)}\\end{bmatrix}`),
      (k = (e, t) =>
        e.formatMessage(T.coordinates, {
          x: D(e, t.x),
          y: D(e, t.y),
          z: D(e, t.z),
        })),
      (A = (e) =>
        e === `shifted`
          ? `(A-\\mu I)`
          : e === `inverse`
            ? `A^{-1}`
            : `(A-\\mu I)^{-1}`),
      (j = ({ values: e }) => {
        "use forget";
        let t = i(),
          r = b(e),
          a = `${x(r.mode)}=${O(t, r.targetDirection)}`,
          o = `\\mu=${D(t, r.shift)}`,
          s = `\\mathbf{x}_{${D(t, r.values.iteration, 0)}}=${O(t, r.vector)}`,
          c = Math.max(0, r.values.iteration - 1),
          u = `\\mathbf{x}_{${D(t, c, 0)}}`,
          f = `${A(r.mode)}${u}`,
          p =
            r.values.iteration === 0
              ? s
              : `\\frac{${f}}{\\lVert ${f}\\rVert}=${s}`;
        return (0, S.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, S.jsxs)(`div`, {
              className: `flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1`,
              children: [
                (0, S.jsx)(`div`, {
                  className: `shrink-0`,
                  children: (0, S.jsx)(l, { content: a, format: `katex` }),
                }),
                r.mode === `inverse`
                  ? null
                  : (0, S.jsx)(`div`, {
                      className: `shrink-0`,
                      children: (0, S.jsx)(l, { content: o, format: `katex` }),
                    }),
              ],
            }),
            (0, S.jsx)(l, { content: p, format: `katex` }),
            (0, S.jsx)(l, {
              children: (0, S.jsx)(n, {
                id: `learningBlock.shiftedInverseIteration.angleSummary`,
                defaultMessage: `Angle to the target eigenvector: {angle}°`,
                values: { angle: D(t, r.angleDegrees, 1) },
              }),
            }),
          ],
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = b(e),
          s = r.formatMessage(T.iterationsLabel);
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(n, {
            id: `learningBlock.shiftedInverseIteration.controlsDescription`,
            defaultMessage: `Choose shifted, inverse, or shifted-inverse iteration, then increase the iteration count to approach that method's target eigenvector.`,
          }),
          children: (0, S.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: v.length - 1,
                step: 1,
                value: v.indexOf(a.mode),
                ariaLabel: r.formatMessage(T.modeSelector),
                options: v.map((e, t) => ({
                  value: t,
                  label: r.formatMessage(E[e]),
                })),
                onChange: (e) =>
                  t(
                    { mode: v[e] ?? `shifted`, iteration: 0 },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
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
                    id: `learningBlock.shiftedInverseIteration.iterationValue`,
                    defaultMessage: `{iteration, plural, =0 {No iterations} one {# iteration} other {# iterations}}; {angleCount, plural, one {{angle} degree} other {{angle} degrees}} from the target eigenvector`,
                  },
                  {
                    iteration: a.values.iteration,
                    angle: D(r, a.angleDegrees, 1),
                    angleCount: Math.round(a.angleDegrees * 10) / 10,
                  },
                ),
                formatValueForInput: (e) => D(r, e, 0),
                onChange: (e) =>
                  t(
                    (t) => y({ ...t, iteration: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          a = b(e),
          o = t === `thumbnail`,
          s = _(a),
          c = r.formatMessage(
            {
              id: `learningBlock.shiftedInverseIteration.visualizationDescription`,
              defaultMessage: `{method}, iteration {iteration}. Current vector {vector} approaches the eigenvector {eigenvector} for eigenvalue {eigenvalue}; the angle between them is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}.`,
            },
            {
              method: r.formatMessage(E[a.mode]),
              iteration: D(r, a.values.iteration, 0),
              vector: k(r, a.vector),
              eigenvector: k(r, a.dominantEigenvector),
              eigenvalue: D(r, a.dominantEigenvalue),
              angle: D(r, a.angleDegrees, 1),
              angleCount: Math.round(a.angleDegrees * 10) / 10,
            },
          );
        return (0, S.jsxs)(`div`, {
          className: o ? `relative h-full w-full` : `relative w-full`,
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
                        (0, S.jsx)(n, { ...T.targetLegend }),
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
P();
export {
  j as ShiftedInverseIterationCaption,
  M as ShiftedInverseIterationControls,
  N as ShiftedInverseIterationVisualization,
};
//# sourceMappingURL=visualization-79ed65a36663.js.map
