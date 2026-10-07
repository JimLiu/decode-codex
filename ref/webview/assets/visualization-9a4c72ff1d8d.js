import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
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
import { a as y, n as b } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as x, t as S } from "./type-25a004ce6551.js";
var C,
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
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  ee,
  te,
  ne;
function re() {
  return (re = e(() => {
    (s(),
      r(),
      c(),
      b(),
      h(),
      _(),
      S(),
      f(),
      (C = a()),
      (w = x.parameters.magnitudeA),
      (T = x.parameters.magnitudeB),
      (E = x.parameters.angleDeg),
      (D = { baseMin: w.min, baseMax: w.max, step: 0.5 }),
      (O = { baseMin: T.min, baseMax: T.max, step: 0.5 }),
      (k = { baseMin: E.min, baseMax: E.max, step: 5 }),
      (A = x.parameters.order.defaultValue === `bxa` ? `bxa` : `axb`),
      (j = x.parameters.order.allowedValues.map((e) =>
        e === `bxa` ? `bxa` : `axb`,
      )),
      (M = j.map((e, t) => ({
        value: t,
        order: e,
        label: e === `axb` ? `a\\times b` : `b\\times a`,
      }))),
      (N = { width: 384, height: 288 }),
      (P = { x: 160, y: 95 }),
      (F = { x: { x: 18, y: 13 }, y: { x: -18, y: 13 }, z: { x: 0, y: -30 } }),
      (I = 2),
      (L = {
        vectorA: `var(--blue-500)`,
        vectorB: `var(--orange-400)`,
        result: `var(--purple-400)`,
        plane: `var(--text-secondary)`,
        muted: `var(--text-secondary)`,
        text: `var(--text-primary)`,
      }),
      (R = (e, t, n) => Math.min(Math.max(e, t), n)),
      (z = (e, t) =>
        R(
          typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue,
          t.min,
          t.max,
        )),
      (B = (e) => ({
        magnitudeA: z(e.magnitudeA, w),
        magnitudeB: z(e.magnitudeB, T),
        angleDeg: z(e.angleDeg, E),
        order: j.includes(e.order ?? A) ? (e.order ?? A) : A,
      })),
      (V = (e) => (e * Math.PI) / 180),
      (H = (e, t) => ({ x: e.x + t.x, y: e.y + t.y, z: e.z + t.z })),
      (U = (e) => ({
        x: P.x + e.x * F.x.x + e.y * F.y.x + e.z * F.z.x,
        y: P.y + e.x * F.x.y + e.y * F.y.y + e.z * F.z.y,
      })),
      (W = (e) => {
        let t = B(e),
          n = V(t.angleDeg),
          r = { x: t.magnitudeA, y: 0, z: 0 },
          i = {
            x: t.magnitudeB * Math.cos(n),
            y: t.magnitudeB * Math.sin(n),
            z: 0,
          },
          a = t.magnitudeA * t.magnitudeB * Math.sin(n),
          o = Math.abs(a) < 1e-10 ? 0 : a,
          s = o === 0 ? 0 : t.order === `axb` ? 1 : -1;
        return {
          ...t,
          angleRadians: n,
          direction: s,
          magnitude: o,
          vectorA: r,
          vectorB: i,
          vectorSum: H(r, i),
          crossProduct: { x: 0, y: 0, z: s * o },
        };
      }),
      (G = (e, t, n = 1) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (K = (e) => `${e.x},${e.y}`),
      (q = ({
        angleRadians: e,
        fromBToA: t,
        radius: n,
        transformPoint: r = (e) => e,
      }) => {
        let i = Math.max(4, Math.ceil((e * 12) / Math.PI));
        return Array.from({ length: i + 1 }, (a, o) => {
          let s = o / i,
            c = t ? e * (1 - s) : e * s;
          return r(U({ x: n * Math.cos(c), y: n * Math.sin(c), z: 0 }));
        });
      }),
      (J = (e, t, n) => ({
        x: e.x + (t.x - e.x) * n,
        y: e.y + (t.y - e.y) * n,
      })),
      (Y = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (X = (e, t, n) => {
        let r = { x: n.x - t.x, y: n.y - t.y },
          i = r.x ** 2 + r.y ** 2,
          a =
            i === 0 ? 0 : R(((e.x - t.x) * r.x + (e.y - t.y) * r.y) / i, 0, 1),
          o = { x: t.x + r.x * a, y: t.y + r.y * a };
        return Math.hypot(e.x - o.x, e.y - o.y);
      }),
      (Z = ({ origin: e, endpoint: t, otherEndpoint: n, fallbackSide: r }) => {
        let i = { x: t.x - e.x, y: t.y - e.y },
          a = Math.hypot(i.x, i.y),
          o = a > 0 ? { x: -i.y / a, y: i.x / a } : { x: 0, y: r },
          s = { x: n.x - e.x, y: n.y - e.y },
          c = s.x * o.x + s.y * o.y,
          l = Math.abs(c) < 0.5 ? r : c > 0 ? -1 : 1,
          u = J(e, t, 0.58);
        return Y(u, { x: o.x * l * 15, y: o.y * l * 15 });
      }),
      (Q = (e, t, n = 16) => {
        let r = Math.min(...e.map((e) => e.x)),
          i = Math.max(...e.map((e) => e.x)),
          a = Math.min(...e.map((e) => e.y)),
          o = Math.max(...e.map((e) => e.y));
        return { x: (r + i) / 2, y: t === `above` ? a - n : o + n };
      }),
      ($ = ({
        text: e,
        point: t,
        color: n = L.text,
        anchor: r = `middle`,
        primary: i = !1,
      }) =>
        (0, C.jsx)(`text`, {
          className: i ? `text-xs font-semibold` : `text-xs`,
          x: t.x,
          y: t.y,
          fill: n,
          textAnchor: r,
          dominantBaseline: `middle`,
          children: e,
        })),
      (ee = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let a = i(),
          s = p(a),
          c = B(e),
          { inputSelectorProps: l } = y({
            allowed: w,
            control: D,
            onChange: (e) =>
              r(
                (t) => B({ ...t, magnitudeA: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: c.magnitudeA,
            valuesVersion: t,
          }),
          { inputSelectorProps: d } = y({
            allowed: T,
            control: O,
            onChange: (e) =>
              r(
                (t) => B({ ...t, magnitudeB: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: c.magnitudeB,
            valuesVersion: t,
          }),
          { inputSelectorProps: f } = y({
            allowed: E,
            control: k,
            onChange: (e) =>
              r(
                (t) => B({ ...t, angleDeg: e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: c.angleDeg,
            valuesVersion: t,
          }),
          m = W({
            ...c,
            magnitudeA: l.value,
            magnitudeB: d.value,
            angleDeg: f.value,
          }),
          h = a.formatMessage({
            id: `learningBlock.crossProductGeometry.orderLabel`,
            defaultMessage: `Order`,
          });
        return (0, C.jsxs)(u, {
          screenReaderContent: (0, C.jsx)(n, {
            id: `learningBlock.crossProductGeometry.controlsDescription`,
            defaultMessage: `Adjust the two vector magnitudes and their included angle. Changing the order reverses the perpendicular result direction without changing its magnitude.`,
          }),
          children: [
            (0, C.jsx)(g, {
              inputs: [
                { variable: `|a|`, variableFormat: `katex`, ...l, ...s },
                { variable: `|b|`, variableFormat: `katex`, ...d, ...s },
                {
                  variable: `\\theta`,
                  variableFormat: `katex`,
                  unit: `°`,
                  ...f,
                  ...s,
                },
              ],
            }),
            (0, C.jsx)(g, {
              inputs: [
                {
                  variable: h,
                  ariaLabel: h,
                  min: 0,
                  max: 1,
                  step: 1,
                  value: m.order === `axb` ? 0 : 1,
                  options: M,
                  optionLabelFormat: `katex`,
                  onChange: (e) =>
                    r(
                      B({ ...m, order: M[e]?.order ?? A }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          ],
        });
      }),
      (te = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = W(e),
          r = n.order === `axb` ? `a × b` : `b × a`;
        return (0, C.jsx)(d, {
          children: (0, C.jsx)(l, {
            children:
              n.direction === 0
                ? t.formatMessage(
                    {
                      id: `learningBlock.crossProductGeometry.zeroCaption`,
                      defaultMessage: `At {angle}°, a and b lie on the same line, so {product} = 0 and the zero vector has no direction.`,
                    },
                    { angle: G(t, n.angleDeg, 0), product: r },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.crossProductGeometry.resultCaption`,
                      defaultMessage: `|{product}| = {magnitudeA} × {magnitudeB} × sin({angle}°) = {magnitude}; by the right-hand rule, {product} points {direction} the vector plane.`,
                    },
                    {
                      product: r,
                      magnitudeA: G(t, n.magnitudeA),
                      magnitudeB: G(t, n.magnitudeB),
                      angle: G(t, n.angleDeg, 0),
                      magnitude: G(t, n.magnitude, 2),
                      direction:
                        n.direction > 0
                          ? t.formatMessage({
                              id: `learningBlock.crossProductGeometry.outOfDirection`,
                              defaultMessage: `out of`,
                            })
                          : t.formatMessage({
                              id: `learningBlock.crossProductGeometry.intoDirection`,
                              defaultMessage: `into`,
                            }),
                    },
                  ),
          }),
        });
      }),
      (ne = ({ values: e }) => {
        "use forget";
        let n = i(),
          r = W(e),
          a = r.magnitude <= 0.005,
          o = Math.min(r.magnitudeA, r.magnitudeB),
          s = U({ x: 0, y: 0, z: 0 }),
          c = U(r.vectorA),
          l = U(r.vectorB),
          u = U(r.vectorSum),
          d = Math.hypot(c.x - s.x, c.y - s.y),
          f = Math.hypot(l.x - s.x, l.y - s.y),
          p = Math.min(d, f),
          m = a ? 0 : r.magnitude * I,
          h = { x: s.x, y: s.y - r.direction * m },
          g = R(o * 0.42, 0.2, 1.05),
          _ = g + R(g * 0.38, 0.22, 0.4),
          y = q({ angleRadians: r.angleRadians, fromBToA: !1, radius: g }),
          b = q({
            angleRadians: r.angleRadians,
            fromBToA: r.order === `bxa`,
            radius: _,
          }),
          x = Q(
            y,
            `below`,
            r.angleDeg < 15 || r.angleDeg > 165 ? 32 : p < 28 ? 26 : 16,
          ),
          S = Z({ origin: s, endpoint: c, otherEndpoint: l, fallbackSide: 1 }),
          w = Z({ origin: s, endpoint: l, otherEndpoint: c, fallbackSide: -1 }),
          T = Y(h, { x: -34, y: 5 }),
          E = Y(h, { x: 34, y: 5 }),
          D =
            Math.min(X(T, s, c), X(T, s, l)) >=
            Math.min(X(E, s, c), X(E, s, l)),
          O =
            r.direction > 0
              ? Y(h, { x: 0, y: -11 })
              : Y(h, { x: D ? -18 : 18, y: 5 }),
          k = r.direction > 0 ? `middle` : D ? `end` : `start`,
          A = !a && r.angleDeg >= 15 && p >= 50,
          j = r.order === `axb` ? `a × b` : `b × a`,
          M =
            r.direction > 0
              ? n.formatMessage({
                  id: `learningBlock.crossProductGeometry.outOfPlane`,
                  defaultMessage: `Out of the vector plane`,
                })
              : n.formatMessage({
                  id: `learningBlock.crossProductGeometry.intoPlane`,
                  defaultMessage: `Into the vector plane`,
                }),
          P = n.formatMessage(
            t(
              a
                ? {
                    id: `learningBlock.crossProductGeometry.zeroVisualizationAriaLabel`,
                    defaultMessage: `Cross product geometry. Vector a has magnitude {magnitudeA}, vector b has magnitude {magnitudeB}, and their included angle is {angle} degrees. The vectors lie on the same line, so the parallelogram area and {product} are zero. The zero vector has no direction.`,
                  }
                : {
                    id: `learningBlock.crossProductGeometry.visualizationAriaLabel`,
                    defaultMessage: `Cross product geometry. Vector a has magnitude {magnitudeA}, vector b has magnitude {magnitudeB}, and their included angle is {angle} degrees. The parallelogram area and cross product magnitude are {magnitude}. The selected product is {product}, perpendicular to the vector plane and pointing {direction}.`,
                  },
            ),
            {
              magnitudeA: G(n, r.magnitudeA),
              magnitudeB: G(n, r.magnitudeB),
              angle: G(n, r.angleDeg, 0),
              magnitude: G(n, r.magnitude, 2),
              product: j,
              direction: M,
            },
          );
        return (0, C.jsx)(`div`, {
          "data-cross-product-visualization": ``,
          className: `flex h-full w-full flex-col items-center justify-center p-6`,
          children: (0, C.jsx)(`div`, {
            className: `flex min-h-0 w-full flex-1 items-center justify-center`,
            children: (0, C.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 ${N.width} ${N.height}`,
              role: `img`,
              "aria-label": P,
              className: `h-full w-full max-w-[560px]`,
              children: [
                (0, C.jsx)(`polygon`, {
                  points: [s, c, u, l].map(K).join(` `),
                  fill: L.plane,
                  fillOpacity: a ? 0.04 : 0.1,
                }),
                a
                  ? null
                  : (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(v, {
                          from: c,
                          to: u,
                          variant: `guideDashed`,
                          color: L.plane,
                          strokeWidth: 1.2,
                          opacity: 0.55,
                        }),
                        (0, C.jsx)(v, {
                          from: l,
                          to: u,
                          variant: `guideDashed`,
                          color: L.plane,
                          strokeWidth: 1.2,
                          opacity: 0.55,
                        }),
                      ],
                    }),
                y.slice(1).map((e, t) =>
                  (0, C.jsx)(
                    v,
                    {
                      from: y[t],
                      to: e,
                      variant: `solidNeutral`,
                      color: L.muted,
                      strokeWidth: 1.2,
                    },
                    `angle-${t}`,
                  ),
                ),
                A
                  ? b.slice(1).map((e, t) =>
                      (0, C.jsx)(
                        v,
                        {
                          from: b[t],
                          to: e,
                          variant:
                            t === b.length - 2
                              ? `roundedArrowAccent`
                              : `solidAccent`,
                          color: L.result,
                          strokeWidth: 1.8,
                          arrowHeadLength: 5,
                          arrowHeadHalfWidth: 3,
                        },
                        `orientation-${t}`,
                      ),
                    )
                  : null,
                (0, C.jsx)(v, {
                  "data-cross-product-vector": `a`,
                  from: s,
                  to: c,
                  variant: `roundedArrowAccent`,
                  color: L.vectorA,
                  strokeWidth: 3,
                  arrowHeadLength: 8,
                  arrowHeadHalfWidth: 4.5,
                }),
                (0, C.jsx)(v, {
                  "data-cross-product-vector": `b`,
                  from: s,
                  to: l,
                  variant: `roundedArrowAccent`,
                  color: L.vectorB,
                  strokeWidth: 3,
                  arrowHeadLength: 8,
                  arrowHeadHalfWidth: 4.5,
                }),
                a
                  ? null
                  : (0, C.jsx)(v, {
                      "data-cross-product-vector": `result`,
                      from: s,
                      to: h,
                      variant: `roundedArrowAccent`,
                      color: L.result,
                      strokeWidth: 3,
                      arrowHeadLength: 8,
                      arrowHeadHalfWidth: 4.5,
                    }),
                (0, C.jsx)(`circle`, {
                  cx: s.x,
                  cy: s.y,
                  r: a ? 4.5 : 3.3,
                  fill: a ? L.result : L.text,
                }),
                $({ text: `a`, point: S, color: L.vectorA, primary: !0 }),
                $({ text: `b`, point: w, color: L.vectorB, primary: !0 }),
                $({
                  text: `θ = ${G(n, r.angleDeg, 0)}°`,
                  point: x,
                  color: L.muted,
                }),
                a
                  ? null
                  : $({
                      text: j,
                      point: O,
                      color: L.result,
                      anchor: k,
                      primary: !0,
                    }),
              ],
            }),
          }),
        });
      }));
  }))();
}
re();
export {
  te as CrossProductGeometryCaption,
  ee as CrossProductGeometryControls,
  ne as CrossProductGeometryVisualization,
};
//# sourceMappingURL=visualization-9a4c72ff1d8d.js.map
