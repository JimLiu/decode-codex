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
      new URL(`add-cross-left@2x-dab08da3f800.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`add-cross-right@2x-bfc9b1029c24.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`finish-secure@2x-8fa041d29189.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`repeat-to-nape@2x-1d65000041b7.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`section-the-crown@2x-775c1c2b44ad.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`start-the-braid@2x-66c3844e0cb4.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      v(),
      b(),
      S(),
      w(),
      E(),
      (D = i()),
      (O = [
        { oneX: C },
        { oneX: T },
        { oneX: h },
        { oneX: _ },
        { oneX: x },
        { oneX: y },
      ]),
      (k = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.max(0, Math.min(O.length - 1, Math.round(e.stageIndex)))
          : 0,
      })),
      (A = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.start.title`,
                defaultMessage: `Start the braid`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.start.summary`,
                defaultMessage: `Cross each outer strand over the center once to establish the braid.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.left.title`,
                defaultMessage: `Add and cross one side`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.left.summary`,
                defaultMessage: `Add a small left section to the left strand, then cross it over the center.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.right.title`,
                defaultMessage: `Add and cross the other side`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.right.summary`,
                defaultMessage: `Add a small right section to the right strand, then cross it over the center.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.nape.title`,
                defaultMessage: `Repeat to the nape`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.nape.summary`,
                defaultMessage: `Alternate equal side sections and over-center crosses down to the nape.`,
              }),
            };
          case 5:
            return {
              title: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.finish.title`,
                defaultMessage: `Finish and secure`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.finish.summary`,
                defaultMessage: `With no loose hair left, braid the free length and secure the end with an elastic.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.section.title`,
                defaultMessage: `Section the crown`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.frenchBraid.stage.section.summary`,
                defaultMessage: `Take a small crown section and divide it into three strands, leaving the side hair loose.`,
              }),
            };
        }
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = k(e),
          { title: s } = A(i, o.stageIndex);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.frenchBraid.controlsDescription`,
            defaultMessage: `Move the stage slider to inspect each step of the French braid.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.frenchBraid.stageSelectorLabel`,
                  defaultMessage: `French braid stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: O.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o.stageIndex + 1,
                onChange: (e) =>
                  n(
                    k({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = k(e),
          { title: i, summary: a } = A(t, n.stageIndex);
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: i, variant: `title` }),
            (0, D.jsx)(c, { content: a }),
          ],
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = k(e),
          { title: a, summary: o } = A(n, i.stageIndex),
          s = O[i.stageIndex] ?? O[0];
        return (0, D.jsx)(m, {
          sources: s,
          alt: n.formatMessage(
            {
              id: `learningBlock.frenchBraid.visualizationAriaLabel`,
              defaultMessage: `French braid: {stage}. {instruction}`,
            },
            { stage: a, instruction: o },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
P();
export {
  M as FrenchBraidCaption,
  j as FrenchBraidControls,
  N as FrenchBraidVisualization,
};
//# sourceMappingURL=visualization-9dffa4d63775.js.map
