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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { n as y, r as b } from "./tokenize-math-block-92dba400da42.js";
import { n as x, t as S } from "./null-throws-c7a886463bcb.js";
import { n as C, t as w } from "./type-8875ae84811a.js";
var T, E, D, O, k;
function A() {
  return (A = e(() => {
    (_(),
      (T = (e, t, n = 2, r = !1) =>
        e.formatNumber(t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          signDisplay: r ? `exceptZero` : `auto`,
          useGrouping: !1,
        })),
      (E = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 0 })),
      (D = (e, t) =>
        t > 0 && t < 0.005
          ? `<${E(e, 0.01)}`
          : t < 1 && t > 0.995
            ? `>${E(e, 0.99)}`
            : Math.round(t * 100) === 50 && t !== 0.5
              ? `${t < 0.5 ? `<` : `>`}${E(e, 0.5)}`
              : E(e, t)),
      (O = (e, t) => {
        let n = D(e, t);
        return n.startsWith(`<`)
          ? `\\lt ${v(n.slice(1))}`
          : n.startsWith(`>`)
            ? `\\gt ${v(n.slice(1))}`
            : `=${v(n)}`;
      }),
      (k = (e, t) => {
        let n = D(e, t);
        return n.startsWith(`<`) || n.startsWith(`>`) ? n : `= ${n}`;
      }));
  }))();
}
var j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (w(),
      ({ coefficient: j, intercept: M } = C.parameters),
      (N = {
        intercept: { min: M.min, max: M.max, defaultValue: M.defaultValue },
        coefficient: {
          min: j.min,
          max: j.max,
          defaultValue: j.defaultValue,
          step: 0.1,
        },
        predictor: { min: -4, max: 4, defaultValue: 0, step: 0.1 },
      }),
      (P = [
        { x: -3.8, y: 0 },
        { x: -3.2, y: 0 },
        { x: -2.7, y: 0 },
        { x: -2.3, y: 1 },
        { x: -1.8, y: 0 },
        { x: -1.35, y: 0 },
        { x: -1.05, y: 1 },
        { x: -0.7, y: 0 },
        { x: -0.4, y: 1 },
        { x: -0.1, y: 0 },
        { x: 0.2, y: 1 },
        { x: 0.5, y: 0 },
        { x: 0.85, y: 1 },
        { x: 1.2, y: 1 },
        { x: 1.55, y: 0 },
        { x: 1.95, y: 1 },
        { x: 2.4, y: 1 },
        { x: 2.9, y: 0 },
        { x: 3.4, y: 1 },
        { x: 3.85, y: 1 },
      ]),
      (F = (e, t, n) => Math.min(n, Math.max(t, e))),
      (I = (e, t) => (Number.isFinite(e) ? e : t)),
      (L = (e) => ({
        intercept: F(
          I(e.intercept, N.intercept.defaultValue),
          N.intercept.min,
          N.intercept.max,
        ),
        coefficient: F(
          I(e.coefficient, N.coefficient.defaultValue),
          N.coefficient.min,
          N.coefficient.max,
        ),
        predictor: F(
          I(e.predictor, N.predictor.defaultValue),
          N.predictor.min,
          N.predictor.max,
        ),
      })),
      (R = (e) =>
        e >= 0 ? 1 / (1 + Math.exp(-e)) : Math.exp(e) / (1 + Math.exp(e))),
      (z = (e) => {
        let t = L(e),
          n = t.intercept + t.coefficient * t.predictor,
          r = R(n),
          i = t.coefficient === 0 ? null : -t.intercept / t.coefficient,
          a =
            i !== null && i >= N.predictor.min && i <= N.predictor.max
              ? i
              : null,
          o =
            t.coefficient === 0
              ? t.intercept === 0
                ? `flat-at-threshold`
                : `flat-away-from-threshold`
              : a === null
                ? `outside`
                : `visible`;
        return {
          safeValues: t,
          score: n,
          probability: r,
          predictedClass: +(r >= 0.5),
          midpoint: i,
          visibleMidpoint: a,
          midpointState: o,
          direction:
            t.coefficient > 0
              ? `increasing`
              : t.coefficient < 0
                ? `decreasing`
                : `flat`,
        };
      }));
  }))();
}
var V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (o(),
      n(),
      s(),
      d(),
      _(),
      y(),
      S(),
      p(),
      h(),
      A(),
      B(),
      (V = i()),
      (H = x(b(`y = 1 / (1 + exp(-(a + b*x)))`))),
      (U = `var(--learning-block-color-primary)`),
      (W = `var(--learning-block-color-secondary)`),
      (G = `var(--learning-block-accent)`),
      (K = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (q = ({ values: e }) => {
        let t = r(),
          n = z(e),
          i =
            n.probability < 0.5
              ? `below`
              : n.probability > 0.5
                ? `above`
                : `at`;
        return (0, V.jsxs)(u, {
          children: [
            (0, V.jsx)(c, {
              format: `katex`,
              content: `z=${v(T(t, n.score, 2, !0))},\\quad P(Y=1\\mid x)${O(t, n.probability)}`,
            }),
            (0, V.jsx)(c, {
              children: t.formatMessage(
                {
                  id: `learningBlock.logisticRegression.caption`,
                  defaultMessage: `{relation, select, below {Below} at {At} above {Above} other {At}} the {threshold} threshold: class {predictedClass}`,
                },
                {
                  relation: i,
                  threshold: T(t, 0.5, 1),
                  predictedClass: n.predictedClass,
                },
              ),
            }),
          ],
        });
      }),
      (J = ({ values: e, setValues: n }) => {
        let i = r(),
          o = z(e),
          s = (e) =>
            n(
              (t) => L({ ...t, ...e }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, V.jsx)(l, {
          screenReaderContent: (0, V.jsx)(t, {
            id: `learningBlock.logisticRegression.controlsDescription`,
            defaultMessage: `Predictor and coefficient sliders update the selected probability, threshold-based class, and direction or steepness of the logistic curve.`,
          }),
          children: (0, V.jsx)(f, {
            inputs: [
              {
                variable: `x`,
                variableFormat: `katex`,
                ...N.predictor,
                value: o.safeValues.predictor,
                onChange: (e) => s({ predictor: e }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.logisticRegression.predictorAria`,
                  defaultMessage: `Continuous predictor value`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.logisticRegression.predictorAriaValue`,
                    defaultMessage: `x equals {predictor}; predicted probability {probability}; predicted class {predictedClass}`,
                  },
                  {
                    predictor: T(i, o.safeValues.predictor, 2),
                    probability: D(i, o.probability),
                    predictedClass: o.predictedClass,
                  },
                ),
              },
              {
                variable: `\\beta_1`,
                variableFormat: `katex`,
                ...N.coefficient,
                value: o.safeValues.coefficient,
                onChange: (e) => s({ coefficient: e }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.logisticRegression.coefficientAria`,
                  defaultMessage: `Predictor coefficient`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.logisticRegression.coefficientAriaValue`,
                    defaultMessage: `Coefficient {coefficient}; {direction, select, increasing {increasing} decreasing {decreasing} flat {flat} other {flat}} relationship`,
                  },
                  {
                    coefficient: T(i, o.safeValues.coefficient, 2, !0),
                    direction: o.direction,
                  },
                ),
              },
            ],
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = z(e),
          a = t === `thumbnail`,
          o = [
            {
              id: `binary-observations`,
              kind: `point-collection`,
              points: P,
              radius: a ? 4 : 3.7,
              fill: W,
              stroke: K,
              strokeWidth: a ? 1 : 1.3,
              opacity: 0.82,
            },
            {
              id: `logistic-curve`,
              kind: `sampled-function`,
              rpn: H,
              constants: {
                a: i.safeValues.intercept,
                b: i.safeValues.coefficient,
              },
              stroke: U,
              strokeWidth: a ? 2.7 : 3,
            },
            ...(i.visibleMidpoint === null
              ? []
              : [
                  {
                    id: `midpoint-guide`,
                    kind: `line-segment`,
                    from: { x: i.visibleMidpoint, y: 0 },
                    to: { x: i.visibleMidpoint, y: 0.5 },
                    stroke: U,
                    strokeWidth: a ? 1.2 : 1.5,
                    strokeDasharray: `3 4`,
                    opacity: 0.65,
                  },
                ]),
            {
              id: `predictor-guide`,
              kind: `line-segment`,
              from: { x: i.safeValues.predictor, y: 0 },
              to: { x: i.safeValues.predictor, y: i.probability },
              stroke: G,
              strokeWidth: a ? 1.5 : 1.7,
              strokeDasharray: `4 3`,
            },
            {
              id: `probability-guide`,
              kind: `line-segment`,
              from: { x: -4, y: i.probability },
              to: { x: i.safeValues.predictor, y: i.probability },
              stroke: G,
              strokeWidth: a ? 1.5 : 1.7,
              strokeDasharray: `4 3`,
            },
          ];
        return (0, V.jsx)(m, {
          ...g(t),
          viewport: {
            mode: `bounds`,
            bounds: a
              ? { xMin: -4.15, xMax: 4.15, yMin: -0.08, yMax: 1.08 }
              : { xMin: -4.55, xMax: 4.55, yMin: 0, yMax: 1.16 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: o,
          points: [
            ...(i.visibleMidpoint === null
              ? []
              : [
                  {
                    x: i.visibleMidpoint,
                    y: 0.5,
                    label: a
                      ? void 0
                      : n.formatMessage(
                          {
                            id: `learningBlock.logisticRegression.midpointLabel`,
                            defaultMessage: `x₅₀ = {midpoint}`,
                          },
                          { midpoint: T(n, i.visibleMidpoint, 2) },
                        ),
                    labelStyle: `derived_pill`,
                    style: `dot`,
                    appearance: {
                      fill: K,
                      stroke: U,
                      strokeWidth: 2,
                      radius: a ? 3.7 : 4,
                    },
                  },
                ]),
            {
              x: i.safeValues.predictor,
              y: i.probability,
              label: a
                ? void 0
                : n.formatMessage(
                    {
                      id: `learningBlock.logisticRegression.probabilityLabel`,
                      defaultMessage: `P {probability}`,
                    },
                    { probability: k(n, i.probability) },
                  ),
              labelPosition:
                i.safeValues.predictor >= 1 || i.safeValues.predictor <= -3
                  ? `right`
                  : `left`,
              labelStyle: `active_pill`,
              active: !0,
              style: `dot`,
              appearance: {
                fill: G,
                stroke: K,
                strokeWidth: a ? 1.5 : 2,
                radius: a ? 5.5 : 6,
              },
            },
          ],
          annotations: [
            ...(a
              ? []
              : [
                  {
                    kind: `frameLabel`,
                    anchor: `top-center`,
                    label: n.formatMessage(
                      {
                        id: `learningBlock.logisticRegression.observedOutcomes`,
                        defaultMessage: `Class-1 probability · observed: {zero} / {one}`,
                      },
                      { zero: T(n, 0, 0), one: T(n, 1, 0) },
                    ),
                    labelFormat: `text`,
                    labelStyle: `foreground_text`,
                    offsetPx: 12,
                  },
                ]),
            {
              kind: `horizontalLineWithLabel`,
              y: 0.5,
              line: `dashed`,
              anchor: `left`,
              label: a
                ? T(n, 0.5, 1)
                : n.formatMessage({
                    id: `learningBlock.logisticRegression.thresholdLabel`,
                    defaultMessage: `0.5 threshold`,
                  }),
              labelStyle: `foreground_text`,
              offsetPx: -11,
            },
          ],
          xAxisLabel: n.formatMessage({
            id: `learningBlock.logisticRegression.predictorAxis`,
            defaultMessage: `Predictor x`,
          }),
          showCoordinateTooltip: !1,
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.logisticRegression.visualizationDescription`,
              defaultMessage: `Logistic-regression probability plot with binary observations on the zero and one rows and {direction, select, increasing {an increasing S-curve} decreasing {a decreasing S-curve} flat {a flat probability line} other {a probability curve}}. At x equals {predictor}, the score is {score}, the predicted probability is {probability}, and the {threshold} threshold predicts class {predictedClass}. {midpoint}`,
            },
            {
              direction: i.direction,
              predictor: T(n, i.safeValues.predictor, 2),
              score: T(n, i.score, 2, !0),
              probability: D(n, i.probability),
              threshold: T(n, 0.5, 1),
              predictedClass: i.predictedClass,
              midpoint:
                i.midpointState === `visible` && i.visibleMidpoint !== null
                  ? n.formatMessage(
                      {
                        id: `learningBlock.logisticRegression.visibleMidpoint`,
                        defaultMessage: `The probability-one-half crossing is at x equals {midpoint}, where the linear score is zero.`,
                      },
                      { midpoint: T(n, i.visibleMidpoint, 2) },
                    )
                  : i.midpointState === `flat-at-threshold`
                    ? n.formatMessage({
                        id: `learningBlock.logisticRegression.flatAtThreshold`,
                        defaultMessage: `The probability is one half for every displayed predictor value, so the linear score is zero throughout.`,
                      })
                    : i.midpointState === `flat-away-from-threshold`
                      ? n.formatMessage({
                          id: `learningBlock.logisticRegression.flatAwayFromThreshold`,
                          defaultMessage: `The probability is constant and does not reach one half in the displayed predictor range.`,
                        })
                      : n.formatMessage({
                          id: `learningBlock.logisticRegression.noVisibleMidpoint`,
                          defaultMessage: `The probability-one-half crossing is outside the displayed predictor range.`,
                        }),
            },
          ),
        });
      }));
  }))();
}
X();
export {
  q as LogisticRegressionCaption,
  J as LogisticRegressionControls,
  Y as LogisticRegressionVisualization,
};
//# sourceMappingURL=visualization-dd428b843de1.js.map
