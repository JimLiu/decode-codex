import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import {
  n as m,
  t as h,
} from "./responsive-image-visualization-5223abab8325.js";
var g;
function _() {
  return (_ = e(() => {
    g =
      `` +
      new URL(
        `align-wheels-at-rim@2x-a834534d2ac0.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(
        `release-and-lift-lid-safely@2x-2fb9f9ff62ac.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(`squeeze-to-engage@2x-fc2e289eb007.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(`turn-around-can@2x-f88b2b6fc67c.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w = (e) => ({
      stageIndex: Number.isFinite(e.stageIndex)
        ? Math.min(3, Math.max(0, Math.round(e.stageIndex)))
        : 0,
    });
  }))();
}
var E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      _(),
      y(),
      x(),
      C(),
      T(),
      (E = a()),
      (D = [{ oneX: g }, { oneX: b }, { oneX: S }, { oneX: v }]),
      (O = t({
        alignTitle: {
          id: `learningBlock.usingAManualCanOpener.alignTitle`,
          defaultMessage: `Align wheels at rim`,
        },
        alignSummary: {
          id: `learningBlock.usingAManualCanOpener.alignSummary`,
          defaultMessage: `With the handles open, set the toothed feed gear below the outer lip and the cutting wheel on the lid just inside the rim.`,
        },
        squeezeTitle: {
          id: `learningBlock.usingAManualCanOpener.squeezeTitle`,
          defaultMessage: `Squeeze to engage`,
        },
        squeezeSummary: {
          id: `learningBlock.usingAManualCanOpener.squeezeSummary`,
          defaultMessage: `Squeeze the handles firmly so the rim is clamped between the wheels and the cutting wheel starts the cut.`,
        },
        turnTitle: {
          id: `learningBlock.usingAManualCanOpener.turnTitle`,
          defaultMessage: `Turn around can`,
        },
        turnSummary: {
          id: `learningBlock.usingAManualCanOpener.turnSummary`,
          defaultMessage: `Keep the handles closed and turn the knob steadily until the cut travels all the way around and rejoins its starting point.`,
        },
        releaseTitle: {
          id: `learningBlock.usingAManualCanOpener.releaseTitle`,
          defaultMessage: `Release and lift lid safely`,
        },
        releaseSummary: {
          id: `learningBlock.usingAManualCanOpener.releaseSummary`,
          defaultMessage: `Release the opener and lift or tip the separated lid away, keeping fingers clear of the potentially sharp lid and rim edges.`,
        },
        selector: {
          id: `learningBlock.usingAManualCanOpener.selector`,
          defaultMessage: `Can-opening stage`,
        },
        visualAria: {
          id: `learningBlock.usingAManualCanOpener.visualAria`,
          defaultMessage: `Using a conventional manual can opener: {title}. {summary}`,
        },
      })),
      (k = (e, t) => {
        let n = [
            [O.alignTitle, O.alignSummary],
            [O.squeezeTitle, O.squeezeSummary],
            [O.turnTitle, O.turnSummary],
            [O.releaseTitle, O.releaseSummary],
          ],
          [r, i] = n[t] ?? n[0];
        return { title: e.formatMessage(r), summary: e.formatMessage(i) };
      }),
      (A = ({ values: e, presentationMode: t }) => {
        let n = i(),
          { stageIndex: r } = w(e),
          { title: a, summary: o } = k(n, r);
        return (0, E.jsx)(h, {
          sources: D[r] ?? D[0],
          alt: n.formatMessage(O.visualAria, { title: a, summary: o }),
          presentationMode: t,
        });
      }),
      (j = ({ values: e }) => {
        let t = i(),
          { stageIndex: n } = w(e),
          { title: r, summary: a } = k(t, n);
        return (0, E.jsxs)(d, {
          children: [
            (0, E.jsx)(l, { content: r, variant: `title` }),
            (0, E.jsx)(l, { content: a }),
          ],
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        let r = i(),
          { stageIndex: a } = w(e),
          { title: s } = k(r, a);
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.usingAManualCanOpener.controlsDescription`,
            defaultMessage: `Move the can-opening-stage slider to inspect each step of using a conventional manual can opener.`,
          }),
          children: (0, E.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage(O.selector),
                ariaValueText: s,
                min: 0,
                max: 3,
                step: 1,
                sliderStyle: `stepped`,
                value: a,
                onChange: (e) =>
                  t(
                    w({ stageIndex: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
N();
export {
  j as UsingAManualCanOpenerCaption,
  M as UsingAManualCanOpenerControls,
  A as UsingAManualCanOpenerVisualization,
};
//# sourceMappingURL=visualization-2b9b1b458757.js.map
