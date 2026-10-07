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
      new URL(`check-missed-areas@2x-62ad94d67cbf.png?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`dispense-enough@2x-408d05b66734.png?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` + new URL(`prepare@2x-7c055a3d7c8c.png?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` + new URL(`reapply@2x-5ea7d0dcc163.png?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`spread-evenly@2x-5eb2aaf84866.png?as=url`, import.meta.url).href;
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
      (E = [{ oneX: y }, { oneX: _ }, { oneX: C }, { oneX: h }, { oneX: x }]),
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
                id: `learningBlock.applyingSunscreen.stage.dispenseEnough.title`,
                defaultMessage: `Dispense enough`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.applyingSunscreen.stage.dispenseEnough.sentence`,
                defaultMessage: `Use enough for all exposed skin, not a tiny dab: adults need about one ounce for the body and at least one teaspoon for the face.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingSunscreen.stage.spreadEvenly.title`,
                defaultMessage: `Spread evenly`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.applyingSunscreen.stage.spreadEvenly.sentence`,
                defaultMessage: `Rub the lotion over every area clothing leaves uncovered until the visible patches become an even layer.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingSunscreen.stage.checkMissedAreas.title`,
                defaultMessage: `Check missed areas`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.applyingSunscreen.stage.checkMissedAreas.sentence`,
                defaultMessage: `Cover the ears, neck, legs, and tops of the feet, and ask for help reaching the back.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingSunscreen.stage.reapply.title`,
                defaultMessage: `Reapply`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.applyingSunscreen.stage.reapply.sentence`,
                defaultMessage: `Reapply every two hours outdoors and immediately after swimming or sweating; one application does not last all day.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.applyingSunscreen.stage.prepare.title`,
                defaultMessage: `Prepare`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.applyingSunscreen.stage.prepare.sentence`,
                defaultMessage: `Apply broad-spectrum, water-resistant SPF 30+ to dry skin about 15 minutes before going outdoors; keep using shade and protective clothing.`,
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
              id: `learningBlock.applyingSunscreen.visualizationAriaLabel`,
              defaultMessage: `Applying sunscreen: {stage}. {detail}`,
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
            id: `learningBlock.applyingSunscreen.controlsDescription`,
            defaultMessage: `Move the routine-stage slider to step through preparing, dispensing enough, spreading evenly, checking missed areas, and reapplying sunscreen.`,
          }),
          children: (0, T.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, T.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.applyingSunscreen.stageSelectorLabel`,
                    defaultMessage: `Sunscreen routine stage`,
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
  j as ApplyingSunscreenCaption,
  M as ApplyingSunscreenControls,
  A as ApplyingSunscreenVisualization,
};
//# sourceMappingURL=visualization-7603719a235c.js.map
