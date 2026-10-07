import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, r as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import {
  i as m,
  o as h,
  r as g,
  t as _,
} from "./format-number-input-b026fe0339b2.js";
import { r as v, t as y } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as b,
  n as ee,
  o as x,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as te,
  c as w,
  i as T,
  n as E,
  o as D,
  r as O,
  s as ne,
  t as re,
} from "./circuit-diagram-2fdf51cd7b8e.js";
import {
  i as ie,
  n as k,
  r as ae,
} from "./resistor-comparison-cc070edadd95.js";
import { n as A, t as j } from "./type-1994a14ca218.js";
var M,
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
  oe,
  J,
  Y,
  X,
  se,
  Z,
  Q,
  $,
  ce,
  le,
  ue,
  de,
  fe;
function pe() {
  return (pe = e(() => {
    (l(),
      (M = i()),
      n(),
      ee(),
      v(),
      u(),
      ie(),
      w(),
      o(),
      j(),
      m(),
      S(),
      (N = a()),
      (P = { min: 1, max: 30, step: 0.5, defaultValue: 8 }),
      (F = { min: 1, max: 24, step: 0.5, defaultValue: 12 }),
      (I = A.parameters.r1),
      (L = A.parameters.r2),
      (R = A.parameters.r3),
      (z = A.parameters.voltage),
      (B = { baseMin: P.min, baseMax: P.max, step: P.step }),
      (V = { baseMin: F.min, baseMax: F.max, step: F.step }),
      (H = `var(--text-primary)`),
      (U = 3.4),
      (W = 4),
      (G = { x: 44, y: 58 }),
      (K = { x: 316, y: 58 }),
      (q = { x: 44, y: 192 }),
      (oe = { x: 316, y: 192 }),
      (J = [110, 198, 286].map((e) => ({
        from: { x: e, y: 86 },
        to: { x: e, y: 164 },
      }))),
      (Y = F.defaultValue / P.defaultValue),
      (X = J.map(({ from: e, to: t }) => [
        [{ x: e.x, y: G.y }, e],
        [t, { x: t.x, y: q.y }],
      ])),
      (se = J.map((e, t) => {
        let n = J[t - 1],
          r = n == null ? G : { x: n.from.x, y: G.y },
          i = n == null ? q : { x: n.to.x, y: q.y };
        return [
          { type: `wire`, points: [r, { x: e.from.x, y: G.y }] },
          { type: `wire`, points: [{ x: e.to.x, y: q.y }, i] },
        ];
      })),
      (Z = (e, t) =>
        _(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (Q = (e, t, n) => (Number.isFinite(e) ? Math.min(Math.max(e, t), n) : t)),
      ($ = (e) => {
        let { r1: t, r2: n, r3: r, voltage: i } = e,
          a = 1 / t + 1 / n + 1 / r,
          o = a > 0 ? 1 / a : 0,
          s = [i / t, i / n, i / r];
        return {
          r1: t,
          r2: n,
          r3: r,
          voltage: i,
          req: o,
          currents: s,
          totalCurrent: s[0] + s[1] + s[2],
        };
      }),
      (ce = ({ values: e }) => {
        let t = r(),
          n = Q(e.r1, I.min, I.max),
          i = Q(e.r2, L.min, L.max),
          a = Q(e.r3, R.min, R.max),
          o = Q(e.voltage, z.min, z.max),
          { req: s, totalCurrent: c } = $({ r1: n, r2: i, r3: a, voltage: o }),
          l = `\\frac{1}{R_T}=\\frac{1}{${C(Z(t, n))}}+\\frac{1}{${C(Z(t, i))}}+\\frac{1}{${C(Z(t, a))}}\\Rightarrow R_T=${C(Z(t, s))}\\,\\Omega`;
        return (0, N.jsxs)(p, {
          children: [
            (0, N.jsx)(d, { content: l, format: `katex` }),
            (0, N.jsx)(d, {
              content: `I_T = \\frac{V}{R_T} = \\frac{${C(Z(t, o))}}{${C(Z(t, s))}} = ${C(Z(t, c))}\\,\\text{A}`,
              format: `katex`,
            }),
          ],
        });
      }),
      (le = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = g(a),
          { inputSelectorProps: s } = b({
            allowed: I,
            control: B,
            onChange: (e) =>
              i(
                (t) => ({ ...t, r1: e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.r1,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = b({
            allowed: L,
            control: B,
            onChange: (e) =>
              i(
                (t) => ({ ...t, r2: e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.r2,
            valuesVersion: n,
          }),
          { inputSelectorProps: u } = b({
            allowed: R,
            control: B,
            onChange: (e) =>
              i(
                (t) => ({ ...t, r3: e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.r3,
            valuesVersion: n,
          }),
          { inputSelectorProps: d } = b({
            allowed: z,
            control: V,
            onChange: (e) =>
              i(
                (t) => ({ ...t, voltage: e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.voltage,
            valuesVersion: n,
          });
        return (0, N.jsx)(f, {
          screenReaderContent: (0, N.jsx)(N.Fragment, {
            children: (0, N.jsx)(t, {
              id: `learningBlock.resistorsInParallelEquivalent.parallelResistorSlidersUpdateEquivalentResistanceAnd`,
              defaultMessage: `Parallel resistor sliders update equivalent resistance and branch currents.`,
            }),
          }),
          children: (0, N.jsx)(y, {
            inputs: [
              { variable: `R_1`, unit: `Ω`, ...s, ...o },
              { variable: `R_2`, unit: `Ω`, ...l, ...o },
              { variable: `R_3`, unit: `Ω`, ...u, ...o },
              { variable: `V`, unit: `V`, ...d, ...o },
            ],
          }),
        });
      }),
      (ue = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { animationTargetRef: a, animationsEnabled: o } = s({ enabled: !i }),
          { bounds: c, safeValue: l } = x({
            allowed: I,
            control: B,
            value: e.r1,
          }),
          { bounds: u, safeValue: d } = x({
            allowed: L,
            control: B,
            value: e.r2,
          }),
          { bounds: f, safeValue: p } = x({
            allowed: R,
            control: B,
            value: e.r3,
          }),
          { safeValue: m } = x({ allowed: z, control: V, value: e.voltage }),
          {
            req: g,
            currents: _,
            totalCurrent: v,
          } = $({ r1: l, r2: d, r3: p, voltage: m }),
          y = [l, d, p],
          b = [c, u, f],
          ee = k(_, Y),
          S = [v, _[1] + _[2], _[2]],
          C = k(S, Y),
          w = ae(y, b).map(ne),
          ie = J.map((e, t) => [
            { type: `wire`, points: X[t][0] },
            { type: `resistor`, ...e, waveCount: w[t] },
            { type: `wire`, points: X[t][1] },
          ]),
          A = Math.min(m / F.max, 1),
          j = n.formatMessage(
            {
              id: `learningBlock.resistorsInParallelEquivalent.parallelResistorVisualizationEquivalentResistanceIsReq`,
              defaultMessage: `Parallel resistor visualization. Equivalent resistance is {reqCount, plural, one {{req} ohm} other {{req} ohms}}, source voltage is {vCount, plural, one {{v} volt} other {{v} volts}}, total current is {itCount, plural, one {{it} ampere} other {{it} amperes}}, and branch currents are {i1}, {i2}, and {i3} amperes. Moving pulses show conventional current, not electron motion.`,
            },
            {
              reqCount: h(g, { maximumFractionDigits: 2 }),
              vCount: h(m, { maximumFractionDigits: 2 }),
              itCount: h(v, { maximumFractionDigits: 2 }),
              req: Z(n, g),
              v: Z(n, m),
              it: Z(n, v),
              i1: Z(n, _[0]),
              i2: Z(n, _[1]),
              i3: Z(n, _[2]),
            },
          ),
          M = n.formatMessage({
            id: `learningBlock.resistorsInParallelEquivalent.parallelResistorThumbnail`,
            defaultMessage: `Static parallel resistor circuit with three branches and a battery.`,
          });
        return (0, N.jsx)(`div`, {
          className: i
            ? `flex h-full w-full items-center justify-center p-1 [contain:inline-size_layout_paint]`
            : `flex aspect-[3/2] w-full items-center justify-center p-4 [contain:inline-size_layout_paint]`,
          children: (0, N.jsxs)(`svg`, {
            ref: a,
            width: `100%`,
            height: `100%`,
            viewBox: i ? `28 42 306 164` : `0 0 360 240`,
            role: `img`,
            "aria-label": i ? M : j,
            className: i
              ? `h-full max-h-[270px] max-w-[400px]`
              : `max-h-[270px] max-w-[400px]`,
            children: [
              (0, N.jsx)(D, { points: [G, K], stroke: H, strokeWidth: U }),
              (0, N.jsx)(D, { points: [q, oe], stroke: H, strokeWidth: U }),
              (0, N.jsx)(re, {
                from: G,
                to: q,
                voltageRatio: A,
                stroke: H,
                strokeWidth: U,
              }),
              J.map((e, t) =>
                (0, N.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, N.jsx)(D, {
                        points: X[t][0],
                        stroke: H,
                        strokeWidth: U,
                      }),
                      (0, N.jsx)(te, {
                        ...e,
                        waveCount: w[t],
                        stroke: H,
                        strokeWidth: W,
                      }),
                      (0, N.jsx)(D, {
                        points: X[t][1],
                        stroke: H,
                        strokeWidth: U,
                      }),
                      (0, N.jsx)(O, {
                        at: { x: e.from.x, y: G.y },
                        fill: H,
                        radius: 4.2,
                      }),
                      (0, N.jsx)(O, {
                        at: { x: e.to.x, y: q.y },
                        fill: H,
                        radius: 4.2,
                      }),
                    ],
                  },
                  t,
                ),
              ),
              se.map((e, t) =>
                (0, N.jsx)(
                  E,
                  { segments: e, amperageRatio: C[t], animated: o },
                  `rail-${t}`,
                ),
              ),
              ie.map((e, t) =>
                (0, N.jsx)(
                  E,
                  { segments: e, amperageRatio: ee[t], animated: o },
                  `branch-${t}`,
                ),
              ),
              !i &&
                (0, N.jsxs)(N.Fragment, {
                  children: [
                    J.map(({ from: e }, t) =>
                      (0, N.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, N.jsxs)(T, {
                              at: { x: e.x, y: 46 },
                              fill: `var(--text-primary)`,
                              className: `text-[10px] font-semibold`,
                              children: [`R`, t + 1, ` = `, Z(n, y[t]), ` Ω`],
                            }),
                            (0, N.jsxs)(T, {
                              at: { x: e.x, y: 214 },
                              fill: `var(--text-primary)`,
                              className: `text-[10px] font-medium`,
                              children: [`I`, t + 1, ` = `, Z(n, _[t]), ` A`],
                            }),
                          ],
                        },
                        t,
                      ),
                    ),
                    (0, N.jsxs)(T, {
                      at: { x: 180, y: 22 },
                      fill: `var(--text-primary)`,
                      className: `text-[11px] font-semibold`,
                      children: [`I_T = `, Z(n, v), ` A`],
                    }),
                    (0, N.jsxs)(T, {
                      at: { x: 44, y: 232 },
                      fill: `var(--text-primary)`,
                      className: `text-[10px] font-semibold`,
                      children: [`V = `, Z(n, m), ` V`],
                    }),
                  ],
                }),
            ],
          }),
        });
      }),
      (de = (0, M.memo)(ue)),
      (fe = ({ values: e, presentationMode: t }) => {
        "use forget";
        return (0, N.jsx)(de, { values: e, presentationMode: t });
      }));
  }))();
}
pe();
export {
  ce as ResistorsInParallelEquivalentCaption,
  le as ResistorsInParallelEquivalentControls,
  fe as ResistorsInParallelEquivalentVisualization,
};
//# sourceMappingURL=visualization-91de6a76cd00.js.map
