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
      new URL(`align-and-lower@2x-84bc526e82c9.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`clean-and-dedust@2x-b46294d9840e.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `clear-remaining-air@2x-af089af051bb.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`peel-backing@2x-53c7625c4e17.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`start-adhesion@2x-4e726ec642f3.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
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
      (E = [{ oneX: _ }, { oneX: x }, { oneX: h }, { oneX: C }, { oneX: y }]),
      (D = (e) =>
        Math.min(
          E.length - 1,
          Math.max(0, Number.isFinite(e) ? Math.round(e ?? 0) : 0),
        )),
      (O = (e, t) => {
        switch (D(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.peelBacking.title`,
                defaultMessage: `Peel backing`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.peelBacking.summary`,
                defaultMessage: `Peel the backing away while holding the edges; keep fingers and new dust off the adhesive.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.alignAndLower.title`,
                defaultMessage: `Align and lower`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.alignAndLower.summary`,
                defaultMessage: `Match the cutouts and even margins, then gently lower the protector without sliding it.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.startAdhesion.title`,
                defaultMessage: `Start adhesion`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.startAdhesion.summary`,
                defaultMessage: `Press lightly at the center and let adhesion spread smoothly toward the edges.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.clearAir.title`,
                defaultMessage: `Clear remaining air`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.clearAir.summary`,
                defaultMessage: `Sweep free air to the nearest edge; a dust-centered bubble needs the speck removed, not harder pressure.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.cleanAndDedust.title`,
                defaultMessage: `Clean and de-dust`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.applyingScreenProtector.stage.cleanAndDedust.summary`,
                defaultMessage: `Wipe away fingerprints, dry with the cloth, and lift every last speck before exposing adhesive.`,
              }),
            };
        }
      }),
      (k = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, summary: i } = O(t, e.stageIndex);
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: n, variant: `title` }),
            (0, T.jsx)(c, { content: i }),
          ],
        });
      }),
      (A = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e.stageIndex),
          { title: s } = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.applyingScreenProtector.controlsDescription`,
            defaultMessage: `Move the installation-stage slider to step through cleaning, peeling, aligning, adhesion, and clearing air.`,
          }),
          children: (0, T.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, T.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.applyingScreenProtector.stageSelectorLabel`,
                    defaultMessage: `Installation stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: E.length,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o + 1,
                  onChange: (e) =>
                    n(
                      { stageIndex: D(e - 1) },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e.stageIndex),
          { title: a, summary: o } = O(n, i);
        return (0, T.jsx)(m, {
          sources: E[i],
          alt: n.formatMessage(
            {
              id: `learningBlock.applyingScreenProtector.visualizationAriaLabel`,
              defaultMessage: `Screen-protector installation: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
M();
export {
  k as ScreenProtectorCaption,
  A as ScreenProtectorControls,
  j as ScreenProtectorVisualization,
};
//# sourceMappingURL=visualization-6d937b3efaf5.js.map
