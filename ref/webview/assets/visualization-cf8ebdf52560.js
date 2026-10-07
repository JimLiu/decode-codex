import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { i as p, o as m } from "./format-number-input-b026fe0339b2.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import {
  a as b,
  c as x,
  d as S,
  l as C,
  n as w,
  o as T,
  r as E,
  s as D,
  t as O,
  u as k,
} from "./model-a1c2220761f3.js";
var A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (p(),
      n(),
      g(),
      s(),
      d(),
      a(),
      v(),
      C(),
      (A = i()),
      (j = 4),
      (M = 0.08),
      (N = [
        { xPhase: 0.06, yPhase: 0.72 },
        { xPhase: 0.31, yPhase: 0.18 },
        { xPhase: 0.57, yPhase: 0.9 },
        { xPhase: 0.82, yPhase: 0.43 },
        { xPhase: 1.08, yPhase: 0.05 },
        { xPhase: 1.34, yPhase: 0.62 },
        { xPhase: 1.61, yPhase: 0.29 },
        { xPhase: 1.87, yPhase: 0.83 },
      ]),
      (P = (e) => {
        let t = ((e % 2) + 2) % 2;
        return 1 - Math.abs(t - 1);
      }),
      (F = (e, t, n) => ({
        x: 6 + P(e.xPhase + t * n * 2) * 88,
        y: 8 + P(e.yPhase + t * n * 2.4) * 84,
      })),
      (I = (e, t) => {
        let n = e.toFixed(t);
        return t === 0 ? n : n.replace(/(\.\d*?)0+$/, `$1`).replace(/\.$/, ``);
      }),
      (L = (e) => {
        switch (e) {
          case `cooling`:
            return `❄️`;
          case `heating`:
            return `🔥`;
          case `same`:
            return `↔️`;
        }
      }),
      (R = ({ cue: e }) => {
        switch (e) {
          case `cooling`:
            return (0, A.jsx)(t, {
              id: `learningBlock.combinedGasLaw.coolingCue`,
              defaultMessage: `Cooling`,
            });
          case `heating`:
            return (0, A.jsx)(t, {
              id: `learningBlock.combinedGasLaw.heatingCue`,
              defaultMessage: `Heating`,
            });
          case `same`:
            return (0, A.jsx)(t, {
              id: `learningBlock.combinedGasLaw.sameTemperatureCue`,
              defaultMessage: `Same temperature`,
            });
        }
      }),
      (z = ({
        stateNumber: e,
        pressureAtm: n,
        volumeLiters: r,
        temperatureKelvin: i,
        loadRatio: a,
        particleCycles: o,
        progress: s,
        temperatureCue: c,
        isThumbnail: l,
      }) => {
        "use forget";
        let u = l ? 64 : 128,
          d = l ? 47 : 112,
          p = x(r) * d,
          m = l ? 4 : 6,
          h = (l ? 28 : 38) + a * (l ? 14 : 24);
        return (0, A.jsxs)(`section`, {
          className: l
            ? `flex min-w-0 flex-col items-center justify-center gap-0.5`
            : `flex min-w-0 flex-col items-center`,
          "data-gas-state": e,
          "data-particle-cycles": o,
          "data-temperature-kelvin": i,
          children: [
            (0, A.jsx)(`div`, {
              className: l
                ? `sr-only`
                : `text-token-text-primary flex h-5 items-center justify-center gap-1 text-xs font-semibold`,
              children: l
                ? e === 1
                  ? (0, A.jsx)(t, {
                      id: `learningBlock.combinedGasLaw.thumbnailState1`,
                      defaultMessage: `State 1 · {count} particles`,
                      values: { count: 8 },
                    })
                  : (0, A.jsx)(t, {
                      id: `learningBlock.combinedGasLaw.thumbnailState2`,
                      defaultMessage: `State 2 · {count} particles`,
                      values: { count: 8 },
                    })
                : e === 1
                  ? (0, A.jsx)(t, {
                      id: `learningBlock.combinedGasLaw.state1`,
                      defaultMessage: `State 1`,
                    })
                  : (0, A.jsx)(t, {
                      id: `learningBlock.combinedGasLaw.state2`,
                      defaultMessage: `State 2`,
                    }),
            }),
            l
              ? null
              : (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsx)(`div`, {
                      className: `text-token-text-secondary flex h-5 min-w-0 items-center justify-center gap-1 text-xs`,
                      children: c
                        ? (0, A.jsxs)(A.Fragment, {
                            children: [
                              (0, A.jsx)(`span`, {
                                "aria-hidden": `true`,
                                children: L(c),
                              }),
                              (0, A.jsx)(`span`, {
                                className: `truncate`,
                                children: (0, A.jsx)(R, { cue: c }),
                              }),
                            ],
                          })
                        : null,
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `text-token-text-secondary flex h-5 items-center gap-1 text-xs`,
                      children: [
                        (0, A.jsx)(`span`, {
                          "aria-hidden": `true`,
                          children: `⚖️`,
                        }),
                        (0, A.jsx)(f, {
                          latex: `P_{\\mathrm{ext}}=${I(n, 2)}\\,\\mathrm{atm}`,
                        }),
                      ],
                    }),
                  ],
                }),
            (0, A.jsxs)(`div`, {
              className: `relative w-full`,
              style: { height: `${u}px`, maxWidth: `118px` },
              children: [
                (0, A.jsx)(`div`, {
                  "aria-hidden": `true`,
                  className: `border-token-border-heavy absolute inset-0 overflow-hidden rounded-b-xl border-x-2 border-b-2`,
                  children: (0, A.jsx)(`div`, {
                    className: `absolute inset-x-0 bottom-0 transition-[height] duration-300 motion-reduce:transition-none`,
                    style: {
                      height: `${p}px`,
                      background: `var(--learning-block-accent-surface)`,
                    },
                    children: N.map((e, t) => {
                      let n = F(e, s, o);
                      return (0, A.jsx)(
                        `span`,
                        {
                          className: `absolute rounded-full`,
                          style: {
                            width: `${m}px`,
                            height: `${m}px`,
                            left: `${n.x}%`,
                            top: `${n.y}%`,
                            background: `var(--learning-block-accent)`,
                            transform: `translate(-50%, -50%)`,
                          },
                        },
                        t,
                      );
                    }),
                  }),
                }),
                (0, A.jsx)(`div`, {
                  "aria-hidden": `true`,
                  className: `bg-token-bg-secondary absolute left-1/2 h-3 rounded-sm border border-[var(--learning-block-color-primary)] transition-[bottom,width] duration-300 motion-reduce:transition-none`,
                  style: {
                    bottom: `${p + 8}px`,
                    width: `${h}px`,
                    transform: `translateX(-50%)`,
                  },
                }),
                (0, A.jsx)(`div`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-x-[-4px] h-2 rounded-full transition-[bottom] duration-300 motion-reduce:transition-none`,
                  style: {
                    bottom: `${p}px`,
                    background: `var(--learning-block-color-primary)`,
                  },
                }),
              ],
            }),
            l
              ? (0, A.jsxs)(`div`, {
                  className: `text-token-text-primary flex min-w-0 flex-col items-center text-xs leading-3`,
                  children: [
                    (0, A.jsx)(f, {
                      latex: `P_${e}=${I(n, 2)}\\,\\mathrm{atm}\\; V_${e}=${I(r, 1)}\\,\\mathrm{L}`,
                    }),
                    (0, A.jsx)(f, { latex: `T_${e}=${I(i, 0)}\\,\\mathrm{K}` }),
                  ],
                })
              : (0, A.jsxs)(`div`, {
                  className: `text-token-text-primary flex min-w-0 flex-col items-center gap-0.5 pt-1 text-xs leading-4`,
                  children: [
                    (0, A.jsx)(f, {
                      latex: `P_${e}=${I(n, 2)}\\,\\mathrm{atm}`,
                    }),
                    (0, A.jsx)(f, { latex: `V_${e}=${I(r, 1)}\\,\\mathrm{L}` }),
                    (0, A.jsx)(f, { latex: `T_${e}=${I(i, 0)}\\,\\mathrm{K}` }),
                  ],
                }),
          ],
        });
      }),
      (B = ({ values: e, progress: t, isThumbnail: n }) => {
        "use forget";
        let i = r(),
          a = S(e),
          o = D(a.temperature2Kelvin),
          s = T(a.temperature2Kelvin),
          c = i.formatMessage(
            {
              id: `learningBlock.combinedGasLaw.visualizationAriaLabel`,
              defaultMessage: `Two sealed weighted-piston cylinders each contain {particleCount} gas particles. State 1 stays at {pressure1} atmospheres, {volume1} liters, and {temperature1} kelvin. State 2 has an external load of {pressure2Count, plural, one {{pressure2} atmosphere} other {{pressure2} atmospheres}}; its gas pressure matches that load, its temperature is {temperature2Count, plural, one {{temperature2} kelvin} other {{temperature2} kelvin}}, and its piston settles at {volume2Count, plural, one {{volume2} liter} other {{volume2} liters}}. {temperatureCue, select, heating {State 2 is being heated, so its particles move faster than in State 1.} cooling {State 2 is being cooled, so its particles move slower than in State 1.} other {Both states have the same temperature and particle speed.}} Both pressure times volume divided by temperature ratios equal {ratio} atmosphere liters per kelvin.`,
            },
            {
              pressure2Count: m(a.pressure2Atm, { maximumFractionDigits: 2 }),
              temperature2Count: m(a.temperature2Kelvin, {
                maximumFractionDigits: 3,
              }),
              volume2Count: m(a.volume2Liters, { maximumFractionDigits: 1 }),
              particleCount: 8,
              pressure1: i.formatNumber(w.pressureAtm),
              volume1: i.formatNumber(w.volumeLiters),
              temperature1: i.formatNumber(w.temperatureKelvin),
              pressure2: i.formatNumber(a.pressure2Atm, {
                maximumFractionDigits: 2,
              }),
              temperature2: i.formatNumber(a.temperature2Kelvin),
              temperatureCue: o,
              volume2: i.formatNumber(a.volume2Liters, {
                maximumFractionDigits: 1,
              }),
              ratio: i.formatNumber(a.state2Ratio, {
                maximumFractionDigits: 3,
              }),
            },
          );
        return (0, A.jsxs)(`div`, {
          role: `img`,
          "aria-label": c,
          className: n
            ? `grid h-full min-h-0 w-full items-center px-1`
            : `grid h-full min-h-0 w-full items-center px-4 max-sm:px-2`,
          "data-gas-comparison-scene": !0,
          style: {
            columnGap: n ? `4px` : `8px`,
            gridTemplateColumns: n
              ? `minmax(0, 1fr) 20px minmax(0, 1fr)`
              : `minmax(0, 1fr) 32px minmax(0, 1fr)`,
          },
          children: [
            (0, A.jsx)(z, {
              stateNumber: 1,
              pressureAtm: w.pressureAtm,
              volumeLiters: w.volumeLiters,
              temperatureKelvin: w.temperatureKelvin,
              loadRatio: b(w.pressureAtm),
              particleCycles: T(w.temperatureKelvin),
              progress: t,
              isThumbnail: n,
            }),
            (0, A.jsxs)(`div`, {
              "aria-hidden": `true`,
              className: n
                ? `text-token-text-secondary flex flex-col items-center justify-center gap-1`
                : `text-token-text-secondary flex flex-col items-center gap-2 text-lg`,
              children: [
                n
                  ? (0, A.jsx)(`svg`, {
                      width: 24,
                      height: 16,
                      viewBox: `0 0 24 16`,
                      children: (0, A.jsx)(y, {
                        anchor: { x: 1, y: 8 },
                        toward: { x: 23, y: 8 },
                        size: 1,
                        minLength: 21,
                        maxLength: 21,
                        strokeWidth: 1.5,
                        color: `var(--text-secondary)`,
                      }),
                    })
                  : (0, A.jsx)(`span`, { children: `→` }),
                (0, A.jsx)(f, { latex: `=` }),
              ],
            }),
            (0, A.jsx)(z, {
              stateNumber: 2,
              pressureAtm: a.pressure2Atm,
              volumeLiters: a.volume2Liters,
              temperatureKelvin: a.temperature2Kelvin,
              loadRatio: b(a.pressure2Atm),
              particleCycles: s,
              progress: t,
              temperatureCue: o,
              isThumbnail: n,
            }),
          ],
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = k(e),
          o = i.formatMessage({
            id: `learningBlock.combinedGasLaw.finalExternalPressureControl`,
            defaultMessage: `Final external pressure`,
          }),
          s = i.formatMessage({
            id: `learningBlock.combinedGasLaw.finalTemperatureControl`,
            defaultMessage: `Final absolute temperature`,
          });
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.combinedGasLaw.controlsScreenReaderDescription`,
            defaultMessage: `Adjust the final external pressure or absolute temperature. The amount of ideal gas and state 1 remain fixed. The final piston settles where gas pressure equals the selected external pressure, while pressure times volume divided by absolute temperature remains constant.`,
          }),
          children: (0, A.jsx)(_, {
            inputs: [
              h(
                `pressure2Atm`,
                { ...O, variable: `P_2`, variableFormat: `katex`, unit: `atm` },
                a,
                n,
                { ariaLabel: o },
              ),
              h(
                `temperature2Kelvin`,
                { ...E, variable: `T_2`, variableFormat: `katex`, unit: `K` },
                a,
                n,
                { ariaLabel: s, formatValueForInput: (e) => I(e, 0) },
              ),
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        "use forget";
        let n = S(e),
          r = D(n.temperature2Kelvin),
          i = `\\frac{(${I(w.pressureAtm, 2)})(${I(w.volumeLiters, 1)})}{${w.temperatureKelvin}}=\\frac{(${I(n.pressure2Atm, 2)})(${I(n.volume2Liters, 1)})}{${I(n.temperature2Kelvin, 0)}}=${I(n.state2Ratio, 3)}\\,\\mathrm{atm\\,L/K}`,
          a = { volume: I(n.volume2Liters, 1), pressure: I(n.pressure2Atm, 2) };
        return (0, A.jsxs)(u, {
          children: [
            (0, A.jsx)(c, { content: i, format: `katex` }),
            (0, A.jsx)(c, {
              children:
                r === `heating`
                  ? (0, A.jsx)(t, {
                      id: `learningBlock.combinedGasLaw.heatingCaption`,
                      defaultMessage: `The piston settles at {volume} L where gas pressure matches the {pressure} atm load; heating makes the particles move faster`,
                      values: a,
                    })
                  : r === `cooling`
                    ? (0, A.jsx)(t, {
                        id: `learningBlock.combinedGasLaw.coolingCaption`,
                        defaultMessage: `The piston settles at {volume} L where gas pressure matches the {pressure} atm load; cooling makes the particles move slower`,
                        values: a,
                      })
                    : (0, A.jsx)(t, {
                        id: `learningBlock.combinedGasLaw.equalTemperatureCaption`,
                        defaultMessage: `The piston settles at {volume} L where gas pressure matches the {pressure} atm load; both states have the same particle speed`,
                        values: a,
                      }),
            }),
          ],
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = k(e),
          a = t === `thumbnail`,
          s = n.formatMessage({
            id: `learningBlock.combinedGasLaw.particleAnimationControls`,
            defaultMessage: `Gas particle motion animation controls`,
          });
        return a
          ? (0, A.jsx)(`div`, {
              className: `text-token-text-primary h-full min-h-0 w-full`,
              children: (0, A.jsx)(B, {
                values: i,
                progress: 0.58,
                isThumbnail: !0,
              }),
            })
          : (0, A.jsx)(`div`, {
              className: `text-token-text-primary h-[340px] max-h-[380px] w-full max-sm:h-[330px]`,
              children: (0, A.jsx)(o, {
                durationSeconds: j,
                timeStepSeconds: M,
                endPauseSeconds: 0.35,
                ariaLabel: s,
                children: ({ progress: e }) =>
                  (0, A.jsx)(`div`, {
                    className: `h-full min-h-0 w-full pb-12`,
                    children: (0, A.jsx)(B, {
                      values: i,
                      progress: e,
                      isThumbnail: !1,
                    }),
                  }),
              }),
            });
      }));
  }))();
}
W();
export {
  H as CombinedGasLawCaption,
  V as CombinedGasLawControls,
  U as CombinedGasLawVisualization,
};
//# sourceMappingURL=visualization-cf8ebdf52560.js.map
