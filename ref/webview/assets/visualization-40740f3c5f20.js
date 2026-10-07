import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, r as l } from "./control-panel-8a714d48e044.js";
import { i as u, r as d, t as f } from "./format-number-input-b026fe0339b2.js";
import { n as p, t as m } from "./multivariable-scene-91f13d9a2cdf.js";
import { n as h, r as g, t as _ } from "./input-selector-group-c5ed3d8a8382.js";
import { n as v, t as y } from "./multivariable-values-7824504b85e5.js";
import { a as b, t as x } from "./multivariable-block-745e6f5db685.js";
import { n as S, t as C } from "./type-977bdfa6cb63.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (y(),
      C(),
      (w = { xMin: -3.2, xMax: 3.2, yMin: -2.4, yMax: 2.4 }),
      (T = [
        { amplitude: 2.55, x: -1.8, y: 0.1, widthX: 1.05, widthY: 1.35 },
        { amplitude: 3.4, x: 0.2, y: -0.45, widthX: 0.95, widthY: 1.15 },
        { amplitude: 1.95, x: 2.25, y: 0.35, widthX: 1.05, widthY: 1.2 },
      ]),
      (E = 0.13),
      (D = 1.25),
      (O = 1e-10),
      (k = [0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.45, 2.8, 3.15]),
      (A = 54),
      (j = 40),
      (M = ({ x: e, y: t }) =>
        T.reduce((n, r) => {
          let i = (e - r.x) / r.widthX,
            a = (t - r.y) / r.widthY;
          return n + r.amplitude * Math.exp(-(i * i + a * a));
        }, E * t)),
      (N = ({ x: e, y: t }) =>
        T.reduce(
          (n, r) => {
            let i = e - r.x,
              a = t - r.y,
              o =
                r.amplitude *
                Math.exp(
                  -(i * i) / (r.widthX * r.widthX) -
                    (a * a) / (r.widthY * r.widthY),
                );
            return {
              x: n.x - (2 * i * o) / (r.widthX * r.widthX),
              y: n.y - (2 * a * o) / (r.widthY * r.widthY),
            };
          },
          { x: 0, y: E },
        )),
      (P = Array.from({ length: 41 }, (e, t) =>
        Array.from({ length: 55 }, (e, n) =>
          M({
            x: w.xMin + ((w.xMax - w.xMin) * n) / A,
            y: w.yMin + ((w.yMax - w.yMin) * t) / j,
          }),
        ),
      )),
      (F = ({ x: e, y: t }) => `${Math.round(e * 1e5)}:${Math.round(t * 1e5)}`),
      (I = (e, t, n, r) => {
        let i = n === r ? 0.5 : n / (n - r);
        return { x: e.x + (t.x - e.x) * i, y: e.y + (t.y - e.y) * i };
      }),
      (L = (e, t = !1) => {
        let n = [];
        for (let t = 0; t < j; t += 1)
          for (let r = 0; r < A; r += 1) {
            let i = w.xMin + ((w.xMax - w.xMin) * r) / A,
              a = w.xMin + ((w.xMax - w.xMin) * (r + 1)) / A,
              o = w.yMin + ((w.yMax - w.yMin) * t) / j,
              s = w.yMin + ((w.yMax - w.yMin) * (t + 1)) / j,
              c = [
                { x: i, y: o },
                { x: a, y: o },
                { x: a, y: s },
                { x: i, y: s },
              ],
              l = [
                P[t][r] - e,
                P[t][r + 1] - e,
                P[t + 1][r + 1] - e,
                P[t + 1][r] - e,
              ],
              u = [];
            for (let e = 0; e < 4; e += 1) {
              let t = (e + 1) % 4;
              l[e] >= 0 != l[t] >= 0 && u.push(I(c[e], c[t], l[e], l[t]));
            }
            u.length === 2
              ? n.push([u[0], u[1]])
              : u.length === 4 && n.push([u[0], u[1]], [u[2], u[3]]);
          }
        let r = new Map();
        n.forEach(([e, t], n) => {
          for (let i of [e, t]) {
            let e = F(i),
              t = r.get(e) ?? [];
            (t.push(n), r.set(e, t));
          }
        });
        let i = new Set(),
          a = [];
        for (let e = 0; e < n.length; e += 1) {
          if (i.has(e)) continue;
          i.add(e);
          let o = [...n[e]];
          for (let e of [`end`, `start`])
            for (;;) {
              let t = e === `end` ? o.at(-1) : o[0],
                a = r.get(F(t))?.find((e) => !i.has(e));
              if (a == null) break;
              i.add(a);
              let [s, c] = n[a],
                l = F(s) === F(t) ? c : s;
              e === `end` ? o.push(l) : o.unshift(l);
            }
          if (o.length > 1) {
            let e = o[0],
              n = o.at(-1);
            a.push({
              points: o,
              role: `secondary`,
              width: t ? 2.1 : 1.05,
              opacity: t ? 0.95 : 0.45,
              closed: F(e) === F(n),
            });
          }
        }
        return a;
      }),
      (R = k.flatMap((e) => L(e))),
      (z = new Map()),
      (B = (e) => {
        let t = F(e),
          n = z.get(t);
        if (n) return n;
        let r = L(M(e), !0).reduce(
            (t, n) => {
              if (!t) return n;
              let r = (t) =>
                Math.min(
                  ...t.points.map(({ x: t, y: n }) =>
                    Math.hypot(t - e.x, n - e.y),
                  ),
                );
              return r(n) < r(t) ? n : t;
            },
            void 0,
          ),
          i = r ? [r] : [];
        if (z.size >= 48) {
          let e = z.keys().next().value;
          e !== void 0 && z.delete(e);
        }
        return (z.set(t, i), i);
      }),
      (V = (e) => {
        let t = Number(e.toFixed(3));
        return Object.is(t, -0) ? 0 : t;
      }),
      (H = ({ x: e, y: t }) => {
        let n = (e) => {
          let t = Number(e.toFixed(2));
          return Object.is(t, -0) ? 0 : t;
        };
        return `\\langle ${n(e)},${n(t)}\\rangle`;
      }),
      (U = (e) =>
        v(e, {
          angle: { ...S.parameters.angle, kind: `number` },
          pointX: { ...S.parameters.pointX, kind: `number` },
          pointY: { ...S.parameters.pointY, kind: `number` },
        })),
      (W = (e) => {
        let t = U(e),
          n = { x: t.pointX, y: t.pointY },
          r = M(n),
          i = N(n),
          a = (t.angle * Math.PI) / 180,
          o = { x: Math.cos(a), y: Math.sin(a) },
          s = Math.hypot(i.x, i.y),
          c = i.x * o.x + i.y * o.y,
          l = Math.abs(c) < O ? 0 : c,
          u = s < O ? 0 : (l * D) / (s * s),
          d = l === 0 ? { x: 0, y: 0 } : { x: i.x * u, y: i.y * u },
          f = { x: n.x + o.x * D, y: n.y + o.y * D },
          p = s < O ? 0 : Math.min(0.48, 1.15 / s),
          m = { x: n.x + i.x * p, y: n.y + i.y * p };
        return {
          angle: t.angle,
          directionalDerivative: l,
          fieldValue: r,
          gradient: i,
          gradientMagnitude: s,
          point: n,
          projectedDirection: d,
          unitDirection: o,
          scene: {
            kind: `plane`,
            bounds: w,
            showCoordinateTooltip: !1,
            curves: [...R, ...B(n)],
            segments: [
              { from: n, to: m, role: `primary`, arrow: !0, width: 3.2 },
              { from: n, to: f, role: `third`, arrow: !0, width: 2.8 },
            ],
            points: [
              { point: n, role: `primary`, draggable: !0, keyboardStep: 0.1 },
            ],
          },
          formula: `${H(i)}\\cdot${H(o)}=${V(l)}`,
          state: `f=${V(r)},\\theta=${V(t.angle)}^\\circ,\\ D_{\\mathbf u}f=${V(l)}`,
        };
      }));
  }))();
}
var K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      r(),
      g(),
      c(),
      u(),
      b(),
      p(),
      G(),
      C(),
      (K = a()),
      (q = t({
        title: {
          id: `learningBlock.gradientDirectionalDerivative.title`,
          defaultMessage: `Gradient and directional derivative`,
        },
        description: {
          id: `learningBlock.gradientDirectionalDerivative.description`,
          defaultMessage: `Move a point across asymmetric level curves and compare a direction with its gradient`,
        },
        angle: {
          id: `learningBlock.gradientDirectionalDerivative.angle`,
          defaultMessage: `Direction angle in degrees`,
        },
        angleValue: {
          id: `learningBlock.gradientDirectionalDerivative.angleValue`,
          defaultMessage: `{angle, plural, one {# degree} other {# degrees}}`,
        },
        gradientLegend: {
          id: `learningBlock.gradientDirectionalDerivative.gradientLegend`,
          defaultMessage: `Gradient`,
        },
        directionLegend: {
          id: `learningBlock.gradientDirectionalDerivative.directionLegend`,
          defaultMessage: `Direction`,
        },
        dragPointHint: {
          id: `learningBlock.gradientDirectionalDerivative.dragPointHint`,
          defaultMessage: `Drag the point anywhere`,
        },
        positiveDirection: {
          id: `learningBlock.gradientDirectionalDerivative.positiveDirection`,
          defaultMessage: `positive, toward increasing level curves`,
        },
        negativeDirection: {
          id: `learningBlock.gradientDirectionalDerivative.negativeDirection`,
          defaultMessage: `negative, toward decreasing level curves`,
        },
        tangentDirection: {
          id: `learningBlock.gradientDirectionalDerivative.tangentDirection`,
          defaultMessage: `zero, tangent to the level curve`,
        },
        evaluationPoint: {
          id: `learningBlock.gradientDirectionalDerivative.evaluationPoint`,
          defaultMessage: `Evaluation point P at ({x}, {y}). Drag or use the arrow keys to move the point.`,
        },
        visualizationAria: {
          id: `learningBlock.gradientDirectionalDerivative.visualizationAria`,
          defaultMessage: `Asymmetric level curves include the contour through draggable point P, where f is {value} and its gradient is perpendicular to the level curve. A unit direction at {angle, plural, one {# degree} other {# degrees}} has directional derivative {derivative}, which is {relationship}.`,
        },
      })),
      (J = {
        variable: `\\theta`,
        variableFormat: `katex`,
        unit: `°`,
        min: S.parameters.angle.min,
        max: S.parameters.angle.max,
        step: 1,
      }),
      (Y = {
        title: q.title,
        description: q.description,
        fields: [
          {
            key: `angle`,
            label: q.angle,
            variable: `\\theta`,
            min: S.parameters.angle.min,
            max: S.parameters.angle.max,
            step: 1,
          },
        ],
        analyze: W,
      }),
      (X = ({ values: e, presentationMode: t, setValues: n }) => {
        "use forget";
        let r = i(),
          a = W(e),
          s = r.formatMessage(
            a.directionalDerivative === 0
              ? q.tangentDirection
              : a.directionalDerivative > 0
                ? q.positiveDirection
                : q.negativeDirection,
          ),
          c = r.formatMessage(q.visualizationAria, {
            angle: a.angle,
            value: r.formatNumber(a.fieldValue, { maximumFractionDigits: 3 }),
            derivative: r.formatNumber(a.directionalDerivative, {
              maximumFractionDigits: 3,
            }),
            relationship: s,
          }),
          l =
            a.scene.kind === `plane`
              ? {
                  ...a.scene,
                  points: a.scene.points?.map((e, t) =>
                    t === 0
                      ? {
                          ...e,
                          ariaLabel: r.formatMessage(q.evaluationPoint, {
                            x: r.formatNumber(a.point.x, {
                              maximumFractionDigits: 2,
                            }),
                            y: r.formatNumber(a.point.y, {
                              maximumFractionDigits: 2,
                            }),
                          }),
                        }
                      : e,
                  ),
                }
              : a.scene;
        return (0, K.jsxs)(`div`, {
          className: `relative size-full`,
          children: [
            t === `thumbnail`
              ? null
              : (0, K.jsx)(`div`, {
                  className: `pointer-events-none absolute inset-x-0 top-3 z-10 flex justify-center px-3`,
                  "data-directional-derivative-legend": !0,
                  children: (0, K.jsx)(`div`, {
                    className: `bg-token-main-surface-primary text-token-text-secondary flex max-w-full items-center gap-4 rounded-full px-3 py-1 text-xs`,
                    children: [
                      {
                        label: r.formatMessage(q.gradientLegend),
                        symbol: `∇f`,
                        color: `var(--learning-block-color-primary)`,
                      },
                      {
                        label: r.formatMessage(q.directionLegend),
                        symbol: `Dᵤ`,
                        color: `var(--learning-block-color-third)`,
                      },
                    ].map(({ label: e, symbol: t, color: n }) =>
                      (0, K.jsxs)(
                        `span`,
                        {
                          className: `flex min-w-0 items-center gap-1.5 whitespace-nowrap`,
                          children: [
                            (0, K.jsx)(`svg`, {
                              "aria-hidden": `true`,
                              className: `shrink-0`,
                              width: `22`,
                              height: `10`,
                              viewBox: `0 0 22 10`,
                              fill: `none`,
                              style: { color: n },
                              children: (0, K.jsx)(`path`, {
                                d: `M1 5h19m-4-4 4 4-4 4`,
                                stroke: `currentColor`,
                                strokeWidth: `2`,
                                strokeLinecap: `round`,
                                strokeLinejoin: `round`,
                              }),
                            }),
                            (0, K.jsx)(`span`, { children: e }),
                            (0, K.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `font-medium`,
                              children: t,
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                }),
            (0, K.jsx)(m, {
              ariaLabel: c,
              scene: l,
              presentationMode: t,
              onDragPoint:
                t === `thumbnail`
                  ? void 0
                  : (e, t) => {
                      e === 0 &&
                        n(
                          (e) => U({ ...e, pointX: t.x, pointY: t.y }),
                          o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                        );
                    },
            }),
            t === `thumbnail`
              ? null
              : (0, K.jsx)(`div`, {
                  "aria-hidden": `true`,
                  className: `text-token-text-secondary pointer-events-none absolute bottom-3 left-3 text-xs`,
                  "data-directional-derivative-drag-hint": !0,
                  children: r.formatMessage(q.dragPointHint),
                }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = U(e);
        return (0, K.jsx)(l, {
          screenReaderContent: (0, K.jsx)(n, {
            id: `learningBlock.gradientDirectionalDerivative.controlsDescription`,
            defaultMessage: `Rotate the unit direction to compare its component along the gradient at the draggable evaluation point.`,
          }),
          children: (0, K.jsx)(_, {
            inputs: [
              h(`angle`, J, a, t, {
                ...d(r),
                displayValue: a.angle,
                inlineUnit: !0,
                formatValueForInput: (e) =>
                  f(r, e, { maximumFractionDigits: 3, useGrouping: !1 }),
                ariaLabel: r.formatMessage(q.angle),
                ariaValueText: r.formatMessage(q.angleValue, {
                  angle: a.angle,
                }),
              }),
            ],
          }),
        });
      }),
      (Q = (e) =>
        (0, K.jsx)(x, {
          captionClassName: `text-base leading-6`,
          definition: Y,
          ...e,
        })));
  }))();
}
$();
export {
  Q as GradientDirectionalDerivativeCaption,
  Z as GradientDirectionalDerivativeControls,
  X as GradientDirectionalDerivativeVisualization,
};
//# sourceMappingURL=visualization-40740f3c5f20.js.map
