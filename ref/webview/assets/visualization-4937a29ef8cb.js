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
      `` + new URL(`loosen@2x-32b0c6817d2c.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`lower-tighten@2x-8ad93925c14f.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`mount-spare@2x-b1668b14c97f.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x = `` + new URL(`raise@2x-925032bd0e75.webp?as=url`, import.meta.url).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`remove-flat@2x-fc6110da70fd.webp?as=url`, import.meta.url).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` + new URL(`secure@2x-4c8395786a17.webp?as=url`, import.meta.url).href;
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
        { oneX: T },
        { oneX: h },
        { oneX: x },
        { oneX: C },
        { oneX: y },
        { oneX: _ },
      ]),
      (k = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(Math.max(Math.round(e.stageIndex ?? 0), 0), 5)
          : 0,
      })),
      (A = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.changingATire.stage.loosen.title`,
                defaultMessage: `Loosen fasteners while grounded`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.changingATire.stage.loosen.summary`,
                defaultMessage: `With the flat bearing weight, loosen each fastener slightly; keep every fastener and the wheel in place.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.changingATire.stage.raise.title`,
                defaultMessage: `Position jack and raise`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.changingATire.stage.raise.summary`,
                defaultMessage: `Use the manual's lift point and raise the flat just clear; keep hands, feet, and body out from underneath.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.changingATire.stage.removeFlat.title`,
                defaultMessage: `Remove flat wheel`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.changingATire.stage.removeFlat.summary`,
                defaultMessage: `Once clear, remove the fasteners and lift the flat away without shifting the jack or reaching underneath.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.changingATire.stage.mountSpare.title`,
                defaultMessage: `Mount spare and hand-start fasteners`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.changingATire.stage.mountSpare.summary`,
                defaultMessage: `Seat the inflated spare flush, hand-start every fastener to avoid cross-threading, then snug them evenly.`,
              }),
            };
          case 5:
            return {
              title: e.formatMessage({
                id: `learningBlock.changingATire.stage.lowerTighten.title`,
                defaultMessage: `Lower and tighten in star pattern`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.changingATire.stage.lowerTighten.summary`,
                defaultMessage: `Lower the vehicle, progressively tighten opposing fasteners to the specified torque, check pressure, and follow spare limits.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.changingATire.stage.secure.title`,
                defaultMessage: `Secure and chock vehicle`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.changingATire.stage.secure.summary`,
                defaultMessage: `Stop clear of traffic on firm, level ground, set hazards and the parking brake, chock the opposite wheel, and check the spare and tools.`,
              }),
            };
        }
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = k(e),
          { title: a, summary: o } = A(n, i);
        return (0, D.jsx)(m, {
          sources: O[i],
          alt: n.formatMessage(
            {
              id: `learningBlock.changingATire.visualizationAriaLabel`,
              defaultMessage: `Tire-changing sequence: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          ),
          presentationMode: t,
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = k(e),
          { title: i, summary: a } = A(t, n);
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: i, variant: `title` }),
            (0, D.jsx)(c, { content: a }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = k(e),
          { title: s } = A(i, o);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.changingATire.controlsDescription`,
            defaultMessage: `Move the stage slider to step through securing, loosening, lifting, swapping, lowering, and tightening the wheel safely.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.changingATire.stageSelectorLabel`,
                  defaultMessage: `Tire-changing stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: 6,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    k({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
P();
export {
  M as ChangingATireCaption,
  N as ChangingATireControls,
  j as ChangingATireVisualization,
};
//# sourceMappingURL=visualization-4937a29ef8cb.js.map
