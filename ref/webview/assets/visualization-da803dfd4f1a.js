import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as ee,
} from "./control-panel-8a714d48e044.js";
import { r as te, t as ne } from "./input-selector-group-55b516b8b3e2.js";
import { i as re, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { a as m, n as ie } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as h, t as ae } from "./type-8a9437331f93.js";
var oe, se, g, _, v, y, ce, b, le, x, S;
function C() {
  return (C = e(() => {
    (ae(),
      (oe = { baseMin: 0, baseMax: 160, step: 1 }),
      (se = { baseMin: 0, baseMax: 80, step: 1 }),
      ({
        alveolarOxygenPartialPressureMmHg: g,
        bloodOxygenPartialPressureMmHg: _,
        alveolarCarbonDioxidePartialPressureMmHg: v,
        bloodCarbonDioxidePartialPressureMmHg: y,
      } = h.parameters),
      (ce = (e, t, n) => Math.min(Math.max(e, t), n)),
      (b = (e, t, n, r) => (Number.isFinite(e) ? ce(e ?? t, n, r) : t)),
      (le = (e) => ({
        alveolarOxygenPartialPressureMmHg: b(
          e.alveolarOxygenPartialPressureMmHg,
          g.defaultValue,
          g.min,
          g.max,
        ),
        bloodOxygenPartialPressureMmHg: b(
          e.bloodOxygenPartialPressureMmHg,
          _.defaultValue,
          _.min,
          _.max,
        ),
        alveolarCarbonDioxidePartialPressureMmHg: b(
          e.alveolarCarbonDioxidePartialPressureMmHg,
          v.defaultValue,
          v.min,
          v.max,
        ),
        bloodCarbonDioxidePartialPressureMmHg: b(
          e.bloodCarbonDioxidePartialPressureMmHg,
          y.defaultValue,
          y.min,
          y.max,
        ),
      })),
      (x = (e, t) => {
        let n = e - t;
        return {
          alveolarPressure: e,
          bloodPressure: t,
          difference: n,
          absoluteDifference: Math.abs(n),
          direction:
            n > 0
              ? `alveolus-to-blood`
              : n < 0
                ? `blood-to-alveolus`
                : `balanced`,
        };
      }),
      (S = (e) => {
        let t = le(e);
        return {
          safeValues: t,
          oxygen: x(
            t.alveolarOxygenPartialPressureMmHg,
            t.bloodOxygenPartialPressureMmHg,
          ),
          carbonDioxide: x(
            t.alveolarCarbonDioxidePartialPressureMmHg,
            t.bloodCarbonDioxidePartialPressureMmHg,
          ),
        };
      }));
  }))();
}
var w,
  T,
  E,
  D,
  O,
  k,
  ue,
  de,
  fe,
  A,
  pe,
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
  me,
  W,
  he,
  ge,
  _e,
  ve,
  ye,
  be,
  G,
  K,
  q,
  xe,
  J,
  Y,
  Se,
  Ce,
  we,
  X,
  Z,
  Q,
  $,
  Te;
function Ee() {
  return (Ee = e(() => {
    (l(),
      (w = i()),
      n(),
      ie(),
      u(),
      te(),
      re(),
      o(),
      ae(),
      C(),
      (T = a()),
      (E = `O₂`),
      (D = `CO₂`),
      (O = `mm Hg`),
      (k = `→`),
      (ue = 448),
      (de = 304),
      (fe = 288),
      (A = 224),
      (pe = 112),
      (j = 128),
      (M = 144),
      (N = 228),
      (P = 184),
      (F = 264),
      (I = `M 32 234 C 80 194 128 194 176 226 C 208 250 240 250 272 226 C 320 194 368 194 416 234 A 14 14 0 0 1 416 262 C 368 222 320 222 272 254 C 240 278 208 278 176 254 C 128 222 80 222 32 262 A 14 14 0 0 1 32 234 Z`),
      (L = [
        { x: 80, y: 221, rotation: -16 },
        { x: 128, y: 219, rotation: 16 },
        { x: 320, y: 219, rotation: -16 },
        { x: 368, y: 221, rotation: 16 },
      ]),
      (R = `var(--blue-500, #0b84d8)`),
      (z = `var(--orange-500, #d66a00)`),
      (B = `var(--red-800, #8f1d2c)`),
      (V = `var(--red-500, #d83b45)`),
      (H = `var(--red-700, #a82731)`),
      (U = 4),
      (me = 3.2),
      (W = 2.4),
      (he = 12),
      (ge = 0.68),
      (_e = h.parameters.alveolarOxygenPartialPressureMmHg),
      (ve = h.parameters.bloodOxygenPartialPressureMmHg),
      (ye = h.parameters.alveolarCarbonDioxidePartialPressureMmHg),
      (be = h.parameters.bloodCarbonDioxidePartialPressureMmHg),
      (G = (e) => ({ baseMin: e.baseMin, baseMax: e.baseMax, step: e.step })),
      (K = G(oe)),
      (q = G(se)),
      (xe = (e, t, n) =>
        Array.from(e).length * n * ge > t
          ? { textLength: t, lengthAdjust: `spacingAndGlyphs` }
          : {}),
      (J = ({ children: e, maxWidth: t, ...n }) =>
        (0, T.jsx)(`text`, {
          ...n,
          className: `text-xs font-semibold`,
          ...xe(e, t, he),
          children: e,
        })),
      (Y = (e, t) =>
        t === `alveolus-to-blood`
          ? e.formatMessage(
              {
                id: `learningBlock.lungGasGradient.captionAlveolusToBlood`,
                defaultMessage: `alveolus {arrow} blood`,
              },
              { arrow: k },
            )
          : t === `blood-to-alveolus`
            ? e.formatMessage(
                {
                  id: `learningBlock.lungGasGradient.captionBloodToAlveolus`,
                  defaultMessage: `blood {arrow} alveolus`,
                },
                { arrow: k },
              )
            : e.formatMessage({
                id: `learningBlock.lungGasGradient.captionBalanced`,
                defaultMessage: `no net diffusion`,
              })),
      (Se = (e, t) =>
        t === `alveolus-to-blood`
          ? e.formatMessage({
              id: `learningBlock.lungGasGradient.spokenAlveolusToBlood`,
              defaultMessage: `the alveolus to the blood`,
            })
          : e.formatMessage({
              id: `learningBlock.lungGasGradient.spokenBloodToAlveolus`,
              defaultMessage: `the blood to the alveolus`,
            })),
      (Ce = (e, t) => {
        let n = S(e);
        return t.formatMessage(
          {
            id: `learningBlock.lungGasGradient.captionSummary`,
            defaultMessage: `{oxygen}: {oxygenDirection}; {carbonDioxide}: {carbonDioxideDirection}.`,
          },
          {
            oxygen: E,
            oxygenDirection: Y(t, n.oxygen.direction),
            carbonDioxide: D,
            carbonDioxideDirection: Y(t, n.carbonDioxide.direction),
          },
        );
      }),
      (we = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, T.jsx)(ee, {
          children: (0, T.jsx)(d, { children: Ce(e, t) }),
        });
      }),
      (X = (e, t, n) =>
        n.direction === `balanced`
          ? e.formatMessage(
              {
                id: `learningBlock.lungGasGradient.balancedSentence`,
                defaultMessage: `{gas} is balanced: both sides are {pressure} {unit}, so there is no net diffusion.`,
              },
              { gas: t, pressure: n.alveolarPressure, unit: O },
            )
          : e.formatMessage(
              {
                id: `learningBlock.lungGasGradient.directionSentence`,
                defaultMessage: `{gas} has net diffusion from {direction}, from {highPressure} to {lowPressure} {unit}.`,
              },
              {
                gas: t,
                direction: Se(e, n.direction),
                highPressure: Math.max(n.alveolarPressure, n.bloodPressure),
                lowPressure: Math.min(n.alveolarPressure, n.bloodPressure),
                unit: O,
              },
            )),
      (Z = (e, t, n) =>
        t === `alveolus`
          ? e.formatMessage(
              {
                id: `learningBlock.lungGasGradient.alveolusGasControlLabel`,
                defaultMessage: `{gas} in alveolus`,
              },
              { gas: n },
            )
          : e.formatMessage(
              {
                id: `learningBlock.lungGasGradient.bloodGasControlLabel`,
                defaultMessage: `{gas} in blood`,
              },
              { gas: n },
            )),
      (Q = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          { inputSelectorProps: o } = m({
            allowed: _e,
            control: K,
            onChange: (e) => {
              (0, w.startTransition)(() => {
                i(
                  (t) => ({ ...t, alveolarOxygenPartialPressureMmHg: e }),
                  c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            options: { maxFractionDigits: 0 },
            value: e.alveolarOxygenPartialPressureMmHg,
            valuesVersion: n,
          }),
          { inputSelectorProps: s } = m({
            allowed: ve,
            control: K,
            onChange: (e) => {
              (0, w.startTransition)(() => {
                i(
                  (t) => ({ ...t, bloodOxygenPartialPressureMmHg: e }),
                  c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            options: { maxFractionDigits: 0 },
            value: e.bloodOxygenPartialPressureMmHg,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = m({
            allowed: ye,
            control: q,
            onChange: (e) => {
              (0, w.startTransition)(() => {
                i(
                  (t) => ({
                    ...t,
                    alveolarCarbonDioxidePartialPressureMmHg: e,
                  }),
                  c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            options: { maxFractionDigits: 0 },
            value: e.alveolarCarbonDioxidePartialPressureMmHg,
            valuesVersion: n,
          }),
          { inputSelectorProps: u } = m({
            allowed: be,
            control: q,
            onChange: (e) => {
              (0, w.startTransition)(() => {
                i(
                  (t) => ({ ...t, bloodCarbonDioxidePartialPressureMmHg: e }),
                  c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            options: { maxFractionDigits: 0 },
            value: e.bloodCarbonDioxidePartialPressureMmHg,
            valuesVersion: n,
          });
        return (0, T.jsx)(f, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.lungGasGradient.controlsDescription`,
            defaultMessage: `Use the four sliders to change oxygen and carbon dioxide partial pressure in the alveolus and blood.`,
          }),
          children: (0, T.jsx)(ne, {
            inputs: [
              {
                variable: Z(a, `alveolus`, E),
                variableFormat: `text`,
                unit: O,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.lungGasGradient.alveolarOxygenControl`,
                  defaultMessage: `Oxygen partial pressure in the alveolus`,
                }),
                ...o,
              },
              {
                variable: Z(a, `blood`, E),
                variableFormat: `text`,
                unit: O,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.lungGasGradient.bloodOxygenControl`,
                  defaultMessage: `Oxygen partial pressure in entering blood`,
                }),
                ...s,
              },
              {
                variable: Z(a, `alveolus`, D),
                variableFormat: `text`,
                unit: O,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.lungGasGradient.alveolarCarbonDioxideControl`,
                  defaultMessage: `Carbon dioxide partial pressure in the alveolus`,
                }),
                ...l,
              },
              {
                variable: Z(a, `blood`, D),
                variableFormat: `text`,
                unit: O,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.lungGasGradient.bloodCarbonDioxideControl`,
                  defaultMessage: `Carbon dioxide partial pressure in entering blood`,
                }),
                ...u,
              },
            ],
          }),
        });
      }),
      ($ = ({ gradient: e, x: t, color: n, label: i, showMagnitude: a }) => {
        let o = r(),
          c = e.direction === `alveolus-to-blood`,
          l = e.direction === `balanced`,
          u = c ? M : N,
          d = c ? N : M,
          f = o.formatMessage(
            {
              id: `learningBlock.lungGasGradient.pressureDifferenceLabel`,
              defaultMessage: `Δp {difference}`,
            },
            { difference: e.absoluteDifference },
          );
        return (0, T.jsxs)(`g`, {
          "data-gas-arrow": i,
          children: [
            (0, T.jsx)(`text`, {
              x: t,
              y: a ? pe : j,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: n,
              children: i,
            }),
            a
              ? (0, T.jsx)(J, {
                  x: t,
                  y: j,
                  textAnchor: `middle`,
                  fill: n,
                  maxWidth: 64,
                  "aria-label": o.formatMessage(
                    {
                      id: `learningBlock.lungGasGradient.pressureDifferenceAriaLabel`,
                      defaultMessage: `{gas} partial pressure difference: {difference} {unit}`,
                    },
                    { gas: i, difference: e.absoluteDifference, unit: O },
                  ),
                  children: f,
                })
              : null,
            l
              ? (0, T.jsxs)(`g`, {
                  "data-visual-element": `balanced-gas-line`,
                  children: [
                    (0, T.jsx)(p, {
                      "data-learning-block-stroke": ``,
                      from: { x: t, y: 186 },
                      to: { x: t, y: 152 },
                      variant: `roundedArrowAccent`,
                      color: n,
                      strokeWidth: U,
                      opacity: 0.68,
                      arrowHeadLength: 8,
                      arrowHeadHalfWidth: 6,
                    }),
                    (0, T.jsx)(p, {
                      "data-learning-block-stroke": ``,
                      from: { x: t, y: 186 },
                      to: { x: t, y: 220 },
                      variant: `roundedArrowAccent`,
                      color: n,
                      strokeWidth: U,
                      opacity: 0.68,
                      arrowHeadLength: 8,
                      arrowHeadHalfWidth: 6,
                    }),
                  ],
                })
              : (0, T.jsxs)(`g`, {
                  children: [
                    (0, T.jsx)(p, {
                      "data-visual-element": `gas-arrow-line`,
                      "data-learning-block-stroke": ``,
                      from: { x: t, y: u },
                      to: { x: t, y: d },
                      variant: `roundedArrowAccent`,
                      color: n,
                      strokeWidth: U,
                      opacity: 0.9,
                      arrowHeadLength: 8,
                      arrowHeadHalfWidth: 6,
                    }),
                    [0, 1, 2].map((e) =>
                      (0, T.jsxs)(
                        `circle`,
                        {
                          cx: t,
                          cy: u,
                          r: me,
                          fill: n,
                          children: [
                            (0, T.jsx)(s, {
                              attributeName: `cy`,
                              values: `${u};${d}`,
                              dur: `${W}s`,
                              begin: `${(-e * W) / 3}s`,
                              repeatCount: `indefinite`,
                            }),
                            (0, T.jsx)(s, {
                              attributeName: `opacity`,
                              values: `0;0.9;0.9;0`,
                              dur: `${W}s`,
                              begin: `${(-e * W) / 3}s`,
                              repeatCount: `indefinite`,
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  ],
                }),
          ],
        });
      }),
      (Te = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, w.useDeferredValue)(e),
          a = S(i),
          o = (0, w.useId)().replace(/:/g, ``),
          s = t === `thumbnail`,
          c = `${o}-blood-gradient`,
          l =
            a.oxygen.direction === `alveolus-to-blood`
              ? B
              : a.oxygen.direction === `blood-to-alveolus`
                ? V
                : H,
          u =
            a.oxygen.direction === `alveolus-to-blood`
              ? V
              : a.oxygen.direction === `blood-to-alveolus`
                ? B
                : H,
          d = n.formatMessage({
            id: `learningBlock.lungGasGradient.oxygenName`,
            defaultMessage: `Oxygen`,
          }),
          f = n.formatMessage({
            id: `learningBlock.lungGasGradient.carbonDioxideName`,
            defaultMessage: `Carbon dioxide`,
          }),
          ee = n.formatMessage({
            id: `learningBlock.lungGasGradient.alveolusLabel`,
            defaultMessage: `Alveolus`,
          }),
          te = n.formatMessage(
            {
              id: `learningBlock.lungGasGradient.bloodLabel`,
              defaultMessage: `Capillary blood flow {rightArrow}`,
            },
            { rightArrow: k },
          ),
          ne = n.formatMessage(
            {
              id: `learningBlock.lungGasGradient.visualizationAriaLabel`,
              defaultMessage: `Alveolus and blood capillary gas exchange. Capillary blood flows from left to right. {oxygenSentence} {carbonDioxideSentence} Net diffusion is from higher partial pressure to lower partial pressure. Blood values represent blood entering the capillary at left.`,
            },
            {
              oxygenSentence: X(n, d, a.oxygen),
              carbonDioxideSentence: X(n, f, a.carbonDioxide),
            },
          );
        return (0, T.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${s ? `p-2` : `p-6`}`,
          children: (0, T.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${ue} ${s ? fe : de}`,
            role: `img`,
            "aria-label": ne,
            className: s
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[400px] max-w-[480px]`,
            children: [
              (0, T.jsx)(`defs`, {
                children: (0, T.jsxs)(`linearGradient`, {
                  id: c,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `100%`,
                  y2: `0%`,
                  children: [
                    (0, T.jsx)(`stop`, { offset: `0%`, stopColor: l }),
                    (0, T.jsx)(`stop`, { offset: `100%`, stopColor: u }),
                  ],
                }),
              }),
              (0, T.jsx)(`path`, {
                d: `M 200 8 H 248 V 56 C 288 68 312 104 312 152 C 312 192 280 224 248 224 C 238 224 230 220 224 216 C 218 220 210 224 200 224 C 168 224 136 192 136 152 C 136 104 160 68 200 56 Z`,
                "data-visual-element": `alveolus`,
                fill: `var(--pink-100, #f9d8e1)`,
              }),
              s
                ? null
                : (0, T.jsx)(J, {
                    x: A,
                    y: `96`,
                    textAnchor: `middle`,
                    fill: `currentColor`,
                    maxWidth: 120,
                    children: ee,
                  }),
              (0, T.jsx)(`path`, {
                d: I,
                "data-visual-element": `capillary-blood`,
                fill: `url(#${c})`,
              }),
              L.map(({ x: e, y: t, rotation: n }, r) => {
                let i = r < 2 ? l : u;
                return (0, T.jsx)(
                  `g`,
                  {
                    "data-visual-element": `red-blood-cell`,
                    transform: `translate(${e} ${t}) rotate(${n})`,
                    children: (0, T.jsx)(`ellipse`, {
                      cx: `0`,
                      cy: `0`,
                      rx: `9`,
                      ry: `5`,
                      fill: i,
                    }),
                  },
                  e,
                );
              }),
              (0, T.jsx)($, {
                gradient: a.oxygen,
                x: P,
                color: R,
                label: E,
                showMagnitude: !s,
              }),
              (0, T.jsx)($, {
                gradient: a.carbonDioxide,
                x: F,
                color: z,
                label: D,
                showMagnitude: !s,
              }),
              s
                ? null
                : (0, T.jsx)(J, {
                    x: A,
                    y: `296`,
                    "data-visual-element": `capillary-label`,
                    textAnchor: `middle`,
                    fill: `currentColor`,
                    maxWidth: 280,
                    children: te,
                  }),
            ],
          }),
        });
      }));
  }))();
}
Ee();
export {
  we as LungGasGradientCaption,
  Q as LungGasGradientControls,
  Te as LungGasGradientVisualization,
};
//# sourceMappingURL=visualization-da803dfd4f1a.js.map
