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
import { n as h, t as g } from "./learning-block-image-icon-22e99e57012f.js";
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(
        `image-icon-dry-seed-v1@3x-43a6d9f5166a.webp?as=url`,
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
        `image-icon-first-leaves-v1@3x-fa0d583e9598.webp?as=url`,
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
        drySeed: { colorMode: `semantic`, source: _ },
        firstLeaves: { colorMode: `semantic`, source: y },
      }));
  }))();
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = (e) => {
      let t = Number.isFinite(e.stageIndex) ? Math.round(e.stageIndex ?? 0) : 0;
      return { stageIndex: Math.min(Math.max(t, 0), 4) };
    }),
      (w = (e) => {
        let { stageIndex: t } = C(e),
          n = [50, 62, 58, 51, 43][t] ?? 50,
          r = [31, 38, 35, 31, 26][t] ?? 31,
          i = [39, 51, 46, 38, 29][t] ?? 39,
          a = [20, 26, 23, 19, 14][t] ?? 20;
        return {
          stageIndex: t,
          coatIsSplit: t >= 2,
          hasRadicle: t >= 2,
          hasShoot: t >= 3,
          hasTrueLeaves: t >= 4,
          seedRadiusX: n,
          seedRadiusY: r,
          foodRadiusX: i,
          foodRadiusY: a,
        };
      }));
  }))();
}
var E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      h(),
      S(),
      T(),
      (E = i()),
      (D = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (O = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.seedGermination.stage.water.title`,
                defaultMessage: `Water uptake and swelling`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.seedGermination.stage.water.sentence`,
                defaultMessage: `Moisture, oxygen, and a suitable temperature let the living seed absorb water and swell.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.seedGermination.stage.radicle.title`,
                defaultMessage: `Radicle emerges`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.seedGermination.stage.radicle.sentence`,
                defaultMessage: `The radicle breaks the seed coat first, grows downward, and becomes the primary root.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.seedGermination.stage.shoot.title`,
                defaultMessage: `Shoot emerges`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.seedGermination.stage.shoot.sentence`,
                defaultMessage: `Roots spread as the shoot grows upward, using food stored in the cotyledons.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.seedGermination.stage.leaves.title`,
                defaultMessage: `First true leaves`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.seedGermination.stage.leaves.sentence`,
                defaultMessage: `First true leaves open and begin photosynthesis, so the seedling uses less stored food.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.seedGermination.stage.dry.title`,
                defaultMessage: `Dry seed`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.seedGermination.stage.dry.sentence`,
                defaultMessage: `The living seed has a protective coat, an embryo, and cotyledons that store food for early growth.`,
              }),
            };
        }
      }),
      (k = (e, t) => {
        switch (t) {
          case `soil`:
            return e.formatMessage({
              id: `learningBlock.seedGermination.label.soilSurface`,
              defaultMessage: `Soil surface`,
            });
          case `coat`:
            return e.formatMessage({
              id: `learningBlock.seedGermination.label.seedCoat`,
              defaultMessage: `Seed coat`,
            });
          case `food`:
            return e.formatMessage({
              id: `learningBlock.seedGermination.label.storedFood`,
              defaultMessage: `Cotyledons`,
            });
          case `radicle`:
            return e.formatMessage({
              id: `learningBlock.seedGermination.label.radicle`,
              defaultMessage: `Radicle`,
            });
          case `shoot`:
            return e.formatMessage({
              id: `learningBlock.seedGermination.label.shoot`,
              defaultMessage: `Shoot`,
            });
          case `leaves`:
            return e.formatMessage({
              id: `learningBlock.seedGermination.label.trueLeaves`,
              defaultMessage: `First true leaves`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.seedGermination.label.water`,
              defaultMessage: `Water in`,
            });
        }
      }),
      (A = ({
        children: e,
        color: t = `var(--border-light)`,
        pointerSide: n,
        style: r,
      }) =>
        (0, E.jsx)(p, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute`,
          contentClassName: `text-token-text-primary text-xs font-semibold`,
          bodyHeight: 22,
          fill: D,
          paddingX: 7,
          pointerSide: n,
          stroke: t,
          strokeWidth: 1,
          style: r,
          children: e,
        })),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          {
            coatIsSplit: i,
            foodRadiusX: a,
            foodRadiusY: o,
            hasRadicle: s,
            hasShoot: c,
            hasTrueLeaves: l,
            seedRadiusX: u,
            seedRadiusY: d,
            stageIndex: f,
          } = w(e),
          p = O(n, f),
          m = t === `thumbnail`,
          h = f === 1,
          _ = c ? 12 : 10,
          v = c ? 9 : 0,
          y = n.formatMessage(
            {
              id: `learningBlock.seedGermination.visualizationAriaLabel`,
              defaultMessage: `Seed germination sequence: {stage}. {sentence}`,
            },
            { stage: p.title, sentence: p.sentence },
          );
        return (0, E.jsx)(`div`, {
          role: `img`,
          "aria-label": y,
          className: m
            ? `text-token-text-primary h-full w-full`
            : `text-token-text-primary mx-auto h-[252px] w-full max-w-[680px] px-6 pb-4 sm:h-[320px] sm:pb-6`,
          children: (0, E.jsxs)(`div`, {
            className: `relative h-full w-full`,
            children: [
              (0, E.jsxs)(`svg`, {
                "aria-hidden": !0,
                viewBox: m ? `180 76 200 250` : `40 0 480 336`,
                preserveAspectRatio: m ? `xMidYMid slice` : `xMidYMid meet`,
                className: `absolute inset-0 h-full w-full`,
                children: [
                  (0, E.jsx)(`rect`, {
                    x: `0`,
                    y: `116`,
                    width: `560`,
                    height: `220`,
                    fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--bg-primary))`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M0 116 C64 111 104 120 164 116 C216 112 247 120 298 116 C361 111 404 120 462 116 C507 113 539 116 560 116`,
                    fill: `none`,
                    stroke: `var(--learning-block-color-secondary)`,
                    strokeWidth: `3`,
                  }),
                  h
                    ? (0, E.jsxs)(`g`, {
                        fill: `var(--learning-block-color-companion)`,
                        children: [
                          (0, E.jsx)(`path`, {
                            d: `M213 150 C213 143 221 136 221 136 C221 136 229 143 229 150 A8 8 0 0 1 213 150Z`,
                          }),
                          (0, E.jsx)(`path`, {
                            d: `M270 139 C270 132 278 125 278 125 C278 125 286 132 286 139 A8 8 0 0 1 270 139Z`,
                          }),
                          (0, E.jsx)(`path`, {
                            d: `M328 151 C328 144 336 137 336 137 C336 137 344 144 344 151 A8 8 0 0 1 328 151Z`,
                          }),
                        ],
                      })
                    : null,
                  s
                    ? (0, E.jsxs)(`g`, {
                        fill: `none`,
                        stroke: `var(--learning-block-color-companion)`,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                        children: [
                          (0, E.jsx)(`path`, {
                            d: l
                              ? `M280 213 C281 232 276 247 279 264 C282 282 278 296 276 311`
                              : c
                                ? `M280 216 C281 234 276 246 279 263 C281 278 278 292 276 305`
                                : `M280 220 C281 236 276 249 277 273`,
                            strokeWidth: `9`,
                          }),
                          c
                            ? (0, E.jsxs)(E.Fragment, {
                                children: [
                                  (0, E.jsx)(`path`, {
                                    d: `M279 246 C262 239 249 246 238 257`,
                                    strokeWidth: `4`,
                                  }),
                                  (0, E.jsx)(`path`, {
                                    d: `M279 264 C296 252 311 259 321 269`,
                                    strokeWidth: `4`,
                                  }),
                                  (0, E.jsx)(`path`, {
                                    d: `M277 282 C263 272 250 279 243 291`,
                                    strokeWidth: `3`,
                                  }),
                                  l
                                    ? (0, E.jsx)(`path`, {
                                        d: `M277 296 C293 284 306 291 314 300`,
                                        strokeWidth: `3`,
                                      })
                                    : null,
                                ],
                              })
                            : null,
                        ],
                      })
                    : null,
                  c
                    ? (0, E.jsxs)(`g`, {
                        children: [
                          (0, E.jsx)(`path`, {
                            d: l
                              ? `M280 180 C277 164 283 150 281 133 C280 117 280 99 280 78`
                              : `M280 183 C277 167 282 150 280 135 C277 118 282 104 294 98 C304 93 311 98 309 106`,
                            fill: `none`,
                            stroke: `var(--learning-block-color-primary)`,
                            strokeWidth: `9`,
                            strokeLinecap: `round`,
                            strokeLinejoin: `round`,
                          }),
                          l && !m
                            ? (0, E.jsx)(g, {
                                asset: x.firstLeaves,
                                height: 84,
                                width: 92,
                                x: 234,
                                y: 30,
                              })
                            : l
                              ? (0, E.jsxs)(`g`, {
                                  fill: `var(--learning-block-color-secondary)`,
                                  children: [
                                    (0, E.jsx)(`path`, {
                                      d: `M279 97 C254 91 234 72 239 48 C266 51 279 67 283 88Z`,
                                    }),
                                    (0, E.jsx)(`path`, {
                                      d: `M281 96 C305 86 323 70 319 46 C294 49 282 65 278 88Z`,
                                    }),
                                    (0, E.jsx)(`path`, {
                                      d: `M279 96 L249 61 M282 95 L309 60`,
                                      fill: `none`,
                                      stroke: D,
                                      strokeLinecap: `round`,
                                      strokeWidth: `2`,
                                    }),
                                  ],
                                })
                              : null,
                        ],
                      })
                    : null,
                  !m && !i
                    ? (0, E.jsx)(g, {
                        asset: x.drySeed,
                        height: d * 2 + 16,
                        width: u * 2 + 12,
                        x: 280 - u - 6,
                        y: 190 - d - 8,
                      })
                    : (0, E.jsx)(`ellipse`, {
                        cx: 280,
                        cy: 190,
                        rx: u,
                        ry: d,
                        fill: `var(--learning-block-color-secondary)`,
                      }),
                  (0, E.jsx)(`ellipse`, {
                    cx: 280,
                    cy: 190,
                    rx: a,
                    ry: o,
                    fill: `color-mix(in srgb, var(--learning-block-color-secondary) 20%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                  }),
                  (0, E.jsx)(`path`, {
                    d: `M280 ${190 - o + 2} C272 182 274 188 280 192 C287 197 286 203 280 ${190 + o - 2}`,
                    fill: `none`,
                    stroke: D,
                    strokeLinecap: `round`,
                    strokeWidth: `3`,
                  }),
                  s
                    ? (0, E.jsx)(`path`, {
                        d: `M280 ${190 + d - 3} C282 ${190 + d + 5} 279 ${190 + d + 13} 280 ${190 + d + 20}`,
                        fill: `none`,
                        stroke: `var(--learning-block-color-companion)`,
                        strokeLinecap: `round`,
                        strokeWidth: `8`,
                      })
                    : null,
                  i
                    ? (0, E.jsxs)(`g`, {
                        fill: `none`,
                        stroke: `var(--learning-block-color-companion)`,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                        strokeWidth: `4`,
                        children: [
                          (0, E.jsx)(`path`, {
                            d: `M${280 - u} 190 A${u} ${d} 0 0 1 ${280 - v} ${190 - d}`,
                          }),
                          (0, E.jsx)(`path`, {
                            d: `M${280 + v} ${190 - d} A${u} ${d} 0 0 1 ${280 + u} 190`,
                          }),
                          (0, E.jsx)(`path`, {
                            d: `M${280 + u} 190 A${u} ${d} 0 0 1 ${280 + _} ${190 + d - 2} L${280 + _ - 5} ${190 + d + 4}`,
                          }),
                          (0, E.jsx)(`path`, {
                            d: `M${280 - _ + 5} ${190 + d + 4} L${280 - _} ${190 + d - 2} A${u} ${d} 0 0 1 ${280 - u} 190`,
                          }),
                        ],
                      })
                    : (0, E.jsx)(`ellipse`, {
                        cx: 280,
                        cy: 190,
                        rx: u,
                        ry: d,
                        fill: `none`,
                        stroke: `var(--learning-block-color-companion)`,
                        strokeWidth: `4`,
                      }),
                ],
              }),
              m
                ? null
                : (0, E.jsxs)(E.Fragment, {
                    children: [
                      c
                        ? null
                        : (0, E.jsx)(A, {
                            color: `var(--learning-block-color-secondary)`,
                            pointerSide: `bottom`,
                            style: { left: `2%`, top: `24%` },
                            children: k(n, `soil`),
                          }),
                      h
                        ? (0, E.jsx)(A, {
                            color: `var(--learning-block-color-companion)`,
                            pointerSide: `right`,
                            style: { left: `2%`, top: `39%` },
                            children: k(n, `water`),
                          })
                        : null,
                      f <= 2
                        ? (0, E.jsx)(A, {
                            pointerSide: `right`,
                            style: { left: `2%`, top: `55%` },
                            children: k(n, `coat`),
                          })
                        : null,
                      (0, E.jsx)(A, {
                        color: `var(--learning-block-color-secondary)`,
                        pointerSide: `left`,
                        style: { right: `2%`, top: c ? `58%` : `64%` },
                        children: k(n, `food`),
                      }),
                      s
                        ? (0, E.jsx)(A, {
                            color: `var(--learning-block-color-companion)`,
                            pointerSide: `right`,
                            style: { left: `2%`, top: c ? `80%` : `83%` },
                            children: k(n, `radicle`),
                          })
                        : null,
                      c
                        ? (0, E.jsx)(A, {
                            color: `var(--learning-block-color-primary)`,
                            pointerSide: `left`,
                            style: { right: `2%`, top: l ? `37%` : `34%` },
                            children: k(n, `shoot`),
                          })
                        : null,
                      l
                        ? (0, E.jsx)(A, {
                            color: `var(--learning-block-color-secondary)`,
                            pointerSide: `left`,
                            style: { right: `2%`, top: `7%` },
                            children: k(n, `leaves`),
                          })
                        : null,
                    ],
                  }),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stageIndex: n } = C(e),
          i = O(t, n);
        return (0, E.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, E.jsx)(c, { content: i.title, variant: `title` }),
            (0, E.jsx)(c, { content: i.sentence }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = C(e),
          s = O(i, o.stageIndex),
          c = i.formatMessage({
            id: `learningBlock.seedGermination.controls.stageLabel`,
            defaultMessage: `Germination stage`,
          });
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.seedGermination.controls.description`,
            defaultMessage: `Move the germination-stage slider to follow the same seed from dormancy to an established seedling.`,
          }),
          children: (0, E.jsx)(f, {
            inputs: [
              {
                ariaLabel: c,
                ariaValueText: s.title,
                min: 1,
                max: 5,
                step: 1,
                sliderStyle: `stepped`,
                value: o.stageIndex + 1,
                onChange: (e) =>
                  n(
                    C({ stageIndex: Math.round(e) - 1 }),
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
export {
  M as SeedGerminationCaption,
  N as SeedGerminationControls,
  j as SeedGerminationVisualization,
};
//# sourceMappingURL=visualization-cad127734d80.js.map
