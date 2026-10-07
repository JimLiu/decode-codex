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
import { n as g, t as _ } from "./escape-latex-text-77b4ee5f398b.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (o(),
      n(),
      m(),
      s(),
      g(),
      d(),
      (v = i()),
      (y = { min: 0, max: 360, step: 1, defaultValue: 35 }),
      (b = `\\theta`),
      (x = 380),
      (S = 240),
      (C = 112),
      (w = 120),
      (T = 80),
      (E = 24),
      (D = 244),
      (O = 54),
      (k = 96),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e, t) =>
        `${p(e, t, { maximumFractionDigits: 0, useGrouping: !1 })}°`),
      (M = (e, t, n = 3) =>
        p(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (N = (e) => {
        let t = e % 360;
        return t < 0 ? t + 360 : t;
      }),
      (P = (e) => {
        let t = N(e);
        if (Math.abs(t) <= 2 ** -52) return ``;
        let n = (t * Math.PI) / 180,
          r = w,
          i = C + E * Math.cos(n),
          a = w - E * Math.sin(n);
        return `M 136 ${r} A ${E} ${E} 0 ${+(t > 180)} 0 ${i} ${a}`;
      }),
      (F = (e, t) => {
        let n = A(t.angle, y.min, y.max),
          r = (N(n) * Math.PI) / 180,
          i = Math.sin(r) ** 2,
          a = Math.cos(r) ** 2,
          o = _(M(e, n, 2));
        return `\\sin^2(${o}^\\circ)+\\cos^2(${o}^\\circ)\\approx ${_(M(e, i, 3))}+${_(M(e, a, 3))}=1`;
      }),
      (I = ({ values: e }) => {
        let t = r();
        return (0, v.jsx)(u, {
          children: (0, v.jsx)(c, { content: F(t, e), format: `katex` }),
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = A(e.angle, y.min, y.max);
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(v.Fragment, {
            children: (0, v.jsx)(t, {
              id: `learningBlock.trigIdentityPythagorean.angleSliderUpdatesSineAndCosineComponents`,
              defaultMessage: `Angle slider updates sine and cosine components, their squares, and the identity sum on the unit circle.`,
            }),
          }),
          children: (0, v.jsx)(h, {
            inputs: [
              {
                variable: b,
                min: y.min,
                max: y.max,
                step: y.step,
                value: o,
                ...f(i),
                onChange: (t) => {
                  n(
                    { ...e, angle: t },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = A(e.angle, y.min, y.max),
          i = N(n),
          a = (i * Math.PI) / 180,
          o = Math.sin(a),
          s = Math.cos(a),
          c = Math.abs(o),
          l = Math.abs(s),
          u = o * o,
          d = s * s,
          f = u + d,
          p = C + T * s,
          m = w - T * o,
          h = P(i),
          g = k * d,
          _ = k - g,
          b = t.formatMessage(
            { id: `yaRtLc`, defaultMessage: `θ = {angle}` },
            { angle: j(t, n) },
          ),
          E = t.formatMessage(
            {
              id: `learningBlock.trigIdentityPythagorean.sinValue`,
              defaultMessage: `|sin θ| = {value}`,
            },
            { value: M(t, c, 3) },
          ),
          F = t.formatMessage(
            {
              id: `learningBlock.trigIdentityPythagorean.cosValue`,
              defaultMessage: `|cos θ| = {value}`,
            },
            { value: M(t, l, 3) },
          ),
          I = t.formatMessage(
            {
              id: `learningBlock.trigIdentityPythagorean.sin`,
              defaultMessage: `sin² θ`,
            },
            {},
          ),
          L = t.formatMessage(
            {
              id: `learningBlock.trigIdentityPythagorean.cos`,
              defaultMessage: `cos² θ`,
            },
            {},
          ),
          R = t.formatMessage(
            {
              id: `learningBlock.trigIdentityPythagorean.pythagoreanTrigIdentityVisualizationAtAngleAngle`,
              defaultMessage: `Pythagorean trig identity visualization at angle {angle}. Sine is {sinValue}, cosine is {cosValue}. Sine squared is {sinSquared}, cosine squared is {cosSquared}, and their sum is {sum}.`,
            },
            {
              angle: j(t, n),
              sinValue: M(t, o, 4),
              cosValue: M(t, s, 4),
              sinSquared: M(t, u, 4),
              cosSquared: M(t, d, 4),
              sum: M(t, f, 4),
            },
          );
        return (0, v.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-3`,
          children: (0, v.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${x} ${S}`,
            role: `img`,
            "aria-label": R,
            className: `max-h-[260px] max-w-[420px]`,
            children: [
              (0, v.jsx)(`circle`, {
                cx: C,
                cy: w,
                r: T,
                fill: `transparent`,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: 2,
              }),
              (0, v.jsx)(`line`, {
                x1: 32,
                y1: w,
                x2: 192,
                y2: w,
                stroke: `var(--text-primary)`,
                strokeWidth: 1,
                opacity: 0.35,
              }),
              (0, v.jsx)(`line`, {
                x1: C,
                y1: 40,
                x2: C,
                y2: 200,
                stroke: `var(--text-primary)`,
                strokeWidth: 1,
                opacity: 0.35,
              }),
              (0, v.jsx)(`line`, {
                x1: C,
                y1: w,
                x2: p,
                y2: m,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: 2.2,
              }),
              (0, v.jsx)(`line`, {
                x1: C,
                y1: w,
                x2: p,
                y2: w,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.5,
                strokeDasharray: `3 3`,
                opacity: 0.8,
              }),
              (0, v.jsx)(`line`, {
                x1: p,
                y1: w,
                x2: p,
                y2: m,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.5,
                strokeDasharray: `3 3`,
                opacity: 0.8,
              }),
              h
                ? (0, v.jsx)(`path`, {
                    d: h,
                    fill: `none`,
                    stroke: `var(--text-primary)`,
                    strokeWidth: 1.1,
                    opacity: 0.7,
                  })
                : null,
              (0, v.jsx)(`circle`, {
                cx: p,
                cy: m,
                r: 3.2,
                fill: `var(--learning-block-color-primary)`,
              }),
              (0, v.jsx)(`text`, {
                x: 140,
                y: 112,
                fill: `var(--text-primary)`,
                className: `text-[11px]`,
                children: b,
              }),
              (0, v.jsx)(`text`, {
                x: (C + p) / 2,
                y: 135,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[10px]`,
                children: F,
              }),
              (0, v.jsx)(`text`, {
                x: p >= C ? p + 8 : p - 8,
                y: (w + m) / 2,
                textAnchor: p >= C ? `start` : `end`,
                fill: `var(--text-primary)`,
                className: `text-[10px]`,
                children: E,
              }),
              (0, v.jsx)(`rect`, {
                x: D,
                y: O,
                width: k,
                height: k,
                fill: `transparent`,
                stroke: `var(--border-heavy)`,
                strokeWidth: 1.4,
              }),
              (0, v.jsx)(`rect`, {
                x: D,
                y: O,
                width: g,
                height: k,
                fill: `var(--learning-block-color-primary)`,
                opacity: 0.32,
              }),
              (0, v.jsx)(`rect`, {
                x: D + g,
                y: O,
                width: _,
                height: k,
                fill: `var(--learning-block-color-companion)`,
                opacity: 0.16,
              }),
              (0, v.jsx)(`line`, {
                x1: D + g,
                y1: O,
                x2: D + g,
                y2: 150,
                stroke: `var(--border-heavy)`,
                strokeWidth: 1,
                opacity: 0.8,
              }),
              g > 26
                ? (0, v.jsx)(`text`, {
                    x: D + g / 2,
                    y: 98,
                    textAnchor: `middle`,
                    fill: `var(--text-primary)`,
                    className: `text-[10px]`,
                    children: L,
                  })
                : null,
              _ > 26
                ? (0, v.jsx)(`text`, {
                    x: D + g + _ / 2,
                    y: 98,
                    textAnchor: `middle`,
                    fill: `var(--text-primary)`,
                    className: `text-[10px]`,
                    children: I,
                  })
                : null,
              (0, v.jsx)(`text`, {
                x: 292,
                y: 166,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[10px]`,
                children: `${M(t, d, 3)} + ${M(t, u, 3)} = ${M(t, f, 3)}`,
              }),
            ],
          }),
        });
      }));
  }))();
}
z();
export {
  I as TrigIdentityCaption,
  L as TrigIdentityControls,
  R as TrigIdentityVisualization,
};
//# sourceMappingURL=visualization-f30d70779e90.js.map
