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
      new URL(`build-figure-eight@2x-df7b4000dc0d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`first-crossover@2x-e9254459f5d0.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`lead-around-horns@2x-5e16759865d7.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`lock-and-snug@2x-e416e3c62d37.webp?as=url`, import.meta.url)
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
      (w = [{ oneX: y }, { oneX: _ }, { oneX: h }, { oneX: x }]),
      (T = (e) =>
        Number.isFinite(e) ? Math.min(3, Math.max(0, Math.round(e))) : 0),
      (E = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.cleatHitch.stage.firstCrossover.title`,
                defaultMessage: `Make the first crossover`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.cleatHitch.stage.firstCrossover.summary`,
                defaultMessage: `Cross the working end over the center before returning under the opposite horn; avoid a full round turn that can jam.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.cleatHitch.stage.figureEight.title`,
                defaultMessage: `Build the figure eight`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.cleatHitch.stage.figureEight.summary`,
                defaultMessage: `Alternate around the horns so neat center crossovers take the load and the working end stays easy to trace.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.cleatHitch.stage.lockAndSnug.title`,
                defaultMessage: `Lock and snug`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.cleatHitch.stage.lockAndSnug.summary`,
                defaultMessage: `Pin the tail beneath an inverted half hitch for light duty; use extra crossovers when quick release matters.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.cleatHitch.stage.leadAroundHorns.title`,
                defaultMessage: `Lead around the horns`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.cleatHitch.stage.leadAroundHorns.summary`,
                defaultMessage: `Lead the loaded standing part around the far horn first, then the near horn, keeping the free working end clear.`,
              }),
            };
        }
      }),
      (D = ({ values: e, setValues: n }) => {
        let i = r(),
          o = T(e.stageIndex),
          { title: s } = E(i, o);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.cleatHitch.controls.description`,
            defaultMessage: `Move the cleat-hitch stage slider to inspect each step of securing the line.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.cleatHitch.controls.stageLabel`,
                  defaultMessage: `Cleat-hitch stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: 4,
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
        let t = r(),
          { title: n, summary: i } = E(t, T(e.stageIndex));
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: n, variant: `title` }),
            (0, C.jsx)(c, { content: i }),
          ],
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = T(e.stageIndex),
          { title: a, summary: o } = E(n, i);
        return (0, C.jsx)(m, {
          sources: w[i] ?? w[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.cleatHitch.visualization.alt`,
              defaultMessage: `Cleat-hitch sequence: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
A();
export {
  O as CleatHitchCaption,
  D as CleatHitchControls,
  k as CleatHitchVisualization,
};
//# sourceMappingURL=visualization-9f1cf93ba644.js.map
