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
      new URL(`alternate-throws@2x-c3060b600e0d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`capture-first-tail@2x-d048447084b9.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`double-wrap@2x-1d52c31baa50.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `position-ends-and-holder@2x-b2cccf42f14a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `reverse-single-wrap@2x-7bd883371f07.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`seat-first-throw@2x-348cbe4659a2.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(`seat-second-throw@2x-7dfc81ed748b.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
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
        { oneX: x },
        { oneX: y },
        { oneX: _ },
        { oneX: T },
        { oneX: C },
        { oneX: D },
        { oneX: h },
      ]),
      (j = ({ stageIndex: e }) =>
        Math.max(
          0,
          Math.min(A.length - 1, Number.isFinite(e) ? Math.round(e) : 0),
        )),
      (M = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.position.title`,
                defaultMessage: `Position ends and holder`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.position.sentence`,
                defaultMessage: `Place the closed needle holder between the long needle-end and short tail, keeping the needle safely away from the tying hand.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.doubleWrap.title`,
                defaultMessage: `Double-wrap first throw`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.doubleWrap.sentence`,
                defaultMessage: `Wrap the long needle-end twice over the closed holder; the extra turn helps the first throw hold gentle approximation.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.captureFirst.title`,
                defaultMessage: `Grasp and draw short tail through`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.captureFirst.sentence`,
                defaultMessage: `Grasp the short tail close to its tip and draw it through the two wraps, preserving enough tail for the next throw.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.seatFirst.title`,
                defaultMessage: `Seat first throw gently`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.seatFirst.sentence`,
                defaultMessage: `Apply controlled opposing tension until the wound edges meet without puckering, blanching, or cutting into the tissue.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.reverse.title`,
                defaultMessage: `Reverse and single-wrap second throw`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.reverse.sentence`,
                defaultMessage: `Reposition the holder and cross the hands in the opposite direction, making one wrap with the long needle-end.`,
              }),
            };
          case 5:
            return {
              title: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.seatSecond.title`,
                defaultMessage: `Grasp, draw through, and seat second throw`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.seatSecond.sentence`,
                defaultMessage: `Grasp the short tail near its tip, draw it through the single wrap, and seat the reversed throw flat against the first.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.alternate.title`,
                defaultMessage: `Alternate throws to secure knot`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.instrumentSurgicalTie.alternate.sentence`,
                defaultMessage: `Continue alternating single throws so the knot lies flat and secure; the required number depends on the suture material and local guidance.`,
              }),
            };
        }
      }),
      (N = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = j(t),
          { title: a, sentence: o } = M(n, i);
        return (0, k.jsx)(m, {
          sources: A[i] ?? A[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.instrumentSurgicalTie.visualizationAlt`,
              defaultMessage: `Instrument surgical tie: {title}. {sentence}`,
            },
            { title: a, sentence: o },
          ),
          presentationMode: e,
        });
      }),
      (P = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = j(n),
          { title: s } = M(i, o);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.instrumentSurgicalTie.controlsDescription`,
            defaultMessage: `Move the instrument-tie stage slider to step through positioning, the double first wrap, tail capture, gentle seating, the reversed second throw, and alternating flat throws.`,
          }),
          children: (0, k.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, k.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.instrumentSurgicalTie.stageLabel`,
                    defaultMessage: `Instrument tie stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: A.length,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o + 1,
                  onChange: (t) =>
                    e(
                      { stageIndex: Math.round(t) - 1 },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (F = ({ values: e }) => {
        "use forget";
        let { title: t, sentence: n } = M(r(), j(e));
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: t, variant: `title` }),
            (0, k.jsx)(c, { content: n }),
          ],
        });
      }));
  }))();
}
I();
export { F as Caption, P as Controls, N as Visualization };
//# sourceMappingURL=visualization-c7104fb16c57.js.map
