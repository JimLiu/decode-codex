import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { i as p, r as m, t as h } from "./format-number-input-b026fe0339b2.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ee, t as te } from "./type-fff8bf6df8e9.js";
var w,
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
  ne,
  Q,
  re,
  ie,
  $,
  ae,
  oe,
  se,
  ce,
  le,
  ue;
function de() {
  return (de = e(() => {
    (c(),
      n(),
      S(),
      g(),
      l(),
      v(),
      a(),
      te(),
      p(),
      (w = i()),
      (T = ee.parameters.lengthMeters),
      (E = ee.parameters.startingAngleDegrees),
      (D = { baseMin: T.min, baseMax: T.max, step: 0.1 }),
      (O = { baseMin: E.min, baseMax: E.max, step: 5 }),
      (k = 9.81),
      (A = 480),
      (j = { width: 400, height: 256 }),
      (M = { x: j.width / 2, y: 32 }),
      (N = 5),
      (P = 12),
      (F = 36),
      (I = 64),
      (L = 56),
      (R = M.y - 16),
      (z = 160),
      (B = Math.sqrt(2 * k * T.max * (1 - Math.cos((E.max * Math.PI) / 180)))),
      (V = {
        accent: `var(--learning-block-accent)`,
        velocity: `var(--icon-accent)`,
        primary: `var(--text-primary)`,
        secondary: `var(--text-secondary)`,
        guide: `var(--border-heavy)`,
        subtle: `var(--border-subtle)`,
      }),
      (H = (e, t, n) => Math.min(Math.max(e, t), n)),
      (U = (e) => ({
        lengthMeters: x(e.lengthMeters, T),
        startingAngleDegrees: x(e.startingAngleDegrees, E),
      })),
      (W = (e) => (e * Math.PI) / 180),
      (G = (e) => (e * 180) / Math.PI),
      (K = (e, t, n = 1) =>
        h(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (q = (e) => 2 * Math.PI * Math.sqrt(e / k)),
      (J = (e, t = 0) => {
        let n = W(Math.abs(t));
        return q(e) * (1 + n ** 2 / 16 + (11 * n ** 4) / 3072);
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = U(e),
          a = J(i.lengthMeters, i.startingAngleDegrees);
        return (0, w.jsx)(f, {
          children: (0, w.jsx)(u, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.simplePendulum.stateCaption`,
              defaultMessage: `At {startingAngleDegrees}° and {lengthMeters} m, the period is about {period} s.`,
              values: {
                lengthMeters: K(n, i.lengthMeters, 1),
                startingAngleDegrees: K(n, i.startingAngleDegrees, 0),
                period: K(n, a, 2),
              },
            }),
          }),
        });
      }),
      (X = (e, t) => -(k / t) * Math.sin(e)),
      (Z = (e, t, n, r) => {
        let i = t,
          a = X(e, r),
          o = t + (a * n) / 2,
          s = X(e + (i * n) / 2, r),
          c = t + (s * n) / 2,
          l = X(e + (o * n) / 2, r),
          u = t + l * n,
          d = X(e + c * n, r);
        return {
          angle: e + (n / 6) * (i + 2 * o + 2 * c + u),
          angularVelocity: t + (n / 6) * (a + 2 * s + 2 * l + d),
        };
      }),
      (ne = (e) => {
        let t = U(e),
          n = J(t.lengthMeters, t.startingAngleDegrees),
          r = n / A,
          i = [],
          a = W(t.startingAngleDegrees),
          o = 0;
        for (let e = 0; e <= A; e += 1) {
          i.push({
            angle: a,
            angularVelocity: o,
            speed: Math.abs(t.lengthMeters * o),
          });
          let e = Z(a, o, r, t.lengthMeters);
          ((a = e.angle), (o = e.angularVelocity));
        }
        return { duration: n, states: i, values: t };
      }),
      (Q = (e, t) => {
        let n =
            (e.duration <= 0 ? 0 : H(t, 0, e.duration) / e.duration) *
            (e.states.length - 1),
          r = Math.floor(n),
          i = Math.min(r + 1, e.states.length - 1),
          a = n - r,
          o = e.states[r] ?? e.states[0],
          s = e.states[i] ?? o,
          c = o.angle + (s.angle - o.angle) * a,
          l = o.angularVelocity + (s.angularVelocity - o.angularVelocity) * a;
        return {
          angle: c,
          angularVelocity: l,
          speed: Math.abs(e.values.lengthMeters * l),
        };
      }),
      (re = (e) => (H(e, T.min, T.max) / T.max) * z),
      (ie = (e) => H(e / B, 0, 1) * I),
      ($ = (e, t) => ({ x: M.x + e * Math.sin(t), y: M.y + e * Math.cos(t) })),
      (ae = ({ radius: e, startAngle: t, endAngle: n, samples: r = F }) =>
        Array.from({ length: r + 1 }, (i, a) => {
          let o = a / r,
            s = t + (n - t) * o;
          return $(e, s);
        })),
      (oe = (e, t) =>
        t ? `turningPoint` : e > 0 ? `movingRight` : `movingLeft`),
      (se = (e, t) => {
        switch (t) {
          case `turningPoint`:
            return e.formatMessage({
              id: `learningBlock.simplePendulum.turningPointLabel`,
              defaultMessage: `Turning point`,
            });
          case `movingRight`:
            return e.formatMessage({
              id: `learningBlock.simplePendulum.movingRightLabel`,
              defaultMessage: `Moving right`,
            });
          case `movingLeft`:
            return e.formatMessage({
              id: `learningBlock.simplePendulum.movingLeftLabel`,
              defaultMessage: `Moving left`,
            });
        }
      }),
      (ce = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = m(a),
          { inputSelectorProps: c, safeValue: l } = b({
            allowed: T,
            control: D,
            onChange: (e) =>
              i(
                (t) => ({ ...t, lengthMeters: e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.lengthMeters,
            valuesVersion: n,
          }),
          { inputSelectorProps: u, safeValue: f } = b({
            allowed: E,
            control: O,
            onChange: (e) =>
              i(
                (t) => ({ ...t, startingAngleDegrees: e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.startingAngleDegrees,
            valuesVersion: n,
          }),
          p = a.formatMessage({
            id: `learningBlock.simplePendulum.lengthLabel`,
            defaultMessage: `Length`,
          }),
          h = a.formatMessage({
            id: `learningBlock.simplePendulum.releaseAngleLabel`,
            defaultMessage: `Release angle`,
          });
        return (0, w.jsx)(d, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.simplePendulum.controlsDescription`,
            defaultMessage: `Use the sliders to adjust pendulum length and release angle.`,
          }),
          children: (0, w.jsx)(_, {
            inputs: [
              {
                variable: p,
                unit: `m`,
                ...c,
                displayValue: l,
                ...o,
                formatValueForInput: (e) => K(a, e, 1),
              },
              {
                variable: h,
                unit: `°`,
                ...u,
                displayValue: f,
                ...o,
                formatValueForInput: (e) => K(a, e, 0),
              },
            ],
          }),
        });
      }),
      (le = ({
        cycle: e,
        time: t,
        showLabels: n,
        ariaLabel: r,
        equilibriumLabel: i,
      }) => {
        let a = Q(e, t),
          o = re(e.values.lengthMeters),
          s = M.y + o + P + 20,
          c = W(e.values.startingAngleDegrees),
          l = $(o, a.angle),
          u = $(o, c),
          d = $(o, -c),
          f = H(a.speed / B, 0, 1),
          p = a.angularVelocity >= 0 ? 1 : -1,
          m = { x: p * Math.cos(a.angle), y: p * -Math.sin(a.angle) },
          h = { x: l.x + m.x * P, y: l.y + m.y * P },
          g = ie(a.speed),
          _ = { x: h.x + m.x * g, y: h.y + m.y * g },
          v = { x: -m.y, y: m.x },
          b = {
            x: h.x + m.x * (g / 2) + v.x * 12,
            y: h.y + m.y * (g / 2) + v.y * 12,
          },
          x = f < 0.01,
          S = ae({ radius: o, startAngle: -c, endAngle: c });
        return (0, w.jsxs)(`svg`, {
          role: `img`,
          "aria-label": r,
          viewBox: `0 0 ${j.width} ${j.height}`,
          className: `h-full w-full`,
          "data-pendulum-time": t.toFixed(3),
          "data-pendulum-speed": a.speed.toFixed(3),
          children: [
            (0, w.jsx)(`g`, {
              "data-pendulum-element": `swing-path`,
              children: S.slice(1).map((e, t) =>
                (0, w.jsx)(
                  y,
                  {
                    from: S[t],
                    to: e,
                    variant: `solidNeutral`,
                    color: V.subtle,
                    strokeWidth: 2,
                  },
                  t,
                ),
              ),
            }),
            (0, w.jsx)(`circle`, {
              "data-pendulum-element": `left-endpoint`,
              cx: d.x,
              cy: d.y,
              r: `3`,
              fill: V.guide,
              opacity: `0.5`,
            }),
            (0, w.jsx)(`circle`, {
              "data-pendulum-element": `right-endpoint`,
              cx: u.x,
              cy: u.y,
              r: `3`,
              fill: V.guide,
              opacity: `0.5`,
            }),
            (0, w.jsx)(y, {
              "data-pendulum-element": `equilibrium-guide`,
              from: { x: M.x, y: M.y + 8 },
              to: { x: M.x, y: s - 16 },
              variant: `guideDashed`,
              color: V.guide,
              strokeWidth: 1.2,
              opacity: 0.55,
            }),
            (0, w.jsx)(y, {
              "data-pendulum-element": `right-release-guide`,
              from: M,
              to: u,
              variant: `guideDashed`,
              color: V.guide,
              strokeWidth: 1.2,
              dashArray: `5 5`,
              opacity: 0.6,
            }),
            (0, w.jsx)(y, {
              "data-pendulum-element": `left-release-guide`,
              from: M,
              to: d,
              variant: `guideDashed`,
              color: V.guide,
              strokeWidth: 1.2,
              dashArray: `5 5`,
              opacity: 0.6,
            }),
            (0, w.jsx)(y, {
              "data-pendulum-element": `support`,
              from: { x: M.x - L, y: R },
              to: { x: M.x + L, y: R },
              variant: `solidNeutral`,
              color: V.guide,
              strokeWidth: 4,
            }),
            (0, w.jsx)(y, {
              "data-pendulum-element": `hanger`,
              from: { x: M.x, y: R },
              to: { x: M.x, y: M.y - N + 1 },
              variant: `solidNeutral`,
              color: V.guide,
              strokeWidth: 2,
            }),
            (0, w.jsx)(y, {
              "data-pendulum-element": `string`,
              from: M,
              to: l,
              variant: `solidNeutral`,
              color: V.primary,
              strokeWidth: 2.2,
            }),
            (0, w.jsx)(`circle`, { cx: M.x, cy: M.y, r: N, fill: V.primary }),
            x
              ? null
              : (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(y, {
                      from: h,
                      to: _,
                      variant: `roundedArrowAccent`,
                      strokeWidth: 2.7,
                      color: V.velocity,
                      arrowHeadLength: g * 0.28,
                      arrowHeadHalfWidth: g * 0.12,
                      className: `pendulum-velocity-arrow`,
                    }),
                    n
                      ? (0, w.jsx)(`text`, {
                          x: b.x,
                          y: b.y,
                          textAnchor: `middle`,
                          dominantBaseline: `middle`,
                          fill: V.velocity,
                          className: `text-xs`,
                          "aria-hidden": `true`,
                          children: `v`,
                        })
                      : null,
                  ],
                }),
            (0, w.jsx)(`circle`, {
              "data-pendulum-element": `bob`,
              cx: l.x,
              cy: l.y,
              r: P,
              fill: V.accent,
            }),
            n
              ? (0, w.jsx)(`foreignObject`, {
                  "data-pendulum-element": `equilibrium-label`,
                  x: M.x - 140,
                  y: s - 7,
                  width: `280`,
                  height: `32`,
                  overflow: `visible`,
                  children: (0, w.jsx)(`div`, {
                    dir: `auto`,
                    className: `flex h-full w-full items-start justify-center overflow-visible text-center text-xs break-words whitespace-normal`,
                    style: {
                      color: V.secondary,
                      textShadow: `-1px -1px 0 var(--bg-primary), 1px -1px 0 var(--bg-primary), -1px 1px 0 var(--bg-primary), 1px 1px 0 var(--bg-primary)`,
                    },
                    children: i,
                  }),
                })
              : null,
          ],
        });
      }),
      (ue = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { safeValue: i } = C({
            allowed: T,
            control: D,
            value: e.lengthMeters,
          }),
          { safeValue: a } = C({
            allowed: E,
            control: O,
            value: e.startingAngleDegrees,
          }),
          s = { lengthMeters: i, startingAngleDegrees: a },
          c = ne(s),
          l = t === `thumbnail`,
          u = n.formatMessage({
            id: `learningBlock.simplePendulum.animationControlsAriaLabel`,
            defaultMessage: `Simple pendulum animation controls`,
          }),
          d = n.formatMessage({
            id: `learningBlock.simplePendulum.equilibriumLabel`,
            defaultMessage: `Equilibrium`,
          }),
          f = (e, t) => {
            let r = Q(c, e),
              i = r.speed / B < 0.01,
              a = se(n, oe(r.angularVelocity, i)),
              o = n.formatMessage(
                {
                  id: `learningBlock.simplePendulum.visualizationAriaLabel`,
                  defaultMessage: `Ideal simple pendulum. Length {lengthMeters} meters, release angle {startingAngleDegreesCount, plural, one {{startingAngleDegrees} degree} other {{startingAngleDegrees} degrees}}, approximate period {period} seconds. The bob is at {currentAngleCount, plural, one {{currentAngle} degree} other {{currentAngle} degrees}}. Motion: {motion}. Speed: {speed} meters per second. The velocity arrow is tangent to the swing path.`,
                },
                {
                  lengthMeters: K(n, c.values.lengthMeters, 1),
                  startingAngleDegreesCount: Number(
                    c.values.startingAngleDegrees.toFixed(0),
                  ),
                  startingAngleDegrees: K(n, c.values.startingAngleDegrees, 0),
                  period: K(n, c.duration, 2),
                  currentAngleCount: Number(G(r.angle).toFixed(0)),
                  currentAngle: K(n, G(r.angle), 0),
                  motion: a,
                  speed: K(n, r.speed, 2),
                },
              );
            return (0, w.jsx)(le, {
              cycle: c,
              time: e,
              showLabels: t,
              ariaLabel: o,
              equilibriumLabel: d,
            });
          };
        return l
          ? (0, w.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-6`,
              children: f(c.duration * 0.22, !1),
            })
          : (0, w.jsx)(`div`, {
              className: `h-full w-full p-6`,
              children: (0, w.jsx)(
                o,
                {
                  durationSeconds: c.duration,
                  timeStepSeconds: c.duration / 240,
                  endPauseSeconds: 0.2,
                  ariaLabel: u,
                  children: ({ time: e }) =>
                    (0, w.jsx)(`div`, {
                      className: `h-full w-full px-6 pb-12`,
                      children: f(e, !0),
                    }),
                },
                `${s.lengthMeters}-${s.startingAngleDegrees}`,
              ),
            });
      }));
  }))();
}
de();
export {
  Y as SimplePendulumCaption,
  ce as SimplePendulumControls,
  ue as SimplePendulumVisualization,
};
//# sourceMappingURL=visualization-bf120d93a183.js.map
