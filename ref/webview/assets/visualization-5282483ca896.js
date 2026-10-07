import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s as ee } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as te,
  n as s,
  r as ne,
  t as re,
} from "./control-panel-8a714d48e044.js";
import { r as ie, t as ae } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as oe,
  o as se,
  u as ce,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as le, t as c } from "./learning-block-path-6cee608f096f.js";
import { n as ue, t as l } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as de,
  i as fe,
  n as u,
  o as d,
  r as f,
} from "./model-9badbb3726c5.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `image-icon-flowering-plant-v1@3x-b40ab080703f.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var h;
function g() {
  return (g = e(() => {
    h =
      `` +
      new URL(
        `image-icon-germinating-seed-v1@3x-cdf6c0497230.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(
        `image-icon-pollinating-bee-v1@3x-a11184677ec5.webp?as=url`,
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
        `image-icon-pollination-flower-v1@3x-38d1509958ed.webp?as=url`,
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
        `image-icon-seed-dispersal-v1@3x-d49d535687c5.webp?as=url`,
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
        `image-icon-seed-formation-v1@3x-c1a2bf1ee96b.webp?as=url`,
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
        `image-icon-seedling-v1@3x-7499a5f12ae7.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    (m(),
      g(),
      v(),
      b(),
      S(),
      w(),
      E(),
      (D = {
        floweringPlant: { colorMode: `semantic`, source: p },
        germinatingSeed: { colorMode: `semantic`, source: h },
        pollinatingBee: { colorMode: `semantic`, source: _ },
        pollinationFlower: { colorMode: `semantic`, source: y },
        seedDispersal: { colorMode: `semantic`, source: x },
        seedFormation: { colorMode: `semantic`, source: C },
        seedling: { colorMode: `semantic`, source: T },
      }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (ee(),
      n(),
      te(),
      ie(),
      ce(),
      ue(),
      le(),
      O(),
      de(),
      (k = a()),
      (A = i()),
      (j = `var(--learning-block-color-secondary)`),
      (M = `var(--learning-block-color-secondary)`),
      (N = `var(--learning-block-color-companion)`),
      (P = `var(--learning-block-color-fourth)`),
      (F = `var(--learning-block-accent)`),
      (I = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (L = (e, t) => {
        switch (t) {
          case `germination`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.stage.germination`,
              defaultMessage: `Germination`,
            });
          case `seedling`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.stage.seedling`,
              defaultMessage: `Seedling`,
            });
          case `mature flowering plant`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.stage.mature`,
              defaultMessage: `Flowering plant`,
            });
          case `pollination`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.stage.pollination`,
              defaultMessage: `Pollination`,
            });
          case `seed formation`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.stage.seedFormation`,
              defaultMessage: `Seed formation`,
            });
          case `seed dispersal`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.stage.seedDispersal`,
              defaultMessage: `Seed dispersal`,
            });
        }
      }),
      (R = (e, t) => {
        switch (t) {
          case `germination`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.summary.germination`,
              defaultMessage: `With water, oxygen, and suitable warmth, a living seed sprouts a root and shoot.`,
            });
          case `seedling`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.summary.seedling`,
              defaultMessage: `Roots spread as the young shoot grows leaves that use light to help it grow.`,
            });
          case `mature flowering plant`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.summary.mature`,
              defaultMessage: `The mature plant grows roots, stems, leaves, and flowers for reproduction.`,
            });
          case `pollination`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.summary.pollination`,
              defaultMessage: `A bee can carry pollen to a flower's stigma before seeds form.`,
            });
          case `seed formation`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.summary.seedFormation`,
              defaultMessage: `Fertilised ovules become seeds as the flower's ovary becomes fruit or a pod.`,
            });
          case `seed dispersal`:
            return e.formatMessage({
              id: `learningBlock.plantLifeCycle.summary.seedDispersal`,
              defaultMessage: `Formed seeds move away; one can germinate and start the cycle again.`,
            });
        }
      }),
      (z = ({ x: e, y: t, scale: n = 1 }) =>
        (0, k.jsxs)(`g`, {
          transform: `translate(${e} ${t}) scale(${n})`,
          children: [
            [-90, -18, 54, 126, 198].map((e) =>
              (0, k.jsx)(
                `ellipse`,
                {
                  cx: 0,
                  cy: -7,
                  rx: 4.5,
                  ry: 8,
                  fill: P,
                  stroke: I,
                  strokeWidth: 1,
                  transform: `rotate(${e})`,
                },
                e,
              ),
            ),
            (0, k.jsx)(`circle`, { r: 4.5, fill: N }),
          ],
        })),
      (B = ({ image: e = !1 }) =>
        (0, k.jsx)(`g`, {
          transform: `translate(402 169)`,
          children: e
            ? (0, k.jsx)(l, {
                asset: D.germinatingSeed,
                height: 62,
                width: 52,
                x: -26,
                y: -31,
              })
            : (0, k.jsxs)(k.Fragment, {
                children: [
                  (0, k.jsx)(`ellipse`, {
                    cx: 1,
                    cy: 2,
                    rx: 14,
                    ry: 10,
                    fill: N,
                    transform: `rotate(-25)`,
                  }),
                  (0, k.jsx)(`path`, {
                    d: `M -4 7 C -8 14 -7 22 -12 28 M 6 -4 C 10 -12 9 -17 14 -22`,
                    fill: `none`,
                    stroke: j,
                    strokeLinecap: `round`,
                    strokeWidth: 3,
                  }),
                  (0, k.jsx)(`path`, {
                    d: `M 14 -22 C 4 -26 3 -17 10 -16 C 14 -16 16 -19 14 -22`,
                    fill: M,
                  }),
                ],
              }),
        })),
      (V = ({ image: e = !1 }) =>
        (0, k.jsxs)(`g`, {
          transform: `translate(302 232)`,
          children: [
            e
              ? (0, k.jsx)(l, {
                  asset: D.seedling,
                  height: 51,
                  width: 44,
                  x: -22,
                  y: -32,
                })
              : (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(`path`, {
                      d: `M 0 18 L 0 -16`,
                      stroke: j,
                      strokeLinecap: `round`,
                      strokeWidth: 3,
                    }),
                    (0, k.jsx)(`path`, {
                      d: `M 0 -8 C -18 -22 -22 -10 -10 -5 C -5 -3 -1 -5 0 -8`,
                      fill: M,
                    }),
                    (0, k.jsx)(`path`, {
                      d: `M 0 -15 C 16 -28 20 -16 9 -11 C 5 -9 2 -11 0 -15`,
                      fill: M,
                    }),
                  ],
                }),
            e
              ? null
              : (0, k.jsx)(`path`, {
                  d: `M 0 18 C -2 24 -8 27 -10 31 M 0 18 C 2 24 8 26 10 31 M 0 18 L 0 33`,
                  fill: `none`,
                  stroke: N,
                  strokeLinecap: `round`,
                  strokeWidth: 2.4,
                }),
          ],
        })),
      (H = ({ image: e = !1 }) =>
        (0, k.jsxs)(`g`, {
          transform: `translate(112 221)`,
          children: [
            e
              ? (0, k.jsx)(l, {
                  asset: D.floweringPlant,
                  height: 78,
                  width: 63,
                  x: -31.5,
                  y: -49,
                })
              : (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(`path`, {
                      d: `M 0 29 C 0 8 -2 -11 -2 -30 M -2 -3 C -13 -10 -19 -16 -23 -25 M 0 11 C 13 6 18 0 23 -9 M -2 -30 L -6 -42`,
                      fill: `none`,
                      stroke: j,
                      strokeLinecap: `round`,
                      strokeWidth: 3.3,
                    }),
                    (0, k.jsx)(`path`, {
                      d: `M -7 8 C -28 4 -25 18 -13 18 C -8 18 -5 14 -7 8`,
                      fill: M,
                    }),
                    (0, k.jsx)(`path`, {
                      d: `M 4 -11 C 22 -22 25 -7 13 -4 C 8 -3 5 -6 4 -11`,
                      fill: M,
                    }),
                    (0, k.jsx)(z, { x: -25, y: -28, scale: 0.72 }),
                    (0, k.jsx)(z, { x: 26, y: -12, scale: 0.72 }),
                    (0, k.jsx)(z, { x: -7, y: -47, scale: 0.82 }),
                  ],
                }),
            e
              ? null
              : (0, k.jsx)(`path`, {
                  d: `M 0 29 C -3 34 -8 38 -10 42 M 0 29 C 3 34 8 38 10 42 M 0 29 L 0 44`,
                  fill: `none`,
                  stroke: N,
                  strokeLinecap: `round`,
                  strokeWidth: 2.5,
                }),
          ],
        })),
      (U = ({ image: e = !1 }) =>
        (0, k.jsxs)(`g`, {
          transform: `translate(88 98)`,
          children: [
            e
              ? (0, k.jsx)(l, {
                  asset: D.pollinationFlower,
                  height: 54,
                  width: 47,
                  x: -27,
                  y: -31,
                })
              : (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(`path`, {
                      d: `M 8 35 C 8 20 2 7 -2 -3`,
                      fill: `none`,
                      stroke: j,
                      strokeWidth: 3,
                    }),
                    (0, k.jsx)(z, { x: -5, y: -9, scale: 1.18 }),
                  ],
                }),
            e
              ? (0, k.jsx)(`g`, {
                  transform: `translate(27 -23) rotate(-18)`,
                  children: (0, k.jsx)(l, {
                    asset: D.pollinatingBee,
                    height: 28,
                    width: 32,
                    x: -16,
                    y: -14,
                  }),
                })
              : (0, k.jsxs)(`g`, {
                  transform: `translate(27 -23) rotate(-18)`,
                  children: [
                    (0, k.jsx)(`ellipse`, {
                      cx: -2,
                      cy: -8,
                      rx: 7,
                      ry: 4,
                      fill: I,
                      stroke: j,
                      strokeWidth: 1.5,
                    }),
                    (0, k.jsx)(`ellipse`, {
                      cx: 5,
                      cy: -8,
                      rx: 7,
                      ry: 4,
                      fill: I,
                      stroke: j,
                      strokeWidth: 1.5,
                    }),
                    (0, k.jsx)(`ellipse`, {
                      cx: 1,
                      cy: 0,
                      rx: 12,
                      ry: 7,
                      fill: N,
                    }),
                    (0, k.jsx)(`path`, {
                      d: `M -4 -6 L -4 6 M 3 -7 L 3 7`,
                      stroke: j,
                      strokeWidth: 2,
                    }),
                    (0, k.jsx)(`circle`, { cx: -13, cy: 0, r: 4.5, fill: j }),
                  ],
                }),
            (0, k.jsx)(`circle`, { cx: 13, cy: -15, r: 2, fill: N }),
            (0, k.jsx)(`circle`, { cx: 7, cy: -12, r: 1.7, fill: N }),
            (0, k.jsx)(c, {
              path: `M 20 -12 Q 12 -5 4 -6`,
              endTangent: { from: { x: 12, y: -5 }, to: { x: 4, y: -6 } },
              color: F,
              strokeWidth: 2.2,
              variant: `roundedArrowAccent`,
            }),
          ],
        })),
      (W = ({ image: e = !1 }) =>
        (0, k.jsx)(`g`, {
          transform: `translate(239 88)`,
          children: e
            ? (0, k.jsx)(l, {
                asset: D.seedFormation,
                height: 62,
                width: 52,
                x: -26,
                y: -31,
              })
            : (0, k.jsxs)(k.Fragment, {
                children: [
                  (0, k.jsx)(`path`, {
                    d: `M 0 -30 L 0 -18 M -12 -15 Q 0 -24 12 -15`,
                    fill: `none`,
                    stroke: j,
                    strokeWidth: 3,
                  }),
                  (0, k.jsx)(`path`, {
                    d: `M -24 -11 C -28 10 -19 28 0 34 C 19 28 28 10 24 -11 C 12 -5 -12 -5 -24 -11`,
                    fill: P,
                  }),
                  (0, k.jsx)(`path`, {
                    d: `M 0 -11 L 0 30`,
                    stroke: I,
                    strokeWidth: 2,
                  }),
                  [-15, -8, 8, 15].map((e, t) =>
                    (0, k.jsx)(
                      `ellipse`,
                      {
                        cx: e,
                        cy: t % 2 == 0 ? 8 : 20,
                        rx: 3.2,
                        ry: 5.4,
                        fill: N,
                        transform: `rotate(${e < 0 ? -18 : 18} ${e} ${t % 2 == 0 ? 8 : 20})`,
                      },
                      e,
                    ),
                  ),
                ],
              }),
        })),
      (G = ({ image: e = !1 }) =>
        (0, k.jsxs)(`g`, {
          transform: `translate(394 88)`,
          children: [
            e
              ? (0, k.jsx)(l, {
                  asset: D.seedDispersal,
                  height: 57,
                  width: 62,
                  x: -29,
                  y: -20,
                })
              : (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(`path`, {
                      d: `M -25 8 Q -6 -17 8 4 Q -5 21 -25 8`,
                      fill: M,
                      stroke: j,
                      strokeWidth: 2,
                    }),
                    (0, k.jsx)(`path`, {
                      d: `M -23 8 Q -7 5 7 4`,
                      fill: `none`,
                      stroke: I,
                      strokeWidth: 1.5,
                    }),
                    (0, k.jsx)(`ellipse`, {
                      cx: 16,
                      cy: 7,
                      rx: 4.5,
                      ry: 6.5,
                      fill: N,
                      transform: `rotate(24 16 7)`,
                    }),
                    (0, k.jsx)(`ellipse`, {
                      cx: 26,
                      cy: 19,
                      rx: 4.5,
                      ry: 6.5,
                      fill: N,
                      transform: `rotate(-16 26 19)`,
                    }),
                    (0, k.jsx)(`ellipse`, {
                      cx: 21,
                      cy: 35,
                      rx: 4.5,
                      ry: 6.5,
                      fill: N,
                      transform: `rotate(18 21 35)`,
                    }),
                  ],
                }),
            (0, k.jsx)(c, {
              path: `M 9 3 Q 26 4 29 14`,
              endTangent: { from: { x: 26, y: 4 }, to: { x: 29, y: 14 } },
              color: F,
              strokeWidth: 2,
              dashArray: `2 4`,
              variant: `roundedArrowAccent`,
            }),
          ],
        })),
      (K = {
        germination: { x: 402, y: 169, labelTop: 212, width: 192 },
        seedling: { x: 302, y: 232, labelTop: 274, width: 140 },
        "mature flowering plant": { x: 112, y: 221, labelTop: 272, width: 160 },
        pollination: { x: 88, y: 98, labelTop: 12, width: 176 },
        "seed formation": { x: 239, y: 88, labelTop: 8, width: 152 },
        "seed dispersal": { x: 394, y: 88, labelTop: 10, width: 152 },
      }),
      (q = {
        germination: 1.05,
        seedling: 0.92,
        "mature flowering plant": 0.58,
        pollination: 0.72,
        "seed formation": 0.76,
        "seed dispersal": 0.72,
      }),
      (J = ({ stage: e }) => {
        switch (e) {
          case `germination`:
            return (0, k.jsx)(B, {});
          case `seedling`:
            return (0, k.jsx)(V, {});
          case `mature flowering plant`:
            return (0, k.jsx)(H, {});
          case `pollination`:
            return (0, k.jsx)(U, {});
          case `seed formation`:
            return (0, k.jsx)(W, {});
          case `seed dispersal`:
            return (0, k.jsx)(G, {});
        }
      }),
      (Y = [
        {
          stage: `germination`,
          path: `M 389 205 Q 367 228 344 237`,
          from: { x: 367, y: 228 },
          to: { x: 344, y: 237 },
        },
        {
          stage: `seedling`,
          path: `M 267 253 Q 218 268 165 253`,
          from: { x: 218, y: 268 },
          to: { x: 165, y: 253 },
        },
        {
          stage: `mature flowering plant`,
          path: `M 75 190 Q 42 170 67 147`,
          from: { x: 42, y: 170 },
          to: { x: 67, y: 147 },
        },
        {
          stage: `pollination`,
          path: `M 123 87 Q 160 62 195 76`,
          from: { x: 160, y: 62 },
          to: { x: 195, y: 76 },
        },
        {
          stage: `seed formation`,
          path: `M 277 87 Q 320 69 351 87`,
          from: { x: 320, y: 69 },
          to: { x: 351, y: 87 },
        },
        {
          stage: `seed dispersal`,
          path: `M 434 129 Q 452 142 433 158`,
          from: { x: 452, y: 142 },
          to: { x: 433, y: 158 },
        },
      ]),
      (X = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { initial_stage: i } = d(e),
          a = t === `thumbnail`,
          o = n.formatMessage(
            {
              id: `learningBlock.plantLifeCycle.visualizationAriaLabel`,
              defaultMessage: `Flowering plant life cycle, currently highlighting {stage}. The directed cycle continues through germination, seedling, flowering plant, pollination, seed formation, and seed dispersal back to germination.`,
            },
            { stage: L(n, i) },
          );
        if (a) {
          let e = K[i],
            t = q[i];
          return (0, k.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
            role: `img`,
            "aria-label": o,
            children: (0, k.jsxs)(`svg`, {
              viewBox: `0 0 96 96`,
              className: `h-full w-full`,
              "aria-hidden": `true`,
              children: [
                (0, k.jsx)(c, {
                  path: `M 20 28 C 31 12 51 8 69 16 C 79 21 85 31 86 42`,
                  endTangent: { from: { x: 85, y: 31 }, to: { x: 86, y: 42 } },
                  color: M,
                  strokeWidth: 4,
                  variant: `roundedArrowAccent`,
                }),
                (0, k.jsx)(c, {
                  path: `M 77 70 C 66 84 46 88 28 80 C 18 75 12 65 11 54`,
                  endTangent: { from: { x: 12, y: 65 }, to: { x: 11, y: 54 } },
                  color: M,
                  strokeWidth: 4,
                  variant: `roundedArrowAccent`,
                }),
                (0, k.jsx)(`circle`, {
                  cx: 48,
                  cy: 48,
                  r: 28,
                  fill: `var(--learning-block-accent-surface)`,
                  stroke: F,
                  strokeWidth: 2.5,
                }),
                (0, k.jsx)(`g`, {
                  transform: `translate(48 48) scale(${t}) translate(${-e.x} ${-e.y})`,
                  children: (0, k.jsx)(J, { stage: i }),
                }),
              ],
            }),
          });
        }
        return (0, k.jsx)(`div`, {
          className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6 sm:min-h-[300px]`,
          children: (0, k.jsxs)(`div`, {
            className: `relative aspect-[96/61] w-full max-w-[520px]`,
            role: `img`,
            "aria-label": o,
            children: [
              (0, k.jsxs)(`svg`, {
                viewBox: `0 0 480 305`,
                className: `h-full w-full`,
                "aria-hidden": `true`,
                children: [
                  u.map((e) => {
                    let t = K[e],
                      n = e === i;
                    return (0, k.jsx)(
                      `circle`,
                      {
                        cx: t.x,
                        cy: t.y,
                        r: n ? 39 : 35,
                        fill: n
                          ? `var(--learning-block-accent-surface)`
                          : `none`,
                        stroke: n ? F : `var(--border-light)`,
                        strokeDasharray: n ? void 0 : `3 5`,
                        strokeWidth: n ? 2.8 : 1.4,
                      },
                      e,
                    );
                  }),
                  Y.map((e) =>
                    (0, k.jsx)(
                      c,
                      {
                        path: e.path,
                        endTangent: { from: e.from, to: e.to },
                        color: e.stage === i ? F : M,
                        opacity: e.stage === i ? 1 : 0.78,
                        strokeWidth: e.stage === i ? 4.5 : 3.2,
                        variant: `roundedArrowAccent`,
                      },
                      e.stage,
                    ),
                  ),
                  (0, k.jsx)(B, { image: !0 }),
                  (0, k.jsx)(V, { image: !0 }),
                  (0, k.jsx)(H, { image: !0 }),
                  (0, k.jsx)(U, { image: !0 }),
                  (0, k.jsx)(W, { image: !0 }),
                  (0, k.jsx)(G, { image: !0 }),
                ],
              }),
              u.map((e) => {
                let t = K[e],
                  r = e === i,
                  a = {
                    left: `${(Math.max(t.width / 2, Math.min(480 - t.width / 2, t.x)) / 480) * 100}%`,
                    top: `${(t.labelTop / 305) * 100}%`,
                    transform: `translateX(-50%)`,
                  };
                return e === `germination`
                  ? (0, A.createElement)(
                      se,
                      {
                        ...oe,
                        key: e,
                        "aria-hidden": !0,
                        className: `pointer-events-none absolute z-10`,
                        contentClassName: r
                          ? `text-token-text-primary font-semibold`
                          : `text-token-text-secondary`,
                        fill: I,
                        paddingX: 3,
                        style: a,
                      },
                      L(n, e),
                    )
                  : (0, k.jsx)(
                      `span`,
                      {
                        className: r
                          ? `text-token-text-primary absolute text-center text-xs font-semibold break-words`
                          : `text-token-text-secondary absolute text-center text-xs break-words`,
                        style: { ...a, width: `${(t.width / 480) * 100}%` },
                        children: L(n, e),
                      },
                      e,
                    );
              }),
            ],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = r(),
          { initial_stage: n } = d(e);
        return (0, k.jsxs)(re, {
          reserveLines: 3,
          children: [
            (0, k.jsx)(s, { content: L(t, n), variant: `title` }),
            (0, k.jsx)(s, { content: R(t, n) }),
          ],
        });
      }),
      (Q = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { initial_stage: a } = d(e);
        return (0, k.jsx)(ne, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.plantLifeCycle.controlsDescription`,
            defaultMessage: `Move the life-cycle stage slider to follow the plant from germination through growth, reproduction, and dispersal.`,
          }),
          children: (0, k.jsx)(ae, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.plantLifeCycle.stageSelectorLabel`,
                  defaultMessage: `Plant life-cycle stage`,
                }),
                ariaValueText: L(i, a),
                min: 1,
                max: u.length,
                step: 1,
                sliderStyle: `stepped`,
                value: fe(a) + 1,
                onChange: (e) =>
                  n(
                    { initial_stage: f(e) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  Z as PlantLifeCycleCaption,
  Q as PlantLifeCycleControls,
  X as PlantLifeCycleVisualization,
};
//# sourceMappingURL=visualization-5282483ca896.js.map
