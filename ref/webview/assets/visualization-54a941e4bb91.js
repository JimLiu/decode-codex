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
  n as x,
  o as S,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as C, t as w } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as ee,
  c as T,
  i as E,
  n as te,
  o as ne,
  s as D,
  t as O,
} from "./circuit-diagram-2fdf51cd7b8e.js";
import {
  i as re,
  r as ie,
  t as ae,
} from "./resistor-comparison-cc070edadd95.js";
import { n as k, t as oe } from "./type-ff1e86d5dbe7.js";
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      (A = i()),
      n(),
      x(),
      v(),
      u(),
      re(),
      T(),
      o(),
      oe(),
      m(),
      C(),
      (j = a()),
      (M = ({ values: e }) => {
        let t = r(),
          n = V(e.r1, F.min, F.max),
          i = V(e.r2, I.min, I.max),
          a = V(e.r3, L.min, L.max),
          o = `R_T=${w(q(t, n))}+${w(q(t, i))}+${w(q(t, a))}=${w(q(t, n + i + a))}\\,\\Omega`;
        return (0, j.jsx)(p, {
          children: (0, j.jsx)(d, { content: o, format: `katex` }),
        });
      }),
      (N = { min: 1, max: 30, step: 0.5, defaultValue: 8 }),
      (P = { min: 1, max: 24, step: 0.5, defaultValue: 12 }),
      (F = k.parameters.r1),
      (I = k.parameters.r2),
      (L = k.parameters.r3),
      (R = k.parameters.voltage),
      (z = { baseMin: N.min, baseMax: N.max, step: N.step }),
      (B = { baseMin: P.min, baseMax: P.max, step: P.step }),
      (V = (e, t, n) => Math.min(Math.max(e, t), n)),
      (H = { x: 42, y: 102 }),
      (U = { x: 42, y: 138 }),
      (W = [
        { from: { x: 72, y: 76 }, to: { x: 130, y: 76 } },
        { from: { x: 154, y: 76 }, to: { x: 212, y: 76 } },
        { from: { x: 236, y: 76 }, to: { x: 294, y: 76 } },
      ]),
      (G = P.defaultValue / (N.defaultValue * W.length)),
      (K = [
        [H, { x: 42, y: 76 }, W[0].from],
        [W[0].to, W[1].from],
        [W[1].to, W[2].from],
        [W[2].to, { x: 318, y: 76 }, { x: 318, y: 174 }, { x: 42, y: 174 }, U],
      ]),
      (q = (e, t) =>
        _(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (J = (e) => {
        let { r1: t, r2: n, r3: r, voltage: i } = e,
          a = t + n + r,
          o = a > 0 ? i / a : 0;
        return {
          r1: t,
          r2: n,
          r3: r,
          voltage: i,
          req: a,
          current: o,
          drops: [o * t, o * n, o * r],
        };
      }),
      (Y = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = g(a),
          { inputSelectorProps: s } = b({
            allowed: F,
            control: z,
            onChange: (e) =>
              i(
                (t) => ({ ...t, r1: e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.r1,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = b({
            allowed: I,
            control: z,
            onChange: (e) =>
              i(
                (t) => ({ ...t, r2: e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.r2,
            valuesVersion: n,
          }),
          { inputSelectorProps: u } = b({
            allowed: L,
            control: z,
            onChange: (e) =>
              i(
                (t) => ({ ...t, r3: e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.r3,
            valuesVersion: n,
          }),
          { inputSelectorProps: d } = b({
            allowed: R,
            control: B,
            onChange: (e) =>
              i(
                (t) => ({ ...t, voltage: e }),
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.voltage,
            valuesVersion: n,
          });
        return (0, j.jsx)(f, {
          screenReaderContent: (0, j.jsx)(j.Fragment, {
            children: (0, j.jsx)(t, {
              id: `learningBlock.resistorsInSeriesEquivalent.seriesResistorSlidersUpdateEquivalentResistanceLoop`,
              defaultMessage: `Series resistor sliders update equivalent resistance, loop current, and voltage drops.`,
            }),
          }),
          children: (0, j.jsx)(y, {
            inputs: [
              { variable: `R_1`, unit: `Ω`, ...s, ...o },
              { variable: `R_2`, unit: `Ω`, ...l, ...o },
              { variable: `R_3`, unit: `Ω`, ...u, ...o },
              { variable: `V`, unit: `V`, ...d, ...o },
            ],
          }),
        });
      }),
      (X = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { animationTargetRef: a, animationsEnabled: o } = s({ enabled: !i }),
          { bounds: c, safeValue: l } = S({
            allowed: F,
            control: z,
            value: e.r1,
          }),
          { bounds: u, safeValue: d } = S({
            allowed: I,
            control: z,
            value: e.r2,
          }),
          { bounds: f, safeValue: p } = S({
            allowed: L,
            control: z,
            value: e.r3,
          }),
          { safeValue: m } = S({ allowed: R, control: B, value: e.voltage }),
          {
            req: g,
            current: _,
            drops: v,
          } = J({ r1: l, r2: d, r3: p, voltage: m }),
          y = ae(_, G),
          b = V(m / P.max, 0, 1),
          x = [l, d, p],
          C = ie(x, [c, u, f]).map(D),
          w = [
            { type: `wire`, points: K[0] },
            { type: `resistor`, ...W[0], waveCount: C[0] },
            { type: `wire`, points: K[1] },
            { type: `resistor`, ...W[1], waveCount: C[1] },
            { type: `wire`, points: K[2] },
            { type: `resistor`, ...W[2], waveCount: C[2] },
            { type: `wire`, points: K[3] },
          ],
          T = n.formatMessage(
            {
              id: `learningBlock.resistorsInSeriesEquivalent.seriesResistorVisualizationEquivalentResistanceIsReq`,
              defaultMessage: `Series resistor visualization. Equivalent resistance is {reqCount, plural, one {{req} ohm} other {{req} ohms}}. Source voltage is {vCount, plural, one {{v} volt} other {{v} volts}} and loop current is {iCount, plural, one {{i} ampere} other {{i} amperes}}. Moving pulses show conventional current, not electron motion.`,
            },
            {
              reqCount: h(g, { maximumFractionDigits: 2 }),
              vCount: h(m, { maximumFractionDigits: 2 }),
              iCount: h(_, { maximumFractionDigits: 2 }),
              req: q(n, g),
              v: q(n, m),
              i: q(n, _),
            },
          );
        return (0, j.jsx)(`div`, {
          className: i
            ? `flex h-full w-full items-center justify-center p-4 [contain:inline-size_layout_paint]`
            : `flex aspect-[3/2] w-full items-center justify-center p-4 [contain:inline-size_layout_paint]`,
          children: (0, j.jsxs)(`svg`, {
            ref: a,
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 360 240`,
            role: `img`,
            "aria-label": T,
            className: i
              ? `h-full max-h-[260px] max-w-[390px]`
              : `max-h-[260px] max-w-[390px]`,
            children: [
              K.map((e, t) => (0, j.jsx)(ne, { points: e }, t)),
              (0, j.jsx)(O, { from: H, to: U, voltageRatio: b }),
              W.map((e, t) => (0, j.jsx)(ee, { ...e, waveCount: C[t] }, t)),
              (0, j.jsx)(te, { segments: w, amperageRatio: y, animated: o }),
              !i &&
                (0, j.jsxs)(j.Fragment, {
                  children: [
                    W.map(({ from: e, to: t }, r) => {
                      let i = (e.x + t.x) / 2;
                      return (0, j.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, j.jsxs)(E, {
                              at: { x: i, y: 50 },
                              children: [`R`, r + 1, ` = `, q(n, x[r]), ` Ω`],
                            }),
                            (0, j.jsxs)(E, {
                              at: { x: i, y: 106 },
                              className: `text-[9px]`,
                              children: [`V`, r + 1, ` = `, q(n, v[r]), ` V`],
                            }),
                          ],
                        },
                        r,
                      );
                    }),
                    (0, j.jsxs)(E, {
                      at: { x: 42, y: 202 },
                      className: `text-[9px] font-medium`,
                      children: [`V = `, q(n, m), ` V`],
                    }),
                    (0, j.jsxs)(E, {
                      at: { x: 180, y: 202 },
                      fill: `var(--text-primary)`,
                      className: `text-[11px] font-semibold`,
                      children: [`I = `, q(n, _), ` A`],
                    }),
                  ],
                }),
            ],
          }),
        });
      }),
      (Z = (0, A.memo)(X)),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        return (0, j.jsx)(Z, { values: e, presentationMode: t });
      }));
  }))();
}
$();
export {
  M as ResistorsInSeriesEquivalentCaption,
  Y as ResistorsInSeriesEquivalentControls,
  Q as ResistorsInSeriesEquivalentVisualization,
};
//# sourceMappingURL=visualization-54a941e4bb91.js.map
