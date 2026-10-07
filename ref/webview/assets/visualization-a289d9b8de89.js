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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
} from "./model-45fb684d19d6.js";
var T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      v(),
      b(),
      (T = a()),
      (E = t({
        constant: {
          id: `learningBlock.heteroskedasticity.constantOption`,
          defaultMessage: `Constant`,
        },
        increasing: {
          id: `learningBlock.heteroskedasticity.increasingOption`,
          defaultMessage: `Increasing`,
        },
        decreasing: {
          id: `learningBlock.heteroskedasticity.decreasingOption`,
          defaultMessage: `Decreasing`,
        },
        bulge: {
          id: `learningBlock.heteroskedasticity.bulgeOption`,
          defaultMessage: `Middle-heavy`,
        },
        patternLabel: {
          id: `learningBlock.heteroskedasticity.patternLabel`,
          defaultMessage: `Spread`,
        },
        patternAriaLabel: {
          id: `learningBlock.heteroskedasticity.patternAriaLabel`,
          defaultMessage: `Choose a residual-spread pattern`,
        },
        fittedValues: {
          id: `learningBlock.heteroskedasticity.fittedValuesAxis`,
          defaultMessage: `Fitted value`,
        },
        residual: {
          id: `learningBlock.heteroskedasticity.residualAxis`,
          defaultMessage: `Residual`,
        },
        zeroResidual: {
          id: `learningBlock.heteroskedasticity.zeroResidualGuide`,
          defaultMessage: `0 residual`,
        },
        constantCaption: {
          id: `learningBlock.heteroskedasticity.constantCaption`,
          defaultMessage: `Homoskedastic: residual spread and uncertainty stay similar across fitted values`,
        },
        increasingCaption: {
          id: `learningBlock.heteroskedasticity.increasingCaption`,
          defaultMessage: `Heteroskedastic: uncertainty rises right; coefficients unbiased, standard errors may mislead`,
        },
        decreasingCaption: {
          id: `learningBlock.heteroskedasticity.decreasingCaption`,
          defaultMessage: `Heteroskedastic: uncertainty rises left; coefficients unbiased, standard errors may mislead`,
        },
        bulgeCaption: {
          id: `learningBlock.heteroskedasticity.bulgeCaption`,
          defaultMessage: `Heteroskedastic: uncertainty peaks centrally; coefficients unbiased, standard errors may mislead`,
        },
        constantAria: {
          id: `learningBlock.heteroskedasticity.constantVisualizationAria`,
          defaultMessage: `Residual-versus-fitted scatterplot. Points form a band of similar vertical spread around the zero-residual line across the full fitted-value range.`,
        },
        increasingAria: {
          id: `learningBlock.heteroskedasticity.increasingVisualizationAria`,
          defaultMessage: `Residual-versus-fitted scatterplot. Points remain centered on zero while their vertical spread widens from left to right, showing greater uncertainty at larger fitted values.`,
        },
        decreasingAria: {
          id: `learningBlock.heteroskedasticity.decreasingVisualizationAria`,
          defaultMessage: `Residual-versus-fitted scatterplot. Points remain centered on zero while their vertical spread narrows from left to right, showing greater uncertainty at smaller fitted values.`,
        },
        bulgeAria: {
          id: `learningBlock.heteroskedasticity.bulgeVisualizationAria`,
          defaultMessage: `Residual-versus-fitted scatterplot. Points remain centered on zero while their vertical spread is greatest in the middle, showing greater uncertainty there.`,
        },
      })),
      (D = {
        constant: E.constant,
        increasing: E.increasing,
        decreasing: E.decreasing,
        bulge: E.bulge,
      }),
      (O = {
        constant: E.constantCaption,
        increasing: E.increasingCaption,
        decreasing: E.decreasingCaption,
        bulge: E.bulgeCaption,
      }),
      (k = {
        constant: E.constantAria,
        increasing: E.increasingAria,
        decreasing: E.decreasingAria,
        bulge: E.bulgeAria,
      }),
      (A = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          s = S.indexOf(a.initial_variance_pattern),
          c = p(S.map((e, t) => ({ value: t, label: r.formatMessage(D[e]) })));
        return (0, T.jsx)(u, {
          screenReaderContent: (0, T.jsx)(n, {
            id: `learningBlock.heteroskedasticity.controlsDescription`,
            defaultMessage: `Choose constant, increasing, decreasing, or middle-heavy residual spread. The plot keeps its zero-residual center and scale fixed so changes in conditional variance are comparable.`,
          }),
          children: (0, T.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: S.length - 1,
                step: 1,
                value: s,
                variable: r.formatMessage(E.patternLabel),
                variableFormat: `text`,
                ariaLabel: r.formatMessage(E.patternAriaLabel),
                options: c,
                onChange: (e) =>
                  t(
                    { ...a, initial_variance_pattern: S[e] ?? S[0] },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = i(),
          { initial_variance_pattern: n } = C(e);
        return (0, T.jsx)(d, {
          reserveLines: 2,
          children: (0, T.jsx)(l, { content: t.formatMessage(O[n]) }),
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          { initial_variance_pattern: r } = C(e),
          a = t === `thumbnail`,
          o = a ? x(r) : w(r);
        return (0, T.jsx)(_, {
          ...y(t),
          wideLayoutWidth: a ? void 0 : `44rem`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10.5, yMin: -3.4, yMax: 3.4 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `zero-residual-guide`,
              kind: `line-segment`,
              from: { x: 0, y: 0 },
              to: { x: 10.5, y: 0 },
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: a ? 3.5 : 2,
              strokeDasharray: a ? `3 2` : `5 4`,
            },
            {
              id: `residual-points`,
              kind: `point-collection`,
              points: o,
              fill: `var(--learning-block-color-primary)`,
              stroke: `var(--bg-primary)`,
              strokeWidth: a ? 1.4 : 1.2,
              radius: a ? 8 : 3.4,
            },
          ],
          xAxisLabel: n.formatMessage(E.fittedValues),
          xAxisLabelFormat: `text`,
          xAxisLabelPlacement: `frame`,
          yAxisLabel: n.formatMessage(E.residual),
          yAxisLabelFormat: `text`,
          showCoordinateTooltip: !1,
          annotations: a
            ? []
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: 0,
                  line: `none`,
                  anchor: `left`,
                  offsetPx: -12,
                  label: n.formatMessage(E.zeroResidual),
                  labelStyle: `background_text`,
                },
              ],
          ariaLabel: n.formatMessage(k[r]),
        });
      }));
  }))();
}
N();
export {
  j as HeteroskedasticityCaption,
  A as HeteroskedasticityControls,
  M as HeteroskedasticityVisualization,
};
//# sourceMappingURL=visualization-a289d9b8de89.js.map
