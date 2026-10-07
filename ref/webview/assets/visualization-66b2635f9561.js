import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import {
  i as h,
  s as g,
  t as _,
} from "./learning-block-stroke-9948196f3e51.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as b,
  i as x,
  n as ee,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as S,
  t as C,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as w, t as T } from "./escape-latex-text-77b4ee5f398b.js";
import { n as E, r as D } from "./tokenize-math-block-92dba400da42.js";
import { n as O, t as k } from "./null-throws-c7a886463bcb.js";
import { i as A, n as j, r as M, t as N } from "./model-870129d9ea20.js";
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (c(),
      (P = a()),
      r(),
      ee(),
      p(),
      l(),
      w(),
      E(),
      k(),
      v(),
      S(),
      h(),
      M(),
      j(),
      (F = o()),
      (I = N),
      (L = A.parameters.h),
      (R = A.parameters.k),
      (z = { baseMin: I.min, baseMax: I.max, step: 0.5 }),
      (B = { baseMin: L.min, baseMax: L.max, step: 0.5 }),
      (V = { baseMin: R.min, baseMax: R.max, step: 0.5 }),
      (H = O(D(`y = a (x - h)^2 + k`))),
      (U = { xMin: -10, xMax: 10, yMin: -12, yMax: 12 }),
      (W = 1e-9),
      (G = (e) =>
        e
          .toFixed(2)
          .replace(/\.?0+$/, ``)
          .replace(/^-0$/, `0`)),
      (K = (e, t, n) =>
        `(${n.formatNumber(e, { maximumFractionDigits: 2 })}, ${n.formatNumber(t, { maximumFractionDigits: 2 })})`),
      (q = (e, t, n, r = G) =>
        Math.abs(e) <= W
          ? `y = ${r(n)}`
          : `y = ${Math.abs(e - 1) <= W ? `` : Math.abs(e + 1) <= W ? `-` : r(e)}${Math.abs(t) <= W ? `x^2` : t > 0 ? `(x - ${r(t)})^2` : `(x + ${r(Math.abs(t))})^2`}${Math.abs(n) <= W ? `` : n > 0 ? ` + ${r(n)}` : ` - ${r(Math.abs(n))}`}`),
      (J = (e) => (e > W ? `up` : e < -1e-9 ? `down` : `flat`)),
      (Y = (e) => ({ a: x(e.a, I), h: x(e.h, L), k: x(e.k, R) })),
      (X = ({ values: e }) => {
        "use forget";
        let { a: t, h: n, k: r } = Y(e),
          a = i(),
          o = q(t, n, r, (e) =>
            T(a.formatNumber(e, { maximumFractionDigits: 2, useGrouping: !1 })),
          ),
          s = T(
            a.formatMessage({
              id: `learningBlock.quadraticVertexForm.horizontalLineCaption`,
              defaultMessage: `horizontal line`,
            }),
          );
        return (0, F.jsxs)(f, {
          children: [
            (0, F.jsx)(u, { content: o, format: `katex` }),
            (0, F.jsx)(u, {
              content:
                J(t) === `flat` ? `a = 0 \\Rightarrow y = k\\;(${s})` : `\xA0`,
              format: J(t) === `flat` ? `katex` : `text`,
            }),
          ],
        });
      }),
      (Z = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let { inputSelectorProps: i } = b({
            allowed: I,
            control: z,
            onChange: (e) => {
              (0, P.startTransition)(() => {
                r(
                  (t) => ({ ...t, a: e }),
                  s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: e.a,
            valuesVersion: t,
          }),
          { inputSelectorProps: a } = b({
            allowed: L,
            control: B,
            onChange: (e) => {
              (0, P.startTransition)(() => {
                r(
                  (t) => ({ ...t, h: e }),
                  s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: e.h,
            valuesVersion: t,
          }),
          { inputSelectorProps: o } = b({
            allowed: R,
            control: V,
            onChange: (e) => {
              (0, P.startTransition)(() => {
                r(
                  (t) => ({ ...t, k: e }),
                  s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: e.k,
            valuesVersion: t,
          });
        return (0, F.jsx)(d, {
          screenReaderContent: (0, F.jsx)(n, {
            id: `learningBlock.quadraticVertexForm.sliderDescription`,
            defaultMessage: `Use the {a}, {h}, and {k} sliders to change a graph in vertex form. When {a} is nonzero, its sign determines whether the parabola opens upward or downward, and its magnitude determines the vertical stretch or compression. The values {h} and {k} set the x- and y-coordinates of the vertex. When {a} is zero, the graph is the horizontal line {horizontalLine}.`,
            values: { a: `a`, h: `h`, horizontalLine: `y = k`, k: `k` },
          }),
          children: (0, F.jsx)(m, {
            inputs: [
              { variable: `a`, variableFormat: `katex`, ...i },
              { variable: `h`, variableFormat: `katex`, ...a },
              { variable: `k`, variableFormat: `katex`, ...o },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: n }) => {
        "use forget";
        let r = i(),
          a = Y(e),
          o = J(a.a),
          s = (0, P.useMemo)(
            () => ({ a: a.a, h: a.h, k: a.k }),
            [a.a, a.h, a.k],
          ),
          c = q(a.a, a.h, a.k),
          l = (0, P.useMemo)(
            () =>
              o === `flat`
                ? []
                : [
                    {
                      x: a.h,
                      y: a.k,
                      labelPosition: `below`,
                      label: r.formatMessage(
                        {
                          id: `learningBlock.quadraticVertexForm.vertexLabel`,
                          defaultMessage: `Vertex {coordinate}`,
                        },
                        { coordinate: K(a.h, a.k, r) },
                      ),
                    },
                  ],
            [r, o, a.h, a.k],
          ),
          u = (0, P.useMemo)(() => {
            if (o === `flat`) return [];
            let e = o === `up` ? 1 : -1,
              t = { x: a.h, y: a.k + e * 0.8 },
              n = { x: a.h, y: a.k + e * 2.8 },
              r = g({
                from: t,
                to: n,
                variant: `roundedArrowAccent`,
                arrowHeadLength: 0.6,
                arrowHeadHalfWidth: 0.4,
              })?.arrowHead;
            return r
              ? [
                  {
                    id: `opening-direction`,
                    from: t,
                    to: n,
                    stroke: _,
                    strokeWidth: 2,
                  },
                  { from: r.left, to: r.tip, stroke: _, strokeWidth: 2 },
                  { from: r.tip, to: r.right, stroke: _, strokeWidth: 2 },
                ]
              : [];
          }, [o, a.h, a.k]),
          d = r.formatMessage(
            t(
              o === `flat`
                ? {
                    id: `learningBlock.quadraticVertexForm.ariaFlat`,
                    defaultMessage: `{equation}. Since {a} is zero, the graph is a horizontal line and has no parabola vertex or opening direction.`,
                  }
                : {
                    id: `learningBlock.quadraticVertexForm.ariaParabola`,
                    defaultMessage: `{equation}. The vertex is {vertex}, and the parabola opens {direction, select, up {upward} other {downward}}.`,
                  },
            ),
            { a: `a`, equation: c, vertex: K(a.h, a.k, r), direction: o },
          );
        return (0, F.jsx)(y, {
          ...C(n),
          viewport: {
            mode: `bounds`,
            bounds: U,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `quadratic-vertex-form`,
              kind: `sampled-function`,
              rpn: H,
              constants: s,
            },
          ],
          points: l,
          segments: u,
          ariaLabel: d,
        });
      }));
  }))();
}
$();
export {
  X as QuadraticVertexFormCaption,
  Z as QuadraticVertexFormControls,
  Q as QuadraticVertexFormVisualization,
};
//# sourceMappingURL=visualization-66b2635f9561.js.map
