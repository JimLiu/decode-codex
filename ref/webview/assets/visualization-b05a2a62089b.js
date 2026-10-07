import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, o as p, r as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { a as y, t as b } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as x,
  t as S,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as C, t as w } from "./svg-arrow-110061980a04.js";
import {
  a as T,
  i as E,
  n as D,
  o as O,
  r as k,
  s as A,
  t as j,
} from "./model-3fdea9ffafb6.js";
var M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (s(),
      r(),
      c(),
      h(),
      f(),
      y(),
      x(),
      _(),
      C(),
      T(),
      (M = a()),
      (N = {
        methane: `var(--learning-block-color-primary)`,
        oxygen: `var(--learning-block-color-secondary)`,
        "carbon-monoxide": `var(--learning-block-color-third)`,
        nitrogen: `var(--learning-block-color-companion)`,
        helium: `var(--learning-block-color-fourth)`,
      }),
      (P = {
        methane: `CH₄`,
        oxygen: `O₂`,
        "carbon-monoxide": `CO`,
        nitrogen: `N₂`,
        helium: `He`,
      }),
      (F = {
        methane: void 0,
        oxygen: void 0,
        "carbon-monoxide": `7 3`,
        nitrogen: `4 3`,
        helium: `2 3`,
      }),
      (I = {
        methane: t({
          id: `learningBlock.gasSolubility.gas.methane`,
          defaultMessage: `Methane`,
        }),
        oxygen: t({
          id: `learningBlock.gasSolubility.gas.oxygen`,
          defaultMessage: `Oxygen`,
        }),
        "carbon-monoxide": t({
          id: `learningBlock.gasSolubility.gas.carbonMonoxide`,
          defaultMessage: `Carbon monoxide`,
        }),
        nitrogen: t({
          id: `learningBlock.gasSolubility.gas.nitrogen`,
          defaultMessage: `Nitrogen`,
        }),
        helium: t({
          id: `learningBlock.gasSolubility.gas.helium`,
          defaultMessage: `Helium`,
        }),
      }),
      (L = (e, t) =>
        e.formatMessage({
          ...I[t],
          description: `Gas name used in the gas-solubility curve legend and caption.`,
        })),
      (R = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: t < 1 ? 2 : 1,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (z = ({ values: e, setValues: t }) => {
        let r = i(),
          a = O(e),
          s = m(r);
        return (0, M.jsx)(u, {
          screenReaderContent: (0, M.jsx)(n, {
            id: `learningBlock.gasSolubility.controls.description`,
            defaultMessage: `Temperature and gas partial-pressure sliders update the equilibrium solubility curves. Warmer water holds less of each gas; increasing the gas's partial pressure increases its equilibrium concentration proportionally.`,
          }),
          children: (0, M.jsx)(g, {
            inputs: [
              {
                variable: r.formatMessage({
                  id: `learningBlock.gasSolubility.controls.temperature`,
                  defaultMessage: `Water temperature`,
                }),
                unit: `°C`,
                min: k.min,
                max: k.max,
                step: k.step,
                value: a.temperature_c,
                ...s,
                onChange: (e) => {
                  t(
                    { ...a, temperature_c: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: r.formatMessage({
                  id: `learningBlock.gasSolubility.controls.pressure`,
                  defaultMessage: `Partial pressure · each gas`,
                }),
                unit: `atm`,
                min: D.min,
                max: D.max,
                step: D.step,
                value: a.partial_pressure_atm,
                ...s,
                onChange: (e) => {
                  t(
                    { ...a, partial_pressure_atm: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        let t = i(),
          n = E(e)
            .results.map(
              ({ gas: e, concentrationMillimolar: n }) => `${P[e]} ${R(t, n)}`,
            )
            .join(` · `);
        return (0, M.jsx)(d, {
          children: (0, M.jsx)(l, {
            content: t.formatMessage(
              {
                id: `learningBlock.gasSolubility.caption`,
                defaultMessage: `{concentrations} × 10⁻³ mol/L`,
              },
              { concentrations: n },
            ),
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = t === `thumbnail`,
          a = E(e),
          o = a.results.find(({ gas: e }) => e === a.focus_gas),
          s = [
            {
              from: { x: a.temperature_c, y: 0 },
              to: { x: a.temperature_c, y: 5 },
              kind: `guide`,
              stroke: `color-mix(in srgb, var(--text-secondary) 72%, transparent)`,
              strokeWidth: r ? 1 : 1.2,
              strokeDasharray: `4 4`,
            },
          ],
          c = n.formatMessage(
            {
              id: `learningBlock.gasSolubility.visualization.description`,
              defaultMessage: `Gas-solubility curves for methane, oxygen, carbon monoxide, nitrogen, and helium in water. Each curve represents a separate sample at the same gas partial pressure. At {temperatureCount, plural, one {{temperature} degree Celsius} other {{temperature} degrees Celsius}} and {pressureCount, plural, one {{pressure} atmosphere} other {{pressure} atmospheres}} partial pressure per gas, {gas} has an equilibrium concentration of {concentrationCount, plural, one {{concentration} millimole per liter} other {{concentration} millimoles per liter}}. All five curves decrease as temperature rises, and their concentrations scale with partial pressure; excess dissolved gas can escape when capacity falls.`,
            },
            {
              pressureCount: p(a.partial_pressure_atm, {
                maximumFractionDigits: 2,
              }),
              concentrationCount: p(o?.concentrationMillimolar ?? 0, {
                maximumFractionDigits: 2,
              }),
              temperature: R(n, a.temperature_c),
              temperatureCount: p(a.temperature_c, {
                maximumFractionDigits: 2,
              }),
              pressure: R(n, a.partial_pressure_atm),
              gas: L(n, a.focus_gas),
              concentration: R(n, o?.concentrationMillimolar ?? 0),
            },
          ),
          l = (0, M.jsx)(b, {
            ...S(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 30, yMin: 0, yMax: 5 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: j.map((e) => ({
              id: e,
              kind: `polyline`,
              points: Array.from({ length: 31 }, (t, n) => ({
                x: n,
                y: A(e, n, a.partial_pressure_atm),
              })),
              stroke: N[e],
              strokeWidth: e === a.focus_gas ? 3 : 2.3,
              strokeDasharray: F[e],
              opacity: 1,
            })),
            segments: s,
            points: a.results.map(({ gas: e, concentrationMillimolar: t }) => ({
              x: a.temperature_c,
              y: t,
              appearance: {
                fill: N[e],
                stroke: `var(--bg-primary)`,
                strokeWidth: e === a.focus_gas ? 1.5 : 1,
                radius: e === a.focus_gas ? 4.2 : 3,
              },
            })),
            legend: r
              ? void 0
              : j.map((e) => ({
                  label: P[e],
                  stroke: N[e],
                  strokeDasharray: F[e],
                  active: e === a.focus_gas,
                })),
            ariaLabel: c,
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: r ? 1.8 : 1,
            xAxisLabel: r
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.gasSolubility.chart.temperatureAxis`,
                  defaultMessage: `Water temperature (°C)`,
                }),
            yAxisLabel: r ? void 0 : `Cₑq (10⁻³ mol/L)`,
          });
        return r
          ? (0, M.jsxs)(`div`, {
              className: `relative h-full w-full`,
              children: [
                l,
                (0, M.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute start-1 top-1 h-6 w-9`,
                  viewBox: `0 0 36 24`,
                  children: [
                    (0, M.jsx)(`rect`, {
                      x: 4,
                      y: 2,
                      width: 7,
                      height: 16,
                      rx: 3.5,
                      fill: `var(--bg-primary)`,
                      stroke: `var(--text-secondary)`,
                      strokeWidth: 1.5,
                    }),
                    (0, M.jsx)(v, {
                      from: { x: 7.5, y: 6 },
                      to: { x: 7.5, y: 16 },
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: 2,
                    }),
                    (0, M.jsx)(`circle`, {
                      cx: 7.5,
                      cy: 18,
                      r: 4,
                      fill: `var(--learning-block-color-primary)`,
                    }),
                    (0, M.jsx)(w, {
                      anchor: { x: 21, y: 19 },
                      toward: { x: 21, y: 3 },
                      size: 5,
                      color: `var(--learning-block-accent)`,
                      strokeWidth: 2,
                    }),
                  ],
                }),
              ],
            })
          : l;
      }));
  }))();
}
H();
export {
  B as GasSolubilityCaption,
  z as GasSolubilityControls,
  V as GasSolubilityVisualization,
};
//# sourceMappingURL=visualization-b05a2a62089b.js.map
