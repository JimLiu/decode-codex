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
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./type-f09422f3bf66.js";
var b,
  x,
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
      (b = i()),
      n(),
      c(),
      m(),
      g(),
      y(),
      f(),
      (x = a()),
      (S = v.parameters.velocityAngleDegrees),
      (C = v.parameters.fieldDirection.allowedValues),
      (w = v.parameters.chargeSign.allowedValues),
      (T = 1),
      (E = 5),
      (D = { width: 400, height: 336 }),
      (O = { width: 400, height: 208 }),
      (k = { x: 200, y: 104, radius: 18 }),
      (A = 72),
      (j = 12),
      (M = `var(--blue-500)`),
      (N = `var(--orange-400)`),
      (P = `var(--text-secondary)`),
      (F = `var(--yellow-100)`),
      (I = 176),
      (L = 56),
      (R = (e, t, n) => Math.min(Math.max(e, t), n)),
      (z = (e) => ((e % 360) + 360) % 360),
      (B = (e) => z(Math.round(z(e) / E) * E)),
      (V = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (H = (e, t, n) => (typeof e == `string` && t.includes(e) ? e : n)),
      (U = (e) => ({
        velocityAngleDegrees: R(
          V(e.velocityAngleDegrees, S.defaultValue),
          S.min,
          S.max,
        ),
        fieldDirection: H(
          e.fieldDirection,
          C,
          v.parameters.fieldDirection.defaultValue,
        ),
        chargeSign: H(e.chargeSign, w, v.parameters.chargeSign.defaultValue),
      })),
      (W = (e, t) => {
        let n = z((Math.atan2(-t, e) * 180) / Math.PI);
        return n < 22.5 || n >= 337.5
          ? `right`
          : n < 67.5
            ? `up-right`
            : n < 112.5
              ? `up`
              : n < 157.5
                ? `up-left`
                : n < 202.5
                  ? `left`
                  : n < 247.5
                    ? `down-left`
                    : n < 292.5
                      ? `down`
                      : `down-right`;
      }),
      (G = (e) => {
        let t = U(e),
          n = (t.velocityAngleDegrees * Math.PI) / 180,
          r = { x: Math.cos(n), y: -Math.sin(n) },
          i = t.fieldDirection === `out-of-page` ? 1 : -1,
          a = t.chargeSign === `positive` ? 1 : -1,
          o = { x: -i * r.y, y: i * r.x },
          s = { x: o.x * a, y: o.y * a };
        return {
          ...t,
          velocity: r,
          force: s,
          positiveForce: o,
          velocityDirection: W(r.x, r.y),
          forceDirection: W(s.x, s.y),
        };
      }),
      (K = (e, t) =>
        e.formatNumber(Math.round(t), {
          maximumFractionDigits: 0,
          useGrouping: !1,
        })),
      (q = (e, t) => t[e]),
      (J = (e) => ({
        right: e.formatMessage({
          id: `learningBlock.magneticFieldDirection.right`,
          defaultMessage: `right`,
        }),
        "up-right": e.formatMessage({
          id: `learningBlock.magneticFieldDirection.upRight`,
          defaultMessage: `up-right`,
        }),
        up: e.formatMessage({
          id: `learningBlock.magneticFieldDirection.up`,
          defaultMessage: `up`,
        }),
        "up-left": e.formatMessage({
          id: `learningBlock.magneticFieldDirection.upLeft`,
          defaultMessage: `up-left`,
        }),
        left: e.formatMessage({
          id: `learningBlock.magneticFieldDirection.left`,
          defaultMessage: `left`,
        }),
        "down-left": e.formatMessage({
          id: `learningBlock.magneticFieldDirection.downLeft`,
          defaultMessage: `down-left`,
        }),
        down: e.formatMessage({
          id: `learningBlock.magneticFieldDirection.down`,
          defaultMessage: `down`,
        }),
        "down-right": e.formatMessage({
          id: `learningBlock.magneticFieldDirection.downRight`,
          defaultMessage: `down-right`,
        }),
      })),
      (Y = (e, t) =>
        t === `out-of-page`
          ? e.formatMessage({
              id: `learningBlock.magneticFieldDirection.outOfPagePlain`,
              defaultMessage: `out of the page`,
            })
          : e.formatMessage({
              id: `learningBlock.magneticFieldDirection.intoPagePlain`,
              defaultMessage: `into the page`,
            })),
      (X = (e, t) =>
        t === `positive`
          ? e.formatMessage({
              id: `learningBlock.magneticFieldDirection.positivePlain`,
              defaultMessage: `positive`,
            })
          : e.formatMessage({
              id: `learningBlock.magneticFieldDirection.negativePlain`,
              defaultMessage: `negative`,
            })),
      (Z = ({ color: e, end: t, label: n, start: r }) => {
        let i = { x: r.x + (t.x - r.x) * 0.62, y: r.y + (t.y - r.y) * 0.62 },
          a = t.x - r.x,
          o = t.y - r.y,
          s = Math.hypot(a, o) || 1,
          c = { x: -o / s, y: a / s },
          l = { x: i.x + c.x * 15, y: i.y + c.y * 15 };
        return (0, x.jsxs)(`g`, {
          children: [
            (0, x.jsx)(_, {
              from: r,
              to: t,
              variant: `roundedArrowAccent`,
              color: e,
              strokeWidth: 4,
              arrowHeadLength: 10,
              arrowHeadHalfWidth: 7,
            }),
            (0, x.jsx)(`text`, {
              x: l.x,
              y: l.y,
              fill: e,
              className: `text-xs font-semibold`,
              textAnchor: `middle`,
              dominantBaseline: `middle`,
              children: n,
            }),
          ],
        });
      }),
      (Q = ({
        bottom: e,
        bottomColor: t = `var(--text-secondary)`,
        top: n,
        x: r,
      }) =>
        (0, x.jsx)(`foreignObject`, {
          x: r - I / 2,
          y: `184`,
          width: I,
          height: L,
          "data-diagram-caption-column": !0,
          children: (0, x.jsxs)(`div`, {
            style: {
              alignItems: `center`,
              display: `flex`,
              flexDirection: `column`,
              gap: 8,
              height: `100%`,
              justifyContent: `flex-start`,
              minWidth: 0,
              textAlign: `center`,
            },
            children: [
              (0, x.jsx)(`div`, {
                className: `text-xs`,
                style: {
                  color: `var(--text-secondary)`,
                  overflowWrap: `anywhere`,
                  width: `100%`,
                },
                children: n,
              }),
              e
                ? (0, x.jsx)(`div`, {
                    className: `text-xs font-semibold`,
                    style: {
                      color: t,
                      overflowWrap: `anywhere`,
                      width: `100%`,
                    },
                    children: e,
                  })
                : null,
            ],
          }),
        })),
      ($ = ({ angle: e, fieldDirection: t, positiveForceAngle: n }) =>
        (0, x.jsxs)(`g`, {
          transform: `translate(104 276)`,
          "data-right-hand-rule": !0,
          children: [
            (0, x.jsxs)(`g`, {
              transform: `rotate(${-e}) scale(.5)`,
              children: [
                (0, x.jsx)(`path`, {
                  d: `M -17 28 C -31 15 -31 -1 -21 -11 L -10 -22 L -10 -54 C -10 -62 1 -62 2 -54 L 4 -29 L 10 -66 C 12 -74 23 -70 21 -62 L 16 -27 L 27 -61 C 30 -69 40 -64 37 -56 L 27 -23 L 39 -47 C 43 -54 52 -48 48 -41 L 32 -10 C 28 -2 25 8 27 20 L 29 34 Z`,
                  fill: F,
                }),
                (0, x.jsx)(`path`, {
                  d: `M -21 -11 L -57 -12 C -67 -13 -70 -2 -61 2 L -29 14`,
                  fill: F,
                }),
                (0, x.jsx)(_, {
                  from: { x: 48, y: -5 },
                  to: { x: 94, y: -5 },
                  variant: `roundedArrowAccent`,
                  color: M,
                  strokeWidth: 6,
                  arrowHeadLength: 18,
                  arrowHeadHalfWidth: 10,
                }),
                (0, x.jsx)(`text`, {
                  x: `91`,
                  y: `-16`,
                  fill: M,
                  className: `text-xs font-semibold`,
                  textAnchor: `middle`,
                  children: `v`,
                }),
              ],
            }),
            (0, x.jsx)(`g`, {
              transform: `rotate(${90 - n})`,
              children: (0, x.jsx)(_, {
                from: { x: 0, y: 5 },
                to: { x: 0, y: -34 },
                variant: `roundedArrowAccent`,
                color: N,
                strokeWidth: 3,
                arrowHeadLength: 9,
                arrowHeadHalfWidth: 5,
              }),
            }),
            (0, x.jsxs)(`g`, {
              transform: `translate(31 25)`,
              children: [
                t === `out-of-page`
                  ? (0, x.jsx)(`circle`, { cx: `0`, cy: `0`, r: `4`, fill: P })
                  : (0, x.jsxs)(x.Fragment, {
                      children: [
                        (0, x.jsx)(_, {
                          from: { x: -4, y: -4 },
                          to: { x: 4, y: 4 },
                          variant: `solidNeutral`,
                          color: P,
                          strokeWidth: 2,
                        }),
                        (0, x.jsx)(_, {
                          from: { x: 4, y: -4 },
                          to: { x: -4, y: 4 },
                          variant: `solidNeutral`,
                          color: P,
                          strokeWidth: 2,
                        }),
                      ],
                    }),
                (0, x.jsx)(`text`, {
                  x: `0`,
                  y: `17`,
                  fill: `var(--text-secondary)`,
                  className: `text-xs font-semibold`,
                  textAnchor: `middle`,
                  children: `B`,
                }),
              ],
            }),
          ],
        })),
      (ee = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = G(e),
          a = J(n);
        return (0, x.jsx)(d, {
          children: (0, x.jsx)(l, {
            children: (0, x.jsx)(t, {
              id: `learningBlock.magneticFieldDirection.stateCaption`,
              defaultMessage: `With {charge} {chargeSign}, {velocity} {angle}°, and {field} {fieldDirection}, {force} points {forceDirection}.`,
              values: {
                velocity: `v`,
                chargeSign: i.chargeSign === `positive` ? `+` : `−`,
                charge: `q`,
                angle: K(n, i.velocityAngleDegrees),
                field: `B`,
                fieldDirection: i.fieldDirection === `out-of-page` ? `•` : `×`,
                force: `Fᵦ`,
                forceDirection: q(i.forceDirection, a),
              },
            }),
          }),
        });
      }),
      (te = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(i),
          s = U(e),
          c = i.formatMessage({
            id: `learningBlock.magneticFieldDirection.intoPage`,
            defaultMessage: `Into the page`,
          }),
          l = i.formatMessage({
            id: `learningBlock.magneticFieldDirection.outOfPage`,
            defaultMessage: `Out of the page`,
          }),
          d = i.formatMessage({
            id: `learningBlock.magneticFieldDirection.positive`,
            defaultMessage: `Positive charge`,
          }),
          f = i.formatMessage({
            id: `learningBlock.magneticFieldDirection.negative`,
            defaultMessage: `Negative charge`,
          }),
          m = Math.max(0, C.indexOf(s.fieldDirection)),
          g = Math.max(0, w.indexOf(s.chargeSign)),
          _ = (e) => {
            n(U(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, x.jsx)(u, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.magneticFieldDirection.controlsDescription`,
            defaultMessage: `Change the velocity direction, magnetic-field direction, or charge sign. The velocity angle is measured counterclockwise from the positive x-axis. The magnetic force is perpendicular to both velocity and magnetic field.`,
          }),
          children: (0, x.jsx)(h, {
            inputs: [
              {
                variable: `\\theta_v`,
                variableFormat: `katex`,
                unit: `°`,
                min: S.min,
                max: S.max,
                step: T,
                value: s.velocityAngleDegrees,
                ...a,
                formatValueForInput: (e) => K(i, e),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.magneticFieldDirection.velocityAngle`,
                  defaultMessage: `Velocity direction angle`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.magneticFieldDirection.velocityAngleValue`,
                    defaultMessage: `{angle} degrees`,
                  },
                  { angle: K(i, s.velocityAngleDegrees) },
                ),
                onChange: (e) => _({ ...s, velocityAngleDegrees: e }),
              },
              {
                variable: `B`,
                variableFormat: `katex`,
                min: 0,
                max: C.length - 1,
                step: 1,
                value: m,
                options: [
                  { value: 0, label: `×`, ariaLabel: c },
                  { value: 1, label: `•`, ariaLabel: l },
                ],
                optionLabelFormat: `text`,
                onChange: (e) =>
                  _({
                    ...s,
                    fieldDirection: C[Math.round(e)] ?? s.fieldDirection,
                  }),
              },
              {
                variable: `q`,
                variableFormat: `katex`,
                min: 0,
                max: w.length - 1,
                step: 1,
                value: g,
                options: [
                  { value: 0, label: `+`, ariaLabel: d },
                  { value: 1, label: `−`, ariaLabel: f },
                ],
                optionLabelFormat: `text`,
                onChange: (e) =>
                  _({ ...s, chargeSign: w[Math.round(e)] ?? s.chargeSign }),
              },
            ],
          }),
        });
      }),
      (ne = ({ values: e, setValues: t, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = (0, b.useRef)(null),
          s = U(e),
          c = G(s),
          l = n === `thumbnail`,
          u = k,
          d = { x: k.x + c.velocity.x * A, y: k.y + c.velocity.y * A },
          f = { x: k.x + c.force.x * A, y: k.y + c.force.y * A },
          p =
            (Math.atan2(-c.positiveForce.y, c.positiveForce.x) * 180) / Math.PI,
          m = J(i),
          h = s.chargeSign === `positive` ? `+` : `−`,
          g = Y(i, s.fieldDirection),
          v = X(i, s.chargeSign),
          y = q(c.forceDirection, m),
          C = q(c.velocityDirection, m),
          w = i.formatMessage(
            {
              id: `learningBlock.magneticFieldDirection.rightHandRule`,
              defaultMessage: `Right hand for {positiveCharge} charge`,
            },
            { positiveCharge: `+` },
          ),
          T = i.formatMessage(
            {
              id: `learningBlock.magneticFieldDirection.dragVelocityVisible`,
              defaultMessage: `Drag {velocity}`,
            },
            { velocity: `v` },
          ),
          E =
            s.fieldDirection === `out-of-page`
              ? i.formatMessage(
                  {
                    id: `learningBlock.magneticFieldDirection.fieldSceneOut`,
                    defaultMessage: `{symbol} {field} out of page`,
                  },
                  { symbol: `•`, field: `B` },
                )
              : i.formatMessage(
                  {
                    id: `learningBlock.magneticFieldDirection.fieldSceneInto`,
                    defaultMessage: `{symbol} {field} into page`,
                  },
                  { symbol: `×`, field: `B` },
                ),
          F = i.formatMessage(
            {
              id: `learningBlock.magneticFieldDirection.visualizationDescription`,
              defaultMessage: `Magnetic force direction diagram. A {chargeSign} charge moves {velocityDirection} at {angle} degrees counterclockwise from the positive x-axis while the magnetic field points {fieldDirection}. The magnetic force points {forceDirection}. Vector lengths are qualitative.`,
            },
            {
              chargeSign: v,
              velocityDirection: C,
              angle: K(i, s.velocityAngleDegrees),
              fieldDirection: g,
              forceDirection: y,
            },
          ),
          I = (e) => {
            let n = a.current;
            if (!n) return;
            let r = n.createSVGPoint();
            ((r.x = e.clientX), (r.y = e.clientY));
            let i = n.getScreenCTM();
            if (!i) return;
            let c = r.matrixTransform(i.inverse()),
              l = B((Math.atan2(k.y - c.y, c.x - k.x) * 180) / Math.PI);
            t(
              { ...s, velocityAngleDegrees: l },
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            );
          },
          L = [
            [40, 32],
            [80, 32],
            [120, 32],
            [280, 32],
            [320, 32],
            [360, 32],
            [40, 64],
            [80, 64],
            [120, 64],
            [280, 64],
            [320, 64],
            [360, 64],
            [40, 144],
            [80, 144],
            [120, 144],
            [280, 144],
            [320, 144],
            [360, 144],
            [40, 176],
            [80, 176],
            [120, 176],
            [280, 176],
            [320, 176],
            [360, 176],
          ],
          R = l ? O : D;
        return (0, x.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, x.jsxs)(`svg`, {
            ref: a,
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${R.width} ${R.height}`,
            role: `img`,
            "aria-label": F,
            className: `h-full w-full max-w-[520px]`,
            children: [
              L.map(([e, t]) =>
                (0, x.jsx)(
                  `g`,
                  {
                    opacity: `0.42`,
                    children:
                      s.fieldDirection === `out-of-page`
                        ? (0, x.jsx)(`circle`, {
                            cx: e,
                            cy: t,
                            r: `3.5`,
                            fill: P,
                          })
                        : (0, x.jsxs)(x.Fragment, {
                            children: [
                              (0, x.jsx)(_, {
                                from: { x: e - 3.5, y: t - 3.5 },
                                to: { x: e + 3.5, y: t + 3.5 },
                                variant: `solidNeutral`,
                                color: P,
                                strokeWidth: 1.8,
                              }),
                              (0, x.jsx)(_, {
                                from: { x: e + 3.5, y: t - 3.5 },
                                to: { x: e - 3.5, y: t + 3.5 },
                                variant: `solidNeutral`,
                                color: P,
                                strokeWidth: 1.8,
                              }),
                            ],
                          }),
                  },
                  `${e}-${t}`,
                ),
              ),
              (0, x.jsx)(Z, { start: u, end: f, color: N, label: `Fᵦ` }),
              (0, x.jsx)(Z, { start: u, end: d, color: M, label: `v` }),
              (0, x.jsx)(`circle`, {
                cx: k.x,
                cy: k.y,
                r: k.radius,
                fill: `var(--text-primary)`,
              }),
              (0, x.jsx)(`text`, {
                x: k.x,
                y: k.y + 1,
                fill: `var(--bg-primary)`,
                className: `text-xs font-semibold`,
                textAnchor: `middle`,
                dominantBaseline: `middle`,
                children: h,
              }),
              l
                ? null
                : (0, x.jsxs)(x.Fragment, {
                    children: [
                      (0, x.jsx)(`circle`, {
                        cx: d.x,
                        cy: d.y,
                        r: j,
                        fill: `transparent`,
                        role: `slider`,
                        tabIndex: 0,
                        "aria-label": i.formatMessage({
                          id: `learningBlock.magneticFieldDirection.dragVelocity`,
                          defaultMessage: `Drag velocity direction`,
                        }),
                        "aria-valuemin": S.min,
                        "aria-valuemax": S.max,
                        "aria-valuenow": s.velocityAngleDegrees,
                        style: { cursor: `grab`, touchAction: `none` },
                        onPointerDown: (e) => {
                          (e.currentTarget.setPointerCapture(e.pointerId),
                            I(e));
                        },
                        onPointerMove: (e) => {
                          e.currentTarget.hasPointerCapture(e.pointerId) &&
                            I(e);
                        },
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: d.x,
                        cy: d.y,
                        r: `7`,
                        fill: M,
                        pointerEvents: `none`,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: d.x,
                        cy: d.y,
                        r: `3`,
                        fill: `var(--bg-primary)`,
                        pointerEvents: `none`,
                      }),
                      (0, x.jsx)(Q, { x: 104, top: T, bottom: w }),
                      (0, x.jsx)($, {
                        angle: s.velocityAngleDegrees,
                        fieldDirection: s.fieldDirection,
                        positiveForceAngle: p,
                      }),
                      (0, x.jsx)(Q, { x: 296, top: E }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
re();
export {
  ee as MagneticFieldDirectionCaption,
  te as MagneticFieldDirectionControls,
  ne as MagneticFieldDirectionVisualization,
};
//# sourceMappingURL=visualization-a8cdc76dd7ce.js.map
