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
      new URL(`pull-through@2x-503ec219860c.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`repeat-chain@2x-f5b98a590dfc.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`slip-knot@2x-4e7fdfb790f3.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`yarn-over@2x-2546b6de2ba8.webp?as=url`, import.meta.url).href;
  }))();
}
var C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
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
      (w = [{ oneX: y }, { oneX: x }, { oneX: h }, { oneX: _ }]),
      (T = (e) =>
        Number.isFinite(e)
          ? Math.min(Math.max(Math.round(e), 0), w.length - 1)
          : 0),
      (E = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.crochetChainStitch.stage.yarnOver`,
                defaultMessage: `Yarn over`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.crochetChainStitch.summary.yarnOver`,
                defaultMessage: `Bring the working yarn over the hook so the opening catches one strand.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.crochetChainStitch.stage.pullThrough`,
                defaultMessage: `Pull through`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.crochetChainStitch.summary.pullThrough`,
                defaultMessage: `Draw the caught yarn through the loop, leaving one loop on the hook and one V-shaped link below.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.crochetChainStitch.stage.repeat`,
                defaultMessage: `Repeat to form a chain`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.crochetChainStitch.summary.repeat`,
                defaultMessage: `Repeat yarn over and pull through with relaxed tension; each even V below the hook is one chain stitch.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.crochetChainStitch.stage.slipKnot`,
                defaultMessage: `Slip knot on hook`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.crochetChainStitch.summary.slipKnot`,
                defaultMessage: `Set a snug, movable slip knot on the hook; keep the working yarn and short tail separate.`,
              }),
            };
        }
      }),
      (D = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = T(e.stageIndex),
          { title: s } = E(i, o);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.crochetChainStitch.controlsDescription`,
            defaultMessage: `Move the stage slider to step through making a crochet foundation chain.`,
          }),
          children: (0, C.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.crochetChainStitch.stageSelectorLabel`,
                  defaultMessage: `Crochet chain stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: w.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    { stageIndex: T(e - 1) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, subtitle: i } = E(t, T(e.stageIndex));
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { content: n, variant: `title` }),
            (0, C.jsx)(c, { content: i }),
          ],
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e.stageIndex),
          { title: a, subtitle: o } = E(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.crochetChainStitch.visualizationAriaLabel`,
              defaultMessage: `Crochet chain stitch: {stage}. {instruction}`,
            },
            { stage: a, instruction: o },
          );
        return (0, C.jsx)(m, {
          sources: w[i] ?? w[0],
          alt: s,
          presentationMode: t,
        });
      }));
  }))();
}
A();
export {
  O as CrochetChainStitchCaption,
  D as CrochetChainStitchControls,
  k as CrochetChainStitchVisualization,
};
//# sourceMappingURL=visualization-46fba5213494.js.map
