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
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as y,
  n as b,
  o as x,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import { a as w, i as T, n as E, r as D } from "./template-d09a2fe7dec8.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (s(),
      (O = i()),
      n(),
      h(),
      b(),
      c(),
      S(),
      f(),
      _(),
      T(),
      D(),
      (k = a()),
      (A = 150),
      (j = 78),
      (M = 300),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : N((e - t) / (n - t), 0, 1)),
      (F = (e) => ({
        radius: e,
        diameter: 2 * e,
        circumference: 2 * Math.PI * e,
      })),
      (I = (e, t) =>
        m(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (L = w.parameters.radius),
      (R = { baseMin: E.min, baseMax: E.max, step: E.step }),
      (z = ({ values: e, setValues: n, valuesVersion: i }) => {
        "use forget";
        let a = r(),
          { inputSelectorProps: s } = y({
            allowed: L,
            control: R,
            onChange: (t) => {
              n(
                { ...e, radius: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.radius,
            valuesVersion: i,
          });
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(k.Fragment, {
            children: (0, k.jsx)(t, {
              id: `learningBlock.circleCircumference.circleRadiusSliderUpdatesTheCircumferenceAnd`,
              defaultMessage: `Circle radius slider updates the circumference and diameter.`,
            }),
          }),
          children: (0, k.jsx)(g, {
            inputs: [{ variable: E.label, ...s, ...p(a) }],
          }),
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = x({ allowed: L, control: R, value: e.radius });
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(l, {
            content: `C=2\\pi r=2\\pi(${C(I(t, F(n).radius))})=${C(I(t, F(n).circumference))}`,
            format: `katex`,
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = t === `thumbnail`,
          i = r(),
          { bounds: a, safeValue: o } = x({
            allowed: L,
            control: R,
            value: e.radius,
          }),
          s = F(o),
          c = I(i, s.radius),
          l = I(i, s.diameter),
          u = I(i, s.circumference),
          d = P(o, a.min, a.max),
          f = j + d * 46,
          p = Math.min(f * (n ? 1.22 : 1), 140),
          m = p + (n ? 10 : 16),
          h = (0, O.useId)(),
          g = i.formatMessage(
            {
              id: `learningBlock.circleCircumference.radiusLabel`,
              defaultMessage: `r = {radius}`,
            },
            { radius: c },
          ),
          _ = i.formatMessage(
            {
              id: `learningBlock.circleCircumference.diameterLabel`,
              defaultMessage: `d = {diameter}`,
            },
            { diameter: l },
          ),
          y = i.formatMessage(
            {
              id: `learningBlock.circleCircumference.visualizationAccessibleLabel`,
              defaultMessage: `Circle with radius {radius}, diameter {diameter}, and circumference {circumference}.`,
            },
            { radius: c, diameter: l, circumference: u },
          ),
          b = i.formatMessage({
            id: `learningBlock.circleCircumference.circumference`,
            defaultMessage: `Circumference`,
          });
        return (0, k.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${M} ${M}`,
          role: `img`,
          "aria-label": y,
          className: n
            ? `block h-full max-h-none w-full max-w-none`
            : `mx-auto block max-h-[320px] max-w-[320px]`,
          children: [
            (0, k.jsx)(`circle`, {
              cx: A,
              cy: A,
              r: p,
              fill: `transparent`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: n ? 3 : 1.5,
            }),
            (0, k.jsx)(`defs`, {
              children: (0, k.jsx)(`path`, {
                id: h,
                d: `M ${A - m} ${A} A ${m} ${m} 0 0 0 ${A + m} ${A}`,
              }),
            }),
            !n &&
              (0, k.jsx)(`text`, {
                textAnchor: `middle`,
                fill: `var(--learning-block-accent)`,
                className: `text-xs font-semibold`,
                children: (0, k.jsx)(`textPath`, {
                  href: `#${h}`,
                  startOffset: `50%`,
                  children: b,
                }),
              }),
            n
              ? (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(v, {
                      from: { x: A - p, y: A },
                      to: { x: A + p, y: A },
                      variant: `solidNeutral`,
                      color: `var(--learning-block-color-companion)`,
                      strokeWidth: 3,
                    }),
                    (0, k.jsx)(`circle`, {
                      cx: A,
                      cy: A,
                      r: 5,
                      fill: `var(--text-primary)`,
                    }),
                  ],
                })
              : (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(v, {
                      from: { x: A - p, y: A },
                      to: { x: A + p, y: A },
                      variant: `guideDashed`,
                      color: `var(--learning-block-color-companion)`,
                      strokeWidth: 1.5,
                      label: _,
                      labelPlacement: `below`,
                      labelColor: `var(--text-primary)`,
                      labelClassName: `font-semibold`,
                      labelClampBounds: {
                        left: 12,
                        right: 288,
                        top: 12,
                        bottom: 288,
                      },
                    }),
                    (0, k.jsx)(v, {
                      from: { x: A, y: A },
                      to: { x: A, y: A - p },
                      variant: `guideDashed`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: 1.5,
                      label: g,
                      labelPlacement: `right`,
                      labelColor: `var(--text-primary)`,
                      labelClassName: `font-semibold`,
                      labelClampBounds: {
                        left: 12,
                        right: 288,
                        top: 12,
                        bottom: 288,
                      },
                    }),
                    (0, k.jsx)(`circle`, {
                      cx: A,
                      cy: A,
                      r: 3,
                      fill: `var(--text-primary)`,
                    }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
H();
export {
  B as CircleCircumferenceCaption,
  z as CircleCircumferenceControls,
  V as CircleCircumferenceVisualization,
};
//# sourceMappingURL=visualization-5e032b6c1187.js.map
