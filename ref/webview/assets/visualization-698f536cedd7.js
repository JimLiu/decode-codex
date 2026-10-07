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
      new URL(`cross-ends@2x-8da2bc0a2dd5.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`cross-loops@2x-d756f06787cc.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`pull-loops@2x-c5b9dcff4669.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`starting-knot@2x-9acfd7158c09.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`tuck-loop@2x-2abb3f923c8e.webp?as=url`, import.meta.url).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`two-loops@2x-4aea2b895ec2.webp?as=url`, import.meta.url).href;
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
        { oneX: h },
        { oneX: x },
        { oneX: T },
        { oneX: _ },
        { oneX: C },
        { oneX: y },
      ]),
      (k = (e) => Math.max(0, Math.min(O.length - 1, Math.round(e)))),
      (A = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.tyingShoelaces.crossEnds.title`,
                defaultMessage: `Cross the lace ends`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tyingShoelaces.crossEnds.sentence`,
                defaultMessage: `Cross the coral lace over the teal lace, holding one in each hand.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.tyingShoelaces.startingKnot.title`,
                defaultMessage: `Tuck and tighten the starting knot`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tyingShoelaces.startingKnot.sentence`,
                defaultMessage: `Tuck the coral lace under the cross, then pull both ends apart until snug.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.tyingShoelaces.twoLoops.title`,
                defaultMessage: `Make two loops`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tyingShoelaces.twoLoops.sentence`,
                defaultMessage: `Fold each lace into a loop and pinch one loop in each hand.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.tyingShoelaces.crossLoops.title`,
                defaultMessage: `Cross the loops`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tyingShoelaces.crossLoops.sentence`,
                defaultMessage: `Keep both loops pinched and cross the coral loop over the teal loop.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.tyingShoelaces.tuckLoop.title`,
                defaultMessage: `Tuck a loop through`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tyingShoelaces.tuckLoop.sentence`,
                defaultMessage: `Push the coral loop through the opening while holding the teal loop.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.tyingShoelaces.pullLoops.title`,
                defaultMessage: `Pull the loops tight`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.tyingShoelaces.pullLoops.sentence`,
                defaultMessage: `Pull the two loops apart, not the loose ends, to tighten the bow.`,
              }),
            };
        }
      }),
      (j = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = k(e.stageIndex),
          { title: a, sentence: o } = A(n, i);
        return (0, D.jsx)(m, {
          sources: O[i] ?? O[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.tyingShoelaces.visualizationAlt`,
              defaultMessage: `Tying shoelaces: {title}. {sentence}`,
            },
            { title: a, sentence: o },
          ),
          presentationMode: t,
        });
      }),
      (M = ({ values: e }) => {
        let t = r(),
          { title: n, sentence: i } = A(t, k(e.stageIndex));
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: n, variant: `title` }),
            (0, D.jsx)(c, { content: i }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        let i = r(),
          o = k(e.stageIndex),
          { title: s } = A(i, o);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.tyingShoelaces.controlsDescription`,
            defaultMessage: `Move the stage slider to step through the two-loop shoelace method.`,
          }),
          children: (0, D.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, D.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.tyingShoelaces.stageSelector`,
                    defaultMessage: `Shoelace-tying stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: O.length,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o + 1,
                  onChange: (e) =>
                    n(
                      { stageIndex: k(e - 1) },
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
P();
export {
  M as TyingShoelacesCaption,
  N as TyingShoelacesControls,
  j as TyingShoelacesVisualization,
};
//# sourceMappingURL=visualization-698f536cedd7.js.map
