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
      new URL(`align-and-stack@2x-9c1d628a152d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`cut-matchsticks@2x-cb9dbf4f5b69.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`slice-even-planks@2x-d251d8660eda.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`square-the-section@2x-f5795519aac0.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`trim-and-stabilize@2x-f83ea3ea7d6e.webp?as=url`, import.meta.url)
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
      (E = [{ oneX: C }, { oneX: x }, { oneX: y }, { oneX: h }, { oneX: _ }]),
      (D = (e) =>
        Number.isFinite(e) ? Math.min(Math.max(Math.round(e), 0), 4) : 0),
      (O = (e, t) => {
        switch (D(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.square.title`,
                defaultMessage: `Square the section`,
              }),
              detail: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.square.detail`,
                defaultMessage: `Rest the carrot on its flat face and trim the sides into a stable rectangular section.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.planks.title`,
                defaultMessage: `Slice even planks`,
              }),
              detail: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.planks.detail`,
                defaultMessage: `Cut lengthwise into even, roughly 3 mm planks, with curled fingertips safely behind the blade.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.stack.title`,
                defaultMessage: `Align and stack`,
              }),
              detail: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.stack.detail`,
                defaultMessage: `Align the flat planks into a low, steady stack so their long edges stay flush.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.matchsticks.title`,
                defaultMessage: `Cut matchsticks`,
              }),
              detail: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.matchsticks.detail`,
                defaultMessage: `Cut lengthwise at the same spacing for uniform, roughly 3 mm-square matchsticks that cook evenly.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.trim.title`,
                defaultMessage: `Trim and stabilize`,
              }),
              detail: e.formatMessage({
                id: `learningBlock.julienneKnifeCut.stage.trim.detail`,
                defaultMessage: `Trim the carrot into short lengths and slice a flat resting face so it cannot roll.`,
              }),
            };
        }
      }),
      (k = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, detail: i } = O(t, e.stage);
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
          o = D(e.stage),
          { title: s } = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.julienneKnifeCut.controls.description`,
            defaultMessage: `Move the stage slider to step through the five julienne knife-cut stages.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.julienneKnifeCut.controls.stageAria`,
                  defaultMessage: `Julienne stage`,
                }),
                ariaValueText: s,
                min: 0,
                max: 4,
                step: 1,
                sliderStyle: `stepped`,
                showValueInput: !1,
                value: o,
                onChange: (e) =>
                  n(
                    { stage: D(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e.stage),
          { title: a, detail: o } = O(n, i),
          s = E[i] ?? E[0],
          c = n.formatMessage(
            {
              id: `learningBlock.julienneKnifeCut.visualizationAria`,
              defaultMessage: `Julienne knife-cut sequence: {title}. {detail}`,
            },
            { title: a, detail: o },
          );
        return (0, T.jsx)(m, { sources: s, alt: c, presentationMode: t });
      }));
  }))();
}
M();
export {
  k as JulienneKnifeCutCaption,
  A as JulienneKnifeCutControls,
  j as JulienneKnifeCutVisualization,
};
//# sourceMappingURL=visualization-ea8b6e8c0442.js.map
