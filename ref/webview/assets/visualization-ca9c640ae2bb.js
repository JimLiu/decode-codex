import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as m,
  i as h,
  n as g,
  r as _,
  t as v,
} from "./model-fd7375308d68.js";
var y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (s(),
      (y = i()),
      n(),
      c(),
      f(),
      m(),
      (b = a()),
      (x = (...e) => e.filter(Boolean).join(` `)),
      (S = (e) => Math.max(0, v.indexOf(e))),
      (C = (e) => ({
        rows: [
          e.formatMessage({
            id: `learningBlock.jointMarginalConditionalTable.passed`,
            defaultMessage: `Passed`,
          }),
          e.formatMessage({
            id: `learningBlock.jointMarginalConditionalTable.didNotPass`,
            defaultMessage: `Did not pass`,
          }),
        ],
        columns: [
          e.formatMessage({
            id: `learningBlock.jointMarginalConditionalTable.studied`,
            defaultMessage: `Studied`,
          }),
          e.formatMessage({
            id: `learningBlock.jointMarginalConditionalTable.didNotStudy`,
            defaultMessage: `Did not study`,
          }),
        ],
        modes: {
          joint: e.formatMessage({
            id: `learningBlock.jointMarginalConditionalTable.joint`,
            defaultMessage: `Joint`,
          }),
          marginal: e.formatMessage({
            id: `learningBlock.jointMarginalConditionalTable.marginal`,
            defaultMessage: `Marginal`,
          }),
          conditional: e.formatMessage({
            id: `learningBlock.jointMarginalConditionalTable.conditional`,
            defaultMessage: `Conditional`,
          }),
        },
      })),
      (w = (e, t) =>
        t === `joint`
          ? e.formatMessage({
              id: `learningBlock.jointMarginalConditionalTable.jointInstruction`,
              defaultMessage: `Select a cell to compare with all students.`,
            })
          : t === `marginal`
            ? e.formatMessage({
                id: `learningBlock.jointMarginalConditionalTable.marginalInstruction`,
                defaultMessage: `Select a row or column total to compare with all students.`,
              })
            : e.formatMessage({
                id: `learningBlock.jointMarginalConditionalTable.conditionalInstruction`,
                defaultMessage: `Select a cell, then its matching row or column total.`,
              })),
      (T = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = C(i),
          s = _(e),
          c = i.formatMessage({
            id: `learningBlock.jointMarginalConditionalTable.probabilityTypeAriaLabel`,
            defaultMessage: `Probability type`,
          });
        return (0, b.jsx)(u, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.jointMarginalConditionalTable.controlsDescription`,
            defaultMessage: `Choose joint, marginal, or conditional probability, then select cells or totals in the table.`,
          }),
          children: (0, b.jsx)(p, {
            inputs: [
              {
                variable: c,
                variableFormat: `text`,
                min: 0,
                max: v.length - 1,
                step: 1,
                value: S(s.mode),
                options: v.map((e, t) => ({ value: t, label: a.modes[e] })),
                ariaLabel: c,
                onChange: (e) => {
                  let t = v[Math.round(e)] ?? s.mode,
                    r = {
                      mode: t,
                      selectedRow: s.selectedRow,
                      selectedColumn: s.selectedColumn,
                      conditioningAxis:
                        t === `marginal`
                          ? `row`
                          : t === `conditional`
                            ? `column`
                            : s.conditioningAxis,
                    };
                  n(
                    { probabilityQuestion: h(r) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (E = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = C(t),
          i = _(e),
          a = n.rows[i.selectedRow],
          o = n.columns[i.selectedColumn],
          s = t.formatNumber(i.probability, { maximumFractionDigits: 3 }),
          c =
            i.mode === `joint`
              ? t.formatMessage(
                  {
                    id: `learningBlock.jointMarginalConditionalTable.jointCaption`,
                    defaultMessage: `P({rowLabel} and {columnLabel}) = {numerator}/{denominator} = {probability}.`,
                  },
                  {
                    rowLabel: a,
                    columnLabel: o,
                    numerator: i.numerator,
                    denominator: i.denominator,
                    probability: s,
                  },
                )
              : i.mode === `marginal`
                ? t.formatMessage(
                    {
                      id: `learningBlock.jointMarginalConditionalTable.marginalCaption`,
                      defaultMessage: `P({eventLabel}) = {numerator}/{denominator} = {probability}.`,
                    },
                    {
                      eventLabel: i.conditioningAxis === `row` ? a : o,
                      numerator: i.numerator,
                      denominator: i.denominator,
                      probability: s,
                    },
                  )
                : i.conditioningAxis === `row`
                  ? t.formatMessage(
                      {
                        id: `learningBlock.jointMarginalConditionalTable.conditionalByRowCaption`,
                        defaultMessage: `P({columnLabel} | {rowLabel}) = {numerator}/{denominator} = {probability}.`,
                      },
                      {
                        columnLabel: o,
                        rowLabel: a,
                        numerator: i.numerator,
                        denominator: i.denominator,
                        probability: s,
                      },
                    )
                  : t.formatMessage(
                      {
                        id: `learningBlock.jointMarginalConditionalTable.conditionalByColumnCaption`,
                        defaultMessage: `P({rowLabel} | {columnLabel}) = {numerator}/{denominator} = {probability}.`,
                      },
                      {
                        rowLabel: a,
                        columnLabel: o,
                        numerator: i.numerator,
                        denominator: i.denominator,
                        probability: s,
                      },
                    );
        return (0, b.jsx)(d, { children: (0, b.jsx)(l, { content: c }) });
      }),
      (D = ({
        ariaLabel: e,
        count: t,
        disabled: n,
        selected: r,
        style: i,
        onClick: a,
      }) =>
        (0, b.jsx)(`button`, {
          type: `button`,
          "aria-label": e,
          "aria-pressed": r,
          disabled: n,
          className: x(
            `text-token-text-primary flex h-12 w-full items-center justify-center bg-transparent px-2 tabular-nums transition-colors focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--learning-block-color-primary)]`,
            n ? `cursor-default` : `cursor-pointer`,
            !n &&
              !r &&
              `hover:bg-[color-mix(in_srgb,var(--learning-block-color-primary)_10%,transparent)]`,
          ),
          style: i,
          onClick: a,
          children: (0, b.jsx)(`span`, {
            className: `text-xs font-semibold`,
            children: t,
          }),
        })),
      (O = ({ selection: e, dividerLeft: t, dividerTop: n }) =>
        (0, b.jsx)(`div`, {
          className: x(
            `border-token-border-heavy min-h-0 border`,
            t && `border-l-2`,
            n && `border-t-2`,
          ),
          style:
            e === `numerator`
              ? {
                  background: `color-mix(in srgb, var(--learning-block-color-primary) 22%, transparent)`,
                  boxShadow: `inset 0 0 0 1px var(--learning-block-color-primary)`,
                }
              : e === `denominator`
                ? {
                    background: `color-mix(in srgb, var(--learning-block-color-companion) 22%, transparent)`,
                    boxShadow: `inset 0 0 0 1px var(--learning-block-color-companion)`,
                  }
                : void 0,
        })),
      (k = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          s = C(a),
          c = (0, y.useDeferredValue)(e),
          l = _(c),
          u = i === `thumbnail`,
          d = {
            background: `color-mix(in srgb, var(--learning-block-color-primary) 20%, transparent)`,
            boxShadow: `inset 0 0 0 2px var(--learning-block-color-primary)`,
          },
          f = {
            background: `color-mix(in srgb, var(--learning-block-color-companion) 20%, transparent)`,
            boxShadow: `inset 0 0 0 2px var(--learning-block-color-companion)`,
          },
          p = (e) => {
            let t = {
              mode: l.mode,
              selectedRow: l.selectedRow,
              selectedColumn: l.selectedColumn,
              conditioningAxis: l.conditioningAxis,
              ...e,
            };
            n(
              { probabilityQuestion: h(t) },
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          },
          m = (e, t) => {
            l.mode !== `marginal` && p({ selectedRow: e, selectedColumn: t });
          },
          v = (e, t) => {
            l.mode !== `joint` &&
              p({
                conditioningAxis: e,
                ...(e === `row` ? { selectedRow: t } : { selectedColumn: t }),
              });
          },
          x = (e, t) =>
            l.mode === `marginal` ||
            (l.mode === `conditional` &&
              (e === `row` ? l.selectedRow === t : l.selectedColumn === t)),
          S = a.formatMessage(
            {
              id: `learningBlock.jointMarginalConditionalTable.visualizationDescription`,
              defaultMessage: `This 2 by 2 table compares studying and passing for {studentCount, plural, one {# student} other {# students}}. For {mode} probability, divide the highlighted count, {numerator}, by the highlighted total, {denominator}, to get {probability}.`,
            },
            {
              studentCount: l.grandTotal,
              mode: s.modes[l.mode],
              numerator: l.numerator,
              denominator: l.denominator,
              probability: a.formatNumber(l.probability, {
                maximumFractionDigits: 3,
              }),
            },
          );
        return u
          ? (0, b.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center overflow-hidden p-2`,
              role: `img`,
              "aria-label": S,
              lang: a.locale,
              children: (0, b.jsxs)(`div`, {
                className: `grid`,
                style: {
                  width: 120,
                  height: 96,
                  gridTemplateColumns: `repeat(3, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(3, minmax(0, 1fr))`,
                },
                children: [
                  g.map((e, t) => [
                    ...e.map((e, n) =>
                      (0, b.jsx)(
                        O,
                        {
                          selection:
                            l.mode !== `marginal` &&
                            t === l.selectedRow &&
                            n === l.selectedColumn
                              ? `numerator`
                              : void 0,
                        },
                        `thumbnail-${t}-${n}`,
                      ),
                    ),
                    (0, b.jsx)(
                      O,
                      {
                        dividerLeft: !0,
                        selection:
                          l.mode !== `joint` &&
                          l.conditioningAxis === `row` &&
                          l.selectedRow === t
                            ? l.mode === `marginal`
                              ? `numerator`
                              : `denominator`
                            : void 0,
                      },
                      `thumbnail-row-total-${t}`,
                    ),
                  ]),
                  l.columnTotals.map((e, t) =>
                    (0, b.jsx)(
                      O,
                      {
                        dividerTop: !0,
                        selection:
                          l.mode !== `joint` &&
                          l.conditioningAxis === `column` &&
                          l.selectedColumn === t
                            ? l.mode === `marginal`
                              ? `numerator`
                              : `denominator`
                            : void 0,
                      },
                      s.columns[t],
                    ),
                  ),
                  (0, b.jsx)(O, {
                    dividerLeft: !0,
                    dividerTop: !0,
                    selection:
                      l.mode === `conditional` ? void 0 : `denominator`,
                  }),
                ],
              }),
            })
          : (0, b.jsx)(`div`, {
              className: `flex h-full w-full flex-col overflow-y-auto px-6 pb-6`,
              lang: a.locale,
              children: (0, b.jsxs)(`div`, {
                className: `mx-auto my-auto w-full max-w-[528px]`,
                "aria-label": S,
                "data-probability-mode": l.mode,
                children: [
                  (0, b.jsx)(`div`, {
                    className: `text-token-text-primary px-10 text-center text-lg [overflow-wrap:anywhere] break-words hyphens-auto`,
                    children: (0, b.jsx)(t, {
                      id: `learningBlock.jointMarginalConditionalTable.studyHabitsAndPassing`,
                      defaultMessage: `Study habits and passing`,
                    }),
                  }),
                  (0, b.jsx)(`div`, {
                    className: `text-token-text-secondary mb-3 min-h-8 px-4 text-center text-xs`,
                    children: w(a, l.mode),
                  }),
                  (0, b.jsxs)(`table`, {
                    className: `border-token-border-heavy mx-auto w-full max-w-[480px] table-fixed border-collapse border`,
                    children: [
                      (0, b.jsx)(`caption`, {
                        className: `sr-only`,
                        children: (0, b.jsx)(t, {
                          id: `learningBlock.jointMarginalConditionalTable.tableCaption`,
                          defaultMessage: `Counts for passing and studying, with row totals, column totals, and a grand total.`,
                        }),
                      }),
                      (0, b.jsxs)(`colgroup`, {
                        children: [
                          (0, b.jsx)(`col`, { className: `w-[25%]` }),
                          (0, b.jsx)(`col`, { className: `w-[25%]` }),
                          (0, b.jsx)(`col`, { className: `w-[25%]` }),
                          (0, b.jsx)(`col`, { className: `w-[25%]` }),
                        ],
                      }),
                      (0, b.jsx)(`thead`, {
                        children: (0, b.jsxs)(`tr`, {
                          children: [
                            (0, b.jsx)(`th`, {
                              scope: `col`,
                              className: `border-token-border-heavy text-token-text-secondary h-12 border px-1 py-2 text-left text-xs [overflow-wrap:anywhere] break-words hyphens-auto`,
                              children: (0, b.jsx)(t, {
                                id: `learningBlock.jointMarginalConditionalTable.outcome`,
                                defaultMessage: `Outcome`,
                              }),
                            }),
                            s.columns.map((e) =>
                              (0, b.jsx)(
                                `th`,
                                {
                                  scope: `col`,
                                  className: `border-token-border-heavy text-token-text-secondary h-12 border px-1 py-2 text-center text-xs [overflow-wrap:anywhere] break-words hyphens-auto`,
                                  children: e,
                                },
                                e,
                              ),
                            ),
                            (0, b.jsx)(`th`, {
                              scope: `col`,
                              className: `border-token-border-heavy text-token-text-secondary h-12 border-l-2 px-1 py-2 text-center text-xs font-semibold [overflow-wrap:anywhere] break-words hyphens-auto`,
                              children: (0, b.jsx)(t, {
                                id: `learningBlock.jointMarginalConditionalTable.total`,
                                defaultMessage: `Total`,
                              }),
                            }),
                          ],
                        }),
                      }),
                      (0, b.jsxs)(`tbody`, {
                        children: [
                          g.map((e, t) =>
                            (0, b.jsxs)(
                              `tr`,
                              {
                                children: [
                                  (0, b.jsx)(`th`, {
                                    scope: `row`,
                                    className: `border-token-border-heavy text-token-text-secondary h-12 border px-2 py-2 text-left text-xs [overflow-wrap:anywhere] break-words hyphens-auto`,
                                    children: s.rows[t],
                                  }),
                                  e.map((e, n) => {
                                    let r =
                                      l.mode !== `marginal` &&
                                      t === l.selectedRow &&
                                      n === l.selectedColumn;
                                    return (0, b.jsx)(
                                      `td`,
                                      {
                                        className: `border-token-border-heavy border p-0`,
                                        children: (0, b.jsx)(D, {
                                          ariaLabel: a.formatMessage(
                                            {
                                              id: `learningBlock.jointMarginalConditionalTable.interiorCellAriaLabel`,
                                              defaultMessage: `{rowLabel} and {columnLabel}: {count, plural, one {# student} other {# students}}`,
                                            },
                                            {
                                              rowLabel: s.rows[t],
                                              columnLabel: s.columns[n],
                                              count: e,
                                            },
                                          ),
                                          count: e,
                                          disabled: l.mode === `marginal`,
                                          selected: r,
                                          style: r ? d : void 0,
                                          onClick: () => m(t, n),
                                        }),
                                      },
                                      `${t}-${n}`,
                                    );
                                  }),
                                  (0, b.jsx)(`td`, {
                                    className: `border-token-border-heavy border border-l-2 p-0`,
                                    children: (0, b.jsx)(D, {
                                      ariaLabel: a.formatMessage(
                                        {
                                          id: `learningBlock.jointMarginalConditionalTable.rowTotalAriaLabel`,
                                          defaultMessage: `{rowLabel} row total: {count, plural, one {# student} other {# students}}`,
                                        },
                                        {
                                          rowLabel: s.rows[t],
                                          count: l.rowTotals[t],
                                        },
                                      ),
                                      count: l.rowTotals[t],
                                      disabled: !x(`row`, t),
                                      selected:
                                        l.mode !== `joint` &&
                                        l.conditioningAxis === `row` &&
                                        l.selectedRow === t,
                                      style:
                                        l.mode !== `joint` &&
                                        l.conditioningAxis === `row` &&
                                        l.selectedRow === t
                                          ? l.mode === `marginal`
                                            ? d
                                            : f
                                          : void 0,
                                      onClick: () => v(`row`, t),
                                    }),
                                  }),
                                ],
                              },
                              s.rows[t],
                            ),
                          ),
                          (0, b.jsxs)(`tr`, {
                            children: [
                              (0, b.jsx)(`th`, {
                                scope: `row`,
                                className: `border-token-border-heavy text-token-text-secondary h-12 border border-t-2 px-2 py-2 text-left text-xs font-semibold [overflow-wrap:anywhere] break-words hyphens-auto`,
                                children: (0, b.jsx)(t, {
                                  id: `learningBlock.jointMarginalConditionalTable.total`,
                                  defaultMessage: `Total`,
                                }),
                              }),
                              l.columnTotals.map((e, t) =>
                                (0, b.jsx)(
                                  `td`,
                                  {
                                    className: `border-token-border-heavy border border-t-2 p-0`,
                                    children: (0, b.jsx)(D, {
                                      ariaLabel: a.formatMessage(
                                        {
                                          id: `learningBlock.jointMarginalConditionalTable.columnTotalAriaLabel`,
                                          defaultMessage: `{columnLabel} column total: {count, plural, one {# student} other {# students}}`,
                                        },
                                        { columnLabel: s.columns[t], count: e },
                                      ),
                                      count: e,
                                      disabled: !x(`column`, t),
                                      selected:
                                        l.mode !== `joint` &&
                                        l.conditioningAxis === `column` &&
                                        l.selectedColumn === t,
                                      style:
                                        l.mode !== `joint` &&
                                        l.conditioningAxis === `column` &&
                                        l.selectedColumn === t
                                          ? l.mode === `marginal`
                                            ? d
                                            : f
                                          : void 0,
                                      onClick: () => v(`column`, t),
                                    }),
                                  },
                                  s.columns[t],
                                ),
                              ),
                              (0, b.jsx)(`td`, {
                                className: `border-token-border-heavy border-t-2 border-l-2 p-0`,
                                children: (0, b.jsx)(D, {
                                  ariaLabel: a.formatMessage(
                                    {
                                      id: `learningBlock.jointMarginalConditionalTable.grandTotalAriaLabel`,
                                      defaultMessage: `Grand total: {count, plural, one {# student} other {# students}}`,
                                    },
                                    { count: l.grandTotal },
                                  ),
                                  count: l.grandTotal,
                                  disabled: !0,
                                  selected: l.mode !== `conditional`,
                                  style: l.mode === `conditional` ? void 0 : f,
                                  onClick: () => {},
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, b.jsx)(`div`, {
                    className: `border-token-border-heavy mx-auto mt-6 min-h-[64px] max-w-[480px] border-t pt-4 text-center`,
                    "aria-live": `polite`,
                    children: (0, b.jsxs)(`div`, {
                      className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs`,
                      children: [
                        (0, b.jsxs)(`div`, {
                          className: `flex min-w-0 items-center gap-2`,
                          children: [
                            (0, b.jsx)(`span`, {
                              className: `h-2 w-2 shrink-0 rounded-full`,
                              style: {
                                backgroundColor: `var(--learning-block-color-primary)`,
                              },
                            }),
                            (0, b.jsx)(`span`, {
                              className: `min-w-0 [overflow-wrap:anywhere] break-words hyphens-auto`,
                              children: (0, b.jsx)(t, {
                                id: `learningBlock.jointMarginalConditionalTable.numerator`,
                                defaultMessage: `Selected count`,
                              }),
                            }),
                          ],
                        }),
                        (0, b.jsxs)(`div`, {
                          className: `flex min-w-0 items-center gap-2`,
                          children: [
                            (0, b.jsx)(`span`, {
                              className: `h-2 w-2 shrink-0 rounded-full`,
                              style: {
                                backgroundColor: `var(--learning-block-color-companion)`,
                              },
                            }),
                            (0, b.jsx)(`span`, {
                              className: `min-w-0 [overflow-wrap:anywhere] break-words hyphens-auto`,
                              children: (0, b.jsx)(t, {
                                id: `learningBlock.jointMarginalConditionalTable.denominator`,
                                defaultMessage: `Comparison total`,
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            });
      }));
  }))();
}
A();
export {
  E as JointMarginalConditionalTableCaption,
  T as JointMarginalConditionalTableControls,
  k as JointMarginalConditionalTableVisualization,
};
//# sourceMappingURL=visualization-ca9c640ae2bb.js.map
