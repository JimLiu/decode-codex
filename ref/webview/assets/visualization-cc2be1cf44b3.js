import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c, t as l } from "./control-panel-8a714d48e044.js";
import { n as u, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { i as f, o as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { i as b, n as x, r as S, t as C } from "./model-c5cda5a90fb9.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (f(),
      o(),
      n(),
      s(),
      m(),
      v(),
      u(),
      g(),
      S(),
      (w = i()),
      (T = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 280 },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (E = { start: 1.1, end: 3.8 }),
      (D = { start: 6.2, end: 8.9 }),
      (O = 5),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-accent)`),
      (M = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (N = (e, t) => {
        let n = Object.is(t, -0) ? 0 : t,
          r = M(e, Math.abs(n));
        return n < 0 ? `−${r}` : n > 0 ? `+${r}` : r;
      }),
      (P = (e, t) => {
        switch (t.classification) {
          case `exothermic`:
            return e.formatMessage({
              id: `learningBlock.enthalpy.exothermicLabel`,
              defaultMessage: `Exothermic example`,
            });
          case `endothermic`:
            return e.formatMessage({
              id: `learningBlock.enthalpy.endothermicLabel`,
              defaultMessage: `Endothermic example`,
            });
          case `thermoneutral`:
            return e.formatMessage({
              id: `learningBlock.enthalpy.thermoneutralLabel`,
              defaultMessage: `Zero-change example`,
            });
        }
      }),
      (F = (e, t) => {
        switch (t.heatFlowDirection) {
          case `to-surroundings`:
            return e.formatMessage({
              id: `learningBlock.enthalpy.heatOutLabel`,
              defaultMessage: `Heat out`,
            });
          case `into-reaction-system`:
            return e.formatMessage({
              id: `learningBlock.enthalpy.heatInLabel`,
              defaultMessage: `Heat in`,
            });
          case `no-net-heat-flow`:
            return e.formatMessage({
              id: `learningBlock.enthalpy.noNetHeatLabel`,
              defaultMessage: `No net heat`,
            });
        }
      }),
      (I = (e) => [
        { x: E.start, y: e.reactantRelativeEnergyKilojoules },
        { x: E.end, y: e.reactantRelativeEnergyKilojoules },
        {
          x: 4.35,
          y:
            e.reactantRelativeEnergyKilojoules +
            (e.transitionStateRelativeEnergyKilojoules -
              e.reactantRelativeEnergyKilojoules) *
              0.74,
        },
        { x: O, y: e.transitionStateRelativeEnergyKilojoules },
        {
          x: 5.65,
          y:
            e.productRelativeEnergyKilojoules +
            (e.transitionStateRelativeEnergyKilojoules -
              e.productRelativeEnergyKilojoules) *
              0.66,
        },
        { x: D.start, y: e.productRelativeEnergyKilojoules },
        { x: D.end, y: e.productRelativeEnergyKilojoules },
      ]),
      (L = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = x(e),
          i = P(t, n),
          a = F(t, n),
          o = N(t, n.enthalpyChangeKilojoules);
        return (0, w.jsx)(l, {
          children: (0, w.jsxs)(`div`, {
            className: `mb-2 flex min-h-12 flex-col items-center justify-center gap-0.5 text-center`,
            "data-enthalpy-readout": `equation-panel`,
            children: [
              (0, w.jsx)(d, {
                className: `text-token-text-primary text-lg font-semibold`,
                latex: `\\Delta H=${o}\\,\\mathrm{kJ}`,
              }),
              (0, w.jsxs)(`span`, {
                className: `text-token-text-secondary text-xs font-semibold`,
                children: [i, ` · `, a],
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = b(e),
          s = i.formatMessage({
            id: `learningBlock.enthalpy.enthalpyChangeControlLabel`,
            defaultMessage: `Hypothetical reaction enthalpy change`,
          }),
          l = i.formatMessage(
            {
              id: `learningBlock.enthalpy.enthalpyChangeControlValue`,
              defaultMessage: `{enthalpyChangeCount, plural, one {{enthalpyChange} kilojoule} other {{enthalpyChange} kilojoules}}`,
            },
            {
              enthalpyChangeCount: p(o.enthalpyChangeKilojoules, {
                maximumFractionDigits: 2,
              }),
              enthalpyChange: N(i, o.enthalpyChangeKilojoules),
            },
          );
        return (0, w.jsx)(c, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.enthalpy.controlsDescription`,
            defaultMessage: `Each slider position selects a different hypothetical generic reaction at constant pressure; it does not change one fixed reaction. Compare how the signed enthalpy change moves the product energy level while the reactant level remains fixed and updates the net heat-flow direction.`,
          }),
          children: (0, w.jsx)(h, {
            inputs: [
              {
                variable: `\\Delta H`,
                variableFormat: `katex`,
                unit: `kJ`,
                min: C.min,
                max: C.max,
                step: C.step,
                value: o.enthalpyChangeKilojoules,
                displayValue: o.enthalpyChangeKilojoules,
                ariaLabel: s,
                ariaValueText: l,
                formatValueForInput: (e) => M(i, e),
                onChange: (e) =>
                  n(
                    b({ enthalpyChangeKilojoules: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (z = ({ analysis: e, ariaLabel: t }) => {
        let n = 48 - (e.enthalpyChangeKilojoules / C.max) * 28,
          r = Math.min(18, 26, n - 16);
        return (0, w.jsx)(`div`, {
          className: `text-token-text-primary h-full w-full`,
          "data-enthalpy-classification": e.classification,
          "data-heat-flow": e.heatFlowDirection,
          children: (0, w.jsxs)(`svg`, {
            viewBox: `0 0 360 88`,
            preserveAspectRatio: `xMidYMid meet`,
            className: `h-full w-full`,
            role: `img`,
            "aria-label": t,
            children: [
              (0, w.jsx)(_, {
                from: { x: 34, y: 48 },
                to: { x: 132, y: 48 },
                color: k,
                strokeWidth: 4,
              }),
              (0, w.jsx)(_, {
                from: { x: 228, y: n },
                to: { x: 326, y: n },
                color: A,
                strokeWidth: 4,
              }),
              (0, w.jsx)(_, {
                from: { x: 132, y: 48 },
                to: { x: 180, y: r },
                color: `var(--text-secondary)`,
                strokeWidth: 1.8,
              }),
              (0, w.jsx)(_, {
                from: { x: 180, y: r },
                to: { x: 228, y: n },
                variant: `roundedArrowAccent`,
                color: `var(--text-secondary)`,
                strokeWidth: 1.8,
              }),
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = x(e),
          a = t === `thumbnail`,
          o = P(n, i),
          s = n.formatMessage({
            id: `learningBlock.enthalpy.reactantsLabel`,
            defaultMessage: `Reactants`,
          }),
          c = n.formatMessage({
            id: `learningBlock.enthalpy.productsLabel`,
            defaultMessage: `Products`,
          }),
          l = n.formatMessage(
            {
              id: `learningBlock.enthalpy.profileAriaLabel`,
              defaultMessage: `{classification} reaction-energy profile. Reactants remain at a relative energy of {reactantEnergy} kilojoules. Products are at {productEnergyCount, plural, one {{productEnergy} kilojoule} other {{productEnergy} kilojoules}}, so products minus reactants is {enthalpyChangeCount, plural, one {{enthalpyChange} kilojoule} other {{enthalpyChange} kilojoules}}.`,
            },
            {
              productEnergyCount: p(i.productRelativeEnergyKilojoules, {
                maximumFractionDigits: 2,
              }),
              enthalpyChangeCount: p(i.enthalpyChangeKilojoules, {
                maximumFractionDigits: 2,
              }),
              classification: o,
              enthalpyChange: N(n, i.enthalpyChangeKilojoules),
              productEnergy: M(n, i.productRelativeEnergyKilojoules),
              reactantEnergy: M(n, i.reactantRelativeEnergyKilojoules),
            },
          );
        if (a) return (0, w.jsx)(z, { analysis: i, ariaLabel: l });
        let u = [
            {
              id: `enthalpy-reaction-profile`,
              kind: `polyline`,
              points: I(i),
              stroke: k,
              strokeWidth: 3.8,
            },
          ],
          d = [
            {
              from: { x: 4, y: i.reactantRelativeEnergyKilojoules },
              to: { x: 4, y: i.transitionStateRelativeEnergyKilojoules },
              endMarker: `arrow`,
              label: `E_a`,
              labelStyle: `background_text`,
              labelPlacement: `right`,
              stroke: j,
              strokeWidth: 2,
            },
          ],
          f = [
            {
              x: (E.start + E.end) / 2,
              y: i.reactantRelativeEnergyKilojoules,
              label: s,
              labelPosition: `below`,
              labelStyle: `background_text`,
              appearance: { radius: 0 },
            },
            {
              x: (D.start + D.end) / 2,
              y: i.productRelativeEnergyKilojoules,
              label: c,
              labelPosition: `below`,
              labelStyle: `background_text`,
              labelPillColorOverride: { fill: A },
              appearance: { radius: 0 },
            },
          ];
        return (0, w.jsxs)(`div`, {
          className: `text-token-text-primary flex w-full flex-col gap-1`,
          "data-enthalpy-classification": i.classification,
          "data-heat-flow": i.heatFlowDirection,
          children: [
            (0, w.jsx)(`div`, {
              className: `flex h-6 shrink-0 items-center justify-center text-xs font-semibold`,
              style: { color: j },
              children: o,
            }),
            (0, w.jsx)(y, {
              viewport: T,
              series: u,
              segments: d,
              points: f,
              presentationMode: t,
              ariaLabel: l,
              showCoordinateTooltip: !1,
              showAxisLabels: !0,
              formatCoordinateValue: () => ``,
              xAxisLabel: n.formatMessage({
                id: `learningBlock.enthalpy.reactionDirectionAxisLabel`,
                defaultMessage: `Reaction direction`,
              }),
              yAxisLabel: n.formatMessage({
                id: `learningBlock.enthalpy.relativeEnergyAxisLabel`,
                defaultMessage: `Relative energy`,
              }),
            }),
          ],
        });
      }));
  }))();
}
V();
export {
  L as EnthalpyCaption,
  R as EnthalpyControls,
  B as EnthalpyVisualization,
};
//# sourceMappingURL=visualization-cc2be1cf44b3.js.map
