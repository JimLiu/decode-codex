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
import {
  i as p,
  o as m,
  r as h,
  t as g,
} from "./format-number-input-b026fe0339b2.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { i as y, r as b } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ee, t as te } from "./learning-block-path-6cee608f096f.js";
import { n as ne, r as re, t as T } from "./button-a9047f567576.js";
import { n as E, t as ie } from "./type-a880aebad1b1.js";
var D,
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
  ae,
  oe,
  se,
  ce,
  le;
function ue() {
  return (ue = e(() => {
    (c(),
      n(),
      C(),
      l(),
      _(),
      re(),
      ee(),
      y(),
      a(),
      ie(),
      p(),
      (D = i()),
      (O = E.parameters.massKilograms),
      (k = E.parameters.springConstantNewtonsPerMeter),
      (A = E.parameters.amplitudeMeters),
      (j = { baseMin: 0.5, baseMax: 5, step: 0.5 }),
      (M = { baseMin: 10, baseMax: 100, step: 5 }),
      (N = { baseMin: 0.05, baseMax: 0.5, step: 0.05 }),
      (P = { width: 400, height: 272 }),
      (F = { anchorX: 48, equilibriumX: 232, trackY: 168, blockCenterY: 144 }),
      (I = Math.PI * 2),
      (L = 0.05),
      (R = 1e-6),
      (z = 76),
      (B = 104),
      (V = 112),
      (H = 120),
      (U = 12),
      (W = 13),
      (G = `var(--learning-block-color-primary)`),
      (K = `var(--learning-block-color-companion)`),
      (q = (e) =>
        e === `equilibrium` || e === `turning-point` ? e : `oscillating`),
      (J = (e) => ({
        massKilograms: S(e.massKilograms, O),
        springConstantNewtonsPerMeter: S(e.springConstantNewtonsPerMeter, k),
        amplitudeMeters: S(e.amplitudeMeters, A),
        motionMode: q(e.motionMode),
      })),
      (Y = (e, t) => {
        let n = J(e),
          r = Math.sqrt(n.springConstantNewtonsPerMeter / n.massKilograms),
          i = I / r,
          a = n.amplitudeMeters * Math.cos(t),
          o = -n.amplitudeMeters * r * Math.sin(t),
          s = -n.springConstantNewtonsPerMeter * a;
        return {
          ...n,
          angularFrequency: r,
          period: i,
          displacement: a,
          velocity: o,
          force: s,
          maximumSpeed: n.amplitudeMeters * r,
          maximumForce: n.springConstantNewtonsPerMeter * n.amplitudeMeters,
        };
      }),
      (X = ({ amplitudeMeters: e, force: t, velocity: n }) => {
        let r = A.max * Math.sqrt(k.max / O.min),
          i = k.max * A.max;
        return {
          travelRadius: (e / A.max) * V,
          forceLength: (Math.abs(t) / i) * H,
          velocityLength: (Math.abs(n) / r) * H,
        };
      }),
      (Z = (e) => {
        let t = (S(e, k) - k.min) / (k.max - k.min);
        return {
          activeCoilCount: Math.round(U - t * 6),
          coilRadius: W - t * 7,
        };
      }),
      (Q = (e, t, n = 2) =>
        g(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      ($ = ({ endX: e, activeCoilCount: t, coilRadius: n }) => {
        let r = F.anchorX,
          i = F.blockCenterY,
          a = r + 12,
          o = Math.max(a + 20, e - 12),
          s = t * 8,
          c = [
            { x: r, y: i },
            { x: a, y: i },
          ];
        for (let e = 1; e <= s; e += 1) {
          let r = e / s,
            l = a + (o - a) * r,
            u = i + Math.sin(r * t * I) * n;
          c.push({ x: l, y: u });
        }
        return (c.push({ x: e, y: i }), c);
      }),
      (ae = ({ displacementRatio: e }) =>
        Math.abs(1 - Math.abs(e)) <= R
          ? `turningPoint`
          : Math.abs(e) <= R
            ? `equilibrium`
            : `moving`),
      (oe = (e, t) => {
        switch (t) {
          case `turningPoint`:
            return e.formatMessage({
              id: `learningBlock.massSpringShm.state.turningPoint`,
              defaultMessage: `At a turning point: speed is zero`,
            });
          case `equilibrium`:
            return e.formatMessage({
              id: `learningBlock.massSpringShm.state.equilibrium`,
              defaultMessage: `At equilibrium: speed is maximum`,
            });
          case `moving`:
            return null;
        }
      }),
      (se = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = Y(e, 0);
        return (0, D.jsx)(f, {
          children: (0, D.jsx)(u, {
            children: (0, D.jsx)(t, {
              id: `learningBlock.massSpringShm.caption`,
              defaultMessage: `With m = {massKilograms} kg and k = {springConstantNewtonsPerMeter} N/m, the oscillator's period is {period} s; A = {amplitudeMeters} m sets its turning points.`,
              values: {
                massKilograms: Q(n, i.massKilograms),
                springConstantNewtonsPerMeter: Q(
                  n,
                  i.springConstantNewtonsPerMeter,
                ),
                period: Q(n, i.period),
                amplitudeMeters: Q(n, i.amplitudeMeters),
              },
            }),
          }),
        });
      }),
      (ce = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = h(a),
          c = x({
            allowed: O,
            control: j,
            onChange: (e) =>
              i(
                (t) => ({ ...t, massKilograms: e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.massKilograms,
            valuesVersion: n,
          }),
          l = x({
            allowed: k,
            control: M,
            onChange: (e) =>
              i(
                (t) => ({ ...t, springConstantNewtonsPerMeter: e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.springConstantNewtonsPerMeter,
            valuesVersion: n,
          }),
          u = x({
            allowed: A,
            control: N,
            onChange: (e) =>
              i(
                (t) => ({ ...t, amplitudeMeters: e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.amplitudeMeters,
            valuesVersion: n,
          }),
          f = q(e.motionMode);
        return (0, D.jsxs)(d, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.massSpringShm.controlsDescription`,
            defaultMessage: `The sliders adjust mass m, spring stiffness k, and amplitude A.`,
          }),
          children: [
            (0, D.jsx)(v, {
              inputs: [
                {
                  variable: `m`,
                  unit: `kg`,
                  displayValue: c.safeValue,
                  ...c.inputSelectorProps,
                  ...o,
                },
                {
                  variable: `k`,
                  unit: `N/m`,
                  displayValue: l.safeValue,
                  ...l.inputSelectorProps,
                  ...o,
                },
                {
                  variable: `A`,
                  unit: `m`,
                  displayValue: u.safeValue,
                  ...u.inputSelectorProps,
                  ...o,
                },
              ],
            }),
            (0, D.jsxs)(ne, {
              columns: 2,
              children: [
                (0, D.jsx)(T, {
                  "aria-pressed": f === `oscillating`,
                  onClick: () =>
                    i(
                      (e) => ({ ...J(e), motionMode: `oscillating` }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  children: (0, D.jsx)(t, {
                    id: `learningBlock.massSpringShm.oscillateButton`,
                    defaultMessage: `Oscillate`,
                  }),
                }),
                (0, D.jsx)(T, {
                  "aria-pressed": f === `equilibrium`,
                  onClick: () =>
                    i(
                      (e) => ({ ...J(e), motionMode: `equilibrium` }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  children: (0, D.jsx)(t, {
                    id: `learningBlock.massSpringShm.showEquilibriumButton`,
                    defaultMessage: `Equilibrium`,
                  }),
                }),
                (0, D.jsx)(T, {
                  "aria-pressed": f === `turning-point`,
                  onClick: () =>
                    i(
                      (e) => ({ ...J(e), motionMode: `turning-point` }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  children: (0, D.jsx)(t, {
                    id: `learningBlock.massSpringShm.showTurningPointButton`,
                    defaultMessage: `Turning point`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (le = ({ values: e, presentationMode: t }) => {
        "use no forget";
        let n = r(),
          i = t === `thumbnail`,
          { safeValue: a } = w({
            allowed: O,
            control: j,
            value: e.massKilograms,
          }),
          { safeValue: s } = w({
            allowed: k,
            control: M,
            value: e.springConstantNewtonsPerMeter,
          }),
          { safeValue: c } = w({
            allowed: A,
            control: N,
            value: e.amplitudeMeters,
          }),
          l = {
            massKilograms: a,
            springConstantNewtonsPerMeter: s,
            amplitudeMeters: c,
            motionMode: q(e.motionMode),
          },
          u = Math.sqrt(l.springConstantNewtonsPerMeter / l.massKilograms),
          d = (e) => {
            let t = Y(l, e),
              r = t.displacement / t.amplitudeMeters,
              { travelRadius: a, forceLength: o, velocityLength: s } = X(t),
              c = ae({ displacementRatio: r }),
              u = oe(n, c),
              { activeCoilCount: d, coilRadius: f } = Z(
                t.springConstantNewtonsPerMeter,
              ),
              p = F.equilibriumX + r * a,
              h = p - 28,
              g = F.blockCenterY - 22,
              _ = $({ endX: h, activeCoilCount: d, coilRadius: f }),
              v = F.equilibriumX - a,
              y = F.equilibriumX + a,
              x = Math.sign(t.force),
              S = Math.sign(t.velocity),
              C = n.formatMessage(
                {
                  id: `learningBlock.massSpringShm.visualizationDescription`,
                  defaultMessage: `Horizontal mass-spring oscillator. Spring stiffness is {springConstantCount, plural, one {{springConstant} newton per meter} other {{springConstant} newtons per meter}}, drawn with {activeCoilCount, plural, one {# active coil} other {# active coils}}; larger stiffness uses fewer, tighter coils. Displacement is {displacementCount, plural, one {{displacement} meter} other {{displacement} meters}}, velocity is {velocityCount, plural, one {{velocity} meter per second} other {{velocity} meters per second}}, restoring force is {forceCount, plural, one {{force} newton} other {{force} newtons}}, and period is {periodCount, plural, one {{period} second} other {{period} seconds}}. {state}`,
                },
                {
                  springConstantCount: m(t.springConstantNewtonsPerMeter, {
                    maximumFractionDigits: 1,
                  }),
                  displacementCount: m(t.displacement, {
                    maximumFractionDigits: 2,
                  }),
                  velocityCount: m(t.velocity, { maximumFractionDigits: 2 }),
                  forceCount: m(t.force, { maximumFractionDigits: 2 }),
                  periodCount: m(t.period, { maximumFractionDigits: 2 }),
                  springConstant: Q(n, t.springConstantNewtonsPerMeter, 1),
                  activeCoilCount: d,
                  displacement: Q(n, t.displacement, 2),
                  velocity: Q(n, t.velocity, 2),
                  force: Q(n, t.force, 2),
                  period: Q(n, t.period, 2),
                  state:
                    u ??
                    n.formatMessage({
                      id: `learningBlock.massSpringShm.state.movingAccessible`,
                      defaultMessage: `The mass is moving between equilibrium and a turning point.`,
                    }),
                },
              );
            return (0, D.jsx)(`div`, {
              className: `flex h-full w-full flex-col items-center justify-center gap-3 p-6`,
              children: (0, D.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${P.width} ${P.height}`,
                role: `img`,
                "aria-label": C,
                className: `min-h-0 w-full max-w-[520px] flex-1`,
                "data-mass-spring-state": c,
                children: [
                  i
                    ? null
                    : (0, D.jsxs)(D.Fragment, {
                        children: [
                          (0, D.jsx)(`text`, {
                            x: v,
                            y: `192`,
                            fill: `var(--text-secondary)`,
                            className: `text-xs`,
                            textAnchor: `middle`,
                            children: `-A`,
                          }),
                          (0, D.jsx)(`text`, {
                            x: y,
                            y: `192`,
                            fill: `var(--text-secondary)`,
                            className: `text-xs`,
                            textAnchor: `middle`,
                            children: `+A`,
                          }),
                          (0, D.jsx)(`text`, {
                            x: F.equilibriumX,
                            y: `216`,
                            fill: `var(--text-primary)`,
                            className: `text-xs font-semibold`,
                            textAnchor: `middle`,
                            children: `x = 0`,
                          }),
                        ],
                      }),
                  (0, D.jsx)(`rect`, {
                    "data-wall": `true`,
                    x: `32`,
                    y: `120`,
                    width: `16`,
                    height: `48`,
                    rx: `2`,
                    fill: `var(--text-primary)`,
                    opacity: `0.9`,
                  }),
                  Array.from({ length: 4 }, (e, t) =>
                    (0, D.jsx)(
                      b,
                      {
                        from: { x: 32, y: 124 + t * 12 },
                        to: { x: 24, y: 132 + t * 12 },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 2,
                      },
                      t,
                    ),
                  ),
                  (0, D.jsx)(b, {
                    "data-track": `true`,
                    from: { x: F.anchorX, y: F.trackY },
                    to: { x: 376, y: F.trackY },
                    variant: `solidNeutral`,
                    color: `var(--text-secondary)`,
                    strokeWidth: 2,
                  }),
                  (0, D.jsx)(b, {
                    "data-equilibrium-guide": `true`,
                    from: { x: F.equilibriumX, y: 112 },
                    to: { x: F.equilibriumX, y: 200 },
                    variant: `guideDashed`,
                    color: `var(--text-secondary)`,
                    strokeWidth: 1.4,
                    opacity: 0.75,
                  }),
                  (0, D.jsx)(te, {
                    "data-spring": `true`,
                    "data-active-coil-count": d,
                    "data-coil-radius": f.toFixed(2),
                    points: _,
                    variant: `solidNeutral`,
                    color: `var(--text-primary)`,
                    strokeWidth: 2.4,
                  }),
                  (0, D.jsx)(`rect`, {
                    "data-mass-block": `true`,
                    x: h,
                    y: g,
                    width: 56,
                    height: 44,
                    rx: `7`,
                    fill: G,
                  }),
                  (0, D.jsx)(`text`, {
                    x: p,
                    y: F.blockCenterY,
                    fill: `var(--white)`,
                    className: `text-xs font-semibold`,
                    textAnchor: `middle`,
                    dominantBaseline: `middle`,
                    children: `m`,
                  }),
                  o > R
                    ? (0, D.jsxs)(`g`, {
                        "data-vector": `force`,
                        children: [
                          (0, D.jsx)(b, {
                            from: { x: p, y: z },
                            to: { x: p + x * o, y: z },
                            variant: `roundedArrowAccent`,
                            color: K,
                            strokeWidth: 3,
                          }),
                          (0, D.jsx)(`text`, {
                            x: p + (x * o) / 2,
                            y: 64,
                            fill: K,
                            className: `text-xs font-semibold`,
                            textAnchor: `middle`,
                            children: `Fₛ`,
                          }),
                        ],
                      })
                    : (0, D.jsx)(`text`, {
                        x: p,
                        y: z,
                        fill: K,
                        className: `text-xs font-semibold`,
                        textAnchor: `middle`,
                        children: `Fₛ = 0`,
                      }),
                  s > R
                    ? (0, D.jsxs)(`g`, {
                        "data-vector": `velocity`,
                        children: [
                          (0, D.jsx)(b, {
                            from: { x: p, y: B },
                            to: { x: p + S * s, y: B },
                            variant: `roundedArrowAccent`,
                            color: G,
                            strokeWidth: 3,
                          }),
                          (0, D.jsx)(`text`, {
                            x: p + (S * s) / 2,
                            y: 92,
                            fill: G,
                            className: `text-xs font-semibold`,
                            textAnchor: `middle`,
                            children: `v`,
                          }),
                        ],
                      })
                    : (0, D.jsx)(`text`, {
                        x: p,
                        y: B,
                        fill: G,
                        className: `text-xs font-semibold`,
                        textAnchor: `middle`,
                        children: `v = 0`,
                      }),
                ],
              }),
            });
          };
        return i
          ? d(0)
          : l.motionMode === `equilibrium`
            ? d(Math.PI / 2)
            : l.motionMode === `turning-point`
              ? d(0)
              : (0, D.jsx)(
                  o,
                  {
                    durationSeconds: I / u,
                    timeStepSeconds: L,
                    endPauseSeconds: 0,
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.massSpringShm.animationControls`,
                      defaultMessage: `Mass-spring animation controls`,
                    }),
                    children: ({ time: e }) => d(e * u),
                  },
                  `${a}-${s}-${c}`,
                );
      }));
  }))();
}
ue();
export {
  se as MassSpringShmCaption,
  ce as MassSpringShmControls,
  le as MassSpringShmVisualization,
};
//# sourceMappingURL=visualization-daf30fbff553.js.map
