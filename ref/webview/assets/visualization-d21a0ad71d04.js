import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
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
import {
  a as v,
  c as y,
  i as b,
  n as x,
  o as S,
  r as C,
  s as w,
} from "./model-f4de27b0379a.js";
var T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X;
function Z() {
  return (Z = e(() => {
    (l(),
      a(),
      (T = o()),
      r(),
      u(),
      m(),
      g(),
      S(),
      (E = s()),
      (D = {
        inner: `INNER JOIN`,
        left: `LEFT JOIN`,
        right: `RIGHT JOIN`,
        full: `FULL OUTER JOIN`,
      }),
      (O = h([
        { value: 0, label: `INNER JOIN` },
        { value: 1, label: `LEFT JOIN` },
        { value: 2, label: `RIGHT JOIN` },
        { value: 3, label: `FULL OUTER JOIN` },
      ])),
      (k = {
        1: `var(--learning-block-color-primary)`,
        2: `var(--learning-block-color-companion)`,
        3: `var(--learning-block-color-third)`,
        4: `var(--learning-block-color-fourth)`,
      }),
      (A = (e) => ({
        backgroundColor: `color-mix(in srgb, ${k[e]} 12%, transparent)`,
      })),
      (j = `border-token-border-light w-full table-fixed border-collapse border-y text-left text-xs`),
      (M = `border-token-border-light h-8 border-b px-2 align-middle text-xs font-semibold`),
      (N = `h-5 px-2 align-middle text-xs whitespace-nowrap`),
      (P = (e) => Math.max(0, v.indexOf(e))),
      (F = ({ joinKey: e }) =>
        (0, E.jsx)(`span`, {
          "aria-hidden": `true`,
          className: `me-1 inline-block size-2 shrink-0 rounded-full`,
          style: { backgroundColor: k[e] },
        })),
      (I = ({ id: e, side: t }) =>
        (0, E.jsx)(`h3`, {
          className: `text-token-text-primary min-h-5 text-center text-xs font-semibold`,
          id: e,
          children:
            t === `left`
              ? (0, E.jsx)(n, {
                  id: `learningBlock.sqlJoin.leftTable`,
                  defaultMessage: `Left table`,
                })
              : (0, E.jsx)(n, {
                  id: `learningBlock.sqlJoin.rightTable`,
                  defaultMessage: `Right table`,
                }),
        })),
      (L = ({ labelledBy: e, retainedKeys: n }) =>
        (0, E.jsxs)(`section`, {
          className: `min-w-0`,
          "aria-labelledby": e,
          children: [
            (0, E.jsx)(I, { id: e, side: `left` }),
            (0, E.jsx)(`div`, {
              className: `overflow-hidden`,
              children: (0, E.jsxs)(`table`, {
                className: j,
                children: [
                  (0, E.jsxs)(`colgroup`, {
                    children: [
                      (0, E.jsx)(`col`, { className: `w-[42%]` }),
                      (0, E.jsx)(`col`, { className: `w-[58%]` }),
                    ],
                  }),
                  (0, E.jsx)(`thead`, {
                    children: (0, E.jsxs)(`tr`, {
                      children: [
                        (0, E.jsx)(`th`, {
                          className: `${M} border-b-2 border-b-[var(--learning-block-accent)]`,
                          scope: `col`,
                          children: `customer_id`,
                        }),
                        (0, E.jsx)(`th`, {
                          className: M,
                          scope: `col`,
                          children: `customer`,
                        }),
                      ],
                    }),
                  }),
                  (0, E.jsx)(`tbody`, {
                    children: C.map((e, r) => {
                      let i = n.has(e.customerId);
                      return (0, E.jsxs)(
                        `tr`,
                        {
                          className: t(
                            `transition-opacity motion-reduce:transition-none`,
                            r < C.length - 1 &&
                              `border-token-border-light border-b`,
                            !i && `opacity-35`,
                          ),
                          "data-included": i ? `true` : `false`,
                          "data-sql-join-source-row": `left-${e.customerId}`,
                          style: A(e.customerId),
                          children: [
                            (0, E.jsxs)(`td`, {
                              className: N,
                              children: [
                                (0, E.jsx)(F, { joinKey: e.customerId }),
                                (0, E.jsx)(`span`, {
                                  className: `font-semibold`,
                                  children: e.customerId,
                                }),
                              ],
                            }),
                            (0, E.jsx)(`td`, {
                              className: N,
                              children: e.customer,
                            }),
                          ],
                        },
                        e.rowRef,
                      );
                    }),
                  }),
                ],
              }),
            }),
          ],
        })),
      (R = ({ labelledBy: e, retainedKeys: n }) =>
        (0, E.jsxs)(`section`, {
          className: `min-w-0`,
          "aria-labelledby": e,
          children: [
            (0, E.jsx)(I, { id: e, side: `right` }),
            (0, E.jsx)(`div`, {
              className: `overflow-hidden`,
              children: (0, E.jsxs)(`table`, {
                className: j,
                children: [
                  (0, E.jsxs)(`colgroup`, {
                    children: [
                      (0, E.jsx)(`col`, { className: `w-[42%]` }),
                      (0, E.jsx)(`col`, { className: `w-[58%]` }),
                    ],
                  }),
                  (0, E.jsx)(`thead`, {
                    children: (0, E.jsxs)(`tr`, {
                      children: [
                        (0, E.jsx)(`th`, {
                          className: `${M} border-b-2 border-b-[var(--learning-block-accent)]`,
                          scope: `col`,
                          children: `customer_id`,
                        }),
                        (0, E.jsx)(`th`, {
                          className: M,
                          scope: `col`,
                          children: `level`,
                        }),
                      ],
                    }),
                  }),
                  (0, E.jsx)(`tbody`, {
                    children: b.map((e, r) => {
                      let i = n.has(e.customerId);
                      return (0, E.jsxs)(
                        `tr`,
                        {
                          className: t(
                            `transition-opacity motion-reduce:transition-none`,
                            r < b.length - 1 &&
                              `border-token-border-light border-b`,
                            !i && `opacity-35`,
                          ),
                          "data-included": i ? `true` : `false`,
                          "data-sql-join-source-row": `right-${e.customerId}`,
                          style: A(e.customerId),
                          children: [
                            (0, E.jsxs)(`td`, {
                              className: N,
                              children: [
                                (0, E.jsx)(F, { joinKey: e.customerId }),
                                (0, E.jsx)(`span`, {
                                  className: `font-semibold`,
                                  children: e.customerId,
                                }),
                              ],
                            }),
                            (0, E.jsx)(`td`, {
                              className: N,
                              children: e.level,
                            }),
                          ],
                        },
                        e.rowRef,
                      );
                    }),
                  }),
                ],
              }),
            }),
          ],
        })),
      (z = () =>
        (0, E.jsx)(`span`, {
          className: `font-semibold text-[var(--learning-block-accent)]`,
          children: `NULL`,
        })),
      (B = ({ children: e }) => (e === null ? (0, E.jsx)(z, {}) : e)),
      (V = ({ row: e }) =>
        (0, E.jsxs)(`tr`, {
          "data-sql-join-result-row": e.kind,
          "data-join-key": e.key,
          className: `border-token-border-light border-b`,
          style: A(e.key),
          children: [
            (0, E.jsxs)(`td`, {
              className: `${N} font-semibold`,
              children: [(0, E.jsx)(F, { joinKey: e.key }), e.key],
            }),
            (0, E.jsx)(`td`, {
              className: N,
              children: (0, E.jsx)(B, { children: e.left?.customer ?? null }),
            }),
            (0, E.jsx)(`td`, {
              className: N,
              children: (0, E.jsx)(B, { children: e.right?.level ?? null }),
            }),
          ],
        })),
      (H = ({ joinType: e, labelledBy: t, rows: r }) =>
        (0, E.jsxs)(`section`, {
          className: `min-w-0`,
          "aria-labelledby": t,
          "data-sql-join-result-table": ``,
          children: [
            (0, E.jsxs)(`h3`, {
              className: `text-token-text-primary min-h-5 text-center text-xs font-semibold`,
              id: t,
              children: [
                D[e],
                ` `,
                ` · `,
                (0, E.jsx)(n, {
                  id: `learningBlock.sqlJoin.result`,
                  defaultMessage: `Result`,
                }),
              ],
            }),
            (0, E.jsx)(`div`, {
              className: `min-h-28 overflow-hidden`,
              children: (0, E.jsxs)(`table`, {
                className: j,
                children: [
                  (0, E.jsxs)(`colgroup`, {
                    children: [
                      (0, E.jsx)(`col`, { className: `w-[32%]` }),
                      (0, E.jsx)(`col`, { className: `w-[34%]` }),
                      (0, E.jsx)(`col`, { className: `w-[34%]` }),
                    ],
                  }),
                  (0, E.jsx)(`thead`, {
                    children: (0, E.jsxs)(`tr`, {
                      children: [
                        (0, E.jsx)(`th`, {
                          className: M,
                          scope: `col`,
                          children: `customer_id`,
                        }),
                        (0, E.jsx)(`th`, {
                          className: M,
                          scope: `col`,
                          children: `customer`,
                        }),
                        (0, E.jsx)(`th`, {
                          className: M,
                          scope: `col`,
                          children: `level`,
                        }),
                      ],
                    }),
                  }),
                  (0, E.jsx)(`tbody`, {
                    children: r.map((e) => (0, E.jsx)(V, { row: e }, e.key)),
                  }),
                ],
              }),
            }),
          ],
        })),
      (U = () =>
        (0, E.jsxs)(`div`, {
          className: `text-token-text-primary flex min-h-5 flex-wrap items-baseline justify-center gap-x-2 gap-y-0.5 text-center text-xs`,
          children: [
            (0, E.jsx)(`span`, {
              className: `text-token-text-secondary`,
              children: (0, E.jsx)(n, {
                id: `learningBlock.sqlJoin.matchOn`,
                defaultMessage: `Match on`,
              }),
            }),
            (0, E.jsx)(`code`, {
              className: `font-semibold`,
              children: `left.customer_id = right.customer_id`,
            }),
          ],
        })),
      (W = (e) => {
        switch (e) {
          case `inner`:
            return (0, E.jsx)(n, {
              id: `learningBlock.sqlJoin.caption.inner`,
              defaultMessage: `Only matching keys 1 and 4 remain`,
            });
          case `left`:
            return (0, E.jsx)(n, {
              id: `learningBlock.sqlJoin.caption.left`,
              defaultMessage: `Keep every left row; missing levels become NULL`,
            });
          case `right`:
            return (0, E.jsx)(n, {
              id: `learningBlock.sqlJoin.caption.right`,
              defaultMessage: `Keep every right row; missing customers become NULL`,
            });
          case `full`:
            return (0, E.jsx)(n, {
              id: `learningBlock.sqlJoin.caption.full`,
              defaultMessage: `Keep every row; missing customers or levels become NULL`,
            });
        }
      }),
      (G = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = y(e),
          o = r.formatMessage({
            id: `learningBlock.sqlJoin.controlAriaLabel`,
            defaultMessage: `Choose a SQL join type`,
          });
        return (0, E.jsx)(f, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.sqlJoin.controlsDescription`,
            defaultMessage: `Switch the join type while the left and right source tables stay fixed.`,
          }),
          children: (0, E.jsx)(_, {
            inputs: [
              {
                ariaLabel: o,
                ariaValueText: D[a.joinType],
                min: 0,
                max: v.length - 1,
                step: 1,
                value: P(a.joinType),
                options: O,
                onChange: (e) => {
                  t(
                    { joinType: v[e] ?? x },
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
        let t = y(e);
        return (0, E.jsx)(p, {
          children: (0, E.jsx)(d, { children: W(t.joinType) }),
        });
      }),
      (q = ({ x: e, label: t, rows: n }) =>
        (0, E.jsxs)(`g`, {
          children: [
            (0, E.jsx)(`rect`, {
              fill: `var(--bg-primary)`,
              height: `58`,
              rx: `5`,
              stroke: `var(--border-default)`,
              strokeWidth: `1.5`,
              width: `42`,
              x: e,
              y: `30`,
            }),
            (0, E.jsx)(`path`, {
              d: `M ` + e + ` 44 H ` + (e + 42),
              stroke: `var(--border-default)`,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(`text`, {
              dominantBaseline: `middle`,
              fill: `var(--text-primary)`,
              fontSize: `10`,
              fontWeight: `700`,
              textAnchor: `middle`,
              x: e + 21,
              y: `37`,
              children: t,
            }),
            n.map((t, n) => {
              let r = 54 + n * 11;
              return (0, E.jsxs)(
                `g`,
                {
                  children: [
                    (0, E.jsx)(`circle`, {
                      cx: e + 10,
                      cy: r,
                      fill: k[t.customerId],
                      r: `3`,
                    }),
                    (0, E.jsx)(`line`, {
                      stroke: `var(--border-default)`,
                      strokeLinecap: `round`,
                      strokeWidth: `2`,
                      x1: e + 18,
                      x2: e + 34,
                      y1: r,
                      y2: r,
                    }),
                  ],
                },
                t.rowRef,
              );
            }),
          ],
        })),
      (J = ({ cx: e, cy: t, joinKey: n, present: r }) =>
        r
          ? (0, E.jsx)(`circle`, {
              "aria-hidden": `true`,
              cx: e,
              cy: t,
              fill: k[n],
              r: `3`,
            })
          : (0, E.jsx)(`circle`, {
              "aria-hidden": `true`,
              cx: e,
              cy: t,
              fill: `none`,
              r: `3`,
              stroke: `var(--learning-block-accent)`,
              strokeDasharray: `1.5 1.5`,
              strokeWidth: `1`,
            })),
      (Y = ({ joinType: e, rows: t, ariaLabel: n }) =>
        (0, E.jsxs)(`svg`, {
          "aria-label": n,
          className: `h-full w-full`,
          role: `img`,
          viewBox: `0 0 180 118`,
          children: [
            (0, E.jsx)(q, { label: `L`, rows: C, x: 8 }),
            (0, E.jsx)(q, { label: `R`, rows: b, x: 60 }),
            (0, E.jsx)(`path`, {
              d: `M 51 57 H 57 M 54 54 L 57 57 L 54 60`,
              fill: `none`,
              stroke: `var(--learning-block-accent)`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(`path`, {
              d: `M 103 57 H 111 M 108 54 L 111 57 L 108 60`,
              fill: `none`,
              stroke: `var(--learning-block-accent)`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(`rect`, {
              fill: `var(--bg-primary)`,
              height: `74`,
              rx: `5`,
              stroke: `var(--border-default)`,
              strokeWidth: `1.5`,
              width: `58`,
              x: `114`,
              y: `22`,
            }),
            (0, E.jsx)(`path`, {
              d: `M 114 38 H 172`,
              stroke: `var(--border-default)`,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(`text`, {
              dominantBaseline: `middle`,
              fill: `var(--text-primary)`,
              fontSize: `7`,
              fontWeight: `700`,
              textAnchor: `middle`,
              x: `143`,
              y: `30`,
              children: D[e],
            }),
            t.map((e, t) => {
              let n = 48 + t * 11;
              return (0, E.jsxs)(
                `g`,
                {
                  children: [
                    (0, E.jsx)(J, {
                      cx: 131,
                      cy: n,
                      joinKey: e.key,
                      present: e.left !== null,
                    }),
                    (0, E.jsx)(J, {
                      cx: 155,
                      cy: n,
                      joinKey: e.key,
                      present: e.right !== null,
                    }),
                    (0, E.jsx)(`line`, {
                      stroke: `var(--border-subtle)`,
                      strokeLinecap: `round`,
                      strokeWidth: `1.5`,
                      x1: `136`,
                      x2: `150`,
                      y1: n,
                      y2: n,
                    }),
                  ],
                },
                e.key,
              );
            }),
          ],
        })),
      (X = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = (0, T.useId)(),
          a = (0, T.useId)(),
          o = (0, T.useId)(),
          s = y(e),
          c = w(C, b, s.joinType),
          l = new Set(c.flatMap((e) => (e.left ? [e.key] : []))),
          u = new Set(c.flatMap((e) => (e.right ? [e.key] : []))),
          d = c
            .filter((e) => e.kind !== `matched`)
            .map((e) => e.key)
            .join(`, `),
          f = d
            ? n.formatMessage(
                {
                  id: `learningBlock.sqlJoin.aria.retainedUnmatched`,
                  defaultMessage: `Retained unmatched keys: {keys}.`,
                },
                { keys: d },
              )
            : n.formatMessage({
                id: `learningBlock.sqlJoin.aria.noUnmatched`,
                defaultMessage: `No unmatched rows are retained.`,
              }),
          p = d
            ? n.formatMessage({
                id: `learningBlock.sqlJoin.aria.missingSideNulls`,
                defaultMessage: `Missing-side result columns display NULL.`,
              })
            : n.formatMessage({
                id: `learningBlock.sqlJoin.aria.allMatchedValues`,
                defaultMessage: `All result rows have matched values.`,
              }),
          m = n.formatMessage(
            {
              id: `learningBlock.sqlJoin.visualizationSummary`,
              defaultMessage: `{joinType} uses left.customer_id = right.customer_id. Keys 1 and 4 match and appear as paired rows. The result has {rowCount, plural, one {# row} other {# rows}}. {unmatchedSummary} {nullSummary}`,
            },
            {
              joinType: D[s.joinType],
              rowCount: c.length,
              unmatchedSummary: f,
              nullSummary: p,
            },
          );
        return t === `thumbnail`
          ? (0, E.jsx)(Y, { joinType: s.joinType, rows: c, ariaLabel: m })
          : (0, E.jsx)(`div`, {
              "aria-label": m,
              className: `text-token-text-primary learning-block-wide-safe-spacing flex h-full w-full min-w-0 items-center justify-center overflow-hidden p-6 text-xs`,
              role: `group`,
              children: (0, E.jsxs)(`div`, {
                className: `w-full max-w-[640px] min-w-0`,
                children: [
                  (0, E.jsx)(U, {}),
                  (0, E.jsxs)(`div`, {
                    className: `mt-2 grid gap-3`,
                    "data-sql-join-source-tables": ``,
                    style: {
                      gridTemplateColumns: `repeat(auto-fit, minmax(min(240px, 100%), 1fr))`,
                    },
                    children: [
                      (0, E.jsx)(L, { labelledBy: r, retainedKeys: l }),
                      (0, E.jsx)(R, { labelledBy: a, retainedKeys: u }),
                    ],
                  }),
                  (0, E.jsx)(`div`, {
                    "aria-hidden": `true`,
                    className: `text-token-text-tertiary my-1 flex h-5 items-center justify-center text-lg leading-none`,
                    "data-sql-join-flow-arrow": ``,
                    children: `↓`,
                  }),
                  (0, E.jsx)(H, {
                    joinType: s.joinType,
                    labelledBy: o,
                    rows: c,
                  }),
                ],
              }),
            });
      }));
  }))();
}
Z();
export { K as SqlJoinCaption, G as SqlJoinControls, X as SqlJoinVisualization };
//# sourceMappingURL=visualization-d21a0ad71d04.js.map
