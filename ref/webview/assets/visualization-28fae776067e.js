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
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
  s as x,
  t as S,
} from "./model-d45c8c7b3dc6.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (s(),
      (C = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      (w = a()),
      (T = {
        constant: `var(--text-secondary)`,
        logarithmic: `var(--learning-block-color-green)`,
        linear: `var(--learning-block-color-blue)`,
        linearithmic: `var(--learning-block-color-orange)`,
        quadratic: `var(--learning-block-color-purple)`,
        exponential: `var(--learning-block-color-pink)`,
      }),
      (E = 432),
      (D = 304),
      (O = { left: 56, right: 328, top: 32, bottom: 232 }),
      (k = O.right - O.left),
      (A = O.bottom - O.top),
      (j = 120),
      (M = 2.5),
      (N = 3.5),
      (P = 2.6),
      (F = 3.8),
      (I = 4.8),
      (L = O.right + 12),
      (R = L + 6),
      (z = [1, 5, 10, 15, 20]),
      (B = (e) => O.left + ((e - v.min) / (v.max - v.min)) * k),
      (V = (e) => O.bottom - e * A),
      (H = (e) => {
        let t = [];
        for (let n = 0; n <= j; n += 1) {
          let r = v.min + ((v.max - v.min) * n) / j,
            i = B(r),
            a = V(y(b(e, r)));
          t.push(`${n === 0 ? `M` : `L`}${i.toFixed(2)} ${a.toFixed(2)}`);
        }
        return t.join(` `);
      }),
      (U = (e, t) =>
        t >= 1e4
          ? e.formatNumber(t, { notation: `compact`, maximumFractionDigits: 1 })
          : e.formatNumber(t, {
              maximumFractionDigits: +!Number.isInteger(t),
            })),
      (W = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = x(e);
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(p, {
            inputs: [
              {
                variable: `n`,
                variableFormat: `katex`,
                min: v.min,
                max: v.max,
                step: v.step,
                value: i.n,
                formatValueForInput: (e) => Math.round(e).toString(),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.bigOGrowthComparison.inputSizeAriaLabel`,
                  defaultMessage: `Input size n`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.bigOGrowthComparison.inputSizeAriaValue`,
                    defaultMessage: `Input size n equals {n}`,
                  },
                  { n: n.formatNumber(i.n) },
                ),
                onChange: (e) =>
                  t(x({ n: e }), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              },
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = x(e),
          a = _(i.n),
          o = a[0].referenceValue,
          s = a[a.length - 1].referenceValue;
        return (0, w.jsx)(d, {
          children: (0, w.jsx)(l, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.bigOGrowthComparison.caption`,
              defaultMessage: `At n = {n}, O(1) = {constantValue} and O(2ⁿ) = {exponentialValue}`,
              values: {
                n: n.formatNumber(i.n),
                constantValue: U(n, o),
                exponentialValue: U(n, s),
              },
            }),
          }),
        });
      }),
      (K = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          [s, c] = (0, C.useState)(null),
          l = x(e),
          u = i === `thumbnail`,
          d = (0, C.useMemo)(
            () => S.map((e) => ({ family: e, path: H(e) })),
            [],
          ),
          f = _(l.n),
          p = B(l.n),
          m = f[0],
          g = f[f.length - 1],
          A = a.formatMessage(
            {
              id: `learningBlock.bigOGrowthComparison.visualizationDescription`,
              defaultMessage: `Big O growth comparison at input size {n}. The representative constant function has value {constantValue}, while the representative exponential function has value {exponentialValue}. The vertical axis plots log base 2 of 1 plus f of n so all six curves remain visible.`,
            },
            {
              n: a.formatNumber(l.n),
              constantValue: U(a, m.referenceValue),
              exponentialValue: U(a, g.referenceValue),
            },
          ),
          j = (e) => {
            let t = e.currentTarget.getBoundingClientRect();
            if (t.width <= 0) return;
            let r = ((e.clientX - t.left) / t.width) * E,
              i = Math.round(v.min + ((r - O.left) / k) * (v.max - v.min)),
              a = x({ n: i });
            a.n !== l.n && n(a, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          W = (e) => {
            u || (e.currentTarget.setPointerCapture(e.pointerId), j(e));
          },
          G = (e) => {
            !u && e.currentTarget.hasPointerCapture(e.pointerId) && j(e);
          },
          K = (e) => {
            e.currentTarget.hasPointerCapture(e.pointerId) &&
              e.currentTarget.releasePointerCapture(e.pointerId);
          };
        return (0, w.jsxs)(`div`, {
          className: `flex h-full w-full min-w-0 flex-col items-center justify-center p-6`,
          children: [
            (0, w.jsxs)(`svg`, {
              viewBox: `0 0 ${E} ${D}`,
              width: `100%`,
              height: `100%`,
              preserveAspectRatio: `xMidYMid meet`,
              role: `img`,
              "aria-label": A,
              className: `min-h-0 max-w-full flex-1 select-none`,
              style: {
                cursor: u ? `default` : `ew-resize`,
                touchAction: `none`,
              },
              onPointerDown: W,
              onPointerMove: G,
              onPointerUp: K,
              onPointerCancel: K,
              onPointerLeave: () => c(null),
              children: [
                (0, w.jsx)(`title`, { children: A }),
                (0, w.jsx)(h, {
                  "data-big-o-stroke": `axis`,
                  from: { x: O.left, y: O.bottom },
                  to: { x: O.right, y: O.bottom },
                  variant: `solidNeutral`,
                }),
                z.map((e) => {
                  let t = B(e);
                  return u
                    ? null
                    : (0, w.jsx)(
                        `text`,
                        {
                          x: t,
                          y: O.bottom + 16,
                          textAnchor: `middle`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          "aria-hidden": `true`,
                          children: a.formatNumber(e, {
                            maximumFractionDigits: 0,
                          }),
                        },
                        e,
                      );
                }),
                u
                  ? null
                  : (0, w.jsxs)(w.Fragment, {
                      children: [
                        (0, w.jsx)(`text`, {
                          x: (O.left + O.right) / 2,
                          y: O.bottom + 40,
                          textAnchor: `middle`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          children: `n`,
                        }),
                        (0, w.jsx)(`text`, {
                          x: 16,
                          y: (O.top + O.bottom) / 2,
                          textAnchor: `middle`,
                          transform: `rotate(-90 16 ${(O.top + O.bottom) / 2})`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          children: a.formatMessage({
                            id: `learningBlock.bigOGrowthComparison.yAxisLabel`,
                            defaultMessage: `log₂(1 + f(n))`,
                          }),
                        }),
                      ],
                    }),
                d.map(({ family: e, path: t }) => {
                  let n = s === e.key,
                    r = s !== null && !n;
                  return (0, w.jsx)(
                    `path`,
                    {
                      d: t,
                      fill: `none`,
                      stroke: T[e.key],
                      strokeWidth: u ? P : n ? N : M,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      opacity: r ? 0.22 : 0.96,
                      onPointerEnter: () => c(e.key),
                    },
                    e.key,
                  );
                }),
                u
                  ? null
                  : (0, w.jsxs)(w.Fragment, {
                      children: [
                        (0, w.jsx)(h, {
                          "data-big-o-stroke": `probe`,
                          from: { x: p, y: O.top },
                          to: { x: p, y: O.bottom },
                          variant: `guideDashed`,
                          "aria-hidden": `true`,
                        }),
                        f.map((e) =>
                          (0, w.jsx)(
                            `circle`,
                            {
                              cx: p,
                              cy: V(y(e.referenceValue)),
                              r: s === e.key ? I : F,
                              fill: T[e.key],
                              opacity: s !== null && s !== e.key ? 0.25 : 1,
                              onPointerEnter: () => c(e.key),
                            },
                            e.key,
                          ),
                        ),
                        S.map((e) => {
                          let t = V(y(b(e, v.max))),
                            n = s === e.key;
                          return (0, w.jsxs)(
                            `g`,
                            {
                              onPointerEnter: () => c(e.key),
                              opacity: s !== null && !n ? 0.25 : 1,
                              children: [
                                (0, w.jsx)(h, {
                                  "data-big-o-stroke": `leader-${e.key}`,
                                  from: { x: O.right, y: t },
                                  to: { x: L, y: t },
                                  variant: `solidAccent`,
                                  color: T[e.key],
                                  strokeWidth: n ? N : M,
                                }),
                                (0, w.jsx)(`text`, {
                                  x: R,
                                  y: t + 3.5,
                                  fill: T[e.key],
                                  className: `text-xs font-semibold`,
                                  children: e.label,
                                }),
                              ],
                            },
                            e.key,
                          );
                        }),
                      ],
                    }),
              ],
            }),
            u
              ? null
              : (0, w.jsx)(`p`, {
                  className: `mt-2 max-w-full shrink-0 px-4 text-center text-xs text-pretty`,
                  children: (0, w.jsx)(t, {
                    id: `learningBlock.bigOGrowthComparison.chartHint`,
                    defaultMessage: `Drag the plot to choose n.`,
                  }),
                }),
          ],
        });
      }));
  }))();
}
q();
export {
  G as BigOGrowthComparisonCaption,
  W as BigOGrowthComparisonControls,
  K as BigOGrowthComparisonVisualization,
};
//# sourceMappingURL=visualization-28fae776067e.js.map
