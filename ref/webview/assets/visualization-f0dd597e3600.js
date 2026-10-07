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
import {
  a as g,
  i as _,
  n as v,
  o as y,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as b,
  t as x,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as S, t as C } from "./math-block-drag-point-7840c60eb654.js";
import { n as w, t as T } from "./type-630959edaee6.js";
var E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (v(),
      T(),
      (E = { min: -4, max: 4, step: 0.5 }),
      (D = {
        uX: w.parameters.uX,
        uY: w.parameters.uY,
        vX: w.parameters.vX,
        vY: w.parameters.vY,
      }),
      D.uX.defaultValue,
      D.uY.defaultValue,
      D.vX.defaultValue,
      D.vY.defaultValue,
      (O = 1e-9),
      (k = (e, t) => Math.min(t.max, Math.max(t.min, e))),
      (A = (e) => ({
        uX: _(e.uX, D.uX),
        uY: _(e.uY, D.uY),
        vX: _(e.vX, D.vX),
        vY: _(e.vY, D.vY),
      })),
      (j = (e) => {
        let t = e.uX * e.vY - e.uY * e.vX,
          n = Math.abs(t) <= O ? 0 : t;
        return { determinant: n, area: Math.abs(n), isIndependent: n !== 0 };
      }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (s(),
      (N = i()),
      n(),
      c(),
      v(),
      f(),
      m(),
      b(),
      S(),
      M(),
      (P = a()),
      (F = `var(--learning-block-color-primary)`),
      (I = `var(--learning-block-color-companion)`),
      (L = `var(--learning-block-accent)`),
      (R = 0.88),
      (z = (e) => {
        let t = Object.is(e, -0) ? 0 : e;
        return Number.isInteger(t)
          ? String(t)
          : t.toFixed(2).replace(/0+$/, ``).replace(/\.$/, ``);
      }),
      (B = (e, t) => `(${z(e)}, ${z(t)})`),
      (V = (e, t) =>
        Math.abs(e.x - t.x) <= 2 ** -52 && Math.abs(e.y - t.y) <= 2 ** -52),
      (H = (e, t) =>
        (V(e.from, t.from) && V(e.to, t.to)) ||
        (V(e.from, t.to) && V(e.to, t.from))),
      (U = (e, t) => {
        let n = e.x - t.x,
          r = e.y - t.y;
        return Math.abs(n) >= Math.abs(r)
          ? n >= 0
            ? `right`
            : `left`
          : r >= 0
            ? `above`
            : `below`;
      }),
      (W = { baseMin: E.min, baseMax: E.max, step: E.step }),
      (G = ({ values: e }) => {
        "use forget";
        let t = A(e),
          n = j(t),
          r = `\\det(\\mathbf{u},\\mathbf{v})=${z(n.determinant)},\\qquad A=\\left|${z(n.determinant)}\\right|=${z(n.area)}`;
        return (0, P.jsx)(d, {
          children: (0, P.jsx)(l, { content: r, format: `katex` }),
        });
      }),
      (K = ({ values: e, valuesVersion: n, setValues: r }) => {
        "use forget";
        let { inputSelectorProps: i } = g({
            allowed: D.uX,
            control: W,
            onChange: (t) =>
              r({ ...e, uX: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.uX,
            valuesVersion: n,
          }),
          { inputSelectorProps: a } = g({
            allowed: D.uY,
            control: W,
            onChange: (t) =>
              r({ ...e, uY: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.uY,
            valuesVersion: n,
          }),
          { inputSelectorProps: s } = g({
            allowed: D.vX,
            control: W,
            onChange: (t) =>
              r({ ...e, vX: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.vX,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = g({
            allowed: D.vY,
            control: W,
            onChange: (t) =>
              r({ ...e, vY: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.vY,
            valuesVersion: n,
          });
        return (0, P.jsx)(u, {
          screenReaderContent: (0, P.jsx)(`span`, {
            dir: `auto`,
            children: (0, P.jsx)(t, {
              id: `learningBlock.linearIndependence.controlsDescription`,
              defaultMessage: `Change the four vector components. The parallelogram, determinant, area, and linear independence result update together.`,
            }),
          }),
          children: (0, P.jsx)(p, {
            inputs: [
              { variable: `u_x`, variableFormat: `katex`, ...i },
              { variable: `u_y`, variableFormat: `katex`, ...a },
              { variable: `v_x`, variableFormat: `katex`, ...s },
              { variable: `v_y`, variableFormat: `katex`, ...c },
            ],
          }),
        });
      }),
      (q = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          { safeValue: a } = y({ allowed: D.uX, control: W, value: e.uX }),
          { safeValue: o } = y({ allowed: D.uY, control: W, value: e.uY }),
          { safeValue: s } = y({ allowed: D.vX, control: W, value: e.vX }),
          { safeValue: c } = y({ allowed: D.vY, control: W, value: e.vY }),
          l = { uX: a, uY: o, vX: s, vY: c },
          u = j(l),
          d = n === `thumbnail`,
          f = { x: 0, y: 0 },
          p = { x: l.uX, y: l.uY },
          m = { x: l.vX, y: l.vY },
          g = { x: l.uX + l.vX, y: l.uY + l.vY },
          _ = Math.max(4, Math.abs(p.x), Math.abs(m.x), Math.abs(g.x)) + 1,
          v = Math.max(4, Math.abs(p.y), Math.abs(m.y), Math.abs(g.y)) + 1,
          b = {
            xMin: Math.min(f.x, p.x, m.x, g.x) - 1,
            xMax: Math.max(f.x, p.x, m.x, g.x) + 1,
            yMin: Math.min(f.y, p.y, m.y, g.y) - 1,
            yMax: Math.max(f.y, p.y, m.y, g.y) + 1,
          },
          S = {
            mode: `bounds`,
            bounds: d ? b : { xMin: -_, xMax: _, yMin: -v, yMax: v },
            equalScale: !0,
            paddingUnits: 0,
            refreshOnDataChange: !0,
          },
          w = V(p, m),
          T = Math.abs(p.x) >= Math.abs(p.y),
          O = w ? (T ? `above` : `left`) : U(p, f),
          A = w
            ? T
              ? `below`
              : `right`
            : Math.abs(m.x - f.x) < Math.abs(m.y - f.y)
              ? m.x >= f.x
                ? `right`
                : `left`
              : U(m, f),
          M = (0, N.useMemo)(
            () => [
              {
                kind: `highlight`,
                points: [f, p, g, m],
                fill: L,
                opacity: u.isIndependent ? 0.28 : 0.1,
                stroke: `none`,
              },
            ],
            [u.isIndependent, g.x, g.y, p.x, p.y, m.x, m.y],
          ),
          G = { from: f, to: p },
          K = { from: f, to: m },
          q = { from: m, to: g },
          J = { from: p, to: g },
          Y = u.isIndependent && !V(q.from, q.to) && !H(q, G) && !H(q, K),
          X = u.isIndependent && !V(J.from, J.to) && !H(J, G) && !H(J, K),
          Z = [
            { id: `vector-u`, ...G, stroke: F, strokeWidth: d ? 3 : 2.6 },
            {
              id: `vector-v`,
              ...K,
              stroke: I,
              strokeWidth: d ? 3 : 2.6,
              strokeDasharray: w ? `5 4` : void 0,
            },
            ...(Y
              ? [
                  {
                    id: `translated-u`,
                    ...q,
                    stroke: F,
                    strokeWidth: d ? 2 : 1.7,
                    strokeDasharray: `5 4`,
                    opacity: R,
                  },
                ]
              : []),
            ...(X
              ? [
                  {
                    id: `translated-v`,
                    ...J,
                    stroke: I,
                    strokeWidth: d ? 2 : 1.7,
                    strokeDasharray: `5 4`,
                    opacity: R,
                  },
                ]
              : []),
          ],
          Q = [
            {
              ...f,
              style: `dot`,
              appearance: {
                fill: `var(--text-primary)`,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1,
                radius: d ? 2.5 : 3,
              },
            },
            {
              ...p,
              label: d ? void 0 : B(p.x, p.y),
              variableName: d ? void 0 : `u`,
              labelPosition: O,
              labelPillColorOverride: {
                fill: `transparent`,
                stroke: `transparent`,
                text: F,
                divider: F,
              },
              draggable: !d,
              appearance: {
                fill: F,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: d ? 4 : 5,
              },
            },
            {
              ...m,
              label: d ? void 0 : B(m.x, m.y),
              variableName: d ? void 0 : `v`,
              labelPosition: A,
              labelPillColorOverride: {
                fill: `transparent`,
                stroke: `transparent`,
                text: I,
                divider: I,
              },
              draggable: !d,
              appearance: {
                fill: I,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: w ? (d ? 2.5 : 3.25) : d ? 4 : 5,
              },
            },
          ],
          ee = C(t, (e, t, n) => {
            let r = k(Math.round(n.x / E.step) * E.step, e === 1 ? D.uX : D.vX),
              i = k(Math.round(n.y / E.step) * E.step, e === 1 ? D.uY : D.vY);
            return e === 1
              ? { ...l, uX: r, uY: i }
              : e === 2
                ? { ...l, vX: r, vY: i }
                : null;
          }),
          $ = {
            vectorUName: `u`,
            vectorU: B(p.x, p.y),
            vectorVName: `v`,
            vectorV: B(m.x, m.y),
            determinant: z(u.determinant),
            area: z(u.area),
          },
          te = u.isIndependent
            ? i.formatMessage(
                {
                  id: `learningBlock.linearIndependence.independentVisualizationDescription`,
                  defaultMessage: `Vectors {vectorUName} = {vectorU} and {vectorVName} = {vectorV} define a parallelogram construction. The signed determinant is {determinant}, and the parallelogram area is its absolute value, {area}. Therefore, the vectors are linearly independent. Drag either vector tip to change it.`,
                },
                $,
              )
            : i.formatMessage(
                {
                  id: `learningBlock.linearIndependence.dependentVisualizationDescription`,
                  defaultMessage: `Vectors {vectorUName} = {vectorU} and {vectorVName} = {vectorV} define a parallelogram construction. The signed determinant and parallelogram area are both {area}. Therefore, the vectors are linearly dependent. Drag either vector tip to change it.`,
                },
                $,
              );
        return (0, P.jsx)(h, {
          ...x(n),
          viewport: S,
          polygons: M,
          segments: Z,
          points: Q,
          onDragPoint: d ? void 0 : ee,
          showCoordinateTooltip: !1,
          ariaLabel: te,
        });
      }));
  }))();
}
J();
export {
  G as LinearIndependenceCaption,
  K as LinearIndependenceControls,
  q as LinearIndependenceVisualization,
};
//# sourceMappingURL=visualization-f0dd597e3600.js.map
