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
      new URL(`cross-cuts@2x-a28493ca4047.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`finished-dice@2x-26fc2806dbdd.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`horizontal-cuts@2x-40f0b0357817.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`lengthwise-cuts@2x-4b829b780491.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`prep-onion-half@2x-e67ec6ab6883.webp?as=url`, import.meta.url)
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
      (E = [{ oneX: C }, { oneX: y }, { oneX: x }, { oneX: h }, { oneX: _ }]),
      (D = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(4, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (O = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.stage.horizontalCuts`,
              defaultMessage: `Make horizontal cuts`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.stage.lengthwiseCuts`,
              defaultMessage: `Make lengthwise cuts`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.stage.crossCuts`,
              defaultMessage: `Make cross-cuts`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.stage.finishedDice`,
              defaultMessage: `Finished dice`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.stage.prepOnionHalf`,
              defaultMessage: `Prep the onion half`,
            });
        }
      }),
      (k = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.caption.horizontalCuts`,
              defaultMessage: `Make a few slow horizontal cuts toward the root, stopping short with the supporting hand safely above the blade.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.caption.lengthwiseCuts`,
              defaultMessage: `Make even lengthwise cuts that stop before the root, steadying the onion with curled fingertips and a tucked thumb.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.caption.crossCuts`,
              defaultMessage: `Make even cross-cuts across the grooves, guiding the blade with your knuckles as the dice release.`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.caption.finishedDice`,
              defaultMessage: `Three intersecting, evenly spaced cuts produce a consistent dice; discard the small root-end remnant.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.dicingAnOnion.caption.prepOnionHalf`,
              defaultMessage: `Place the peeled onion half cut-side down with its root intact, keeping the onion stable and connected.`,
            });
        }
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = D(e),
          a = n.formatMessage(
            {
              id: `learningBlock.dicingAnOnion.visualization.aria`,
              defaultMessage: `Dicing an onion: {stage}. {sentence}`,
            },
            { stage: O(n, i), sentence: k(n, i) },
          );
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: a,
          presentationMode: t,
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = D(e);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.dicingAnOnion.controls.description`,
            defaultMessage: `Move the cutting-stage slider to step through preparing and dicing an onion half.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.dicingAnOnion.controls.stage`,
                  defaultMessage: `Cutting stage`,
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
//# sourceMappingURL=visualization-51936709c2cd.js.map
