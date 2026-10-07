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
      new URL(`first-half-knot@2x-80016f63a34c.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`reverse-and-tuck@2x-44a432d76e04.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`tighten-and-check@2x-708cdab01b68.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      v(),
      b(),
      (x = i()),
      (S = [{ oneX: h }, { oneX: _ }, { oneX: y }]),
      (C = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(Math.max(Math.round(e.stageIndex ?? 0), 0), 2)
          : 0,
      })),
      (w = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.squareKnot.stage.reverseAndTuck.title`,
                defaultMessage: `Reverse and tuck`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.squareKnot.stage.reverseAndTuck.summary`,
                defaultMessage: `Cross right over left and tuck through, reversing the first crossing.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.squareKnot.stage.tightenAndCheck.title`,
                defaultMessage: `Tighten and check`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.squareKnot.stage.tightenAndCheck.summary`,
                defaultMessage: `Pull evenly: the knot lies flat, with each working end parallel to its standing part.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.squareKnot.stage.firstHalfKnot.title`,
                defaultMessage: `First half-knot`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.squareKnot.stage.firstHalfKnot.summary`,
                defaultMessage: `Cross left over right and tuck the left end under.`,
              }),
            };
        }
      }),
      (T = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = C(e),
          { title: a, summary: o } = w(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.squareKnot.visualizationAriaLabel`,
              defaultMessage: `Square knot sequence: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          );
        return (0, x.jsx)(m, { sources: S[i], alt: s, presentationMode: t });
      }),
      (E = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = C(e),
          { title: i, summary: a } = w(t, n);
        return (0, x.jsxs)(u, {
          children: [
            (0, x.jsx)(c, { content: i, variant: `title` }),
            (0, x.jsx)(c, { content: a }),
          ],
        });
      }),
      (D = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = C(e),
          { title: s } = w(i, o);
        return (0, x.jsx)(l, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.squareKnot.controlsDescription`,
            defaultMessage: `Move the stage slider to step through tying and checking a square knot.`,
          }),
          children: (0, x.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.squareKnot.stageSelectorLabel`,
                  defaultMessage: `Square knot stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: 3,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    C({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
O();
export {
  E as SquareKnotCaption,
  D as SquareKnotControls,
  T as SquareKnotVisualization,
};
//# sourceMappingURL=visualization-57890c78b5d2.js.map
