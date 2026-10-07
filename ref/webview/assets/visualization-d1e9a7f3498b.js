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
import {
  i as f,
  o as p,
  r as m,
  t as h,
} from "./format-number-input-b026fe0339b2.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import { n as ee, t as b } from "./escape-latex-text-77b4ee5f398b.js";
var x,
  S,
  C,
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
  X;
function Z() {
  return (Z = e(() => {
    (s(),
      (x = i()),
      n(),
      c(),
      g(),
      v(),
      f(),
      ee(),
      (S = a()),
      (C = { min: 2, max: 10, step: 1, defaultValue: 6 }),
      (w = { min: 1, max: 5, step: 0.5, defaultValue: 3 }),
      (T = { min: 0, max: 180, step: 5, defaultValue: 90 }),
      (E = { width: 360, height: 220 }),
      (D = { x: 54, y: 124 }),
      (O = { startX: 54, endX: 304, height: 14 }),
      (k = 122),
      (A = 74),
      (j = `var(--text-secondary)`),
      (M = `var(--learning-block-accent)`),
      (N = `var(--text-primary)`),
      (P = 18),
      (F = 34),
      (I = (e, t, n) => Math.min(Math.max(e, t), n)),
      (L = (e, t) => Number((Math.round(e / t) * t).toFixed(6))),
      (R = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return I(L(n, t.step), t.min, t.max);
      }),
      (z = (e) => ({
        force: R(e.force, C),
        radius: R(e.radius, w),
        angle: R(e.angle, T),
      })),
      (B = (e, t, n) => (n === t ? 0 : I((e - t) / (n - t), 0, 1))),
      (V = (e, t, n = 1) =>
        h(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (H = (e) => (e * Math.PI) / 180),
      (U = ({ force: e, radius: t, angle: n }) => {
        let r = H(n),
          i = e * Math.sin(r);
        return {
          force: e,
          radius: t,
          angle: n,
          angleRadians: r,
          perpendicularForce: i,
          torque: t * i,
        };
      }),
      (W = ({ center: e, radius: t, startDegrees: n, endDegrees: r }) => {
        let i = H(n),
          a = H(r),
          o = e.x + t * Math.cos(i),
          s = e.y - t * Math.sin(i),
          c = e.x + t * Math.cos(a),
          l = e.y - t * Math.sin(a),
          u = +(Math.abs(r - n) > 180);
        return `M ${o.toFixed(2)} ${s.toFixed(2)} A ${t} ${t} 0 ${u} 0 ${c.toFixed(2)} ${l.toFixed(2)}`;
      }),
      (G = ({ applicationPoint: e }) => ({ x: e.x, y: e.y + 21 })),
      (K = ({ applicationPoint: e, componentTip: t }) => ({
        x: e.x,
        y: I(Math.min(e.y, t.y) - 17, 26, 112),
        textAnchor: `middle`,
      })),
      (q = ({
        children: e,
        x: t,
        y: n,
        fill: r = `var(--text-primary)`,
        fontSize: i = 10,
        fontWeight: a = 600,
        halo: o = !0,
        textAnchor: s = `middle`,
      }) =>
        (0, S.jsx)(`text`, {
          x: t,
          y: n,
          fill: r,
          fontSize: i,
          fontWeight: a,
          paintOrder: o ? `stroke` : void 0,
          stroke: o ? `var(--bg-primary)` : void 0,
          strokeLinejoin: o ? `round` : void 0,
          strokeWidth: o ? 3 : void 0,
          textAnchor: s,
          dominantBaseline: `middle`,
          children: e,
        })),
      (J = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = z(e),
          { torque: a } = U(i);
        return (0, S.jsxs)(d, {
          children: [
            (0, S.jsx)(l, {
              content: `\\tau=(${b(V(n, i.radius, 1))})(${b(V(n, i.force, 0))})\\sin(${b(V(n, i.angle, 0))}^{\\circ})=${b(V(n, a, 1))}\\,\\text{N m}`,
              format: `katex`,
            }),
            (0, S.jsx)(l, {
              children: (0, S.jsx)(t, {
                id: `learningBlock.torque.perpendicularForceSummary`,
                defaultMessage: `Only the perpendicular part of F turns the lever.`,
              }),
            }),
          ],
        });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = m(i),
          s = z(e),
          { perpendicularForce: c } = U(s),
          l = (e) => {
            n(z(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsxs)(S.Fragment, {
            children: [
              (0, S.jsx)(t, {
                id: `learningBlock.torque.controlsDescription`,
                defaultMessage: `The sliders change force in newtons, distance from the pivot in meters, and force angle in degrees.`,
              }),
              (0, S.jsx)(t, {
                id: `learningBlock.torque.perpendicularForceDescription`,
                defaultMessage: `The perpendicular force is {perpendicularForceCount, plural, one {{perpendicularForce} newton} other {{perpendicularForce} newtons}}.`,
                values: {
                  perpendicularForceCount: p(c, { maximumFractionDigits: 1 }),
                  perpendicularForce: V(i, c, 1),
                },
              }),
            ],
          }),
          children: (0, S.jsx)(_, {
            inputs: [
              {
                variable: `F`,
                variableFormat: `katex`,
                unit: `N`,
                min: C.min,
                max: C.max,
                step: C.step,
                value: s.force,
                onChange: (e) => l({ ...s, force: e }),
                ...a,
              },
              {
                variable: `r`,
                variableFormat: `katex`,
                unit: `m`,
                min: w.min,
                max: w.max,
                step: w.step,
                value: s.radius,
                onChange: (e) => l({ ...s, radius: e }),
                ...a,
              },
              {
                variable: `\\theta`,
                variableFormat: `katex`,
                unit: `°`,
                min: T.min,
                max: T.max,
                step: T.step,
                value: s.angle,
                onChange: (e) => l({ ...s, angle: e }),
                ...a,
              },
            ],
          }),
        });
      }),
      (X = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = z(e),
          a = (0, x.useMemo)(() => U(i), [i.angle, i.force, i.radius]),
          o = B(a.radius, w.min, w.max),
          s = B(a.force, C.min, C.max),
          c = w.max * C.max,
          l = B(a.torque, 0, c),
          u = Math.abs(a.torque) >= 0.05,
          d = Math.abs(a.perpendicularForce) >= 0.05,
          f = Math.cos(a.angleRadians),
          p = -Math.sin(a.angleRadians),
          m = { x: k + o * 160, y: D.y },
          h = 24 + s * A,
          g = 2.2 + s * 1.4,
          _ = { x: m.x + f * h, y: m.y + p * h },
          v = { x: m.x, y: m.y + p * h },
          ee = `${V(n, a.angle, 0)}°`,
          b = W({
            center: m,
            radius: P,
            startDegrees: 0,
            endDegrees: Math.max(0.1, a.angle),
          }),
          T = { x: D.x + F, y: D.y },
          L = { x: D.x, y: D.y - F },
          R = I(h * 0.28, 6, 14),
          H = I(R * 0.52, 4, 10),
          J = { x: L.x, y: L.y },
          Y = { x: J.x - R, y: J.y },
          X = `M ${T.x} ${T.y} A ${F} ${F} 0 0 0 ${L.x} ${L.y}`,
          Z = 1.6 + l * 2.4,
          Q = { x: Math.min(m.x + P + 14, E.width - 42), y: m.y - 12 },
          te = G({ applicationPoint: m }),
          $ = K({ applicationPoint: m, componentTip: v }),
          ne = Math.abs(p) * h,
          re = m.x + 8,
          ie = m.y - 8,
          ae = t !== `thumbnail`,
          oe = n.formatMessage(
            {
              id: `learningBlock.torque.visualizationAriaLabel`,
              defaultMessage: `Torque magnitude visualization. Force is {force} newtons, radius is {radius} meters, angle is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}, perpendicular force is {perpendicularForce} newtons, and torque magnitude is {torque} newton meters.`,
            },
            {
              force: V(n, a.force, 0),
              radius: V(n, a.radius, 1),
              angleCount: Number(a.angle.toFixed(0)),
              angle: V(n, a.angle, 0),
              perpendicularForce: V(n, a.perpendicularForce, 1),
              torque: V(n, a.torque, 1),
            },
          );
        return (0, S.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, S.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${E.width} ${E.height}`,
            role: `img`,
            "aria-label": oe,
            className: `h-full w-full max-w-[430px]`,
            children: [
              (0, S.jsx)(`line`, {
                x1: O.startX,
                x2: O.endX,
                y1: D.y + O.height / 2 + 13,
                y2: D.y + O.height / 2 + 13,
                stroke: `var(--border-subtle)`,
                strokeWidth: `1`,
              }),
              (0, S.jsx)(`rect`, {
                x: O.startX,
                y: D.y - O.height / 2,
                width: O.endX - O.startX,
                height: O.height,
                rx: `7`,
                fill: `var(--bg-elevated-primary)`,
                stroke: `var(--border-heavy)`,
                strokeWidth: `1.4`,
              }),
              (0, S.jsx)(`circle`, {
                cx: D.x,
                cy: D.y,
                r: `13`,
                fill: `var(--bg-primary)`,
                stroke: `var(--text-primary)`,
                strokeWidth: `2`,
              }),
              (0, S.jsx)(`circle`, {
                cx: D.x,
                cy: D.y,
                r: `3.2`,
                fill: `var(--text-primary)`,
              }),
              (0, S.jsx)(`line`, {
                x1: D.x,
                x2: m.x,
                y1: D.y + 35,
                y2: D.y + 35,
                stroke: j,
                strokeWidth: `1.1`,
              }),
              [D.x, m.x].map((e) =>
                (0, S.jsx)(
                  `line`,
                  {
                    x1: e,
                    x2: e,
                    y1: D.y + 30,
                    y2: D.y + 40,
                    stroke: j,
                    strokeWidth: `1.1`,
                  },
                  e,
                ),
              ),
              u
                ? (0, S.jsxs)(`g`, {
                    opacity: 0.18 + l * 0.72,
                    children: [
                      (0, S.jsx)(`path`, {
                        d: X,
                        fill: `none`,
                        stroke: M,
                        strokeLinecap: `round`,
                        strokeWidth: Z,
                      }),
                      (0, S.jsx)(`polygon`, {
                        points: `${Y.x},${Y.y} ${J.x},${J.y - H} ${J.x},${J.y + H}`,
                        fill: M,
                        stroke: M,
                        strokeLinejoin: `round`,
                      }),
                    ],
                  })
                : null,
              ae
                ? (0, S.jsx)(`line`, {
                    x1: m.x,
                    x2: Math.min(m.x + 38, E.width - 28),
                    y1: m.y,
                    y2: m.y,
                    stroke: j,
                    strokeDasharray: `3 4`,
                    strokeLinecap: `round`,
                    strokeWidth: `1`,
                    opacity: `0.45`,
                  })
                : null,
              (0, S.jsx)(`path`, {
                d: b,
                fill: `none`,
                stroke: j,
                strokeWidth: `1.2`,
                strokeDasharray: `4 4`,
                strokeLinecap: `round`,
                opacity: `0.75`,
              }),
              d
                ? (0, S.jsxs)(S.Fragment, {
                    children: [
                      (0, S.jsx)(y, {
                        anchor: m,
                        toward: v,
                        size: 1,
                        color: N,
                        maxLength: ne,
                        minLength: ne,
                        strokeWidth: g,
                        className: `opacity-70`,
                      }),
                      (0, S.jsx)(`polyline`, {
                        points: `${m.x},${ie} ${re},${ie} ${re},${m.y}`,
                        fill: `none`,
                        stroke: j,
                        strokeWidth: `1`,
                        opacity: `0.5`,
                      }),
                    ],
                  })
                : null,
              (0, S.jsx)(y, {
                anchor: m,
                toward: _,
                size: 1,
                anchorPointStyle: `hole`,
                anchorPointRadius: 4.4,
                color: M,
                maxLength: h,
                minLength: h,
                strokeWidth: g,
              }),
              ae
                ? (0, S.jsxs)(S.Fragment, {
                    children: [
                      q({
                        children: n.formatMessage({
                          id: `learningBlock.torque.pivotLabel`,
                          defaultMessage: `pivot`,
                        }),
                        x: D.x,
                        y: D.y + 21,
                        fill: j,
                        fontSize: 10,
                        fontWeight: 500,
                      }),
                      q({
                        children: `r = ${V(n, a.radius, 1)} m`,
                        x: (D.x + m.x) / 2,
                        y: D.y + 53,
                        fill: j,
                        fontSize: 10,
                        fontWeight: 500,
                      }),
                      q({
                        children: `θ = ${ee}`,
                        x: Q.x,
                        y: Q.y,
                        fill: j,
                        fontSize: 10,
                        fontWeight: 500,
                        textAnchor: `start`,
                      }),
                      d
                        ? q({
                            children: `F⊥ = ${V(n, a.perpendicularForce, 1)} N`,
                            x: $.x,
                            y: $.y,
                            fill: j,
                            fontSize: 10,
                            fontWeight: 500,
                            textAnchor: $.textAnchor,
                          })
                        : null,
                      q({
                        children: `F`,
                        x: te.x,
                        y: te.y,
                        fill: M,
                        fontSize: 11,
                        fontWeight: 700,
                      }),
                      q({
                        children: `τ = ${V(n, a.torque, 1)} N m`,
                        x: D.x,
                        y: D.y - F - 17,
                        fill: M,
                        fontSize: 11,
                        fontWeight: 700,
                      }),
                    ],
                  })
                : null,
            ],
          }),
        });
      }));
  }))();
}
Z();
export { J as TorqueCaption, Y as TorqueControls, X as TorqueVisualization };
//# sourceMappingURL=visualization-d1e9a7f3498b.js.map
