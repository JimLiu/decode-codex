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
      new URL(`check-readiness@2x-433d59373e7b.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ = `` + new URL(`fold@2x-7e57c4563ccd.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`gather-dough@2x-f55b2dd3b513.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`push-and-stretch@2x-a94d195544ee.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`turn-and-repeat@2x-6f51e6232d24.webp?as=url`, import.meta.url)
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
      (E = [{ oneX: y }, { oneX: _ }, { oneX: x }, { oneX: C }, { oneX: h }]),
      (D = (e) =>
        Number.isFinite(e) ? Math.min(Math.max(Math.round(e), 0), 4) : 0),
      (O = (e, t) => {
        switch (D(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.fold.title`,
                defaultMessage: `Fold`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.fold.sentence`,
                defaultMessage: `Bring the far edge toward you, folding the dough back over itself.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.push.title`,
                defaultMessage: `Push and stretch`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.push.sentence`,
                defaultMessage: `Push away with the heel of your hand so the dough stretches, not flattens.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.turn.title`,
                defaultMessage: `Turn and repeat`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.turn.sentence`,
                defaultMessage: `Give the dough a quarter-turn, then repeat the fold-and-push rhythm.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.check.title`,
                defaultMessage: `Check readiness`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.check.sentence`,
                defaultMessage: `A small piece stretches thin without tearing when the dough is smooth and elastic; use this cue instead of a timer.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.gather.title`,
                defaultMessage: `Gather dough`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.kneadingDough.stage.gather.sentence`,
                defaultMessage: `Gather the rough, slightly tacky dough; use only enough bench flour to prevent sticking.`,
              }),
            };
        }
      }),
      (k = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e.stageIndex),
          { title: s } = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.kneadingDough.controls.description`,
            defaultMessage: `Move the kneading-stage slider to follow the fold, push, turn, and readiness sequence.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.kneadingDough.controls.stageLabel`,
                  defaultMessage: `Kneading stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: 5,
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
        });
      }),
      (A = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, sentence: i } = O(t, e.stageIndex);
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: n, variant: `title` }),
            (0, T.jsx)(c, { content: i }),
          ],
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e.stageIndex),
          { title: a, sentence: o } = O(n, i);
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.kneadingDough.visualization.ariaLabel`,
              defaultMessage: `Hand-kneading sequence: {stage}. {action}`,
            },
            { stage: a, action: o },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
M();
export { A as Caption, k as Controls, j as Visualization };
//# sourceMappingURL=visualization-39342d38e884.js.map
