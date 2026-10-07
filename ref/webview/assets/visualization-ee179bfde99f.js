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
import { i as d, o as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as h,
  n as te,
  t as ne,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as g, n as re } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as ie,
  t as ae,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as _, t as oe } from "./type-f44192a3e2d7.js";
var v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (oe(),
      (v = {
        min: _.parameters.activationEnergyKilojoulesPerMole.min,
        max: _.parameters.activationEnergyKilojoulesPerMole.max,
        step: 5,
        defaultValue:
          _.parameters.activationEnergyKilojoulesPerMole.defaultValue,
      }),
      (y = {
        min: _.parameters.enthalpyChangeKilojoulesPerMole.min,
        max: _.parameters.enthalpyChangeKilojoulesPerMole.max,
        step: 5,
        defaultValue: _.parameters.enthalpyChangeKilojoulesPerMole.defaultValue,
      }),
      (b = (e, t, n) => Math.min(Math.max(e, t), n)),
      (x = ({ fallback: e, max: t, min: n, value: r }) =>
        typeof r == `number` && Number.isFinite(r) ? b(r, n, t) : e),
      (S = (e) => ({
        activationEnergyKilojoulesPerMole: x({
          value: e.activationEnergyKilojoulesPerMole,
          min: v.min,
          max: v.max,
          fallback: v.defaultValue,
        }),
        enthalpyChangeKilojoulesPerMole: x({
          value: e.enthalpyChangeKilojoulesPerMole,
          min: y.min,
          max: y.max,
          fallback: y.defaultValue,
        }),
      })),
      (C = (e) =>
        e < 0 ? `exothermic` : e > 0 ? `endothermic` : `thermoneutral`),
      (w = (e) => (e <= 80 ? `faster` : e >= 120 ? `slower` : `intermediate`)),
      (T = (e) => {
        let t = v.max - v.min,
          n = (b(e, v.min, v.max) - v.min) / t;
        return Math.round(7 - n * 5);
      }),
      (E = (e) => {
        let t = S(e);
        return {
          ...t,
          reactantEnergyKilojoulesPerMole: 0,
          transitionStateEnergyKilojoulesPerMole:
            t.activationEnergyKilojoulesPerMole,
          productEnergyKilojoulesPerMole: t.enthalpyChangeKilojoulesPerMole,
          enthalpyClassification: C(t.enthalpyChangeKilojoulesPerMole),
          relativeRateBand: w(t.activationEnergyKilojoulesPerMole),
          sufficientlyEnergeticCollisionCount: T(
            t.activationEnergyKilojoulesPerMole,
          ),
        };
      }),
      (D = (e) => e * e * e * (e * (e * 6 - 15) + 10)),
      (O = ({
        endEnergy: e,
        endX: t,
        sampleCount: n,
        startEnergy: r,
        startX: i,
      }) =>
        Array.from({ length: n }, (a, o) => {
          let s = (o + 1) / n,
            c = D(s);
          return { x: i + (t - i) * s, y: r + (e - r) * c };
        })),
      (k = (e) => [
        { x: 1, y: e.reactantEnergyKilojoulesPerMole },
        { x: 2, y: e.reactantEnergyKilojoulesPerMole },
        ...O({
          startX: 2,
          endX: 5,
          startEnergy: e.reactantEnergyKilojoulesPerMole,
          endEnergy: e.transitionStateEnergyKilojoulesPerMole,
          sampleCount: 24,
        }),
        ...O({
          startX: 5,
          endX: 8,
          startEnergy: e.transitionStateEnergyKilojoulesPerMole,
          endEnergy: e.productEnergyKilojoulesPerMole,
          sampleCount: 24,
        }),
        { x: 9, y: e.productEnergyKilojoulesPerMole },
      ]));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, se, ce;
function le() {
  return (le = e(() => {
    (o(),
      n(),
      s(),
      re(),
      m(),
      d(),
      h(),
      ie(),
      A(),
      (j = i()),
      (M = { xMin: 0, xMax: 10, yMin: -80, yMax: 175 }),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-accent)`),
      (F = `var(--learning-block-color-secondary)`),
      (I = 1.35),
      (L = 5),
      (R = 8.65),
      (z = 4.1),
      (B = 9.25),
      (V = 0.12),
      (H = { maxFractionDigits: 15 }),
      (U = { baseMin: v.min, baseMax: v.max, step: v.step }),
      (W = { baseMin: y.min, baseMax: y.max, step: y.step }),
      (G = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (K = (e, t) => {
        let n = Object.is(t, -0) ? 0 : t;
        return n > 0 ? `+${G(e, n)}` : G(e, n);
      }),
      (q = (e) => e.toString()),
      (J = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 20,
          useGrouping: !1,
        })),
      (Y = (e) =>
        e.relativeRateBand === `faster`
          ? (0, j.jsx)(t, {
              id: `learningBlock.reactionThermodynamics.fasterRateSummary`,
              defaultMessage: `At unchanged conditions, this lower barrier lets more collisions reach the transition state, so the reaction is relatively faster.`,
            })
          : e.relativeRateBand === `slower`
            ? (0, j.jsx)(t, {
                id: `learningBlock.reactionThermodynamics.slowerRateSummary`,
                defaultMessage: `At unchanged conditions, this higher barrier lets fewer collisions reach the transition state, so the reaction is relatively slower.`,
              })
            : (0, j.jsx)(t, {
                id: `learningBlock.reactionThermodynamics.intermediateRateSummary`,
                defaultMessage: `At unchanged conditions, this middle-range barrier lets some collisions reach the transition state, giving an intermediate relative rate.`,
              })),
      (X = (e, n) => {
        let r = K(e, n.enthalpyChangeKilojoulesPerMole);
        return n.enthalpyClassification === `exothermic`
          ? (0, j.jsx)(t, {
              id: `learningBlock.reactionThermodynamics.exothermicSummary`,
              defaultMessage: `ΔH = {value} kJ/mol puts products below reactants, so the reaction is exothermic at constant pressure.`,
              values: { value: r },
            })
          : n.enthalpyClassification === `endothermic`
            ? (0, j.jsx)(t, {
                id: `learningBlock.reactionThermodynamics.endothermicSummary`,
                defaultMessage: `ΔH = {value} kJ/mol puts products above reactants, so the reaction is endothermic at constant pressure.`,
                values: { value: r },
              })
            : (0, j.jsx)(t, {
                id: `learningBlock.reactionThermodynamics.thermoneutralSummary`,
                defaultMessage: `ΔH = 0 kJ/mol keeps products level with reactants, so the reaction is thermoneutral at constant pressure.`,
              });
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = E(e);
        return (0, j.jsx)(u, {
          children: (0, j.jsx)(c, {
            children: (0, j.jsxs)(j.Fragment, {
              children: [Y(n), ` `, X(t, n)],
            }),
          }),
        });
      }),
      (Q = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = S(e),
          c = p(o),
          u = (e) => {
            i(
              (t) => S({ ...t, ...e }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          },
          d = g({
            allowed: v,
            control: U,
            onChange: (e) => u({ activationEnergyKilojoulesPerMole: e }),
            options: H,
            value: s.activationEnergyKilojoulesPerMole,
            valuesVersion: n,
          }),
          f = g({
            allowed: y,
            control: W,
            onChange: (e) => u({ enthalpyChangeKilojoulesPerMole: e }),
            options: H,
            value: s.enthalpyChangeKilojoulesPerMole,
            valuesVersion: n,
          }),
          m = J(o, d.safeValue),
          h = J(o, f.safeValue);
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.reactionThermodynamics.controlsDescription`,
            defaultMessage: `Adjust forward activation energy or reaction enthalpy. Activation energy moves only the transition-state peak; reaction enthalpy moves only the product level. Rate comparisons assume temperature, collision orientation, concentration, and other conditions remain unchanged.`,
          }),
          children: (0, j.jsx)(ee, {
            inputs: [
              {
                ...d.inputSelectorProps,
                variable: `E_a`,
                variableFormat: `katex`,
                unit: `kJ/mol`,
                ...c,
                displayValue: d.safeValue,
                formatValueForInput: q,
                ariaLabel: o.formatMessage({
                  id: `learningBlock.reactionThermodynamics.activationEnergyInputLabel`,
                  defaultMessage: `Forward activation energy`,
                }),
                ariaValueText: o.formatMessage(
                  {
                    id: `learningBlock.reactionThermodynamics.activationEnergyInputValue`,
                    defaultMessage: `{valueCount, plural, one {{value} kilojoule per mole} other {{value} kilojoules per mole}}`,
                  },
                  { valueCount: d.safeValue, value: m },
                ),
              },
              {
                ...f.inputSelectorProps,
                variable: `\\Delta H`,
                variableFormat: `katex`,
                unit: `kJ/mol`,
                ...c,
                displayValue: f.safeValue,
                formatValueForInput: q,
                ariaLabel: o.formatMessage({
                  id: `learningBlock.reactionThermodynamics.enthalpyChangeInputLabel`,
                  defaultMessage: `Reaction enthalpy change`,
                }),
                ariaValueText: o.formatMessage(
                  {
                    id: `learningBlock.reactionThermodynamics.enthalpyChangeInputValue`,
                    defaultMessage: `{valueCount, plural, one {{value} kilojoule per mole} other {{value} kilojoules per mole}}`,
                  },
                  { valueCount: f.safeValue, value: h },
                ),
              },
            ],
          }),
        });
      }),
      ($ = ({ analysis: e, intl: t, thumbnail: n }) => {
        let r = e.reactantEnergyKilojoulesPerMole,
          i = e.transitionStateEnergyKilojoulesPerMole,
          a = e.productEnergyKilojoulesPerMole,
          o = t.formatMessage(
            {
              id: `learningBlock.reactionThermodynamics.activationMeasureLabel`,
              defaultMessage: `Barrier {value} kJ/mol`,
            },
            { value: G(t, e.activationEnergyKilojoulesPerMole) },
          ),
          s = t.formatMessage(
            {
              id: `learningBlock.reactionThermodynamics.enthalpyMeasureLabel`,
              defaultMessage: `ΔH {value} kJ/mol`,
            },
            { value: K(t, e.enthalpyChangeKilojoulesPerMole) },
          ),
          c = (e, t, r) => ({
            from: { x: e - V, y: t },
            to: { x: e + V, y: t },
            stroke: r,
            strokeWidth: n ? 1.8 : 1.5,
          });
        return [
          {
            from: { x: 2, y: r },
            to: { x: z, y: r },
            kind: `guide`,
            stroke: P,
            opacity: 0.5,
          },
          {
            from: { x: z, y: i },
            to: { x: L, y: i },
            kind: `guide`,
            stroke: P,
            opacity: 0.5,
          },
          {
            from: { x: z, y: r },
            to: { x: z, y: i },
            kind: `measurement`,
            stroke: P,
            strokeWidth: n ? 2 : 1.8,
            label: n ? void 0 : o,
            labelStyle: `background_text`,
            labelPlacement: `left`,
            labelOffsetPx: 8,
          },
          c(z, r, P),
          c(z, i, P),
          {
            from: { x: 8, y: r },
            to: { x: B, y: r },
            kind: `guide`,
            stroke: F,
            opacity: 0.5,
          },
          {
            from: { x: 8, y: a },
            to: { x: B, y: a },
            kind: `guide`,
            stroke: F,
            opacity: 0.5,
          },
          {
            from: { x: B, y: r },
            to: { x: B, y: a },
            kind: `measurement`,
            stroke: F,
            strokeWidth: n ? 2 : 1.8,
            label: n ? void 0 : s,
            labelStyle: `background_text`,
            labelPlacement: `left`,
            labelOffsetPx: 8,
          },
          c(B, r, F),
          c(B, a, F),
        ];
      }),
      (se = ({ activeCount: e }) => {
        let t = r(),
          n = t.formatMessage({
            id: `learningBlock.reactionThermodynamics.collisionShareLabel`,
            defaultMessage: `Collisions reaching the transition state`,
          }),
          i = t.formatMessage(
            {
              id: `learningBlock.reactionThermodynamics.collisionShareDescription`,
              defaultMessage: `Qualitative comparison: {activeCount} of {sampleSize} collision symbols reach the transition state at the current barrier, with other reaction conditions unchanged.`,
            },
            { activeCount: e, sampleSize: 8 },
          );
        return (0, j.jsxs)(`div`, {
          className: `text-token-text-secondary grid min-h-10 grid-cols-[minmax(0,1fr)_auto] items-center gap-3`,
          role: `img`,
          "aria-label": i,
          children: [
            (0, j.jsx)(`span`, {
              className: `text-xs font-semibold`,
              children: n,
            }),
            (0, j.jsx)(`span`, {
              className: `flex gap-1.5`,
              "aria-hidden": `true`,
              children: Array.from({ length: 8 }, (t, n) => {
                let r = n < e;
                return (0, j.jsx)(
                  `span`,
                  {
                    className: `h-2 w-2 rounded-full`,
                    style: {
                      backgroundColor: r
                        ? `var(--learning-block-accent)`
                        : `var(--text-tertiary)`,
                      opacity: r ? 1 : 0.2,
                    },
                  },
                  n,
                );
              }),
            }),
          ],
        });
      }),
      (ce = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = E(e),
          a = t === `thumbnail`,
          o = k(i),
          s = n.formatMessage({
            id: `learningBlock.reactionThermodynamics.transitionStateLabel`,
            defaultMessage: `Transition state`,
          }),
          c = [
            {
              id: `reaction-energy-path`,
              kind: `polyline`,
              points: o,
              stroke: N,
              strokeWidth: a ? 2.5 : 2.2,
              opacity: 0.95,
            },
          ],
          l = [
            {
              x: L,
              y: i.transitionStateEnergyKilojoulesPerMole,
              label: a ? void 0 : s,
              labelPosition: `above`,
              labelStyle: `background_text`,
              appearance: {
                fill: P,
                stroke: `var(--bg-primary)`,
                strokeWidth: a ? 1 : 1.5,
                radius: a ? 3 : 4,
              },
            },
            {
              x: I,
              y: i.reactantEnergyKilojoulesPerMole,
              label: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.reactionThermodynamics.reactantsLabel`,
                    defaultMessage: `Reactants`,
                  }),
              labelPosition: `right`,
              labelStyle: `background_text`,
              appearance: {
                fill: N,
                stroke: `var(--bg-primary)`,
                strokeWidth: a ? 1 : 1.5,
                radius: a ? 2.8 : 3.8,
              },
            },
            {
              x: R,
              y: i.productEnergyKilojoulesPerMole,
              label: a
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.reactionThermodynamics.productsLabel`,
                    defaultMessage: `Products`,
                  }),
              labelPosition: `below`,
              labelStyle: `background_text`,
              labelPillColorOverride: {
                fill: F,
                stroke: `var(--bg-primary)`,
                text: `var(--text-inverted-static)`,
              },
              appearance: {
                fill: F,
                stroke: `var(--bg-primary)`,
                strokeWidth: a ? 1 : 1.5,
                radius: a ? 2.8 : 3.8,
              },
            },
          ],
          u =
            i.enthalpyChangeKilojoulesPerMole < 0
              ? n.formatMessage({
                  id: `learningBlock.reactionThermodynamics.productsBelowAria`,
                  defaultMessage: `below`,
                })
              : i.enthalpyChangeKilojoulesPerMole > 0
                ? n.formatMessage({
                    id: `learningBlock.reactionThermodynamics.productsAboveAria`,
                    defaultMessage: `above`,
                  })
                : n.formatMessage({
                    id: `learningBlock.reactionThermodynamics.productsLevelAria`,
                    defaultMessage: `level with`,
                  }),
          d =
            i.enthalpyClassification === `exothermic`
              ? n.formatMessage({
                  id: `learningBlock.reactionThermodynamics.exothermicAria`,
                  defaultMessage: `exothermic`,
                })
              : i.enthalpyClassification === `endothermic`
                ? n.formatMessage({
                    id: `learningBlock.reactionThermodynamics.endothermicAria`,
                    defaultMessage: `endothermic`,
                  })
                : n.formatMessage({
                    id: `learningBlock.reactionThermodynamics.thermoneutralAria`,
                    defaultMessage: `thermoneutral`,
                  }),
          p = n.formatMessage(
            {
              id: `learningBlock.reactionThermodynamics.visualizationDescription`,
              defaultMessage: `Reaction-energy profile over an abstract reaction-progress coordinate, not elapsed time. Relative energy rises from reactants to one transition state {activationEnergyCount, plural, one {{activationEnergy} kilojoule per mole} other {{activationEnergy} kilojoules per mole}} above them, then falls to products {enthalpyPosition} reactants. The enthalpy change is {enthalpyChangeCount, plural, one {{enthalpyChange} kilojoule per mole} other {{enthalpyChange} kilojoules per mole}}, classified as {classification}. Vertical positions are relative energy levels, not absolute energies.`,
            },
            {
              activationEnergyCount: f(i.activationEnergyKilojoulesPerMole, {
                maximumFractionDigits: 1,
              }),
              enthalpyChangeCount: f(i.enthalpyChangeKilojoulesPerMole, {
                maximumFractionDigits: 1,
              }),
              activationEnergy: G(n, i.activationEnergyKilojoulesPerMole),
              enthalpyPosition: u,
              enthalpyChange: K(n, i.enthalpyChangeKilojoulesPerMole),
              classification: d,
            },
          );
        return (0, j.jsxs)(`div`, {
          className: `text-token-text-primary w-full`,
          children: [
            (0, j.jsx)(`div`, {
              className: `w-full`,
              children: (0, j.jsx)(ne, {
                ...ae(t),
                viewport: {
                  mode: `bounds`,
                  bounds: M,
                  equalScale: !1,
                  paddingUnits: 0,
                  refreshOnDataChange: !1,
                },
                series: c,
                segments: $({ analysis: i, intl: n, thumbnail: a }),
                points: l,
                ariaLabel: p,
                showCoordinateTooltip: !1,
                xAxisLabel: a
                  ? void 0
                  : n.formatMessage({
                      id: `learningBlock.reactionThermodynamics.reactionProgressAxisLabel`,
                      defaultMessage: `Reaction progress`,
                    }),
                xAxisLabelPlacement: `frame`,
                yAxisLabel: a
                  ? void 0
                  : n.formatMessage({
                      id: `learningBlock.reactionThermodynamics.relativeEnergyAxisLabel`,
                      defaultMessage: `Relative energy`,
                    }),
                seriesStrokeWidthScale: a ? 1.25 : 1,
              }),
            }),
            a
              ? null
              : (0, j.jsx)(te, {
                  children: (0, j.jsx)(se, {
                    activeCount: i.sufficientlyEnergeticCollisionCount,
                  }),
                }),
          ],
        });
      }));
  }))();
}
le();
export {
  Z as ReactionThermodynamicsCaption,
  Q as ReactionThermodynamicsControls,
  ce as ReactionThermodynamicsVisualization,
};
//# sourceMappingURL=visualization-ee179bfde99f.js.map
