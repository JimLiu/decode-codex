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
import { o as p, u as m } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
var _;
function v() {
  return (v = e(() => {
    _ = (e) =>
      Number.isFinite(e) ? Math.min(3, Math.max(0, Math.round(e))) : 0;
  }))();
}
var y, b, x, S;
function C() {
  return (C = e(() => {
    ((y = `_targetEgg_19yu7_1`),
      (b = `_targetPolar_19yu7_5`),
      (x = `_targetRail_19yu7_10`),
      (S = { targetEgg: y, targetPolar: b, targetRail: x }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      h(),
      v(),
      C(),
      (w = i()),
      (T = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (E = (e, t) => {
        switch (t) {
          case 0:
            return {
              title: e.formatMessage({
                id: `learningBlock.doubleFertilization.stage.entry.title`,
                defaultMessage: `Pollen tube enters`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.doubleFertilization.stage.entry.summary`,
                defaultMessage: `A receptive synergid guides the tube carrying two haploid sperm.`,
              }),
            };
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.doubleFertilization.stage.release.title`,
                defaultMessage: `Two sperm are released`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.doubleFertilization.stage.release.summary`,
                defaultMessage: `The receptive synergid degenerates as two haploid sperm are released.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.doubleFertilization.stage.fusion.title`,
                defaultMessage: `Syngamy and triple fusion`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.doubleFertilization.stage.fusion.summary`,
                defaultMessage: `One sperm joins each target.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.doubleFertilization.stage.products.title`,
                defaultMessage: `Two products`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.doubleFertilization.stage.products.summary`,
                defaultMessage: `The zygote forms the embryo; the endosperm nucleus forms nutritive endosperm.`,
              }),
            };
        }
      }),
      (D = ({ cx: e, cy: t, color: n, radius: r = 7 }) =>
        (0, w.jsxs)(w.Fragment, {
          children: [
            (0, w.jsx)(`circle`, { cx: e, cy: t, fill: T, r: r + 2 }),
            (0, w.jsx)(`circle`, { cx: e, cy: t, fill: n, r }),
          ],
        })),
      (O = ({ children: e, pointerOffset: t, stroke: n }) =>
        (0, w.jsx)(p, {
          contentClassName: `text-token-text-primary text-xs font-semibold`,
          fill: T,
          pointerOffset: t,
          pointerSide: `top`,
          stroke: n,
          strokeWidth: 1.5,
          children: e,
        })),
      (k = ({ stage: e }) => {
        let t = e === 0;
        return (0, w.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `min-h-0 w-full flex-1`,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: `0 10 520 200`,
          children: [
            (0, w.jsx)(`path`, {
              d: `M 120 110 C 139 52, 211 22, 329 24 C 435 26, 494 65, 504 110 C 494 155, 435 194, 329 196 C 211 198, 139 168, 120 110 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--bg-primary))`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: `3`,
            }),
            (0, w.jsx)(`path`, {
              d: `M 152 110 C 165 69, 224 48, 325 49 C 414 50, 467 76, 478 110 C 467 144, 414 170, 325 171 C 224 172, 165 151, 152 110 Z`,
              fill: T,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: `2`,
            }),
            (0, w.jsx)(`path`, {
              d: `M 18 113 C 74 114, 95 106, 131 108 C 156 109, 175 93, 197 82`,
              fill: `none`,
              stroke: `var(--learning-block-accent)`,
              strokeLinecap: `round`,
              strokeWidth: `17`,
            }),
            (0, w.jsx)(`path`, {
              d: `M 18 113 C 74 114, 95 106, 131 108 C 156 109, 175 93, 197 82`,
              fill: `none`,
              stroke: T,
              strokeLinecap: `round`,
              strokeWidth: `9`,
            }),
            (0, w.jsx)(`path`, {
              d: `M 125 87 L 142 103 M 125 133 L 142 117`,
              fill: `none`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeLinecap: `round`,
              strokeWidth: `3`,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: `210`,
              cy: `77`,
              fill: t
                ? `var(--learning-block-accent-surface)`
                : `color-mix(in srgb, var(--learning-block-color-secondary) 10%, var(--bg-primary))`,
              rx: `25`,
              ry: `22`,
              stroke: t
                ? `var(--learning-block-accent)`
                : `var(--learning-block-color-secondary)`,
              strokeDasharray: t ? void 0 : `4 4`,
              strokeWidth: `2`,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: `205`,
              cy: `144`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 20%, var(--bg-primary))`,
              rx: `23`,
              ry: `20`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: `2`,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: `244`,
              cy: `110`,
              fill: `var(--learning-block-accent-surface)`,
              rx: `27`,
              ry: `27`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: `2`,
            }),
            e < 3
              ? (0, w.jsx)(D, {
                  color: `var(--learning-block-accent)`,
                  cx: 244,
                  cy: 110,
                })
              : (0, w.jsx)(D, {
                  color: `var(--learning-block-accent)`,
                  cx: 244,
                  cy: 110,
                  radius: 12,
                }),
            (0, w.jsx)(D, {
              color: t
                ? `var(--learning-block-accent)`
                : `var(--learning-block-color-secondary)`,
              cx: 210,
              cy: 77,
              radius: 5,
            }),
            (0, w.jsx)(D, {
              color: `var(--learning-block-color-secondary)`,
              cx: 205,
              cy: 144,
              radius: 5,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: `361`,
              cy: `110`,
              fill: `color-mix(in srgb, var(--learning-block-color-third) 10%, var(--bg-primary))`,
              rx: `82`,
              ry: `53`,
              stroke: `var(--learning-block-color-third)`,
              strokeDasharray: `4 5`,
              strokeWidth: `1.5`,
            }),
            e < 3
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 350,
                      cy: 103,
                      radius: 8,
                    }),
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 368,
                      cy: 117,
                      radius: 8,
                    }),
                  ],
                })
              : (0, w.jsx)(D, {
                  color: `var(--learning-block-color-third)`,
                  cx: 359,
                  cy: 110,
                  radius: 15,
                }),
            [84, 110, 136].map((e) =>
              (0, w.jsxs)(
                `g`,
                {
                  children: [
                    (0, w.jsx)(`circle`, {
                      cx: `452`,
                      cy: e,
                      fill: `color-mix(in srgb, var(--learning-block-color-secondary) 22%, var(--bg-primary))`,
                      r: `12`,
                      stroke: `var(--learning-block-color-secondary)`,
                      strokeWidth: `1.5`,
                    }),
                    (0, w.jsx)(`circle`, {
                      cx: `452`,
                      cy: e,
                      fill: `var(--learning-block-color-secondary)`,
                      r: `4`,
                    }),
                  ],
                },
                e,
              ),
            ),
            e === 0
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-accent)`,
                      cx: 95,
                      cy: 110,
                    }),
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 125,
                      cy: 108,
                    }),
                  ],
                })
              : null,
            e === 1
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-accent)`,
                      cx: 217,
                      cy: 96,
                    }),
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 218,
                      cy: 126,
                    }),
                  ],
                })
              : null,
            e === 2
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-accent)`,
                      cx: 207,
                      cy: 99,
                    }),
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 215,
                      cy: 139,
                    }),
                    (0, w.jsx)(g, {
                      color: `var(--learning-block-accent)`,
                      endTangent: {
                        from: { x: 223, y: 103 },
                        to: { x: 233, y: 108 },
                      },
                      path: `M 214 99 C 220 99, 227 104, 233 108`,
                      strokeWidth: 3,
                      variant: `roundedArrowAccent`,
                    }),
                    (0, w.jsx)(g, {
                      color: `var(--learning-block-color-third)`,
                      dashArray: `5 5`,
                      endTangent: {
                        from: { x: 319, y: 143 },
                        to: { x: 344, y: 116 },
                      },
                      path: `M 222 140 C 258 164, 310 158, 344 116`,
                      strokeWidth: 3,
                      variant: `roundedArrowAccent`,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (A = ({ stage: e }) =>
        (0, w.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: `0 0 120 120`,
          children: [
            (0, w.jsx)(`path`, {
              d: `M 18 61 C 22 30, 50 14, 78 17 C 102 19, 113 36, 112 61 C 113 86, 102 103, 78 105 C 50 108, 22 92, 18 61 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--bg-primary))`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: `3`,
            }),
            (0, w.jsx)(`path`, {
              d: `M 9 49 C 21 49, 28 47, 39 40`,
              fill: `none`,
              stroke: `var(--learning-block-accent)`,
              strokeLinecap: `round`,
              strokeWidth: `13`,
            }),
            (0, w.jsx)(`path`, {
              d: `M 9 49 C 21 49, 28 47, 39 40`,
              fill: `none`,
              stroke: T,
              strokeLinecap: `round`,
              strokeWidth: `6`,
            }),
            (0, w.jsx)(`circle`, {
              cx: `40`,
              cy: `39`,
              fill:
                e === 0
                  ? `var(--learning-block-accent-surface)`
                  : `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--bg-primary))`,
              r: `12`,
              stroke:
                e === 0
                  ? `var(--learning-block-accent)`
                  : `var(--learning-block-color-secondary)`,
              strokeDasharray: e === 0 ? void 0 : `3 3`,
              strokeWidth: `2`,
            }),
            (0, w.jsx)(`circle`, {
              cx: `53`,
              cy: `67`,
              fill: `var(--learning-block-accent-surface)`,
              r: `17`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: `2`,
            }),
            (0, w.jsx)(D, {
              color: `var(--learning-block-accent)`,
              cx: 53,
              cy: 67,
              radius: e < 3 ? 6 : 9,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: `84`,
              cy: `57`,
              fill: `color-mix(in srgb, var(--learning-block-color-third) 10%, var(--bg-primary))`,
              rx: `20`,
              ry: `25`,
              stroke: `var(--learning-block-color-third)`,
              strokeDasharray: `3 4`,
              strokeWidth: `1.5`,
            }),
            e < 3
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 80,
                      cy: 52,
                      radius: 5,
                    }),
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 88,
                      cy: 63,
                      radius: 5,
                    }),
                  ],
                })
              : (0, w.jsx)(D, {
                  color: `var(--learning-block-color-third)`,
                  cx: 84,
                  cy: 57,
                  radius: 9,
                }),
            e === 0
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-accent)`,
                      cx: 18,
                      cy: 49,
                      radius: 4,
                    }),
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 29,
                      cy: 45,
                      radius: 4,
                    }),
                  ],
                })
              : null,
            e === 1
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-accent)`,
                      cx: 43,
                      cy: 53,
                      radius: 4,
                    }),
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 47,
                      cy: 84,
                      radius: 4,
                    }),
                  ],
                })
              : null,
            e === 2
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-accent)`,
                      cx: 41,
                      cy: 53,
                      radius: 4,
                    }),
                    (0, w.jsx)(D, {
                      color: `var(--learning-block-color-third)`,
                      cx: 46,
                      cy: 87,
                      radius: 4,
                    }),
                    (0, w.jsx)(g, {
                      color: `var(--learning-block-accent)`,
                      endTangent: {
                        from: { x: 45, y: 56 },
                        to: { x: 49, y: 61 },
                      },
                      path: `M 42 55 C 45 56, 47 59, 49 61`,
                      strokeWidth: 2.5,
                      variant: `roundedArrowAccent`,
                    }),
                    (0, w.jsx)(g, {
                      color: `var(--learning-block-color-third)`,
                      dashArray: `3 4`,
                      endTangent: {
                        from: { x: 70, y: 80 },
                        to: { x: 79, y: 66 },
                      },
                      path: `M 50 88 C 61 89, 71 82, 79 66`,
                      strokeWidth: 2.5,
                      variant: `roundedArrowAccent`,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = _(e.stageIndex),
          { title: a, summary: o } = E(n, i),
          s = t === `thumbnail`,
          c = {
            tubeAndMicropyle: n.formatMessage({
              id: `learningBlock.doubleFertilization.label.tubeAndMicropyle`,
              defaultMessage: `Pollen tube · micropyle`,
            }),
            synergids: n.formatMessage({
              id: `learningBlock.doubleFertilization.label.synergids`,
              defaultMessage: `2 synergids`,
            }),
            central: n.formatMessage({
              id: `learningBlock.doubleFertilization.label.centralCell`,
              defaultMessage: `Central cell`,
            }),
            antipodals: n.formatMessage({
              id: `learningBlock.doubleFertilization.label.antipodals`,
              defaultMessage: `3 antipodals`,
            }),
            sperm: n.formatMessage({
              id: `learningBlock.doubleFertilization.label.sperm`,
              defaultMessage: `2 sperm (n)`,
            }),
            egg: n.formatMessage({
              id: `learningBlock.doubleFertilization.label.egg`,
              defaultMessage: `Egg (n)`,
            }),
            polar: n.formatMessage({
              id: `learningBlock.doubleFertilization.label.polarNuclei`,
              defaultMessage: `2 polar nuclei (n + n)`,
            }),
            zygote: n.formatMessage({
              id: `learningBlock.doubleFertilization.label.zygote`,
              defaultMessage: `Zygote (2n)`,
            }),
            endosperm: n.formatMessage({
              id: `learningBlock.doubleFertilization.label.endosperm`,
              defaultMessage: `Endosperm nucleus (3n)`,
            }),
          },
          l = n.formatMessage(
            {
              id: `learningBlock.doubleFertilization.visualization.aria`,
              defaultMessage: `Double fertilization, {stage}. {summary} The sequence identifies {sperm}, {synergids}, {central}, and {antipodals}. The two targets are {firstTarget} and {secondTarget}.`,
            },
            {
              stage: a,
              summary: o,
              sperm: c.sperm,
              synergids: c.synergids,
              central: c.central,
              antipodals: c.antipodals,
              firstTarget: i < 3 ? c.egg : c.zygote,
              secondTarget: i < 3 ? c.polar : c.endosperm,
            },
          );
        return s
          ? (0, w.jsx)(`div`, {
              "aria-label": l,
              className: `text-token-text-primary mx-auto h-[120px] w-full max-w-[120px]`,
              role: `img`,
              children: (0, w.jsx)(A, { stage: i }),
            })
          : (0, w.jsx)(`div`, {
              "aria-label": l,
              "data-learning-block-wide-width": `full`,
              className: `text-token-text-primary mx-auto h-[320px] w-full max-w-[760px] min-w-0 px-6 pb-6 max-sm:h-[290px]`,
              role: `img`,
              children: (0, w.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full flex-col gap-1`,
                children: [
                  (0, w.jsxs)(`div`, {
                    className: `text-token-text-secondary flex shrink-0 flex-col gap-y-1 text-xs`,
                    children: [
                      (0, w.jsxs)(`div`, {
                        className: `flex min-w-0 items-start justify-between gap-x-3`,
                        children: [
                          (0, w.jsx)(`span`, { children: c.tubeAndMicropyle }),
                          (0, w.jsx)(`span`, {
                            className: `text-right`,
                            children: c.antipodals,
                          }),
                        ],
                      }),
                      (0, w.jsxs)(`div`, {
                        className: `flex min-w-0 items-start justify-between gap-x-3`,
                        children: [
                          (0, w.jsxs)(`div`, {
                            className: `flex min-w-0 flex-wrap items-start gap-x-2 gap-y-1`,
                            children: [
                              i < 3
                                ? (0, w.jsx)(`span`, { children: c.sperm })
                                : null,
                              (0, w.jsx)(`span`, { children: c.synergids }),
                            ],
                          }),
                          (0, w.jsx)(`span`, {
                            className: `shrink-0 text-right`,
                            children: c.central,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, w.jsx)(k, { stage: i }),
                  (0, w.jsxs)(`div`, {
                    className: `${S.targetRail} flex shrink-0 flex-col items-center gap-x-3 gap-y-1 sm:flex-row sm:justify-center`,
                    children: [
                      (0, w.jsx)(`span`, {
                        className: `${S.targetEgg} inline-flex`,
                        children: (0, w.jsx)(O, {
                          pointerOffset: i < 3 ? 60 : 86,
                          stroke: `var(--learning-block-accent)`,
                          children: i < 3 ? c.egg : c.zygote,
                        }),
                      }),
                      (0, w.jsx)(`span`, {
                        className: `${S.targetPolar} inline-flex`,
                        children: (0, w.jsx)(O, {
                          pointerOffset: 90,
                          stroke: `var(--learning-block-color-third)`,
                          children: i < 3 ? c.polar : c.endosperm,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = _(e.stageIndex),
          i = E(t, n);
        return (0, w.jsxs)(u, {
          reserveLines: 3,
          children: [
            n === 2
              ? (0, w.jsx)(c, {
                  content: `n+n\\rightarrow 2n\\qquad n+n+n\\rightarrow 3n`,
                  format: `katex`,
                })
              : null,
            (0, w.jsx)(c, { content: i.title, variant: `title` }),
            (0, w.jsx)(c, { content: i.summary }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = _(e.stageIndex),
          s = E(i, o);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.doubleFertilization.controls.description`,
            defaultMessage: `Move the fertilization-stage slider to follow two sperm to their different targets and products in the same embryo sac.`,
          }),
          children: (0, w.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.doubleFertilization.controls.label`,
                  defaultMessage: `Double-fertilization stage`,
                }),
                ariaValueText: s.title,
                min: 0,
                max: 3,
                step: 1,
                sliderStyle: `stepped`,
                value: o,
                onChange: (e) =>
                  n(
                    { stageIndex: _(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
P();
export { M as Caption, N as Controls, j as Visualization };
//# sourceMappingURL=visualization-15d816c4b57f.js.map
