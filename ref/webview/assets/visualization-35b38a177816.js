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
      new URL(`index-finger-loop@2x-a32c1c29f89c.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`middle-finger-loop@2x-4ad283b10071.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`pass-first-throw@2x-6f6c482141a7.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`pass-reverse-throw@2x-b2640ed63cd0.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`seat-first-throw@2x-f9cb418f89e8.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`seat-square-knot@2x-3c74c961ece7.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(`set-up-strands@2x-a6457ff604e1.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    k = (e) => {
      let t = Number.isFinite(e.stageIndex) ? Math.round(e.stageIndex) : 0;
      return { stageIndex: Math.min(Math.max(t, 0), 6) };
    };
  }))();
}
var j, M, N, P, F, I;
function L() {
  return (L = e(() => {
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
        { oneX: D },
        { oneX: h },
        { oneX: y },
        { oneX: C },
        { oneX: _ },
        { oneX: x },
        { oneX: T },
      ]),
      (N = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.setUp.title`,
                defaultMessage: `Set up the strands`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.setUp.sentence`,
                defaultMessage: `Hold the orange strand in the left hand and the blue active end in the right hand above the practice pad.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.indexLoop.title`,
                defaultMessage: `Form the index-finger loop`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.indexLoop.sentence`,
                defaultMessage: `Extend the right index finger and cross the blue active end once; keep the orange strand controlled in the left hand.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.passFirst.title`,
                defaultMessage: `Pass the first throw`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.passFirst.sentence`,
                defaultMessage: `Pass the blue active end through the index-finger loop and regrasp it without releasing the orange strand.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.seatFirst.title`,
                defaultMessage: `Seat the first throw`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.seatFirst.sentence`,
                defaultMessage: `Pull both ends with balanced, opposing tension so the single first throw lies flat on the pad.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.middleLoop.title`,
                defaultMessage: `Form the middle-finger loop`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.middleLoop.sentence`,
                defaultMessage: `Keep the first throw seated, extend the right middle finger, and cross the blue active end once in reverse.`,
              }),
            };
          case 5:
            return {
              title: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.passReverse.title`,
                defaultMessage: `Pass the reverse throw`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.passReverse.sentence`,
                defaultMessage: `Pass the blue active end through the reversed middle-finger loop and regrasp it while the first throw stays down.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.seatSquare.title`,
                defaultMessage: `Seat the square knot`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.oneHandedSurgicalKnotTying.stage.seatSquare.sentence`,
                defaultMessage: `Pull both ends evenly in opposing directions so the two reversed single throws lie flat as a square knot.`,
              }),
            };
        }
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = k(e),
          { title: a, sentence: o } = N(n, i);
        return (0, j.jsx)(m, {
          sources: M[i] ?? M[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.oneHandedSurgicalKnotTying.visualizationAriaLabel`,
              defaultMessage: `One-handed surgical knot: {stage}. {instruction}`,
            },
            { stage: a, instruction: o },
          ),
          presentationMode: t,
        });
      }),
      (F = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = k(e),
          { title: i, sentence: a } = N(t, n);
        return (0, j.jsxs)(u, {
          children: [
            (0, j.jsx)(c, { content: i, variant: `title` }),
            (0, j.jsx)(c, { content: a }),
          ],
        });
      }),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = k(e),
          { title: s } = N(i, o);
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.oneHandedSurgicalKnotTying.controlsDescription`,
            defaultMessage: `Move the stage slider to step through the one-handed square-knot sequence.`,
          }),
          children: (0, j.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, j.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.oneHandedSurgicalKnotTying.stageSelectorLabel`,
                    defaultMessage: `Knot-tying stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: 7,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o + 1,
                  onChange: (e) =>
                    n(
                      k({ stageIndex: Math.round(e) - 1 }),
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
L();
export {
  F as OneHandedSurgicalKnotTyingCaption,
  I as OneHandedSurgicalKnotTyingControls,
  P as OneHandedSurgicalKnotTyingVisualization,
};
//# sourceMappingURL=visualization-35b38a177816.js.map
