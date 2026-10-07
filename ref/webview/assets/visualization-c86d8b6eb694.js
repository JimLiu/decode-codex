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
    h = `` + new URL(`glide@2x-c4d809056889.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ = `` + new URL(`kick@2x-835cbd545e4e.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`pull-and-breathe@2x-dcdb80c68ca8.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `recover-and-set-kick@2x-5778403c7aed.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = [`pull-and-breathe`, `recover-and-set-kick`, `kick`, `glide`]),
      (w = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(C.length - 1, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (T = (e) => C[w(e).stageIndex] ?? `pull-and-breathe`));
  }))();
}
var D, O, k, A, j, M;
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
      E(),
      (D = i()),
      (O = [{ oneX: y }, { oneX: x }, { oneX: _ }, { oneX: h }]),
      (k = (e, t) => {
        switch (t) {
          case `pull-and-breathe`:
            return {
              title: e.formatMessage({
                id: `learningBlock.breaststroke.pullAndBreathe.title`,
                defaultMessage: `Pull and breathe`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.breaststroke.pullAndBreathe.sentence`,
                defaultMessage: `Hands sweep out and in, elbows forward; shoulders lift to breathe, legs long.`,
              }),
            };
          case `recover-and-set-kick`:
            return {
              title: e.formatMessage({
                id: `learningBlock.breaststroke.recoverAndSetKick.title`,
                defaultMessage: `Recover and set kick`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.breaststroke.recoverAndSetKick.sentence`,
                defaultMessage: `Send both hands forward as the heels draw toward the seat and the feet turn out.`,
              }),
            };
          case `kick`:
            return {
              title: e.formatMessage({
                id: `learningBlock.breaststroke.kick.title`,
                defaultMessage: `Kick`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.breaststroke.kick.sentence`,
                defaultMessage: `Sweep both feet outward and backward together, then close the legs as the arms stay extended.`,
              }),
            };
          case `glide`:
            return {
              title: e.formatMessage({
                id: `learningBlock.breaststroke.glide.title`,
                defaultMessage: `Glide`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.breaststroke.glide.sentence`,
                defaultMessage: `Return the face to the water and travel forward with the arms and legs long and together.`,
              }),
            };
        }
      }),
      (A = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = w(t),
          { title: a, sentence: o } = k(n, T(i));
        return (0, D.jsx)(m, {
          sources: O[i.stageIndex] ?? O[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.breaststroke.visualizationAlt`,
              defaultMessage: `Breaststroke cycle: {title}. {sentence}`,
            },
            { title: a, sentence: o },
          ),
          presentationMode: e,
        });
      }),
      (j = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = w(n),
          { title: s } = k(i, T(o));
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.breaststroke.controlsDescription`,
            defaultMessage: `Move the breaststroke stage slider to follow the pull and breath, kick recovery, whip kick, and streamlined glide.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.breaststroke.stageLabel`,
                  defaultMessage: `Breaststroke stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: C.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o.stageIndex + 1,
                onChange: (t) =>
                  e(
                    w({ stageIndex: t - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let { title: t, sentence: n } = k(r(), T(e));
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: t, variant: `title` }),
            (0, D.jsx)(c, { content: n }),
          ],
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-c86d8b6eb694.js.map
