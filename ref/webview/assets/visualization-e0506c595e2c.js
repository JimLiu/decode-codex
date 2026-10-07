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
} from "./model-daf7badaab95.js";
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
              id: `learningBlock.subtractingIntegers.currentState`,
              defaultMessage: `From {minuend}, jump left {subtrahend, plural, one {once} other {# times}} to land at {result}.`,
              values: {
                minuend: n.minuend,
                subtrahend: n.subtrahend,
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
              id: `learningBlock.subtractingIntegers.startingInteger`,
              defaultMessage: `Minuend {variable}`,
            },
            { variable: `a` },
          ),
          s = n.formatMessage(
            {
              id: `learningBlock.subtractingIntegers.integerToSubtract`,
              defaultMessage: `Subtrahend {variable}`,
            },
            { variable: `b` },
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
                min: y.min,
                max: y.max,
                step: y.step,
                value: i.minuend,
                onChange: (e) => c({ ...i, minuend: e }),
              },
              {
                variable: `b>0`,
                variableFormat: `katex`,
                ariaLabel: s,
                min: _.min,
                max: _.max,
                step: _.step,
                value: i.subtrahend,
                onChange: (e) => c({ ...i, subtrahend: e }),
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
              id: `learningBlock.subtractingIntegers.visualization`,
              defaultMessage: `Subtraction number line. Start at {minuend}, move left {subtrahend, plural, one {one unit} other {# one-unit hops}}, and land at the difference, {result}. {minuend} minus {subtrahend} equals {result}.`,
            },
            { minuend: i.minuend, subtrahend: i.subtrahend, result: i.result },
          ),
          o = n.formatMessage({
            id: `learningBlock.addingIntegers.startLabel`,
            defaultMessage: `Start`,
          }),
          s = n.formatMessage({
            id: `learningBlock.subtractingIntegers.differenceLabel`,
            defaultMessage: `Difference`,
          }),
          c = n.formatMessage(
            {
              id: `learningBlock.subtractingIntegers.currentState`,
              defaultMessage: `From {minuend}, jump left {subtrahend, plural, one {once} other {# times}} to land at {result}.`,
            },
            { minuend: i.minuend, subtrahend: i.subtrahend, result: i.result },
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
  x as SubtractingIntegersCaption,
  S as SubtractingIntegersControls,
  C as SubtractingIntegersVisualization,
};
//# sourceMappingURL=visualization-e0506c595e2c.js.map
