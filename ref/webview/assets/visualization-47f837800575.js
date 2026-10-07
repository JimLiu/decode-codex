import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, r as l } from "./control-panel-8a714d48e044.js";
import { o as u, t as d } from "./input-selector-0899bf1ff342.js";
import { i as f, s as p } from "./learning-block-stroke-9948196f3e51.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as g, n as _ } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as ee } from "./math-block-drag-point-7840c60eb654.js";
import { n as x, t as S } from "./type-f1e9ea4637a1.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (f(),
      S(),
      (C = x.parameters.magnitude),
      (w = x.parameters.angleDeg),
      (T = `cartesian`),
      (E = `polar`),
      (D = 0.1),
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (A = (e, t = 6) => {
        let n = Number(e.toFixed(t));
        return Object.is(n, -0) ? 0 : n;
      }),
      (j = (e) => {
        let t = ((((e + 180) % 360) + 360) % 360) - 180;
        return A(t === -180 && e > 0 ? 180 : t);
      }),
      (M = (e) => ({
        magnitude: O(k(e.magnitude, C.defaultValue), C.min, C.max),
        angleDeg: O(k(e.angleDeg, w.defaultValue), w.min, w.max),
        inputMode: e.inputMode === `polar` ? E : T,
      })),
      (N = ({ magnitude: e, angleDeg: t }) => {
        let n = (t * Math.PI) / 180;
        return { x: A(e * Math.cos(n)), y: A(e * Math.sin(n)) };
      }),
      (P = (e, t, n) => {
        let r = A(Math.hypot(e, t));
        return {
          magnitude: r,
          angleDeg: j(r === 0 ? n : (Math.atan2(t, e) * 180) / Math.PI),
        };
      }),
      (F = (e, t, n) => {
        let r = P(e, t, n);
        return { ...r, magnitude: O(r.magnitude, C.min, C.max) };
      }),
      (I = ({ from: e, to: t, color: n, opacity: r = 1, size: i = 0.42 }) => {
        let a = t.x - e.x,
          o = t.y - e.y;
        if (Math.hypot(a, o) < i * 1.5) return null;
        let s = p({
          from: e,
          to: t,
          variant: `roundedArrowAccent`,
          arrowHeadLength: i,
          arrowHeadHalfWidth: i,
        });
        return s?.arrowHead
          ? {
              points: [s.arrowHead.tip, s.arrowHead.left, s.arrowHead.right],
              fill: n,
              opacity: r,
            }
          : null;
      }));
  }))();
}
var R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $;
function te() {
  return (te = e(() => {
    (s(),
      (R = i()),
      n(),
      c(),
      _(),
      u(),
      m(),
      v(),
      b(),
      L(),
      (z = a()),
      (B = `var(--learning-block-color-primary)`),
      (V = `var(--learning-block-color-secondary)`),
      (H = 1e-6),
      (U = { baseMin: 0, baseMax: 12, step: D }),
      (W = U.baseMax),
      (G = { baseMin: -10, baseMax: 10, step: D }),
      (K = (e, t) => Number((Math.round(e / t) * t).toFixed(6))),
      (q = (e) => (e <= U.baseMax ? W : Math.ceil(e + W * 0.15))),
      (J = (e, t, n = 1) =>
        e.formatNumber(A(t, n), {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (Y = (e) => {
        let t = C.max,
          n = A(Math.sqrt(Math.max(0, t ** 2 - Math.abs(e) ** 2)));
        return { min: -n, max: n, defaultValue: 0 };
      }),
      (X = (e, t, n) => ({ ...e, ...P(t, n, e.angleDeg) })),
      (Z = (e, t, n) => ({ ...e, ...F(K(t, D), K(n, D), e.angleDeg) })),
      (Q = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = M(e),
          { x: c, y: u } = N(s),
          f = s.inputMode === T,
          p = Y(u),
          m = Y(c),
          h = (e) => {
            i(M(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          },
          { inputSelectorProps: _ } = g({
            allowed: C,
            control: U,
            onChange: (e) => h({ ...s, magnitude: e }),
            value: s.magnitude,
            valuesVersion: n,
          }),
          { inputSelectorProps: v } = g({
            allowed: p,
            control: G,
            onChange: (e) => h(X(s, e, u)),
            value: c,
            valuesVersion: n,
          }),
          { inputSelectorProps: y } = g({
            allowed: m,
            control: G,
            onChange: (e) => h(X(s, c, e)),
            value: u,
            valuesVersion: n,
          }),
          b = a.formatMessage({
            id: `learningBlock.vectorComponents.specifyWithLabel`,
            defaultMessage: `Specify the vector with`,
          });
        return (0, z.jsx)(l, {
          screenReaderContent: (0, z.jsx)(t, {
            id: `learningBlock.vectorComponents.controlsDescription`,
            defaultMessage: `Choose Cartesian components {x} and {y} or polar values {r} and {theta}. {theta} is measured from the positive {x}-axis: positive angles are counterclockwise and negative angles are clockwise. Changing either description updates the other, and the vector endpoint can also be dragged.`,
            values: { r: `r`, theta: `θ`, x: `x`, y: `y` },
          }),
          children: (0, z.jsxs)(`div`, {
            className: `mt-auto grid min-h-fit min-w-0 gap-y-6`,
            children: [
              (0, z.jsxs)(`div`, {
                className: `grid min-w-0 gap-y-2`,
                children: [
                  (0, z.jsx)(`div`, {
                    className: `flex min-h-12 items-center justify-center text-center [overflow-wrap:anywhere]`,
                    children: b,
                  }),
                  (0, z.jsx)(d, {
                    ariaLabel: b,
                    min: 0,
                    max: 1,
                    step: 1,
                    value: +!f,
                    options: [
                      { value: 0, label: `x & y` },
                      { value: 1, label: `r & θ` },
                    ],
                    onChange: (e) => h({ ...s, inputMode: e === 1 ? E : T }),
                  }),
                ],
              }),
              (0, z.jsx)(`div`, {
                className: `grid min-w-0 gap-y-4`,
                children: f
                  ? (0, z.jsxs)(z.Fragment, {
                      children: [
                        (0, z.jsx)(d, {
                          variable: `x`,
                          displayValue: c,
                          groupVariableWidthCh: 1,
                          groupValueWidthCh: 6,
                          ...v,
                          disabled: p.max <= H,
                        }),
                        (0, z.jsx)(d, {
                          variable: `y`,
                          displayValue: u,
                          groupVariableWidthCh: 1,
                          groupValueWidthCh: 6,
                          ...y,
                          disabled: m.max <= H,
                        }),
                      ],
                    })
                  : (0, z.jsxs)(z.Fragment, {
                      children: [
                        (0, z.jsx)(d, {
                          variable: `r`,
                          displayValue: s.magnitude,
                          groupVariableWidthCh: 1,
                          groupValueWidthCh: 6,
                          groupUnitWidthCh: 1,
                          ..._,
                        }),
                        (0, z.jsx)(d, {
                          variable: `\\theta`,
                          variableFormat: `katex`,
                          unit: `°`,
                          min: w.min,
                          max: w.max,
                          step: 1,
                          value: s.angleDeg,
                          groupVariableWidthCh: 1,
                          groupValueWidthCh: 6,
                          groupUnitWidthCh: 1,
                          onChange: (e) => h({ ...s, angleDeg: j(e) }),
                        }),
                      ],
                    }),
              }),
            ],
          }),
        });
      }),
      ($ = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = M(e),
          o = N(a),
          { x: s, y: c } = o,
          l = a.magnitude < 2,
          u = Math.abs(s) > H,
          d = Math.abs(c) > H,
          [f, p] = (0, R.useState)(!1),
          [m] = (0, R.useState)(() => q(a.magnitude)),
          g = n === `thumbnail` ? m * 1.25 : m,
          _ = { x: s, y: 0 },
          v = J(i, s),
          b = J(i, c),
          x = m * 0.05,
          S = (a.angleDeg * Math.PI) / 360,
          C = Math.min(m * 0.16, Math.max(0.55, a.magnitude * 0.18)),
          w = { x: C * Math.cos(S), y: C * Math.sin(S) },
          T = l
            ? s >= 0
              ? `left`
              : `right`
            : d
              ? a.angleDeg >= 0
                ? `above`
                : `below`
              : s >= 0
                ? `left`
                : `right`,
          E = (0, R.useMemo)(() => {
            let e = [
              {
                id: `positive-x-axis`,
                kind: `axis`,
                from: { x: 0, y: 0 },
                to: { x: m, y: 0 },
                stroke: `transparent`,
              },
            ];
            return (
              u &&
                e.push({
                  id: `x-component`,
                  kind: `measurement`,
                  from: { x: 0, y: 0 },
                  to: _,
                  label: `x = ${v}`,
                  labelStyle: `foreground_text`,
                  labelPlacement: c >= 0 ? `below` : `above`,
                  labelOffsetPx: 12,
                  stroke: V,
                  strokeWidth: 3,
                }),
              d &&
                e.push({
                  id: `y-component`,
                  kind: `measurement`,
                  from: _,
                  to: o,
                  label: `y = ${b}`,
                  labelStyle: `foreground_text`,
                  labelPlacement: s >= 0 ? `right` : `left`,
                  labelOffsetPx: 12,
                  stroke: V,
                  strokeWidth: 3,
                }),
              u &&
                d &&
                e.push({
                  kind: `guide`,
                  from: { x: 0, y: c },
                  to: o,
                  stroke: V,
                  strokeDasharray: `4 4`,
                  opacity: 0.4,
                }),
              e.push({
                from: { x: w.x - m * 0.005, y: w.y },
                to: { x: w.x + m * 0.005, y: w.y },
                label: `θ = ${J(i, a.angleDeg, 0)}°`,
                labelStyle: `foreground_text`,
                labelPlacement: T,
                labelOffsetPx: 8,
                stroke: `transparent`,
                strokeWidth: 0,
              }),
              e.push({
                id: `resultant`,
                from: { x: 0, y: 0 },
                to: o,
                label: `r = ${J(i, a.magnitude)}`,
                labelStyle: `foreground_text`,
                labelPlacement: u ? (c >= 0 ? `above` : `below`) : `left`,
                labelOffsetPx: 9,
                stroke: B,
                strokeWidth: f ? 4 : 3,
              }),
              e
            );
          }, [
            w.x,
            w.y,
            T,
            o,
            u,
            d,
            _,
            f,
            i,
            v,
            b,
            a.angleDeg,
            a.magnitude,
            m,
            s,
            c,
          ]),
          D = (0, R.useMemo)(
            () =>
              [
                I({ from: { x: 0, y: 0 }, to: _, color: V, size: x * 0.75 }),
                I({ from: _, to: o, color: V, size: x * 0.75 }),
                I({ from: { x: 0, y: 0 }, to: o, color: B, size: x }),
              ].filter((e) => e != null),
            [x, o, _],
          ),
          O = [
            {
              segmentIds: [`positive-x-axis`, `resultant`],
              direction: a.angleDeg < 0 ? `clockwise` : `counterclockwise`,
            },
          ],
          k = [{ ...o, draggable: n !== `thumbnail`, active: f }],
          j = ee(t, (e, t, n) => {
            let r = Z(a, n.x, n.y);
            return r.magnitude === a.magnitude && r.angleDeg === a.angleDeg
              ? null
              : r;
          }),
          P = i.formatMessage(
            {
              id: `learningBlock.vectorComponents.ariaLabel`,
              defaultMessage: `Vector {vector} has endpoint ({x}, {y}), {xName} component {x}, {yName} component {y}, magnitude {magnitude}, and direction {angleCount, plural, one {{angle} degree} other {{angle} degrees}} measured from the positive {xName}-axis.`,
            },
            {
              vector: `v`,
              x: v,
              xName: `x`,
              y: b,
              yName: `y`,
              magnitude: J(i, a.magnitude),
              angleCount: A(a.angleDeg, 0),
              angle: J(i, a.angleDeg, 0),
            },
          );
        return (0, z.jsx)(h, {
          ...y(n),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: -m, xMax: m, yMin: -g, yMax: g },
            equalScale: !0,
            equalScaleMode: `preserve-bounds`,
            paddingUnits: m * 0.08,
            refreshOnDataChange: !0,
          },
          xAxisLabel: `x`,
          yAxisLabel: `y`,
          showCoordinateTooltip: !1,
          segments: E,
          polygons: D,
          angles: O,
          points: k,
          onDragPoint:
            n === `thumbnail`
              ? void 0
              : (e, t, n) => {
                  (p(!0),
                    j(e, t, n),
                    window.requestAnimationFrame(() => p(!1)));
                },
          ariaLabel: P,
        });
      }));
  }))();
}
te();
export { Q as VectorComponentsControls, $ as VectorComponentsVisualization };
//# sourceMappingURL=visualization-47f837800575.js.map
