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
      new URL(`approach-dribble@2x-7491adc0d917.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`balanced-landing@2x-c90a3a3e34fb.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`gather-right-step@2x-cfcb91510541.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `left-foot-plant-knee-drive@2x-3bdf2dabea2b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `release-off-backboard@2x-b076f8b4dc5e.webp?as=url`,
        import.meta.url,
      ).href;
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
      (E = [{ oneX: h }, { oneX: y }, { oneX: x }, { oneX: C }, { oneX: _ }]),
      (D = (e) =>
        Number.isFinite(e)
          ? Math.min(Math.max(Math.round(e ?? 0), 0), E.length - 1)
          : 0),
      (O = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.gather.title`,
                defaultMessage: `Gather and right step`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.gather.summary`,
                defaultMessage: `Gather the ball with both hands as your right, outside foot steps forward.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.plant.title`,
                defaultMessage: `Left-foot plant and knee drive`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.plant.summary`,
                defaultMessage: `Plant your left, inside foot, drive your right knee up, and bring the ball upward.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.release.title`,
                defaultMessage: `Release off backboard`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.release.summary`,
                defaultMessage: `Extend your right hand and softly bank the ball off the upper-right part of the square.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.landing.title`,
                defaultMessage: `Balanced landing`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.landing.summary`,
                defaultMessage: `Land softly with your knees bent as the ball drops through the hoop.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.approach.title`,
                defaultMessage: `Approach dribble`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.basketballLayup.stage.approach.summary`,
                defaultMessage: `Dribble under control on the right side with your eyes on the backboard square.`,
              }),
            };
        }
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e.stageIndex),
          a = O(n, i);
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.basketballLayup.visualizationAriaLabel`,
              defaultMessage: `Right-side basketball layup: {stage}. {summary}`,
            },
            { stage: a.title, summary: a.summary },
          ),
          presentationMode: t,
        });
      }),
      (A = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e.stageIndex),
          s = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.basketballLayup.controlsDescription`,
            defaultMessage: `Move the layup-stage slider to step forward or backward through the right-side layup.`,
          }),
          children: (0, T.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, T.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.basketballLayup.stageSelectorLabel`,
                    defaultMessage: `Layup stage`,
                  }),
                  ariaValueText: s.title,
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
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = O(t, D(e.stageIndex));
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: n.title, variant: `title` }),
            (0, T.jsx)(c, { content: n.summary }),
          ],
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-14c93f5422d6.js.map
