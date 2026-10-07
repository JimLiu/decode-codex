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
    h = `` + new URL(`daisy@2x-1987f49045ac.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`first-layer@2x-83e10780b34d.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `matched-white-cross@2x-b544258f7d10.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`middle-layer@2x-636b86a1197a.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`orient-corners@2x-e1d9530ebd7c.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`position-corners@2x-216b4ef8f139.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `position-edges-solved@2x-b63dc1011cb5.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    k =
      `` +
      new URL(`yellow-cross@2x-ac394a3a5e01.webp?as=url`, import.meta.url).href;
  }))();
}
var j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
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
      A(),
      (j = i()),
      (M = [
        { oneX: h },
        { oneX: y },
        { oneX: _ },
        { oneX: x },
        { oneX: k },
        { oneX: C },
        { oneX: T },
        { oneX: D },
      ]),
      (N = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(7, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (P = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.stage.matchedWhiteCross`,
              defaultMessage: `Matched white cross`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.stage.firstLayer`,
              defaultMessage: `First layer`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.stage.middleLayer`,
              defaultMessage: `Middle layer`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.stage.yellowCross`,
              defaultMessage: `Yellow cross`,
            });
          case 5:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.stage.orientCorners`,
              defaultMessage: `Orient corners`,
            });
          case 6:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.stage.positionCorners`,
              defaultMessage: `Position corners`,
            });
          case 7:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.stage.positionEdgesSolved`,
              defaultMessage: `Position edges / solved`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.stage.daisy`,
              defaultMessage: `Daisy`,
            });
        }
      }),
      (F = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.caption.matchedWhiteCross`,
              defaultMessage: `The white cross is valid only when each edge's side color also matches its center.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.caption.firstLayer`,
              defaultMessage: `White corners complete the first layer; their side colors match the centers.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.caption.middleLayer`,
              defaultMessage: `Non-yellow edges complete the middle layer while the first layer stays intact.`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.caption.yellowCross`,
              defaultMessage: `Yellow edges form a cross; final-layer corners and side positions can still be wrong.`,
            });
          case 5:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.caption.orientCorners`,
              defaultMessage: `Yellow faces upward on every corner, but the corners may still occupy the wrong slots.`,
            });
          case 6:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.caption.positionCorners`,
              defaultMessage: `Corner side colors now match their centers; only the final-layer edges remain out of place.`,
            });
          case 7:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.caption.positionEdgesSolved`,
              defaultMessage: `The last edges align every side with its center, leaving all three layers solved.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.rubiksCubeBeginnerMethod.caption.daisy`,
              defaultMessage: `Four white edge stickers surround the yellow center, making a daisy before the white cross.`,
            });
        }
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = N(e),
          a = n.formatMessage(
            {
              id: `learningBlock.rubiksCubeBeginnerMethod.visualization.aria`,
              defaultMessage: `Rubik's Cube beginner method: {stage}. {sentence}`,
            },
            { stage: P(n, i), sentence: F(n, i) },
          );
        return (0, j.jsx)(m, {
          sources: M[i] ?? M[0],
          alt: a,
          presentationMode: t,
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = N(e);
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.rubiksCubeBeginnerMethod.controls.description`,
            defaultMessage: `Move the beginner-method stage slider to step through the eight Rubik's Cube milestones.`,
          }),
          children: (0, j.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.rubiksCubeBeginnerMethod.controls.stage`,
                  defaultMessage: `Beginner-method stage`,
                }),
                ariaValueText: P(i, o),
                min: 1,
                max: 8,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    N({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = N(e);
        return (0, j.jsxs)(u, {
          children: [
            (0, j.jsx)(c, { content: P(t, n), variant: `title` }),
            (0, j.jsx)(c, { content: F(t, n) }),
          ],
        });
      }));
  }))();
}
z();
export { R as Caption, L as Controls, I as Visualization };
//# sourceMappingURL=visualization-89b7617538fc.js.map
