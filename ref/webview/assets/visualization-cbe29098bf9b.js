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
      new URL(`cross-over@2x-310beeb68bd6.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ = `` + new URL(`drape@2x-3672b6dc3af0.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`front-loop@2x-e0a5d11179bf.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`front-wrap@2x-10170ee0de4a.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`neck-loop@2x-92e2eedd6b32.webp?as=url`, import.meta.url).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`pass-behind@2x-931f5df37203.webp?as=url`, import.meta.url).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` + new URL(`tighten@2x-d1ba9d6ccff6.webp?as=url`, import.meta.url).href;
  }))();
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = [
      `drape`,
      `cross-over`,
      `pass-behind`,
      `front-wrap`,
      `neck-loop`,
      `front-loop`,
      `tighten`,
    ]),
      (A = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(k.length - 1, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (j = (e) => k[A(e).stageIndex] ?? `drape`));
  }))();
}
var N, P, F, I, L, R;
function z() {
  return (z = e(() => {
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
      M(),
      (N = i()),
      (P = {
        drape: { oneX: _ },
        "cross-over": { oneX: h },
        "pass-behind": { oneX: T },
        "front-wrap": { oneX: x },
        "neck-loop": { oneX: C },
        "front-loop": { oneX: y },
        tighten: { oneX: D },
      }),
      (F = (e, t) => {
        switch (t) {
          case `drape`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.drape.title`,
                defaultMessage: `Drape and set lengths`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.drape.sentence`,
                defaultMessage: `Raise the collar, keep the seam inward, and start with the wide end on your right well below the narrow end.`,
              }),
            };
          case `cross-over`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.crossOver.title`,
                defaultMessage: `Cross the wide end over`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.crossOver.sentence`,
                defaultMessage: `Move the wide end across the front of the narrow end just below the collar, keeping the narrow end still.`,
              }),
            };
          case `pass-behind`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.passBehind.title`,
                defaultMessage: `Pass behind the narrow end`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.passBehind.sentence`,
                defaultMessage: `Take the wide end behind the stationary narrow end and bring it back toward your right side.`,
              }),
            };
          case `front-wrap`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.frontWrap.title`,
                defaultMessage: `Wrap across the front once`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.frontWrap.sentence`,
                defaultMessage: `Bring the wide end across the front once to make a loose horizontal front loop; do not add a second wrap.`,
              }),
            };
          case `neck-loop`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.neckLoop.title`,
                defaultMessage: `Up through the neck loop`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.neckLoop.sentence`,
                defaultMessage: `Lift the wide end from underneath through the loop around your neck, leaving the front loop open below it.`,
              }),
            };
          case `front-loop`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.frontLoop.title`,
                defaultMessage: `Down through the front loop`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.frontLoop.sentence`,
                defaultMessage: `Feed the wide end downward through the single horizontal front loop so it emerges in front of the narrow end.`,
              }),
            };
          case `tighten`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.tighten.title`,
                defaultMessage: `Tighten and slide to the collar`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fourInHandNecktie.tighten.sentence`,
                defaultMessage: `Pull the wide end down, hold the narrow end, and slide the knot up to the collar; a slender, slightly asymmetric knot is correct.`,
              }),
            };
        }
      }),
      (I = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = j(t),
          { title: a, sentence: o } = F(n, i);
        return (0, N.jsx)(m, {
          sources: P[i],
          alt: n.formatMessage(
            {
              id: `learningBlock.fourInHandNecktie.visualizationAlt`,
              defaultMessage: `Four-in-hand necktie: {title}. {sentence}`,
            },
            { title: a, sentence: o },
          ),
          presentationMode: e,
        });
      }),
      (L = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = A(n),
          s = F(i, j(o));
        return (0, N.jsx)(l, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.fourInHandNecktie.controlsDescription`,
            defaultMessage: `Move the tying-stage slider to follow the wide end from the initial drape to the finished four-in-hand knot.`,
          }),
          children: (0, N.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, N.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.fourInHandNecktie.stageLabel`,
                    defaultMessage: `Four-in-hand tying stage`,
                  }),
                  ariaValueText: `${o.stageIndex + 1}. ${s.title}`,
                  min: 1,
                  max: k.length,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: o.stageIndex + 1,
                  onChange: (t) =>
                    e(
                      A({ stageIndex: t - 1 }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let { title: t, sentence: n } = F(r(), j(e));
        return (0, N.jsxs)(u, {
          children: [
            (0, N.jsx)(c, { content: t, variant: `title` }),
            (0, N.jsx)(c, { content: n }),
          ],
        });
      }));
  }))();
}
z();
export { R as Caption, L as Controls, I as Visualization };
//# sourceMappingURL=visualization-cbe29098bf9b.js.map
