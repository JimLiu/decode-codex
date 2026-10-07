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
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      (y = i()),
      n(),
      h(),
      c(),
      _(),
      f(),
      (b = a()),
      (x = { min: 0.5, max: 3.5, step: 0.1, defaultValue: 1.4 }),
      (S = 300),
      (C = 220),
      (w = 42),
      (T = 284),
      (E = 170),
      (D = 48),
      (O = -8),
      (k = {
        axis: `var(--border-heavy)`,
        curve: `var(--learning-block-accent)`,
        fill: `var(--learning-block-accent)`,
        meanLine: `var(--text-secondary)`,
        sigmaLine: `var(--blue-500)`,
      }),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e, t, n = 2) =>
        m(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (M = (e) => ({
        stddev: Number.isFinite(e.stddev)
          ? A(e.stddev, x.min, x.max)
          : x.defaultValue,
      })),
      (N = (e) => w + ((e - O) / 16) * 242),
      (P = (e, t) => Math.exp(-0.5 * (e / t) ** 2)),
      (F = (e) => E - e * 122),
      (I = (e) => {
        let t = ``;
        for (let n = 0; n <= 120; n += 1) {
          let r = n / 120,
            i = O + r * 16,
            a = F(P(i, e)),
            o = N(i);
          t += `${n === 0 ? `M` : ` L`} ${o.toFixed(2)} ${a.toFixed(2)}`;
        }
        return t;
      }),
      (L = (e) => {
        let t = -e,
          n = e,
          r = `M ${N(t).toFixed(2)} ${E.toFixed(2)} L ${N(t).toFixed(2)} ${F(P(t, e)).toFixed(2)}`;
        for (let i = 1; i <= 72; i += 1) {
          let a = t + (i / 72) * (n - t);
          r += ` L ${N(a).toFixed(2)} ${F(P(a, e)).toFixed(2)}`;
        }
        return ((r += ` L ${N(n).toFixed(2)} ${E.toFixed(2)} Z`), r);
      }),
      (R = ({ values: e }) => {
        "use forget";
        let n = r(),
          { stddev: i } = M(e);
        return (0, b.jsxs)(d, {
          reserveLines: 2,
          children: [
            (0, b.jsx)(l, {
              children: (0, b.jsx)(t, {
                id: `learningBlock.variance.normalCurveVarianceBridge`,
                defaultMessage: `For this normal curve with sigma {sigma}, the identity above becomes`,
                values: { sigma: j(n, i) },
              }),
            }),
            (0, b.jsx)(l, {
              content: `Var(X)=\\sigma^2=(${v(j(n, i))})^2=${v(j(n, i ** 2, 3))}`,
              format: `katex`,
            }),
          ],
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = M(e),
          s = p(i);
        return (0, b.jsx)(u, {
          screenReaderContent: (0, b.jsx)(b.Fragment, {
            children: (0, b.jsx)(t, {
              id: `learningBlock.variance.varianceControlsAdjustSigmaAndUpdateVariance`,
              defaultMessage: `Variance controls adjust sigma and update variance as sigma squared.`,
            }),
          }),
          children: (0, b.jsx)(g, {
            inputs: [
              {
                variable: `\\sigma`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.stddev,
                ...s,
                onChange: (e) =>
                  n(
                    M({ ...a, stddev: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = M(e),
          i = n.stddev ** 2,
          a = (0, y.useMemo)(() => I(n.stddev), [n.stddev]),
          o = (0, y.useMemo)(() => L(n.stddev), [n.stddev]),
          s = N(0),
          c = N(-n.stddev),
          l = N(n.stddev),
          u = t.formatMessage({
            id: `learningBlock.variance.horizontalAxisValueOfX`,
            defaultMessage: `Value of X`,
          }),
          d = t.formatMessage({
            id: `learningBlock.variance.verticalAxisRelativeDensity`,
            defaultMessage: `Relative density`,
          }),
          f = t.formatMessage(
            {
              id: `learningBlock.variance.normalCurveWithStandardDeviationSigmaAnd`,
              defaultMessage: `Normal curve with standard deviation {sigma} and variance {variance}. The horizontal axis shows values of X, curve height shows relative density, and the highlighted band marks one sigma around the mean.`,
            },
            { sigma: j(t, n.stddev), variance: j(t, i, 3) },
          );
        return (0, b.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${S} ${C}`,
          role: `img`,
          "aria-label": f,
          className: `mx-auto block h-full max-h-[240px] w-full max-w-[320px] p-4`,
          children: [
            (0, b.jsx)(`path`, { d: o, fill: k.fill, fillOpacity: 0.35 }),
            (0, b.jsx)(`path`, {
              d: a,
              fill: `none`,
              stroke: k.curve,
              strokeWidth: 2,
            }),
            (0, b.jsx)(`line`, {
              x1: w,
              y1: E,
              x2: T,
              y2: E,
              stroke: k.axis,
              strokeWidth: 1,
              opacity: 0.65,
            }),
            (0, b.jsx)(`line`, {
              x1: w,
              y1: D,
              x2: w,
              y2: E,
              stroke: k.axis,
              strokeWidth: 1,
              opacity: 0.65,
            }),
            (0, b.jsx)(`line`, {
              x1: s,
              y1: E,
              x2: s,
              y2: D,
              stroke: k.meanLine,
              strokeWidth: 1,
              strokeDasharray: `3 3`,
            }),
            (0, b.jsx)(`line`, {
              x1: c,
              y1: E,
              x2: c,
              y2: 68,
              stroke: k.sigmaLine,
              strokeWidth: 1,
              strokeDasharray: `2 3`,
            }),
            (0, b.jsx)(`line`, {
              x1: l,
              y1: E,
              x2: l,
              y2: 68,
              stroke: k.sigmaLine,
              strokeWidth: 1,
              strokeDasharray: `2 3`,
            }),
            (0, b.jsx)(`text`, {
              x: s,
              y: 198,
              textAnchor: `middle`,
              fill: `var(--text-primary)`,
              className: `text-[10px]`,
              children: `μ`,
            }),
            (0, b.jsx)(`text`, {
              x: c,
              y: 186,
              textAnchor: `middle`,
              fill: `var(--text-secondary)`,
              className: `text-[9px]`,
              children: `-σ`,
            }),
            (0, b.jsx)(`text`, {
              x: l,
              y: 186,
              textAnchor: `middle`,
              fill: `var(--text-secondary)`,
              className: `text-[9px]`,
              children: `+σ`,
            }),
            (0, b.jsx)(`text`, {
              x: 163,
              y: 213,
              textAnchor: `middle`,
              fill: `var(--text-secondary)`,
              className: `text-[9px]`,
              children: u,
            }),
            (0, b.jsx)(`text`, {
              x: 11,
              y: 109,
              textAnchor: `middle`,
              fill: `var(--text-secondary)`,
              className: `text-[9px]`,
              transform: `rotate(-90 11 109)`,
              children: d,
            }),
          ],
        });
      }));
  }))();
}
V();
export {
  R as VarianceCaption,
  z as VarianceControls,
  B as VarianceVisualization,
};
//# sourceMappingURL=visualization-86e9a7b99d98.js.map
