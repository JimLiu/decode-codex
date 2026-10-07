import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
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
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, r as y, t as b } from "./button-a9047f567576.js";
import { n as x, t as S } from "./math-block-drag-point-7840c60eb654.js";
import { n as C, r as w } from "./tokenize-math-block-92dba400da42.js";
import {
  a as T,
  c as E,
  d as D,
  l as O,
  n as k,
  o as A,
  r as j,
  s as M,
  u as N,
} from "./model-19c0720a550e.js";
var P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      (P = i()),
      n(),
      f(),
      c(),
      y(),
      C(),
      m(),
      g(),
      x(),
      N(),
      (F = a()),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-companion)`),
      (R = `color-mix(in srgb, var(--learning-block-color-primary) 42%, transparent)`),
      (z = `color-mix(in srgb, var(--learning-block-color-companion) 38%, transparent)`),
      (B = `color-mix(in srgb, var(--learning-block-color-primary) 72%, var(--text-secondary))`),
      (V = `color-mix(in srgb, var(--learning-block-color-primary) 25%, transparent)`),
      (H = `color-mix(in srgb, var(--learning-block-color-primary) 68%, transparent)`),
      (U = ({ values: e }) => {
        "use forget";
        let n = D(e),
          r = T(n.points),
          i = r.rSquared.toFixed(2);
        return (0, F.jsxs)(d, {
          children: [
            (0, F.jsx)(l, {
              format: `katex`,
              variant: `title`,
              children: M(r),
            }),
            (0, F.jsx)(l, {
              children: (0, F.jsx)(t, {
                id: `learningBlock.leastSquareRegression.fitMeaningCaption`,
                defaultMessage: `R² = {rSquared} · b₀ = intercept · b₁ = slope · least squares minimizes squared vertical residual gaps.`,
                values: { rSquared: i },
              }),
            }),
          ],
        });
      }),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = D(e),
          a = r(),
          s = [
            {
              label: a.formatMessage({
                id: `learningBlock.leastSquareRegression.dataOption`,
                defaultMessage: `Data`,
              }),
              ariaLabel: a.formatMessage({
                id: `learningBlock.leastSquareRegression.observedOptionAriaLabel`,
                defaultMessage: `Observed data points`,
              }),
            },
            {
              label: a.formatMessage({
                id: `learningBlock.leastSquareRegression.bestFitOption`,
                defaultMessage: `Line`,
              }),
              ariaLabel: a.formatMessage({
                id: `learningBlock.leastSquareRegression.bestFitOptionAriaLabel`,
                defaultMessage: `Least-squares line of best fit`,
              }),
            },
            {
              label: a.formatMessage({
                id: `learningBlock.leastSquareRegression.predictedOption`,
                defaultMessage: `Predictions`,
              }),
              ariaLabel: a.formatMessage({
                id: `learningBlock.leastSquareRegression.predictedOptionAriaLabel`,
                defaultMessage: `Predicted values`,
              }),
            },
            {
              label: a.formatMessage({
                id: `learningBlock.leastSquareRegression.residualsOption`,
                defaultMessage: `Residuals`,
              }),
              ariaLabel: a.formatMessage({
                id: `learningBlock.leastSquareRegression.residualsOptionAriaLabel`,
                defaultMessage: `Residuals`,
              }),
            },
          ],
          c = j.indexOf(i.focus);
        return (0, F.jsxs)(u, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.leastSquareRegression.controlsDescription`,
            defaultMessage: `Choose whether to emphasize the observed data, least-squares line of best fit, predicted values, or residuals. Generate a new dataset or drag an observed point; the fit and statistics update automatically.`,
          }),
          children: [
            (0, F.jsx)(`div`, {
              className: `flex flex-col justify-end`,
              children: (0, F.jsx)(p, {
                inputs: [
                  {
                    min: 0,
                    max: j.length - 1,
                    step: 1,
                    value: c,
                    variable: a.formatMessage({
                      id: `learningBlock.leastSquareRegression.focusLabel`,
                      defaultMessage: `Focus`,
                    }),
                    variableFormat: `text`,
                    ariaLabel: a.formatMessage({
                      id: `learningBlock.leastSquareRegression.focusAriaLabel`,
                      defaultMessage: `Choose what to focus on`,
                    }),
                    options: s.map(({ label: e, ariaLabel: t }, n) => ({
                      value: n,
                      label: e,
                      ariaLabel: t,
                    })),
                    onChange: (e) => {
                      let t = j[e] ?? j[0];
                      (0, P.startTransition)(() => {
                        n(
                          (e) => ({ ...D(e), focus: t }),
                          o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                        );
                      });
                    },
                  },
                ],
              }),
            }),
            (0, F.jsx)(v, {
              children: (0, F.jsx)(b, {
                onClick: () => {
                  (0, P.startTransition)(() => {
                    n((e) => {
                      let t = D(e),
                        n = O(t.seed);
                      return { ...t, seed: n, points: E(n) };
                    }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
                  });
                },
                children: (0, F.jsx)(t, {
                  id: `learningBlock.leastSquareRegression.generateNewDataButton`,
                  defaultMessage: `Generate new data`,
                }),
              }),
            }),
          ],
        });
      }),
      (G = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          o = D(e),
          s = T(o.points),
          c = i === `thumbnail`,
          l = o.focus === `data`,
          u = o.focus === `line`,
          d = o.focus === `predictions`,
          f = o.focus === `residuals`,
          p = (0, P.useMemo)(
            () =>
              w(
                `y = ${s.slope.toPrecision(12)} x + ${s.intercept.toPrecision(12)}`,
              ),
            [s.intercept, s.slope],
          ),
          m = (0, P.useMemo)(
            () =>
              c
                ? []
                : o.points.map((e) => ({
                    ...e,
                    draggable: !0,
                    appearance: {
                      fill: `transparent`,
                      stroke: `transparent`,
                      strokeWidth: 0,
                      radius: l ? 5 : 4.1,
                    },
                  })),
            [l, c, o.points],
          ),
          g = (0, P.useMemo)(() => {
            let e = {
                id: `regression-data-observed`,
                kind: `point-collection`,
                points: o.points,
                fill: l || c ? I : R,
                stroke: `var(--bg-primary)`,
                strokeWidth: l ? 1.8 : 1.2,
                radius: l ? 5 : c ? 3.4 : 4.1,
              },
              t = c
                ? []
                : [
                    {
                      id: `regression-data-handles`,
                      kind: `point-collection`,
                      points: o.points,
                      fill: `transparent`,
                      stroke: l ? H : R,
                      strokeWidth: l ? 1.4 : 0.9,
                      radius: l ? 7 : 5.8,
                    },
                  ],
              n = {
                id: `regression-predictions`,
                kind: `point-collection`,
                points: o.points.map((e, t) => ({ x: e.x, y: s.predicted[t] })),
                fill: `var(--bg-primary)`,
                stroke: d || f ? L : z,
                strokeWidth: d ? 2.2 : 1.5,
                radius: d ? 4.5 : c ? 2.4 : 3.4,
              },
              r = o.points.map((e, t) => ({
                id: `regression-residual-${t}`,
                kind: `line-segment`,
                from: { x: e.x, y: s.predicted[t] },
                to: e,
                stroke: f ? B : V,
                strokeWidth: f ? 2.2 : c ? 0.8 : 1.15,
                opacity: f ? 1 : c ? 0.48 : 0.62,
                strokeDasharray: f ? `3 2` : `2 3`,
              })),
              i = p
                ? [
                    {
                      id: `least-squares-line`,
                      kind: `sampled-function`,
                      rpn: p,
                      stroke: u || c ? L : z,
                      strokeWidth: u ? 2.8 : c ? 2 : 1.7,
                      opacity: u || c ? 1 : 0.72,
                    },
                  ]
                : [],
              a = { data: [e, ...t], line: i, predictions: [n], residuals: r };
            return j
              .flatMap((e) => (e === o.focus ? [] : a[e]))
              .concat(a[o.focus]);
          }, [l, u, d, f, c, p, s.predicted, o.focus, o.points]),
          v = S(n, (e, t, n) => (t) => {
            let r = D(t);
            if (e < 0 || e >= r.points.length) return r;
            let i = r.points.map((t, r) =>
              r === e
                ? {
                    x: Math.min(k.pointMax, Math.max(k.pointMin, n.x)),
                    y: Math.min(k.pointMax, Math.max(k.pointMin, n.y)),
                  }
                : t,
            );
            return { ...r, points: i };
          }),
          y = a.formatMessage(
            {
              id: `learningBlock.leastSquareRegression.focusDescription`,
              defaultMessage: `The current focus is {focus}.`,
            },
            {
              focus: a.formatMessage(
                {
                  id: `learningBlock.leastSquareRegression.focusValue`,
                  defaultMessage: `{focus, select, data {observed data} line {the best-fit line} predictions {predicted values} residuals {vertical residual gaps} other {the regression plot}}`,
                },
                { focus: o.focus },
              ),
            },
          ),
          b = c
            ? a.formatMessage(
                {
                  id: `learningBlock.leastSquareRegression.thumbnailDescription`,
                  defaultMessage: `Scatterplot thumbnail with {count} observed points and the least-squares fit {formula}; R squared is {rSquared}.`,
                },
                {
                  count: o.points.length,
                  formula: A(s),
                  rSquared: s.rSquared.toFixed(2),
                },
              )
            : a.formatMessage(
                {
                  id: `learningBlock.leastSquareRegression.visualizationDescription`,
                  defaultMessage: `Interactive scatterplot with {count} draggable observed points and the least-squares fit {formula}; R squared is {rSquared}. {focusDescription} Drag an observed point to refit the line.`,
                },
                {
                  count: o.points.length,
                  formula: A(s),
                  rSquared: s.rSquared.toFixed(2),
                  focusDescription: y,
                },
              ),
          x = (0, F.jsx)(h, {
            ..._(i),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: k.min, xMax: k.max, yMin: k.min, yMax: k.max },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: g,
            points: m,
            onDragPoint: c ? void 0 : v,
            showCoordinateTooltip: !1,
            ariaLabel: b,
          });
        return c
          ? x
          : (0, F.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full min-w-0 flex-col`,
              children: [
                (0, F.jsx)(`div`, {
                  className: `text-token-text-secondary text-xs`,
                  children: (0, F.jsx)(t, {
                    id: `learningBlock.leastSquareRegression.dragInstruction`,
                    defaultMessage: `Drag a point to refit the line.`,
                  }),
                }),
                x,
              ],
            });
      }));
  }))();
}
K();
export {
  U as LeastSquareRegressionCaption,
  W as LeastSquareRegressionControls,
  G as LeastSquareRegressionVisualization,
};
//# sourceMappingURL=visualization-ec92d6e441bb.js.map
