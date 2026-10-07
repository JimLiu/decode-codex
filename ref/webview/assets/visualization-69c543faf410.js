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
      new URL(`learned-response-a43988778c53.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`learned-response@2x-68fc8349dce3.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`learned-response@3x-31370da28e59.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`natural-response-8ddfa673fd96.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`natural-response@2x-2305954e0b18.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`natural-response@3x-fbfacd65836e.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(`neutral-cue-c8e22799e65c.webp?as=url`, import.meta.url).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    k =
      `` +
      new URL(`neutral-cue@2x-3157606a2885.webp?as=url`, import.meta.url).href;
  }))();
}
var j;
function M() {
  return (M = e(() => {
    j =
      `` +
      new URL(`neutral-cue@3x-7eb64e08f67b.webp?as=url`, import.meta.url).href;
  }))();
}
var N;
function P() {
  return (P = e(() => {
    N = `` + new URL(`pairing-6373762c9141.webp?as=url`, import.meta.url).href;
  }))();
}
var F;
function I() {
  return (I = e(() => {
    F =
      `` + new URL(`pairing@2x-c31c9a1e3e5b.webp?as=url`, import.meta.url).href;
  }))();
}
var L;
function R() {
  return (R = e(() => {
    L =
      `` + new URL(`pairing@3x-43b02c6a4e8a.webp?as=url`, import.meta.url).href;
  }))();
}
var z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    ((z = [`natural-response`, `neutral-cue`, `pairing`, `learned-response`]),
      (B = (e) => {
        let t = Number.isFinite(e.stageIndex) ? Math.round(e.stageIndex) : 0;
        return { stageIndex: Math.min(Math.max(t, 0), z.length - 1) };
      }),
      (V = (e) => {
        let { stageIndex: t } = B(e);
        return z[t];
      }),
      (H = (e, t) => {
        switch (t) {
          case `natural-response`:
            return e.formatMessage({
              id: `learningBlock.classicalConditioning.stage.naturalResponse.title`,
              defaultMessage: `Natural response`,
            });
          case `neutral-cue`:
            return e.formatMessage({
              id: `learningBlock.classicalConditioning.stage.neutralCue.title`,
              defaultMessage: `Neutral cue`,
            });
          case `pairing`:
            return e.formatMessage({
              id: `learningBlock.classicalConditioning.stage.pairing.title`,
              defaultMessage: `Pairing`,
            });
          case `learned-response`:
            return e.formatMessage({
              id: `learningBlock.classicalConditioning.stage.learnedResponse.title`,
              defaultMessage: `Learned response`,
            });
        }
      }),
      (U = (e, t) => {
        switch (t) {
          case `natural-response`:
            return [
              e.formatMessage({
                id: `learningBlock.classicalConditioning.stage.naturalResponse.captionStimulus`,
                defaultMessage: `Food is the unconditioned stimulus`,
              }),
              e.formatMessage({
                id: `learningBlock.classicalConditioning.stage.naturalResponse.captionResponse`,
                defaultMessage: `Salivation is the unconditioned response`,
              }),
            ];
          case `neutral-cue`:
            return [
              e.formatMessage({
                id: `learningBlock.classicalConditioning.stage.neutralCue.captionStimulus`,
                defaultMessage: `The whistle is a neutral stimulus`,
              }),
              e.formatMessage({
                id: `learningBlock.classicalConditioning.stage.neutralCue.captionResponse`,
                defaultMessage: `It does not produce salivation yet`,
              }),
            ];
          case `pairing`:
            return [
              e.formatMessage({
                id: `learningBlock.classicalConditioning.stage.pairing.captionStimulus`,
                defaultMessage: `The whistle sounds just before food appears`,
              }),
              e.formatMessage({
                id: `learningBlock.classicalConditioning.stage.pairing.captionResponse`,
                defaultMessage: `Food still produces salivation`,
              }),
            ];
          case `learned-response`:
            return [
              e.formatMessage({
                id: `learningBlock.classicalConditioning.stage.learnedResponse.captionStimulus`,
                defaultMessage: `The whistle is the conditioned stimulus`,
              }),
              e.formatMessage({
                id: `learningBlock.classicalConditioning.stage.learnedResponse.captionResponse`,
                defaultMessage: `Salivation is the conditioned response`,
              }),
            ];
        }
      }),
      (W = (e, t) => {
        let n = V(t);
        return { title: H(e, n), captionLines: U(e, n) };
      }),
      (G = (e, t) => {
        let { title: n, captionLines: r } = W(e, t);
        return e.formatMessage(
          {
            id: `learningBlock.classicalConditioning.visualizationAriaLabel`,
            defaultMessage: `Classical conditioning sequence: {stageTitle}. {stageSummary}`,
          },
          { stageTitle: n, stageSummary: r.join(`. `) },
        );
      }));
  }))();
}
var q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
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
      M(),
      P(),
      I(),
      R(),
      K(),
      (q = i()),
      (J = [
        { oneX: x, twoX: C, threeX: T },
        { oneX: D, twoX: k, threeX: j },
        { oneX: N, twoX: F, threeX: L },
        { oneX: h, twoX: _, threeX: y },
      ]),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = B(e),
          s = i.formatMessage({
            id: `learningBlock.classicalConditioning.stageSelectorLabel`,
            defaultMessage: `Stage`,
          }),
          c = [
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.classicalConditioning.stageOption.food`,
                defaultMessage: `Food`,
              }),
            },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.classicalConditioning.stageOption.cue`,
                defaultMessage: `Cue`,
              }),
            },
            {
              value: 3,
              label: i.formatMessage({
                id: `learningBlock.classicalConditioning.stageOption.pair`,
                defaultMessage: `Pair`,
              }),
            },
            {
              value: 4,
              label: i.formatMessage({
                id: `learningBlock.classicalConditioning.stageOption.learned`,
                defaultMessage: `Learned`,
              }),
            },
          ].map((e, t) => ({ ...e, ariaLabel: H(i, z[t]) }));
        return (0, q.jsx)(l, {
          screenReaderContent: (0, q.jsx)(t, {
            id: `learningBlock.classicalConditioning.controlsDescription`,
            defaultMessage: `Choose a stage to follow how the whistle becomes associated with food.`,
          }),
          children: (0, q.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, q.jsx)(f, {
              inputs: [
                {
                  ariaLabel: s,
                  min: 1,
                  max: z.length,
                  step: 1,
                  options: c,
                  optionLabelFormat: `text`,
                  value: o.stageIndex + 1,
                  onChange: (e) =>
                    n(
                      B({ stageIndex: e - 1 }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = B(e),
          { title: i, captionLines: a } = W(t, n);
        return (0, q.jsxs)(u, {
          children: [
            (0, q.jsx)(c, { content: i, variant: `title` }),
            a.map((e, t) => (0, q.jsx)(c, { content: e }, `caption-${t}`)),
          ],
        });
      }),
      (Z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = B(e),
          a = J[i.stageIndex] ?? J[0],
          o = J.slice(i.stageIndex + 1, i.stageIndex + 3),
          s = G(n, i);
        return (0, q.jsx)(m, {
          sources: a,
          prefetchSources: o,
          alt: s,
          presentationMode: t,
          width: 480,
          height: 320,
        });
      }));
  }))();
}
Q();
export {
  X as ClassicalConditioningCaption,
  Y as ClassicalConditioningControls,
  Z as ClassicalConditioningVisualization,
};
//# sourceMappingURL=visualization-69c543faf410.js.map
