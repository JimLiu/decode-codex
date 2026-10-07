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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { a as y, i as b, n as x, r as S } from "./model-29b9b40f1c67.js";
var C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      y(),
      (C = i()),
      (w = 64),
      (T = 256),
      (E = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (D = [
        {
          key: `constant`,
          label: `O(1)`,
          stroke: `var(--learning-block-color-green)`,
        },
        {
          key: `logarithmic`,
          label: `O(log n)`,
          stroke: `var(--learning-block-color-yellow)`,
        },
        {
          key: `linear`,
          label: `O(n)`,
          stroke: `var(--learning-block-color-blue)`,
        },
        {
          key: `linearithmic`,
          label: `O(n log n)`,
          stroke: `var(--learning-block-color-purple)`,
        },
        {
          key: `quadratic`,
          label: `O(n²)`,
          stroke: `var(--learning-block-color-orange)`,
        },
        {
          key: `exponential`,
          label: `O(2ⁿ)`,
          stroke: `color-mix(in srgb, var(--learning-block-color-pink) 72%, var(--text-primary))`,
        },
      ]),
      (O = f(x.map((e, t) => ({ value: t, label: String(e) })))),
      (k = Object.fromEntries(D.map((e) => [e.key, b(e.key, w, T)]))),
      (A = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: t >= 1e6 ? 2 : 0,
          notation: t >= 1e6 ? `scientific` : `standard`,
        })),
      (j = (e, t) => {
        if (t < 1e6) return e.formatNumber(t, { maximumFractionDigits: 0 });
        let n = Math.floor(Math.log10(t)),
          r = t / 10 ** n;
        return `${e.formatNumber(r, { maximumFractionDigits: 2 })}\\times10^{${n}}`;
      }),
      (M = ({ values: e }) => {
        let t = r(),
          { inputSize: n, operations: i } = S(e);
        return (0, C.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(c, {
              content: `n=${t.formatNumber(n)}:\\quad (1,\\log_2n,n)=(${j(t, i.constant)},${j(t, i.logarithmic)},${j(t, i.linear)})`,
              format: `katex`,
            }),
            (0, C.jsx)(c, {
              content: `(n\\log_2n,n^2)=(${j(t, i.linearithmic)},${j(t, i.quadratic)})`,
              format: `katex`,
            }),
            (0, C.jsx)(c, {
              content: `2^n=${j(t, i.exponential)}`,
              format: `katex`,
            }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { inputIndex: o } = S(e);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.bigOTimeComplexity.controls.description`,
            defaultMessage: `Choose an input size to compare how six common time-complexity classes grow. The vertical guide and operation counts update together; an upward arrow means that curve continues beyond the chart.`,
          }),
          children: (0, C.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.bigOTimeComplexity.controls.inputSize`,
                  defaultMessage: `Input size n`,
                }),
                variable: `n`,
                variableFormat: `katex`,
                min: 0,
                max: x.length - 1,
                step: 1,
                options: O,
                optionLabelFormat: `text`,
                value: o,
                onChange: (e) =>
                  n(
                    { inputIndex: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { inputSize: a, operations: o } = S(e),
          s = D.filter((e) => o[e.key] > T),
          c = [
            {
              from: { x: a, y: 0 },
              to: { x: a, y: T },
              kind: `guide`,
              stroke: E,
              strokeWidth: i ? 1 : 1.2,
              strokeDasharray: `4 4`,
            },
            ...s.map((e, t) => ({
              from: { x: a - (s.length - t - 1) * 1.7, y: T * 0.82 },
              to: { x: a - (s.length - t - 1) * 1.7, y: T * 0.99 },
              kind: `guide`,
              stroke: e.stroke,
              strokeWidth: i ? 1.6 : 1.8,
              endMarker: `arrow`,
            })),
          ],
          l = D.filter((e) => o[e.key] <= T).map((e) => ({
            x: a,
            y: o[e.key],
            appearance: {
              fill: e.stroke,
              stroke: `var(--bg-primary)`,
              strokeWidth: i ? 0.8 : 1.1,
              radius: i ? 2.6 : 3.5,
            },
          })),
          u = n.formatMessage(
            {
              id: `learningBlock.bigOTimeComplexity.visualization`,
              defaultMessage: `Time-complexity growth chart at input size {inputSize}. Representative operations are constant {constant}, logarithmic {logarithmic}, linear {linear}, linearithmic {linearithmic}, quadratic {quadratic}, and exponential {exponential}. Upward arrows show curves that continue beyond the chart; these are illustrative operations, not measured runtime.`,
            },
            {
              inputSize: a,
              constant: A(n, o.constant),
              logarithmic: A(n, o.logarithmic),
              linear: A(n, o.linear),
              linearithmic: A(n, o.linearithmic),
              quadratic: A(n, o.quadratic),
              exponential: A(n, o.exponential),
            },
          ),
          d = n.formatMessage({
            id: `learningBlock.bigOTimeComplexity.visualization.inputAxis`,
            defaultMessage: `Input size n`,
          }),
          f = n.formatMessage({
            id: `learningBlock.bigOTimeComplexity.visualization.operationsAxis`,
            defaultMessage: `Ops`,
          }),
          p = (0, C.jsx)(g, {
            ...v(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: w, yMin: 0, yMax: T },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: D.map((e) => ({
              id: e.key,
              kind: `polyline`,
              points: k[e.key],
              stroke: e.stroke,
              strokeWidth: i ? 2.8 : 2.2,
            })),
            segments: c,
            points: l,
            legend: i ? void 0 : [...D],
            annotations: i
              ? [
                  {
                    kind: `frameLabel`,
                    anchor: `top-center`,
                    label: `O(1)\\;\\cdots\\;O(2^n)`,
                    labelFormat: `katex`,
                    labelStyle: `foreground_text`,
                    offsetPx: 12,
                  },
                ]
              : void 0,
            ariaLabel: u,
            showCoordinateTooltip: !1,
            xAxisLabel: i ? void 0 : d,
            yAxisLabel: i ? void 0 : f,
          });
        return i
          ? p
          : (0, C.jsx)(`div`, {
              "data-learning-block-wide-width": `full`,
              className: `text-token-text-primary w-full`,
              children: p,
            });
      }));
  }))();
}
F();
export {
  M as BigOTimeComplexityCaption,
  N as BigOTimeComplexityControls,
  P as BigOTimeComplexityVisualization,
};
//# sourceMappingURL=visualization-f8d2646174e6.js.map
