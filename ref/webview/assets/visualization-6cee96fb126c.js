import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import {
  i as d,
  o as f,
  r as p,
  t as m,
} from "./format-number-input-b026fe0339b2.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import { n as b, t as x } from "./type-e6de8eed347a.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (n(),
      g(),
      s(),
      v(),
      d(),
      a(),
      x(),
      (S = i()),
      (C = { min: b.parameters.mass.min, max: b.parameters.mass.max, step: 1 }),
      (w = {
        min: b.parameters.velocity.min,
        max: b.parameters.velocity.max,
        step: 1,
      }),
      (T = 400),
      (E = 220),
      (D = 24),
      (O = 376),
      (k = 150),
      (A = 18),
      (j = 8),
      (M = 0.04),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t, n, r) => {
        if (!Number.isFinite(e)) return t;
        let i = N(e ?? t, n, r);
        return Object.is(i, -0) ? 0 : i;
      }),
      (F = (e) => ({
        mass: P(e.mass, b.parameters.mass.defaultValue, C.min, C.max),
        velocity: P(
          e.velocity,
          b.parameters.velocity.defaultValue,
          w.min,
          w.max,
        ),
      })),
      (I = (e) => {
        let t = F(e);
        return {
          ...t,
          kineticEnergy: 0.5 * t.mass * t.velocity ** 2,
          speed: Math.abs(t.velocity),
        };
      }),
      (L = (e) => {
        let t = (N(e, C.min, C.max) - C.min) / (C.max - C.min);
        return A + t * 10;
      }),
      (R = (e) => (e > 0 ? j / e : 0)),
      (z = (e, t, n) => {
        if (t === 0) return T / 2;
        let r = D - n,
          i = O + n,
          a = N(e, 0, 1);
        return t > 0 ? r + a * (i - r) : i - a * (i - r);
      }),
      (B = (e, t) =>
        m(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (V = (e, t) => {
        let n = I(t);
        return `\\mathrm{KE}=\\frac{1}{2}\\left(${y(B(e, n.mass))}\\,\\mathrm{kg}\\right)\\left(${y(B(e, n.velocity))}\\,\\mathrm{m/s}\\right)^2=${y(B(e, n.kineticEnergy))}\\,\\mathrm{J}`;
      }),
      (H = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = F(e),
          o = p(i),
          s = i.formatMessage({
            id: `learningBlock.kineticEnergy.massControlLabel`,
            defaultMessage: `Mass (m)`,
          }),
          c = i.formatMessage({
            id: `learningBlock.kineticEnergy.velocityControlLabel`,
            defaultMessage: `Velocity (v)`,
          });
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.kineticEnergy.controlsDescription`,
            defaultMessage: `Adjust the ball's mass in kilograms and signed horizontal velocity in meters per second. Mass changes the ball's size. Velocity magnitude changes its motion speed, and velocity sign changes its direction.`,
          }),
          children: (0, S.jsx)(_, {
            inputs: [
              h(
                `mass`,
                { ...C, variable: s, variableFormat: `text`, unit: `kg` },
                a,
                n,
                o,
              ),
              h(
                `velocity`,
                { ...w, variable: c, variableFormat: `text`, unit: `m/s` },
                a,
                n,
                o,
              ),
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, S.jsx)(u, {
          children: (0, S.jsx)(c, { content: V(t, e), format: `katex` }),
        });
      }),
      (W = ({ ariaLabel: e, progress: t, state: n, staticPosition: r }) => {
        let i = L(n.mass),
          a = z(r ? 0.5 : t, n.velocity, i),
          o = k - i;
        return (0, S.jsxs)(`svg`, {
          role: `img`,
          "aria-label": e,
          viewBox: `0 0 ${T} ${E}`,
          className: `text-token-text-primary h-full w-full`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, S.jsx)(`line`, {
              x1: D,
              y1: k,
              x2: O,
              y2: k,
              stroke: `var(--border-heavy)`,
              strokeWidth: `2`,
              strokeLinecap: `round`,
            }),
            (0, S.jsx)(`circle`, {
              cx: a,
              cy: o,
              r: i,
              fill: `var(--learning-block-color-primary)`,
            }),
          ],
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = I(e),
          a = t === `thumbnail`,
          s =
            i.velocity > 0
              ? n.formatMessage({
                  id: `learningBlock.kineticEnergy.directionRight`,
                  defaultMessage: `right`,
                })
              : i.velocity < 0
                ? n.formatMessage({
                    id: `learningBlock.kineticEnergy.directionLeft`,
                    defaultMessage: `left`,
                  })
                : n.formatMessage({
                    id: `learningBlock.kineticEnergy.directionStationary`,
                    defaultMessage: `stationary`,
                  }),
          c = n.formatMessage(
            {
              id: `learningBlock.kineticEnergy.visualizationAriaLabel`,
              defaultMessage: `A ball with mass {massCount, plural, one {{mass} kilogram} other {{mass} kilograms}} has signed horizontal velocity {velocityCount, plural, one {{velocity} meter per second} other {{velocity} meters per second}} and is {direction}. Its kinetic energy is {kineticEnergyCount, plural, one {{kineticEnergy} joule} other {{kineticEnergy} joules}}. The ball's size represents mass conservatively, and its motion speed represents the magnitude of velocity.`,
            },
            {
              massCount: f(i.mass, { maximumFractionDigits: 2 }),
              velocityCount: f(i.velocity, { maximumFractionDigits: 2 }),
              kineticEnergyCount: f(i.kineticEnergy, {
                maximumFractionDigits: 2,
              }),
              mass: B(n, i.mass),
              velocity: B(n, i.velocity),
              direction: s,
              kineticEnergy: B(n, i.kineticEnergy),
            },
          ),
          l = n.formatMessage({
            id: `learningBlock.kineticEnergy.animationControlsAriaLabel`,
            defaultMessage: `Ball motion animation controls`,
          });
        return i.speed === 0 || a
          ? (0, S.jsx)(`div`, {
              className: `h-full w-full`,
              children: (0, S.jsx)(W, {
                ariaLabel: c,
                progress: 0.5,
                state: i,
                staticPosition: !0,
              }),
            })
          : (0, S.jsx)(`div`, {
              className: `h-full w-full`,
              children: (0, S.jsx)(o, {
                durationSeconds: R(i.speed),
                timeStepSeconds: M,
                ariaLabel: l,
                children: ({ isPlaying: e, progress: t }) =>
                  (0, S.jsx)(W, {
                    ariaLabel: c,
                    progress: t,
                    state: i,
                    staticPosition: !e && t === 1,
                  }),
              }),
            });
      }));
  }))();
}
K();
export {
  U as KineticEnergyCaption,
  H as KineticEnergyControls,
  G as KineticEnergyVisualization,
};
//# sourceMappingURL=visualization-6cee96fb126c.js.map
