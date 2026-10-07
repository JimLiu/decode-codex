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
      new URL(`adjust-and-ready@2x-9751309ef134.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`don-first-glove@2x-85467b7ef4ea.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`don-second-glove@2x-87361e5cb305.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`engage-second-cuff@2x-5594b5b255e1.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`prepare-and-open@2x-c9ae29c8b1b6.webp?as=url`, import.meta.url)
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
      (E = [{ oneX: C }, { oneX: _ }, { oneX: x }, { oneX: y }, { oneX: h }]),
      (D = (e) =>
        Number.isFinite(e) ? Math.min(Math.max(Math.round(e), 0), 4) : 0),
      (O = (e, t) => {
        switch (D(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.donFirst.title`,
                defaultMessage: `Don first glove`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.donFirst.summary`,
                defaultMessage: `Pinch only the first cuff's inside fold with the bare hand, then slide the other hand in.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.engageSecond.title`,
                defaultMessage: `Engage second cuff`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.engageSecond.summary`,
                defaultMessage: `Slide sterile fingers together under the second glove's outer cuff fold; keep the thumb clear of bare skin.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.donSecond.title`,
                defaultMessage: `Don second glove`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.donSecond.summary`,
                defaultMessage: `Guide the bare hand into the lifted glove without touching either sterile exterior.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.adjustReady.title`,
                defaultMessage: `Adjust and ready`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.adjustReady.summary`,
                defaultMessage: `Adjust glove-to-glove only and keep both hands visible above waist level; replace contaminated gloves.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.prepare.title`,
                defaultMessage: `Prepare and open`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.openSterileGloving.stage.prepare.summary`,
                defaultMessage: `After hand hygiene, open the intact sterile pair on a clean, dry surface with cuffs toward you.`,
              }),
            };
        }
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e.stageIndex),
          { title: a, summary: o } = O(n, i);
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          presentationMode: t,
          alt: n.formatMessage(
            {
              id: `learningBlock.openSterileGloving.visualizationAlt`,
              defaultMessage: `Open sterile gloving: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          ),
        });
      }),
      (A = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, summary: i } = O(t, e.stageIndex);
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
            id: `learningBlock.openSterileGloving.controlsDescription`,
            defaultMessage: `Move the stage slider to step through the five stages of open sterile gloving.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                min: 1,
                max: 5,
                step: 1,
                value: o + 1,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.openSterileGloving.stageSelectorLabel`,
                  defaultMessage: `Open sterile gloving stage`,
                }),
                ariaValueText: s,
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
  A as OpenSterileGlovingCaption,
  j as OpenSterileGlovingControls,
  k as OpenSterileGlovingVisualization,
};
//# sourceMappingURL=visualization-95af40938828.js.map
