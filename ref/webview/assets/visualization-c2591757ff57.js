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
  t as ee,
} from "./responsive-image-visualization-5223abab8325.js";
import {
  a as te,
  i as m,
  n as h,
  o as ne,
  r as g,
  s as re,
  t as _,
} from "./model-2afb5f253944.js";
var v;
function y() {
  return (y = e(() => {
    v = `` + new URL(`assemble-1752450ad0a1.webp?as=url`, import.meta.url).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(`assemble@2x-5e10208421ed.webp?as=url`, import.meta.url).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(`assemble@3x-f53c6a480e4f.webp?as=url`, import.meta.url).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w = `` + new URL(`attach-a2ce3a755035.webp?as=url`, import.meta.url).href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` + new URL(`attach@2x-dfef934c4d29.webp?as=url`, import.meta.url).href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    O =
      `` + new URL(`attach@3x-cf0ed8e0447a.webp?as=url`, import.meta.url).href;
  }))();
}
var A;
function j() {
  return (j = e(() => {
    A =
      `` +
      new URL(`copy-components-79558303043c.webp?as=url`, import.meta.url).href;
  }))();
}
var M;
function N() {
  return (N = e(() => {
    M =
      `` +
      new URL(`copy-components@2x-64d1c3034759.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var P;
function F() {
  return (F = e(() => {
    P =
      `` +
      new URL(`copy-components@3x-ff5d746f7724.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var I;
function L() {
  return (L = e(() => {
    I =
      `` +
      new URL(`enter-uncoat-cad1df957321.webp?as=url`, import.meta.url).href;
  }))();
}
var R;
function z() {
  return (z = e(() => {
    R =
      `` +
      new URL(`enter-uncoat@2x-e69c18b13cbc.webp?as=url`, import.meta.url).href;
  }))();
}
var B;
function V() {
  return (V = e(() => {
    B =
      `` +
      new URL(`enter-uncoat@3x-59e0d472d2a8.webp?as=url`, import.meta.url).href;
  }))();
}
var H;
function U() {
  return (U = e(() => {
    H =
      `` +
      new URL(`release-budding-bcc6f34cd21b.webp?as=url`, import.meta.url).href;
  }))();
}
var W;
function G() {
  return (G = e(() => {
    W =
      `` +
      new URL(`release-budding@2x-7590985add35.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var K;
function q() {
  return (q = e(() => {
    K =
      `` +
      new URL(`release-budding@3x-b4568a89b0b6.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      y(),
      x(),
      C(),
      T(),
      D(),
      k(),
      j(),
      N(),
      F(),
      L(),
      z(),
      V(),
      U(),
      G(),
      q(),
      ne(),
      (J = i()),
      (Y = [
        { oneX: w, twoX: E, threeX: O },
        { oneX: I, twoX: R, threeX: B },
        { oneX: A, twoX: M, threeX: P },
        { oneX: v, twoX: b, threeX: S },
        { oneX: H, twoX: W, threeX: K },
      ]),
      (X = ({ values: e }) => {
        let t = r(),
          [n, i] = h(e, t).split(`
`);
        return (0, J.jsxs)(u, {
          children: [
            (0, J.jsx)(c, { content: n, variant: `title` }),
            (0, J.jsx)(c, { content: i }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = g(e),
          s = i.formatMessage({
            id: `learningBlock.virusLifeCycle.stage`,
            defaultMessage: `Stage`,
          }),
          c = m(o.activeStage.id, i);
        return (0, J.jsx)(l, {
          screenReaderContent: (0, J.jsx)(t, {
            id: `learningBlock.virusLifeCycle.stageControlDescription`,
            defaultMessage: `Move the stage slider from attachment to release to see how one virus uses a host cell to make many new viruses.`,
          }),
          children: (0, J.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, J.jsx)(f, {
              inputs: [
                {
                  ariaLabel: s,
                  ariaValueText: c,
                  min: _.min,
                  max: _.max,
                  step: _.step,
                  sliderStyle: `stepped`,
                  value: o.safeValues.stage,
                  onChange: (e) => {
                    n(
                      re({ stage: e }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                },
              ],
            }),
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = g(e),
          a = Y[i.safeValues.stage - 1] ?? Y[0],
          o = Y.slice(i.safeValues.stage, i.safeValues.stage + 2),
          s = m(i.activeStage.id, n),
          c = te(i.activeStage.id, n),
          l = n.formatMessage(
            {
              id: `learningBlock.virusLifeCycle.visualizationSummary`,
              defaultMessage: `Virus life cycle stage {stage}: {takeaway}`,
            },
            { stage: s, takeaway: c },
          );
        return (0, J.jsx)(ee, {
          sources: a,
          prefetchSources: o,
          alt: l,
          presentationMode: t,
        });
      }));
  }))();
}
$();
export {
  X as VirusLifeCycleCaption,
  Z as VirusLifeCycleControls,
  Q as VirusLifeCycleVisualization,
};
//# sourceMappingURL=visualization-c2591757ff57.js.map
