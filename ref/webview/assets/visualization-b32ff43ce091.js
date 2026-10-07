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
        `prepare-and-position@2x-134bfa3d3a03.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(`secure-and-finish@2x-e0a018371ad2.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `stitch-both-hole-pairs@2x-c47ede42a45b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `wrap-the-thread-shank@2x-70e2224c5b87.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w = (e) => {
      let t = Number.isFinite(e.stageIndex) ? Math.round(e.stageIndex) : 0;
      return { stageIndex: Math.min(Math.max(t, 0), 3) };
    };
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
        prepareTitle: {
          id: `learningBlock.sewingOnAButton.prepareTitle`,
          defaultMessage: `Prepare and position`,
        },
        prepareSummary: {
          id: `learningBlock.sewingOnAButton.prepareSummary`,
          defaultMessage: `Align the four-hole button on the right side, then bring knotted, doubled thread up from the wrong side.`,
        },
        stitchTitle: {
          id: `learningBlock.sewingOnAButton.stitchTitle`,
          defaultMessage: `Stitch both hole pairs`,
        },
        stitchSummary: {
          id: `learningBlock.sewingOnAButton.stitchSummary`,
          defaultMessage: `Repeat neat parallel passes through both pairs of holes, keeping the thread snug and the cloth smooth.`,
        },
        shankTitle: {
          id: `learningBlock.sewingOnAButton.shankTitle`,
          defaultMessage: `Wrap the thread shank`,
        },
        shankSummary: {
          id: `learningBlock.sewingOnAButton.shankSummary`,
          defaultMessage: `Leave a small gap, bring the needle out beneath the button, and wrap the joining strands several times.`,
        },
        finishTitle: {
          id: `learningBlock.sewingOnAButton.finishTitle`,
          defaultMessage: `Secure and finish`,
        },
        finishSummary: {
          id: `learningBlock.sewingOnAButton.finishSummary`,
          defaultMessage: `Take the needle to the wrong side, knot and trim the thread, and leave shank room for the buttonhole layer.`,
        },
        selector: {
          id: `learningBlock.sewingOnAButton.selector`,
          defaultMessage: `Sewing stage`,
        },
        visualAria: {
          id: `learningBlock.sewingOnAButton.visualAria`,
          defaultMessage: `Sewing on a four-hole button: {title}. {summary}`,
        },
      })),
      (k = (e, t) => {
        let n = [
            [O.prepareTitle, O.prepareSummary],
            [O.stitchTitle, O.stitchSummary],
            [O.shankTitle, O.shankSummary],
            [O.finishTitle, O.finishSummary],
          ],
          [r, i] = n[t] ?? n[0];
        return { title: e.formatMessage(r), summary: e.formatMessage(i) };
      }),
      (A = ({ values: e, presentationMode: t }) => {
        let n = i(),
          { stageIndex: r } = w(e),
          { title: a, summary: o } = k(n, r);
        return (0, E.jsx)(
          h,
          {
            sources: D[r] ?? D[0],
            alt: n.formatMessage(O.visualAria, { title: a, summary: o }),
            presentationMode: t,
          },
          r,
        );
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
            id: `learningBlock.sewingOnAButton.controlsDescription`,
            defaultMessage: `Move the sewing-stage slider to inspect each step of attaching a four-hole button.`,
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
  j as SewingOnAButtonCaption,
  M as SewingOnAButtonControls,
  A as SewingOnAButtonVisualization,
};
//# sourceMappingURL=visualization-b32ff43ce091.js.map
