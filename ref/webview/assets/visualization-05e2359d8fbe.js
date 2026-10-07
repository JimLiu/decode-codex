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
        `attach-pads-and-clear@2x-871fd09aaa26.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`call-and-get-aed@2x-fde3c1428e6c.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `check-and-recognize@2x-638c3312c081.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`compress@2x-218280efb170.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`resume-cpr@2x-e3766c066005.webp?as=url`, import.meta.url).href;
  }))();
}
var T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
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
      (E = [{ oneX: y }, { oneX: _ }, { oneX: x }, { oneX: h }, { oneX: C }]),
      (D = E.length),
      (O = (e) =>
        Number.isFinite(e)
          ? Math.min(Math.max(Math.round(e ?? 0), 0), D - 1)
          : 0),
      (k = (e, t) => {
        switch (O(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.call.title`,
                defaultMessage: `2. Call and get AED`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.call.sentence`,
                defaultMessage: `Call the local emergency number on speaker, send someone for an AED, and start compressions now.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.compress.title`,
                defaultMessage: `3. Compress`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.compress.sentence`,
                defaultMessage: `Stack hands on the center/lower sternum, shoulders over straight arms; push 5-6 cm at 100-120/min with full recoil. Trained rescuers may use 30:2.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.attach.title`,
                defaultMessage: `4. Attach pads and clear`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.attach.sentence`,
                defaultMessage: `Power on the AED; place pads on the bare upper right chest and below the left armpit, then keep everyone clear for analysis or shock.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.resume.title`,
                defaultMessage: `5. Resume CPR`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.resume.sentence`,
                defaultMessage: `Immediately resume centered, straight-arm compressions whether or not a shock was advised; follow AED prompts until help takes over or signs of life return.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.check.title`,
                defaultMessage: `1. Check and recognize`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.adultCprAedSequence.check.sentence`,
                defaultMessage: `Check the scene is safe and the adult is unresponsive; absent, abnormal, or gasping breathing means presume cardiac arrest and act.`,
              }),
            };
        }
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = O(e.stageIndex),
          { title: a, sentence: o } = k(n, i);
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.adultCprAedSequence.visualizationAriaLabel`,
              defaultMessage: `Adult CPR and AED sequence: {stage}. {detail}`,
            },
            { stage: a, detail: o },
          ),
          presentationMode: t,
        });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, sentence: i } = k(t, e.stageIndex);
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: n, variant: `title` }),
            (0, T.jsx)(c, { content: i }),
          ],
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = O(e.stageIndex),
          { title: s } = k(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.adultCprAedSequence.controlsDescription`,
            defaultMessage: `Move the CPR and AED stage slider to step through checking and recognizing, calling and getting an AED, compressing, attaching pads and clearing, and resuming CPR.`,
          }),
          children: (0, T.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, T.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.adultCprAedSequence.stageSelectorLabel`,
                    defaultMessage: `Adult CPR and AED stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: D,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o + 1,
                  onChange: (e) =>
                    n(
                      { stageIndex: O(e - 1) },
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
N();
export {
  j as AdultCprAedSequenceCaption,
  M as AdultCprAedSequenceControls,
  A as AdultCprAedSequenceVisualization,
};
//# sourceMappingURL=visualization-05e2359d8fbe.js.map
