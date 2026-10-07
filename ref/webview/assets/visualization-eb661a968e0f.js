import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, n as c, t as l } from "./control-panel-8a714d48e044.js";
import {
  i as u,
  n as d,
  r as f,
  t as p,
} from "./visualization-305a50d5ff5d.js";
import {
  a as m,
  i as h,
  n as g,
  o as _,
  r as v,
  s as y,
} from "./model-5170f20e545d.js";
var b, x, S, C, w;
function T() {
  return (T = e(() => {
    (o(),
      n(),
      s(),
      u(),
      d(),
      _(),
      (b = i()),
      (x = (e) => (e === `with` ? 0 : 1)),
      (S = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = m(i),
          o = n.formatList(a.selectionOrderTokenIds.map((e) => `${e}`));
        return (0, b.jsxs)(l, {
          children: [
            (0, b.jsx)(c, { content: h(i), format: `katex` }),
            (0, b.jsx)(c, {
              children:
                i.replacementMode === `with`
                  ? (0, b.jsx)(t, {
                      id: `learningBlock.countingSequences.withReplacementCaption`,
                      defaultMessage: `Each draw has {optionCount} equally likely options because the selected token is replaced. After {sequenceLength} draws, the completed sequence is {sequence}.`,
                      values: {
                        optionCount: i.optionCount,
                        sequence: o,
                        sequenceLength: i.sequenceLength,
                      },
                    })
                  : (0, b.jsx)(t, {
                      id: `learningBlock.countingSequences.withoutReplacementCaption`,
                      defaultMessage: `The available pool shrinks after every draw because selected tokens are not reused. After {sequenceLength} draws, the completed sequence is {sequence}.`,
                      values: { sequence: o, sequenceLength: i.sequenceLength },
                    }),
            }),
          ],
        });
      }),
      (C = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = y(e),
          s = i.formatMessage({
            id: `learningBlock.countingSequences.replacementControlLabel`,
            defaultMessage: `Replacement`,
          }),
          c = i.formatMessage({
            id: `learningBlock.countingSequences.withReplacementOption`,
            defaultMessage: `With`,
          }),
          l = i.formatMessage({
            id: `learningBlock.countingSequences.withoutReplacementOption`,
            defaultMessage: `Without`,
          }),
          u = (e) => n(y(e), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
        return (0, b.jsx)(f, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.countingSequences.controlsDescription`,
            defaultMessage: `Choose the number of option tokens, the number of draws, and whether a selected token returns to the available pool.`,
          }),
          optionCount: {
            ...g,
            value: o.optionCount,
            onChange: (e) => u({ ...o, optionCount: e }),
          },
          selectionCount: {
            ...v,
            value: o.sequenceLength,
            onChange: (e) => u({ ...o, sequenceLength: e }),
          },
          additionalInputs: [
            {
              variable: s,
              ariaLabel: s,
              min: 0,
              max: 1,
              step: 1,
              value: x(o.replacementMode),
              options: [
                { value: 0, label: c },
                { value: 1, label: l },
              ],
              onChange: (e) =>
                u({ ...o, replacementMode: e === 1 ? `without` : `with` }),
            },
          ],
        });
      }),
      (w = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = n.formatMessage({
            id: `learningBlock.countingSequences.sequenceResultLabel`,
            defaultMessage: `Sequence`,
          });
        return (0, b.jsx)(p, {
          model: m(i),
          presentationMode: t,
          resultLabel: a,
        });
      }));
  }))();
}
T();
export {
  S as CountingSequencesCaption,
  C as CountingSequencesControls,
  w as CountingSequencesVisualization,
};
//# sourceMappingURL=visualization-eb661a968e0f.js.map
