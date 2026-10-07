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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./math-block-drag-point-7840c60eb654.js";
import {
  a as S,
  c as C,
  d as w,
  f as T,
  l as E,
  n as D,
  o as O,
  r as k,
  s as A,
  t as j,
  u as M,
} from "./model-78dd2f7b3a04.js";
var N, P;
function F() {
  return (F = e(() => {
    ((N = `_plot_qdipr_1`), (P = { plot: N }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (s(),
      (I = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      b(),
      v(),
      C(),
      F(),
      (L = a()),
      (R = `var(--learning-block-color-primary)`),
      (z = `var(--learning-block-color-companion)`),
      (B = p([
        { value: 0, label: `x, y` },
        { value: 1, label: `r, θ` },
      ])),
      (V = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (H = (e) => (Math.abs(e) < 1e-6 ? 0 : Number(e.toFixed(2))).toString()),
      (U = (e) => {
        let t = A(e),
          n = H(t.dotProduct);
        return t.inputMode === `components`
          ? `${H(t.vectorA.x)}(${H(t.vectorB.x)})+${H(t.vectorA.y)}(${H(t.vectorB.y)})=${n}`
          : t.includedAngleDeg == null
            ? `\\mathbf a\\cdot\\mathbf b=0`
            : `${H(t.polarA.magnitude)}(${H(t.polarB.magnitude)})\\cos(${H(t.includedAngleDeg)}^{\\circ})=${n}`;
      }),
      (W = (e, n, r) =>
        n
          ? (0, L.jsx)(t, {
              id: `learningBlock.vectorDotProduct.zeroVectorSummary`,
              defaultMessage: `Zero vector: θ undefined`,
            })
          : e === `perpendicular`
            ? (0, L.jsx)(t, {
                id: `learningBlock.vectorDotProduct.perpendicularSummary`,
                defaultMessage: `Perpendicular vectors: zero`,
              })
            : r
              ? (0, L.jsx)(t, {
                  id: `learningBlock.vectorDotProduct.sameDirectionSummary`,
                  defaultMessage: `Same direction: maximum`,
                })
              : e === `positive`
                ? (0, L.jsx)(t, {
                    id: `learningBlock.vectorDotProduct.positiveSummary`,
                    defaultMessage: `Acute angle: positive`,
                  })
                : (0, L.jsx)(t, {
                    id: `learningBlock.vectorDotProduct.negativeSummary`,
                    defaultMessage: `Obtuse angle: negative`,
                  })),
      (G = ({ values: e }) => {
        let t = A(e),
          n = t.includedAngleDeg == null,
          r = t.includedAngleDeg === 0;
        return (0, L.jsxs)(d, {
          reserveLines: 2,
          children: [
            (0, L.jsx)(l, { content: U(e), format: `katex` }),
            (0, L.jsx)(l, { children: W(t.alignment, n, r) }),
          ],
        });
      }),
      (K = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = M(e),
          s = A(a),
          c = (e) =>
            n(
              { ...a, inputMode: e === 1 ? O : k },
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            ),
          l = (e, t, r) =>
            n(w(a, e, t, r), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
          d = (e, t, r) =>
            n(T(a, e, t, r), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
          f = i.formatMessage({
            id: `learningBlock.vectorDotProduct.inputModeLabel`,
            defaultMessage: `Inputs`,
          }),
          p = [
            { vector: `a`, component: `x`, value: a.ax },
            { vector: `a`, component: `y`, value: a.ay },
            { vector: `b`, component: `x`, value: a.bx },
            { vector: `b`, component: `y`, value: a.by },
          ].map(({ vector: e, component: t, value: n }) => ({
            variable: `${e}_${t}`,
            variableFormat: `katex`,
            min: D.min,
            max: D.max,
            step: D.step,
            value: n,
            ariaLabel: i.formatMessage(
              {
                id: `learningBlock.vectorDotProduct.componentAriaLabel`,
                defaultMessage: `Vector {vector}, {component} component`,
              },
              { vector: e, component: t },
            ),
            onChange: (n) => l(e, t, n),
          })),
          m = [
            {
              vector: `a`,
              field: `magnitude`,
              variable: `r_a`,
              value: s.polarA.magnitude,
              meta: S,
              unit: void 0,
            },
            {
              vector: `a`,
              field: `angleDeg`,
              variable: `\\theta_a`,
              value: s.polarA.angleDeg,
              meta: j,
              unit: `°`,
            },
            {
              vector: `b`,
              field: `magnitude`,
              variable: `r_b`,
              value: s.polarB.magnitude,
              meta: S,
              unit: void 0,
            },
            {
              vector: `b`,
              field: `angleDeg`,
              variable: `\\theta_b`,
              value: s.polarB.angleDeg,
              meta: j,
              unit: `°`,
            },
          ].map(
            ({
              vector: e,
              field: t,
              variable: n,
              value: r,
              meta: a,
              unit: o,
            }) => ({
              variable: n,
              variableFormat: `katex`,
              unit: o,
              min: a.min,
              max: a.max,
              step: a.step,
              value: r,
              formatValueForInput: (e) =>
                i.formatNumber(e, {
                  minimumFractionDigits: t === `magnitude` ? 2 : 1,
                  maximumFractionDigits: t === `magnitude` ? 2 : 1,
                  useGrouping: !1,
                }),
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.vectorDotProduct.polarAriaLabel`,
                  defaultMessage: `Vector {vector}, {quantity, select, magnitude {magnitude} other {direction angle}}`,
                },
                { vector: e, quantity: t },
              ),
              onChange: (n) => d(e, t, n),
            }),
          );
        return (0, L.jsx)(u, {
          screenReaderContent: (0, L.jsx)(t, {
            id: `learningBlock.vectorDotProduct.controlsDescription`,
            defaultMessage: `Choose Cartesian or polar inputs, then change either vector independently. You can also drag both vector tips on the coordinate plane.`,
          }),
          children: (0, L.jsx)(h, {
            inputs: [
              {
                variable: f,
                variableFormat: `text`,
                ariaLabel: f,
                min: 0,
                max: 1,
                step: 1,
                value: +(a.inputMode === `polar`),
                options: B,
                optionLabelFormat: `text`,
                onChange: c,
              },
              ...(a.inputMode === `components` ? p : m),
            ],
          }),
        });
      }),
      (q = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          o = i === `thumbnail`,
          [s, c] = (0, I.useState)(null),
          [l, u] = (0, I.useState)({ width: 360, height: 184, padding: 0 });
        (0, I.useEffect)(() => {
          if (s == null || o) return;
          let e = () => {
            let { width: e, height: t } = s.getBoundingClientRect();
            e <= 0 ||
              t <= 0 ||
              u((n) =>
                n.width === e && n.height === t
                  ? n
                  : { width: e, height: t, padding: 0 },
              );
          };
          if ((e(), typeof ResizeObserver > `u`)) return;
          let t = new ResizeObserver(e);
          return (t.observe(s), () => t.disconnect());
        }, [o, s]);
        let d = M(e),
          f = A(d),
          p = x(n, (e, t, n) =>
            e === 0 ? E(d, `a`, n) : e === 1 ? E(d, `b`, n) : null,
          ),
          m = [
            {
              id: `vector-a`,
              from: { x: 0, y: 0 },
              to: f.vectorA,
              stroke: R,
              strokeWidth: 3,
              endMarker: `arrow`,
            },
            {
              id: `vector-b`,
              from: { x: 0, y: 0 },
              to: f.vectorB,
              stroke: z,
              strokeWidth: 3,
              endMarker: `arrow`,
            },
          ],
          h = f.vectorA.x * f.vectorB.y - f.vectorA.y * f.vectorB.x,
          g =
            f.includedAngleDeg == null
              ? []
              : [
                  {
                    segmentIds: [`vector-a`, `vector-b`],
                    direction: h >= 0 ? `counterclockwise` : `clockwise`,
                  },
                ],
          v = (e) => {
            let { x: t, y: n } = e === `a` ? f.vectorA : f.vectorB;
            return Math.abs(n) > Math.abs(t)
              ? t < 0
                ? `left`
                : `right`
              : n < 0
                ? `below`
                : `above`;
          },
          b = [
            {
              ...f.vectorA,
              label: o ? void 0 : `a`,
              labelPosition: v(`a`),
              labelStyle: `interactive_pill`,
              draggable: !o,
              keyboardStep: D.step,
              ariaLabel: a.formatMessage({
                id: `learningBlock.vectorDotProduct.vectorADragLabel`,
                defaultMessage: `Vector a endpoint. Use arrow keys or drag to move it.`,
              }),
              appearance: { fill: `transparent`, stroke: `transparent` },
            },
            {
              ...f.vectorB,
              label: o ? void 0 : `b`,
              labelPosition: v(`b`),
              labelStyle: `interactive_pill`,
              draggable: !o,
              keyboardStep: D.step,
              ariaLabel: a.formatMessage({
                id: `learningBlock.vectorDotProduct.vectorBDragLabel`,
                defaultMessage: `Vector b endpoint. Use arrow keys or drag to move it.`,
              }),
              appearance: { fill: `transparent`, stroke: `transparent` },
            },
          ],
          S = a.formatMessage(
            {
              id: `learningBlock.vectorDotProduct.ariaLabel`,
              defaultMessage: `Cartesian plane with draggable vector a at ({ax}, {ay}) and vector b at ({bx}, {by}). Their dot product is {dotProduct}. {angleDescription}`,
            },
            {
              ax: V(a, f.vectorA.x),
              ay: V(a, f.vectorA.y),
              bx: V(a, f.vectorB.x),
              by: V(a, f.vectorB.y),
              dotProduct: V(a, f.dotProduct),
              angleDescription:
                f.includedAngleDeg == null
                  ? a.formatMessage({
                      id: `learningBlock.vectorDotProduct.undefinedAngle`,
                      defaultMessage: `A zero vector makes the included angle undefined.`,
                    })
                  : a.formatMessage(
                      {
                        id: `learningBlock.vectorDotProduct.includedAngle`,
                        defaultMessage: `The included angle is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}.`,
                      },
                      {
                        angleCount: Number(f.includedAngleDeg.toFixed(2)),
                        angle: V(a, f.includedAngleDeg),
                      },
                    ),
            },
          ),
          C = (0, L.jsx)(_, {
            ...y(i),
            canvasSize: l,
            gutterPx: 0,
            wideLayoutWidth: `32rem`,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: -6.75, xMax: 6.75, yMin: -6.75, yMax: 6.75 },
              equalScale: !0,
              equalScaleMode: `preserve-bounds`,
              paddingUnits: 0.1,
            },
            squarePlot: !0,
            xAxisLabel: `x`,
            yAxisLabel: `y`,
            axisLabelPlacement: `frame`,
            segments: m,
            angles: g,
            points: b,
            onDragPoint: o ? void 0 : p,
            showCoordinateTooltip: !1,
            ariaLabel: S,
          });
        return o
          ? C
          : (0, L.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full min-w-0 flex-col`,
              children: [
                (0, L.jsxs)(`div`, {
                  className: `text-token-text-secondary flex shrink-0 justify-between px-6 pt-3 text-xs`,
                  children: [
                    (0, L.jsx)(t, {
                      id: `learningBlock.vectorDotProduct.dragInstruction`,
                      defaultMessage: `Drag vector a or b`,
                    }),
                    f.includedAngleDeg == null
                      ? null
                      : (0, L.jsxs)(`span`, {
                          "aria-hidden": `true`,
                          children: [`θ = `, V(a, f.includedAngleDeg), `°`],
                        }),
                  ],
                }),
                (0, L.jsx)(`div`, { ref: c, className: P.plot, children: C }),
              ],
            });
      }));
  }))();
}
J();
export {
  G as VectorDotProductCaption,
  K as VectorDotProductControls,
  q as VectorDotProductVisualization,
};
//# sourceMappingURL=visualization-0fbd86442b98.js.map
