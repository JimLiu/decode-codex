import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import { i as te, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as ne, t as m } from "./learning-block-path-6cee608f096f.js";
import { n as h, t as g } from "./learning-block-image-icon-22e99e57012f.js";
import {
  n as _,
  r as re,
  t as v,
} from "./anatomy-feedback-schematic-623c52ec3296.js";
import {
  a as y,
  i as b,
  n as x,
  r as S,
  t as ie,
} from "./model-81531df3f2e2.js";
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `image-icon-adrenal-v1@3x-1cbfa06c9d9a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(`image-icon-body-v1@3x-4310a02185bc.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    (w(),
      E(),
      (D = {
        adrenal: { colorMode: `semantic`, source: C },
        body: { colorMode: `semantic`, source: T },
      }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      (k = i()),
      n(),
      c(),
      f(),
      h(),
      ne(),
      te(),
      re(),
      O(),
      b(),
      (A = a()),
      (j = 440),
      (M = 340),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = `var(--learning-block-color-companion)`),
      (I = `var(--learning-block-accent)`),
      (L = `var(--learning-block-accent-surface)`),
      (R = `var(--border-heavy)`),
      (z = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (B = `var(--text-primary)`),
      (V = 0.22),
      (H = 0.5),
      (U = ({
        x: e,
        y: t,
        width: n,
        height: r = 28,
        text: i,
        align: a = `left`,
        active: o = !1,
      }) =>
        (0, A.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          "aria-hidden": `true`,
          style: { overflow: `visible` },
          children: (0, A.jsx)(`div`, {
            dir: `auto`,
            className: `flex h-full w-full items-center text-xs ${o ? `font-semibold` : ``} ${a === `center` ? `justify-center text-center` : `text-left`}`,
            style: { color: o ? I : B, overflowWrap: `anywhere` },
            children: i,
          }),
        })),
      (W = (e, t) => {
        switch (t) {
          case `stressor`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.stage.stressor`,
              defaultMessage: `Stressor activates the hypothalamus`,
            });
          case `crh`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.stage.crh`,
              defaultMessage: `Hypothalamus releases CRH`,
            });
          case `acth`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.stage.acth`,
              defaultMessage: `Anterior pituitary releases ACTH`,
            });
          case `cortisol`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.stage.cortisol`,
              defaultMessage: `Adrenal cortex releases cortisol`,
            });
          case `feedback`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.stage.feedback`,
              defaultMessage: `Cortisol restores feedback`,
            });
        }
      }),
      (G = (e, t) => {
        switch (t) {
          case `stressor`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.caption.stressor`,
              defaultMessage: `A stressor activates the hypothalamus`,
            });
          case `crh`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.caption.crh`,
              defaultMessage: `The hypothalamus releases CRH`,
            });
          case `acth`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.caption.acth`,
              defaultMessage: `CRH causes the anterior pituitary to release ACTH`,
            });
          case `cortisol`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.caption.cortisol`,
              defaultMessage: `ACTH causes the adrenal cortex to release cortisol`,
            });
          case `feedback`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.caption.feedback`,
              defaultMessage: `Cortisol inhibits the hypothalamus and anterior pituitary`,
            });
        }
      }),
      (K = (e, t) => {
        switch (t) {
          case `stressor`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.signal.stressor`,
              defaultMessage: `Stressor`,
            });
          case `crh`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.signal.crh`,
              defaultMessage: `CRH`,
            });
          case `acth`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.signal.acth`,
              defaultMessage: `ACTH`,
            });
          case `cortisol`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.signal.cortisol`,
              defaultMessage: `Cortisol`,
            });
          case `feedback`:
            return e.formatMessage({
              id: `learningBlock.cortisolRegulationV2.signal.feedback`,
              defaultMessage: `inhibition`,
            });
        }
      }),
      (q = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.cortisolRegulationV2.visualizationAriaLabel`,
            defaultMessage: `Hypothalamic-pituitary-adrenal axis. Selected stage: {stage}. A stressor activates the hypothalamus, the hypothalamus releases CRH, CRH stimulates the anterior pituitary, ACTH stimulates the adrenal cortex, and cortisol inhibits the hypothalamus and anterior pituitary. {takeaway}`,
          },
          { stage: W(e, t), takeaway: G(e, t) },
        )),
      (J = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = S(e);
        return (0, A.jsx)(d, { children: (0, A.jsx)(l, { content: G(t, n) }) });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          s = S(a),
          c = a.stepIndex + 1,
          l = i.formatMessage({
            id: `learningBlock.cortisolRegulationV2.control.label`,
            defaultMessage: `HPA axis stage`,
          });
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.cortisolRegulationV2.control.description`,
            defaultMessage: `Move through the stages to trace a stress signal down the HPA axis and cortisol feedback back to both upstream glands.`,
          }),
          children: (0, A.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, A.jsx)(ee, {
              inputs: [
                {
                  ariaLabel: l,
                  ariaValueText: W(i, s),
                  min: x.min + 1,
                  max: x.max + 1,
                  step: x.step,
                  sliderStyle: `stepped`,
                  value: c,
                  formatValueForInput: () => ``,
                  onChange: (e) => {
                    (0, k.startTransition)(() => {
                      n(
                        y({ stepIndex: e - 1 }),
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                  },
                },
              ],
            }),
          }),
        });
      }),
      (X = (e, t) => (e === t ? 1 : e < t ? H : V)),
      (Z = ({ stage: e, intl: t, isThumbnail: n }) => {
        let r = ie.indexOf(e),
          i = e === `feedback`,
          a = i ? 1 : V,
          o = e === `stressor` || e === `crh` || i,
          s = e === `acth` || i,
          c = e === `cortisol`,
          l = t.formatMessage({
            id: `learningBlock.cortisolRegulationV2.label.hypothalamus`,
            defaultMessage: `Hypothalamus`,
          }),
          u = t.formatMessage({
            id: `learningBlock.cortisolRegulationV2.label.pituitary`,
            defaultMessage: `Anterior pituitary`,
          }),
          d = t.formatMessage({
            id: `learningBlock.cortisolRegulationV2.label.adrenalCortex`,
            defaultMessage: `Adrenal cortex`,
          });
        return (0, A.jsxs)(A.Fragment, {
          children: [
            (0, A.jsx)(`g`, {
              "data-anatomy-body": `endocrine`,
              transform: `translate(10 0)`,
              opacity: 0.8,
              children: n
                ? (0, A.jsx)(v, { outlineColor: R, surfaceColor: z })
                : (0, A.jsx)(g, {
                    asset: D.body,
                    x: 134.5,
                    y: 9,
                    width: 150,
                    height: 310,
                  }),
            }),
            (0, A.jsx)(`g`, {
              "data-cortisol-path": `feedback-hypothalamus`,
              children: (0, A.jsx)(_, {
                color: F,
                endTangent: { from: { x: 268, y: 50 }, to: { x: 250, y: 50 } },
                opacity: a,
                path: `M 220 220 C 324 232 361 177 354 112 C 350 71 313 50 250 50`,
                strokeWidth: i ? 3 : 2,
                target: { x: 250, y: 50 },
              }),
            }),
            (0, A.jsx)(`g`, {
              "data-cortisol-path": `feedback-pituitary`,
              children: (0, A.jsx)(_, {
                color: F,
                endTangent: { from: { x: 268, y: 69 }, to: { x: 250, y: 69 } },
                opacity: a,
                path: `M 220 220 C 301 224 334 177 328 124 C 324 88 294 69 250 69`,
                strokeWidth: i ? 3 : 2,
                target: { x: 250, y: 69 },
              }),
            }),
            o
              ? (0, A.jsx)(`ellipse`, {
                  cx: 220,
                  cy: 48,
                  rx: 17,
                  ry: 12,
                  fill: L,
                })
              : null,
            s
              ? (0, A.jsx)(`ellipse`, {
                  cx: 220,
                  cy: 69,
                  rx: 15,
                  ry: 11,
                  fill: L,
                })
              : null,
            c
              ? (0, A.jsx)(`ellipse`, {
                  cx: 220,
                  cy: 165,
                  rx: 39,
                  ry: 19,
                  fill: L,
                })
              : null,
            (0, A.jsx)(`ellipse`, {
              "data-cortisol-node": `hypothalamus`,
              cx: 220,
              cy: 48,
              rx: 8,
              ry: 5,
              fill: N,
              stroke: o ? I : z,
              strokeWidth: o ? 3 : 2,
            }),
            (0, A.jsx)(`ellipse`, {
              "data-cortisol-node": `pituitary`,
              cx: 220,
              cy: 69,
              rx: 8,
              ry: 5,
              fill: N,
              stroke: s ? I : z,
              strokeWidth: s ? 3 : 2,
            }),
            n
              ? null
              : (0, A.jsxs)(`g`, {
                  "data-cortisol-node": `adrenal-cortex`,
                  children: [
                    (0, A.jsx)(g, {
                      asset: D.adrenal,
                      x: 174,
                      y: 151,
                      width: 38,
                      height: 57,
                    }),
                    (0, A.jsx)(`g`, {
                      transform: `translate(440 0) scale(-1 1)`,
                      children: (0, A.jsx)(g, {
                        asset: D.adrenal,
                        x: 174,
                        y: 151,
                        width: 38,
                        height: 57,
                      }),
                    }),
                  ],
                }),
            n
              ? (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsxs)(`g`, {
                      "data-cortisol-node": `kidneys`,
                      fill: R,
                      fillOpacity: 0.45,
                      children: [
                        (0, A.jsx)(`path`, {
                          d: `M194 172c-12 0-18 10-16 22 2 10 9 16 17 12 6-3 7-10 4-17-2-6 1-11 7-13-3-3-7-4-12-4Z`,
                        }),
                        (0, A.jsx)(`path`, {
                          d: `M246 172c12 0 18 10 16 22-2 10-9 16-17 12-6-3-7-10-4-17 2-6-1-11-7-13 3-3 7-4 12-4Z`,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`g`, {
                      "data-cortisol-node": `adrenal-cortex`,
                      fill: P,
                      stroke: c ? I : z,
                      strokeWidth: c ? 3 : 2,
                      strokeLinejoin: `round`,
                      children: [
                        (0, A.jsx)(`path`, {
                          d: `M178 172c3-11 10-17 19-17 6 0 10 3 12 8-11-3-21 0-31 9Z`,
                        }),
                        (0, A.jsx)(`path`, {
                          d: `M262 172c-3-11-10-17-19-17-6 0-10 3-12 8 11-3 21 0 31 9Z`,
                        }),
                      ],
                    }),
                  ],
                })
              : null,
            (0, A.jsx)(p, {
              from: { x: 119, y: 48 },
              to: { x: 207, y: 48 },
              variant: `roundedArrowAccent`,
              color: N,
              strokeWidth: e === `stressor` ? 4 : 2,
              opacity: X(0, r),
              "data-cortisol-path": `stressor`,
            }),
            (0, A.jsx)(p, {
              from: { x: 220, y: 55 },
              to: { x: 220, y: 62 },
              variant: `roundedArrowAccent`,
              color: N,
              strokeWidth: e === `crh` ? 4 : 2,
              opacity: X(1, r),
              "data-cortisol-path": `crh`,
            }),
            (0, A.jsx)(m, {
              points: [
                { x: 220, y: 76 },
                { x: 220, y: 119 },
                { x: 220, y: 155 },
              ],
              variant: `roundedArrowAccent`,
              color: N,
              strokeWidth: e === `acth` ? 4 : 2,
              opacity: X(2, r),
              "data-cortisol-path": `acth`,
            }),
            (0, A.jsx)(m, {
              points: [
                { x: 220, y: 172 },
                { x: 220, y: 196 },
                { x: 220, y: 220 },
              ],
              variant: `roundedArrowAccent`,
              color: P,
              strokeWidth: e === `cortisol` ? 4 : 2,
              opacity: X(3, r),
              "data-cortisol-path": `cortisol-release`,
            }),
            n
              ? null
              : (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsx)(U, {
                      x: 285,
                      y: 35,
                      width: 145,
                      text: l,
                      active: o,
                    }),
                    (0, A.jsx)(U, {
                      x: 285,
                      y: 58,
                      width: 145,
                      text: u,
                      active: s,
                    }),
                    (0, A.jsx)(U, {
                      x: 285,
                      y: 151,
                      width: 145,
                      text: d,
                      active: c,
                    }),
                    (0, A.jsx)(U, {
                      x: 24,
                      y: 137,
                      width: 99,
                      height: 46,
                      text: K(t, e),
                      align: `center`,
                      active: !0,
                    }),
                  ],
                }),
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = t === `thumbnail`;
        return (0, A.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center ${a ? `p-4` : `learning-block-wide-safe-bottom`}`,
          children: (0, A.jsx)(`svg`, {
            viewBox: a ? `82 18 276 310` : `0 0 ${j} ${M}`,
            role: `img`,
            "aria-label": q(n, i),
            className: `h-full max-h-[340px] w-full max-w-[440px]`,
            "data-cortisol-regulation-stage": i,
            children: (0, A.jsx)(Z, { stage: i, intl: n, isThumbnail: a }),
          }),
        });
      }));
  }))();
}
$();
export {
  J as CortisolRegulationCaption,
  Y as CortisolRegulationControls,
  Q as CortisolRegulationVisualization,
};
//# sourceMappingURL=visualization-aceb4d93062a.js.map
