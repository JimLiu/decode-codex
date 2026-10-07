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
      new URL(`check-the-swaddle@2x-a40fdcf81769.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`finish-the-bottom@2x-a8a5b7b071ac.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`position-the-baby@2x-d1fadc56a621.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `prepare-the-blanket@2x-1010bf149d25.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`wrap-first-side@2x-4f674ad6a72a.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`wrap-second-side@2x-f2df7006771b.webp?as=url`, import.meta.url)
        .href;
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
        { oneX: x },
        { oneX: y },
        { oneX: C },
        { oneX: T },
        { oneX: _ },
        { oneX: h },
      ]),
      (k = ({ stageIndex: e }) => {
        let t = Number.isFinite(e) ? Math.round(e) : 0;
        return Math.max(0, Math.min(O.length - 1, t));
      }),
      (A = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.swaddlingABaby.stage.prepare`,
                defaultMessage: `Prepare the blanket`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.swaddlingABaby.summary.prepare`,
                defaultMessage: `Lay a thin square blanket like a diamond and fold the top corner down.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.swaddlingABaby.stage.position`,
                defaultMessage: `Position the baby`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.swaddlingABaby.summary.position`,
                defaultMessage: `Place the newborn face-up and centered, with the head above the fold and shoulders just below it.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.swaddlingABaby.stage.firstSide`,
                defaultMessage: `Wrap and tuck first side`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.swaddlingABaby.summary.firstSide`,
                defaultMessage: `With the first arm alongside the body, bring that corner across the chest and tuck it underneath.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.swaddlingABaby.stage.secondSide`,
                defaultMessage: `Wrap and tuck second side`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.swaddlingABaby.summary.secondSide`,
                defaultMessage: `With the other arm alongside the body, bring the second corner across and tuck it underneath, keeping the neck clear.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.swaddlingABaby.stage.finishBottom`,
                defaultMessage: `Loosely finish the bottom`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.swaddlingABaby.summary.finishBottom`,
                defaultMessage: `Fold and tuck the bottom loosely, leaving a roomy pouch so the hips and knees can bend up and out.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.swaddlingABaby.stage.check`,
                defaultMessage: `Check the swaddle`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.swaddlingABaby.summary.check`,
                defaultMessage: `Keep the face clear, fit two or three fingers at the chest, and leave hips free; back sleep only, and stop at any sign of rolling.`,
              }),
            };
        }
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = k(e),
          { title: s } = A(i, o);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.swaddlingABaby.controlsDescription`,
            defaultMessage: `Move the swaddling stage slider to step through the six folds, tucks, and safety check.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.swaddlingABaby.stageSelector`,
                  defaultMessage: `Swaddling stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: O.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    { stageIndex: k({ stageIndex: e - 1 }) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, summary: i } = A(t, k(e));
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: n, variant: `title` }),
            (0, D.jsx)(c, { content: i }),
          ],
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = k(e),
          { title: a, summary: o } = A(n, i),
          s = O[i] ?? O[0];
        return (0, D.jsx)(m, {
          sources: s,
          alt: n.formatMessage(
            {
              id: `learningBlock.swaddlingABaby.visualizationAriaLabel`,
              defaultMessage: `Swaddling sequence: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
P();
export {
  M as SwaddlingCaption,
  j as SwaddlingControls,
  N as SwaddlingVisualization,
};
//# sourceMappingURL=visualization-a0696f5c9232.js.map
