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
      new URL(`completed-stitch@2x-61998481b805.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`draw-through@2x-3bc6a7110757.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `drive-symmetric-bites@2x-1f513b53bc13.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`instrument-tie@2x-9298be5ca587.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`mount-and-align@2x-87080c71997f.webp?as=url`, import.meta.url)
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
      (E = [{ oneX: C }, { oneX: y }, { oneX: _ }, { oneX: x }, { oneX: h }]),
      (D = ({ stageIndex: e }) => {
        let t = Number.isFinite(e) ? Math.round(e) : 0;
        return Math.max(0, Math.min(E.length - 1, t));
      }),
      (O = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.stage.mountAndAlign`,
                defaultMessage: `Mount and align`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.summary.mountAndAlign`,
                defaultMessage: `Mount the curved needle near its proximal-middle-third junction and gently lift the first edge.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.stage.driveSymmetricBites`,
                defaultMessage: `Drive symmetric bites`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.summary.driveSymmetricBites`,
                defaultMessage: `Enter perpendicular and rotate along the needle's curve, matching bite depth across both edges.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.stage.drawThrough`,
                defaultMessage: `Draw through`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.summary.drawThrough`,
                defaultMessage: `Draw the needle and suture through while preserving a short free tail beside the wound.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.stage.instrumentTie`,
                defaultMessage: `Instrument tie`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.summary.instrumentTie`,
                defaultMessage: `Catch the short tail and alternate square throws, gently bringing the edges together without strangulating skin.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.stage.completedStitch`,
                defaultMessage: `Completed stitch`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.simpleInterruptedSuture.summary.completedStitch`,
                defaultMessage: `One separate loop gently everts the aligned edges, with the knot and short tails to one side and no gap or blanching.`,
              }),
            };
        }
      }),
      (k = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e),
          { title: s } = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.simpleInterruptedSuture.controlsDescription`,
            defaultMessage: `Move the suture-stage slider to step through the five actions for one simple interrupted stitch.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.simpleInterruptedSuture.stageSelector`,
                  defaultMessage: `Simple interrupted suture stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: E.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    { stageIndex: D({ stageIndex: e - 1 }) },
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
          { title: n, summary: i } = O(t, D(e));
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
          i = D(e),
          { title: a, summary: o } = O(n, i),
          s = E[i] ?? E[0];
        return (0, T.jsx)(m, {
          sources: s,
          alt: n.formatMessage(
            {
              id: `learningBlock.simpleInterruptedSuture.visualizationAlt`,
              defaultMessage: `Simple interrupted suture sequence: {stage}. {summary}`,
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
  A as SimpleInterruptedSutureCaption,
  k as SimpleInterruptedSutureControls,
  j as SimpleInterruptedSutureVisualization,
};
//# sourceMappingURL=visualization-55fdaca32ec9.js.map
