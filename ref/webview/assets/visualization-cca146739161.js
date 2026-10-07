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
  r as ee,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as te, t as ne } from "./input-selector-group-55b516b8b3e2.js";
import { i as re, r as d } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as f,
  i as p,
  n as m,
  o as h,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as g, t as _ } from "./type-96ed8dbb8a85.js";
var v,
  y,
  b,
  x,
  S,
  C,
  ie,
  ae,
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
  q;
function J() {
  return (J = e(() => {
    (s(),
      (v = i()),
      n(),
      m(),
      c(),
      te(),
      re(),
      _(),
      (y = a()),
      (b = 8),
      (x = { width: 384, height: 288 }),
      (S = { x: 192, y: 208 }),
      (C = 24),
      (ie = 144),
      (ae = { x: 24, y: 24 }),
      (w = g.parameters.pointX),
      (T = g.parameters.pointY),
      (E = g.parameters.planeAngleDegrees),
      (D = { baseMin: -3, baseMax: 3, step: 0.1 }),
      (O = { baseMin: 2, baseMax: 5.5, step: 0.1 }),
      (k = { baseMin: -25, baseMax: 25, step: 1 }),
      (A = `var(--learning-block-accent, var(--icon-accent))`),
      (j = `var(--text-primary)`),
      (M = `var(--text-secondary)`),
      (N = `var(--main-surface-primary, var(--bg-primary))`),
      (P = (e, t, n) => Math.min(Math.max(e, t), n)),
      (F = (e, t) => Number((Math.round(e / t) * t).toFixed(6))),
      (I = (e) => ({
        pointX: p(e.pointX, w),
        pointY: p(e.pointY, T),
        planeAngleDegrees: p(e.planeAngleDegrees, E),
      })),
      (L = (e) => (e * Math.PI) / 180),
      (R = (e) => {
        let t = L(e.planeAngleDegrees),
          n = { x: Math.cos(t), y: Math.sin(t) },
          r = { x: -Math.sin(t), y: Math.cos(t) },
          i = e.pointX * r.x + e.pointY * r.y,
          a = { x: e.pointX - i * r.x, y: e.pointY - i * r.y };
        return {
          planeDirection: n,
          normal: r,
          signedProjection: i,
          distance: Math.abs(i),
          foot: a,
        };
      }),
      (z = (e) => ({ x: S.x + e.x * C, y: S.y - e.y * C })),
      (B = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (V = (e, t) => ({ x: e.x * t, y: e.y * t })),
      (H = (e, t) => Math.hypot(e.x - t.x, e.y - t.y)),
      (U = (e, t) => {
        if (!t) return null;
        let n = t.getScreenCTM();
        if (!n) return null;
        let r = t.createSVGPoint();
        ((r.x = e.clientX), (r.y = e.clientY));
        let i = r.matrixTransform(n.inverse());
        return { x: i.x, y: i.y };
      }),
      (W = ({
        text: e,
        x: t,
        y: n,
        fill: r = j,
        className: i = `text-xs`,
        textAnchor: a = `middle`,
      }) =>
        (0, y.jsx)(`text`, {
          className: i,
          x: t,
          y: n,
          fill: r,
          textAnchor: a,
          direction: `ltr`,
          dominantBaseline: `middle`,
          children: e,
        })),
      (G = ({ values: e, valuesVersion: n, setValues: r }) => {
        "use forget";
        let { inputSelectorProps: i } = f({
            allowed: w,
            control: D,
            onChange: (t) =>
              r(
                { ...e, pointX: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.pointX,
            valuesVersion: n,
          }),
          { inputSelectorProps: a } = f({
            allowed: T,
            control: O,
            onChange: (t) =>
              r(
                { ...e, pointY: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.pointY,
            valuesVersion: n,
          }),
          { inputSelectorProps: s } = f({
            allowed: E,
            control: k,
            onChange: (t) =>
              r(
                { ...e, planeAngleDegrees: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.planeAngleDegrees,
            valuesVersion: n,
          });
        return (0, y.jsx)(ee, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.pointToPlaneDistance.controlsDescription`,
            defaultMessage: `Move point {pointLabel} or tilt the plane. The highlighted distance is always measured perpendicular to the plane.`,
            values: { pointLabel: `P` },
          }),
          children: (0, y.jsx)(ne, {
            inputs: [
              { variable: `P_x`, variableFormat: `katex`, ...i },
              { variable: `P_y`, variableFormat: `katex`, ...a },
              { variable: `\\theta`, variableFormat: `katex`, unit: `°`, ...s },
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = I(e),
          a = R(i),
          o = n.formatNumber(a.distance, {
            maximumFractionDigits: 2,
            useGrouping: !1,
          });
        return (0, y.jsx)(u, {
          children: (0, y.jsx)(l, {
            children: (0, y.jsx)(t, {
              id: `learningBlock.pointToPlaneDistanceV2.caption`,
              defaultMessage: `{footLabel} is the perpendicular foot, so {segmentLabel} is the shortest distance: {distance}`,
              values: { distance: o, footLabel: `H`, segmentLabel: `PH` },
            }),
          }),
        });
      }),
      (q = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          s = (0, v.useRef)(null),
          c = (0, v.useRef)(null),
          [l, ee] = (0, v.useState)(null),
          u = i === `thumbnail`,
          { safeValue: te } = h({ allowed: w, control: D, value: e.pointX }),
          { safeValue: ne } = h({ allowed: T, control: O, value: e.pointY }),
          { safeValue: re } = h({
            allowed: E,
            control: k,
            value: e.planeAngleDegrees,
          }),
          f = { pointX: te, pointY: ne, planeAngleDegrees: re },
          p = (0, v.useMemo)(
            () => R(f),
            [f.planeAngleDegrees, f.pointX, f.pointY],
          ),
          m = { x: p.planeDirection.x, y: -p.planeDirection.y },
          g = { x: p.normal.x, y: -p.normal.y },
          _ = z({ x: f.pointX, y: f.pointY }),
          L = z(p.foot),
          G = B(S, V(m, -144)),
          K = B(S, V(m, ie)),
          q = V(ae, 0.5),
          J = [B(G, V(q, -1)), B(K, V(q, -1)), B(K, q), B(G, q)],
          Y = K,
          oe = B(S, V(m, -72)),
          se = B(oe, V(g, 48)),
          ce = { x: (_.x + L.x) / 2, y: (_.y + L.y) / 2 },
          le = _.x > x.width - 56 ? -1 : 1,
          X = B(B(_, V(m, 16 * le)), V(g, b)),
          ue =
            p.foot.x * p.planeDirection.x + p.foot.y * p.planeDirection.y > 0
              ? -1
              : 1,
          Z = B(B(L, V(g, -16)), V(m, b * ue)),
          Q = B(B(se, V(g, b)), V(m, -8)),
          $ = b * 5.5,
          de = [-1, 1]
            .map((e) => {
              let t = B(ce, V(m, b * e));
              return {
                point: t,
                center: { x: t.x + ($ / 2) * e, y: t.y },
                textAnchor: e === -1 ? `end` : `start`,
              };
            })
            .reduce((e, t) => {
              let n = Math.min(
                  t.center.x - $ / 2,
                  x.width - (t.center.x + $ / 2),
                  t.center.y - 16,
                  x.height - 16 - t.center.y,
                ),
                r = Math.min(
                  H(t.center, Q),
                  H(t.center, Y),
                  H(t.center, Z),
                  H(t.center, X),
                ),
                i = Math.min(
                  e.center.x - $ / 2,
                  x.width - (e.center.x + $ / 2),
                  e.center.y - 16,
                  x.height - 16 - e.center.y,
                ),
                a = Math.min(
                  H(e.center, Q),
                  H(e.center, Y),
                  H(e.center, Z),
                  H(e.center, X),
                );
              return (n >= 0 ? 160 : 0) + r > (i >= 0 ? 160 : 0) + a ? t : e;
            }),
          fe = P((p.distance * C) / 3, b * 0.625, b),
          pe = B(L, V(m, fe * ue)),
          me = B(pe, V(g, fe)),
          he = B(L, V(g, fe)),
          ge = a.formatMessage(
            {
              id: `learningBlock.pointToPlaneDistance.visualizationAriaLabel`,
              defaultMessage: `Point-to-plane distance diagram. Point {pointLabel} is at ({pointX}, {pointY}), and the plane is tilted {angleCount, plural, one {{angle} degree} other {{angle} degrees}}. The perpendicular foot is {footLabel}, and the distance from {pointLabel} to the plane is {distance}. Drag {pointLabel} or the plane tilt handle to explore.`,
            },
            {
              pointX: a.formatNumber(f.pointX, {
                maximumFractionDigits: 1,
                useGrouping: !1,
              }),
              pointY: a.formatNumber(f.pointY, {
                maximumFractionDigits: 1,
                useGrouping: !1,
              }),
              angle: a.formatNumber(f.planeAngleDegrees, {
                maximumFractionDigits: 0,
                useGrouping: !1,
              }),
              angleCount: f.planeAngleDegrees,
              distance: a.formatNumber(p.distance, {
                maximumFractionDigits: 2,
                useGrouping: !1,
              }),
              pointLabel: `P`,
              footLabel: `H`,
            },
          ),
          _e = a.formatNumber(p.distance, {
            maximumFractionDigits: 2,
            useGrouping: !1,
          }),
          ve = (e) => (t) => {
            if (!u && U(t, s.current)) {
              ((c.current = { target: e, pointerId: t.pointerId }), ee(e));
              try {
                s.current?.setPointerCapture(t.pointerId);
              } catch {}
              (t.preventDefault(), t.stopPropagation());
            }
          },
          ye = (e) => {
            let t = c.current;
            if (!t || t.pointerId !== e.pointerId) return;
            let r = U(e, s.current);
            r &&
              (n((e) => {
                let n = I(e);
                if (t.target === `point`)
                  return {
                    ...n,
                    pointX: P(F((r.x - S.x) / C, 0.1), w.min, w.max),
                    pointY: P(F((S.y - r.y) / C, 0.1), T.min, T.max),
                  };
                let i = P(
                  F((Math.atan2(S.y - r.y, r.x - S.x) * 180) / Math.PI, 1),
                  E.min,
                  E.max,
                );
                return { ...n, planeAngleDegrees: i };
              }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT),
              e.preventDefault());
          },
          be = (e) => {
            if (c.current && c.current.pointerId === e.pointerId) {
              ((c.current = null), ee(null));
              try {
                s.current?.releasePointerCapture(e.pointerId);
              } catch {}
            }
          };
        return (0, y.jsxs)(`div`, {
          className: `flex h-full w-full flex-col items-center justify-center p-6`,
          children: [
            u
              ? null
              : (0, y.jsx)(`div`, {
                  className: `text-token-text-secondary mb-2 w-full shrink-0 px-4 text-center leading-4 [overflow-wrap:anywhere]`,
                  children: (0, y.jsx)(`span`, {
                    className: `text-xs`,
                    children: (0, y.jsx)(t, {
                      id: `learningBlock.pointToPlaneDistance.dragInstruction`,
                      defaultMessage: `Drag {pointLabel} or the circled plane handle`,
                      values: { pointLabel: `P` },
                    }),
                  }),
                }),
            (0, y.jsxs)(`svg`, {
              ref: s,
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 ${x.width} ${x.height}`,
              role: `img`,
              "aria-label": ge,
              className: `min-h-0 w-full max-w-[460px] flex-1`,
              style: { touchAction: `none` },
              onPointerMove: ye,
              onPointerUp: be,
              onPointerCancel: be,
              onPointerLeave: be,
              children: [
                J.map((e, t) =>
                  (0, y.jsx)(
                    d,
                    {
                      from: e,
                      to: J[(t + 1) % J.length],
                      variant: `solidNeutral`,
                      color: `var(--border-heavy)`,
                      strokeWidth: 1.5,
                    },
                    t,
                  ),
                ),
                (0, y.jsx)(d, {
                  from: G,
                  to: K,
                  variant: `solidNeutral`,
                  color: `var(--border-heavy)`,
                  strokeWidth: 1.5,
                }),
                (0, y.jsx)(d, {
                  from: oe,
                  to: se,
                  variant: `roundedArrowAccent`,
                  color: M,
                  strokeWidth: 1.8,
                }),
                (0, y.jsx)(d, {
                  from: L,
                  to: _,
                  variant: `solidAccent`,
                  color: A,
                  strokeWidth: 4,
                }),
                (0, y.jsx)(d, {
                  from: pe,
                  to: me,
                  variant: `solidNeutral`,
                  color: j,
                  strokeWidth: 1.4,
                }),
                (0, y.jsx)(d, {
                  from: me,
                  to: he,
                  variant: `solidNeutral`,
                  color: j,
                  strokeWidth: 1.4,
                }),
                (0, y.jsx)(`circle`, { cx: L.x, cy: L.y, r: 5, fill: A }),
                (0, y.jsx)(`circle`, {
                  cx: L.x,
                  cy: L.y,
                  r: b / 2 - 1,
                  fill: N,
                }),
                (0, y.jsx)(`circle`, { cx: _.x, cy: _.y, r: 9, fill: N }),
                (0, y.jsx)(`circle`, { cx: _.x, cy: _.y, r: 7, fill: A }),
                W({
                  text: `P`,
                  x: X.x,
                  y: X.y,
                  fill: A,
                  className: `text-xs font-semibold`,
                  textAnchor: le === 1 ? `start` : `end`,
                }),
                W({
                  text: `H`,
                  x: Z.x,
                  y: Z.y,
                  fill: A,
                  className: `text-xs font-semibold`,
                }),
                W({
                  text: `d = ${_e}`,
                  x: de.point.x,
                  y: de.point.y,
                  fill: A,
                  className: `text-xs font-semibold`,
                  textAnchor: de.textAnchor,
                }),
                u
                  ? null
                  : (0, y.jsx)(y.Fragment, {
                      children: W({
                        text: `n`,
                        x: Q.x,
                        y: Q.y,
                        fill: M,
                        className: `text-xs`,
                      }),
                    }),
                u
                  ? null
                  : (0, y.jsxs)(y.Fragment, {
                      children: [
                        (0, y.jsx)(`circle`, {
                          cx: _.x,
                          cy: _.y,
                          r: b * 2.5,
                          fill: `transparent`,
                          style: {
                            cursor: l === `point` ? `grabbing` : `grab`,
                          },
                          onPointerDown: ve(`point`),
                        }),
                        (0, y.jsx)(`circle`, {
                          cx: Y.x,
                          cy: Y.y,
                          r: 9,
                          fill: M,
                        }),
                        (0, y.jsx)(`circle`, {
                          cx: Y.x,
                          cy: Y.y,
                          r: 7,
                          fill: N,
                        }),
                        (0, y.jsx)(`circle`, {
                          cx: Y.x,
                          cy: Y.y,
                          r: b * 2.5,
                          fill: `transparent`,
                          style: { cursor: l === `tilt` ? `grabbing` : `grab` },
                          onPointerDown: ve(`tilt`),
                        }),
                      ],
                    }),
              ],
            }),
          ],
        });
      }));
  }))();
}
J();
export {
  K as PointToPlaneDistanceCaption,
  G as PointToPlaneDistanceControls,
  q as PointToPlaneDistanceVisualization,
};
//# sourceMappingURL=visualization-cca146739161.js.map
