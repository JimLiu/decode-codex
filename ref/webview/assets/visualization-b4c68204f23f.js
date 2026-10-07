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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
import { n as _, t as v } from "./svg-arrow-110061980a04.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      (y = i()),
      (b = 12),
      (x = [12, 6, 0]),
      (S = [
        { x: 192, y: 82 },
        { x: 193, y: 207 },
        { x: 294, y: 96 },
        { x: 412, y: 79 },
        { x: 306, y: 202 },
        { x: 427, y: 198 },
      ]),
      (C = [
        { x: 78, y: 72 },
        { x: 194, y: 72 },
        { x: 314, y: 72 },
        { x: 440, y: 72 },
        { x: 78, y: 142 },
        { x: 194, y: 142 },
        { x: 314, y: 142 },
        { x: 440, y: 142 },
        { x: 78, y: 212 },
        { x: 194, y: 212 },
        { x: 314, y: 212 },
        { x: 440, y: 212 },
      ]),
      (w = [
        { x: 59, y: 66, angle: 0.5 },
        { x: 146, y: 58, angle: 2.4 },
        { x: 230, y: 56, angle: 4.1 },
        { x: 324, y: 61, angle: 0.2 },
        { x: 410, y: 55, angle: 2.1 },
        { x: 487, y: 68, angle: 4.7 },
        { x: 213, y: 139, angle: 1.2 },
        { x: 320, y: 137, angle: 3.8 },
        { x: 436, y: 141, angle: 5.2 },
        { x: 191, y: 229, angle: 2.7 },
        { x: 316, y: 228, angle: 0.8 },
        { x: 463, y: 228, angle: 3.3 },
      ]),
      (T = [
        { x: 205, y: 67 },
        { x: 205, y: 156 },
        { x: 350, y: 65 },
        { x: 528, y: 64 },
        { x: 356, y: 157 },
        { x: 536, y: 157 },
      ]),
      (E = [
        { x: 72, y: 69 },
        { x: 177, y: 69 },
        { x: 283, y: 69 },
        { x: 389, y: 69 },
        { x: 495, y: 69 },
        { x: 601, y: 69 },
        { x: 72, y: 157 },
        { x: 177, y: 157 },
        { x: 283, y: 157 },
        { x: 389, y: 157 },
        { x: 495, y: 157 },
        { x: 601, y: 157 },
      ]),
      (D = [
        { x: 63, y: 48, angle: 0.5 },
        { x: 154, y: 46, angle: 2.4 },
        { x: 258, y: 48, angle: 4.1 },
        { x: 366, y: 49, angle: 0.2 },
        { x: 476, y: 47, angle: 2.1 },
        { x: 607, y: 48, angle: 4.7 },
        { x: 214, y: 111, angle: 1.2 },
        { x: 372, y: 109, angle: 3.8 },
        { x: 546, y: 110, angle: 5.2 },
        { x: 204, y: 179, angle: 2.7 },
        { x: 399, y: 177, angle: 0.8 },
        { x: 602, y: 177, angle: 3.3 },
      ]),
      (O = (e) => ({
        solute: e.solute === `sugar` ? `sugar` : `salt`,
        stage: Number.isFinite(e.stage)
          ? Math.min(2, Math.max(0, Math.round(e.stage)))
          : 0,
      })),
      (k = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.dissolution.stage.dissolving`,
              defaultMessage: `Dissolving`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.dissolution.stage.dissolved`,
              defaultMessage: `Dissolved`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.dissolution.stage.solid`,
              defaultMessage: `Solid`,
            });
        }
      }),
      (A = (e, t, n) =>
        n === 0
          ? t === `salt`
            ? e.formatMessage({
                id: `learningBlock.dissolution.summary.salt.solid`,
                defaultMessage: `Salt ions are packed together in a crystal beside water.`,
              })
            : e.formatMessage({
                id: `learningBlock.dissolution.summary.sugar.solid`,
                defaultMessage: `Sugar molecules stay intact in a crystal beside water.`,
              })
          : n === 1
            ? t === `salt`
              ? e.formatMessage({
                  id: `learningBlock.dissolution.summary.salt.dissolving`,
                  defaultMessage: `Water pulls ions from the crystal surface and surrounds them.`,
                })
              : e.formatMessage({
                  id: `learningBlock.dissolution.summary.sugar.dissolving`,
                  defaultMessage: `Polar water attracts intact sugar molecules through hydrogen bonding as they leave the crystal.`,
                })
            : t === `salt`
              ? e.formatMessage({
                  id: `learningBlock.dissolution.summary.salt.dissolved`,
                  defaultMessage: `Hydrated ions spread evenly; the salt has not vanished.`,
                })
              : e.formatMessage({
                  id: `learningBlock.dissolution.summary.sugar.dissolved`,
                  defaultMessage: `Hydrogen-bonded intact sugar molecules spread evenly; none vanish.`,
                })),
      (j = ({ x: e, y: t, angle: n, scale: r = 1 }) => {
        let i = 8 * r,
          a = 4.2 * r,
          o = 8.5 * r,
          s = 6 * r,
          c = Math.cos(n),
          l = Math.sin(n),
          u = -l,
          d = c;
        return (0, y.jsxs)(`g`, {
          children: [
            (0, y.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: i,
              fill: `var(--learning-block-color-secondary)`,
            }),
            (0, y.jsx)(`circle`, {
              cx: e + c * o + u * s,
              cy: t + l * o + d * s,
              r: a,
              fill: `var(--learning-block-color-companion)`,
            }),
            (0, y.jsx)(`circle`, {
              cx: e + c * o - u * s,
              cy: t + l * o - d * s,
              r: a,
              fill: `var(--learning-block-color-companion)`,
            }),
          ],
        });
      }),
      (M = ({ x: e, y: t, hydration: n, scale: r = 1 }) =>
        (0, y.jsx)(`g`, {
          children: [0, 1, 2, 3].map((i) => {
            let a = (i * Math.PI) / 2 + Math.PI / 4,
              o = n === `positive` || (n === `molecular` && i % 2 == 0),
              s = (o ? 22 : 29) * r,
              c = o ? a : a + Math.PI;
            return (0, y.jsxs)(
              `g`,
              {
                children: [
                  n === `molecular`
                    ? (0, y.jsx)(g, {
                        points: [
                          {
                            x: e + Math.cos(a) * 10 * r,
                            y: t + Math.sin(a) * 10 * r,
                          },
                          {
                            x: e + Math.cos(a) * 18 * r,
                            y: t + Math.sin(a) * 18 * r,
                          },
                        ],
                        variant: `guideDashed`,
                        color: `var(--learning-block-accent)`,
                        strokeWidth: 1.4 * r,
                        opacity: 0.9,
                      })
                    : null,
                  (0, y.jsx)(j, {
                    x: e + Math.cos(a) * s,
                    y: t + Math.sin(a) * s,
                    angle: c,
                    scale: r,
                  }),
                ],
              },
              i,
            );
          }),
        })),
      (N = ({ x: e, y: t, positive: n, scale: r = 1 }) =>
        (0, y.jsxs)(`g`, {
          children: [
            (0, y.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: (n ? 12 : 15) * r,
              fill: n
                ? `var(--learning-block-accent)`
                : `var(--learning-block-color-primary)`,
            }),
            (0, y.jsx)(`path`, {
              d: `M ${e - 5 * r} ${t} H ${e + 5 * r}${n ? ` M ${e} ${t - 5 * r} V ${t + 5 * r}` : ``}`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 2.2 * r,
              strokeLinecap: `round`,
            }),
          ],
        })),
      (P = ({ x: e, y: t, scale: n = 1 }) =>
        (0, y.jsxs)(`g`, {
          children: [
            (0, y.jsx)(`path`, {
              d: `M ${e - 13 * n} ${t} L ${e - 6.5 * n} ${t - 10 * n} H ${e + 6.5 * n} L ${e + 13 * n} ${t} L ${e + 6.5 * n} ${t + 10 * n} H ${e - 6.5 * n} Z`,
              fill: `var(--learning-block-color-primary)`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 1.5 * n,
            }),
            (0, y.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: 2.5 * n,
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
            }),
            (0, y.jsx)(`circle`, {
              cx: e - 7 * n,
              cy: t - 4 * n,
              r: 3.7 * n,
              fill: `var(--learning-block-color-secondary)`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 0.8 * n,
            }),
            (0, y.jsx)(`circle`, {
              cx: e + 7 * n,
              cy: t + 4 * n,
              r: 3.7 * n,
              fill: `var(--learning-block-color-companion)`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 0.8 * n,
            }),
            n >= 0.9
              ? (0, y.jsxs)(y.Fragment, {
                  children: [
                    (0, y.jsx)(`path`, {
                      d: `M ${e - 9 * n} ${t - 4 * n} H ${e - 5 * n}`,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: 0.9 * n,
                      strokeLinecap: `round`,
                    }),
                    (0, y.jsx)(`path`, {
                      d: `M ${e + 5 * n} ${t + 4 * n} H ${e + 9 * n} M ${e + 7 * n} ${t + 2 * n} V ${t + 6 * n}`,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: 0.9 * n,
                      strokeLinecap: `round`,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (F = ({ x: e, y: t, solute: n, positive: r, scale: i = 1 }) =>
        n === `salt`
          ? (0, y.jsx)(N, { x: e, y: t, positive: r, scale: i })
          : (0, y.jsx)(P, { x: e, y: t, scale: i })),
      (I = ({ solute: e, stage: n }) =>
        (0, y.jsxs)(`div`, {
          className: `text-token-text-secondary flex min-h-6 flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-semibold`,
          children: [
            (0, y.jsx)(`span`, {
              children:
                n === 0
                  ? e === `salt`
                    ? (0, y.jsx)(t, {
                        id: `learningBlock.dissolution.legend.saltCrystal`,
                        defaultMessage: `Salt crystal`,
                      })
                    : (0, y.jsx)(t, {
                        id: `learningBlock.dissolution.legend.sugarCrystal`,
                        defaultMessage: `Sugar crystal`,
                      })
                  : n === 1
                    ? e === `salt`
                      ? (0, y.jsx)(t, {
                          id: `learningBlock.dissolution.legend.saltDissolving`,
                          defaultMessage: `Crystal · ions`,
                        })
                      : (0, y.jsx)(t, {
                          id: `learningBlock.dissolution.legend.sugarDissolving`,
                          defaultMessage: `Crystal · polar sugar`,
                        })
                    : e === `salt`
                      ? (0, y.jsx)(t, {
                          id: `learningBlock.dissolution.legend.saltDissolved`,
                          defaultMessage: `Hydrated ions`,
                        })
                      : (0, y.jsx)(t, {
                          id: `learningBlock.dissolution.legend.sugarDissolved`,
                          defaultMessage: `Intact polar sugar`,
                        }),
            }),
            (0, y.jsxs)(`span`, {
              className: `inline-flex items-center gap-1`,
              children: [
                (0, y.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `inline-block h-3 w-3 rounded-full`,
                  style: {
                    backgroundColor: `var(--learning-block-color-secondary)`,
                  },
                }),
                (0, y.jsx)(t, {
                  id: `learningBlock.dissolution.legend.oxygenEnd`,
                  defaultMessage: `O end (δ−)`,
                }),
              ],
            }),
            (0, y.jsxs)(`span`, {
              className: `inline-flex items-center gap-1`,
              children: [
                (0, y.jsxs)(`span`, {
                  "aria-hidden": !0,
                  className: `inline-flex gap-0.5`,
                  children: [
                    (0, y.jsx)(`span`, {
                      className: `inline-block h-1.5 w-1.5 rounded-full`,
                      style: {
                        backgroundColor: `var(--learning-block-color-companion)`,
                      },
                    }),
                    (0, y.jsx)(`span`, {
                      className: `inline-block h-1.5 w-1.5 rounded-full`,
                      style: {
                        backgroundColor: `var(--learning-block-color-companion)`,
                      },
                    }),
                  ],
                }),
                (0, y.jsx)(t, {
                  id: `learningBlock.dissolution.legend.hydrogenEnds`,
                  defaultMessage: `H ends (δ+)`,
                }),
              ],
            }),
            e === `sugar` && n > 0
              ? (0, y.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1`,
                  children: [
                    (0, y.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `inline-block w-4 border-t-2 border-dashed border-current`,
                      style: { color: `var(--learning-block-accent)` },
                    }),
                    (0, y.jsx)(t, {
                      id: `learningBlock.dissolution.legend.hydrogenBond`,
                      defaultMessage: `Hydrogen bond`,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (L = ({ solute: e, stage: t }) => {
        let n = t === 0 ? 6 : t === 1 ? 4 : 0,
          r =
            t === 1
              ? [
                  { x: 86, y: 38 },
                  { x: 104, y: 77 },
                ]
              : t === 2
                ? [
                    { x: 40, y: 37 },
                    { x: 102, y: 36 },
                    { x: 60, y: 79 },
                    { x: 116, y: 77 },
                  ]
                : [];
        return (0, y.jsxs)(`svg`, {
          viewBox: `0 0 152 108`,
          className: `block h-full w-full`,
          "aria-hidden": `true`,
          children: [
            (0, y.jsx)(`path`, {
              d: `M 9 14 V 93 Q 9 101 17 101 H 135 Q 143 101 143 93 V 14`,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeWidth: 2.5,
            }),
            (0, y.jsx)(`path`, {
              d: `M 11 20 Q 28 16 44 20 T 77 20 T 110 20 T 141 20`,
              fill: `none`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: 2.5,
            }),
            t === 0
              ? (0, y.jsxs)(y.Fragment, {
                  children: [
                    (0, y.jsx)(j, { x: 103, y: 41, angle: 1.1, scale: 0.9 }),
                    (0, y.jsx)(j, { x: 120, y: 83, angle: 3.5, scale: 0.9 }),
                    (0, y.jsx)(j, { x: 85, y: 78, angle: 5.2, scale: 0.9 }),
                  ],
                })
              : null,
            Array.from({ length: n }, (t, n) => {
              let r = 31 + (n % 2) * 20,
                i = 39 + Math.floor(n / 2) * 20,
                a = (Math.floor(n / 2) + (n % 2)) % 2 == 0;
              return (0, y.jsx)(
                F,
                { x: r, y: i, solute: e, positive: a, scale: 0.7 },
                n,
              );
            }),
            r.map((t, n) => {
              let r = n % 2 == 0;
              return (0, y.jsxs)(
                `g`,
                {
                  children: [
                    (0, y.jsx)(M, {
                      x: t.x,
                      y: t.y,
                      hydration:
                        e === `sugar`
                          ? `molecular`
                          : r
                            ? `positive`
                            : `negative`,
                      scale: 0.47,
                    }),
                    (0, y.jsx)(F, {
                      x: t.x,
                      y: t.y,
                      solute: e,
                      positive: r,
                      scale: 0.65,
                    }),
                  ],
                },
                n,
              );
            }),
          ],
        });
      }),
      (R = ({ solute: e, stage: t, crystalCount: n }) => {
        let r = t === 1 ? T : t === 2 ? E : [];
        return (0, y.jsxs)(`svg`, {
          viewBox: `0 0 680 208`,
          className: `h-auto w-full`,
          "data-dissolution-wide": !0,
          "aria-hidden": `true`,
          children: [
            (0, y.jsx)(`path`, {
              d: `M 22 12 V 191 Q 22 201 32 201 H 648 Q 658 201 658 191 V 12`,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeWidth: 2.5,
            }),
            (0, y.jsx)(`path`, {
              d: `M 24 23 Q 54 17 83 23 T 142 23 T 201 23 T 260 23 T 319 23 T 378 23 T 437 23 T 496 23 T 555 23 T 614 23 T 656 23`,
              fill: `none`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: 2.5,
            }),
            t === 0 ? D.map((e, t) => (0, y.jsx)(j, { ...e }, t)) : null,
            t === 1
              ? (0, y.jsxs)(y.Fragment, {
                  children: [
                    (0, y.jsx)(j, { x: 132, y: 83, angle: 2.7 }),
                    (0, y.jsx)(j, { x: 139, y: 116, angle: Math.PI }),
                    (0, y.jsx)(j, { x: 135, y: 150, angle: 3.45 }),
                    (0, y.jsx)(j, { x: 77, y: 62, angle: 1.35 }),
                    (0, y.jsx)(j, { x: 625, y: 110, angle: 4.8 }),
                    (0, y.jsx)(v, {
                      anchor: { x: 150, y: 94 },
                      toward: { x: 186, y: 72 },
                      size: 1,
                      strokeWidth: 2.4,
                      color: `var(--learning-block-accent)`,
                    }),
                    (0, y.jsx)(v, {
                      anchor: { x: 151, y: 140 },
                      toward: { x: 187, y: 158 },
                      size: 1,
                      strokeWidth: 2.4,
                      color: `var(--learning-block-accent)`,
                    }),
                  ],
                })
              : null,
            Array.from({ length: n }, (n, r) => {
              let i = t === 0 ? 3 : 2,
                a = 65 + (r % i) * 29,
                o = (t === 0 ? 97 : 91) + Math.floor(r / i) * 29,
                s = (Math.floor(r / i) + (r % i)) % 2 == 0;
              return (0, y.jsx)(F, { x: a, y: o, solute: e, positive: s }, r);
            }),
            r.map((t, r) => {
              let i = (n + r) % 2 == 0;
              return (0, y.jsxs)(
                `g`,
                {
                  children: [
                    (0, y.jsx)(M, {
                      x: t.x,
                      y: t.y,
                      hydration:
                        e === `sugar`
                          ? `molecular`
                          : i
                            ? `positive`
                            : `negative`,
                    }),
                    (0, y.jsx)(F, { x: t.x, y: t.y, solute: e, positive: i }),
                  ],
                },
                r,
              );
            }),
          ],
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { solute: i, stage: a } = O(e),
          o = x[a] ?? b,
          s = a === 1 ? S : a === 2 ? C : [],
          c = t === `thumbnail`,
          l = n.formatMessage(
            {
              id: `learningBlock.dissolution.visualizationAriaLabel`,
              defaultMessage: `{solute} dissolution, {stage}. {summary}`,
            },
            {
              solute:
                i === `salt`
                  ? n.formatMessage({
                      id: `learningBlock.dissolution.solute.salt`,
                      defaultMessage: `Salt`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.dissolution.solute.sugar`,
                      defaultMessage: `Sugar`,
                    }),
              stage: k(n, a),
              summary: A(n, i, a),
            },
          );
        return c
          ? (0, y.jsx)(`div`, {
              className: `h-full w-full p-1`,
              role: `img`,
              "aria-label": l,
              children: (0, y.jsx)(L, { solute: i, stage: a }),
            })
          : (0, y.jsx)(`div`, {
              className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-6`,
              "data-learning-block-wide-width": `44rem`,
              "data-dissolution-visualization": !0,
              role: `img`,
              "aria-label": l,
              children: (0, y.jsxs)(`div`, {
                className: `w-full max-w-[520px]`,
                children: [
                  (0, y.jsxs)(`svg`, {
                    viewBox: `0 0 520 258`,
                    className: `block h-auto w-full`,
                    "data-dissolution-narrow": !0,
                    "aria-hidden": `true`,
                    children: [
                      (0, y.jsx)(`path`, {
                        d: `M 22 18 V 237 Q 22 249 34 249 H 486 Q 498 249 498 237 V 18`,
                        fill: `none`,
                        stroke: `var(--border-heavy)`,
                        strokeWidth: 2.5,
                      }),
                      (0, y.jsx)(`path`, {
                        d: `M 24 30 Q 54 24 83 30 T 142 30 T 201 30 T 260 30 T 319 30 T 378 30 T 437 30 T 496 30`,
                        fill: `none`,
                        stroke: `var(--learning-block-color-secondary)`,
                        strokeWidth: 2.5,
                      }),
                      a === 0
                        ? w.map((e, t) => (0, y.jsx)(j, { ...e }, t))
                        : null,
                      a === 1
                        ? (0, y.jsxs)(y.Fragment, {
                            children: [
                              (0, y.jsx)(j, { x: 130, y: 105, angle: 2.7 }),
                              (0, y.jsx)(j, { x: 135, y: 143, angle: Math.PI }),
                              (0, y.jsx)(j, { x: 132, y: 182, angle: 3.45 }),
                              (0, y.jsx)(j, { x: 77, y: 83, angle: 1.35 }),
                              (0, y.jsx)(j, { x: 455, y: 138, angle: 4.8 }),
                              (0, y.jsx)(v, {
                                anchor: { x: 146, y: 122 },
                                toward: { x: 175, y: 97 },
                                size: 1,
                                strokeWidth: 2.4,
                                color: `var(--learning-block-accent)`,
                              }),
                              (0, y.jsx)(v, {
                                anchor: { x: 148, y: 174 },
                                toward: { x: 177, y: 197 },
                                size: 1,
                                strokeWidth: 2.4,
                                color: `var(--learning-block-accent)`,
                              }),
                            ],
                          })
                        : null,
                      Array.from({ length: o }, (e, t) => {
                        let n = a === 0 ? 3 : 2,
                          r = 66 + (t % n) * 29,
                          o = (a === 0 ? 123 : 121) + Math.floor(t / n) * 29,
                          s = (Math.floor(t / n) + (t % n)) % 2 == 0;
                        return (0, y.jsx)(
                          F,
                          { x: r, y: o, solute: i, positive: s },
                          t,
                        );
                      }),
                      s.map((e, t) => {
                        let n = (o + t) % 2 == 0;
                        return (0, y.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, y.jsx)(M, {
                                x: e.x,
                                y: e.y,
                                hydration:
                                  i === `sugar`
                                    ? `molecular`
                                    : n
                                      ? `positive`
                                      : `negative`,
                              }),
                              (0, y.jsx)(F, {
                                x: e.x,
                                y: e.y,
                                solute: i,
                                positive: n,
                              }),
                            ],
                          },
                          t,
                        );
                      }),
                    ],
                  }),
                  (0, y.jsx)(R, { solute: i, stage: a, crystalCount: o }),
                  (0, y.jsx)(I, { solute: i, stage: a }),
                ],
              }),
            });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          { solute: n, stage: i } = O(e);
        return (0, y.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, y.jsx)(c, { content: k(t, i), variant: `title` }),
            (0, y.jsx)(c, { content: A(t, n, i) }),
          ],
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = O(e),
          s = i.formatMessage({
            id: `learningBlock.dissolution.solute.salt`,
            defaultMessage: `Salt`,
          }),
          c = i.formatMessage({
            id: `learningBlock.dissolution.solute.sugar`,
            defaultMessage: `Sugar`,
          }),
          u = f([
            { value: 0, label: s },
            { value: 1, label: c },
          ]);
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.dissolution.controlsDescription`,
            defaultMessage: `Move the stage slider from solid to dissolved, then compare salt and sugar.`,
          }),
          children: (0, y.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: o.stage,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.dissolution.controls.stage`,
                  defaultMessage: `Dissolution stage`,
                }),
                ariaValueText: k(i, o.stage),
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      stage: Math.min(2, Math.max(0, Math.round(e))),
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: o.solute === `salt` ? 0 : 1,
                options: u,
                variable: i.formatMessage({
                  id: `learningBlock.dissolution.controls.solute`,
                  defaultMessage: `Solute`,
                }),
                variableFormat: `text`,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, solute: e === 1 ? `sugar` : `salt` }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
H();
export { B as Caption, V as Controls, z as Visualization };
//# sourceMappingURL=visualization-b4c68204f23f.js.map
