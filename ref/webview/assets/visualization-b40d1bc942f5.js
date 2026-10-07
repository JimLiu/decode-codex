import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, t as s } from "./control-panel-8a714d48e044.js";
import { a as c, t as l } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as u,
  c as d,
  i as f,
  o as p,
  r as m,
  s as h,
  t as g,
} from "./constant-acceleration-visualization-4419f836f28b.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    ((_ = r()),
      t(),
      a(),
      c(),
      h(),
      u(),
      (v = i()),
      (y = { width: 320, height: 92, padding: 0 }),
      (b = `var(--learning-block-color-primary)`),
      (x = `var(--learning-block-accent)`),
      (S = `var(--learning-block-color-companion)`),
      (C = 32),
      (w = (e, t, n = 0.35) => {
        let r = Math.min(0, ...e),
          i = Math.max(0, ...e),
          a = i - r,
          o = Math.max(0, t - a),
          s = r - o / 2,
          c = i + o / 2,
          l = (c - s) * n;
        return {
          mode: `bounds`,
          bounds: { xMin: -0.75, xMax: 9.75, yMin: s - l, yMax: c + l },
          equalScale: !1,
          paddingUnits: 0,
          refreshOnDataChange: !0,
        };
      }),
      (T = (e) =>
        Array.from({ length: 33 }, (t, n) => {
          let r = (e.time * n) / C;
          return { x: r, y: p(e, r) };
        })),
      (E = (e, t) =>
        e.bounds.xMin === t.bounds.xMin &&
        e.bounds.xMax === t.bounds.xMax &&
        e.bounds.yMin === t.bounds.yMin &&
        e.bounds.yMax === t.bounds.yMax),
      (D = (e, t) =>
        E(e.position, t.position) &&
        E(e.velocity, t.velocity) &&
        E(e.acceleration, t.acceleration)),
      (O = (e) => {
        let [t, n] = (0, _.useState)(e),
          r = (0, _.useRef)(e),
          i = (0, _.useRef)(!1);
        return (
          (r.current = e),
          (0, _.useEffect)(() => {
            !i.current && !D(t, e) && n(e);
          }, [e, t]),
          (0, _.useEffect)(() => {
            let e = () => {
                i.current = !0;
              },
              t = () => {
                ((i.current = !1), n((e) => (D(e, r.current) ? e : r.current)));
              };
            return (
              window.addEventListener(`pointerdown`, e, !0),
              window.addEventListener(`pointerup`, t, !0),
              window.addEventListener(`pointercancel`, t, !0),
              () => {
                (window.removeEventListener(`pointerdown`, e, !0),
                  window.removeEventListener(`pointerup`, t, !0),
                  window.removeEventListener(`pointercancel`, t, !0));
              }
            );
          }, []),
          t
        );
      }),
      (k = (e, t) =>
        t
          ? { positionPoints: [], velocityPoints: [], accelerationPoints: [] }
          : {
              positionPoints: [
                {
                  x: e.time,
                  y: e.displacement,
                  label: `Δx`,
                  labelStyle: `derived_pill`,
                  appearance: { fill: b },
                },
              ],
              velocityPoints: [
                {
                  x: 0,
                  y: e.initialVelocity,
                  label: `vᵢ`,
                  labelPosition: `below`,
                  labelStyle: `derived_pill`,
                  appearance: { fill: x },
                },
                {
                  x: e.time,
                  y: e.finalVelocity,
                  label: `vᶠ`,
                  labelPosition: `right`,
                  labelStyle: `derived_pill`,
                  appearance: { fill: x },
                },
              ],
              accelerationPoints: [
                {
                  x: e.time,
                  y: e.acceleration,
                  label: `a`,
                  labelStyle: `derived_pill`,
                  appearance: { fill: S },
                },
              ],
            }),
      (A = (e, t, n) =>
        e
          ? [
              {
                kind: `frameLabel`,
                label: t,
                labelFormat: `katex`,
                anchor: `top-center`,
              },
            ]
          : [
              {
                kind: `frameLabel`,
                label: n,
                labelFormat: `text`,
                labelStyle: `foreground_text`,
                anchor: `left-center`,
                offsetPx: 10,
                rotation: -90,
              },
            ]),
      (j = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = d(e),
          a = t === `thumbnail`,
          o = T(i),
          s = o.map((e) => e.y),
          c = [i.initialVelocity, i.finalVelocity],
          u = [i.acceleration],
          p = O({
            position: w(s, 2, 0.6),
            velocity: w(c, 2, 0.75),
            acceleration: w(u, 1, 1),
          }),
          m = k(i, a),
          h = {
            canvasSize: y,
            presentationMode: t,
            showAxisLabels: !1,
            showCoordinateTooltip: !1,
            formatCoordinateValue: (e) => f(r, e, 1),
          },
          g = {
            initialVelocity: f(r, i.initialVelocity),
            acceleration: f(r, i.acceleration),
            time: f(r, i.time),
            finalVelocity: f(r, i.finalVelocity),
            displacement: f(r, i.displacement),
          };
        if (a) {
          let e = Math.min(...s),
            t = Math.max(1, Math.max(...s) - e),
            n = Math.min(...c),
            a = Math.max(1, Math.max(...c) - n);
          return (0, v.jsx)(l, {
            presentationMode: `thumbnail`,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: -0.75, xMax: 9.75, yMin: 0, yMax: 3 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                kind: `polyline`,
                points: o.map((n) => ({
                  x: n.x,
                  y: 2.05 + ((n.y - e) / t) * 0.8,
                })),
                stroke: b,
                strokeWidth: 2.5,
              },
              {
                kind: `line-segment`,
                from: { x: 0, y: 1.05 + ((i.initialVelocity - n) / a) * 0.8 },
                to: { x: i.time, y: 1.05 + ((i.finalVelocity - n) / a) * 0.8 },
                stroke: x,
                strokeWidth: 2.5,
              },
              {
                kind: `line-segment`,
                from: { x: 0, y: 0.5 },
                to: { x: i.time, y: 0.5 },
                stroke: S,
                strokeWidth: 2.5,
              },
            ],
            ariaLabel: r.formatMessage(
              {
                id: `learning-block.kinematics-velocity-squared.position-plot-aria`,
                defaultMessage: `Position-time plot from zero to {time} seconds, ending at displacement {displacement} meters.`,
              },
              g,
            ),
          });
        }
        return (0, v.jsxs)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: `flex w-full min-w-0 flex-col gap-1`,
          children: [
            (0, v.jsx)(l, {
              ...h,
              viewport: p.position,
              series: [
                {
                  id: `position-time`,
                  kind: `polyline`,
                  points: o,
                  stroke: b,
                  strokeWidth: 2.25,
                },
              ],
              points: m.positionPoints,
              annotations: A(a, `x(t)`, `x (m)`),
              ariaLabel: r.formatMessage(
                {
                  id: `learning-block.kinematics-velocity-squared.position-plot-aria`,
                  defaultMessage: `Position-time plot from zero to {time} seconds, ending at displacement {displacement} meters.`,
                },
                g,
              ),
            }),
            (0, v.jsx)(l, {
              ...h,
              viewport: p.velocity,
              series: [
                {
                  id: `velocity-time`,
                  kind: `line-segment`,
                  from: { x: 0, y: i.initialVelocity },
                  to: { x: i.time, y: i.finalVelocity },
                  stroke: x,
                  strokeWidth: 2.25,
                },
              ],
              points: m.velocityPoints,
              annotations: A(a, `v(t)`, `v (m/s)`),
              ariaLabel: r.formatMessage(
                {
                  id: `learning-block.kinematics-velocity-squared.velocity-plot-aria`,
                  defaultMessage: `Velocity-time plot from initial velocity {initialVelocity} meters per second to final velocity {finalVelocity} meters per second over {time} seconds.`,
                },
                g,
              ),
            }),
            (0, v.jsx)(l, {
              ...h,
              viewport: p.acceleration,
              series: [
                {
                  id: `acceleration-time`,
                  kind: `line-segment`,
                  from: { x: 0, y: i.acceleration },
                  to: { x: i.time, y: i.acceleration },
                  stroke: S,
                  strokeWidth: 2.25,
                },
              ],
              points: m.accelerationPoints,
              annotations: A(a, `a(t)`, `a (m/s²)`),
              ariaLabel: r.formatMessage(
                {
                  id: `learning-block.kinematics-velocity-squared.acceleration-plot-aria`,
                  defaultMessage: `Acceleration-time plot showing constant acceleration {acceleration} meters per second squared for {time} seconds.`,
                },
                g,
              ),
            }),
            (0, v.jsx)(`div`, {
              className: `text-token-text-secondary text-center text-xs`,
              children: `t (s)`,
            }),
          ],
        });
      }),
      (M = (e, t) => {
        let n = d(t),
          r = (t) => e.formatNumber(t, { maximumFractionDigits: 2 }),
          i = n.finalVelocity - n.initialVelocity;
        return (
          (n.initialVelocity + n.finalVelocity) / 2,
          e.formatMessage(
            {
              id: `learning-block.kinematics-velocity-squared.plot-guidance`,
              defaultMessage: `Across x(t), v(t), and a(t) at {time} s: v changes {initialVelocity}→{finalVelocity} m/s because at={velocityChange} m/s`,
            },
            {
              time: r(n.time),
              initialVelocity: r(n.initialVelocity),
              finalVelocity: r(n.finalVelocity),
              velocityChange: r(i),
            },
          )
        );
      }),
      (N = ({ values: e }) => {
        let t = n(),
          r = d(e),
          i = m(t, r.initialVelocity),
          a = m(t, r.acceleration),
          c = m(t, r.displacement),
          l = m(t, r.finalVelocitySquared);
        return (0, v.jsxs)(s, {
          children: [
            (0, v.jsx)(o, {
              content: String.raw`v_f^2=(${i})^2+2(${a})(${c})=${l}`,
              format: `katex`,
            }),
            (0, v.jsx)(o, { content: M(t, e) }),
          ],
        });
      }),
      (P = g),
      (F = j));
  }))();
}
I();
export {
  N as KinematicsVelocitySquaredCaption,
  P as KinematicsVelocitySquaredControls,
  F as KinematicsVelocitySquaredVisualization,
};
//# sourceMappingURL=visualization-b40d1bc942f5.js.map
