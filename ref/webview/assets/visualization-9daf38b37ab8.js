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
  t as ee,
} from "./control-panel-8a714d48e044.js";
import { n as u, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { r as te, t as f } from "./input-selector-group-55b516b8b3e2.js";
import {
  o as ne,
  u as re,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as ie, t as p } from "./learning-block-path-6cee608f096f.js";
import { n as ae, t as m } from "./learning-block-image-icon-22e99e57012f.js";
import { n as oe, r as h, t as g } from "./model-7840deb060fa.js";
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`image-icon-car-v1@3x-30fbfdd2f859.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `image-icon-factory-v1@3x-a7f3b985d4c0.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `image-icon-freshwater-pond-v1@3x-b2c0586a84de.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `image-icon-house-v1@3x-3aafd2b6fc3f.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(
        `image-icon-rain-cloud-v1@3x-e6f463e1d599.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `image-icon-tree-healthy-v1@3x-ec1c27c8f08e.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    k =
      `` +
      new URL(
        `image-icon-tree-stressed-v1@3x-ed3c2120b215.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var j;
function M() {
  return (M = e(() => {
    (v(),
      b(),
      S(),
      w(),
      E(),
      O(),
      A(),
      (j = {
        car: { colorMode: `semantic`, source: _ },
        factory: { colorMode: `semantic`, source: y },
        freshwaterPond: { colorMode: `semantic`, source: x },
        house: { colorMode: `semantic`, source: C },
        rainCloud: { colorMode: `semantic`, source: T },
        healthyTree: { colorMode: `semantic`, source: D },
        stressedTree: { colorMode: `semantic`, source: k },
      }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      s(),
      te(),
      u(),
      re(),
      ae(),
      ie(),
      M(),
      oe(),
      (N = i()),
      (P = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (F = `var(--red-400)`),
      (I = 42),
      (L = 64),
      (R = 126),
      (z = 192),
      (B = 169),
      (V = 185),
      (H = 63),
      (U = 61),
      (W = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.acidDeposition.transport.title`,
                defaultMessage: `2 · Transport and transformation`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.acidDeposition.transport.sentence`,
                defaultMessage: `Wind carries precursors downwind as reactions form sulfuric and nitric acids and related particles.`,
              }),
              aria: e.formatMessage({
                id: `learningBlock.acidDeposition.transport.aria`,
                defaultMessage: `Stage 2, transport and transformation, is highlighted. Wind carries sulfur dioxide and nitrogen oxides away from combustion sources into a cloud, where sulfuric and nitric acids and related particles form.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.acidDeposition.deposition.title`,
                defaultMessage: `3 · Wet and dry deposition`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.acidDeposition.deposition.sentence`,
                defaultMessage: `Precipitation brings wet deposition; gases and particles settle dry and can later wash into soil or water.`,
              }),
              aria: e.formatMessage({
                id: `learningBlock.acidDeposition.deposition.aria`,
                defaultMessage: `Stage 3, wet and dry deposition, is highlighted. Rain falls from the acid-forming cloud toward the forest and lake, while acidic gases and particles settle toward the building and soil without precipitation. Deposited material can later wash into water.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.acidDeposition.effects.title`,
                defaultMessage: `4 · Environmental effects`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.acidDeposition.effects.sentence`,
                defaultMessage: `Poorly buffered soils and waters can acidify far downwind, stressing ecosystems and weathering structures.`,
              }),
              aria: e.formatMessage({
                id: `learningBlock.acidDeposition.effects.aria`,
                defaultMessage: `Stage 4, environmental effects, is highlighted downwind. Acid deposition stresses forest trees and soil, aquatic life in a poorly buffered lake, and a susceptible building, showing that ecosystems and materials far from the combustion source can be harmed.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.acidDeposition.emissions.title`,
                defaultMessage: `1 · Emissions`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.acidDeposition.emissions.sentence`,
                defaultMessage: `Power plants, industry, and vehicles release sulfur dioxide and nitrogen oxides as precursors.`,
              }),
              aria: e.formatMessage({
                id: `learningBlock.acidDeposition.emissions.aria`,
                defaultMessage: `Stage 1, emissions, is highlighted. A power plant and vehicle release sulfur dioxide and nitrogen oxides, which rise into a plume before moving downwind toward a cloud and distant forest, soil, lake, and building.`,
              }),
            };
        }
      }),
      (G = ({ children: e, align: t }) =>
        (0, N.jsx)(`div`, {
          className: `flex min-w-0 ${t === `left` ? `justify-start` : `justify-end`}`,
          children: (0, N.jsx)(ne, {
            "aria-hidden": !0,
            bodyHeight: 22,
            className: `pointer-events-none max-w-full`,
            contentClassName: `text-token-text-primary text-xs font-semibold`,
            fill: P,
            paddingX: 4,
            pointerHeight: 4,
            pointerSide: `bottom`,
            pointerWidth: 8,
            children: e,
          }),
        })),
      (K = ({ stage: e }) => {
        let n = r();
        switch (e) {
          case 1:
            return (0, N.jsxs)(N.Fragment, {
              children: [
                (0, N.jsx)(G, {
                  align: `left`,
                  children: n.formatMessage({
                    id: `learningBlock.acidDeposition.label.wind`,
                    defaultMessage: `Wind → downwind`,
                  }),
                }),
                (0, N.jsx)(G, {
                  align: `right`,
                  children: (0, N.jsxs)(`span`, {
                    className: `inline-flex items-center gap-1`,
                    children: [
                      (0, N.jsx)(d, {
                        latex: `\\mathrm{H_2SO_4 \\cdot HNO_3}`,
                      }),
                      (0, N.jsx)(`span`, { "aria-hidden": !0, children: `·` }),
                      (0, N.jsx)(t, {
                        id: `learningBlock.acidDeposition.label.particles`,
                        defaultMessage: `particles`,
                      }),
                    ],
                  }),
                }),
              ],
            });
          case 2:
            return (0, N.jsxs)(N.Fragment, {
              children: [
                (0, N.jsx)(G, {
                  align: `left`,
                  children: n.formatMessage({
                    id: `learningBlock.acidDeposition.label.wet`,
                    defaultMessage: `Wet deposition`,
                  }),
                }),
                (0, N.jsx)(G, {
                  align: `right`,
                  children: n.formatMessage({
                    id: `learningBlock.acidDeposition.label.dry`,
                    defaultMessage: `Dry deposition`,
                  }),
                }),
              ],
            });
          case 3:
            return (0, N.jsxs)(N.Fragment, {
              children: [
                (0, N.jsx)(G, {
                  align: `left`,
                  children: n.formatMessage({
                    id: `learningBlock.acidDeposition.label.forestSoil`,
                    defaultMessage: `Forest · soil`,
                  }),
                }),
                (0, N.jsx)(G, {
                  align: `right`,
                  children: n.formatMessage({
                    id: `learningBlock.acidDeposition.label.waterStructure`,
                    defaultMessage: `Water · structure`,
                  }),
                }),
              ],
            });
          default:
            return (0, N.jsxs)(N.Fragment, {
              children: [
                (0, N.jsx)(G, {
                  align: `left`,
                  children: n.formatMessage({
                    id: `learningBlock.acidDeposition.label.source`,
                    defaultMessage: `Combustion sources`,
                  }),
                }),
                (0, N.jsx)(G, {
                  align: `right`,
                  children: (0, N.jsx)(d, { latex: `\\mathrm{SO_2 + NO_x}` }),
                }),
              ],
            });
        }
      }),
      (q = ({ x: e, stressed: t }) => {
        let n = t ? 148 / 176 : 1,
          r = I * n,
          i = L * n,
          a = t ? U : H,
          o = t ? V : B;
        return (0, N.jsx)(m, {
          asset: t ? j.stressedTree : j.healthyTree,
          height: i,
          width: r,
          x: e - (a / R) * r,
          y: 265.3333333333333 - (o / z) * i,
        });
      }),
      (J = ({ active: e, left: t, top: n, number: r }) =>
        (0, N.jsx)(`span`, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute z-10 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-semibold`,
          style: {
            left: t,
            top: n,
            backgroundColor: e ? `var(--learning-block-accent)` : P,
            borderColor: e
              ? `var(--learning-block-accent)`
              : `var(--border-heavy)`,
            color: e ? `var(--bg-primary)` : `var(--text-primary)`,
          },
          children: r,
        })),
      (Y = ({ stage: e, ariaLabel: t }) => {
        let n = e === 0 ? 1 : 0.76,
          r = e === 1 ? 1 : 0.78,
          i = e === 2 ? 1 : 0.8,
          a = e === 3 ? 1 : 0.84;
        return (0, N.jsxs)(`svg`, {
          viewBox: `0 0 120 92`,
          preserveAspectRatio: `xMidYMid meet`,
          className: `h-full w-full`,
          role: `img`,
          "aria-label": t,
          children: [
            (0, N.jsx)(`path`, {
              d: `M5 68 Q35 58 61 67 T116 65 V90 H5Z`,
              fill: `var(--learning-block-color-secondary)`,
              opacity: 0.18,
            }),
            (0, N.jsxs)(`g`, {
              opacity: n,
              children: [
                (0, N.jsx)(`path`, {
                  d: `M11 70 V54 H20 V39 H26 V70 H43 V50 H50 V70Z`,
                  fill: `var(--text-secondary)`,
                }),
                (0, N.jsx)(`circle`, {
                  cx: 29,
                  cy: 34,
                  r: 4,
                  fill: `var(--text-tertiary)`,
                }),
                (0, N.jsx)(`circle`, {
                  cx: 36,
                  cy: 29,
                  r: 5,
                  fill: `var(--text-tertiary)`,
                }),
              ],
            }),
            (0, N.jsxs)(`g`, {
              opacity: r,
              children: [
                (0, N.jsx)(p, {
                  path: `M43 29 C53 22 62 20 71 22`,
                  endTangent: { from: { x: 65, y: 21 }, to: { x: 71, y: 22 } },
                  variant: `roundedArrowAccent`,
                  color: `var(--learning-block-color-primary)`,
                  strokeWidth: e === 1 ? 3.5 : 2.5,
                }),
                (0, N.jsx)(`path`, {
                  d: `M66 40 C60 40 58 33 63 29 C65 22 73 20 79 24 C84 17 94 21 95 28 C103 27 107 35 102 40Z`,
                  fill: `var(--learning-block-accent-surface)`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeWidth: 2,
                }),
              ],
            }),
            (0, N.jsxs)(`g`, {
              opacity: i,
              children: [
                [69, 79, 89].map((t) =>
                  (0, N.jsx)(
                    `path`,
                    {
                      d: `M${t} 46 l-4 10`,
                      stroke: `var(--learning-block-color-primary)`,
                      strokeLinecap: `round`,
                      strokeWidth: e === 2 ? 2.5 : 1.8,
                    },
                    t,
                  ),
                ),
                [102, 108, 114].map((t, n) =>
                  (0, N.jsx)(
                    `circle`,
                    {
                      cx: t,
                      cy: 44 + n * 6,
                      r: e === 2 ? 2.5 : 1.8,
                      fill: `var(--learning-block-color-companion)`,
                    },
                    t,
                  ),
                ),
              ],
            }),
            (0, N.jsxs)(`g`, {
              opacity: a,
              children: [
                (0, N.jsx)(`path`, {
                  d: `M67 63 l-8 12 h5 l-5 8 h16 l-5-8 h5z`,
                  fill:
                    e === 3
                      ? `var(--learning-block-color-companion)`
                      : `var(--learning-block-color-secondary)`,
                }),
                (0, N.jsx)(`path`, {
                  d: `M79 82 Q94 67 112 80 Q99 90 82 87Z`,
                  fill: `var(--learning-block-color-primary)`,
                  opacity: 0.86,
                }),
              ],
            }),
          ],
        });
      }),
      (X = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { stageIndex: i } = h(e),
          a = W(n, i);
        if (t === `thumbnail`)
          return (0, N.jsx)(Y, { stage: i, ariaLabel: a.aria });
        let o = i === 0 ? 1 : 0.72,
          s = i === 1 ? 1 : 0.74,
          c = i === 2 ? 1 : 0.74,
          l = i === 3 ? 1 : 0.82;
        return (0, N.jsxs)(`div`, {
          "data-learning-block-wide-width": `38rem`,
          className: `text-token-text-primary relative mx-auto w-full max-w-[688px] min-w-0 px-6 pb-6 sm:pb-3`,
          role: `img`,
          "aria-label": a.aria,
          children: [
            (0, N.jsx)(`div`, {
              className: `grid min-h-7 grid-cols-1 items-start gap-y-1 sm:grid-cols-2 sm:gap-x-1`,
              children: (0, N.jsx)(K, { stage: i }),
            }),
            (0, N.jsxs)(`div`, {
              className: `relative mx-auto aspect-[32/13] w-full`,
              children: [
                (0, N.jsxs)(`svg`, {
                  viewBox: `0 40 640 260`,
                  preserveAspectRatio: `xMidYMid meet`,
                  className: `h-full w-full`,
                  "aria-hidden": !0,
                  children: [
                    (0, N.jsx)(`path`, {
                      d: `M0 232 C94 211 151 218 230 226 C330 237 374 212 466 225 C530 233 583 220 640 228 V300 H0Z`,
                      fill: `var(--learning-block-color-secondary)`,
                      opacity: 0.15,
                    }),
                    (0, N.jsx)(`path`, {
                      d: `M0 264 C80 258 156 247 225 259 C310 275 360 255 427 267 C514 279 572 261 640 265`,
                      fill: `none`,
                      stroke: `var(--border-light)`,
                      strokeWidth: 2,
                    }),
                    (0, N.jsxs)(`g`, {
                      opacity: o,
                      style: { transition: `opacity 180ms ease` },
                      children: [
                        (0, N.jsx)(m, {
                          asset: j.factory,
                          height: 118,
                          width: 152,
                          x: 23,
                          y: 138,
                        }),
                        (0, N.jsx)(m, {
                          asset: j.car,
                          height: 44,
                          width: 90,
                          x: 157,
                          y: 232,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: 51,
                          cy: 136,
                          r: 7,
                          fill: `var(--text-tertiary)`,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: 66,
                          cy: 126,
                          r: 10,
                          fill: `var(--text-tertiary)`,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: 84,
                          cy: 117,
                          r: 12,
                          fill: `var(--text-tertiary)`,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: 104,
                          cy: 112,
                          r: 14,
                          fill: `var(--text-tertiary)`,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: 126,
                          cy: 111,
                          r: 15,
                          fill: `var(--text-tertiary)`,
                        }),
                      ],
                    }),
                    (0, N.jsxs)(`g`, {
                      opacity: s,
                      style: { transition: `opacity 180ms ease` },
                      children: [
                        (0, N.jsx)(p, {
                          path: `M142 108 C185 87 222 80 265 84`,
                          endTangent: {
                            from: { x: 245, y: 83 },
                            to: { x: 265, y: 84 },
                          },
                          variant: `roundedArrowAccent`,
                          color: `var(--learning-block-color-primary)`,
                          strokeWidth: i === 1 ? 5 : 3.5,
                        }),
                        (0, N.jsx)(p, {
                          path: `M155 132 C199 133 238 123 272 109`,
                          endTangent: {
                            from: { x: 255, y: 117 },
                            to: { x: 272, y: 109 },
                          },
                          variant: `roundedArrowAccent`,
                          color: `var(--learning-block-color-primary)`,
                          strokeWidth: i === 1 ? 5 : 3.5,
                        }),
                        (0, N.jsx)(m, {
                          asset: j.rainCloud,
                          height: 90,
                          width: 198,
                          x: 248,
                          y: 58,
                        }),
                        [289, 319, 347, 384, 416].map((e, t) =>
                          (0, N.jsx)(
                            `circle`,
                            {
                              cx: e,
                              cy: 128 + (t % 2) * 7,
                              r: 3,
                              fill: `var(--learning-block-color-primary)`,
                            },
                            e,
                          ),
                        ),
                      ],
                    }),
                    (0, N.jsxs)(`g`, {
                      opacity: c,
                      style: { transition: `opacity 180ms ease` },
                      children: [
                        [267, 291, 315, 339, 363, 387, 411].map((e, t) =>
                          (0, N.jsx)(
                            `path`,
                            {
                              d: `M${e} ${161 + (t % 2) * 6} l-8 18 m22 -5 l-8 18`,
                              stroke: `var(--learning-block-color-primary)`,
                              strokeLinecap: `round`,
                              strokeWidth: i === 2 ? 3.2 : 2.2,
                            },
                            e,
                          ),
                        ),
                        (0, N.jsx)(p, {
                          path: `M385 238 C410 252 427 258 459 263`,
                          endTangent: {
                            from: { x: 439, y: 260 },
                            to: { x: 459, y: 263 },
                          },
                          variant: `roundedArrowAccent`,
                          color: `var(--learning-block-color-primary)`,
                          strokeWidth: i === 2 ? 4.5 : 3,
                          dashArray: `6 6`,
                        }),
                        [472, 496, 520, 544, 568, 592, 616].map((e, t) =>
                          (0, N.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, N.jsx)(`circle`, {
                                  cx: e,
                                  cy: 126 + (t % 3) * 9,
                                  r: i === 2 ? 4 : 3,
                                  fill: `var(--learning-block-color-companion)`,
                                }),
                                (0, N.jsx)(`path`, {
                                  d: `M${e - 3} ${160 + (t % 2) * 10} v${21 + (t % 3) * 6}`,
                                  stroke: `var(--learning-block-color-companion)`,
                                  strokeWidth: i === 2 ? 2.8 : 2,
                                  strokeLinecap: `round`,
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                      ],
                    }),
                    (0, N.jsxs)(`g`, {
                      opacity: l,
                      style: { transition: `opacity 180ms ease` },
                      children: [
                        (0, N.jsx)(q, { x: 268, stressed: i === 3 }),
                        (0, N.jsx)(q, { x: 304, stressed: i === 3 }),
                        (0, N.jsx)(q, { x: 340, stressed: i === 3 }),
                        (0, N.jsx)(m, {
                          asset: j.freshwaterPond,
                          height: 72,
                          width: 126,
                          x: 391,
                          y: 225,
                        }),
                        (0, N.jsx)(`path`, {
                          d: `M397 266 C420 240 475 236 514 259 C502 287 450 294 407 285Z`,
                          fill: `var(--learning-block-color-primary)`,
                          opacity: i === 3 ? 0.42 : 0.18,
                        }),
                        i === 3
                          ? (0, N.jsxs)(N.Fragment, {
                              children: [
                                (0, N.jsx)(`path`, {
                                  d: `M475 255 C481 249 490 250 496 255 C489 263 481 264 475 258 L467 262 V251Z`,
                                  fill: F,
                                  stroke: P,
                                  strokeLinejoin: `round`,
                                  strokeWidth: 2,
                                }),
                                (0, N.jsx)(`circle`, {
                                  cx: 489,
                                  cy: 255,
                                  r: 1.5,
                                  fill: P,
                                }),
                                (0, N.jsx)(`path`, {
                                  d: `M356 270 C362 264 371 264 377 270 C370 276 362 275 356 270Z`,
                                  fill: `var(--orange-400)`,
                                  stroke: P,
                                  strokeLinejoin: `round`,
                                  strokeWidth: 1.5,
                                }),
                              ],
                            })
                          : null,
                        (0, N.jsx)(m, {
                          asset: j.house,
                          height: 104,
                          width: 100,
                          x: 531,
                          y: 174,
                        }),
                        i === 3
                          ? (0, N.jsxs)(N.Fragment, {
                              children: [
                                (0, N.jsx)(`path`, {
                                  d: `M584 198 l-6 10 7 6 -6 11`,
                                  fill: `none`,
                                  stroke: P,
                                  strokeLinecap: `round`,
                                  strokeLinejoin: `round`,
                                  strokeWidth: 7,
                                }),
                                (0, N.jsx)(`path`, {
                                  d: `M584 198 l-6 10 7 6 -6 11`,
                                  fill: `none`,
                                  stroke: F,
                                  strokeLinecap: `round`,
                                  strokeLinejoin: `round`,
                                  strokeWidth: 3.5,
                                }),
                              ],
                            })
                          : null,
                      ],
                    }),
                  ],
                }),
                (0, N.jsx)(J, {
                  active: i === 0,
                  left: `17%`,
                  top: `62%`,
                  number: 1,
                }),
                (0, N.jsx)(J, {
                  active: i === 1,
                  left: `54%`,
                  top: `32%`,
                  number: 2,
                }),
                (0, N.jsx)(J, {
                  active: i === 2,
                  left: `75%`,
                  top: `59%`,
                  number: 3,
                }),
                (0, N.jsx)(J, {
                  active: i === 3,
                  left: `72%`,
                  top: `88%`,
                  number: 4,
                }),
              ],
            }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { stageIndex: o } = h(e),
          s = W(i, o);
        return (0, N.jsx)(l, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.acidDeposition.controls.description`,
            defaultMessage: `Step through the acid-deposition pathway.`,
          }),
          children: (0, N.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.acidDeposition.controls.stage`,
                  defaultMessage: `Acid-deposition pathway stage`,
                }),
                ariaValueText: s.title,
                min: g.min + 1,
                max: g.max + 1,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    h({ stageIndex: e - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = h(e),
          i = W(t, n);
        return (0, N.jsxs)(ee, {
          children: [
            (0, N.jsx)(c, { content: i.title, variant: `title` }),
            (0, N.jsx)(c, { content: i.sentence }),
          ],
        });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-9daf38b37ab8.js.map
