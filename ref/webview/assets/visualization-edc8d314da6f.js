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
        `clean-nails-and-apply-soap@2x-93f8ad35b037.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`dry-aseptically@2x-1dddf21ed2fe.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`prepare-and-wet@2x-f6651d28d10f.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `rinse-toward-elbows@2x-8467e686fb84.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`scrub-forearms@2x-edf3e1a909b0.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`scrub-hands@2x-29ef73f9b90e.webp?as=url`, import.meta.url).href;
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
        { oneX: y },
        { oneX: h },
        { oneX: T },
        { oneX: C },
        { oneX: x },
        { oneX: _ },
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
                id: `learningBlock.surgicalHandScrub.stage.prepareAndWet`,
                defaultMessage: `Prepare and wet`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.summary.prepareAndWet`,
                defaultMessage: `Remove jewelry, check short natural nails and intact skin, and wet bare hands and forearms with hands above elbows.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.stage.cleanNailsAndApplySoap`,
                defaultMessage: `Clean nails and apply soap`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.summary.cleanNailsAndApplySoap`,
                defaultMessage: `Clean beneath each nail with a disposable nail cleaner, apply antimicrobial soap, and follow its specified contact time.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.stage.scrubHands`,
                defaultMessage: `Scrub hands`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.summary.scrubHands`,
                defaultMessage: `Use gentle friction to cover fingertips, thumbs, finger sides, interdigital spaces, palms, and backs of both hands.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.stage.scrubForearms`,
                defaultMessage: `Scrub forearms`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.summary.scrubForearms`,
                defaultMessage: `Continue systematic soap coverage from each wrist toward the elbow, covering both forearms completely while keeping hands raised.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.stage.rinseTowardElbows`,
                defaultMessage: `Rinse toward elbows`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.summary.rinseTowardElbows`,
                defaultMessage: `Rinse once from clean fingertips toward the elbows without reversing the flow or touching the sink or tap.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.stage.dryAseptically`,
                defaultMessage: `Dry aseptically`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.surgicalHandScrub.summary.dryAseptically`,
                defaultMessage: `Dry from hand toward elbow with a sterile towel, use a separate clean area for the other arm, then proceed to gowning and gloving.`,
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
            id: `learningBlock.surgicalHandScrub.controlsDescription`,
            defaultMessage: `Move the surgical hand scrub stage slider to step through the six preparation, scrubbing, rinsing, and drying actions.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.surgicalHandScrub.stageSelector`,
                  defaultMessage: `Surgical hand scrub stage`,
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
          { title: a, summary: o } = A(n, i),
          s = O[i] ?? O[0];
        return (0, D.jsx)(m, {
          sources: s,
          alt: n.formatMessage(
            {
              id: `learningBlock.surgicalHandScrub.visualizationAlt`,
              defaultMessage: `Surgical hand scrub sequence: {stage}. {summary}`,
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
  M as SurgicalHandScrubCaption,
  j as SurgicalHandScrubControls,
  N as SurgicalHandScrubVisualization,
};
//# sourceMappingURL=visualization-edc8d314da6f.js.map
