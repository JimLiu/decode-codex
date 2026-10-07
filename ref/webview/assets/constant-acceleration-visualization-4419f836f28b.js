import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, r as o } from "./control-panel-8a714d48e044.js";
import {
  i as s,
  o as c,
  r as l,
  t as u,
} from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as g, t as _ } from "./escape-latex-text-77b4ee5f398b.js";
import { n as v, t as y } from "./type-ce7a4fb22b44.js";
var b, x, S, C;
function w() {
  return (w = e(() => {
    (y(),
      (b = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return Math.min(t.max, Math.max(t.min, n));
      }),
      (x = (e) => {
        let t = b(
            e.initialVelocityMetersPerSecond ?? e.initialVelocity,
            v.parameters.initialVelocityMetersPerSecond,
          ),
          n = b(
            e.accelerationMetersPerSecondSquared ?? e.acceleration,
            v.parameters.accelerationMetersPerSecondSquared,
          ),
          r = b(e.timeSeconds ?? e.time, v.parameters.timeSeconds),
          i = t + n * r;
        return {
          initialVelocity: t,
          acceleration: n,
          time: r,
          finalVelocity: i,
          displacement: t * r + 0.5 * n * r * r,
          finalVelocitySquared: i * i,
        };
      }),
      (S = (e, t) => e.initialVelocity * t + 0.5 * e.acceleration * t * t),
      (C = v.parameters));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (n(),
      f(),
      a(),
      g(),
      s(),
      m(),
      w(),
      (T = i()),
      (E = {
        ...C.initialVelocityMetersPerSecond,
        variable: `v_i`,
        unit: `m/s`,
        step: 0.5,
      }),
      (D = {
        ...C.accelerationMetersPerSecondSquared,
        variable: `a`,
        unit: `m/s^2`,
        step: 0.5,
      }),
      (O = { ...C.timeSeconds, variable: `t`, unit: `s`, step: 0.5 }),
      (k = { width: 360, height: 104, padding: 0 }),
      (A = { width: 360, height: 72, padding: 0 }),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-accent)`),
      (N = `var(--learning-block-color-companion)`),
      (P = 32),
      (F = 0.75),
      (I = 0.2),
      (L = (e, t, n = 2) =>
        u(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (R = (e, t, n = 2) => _(L(e, t, n))),
      (z = (e, t) => {
        let n = Math.min(0, ...e),
          r = Math.max(0, ...e),
          i = r - n,
          a = Math.max(0, t - i),
          o = n - a / 2,
          s = r + a / 2,
          c = (s - o) * I;
        return {
          mode: `bounds`,
          bounds: { xMin: -0.75, xMax: O.max + F, yMin: o - c, yMax: s + c },
          equalScale: !1,
          paddingUnits: 0,
          refreshOnDataChange: !0,
        };
      }),
      (B = () => ({
        mode: `bounds`,
        bounds: {
          xMin: -0.75,
          xMax: O.max + F,
          yMin: D.min - 0.75,
          yMax: D.max + 0.75,
        },
        equalScale: !1,
        paddingUnits: 0,
      })),
      (V = (e) =>
        Array.from({ length: 33 }, (t, n) => {
          let r = (e.time * n) / P;
          return { x: r, y: S(e, r) };
        })),
      (H = (e, t, n) => {
        if (n)
          return {
            positionPoints: [],
            velocityPoints: [],
            accelerationPoints: [],
          };
        let r = e !== `velocity`,
          i = e !== `displacement`,
          a = e !== `averageVelocity`,
          o = e === `velocitySquared`;
        return {
          positionPoints: r
            ? [
                {
                  x: t.time,
                  y: t.displacement,
                  label: `\\Delta x`,
                  labelStyle: `derived_pill`,
                  appearance: { fill: j },
                },
              ]
            : [],
          velocityPoints: [
            {
              x: 0,
              y: t.initialVelocity,
              label: `v_i`,
              labelPosition: `right`,
              labelStyle: o ? `derived_pill` : `background_text`,
              appearance: { fill: M },
            },
            ...(i
              ? [
                  {
                    x: t.time,
                    y: t.finalVelocity,
                    label: `v_f`,
                    labelStyle: `derived_pill`,
                    appearance: { fill: M },
                  },
                ]
              : []),
          ],
          accelerationPoints: a
            ? [
                {
                  x: t.time,
                  y: t.acceleration,
                  label: `a`,
                  labelPosition: t.acceleration < 0 ? `above` : `below`,
                  labelStyle: o ? `derived_pill` : `background_text`,
                  appearance: { fill: N },
                },
              ]
            : [],
        };
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = l(i),
          s = x(e);
        return (0, T.jsx)(o, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.kinematicsEquationFamily.controlsDescription`,
            defaultMessage: `Initial velocity, constant acceleration, and elapsed time update the position-time, velocity-time, and acceleration-time plots together.`,
          }),
          children: (0, T.jsx)(p, {
            inputs: [
              d(`initialVelocityMetersPerSecond`, E, e, n, {
                value: s.initialVelocity,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.kinematicsEquationFamily.initialVelocityAriaLabel`,
                  defaultMessage: `Initial velocity`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.kinematicsEquationFamily.initialVelocityAriaValueText`,
                    defaultMessage: `{value, plural, one {# meter per second} other {# meters per second}}`,
                  },
                  { value: s.initialVelocity },
                ),
                ...a,
              }),
              d(`accelerationMetersPerSecondSquared`, D, e, n, {
                value: s.acceleration,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.kinematicsEquationFamily.accelerationAriaLabel`,
                  defaultMessage: `Constant acceleration`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.kinematicsEquationFamily.accelerationAriaValueText`,
                    defaultMessage: `{value, plural, one {# meter per second squared} other {# meters per second squared}}`,
                  },
                  { value: s.acceleration },
                ),
                ...a,
              }),
              d(`timeSeconds`, O, e, n, {
                value: s.time,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.kinematicsEquationFamily.timeAriaLabel`,
                  defaultMessage: `Elapsed time`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.kinematicsEquationFamily.timeAriaValueText`,
                    defaultMessage: `{value, plural, one {# second} other {# seconds}}`,
                  },
                  { value: s.time },
                ),
                ...a,
              }),
            ],
          }),
        });
      }),
      (W = ({ values: e, presentationMode: t, focus: n }) => {
        "use forget";
        let i = r(),
          a = x(e),
          o = t === `thumbnail`,
          s = o ? A : k,
          l = V(a),
          u = H(n, a, o),
          d = {
            canvasSize: s,
            presentationMode: t,
            preserveAspectRatio: `xMidYMid meet`,
            showCoordinateTooltip: !1,
            targetGridSpacingPx: o ? 96 : 64,
            formatCoordinateValue: (e) => L(i, e, 1),
            className: `h-full min-h-0`,
            svgStyle: { width: `100%`, height: `100%` },
          },
          f = o
            ? `grid h-full min-h-0 w-full grid-rows-3 gap-0.5`
            : `grid h-full min-h-0 w-full grid-rows-3 gap-1 p-2`,
          p = {
            timeCount: c(a.time, { maximumFractionDigits: 2 }),
            displacementCount: c(a.displacement, { maximumFractionDigits: 2 }),
            initialVelocityCount: c(a.initialVelocity, {
              maximumFractionDigits: 2,
            }),
            finalVelocityCount: c(a.finalVelocity, {
              maximumFractionDigits: 2,
            }),
            accelerationCount: c(a.acceleration, { maximumFractionDigits: 2 }),
            initialVelocity: L(i, a.initialVelocity),
            acceleration: L(i, a.acceleration),
            time: L(i, a.time),
            finalVelocity: L(i, a.finalVelocity),
            displacement: L(i, a.displacement),
          };
        return (0, T.jsxs)(`div`, {
          className: f,
          children: [
            (0, T.jsx)(h, {
              ...d,
              viewport: z(
                l.map((e) => e.y),
                2,
              ),
              series: [
                {
                  id: `position-time`,
                  kind: `polyline`,
                  points: l,
                  stroke: j,
                  strokeWidth: 2.25,
                },
              ],
              points: u.positionPoints,
              xAxisLabel: `t (s)`,
              xAxisLabelFormat: `text`,
              showAxisLabels: !o,
              annotations: [
                {
                  kind: `frameLabel`,
                  label: o ? `x(t)` : `x (m)`,
                  labelFormat: o ? `katex` : `text`,
                  anchor: `top-center`,
                },
              ],
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.kinematicsEquationFamily.positionPlotAriaLabel`,
                  defaultMessage: `Position-time plot from zero to {timeCount, plural, one {{time} second} other {{time} seconds}}, ending at displacement {displacementCount, plural, one {{displacement} meter} other {{displacement} meters}}.`,
                },
                p,
              ),
            }),
            (0, T.jsx)(h, {
              ...d,
              viewport: z([a.initialVelocity, a.finalVelocity], 2),
              series: [
                {
                  id: `velocity-time`,
                  kind: `line-segment`,
                  from: { x: 0, y: a.initialVelocity },
                  to: { x: a.time, y: a.finalVelocity },
                  stroke: M,
                  strokeWidth: 2.25,
                },
              ],
              points: u.velocityPoints,
              xAxisLabel: `t (s)`,
              xAxisLabelFormat: `text`,
              showAxisLabels: !o,
              annotations: [
                {
                  kind: `frameLabel`,
                  label: o ? `v(t)` : `v (m/s)`,
                  labelFormat: o ? `katex` : `text`,
                  anchor: `top-center`,
                },
              ],
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.kinematicsEquationFamily.velocityPlotAriaLabel`,
                  defaultMessage: `Velocity-time plot from initial velocity {initialVelocityCount, plural, one {{initialVelocity} meter per second} other {{initialVelocity} meters per second}} to final velocity {finalVelocityCount, plural, one {{finalVelocity} meter per second} other {{finalVelocity} meters per second}} over {timeCount, plural, one {{time} second} other {{time} seconds}}.`,
                },
                p,
              ),
            }),
            (0, T.jsx)(h, {
              ...d,
              viewport: B(),
              series: [
                {
                  id: `acceleration-time`,
                  kind: `line-segment`,
                  from: { x: 0, y: a.acceleration },
                  to: { x: a.time, y: a.acceleration },
                  stroke: N,
                  strokeWidth: 2.25,
                },
              ],
              points: u.accelerationPoints,
              xAxisLabel: `t (s)`,
              xAxisLabelFormat: `text`,
              showAxisLabels: !o,
              annotations: [
                {
                  kind: `frameLabel`,
                  label: o ? `a(t)` : `a (m/s^2)`,
                  labelFormat: o ? `katex` : `text`,
                  anchor: `top-center`,
                },
              ],
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.kinematicsEquationFamily.accelerationPlotAriaLabel`,
                  defaultMessage: `Acceleration-time plot showing constant acceleration {accelerationCount, plural, one {{acceleration} meter per second squared} other {{acceleration} meters per second squared}} for {timeCount, plural, one {{time} second} other {{time} seconds}}.`,
                },
                p,
              ),
            }),
          ],
        });
      }));
  }))();
}
export { G as a, x as c, L as i, W as n, S as o, R as r, w as s, U as t };
//# sourceMappingURL=constant-acceleration-visualization-4419f836f28b.js.map
