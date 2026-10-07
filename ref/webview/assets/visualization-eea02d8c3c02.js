import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { i as c, o as l } from "./format-number-input-b026fe0339b2.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as p, t as m } from "./escape-latex-text-77b4ee5f398b.js";
import { n as h, t as g } from "./type-c20db913b337.js";
var _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (g(),
      ({
        energy_system: _,
        input_energy_joules: v,
        initial_efficiency_percent: y,
      } = h.parameters),
      (b = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (x = (e) => {
        let t = _.allowedValues.includes(e.energy_system)
            ? e.energy_system
            : _.defaultValue,
          n = b(e.input_energy_joules, v.min, v.max, v.defaultValue),
          r = b(e.initial_efficiency_percent, y.min, y.max, y.defaultValue),
          i = (n * r) / 100;
        return {
          system: t,
          input: n,
          efficiency: r,
          useful: i,
          wasted: n - i,
          wastedPercent: 100 - r,
        };
      }),
      (S = (e) => {
        let t = Math.min(...e.filter((e) => e > 0));
        return Number.isFinite(t)
          ? Math.min(9, Math.max(2, Math.ceil(-Math.log10(t)) + 2))
          : 2;
      }),
      (C = (e, t) => {
        let n = 10 ** t;
        return Math.round((e + 2 ** -52) * n) / n;
      }),
      (w = (e) => {
        let t = S([e.input, e.useful, e.wasted]),
          n = C(e.input, t),
          r = C(e.useful, t),
          i = C(n - r, t),
          a = (e.useful > 0 && r === 0) || (e.wasted > 0 && i === 0),
          o = S([e.efficiency, e.wastedPercent]),
          s = C(e.efficiency, o),
          c = C(100 - s, o),
          l = (e.efficiency > 0 && s === 0) || (e.wastedPercent > 0 && c === 0);
        return {
          input: a ? e.input : n,
          useful: a ? e.useful : r,
          wasted: a ? e.wasted : i,
          efficiency: l ? e.efficiency : s,
          wastedPercent: l ? e.wastedPercent : c,
          approximate: a,
        };
      }));
  }))();
}
var E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (c(),
      t(),
      i(),
      d(),
      p(),
      T(),
      (E = r()),
      (D = (e, t) =>
        e.formatNumber(t, {
          ...(t > 0 && t < 0.001
            ? { notation: `scientific`, maximumSignificantDigits: 3 }
            : { maximumFractionDigits: 9 }),
        })),
      (O = (e, t) => {
        switch (t) {
          case `electric motor`:
            return {
              input: e.formatMessage({
                id: `learningBlock.energyEfficiencySankey.motor.input`,
                defaultMessage: `Electrical energy in`,
              }),
              useful: e.formatMessage({
                id: `learningBlock.energyEfficiencySankey.motor.useful`,
                defaultMessage: `Useful kinetic energy`,
              }),
              wasted: e.formatMessage({
                id: `learningBlock.energyEfficiencySankey.motor.wasted`,
                defaultMessage: `Thermal energy to surroundings`,
              }),
            };
          case `car engine`:
            return {
              input: e.formatMessage({
                id: `learningBlock.energyEfficiencySankey.engine.input`,
                defaultMessage: `Chemical energy in`,
              }),
              useful: e.formatMessage({
                id: `learningBlock.energyEfficiencySankey.engine.useful`,
                defaultMessage: `Useful kinetic energy`,
              }),
              wasted: e.formatMessage({
                id: `learningBlock.energyEfficiencySankey.engine.wasted`,
                defaultMessage: `Thermal and sound energy to surroundings`,
              }),
            };
          default:
            return {
              input: e.formatMessage({
                id: `learningBlock.energyEfficiencySankey.bulb.input`,
                defaultMessage: `Electrical energy in`,
              }),
              useful: e.formatMessage({
                id: `learningBlock.energyEfficiencySankey.bulb.useful`,
                defaultMessage: `Useful light energy`,
              }),
              wasted: e.formatMessage({
                id: `learningBlock.energyEfficiencySankey.bulb.wasted`,
                defaultMessage: `Thermal energy to surroundings`,
              }),
            };
        }
      }),
      (k = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = x(e),
          a = w(i),
          o = O(r, i.system),
          s = t === `thumbnail`,
          c = s ? 58 : 66,
          u = s ? 10 : 8,
          d = s ? 108 : 224,
          f = (c * i.efficiency) / 100,
          p = c - f,
          m = u + f,
          h = u + c,
          g = s ? 126 : 294,
          _ = s ? 108 : 104,
          v = s ? 142 : 134,
          y = s ? 236 : 552,
          b = s ? 13 : 20,
          S = s ? 14 : 19,
          C = g + p,
          T = g + p / 2,
          k = r.formatMessage(
            {
              id: `learningBlock.energyEfficiencySankey.visual.aria`,
              defaultMessage: `Energy Sankey diagram. {inputLabel}: {inputCount, plural, one {{input} joule} other {{input} joules}}, 100%. {usefulLabel}: {usefulCount, plural, one {{useful} joule} other {{useful} joules}}, {efficiency}%. {wastedLabel}: {wastedCount, plural, one {{wasted} joule} other {{wasted} joules}}, {wastedPercent}%. The outputs sum to the input.`,
            },
            {
              inputCount:
                a.input > 0 && a.input < 0.001
                  ? l(a.input, { maximumSignificantDigits: 3 })
                  : l(a.input, { maximumFractionDigits: 9 }),
              usefulCount:
                a.useful > 0 && a.useful < 0.001
                  ? l(a.useful, { maximumSignificantDigits: 3 })
                  : l(a.useful, { maximumFractionDigits: 9 }),
              wastedCount:
                a.wasted > 0 && a.wasted < 0.001
                  ? l(a.wasted, { maximumSignificantDigits: 3 })
                  : l(a.wasted, { maximumFractionDigits: 9 }),
              inputLabel: o.input,
              input: D(r, a.input),
              usefulLabel: o.useful,
              useful: D(r, a.useful),
              efficiency: D(r, a.efficiency),
              wastedLabel: o.wasted,
              wasted: D(r, a.wasted),
              wastedPercent: D(r, a.wastedPercent),
            },
          ),
          A = (0, E.jsxs)(`svg`, {
            "aria-hidden": `true`,
            viewBox: s ? `0 0 244 164` : `0 0 560 164`,
            className: `block h-auto w-full`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, E.jsx)(`path`, {
                d: `M 4 ${u} H ${d} V ${h} H 4 Z`,
                fill: `var(--learning-block-color-companion)`,
              }),
              f > 0
                ? (0, E.jsx)(`path`, {
                    d: `M ${d} ${u} H ${y - b} L ${y} ${(u + m) / 2} L ${y - b} ${m} H ${d} Z`,
                    fill: `var(--learning-block-color-primary)`,
                  })
                : null,
              p > 0
                ? (0, E.jsx)(`path`, {
                    d: `M ${d} ${m} C ${d + 42} ${m}, ${C} ${h + 12}, ${C} ${_} V ${v} L ${T} ${v + S} L ${g} ${v} V ${_} C ${g} ${h + 14}, ${d + 28} ${h}, ${d} ${h} Z`,
                    fill: `var(--learning-block-color-secondary)`,
                  })
                : null,
            ],
          });
        return s
          ? (0, E.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center`,
              role: `img`,
              "aria-label": k,
              children: A,
            })
          : (0, E.jsxs)(`div`, {
              className: `text-token-text-primary mx-auto w-full max-w-[720px] px-6 py-6`,
              role: `img`,
              "aria-label": k,
              children: [
                (0, E.jsxs)(`div`, {
                  className: `grid grid-cols-2 gap-x-4`,
                  children: [
                    (0, E.jsxs)(`div`, {
                      className: `min-w-0 text-xs font-semibold`,
                      children: [
                        (0, E.jsx)(`div`, { children: o.input }),
                        (0, E.jsxs)(`div`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: [D(r, a.input), ` J · 100%`],
                        }),
                      ],
                    }),
                    (0, E.jsxs)(`div`, {
                      className: `min-w-0 text-right text-xs font-semibold`,
                      children: [
                        (0, E.jsx)(`div`, { children: o.useful }),
                        (0, E.jsxs)(`div`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: [
                            D(r, a.useful),
                            ` J ·`,
                            ` `,
                            D(r, a.efficiency),
                            `%`,
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                A,
                (0, E.jsxs)(`div`, {
                  className: `mx-auto mt-1 w-fit max-w-full text-center text-xs font-semibold`,
                  children: [
                    (0, E.jsx)(`div`, { children: o.wasted }),
                    (0, E.jsxs)(`div`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: [
                        D(r, a.wasted),
                        ` J ·`,
                        ` `,
                        D(r, a.wastedPercent),
                        `%`,
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (A = ({ values: e, setValues: t }) => {
        let r = n(),
          i = x(e);
        return (0, E.jsx)(o, {
          children: (0, E.jsx)(f, {
            inputs: [
              u(
                `initial_efficiency_percent`,
                {
                  min: 0,
                  max: 100,
                  step: 0.1,
                  variable: `Efficiency`,
                  unit: `%`,
                },
                e,
                t,
                {
                  value: i.efficiency,
                  variable: r.formatMessage({
                    id: `learningBlock.energyEfficiencySankey.control.efficiency`,
                    defaultMessage: `Efficiency`,
                  }),
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.energyEfficiencySankey.control.efficiency.aria`,
                    defaultMessage: `Change the percentage of input energy transferred usefully`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = n(),
          r = w(x(e)),
          i = r.approximate ? `\\approx` : `=`;
        return (0, E.jsx)(s, {
          children: (0, E.jsx)(a, {
            format: `katex`,
            content: `${m(D(t, r.useful))}\\,\\mathrm{J}+${m(D(t, r.wasted))}\\,\\mathrm{J}${i}${m(D(t, r.input))}\\,\\mathrm{J}`,
          }),
        });
      }));
  }))();
}
M();
export {
  j as EnergyEfficiencySankeyCaption,
  A as EnergyEfficiencySankeyControls,
  k as EnergyEfficiencySankeyVisualization,
};
//# sourceMappingURL=visualization-eea02d8c3c02.js.map
