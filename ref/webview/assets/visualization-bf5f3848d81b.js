import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { i as o, n as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { i as m, r as h, t as g } from "./format-number-input-b026fe0339b2.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as y,
  n as b,
  o as x,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import { n as w, t as T } from "./type-ac19101079c5.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (l(),
      (E = i()),
      n(),
      b(),
      _(),
      u(),
      s(),
      T(),
      m(),
      S(),
      (D = a()),
      (O = { min: 0.5, max: 10, step: 0.1, defaultValue: 2 }),
      (k = { min: 0.5, max: 10, step: 0.1, defaultValue: 3 }),
      (A = { width: 320, height: 220 }),
      (j = {
        paddingX: 20,
        pointStep: 3,
        baseAmplitude: 14,
        amplitudeRange: 26,
        minWavelengthPx: 56,
        maxWavelengthPx: 184,
        minCycles: 1.2,
        maxCycles: 7,
      }),
      (M = {
        maxDt: 0.05,
        basePhaseSpeed: 1.4,
        speedPhaseScale: 0.55,
        fastSpeed: 100,
        veryFastSpeed: 1e4,
        veryFastPhaseSpeed: 8.4,
        frameInterval: 1 / 30,
        twoPi: Math.PI * 2,
      }),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t) =>
        g(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (F = (e) => {
        if (!Number.isFinite(e))
          return e > 0 ? M.veryFastPhaseSpeed : M.basePhaseSpeed;
        let t = Math.max(e, 0),
          n = M.basePhaseSpeed + Math.sqrt(M.fastSpeed) * M.speedPhaseScale;
        return t <= M.fastSpeed
          ? M.basePhaseSpeed + Math.sqrt(t) * M.speedPhaseScale
          : n +
              N(
                Math.log(t / M.fastSpeed) /
                  Math.log(M.veryFastSpeed / M.fastSpeed),
                0,
                1,
              ) *
                (M.veryFastPhaseSpeed - n);
      }),
      (I = w.parameters.frequency),
      (L = w.parameters.wavelength),
      (R = { baseMin: O.min, baseMax: O.max, step: O.step }),
      (z = { baseMin: k.min, baseMax: k.max, step: k.step }),
      (B = (e, t, n, r, i) => t - Math.sin(i + M.twoPi * r * e) * n),
      (V = ({
        phase: e,
        midY: t,
        amplitude: n,
        cycles: r,
        amplitudeScale: i = 1,
        cycleScale: a = 1,
        phaseOffset: o = 0,
      }) => {
        let s = A.width,
          c = [],
          l = n * i,
          u = r * a;
        for (let n = 0; n <= s; n += j.pointStep) {
          let r = n / s,
            i = B(r, t, l, u, e + o);
          c.push(`${n.toFixed(2)},${i.toFixed(2)}`);
        }
        return c.join(` `);
      }),
      (H = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = x({ allowed: I, control: R, value: e.frequency }),
          { safeValue: i } = x({ allowed: L, control: z, value: e.wavelength });
        return (0, D.jsx)(p, {
          children: (0, D.jsx)(d, {
            content: `v=f\\lambda=${C(P(t, n))}\\times ${C(P(t, i))}=${C(P(t, n * i))}\\,\\text{m/s}`,
            format: `katex`,
          }),
        });
      }),
      (U = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = h(a),
          { inputSelectorProps: s } = y({
            allowed: I,
            control: R,
            onChange: (t) =>
              i(
                { ...e, frequency: t },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.frequency,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = y({
            allowed: L,
            control: z,
            onChange: (t) =>
              i(
                { ...e, wavelength: t },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.wavelength,
            valuesVersion: n,
          });
        return (0, D.jsx)(f, {
          screenReaderContent: (0, D.jsx)(D.Fragment, {
            children: (0, D.jsx)(t, {
              id: `learningBlock.waveSpeed.frequencyAndWavelengthSlidersUpdateWaveSpeed`,
              defaultMessage: `Frequency and wavelength sliders update wave speed using v equals f lambda.`,
            }),
          }),
          children: (0, D.jsx)(v, {
            inputs: [
              { variable: `f`, unit: `Hz`, ...s, ...o },
              { variable: `\\lambda`, unit: `m`, ...l, ...o },
            ],
          }),
        });
      }),
      (W = ({ values: e }) => {
        "use no forget";
        let t = r(),
          { bounds: n, safeValue: i } = x({
            allowed: I,
            control: R,
            value: e.frequency,
          }),
          { bounds: a, safeValue: s } = x({
            allowed: L,
            control: z,
            value: e.wavelength,
          }),
          c = i * s,
          l = N((s - a.min) / (a.max - a.min), 0, 1),
          u = A.height / 2,
          d = A.width,
          f = j.minWavelengthPx + l * (j.maxWavelengthPx - j.minWavelengthPx),
          p = d / f,
          m = N(p, j.minCycles, j.maxCycles),
          h = (0, E.useRef)(M.basePhaseSpeed),
          g = (0, E.useRef)(null),
          _ = (0, E.useRef)(0),
          v = (0, E.useRef)(0),
          y = (0, E.useRef)(0),
          [b, S] = (0, E.useState)(0),
          C = F(c),
          w = o();
        ((0, E.useEffect)(() => {
          h.current = C;
        }, [C]),
          (0, E.useEffect)(() => {
            if (!w) return;
            let e = (t) => {
              let n = v.current,
                r = n === 0 ? 1 / 60 : (t - n) / 1e3,
                i = N(r, 0, M.maxDt);
              if (
                ((v.current = t),
                (y.current += i),
                y.current >= M.frameInterval)
              ) {
                let e = y.current;
                y.current = 0;
                let t = e * h.current,
                  n = (_.current + t) % M.twoPi;
                ((_.current = n), S(n));
              }
              g.current = requestAnimationFrame(e);
            };
            return (
              (g.current = requestAnimationFrame(e)),
              () => {
                g.current !== null &&
                  (cancelAnimationFrame(g.current), (g.current = null));
              }
            );
          }, [w]));
        let T = V({ phase: b, midY: u, amplitude: 28, cycles: m }),
          O = f,
          k = (Math.PI / 2 - b) / M.twoPi,
          H = (j.paddingX / d) * m,
          U = Math.ceil(H - k),
          W = N(((k + U) / m) * d, j.paddingX, d - O - j.paddingX),
          G = W + O,
          K = u + 28 + 26,
          q = 0.72,
          J = d * 0.22,
          Y = B(J / d, u, 28, m, b),
          X = t.formatMessage({
            id: `learningBlock.waveSpeed.observationPointLabel`,
            defaultMessage: `observation point`,
          }),
          Z = t.formatMessage(
            {
              id: `learningBlock.waveSpeed.animatedWaveSpeedVisualizationFrequencyFIs`,
              defaultMessage: `Animated wave speed visualization. Frequency f is {f} hertz. Wavelength lambda is {l} meters. Speed v equals {v} meters per second. The wavelength span connects consecutive crests, and the marked observation point stays at a fixed horizontal position while the wave passes it.`,
            },
            { f: P(t, i), l: P(t, s), v: P(t, c) },
          );
        return (0, D.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          children: (0, D.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${A.width} ${A.height}`,
            preserveAspectRatio: `none`,
            overflow: `hidden`,
            role: `img`,
            "aria-label": Z,
            className: `h-full w-full`,
            children: [
              (0, D.jsx)(`defs`, {
                children: (0, D.jsxs)(`linearGradient`, {
                  id: `wave-speed-gradient`,
                  x1: `0%`,
                  x2: `100%`,
                  y1: `0%`,
                  y2: `0%`,
                  children: [
                    (0, D.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--learning-block-accent)`,
                      stopOpacity: `0.65`,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `55%`,
                      stopColor: `var(--learning-block-accent)`,
                      stopOpacity: `1`,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--text-tertiary)`,
                      stopOpacity: `0.5`,
                    }),
                  ],
                }),
              }),
              (0, D.jsx)(`polyline`, {
                points: T,
                fill: `none`,
                stroke: `url(#wave-speed-gradient)`,
                strokeWidth: 1.25,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
              }),
              (0, D.jsx)(`line`, {
                x1: W,
                y1: K,
                x2: W,
                y2: B(W / d, u, 28, m, b),
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 0.75,
                strokeOpacity: q,
                strokeDasharray: `2 2`,
              }),
              (0, D.jsx)(`line`, {
                x1: G,
                y1: K,
                x2: G,
                y2: B(G / d, u, 28, m, b),
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 0.75,
                strokeOpacity: q,
                strokeDasharray: `2 2`,
              }),
              (0, D.jsx)(`circle`, {
                cx: W,
                cy: B(W / d, u, 28, m, b),
                r: 2.75,
                fill: `var(--learning-block-accent)`,
              }),
              (0, D.jsx)(`circle`, {
                cx: G,
                cy: B(G / d, u, 28, m, b),
                r: 2.75,
                fill: `var(--learning-block-accent)`,
              }),
              (0, D.jsx)(`line`, {
                x1: W,
                y1: K,
                x2: G,
                y2: K,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1,
                strokeOpacity: q,
                strokeDasharray: `2 2`,
              }),
              (0, D.jsx)(`line`, {
                x1: W,
                y1: K - 4,
                x2: W,
                y2: K + 4,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.25,
                strokeOpacity: q,
              }),
              (0, D.jsx)(`line`, {
                x1: G,
                y1: K - 4,
                x2: G,
                y2: K + 4,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.25,
                strokeOpacity: q,
              }),
              (0, D.jsx)(`text`, {
                x: (W + G) / 2,
                y: K - 10,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                fillOpacity: 0.85,
                className: `text-[10px]`,
                children: `λ`,
              }),
              (0, D.jsx)(`line`, {
                x1: J,
                y1: 22,
                x2: J,
                y2: A.height - 22,
                stroke: `var(--text-tertiary)`,
                strokeWidth: 0.75,
                strokeOpacity: 0.55,
                strokeDasharray: `2 3`,
              }),
              (0, D.jsx)(`circle`, {
                cx: J,
                cy: Y,
                r: 5,
                fill: `var(--learning-block-accent)`,
                fillOpacity: 1,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
              }),
              (0, D.jsx)(`text`, {
                x: J + 7,
                y: 25,
                fill: `var(--text-secondary)`,
                className: `text-[9px]`,
                children: X,
              }),
            ],
          }),
        });
      }));
  }))();
}
G();
export {
  H as WaveSpeedCaption,
  U as WaveSpeedControls,
  W as WaveSpeedVisualization,
};
//# sourceMappingURL=visualization-bf5f3848d81b.js.map
