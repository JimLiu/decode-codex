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
        `check-drainage-and-test@2x-a7c5d75d7d6d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`plunge-with-seal@2x-8a3caf501ade.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`prepare-safely@2x-550bef713153.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`submerge-and-seal@2x-d7588564e010.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      v(),
      b(),
      S(),
      (C = i()),
      (w = [{ oneX: y }, { oneX: x }, { oneX: _ }, { oneX: h }]),
      (T = (e) =>
        Number.isFinite(e)
          ? Math.min(Math.max(Math.round(e), 0), w.length - 1)
          : 0),
      (E = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e.stageIndex),
          a = [
            n.formatMessage({
              id: `learningBlock.plungingAToilet.prepareAlt`,
              defaultMessage: `A gloved person prepares a flange plunger beside an open toilet with the water safely below the rim.`,
            }),
            n.formatMessage({
              id: `learningBlock.plungingAToilet.sealAlt`,
              defaultMessage: `The gloved person lowers a flange plunger into the water at an angle and centers it over the bowl outlet.`,
            }),
            n.formatMessage({
              id: `learningBlock.plungingAToilet.plungeAlt`,
              defaultMessage: `The submerged flange plunger stays sealed to the bowl outlet while the person makes controlled up-and-down strokes.`,
            }),
            n.formatMessage({
              id: `learningBlock.plungingAToilet.checkAlt`,
              defaultMessage: `The person lifts the flange plunger and checks that the water has drained low before a cautious test flush.`,
            }),
          ][i];
        return (0, C.jsx)(m, { sources: w[i], alt: a, presentationMode: t });
      }),
      (D = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = T(e.stageIndex),
          s = [
            i.formatMessage({
              id: `learningBlock.plungingAToilet.prepareStage`,
              defaultMessage: `Prepare safely`,
            }),
            i.formatMessage({
              id: `learningBlock.plungingAToilet.sealStage`,
              defaultMessage: `Submerge and seal`,
            }),
            i.formatMessage({
              id: `learningBlock.plungingAToilet.plungeStage`,
              defaultMessage: `Plunge with the seal`,
            }),
            i.formatMessage({
              id: `learningBlock.plungingAToilet.checkStage`,
              defaultMessage: `Check drainage and test`,
            }),
          ];
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.plungingAToilet.controlsDescription`,
            defaultMessage: `Move the stage slider to step through preparing, sealing, plunging, and checking the toilet.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.plungingAToilet.stageSelectorLabel`,
                  defaultMessage: `Toilet-plunging stage`,
                }),
                ariaValueText: s[o],
                min: 1,
                max: w.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    { stageIndex: T(e - 1) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = T(e.stageIndex),
          i = [
            {
              title: t.formatMessage({
                id: `learningBlock.plungingAToilet.prepareTitle`,
                defaultMessage: `Prepare safely`,
              }),
              sentence: t.formatMessage({
                id: `learningBlock.plungingAToilet.prepareCaption`,
                defaultMessage: `Put on gloves, avoid another flush, and keep enough water to cover the head without nearing the rim.`,
              }),
            },
            {
              title: t.formatMessage({
                id: `learningBlock.plungingAToilet.sealTitle`,
                defaultMessage: `Submerge and seal`,
              }),
              sentence: t.formatMessage({
                id: `learningBlock.plungingAToilet.sealCaption`,
                defaultMessage: `Angle the flange plunger underwater to release air, center it in the outlet, and press gently to seal.`,
              }),
            },
            {
              title: t.formatMessage({
                id: `learningBlock.plungingAToilet.plungeTitle`,
                defaultMessage: `Plunge with the seal`,
              }),
              sentence: t.formatMessage({
                id: `learningBlock.plungingAToilet.plungeCaption`,
                defaultMessage: `Keep the head submerged and sealed; controlled pushes and pulls move water through the outlet to loosen the clog.`,
              }),
            },
            {
              title: t.formatMessage({
                id: `learningBlock.plungingAToilet.checkTitle`,
                defaultMessage: `Check drainage and test`,
              }),
              sentence: t.formatMessage({
                id: `learningBlock.plungingAToilet.checkCaption`,
                defaultMessage: `Lift the plunger and check that the water drains low, then make one cautious test flush.`,
              }),
            },
          ][n];
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: i.title, variant: `title` }),
            (0, C.jsx)(c, { content: i.sentence }),
          ],
        });
      }));
  }))();
}
k();
export {
  O as PlungingAToiletCaption,
  D as PlungingAToiletControls,
  E as PlungingAToiletVisualization,
};
//# sourceMappingURL=visualization-c7e569a93e46.js.map
