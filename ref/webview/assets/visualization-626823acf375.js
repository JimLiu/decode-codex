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
import { n as p, t as m } from "./learning-block-image-icon-22e99e57012f.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(
        `image-icon-sprout-upright-v1@3x-2592cece533e.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `image-icon-sprout-wilted-v1@3x-3b5d6df1144d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    (v(),
      b(),
      (x = {
        sproutUpright: { colorMode: `semantic`, source: _ },
        sproutWilted: { colorMode: `semantic`, source: y },
      }));
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C = (e) =>
      Number.isFinite(e) ? Math.max(0, Math.min(2, Math.round(e))) : 0;
  }))();
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = `_poreSection_1h4bg_1`), (E = { poreSection: T }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      S(),
      w(),
      D(),
      (O = i()),
      (k = `var(--learning-block-color-orange)`),
      (A = `var(--learning-block-color-blue)`),
      (j = `color-mix(in srgb, var(--learning-block-color-blue) 18%, var(--learning-block-visualization-surface, var(--bg-primary)))`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = `var(--learning-block-color-green)`),
      (P = `var(--learning-block-accent)`),
      (F = [
        [11, 11, 12, 8, -13],
        [38, 11, 11, 7, 11],
        [65, 12, 14, 8, -7],
        [94, 10, 11, 8, 14],
        [8, 32, 10, 8, 8],
        [32, 33, 12, 7, -15],
        [57, 31, 10, 8, 13],
        [84, 33, 14, 7, -10],
        [18, 53, 14, 8, -11],
        [46, 54, 10, 7, 8],
        [70, 53, 12, 8, 12],
        [98, 55, 10, 8, -8],
        [7, 75, 8, 8, 9],
        [29, 76, 11, 7, -13],
        [56, 74, 14, 8, 10],
        [82, 75, 10, 7, -12],
        [102, 75, 6, 8, 4],
        [17, 96, 13, 8, 11],
        [42, 96, 10, 7, -10],
        [67, 97, 12, 8, 7],
        [93, 96, 11, 7, -9],
        [8, 116, 9, 7, -8],
        [30, 117, 11, 7, 13],
        [56, 115, 13, 8, -11],
        [82, 117, 10, 7, 9],
        [102, 116, 6, 8, -6],
      ]),
      (I = [
        `M21 21 C25 17 31 18 34 23 C31 28 25 28 21 24 Z`,
        `M70 21 C75 17 81 18 84 23 C81 29 74 29 70 24 Z`,
        `M39 42 C44 37 51 39 54 44 C50 49 43 49 39 45 Z`,
        `M90 43 C95 39 101 41 104 46 C101 51 94 51 90 47 Z`,
        `M18 63 C22 58 29 59 32 64 C29 70 22 70 18 66 Z`,
        `M67 64 C72 59 79 61 82 66 C79 72 71 72 67 68 Z`,
        `M38 85 C42 80 49 81 53 86 C50 92 43 92 38 88 Z`,
        `M88 86 C93 82 100 83 103 88 C100 94 93 94 88 91 Z`,
        `M20 106 C25 102 32 103 35 108 C31 114 25 114 20 111 Z`,
        `M70 106 C75 101 82 103 85 108 C82 114 75 115 70 111 Z`,
      ]),
      (L = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.soilWater.stage.saturation`,
              defaultMessage: `Saturation`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.soilWater.stage.fieldCapacity`,
              defaultMessage: `Field capacity`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.soilWater.stage.wiltingPoint`,
              defaultMessage: `Permanent wilting point`,
            });
        }
      }),
      (R = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.soilWater.detail.saturation`,
              defaultMessage: `All pores are full; excess gravitational water drains downward.`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.soilWater.detail.fieldCapacity`,
              defaultMessage: `Large pores hold air; smaller pores retain water roots can use.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.soilWater.detail.wiltingPoint`,
              defaultMessage: `Thin water films remain, held too tightly for roots to restore the plant.`,
            });
        }
      }),
      (z = ({ wilted: e, thumbnail: t = !1 }) =>
        (0, O.jsx)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 72 35`,
          className: t ? `h-3 w-5` : `h-8 w-16`,
          children: t
            ? (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(`path`, {
                    d: e ? `M36 35 C36 24 36 17 44 10` : `M36 35 L36 8`,
                    fill: `none`,
                    stroke: N,
                    strokeWidth: `2.5`,
                    strokeLinecap: `round`,
                  }),
                  (0, O.jsx)(`path`, {
                    d: e
                      ? `M42 15 C50 12 56 16 58 21 C50 22 45 20 42 15 M39 24 C31 20 25 23 22 28 C30 29 36 27 39 24`
                      : `M36 18 C26 8 21 13 19 20 C27 22 33 20 36 18 M36 13 C46 4 52 9 53 16 C45 18 40 17 36 13`,
                    fill: N,
                  }),
                ],
              })
            : (0, O.jsx)(m, {
                asset: e ? x.sproutWilted : x.sproutUpright,
                x: 0,
                y: 0,
                width: 72,
                height: 35,
              }),
        })),
      (B = ({ stage: e, thumbnail: t = !1 }) =>
        (0, O.jsxs)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 108 124`,
          preserveAspectRatio: `none`,
          className: t ? `h-10 w-full` : E.poreSection,
          children: [
            (0, O.jsx)(`rect`, {
              x: `1`,
              y: `1`,
              width: `106`,
              height: `122`,
              rx: `3`,
              fill: e === 2 ? M : j,
              stroke: `var(--border-light)`,
            }),
            e === 1
              ? I.map((e, t) =>
                  (0, O.jsx)(`path`, { d: e, fill: M }, `air-${t}`),
                )
              : null,
            F.map(([t, n, r, i, a], o) =>
              (0, O.jsx)(
                `ellipse`,
                {
                  cx: t,
                  cy: n,
                  rx: r,
                  ry: i,
                  fill: k,
                  stroke: e === 2 ? A : `none`,
                  strokeWidth: e === 2 ? 1.4 : 0,
                  transform: `rotate(${a} ${t} ${n})`,
                },
                `particle-${o}`,
              ),
            ),
            e === 2
              ? [
                  [27, 24],
                  [47, 45],
                  [25, 65],
                  [75, 68],
                  [46, 87],
                  [78, 109],
                ].map(([e, t], n) =>
                  (0, O.jsx)(
                    `circle`,
                    { cx: e, cy: t, r: `1.5`, fill: A },
                    `held-${n}`,
                  ),
                )
              : null,
          ],
        })),
      (V = ({ active: e }) =>
        (0, O.jsx)(`div`, {
          className: `flex h-5 items-center justify-center gap-3`,
          "aria-hidden": `true`,
          children: [0, 1, 2].map((t) =>
            (0, O.jsx)(
              `svg`,
              {
                viewBox: `0 0 10 18`,
                className: `h-4 w-2.5`,
                children: (0, O.jsx)(g, {
                  anchor: { x: 5, y: 1 },
                  toward: { x: 5, y: 17 },
                  size: +!!e,
                  minLength: 14,
                  maxLength: 16,
                  strokeWidth: 1.8,
                  color: A,
                }),
              },
              t,
            ),
          ),
        })),
      (H = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = C(e.stageIndex),
          o = n === `thumbnail`,
          s = o
            ? i.formatMessage(
                {
                  id: `learningBlock.soilWater.thumbnailAria`,
                  defaultMessage: `Three soil columns compare saturation, field capacity, and permanent wilting point. {stage} is highlighted.`,
                },
                { stage: L(i, a) },
              )
            : i.formatMessage(
                {
                  id: `learningBlock.soilWater.visualizationAria`,
                  defaultMessage: `Soil-water comparison, {stage}. {detail} Plant-available water lies between field capacity and permanent wilting point and becomes harder to extract as soil dries.`,
                },
                { stage: L(i, a), detail: R(i, a) },
              );
        return o
          ? (0, O.jsxs)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `mx-auto flex h-full w-full max-w-[80px] flex-col justify-center px-1`,
              children: [
                (0, O.jsx)(`div`, {
                  className: `grid grid-cols-3 gap-0.5`,
                  children: [0, 1, 2].map((e) =>
                    (0, O.jsxs)(
                      `div`,
                      {
                        className: `min-w-0`,
                        children: [
                          (0, O.jsx)(`div`, {
                            className: `flex justify-center`,
                            children: (0, O.jsx)(z, {
                              wilted: e === 2,
                              thumbnail: !0,
                            }),
                          }),
                          (0, O.jsx)(`div`, {
                            className: `rounded-sm p-px`,
                            style: {
                              outline: e === a ? `1px solid ${P}` : `none`,
                            },
                            children: (0, O.jsx)(B, {
                              stage: e,
                              thumbnail: !0,
                            }),
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                }),
                (0, O.jsxs)(`div`, {
                  className: `mt-0.5 grid grid-cols-3 gap-0.5`,
                  "aria-hidden": `true`,
                  children: [
                    (0, O.jsx)(`div`, {
                      className: `h-0.5 rounded-full`,
                      style: { backgroundColor: A },
                    }),
                    (0, O.jsx)(`div`, {
                      className: `col-span-2 flex items-end gap-px`,
                      children: [3, 2, 1].map((e) =>
                        (0, O.jsx)(
                          `div`,
                          {
                            className: `flex-1 rounded-full`,
                            style: { backgroundColor: P, height: e },
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            })
          : (0, O.jsxs)(`div`, {
              role: `img`,
              "aria-label": s,
              "data-learning-block-wide-width": `43rem`,
              className: `text-token-text-primary mx-auto flex w-full max-w-[688px] flex-col px-7 pb-5 sm:px-6 sm:pb-4`,
              children: [
                (0, O.jsx)(`div`, {
                  className: `grid grid-cols-3 gap-2 sm:gap-5`,
                  children: [0, 1, 2].map((e) => {
                    let t = e === a;
                    return (0, O.jsxs)(
                      `div`,
                      {
                        className: `min-w-0`,
                        children: [
                          (0, O.jsx)(`div`, {
                            className: `flex min-h-10 items-end justify-center pb-1 text-center text-xs font-semibold break-words sm:min-h-8`,
                            style: { color: t ? P : `var(--text-secondary)` },
                            children: L(i, e),
                          }),
                          (0, O.jsx)(`div`, {
                            className: `flex justify-center`,
                            children: (0, O.jsx)(z, { wilted: e === 2 }),
                          }),
                          (0, O.jsx)(`div`, {
                            className: `rounded-md p-[2px]`,
                            style: {
                              outline: t ? `2px solid ${P}` : `none`,
                              opacity: t ? 1 : 0.78,
                            },
                            children: (0, O.jsx)(B, { stage: e }),
                          }),
                          (0, O.jsx)(V, { active: e === 0 }),
                        ],
                      },
                      e,
                    );
                  }),
                }),
                (0, O.jsxs)(`div`, {
                  className: `mt-1 grid grid-cols-3 gap-2 sm:gap-5`,
                  children: [
                    (0, O.jsx)(`div`, {
                      className: `h-1.5 self-end rounded-full`,
                      style: { backgroundColor: A },
                    }),
                    (0, O.jsx)(`div`, {
                      className: `col-span-2 flex h-2 items-end gap-1`,
                      "aria-hidden": `true`,
                      children: [8, 7, 6, 5, 4, 3].map((e) =>
                        (0, O.jsx)(
                          `div`,
                          {
                            className: `flex-1 rounded-full`,
                            style: { backgroundColor: P, height: e },
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, O.jsxs)(`div`, {
                  className: `mt-1 grid grid-cols-3 gap-2 text-center text-xs sm:gap-5`,
                  children: [
                    (0, O.jsx)(`div`, {
                      className: `text-token-text-secondary break-words`,
                      children: (0, O.jsx)(t, {
                        id: `learningBlock.soilWater.band.gravitational`,
                        defaultMessage: `Freely drains`,
                      }),
                    }),
                    (0, O.jsx)(`div`, {
                      className: `col-span-2 font-semibold break-words`,
                      style: { color: P },
                      children: (0, O.jsx)(t, {
                        id: `learningBlock.soilWater.band.available`,
                        defaultMessage: `Plant-available · harder to extract →`,
                      }),
                    }),
                  ],
                }),
                (0, O.jsxs)(`div`, {
                  className: `mt-1 flex min-w-0 items-center justify-end gap-2`,
                  children: [
                    (0, O.jsx)(`div`, {
                      className: `text-token-text-secondary min-w-0 text-right text-xs font-semibold break-words`,
                      children: (0, O.jsx)(t, {
                        id: `learningBlock.soilWater.band.held`,
                        defaultMessage: `Tightly held`,
                      }),
                    }),
                    (0, O.jsx)(`div`, {
                      className: `flex w-16 shrink-0 flex-col items-end`,
                      children: (0, O.jsx)(`div`, {
                        className: `h-1 w-full rounded-full`,
                        style: { backgroundColor: A },
                        "aria-hidden": `true`,
                      }),
                    }),
                  ],
                }),
              ],
            });
      }),
      (U = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = C(e.stageIndex);
        return (0, O.jsx)(l, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.soilWater.control.help`,
            defaultMessage: `Move the soil-water state slider to compare saturation, field capacity, and permanent wilting point.`,
          }),
          children: (0, O.jsx)(f, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                sliderStyle: `stepped`,
                value: i,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.soilWater.control.label`,
                  defaultMessage: `Soil-water state`,
                }),
                ariaValueText: L(n, i),
                onChange: (e) =>
                  t(
                    { stageIndex: C(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = C(e.stageIndex);
        return (0, O.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, O.jsx)(c, { content: L(t, n), variant: `title` }),
            (0, O.jsx)(c, { content: R(t, n) }),
          ],
        });
      }));
  }))();
}
G();
export {
  W as SoilWaterCaption,
  U as SoilWaterControls,
  H as SoilWaterVisualization,
};
//# sourceMappingURL=visualization-626823acf375.js.map
