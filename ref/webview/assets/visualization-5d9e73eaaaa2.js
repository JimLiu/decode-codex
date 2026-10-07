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
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import { n as b, t as x } from "./type-ae7b919b937d.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (x(),
      (S = b.parameters.startHeightMeters),
      (C = { min: S.min, max: S.max, step: 0.5, defaultValue: S.defaultValue }),
      (w = 1),
      (T = 9.8),
      (E = 2048),
      (D = Math.PI),
      (O = 1e-9),
      (k = 1e-12),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e) =>
        Math.abs(e) <= k
          ? 0
          : Math.abs(1 - Math.abs(e)) <= k
            ? Math.sign(e)
            : e),
      (M = (e) => {
        let t = typeof e == `number` && Number.isFinite(e) ? e : C.defaultValue;
        return A(t, C.min, C.max);
      }),
      (N = (e) => ({ startHeightMeters: M(e.startHeightMeters) })),
      (P = (e, t) => Math.hypot(6, 2 * e * t)),
      (F = (e, t) => P(e, Math.cos(t)) / Math.sqrt(2 * T * e)),
      (I = (e) => {
        let t = D / E,
          n = Array(2049);
        n[0] = 0;
        let r = F(e, 0);
        for (let i = 1; i <= E; i += 1) {
          let a = i * t,
            o = F(e, a);
          ((n[i] = n[i - 1] + ((r + o) / 2) * t), (r = o));
        }
        return {
          cumulativeTimesSeconds: n,
          phaseStepRadians: t,
          halfCycleDurationSeconds: n[E],
        };
      }),
      (L = (e, t) => {
        let n = A(t, 0, e.halfCycleDurationSeconds);
        if (n === 0) return 0;
        if (n === e.halfCycleDurationSeconds) return D;
        let r = 0,
          i = E;
        for (; i - r > 1; ) {
          let t = Math.floor((r + i) / 2);
          e.cumulativeTimesSeconds[t] < n ? (r = t) : (i = t);
        }
        let a = e.cumulativeTimesSeconds[r],
          o = e.cumulativeTimesSeconds[i],
          s = (n - a) / (o - a);
        return (r + s) * e.phaseStepRadians;
      }),
      (R = (e, t) => {
        let n = e === 0 || e === 0.5 || e === 1;
        if (e <= 0.5) {
          let r = L(t, e * 2 * t.halfCycleDurationSeconds);
          return { positionRatio: j(-Math.cos(r)), travelDirection: +!n };
        }
        let r = L(t, (e - 0.5) * 2 * t.halfCycleDurationSeconds);
        return { positionRatio: j(Math.cos(r)), travelDirection: n ? 0 : -1 };
      }),
      (z = (e, t, n) => {
        let r = Number.isFinite(t) ? A(t, 0, 1) : 0,
          { positionRatio: i, travelDirection: a } = R(r, n),
          o = A(i * i, 0, 1),
          s = e * o,
          c = w * T * e,
          l = w * T * s,
          u = Math.max(0, c - l),
          d = Math.sqrt((2 * u) / w),
          f = d <= O ? 0 : a,
          p = f === 0 ? 0 : (f * d) / P(e, i);
        return {
          startHeightMeters: e,
          progress: r,
          positionRatio: i,
          heightRatio: o,
          currentHeight: s,
          potentialEnergy: l,
          kineticEnergy: u,
          totalEnergy: c,
          speed: d,
          direction: f,
          positionRatioVelocityPerSecond: p,
          velocityXMetersPerSecond: 6 * p,
          velocityYMetersPerSecond: 2 * e * i * p,
        };
      }),
      (B = (e) => {
        let t = M(e),
          n = I(t);
        return {
          startHeightMeters: t,
          cycleDurationSeconds: n.halfCycleDurationSeconds * 2,
          getState: (e) => z(t, e, n),
        };
      }),
      (V = (e) => {
        let t = 120 * e.positionRatioVelocityPerSecond,
          n = -8 * e.velocityYMetersPerSecond,
          r = Math.hypot(t, n);
        if (e.direction === 0 || r <= 2 ** -52)
          return { lengthPx: 0, unitX: 0, unitY: 0 };
        let i = t / r,
          a = n / r;
        return {
          lengthPx: e.speed * 3,
          unitX: Math.abs(i) <= k ? 0 : i,
          unitY: Math.abs(a) <= k ? 0 : a,
        };
      }),
      (H = (e) => M(e) * 8));
  }))();
}
var W, G, K, q, J, Y, X, Z, Q, ee, te, ne, re, $, ie;
function ae() {
  return (ae = e(() => {
    (n(),
      g(),
      s(),
      v(),
      a(),
      U(),
      d(),
      (W = i()),
      (G = { width: 448, height: 288 }),
      (K = {
        trackLeft: 88,
        trackRight: 360,
        motionLeft: 104,
        motionRight: 344,
        bottomY: 144,
        thickness: 4,
      }),
      (q = 8),
      (J = { potentialLeft: 48, kineticLeft: 218, width: 140, railY: 260 }),
      (Y = `var(--learning-block-color-primary)`),
      (X = `var(--learning-block-color-companion)`),
      (Z = `var(--learning-block-accent)`),
      (Q = T * C.max),
      (ee = (e, t, n = 1) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (te = (e) => {
        let t = (K.motionRight - K.motionLeft) / 2,
          n = (K.motionLeft + K.motionRight) / 2,
          r = (K.trackLeft - n) / t,
          i = K.bottomY - e * r * r,
          a = 2 * K.bottomY - i,
          o = K.thickness / 2;
        return [
          `M ${K.trackLeft} ${i - o}`,
          `Q ${n} ${a - o} ${K.trackRight} ${i - o}`,
          `A ${o} ${o} 0 0 1 ${K.trackRight} ${i + o}`,
          `Q ${n} ${a + o} ${K.trackLeft} ${i + o}`,
          `A ${o} ${o} 0 0 1 ${K.trackLeft} ${i - o}`,
          `Z`,
        ].join(` `);
      }),
      (ne = ({ values: e }) => {
        "use forget";
        let n = r(),
          { startHeightMeters: i } = N(e),
          a = T * i;
        return (0, W.jsx)(u, {
          children: (0, W.jsx)(c, {
            children: (0, W.jsx)(t, {
              id: `learningBlock.kineticPotentialEnergy.stateCaption`,
              defaultMessage: `From {height} m, {totalEnergy} J shifts between PE and KE`,
              values: {
                height: n.formatNumber(i, { maximumFractionDigits: 1 }),
                totalEnergy: n.formatNumber(a, { maximumFractionDigits: 1 }),
              },
            }),
          }),
        });
      }),
      (re = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(i),
          o = N(e),
          s = i.formatMessage({
            id: `learningBlock.kineticPotentialEnergy.startingHeightControlLabel`,
            defaultMessage: `Starting height (h₀)`,
          });
        return (0, W.jsx)(l, {
          screenReaderContent: (0, W.jsx)(t, {
            id: `learningBlock.kineticPotentialEnergy.controlsDescription`,
            defaultMessage: `Use the slider to change the ball's starting height.`,
          }),
          children: (0, W.jsx)(_, {
            inputs: [
              h(
                `startHeightMeters`,
                { ...C, variable: s, variableFormat: `text`, unit: `m` },
                o,
                n,
                { ...a, formatValueForInput: (e) => ee(i, e, 1) },
              ),
            ],
          }),
        });
      }),
      ($ = ({ state: e, thumbnail: t }) => {
        "use forget";
        let n = r(),
          i = H(e.startHeightMeters),
          a = te(i),
          o = (K.motionLeft + K.motionRight) / 2,
          s = o + e.positionRatio * 120,
          c = K.bottomY - i * e.heightRatio,
          l = { x: 120, y: -2 * i * e.positionRatio },
          u = Math.hypot(l.x, l.y),
          d = { x: l.y / u, y: -l.x / u },
          p = s + d.x * 10,
          m = c + d.y * 10,
          h = e.potentialEnergy / Q,
          g = e.kineticEnergy / Q,
          _ = V(e),
          v = _.lengthPx > 2 ** -52,
          b = { x: p + _.unitX * q, y: m + _.unitY * q },
          x = { x: b.x + _.unitX * _.lengthPx, y: b.y + _.unitY * _.lengthPx },
          S = e.positionRatio <= 0,
          C = (e) =>
            n.formatNumber(e, {
              maximumFractionDigits: e > 0 && e < 1 ? 2 : 1,
            }),
          w = n.formatMessage(
            {
              id: `learningBlock.kineticPotentialEnergy.totalEnergyLabel`,
              defaultMessage: `Total energy: {total} {jouleUnit}`,
            },
            { total: C(e.totalEnergy), jouleUnit: `J` },
          ),
          T = n.formatMessage(
            {
              id: `learningBlock.kineticPotentialEnergy.heightLabel`,
              defaultMessage: `{heightSymbol} = {height} {meterUnit}`,
            },
            {
              heightSymbol: `h`,
              height: n.formatNumber(e.currentHeight, {
                maximumFractionDigits: 1,
              }),
              meterUnit: `m`,
            },
          ),
          E = n.formatMessage(
            {
              id: `learningBlock.kineticPotentialEnergy.energyValue`,
              defaultMessage: `{energy} {jouleUnit}`,
            },
            { energy: C(e.potentialEnergy), jouleUnit: `J` },
          ),
          D = n.formatMessage(
            {
              id: `learningBlock.kineticPotentialEnergy.energyValue`,
              defaultMessage: `{energy} {jouleUnit}`,
            },
            { energy: C(e.kineticEnergy), jouleUnit: `J` },
          ),
          O = n.formatMessage(
            {
              id: `learningBlock.kineticPotentialEnergy.velocityValueLabel`,
              defaultMessage: `v = {speed} {speedUnit}`,
            },
            {
              speed: n.formatNumber(e.speed, { maximumFractionDigits: 1 }),
              speedUnit: `m/s`,
            },
          ),
          k = n.formatMessage(
            {
              id: `learningBlock.kineticPotentialEnergy.potentialMeterLabel`,
              defaultMessage: `{potentialSymbol} {energy}`,
            },
            { potentialSymbol: `PE`, energy: E },
          ),
          A = n.formatMessage(
            {
              id: `learningBlock.kineticPotentialEnergy.kineticMeterLabel`,
              defaultMessage: `{kineticSymbol} {energy} · {velocity}`,
            },
            { kineticSymbol: `KE`, energy: D, velocity: O },
          ),
          j =
            e.direction > 0
              ? n.formatMessage({
                  id: `learningBlock.kineticPotentialEnergy.movingRightDescription`,
                  defaultMessage: `moving toward the right`,
                })
              : e.direction < 0
                ? n.formatMessage({
                    id: `learningBlock.kineticPotentialEnergy.movingLeftDescription`,
                    defaultMessage: `moving toward the left`,
                  })
                : n.formatMessage({
                    id: `learningBlock.kineticPotentialEnergy.turningPointDescription`,
                    defaultMessage: `momentarily stopped at a turning point`,
                  }),
          M = n.formatMessage(
            {
              id: `learningBlock.kineticPotentialEnergy.visualizationAriaLabel`,
              defaultMessage: `A ball on a U-shaped ramp is {motion}. Its velocity arrow is tangent to the ramp and has a length proportional to its speed. Its current height is {height, plural, one {# meter} other {# meters}}, speed is {speedCount, plural, one {{speed} meter per second} other {{speed} meters per second}}, gravitational potential energy is {potentialCount, plural, one {{potential} joule} other {{potential} joules}}, kinetic energy is {kineticCount, plural, one {{kinetic} joule} other {{kinetic} joules}}, and total mechanical energy is {totalCount, plural, one {{total} joule} other {{total} joules}}.`,
            },
            {
              speedCount: f(e.speed, { maximumFractionDigits: 1 }),
              potentialCount: f(e.potentialEnergy, {
                maximumFractionDigits:
                  e.potentialEnergy > 0 && e.potentialEnergy < 1 ? 2 : 1,
              }),
              kineticCount: f(e.kineticEnergy, {
                maximumFractionDigits:
                  e.kineticEnergy > 0 && e.kineticEnergy < 1 ? 2 : 1,
              }),
              totalCount: f(e.totalEnergy, {
                maximumFractionDigits:
                  e.totalEnergy > 0 && e.totalEnergy < 1 ? 2 : 1,
              }),
              motion: j,
              height: e.currentHeight,
              speed: n.formatNumber(e.speed, { maximumFractionDigits: 1 }),
              potential: C(e.potentialEnergy),
              kinetic: C(e.kineticEnergy),
              total: C(e.totalEnergy),
            },
          );
        return (0, W.jsxs)(`svg`, {
          role: `img`,
          "aria-label": M,
          viewBox: `0 0 ${G.width} ${G.height}`,
          className: `h-full w-full`,
          "data-energy-progress": e.progress.toFixed(3),
          "data-energy-visualization": t ? `thumbnail` : `standard`,
          "data-ball-x": p.toFixed(3),
          "data-ball-y": m.toFixed(3),
          "data-speed-mps": e.speed.toFixed(6),
          "data-motion-direction": e.direction,
          "data-velocity-length-px": _.lengthPx.toFixed(6),
          "data-velocity-unit-x": _.unitX.toFixed(6),
          "data-velocity-unit-y": _.unitY.toFixed(6),
          "data-velocity-anchor-x": b.x.toFixed(3),
          "data-velocity-anchor-y": b.y.toFixed(3),
          "data-velocity-tip-x": x.x.toFixed(3),
          "data-velocity-tip-y": x.y.toFixed(3),
          children: [
            (0, W.jsx)(y, {
              from: { x: K.trackLeft, y: K.bottomY },
              to: { x: K.trackRight, y: K.bottomY },
              variant: `guideDashed`,
            }),
            (0, W.jsx)(`path`, { d: a, fill: `var(--border-heavy)` }),
            !t && e.heightRatio > 0.015
              ? (0, W.jsxs)(W.Fragment, {
                  children: [
                    (0, W.jsx)(y, {
                      from: { x: o, y: c },
                      to: { x: s, y: c },
                      variant: `guideDashed`,
                      opacity: 0.45,
                    }),
                    (0, W.jsx)(y, {
                      from: { x: o, y: c },
                      to: { x: o, y: K.bottomY },
                      variant: `solidNeutral`,
                      opacity: 0.55,
                      label: T,
                      labelPlacement: S ? `right` : `left`,
                      labelColor: `var(--text-secondary)`,
                      labelClampBounds: {
                        left: 24,
                        right: 424,
                        top: 24,
                        bottom: 160,
                      },
                    }),
                  ],
                })
              : null,
            (0, W.jsx)(`circle`, { cx: p, cy: m, r: q, fill: Z }),
            v
              ? (0, W.jsx)(y, {
                  from: b,
                  to: x,
                  variant: `roundedArrowAccent`,
                  color: X,
                  arrowHeadLength: Math.min(4, _.lengthPx * 0.4),
                  arrowHeadHalfWidth: Math.min(4, _.lengthPx * 0.4),
                  label: !t && _.lengthPx >= 18 ? O : void 0,
                  labelColor: X,
                  labelClampBounds: {
                    left: 24,
                    right: 424,
                    top: 24,
                    bottom: 160,
                  },
                  "data-velocity-vector": `true`,
                })
              : null,
            t
              ? null
              : (0, W.jsx)(`foreignObject`, {
                  x: `48`,
                  y: `168`,
                  width: `352`,
                  height: `32`,
                  children: (0, W.jsx)(`div`, {
                    className: `text-token-text-secondary flex h-full items-center justify-center px-2 text-center text-xs font-semibold break-words`,
                    children: w,
                  }),
                }),
            (0, W.jsx)(y, {
              from: { x: J.potentialLeft, y: J.railY },
              to: { x: J.potentialLeft + J.width, y: J.railY },
              variant: `solidNeutral`,
              color: `var(--border-default)`,
              strokeWidth: 5,
              label: t ? void 0 : k,
              labelPlacement: `above`,
              labelOffsetPx: 32,
              labelColor: `var(--text-primary)`,
              labelClampBounds: { left: 24, right: 382, top: 168, bottom: 264 },
            }),
            (0, W.jsx)(y, {
              from: { x: J.potentialLeft, y: J.railY },
              to: { x: J.potentialLeft + J.width * h, y: J.railY },
              variant: `solidAccent`,
              color: Y,
              strokeWidth: 7,
            }),
            (0, W.jsx)(y, {
              from: { x: J.kineticLeft, y: J.railY },
              to: { x: J.kineticLeft + J.width, y: J.railY },
              variant: `solidNeutral`,
              color: `var(--border-default)`,
              strokeWidth: 5,
              label: t ? void 0 : A,
              labelPlacement: `above`,
              labelOffsetPx: 32,
              labelColor: `var(--text-primary)`,
              labelClampBounds: { left: 24, right: 382, top: 168, bottom: 264 },
            }),
            (0, W.jsx)(y, {
              from: { x: J.kineticLeft, y: J.railY },
              to: { x: J.kineticLeft + J.width * g, y: J.railY },
              variant: `solidAccent`,
              color: X,
              strokeWidth: 7,
            }),
          ],
        });
      }),
      (ie = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = N(e),
          a = t === `thumbnail`,
          s = B(i.startHeightMeters),
          c = n.formatMessage({
            id: `learningBlock.kineticPotentialEnergy.animationControlsLabel`,
            defaultMessage: `Ball motion and energy animation controls`,
          });
        return a
          ? (0, W.jsx)(`div`, {
              className: `h-full w-full`,
              children: (0, W.jsx)($, {
                state: s.getState(0.125),
                thumbnail: !0,
              }),
            })
          : (0, W.jsx)(`div`, {
              className: `h-full w-full`,
              children: (0, W.jsx)(o, {
                durationSeconds: s.cycleDurationSeconds,
                timeStepSeconds: 0.05,
                endPauseSeconds: 0.7,
                ariaLabel: c,
                children: ({ progress: e }) =>
                  (0, W.jsx)($, { state: s.getState(e), thumbnail: !1 }),
              }),
            });
      }));
  }))();
}
ae();
export {
  ne as KineticPotentialEnergyCaption,
  re as KineticPotentialEnergyControls,
  ie as KineticPotentialEnergyVisualization,
};
//# sourceMappingURL=visualization-5d9e73eaaaa2.js.map
