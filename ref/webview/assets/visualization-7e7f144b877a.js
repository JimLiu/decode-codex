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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
import { n as g, t as _ } from "./type-ee3c6146db4d.js";
var v,
  y,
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
  U;
function W() {
  return (W = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      _(),
      (v = a()),
      (y = `var(--learning-block-color-secondary)`),
      (b = `var(--learning-block-accent)`),
      (x = `var(--learning-block-color-companion)`),
      (S = `var(--learning-block-accent-surface)`),
      (C = 0.58),
      (w = 0.78),
      (T = {
        lytic: t({
          id: `learningBlock.lyticVsLysogenic.pathway.lytic`,
          defaultMessage: `Lytic`,
        }),
        lysogenic: t({
          id: `learningBlock.lyticVsLysogenic.pathway.lysogenic`,
          defaultMessage: `Lysogenic`,
        }),
      }),
      (E = (e) => ({
        initial_pathway: g.parameters.initial_pathway.allowedValues.includes(
          e.initial_pathway ?? ``,
        )
          ? e.initial_pathway
          : g.parameters.initial_pathway.defaultValue,
        stage: Number.isFinite(e.stage)
          ? Math.min(4, Math.max(0, Math.round(e.stage ?? 0)))
          : 0,
      })),
      (D = ({ x: e, y: t, scale: n = 1, rotation: r = 0, opacity: i = 1 }) =>
        (0, v.jsxs)(`g`, {
          transform: `translate(${e} ${t}) rotate(${r}) scale(${n})`,
          opacity: i,
          children: [
            (0, v.jsx)(`path`, {
              d: `M 0 -12 L 9 -7 L 9 3 L 0 8 L -9 3 L -9 -7 Z`,
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              stroke: b,
              strokeWidth: `2.4`,
              strokeLinejoin: `round`,
            }),
            (0, v.jsx)(`path`, {
              d: `M 0 8 L 0 20 M -7 20 L 7 20 M 0 18 L -8 26 M 0 18 L 8 26`,
              fill: `none`,
              stroke: b,
              strokeWidth: `2.2`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        })),
      (O = ({ x: e, y: t, scale: n = 1, integrated: r = !1 }) =>
        (0, v.jsxs)(`g`, {
          transform: `translate(${e} ${t}) scale(${n})`,
          fill: `none`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          children: [
            (0, v.jsx)(`path`, {
              d: `M -27 4 C -31 -14, -18 -17, -14 -7 C -11 0, -2 -2, 1 -10 C 5 -20, 17 -14, 13 -5 C 8 4, 18 13, 25 6 C 31 0, 33 14, 22 17 C 10 20, 8 12, -3 14 C -14 17, -19 9, -27 4`,
              stroke: y,
              strokeWidth: `3.2`,
            }),
            r
              ? (0, v.jsx)(`path`, {
                  d: `M -12 -6 C -8 2, 1 0, 4 -10`,
                  stroke: b,
                  strokeWidth: `4.2`,
                })
              : null,
          ],
        })),
      (k = ({
        x: e,
        y: t,
        rx: n = 34,
        ry: r = 22,
        opacity: i = 1,
        children: a,
      }) =>
        (0, v.jsxs)(`g`, {
          opacity: i,
          children: [
            (0, v.jsx)(`ellipse`, {
              cx: e,
              cy: t,
              rx: n,
              ry: r,
              fill: S,
              stroke: x,
              strokeWidth: `2.5`,
            }),
            a,
          ],
        })),
      (A = ({ from: e, to: t, active: n }) =>
        (0, v.jsx)(h, {
          points: [e, t],
          variant: `roundedArrowAccent`,
          color: n ? b : `var(--text-secondary)`,
          opacity: n ? 0.98 : 0.64,
          strokeWidth: n ? 2.6 : 2.1,
          arrowHeadLength: 6,
          arrowHeadHalfWidth: 3,
        })),
      (j = ({ x: e, y: t, scale: n = 1, opacity: r = 1 }) =>
        (0, v.jsxs)(`g`, {
          transform: `translate(${e} ${t}) scale(${n})`,
          opacity: r,
          children: [
            (0, v.jsxs)(`g`, {
              fill: `none`,
              stroke: x,
              strokeWidth: `3`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              children: [
                (0, v.jsx)(`path`, {
                  d: `M -29 -4 C -28 -17, -18 -23, -7 -23 L -3 -18`,
                }),
                (0, v.jsx)(`path`, {
                  d: `M 5 -22 C 17 -23, 26 -16, 29 -7 L 23 -3`,
                }),
                (0, v.jsx)(`path`, { d: `M 29 4 C 27 16, 18 22, 7 23 L 3 18` }),
                (0, v.jsx)(`path`, {
                  d: `M -5 22 C -18 22, -27 16, -29 7 L -23 3`,
                }),
              ],
            }),
            (0, v.jsxs)(`g`, {
              fill: `none`,
              stroke: y,
              strokeWidth: `3`,
              strokeLinecap: `round`,
              children: [
                (0, v.jsx)(`path`, { d: `M -15 2 C -13 -9, -4 9, 1 -3` }),
                (0, v.jsx)(`path`, { d: `M 6 5 C 11 -8, 17 8, 21 -1` }),
              ],
            }),
            (0, v.jsx)(D, { x: -25, y: -29, scale: 0.5, rotation: -38 }),
            (0, v.jsx)(D, { x: 4, y: -36, scale: 0.5, rotation: 8 }),
            (0, v.jsx)(D, { x: 29, y: -23, scale: 0.5, rotation: 40 }),
            (0, v.jsx)(D, { x: 36, y: 8, scale: 0.5, rotation: 78 }),
            (0, v.jsx)(D, { x: 14, y: 32, scale: 0.5, rotation: 145 }),
            (0, v.jsx)(D, { x: -20, y: 30, scale: 0.5, rotation: -142 }),
          ],
        })),
      (M = ({ x: e, y: t }) =>
        (0, v.jsxs)(v.Fragment, {
          children: [
            (0, v.jsx)(k, {
              x: e,
              y: t,
              rx: 38,
              ry: 25,
              children: (0, v.jsx)(O, { x: e + 3, y: t, scale: 0.87 }),
            }),
            (0, v.jsx)(D, { x: e - 8, y: t - 47, scale: 0.88 }),
            (0, v.jsx)(`path`, {
              d: `M ${e - 8} ${t - 24} C ${e - 7} ${t - 16}, ${e - 1} ${t - 14}, ${e - 2} ${t - 9}`,
              fill: `none`,
              stroke: b,
              strokeWidth: `2.8`,
              strokeLinecap: `round`,
            }),
          ],
        })),
      (N = ({ x: e, y: t, opacity: n }) =>
        (0, v.jsxs)(k, {
          x: e,
          y: t,
          opacity: n,
          children: [
            (0, v.jsx)(O, { x: e + 6, y: t + 3, scale: 0.77 }),
            (0, v.jsx)(`circle`, {
              cx: e - 19,
              cy: t - 11,
              r: 7,
              fill: `none`,
              stroke: b,
              strokeWidth: `3`,
            }),
          ],
        })),
      (P = ({ x: e, y: t, opacity: n }) =>
        (0, v.jsxs)(k, {
          x: e,
          y: t,
          opacity: n,
          children: [
            (0, v.jsx)(O, { x: e + 6, y: t + 6, scale: 0.76 }),
            (0, v.jsx)(`circle`, {
              cx: e - 18,
              cy: t - 13,
              r: 5.7,
              fill: `none`,
              stroke: b,
              strokeWidth: `2.7`,
            }),
            (0, v.jsx)(`circle`, {
              cx: e - 2,
              cy: t - 19,
              r: 5.7,
              fill: `none`,
              stroke: b,
              strokeWidth: `2.7`,
            }),
            (0, v.jsx)(`path`, {
              d: `M ${e + 18} ${t - 15} L ${e + 27} ${t - 7} M ${e + 27} ${t - 16} L ${e + 20} ${t - 6}`,
              stroke: x,
              strokeWidth: `2.6`,
              strokeLinecap: `round`,
            }),
          ],
        })),
      (F = ({ x: e, y: t, opacity: n }) =>
        (0, v.jsxs)(k, {
          x: e,
          y: t,
          opacity: n,
          children: [
            (0, v.jsx)(O, { x: e + 1, y: t + 6, scale: 0.76 }),
            (0, v.jsx)(D, { x: e - 18, y: t - 18, scale: 0.52 }),
            (0, v.jsx)(D, { x: e + 1, y: t - 24, scale: 0.52 }),
            (0, v.jsx)(D, { x: e + 20, y: t - 18, scale: 0.52 }),
          ],
        })),
      (I = ({ x: e, y: t, opacity: n }) =>
        (0, v.jsx)(k, {
          x: e,
          y: t,
          opacity: n,
          children: (0, v.jsx)(O, {
            x: e,
            y: t - 1,
            scale: 0.82,
            integrated: !0,
          }),
        })),
      (L = ({ x: e, y: t, opacity: n }) =>
        (0, v.jsxs)(`g`, {
          opacity: n,
          children: [
            (0, v.jsx)(k, {
              x: e,
              y: t - 18,
              rx: 31,
              ry: 17,
              children: (0, v.jsx)(O, {
                x: e,
                y: t - 20,
                scale: 0.65,
                integrated: !0,
              }),
            }),
            (0, v.jsx)(k, {
              x: e,
              y: t + 19,
              rx: 31,
              ry: 17,
              children: (0, v.jsx)(O, {
                x: e,
                y: t + 17,
                scale: 0.65,
                integrated: !0,
              }),
            }),
          ],
        })),
      (R = ({ x: e, y: t, opacity: n }) =>
        (0, v.jsxs)(k, {
          x: e,
          y: t,
          opacity: n,
          children: [
            (0, v.jsx)(O, { x: e + 5, y: t + 3, scale: 0.77 }),
            (0, v.jsx)(`circle`, {
              cx: e - 18,
              cy: t - 12,
              r: 7,
              fill: `none`,
              stroke: b,
              strokeWidth: `3`,
            }),
          ],
        })),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          { initial_pathway: a, stage: o } = E(e),
          s = a === `lytic`,
          c = !s,
          l = c && o >= 3,
          u = o >= 4,
          d = (e) => (s || (l && e >= 2) ? (o >= e ? 1 : w) : C),
          f = (e) => (c ? (o >= e ? 1 : w) : C),
          p = r.formatMessage(
            {
              id: `learningBlock.lyticVsLysogenic.visualizationAria`,
              defaultMessage: `Bacteriophage life-cycle diagram with the {pathway} pathway highlighted at stage {stage}. Lytic growth keeps phage DNA separate, makes and assembles virions, then lyses the host. Lysogeny integrates a prophage that is inherited by living daughter cells; induction returns it to lytic growth.`,
            },
            { pathway: r.formatMessage(T[a]), stage: o + 1 },
          );
        return t === `thumbnail`
          ? (0, v.jsx)(`div`, {
              role: `img`,
              "aria-label": p,
              className: `text-token-text-primary h-full w-full`,
              children: (0, v.jsx)(`svg`, {
                className: `h-full w-full`,
                viewBox: `0 0 100 100`,
                preserveAspectRatio: `xMidYMid meet`,
                "aria-hidden": `true`,
                children: u
                  ? (0, v.jsx)(j, { x: 51, y: 52, scale: 1.08 })
                  : o === 0
                    ? (0, v.jsxs)(v.Fragment, {
                        children: [
                          (0, v.jsx)(k, {
                            x: 54,
                            y: 63,
                            rx: 32,
                            ry: 22,
                            children: (0, v.jsx)(O, {
                              x: 55,
                              y: 62,
                              scale: 0.86,
                            }),
                          }),
                          (0, v.jsx)(D, { x: 47, y: 24, scale: 0.84 }),
                          (0, v.jsx)(`path`, {
                            d: `M 47 46 C 47 51, 51 54, 51 57`,
                            fill: `none`,
                            stroke: b,
                            strokeWidth: `3`,
                            strokeLinecap: `round`,
                          }),
                        ],
                      })
                    : c && o === 2
                      ? (0, v.jsxs)(v.Fragment, {
                          children: [
                            (0, v.jsx)(k, {
                              x: 40,
                              y: 37,
                              rx: 28,
                              ry: 17,
                              children: (0, v.jsx)(O, {
                                x: 40,
                                y: 37,
                                scale: 0.68,
                                integrated: !0,
                              }),
                            }),
                            (0, v.jsx)(k, {
                              x: 61,
                              y: 70,
                              rx: 28,
                              ry: 17,
                              children: (0, v.jsx)(O, {
                                x: 61,
                                y: 70,
                                scale: 0.68,
                                integrated: !0,
                              }),
                            }),
                          ],
                        })
                      : (0, v.jsxs)(v.Fragment, {
                          children: [
                            (0, v.jsxs)(k, {
                              x: 51,
                              y: 56,
                              rx: 35,
                              ry: 25,
                              children: [
                                (0, v.jsx)(O, {
                                  x: 57,
                                  y: 57,
                                  scale: 0.8,
                                  integrated: c && !l,
                                }),
                                s || l
                                  ? (0, v.jsx)(`circle`, {
                                      cx: 31,
                                      cy: 45,
                                      r: 7,
                                      fill: `none`,
                                      stroke: b,
                                      strokeWidth: `3.3`,
                                    })
                                  : null,
                                s && o >= 2
                                  ? (0, v.jsx)(`circle`, {
                                      cx: 43,
                                      cy: 38,
                                      r: 5.8,
                                      fill: `none`,
                                      stroke: b,
                                      strokeWidth: `2.8`,
                                    })
                                  : null,
                              ],
                            }),
                            s && o >= 3
                              ? (0, v.jsxs)(v.Fragment, {
                                  children: [
                                    (0, v.jsx)(D, {
                                      x: 31,
                                      y: 35,
                                      scale: 0.56,
                                    }),
                                    (0, v.jsx)(D, {
                                      x: 52,
                                      y: 30,
                                      scale: 0.56,
                                    }),
                                    (0, v.jsx)(D, {
                                      x: 72,
                                      y: 38,
                                      scale: 0.56,
                                    }),
                                  ],
                                })
                              : null,
                            l
                              ? (0, v.jsx)(h, {
                                  path: `M 84 76 C 82 91, 61 94, 42 86`,
                                  endTangent: {
                                    from: { x: 57, y: 92 },
                                    to: { x: 42, y: 86 },
                                  },
                                  variant: `roundedArrowAccent`,
                                  color: b,
                                  strokeWidth: 2.8,
                                })
                              : null,
                          ],
                        }),
              }),
            })
          : (0, v.jsxs)(`div`, {
              role: `img`,
              "aria-label": p,
              "data-learning-block-wide-width": `46rem`,
              className: `text-token-text-primary mx-auto flex h-[310px] w-full max-w-[760px] flex-col px-6 pb-5 sm:h-[320px] sm:pb-5`,
              children: [
                (0, v.jsxs)(`div`, {
                  className: `grid shrink-0 grid-cols-2 gap-x-3 gap-y-1 text-xs font-semibold sm:flex sm:flex-wrap sm:items-start sm:justify-between`,
                  children: [
                    (0, v.jsx)(`span`, {
                      className: s
                        ? `text-token-text-primary`
                        : `text-token-text-secondary`,
                      children: (0, v.jsx)(n, {
                        id: `learningBlock.lyticVsLysogenic.label.lytic`,
                        defaultMessage: `Lytic cycle`,
                      }),
                    }),
                    (0, v.jsx)(`span`, {
                      className: `${c ? `text-token-text-primary` : `text-token-text-secondary`} text-right sm:hidden`,
                      children: (0, v.jsx)(n, {
                        id: `learningBlock.lyticVsLysogenic.label.lysogenic`,
                        defaultMessage: `Lysogenic cycle`,
                      }),
                    }),
                    (0, v.jsxs)(`span`, {
                      className: `text-token-text-secondary col-span-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:col-span-1 sm:justify-end`,
                      children: [
                        (0, v.jsxs)(`span`, {
                          className: `inline-flex items-center gap-1`,
                          children: [
                            (0, v.jsx)(`span`, {
                              className: `h-2 w-2 rounded-full`,
                              style: { backgroundColor: y },
                            }),
                            (0, v.jsx)(n, {
                              id: `learningBlock.lyticVsLysogenic.label.hostDna`,
                              defaultMessage: `Host DNA`,
                            }),
                          ],
                        }),
                        (0, v.jsxs)(`span`, {
                          className: `inline-flex items-center gap-1`,
                          children: [
                            (0, v.jsx)(`span`, {
                              className: `h-2 w-2 rounded-full`,
                              style: { backgroundColor: b },
                            }),
                            (0, v.jsx)(n, {
                              id: `learningBlock.lyticVsLysogenic.label.phageDna`,
                              defaultMessage: `Phage DNA`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, v.jsxs)(`svg`, {
                  className: `hidden min-h-0 w-full flex-1 sm:block`,
                  viewBox: `0 0 700 240`,
                  preserveAspectRatio: `xMidYMid meet`,
                  "aria-hidden": `true`,
                  children: [
                    (0, v.jsx)(M, { x: 52, y: 122 }),
                    (0, v.jsx)(A, {
                      from: { x: 93, y: 108 },
                      to: { x: 133, y: 76 },
                      active: s,
                    }),
                    (0, v.jsx)(A, {
                      from: { x: 93, y: 136 },
                      to: { x: 133, y: 170 },
                      active: c,
                    }),
                    (0, v.jsx)(N, { x: 178, y: 61, opacity: d(1) }),
                    (0, v.jsx)(A, {
                      from: { x: 216, y: 61 },
                      to: { x: 274, y: 61 },
                      active: s && o >= 1,
                    }),
                    (0, v.jsx)(P, { x: 310, y: 61, opacity: d(2) }),
                    (0, v.jsx)(A, {
                      from: { x: 348, y: 61 },
                      to: { x: 412, y: 61 },
                      active: (s && o >= 2) || l,
                    }),
                    (0, v.jsx)(F, { x: 448, y: 61, opacity: d(3) }),
                    (0, v.jsx)(A, {
                      from: { x: 486, y: 61 },
                      to: { x: 613, y: 61 },
                      active: (s && o >= 3) || (c && o >= 4),
                    }),
                    (0, v.jsx)(j, {
                      x: 657,
                      y: 61,
                      scale: 0.84,
                      opacity: d(4),
                    }),
                    (0, v.jsx)(I, { x: 178, y: 182, opacity: f(1) }),
                    (0, v.jsx)(A, {
                      from: { x: 216, y: 182 },
                      to: { x: 313, y: 182 },
                      active: c && o >= 1,
                    }),
                    (0, v.jsx)(L, { x: 351, y: 182, opacity: f(2) }),
                    (0, v.jsx)(A, {
                      from: { x: 389, y: 182 },
                      to: { x: 572, y: 182 },
                      active: c && o >= 2,
                    }),
                    (0, v.jsx)(R, { x: 610, y: 182, opacity: f(3) }),
                    (0, v.jsx)(h, {
                      path: `M 633 157 C 660 132, 639 111, 605 111 L 350 111 C 320 111, 308 105, 308 92`,
                      endTangent: {
                        from: { x: 307, y: 105 },
                        to: { x: 308, y: 92 },
                      },
                      variant: `roundedArrowAccent`,
                      color: l ? b : `var(--text-secondary)`,
                      dashArray: l ? void 0 : `4 4`,
                      opacity: l ? 1 : 0.66,
                      strokeWidth: l ? 3 : 2.1,
                    }),
                  ],
                }),
                (0, v.jsxs)(`svg`, {
                  className: `min-h-0 w-full flex-1 sm:hidden`,
                  viewBox: `0 0 320 310`,
                  preserveAspectRatio: `xMidYMid meet`,
                  "aria-hidden": `true`,
                  children: [
                    (0, v.jsx)(M, { x: 160, y: 52 }),
                    (0, v.jsx)(A, {
                      from: { x: 125, y: 72 },
                      to: { x: 93, y: 92 },
                      active: s,
                    }),
                    (0, v.jsx)(A, {
                      from: { x: 195, y: 72 },
                      to: { x: 227, y: 92 },
                      active: c,
                    }),
                    (0, v.jsx)(N, { x: 66, y: 111, opacity: d(1) }),
                    (0, v.jsx)(A, {
                      from: { x: 66, y: 137 },
                      to: { x: 66, y: 146 },
                      active: s && o >= 1,
                    }),
                    (0, v.jsx)(P, { x: 66, y: 169, opacity: d(2) }),
                    (0, v.jsx)(A, {
                      from: { x: 66, y: 195 },
                      to: { x: 66, y: 203 },
                      active: (s && o >= 2) || l,
                    }),
                    (0, v.jsx)(F, { x: 66, y: 225, opacity: d(3) }),
                    (0, v.jsx)(A, {
                      from: { x: 66, y: 251 },
                      to: { x: 66, y: 259 },
                      active: (s && o >= 3) || (c && o >= 4),
                    }),
                    (0, v.jsx)(j, {
                      x: 66,
                      y: 285,
                      scale: 0.68,
                      opacity: d(4),
                    }),
                    (0, v.jsx)(I, { x: 254, y: 111, opacity: f(1) }),
                    (0, v.jsx)(A, {
                      from: { x: 254, y: 137 },
                      to: { x: 254, y: 144 },
                      active: c && o >= 1,
                    }),
                    (0, v.jsx)(L, { x: 254, y: 181, opacity: f(2) }),
                    (0, v.jsx)(A, {
                      from: { x: 254, y: 220 },
                      to: { x: 254, y: 233 },
                      active: c && o >= 2,
                    }),
                    (0, v.jsx)(R, { x: 254, y: 259, opacity: f(3) }),
                    (0, v.jsx)(h, {
                      path: `M 217 260 C 154 272, 143 174, 107 169`,
                      endTangent: {
                        from: { x: 129, y: 173 },
                        to: { x: 107, y: 169 },
                      },
                      variant: `roundedArrowAccent`,
                      color: l ? b : `var(--text-secondary)`,
                      dashArray: l ? void 0 : `4 4`,
                      opacity: l ? 1 : 0.66,
                      strokeWidth: l ? 3 : 2.1,
                    }),
                  ],
                }),
                (0, v.jsxs)(`div`, {
                  className: `grid shrink-0 grid-cols-1 gap-y-0.5 text-xs font-semibold sm:grid-cols-2 sm:gap-x-4`,
                  children: [
                    (0, v.jsx)(`span`, {
                      className: `${c ? `text-token-text-primary` : `text-token-text-secondary`} hidden sm:inline`,
                      children: (0, v.jsx)(n, {
                        id: `learningBlock.lyticVsLysogenic.label.lysogenic`,
                        defaultMessage: `Lysogenic cycle`,
                      }),
                    }),
                    (0, v.jsx)(`span`, {
                      className: `text-token-text-secondary text-center sm:text-right`,
                      children: (0, v.jsx)(n, {
                        id: `learningBlock.lyticVsLysogenic.label.induction`,
                        defaultMessage: `Induction → lytic growth`,
                      }),
                    }),
                  ],
                }),
              ],
            });
      }),
      (B = [
        {
          title: t({
            id: `learningBlock.lyticVsLysogenic.stage.attachment.title`,
            defaultMessage: `Attachment + entry`,
          }),
          lytic: t({
            id: `learningBlock.lyticVsLysogenic.stage.attachment.lytic`,
            defaultMessage: `A phage injects its DNA into the bacterium; both pathways begin here.`,
          }),
          lysogenic: t({
            id: `learningBlock.lyticVsLysogenic.stage.attachment.lysogenic`,
            defaultMessage: `A temperate phage injects its DNA; the bacterium can become a lysogen.`,
          }),
        },
        {
          title: t({
            id: `learningBlock.lyticVsLysogenic.stage.established.title`,
            defaultMessage: `Pathway established`,
          }),
          lytic: t({
            id: `learningBlock.lyticVsLysogenic.stage.established.lytic`,
            defaultMessage: `Phage DNA stays separate from host DNA and begins lytic growth.`,
          }),
          lysogenic: t({
            id: `learningBlock.lyticVsLysogenic.stage.established.lysogenic`,
            defaultMessage: `Phage DNA joins the host chromosome as a prophage; no virions form.`,
          }),
        },
        {
          title: t({
            id: `learningBlock.lyticVsLysogenic.stage.replication.title`,
            defaultMessage: `Replication or host division`,
          }),
          lytic: t({
            id: `learningBlock.lyticVsLysogenic.stage.replication.lytic`,
            defaultMessage: `Separate phage genomes and proteins are made for new virions.`,
          }),
          lysogenic: t({
            id: `learningBlock.lyticVsLysogenic.stage.replication.lysogenic`,
            defaultMessage: `The host divides; both living daughters inherit the integrated prophage.`,
          }),
        },
        {
          title: t({
            id: `learningBlock.lyticVsLysogenic.stage.assembly.title`,
            defaultMessage: `Assembly or induction`,
          }),
          lytic: t({
            id: `learningBlock.lyticVsLysogenic.stage.assembly.lytic`,
            defaultMessage: `Phage genomes and proteins assemble into new virions inside the host.`,
          }),
          lysogenic: t({
            id: `learningBlock.lyticVsLysogenic.stage.assembly.lysogenic`,
            defaultMessage: `Stress excises the prophage, sending its DNA into lytic production.`,
          }),
        },
        {
          title: t({
            id: `learningBlock.lyticVsLysogenic.stage.release.title`,
            defaultMessage: `Lysis and release`,
          }),
          lytic: t({
            id: `learningBlock.lyticVsLysogenic.stage.release.lytic`,
            defaultMessage: `The host bursts, releasing new phages that can infect other bacteria.`,
          }),
          lysogenic: t({
            id: `learningBlock.lyticVsLysogenic.stage.release.lysogenic`,
            defaultMessage: `After induction, lytic growth bursts the host and releases new phages.`,
          }),
        },
      ]),
      (V = (e, t, n) =>
        n === 2
          ? t === `lytic`
            ? e.formatMessage({
                id: `learningBlock.lyticVsLysogenic.stage.replication.lyticTitle`,
                defaultMessage: `Phage replication`,
              })
            : e.formatMessage({
                id: `learningBlock.lyticVsLysogenic.stage.replication.lysogenicTitle`,
                defaultMessage: `Host division`,
              })
          : n === 3
            ? t === `lytic`
              ? e.formatMessage({
                  id: `learningBlock.lyticVsLysogenic.stage.assembly.lyticTitle`,
                  defaultMessage: `Phage assembly`,
                })
              : e.formatMessage({
                  id: `learningBlock.lyticVsLysogenic.stage.assembly.lysogenicTitle`,
                  defaultMessage: `Prophage induction`,
                })
            : e.formatMessage((B[n] ?? B[0]).title)),
      (H = ({ values: e }) => {
        "use forget";
        let t = i(),
          { initial_pathway: n, stage: r } = E(e),
          a = B[r] ?? B[0];
        return (0, v.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, v.jsx)(l, { content: V(t, n, r), variant: `title` }),
            (0, v.jsx)(l, { content: t.formatMessage(a[n]) }),
          ],
        });
      }),
      (U = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = E(e);
        return (0, v.jsx)(u, {
          screenReaderContent: (0, v.jsx)(n, {
            id: `learningBlock.lyticVsLysogenic.controlsDescription`,
            defaultMessage: `Choose the lytic or lysogenic pathway, then move the stage slider to trace the infection sequence.`,
          }),
          children: (0, v.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.lyticVsLysogenic.pathway.aria`,
                  defaultMessage: `Infection pathway`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: a.initial_pathway === `lytic` ? 0 : 1,
                options: [
                  { value: 0, label: r.formatMessage(T.lytic) },
                  { value: 1, label: r.formatMessage(T.lysogenic) },
                ],
                onChange: (e) =>
                  t(
                    { ...a, initial_pathway: e === 0 ? `lytic` : `lysogenic` },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.lyticVsLysogenic.stage.aria`,
                  defaultMessage: `Virus-cycle stage`,
                }),
                ariaValueText: V(r, a.initial_pathway, a.stage),
                min: 0,
                max: 4,
                step: 1,
                sliderStyle: `stepped`,
                value: a.stage,
                onChange: (e) =>
                  t(
                    { ...a, stage: Math.round(e) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
W();
export {
  H as VirusCycleCaption,
  U as VirusCycleControls,
  z as VirusCycleVisualization,
};
//# sourceMappingURL=visualization-7e7f144b877a.js.map
