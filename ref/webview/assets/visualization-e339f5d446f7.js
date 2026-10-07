import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as h,
  n as g,
  o as _,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  a as v,
  i as y,
  n as b,
  r as x,
  t as S,
} from "./model-77d9e549209a.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      (C = r()),
      t(),
      g(),
      s(),
      d(),
      p(),
      y(),
      x(),
      (w = i()),
      (T = S),
      (E = v.parameters.r),
      (D = { baseMin: -2, baseMax: 2, step: 0.25 }),
      (O = { baseMin: -2, baseMax: 2, step: 0.05 }),
      (k = 384),
      (A = 224),
      (j = { left: 60, right: 324, top: 8, bottom: 120 }),
      (M = 7),
      (N = 176),
      (P = 28),
      (F = 24),
      (I = 40),
      (L = 60),
      (R = (e) => {
        if (!Number.isFinite(e)) return ``;
        let [t, n = ``] = e
          .toFixed(6)
          .replace(/0+$/, ``)
          .replace(/\.$/, ``)
          .split(`.`);
        return `${t}.${n.padEnd(2, `0`)}`;
      }),
      (z = (e, t, n = 4) => {
        let r = Math.abs(t),
          i = r !== 0 && (r >= 1e4 || r < 0.001);
        return e.formatNumber(t, {
          maximumFractionDigits: i ? 2 : n,
          minimumFractionDigits: 0,
          notation: i ? `scientific` : `standard`,
          useGrouping: !1,
        });
      }),
      (B = (e, t, n) => {
        switch (t) {
          case `zero`:
            return e.formatMessage({
              id: `learningBlock.geometricSeries.zeroStatus`,
              defaultMessage: `All partial sums equal 0`,
            });
          case `convergent`:
            return e.formatMessage({
              id: `learningBlock.geometricSeries.convergentStatus`,
              defaultMessage: `Partial sums converge`,
            });
          case `linear-divergence`:
            return e.formatMessage(
              {
                id: `learningBlock.geometricSeries.linearDivergenceStatus`,
                defaultMessage: `Partial sums diverge to {direction}`,
              },
              { direction: n > 0 ? `+∞` : `-∞` },
            );
          case `two-cycle`:
            return e.formatMessage(
              {
                id: `learningBlock.geometricSeries.twoCycleStatus`,
                defaultMessage: `Partial sums diverge; alternate between 0 and {a}`,
              },
              { a: z(e, n) },
            );
          case `alternating-divergence`:
            return e.formatMessage({
              id: `learningBlock.geometricSeries.alternatingDivergenceStatus`,
              defaultMessage: `Partial sums diverge; oscillations grow without bound`,
            });
          case `unbounded`:
            return e.formatMessage(
              {
                id: `learningBlock.geometricSeries.unboundedStatus`,
                defaultMessage: `Partial sums diverge to {direction}`,
              },
              { direction: n > 0 ? `+∞` : `-∞` },
            );
        }
      }),
      (V = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          { inputSelectorProps: o, safeValue: s } = h({
            allowed: T,
            control: D,
            options: { maxFractionDigits: 6 },
            value: e.a,
            valuesVersion: t,
            onChange: (e) => {
              (0, C.startTransition)(() => {
                r(
                  (t) => ({ ...t, a: e }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
          }),
          { inputSelectorProps: c, safeValue: u } = h({
            allowed: E,
            control: O,
            options: { maxFractionDigits: 6 },
            value: e.r,
            valuesVersion: t,
            onChange: (e) => {
              (0, C.startTransition)(() => {
                r(
                  (t) => ({ ...t, r: e }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
          });
        return (0, w.jsx)(l, {
          children: (0, w.jsx)(f, {
            inputs: [
              {
                variable: `a`,
                ariaLabel: i.formatMessage(
                  {
                    id: `learningBlock.geometricSeries.firstTermControl`,
                    defaultMessage: `First term {variable}`,
                  },
                  { variable: `a` },
                ),
                ...o,
                displayValue: s,
                formatValueForInput: R,
              },
              {
                variable: `r`,
                ariaLabel: i.formatMessage(
                  {
                    id: `learningBlock.geometricSeries.commonRatioControl`,
                    defaultMessage: `Common ratio {variable}`,
                  },
                  { variable: `r` },
                ),
                ...c,
                displayValue: u,
                formatValueForInput: R,
              },
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = b(e);
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(c, { children: B(t, r.status, r.values.a) }),
        });
      }),
      (U = (e, t) => {
        let n = [
            0,
            ...e.filter(Number.isFinite),
            ...t.filter((e) => e != null && Number.isFinite(e)),
          ],
          r = Math.min(...n),
          i = Math.max(...n),
          a = i - r,
          o = a > 0 ? a * 0.14 : Math.max(Math.abs(i) * 0.2, 1);
        return { min: r - o, max: i + o };
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, C.useDeferredValue)(e),
          { bounds: a, safeValue: o } = _({
            allowed: T,
            control: D,
            options: { maxFractionDigits: 6 },
            value: i.a,
          }),
          s = b({ ...i, a: o }),
          c = [a.min, a.max].map((e) => b({ a: e, r: s.values.r })),
          l = t === `thumbnail`,
          u = B(r, s.status, s.values.a),
          d = U(
            c.flatMap((e) => e.partialSums),
            c.map((e) => e.limit),
          ),
          f = (e) => j.left + (e / 12) * (j.right - j.left),
          p = (e) =>
            j.bottom - ((e - d.min) / (d.max - d.min)) * (j.bottom - j.top),
          h = p(0),
          g = s.terms.slice(0, M),
          v = Math.max(
            1e-12,
            ...c.flatMap((e) => e.terms.slice(0, M).map((e) => Math.abs(e))),
          ),
          y = r.formatMessage(
            {
              id: `learningBlock.geometricSeries.visualizationDescription`,
              defaultMessage: `Geometric series with first term {firstTermVariable} equal to {a} and common ratio {ratioVariable} equal to {r}. {status}. The chart shows {partialSumVariable} from {indexVariable} equal to 0 through {count}. The bars show terms {termFormula} from {termIndexVariable} equal to 0 through {lastTermIndex}.`,
            },
            {
              firstTermVariable: `a`,
              a: z(r, s.values.a),
              ratioVariable: `r`,
              r: z(r, s.values.r),
              status: u,
              partialSumVariable: `S_n`,
              indexVariable: `n`,
              count: 12,
              termFormula: `ar^k`,
              termIndexVariable: `k`,
              lastTermIndex: 6,
            },
          ),
          x = s.limit == null ? null : `limₙ→∞ Sₙ = ${z(r, s.limit)}`;
        return (0, w.jsx)(`div`, {
          className: `flex h-full w-full min-w-0 flex-col items-center justify-center p-6`,
          children: (0, w.jsxs)(`svg`, {
            viewBox: `0 0 ${k} ${A}`,
            role: `img`,
            "aria-label": y,
            className: `min-h-0 w-full max-w-[560px] flex-1 overflow-visible`,
            children: [
              (0, w.jsx)(m, {
                from: { x: j.left, y: j.top },
                to: { x: j.left, y: j.bottom },
                variant: `solidNeutral`,
              }),
              l
                ? null
                : (0, w.jsx)(m, {
                    "data-geometric-series-axis": `horizontal`,
                    from: { x: j.left, y: j.bottom },
                    to: { x: j.right, y: j.bottom },
                    variant: `solidNeutral`,
                  }),
              (0, w.jsx)(m, {
                from: { x: j.left, y: h },
                to: { x: j.right, y: h },
                variant: `guideDashed`,
              }),
              [0, 4, 8, 12].map((e) =>
                (0, w.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, w.jsx)(m, {
                        from: { x: f(e), y: j.bottom },
                        to: { x: f(e), y: j.bottom + 4 },
                        variant: `solidNeutral`,
                      }),
                      l
                        ? null
                        : (0, w.jsx)(`text`, {
                            x: f(e),
                            y: j.bottom + 15,
                            textAnchor: `middle`,
                            fill: `var(--text-secondary)`,
                            className: `text-xs`,
                            children: e,
                          }),
                    ],
                  },
                  e,
                ),
              ),
              l
                ? null
                : (0, w.jsx)(`text`, {
                    x: j.right + 10,
                    y: j.bottom + 3,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    className: `text-xs`,
                    children: `n`,
                  }),
              l
                ? null
                : (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(`text`, {
                        x: j.left + 4,
                        y: j.top + 12,
                        textAnchor: `start`,
                        fill: `var(--text-secondary)`,
                        className: `text-xs`,
                        children: z(r, d.max, 2),
                      }),
                      (0, w.jsx)(`text`, {
                        x: j.left + 4,
                        y: j.bottom - 4,
                        textAnchor: `start`,
                        fill: `var(--text-secondary)`,
                        className: `text-xs`,
                        children: z(r, d.min, 2),
                      }),
                    ],
                  }),
              s.limit == null
                ? null
                : (0, w.jsxs)(`g`, {
                    children: [
                      (0, w.jsx)(m, {
                        from: { x: j.left, y: p(s.limit) },
                        to: { x: j.right, y: p(s.limit) },
                        variant: `guideDashed`,
                        color: `var(--learning-block-color-companion)`,
                        strokeWidth: 1.5,
                        dashArray: `5 4`,
                        opacity: 0.9,
                      }),
                      l
                        ? null
                        : (0, w.jsx)(`text`, {
                            x: j.right - 3,
                            y: p(s.limit) - 5,
                            textAnchor: `end`,
                            fill: `var(--learning-block-color-companion)`,
                            className: `text-xs font-semibold`,
                            children: x,
                          }),
                    ],
                  }),
              s.partialSums.slice(0, -1).map((e, t) =>
                (0, w.jsx)(
                  m,
                  {
                    from: { x: f(t), y: p(e) },
                    to: { x: f(t + 1), y: p(s.partialSums[t + 1]) },
                    variant: `solidAccent`,
                    color: `var(--learning-block-color-primary)`,
                    strokeWidth: l ? 2.8 : 2.3,
                  },
                  `partial-sum-segment-${t}`,
                ),
              ),
              s.partialSums.map((e, t) =>
                (0, w.jsx)(
                  `circle`,
                  {
                    cx: f(t),
                    cy: p(e),
                    r: l ? 2.6 : 2.9,
                    fill: `var(--learning-block-color-primary)`,
                  },
                  t,
                ),
              ),
              l
                ? null
                : (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(m, {
                        from: { x: j.left, y: N },
                        to: { x: j.right, y: N },
                        variant: `solidNeutral`,
                      }),
                      (0, w.jsx)(`text`, {
                        x: k / 2,
                        y: 144,
                        textAnchor: `middle`,
                        fill: `var(--text-secondary)`,
                        className: `text-xs`,
                        children: `a rᵏ`,
                      }),
                      g.map((e, t) => {
                        let n = e === 0 ? 0 : (Math.abs(e) / v) * P,
                          i = e >= 0 ? N - n : N;
                        return (0, w.jsxs)(
                          `g`,
                          {
                            children: [
                              n > 0
                                ? (0, w.jsx)(`rect`, {
                                    x: L + t * I,
                                    y: i,
                                    width: F,
                                    height: n,
                                    rx: `2`,
                                    fill: `var(--learning-block-color-primary)`,
                                    opacity: 0.82,
                                  })
                                : null,
                              (0, w.jsx)(`text`, {
                                x: L + t * I + F / 2,
                                y: 216,
                                textAnchor: `middle`,
                                fill: `var(--text-secondary)`,
                                className: `text-xs`,
                                children: z(r, e, 2),
                              }),
                            ],
                          },
                          t,
                        );
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
G();
export {
  H as GeometricSeriesCaption,
  V as GeometricSeriesControls,
  W as GeometricSeriesVisualization,
};
//# sourceMappingURL=visualization-e339f5d446f7.js.map
