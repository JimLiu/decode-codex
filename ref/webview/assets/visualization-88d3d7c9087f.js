import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { i as d, r as f } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as p,
  n as m,
  o as h,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as g, t as _ } from "./type-6d69838b61ac.js";
var v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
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
  K;
function q() {
  return (q = e(() => {
    (o(),
      n(),
      m(),
      l(),
      s(),
      d(),
      _(),
      (v = i()),
      (y = 4),
      (b = 3),
      (x = 96),
      (S = 72),
      (C = 448),
      (w = 224),
      (T = 104),
      (E = 120),
      (D = 328),
      (O = 240),
      (k = 120),
      (A = 60),
      (j = 50),
      (M = 180),
      (N = 0.6),
      (P = g.parameters.scaleFactor),
      (F = { baseMin: P.min, baseMax: P.max, step: 0.25 }),
      (I = (e) => e.toString().split(`.`)[1]?.length ?? 0),
      (L = (e, t) => Number((e * t).toFixed(I(e)))),
      (R = (e) => ({ height: L(e, b), width: L(e, y) })),
      (z = (e) => (e < 1 ? `reduction` : e > 1 ? `enlargement` : `same`)),
      (B = ({ centerX: e, centerY: t, scale: n }) =>
        (0, v.jsxs)(`g`, {
          transform: `translate(${e} ${t}) scale(${n})`,
          children: [
            (0, v.jsx)(`rect`, {
              "data-scaling-fill": `card`,
              x: -48,
              y: -36,
              width: x,
              height: S,
              rx: 5,
              fill: `var(--learning-block-accent-surface)`,
            }),
            (0, v.jsx)(`circle`, {
              "data-scaling-fill": `marker`,
              cx: 24,
              cy: -16,
              r: 6,
              fill: `var(--learning-block-color-companion)`,
            }),
            (0, v.jsx)(`path`, {
              "data-scaling-fill": `mountain`,
              d: `M -40 28 L -16 -8 L 8 16 L 20 0 L 40 28 Z`,
              fill: `var(--learning-block-color-primary)`,
              opacity: 0.6,
            }),
          ],
        })),
      (V = ({ centerX: e, label: t, width: n, y: r }) => {
        let i = e - n / 2,
          a = e + n / 2;
        return (0, v.jsx)(`g`, {
          children: (0, v.jsx)(f, {
            from: { x: i, y: r },
            to: { x: a, y: r },
            variant: `cappedNeutral`,
            opacity: 0.3,
            strokeWidth: 1,
            capLength: 8,
            label: t,
            labelPlacement: `below`,
            labelOffsetPx: 16,
            labelOrientation: `horizontal`,
            labelColor: `var(--text-primary)`,
            labelClassName: `text-xs font-semibold`,
          }),
        });
      }),
      (H = ({ height: e, label: t, labelSide: n, x: r, centerY: i }) => {
        let a = i - e / 2,
          o = i + e / 2;
        return (0, v.jsx)(`g`, {
          children: (0, v.jsx)(f, {
            from: { x: r, y: a },
            to: { x: r, y: o },
            variant: `cappedNeutral`,
            opacity: 0.3,
            strokeWidth: 1,
            capLength: 8,
            label: t,
            labelPlacement: n,
            labelOffsetPx: 12,
            labelOrientation: `horizontal`,
            labelColor: `var(--text-primary)`,
            labelClassName: `text-xs font-semibold`,
          }),
        });
      }),
      (U = ({ endX: e, label: t, startX: n, y: r }) =>
        (0, v.jsx)(`g`, {
          children: (0, v.jsx)(f, {
            from: { x: n, y: r },
            to: { x: e, y: r },
            variant: `roundedArrowAccent`,
            opacity: 0.4,
            strokeWidth: 1.5,
            arrowHeadLength: 8,
            arrowHeadHalfWidth: 4,
            label: t,
            labelPlacement: `above`,
            labelOffsetPx: 8,
            labelOrientation: `horizontal`,
            labelColor: `var(--text-primary)`,
            labelClassName: `text-xs font-semibold`,
          }),
        })),
      (W = (e, t) => e.formatNumber(t, { maximumFractionDigits: 20 })),
      (G = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s, safeValue: l } = p({
            allowed: P,
            control: F,
            onChange: (t) =>
              i(
                { ...e, scaleFactor: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.scaleFactor,
            valuesVersion: n,
          }),
          d = R(l),
          f = z(l),
          m = W(o, l),
          h = W(o, y),
          g = W(o, b),
          _ = W(o, d.width),
          x = W(o, d.height),
          S = o.formatMessage({
            id: `learningBlock.fixedRatioScaling.scaleFactor`,
            defaultMessage: `Scale factor`,
          }),
          C =
            f === `reduction`
              ? o.formatMessage(
                  {
                    id: `learningBlock.fixedRatioScaling.scaleFactorReductionValue`,
                    defaultMessage: `{scale} times, a reduction`,
                  },
                  { scale: m },
                )
              : f === `enlargement`
                ? o.formatMessage(
                    {
                      id: `learningBlock.fixedRatioScaling.scaleFactorEnlargementValue`,
                      defaultMessage: `{scale} times, an enlargement`,
                    },
                    { scale: m },
                  )
                : o.formatMessage(
                    {
                      id: `learningBlock.fixedRatioScaling.scaleFactorSameSizeValue`,
                      defaultMessage: `{scale} times, the same size`,
                    },
                    { scale: m },
                  );
        return (0, v.jsx)(c, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.fixedRatioScaling.localizedScaleFactorChangesBothDimensions`,
            defaultMessage: `The scale factor changes the width and height together. The original is {originalWidth} by {originalHeight}. The scaled copy is {width} by {height}, so its width-to-height ratio stays {originalWidth} to {originalHeight}.`,
            values: {
              originalWidth: h,
              originalHeight: g,
              width: _,
              height: x,
            },
          }),
          children: (0, v.jsx)(u, {
            inputs: [
              {
                ...s,
                variable: S,
                variableFormat: `text`,
                displayValue: l,
                formatValueForInput: (e) =>
                  o.formatNumber(e, {
                    maximumFractionDigits: 20,
                    useGrouping: !1,
                  }),
                ariaLabel: S,
                ariaValueText: C,
              },
            ],
          }),
        });
      }),
      (K = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { safeValue: i } = h({
            allowed: P,
            control: F,
            value: e.scaleFactor,
          }),
          a = R(i),
          o = W(n, i),
          s = W(n, y),
          c = W(n, b),
          l = W(n, a.width),
          u = W(n, a.height),
          d = x * i,
          f = S * i,
          p = t === `thumbnail`,
          m = z(i),
          g = n.formatMessage({
            id: `learningBlock.fixedRatioScaling.original`,
            defaultMessage: `Original`,
          }),
          _ = n.formatMessage({
            id: `learningBlock.fixedRatioScaling.scaled`,
            defaultMessage: `Scaled`,
          }),
          I =
            m === `reduction`
              ? n.formatMessage(
                  {
                    id: `learningBlock.fixedRatioScaling.reductionVisualizationAriaLabel`,
                    defaultMessage: `An original picture card is {originalWidth} units wide and {originalHeight} units high. The scaled result is a reduction. With scale factor {scale}, it is {width} units wide and {height} units high. Both cards have width-to-height ratio {originalWidth} to {originalHeight}.`,
                  },
                  {
                    scale: o,
                    originalWidth: s,
                    originalHeight: c,
                    width: l,
                    height: u,
                  },
                )
              : m === `enlargement`
                ? n.formatMessage(
                    {
                      id: `learningBlock.fixedRatioScaling.enlargementVisualizationAriaLabel`,
                      defaultMessage: `An original picture card is {originalWidth} units wide and {originalHeight} units high. The scaled result is an enlargement. With scale factor {scale}, it is {width} units wide and {height} units high. Both cards have width-to-height ratio {originalWidth} to {originalHeight}.`,
                    },
                    {
                      scale: o,
                      originalWidth: s,
                      originalHeight: c,
                      width: l,
                      height: u,
                    },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.fixedRatioScaling.sameSizeVisualizationAriaLabel`,
                      defaultMessage: `An original picture card is {originalWidth} units wide and {originalHeight} units high. The scaled result is the same size. With scale factor {scale}, it is {width} units wide and {height} units high. Both cards have width-to-height ratio {originalWidth} to {originalHeight}.`,
                    },
                    {
                      scale: o,
                      originalWidth: s,
                      originalHeight: c,
                      width: l,
                      height: u,
                    },
                  );
        if (p) {
          let e = N,
            t = N * i,
            n = M - (x * t) / 2;
          return (0, v.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center p-1`,
            children: (0, v.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 ${O} ${k}`,
              role: `img`,
              "aria-label": I,
              className: `h-full w-full`,
              children: [
                (0, v.jsx)(B, { centerX: j, centerY: A, scale: e }),
                (0, v.jsx)(B, { centerX: M, centerY: A, scale: t }),
                (0, v.jsx)(U, { startX: 86.8, endX: n - 8, y: A }),
              ],
            }),
          });
        }
        let L = D - d / 2;
        return (0, v.jsxs)(`div`, {
          className: `learning-block-wide-safe-spacing flex h-full w-full flex-col items-center justify-center p-6`,
          role: `img`,
          "aria-label": I,
          children: [
            (0, v.jsxs)(`div`, {
              className: `grid w-full max-w-[560px] shrink-0 grid-cols-2 gap-4 px-8 pb-1 sm:gap-8 sm:px-0`,
              "aria-hidden": `true`,
              children: [
                (0, v.jsx)(`div`, {
                  className: `min-w-0 px-2 text-center text-xs font-semibold [overflow-wrap:anywhere] hyphens-auto`,
                  "data-scaling-label": `original`,
                  dir: `auto`,
                  lang: n.locale,
                  children: g,
                }),
                (0, v.jsx)(`div`, {
                  className: `min-w-0 px-2 text-center text-xs font-semibold [overflow-wrap:anywhere] hyphens-auto`,
                  "data-scaling-label": `scaled`,
                  dir: `auto`,
                  lang: n.locale,
                  children: _,
                }),
              ],
            }),
            (0, v.jsx)(`div`, {
              className: `min-h-0 w-full max-w-[560px] flex-1`,
              children: (0, v.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${C} ${w}`,
                "aria-hidden": `true`,
                className: `h-full w-full`,
                children: [
                  (0, v.jsx)(B, { centerX: E, centerY: T, scale: 1 }),
                  (0, v.jsx)(B, { centerX: D, centerY: T, scale: i }),
                  (0, v.jsx)(U, {
                    startX: 176,
                    endX: L - 8,
                    y: T,
                    label: `×${o}`,
                  }),
                  (0, v.jsx)(V, { centerX: E, width: x, y: 148, label: s }),
                  (0, v.jsx)(H, {
                    centerY: T,
                    height: S,
                    x: E - x / 2 - 8,
                    label: c,
                    labelSide: `left`,
                  }),
                  (0, v.jsx)(V, {
                    centerX: D,
                    width: d,
                    y: T + f / 2 + 8,
                    label: l,
                  }),
                  (0, v.jsx)(H, {
                    centerY: T,
                    height: f,
                    x: D + d / 2 + 8,
                    label: u,
                    labelSide: `right`,
                  }),
                ],
              }),
            }),
          ],
        });
      }));
  }))();
}
q();
export { G as FixedRatioScalingControls, K as FixedRatioScalingVisualization };
//# sourceMappingURL=visualization-88d3d7c9087f.js.map
