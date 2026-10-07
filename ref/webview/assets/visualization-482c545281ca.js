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
    h = (e) => ({
      stageIndex: Number.isFinite(e.stageIndex)
        ? Math.min(5, Math.max(0, Math.round(e.stageIndex)))
        : 0,
    });
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`crease-and-reopen@2x-a5596d375ca7.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`fold-angled-edges@2x-8c85f2ead21d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`fold-in-half@2x-9567aae75024.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`fold-top-corners@2x-11324cd333a1.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`fold-wings@2x-9eb0f1732aaa.webp?as=url`, import.meta.url).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(`open-wings@2x-36f716a2c32e.webp?as=url`, import.meta.url).href;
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
      E(),
      O(),
      (k = i()),
      (A = [
        { oneX: _ },
        { oneX: C },
        { oneX: y },
        { oneX: x },
        { oneX: T },
        { oneX: D },
      ]),
      (j = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.creaseAndReopen.title`,
                defaultMessage: `Crease and reopen`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.creaseAndReopen.summary`,
                defaultMessage: `Fold the sheet lengthwise, press a crisp crease, and reopen it so the centerline guides every fold.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.foldTopCorners.title`,
                defaultMessage: `Fold top corners`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.foldTopCorners.summary`,
                defaultMessage: `Bring both top corners to the center crease so their edges meet and the nose stays symmetrical.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.foldAngledEdges.title`,
                defaultMessage: `Fold angled edges`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.foldAngledEdges.summary`,
                defaultMessage: `Fold both new angled edges to the same center crease to make a narrow, pointed dart nose.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.foldInHalf.title`,
                defaultMessage: `Fold in half`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.foldInHalf.summary`,
                defaultMessage: `Fold the dart in half along the original center crease, keeping the nose folds on the outside.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.foldWings.title`,
                defaultMessage: `Fold wings`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.foldWings.summary`,
                defaultMessage: `Fold each wing down to the straight body edge, matching the two creases so the wings stay even.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.openWings.title`,
                defaultMessage: `Open wings`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.classicDartPaperAirplane.stage.openWings.summary`,
                defaultMessage: `Open both wings level; check that the pointed nose, body, and wings align.`,
              }),
            };
        }
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = h(e),
          s = j(i, o.stageIndex);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.classicDartPaperAirplane.controlsDescription`,
            defaultMessage: `Move the folding-stage slider to step through the six classic dart paper-airplane stages.`,
          }),
          children: (0, k.jsx)(f, {
            inputs: [
              {
                min: 1,
                max: 6,
                step: 1,
                value: o.stageIndex + 1,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.classicDartPaperAirplane.foldingStage.ariaLabel`,
                  defaultMessage: `Folding stage`,
                }),
                ariaValueText: s.title,
                onChange: (e) =>
                  n(
                    h({ stageIndex: Math.round(e) - 1 }),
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
          n = h(e),
          i = j(t, n.stageIndex);
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: i.title, variant: `title` }),
            (0, k.jsx)(c, { content: i.summary }),
          ],
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = h(e),
          a = j(n, i.stageIndex),
          o = A[i.stageIndex] ?? A[0];
        return (0, k.jsx)(m, {
          sources: o,
          alt: n.formatMessage(
            {
              id: `learningBlock.classicDartPaperAirplane.visualization.ariaLabel`,
              defaultMessage: `Classic dart paper-airplane folding sequence: {stage}. {summary}`,
            },
            { stage: a.title, summary: a.summary },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
F();
export {
  N as ClassicDartPaperAirplaneCaption,
  M as ClassicDartPaperAirplaneControls,
  P as ClassicDartPaperAirplaneVisualization,
};
//# sourceMappingURL=visualization-482c545281ca.js.map
