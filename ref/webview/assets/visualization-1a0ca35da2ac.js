import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { i as f, o as ee } from "./format-number-input-b026fe0339b2.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as v, t as y } from "./model-3c197e2ac9a2.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    ((b = `_scene_ylnwf_1`),
      (x = `_air_ylnwf_9`),
      (S = `_airLabel_ylnwf_21`),
      (C = `_surfaceLabel_ylnwf_32`),
      (w = `_arrows_ylnwf_43`),
      (T = `_node_ylnwf_50`),
      (E = `_formula_ylnwf_59`),
      (D = `_name_ylnwf_66`),
      (O = `_badge_ylnwf_70`),
      (k = `_entry_ylnwf_80`),
      (A = `_acid_ylnwf_86`),
      (j = `_ions_ylnwf_92`),
      (M = `_carbonate_ylnwf_98`),
      (N = `_bicarbonate_ylnwf_104`),
      (P = `_calcium_ylnwf_110`),
      (F = `_shell_ylnwf_116`),
      (I = `_shellHeading_ylnwf_122`),
      (L = `_shellGlyph_ylnwf_128`),
      (R = `_thumbScene_ylnwf_162`),
      (z = `_thumbBoundary_ylnwf_169`),
      (B = `_thumbAir_ylnwf_177`),
      (V = `_thumbCarbonate_ylnwf_178`),
      (H = `_thumbShell_ylnwf_179`),
      (U = `_thumbBicarbonate_ylnwf_180`),
      (W = {
        scene: b,
        air: x,
        airLabel: S,
        surfaceLabel: C,
        arrows: w,
        node: T,
        formula: E,
        name: D,
        badge: O,
        entry: k,
        acid: A,
        ions: j,
        carbonate: M,
        bicarbonate: N,
        calcium: P,
        shell: F,
        shellHeading: I,
        shellGlyph: L,
        thumbScene: R,
        thumbBoundary: z,
        thumbAir: B,
        thumbCarbonate: V,
        thumbShell: H,
        thumbBicarbonate: U,
      }));
  }))();
}
var K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (f(),
      i(),
      n(),
      o(),
      m(),
      u(),
      g(),
      v(),
      G(),
      (K = a()),
      (q = ({ latex: e }) =>
        (0, K.jsx)(`span`, {
          className: t(W.formula, `text-xs font-semibold sm:text-lg`),
          children: (0, K.jsx)(d, { latex: e }),
        })),
      (J = ({ className: e, formula: n, name: r, badge: i }) =>
        (0, K.jsxs)(`div`, {
          className: t(W.node, e),
          children: [
            (0, K.jsx)(q, { latex: n }),
            r
              ? (0, K.jsx)(`span`, {
                  className: t(W.name, `text-xs`),
                  children: r,
                })
              : null,
            i
              ? (0, K.jsx)(`span`, {
                  className: t(W.badge, `text-xs`),
                  children: i,
                })
              : null,
          ],
        })),
      (Y = (e, t) =>
        Math.round(100 * (t === `increase` ? e - 1 : Math.max(0, 1 - e)))),
      (X = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = y(e),
          o = n === `thumbnail`,
          s = Y(a.dissolvedFactor, `increase`),
          c = Y(a.hydrogenFactor, `increase`),
          l = Y(a.bicarbonateFactor, `increase`),
          u = Y(a.carbonateFactor, `decrease`),
          f = (e) => i.formatNumber(e, { maximumFractionDigits: 0 }),
          p = (e) => i.formatNumber(e, { maximumFractionDigits: 1 }),
          m = i.formatNumber(a.ph, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          h = 1.5 + 2.5 * a.fraction,
          g = 1.5 + 2.5 * a.fraction,
          v = 1.4 + 2.6 * a.carbonateFactor,
          b = i.formatMessage(
            {
              id: `learningBlock.oceanAcidification.visualAria`,
              defaultMessage: `In an illustrative surface-seawater scenario at 25 degrees Celsius, salinity 35, total alkalinity 2300 micromoles per kilogram, and {co2Count, plural, one {{co2} part per million} other {{co2} parts per million}} atmospheric carbon dioxide, dissolved carbon dioxide is {dissolvedCount, plural, one {{dissolved} percent} other {{dissolved} percent}} higher, hydrogen is {hydrogenCount, plural, one {{hydrogen} percent} other {{hydrogen} percent}} higher, bicarbonate is {bicarbonateCount, plural, one {{bicarbonate} percent} other {{bicarbonate} percent}} higher, and available carbonate is {carbonateCount, plural, one {{carbonate} percent} other {{carbonate} percent}} lower than at 280 parts per million. Seawater pH is {ph}, still above neutral. Less carbonate makes calcium-carbonate shell building harder; dissolution is possible only where seawater becomes undersaturated.`,
            },
            {
              co2Count: ee(a.co2Ppm, { maximumFractionDigits: 1 }),
              dissolvedCount: Math.round(s),
              hydrogenCount: Math.round(c),
              bicarbonateCount: Math.round(l),
              carbonateCount: Math.round(u),
              co2: p(a.co2Ppm),
              dissolved: f(s),
              hydrogen: f(c),
              bicarbonate: f(l),
              carbonate: f(u),
              ph: m,
            },
          );
        return o
          ? (0, K.jsxs)(`div`, {
              "aria-label": b,
              className: W.thumbScene,
              role: `img`,
              children: [
                (0, K.jsx)(`span`, { className: W.thumbBoundary }),
                (0, K.jsx)(`span`, {
                  className: t(W.thumbAir, `text-xs font-semibold`),
                  children: (0, K.jsx)(d, { latex: `\\mathrm{CO_2}` }),
                }),
                (0, K.jsx)(`span`, {
                  className: t(W.thumbCarbonate, `text-xs`),
                  children: (0, K.jsx)(d, { latex: `\\mathrm{CO_3^{2-}}` }),
                }),
                (0, K.jsx)(`span`, { className: W.thumbBicarbonate }),
                (0, K.jsx)(`span`, {
                  className: t(W.thumbShell, `text-xs font-semibold`),
                  children: (0, K.jsx)(d, { latex: `\\mathrm{CaCO_3}` }),
                }),
                (0, K.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: W.arrows,
                  preserveAspectRatio: `none`,
                  viewBox: `0 0 100 82`,
                  children: [
                    (0, K.jsx)(_, {
                      path: `M 27 19 L 27 25`,
                      endTangent: {
                        from: { x: 27, y: 19 },
                        to: { x: 27, y: 25 },
                      },
                      variant: `roundedArrowAccent`,
                      strokeWidth: 1.2 + a.fraction,
                    }),
                    (0, K.jsx)(_, {
                      path: `M 30 38 C 45 38, 54 39, 62 41`,
                      endTangent: {
                        from: { x: 54, y: 39 },
                        to: { x: 62, y: 41 },
                      },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: 1.2 + a.fraction,
                    }),
                    (0, K.jsx)(_, {
                      path: `M 40 53 C 58 53, 60 65, 67 68`,
                      endTangent: {
                        from: { x: 60, y: 65 },
                        to: { x: 67, y: 68 },
                      },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-companion)`,
                      strokeWidth: 1.2 + 1.6 * a.carbonateFactor,
                    }),
                  ],
                }),
              ],
            })
          : (0, K.jsxs)(`div`, {
              "aria-label": b,
              className: t(W.scene, `text-token-text-primary`),
              role: `img`,
              children: [
                (0, K.jsx)(`div`, { className: W.air }),
                (0, K.jsxs)(`div`, {
                  className: t(W.airLabel, `text-xs font-semibold`),
                  children: [
                    (0, K.jsx)(`span`, {
                      children: i.formatMessage({
                        id: `learningBlock.oceanAcidification.air`,
                        defaultMessage: `Atmospheric CO2`,
                      }),
                    }),
                    (0, K.jsx)(d, {
                      latex: `\\;${p(a.co2Ppm)}\\,\\mathrm{ppm}`,
                    }),
                  ],
                }),
                (0, K.jsx)(`span`, {
                  className: t(W.surfaceLabel, `text-xs`),
                  children: i.formatMessage({
                    id: `learningBlock.oceanAcidification.surface`,
                    defaultMessage: `air-sea boundary`,
                  }),
                }),
                (0, K.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: W.arrows,
                  preserveAspectRatio: `none`,
                  viewBox: `0 0 720 302`,
                  children: [
                    (0, K.jsx)(_, {
                      path: `M 124 31 C 122 42, 121 49, 120 59`,
                      endTangent: {
                        from: { x: 121, y: 49 },
                        to: { x: 120, y: 59 },
                      },
                      variant: `roundedArrowAccent`,
                      strokeWidth: h,
                    }),
                    (0, K.jsx)(_, {
                      path: `M 209 82 L 250 82`,
                      endTangent: {
                        from: { x: 209, y: 82 },
                        to: { x: 250, y: 82 },
                      },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: h,
                    }),
                    (0, K.jsx)(_, {
                      path: `M 423 82 L 461 82`,
                      endTangent: {
                        from: { x: 423, y: 82 },
                        to: { x: 461, y: 82 },
                      },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: h,
                    }),
                    (0, K.jsx)(_, {
                      path: `M 592 132 C 579 140, 560 145, 541 148`,
                      endTangent: {
                        from: { x: 560, y: 145 },
                        to: { x: 541, y: 148 },
                      },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: g,
                    }),
                    (0, K.jsx)(_, {
                      path: `M 231 171 L 340 171`,
                      endTangent: {
                        from: { x: 304, y: 171 },
                        to: { x: 340, y: 171 },
                      },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: g,
                    }),
                    (0, K.jsx)(_, {
                      path: `M 141 202 C 145 213, 158 220, 179 224`,
                      endTangent: {
                        from: { x: 158, y: 220 },
                        to: { x: 179, y: 224 },
                      },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-companion)`,
                      strokeWidth: v,
                    }),
                    (0, K.jsx)(_, {
                      path: `M 323 249 C 356 251, 382 249, 405 246`,
                      endTangent: {
                        from: { x: 382, y: 249 },
                        to: { x: 405, y: 246 },
                      },
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-companion)`,
                      strokeWidth: v,
                    }),
                  ],
                }),
                (0, K.jsx)(J, {
                  className: W.entry,
                  formula: `\\mathrm{CO_2 + H_2O}`,
                  name: i.formatMessage({
                    id: `learningBlock.oceanAcidification.dissolved`,
                    defaultMessage: `dissolved CO2`,
                  }),
                  badge: i.formatMessage(
                    {
                      id: `learningBlock.oceanAcidification.dissolvedChange`,
                      defaultMessage: `+{change}%`,
                    },
                    { change: f(s) },
                  ),
                }),
                (0, K.jsx)(J, {
                  className: W.acid,
                  formula: `\\mathrm{H_2CO_3}`,
                  name: i.formatMessage({
                    id: `learningBlock.oceanAcidification.carbonicAcid`,
                    defaultMessage: `carbonic acid`,
                  }),
                }),
                (0, K.jsx)(J, {
                  className: W.ions,
                  formula: `\\mathrm{H^+ + HCO_3^-}`,
                  badge: i.formatMessage(
                    {
                      id: `learningBlock.oceanAcidification.hydrogenChange`,
                      defaultMessage: `+{change}% H+ · pH {ph}`,
                    },
                    { change: f(c), ph: m },
                  ),
                }),
                (0, K.jsx)(J, {
                  className: W.carbonate,
                  formula: `\\mathrm{CO_3^{2-}}`,
                  badge: i.formatMessage(
                    {
                      id: `learningBlock.oceanAcidification.carbonateChange`,
                      defaultMessage: `{direction}{change}%`,
                    },
                    { direction: u === 0 ? `` : `−`, change: f(u) },
                  ),
                }),
                (0, K.jsx)(J, {
                  className: W.bicarbonate,
                  formula: `\\mathrm{H^+ + CO_3^{2-} \\rightarrow HCO_3^-}`,
                  badge: i.formatMessage(
                    {
                      id: `learningBlock.oceanAcidification.bicarbonateChange`,
                      defaultMessage: `+{change}%`,
                    },
                    { change: f(l) },
                  ),
                }),
                (0, K.jsx)(J, {
                  className: W.calcium,
                  formula: `\\mathrm{Ca^{2+} + CO_3^{2-}}`,
                  name: i.formatMessage({
                    id: `learningBlock.oceanAcidification.calcium`,
                    defaultMessage: `calcium + carbonate`,
                  }),
                }),
                (0, K.jsxs)(`div`, {
                  className: t(W.node, W.shell),
                  children: [
                    (0, K.jsxs)(`div`, {
                      className: W.shellHeading,
                      children: [
                        (0, K.jsx)(`span`, { className: W.shellGlyph }),
                        (0, K.jsx)(q, { latex: `\\mathrm{CaCO_3}` }),
                      ],
                    }),
                    (0, K.jsx)(`span`, {
                      className: t(W.name, `text-xs`),
                      children: i.formatMessage({
                        id: `learningBlock.oceanAcidification.shell`,
                        defaultMessage: `shell / skeleton`,
                      }),
                    }),
                    (0, K.jsx)(`span`, {
                      className: t(W.badge, `text-xs`),
                      children:
                        a.fraction === 0
                          ? i.formatMessage({
                              id: `learningBlock.oceanAcidification.shellBaseline`,
                              defaultMessage: `can build shell`,
                            })
                          : i.formatMessage({
                              id: `learningBlock.oceanAcidification.shellHarder`,
                              defaultMessage: `harder to build`,
                            }),
                    }),
                  ],
                }),
              ],
            });
      }),
      (Z = ({ values: e, setValues: t }) => {
        let n = r(),
          i = y(e),
          a = n.formatNumber(i.co2Ppm, { maximumFractionDigits: 1 }),
          o =
            n.formatNumberToParts(1.1).find((e) => e.type === `decimal`)
              ?.value ?? `.`,
          s = n.formatNumber(i.ph, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          });
        return (0, K.jsx)(c, {
          children: (0, K.jsx)(h, {
            inputs: [
              p(`co2Ppm`, { min: 280, max: 840, step: 10 }, e, t, {
                value: i.co2Ppm,
                displayValue: i.co2Ppm,
                formatValueForInput: (e) =>
                  n.formatNumber(e, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                    useGrouping: !1,
                  }),
                parseInputValue: (e) => Number(e.replace(o, `.`)),
                variable: n.formatMessage({
                  id: `learningBlock.oceanAcidification.control`,
                  defaultMessage: `Atmospheric CO2`,
                }),
                unit: `ppm`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.oceanAcidification.controlAria`,
                  defaultMessage: `Atmospheric carbon dioxide`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.oceanAcidification.controlValue`,
                    defaultMessage: `{co2} parts per million; seawater pH {ph}`,
                  },
                  { co2: a, ph: s },
                ),
              }),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = r(),
          n = y(e),
          i = t.formatNumber(n.ph, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          a = t.formatNumber(Y(n.hydrogenFactor, `increase`), {
            maximumFractionDigits: 0,
          }),
          o = t.formatNumber(Y(n.carbonateFactor, `decrease`), {
            maximumFractionDigits: 0,
          });
        return (0, K.jsx)(l, {
          reserveLines: 2,
          children: (0, K.jsx)(s, {
            content:
              n.fraction === 0
                ? t.formatMessage(
                    {
                      id: `learningBlock.oceanAcidification.captionBaseline`,
                      defaultMessage: `pH {ph} stays above 7 · carbonate is available for shell building`,
                    },
                    { ph: i },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.oceanAcidification.caption`,
                      defaultMessage: `pH {ph} stays above 7 · H+ +{hydrogen}% · carbonate −{carbonate}% · shell building is harder`,
                    },
                    { ph: i, hydrogen: a, carbonate: o },
                  ),
          }),
        });
      }));
  }))();
}
$();
export {
  Q as OceanAcidificationCaption,
  Z as OceanAcidificationControls,
  X as OceanAcidificationVisualization,
};
//# sourceMappingURL=visualization-1a0ca35da2ac.js.map
