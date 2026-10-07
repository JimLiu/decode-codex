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
      new URL(`align-and-check@2x-a914eaa7fe6b.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`center-and-secure@2x-7262a6d67894.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `reverse-toward-curb@2x-96028399e53b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `steer-away-and-align@2x-d117aa9e766d.webp?as=url`,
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
        `straighten-and-continue@2x-9e73c2565244.webp?as=url`,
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
      (E = [{ oneX: h }, { oneX: y }, { oneX: C }, { oneX: x }, { oneX: _ }]),
      (D = (e) =>
        Math.min(
          Math.max(Number.isFinite(e) ? Math.round(e ?? 0) : 0, 0),
          E.length - 1,
        )),
      (O = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.parallelParking.stage.reverseTowardCurb.title`,
                defaultMessage: `Reverse toward curb`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.parallelParking.stage.reverseTowardCurb.summary`,
                defaultMessage: `Check all around, then reverse slowly while steering toward the curb so the rear enters first.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.parallelParking.stage.straightenAndContinue.title`,
                defaultMessage: `Straighten and continue`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.parallelParking.stage.straightenAndContinue.summary`,
                defaultMessage: `Keep observing as you straighten the wheels and continue reversing, leaving room as the front clears the lead car.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.parallelParking.stage.steerAwayAndAlign.title`,
                defaultMessage: `Steer away and align`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.parallelParking.stage.steerAwayAndAlign.summary`,
                defaultMessage: `Reverse slowly while steering away from the curb so the front swings in and the car becomes parallel.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.parallelParking.stage.centerAndSecure.title`,
                defaultMessage: `Center and secure`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.parallelParking.stage.centerAndSecure.summary`,
                defaultMessage: `Make a small forward or backward correction if needed, leave clear space at both ends and the curb, then secure the car.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.parallelParking.stage.alignAndCheck.title`,
                defaultMessage: `Align and check`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.parallelParking.stage.alignAndCheck.summary`,
                defaultMessage: `Signal, check traffic and blind spots, and stop parallel beside the lead car with useful space between the vehicles.`,
              }),
            };
        }
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e.stageIndex),
          { title: a, summary: o } = O(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.parallelParking.visualizationAriaLabel`,
              defaultMessage: `Parallel-parking sequence: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          );
        return (0, T.jsx)(m, { sources: E[i], alt: s, presentationMode: t });
      }),
      (A = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, summary: i } = O(t, D(e.stageIndex));
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: n, variant: `title` }),
            (0, T.jsx)(c, { content: i }),
          ],
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e.stageIndex),
          { title: s } = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.parallelParking.controlsDescription`,
            defaultMessage: `Move the stage slider to step through the five moments of the parallel-parking maneuver.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.parallelParking.stageSelectorLabel`,
                  defaultMessage: `Parallel-parking stage`,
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
      }));
  }))();
}
M();
export {
  A as ParallelParkingCaption,
  j as ParallelParkingControls,
  k as ParallelParkingVisualization,
};
//# sourceMappingURL=visualization-ecb8d391a49c.js.map
