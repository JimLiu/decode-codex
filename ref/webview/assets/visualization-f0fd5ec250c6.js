import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as _,
  c as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-a061927447b9.js";
var T, E;
function D() {
  return (D = e(() => {
    (r(),
      (T = t({
        country: {
          id: `learningBlock.sqlGroupBy.country`,
          defaultMessage: `Country`,
        },
        age: { id: `learningBlock.sqlGroupBy.age`, defaultMessage: `Age` },
      })),
      (E = (e, t) => e.formatMessage(t === `country` ? T.country : T.age)));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (c(),
      (O = a()),
      r(),
      l(),
      p(),
      h(),
      C(),
      D(),
      (k = o()),
      (A = t({
        country: {
          id: `learningBlock.sqlGroupBy.caption.country`,
          defaultMessage: `Grouping by country forms {resultCount, plural, one {# group} other {# groups}}.`,
        },
        age: {
          id: `learningBlock.sqlGroupBy.caption.age`,
          defaultMessage: `Grouping by age forms {resultCount, plural, one {# group} other {# groups}}.`,
        },
      })),
      (j = t({
        country: {
          id: `learningBlock.sqlGroupBy.visualizationDescription.country`,
          defaultMessage: `SQL GROUP BY collects customer rows that share the same country value into {groupCount, plural, one {# group} other {# groups}}. The result shows one row per distinct value and counts the matching customers: {resultSummary}.`,
        },
        age: {
          id: `learningBlock.sqlGroupBy.visualizationDescription.age`,
          defaultMessage: `SQL GROUP BY collects customer rows that share the same age value into {groupCount, plural, one {# group} other {# groups}}. The result shows one row per distinct value and counts the matching customers: {resultSummary}.`,
        },
      })),
      (M = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-third)`,
        `var(--learning-block-color-fourth)`,
      ]),
      (N = (e) => Math.max(0, S.indexOf(e))),
      (P = ({ values: e }) => {
        "use forget";
        let t = i(),
          { groupBy: n } = v(e),
          r = x(w, n).length;
        return (0, k.jsx)(f, {
          children: (0, k.jsx)(u, {
            children: t.formatMessage(A[n], { resultCount: r }),
          }),
        });
      }),
      (F = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          r = v(e),
          a = E(n, `country`),
          o = E(n, `age`),
          c = n.formatMessage({
            id: `learningBlock.sqlGroupBy.groupByControlLabel`,
            defaultMessage: `Group by column`,
          });
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(m, {
            inputs: [
              {
                ariaLabel: c,
                min: 0,
                max: S.length - 1,
                step: 1,
                value: N(r.groupBy),
                options: S.map((e, t) => ({
                  value: t,
                  label: e === `country` ? a : o,
                })),
                onChange: (e) => {
                  t(
                    { groupBy: S[e] ?? b },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          a = (0, O.useDeferredValue)(e),
          o = v(a),
          s = t === `thumbnail`,
          c = (0, O.useMemo)(() => x(w, o.groupBy), [o.groupBy]),
          l = y(o.groupBy),
          u = new Map(c.map((e, t) => [e.key, M[t % M.length]])),
          d = c.map((e) => `${e.key}: ${r.formatNumber(e.count)}`).join(`, `),
          f = r.formatMessage(j[o.groupBy], {
            groupCount: c.length,
            resultSummary: d,
          });
        return s
          ? (0, k.jsx)(`div`, {
              "aria-label": f,
              className: `text-token-text-primary flex h-full w-full items-center justify-center overflow-hidden p-6 text-xs`,
              role: `group`,
              children: (0, k.jsxs)(`div`, {
                className: `flex w-full max-w-80 items-center gap-2`,
                children: [
                  (0, k.jsx)(`div`, {
                    className: `min-w-0 flex-1`,
                    children: (0, k.jsx)(`div`, {
                      className: `border-token-border-light border-y`,
                      children: w.map((e) => {
                        let t = _(e, o.groupBy),
                          n = u.get(t) ?? M[0];
                        return (0, k.jsxs)(
                          `div`,
                          {
                            className: `flex h-4 items-center text-xs`,
                            children: [(0, k.jsx)(z, { color: n }), t],
                          },
                          e.customerId,
                        );
                      }),
                    }),
                  }),
                  (0, k.jsx)(R, {}),
                  (0, k.jsx)(`div`, {
                    className: `min-w-0 flex-1`,
                    children: (0, k.jsx)(`div`, {
                      className: `border-token-border-light min-h-16 border-y`,
                      children: c.map((e, t) =>
                        (0, k.jsxs)(
                          `div`,
                          {
                            className: `flex h-4 items-center justify-between gap-1 text-xs`,
                            children: [
                              (0, k.jsxs)(`span`, {
                                className: `min-w-0`,
                                children: [
                                  (0, k.jsx)(z, { color: M[t % M.length] }),
                                  e.key,
                                ],
                              }),
                              (0, k.jsxs)(`span`, {
                                className: `flex w-8 shrink-0 items-center justify-end gap-1`,
                                children: [
                                  (0, k.jsx)(`span`, {
                                    "aria-hidden": `true`,
                                    className: `inline-block h-1 shrink-0 rounded-full`,
                                    style: {
                                      backgroundColor: M[t % M.length],
                                      width: `${e.count * 8}px`,
                                    },
                                  }),
                                  (0, k.jsx)(`span`, {
                                    className: `text-xs font-semibold`,
                                    children: e.count,
                                  }),
                                ],
                              }),
                            ],
                          },
                          e.key,
                        ),
                      ),
                    }),
                  }),
                ],
              }),
            })
          : (0, k.jsx)(`div`, {
              "aria-label": f,
              className: `text-token-text-primary learning-block-wide-safe-spacing flex h-full w-full min-w-0 items-center justify-center overflow-hidden p-6 text-xs`,
              role: `group`,
              children: (0, k.jsxs)(`div`, {
                className: `w-full max-w-80`,
                children: [
                  (0, k.jsxs)(`section`, {
                    className: `min-w-0`,
                    "aria-labelledby": `sql-source-caption`,
                    children: [
                      (0, k.jsx)(`h3`, {
                        className: `h-4 text-center text-xs font-semibold`,
                        id: `sql-source-caption`,
                        children: `customers`,
                      }),
                      (0, k.jsx)(`div`, {
                        className: `overflow-hidden`,
                        children: (0, k.jsxs)(`table`, {
                          className: `border-token-border-light w-full table-fixed border-collapse border-y text-left text-xs`,
                          children: [
                            (0, k.jsx)(`thead`, {
                              children: (0, k.jsx)(`tr`, {
                                className: `h-5`,
                                children: [
                                  {
                                    key: `customerId`,
                                    label: `customer_id`,
                                    width: `31%`,
                                  },
                                  { key: `name`, label: `name`, width: `22%` },
                                  { key: `age`, label: `age`, width: `17%` },
                                  {
                                    key: `country`,
                                    label: `country`,
                                    width: `30%`,
                                  },
                                ].map((e) => {
                                  let t = e.key === o.groupBy;
                                  return (0, k.jsx)(
                                    `th`,
                                    {
                                      className: [
                                        `border-token-border-light border-b px-2 text-xs font-semibold`,
                                        t
                                          ? `border-b-2 border-b-[var(--learning-block-color-primary)]`
                                          : ``,
                                      ].join(` `),
                                      scope: `col`,
                                      style: { width: e.width },
                                      children: e.label,
                                    },
                                    e.key,
                                  );
                                }),
                              }),
                            }),
                            (0, k.jsx)(`tbody`, {
                              children: w.map((e, t) => {
                                let n = _(e, o.groupBy),
                                  r = u.get(n) ?? M[0];
                                return (0, k.jsxs)(
                                  `tr`,
                                  {
                                    className: [
                                      `h-4`,
                                      t < w.length - 1
                                        ? `border-token-border-light border-b`
                                        : ``,
                                    ].join(` `),
                                    children: [
                                      (0, k.jsx)(`td`, {
                                        className: `px-2 text-xs whitespace-nowrap`,
                                        children: e.customerId,
                                      }),
                                      (0, k.jsx)(`td`, {
                                        className: `truncate px-2 text-xs whitespace-nowrap`,
                                        children: e.name,
                                      }),
                                      (0, k.jsxs)(`td`, {
                                        className: `px-2 text-xs whitespace-nowrap`,
                                        children: [
                                          o.groupBy === `age`
                                            ? (0, k.jsx)(z, { color: r })
                                            : null,
                                          e.age,
                                        ],
                                      }),
                                      (0, k.jsxs)(`td`, {
                                        className: `px-2 text-xs whitespace-nowrap`,
                                        children: [
                                          o.groupBy === `country`
                                            ? (0, k.jsx)(z, { color: r })
                                            : null,
                                          e.country,
                                        ],
                                      }),
                                    ],
                                  },
                                  e.customerId,
                                );
                              }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  (0, k.jsx)(L, {}),
                  (0, k.jsxs)(`section`, {
                    className: `min-w-0`,
                    "aria-labelledby": `sql-query-caption`,
                    children: [
                      (0, k.jsx)(`h3`, {
                        className: `min-h-4 text-xs font-semibold break-words`,
                        id: `sql-query-caption`,
                        children: (0, k.jsx)(n, {
                          id: `learningBlock.sqlGroupBy.queryLabel`,
                          defaultMessage: `Query`,
                        }),
                      }),
                      (0, k.jsx)(`div`, {
                        className: `border-token-border-light m-0 border-y px-2 text-xs whitespace-pre-wrap`,
                        children: l,
                      }),
                    ],
                  }),
                  (0, k.jsx)(L, {}),
                  (0, k.jsxs)(`section`, {
                    className: `min-w-0`,
                    "aria-labelledby": `sql-result-caption`,
                    children: [
                      (0, k.jsx)(`h3`, {
                        className: `min-h-4 text-xs font-semibold break-words`,
                        id: `sql-result-caption`,
                        children: (0, k.jsx)(n, {
                          id: `learningBlock.sqlGroupBy.resultTableTitle`,
                          defaultMessage: `Result`,
                        }),
                      }),
                      (0, k.jsx)(`div`, {
                        className: `min-h-24 overflow-hidden`,
                        children: (0, k.jsxs)(`table`, {
                          className: `border-token-border-light w-full border-collapse border-y text-left text-xs`,
                          children: [
                            (0, k.jsx)(`thead`, {
                              children: (0, k.jsxs)(`tr`, {
                                className: `h-5`,
                                children: [
                                  (0, k.jsx)(`th`, {
                                    className: `border-token-border-light border-b px-2 text-xs font-semibold`,
                                    scope: `col`,
                                    children: o.groupBy,
                                  }),
                                  (0, k.jsx)(`th`, {
                                    className: `border-token-border-light border-b px-2 text-right text-xs font-semibold`,
                                    scope: `col`,
                                    children: `customer_count`,
                                  }),
                                ],
                              }),
                            }),
                            (0, k.jsx)(`tbody`, {
                              children: c.map((e, t) => {
                                let n = M[t % M.length];
                                return (0, k.jsxs)(
                                  `tr`,
                                  {
                                    className: [
                                      `h-4`,
                                      t < c.length - 1
                                        ? `border-token-border-light border-b`
                                        : ``,
                                    ].join(` `),
                                    children: [
                                      (0, k.jsxs)(`td`, {
                                        className: `px-2 text-xs font-semibold`,
                                        children: [
                                          (0, k.jsx)(z, { color: n }),
                                          e.key,
                                        ],
                                      }),
                                      (0, k.jsx)(`td`, {
                                        className: `px-2 text-right text-xs font-semibold`,
                                        children: e.count,
                                      }),
                                    ],
                                  },
                                  e.key,
                                );
                              }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (L = () =>
        (0, k.jsx)(`div`, {
          "aria-hidden": `true`,
          className: `text-token-text-secondary flex h-3 items-center justify-center`,
          "data-flow-connector": `vertical`,
          children: (0, k.jsx)(`svg`, {
            className: `h-3 w-2 overflow-visible`,
            fill: `none`,
            viewBox: `0 0 8 16`,
            children: (0, k.jsx)(g, {
              arrowHeadHalfWidth: 2.5,
              arrowHeadLength: 2.5,
              color: `currentColor`,
              from: { x: 4, y: 2 },
              strokeWidth: 1,
              to: { x: 4, y: 14 },
              variant: `roundedArrowAccent`,
            }),
          }),
        })),
      (R = () =>
        (0, k.jsx)(`div`, {
          "aria-hidden": `true`,
          className: `text-token-text-secondary flex w-4 shrink-0 items-center justify-center`,
          "data-flow-connector": `horizontal`,
          children: (0, k.jsx)(`svg`, {
            className: `text-token-text-secondary h-2 w-4 overflow-visible`,
            fill: `none`,
            viewBox: `0 0 16 8`,
            children: (0, k.jsx)(g, {
              arrowHeadHalfWidth: 2.5,
              arrowHeadLength: 2.5,
              color: `currentColor`,
              from: { x: 1.5, y: 4 },
              strokeWidth: 1,
              to: { x: 14.5, y: 4 },
              variant: `roundedArrowAccent`,
            }),
          }),
        })),
      (z = ({ color: e }) =>
        (0, k.jsx)(`span`, {
          "aria-hidden": `true`,
          className: `me-1 inline-block size-2 rounded-full align-middle`,
          style: { backgroundColor: e },
        })));
  }))();
}
B();
export {
  P as SqlGroupByCaption,
  F as SqlGroupByControls,
  I as SqlGroupByVisualization,
};
//# sourceMappingURL=visualization-f0fd5ec250c6.js.map
