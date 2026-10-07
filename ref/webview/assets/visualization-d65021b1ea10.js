import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as v, t as y } from "./type-6211dfc72928.js";
var b, x, S;
function C() {
  return (C = e(() => {
    (y(),
      (b = { solid: 36, liquid: 75, gas: 42 }),
      (x = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (S = (e) => {
        let t = v.parameters,
          n = x(
            e.melting_temperature_k,
            t.melting_temperature_k.min,
            t.melting_temperature_k.max,
            t.melting_temperature_k.defaultValue,
          ),
          r = x(
            e.boiling_temperature_k,
            t.boiling_temperature_k.min,
            t.boiling_temperature_k.max,
            t.boiling_temperature_k.defaultValue,
          ),
          i = x(
            e.molar_enthalpy_of_fusion_kj_per_mol,
            t.molar_enthalpy_of_fusion_kj_per_mol.min,
            t.molar_enthalpy_of_fusion_kj_per_mol.max,
            t.molar_enthalpy_of_fusion_kj_per_mol.defaultValue,
          ),
          a = x(
            e.molar_enthalpy_of_vaporization_kj_per_mol,
            t.molar_enthalpy_of_vaporization_kj_per_mol.min,
            t.molar_enthalpy_of_vaporization_kj_per_mol.max,
            t.molar_enthalpy_of_vaporization_kj_per_mol.defaultValue,
          ),
          o = Math.round(x(e.stage, 0, 4, 1)),
          s = Math.round(x(e.direction, 0, 1, 0)),
          c = Math.max(80, n - 110),
          l = r + 150,
          u = b.solid * Math.log(n / c),
          d = (i * 1e3) / n,
          f = u + d,
          p = f + b.liquid * Math.log(r / n),
          m = (a * 1e3) / r,
          h = p + m,
          g = h + b.gas * Math.log(l / r);
        return {
          stage: o,
          direction: s,
          meltingTemperature: n,
          boilingTemperature: r,
          fusionEnthalpy: i,
          vaporizationEnthalpy: a,
          fusionEntropy: d,
          vaporizationEntropy: m,
          signedFusionEntropy: s === 0 ? d : -d,
          signedVaporizationEntropy: s === 0 ? m : -m,
          temperatureStart: c,
          temperatureEnd: l,
          entropySolid: u,
          entropyAfterFusion: f,
          entropyLiquid: p,
          entropyAfterVaporization: h,
          entropyGas: g,
        };
      }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (l(),
      n(),
      a(),
      m(),
      d(),
      g(),
      C(),
      (w = i()),
      (T = f([
        { value: 0, label: `` },
        { value: 1, label: `` },
      ])),
      (E = t({
        heating: {
          id: `learningBlock.entropyPhase.heating`,
          defaultMessage: `Heating`,
        },
        cooling: {
          id: `learningBlock.entropyPhase.cooling`,
          defaultMessage: `Cooling`,
        },
      })),
      (D = {
        solid: [
          [6, 6],
          [16, 6],
          [26, 6],
          [6, 16],
          [16, 16],
          [26, 16],
          [6, 26],
          [16, 26],
          [26, 26],
        ],
        liquid: [
          [5, 12],
          [15, 11],
          [25, 13],
          [7, 21],
          [18, 21],
          [28, 22],
          [4, 29],
          [14, 30],
          [25, 30],
        ],
        gas: [
          [4, 3],
          [17, 4],
          [29, 3],
          [9, 14],
          [26, 13],
          [3, 24],
          [18, 22],
          [31, 27],
          [12, 33],
        ],
      }),
      (O = (e, t, n) =>
        e.formatNumber(t, {
          minimumFractionDigits: n,
          maximumFractionDigits: n,
        })),
      (k = (e, t, n) => `${t < 0 ? `−` : `+`}${O(e, Math.abs(t), n)}`),
      (A = (e, t, n) =>
        t === 0
          ? n === 0
            ? e.formatMessage({
                id: `learningBlock.entropyPhase.warmingSolid`,
                defaultMessage: `Warming solid`,
              })
            : e.formatMessage({
                id: `learningBlock.entropyPhase.coolingSolid`,
                defaultMessage: `Cooling solid`,
              })
          : t === 1
            ? n === 0
              ? e.formatMessage({
                  id: `learningBlock.entropyPhase.melting`,
                  defaultMessage: `Melting`,
                })
              : e.formatMessage({
                  id: `learningBlock.entropyPhase.freezing`,
                  defaultMessage: `Freezing`,
                })
            : t === 2
              ? n === 0
                ? e.formatMessage({
                    id: `learningBlock.entropyPhase.warmingLiquid`,
                    defaultMessage: `Warming liquid`,
                  })
                : e.formatMessage({
                    id: `learningBlock.entropyPhase.coolingLiquid`,
                    defaultMessage: `Cooling liquid`,
                  })
              : t === 3
                ? n === 0
                  ? e.formatMessage({
                      id: `learningBlock.entropyPhase.vaporizing`,
                      defaultMessage: `Vaporizing`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.entropyPhase.condensing`,
                      defaultMessage: `Condensing`,
                    })
                : n === 0
                  ? e.formatMessage({
                      id: `learningBlock.entropyPhase.warmingGas`,
                      defaultMessage: `Warming gas`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.entropyPhase.coolingGas`,
                      defaultMessage: `Cooling gas`,
                    })),
      (j = ({ phase: e, label: t, active: n }) =>
        (0, w.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 items-center justify-center gap-1`,
          children: [
            (0, w.jsx)(`div`, {
              className: `relative h-10 w-10 shrink-0 rounded-full border`,
              style: {
                borderColor: n
                  ? `var(--learning-block-accent, var(--learning-block-color-primary))`
                  : `var(--border-light)`,
                backgroundColor: n
                  ? `var(--learning-block-accent-surface, var(--bg-elevated-primary))`
                  : `var(--bg-primary)`,
              },
              "aria-hidden": !0,
              children: D[e].map(([t, r], i) =>
                (0, w.jsx)(
                  `span`,
                  {
                    className: `absolute block h-1.5 w-1.5 rounded-full`,
                    style: {
                      left: t,
                      top: r,
                      backgroundColor: n
                        ? `var(--learning-block-accent, var(--learning-block-color-primary))`
                        : `var(--learning-block-color-primary)`,
                      opacity: n ? 0.95 : 0.7,
                    },
                  },
                  `${e}-${i}`,
                ),
              ),
            }),
            (0, w.jsx)(`span`, {
              className: n ? `text-xs font-semibold` : `text-xs`,
              style: {
                color: n ? `var(--text-primary)` : `var(--text-secondary)`,
              },
              children: t,
            }),
          ],
        })),
      (M = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = i.entropyGas * 1.18,
          s = i.temperatureEnd + (i.temperatureEnd - i.temperatureStart) * 0.06,
          c = `var(--learning-block-accent, var(--learning-block-color-primary))`,
          l = `var(--learning-block-color-primary)`,
          d = `var(--learning-block-color-companion)`,
          f = (e) => (a ? (i.stage === e ? 10 : 7) : i.stage === e ? 4 : 2.8),
          p = (e) => (i.stage === e ? 1 : 0.82),
          m = [
            {
              kind: `line-segment`,
              from: { x: i.temperatureStart, y: 0 },
              to: { x: i.meltingTemperature, y: i.entropySolid },
              stroke: i.stage === 0 ? c : l,
              strokeWidth: f(0),
              opacity: p(0),
            },
            {
              kind: `line-segment`,
              from: { x: i.meltingTemperature, y: i.entropySolid },
              to: { x: i.meltingTemperature, y: i.entropyAfterFusion },
              stroke: i.stage === 1 ? c : d,
              strokeWidth: f(1),
              opacity: p(1),
              strokeDasharray: a || i.stage === 1 ? void 0 : `5 4`,
            },
            {
              kind: `line-segment`,
              from: { x: i.meltingTemperature, y: i.entropyAfterFusion },
              to: { x: i.boilingTemperature, y: i.entropyLiquid },
              stroke: i.stage === 2 ? c : l,
              strokeWidth: f(2),
              opacity: p(2),
            },
            {
              kind: `line-segment`,
              from: { x: i.boilingTemperature, y: i.entropyLiquid },
              to: { x: i.boilingTemperature, y: i.entropyAfterVaporization },
              stroke: i.stage === 3 ? c : d,
              strokeWidth: f(3),
              opacity: p(3),
              strokeDasharray: a || i.stage === 3 ? void 0 : `5 4`,
            },
            {
              kind: `line-segment`,
              from: { x: i.boilingTemperature, y: i.entropyAfterVaporization },
              to: { x: i.temperatureEnd, y: i.entropyGas },
              stroke: i.stage === 4 ? c : l,
              strokeWidth: f(4),
              opacity: p(4),
            },
            {
              kind: `line-segment`,
              from: { x: i.meltingTemperature, y: 0 },
              to: { x: i.meltingTemperature, y: i.entropySolid },
              stroke: `var(--border-heavy)`,
              strokeWidth: a ? 2 : 1.2,
              opacity: 0.9,
              strokeDasharray: `3 4`,
            },
            {
              kind: `line-segment`,
              from: { x: i.boilingTemperature, y: 0 },
              to: { x: i.boilingTemperature, y: i.entropyLiquid },
              stroke: `var(--border-heavy)`,
              strokeWidth: a ? 2 : 1.2,
              opacity: 0.9,
              strokeDasharray: `3 4`,
            },
          ],
          h = i.direction === 0 ? `+` : `−`,
          g =
            i.stage === 1
              ? `${h}ΔS fus`
              : i.stage === 3
                ? `${h}ΔS vap`
                : void 0,
          [v, y] = [
            [
              { x: i.temperatureStart, y: 0 },
              { x: i.meltingTemperature, y: i.entropySolid },
            ],
            [
              { x: i.meltingTemperature, y: i.entropySolid },
              { x: i.meltingTemperature, y: i.entropyAfterFusion },
            ],
            [
              { x: i.meltingTemperature, y: i.entropyAfterFusion },
              { x: i.boilingTemperature, y: i.entropyLiquid },
            ],
            [
              { x: i.boilingTemperature, y: i.entropyLiquid },
              { x: i.boilingTemperature, y: i.entropyAfterVaporization },
            ],
            [
              { x: i.boilingTemperature, y: i.entropyAfterVaporization },
              { x: i.temperatureEnd, y: i.entropyGas },
            ],
          ][i.stage],
          b = A(n, i.stage, i.direction);
        return (0, w.jsxs)(`div`, {
          className: `text-token-text-primary relative w-full`,
          children: [
            a
              ? (0, w.jsx)(`span`, {
                  className: `text-token-text-primary pointer-events-none absolute top-1 left-2 z-10 text-xs font-semibold`,
                  children: n.formatMessage({
                    id: `learningBlock.entropyPhase.thumbnailEntropy`,
                    defaultMessage: `Entropy`,
                  }),
                })
              : (0, w.jsxs)(`div`, {
                  className: `flex w-full items-center gap-1`,
                  children: [
                    (0, w.jsx)(j, {
                      phase: `solid`,
                      label: n.formatMessage({
                        id: `learningBlock.entropyPhase.solid`,
                        defaultMessage: `Solid`,
                      }),
                      active: i.stage <= 1,
                    }),
                    (0, w.jsx)(j, {
                      phase: `liquid`,
                      label: n.formatMessage({
                        id: `learningBlock.entropyPhase.liquid`,
                        defaultMessage: `Liquid`,
                      }),
                      active: i.stage >= 1 && i.stage <= 3,
                    }),
                    (0, w.jsx)(j, {
                      phase: `gas`,
                      label: n.formatMessage({
                        id: `learningBlock.entropyPhase.gas`,
                        defaultMessage: `Gas`,
                      }),
                      active: i.stage >= 3,
                    }),
                  ],
                }),
            (0, w.jsx)(_, {
              presentationMode: t,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: i.temperatureStart, xMax: s, yMin: 0, yMax: o },
              },
              series: m,
              segments: a
                ? []
                : [
                    {
                      kind: `guide`,
                      from: i.direction === 0 ? v : y,
                      to: i.direction === 0 ? y : v,
                      stroke: c,
                      strokeWidth: 2.2,
                      endMarker: `arrow`,
                    },
                  ],
              polygons: [
                {
                  kind: `highlight`,
                  points: [
                    { x: i.temperatureStart, y: 0 },
                    { x: i.meltingTemperature, y: 0 },
                    { x: i.meltingTemperature, y: o },
                    { x: i.temperatureStart, y: o },
                  ],
                  fill: `var(--learning-block-color-secondary)`,
                  opacity: a ? 0.1 : 0.07,
                },
                {
                  kind: `highlight`,
                  points: [
                    { x: i.meltingTemperature, y: 0 },
                    { x: i.boilingTemperature, y: 0 },
                    { x: i.boilingTemperature, y: o },
                    { x: i.meltingTemperature, y: o },
                  ],
                  fill: `var(--learning-block-color-companion)`,
                  opacity: a ? 0.1 : 0.07,
                },
              ],
              annotations: a
                ? []
                : [
                    {
                      kind: `frameLabel`,
                      anchor: `top-center`,
                      label: n.formatMessage(
                        {
                          id: `learningBlock.entropyPhase.relativeEntropyAxis`,
                          defaultMessage: `S − S({reference} K) · J mol⁻¹ K⁻¹`,
                        },
                        { reference: O(n, i.temperatureStart, 0) },
                      ),
                      labelFormat: `text`,
                      labelStyle: `background_text`,
                    },
                  ],
              points: a
                ? []
                : [
                    {
                      x: i.meltingTemperature,
                      y:
                        i.stage === 1
                          ? (i.entropySolid + i.entropyAfterFusion) / 2
                          : i.entropyAfterFusion,
                      label:
                        i.stage === 1
                          ? g
                          : `Tₘ ${O(n, i.meltingTemperature, 0)} K`,
                      labelPosition: i.stage === 1 ? `above` : `left`,
                      labelStyle:
                        i.stage === 1 ? `active_pill` : `derived_pill`,
                      appearance: {
                        radius: 0,
                        fill: `transparent`,
                        stroke: `transparent`,
                      },
                    },
                    {
                      x: i.boilingTemperature,
                      y:
                        i.stage === 3
                          ? (i.entropyLiquid + i.entropyAfterVaporization) / 2
                          : i.entropyAfterVaporization,
                      label:
                        i.stage === 3
                          ? g
                          : `Tᵦ ${O(n, i.boilingTemperature, 0)} K`,
                      labelPosition: `right`,
                      labelStyle:
                        i.stage === 3 ? `active_pill` : `derived_pill`,
                      appearance: {
                        radius: 0,
                        fill: `transparent`,
                        stroke: `transparent`,
                      },
                    },
                  ],
              xAxisLabel: n.formatMessage({
                id: `learningBlock.entropyPhase.temperatureAxis`,
                defaultMessage: `Temperature (K)`,
              }),
              xAxisLabelFormat: `text`,
              showCoordinateTooltip: !1,
              ariaLabel: n.formatMessage(
                {
                  id: `learningBlock.entropyPhase.plotAria`,
                  defaultMessage: `Relative molar entropy versus temperature plot. The selected stage is {stage}. Entropy is referenced to {referenceCount, plural, one {{reference} kelvin} other {{reference} kelvin}}. The melting point is {meltingCount, plural, one {{melting} kelvin} other {{melting} kelvin}} and the boiling point is {boilingCount, plural, one {{boiling} kelvin} other {{boiling} kelvin}}. Fusion changes molar entropy by {fusionCount, plural, one {{fusion} joule per mole kelvin} other {{fusion} joules per mole kelvin}} and vaporization by {vaporizationCount, plural, one {{vaporization} joule per mole kelvin} other {{vaporization} joules per mole kelvin}} in the selected direction.`,
                },
                {
                  referenceCount: Math.round(i.temperatureStart),
                  meltingCount: Math.round(i.meltingTemperature),
                  boilingCount: Math.round(i.boilingTemperature),
                  fusionCount: u(i.signedFusionEntropy, {
                    maximumFractionDigits: 1,
                  }),
                  vaporizationCount: u(i.signedVaporizationEntropy, {
                    maximumFractionDigits: 1,
                  }),
                  stage: b,
                  reference: O(n, i.temperatureStart, 0),
                  melting: O(n, i.meltingTemperature, 0),
                  boiling: O(n, i.boilingTemperature, 0),
                  fusion: k(n, i.signedFusionEntropy, 1),
                  vaporization: k(n, i.signedVaporizationEntropy, 1),
                },
              ),
            }),
          ],
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        let n = r(),
          i = S(e),
          a = T.map((e) => ({
            ...e,
            label: n.formatMessage(E[e.value === 0 ? `heating` : `cooling`]),
          }));
        return (0, w.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.entropyPhase.controlHelp`,
            defaultMessage: `Choose one of the five phase stages, then switch between heating and cooling to compare the direction of each entropy step.`,
          }),
          children: (0, w.jsx)(h, {
            inputs: [
              p(`stage`, { min: 0, max: 4, step: 1 }, e, t, {
                sliderStyle: `stepped`,
                showValueInput: !1,
                variable: ``,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.entropyPhase.stageControl`,
                  defaultMessage: `Phase-change stage`,
                }),
                ariaValueText: A(n, i.stage, i.direction),
              }),
              p(`direction`, { min: 0, max: 1, step: 1 }, e, t, {
                options: a,
                variable: ``,
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.entropyPhase.directionControl`,
                  defaultMessage: `Heating or cooling direction`,
                }),
              }),
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        let t = r(),
          n = S(e),
          i = n.stage === 1 || n.stage === 3,
          a = n.stage === 1 ? n.fusionEnthalpy : n.vaporizationEnthalpy,
          s =
            n.stage === 1 ? n.signedFusionEntropy : n.signedVaporizationEntropy,
          l = n.stage === 1 ? n.meltingTemperature : n.boilingTemperature,
          u = n.direction === 0 ? a : -a,
          d = i
            ? t.formatMessage(
                {
                  id: `learningBlock.entropyPhase.transitionCaption`,
                  defaultMessage: `{enthalpy} J mol⁻¹ ÷ {temperature} K = {entropy} J mol⁻¹ K⁻¹; temperature stays fixed.`,
                },
                {
                  enthalpy: k(t, u * 1e3, 0),
                  temperature: O(t, l, 0),
                  entropy: k(t, s, 1),
                },
              )
            : n.direction === 0
              ? t.formatMessage({
                  id: `learningBlock.entropyPhase.warmingCaption`,
                  defaultMessage: `Entropy rises continuously as this phase warms; there is no latent-heat step.`,
                })
              : t.formatMessage({
                  id: `learningBlock.entropyPhase.coolingCaption`,
                  defaultMessage: `Entropy falls continuously as this phase cools; there is no latent-heat step.`,
                });
        return (0, w.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(o, {
              variant: `title`,
              content: A(t, n.stage, n.direction),
            }),
            (0, w.jsx)(o, { content: d }),
          ],
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-d65021b1ea10.js.map
