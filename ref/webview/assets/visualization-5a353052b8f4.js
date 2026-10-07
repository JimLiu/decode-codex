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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import { i as te, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as ne, t as g } from "./learning-block-path-6cee608f096f.js";
import { n as re, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
import {
  n as v,
  r as ie,
  t as ae,
} from "./anatomy-feedback-schematic-623c52ec3296.js";
import {
  a as oe,
  n as y,
  o as b,
  r as x,
  t as S,
} from "./model-ff8cd9e1b433.js";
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
var k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  se,
  ce,
  le,
  ue;
function de() {
  return (de = e(() => {
    (s(),
      (k = i()),
      n(),
      c(),
      f(),
      m(),
      re(),
      ne(),
      te(),
      ie(),
      O(),
      oe(),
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
      (W = (e, t, n) => {
        if (t === `low`)
          switch (n) {
            case `sensing`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.stage.lowSensing`,
                defaultMessage: `Low calcium is sensed`,
              });
            case `hormones`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.stage.lowHormones`,
                defaultMessage: `PTH release increases`,
              });
            case `targets`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.stage.lowTargets`,
                defaultMessage: `Target organs raise calcium`,
              });
            case `feedback`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.stage.lowFeedback`,
                defaultMessage: `Calcium rises toward normal`,
              });
          }
        switch (n) {
          case `sensing`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.stage.highSensing`,
              defaultMessage: `High calcium is sensed`,
            });
          case `hormones`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.stage.highHormones`,
              defaultMessage: `PTH falls; calcitonin rises modestly`,
            });
          case `targets`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.stage.highTargets`,
              defaultMessage: `Calcium-raising effects decrease`,
            });
          case `feedback`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.stage.highFeedback`,
              defaultMessage: `Calcium falls toward normal`,
            });
        }
      }),
      (G = (e, t, n) => {
        if (t === `low`)
          switch (n) {
            case `sensing`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.caption.lowSensing`,
                defaultMessage: `The parathyroid glands sense low blood calcium`,
              });
            case `hormones`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.caption.lowHormones`,
                defaultMessage: `The parathyroid glands release more PTH`,
              });
            case `targets`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.caption.lowTargets`,
                defaultMessage: `PTH raises blood calcium through bone and kidneys, while active vitamin D increases intestinal absorption`,
              });
            case `feedback`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.caption.lowFeedback`,
                defaultMessage: `As blood calcium rises toward normal, PTH release decreases`,
              });
          }
        switch (n) {
          case `sensing`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.caption.highSensing`,
              defaultMessage: `The parathyroid glands and thyroid C cells sense high blood calcium`,
            });
          case `hormones`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.caption.highHormones`,
              defaultMessage: `PTH release decreases, while thyroid C cells release a modest amount of calcitonin`,
            });
          case `targets`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.caption.highTargets`,
              defaultMessage: `Lower PTH reduces calcium-raising effects, while calcitonin modestly inhibits bone resorption`,
            });
          case `feedback`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.caption.highFeedback`,
              defaultMessage: `As blood calcium falls toward normal, the hormone response diminishes`,
            });
        }
      }),
      (K = (e, t, n) => {
        if (t === `low`)
          switch (n) {
            case `sensing`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.signal.lowSensing`,
                defaultMessage: `low calcium`,
              });
            case `hormones`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.signal.pthIncrease`,
                defaultMessage: `PTH increases`,
              });
            case `targets`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.signal.raiseCalcium`,
                defaultMessage: `calcium rises`,
              });
            case `feedback`:
              return e.formatMessage({
                id: `learningBlock.calciumFeedbackV2.signal.pthInhibition`,
                defaultMessage: `PTH inhibition`,
              });
          }
        switch (n) {
          case `sensing`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.signal.highSensing`,
              defaultMessage: `high calcium`,
            });
          case `hormones`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.signal.highHormones`,
              defaultMessage: `PTH down calcitonin up`,
            });
          case `targets`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.signal.lowerCalcium`,
              defaultMessage: `calcium falls`,
            });
          case `feedback`:
            return e.formatMessage({
              id: `learningBlock.calciumFeedbackV2.signal.responseEases`,
              defaultMessage: `response eases`,
            });
        }
      }),
      (q = (e, t, n) =>
        e.formatMessage(
          {
            id: `learningBlock.calciumFeedbackV2.visualizationAriaLabel`,
            defaultMessage: `Calcium regulation body diagram. Selected stage: {stage}. The parathyroid glands, thyroid C cells, bone, kidneys, intestine, and circulating calcium remain in fixed positions. In low calcium, PTH raises blood calcium through bone, kidneys, and active vitamin D. In high calcium, PTH decreases and calcitonin has a modest secondary effect on bone. {takeaway}`,
          },
          { stage: W(e, t, n), takeaway: G(e, t, n) },
        )),
      (J = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = b(e),
          i = y[n.stageIndex];
        return (0, A.jsxs)(d, {
          reserveLines: 2,
          children: [
            (0, A.jsx)(l, {
              content: W(t, n.calciumCondition, i),
              variant: `title`,
            }),
            (0, A.jsx)(l, { content: G(t, n.calciumCondition, i) }),
          ],
        });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = b(e),
          s = y[a.stageIndex],
          c = S.indexOf(a.calciumCondition),
          l = a.stageIndex + 1,
          d = i.formatMessage({
            id: `learningBlock.calciumFeedbackV2.controls.condition`,
            defaultMessage: `Starting calcium`,
          }),
          f = i.formatMessage({
            id: `learningBlock.calciumFeedbackV2.controls.stage`,
            defaultMessage: `Calcium regulation stage`,
          }),
          m = (0, k.useMemo)(
            () =>
              p([
                {
                  value: 0,
                  label: i.formatMessage({
                    id: `learningBlock.calciumFeedbackV2.controls.lowOption`,
                    defaultMessage: `Low calcium`,
                  }),
                },
                {
                  value: 1,
                  label: i.formatMessage({
                    id: `learningBlock.calciumFeedbackV2.controls.highOption`,
                    defaultMessage: `High calcium`,
                  }),
                },
              ]),
            [i],
          );
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.calciumFeedbackV2.controls.instructions`,
            defaultMessage: `Choose low or high blood calcium, then move through the stages to trace the regulatory response and negative feedback.`,
          }),
          children: (0, A.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, A.jsx)(ee, {
              inputs: [
                {
                  ariaLabel: d,
                  max: S.length - 1,
                  min: 0,
                  onChange: (e) => {
                    let t = S[e];
                    t &&
                      (0, k.startTransition)(() => {
                        n(
                          { calciumCondition: t, stageIndex: x.defaultValue },
                          o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                        );
                      });
                  },
                  options: m,
                  step: 1,
                  value: c,
                  variable: d,
                  variableFormat: `text`,
                },
                {
                  ariaLabel: f,
                  ariaValueText: W(i, a.calciumCondition, s),
                  min: x.min + 1,
                  max: x.max + 1,
                  step: x.step,
                  sliderStyle: `stepped`,
                  value: l,
                  formatValueForInput: () => ``,
                  onChange: (e) => {
                    (0, k.startTransition)(() => {
                      n(
                        { ...a, stageIndex: e - 1 },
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
      (Z = ({ active: e, condition: t, illustrated: n = !1 }) =>
        (0, A.jsxs)(`g`, {
          "data-organ": `parathyroid-thyroid`,
          children: [
            e
              ? (0, A.jsx)(`ellipse`, {
                  cx: 220,
                  cy: 78,
                  rx: 29,
                  ry: 21,
                  fill: L,
                })
              : null,
            n
              ? (0, A.jsx)(_, {
                  asset: D.thyroid,
                  x: 197,
                  y: 61,
                  width: 46,
                  height: 35,
                })
              : (0, A.jsx)(`path`, {
                  d: `M 220 72 C 211 63 200 67 201 79 C 202 90 212 92 220 85 C 228 92 238 90 239 79 C 240 67 229 63 220 72 Z`,
                  fill: P,
                  stroke: e ? I : z,
                  strokeWidth: e ? 3 : 2,
                  strokeLinejoin: `round`,
                }),
            [
              { x: 211, y: 73 },
              { x: 229, y: 73 },
              { x: 211, y: 83 },
              { x: 229, y: 83 },
            ].map((e) =>
              (0, A.jsx)(
                `circle`,
                {
                  cx: e.x,
                  cy: e.y,
                  r: 2.8,
                  fill: N,
                  stroke: z,
                  strokeWidth: 1.2,
                },
                `${e.x}-${e.y}`,
              ),
            ),
            t === `high`
              ? (0, A.jsx)(`circle`, {
                  cx: 220,
                  cy: 78,
                  r: 3.4,
                  fill: P,
                  stroke: z,
                  strokeWidth: 1.2,
                })
              : null,
          ],
        })),
      (Q = ({ active: e }) =>
        (0, A.jsxs)(`g`, {
          "data-organ": `kidneys`,
          children: [
            e
              ? (0, A.jsx)(`ellipse`, {
                  cx: 220,
                  cy: 172,
                  rx: 34,
                  ry: 23,
                  fill: L,
                })
              : null,
            (0, A.jsx)(`path`, {
              d: `M204 160c-10 0-15 8-13 18 2 8 7 12 14 9 5-2 6-8 3-13-2-5 1-9 6-11-3-2-6-3-10-3Z`,
              fill: P,
              stroke: e ? I : z,
              strokeWidth: e ? 3 : 2,
            }),
            (0, A.jsx)(`path`, {
              d: `M236 160c10 0 15 8 13 18-2 8-7 12-14 9-5-2-6-8-3-13 2-5-1-9-6-11 3-2 6-3 10-3Z`,
              fill: P,
              stroke: e ? I : z,
              strokeWidth: e ? 3 : 2,
            }),
          ],
        })),
      ($ = ({ active: e }) =>
        (0, A.jsxs)(`g`, {
          "data-organ": `intestine`,
          children: [
            e
              ? (0, A.jsx)(`rect`, {
                  x: 192,
                  y: 185,
                  width: 56,
                  height: 48,
                  rx: 18,
                  fill: L,
                })
              : null,
            (0, A.jsx)(`path`, {
              d: `M199 193h42v32h-42Zm9 0v32m8-32v32m8-32v32m8-32v32`,
              fill: `none`,
              stroke: P,
              strokeWidth: 5,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        })),
      (se = ({ active: e }) =>
        (0, A.jsxs)(`g`, {
          "data-organ": `bone`,
          transform: `rotate(-8 180 277)`,
          children: [
            e
              ? (0, A.jsx)(`ellipse`, {
                  cx: 180,
                  cy: 277,
                  rx: 22,
                  ry: 37,
                  fill: L,
                })
              : null,
            (0, A.jsx)(`circle`, { cx: 180, cy: 254, r: 7, fill: P }),
            (0, A.jsx)(`circle`, { cx: 180, cy: 300, r: 7, fill: P }),
            (0, A.jsx)(`rect`, {
              x: 174,
              y: 254,
              width: 12,
              height: 46,
              rx: 6,
              fill: P,
            }),
          ],
        })),
      (ce = ({ active: e, condition: t }) =>
        (0, A.jsxs)(`g`, {
          "data-organ": `serum-calcium`,
          children: [
            (0, A.jsx)(`circle`, {
              cx: 250,
              cy: 280,
              r: 32,
              fill: e ? L : z,
              stroke: e ? I : R,
              strokeWidth: e ? 3 : 2,
            }),
            (t === `high`
              ? [
                  { x: 235, y: 268 },
                  { x: 250, y: 264 },
                  { x: 265, y: 268 },
                  { x: 232, y: 282 },
                  { x: 247, y: 278 },
                  { x: 263, y: 282 },
                  { x: 240, y: 294 },
                  { x: 257, y: 294 },
                ]
              : [
                  { x: 242, y: 272 },
                  { x: 258, y: 274 },
                  { x: 250, y: 288 },
                ]
            ).map((e) =>
              (0, A.jsx)(
                `circle`,
                {
                  cx: e.x,
                  cy: e.y,
                  r: 4,
                  fill: P,
                  stroke: N,
                  strokeWidth: 1.5,
                },
                `${e.x}-${e.y}`,
              ),
            ),
          ],
        })),
      (le = ({ stage: e, condition: t, intl: n, isThumbnail: r }) => {
        let i = y.indexOf(e),
          a = e === `sensing`,
          o = e === `sensing` || e === `hormones`,
          s = e === `targets`,
          c = e === `feedback`,
          l = t === `low`,
          u = l
            ? n.formatMessage({
                id: `learningBlock.calciumFeedbackV2.label.parathyroids`,
                defaultMessage: `Parathyroid glands`,
              })
            : n.formatMessage({
                id: `learningBlock.calciumFeedbackV2.label.parathyroidsAndCCells`,
                defaultMessage: `Parathyroids + thyroid C cells`,
              }),
          d = n.formatMessage({
            id: `learningBlock.calciumFeedbackV2.label.kidneys`,
            defaultMessage: `Kidneys`,
          }),
          f = n.formatMessage({
            id: `learningBlock.calciumFeedbackV2.label.intestine`,
            defaultMessage: `Intestine`,
          }),
          p = n.formatMessage({
            id: `learningBlock.calciumFeedbackV2.label.bone`,
            defaultMessage: `Bone`,
          }),
          m = n.formatMessage({
            id: `learningBlock.calciumFeedbackV2.label.serumCalcium`,
            defaultMessage: `Serum calcium`,
          });
        return (0, A.jsxs)(A.Fragment, {
          children: [
            (0, A.jsx)(`g`, {
              "data-anatomy-body": `endocrine`,
              transform: `translate(10 0)`,
              opacity: 0.8,
              children: r
                ? (0, A.jsx)(ae, { outlineColor: R, surfaceColor: z })
                : (0, A.jsx)(_, {
                    asset: D.body,
                    x: 135,
                    y: 9,
                    width: 150,
                    height: 310,
                  }),
            }),
            (0, A.jsx)(g, {
              path: `M 250 260 C 280 225 280 130 239 84`,
              endTangent: { from: { x: 255, y: 97 }, to: { x: 239, y: 84 } },
              variant: `roundedArrowAccent`,
              color: N,
              strokeWidth: a ? 4 : 2,
              opacity: X(0, i),
              "data-calcium-path": `sensing`,
            }),
            (0, A.jsx)(g, {
              path: `M 207 87 C 165 139 144 214 174 254`,
              endTangent: { from: { x: 163, y: 240 }, to: { x: 174, y: 254 } },
              variant: `roundedArrowAccent`,
              color: N,
              strokeWidth: s ? 4 : 2,
              opacity: l ? X(2, i) : V,
              "data-calcium-path": `pth-bone`,
            }),
            (0, A.jsx)(h, {
              from: { x: 220, y: 90 },
              to: { x: 220, y: 156 },
              variant: `roundedArrowAccent`,
              color: N,
              strokeWidth: s ? 4 : 2,
              opacity: l ? X(2, i) : V,
              "data-calcium-path": `pth-kidneys`,
            }),
            (0, A.jsx)(h, {
              from: { x: 235, y: 184 },
              to: { x: 235, y: 195 },
              variant: `roundedArrowAccent`,
              color: P,
              strokeWidth: s ? 4 : 2,
              opacity: l ? X(2, i) : V,
              "data-calcium-path": `vitamin-d-intestine`,
            }),
            l
              ? null
              : (0, A.jsxs)(`g`, {
                  "data-calcium-path": `calcitonin-bone`,
                  opacity: s ? 1 : i > 2 ? H : V,
                  children: [
                    (0, A.jsx)(g, {
                      color: P,
                      path: `M 207 84 C 145 132 123 234 171 278`,
                      variant: `guideDashed`,
                      strokeWidth: s ? 3 : 2,
                    }),
                    (0, A.jsx)(h, {
                      from: { x: 171, y: 270 },
                      to: { x: 171, y: 286 },
                      variant: `solidAccent`,
                      color: P,
                      strokeWidth: s ? 3 : 2,
                    }),
                  ],
                }),
            (0, A.jsx)(`g`, {
              "data-calcium-path": `negative-feedback-parathyroid`,
              children: (0, A.jsx)(v, {
                color: F,
                endTangent: { from: { x: 172, y: 74 }, to: { x: 195, y: 74 } },
                opacity: c ? 1 : V,
                path: `M 250 280 C 125 310 101 237 108 181 C 113 126 139 75 195 74`,
                strokeWidth: c ? 3 : 2,
                target: { x: 195, y: 74 },
              }),
            }),
            l
              ? null
              : (0, A.jsx)(`g`, {
                  "data-calcium-path": `negative-feedback-c-cells`,
                  children: (0, A.jsx)(v, {
                    color: F,
                    endTangent: {
                      from: { x: 174, y: 88 },
                      to: { x: 195, y: 88 },
                    },
                    opacity: c ? 1 : V,
                    path: `M 250 280 C 140 293 123 237 126 192 C 128 137 150 89 195 88`,
                    strokeWidth: c ? 3 : 2,
                    target: { x: 195, y: 88 },
                  }),
                }),
            (0, A.jsx)(Z, { active: o || c, condition: t, illustrated: !r }),
            r
              ? null
              : (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsx)(Q, { active: s }),
                    (0, A.jsx)($, { active: s }),
                    (0, A.jsx)(se, { active: s }),
                  ],
                }),
            (0, A.jsx)(ce, { active: a || c, condition: t }),
            r
              ? null
              : (0, A.jsxs)(A.Fragment, {
                  children: [
                    (0, A.jsx)(U, {
                      x: 285,
                      y: 62,
                      width: 145,
                      height: 42,
                      text: u,
                      active: o || c,
                    }),
                    (0, A.jsx)(U, {
                      x: 285,
                      y: 158,
                      width: 145,
                      text: d,
                      active: s,
                    }),
                    (0, A.jsx)(U, {
                      x: 285,
                      y: 195,
                      width: 145,
                      text: f,
                      active: s,
                    }),
                    (0, A.jsx)(U, {
                      x: 112,
                      y: 252,
                      width: 58,
                      text: p,
                      active: s,
                    }),
                    (0, A.jsx)(U, {
                      x: 285,
                      y: 266,
                      width: 145,
                      text: m,
                      active: a || c,
                    }),
                    (0, A.jsx)(U, {
                      x: 24,
                      y: 137,
                      width: 99,
                      height: 54,
                      text: K(n, t, e),
                      align: `center`,
                      active: !0,
                    }),
                  ],
                }),
          ],
        });
      }),
      (ue = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = y[i.stageIndex],
          o = t === `thumbnail`;
        return (0, A.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center ${o ? `p-1` : `learning-block-wide-safe-bottom h-[220px]`}`,
          children: (0, A.jsx)(`svg`, {
            viewBox: o ? `145 45 150 270` : `0 0 ${j} ${M}`,
            role: `img`,
            "aria-label": q(n, i.calciumCondition, a),
            className: `h-full w-full max-w-[440px] ${o ? `max-h-[340px]` : `max-h-[220px]`}`,
            "data-calcium-feedback-stage": a,
            "data-calcium-feedback-condition": i.calciumCondition,
            children: (0, A.jsx)(le, {
              stage: a,
              condition: i.calciumCondition,
              intl: n,
              isThumbnail: o,
            }),
          }),
        });
      }));
  }))();
}
de();
export {
  J as CalciumFeedbackCaption,
  Y as CalciumFeedbackControls,
  ue as CalciumFeedbackVisualization,
};
//# sourceMappingURL=visualization-5a353052b8f4.js.map
