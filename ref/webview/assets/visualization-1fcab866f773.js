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
import { i as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      s(),
      h(),
      x(),
      p(),
      d(),
      y(),
      _(),
      (C = i()),
      (w = { min: 5, max: 85, step: 1 }),
      (T = 240),
      (E = 120),
      (D = 82),
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e, t) => (Number.isFinite(e) ? e : t)),
      (A = (e) => (e * Math.PI) / 180),
      (j = (e) => !!e.angleA && e.angleA === e.angleB),
      (M = (e) => {
        let t = O(k(e.alpha, 35), w.min, w.max),
          n = j(e),
          r = e.operator === `-` ? `-` : `+`,
          i = r === `-` ? Math.max(w.min, t - w.min) : w.max,
          a = n ? t : O(k(e.beta, 25), w.min, i),
          o = r === `-` ? -1 : 1;
        return {
          alpha: t,
          beta: a,
          betaMax: i,
          operator: r,
          repeatedAngle: n,
          sign: o,
          sumDegrees: t + o * a,
        };
      }),
      (N = (e, t) => m(e, t, { maximumFractionDigits: 3, useGrouping: !1 })),
      (P = (e, t, n, r) =>
        `\\${e}${`\\left(${t}${r === `+` ? `+` : `-`}${n}\\right)`}`),
      (F = (e, t, n, r) =>
        e === `sin`
          ? `\\sin\\left(${t}\\right)\\cos\\left(${n}\\right) ${r === `+` ? `+` : `-`} \\cos\\left(${t}\\right)\\sin\\left(${n}\\right)`
          : `\\cos\\left(${t}\\right)\\cos\\left(${n}\\right) ${r === `+` ? `-` : `+`} \\sin\\left(${t}\\right)\\sin\\left(${n}\\right)`),
      (I = (e, t) => {
        let { alpha: n, beta: r, repeatedAngle: i, sumDegrees: a } = M(t),
          o = t.functionName === `sin` ? Math.sin(A(a)) : Math.cos(A(a)),
          s = S(N(e, o)),
          c = `${n}^\\circ`,
          l = `${r}^\\circ`;
        if (i) {
          let e = `\\${t.functionName}\\left(2\\cdot ${c}\\right)`,
            n =
              t.functionName === `sin`
                ? `2\\sin\\left(${c}\\right)\\cos\\left(${c}\\right)`
                : `\\cos^2\\left(${c}\\right)-\\sin^2\\left(${c}\\right)`;
          return [`${e}\\approx ${s}`, `${n}\\approx ${s}`];
        }
        return [
          `${P(t.functionName, c, l, t.operator)}\\approx ${s}`,
          `${F(t.functionName, c, l, t.operator)}\\approx ${s}`,
        ];
      }),
      (L = ({ values: e }) => {
        let t = r(),
          [n, i] = I(t, e);
        return (0, C.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, C.jsx)(c, { content: n, format: `katex` }),
            (0, C.jsx)(c, { content: i, format: `katex` }),
          ],
        });
      }),
      (R = ({ values: e, setValues: n }) => {
        "use forget";
        let {
            alpha: r,
            beta: i,
            betaMax: o,
            operator: s,
            repeatedAngle: c,
          } = M(e),
          u = e.angleA || `\\alpha`,
          d = e.angleB || `\\beta`;
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.trigAngleSumIdentity.angleSlidersUpdateTheTrigonometricIdentityEvaluation`,
            defaultMessage: `Angle sliders update the trigonometric identity evaluation for the sum or difference of two angles.`,
          }),
          children: (0, C.jsx)(g, {
            inputs: [
              {
                variable: u,
                unit: `°`,
                min: w.min,
                max: w.max,
                step: w.step,
                value: r,
                onChange: (t) => {
                  let r = O(t, w.min, w.max),
                    o = s === `-` ? Math.max(w.min, r - w.min) : w.max;
                  n(
                    c
                      ? { ...e, alpha: r, beta: r }
                      : { ...e, alpha: r, beta: O(i, w.min, o) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              ...(c
                ? []
                : [
                    {
                      variable: d,
                      unit: `°`,
                      min: w.min,
                      max: o,
                      step: w.step,
                      value: i,
                      onChange: (t) => {
                        n(
                          { ...e, beta: t },
                          a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                        );
                      },
                    },
                  ]),
            ],
          }),
        });
      }),
      (z = (e, t) => {
        let n = A(e);
        return { x: E + t * Math.cos(n), y: E - t * Math.sin(n) };
      }),
      (B = (e, t, n) => {
        let r = z(e, n),
          i = z(t, n),
          a = t >= e ? 0 : 1;
        return `M ${r.x} ${r.y} A ${n} ${n} 0 0 ${a} ${i.x} ${i.y}`;
      }),
      (V = ({ latex: e, x: t, y: n }) =>
        (0, C.jsx)(`foreignObject`, {
          x: t - 28,
          y: n - 11,
          width: 56,
          height: 22,
          style: { overflow: `visible`, pointerEvents: `none` },
          children: (0, C.jsx)(`div`, {
            className: `text-token-text-primary flex h-full items-center justify-center text-xs font-semibold whitespace-nowrap`,
            children: (0, C.jsx)(f, { latex: e }),
          }),
        })),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          {
            alpha: i,
            beta: a,
            repeatedAngle: o,
            sign: s,
            sumDegrees: c,
          } = M(e),
          l = t === `thumbnail`,
          u = e.angleA || `\\alpha`,
          d = e.angleB || `\\beta`,
          f = o ? `2${u}` : `${u}${e.operator}${d}`,
          p = z(i, D),
          m = z(c, D),
          h = z(i / 2, D * 0.43),
          g = z(i + (s * a) / 2, D * 0.64),
          _ = z(c, 95),
          y = n.formatMessage(
            {
              id: `learningBlock.trigAngleSumIdentity.circleDiagramAccessibleLabel`,
              defaultMessage: `Circle diagram with angle {alpha, plural, one {# degree} other {# degrees}}, angle {beta, plural, one {# degree} other {# degrees}}, and combined angle {combined, plural, one {# degree} other {# degrees}}.`,
            },
            { alpha: i, beta: a, combined: c },
          );
        return (0, C.jsx)(`div`, {
          className: l
            ? `text-token-text-primary flex h-full w-full items-center justify-center`
            : `text-token-text-primary flex h-full w-full items-center justify-center px-3 py-2`,
          children: (0, C.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${T} ${T}`,
            role: `img`,
            "aria-label": y,
            className: l
              ? `block h-full max-h-none w-full max-w-none`
              : `mx-auto block max-h-[250px] max-w-[250px]`,
            children: [
              (0, C.jsx)(`circle`, {
                cx: E,
                cy: E,
                r: D,
                fill: `transparent`,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: 1.5,
                opacity: 0.8,
              }),
              (0, C.jsx)(v, {
                from: { x: E, y: E },
                to: { x: 202, y: E },
                variant: `solidNeutral`,
                opacity: 0.5,
              }),
              (0, C.jsx)(v, {
                from: { x: E, y: E },
                to: p,
                variant: `solidAccent`,
                color: `var(--learning-block-color-primary)`,
              }),
              (0, C.jsx)(v, {
                from: { x: E, y: E },
                to: m,
                variant: `solidAccent`,
                color: `var(--learning-block-color-companion)`,
                opacity: 0.95,
              }),
              (0, C.jsx)(b, {
                path: B(0, i, 27),
                color: `var(--learning-block-color-primary)`,
                strokeWidth: 1.5,
              }),
              o
                ? null
                : (0, C.jsx)(b, {
                    path: B(i, c, 47),
                    color: `var(--learning-block-color-companion)`,
                    strokeWidth: 1.5,
                  }),
              (0, C.jsx)(`circle`, {
                cx: E,
                cy: E,
                r: 2,
                fill: `var(--text-primary)`,
              }),
              (0, C.jsx)(V, { latex: u, x: h.x, y: h.y }),
              o ? null : (0, C.jsx)(V, { latex: d, x: g.x, y: g.y }),
              l ? null : (0, C.jsx)(V, { latex: f, x: _.x, y: _.y }),
            ],
          }),
        });
      }));
  }))();
}
U();
export {
  L as TrigAngleSumIdentityCaption,
  R as TrigAngleSumIdentityControls,
  H as TrigAngleSumIdentityVisualization,
};
//# sourceMappingURL=visualization-1fcab866f773.js.map
