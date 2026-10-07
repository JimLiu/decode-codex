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
      new URL(`alternate-loops@2x-aa3942e9e95e.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`over-loop@2x-7f167872e3a0.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`secure-coil@2x-f49c0febe78a.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x = `` + new URL(`start@2x-acfbcc4b2d25.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`under-loop@2x-cb1dbc84cd83.webp?as=url`, import.meta.url).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T = (e) => {
      let t = Number.isFinite(e.stageIndex) ? Math.round(e.stageIndex) : 0;
      return { stageIndex: Math.min(Math.max(t, 0), 4) };
    };
  }))();
}
var D, O, k, A, j, M;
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
      E(),
      (D = i()),
      (O = [{ oneX: x }, { oneX: _ }, { oneX: C }, { oneX: h }, { oneX: y }]),
      (k = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.over.title`,
                defaultMessage: `Over loop`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.over.summary`,
                defaultMessage: `Draw back a generous loop with your working thumb toward the connector, then place it in your receiving hand.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.under.title`,
                defaultMessage: `Under loop`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.under.summary`,
                defaultMessage: `Turn your working thumb the opposite way and gently bring the next equal-size loop under without forcing a kink.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.alternate.title`,
                defaultMessage: `Alternate loops`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.alternate.summary`,
                defaultMessage: `Repeat over, then under with the same loose loop size so successive turns counteract instead of building up twist.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.secure.title`,
                defaultMessage: `Secure coil`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.secure.summary`,
                defaultMessage: `Fasten a reusable strap gently around the relaxed coil; the alternating loops can pay out smoothly without accumulated twists or tangles.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.start.title`,
                defaultMessage: `Start`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.overUnderCableWrapping.stage.start.summary`,
                defaultMessage: `Hold the unplugged connector in your receiving hand with the free cable pointing away, leaving room for comfortable, loose loops.`,
              }),
            };
        }
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = T(e),
          { title: a, subtitle: o } = k(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.overUnderCableWrapping.visualizationAriaLabel`,
              defaultMessage: `Over-under cable wrapping: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          );
        return (0, D.jsx)(m, {
          sources: O[i] ?? O[0],
          alt: s,
          presentationMode: t,
        });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = T(e),
          { title: i, subtitle: a } = k(t, n);
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: i, variant: `title` }),
            (0, D.jsx)(c, { content: a }),
          ],
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = T(e),
          { title: s } = k(i, o);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.overUnderCableWrapping.controlsDescription`,
            defaultMessage: `Move the stage slider to inspect each hand and cable position in the over-under wrapping sequence.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.overUnderCableWrapping.stageSelectorLabel`,
                  defaultMessage: `Cable-wrapping stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: 5,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    T({ stageIndex: Math.round(e) - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
N();
export {
  j as OverUnderCableWrappingCaption,
  M as OverUnderCableWrappingControls,
  A as OverUnderCableWrappingVisualization,
};
//# sourceMappingURL=visualization-d14607c60356.js.map
