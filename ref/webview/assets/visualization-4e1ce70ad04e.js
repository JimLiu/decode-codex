import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u, r as d } from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, t as b } from "./type-15f2f7d7853c.js";
var x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (b(),
      (x = 101.325),
      (S = { ...y.parameters.initial_temperature_c, step: 1 }),
      (C = { ...y.parameters.surrounding_pressure_kpa, step: 0.1 }),
      (w = [
        {
          id: `ether`,
          normalBoilingPointC: 34.6,
          antoineB: 2511.29,
          antoineC: 231.2,
        },
        {
          id: `ethanol`,
          normalBoilingPointC: 78.3,
          antoineB: 3795.17,
          antoineC: 230.918,
        },
        {
          id: `water`,
          normalBoilingPointC: 100,
          antoineB: 3885.7,
          antoineC: 230.17,
        },
      ]),
      (T = (e, t, n) => Math.min(n, Math.max(t, e))),
      (E = (e, t, n, r) => (Number.isFinite(e) ? T(e ?? t, n, r) : t)),
      (D = (e) => ({
        initial_temperature_c: E(
          e.initial_temperature_c,
          S.defaultValue,
          S.min,
          S.max,
        ),
        surrounding_pressure_kpa: E(
          e.surrounding_pressure_kpa,
          C.defaultValue,
          C.min,
          C.max,
        ),
      })),
      (O = (e, t) =>
        x *
        Math.exp(
          e.antoineB *
            (1 / (e.normalBoilingPointC + e.antoineC) - 1 / (t + e.antoineC)),
        )),
      (k = (e, t) =>
        e.antoineB /
          (e.antoineB / (e.normalBoilingPointC + e.antoineC) -
            Math.log(t / x)) -
        e.antoineC),
      (A = (e) => {
        let t = D(e);
        return {
          ...t,
          liquids: w.map((e) => ({
            ...e,
            pressureAtSelectedTemperatureKpa: O(e, t.initial_temperature_c),
            boilingPointC: k(e, t.surrounding_pressure_kpa),
          })),
        };
      }));
  }))();
}
var M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (n(),
      a(),
      p(),
      l(),
      h(),
      _(),
      j(),
      (M = i()),
      (N = 125),
      (P = 260),
      (F = {
        ether: `var(--learning-block-color-primary)`,
        ethanol: `var(--learning-block-color-secondary)`,
        water: `var(--learning-block-color-third)`,
      }),
      (I = `var(--text-secondary)`),
      (L = `var(--text-tertiary)`),
      (R = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (z = { ether: 205, ethanol: 180, water: 145 }),
      (B = w.map((e) => ({
        id: e.id,
        points: Array.from({ length: 126 }, (t, n) => ({ x: n, y: O(e, n) })),
      }))),
      (V = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 1, useGrouping: !1 })),
      (H = (e, t) =>
        t.id === `ether`
          ? e.formatMessage({
              id: `learningBlock.vaporPressure.etherCurve`,
              defaultMessage: `Ether`,
            })
          : t.id === `ethanol`
            ? e.formatMessage({
                id: `learningBlock.vaporPressure.ethanolCurve`,
                defaultMessage: `Ethanol`,
              })
            : e.formatMessage({
                id: `learningBlock.vaporPressure.waterCurve`,
                defaultMessage: `Water`,
              })),
      (U = ({ values: e, setValues: n }) => {
        let i = r(),
          a = D(e),
          o = d(i);
        return (0, M.jsx)(s, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.vaporPressure.controls`,
            defaultMessage: `The temperature slider moves the common-temperature comparison. The surrounding-pressure slider moves the horizontal boiling line and its intersections; it does not change the vapor-pressure curves.`,
          }),
          children: (0, M.jsx)(m, {
            inputs: [
              f(`initial_temperature_c`, S, a, n, {
                variable: i.formatMessage({
                  id: `learningBlock.vaporPressure.temperatureControl`,
                  defaultMessage: `Temperature`,
                }),
                unit: `°C`,
                ...o,
              }),
              f(`surrounding_pressure_kpa`, C, a, n, {
                variable: i.formatMessage({
                  id: `learningBlock.vaporPressure.pressureControl`,
                  defaultMessage: `Surrounding pressure`,
                }),
                unit: `kPa`,
                ...o,
              }),
            ],
          }),
        });
      }),
      (W = ({ values: e }) => {
        let n = r(),
          i = A(e),
          [a, s, l] = i.liquids;
        return (0, M.jsx)(c, {
          children: (0, M.jsx)(o, {
            children: (0, M.jsx)(t, {
              id: `learningBlock.vaporPressure.caption`,
              defaultMessage: `At {temperature} °C: {etherPressure} / {ethanolPressure} / {waterPressure} kPa (ether → water; attractions strengthen). Boils at {surroundingPressure} kPa: {etherBoiling} / {ethanolBoiling} / {waterBoiling} °C`,
              values: {
                temperature: V(n, i.initial_temperature_c),
                etherPressure: V(n, a.pressureAtSelectedTemperatureKpa),
                ethanolPressure: V(n, s.pressureAtSelectedTemperatureKpa),
                waterPressure: V(n, l.pressureAtSelectedTemperatureKpa),
                surroundingPressure: V(n, i.surrounding_pressure_kpa),
                etherBoiling: V(n, a.boilingPointC),
                ethanolBoiling: V(n, s.boilingPointC),
                waterBoiling: V(n, l.boilingPointC),
              },
            }),
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = A(e),
          [o, s, c] = a.liquids,
          l = Math.abs(a.surrounding_pressure_kpa - x) < 0.11,
          d = a.surrounding_pressure_kpa < x,
          f = l
            ? n.formatMessage({
                id: `learningBlock.vaporPressure.normalSurroundingLine`,
                defaultMessage: `1 atm · normal boiling`,
              })
            : n.formatMessage(
                {
                  id: `learningBlock.vaporPressure.surroundingLine`,
                  defaultMessage: `Surrounding · {pressure} kPa`,
                },
                { pressure: V(n, a.surrounding_pressure_kpa) },
              ),
          p = n.formatMessage({
            id: `learningBlock.vaporPressure.normalLine`,
            defaultMessage: `1 atm · normal boiling`,
          }),
          m = i
            ? []
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: a.surrounding_pressure_kpa,
                  line: `none`,
                  label: f,
                  anchor: `left`,
                  offsetPx: d ? 10 : -10,
                },
                ...(l
                  ? []
                  : [
                      {
                        kind: `horizontalLineWithLabel`,
                        y: x,
                        line: `none`,
                        label: p,
                        anchor: `left`,
                        offsetPx: d ? -10 : 10,
                      },
                    ]),
              ],
          h = [
            ...(!l && !i
              ? [
                  {
                    from: { x: 0, y: x },
                    to: { x: N, y: x },
                    kind: `guide`,
                    stroke: L,
                    strokeWidth: 1.2,
                    strokeDasharray: `3 4`,
                  },
                ]
              : []),
            {
              from: { x: 0, y: a.surrounding_pressure_kpa },
              to: { x: N, y: a.surrounding_pressure_kpa },
              kind: `guide`,
              stroke: I,
              strokeWidth: i ? 2 : 1.8,
              strokeDasharray: `7 4`,
            },
            ...a.liquids.map((e) => ({
              from: { x: e.boilingPointC, y: 0 },
              to: { x: e.boilingPointC, y: a.surrounding_pressure_kpa },
              kind: `guide`,
              stroke: F[e.id],
              strokeWidth: i ? 1.2 : 1.1,
              strokeDasharray: `3 4`,
            })),
            ...(i
              ? []
              : [
                  {
                    from: { x: a.initial_temperature_c, y: 0 },
                    to: { x: a.initial_temperature_c, y: P },
                    kind: `guide`,
                    stroke: R,
                    strokeWidth: 1.1,
                    strokeDasharray: `2 5`,
                  },
                  ...a.liquids.map((e) => {
                    let t = z[e.id],
                      r = { x: k(e, t), y: t };
                    return {
                      from: r,
                      to: r,
                      stroke: `transparent`,
                      strokeWidth: 0,
                      label: H(n, e),
                      labelStyle: `background_text`,
                      labelPlacement: e.id === `water` ? `left` : `right`,
                      labelOffsetPx: 4,
                    };
                  }),
                ]),
          ],
          _ = [
            ...a.liquids.map((e) => ({
              x: e.boilingPointC,
              y: a.surrounding_pressure_kpa,
              appearance: {
                fill: F[e.id],
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 1 : 1.4,
                radius: i ? 3 : 4,
              },
            })),
            ...(i
              ? []
              : a.liquids.map((e) => ({
                  x: a.initial_temperature_c,
                  y: e.pressureAtSelectedTemperatureKpa,
                  appearance: {
                    fill: `var(--bg-primary)`,
                    stroke: F[e.id],
                    strokeWidth: 1.8,
                    radius: 3.4,
                  },
                }))),
          ],
          y = n.formatMessage(
            {
              id: `learningBlock.vaporPressure.visualization`,
              defaultMessage: `Vapor-pressure graph comparing diethyl ether, ethanol, and water. At {temperatureCount, plural, one {{temperature} degree Celsius} other {{temperature} degrees Celsius}} their equilibrium vapor pressures are {etherPressureCount, plural, one {{etherPressure} kilopascal} other {{etherPressure} kilopascals}}, {ethanolPressureCount, plural, one {{ethanolPressure} kilopascal} other {{ethanolPressure} kilopascals}}, and {waterPressureCount, plural, one {{waterPressure} kilopascal} other {{waterPressure} kilopascals}}. At a surrounding pressure of {surroundingPressureCount, plural, one {{surroundingPressure} kilopascal} other {{surroundingPressure} kilopascals}} they boil at {etherBoilingCount, plural, one {{etherBoiling} degree Celsius} other {{etherBoiling} degrees Celsius}}, {ethanolBoilingCount, plural, one {{ethanolBoiling} degree Celsius} other {{ethanolBoiling} degrees Celsius}}, and {waterBoilingCount, plural, one {{waterBoiling} degree Celsius} other {{waterBoiling} degrees Celsius}}. Weaker attractions give the higher vapor pressure and lower boiling point; evaporation and condensation continue at equilibrium.`,
            },
            {
              etherPressureCount: u(o.pressureAtSelectedTemperatureKpa, {
                maximumFractionDigits: 1,
              }),
              ethanolPressureCount: u(s.pressureAtSelectedTemperatureKpa, {
                maximumFractionDigits: 1,
              }),
              waterPressureCount: u(c.pressureAtSelectedTemperatureKpa, {
                maximumFractionDigits: 1,
              }),
              surroundingPressureCount: u(a.surrounding_pressure_kpa, {
                maximumFractionDigits: 1,
              }),
              etherBoilingCount: u(o.boilingPointC, {
                maximumFractionDigits: 1,
              }),
              ethanolBoilingCount: u(s.boilingPointC, {
                maximumFractionDigits: 1,
              }),
              temperature: V(n, a.initial_temperature_c),
              temperatureCount: u(a.initial_temperature_c, {
                maximumFractionDigits: 1,
              }),
              etherPressure: V(n, o.pressureAtSelectedTemperatureKpa),
              ethanolPressure: V(n, s.pressureAtSelectedTemperatureKpa),
              waterPressure: V(n, c.pressureAtSelectedTemperatureKpa),
              surroundingPressure: V(n, a.surrounding_pressure_kpa),
              etherBoiling: V(n, o.boilingPointC),
              ethanolBoiling: V(n, s.boilingPointC),
              waterBoiling: V(n, c.boilingPointC),
              waterBoilingCount: u(c.boilingPointC, {
                maximumFractionDigits: 1,
              }),
            },
          ),
          b = () =>
            (0, M.jsx)(g, {
              ...v(t),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: N, yMin: 0, yMax: P },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: B.map((e) => ({
                id: e.id,
                kind: `polyline`,
                points: e.points,
                stroke: F[e.id],
                strokeWidth: i ? 2.6 : 2.3,
              })),
              annotations: m,
              segments: h,
              points: _,
              ariaLabel: y,
              showCoordinateTooltip: !1,
              xAxisLabel: i
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.vaporPressure.temperatureAxis`,
                    defaultMessage: `Temperature (°C)`,
                  }),
              yAxisLabel: i
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.vaporPressure.pressureAxis`,
                    defaultMessage: `Vapor pressure (kPa)`,
                  }),
            });
        return i
          ? b()
          : (0, M.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `w-full`,
              children: b(),
            });
      }));
  }))();
}
K();
export {
  W as VaporPressureCaption,
  U as VaporPressureControls,
  G as VaporPressureVisualization,
};
//# sourceMappingURL=visualization-4e1ce70ad04e.js.map
