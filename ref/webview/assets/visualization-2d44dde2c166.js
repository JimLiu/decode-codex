import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as p, t as m } from "./learning-block-katex-c3eca68090f3.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as y,
  i as b,
  n as x,
  o as S,
  r as C,
  s as w,
  t as T,
} from "./model-85b44c5c18b6.js";
var E, D;
function O() {
  return (O = e(() => {
    ((E = `_cancellationStroke_15q7m_1`), (D = { cancellationStroke: E }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (c(),
      a(),
      r(),
      l(),
      h(),
      p(),
      _(),
      O(),
      S(),
      (k = o()),
      (A = { x2: `x^2`, x: `x`, unit: `1` }),
      (j = `size-10 sm:size-11`),
      (M = `size-6`),
      (N = {
        x2: `var(--learning-block-color-primary)`,
        x: `var(--learning-block-color-companion)`,
        unit: `var(--learning-block-color-third)`,
      }),
      (P = {
        viewBox: `0 0 100 100`,
        from: { x: 8, y: 92 },
        to: { x: 92, y: 8 },
      }),
      (F = (e) => Array.from({ length: e }, (e, t) => t)),
      (I = (e) => [
        {
          value: 0,
          label: e.formatMessage({
            id: `learningBlock.combiningLikeTermsTiles.step.build`,
            defaultMessage: `Build`,
          }),
        },
        {
          value: 1,
          label: e.formatMessage({
            id: `learningBlock.combiningLikeTermsTiles.step.group`,
            defaultMessage: `Group`,
          }),
        },
        {
          value: 2,
          label: e.formatMessage({
            id: `learningBlock.combiningLikeTermsTiles.step.combine`,
            defaultMessage: `Combine`,
          }),
        },
      ]),
      (L = (e) =>
        C.map((t, n) => ({
          value: n,
          label: String(n + 1),
          ariaLabel: e.formatMessage(
            {
              id: `learningBlock.combiningLikeTermsTiles.exampleAriaLabel`,
              defaultMessage: `Example {number}: {expression}`,
            },
            { number: n + 1, expression: t.shortLabel },
          ),
        }))),
      (R = ({ family: e, sign: n, cancelled: r = !1, compact: i = !1 }) => {
        let a = N[e];
        return (0, k.jsxs)(`span`, {
          "aria-hidden": !0,
          "data-algebra-tile": !0,
          "data-tile-family": e,
          style: {
            borderColor: a,
            backgroundColor: `color-mix(in srgb, ${a} ${n > 0 ? `22%` : `8%`}, var(--bg-primary))`,
          },
          className: t(
            `relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[5px] border-2 transition-opacity`,
            i ? M : j,
            n < 0 && `border-dashed`,
          ),
          children: [
            (0, k.jsx)(`span`, {
              className: `text-xs font-semibold`,
              children: n > 0 ? `+` : `−`,
            }),
            r
              ? (0, k.jsx)(`svg`, {
                  "aria-hidden": !0,
                  className: t(
                    D.cancellationStroke,
                    `pointer-events-none absolute inset-0 h-full w-full`,
                  ),
                  preserveAspectRatio: `none`,
                  viewBox: P.viewBox,
                  children: (0, k.jsx)(v, {
                    "data-cancellation-mark": !0,
                    "data-cancellation-shape": `square`,
                    color: a,
                    from: P.from,
                    to: P.to,
                    variant: `solidAccent`,
                  }),
                })
              : null,
          ],
        });
      }),
      (z = ({ count: e, family: t, sign: n, cancelled: r, compact: i }) =>
        (0, k.jsx)(k.Fragment, {
          children: F(e).map((e) =>
            (0, k.jsx)(
              R,
              { family: t, sign: n, cancelled: r, compact: i },
              `${t}-${n}-${r ? `cancelled` : `active`}-${e}`,
            ),
          ),
        })),
      (B = (e) => {
        let t = Math.abs(e.coefficient),
          n = A[e.family],
          r = e.family === `unit` ? String(t) : `${t === 1 ? `` : t}${n}`;
        return `${e.coefficient < 0 ? `-` : `+`}${r}`;
      }),
      (V = `grid-rows-[24px_minmax(140px,1fr)] gap-2 px-2`),
      (H = `grid h-full min-h-0 min-w-0`),
      (U = ({ family: e }) =>
        (0, k.jsx)(`div`, {
          className: `flex h-6 items-center justify-center`,
          children: (0, k.jsx)(m, {
            className: `text-xs font-semibold`,
            latex: A[e],
          }),
        })),
      (W = ({ children: e }) =>
        (0, k.jsx)(`div`, {
          className: `flex h-full w-full max-w-[640px] min-w-0 flex-col justify-center`,
          children: e,
        })),
      (G = ({ terms: e, compact: n = !1 }) => {
        let r =
          e.length === 4 ? `mx-auto max-w-[320px] grid-cols-2` : `grid-cols-3`;
        return (0, k.jsx)(W, {
          children: (0, k.jsx)(`div`, {
            className: t(
              `grid w-full content-center place-items-center`,
              n ? `h-[112px] gap-1` : `h-[204px] gap-2`,
              r,
            ),
            children: e.map((e, r) =>
              (0, k.jsxs)(
                `div`,
                {
                  "data-term-cell": !0,
                  className: t(
                    `grid w-full min-w-0 place-items-center`,
                    n
                      ? `min-h-[48px] grid-rows-[16px_1fr] gap-0`
                      : `min-h-[92px] grid-rows-[24px_1fr] gap-1`,
                  ),
                  children: [
                    (0, k.jsx)(`div`, {
                      className: t(`flex items-center`, n ? `h-4` : `h-6`),
                      children: (0, k.jsx)(m, {
                        className: `text-xs font-semibold`,
                        latex: B(e),
                      }),
                    }),
                    (0, k.jsx)(`div`, {
                      className: `flex min-h-16 max-w-[128px] flex-wrap content-center items-end justify-center gap-1`,
                      children: (0, k.jsx)(z, {
                        count: Math.abs(e.coefficient),
                        family: e.family,
                        sign: e.coefficient < 0 ? -1 : 1,
                        compact: n,
                      }),
                    }),
                  ],
                },
                `${e.family}-${e.coefficient}-${r}`,
              ),
            ),
          }),
        });
      }),
      (K = ({ analysis: e, compact: n = !1 }) =>
        (0, k.jsx)(W, {
          children: (0, k.jsx)(`div`, {
            className: t(`grid grid-cols-3`, n ? `h-[112px]` : `h-[204px]`),
            children: b.map((r) => {
              let i = e.families[r];
              return (0, k.jsxs)(
                `div`,
                {
                  "data-family-column": r,
                  className: t(
                    H,
                    n ? `grid-rows-[20px_minmax(0,1fr)] gap-0 px-1` : V,
                    r !== `x2` && `border-token-border-default border-s`,
                  ),
                  children: [
                    (0, k.jsx)(U, { family: r }),
                    (0, k.jsxs)(`div`, {
                      "data-grouped-family-tiles": !0,
                      className: `flex min-h-0 max-w-full flex-wrap content-center items-center justify-center gap-1`,
                      children: [
                        i.positiveCount > 0
                          ? (0, k.jsx)(z, {
                              count: i.positiveCount,
                              family: r,
                              sign: 1,
                              compact: n,
                            })
                          : null,
                        i.negativeCount > 0
                          ? (0, k.jsx)(z, {
                              count: i.negativeCount,
                              family: r,
                              sign: -1,
                              compact: n,
                            })
                          : null,
                      ],
                    }),
                  ],
                },
                r,
              );
            }),
          }),
        })),
      (q = ({ family: e, compact: t }) =>
        (0, k.jsxs)(`div`, {
          className: `flex items-center justify-center gap-1`,
          children: [
            (0, k.jsx)(R, { family: e, sign: 1, cancelled: !0, compact: t }),
            (0, k.jsx)(R, { family: e, sign: -1, cancelled: !0, compact: t }),
          ],
        })),
      (J = ({ count: e, family: t, compact: n }) =>
        (0, k.jsx)(`div`, {
          className: `flex max-w-full flex-wrap items-center justify-center gap-1`,
          children: F(e).map((e) =>
            (0, k.jsx)(q, { family: t, compact: n }, `${t}-pair-${e}`),
          ),
        })),
      (Y = ({ analysis: e, compact: n = !1 }) =>
        (0, k.jsx)(W, {
          children: (0, k.jsx)(`div`, {
            className: t(`grid grid-cols-3`, n ? `h-[112px]` : `h-[204px]`),
            children: b.map((r) => {
              let i = e.families[r];
              return (0, k.jsxs)(
                `div`,
                {
                  "data-family-column": r,
                  className: t(
                    H,
                    n ? `grid-rows-[24px_88px] gap-0 px-1` : V,
                    r !== `x2` && `border-token-border-default border-s`,
                  ),
                  children: [
                    (0, k.jsx)(U, { family: r }),
                    (0, k.jsxs)(`div`, {
                      className: `flex min-h-0 flex-col items-center justify-center gap-1`,
                      children: [
                        i.zeroPairs > 0
                          ? (0, k.jsx)(J, {
                              count: i.zeroPairs,
                              family: r,
                              compact: n,
                            })
                          : null,
                        i.remainingPositive > 0
                          ? (0, k.jsx)(`div`, {
                              className: `flex w-full max-w-full flex-wrap items-end justify-center gap-1`,
                              children: (0, k.jsx)(z, {
                                count: i.remainingPositive,
                                family: r,
                                sign: 1,
                                compact: n,
                              }),
                            })
                          : null,
                        i.remainingNegative > 0
                          ? (0, k.jsx)(`div`, {
                              className: `flex w-full max-w-full flex-wrap items-end justify-center gap-1`,
                              children: (0, k.jsx)(z, {
                                count: i.remainingNegative,
                                family: r,
                                sign: -1,
                                compact: n,
                              }),
                            })
                          : null,
                      ],
                    }),
                  ],
                },
                r,
              );
            }),
          }),
        })),
      (X = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          r = w(e),
          a = L(n),
          o = I(n),
          c = n.formatMessage({
            id: `learningBlock.combiningLikeTermsTiles.control.example`,
            defaultMessage: `Example`,
          }),
          l = n.formatMessage({
            id: `learningBlock.combiningLikeTermsTiles.control.step`,
            defaultMessage: `Step`,
          }),
          u = o[r.stepIndex].label;
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(g, {
            inputs: [
              {
                ariaLabel: c,
                min: T.min,
                max: T.max,
                step: T.step,
                value: r.exampleIndex,
                options: a,
                variable: c,
                variableFormat: `text`,
                onChange: (e) =>
                  t(
                    { exampleIndex: e, stepIndex: x.defaultValue },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: l,
                ariaValueText: u,
                min: x.min,
                max: x.max,
                step: x.step,
                sliderStyle: `stepped`,
                value: r.stepIndex,
                showValueInput: !1,
                onChange: (e) =>
                  t(
                    { ...r, stepIndex: e },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = i(),
          r = y(e),
          a = I(t)[r.stepIndex].label,
          o =
            r.stepIndex === 0
              ? t.formatMessage({
                  id: `learningBlock.combiningLikeTermsTiles.caption.build`,
                  defaultMessage: `Matching x², x, and unit tiles are like terms, so only matching families can combine.`,
                })
              : r.stepIndex === 1
                ? t.formatMessage({
                    id: `learningBlock.combiningLikeTermsTiles.caption.group`,
                    defaultMessage: `Group matching x², x, and unit tiles into like-term families; unlike families stay separate.`,
                  })
                : (0, k.jsx)(n, {
                    id: `learningBlock.combiningLikeTermsTiles.caption.combine`,
                    defaultMessage: `Each positive-negative pair makes zero, so the remaining like-term totals form <result></result>.`,
                    values: {
                      result: () => (0, k.jsx)(m, { latex: r.simplifiedLatex }),
                    },
                  });
        return (0, k.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, k.jsx)(u, { variant: `title`, children: a }),
            (0, k.jsx)(u, { children: o }),
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: n }) => {
        "use forget";
        let r = i(),
          a = y(e),
          o = n === `thumbnail`,
          s = a.stepIndex,
          c = I(r),
          l = c[s]?.label ?? c[0].label,
          u = r.formatMessage(
            {
              id: `learningBlock.combiningLikeTermsTiles.familySummary`,
              defaultMessage: `{xSquared} tiles: {x2Sum}. {x} tiles: {xSum}. Unit tiles: {unitSum}.`,
            },
            {
              xSquared: `x²`,
              x: `x`,
              x2Sum: a.coefficientSums.x2,
              xSum: a.coefficientSums.x,
              unitSum: a.coefficientSums.unit,
            },
          ),
          d = r.formatMessage(
            {
              id: `learningBlock.combiningLikeTermsTiles.visualizationDescription`,
              defaultMessage: `Combining like terms with algebra tiles. Original expression: {original}. Current step: {step}. {familySummary}. Simplified expression: {simplified}.`,
            },
            {
              original: a.originalPlain,
              step: l,
              familySummary: u,
              simplified: a.simplifiedPlain,
            },
          );
        return (0, k.jsx)(`div`, {
          className: t(
            `text-token-text-primary flex w-full min-w-0 flex-col items-center`,
            o
              ? `h-[128px] gap-2 p-2`
              : `h-[236px] gap-2 px-4 pt-4 pb-4 learning-block-wide-safe-spacing`,
          ),
          role: `img`,
          "aria-label": d,
          children:
            s === 0
              ? (0, k.jsx)(G, { terms: a.example.terms, compact: o })
              : s === 1
                ? (0, k.jsx)(K, { analysis: a, compact: o })
                : (0, k.jsx)(Y, { analysis: a, compact: o }),
        });
      }));
  }))();
}
$();
export {
  Z as CombiningLikeTermsTilesCaption,
  X as CombiningLikeTermsTilesControls,
  Q as CombiningLikeTermsTilesVisualization,
};
//# sourceMappingURL=visualization-2d44dde2c166.js.map
