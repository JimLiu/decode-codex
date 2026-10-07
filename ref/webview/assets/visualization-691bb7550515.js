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
        `downward-facing-dog@2x-83c48700c87f.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`forward-fold@2x-7221150f0219.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`halfway-lift@2x-1a17930ebc93.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`plank-and-lower@2x-df87f8a3337f.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`reach-up@2x-deed400e7d5b.webp?as=url`, import.meta.url).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`return-to-standing@2x-26e33d07cade.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(`upward-facing-dog@2x-6085c981d09f.webp?as=url`, import.meta.url)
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
        { oneX: C },
        { oneX: _ },
        { oneX: y },
        { oneX: x },
        { oneX: D },
        { oneX: h },
        { oneX: T },
      ]),
      (j = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(Math.max(Math.round(e.stageIndex), 0), 6)
          : 0,
      })),
      (M = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.reachUp.title`,
                defaultMessage: `Reach up - inhale`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.reachUp.sentence`,
                defaultMessage: `Inhale, ground both feet, and lengthen upward with relaxed shoulders.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.forwardFold.title`,
                defaultMessage: `Forward fold - exhale`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.forwardFold.sentence`,
                defaultMessage: `Exhale and hinge at the hips into a fold; soften the knees to keep the spine comfortable.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.halfwayLift.title`,
                defaultMessage: `Halfway lift - inhale`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.halfwayLift.sentence`,
                defaultMessage: `Inhale, place the hands lightly on the shins, and lengthen the spine forward.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.plankAndLower.title`,
                defaultMessage: `Plank and lower - exhale`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.plankAndLower.sentence`,
                defaultMessage: `Exhale, step back, and lower with hands planted and elbows close; rest the knees down if needed.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.upwardFacingDog.title`,
                defaultMessage: `Upward-facing dog - inhale`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.upwardFacingDog.sentence`,
                defaultMessage: `Inhale, press through hands and feet to open the chest; choose a gentle cobra if needed.`,
              }),
            };
          case 5:
            return {
              title: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.downwardFacingDog.title`,
                defaultMessage: `Downward-facing dog - exhale and hold`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.downwardFacingDog.sentence`,
                defaultMessage: `Exhale, lift the hips, soften the knees, and spread weight through hands and feet; hold for several breaths.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.returnToStanding.title`,
                defaultMessage: `Return to standing`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sunSalutationA.stage.returnToStanding.sentence`,
                defaultMessage: `Step forward, inhale halfway, exhale to fold, then inhale to rise and return to balanced standing.`,
              }),
            };
        }
      }),
      (N = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = j(e),
          { title: a, sentence: o } = M(n, i);
        return (0, k.jsx)(m, {
          sources: A[i],
          alt: n.formatMessage(
            {
              id: `learningBlock.sunSalutationA.visualizationAriaLabel`,
              defaultMessage: `Sun Salutation A: {stage}. {instruction}`,
            },
            { stage: a, instruction: o },
          ),
          presentationMode: t,
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, sentence: i } = M(t, j(e).stageIndex);
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: n, variant: `title` }),
            (0, k.jsx)(c, { content: i }),
          ],
        });
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = j(e),
          { title: s } = M(i, o);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.sunSalutationA.controlsDescription`,
            defaultMessage: `Move the stage slider to follow the seven breath-linked stages of Sun Salutation A.`,
          }),
          children: (0, k.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, k.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.sunSalutationA.stageSelectorLabel`,
                    defaultMessage: `Sun Salutation A stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: A.length,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o + 1,
                  onChange: (e) =>
                    n(
                      j({ stageIndex: Math.round(e) - 1 }),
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
I();
export {
  P as SunSalutationACaption,
  F as SunSalutationAControls,
  N as SunSalutationAVisualization,
};
//# sourceMappingURL=visualization-691bb7550515.js.map
