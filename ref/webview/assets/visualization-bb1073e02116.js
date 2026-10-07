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
      new URL(`check-square-knot@2x-dd4399fd76b5.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`form-first-loop@2x-c2cf5a612346.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`form-opposite-loop@2x-3d1895b201a2.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`ready-position@2x-eed2e754504a.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`seat-first-throw@2x-cddee15c8350.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`seat-second-throw@2x-f8b23d757524.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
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
      (D = i()),
      (O = [
        { oneX: x },
        { oneX: _ },
        { oneX: C },
        { oneX: y },
        { oneX: T },
        { oneX: h },
      ]),
      (k = ({ stageIndex: e }) => {
        let t = Number.isFinite(e) ? Math.round(e) : 0;
        return Math.max(0, Math.min(O.length - 1, t));
      }),
      (A = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.stage.readyPosition`,
                defaultMessage: `Ready position`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.summary.readyPosition`,
                defaultMessage: `Hold the two strand ends while keeping both thumbs and index fingers free.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.stage.formFirstLoop`,
                defaultMessage: `Form first loop`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.summary.formFirstLoop`,
                defaultMessage: `Make one loop around the index finger, then guide the other strand through it once.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.stage.seatFirstThrow`,
                defaultMessage: `Seat first throw`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.summary.seatFirstThrow`,
                defaultMessage: `Pull both ends evenly so the first throw lies flat and snug across the practice site.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.stage.formOppositeLoop`,
                defaultMessage: `Form opposite loop`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.summary.formOppositeLoop`,
                defaultMessage: `Reverse the crossing with one thumb loop, then guide the other strand through it once.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.stage.seatSecondThrow`,
                defaultMessage: `Seat second throw`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.summary.seatSecondThrow`,
                defaultMessage: `Pull both ends evenly to seat the opposing throw directly against the first.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.stage.checkSquareKnot`,
                defaultMessage: `Check square knot`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.twoHandedSurgicalKnotTying.summary.checkSquareKnot`,
                defaultMessage: `Confirm that the two opposing throws lie flat with snug approximation and no slack or constriction.`,
              }),
            };
        }
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = k(e),
          { title: s } = A(i, o);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.twoHandedSurgicalKnotTying.controlsDescription`,
            defaultMessage: `Move the surgical-knot stage slider to step through the six hand and strand positions.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.twoHandedSurgicalKnotTying.stageSelector`,
                  defaultMessage: `Surgical-knot stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: O.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    { stageIndex: k({ stageIndex: e - 1 }) },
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
          { title: n, summary: i } = A(t, k(e));
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: n, variant: `title` }),
            (0, D.jsx)(c, { content: i }),
          ],
        });
      }),
      (N = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = k(e),
          { title: a, summary: o } = A(n, i);
        return (0, D.jsx)(m, {
          sources: O[i] ?? O[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.twoHandedSurgicalKnotTying.visualizationAlt`,
              defaultMessage: `Two-handed surgical square-knot sequence: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
P();
export {
  M as TwoHandedSurgicalKnotTyingCaption,
  j as TwoHandedSurgicalKnotTyingControls,
  N as TwoHandedSurgicalKnotTyingVisualization,
};
//# sourceMappingURL=visualization-bb1073e02116.js.map
