import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { n as y, r as b } from "./tokenize-math-block-92dba400da42.js";
import { n as x, t as S } from "./null-throws-c7a886463bcb.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (_(),
      (C = i()),
      n(),
      d(),
      y(),
      o(),
      p(),
      h(),
      S(),
      (w = a()),
      (T = ({ values: e }) => {
        let n = r(),
          i = (e, t = 2) =>
            v(n.formatNumber(e, { maximumFractionDigits: t, useGrouping: !1 })),
          a = M(e.a ?? E.defaultValue, E.min, E.max),
          o = M(e.b ?? D.defaultValue, D.min, D.max),
          c = M(e.c ?? O.defaultValue, O.min, O.max);
        if (a === 0)
          return (0, w.jsxs)(l, {
            children: [
              (0, w.jsx)(s, {
                children: (0, w.jsx)(t, {
                  id: `discriminant.rootBehavior.degenerate`,
                  defaultMessage: `degenerate (not quadratic)`,
                }),
              }),
              (0, w.jsx)(s, {
                children: (0, w.jsx)(t, {
                  id: `learningBlock.discriminant.degenerateFormulaExplanation`,
                  defaultMessage: `The equation is linear, not quadratic, so there is no discriminant.`,
                }),
              }),
            ],
          });
        let u = o * o - 4 * a * c,
          d =
            u > j
              ? (0, w.jsx)(t, {
                  id: `learningBlock.discriminant.positiveFormulaExplanation`,
                  defaultMessage: `The discriminant is positive, so there are 2 real roots.`,
                })
              : Math.abs(u) <= j
                ? (0, w.jsx)(t, {
                    id: `learningBlock.discriminant.zeroFormulaExplanation`,
                    defaultMessage: `The discriminant is zero, so there is 1 repeated real root.`,
                  })
                : (0, w.jsx)(t, {
                    id: `learningBlock.discriminant.negativeFormulaExplanation`,
                    defaultMessage: `The discriminant is negative, so there are no real roots.`,
                  });
        return (0, w.jsxs)(l, {
          children: [
            (0, w.jsx)(s, {
              content: `\\Delta=b^2-4ac=(${i(o)})^2-4(${i(a)})(${i(c)})=${i(u, 3)}`,
              format: `katex`,
            }),
            (0, w.jsx)(s, { children: d }),
          ],
        });
      }),
      (E = {
        variable: `a`,
        variableFormat: `katex`,
        min: -2,
        max: 2,
        step: 0.5,
        defaultValue: 1,
      }),
      (D = {
        variable: `b`,
        variableFormat: `katex`,
        min: -4,
        max: 4,
        step: 0.5,
        defaultValue: 2,
      }),
      (O = {
        variable: `c`,
        variableFormat: `katex`,
        min: -4,
        max: 4,
        step: 0.5,
        defaultValue: -3,
      }),
      (k = x(b(`y = a x^2 + b x + c`))),
      (A = 1e-6),
      (j = 1e-9),
      (M = (e, t, n) => Math.min(Math.max(e, t), n)),
      (N = (e, t, n) => {
        if (Math.abs(e) < A) return [];
        let r = t * t - 4 * e * n;
        if (r < -1e-9) return [];
        if (Math.abs(r) <= j) return [-t / (2 * e)];
        let i = Math.sqrt(r);
        return [(-t - i) / (2 * e), (-t + i) / (2 * e)].sort((e, t) => e - t);
      }),
      (P = (e, t) =>
        Math.abs(e) < A
          ? `degenerate`
          : t > j
            ? `positive`
            : Math.abs(t) <= j
              ? `zero`
              : `negative`),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let r = M(e.a ?? E.defaultValue, E.min, E.max),
          i = M(e.b ?? D.defaultValue, D.min, D.max),
          a = M(e.c ?? O.defaultValue, O.min, O.max);
        return (0, w.jsx)(c, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.discriminant.theABAndCSlidersUpdate`,
            defaultMessage: `The a, b, and c sliders update the quadratic and show how the discriminant changes the number of real roots.`,
          }),
          children: (0, w.jsx)(f, {
            inputs: [
              u(`a`, E, e, n, { value: r }),
              u(`b`, D, e, n, { value: i }),
              u(`c`, O, e, n, { value: a }),
            ],
          }),
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = M(e.a ?? E.defaultValue, E.min, E.max),
          a = M(e.b ?? D.defaultValue, D.min, D.max),
          o = M(e.c ?? O.defaultValue, O.min, O.max),
          s = N(i, a, o),
          c = a * a - 4 * i * o,
          l = P(i, c),
          u = (0, C.useMemo)(() => ({ a: i, b: a, c: o }), [i, a, o]),
          d = (0, C.useMemo)(() => s.map((e) => ({ x: e, y: 0 })), [s]),
          f = n.formatMessage(
            {
              id: `learningBlock.discriminant.accessibleDescription`,
              defaultMessage: `{rootCase, select, positive {Quadratic y equals a x squared plus b x plus c with a {a}, b {b}, c {c}. The discriminant is {discriminant}, giving two real roots.} zero {Quadratic y equals a x squared plus b x plus c with a {a}, b {b}, c {c}. The discriminant is {discriminant}, giving one repeated real root.} negative {Quadratic y equals a x squared plus b x plus c with a {a}, b {b}, c {c}. The discriminant is {discriminant}, giving no real roots.} other {Equation y equals a x squared plus b x plus c with a {a}, b {b}, c {c}. The equation is not quadratic, so the discriminant does not apply.}}`,
            },
            {
              rootCase: l,
              a: n.formatNumber(i, { maximumFractionDigits: 2 }),
              b: n.formatNumber(a, { maximumFractionDigits: 2 }),
              c: n.formatNumber(o, { maximumFractionDigits: 2 }),
              discriminant: n.formatNumber(c, { maximumFractionDigits: 3 }),
            },
          );
        return (0, w.jsx)(m, {
          ...g(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -10, xMax: 10, yMin: -16, yMax: 16 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            { id: `quadratic`, kind: `sampled-function`, rpn: k, constants: u },
          ],
          points: d,
          ariaLabel: f,
        });
      }));
  }))();
}
L();
export {
  T as DiscriminantCaption,
  F as DiscriminantControls,
  I as DiscriminantVisualization,
};
//# sourceMappingURL=visualization-1efda6abf5a9.js.map
