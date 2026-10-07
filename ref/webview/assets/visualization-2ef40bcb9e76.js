import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import {
  a as s,
  n as c,
  r as l,
  t as ee,
} from "./control-panel-8a714d48e044.js";
import { o as te, r as ne } from "./input-selector-0899bf1ff342.js";
import {
  n as u,
  r as re,
  t as ie,
} from "./input-selector-group-55b516b8b3e2.js";
import { i as ae, r as d } from "./learning-block-stroke-9948196f3e51.js";
import { n as oe, t as se } from "./learning-block-path-6cee608f096f.js";
var f, p;
function m() {
  return (m = e(() => {
    ((f = (e, t, n) =>
      Math.max(0, Math.min(n, Math.round(Number.isFinite(e) ? e : t)))),
      (p = (e) => ({
        view: f(e.view, 1, 2),
        skip: f(e.spliceChoice, 0, 1) === 1,
      })));
  }))();
}
var h,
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
  ce,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H;
function U() {
  return (U = e(() => {
    ((h = `_root_y7l94_1`),
      (g = `_rowTitle_y7l94_26`),
      (_ = `_rowName_y7l94_35`),
      (v = `_rowHint_y7l94_42`),
      (y = `_selectionCue_y7l94_47`),
      (b = `_orientation_y7l94_53`),
      (x = `_track_y7l94_59`),
      (S = `_arcGrid_y7l94_60`),
      (C = `_arc_y7l94_60`),
      (w = `_arcOne_y7l94_79`),
      (T = `_arcTwo_y7l94_83`),
      (E = `_arcThree_y7l94_87`),
      (D = `_arcSkip_y7l94_91`),
      (O = `_exon_y7l94_99`),
      (k = `_exonMid_y7l94_112`),
      (A = `_exonSkipped_y7l94_116`),
      (j = `_coding_y7l94_122`),
      (M = `_utr_y7l94_123`),
      (ce = `_intron_y7l94_158`),
      (N = `_intronGuide_y7l94_166`),
      (P = `_intronLabel_y7l94_172`),
      (F = `_processArrow_y7l94_177`),
      (I = `_matureTrack_y7l94_184`),
      (L = `_exonWide_y7l94_197`),
      (R = `_cap_y7l94_201`),
      (z = `_tail_y7l94_210`),
      (B = `_endLabels_y7l94_217`),
      (V = `_compare_y7l94_223`),
      (H = {
        root: h,
        rowTitle: g,
        rowName: _,
        rowHint: v,
        selectionCue: y,
        orientation: b,
        track: x,
        arcGrid: S,
        arc: C,
        arcOne: w,
        arcTwo: T,
        arcThree: E,
        arcSkip: D,
        exon: O,
        exonMid: k,
        exonSkipped: A,
        coding: j,
        utr: M,
        intron: ce,
        intronGuide: N,
        intronLabel: P,
        processArrow: F,
        matureTrack: I,
        exonWide: L,
        cap: R,
        tail: z,
        endLabels: B,
        compare: V,
      }));
  }))();
}
var W, G, K, q, J, Y, X, Z, le, Q, $, ue, de;
function fe() {
  return (fe = e(() => {
    (a(),
      r(),
      s(),
      re(),
      te(),
      oe(),
      ae(),
      m(),
      U(),
      (W = o()),
      (G = t({
        primary: {
          id: `rna-processing.primary`,
          defaultMessage: `Primary transcript`,
        },
        processing: {
          id: `rna-processing.processing`,
          defaultMessage: `Processing`,
        },
        mature: { id: `rna-processing.mature`, defaultMessage: `Mature mRNA` },
        include: {
          id: `rna-processing.include`,
          defaultMessage: `Include middle exon`,
        },
        skip: { id: `rna-processing.skip`, defaultMessage: `Skip middle exon` },
        included: {
          id: `rna-processing.included`,
          defaultMessage: `E3 included`,
        },
        skipped: { id: `rna-processing.skipped`, defaultMessage: `E3 skipped` },
        preMrna: { id: `rna-processing.pre-mrna`, defaultMessage: `Pre-mRNA` },
        unchanged: {
          id: `rna-processing.unchanged`,
          defaultMessage: `same primary transcript`,
        },
        intron: { id: `rna-processing.intron`, defaultMessage: `I{number}` },
        exon: { id: `rna-processing.exon`, defaultMessage: `E{number}` },
        utr5: { id: `rna-processing.utr-5`, defaultMessage: `5′ UTR` },
        utr3: { id: `rna-processing.utr-3`, defaultMessage: `3′ UTR` },
        utr: { id: `rna-processing.utr`, defaultMessage: `UTR` },
        cap: { id: `rna-processing.cap`, defaultMessage: `5′ cap` },
        tail: { id: `rna-processing.tail`, defaultMessage: `poly-A tail` },
        includedProduct: {
          id: `rna-processing.included-product`,
          defaultMessage: `E1–E2–E3–E4`,
        },
        skippedProduct: {
          id: `rna-processing.skipped-product`,
          defaultMessage: `E1–E2–E4`,
        },
        viewControl: {
          id: `rna-processing.view-control`,
          defaultMessage: `Processing stage`,
        },
        spliceControl: {
          id: `rna-processing.splice-control`,
          defaultMessage: `Splice choice`,
        },
        instructions: {
          id: `rna-processing.instructions`,
          defaultMessage: `Move through the processing stages and choose whether the middle exon is included or skipped.`,
        },
        primaryTitle: {
          id: `rna-processing.primary-title`,
          defaultMessage: `Primary transcript`,
        },
        primaryBody: {
          id: `rna-processing.primary-body`,
          defaultMessage: `Four exons and three introns share one unchanged pre-mRNA.`,
        },
        processingTitle: {
          id: `rna-processing.processing-title`,
          defaultMessage: `Processing · {choice}`,
        },
        processingIncludeBody: {
          id: `rna-processing.processing-include-body`,
          defaultMessage: `Three introns leave; E1–E2–E3–E4 joins with a 5′ cap and poly-A tail.`,
        },
        processingSkipBody: {
          id: `rna-processing.processing-skip-body`,
          defaultMessage: `All three introns and E3 leave; E1–E2–E4 joins with a 5′ cap and poly-A tail.`,
        },
        matureTitle: {
          id: `rna-processing.mature-title`,
          defaultMessage: `Mature · {choice}`,
        },
        matureBody: {
          id: `rna-processing.mature-body`,
          defaultMessage: `Both protected isoforms keep exon order; only the skipped product lacks E3.`,
        },
        ariaPrimary: {
          id: `rna-processing.aria-primary`,
          defaultMessage: `Primary eukaryotic pre-mRNA oriented 5 prime to 3 prime with four exons, three introns, and untranslated regions in the terminal exons. Middle exon choice: {choice}.`,
        },
        ariaProcessing: {
          id: `rna-processing.aria-processing`,
          defaultMessage: `RNA processing diagram. The unchanged pre-mRNA is above a mature product with a 5 prime cap, retained exons {product}, terminal untranslated regions, and a 3 prime poly-A tail. Splice arcs connect the boundaries of the removed sequences.`,
        },
        ariaMature: {
          id: `rna-processing.aria-mature`,
          defaultMessage: `Mature mRNA comparison from the same pre-mRNA. One isoform contains exons 1, 2, 3, and 4; the other skips exon 3 and is shorter. Both have a 5 prime cap, terminal untranslated regions, and a 3 prime poly-A tail. Selected choice: {choice}.`,
        },
      })),
      (K = (e, t) => e.formatMessage(t ? G.skip : G.include)),
      (q = (e, t) => e.formatMessage(t ? G.skipped : G.included)),
      (J = ({ intl: e, number: t, utr: r, middle: i = !1, skipped: a = !1 }) =>
        (0, W.jsxs)(`div`, {
          className: n(
            H.exon,
            r && H.exonWide,
            i && H.exonMid,
            a && H.exonSkipped,
          ),
          children: [
            r === `5`
              ? (0, W.jsx)(`span`, {
                  className: n(H.utr, `text-token-text-secondary text-xs`),
                  children: e.formatMessage(G.utr),
                })
              : null,
            (0, W.jsx)(`span`, {
              className: n(
                H.coding,
                `text-token-text-primary text-xs font-semibold`,
              ),
              children: e.formatMessage(G.exon, { number: t }),
            }),
            r === `3`
              ? (0, W.jsx)(`span`, {
                  className: n(H.utr, `text-token-text-secondary text-xs`),
                  children: e.formatMessage(G.utr),
                })
              : null,
          ],
        })),
      (Y = ({ className: e }) =>
        (0, W.jsx)(`svg`, {
          "aria-hidden": !0,
          className: n(H.arc, e),
          preserveAspectRatio: `none`,
          viewBox: `0 0 100 30`,
          children: (0, W.jsx)(se, {
            path: `M 1 29 Q 50 1 99 29`,
            variant: `solidAccent`,
          }),
        })),
      (X = ({ intl: e, skip: t, showArcs: r }) =>
        (0, W.jsxs)(`div`, {
          children: [
            (0, W.jsxs)(`div`, {
              className: H.rowTitle,
              children: [
                (0, W.jsx)(`span`, {
                  className: n(
                    H.rowName,
                    `text-token-text-primary text-xs font-semibold`,
                  ),
                  children: e.formatMessage(G.preMrna),
                }),
                (0, W.jsx)(`span`, {
                  className: n(H.rowHint, `text-token-text-secondary text-xs`),
                  children: e.formatMessage(G.unchanged),
                }),
              ],
            }),
            (0, W.jsxs)(`div`, {
              className: n(
                H.orientation,
                `text-token-text-secondary text-xs font-semibold`,
              ),
              children: [
                (0, W.jsx)(`span`, { children: `5′` }),
                (0, W.jsx)(`span`, { children: `3′` }),
              ],
            }),
            r
              ? (0, W.jsxs)(`div`, {
                  className: H.arcGrid,
                  children: [
                    (0, W.jsx)(Y, { className: H.arcOne }),
                    t
                      ? (0, W.jsx)(Y, { className: H.arcSkip })
                      : (0, W.jsxs)(W.Fragment, {
                          children: [
                            (0, W.jsx)(Y, { className: H.arcTwo }),
                            (0, W.jsx)(Y, { className: H.arcThree }),
                          ],
                        }),
                  ],
                })
              : null,
            (0, W.jsxs)(`div`, {
              className: H.track,
              children: [
                (0, W.jsx)(J, { intl: e, number: 1, utr: `5` }),
                (0, W.jsx)(Z, { intl: e, number: 1 }),
                (0, W.jsx)(J, { intl: e, number: 2 }),
                (0, W.jsx)(Z, { intl: e, number: 2 }),
                (0, W.jsx)(J, { intl: e, middle: !0, number: 3, skipped: t }),
                (0, W.jsx)(Z, { intl: e, number: 3 }),
                (0, W.jsx)(J, { intl: e, number: 4, utr: `3` }),
              ],
            }),
          ],
        })),
      (Z = ({ intl: e, number: t }) =>
        (0, W.jsxs)(`span`, {
          className: H.intron,
          children: [
            (0, W.jsx)(`svg`, {
              "aria-hidden": !0,
              className: H.intronGuide,
              preserveAspectRatio: `none`,
              viewBox: `0 0 100 8`,
              children: (0, W.jsx)(d, {
                from: { x: 1, y: 4 },
                opacity: 0.62,
                strokeWidth: 1.5,
                to: { x: 99, y: 4 },
                variant: `guideDashed`,
              }),
            }),
            (0, W.jsx)(`span`, {
              className: n(H.intronLabel, `text-token-text-secondary text-xs`),
              children: e.formatMessage(G.intron, { number: t }),
            }),
          ],
        })),
      (le = ({ active: e }) =>
        (0, W.jsx)(`svg`, {
          "aria-hidden": !0,
          className: H.selectionCue,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: `0 0 18 14`,
          children: e
            ? (0, W.jsx)(d, {
                from: { x: 2, y: 7 },
                to: { x: 15, y: 7 },
                variant: `roundedArrowAccent`,
              })
            : null,
        })),
      (Q = ({ intl: e, skip: t, active: r = !0, compare: i = !1 }) =>
        (0, W.jsxs)(`div`, {
          "data-active": r,
          children: [
            i
              ? (0, W.jsxs)(`div`, {
                  className: H.rowTitle,
                  children: [
                    (0, W.jsxs)(`span`, {
                      className: n(
                        H.rowName,
                        `text-token-text-primary text-xs font-semibold`,
                      ),
                      children: [(0, W.jsx)(le, { active: r }), K(e, t)],
                    }),
                    (0, W.jsx)(`span`, {
                      className: n(
                        H.rowHint,
                        `text-token-text-secondary text-xs`,
                      ),
                      children: e.formatMessage(
                        t ? G.skippedProduct : G.includedProduct,
                      ),
                    }),
                  ],
                })
              : null,
            (0, W.jsxs)(`div`, {
              className: H.matureTrack,
              children: [
                (0, W.jsx)(`span`, { className: H.cap }),
                (0, W.jsx)(J, { intl: e, number: 1, utr: `5` }),
                (0, W.jsx)(J, { intl: e, number: 2 }),
                t ? null : (0, W.jsx)(J, { intl: e, middle: !0, number: 3 }),
                (0, W.jsx)(J, { intl: e, number: 4, utr: `3` }),
                (0, W.jsx)(`span`, {
                  className: n(H.tail, `text-xs font-semibold`),
                  children: `AAAAA`,
                }),
              ],
            }),
            (0, W.jsxs)(`div`, {
              className: n(H.endLabels, `text-token-text-secondary text-xs`),
              children: [
                (0, W.jsxs)(`span`, {
                  children: [
                    e.formatMessage(G.cap),
                    ` · `,
                    e.formatMessage(G.utr5),
                  ],
                }),
                (0, W.jsxs)(`span`, {
                  children: [
                    e.formatMessage(G.utr3),
                    ` ·`,
                    ` `,
                    e.formatMessage(G.tail),
                  ],
                }),
              ],
            }),
          ],
        })),
      ($ = ({ values: e, presentationMode: t = `standard` }) => {
        let r = i(),
          { view: a, skip: o } = p(e),
          s = K(r, o),
          c = r.formatMessage(o ? G.skippedProduct : G.includedProduct),
          l = r.formatMessage(
            a === 0 ? G.ariaPrimary : a === 1 ? G.ariaProcessing : G.ariaMature,
            { choice: s, product: c },
          );
        return (0, W.jsxs)(`div`, {
          "aria-label": l,
          "data-learning-block-wide-width": `full`,
          className: n(H.root, `text-token-text-primary`),
          "data-thumbnail": t === `thumbnail`,
          "data-view": a,
          role: `img`,
          children: [
            (0, W.jsx)(X, { intl: r, showArcs: a === 1, skip: o }),
            a === 1
              ? (0, W.jsxs)(W.Fragment, {
                  children: [
                    (0, W.jsx)(`svg`, {
                      "aria-hidden": !0,
                      className: H.processArrow,
                      preserveAspectRatio: `xMidYMid meet`,
                      viewBox: `0 0 18 22`,
                      children: (0, W.jsx)(d, {
                        from: { x: 9, y: 2 },
                        to: { x: 9, y: 19 },
                        variant: `roundedArrowAccent`,
                      }),
                    }),
                    (0, W.jsxs)(`div`, {
                      className: H.rowTitle,
                      children: [
                        (0, W.jsx)(`span`, {
                          className: n(
                            H.rowName,
                            `text-token-text-primary text-xs font-semibold`,
                          ),
                          children: r.formatMessage(G.mature),
                        }),
                        (0, W.jsx)(`span`, {
                          className: n(
                            H.rowHint,
                            `text-token-text-secondary text-xs`,
                          ),
                          children: c,
                        }),
                      ],
                    }),
                    (0, W.jsx)(Q, { intl: r, skip: o }),
                  ],
                })
              : null,
            a === 2
              ? (0, W.jsxs)(`div`, {
                  className: H.compare,
                  children: [
                    (0, W.jsx)(Q, {
                      active: !o,
                      compare: !0,
                      intl: r,
                      skip: !1,
                    }),
                    (0, W.jsx)(Q, {
                      active: o,
                      compare: !0,
                      intl: r,
                      skip: !0,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (ue = ({ values: e, setValues: t }) => {
        let n = i(),
          { view: r } = p(e),
          a = n.formatMessage(
            r === 0 ? G.primary : r === 1 ? G.processing : G.mature,
          ),
          o = ne([
            { value: 0, label: n.formatMessage(G.include) },
            { value: 1, label: n.formatMessage(G.skip) },
          ]),
          s = u(`view`, { min: 0, max: 2, step: 1 }, e, t, {
            ariaLabel: n.formatMessage(G.viewControl),
            ariaValueText: a,
            sliderStyle: `stepped`,
          }),
          c = u(`spliceChoice`, { min: 0, max: 1, step: 1 }, e, t, {
            ariaLabel: n.formatMessage(G.spliceControl),
            options: o,
          });
        return (0, W.jsx)(l, {
          screenReaderContent: n.formatMessage(G.instructions),
          children: (0, W.jsx)(ie, {
            inputs: [
              { ...s, variable: void 0 },
              { ...c, variable: void 0 },
            ],
          }),
        });
      }),
      (de = ({ values: e }) => {
        let t = i(),
          { view: n, skip: r } = p(e),
          a =
            n === 0
              ? t.formatMessage(G.primaryTitle)
              : t.formatMessage(n === 1 ? G.processingTitle : G.matureTitle, {
                  choice: q(t, r),
                }),
          o = t.formatMessage(
            n === 0
              ? G.primaryBody
              : n === 2
                ? G.matureBody
                : r
                  ? G.processingSkipBody
                  : G.processingIncludeBody,
          );
        return (0, W.jsxs)(ee, {
          reserveLines: 3,
          children: [
            (0, W.jsx)(c, { content: a, variant: `title` }),
            (0, W.jsx)(c, { content: o }),
          ],
        });
      }));
  }))();
}
fe();
export { de as Caption, ue as Controls, $ as Visualization };
//# sourceMappingURL=visualization-2ef40bcb9e76.js.map
