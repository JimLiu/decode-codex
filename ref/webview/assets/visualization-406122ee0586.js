import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as m, t as h } from "./type-dfeec9c7c75e.js";
var g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (h(),
      (g = 0.25),
      (_ = 0.8),
      (v = 34),
      (y = (e, t, n) => Math.min(n, Math.max(t, e))),
      (b = (e, t) => (Number.isFinite(e) ? e : t)),
      (x = (e) => {
        let t = y(
            b(e.lambda_max_nm, m.parameters.lambda_max_nm.defaultValue),
            m.parameters.lambda_max_nm.min,
            m.parameters.lambda_max_nm.max,
          ),
          n = y(Math.round((t - 120) / 10) * 10, 200, 560),
          r = n + 240,
          i = y(b(e.selectedWavelengthNm, t), n, r),
          a = y(b(e.relativeConcentration, 1), g, 2),
          o = _ * a,
          s = (e) => o * Math.exp(-0.5 * ((e - t) / v) ** 2),
          c = s(i);
        return {
          lambdaMax: t,
          wavelengthMin: n,
          wavelengthMax: r,
          selectedWavelength: i,
          relativeConcentration: a,
          peakAbsorbance: o,
          selectedAbsorbance: c,
          transmittedPercent: 100 * 10 ** -c,
          responsePercent: o === 0 ? 0 : (100 * c) / o,
          absorbanceAt: s,
        };
      }));
  }))();
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = `_spectrumSurface_4tzct_1`), (w = { spectrumSurface: C }));
  }))();
}
var E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (n(),
      a(),
      u(),
      f(),
      S(),
      T(),
      (E = i()),
      (D = 180),
      (O = (e, t, n) =>
        e.formatNumber(t, {
          minimumFractionDigits: n,
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (k = (e, t) => O(e, t, t > 0 && t < 0.01 ? 4 : 2)),
      (A = (e, t) => O(e, t, +(t > 0 && t < 1))),
      (j = (e) => Number.parseFloat(e.replace(`,`, `.`))),
      (M = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = x(e),
          a = t === `thumbnail`,
          o = [
            ...Array.from({ length: 181 }, (e, t) => {
              let n =
                i.wavelengthMin + ((i.wavelengthMax - i.wavelengthMin) * t) / D;
              return { x: n, y: i.absorbanceAt(n) };
            }),
            { x: i.lambdaMax, y: i.peakAbsorbance },
          ].sort((e, t) => e.x - t.x),
          s = Math.abs(i.selectedWavelength - i.lambdaMax) < 1,
          c = O(n, i.peakAbsorbance, 2),
          l = k(n, i.selectedAbsorbance),
          u = O(n, i.lambdaMax, 0),
          d = O(n, i.selectedWavelength, 0),
          f = O(n, i.transmittedPercent, 0),
          m = n.formatMessage(
            {
              id: `learningBlock.absorbanceSpectrum.lambdaMaxLabel`,
              defaultMessage: `λmax {wavelength} nm`,
            },
            { wavelength: u },
          ),
          h = n.formatMessage(
            {
              id: `learningBlock.absorbanceSpectrum.selectedAbsorbanceLabel`,
              defaultMessage: `A {absorbance}`,
            },
            { absorbance: l },
          ),
          g = n.formatMessage(
            {
              id: `learningBlock.absorbanceSpectrum.visualizationAriaLabel`,
              defaultMessage: `Absorbance spectrum. The peak is at {lambdaMaxCount, plural, one {{lambdaMax} nanometer} other {{lambdaMax} nanometers}} with maximum absorbance {peakAbsorbance}. The selected wavelength is {selectedWavelengthCount, plural, one {{selectedWavelength} nanometer} other {{selectedWavelength} nanometers}} with absorbance {selectedAbsorbance}; about {transmittedPercentCount, plural, one {{transmittedPercent} percent} other {{transmittedPercent} percent}} of that light is transmitted.`,
            },
            {
              lambdaMaxCount: Math.round(i.lambdaMax),
              selectedWavelengthCount: Math.round(i.selectedWavelength),
              transmittedPercentCount: Math.round(i.transmittedPercent),
              lambdaMax: u,
              peakAbsorbance: c,
              selectedWavelength: d,
              selectedAbsorbance: l,
              transmittedPercent: f,
            },
          ),
          _ = (0, E.jsx)(p, {
            ariaLabel: g,
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              equalScale: !1,
              paddingUnits: 0,
              bounds: {
                xMin: i.wavelengthMin,
                xMax: i.wavelengthMax,
                yMin: 0,
                yMax: 2.05,
              },
            },
            xAxisLabel: n.formatMessage({
              id: `learningBlock.absorbanceSpectrum.xAxisLabel`,
              defaultMessage: `Wavelength (nm)`,
            }),
            xAxisLabelFormat: `text`,
            xAxisLabelStyle: `foreground_text`,
            yAxisLabel: n.formatMessage({
              id: `learningBlock.absorbanceSpectrum.yAxisLabel`,
              defaultMessage: `Absorbance`,
            }),
            yAxisLabelFormat: `text`,
            yAxisLabelStyle: `foreground_text`,
            showCoordinateTooltip: !1,
            series: [
              {
                kind: `polyline`,
                points: [
                  { x: i.wavelengthMin, y: 0 },
                  ...o,
                  { x: i.wavelengthMax, y: 0 },
                ],
                closed: !0,
                stroke: `transparent`,
                fill: `var(--learning-block-accent-surface)`,
                opacity: 0.58,
              },
              {
                kind: `polyline`,
                points: o,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: 2.5,
              },
              {
                kind: `line-segment`,
                from: { x: i.lambdaMax, y: 0 },
                to: { x: i.lambdaMax, y: i.peakAbsorbance },
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.5,
                strokeDasharray: `4 4`,
              },
              ...(s
                ? []
                : [
                    {
                      kind: `line-segment`,
                      from: { x: i.selectedWavelength, y: 0 },
                      to: { x: i.selectedWavelength, y: i.selectedAbsorbance },
                      stroke: `var(--learning-block-accent)`,
                      strokeWidth: 1.5,
                      strokeDasharray: `2 4`,
                    },
                  ]),
            ],
            points: [
              {
                x: i.lambdaMax,
                y: i.peakAbsorbance,
                label: a ? `λmax` : m,
                labelStyle: s ? `active_pill` : `derived_pill`,
                style: `dot`,
                appearance: {
                  fill: `var(--learning-block-color-companion)`,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.5,
                  radius: a ? 3.5 : 4.5,
                },
              },
              ...(s
                ? []
                : [
                    {
                      x: i.selectedWavelength,
                      y: i.selectedAbsorbance,
                      label: a ? void 0 : h,
                      labelStyle: `active_pill`,
                      style: `dot`,
                      appearance: {
                        fill: `var(--learning-block-accent)`,
                        stroke: `var(--bg-primary)`,
                        strokeWidth: 1.5,
                        radius: 4.5,
                      },
                    },
                  ]),
            ],
          });
        return a
          ? _
          : (0, E.jsx)(`div`, { className: w.spectrumSurface, children: _ });
      }),
      (N = ({ values: e, setValues: n }) => {
        let i = r(),
          a = x(e);
        return (0, E.jsx)(s, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.absorbanceSpectrum.controlHelp`,
            defaultMessage: `Select a wavelength to compare absorbance across the band, then change relative concentration to see the band height scale while the peak wavelength remains fixed.`,
          }),
          children: (0, E.jsx)(d, {
            inputs: [
              l(
                `selectedWavelengthNm`,
                {
                  min: a.wavelengthMin,
                  max: a.wavelengthMax,
                  step: 1,
                  variable: i.formatMessage({
                    id: `learningBlock.absorbanceSpectrum.wavelengthControl`,
                    defaultMessage: `Wavelength`,
                  }),
                  unit: `nm`,
                },
                e,
                n,
                {
                  value: a.selectedWavelength,
                  formatValueForInput: (e) => O(i, e, 0),
                  parseInputValue: j,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.absorbanceSpectrum.wavelengthAriaLabel`,
                    defaultMessage: `Measurement wavelength`,
                  }),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.absorbanceSpectrum.wavelengthAriaValue`,
                      defaultMessage: `{wavelengthCount, plural, one {{wavelength} nanometer} other {{wavelength} nanometers}}`,
                    },
                    {
                      wavelengthCount: Math.round(a.selectedWavelength),
                      wavelength: O(i, a.selectedWavelength, 0),
                    },
                  ),
                },
              ),
              l(
                `relativeConcentration`,
                {
                  min: g,
                  max: 2,
                  step: 0.05,
                  variable: i.formatMessage({
                    id: `learningBlock.absorbanceSpectrum.concentrationControl`,
                    defaultMessage: `Relative concentration`,
                  }),
                  unit: `×`,
                },
                e,
                n,
                {
                  value: a.relativeConcentration,
                  formatValueForInput: (e) => O(i, e, 2),
                  parseInputValue: j,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.absorbanceSpectrum.concentrationAriaLabel`,
                    defaultMessage: `Relative concentration`,
                  }),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.absorbanceSpectrum.concentrationAriaValue`,
                      defaultMessage: `{concentration} times the reference concentration`,
                    },
                    { concentration: O(i, a.relativeConcentration, 2) },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        let n = r(),
          i = x(e),
          a = Math.abs(i.selectedWavelength - i.lambdaMax) < 1;
        return (0, E.jsx)(c, {
          reserveLines: 2,
          children: (0, E.jsx)(o, {
            children: a
              ? (0, E.jsx)(t, {
                  id: `learningBlock.absorbanceSpectrum.captionOnPeak`,
                  defaultMessage: `At λmax: A = {absorbance} · strongest response · {transmittedPercent}% transmitted`,
                  values: {
                    absorbance: k(n, i.selectedAbsorbance),
                    transmittedPercent: O(n, i.transmittedPercent, 0),
                  },
                })
              : (0, E.jsx)(t, {
                  id: `learningBlock.absorbanceSpectrum.captionOffPeak`,
                  defaultMessage: `A = {absorbance} of peak A = {peakAbsorbance} · {responsePercent}% response · {transmittedPercent}% transmitted`,
                  values: {
                    absorbance: k(n, i.selectedAbsorbance),
                    peakAbsorbance: O(n, i.peakAbsorbance, 2),
                    responsePercent: A(n, i.responsePercent),
                    transmittedPercent: O(n, i.transmittedPercent, 0),
                  },
                }),
          }),
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-406122ee0586.js.map
