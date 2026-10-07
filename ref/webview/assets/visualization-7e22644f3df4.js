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
      new URL(`dress-and-tighten@2x-85a2296f0022.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`form-bight@2x-570e0d119277.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`pass-through-bight@2x-47464fcf2568.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`tuck-under-itself@2x-456b302482eb.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `wrap-behind-both-legs@2x-26a7bd20acf9.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T, E, D, O;
function k() {
  return (k = e(() => {
    ((T = [
      `form-bight`,
      `pass-through-bight`,
      `wrap-behind-both-legs`,
      `tuck-under-itself`,
      `dress-and-tighten`,
    ]),
      (E = (e) => {
        let t = Number.isFinite(e.stageIndex) ? Math.round(e.stageIndex) : 0;
        return { stageIndex: Math.min(Math.max(t, 0), T.length - 1) };
      }),
      (D = (e, t) => {
        let { stageIndex: n } = E(t);
        switch (T[n]) {
          case `form-bight`:
            return {
              title: e.formatMessage({
                id: `learningBlock.sheetBend.formBight.title`,
                defaultMessage: `Form the bight`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sheetBend.formBight.sentence`,
                defaultMessage: `Fold the thicker blue rope into a bight and hold both legs together.`,
              }),
            };
          case `pass-through-bight`:
            return {
              title: e.formatMessage({
                id: `learningBlock.sheetBend.passThrough.title`,
                defaultMessage: `Pass through the bight`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sheetBend.passThrough.sentence`,
                defaultMessage: `Pass the thinner orange working end through the open bight.`,
              }),
            };
          case `wrap-behind-both-legs`:
            return {
              title: e.formatMessage({
                id: `learningBlock.sheetBend.wrapBehind.title`,
                defaultMessage: `Wrap behind both legs`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sheetBend.wrapBehind.sentence`,
                defaultMessage: `Bring the orange working end behind both legs of the blue bight.`,
              }),
            };
          case `tuck-under-itself`:
            return {
              title: e.formatMessage({
                id: `learningBlock.sheetBend.tuckUnder.title`,
                defaultMessage: `Tuck under itself`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sheetBend.tuckUnder.sentence`,
                defaultMessage: `Tuck the orange working end under its own standing part, not back through the bight.`,
              }),
            };
          case `dress-and-tighten`:
            return {
              title: e.formatMessage({
                id: `learningBlock.sheetBend.dressAndTighten.title`,
                defaultMessage: `Dress and tighten`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.sheetBend.dressAndTighten.sentence`,
                defaultMessage: `Remove slack, pull the standing parts, and check that both tails lie on the same side with adequate tail left.`,
              }),
            };
        }
      }),
      (O = (e, t) => {
        let { title: n, sentence: r } = D(e, t);
        return e.formatMessage(
          {
            id: `learningBlock.sheetBend.visualizationAlt`,
            defaultMessage: `Sheet-bend tying sequence: {title}. {sentence}`,
          },
          { title: n, sentence: r },
        );
      }));
  }))();
}
var A, j, M, N, P;
function F() {
  return (F = e(() => {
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
      k(),
      (A = i()),
      (j = [{ oneX: _ }, { oneX: y }, { oneX: C }, { oneX: x }, { oneX: h }]),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = E(e),
          { title: s } = D(i, o);
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.sheetBend.controlsDescription`,
            defaultMessage: `Move the stage slider to follow the five steps for tying a sheet bend.`,
          }),
          children: (0, A.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.sheetBend.stageSelectorLabel`,
                  defaultMessage: `Sheet-bend stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: T.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o.stageIndex + 1,
                onChange: (e) =>
                  n(
                    E({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        "use forget";
        let t = r(),
          { title: n, sentence: i } = D(t, e);
        return (0, A.jsxs)(u, {
          children: [
            (0, A.jsx)(c, { content: n, variant: `title` }),
            (0, A.jsx)(c, { content: i }),
          ],
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = E(e),
          a = j[i.stageIndex] ?? j[0];
        return (0, A.jsx)(m, { sources: a, alt: O(n, i), presentationMode: t });
      }));
  }))();
}
F();
export {
  N as SheetBendCaption,
  M as SheetBendControls,
  P as SheetBendVisualization,
};
//# sourceMappingURL=visualization-7e22644f3df4.js.map
