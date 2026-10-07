import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
import { n as _, t as v } from "./learning-block-image-icon-22e99e57012f.js";
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `image-icon-freshwater-algae-v1@3x-3fe1a72a60ee.webp?as=url`,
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
        `image-icon-grazing-animal-v1@3x-ccc5b3039855.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`image-icon-fish-v1@3x-a80ead8490e2.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(
        `image-icon-phosphate-rock-v1@3x-b22cfa2424a8.webp?as=url`,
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
        `image-icon-tree-healthy-v1@3x-6359137a33ea.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    (b(),
      S(),
      w(),
      E(),
      O(),
      (k = {
        algae: { colorMode: `semantic`, source: y },
        animal: { colorMode: `semantic`, source: x },
        fish: { colorMode: `semantic`, source: C },
        rock: { colorMode: `semantic`, source: T },
        tree: { colorMode: `semantic`, source: D },
      }));
  }))();
}
var j, M, N, P;
function F() {
  return (F = e(() => {
    ((j = { min: 0, max: 5, step: 1 }),
      (M = { min: 0, max: 1, step: 1 }),
      (N = (e, t) =>
        Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : 0),
      (P = (e) => ({
        process: N(e.process, j.max),
        runoff: N(e.runoff, M.max),
      })));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (s(),
      r(),
      c(),
      p(),
      _(),
      h(),
      A(),
      F(),
      (I = a()),
      (L = [
        {
          process: 0,
          path: `M 104 128 C 124 150, 156 166, 190 176`,
          end: { from: { x: 156, y: 166 }, to: { x: 190, y: 176 } },
        },
        {
          process: 1,
          path: `M 205 173 C 222 155, 233 127, 236 101`,
          end: { from: { x: 233, y: 127 }, to: { x: 236, y: 101 } },
        },
        {
          process: 1,
          path: `M 433 181 C 447 163, 457 139, 461 114`,
          end: { from: { x: 457, y: 139 }, to: { x: 461, y: 114 } },
        },
        {
          process: 2,
          path: `M 253 92 C 276 86, 301 86, 322 92`,
          end: { from: { x: 301, y: 86 }, to: { x: 322, y: 92 } },
        },
        {
          process: 2,
          path: `M 480 106 C 500 100, 525 101, 546 109`,
          end: { from: { x: 525, y: 101 }, to: { x: 546, y: 109 } },
        },
        {
          process: 3,
          path: `M 337 115 C 338 143, 294 167, 223 183`,
          end: { from: { x: 294, y: 167 }, to: { x: 223, y: 183 } },
        },
        {
          process: 3,
          path: `M 563 130 C 573 156, 535 183, 478 190`,
          end: { from: { x: 535, y: 183 }, to: { x: 478, y: 190 } },
        },
        {
          process: 4,
          path: `M 224 199 C 275 216, 346 214, 400 196`,
          end: { from: { x: 346, y: 214 }, to: { x: 400, y: 196 } },
        },
        {
          process: 5,
          path: `M 459 209 C 469 222, 466 238, 446 250`,
          end: { from: { x: 466, y: 238 }, to: { x: 446, y: 250 } },
        },
        {
          process: 5,
          path: `M 414 264 C 317 286, 184 279, 113 241 C 78 222, 68 177, 77 145`,
          end: { from: { x: 68, y: 177 }, to: { x: 77, y: 145 } },
        },
      ]),
      (R = [
        {
          process: 0,
          path: `M 54 79 C 68 100, 80 108, 93 115`,
          end: { from: { x: 80, y: 108 }, to: { x: 93, y: 115 } },
        },
        {
          process: 1,
          path: `M 101 111 C 105 95, 108 81, 108 66`,
          end: { from: { x: 108, y: 81 }, to: { x: 108, y: 66 } },
        },
        {
          process: 1,
          path: `M 175 119 C 180 102, 184 89, 186 76`,
          end: { from: { x: 184, y: 89 }, to: { x: 186, y: 76 } },
        },
        {
          process: 2,
          path: `M 118 60 C 132 56, 148 57, 161 63`,
          end: { from: { x: 148, y: 57 }, to: { x: 161, y: 63 } },
        },
        {
          process: 2,
          path: `M 193 72 C 205 67, 221 68, 233 74`,
          end: { from: { x: 221, y: 68 }, to: { x: 233, y: 74 } },
        },
        {
          process: 3,
          path: `M 166 77 C 159 96, 137 107, 112 117`,
          end: { from: { x: 137, y: 107 }, to: { x: 112, y: 117 } },
        },
        {
          process: 3,
          path: `M 237 89 C 238 106, 215 118, 191 124`,
          end: { from: { x: 215, y: 118 }, to: { x: 191, y: 124 } },
        },
        {
          process: 4,
          path: `M 112 129 C 132 141, 156 138, 172 128`,
          end: { from: { x: 156, y: 138 }, to: { x: 172, y: 128 } },
        },
        {
          process: 5,
          path: `M 184 139 C 188 151, 181 162, 168 168`,
          end: { from: { x: 181, y: 162 }, to: { x: 168, y: 168 } },
        },
        {
          process: 5,
          path: `M 157 173 C 119 187, 71 177, 45 154 C 31 141, 30 111, 39 91`,
          end: { from: { x: 30, y: 111 }, to: { x: 39, y: 91 } },
        },
      ]),
      (z = (e) => {
        switch (e) {
          case 0:
            return t({
              id: `learningBlock.phosphorusCycle.caption.weathering`,
              defaultMessage: `Weathering releases phosphate from rock into soil`,
            });
          case 1:
            return t({
              id: `learningBlock.phosphorusCycle.caption.uptake`,
              defaultMessage: `Plants and algae take up inorganic phosphate from soil and water`,
            });
          case 2:
            return t({
              id: `learningBlock.phosphorusCycle.caption.transfer`,
              defaultMessage: `Consumers get phosphorus by eating producers`,
            });
          case 3:
            return t({
              id: `learningBlock.phosphorusCycle.caption.decomposition`,
              defaultMessage: `Decomposition returns phosphate to soil and water`,
            });
          case 4:
            return t({
              id: `learningBlock.phosphorusCycle.caption.runoff`,
              defaultMessage: `Runoff carries phosphate from land to water`,
            });
          default:
            return t({
              id: `learningBlock.phosphorusCycle.caption.sedimentation`,
              defaultMessage: `Sediment forms rock; uplift slowly returns phosphate to land`,
            });
        }
      }),
      (B = ({ values: e }) => {
        let t = i(),
          { process: n, runoff: r } = P(e),
          a = t.formatMessage({
            ...z(n),
            description: `State-dependent explanation of the selected phosphorus-cycle pathway.`,
          });
        return (0, I.jsx)(d, {
          reserveLines: 2,
          children: (0, I.jsx)(l, {
            children:
              r === 1
                ? t.formatMessage(
                    {
                      id: `learningBlock.phosphorusCycle.caption.addedRunoff`,
                      defaultMessage: `{pathway}. Added runoff fuels algae; decay lowers oxygen`,
                    },
                    { pathway: a },
                  )
                : a,
          }),
        });
      }),
      (V = ({ values: e, setValues: t }) => {
        let r = i(),
          a = P(e);
        return (0, I.jsx)(u, {
          screenReaderContent: (0, I.jsx)(n, {
            id: `learningBlock.phosphorusCycle.controlsDescription`,
            defaultMessage: `Choose a process to trace, then compare natural cycling with added runoff.`,
          }),
          children: (0, I.jsx)(m, {
            inputs: [
              f(`process`, j, a, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.phosphorusCycle.processAriaLabel`,
                  defaultMessage: `Phosphorus-cycle process`,
                }),
                editType: o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                variable: ``,
                options: [
                  {
                    value: 0,
                    label: r.formatMessage({
                      id: `learningBlock.phosphorusCycle.process.weathering`,
                      defaultMessage: `Weathering`,
                    }),
                  },
                  {
                    value: 1,
                    label: r.formatMessage({
                      id: `learningBlock.phosphorusCycle.process.uptake`,
                      defaultMessage: `Producer uptake`,
                    }),
                  },
                  {
                    value: 2,
                    label: r.formatMessage({
                      id: `learningBlock.phosphorusCycle.process.transfer`,
                      defaultMessage: `Food-web transfer`,
                    }),
                  },
                  {
                    value: 3,
                    label: r.formatMessage({
                      id: `learningBlock.phosphorusCycle.process.decomposition`,
                      defaultMessage: `Decomposition`,
                    }),
                  },
                  {
                    value: 4,
                    label: r.formatMessage({
                      id: `learningBlock.phosphorusCycle.process.runoff`,
                      defaultMessage: `Runoff`,
                    }),
                  },
                  {
                    value: 5,
                    label: r.formatMessage({
                      id: `learningBlock.phosphorusCycle.process.sedimentation`,
                      defaultMessage: `Slow return`,
                    }),
                  },
                ],
              }),
              f(`runoff`, M, a, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.phosphorusCycle.runoffAriaLabel`,
                  defaultMessage: `Runoff condition`,
                }),
                editType: o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                variable: ``,
                options: [
                  {
                    value: 0,
                    label: r.formatMessage({
                      id: `learningBlock.phosphorusCycle.runoff.natural`,
                      defaultMessage: `Natural cycling`,
                    }),
                  },
                  {
                    value: 1,
                    label: r.formatMessage({
                      id: `learningBlock.phosphorusCycle.runoff.added`,
                      defaultMessage: `Added runoff`,
                    }),
                  },
                ],
              }),
            ],
          }),
        });
      }),
      (H = ({ added: e, process: t, thumbnail: n = !1 }) =>
        (0, I.jsxs)(I.Fragment, {
          children: [
            (n ? R : L).map((e) => {
              let r = e.process === t;
              return (0, I.jsx)(
                g,
                {
                  path: e.path,
                  endTangent: e.end,
                  variant: `roundedArrowAccent`,
                  color: r
                    ? `var(--learning-block-accent)`
                    : `var(--learning-block-color-primary)`,
                  strokeWidth: r ? (n ? 4.5 : 4) : n ? 3 : 2.5,
                  opacity: r ? 1 : n ? 0.8 : 0.58,
                  dashArray: e.process === 5 ? `7 4` : void 0,
                },
                e.path,
              );
            }),
            e
              ? (0, I.jsx)(g, {
                  path: n
                    ? `M 146 35 C 164 45, 175 69, 183 107`
                    : `M 353 53 C 393 71, 428 117, 442 170`,
                  endTangent: n
                    ? { from: { x: 175, y: 69 }, to: { x: 183, y: 107 } }
                    : { from: { x: 428, y: 117 }, to: { x: 442, y: 170 } },
                  variant: `roundedArrowAccent`,
                  color: `var(--learning-block-color-orange)`,
                  strokeWidth: n ? 4.5 : 4,
                  opacity: 1,
                })
              : null,
          ],
        })),
      (U = ({ added: e }) =>
        (0, I.jsxs)(I.Fragment, {
          children: [
            (0, I.jsx)(`path`, {
              d: `M 24 210 L 24 137 L 76 58 L 126 130 L 185 137 C 245 146, 288 176, 339 203 L 339 235 L 24 235 Z`,
              fill: `var(--learning-block-color-secondary)`,
              opacity: `0.14`,
            }),
            (0, I.jsx)(`path`, {
              d: `M 23 227 C 122 211, 234 250, 340 227 L 340 255 C 210 258, 128 241, 23 249 Z`,
              fill: `var(--learning-block-color-secondary)`,
              opacity: `0.24`,
            }),
            (0, I.jsx)(`path`, {
              d: `M 325 203 C 393 193, 513 197, 621 201 L 621 252 C 557 253, 491 242, 431 252 C 389 259, 351 252, 325 245 Z`,
              fill: `var(--learning-block-color-blue)`,
              opacity: e ? 0.22 : 0.12,
            }),
          ],
        })),
      (W = ({ asset: e, height: t, width: n, x: r, y: i }) =>
        (0, I.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `pointer-events-none absolute`,
          preserveAspectRatio: `xMidYMid meet`,
          style: {
            height: `${(t / 300) * 100}%`,
            left: `${(r / 640) * 100}%`,
            top: `${(i / 300) * 100}%`,
            width: `${(n / 640) * 100}%`,
          },
          viewBox: `0 0 ${n} ${t}`,
          children: (0, I.jsx)(v, { asset: e, height: t, width: n }),
        })),
      (G = ({ added: e }) =>
        (0, I.jsxs)(I.Fragment, {
          children: [
            (0, I.jsx)(`path`, {
              d: `M 13 145 L 13 87 L 42 42 L 69 88 L 100 96 C 129 105, 145 119, 161 139 L 161 162 L 13 162 Z`,
              fill: `var(--learning-block-color-secondary)`,
              opacity: `0.3`,
            }),
            (0, I.jsx)(`path`, {
              d: `M 149 133 C 177 125, 223 127, 253 133 L 253 169 C 214 168, 190 161, 149 166 Z`,
              fill: `var(--learning-block-color-blue)`,
              opacity: e ? 0.35 : 0.24,
            }),
            (0, I.jsx)(`path`, {
              d: `M 28 91 L 40 65 L 53 88 M 106 64 L 106 50 M 106 60 C 98 56, 98 51, 100 47 M 106 56 C 112 52, 113 46, 113 44`,
              fill: `none`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: `3`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, I.jsx)(`ellipse`, {
              cx: `166`,
              cy: `68`,
              rx: `9`,
              ry: `6`,
              fill: `var(--learning-block-color-secondary)`,
            }),
            (0, I.jsx)(`path`, {
              d: `M 236 74 C 244 68, 253 70, 258 76 C 253 82, 244 85, 236 79 L 229 83 L 231 76 L 229 70 Z`,
              fill: `var(--learning-block-color-companion)`,
            }),
            e
              ? (0, I.jsxs)(`g`, {
                  fill: `var(--learning-block-color-companion)`,
                  children: [
                    (0, I.jsx)(`circle`, { cx: `186`, cy: `90`, r: `2.7` }),
                    (0, I.jsx)(`circle`, { cx: `194`, cy: `86`, r: `2.7` }),
                    (0, I.jsx)(`circle`, { cx: `200`, cy: `94`, r: `2.7` }),
                    (0, I.jsx)(`circle`, { cx: `190`, cy: `100`, r: `2.7` }),
                  ],
                })
              : null,
          ],
        })),
      (K = ({ values: e, presentationMode: t = `standard` }) => {
        let r = i(),
          { process: a, runoff: o } = P(e),
          s = o === 1,
          c = t === `thumbnail`,
          l = r.formatMessage(
            {
              id: `learningBlock.phosphorusCycle.visualizationAriaLabel`,
              defaultMessage: `Phosphorus-cycle landscape. The highlighted pathway is {pathway}. Rock weathers into soil, producers and consumers recycle phosphate, runoff reaches water, and sediment returns slowly to rock and uplift. {condition}`,
            },
            {
              pathway: r.formatMessage({
                ...z(a),
                description: `Accessible description of the highlighted phosphorus-cycle pathway.`,
              }),
              condition: s
                ? r.formatMessage({
                    id: `learningBlock.phosphorusCycle.aria.added`,
                    defaultMessage: `Added fertilizer or waste increases aquatic phosphate and algal growth; oxygen can fall as that biomass decomposes.`,
                  })
                : r.formatMessage({
                    id: `learningBlock.phosphorusCycle.aria.natural`,
                    defaultMessage: `No fertilizer or waste is added; natural runoff and recycling continue.`,
                  }),
            },
          );
        return c
          ? (0, I.jsx)(`div`, {
              role: `img`,
              "aria-label": l,
              className: `h-full w-full`,
              children: (0, I.jsxs)(`svg`, {
                viewBox: `0 22 266 170`,
                preserveAspectRatio: `xMidYMid meet`,
                "aria-hidden": `true`,
                className: `h-full w-full`,
                children: [
                  (0, I.jsx)(G, { added: s }),
                  (0, I.jsx)(H, { added: s, process: a, thumbnail: !0 }),
                ],
              }),
            })
          : (0, I.jsx)(`div`, {
              role: `img`,
              "aria-label": l,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary mx-auto h-[260px] w-full min-w-0 px-4 pb-4 sm:h-[276px] sm:px-6`,
              children: (0, I.jsxs)(`div`, {
                className: `relative h-full w-full`,
                children: [
                  (0, I.jsx)(`svg`, {
                    viewBox: `0 0 640 300`,
                    preserveAspectRatio: `none`,
                    "aria-hidden": `true`,
                    className: `absolute inset-0 h-full w-full`,
                    children: (0, I.jsx)(U, { added: s }),
                  }),
                  (0, I.jsx)(W, {
                    asset: k.rock,
                    height: 37,
                    width: 48,
                    x: 56,
                    y: 97,
                  }),
                  (0, I.jsx)(W, {
                    asset: k.tree,
                    height: 52,
                    width: 36,
                    x: 219,
                    y: 51,
                  }),
                  (0, I.jsx)(W, {
                    asset: k.animal,
                    height: 43,
                    width: 54,
                    x: 315,
                    y: 74,
                  }),
                  (0, I.jsx)(W, {
                    asset: k.algae,
                    height: 38,
                    width: 32,
                    x: 447,
                    y: 77,
                  }),
                  (0, I.jsx)(W, {
                    asset: k.fish,
                    height: 38,
                    width: 58,
                    x: 544,
                    y: 87,
                  }),
                  (0, I.jsxs)(`svg`, {
                    viewBox: `0 0 640 300`,
                    preserveAspectRatio: `none`,
                    "aria-hidden": `true`,
                    className: `pointer-events-none absolute inset-0 h-full w-full`,
                    children: [
                      (0, I.jsx)(H, { added: s, process: a }),
                      s
                        ? (0, I.jsxs)(`g`, {
                            fill: `var(--learning-block-color-companion)`,
                            children: [
                              (0, I.jsx)(`circle`, {
                                cx: `466`,
                                cy: `86`,
                                r: `3`,
                              }),
                              (0, I.jsx)(`circle`, {
                                cx: `478`,
                                cy: `84`,
                                r: `3`,
                              }),
                              (0, I.jsx)(`circle`, {
                                cx: `486`,
                                cy: `93`,
                                r: `3`,
                              }),
                              (0, I.jsx)(`circle`, {
                                cx: `452`,
                                cy: `94`,
                                r: `3`,
                              }),
                              (0, I.jsx)(`circle`, {
                                cx: `481`,
                                cy: `103`,
                                r: `3`,
                              }),
                              (0, I.jsx)(`circle`, {
                                cx: `456`,
                                cy: `108`,
                                r: `3`,
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                  (0, I.jsxs)(`div`, {
                    className: `absolute inset-x-0 top-0 grid gap-x-1 text-center text-xs font-semibold`,
                    style: {
                      gridTemplateColumns: s
                        ? `minmax(0, 1fr) minmax(0, 1.25fr) minmax(0, 0.9fr) minmax(0, 1.25fr)`
                        : `minmax(0, 1fr) minmax(0, 1.3fr) minmax(0, 1.3fr)`,
                    },
                    children: [
                      (0, I.jsx)(`span`, {
                        className: `min-w-0 break-words`,
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.phosphorusCycle.label.rock`,
                          defaultMessage: `Phosphate rock`,
                        }),
                      }),
                      (0, I.jsx)(`span`, {
                        className: `min-w-0 break-words`,
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.phosphorusCycle.label.landFoodWeb`,
                          defaultMessage: `Plants → consumers`,
                        }),
                      }),
                      s
                        ? (0, I.jsx)(`span`, {
                            className: `min-w-0 break-words`,
                            children: (0, I.jsx)(n, {
                              id: `learningBlock.phosphorusCycle.label.fertilizer`,
                              defaultMessage: `Fertilizer / waste`,
                            }),
                          })
                        : null,
                      (0, I.jsx)(`span`, {
                        className: `min-w-0 break-words`,
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.phosphorusCycle.label.aquaticFoodWeb`,
                          defaultMessage: `Algae → food web`,
                        }),
                      }),
                    ],
                  }),
                  (0, I.jsxs)(`div`, {
                    className: `absolute grid grid-cols-2 gap-x-2 text-center text-xs font-semibold`,
                    style: { left: `7%`, right: `7%`, top: `59%` },
                    children: [
                      (0, I.jsx)(`span`, {
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.phosphorusCycle.label.soil`,
                          defaultMessage: `Soil phosphate`,
                        }),
                      }),
                      (0, I.jsx)(`span`, {
                        style: { transform: `translate(-54px, 32px)` },
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.phosphorusCycle.label.water`,
                          defaultMessage: `Water phosphate`,
                        }),
                      }),
                    ],
                  }),
                  s
                    ? (0, I.jsx)(`div`, {
                        className: `text-token-text-primary absolute text-xs font-semibold`,
                        style: { right: `2%`, top: `47%` },
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.phosphorusCycle.label.lowOxygen`,
                          defaultMessage: `Oxygen ↓`,
                        }),
                      })
                    : null,
                  (0, I.jsxs)(`div`, {
                    className: `absolute inset-x-0 bottom-0 grid gap-x-2 text-center text-xs font-semibold`,
                    style: { gridTemplateColumns: `1.2fr 1fr` },
                    children: [
                      (0, I.jsx)(`span`, {
                        className: `text-token-text-secondary`,
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.phosphorusCycle.label.slow`,
                          defaultMessage: `Slow geologic return`,
                        }),
                      }),
                      (0, I.jsx)(`span`, {
                        children: (0, I.jsx)(n, {
                          id: `learningBlock.phosphorusCycle.label.sediment`,
                          defaultMessage: `Sediment → rock`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
q();
export {
  B as PhosphorusCycleCaption,
  V as PhosphorusCycleControls,
  K as PhosphorusCycleVisualization,
};
//# sourceMappingURL=visualization-534fb13ba245.js.map
