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
} from "./responsive-image-visualization-5223abab8325.js";
var h;
function g() {
  return (g = e(() => {
    h =
      `` +
      new URL(`first-half-hitch@2x-2850a233c65f.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`pass-around-post@2x-09fb39478274.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`second-half-hitch@2x-c5ae8ff98218.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`snug-and-dress@2x-f1ee12532157.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      v(),
      b(),
      S(),
      (C = i()),
      (w = [{ oneX: _ }, { oneX: h }, { oneX: y }, { oneX: x }]),
      (T = (e) =>
        Number.isFinite(e)
          ? Math.min(Math.max(Math.round(e), 0), w.length - 1)
          : 0),
      (E = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHalfHitches.stage.firstHalfHitch`,
                defaultMessage: `First half hitch`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.twoHalfHitches.summary.firstHalfHitch`,
                defaultMessage: `Bring the working end over and around the standing part, then back through the new loop.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHalfHitches.stage.secondHalfHitch`,
                defaultMessage: `Second half hitch`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.twoHalfHitches.summary.secondHalfHitch`,
                defaultMessage: `Repeat around the standing part in the same direction; pass the end through the outer loop.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHalfHitches.stage.snugAndDress`,
                defaultMessage: `Snug and dress`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.twoHalfHitches.summary.snugAndDress`,
                defaultMessage: `Pull both ends, dress the two matching hitches together, and snug them against the post.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHalfHitches.stage.passAroundPost`,
                defaultMessage: `Pass around post`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.twoHalfHitches.summary.passAroundPost`,
                defaultMessage: `Pass the free working end once around the post while the standing part leads toward the load.`,
              }),
            };
        }
      }),
      (D = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = T(e.stageIndex),
          { title: s } = E(i, o);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.twoHalfHitches.controlsDescription`,
            defaultMessage: `Move the stage slider to step forward or backward through tying two half hitches.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.twoHalfHitches.stageSelectorLabel`,
                  defaultMessage: `Knot-tying stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: w.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    { stageIndex: T(e - 1) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, subtitle: i } = E(t, T(e.stageIndex));
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: n, variant: `title` }),
            (0, C.jsx)(c, { content: i }),
          ],
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e.stageIndex),
          { title: a, subtitle: o } = E(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.twoHalfHitches.visualizationAriaLabel`,
              defaultMessage: `Two half hitches: {stage}. {instruction}`,
            },
            { stage: a, instruction: o },
          );
        return (0, C.jsx)(m, {
          sources: w[i] ?? w[0],
          alt: s,
          presentationMode: t,
        });
      }));
  }))();
}
A();
export {
  O as TwoHalfHitchesCaption,
  D as TwoHalfHitchesControls,
  k as TwoHalfHitchesVisualization,
};
//# sourceMappingURL=visualization-efba222aea53.js.map
