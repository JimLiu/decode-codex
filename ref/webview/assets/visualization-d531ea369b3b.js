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
      new URL(`add-filling@2x-ada24696bb17.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`lift-and-tuck@2x-7fd35c6fe1aa.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y = `` + new URL(`slice@2x-49f65157c2c8.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`spread-rice@2x-ce2e195f9f5b.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`tighten-and-seal@2x-3b3f9280c1ab.webp?as=url`, import.meta.url)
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
      (E = [{ oneX: x }, { oneX: h }, { oneX: _ }, { oneX: C }, { oneX: y }]),
      (D = (e) =>
        Number.isFinite(e) ? Math.min(Math.max(Math.round(e ?? 0), 0), 4) : 0),
      (O = (e, t) => {
        switch (D(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.addFilling.title`,
                defaultMessage: `Add filling`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.addFilling.summary`,
                defaultMessage: `Lay a modest, continuous line of cucumber and carrot across the rice so the first turn can enclose it.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.liftAndTuck.title`,
                defaultMessage: `Lift and tuck`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.liftAndTuck.summary`,
                defaultMessage: `Lift the near edge of the mat and tuck the nori and rice over the filling, keeping the far nori strip free.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.tightenAndSeal.title`,
                defaultMessage: `Tighten and seal`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.tightenAndSeal.summary`,
                defaultMessage: `Keep the mat outside the nori, apply gentle, even pressure, and roll onto the bare edge to seal.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.slice.title`,
                defaultMessage: `Slice`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.slice.summary`,
                defaultMessage: `Keep the guiding hand safely away and use a sharp, damp knife to cut clean pieces without crushing the roll.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.spreadRice.title`,
                defaultMessage: `Spread rice`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.rollingSushi.stage.spreadRice.summary`,
                defaultMessage: `Spread rice evenly, leaving a clear rice-free nori strip along the far edge for sealing.`,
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
            id: `learningBlock.rollingSushi.controlsDescription`,
            defaultMessage: `Move the stage slider to step through spreading rice, adding filling, lifting and tucking, tightening and sealing, and slicing the sushi roll.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.rollingSushi.stageSelectorLabel`,
                  defaultMessage: `Sushi-rolling stage`,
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
        });
      }),
      (A = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, subtitle: i } = O(t, e.stageIndex);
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
          { title: a, subtitle: o } = O(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.rollingSushi.visualizationAriaLabel`,
              defaultMessage: `Sushi-rolling sequence: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          );
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: s,
          presentationMode: t,
        });
      }));
  }))();
}
M();
export {
  A as RollingSushiCaption,
  k as RollingSushiControls,
  j as RollingSushiVisualization,
};
//# sourceMappingURL=visualization-d531ea369b3b.js.map
