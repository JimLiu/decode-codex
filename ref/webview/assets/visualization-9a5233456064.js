import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { i as u, r as d } from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
var _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((_ = [
      { atomicNumber: 3, symbol: `Li`, bindingEnergies: [55, 5.4] },
      { atomicNumber: 4, symbol: `Be`, bindingEnergies: [112, 9.3] },
      { atomicNumber: 5, symbol: `B`, bindingEnergies: [188, 25, 8.3] },
      { atomicNumber: 6, symbol: `C`, bindingEnergies: [284, 29, 11.3] },
      { atomicNumber: 7, symbol: `N`, bindingEnergies: [410, 37, 14.5] },
      { atomicNumber: 8, symbol: `O`, bindingEnergies: [543, 41, 13.6] },
      { atomicNumber: 9, symbol: `F`, bindingEnergies: [697, 45, 17.4] },
      { atomicNumber: 10, symbol: `Ne`, bindingEnergies: [870, 49, 21.6] },
      { atomicNumber: 11, symbol: `Na`, bindingEnergies: [1071, 63, 31, 5.1] },
      { atomicNumber: 12, symbol: `Mg`, bindingEnergies: [1304, 89, 50, 7.6] },
      {
        atomicNumber: 13,
        symbol: `Al`,
        bindingEnergies: [1559, 119, 74, 16, 6],
      },
      {
        atomicNumber: 14,
        symbol: `Si`,
        bindingEnergies: [1840, 150, 100, 17, 8.2],
      },
      {
        atomicNumber: 15,
        symbol: `P`,
        bindingEnergies: [2145, 190, 136, 19, 10.5],
      },
      {
        atomicNumber: 16,
        symbol: `S`,
        bindingEnergies: [2472, 230, 165, 22, 10.4],
      },
      {
        atomicNumber: 17,
        symbol: `Cl`,
        bindingEnergies: [2822, 270, 200, 25, 13],
      },
      {
        atomicNumber: 18,
        symbol: `Ar`,
        bindingEnergies: [3206, 326, 250, 29, 15.8],
      },
    ]),
      (v = [
        { label: `1s`, capacity: 2, shell: 1 },
        { label: `2s`, capacity: 2, shell: 2 },
        { label: `2p`, capacity: 6, shell: 2 },
        { label: `3s`, capacity: 2, shell: 3 },
        { label: `3p`, capacity: 6, shell: 3 },
      ]),
      (y = (e, t, n) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, Math.round(e))) : t),
      (b = (e) => String(e).replace(/[0-9]/g, (e) => `⁰¹²³⁴⁵⁶⁷⁸⁹`[Number(e)])),
      (x = (e) => -Math.log10(e)),
      (S = (e, t) => {
        let n = y(e, 3, 18),
          r = _[n - 3],
          i = n,
          a = v.flatMap((e, t) => {
            let n = Math.min(e.capacity, i);
            return (
              (i -= n),
              n > 0
                ? [
                    {
                      subshell: e.label,
                      electrons: n,
                      bindingEv: r.bindingEnergies[t],
                      shell: e.shell,
                    },
                  ]
                : []
            );
          }),
          o = a[a.length - 1].shell,
          s = a.map(({ shell: e, ...t }) => ({ ...t, isValence: e === o })),
          c = y(t, 0, s.length - 1);
        return {
          atomicNumber: n,
          symbol: r.symbol,
          peaks: s,
          selectedPeak: s[c],
          selectedPeakIndex: c,
          configuration: s
            .map((e) => `${e.subshell}${b(e.electrons)}`)
            .join(` `),
        };
      }),
      (C = (e) => {
        let t = x(e.bindingEv);
        return Array.from({ length: 41 }, (n, r) => {
          let i = -3 + (6 * r) / 40;
          return { x: t + i * 0.065, y: e.electrons * Math.exp((-i * i) / 2) };
        });
      }));
  }))();
}
var T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (a(),
      t(),
      o(),
      p(),
      u(),
      h(),
      w(),
      (T = r()),
      (E = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: t >= 100 ? 0 : 1 })),
      (D = (e, t) =>
        `\\mathrm{${e}}:\\ ${t.map((e) => `${e.subshell}^{${e.electrons}}`).join(`\\ `)}`),
      (O = (e, t) =>
        t
          .map((t) =>
            e.formatMessage(
              {
                id: `learningBlock.photoelectronSpectrum.configurationPartAria`,
                defaultMessage: `{subshell} with {electrons, plural, one {# electron} other {# electrons}}`,
              },
              { subshell: t.subshell, electrons: t.electrons },
            ),
          )
          .join(`, `)),
      (k = ({ values: e, setValues: t }) => {
        let r = n(),
          a = S(e.atomic_number, e.selected_peak);
        return (0, T.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.photoelectronSpectrum.controlsHelp`,
            defaultMessage: `Choose an element, then choose an occupied subshell to inspect its peak.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              f(`atomic_number`, { min: 3, max: 18, step: 1 }, e, t, {
                variable: r.formatMessage({
                  id: `learningBlock.photoelectronSpectrum.element`,
                  defaultMessage: `Atomic number`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.photoelectronSpectrum.elementAria`,
                  defaultMessage: `Select an element`,
                }),
                editType: i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                mapValue: (e) => Math.round(e),
                ...d(r),
                formatValueForInput: (e) =>
                  r.formatNumber(e, { maximumFractionDigits: 0 }),
              }),
              f(
                `selected_peak`,
                { min: 0, max: a.peaks.length - 1, step: 1 },
                e,
                t,
                {
                  value: a.selectedPeakIndex,
                  options: a.peaks.map((e, t) => ({
                    value: t,
                    label: e.subshell,
                    ariaLabel: r.formatMessage(
                      {
                        id: `learningBlock.photoelectronSpectrum.peakOptionAria`,
                        defaultMessage: `{subshell}, {electrons, plural, one {# electron} other {# electrons}}, {bindingCount, plural, one {{binding} electron volt} other {{binding} electron volts}}`,
                      },
                      {
                        subshell: e.subshell,
                        electrons: e.electrons,
                        binding: E(r, e.bindingEv),
                        bindingCount: e.bindingEv,
                      },
                    ),
                  })),
                  variable: r.formatMessage({
                    id: `learningBlock.photoelectronSpectrum.peak`,
                    defaultMessage: `Peak`,
                  }),
                  variableFormat: `text`,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.photoelectronSpectrum.peakAria`,
                    defaultMessage: `Select an occupied-subshell peak`,
                  }),
                  editType: i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  mapValue: (e) => Math.round(e),
                },
              ),
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = n(),
          r = S(e.atomic_number, e.selected_peak),
          i = r.selectedPeak;
        return (0, T.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(s, { format: `katex`, content: D(r.symbol, r.peaks) }),
            (0, T.jsx)(s, {
              content: t.formatMessage(
                {
                  id: `learningBlock.photoelectronSpectrum.caption`,
                  defaultMessage: `{subshell} {kind}: {electrons, plural, one {# electron} other {# electrons}} at about {binding} eV binding energy`,
                },
                {
                  subshell: i.subshell,
                  kind: i.isValence
                    ? t.formatMessage({
                        id: `learningBlock.photoelectronSpectrum.valence`,
                        defaultMessage: `valence`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.photoelectronSpectrum.core`,
                        defaultMessage: `core`,
                      }),
                  electrons: i.electrons,
                  binding: E(t, i.bindingEv),
                },
              ),
            }),
          ],
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = S(e.atomic_number, e.selected_peak),
          a = t === `thumbnail`,
          o = i.selectedPeak,
          s = {
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: -3.68, xMax: -0.42, yMin: 0, yMax: 7 },
              paddingUnits: 0,
              equalScale: !1,
            },
            series: i.peaks.map((e, t) => ({
              id: e.subshell,
              kind: `polyline`,
              points: C(e),
              fill:
                t === i.selectedPeakIndex
                  ? `var(--learning-block-accent-surface)`
                  : `transparent`,
              stroke:
                t === i.selectedPeakIndex
                  ? `var(--learning-block-accent)`
                  : `var(--learning-block-color-primary)`,
              strokeWidth: t === i.selectedPeakIndex ? 2.6 : 1.8,
            })),
            points: i.peaks.map((e, t) => ({
              x: x(e.bindingEv),
              y: e.electrons,
              label:
                t === i.selectedPeakIndex
                  ? `${e.subshell} · ${r.formatNumber(e.electrons)}e⁻`
                  : void 0,
              labelStyle: `active_pill`,
              active: t === i.selectedPeakIndex,
              appearance: {
                radius: t === i.selectedPeakIndex ? 3.5 : 2.2,
                fill:
                  t === i.selectedPeakIndex
                    ? `var(--learning-block-accent)`
                    : `var(--learning-block-color-primary)`,
                stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                strokeWidth: 1.2,
              },
            })),
            segments: a
              ? [
                  {
                    from: { x: -0.64, y: 0.25 },
                    to: { x: -3.5, y: 0.25 },
                    kind: `axis`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: 1.4,
                    endMarker: `arrow`,
                  },
                ]
              : void 0,
            formatTickValue: (e, t) =>
              r.formatNumber(t === `x` ? 10 ** -e : e, {
                maximumFractionDigits: 0,
              }),
            xAxisLabel: a
              ? void 0
              : r.formatMessage({
                  id: `learningBlock.photoelectronSpectrum.bindingAxis`,
                  defaultMessage: `Binding energy (eV, log scale) ←`,
                }),
            yAxisLabel: a
              ? void 0
              : r.formatMessage({
                  id: `learningBlock.photoelectronSpectrum.relativeAxis`,
                  defaultMessage: `Electrons`,
                }),
            showCoordinateTooltip: !1,
            ariaLabel: r.formatMessage(
              {
                id: `learningBlock.photoelectronSpectrum.visualAria`,
                defaultMessage: `Photoelectron spectrum for {symbol}. Occupied subshells are {configuration}. Higher binding energy is on the left. Selected {subshell} {kind} peak contains {electrons, plural, one {# electron} other {# electrons}} at about {bindingCount, plural, one {{binding} electron volt} other {{binding} electron volts}}.`,
              },
              {
                symbol: i.symbol,
                configuration: O(r, i.peaks),
                subshell: o.subshell,
                kind: o.isValence
                  ? r.formatMessage({
                      id: `learningBlock.photoelectronSpectrum.valenceAria`,
                      defaultMessage: `valence`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.photoelectronSpectrum.coreAria`,
                      defaultMessage: `core`,
                    }),
                electrons: o.electrons,
                binding: E(r, o.bindingEv),
                bindingCount: o.bindingEv,
              },
            ),
          };
        return a
          ? (0, T.jsx)(g, {
              ...s,
              canvasSize: { width: 124, height: 116, padding: 4 },
              className: `h-[80px] w-full`,
              preserveAspectRatio: `xMidYMid meet`,
              targetGridSpacingPx: 34,
            })
          : (0, T.jsx)(`div`, {
              "data-learning-block-time-loop": ``,
              className: `text-token-text-primary w-full`,
              children: (0, T.jsx)(g, { ...s }),
            });
      }));
  }))();
}
M();
export { A as Caption, k as Controls, j as Visualization };
//# sourceMappingURL=visualization-9a5233456064.js.map
