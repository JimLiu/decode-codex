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
import {
  c as g,
  h as _,
  i as v,
  u as y,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import {
  a as b,
  n as x,
  o as S,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as C, t as w } from "./escape-latex-text-77b4ee5f398b.js";
import { n as T, t as E } from "./type-ffe33386dff8.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (o(),
      n(),
      x(),
      m(),
      s(),
      y(),
      C(),
      d(),
      E(),
      (D = i()),
      (O = { min: 5, max: 89, step: 1, defaultValue: 35 }),
      (k = T.parameters.angleDeg),
      (A = { baseMin: O.min, baseMax: O.max, step: O.step }),
      (j = 320),
      (M = 220),
      (N = 28),
      (P = 9.5),
      (F = 16),
      (I = P * 0.62),
      (L = 1.5),
      (R = {
        θ: `\\theta`,
        Θ: `\\Theta`,
        α: `\\alpha`,
        Α: `\\Alpha`,
        β: `\\beta`,
        Β: `\\Beta`,
        φ: `\\phi`,
        γ: `\\gamma`,
      }),
      (z = (e, t, n) => Math.min(Math.max(e, t), n)),
      (B = (e) => (e * Math.PI) / 180),
      (V = (e, t, n = 3) =>
        p(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (H = (e, t) =>
        p(e, t, {
          maximumFractionDigits: t % 1 == 0 ? 0 : 2,
          useGrouping: !1,
        })),
      (U = (e) => e.trim() || `θ`),
      (W = (e) => {
        let t = U(e);
        if (t.startsWith(`\\`)) return t;
        let n = t.match(/^(?<base>[^_]+)(?<suffix>_.+)$/u),
          r = n?.groups?.base ?? t,
          i = n?.groups?.suffix ?? ``;
        return `${R[r] ?? r}${i}`;
      }),
      (G = (e) => (Number.isFinite(e) ? z(e, k.min, k.max) : k.defaultValue)),
      (K = (e, t) => {
        let n = G(t.angleDeg),
          r = B(n),
          i = w(V(e, n, 2));
        return `\\tan(${i}^\\circ)=\\frac{${w(e.formatMessage({ id: `learningBlock.trigRatioTangent.oppositeSideLabel`, defaultMessage: `opposite` }))}}{${w(e.formatMessage({ id: `learningBlock.trigRatioTangent.adjacentSideLabel`, defaultMessage: `adjacent` }))}}=\\frac{\\sin(${i}^\\circ)}{\\cos(${i}^\\circ)}\\approx ${w(V(e, Math.tan(r), 4))}`;
      }),
      (q = ({ values: e }) => {
        let t = r();
        return (0, D.jsx)(u, {
          children: (0, D.jsx)(c, { content: K(t, e), format: `katex` }),
        });
      }),
      (J = (e, t) => {
        let n = 147.6,
          r = e * n,
          i = t * n,
          a = 48 + (244 - r) / 2,
          o = (M - i) / 2;
        return { pointB: { x: a + r, y: o + i }, pointC: { x: a, y: o } };
      }),
      (Y = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = U(e.angleLabel ?? `θ`),
          { inputSelectorProps: c } = b({
            allowed: k,
            control: A,
            onChange: (t) =>
              i(
                { ...e, angleDeg: t, angleLabel: s },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.angleDeg,
            valuesVersion: n,
          }),
          u = W(s);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(D.Fragment, {
            children: (0, D.jsx)(t, {
              id: `learningBlock.trigRatioTangent.useTheAngleSliderToUpdateThe`,
              defaultMessage: `Use the angle slider to update the right triangle and compare tangent with sine divided by cosine.`,
            }),
          }),
          children: (0, D.jsx)(h, {
            inputs: [{ variable: u, unit: `°`, ...c, ...f(o) }],
          }),
        });
      }),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = S({ allowed: k, control: A, value: e.angleDeg }),
          i = U(e.angleLabel ?? `θ`),
          a = B(n),
          o = Math.cos(a),
          s = Math.sin(a),
          c = s / Math.max(o, 1e-6),
          { pointB: l, pointC: u } = J(o, s),
          d = { x: u.x, y: l.y },
          f = Math.abs(l.x - u.x),
          m = Math.abs(l.y - u.y),
          h = Math.min(16, Math.min(f, m) / 4),
          y = { x: (l.x + u.x) / 2, y: (l.y + u.y) / 2 },
          b = (e) =>
            `${p(t, e, { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: !1 })}°`,
          x = (e) => Math.abs(e - 90) > 0.05,
          C = n,
          w = Math.max(0, 90 - n),
          T = b(C),
          E = b(w),
          O = t.formatMessage({
            id: `learningBlock.trigRatioTangent.adjacentSideLabel`,
            defaultMessage: `adjacent`,
          }),
          R = t.formatMessage({
            id: `learningBlock.trigRatioTangent.oppositeSideLabel`,
            defaultMessage: `opposite`,
          }),
          z = t.formatMessage({
            id: `learningBlock.trigRatioTangent.hypotenuseSideLabel`,
            defaultMessage: `hypotenuse`,
          }),
          W = (e) => ({
            x: Math.min(292, Math.max(N, e.x)),
            y: Math.min(192, Math.max(N, e.y)),
          }),
          G = (e, t) => {
            let n = t === `B` ? 26 : -14,
              r = t !== `A`,
              i = e.y - 16 >= N,
              a = r && i ? -14 : 14;
            return W({ x: e.x + n, y: e.y + a });
          },
          K = (e, t, n, r, i) => {
            if (!r) return null;
            let a = G(e, n),
              o = (i ? `${i} ${t}` : t).length,
              s = Math.max(23, o * I + 4),
              c = a.x - s / 2,
              l = a.y - F / 2,
              u = _({
                anchorX: e.x,
                anchorY: e.y,
                x: c,
                y: l,
                width: s,
                height: F,
              });
            return (0, D.jsx)(
              `g`,
              {
                transform: `translate(${c}, ${l})`,
                "data-thumbnail-label": !0,
                className:
                  n === `B`
                    ? void 0
                    : `opacity-0 transition-opacity duration-150 group-hover:opacity-100`,
                style: { pointerEvents: `none` },
                children: (0, D.jsx)(g, {
                  width: s,
                  height: F,
                  pointerSide: u.side,
                  pointerOffset: u.offset,
                  pointerTipOffset: u.tipOffset,
                  fill: v,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: L,
                  children: (0, D.jsx)(`text`, {
                    x: s / 2 + 0.5,
                    y: 8.75,
                    fontSize: P,
                    textAnchor: `middle`,
                    dominantBaseline: `middle`,
                    fill: `var(--learning-block-tooltip-text)`,
                    fontWeight: 500,
                    children: i
                      ? (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsx)(`tspan`, { opacity: 0.56, children: i }),
                            (0, D.jsx)(`tspan`, { dx: 4, children: t }),
                          ],
                        })
                      : t,
                  }),
                }),
              },
              n,
            );
          },
          q = t.formatMessage(
            {
              id: `learningBlock.trigRatioTangent.rightTriangleTangentVisualizationAtAngleAngle`,
              defaultMessage: `Right-triangle tangent visualization at angle {angle}. Adjacent is {adjacent}, opposite is {opposite}, hypotenuse is {hypotenuse}, and tangent is {tangent}.`,
            },
            {
              angle: `${V(t, n, 0)}°`,
              adjacent: V(t, o),
              opposite: V(t, s),
              hypotenuse: V(t, 1),
              tangent: V(t, c),
            },
          );
        return (0, D.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center`,
          children: (0, D.jsxs)(`svg`, {
            viewBox: `0 0 ${j} ${M}`,
            role: `img`,
            "aria-label": q,
            className: `group h-auto max-h-full w-full`,
            children: [
              (0, D.jsx)(`polygon`, {
                points: `${d.x},${d.y} ${l.x},${l.y} ${u.x},${u.y}`,
                fill: `color-mix(in srgb, var(--learning-block-accent) 8%, transparent)`,
                stroke: `none`,
              }),
              (0, D.jsx)(`line`, {
                x1: d.x,
                y1: d.y,
                x2: l.x,
                y2: l.y,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 2.5,
              }),
              (0, D.jsx)(`line`, {
                x1: d.x,
                y1: d.y,
                x2: u.x,
                y2: u.y,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: 2.5,
              }),
              (0, D.jsx)(`line`, {
                x1: l.x,
                y1: l.y,
                x2: u.x,
                y2: u.y,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.5,
              }),
              (0, D.jsx)(`path`, {
                d: `M ${d.x} ${d.y} L ${d.x + h} ${d.y} L ${d.x + h} ${d.y - h} L ${d.x} ${d.y - h} Z`,
                fill: `none`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.25,
              }),
              (0, D.jsx)(`circle`, {
                cx: l.x,
                cy: l.y,
                r: 5,
                fill: `var(--learning-block-accent)`,
              }),
              (0, D.jsx)(`path`, {
                d: `M ${l.x - 18} ${l.y} A 18 18 0 0 0 ${l.x - 18 * Math.cos(a)} ${l.y - 18 * Math.sin(a)}`,
                fill: `none`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 2,
              }),
              (0, D.jsx)(`circle`, {
                cx: u.x,
                cy: u.y,
                r: 5,
                fill: `var(--learning-block-accent)`,
              }),
              K(d, b(90), `A`, x(90)),
              K(l, T, `B`, x(C), i),
              K(u, E, `C`, x(w)),
              (0, D.jsxs)(`text`, {
                x: (d.x + l.x) / 2,
                y: d.y + 18,
                fontSize: 10.5,
                textAnchor: `middle`,
                fill: `var(--learning-block-color-companion)`,
                children: [
                  (0, D.jsxs)(`tspan`, { opacity: 0.68, children: [O, ` `] }),
                  (0, D.jsx)(`tspan`, { fontWeight: 600, children: H(t, o) }),
                ],
              }),
              (0, D.jsxs)(`text`, {
                x: d.x - 8,
                y: (d.y + u.y) / 2,
                fontSize: 10.5,
                textAnchor: `end`,
                dominantBaseline: `middle`,
                fill: `var(--learning-block-color-primary)`,
                children: [
                  (0, D.jsxs)(`tspan`, { opacity: 0.68, children: [R, ` `] }),
                  (0, D.jsx)(`tspan`, { fontWeight: 600, children: H(t, s) }),
                ],
              }),
              (0, D.jsxs)(`text`, {
                x: y.x + 10,
                y: y.y - 6,
                fontSize: 10.5,
                textAnchor: `start`,
                fill: `currentColor`,
                children: [
                  (0, D.jsxs)(`tspan`, { opacity: 0.68, children: [z, ` `] }),
                  (0, D.jsx)(`tspan`, { fontWeight: 600, children: H(t, 1) }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
Z();
export {
  q as TrigRatioTangentCaption,
  Y as TrigRatioTangentControls,
  X as TrigRatioTangentVisualization,
};
//# sourceMappingURL=visualization-2c651edb35f6.js.map
