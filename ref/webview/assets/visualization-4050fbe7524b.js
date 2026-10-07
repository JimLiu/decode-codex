import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
import { i as p, o as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as ee } from "./learning-block-stroke-9948196f3e51.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as b,
  t as x,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { i as S, n as C, r as w, t as T } from "./model-f5d8a0ad0545.js";
var E,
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
  Q;
function $() {
  return ($ = e(() => {
    (p(),
      c(),
      (E = r()),
      t(),
      l(),
      h(),
      v(),
      b(),
      _(),
      a(),
      S(),
      (D = i()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--text-tertiary)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = 0.05),
      (F = 4),
      (I = { width: 360, height: 220, padding: 0 }),
      (L = { width: 360, height: 126, padding: 0 }),
      (R = [
        { x: 54, y: 35, dx: 19, dy: 13, phase: 0.1 },
        { x: 96, y: 57, dx: 25, dy: 16, phase: 1.2 },
        { x: 139, y: 35, dx: 31, dy: 14, phase: 2.3 },
        { x: 180, y: 58, dx: 38, dy: 12, phase: 3.5 },
        { x: 72, y: 80, dx: 22, dy: 11, phase: 4.4 },
        { x: 158, y: 80, dx: 34, dy: 11, phase: 5.5 },
      ]),
      (z = Array.from({ length: T.max - T.min + 1 }, (e, t) => {
        let n = T.min + t;
        return { x: n, y: w(n) * 100 };
      })),
      (B = (e, t, n) => Math.min(Math.max(e, t), n)),
      (V = (e, t, n) => e + (t - e) * n),
      (H = (e) => F / e),
      (U = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.enzymeAndTemperature.formattedTemperature`,
            defaultMessage: `{temperatureCelsius} {unit}`,
          },
          { temperatureCelsius: e.formatNumber(t), unit: `°C` },
        )),
      (W = (e, t) => {
        switch (t) {
          case `cold`:
            return e.formatMessage({
              id: `learningBlock.enzymeAndTemperature.state.cold`,
              defaultMessage: `slow substrate motion and low reaction rate`,
            });
          case `warming`:
            return e.formatMessage({
              id: `learningBlock.enzymeAndTemperature.state.warming`,
              defaultMessage: `faster substrate motion and rising reaction rate`,
            });
          case `optimal`:
            return e.formatMessage({
              id: `learningBlock.enzymeAndTemperature.state.optimal`,
              defaultMessage: `fast substrate motion in the effective range`,
            });
          case `denaturing`:
            return e.formatMessage({
              id: `learningBlock.enzymeAndTemperature.state.denaturing`,
              defaultMessage: `very fast molecular motion while the enzyme denatures`,
            });
          case `denatured`:
            return e.formatMessage({
              id: `learningBlock.enzymeAndTemperature.state.denatured`,
              defaultMessage: `very fast molecular motion but little enzyme activity`,
            });
        }
      }),
      (G = (e, t) => {
        let n = C(e),
          r = U(t, n.temperatureCelsius),
          i = t.formatNumber(n.relativeActivity, {
            style: `percent`,
            maximumFractionDigits: 0,
          });
        switch (n.state) {
          case `cold`:
            return {
              descriptor: t.formatMessage({
                id: `learningBlock.enzymeAndTemperature.caption.coldDescriptor`,
                defaultMessage: `Low temperature`,
              }),
              explanation: t.formatMessage(
                {
                  id: `learningBlock.enzymeAndTemperature.caption.coldExplanation`,
                  defaultMessage: `At {temperature}, substrate molecules move slowly, so the modeled reaction rate is lower ({activity}).`,
                },
                { temperature: r, activity: i },
              ),
            };
          case `warming`:
            return {
              descriptor: t.formatMessage({
                id: `learningBlock.enzymeAndTemperature.caption.warmingDescriptor`,
                defaultMessage: `Increasing temperature`,
              }),
              explanation: t.formatMessage(
                {
                  id: `learningBlock.enzymeAndTemperature.caption.warmingExplanation`,
                  defaultMessage: `At {temperature}, increasing temperature speeds substrate motion and raises the modeled reaction rate toward the effective range ({activity}).`,
                },
                { temperature: r, activity: i },
              ),
            };
          case `optimal`:
            return {
              descriptor: t.formatMessage({
                id: `learningBlock.enzymeAndTemperature.caption.optimalDescriptor`,
                defaultMessage: `Effective range`,
              }),
              explanation: t.formatMessage(
                {
                  id: `learningBlock.enzymeAndTemperature.caption.optimalExplanation`,
                  defaultMessage: `At {temperature}, fast substrate motion supports an effective enzyme and the modeled reaction rate reaches {activity}.`,
                },
                { temperature: r, activity: i },
              ),
            };
          case `denaturing`:
            return {
              descriptor: t.formatMessage({
                id: `learningBlock.enzymeAndTemperature.caption.denaturingDescriptor`,
                defaultMessage: `Excessive temperature`,
              }),
              explanation: t.formatMessage(
                {
                  id: `learningBlock.enzymeAndTemperature.caption.denaturingExplanation`,
                  defaultMessage: `At {temperature}, molecules still move very fast, but excessive heat denatures the enzyme and activity falls to {activity}.`,
                },
                { temperature: r, activity: i },
              ),
            };
          case `denatured`:
            return {
              descriptor: t.formatMessage({
                id: `learningBlock.enzymeAndTemperature.caption.denaturedDescriptor`,
                defaultMessage: `Denatured enzyme`,
              }),
              explanation: t.formatMessage(
                {
                  id: `learningBlock.enzymeAndTemperature.caption.denaturedExplanation`,
                  defaultMessage: `At {temperature}, molecules still move very fast, but the denatured enzyme has lost most of its activity ({activity}).`,
                },
                { temperature: r, activity: i },
              ),
            };
        }
      }),
      (K = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = G(e, t);
        return (0, D.jsxs)(f, {
          children: [
            (0, D.jsx)(u, { variant: `title`, children: r.descriptor }),
            (0, D.jsx)(u, { children: r.explanation }),
          ],
        });
      }),
      (q = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = C(e),
          a = r.formatMessage({
            id: `learningBlock.enzymeAndTemperature.temperatureLabel`,
            defaultMessage: `Temperature`,
          });
        return (0, D.jsx)(d, {
          children: (0, D.jsx)(g, {
            inputs: [
              {
                variable: a,
                variableFormat: `text`,
                unit: `°C`,
                min: T.min,
                max: T.max,
                step: T.step,
                value: i.temperatureCelsius,
                ariaLabel: a,
                onChange: (e) => {
                  (0, E.startTransition)(() => {
                    t(
                      { temperatureCelsius: e },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (J = (e) => {
        let t = Math.floor(e),
          n = z.filter((e) => e.x <= t);
        return (e > t && n.push({ x: e, y: w(e) * 100 }), n);
      }),
      (Y = (e) => {
        let t = B(e, 0, 1);
        return [
          `M ${V(256, 247, t)} ${V(202, 208, t)}`,
          `C ${V(283, 295, t)} ${V(190, 198, t)}, ${V(319, 315, t)} ${V(205, 224, t)}, ${V(322, 326, t)} ${V(235, 232, t)}`,
          `C ${V(325, 306, t)} ${V(264, 274, t)}, ${V(299, 318, t)} ${V(284, 287, t)}, ${V(270, 258, t)} ${V(281, 292, t)}`,
          `C ${V(240, 222, t)} ${V(278, 282, t)}, ${V(220, 230, t)} ${V(258, 246, t)}, ${V(222, 213, t)} ${V(232, 226, t)}`,
          `C ${V(224, 219, t)} ${V(216, 205, t)}, ${V(237, 242, t)} ${V(205, 197, t)}, ${V(256, 247, t)} ${V(202, 208, t)} Z`,
        ].join(` `);
      }),
      (X = ({ animated: e, isThumbnail: t, metrics: r, time: i }) => {
        let a = n(),
          o = (0, E.useId)().replace(/:/g, ``),
          s = (r.molecularSpeed - 0.45) / (2.2 - 0.45),
          c = 0.58 + B(s, 0, 1) * 0.42,
          l = Y(r.denaturedFraction),
          u = V(225, 241, r.denaturedFraction),
          d = V(224, 238, r.denaturedFraction),
          f = V(12, 5, r.denaturedFraction),
          p = V(11, 16, r.denaturedFraction),
          h = B(r.relativeActivity * 1.15, 0, 1),
          g = h >= 0.08,
          _ = a.formatMessage({
            id: `learningBlock.enzymeAndTemperature.substrateLabel`,
            defaultMessage: `Substrate molecules`,
          }),
          v = a.formatMessage({
            id: `learningBlock.enzymeAndTemperature.enzymeLabel`,
            defaultMessage: `Enzyme`,
          }),
          y = a.formatMessage(
            {
              id: `learningBlock.enzymeAndTemperature.molecularDescription`,
              defaultMessage: `Molecular view at {temperature}: {state}. Substrate speed is {speedCount, plural, one {{speed} cycle per second} other {{speed} cycles per second}}.`,
            },
            {
              speedCount: m(r.molecularSpeed, { maximumFractionDigits: 2 }),
              temperature: U(a, r.temperatureCelsius),
              state: W(a, r.state),
              speed: a.formatNumber(r.molecularSpeed, {
                maximumFractionDigits: 2,
              }),
            },
          );
        return (0, D.jsxs)(`div`, {
          className: `text-token-text-primary flex h-full w-full flex-col`,
          "data-molecular-motion": e ? `animated` : `static`,
          "data-molecular-speed": r.molecularSpeed.toFixed(3),
          "data-molecular-thumbnail": t ? `true` : `false`,
          children: [
            t
              ? null
              : (0, D.jsxs)(`div`, {
                  className: `text-token-text-secondary grid h-5 grid-cols-2 items-center text-center text-xs`,
                  children: [
                    (0, D.jsx)(`span`, { children: _ }),
                    (0, D.jsx)(`span`, { children: v }),
                  ],
                }),
            (0, D.jsxs)(`svg`, {
              className: `min-h-0 w-full flex-1`,
              viewBox: `0 0 384 104`,
              role: `img`,
              "aria-label": y,
              children: [
                (0, D.jsx)(`defs`, {
                  children: (0, D.jsx)(`clipPath`, {
                    id: `${o}-substrate-clip`,
                    children: (0, D.jsx)(`rect`, {
                      x: 24,
                      y: 8,
                      width: 214,
                      height: 88,
                      rx: 12,
                    }),
                  }),
                }),
                (0, D.jsx)(`g`, {
                  clipPath: `url(#${o}-substrate-clip)`,
                  children: R.slice(0, t ? 4 : R.length).map((e, t) => {
                    let n = e.phase + i * r.molecularSpeed * Math.PI * 2,
                      a = e.x + Math.cos(n) * e.dx * c,
                      o = e.y + Math.sin(n + t * 0.7) * e.dy * c;
                    return (0, D.jsx)(
                      `circle`,
                      {
                        "data-substrate-particle": t,
                        cx: a,
                        cy: o,
                        r: 6,
                        fill: A,
                      },
                      t,
                    );
                  }),
                }),
                (0, D.jsxs)(`g`, {
                  transform: `translate(70 -134) scale(0.72)`,
                  children: [
                    (0, D.jsx)(`path`, { d: l, fill: k, opacity: 0.88 }),
                    (0, D.jsx)(`ellipse`, {
                      cx: u,
                      cy: d,
                      rx: f,
                      ry: p,
                      fill: N,
                    }),
                    g
                      ? (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsx)(`circle`, {
                              cx: u - f + 1,
                              cy: d,
                              r: 8,
                              fill: A,
                              opacity: h,
                            }),
                            [
                              [-9, -13, -12, -20],
                              [-13, 0, -22, 0],
                              [-7, 12, -11, 19],
                            ].map(([e, t, n, r], i) =>
                              (0, D.jsx)(
                                ee,
                                {
                                  from: { x: u + e, y: d + t },
                                  to: { x: u + n, y: d + r },
                                  variant: `solidAccent`,
                                  color: j,
                                  strokeWidth: 2.6,
                                  opacity: h,
                                },
                                i,
                              ),
                            ),
                          ],
                        })
                      : null,
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (Z = ({ metrics: e }) => {
        let t = n().formatMessage({
            id: `learningBlock.enzymeAndTemperature.animationControlsLabel`,
            defaultMessage: `Substrate molecule motion controls`,
          }),
          r = H(e.molecularSpeed);
        return (0, D.jsx)(
          o,
          {
            durationSeconds: r,
            timeStepSeconds: P,
            ariaLabel: t,
            controlPosition: `center-end`,
            children: ({ isPlaying: t, time: n }) =>
              (0, D.jsx)(`div`, {
                className: `h-full w-full`,
                children: (0, D.jsx)(X, {
                  animated: t,
                  isThumbnail: !1,
                  metrics: e,
                  time: n,
                }),
              }),
          },
          e.temperatureCelsius,
        );
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, E.useDeferredValue)(e),
          a = C(i),
          o = t === `thumbnail`,
          s = a.relativeActivity * 100,
          c = J(a.temperatureCelsius),
          l = r.formatMessage(
            {
              id: `learningBlock.enzymeAndTemperature.activityAxis`,
              defaultMessage: `Enzyme activity ({unit})`,
            },
            { unit: `%` },
          ),
          u = r.formatMessage(
            {
              id: `learningBlock.enzymeAndTemperature.temperatureAxis`,
              defaultMessage: `Temperature ({unit})`,
            },
            { unit: `°C` },
          ),
          d = r.formatMessage(
            {
              id: `learningBlock.enzymeAndTemperature.visualizationDescription`,
              defaultMessage: `Enzyme activity plot at {temperature}, with activity at {activity}. The molecular view shows {state}.`,
            },
            {
              temperature: U(r, a.temperatureCelsius),
              activity: r.formatNumber(a.relativeActivity, {
                style: `percent`,
                maximumFractionDigits: 0,
              }),
              state: W(r, a.state),
            },
          ),
          f = [
            {
              id: `full-activity-curve`,
              kind: `polyline`,
              points: z,
              stroke: M,
              strokeWidth: 3,
              opacity: 0.38,
            },
            {
              id: `active-activity-curve`,
              kind: `polyline`,
              points: c,
              stroke: O,
              strokeWidth: 3,
            },
          ],
          p = [
            {
              x: a.temperatureCelsius,
              y: s,
              appearance: {
                fill: j,
                stroke: N,
                strokeWidth: 2,
                radius: o ? 4 : 5,
              },
            },
          ],
          m =
            a.temperatureCelsius === T.min
              ? []
              : [
                  {
                    from: { x: a.temperatureCelsius, y: 0 },
                    to: { x: a.temperatureCelsius, y: s },
                    kind: `guide`,
                    stroke: j,
                    strokeWidth: 1.2,
                    strokeDasharray: `4 4`,
                    opacity: 0.75,
                  },
                ],
          h = (0, D.jsx)(y, {
            ...x(t),
            canvasSize: o ? L : I,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: T.min, xMax: T.max, yMin: 0, yMax: 100 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: f,
            points: p,
            segments: m,
            ariaLabel: d,
            showCoordinateTooltip: !1,
            formatCoordinateValue: (e) =>
              r.formatNumber(e, { maximumFractionDigits: 0 }),
            xAxisLabel: o ? void 0 : u,
            yAxisLabel: o ? void 0 : l,
          });
        return o
          ? (0, D.jsxs)(`div`, {
              className: `text-token-text-primary flex h-full w-full flex-col justify-center gap-1 overflow-hidden`,
              children: [
                h,
                (0, D.jsx)(`div`, {
                  className: `h-[82px]`,
                  children: (0, D.jsx)(X, {
                    animated: !1,
                    isThumbnail: !0,
                    metrics: a,
                    time: H(a.molecularSpeed),
                  }),
                }),
              ],
            })
          : (0, D.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full flex-col`,
              children: [
                h,
                (0, D.jsx)(`div`, {
                  className: `border-token-border-default h-[134px] border-t`,
                  children: (0, D.jsx)(Z, { metrics: a }),
                }),
              ],
            });
      }));
  }))();
}
$();
export {
  K as EnzymeAndTemperatureCaption,
  q as EnzymeAndTemperatureControls,
  Q as EnzymeAndTemperatureVisualization,
};
//# sourceMappingURL=visualization-4050fbe7524b.js.map
