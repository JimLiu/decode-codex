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
      new URL(`follow-through@2x-e0f556d4df8a.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`grip-and-align@2x-9bed70f56928.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y = `` + new URL(`load@2x-b9dc0c87ffc4.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`rotate-and-release@2x-9c635ea145c5.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`stride-and-cock@2x-8b82ea2806a8.webp?as=url`, import.meta.url)
        .href;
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
      (E = [{ oneX: _ }, { oneX: y }, { oneX: C }, { oneX: x }, { oneX: h }]),
      (D = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(4, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (O = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.stage.load`,
              defaultMessage: `Load`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.stage.strideAndCock`,
              defaultMessage: `Stride and cock`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.stage.rotateAndRelease`,
              defaultMessage: `Rotate and release`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.stage.followThrough`,
              defaultMessage: `Follow through`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.stage.gripAndAlign`,
              defaultMessage: `Grip and align`,
            });
        }
      }),
      (k = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.caption.load`,
              defaultMessage: `Stay balanced on the back foot, draw the ball back with the right elbow up, and keep the glove side toward the target.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.caption.strideAndCock`,
              defaultMessage: `Step the left foot straight toward the target while the right throwing arm cocks behind the head with its elbow high.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.caption.rotateAndRelease`,
              defaultMessage: `Shift weight onto the front foot, rotate the hips and shoulders, and let the ball leave the fingertips on an overhand path.`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.caption.followThrough`,
              defaultMessage: `Let the right throwing hand continue across the body toward the left hip or knee, lifting the back foot lightly to finish balanced.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.throwingABaseball.caption.gripAndAlign`,
              defaultMessage: `Rest the ball on the right-hand fingers across the seams with the thumb underneath, then point the left glove-side shoulder toward the target.`,
            });
        }
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = D(e);
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.throwingABaseball.visualization.aria`,
              defaultMessage: `Throwing a baseball: {stage}. {sentence}`,
            },
            { stage: O(n, i), sentence: k(n, i) },
          ),
          presentationMode: t,
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = D(e);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.throwingABaseball.controls.description`,
            defaultMessage: `Move the throwing-stage slider to step through the grip, load, opposite-foot stride, overhand release, and balanced follow-through.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.throwingABaseball.controls.stage`,
                  defaultMessage: `Throwing stage`,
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
//# sourceMappingURL=visualization-37610bb9df14.js.map
