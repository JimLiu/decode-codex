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
      new URL(`apply-bead@2x-1188cf0b8d1a.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`prepare-gun@2x-a0c6480ee9d3.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`prepare-joint@2x-ffb18717ba4e.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`tool-and-finish@2x-32207ae4dfe4.webp?as=url`, import.meta.url)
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
      (w = [`prepare-joint`, `prepare-gun`, `apply-bead`, `tool-finish`]),
      (T = [{ oneX: y }, { oneX: _ }, { oneX: h }, { oneX: x }]),
      (E = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(w.length - 1, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (D = (e, t) => {
        switch (t) {
          case `prepare-joint`:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingCaulk.stage.prepareJoint.title`,
                defaultMessage: `Prepare the joint`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.applyingCaulk.stage.prepareJoint.sentence`,
                defaultMessage: `Remove failed caulk and debris, clean and dry the seam, and mask both edges without covering the gap.`,
              }),
            };
          case `prepare-gun`:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingCaulk.stage.prepareGun.title`,
                defaultMessage: `Prepare the gun`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.applyingCaulk.stage.prepareGun.sentence`,
                defaultMessage: `Cut a small nozzle opening suited to the gap, puncture the inner seal if present, and position the tip at the seam.`,
              }),
            };
          case `apply-bead`:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingCaulk.stage.applyBead.title`,
                defaultMessage: `Apply the bead`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.applyingCaulk.stage.applyBead.sentence`,
                defaultMessage: `Keep the nozzle against the seam and move steadily with even pressure so one continuous bead fills the joint.`,
              }),
            };
          case `tool-finish`:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingCaulk.stage.toolFinish.title`,
                defaultMessage: `Tool and finish`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.applyingCaulk.stage.toolFinish.sentence`,
                defaultMessage: `Tool into both sides, remove excess and tape while fresh, then follow the label for cleanup and cure time.`,
              }),
            };
        }
      }),
      (O = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = E(e),
          { title: a, sentence: o } = D(n, w[i]);
        return (0, C.jsx)(m, {
          sources: T[i],
          alt: n.formatMessage(
            {
              id: `learningBlock.applyingCaulk.visualizationAlt`,
              defaultMessage: `Applying caulk sequence: {title}. {sentence}`,
            },
            { title: a, sentence: o },
          ),
          presentationMode: t,
        });
      }),
      (k = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = E(e),
          { title: s } = D(i, w[o]);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.applyingCaulk.controlsDescription`,
            defaultMessage: `Move the slider to step through the four stages of applying caulk to a small household joint.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.applyingCaulk.stageSelectorLabel`,
                  defaultMessage: `Caulking stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: w.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    E({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = E(e),
          { title: i, sentence: a } = D(t, w[n]);
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: i, variant: `title` }),
            (0, C.jsx)(c, { content: a }),
          ],
        });
      }));
  }))();
}
j();
export {
  A as ApplyingCaulkCaption,
  k as ApplyingCaulkControls,
  O as ApplyingCaulkVisualization,
};
//# sourceMappingURL=visualization-ed7a22e7f2cb.js.map
