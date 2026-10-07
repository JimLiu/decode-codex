import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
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
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as x, r as S, t as C } from "./model-235829f7022e.js";
var w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (d(),
      o(),
      n(),
      s(),
      p(),
      _(),
      y(),
      h(),
      S(),
      (w = i()),
      (T = `var(--learning-block-color-companion)`),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-color-primary)`),
      (O = 600),
      (k = 450),
      (A = (e, t, n = 2) =>
        e.formatNumber(t, { maximumFractionDigits: n, useGrouping: !1 })),
      (j = ({ direction: e }) => {
        let t = e === `heating` ? 7 : e === `cooling` ? 2 : 4;
        return (0, w.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-8 w-16 shrink-0`,
          viewBox: `0 0 64 32`,
          children: [
            (0, w.jsx)(`rect`, {
              x: `3`,
              y: `3`,
              width: `58`,
              height: `26`,
              rx: `5`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `1.5`,
            }),
            [
              [17, 12, -1, -1],
              [31, 20, 1, -1],
              [47, 11, 1, 1],
            ].map(([e, n, r, i]) =>
              (0, w.jsxs)(
                `g`,
                {
                  children: [
                    (0, w.jsx)(g, {
                      from: { x: e - r * t, y: n - i * t * 0.5 },
                      to: { x: e - r * 2, y: n - i },
                      color: E,
                      strokeWidth: 1.6,
                    }),
                    (0, w.jsx)(`circle`, { cx: e, cy: n, r: `2.4`, fill: E }),
                  ],
                },
                `${e}-${n}`,
              ),
            ),
          ],
        });
      }),
      (M = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = x(e),
          o = n === `thumbnail`,
          s = [
            {
              x: a.initial_temperature_k,
              y: a.initial_pressure_kpa,
              label: o ? void 0 : `1`,
              labelPosition: a.direction === `cooling` ? `right` : `left`,
              labelPillColorOverride: {
                fill: `var(--bg-primary)`,
                stroke: T,
                text: `var(--text-primary)`,
              },
              appearance: {
                fill: T,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: o ? 6 : 4,
              },
            },
            {
              x: a.finalTemperatureK,
              y: a.finalPressureKpa,
              label: o ? void 0 : `2`,
              labelPosition:
                a.direction === `cooling` || a.finalTemperatureK > 540
                  ? `left`
                  : `right`,
              appearance: {
                fill: E,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: o ? 7 : 4.5,
              },
            },
          ],
          c =
            a.direction === `heating`
              ? i.formatMessage({
                  id: `learningBlock.gayLussacsLaw.heatingCue`,
                  defaultMessage: `Heating · faster particles, stronger wall collisions`,
                })
              : a.direction === `cooling`
                ? i.formatMessage({
                    id: `learningBlock.gayLussacsLaw.coolingCue`,
                    defaultMessage: `Cooling · slower particles, weaker wall collisions`,
                  })
                : i.formatMessage({
                    id: `learningBlock.gayLussacsLaw.unchangedCue`,
                    defaultMessage: `Same temperature · unchanged collisions`,
                  });
        return (0, w.jsxs)(`div`, {
          className: `text-token-text-primary flex w-full flex-col`,
          children: [
            !o &&
              (0, w.jsxs)(`div`, {
                className: `flex items-center gap-3 text-xs`,
                children: [
                  (0, w.jsx)(j, { direction: a.direction }),
                  (0, w.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [
                      (0, w.jsx)(`div`, {
                        className: `text-token-text-primary font-semibold`,
                        children: (0, w.jsx)(t, {
                          id: `learningBlock.gayLussacsLaw.rigidContainer`,
                          defaultMessage: `Same sealed sample · n and V fixed`,
                        }),
                      }),
                      (0, w.jsx)(`div`, {
                        className: `text-token-text-secondary`,
                        children: c,
                      }),
                    ],
                  }),
                ],
              }),
            (0, w.jsx)(v, {
              ...b(n),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: O, yMin: 0, yMax: k },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: [
                {
                  id: `ideal-extrapolation`,
                  kind: `line-segment`,
                  from: { x: 0, y: 0 },
                  to: { x: C.min, y: a.pressurePerKelvin * C.min },
                  stroke: D,
                  strokeWidth: 2,
                  strokeDasharray: `5 4`,
                  opacity: 0.8,
                },
                {
                  id: `pressure-temperature`,
                  kind: `line-segment`,
                  from: { x: C.min, y: a.pressurePerKelvin * C.min },
                  to: { x: O, y: a.pressurePerKelvin * O },
                  stroke: D,
                  strokeWidth: o ? 2.8 : 2.2,
                },
              ],
              segments: [
                {
                  from: { x: a.initial_temperature_k, y: 0 },
                  to: { x: a.initial_temperature_k, y: a.initial_pressure_kpa },
                  kind: `guide`,
                  stroke: T,
                  strokeWidth: o ? 2 : 1.2,
                  strokeDasharray: `4 4`,
                },
                {
                  from: { x: 0, y: a.initial_pressure_kpa },
                  to: { x: a.initial_temperature_k, y: a.initial_pressure_kpa },
                  kind: `guide`,
                  stroke: T,
                  strokeWidth: o ? 2 : 1.2,
                  strokeDasharray: `4 4`,
                },
                {
                  from: { x: a.finalTemperatureK, y: 0 },
                  to: { x: a.finalTemperatureK, y: a.finalPressureKpa },
                  kind: `guide`,
                  stroke: E,
                  strokeWidth: o ? 2 : 1.2,
                  strokeDasharray: `4 4`,
                },
                {
                  from: { x: 0, y: a.finalPressureKpa },
                  to: { x: a.finalTemperatureK, y: a.finalPressureKpa },
                  kind: `guide`,
                  stroke: E,
                  strokeWidth: o ? 2 : 1.2,
                  strokeDasharray: `4 4`,
                },
              ],
              points: s,
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.gayLussacsLaw.aria`,
                  defaultMessage: `Pressure-temperature plot for the same sealed rigid gas sample. State 1 is {temperatureOneCount, plural, one {{temperatureOne} kelvin} other {{temperatureOne} kelvin}} and {pressureOneCount, plural, one {{pressureOne} kilopascal} other {{pressureOne} kilopascals}}. State 2 is {temperatureTwoCount, plural, one {{temperatureTwo} kelvin} other {{temperatureTwo} kelvin}} and {pressureTwoCount, plural, one {{pressureTwo} kilopascal} other {{pressureTwo} kilopascals}}. Volume and gas amount are fixed, so pressure changes in the same proportion as Kelvin temperature.`,
                },
                {
                  temperatureOneCount: f(a.initial_temperature_k, {
                    maximumFractionDigits: 2,
                  }),
                  pressureOneCount: f(a.initial_pressure_kpa, {
                    maximumFractionDigits: 2,
                  }),
                  temperatureTwoCount: f(a.finalTemperatureK, {
                    maximumFractionDigits: 2,
                  }),
                  pressureTwoCount: f(a.finalPressureKpa, {
                    maximumFractionDigits: 2,
                  }),
                  temperatureOne: A(i, a.initial_temperature_k),
                  pressureOne: A(i, a.initial_pressure_kpa),
                  temperatureTwo: A(i, a.finalTemperatureK),
                  pressureTwo: A(i, a.finalPressureKpa),
                },
              ),
              showCoordinateTooltip: !1,
              xAxisLabelStyle: `foreground_text`,
              yAxisLabelStyle: `foreground_text`,
              seriesStrokeWidthScale: o ? 1.5 : 1,
              xAxisLabel: o
                ? void 0
                : i.formatMessage({
                    id: `learningBlock.gayLussacsLaw.xAxis`,
                    defaultMessage: `Temperature (K)`,
                  }),
              yAxisLabel: o
                ? void 0
                : i.formatMessage({
                    id: `learningBlock.gayLussacsLaw.yAxis`,
                    defaultMessage: `Pressure (kPa)`,
                  }),
            }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        let i = r(),
          o = x(e);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.gayLussacsLaw.controlsHelp`,
            defaultMessage: `Change the final Kelvin temperature to heat or cool the same sealed, rigid gas sample. Its pressure changes proportionally while volume and gas amount stay fixed.`,
          }),
          children: (0, w.jsx)(m, {
            inputs: [
              {
                variable: `T_2`,
                variableFormat: `katex`,
                unit: `K`,
                min: C.min,
                max: C.max,
                step: C.step,
                value: o.finalTemperatureK,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.gayLussacsLaw.finalTemperature`,
                  defaultMessage: `Final temperature in kelvin`,
                }),
                onChange: (e) =>
                  n(
                    {
                      initial_temperature_k: o.initial_temperature_k,
                      initial_pressure_kpa: o.initial_pressure_kpa,
                      finalTemperatureK: e,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        let n = r(),
          i = x(e),
          a = (e) => Math.round(e * 100),
          o =
            a(i.initial_pressure_kpa) * a(i.finalTemperatureK) ===
            a(i.finalPressureKpa) * a(i.initial_temperature_k)
              ? `=`
              : `\\approx`,
          s =
            i.direction === `heating`
              ? n.formatMessage({
                  id: `learningBlock.gayLussacsLaw.heating`,
                  defaultMessage: `Heating`,
                })
              : i.direction === `cooling`
                ? n.formatMessage({
                    id: `learningBlock.gayLussacsLaw.cooling`,
                    defaultMessage: `Cooling`,
                  })
                : n.formatMessage({
                    id: `learningBlock.gayLussacsLaw.unchanged`,
                    defaultMessage: `Unchanged`,
                  });
        return (0, w.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(c, {
              content: `\\frac{${A(n, i.initial_pressure_kpa)}}{${A(n, i.initial_temperature_k)}}${o}\\frac{${A(n, i.finalPressureKpa)}}{${A(n, i.finalTemperatureK)}}\\approx${A(n, i.pressurePerKelvin, 3)}\\;\\text{kPa/K}`,
              format: `katex`,
            }),
            (0, w.jsx)(c, {
              children: (0, w.jsx)(t, {
                id: `learningBlock.gayLussacsLaw.result`,
                defaultMessage: `{change}: T and P are both {ratio}× their initial values; 0 K is an ideal extrapolation`,
                values: { change: s, ratio: A(n, i.temperatureRatio, 2) },
              }),
            }),
          ],
        });
      }));
  }))();
}
F();
export {
  P as GayLussacsLawCaption,
  N as GayLussacsLawControls,
  M as GayLussacsLawVisualization,
};
//# sourceMappingURL=visualization-0f5f3ad08bcf.js.map
