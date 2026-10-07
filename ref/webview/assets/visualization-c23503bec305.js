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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    ((b = `_root_1nm7n_1`),
      (x = `_header_1nm7n_11`),
      (S = `_sequence_1nm7n_21`),
      (C = `_drawing_1nm7n_27`),
      (w = `_compactDrawing_1nm7n_34`),
      (T = `_machinery_1nm7n_38`),
      (E = `_labels_1nm7n_47`),
      (D = `_gene_1nm7n_55`),
      (O = `_legend_1nm7n_59`),
      (k = `_key_1nm7n_67`),
      (A = `_dot_1nm7n_75`),
      (j = `_diamond_1nm7n_76`),
      (M = `_histoneKey_1nm7n_77`),
      (N = `_thumbnail_1nm7n_106`),
      (P = `_desktopDrawing_1nm7n_120`),
      (F = {
        root: b,
        header: x,
        sequence: S,
        drawing: C,
        compactDrawing: w,
        machinery: T,
        labels: E,
        gene: D,
        legend: O,
        key: k,
        dot: A,
        diamond: j,
        histoneKey: M,
        thumbnail: N,
        desktopDrawing: P,
      }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      v(),
      g(),
      I(),
      (L = a()),
      (R = p([
        { value: 0, label: `Closed / repressed` },
        { value: 1, label: `Open / active` },
      ])),
      (z = (e) => (Number.isFinite(e) && Math.round(e) >= 1 ? 1 : 0)),
      (B = (e) => {
        let t = e[0] ?? 100,
          n = e
            .map(
              (e) =>
                `C ${e - 66} 144 ${e - 58} 100 ${e - 29} 98 C ${e + 3} 96 ${e + 43} 117 ${e + 43} 145 C ${e + 43} 169 ${e + 19} 187 ${e - 2} 177`,
            )
            .join(` `);
        return `M 10 148 C ${t - 110} 148 ${t - 87} 147 ${t - 66} 144 ${n} C 654 166 681 146 710 146`;
      }),
      (V = (e) => {
        let t = e[0] ?? 96,
          n = e
            .map(
              (e) =>
                `C ${e - 49} 137 ${e - 45} 101 ${e - 24} 99 C ${e + 3} 96 ${e + 36} 114 ${e + 36} 139 C ${e + 36} 160 ${e + 16} 175 ${e - 2} 168`,
            )
            .join(` `);
        return `M 6 140 C ${Math.max(6, t - 84)} 140 ${Math.max(12, t - 64)} 139 ${t - 49} 137 ${n} C 327 161 343 141 354 141`;
      }),
      (H = (e, t) => {
        let n = e + t * 17,
          r = e + t * 40;
        return `M ${n} 117 C ${n + t * 8} 100 ${r - t * 8} 81 ${r} 73`;
      }),
      (U = (e, t) => {
        let n = e + t * 13,
          r = e + t * 29;
        return `M ${n} 114 C ${n + t * 6} 100 ${r - t * 7} 82 ${r} 74`;
      }),
      (W = ({ open: e }) => {
        let t = e ? [22, 52, 82] : [34, 52, 70],
          n = e
            ? `M 3 56 C 8 55 10 52 12 47 C 15 25 32 24 35 44 C 37 57 48 58 50 46 C 53 24 69 24 72 45 C 74 56 86 60 97 54`
            : `M 3 58 C 17 58 21 56 24 50 C 26 30 42 29 43 46 C 44 32 58 29 61 46 C 62 32 78 30 80 49 C 82 57 89 59 97 58`;
        return (0, L.jsxs)(`svg`, {
          className: F.drawing,
          viewBox: `0 0 100 92`,
          "aria-hidden": `true`,
          children: [
            (0, L.jsx)(y, {
              path: n,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: 6,
            }),
            t.map((t) =>
              (0, L.jsxs)(
                `g`,
                {
                  children: [
                    (0, L.jsx)(`circle`, {
                      cx: t,
                      cy: e ? 45 : 47,
                      r: e ? 10 : 11,
                      fill: `var(--learning-block-accent-surface)`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: 2.5,
                    }),
                    e
                      ? (0, L.jsxs)(L.Fragment, {
                          children: [
                            (0, L.jsx)(_, {
                              from: { x: t - 5, y: 36 },
                              to: { x: t - 9, y: 27 },
                              color: `var(--learning-block-color-companion)`,
                              strokeWidth: 2,
                            }),
                            (0, L.jsx)(`rect`, {
                              x: t - 12,
                              y: 23,
                              width: 7,
                              height: 7,
                              rx: 1,
                              transform: `rotate(45 ${t - 8.5} 26.5)`,
                              fill: `var(--learning-block-accent)`,
                            }),
                          ],
                        })
                      : null,
                  ],
                },
                t,
              ),
            ),
            e
              ? (0, L.jsxs)(L.Fragment, {
                  children: [
                    (0, L.jsx)(_, {
                      from: { x: 24, y: 74 },
                      to: { x: 91, y: 74 },
                      variant: `roundedArrowAccent`,
                      strokeWidth: 3,
                    }),
                    (0, L.jsx)(_, {
                      from: { x: 39, y: 82 },
                      to: { x: 92, y: 82 },
                      variant: `roundedArrowAccent`,
                      strokeWidth: 3,
                    }),
                  ],
                })
              : (0, L.jsxs)(L.Fragment, {
                  children: [
                    [27, 35, 43, 51].map((e) =>
                      (0, L.jsx)(
                        `circle`,
                        {
                          cx: e,
                          cy: 26,
                          r: 4,
                          fill: `var(--learning-block-color-secondary)`,
                        },
                        e,
                      ),
                    ),
                    (0, L.jsx)(_, {
                      from: { x: 21, y: 77 },
                      to: { x: 79, y: 77 },
                      variant: `guideDashed`,
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: 2.5,
                      opacity: 0.65,
                    }),
                  ],
                }),
          ],
        });
      }),
      (G = ({ className: e, compact: t, open: n }) => {
        let r = t
            ? n
              ? [57, 142, 227, 312]
              : [96, 152, 208, 264]
            : n
              ? [88, 267, 446, 624]
              : [240, 318, 396, 474],
          i = t ? V(r) : B(r),
          a = t ? 134 : 140,
          o = t ? 28 : 34,
          s = t ? 29 : 40,
          c = t
            ? [
                { x: 67, y: 105, targetX: 76, targetY: 112 },
                { x: 84, y: 89, targetX: 89, targetY: 100 },
                { x: 104, y: 88, targetX: 104, targetY: 99 },
                { x: 122, y: 99, targetX: 117, targetY: 108 },
              ]
            : [
                { x: 202, y: 104, targetX: 215, targetY: 111 },
                { x: 219, y: 86, targetX: 227, targetY: 98 },
                { x: 244, y: 84, targetX: 244, targetY: 97 },
                { x: 270, y: 95, targetX: 263, targetY: 105 },
              ],
          l = t
            ? n
              ? `translate(68 23)`
              : `translate(12 29)`
            : n
              ? `translate(170 24)`
              : `translate(92 33)`,
          u = t
            ? [
                { fromX: 146, toX: 237, y: 172 },
                { fromX: 169, toX: 280, y: 184 },
                { fromX: 194, toX: 329, y: 196 },
              ]
            : [
                { fromX: 286, toX: 496, y: 202 },
                { fromX: 324, toX: 571, y: 214 },
                { fromX: 366, toX: 649, y: 226 },
              ];
        return (0, L.jsxs)(`svg`, {
          className: e,
          viewBox: t ? `0 0 360 205` : `0 0 720 235`,
          "aria-hidden": `true`,
          children: [
            (0, L.jsx)(y, {
              path: i,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: t ? 11 : 13,
            }),
            r.map((e, r) =>
              (0, L.jsxs)(
                `g`,
                {
                  children: [
                    (0, L.jsx)(`circle`, {
                      cx: e,
                      cy: a,
                      r: o,
                      fill: `var(--learning-block-accent-surface)`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: 3,
                    }),
                    (0, L.jsx)(`path`, {
                      d: `M ${e - o * 0.62} ${a - 3} Q ${e} ${a - 17} ${e + o * 0.62} ${a - 3} M ${e - o * 0.6} ${a + 9} Q ${e} ${a + 18} ${e + o * 0.6} ${a + 9} M ${e} ${a - o + 5} Q ${e - 5} ${a - 1} ${e} ${a + o - 6}`,
                      fill: `none`,
                      stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeLinecap: `round`,
                      strokeWidth: 2.5,
                    }),
                    [-1, 1].map((i) =>
                      (0, L.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, L.jsx)(y, {
                              path: t ? U(e, i) : H(e, i),
                              color: `var(--learning-block-color-companion)`,
                              strokeWidth: 3,
                            }),
                            n
                              ? (0, L.jsx)(`rect`, {
                                  x: e + i * s - (t ? 6 : 7),
                                  y: t ? 68 : 66,
                                  width: t ? 12 : 14,
                                  height: t ? 12 : 14,
                                  rx: 2,
                                  transform: `rotate(45 ${e + i * s} ${t ? 74 : 73})`,
                                  fill: `var(--learning-block-accent)`,
                                })
                              : null,
                          ],
                        },
                        `${r}-${i}`,
                      ),
                    ),
                  ],
                },
                e,
              ),
            ),
            (0, L.jsx)(y, {
              path: i,
              color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 3,
              opacity: 0.85,
            }),
            (0, L.jsx)(y, {
              path: i,
              color: `var(--learning-block-color-secondary)`,
              strokeWidth: t ? 7 : 8,
              pathLength: 100,
              dashArray: n ? `16 84` : `19 81`,
              strokeDashoffset: n ? -13 : -17,
            }),
            n
              ? null
              : c.map(({ targetX: e, targetY: n, x: r, y: i }) =>
                  (0, L.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, L.jsx)(_, {
                          from: { x: r, y: i + 6 },
                          to: { x: e, y: n },
                          color: `var(--learning-block-color-secondary)`,
                          strokeWidth: 2,
                        }),
                        (0, L.jsx)(`circle`, {
                          cx: r,
                          cy: i,
                          r: t ? 6 : 7,
                          fill: `var(--learning-block-color-secondary)`,
                          stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          strokeWidth: 2,
                        }),
                      ],
                    },
                    r,
                  ),
                ),
            (0, L.jsxs)(`g`, {
              transform: l,
              children: [
                (0, L.jsx)(`path`, {
                  d: `M 0 25 C 4 7 19 2 32 6 C 46 2 62 11 63 25 L 58 39 H 5 Z`,
                  fill: `var(--learning-block-color-secondary)`,
                  opacity: n ? 0.96 : 0.72,
                }),
                [15, 31, 47].map((e, t) =>
                  (0, L.jsx)(
                    `circle`,
                    {
                      cx: e,
                      cy: t === 1 ? 19 : 24,
                      r: 4,
                      fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    },
                    e,
                  ),
                ),
              ],
            }),
            n
              ? (0, L.jsx)(_, {
                  from: { x: t ? 99 : 202, y: 64 },
                  to: { x: t ? 99 : 202, y: t ? 131 : 135 },
                  variant: `roundedArrowAccent`,
                  strokeWidth: 4,
                  arrowHeadLength: 9,
                  arrowHeadHalfWidth: 7,
                })
              : (0, L.jsxs)(L.Fragment, {
                  children: [
                    (0, L.jsx)(_, {
                      from: { x: t ? 67 : 149, y: 70 },
                      to: { x: t ? 79 : 188, y: 98 },
                      variant: `guideDashed`,
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: 3,
                      opacity: 0.75,
                    }),
                    (0, L.jsx)(_, {
                      from: { x: t ? 78 : 186, y: 84 },
                      to: { x: t ? 96 : 204, y: 102 },
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: 4,
                    }),
                    (0, L.jsx)(_, {
                      from: { x: t ? 96 : 204, y: 84 },
                      to: { x: t ? 78 : 186, y: 102 },
                      color: `var(--learning-block-color-secondary)`,
                      strokeWidth: 4,
                    }),
                  ],
                }),
            n
              ? u.map(({ fromX: e, toX: t, y: n }) =>
                  (0, L.jsx)(
                    _,
                    {
                      from: { x: e, y: n },
                      to: { x: t, y: n },
                      variant: `roundedArrowAccent`,
                      strokeWidth: 4,
                      arrowHeadLength: 9,
                      arrowHeadHalfWidth: 6,
                    },
                    n,
                  ),
                )
              : (0, L.jsx)(_, {
                  from: { x: t ? 142 : 292, y: t ? 193 : 216 },
                  to: { x: t ? 218 : 408, y: t ? 193 : 216 },
                  variant: `guideDashed`,
                  color: `var(--learning-block-color-secondary)`,
                  strokeWidth: 3,
                  opacity: 0.65,
                }),
          ],
        });
      }),
      (K = ({ presentationMode: e = `standard`, values: r }) => {
        let a = i(),
          o = z(r.chromatinState) === 1,
          s = e === `thumbnail`,
          c = a.formatMessage(
            t(
              o
                ? {
                    id: `learningBlock.epigenetics.visualAria.open`,
                    defaultMessage: `Open chromatin: acetylated histone tails and widely spaced nucleosomes expose the promoter. Transcription factors and RNA polymerase can bind, producing abundant mRNA from the same unchanged gene.`,
                  }
                : {
                    id: `learningBlock.epigenetics.visualAria.closed`,
                    defaultMessage: `Closed chromatin: methyl marks at the promoter and closely packed nucleosomes restrict access. Transcription factors and RNA polymerase cannot reach the promoter, so the same unchanged gene produces little or no mRNA.`,
                  },
            ),
          );
        return s
          ? (0, L.jsx)(`section`, {
              "data-learning-block-wide-width": `full`,
              className: `${F.root} ${F.thumbnail} text-token-text-primary`,
              "aria-label": c,
              role: `img`,
              children: (0, L.jsx)(W, { open: o }),
            })
          : (0, L.jsxs)(`section`, {
              "data-learning-block-wide-width": `full`,
              className: `${F.root} text-token-text-primary`,
              "aria-label": c,
              role: `img`,
              children: [
                (0, L.jsxs)(`div`, {
                  className: F.header,
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-primary text-xs font-semibold`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.epigenetics.sameGene`,
                        defaultMessage: `Same gene · DNA sequence unchanged`,
                      }),
                    }),
                    (0, L.jsx)(`span`, {
                      className: `${F.sequence} text-xs`,
                      children: `5′—ATG CCG TCA GGA—3′`,
                    }),
                  ],
                }),
                (0, L.jsxs)(`div`, {
                  className: `relative min-w-0`,
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `${F.machinery} text-xs`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.epigenetics.machinery`,
                        defaultMessage: `{open, select, true {TF + RNA polymerase · bound} other {TF + RNA polymerase · blocked}}`,
                        values: { open: String(o) },
                      }),
                    }),
                    (0, L.jsx)(G, {
                      className: `${F.drawing} ${F.desktopDrawing}`,
                      compact: !1,
                      open: o,
                    }),
                    (0, L.jsx)(G, {
                      className: `${F.drawing} ${F.compactDrawing}`,
                      compact: !0,
                      open: o,
                    }),
                  ],
                }),
                (0, L.jsxs)(`div`, {
                  className: F.labels,
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-xs`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.epigenetics.promoter`,
                        defaultMessage: `Promoter · CpG region`,
                      }),
                    }),
                    (0, L.jsx)(`span`, {
                      className: `${F.gene} text-xs`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.epigenetics.gene`,
                        defaultMessage: `Gene body → mRNA`,
                      }),
                    }),
                  ],
                }),
                (0, L.jsxs)(`div`, {
                  className: F.legend,
                  children: [
                    (0, L.jsxs)(`span`, {
                      className: `${F.key} text-xs`,
                      children: [
                        (0, L.jsx)(`span`, { className: F.histoneKey }),
                        (0, L.jsx)(n, {
                          id: `learningBlock.epigenetics.histone`,
                          defaultMessage: `Histone + tail`,
                        }),
                      ],
                    }),
                    o
                      ? (0, L.jsxs)(`span`, {
                          className: `${F.key} text-xs`,
                          children: [
                            (0, L.jsx)(`span`, { className: F.diamond }),
                            (0, L.jsx)(n, {
                              id: `learningBlock.epigenetics.acetyl`,
                              defaultMessage: `Histone acetyl mark`,
                            }),
                          ],
                        })
                      : (0, L.jsxs)(`span`, {
                          className: `${F.key} text-xs`,
                          children: [
                            (0, L.jsx)(`span`, { className: F.dot }),
                            (0, L.jsx)(n, {
                              id: `learningBlock.epigenetics.methyl`,
                              defaultMessage: `Promoter DNA methyl mark`,
                            }),
                          ],
                        }),
                  ],
                }),
              ],
            });
      }),
      (q = ({ values: e }) => {
        let t = z(e.chromatinState) === 1;
        return (0, L.jsx)(d, {
          children: (0, L.jsx)(l, {
            content: (0, L.jsx)(n, {
              id: `learningBlock.epigenetics.caption`,
              defaultMessage: `{open, select, true {Acetylated histones expose the promoter: the same gene produces mRNA} other {Methylated promoter and tight packing: little or no mRNA is produced}}`,
              values: { open: String(t) },
            }),
          }),
        });
      }),
      (J = ({ setValues: e, values: r }) => {
        let a = i(),
          s = z(r.chromatinState),
          c = R.map((e) => ({
            ...e,
            label: a.formatMessage(
              e.value === 0
                ? t({
                    id: `learningBlock.epigenetics.option.closed`,
                    defaultMessage: `Closed / repressed`,
                  })
                : t({
                    id: `learningBlock.epigenetics.option.open`,
                    defaultMessage: `Open / active`,
                  }),
            ),
          }));
        return (0, L.jsx)(u, {
          screenReaderContent: (0, L.jsx)(n, {
            id: `learningBlock.epigenetics.controlsDescription`,
            defaultMessage: `Select a chromatin state to compare chemical marks, nucleosome spacing, promoter access, and transcriptional output for the same gene.`,
          }),
          children: (0, L.jsx)(h, {
            inputs: [
              {
                ariaLabel: a.formatMessage({
                  id: `learningBlock.epigenetics.controlLabel`,
                  defaultMessage: `Chromatin state`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: s,
                options: c,
                optionLabelFormat: `text`,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, chromatinState: z(t) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
Y();
export { q as Caption, J as Controls, K as Visualization };
//# sourceMappingURL=visualization-c23503bec305.js.map
