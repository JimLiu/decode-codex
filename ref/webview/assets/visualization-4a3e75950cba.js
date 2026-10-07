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
  t as u,
} from "./control-panel-8a714d48e044.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
var g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((g = [
      `silent-substitution`,
      `missense-substitution`,
      `nonsense-substitution`,
      `insertion`,
      `deletion`,
    ]),
      (_ = `ATGGAATTTCCGTCAGGT`),
      (v = 3),
      (y = {
        TTT: `Phe`,
        TTC: `Phe`,
        TTA: `Leu`,
        TTG: `Leu`,
        TCT: `Ser`,
        TCC: `Ser`,
        TCA: `Ser`,
        TCG: `Ser`,
        TAT: `Tyr`,
        TAC: `Tyr`,
        TAA: `Stop`,
        TAG: `Stop`,
        TGT: `Cys`,
        TGC: `Cys`,
        TGA: `Stop`,
        TGG: `Trp`,
        CTT: `Leu`,
        CTC: `Leu`,
        CTA: `Leu`,
        CTG: `Leu`,
        CCT: `Pro`,
        CCC: `Pro`,
        CCA: `Pro`,
        CCG: `Pro`,
        CAT: `His`,
        CAC: `His`,
        CAA: `Gln`,
        CAG: `Gln`,
        CGT: `Arg`,
        CGC: `Arg`,
        CGA: `Arg`,
        CGG: `Arg`,
        ATT: `Ile`,
        ATC: `Ile`,
        ATA: `Ile`,
        ATG: `Met`,
        ACT: `Thr`,
        ACC: `Thr`,
        ACA: `Thr`,
        ACG: `Thr`,
        AAT: `Asn`,
        AAC: `Asn`,
        AAA: `Lys`,
        AAG: `Lys`,
        AGT: `Ser`,
        AGC: `Ser`,
        AGA: `Arg`,
        AGG: `Arg`,
        GTT: `Val`,
        GTC: `Val`,
        GTA: `Val`,
        GTG: `Val`,
        GCT: `Ala`,
        GCC: `Ala`,
        GCA: `Ala`,
        GCG: `Ala`,
        GAT: `Asp`,
        GAC: `Asp`,
        GAA: `Glu`,
        GAG: `Glu`,
        GGT: `Gly`,
        GGC: `Gly`,
        GGA: `Gly`,
        GGG: `Gly`,
      }),
      (b = (e) => typeof e == `string` && g.some((t) => t === e)),
      (x = (e) =>
        Array.from({ length: Math.floor(e.length / 3) }, (t, n) =>
          e
            .slice(n * 3, n * 3 + 3)
            .map((e) => e.value)
            .join(``),
        )),
      (S = (e) => {
        let t = !1;
        return e.map((e) => {
          if (t) return `—`;
          let n = y[e] ?? `?`;
          return ((t = n === `Stop`), n);
        });
      }),
      (C = (e) => {
        let t = b(e.initial_mutation)
            ? e.initial_mutation
            : `missense-substitution`,
          n = e.changeSize === 3 ? 3 : 1,
          r = [..._].map((e) => ({ value: e, changed: !1 })),
          i = r.map((e) => ({ ...e })),
          a = ``;
        t === `silent-substitution`
          ? (i[5] = { value: `G`, changed: !0 })
          : t === `missense-substitution`
            ? (i[4] = { value: `C`, changed: !0 })
            : t === `nonsense-substitution`
              ? (i[v] = { value: `T`, changed: !0 })
              : t === `insertion`
                ? i.splice(
                    v,
                    0,
                    ...[...(n === 3 ? `CCC` : `C`)].map((e) => ({
                      value: e,
                      changed: !0,
                    })),
                  )
                : ((a = _.slice(v, v + n)), i.splice(v, n));
        let o = x(r),
          s = x(i);
        return {
          mutation: t,
          changeSize: n,
          reference: r,
          mutated: i,
          referenceCodons: o,
          mutatedCodons: s,
          referenceAminoAcids: S(o),
          mutatedAminoAcids: S(s),
          affectedCodon: 1,
          frameshift: (t === `insertion` || t === `deletion`) && n === 1,
          deletedBases: a,
        };
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (a(),
      r(),
      s(),
      d(),
      m(),
      w(),
      (T = o()),
      (E = t({
        ariaFrameshift: {
          defaultMessage: `{mutation}. Reference codons {reference}, producing {referenceAminoAcids}. Mutated base groups {mutated}, producing {mutatedAminoAcids}. The reading frame shifts after the mutation site.`,
          id: `learning_block.mutation_types.aria_frameshift`,
        },
        ariaInFrame: {
          defaultMessage: `{mutation}. Reference codons {reference}, producing {referenceAminoAcids}. Mutated base groups {mutated}, producing {mutatedAminoAcids}. The downstream reading frame is preserved.`,
          id: `learning_block.mutation_types.aria_in_frame`,
        },
        captionInsertionOne: {
          defaultMessage: `+C shifts the later codons and amino acids`,
          id: `learning_block.mutation_types.caption_insertion_one`,
        },
        captionInsertionThree: {
          defaultMessage: `+CCC adds Pro; later codons stay aligned`,
          id: `learning_block.mutation_types.caption_insertion_three`,
        },
        captionDeletionOne: {
          defaultMessage: `−G shifts the later codons and amino acids`,
          id: `learning_block.mutation_types.caption_deletion_one`,
        },
        captionDeletionThree: {
          defaultMessage: `−GAA removes Glu; later codons stay aligned`,
          id: `learning_block.mutation_types.caption_deletion_three`,
        },
      })),
      (D = (e, t) => {
        switch (e.mutation) {
          case `silent-substitution`:
            return t.formatMessage({
              defaultMessage: `Silent substitution`,
              id: `learning_block.mutation_types.row_silent`,
            });
          case `missense-substitution`:
            return t.formatMessage({
              defaultMessage: `Missense substitution`,
              id: `learning_block.mutation_types.row_missense`,
            });
          case `nonsense-substitution`:
            return t.formatMessage({
              defaultMessage: `Nonsense substitution`,
              id: `learning_block.mutation_types.row_nonsense`,
            });
          case `insertion`:
            return t.formatMessage(
              {
                defaultMessage: `{size}-base insertion`,
                id: `learning_block.mutation_types.row_insertion`,
              },
              { size: e.changeSize },
            );
          case `deletion`:
            return t.formatMessage(
              {
                defaultMessage: `{size}-base deletion`,
                id: `learning_block.mutation_types.row_deletion`,
              },
              { size: e.changeSize },
            );
        }
      }),
      (O = (e, t) => {
        let n = e.referenceCodons.join(` `),
          r = Array.from({ length: Math.ceil(e.mutated.length / 3) }, (t, n) =>
            e.mutated
              .slice(n * 3, n * 3 + 3)
              .map((e) => e.value)
              .join(``),
          ).join(` `),
          i = e.referenceAminoAcids.join(`, `),
          a = e.mutatedAminoAcids.map((e) => k(e, t)).join(`, `);
        return t.formatMessage(
          e.frameshift ? E.ariaFrameshift : E.ariaInFrame,
          {
            mutation: D(e, t),
            reference: n,
            referenceAminoAcids: i,
            mutated: r,
            mutatedAminoAcids: a,
          },
        );
      }),
      (k = (e, t) =>
        e === `Stop`
          ? t.formatMessage({
              defaultMessage: `Stop`,
              id: `learning_block.mutation_types.stop`,
            })
          : e),
      (A = ({
        label: e,
        bases: t,
        aminoAcids: r,
        affectedCodon: a,
        frameshift: o = !1,
        deletedBases: s,
        gapIndex: c,
      }) => {
        let l = i(),
          u = Array.from({ length: Math.ceil(t.length / 3) }, (e, n) => ({
            bases: t.slice(n * 3, n * 3 + 3),
            codonIndex: n,
          }));
        return (
          c != null && u.splice(c, 0, { bases: [], codonIndex: -1 }),
          (0, T.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              (0, T.jsxs)(`div`, {
                className: `mb-2 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1`,
                children: [
                  (0, T.jsx)(`span`, {
                    className: `text-token-text-secondary min-w-0 text-xs font-semibold`,
                    children: e,
                  }),
                  o
                    ? (0, T.jsx)(`span`, {
                        className: `text-token-text-primary shrink-0 text-xs font-semibold`,
                        children: l.formatMessage({
                          defaultMessage: `frame shifts`,
                          id: `learning_block.mutation_types.frame_shifts`,
                        }),
                      })
                    : null,
                  s
                    ? (0, T.jsx)(`span`, {
                        className: `text-token-text-secondary shrink-0 text-xs`,
                        children: l.formatMessage(
                          {
                            defaultMessage: `−{bases}`,
                            id: `learning_block.mutation_types.deleted_bases`,
                          },
                          { bases: s },
                        ),
                      })
                    : null,
                ],
              }),
              (0, T.jsx)(`div`, {
                className: `grid items-start gap-1 sm:gap-2`,
                style: { gridTemplateColumns: `repeat(7, minmax(0, 1fr))` },
                children: u.map(({ bases: e, codonIndex: t }, i) => {
                  let s = t === -1,
                    c = !s && e.length < 3,
                    u = s || a === t,
                    d = !s && o && t >= (a ?? 0),
                    f = r[t] === `Stop`;
                  return (0, T.jsxs)(
                    `div`,
                    {
                      className: `min-w-0 text-center`,
                      children: [
                        (0, T.jsxs)(`div`, {
                          className: n(
                            `flex min-w-0 items-center justify-center gap-px rounded-md px-1 py-1 text-xs font-semibold sm:px-2 sm:py-1.5 sm:text-lg`,
                            u || d
                              ? `bg-token-bg-secondary text-token-text-primary`
                              : `text-token-text-secondary`,
                            (s || c) &&
                              `border-token-border-light border border-dashed`,
                          ),
                          children: [
                            s
                              ? (0, T.jsx)(`span`, {
                                  "aria-hidden": !0,
                                  children: `—`,
                                })
                              : null,
                            e.map((e, t) =>
                              (0, T.jsx)(
                                `span`,
                                {
                                  className: n(
                                    `inline-flex min-w-0 items-center justify-center rounded-sm border-b-2 border-transparent px-px`,
                                    e.changed &&
                                      `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-token-text-primary`,
                                  ),
                                  children: e.value,
                                },
                                t,
                              ),
                            ),
                          ],
                        }),
                        (0, T.jsx)(`div`, {
                          className: n(
                            `mt-1 text-xs`,
                            !f && `truncate`,
                            f
                              ? `text-token-text-primary relative z-10 overflow-visible whitespace-nowrap font-semibold`
                              : d
                                ? `text-token-text-primary`
                                : `text-token-text-secondary`,
                          ),
                          children: s || c ? `—` : k(r[t] ?? `—`, l),
                        }),
                      ],
                    },
                    i,
                  );
                }),
              }),
            ],
          })
        );
      }),
      (j = ({ values: e, presentationMode: t }) => {
        let r = i(),
          a = C(e),
          o = t === `thumbnail`,
          s = D(a, r);
        if (o) {
          let e = [a.reference.slice(0, 9), a.mutated.slice(0, 9)];
          return (0, T.jsx)(`div`, {
            "aria-label": O(a, r),
            className: `flex h-full w-full flex-col items-center justify-center gap-1.5 px-2 py-2`,
            role: `img`,
            children: e.map((e, t) =>
              (0, T.jsx)(
                `span`,
                {
                  className: `grid w-full grid-cols-3 gap-1`,
                  children: Array.from({ length: 3 }, (r, i) =>
                    (0, T.jsx)(
                      `span`,
                      {
                        className: n(
                          `flex gap-px rounded-sm pb-px`,
                          t === 1 &&
                            (i === a.affectedCodon ||
                              (a.frameshift && i > a.affectedCodon)) &&
                            `border-b border-[var(--learning-block-accent)]`,
                        ),
                        children: e.slice(i * 3, i * 3 + 3).map((e, t) =>
                          (0, T.jsx)(
                            `span`,
                            {
                              className: n(
                                `h-1.5 min-w-0 flex-1 rounded-xs`,
                                e.changed
                                  ? `bg-[var(--learning-block-accent)]`
                                  : `bg-[var(--text-tertiary)]`,
                              ),
                            },
                            t,
                          ),
                        ),
                      },
                      i,
                    ),
                  ),
                },
                t,
              ),
            ),
          });
        }
        return (0, T.jsxs)(`div`, {
          "aria-label": O(a, r),
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary mx-auto flex w-full max-w-2xl flex-col justify-center gap-4 px-6 pb-6`,
          role: `img`,
          children: [
            (0, T.jsx)(A, {
              aminoAcids: a.referenceAminoAcids,
              bases: a.reference,
              gapIndex:
                a.mutation === `insertion` && a.changeSize === 3
                  ? a.affectedCodon
                  : void 0,
              label: r.formatMessage({
                defaultMessage: `Reference coding sequence`,
                id: `learning_block.mutation_types.reference_row`,
              }),
            }),
            (0, T.jsx)(`div`, {
              "aria-hidden": !0,
              className: `text-token-text-tertiary grid items-center gap-1 text-center text-xs sm:gap-2`,
              style: { gridTemplateColumns: `repeat(7, minmax(0, 1fr))` },
              children: (0, T.jsx)(`span`, {
                style: { gridColumnStart: a.affectedCodon + 1 },
                children: `↓`,
              }),
            }),
            (0, T.jsx)(A, {
              affectedCodon:
                a.mutation === `deletion` && a.changeSize === 3
                  ? void 0
                  : a.affectedCodon,
              aminoAcids: a.mutatedAminoAcids,
              bases: a.mutated,
              deletedBases: a.deletedBases,
              frameshift: a.frameshift,
              gapIndex:
                a.mutation === `deletion` && a.changeSize === 3
                  ? a.affectedCodon
                  : void 0,
              label: s,
            }),
          ],
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        let n = i(),
          r = C(e),
          a = f([
            {
              value: 0,
              label: n.formatMessage({
                defaultMessage: `Silent`,
                id: `learning_block.mutation_types.option_silent`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                defaultMessage: `Missense`,
                id: `learning_block.mutation_types.option_missense`,
              }),
            },
            {
              value: 2,
              label: n.formatMessage({
                defaultMessage: `Nonsense`,
                id: `learning_block.mutation_types.option_nonsense`,
              }),
            },
            {
              value: 3,
              label: n.formatMessage({
                defaultMessage: `Insertion`,
                id: `learning_block.mutation_types.option_insertion`,
              }),
            },
            {
              value: 4,
              label: n.formatMessage({
                defaultMessage: `Deletion`,
                id: `learning_block.mutation_types.option_deletion`,
              }),
            },
          ]),
          o = f([
            {
              value: 1,
              label: n.formatMessage({
                defaultMessage: `1 base`,
                id: `learning_block.mutation_types.option_one_base`,
              }),
            },
            {
              value: 3,
              label: n.formatMessage({
                defaultMessage: `3 bases`,
                id: `learning_block.mutation_types.option_three_bases`,
              }),
            },
          ]),
          s = r.mutation === `insertion` || r.mutation === `deletion`,
          c = n.formatMessage({
            defaultMessage: `Mutation`,
            id: `learning_block.mutation_types.mutation_selector_label`,
          });
        return (0, T.jsx)(l, {
          screenReaderContent: n.formatMessage({
            defaultMessage: `Choose a mutation example, then compare its codons and amino acids with the unchanged reference sequence.`,
            id: `learning_block.mutation_types.controls_help`,
          }),
          children: (0, T.jsx)(h, {
            inputs: [
              p(
                `initial_mutation`,
                { min: 0, max: 4, step: 1, variable: c },
                e,
                t,
                {
                  ariaLabel: n.formatMessage({
                    defaultMessage: `Mutation type`,
                    id: `learning_block.mutation_types.mutation_selector`,
                  }),
                  options: a,
                  value: g.indexOf(r.mutation),
                  mapValue: (e) => g[e] ?? `missense-substitution`,
                },
              ),
              ...(s
                ? [
                    p(
                      `changeSize`,
                      { min: 1, max: 3, step: 2, variable: `` },
                      e,
                      t,
                      {
                        ariaLabel: n.formatMessage({
                          defaultMessage: `Change size`,
                          id: `learning_block.mutation_types.size_selector`,
                        }),
                        options: o,
                        value: r.changeSize,
                      },
                    ),
                  ]
                : []),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = i(),
          n = C(e),
          r;
        return (
          (r =
            n.mutation === `silent-substitution`
              ? t.formatMessage({
                  defaultMessage: `GAA → GAG: Glu stays; frame preserved`,
                  id: `learning_block.mutation_types.caption_silent`,
                })
              : n.mutation === `missense-substitution`
                ? t.formatMessage({
                    defaultMessage: `GAA → GCA: Glu → Ala; frame preserved`,
                    id: `learning_block.mutation_types.caption_missense`,
                  })
                : n.mutation === `nonsense-substitution`
                  ? t.formatMessage({
                      defaultMessage: `GAA → TAA: premature stop; frame preserved`,
                      id: `learning_block.mutation_types.caption_nonsense`,
                    })
                  : n.mutation === `insertion`
                    ? t.formatMessage(
                        n.frameshift
                          ? E.captionInsertionOne
                          : E.captionInsertionThree,
                      )
                    : t.formatMessage(
                        n.frameshift
                          ? E.captionDeletionOne
                          : E.captionDeletionThree,
                      )),
          (0, T.jsx)(u, {
            reserveLines: 2,
            children: (0, T.jsx)(c, { content: r }),
          })
        );
      }));
  }))();
}
P();
export {
  N as MutationTypesCaption,
  M as MutationTypesControls,
  j as MutationTypesVisualization,
};
//# sourceMappingURL=visualization-4a3e75950cba.js.map
