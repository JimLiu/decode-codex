import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as v, n as y } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  a as b,
  c as x,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
} from "./model-bc3413504a24.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (c(),
      (O = a()),
      r(),
      y(),
      l(),
      m(),
      g(),
      S(),
      E(),
      (k = o()),
      (A = 4),
      (j = 200),
      (M = 90),
      (N = 0.001),
      (P = {
        axis: `var(--border-heavy)`,
        curve: `var(--learning-block-color-primary)`,
        critical: `var(--learning-block-color-companion)`,
        observed: `var(--learning-block-color-primary)`,
      }),
      (F = (e) => {
        let t = Math.abs(e);
        return t <= A ? e : Math.sign(e) * (A + Math.log1p(t - A));
      }),
      (I = (e) => {
        let t = Math.abs(e);
        return t <= A ? e : Math.sign(e) * (A + Math.expm1(t - A));
      }),
      (L = (e, t) => {
        let n = I(e),
          r = Math.abs(e) <= A ? 1 : Math.exp(Math.abs(e) - A);
        return w(n, t) * r;
      }),
      (R = (e, t, n = 2) => {
        let r = Math.abs(t) < 0.5 * 10 ** -n ? 0 : t;
        return e.formatNumber(r, { maximumFractionDigits: n, useGrouping: !1 });
      }),
      (z = (e, t, n = 2) => R(e, t, n).replaceAll(`,`, `{,}`)),
      (B = (e, t) =>
        t < N
          ? { comparison: `<`, value: R(e, N, 3) }
          : { comparison: `=`, value: R(e, t, 3) }),
      (V = (e, t, n, r) =>
        Array.from({ length: r + 1 }, (i, a) => {
          let o = e + (a / r) * (t - e);
          return { x: o, y: L(o, n) };
        })),
      (H = (e, t, n, r, i) => ({
        points: [{ x: e, y: 0 }, ...V(e, t, n, M), { x: t, y: 0 }],
        fill: r,
        opacity: i,
        stroke: `transparent`,
      })),
      (U = (e, t, n) =>
        e === `greater`
          ? [[t, n]]
          : e === `less`
            ? [[-n, -t]]
            : [
                [-n, -t],
                [t, n],
              ]),
      (W = ({ values: e, setValues: t }) => {
        let r = i(),
          a = b(e),
          { inputSelectorProps: o } = v({
            allowed: x.parameters.sample_mean,
            control: { baseMin: D.min, baseMax: D.max, step: D.step },
            value: a.sample_mean,
            onChange: (e) =>
              t(
                (t) => ({ ...t, sample_mean: e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
          });
        return (0, k.jsx)(d, {
          screenReaderContent: (0, k.jsx)(n, {
            id: `learningBlock.oneSampleTTest.controlsDescription`,
            defaultMessage: `Adjust the observed sample mean and sample size. The observed t statistic, its tail probability, and the decision update while the hypothesized mean and sample standard deviation stay fixed.`,
          }),
          children: (0, k.jsx)(`div`, {
            className: `rounded-md focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--learning-block-color-accent)]`,
            children: (0, k.jsx)(h, {
              inputs: [
                {
                  ...o,
                  displayValue: a.sample_mean,
                  formatValueForInput: (e) => R(r, e, 2),
                  parseInputValue: (e) =>
                    Number.parseFloat(e.trim().replace(`,`, `.`)),
                  variable: `\\bar{x}`,
                  variableFormat: `katex`,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.oneSampleTTest.sampleMeanControl`,
                    defaultMessage: `Observed sample mean`,
                  }),
                },
                p(`sample_size`, C, a, t, {
                  variable: `n`,
                  variableFormat: `katex`,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.oneSampleTTest.sampleSizeControl`,
                    defaultMessage: `Sample size`,
                  }),
                }),
              ],
            }),
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        let r = i(),
          a = T(e),
          {
            criticalMagnitude: o,
            degreesOfFreedom: s,
            pValue: c,
            reject: l,
            tStatistic: u,
          } = a,
          { alternative: d, significance_level: f } = a.values,
          p = t === `thumbnail`,
          m = F(u),
          h = F(o),
          g = Math.max(p ? 4.5 : 5, h + (p ? 0.7 : 1.1)),
          v = Math.min(g - 0.55, Math.max(-g + 0.55, m)),
          y = Math.max(Math.abs(u), o) > 4,
          b = U(d, h, g),
          x =
            d === `greater`
              ? [[v, g]]
              : d === `less`
                ? [[-g, v]]
                : U(d, Math.abs(v), g),
          S = (0, O.useMemo)(() => V(-g, g, s, j), [s, g]),
          C = R(r, N, 3),
          w =
            c < N
              ? r.formatMessage(
                  {
                    id: `learningBlock.oneSampleTTest.pValueBelowThreshold`,
                    defaultMessage: `less than {threshold}`,
                  },
                  { threshold: C },
                )
              : R(r, c, 3),
          E = r.formatMessage(
            {
              id: `learningBlock.oneSampleTTest.visualizationDescription`,
              defaultMessage: `Student t distribution with {dfCount, plural, one {{df} degree of freedom} other {{df} degrees of freedom}}. The observed t statistic is {t}; the {alternative, select, twoSided {two-sided} greater {right-tailed} less {left-tailed} other {selected}} p-value is {p}. At significance level {alpha}, {decision, select, reject {reject the null hypothesis} other {fail to reject the null hypothesis}}.{compressed, select, yes { The outer parts of the t axis are compressed.} other {}}`,
            },
            {
              df: R(r, s, 0),
              dfCount: s,
              t: R(r, u),
              alternative: d === `two-sided` ? `twoSided` : d,
              p: w,
              alpha: R(r, f, 3),
              decision: l ? `reject` : `fail`,
              compressed: y ? `yes` : `no`,
            },
          ),
          D = [
            ...x.map(([e, t]) => H(e, t, s, P.observed, p ? 0.62 : 0.3)),
            ...b.map(([e, t]) => H(e, t, s, P.critical, p ? 0.5 : 0.36)),
          ],
          M = [
            ...x.map(([e, t]) => ({
              from: { x: e, y: 0.035 },
              to: { x: t, y: 0.035 },
              stroke: P.observed,
              strokeWidth: p ? 4 : 3.5,
            })),
            ...b.map(([e, t]) => ({
              from: { x: e, y: -0.045 },
              to: { x: t, y: -0.045 },
              stroke: P.critical,
              strokeWidth: p ? 4 : 3.5,
              strokeDasharray: p ? void 0 : `6 3`,
            })),
            ...b.map(([e, t]) => {
              let n = e === -g ? t : e;
              return {
                from: { x: n, y: -0.06 },
                to: { x: n, y: L(n, s) },
                kind: `guide`,
                stroke: P.critical,
                strokeWidth: p ? 1.5 : 2,
                strokeDasharray: `5 4`,
              };
            }),
            {
              from: { x: v, y: -0.08 },
              to: { x: v, y: p ? 0.92 : 1.02 },
              stroke: P.observed,
              strokeWidth: p ? 2.6 : 2.8,
            },
            ...(y && !p
              ? [-4, A].flatMap((e) => [
                  {
                    from: { x: e - 0.11, y: -0.015 },
                    to: { x: e - 0.02, y: 0.06 },
                    stroke: P.axis,
                    strokeWidth: 1.5,
                  },
                  {
                    from: { x: e + 0.02, y: -0.015 },
                    to: { x: e + 0.11, y: 0.06 },
                    stroke: P.axis,
                    strokeWidth: 1.5,
                  },
                ])
              : []),
          ],
          z = {
            fill: `transparent`,
            radius: 0,
            stroke: `transparent`,
            strokeWidth: 0,
          },
          B = p
            ? []
            : [
                {
                  x: 0,
                  y: 0,
                  label: `0`,
                  labelPosition: `below`,
                  labelStyle: `foreground_text`,
                  labelFontSize: 13,
                  appearance: z,
                },
                ...b.map(([e, t]) => {
                  let n = e === -g ? t : e;
                  return {
                    x: n,
                    y: 0,
                    label: R(r, I(n)),
                    labelPosition: `below`,
                    labelStyle: `foreground_text`,
                    labelFontSize: 13,
                    appearance: z,
                  };
                }),
                {
                  x: v,
                  y: 0,
                  appearance: {
                    fill: P.observed,
                    radius: 3.5,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: 1.5,
                  },
                },
                {
                  x: v,
                  y: 1.02,
                  label: R(r, u),
                  variableName: `t`,
                  labelStyle: `derived_pill`,
                  appearance: z,
                },
              ],
          W = [
            {
              id: `student-t-distribution`,
              kind: `polyline`,
              points: S,
              stroke: P.curve,
              strokeWidth: p ? 3.5 : 3,
            },
          ];
        return (0, k.jsx)(`div`, {
          className: `text-token-text-primary relative w-full ${p ? `h-full p-1` : ``}`,
          children: (0, k.jsxs)(`div`, {
            className: `relative w-full ${p ? `h-full min-h-0` : ``}`,
            children: [
              p
                ? (0, k.jsx)(`span`, {
                    className: `text-token-text-secondary absolute top-1 left-1/2 z-10 -translate-x-1/2 text-xs font-semibold`,
                    children: `t`,
                  })
                : (0, k.jsx)(`div`, {
                    className: `text-token-text-secondary absolute top-0 left-1/2 z-10 -translate-x-1/2 text-center text-xs font-semibold whitespace-nowrap`,
                    children: (0, k.jsx)(n, {
                      id: `learningBlock.oneSampleTTest.degreesOfFreedom`,
                      defaultMessage: `t distribution · df = {df} · α = {alpha}`,
                      values: { alpha: R(r, f, 3), df: R(r, s, 0) },
                    }),
                  }),
              (0, k.jsx)(_, {
                presentationMode: t,
                viewport: {
                  mode: `bounds`,
                  bounds: { xMin: -g, xMax: g, yMin: -0.22, yMax: 1.23 },
                  equalScale: !1,
                  paddingUnits: 0,
                  refreshOnDataChange: !0,
                },
                series: W,
                polygons: D,
                segments: M,
                points: B,
                showAxisLabels: !1,
                showCoordinateTooltip: !1,
                ariaLabel: E,
              }),
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        let n = i(),
          r = T(e),
          {
            sample_mean: a,
            sample_size: o,
            sample_standard_deviation: s,
            hypothesized_mean: c,
          } = r.values,
          l = B(n, r.pValue),
          d = `t=\\frac{${z(n, a)}-${z(n, c)}}{${z(n, s)}/\\sqrt{${o}}}=\\frac{${z(n, a - c)}}{${z(n, r.standardError, 3)}}=${z(n, r.tStatistic)}`,
          p = n.formatMessage(
            r.reject
              ? t({
                  id: `learningBlock.oneSampleTTest.rejectDecision`,
                  defaultMessage: `p {comparison} {pValue}; reject H₀`,
                })
              : t({
                  id: `learningBlock.oneSampleTTest.failDecision`,
                  defaultMessage: `p {comparison} {pValue}; fail to reject H₀`,
                }),
            { comparison: l.comparison, pValue: l.value },
          );
        return (0, k.jsxs)(f, {
          children: [
            (0, k.jsx)(u, { format: `katex`, content: d }),
            (0, k.jsx)(u, { content: p }),
          ],
        });
      }));
  }))();
}
q();
export {
  K as OneSampleTTestCaption,
  W as OneSampleTTestControls,
  G as OneSampleTTestVisualization,
};
//# sourceMappingURL=visualization-f82f70fa26e7.js.map
