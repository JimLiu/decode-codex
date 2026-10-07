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
      new URL(`adjust-bow@2x-98d575c2015b.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`cross-and-secure@2x-937f57f01a9d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`drape-unequal-ends@2x-3a7115c81260.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`drop-and-pinch@2x-78ce7765c3fb.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`fold-front-bow@2x-98ae959f0d9c.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`tighten-loops@2x-d0544f75ec76.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(`tuck-rear-loop@2x-f55659a23e5e.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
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
      E(),
      O(),
      (k = i()),
      (A = [`drape`, `cross`, `fold`, `drop`, `tuck`, `tighten`, `adjust`]),
      (j = [
        { oneX: y },
        { oneX: _ },
        { oneX: C },
        { oneX: x },
        { oneX: D },
        { oneX: T },
        { oneX: h },
      ]),
      (M = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(A.length - 1, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (N = (e, t) => {
        switch (t) {
          case `drape`:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowTie.stage.drape.title`,
                defaultMessage: `Drape unequal ends`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowTie.stage.drape.sentence`,
                defaultMessage: `Raise the collar and drape the tie with one end slightly longer so it can form the rear loop later.`,
              }),
            };
          case `cross`:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowTie.stage.cross.title`,
                defaultMessage: `Cross and secure`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowTie.stage.cross.sentence`,
                defaultMessage: `Cross the longer end over the shorter, then bring it up through the neck loop and snug the base knot.`,
              }),
            };
          case `fold`:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowTie.stage.fold.title`,
                defaultMessage: `Fold front bow`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowTie.stage.fold.sentence`,
                defaultMessage: `Fold the shorter end horizontally at its widest part to make the front bow, leaving the longer end free.`,
              }),
            };
          case `drop`:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowTie.stage.drop.title`,
                defaultMessage: `Drop and pinch`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowTie.stage.drop.sentence`,
                defaultMessage: `Drop the longer end straight over the center of the front bow and pinch the folded front together behind it.`,
              }),
            };
          case `tuck`:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowTie.stage.tuck.title`,
                defaultMessage: `Tuck rear loop`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowTie.stage.tuck.sentence`,
                defaultMessage: `Fold the longer end and push that fold partway through the small opening behind the front bow, keeping its loose tip outside.`,
              }),
            };
          case `tighten`:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowTie.stage.tighten.title`,
                defaultMessage: `Tighten loops`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowTie.stage.tighten.sentence`,
                defaultMessage: `Pull the two folded loops outward to tighten the knot; the loose tips are for later fine adjustment.`,
              }),
            };
          case `adjust`:
            return {
              title: e.formatMessage({
                id: `learningBlock.bowTie.stage.adjust.title`,
                defaultMessage: `Adjust bow`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.bowTie.stage.adjust.sentence`,
                defaultMessage: `Alternate small adjustments to the loops and loose tips until the bow is centered and balanced, then lower the collar.`,
              }),
            };
        }
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = M(e),
          { title: a, sentence: o } = N(n, A[i]);
        return (0, k.jsx)(m, {
          sources: j[i],
          alt: n.formatMessage(
            {
              id: `learningBlock.bowTie.visualizationAlt`,
              defaultMessage: `Bow-tie tying sequence: {title}. {sentence}`,
            },
            { title: a, sentence: o },
          ),
          presentationMode: t,
        });
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = M(e),
          { title: s } = N(i, A[o]);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.bowTie.controlsDescription`,
            defaultMessage: `Move the slider to step through the seven stages of tying a self-tie bow tie.`,
          }),
          children: (0, k.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.bowTie.stageSelectorLabel`,
                  defaultMessage: `Bow-tie stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: A.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    M({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = M(e),
          { title: i, sentence: a } = N(t, A[n]);
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: i, variant: `title` }),
            (0, k.jsx)(c, { content: a }),
          ],
        });
      }));
  }))();
}
L();
export { I as BowTieCaption, F as BowTieControls, P as BowTieVisualization };
//# sourceMappingURL=visualization-fcaa317bd2ec.js.map
