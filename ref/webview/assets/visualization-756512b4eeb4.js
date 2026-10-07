import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as b,
  t as x,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as S, t as C } from "./type-a73db772b207.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (C(),
      (w = 0.008314462618),
      (T = 0.6),
      (E = 360),
      (D = Math.sqrt(Math.PI)),
      (O = S.parameters.initial_temperature_k),
      (k = S.parameters.activation_energy_kj_mol),
      (A = O.min),
      (j = 0.24),
      (M = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (N = (e) => {
        let t = 1 / (1 + 0.3275911 * e);
        return (
          t *
          (0.254829592 +
            t *
              (-0.284496736 +
                t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) *
          Math.exp(-e * e)
        );
      }),
      (P = (e, t) => {
        if (e <= 0 || t <= 0) return 0;
        let n = w * t;
        return (2 / D) * (Math.sqrt(e) / n ** 1.5) * Math.exp(-e / n);
      }),
      (F = (e, t) => {
        let n = e / (w * t),
          r = Math.sqrt(n);
        return N(r) + ((2 * r) / D) * Math.exp(-n);
      }),
      (I = (e) =>
        Array.from({ length: 361 }, (t, n) => {
          let r = (72 * n) / E;
          return { x: r, y: P(r, e) };
        })),
      (L = (e, t) => {
        let n = I(t).filter((t) => t.x >= e);
        return [{ x: e, y: 0 }, { x: e, y: P(e, t) }, ...n, { x: 72, y: 0 }];
      }),
      (R = (e) => {
        let t = M(e.initial_temperature_k, O.min, O.max, O.defaultValue),
          n = M(e.activation_energy_kj_mol, k.min, k.max, k.defaultValue),
          r = Math.round(e.pathway) === 1,
          i = r ? n * T : n;
        return {
          activationEnergy: n,
          catalyzed: r,
          currentCurve: I(t),
          fraction: F(i, t),
          referenceCurve: I(A),
          referenceFraction: F(n, A),
          tail: L(i, t),
          temperature: t,
          threshold: i,
        };
      }));
  }))();
}
var B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (d(),
      o(),
      n(),
      s(),
      p(),
      g(),
      v(),
      b(),
      z(),
      (B = i()),
      (V = m([
        { value: 0, label: `Uncatalyzed` },
        { value: 1, label: `Catalyzed` },
      ])),
      (H = (e, t) => {
        if (t < 1e-4)
          return `<${e.formatNumber(1e-4, { style: `percent`, minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        let n = t < 0.01 ? 2 : 1;
        return e.formatNumber(t, {
          style: `percent`,
          minimumFractionDigits: n,
          maximumFractionDigits: n,
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        let i = r(),
          o = R(e),
          s = V.map((e) => ({
            ...e,
            label: i.formatMessage(
              e.value === 0
                ? t({
                    id: `learningBlock.activationEnergyDistribution.uncatalyzed`,
                    defaultMessage: `Uncatalyzed`,
                  })
                : t({
                    id: `learningBlock.activationEnergyDistribution.catalyzed`,
                    defaultMessage: `Catalyzed`,
                  }),
            ),
          }));
        return (0, B.jsx)(l, {
          screenReaderContent: i.formatMessage({
            id: `learningBlock.activationEnergyDistribution.instructions`,
            defaultMessage: `Change the temperature or reaction pathway to compare the fraction of molecules energetic enough to react.`,
          }),
          children: (0, B.jsx)(`div`, {
            className: `rounded-md focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--learning-block-accent)]`,
            children: (0, B.jsx)(_, {
              inputs: [
                h(
                  `initial_temperature_k`,
                  { min: O.min, max: O.max, step: 10 },
                  e,
                  n,
                  {
                    variable: i.formatMessage({
                      id: `learningBlock.activationEnergyDistribution.temperature`,
                      defaultMessage: `Temperature`,
                    }),
                    unit: `K`,
                    ariaLabel: i.formatMessage({
                      id: `learningBlock.activationEnergyDistribution.temperatureAria`,
                      defaultMessage: `Temperature in kelvin`,
                    }),
                    ariaValueText: i.formatMessage(
                      {
                        id: `learningBlock.activationEnergyDistribution.temperatureValue`,
                        defaultMessage: `{temperatureCount, plural, one {{temperature} kelvin} other {{temperature} kelvin}}`,
                      },
                      {
                        temperatureCount: f(o.temperature, {
                          maximumFractionDigits: 1,
                        }),
                        temperature: i.formatNumber(o.temperature, {
                          maximumFractionDigits: 1,
                          useGrouping: !1,
                        }),
                      },
                    ),
                  },
                ),
                h(`pathway`, { min: 0, max: 1, step: 1 }, e, n, {
                  options: s,
                  variable: i.formatMessage({
                    id: `learningBlock.activationEnergyDistribution.pathway`,
                    defaultMessage: `Pathway`,
                  }),
                  editType: a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.activationEnergyDistribution.pathwayAria`,
                    defaultMessage: `Reaction pathway`,
                  }),
                }),
              ],
            }),
          }),
        });
      }),
      (W = ({ values: e }) => {
        let n = r(),
          i = R(e),
          a = H(n, i.fraction);
        return (0, B.jsx)(u, {
          children: (0, B.jsx)(c, {
            content: n.formatMessage(
              i.catalyzed
                ? t({
                    id: `learningBlock.activationEnergyDistribution.catalyzedCaption`,
                    defaultMessage: `{fraction} meet the lower barrier; more collisions can succeed, so the reaction is faster`,
                  })
                : t({
                    id: `learningBlock.activationEnergyDistribution.uncatalyzedCaption`,
                    defaultMessage: `{fraction} meet Eₐ; these collisions can overcome the barrier`,
                  }),
              { fraction: a },
            ),
          }),
        });
      }),
      (G = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = R(e),
          o = n === `thumbnail`,
          s = H(i, a.fraction),
          c = `var(--learning-block-color-primary)`,
          l = `var(--learning-block-color-secondary)`,
          u = `var(--learning-block-accent)`,
          d = i.formatNumber(a.threshold, {
            maximumFractionDigits: 1,
            minimumFractionDigits: 1,
            useGrouping: !1,
          }),
          p = i.formatNumber(a.activationEnergy, {
            maximumFractionDigits: 1,
            minimumFractionDigits: 1,
            useGrouping: !1,
          }),
          m = i.formatNumber(a.temperature, {
            maximumFractionDigits: 1,
            useGrouping: !1,
          }),
          h = i.formatMessage(
            a.catalyzed
              ? t({
                  id: `learningBlock.activationEnergyDistribution.catalyzedPathway`,
                  defaultMessage: `catalyzed`,
                })
              : t({
                  id: `learningBlock.activationEnergyDistribution.uncatalyzedPathway`,
                  defaultMessage: `uncatalyzed`,
                }),
          ),
          g = a.temperature === A,
          _ = [
            {
              label: i.formatMessage({
                id: `learningBlock.activationEnergyDistribution.legend.selected`,
                defaultMessage: `Selected`,
              }),
              stroke: c,
              strokeWidth: 2.8,
            },
            {
              label: i.formatMessage(
                {
                  id: `learningBlock.activationEnergyDistribution.referenceCurveLegend`,
                  defaultMessage: `Ref. {temperature} K`,
                },
                {
                  temperature: i.formatNumber(A, {
                    maximumFractionDigits: 0,
                    useGrouping: !1,
                  }),
                },
              ),
              stroke: l,
              strokeWidth: 2.2,
              active: !g,
            },
          ],
          v = {
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: o ? 32 : 72, yMin: 0, yMax: j },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              ...(g
                ? []
                : [
                    {
                      id: `cool-distribution`,
                      kind: `polyline`,
                      points: a.referenceCurve,
                      stroke: l,
                      strokeWidth: o ? 1.8 : 2.2,
                    },
                  ]),
              {
                id: `current-distribution`,
                kind: `polyline`,
                points: a.currentCurve,
                stroke: c,
                strokeWidth: o ? 2.4 : 2.8,
              },
            ],
            polygons: [
              {
                kind: `highlight`,
                points: a.tail,
                fill: u,
                stroke: `transparent`,
                opacity: o ? 0.62 : 0.4,
              },
            ],
            segments: [
              {
                id: `active-threshold`,
                from: { x: a.threshold, y: 0 },
                to: { x: a.threshold, y: j * 0.82 },
                kind: `guide`,
                label: o
                  ? void 0
                  : i.formatMessage(
                      a.catalyzed
                        ? t({
                            id: `learningBlock.activationEnergyDistribution.catalyzedThreshold`,
                            defaultMessage: `Eₐ, catalyst {energy}`,
                          })
                        : t({
                            id: `learningBlock.activationEnergyDistribution.activationThreshold`,
                            defaultMessage: `Eₐ {energy}`,
                          }),
                      { energy: d },
                    ),
                labelPlacement: `right`,
                labelOffsetPx: 6,
                stroke: u,
                strokeWidth: o ? 1.5 : 1.8,
                strokeDasharray: `5 4`,
              },
              ...(a.catalyzed
                ? [
                    {
                      id: `uncatalyzed-threshold`,
                      from: { x: a.activationEnergy, y: 0 },
                      to: { x: a.activationEnergy, y: j * 0.58 },
                      kind: `guide`,
                      label: o
                        ? void 0
                        : i.formatMessage(
                            {
                              id: `learningBlock.activationEnergyDistribution.activationThreshold`,
                              defaultMessage: `Eₐ {energy}`,
                            },
                            { energy: p },
                          ),
                      labelPlacement: `right`,
                      labelOffsetPx: 6,
                      stroke: `var(--text-tertiary)`,
                      strokeWidth: o ? 1.2 : 1.4,
                      strokeDasharray: `2 4`,
                    },
                  ]
                : []),
            ],
            legend: o ? void 0 : _,
            xAxisLabel: o
              ? void 0
              : i.formatMessage({
                  id: `learningBlock.activationEnergyDistribution.energyAxis`,
                  defaultMessage: `kinetic energy / kJ mol⁻¹`,
                }),
            yAxisLabel: o
              ? void 0
              : i.formatMessage({
                  id: `learningBlock.activationEnergyDistribution.fractionAxis`,
                  defaultMessage: `molecule density`,
                }),
            formatCoordinateValue: (e) =>
              i.formatNumber(e, {
                maximumFractionDigits: Math.abs(e) < 1 ? 2 : 0,
                useGrouping: !1,
              }),
            showCoordinateTooltip: !1,
            presentationMode: n,
            ariaLabel: i.formatMessage(
              {
                id: `learningBlock.activationEnergyDistribution.visualizationAria`,
                defaultMessage: `Energy distribution at {temperatureCount, plural, one {{temperature} kelvin} other {{temperature} kelvin}} compared with {reference} kelvin. The {pathway} activation-energy threshold is {thresholdCount, plural, one {{threshold} kilojoule per mole} other {{threshold} kilojoules per mole}}; {fraction} of molecules are at or above it.`,
              },
              {
                temperatureCount: f(a.temperature, {
                  maximumFractionDigits: 1,
                }),
                thresholdCount: f(a.threshold, { maximumFractionDigits: 1 }),
                temperature: m,
                reference: i.formatNumber(A, {
                  maximumFractionDigits: 0,
                  useGrouping: !1,
                }),
                pathway: h,
                threshold: d,
                fraction: s,
              },
            ),
          };
        return o
          ? (0, B.jsx)(`div`, {
              className: `h-full w-full`,
              children: (0, B.jsx)(y, { ...x(n), ...v, className: `h-full` }),
            })
          : (0, B.jsx)(`div`, {
              "data-learning-block-time-loop": ``,
              className: `w-full`,
              children: (0, B.jsx)(y, { ...v }),
            });
      }));
  }))();
}
K();
export {
  W as ActivationEnergyDistributionCaption,
  U as ActivationEnergyDistributionControls,
  G as ActivationEnergyDistributionVisualization,
};
//# sourceMappingURL=visualization-756512b4eeb4.js.map
