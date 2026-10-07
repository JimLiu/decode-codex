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
import { a as h, i as g, n as _, r as v } from "./model-6157f9be0476.js";
var y, b, x, S, C;
function w() {
  return (w = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      v(),
      (y = i()),
      (b = f([
        { value: 0, label: `0` },
        { value: 1, label: `1` },
        { value: 2, label: `2` },
        { value: 3, label: `3` },
        { value: 4, label: `4` },
        { value: 5, label: `5` },
      ])),
      (x = ({ values: e }) => {
        let t = r(),
          n = _(e);
        return (0, y.jsx)(u, {
          children: (0, y.jsx)(c, {
            children: t.formatMessage(
              {
                id: `learningBlock.twoDimensionalArrayIndexing.caption`,
                defaultMessage: `{expression} selects {value, number}`,
              },
              {
                expression: `array[${n.rowIndex}][${n.columnIndex}]`,
                value: n.selectedValue,
              },
            ),
          }),
        });
      }),
      (S = ({ values: e, setValues: n }) => {
        let i = r(),
          o = g(e),
          s = a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE;
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.twoDimensionalArrayIndexing.controlsDescription`,
            defaultMessage: `Choose a zero-based row index and column index. The highlighted cell is the value selected by {expression}.`,
            values: { expression: `array[row][col]` },
          }),
          children: (0, y.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.twoDimensionalArrayIndexing.row.ariaLabel`,
                  defaultMessage: `Row index`,
                }),
                variable: i.formatMessage({
                  id: `learningBlock.twoDimensionalArrayIndexing.row.label`,
                  defaultMessage: `Row index`,
                }),
                min: 0,
                max: o.rows - 1,
                step: 1,
                value: o.rowIndex,
                options: b.slice(0, o.rows),
                onChange: (e) => n({ ...o, rowIndex: e }, s),
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.twoDimensionalArrayIndexing.column.ariaLabel`,
                  defaultMessage: `Column index`,
                }),
                variable: i.formatMessage({
                  id: `learningBlock.twoDimensionalArrayIndexing.column.label`,
                  defaultMessage: `Column index`,
                }),
                min: 0,
                max: o.columns - 1,
                step: 1,
                value: o.columnIndex,
                options: b.slice(0, o.columns),
                onChange: (e) => n({ ...o, columnIndex: e }, s),
              },
            ],
          }),
        });
      }),
      (C = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = _(e),
          o = n === `thumbnail`,
          s = i.formatMessage(
            {
              id: `learningBlock.twoDimensionalArrayIndexing.visualizationDescription`,
              defaultMessage: `A {rows, number} by {columns, number} array. Row {row, number} and column {column, number} meet at {expression}, which selects {value, number}. Valid row indices are 0 through {lastRow, number}; valid column indices are 0 through {lastColumn, number}.`,
            },
            {
              rows: a.rows,
              columns: a.columns,
              row: a.rowIndex,
              column: a.columnIndex,
              expression: `array[${a.rowIndex}][${a.columnIndex}]`,
              value: a.selectedValue,
              lastRow: a.rows - 1,
              lastColumn: a.columns - 1,
            },
          );
        return o
          ? (0, y.jsx)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `flex h-full w-full items-center justify-center p-2`,
              children: (0, y.jsx)(`div`, {
                className: `grid w-full content-center gap-px`,
                style: {
                  gridTemplateColumns: `repeat(${a.columns}, minmax(0, 1fr))`,
                },
                children: Array.from({ length: a.rows }, (e, t) =>
                  Array.from({ length: a.columns }, (e, n) => {
                    let r = t === a.rowIndex && n === a.columnIndex,
                      i = t === a.rowIndex || n === a.columnIndex;
                    return (0, y.jsx)(
                      `div`,
                      {
                        className: `h-3 rounded-sm border`,
                        style: {
                          borderColor: r
                            ? `var(--learning-block-accent)`
                            : `var(--border-light)`,
                          borderWidth: r ? 2 : 1,
                          background: r
                            ? `var(--learning-block-accent-surface)`
                            : i
                              ? `var(--bg-secondary)`
                              : `var(--bg-primary)`,
                        },
                      },
                      `thumbnail-cell-${t}-${n}`,
                    );
                  }),
                ),
              }),
            })
          : (0, y.jsx)(`div`, {
              role: `img`,
              "aria-label": s,
              "data-learning-block-wide-width": `44rem`,
              "data-two-dimensional-array-indexing-visualization": !0,
              className: `text-token-text-primary flex h-[252px] w-full items-center justify-center px-6 pb-6`,
              children: (0, y.jsxs)(`div`, {
                className: `flex w-full max-w-[580px] flex-col gap-2`,
                children: [
                  (0, y.jsxs)(`div`, {
                    className: `text-token-text-secondary flex items-center justify-between gap-3 text-xs font-semibold`,
                    children: [
                      (0, y.jsx)(`span`, {
                        children: (0, y.jsx)(t, {
                          id: `learningBlock.twoDimensionalArrayIndexing.rowHeading`,
                          defaultMessage: `Row index ↓`,
                        }),
                      }),
                      (0, y.jsx)(`span`, {
                        children: (0, y.jsx)(t, {
                          id: `learningBlock.twoDimensionalArrayIndexing.columnHeading`,
                          defaultMessage: `Column index →`,
                        }),
                      }),
                    ],
                  }),
                  (0, y.jsxs)(`div`, {
                    className: `grid h-[180px] gap-1`,
                    style: {
                      gridTemplateColumns: `44px repeat(${a.columns}, minmax(0, 1fr))`,
                      gridTemplateRows: `28px repeat(${a.rows}, minmax(0, 1fr))`,
                    },
                    children: [
                      (0, y.jsx)(`div`, { className: `min-h-7` }),
                      Array.from({ length: a.columns }, (e, t) =>
                        (0, y.jsx)(
                          `div`,
                          {
                            className: `flex min-h-7 items-center justify-center rounded-md text-xs font-semibold`,
                            style: {
                              color:
                                t === a.columnIndex
                                  ? `var(--learning-block-accent)`
                                  : `var(--text-secondary)`,
                              background:
                                t === a.columnIndex
                                  ? `var(--learning-block-accent-surface)`
                                  : `transparent`,
                            },
                            children: i.formatNumber(t, { useGrouping: !1 }),
                          },
                          `column-${t}`,
                        ),
                      ),
                      Array.from({ length: a.rows }, (e, t) =>
                        (0, y.jsxs)(
                          `div`,
                          {
                            className: `contents`,
                            children: [
                              (0, y.jsx)(`div`, {
                                className: `flex min-h-0 items-center justify-center rounded-md text-xs font-semibold`,
                                style: {
                                  color:
                                    t === a.rowIndex
                                      ? `var(--learning-block-accent)`
                                      : `var(--text-secondary)`,
                                  background:
                                    t === a.rowIndex
                                      ? `var(--learning-block-accent-surface)`
                                      : `transparent`,
                                },
                                children: i.formatNumber(t, {
                                  useGrouping: !1,
                                }),
                              }),
                              Array.from({ length: a.columns }, (e, n) => {
                                let r = t === a.rowIndex && n === a.columnIndex,
                                  o = t === a.rowIndex || n === a.columnIndex;
                                return (0, y.jsx)(
                                  `div`,
                                  {
                                    className: `flex min-h-0 items-center justify-center rounded-md border text-xs font-semibold transition-colors`,
                                    style: {
                                      borderColor: r
                                        ? `var(--learning-block-accent)`
                                        : `var(--border-light)`,
                                      borderWidth: r ? 2 : 1,
                                      background: r
                                        ? `var(--learning-block-accent-surface)`
                                        : o
                                          ? `var(--bg-secondary)`
                                          : `var(--bg-primary)`,
                                      color: r
                                        ? `var(--learning-block-accent)`
                                        : `var(--text-primary)`,
                                    },
                                    children: i.formatNumber(h(t, n), {
                                      useGrouping: !1,
                                    }),
                                  },
                                  `cell-${t}-${n}`,
                                );
                              }),
                            ],
                          },
                          `row-${t}`,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
w();
export { x as Caption, S as Controls, C as Visualization };
//# sourceMappingURL=visualization-4630a4b62cf2.js.map
