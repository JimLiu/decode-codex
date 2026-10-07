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
      new URL(`pass-around-anchor@2x-2d12a4d2efb6.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`first-inside-wrap@2x-3df758e5ce58.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`second-inside-wrap@2x-ebe03c133b2f.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`outside-half-hitch@2x-75cc8bb8a6f1.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`dress-slide-load@2x-8c191eae4491.webp?as=url`, import.meta.url)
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
      (E = [{ oneX: h }, { oneX: _ }, { oneX: y }, { oneX: x }, { oneX: C }]),
      (D = (e) =>
        Number.isFinite(e)
          ? Math.min(E.length - 1, Math.max(0, Math.round(e)))
          : 0),
      (O = (e, t) => {
        switch (D(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.firstInsideWrap.title`,
                defaultMessage: `First inside wrap`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.firstInsideWrap.sentence`,
                defaultMessage: `Wrap the working end once around the standing part inside the loop, toward the stake.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.secondInsideWrap.title`,
                defaultMessage: `Second inside wrap`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.secondInsideWrap.sentence`,
                defaultMessage: `Make a second wrap in the same direction so the two gripping turns sit neatly side by side.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.outsideHalfHitch.title`,
                defaultMessage: `Outside half-hitch`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.outsideHalfHitch.sentence`,
                defaultMessage: `Bring the working end outside the two turns and make one half-hitch around the standing part in the same direction.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.dressSlideLoad.title`,
                defaultMessage: `Dress, slide, and load`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.dressSlideLoad.sentence`,
                defaultMessage: `Snug the turns, ease tension to slide the hitch and change the loop, then pull the standing part so the hitch grips.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.passAroundAnchor.title`,
                defaultMessage: `Pass around anchor`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tautLineHitch.stage.passAroundAnchor.sentence`,
                defaultMessage: `Pass the working end around the tent stake and bring it alongside the standing part to form a loop.`,
              }),
            };
        }
      }),
      (k = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = D(e.stageIndex),
          { title: a, sentence: o } = O(n, i);
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.tautLineHitch.visualizationAlt`,
              defaultMessage: `Taut-line hitch, {title}. {sentence}`,
            },
            { title: a, sentence: o },
          ),
          presentationMode: t,
        });
      }),
      (A = ({ values: e, setValues: n }) => {
        let i = r(),
          o = D(e.stageIndex),
          { title: s } = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.tautLineHitch.controlsDescription`,
            defaultMessage: `Move the slider to step through tying and adjusting a taut-line hitch for a light-duty tent or tarp guyline.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.tautLineHitch.stageSelectorLabel`,
                  defaultMessage: `Taut-line hitch stage`,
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
        });
      }),
      (j = ({ values: e }) => {
        let t = r(),
          { title: n, sentence: i } = O(t, e.stageIndex);
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: n, variant: `title` }),
            (0, T.jsx)(c, { content: i }),
          ],
        });
      }));
  }))();
}
M();
export {
  j as TautLineHitchCaption,
  A as TautLineHitchControls,
  k as TautLineHitchVisualization,
};
//# sourceMappingURL=visualization-a53cf6ea2d68.js.map
