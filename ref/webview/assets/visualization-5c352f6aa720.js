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
      new URL(`align-and-grip@2x-42ee35727818.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`gently-flex@2x-4dcab130fc32.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `push-together-and-square@2x-f525ea9c2758.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `release-and-interleave@2x-f2e02946d08b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`split-the-deck@2x-d1a5f0a9e2df.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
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
      (T = i()),
      (E = [{ oneX: C }, { oneX: h }, { oneX: _ }, { oneX: x }, { oneX: y }]),
      (D = (e) =>
        Number.isFinite(e)
          ? Math.min(E.length - 1, Math.max(0, Math.round(e)))
          : 0),
      (O = (e, t) => {
        switch (D(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.align.title`,
                defaultMessage: `Align and grip`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.align.sentence`,
                defaultMessage: `Bring the inner corners together, with both thumbs at the meeting edges and fingers supporting the far edges.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.flex.title`,
                defaultMessage: `Gently flex`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.flex.sentence`,
                defaultMessage: `Lift the meeting edges just enough to create light tension; a deep bend is unnecessary.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.release.title`,
                defaultMessage: `Release and interleave`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.release.sentence`,
                defaultMessage: `Gradually release both thumbs so small groups from each packet fall between one another.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.square.title`,
                defaultMessage: `Push together and square`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.square.sentence`,
                defaultMessage: `Push the interleaved packets fully together and square the deck to finish the shuffle.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.split.title`,
                defaultMessage: `Split the deck`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.riffleShufflingCards.stage.split.sentence`,
                defaultMessage: `Place two roughly equal, face-down packets on the table with space between their inner corners.`,
              }),
            };
        }
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e.stageIndex),
          { title: a, sentence: o } = O(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.riffleShufflingCards.visualizationAriaLabel`,
              defaultMessage: `Table riffle shuffle: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          );
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: s,
          presentationMode: t,
        });
      }),
      (A = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, sentence: i } = O(t, e.stageIndex);
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: n, variant: `title` }),
            (0, T.jsx)(c, { content: i }),
          ],
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e.stageIndex),
          { title: s } = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.riffleShufflingCards.controlsDescription`,
            defaultMessage: `Move the shuffle-stage slider to inspect how the packets split, align, flex, interleave, and square.`,
          }),
          children: (0, T.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            onKeyDown: (e) => e.stopPropagation(),
            children: (0, T.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.riffleShufflingCards.stageSelectorLabel`,
                    defaultMessage: `Riffle-shuffle stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: E.length,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o + 1,
                  onChange: (e) =>
                    n(
                      { stageIndex: D(e - 1) },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }));
  }))();
}
M();
export {
  A as RiffleShuffleCaption,
  j as RiffleShuffleControls,
  k as RiffleShuffleVisualization,
};
//# sourceMappingURL=visualization-5c352f6aa720.js.map
