import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as ee,
  t as te,
} from "./control-panel-8a714d48e044.js";
import { o as ne, r as re } from "./input-selector-0899bf1ff342.js";
import { r as ie, t as ae } from "./input-selector-group-55b516b8b3e2.js";
import { i as oe, r as u } from "./learning-block-stroke-9948196f3e51.js";
import { n as se, t as d } from "./learning-block-path-6cee608f096f.js";
var f, p;
function ce() {
  return (ce = e(() => {
    ((f = (e, t) => {
      switch (e) {
        case `A`:
          return t === `DNA` ? `T` : `U`;
        case `C`:
          return `G`;
        case `G`:
          return `C`;
        case `T`:
        case `U`:
          return `A`;
      }
    }),
      (p = (e) => {
        let t = e.molecule === `RNA` ? `RNA` : `DNA`,
          n = e.selectedBase,
          r =
            t === `DNA` && n === `U`
              ? `T`
              : t === `RNA` && n === `T`
                ? `U`
                : [`A`, `C`, `G`, `T`, `U`].includes(n)
                  ? n
                  : `A`,
          i = [`G`, r, `C`, `A`],
          a = i.map((e) => f(e, t)),
          o = t === `RNA` ? [...i, ...a.slice().reverse()] : i;
        return {
          molecule: t,
          selectedBase: r,
          complement: f(r, t),
          hydrogenBonds: r === `C` || r === `G` ? 3 : 2,
          sequence: i,
          complements: a,
          strandSequence: o,
        };
      }));
  }))();
}
var m,
  h,
  g,
  _,
  v,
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
  le,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G;
function ue() {
  return (ue = e(() => {
    ((m = `_root_1mk01_1`),
      (h = `_unit_1mk01_12`),
      (g = `_unitGeometry_1mk01_20`),
      (_ = `_strandGeometry_1mk01_21`),
      (v = `_thumbnailGeometry_1mk01_22`),
      (y = `_phosphateShape_1mk01_33`),
      (b = `_sugarShape_1mk01_44`),
      (x = `_phosphate_1mk01_33`),
      (S = `_sugarMark_1mk01_75`),
      (C = `_unitBase_1mk01_85`),
      (w = `_unitLabels_1mk01_104`),
      (T = `_strand_1mk01_21`),
      (E = `_strandTitle_1mk01_140`),
      (D = `_strandDiagram_1mk01_148`),
      (O = `_end_1mk01_156`),
      (k = `_endLeftTop_1mk01_161`),
      (A = `_endLeftBottom_1mk01_166`),
      (j = `_endRightTop_1mk01_171`),
      (M = `_endRightBottom_1mk01_176`),
      (N = `_rows_1mk01_181`),
      (P = `_row_1mk01_181`),
      (F = `_baseLeft_1mk01_197`),
      (I = `_baseRight_1mk01_198`),
      (L = `_bondSpace_1mk01_217`),
      (le = `_active_1mk01_221`),
      (R = `_thumbnail_1mk01_22`),
      (z = `_thumbnailDiagram_1mk01_236`),
      (B = `_thumbnailRows_1mk01_242`),
      (V = `_thumbnailPair_1mk01_251`),
      (H = `_thumbnailBase_1mk01_258`),
      (U = `_thumbnailBondSpace_1mk01_269`),
      (W = `_strandSugarShape_1mk01_292`),
      (G = {
        root: m,
        unit: h,
        unitGeometry: g,
        strandGeometry: _,
        thumbnailGeometry: v,
        phosphateShape: y,
        sugarShape: b,
        phosphate: x,
        sugarMark: S,
        unitBase: C,
        unitLabels: w,
        strand: T,
        strandTitle: E,
        strandDiagram: D,
        end: O,
        endLeftTop: k,
        endLeftBottom: A,
        endRightTop: j,
        endRightBottom: M,
        rows: N,
        row: P,
        baseLeft: F,
        baseRight: I,
        bondSpace: L,
        active: le,
        thumbnail: R,
        thumbnailDiagram: z,
        thumbnailRows: B,
        thumbnailPair: V,
        thumbnailBase: H,
        thumbnailBondSpace: U,
        strandSugarShape: W,
      }));
  }))();
}
var K, q, de, J, Y, X, fe, pe, me, Z, Q, he, ge, $, _e;
function ve() {
  return (ve = e(() => {
    (s(),
      i(),
      n(),
      c(),
      ne(),
      ie(),
      se(),
      oe(),
      ce(),
      ue(),
      (K = a()),
      (q = [25, 60, 95, 130]),
      (de = [8, 43, 78, 113]),
      (J = [43, 78, 113, 148]),
      (Y = (e, t) =>
        t === `DNA`
          ? e.formatMessage({
              id: `learningBlock.nucleotidesDnaAndRna.molecule.dna`,
              defaultMessage: `DNA`,
            })
          : e.formatMessage({
              id: `learningBlock.nucleotidesDnaAndRna.molecule.rna`,
              defaultMessage: `RNA`,
            })),
      (X = (e, t) => {
        switch (t) {
          case `A`:
            return e.formatMessage({
              id: `learningBlock.nucleotidesDnaAndRna.base.adenine`,
              defaultMessage: `Adenine`,
            });
          case `C`:
            return e.formatMessage({
              id: `learningBlock.nucleotidesDnaAndRna.base.cytosine`,
              defaultMessage: `Cytosine`,
            });
          case `G`:
            return e.formatMessage({
              id: `learningBlock.nucleotidesDnaAndRna.base.guanine`,
              defaultMessage: `Guanine`,
            });
          case `T`:
            return e.formatMessage({
              id: `learningBlock.nucleotidesDnaAndRna.base.thymine`,
              defaultMessage: `Thymine`,
            });
          case `U`:
            return e.formatMessage({
              id: `learningBlock.nucleotidesDnaAndRna.base.uracil`,
              defaultMessage: `Uracil`,
            });
        }
      }),
      (fe = (e) =>
        re([
          { value: 0, label: Y(e, `DNA`) },
          { value: 1, label: Y(e, `RNA`) },
        ])),
      (pe = (e, t) =>
        re([
          { value: 0, label: `A`, ariaLabel: X(e, `A`) },
          { value: 1, label: `C`, ariaLabel: X(e, `C`) },
          { value: 2, label: `G`, ariaLabel: X(e, `G`) },
          {
            value: 3,
            label: t === `DNA` ? `T` : `U`,
            ariaLabel: X(e, t === `DNA` ? `T` : `U`),
          },
        ])),
      (me = (e) => (e === `A` ? 0 : e === `C` ? 1 : e === `G` ? 2 : 3)),
      (Z = (e, t) =>
        `${e},${t - 12} ${e + 18},${t - 4} ${e + 12},${t + 12} ${e - 12},${t + 12} ${e - 18},${t - 4}`),
      (Q = (e, t) =>
        `${e},${t - 7} ${e + 8},${t - 2} ${e + 6},${t + 7} ${e - 6},${t + 7} ${e - 8},${t - 2}`),
      (he = ({ complement: e, molecule: n, selectedBase: r }) => {
        let i = r === `G` ? `A` : `G`,
          a = [
            { base: r, partner: e, selected: !0 },
            {
              base: i,
              partner: i === `G` ? `C` : n === `DNA` ? `T` : `U`,
              selected: !1,
            },
          ];
        return (0, K.jsxs)(`div`, {
          "aria-hidden": !0,
          className: G.thumbnailDiagram,
          children: [
            (0, K.jsxs)(`svg`, {
              className: G.thumbnailGeometry,
              viewBox: `0 0 80 80`,
              children: [
                (0, K.jsx)(d, {
                  path: `M11 13 L21 27 L11 42 L21 57`,
                  color: `var(--learning-block-color-secondary)`,
                  strokeWidth: 2,
                  variant: `solidNeutral`,
                }),
                (0, K.jsx)(d, {
                  path:
                    n === `DNA`
                      ? `M59 27 L69 42 L59 57 L69 70`
                      : `M59 27 L69 42 L59 57 Q59 71 40 71 Q21 71 21 57`,
                  color: `var(--learning-block-color-secondary)`,
                  strokeWidth: 2,
                  variant: `solidNeutral`,
                }),
                [13, 42].map((e) =>
                  (0, K.jsx)(
                    `circle`,
                    { className: G.phosphateShape, cx: 11, cy: e, r: 5 },
                    `l-${e}`,
                  ),
                ),
                (n === `DNA` ? [42, 70] : [42]).map((e) =>
                  (0, K.jsx)(
                    `circle`,
                    { className: G.phosphateShape, cx: 69, cy: e, r: 5 },
                    `r-${e}`,
                  ),
                ),
                n === `RNA`
                  ? (0, K.jsx)(`circle`, {
                      className: G.phosphateShape,
                      cx: 40,
                      cy: 71,
                      r: 5,
                    })
                  : null,
                [27, 57].map((e) =>
                  (0, K.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, K.jsx)(`polygon`, {
                          className: G.sugarShape,
                          points: Q(21, e),
                        }),
                        (0, K.jsx)(`polygon`, {
                          className: G.sugarShape,
                          points: Q(59, e),
                        }),
                        (0, K.jsx)(u, {
                          color: `var(--learning-block-color-companion)`,
                          from: { x: 25, y: e },
                          strokeWidth: 1.5,
                          to: { x: 29, y: e },
                          variant: `solidNeutral`,
                        }),
                        (0, K.jsx)(u, {
                          color: `var(--text-secondary)`,
                          dashArray: `1 2`,
                          from: { x: 38, y: e },
                          opacity: 0.8,
                          strokeWidth: 1,
                          to: { x: 42, y: e },
                          variant: `guideDashed`,
                        }),
                        (0, K.jsx)(u, {
                          color: `var(--learning-block-color-companion)`,
                          from: { x: 51, y: e },
                          strokeWidth: 1.5,
                          to: { x: 55, y: e },
                          variant: `solidNeutral`,
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              ],
            }),
            (0, K.jsx)(`div`, {
              className: G.thumbnailRows,
              children: a.map(({ base: e, partner: n, selected: r }) =>
                (0, K.jsxs)(
                  `span`,
                  {
                    className: G.thumbnailPair,
                    children: [
                      (0, K.jsx)(`span`, {
                        className: t(
                          G.thumbnailBase,
                          r && G.active,
                          `text-xs font-semibold`,
                        ),
                        children: e,
                      }),
                      (0, K.jsx)(`span`, { className: G.thumbnailBondSpace }),
                      (0, K.jsx)(`span`, {
                        className: t(
                          G.thumbnailBase,
                          r && G.active,
                          `text-xs font-semibold`,
                        ),
                        children: n,
                      }),
                    ],
                  },
                  `${e}-${n}`,
                ),
              ),
            }),
          ],
        });
      }),
      (ge = ({ presentationMode: e, values: n }) => {
        let i = r(),
          a = p(n),
          o = e === `thumbnail`,
          s =
            a.molecule === `DNA`
              ? i.formatMessage({
                  id: `learningBlock.nucleotidesDnaAndRna.sugar.deoxyribose`,
                  defaultMessage: `Deoxyribose`,
                })
              : i.formatMessage({
                  id: `learningBlock.nucleotidesDnaAndRna.sugar.ribose`,
                  defaultMessage: `Ribose`,
                }),
          c =
            a.molecule === `DNA`
              ? i.formatMessage({
                  id: `learningBlock.nucleotidesDnaAndRna.strand.dna`,
                  defaultMessage: `Antiparallel DNA strands`,
                })
              : i.formatMessage({
                  id: `learningBlock.nucleotidesDnaAndRna.strand.rna`,
                  defaultMessage: `One RNA strand · local pairing`,
                }),
          l = i.formatMessage(
            {
              id: `learningBlock.nucleotidesDnaAndRna.visual.aria`,
              defaultMessage: `{molecule} nucleotide with phosphate, {sugar}, and {base}. The highlighted {letter} pairs with {partner}. Directional sequence {sequence}. {organization}.`,
            },
            {
              molecule: Y(i, a.molecule),
              sugar: s,
              base: X(i, a.selectedBase),
              letter: a.selectedBase,
              partner: a.complement,
              sequence: a.strandSequence.join(`-`),
              organization: c,
            },
          );
        return o
          ? (0, K.jsx)(`div`, {
              "aria-label": l,
              className: G.thumbnail,
              role: `img`,
              children: (0, K.jsx)(he, {
                complement: a.complement,
                molecule: a.molecule,
                selectedBase: a.selectedBase,
              }),
            })
          : (0, K.jsxs)(`div`, {
              "aria-label": l,
              className: G.root,
              role: `img`,
              children: [
                (0, K.jsxs)(`div`, {
                  "aria-hidden": !0,
                  className: G.unit,
                  children: [
                    (0, K.jsxs)(`svg`, {
                      className: G.unitGeometry,
                      preserveAspectRatio: `none`,
                      viewBox: `0 0 600 58`,
                      children: [
                        (0, K.jsx)(u, {
                          color: `var(--learning-block-color-secondary)`,
                          from: { x: 75, y: 28 },
                          strokeWidth: 2,
                          to: { x: 207, y: 28 },
                          variant: `solidNeutral`,
                        }),
                        (0, K.jsx)(u, {
                          color: `var(--learning-block-color-companion)`,
                          from: { x: 243, y: 28 },
                          strokeWidth: 2,
                          to: { x: 332, y: 28 },
                          variant: `solidNeutral`,
                        }),
                        (0, K.jsx)(`polygon`, {
                          className: G.sugarShape,
                          points: Z(225, 28),
                        }),
                      ],
                    }),
                    (0, K.jsx)(`span`, {
                      className: t(G.phosphate, `text-xs font-semibold`),
                      children: `P`,
                    }),
                    (0, K.jsx)(`span`, {
                      className: t(G.sugarMark, `text-xs font-semibold`),
                      children: a.molecule === `DNA` ? `H` : `OH`,
                    }),
                    (0, K.jsxs)(`span`, {
                      className: t(G.unitBase, `text-xs font-semibold`),
                      children: [
                        (0, K.jsx)(`span`, { children: a.selectedBase }),
                        (0, K.jsx)(`span`, { children: X(i, a.selectedBase) }),
                      ],
                    }),
                    (0, K.jsxs)(`div`, {
                      className: t(G.unitLabels, `text-xs`),
                      children: [
                        (0, K.jsx)(`span`, {
                          children: i.formatMessage({
                            id: `learningBlock.nucleotidesDnaAndRna.label.phosphate`,
                            defaultMessage: `Phosphate`,
                          }),
                        }),
                        (0, K.jsx)(`span`, {
                          children: i.formatMessage(
                            {
                              id: `learningBlock.nucleotidesDnaAndRna.label.sugar`,
                              defaultMessage: `{sugar} · 2′ {group}`,
                            },
                            {
                              sugar: s,
                              group: a.molecule === `DNA` ? `H` : `OH`,
                            },
                          ),
                        }),
                        (0, K.jsx)(`span`, {
                          children: i.formatMessage({
                            id: `learningBlock.nucleotidesDnaAndRna.label.base`,
                            defaultMessage: `Nitrogenous base`,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, K.jsxs)(`div`, {
                  "aria-hidden": !0,
                  className: G.strand,
                  children: [
                    (0, K.jsx)(`span`, {
                      className: t(G.strandTitle, `text-xs font-semibold`),
                      children: c,
                    }),
                    (0, K.jsxs)(`div`, {
                      className: G.strandDiagram,
                      children: [
                        (0, K.jsxs)(`svg`, {
                          className: G.strandGeometry,
                          preserveAspectRatio: `none`,
                          viewBox: `0 0 600 168`,
                          children: [
                            (0, K.jsx)(d, {
                              path: `M104 8 L150 25 L104 43 L150 60 L104 78 L150 95 L104 113 L150 130 L150 151`,
                              color: `var(--learning-block-color-secondary)`,
                              strokeWidth: 2.5,
                              variant: `solidNeutral`,
                            }),
                            (0, K.jsx)(d, {
                              path:
                                a.molecule === `DNA`
                                  ? `M450 8 L450 25 L496 43 L450 60 L496 78 L450 95 L496 113 L450 130 L496 148 L496 160`
                                  : `M450 8 L450 25 L496 43 L450 60 L496 78 L450 95 L496 113 L450 130 Q450 160 300 160 Q150 160 150 130`,
                              color: `var(--learning-block-color-secondary)`,
                              strokeWidth: 2.5,
                              variant: `solidNeutral`,
                            }),
                            de.map((e) =>
                              (0, K.jsx)(
                                `ellipse`,
                                {
                                  className: G.phosphateShape,
                                  cx: 104,
                                  cy: e,
                                  rx: 18,
                                  ry: 9,
                                },
                                `left-${e}`,
                              ),
                            ),
                            (a.molecule === `DNA` ? J : J.slice(0, 3)).map(
                              (e) =>
                                (0, K.jsx)(
                                  `ellipse`,
                                  {
                                    className: G.phosphateShape,
                                    cx: 496,
                                    cy: e,
                                    rx: 18,
                                    ry: 9,
                                  },
                                  `right-${e}`,
                                ),
                            ),
                            a.molecule === `RNA`
                              ? (0, K.jsx)(`ellipse`, {
                                  className: G.phosphateShape,
                                  cx: 300,
                                  cy: 160,
                                  rx: 16,
                                  ry: 8,
                                })
                              : null,
                            q.map((e, n) => {
                              let r =
                                a.sequence[n] === `C` || a.sequence[n] === `G`
                                  ? [-4, 0, 4]
                                  : [-3, 3];
                              return (0, K.jsxs)(
                                `g`,
                                {
                                  children: [
                                    (0, K.jsx)(`polygon`, {
                                      className: t(
                                        G.sugarShape,
                                        G.strandSugarShape,
                                      ),
                                      points: Z(150, e),
                                    }),
                                    (0, K.jsx)(`polygon`, {
                                      className: t(
                                        G.sugarShape,
                                        G.strandSugarShape,
                                      ),
                                      points: Z(450, e),
                                    }),
                                    (0, K.jsx)(u, {
                                      color: `var(--learning-block-color-companion)`,
                                      from: { x: 160, y: e },
                                      strokeWidth: 2,
                                      to: { x: 215, y: e },
                                      variant: `solidNeutral`,
                                    }),
                                    (0, K.jsx)(u, {
                                      color: `var(--learning-block-color-companion)`,
                                      from: { x: 385, y: e },
                                      strokeWidth: 2,
                                      to: { x: 440, y: e },
                                      variant: `solidNeutral`,
                                    }),
                                    r.map((t) =>
                                      (0, K.jsx)(
                                        u,
                                        {
                                          color: `var(--text-secondary)`,
                                          dashArray: `2 3`,
                                          from: { x: 291, y: e + t },
                                          opacity: 0.85,
                                          strokeWidth: 1.5,
                                          to: { x: 309, y: e + t },
                                          variant: `guideDashed`,
                                        },
                                        t,
                                      ),
                                    ),
                                  ],
                                },
                                e,
                              );
                            }),
                          ],
                        }),
                        (0, K.jsx)(`span`, {
                          className: t(
                            G.end,
                            G.endLeftTop,
                            `text-xs font-semibold`,
                          ),
                          children: `5′`,
                        }),
                        a.molecule === `DNA`
                          ? (0, K.jsx)(`span`, {
                              className: t(
                                G.end,
                                G.endLeftBottom,
                                `text-xs font-semibold`,
                              ),
                              children: `3′`,
                            })
                          : null,
                        (0, K.jsx)(`span`, {
                          className: t(
                            G.end,
                            G.endRightTop,
                            `text-xs font-semibold`,
                          ),
                          children: `3′`,
                        }),
                        a.molecule === `DNA`
                          ? (0, K.jsx)(`span`, {
                              className: t(
                                G.end,
                                G.endRightBottom,
                                `text-xs font-semibold`,
                              ),
                              children: `5′`,
                            })
                          : null,
                        (0, K.jsx)(`div`, {
                          className: G.rows,
                          children: a.sequence.map((e, n) =>
                            (0, K.jsxs)(
                              `span`,
                              {
                                className: G.row,
                                style: { top: `${(q[n] / 168) * 100}%` },
                                children: [
                                  (0, K.jsx)(`span`, {
                                    className: t(
                                      G.baseLeft,
                                      n === 1 && G.active,
                                      `text-xs font-semibold`,
                                    ),
                                    children: e,
                                  }),
                                  (0, K.jsx)(`span`, {
                                    className: G.bondSpace,
                                  }),
                                  (0, K.jsx)(`span`, {
                                    className: t(
                                      G.baseRight,
                                      n === 1 && G.active,
                                      `text-xs font-semibold`,
                                    ),
                                    children: a.complements[n],
                                  }),
                                ],
                              },
                              `${n}-${e}`,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      ($ = ({ setValues: e, values: t }) => {
        let n = r(),
          i = p(t),
          a = o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE;
        return (0, K.jsx)(ee, {
          children: (0, K.jsx)(ae, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: i.molecule === `DNA` ? 0 : 1,
                options: fe(n),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.nucleotidesDnaAndRna.control.molecule.aria`,
                  defaultMessage: `Select DNA or RNA`,
                }),
                onChange: (t) =>
                  e((e) => ({ ...e, molecule: t === 0 ? `DNA` : `RNA` }), a),
              },
              {
                min: 0,
                max: 3,
                step: 1,
                value: me(i.selectedBase),
                options: pe(n, i.molecule),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.nucleotidesDnaAndRna.control.base.aria`,
                  defaultMessage: `Select the highlighted base`,
                }),
                onChange: (t) => {
                  let n =
                    i.molecule === `DNA`
                      ? [`A`, `C`, `G`, `T`]
                      : [`A`, `C`, `G`, `U`];
                  e((e) => ({ ...e, selectedBase: n[t] ?? `A` }), a);
                },
              },
            ],
          }),
        });
      }),
      (_e = ({ values: e }) => {
        let t = r(),
          n = p(e);
        return (0, K.jsx)(te, {
          children: (0, K.jsx)(l, {
            content: t.formatMessage(
              {
                id: `learningBlock.nucleotidesDnaAndRna.caption`,
                defaultMessage: `{base} pairs with {partner} using {count, plural, one {# hydrogen bond} other {# hydrogen bonds}}`,
              },
              {
                base: X(t, n.selectedBase),
                partner: X(t, n.complement),
                count: n.hydrogenBonds,
              },
            ),
          }),
        });
      }));
  }))();
}
ve();
export { _e as Caption, $ as Controls, ge as Visualization };
//# sourceMappingURL=visualization-bbea70e115b7.js.map
