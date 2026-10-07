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
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, i as y, n as b, t as x } from "./model-9811711de13c.js";
var S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      g(),
      y(),
      (S = s()),
      (C = t({
        halogen: {
          id: `learningBlock.halogenReactivityTrend.halogen`,
          defaultMessage: `Halogen added`,
        },
        halide: {
          id: `learningBlock.halogenReactivityTrend.halide`,
          defaultMessage: `Halide solution`,
        },
        chlorine: {
          id: `learningBlock.halogenReactivityTrend.chlorine`,
          defaultMessage: `Chlorine`,
        },
        bromine: {
          id: `learningBlock.halogenReactivityTrend.bromine`,
          defaultMessage: `Bromine`,
        },
        iodine: {
          id: `learningBlock.halogenReactivityTrend.iodine`,
          defaultMessage: `Iodine`,
        },
        chloride: {
          id: `learningBlock.halogenReactivityTrend.chloride`,
          defaultMessage: `Chloride`,
        },
        bromide: {
          id: `learningBlock.halogenReactivityTrend.bromide`,
          defaultMessage: `Bromide`,
        },
        iodide: {
          id: `learningBlock.halogenReactivityTrend.iodide`,
          defaultMessage: `Iodide`,
        },
        orange: {
          id: `learningBlock.halogenReactivityTrend.orange`,
          defaultMessage: `orange`,
        },
        brown: {
          id: `learningBlock.halogenReactivityTrend.brown`,
          defaultMessage: `brown`,
        },
        noDisplacementLegend: {
          id: `learningBlock.halogenReactivityTrend.noDisplacementLegend`,
          defaultMessage: `— no displacement`,
        },
        noDisplacement: {
          id: `learningBlock.halogenReactivityTrend.noDisplacement`,
          defaultMessage: `No displacement · {halogen} cannot oxidise {halide} ions`,
        },
        observation: {
          id: `learningBlock.halogenReactivityTrend.observation`,
          defaultMessage: `{halogen} forms · {color}`,
        },
        trend: {
          id: `learningBlock.halogenReactivityTrend.trend`,
          defaultMessage: `Reactivity decreases`,
        },
        trendReason: {
          id: `learningBlock.halogenReactivityTrend.trendReason`,
          defaultMessage: `More shells and shielding · weaker electron attraction`,
        },
        gridLabel: {
          id: `learningBlock.halogenReactivityTrend.gridLabel`,
          defaultMessage: `Halogen displacement grid. {halogen} with {halide} is selected: {outcome}. Reactivity decreases from chlorine to bromine to iodine.`,
        },
        tableLabel: {
          id: `learningBlock.halogenReactivityTrend.tableLabel`,
          defaultMessage: `Complete halogen displacement results`,
        },
        tableCaption: {
          id: `learningBlock.halogenReactivityTrend.tableCaption`,
          defaultMessage: `Rows are the added halogen and columns are the aqueous halide solution. Chlorine displaces bromide and iodide; bromine displaces iodide; all other pairs show no displacement.`,
        },
        reactsAria: {
          id: `learningBlock.halogenReactivityTrend.reactsAria`,
          defaultMessage: `{halogen} displaces {halide}, producing {product} which is {color}`,
        },
        noReactionAria: {
          id: `learningBlock.halogenReactivityTrend.noReactionAria`,
          defaultMessage: `{halogen} with {halide}: no displacement`,
        },
      })),
      (w = h([
        { value: 0, label: `Cl₂` },
        { value: 1, label: `Br₂` },
        { value: 2, label: `I₂` },
      ])),
      (T = h([
        { value: 0, label: `Cl⁻` },
        { value: 1, label: `Br⁻` },
        { value: 2, label: `I⁻` },
      ])),
      (E = (e) => C[e]),
      (D = (e) => C[e]),
      (O = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = v(e),
          o = n.formatMessage(C.halogen),
          s = n.formatMessage(C.halide),
          l = (e) =>
            t(
              {
                initial_halogen: i.initial_halogen,
                initial_halide: i.initial_halide,
                ...e,
              },
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, S.jsx)(f, {
          screenReaderContent: (0, S.jsx)(r, {
            id: `learningBlock.halogenReactivityTrend.controlsDescription`,
            defaultMessage: `Choose the added halogen and the aqueous halide solution. The matching row, column, and displacement outcome update together.`,
          }),
          children: (0, S.jsx)(_, {
            inputs: [
              {
                variable: o,
                variableFormat: `text`,
                min: 0,
                max: b.length - 1,
                step: 1,
                value: i.halogenIndex,
                options: w,
                ariaLabel: o,
                ariaValueText: n.formatMessage(E(i.initial_halogen)),
                onChange: (e) => {
                  let t = b[e];
                  t && l({ initial_halogen: t });
                },
              },
              {
                variable: s,
                variableFormat: `text`,
                min: 0,
                max: x.length - 1,
                step: 1,
                value: i.halideIndex,
                options: T,
                ariaLabel: s,
                ariaValueText: n.formatMessage(D(i.initial_halide)),
                onChange: (e) => {
                  let t = x[e];
                  t && l({ initial_halide: t });
                },
              },
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        "use forget";
        let t = a(),
          { selected: n } = v(e);
        return !n.reacts || !n.equation || !n.liberated
          ? (0, S.jsx)(p, {
              reserveLines: 2,
              children: (0, S.jsx)(d, {
                content: t.formatMessage(C.noDisplacement, {
                  halogen: t.formatMessage(E(n.halogen)),
                  halide: t.formatMessage(D(n.halide)),
                }),
              }),
            })
          : (0, S.jsxs)(p, {
              reserveLines: 2,
              children: [
                (0, S.jsx)(d, { content: n.equation, format: `katex` }),
                (0, S.jsx)(d, {
                  content: t.formatMessage(C.observation, {
                    halogen: t.formatMessage(E(n.liberated)),
                    color: t.formatMessage(
                      n.liberated === `bromine` ? C.orange : C.brown,
                    ),
                  }),
                }),
              ],
            });
      }),
      (A = ({ cell: e, thumbnail: t }) => {
        let r = e.liberated === `bromine`;
        return (0, S.jsx)(`span`, {
          className: n(
            `flex shrink-0 items-center justify-center rounded-full border text-xs font-semibold`,
            t ? `size-3.5` : `size-11`,
            !e.reacts &&
              `border-[var(--border-heavy)] bg-[var(--bg-primary)] text-token-text-tertiary`,
          ),
          style: e.reacts
            ? {
                backgroundColor: r
                  ? `var(--learning-block-color-orange)`
                  : `var(--orange-700)`,
                borderColor: r
                  ? `var(--learning-block-color-orange)`
                  : `var(--orange-700)`,
                color: r ? `var(--bg-tooltip)` : `var(--text-inverted-static)`,
              }
            : void 0,
          children: !t && (e.reacts ? (r ? `Br₂` : `I₂`) : `—`),
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = a(),
          i = v(e),
          o = t === `thumbnail`,
          s = (e) =>
            e.reacts && e.liberated
              ? r.formatMessage(C.reactsAria, {
                  halogen: r.formatMessage(E(e.halogen)),
                  halide: r.formatMessage(D(e.halide)),
                  product: r.formatMessage(E(e.liberated)),
                  color: r.formatMessage(
                    e.liberated === `bromine` ? C.orange : C.brown,
                  ),
                })
              : r.formatMessage(C.noReactionAria, {
                  halogen: r.formatMessage(E(e.halogen)),
                  halide: r.formatMessage(D(e.halide)),
                });
        return (0, S.jsxs)(`div`, {
          role: `group`,
          "aria-label": r.formatMessage(C.gridLabel, {
            halogen: r.formatMessage(E(i.initial_halogen)),
            halide: r.formatMessage(D(i.initial_halide)),
            outcome: s(i.selected),
          }),
          "data-learning-block-wide-width": `42rem`,
          className: n(
            `text-token-text-primary mx-auto flex w-full min-w-0 flex-col`,
            o
              ? `h-full justify-center p-1`
              : n(`min-w-0`, `min-h-[244px] px-6  pb-4`),
          ),
          children: [
            (0, S.jsx)(`div`, {
              className: `sr-only`,
              children: (0, S.jsxs)(`table`, {
                "aria-label": r.formatMessage(C.tableLabel),
                children: [
                  (0, S.jsx)(`caption`, {
                    children: r.formatMessage(C.tableCaption),
                  }),
                  (0, S.jsx)(`thead`, {
                    children: (0, S.jsxs)(`tr`, {
                      children: [
                        (0, S.jsx)(`th`, {
                          scope: `col`,
                          children: r.formatMessage(C.halogen),
                        }),
                        x.map((e) =>
                          (0, S.jsx)(
                            `th`,
                            { scope: `col`, children: r.formatMessage(D(e)) },
                            e,
                          ),
                        ),
                      ],
                    }),
                  }),
                  (0, S.jsx)(`tbody`, {
                    children: b.map((e, t) =>
                      (0, S.jsxs)(
                        `tr`,
                        {
                          children: [
                            (0, S.jsx)(`th`, {
                              scope: `row`,
                              children: r.formatMessage(E(e)),
                            }),
                            x.map((e, n) =>
                              (0, S.jsx)(
                                `td`,
                                { children: s(i.cells[t * x.length + n]) },
                                e,
                              ),
                            ),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            }),
            (0, S.jsxs)(`div`, {
              "aria-hidden": `true`,
              className: n(
                `grid min-w-0 items-center`,
                o ? `gap-x-0.5 gap-y-0.5` : `gap-x-1 gap-y-1`,
              ),
              style: {
                gridTemplateColumns: o
                  ? `20px repeat(3, minmax(0, 1fr))`
                  : `42px repeat(3, minmax(0, 1fr))`,
              },
              children: [
                (0, S.jsx)(`span`, {
                  className: n(
                    `text-center text-xs font-semibold text-[var(--learning-block-accent)]`,
                    o && `leading-none`,
                  ),
                  children: `↓`,
                }),
                T.map((e, t) =>
                  (0, S.jsx)(
                    `span`,
                    {
                      className: n(
                        `text-center text-xs font-semibold`,
                        o && `leading-none`,
                        i.halideIndex === t
                          ? `text-[var(--learning-block-accent)]`
                          : `text-token-text-secondary`,
                      ),
                      children: e.label,
                    },
                    e.label,
                  ),
                ),
                b.map((e, t) =>
                  (0, S.jsxs)(
                    `div`,
                    {
                      className: `contents`,
                      children: [
                        (0, S.jsx)(`span`, {
                          className: n(
                            `text-xs font-semibold`,
                            o && `text-center leading-none`,
                            i.halogenIndex === t
                              ? `text-[var(--learning-block-accent)]`
                              : `text-token-text-secondary`,
                          ),
                          children: w[t].label,
                        }),
                        x.map((a, s) => {
                          let c = i.cells[t * x.length + s],
                            l = t === i.halogenIndex && s === i.halideIndex,
                            u = t === i.halogenIndex || s === i.halideIndex;
                          return (0, S.jsxs)(
                            `div`,
                            {
                              className: n(
                                `flex min-w-0 flex-col items-center justify-center rounded-lg transition-colors duration-150 motion-reduce:transition-none`,
                                o ? `h-4` : `h-16 gap-0.5`,
                                l
                                  ? `bg-[var(--learning-block-accent-surface)] ring-2 ring-[var(--learning-block-accent)]`
                                  : u && `bg-[var(--bg-secondary)]`,
                              ),
                              children: [
                                (0, S.jsx)(A, { cell: c, thumbnail: o }),
                                o
                                  ? null
                                  : (0, S.jsx)(`span`, {
                                      className: `text-token-text-secondary h-4 max-w-full text-center text-xs leading-4 whitespace-nowrap`,
                                      children: c.liberated
                                        ? r.formatMessage(
                                            c.liberated === `bromine`
                                              ? C.orange
                                              : C.brown,
                                          )
                                        : null,
                                    }),
                              ],
                            },
                            `${e}-${a}`,
                          );
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              ],
            }),
            o
              ? null
              : (0, S.jsxs)(`div`, {
                  className: `text-token-text-secondary mt-1.5 flex min-w-0 flex-col items-center gap-0.5 text-center text-xs`,
                  children: [
                    (0, S.jsxs)(`div`, {
                      className: `flex min-w-0 flex-wrap items-center justify-center gap-x-4 gap-y-1 font-semibold`,
                      children: [
                        (0, S.jsx)(`span`, {
                          children: r.formatMessage(C.noDisplacementLegend),
                        }),
                        (0, S.jsxs)(`span`, {
                          className: `text-[var(--learning-block-accent)]`,
                          children: [`↓ `, r.formatMessage(C.trend)],
                        }),
                      ],
                    }),
                    (0, S.jsx)(`span`, {
                      className: `max-w-full break-words`,
                      children: r.formatMessage(C.trendReason),
                    }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
M();
export {
  k as HalogenReactivityCaption,
  O as HalogenReactivityControls,
  j as HalogenReactivityVisualization,
};
//# sourceMappingURL=visualization-a4d5daf6fd95.js.map
