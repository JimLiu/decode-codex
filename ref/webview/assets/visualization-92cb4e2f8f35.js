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
      new URL(`lower-together@2x-cf303dac8533.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`press-back-up@2x-d96c8ce6a6d9.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`reach-the-bottom@2x-be8f442db9db.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`set-the-plank@2x-9e4b1de7b2a5.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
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
      (w = [{ oneX: x }, { oneX: h }, { oneX: y }, { oneX: _ }]),
      (T = w.length),
      (E = (e) =>
        Number.isFinite(e)
          ? Math.min(Math.max(Math.round(e ?? 0), 0), T - 1)
          : 0),
      (D = (e, t) => {
        switch (E(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.pushUpForm.stage.lowerTogether.title`,
                defaultMessage: `Lower together`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.pushUpForm.stage.lowerTogether.sentence`,
                defaultMessage: `Bend your elbows comfortably as your chest, hips, and legs lower together.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.pushUpForm.stage.reachTheBottom.title`,
                defaultMessage: `Reach the bottom`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.pushUpForm.stage.reachTheBottom.sentence`,
                defaultMessage: `Bring your chest close to the floor with elbows about 90 degrees; keep your neck and hips in line.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.pushUpForm.stage.pressBackUp.title`,
                defaultMessage: `Press back up`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.pushUpForm.stage.pressBackUp.sentence`,
                defaultMessage: `Press through your palms and straighten your arms, raising your whole body together without bouncing.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.pushUpForm.stage.setThePlank.title`,
                defaultMessage: `Set the plank`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.pushUpForm.stage.setThePlank.sentence`,
                defaultMessage: `Set palms below your shoulders, ground your toes, and brace a straight line from head to heels.`,
              }),
            };
        }
      }),
      (O = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = E(e.stageIndex),
          { title: a, sentence: o } = D(n, i);
        return (0, C.jsx)(m, {
          sources: w[i] ?? w[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.pushUpForm.visualizationAriaLabel`,
              defaultMessage: `Standard floor push-up: {stage}. {detail}`,
            },
            { stage: a, detail: o },
          ),
          presentationMode: t,
        });
      }),
      (k = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, sentence: i } = D(t, e.stageIndex);
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: n, variant: `title` }),
            (0, C.jsx)(c, { content: i }),
          ],
        });
      }),
      (A = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = E(e.stageIndex),
          { title: s } = D(i, o);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.pushUpForm.controlsDescription`,
            defaultMessage: `Move the push-up stage slider to step through setting the plank, lowering together, reaching the bottom, and pressing back up.`,
          }),
          children: (0, C.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, C.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.pushUpForm.stageSelectorLabel`,
                    defaultMessage: `Push-up stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: T,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o + 1,
                  onChange: (e) =>
                    n(
                      { stageIndex: E(e - 1) },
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
j();
export {
  k as PushUpFormCaption,
  A as PushUpFormControls,
  O as PushUpFormVisualization,
};
//# sourceMappingURL=visualization-92cb4e2f8f35.js.map
