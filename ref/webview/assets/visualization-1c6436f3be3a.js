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
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as y, t as b } from "./type-f22c71cb1245.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (b(),
      (x = y.parameters.temperature_kelvin),
      (S = y.parameters.molar_mass_g_per_mol),
      (C = 8.314462618),
      (w = 240),
      (T = 2.75),
      (E = 1.18),
      (D = { min: x.min, max: x.max, defaultValue: x.defaultValue, step: 1 }),
      (O = { min: S.min, max: S.max, defaultValue: S.defaultValue, step: 0.5 }),
      (k = {
        temperature_kelvin: x.defaultValue,
        molar_mass_g_per_mol: S.defaultValue,
      }),
      (A = { min: 0, max: 6 }),
      (j = (e, t, n) => Math.min(n, Math.max(t, e))),
      (M = (e) => ({
        temperature_kelvin:
          typeof e.temperature_kelvin == `number` &&
          Number.isFinite(e.temperature_kelvin)
            ? j(e.temperature_kelvin, D.min, D.max)
            : D.defaultValue,
        molar_mass_g_per_mol:
          typeof e.molar_mass_g_per_mol == `number` &&
          Number.isFinite(e.molar_mass_g_per_mol)
            ? j(e.molar_mass_g_per_mol, O.min, O.max)
            : O.defaultValue,
        comparison_axis:
          e.comparison_axis === `molar_mass` ? `molar_mass` : `temperature`,
      })),
      (N = (e, t, n) => {
        if (e < 0) return 0;
        let r = e * 1e3,
          i = n / 1e3 / (2 * C * t);
        return (
          (4 / Math.sqrt(Math.PI)) *
          1e3 *
          i ** 1.5 *
          r ** 2 *
          Math.exp(-i * r ** 2)
        );
      }),
      (P = (e) => {
        let {
            temperature_kelvin: t,
            molar_mass_g_per_mol: n,
            comparison_axis: r,
          } = e,
          i = r === `temperature` ? D.max : t,
          a = r === `molar_mass` ? O.min : n,
          o = r === `temperature` ? D.min : t,
          s = r === `molar_mass` ? O.max : n,
          c = Math.sqrt((3 * C * i) / (a / 1e3)) / 1e3,
          l = Math.sqrt((2 * C * o) / (s / 1e3)) / 1e3,
          u = N(l, o, s);
        return {
          speedMax: Math.min(A.max, Math.max(1.5, Math.ceil(c * T * 4) / 4)),
          densityMax: Math.ceil(u * E * 2) / 2,
        };
      }),
      (F = (e, t) =>
        Array.from({ length: 241 }, (n, r) => {
          let i = A.min + (r / w) * (A.max - A.min);
          return { x: i, y: N(i, e, t) };
        })),
      (I = (e) => {
        let t = M(e),
          {
            temperature_kelvin: n,
            molar_mass_g_per_mol: r,
            comparison_axis: i,
          } = t,
          a = r / 1e3,
          o = Math.sqrt((C * n) / a),
          s = i === `temperature` ? k.temperature_kelvin : n,
          c = i === `molar_mass` ? k.molar_mass_g_per_mol : r,
          l = n / r - s / c,
          u = Math.sqrt((3 * C * s) / (c / 1e3)) / 1e3;
        return {
          ...t,
          mostProbableKilometersPerSecond: (Math.sqrt(2) * o) / 1e3,
          meanKilometersPerSecond: (Math.sqrt(8 / Math.PI) * o) / 1e3,
          rmsKilometersPerSecond: (Math.sqrt(3) * o) / 1e3,
          points: F(n, r),
          referencePoints: F(s, c),
          referenceTemperatureKelvin: s,
          referenceMolarMassGramsPerMol: c,
          referenceRmsKilometersPerSecond: u,
          fasterThanReference: l > 1e-10,
          matchesReference: Math.abs(l) <= 1e-10,
        };
      }));
  }))();
}
var R, z, B, V, H, U, W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (d(),
      o(),
      n(),
      s(),
      p(),
      h(),
      _(),
      L(),
      (R = i()),
      (z = `var(--learning-block-color-primary)`),
      (B = `var(--learning-block-color-companion)`),
      (V = `var(--learning-block-accent-surface)`),
      (H = `var(--learning-block-accent)`),
      (U = `var(--learning-block-color-secondary)`),
      (W = `var(--text-primary)`),
      (G = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (K = (e, t, n = 0) =>
        e.formatNumber(t, {
          minimumFractionDigits: 0,
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (q = (e, t) => K(e, t * 1e3, 0)),
      (J = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = M(e),
          s = i.formatMessage({
            id: `learningBlock.maxwellBoltzmann.temperatureControl`,
            defaultMessage: `Temperature`,
          }),
          c = i.formatMessage({
            id: `learningBlock.maxwellBoltzmann.molarMassControl`,
            defaultMessage: `Molar mass`,
          });
        return (0, R.jsx)(l, {
          screenReaderContent: (0, R.jsx)(t, {
            id: `learningBlock.maxwellBoltzmann.controlsDescription`,
            defaultMessage: `Adjust temperature or molar mass. The reference holds the other quantity fixed, so each comparison isolates one cause; both curves represent the same total fraction of molecules.`,
          }),
          children: (0, R.jsx)(m, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                unit: `K`,
                min: D.min,
                max: D.max,
                step: D.step,
                value: o.temperature_kelvin,
                ariaLabel: s,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.maxwellBoltzmann.temperatureValue`,
                    defaultMessage: `{valueCount, plural, one {{value} kelvin} other {{value} kelvin}}`,
                  },
                  {
                    valueCount: f(o.temperature_kelvin, {
                      maximumFractionDigits: 2,
                    }),
                    value: K(i, o.temperature_kelvin, 2),
                  },
                ),
                onChange: (e) =>
                  n(
                    {
                      ...o,
                      temperature_kelvin: e,
                      comparison_axis: `temperature`,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: c,
                variableFormat: `text`,
                unit: `g/mol`,
                min: O.min,
                max: O.max,
                step: O.step,
                value: o.molar_mass_g_per_mol,
                ariaLabel: c,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.maxwellBoltzmann.molarMassValue`,
                    defaultMessage: `{valueCount, plural, one {{value} gram per mole} other {{value} grams per mole}}`,
                  },
                  {
                    value: K(i, o.molar_mass_g_per_mol, 3),
                    valueCount: Math.round(o.molar_mass_g_per_mol * 1e3) / 1e3,
                  },
                ),
                onChange: (e) =>
                  n(
                    {
                      ...o,
                      molar_mass_g_per_mol: e,
                      comparison_axis: `molar_mass`,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = I(e),
          a = i.matchesReference
            ? n.formatMessage({
                id: `learningBlock.maxwellBoltzmann.sameComparison`,
                defaultMessage: `Matches the reference`,
              })
            : i.comparison_axis === `temperature`
              ? i.fasterThanReference
                ? n.formatMessage(
                    {
                      id: `learningBlock.maxwellBoltzmann.hotterComparison`,
                      defaultMessage: `Hotter vs {reference} K: higher energy; faster, broader`,
                    },
                    { reference: K(n, i.referenceTemperatureKelvin) },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.maxwellBoltzmann.coolerComparison`,
                      defaultMessage: `Cooler vs {reference} K: lower energy; slower, narrower`,
                    },
                    { reference: K(n, i.referenceTemperatureKelvin) },
                  )
              : i.fasterThanReference
                ? n.formatMessage(
                    {
                      id: `learningBlock.maxwellBoltzmann.lighterComparison`,
                      defaultMessage: `Lighter vs {reference} g/mol: faster, broader; same average kinetic energy`,
                    },
                    { reference: K(n, i.referenceMolarMassGramsPerMol) },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.maxwellBoltzmann.heavierComparison`,
                      defaultMessage: `Heavier vs {reference} g/mol: slower, narrower; same average kinetic energy`,
                    },
                    { reference: K(n, i.referenceMolarMassGramsPerMol) },
                  );
        return (0, R.jsx)(u, {
          children: (0, R.jsx)(c, {
            children: (0, R.jsx)(t, {
              id: `learningBlock.maxwellBoltzmann.caption`,
              defaultMessage: `{comparison}; most probable {mostProbable} < mean {mean} < RMS {rms} m/s; equal area`,
              values: {
                comparison: a,
                mostProbable: q(n, i.mostProbableKilometersPerSecond),
                mean: q(n, i.meanKilometersPerSecond),
                rms: q(n, i.rmsKilometersPerSecond),
              },
            }),
          }),
        });
      }),
      (X = (e, t) => {
        let n = [
          {
            key: `most-probable`,
            x: e.mostProbableKilometersPerSecond,
            color: H,
            dash: void 0,
          },
          { key: `mean`, x: e.meanKilometersPerSecond, color: U, dash: `4 3` },
          { key: `rms`, x: e.rmsKilometersPerSecond, color: W, dash: `2 2` },
        ];
        return {
          segments: n.map(({ key: n, x: r, color: i, dash: a }) => ({
            id: n,
            from: { x: r, y: 0 },
            to: { x: r, y: N(r, e.temperature_kelvin, e.molar_mass_g_per_mol) },
            kind: `guide`,
            stroke: i,
            strokeWidth: t ? 1.25 : 1.5,
            strokeDasharray: a,
          })),
          points: n.map(({ x: n, color: r }) => ({
            x: n,
            y: N(n, e.temperature_kelvin, e.molar_mass_g_per_mol),
            appearance: {
              fill: r,
              stroke: G,
              strokeWidth: 1.5,
              radius: t ? 2.25 : 3,
            },
          })),
        };
      }),
      (Z = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = I(e),
          a = P(i),
          o = t === `thumbnail`,
          s = o
            ? Math.max(
                1.6,
                i.rmsKilometersPerSecond * 3.7,
                i.referenceRmsKilometersPerSecond * 3.7,
              )
            : a.speedMax,
          c = i.points.filter(({ x: e }) => e <= s),
          l = i.referencePoints.filter(({ x: e }) => e <= s),
          { points: u, segments: d } = X(i, o),
          p = {
            points: [{ x: A.min, y: 0 }, ...c, { x: s, y: 0 }],
            fill: V,
            opacity: o ? 0.6 : 0.78,
          },
          m = n.formatMessage({
            id: `learningBlock.maxwellBoltzmann.activeLegend`,
            defaultMessage: `Now`,
          }),
          h = n.formatMessage({
            id: `learningBlock.maxwellBoltzmann.referenceLegend`,
            defaultMessage: `Ref.`,
          }),
          _ = n.formatMessage({
            id: `learningBlock.maxwellBoltzmann.thumbnailSpeed`,
            defaultMessage: `Speed`,
          }),
          y = n.formatMessage(
            {
              id: `learningBlock.maxwellBoltzmann.visualizationDescription`,
              defaultMessage: `Maxwell-Boltzmann speed distribution at {temperatureCount, plural, one {{temperature} kelvin} other {{temperature} kelvin}} and {massCount, plural, one {{mass} gram per mole} other {{mass} grams per mole}}, compared with {referenceTemperatureCount, plural, one {{referenceTemperature} kelvin} other {{referenceTemperature} kelvin}} and {referenceMassCount, plural, one {{referenceMass} gram per mole} other {{referenceMass} grams per mole}}. Most probable speed {mostProbableCount, plural, one {{mostProbable} meter per second} other {{mostProbable} meters per second}}, mean speed {meanCount, plural, one {{mean} meter per second} other {{mean} meters per second}}, and root-mean-square speed {rmsCount, plural, one {{rms} meter per second} other {{rms} meters per second}}, in that order. Both curves have equal total area.`,
            },
            {
              temperatureCount: f(i.temperature_kelvin, {
                maximumFractionDigits: 2,
              }),
              referenceTemperatureCount: f(i.referenceTemperatureKelvin, {
                maximumFractionDigits: 2,
              }),
              mostProbableCount: Math.round(
                i.mostProbableKilometersPerSecond * 1e3,
              ),
              meanCount: Math.round(i.meanKilometersPerSecond * 1e3),
              temperature: K(n, i.temperature_kelvin, 2),
              mass: K(n, i.molar_mass_g_per_mol, 2),
              massCount: f(i.molar_mass_g_per_mol, {
                maximumFractionDigits: 2,
              }),
              referenceTemperature: K(n, i.referenceTemperatureKelvin, 2),
              referenceMass: K(n, i.referenceMolarMassGramsPerMol, 2),
              referenceMassCount: f(i.referenceMolarMassGramsPerMol, {
                maximumFractionDigits: 2,
              }),
              mostProbable: q(n, i.mostProbableKilometersPerSecond),
              mean: q(n, i.meanKilometersPerSecond),
              rms: q(n, i.rmsKilometersPerSecond),
              rmsCount: Math.round(i.rmsKilometersPerSecond * 1e3),
            },
          );
        return (0, R.jsx)(`div`, {
          className: o
            ? `text-token-text-primary h-full w-full`
            : `text-token-text-primary w-full`,
          "data-learning-block-time-loop": o ? void 0 : ``,
          children: (0, R.jsx)(g, {
            ...v(t),
            viewport: {
              mode: `bounds`,
              bounds: {
                xMin: A.min,
                xMax: s,
                yMin: 0,
                yMax: o
                  ? Math.max(
                      N(
                        i.mostProbableKilometersPerSecond,
                        i.temperature_kelvin,
                        i.molar_mass_g_per_mol,
                      ),
                      ...i.referencePoints.map(({ y: e }) => e),
                    ) * 1.35
                  : a.densityMax,
              },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !0,
            },
            series: [
              {
                id: `reference`,
                kind: `polyline`,
                points: l,
                stroke: B,
                strokeWidth: o ? 1.8 : 2.25,
                strokeDasharray: `6 3`,
              },
              {
                id: `active`,
                kind: `polyline`,
                points: c,
                stroke: z,
                strokeWidth: o ? 2.4 : 3,
              },
            ],
            polygons: [p],
            segments: d,
            points: u,
            annotations: o
              ? [
                  {
                    kind: `frameLabel`,
                    label: _,
                    labelFormat: `text`,
                    labelStyle: `background_text`,
                    anchor: `top-center`,
                    offsetPx: 13,
                  },
                ]
              : void 0,
            legend: o
              ? void 0
              : [
                  { label: m, stroke: z, strokeWidth: 3 },
                  {
                    label: h,
                    stroke: B,
                    strokeWidth: 2.25,
                    strokeDasharray: `6 3`,
                  },
                ],
            ariaLabel: y,
            showCoordinateTooltip: !1,
            xAxisLabel: o
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.maxwellBoltzmann.speedAxis`,
                  defaultMessage: `Speed (km/s)`,
                }),
            xAxisLabelFormat: `text`,
            yAxisLabel: o
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.maxwellBoltzmann.densityAxis`,
                  defaultMessage: `Density`,
                }),
            yAxisLabelFormat: `text`,
          }),
        });
      }));
  }))();
}
Q();
export {
  Y as MaxwellBoltzmannCaption,
  J as MaxwellBoltzmannControls,
  Z as MaxwellBoltzmannVisualization,
};
//# sourceMappingURL=visualization-1c6436f3be3a.js.map
