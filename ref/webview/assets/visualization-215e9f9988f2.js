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
import {
  a as h,
  n as g,
  o as _,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as v, t as y } from "./type-49e9f66a2d98.js";
var b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    ((b = ({ a: e, b: t, c: n, d: r }) => {
      let i = e * n,
        a = e * r,
        o = t * n;
      return { first: i, outer: a, inner: o, last: t * r, middle: a + o };
    }),
      (x = (e, t) => {
        if (t === 0) return String(e);
        let n = t === 2 ? `x^2` : `x`;
        return e === 1 ? n : `${e}${n}`;
      }),
      (S = (e, t, n = `0`) =>
        e === 0 ? n : `${e < 0 ? `-` : ``}${x(Math.abs(e), t)}`),
      (C = (e, t, n) => {
        let r = S(e, n),
          i = t === 0 ? `0` : x(Math.abs(t), n);
        return `${r} ${t < 0 ? `-` : `+`} ${i}`;
      }),
      (w = ({ outer: e, inner: t, middle: n }) => `${C(e, t, 1)} = ${S(n, 1)}`),
      (T = (e, t) => {
        let n = S(Math.abs(e), t);
        return e < 0 ? ` - ${n}` : ` + ${n}`;
      }),
      (E = ({ first: e, outer: t, inner: n, last: r }) =>
        `${S(e, 2)}${T(t, 1)}${T(n, 1)}${T(r, 0)}`),
      (D = (e, t) => {
        if (e === 0) return `(${t})`;
        let n = S(e, 1);
        return t === 0
          ? `(${n})`
          : `(${n} ${t < 0 ? `-` : `+`} ${Math.abs(t)})`;
      }),
      (O = (e, t, n) => {
        let r = [
          { coefficient: e, power: 2 },
          { coefficient: t, power: 1 },
          { coefficient: n, power: 0 },
        ].filter(({ coefficient: e }) => e !== 0);
        return r.length === 0
          ? `0`
          : r
              .map(({ coefficient: e, power: t }, n) => {
                let r = x(Math.abs(e), t);
                return n === 0
                  ? e < 0
                    ? `-${r}`
                    : r
                  : e < 0
                    ? ` - ${r}`
                    : ` + ${r}`;
              })
              .join(``);
      }),
      (k = (e) => e.replaceAll(`x^2`, `x²`)));
  }))();
}
var j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      g(),
      p(),
      d(),
      s(),
      y(),
      A(),
      (j = i()),
      (M = { baseMin: -6, baseMax: 6, step: 1 }),
      (N = {
        a: v.parameters.a,
        b: v.parameters.b,
        c: v.parameters.c,
        d: v.parameters.d,
      }),
      (P = (e) => ({
        a: _({ allowed: N.a, control: M, value: e.a }).safeValue,
        b: _({ allowed: N.b, control: M, value: e.b }).safeValue,
        c: _({ allowed: N.c, control: M, value: e.c }).safeValue,
        d: _({ allowed: N.d, control: M, value: e.d }).safeValue,
      })),
      (F = ({ children: e, className: t, style: n }) =>
        (0, j.jsx)(f, { latex: e, className: t, style: n })),
      (I = ({ values: e }) => {
        "use forget";
        let t = P(e),
          n = b(t),
          r = D(t.a, t.b),
          i = D(t.c, t.d),
          a = E(n),
          o = w(n),
          s = O(n.first, n.middle, n.last);
        return (0, j.jsxs)(u, {
          children: [
            (0, j.jsx)(c, { content: o, format: `katex` }),
            (0, j.jsx)(c, { content: `${r}${i}=${a}=${s}`, format: `katex` }),
          ],
        });
      }),
      (L = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = h({
            allowed: N.a,
            control: M,
            onChange: (e) =>
              i(
                (t) => ({ ...t, a: e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.a,
            valuesVersion: n,
          }),
          c = h({
            allowed: N.b,
            control: M,
            onChange: (e) =>
              i(
                (t) => ({ ...t, b: e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.b,
            valuesVersion: n,
          }),
          u = h({
            allowed: N.c,
            control: M,
            onChange: (e) =>
              i(
                (t) => ({ ...t, c: e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.c,
            valuesVersion: n,
          }),
          d = h({
            allowed: N.d,
            control: M,
            onChange: (e) =>
              i(
                (t) => ({ ...t, d: e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.d,
            valuesVersion: n,
          }),
          f = [
            {
              key: `a`,
              field: s,
              role: o.formatMessage({
                id: `learningBlock.foilBinomial.firstFactorXCoefficient`,
                defaultMessage: `a · 1st x-coeff.`,
              }),
            },
            {
              key: `b`,
              field: c,
              role: o.formatMessage({
                id: `learningBlock.foilBinomial.firstFactorConstant`,
                defaultMessage: `b · 1st constant`,
              }),
            },
            {
              key: `c`,
              field: u,
              role: o.formatMessage({
                id: `learningBlock.foilBinomial.secondFactorXCoefficient`,
                defaultMessage: `c · 2nd x-coeff.`,
              }),
            },
            {
              key: `d`,
              field: d,
              role: o.formatMessage({
                id: `learningBlock.foilBinomial.secondFactorConstant`,
                defaultMessage: `d · 2nd constant`,
              }),
            },
          ];
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.foilBinomial.controlsDescription`,
            defaultMessage: `Adjust a, b, c, and d to update both factors, the first, outer, inner, and last products, and the simplified polynomial.`,
          }),
          children: (0, j.jsx)(m, {
            inputs: f.map(({ key: e, field: t, role: n }, r) => ({
              variable: n,
              ...t.inputSelectorProps,
              ariaLabel:
                r < 2
                  ? o.formatMessage(
                      {
                        id: `learningBlock.foilBinomial.firstFactorCoefficient`,
                        defaultMessage: `Coefficient {coefficient} in the first factor`,
                      },
                      { coefficient: e },
                    )
                  : o.formatMessage(
                      {
                        id: `learningBlock.foilBinomial.secondFactorCoefficient`,
                        defaultMessage: `Coefficient {coefficient} in the second factor`,
                      },
                      { coefficient: e },
                    ),
            })),
          }),
        });
      }),
      (R = {
        topLeft: `border-e border-b`,
        topRight: `border-b`,
        bottomLeft: `border-e`,
        bottomRight: ``,
      }),
      (z = ({ compact: e, formula: t, label: n, order: r, position: i }) => {
        let a = i === `topRight` || i === `bottomLeft`,
          o = a ? { color: `var(--learning-block-color-primary)` } : void 0,
          s =
            e || a
              ? {
                  backgroundColor: a
                    ? `var(--learning-block-accent-surface)`
                    : void 0,
                  borderColor:
                    e || a
                      ? `var(--learning-block-visualization-surface, var(--bg-primary))`
                      : void 0,
                }
              : void 0;
        return (0, j.jsxs)(`div`, {
          className: `border-token-border-default flex min-w-0 flex-col items-center justify-center text-center ${e ? `h-8 px-1` : `h-20 gap-1 px-2 py-1`} ${R[i]}`,
          style: s,
          children: [
            !e &&
              (0, j.jsxs)(`div`, {
                className: `flex h-8 w-full items-center justify-center gap-1`,
                children: [
                  (0, j.jsx)(`span`, {
                    "aria-hidden": `true`,
                    className: `bg-token-bg-tertiary text-token-text-primary flex size-4 shrink-0 items-center justify-center rounded-full text-xs font-semibold`,
                    style: o,
                    children: r,
                  }),
                  (0, j.jsx)(`span`, {
                    "data-foil-product-label": !0,
                    className: `text-token-text-secondary min-w-0 text-xs [overflow-wrap:anywhere]`,
                    style: o,
                    children: n,
                  }),
                ],
              }),
            (0, j.jsx)(`div`, {
              className: `flex items-center justify-center ${e ? `h-full` : `h-8`}`,
              children: (0, j.jsx)(F, {
                className: `text-token-text-primary text-xs font-semibold`,
                style: o,
                children: t,
              }),
            }),
          ],
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = P(e),
          a = b(i),
          o = t === `thumbnail`,
          s = D(i.a, i.b),
          c = D(i.c, i.d),
          l = O(a.first, a.middle, a.last),
          u = S(i.a, 1),
          d = S(i.b, 0),
          f = S(i.c, 1),
          p = S(i.d, 0),
          m = n.formatMessage({
            id: `learningBlock.foilBinomial.product.first`,
            defaultMessage: `First`,
          }),
          h = n.formatMessage({
            id: `learningBlock.foilBinomial.product.outer`,
            defaultMessage: `Outer`,
          }),
          g = n.formatMessage({
            id: `learningBlock.foilBinomial.product.inner`,
            defaultMessage: `Inner`,
          }),
          _ = n.formatMessage({
            id: `learningBlock.foilBinomial.product.last`,
            defaultMessage: `Last`,
          }),
          v = {
            firstFactor: k(s),
            secondFactor: k(c),
            first: k(S(a.first, 2)),
            outer: k(S(a.outer, 1)),
            inner: k(S(a.inner, 1)),
            last: S(a.last, 0),
            middle: k(S(a.middle, 1)),
            result: k(l),
          },
          y = o
            ? n.formatMessage(
                {
                  id: `learningBlock.foilBinomial.thumbnailVisualizationSummary`,
                  defaultMessage: `Compact FOIL product table for {firstFactor} times {secondFactor}. It shows first {first}, outer {outer}, inner {inner}, and last {last}; the highlighted middle products combine to {middle}.`,
                },
                v,
              )
            : n.formatMessage(
                {
                  id: `learningBlock.foilBinomial.visualizationSummary`,
                  defaultMessage: `FOIL product table for {firstFactor} times {secondFactor}. Follow the numbered order: first is {first}, outer is {outer}, inner is {inner}, and last is {last}. Outer plus inner combines to {middle}. The simplified polynomial is {result}.`,
                },
                v,
              );
        return (0, j.jsx)(`div`, {
          role: `img`,
          "aria-label": y,
          className: `flex h-full w-full items-center justify-center ${o ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, j.jsx)(`div`, {
            className: `w-full max-w-xl`,
            children: (0, j.jsxs)(`div`, {
              className: `grid w-full`,
              style: {
                gridTemplateColumns: o
                  ? `32px minmax(0, 1fr) minmax(0, 1fr) 32px`
                  : `48px minmax(0, 1fr) minmax(0, 1fr) 48px`,
                gridTemplateRows: o ? `24px 32px 32px` : `40px 80px 80px`,
              },
              children: [
                (0, j.jsx)(`div`, {}),
                (0, j.jsx)(`div`, {
                  className: `border-token-border-default text-token-text-primary flex items-center justify-center border-b px-2 text-xs`,
                  children: (0, j.jsx)(F, { children: u }),
                }),
                (0, j.jsx)(`div`, {
                  className: `border-token-border-default text-token-text-primary flex items-center justify-center border-b px-2 text-xs`,
                  children: (0, j.jsx)(F, { children: d }),
                }),
                (0, j.jsx)(`div`, {}),
                (0, j.jsx)(`div`, {
                  className: `border-token-border-default text-token-text-primary flex items-center justify-center border-e px-2 text-xs`,
                  children: (0, j.jsx)(F, { children: f }),
                }),
                (0, j.jsx)(z, {
                  compact: o,
                  label: m,
                  formula: S(a.first, 2),
                  order: 1,
                  position: `topLeft`,
                }),
                (0, j.jsx)(z, {
                  compact: o,
                  label: g,
                  formula: S(a.inner, 1),
                  order: 3,
                  position: `topRight`,
                }),
                (0, j.jsx)(`div`, {}),
                (0, j.jsx)(`div`, {
                  className: `border-token-border-default text-token-text-primary flex items-center justify-center border-e px-2 text-xs`,
                  children: (0, j.jsx)(F, { children: p }),
                }),
                (0, j.jsx)(z, {
                  compact: o,
                  label: h,
                  formula: S(a.outer, 1),
                  order: 2,
                  position: `bottomLeft`,
                }),
                (0, j.jsx)(z, {
                  compact: o,
                  label: _,
                  formula: S(a.last, 0),
                  order: 4,
                  position: `bottomRight`,
                }),
                (0, j.jsx)(`div`, {}),
              ],
            }),
          }),
        });
      }));
  }))();
}
V();
export {
  I as FoilBinomialCaption,
  L as FoilBinomialControls,
  B as FoilBinomialVisualization,
};
//# sourceMappingURL=visualization-215e9f9988f2.js.map
