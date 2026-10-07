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
      new URL(`anchor-lower@2x-f251c0625284.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`grip-food@2x-3810891ffc1d.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`open-tips@2x-df23fa95a9f3.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`place-upper@2x-e05ff961ab87.webp?as=url`, import.meta.url).href;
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
      (w = [{ oneX: h }, { oneX: x }, { oneX: y }, { oneX: _ }]),
      (T = (e) =>
        Number.isFinite(e) ? Math.min(3, Math.max(0, Math.round(e))) : 0),
      (E = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.usingChopsticks.stage.placeUpper`,
              defaultMessage: `Place upper stick`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.usingChopsticks.stage.openTips`,
              defaultMessage: `Open tips`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.usingChopsticks.stage.gripFood`,
              defaultMessage: `Grip food`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.usingChopsticks.stage.anchorLower`,
              defaultMessage: `Anchor lower stick`,
            });
        }
      }),
      (D = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.usingChopsticks.caption.placeUpper`,
              defaultMessage: `Hold the upper stick like a pencil with your thumb, index, and middle finger; keep the tips even.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.usingChopsticks.caption.openTips`,
              defaultMessage: `Move your index and middle fingers to raise the upper stick; the lower stick stays still.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.usingChopsticks.caption.gripFood`,
              defaultMessage: `Bring the aligned tips together and gently pinch the food; do not cross or stab with the sticks.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.usingChopsticks.caption.anchorLower`,
              defaultMessage: `Rest the lower stick at your thumb base and against your ring finger; keep your hand relaxed.`,
            });
        }
      }),
      (O = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e.stageIndex),
          a = w[i] ?? w[0],
          o = n.formatMessage(
            {
              id: `learningBlock.usingChopsticks.visualization.aria`,
              defaultMessage: `{stage}. {sentence}`,
            },
            { stage: E(n, i), sentence: D(n, i) },
          );
        return (0, C.jsx)(m, { sources: a, alt: o, presentationMode: t });
      }),
      (k = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = T(e.stageIndex);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.usingChopsticks.controls.help`,
            defaultMessage: `Move through the four chopstick grip and pickup stages.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: o,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.usingChopsticks.controls.stage`,
                  defaultMessage: `Chopstick grip stage`,
                }),
                ariaValueText: E(i, o),
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, stageIndex: T(e) }),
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
          n = T(e.stageIndex);
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: E(t, n), variant: `title` }),
            (0, C.jsx)(c, { content: D(t, n) }),
          ],
        });
      }));
  }))();
}
j();
export { A as Caption, k as Controls, O as Visualization };
//# sourceMappingURL=visualization-c61542f317fb.js.map
