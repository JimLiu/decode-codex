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
import { n as p, t as m } from "./svg-arrow-110061980a04.js";
import { n as h, t as g } from "./type-c62486043386.js";
var _, v, y;
function b() {
  return (b = e(() => {
    (g(),
      (_ = h.parameters.initial_stage.allowedValues),
      (v = (e) => ({
        initial_stage:
          _.find((t) => t === e.initial_stage) ??
          h.parameters.initial_stage.defaultValue,
      })),
      (y = (e) => {
        let { initial_stage: t } = v(e),
          n = _.indexOf(t);
        switch (t) {
          case `healthy artery`:
            return {
              stage: t,
              stageIndex: n,
              plaqueHeight: 0,
              hasFattyStreak: !1,
              hasFibrousPlaque: !1,
              hasThrombus: !1,
              flow: `normal`,
              flowArrowStrength: 1,
            };
          case `fatty streak`:
            return {
              stage: t,
              stageIndex: n,
              plaqueHeight: 10,
              hasFattyStreak: !0,
              hasFibrousPlaque: !1,
              hasThrombus: !1,
              flow: `preserved`,
              flowArrowStrength: 0.82,
            };
          case `established plaque`:
            return {
              stage: t,
              stageIndex: n,
              plaqueHeight: 28,
              hasFattyStreak: !1,
              hasFibrousPlaque: !0,
              hasThrombus: !1,
              flow: `reduced`,
              flowArrowStrength: 0.3,
            };
          case `plaque rupture and thrombus`:
            return {
              stage: t,
              stageIndex: n,
              plaqueHeight: 28,
              hasFattyStreak: !1,
              hasFibrousPlaque: !0,
              hasThrombus: !0,
              flow: `critically reduced`,
              flowArrowStrength: 0.06,
            };
        }
      }));
  }))();
}
var x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((x = `_arteryDiagram_13g8d_1`),
      (S = `_structureKey_13g8d_6`),
      (C = `_structureKeyItem_13g8d_14`),
      (w = `_structureKeySwatch_13g8d_21`),
      (T = {
        arteryDiagram: x,
        structureKey: S,
        structureKeyItem: C,
        structureKeySwatch: w,
      }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      b(),
      E(),
      (D = i()),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-primary-surface)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--learning-block-color-third)`),
      (N = `var(--learning-block-color-fourth)`),
      (P = `var(--learning-block-color-pink)`),
      (F = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (I = (e, t) => {
        switch (t) {
          case `healthy artery`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.stage.healthy`,
              defaultMessage: `Healthy artery`,
            });
          case `fatty streak`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.stage.fattyStreak`,
              defaultMessage: `Fatty streak`,
            });
          case `established plaque`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.stage.establishedPlaque`,
              defaultMessage: `Established plaque`,
            });
          case `plaque rupture and thrombus`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.stage.ruptureThrombus`,
              defaultMessage: `Rupture + thrombus`,
            });
        }
      }),
      (L = (e, t) => {
        switch (t) {
          case `healthy artery`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.summary.healthy`,
              defaultMessage: `An intact lining keeps the lumen and flow open.`,
            });
          case `fatty streak`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.summary.fattyStreak`,
              defaultMessage: `Low-density lipoprotein (LDL) gathers beneath the lining; flow stays open.`,
            });
          case `established plaque`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.summary.establishedPlaque`,
              defaultMessage: `Narrowing raises resistance and reduces flow.`,
            });
          case `plaque rupture and thrombus`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.summary.ruptureThrombus`,
              defaultMessage: `A broken cap triggers a flow-blocking thrombus.`,
            });
        }
      }),
      (R = (e, t) => {
        switch (t) {
          case `healthy artery`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.detail.healthy`,
              defaultMessage: `Open lumen · normal flow`,
            });
          case `fatty streak`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.detail.fattyStreak`,
              defaultMessage: `Low-density lipoprotein (LDL) + foam cells`,
            });
          case `established plaque`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.detail.establishedPlaque`,
              defaultMessage: `Cap · lipid core · reduced flow`,
            });
          case `plaque rupture and thrombus`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.detail.ruptureThrombus`,
              defaultMessage: `Broken cap · clot · critical flow`,
            });
        }
      }),
      (z = (e, t) => {
        switch (t) {
          case `healthy artery`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.structures.healthy`,
              defaultMessage: `The artery wall surrounds an endothelial lining and open lumen, the blood-flow channel.`,
            });
          case `fatty streak`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.structures.fattyStreak`,
              defaultMessage: `The artery wall surrounds an endothelial lining and open lumen, while subendothelial low-density lipoprotein and foam cells form a fatty streak beneath the lining.`,
            });
          case `established plaque`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.structures.establishedPlaque`,
              defaultMessage: `The artery wall surrounds the endothelium and remaining lumen, while a fibrous cap covers a lipid-rich plaque core that narrows the flow channel.`,
            });
          case `plaque rupture and thrombus`:
            return e.formatMessage({
              id: `learningBlock.atherosclerosis.structures.ruptureThrombus`,
              defaultMessage: `The artery wall surrounds the endothelium and remaining lumen; the fibrous cap is disrupted above the lipid-rich plaque core, and a separate intraluminal thrombus further blocks the flow channel.`,
            });
        }
      }),
      (B = ({ color: e, children: t }) =>
        (0, D.jsxs)(`span`, {
          className: T.structureKeyItem,
          children: [
            (0, D.jsx)(`span`, {
              "aria-hidden": `true`,
              className: T.structureKeySwatch,
              style: { backgroundColor: e },
            }),
            (0, D.jsx)(`span`, { children: t }),
          ],
        })),
      (V = ({ stage: e }) =>
        (0, D.jsxs)(`div`, {
          className: `${T.structureKey} text-xs`,
          children: [
            (0, D.jsx)(B, {
              color: O,
              children: (0, D.jsx)(t, {
                id: `learningBlock.atherosclerosis.key.wall`,
                defaultMessage: `Artery wall`,
              }),
            }),
            (0, D.jsx)(B, {
              color: k,
              children: (0, D.jsx)(t, {
                id: `learningBlock.atherosclerosis.key.endothelium`,
                defaultMessage: `Endothelium`,
              }),
            }),
            (0, D.jsx)(B, {
              color: A,
              children: (0, D.jsx)(t, {
                id: `learningBlock.atherosclerosis.key.lumen`,
                defaultMessage: `Remaining lumen (flow channel)`,
              }),
            }),
            e === `fatty streak`
              ? (0, D.jsx)(B, {
                  color: M,
                  children: (0, D.jsx)(t, {
                    id: `learningBlock.atherosclerosis.key.fattyStreak`,
                    defaultMessage: `Subendothelial LDL + foam cells`,
                  }),
                })
              : null,
            e === `established plaque` || e === `plaque rupture and thrombus`
              ? (0, D.jsx)(B, {
                  color: M,
                  children: (0, D.jsx)(t, {
                    id: `learningBlock.atherosclerosis.key.lipidCore`,
                    defaultMessage: `Lipid-rich plaque core`,
                  }),
                })
              : null,
            e === `established plaque`
              ? (0, D.jsx)(B, {
                  color: N,
                  children: (0, D.jsx)(t, {
                    id: `learningBlock.atherosclerosis.key.fibrousCap`,
                    defaultMessage: `Fibrous cap`,
                  }),
                })
              : null,
            e === `plaque rupture and thrombus`
              ? (0, D.jsxs)(D.Fragment, {
                  children: [
                    (0, D.jsx)(B, {
                      color: N,
                      children: (0, D.jsx)(t, {
                        id: `learningBlock.atherosclerosis.key.disruptedCap`,
                        defaultMessage: `Disrupted fibrous cap`,
                      }),
                    }),
                    (0, D.jsx)(B, {
                      color: P,
                      children: (0, D.jsx)(t, {
                        id: `learningBlock.atherosclerosis.key.thrombus`,
                        defaultMessage: `Intraluminal thrombus`,
                      }),
                    }),
                  ],
                })
              : null,
          ],
        })),
      (H = ({ x: e, y: t, strength: n = 1 }) =>
        (0, D.jsx)(m, {
          anchor: { x: e, y: t },
          color: j,
          maxLength: 80,
          minLength: 5,
          size: n,
          strokeWidth: n < 0.2 ? 2.25 : 3,
          toward: { x: e + 92, y: t },
        })),
      (U = ({ hasFattyStreak: e, hasFibrousPlaque: t, hasThrombus: n }) =>
        (0, D.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `block h-full w-full`,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: `0 0 144 88`,
          children: [
            (0, D.jsx)(`circle`, {
              cx: `40`,
              cy: `44`,
              fill: O,
              opacity: `0.52`,
              r: `34`,
            }),
            (0, D.jsx)(`circle`, {
              cx: `40`,
              cy: `44`,
              fill: A,
              r: `24`,
              stroke: k,
              strokeWidth: `2.5`,
            }),
            (0, D.jsx)(`circle`, {
              cx: `104`,
              cy: `44`,
              fill: O,
              opacity: `0.52`,
              r: `34`,
            }),
            (0, D.jsx)(`circle`, {
              cx: `104`,
              cy: `44`,
              fill: A,
              r: `24`,
              stroke: k,
              strokeWidth: `2.5`,
            }),
            e
              ? (0, D.jsx)(`path`, {
                  d: `M 84 58 Q 104 49 124 58 A 24 24 0 0 1 84 58 Z`,
                  fill: M,
                  opacity: `0.75`,
                })
              : null,
            t
              ? (0, D.jsxs)(D.Fragment, {
                  children: [
                    (0, D.jsx)(`path`, {
                      d: `M 81 52 Q 84 29 103 28 Q 123 27 128 52 A 24 24 0 0 1 81 52 Z`,
                      fill: M,
                      opacity: `0.82`,
                    }),
                    n
                      ? (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsx)(`path`, {
                              d: `M 82 52 Q 84 31 96 29 M 112 29 Q 124 30 127 52`,
                              fill: `none`,
                              stroke: N,
                              strokeLinecap: `round`,
                              strokeWidth: `4`,
                            }),
                            (0, D.jsx)(`path`, {
                              d: `M 95 30 C 94 18 102 15 107 20 C 117 16 122 23 117 31 C 112 35 101 35 95 30 Z`,
                              fill: P,
                            }),
                          ],
                        })
                      : (0, D.jsx)(`path`, {
                          d: `M 82 52 Q 84 29 103 28 Q 124 28 127 52`,
                          fill: `none`,
                          stroke: N,
                          strokeLinecap: `round`,
                          strokeWidth: `4`,
                        }),
                  ],
                })
              : null,
          ],
        })),
      (W = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          o = 202 - a.plaqueHeight,
          s = a.plaqueHeight > 0,
          c = I(i, a.stage),
          l = L(i, a.stage),
          u = z(i, a.stage),
          d = i.formatMessage(
            {
              id: `learningBlock.atherosclerosis.visualizationAria`,
              defaultMessage: `Atherosclerosis comparison: a healthy open artery compared with {stage}. {summary} {structures}`,
            },
            { stage: c, summary: l, structures: u },
          );
        return n === `thumbnail`
          ? (0, D.jsx)(`div`, {
              "aria-label": d,
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              children: (0, D.jsx)(U, {
                hasFattyStreak: a.hasFattyStreak,
                hasFibrousPlaque: a.hasFibrousPlaque,
                hasThrombus: a.hasThrombus,
              }),
            })
          : (0, D.jsx)(`div`, {
              "aria-label": d,
              "data-learning-block-wide-width": `40rem`,
              className: `text-token-text-primary mx-auto flex h-full min-h-0 w-full max-w-[720px] min-w-0 items-center justify-center px-6 pb-2`,
              role: `img`,
              children: (0, D.jsxs)(`div`, {
                className: `min-h-0 w-full`,
                children: [
                  (0, D.jsxs)(`div`, {
                    className: `text-token-text-secondary flex items-baseline justify-between gap-3 text-xs`,
                    children: [
                      (0, D.jsx)(`span`, {
                        className: `font-semibold`,
                        children: (0, D.jsx)(t, {
                          id: `learningBlock.atherosclerosis.label.healthyReference`,
                          defaultMessage: `Healthy reference`,
                        }),
                      }),
                      (0, D.jsx)(`span`, {
                        className: `hidden sm:inline`,
                        children: (0, D.jsx)(t, {
                          id: `learningBlock.atherosclerosis.label.crossSection`,
                          defaultMessage: `Cross-section`,
                        }),
                      }),
                    ],
                  }),
                  (0, D.jsx)(`div`, {
                    className: `overflow-hidden`,
                    children: (0, D.jsxs)(`svg`, {
                      "aria-hidden": `true`,
                      className: `${T.arteryDiagram} block h-auto`,
                      preserveAspectRatio: `xMinYMid meet`,
                      viewBox: `0 0 600 244`,
                      children: [
                        (0, D.jsx)(`path`, {
                          d: `M 12 14 Q 208 4 397 16 L 430 18 L 430 106 L 397 108 Q 208 118 12 108 Z`,
                          fill: O,
                          opacity: `0.52`,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 12 42 Q 208 34 397 44 L 430 46 L 430 76 L 397 78 Q 208 88 12 82 Z`,
                          fill: A,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 12 42 Q 208 34 397 44 M 12 82 Q 208 88 397 78`,
                          fill: `none`,
                          stroke: k,
                          strokeLinecap: `round`,
                          strokeWidth: `2.5`,
                        }),
                        (0, D.jsx)(H, { x: 52, y: 62 }),
                        (0, D.jsx)(H, { x: 187, y: 62 }),
                        (0, D.jsx)(H, { x: 324, y: 62 }),
                        (0, D.jsxs)(`g`, {
                          className: `hidden sm:block`,
                          children: [
                            (0, D.jsx)(`circle`, {
                              cx: `522`,
                              cy: `62`,
                              fill: O,
                              opacity: `0.52`,
                              r: `51`,
                            }),
                            (0, D.jsx)(`circle`, {
                              cx: `522`,
                              cy: `62`,
                              fill: A,
                              r: `37`,
                              stroke: k,
                              strokeWidth: `2.5`,
                            }),
                          ],
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 12 132 Q 208 122 397 134 L 430 136 L 430 224 L 397 226 Q 208 236 12 226 Z`,
                          fill: O,
                          opacity: `0.52`,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 12 160 Q 208 152 397 162 L 430 164 L 430 194 L 397 196 Q 358 ${o + 2} 314 ${o} Q 245 ${o - 1} 196 199 Q 105 207 12 202 Z`,
                          fill: A,
                        }),
                        s
                          ? (0, D.jsx)(`path`, {
                              d: `M 182 201 Q 235 ${o - 1} 306 ${o} Q 359 ${o + 1} 410 198 Q 312 223 182 201 Z`,
                              fill: M,
                              opacity: `0.8`,
                            })
                          : null,
                        a.hasFattyStreak
                          ? [222, 243, 264, 285, 306, 327, 348].map((e, t) =>
                              (0, D.jsx)(
                                `circle`,
                                {
                                  cx: e,
                                  cy: o + 9 + (t % 2) * 5,
                                  fill: M,
                                  r: `3.7`,
                                },
                                e,
                              ),
                            )
                          : null,
                        a.hasFibrousPlaque
                          ? (0, D.jsx)(`path`, {
                              d: `M 206 204 Q 240 ${o + 13} 296 ${o + 13} Q 344 ${o + 14} 386 200 Q 302 217 206 204 Z`,
                              fill: M,
                              opacity: `0.96`,
                            })
                          : null,
                        (0, D.jsx)(`path`, {
                          d: `M 12 160 Q 208 152 397 162`,
                          fill: `none`,
                          stroke: k,
                          strokeLinecap: `round`,
                          strokeWidth: `2.5`,
                        }),
                        (0, D.jsx)(`path`, {
                          d: `M 12 202 Q 105 207 196 199 Q 245 ${o - 1} 314 ${o} Q 358 ${o + 2} 397 196`,
                          fill: `none`,
                          stroke: k,
                          strokeLinecap: `round`,
                          strokeWidth: `2.5`,
                        }),
                        a.hasFibrousPlaque
                          ? a.hasThrombus
                            ? (0, D.jsx)(`path`, {
                                d: `M 183 201 Q 218 ${o + 1} 249 ${o} M 288 ${o} Q 348 ${o + 1} 407 198`,
                                fill: `none`,
                                stroke: N,
                                strokeLinecap: `round`,
                                strokeWidth: `5`,
                              })
                            : (0, D.jsx)(`path`, {
                                d: `M 183 201 Q 232 ${o - 1} 307 ${o} Q 363 ${o + 1} 407 198`,
                                fill: `none`,
                                stroke: N,
                                strokeLinecap: `round`,
                                strokeWidth: `5`,
                              })
                          : null,
                        a.hasThrombus
                          ? (0, D.jsxs)(D.Fragment, {
                              children: [
                                (0, D.jsx)(`path`, {
                                  d: `M 244 ${o + 2} C 238 ${o - 10}, 252 ${o - 15}, 266 ${o - 9} C 284 ${o - 15}, 301 ${o - 8}, 295 ${o + 3} C 280 ${o + 9}, 255 ${o + 8}, 244 ${o + 2} Z`,
                                  fill: P,
                                }),
                                (0, D.jsx)(`circle`, {
                                  cx: `259`,
                                  cy: o - 4,
                                  fill: F,
                                  opacity: `0.72`,
                                  r: `2.4`,
                                }),
                                (0, D.jsx)(`circle`, {
                                  cx: `280`,
                                  cy: o - 3,
                                  fill: F,
                                  opacity: `0.72`,
                                  r: `2.4`,
                                }),
                              ],
                            })
                          : null,
                        (0, D.jsx)(H, { x: 48, y: 181 }),
                        a.hasThrombus
                          ? null
                          : (0, D.jsx)(H, {
                              strength: a.flowArrowStrength,
                              x: 194,
                              y: (160 + o) / 2,
                            }),
                        (0, D.jsx)(H, {
                          strength: a.flowArrowStrength,
                          x: 344,
                          y: 181,
                        }),
                        (0, D.jsxs)(`g`, {
                          className: `hidden sm:block`,
                          children: [
                            (0, D.jsx)(`circle`, {
                              cx: `522`,
                              cy: `182`,
                              fill: O,
                              opacity: `0.52`,
                              r: `51`,
                            }),
                            (0, D.jsx)(`circle`, {
                              cx: `522`,
                              cy: `182`,
                              fill: A,
                              r: `37`,
                              stroke: k,
                              strokeWidth: `2.5`,
                            }),
                            a.hasFattyStreak
                              ? (0, D.jsxs)(D.Fragment, {
                                  children: [
                                    (0, D.jsx)(`path`, {
                                      d: `M 490 205 Q 522 192 554 205 A 37 37 0 0 1 490 205 Z`,
                                      fill: M,
                                      opacity: `0.78`,
                                    }),
                                    (0, D.jsx)(`circle`, {
                                      cx: `507`,
                                      cy: `206`,
                                      fill: M,
                                      r: `2.8`,
                                    }),
                                    (0, D.jsx)(`circle`, {
                                      cx: `522`,
                                      cy: `202`,
                                      fill: M,
                                      r: `2.8`,
                                    }),
                                    (0, D.jsx)(`circle`, {
                                      cx: `537`,
                                      cy: `206`,
                                      fill: M,
                                      r: `2.8`,
                                    }),
                                  ],
                                })
                              : null,
                            a.hasFibrousPlaque
                              ? (0, D.jsxs)(D.Fragment, {
                                  children: [
                                    (0, D.jsx)(`path`, {
                                      d: `M 487 196 Q 492 158 519 156 Q 550 154 558 196 A 37 37 0 0 1 487 196 Z`,
                                      fill: M,
                                      opacity: `0.84`,
                                    }),
                                    a.hasThrombus
                                      ? (0, D.jsxs)(D.Fragment, {
                                          children: [
                                            (0, D.jsx)(`path`, {
                                              d: `M 488 196 Q 491 164 506 159 M 535 158 Q 553 162 557 196`,
                                              fill: `none`,
                                              stroke: N,
                                              strokeLinecap: `round`,
                                              strokeWidth: `4.5`,
                                            }),
                                            (0, D.jsx)(`path`, {
                                              d: `M 504 160 C 503 144 514 140 522 148 C 535 141 545 149 541 162 C 535 169 512 170 504 160 Z`,
                                              fill: P,
                                            }),
                                            (0, D.jsx)(`circle`, {
                                              cx: `519`,
                                              cy: `154`,
                                              fill: F,
                                              opacity: `0.72`,
                                              r: `2.3`,
                                            }),
                                            (0, D.jsx)(`circle`, {
                                              cx: `532`,
                                              cy: `157`,
                                              fill: F,
                                              opacity: `0.72`,
                                              r: `2.3`,
                                            }),
                                          ],
                                        })
                                      : (0, D.jsx)(`path`, {
                                          d: `M 488 196 Q 492 159 519 156 Q 551 155 557 196`,
                                          fill: `none`,
                                          stroke: N,
                                          strokeLinecap: `round`,
                                          strokeWidth: `4.5`,
                                        }),
                                  ],
                                })
                              : null,
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, D.jsxs)(`div`, {
                    className: `text-token-text-secondary mt-1 flex items-center justify-between text-xs sm:hidden`,
                    children: [
                      (0, D.jsx)(`span`, {
                        children: (0, D.jsx)(t, {
                          id: `learningBlock.atherosclerosis.label.crossSections`,
                          defaultMessage: `Cross-sections`,
                        }),
                      }),
                      (0, D.jsx)(`span`, {
                        children: (0, D.jsx)(t, {
                          id: `learningBlock.atherosclerosis.label.healthyAndCurrent`,
                          defaultMessage: `Healthy · current stage`,
                        }),
                      }),
                    ],
                  }),
                  (0, D.jsx)(`div`, {
                    className: `h-20 w-full sm:hidden`,
                    children: (0, D.jsx)(U, {
                      hasFattyStreak: a.hasFattyStreak,
                      hasFibrousPlaque: a.hasFibrousPlaque,
                      hasThrombus: a.hasThrombus,
                    }),
                  }),
                  (0, D.jsx)(`div`, {
                    className: `text-token-text-secondary min-h-4 text-xs font-semibold`,
                    children: R(i, a.stage),
                  }),
                  (0, D.jsx)(V, { stage: a.stage }),
                ],
              }),
            });
      }),
      (G = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stage: n } = y(e);
        return (0, D.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, D.jsx)(c, { content: I(t, n), variant: `title` }),
            (0, D.jsx)(c, { content: L(t, n) }),
          ],
        });
      }),
      (K = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = _.indexOf(o.initial_stage);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.atherosclerosis.controlsDescription`,
            defaultMessage: `Move the stage slider to compare a healthy artery, fatty streak, established plaque, and plaque rupture with thrombus.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.atherosclerosis.stageSelector`,
                  defaultMessage: `Atherosclerosis stage`,
                }),
                ariaValueText: I(i, o.initial_stage),
                showValueInput: !1,
                min: 0,
                max: _.length - 1,
                step: 1,
                sliderStyle: `stepped`,
                value: s,
                onChange: (e) =>
                  n(
                    { initial_stage: _[Math.round(e)] ?? o.initial_stage },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
q();
export {
  G as AtherosclerosisCaption,
  K as AtherosclerosisControls,
  W as AtherosclerosisVisualization,
};
//# sourceMappingURL=visualization-12d0923d42f4.js.map
