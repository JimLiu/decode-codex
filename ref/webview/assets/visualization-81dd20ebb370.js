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
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./escape-latex-text-77b4ee5f398b.js";
import { n as _, t as v } from "./type-3a822ada5784.js";
var y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (v(),
      (y = [
        [4, 1, 2, 0],
        [1, 4, 0, 2],
        [2, 0, 4, 1],
        [0, 2, 1, 4],
      ]),
      (b = [7, 5, 3, 1]),
      (x = [
        [1, 1, 1, 1],
        [1, -1, 1, -1],
        [1, 1, -1, -1],
        [1, -1, -1, 1],
      ]),
      (S = { ..._.parameters.rank, step: 1 }),
      (C = (e) => (Object.is(e, -0) ? 0 : e)),
      (w = (e) => {
        let t =
          typeof e.rank == `number` && Number.isFinite(e.rank)
            ? e.rank
            : S.defaultValue;
        return { rank: Math.min(S.max, Math.max(S.min, Math.round(t))) };
      }),
      (T = (e) => {
        let { rank: t } = w(e),
          n = t,
          r = b.map((e, t) => ({
            index: t + 1,
            singularValue: e,
            leftVector: x[t].map((e) => e / 2),
            rightVector: x[t].map((e) => e / 2),
            retained: t < n,
          })),
          i = y.map((e, t) =>
            e.map((e, n) =>
              C(
                r
                  .filter((e) => e.retained)
                  .reduce(
                    (e, r) =>
                      e + r.singularValue * r.leftVector[t] * r.rightVector[n],
                    0,
                  ),
              ),
            ),
          ),
          a = y.map((e, t) => x.map((e) => e[t] / 2)),
          o = y.map((e, t) => e.map((e, r) => (t === r && t < n ? b[t] : 0))),
          s = b.reduce((e, t) => e + t ** 2, 0),
          c = b.slice(0, n).reduce((e, t) => e + t ** 2, 0);
        return {
          rank: n,
          original: y,
          approximation: i,
          orthogonalFactor: a,
          diagonalFactor: o,
          components: r,
          retainedSingularValues: b.slice(0, n),
          frobeniusError: Math.hypot(...b.slice(n)),
          retainedEnergy: c / s,
        };
      }));
  }))();
}
var D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      p(),
      h(),
      d(),
      E(),
      (D = i()),
      (O = (e, t, n = 2) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (k = (e, t) =>
        `\\begin{bmatrix}` +
        t.map((t) => t.map((t) => O(e, t)).join(`&`)).join(`\\\\`) +
        `\\end{bmatrix}`),
      (A = (e, t) =>
        `\\left[\\begin{smallmatrix}` +
        t.map((t) => t.map((t) => O(e, t)).join(`&`)).join(`\\\\`) +
        `\\end{smallmatrix}\\right]`),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = T(e);
        return (0, D.jsx)(u, {
          reserveLines: 1,
          children: (0, D.jsx)(c, {
            format: `katex`,
            content: `A=${k(t, n.original)}`,
          }),
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = w(e),
          s = T(o),
          c = i.formatMessage({
            id: `learningBlock.singularValueDecomposition.rankLabel`,
            defaultMessage: `Approximation rank`,
          }),
          u = i.formatMessage(
            {
              id: `learningBlock.singularValueDecomposition.rankValue`,
              defaultMessage: `Rank {rank}: {rank, plural, one {# retained singular value} other {# retained singular values}}`,
            },
            { rank: s.rank },
          );
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.singularValueDecomposition.controlsDescription`,
            defaultMessage: `Adjust the rank slider to retain between one and four singular values and compare the approximation with the fixed original matrix.`,
          }),
          children: (0, D.jsx)(m, {
            inputs: [
              {
                ariaLabel: c,
                ariaValueText: u,
                min: S.min,
                max: S.max,
                step: S.step,
                sliderStyle: `stepped`,
                showValueInput: !1,
                value: s.rank,
                onChange: (e) =>
                  n(
                    w({ ...o, rank: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ matrix: e }) =>
        (0, D.jsx)(`div`, {
          className: `grid grid-cols-4 gap-px`,
          "aria-hidden": `true`,
          children: e.flatMap((e, t) =>
            e.map((e, n) => {
              let r = Math.max(0.12, Math.min(0.9, Math.abs(e) / 4)),
                i = {
                  backgroundColor: `color-mix(in srgb, var(--learning-block-color-secondary) ${Math.round(r * 100)}%, transparent)`,
                };
              return (0, D.jsx)(
                `span`,
                { className: `size-1.5 rounded-[1px]`, style: i },
                `${t}-${n}`,
              );
            }),
          ),
        })),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = w(e),
          a = T(i),
          o = O(n, a.frobeniusError, 3),
          s = n.formatMessage({
            id: `learningBlock.singularValueDecomposition.errorLabel`,
            defaultMessage: `error`,
          }),
          c = a.orthogonalFactor.map((e) => e.slice(0, a.rank)),
          l = a.diagonalFactor.slice(0, a.rank).map((e) => e.slice(0, a.rank)),
          u = a.components.filter((e) => e.retained).map((e) => e.rightVector),
          d = (e) => e.map((e) => e.map((e) => O(n, e)).join(`, `)).join(`; `),
          p = n.formatMessage(
            {
              id: `learningBlock.singularValueDecomposition.visualizationDescription`,
              defaultMessage: `Rank {rank} approximation retains {rank, plural, one {# singular component} other {# singular components}} with singular values {singularValues}; left singular-vector matrix {leftFactor}; right singular-vector matrix {rightFactor}; reconstructed matrix {approximation}; reconstruction error {error}; the original four-by-four matrix remains unchanged`,
            },
            {
              rank: a.rank,
              singularValues: a.retainedSingularValues
                .map((e) => O(n, e))
                .join(`, `),
              leftFactor: d(c),
              rightFactor: d(u),
              approximation: d(a.approximation),
              error: o,
            },
          );
        return t === `thumbnail`
          ? (0, D.jsxs)(`div`, {
              role: `img`,
              "aria-label": p,
              className: `text-token-text-primary flex h-full w-full items-center justify-center gap-2`,
              children: [
                (0, D.jsx)(N, { matrix: a.original }),
                (0, D.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `text-token-text-secondary text-xs`,
                  children: `→`,
                }),
                (0, D.jsx)(N, { matrix: a.approximation }),
              ],
            })
          : (0, D.jsxs)(`div`, {
              role: `img`,
              "aria-label": p,
              className: `text-token-text-primary flex h-full max-h-[380px] min-h-0 w-full min-w-0 flex-col items-center justify-center gap-3 px-3 py-4`,
              children: [
                (0, D.jsx)(`div`, {
                  className: `flex max-w-full min-w-0 items-center justify-center gap-1.5`,
                  children: [c, l, u].map((e, t) =>
                    (0, D.jsx)(
                      f,
                      {
                        "aria-hidden": `true`,
                        className: `text-token-text-primary ${a.rank >= 3 ? `text-[10px]` : `text-xs`}`,
                        latex: A(n, e),
                      },
                      t,
                    ),
                  ),
                }),
                (0, D.jsx)(f, {
                  className: `text-token-text-primary text-sm`,
                  latex: `A_{${a.rank}}=${k(n, a.approximation)}`,
                }),
                (0, D.jsx)(f, {
                  className: `text-token-text-secondary text-xs`,
                  latex: `${g(s)}=\\lVert A-A_{${a.rank}}\\rVert=${o}`,
                }),
              ],
            });
      }));
  }))();
}
F();
export {
  j as SingularValueDecompositionCaption,
  M as SingularValueDecompositionControls,
  P as SingularValueDecompositionVisualization,
};
//# sourceMappingURL=visualization-81dd20ebb370.js.map
