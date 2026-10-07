import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as g, t as _ } from "./type-af7f92e44cfd.js";
var v, y, b, x;
function S() {
  return (S = e(() => {
    (_(),
      (v = { ...g.parameters.catalystEffectivenessPercent, step: 10 }),
      (y = (e, t, n) => Math.min(Math.max(e, t), n)),
      (b = (e) => {
        let t = e.catalystEffectivenessPercent;
        return {
          catalystEffectivenessPercent:
            typeof t == `number` && Number.isFinite(t)
              ? y(t, v.min, v.max)
              : v.defaultValue,
        };
      }),
      (x = (e) => {
        let t = b(e),
          n = (85 * t.catalystEffectivenessPercent) / v.max,
          r = 130 - n;
        return {
          ...t,
          catalyzedActivationEnergyKilojoulesPerMole: r,
          enthalpyChangeKilojoulesPerMole: -40,
          loweredActivationEnergyKilojoulesPerMole: n,
          productEnergyKilojoulesPerMole: 80,
          reactantEnergyKilojoulesPerMole: 120,
          uncatalyzedActivationEnergyKilojoulesPerMole: 130,
          uncatalyzedPeakEnergyKilojoulesPerMole: 250,
          catalyzedPeakEnergyKilojoulesPerMole: 120 + r,
        };
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      (C = i()),
      n(),
      c(),
      f(),
      m(),
      S(),
      (w = a()),
      (T = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 280 },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (E = {
        mode: `bounds`,
        bounds: { xMin: 0.7, xMax: 9.3, yMin: 45, yMax: 270 },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (D = { start: 1.1, end: 2.5 }),
      (O = { start: 7.5, end: 8.9 }),
      (k = 5),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-color-secondary)`),
      (N = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 0,
          useGrouping: !1,
        })),
      (P = () => {
        let [e, t] = (0, C.useState)(!1);
        return (
          (0, C.useEffect)(() => {
            let e = window.matchMedia(`(max-width: 639px)`),
              n = () => t(e.matches);
            return (
              n(),
              e.addEventListener(`change`, n),
              () => e.removeEventListener(`change`, n)
            );
          }, []),
          e
        );
      }),
      (F = ({ peakEnergy: e, productEnergy: t, reactantEnergy: n }) => [
        { x: D.start, y: n },
        { x: D.end, y: n },
        { x: 3.6, y: n + (e - n) * 0.58 },
        { x: k, y: e },
        { x: 6.4, y: t + (e - t) * 0.46 },
        { x: O.start, y: t },
        { x: O.end, y: t },
      ]),
      (I = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = x(e);
        return (0, w.jsx)(d, {
          children: (0, w.jsx)(l, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.catalystActivationEnergy.caption.effectiveness`,
              defaultMessage: `Eₐ ↓{loweredEnergy} · ΔH {enthalpyChange} kJ/mol`,
              values: {
                enthalpyChange: N(n, i.enthalpyChangeKilojoulesPerMole),
                loweredEnergy: N(n, i.loweredActivationEnergyKilojoulesPerMole),
              },
            }),
          }),
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = b(e);
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.catalystActivationEnergy.controlsDescription`,
            defaultMessage: `Increasing catalyst effectiveness lowers only the catalyzed activation-energy barrier. The reactant and product energy levels stay fixed, so the reaction enthalpy does not change.`,
          }),
          children: (0, w.jsx)(p, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.catalystActivationEnergy.effectivenessVariable`,
                  defaultMessage: `Catalyst strength`,
                }),
                unit: `%`,
                min: v.min,
                max: v.max,
                step: v.step,
                value: a.catalystEffectivenessPercent,
                displayValue: a.catalystEffectivenessPercent,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.catalystActivationEnergy.effectivenessAriaLabel`,
                  defaultMessage: `Catalyst effectiveness`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.catalystActivationEnergy.effectivenessAriaValue`,
                    defaultMessage: `{effectiveness, plural, one {# percent} other {# percent}}`,
                  },
                  { effectiveness: Math.round(a.catalystEffectivenessPercent) },
                ),
                formatValueForInput: (e) => N(i, e),
                onChange: (e) =>
                  n(
                    b({ catalystEffectivenessPercent: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = x(e),
          a = t === `thumbnail`,
          o = P(),
          s = n.formatMessage({
            id: `learningBlock.catalystActivationEnergy.reactants`,
            defaultMessage: `Reactants`,
          }),
          c = n.formatMessage({
            id: `learningBlock.catalystActivationEnergy.products`,
            defaultMessage: `Products`,
          }),
          l = n.formatMessage({
            id: `learningBlock.catalystActivationEnergy.catalyzed`,
            defaultMessage: `Catalyzed`,
          }),
          u = n.formatMessage({
            id: `learningBlock.catalystActivationEnergy.uncatalyzed`,
            defaultMessage: `Uncatalyzed`,
          }),
          d = n.formatMessage(
            {
              id: `learningBlock.catalystActivationEnergy.visualizationAriaLabel`,
              defaultMessage: `Reaction-energy profile. The dotted uncatalyzed path keeps an activation energy of {uncatalyzedActivationEnergy, plural, one {# kilojoule per mole} other {# kilojoules per mole}}. At {effectiveness, plural, one {# percent catalyst effectiveness} other {# percent catalyst effectiveness}}, the solid catalyzed path has activation energy {catalyzedActivationEnergy, plural, one {# kilojoule per mole} other {# kilojoules per mole}}. Reactants and products stay at the same energies, so ΔH stays {enthalpyChange, plural, one {# kilojoule per mole} other {# kilojoules per mole}}.`,
            },
            {
              catalyzedActivationEnergy: Math.round(
                i.catalyzedActivationEnergyKilojoulesPerMole,
              ),
              effectiveness: Math.round(i.catalystEffectivenessPercent),
              enthalpyChange: i.enthalpyChangeKilojoulesPerMole,
              uncatalyzedActivationEnergy:
                i.uncatalyzedActivationEnergyKilojoulesPerMole,
            },
          ),
          f = F({
            peakEnergy: i.catalyzedPeakEnergyKilojoulesPerMole,
            productEnergy: i.productEnergyKilojoulesPerMole,
            reactantEnergy: i.reactantEnergyKilojoulesPerMole,
          }),
          p = F({
            peakEnergy: i.uncatalyzedPeakEnergyKilojoulesPerMole,
            productEnergy: i.productEnergyKilojoulesPerMole,
            reactantEnergy: i.reactantEnergyKilojoulesPerMole,
          }),
          m = [
            {
              id: `catalyzed-profile`,
              kind: `polyline`,
              points: f,
              stroke: A,
              strokeWidth: a ? 7 : 4.6,
            },
            {
              id: `uncatalyzed-profile`,
              kind: `polyline`,
              points: p,
              stroke: j,
              strokeWidth: a ? 4 : 2.6,
              strokeDasharray: a ? `5 5` : `4 5`,
              opacity: a ? 1 : 0.9,
            },
          ],
          g = a
            ? []
            : [
                {
                  x: (D.start + D.end) / 2,
                  y: i.reactantEnergyKilojoulesPerMole,
                  label: s,
                  labelPosition: `below`,
                  labelStyle: `background_text`,
                  appearance: { radius: 0 },
                },
                {
                  x: (O.start + O.end) / 2,
                  y: i.productEnergyKilojoulesPerMole,
                  label: c,
                  labelPosition: `below`,
                  labelStyle: `background_text`,
                  labelPillColorOverride: { fill: M },
                  appearance: { radius: 0 },
                },
              ],
          _ = a
            ? [
                {
                  from: { x: 3, y: i.reactantEnergyKilojoulesPerMole },
                  to: { x: 3, y: i.catalyzedPeakEnergyKilojoulesPerMole },
                  endMarker: `arrow`,
                  stroke: A,
                  strokeWidth: 4,
                },
              ]
            : [
                ...(o
                  ? []
                  : [
                      {
                        from: {
                          x: 6.4,
                          y:
                            i.productEnergyKilojoulesPerMole +
                            (i.uncatalyzedPeakEnergyKilojoulesPerMole -
                              i.productEnergyKilojoulesPerMole) *
                              0.46,
                        },
                        to: {
                          x: 6.4,
                          y:
                            i.productEnergyKilojoulesPerMole +
                            (i.uncatalyzedPeakEnergyKilojoulesPerMole -
                              i.productEnergyKilojoulesPerMole) *
                              0.46,
                        },
                        label: u,
                        labelStyle: `foreground_text`,
                        labelPlacement: `above`,
                        stroke: `transparent`,
                        strokeWidth: 0,
                      },
                      {
                        from: {
                          x: 6.4,
                          y:
                            i.productEnergyKilojoulesPerMole +
                            (i.catalyzedPeakEnergyKilojoulesPerMole -
                              i.productEnergyKilojoulesPerMole) *
                              0.46,
                        },
                        to: {
                          x: 6.4,
                          y:
                            i.productEnergyKilojoulesPerMole +
                            (i.catalyzedPeakEnergyKilojoulesPerMole -
                              i.productEnergyKilojoulesPerMole) *
                              0.46,
                        },
                        label: l,
                        labelStyle: `foreground_text`,
                        labelPlacement: `below`,
                        stroke: `transparent`,
                        strokeWidth: 0,
                      },
                    ]),
                {
                  from: { x: 3, y: i.reactantEnergyKilojoulesPerMole },
                  to: { x: 3, y: i.catalyzedPeakEnergyKilojoulesPerMole },
                  endMarker: `arrow`,
                  label: `Eₐ`,
                  labelStyle: `background_text`,
                  labelPlacement: `right`,
                  stroke: A,
                  strokeWidth: 2,
                },
              ];
        return (0, w.jsx)(`div`, {
          className: `text-token-text-primary w-full`,
          "data-catalyst-effectiveness": i.catalystEffectivenessPercent,
          children: (0, w.jsx)(h, {
            viewport: a ? E : T,
            series: m,
            segments: _,
            points: g,
            presentationMode: t,
            ariaLabel: d,
            showCoordinateTooltip: !1,
            formatCoordinateValue: () => ``,
            xAxisLabel: o
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.catalystActivationEnergy.reactionProgress`,
                  defaultMessage: `Reaction progress`,
                }),
            yAxisLabel: o
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.catalystActivationEnergy.relativeEnergy`,
                  defaultMessage: `Energy`,
                }),
          }),
        });
      }));
  }))();
}
z();
export {
  I as CatalystActivationEnergyCaption,
  L as CatalystActivationEnergyControls,
  R as CatalystActivationEnergyVisualization,
};
//# sourceMappingURL=visualization-e15a743cb16b.js.map
