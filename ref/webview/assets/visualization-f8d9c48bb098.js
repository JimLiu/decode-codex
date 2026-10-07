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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import { n as ee, t as v } from "./learning-block-image-icon-22e99e57012f.js";
import {
  n as y,
  r as te,
  t as ne,
} from "./anatomy-feedback-schematic-623c52ec3296.js";
import {
  a as b,
  i as re,
  n as x,
  r as S,
  t as ie,
} from "./model-c0f0300b77cc.js";
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`image-icon-body-v1@3x-4310a02185bc.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(
        `image-icon-thyroid-v1@3x-1b90ab071126.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    (w(),
      E(),
      (D = {
        body: { colorMode: `semantic`, source: C },
        thyroid: { colorMode: `semantic`, source: T },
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
      ee(),
      g(),
      m(),
      te(),
      O(),
      re(),
      (A = a()),
      (j = 420),
      (M = 340),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--learning-block-color-secondary)`),
      (F = `var(--learning-block-color-companion)`),
      (I = `var(--learning-block-accent)`),
      (L = `var(--learning-block-accent-surface)`),
      (R = `var(--border-heavy)`),
      (z = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (B = `var(--text-primary)`),
      (V = 0.3),
      (H = 0.62),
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
            style: {
              color: o ? I : B,
              lineHeight: 1.2,
              overflowWrap: `anywhere`,
              textWrap: `balance`,
            },
            children: i,
          }),
        })),
      (W = (e, t) => {
        switch (t) {
          case `low-feedback`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.stage.lowFeedback`,
              defaultMessage: `Low T3 and T4 weaken feedback`,
            });
          case `trh-release`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.stage.trhRelease`,
              defaultMessage: `Hypothalamus releases TRH`,
            });
          case `tsh-release`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.stage.tshRelease`,
              defaultMessage: `Anterior pituitary releases TSH`,
            });
          case `thyroid-output`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.stage.thyroidOutput`,
              defaultMessage: `Thyroid releases T3 and T4`,
            });
          case `restored-feedback`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.stage.restoredFeedback`,
              defaultMessage: `Rising T3 and T4 restore feedback`,
            });
        }
      }),
      (G = (e, t) => {
        switch (t) {
          case `low-feedback`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.caption.lowFeedback`,
              defaultMessage: `Low circulating T3/T4 weaken inhibition, so hypothalamic TRH rises`,
            });
          case `trh-release`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.caption.trhRelease`,
              defaultMessage: `Weaker feedback allows the hypothalamus to release TRH`,
            });
          case `tsh-release`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.caption.tshRelease`,
              defaultMessage: `TRH causes the anterior pituitary to release TSH`,
            });
          case `thyroid-output`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.caption.thyroidOutput`,
              defaultMessage: `TSH causes the thyroid to release T3 and T4`,
            });
          case `restored-feedback`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.caption.restoredFeedback`,
              defaultMessage: `T3 and T4 inhibit the hypothalamus and anterior pituitary`,
            });
        }
      }),
      (K = (e, t) => {
        switch (t) {
          case `low-feedback`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.signal.lowFeedback`,
              defaultMessage: `Low T3 + T4: weak inhibition`,
            });
          case `trh-release`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.signal.trh`,
              defaultMessage: `TRH increases`,
            });
          case `tsh-release`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.signal.tsh`,
              defaultMessage: `TSH increases`,
            });
          case `thyroid-output`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.signal.output`,
              defaultMessage: `T3 + T4 increase`,
            });
          case `restored-feedback`:
            return e.formatMessage({
              id: `learningBlock.thyroidRegulation.signal.strongFeedback`,
              defaultMessage: `T3 + T4 inhibit`,
            });
        }
      }),
      (q = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.thyroidRegulation.visualizationAriaLabel`,
            defaultMessage: `Hypothalamic-pituitary-thyroid axis. Selected stage: {stage}. TRH stimulates the anterior pituitary, TSH stimulates the thyroid, the thyroid releases T3 and T4 into circulation, and circulating thyroid hormones inhibit the hypothalamus and anterior pituitary. {takeaway}`,
          },
          { stage: W(e, t), takeaway: G(e, t) },
        )),
      (J = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = S(e);
        return (0, A.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, A.jsx)(l, { content: W(t, n), variant: `title` }),
            (0, A.jsx)(l, { content: G(t, n) }),
          ],
        });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = b(e),
          s = S(a),
          c = a.stepIndex + 1,
          l = i.formatMessage({
            id: `learningBlock.thyroidRegulation.control.label`,
            defaultMessage: `HPT axis stage`,
          });
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.thyroidRegulation.control.description`,
            defaultMessage: `Move through the stages to trace stimulation down the HPT axis and negative feedback back to both upstream glands.`,
          }),
          children: (0, A.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, A.jsx)(p, {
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
                        b({ stepIndex: e - 1 }),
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
          i = e === `low-feedback`,
          a = e === `restored-feedback`,
          o = n ? 0.72 : a ? 1 : i ? H : V,
          s = e === `trh-release` || a,
          c = e === `tsh-release` || a,
          l = e === `thyroid-output`,
          u = t.formatMessage({
            id: `learningBlock.thyroidRegulation.label.hypothalamus`,
            defaultMessage: `Hypothalamus`,
          }),
          d = t.formatMessage({
            id: `learningBlock.thyroidRegulation.label.pituitary`,
            defaultMessage: `Anterior pituitary`,
          }),
          f = t.formatMessage({
            id: `learningBlock.thyroidRegulation.label.thyroid`,
            defaultMessage: `Thyroid gland`,
          }),
          p = (() => {
            switch (e) {
              case `trh-release`:
                return { x: 92, y: 43, width: 116 };
              case `tsh-release`:
                return { x: 92, y: 70, width: 116 };
              case `thyroid-output`:
                return { x: 238, y: 140, width: 152 };
              case `low-feedback`:
              case `restored-feedback`:
                return { x: 8, y: 137, width: 132 };
            }
          })(),
          m = (e) => (n ? 0.72 : X(e, r - 1));
        return (0, A.jsxs)(A.Fragment, {
          children: [
            (0, A.jsx)(`g`, {
              "data-anatomy-body": `endocrine`,
              transform: `translate(10 0)`,
              opacity: 0.8,
              children: n
                ? (0, A.jsx)(ne, { outlineColor: R, surfaceColor: z })
                : (0, A.jsx)(v, {
                    asset: D.body,
                    x: 134.5,
                    y: 9,
                    width: 150,
                    height: 310,
                  }),
            }),
            (0, A.jsx)(`g`, {
              "data-thyroid-path": `feedback-hypothalamus`,
              children: (0, A.jsx)(y, {
                color: F,
                endTangent: { from: { x: 194, y: 50 }, to: { x: 213, y: 50 } },
                opacity: o,
                path: `M 220 230 C 125 255 101 185 108 132 C 113 93 145 51 213 50`,
                strokeWidth: n || a ? 3 : 2.5,
                target: { x: 213, y: 50 },
              }),
            }),
            (0, A.jsx)(`g`, {
              "data-thyroid-path": `feedback-pituitary`,
              children: (0, A.jsx)(y, {
                color: F,
                endTangent: { from: { x: 194, y: 69 }, to: { x: 212, y: 68 } },
                opacity: o,
                path: `M 220 230 C 140 242 123 184 126 139 C 128 103 156 70 212 68`,
                strokeWidth: n || a ? 3 : 2.5,
                target: { x: 212, y: 68 },
              }),
            }),
            s
              ? (0, A.jsx)(`circle`, { cx: 220, cy: 48, r: 14, fill: L })
              : null,
            c
              ? (0, A.jsx)(`ellipse`, {
                  cx: 220,
                  cy: 69,
                  rx: 15,
                  ry: 11,
                  fill: L,
                })
              : null,
            l
              ? (0, A.jsx)(`ellipse`, {
                  cx: 220,
                  cy: 108,
                  rx: 26,
                  ry: 19,
                  fill: L,
                })
              : null,
            (0, A.jsx)(`circle`, {
              cx: 220,
              cy: 48,
              r: 7,
              fill: N,
              stroke: s ? I : z,
              strokeWidth: s ? 3 : 2,
            }),
            (0, A.jsx)(`ellipse`, {
              cx: 220,
              cy: 69,
              rx: 8,
              ry: 5,
              fill: N,
              stroke: c ? I : z,
              strokeWidth: c ? 3 : 2,
            }),
            n
              ? (0, A.jsx)(`path`, {
                  d: `M 220 101 C 211 92 200 96 201 108 C 202 119 212 121 220 114 C 228 121 238 119 239 108 C 240 96 229 92 220 101 Z`,
                  fill: P,
                  stroke: l ? I : z,
                  strokeWidth: l ? 3 : 2,
                  strokeLinejoin: `round`,
                })
              : (0, A.jsx)(v, {
                  asset: D.thyroid,
                  x: 197,
                  y: 91,
                  width: 46,
                  height: 34,
                }),
            (0, A.jsx)(h, {
              from: { x: 220, y: 56 },
              to: { x: 220, y: 62 },
              variant: `roundedArrowAccent`,
              color: N,
              strokeWidth: n || e === `trh-release` ? 4 : 2,
              opacity: m(0),
              "data-thyroid-path": `trh`,
            }),
            (0, A.jsx)(h, {
              from: { x: 220, y: 76 },
              to: { x: 220, y: 96 },
              variant: `roundedArrowAccent`,
              color: N,
              strokeWidth: n || e === `tsh-release` ? 4 : 2,
              opacity: m(1),
              "data-thyroid-path": `tsh`,
            }),
            (0, A.jsx)(_, {
              points: [
                { x: 220, y: 118 },
                { x: 220, y: 158 },
                { x: 220, y: 230 },
              ],
              variant: `roundedArrowAccent`,
              color: P,
              strokeWidth: n || e === `thyroid-output` ? 4 : 2,
              opacity: m(2),
              "data-thyroid-path": `thyroid-output`,
            }),
            n
              ? null
              : (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsx)(U, {
                      x: 272,
                      y: 22,
                      width: 144,
                      height: 36,
                      text: u,
                      active: s,
                    }),
                    (0, A.jsx)(U, {
                      x: 272,
                      y: 60,
                      width: 144,
                      height: 36,
                      text: d,
                      active: c,
                    }),
                    (0, A.jsx)(U, {
                      x: 272,
                      y: 98,
                      width: 144,
                      height: 36,
                      text: f,
                      active: l,
                    }),
                    (0, A.jsx)(U, {
                      x: p.x,
                      y: p.y,
                      width: p.width,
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
          className: `text-token-text-primary flex h-full w-full min-w-0 items-center justify-center overflow-hidden ${a ? `p-4` : `learning-block-wide-safe-bottom`}`,
          "data-learning-block-wide-width": a ? void 0 : `44rem`,
          children: (0, A.jsx)(`svg`, {
            viewBox: a ? `70 12 300 225` : `0 0 ${j} ${M}`,
            role: `img`,
            "aria-label": q(n, i),
            className: `h-full max-h-[340px] w-full max-w-[420px] min-w-0`,
            "data-thyroid-regulation-stage": i,
            children: (0, A.jsx)(Z, { stage: i, intl: n, isThumbnail: a }),
          }),
        });
      }));
  }))();
}
$();
export {
  J as ThyroidRegulationCaption,
  Y as ThyroidRegulationControls,
  Q as ThyroidRegulationVisualization,
};
//# sourceMappingURL=visualization-f8d9c48bb098.js.map
