import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./visualization-animations-af8398eaaec2.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import {
  c as p,
  d as m,
  g as h,
  i as g,
  o as _,
  r as v,
  t as y,
} from "./format-number-input-b026fe0339b2.js";
import { r as b, t as x } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as S,
  i as C,
  n as w,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as T, t as E } from "./escape-latex-text-77b4ee5f398b.js";
import { n as D, t as O } from "./type-4b769e1efbb8.js";
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (c(),
      n(),
      O(),
      b(),
      m(),
      w(),
      l(),
      a(),
      T(),
      g(),
      (k = i()),
      (A = D.parameters.voltage),
      (j = D.parameters.resistance),
      (M = { baseMin: 0, baseMax: 24, step: 0.5 }),
      (N = { baseMin: 0.5, baseMax: 20, step: 0.5 }),
      (P = `V_s`),
      (F = `R`),
      (I = [0, 0.33, 0.66]),
      (L = { fontVariantNumeric: `tabular-nums` }),
      (R = (e, t, n) => Math.min(Math.max(e, t), n)),
      (z = (e, t) =>
        y(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (B = (e, t) => {
        let n = h(t, 2),
          r = Math.max(1, p(n, 2));
        return y(e, n, {
          maximumFractionDigits: r,
          minimumFractionDigits: r,
          useGrouping: !1,
        });
      }),
      (V = (e, t) =>
        y(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2,
          useGrouping: !1,
        })),
      (H = (e, t) => {
        let { current: n, resistance: r, voltage: i } = W(t);
        return `I=\\frac{${E(B(e, i))}\\,\\mathrm{V}}{${E(B(e, r))}\\,\\Omega}=${E(V(e, n))}\\,\\mathrm{A}`;
      }),
      (U = (e, t) => C(e, t)),
      (W = (e) => {
        let t = U(e.resistance, j),
          n;
        return (
          (n = Number.isFinite(e.voltage)
            ? U(e.voltage, A)
            : Number.isFinite(e.current)
              ? U((e.current ?? 0) * t, A)
              : A.defaultValue),
          { current: n / t, resistance: t, voltage: n }
        );
      }),
      (G = ({ values: e }) => {
        let t = r(),
          n = H(t, e);
        return (0, k.jsx)(f, {
          children: (0, k.jsx)(u, { content: n, format: `katex` }),
        });
      }),
      (K = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = v(a),
          { resistance: c, voltage: l } = W(e),
          { inputSelectorProps: u } = S({
            allowed: A,
            control: M,
            onChange: (e) => {
              i(
                (t) => ({ ...t, voltage: e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: l,
            valuesVersion: n,
          }),
          { inputSelectorProps: f } = S({
            allowed: j,
            control: N,
            onChange: (e) => {
              i(
                (t) => ({ ...t, resistance: e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: c,
            valuesVersion: n,
          }),
          p = u.value,
          m = f.value;
        return (0, k.jsx)(d, {
          screenReaderContent: (0, k.jsx)(k.Fragment, {
            children: (0, k.jsx)(t, {
              id: `learningBlock.ohmsLaw.sourceVoltageInVoltsDrivesTheSame`,
              defaultMessage: `Source voltage in volts drives the same loop current through the whole one-resistor circuit, and resistance in ohms limits that current, using Ohm's law. The interactive controls focus on a teaching-friendly range and can expand for seeded examples. The resistor's inner pipe narrows as a visual cue for higher resistance, not as a literal mechanical clamp. The blue arrow and resistor markers are qualitative conventional current cues, not microscopic charge-speed measurements. In this one-resistor model, the source voltage equals the resistor voltage drop; heating, power limits, and non-ohmic behavior are not shown.`,
            }),
          }),
          children: (0, k.jsx)(x, {
            inputs: [
              { variable: P, unit: `V`, displayValue: p, ...u, ...o },
              { variable: F, unit: `Ω`, displayValue: m, ...f, ...o },
            ],
          }),
        });
      }),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { current: a, resistance: s, voltage: c } = W(e),
          l = c > 0,
          u = M.baseMax / N.baseMin / 4,
          d = a > 0 ? Math.sqrt(R(a / u, 0, 1)) : 0,
          f =
            N.baseMax === N.baseMin
              ? 0
              : R((s - N.baseMin) / (N.baseMax - N.baseMin), 0, 1),
          p = { width: 260, height: 220 },
          m = 3.6 + (1 - f) * 4.9,
          h = [
            `M 100 69.5`,
            `C 118 69.5`,
            `120 ${78 - m}`,
            `138 ${78 - m}`,
            `C 156 ${78 - m}`,
            `158 69.5`,
            `176 69.5`,
            `L 176 86.5`,
            `C 158 86.5`,
            `156 ${78 + m}`,
            `138 ${78 + m}`,
            `C 120 ${78 + m}`,
            `118 86.5`,
            `100 86.5`,
            `Z`,
          ].join(` `),
          g = a > 0,
          v = 3.4 - d * 2.5,
          y = 0.24 + d * 0.58,
          b = 1.2 + d * 0.7,
          x = 100 + b + 2,
          S = 176 - b - 2,
          C = a > 0 ? 0.34 + d * 0.66 : 0,
          w = 1 + d * 1,
          T = 102 + 72 * (0.24 + d * 0.76),
          E = 3.2 + d * 1.8,
          D = T - E,
          O = !i,
          A = l ? 1 : 0.34,
          j = n.formatMessage(
            {
              id: `learningBlock.ohmsLaw.ohmSLawVisualizationForAnIdeal`,
              defaultMessage: `Ohm's law visualization for an ideal ohmic resistor in a one-resistor circuit with a variable DC source. Current I is {iCount, plural, one {{i} ampere} other {{i} amperes}} everywhere in the loop. Resistance R is {rCount, plural, one {{r} ohm} other {{r} ohms}}. Source voltage is {vCount, plural, one {{v} volt} other {{v} volts}}. The resistor's inner pipe narrows as a visual cue for higher resistance, not as a literal clamp. The blue arrow and resistor markers show relative conventional current.`,
            },
            {
              iCount: _(a, { maximumFractionDigits: 2 }),
              rCount: _(s, { maximumFractionDigits: 2 }),
              vCount: _(c, { maximumFractionDigits: 2 }),
              i: z(n, a),
              r: z(n, s),
              v: z(n, c),
            },
          ),
          P = n.formatMessage(
            { id: `6f3v7U`, defaultMessage: `I = {i} A` },
            { i: V(n, a) },
          ),
          F = n.formatMessage(
            { id: `iPBp8+`, defaultMessage: `{v} V` },
            { v: B(n, c) },
          ),
          H = n.formatMessage(
            { id: `6rlJtk`, defaultMessage: `R = {r} Ω` },
            { r: B(n, s) },
          ),
          U = n.formatMessage({ id: `l9g+Wt`, defaultMessage: `+` }),
          G = n.formatMessage({ id: `9e3HDl`, defaultMessage: `-` });
        return (0, k.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${p.width} ${p.height}`,
          preserveAspectRatio: `xMidYMid meet`,
          role: `img`,
          "aria-label": j,
          className: i ? `h-full max-h-none w-full` : `h-auto w-full`,
          style: { aspectRatio: `${p.width} / ${p.height}` },
          children: [
            (0, k.jsxs)(`g`, {
              fill: `none`,
              stroke: `var(--text-secondary)`,
              strokeLinecap: `butt`,
              strokeLinejoin: `round`,
              opacity: 0.62,
              children: [
                (0, k.jsx)(`path`, {
                  d: `M 41 95 L 41 78 L 92 78`,
                  strokeWidth: 2.4,
                }),
                (0, k.jsx)(`path`, {
                  d: `M 184 78 L 226 78 L 226 170 L 41 170 L 41 159`,
                  strokeWidth: 2.4,
                }),
              ],
            }),
            (0, k.jsx)(`rect`, {
              x: 34,
              y: 95,
              width: 14,
              height: 6,
              rx: 1.5,
              fill: `var(--text-primary)`,
              opacity: 0.78,
            }),
            (0, k.jsx)(`rect`, {
              x: 24,
              y: 101,
              width: 34,
              height: 58,
              rx: 5,
              fill: `var(--bg-secondary)`,
              stroke: `var(--text-primary)`,
              strokeWidth: 2,
              opacity: 0.9,
            }),
            O
              ? (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsxs)(`text`, {
                      x: 14,
                      y: 64,
                      fill: `var(--text-secondary)`,
                      fontSize: 8,
                      textAnchor: `start`,
                      style: L,
                      children: [
                        (0, k.jsx)(`tspan`, { children: `V` }),
                        (0, k.jsx)(`tspan`, {
                          baselineShift: `sub`,
                          fontSize: 5.6,
                          children: `s`,
                        }),
                        (0, k.jsx)(`tspan`, { children: ` = ${F}` }),
                      ],
                    }),
                    (0, k.jsx)(`text`, {
                      x: 41,
                      y: 120,
                      fill: `var(--text-primary)`,
                      fontSize: 10,
                      fontWeight: 600,
                      textAnchor: `middle`,
                      opacity: A,
                      children: U,
                    }),
                    (0, k.jsx)(`text`, {
                      x: 41,
                      y: 147,
                      fill: `var(--text-primary)`,
                      fontSize: 10,
                      fontWeight: 600,
                      textAnchor: `middle`,
                      opacity: A,
                      children: G,
                    }),
                  ],
                })
              : null,
            (0, k.jsx)(`rect`, {
              x: 92,
              y: 61,
              width: 92,
              height: 34,
              rx: 4,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: 1.4,
            }),
            (0, k.jsx)(`path`, {
              d: h,
              fill: `var(--learning-block-accent)`,
              fillOpacity: 0.04,
              stroke: `var(--text-secondary)`,
              strokeOpacity: 0.18 + f * 0.12,
              strokeWidth: 0.9,
            }),
            g
              ? (0, k.jsx)(`g`, {
                  children: I.map((e) =>
                    (0, k.jsx)(
                      `circle`,
                      {
                        cx: x + e * (S - x),
                        cy: 78,
                        r: b,
                        fill: `var(--learning-block-accent)`,
                        opacity: y,
                        children: (0, k.jsx)(o, {
                          attributeName: `cx`,
                          values: `${x};${S}`,
                          dur: `${v.toFixed(2)}s`,
                          begin: `-${(e * v).toFixed(2)}s`,
                          repeatCount: `indefinite`,
                        }),
                      },
                      e,
                    ),
                  ),
                })
              : null,
            O
              ? (0, k.jsx)(`text`, {
                  x: 138,
                  y: 109,
                  fill: `var(--text-secondary)`,
                  fontSize: 8.5,
                  textAnchor: `middle`,
                  style: L,
                  children: H,
                })
              : null,
            O
              ? (0, k.jsxs)(k.Fragment, {
                  children: [
                    g
                      ? (0, k.jsxs)(`g`, {
                          opacity: C,
                          children: [
                            (0, k.jsx)(`line`, {
                              x1: 102,
                              y1: 45,
                              x2: D,
                              y2: 45,
                              stroke: `var(--learning-block-accent)`,
                              strokeWidth: w,
                              strokeLinecap: `round`,
                            }),
                            (0, k.jsx)(`polygon`, {
                              points: `${T},45 ${T - E},${45 - E * 0.68} ${T - E},${45 + E * 0.68}`,
                              fill: `var(--learning-block-accent)`,
                            }),
                          ],
                        })
                      : null,
                    (0, k.jsx)(`text`, {
                      x: 138,
                      y: 35,
                      fill: `var(--text-secondary)`,
                      fontSize: 8,
                      textAnchor: `middle`,
                      style: L,
                      children: P,
                    }),
                  ],
                })
              : null,
            i && a > 0.02
              ? (0, k.jsxs)(`g`, {
                  opacity: C,
                  children: [
                    (0, k.jsx)(`line`, {
                      x1: 102,
                      y1: 45,
                      x2: D,
                      y2: 45,
                      stroke: `var(--learning-block-accent)`,
                      strokeWidth: w,
                      strokeLinecap: `round`,
                    }),
                    (0, k.jsx)(`polygon`, {
                      points: `${T},45 ${T - E},${45 - E * 0.68} ${T - E},${45 + E * 0.68}`,
                      fill: `var(--learning-block-accent)`,
                    }),
                  ],
                })
              : null,
          ],
        });
      }));
  }))();
}
J();
export { G as OhmsLawCaption, K as OhmsLawControls, q as OhmsLawVisualization };
//# sourceMappingURL=visualization-1e4cae98becb.js.map
