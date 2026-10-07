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
} from "./model-fd2977478028.js";
var b, x, S, C;
function w() {
  return (w = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      v(),
      (b = i()),
      (x = ({ values: e }) => {
        "use forget";
        let n = h(e);
        return (0, b.jsx)(u, {
          children: (0, b.jsx)(c, {
            children: (0, b.jsx)(t, {
              id: `learningBlock.subtractingNegativeIntegers.caption`,
              defaultMessage: `Move {hopCount, plural, one {# step} other {# steps}} right: {positiveInteger} to {result}.`,
              values: {
                positiveInteger: n.positiveInteger,
                hopCount: n.stepCount,
                result: n.result,
              },
            }),
          }),
        });
      }),
      (S = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = g(e),
          o = n.formatMessage(
            {
              id: `learningBlock.subtractingNegativeIntegers.positiveIntegerLabel`,
              defaultMessage: `Positive integer ({variable})`,
            },
            { variable: `a` },
          ),
          s = n.formatMessage(
            {
              id: `learningBlock.subtractingNegativeIntegers.negativeIntegerLabel`,
              defaultMessage: `Negative integer ({variable})`,
            },
            { variable: `n` },
          ),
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
                variable: `n<0`,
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
      (C = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = h(e),
          a = n.formatMessage(
            {
              id: `learningBlock.subtractingNegativeIntegers.visualization`,
              defaultMessage: `Number line for {positiveInteger} minus negative {hopCount}. Start at {positiveInteger}, move right {hopCount, plural, one {# unit step} other {# unit steps}}, and land on {result}.`,
            },
            {
              positiveInteger: i.positiveInteger,
              hopCount: i.stepCount,
              result: i.result,
            },
          ),
          o = n.formatMessage({
            id: `learningBlock.addingIntegers.startLabel`,
            defaultMessage: `Start`,
          }),
          s = n.formatMessage({
            id: `learningBlock.subtractingNegativeIntegers.differenceLabel`,
            defaultMessage: `Difference`,
          }),
          c = n.formatMessage(
            {
              id: `learningBlock.subtractingNegativeIntegers.caption`,
              defaultMessage: `Move {hopCount, plural, one {# step} other {# steps}} right: {positiveInteger} to {result}.`,
            },
            {
              positiveInteger: i.positiveInteger,
              hopCount: i.stepCount,
              result: i.result,
            },
          );
        return (0, b.jsx)(m, {
          animationAriaLabel: c,
          ariaLabel: a,
          domain: { min: i.domainMin, max: i.domainMax },
          endLabel: s,
          positions: i.positions,
          presentationMode: t,
          startLabel: o,
        });
      }));
  }))();
}
w();
export {
  x as SubtractingNegativeIntegersCaption,
  S as SubtractingNegativeIntegersControls,
  C as SubtractingNegativeIntegersVisualization,
};
//# sourceMappingURL=visualization-c58dd6f3c2a4.js.map
