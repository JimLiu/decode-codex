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
import { i as m, r as h, t as g } from "./format-number-input-b026fe0339b2.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { i as y, r as b } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as ee,
  n as te,
  o as x,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ne, t as S } from "./learning-block-path-6cee608f096f.js";
import { n as C, t as w } from "./escape-latex-text-77b4ee5f398b.js";
import { n as T, t as E } from "./frequency-visual-motion-d3dd9a41bd37.js";
import { n as D, t as O } from "./type-dd26222ad182.js";
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      (k = i()),
      n(),
      te(),
      _(),
      u(),
      C(),
      T(),
      ne(),
      y(),
      o(),
      O(),
      m(),
      (A = a()),
      (j = { min: 0.2, max: 6, step: 0.1 }),
      (M = { width: 360, height: 140 }),
      (N = { cx: 72, cy: 70 }),
      (P = { startX: 134, width: 202, midY: 70, points: 96, amplitude: 32 }),
      (F = P.amplitude),
      (I = 21),
      (L = {
        width: 80,
        height: 80,
        orbitCx: 20,
        orbitCy: 40,
        orbitRadius: 13,
        waveStartX: 42,
        waveWidth: 30,
        waveAmplitude: 10,
      }),
      (R = { twoPi: Math.PI * 2, phaseSteps: 60 }),
      (z = {
        durationSeconds: 60,
        timeStepSeconds: 1 / 30,
        initialPhase: Math.PI / 4,
      }),
      (B = `var(--border-heavy)`),
      (V = `var(--bg-elevated-primary)`),
      (H = `var(--text-secondary)`),
      (U = (e, t, n = 2) =>
        g(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (W = D.parameters.frequency),
      (G = { baseMin: j.min, baseMax: j.max, step: j.step }),
      (K = (e) => R.twoPi * e),
      (q = (e) => ((e % R.twoPi) + R.twoPi) % R.twoPi),
      (J = (e, t, n) => P.midY - Math.sin(t + e * R.twoPi * n) * P.amplitude),
      (Y = (e) => {
        if (e <= 2 ** -52) return ``;
        let t = N.cx + I,
          n = N.cy,
          r = N.cx + I * Math.cos(e),
          i = N.cy - I * Math.sin(e),
          a = +(e > Math.PI);
        return `M ${t.toFixed(2)} ${n.toFixed(2)} A ${I.toFixed(2)} ${I.toFixed(2)} 0 ${a} 0 ${r.toFixed(2)} ${i.toFixed(2)}`;
      }),
      (X = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = h(a),
          { inputSelectorProps: s } = ee({
            allowed: W,
            control: G,
            onChange: (t) =>
              i(
                { ...e, frequency: t },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.frequency,
            valuesVersion: n,
          });
        return (0, A.jsx)(f, {
          screenReaderContent: (0, A.jsx)(A.Fragment, {
            children: (0, A.jsx)(t, {
              id: `learningBlock.angularFrequencyRelation.frequencySliderFUpdatesAngularFrequencyUsing`,
              defaultMessage: `Frequency slider f updates angular frequency using omega equals two pi times f.`,
            }),
          }),
          children: (0, A.jsx)(v, {
            inputs: [{ variable: `f`, unit: `Hz`, ...s, ...o }],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = x({ allowed: W, control: G, value: e.frequency }),
          i = w(U(t, n)),
          a = w(U(t, K(n)));
        return (0, A.jsx)(p, {
          children: (0, A.jsx)(d, {
            content: `\\omega=2\\pi(${i})=${a}\\,\\mathrm{rad/s}`,
            format: `katex`,
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: n = `standard` }) => {
        "use no forget";
        let i = r(),
          { safeValue: a } = x({ allowed: W, control: G, value: e.frequency }),
          o = K(a),
          c = 1 / a,
          { phaseSpeed: l, visibleCycles: u } = E(a),
          d = n === `thumbnail`,
          f = u,
          p = (0, k.useRef)({
            initialized: !1,
            time: 0,
            phase: z.initialPhase,
          }),
          m = i.formatMessage(
            {
              id: `learningBlock.angularFrequencyRelation.angularFrequencyRelationVisualizationFrequencyFIs`,
              defaultMessage: `Angular frequency relation visualization. Frequency f is {f, plural, one {# hertz} other {# hertz}} and angular frequency omega is {omega, plural, one {# radian per second} other {# radians per second}}. As frequency increases, more wave cycles fit across the display.`,
            },
            { f: Number(a.toFixed(2)), omega: Number(o.toFixed(2)) },
          ),
          h = (e) => {
            let t = p.current;
            if (!t.initialized)
              return ((t.initialized = !0), (t.time = e), t.phase);
            let n = e >= t.time ? e - t.time : z.durationSeconds - t.time + e;
            return ((t.time = e), (t.phase = q(t.phase + n * l)), t.phase);
          },
          g = (e) => {
            let n = q(e),
              r = N.cx + Math.cos(n) * F,
              i = N.cy - Math.sin(n) * F,
              a = Y(n),
              o = Array.from({ length: P.points + 1 }, (e, t) => {
                let r = t / P.points;
                return { x: P.startX + r * P.width, y: J(r, n, u) };
              }),
              s = J(0, n, u);
            return (0, A.jsxs)(`div`, {
              className: `flex h-full min-h-0 w-full min-w-0 items-center justify-center overflow-hidden px-4 py-2`,
              children: [
                (0, A.jsxs)(`svg`, {
                  width: `100%`,
                  height: `100%`,
                  viewBox: `0 0 ${M.width} ${M.height}`,
                  role: `img`,
                  "aria-label": m,
                  className: `h-full w-full max-w-[420px] min-w-0`,
                  children: [
                    (0, A.jsx)(`circle`, {
                      cx: N.cx,
                      cy: N.cy,
                      r: F,
                      fill: V,
                      stroke: B,
                      strokeWidth: 1.2,
                    }),
                    (0, A.jsx)(b, {
                      from: { x: N.cx, y: N.cy },
                      to: { x: N.cx + F, y: N.cy },
                      variant: `guideDashed`,
                      color: H,
                      opacity: 0.45,
                    }),
                    a
                      ? (0, A.jsx)(S, {
                          path: a,
                          variant: `solidNeutral`,
                          color: H,
                          strokeWidth: 1.4,
                          opacity: 0.85,
                        })
                      : null,
                    (0, A.jsx)(b, {
                      from: { x: N.cx, y: N.cy },
                      to: { x: r, y: i },
                      variant: `solidAccent`,
                      strokeWidth: 2.4,
                    }),
                    (0, A.jsx)(`circle`, {
                      cx: r,
                      cy: i,
                      r: 6.2,
                      fill: `var(--learning-block-accent)`,
                      opacity: 0.9,
                    }),
                    (0, A.jsx)(`circle`, {
                      cx: r,
                      cy: i,
                      r: 12,
                      fill: `var(--learning-block-accent)`,
                      fillOpacity: 0.14,
                    }),
                    (0, A.jsx)(b, {
                      from: { x: r, y: i },
                      to: { x: P.startX, y: s },
                      variant: `guideDashed`,
                      color: `var(--learning-block-accent)`,
                      opacity: 0.7,
                    }),
                    (0, A.jsx)(b, {
                      from: { x: P.startX, y: P.midY },
                      to: { x: P.startX + P.width, y: P.midY },
                      variant: `solidNeutral`,
                      color: B,
                    }),
                    (0, A.jsx)(S, {
                      points: o,
                      variant: `solidAccent`,
                      strokeWidth: 2.2,
                      opacity: 0.95,
                    }),
                    (0, A.jsx)(`circle`, {
                      cx: P.startX,
                      cy: s,
                      r: 5.8,
                      fill: `var(--learning-block-accent)`,
                      opacity: 0.92,
                    }),
                    (0, A.jsx)(b, {
                      from: { x: P.startX, y: P.midY },
                      to: { x: P.startX, y: s },
                      variant: `guideDashed`,
                      color: H,
                      opacity: 0.75,
                    }),
                  ],
                }),
                (0, A.jsxs)(`div`, {
                  className: `sr-only`,
                  children: [
                    (0, A.jsx)(t, {
                      id: `learningBlock.angularFrequencyRelation.frequencyAndAngularFrequencyAreLinkedBy`,
                      defaultMessage: `Frequency and angular frequency are linked by omega equals two pi f. Increasing f makes more cycles appear across the wave display.`,
                    }),
                    (0, A.jsx)(t, {
                      id: `learningBlock.angularFrequencyRelation.currentPeriodIsPeriodSecondsAndThe`,
                      defaultMessage: `Current period is {period, plural, one {# second} other {# seconds}} and the wave display shows {cycles, plural, one {# visual cycle} other {# visual cycles}}.`,
                      values: { period: c, cycles: f },
                    }),
                  ],
                }),
              ],
            });
          };
        if (d) {
          let e = Math.PI / 4,
            t = L.orbitCx + Math.cos(e) * L.orbitRadius,
            n = L.orbitCy - Math.sin(e) * L.orbitRadius,
            r = L.orbitCy - Math.sin(e) * L.waveAmplitude,
            i = Array.from({ length: 49 }, (t, n) => {
              let r = n / 48;
              return {
                x: L.waveStartX + r * L.waveWidth,
                y: L.orbitCy - Math.sin(e + r * R.twoPi * u) * L.waveAmplitude,
              };
            });
          return (0, A.jsx)(`div`, {
            className: `flex h-full min-h-0 w-full min-w-0 items-center justify-center overflow-hidden`,
            children: (0, A.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 ${L.width} ${L.height}`,
              role: `img`,
              "aria-label": m,
              className: `h-full w-full min-w-0`,
              children: [
                (0, A.jsx)(`circle`, {
                  cx: L.orbitCx,
                  cy: L.orbitCy,
                  r: L.orbitRadius,
                  fill: `none`,
                  stroke: B,
                  strokeWidth: 1.2,
                }),
                (0, A.jsx)(b, {
                  from: { x: L.orbitCx, y: L.orbitCy },
                  to: { x: t, y: n },
                  variant: `solidAccent`,
                  strokeWidth: 2.6,
                }),
                (0, A.jsx)(`circle`, {
                  cx: t,
                  cy: n,
                  r: 3.2,
                  fill: `var(--learning-block-accent)`,
                }),
                (0, A.jsx)(b, {
                  from: { x: t, y: n },
                  to: { x: L.waveStartX, y: r },
                  variant: `guideDashed`,
                  color: `var(--learning-block-accent)`,
                  opacity: 0.7,
                }),
                (0, A.jsx)(S, {
                  points: i,
                  variant: `solidAccent`,
                  strokeWidth: 2.4,
                }),
                (0, A.jsx)(`circle`, {
                  cx: L.waveStartX,
                  cy: r,
                  r: 2.8,
                  fill: `var(--learning-block-accent)`,
                }),
              ],
            }),
          });
        }
        return (0, A.jsx)(s, {
          ariaLabel: m,
          durationSeconds: z.durationSeconds,
          timeStepSeconds: z.timeStepSeconds,
          children: ({ time: e }) => g(h(e)),
        });
      }));
  }))();
}
$();
export {
  Z as AngularFrequencyRelationCaption,
  X as AngularFrequencyRelationControls,
  Q as AngularFrequencyRelationVisualization,
};
//# sourceMappingURL=visualization-e0cc402d3537.js.map
