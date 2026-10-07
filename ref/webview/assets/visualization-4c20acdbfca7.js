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
      new URL(`around-anchor@2x-858c16fc9182.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`form-loop@2x-63ae09902ac8.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`pull-taut@2x-ed8aaf5f404d.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` + new URL(`secure@2x-8e3650945360.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`through-loop@2x-8ca18dbef0a9.webp?as=url`, import.meta.url).href;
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
      (E = [{ oneX: _ }, { oneX: h }, { oneX: C }, { oneX: y }, { oneX: x }]),
      (D = (e) =>
        Math.min(
          E.length - 1,
          Math.max(0, Number.isFinite(e) ? Math.round(e ?? 0) : 0),
        )),
      (O = (e, t) => {
        switch (D(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.aroundAnchor.title`,
                defaultMessage: `Around anchor`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.aroundAnchor.summary`,
                defaultMessage: `Take the working end around the fixed anchor and bring it back toward the open loop.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.throughLoop.title`,
                defaultMessage: `Through loop`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.throughLoop.summary`,
                defaultMessage: `Feed the returning working end through the open mid-line loop to create the rope tackle.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.pullTaut.title`,
                defaultMessage: `Pull taut`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.pullTaut.summary`,
                defaultMessage: `Pull toward the anchor to remove slack; keep the mid-line loop open and hold the gained tension.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.secure.title`,
                defaultMessage: `Secure`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.secure.summary`,
                defaultMessage: `Keep the line taut and snug two half hitches below the mid-line loop to lock the tension.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.formLoop.title`,
                defaultMessage: `Form loop`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.truckersHitch.stage.formLoop.summary`,
                defaultMessage: `With the far end secured, dress an open directional figure-eight loop in the standing part above the anchor.`,
              }),
            };
        }
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e.stageIndex),
          { title: a, subtitle: o } = O(n, i);
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.truckersHitch.visualizationAriaLabel`,
              defaultMessage: `Trucker's hitch sequence: {stage}. {instruction}`,
            },
            { stage: a, instruction: o },
          ),
          presentationMode: t,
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
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e.stageIndex),
          { title: s } = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.truckersHitch.controlsDescription`,
            defaultMessage: `Move the tying-stage slider to step through the five stages of a trucker's hitch.`,
          }),
          children: (0, T.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, T.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.truckersHitch.stageSelectorLabel`,
                    defaultMessage: `Tying stage`,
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
          }),
        });
      }));
  }))();
}
M();
export {
  A as TruckersHitchCaption,
  j as TruckersHitchControls,
  k as TruckersHitchVisualization,
};
//# sourceMappingURL=visualization-4c20acdbfca7.js.map
