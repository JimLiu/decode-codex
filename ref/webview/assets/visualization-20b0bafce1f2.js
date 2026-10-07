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
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  s as v,
  t as y,
} from "./model-f6e5e84f2aaf.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      s(),
      d(),
      g(),
      (b = i()),
      (x = [
        { value: 1, label: `1` },
        { value: 2, label: `2` },
      ]),
      (S = () =>
        `border-token-border-heavy flex h-8 min-w-8 items-center justify-center rounded-md border font-mono text-sm font-semibold transition-colors`),
      (C = `border-[var(--learning-block-color-primary)] bg-[color-mix(in_srgb,var(--learning-block-color-primary)_14%,transparent)] text-token-text-primary`),
      (w = `border-[var(--learning-block-color-companion)] bg-[color-mix(in_srgb,var(--learning-block-color-companion)_14%,transparent)] text-token-text-primary`),
      (T = `border-token-border-heavy bg-token-bg-secondary`),
      (E = `border-[var(--learning-block-color-primary)] bg-[color-mix(in_srgb,var(--learning-block-color-primary)_20%,transparent)] ring-2 ring-[color-mix(in_srgb,var(--learning-block-color-primary)_15%,transparent)]`),
      (D = `text-token-text-secondary translate-y-3 pb-1 font-mono text-xl`),
      (O = (...e) => e.filter(Boolean).join(` `)),
      (k = (e) =>
        `\\left(AB\\right)_{${e.selectedRow}${e.selectedColumn}}=${e.terms.map((e) => `(${e.left}\\cdot ${e.right})`).join(`+`)}=${e.result}`),
      (A = ({ values: e }) =>
        (0, b.jsx)(u, {
          children: (0, b.jsx)(c, { content: k(p(e)), format: `katex` }),
        })),
      (j = ({
        label: e,
        matrix: t,
        highlightedRow: n,
        highlightedColumn: i,
        selectedCell: a,
        onCellClick: o,
      }) => {
        let s = r();
        return (0, b.jsxs)(`div`, {
          className: `flex flex-col items-center gap-1.5`,
          children: [
            (0, b.jsx)(`div`, {
              className: `text-token-text-primary font-serif text-lg leading-none italic`,
              children: e,
            }),
            (0, b.jsxs)(`div`, {
              className: `flex items-stretch gap-1`,
              children: [
                (0, b.jsx)(`div`, {
                  className: `border-token-border-heavy w-2 rounded-l-md border-y-2 border-l-2`,
                  "aria-hidden": !0,
                }),
                (0, b.jsx)(`div`, {
                  className: `grid gap-1.5`,
                  style: {
                    gridTemplateColumns: `repeat(${t[0]?.length ?? 1}, minmax(0, 1fr))`,
                  },
                  children: t.flatMap((t, r) =>
                    t.map((t, c) => {
                      let l = n === r,
                        u = i === c,
                        d = a?.row === r && a.column === c,
                        f = O(
                          S(),
                          l && C,
                          u && w,
                          l && u && T,
                          d && E,
                          !l &&
                            !u &&
                            !d &&
                            `bg-token-bg-primary text-token-text-primary`,
                        );
                      return o
                        ? (0, b.jsx)(
                            `button`,
                            {
                              type: `button`,
                              "aria-pressed": d,
                              "aria-label": s.formatMessage(
                                {
                                  id: `learningBlock.matrixMultiplicationRowColumnRule.cellLabel`,
                                  defaultMessage: `{matrix} row {row}, column {column}, value {value}`,
                                },
                                {
                                  matrix: e,
                                  row: r + 1,
                                  column: c + 1,
                                  value: t,
                                },
                              ),
                              className: O(
                                f,
                                `cursor-pointer hover:border-token-text-primary`,
                              ),
                              onClick: () => o(r, c),
                              children: t,
                            },
                            `${e}-${r}-${c}`,
                          )
                        : (0, b.jsx)(
                            `div`,
                            { className: f, children: t },
                            `${e}-${r}-${c}`,
                          );
                    }),
                  ),
                }),
                (0, b.jsx)(`div`, {
                  className: `border-token-border-heavy w-2 rounded-r-md border-y-2 border-r-2`,
                  "aria-hidden": !0,
                }),
              ],
            }),
          ],
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = i.formatMessage({
            id: `learningBlock.matrixMultiplicationRowColumnRule.rowControl`,
            defaultMessage: `Row`,
          }),
          c = i.formatMessage({
            id: `learningBlock.matrixMultiplicationRowColumnRule.columnControl`,
            defaultMessage: `Column`,
          });
        return (0, b.jsx)(l, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.matrixMultiplicationRowColumnRule.controls`,
            defaultMessage: `Choose a result row and column. The highlighted row of A and column of B combine to produce that entry of AB.`,
          }),
          children: (0, b.jsx)(f, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                min: m.min,
                max: m.max,
                step: m.step,
                value: o.selectedRow,
                options: x,
                onChange: (e) =>
                  n(
                    { ...o, selectedRow: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: c,
                variableFormat: `text`,
                min: _.min,
                max: _.max,
                step: _.step,
                value: o.selectedColumn,
                options: x,
                onChange: (e) =>
                  n(
                    { ...o, selectedColumn: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = p(o),
          c = n === `thumbnail`,
          l = i.formatMessage(
            {
              id: `learningBlock.matrixMultiplicationRowColumnRule.visualization`,
              defaultMessage: `Matrix product entry row {row}, column {column} uses row {row} from A and column {column} from B. The result is {result}.`,
            },
            { row: s.selectedRow, column: s.selectedColumn, result: s.result },
          ),
          u = (0, b.jsx)(`div`, {
            className: `w-full max-w-[620px]`,
            role: `img`,
            "aria-label": l,
            children: (0, b.jsxs)(`div`, {
              className: `flex flex-nowrap items-center justify-center gap-2`,
              children: [
                (0, b.jsx)(j, {
                  label: `A`,
                  matrix: y,
                  highlightedRow: s.rowIndex,
                }),
                (0, b.jsx)(`div`, { className: D, children: `×` }),
                (0, b.jsx)(j, {
                  label: `B`,
                  matrix: h,
                  highlightedColumn: s.columnIndex,
                }),
                (0, b.jsx)(`div`, { className: D, children: `=` }),
                (0, b.jsx)(j, {
                  label: `AB`,
                  matrix: s.productMatrix,
                  selectedCell: { row: s.rowIndex, column: s.columnIndex },
                  onCellClick: (e, n) => {
                    t(
                      { selectedRow: e + 1, selectedColumn: n + 1 },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                }),
              ],
            }),
          });
        return c
          ? (0, b.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center overflow-hidden p-1`,
              role: `img`,
              "aria-label": l,
              children: (0, b.jsxs)(`div`, {
                className: `bg-token-bg-primary grid h-[74px] w-[74px] grid-cols-[auto_auto_auto] items-center justify-center gap-1 p-1`,
                children: [
                  (0, b.jsx)(`div`, {
                    className: `flex flex-col gap-1`,
                    children: (0, b.jsx)(`div`, {
                      className: `flex gap-0.5`,
                      children: s.selectedRowValues.map((e, t) =>
                        (0, b.jsx)(
                          `div`,
                          {
                            className: `flex h-2.5 w-2.5 items-center justify-center rounded-[2px] bg-[color-mix(in_srgb,var(--learning-block-color-primary)_18%,transparent)] font-mono text-[6px] font-semibold`,
                            children: e,
                          },
                          `thumbnail-row-${t}`,
                        ),
                      ),
                    }),
                  }),
                  (0, b.jsx)(`div`, {
                    className: `flex flex-col gap-0.5`,
                    children: s.selectedColumnValues.map((e, t) =>
                      (0, b.jsx)(
                        `div`,
                        {
                          className: `flex h-2.5 w-2.5 items-center justify-center rounded-[2px] bg-[color-mix(in_srgb,var(--learning-block-color-companion)_18%,transparent)] font-mono text-[6px] font-semibold`,
                          children: e,
                        },
                        `thumbnail-column-${t}`,
                      ),
                    ),
                  }),
                  (0, b.jsx)(`div`, {
                    className: `flex h-4 w-4 items-center justify-center rounded-[3px] border border-[var(--learning-block-color-primary)] bg-[color-mix(in_srgb,var(--learning-block-color-primary)_22%,transparent)] font-mono text-[7px] font-bold`,
                    children: s.result,
                  }),
                ],
              }),
            })
          : (0, b.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-2`,
              children: u,
            });
      }));
  }))();
}
P();
export {
  A as MatrixMultiplicationRowColumnRuleCaption,
  M as MatrixMultiplicationRowColumnRuleControls,
  N as MatrixMultiplicationRowColumnRuleVisualization,
};
//# sourceMappingURL=visualization-20b0bafce1f2.js.map
