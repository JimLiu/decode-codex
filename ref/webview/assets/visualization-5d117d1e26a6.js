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
    h = `` + new URL(`dry@2x-324bf8cd7bc6.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(
        `fingers-and-fingertips@2x-ab064c6989d5.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`palms-and-backs@2x-28d48d89525d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x = `` + new URL(`rinse@2x-f04558d4eb3c.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C = `` + new URL(`soap@2x-5e908e4a5f97.webp?as=url`, import.meta.url).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` + new URL(`thumbs@2x-a2b8e0166eab.webp?as=url`, import.meta.url).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D = `` + new URL(`wet@2x-59b7790302c8.webp?as=url`, import.meta.url).href;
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
        { oneX: D },
        { oneX: C },
        { oneX: y },
        { oneX: _ },
        { oneX: T },
        { oneX: x },
        { oneX: h },
      ]),
      (j = ({ stageIndex: e }) => {
        let t = Number.isFinite(e) ? Math.round(e) : 0;
        return Math.max(0, Math.min(A.length - 1, t));
      }),
      (M = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.handwashing.stage.wet`,
                defaultMessage: `Wet`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.handwashing.summary.wet`,
                defaultMessage: `Wet both hands with clean running water.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.handwashing.stage.soap`,
                defaultMessage: `Soap`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.handwashing.summary.soap`,
                defaultMessage: `Apply soap and build a lather over both hands.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.handwashing.stage.palmsAndBacks`,
                defaultMessage: `Palms and backs`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.handwashing.summary.palmsAndBacks`,
                defaultMessage: `Rub soapy palms and backs of both hands as part of the roughly 20-second scrub.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.handwashing.stage.fingersAndFingertips`,
                defaultMessage: `Fingers and fingertips`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.handwashing.summary.fingersAndFingertips`,
                defaultMessage: `Interlace soapy fingers, then rub fingertips and under nails in the opposite palm.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.handwashing.stage.thumbs`,
                defaultMessage: `Thumbs`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.handwashing.summary.thumbs`,
                defaultMessage: `Wrap the soapy opposite hand around each thumb and rub thoroughly.`,
              }),
            };
          case 5:
            return {
              title: e.formatMessage({
                id: `learningBlock.handwashing.stage.rinse`,
                defaultMessage: `Rinse`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.handwashing.summary.rinse`,
                defaultMessage: `Rinse both hands under clean running water to wash away soap and loosened dirt.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.handwashing.stage.dry`,
                defaultMessage: `Dry`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.handwashing.summary.dry`,
                defaultMessage: `Dry both hands completely with a clean towel.`,
              }),
            };
        }
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = j(e),
          { title: s } = M(i, o);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.handwashing.controlsDescription`,
            defaultMessage: `Move the handwashing stage slider to step through the seven handwashing actions.`,
          }),
          children: (0, k.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.handwashing.stageSelector`,
                  defaultMessage: `Handwashing stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: A.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    { stageIndex: j({ stageIndex: e - 1 }) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, summary: i } = M(t, j(e));
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: n, variant: `title` }),
            (0, k.jsx)(c, { content: i }),
          ],
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = j(e),
          { title: a, summary: o } = M(n, i),
          s = A[i] ?? A[0];
        return (0, k.jsx)(m, {
          sources: s,
          alt: n.formatMessage(
            {
              id: `learningBlock.handwashing.visualizationAlt`,
              defaultMessage: `Handwashing sequence: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
I();
export {
  P as HandwashingCaption,
  N as HandwashingControls,
  F as HandwashingVisualization,
};
//# sourceMappingURL=visualization-5d117d1e26a6.js.map
