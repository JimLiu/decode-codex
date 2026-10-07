import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as v, t as y } from "./type-a513a18b2ee6.js";
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (y(),
      (b = {
        defaultValue: v.parameters.gini_coefficient.defaultValue,
        min: v.parameters.gini_coefficient.min,
        max: v.parameters.gini_coefficient.max,
        step: 0.01,
      }),
      (x = {
        defaultValue: v.parameters.population_share.defaultValue,
        min: v.parameters.population_share.min,
        max: v.parameters.population_share.max,
        step: 5,
      }),
      (S = (e, t, n, r) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(n, Math.max(t, e))
          : r),
      (C = (e) => ({
        gini_coefficient: S(e.gini_coefficient, b.min, b.max, b.defaultValue),
        population_share: S(e.population_share, x.min, x.max, x.defaultValue),
      })),
      (w = (e, t) => (t === 1 ? e : 100 * (e / 100) ** t)),
      (T = (e) => {
        let { gini_coefficient: t, population_share: n } = C(e),
          r =
            t === 0
              ? `perfectly_equal`
              : t < 0.2
                ? `more_equal`
                : t > 0.45
                  ? `more_unequal`
                  : `moderate`,
          i = (1 + t) / (1 - t),
          a = w(n, i),
          o = Array.from({ length: 21 }, (e, t) => {
            let n = t * 5;
            return { x: n, y: w(n, i) };
          });
        return {
          distribution: r,
          giniCoefficient: t,
          populationShare: n,
          incomeShare: a,
          exponent: i,
          curvePoints: o,
          inequalityAreaPoints: [
            { x: 0, y: 0 },
            { x: 100, y: 100 },
            ...o.slice().reverse(),
          ],
          inequalityGap: n - a,
        };
      }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      g(),
      E(),
      (D = a()),
      (O = `color-mix(in srgb, var(--text-secondary) 78%, transparent)`),
      (k = `color-mix(in srgb, var(--learning-block-color-primary) 92%, var(--text-primary))`),
      (A = k),
      (j = `var(--learning-block-color-primary)`),
      (M = t({
        perfectlyEqualOption: {
          id: `learningBlock.lorenzCurve.option.perfectlyEqual`,
          defaultMessage: `Perfectly equal`,
        },
        moreEqualOption: {
          id: `learningBlock.lorenzCurve.option.moreEqual`,
          defaultMessage: `More equal`,
        },
        moderateOption: {
          id: `learningBlock.lorenzCurve.option.moderate`,
          defaultMessage: `Moderate`,
        },
        moreUnequalOption: {
          id: `learningBlock.lorenzCurve.option.moreUnequal`,
          defaultMessage: `More unequal`,
        },
        equalityLine: {
          id: `learningBlock.lorenzCurve.legend.equalityLine`,
          defaultMessage: `Equality`,
        },
        inequalityArea: {
          id: `learningBlock.lorenzCurve.legend.inequalityArea`,
          defaultMessage: `Inequality`,
        },
        populationShareControl: {
          id: `learningBlock.lorenzCurve.control.populationShare`,
          defaultMessage: `Bottom population`,
        },
        populationShareAriaLabel: {
          id: `learningBlock.lorenzCurve.control.populationShareAriaLabel`,
          defaultMessage: `Bottom percentage of the population`,
        },
        perfectEqualityVisualization: {
          id: `learningBlock.lorenzCurve.visualizationAria.perfectEquality`,
          defaultMessage: `Lorenz curve diagram for a perfectly equal income distribution. The bottom {population}% of the population receives {income}% of total income. The Lorenz curve coincides with the line of perfect equality, so there is no inequality area.`,
        },
      })),
      (N = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })),
      (P = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: t > 0 && t < 0.1 ? 3 : 1 })),
      (F = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (I = ({ values: e }) => {
        let t = i(),
          r = T(e);
        return (0, D.jsx)(d, {
          children: (0, D.jsx)(l, {
            children: (0, D.jsx)(n, {
              id: `learningBlock.lorenzCurve.caption.selectedPopulation`,
              defaultMessage: `Gini {gini}: the bottom {population}% receives {income}% of income`,
              values: {
                gini: N(t, r.giniCoefficient),
                population: F(t, r.populationShare),
                income: P(t, r.incomeShare),
              },
            }),
          }),
        });
      }),
      (L = ({ values: e, setValues: t }) => {
        let r = i(),
          a = C(e),
          s = p(r);
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(n, {
            id: `learningBlock.lorenzCurve.controlsDescription.selectedPopulation`,
            defaultMessage: `Adjust the Gini coefficient and select a bottom percentage of the population. The Lorenz curve, shaded inequality area, selected income-share point, and caption update while the equality line stays fixed.`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage({
                  id: `learningBlock.lorenzCurve.control.distribution`,
                  defaultMessage: `Gini coefficient`,
                }),
                variableFormat: `text`,
                min: b.min,
                max: b.max,
                step: b.step,
                value: a.gini_coefficient,
                ...s,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.lorenzCurve.control.ariaLabel`,
                  defaultMessage: `Income inequality Gini coefficient`,
                }),
                onChange: (e) => {
                  t(
                    C({ ...a, gini_coefficient: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: r.formatMessage(M.populationShareControl),
                variableFormat: `text`,
                unit: `%`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.population_share,
                ...s,
                ariaLabel: r.formatMessage(M.populationShareAriaLabel),
                onChange: (e) => {
                  t(
                    C({ ...a, population_share: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = T(e),
          a = n.formatMessage(M.equalityLine),
          o = n.formatMessage({
            id: `learningBlock.lorenzCurve.label.lorenzCurve`,
            defaultMessage: `Lorenz curve`,
          }),
          s = {
            distribution: n.formatMessage(
              r.distribution === `perfectly_equal`
                ? M.perfectlyEqualOption
                : r.distribution === `more_equal`
                  ? M.moreEqualOption
                  : r.distribution === `more_unequal`
                    ? M.moreUnequalOption
                    : M.moderateOption,
            ),
            population: F(n, r.populationShare),
            income: P(n, r.incomeShare),
          },
          c =
            r.distribution === `perfectly_equal`
              ? n.formatMessage(M.perfectEqualityVisualization, s)
              : n.formatMessage(
                  {
                    id: `learningBlock.lorenzCurve.visualizationAria.selectedPopulation`,
                    defaultMessage: `Lorenz curve diagram for a {distribution} income distribution. The bottom {population}% of the population receives {income}% of total income. The bowed Lorenz curve lies below the fixed line of perfect equality, with the inequality area shaded between them.`,
                  },
                  s,
                );
        return (0, D.jsx)(_, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          polygons: [
            { kind: `highlight`, points: r.inequalityAreaPoints, fill: A },
          ],
          series: [
            {
              id: `perfect-equality`,
              kind: `line-segment`,
              variant: `baseline`,
              from: { x: 0, y: 0 },
              to: { x: 100, y: 100 },
              label: a,
              stroke: O,
            },
            {
              id: `lorenz-curve`,
              kind: `polyline`,
              points: r.curvePoints,
              label: o,
              stroke: k,
            },
          ],
          segments: [
            {
              from: { x: r.populationShare, y: 0 },
              to: { x: r.populationShare, y: r.incomeShare },
              kind: `guide`,
              stroke: j,
            },
            {
              from: { x: 0, y: r.incomeShare },
              to: { x: r.populationShare, y: r.incomeShare },
              kind: `guide`,
              stroke: j,
            },
          ],
          points: [
            { x: r.populationShare, y: r.incomeShare, appearance: { fill: k } },
          ],
          legend: [
            { label: a, variant: `baseline`, stroke: O },
            { label: o, stroke: k },
            {
              kind: `area`,
              label: n.formatMessage(M.inequalityArea),
              stroke: k,
              fill: A,
              active: r.distribution !== `perfectly_equal`,
            },
          ],
          ariaLabel: c,
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.lorenzCurve.axis.population`,
            defaultMessage: `Population (%)`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.lorenzCurve.axis.income`,
            defaultMessage: `Income (%)`,
          }),
        });
      }));
  }))();
}
z();
export {
  I as LorenzCurveCaption,
  L as LorenzCurveControls,
  R as LorenzCurveVisualization,
};
//# sourceMappingURL=visualization-62b9093683f7.js.map
