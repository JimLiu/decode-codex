import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as o, r as s } from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, r as h, t as g } from "./button-a9047f567576.js";
var _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((_ = {
      H2O: {
        formulaLatex: `\\mathrm{H_2O}`,
        unitLabel: `molecule`,
        elements: [
          [`H`, 2, 1.008],
          [`O`, 1, 16],
        ],
      },
      CO2: {
        formulaLatex: `\\mathrm{CO_2}`,
        unitLabel: `molecule`,
        elements: [
          [`C`, 1, 12.01],
          [`O`, 2, 16],
        ],
      },
      NaCl: {
        formulaLatex: `\\mathrm{NaCl}`,
        unitLabel: `formula unit`,
        elements: [
          [`Na`, 1, 22.99],
          [`Cl`, 1, 35.45],
        ],
      },
      "Ca(OH)2": {
        formulaLatex: `\\mathrm{Ca(OH)_2}`,
        expansionLatex: `\\mathrm{Ca(OH)_2 \\;\\longrightarrow\\; CaO_2H_2}`,
        unitLabel: `formula unit`,
        elements: [
          [`Ca`, 1, 40.08],
          [`O`, 2, 16],
          [`H`, 2, 1.008],
        ],
      },
      "Al2(SO4)3": {
        formulaLatex: `\\mathrm{Al_2(SO_4)_3}`,
        expansionLatex: `\\mathrm{Al_2(SO_4)_3 \\;\\longrightarrow\\; Al_2S_3O_{12}}`,
        unitLabel: `formula unit`,
        elements: [
          [`Al`, 2, 26.98],
          [`S`, 3, 32.06],
          [`O`, 12, 16],
        ],
      },
    }),
      (v = (e) => Object.prototype.hasOwnProperty.call(_, e)),
      (y = (e) => (e === `H` ? 3 : 2)),
      (b = (e) => {
        let t = v(e.compound) ? e.compound : `H2O`,
          n = _[t],
          r = n.elements.map(([e, t, n]) => ({
            symbol: e,
            count: t,
            atomicMass: n,
            subtotal: t * n,
          })),
          i = Number.isFinite(e.revealed)
            ? Math.max(-1, Math.min(r.length, Math.round(e.revealed)))
            : -1;
        return {
          compound: t,
          formulaLatex: n.formulaLatex,
          expansionLatex: n.expansionLatex,
          unitLabel: n.unitLabel,
          contributions: r,
          total: r.reduce((e, t) => e + t.subtotal, 0),
          revealed: i,
          runningTotal: r
            .slice(0, Math.max(0, i))
            .reduce((e, t) => e + t.subtotal, 0),
        };
      }),
      (x = (e) => {
        let t = b(e);
        return {
          ...e,
          compound: t.compound,
          revealed: Math.min(t.contributions.length, t.revealed + 1),
        };
      }));
  }))();
}
var C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (a(),
      t(),
      h(),
      o(),
      u(),
      f(),
      c(),
      S(),
      (C = r()),
      (w = d([
        { value: 0, label: `H₂O` },
        { value: 1, label: `CO₂` },
        { value: 2, label: `NaCl` },
        { value: 3, label: `Ca(OH)₂` },
        { value: 4, label: `Al₂(SO₄)₃` },
      ])),
      (T = [`H2O`, `CO2`, `NaCl`, `Ca(OH)2`, `Al2(SO4)3`]),
      (E = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-companion)`,
      ]),
      (D = `minmax(0,1.05fr) minmax(0,0.8fr) minmax(0,1.35fr) minmax(0,1.15fr)`),
      (O = (e, t, n) =>
        e.formatNumber(t, {
          minimumFractionDigits: n,
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (k = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = b(e),
          a = t === `thumbnail`,
          o = i.revealed === -1,
          s = i.revealed === i.contributions.length,
          c = o ? i.contributions : i.contributions.slice(0, i.revealed),
          u = o ? i.total : i.runningTotal,
          d =
            o || s || c.length === 0
              ? 2
              : Math.min(...c.map((e) => y(e.symbol))),
          f = O(r, u, d),
          p =
            o || s
              ? r.formatMessage({
                  id: `learningBlock.molarMassBuilder.molarMass`,
                  defaultMessage: `Molar mass`,
                })
              : r.formatMessage({
                  id: `learningBlock.molarMassBuilder.runningTotal`,
                  defaultMessage: `Running total`,
                }),
          m =
            o || s
              ? r.formatMessage(
                  {
                    id: `learningBlock.molarMassBuilder.completeVisualAria`,
                    defaultMessage: `Molar-mass calculation for {compound}. All {count} elemental contributions are shown. The molar mass is {totalCount, plural, one {{total} gram per mole} other {{total} grams per mole}}.`,
                  },
                  {
                    compound: i.compound,
                    count: r.formatNumber(i.contributions.length),
                    total: f,
                    totalCount: u,
                  },
                )
              : r.formatMessage(
                  {
                    id: `learningBlock.molarMassBuilder.runningVisualAria`,
                    defaultMessage: `Molar-mass calculation for {compound}. {revealed} of {count} elemental contributions are shown. The running total is {totalCount, plural, one {{total} gram per mole} other {{total} grams per mole}}.`,
                  },
                  {
                    compound: i.compound,
                    revealed: r.formatNumber(i.revealed),
                    count: r.formatNumber(i.contributions.length),
                    total: f,
                    totalCount: u,
                  },
                );
        return a
          ? (0, C.jsx)(`div`, {
              role: `img`,
              "aria-label": m,
              className: `flex h-full w-full items-center justify-center p-2`,
              children: (0, C.jsxs)(`div`, {
                className: `flex w-full max-w-16 flex-col gap-1.5`,
                children: [
                  i.contributions.map((e, t) =>
                    (0, C.jsxs)(
                      `div`,
                      {
                        className: `flex items-center gap-1.5`,
                        children: [
                          (0, C.jsx)(`span`, {
                            className: `flex w-5 flex-wrap justify-end gap-px`,
                            children: Array.from({ length: e.count }, (e, n) =>
                              (0, C.jsx)(
                                `span`,
                                {
                                  className: `size-1 rounded-full`,
                                  style: { backgroundColor: E[t] },
                                },
                                n,
                              ),
                            ),
                          }),
                          (0, C.jsx)(`span`, {
                            className: `h-2 rounded-full`,
                            style: {
                              width: `${Math.max(5, (e.subtotal / i.total) * 38)}px`,
                              backgroundColor: E[t],
                            },
                          }),
                        ],
                      },
                      e.symbol,
                    ),
                  ),
                  (0, C.jsx)(`div`, {
                    className: `bg-token-bg-primary mt-0.5 flex h-2 w-full gap-px overflow-hidden rounded-full`,
                    children: i.contributions.map((e, t) =>
                      (0, C.jsx)(
                        `span`,
                        {
                          style: {
                            width: `${(e.subtotal / i.total) * 100}%`,
                            backgroundColor: E[t],
                          },
                        },
                        e.symbol,
                      ),
                    ),
                  }),
                ],
              }),
            })
          : (0, C.jsxs)(`div`, {
              role: `group`,
              "aria-label": m,
              "data-learning-block-time-loop": ``,
              className: `text-token-text-primary mx-auto flex w-full max-w-xl flex-col px-6 pb-4`,
              children: [
                (0, C.jsxs)(`div`, {
                  className: `flex flex-wrap items-end gap-x-4 gap-y-1`,
                  children: [
                    (0, C.jsxs)(`div`, {
                      className: `flex items-baseline gap-3`,
                      children: [
                        (0, C.jsx)(l, {
                          latex: i.formulaLatex,
                          className: `text-lg font-semibold`,
                        }),
                        (0, C.jsx)(`span`, {
                          className: `text-token-text-secondary text-xs`,
                          children:
                            i.unitLabel === `molecule`
                              ? r.formatMessage({
                                  id: `learningBlock.molarMassBuilder.molecule`,
                                  defaultMessage: `molecule`,
                                })
                              : r.formatMessage({
                                  id: `learningBlock.molarMassBuilder.formulaUnit`,
                                  defaultMessage: `formula unit`,
                                }),
                        }),
                      ],
                    }),
                    i.expansionLatex
                      ? (0, C.jsx)(l, {
                          latex: i.expansionLatex,
                          className: `text-token-text-secondary text-xs`,
                        })
                      : null,
                  ],
                }),
                (0, C.jsx)(`div`, {
                  className: `mt-3`,
                  children: (0, C.jsx)(`div`, {
                    "aria-hidden": `true`,
                    className: `bg-token-bg-primary border-token-border-light flex h-3 w-full gap-px overflow-hidden rounded-full border`,
                    children: i.contributions.map((e, t) => {
                      let n = o || t < i.revealed,
                        r = i.revealed === t + 1;
                      return (0, C.jsx)(
                        `span`,
                        {
                          className: `transition-colors motion-reduce:transition-none`,
                          style: {
                            width: `${(e.subtotal / i.total) * 100}%`,
                            backgroundColor: n
                              ? r
                                ? `var(--learning-block-accent)`
                                : E[t]
                              : `var(--bg-tertiary)`,
                          },
                        },
                        e.symbol,
                      );
                    }),
                  }),
                }),
                (0, C.jsxs)(`div`, {
                  role: `table`,
                  "aria-label": r.formatMessage({
                    id: `learningBlock.molarMassBuilder.tableAria`,
                    defaultMessage: `Elemental molar-mass calculation table`,
                  }),
                  className: `mt-3 flex flex-col gap-y-1 text-xs`,
                  children: [
                    (0, C.jsxs)(`div`, {
                      role: `row`,
                      className: `grid items-end gap-x-2`,
                      style: { gridTemplateColumns: D },
                      children: [
                        (0, C.jsx)(`span`, {
                          role: `columnheader`,
                          className: `text-token-text-secondary min-w-0 font-semibold break-words`,
                          children: r.formatMessage({
                            id: `learningBlock.molarMassBuilder.element`,
                            defaultMessage: `Element`,
                          }),
                        }),
                        (0, C.jsx)(`span`, {
                          role: `columnheader`,
                          className: `text-token-text-secondary min-w-0 text-right font-semibold break-words`,
                          children: r.formatMessage({
                            id: `learningBlock.molarMassBuilder.count`,
                            defaultMessage: `Count`,
                          }),
                        }),
                        (0, C.jsx)(`span`, {
                          role: `columnheader`,
                          className: `text-token-text-secondary min-w-0 text-right font-semibold break-words`,
                          children: r.formatMessage({
                            id: `learningBlock.molarMassBuilder.elementalMolarMass`,
                            defaultMessage: `Elem. molar mass`,
                          }),
                        }),
                        (0, C.jsx)(`span`, {
                          role: `columnheader`,
                          className: `text-token-text-secondary min-w-0 text-right font-semibold break-words`,
                          children: r.formatMessage({
                            id: `learningBlock.molarMassBuilder.subtotal`,
                            defaultMessage: `Subtotal`,
                          }),
                        }),
                      ],
                    }),
                    (0, C.jsxs)(`div`, {
                      role: `row`,
                      className: `grid items-center gap-x-2`,
                      style: { gridTemplateColumns: D },
                      children: [
                        (0, C.jsx)(`span`, {
                          className: `text-token-text-tertiary col-start-3 text-right`,
                          children: `g/mol`,
                        }),
                        (0, C.jsx)(`span`, {
                          className: `text-token-text-tertiary col-start-4 text-right`,
                          children: `g/mol`,
                        }),
                      ],
                    }),
                    i.contributions.map((e, t) => {
                      let n = i.revealed === t + 1,
                        a = o || t < i.revealed,
                        s = y(e.symbol);
                      return (0, C.jsxs)(
                        `div`,
                        {
                          role: `row`,
                          className: `border-token-border-light grid items-center gap-x-2 border-t py-1.5`,
                          style: { gridTemplateColumns: D },
                          children: [
                            (0, C.jsxs)(`span`, {
                              role: `cell`,
                              className: `flex min-w-0 items-center gap-1.5`,
                              children: [
                                (0, C.jsx)(`span`, {
                                  "aria-hidden": `true`,
                                  className: `size-2 shrink-0 rounded-full`,
                                  style: { backgroundColor: E[t] },
                                }),
                                (0, C.jsx)(`span`, {
                                  className: `font-semibold`,
                                  style: {
                                    color: n
                                      ? `var(--learning-block-accent)`
                                      : `var(--text-primary)`,
                                  },
                                  children: e.symbol,
                                }),
                              ],
                            }),
                            (0, C.jsxs)(`span`, {
                              role: `cell`,
                              className: `text-token-text-primary text-right`,
                              children: [
                                r.formatNumber(e.count),
                                ` `,
                                (0, C.jsx)(`span`, {
                                  "aria-hidden": `true`,
                                  className: `text-token-text-tertiary`,
                                  children: `×`,
                                }),
                              ],
                            }),
                            (0, C.jsxs)(`span`, {
                              role: `cell`,
                              className: `text-token-text-primary text-right`,
                              children: [
                                O(r, e.atomicMass, s),
                                ` `,
                                (0, C.jsx)(`span`, {
                                  "aria-hidden": `true`,
                                  className: `text-token-text-tertiary`,
                                  children: `=`,
                                }),
                              ],
                            }),
                            (0, C.jsx)(`span`, {
                              role: `cell`,
                              className: `text-right font-semibold`,
                              style: {
                                color: a
                                  ? n
                                    ? `var(--learning-block-accent)`
                                    : `var(--text-primary)`
                                  : `var(--text-tertiary)`,
                              },
                              children: a ? O(r, e.subtotal, s) : `—`,
                            }),
                          ],
                        },
                        e.symbol,
                      );
                    }),
                  ],
                }),
                (0, C.jsxs)(`div`, {
                  className: `border-token-border-heavy mt-1 flex items-baseline justify-between gap-3 border-t-2 pt-2`,
                  children: [
                    (0, C.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: p,
                    }),
                    (0, C.jsxs)(`span`, {
                      className: `text-lg font-semibold`,
                      children: [
                        f,
                        ` `,
                        (0, C.jsx)(`span`, {
                          className: `text-xs`,
                          children: `g/mol`,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (A = ({ values: e, setValues: t }) => {
        let r = n(),
          a = b(e),
          o = T.indexOf(a.compound),
          c = a.revealed === -1,
          l = a.revealed === a.contributions.length;
        return (0, C.jsxs)(s, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.molarMassBuilder.controlHelp`,
            defaultMessage: `Select a compound, start the step-by-step calculation, then add each elemental contribution to build the molar mass.`,
          }),
          children: [
            (0, C.jsx)(p, {
              inputs: [
                {
                  min: 0,
                  max: T.length - 1,
                  step: 1,
                  value: o,
                  options: w,
                  variable: r.formatMessage({
                    id: `learningBlock.molarMassBuilder.compound`,
                    defaultMessage: `Compound`,
                  }),
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.molarMassBuilder.compoundAria`,
                    defaultMessage: `Select a compound`,
                  }),
                  onChange: (e) =>
                    t(
                      (t) => ({
                        ...t,
                        compound: T[Math.round(e)] ?? `H2O`,
                        revealed: -1,
                      }),
                      i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, C.jsxs)(m, {
              columns: 2,
              children: [
                (0, C.jsx)(g, {
                  disabled: l,
                  onClick: () =>
                    t(
                      (e) => x(e),
                      i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  children: c
                    ? r.formatMessage({
                        id: `learningBlock.molarMassBuilder.startBuilding`,
                        defaultMessage: `Build step by step`,
                      })
                    : r.formatMessage({
                        id: `learningBlock.molarMassBuilder.addContribution`,
                        defaultMessage: `Add next contribution`,
                      }),
                }),
                (0, C.jsx)(g, {
                  disabled: c,
                  onClick: () =>
                    t(
                      (e) => ({ ...e, revealed: -1 }),
                      i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  children: r.formatMessage({
                    id: `learningBlock.molarMassBuilder.reset`,
                    defaultMessage: `Show full table`,
                  }),
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
j();
export { A as Controls, k as Visualization, k as default };
//# sourceMappingURL=visualization-f9441a2960ef.js.map
