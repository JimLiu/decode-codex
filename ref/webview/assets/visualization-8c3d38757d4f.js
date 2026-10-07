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
import { i as p, o as m, r as h } from "./format-number-input-b026fe0339b2.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as b, n as x } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as S,
  t as C,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as w,
  c as T,
  i as E,
  l as D,
  o as O,
  r as k,
  s as A,
  t as j,
  u as M,
} from "./model-7239f4550c95.js";
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (c(),
      n(),
      x(),
      l(),
      g(),
      v(),
      S(),
      a(),
      T(),
      p(),
      (N = i()),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-accent)`),
      (I = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (L = 49),
      (R = 9),
      (z = 5),
      (B = { maxFractionDigits: 15 }),
      (V = { baseMin: E.min, baseMax: E.max, step: E.step }),
      (H = { baseMin: j.min, baseMax: j.max, step: j.step }),
      (U = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 20, useGrouping: !1 })),
      (W = (e, t) =>
        e.slice(1).map((n, r) => ({
          from: e[r],
          to: n,
          stroke: P,
          strokeWidth: t ? 2.6 : 3,
        }))),
      (G = (e, t) =>
        e.map((n, r) => ({
          x: n.x,
          y: n.y,
          appearance: {
            fill: P,
            stroke: I,
            strokeWidth: t ? 0.8 : 1.2,
            radius: r === 0 || r === e.length - 1 ? (t ? 3 : 4) : t ? 2 : 2.8,
          },
        }))),
      (K = (e) => ({
        x: e.x,
        y: e.y,
        appearance: { fill: F, stroke: I, strokeWidth: 1.5, radius: 6 },
      })),
      (q = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 1, useGrouping: !1 })),
      (J = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (Y = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = h(a),
          c = D(e),
          l = a.formatMessage({
            id: `learningBlock.stoppingDistance.control.initialSpeed`,
            defaultMessage: `Initial speed`,
          }),
          u = a.formatMessage({
            id: `learningBlock.projectileMotion.launchAngle`,
            defaultMessage: `Launch angle`,
          }),
          f = b({
            allowed: E,
            control: V,
            onChange: (e) =>
              i(
                { ...c, initialSpeedMetersPerSecond: e },
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            options: B,
            value: c.initialSpeedMetersPerSecond,
            valuesVersion: n,
          }),
          p = b({
            allowed: j,
            control: H,
            onChange: (e) =>
              i(
                { ...c, launchAngleDegrees: e },
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            options: B,
            value: c.launchAngleDegrees,
            valuesVersion: n,
          }),
          g = U(a, f.safeValue),
          v = U(a, p.safeValue);
        return (0, N.jsx)(d, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.projectileMotion.localizedGravityControlsDescription`,
            defaultMessage: `Change initial speed and launch angle to update an ideal projectile path. The projectile launches and lands at the same height, gravity is {gravity} meters per second squared, and air resistance is ignored.`,
            values: { gravity: U(a, k) },
          }),
          children: (0, N.jsx)(_, {
            inputs: [
              {
                ...f.inputSelectorProps,
                variable: l,
                variableFormat: `text`,
                unit: `m/s`,
                displayValue: f.safeValue,
                ...o,
                formatValueForInput: (e) => U(a, e),
                ariaLabel: l,
                ariaValueText: a.formatMessage(
                  {
                    id: `learningBlock.projectileMotion.initialSpeedValue`,
                    defaultMessage: `{speedCount, plural, one {{speed} meter per second} other {{speed} meters per second}}`,
                  },
                  {
                    speedCount: m(f.safeValue, { maximumFractionDigits: 20 }),
                    speed: g,
                  },
                ),
              },
              {
                ...p.inputSelectorProps,
                variable: u,
                variableFormat: `text`,
                unit: `°`,
                displayValue: p.safeValue,
                ...o,
                formatValueForInput: (e) => U(a, e),
                ariaLabel: u,
                ariaValueText: a.formatMessage(
                  {
                    id: `learningBlock.projectileMotion.launchAngleValue`,
                    defaultMessage: `{angleCount, plural, one {{angle} degree} other {{angle} degrees}}`,
                  },
                  { angleCount: p.safeValue, angle: v },
                ),
              },
            ],
          }),
        });
      }),
      (X = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = M(e);
        return (0, N.jsx)(f, {
          children: (0, N.jsx)(u, {
            children: (0, N.jsx)(t, {
              id: `learningBlock.projectileMotion.currentState`,
              defaultMessage: `Rises {height} m · travels {range} m · airborne {time} s`,
              values: {
                height: q(n, i.maxHeight),
                range: q(n, i.range),
                time: q(n, i.flightTime),
              },
            }),
          }),
        });
      }),
      (Z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = M(e),
          a = t === `thumbnail`,
          s = O(i, L),
          c = O(i, R),
          l = { x: i.range / 2, y: i.maxHeight },
          u = [
            ...W(s, a),
            {
              from: l,
              to: { x: l.x, y: 0 },
              kind: `guide`,
              strokeWidth: 1,
              opacity: 0.6,
            },
          ],
          d = G(c, a),
          f = n.formatMessage({
            id: `learningBlock.projectileMotion.horizontalDistance`,
            defaultMessage: `Horizontal distance (m)`,
          }),
          p = n.formatMessage({
            id: `learningBlock.projectileMotion.height`,
            defaultMessage: `Height (m)`,
          }),
          m = a
            ? n.formatMessage(
                {
                  id: `learningBlock.projectileMotion.thumbnailDescription`,
                  defaultMessage: `Projectile path for an initial speed of {speed} meters per second and a launch angle of {angleCount, plural, one {{angle} degree} other {{angle} degrees}}. The projectile reaches {height} meters and lands {range} meters away.`,
                },
                {
                  speed: U(n, i.initialSpeedMetersPerSecond),
                  angleCount: i.launchAngleDegrees,
                  angle: U(n, i.launchAngleDegrees),
                  height: q(n, i.maxHeight),
                  range: q(n, i.range),
                },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.projectileMotion.animatedPathVisualizationDescription`,
                  defaultMessage: `Projectile path on fixed horizontal-distance and height axes. Initial speed is {speed} meters per second and launch angle is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}. Maximum height is {height} meters, horizontal range is {range} meters, and flight time is {time} seconds. Dots mark equal time intervals, and a highlighted ball moves along the path.`,
                },
                {
                  speed: U(n, i.initialSpeedMetersPerSecond),
                  angleCount: i.launchAngleDegrees,
                  angle: U(n, i.launchAngleDegrees),
                  height: q(n, i.maxHeight),
                  range: q(n, i.range),
                  time: q(n, i.flightTime),
                },
              ),
          h = n.formatMessage({
            id: `learningBlock.projectileMotion.timelineAriaLabel`,
            defaultMessage: `Projectile flight playback`,
          }),
          g = (e) =>
            (0, N.jsx)(y, {
              ...C(t),
              viewport: {
                mode: `bounds`,
                bounds: {
                  xMin: a ? -2 : 0,
                  xMax: w.xMax + z,
                  yMin: 0,
                  yMax: w.yMax,
                },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              segments: u,
              points: e == null ? d : [...d, K(A(i, e))],
              ariaLabel: m,
              showCoordinateTooltip: !1,
              formatCoordinateValue: (e) => J(n, e),
              xAxisLabel: a ? void 0 : f,
              xAxisLabelFormat: `text`,
              yAxisLabel: a ? void 0 : p,
              yAxisLabelFormat: `text`,
            });
        return a
          ? g()
          : (0, N.jsx)(
              o,
              {
                ariaLabel: h,
                durationSeconds: i.flightTime,
                timeStepSeconds: 0.02,
                endPauseSeconds: 0.6,
                children: ({ time: e }) => g(e),
              },
              `${i.initialSpeedMetersPerSecond}-${i.launchAngleDegrees}`,
            );
      }));
  }))();
}
Q();
export {
  X as ProjectileMotionCaption,
  Y as ProjectileMotionControls,
  Z as ProjectileMotionVisualization,
};
//# sourceMappingURL=visualization-8c3d38757d4f.js.map
