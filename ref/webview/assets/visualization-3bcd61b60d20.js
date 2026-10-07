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
import {
  i as d,
  o as f,
  r as p,
  t as m,
} from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, n as v, t as y } from "./math-block-plane-d8cc6fa3a926.js";
import {
  n as b,
  t as x,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import { a as w, n as T, r as E, t as D } from "./template-aa40bbaeb218.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (o(),
      n(),
      h(),
      s(),
      S(),
      d(),
      b(),
      _(),
      w(),
      (O = i()),
      (k = 7),
      (A = 1),
      (j = `var(--learning-block-accent)`),
      (M = {
        mode: `bounds`,
        bounds: { xMin: -1.5, xMax: 15.5, yMin: -3, yMax: 14 },
      }),
      (N = { a: D.defaultValue, b: T.defaultValue, c: E.defaultValue }),
      (P = (e, t, n) => Math.min(Math.max(e, t), n)),
      (F = (e, t) => ({
        min: Math.max(E.min, Math.abs(e - t) + A),
        max: Math.min(E.max, e + t - A),
      })),
      (I = (e) => {
        let t = P(e.a, D.min, D.max),
          n = P(e.b, T.min, T.max),
          r = P(e.c, E.min, E.max),
          { min: i, max: a } = F(t, n);
        return { a: t, b: n, c: i <= a ? P(r, i, a) : P(r, E.min, E.max) };
      }),
      (L = (e, t, n = 2) =>
        m(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (R = (e) => (e.a + e.b + e.c) / 2),
      (z = (e) => {
        let t = R(e),
          n = t * (t - e.a) * (t - e.b) * (t - e.c);
        return Math.sqrt(Math.max(n, 0));
      }),
      (B = (e) => {
        let t = { x: k - e.c / 2, y: 0 },
          n = { x: k + e.c / 2, y: 0 },
          r = (e.b ** 2 + e.c ** 2 - e.a ** 2) / (2 * e.c),
          i = Math.sqrt(Math.max(e.b ** 2 - r ** 2, 0));
        return { pointA: t, pointB: n, pointC: { x: t.x + r, y: i } };
      }),
      (V = ({ values: e }) => {
        let t = r(),
          n = I(e),
          i = R(n),
          a = z(n);
        return (0, O.jsxs)(u, {
          children: [
            (0, O.jsx)(c, {
              content: `s=\\frac{a+b+c}{2}=${C(L(t, i, 2))}`,
              format: `katex`,
            }),
            (0, O.jsx)(c, {
              content: `A=\\sqrt{s(s-a)(s-b)(s-c)}\\approx ${C(L(t, a, 2))}`,
              format: `katex`,
            }),
          ],
        });
      }),
      (H = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = I(e),
          s = F(o.a, o.b);
        return (0, O.jsx)(l, {
          screenReaderContent: (0, O.jsx)(O.Fragment, {
            children: (0, O.jsx)(t, {
              id: `learningBlock.heronsFormulaArea.sideLengthSlidersUpdateTheTriangleSemiperimeter`,
              defaultMessage: `Side length sliders update the triangle, semiperimeter, and area from Heron's formula. The c slider is limited so the triangle stays valid and visible. The triangle is drawn on a consistent scale.`,
            }),
          }),
          children: (0, O.jsx)(g, {
            inputs: [
              {
                variable: D.label,
                min: D.min,
                max: D.max,
                step: D.step,
                value: o.a,
                onChange: (e) =>
                  n(
                    I({ ...o, a: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                ...p(i),
              },
              {
                variable: T.label,
                min: T.min,
                max: T.max,
                step: T.step,
                value: o.b,
                onChange: (e) =>
                  n(
                    I({ ...o, b: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                ...p(i),
              },
              {
                variable: E.label,
                min: s.min,
                max: s.max,
                step: E.step,
                value: o.c,
                onChange: (e) =>
                  n(
                    I({ ...o, c: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                ...p(i),
              },
            ],
          }),
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = I(e),
          o = i ? N : a,
          s = R(o),
          c = z(o),
          { pointA: l, pointB: u, pointC: d } = B(o),
          p = n.formatMessage(
            {
              id: `learningBlock.heronsFormulaArea.triangleWithSideLengthsABAnd`,
              defaultMessage: `Triangle with side lengths {a}, {b}, and {c}. The semiperimeter is {s}, and Heron's formula gives area {areaCount, plural, one {{area} square unit} other {{area} square units}}.`,
            },
            {
              areaCount: f(c, { maximumFractionDigits: 2 }),
              a: L(n, o.a, 1),
              b: L(n, o.b, 1),
              c: L(n, o.c, 1),
              s: L(n, s, 2),
              area: L(n, c, 2),
            },
          ),
          m = n.formatMessage(
            {
              id: `learningBlock.heronsFormulaArea.sideALabel`,
              defaultMessage: `a = {a}`,
            },
            { a: L(n, o.a, 1) },
          ),
          h = n.formatMessage(
            {
              id: `learningBlock.heronsFormulaArea.sideBLabel`,
              defaultMessage: `b = {b}`,
            },
            { b: L(n, o.b, 1) },
          ),
          g = n.formatMessage(
            {
              id: `learningBlock.heronsFormulaArea.sideCLabel`,
              defaultMessage: `c = {c}`,
            },
            { c: L(n, o.c, 1) },
          ),
          _ = {
            kind: `highlight`,
            points: [l, u, d],
            fill: j,
            stroke: `transparent`,
            opacity: i ? 0.2 : 0.14,
          },
          b = [
            {
              id: `side-c`,
              from: l,
              to: u,
              label: i ? void 0 : g,
              labelStyle: `foreground_text`,
              labelPlacement: `below`,
              labelOffsetPx: 15,
              stroke: j,
              strokeWidth: i ? 2.6 : 2.2,
            },
            {
              id: `side-b`,
              from: l,
              to: d,
              label: i ? void 0 : h,
              labelStyle: `foreground_text`,
              labelPlacement: `left`,
              labelOffsetPx: 15,
              stroke: j,
              strokeWidth: i ? 2.6 : 2.2,
            },
            {
              id: `side-a`,
              from: u,
              to: d,
              label: i ? void 0 : m,
              labelStyle: `foreground_text`,
              labelPlacement: `right`,
              labelOffsetPx: 15,
              stroke: j,
              strokeWidth: i ? 2.6 : 2.2,
            },
          ];
        return (0, O.jsx)(v, {
          ...x(t),
          viewport: M,
          grid: y,
          polygons: [_],
          segments: b,
          ariaLabel: p,
        });
      }));
  }))();
}
W();
export {
  V as HeronsFormulaAreaCaption,
  H as HeronsFormulaAreaControls,
  U as HeronsFormulaAreaVisualization,
};
//# sourceMappingURL=visualization-3bcd61b60d20.js.map
