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
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { o as h, u as g } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, t as b } from "./svg-arrow-110061980a04.js";
var x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((x = `_visualization_bb32o_1`),
      (S = `_wideDiagram_bb32o_5`),
      (C = `_compactDiagram_bb32o_10`),
      (w = `_compactScene_bb32o_24`),
      (T = `_cellMark_bb32o_24`),
      (E = `_compactHidden_bb32o_30`),
      (D = {
        visualization: x,
        wideDiagram: S,
        compactDiagram: C,
        compactScene: w,
        cellMark: T,
        compactHidden: E,
      }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      s(),
      d(),
      g(),
      _(),
      p(),
      y(),
      O(),
      (k = i()),
      (A = (e) =>
        Math.min(3, Math.max(0, Number.isFinite(e) ? Math.round(e) : 0))),
      (j = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.acuteInflammation.stage.injury`,
              defaultMessage: `Injury and signaling`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.acuteInflammation.stage.vascular`,
              defaultMessage: `Vascular response`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.acuteInflammation.stage.recruitment`,
              defaultMessage: `Neutrophil recruitment`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.acuteInflammation.stage.clearance`,
              defaultMessage: `Clearance and repair`,
            });
        }
      }),
      (M = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.acuteInflammation.summary.injury`,
              defaultMessage: `Mast cells and damaged tissue signal the nearby vessel.`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.acuteInflammation.summary.vascular`,
              defaultMessage: `Dilation raises flow (redness, heat); leaked fluid and proteins cause swelling.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.acuteInflammation.summary.recruitment`,
              defaultMessage: `Neutrophils roll, adhere, exit the vessel, and follow signals toward the injury.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.acuteInflammation.summary.clearance`,
              defaultMessage: `Neutrophils engulf microbes and debris; leakage falls and early repair begins.`,
            });
        }
      }),
      (N = ({ x: e, y: t, scale: n = 1, engulfing: r = !1 }) =>
        (0, k.jsxs)(`g`, {
          className: D.cellMark,
          transform: `translate(${e} ${t}) scale(${n})`,
          children: [
            (0, k.jsx)(`circle`, {
              cx: 0,
              cy: 0,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 13%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
              r: 17,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: 2,
            }),
            (0, k.jsx)(`path`, {
              d: `M-12-2c0-4 3-7 7-6 2 1 3 3 4 5 2-4 7-5 10-2 3 2 2 6-1 8-2 1-4 1-6 0-1 4-5 6-8 4-2-1-3-3-3-5-3 1-5-1-3-4Z`,
              fill: `var(--learning-block-color-secondary)`,
            }),
            r &&
              (0, k.jsx)(`rect`, {
                fill: `var(--learning-block-color-fourth)`,
                height: 5,
                rx: 2,
                transform: `rotate(-22 6 8)`,
                width: 14,
                x: -1,
                y: 7,
              }),
          ],
        })),
      (P = ({ children: e, pointerSide: t }) =>
        (0, k.jsx)(h, {
          "aria-hidden": !0,
          contentClassName: `text-token-text-primary text-xs font-semibold`,
          fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
          pointerSide: t,
          stroke: `var(--border-light)`,
          strokeWidth: 1,
          children: e,
        })),
      (F = ({ stage: e, alt: t }) => {
        let n = e > 0,
          r = e > 1,
          i = e === 3,
          a = n ? 38 : 31;
        return (0, k.jsx)(`div`, {
          "aria-label": t,
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
          role: `img`,
          children: (0, k.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: `h-full w-full`,
            preserveAspectRatio: `xMidYMid meet`,
            viewBox: `0 0 110 82`,
            children: [
              (0, k.jsx)(`rect`, {
                fill: `color-mix(in srgb, var(--learning-block-color-companion) 11%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                height: 74,
                rx: 10,
                width: 102,
                x: 4,
                y: 4,
              }),
              (0, k.jsx)(`path`, {
                d: `M14 4H${a}V78H14Q4 78 4 68V14Q4 4 14 4Z`,
                fill: `var(--learning-block-accent-surface)`,
              }),
              (0, k.jsx)(m, {
                color: `var(--learning-block-color-companion)`,
                from: { x: a, y: 4 },
                strokeWidth: 2,
                to: { x: a, y: 78 },
                variant: `solidNeutral`,
              }),
              [17, 39, 61].map((e, t) =>
                (0, k.jsx)(
                  `ellipse`,
                  {
                    cx: t % 2 == 0 ? 15 : 22,
                    cy: e,
                    fill: `var(--learning-block-color-primary)`,
                    opacity: 0.8,
                    rx: 5,
                    ry: 3,
                    transform: `rotate(${t % 2 == 0 ? -18 : 18} ${t % 2 == 0 ? 15 : 22} ${e})`,
                  },
                  `thumbnail-red-cell-${e}`,
                ),
              ),
              n &&
                (0, k.jsx)(b, {
                  anchor: { x: 9, y: 63 },
                  color: `var(--learning-block-accent)`,
                  maxLength: 28,
                  minLength: 20,
                  size: i ? 0.35 : 1,
                  strokeWidth: 2,
                  toward: { x: 9, y: 14 },
                }),
              n &&
                (0, k.jsx)(`path`, {
                  d: i
                    ? `M${a + 1} 41C55 35 67 41 73 48C66 56 53 54 ${a + 1} 50Z`
                    : `M${a + 1} 35C58 25 81 37 91 47C77 61 55 59 ${a + 1} 54Z`,
                  fill: `color-mix(in srgb, var(--learning-block-color-secondary) 18%, transparent)`,
                }),
              (0, k.jsx)(`path`, {
                d: i ? `M92 33c6 3 8 8 4 14` : `M88 25c10 4 14 13 8 26`,
                fill: `none`,
                stroke: `var(--learning-block-color-fourth)`,
                strokeLinecap: `round`,
                strokeWidth: i ? 3 : 4,
              }),
              !i &&
                (0, k.jsx)(`rect`, {
                  fill: `var(--learning-block-color-fourth)`,
                  height: 4,
                  rx: 2,
                  transform: `rotate(18 94 56)`,
                  width: 10,
                  x: 89,
                  y: 54,
                }),
              r
                ? (0, k.jsxs)(k.Fragment, {
                    children: [
                      (0, k.jsx)(N, {
                        engulfing: i,
                        scale: 0.42,
                        x: i ? 82 : a + 2,
                        y: i ? 44 : 49,
                      }),
                      (0, k.jsx)(v, {
                        color: `var(--learning-block-color-secondary)`,
                        dashArray: `3 3`,
                        endTangent: {
                          from: { x: 76, y: 50 },
                          to: { x: 88, y: 45 },
                        },
                        opacity: 0.85,
                        path: `M${a + 7} 58C57 68 69 57 88 45`,
                        strokeWidth: 1.8,
                        variant: `roundedArrowAccent`,
                      }),
                    ],
                  })
                : (0, k.jsxs)(k.Fragment, {
                    children: [
                      (0, k.jsx)(`circle`, {
                        cx: 59,
                        cy: 25,
                        fill: `color-mix(in srgb, var(--learning-block-color-third) 20%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                        r: 7,
                        stroke: `var(--learning-block-color-third)`,
                        strokeWidth: 1.5,
                      }),
                      (0, k.jsx)(m, {
                        color: `var(--learning-block-color-third)`,
                        dashArray: `3 3`,
                        from: { x: 52, y: 28 },
                        opacity: 0.8,
                        strokeWidth: 1.5,
                        to: { x: a + 4, y: 39 },
                        variant: `guideDashed`,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }),
      (I = ({ stage: e, compact: t = !1 }) => {
        let n = e > 0,
          r = e > 1,
          i = e === 3,
          a = i ? 160 : n ? 183 : 141;
        return (0, k.jsx)(`svg`, {
          "aria-hidden": !0,
          className: t ? D.compactDiagram : D.wideDiagram,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: t ? `0 0 400 248` : `0 0 560 248`,
          children: (0, k.jsxs)(`g`, {
            className: t ? D.compactScene : void 0,
            transform: t ? `scale(0.714285714 1)` : void 0,
            children: [
              (0, k.jsx)(`rect`, {
                fill: `color-mix(in srgb, var(--learning-block-color-companion) 10%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                height: 248,
                rx: 18,
                width: 560,
              }),
              (0, k.jsx)(`path`, {
                d: `M18 0H${a}V248H18Q0 248 0 230V18Q0 0 18 0Z`,
                fill: `var(--learning-block-accent-surface)`,
              }),
              n
                ? [
                    [0, 42],
                    [54, 93],
                    [106, 144],
                    [158, 197],
                    [210, 248],
                  ].map(([e, t], n) =>
                    (0, k.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, k.jsx)(m, {
                            color: `var(--learning-block-color-companion)`,
                            from: { x: a, y: e },
                            strokeWidth: 4,
                            to: { x: a, y: t },
                            variant: `solidNeutral`,
                          }),
                          (0, k.jsx)(`ellipse`, {
                            className: D.cellMark,
                            cx: a - 3,
                            cy: (e + t) / 2,
                            fill: `var(--learning-block-color-companion)`,
                            opacity: n === 2 ? 0.88 : 0.7,
                            rx: 5,
                            ry: 14,
                          }),
                        ],
                      },
                      `wall-${e}-${t}`,
                    ),
                  )
                : (0, k.jsxs)(k.Fragment, {
                    children: [
                      (0, k.jsx)(m, {
                        color: `var(--learning-block-color-companion)`,
                        from: { x: a, y: 0 },
                        strokeWidth: 4,
                        to: { x: a, y: 248 },
                        variant: `solidNeutral`,
                      }),
                      [30, 78, 126, 174, 222].map((e) =>
                        (0, k.jsx)(
                          `ellipse`,
                          {
                            className: D.cellMark,
                            cx: a - 3,
                            cy: e,
                            fill: `var(--learning-block-color-companion)`,
                            opacity: 0.78,
                            rx: 5,
                            ry: 14,
                          },
                          `wall-cell-${e}`,
                        ),
                      ),
                    ],
                  }),
              [
                [0.37, 34, -18],
                [0.7, 78, 18],
                [0.42, 127, -12],
                [0.71, 178, 13],
                [0.36, 220, -16],
              ].map(([e, t, n], i) => {
                let o = Math.round(a * e);
                return (0, k.jsxs)(
                  `g`,
                  {
                    className: r && i === 2 ? D.compactHidden : void 0,
                    transform: `rotate(${n} ${o} ${t})`,
                    children: [
                      (0, k.jsx)(`ellipse`, {
                        cx: o,
                        cy: t,
                        fill: `var(--learning-block-color-primary)`,
                        opacity: 0.8,
                        rx: 14,
                        ry: 8,
                      }),
                      (0, k.jsx)(`ellipse`, {
                        cx: o,
                        cy: t,
                        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        opacity: 0.5,
                        rx: 6,
                        ry: 2.5,
                      }),
                    ],
                  },
                  `red-cell-${i}`,
                );
              }),
              n &&
                !i &&
                [43, 102].map((e) =>
                  (0, k.jsx)(
                    b,
                    {
                      anchor: { x: e, y: 218 },
                      color: `var(--learning-block-accent)`,
                      maxLength: 78,
                      minLength: 65,
                      size: 1,
                      strokeWidth: 3,
                      toward: { x: e, y: 115 },
                    },
                    `flow-${e}`,
                  ),
                ),
              (0, k.jsxs)(`g`, {
                children: [
                  (0, k.jsxs)(`g`, {
                    className: D.cellMark,
                    children: [
                      (0, k.jsx)(`circle`, {
                        cx: 274,
                        cy: 48,
                        fill: `color-mix(in srgb, var(--learning-block-color-third) 16%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                        r: 22,
                        stroke: `var(--learning-block-color-third)`,
                        strokeWidth: 2.5,
                      }),
                      (0, k.jsx)(`path`, {
                        d: `M261 47c2-12 21-13 25-1-3 4-4 9-7 12-7 1-13-1-18-4Z`,
                        fill: `var(--learning-block-color-third)`,
                      }),
                    ],
                  }),
                  [
                    [305, 45],
                    [313, 59],
                    [298, 73],
                    [271, 80],
                    [245, 75],
                    [237, 57],
                  ].map(([t, n], r) =>
                    (0, k.jsx)(
                      `circle`,
                      {
                        cx: t,
                        cy: n,
                        fill: `var(--learning-block-color-third)`,
                        opacity: e === 0 ? 0.9 : 0.34,
                        r: e === 0 ? 4 : 3,
                      },
                      `mediator-${r}`,
                    ),
                  ),
                  e === 0 &&
                    (0, k.jsx)(v, {
                      color: `var(--learning-block-color-third)`,
                      dashArray: `5 6`,
                      endTangent: {
                        from: { x: a + 32, y: 92 },
                        to: { x: a + 5, y: 107 },
                      },
                      opacity: 0.8,
                      path: `M249 74C215 82 195 91 ${a + 5} 107`,
                      strokeWidth: 2.5,
                      variant: `roundedArrowAccent`,
                    }),
                ],
              }),
              n &&
                (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(`path`, {
                      d: i
                        ? `M${a + 3} 139C246 127 311 137 365 160S417 216 358 229C285 236 229 217 ${a + 3} 204Z`
                        : `M${a + 3} 113C276 91 363 111 433 150S494 229 406 237C315 246 236 219 ${a + 3} 212Z`,
                      fill: `color-mix(in srgb, var(--learning-block-color-secondary) 17%, transparent)`,
                    }),
                    (i
                      ? [
                          [199, 150],
                          [228, 184],
                          [271, 210],
                          [301, 153],
                          [349, 191],
                        ]
                      : [
                          [211, 135],
                          [234, 176],
                          [260, 216],
                          [296, 140],
                          [328, 197],
                          [357, 224],
                          [384, 160],
                          [416, 206],
                          [450, 178],
                        ]
                    ).map(([e, t], n) =>
                      (0, k.jsx)(
                        `circle`,
                        {
                          cx: e,
                          cy: t,
                          fill: `var(--learning-block-color-primary)`,
                          opacity: i ? 0.42 : 0.82,
                          r: n % 3 == 0 ? 4.5 : 3,
                        },
                        `protein-${n}`,
                      ),
                    ),
                    (i ? [100, 204] : [48, 100, 151, 204]).map((e) =>
                      (0, k.jsx)(
                        b,
                        {
                          anchor: { x: a - 17, y: e },
                          color: `var(--learning-block-color-secondary)`,
                          maxLength: 38,
                          minLength: 29,
                          size: i ? 0.5 : 1,
                          strokeWidth: 2.5,
                          toward: { x: a + 44, y: e },
                        },
                        `leak-${e}`,
                      ),
                    ),
                  ],
                }),
              (0, k.jsx)(v, {
                color: `var(--learning-block-color-fourth)`,
                path: i
                  ? `M480 90c20 12 26 26 16 44`
                  : `M465 70c32 16 43 40 24 70`,
                strokeWidth: i ? 7 : 11,
                variant: `solidAccent`,
              }),
              !i &&
                [
                  [500, 77, -18],
                  [521, 98, 19],
                  [525, 130, -11],
                  [519, 162, 25],
                  [498, 184, -15],
                ].map(([e, t, n], r) =>
                  (0, k.jsx)(
                    `rect`,
                    {
                      fill: `var(--learning-block-color-fourth)`,
                      height: 7,
                      rx: 4,
                      transform: `rotate(${n} ${e} ${t})`,
                      width: 20,
                      x: e,
                      y: t,
                    },
                    `microbe-${r}`,
                  ),
                ),
              r
                ? (0, k.jsxs)(k.Fragment, {
                    children: [
                      !i &&
                        (0, k.jsxs)(k.Fragment, {
                          children: [
                            (0, k.jsx)(N, { x: a - 19, y: 68 }),
                            (0, k.jsx)(N, { x: a - 18, y: 125 }),
                            (0, k.jsx)(N, { scale: 0.94, x: a + 2, y: 203 }),
                            (0, k.jsx)(N, { x: 320, y: 196 }),
                            (0, k.jsx)(N, { x: 414, y: 153 }),
                          ],
                        }),
                      i &&
                        (0, k.jsxs)(k.Fragment, {
                          children: [
                            (0, k.jsx)(N, { x: a - 17, y: 125 }),
                            (0, k.jsx)(N, { scale: 0.94, x: a + 4, y: 203 }),
                            (0, k.jsx)(N, { engulfing: !0, x: 434, y: 165 }),
                            (0, k.jsx)(N, { engulfing: !0, x: 476, y: 127 }),
                          ],
                        }),
                      (0, k.jsx)(v, {
                        color: `var(--learning-block-color-secondary)`,
                        dashArray: `6 7`,
                        endTangent: {
                          from: { x: 423, y: 170 },
                          to: { x: 469, y: 147 },
                        },
                        opacity: i ? 0.48 : 0.9,
                        path: `M${a + 21} 207C243 235 315 229 368 198S431 167 469 147`,
                        strokeWidth: 2.5,
                        variant: `roundedArrowAccent`,
                      }),
                    ],
                  })
                : (0, k.jsx)(N, {
                    scale: 0.98,
                    x: Math.round(a * 0.66),
                    y: 126,
                  }),
            ],
          }),
        });
      }),
      (L = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = A(e.stage),
          o = a === 3,
          s = i.formatMessage(
            {
              id: `learningBlock.acuteInflammation.visualizationAria`,
              defaultMessage: `Acute inflammation cross-section, {stage}. {summary}`,
            },
            { stage: j(i, a), summary: M(i, a) },
          );
        return n === `thumbnail`
          ? (0, k.jsx)(F, { alt: s, stage: a })
          : (0, k.jsx)(`div`, {
              "aria-label": s,
              "data-learning-block-wide-width": `38rem`,
              className: `${D.visualization} text-token-text-primary mx-auto flex w-full items-center justify-center px-6 pb-6`,
              role: `img`,
              children: (0, k.jsxs)(`div`, {
                className: `w-full min-w-0`,
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `mb-2 flex min-w-0 items-end justify-between gap-2`,
                    children: [
                      (0, k.jsx)(P, {
                        pointerSide: `bottom`,
                        children: (0, k.jsx)(t, {
                          defaultMessage: `Vessel`,
                          id: `learningBlock.acuteInflammation.label.vessel`,
                        }),
                      }),
                      (0, k.jsx)(P, {
                        pointerSide: `bottom`,
                        children: o
                          ? (0, k.jsx)(t, {
                              defaultMessage: `Repairing tissue`,
                              id: `learningBlock.acuteInflammation.label.repair`,
                            })
                          : (0, k.jsx)(t, {
                              defaultMessage: `Injury / microbes`,
                              id: `learningBlock.acuteInflammation.label.injury`,
                            }),
                      }),
                    ],
                  }),
                  (0, k.jsx)(I, { stage: a }),
                  (0, k.jsx)(I, { compact: !0, stage: a }),
                ],
              }),
            });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = A(e.stage);
        return (0, k.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, k.jsx)(c, { content: j(t, n), variant: `title` }),
            (0, k.jsx)(c, { content: M(t, n) }),
          ],
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = A(e.stage);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            defaultMessage: `Move the response slider to step from injury and signaling through vascular response, neutrophil recruitment, and clearance.`,
            id: `learningBlock.acuteInflammation.controlsDescription`,
          }),
          children: (0, k.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.acuteInflammation.stageSelector`,
                  defaultMessage: `Acute inflammation stage`,
                }),
                ariaValueText: j(i, o),
                min: 0,
                max: 3,
                step: 1,
                sliderStyle: `stepped`,
                value: o,
                onChange: (e) =>
                  n(
                    { stage: A(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
B();
export {
  R as AcuteInflammationCaption,
  z as AcuteInflammationControls,
  L as AcuteInflammationVisualization,
};
//# sourceMappingURL=visualization-48b792aa864d.js.map
