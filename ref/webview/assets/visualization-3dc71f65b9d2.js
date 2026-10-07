import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { n as m, t as h } from "./learning-block-katex-c3eca68090f3.js";
import { o as g, r as _ } from "./input-selector-0899bf1ff342.js";
import { r as v, t as y } from "./input-selector-group-55b516b8b3e2.js";
import { n as b, t as x } from "./svg-arrow-110061980a04.js";
var S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((S = [
      `synthesis`,
      `decomposition`,
      `single replacement`,
      `double replacement`,
      `combustion`,
    ]),
      (C = [
        {
          type: `synthesis`,
          pattern: `A+B\\rightarrow AB`,
          equation: `2Na+Cl_2\\rightarrow2NaCl`,
          identities: `A=Na,\\;B=Cl`,
          patternReactants: [[`A`], [`B`]],
          patternProducts: [[`A`, `B`]],
          reactants: [[`A`], [`A`], [`B`, `B`]],
          products: [
            [`A`, `B`],
            [`A`, `B`],
          ],
        },
        {
          type: `decomposition`,
          pattern: `AB\\rightarrow A+B`,
          equation: `2H_2O\\rightarrow2H_2+O_2`,
          identities: `A=H,\\;B=O`,
          patternReactants: [[`A`, `B`]],
          patternProducts: [[`A`], [`B`]],
          reactants: [
            [`A`, `A`, `B`],
            [`A`, `A`, `B`],
          ],
          products: [
            [`A`, `A`],
            [`A`, `A`],
            [`B`, `B`],
          ],
        },
        {
          type: `single replacement`,
          pattern: `A+BC\\rightarrow AC+B`,
          equation: `Zn+CuSO_4\\rightarrow ZnSO_4+Cu`,
          identities: `A=Zn,\\;B=Cu,\\;C=SO_4`,
          patternReactants: [[`A`], [`B`, `C`]],
          patternProducts: [[`A`, `C`], [`B`]],
          reactants: [[`A`], [`B`, `C`]],
          products: [[`A`, `C`], [`B`]],
        },
        {
          type: `double replacement`,
          pattern: `AB+CD\\rightarrow AD+CB`,
          equation: `AgNO_3+NaCl\\rightarrow AgCl+NaNO_3`,
          identities: `A=Ag,\\;B=NO_3,\\;C=Na,\\;D=Cl`,
          patternReactants: [
            [`A`, `B`],
            [`C`, `D`],
          ],
          patternProducts: [
            [`A`, `D`],
            [`C`, `B`],
          ],
          reactants: [
            [`A`, `B`],
            [`C`, `D`],
          ],
          products: [
            [`A`, `D`],
            [`C`, `B`],
          ],
        },
        {
          type: `combustion`,
          pattern: `C_xH_y+O_2\\rightarrow CO_2+H_2O`,
          equation: `CH_4+2O_2\\rightarrow CO_2+2H_2O`,
          identities: `C,\\;H,\\;O`,
          patternReactants: [
            [`carbon`, `hydrogen`, `hydrogen`, `hydrogen`, `hydrogen`],
            [`oxygen`, `oxygen`],
            [`oxygen`, `oxygen`],
          ],
          patternProducts: [
            [`carbon`, `oxygen`, `oxygen`],
            [`hydrogen`, `hydrogen`, `oxygen`],
            [`hydrogen`, `hydrogen`, `oxygen`],
          ],
          reactants: [
            [`carbon`, `hydrogen`, `hydrogen`, `hydrogen`, `hydrogen`],
            [`oxygen`, `oxygen`],
            [`oxygen`, `oxygen`],
          ],
          products: [
            [`carbon`, `oxygen`, `oxygen`],
            [`hydrogen`, `hydrogen`, `oxygen`],
            [`hydrogen`, `hydrogen`, `oxygen`],
          ],
        },
      ]),
      (w = (e) =>
        typeof e == `string` && S.some((t) => t === e) ? e : `synthesis`),
      (T = (e) => {
        let t = w(e);
        return C.find((e) => e.type === t) ?? C[0];
      }),
      (E = (e) =>
        e.reduce((e, t) => {
          let n = t.join(`-`),
            r = e.find((e) => e.molecule.join(`-`) === n);
          return (r ? (r.count += 1) : e.push({ molecule: t, count: 1 }), e);
        }, [])));
  }))();
}
var O, k, A, j;
function M() {
  return (M = e(() => {
    ((O = `_row_1nw1n_2`),
      (k = `_pattern_1nw1n_8`),
      (A = `_particles_1nw1n_12`),
      (j = { row: O, pattern: k, particles: A }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (l(),
      o(),
      i(),
      u(),
      g(),
      v(),
      m(),
      b(),
      D(),
      M(),
      (N = s()),
      (P = t({
        synthesis: {
          id: `learningBlock.reactionTypeExplorer.synthesis`,
          defaultMessage: `Synthesis`,
        },
        decomposition: {
          id: `learningBlock.reactionTypeExplorer.decomposition`,
          defaultMessage: `Decomposition`,
        },
        single: {
          id: `learningBlock.reactionTypeExplorer.singleReplacement`,
          defaultMessage: `Single replacement`,
        },
        double: {
          id: `learningBlock.reactionTypeExplorer.doubleReplacement`,
          defaultMessage: `Double replacement`,
        },
        singleCompact: {
          id: `learningBlock.reactionTypeExplorer.singleReplacementCompact`,
          defaultMessage: `Single repl.`,
        },
        doubleCompact: {
          id: `learningBlock.reactionTypeExplorer.doubleReplacementCompact`,
          defaultMessage: `Double repl.`,
        },
        combustion: {
          id: `learningBlock.reactionTypeExplorer.combustion`,
          defaultMessage: `Combustion`,
        },
        reactionType: {
          id: `learningBlock.reactionTypeExplorer.reactionType`,
          defaultMessage: `Reaction type`,
        },
        reactants: {
          id: `learningBlock.reactionTypeExplorer.reactants`,
          defaultMessage: `Reactants`,
        },
        products: {
          id: `learningBlock.reactionTypeExplorer.products`,
          defaultMessage: `Products`,
        },
        visualization: {
          id: `learningBlock.reactionTypeExplorer.visualization`,
          defaultMessage: `Reaction-pattern chart with {type} selected. {reaction}`,
        },
        thumbnail: {
          id: `learningBlock.reactionTypeExplorer.thumbnail`,
          defaultMessage: `{type} reaction pattern. {takeaway}`,
        },
        synthesisSpoken: {
          id: `learningBlock.reactionTypeExplorer.synthesisSpoken`,
          defaultMessage: `A plus B forms A B. Two sodium atoms react with one chlorine molecule to form two sodium chloride units.`,
        },
        decompositionSpoken: {
          id: `learningBlock.reactionTypeExplorer.decompositionSpoken`,
          defaultMessage: `A B separates into A plus B. Two water molecules separate into two hydrogen molecules and one oxygen molecule.`,
        },
        singleSpoken: {
          id: `learningBlock.reactionTypeExplorer.singleReplacementSpoken`,
          defaultMessage: `A plus B C forms A C plus B. Zinc replaces copper in copper sulfate, forming zinc sulfate and copper.`,
        },
        doubleSpoken: {
          id: `learningBlock.reactionTypeExplorer.doubleReplacementSpoken`,
          defaultMessage: `A B plus C D forms A D plus C B. Silver nitrate and sodium chloride exchange partners, forming silver chloride and sodium nitrate.`,
        },
        combustionSpoken: {
          id: `learningBlock.reactionTypeExplorer.combustionSpoken`,
          defaultMessage: `A hydrocarbon and oxygen form carbon dioxide and water. One methane molecule and two oxygen molecules form one carbon dioxide and two water molecules.`,
        },
        synthesisTakeaway: {
          id: `learningBlock.reactionTypeExplorer.synthesisTakeaway`,
          defaultMessage: `Separate reactants join to form a compound`,
        },
        decompositionTakeaway: {
          id: `learningBlock.reactionTypeExplorer.decompositionTakeaway`,
          defaultMessage: `One compound separates into simpler products`,
        },
        singleTakeaway: {
          id: `learningBlock.reactionTypeExplorer.singleTakeaway`,
          defaultMessage: `A free element replaces one partner in a compound`,
        },
        doubleTakeaway: {
          id: `learningBlock.reactionTypeExplorer.doubleTakeaway`,
          defaultMessage: `Two compounds exchange partners`,
        },
        combustionTakeaway: {
          id: `learningBlock.reactionTypeExplorer.combustionTakeaway`,
          defaultMessage: `Hydrocarbon and oxygen form carbon dioxide and water`,
        },
      })),
      (F = (e) => {
        switch (e) {
          case `synthesis`:
            return P.synthesis;
          case `decomposition`:
            return P.decomposition;
          case `single replacement`:
            return P.single;
          case `double replacement`:
            return P.double;
          case `combustion`:
            return P.combustion;
        }
      }),
      (I = (e) => {
        switch (e) {
          case `synthesis`:
            return P.synthesisTakeaway;
          case `decomposition`:
            return P.decompositionTakeaway;
          case `single replacement`:
            return P.singleTakeaway;
          case `double replacement`:
            return P.doubleTakeaway;
          case `combustion`:
            return P.combustionTakeaway;
        }
      }),
      (L = (e) => {
        switch (e) {
          case `single replacement`:
            return P.singleCompact;
          case `double replacement`:
            return P.doubleCompact;
          default:
            return F(e);
        }
      }),
      (R = (e) => {
        switch (e) {
          case `synthesis`:
            return P.synthesisSpoken;
          case `decomposition`:
            return P.decompositionSpoken;
          case `single replacement`:
            return P.singleSpoken;
          case `double replacement`:
            return P.doubleSpoken;
          case `combustion`:
            return P.combustionSpoken;
        }
      }),
      (z = {
        A: `var(--learning-block-color-primary)`,
        B: `var(--learning-block-color-secondary)`,
        C: `var(--learning-block-color-companion)`,
        D: `var(--learning-block-color-third)`,
        carbon: `var(--learning-block-color-primary)`,
        hydrogen: `var(--learning-block-color-secondary)`,
        oxygen: `var(--learning-block-color-companion)`,
      }),
      (B = {
        A: `A`,
        B: `B`,
        C: `C`,
        D: `D`,
        carbon: `C`,
        hydrogen: `H`,
        oxygen: `O`,
      }),
      (V = ({ molecule: e, compact: t = !1 }) =>
        (0, N.jsx)(`span`, {
          className: `inline-flex shrink-0 items-center -space-x-0.5`,
          children: e.map((e, r) =>
            (0, N.jsx)(
              `span`,
              {
                className: n(
                  `inline-flex items-center justify-center rounded-full font-semibold`,
                  t
                    ? `size-3.5 border border-[var(--learning-block-visualization-surface,var(--bg-primary))]`
                    : `bg-token-bg-primary text-token-text-primary size-5 border-2 text-xs`,
                ),
                style: t ? { backgroundColor: z[e] } : { borderColor: z[e] },
                children: t ? null : B[e],
              },
              `${e}-${r}`,
            ),
          ),
        })),
      (H = ({ molecules: e, compact: t = !1 }) => {
        let r = E(e);
        return (0, N.jsx)(`span`, {
          className: n(
            `inline-flex min-w-0 flex-wrap items-center justify-center`,
            t ? `gap-x-0.5` : `gap-x-1 gap-y-0.5`,
          ),
          children: r.map(({ molecule: e, count: r }, i) =>
            (0, N.jsxs)(
              `span`,
              {
                className: `inline-flex shrink-0 items-center gap-0.5`,
                children: [
                  i > 0
                    ? (0, N.jsx)(`span`, {
                        className: n(
                          `text-token-text-tertiary`,
                          t ? `text-xs leading-none` : `text-xs font-semibold`,
                        ),
                        children: `+`,
                      })
                    : null,
                  r > 1
                    ? (0, N.jsxs)(`span`, {
                        className: n(
                          `text-token-text-secondary font-semibold`,
                          t ? `text-xs leading-none` : `text-xs`,
                        ),
                        children: [r, `×`],
                      })
                    : null,
                  (0, N.jsx)(V, { molecule: e, compact: t }),
                ],
              },
              e.join(`-`),
            ),
          ),
        });
      }),
      (U = ({ reaction: e }) =>
        (0, N.jsxs)(`span`, {
          "aria-hidden": `true`,
          className: n(
            j.particles,
            `col-span-2 flex w-full min-w-0 items-center justify-center gap-1`,
          ),
          children: [
            (0, N.jsx)(H, { molecules: e.patternReactants, compact: !0 }),
            (0, N.jsx)(`span`, {
              className: `text-token-text-tertiary text-xs`,
              children: `→`,
            }),
            (0, N.jsx)(H, { molecules: e.patternProducts, compact: !0 }),
          ],
        })),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = a(),
          i = T(e.reaction_type),
          o = r.formatMessage(F(i.type)),
          s = r.formatMessage(P.visualization, {
            type: o,
            reaction: r.formatMessage(R(i.type)),
          });
        return t === `thumbnail`
          ? (0, N.jsxs)(`div`, {
              role: `img`,
              "aria-label": r.formatMessage(P.thumbnail, {
                type: o,
                takeaway: r.formatMessage(I(i.type)),
              }),
              className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-0.5 p-2`,
              children: [
                (0, N.jsx)(H, { molecules: i.patternReactants, compact: !0 }),
                (0, N.jsx)(`svg`, {
                  "aria-hidden": `true`,
                  className: `h-3 w-4`,
                  viewBox: `0 0 16 12`,
                  children: (0, N.jsx)(x, {
                    anchor: { x: 8, y: 1 },
                    toward: { x: 8, y: 11 },
                    size: 1,
                    minLength: 8,
                    maxLength: 10,
                    strokeWidth: 1.5,
                    color: `var(--learning-block-accent)`,
                  }),
                }),
                (0, N.jsx)(H, { molecules: i.patternProducts, compact: !0 }),
              ],
            })
          : (0, N.jsxs)(`div`, {
              role: `img`,
              "aria-label": s,
              "data-learning-block-wide-width": `44rem`,
              className: n(
                `text-token-text-primary @container flex h-[360px] max-h-[380px] w-full flex-col items-center justify-center gap-2 px-6 pb-4`,
              ),
              children: [
                (0, N.jsx)(`div`, {
                  className: `flex w-full max-w-[680px] flex-col gap-0.5`,
                  children: C.map((e) => {
                    let t = e.type === i.type;
                    return (0, N.jsxs)(
                      `div`,
                      {
                        className: n(
                          j.row,
                          `grid min-h-8 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 rounded-md px-2 py-0.5 transition-colors motion-reduce:transition-none`,
                          t && `bg-[var(--learning-block-accent-surface)]`,
                        ),
                        children: [
                          (0, N.jsx)(`span`, {
                            className: n(
                              `min-w-0 text-xs font-semibold`,
                              t
                                ? `text-[var(--learning-block-accent)]`
                                : `text-token-text-secondary`,
                            ),
                            children: r.formatMessage(L(e.type)),
                          }),
                          (0, N.jsx)(`span`, {
                            className: n(
                              j.pattern,
                              `min-w-0 text-right text-xs`,
                              t
                                ? `text-token-text-primary`
                                : `text-token-text-secondary`,
                            ),
                            children: (0, N.jsx)(h, { latex: e.pattern }),
                          }),
                          (0, N.jsx)(U, { reaction: e }),
                        ],
                      },
                      e.type,
                    );
                  }),
                }),
                (0, N.jsxs)(`div`, {
                  className: `flex w-full max-w-[680px] flex-col items-center gap-1 border-t border-[var(--border-light)] pt-2`,
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `text-xs whitespace-nowrap sm:text-lg`,
                      children: (0, N.jsx)(h, { latex: i.equation }),
                    }),
                    (0, N.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: (0, N.jsx)(h, { latex: i.identities }),
                    }),
                    (0, N.jsxs)(`div`, {
                      className: `flex w-full items-start justify-center gap-2`,
                      children: [
                        (0, N.jsxs)(`div`, {
                          className: `flex min-w-0 flex-1 flex-col items-center gap-1`,
                          children: [
                            (0, N.jsx)(`span`, {
                              className: `text-token-text-secondary text-xs font-semibold`,
                              children: r.formatMessage(P.reactants),
                            }),
                            (0, N.jsx)(H, { molecules: i.reactants }),
                          ],
                        }),
                        (0, N.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `text-token-text-secondary shrink-0 pt-4 text-center text-lg`,
                          children: `→`,
                        }),
                        (0, N.jsxs)(`div`, {
                          className: `flex min-w-0 flex-1 flex-col items-center gap-1`,
                          children: [
                            (0, N.jsx)(`span`, {
                              className: `text-token-text-secondary text-xs font-semibold`,
                              children: r.formatMessage(P.products),
                            }),
                            (0, N.jsx)(H, { molecules: i.products }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (G = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = T(e.reaction_type),
          o = _(S.map((e, t) => ({ value: t, label: n.formatMessage(F(e)) }))),
          s = n.formatMessage(P.reactionType);
        return (0, N.jsx)(f, {
          screenReaderContent: (0, N.jsx)(r, {
            id: `learningBlock.reactionTypeExplorer.controlsDescription`,
            defaultMessage: `Choose a reaction type to highlight its generic pattern and show a balanced example with conserved particle groups.`,
          }),
          children: (0, N.jsx)(y, {
            inputs: [
              {
                min: 0,
                max: S.length - 1,
                step: 1,
                value: S.indexOf(i.type),
                options: o,
                ariaLabel: s,
                ariaValueText: n.formatMessage(F(i.type)),
                onChange: (e) => {
                  let n = S[e];
                  n &&
                    t(
                      { reaction_type: n },
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        "use forget";
        let t = a(),
          n = T(e.reaction_type);
        return (0, N.jsx)(p, {
          reserveLines: 2,
          children: (0, N.jsx)(d, { content: t.formatMessage(I(n.type)) }),
        });
      }));
  }))();
}
q();
export {
  K as ReactionTypeExplorerCaption,
  G as ReactionTypeExplorerControls,
  W as ReactionTypeExplorerVisualization,
};
//# sourceMappingURL=visualization-3dc71f65b9d2.js.map
