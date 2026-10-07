import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, o as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as te } from "./learning-block-stroke-9948196f3e51.js";
import { a as h, n as g } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ne, t as re } from "./escape-latex-text-77b4ee5f398b.js";
import { n as _, t as ie } from "./type-d21946d43d46.js";
var v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (ie(),
      (v = _.parameters.firstChangePercent),
      (y = _.parameters.secondChangePercent),
      (b = 100),
      (x = (e, t, n) => Math.min(Math.max(e, t), n)),
      (S = (e, t) => {
        let n = Number.isFinite(e) ? (e ?? t.defaultValue) : t.defaultValue;
        return x(n, t.min, t.max);
      }),
      (C = (e) => ({
        firstChangePercent: S(e.firstChangePercent, v),
        secondChangePercent: S(e.secondChangePercent, y),
      })),
      (w = (e) => {
        let { firstChangePercent: t, secondChangePercent: n } = C(e),
          r = b * (1 + t / 100),
          i = r * (1 + n / 100);
        return {
          firstChangePercent: t,
          secondChangePercent: n,
          start: b,
          afterFirst: r,
          afterSecond: i,
          totalPercentChange: i - b,
        };
      }),
      (T = () => b * (1 + v.max / 100) * (1 + y.max / 100)));
  }))();
}
var D,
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
  Q,
  $,
  ae;
function oe() {
  return (oe = e(() => {
    (ne(),
      d(),
      o(),
      (D = r()),
      t(),
      g(),
      s(),
      p(),
      m(),
      E(),
      (O = i()),
      (k = { baseMin: v.min, baseMax: v.max, step: 1 }),
      (A = { baseMin: y.min, baseMax: y.max, step: 1 }),
      (j = v),
      (M = y),
      (N = 384),
      (P = 336),
      (F = 224),
      (I = 32),
      (L = 320),
      (R = 16),
      (z = [72, 144, 216]),
      (B = [48, 104, 160]),
      (V = 48),
      (H = 8),
      (U = 24),
      (W = 8),
      (G = 256),
      (K = 48),
      (q = `var(--text-primary)`),
      (J = `var(--learning-block-color-primary)`),
      (Y = `var(--learning-block-color-companion)`),
      (X = `var(--text-primary)`),
      (Z = ({ values: e }) => {
        let t = n(),
          r = w(e),
          i = (e) =>
            re(
              t.formatNumber(e, { maximumFractionDigits: 2, useGrouping: !1 }),
            ),
          a = (e) => `1${e < 0 ? `-` : `+`}\\frac{${i(Math.abs(e))}}{100}`,
          o = `100\\left(${a(r.firstChangePercent)}\\right)\\left(${a(r.secondChangePercent)}\\right)=${i(r.afterSecond)}`;
        return (0, O.jsx)(u, {
          children: (0, O.jsx)(c, { content: o, format: `katex` }),
        });
      }),
      (Q = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          o = C(e),
          { inputSelectorProps: s, safeValue: c } = h({
            allowed: j,
            control: k,
            onChange: (e) => {
              (0, D.startTransition)(() => {
                r(
                  (t) => ({ ...C(t), firstChangePercent: e }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: o.firstChangePercent,
            valuesVersion: t,
          }),
          { inputSelectorProps: u, safeValue: d } = h({
            allowed: M,
            control: A,
            onChange: (e) => {
              (0, D.startTransition)(() => {
                r(
                  (t) => ({ ...C(t), secondChangePercent: e }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: o.secondChangePercent,
            valuesVersion: t,
          });
        return (0, O.jsx)(l, {
          children: (0, O.jsx)(ee, {
            inputs: [
              {
                variable: `p_1`,
                unit: `%`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.successivePercentChange.firstPercentChangeAriaLabel`,
                  defaultMessage: `First percent change`,
                }),
                displayValue: c,
                formatValueForInput: (e) =>
                  i.formatNumber(e, {
                    maximumFractionDigits: 15,
                    signDisplay: `exceptZero`,
                    useGrouping: !1,
                  }),
                ...s,
              },
              {
                variable: `p_2`,
                unit: `%`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.successivePercentChange.secondPercentChangeAriaLabel`,
                  defaultMessage: `Second percent change`,
                }),
                displayValue: d,
                formatValueForInput: (e) =>
                  i.formatNumber(e, {
                    maximumFractionDigits: 15,
                    signDisplay: `exceptZero`,
                    useGrouping: !1,
                  }),
                ...u,
              },
            ],
          }),
        });
      }),
      ($ = ({ label: e, value: t, y: n, height: r, emphasized: i = !1 }) =>
        (0, O.jsx)(`foreignObject`, {
          x: I,
          y: n,
          width: L,
          height: r,
          children: (0, O.jsxs)(`div`, {
            className: `flex h-full w-full items-end justify-between gap-4`,
            style: { color: `var(--text-secondary)` },
            children: [
              (0, O.jsx)(`span`, {
                className: `min-w-0 flex-1 text-xs break-words whitespace-normal`,
                children: e,
              }),
              (0, O.jsx)(`span`, {
                className: `${i ? `text-xs font-semibold` : `text-xs`} shrink-0 text-end whitespace-nowrap tabular-nums`,
                style: { color: `var(--text-primary)` },
                children: t,
              }),
            ],
          }),
        })),
      (ae = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, D.useDeferredValue)(e),
          a = w(i),
          o = t === `thumbnail`,
          s = o ? B : z,
          c = o ? F : P,
          l = T(),
          u = (e) => Math.max(0, Math.min(L, (e / l) * L)),
          d = I + u(100),
          p = s[0] - U,
          ee = s[2] + R + W,
          m = [
            {
              key: `start`,
              label: r.formatMessage({
                id: `learningBlock.successivePercentChange.startLabel`,
                defaultMessage: `Start`,
              }),
              value: a.start,
              fill: q,
            },
            {
              key: `first`,
              label: r.formatMessage(
                {
                  id: `learningBlock.successivePercentChange.afterFirstLabel`,
                  defaultMessage: `After {variable}`,
                },
                { variable: `p₁` },
              ),
              value: a.afterFirst,
              fill: J,
            },
            {
              key: `second`,
              label: r.formatMessage(
                {
                  id: `learningBlock.successivePercentChange.afterSecondLabel`,
                  defaultMessage: `After {variable}`,
                },
                { variable: `p₂` },
              ),
              value: a.afterSecond,
              fill: Y,
            },
          ],
          h = r.formatMessage({
            id: `learningBlock.successivePercentChange.totalChangeLabel`,
            defaultMessage: `Overall percent change`,
          }),
          g = r.formatMessage(
            {
              id: `learningBlock.successivePercentChange.visualizationDescription`,
              defaultMessage: `Successive percent changes starting at {startValue}. After {firstPercentCount, plural, one {{firstPercent} percent} other {{firstPercent} percent}}, the value is {afterFirst}. After {secondPercentCount, plural, one {{secondPercent} percent} other {{secondPercent} percent}}, the value is {afterSecond}. The overall percent change is {totalPercentCount, plural, one {{totalPercent} percent} other {{totalPercent} percent}}.`,
            },
            {
              firstPercentCount: f(a.firstChangePercent, {
                maximumFractionDigits: 2,
              }),
              secondPercentCount: f(a.secondChangePercent, {
                maximumFractionDigits: 2,
              }),
              totalPercentCount: f(a.totalPercentChange, {
                maximumFractionDigits: 2,
              }),
              startValue: r.formatNumber(a.start),
              firstPercent: r.formatNumber(a.firstChangePercent, {
                maximumFractionDigits: 2,
                signDisplay: `exceptZero`,
              }),
              afterFirst: r.formatNumber(a.afterFirst, {
                maximumFractionDigits: 2,
              }),
              secondPercent: r.formatNumber(a.secondChangePercent, {
                maximumFractionDigits: 2,
                signDisplay: `exceptZero`,
              }),
              afterSecond: r.formatNumber(a.afterSecond, {
                maximumFractionDigits: 2,
              }),
              totalPercent: r.formatNumber(a.totalPercentChange, {
                maximumFractionDigits: 2,
                signDisplay: `exceptZero`,
              }),
            },
          );
        return (0, O.jsx)(`div`, {
          role: `img`,
          "aria-label": g,
          className: `grid h-full w-full place-items-center`,
          children: (0, O.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: `h-full max-h-[336px] w-full max-w-[520px]`,
            viewBox: `0 0 ${N} ${c}`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, O.jsx)(te, {
                from: { x: d, y: p },
                to: { x: d, y: ee },
                variant: `guideDashed`,
              }),
              m.map((e, t) => {
                let n = u(e.value),
                  i = s[t];
                return (0, O.jsxs)(
                  `g`,
                  {
                    children: [
                      o
                        ? null
                        : (0, O.jsx)($, {
                            label: e.label,
                            value: r.formatNumber(e.value, {
                              maximumFractionDigits: 2,
                            }),
                            y: i - V - H,
                            height: V,
                            emphasized: e.key === `second`,
                          }),
                      n > 0
                        ? (0, O.jsx)(`rect`, {
                            x: I,
                            y: i,
                            width: n,
                            height: R,
                            rx: R / 2,
                            fill: e.fill,
                          })
                        : (0, O.jsx)(`circle`, {
                            cx: I,
                            cy: i + R / 2,
                            r: 3,
                            fill: X,
                          }),
                    ],
                  },
                  e.key,
                );
              }),
              o
                ? null
                : (0, O.jsx)($, {
                    label: h,
                    value: r.formatNumber(a.totalPercentChange / 100, {
                      maximumFractionDigits: 2,
                      signDisplay: `exceptZero`,
                      style: `percent`,
                    }),
                    y: G,
                    height: K,
                    emphasized: !0,
                  }),
            ],
          }),
        });
      }));
  }))();
}
oe();
export {
  Z as SuccessivePercentChangeCaption,
  Q as SuccessivePercentChangeControls,
  ae as SuccessivePercentChangeVisualization,
};
//# sourceMappingURL=visualization-f7d228127987.js.map
