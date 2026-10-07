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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as h, t as g } from "./type-793044e0b754.js";
var _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (g(),
      (_ = h.parameters.example.allowedValues),
      (v = h.parameters.example.defaultValue),
      (y = {
        "fragment-dominant": {
          molecularMz: 86,
          peaks: [
            { mz: 15, intensity: 12, role: `fragment`, neutralLoss: 71 },
            { mz: 27, intensity: 18, role: `fragment`, neutralLoss: 59 },
            { mz: 41, intensity: 24, role: `fragment`, neutralLoss: 45 },
            { mz: 43, intensity: 100, role: `fragment`, neutralLoss: 43 },
            { mz: 57, intensity: 32, role: `fragment`, neutralLoss: 29 },
            { mz: 58, intensity: 68, role: `fragment`, neutralLoss: 28 },
            { mz: 71, intensity: 38, role: `fragment`, neutralLoss: 15 },
            { mz: 86, intensity: 22, role: `molecular` },
            { mz: 87, intensity: 2, role: `isotope`, isotopeOffset: 1 },
          ],
        },
        "molecular-ion-dominant": {
          molecularMz: 78,
          peaks: [
            { mz: 26, intensity: 8, role: `fragment`, neutralLoss: 52 },
            { mz: 39, intensity: 13, role: `fragment`, neutralLoss: 39 },
            { mz: 50, intensity: 18, role: `fragment`, neutralLoss: 28 },
            { mz: 51, intensity: 30, role: `fragment`, neutralLoss: 27 },
            { mz: 52, intensity: 16, role: `fragment`, neutralLoss: 26 },
            { mz: 63, intensity: 10, role: `fragment`, neutralLoss: 15 },
            { mz: 77, intensity: 28, role: `fragment`, neutralLoss: 1 },
            { mz: 78, intensity: 100, role: `molecular` },
            { mz: 79, intensity: 7, role: `isotope`, isotopeOffset: 1 },
          ],
        },
        "chlorine-isotope-pattern": {
          molecularMz: 112,
          peaks: [
            { mz: 39, intensity: 12, role: `fragment`, neutralLoss: 73 },
            { mz: 50, intensity: 22, role: `fragment`, neutralLoss: 62 },
            { mz: 51, intensity: 35, role: `fragment`, neutralLoss: 61 },
            { mz: 63, intensity: 18, role: `fragment`, neutralLoss: 49 },
            { mz: 74, intensity: 17, role: `fragment`, neutralLoss: 38 },
            { mz: 75, intensity: 29, role: `fragment`, neutralLoss: 37 },
            { mz: 77, intensity: 72, role: `fragment`, neutralLoss: 35 },
            { mz: 112, intensity: 100, role: `molecular` },
            { mz: 114, intensity: 33, role: `isotope`, isotopeOffset: 2 },
          ],
        },
        "bromine-isotope-pattern": {
          molecularMz: 156,
          peaks: [
            { mz: 39, intensity: 13, role: `fragment`, neutralLoss: 117 },
            { mz: 50, intensity: 24, role: `fragment`, neutralLoss: 106 },
            { mz: 51, intensity: 38, role: `fragment`, neutralLoss: 105 },
            { mz: 63, intensity: 20, role: `fragment`, neutralLoss: 93 },
            { mz: 75, intensity: 18, role: `fragment`, neutralLoss: 81 },
            { mz: 76, intensity: 31, role: `fragment`, neutralLoss: 80 },
            { mz: 77, intensity: 100, role: `fragment`, neutralLoss: 79 },
            { mz: 156, intensity: 74, role: `molecular` },
            { mz: 158, intensity: 72, role: `isotope`, isotopeOffset: 2 },
          ],
        },
      }),
      (b = (e) => typeof e == `string` && _.includes(e) && e in y),
      (x = (e) => {
        let t = b(e.example) ? e.example : v,
          n = y[t].peaks,
          r = n.findIndex((e) => e.intensity === 100);
        return {
          example: t,
          peakIndex: Number.isFinite(e.peakIndex)
            ? Math.min(n.length - 1, Math.max(0, Math.round(e.peakIndex ?? 0)))
            : r,
        };
      }),
      (S = (e) => {
        let t = x(e),
          n = y[t.example],
          r = n.peaks.findIndex((e) => e.intensity === 100);
        return {
          values: t,
          spectrum: n,
          selectedPeak: n.peaks[t.peakIndex],
          basePeakIndex: r,
          isBasePeak: t.peakIndex === r,
        };
      }),
      (C = (e) => x({ example: e, peakIndex: NaN })),
      (w = (e, t) => x({ ...e, peakIndex: t })));
  }))();
}
var E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      T(),
      (E = i()),
      (D = (e, t) => {
        switch (t) {
          case `fragment-dominant`:
            return e.formatMessage({
              id: `learningBlock.massSpectrum.example.fragmentDominant`,
              defaultMessage: `Frag. base`,
            });
          case `molecular-ion-dominant`:
            return e.formatMessage({
              id: `learningBlock.massSpectrum.example.molecularIonDominant`,
              defaultMessage: `Strong M⁺`,
            });
          case `chlorine-isotope-pattern`:
            return e.formatMessage({
              id: `learningBlock.massSpectrum.example.chlorine`,
              defaultMessage: `Chlorine`,
            });
          case `bromine-isotope-pattern`:
            return e.formatMessage({
              id: `learningBlock.massSpectrum.example.bromine`,
              defaultMessage: `Bromine`,
            });
        }
      }),
      (O = (e, t, n) =>
        t === `molecular`
          ? e.formatMessage({
              id: `learningBlock.massSpectrum.role.molecular`,
              defaultMessage: `molecular ion`,
            })
          : t === `fragment`
            ? e.formatMessage({
                id: `learningBlock.massSpectrum.role.fragment`,
                defaultMessage: `fragment ion`,
              })
            : n === 2
              ? e.formatMessage({
                  id: `learningBlock.massSpectrum.role.isotopeM2`,
                  defaultMessage: `M+2 isotope`,
                })
              : e.formatMessage({
                  id: `learningBlock.massSpectrum.role.isotopeM1`,
                  defaultMessage: `M+1 isotope`,
                })),
      (k = (e) =>
        e
          ? `var(--learning-block-accent)`
          : `var(--learning-block-color-secondary)`),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          { selectedPeak: a, spectrum: o } = i,
          s = t === `thumbnail`,
          c = O(n, a.role, a.isotopeOffset),
          l = [
            {
              id: `base-guide`,
              kind: `line-segment`,
              from: { x: 10, y: 100 },
              to: { x: 165, y: 100 },
              stroke: `var(--border-heavy)`,
              strokeWidth: 1,
              strokeDasharray: `4 4`,
            },
            ...o.peaks.map((e, t) => ({
              id: `peak-${e.mz}`,
              kind: `line-segment`,
              from: { x: e.mz, y: 0 },
              to: { x: e.mz, y: e.intensity },
              stroke: k(t === i.values.peakIndex),
              strokeWidth: t === i.values.peakIndex ? 2.4 : 1.45,
            })),
          ],
          u = n.formatMessage(
            {
              id: `learningBlock.massSpectrum.visualization.ariaLabel`,
              defaultMessage: `{exampleName} mass spectrum. Selected {role} at mass-to-charge {mz} with {intensity, plural, one {# percent} other {# percent}} relative intensity. The base peak is at mass-to-charge {baseMz} and is normalized to 100 percent.`,
            },
            {
              exampleName: D(n, i.values.example),
              role: c,
              mz: a.mz,
              intensity: a.intensity,
              baseMz: o.peaks[i.basePeakIndex].mz,
            },
          );
        if (s)
          return (0, E.jsx)(`div`, {
            role: `img`,
            "aria-label": u,
            className: `text-token-text-primary flex h-full w-full items-stretch`,
            children: (0, E.jsx)(`div`, {
              className: `border-token-border-heavy relative h-full w-full border-s border-b`,
              children: o.peaks.map((e, t) =>
                (0, E.jsx)(
                  `span`,
                  {
                    "aria-hidden": `true`,
                    className: `absolute bottom-0 block w-px`,
                    style: {
                      left: `${((e.mz - 10) / 155) * 100}%`,
                      height: `${e.intensity}%`,
                      backgroundColor: k(t === i.values.peakIndex),
                    },
                  },
                  e.mz,
                ),
              ),
            }),
          });
        let d = {
          ariaLabel: u,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 10, xMax: 165, yMin: 0, yMax: 122 },
            equalScale: !1,
            paddingUnits: 0,
          },
          series: l,
          points: [
            {
              x: a.mz,
              y: a.intensity,
              label: n.formatMessage(
                {
                  id: `learningBlock.massSpectrum.visualization.selectedPeak`,
                  defaultMessage: `m/z {mz} · {intensity}%`,
                },
                { mz: a.mz, intensity: a.intensity },
              ),
              labelStyle: `active_pill`,
              labelPosition:
                a.intensity <= 20 ? `above` : a.mz > 100 ? `left` : `right`,
              active: !0,
              appearance: {
                fill: `var(--learning-block-accent)`,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: 3,
              },
            },
          ],
          xAxisLabel: `m/z`,
          xAxisLabelFormat: `text`,
          yAxisLabel: n.formatMessage({
            id: `learningBlock.massSpectrum.visualization.yAxis`,
            defaultMessage: `relative intensity (%)`,
          }),
          yAxisLabelFormat: `text`,
          showCoordinateTooltip: !1,
        };
        return (0, E.jsx)(`div`, {
          "data-learning-block-time-loop": ``,
          className: `text-token-text-primary w-full`,
          children: (0, E.jsx)(m, { ...d }),
        });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let n = S(e),
          r = n.selectedPeak;
        if (r.role === `fragment`)
          return (0, E.jsx)(u, {
            reserveLines: 2,
            children: (0, E.jsx)(c, {
              children: (0, E.jsx)(t, {
                id: `learningBlock.massSpectrum.caption.fragment`,
                defaultMessage: `m/z {mz}: charged fragment, {intensity}%{isBase, select, yes { — base peak} other {}}; the {loss} u neutral loss is not detected`,
                values: {
                  mz: r.mz,
                  intensity: r.intensity,
                  isBase: n.isBasePeak ? `yes` : `no`,
                  loss: r.neutralLoss,
                },
              }),
            }),
          });
        if (r.role === `molecular`)
          return (0, E.jsx)(u, {
            reserveLines: 2,
            children: (0, E.jsx)(c, {
              children: (0, E.jsx)(t, {
                id: `learningBlock.massSpectrum.caption.molecular`,
                defaultMessage: `M⁺· m/z {mz}: molecular ion, {intensity}%{isBase, select, yes { — base peak} other {}}; z = +1, so m/z gives nominal mass`,
                values: {
                  mz: r.mz,
                  intensity: r.intensity,
                  isBase: n.isBasePeak ? `yes` : `no`,
                },
              }),
            }),
          });
        let i =
          n.values.example === `chlorine-isotope-pattern`
            ? `chlorine`
            : n.values.example === `bromine-isotope-pattern`
              ? `bromine`
              : `carbon`;
        return (0, E.jsx)(u, {
          reserveLines: 2,
          children: (0, E.jsx)(c, {
            children: (0, E.jsx)(t, {
              id: `learningBlock.massSpectrum.caption.isotope`,
              defaultMessage: `m/z {mz}: M+{offset} isotope, {intensity}%, not a fragment; {pattern, select, chlorine {M:M+2 ≈ 3:1 → one chlorine} bromine {M:M+2 ≈ 1:1 → one bromine} other {M+1 is a small carbon-13 companion}}`,
              values: {
                mz: r.mz,
                offset: r.isotopeOffset,
                intensity: r.intensity,
                pattern: i,
              },
            }),
          }),
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = S(e),
          s = O(i, o.selectedPeak.role, o.selectedPeak.isotopeOffset),
          c = _.map((e, t) => ({ value: t, label: D(i, e) }));
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.massSpectrum.controls.description`,
            defaultMessage: `Choose a contrasting electron-ionization spectrum, then step through its meaningful peaks. The selected stick, ion role, and interpretation update together.`,
          }),
          children: (0, E.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.massSpectrum.controls.exampleLabel`,
                  defaultMessage: `Spectrum`,
                }),
                variableFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.massSpectrum.controls.exampleAriaLabel`,
                  defaultMessage: `Choose a mass-spectrum example`,
                }),
                ariaValueText: D(i, o.values.example),
                min: 0,
                max: _.length - 1,
                step: 1,
                value: _.indexOf(o.values.example),
                options: c,
                onChange: (e) => {
                  let t = _[Math.round(e)] ?? o.values.example;
                  n(C(t), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
                },
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.massSpectrum.controls.peakLabel`,
                  defaultMessage: `Peak`,
                }),
                variableFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.massSpectrum.controls.peakAriaLabel`,
                  defaultMessage: `Select a peak in the mass spectrum`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.massSpectrum.controls.peakAriaValue`,
                    defaultMessage: `{role}, mass-to-charge {mz}, {intensity, plural, one {# percent} other {# percent}}`,
                  },
                  {
                    role: s,
                    mz: o.selectedPeak.mz,
                    intensity: o.selectedPeak.intensity,
                  },
                ),
                min: 0,
                max: o.spectrum.peaks.length - 1,
                step: 1,
                value: o.values.peakIndex,
                showValueInput: !1,
                sliderStyle: `stepped`,
                onChange: (e) => {
                  n(
                    w(o.values, e),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }));
  }))();
}
N();
export {
  j as MassSpectrumCaption,
  M as MassSpectrumControls,
  A as MassSpectrumVisualization,
};
//# sourceMappingURL=visualization-5559e34cf397.js.map
