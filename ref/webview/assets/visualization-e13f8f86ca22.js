import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, i as p, n as m, t as h } from "./model-379965cd8d4f.js";
var g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (a(),
      r(),
      s(),
      u(),
      f(),
      (g = o()),
      (_ = `var(--learning-block-color-primary)`),
      (v = `var(--learning-block-color-companion)`),
      (y = `var(--learning-block-accent)`),
      (b = (e, t) => {
        switch (e) {
          case `>`:
            return t.formatMessage({
              id: `learningBlock.spreadsheetIf.operatorGreaterThan`,
              defaultMessage: `is greater than`,
            });
          case `>=`:
            return t.formatMessage({
              id: `learningBlock.spreadsheetIf.operatorGreaterOrEqual`,
              defaultMessage: `is greater than or equal to`,
            });
          case `<`:
            return t.formatMessage({
              id: `learningBlock.spreadsheetIf.operatorLessThan`,
              defaultMessage: `is less than`,
            });
          case `<=`:
            return t.formatMessage({
              id: `learningBlock.spreadsheetIf.operatorLessOrEqual`,
              defaultMessage: `is less than or equal to`,
            });
        }
      }),
      (x = ({ values: e, setValues: t }) => {
        let r = i(),
          { safeValues: a } = p(e),
          o = r.formatMessage({
            id: `learningBlock.spreadsheetIf.inputControl`,
            defaultMessage: `A2 value`,
          }),
          s = r.formatMessage({
            id: `learningBlock.spreadsheetIf.comparisonControl`,
            defaultMessage: `B2 value`,
          });
        return (0, g.jsx)(c, {
          screenReaderContent: (0, g.jsx)(n, {
            id: `learningBlock.spreadsheetIf.controlsDescription`,
            defaultMessage: `Change either referenced cell to move the IF comparison across its boundary. The selected argument and result cell update together.`,
          }),
          children: (0, g.jsx)(d, {
            inputs: [
              l(`initial_input_value`, { ...m, step: 0.5 }, a, t, {
                variable: o,
                variableFormat: `text`,
                sliderStyle: `stepped`,
                ariaLabel: o,
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.spreadsheetIf.inputValue`,
                    defaultMessage: `A2 is {value, number}`,
                  },
                  { value: a.initial_input_value },
                ),
              }),
              l(`initial_comparison_value`, { ...h, step: 0.5 }, a, t, {
                variable: s,
                variableFormat: `text`,
                sliderStyle: `stepped`,
                ariaLabel: s,
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.spreadsheetIf.comparisonValue`,
                    defaultMessage: `B2 is {value, number}`,
                  },
                  { value: a.initial_comparison_value },
                ),
              }),
            ],
          }),
        });
      }),
      (S = ({ ratio: e, color: t }) =>
        (0, g.jsx)(`span`, {
          "aria-hidden": `true`,
          className: `block h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-secondary)]`,
          children: (0, g.jsx)(`span`, {
            className: `block h-full rounded-full transition-[width] duration-150 motion-reduce:transition-none`,
            style: { width: `${e * 100}%`, backgroundColor: t },
          }),
        })),
      (C = ({ values: e, presentationMode: n = `standard` }) => {
        let r = i(),
          {
            safeValues: a,
            inputRatio: o,
            comparisonRatio: s,
            isTrue: c,
            isEqual: l,
          } = p(e),
          u = r.formatMessage({
            id: `learningBlock.spreadsheetIf.met`,
            defaultMessage: `Met`,
          }),
          d = r.formatMessage({
            id: `learningBlock.spreadsheetIf.notMet`,
            defaultMessage: `Not met`,
          }),
          f = r.formatMessage({
            id: `learningBlock.spreadsheetIf.true`,
            defaultMessage: `TRUE`,
          }),
          m = r.formatMessage({
            id: `learningBlock.spreadsheetIf.false`,
            defaultMessage: `FALSE`,
          }),
          h = c ? u : d,
          x = c ? f : m,
          C = r.formatNumber(a.initial_input_value, {
            maximumFractionDigits: 2,
          }),
          w = r.formatNumber(a.initial_comparison_value, {
            maximumFractionDigits: 2,
          }),
          T = a.comparison_operator,
          E = r.formatMessage(
            {
              id: `learningBlock.spreadsheetIf.visualAria`,
              defaultMessage: `Spreadsheet IF formula. A2 is {input, number}; B2 is {comparison, number}. The test A2 {operator} B2 is {truth}. The {branch} argument is selected, so C2 displays {result}.{equality}`,
            },
            {
              input: a.initial_input_value,
              comparison: a.initial_comparison_value,
              operator: b(T, r),
              truth: x,
              branch: x,
              result: h,
              equality: l
                ? r.formatMessage({
                    id: `learningBlock.spreadsheetIf.equalAria`,
                    defaultMessage: `The two referenced values are equal.`,
                  })
                : ``,
            },
          );
        return n === `thumbnail`
          ? (0, g.jsx)(`div`, {
              role: `img`,
              "aria-label": E,
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-2`,
              children: (0, g.jsxs)(`div`, {
                className: `grid w-full items-center gap-1`,
                style: {
                  gridTemplateColumns: `minmax(0, 1fr) 8px minmax(0, 1fr)`,
                },
                children: [
                  (0, g.jsxs)(`div`, {
                    className: `flex min-w-0 flex-col gap-1.5`,
                    children: [
                      (0, g.jsx)(S, { ratio: o, color: _ }),
                      (0, g.jsx)(S, { ratio: s, color: v }),
                    ],
                  }),
                  (0, g.jsx)(`span`, {
                    "aria-hidden": `true`,
                    className: `h-5 border-t border-r border-b border-[var(--border-heavy)]`,
                  }),
                  (0, g.jsxs)(`span`, {
                    "aria-hidden": `true`,
                    className: `flex min-w-0 flex-col gap-1`,
                    children: [
                      (0, g.jsx)(`span`, {
                        className: t(
                          `block h-2.5 rounded-sm border`,
                          c
                            ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`
                            : `border-[var(--border-light)] bg-[var(--bg-secondary)]`,
                        ),
                      }),
                      (0, g.jsx)(`span`, {
                        className: t(
                          `block h-2.5 rounded-sm border`,
                          c
                            ? `border-[var(--border-light)] bg-[var(--bg-secondary)]`
                            : `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`,
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            })
          : (0, g.jsxs)(`div`, {
              role: `img`,
              "aria-label": E,
              "data-learning-block-wide-width": `42rem`,
              className: t(
                `w-full`,
                `text-token-text-primary @container mx-auto flex w-full max-w-[680px] flex-col justify-center gap-3 px-6 pb-6`,
              ),
              children: [
                (0, g.jsxs)(`div`, {
                  className: `rounded-lg border border-[var(--border-light)]`,
                  children: [
                    (0, g.jsxs)(`div`, {
                      className: `grid items-start gap-2 border-b border-[var(--border-light)] bg-[var(--bg-secondary)] px-3 py-2`,
                      style: { gridTemplateColumns: `28px minmax(0, 1fr)` },
                      children: [
                        (0, g.jsx)(`span`, {
                          className: `text-token-text-secondary flex h-full items-center border-r border-[var(--border-light)] text-xs font-semibold`,
                          children: `C2`,
                        }),
                        (0, g.jsxs)(`span`, {
                          className: `min-w-0 text-lg font-semibold break-words`,
                          children: [
                            `=IF(`,
                            (0, g.jsx)(`span`, {
                              style: { color: _ },
                              children: `A2`,
                            }),
                            T,
                            (0, g.jsx)(`span`, {
                              style: { color: v },
                              children: `B2`,
                            }),
                            `,"${u}",`,
                            (0, g.jsx)(`wbr`, {}),
                            (0, g.jsx)(`span`, {
                              className: `whitespace-nowrap`,
                              children: `"${d}")`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, g.jsxs)(`div`, {
                      className: `grid text-center text-xs`,
                      style: {
                        gridTemplateColumns: `28px minmax(0, 0.8fr) minmax(0, 0.9fr) minmax(0, 1.4fr)`,
                      },
                      children: [
                        (0, g.jsx)(`div`, {
                          className: `border-r border-b border-[var(--border-light)] bg-[var(--bg-secondary)]`,
                        }),
                        [`A`, `B`, `C`].map((e) =>
                          (0, g.jsx)(
                            `div`,
                            {
                              className: `text-token-text-secondary border-r border-b border-[var(--border-light)] bg-[var(--bg-secondary)] py-1 font-semibold last:border-r-0`,
                              children: e,
                            },
                            e,
                          ),
                        ),
                        (0, g.jsx)(`div`, {
                          className: `text-token-text-secondary flex items-center justify-center border-r border-b border-[var(--border-light)] bg-[var(--bg-secondary)] font-semibold`,
                          children: `1`,
                        }),
                        [
                          r.formatMessage({
                            id: `learningBlock.spreadsheetIf.testedHeader`,
                            defaultMessage: `Tested`,
                          }),
                          r.formatMessage({
                            id: `learningBlock.spreadsheetIf.compareHeader`,
                            defaultMessage: `Compare`,
                          }),
                          r.formatMessage({
                            id: `learningBlock.spreadsheetIf.resultHeader`,
                            defaultMessage: `Result`,
                          }),
                        ].map((e) =>
                          (0, g.jsx)(
                            `div`,
                            {
                              className: `text-token-text-secondary flex min-h-8 min-w-0 items-center justify-center border-r border-b border-[var(--border-light)] px-1 py-1 text-center font-semibold break-all last:border-r-0`,
                              children: e,
                            },
                            e,
                          ),
                        ),
                        (0, g.jsx)(`div`, {
                          className: `text-token-text-secondary flex items-center justify-center border-r border-[var(--border-light)] bg-[var(--bg-secondary)] font-semibold`,
                          children: `2`,
                        }),
                        (0, g.jsxs)(`div`, {
                          className: `flex h-16 min-w-0 flex-col justify-center gap-1 border-r border-[var(--border-light)] px-2 py-1 font-semibold`,
                          style: { color: _ },
                          children: [
                            (0, g.jsx)(`span`, {
                              className: `text-lg`,
                              children: C,
                            }),
                            (0, g.jsx)(S, { ratio: o, color: _ }),
                          ],
                        }),
                        (0, g.jsxs)(`div`, {
                          className: `flex h-16 min-w-0 flex-col justify-center gap-1 border-r border-[var(--border-light)] px-2 py-1 font-semibold`,
                          style: { color: v },
                          children: [
                            (0, g.jsx)(`span`, {
                              className: `text-lg`,
                              children: w,
                            }),
                            (0, g.jsx)(S, { ratio: s, color: v }),
                          ],
                        }),
                        (0, g.jsx)(`div`, {
                          className: `flex h-16 min-w-0 items-center justify-center bg-[var(--learning-block-accent-surface)] px-2 py-1 text-lg font-semibold break-words`,
                          style: { color: y },
                          children: h,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, g.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-semibold`,
                  children: [
                    (0, g.jsxs)(`span`, {
                      className: `text-token-text-secondary`,
                      children: [
                        (0, g.jsx)(`span`, {
                          style: { color: _ },
                          children: C,
                        }),
                        ` `,
                        T,
                        ` `,
                        (0, g.jsx)(`span`, {
                          style: { color: v },
                          children: w,
                        }),
                        ` = `,
                        (0, g.jsx)(`span`, {
                          style: { color: y },
                          children: x,
                        }),
                        l ? ` (=)` : ``,
                      ],
                    }),
                    (0, g.jsxs)(`span`, {
                      className: `flex items-center gap-3`,
                      children: [
                        (0, g.jsx)(`span`, {
                          className: `text-token-text-tertiary`,
                          "aria-hidden": `true`,
                          children: `→`,
                        }),
                        (0, g.jsxs)(`span`, {
                          className: t(
                            `rounded-full border px-2 py-1 transition-colors duration-150 motion-reduce:transition-none`,
                            c
                              ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`
                              : `text-token-text-tertiary border-[var(--border-light)]`,
                          ),
                          style: c ? { color: y } : void 0,
                          children: [f, ` · `, u],
                        }),
                      ],
                    }),
                    (0, g.jsxs)(`span`, {
                      className: t(
                        `rounded-full border px-2 py-1 transition-colors duration-150 motion-reduce:transition-none`,
                        c
                          ? `text-token-text-tertiary border-[var(--border-light)]`
                          : `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`,
                      ),
                      style: c ? void 0 : { color: y },
                      children: [m, ` · `, d],
                    }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
w();
export { x as SpreadsheetIfControls, C as SpreadsheetIfVisualization };
//# sourceMappingURL=visualization-e13f8f86ca22.js.map
