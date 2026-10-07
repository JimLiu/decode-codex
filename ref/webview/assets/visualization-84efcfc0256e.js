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
      new URL(`cross-second-wrap@2x-76ba627b7cd0.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`first-wrap@2x-863c96591243.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` + new URL(`tighten@2x-c14ce7e784b0.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `tuck-under-last-wrap@2x-1691b2b37279.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C = (e) => {
      let t = Number.isFinite(e.stageIndex) ? Math.round(e.stageIndex) : 0;
      return { stageIndex: Math.min(Math.max(t, 0), 3) };
    };
  }))();
}
var T, E, D, O, k, A;
function j() {
  return (j = e(() => {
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
      (T = i()),
      (E = [{ oneX: _ }, { oneX: h }, { oneX: x }, { oneX: y }]),
      (D = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.cloveHitch.stage.firstWrap.title`,
                defaultMessage: `First wrap`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.cloveHitch.stage.firstWrap.summary`,
                defaultMessage: `Wrap the working end once around the post; keep the standing part clear.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.cloveHitch.stage.crossSecondWrap.title`,
                defaultMessage: `Cross and second wrap`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.cloveHitch.stage.crossSecondWrap.summary`,
                defaultMessage: `Cross the working end over the standing part and wrap the post again.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.cloveHitch.stage.tuckUnderLastWrap.title`,
                defaultMessage: `Tuck under last wrap`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.cloveHitch.stage.tuckUnderLastWrap.summary`,
                defaultMessage: `Pass the working end under the last wrap, keeping the two crossed turns distinct.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.cloveHitch.stage.tighten.title`,
                defaultMessage: `Tighten`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.cloveHitch.stage.tighten.summary`,
                defaultMessage: `Pull both ends to snug the crossed turns; an unsecured hitch can slip when a load changes.`,
              }),
            };
        }
      }),
      (O = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = C(e),
          { title: i, summary: a } = D(t, n);
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: i, variant: `title` }),
            (0, T.jsx)(c, { content: a }),
          ],
        });
      }),
      (k = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = C(e),
          { title: s } = D(i, o.stageIndex);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.cloveHitch.controlsDescription`,
            defaultMessage: `Move the tying-stage slider to step through a clove hitch around a post.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.cloveHitch.control.stageAria`,
                  defaultMessage: `Clove hitch tying stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: 4,
                step: 1,
                sliderStyle: `stepped`,
                showValueInput: !1,
                value: o.stageIndex + 1,
                onChange: (e) =>
                  n(
                    C({ stageIndex: Math.round(e) - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = C(e),
          { title: a, summary: o } = D(n, i),
          s = E[i] ?? E[0];
        return (0, T.jsx)(m, {
          sources: s,
          alt: n.formatMessage(
            {
              id: `learningBlock.cloveHitch.visualizationAriaLabel`,
              defaultMessage: `Clove hitch around a round post: {stage}. {summary}`,
            },
            { stage: a, summary: o },
          ),
          presentationMode: t,
        });
      }));
  }))();
}
j();
export {
  O as CloveHitchCaption,
  k as CloveHitchControls,
  A as CloveHitchVisualization,
};
//# sourceMappingURL=visualization-84efcfc0256e.js.map
