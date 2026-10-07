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
      new URL(
        `black-donor-negative@2x-9071e51006ed.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`black-flat-ground@2x-bad6b41bacc3.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` + new URL(`prepare@2x-045c4a580ea5.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`red-donor-positive@2x-35c61054ef46.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`red-flat-positive@2x-af7aa341a02c.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`remove-reverse@2x-c3774e5495e2.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(`start-vehicles@2x-6d6f504c5d4d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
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
        { oneX: y },
        { oneX: C },
        { oneX: x },
        { oneX: h },
        { oneX: _ },
        { oneX: D },
        { oneX: T },
      ]),
      (j = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(Math.max(Math.round(e.stageIndex ?? 0), 0), 6)
          : 0,
      })),
      (M = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.redFlatPositive.title`,
                defaultMessage: `Red to flat positive`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.redFlatPositive.summary`,
                defaultMessage: `Attach the first red clamp to the flat positive jump point; keep every loose clamp apart.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.redDonorPositive.title`,
                defaultMessage: `Red to donor positive`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.redDonorPositive.summary`,
                defaultMessage: `Attach the other red clamp to the donor's positive jump point, joining positive to positive.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.blackDonorNegative.title`,
                defaultMessage: `Black to donor negative`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.blackDonorNegative.summary`,
                defaultMessage: `Attach the first black clamp to the donor's negative jump point; keep the final clamp clear.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.blackFlatGround.title`,
                defaultMessage: `Black to flat-vehicle ground`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.blackFlatGround.summary`,
                defaultMessage: `Attach the final black clamp to unpainted metal away from the flat battery to reduce spark risk near battery gas.`,
              }),
            };
          case 5:
            return {
              title: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.startVehicles.title`,
                defaultMessage: `Start donor, then flat vehicle`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.startVehicles.summary`,
                defaultMessage: `Start the donor first, follow the manuals' wait guidance, then start the disabled vehicle without prolonged cranking.`,
              }),
            };
          case 6:
            return {
              title: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.removeReverse.title`,
                defaultMessage: `Remove clamps in reverse order`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.removeReverse.summary`,
                defaultMessage: `Follow shutdown guidance, remove black ground first and red flat-positive last, and keep free clamps apart.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.prepare.title`,
                defaultMessage: `Prepare and identify jump points`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.jumpStarting.stage.prepare.summary`,
                defaultMessage: `Confirm compatible 12-volt vehicles and a safe battery, secure them with ignitions off, and identify the remote ground.`,
              }),
            };
        }
      }),
      (N = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = j(e),
          { title: a, summary: o } = M(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.jumpStarting.visualizationAriaLabel`,
              defaultMessage: `Jump-start sequence: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          );
        return (0, k.jsx)(m, { sources: A[i], alt: s, presentationMode: t });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = j(e),
          { title: i, summary: a } = M(t, n);
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: i, variant: `title` }),
            (0, k.jsx)(c, { content: a }),
          ],
        });
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = j(e),
          { title: s } = M(i, o);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.jumpStarting.controlsDescription`,
            defaultMessage: `Move the stage slider to step through preparing, connecting, starting, and safely removing jumper cables.`,
          }),
          children: (0, k.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.jumpStarting.stageSelectorLabel`,
                  defaultMessage: `Jump-start stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: 7,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    j({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
I();
export {
  P as JumpStartingCaption,
  F as JumpStartingControls,
  N as JumpStartingVisualization,
};
//# sourceMappingURL=visualization-21b7fc7769b6.js.map
