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
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as y,
  n as b,
  o as x,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as S, t as ee } from "./escape-latex-text-77b4ee5f398b.js";
import { n as te, r as ne } from "./tokenize-math-block-92dba400da42.js";
import { n as C, t as re } from "./null-throws-c7a886463bcb.js";
import { n as w, t as ie } from "./type-3ecced4722ba.js";
var T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (ie(),
      (T = { ...w.parameters.savingRatePercent, step: 1 }),
      (E = { ...w.parameters.depreciationRatePercent, step: 0.5 }),
      (D = { ...w.parameters.populationGrowthRatePercent, step: 0.5 }),
      (O = { ...w.parameters.technologyGrowthRatePercent, step: 0.5 }),
      (k = 0.35),
      (A = { xMin: 0, xMax: 24, yMin: 0, yMax: 3.6 }),
      T.defaultValue,
      E.defaultValue,
      D.defaultValue,
      O.defaultValue,
      (j = (e, t, n) => Math.min(Math.max(e, t), n)),
      (M = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return j(n, t.min, t.max);
      }),
      (N = (e) => ({
        savingRatePercent: M(e.savingRatePercent, T),
        depreciationRatePercent: M(e.depreciationRatePercent, E),
        populationGrowthRatePercent: M(e.populationGrowthRatePercent, D),
        technologyGrowthRatePercent: M(e.technologyGrowthRatePercent, O),
      })),
      (P = (e) => Math.max(e, 0) ** +k),
      (F = (e, t) => t * P(e)),
      (I = (e) => {
        let t = N(e),
          n = t.savingRatePercent / 100,
          r =
            t.depreciationRatePercent +
            t.populationGrowthRatePercent +
            t.technologyGrowthRatePercent,
          i = r / 100,
          a = (n / i) ** (1 / 0.65),
          o = P(a),
          s = F(a, n);
        return {
          ...t,
          savingRateDecimal: n,
          breakEvenRate: i,
          breakEvenRatePercent: r,
          steadyStateCapital: a,
          steadyStateOutput: o,
          steadyStateInvestment: s,
        };
      }));
  }))();
}
var R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, ae, oe, se, Q, $, ce, le, ue;
function de() {
  return (de = e(() => {
    (S(),
      s(),
      (R = i()),
      n(),
      b(),
      c(),
      h(),
      te(),
      f(),
      re(),
      _(),
      L(),
      (z = a()),
      (B = `var(--learning-block-color-secondary)`),
      (V = `var(--learning-block-color-primary)`),
      (H = `var(--text-primary)`),
      (U = `color-mix(in srgb, var(--learning-block-color-primary) 55%, transparent)`),
      (W = T),
      (G = E),
      (K = D),
      (q = O),
      (J = { baseMin: T.min, baseMax: T.max, step: T.step }),
      (Y = { baseMin: E.min, baseMax: E.max, step: E.step }),
      (X = { baseMin: D.min, baseMax: D.max, step: D.step }),
      (Z = { baseMin: O.min, baseMax: O.max, step: O.step }),
      (ae = C(ne(`y = x^a`))),
      (oe = C(ne(`y = s*x^a`))),
      (se = `⁦k*⁩`),
      (Q = {
        maximumFractionDigits: 1,
        minimumFractionDigits: 0,
        useGrouping: !1,
      }),
      ($ = (e, t) => m(e, t / 100, { ...Q, style: `percent` })),
      (ce = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = I(e);
        return (0, z.jsx)(d, {
          children: (0, z.jsx)(l, {
            content: `s=${ee($(t, n.savingRatePercent))},\\; \\delta+n+g=${ee($(t, n.breakEvenRatePercent))},\\; k^*=${m(t, n.steadyStateCapital, Q)}`,
            format: `katex`,
          }),
        });
      }),
      (le = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = N(e),
          c = (e, t) => {
            (0, R.startTransition)(() => {
              i({ ...s, [e]: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
            });
          },
          { inputSelectorProps: l } = y({
            allowed: W,
            control: J,
            onChange: (e) => c(`savingRatePercent`, e),
            value: s.savingRatePercent,
            valuesVersion: n,
          }),
          { inputSelectorProps: d } = y({
            allowed: G,
            control: Y,
            onChange: (e) => c(`depreciationRatePercent`, e),
            value: s.depreciationRatePercent,
            valuesVersion: n,
          }),
          { inputSelectorProps: f } = y({
            allowed: K,
            control: X,
            onChange: (e) => c(`populationGrowthRatePercent`, e),
            value: s.populationGrowthRatePercent,
            valuesVersion: n,
          }),
          { inputSelectorProps: m } = y({
            allowed: q,
            control: Z,
            onChange: (e) => c(`technologyGrowthRatePercent`, e),
            value: s.technologyGrowthRatePercent,
            valuesVersion: n,
          }),
          h = a.formatMessage({
            id: `learningBlock.solowSteadyState.savingRateLabel`,
            defaultMessage: `Saving rate`,
          }),
          _ = a.formatMessage({
            id: `learningBlock.solowSteadyState.depreciationRateLabel`,
            defaultMessage: `Depreciation rate`,
          }),
          v = a.formatMessage({
            id: `learningBlock.solowSteadyState.populationGrowthLabel`,
            defaultMessage: `Population growth rate`,
          }),
          b = a.formatMessage({
            id: `learningBlock.solowSteadyState.technologyGrowthLabel`,
            defaultMessage: `Technology growth rate`,
          }),
          x = p(a);
        return (0, z.jsx)(u, {
          screenReaderContent: (0, z.jsx)(t, {
            id: `learningBlock.solowSteadyState.controlsDescription`,
            defaultMessage: `Adjust the saving, depreciation, population growth, and technology growth rates to move the curves and steady state.`,
          }),
          children: (0, z.jsx)(`div`, {
            className: `pt-4 pb-1 sm:py-4`,
            children: (0, z.jsx)(g, {
              inputs: [
                {
                  variable: `s`,
                  variableFormat: `katex`,
                  ariaLabel: h,
                  unit: `%`,
                  ...l,
                  ...x,
                },
                {
                  variable: `\\delta`,
                  variableFormat: `katex`,
                  ariaLabel: _,
                  unit: `%/yr`,
                  ...d,
                  ...x,
                },
                {
                  variable: `n`,
                  variableFormat: `katex`,
                  ariaLabel: v,
                  unit: `%/yr`,
                  ...f,
                  ...x,
                },
                {
                  variable: `g`,
                  variableFormat: `katex`,
                  ariaLabel: b,
                  unit: `%/yr`,
                  ...m,
                  ...x,
                },
              ],
            }),
          }),
        });
      }),
      (ue = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, R.useDeferredValue)(e),
          { safeValue: a } = x({
            allowed: W,
            control: J,
            value: i.savingRatePercent,
          }),
          { safeValue: o } = x({
            allowed: G,
            control: Y,
            value: i.depreciationRatePercent,
          }),
          { safeValue: s } = x({
            allowed: K,
            control: X,
            value: i.populationGrowthRatePercent,
          }),
          { safeValue: c } = x({
            allowed: q,
            control: Z,
            value: i.technologyGrowthRatePercent,
          }),
          l = I({
            savingRatePercent: a,
            depreciationRatePercent: o,
            populationGrowthRatePercent: s,
            technologyGrowthRatePercent: c,
          }),
          u = t === `thumbnail`,
          d = n.formatMessage({
            id: `learningBlock.solowSteadyState.productionCurveLabel`,
            defaultMessage: `Output`,
          }),
          f = n.formatMessage({
            id: `learningBlock.solowSteadyState.investmentCurveLabel`,
            defaultMessage: `Investment`,
          }),
          p = n.formatMessage({
            id: `learningBlock.solowSteadyState.breakEvenCurveLabel`,
            defaultMessage: `Break-even`,
          }),
          h = n.formatMessage({
            id: `learningBlock.solowSteadyState.capitalAxisLabel`,
            defaultMessage: `Capital per effective worker, k`,
          }),
          g = n.formatMessage({
            id: `learningBlock.solowSteadyState.outputInvestmentAxisLabel`,
            defaultMessage: `Output and investment`,
          }),
          _ = Math.min(A.xMax, A.yMax / l.breakEvenRate),
          y = [
            {
              x: l.steadyStateCapital,
              y: l.steadyStateInvestment,
              appearance: { fill: V },
            },
          ],
          b = [
            {
              from: { x: l.steadyStateCapital, y: 0 },
              to: { x: l.steadyStateCapital, y: l.steadyStateInvestment },
              kind: `guide`,
              stroke: U,
            },
            ...(u
              ? []
              : [
                  {
                    from: { x: l.steadyStateCapital, y: 0 },
                    to: { x: l.steadyStateCapital, y: A.yMax * 0.025 },
                    stroke: V,
                    label: se,
                    labelPlacement:
                      l.steadyStateCapital / A.xMax < 0.15 ? `above` : `right`,
                    labelOffsetPx: 6,
                  },
                ]),
          ],
          S = n.formatMessage(
            {
              id: `learningBlock.solowSteadyState.visualizationDescription`,
              defaultMessage: `Solow growth model per effective worker. Investment from saving equals break-even investment at steady-state capital k star {capital}; the current rates are saving {saving}, depreciation {depreciation}, population growth {population}, and technology growth {technology}.`,
            },
            {
              saving: $(n, l.savingRatePercent),
              depreciation: $(n, l.depreciationRatePercent),
              population: $(n, l.populationGrowthRatePercent),
              technology: $(n, l.technologyGrowthRatePercent),
              capital: m(n, l.steadyStateCapital, Q),
            },
          );
        return (0, z.jsx)(v, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: A,
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `production`,
              kind: `sampled-function`,
              rpn: ae,
              constants: { a: k },
              label: d,
              stroke: B,
            },
            {
              id: `investment`,
              kind: `sampled-function`,
              rpn: oe,
              constants: { a: k, s: l.savingRateDecimal },
              label: f,
              stroke: V,
            },
            {
              id: `break-even`,
              kind: `line-segment`,
              from: { x: 0, y: 0 },
              to: { x: _, y: l.breakEvenRate * _ },
              label: p,
              stroke: H,
              variant: `baseline`,
            },
          ],
          points: y,
          segments: b,
          legend: !0,
          ariaLabel: S,
          showCoordinateTooltip: !1,
          formatCoordinateValue: (e) => m(n, e, Q),
          xAxisLabel: h,
          yAxisLabel: g,
        });
      }));
  }))();
}
de();
export {
  ce as SolowSteadyStateCaption,
  le as SolowSteadyStateControls,
  ue as SolowSteadyStateVisualization,
};
//# sourceMappingURL=visualization-8a2d4a8e3d82.js.map
