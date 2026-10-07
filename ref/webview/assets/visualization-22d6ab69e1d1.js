import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (i(),
      n(),
      o(),
      u(),
      p(),
      h(),
      (_ = a()),
      (v = (e) =>
        e
          .map((e) =>
            e.name === `id`
              ? `0.6fr`
              : e.name === `name`
                ? `1.08fr`
                : e.name === `score`
                  ? `1.12fr`
                  : e.type === `BOOLEAN`
                    ? `1.6fr`
                    : `1fr`,
          )
          .join(` `)),
      (y = [
        { name: `id`, type: `INT` },
        { name: `name`, type: `TEXT` },
        { name: `score`, type: `INT` },
      ]),
      (b = [
        { values: [`1`, `Ava`, `64`] },
        { values: [`2`, `Leo`, `83`] },
        { values: [`3`, `Noor`, `58`] },
      ]),
      (x = d([
        { value: 0, label: `CREATE TABLE` },
        { value: 1, label: `ALTER TABLE ADD COLUMN` },
        { value: 2, label: `DROP TABLE` },
        { value: 3, label: `INSERT` },
        { value: 4, label: `UPDATE` },
        { value: 5, label: `DELETE` },
      ])),
      (S = (e) =>
        Math.max(0, Math.min(5, Math.round(Number.isFinite(e) ? e : 1)))),
      (C = (e) => {
        let t = { exists: !0, columns: y, rows: b },
          n = { exists: !1, columns: [], rows: [] },
          r = { exists: !0, columns: y, rows: [] };
        switch (e) {
          case 0:
            return {
              category: `DDL`,
              command: `CREATE TABLE scores (id INT, name TEXT, score INT);`,
              before: n,
              after: r,
            };
          case 1:
            return {
              category: `DDL`,
              command: `ALTER TABLE scores ADD COLUMN passed BOOLEAN;`,
              before: t,
              after: {
                exists: !0,
                columns: [...y, { name: `passed`, type: `BOOLEAN`, added: !0 }],
                rows: b.map((e) => ({ values: [...e.values, `NULL`] })),
              },
            };
          case 2:
            return {
              category: `DDL`,
              command: `DROP TABLE scores;`,
              before: t,
              after: n,
            };
          case 3:
            return {
              category: `DML`,
              command: `INSERT INTO scores VALUES (4, 'Mina', 91);`,
              before: t,
              after: {
                exists: !0,
                columns: y,
                rows: [...b, { values: [`4`, `Mina`, `91`], changed: !0 }],
              },
            };
          case 4:
            return {
              category: `DML`,
              command: `UPDATE scores SET score = score + 5 WHERE score < 70;`,
              before: t,
              after: {
                exists: !0,
                columns: y,
                rows: [
                  { values: [`1`, `Ava`, `69`], changed: !0 },
                  b[1],
                  { values: [`3`, `Noor`, `63`], changed: !0 },
                ],
              },
            };
          case 5:
            return {
              category: `DML`,
              command: `DELETE FROM scores WHERE score < 100;`,
              before: t,
              after: r,
            };
        }
      }),
      (w = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.sqlDdlVsDml.effect.create`,
              defaultMessage: `Creates the table definition; it starts with no rows`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.sqlDdlVsDml.effect.alter`,
              defaultMessage: `Adds a column to the schema; every existing row gains that field`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.sqlDdlVsDml.effect.drop`,
              defaultMessage: `Removes the table itself, including its column definition and rows`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.sqlDdlVsDml.effect.insert`,
              defaultMessage: `Adds one row; the table name and defined columns stay the same`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.sqlDdlVsDml.effect.update`,
              defaultMessage: `Changes the two matching rows; the schema and the other row stay the same`,
            });
          case 5:
            return e.formatMessage({
              id: `learningBlock.sqlDdlVsDml.effect.delete`,
              defaultMessage: `Deletes every matching row; the empty table and its columns still exist`,
            });
        }
      }),
      (T = ({ category: e, statement: n }) => {
        let i = r(),
          a = i.formatMessage({
            id: `learningBlock.sqlDdlVsDml.schema`,
            defaultMessage: `schema`,
          }),
          o = i.formatMessage({
            id: `learningBlock.sqlDdlVsDml.rows`,
            defaultMessage: `rows`,
          });
        return (0, _.jsx)(`div`, {
          className: `grid grid-cols-2 gap-3`,
          children: [
            [`DDL`, a, [`CREATE`, `ALTER`, `DROP`], 0],
            [`DML`, o, [`INSERT`, `UPDATE`, `DELETE`], 3],
          ].map(([r, i, a, o]) => {
            let s = e === r;
            return (0, _.jsxs)(
              `div`,
              {
                className: t(
                  `min-w-0 border-b-2 pb-1`,
                  s
                    ? `border-[var(--learning-block-accent)]`
                    : `border-token-border-light`,
                ),
                children: [
                  (0, _.jsxs)(`div`, {
                    className: `flex items-baseline justify-between gap-2`,
                    children: [
                      (0, _.jsx)(`span`, {
                        className: t(
                          `text-xs font-semibold`,
                          s
                            ? `text-[var(--learning-block-accent)]`
                            : `text-token-text-secondary`,
                        ),
                        children: r,
                      }),
                      (0, _.jsx)(`span`, {
                        className: `text-token-text-tertiary text-xs`,
                        children: i,
                      }),
                    ],
                  }),
                  (0, _.jsx)(`div`, {
                    className: `text-token-text-secondary mt-0.5 flex min-w-0 flex-wrap gap-x-2 text-xs`,
                    children: a.map((e, r) =>
                      (0, _.jsx)(
                        `span`,
                        {
                          className: t(
                            n === o + r &&
                              `text-token-text-primary font-semibold`,
                          ),
                          children: e,
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              },
              r,
            );
          }),
        });
      }),
      (E = ({ label: e, state: n, category: i, isAfter: a }) => {
        let o = r(),
          s = o.formatMessage({
            id: `learningBlock.sqlDdlVsDml.noTable`,
            defaultMessage: `table does not exist`,
          }),
          c = o.formatMessage({
            id: `learningBlock.sqlDdlVsDml.emptyTable`,
            defaultMessage: `no rows`,
          }),
          l = a && i === `DDL`,
          u = a && i === `DML`;
        return (0, _.jsxs)(`section`, {
          className: `min-w-0`,
          children: [
            (0, _.jsxs)(`div`, {
              className: `mb-0.5 flex h-8 flex-col items-start justify-end`,
              children: [
                (0, _.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs font-semibold`,
                  children: e,
                }),
                n.exists
                  ? (0, _.jsx)(`span`, {
                      className: t(
                        `text-xs font-semibold whitespace-nowrap`,
                        l
                          ? `text-[var(--learning-block-accent)]`
                          : `text-token-text-primary`,
                      ),
                      children: `scores`,
                    })
                  : null,
              ],
            }),
            n.exists
              ? (0, _.jsxs)(`div`, {
                  className: t(
                    `overflow-hidden rounded-lg border`,
                    l
                      ? `border-[var(--learning-block-accent)]`
                      : `border-token-border-light`,
                  ),
                  children: [
                    (0, _.jsx)(`div`, {
                      className: `grid min-w-0 gap-0.5 bg-[var(--learning-block-visualization-surface,var(--bg-primary))]`,
                      style: { gridTemplateColumns: v(n.columns) },
                      children: n.columns.map((e) =>
                        (0, _.jsxs)(
                          `div`,
                          {
                            className: t(
                              `min-w-0 px-0 py-1 text-center`,
                              e.added
                                ? `bg-[var(--learning-block-accent-surface)]`
                                : `bg-token-bg-secondary`,
                            ),
                            children: [
                              (0, _.jsx)(`div`, {
                                className: t(
                                  `text-xs leading-4 font-semibold whitespace-nowrap`,
                                  e.added
                                    ? `text-[var(--learning-block-accent)]`
                                    : `text-token-text-primary`,
                                ),
                                children: e.name,
                              }),
                              (0, _.jsx)(`div`, {
                                className: `text-token-text-tertiary text-xs leading-4 whitespace-nowrap`,
                                children: e.type,
                              }),
                            ],
                          },
                          e.name,
                        ),
                      ),
                    }),
                    n.rows.length === 0
                      ? (0, _.jsx)(`div`, {
                          className: t(
                            `flex h-[68px] items-center justify-center text-xs`,
                            u
                              ? `bg-[var(--learning-block-accent-surface)] text-token-text-secondary`
                              : `text-token-text-tertiary`,
                          ),
                          children: c,
                        })
                      : (0, _.jsx)(`div`, {
                          className: `min-h-[68px] min-w-0`,
                          children: n.rows.map((e, r) =>
                            (0, _.jsx)(
                              `div`,
                              {
                                className: t(
                                  `grid min-w-0`,
                                  r < n.rows.length - 1 &&
                                    `border-b border-[var(--learning-block-visualization-surface,var(--bg-primary))]`,
                                  e.changed &&
                                    `bg-[var(--learning-block-accent-surface)]`,
                                ),
                                style: { gridTemplateColumns: v(n.columns) },
                                children: e.values.map((r, i) =>
                                  (0, _.jsx)(
                                    `span`,
                                    {
                                      className: t(
                                        `px-0.5 py-0.5 text-center text-xs leading-4 whitespace-nowrap`,
                                        e.changed && i === n.columns.length - 1
                                          ? `text-[var(--learning-block-accent)] font-semibold`
                                          : `text-token-text-secondary`,
                                      ),
                                      children: r,
                                    },
                                    `${e.values[0]}-${n.columns[i]?.name}`,
                                  ),
                                ),
                              },
                              e.values[0],
                            ),
                          ),
                        }),
                  ],
                })
              : (0, _.jsx)(`div`, {
                  className: `border-token-border-light text-token-text-tertiary flex h-28 items-center justify-center rounded-lg border border-dashed px-3 text-center text-xs`,
                  children: s,
                }),
          ],
        });
      }),
      (D = ({ state: e, category: n, isAfter: r }) =>
        e.exists
          ? (0, _.jsxs)(`div`, {
              className: `border-token-border-light h-10 w-full overflow-hidden rounded border`,
              children: [
                (0, _.jsx)(`div`, {
                  className: `grid h-2 gap-px bg-[var(--learning-block-visualization-surface,var(--bg-primary))]`,
                  style: { gridTemplateColumns: v(e.columns) },
                  children: e.columns.map((e) =>
                    (0, _.jsx)(
                      `span`,
                      {
                        className: t(
                          e.added || (r && n === `DDL`)
                            ? `bg-[var(--learning-block-accent)]`
                            : `bg-token-text-tertiary`,
                        ),
                      },
                      e.name,
                    ),
                  ),
                }),
                (0, _.jsx)(`div`, {
                  className: `grid gap-px bg-[var(--learning-block-visualization-surface,var(--bg-primary))] p-px`,
                  children:
                    e.rows.length === 0
                      ? (0, _.jsx)(`span`, {
                          className: t(
                            `h-7`,
                            r && n === `DML`
                              ? `bg-[var(--learning-block-accent-surface)]`
                              : `bg-token-bg-secondary`,
                          ),
                        })
                      : e.rows.map((e) =>
                          (0, _.jsx)(
                            `span`,
                            {
                              className: t(
                                `h-1.5`,
                                e.changed
                                  ? `bg-[var(--learning-block-accent)]`
                                  : `bg-token-bg-secondary`,
                              ),
                            },
                            e.values[0],
                          ),
                        ),
                }),
              ],
            })
          : (0, _.jsx)(`div`, {
              className: `border-token-border-light h-10 w-full rounded border border-dashed`,
            })),
      (O = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = S(e.statement),
          o = C(a),
          s = w(i, a),
          c = i.formatMessage({
            id: `learningBlock.sqlDdlVsDml.before`,
            defaultMessage: `Before`,
          }),
          l = i.formatMessage({
            id: `learningBlock.sqlDdlVsDml.after`,
            defaultMessage: `After`,
          }),
          u = i.formatMessage(
            {
              id: `learningBlock.sqlDdlVsDml.visualAria`,
              defaultMessage: `{category} statement. {command} {effect}.`,
            },
            { category: o.category, command: o.command, effect: s },
          );
        return n === `thumbnail`
          ? (0, _.jsxs)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `text-token-text-primary mx-auto flex h-full w-full max-w-[160px] items-center gap-1 px-1 py-2`,
              children: [
                (0, _.jsx)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: (0, _.jsx)(D, {
                    state: o.before,
                    category: o.category,
                    isAfter: !1,
                  }),
                }),
                (0, _.jsx)(`svg`, {
                  "aria-hidden": !0,
                  className: `h-3 w-3 shrink-0`,
                  viewBox: `0 0 16 12`,
                  children: (0, _.jsx)(g, {
                    anchor: { x: 1, y: 6 },
                    toward: { x: 16, y: 6 },
                    size: 1,
                    minLength: 14,
                    maxLength: 14,
                    strokeWidth: 2,
                    color: `var(--learning-block-accent)`,
                  }),
                }),
                (0, _.jsx)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: (0, _.jsx)(D, {
                    state: o.after,
                    category: o.category,
                    isAfter: !0,
                  }),
                }),
              ],
            })
          : (0, _.jsxs)(`div`, {
              role: `img`,
              "aria-label": u,
              "data-learning-block-time-loop": ``,
              className: t(
                `text-token-text-primary mx-auto flex w-full max-w-[640px] flex-col`,
                `gap-2 px-6 py-6`,
              ),
              children: [
                (0, _.jsx)(T, { category: o.category, statement: a }),
                (0, _.jsx)(`div`, {
                  className: `bg-token-bg-secondary text-token-text-primary flex min-h-11 items-center overflow-hidden rounded-lg px-3 py-1.5 text-xs font-semibold break-words whitespace-normal`,
                  children: (0, _.jsx)(`code`, { children: o.command }),
                }),
                (0, _.jsxs)(`div`, {
                  className: `grid min-w-0 items-start gap-0.5`,
                  style: {
                    gridTemplateColumns:
                      a === 1
                        ? `minmax(0, 0.78fr) 16px minmax(0, 1.22fr)`
                        : `minmax(0, 1fr) 16px minmax(0, 1fr)`,
                  },
                  children: [
                    (0, _.jsx)(E, {
                      label: c,
                      state: o.before,
                      category: o.category,
                      isAfter: !1,
                    }),
                    (0, _.jsx)(`svg`, {
                      "aria-hidden": !0,
                      className: `h-4 w-4`,
                      style: { marginTop: 72 },
                      viewBox: `0 0 20 16`,
                      children: (0, _.jsx)(g, {
                        anchor: { x: 2, y: 8 },
                        toward: { x: 20, y: 8 },
                        size: 1,
                        minLength: 16,
                        maxLength: 16,
                        strokeWidth: 2,
                        color: `var(--learning-block-accent)`,
                      }),
                    }),
                    (0, _.jsx)(E, {
                      label: l,
                      state: o.after,
                      category: o.category,
                      isAfter: !0,
                    }),
                  ],
                }),
              ],
            });
      }),
      (k = ({ values: e, setValues: t }) => {
        let n = r(),
          i = S(e.statement),
          a = n.formatMessage({
            id: `learningBlock.sqlDdlVsDml.controlAria`,
            defaultMessage: `SQL statement`,
          });
        return (0, _.jsx)(c, {
          children: (0, _.jsx)(m, {
            inputs: [
              f(`statement`, { min: 0, max: 5, step: 1 }, e, t, {
                value: i,
                options: x,
                optionLabelFormat: `text`,
                variable: ``,
                ariaLabel: a,
              }),
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = r(),
          n = S(e.statement),
          i = C(n),
          a = w(t, n),
          o = t.formatMessage(
            {
              id: `learningBlock.sqlDdlVsDml.caption`,
              defaultMessage: `{category}: {effect}`,
            },
            { category: i.category, effect: a },
          );
        return (0, _.jsx)(l, {
          reserveLines: 2,
          children: (0, _.jsx)(s, { children: o }),
        });
      }));
  }))();
}
j();
export { A as Caption, k as Controls, O as Visualization };
//# sourceMappingURL=visualization-22d6ab69e1d1.js.map
