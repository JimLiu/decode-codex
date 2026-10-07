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
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  n as y,
  o as b,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  o as x,
  p as S,
  t as C,
  u as ee,
} from "./triangle-visual-language-b231e2b57097.js";
import { n as w, t as T } from "./escape-latex-text-77b4ee5f398b.js";
import { i as E, n as D, o as O, r as k, t as A } from "./type-cb23494cad1e.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      y(),
      m(),
      s(),
      w(),
      d(),
      S(),
      g(),
      O(),
      A(),
      (j = i()),
      (M = 320),
      (N = 240),
      (P = 184),
      (F = 72),
      (I = 200),
      (L = 160),
      (R = 16),
      (z = 8),
      (B = 6),
      (V = (e, t, n) => Math.min(Math.max(e, t), n)),
      (H = (e, t, n) => {
        let r = n.toString().split(`.`)[1]?.length ?? 0,
          i = Math.min(3, r);
        return p(e, t, {
          minimumFractionDigits: i,
          maximumFractionDigits: i,
          useGrouping: !1,
        });
      }),
      (U = (e, t) => ({ area: 0.5 * e * t })),
      (W = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: t > 0 && t < 0.01 ? 5 : 2,
          useGrouping: !1,
        })),
      (G = D.parameters.base),
      (K = D.parameters.height),
      (q = { baseMin: k.min, baseMax: k.max, step: k.step }),
      (J = { baseMin: E.min, baseMax: E.max, step: E.step }),
      (Y = (e, t) => V(N / 2 - (e + t) / 2, R - e, N - R - t)),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = b({ allowed: G, control: q, value: e.base }),
          { safeValue: i } = b({ allowed: K, control: J, value: e.height }),
          { area: a } = U(n, i);
        return (0, j.jsx)(u, {
          children: (0, j.jsx)(c, {
            content: `A=\\frac{1}{2}(${T(H(t, n, k.step))})(${T(H(t, i, E.step))})=${T(W(t, a))}`,
            format: `katex`,
          }),
        });
      }),
      (Z = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s } = v({
            allowed: G,
            control: q,
            onChange: (t) => {
              i(
                { ...e, base: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.base,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = v({
            allowed: K,
            control: J,
            onChange: (t) => {
              i(
                { ...e, height: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.height,
            valuesVersion: n,
          });
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(j.Fragment, {
            children: (0, j.jsx)(t, {
              id: `learningBlock.triangleArea.baseAndHeightSlidersUpdateTheTriangle`,
              defaultMessage: `Base and height sliders update the triangle area.`,
            }),
          }),
          children: (0, j.jsx)(h, {
            inputs: [
              { variable: k.label, ...s, ...f(o) },
              { variable: E.label, ...c, ...f(o) },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { bounds: a, safeValue: o } = b({
            allowed: G,
            control: q,
            value: e.base,
          }),
          { bounds: s, safeValue: c } = b({
            allowed: K,
            control: J,
            value: e.height,
          }),
          { area: l } = U(o, c),
          u = Math.min(I / a.max, L / s.max),
          d = o * u,
          f = c * u,
          p = H(n, o, k.step),
          m = H(n, c, E.step),
          h = W(n, l),
          g = n.formatMessage(
            { id: `i4R4mc`, defaultMessage: `b = {base}` },
            { base: p },
          ),
          v = n.formatMessage(
            { id: `QwgZCD`, defaultMessage: `h = {height}` },
            { height: m },
          ),
          y = Math.max(F, v.length * B + 12),
          S = { x: y, y: P },
          w = { x: y + d, y: P },
          T = { x: y, y: P - f },
          D = { x: w.x, y: T.y },
          O = n.formatMessage(
            {
              id: `learningBlock.triangleArea.triangleAreaIsAreaWithBaseBase`,
              defaultMessage: `Triangle area is {area} with base {base} and height {height}.`,
            },
            { area: h, base: p, height: m },
          ),
          A = i
            ? Y(
                Math.min(T.y, S.y - f / 2 - z, S.y + 16 - z),
                Math.max(S.y, w.y, S.y - f / 2 + z, S.y + 16 + 4),
              )
            : 0;
        return (0, j.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-1` : `learning-block-wide-safe-spacing p-4`}`,
          children: (0, j.jsx)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${M} ${N}`,
            role: `img`,
            "aria-label": O,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `h-auto max-h-full w-full`,
            children: (0, j.jsxs)(`g`, {
              transform: A === 0 ? void 0 : `translate(0 ${A})`,
              children: [
                (0, j.jsx)(ee, { points: [S, w, T], stroke: C }),
                (0, j.jsx)(_, { from: T, to: D, variant: `guideDashed` }),
                (0, j.jsx)(_, { from: D, to: w, variant: `guideDashed` }),
                (0, j.jsx)(_, {
                  from: S,
                  to: w,
                  color: `transparent`,
                  label: g,
                  labelColor: x,
                  labelPlacement: `below`,
                }),
                (0, j.jsx)(_, {
                  from: S,
                  to: T,
                  color: `transparent`,
                  label: v,
                  labelColor: x,
                  labelPlacement: `left`,
                }),
              ],
            }),
          }),
        });
      }));
  }))();
}
$();
export {
  X as TriangleAreaCaption,
  Z as TriangleAreaControls,
  Q as TriangleAreaVisualization,
};
//# sourceMappingURL=visualization-71c6c0d24f73.js.map
