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
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { a as _, n as v } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as y, t as b } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as x,
  c as S,
  d as C,
  i as w,
  l as ee,
  n as T,
  o as te,
  r as ne,
  s as re,
  u as ie,
} from "./model-dcf2f0fdafb4.js";
var E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  ae,
  J,
  oe,
  Y,
  X,
  se,
  Z,
  ce,
  Q,
  $,
  le,
  ue;
function de() {
  return (de = e(() => {
    (y(),
      c(),
      (E = a()),
      r(),
      v(),
      p(),
      l(),
      h(),
      S(),
      ie(),
      (D = o()),
      (O = {
        a: { min: 0.5, max: 5, step: 0.5 },
        b: { min: -10, max: 10, step: 0.5 },
        c: { min: -10, max: 10, step: 0.5 },
      }),
      (k = { a: C.parameters.a, b: C.parameters.b, c: C.parameters.c }),
      (A = {
        a: { baseMin: O.a.min, baseMax: O.a.max, step: O.a.step },
        b: { baseMin: O.b.min, baseMax: O.b.max, step: O.b.step },
        c: { baseMin: O.c.min, baseMax: O.c.max, step: O.c.step },
      }),
      (j = C.parameters.operator.allowedValues),
      (M = { ">": `>`, "<": `<`, ">=": `≥`, "<=": `≤` }),
      (N = 400),
      (P = 264),
      (F = { left: 48, right: 352, top: 24, bottom: 176 }),
      (I = 216),
      (L = 238),
      (R = `var(--learning-block-color-primary)`),
      (z = `color-mix(in srgb, var(--text-secondary) 58%, var(--bg-primary))`),
      (B = `color-mix(in srgb, var(--learning-block-color-primary) 40%, transparent)`),
      (V = `var(--text-secondary)`),
      (H = `var(--text-primary)`),
      (U = `var(--text-secondary)`),
      (W = `var(--bg-primary)`),
      (G = `color-mix(in srgb, var(--learning-block-color-primary) 18%, transparent)`),
      (K = 1e-8),
      (q = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = (e, n = 3) =>
            b(t.formatNumber(e, { maximumFractionDigits: n, useGrouping: !1 })),
          r = T(e),
          a =
            r.kind === `degenerate`
              ? `a = 0 \\text{ is not quadratic}`
              : `${w(r.values, n)} ${te(r.values.operator)} 0 \\Longrightarrow x \\in ${x(r, n).solutionLatex}`;
        return (0, D.jsx)(f, {
          children: (0, D.jsx)(u, { content: a, format: `katex` }),
        });
      }),
      (ae = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let a = i(),
          o = ee(e),
          c = _({
            allowed: k.a,
            control: A.a,
            value: o.a,
            valuesVersion: t,
            onChange: (e) =>
              r({ ...o, a: e }, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
          }),
          l = _({
            allowed: k.b,
            control: A.b,
            value: o.b,
            valuesVersion: t,
            onChange: (e) =>
              r({ ...o, b: e }, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
          }),
          u = _({
            allowed: k.c,
            control: A.c,
            value: o.c,
            valuesVersion: t,
            onChange: (e) =>
              r({ ...o, c: e }, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
          }),
          f = { ...o, a: c.safeValue, b: l.safeValue, c: u.safeValue },
          p = a.formatMessage({
            id: `learningBlock.quadraticInequalities.inequalityLabel`,
            defaultMessage: `Relation`,
          });
        return (0, D.jsx)(d, {
          screenReaderContent: (0, D.jsx)(n, {
            id: `learningBlock.quadraticInequalities.controlsDescription`,
            defaultMessage: `Change the quadratic coefficients and inequality sign. The parabola, roots, highlighted solution intervals, and interval notation update together.`,
          }),
          children: (0, D.jsxs)(`div`, {
            dir: `ltr`,
            className: `grid gap-y-3 max-sm:pb-3 [&>div]:!mt-0 [&>div]:!pb-0`,
            children: [
              (0, D.jsx)(m, {
                inputs: [
                  {
                    variable: `a`,
                    variableFormat: `katex`,
                    ...c.inputSelectorProps,
                  },
                  {
                    variable: `b`,
                    variableFormat: `katex`,
                    ...l.inputSelectorProps,
                  },
                  {
                    variable: `c`,
                    variableFormat: `katex`,
                    ...u.inputSelectorProps,
                  },
                ],
              }),
              (0, D.jsx)(m, {
                inputs: [
                  {
                    variable: p,
                    min: 0,
                    max: j.length - 1,
                    step: 1,
                    value: Math.max(0, j.indexOf(f.operator)),
                    options: j.map((e, t) => ({
                      value: t,
                      label: M[e],
                      ariaLabel: a.formatMessage(
                        {
                          id: `learningBlock.quadraticInequalities.operatorOption`,
                          defaultMessage: `{operator} zero`,
                        },
                        { operator: M[e] },
                      ),
                    })),
                    ariaLabel: a.formatMessage({
                      id: `learningBlock.quadraticInequalities.operatorControl`,
                      defaultMessage: `Inequality operator`,
                    }),
                    onChange: (e) =>
                      r(
                        {
                          ...f,
                          operator: j[e] ?? C.parameters.operator.defaultValue,
                        },
                        s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  },
                ],
              }),
            ],
          }),
        });
      }),
      (J = (e, t, n, r, i) => r + ((e - t) / Math.max(n - t, K)) * (i - r)),
      (oe = (e, t) => {
        let n = e / t,
          r = 10 ** Math.floor(Math.log10(Math.max(n, K))),
          i = n / r;
        return (i <= 1 ? 1 : i <= 2 ? 2 : i <= 5 ? 5 : 10) * r;
      }),
      (Y = (e, t, n) => {
        let r = oe(t - e, n),
          i = Math.ceil(e / r) * r,
          a = [];
        for (let e = i; e <= t + K; e += r) a.push(Number(e.toFixed(10)));
        return a;
      }),
      (X = ({ start: e, end: t, analysis: n, xScale: r, yScale: i }) =>
        Array.from({ length: 101 }, (a, o) => {
          let s = e + ((t - e) * o) / 100;
          return { x: r(s), y: i(ne(n.values, s)) };
        })),
      (se = (e) =>
        X(e)
          .map(
            (e, t) =>
              `${t === 0 ? `M` : `L`} ${e.x.toFixed(2)} ${e.y.toFixed(2)}`,
          )
          .join(` `)),
      (Z = ({ color: e, strokeWidth: t, ...n }) => {
        let r = X(n);
        return r.slice(1).map((n, i) =>
          (0, D.jsx)(
            g,
            {
              from: r[i],
              to: n,
              variant: `solidAccent`,
              color: e,
              strokeWidth: t,
            },
            `${n.x}-${n.y}`,
          ),
        );
      }),
      (ce = (e, t, n) => ({
        start: Math.max(t, e.start ?? t),
        end: Math.min(n, e.end ?? n),
      })),
      (Q = (e, t, n) => {
        let r = [],
          i = t;
        for (let t of e)
          (t.start - i > K && r.push({ start: i, end: t.start }),
            (i = Math.max(i, t.end)));
        return (n - i > K && r.push({ start: i, end: n }), r);
      }),
      ($ = ({
        color: e,
        endX: t,
        hasLeftArrow: n,
        hasRightArrow: r,
        startX: i,
        strokeWidth: a,
      }) => {
        if (t - i <= K) return null;
        if (n && r) {
          let n = (i + t) / 2;
          return (0, D.jsxs)(D.Fragment, {
            children: [
              (0, D.jsx)(g, {
                from: { x: n, y: I },
                to: { x: i, y: I },
                variant: `roundedArrowAccent`,
                color: e,
                strokeWidth: a,
                arrowHeadLength: a > 2 ? 8 : 6,
                arrowHeadHalfWidth: a > 2 ? 5 : 3.5,
              }),
              (0, D.jsx)(g, {
                from: { x: n, y: I },
                to: { x: t, y: I },
                variant: `roundedArrowAccent`,
                color: e,
                strokeWidth: a,
                arrowHeadLength: a > 2 ? 8 : 6,
                arrowHeadHalfWidth: a > 2 ? 5 : 3.5,
              }),
            ],
          });
        }
        return n || r
          ? (0, D.jsx)(g, {
              from: { x: n ? t : i, y: I },
              to: { x: n ? i : t, y: I },
              variant: `roundedArrowAccent`,
              color: e,
              strokeWidth: a,
              arrowHeadLength: a > 2 ? 8 : 6,
              arrowHeadHalfWidth: a > 2 ? 5 : 3.5,
            })
          : (0, D.jsx)(g, {
              from: { x: i, y: I },
              to: { x: t, y: I },
              variant: `solidAccent`,
              color: e,
              strokeWidth: a,
            });
      }),
      (le = (e, n, r) => {
        let i = (t, n = 3) =>
            e.formatNumber(t, { maximumFractionDigits: n, useGrouping: !1 }),
          a = x(n, i).solutionDisplay;
        if (n.kind === `degenerate`)
          return e.formatMessage(
            {
              id: `learningBlock.quadraticInequalities.visualizationDegenerate`,
              defaultMessage: `{expression} is not quadratic because a is zero. Choose a nonzero leading coefficient.`,
            },
            { expression: r },
          );
        let o = `${r} ${M[n.values.operator]} 0`;
        return n.roots.length === 0
          ? e.formatMessage(
              {
                id: `learningBlock.quadraticInequalities.visualizationNoRoots`,
                defaultMessage: `Graph of {inequality}. It has no real roots. The solution set is {solution}.`,
              },
              { inequality: o, solution: a },
            )
          : n.roots.length === 1
            ? e.formatMessage(
                n.rootsAreApproximate
                  ? t({
                      id: `learningBlock.quadraticInequalities.visualizationRepeatedRootApproximate`,
                      defaultMessage: `Graph of {inequality}. It has a repeated root at approximately {root}. The solution set is {solution}. Decimal root labels are approximate.`,
                    })
                  : t({
                      id: `learningBlock.quadraticInequalities.visualizationRepeatedRoot`,
                      defaultMessage: `Graph of {inequality}. It has a repeated root at {root}. The solution set is {solution}.`,
                    }),
                {
                  inequality: o,
                  root: i(n.roots[0], n.rootDisplayDecimals),
                  solution: a,
                },
              )
            : e.formatMessage(
                n.rootsAreApproximate
                  ? t({
                      id: `learningBlock.quadraticInequalities.visualizationTwoRootsApproximate`,
                      defaultMessage: `Graph of {inequality}. Its roots are approximately {leftRoot} and {rightRoot}. The solution set is {solution}. Decimal root labels are approximate.`,
                    })
                  : t({
                      id: `learningBlock.quadraticInequalities.visualizationTwoRoots`,
                      defaultMessage: `Graph of {inequality}. Its roots are {leftRoot} and {rightRoot}. The solution set is {solution}.`,
                    }),
                {
                  inequality: o,
                  leftRoot: i(n.roots[0], n.rootDisplayDecimals),
                  rightRoot: i(n.roots[1], n.rootDisplayDecimals),
                  solution: a,
                },
              );
      }),
      (ue = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = (e, t = 3) =>
            n.formatNumber(e, { maximumFractionDigits: t, useGrouping: !1 }),
          a = `quadratic-inequality-${(0, E.useId)().replace(/:/g, ``)}`,
          o = T(e),
          s = t === `thumbnail`,
          c = w(o.values, r),
          l = le(n, o, c);
        if (o.kind === `degenerate`)
          return (0, D.jsx)(`svg`, {
            viewBox: `0 0 ${N} ${P}`,
            className: `block h-full w-full`,
            role: `img`,
            "aria-label": l,
            preserveAspectRatio: `xMidYMid meet`,
            style: { direction: `ltr` },
            children: (0, D.jsx)(`text`, {
              x: N / 2,
              y: s ? P / 2 : 144,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: H,
              children: `a ≠ 0`,
            }),
          });
        let u = re(o),
          d = (e) => J(e, u.xMin, u.xMax, F.left, F.right),
          f = (e) => J(e, u.yMin, u.yMax, F.bottom, F.top),
          p = f(0),
          m = u.xMin <= 0 && u.xMax >= 0,
          h = Y(u.xMin, u.xMax, 7),
          _ = Y(u.yMin, u.yMax, 5),
          v = o.intervals
            .map((e) => ({ interval: e, ...ce(e, u.xMin, u.xMax) }))
            .filter(({ start: e, end: t }) => t - e > K),
          y = Q(v, u.xMin, u.xMax),
          b = v.map(({ start: e, end: t }) => ({ start: e, end: t })),
          x = Q(b, u.xMin, u.xMax),
          S =
            o.roots.length === 2 &&
            Math.abs(d(o.roots[1]) - d(o.roots[0])) < 72;
        return (0, D.jsxs)(`svg`, {
          viewBox: `0 0 ${N} ${P}`,
          className: `block h-full w-full`,
          role: `img`,
          "aria-label": l,
          preserveAspectRatio: `xMidYMid meet`,
          style: { direction: `ltr` },
          children: [
            (0, D.jsx)(`defs`, {
              children: (0, D.jsx)(`clipPath`, {
                id: a,
                children: (0, D.jsx)(`rect`, {
                  x: F.left,
                  y: F.top,
                  width: F.right - F.left,
                  height: F.bottom - F.top,
                  rx: `8`,
                }),
              }),
            }),
            (0, D.jsxs)(`g`, {
              clipPath: `url(#${a})`,
              children: [
                v.map(({ interval: e, start: t, end: n }, r) => {
                  let i = `${se({ start: t, end: n, analysis: o, xScale: d, yScale: f })} L ${d(n).toFixed(2)} ${p.toFixed(2)} L ${d(t).toFixed(2)} ${p.toFixed(2)} Z`;
                  return (0, D.jsx)(
                    `path`,
                    { d: i, fill: G },
                    `area-${r}-${e.start}-${e.end}`,
                  );
                }),
                (0, D.jsx)(g, {
                  from: { x: F.left, y: p },
                  to: { x: F.right, y: p },
                  variant: `solidNeutral`,
                  color: V,
                  strokeWidth: 1.2,
                }),
                m &&
                  (0, D.jsx)(g, {
                    from: { x: d(0), y: F.top },
                    to: { x: d(0), y: F.bottom },
                    variant: `solidNeutral`,
                    color: V,
                    strokeWidth: 1.2,
                  }),
                y.map(({ start: e, end: t }, n) =>
                  (0, D.jsx)(
                    Z,
                    {
                      start: e,
                      end: t,
                      analysis: o,
                      xScale: d,
                      yScale: f,
                      color: z,
                      strokeWidth: s ? 3 : 2.5,
                    },
                    `neutral-curve-${n}-${e}-${t}`,
                  ),
                ),
                v.map(({ interval: e, start: t, end: n }, r) =>
                  (0, D.jsx)(
                    Z,
                    {
                      start: t,
                      end: n,
                      analysis: o,
                      xScale: d,
                      yScale: f,
                      color: R,
                      strokeWidth: s ? 3 : 2.5,
                    },
                    `curve-${r}-${e.start}-${e.end}`,
                  ),
                ),
              ],
            }),
            !s &&
              h.map((e) =>
                (0, D.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, D.jsx)(g, {
                        from: { x: d(e), y: p - 3 },
                        to: { x: d(e), y: p + 3 },
                        variant: `solidNeutral`,
                        color: V,
                      }),
                      (0, D.jsx)(`text`, {
                        x: d(e),
                        y: Math.min(F.bottom - 2, p + 13),
                        textAnchor: `middle`,
                        className: `text-xs`,
                        fill: U,
                        children: r(e, 1),
                      }),
                    ],
                  },
                  `x-tick-${e}`,
                ),
              ),
            !s &&
              _.filter((e) => Math.abs(e) > K).map((e) =>
                (0, D.jsx)(
                  `text`,
                  {
                    x: F.left - 4,
                    y: f(e) + 3,
                    textAnchor: `end`,
                    className: `text-xs`,
                    fill: U,
                    children: r(e, 1),
                  },
                  `y-tick-${e}`,
                ),
              ),
            o.roots.map((e) =>
              (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(g, {
                      from: { x: d(e), y: p },
                      to: { x: d(e), y: I },
                      variant: `guideDashed`,
                      color: B,
                      strokeWidth: 1.2,
                    }),
                    (0, D.jsx)(`circle`, {
                      cx: d(e),
                      cy: p,
                      r: s ? 3.75 : 4.35,
                      fill: W,
                    }),
                    (0, D.jsx)(`circle`, {
                      cx: d(e),
                      cy: p,
                      r: s ? 3 : 3.6,
                      fill: R,
                    }),
                  ],
                },
                `root-${e}`,
              ),
            ),
            !s &&
              (0, D.jsxs)(D.Fragment, {
                children: [
                  (0, D.jsx)(`text`, {
                    x: F.right,
                    y: Math.min(F.bottom - 2, p + 13),
                    textAnchor: `end`,
                    className: `text-xs font-semibold`,
                    fill: U,
                    children: `x`,
                  }),
                  (0, D.jsx)(`text`, {
                    x: m ? d(0) + 5 : F.left + 5,
                    y: F.top + 11,
                    className: `text-xs font-semibold`,
                    fill: U,
                    children: `y`,
                  }),
                ],
              }),
            x.map(({ start: e, end: t }, n) =>
              (0, D.jsx)(
                $,
                {
                  startX: d(e),
                  endX: d(t),
                  hasLeftArrow: Math.abs(e - u.xMin) <= K,
                  hasRightArrow: Math.abs(t - u.xMax) <= K,
                  color: V,
                  strokeWidth: 1.5,
                },
                `number-line-neutral-${n}-${e}-${t}`,
              ),
            ),
            b.map(({ start: e, end: t }, n) =>
              (0, D.jsx)(
                $,
                {
                  startX: d(e),
                  endX: d(t),
                  hasLeftArrow: Math.abs(e - u.xMin) <= K,
                  hasRightArrow: Math.abs(t - u.xMax) <= K,
                  color: R,
                  strokeWidth: 5,
                },
                `number-line-solution-${n}-${e}-${t}`,
              ),
            ),
            o.roots.map((e, t) => {
              let n = o.values.operator === `>=` || o.values.operator === `<=`,
                i = S ? (t === 0 ? -6 : 6) : 0,
                a = S ? (t === 0 ? `end` : `start`) : `middle`;
              return (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(`circle`, {
                      cx: d(e),
                      cy: I,
                      r: s ? 5 : 5.6,
                      fill: R,
                    }),
                    !n &&
                      (0, D.jsx)(`circle`, {
                        cx: d(e),
                        cy: I,
                        r: s ? 3 : 3.6,
                        fill: W,
                      }),
                    !s &&
                      (0, D.jsx)(`text`, {
                        x: d(e) + i,
                        y: L,
                        textAnchor: a,
                        className: `text-xs font-semibold`,
                        fill: H,
                        children: `${o.rootsAreApproximate ? `≈` : ``}${r(e, o.rootDisplayDecimals)}`,
                      }),
                  ],
                },
                `endpoint-${e}`,
              );
            }),
            o.intervals.map((e, t) =>
              e.start === null ||
              e.end === null ||
              Math.abs(e.start - e.end) > K
                ? null
                : (0, D.jsx)(
                    `circle`,
                    { cx: d(e.start), cy: I, r: s ? 5 : 5.6, fill: R },
                    `single-point-${t}-${e.start}`,
                  ),
            ),
          ],
        });
      }));
  }))();
}
de();
export {
  q as QuadraticInequalitiesCaption,
  ae as QuadraticInequalitiesControls,
  ue as QuadraticInequalitiesVisualization,
};
//# sourceMappingURL=visualization-e7d58d4c3c93.js.map
