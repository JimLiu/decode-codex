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
      new URL(`add-coarse-grounds@2x-fa6c7be78ca2.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`pour-and-stir@2x-e87b60e92bbe.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`pour-and-serve@2x-b5b2eb8940ae.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`plunge-slowly@2x-5ee693629844.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C = `` + new URL(`steep@2x-364e3babb8b6.webp?as=url`, import.meta.url).href;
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
      (E = [{ oneX: h }, { oneX: _ }, { oneX: C }, { oneX: x }, { oneX: y }]),
      (D = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(4, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (O = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.stage.pourAndStir`,
              defaultMessage: `Pour and stir`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.stage.steep`,
              defaultMessage: `Steep`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.stage.plungeSlowly`,
              defaultMessage: `Plunge slowly`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.stage.pourAndServe`,
              defaultMessage: `Pour and serve`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.stage.addCoarseGrounds`,
              defaultMessage: `Add coarse grounds`,
            });
        }
      }),
      (k = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.caption.pourAndStir`,
              defaultMessage: `Pour hot water over the grounds and stir gently so every particle is fully saturated.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.caption.steep`,
              defaultMessage: `Fit the lid with the plunger raised and let the coffee steep for about four minutes.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.caption.plungeSlowly`,
              defaultMessage: `Keep the press on a stable counter and lower the mesh slowly; stop if it strongly resists.`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.caption.pourAndServe`,
              defaultMessage: `Pour promptly while the mesh holds back the spent grounds, preventing continued extraction.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.frenchPressCoffee.caption.addCoarseGrounds`,
              defaultMessage: `Add the measured coarse grounds; larger particles suit immersion and pass the mesh less easily.`,
            });
        }
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = D(e),
          a = O(n, i),
          o = k(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.frenchPressCoffee.visualization.aria`,
              defaultMessage: `French press coffee: {stage}. {sentence}`,
            },
            { stage: a, sentence: o },
          );
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: s,
          presentationMode: t,
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = D(e);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.frenchPressCoffee.controls.description`,
            defaultMessage: `Move the brewing-stage slider to step through making French press coffee.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.frenchPressCoffee.controls.stage`,
                  defaultMessage: `Brewing stage`,
                }),
                ariaValueText: O(i, o),
                min: 1,
                max: 5,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    D({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = D(e);
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: O(t, n), variant: `title` }),
            (0, T.jsx)(c, { content: k(t, n) }),
          ],
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-b1a0682c6182.js.map
