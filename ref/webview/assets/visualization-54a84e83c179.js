import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { o as d, t as f } from "./input-selector-0899bf1ff342.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as ee,
  i as h,
  n as te,
  o as g,
  r as _,
} from "./model-f721c5cf751c.js";
var ne,
  v,
  y,
  re,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  ie,
  A,
  j,
  ae,
  M,
  N,
  P,
  F,
  I,
  oe,
  L,
  R,
  z,
  B,
  se,
  ce,
  V,
  H,
  U,
  W,
  G,
  le,
  ue,
  de,
  fe,
  K,
  pe,
  me,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  he,
  ge,
  $,
  _e,
  ve;
function ye() {
  return (ye = e(() => {
    (o(),
      (ne = r()),
      t(),
      s(),
      d(),
      p(),
      ee(),
      (v = i()),
      (y = 384),
      (re = 320),
      (b = 24),
      (x = 360),
      (S = 56),
      (C = 336),
      (w = 144),
      (T = 152),
      (E = 224),
      (D = 48),
      (O = 72),
      (k = [80, 192, 304]),
      (ie = `var(--learning-block-visualization-surface, var(--bg-primary, #ffffff))`),
      (A = `var(--border-heavy, #b4b4b4)`),
      (j = `var(--learning-block-color-primary, var(--blue-500, #006fd6))`),
      (ae = `color-mix(in srgb, var(--blue-300, #66b5ff) 18%, transparent)`),
      (M = `color-mix(in srgb, var(--green-400, #33bd69) 22%, transparent)`),
      (N = `color-mix(in srgb, var(--gray-500, #7f7f7f) 24%, transparent)`),
      (P = `var(--orange-700, #8a4b20)`),
      (F = `var(--orange-500, #c76d2b)`),
      (I = `var(--gray-400, #9b9b9b)`),
      (oe = `var(--gray-600, #676767)`),
      (L = `var(--green-500, #00a240)`),
      (R = `var(--green-300, #33bd69)`),
      (z = `var(--green-700, #006b2b)`),
      (B = `var(--orange-800, #673714)`),
      (se = `var(--orange-400, #e89555)`),
      (ce = `var(--yellow-400, #ffc300)`),
      (V = [`start`, `pioneers`, `grasses`, `shrubs`, `trees`]),
      (H = ({ x: e, y: t, width: n, height: r, text: i, emphasized: a = !1 }) =>
        (0, v.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          overflow: `visible`,
          "data-i18n-text-region": !0,
          children: (0, v.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center overflow-hidden text-center break-words whitespace-normal`,
            children: (0, v.jsx)(`span`, {
              className: a ? `text-xs font-semibold` : `text-xs`,
              children: i,
            }),
          }),
        })),
      (U = (e, t) =>
        t === `primary`
          ? e.formatMessage({
              id: `learningBlock.ecologicalSuccession.path.primary`,
              defaultMessage: `Primary succession`,
            })
          : e.formatMessage({
              id: `learningBlock.ecologicalSuccession.path.secondary`,
              defaultMessage: `Secondary succession`,
            })),
      (W = (e, t) =>
        t === `primary`
          ? e.formatMessage({
              id: `learningBlock.ecologicalSuccession.path.primaryShort`,
              defaultMessage: `Primary`,
            })
          : e.formatMessage({
              id: `learningBlock.ecologicalSuccession.path.secondaryShort`,
              defaultMessage: `Secondary`,
            })),
      (G = (e, t) => {
        switch (t) {
          case `start`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.stage.start`,
              defaultMessage: `Start`,
            });
          case `pioneers`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.stage.pioneers`,
              defaultMessage: `Pioneers`,
            });
          case `grasses`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.stage.grasses`,
              defaultMessage: `Grasses`,
            });
          case `shrubs`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.stage.shrubs`,
              defaultMessage: `Shrubs`,
            });
          case `trees`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.stage.trees`,
              defaultMessage: `Trees`,
            });
        }
      }),
      (le = (e, t) => {
        switch (t) {
          case `start`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.title.startingConditions`,
              defaultMessage: `Starting conditions`,
            });
          case `pioneers`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.title.pioneerCommunity`,
              defaultMessage: `Pioneer community`,
            });
          case `grasses`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.title.grasslandCommunity`,
              defaultMessage: `Grassland community`,
            });
          case `shrubs`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.title.shrubCommunity`,
              defaultMessage: `Shrub community`,
            });
          case `trees`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.title.forestCommunity`,
              defaultMessage: `Forest community`,
            });
        }
      }),
      (ue = (e, t, n) => {
        if (t === `primary`)
          switch (n) {
            case `start`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.subtitle.primaryStart`,
                defaultMessage: `Bare rock lacks soil, so a biological community develops from scratch.`,
              });
            case `pioneers`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.subtitle.primaryPioneers`,
                defaultMessage: `Lichens, mosses, and microbes begin forming the first thin layer of soil.`,
              });
            case `grasses`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.subtitle.primaryGrasses`,
                defaultMessage: `Shallow soil supports grasses and flowering plants as organic matter builds.`,
              });
            case `shrubs`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.subtitle.primaryShrubs`,
                defaultMessage: `Deeper soil supports shrubs and young trees as their larger roots spread.`,
              });
            case `trees`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.subtitle.primaryTrees`,
                defaultMessage: `A layered forest stores high biomass and creates varied habitats.`,
              });
          }
        switch (n) {
          case `start`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.subtitle.secondaryStart`,
              defaultMessage: `After disturbance, existing soil, seeds, roots, and microbes remain in place.`,
            });
          case `pioneers`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.subtitle.secondaryPioneers`,
              defaultMessage: `Early colonizers and surviving shoots regrow quickly from the existing soil.`,
            });
          case `grasses`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.subtitle.secondaryGrasses`,
              defaultMessage: `Grasses and perennial plants spread while animal communities begin to return.`,
            });
          case `shrubs`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.subtitle.secondaryShrubs`,
              defaultMessage: `Shrubs and fast-growing trees add shade and create new layers of habitat.`,
            });
          case `trees`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.subtitle.secondaryTrees`,
              defaultMessage: `A recovering forest develops high biomass and layered structure.`,
            });
        }
      }),
      (de = (e, t, n) => {
        if (t === `primary`)
          switch (n) {
            case `start`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.organisms.bareRock`,
                defaultMessage: `Bare rock`,
              });
            case `pioneers`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.organisms.lichensMosses`,
                defaultMessage: `Lichens and mosses`,
              });
            case `grasses`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.organisms.grassesHerbs`,
                defaultMessage: `Grasses and herbs`,
              });
            case `shrubs`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.organisms.shrubsYoungTrees`,
                defaultMessage: `Shrubs and young trees`,
              });
            case `trees`:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.organisms.layeredForest`,
                defaultMessage: `Layered forest`,
              });
          }
        switch (n) {
          case `start`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.organisms.disturbedSoil`,
              defaultMessage: `Soil remains`,
            });
          case `pioneers`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.organisms.annualsSprouts`,
              defaultMessage: `Early colonizers and sprouts`,
            });
          case `grasses`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.organisms.grassesPerennials`,
              defaultMessage: `Grasses and perennials`,
            });
          case `shrubs`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.organisms.shrubsFastTrees`,
              defaultMessage: `Shrubs and fast-growing trees`,
            });
          case `trees`:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.organisms.recoveringForest`,
              defaultMessage: `Recovering forest`,
            });
        }
      }),
      (fe = (e, t, n) => {
        if (n === 0)
          return e.formatMessage({
            id: `learningBlock.ecologicalSuccession.time.initialState`,
            defaultMessage: `Initial state`,
          });
        if (t === `primary`)
          switch (n) {
            case 1:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.time.primaryPioneers`,
                defaultMessage: `Years to decades`,
              });
            case 2:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.time.primaryGrasses`,
                defaultMessage: `Decades or longer`,
              });
            case 3:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.time.primaryShrubs`,
                defaultMessage: `Decades to centuries`,
              });
            default:
              return e.formatMessage({
                id: `learningBlock.ecologicalSuccession.time.primaryTrees`,
                defaultMessage: `Often centuries`,
              });
          }
        switch (n) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.time.secondaryPioneers`,
              defaultMessage: `Months to years`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.time.secondaryGrasses`,
              defaultMessage: `Years`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.time.secondaryShrubs`,
              defaultMessage: `Years to decades`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.time.secondaryTrees`,
              defaultMessage: `Decades or longer`,
            });
        }
      }),
      (K = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.level.none`,
              defaultMessage: `None`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.level.veryLow`,
              defaultMessage: `Very low`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.level.low`,
              defaultMessage: `Low`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.level.medium`,
              defaultMessage: `Medium`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.ecologicalSuccession.level.high`,
              defaultMessage: `High`,
            });
        }
      }),
      (pe = (e, t) => {
        let n = h(e);
        return `${le(t, n.stage.key)}\n${ue(t, n.values.successionType, n.stage.key)}`;
      }),
      (me = ({ values: e }) => {
        let t = n(),
          [r, i] = pe(e, t).split(`
`);
        return (0, v.jsxs)(u, {
          children: [
            (0, v.jsx)(c, { content: r, variant: `title` }),
            (0, v.jsx)(c, { content: i }),
          ],
        });
      }),
      (q = ({ x: e, scale: t = 1 }) =>
        (0, v.jsxs)(`g`, {
          "data-plant-anchor": e,
          "data-plant-kind": `grass`,
          transform: `translate(${e} ${T}) scale(${t})`,
          children: [
            (0, v.jsx)(m, {
              from: { x: 0, y: 0 },
              to: { x: -6, y: -22 },
              color: L,
              strokeWidth: 2,
            }),
            (0, v.jsx)(m, {
              from: { x: 0, y: 0 },
              to: { x: 2, y: -28 },
              color: L,
              strokeWidth: 2,
            }),
            (0, v.jsx)(m, {
              from: { x: 0, y: 0 },
              to: { x: 9, y: -23 },
              color: L,
              strokeWidth: 2,
            }),
            (0, v.jsx)(m, {
              from: { x: 0, y: 0 },
              to: { x: 13, y: -15 },
              color: L,
              strokeWidth: 2,
            }),
          ],
        })),
      (J = ({ x: e, height: t = 18 }) =>
        (0, v.jsxs)(`g`, {
          "data-plant-anchor": e,
          "data-plant-kind": `sprout`,
          transform: `translate(${e} ${T})`,
          children: [
            (0, v.jsx)(m, {
              from: { x: 0, y: 0 },
              to: { x: 0, y: -t },
              color: z,
              strokeWidth: 2,
            }),
            (0, v.jsx)(`ellipse`, {
              cx: -5,
              cy: -t + 4,
              rx: 6,
              ry: 3.5,
              fill: R,
              transform: `rotate(25 -5 ${-t + 4})`,
            }),
            (0, v.jsx)(`ellipse`, {
              cx: 5,
              cy: -t + 1,
              rx: 6,
              ry: 3.5,
              fill: L,
              transform: `rotate(-25 5 ${-t + 1})`,
            }),
          ],
        })),
      (Y = ({ x: e, scale: t = 1 }) =>
        (0, v.jsxs)(`g`, {
          "data-plant-anchor": e,
          "data-plant-kind": `shrub`,
          transform: `translate(${e} ${T}) scale(${t})`,
          children: [
            (0, v.jsx)(m, {
              from: { x: 0, y: 0 },
              to: { x: -7, y: -23 },
              color: B,
              strokeWidth: 2,
            }),
            (0, v.jsx)(m, {
              from: { x: 0, y: 0 },
              to: { x: 8, y: -25 },
              color: B,
              strokeWidth: 2,
            }),
            (0, v.jsx)(m, {
              from: { x: 0, y: -8 },
              to: { x: -14, y: -19 },
              color: B,
              strokeWidth: 2,
            }),
            (0, v.jsx)(m, {
              from: { x: 2, y: -9 },
              to: { x: 17, y: -19 },
              color: B,
              strokeWidth: 2,
            }),
            (0, v.jsx)(`circle`, { cx: -14, cy: -23, r: 11, fill: R }),
            (0, v.jsx)(`circle`, { cx: 0, cy: -30, r: 14, fill: L }),
            (0, v.jsx)(`circle`, { cx: 15, cy: -23, r: 11, fill: z }),
          ],
        })),
      (X = ({ x: e, height: t, crown: n, color: r = L }) => {
        let i = T - t;
        return (0, v.jsxs)(`g`, {
          "data-plant-anchor": e,
          "data-plant-kind": `tree`,
          children: [
            (0, v.jsx)(m, {
              from: { x: e, y: T },
              to: { x: e, y: i + n * 0.55 },
              color: B,
              strokeWidth: Math.max(5, n * 0.24),
            }),
            (0, v.jsx)(`circle`, { cx: e, cy: i, r: n, fill: r }),
            (0, v.jsx)(`circle`, {
              cx: e - n * 0.65,
              cy: i + n * 0.25,
              r: n * 0.72,
              fill: r,
            }),
            (0, v.jsx)(`circle`, {
              cx: e + n * 0.65,
              cy: i + n * 0.25,
              r: n * 0.72,
              fill: r,
            }),
          ],
        });
      }),
      (Z = ({ x: e, y: t = T, scale: n = 1 }) =>
        (0, v.jsx)(`path`, {
          d: `M-13 0 L-10 -11 L-2 -16 L9 -12 L14 -3 L11 0 Z`,
          transform: `translate(${e} ${t}) scale(${n})`,
          fill: I,
        })),
      (Q = ({ x: e, depth: t, spread: n }) =>
        (0, v.jsxs)(`g`, {
          "data-root-anchor": e,
          children: [
            (0, v.jsx)(m, {
              from: { x: e, y: T },
              to: { x: e - n, y: T + t },
              color: B,
              opacity: 0.55,
              strokeWidth: 1.2,
            }),
            (0, v.jsx)(m, {
              from: { x: e, y: T },
              to: { x: e + n, y: T + t },
              color: B,
              opacity: 0.55,
              strokeWidth: 1.2,
            }),
            (0, v.jsx)(m, {
              from: { x: e, y: T },
              to: { x: e, y: T + t * 0.9 },
              color: B,
              opacity: 0.55,
              strokeWidth: 1.2,
            }),
          ],
        })),
      (he = ({ stageIndex: e, soilDepth: t, successionType: n }) => {
        if (e < 2 || t < 12) return null;
        if (e === 2) {
          let e = Math.min(t - 3, 12);
          return (0, v.jsxs)(v.Fragment, {
            children: [
              (0, v.jsx)(Q, { x: 88, depth: e, spread: 10 }),
              (0, v.jsx)(Q, { x: 192, depth: e, spread: 10 }),
              (0, v.jsx)(Q, { x: 296, depth: e, spread: 10 }),
            ],
          });
        }
        if (e === 3) {
          let e = Math.min(t - 3, 14),
            r = Math.min(t - 3, 22),
            i = n === `primary` ? [144, 192, 240] : [104, 280],
            a = n === `primary` ? [88, 296] : [56, 232];
          return (0, v.jsxs)(v.Fragment, {
            children: [
              i.map((t) =>
                (0, v.jsx)(Q, { x: t, depth: e, spread: 10 }, `shrub-${t}`),
              ),
              a.map((e) =>
                (0, v.jsx)(Q, { x: e, depth: r, spread: 18 }, `tree-${e}`),
              ),
            ],
          });
        }
        let r = Math.min(t - 3, 33);
        return (0, v.jsx)(v.Fragment, {
          children: (n === `primary`
            ? [88, 192, 296]
            : [56, 144, 232, 328]
          ).map((e) => (0, v.jsx)(Q, { x: e, depth: r, spread: 20 }, e)),
        });
      }),
      (ge = ({ successionType: e, stageIndex: t, soilDepth: n }) => {
        let r = e === `primary`,
          i = r && t <= 1 ? N : M,
          a = r && t === 1,
          o = !r && t === 1,
          s = t >= 2,
          c = t >= 3,
          l = t >= 4,
          u = !r && t <= 2;
        return (0, v.jsxs)(v.Fragment, {
          children: [
            (0, v.jsx)(`circle`, {
              cx: 328,
              cy: 80,
              r: 16,
              fill: ce,
              opacity: 0.9,
            }),
            (0, v.jsx)(`path`, {
              d: `M24 136 Q72 104 120 136 Q176 96 232 136 Q296 104 360 136 L360 152 L24 152 Z`,
              fill: i,
            }),
            (0, v.jsx)(`rect`, {
              x: b,
              y: T + n,
              width: C,
              height: 48 - n,
              fill: I,
            }),
            (0, v.jsx)(m, {
              from: { x: b, y: T + n },
              to: { x, y: T + n },
              color: oe,
              strokeWidth: 1,
              opacity: 0.45,
            }),
            n > 0
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(`rect`, {
                      x: b,
                      y: T,
                      width: C,
                      height: n,
                      fill: P,
                    }),
                    (0, v.jsx)(`rect`, {
                      x: b,
                      y: T,
                      width: C,
                      height: Math.min(5, n),
                      fill: F,
                    }),
                  ],
                })
              : null,
            (0, v.jsx)(m, {
              from: { x: b, y: T },
              to: { x, y: T },
              color: A,
              strokeWidth: 1.2,
            }),
            (0, v.jsx)(he, { stageIndex: t, soilDepth: n, successionType: e }),
            r && t <= 1
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(Z, { x: 80, scale: 1.25 }),
                    (0, v.jsx)(Z, { x: 192, scale: 0.9 }),
                    (0, v.jsx)(Z, { x: 304, scale: 1.15 }),
                  ],
                })
              : null,
            a
              ? (0, v.jsxs)(`g`, {
                  fill: R,
                  children: [
                    (0, v.jsx)(`circle`, { cx: 72, cy: 140, r: 4 }),
                    (0, v.jsx)(`circle`, { cx: 80, cy: 136, r: 4 }),
                    (0, v.jsx)(`circle`, { cx: 184, cy: 144, r: 4 }),
                    (0, v.jsx)(`circle`, { cx: 296, cy: 140, r: 4 }),
                    (0, v.jsx)(`circle`, { cx: 304, cy: 144, r: 4 }),
                  ],
                })
              : null,
            u
              ? (0, v.jsxs)(`g`, {
                  children: [
                    (0, v.jsx)(m, {
                      from: { x: 64, y: T },
                      to: { x: 64, y: 120 },
                      color: B,
                      strokeWidth: 10,
                    }),
                    (0, v.jsx)(`ellipse`, {
                      cx: 64,
                      cy: 120,
                      rx: 5,
                      ry: 2,
                      fill: se,
                    }),
                    (0, v.jsx)(m, {
                      from: { x: 320, y: T },
                      to: { x: 312, y: 128 },
                      color: B,
                      strokeWidth: 4,
                    }),
                    (0, v.jsx)(m, {
                      from: { x: 320, y: T },
                      to: { x: 328, y: 136 },
                      color: B,
                      strokeWidth: 3,
                    }),
                  ],
                })
              : null,
            o
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(J, { x: 112, height: 16 }),
                    (0, v.jsx)(J, { x: 192, height: 24 }),
                    (0, v.jsx)(J, { x: 272, height: 16 }),
                    (0, v.jsx)(q, { x: 336, scale: 0.65 }),
                  ],
                })
              : null,
            s
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(q, { x: 40, scale: 0.7 }),
                    (0, v.jsx)(q, { x: 88, scale: 0.9 }),
                    (0, v.jsx)(q, { x: 136, scale: 0.7 }),
                    (0, v.jsx)(q, { x: 192, scale: 0.9 }),
                    (0, v.jsx)(q, { x: 248, scale: 0.7 }),
                    (0, v.jsx)(q, { x: 296, scale: 0.9 }),
                    (0, v.jsx)(q, { x: 344, scale: 0.7 }),
                  ],
                })
              : null,
            c && !l
              ? r
                ? (0, v.jsxs)(v.Fragment, {
                    children: [
                      (0, v.jsx)(Y, { x: 144, scale: 0.8 }),
                      (0, v.jsx)(Y, { x: 192, scale: 1 }),
                      (0, v.jsx)(Y, { x: 240, scale: 0.8 }),
                      (0, v.jsx)(X, { x: 88, height: 48, crown: 12, color: R }),
                      (0, v.jsx)(X, {
                        x: 296,
                        height: 56,
                        crown: 16,
                        color: L,
                      }),
                    ],
                  })
                : (0, v.jsxs)(v.Fragment, {
                    children: [
                      (0, v.jsx)(Y, { x: 104, scale: 0.8 }),
                      (0, v.jsx)(Y, { x: 280, scale: 0.8 }),
                      (0, v.jsx)(X, { x: 56, height: 48, crown: 12, color: R }),
                      (0, v.jsx)(X, {
                        x: 232,
                        height: 56,
                        crown: 16,
                        color: L,
                      }),
                    ],
                  })
              : null,
            l
              ? r
                ? (0, v.jsxs)(v.Fragment, {
                    children: [
                      (0, v.jsx)(Y, { x: 144, scale: 0.65 }),
                      (0, v.jsx)(Y, { x: 240, scale: 0.65 }),
                      (0, v.jsx)(X, { x: 88, height: 72, crown: 20, color: R }),
                      (0, v.jsx)(X, {
                        x: 192,
                        height: 72,
                        crown: 24,
                        color: z,
                      }),
                      (0, v.jsx)(X, {
                        x: 296,
                        height: 72,
                        crown: 20,
                        color: L,
                      }),
                    ],
                  })
                : (0, v.jsxs)(v.Fragment, {
                    children: [
                      (0, v.jsx)(Y, { x: 104, scale: 0.55 }),
                      (0, v.jsx)(Y, { x: 280, scale: 0.55 }),
                      (0, v.jsx)(X, { x: 56, height: 58, crown: 15, color: R }),
                      (0, v.jsx)(X, {
                        x: 144,
                        height: 68,
                        crown: 17,
                        color: L,
                      }),
                      (0, v.jsx)(X, {
                        x: 232,
                        height: 62,
                        crown: 16,
                        color: z,
                      }),
                      (0, v.jsx)(X, {
                        x: 328,
                        height: 68,
                        crown: 17,
                        color: L,
                      }),
                    ],
                  })
              : null,
          ],
        });
      }),
      ($ = ({ centerX: e, label: t, value: n, color: r }) =>
        (0, v.jsxs)(`g`, {
          children: [
            (0, v.jsx)(H, {
              x: e - 52,
              y: 272,
              width: 104,
              height: 32,
              text: t,
              emphasized: !0,
            }),
            Array.from({ length: 4 }, (t, i) =>
              (0, v.jsx)(
                `rect`,
                {
                  x: e - 44 + i * 24,
                  y: 308,
                  width: 16,
                  height: 8,
                  rx: 4,
                  fill: i < n ? r : A,
                  fillOpacity: i < n ? 1 : 0.35,
                },
                i,
              ),
            ),
          ],
        })),
      (_e = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = h(e),
          o = r.formatMessage({
            id: `learningBlock.ecologicalSuccession.control.path`,
            defaultMessage: `Type`,
          }),
          s = r.formatMessage({
            id: `learningBlock.ecologicalSuccession.control.stage`,
            defaultMessage: `Stage`,
          }),
          c = V.map((e, t) => ({
            value: t + _.min,
            label: r.formatNumber(t + 1),
            ariaLabel: r.formatMessage(
              {
                id: `learningBlock.ecologicalSuccession.stageControlAriaLabel`,
                defaultMessage: `Stage {number, number}: {stage}`,
              },
              { number: t + 1, stage: G(r, e) },
            ),
          })),
          u = G(r, i.stage.key),
          d = U(r, i.values.successionType);
        return (0, v.jsx)(l, {
          children: (0, v.jsxs)(`div`, {
            className: `mt-auto grid min-h-fit min-w-0 shrink grow-0 gap-y-3`,
            children: [
              (0, v.jsxs)(`div`, {
                className: `grid min-w-0 gap-y-1`,
                children: [
                  (0, v.jsx)(`div`, {
                    "data-ecological-succession-control-label": !0,
                    children: o,
                  }),
                  (0, v.jsx)(f, {
                    min: 0,
                    max: 1,
                    step: 1,
                    value: i.values.successionType === `primary` ? 0 : 1,
                    options: [
                      { value: 0, label: W(r, `primary`) },
                      { value: 1, label: W(r, `secondary`) },
                    ],
                    ariaLabel: o,
                    ariaValueText: d,
                    onChange: (e) =>
                      t(
                        (t) =>
                          g({
                            ...t,
                            successionType: e >= 0.5 ? `secondary` : `primary`,
                          }),
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  }),
                ],
              }),
              (0, v.jsxs)(`div`, {
                className: `grid min-w-0 gap-y-1`,
                children: [
                  (0, v.jsx)(`div`, {
                    "data-ecological-succession-control-label": !0,
                    children: s,
                  }),
                  (0, v.jsx)(f, {
                    min: _.min,
                    max: _.max,
                    step: 1,
                    value: i.values.stageIndex,
                    options: c,
                    sliderStyle: `stepped`,
                    ariaLabel: s,
                    ariaValueText: u,
                    onChange: (e) =>
                      t(
                        (t) => g({ ...t, stageIndex: e }),
                        a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      ),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (ve = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, ne.useId)().replace(/:/g, ``),
          a = h(e),
          o = t === `thumbnail`,
          s = U(r, a.values.successionType),
          c = de(r, a.values.successionType, a.stage.key),
          l = fe(r, a.values.successionType, a.values.stageIndex),
          u = r.formatMessage({
            id: `learningBlock.ecologicalSuccession.metric.soil`,
            defaultMessage: `Soil depth`,
          }),
          d = r.formatMessage({
            id: `learningBlock.ecologicalSuccession.metric.biomass`,
            defaultMessage: `Biomass`,
          }),
          f = r.formatMessage({
            id: `learningBlock.ecologicalSuccession.metric.structure`,
            defaultMessage: `Layers`,
          }),
          p = D + (a.values.stageIndex - _.min) * O,
          ee = D + O * (te - 1),
          g = r.formatMessage(
            {
              id: `learningBlock.ecologicalSuccession.visualizationAriaLabel`,
              defaultMessage: `{path}, illustrative stage {stageNumber} of {stageCount}: {stageLabel}. Time: {timeLabel}. Scene: {organisms}. Relative soil depth: {soilLevel}; biomass: {biomassLevel}; community structure: {structureLevel}.`,
            },
            {
              path: s,
              stageNumber: a.values.stageIndex - _.min + 1,
              stageCount: te,
              stageLabel: G(r, a.stage.key),
              timeLabel: l,
              organisms: c,
              soilLevel: K(r, a.stage.soil),
              biomassLevel: K(r, a.stage.biomass),
              structureLevel: K(r, a.stage.structure),
            },
          );
        return (0, v.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${o ? `` : `learning-block-wide-safe-spacing px-6 pt-6 pb-6`}`,
          children: (0, v.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: o ? `0 32 ${y} 224` : `0 0 ${y} ${re}`,
            role: `img`,
            "aria-label": g,
            className: `h-full w-full max-w-[520px]`,
            "data-succession-type": a.values.successionType,
            "data-succession-stage": a.stage.key,
            children: [
              (0, v.jsx)(`defs`, {
                children: (0, v.jsx)(`clipPath`, {
                  id: `${i}-scene`,
                  children: (0, v.jsx)(`rect`, {
                    x: b,
                    y: S,
                    width: C,
                    height: w,
                  }),
                }),
              }),
              (0, v.jsx)(`rect`, { x: b, y: S, width: C, height: w, fill: ae }),
              (0, v.jsx)(`g`, {
                clipPath: `url(#${i}-scene)`,
                children: (0, v.jsx)(ge, {
                  successionType: a.values.successionType,
                  stageIndex: a.values.stageIndex,
                  soilDepth: a.stage.soilDepth,
                }),
              }),
              o
                ? null
                : (0, v.jsxs)(v.Fragment, {
                    children: [
                      (0, v.jsx)(H, {
                        x: 24,
                        y: 4,
                        width: 152,
                        height: 48,
                        text: c,
                        emphasized: !0,
                      }),
                      (0, v.jsx)(H, {
                        x: 200,
                        y: 4,
                        width: 112,
                        height: 48,
                        text: l,
                      }),
                    ],
                  }),
              (0, v.jsx)(m, {
                from: { x: p, y: E },
                to: { x: ee, y: E },
                color: A,
                strokeWidth: 2,
              }),
              (0, v.jsx)(m, {
                from: { x: D, y: E },
                to: { x: p, y: E },
                color: j,
                strokeWidth: 2,
              }),
              V.map((e, t) => {
                let n = D + t * O,
                  i = t + _.min,
                  s = i === a.values.stageIndex,
                  c = i < a.values.stageIndex;
                return (0, v.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, v.jsx)(`circle`, {
                        cx: n,
                        cy: E,
                        r: s ? 8 : 4,
                        fill: s || c ? j : A,
                        fillOpacity: s || c ? 1 : 0.55,
                      }),
                      s
                        ? (0, v.jsx)(`circle`, { cx: n, cy: E, r: 4, fill: ie })
                        : null,
                      o
                        ? null
                        : (0, v.jsx)(H, {
                            x: n - 34,
                            y: 236,
                            width: 68,
                            height: 32,
                            text: G(r, e),
                            emphasized: s,
                          }),
                    ],
                  },
                  e,
                );
              }),
              o
                ? null
                : (0, v.jsxs)(v.Fragment, {
                    children: [
                      (0, v.jsx)($, {
                        centerX: k[0],
                        label: u,
                        value: a.stage.soil,
                        color: F,
                      }),
                      (0, v.jsx)($, {
                        centerX: k[1],
                        label: d,
                        value: a.stage.biomass,
                        color: L,
                      }),
                      (0, v.jsx)($, {
                        centerX: k[2],
                        label: f,
                        value: a.stage.structure,
                        color: j,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
ye();
export {
  me as EcologicalSuccessionCaption,
  _e as EcologicalSuccessionControls,
  ve as EcologicalSuccessionVisualization,
};
//# sourceMappingURL=visualization-54a84e83c179.js.map
