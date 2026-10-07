import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./visualization-animations-af8398eaaec2.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as l, r as u } from "./control-panel-8a714d48e044.js";
import { i as d, o as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  i as y,
  n as b,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as x, t as S } from "./type-f90cbc2eec2d.js";
var C,
  w,
  T,
  E,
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
  J;
function Y() {
  return (Y = e(() => {
    (c(),
      (C = r()),
      t(),
      S(),
      b(),
      m(),
      l(),
      g(),
      a(),
      d(),
      (w = i()),
      (T = 120),
      (E = x.parameters.turnsRatio),
      (D = x.parameters.loadResistanceOhms),
      (O = { baseMin: 0.25, baseMax: 4, step: 0.05 }),
      (k = { baseMin: 5, baseMax: 100, step: 1 }),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-color-third)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = `color-mix(in srgb, var(--text-primary) 14%, var(--bg-primary))`),
      (F = `var(--text-primary)`),
      (I = (e, t, n) => Math.min(Math.max(e, t), n)),
      (L = (e, t) => y(e, t)),
      (R = (e) => {
        let t = L(e.turnsRatio, E),
          n = L(e.loadResistanceOhms, D),
          r = T * t,
          i = r / n,
          a = t * i,
          o = r * i;
        return {
          turnsRatio: t,
          loadResistanceOhms: n,
          primaryVoltage: T,
          secondaryVoltage: r,
          primaryCurrent: a,
          secondaryCurrent: i,
          power: o,
          reflectedResistance: n / t ** 2,
        };
      }),
      (z = (e) => {
        let t = Math.abs(e);
        return t > 0 && t < 0.001
          ? 5
          : t > 0 && t < 0.01
            ? 4
            : t > 0 && t < 1
              ? 3
              : 2;
      }),
      (B = (e, t, n) =>
        e.formatNumber(t, {
          maximumFractionDigits: n ?? z(t),
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (V = (e, t) => {
        let n = Math.abs(t);
        return n >= 999500
          ? `${B(e, t / 1e6, 2)}M`
          : n >= 1e4
            ? `${B(e, t / 1e3, 2)}k`
            : B(e, t);
      }),
      (H = (e, t) => {
        let n = Math.round(t * 100) / 100;
        return B(e, Object.is(n, -0) ? 0 : n, 2);
      }),
      (U = (e) =>
        Math.abs(e - 1) < 0.001
          ? `one-to-one`
          : e > 1
            ? `step-up`
            : `step-down`),
      (W = (e) => ({ primary: 4, secondary: 4 * e })),
      (G = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          a = p(i),
          o = i.formatMessage({
            id: `learningBlock.idealTransformer.turnsRatioLabel`,
            defaultMessage: `Turns ratio`,
          }),
          c = i.formatMessage({
            id: `learningBlock.idealTransformer.loadLabel`,
            defaultMessage: `Load`,
          }),
          { inputSelectorProps: l, safeValue: d } = v({
            allowed: E,
            control: O,
            onChange: (e) => {
              (0, C.startTransition)(() => {
                r(
                  (t) => ({ ...t, turnsRatio: e }),
                  s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: e.turnsRatio,
            valuesVersion: t,
          }),
          { inputSelectorProps: f, safeValue: m } = v({
            allowed: D,
            control: k,
            onChange: (e) => {
              (0, C.startTransition)(() => {
                r(
                  (t) => ({ ...t, loadResistanceOhms: e }),
                  s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: e.loadResistanceOhms,
            valuesVersion: t,
          });
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(h, {
            inputs: [
              {
                variable: o,
                variableFormat: `text`,
                displayValue: d,
                ...l,
                ...a,
                formatValueForInput: (e) => H(i, e),
              },
              {
                variable: c,
                variableFormat: `text`,
                unit: `Ω`,
                displayValue: m,
                ...f,
                ...a,
                formatValueForInput: (e) => H(i, e),
              },
            ],
          }),
        });
      }),
      (K = ({ color: e, label: t, value: n, x: r, y: i }) =>
        (0, w.jsxs)(`g`, {
          transform: `translate(${r} ${i})`,
          children: [
            (0, w.jsx)(_, {
              from: { x: -6, y: 0 },
              to: { x: 6, y: 0 },
              color: e,
              strokeWidth: 3,
            }),
            (0, w.jsx)(`text`, {
              className: `text-xs`,
              x: `0`,
              y: `12`,
              textAnchor: `middle`,
              fill: F,
              children: t,
            }),
            (0, w.jsx)(`text`, {
              className: `text-xs font-semibold`,
              x: `0`,
              y: `32`,
              textAnchor: `middle`,
              fill: F,
              children: n,
            }),
          ],
        })),
      (q = ({ x: e, y: t, height: n, turns: r, direction: i }) => {
        let a = Math.max(12, Math.ceil(r * 12)),
          o = 15 * i,
          s = `M ${e} ${t}`;
        for (let i = 1; i <= a; i += 1) {
          let c = i / a,
            l = Math.sin(Math.PI * c),
            u = o * Math.sin(Math.PI * r * c) ** 2 * l;
          s += ` L ${e + u} ${t + n * c}`;
        }
        return s;
      }),
      (J = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, C.useDeferredValue)(e),
          a = R(i),
          s = t === `thumbnail`,
          { primary: c, secondary: l } = W(a.turnsRatio),
          u = I((80 / l) * 0.45, 1.5, 4.8),
          d = U(a.turnsRatio),
          p =
            d === `step-up`
              ? r.formatMessage({
                  id: `learningBlock.idealTransformer.stepUpLabel`,
                  defaultMessage: `Step-up`,
                })
              : d === `step-down`
                ? r.formatMessage({
                    id: `learningBlock.idealTransformer.stepDownLabel`,
                    defaultMessage: `Step-down`,
                  })
                : r.formatMessage({
                    id: `learningBlock.idealTransformer.oneToOneLabel`,
                    defaultMessage: `One-to-one`,
                  }),
          m = r.formatMessage({
            id: `learningBlock.idealTransformer.powerLabel`,
            defaultMessage: `Power`,
          }),
          h = r.formatMessage(
            {
              id: `learningBlock.idealTransformer.visualizationDescription`,
              defaultMessage: `Ideal {mode, select, stepUp {step-up} stepDown {step-down} other {one-to-one}} transformer with a secondary-to-primary turns ratio of {ratio} and a resistive load of {load, plural, one {# ohm} other {# ohms}}. Primary values are {primaryVoltageCount, plural, one {{primaryVoltage} volt RMS} other {{primaryVoltage} volts RMS}} and {primaryCurrentCount, plural, one {{primaryCurrent} amp RMS} other {{primaryCurrent} amps RMS}}. Secondary values are {secondaryVoltageCount, plural, one {{secondaryVoltage} volt RMS} other {{secondaryVoltage} volts RMS}} and {secondaryCurrentCount, plural, one {{secondaryCurrent} amp RMS} other {{secondaryCurrent} amps RMS}}. Input and output real power are both {powerCount, plural, one {{power} watt} other {{power} watts}}.`,
            },
            {
              primaryVoltageCount: f(a.primaryVoltage, {
                maximumFractionDigits: z(a.primaryVoltage),
              }),
              primaryCurrentCount: f(a.primaryCurrent, {
                maximumFractionDigits: z(a.primaryCurrent),
              }),
              secondaryVoltageCount: f(a.secondaryVoltage, {
                maximumFractionDigits: z(a.secondaryVoltage),
              }),
              secondaryCurrentCount: f(a.secondaryCurrent, {
                maximumFractionDigits: z(a.secondaryCurrent),
              }),
              powerCount: f(a.power, { maximumFractionDigits: z(a.power) }),
              mode:
                d === `step-up`
                  ? `stepUp`
                  : d === `step-down`
                    ? `stepDown`
                    : `oneToOne`,
              ratio: B(r, a.turnsRatio),
              load: a.loadResistanceOhms,
              primaryVoltage: B(r, a.primaryVoltage),
              primaryCurrent: B(r, a.primaryCurrent),
              secondaryVoltage: B(r, a.secondaryVoltage),
              secondaryCurrent: B(r, a.secondaryCurrent),
              power: B(r, a.power),
            },
          );
        return (0, w.jsxs)(`svg`, {
          viewBox: `0 0 384 304`,
          width: `100%`,
          height: `100%`,
          role: `img`,
          "aria-label": h,
          style: { display: `block`, overflow: `visible` },
          children: [
            !s &&
              (0, w.jsxs)(w.Fragment, {
                children: [
                  (0, w.jsx)(K, {
                    x: 80,
                    y: 31,
                    label: `Vₚ (RMS)`,
                    value: `${V(r, a.primaryVoltage)} V`,
                    color: A,
                  }),
                  (0, w.jsx)(K, {
                    x: 192,
                    y: 31,
                    label: m,
                    value: `${V(r, a.power)} W`,
                    color: M,
                  }),
                  (0, w.jsx)(K, {
                    x: 304,
                    y: 31,
                    label: `Vₛ (RMS)`,
                    value: `${V(r, a.secondaryVoltage)} V`,
                    color: j,
                  }),
                ],
              }),
            (0, w.jsxs)(`g`, {
              transform: s ? `translate(0 8)` : void 0,
              children: [
                !s &&
                  (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(`text`, {
                        className: `text-xs`,
                        x: `128`,
                        y: `92`,
                        textAnchor: `middle`,
                        fill: A,
                        children: `Nₚ`,
                      }),
                      (0, w.jsx)(`text`, {
                        className: `text-xs`,
                        x: `256`,
                        y: `92`,
                        textAnchor: `middle`,
                        fill: j,
                        children: `Nₛ`,
                      }),
                    ],
                  }),
                (0, w.jsx)(`rect`, {
                  x: `120`,
                  y: `104`,
                  width: `144`,
                  height: `128`,
                  rx: `24`,
                  fill: P,
                }),
                (0, w.jsx)(`rect`, {
                  x: `152`,
                  y: `128`,
                  width: `80`,
                  height: `80`,
                  rx: `16`,
                  fill: N,
                }),
                (0, w.jsxs)(`g`, {
                  opacity: `0.78`,
                  children: [
                    (0, w.jsx)(_, {
                      from: { x: 136, y: 120 },
                      to: { x: 248, y: 120 },
                      variant: `guideDashed`,
                      color: M,
                      strokeWidth: 2.2,
                      dashArray: `7 8`,
                      opacity: 1,
                    }),
                    (0, w.jsx)(_, {
                      from: { x: 248, y: 120 },
                      to: { x: 248, y: 216 },
                      variant: `guideDashed`,
                      color: M,
                      strokeWidth: 2.2,
                      dashArray: `7 8`,
                      opacity: 1,
                    }),
                    (0, w.jsx)(_, {
                      from: { x: 248, y: 216 },
                      to: { x: 136, y: 216 },
                      variant: `guideDashed`,
                      color: M,
                      strokeWidth: 2.2,
                      dashArray: `7 8`,
                      opacity: 1,
                    }),
                    (0, w.jsx)(_, {
                      from: { x: 136, y: 216 },
                      to: { x: 136, y: 120 },
                      variant: `guideDashed`,
                      color: M,
                      strokeWidth: 2.2,
                      dashArray: `7 8`,
                      opacity: 1,
                    }),
                    (0, w.jsx)(o, {
                      attributeName: `stroke-dashoffset`,
                      values: `0;-10;0;10;0`,
                      dur: `2.8s`,
                      repeatCount: `indefinite`,
                    }),
                  ],
                }),
                (0, w.jsx)(`path`, {
                  "data-winding": `primary`,
                  d: q({ x: 128, y: 128, height: 80, turns: c, direction: -1 }),
                  fill: `none`,
                  stroke: A,
                  strokeWidth: `4.8`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                }),
                (0, w.jsx)(`path`, {
                  "data-winding": `secondary`,
                  d: q({ x: 256, y: 128, height: 80, turns: l, direction: 1 }),
                  fill: `none`,
                  stroke: j,
                  strokeWidth: u,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                }),
                (0, w.jsx)(_, {
                  from: { x: 128, y: 128 },
                  to: { x: 64, y: 128 },
                  color: A,
                  strokeWidth: 3,
                }),
                (0, w.jsx)(_, {
                  from: { x: 64, y: 128 },
                  to: { x: 64, y: 152 },
                  color: A,
                  strokeWidth: 3,
                }),
                (0, w.jsx)(_, {
                  from: { x: 128, y: 208 },
                  to: { x: 64, y: 208 },
                  color: A,
                  strokeWidth: 3,
                }),
                (0, w.jsx)(_, {
                  from: { x: 64, y: 208 },
                  to: { x: 64, y: 184 },
                  color: A,
                  strokeWidth: 3,
                }),
                (0, w.jsx)(`circle`, {
                  cx: `64`,
                  cy: `168`,
                  r: `16`,
                  fill: N,
                  stroke: A,
                  strokeWidth: `2`,
                }),
                (0, w.jsx)(`path`, {
                  d: `M52 168 C56 158 60 158 64 168 C68 178 72 178 76 168`,
                  fill: `none`,
                  stroke: A,
                  strokeWidth: `2`,
                  strokeLinecap: `round`,
                }),
                (0, w.jsx)(_, {
                  from: { x: 256, y: 128 },
                  to: { x: 320, y: 128 },
                  color: j,
                  strokeWidth: 3,
                }),
                (0, w.jsx)(_, {
                  from: { x: 320, y: 128 },
                  to: { x: 320, y: 140 },
                  color: j,
                  strokeWidth: 3,
                }),
                (0, w.jsx)(_, {
                  from: { x: 256, y: 208 },
                  to: { x: 320, y: 208 },
                  color: j,
                  strokeWidth: 3,
                }),
                (0, w.jsx)(_, {
                  from: { x: 320, y: 208 },
                  to: { x: 320, y: 196 },
                  color: j,
                  strokeWidth: 3,
                }),
                (0, w.jsx)(`path`, {
                  d: `M320 140 L312 148 L328 156 L312 164 L328 172 L312 180 L320 188 V196`,
                  fill: `none`,
                  stroke: j,
                  strokeWidth: `3`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                }),
                !s &&
                  (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(_, {
                        from: { x: 80, y: 128 },
                        to: { x: 112, y: 128 },
                        variant: `roundedArrowAccent`,
                        color: A,
                        strokeWidth: 3,
                      }),
                      (0, w.jsx)(_, {
                        from: { x: 272, y: 128 },
                        to: { x: 304, y: 128 },
                        variant: `roundedArrowAccent`,
                        color: j,
                        strokeWidth: 3,
                      }),
                      (0, w.jsxs)(`text`, {
                        className: `text-xs font-semibold`,
                        x: `96`,
                        y: `116`,
                        textAnchor: `middle`,
                        fill: A,
                        children: [`Iₚ `, V(r, a.primaryCurrent), ` A RMS`],
                      }),
                      (0, w.jsxs)(`text`, {
                        className: `text-xs font-semibold`,
                        x: `288`,
                        y: `116`,
                        textAnchor: `middle`,
                        fill: j,
                        children: [`Iₛ `, V(r, a.secondaryCurrent), ` A RMS`],
                      }),
                    ],
                  }),
                !s &&
                  (0, w.jsx)(w.Fragment, {
                    children: (0, w.jsxs)(`text`, {
                      className: `text-xs font-semibold`,
                      x: `320`,
                      y: `232`,
                      textAnchor: `middle`,
                      fill: j,
                      children: [`Rₗ `, V(r, a.loadResistanceOhms), ` Ω`],
                    }),
                  }),
                (0, w.jsxs)(`g`, {
                  transform: `translate(164 148)`,
                  children: [
                    (0, w.jsx)(`text`, {
                      className: `text-xs`,
                      x: `28`,
                      y: `0`,
                      textAnchor: `middle`,
                      fill: F,
                      children: `Nₛ : Nₚ`,
                    }),
                    (0, w.jsxs)(`text`, {
                      className: `text-xs font-semibold`,
                      x: `28`,
                      y: `16`,
                      textAnchor: `middle`,
                      fill: F,
                      children: [B(r, a.turnsRatio), ` : 1`],
                    }),
                  ],
                }),
              ],
            }),
            !s &&
              (0, w.jsx)(w.Fragment, {
                children: (0, w.jsx)(`foreignObject`, {
                  x: `32`,
                  y: `244`,
                  width: `320`,
                  height: `32`,
                  overflow: `visible`,
                  children: (0, w.jsx)(`div`, {
                    className: `text-xs font-semibold`,
                    style: {
                      alignItems: `center`,
                      color: F,
                      display: `flex`,
                      height: `100%`,
                      justifyContent: `center`,
                      overflowWrap: `anywhere`,
                      textAlign: `center`,
                      width: `100%`,
                    },
                    children: p,
                  }),
                }),
              }),
          ],
        });
      }));
  }))();
}
Y();
export { G as IdealTransformerControls, J as IdealTransformerVisualization };
//# sourceMappingURL=visualization-4ea3143489c7.js.map
