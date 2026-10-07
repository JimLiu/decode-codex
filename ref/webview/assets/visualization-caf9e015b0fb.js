import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { t as p } from "./format-angle-label-c36b95245319.js";
import { h as m } from "./analytics-6fadb24fe95c.js";
var h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      (h = r()),
      n(),
      d(),
      s(),
      m(),
      (g = i()),
      (_ = 280),
      (v = 220),
      (y = { x: 52, y: 172 }),
      (b = { min: 5, max: 175, step: 1, defaultValue: 45 }),
      (x = { min: 0.5, max: 6, step: 0.1, defaultValue: 3 }),
      (S = {
        axis: `var(--border-heavy)`,
        text: `var(--text-primary)`,
        textMuted: `var(--text-secondary)`,
        vectorA: `#0b84ff`,
        vectorB: `#0f766e`,
        arc: `var(--text-secondary)`,
      }),
      (C = (e, t, n) => Math.min(Math.max(e, t), n)),
      (w = (e) => (e * Math.PI) / 180),
      (T = (e, t = 2) => e.toFixed(t).replace(/\.?0+$/, ``)),
      (E = (e) => ({
        angleDeg: C(e.angleDeg, b.min, b.max),
        magnitudeA: C(e.magnitudeA, x.min, x.max),
        magnitudeB: C(e.magnitudeB, x.min, x.max),
      })),
      (D = (e) => 52 + e * 14),
      (O = (e) => {
        let t =
          e.match(
            /\\cos(?:\\left)?\s*\(?\s*(?<angle>\\[A-Za-z]+(?:_[A-Za-z0-9]+)?|[A-Za-z]+(?:_[A-Za-z0-9]+)?)/i,
          )?.groups?.angle ?? `\\theta`;
        return p(t) ?? t;
      }),
      (k = (e, t) => {
        if (Math.abs(e) <= 2 ** -52) return ``;
        let n = y.x + t,
          r = y.y,
          i = y.x + t * Math.cos(e),
          a = y.y - t * Math.sin(e);
        return `M ${n} ${r} A ${t} ${t} 0 ${+(e > Math.PI)} 0 ${i} ${a}`;
      }),
      (A = ({ values: e }) => {
        let t = E(e),
          n = t.magnitudeA * t.magnitudeB * Math.cos(w(t.angleDeg));
        return (0, g.jsx)(u, {
          children: (0, g.jsx)(c, {
            content: `\\vec a\\cdot\\vec b=\\|a\\|\\|b\\|\\cos\\theta\\approx ${T(n)}`,
            format: `katex`,
          }),
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let r = E(e);
        return (0, g.jsx)(l, {
          screenReaderContent: (0, g.jsx)(g.Fragment, {
            children: (0, g.jsx)(t, {
              id: `learningBlock.dotProductAngle.dotProductControlsAdjustAngleAndBoth`,
              defaultMessage: `Dot product controls adjust angle and both vector magnitudes to update the computed dot product.`,
            }),
          }),
          children: (0, g.jsx)(f, {
            inputs: [
              {
                variable: `\\theta`,
                min: b.min,
                max: b.max,
                step: b.step,
                value: r.angleDeg,
                onChange: (e) =>
                  n(
                    E({ ...r, angleDeg: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `\\|a\\|`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: r.magnitudeA,
                onChange: (e) =>
                  n(
                    E({ ...r, magnitudeA: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `\\|b\\|`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: r.magnitudeB,
                onChange: (e) =>
                  n(
                    E({ ...r, magnitudeB: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ content: e, values: t }) => {
        "use forget";
        let n = (0, h.useId)().replace(/:/g, ``),
          r = E(t),
          i = r.angleDeg,
          a = w(i),
          o = O(e),
          s = Math.cos(a),
          c = r.magnitudeA * r.magnitudeB * s,
          l = D(r.magnitudeA),
          u = D(r.magnitudeB),
          d = Math.min(36, 0.34 * Math.min(l, u)),
          f = { x: y.x + l, y: y.y },
          p = { x: y.x + u * Math.cos(a), y: y.y - u * Math.sin(a) },
          m = k(a, d),
          b = {
            x: y.x + (d + 13) * Math.cos(a / 2),
            y: y.y - (d + 13) * Math.sin(a / 2),
          },
          x = `|a| = ${T(r.magnitudeA)}`,
          C = `|b| = ${T(r.magnitudeB)}`,
          A = `a·b = |a||b|cos(${o})`,
          j = `dot product ≈ ${T(c)}`,
          M = `Dot product angle visualization. Vectors a and b form an angle of ${T(i, 1)} degrees. Vector magnitudes are ${T(r.magnitudeA)} and ${T(r.magnitudeB)}. Dot product is ${T(c)}.`;
        return (0, g.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, g.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${_} ${v}`,
            role: `img`,
            "aria-label": M,
            className: `max-h-[240px] max-w-[280px]`,
            children: [
              (0, g.jsxs)(`defs`, {
                children: [
                  (0, g.jsx)(`marker`, {
                    id: `${n}-arrow-a`,
                    markerWidth: `7`,
                    markerHeight: `7`,
                    refX: `5`,
                    refY: `3.5`,
                    orient: `auto`,
                    children: (0, g.jsx)(`path`, {
                      d: `M0 0 L7 3.5 L0 7 z`,
                      fill: S.vectorA,
                    }),
                  }),
                  (0, g.jsx)(`marker`, {
                    id: `${n}-arrow-b`,
                    markerWidth: `7`,
                    markerHeight: `7`,
                    refX: `5`,
                    refY: `3.5`,
                    orient: `auto`,
                    children: (0, g.jsx)(`path`, {
                      d: `M0 0 L7 3.5 L0 7 z`,
                      fill: S.vectorB,
                    }),
                  }),
                ],
              }),
              (0, g.jsx)(`line`, {
                x1: y.x - 20,
                y1: y.y,
                x2: 264,
                y2: y.y,
                stroke: S.axis,
                strokeWidth: 1.2,
                opacity: 0.5,
              }),
              (0, g.jsx)(`line`, {
                x1: y.x,
                y1: y.y + 14,
                x2: y.x,
                y2: 24,
                stroke: S.axis,
                strokeWidth: 1.2,
                opacity: 0.35,
              }),
              (0, g.jsx)(`line`, {
                x1: y.x,
                y1: y.y,
                x2: f.x,
                y2: f.y,
                stroke: S.vectorA,
                strokeWidth: 2.8,
                markerEnd: `url(#${n}-arrow-a)`,
              }),
              (0, g.jsx)(`line`, {
                x1: y.x,
                y1: y.y,
                x2: p.x,
                y2: p.y,
                stroke: S.vectorB,
                strokeWidth: 2.4,
                markerEnd: `url(#${n}-arrow-b)`,
              }),
              m
                ? (0, g.jsx)(`path`, {
                    d: m,
                    fill: `none`,
                    stroke: S.arc,
                    strokeWidth: 1.4,
                    opacity: 0.9,
                  })
                : null,
              (0, g.jsx)(`circle`, { cx: y.x, cy: y.y, r: 3.2, fill: S.text }),
              (0, g.jsx)(`text`, {
                x: (y.x + f.x) / 2,
                y: y.y + 16,
                textAnchor: `middle`,
                fill: S.text,
                className: `text-[11px]`,
                children: x,
              }),
              (0, g.jsx)(`text`, {
                x: (y.x + p.x) / 2 + 8,
                y: (y.y + p.y) / 2 - 6,
                textAnchor: `start`,
                fill: S.text,
                className: `text-[11px]`,
                children: C,
              }),
              (0, g.jsx)(`text`, {
                x: b.x,
                y: b.y,
                textAnchor: `middle`,
                fill: S.arc,
                className: `text-[11px]`,
                children: o,
              }),
              (0, g.jsx)(`text`, {
                x: 14,
                y: 30,
                fill: S.text,
                className: `text-[11px]`,
                children: A,
              }),
              (0, g.jsx)(`text`, {
                x: 14,
                y: 46,
                fill: S.textMuted,
                className: `text-[11px]`,
                children: j,
              }),
              (0, g.jsx)(`text`, {
                x: 14,
                y: 62,
                fill: S.textMuted,
                className: `text-[11px]`,
                children: `cos(${o}) ≈ ${T(s)}`,
              }),
            ],
          }),
        });
      }));
  }))();
}
N();
export {
  A as DotProductAngleCaption,
  j as DotProductAngleControls,
  M as DotProductAngleVisualization,
};
//# sourceMappingURL=visualization-caf9e015b0fb.js.map
