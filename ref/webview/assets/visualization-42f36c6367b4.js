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
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
var y, b, x, S;
function C() {
  return (C = e(() => {
    ((y = [
      {
        name: `A`,
        positionPercent: 34,
        protospacer: `GACTACGTTAGCTACGATCA`,
        targetStrand: `CTGATGCAATCGATGCTAGT`,
        guide: `GACUACGUUAGCUACGAUCA`,
        pam: `AGG`,
        pamComplement: `TCC`,
        downstream: `CTAACGTA`,
        nhejLeft: `GACTACGTTAGCTACGA`,
        nhejRight: `A`,
        donorLeft: `GACTACGTTAGCTACGA`,
        donorEdit: `GTC`,
        donorRight: `AAGGCTAACGTA`,
      },
      {
        name: `B`,
        positionPercent: 68,
        protospacer: `CCGTATCAGGACTTACGTGA`,
        targetStrand: `GGCATAGTCCTGAATGCACT`,
        guide: `CCGUAUCAGGACUUACGUGA`,
        pam: `TGG`,
        pamComplement: `ACC`,
        downstream: `GCTTAACG`,
        nhejLeft: `CCGTATCAGGACTTACG`,
        nhejRight: `A`,
        donorLeft: `CCGTATCAGGACTTACG`,
        donorEdit: `TAA`,
        donorRight: `ATGGGCTTAACG`,
      },
    ]),
      (b = (e, t) =>
        Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : 0),
      (x = (e) => ({
        edit_intent:
          e.edit_intent === `precise sequence edit`
            ? `precise sequence edit`
            : `gene knockout`,
        targetIndex: b(e.targetIndex, y.length - 1),
        stageIndex: b(e.stageIndex, 2),
      })),
      (S = (e) => {
        let t = x(e);
        return {
          ...t,
          target: y[t.targetIndex],
          isHdr: t.edit_intent === `precise sequence edit`,
        };
      }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      _(),
      h(),
      C(),
      (w = i()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--learning-block-accent)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--text-secondary)`),
      (A = 40),
      (j = 520),
      (M = 458),
      (N = 398),
      (P = 104),
      (F = 136),
      (I = 117),
      (L = ({ stageIndex: e, isHdr: n }) =>
        e === 0
          ? (0, w.jsx)(t, {
              id: `learningBlock.crispr.stage.recognition`,
              defaultMessage: `Target recognition`,
            })
          : e === 1
            ? (0, w.jsx)(t, {
                id: `learningBlock.crispr.stage.cleavage`,
                defaultMessage: `DNA cleavage`,
              })
            : n
              ? (0, w.jsx)(t, {
                  id: `learningBlock.crispr.stage.hdr`,
                  defaultMessage: `HDR: precise edit`,
                })
              : (0, w.jsx)(t, {
                  id: `learningBlock.crispr.stage.nhej`,
                  defaultMessage: `NHEJ: gene disruption`,
                })),
      (R = ({ left: e, middle: t, right: n, middleColor: r }) =>
        (0, w.jsxs)(`span`, {
          className: `text-xs font-semibold whitespace-nowrap`,
          children: [
            (0, w.jsx)(`span`, { children: e }),
            (0, w.jsx)(`span`, { style: { color: r }, children: t }),
            (0, w.jsx)(`span`, { children: n }),
          ],
        })),
      (z = ({ broken: e, isHdr: t, repaired: n }) =>
        (0, w.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 120 80`,
          children: [
            n
              ? t
                ? (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(g, {
                        color: O,
                        from: { x: 27, y: 28 },
                        strokeWidth: 3,
                        to: { x: 93, y: 28 },
                      }),
                      (0, w.jsx)(`rect`, {
                        fill: O,
                        height: `8`,
                        rx: `2`,
                        width: `12`,
                        x: `54`,
                        y: `24`,
                      }),
                      (0, w.jsx)(g, {
                        color: O,
                        from: { x: 60, y: 34 },
                        strokeWidth: 2,
                        to: { x: 60, y: 44 },
                        variant: `roundedArrowAccent`,
                      }),
                    ],
                  })
                : null
              : (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(`path`, {
                      d: `M31 28 C38 11 53 10 63 16 C73 9 92 17 94 31 L94 45 L27 45 C24 39 25 33 31 28 Z`,
                      fill: `var(--learning-block-accent-surface, var(--bg-secondary))`,
                      stroke: D,
                      strokeWidth: `2.5`,
                    }),
                    (0, w.jsx)(v, {
                      color: k,
                      path: e
                        ? `M12 48 L26 48 C30 48 30 31 42 29 L69 29 M77 30 C87 32 86 45 94 48 L108 48`
                        : `M12 48 L26 48 C30 48 30 31 42 29 L76 29 C87 31 86 45 94 48 L108 48`,
                      strokeWidth: 3,
                    }),
                    (0, w.jsx)(g, {
                      color: T,
                      from: { x: 34, y: 50 },
                      strokeWidth: 3,
                      to: { x: 88, y: 50 },
                    }),
                  ],
                }),
            (0, w.jsx)(g, {
              color: E,
              from: { x: 12, y: 62 },
              strokeWidth: 3,
              to: { x: e ? 56 : 108, y: 62 },
            }),
            e
              ? (0, w.jsx)(g, {
                  color: E,
                  from: { x: 64, y: 62 },
                  strokeWidth: 3,
                  to: { x: 108, y: 62 },
                })
              : null,
            n && !t
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(g, {
                      color: D,
                      dashArray: `2 3`,
                      from: { x: 55, y: 49 },
                      strokeWidth: 2,
                      to: { x: 65, y: 49 },
                    }),
                    (0, w.jsx)(g, {
                      color: D,
                      dashArray: `2 3`,
                      from: { x: 55, y: 62 },
                      strokeWidth: 2,
                      to: { x: 65, y: 62 },
                    }),
                  ],
                })
              : null,
            [18, 27, 36, 45, 73, 82, 91, 100].map((e) =>
              (0, w.jsx)(
                g,
                {
                  color: e >= 91 ? D : n ? k : E,
                  from: { x: e, y: 52 },
                  strokeWidth: 1.5,
                  to: { x: e, y: 60 },
                },
                e,
              ),
            ),
            (0, w.jsx)(`rect`, {
              fill: `none`,
              height: `18`,
              rx: `2`,
              stroke: D,
              strokeWidth: `2`,
              width: `20`,
              x: `89`,
              y: `47`,
            }),
          ],
        })),
      (B = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          { target: a, targetIndex: o, stageIndex: s, isHdr: c } = S(e),
          l = s === 1,
          u = s === 2,
          d = u
            ? c
              ? i.formatMessage({
                  id: `learningBlock.crispr.visualization.aria.hdr`,
                  defaultMessage: `The repaired DNA contains a defined edit copied from a donor with homology on both sides.`,
                })
              : i.formatMessage({
                  id: `learningBlock.crispr.visualization.aria.nhej`,
                  defaultMessage: `End joining has reconnected the DNA with a small deletion that may disrupt the gene.`,
                })
            : l
              ? i.formatMessage({
                  id: `learningBlock.crispr.visualization.aria.cleavage`,
                  defaultMessage: `Guide RNA pairs with the complementary target strand while the other DNA strand is displaced. Cas9 has cut both DNA strands three bases upstream of the PAM.`,
                })
              : i.formatMessage({
                  id: `learningBlock.crispr.visualization.aria.recognition`,
                  defaultMessage: `Guide RNA pairs with the complementary target strand beside the PAM while the other DNA strand is displaced inside Cas9.`,
                }),
          f = i.formatMessage(
            {
              id: `learningBlock.crispr.visualization.aria`,
              defaultMessage: `CRISPR-Cas9 at target {target} with a {pam} PAM. {state}`,
            },
            { target: a.name, pam: a.pam, state: d },
          );
        return n === `thumbnail`
          ? (0, w.jsx)(`div`, {
              "aria-label": f,
              className: `h-full w-full p-1`,
              role: `img`,
              children: (0, w.jsx)(z, { broken: l, isHdr: c, repaired: u }),
            })
          : (0, w.jsxs)(`div`, {
              "aria-label": f,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary mx-auto flex w-full max-w-[720px] min-w-0 flex-col px-6 pb-6`,
              role: `img`,
              children: [
                (0, w.jsxs)(`div`, {
                  className: `mx-auto flex w-full max-w-[680px] items-center gap-2`,
                  children: [
                    (0, w.jsx)(`span`, {
                      className: `text-token-text-tertiary text-xs`,
                      children: (0, w.jsx)(t, {
                        id: `learningBlock.crispr.locus`,
                        defaultMessage: `Gene locus`,
                      }),
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `relative h-5 min-w-0 flex-1`,
                      children: [
                        (0, w.jsx)(`div`, {
                          className: `absolute inset-x-0 top-2 h-[2px] rounded-full`,
                          style: { background: `var(--border-heavy)` },
                        }),
                        y.map((e, t) =>
                          (0, w.jsxs)(
                            `div`,
                            {
                              className: `absolute top-0 flex -translate-x-1/2 flex-col items-center`,
                              style: { left: `${e.positionPercent}%` },
                              children: [
                                (0, w.jsx)(`span`, {
                                  className: `h-4 w-[3px] rounded-full`,
                                  style: { background: t === o ? D : E },
                                }),
                                (0, w.jsx)(`span`, {
                                  className: `text-xs font-semibold`,
                                  style: { color: t === o ? D : E },
                                  children: e.name,
                                }),
                              ],
                            },
                            e.name,
                          ),
                        ),
                      ],
                    }),
                    (0, w.jsx)(`span`, {
                      className: `text-token-text-tertiary text-xs`,
                      children: (0, w.jsx)(t, {
                        id: `learningBlock.crispr.locus.selected`,
                        defaultMessage: `target {target}`,
                        values: { target: a.name },
                      }),
                    }),
                  ],
                }),
                (0, w.jsxs)(`div`, {
                  className: `relative mx-auto mt-2 w-full max-w-[680px]`,
                  style: { aspectRatio: `560 / 154` },
                  children: [
                    (0, w.jsxs)(`svg`, {
                      "aria-hidden": `true`,
                      className: `absolute inset-0 h-full w-full`,
                      viewBox: `0 0 560 154`,
                      children: [
                        u
                          ? c
                            ? (0, w.jsxs)(w.Fragment, {
                                children: [
                                  (0, w.jsx)(g, {
                                    color: O,
                                    from: { x: 125, y: 50 },
                                    strokeWidth: 3,
                                    to: { x: 275, y: 50 },
                                  }),
                                  (0, w.jsx)(g, {
                                    color: O,
                                    from: { x: 315, y: 50 },
                                    strokeWidth: 3,
                                    to: { x: 455, y: 50 },
                                  }),
                                  (0, w.jsx)(`rect`, {
                                    fill: O,
                                    height: `14`,
                                    rx: `4`,
                                    width: `40`,
                                    x: `275`,
                                    y: `43`,
                                  }),
                                  (0, w.jsx)(g, {
                                    color: O,
                                    from: { x: 295, y: 61 },
                                    strokeWidth: 2,
                                    to: { x: N, y: 92 },
                                    variant: `roundedArrowAccent`,
                                  }),
                                ],
                              })
                            : (0, w.jsxs)(w.Fragment, {
                                children: [
                                  (0, w.jsx)(g, {
                                    color: D,
                                    from: { x: 239, y: 62 },
                                    strokeWidth: 2,
                                    to: { x: 375, y: 94 },
                                    variant: `roundedArrowAccent`,
                                  }),
                                  (0, w.jsx)(g, {
                                    color: D,
                                    from: { x: 488, y: 62 },
                                    strokeWidth: 2,
                                    to: { x: 421, y: 94 },
                                    variant: `roundedArrowAccent`,
                                  }),
                                ],
                              })
                          : (0, w.jsxs)(w.Fragment, {
                              children: [
                                (0, w.jsx)(`path`, {
                                  d: `M119 48 C140 22 208 19 244 31 C279 17 334 22 358 38 C397 36 428 53 435 86 L435 97 L117 97 C107 83 107 62 119 48 Z`,
                                  fill: `var(--learning-block-accent-surface, var(--bg-secondary))`,
                                  stroke: D,
                                  strokeWidth: `2`,
                                }),
                                (0, w.jsx)(v, {
                                  color: T,
                                  path: `M182 115 L182 64 C182 47 198 42 207 52 C216 62 207 74 207 89 L207 115`,
                                  strokeWidth: 4,
                                }),
                                (0, w.jsx)(g, {
                                  color: T,
                                  from: { x: 136, y: I },
                                  strokeWidth: 4,
                                  to: { x: M, y: I },
                                }),
                                (0, w.jsx)(v, {
                                  color: k,
                                  path: l
                                    ? `M40 104 L105 104 C120 104 116 65 146 62 C222 50 317 50 386 60 M410 61 C447 67 442 100 458 104 L520 104`
                                    : `M40 104 L105 104 C120 104 116 65 146 62 C241 49 349 49 416 63 C447 69 441 100 458 104 L520 104`,
                                  strokeWidth: 4,
                                }),
                                Array.from({ length: 20 }, (e, t) => {
                                  let n = 142 + t * 16;
                                  return (0, w.jsx)(
                                    g,
                                    {
                                      color: E,
                                      from: { x: n, y: 121 },
                                      strokeWidth: 1.5,
                                      to: { x: n, y: 132 },
                                    },
                                    `pair-${t}`,
                                  );
                                }),
                              ],
                            }),
                        u
                          ? (0, w.jsx)(g, {
                              color: k,
                              from: { x: A, y: P },
                              strokeWidth: 4,
                              to: { x: j, y: P },
                            })
                          : null,
                        (0, w.jsx)(g, {
                          color: E,
                          from: { x: A, y: F },
                          strokeWidth: 4,
                          to: { x: l ? 390 : j, y: F },
                        }),
                        l
                          ? (0, w.jsx)(g, {
                              color: E,
                              from: { x: 406, y: F },
                              strokeWidth: 4,
                              to: { x: j, y: F },
                            })
                          : null,
                        (u
                          ? Array.from({ length: 25 }, (e, t) => 54 + t * 19)
                          : [58, 78, 98, 478, 498, 518]
                        ).map((e, t) =>
                          u && !c && Math.abs(e - N) < 13
                            ? null
                            : (0, w.jsx)(
                                g,
                                {
                                  color: e >= M ? D : `var(--text-tertiary)`,
                                  from: { x: e, y: 108 },
                                  opacity: e >= M ? 0.92 : 0.48,
                                  strokeWidth: 1.5,
                                  to: { x: e, y: 132 },
                                },
                                `dna-${t}`,
                              ),
                        ),
                        (0, w.jsx)(`rect`, {
                          fill: `none`,
                          height: `42`,
                          rx: `6`,
                          stroke: D,
                          strokeWidth: `2`,
                          width: `60`,
                          x: M,
                          y: `99`,
                        }),
                        l
                          ? (0, w.jsx)(g, {
                              color: D,
                              dashArray: `4 4`,
                              from: { x: N, y: 48 },
                              strokeWidth: 2,
                              to: { x: N, y: 144 },
                            })
                          : null,
                        u && !c
                          ? (0, w.jsxs)(w.Fragment, {
                              children: [
                                (0, w.jsx)(g, {
                                  color: D,
                                  dashArray: `3 4`,
                                  from: { x: 383, y: P },
                                  strokeWidth: 3,
                                  to: { x: 413, y: P },
                                }),
                                (0, w.jsx)(g, {
                                  color: D,
                                  dashArray: `3 4`,
                                  from: { x: 383, y: F },
                                  strokeWidth: 3,
                                  to: { x: 413, y: F },
                                }),
                              ],
                            })
                          : null,
                        u && c
                          ? (0, w.jsx)(`rect`, {
                              fill: `var(--learning-block-accent-surface, var(--bg-secondary))`,
                              height: `40`,
                              rx: `5`,
                              stroke: O,
                              strokeWidth: `2`,
                              width: `44`,
                              x: 376,
                              y: `100`,
                            })
                          : null,
                      ],
                    }),
                    u
                      ? null
                      : (0, w.jsx)(`span`, {
                          className: `absolute text-xs font-semibold`,
                          style: { color: D, left: `48%`, top: `16%` },
                          children: `Cas9`,
                        }),
                  ],
                }),
                (0, w.jsxs)(`div`, {
                  className: `mx-auto flex w-full max-w-[680px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs font-semibold`,
                  children: [
                    u
                      ? c
                        ? (0, w.jsx)(`span`, {
                            style: { color: O },
                            children: (0, w.jsx)(t, {
                              id: `learningBlock.crispr.definedEdit`,
                              defaultMessage: `defined edit`,
                            }),
                          })
                        : (0, w.jsx)(`span`, {
                            style: { color: D },
                            children: (0, w.jsx)(t, {
                              id: `learningBlock.crispr.deletion`,
                              defaultMessage: `small deletion`,
                            }),
                          })
                      : (0, w.jsxs)(w.Fragment, {
                          children: [
                            (0, w.jsx)(`span`, {
                              style: { color: T },
                              children: (0, w.jsx)(t, {
                                id: `learningBlock.crispr.guide`,
                                defaultMessage: `guide RNA`,
                              }),
                            }),
                            (0, w.jsx)(`span`, {
                              style: { color: E },
                              children: (0, w.jsx)(t, {
                                id: `learningBlock.crispr.targetStrand`,
                                defaultMessage: `target strand`,
                              }),
                            }),
                            (0, w.jsx)(`span`, {
                              className: `text-token-text-secondary`,
                              children: (0, w.jsx)(t, {
                                id: `learningBlock.crispr.nonTargetStrand`,
                                defaultMessage: `non-target DNA`,
                              }),
                            }),
                          ],
                        }),
                    (0, w.jsx)(`span`, {
                      style: { color: D },
                      children: (0, w.jsx)(t, {
                        id: `learningBlock.crispr.pamLabel`,
                        defaultMessage: `PAM · {pam}`,
                        values: { pam: a.pam },
                      }),
                    }),
                    l
                      ? (0, w.jsx)(`span`, {
                          style: { color: D },
                          children: (0, w.jsx)(t, {
                            id: `learningBlock.crispr.cut`,
                            defaultMessage: `cut · −3 bp`,
                          }),
                        })
                      : null,
                  ],
                }),
                (0, w.jsx)(`div`, {
                  className: `mx-auto mt-1 flex w-full max-w-[680px] flex-col items-center gap-0.5 text-center`,
                  children: u
                    ? c
                      ? (0, w.jsxs)(w.Fragment, {
                          children: [
                            (0, w.jsxs)(`div`, {
                              className: `flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5`,
                              children: [
                                (0, w.jsx)(`span`, {
                                  className: `text-xs font-semibold`,
                                  style: { color: O },
                                  children: (0, w.jsx)(t, {
                                    id: `learningBlock.crispr.donor`,
                                    defaultMessage: `homologous donor`,
                                  }),
                                }),
                                (0, w.jsx)(R, {
                                  left: `…${a.donorLeft.slice(-10)}`,
                                  middle: a.donorEdit,
                                  middleColor: O,
                                  right: `${a.donorRight.slice(0, 10)}…`,
                                }),
                              ],
                            }),
                            (0, w.jsxs)(`div`, {
                              className: `flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5`,
                              children: [
                                (0, w.jsx)(`span`, {
                                  className: `text-token-text-secondary text-xs`,
                                  children: (0, w.jsx)(t, {
                                    id: `learningBlock.crispr.result`,
                                    defaultMessage: `repaired DNA`,
                                  }),
                                }),
                                (0, w.jsx)(R, {
                                  left: `…${a.donorLeft.slice(-10)}`,
                                  middle: a.donorEdit,
                                  middleColor: O,
                                  right: `${a.donorRight.slice(0, 10)}…`,
                                }),
                              ],
                            }),
                          ],
                        })
                      : (0, w.jsxs)(`div`, {
                          className: `flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5`,
                          children: [
                            (0, w.jsx)(`span`, {
                              className: `text-token-text-secondary text-xs`,
                              children: (0, w.jsx)(t, {
                                id: `learningBlock.crispr.rejoined`,
                                defaultMessage: `rejoined DNA · Δ2`,
                              }),
                            }),
                            (0, w.jsx)(R, {
                              left: `…${a.nhejLeft.slice(-10)}`,
                              middle: `--`,
                              middleColor: D,
                              right: `${a.nhejRight}${a.pam}${a.downstream.slice(0, 3)}…`,
                            }),
                          ],
                        })
                    : (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsxs)(`span`, {
                            className: `text-xs font-semibold`,
                            style: { color: T },
                            children: [`5′-`, a.guide, `-3′`],
                          }),
                          (0, w.jsxs)(`span`, {
                            className: `text-xs font-semibold`,
                            style: { color: E },
                            children: [
                              `3′-`,
                              a.targetStrand,
                              ` `,
                              a.pamComplement,
                              `-5′`,
                            ],
                          }),
                          (0, w.jsxs)(`span`, {
                            className: `text-token-text-secondary text-xs`,
                            children: [
                              `5′-`,
                              a.protospacer,
                              ` `,
                              (0, w.jsx)(`span`, {
                                style: { color: D },
                                children: a.pam,
                              }),
                              `-3′`,
                            ],
                          }),
                        ],
                      }),
                }),
              ],
            });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { targetIndex: o, stageIndex: s, isHdr: c } = S(e),
          u = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.crispr.targetA`,
                defaultMessage: `target A`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.crispr.targetB`,
                defaultMessage: `target B`,
              }),
            },
          ]),
          d = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.crispr.nhejOption`,
                defaultMessage: `NHEJ (gene disruption)`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.crispr.hdrOption`,
                defaultMessage: `HDR (precise edit)`,
              }),
            },
          ]),
          p = [
            i.formatMessage({
              id: `learningBlock.crispr.stageOption.recognition`,
              defaultMessage: `target recognition`,
            }),
            i.formatMessage({
              id: `learningBlock.crispr.stageOption.cleavage`,
              defaultMessage: `DNA cleavage`,
            }),
            i.formatMessage({
              id: `learningBlock.crispr.stageOption.repair`,
              defaultMessage: `DNA repair`,
            }),
          ];
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.crispr.controlsDescription`,
            defaultMessage: `Choose a target, move through binding, cleavage, and repair, or choose a repair pathway to show its outcome.`,
          }),
          children: (0, w.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: o,
                options: u,
                optionLabelFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.crispr.targetSelector`,
                  defaultMessage: `Target site`,
                }),
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, targetIndex: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 2,
                step: 1,
                value: s,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.crispr.stageSelector`,
                  defaultMessage: `CRISPR mechanism stage`,
                }),
                ariaValueText: p[s],
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, stageIndex: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: +!!c,
                options: d,
                optionLabelFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.crispr.repairSelector`,
                  defaultMessage: `DNA repair pathway`,
                }),
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      edit_intent:
                        e === 1 ? `precise sequence edit` : `gene knockout`,
                      stageIndex: 2,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        "use forget";
        let { target: n, stageIndex: r, isHdr: i } = S(e);
        return (0, w.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(c, {
              content: (0, w.jsx)(L, { isHdr: i, stageIndex: r }),
              variant: `title`,
            }),
            (0, w.jsx)(c, {
              content:
                r === 0
                  ? (0, w.jsx)(t, {
                      id: `learningBlock.crispr.caption.recognition`,
                      defaultMessage: `The guide pairs with target {target} beside its {pam} PAM.`,
                      values: { target: n.name, pam: n.pam },
                    })
                  : r === 1
                    ? (0, w.jsx)(t, {
                        id: `learningBlock.crispr.caption.cleavage`,
                        defaultMessage: `Cas9 cuts both strands 3 bp before the {pam} PAM.`,
                        values: { pam: n.pam },
                      })
                    : i
                      ? (0, w.jsx)(t, {
                          id: `learningBlock.crispr.caption.hdr`,
                          defaultMessage: `A donor can place a defined edit at target {target}.`,
                          values: { target: n.name },
                        })
                      : (0, w.jsx)(t, {
                          id: `learningBlock.crispr.caption.nhej`,
                          defaultMessage: `End joining may leave a disruptive indel at target {target}.`,
                          values: { target: n.name },
                        }),
            }),
          ],
        });
      }));
  }))();
}
U();
export { H as Caption, V as Controls, B as Visualization };
//# sourceMappingURL=visualization-42f36c6367b4.js.map
