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
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (o(),
      n(),
      m(),
      s(),
      g(),
      d(),
      (v = i()),
      (y = { min: 0.5, max: 4, step: 0.1, defaultValue: 2 }),
      (b = { min: 3, max: 12, step: 1, defaultValue: 7 }),
      (x = 300),
      (S = 220),
      (C = 18),
      (w = 282),
      (T = 144),
      (E = -6),
      (D = {
        axis: `var(--border-heavy)`,
        point: `var(--learning-block-accent)`,
        meanLine: `var(--text-secondary)`,
        stem: `color-mix(in srgb, var(--learning-block-accent) 45%, transparent)`,
      }),
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e, t, n = 2) =>
        p(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (A = (e) => ({
        spread: O(e.spread, y.min, y.max),
        sampleSize: Math.round(O(e.sampleSize, b.min, b.max)),
      })),
      (j = (e) => C + ((e - E) / 12) * 264),
      (M = (e, t) => {
        let n = (e - 1) / 2,
          r = n === 0 ? 1 : n;
        return Array.from({ length: e }, (e, i) => {
          let a = (i - n) / r,
            o = Math.sin((i + 1) * 1.7) * 0.18;
          return a * t + o;
        });
      }),
      (N = (e) =>
        e.length === 0 ? 0 : e.reduce((e, t) => e + t, 0) / e.length),
      (P = (e) => {
        if (e.length <= 1) return 0;
        let t = N(e);
        return e.reduce((e, n) => e + (n - t) ** 2, 0) / (e.length - 1);
      }),
      (F = ({ values: e }) => {
        let t = r(),
          n = A(e),
          i = P(M(n.sampleSize, n.spread)),
          a = `s^2=\\frac{\\sum(x_i-\\bar{x})^2}{${n.sampleSize - 1}}=${_(k(t, i, 3))}`;
        return (0, v.jsx)(u, {
          children: (0, v.jsx)(c, { content: a, format: `katex` }),
        });
      }),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = A(e),
          s = f(i);
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(v.Fragment, {
            children: (0, v.jsx)(t, {
              id: `learningBlock.sampleVariance.sampleVarianceControlsAdjustSpreadAndSample`,
              defaultMessage: `Sample variance controls adjust spread and sample size, then recompute mean and sample variance.`,
            }),
          }),
          children: (0, v.jsx)(h, {
            inputs: [
              {
                variable: `\\sigma`,
                min: y.min,
                max: y.max,
                step: y.step,
                value: o.spread,
                ...s,
                onChange: (e) =>
                  n(
                    A({ ...o, spread: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `n`,
                min: b.min,
                max: b.max,
                step: b.step,
                value: o.sampleSize,
                onChange: (e) =>
                  n(
                    A({ ...o, sampleSize: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = A(e),
          i = M(n.sampleSize, n.spread),
          a = N(i),
          o = P(i),
          s = j(a),
          c = t.formatMessage(
            {
              id: `learningBlock.sampleVariance.sampleVariancePlotWithNPointsMean`,
              defaultMessage: `Sample variance plot with {n, plural, one {# point} other {# points}}, mean {mean}, and sample variance {variance}.`,
            },
            { n: n.sampleSize, mean: k(t, a, 2), variance: k(t, o, 3) },
          );
        return (0, v.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${x} ${S}`,
          role: `img`,
          "aria-label": c,
          className: `mx-auto block h-auto max-h-[240px] w-full max-w-[320px]`,
          children: [
            (0, v.jsx)(`line`, {
              x1: C,
              y1: T,
              x2: w,
              y2: T,
              stroke: D.axis,
              strokeWidth: 1.1,
              opacity: 0.75,
            }),
            (0, v.jsx)(`line`, {
              x1: s,
              y1: 82,
              x2: s,
              y2: 158,
              stroke: D.meanLine,
              strokeWidth: 1.1,
              strokeDasharray: `3 3`,
            }),
            i.map((e, t) => {
              let n = j(e),
                r = 122 - (t % 2 == 0 ? 0 : 10);
              return (0, v.jsxs)(
                `g`,
                {
                  children: [
                    (0, v.jsx)(`line`, {
                      x1: n,
                      y1: T,
                      x2: n,
                      y2: r,
                      stroke: D.stem,
                      strokeWidth: 1.2,
                    }),
                    (0, v.jsx)(`circle`, {
                      cx: n,
                      cy: r,
                      r: 4.2,
                      fill: D.point,
                    }),
                  ],
                },
                `${t}-${e.toFixed(3)}`,
              );
            }),
            (0, v.jsx)(`text`, {
              x: s,
              y: 74,
              textAnchor: `middle`,
              fill: `var(--text-primary)`,
              className: `text-[10px]`,
              children: `xbar=${k(t, a, 2)}`,
            }),
            (0, v.jsx)(`text`, {
              x: 20,
              y: 24,
              textAnchor: `start`,
              fill: `var(--text-primary)`,
              className: `text-[11px]`,
              children: `s^2 ~ ${k(t, o, 3)}`,
            }),
          ],
        });
      }));
  }))();
}
R();
export {
  F as SampleVarianceCaption,
  I as SampleVarianceControls,
  L as SampleVarianceVisualization,
};
//# sourceMappingURL=visualization-d27aa4a9d721.js.map
