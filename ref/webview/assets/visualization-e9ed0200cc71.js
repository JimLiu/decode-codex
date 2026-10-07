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
      new URL(`behind-narrow-end@2x-ce0ab1bd4870.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ = `` + new URL(`drape@2x-2f77ae803c5a.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `first-neck-loop-pass@2x-fdbac5382133.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`front-wrap@2x-f5495049627f.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `second-neck-loop-pass@2x-525630490c8f.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`tighten-and-center@2x-4af636bcd7d0.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `tuck-through-front-band@2x-937e9fe6c99f.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    k =
      `` +
      new URL(
        `up-through-neck-loop@2x-8a228182d9ed.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var j, M, N;
function P() {
  return (P = e(() => {
    ((j = [
      `drape`,
      `first-neck-loop-pass`,
      `behind-narrow-end`,
      `second-neck-loop-pass`,
      `front-wrap`,
      `up-through-neck-loop`,
      `tuck-through-front-band`,
      `tighten-and-center`,
    ]),
      (M = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(j.length - 1, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (N = (e) => j[M(e).stageIndex] ?? `drape`));
  }))();
}
var F, I, L, R, z, B;
function V() {
  return (V = e(() => {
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
      A(),
      P(),
      (F = i()),
      (I = [
        { oneX: _ },
        { oneX: y },
        { oneX: h },
        { oneX: C },
        { oneX: x },
        { oneX: k },
        { oneX: D },
        { oneX: T },
      ]),
      (L = (e, t) => {
        switch (t) {
          case `drape`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fullWindsorTie.drape.title`,
                defaultMessage: `Drape the tie`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fullWindsorTie.drape.sentence`,
                defaultMessage: `Raise the collar and leave the wide end much lower than the narrow end.`,
              }),
            };
          case `first-neck-loop-pass`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fullWindsorTie.firstNeckLoopPass.title`,
                defaultMessage: `Cross and make the first neck-loop pass`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fullWindsorTie.firstNeckLoopPass.sentence`,
                defaultMessage: `Cross the wide end over, take it up through the neck loop, and bring it down on the left.`,
              }),
            };
          case `behind-narrow-end`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fullWindsorTie.behindNarrowEnd.title`,
                defaultMessage: `Pass behind the narrow end`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fullWindsorTie.behindNarrowEnd.sentence`,
                defaultMessage: `Move the wide end behind the hanging narrow end and bring it across to the right.`,
              }),
            };
          case `second-neck-loop-pass`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fullWindsorTie.secondNeckLoopPass.title`,
                defaultMessage: `Make the second neck-loop pass`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fullWindsorTie.secondNeckLoopPass.sentence`,
                defaultMessage: `Take the wide end through the other side of the neck loop and bring it down on the right.`,
              }),
            };
          case `front-wrap`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fullWindsorTie.frontWrap.title`,
                defaultMessage: `Wrap across the front`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fullWindsorTie.frontWrap.sentence`,
                defaultMessage: `Bring the wide end across the front to form one flat horizontal band without twisting it.`,
              }),
            };
          case `up-through-neck-loop`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fullWindsorTie.upThroughNeckLoop.title`,
                defaultMessage: `Bring up through the neck loop`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fullWindsorTie.upThroughNeckLoop.sentence`,
                defaultMessage: `Bring the wide end up from underneath through the neck loop, keeping the front band open.`,
              }),
            };
          case `tuck-through-front-band`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fullWindsorTie.tuckThroughFrontBand.title`,
                defaultMessage: `Tuck through the front band`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fullWindsorTie.tuckThroughFrontBand.sentence`,
                defaultMessage: `Feed the wide tip down through the front band, not behind the knot, and pull it gently through.`,
              }),
            };
          case `tighten-and-center`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fullWindsorTie.tightenAndCenter.title`,
                defaultMessage: `Tighten and center`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fullWindsorTie.tightenAndCenter.sentence`,
                defaultMessage: `Hold the narrow end, slide the knot to the collar, and smooth the centered triangle.`,
              }),
            };
        }
      }),
      (R = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = M(t),
          a = N(i),
          { title: o, sentence: s } = L(n, a),
          c = n.formatMessage(
            {
              id: `learningBlock.fullWindsorTie.visualizationAlt`,
              defaultMessage: `Full Windsor tie: {title}. {sentence}`,
            },
            { title: o, sentence: s },
          );
        return (0, F.jsx)(m, {
          sources: I[i.stageIndex] ?? I[0],
          alt: c,
          presentationMode: e,
        });
      }),
      (z = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = M(n),
          { title: s } = L(i, N(o));
        return (0, F.jsx)(l, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.fullWindsorTie.controlsDescription`,
            defaultMessage: `Move the Full Windsor step slider to follow the wide end from the starting drape to the finished knot.`,
          }),
          children: (0, F.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.fullWindsorTie.stepLabel`,
                  defaultMessage: `Full Windsor step`,
                }),
                ariaValueText: s,
                min: 1,
                max: j.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o.stageIndex + 1,
                onChange: (t) =>
                  e(
                    M({ stageIndex: t - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let { title: t, sentence: n } = L(r(), N(e));
        return (0, F.jsxs)(u, {
          children: [
            (0, F.jsx)(c, { content: t, variant: `title` }),
            (0, F.jsx)(c, { content: n }),
          ],
        });
      }));
  }))();
}
V();
export { B as Caption, z as Controls, R as Visualization };
//# sourceMappingURL=visualization-e9ed0200cc71.js.map
