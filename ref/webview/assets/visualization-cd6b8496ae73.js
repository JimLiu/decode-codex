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
      new URL(`advance-and-repeat@2x-84c59ecaf80a.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`clean-first-tooth@2x-e65c1641deee.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `clean-neighboring-tooth@2x-ebde2ba885da.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`ease-between-teeth@2x-d82d72ea1d64.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C = `` + new URL(`hold@2x-67d957a82d49.webp?as=url`, import.meta.url).href;
  }))();
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = [
      `hold`,
      `ease-between-teeth`,
      `clean-first-tooth`,
      `clean-neighboring-tooth`,
      `advance-and-repeat`,
    ]),
      (E = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(T.length - 1, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (D = (e) => T[E(e).stageIndex] ?? `hold`));
  }))();
}
var k, A, j, M, N, P;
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
      O(),
      (k = i()),
      (A = {
        hold: { oneX: C },
        "ease-between-teeth": { oneX: x },
        "clean-first-tooth": { oneX: _ },
        "clean-neighboring-tooth": { oneX: y },
        "advance-and-repeat": { oneX: h },
      }),
      (j = (e, t) => {
        switch (t) {
          case `hold`:
            return {
              title: e.formatMessage({
                id: `learningBlock.flossing.hold.title`,
                defaultMessage: `Hold`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.flossing.hold.sentence`,
                defaultMessage: `Wrap the ends around your middle fingers and hold a short, taut span with your thumbs and index fingers.`,
              }),
            };
          case `ease-between-teeth`:
            return {
              title: e.formatMessage({
                id: `learningBlock.flossing.ease.title`,
                defaultMessage: `Ease between teeth`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.flossing.ease.sentence`,
                defaultMessage: `Gently guide the floss through the contact between the teeth; do not snap it into the gum.`,
              }),
            };
          case `clean-first-tooth`:
            return {
              title: e.formatMessage({
                id: `learningBlock.flossing.cleanFirst.title`,
                defaultMessage: `Clean first tooth`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.flossing.cleanFirst.sentence`,
                defaultMessage: `Curve the floss into a C against the first tooth and gently move along its side to just under the gumline.`,
              }),
            };
          case `clean-neighboring-tooth`:
            return {
              title: e.formatMessage({
                id: `learningBlock.flossing.cleanNeighbor.title`,
                defaultMessage: `Clean neighboring tooth`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.flossing.cleanNeighbor.sentence`,
                defaultMessage: `Reverse the C and gently clean the neighboring tooth's side and just under its gumline.`,
              }),
            };
          case `advance-and-repeat`:
            return {
              title: e.formatMessage({
                id: `learningBlock.flossing.advance.title`,
                defaultMessage: `Advance and repeat`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.flossing.advance.sentence`,
                defaultMessage: `Advance to a clean section of floss and repeat at every space, including behind the last teeth.`,
              }),
            };
        }
      }),
      (M = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = D(t),
          { title: a, sentence: o } = j(n, i);
        return (0, k.jsx)(m, {
          sources: A[i],
          alt: n.formatMessage(
            {
              id: `learningBlock.flossing.visualizationAlt`,
              defaultMessage: `Flossing sequence: {title}. {sentence}`,
            },
            { title: a, sentence: o },
          ),
          presentationMode: e,
        });
      }),
      (N = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = E(n),
          { title: s } = j(i, D(o));
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.flossing.controlsDescription`,
            defaultMessage: `Move the flossing-stage slider to step through Hold, Ease between teeth, Clean first tooth, Clean neighboring tooth, and Advance and repeat.`,
          }),
          children: (0, k.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, k.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.flossing.stageLabel`,
                    defaultMessage: `Flossing stage`,
                  }),
                  ariaValueText: s,
                  min: 1,
                  max: T.length,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o.stageIndex + 1,
                  onChange: (t) =>
                    e(
                      E({ stageIndex: t - 1 }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let { title: t, sentence: n } = j(r(), D(e));
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: t, variant: `title` }),
            (0, k.jsx)(c, { content: n }),
          ],
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-cd6b8496ae73.js.map
