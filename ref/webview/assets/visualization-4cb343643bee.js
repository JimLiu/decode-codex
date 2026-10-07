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
    h = (e) => ({
      stageIndex: Number.isFinite(e.stageIndex)
        ? Math.min(5, Math.max(0, Math.round(e.stageIndex)))
        : 0,
    });
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(
        `collapse-square-base@2x-a93fb402a4e8.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `form-head-open-wings@2x-375d7bffea71.webp?as=url`,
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
        `petal-fold-bird-base@2x-c250bfa80ced.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`pre-crease-kite@2x-df4d0d8e377d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`pre-crease-square@2x-47af3e3ff9da.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(`shape-neck-tail@2x-75b92607ddfa.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var k, A, j, M, N, P;
function F() {
  return (F = e(() => {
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
      O(),
      (k = i()),
      (A = [
        { oneX: T },
        { oneX: _ },
        { oneX: C },
        { oneX: x },
        { oneX: D },
        { oneX: y },
      ]),
      (j = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.preCreaseSquare.title`,
                defaultMessage: `Pre-crease the square`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.preCreaseSquare.summary`,
                defaultMessage: `Crease both diagonals and both center lines so the square can collapse evenly.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.collapseSquareBase.title`,
                defaultMessage: `Collapse the square base`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.collapseSquareBase.summary`,
                defaultMessage: `Bring the side corners inward and flatten the base with its open end toward you.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.preCreaseKite.title`,
                defaultMessage: `Pre-crease the kite`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.preCreaseKite.summary`,
                defaultMessage: `Fold both lower edges to the center and crease the top triangle, then unfold them.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.petalFoldBirdBase.title`,
                defaultMessage: `Petal-fold the bird base`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.petalFoldBirdBase.summary`,
                defaultMessage: `Lift only the top layer, flatten the side creases inward, then turn over and repeat.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.shapeNeckTail.title`,
                defaultMessage: `Shape neck and tail`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.shapeNeckTail.summary`,
                defaultMessage: `Narrow the lower edges and raise the two long points, keeping the broad wing flaps separate.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.formHeadOpenWings.title`,
                defaultMessage: `Form head and open wings`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.origamiCrane.stage.formHeadOpenWings.summary`,
                defaultMessage: `Reverse-fold one tip for the head, fold the broad flaps down, and gently open the wings.`,
              }),
            };
        }
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = h(e),
          s = j(i, o.stageIndex);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.origamiCrane.controlsDescription`,
            defaultMessage: `Move the folding-stage slider to step through the six origami crane stages.`,
          }),
          children: (0, k.jsx)(f, {
            inputs: [
              {
                min: 1,
                max: 6,
                step: 1,
                value: o.stageIndex + 1,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.origamiCrane.foldingStage.ariaLabel`,
                  defaultMessage: `Folding stage`,
                }),
                ariaValueText: s.title,
                onChange: (e) =>
                  n(
                    h({ stageIndex: Math.round(e) - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = h(e),
          i = j(t, n.stageIndex);
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: i.title, variant: `title` }),
            (0, k.jsx)(c, { content: i.summary }),
          ],
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = h(e),
          a = j(n, i.stageIndex),
          o = A[i.stageIndex] ?? A[0];
        return (0, k.jsx)(m, {
          sources: o,
          alt: n.formatMessage(
            {
              id: `learningBlock.origamiCrane.visualization.ariaLabel`,
              defaultMessage: `Origami crane folding sequence: {stage}. {summary}`,
            },
            { stage: a.title, summary: a.summary },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
F();
export {
  N as OrigamiCraneCaption,
  M as OrigamiCraneControls,
  P as OrigamiCraneVisualization,
};
//# sourceMappingURL=visualization-4cb343643bee.js.map
