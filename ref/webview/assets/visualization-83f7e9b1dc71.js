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
        `left-over-new-center@2x-7f20ba37f449.webp?as=url`,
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
        `repeat-the-crossings@2x-1ba292aba4ed.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`right-over-center@2x-c05a3d7de3a5.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`secure-the-braid@2x-4ee9e4071b5e.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `separate-three-sections@2x-648aba84ca91.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = [
      `separate-three-sections`,
      `right-over-center`,
      `left-over-new-center`,
      `repeat-the-crossings`,
      `secure-the-braid`,
    ]),
      (E = (e) => {
        let t = Number.isFinite(e.stageIndex) ? Math.round(e.stageIndex) : 0;
        return { stageIndex: Math.min(Math.max(t, 0), T.length - 1) };
      }),
      (D = (e) => T[E(e).stageIndex] ?? T[0]));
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
      O(),
      (k = i()),
      (A = {
        "separate-three-sections": { oneX: C },
        "right-over-center": { oneX: y },
        "left-over-new-center": { oneX: h },
        "repeat-the-crossings": { oneX: _ },
        "secure-the-braid": { oneX: x },
      }),
      (j = (e, t) => {
        switch (t) {
          case `separate-three-sections`:
            return {
              title: e.formatMessage({
                id: `learningBlock.threeStrandBraid.separate.title`,
                defaultMessage: `Separate three sections`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.threeStrandBraid.separate.sentence`,
                defaultMessage: `Divide the detangled hair into three even sections and keep them separate.`,
              }),
            };
          case `right-over-center`:
            return {
              title: e.formatMessage({
                id: `learningBlock.threeStrandBraid.right.title`,
                defaultMessage: `Right over center`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.threeStrandBraid.right.sentence`,
                defaultMessage: `Cross the right section over the center; it becomes the new center.`,
              }),
            };
          case `left-over-new-center`:
            return {
              title: e.formatMessage({
                id: `learningBlock.threeStrandBraid.left.title`,
                defaultMessage: `Left over new center`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.threeStrandBraid.left.sentence`,
                defaultMessage: `Cross the left section over the new center; it becomes the center again.`,
              }),
            };
          case `repeat-the-crossings`:
            return {
              title: e.formatMessage({
                id: `learningBlock.threeStrandBraid.repeat.title`,
                defaultMessage: `Repeat the crossings`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.threeStrandBraid.repeat.sentence`,
                defaultMessage: `Alternate right and left over the new center, keeping the sections and tension even.`,
              }),
            };
          case `secure-the-braid`:
            return {
              title: e.formatMessage({
                id: `learningBlock.threeStrandBraid.secure.title`,
                defaultMessage: `Secure the braid`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.threeStrandBraid.secure.sentence`,
                defaultMessage: `Stop near the ends and wrap a hair elastic around the braid to hold it in place.`,
              }),
            };
        }
      }),
      (M = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = D(t),
          { title: a, sentence: o } = j(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.threeStrandBraid.visualizationAlt`,
              defaultMessage: `Three-strand hair braid, rear view: {title}. {sentence}`,
            },
            { title: a, sentence: o },
          );
        return (0, k.jsx)(m, { sources: A[i], alt: s, presentationMode: e });
      }),
      (N = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = E(n),
          { title: s } = j(i, D(o));
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.threeStrandBraid.controlsDescription`,
            defaultMessage: `Move the braid-stage slider to step through separating, crossing, repeating, and securing a basic three-strand braid.`,
          }),
          children: (0, k.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, k.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.threeStrandBraid.stageLabel`,
                    defaultMessage: `Braid stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: T.length,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o.stageIndex + 1,
                  onChange: (t) =>
                    e(
                      E({ stageIndex: t - 1 }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let { title: t, sentence: n } = j(r(), D(e));
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: t, variant: `title` }),
            (0, k.jsx)(c, { content: n }),
          ],
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-83f7e9b1dc71.js.map
