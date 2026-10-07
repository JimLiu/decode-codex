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
      new URL(
        `around-standing-part@2x-71495bfd190f.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(
        `back-down-through-loop@2x-5f1b3014bb01.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`dress-and-tighten@2x-8a157bbe607a.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`form-small-loop@2x-de879b5b8572.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`up-through-loop@2x-dd309b8e4a0e.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T = ({ stageIndex: e }) => ({
      stageIndex: Number.isFinite(e)
        ? Math.max(0, Math.min(4, Math.round(e)))
        : 0,
    });
  }))();
}
var D, O, k, A, j, M;
function N() {
  return (N = e(() => {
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
      (O = [{ oneX: x }, { oneX: C }, { oneX: h }, { oneX: _ }, { oneX: y }]),
      (k = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.upThroughLoop.title`,
                defaultMessage: `Up through the loop`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.upThroughLoop.sentence`,
                defaultMessage: `Bring the working end up through the small loop, keeping the large loop below it.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.aroundStandingPart.title`,
                defaultMessage: `Around the standing part`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.aroundStandingPart.sentence`,
                defaultMessage: `Pass the working end behind and around the standing part to begin the collar.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.backDownThroughLoop.title`,
                defaultMessage: `Back down through the loop`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.backDownThroughLoop.sentence`,
                defaultMessage: `Return the working end down through the same small loop, leaving the tail inside the large loop.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.dressAndTighten.title`,
                defaultMessage: `Dress and tighten`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.dressAndTighten.sentence`,
                defaultMessage: `Tidy the collar and crossings, then pull the standing part and loop to reveal the fixed loop and inside tail.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.formSmallLoop.title`,
                defaultMessage: `Form the small loop`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowlineKnot.stage.formSmallLoop.sentence`,
                defaultMessage: `Cross the working side over the standing side to form a small loop, leaving enough working end for the fixed loop.`,
              }),
            };
        }
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e),
          { title: a, sentence: o } = k(n, i.stageIndex),
          s = O[i.stageIndex] ?? O[0];
        return (0, D.jsx)(m, {
          sources: s,
          alt: n.formatMessage(
            {
              id: `learningBlock.bowlineKnot.visualizationAlt`,
              defaultMessage: `Bowline knot: {stage}. {instruction}`,
            },
            { stage: a, instruction: o },
          ),
          presentationMode: t,
        });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = T(e),
          { title: i, sentence: a } = k(t, n.stageIndex);
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: i, variant: `title` }),
            (0, D.jsx)(c, { content: a }),
          ],
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = T(e),
          { title: s } = k(i, o.stageIndex);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.bowlineKnot.controlsDescription`,
            defaultMessage: `Move the tying-stage slider to follow the working end through the five stages of a standard bowline.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.bowlineKnot.stageSelectorLabel`,
                  defaultMessage: `Bowline tying stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: 5,
                step: 1,
                sliderStyle: `stepped`,
                value: o.stageIndex + 1,
                onChange: (e) =>
                  n(
                    T({ stageIndex: Math.round(e) - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
N();
export {
  j as BowlineKnotCaption,
  M as BowlineKnotControls,
  A as BowlineKnotVisualization,
};
//# sourceMappingURL=visualization-8b1b6db51397.js.map
