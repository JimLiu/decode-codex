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
      new URL(`dress-tighten@2x-45548253c26f.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`form-loop@2x-eafe6eeaf7e5.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`thread-through@2x-aaf11d5c33f3.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`wrap-behind@2x-a88b5dc28894.webp?as=url`, import.meta.url).href;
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
      (w = [{ oneX: _ }, { oneX: x }, { oneX: y }, { oneX: h }]),
      (T = ({ stage: e }) =>
        Number.isFinite(e) ? Math.min(4, Math.max(1, Math.round(e))) : 1),
      (E = (e, t) => {
        switch (t) {
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.figureEightKnot.stage.wrapBehind.title`,
                defaultMessage: `Wrap behind the standing part`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.figureEightKnot.stage.wrapBehind.summary`,
                defaultMessage: `Take the orange-marked working end behind and around the standing part to create the second turn.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.figureEightKnot.stage.threadThrough.title`,
                defaultMessage: `Thread through the loop`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.figureEightKnot.stage.threadThrough.summary`,
                defaultMessage: `Bring the orange-marked working end back through the original loop so two opposing turns form a loose eight.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.figureEightKnot.stage.dressTighten.title`,
                defaultMessage: `Dress and tighten`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.figureEightKnot.stage.dressTighten.summary`,
                defaultMessage: `Arrange the crossings, then pull the standing part and tail apart until the eight is snug.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.figureEightKnot.stage.formLoop.title`,
                defaultMessage: `Form the loop`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.figureEightKnot.stage.formLoop.summary`,
                defaultMessage: `Make an overhand loop with a clear crossing and leave enough orange-marked working end to finish the knot.`,
              }),
            };
        }
      }),
      (D = ({ values: e }) => {
        let t = r(),
          { title: n, summary: i } = E(t, T(e));
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: n, variant: `title` }),
            (0, C.jsx)(c, { content: i }),
          ],
        });
      }),
      (O = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = T(e),
          { title: s } = E(i, o);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.figureEightKnot.controlsDescription`,
            defaultMessage: `Move the tying-stage slider from forming the loop to dressing and tightening the figure-eight stopper knot.`,
          }),
          children: (0, C.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, C.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.figureEightKnot.stageSelector`,
                    defaultMessage: `Tying stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: 4,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o,
                  onChange: (e) =>
                    n(
                      { stage: T({ stage: e }) },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e),
          { title: a, summary: o } = E(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.figureEightKnot.visualizationSummary`,
              defaultMessage: `Figure-eight stopper knot: {stage}. {instruction}`,
            },
            { stage: a, instruction: o },
          );
        return (0, C.jsx)(m, {
          sources: w[i - 1] ?? w[0],
          alt: s,
          presentationMode: t,
        });
      }));
  }))();
}
A();
export {
  D as FigureEightKnotCaption,
  O as FigureEightKnotControls,
  k as FigureEightKnotVisualization,
};
//# sourceMappingURL=visualization-822f5d160033.js.map
