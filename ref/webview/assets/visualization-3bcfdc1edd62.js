import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./type-32562c107c2d.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, ee;
function te() {
  return (te = e(() => {
    (y(),
      ({ radius: b, pointDistance: x, pointAngleDeg: S } = v.parameters),
      (C = 1.25),
      (w = { step: 0.25 }),
      (T = { min: b.min + C, step: 0.1 }),
      (E = {
        radius: b.defaultValue,
        pointDistance: x.defaultValue,
        pointAngleDeg: S.defaultValue,
      }),
      (D = (e, t, n) => Math.min(n, Math.max(t, e))),
      (O = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (k = (e) => Math.min(x.max, Math.max(T.min, e + C))),
      (A = (e) => {
        let t = D(O(e.radius, E.radius), b.min, b.max);
        return {
          radius: t,
          pointDistance: D(O(e.pointDistance, E.pointDistance), k(t), x.max),
          pointAngleDeg: D(O(e.pointAngleDeg, E.pointAngleDeg), S.min, S.max),
        };
      }),
      (j = (e) => (e * Math.PI) / 180),
      (M = (e) => (e * 180) / Math.PI),
      (N = (e, t = { x: 0, y: 0 }) => {
        let n = A(e),
          r = j(n.pointAngleDeg),
          i = {
            x: n.pointDistance * Math.cos(r),
            y: -n.pointDistance * Math.sin(r),
          },
          a = { x: t.x + i.x, y: t.y + i.y },
          o = n.pointDistance ** 2,
          s = Math.sqrt(Math.max(0, o - n.radius ** 2)),
          c = n.radius ** 2 / o,
          l = (n.radius * s) / o,
          u = { x: t.x + i.x * c, y: t.y + i.y * c },
          d = { x: -i.y, y: i.x },
          f = [
            { x: u.x + d.x * l, y: u.y + d.y * l },
            { x: u.x - d.x * l, y: u.y - d.y * l },
          ].sort((e, t) => e.y - t.y);
        return {
          ...n,
          center: t,
          externalPoint: a,
          tangentA: f[0],
          tangentB: f[1],
          tangentLength: s,
        };
      }),
      (ee = (e, t, n) => {
        let r = { x: e.x - t.x, y: e.y - t.y },
          i = Math.hypot(r.x, r.y),
          a = M(Math.atan2(-r.y, r.x)),
          o = a < 0 ? a + 360 : a;
        return A({ ...n, pointDistance: i, pointAngleDeg: o });
      }));
  }))();
}
var P,
  F,
  I,
  L,
  R,
  z,
  B,
  ne,
  re,
  ie,
  ae,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  oe,
  Y,
  X,
  se,
  Z,
  ce,
  Q,
  $,
  le,
  ue,
  de,
  fe;
function pe() {
  return (pe = e(() => {
    (l(),
      a(),
      (P = o()),
      r(),
      u(),
      m(),
      g(),
      te(),
      y(),
      (F = s()),
      (I = { width: 384, height: 256 }),
      (L = { x: 232, y: 128 }),
      (R = 16),
      (z = 8),
      (B = 4),
      (ne = 4),
      (re = 16),
      (ie = 16),
      (ae = 12),
      (V = `var(--learning-block-color-primary)`),
      (H = `var(--learning-block-color-companion)`),
      (U = `var(--text-primary)`),
      (W = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (G = (e, t, n = 1) => {
        let r = Number(t.toFixed(n));
        return e.formatNumber(Object.is(r, -0) ? 0 : r, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        });
      }),
      (K = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (q = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
      (J = (e, t) => ({ x: e.x * t, y: e.y * t })),
      (oe = (e, t) => ({ x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 })),
      (Y = (e) => {
        let t = Math.hypot(e.x, e.y);
        return t > 0 ? { x: e.x / t, y: e.y / t } : { x: 0, y: 0 };
      }),
      (X = (e) => ({ x: L.x + e.x * R, y: L.y + e.y * R })),
      (se = (e, t) => {
        let n = t.getBoundingClientRect();
        return !n.width || !n.height
          ? null
          : {
              x: ((e.clientX - n.left) / n.width) * I.width,
              y: ((e.clientY - n.top) / n.height) * I.height,
            };
      }),
      (Z = (e, t, n) => {
        let r = Y(q(t, e)),
          i = Y(q(n, e)),
          a = K(e, J(r, z));
        return { first: a, corner: K(a, J(i, z)), second: K(e, J(i, z)) };
      }),
      (ce = (e, t) => {
        let n = { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 },
          r = Y(q(t, e)),
          i = { x: -r.y, y: r.x };
        return { start: K(n, J(i, B)), end: K(n, J(i, -4)) };
      }),
      (Q = ({ label: e, point: t, anchor: n = `middle`, fill: r = U }) =>
        (0, F.jsx)(`text`, {
          x: t.x,
          y: t.y,
          fill: r,
          className: `text-xs font-semibold`,
          textAnchor: n,
          dominantBaseline: `middle`,
          children: e,
        })),
      ($ = (e, t) => K(e, J(Y(q(e, t)), ie))),
      (le = (e, t, n) => {
        let r = oe(e, t),
          i = Y(q(t, e)),
          a = { x: -i.y, y: i.x },
          o = q(n, r);
        return (a.x * o.x + a.y * o.y > 0 && (a = J(a, -1)), K(r, J(a, ae)));
      }),
      (ue = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = A(e),
          o = k(a.radius),
          s = (e) => G(r, e, 2),
          l = (e) => {
            t(A({ ...a, ...e }), c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, F.jsx)(f, {
          screenReaderContent: (0, F.jsx)(n, {
            id: `learningBlock.tangentSegmentsCommonPoint.controlsDescription`,
            defaultMessage: `Drag point {pointP}, or use the {radiusSymbol} and {distanceSymbol} sliders.`,
            values: { pointP: `P`, radiusSymbol: `r`, distanceSymbol: `OP` },
          }),
          children: (0, F.jsx)(h, {
            inputs: [
              {
                variable: `r`,
                variableFormat: `katex`,
                min: v.parameters.radius.min,
                max: v.parameters.radius.max,
                step: w.step,
                value: a.radius,
                formatValueForInput: s,
                onChange: (e) => l({ radius: e }),
              },
              {
                variable: `OP`,
                variableFormat: `katex`,
                min: o,
                max: v.parameters.pointDistance.max,
                step: T.step,
                value: a.pointDistance,
                formatValueForInput: s,
                onChange: (e) => l({ pointDistance: e }),
              },
            ],
          }),
        });
      }),
      (de = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = N(A(e)),
          r = `PA = PB \\approx ${G(t, n.tangentLength, 2)}`;
        return (0, F.jsx)(p, {
          children: (0, F.jsx)(d, { content: r, format: `katex` }),
        });
      }),
      (fe = ({ values: e, setValues: n, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = (0, P.useRef)(null),
          s = (0, P.useRef)(null),
          [l, u] = (0, P.useState)(!1),
          d = r === `thumbnail`,
          f = A(e),
          p = (0, P.useMemo)(
            () => N(f),
            [f.pointAngleDeg, f.pointDistance, f.radius],
          ),
          m = X(p.center),
          h = X(p.externalPoint),
          g = X(p.tangentA),
          v = X(p.tangentB),
          y = p.radius * R,
          b = ce(h, g),
          x = ce(h, v),
          S = Z(g, m, h),
          C = Z(v, m, h),
          w = G(a, p.tangentLength),
          T = G(a, p.radius),
          E = G(a, p.pointDistance),
          D = $(h, m),
          O = $(g, m),
          k = $(v, m),
          j = le(m, g, h),
          M = a.formatMessage(
            {
              id: `learningBlock.tangentSegmentsCommonPoint.visualizationDescription`,
              defaultMessage: `Two tangent segments from external point {pointP} to a circle centered at {centerO}. Radius {radiusSymbol} is {radiusValue}. Distance {distanceSymbol} is {distanceValue}. {segmentPA} and {segmentPB} are both {length}. The radii {radiusOA} and {radiusOB} meet the tangent segments at right angles. Drag point {pointP} or use the controls to change the diagram.`,
            },
            {
              pointP: `P`,
              centerO: `O`,
              radiusSymbol: `r`,
              radiusValue: T,
              distanceSymbol: `OP`,
              distanceValue: E,
              segmentPA: `PA`,
              segmentPB: `PB`,
              length: w,
              radiusOA: `OA`,
              radiusOB: `OB`,
            },
          ),
          te = (e) => {
            let t = o.current;
            if (!t || s.current !== e.pointerId) return;
            let r = se(e, t);
            r &&
              (n(
                ee(
                  { x: (r.x - L.x) / R, y: (r.y - L.y) / R },
                  { x: 0, y: 0 },
                  f,
                ),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              ),
              e.preventDefault());
          },
          z = (e) => {
            if (!d) {
              ((s.current = e.pointerId), u(!0));
              try {
                o.current?.setPointerCapture(e.pointerId);
              } catch {}
              (e.preventDefault(), e.stopPropagation());
            }
          },
          B = (e) => {
            if (s.current === e.pointerId) {
              ((s.current = null), u(!1));
              try {
                o.current?.releasePointerCapture(e.pointerId);
              } catch {}
            }
          };
        return (0, F.jsxs)(`svg`, {
          ref: o,
          viewBox: `0 0 ${I.width} ${I.height}`,
          role: `img`,
          "aria-label": M,
          className: t(
            `mx-auto block h-auto max-h-full w-full max-w-[560px] select-none`,
            l && !d && `cursor-grabbing`,
          ),
          style: { touchAction: `none` },
          onPointerMove: te,
          onPointerUp: B,
          onPointerCancel: B,
          onPointerLeave: B,
          children: [
            (0, F.jsx)(`circle`, {
              cx: m.x,
              cy: m.y,
              r: y + 0.8,
              fill: U,
              opacity: 0.7,
            }),
            (0, F.jsx)(`circle`, { cx: m.x, cy: m.y, r: y - 0.8, fill: W }),
            (0, F.jsx)(_, {
              from: h,
              to: m,
              variant: `guideDashed`,
              strokeWidth: 1.4,
              dashArray: `5 5`,
              opacity: 0.45,
            }),
            (0, F.jsx)(_, {
              from: m,
              to: g,
              variant: `solidAccent`,
              color: H,
              strokeWidth: 2.2,
            }),
            (0, F.jsx)(_, {
              from: m,
              to: v,
              variant: `solidAccent`,
              color: H,
              strokeWidth: 2.2,
            }),
            (0, F.jsx)(_, {
              from: h,
              to: g,
              variant: `solidAccent`,
              color: V,
              strokeWidth: 3,
            }),
            (0, F.jsx)(_, {
              from: h,
              to: v,
              variant: `solidAccent`,
              color: V,
              strokeWidth: 3,
            }),
            (0, F.jsx)(_, {
              from: S.first,
              to: S.corner,
              variant: `solidNeutral`,
              color: U,
              strokeWidth: 1.4,
            }),
            (0, F.jsx)(_, {
              from: S.corner,
              to: S.second,
              variant: `solidNeutral`,
              color: U,
              strokeWidth: 1.4,
            }),
            (0, F.jsx)(_, {
              from: C.first,
              to: C.corner,
              variant: `solidNeutral`,
              color: U,
              strokeWidth: 1.4,
            }),
            (0, F.jsx)(_, {
              from: C.corner,
              to: C.second,
              variant: `solidNeutral`,
              color: U,
              strokeWidth: 1.4,
            }),
            (0, F.jsx)(_, {
              from: b.start,
              to: b.end,
              variant: `solidAccent`,
              color: V,
              strokeWidth: 2,
            }),
            (0, F.jsx)(_, {
              from: x.start,
              to: x.end,
              variant: `solidAccent`,
              color: V,
              strokeWidth: 2,
            }),
            (0, F.jsx)(`circle`, { cx: m.x, cy: m.y, r: 3.5, fill: U }),
            (0, F.jsx)(`circle`, { cx: g.x, cy: g.y, r: 4.25, fill: W }),
            (0, F.jsx)(`circle`, { cx: g.x, cy: g.y, r: 3.5, fill: V }),
            (0, F.jsx)(`circle`, { cx: v.x, cy: v.y, r: 4.25, fill: W }),
            (0, F.jsx)(`circle`, { cx: v.x, cy: v.y, r: 3.5, fill: V }),
            !d &&
              (0, F.jsxs)(F.Fragment, {
                children: [
                  (0, F.jsx)(`circle`, {
                    cx: h.x,
                    cy: h.y,
                    r: 8.75,
                    fill: V,
                    opacity: l ? 1 : 0.55,
                    pointerEvents: `none`,
                  }),
                  (0, F.jsx)(`circle`, {
                    cx: h.x,
                    cy: h.y,
                    r: 7.25,
                    fill: W,
                    pointerEvents: `none`,
                  }),
                ],
              }),
            (0, F.jsx)(`circle`, {
              cx: h.x,
              cy: h.y,
              r: 5,
              fill: W,
              pointerEvents: `none`,
            }),
            (0, F.jsx)(`circle`, {
              cx: h.x,
              cy: h.y,
              r: ne,
              fill: V,
              pointerEvents: `none`,
            }),
            !d &&
              (0, F.jsx)(`circle`, {
                cx: h.x,
                cy: h.y,
                r: re,
                fill: `transparent`,
                className: `cursor-grab active:cursor-grabbing`,
                onPointerDown: z,
              }),
            Q({ label: `P`, point: D, anchor: D.x < h.x ? `end` : `start` }),
            Q({ label: `O`, point: { x: m.x + 12, y: m.y }, anchor: `start` }),
            Q({ label: `A`, point: O }),
            Q({ label: `B`, point: k }),
            !d && Q({ label: `r`, point: j, fill: H }),
          ],
        });
      }));
  }))();
}
pe();
export {
  de as TangentSegmentsCommonPointCaption,
  ue as TangentSegmentsCommonPointControls,
  fe as TangentSegmentsCommonPointVisualization,
};
//# sourceMappingURL=visualization-3bcfdc1edd62.js.map
