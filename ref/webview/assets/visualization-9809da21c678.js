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
import {
  n as p,
  t as m,
} from "./learning-block-number-line-visualization-691dadefe064.js";
import {
  a as h,
  i as g,
  n as _,
  r as v,
  t as y,
} from "./model-5b5c3055d254.js";
var b, x, S, C, w;
function T() {
  return (T = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      v(),
      (b = i()),
      (x = ({ positiveInteger: e, negativeInteger: t, result: n }) =>
        `${e} + (${t}) = ${n}`),
      (S = ({ values: e }) => {
        "use forget";
        let n = h(e);
        return (0, b.jsx)(u, {
          children: (0, b.jsx)(c, {
            children: (0, b.jsx)(t, {
              id: `learningBlock.addingNegativeInteger.currentState`,
              defaultMessage: `Start at {start} and move {steps, plural, one {one unit} other {# units}} left, landing at {result}.`,
              values: {
                start: n.positiveInteger,
                steps: n.stepCount,
                result: n.result,
              },
            }),
          }),
        });
      }),
      (C = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = g(e),
          o = n.formatMessage({
            id: `learningBlock.addingNegativeInteger.positiveIntegerLabel`,
            defaultMessage: `Positive addend`,
          }),
          s = n.formatMessage({
            id: `learningBlock.addingNegativeInteger.negativeIntegerLabel`,
            defaultMessage: `Negative addend`,
          }),
          c = (e) => {
            t(g(e), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, b.jsx)(l, {
          children: (0, b.jsx)(f, {
            inputs: [
              {
                variable: `a>0`,
                variableFormat: `katex`,
                ariaLabel: o,
                min: _.min,
                max: _.max,
                step: _.step,
                value: i.positiveInteger,
                onChange: (e) => c({ ...i, positiveInteger: e }),
              },
              {
                variable: `b<0`,
                variableFormat: `katex`,
                ariaLabel: s,
                min: y.min,
                max: y.max,
                step: y.step,
                value: i.negativeInteger,
                onChange: (e) => c({ ...i, negativeInteger: e }),
              },
            ],
          }),
        });
      }),
      (w = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = h(e),
          a = x(i),
          o = n.formatMessage(
            {
              id: `learningBlock.addingNegativeInteger.visualizationDescription`,
              defaultMessage: `{equation}. Start at the positive addend, {positive}. Move left {steps, plural, one {one unit} other {# units}} to reach the sum, {result}.`,
            },
            {
              equation: a,
              positive: i.positiveInteger,
              steps: i.stepCount,
              result: i.result,
            },
          ),
          s = n.formatMessage({
            id: `learningBlock.addingIntegers.startLabel`,
            defaultMessage: `Start`,
          }),
          c = n.formatMessage({
            id: `learningBlock.addingIntegers.sumLabel`,
            defaultMessage: `Sum`,
          }),
          l = n.formatMessage(
            {
              id: `learningBlock.addingNegativeInteger.visualizationDescription`,
              defaultMessage: `{equation}. Start at the positive addend, {positive}. Move left {steps, plural, one {one unit} other {# units}} to reach the sum, {result}.`,
            },
            {
              equation: a,
              positive: i.positiveInteger,
              steps: i.stepCount,
              result: i.result,
            },
          );
        return (0, b.jsx)(m, {
          animationAriaLabel: l,
          ariaLabel: o,
          domain: { min: i.domainMin, max: i.domainMax },
          endLabel: c,
          positions: i.positions,
          presentationMode: t,
          startLabel: s,
        });
      }));
  }))();
}
T();
export {
  S as AddingNegativeIntegerCaption,
  C as AddingNegativeIntegerControls,
  w as AddingNegativeIntegerVisualization,
};
//# sourceMappingURL=visualization-9809da21c678.js.map
