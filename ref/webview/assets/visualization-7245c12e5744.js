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
  t as p,
} from "./control-panel-8a714d48e044.js";
import {
  i as m,
  o as h,
  r as g,
  t as _,
} from "./format-number-input-b026fe0339b2.js";
import { r as v, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import { i as y, r as b } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as T, t as E } from "./escape-latex-text-77b4ee5f398b.js";
import { n as D, t as O } from "./type-81adbb1f028d.js";
var k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (C(),
      O(),
      (k = D.parameters.voltageVolts),
      (A = D.parameters.resistanceOhms),
      (j = { baseMin: 1, baseMax: 24, step: 0.5 }),
      (M = { baseMin: 1, baseMax: 24, step: 0.5 }),
      (N = (e) => ({
        voltageVolts: S(e.voltageVolts, k),
        resistanceOhms: S(e.resistanceOhms, A),
      })),
      (P = (e) => {
        let t = N(e),
          n = t.voltageVolts / t.resistanceOhms;
        return {
          ...t,
          current: n,
          voltageDrop: t.voltageVolts,
          power: t.voltageVolts * n,
        };
      }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, te, ne, re;
function ie() {
  return (ie = e(() => {
    (l(),
      (I = i()),
      n(),
      C(),
      u(),
      v(),
      y(),
      o(),
      T(),
      F(),
      m(),
      (L = a()),
      (R = { width: 384, height: 240 }),
      (z = j.baseMax / M.baseMin),
      (B = (j.baseMax * j.baseMax) / M.baseMin),
      (V = [0, 0.25, 0.5, 0.75]),
      (H = `#f59e0b`),
      (U = (e, t, n) => Math.min(Math.max(e, t), n)),
      (W = (e) => Math.abs(e) >= 1e4 || (e !== 0 && Math.abs(e) < 0.01)),
      (G = (e, t) => {
        let [n, r] = t.toExponential(2).split(`e`);
        return `${_(e, Number(n), { maximumFractionDigits: 2, minimumFractionDigits: 2, useGrouping: !1 })}e${_(e, Number(r), { maximumFractionDigits: 0, minimumFractionDigits: 0, signDisplay: `always`, useGrouping: !1 })}`;
      }),
      (K = (e, t, n = 3) =>
        W(t)
          ? G(e, t)
          : _(e, t, {
              maximumFractionDigits: n,
              minimumFractionDigits: 0,
              useGrouping: !1,
            })),
      (q = (e, t, n = 3) => {
        if (!W(t)) return E(K(e, t, n));
        let [r, i] = t.toExponential(2).split(`e`),
          a = _(e, Number(r), {
            maximumFractionDigits: 2,
            minimumFractionDigits: 2,
            useGrouping: !1,
          }),
          o = _(e, Number(i), {
            maximumFractionDigits: 0,
            minimumFractionDigits: 0,
            useGrouping: !1,
          });
        return `${E(a)}\\times 10^{${E(o)}}`;
      }),
      (J = K),
      (Y = q),
      (X = (e, t) =>
        W(t)
          ? G(e, t)
          : _(e, t, {
              maximumFractionDigits: 2,
              minimumFractionDigits: 2,
              useGrouping: !1,
            })),
      (Z = (e, t = 3) =>
        W(e) ? Number(e.toExponential(2)) : h(e, { maximumFractionDigits: t })),
      (Q = (e, t = 3) => {
        let n = Z(e, t);
        return Math.abs(e - n) <= Math.max(1, Math.abs(e)) * 1e-12;
      }),
      ($ = (e, t) => U(e / t, 0, 1)),
      (te = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = P(e),
          i =
            Q(n.voltageVolts, 2) &&
            Q(n.resistanceOhms, 2) &&
            Q(n.current) &&
            Q(n.power)
              ? `=`
              : `\\approx`,
          a = `P=VI${i}(${Y(t, n.voltageVolts, 2)}\\,\\mathrm{V})(${Y(t, n.current)}\\,\\mathrm{A})${i}${Y(t, n.power)}\\,\\mathrm{W}`,
          o = `P=\\frac{V^2}{R}${i}\\frac{(${Y(t, n.voltageVolts, 2)}\\,\\mathrm{V})^2}{${Y(t, n.resistanceOhms, 2)}\\,\\Omega}${i}${Y(t, n.power)}\\,\\mathrm{W}`,
          s = t.formatMessage({
            id: `learningBlock.dcCircuitPower.fixedVoltageTakeaway`,
            defaultMessage: `At fixed V, higher R lowers I and P`,
          });
        return (0, L.jsxs)(p, {
          reserveLines: 3,
          children: [
            (0, L.jsx)(d, { content: a, format: `katex` }),
            (0, L.jsx)(d, { content: o, format: `katex` }),
            (0, L.jsx)(d, { content: s }),
          ],
        });
      }),
      (ne = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = g(a),
          { inputSelectorProps: s, safeValue: l } = x({
            allowed: k,
            control: j,
            onChange: (t) =>
              i(
                { ...e, voltageVolts: t },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.voltageVolts,
            valuesVersion: n,
          }),
          { inputSelectorProps: u, safeValue: d } = x({
            allowed: A,
            control: M,
            onChange: (t) =>
              i(
                { ...e, resistanceOhms: t },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.resistanceOhms,
            valuesVersion: n,
          }),
          p = P({ voltageVolts: l, resistanceOhms: d }),
          m = a.formatMessage({
            id: `learningBlock.dcCircuitPower.sourceVoltageAriaLabel`,
            defaultMessage: `Source voltage`,
          }),
          h = a.formatMessage({
            id: `learningBlock.dcCircuitPower.loadResistanceAriaLabel`,
            defaultMessage: `Load resistance`,
          }),
          _ = a.formatMessage(
            {
              id: `learningBlock.dcCircuitPower.sourceVoltageAriaValueText`,
              defaultMessage: `{voltageVoltsCount, plural, one {{voltageVolts} volt} other {{voltageVolts} volts}}`,
            },
            {
              voltageVoltsCount: Z(p.voltageVolts, 2),
              voltageVolts: X(a, p.voltageVolts),
            },
          ),
          v = a.formatMessage(
            {
              id: `learningBlock.dcCircuitPower.loadResistanceAriaValueText`,
              defaultMessage: `{resistanceOhmsCount, plural, one {{resistanceOhms} ohm} other {{resistanceOhms} ohms}}`,
            },
            {
              resistanceOhmsCount: Z(p.resistanceOhms, 2),
              resistanceOhms: X(a, p.resistanceOhms),
            },
          );
        return (0, L.jsx)(f, {
          screenReaderContent: (0, L.jsx)(t, {
            id: `learningBlock.dcCircuitPower.controlsDescription`,
            defaultMessage: `Adjust voltage and resistance to see how they set current and power in a one-resistor direct-current circuit. Blue markers show conventional current, while the orange glow grows as the resistor uses more electrical power.`,
          }),
          children: (0, L.jsx)(ee, {
            inputs: [
              {
                variable: `V`,
                variableFormat: `katex`,
                unit: `V`,
                ...s,
                displayValue: p.voltageVolts,
                ariaLabel: m,
                ariaValueText: _,
                ...o,
              },
              {
                variable: `R`,
                variableFormat: `katex`,
                unit: `Ω`,
                ...u,
                displayValue: p.resistanceOhms,
                ariaLabel: h,
                ariaValueText: v,
                ...o,
              },
            ],
          }),
        });
      }),
      (re = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, I.useDeferredValue)(e),
          { safeValue: a } = w({
            allowed: k,
            control: j,
            value: i.voltageVolts,
          }),
          { safeValue: o } = w({
            allowed: A,
            control: M,
            value: i.resistanceOhms,
          }),
          c = P({ voltageVolts: a, resistanceOhms: o }),
          l = (0, I.useId)().replace(/:/g, ``),
          u = t === `thumbnail`,
          d = c.current > 0,
          f = $(c.current, z),
          p = $(c.power, B),
          m = d ? 1 / f : 1,
          h = d ? 0.7 : 0,
          g = 2.1,
          _ = p * 0.72,
          v = 2.2 + p * 1.8,
          ee = p,
          y = R.width / 2,
          x = [
            { x: 312, y: 96 },
            { x: 304, y: 104 },
            { x: 320, y: 112 },
            { x: 304, y: 120 },
            { x: 320, y: 128 },
            { x: 304, y: 136 },
            { x: 320, y: 144 },
            { x: 304, y: 152 },
            { x: 312, y: 160 },
          ],
          S = `color-mix(in srgb, var(--text-secondary) ${((1 - ee) * 100).toFixed(1)}%, ${H})`,
          C = `${l}-load-glow`,
          T = `I = ${J(n, c.current)} A`,
          E = `${J(n, c.voltageDrop, 2)} V`,
          D = n.formatMessage({
            id: `learningBlock.dcCircuitPower.visibleSymbolKey`,
            defaultMessage: `P power · V voltage · I current`,
          }),
          O = n.formatMessage(
            {
              id: `learningBlock.dcCircuitPower.visualizationDescription`,
              defaultMessage: `A one-resistor direct-current circuit with {voltageVoltsCount, plural, one {{voltageVolts} volt} other {{voltageVolts} volts}} and {resistanceOhmsCount, plural, one {{resistanceOhms} ohm} other {{resistanceOhms} ohms}} has {currentCount, plural, one {{current} ampere} other {{current} amperes}} of current and uses {powerCount, plural, one {{power} watt} other {{power} watts}} at the resistor. Blue markers show conventional current, while the orange glow and resistor color grow with power.`,
            },
            {
              voltageVoltsCount: Z(c.voltageVolts, 2),
              resistanceOhmsCount: Z(c.resistanceOhms, 2),
              currentCount: Z(c.current, 3),
              powerCount: Z(c.power, 3),
              voltageVolts: J(n, c.voltageVolts, 2),
              resistanceOhms: J(n, c.resistanceOhms, 2),
              current: J(n, c.current),
              voltageDrop: J(n, c.voltageDrop, 2),
              power: J(n, c.power),
            },
          );
        return (0, L.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${R.width} ${R.height}`,
          preserveAspectRatio: `xMidYMid meet`,
          role: `img`,
          "aria-label": O,
          className: u ? `h-full max-h-none w-full` : `h-auto w-full`,
          style: { aspectRatio: `${R.width} / ${R.height}` },
          children: [
            (0, L.jsx)(`defs`, {
              children: (0, L.jsx)(`filter`, {
                id: C,
                x: `-70%`,
                y: `-170%`,
                width: `240%`,
                height: `440%`,
                colorInterpolationFilters: `sRGB`,
                children: (0, L.jsx)(`feGaussianBlur`, {
                  stdDeviation: 4 + p * 5,
                }),
              }),
            }),
            (0, L.jsx)(b, {
              from: { x: 72, y: 116 },
              to: { x: 72, y: 80 },
              variant: `solidNeutral`,
              color: `color-mix(in srgb, var(--text-secondary) 66%, var(--bg-primary))`,
              strokeWidth: 2.4,
            }),
            (0, L.jsx)(b, {
              from: { x: 72, y: 80 },
              to: { x: 312, y: 80 },
              variant: `solidNeutral`,
              color: `color-mix(in srgb, var(--text-secondary) 66%, var(--bg-primary))`,
              strokeWidth: 2.4,
            }),
            (0, L.jsx)(b, {
              from: { x: 312, y: 80 },
              to: { x: 312, y: 96 },
              variant: `solidNeutral`,
              color: `color-mix(in srgb, var(--text-secondary) 66%, var(--bg-primary))`,
              strokeWidth: 2.4,
            }),
            (0, L.jsx)(b, {
              from: { x: 312, y: 160 },
              to: { x: 312, y: 176 },
              variant: `solidNeutral`,
              color: `color-mix(in srgb, var(--text-secondary) 66%, var(--bg-primary))`,
              strokeWidth: 2.4,
            }),
            (0, L.jsx)(b, {
              from: { x: 312, y: 176 },
              to: { x: 72, y: 176 },
              variant: `solidNeutral`,
              color: `color-mix(in srgb, var(--text-secondary) 66%, var(--bg-primary))`,
              strokeWidth: 2.4,
            }),
            (0, L.jsx)(b, {
              from: { x: 72, y: 176 },
              to: { x: 72, y: 140 },
              variant: `solidNeutral`,
              color: `color-mix(in srgb, var(--text-secondary) 66%, var(--bg-primary))`,
              strokeWidth: 2.4,
            }),
            (0, L.jsxs)(`g`, {
              "aria-hidden": !0,
              children: [
                (0, L.jsx)(b, {
                  from: { x: 56, y: 116 },
                  to: { x: 88, y: 116 },
                  variant: `solidNeutral`,
                  color: `var(--text-primary)`,
                  strokeWidth: 3,
                }),
                (0, L.jsx)(b, {
                  from: { x: 64, y: 140 },
                  to: { x: 80, y: 140 },
                  variant: `solidNeutral`,
                  color: `var(--text-primary)`,
                  strokeWidth: 3,
                }),
                (0, L.jsx)(`text`, {
                  x: 96,
                  y: 120,
                  fill: `var(--text-secondary)`,
                  className: `text-xs`,
                  children: `+`,
                }),
                (0, L.jsx)(`text`, {
                  x: 96,
                  y: 144,
                  fill: `var(--text-secondary)`,
                  className: `text-xs`,
                  children: `−`,
                }),
              ],
            }),
            (0, L.jsx)(`ellipse`, {
              cx: 312,
              cy: 128,
              rx: 32,
              ry: 48,
              fill: H,
              opacity: _,
              filter: `url(#${C})`,
            }),
            x.slice(1).map((e, t) =>
              (0, L.jsx)(
                b,
                {
                  from: x[t],
                  to: e,
                  variant: `solidNeutral`,
                  color: S,
                  strokeWidth: v,
                },
                `${e.x}-${e.y}`,
              ),
            ),
            d
              ? V.map((e) =>
                  (0, L.jsx)(
                    `circle`,
                    {
                      cx: 84 + e * 216,
                      cy: 80,
                      r: g,
                      fill: `var(--learning-block-accent)`,
                      opacity: h,
                      children: (0, L.jsx)(s, {
                        attributeName: `cx`,
                        values: `84;300`,
                        dur: `${m.toFixed(2)}s`,
                        begin: `-${(e * m).toFixed(2)}s`,
                        repeatCount: `indefinite`,
                      }),
                    },
                    `top-${e}`,
                  ),
                )
              : null,
            d
              ? V.map((e) =>
                  (0, L.jsx)(
                    `circle`,
                    {
                      cx: 300 - e * 216,
                      cy: 176,
                      r: g,
                      fill: `var(--learning-block-accent)`,
                      opacity: h,
                      children: (0, L.jsx)(s, {
                        attributeName: `cx`,
                        values: `300;84`,
                        dur: `${m.toFixed(2)}s`,
                        begin: `-${(e * m).toFixed(2)}s`,
                        repeatCount: `indefinite`,
                      }),
                    },
                    `bottom-${e}`,
                  ),
                )
              : null,
            u
              ? null
              : (0, L.jsxs)(L.Fragment, {
                  children: [
                    d
                      ? (0, L.jsx)(b, {
                          from: { x: 160, y: 56 },
                          to: { x: 224, y: 56 },
                          variant: `roundedArrowAccent`,
                        })
                      : null,
                    (0, L.jsx)(`text`, {
                      x: y,
                      y: 40,
                      fill: `var(--text-secondary)`,
                      className: `text-xs font-semibold`,
                      textAnchor: `middle`,
                      children: T,
                    }),
                    (0, L.jsx)(`text`, {
                      x: 72,
                      y: 208,
                      fill: `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      textAnchor: `middle`,
                      children: `V`,
                    }),
                    (0, L.jsx)(`text`, {
                      x: 312,
                      y: 204,
                      fill: `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      textAnchor: `middle`,
                      children: `R`,
                    }),
                    (0, L.jsx)(`text`, {
                      x: y,
                      y: 228,
                      fill: `var(--text-secondary)`,
                      className: `text-xs font-semibold`,
                      textAnchor: `middle`,
                      children: D,
                    }),
                    (0, L.jsx)(b, {
                      from: { x: 280, y: 96 },
                      to: { x: 280, y: 160 },
                      variant: `cappedNeutral`,
                      color: `color-mix(in srgb, var(--text-secondary) 70%, var(--bg-primary))`,
                      capLength: 8,
                    }),
                    (0, L.jsxs)(`g`, {
                      fill: `var(--text-secondary)`,
                      textAnchor: `middle`,
                      children: [
                        (0, L.jsx)(`text`, {
                          x: 292,
                          y: 99,
                          className: `text-xs`,
                          children: `+`,
                        }),
                        (0, L.jsx)(`text`, {
                          x: 292,
                          y: 163,
                          className: `text-xs`,
                          children: `−`,
                        }),
                      ],
                    }),
                    (0, L.jsx)(`text`, {
                      x: 272,
                      y: 132,
                      fill: `var(--text-secondary)`,
                      className: `text-xs font-semibold`,
                      textAnchor: `end`,
                      children: E,
                    }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
ie();
export {
  te as DcCircuitPowerCaption,
  ne as DcCircuitPowerControls,
  re as DcCircuitPowerVisualization,
};
//# sourceMappingURL=visualization-7245c12e5744.js.map
