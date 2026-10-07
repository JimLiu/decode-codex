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
      new URL(`roll-tightly@2x-9756e270ccfe.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`separate-ribbons@2x-2c16afbafc27.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`slice-crosswise@2x-b41df2bcbb6d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`stack-leaves@2x-6ab69fe2b28f.webp?as=url`, import.meta.url).href;
  }))();
}
var C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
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
      (T = (e) =>
        Number.isFinite(e.stageIndex)
          ? Math.min(w.length - 1, Math.max(0, Math.round(e.stageIndex)))
          : 0),
      (E = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.chiffonadeHerbs.stage.roll.title`,
                defaultMessage: `Roll tightly`,
              }),
              detail: e.formatMessage({
                id: `learningBlock.chiffonadeHerbs.stage.roll.detail`,
                defaultMessage: `Roll the aligned leaves lengthwise into a compact bundle so every layer stays together.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.chiffonadeHerbs.stage.slice.title`,
                defaultMessage: `Slice crosswise`,
              }),
              detail: e.formatMessage({
                id: `learningBlock.chiffonadeHerbs.stage.slice.detail`,
                defaultMessage: `Curl the guiding fingertips away from the blade, then make thin, even cuts across the roll.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.chiffonadeHerbs.stage.ribbons.title`,
                defaultMessage: `Separate ribbons`,
              }),
              detail: e.formatMessage({
                id: `learningBlock.chiffonadeHerbs.stage.ribbons.detail`,
                defaultMessage: `Gently release the cut layers; the crosswise slices open into long, thin ribbons.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.chiffonadeHerbs.stage.stack.title`,
                defaultMessage: `Stack leaves`,
              }),
              detail: e.formatMessage({
                id: `learningBlock.chiffonadeHerbs.stage.stack.detail`,
                defaultMessage: `Align a few dry, broad leaves, placing larger leaves underneath and removing tough stems.`,
              }),
            };
        }
      }),
      (D = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e),
          { title: a, detail: o } = E(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.chiffonadeHerbs.visualizationAriaLabel`,
              defaultMessage: `Chiffonade sequence: {stage}. {detail}`,
            },
            { stage: a, detail: o },
          );
        return (0, C.jsx)(m, {
          sources: w[i] ?? w[0],
          alt: s,
          presentationMode: t,
        });
      }),
      (O = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = T(e),
          { title: s } = E(i, o);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.chiffonadeHerbs.controlsDescription`,
            defaultMessage: `Move the step slider to inspect how broad herb leaves become a chiffonade.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.chiffonadeHerbs.stageSelectorLabel`,
                  defaultMessage: `Chiffonade step`,
                }),
                ariaValueText: s,
                min: 1,
                max: 4,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    { stageIndex: Math.round(e) - 1 },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, detail: i } = E(t, T(e));
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: n, variant: `title` }),
            (0, C.jsx)(c, { content: i }),
          ],
        });
      }));
  }))();
}
A();
export {
  k as ChiffonadeCaption,
  O as ChiffonadeControls,
  D as ChiffonadeVisualization,
};
//# sourceMappingURL=visualization-8a660daa4228.js.map
