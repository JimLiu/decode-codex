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
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
  s as x,
  t as S,
} from "./model-3791234ec878.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (s(),
      (C = i()),
      n(),
      m(),
      f(),
      c(),
      y(),
      (w = a()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-accent-surface)`),
      (O = `color-mix(in srgb, var(--learning-block-color-primary) 60%, var(--text-primary))`),
      (k = `color-mix(in srgb, var(--learning-block-color-companion) 60%, var(--text-primary))`),
      (A = _(S.max)),
      (j = ({ term: e }) =>
        (0, w.jsxs)(`span`, {
          className: `inline-flex items-baseline text-xs whitespace-nowrap`,
          children: [
            (0, w.jsx)(p, { latex: `a^{${e.aPower}}`, style: { color: O } }),
            (0, w.jsx)(p, { latex: `b^{${e.bPower}}`, style: { color: k } }),
          ],
        })),
      (M = ({ values: e }) =>
        (0, w.jsx)(d, {
          children: (0, w.jsx)(l, { content: b(x(e).n), format: `katex` }),
        })),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = x(e),
          a = r(),
          s = a.formatMessage({
            id: `learningBlock.binomialTheoremPascalTriangle.powerN`,
            defaultMessage: `Exponent n`,
          }),
          c = a.formatMessage(
            {
              id: `learningBlock.binomialTheoremPascalTriangle.powerValue`,
              defaultMessage: `Exponent n equals {n}`,
            },
            { n: i.n },
          );
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.binomialTheoremPascalTriangle.controlsDescription`,
            defaultMessage: `The n slider selects a small whole-number exponent. Row n of Pascal's triangle supplies the coefficients for the expansion of open parenthesis a plus b close parenthesis to the nth power.`,
          }),
          children: (0, w.jsx)(h, {
            inputs: [
              {
                variable: `n`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: i.n,
                formatValueForInput: (e) => String(Math.round(e)),
                ariaLabel: s,
                ariaValueText: c,
                onChange: (e) =>
                  n(
                    { ...i, n: Math.round(e) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ n: e, ariaLabel: t }) =>
        (0, w.jsx)(`div`, {
          className: `grid h-full w-full place-items-center p-6`,
          children: (0, w.jsx)(`svg`, {
            role: `img`,
            "aria-label": t,
            viewBox: `0 0 120 100`,
            className: `h-full w-full`,
            children: A.slice(0, e + 1).map((t, n) =>
              t.map((r, i) => {
                let a = 60 + (i - (t.length - 1) / 2) * 16,
                  o = 9 + n * 13,
                  s = n === e;
                return (0, w.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, w.jsx)(`circle`, {
                        cx: a,
                        cy: o,
                        r: s ? 6.1 : 5,
                        fill: s ? T : `transparent`,
                      }),
                      (0, w.jsx)(`text`, {
                        x: a,
                        y: o + 2.3,
                        textAnchor: `middle`,
                        fill: s ? `white` : `var(--text-primary)`,
                        className: `text-xs`,
                        children: r,
                      }),
                    ],
                  },
                  `${n}-${i}`,
                );
              }),
            ),
          }),
        })),
      (F = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          { n: s } = x(e),
          c = (0, C.useMemo)(() => v(s), [s]),
          [l, u] = (0, C.useState)(() => Math.min(2, s)),
          [d, f] = (0, C.useState)(null),
          [m, h] = (0, C.useState)(null);
        (0, C.useEffect)(() => {
          (u((e) => Math.min(e, s)), f(null), h(null));
        }, [s]);
        let _ = d ?? m ?? l,
          y = c[l] ?? c[0] ?? { k: 0, coefficient: 1, aPower: 0, bPower: 0 },
          b = a.formatMessage(
            {
              id: `learningBlock.binomialTheoremPascalTriangle.visualizationDescription`,
              defaultMessage: `Pascal's triangle through row six. Row {n} is selected, with coefficients {coefficients}. Coefficient {coefficient} at index k equals {k} is linked to the variable part a to the power {aPower} times b to the power {bPower}.`,
            },
            {
              n: s,
              coefficients: c.map((e) => e.coefficient).join(`, `),
              coefficient: y?.coefficient ?? 1,
              k: l,
              aPower: y?.aPower ?? 0,
              bPower: y?.bPower ?? 0,
            },
          );
        if (i === `thumbnail`) return (0, w.jsx)(P, { n: s, ariaLabel: b });
        let S = (e, t) => {
          (u(t),
            e !== s &&
              n({ n: e }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE));
        };
        return (0, w.jsx)(`div`, {
          role: `group`,
          "aria-label": b,
          onPointerLeave: () => f(null),
          onPointerCancel: () => f(null),
          className: `flex h-full min-h-0 w-full items-center justify-center overflow-auto p-6`,
          children: (0, w.jsxs)(`div`, {
            "data-flow-content": !0,
            className: `flex w-full max-w-[480px] flex-col items-center gap-2`,
            children: [
              (0, w.jsx)(`div`, {
                "data-layout-section": `triangle`,
                className: `flex flex-col items-center`,
                children: A.map((e, t) => {
                  let n = t === s;
                  return (0, w.jsx)(
                    `div`,
                    {
                      className: `flex h-7 items-center justify-center gap-3`,
                      children: e.map((e, r) => {
                        let i = n && _ === r,
                          o = n && l === r,
                          s = a.formatMessage(
                            {
                              id: `learningBlock.binomialTheoremPascalTriangle.coefficientNode`,
                              defaultMessage: `Row {row}, index k equals {k}, coefficient {coefficient}`,
                            },
                            { row: t, k: r, coefficient: e },
                          );
                        return (0, w.jsx)(
                          `button`,
                          {
                            type: `button`,
                            "aria-label": s,
                            "aria-pressed": o,
                            onClick: () => S(t, r),
                            onFocus: () => n && h(r),
                            onBlur: () => h(null),
                            onPointerEnter: () => n && f(r),
                            onPointerLeave: () => f(null),
                            onPointerCancel: () => f(null),
                            className: `grid size-7 cursor-pointer place-items-center rounded-full text-xs tabular-nums focus-visible:outline-2 focus-visible:outline-offset-1 ${n ? `font-semibold` : ``}`,
                            style: {
                              backgroundColor: i ? D : `transparent`,
                              boxShadow: o
                                ? `inset 0 0 0 2px ${T}`
                                : i
                                  ? `inset 0 0 0 1px ${E}`
                                  : `none`,
                              color: n ? O : `var(--text-primary)`,
                              outlineColor: E,
                            },
                            children: e,
                          },
                          r,
                        );
                      }),
                    },
                    t,
                  );
                }),
              }),
              (0, w.jsxs)(`div`, {
                "data-layout-section": `exponent-guide`,
                className: `grid w-full min-w-0 grid-cols-1 items-start justify-center gap-x-4 gap-y-1 px-2 text-center text-xs sm:grid-cols-2`,
                children: [
                  (0, w.jsx)(`span`, {
                    className: `min-w-0 [overflow-wrap:anywhere] break-words sm:text-end`,
                    style: { color: O },
                    children: (0, w.jsx)(t, {
                      id: `learningBlock.binomialTheoremPascalTriangle.aPowerDecreases`,
                      defaultMessage: `Exponent of a: {n} → 0`,
                      values: { n: s },
                    }),
                  }),
                  (0, w.jsx)(`span`, {
                    className: `min-w-0 [overflow-wrap:anywhere] break-words sm:text-start`,
                    style: { color: k },
                    children: (0, w.jsx)(t, {
                      id: `learningBlock.binomialTheoremPascalTriangle.bPowerIncreases`,
                      defaultMessage: `Exponent of b: 0 → {n}`,
                      values: { n: s },
                    }),
                  }),
                ],
              }),
              (0, w.jsx)(`div`, {
                "data-layout-section": `term-map`,
                className: `grid max-w-full items-stretch`,
                style: {
                  gridTemplateColumns: `repeat(${c.length}, minmax(0, 1fr))`,
                  width: `${c.length * 40}px`,
                },
                children: c.map((e) => {
                  let t = _ === e.k,
                    n = l === e.k,
                    r = a.formatMessage(
                      {
                        id: `learningBlock.binomialTheoremPascalTriangle.expansionTerm`,
                        defaultMessage: `Variable part {termNumber}: a to the power {aPower} times b to the power {bPower}. Its coefficient is {coefficient}.`,
                      },
                      {
                        termNumber: e.k + 1,
                        coefficient: e.coefficient,
                        aPower: e.aPower,
                        bPower: e.bPower,
                      },
                    );
                  return (0, w.jsx)(
                    `button`,
                    {
                      type: `button`,
                      "aria-label": r,
                      "aria-pressed": n,
                      onClick: () => {
                        u(e.k);
                      },
                      onFocus: () => h(e.k),
                      onBlur: () => h(null),
                      onPointerEnter: () => f(e.k),
                      onPointerLeave: () => f(null),
                      onPointerCancel: () => f(null),
                      className: `flex min-w-0 cursor-pointer justify-center focus-visible:outline-2 focus-visible:outline-offset-2`,
                      style: { outlineColor: E },
                      children: (0, w.jsx)(`span`, {
                        className: `flex min-w-10 items-center justify-center rounded-full px-1 py-2`,
                        style: {
                          backgroundColor: t ? D : `transparent`,
                          boxShadow: n
                            ? `inset 0 0 0 2px ${T}`
                            : t
                              ? `inset 0 0 0 1px ${E}`
                              : `none`,
                        },
                        children: (0, w.jsx)(j, { term: e }),
                      }),
                    },
                    e.k,
                  );
                }),
              }),
              (0, w.jsxs)(`div`, {
                "data-layout-section": `selected-term`,
                className: `flex min-h-8 w-full flex-wrap items-baseline justify-center gap-x-1.5 gap-y-1 text-center`,
                children: [
                  (0, w.jsxs)(`p`, {
                    className: `text-xs font-semibold`,
                    style: { color: O },
                    children: [`k = `, l, `:`],
                  }),
                  (0, w.jsxs)(`div`, {
                    "aria-hidden": !0,
                    className: `flex items-baseline justify-center gap-1 text-xs font-semibold`,
                    children: [
                      (0, w.jsx)(`span`, { children: y.coefficient }),
                      (0, w.jsx)(`span`, { children: `×` }),
                      (0, w.jsx)(j, { term: y }),
                      (0, w.jsx)(`span`, { children: `=` }),
                      (0, w.jsx)(p, { latex: g(y) }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
I();
export {
  M as BinomialTheoremPascalTriangleCaption,
  N as BinomialTheoremPascalTriangleControls,
  F as BinomialTheoremPascalTriangleVisualization,
};
//# sourceMappingURL=visualization-b068e4de9317.js.map
