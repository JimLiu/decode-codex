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
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import {
  n as m,
  t as h,
} from "./learning-block-number-line-visualization-691dadefe064.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
  t as x,
} from "./model-1ff2e69cbdc9.js";
var S, C, w, T;
function E() {
  return (E = e(() => {
    (o(),
      n(),
      s(),
      f(),
      m(),
      g(),
      (S = i()),
      (C = ({ values: e }) => {
        "use forget";
        let n = _(e);
        return (0, S.jsx)(u, {
          children: (0, S.jsx)(c, {
            children: (0, S.jsx)(t, {
              id: `learningBlock.addingIntegers.caption`,
              defaultMessage: `From {firstAddend}, jump right {secondAddend, plural, one {# time} other {# times}} to land at {sum}.`,
              values: {
                firstAddend: n.firstAddend,
                secondAddend: n.secondAddend,
                sum: n.sum,
              },
            }),
          }),
        });
      }),
      (w = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = y(e),
          o = n.formatMessage(
            {
              id: `learningBlock.addingIntegers.firstAddendControlLabel`,
              defaultMessage: `First addend, {variable}`,
            },
            { variable: `a` },
          ),
          s = n.formatMessage(
            {
              id: `learningBlock.addingIntegers.secondAddendControlLabel`,
              defaultMessage: `Second addend, {variable}`,
            },
            { variable: `b` },
          );
        return (0, S.jsx)(l, {
          children: (0, S.jsx)(p, {
            inputs: [
              d(`firstAddend`, x, i, t, {
                variable: `a`,
                variableFormat: `katex`,
                ariaLabel: o,
                editType: a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              }),
              d(`secondAddend`, b, i, t, {
                variable: `b`,
                variableFormat: `katex`,
                ariaLabel: s,
                editType: a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              }),
            ],
          }),
        });
      }),
      (T = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = _(e),
          a = n.formatMessage(
            {
              id: `learningBlock.addingIntegers.visualization`,
              defaultMessage: `Number line showing {firstAddend} plus {secondAddend}. Start at {firstAddend}, move {secondAddend, plural, one {# unit} other {# units}} to the right, and land on the sum, {sum}.`,
            },
            {
              firstAddend: i.firstAddend,
              secondAddend: i.secondAddend,
              sum: i.sum,
            },
          ),
          o = n.formatMessage({
            id: `learningBlock.addingIntegers.startLabel`,
            defaultMessage: `Start`,
          }),
          s = n.formatMessage({
            id: `learningBlock.addingIntegers.sumLabel`,
            defaultMessage: `Sum`,
          }),
          c = n.formatMessage(
            {
              id: `learningBlock.addingIntegers.visualization`,
              defaultMessage: `Number line showing {firstAddend} plus {secondAddend}. Start at {firstAddend}, move {secondAddend, plural, one {# unit} other {# units}} to the right, and land on the sum, {sum}.`,
            },
            {
              firstAddend: i.firstAddend,
              secondAddend: i.secondAddend,
              sum: i.sum,
            },
          );
        return (0, S.jsx)(h, {
          animationAriaLabel: c,
          ariaLabel: a,
          domain: { min: 0, max: v },
          endLabel: s,
          positions: i.positions,
          presentationMode: t,
          startLabel: o,
        });
      }));
  }))();
}
E();
export {
  C as AddingIntegersCaption,
  w as AddingIntegersControls,
  T as AddingIntegersVisualization,
};
//# sourceMappingURL=visualization-195021339248.js.map
