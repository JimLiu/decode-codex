import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { i as m, o as h, r as ee } from "./format-number-input-b026fe0339b2.js";
import { r as g, t as te } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as y,
  i as b,
  n as ne,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as x, t as re } from "./type-f5876f848904.js";
var S,
  C,
  w,
  T,
  E,
  D,
  ie,
  O,
  k,
  ae,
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
  oe,
  $,
  se,
  ce;
function le() {
  return (le = e(() => {
    (l(),
      (S = i()),
      n(),
      ne(),
      g(),
      u(),
      _(),
      o(),
      re(),
      m(),
      (C = a()),
      (w = 9.8),
      (T = x.parameters.initialHeightMeters),
      (E = x.parameters.initialVelocityMetersPerSecond),
      (D = { baseMin: T.min, baseMax: T.max, step: 1 }),
      (ie = { baseMin: E.min, baseMax: E.max, step: 1 }),
      (O = { width: 384, height: 272 }),
      (k = 12),
      (ae = 192),
      (A = 12),
      (j = {
        top: 64,
        groundY: 215,
        rulerX: 72,
        ballX: ae,
        velocityX: 168,
        accelerationX: 216,
        right: 312,
      }),
      (M = 2),
      (N = 32),
      (P = 0.1),
      (F = 48),
      (I = `var(--learning-block-accent)`),
      (L = `var(--orange-500)`),
      (R = (e, t, n) => Math.min(Math.max(e, t), n)),
      (z = (e) => ({
        initialHeightMeters: b(e.initialHeightMeters, T),
        initialVelocityMetersPerSecond: b(e.initialVelocityMetersPerSecond, E),
      })),
      (B = ({ initialHeightMeters: e, initialVelocityMetersPerSecond: t }) =>
        (t + Math.sqrt(t * t + 2 * w * e)) / w),
      (V = (e, t) => {
        let n = B(e),
          r = R(t, 0, n),
          i =
            e.initialHeightMeters +
            e.initialVelocityMetersPerSecond * r -
            0.5 * w * r * r,
          a = e.initialVelocityMetersPerSecond - w * r,
          o = r >= n - 0.001;
        return {
          atGround: o,
          height: o ? 0 : Math.max(0, i),
          impactTime: n,
          time: r,
          velocity: a,
        };
      }),
      (H = (e) => j.groundY - (R(e, 0, 24) / 24) * (j.groundY - j.top)),
      (U = (e) => Math.abs(e) * M),
      (W = (e) => (Math.abs(e) < 0.05 ? 0 : e)),
      (G = (e, t = 1) => h(W(e), { maximumFractionDigits: t })),
      (K = (e, t, n = 1) => {
        let r = W(t);
        return e.formatNumber(r, { maximumFractionDigits: n });
      }),
      (q = (e, t, n) =>
        t
          ? `ground`
          : n < 0.05
            ? `released`
            : Math.abs(e) < 0.35
              ? `top`
              : e > 0
                ? `rising`
                : `falling`),
      (J = (e, t) => {
        switch (e) {
          case `released`:
            return t.formatMessage({
              id: `learningBlock.freeFall.status.released`,
              defaultMessage: `Released`,
            });
          case `rising`:
            return t.formatMessage({
              id: `learningBlock.freeFall.status.rising`,
              defaultMessage: `Rising`,
            });
          case `top`:
            return t.formatMessage({
              id: `learningBlock.freeFall.status.top`,
              defaultMessage: `At the top`,
            });
          case `falling`:
            return t.formatMessage({
              id: `learningBlock.freeFall.status.falling`,
              defaultMessage: `Falling`,
            });
          case `ground`:
            return t.formatMessage({
              id: `learningBlock.freeFall.status.ground`,
              defaultMessage: `Impact`,
            });
        }
      }),
      (Y = ({ anchorY: e, direction: t, length: n }) => {
        let r = R(e, 24, O.height - 24),
          i = t === `up` ? r - 24 : O.height - 24 - r,
          a = R(n, 0, i);
        return t === `up` ? { fromY: r, toY: r - a } : { fromY: r, toY: r + a };
      }),
      (X = ({ color: e, fromY: t, name: n, toY: r, x: i }) =>
        Math.abs(r - t) <= 2 ** -52
          ? null
          : (0, C.jsx)(v, {
              from: { x: i, y: t },
              to: { x: i, y: r },
              variant: `roundedArrowAccent`,
              color: e,
              strokeWidth: 3,
              arrowHeadLength: 6,
              arrowHeadHalfWidth: 6,
              "data-free-fall-vector": n,
            })),
      (Z = ({ children: e, maxWidth: t, ...n }) => {
        let r = (0, S.useRef)(null),
          [i, a] = (0, S.useState)();
        return (
          (0, S.useLayoutEffect)(() => {
            let e = r.current;
            if (!e) return;
            let n = e.getComputedTextLength() > t ? t : void 0;
            a((e) => (e === n ? e : n));
          }, [e, t]),
          (0, C.jsx)(`text`, {
            ...n,
            ref: r,
            lengthAdjust: i ? `spacingAndGlyphs` : void 0,
            textLength: i,
            children: e,
          })
        );
      }),
      (Q = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = z(e),
          a = K(n, i.initialHeightMeters, 0),
          o = K(n, Math.abs(i.initialVelocityMetersPerSecond), 1);
        return (0, C.jsx)(p, {
          children: (0, C.jsx)(d, {
            children:
              i.initialVelocityMetersPerSecond > 0
                ? (0, C.jsx)(t, {
                    id: `learningBlock.freeFall.caption.upward`,
                    defaultMessage: `From {height} m at {speed} m/s upward, it rises then falls.`,
                    values: { height: a, speed: o },
                  })
                : i.initialVelocityMetersPerSecond < 0
                  ? (0, C.jsx)(t, {
                      id: `learningBlock.freeFall.caption.downward`,
                      defaultMessage: `From {height} m at {speed} m/s downward, it falls to impact.`,
                      values: { height: a, speed: o },
                    })
                  : (0, C.jsx)(t, {
                      id: `learningBlock.freeFall.caption.rest`,
                      defaultMessage: `From rest at {height} m, it falls to impact.`,
                      values: { height: a },
                    }),
          }),
        });
      }),
      (oe = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = ee(a),
          { inputSelectorProps: s } = y({
            allowed: T,
            control: D,
            onChange: (t) =>
              i(
                { ...e, initialHeightMeters: t },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.initialHeightMeters,
            valuesVersion: n,
          }),
          { inputSelectorProps: l, safeValue: u } = y({
            allowed: E,
            control: ie,
            onChange: (t) =>
              i(
                { ...e, initialVelocityMetersPerSecond: t },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.initialVelocityMetersPerSecond,
            valuesVersion: n,
          }),
          d = a.formatMessage({
            id: `learningBlock.freeFall.releaseHeightAriaLabel`,
            defaultMessage: `Release height`,
          }),
          p = a.formatMessage({
            id: `learningBlock.freeFall.initialVelocityAriaLabel`,
            defaultMessage: `Starting velocity`,
          }),
          m = a.formatMessage({
            id: `learningBlock.freeFall.releaseHeightLabel`,
            defaultMessage: `Release height`,
          }),
          h = a.formatMessage({
            id: `learningBlock.freeFall.startingVelocityLabel`,
            defaultMessage: `Starting velocity`,
          }),
          g =
            u > 0
              ? a.formatMessage(
                  {
                    id: `learningBlock.freeFall.initialVelocityUpwardAriaValue`,
                    defaultMessage: `{speedCount, plural, one {{speed} meter per second} other {{speed} meters per second}} upward`,
                  },
                  { speedCount: G(u, 1), speed: K(a, u, 1) },
                )
              : u < 0
                ? a.formatMessage(
                    {
                      id: `learningBlock.freeFall.initialVelocityDownwardAriaValue`,
                      defaultMessage: `{speedCount, plural, one {{speed} meter per second} other {{speed} meters per second}} downward`,
                    },
                    {
                      speedCount: G(Math.abs(u), 1),
                      speed: K(a, Math.abs(u), 1),
                    },
                  )
                : a.formatMessage({
                    id: `learningBlock.freeFall.initialVelocityRestAriaValue`,
                    defaultMessage: `At rest`,
                  });
        return (0, C.jsx)(f, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.freeFall.controlsDescription`,
            defaultMessage: `Use the release height and initial velocity sliders to set the launch, then use the playback control to play or pause the motion. Positive initial velocity is upward and negative initial velocity is downward.`,
          }),
          children: (0, C.jsx)(te, {
            inputs: [
              {
                variable: m,
                variableFormat: `text`,
                unit: `m`,
                ...s,
                ariaLabel: d,
                ...o,
              },
              {
                variable: h,
                variableFormat: `text`,
                unit: `m/s`,
                ...l,
                ariaLabel: p,
                ariaValueText: g,
                ...o,
              },
            ],
          }),
        });
      }),
      ($ = ({ compact: e = !1, values: t, time: n }) => {
        let i = r(),
          a = V(t, n),
          o = q(a.velocity, a.atGround, a.time),
          s = J(o, i),
          c = H(a.height) - k,
          l = H(t.initialHeightMeters) - k,
          u = [0, 6, 12, 18, 24],
          d = Math.abs(a.velocity),
          f = U(a.velocity),
          p = f > 2 ** -52,
          m = Y({
            anchorY: c,
            direction: a.velocity > 0 ? `up` : `down`,
            length: f,
          }),
          h = Y({ anchorY: c, direction: `down`, length: N }),
          ee = i.formatMessage(
            {
              id: `learningBlock.freeFall.velocityLabel`,
              defaultMessage: `Velocity {speed} m/s`,
            },
            { speed: K(i, d, 1) },
          ),
          g = i.formatMessage({
            id: `learningBlock.freeFall.accelerationLabel`,
            defaultMessage: `Acceleration`,
          }),
          te = i.formatMessage(
            {
              id: `learningBlock.freeFall.visualizationDescription`,
              defaultMessage: `Free-fall motion at {timeCount, plural, one {{time} second} other {{time} seconds}}. The object was released {initialHeightMetersCount, plural, one {{initialHeightMeters} meter} other {{initialHeightMeters} meters}} above the ground with an initial vertical velocity of {initialVelocityMetersPerSecondCount, plural, one {{initialVelocityMetersPerSecond} meter per second} other {{initialVelocityMetersPerSecond} meters per second}}, where positive is upward. It is now {heightCount, plural, one {{height} meter} other {{height} meters}} above the ground with a velocity magnitude of {speedCount, plural, one {{speed} meter per second} other {{speed} meters per second}}. Its acceleration is 9.8 meters per second squared downward, its status is {status}, and air resistance is ignored.`,
            },
            {
              timeCount: G(a.time, 1),
              initialHeightMetersCount: G(t.initialHeightMeters, 0),
              initialVelocityMetersPerSecondCount: G(
                t.initialVelocityMetersPerSecond,
                0,
              ),
              heightCount: G(a.height, 1),
              speedCount: G(d, 1),
              time: K(i, a.time, 1),
              initialHeightMeters: K(i, t.initialHeightMeters, 0),
              initialVelocityMetersPerSecond: K(
                i,
                t.initialVelocityMetersPerSecond,
                0,
              ),
              height: K(i, a.height, 1),
              speed: K(i, d, 1),
              status: s,
            },
          ),
          _ = l - 8,
          y = i.formatMessage({
            id: `learningBlock.freeFall.startLabel`,
            defaultMessage: `Start`,
          });
        return (0, C.jsxs)(`svg`, {
          viewBox: `0 0 ${O.width} ${O.height}`,
          className: `h-full w-full`,
          role: `img`,
          "aria-label": te,
          children: [
            e
              ? null
              : (0, C.jsxs)(C.Fragment, {
                  children: [
                    (0, C.jsx)(Z, {
                      "data-free-fall-label": `velocity`,
                      x: 184,
                      y: F,
                      maxWidth: 112,
                      textAnchor: `end`,
                      dominantBaseline: `middle`,
                      fill: I,
                      className: `text-xs font-semibold`,
                      children: ee,
                    }),
                    (0, C.jsx)(Z, {
                      "data-free-fall-label": `acceleration`,
                      x: 200,
                      y: F,
                      maxWidth: 112,
                      textAnchor: `start`,
                      dominantBaseline: `middle`,
                      fill: L,
                      className: `text-xs font-semibold`,
                      children: g,
                    }),
                  ],
                }),
            u.map((t) => {
              let n = H(t);
              return (0, C.jsxs)(
                `g`,
                {
                  children: [
                    (0, C.jsx)(v, {
                      from: { x: j.rulerX, y: n },
                      to: { x: j.right, y: n },
                      variant: t === 0 ? `solidNeutral` : `guideDashed`,
                      color:
                        t === 0
                          ? `var(--text-secondary)`
                          : `var(--text-primary)`,
                      opacity: t === 0 ? 0.55 : 0.14,
                    }),
                    (0, C.jsx)(v, {
                      from: { x: j.rulerX - 5, y: n },
                      to: { x: j.rulerX, y: n },
                      variant: `solidNeutral`,
                      color: `var(--text-secondary)`,
                    }),
                    e
                      ? null
                      : (0, C.jsx)(Z, {
                          "data-free-fall-label": `height-tick`,
                          x: j.rulerX - 8,
                          y: n,
                          maxWidth: 36,
                          textAnchor: `end`,
                          dominantBaseline: `middle`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          children: `${K(i, t, 0)} m`,
                        }),
                  ],
                },
                t,
              );
            }),
            (0, C.jsx)(v, {
              "data-free-fall-element": `ground`,
              from: { x: j.rulerX, y: j.groundY },
              to: { x: j.right, y: j.groundY },
              variant: `solidAccent`,
              color: `var(--text-primary)`,
              strokeWidth: 3,
            }),
            (0, C.jsx)(v, {
              "data-free-fall-element": `start-guide`,
              from: { x: j.rulerX, y: l },
              to: { x: j.velocityX - A, y: l },
              variant: `guideDashed`,
              color: `var(--text-secondary)`,
              opacity: 0.72,
            }),
            e
              ? null
              : (0, C.jsx)(Z, {
                  "data-free-fall-label": `start`,
                  x: j.rulerX + 8,
                  y: _,
                  maxWidth: 80,
                  fill: `var(--text-secondary)`,
                  className: `text-xs`,
                  dominantBaseline: `middle`,
                  children: y,
                }),
            (0, C.jsx)(`circle`, {
              "data-free-fall-element": `object`,
              cx: j.ballX,
              cy: c,
              r: k,
              fill: `var(--learning-block-accent)`,
            }),
            p
              ? (0, C.jsx)(X, {
                  name: `velocity`,
                  x: j.velocityX,
                  fromY: m.fromY,
                  toY: m.toY,
                  color: I,
                })
              : (0, C.jsx)(`circle`, {
                  "data-free-fall-vector": `velocity-zero`,
                  cx: j.velocityX,
                  cy: c,
                  r: 4,
                  fill: I,
                }),
            (0, C.jsx)(X, {
              name: `acceleration`,
              x: j.accelerationX,
              fromY: h.fromY,
              toY: h.toY,
              color: L,
            }),
          ],
        });
      }),
      (se = ({ values: e }) => {
        let t = r(),
          n = B(e),
          i = Math.ceil(n / P) * P,
          a = t.formatMessage({
            id: `learningBlock.freeFall.timelineLabel`,
            defaultMessage: `Free-fall animation controls`,
          });
        return (0, C.jsx)(s, {
          durationSeconds: i,
          timeStepSeconds: P,
          endPauseSeconds: 0.8,
          ariaLabel: a,
          children: ({ time: t }) => (0, C.jsx)($, { values: e, time: t }),
        });
      }),
      (ce = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = z(e);
        return t === `thumbnail`
          ? (0, C.jsx)(`div`, {
              className: `h-full w-full`,
              children: (0, C.jsx)($, { compact: !0, values: n, time: 0 }),
            })
          : (0, C.jsx)(`div`, {
              className: `h-full w-full`,
              children: (0, C.jsx)(
                se,
                { values: n },
                `${n.initialHeightMeters}-${n.initialVelocityMetersPerSecond}`,
              ),
            });
      }));
  }))();
}
le();
export {
  Q as FreeFallCaption,
  oe as FreeFallControls,
  ce as FreeFallVisualization,
};
//# sourceMappingURL=visualization-c7b82882c29d.js.map
