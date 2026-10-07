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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as g, n as _ } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import { n as S, r as C } from "./tokenize-math-block-92dba400da42.js";
import { n as w, t as T } from "./null-throws-c7a886463bcb.js";
import {
  a as E,
  c as D,
  i as O,
  l as k,
  n as A,
  o as j,
  s as M,
  t as N,
  u as P,
} from "./model-e6fe63f73a8e.js";
var F, I, L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (b(),
      s(),
      (F = i()),
      n(),
      _(),
      c(),
      f(),
      S(),
      m(),
      v(),
      T(),
      k(),
      (I = a()),
      (L = `var(--learning-block-color-primary)`),
      (R = `var(--learning-block-color-companion)`),
      (z = `color-mix(in srgb, var(--text-primary) 55%, transparent)`),
      (B = `color-mix(in srgb, var(--text-primary) 36%, transparent)`),
      (V = 128),
      (H = (e) => {
        let t = (E.max - E.min) / V;
        return Array.from({ length: 129 }, (n, r) => {
          let i = E.min + t * r;
          return { x: i, y: e ** i };
        });
      }),
      (U = ({ curve: e, point: t }) => {
        let n = E.min,
          r = 1 / 0;
        for (let i = 1; i < e.length; i += 1) {
          let a = e[i - 1],
            o = e[i];
          if (!a || !o) continue;
          let s = o.x - a.x,
            c = o.y - a.y,
            l = s ** 2 + c ** 2,
            u = Math.min(
              1,
              Math.max(0, ((t.x - a.x) * s + (t.y - a.y) * c) / l),
            ),
            d = a.x + s * u,
            f = a.y + c * u,
            p = (t.x - d) ** 2 + (t.y - f) ** 2;
          p < r && ((r = p), (n = d));
        }
        return n;
      }),
      (W = w(C(`y = b^x`))),
      (G = w(C(`y = ln(x) / ln(b)`))),
      (K = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = (e, n = 2) =>
            x(t.formatNumber(e, { maximumFractionDigits: n, useGrouping: !1 })),
          { base: i, input: a, output: o } = M(e);
        return (0, I.jsx)(d, {
          children: (0, I.jsx)(l, {
            content: `${n(i)}^{${n(a)}}\\approx ${n(o)}\\Longleftrightarrow \\log_{${n(i)}}\\!\\left(${n(o)}\\right)\\approx ${n(a)}`,
            format: `katex`,
          }),
        });
      }),
      (q = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = P(e),
          { inputSelectorProps: c, safeValue: l } = g({
            allowed: N,
            control: A,
            onChange: (e) => {
              (0, F.startTransition)(() => {
                i(
                  { ...s, base: e },
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: s.base,
            valuesVersion: n,
          }),
          { inputSelectorProps: d, safeValue: f } = g({
            allowed: E,
            control: j,
            onChange: (e) => {
              (0, F.startTransition)(() => {
                i(
                  { ...s, input: e },
                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: s.input,
            valuesVersion: n,
          }),
          m = Number(D(l)),
          h = Number(D(f)),
          _ = a.formatMessage({
            id: `learningBlock.logarithmInverseExponential.baseControlLabel`,
            defaultMessage: `Exponential and logarithm base`,
          }),
          v = a.formatMessage({
            id: `learningBlock.logarithmInverseExponential.inputControlLabel`,
            defaultMessage: `Exponential input x`,
          }),
          y = a.formatMessage(
            {
              id: `learningBlock.logarithmInverseExponential.baseControlValue`,
              defaultMessage: `Base {base, number}`,
            },
            { base: m },
          ),
          b = a.formatMessage(
            {
              id: `learningBlock.logarithmInverseExponential.inputControlValue`,
              defaultMessage: `x equals {input, number}`,
            },
            { input: h },
          );
        return (0, I.jsx)(u, {
          screenReaderContent: (0, I.jsx)(t, {
            id: `learningBlock.logarithmInverseExponential.controlsDescription`,
            defaultMessage: `Use the sliders or drag either graph point to update the exponential and logarithm points.`,
          }),
          children: (0, I.jsx)(p, {
            inputs: [
              {
                variable: `b`,
                variableFormat: `katex`,
                ...c,
                ariaLabel: _,
                ariaValueText: y,
              },
              {
                variable: `x`,
                variableFormat: `katex`,
                ...d,
                ariaLabel: v,
                ariaValueText: b,
              },
            ],
          }),
        });
      }),
      (J = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          s = P(e),
          [c, l] = (0, F.useState)(null),
          u = c == null ? s : { ...s, input: c },
          {
            base: d,
            input: f,
            output: p,
            exponentialPoint: m,
            logarithmPoint: g,
          } = M(u),
          _ = i === `thumbnail`,
          v = Math.abs(p - f) < 0.6,
          b = (0, F.useMemo)(() => H(d), [d]),
          x = (0, F.useMemo)(
            () => [
              {
                ...m,
                draggable: !_,
                appearance: {
                  fill: L,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: _ ? 1 : 1.5,
                  radius: v ? (_ ? 4 : 5) : _ ? 3.5 : 4.5,
                },
              },
              {
                ...g,
                draggable: !_,
                appearance: {
                  fill: R,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: _ ? 1 : 1.5,
                  radius: v ? (_ ? 2.5 : 3) : _ ? 3.5 : 4.5,
                },
              },
            ],
            [m, _, g, v],
          ),
          S = (0, F.useMemo)(
            () => [
              {
                kind: `line-segment`,
                id: `reflection-line`,
                from: { x: O.xMin, y: O.xMin },
                to: { x: O.xMax, y: O.xMax },
                stroke: z,
                strokeWidth: 1.2,
                strokeDasharray: `5 4`,
                opacity: 0.8,
              },
              {
                kind: `sampled-function`,
                id: `exponential`,
                rpn: W,
                constants: { b: d },
                stroke: L,
                strokeWidth: 2,
              },
              {
                kind: `sampled-function`,
                id: `logarithm`,
                rpn: G,
                constants: { b: d },
                stroke: R,
                strokeWidth: 2,
              },
            ],
            [d],
          ),
          C = (e, t, r) => {
            let i = U({ curve: b, point: e === 0 ? r : { x: r.y, y: r.x } });
            (l(i),
              n({ ...s, input: i }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT));
          },
          w = () => {
            l(null);
          },
          T = a.formatMessage(
            {
              id: `learningBlock.logarithmInverseExponential.visualizationDescription`,
              defaultMessage: `Interactive graph of y equals {base, number} to the x and y equals log base {base, number} of x. The exponential point is {input, number}, {output, number}, and the logarithm point is {output, number}, {input, number}. Their coordinates are swapped across y equals x. Drag either point to change x.`,
            },
            { base: Number(D(d)), input: Number(D(f)), output: Number(D(p)) },
          ),
          E = (0, I.jsx)(h, {
            ...y(i),
            viewport: {
              mode: `bounds`,
              bounds: O,
              equalScale: !0,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            squarePlot: !0,
            series: S,
            legend: _
              ? void 0
              : [
                  { label: `y = bˣ`, stroke: L },
                  { label: `y = logᵦ(x)`, stroke: R },
                  {
                    label: `y = x`,
                    stroke: z,
                    strokeWidth: 1.2,
                    strokeDasharray: `5 4`,
                  },
                ],
            segments: [
              {
                id: `reflected-points`,
                from: m,
                to: g,
                kind: `guide`,
                stroke: B,
                strokeWidth: 1.2,
                strokeDasharray: `3 3`,
              },
            ],
            points: x,
            onDragPoint: _ ? void 0 : C,
            onDragPointEnd: _ ? void 0 : w,
            ariaLabel: T,
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: _ ? 1.3 : 1,
          });
        return _
          ? E
          : (0, I.jsxs)(`div`, {
              className: `text-token-text-secondary flex w-full flex-col gap-2`,
              children: [
                E,
                (0, I.jsxs)(`div`, {
                  className: `flex w-full min-w-0 items-start justify-center gap-2 text-xs`,
                  "data-learning-block-drag-cue": !0,
                  dir: `auto`,
                  children: [
                    (0, I.jsxs)(`span`, {
                      className: `mt-1 flex shrink-0 items-center gap-1`,
                      "aria-hidden": !0,
                      children: [
                        (0, I.jsx)(`span`, {
                          className: `h-2 w-2 rounded-full`,
                          style: { backgroundColor: L },
                        }),
                        (0, I.jsx)(`span`, {
                          className: `h-2 w-2 rounded-full`,
                          style: { backgroundColor: R },
                        }),
                      ],
                    }),
                    (0, I.jsx)(`span`, {
                      className: `max-w-full min-w-0 text-center [overflow-wrap:anywhere] break-words`,
                      "data-learning-block-drag-cue-text": !0,
                      children: (0, I.jsx)(t, {
                        id: `learningBlock.logarithmInverseExponential.dragEitherPoint`,
                        defaultMessage: `Drag either point`,
                      }),
                    }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
Y();
export {
  K as LogarithmInverseExponentialCaption,
  q as LogarithmInverseExponentialControls,
  J as LogarithmInverseExponentialVisualization,
};
//# sourceMappingURL=visualization-42c4c03dbbff.js.map
