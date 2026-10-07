import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as ee,
  r as l,
  t as te,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as ne, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { n as re, r as ie, t as h } from "./button-a9047f567576.js";
var g, _, v, y, b;
function x() {
  return (x = e(() => {
    ((g = () => [
      { id: 10, name: `sales` },
      { id: 20, name: `design` },
      { id: 30, name: `support` },
    ]),
      (_ = () => [
        { id: 101, name: `ana`, departmentId: 10 },
        { id: 102, name: `bo`, departmentId: 20 },
        { id: 103, name: `cy`, departmentId: 10 },
      ]),
      (v = (e) => {
        let t = Number.isFinite(e) ? Math.round(e) : 0;
        switch (t) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
          case 6:
          case 7:
            return t;
          default:
            return t > 7 ? 7 : 0;
        }
      }),
      (y = (e) => {
        switch (e) {
          case 0:
            return {
              action: `insert`,
              target: `employee`,
              row: { id: 104, name: `dee`, departmentId: 20 },
            };
          case 1:
            return {
              action: `insert`,
              target: `employee`,
              row: { id: 104, name: `dee`, departmentId: 99 },
            };
          case 2:
            return {
              action: `insert`,
              target: `department`,
              row: { id: 10, name: `ops` },
            };
          case 3:
            return {
              action: `update`,
              target: `employee`,
              row: { id: 103, name: `cy`, departmentId: 20 },
              previousDepartmentId: 10,
            };
          case 4:
            return {
              action: `update`,
              target: `employee`,
              row: { id: 102, name: `bo`, departmentId: 99 },
              previousDepartmentId: 20,
            };
          case 5:
            return {
              action: `update`,
              target: `department`,
              row: { id: 40, name: `sales` },
              previousId: 10,
            };
          case 6:
            return {
              action: `insert`,
              target: `employee`,
              row: { id: 104, name: `dee`, departmentId: null },
            };
          case 7:
            return {
              action: `insert`,
              target: `employee`,
              row: { id: null, name: `dee`, departmentId: 20 },
            };
        }
      }),
      (b = (e) => {
        let t = v(e.mutation),
          n = !!e.applied,
          r = t === 0 || t === 3 || t === 6,
          i = n ? (r ? `accepted` : `rejected`) : `proposed`,
          a = g(),
          o = _(),
          s = y(t);
        if (i === `accepted` && s.target === `employee`) {
          if (s.action === `insert`) o.push(s.row);
          else {
            let e = o.findIndex((e) => e.id === s.row.id);
            e >= 0 && (o[e] = s.row);
          }
        }
        return {
          mutation: t,
          applied: n,
          valid: r,
          outcome: i,
          departments: a,
          employees: o,
          proposal: s,
          highlightedParentIds:
            t === 0 || t === 3 || t === 7
              ? [20]
              : t === 2 || t === 5
                ? [10]
                : [],
          highlightedEmployeeIds:
            t === 3
              ? [103]
              : t === 4
                ? [102]
                : t === 5
                  ? [101, 103]
                  : t === 0 || t === 1 || t === 6
                    ? [104]
                    : [],
          brokenEmployeeIds: t === 5 ? [101, 103] : [],
        };
      }));
  }))();
}
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = `_diagram_1s33k_1`),
      (C = `_relationships_1s33k_5`),
      (w = { diagram: S, relationships: C }));
  }))();
}
var E,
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
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      i(),
      n(),
      ie(),
      c(),
      u(),
      f(),
      ne(),
      x(),
      T(),
      (E = a()),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--text-error)`),
      (A = 28),
      (j = 64),
      (M = 20),
      (N = (e, t) =>
        t == null ? `NULL` : e.formatNumber(t, { useGrouping: !1 })),
      (P = (e, t) => {
        switch (t) {
          case `sales`:
            return e.formatMessage({
              id: `sql_key_constraints.row.sales`,
              defaultMessage: `Sales`,
            });
          case `design`:
            return e.formatMessage({
              id: `sql_key_constraints.row.design`,
              defaultMessage: `Design`,
            });
          case `support`:
            return e.formatMessage({
              id: `sql_key_constraints.row.support`,
              defaultMessage: `Support`,
            });
          case `ops`:
            return e.formatMessage({
              id: `sql_key_constraints.row.ops`,
              defaultMessage: `Ops`,
            });
        }
      }),
      (F = (e, t) => {
        switch (t) {
          case `ana`:
            return e.formatMessage({
              id: `sql_key_constraints.row.ana`,
              defaultMessage: `Ana`,
            });
          case `bo`:
            return e.formatMessage({
              id: `sql_key_constraints.row.bo`,
              defaultMessage: `Bo`,
            });
          case `cy`:
            return e.formatMessage({
              id: `sql_key_constraints.row.cy`,
              defaultMessage: `Cy`,
            });
          case `dee`:
            return e.formatMessage({
              id: `sql_key_constraints.row.dee`,
              defaultMessage: `Dee`,
            });
        }
      }),
      (I = (e) => {
        switch (e) {
          case 0:
            return `INSERT INTO employee VALUES (104, 'Dee', 20);`;
          case 1:
            return `INSERT INTO employee VALUES (104, 'Dee', 99);`;
          case 2:
            return `INSERT INTO department VALUES (10, 'Ops');`;
          case 3:
            return `UPDATE employee SET dept_id = 20 WHERE id = 103;`;
          case 4:
            return `UPDATE employee SET dept_id = 99 WHERE id = 102;`;
          case 5:
            return `UPDATE department SET id = 40 WHERE id = 10;`;
          case 6:
            return `INSERT INTO employee VALUES (104, 'Dee', NULL);`;
          case 7:
            return `INSERT INTO employee VALUES (NULL, 'Dee', 20);`;
        }
      }),
      (L = (e, t) => {
        switch (t) {
          case `proposed`:
            return e.formatMessage({
              id: `sql_key_constraints.status.proposed`,
              defaultMessage: `Proposed`,
            });
          case `accepted`:
            return e.formatMessage({
              id: `sql_key_constraints.status.accepted`,
              defaultMessage: `Accepted`,
            });
          case `rejected`:
            return e.formatMessage({
              id: `sql_key_constraints.status.rejected`,
              defaultMessage: `Rejected`,
            });
        }
      }),
      (R = (e, t) => {
        let { mutation: n, outcome: r } = t;
        if (r === `proposed`)
          switch (n) {
            case 0:
              return e.formatMessage({
                id: `sql_key_constraints.caption.insert_valid_proposed`,
                defaultMessage: `PK 104 is new; FK 20 matches an existing department`,
              });
            case 1:
              return e.formatMessage({
                id: `sql_key_constraints.caption.insert_missing_proposed`,
                defaultMessage: `FK 99 has no matching department`,
              });
            case 2:
              return e.formatMessage({
                id: `sql_key_constraints.caption.duplicate_proposed`,
                defaultMessage: `PK 10 already belongs to an existing department`,
              });
            case 3:
              return e.formatMessage({
                id: `sql_key_constraints.caption.update_valid_proposed`,
                defaultMessage: `Employee 103 can change its FK from 10 to the existing PK 20`,
              });
            case 4:
              return e.formatMessage({
                id: `sql_key_constraints.caption.update_missing_proposed`,
                defaultMessage: `Employee 102 cannot change its FK to the missing PK 99`,
              });
            case 5:
              return e.formatMessage({
                id: `sql_key_constraints.caption.parent_update_proposed`,
                defaultMessage: `Employees 101 and 103 still reference PK 10`,
              });
            case 6:
              return e.formatMessage({
                id: `sql_key_constraints.caption.null_fk_proposed`,
                defaultMessage: `A nullable FK may be NULL; it creates no parent reference`,
              });
            case 7:
              return e.formatMessage({
                id: `sql_key_constraints.caption.null_pk_proposed`,
                defaultMessage: `A primary key cannot be NULL`,
              });
          }
        if (r === `accepted`)
          switch (n) {
            case 0:
              return e.formatMessage({
                id: `sql_key_constraints.caption.insert_valid_accepted`,
                defaultMessage: `Accepted: employees 102 and 104 now share the valid FK 20`,
              });
            case 3:
              return e.formatMessage({
                id: `sql_key_constraints.caption.update_valid_accepted`,
                defaultMessage: `Accepted: employee 103 now references department 20`,
              });
            case 6:
              return e.formatMessage({
                id: `sql_key_constraints.caption.null_fk_accepted`,
                defaultMessage: `Accepted: employee 104 has no department reference`,
              });
            default:
              return e.formatMessage({
                id: `sql_key_constraints.caption.accepted`,
                defaultMessage: `Accepted: all key constraints remain valid`,
              });
          }
        switch (n) {
          case 1:
            return e.formatMessage({
              id: `sql_key_constraints.caption.insert_missing_rejected`,
              defaultMessage: `Rejected: FK 99 has no parent; the stored rows stay unchanged`,
            });
          case 2:
            return e.formatMessage({
              id: `sql_key_constraints.caption.duplicate_rejected`,
              defaultMessage: `Rejected: PK 10 is already used; the stored rows stay unchanged`,
            });
          case 4:
            return e.formatMessage({
              id: `sql_key_constraints.caption.update_missing_rejected`,
              defaultMessage: `Rejected: employee 102 still references 20; no row is changed`,
            });
          case 5:
            return e.formatMessage({
              id: `sql_key_constraints.caption.parent_update_rejected`,
              defaultMessage: `Rejected: PK 10 is still referenced by employees 101 and 103`,
            });
          case 7:
            return e.formatMessage({
              id: `sql_key_constraints.caption.null_pk_rejected`,
              defaultMessage: `Rejected: a primary key cannot be NULL`,
            });
          default:
            return e.formatMessage({
              id: `sql_key_constraints.caption.rejected`,
              defaultMessage: `Rejected: the stored rows stay unchanged`,
            });
        }
      }),
      (z = (e, t) =>
        e.formatMessage(
          {
            id: `sql_key_constraints.visualization.aria`,
            defaultMessage: `{outcome}: {statement} {result}`,
          },
          {
            outcome: L(e, t.outcome),
            statement: I(t.mutation),
            result: R(e, t),
          },
        )),
      (B = (e) =>
        d([
          {
            value: 0,
            label: e.formatMessage({
              id: `sql_key_constraints.option.insert_valid`,
              defaultMessage: `Insert · valid FK`,
            }),
            ariaLabel: e.formatMessage({
              id: `sql_key_constraints.option.insert_valid_aria`,
              defaultMessage: `Insert a child with an existing parent`,
            }),
          },
          {
            value: 1,
            label: e.formatMessage({
              id: `sql_key_constraints.option.insert_missing`,
              defaultMessage: `Insert · missing FK`,
            }),
            ariaLabel: e.formatMessage({
              id: `sql_key_constraints.option.insert_missing_aria`,
              defaultMessage: `Insert a child with a missing parent`,
            }),
          },
          {
            value: 2,
            label: e.formatMessage({
              id: `sql_key_constraints.option.insert_duplicate`,
              defaultMessage: `Insert · duplicate PK`,
            }),
            ariaLabel: e.formatMessage({
              id: `sql_key_constraints.option.insert_duplicate_aria`,
              defaultMessage: `Insert a duplicate parent key`,
            }),
          },
          {
            value: 3,
            label: e.formatMessage({
              id: `sql_key_constraints.option.update_valid`,
              defaultMessage: `Update child · valid`,
            }),
            ariaLabel: e.formatMessage({
              id: `sql_key_constraints.option.update_valid_aria`,
              defaultMessage: `Update a child to another existing parent`,
            }),
          },
          {
            value: 4,
            label: e.formatMessage({
              id: `sql_key_constraints.option.update_missing`,
              defaultMessage: `Update child · missing`,
            }),
            ariaLabel: e.formatMessage({
              id: `sql_key_constraints.option.update_missing_aria`,
              defaultMessage: `Update a child to a missing parent`,
            }),
          },
          {
            value: 5,
            label: e.formatMessage({
              id: `sql_key_constraints.option.update_parent`,
              defaultMessage: `Update parent key`,
            }),
            ariaLabel: e.formatMessage({
              id: `sql_key_constraints.option.update_parent_aria`,
              defaultMessage: `Update a referenced parent key`,
            }),
          },
          {
            value: 6,
            label: e.formatMessage({
              id: `sql_key_constraints.option.insert_null_fk`,
              defaultMessage: `Insert · NULL FK`,
            }),
            ariaLabel: e.formatMessage({
              id: `sql_key_constraints.option.insert_null_fk_aria`,
              defaultMessage: `Insert a child with a nullable foreign key`,
            }),
          },
          {
            value: 7,
            label: e.formatMessage({
              id: `sql_key_constraints.option.insert_null_pk`,
              defaultMessage: `Insert · NULL PK`,
            }),
            ariaLabel: e.formatMessage({
              id: `sql_key_constraints.option.insert_null_pk_aria`,
              defaultMessage: `Insert a child with a null primary key`,
            }),
          },
        ])),
      (V = ({ kind: e }) =>
        (0, E.jsx)(`span`, {
          className: `bg-token-bg-tertiary inline-flex min-w-5 items-center justify-center rounded px-1 text-xs font-semibold`,
          style: { color: e === `PK` ? O : D },
          children: e,
        })),
      (H = ({ children: e, kind: t }) =>
        (0, E.jsx)(`th`, {
          scope: `col`,
          className: `text-token-text-primary border-token-border-light h-9 min-w-0 border-b px-0.5 text-center text-xs font-semibold`,
          children: (0, E.jsxs)(`span`, {
            className: `flex min-w-0 flex-col items-center justify-center leading-tight`,
            children: [
              (0, E.jsx)(`span`, {
                className: `max-w-full break-words whitespace-normal`,
                children: e,
              }),
              t ? (0, E.jsx)(V, { kind: t }) : null,
            ],
          }),
        })),
      (U = ({ children: e, highlighted: n = !1, invalid: r = !1 }) =>
        (0, E.jsx)(`td`, {
          className: t(
            `h-7 min-w-0 border-b border-token-border-light px-0.5 text-center text-xs last:border-b-0`,
            !n && !r && `text-token-text-secondary`,
            (n || r) && `font-semibold`,
          ),
          style: { color: r ? k : n ? `var(--learning-block-accent)` : void 0 },
          children: (0, E.jsx)(`span`, {
            className: `block min-w-0 leading-tight break-words whitespace-normal`,
            children: e,
          }),
        })),
      (W = ({ columns: e, outcome: t, children: n }) => {
        let i = r(),
          a =
            t === `rejected`
              ? i.formatMessage({
                  id: `sql_key_constraints.candidate.rejected`,
                  defaultMessage: `Rejected row`,
                })
              : i.formatMessage({
                  id: `sql_key_constraints.candidate.proposed`,
                  defaultMessage: `Proposed row`,
                });
        return (0, E.jsxs)(`div`, {
          role: `group`,
          "aria-label": a,
          className: `mt-1 min-w-0 rounded border border-dashed`,
          style: {
            borderColor: t === `rejected` ? k : `var(--learning-block-accent)`,
            background:
              t === `rejected`
                ? `color-mix(in srgb, var(--text-error) 8%, transparent)`
                : `var(--learning-block-accent-surface)`,
          },
          children: [
            (0, E.jsxs)(`div`, {
              className: `flex h-4 items-center justify-center px-1 text-center text-xs leading-none font-semibold`,
              style: {
                color: t === `rejected` ? k : `var(--learning-block-accent)`,
              },
              children: [
                t === `rejected` ? `×` : `?`,
                (0, E.jsx)(`span`, { className: `sr-only`, children: a }),
              ],
            }),
            (0, E.jsx)(`div`, {
              className: `grid min-w-0 border-t`,
              style: {
                gridTemplateColumns: e,
                borderColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              },
              children: n,
            }),
          ],
        });
      }),
      (G = ({ children: e, highlighted: n = !1, invalid: r = !1 }) =>
        (0, E.jsx)(`span`, {
          className: t(
            `flex h-7 min-w-0 items-center justify-center px-0.5 text-center text-xs leading-tight`,
            (n || r) && `font-semibold`,
          ),
          style: {
            color: r
              ? k
              : n
                ? `var(--learning-block-accent)`
                : `var(--text-secondary)`,
          },
          children: e,
        })),
      (K = (e) => j + A * e + A / 2),
      (q = (e) => j + A * e + M + A / 2),
      (J = ({ state: e }) => {
        let t =
            e.outcome !== `accepted` && e.proposal.target === `employee`
              ? e.proposal.row
              : void 0,
          n = e.employees.map((t, n) => {
            if (t.departmentId == null) return null;
            let r = e.departments.findIndex((e) => e.id === t.departmentId);
            if (r < 0) return null;
            let i = t.id != null && e.brokenEmployeeIds.includes(t.id);
            return (0, E.jsx)(
              m,
              {
                from: { x: 42, y: K(n) },
                to: { x: 2, y: K(r) },
                variant: i ? `guideDashed` : `solidNeutral`,
                color: i ? k : D,
                strokeWidth: i ? 2 : 1.5,
                opacity: i ? 1 : void 0,
              },
              `stored-${t.id}`,
            );
          }),
          r =
            t?.departmentId == null
              ? -1
              : e.departments.findIndex((e) => e.id === t.departmentId),
          i = q(e.employees.length),
          a =
            t?.departmentId == null
              ? null
              : r < 0
                ? (0, E.jsx)(m, {
                    from: { x: 42, y: i },
                    to: { x: 12, y: i },
                    variant: `guideDashed`,
                    color: k,
                    strokeWidth: 2,
                    opacity: 1,
                  })
                : (0, E.jsx)(m, {
                    from: { x: 42, y: i },
                    to: { x: 2, y: K(r) },
                    variant: `solidNeutral`,
                    color: D,
                    strokeWidth: 1.5,
                  });
        return (0, E.jsxs)(`svg`, {
          className: w.relationships,
          viewBox: `0 0 44 198`,
          preserveAspectRatio: `none`,
          "aria-hidden": `true`,
          children: [n, a],
        });
      }),
      (Y = ({ state: e }) => {
        let t = r(),
          n = e.employees.slice(0, 4),
          i =
            e.outcome !== `accepted` && e.proposal.target === `employee`
              ? e.proposal.row
              : void 0,
          a = i ? [...n.slice(0, 3), i] : n,
          o = e.departments.slice(0, 2),
          s = (e, t) => 11 + ((e + 0.5) * 45) / Math.max(1, t);
        return (0, E.jsxs)(`div`, {
          role: `img`,
          "aria-label": z(t, e),
          className: `text-token-text-primary flex h-full w-full items-center justify-center gap-0.5 px-1`,
          children: [
            (0, E.jsxs)(`div`, {
              className: `flex w-7 shrink-0 flex-col items-center gap-0.5`,
              children: [
                (0, E.jsx)(`span`, {
                  className: `text-xs font-semibold`,
                  style: { color: O },
                  children: `PK`,
                }),
                o.map((e) =>
                  (0, E.jsx)(
                    `span`,
                    {
                      className: `bg-token-bg-tertiary flex h-4 w-6 items-center justify-center rounded text-xs font-semibold`,
                      style: { color: O },
                      children: N(t, e.id),
                    },
                    e.id,
                  ),
                ),
              ],
            }),
            (0, E.jsx)(`svg`, {
              className: `h-14 w-4 shrink-0`,
              viewBox: `0 0 18 56`,
              preserveAspectRatio: `none`,
              "aria-hidden": `true`,
              children: a.map((e, t) => {
                if (e.departmentId == null) return null;
                let n = o.findIndex((t) => t.id === e.departmentId),
                  r = n < 0;
                return (0, E.jsx)(
                  m,
                  {
                    from: { x: 17, y: s(t, a.length) },
                    to: {
                      x: r ? 7 : 1,
                      y: r ? s(t, a.length) : s(n, o.length),
                    },
                    variant: r ? `guideDashed` : `solidNeutral`,
                    color: r ? k : D,
                    strokeWidth: r ? 1.5 : 1.2,
                    opacity: r ? 1 : void 0,
                  },
                  `thumbnail-${e.id ?? `null`}-${t}`,
                );
              }),
            }),
            (0, E.jsxs)(`div`, {
              className: `flex w-7 shrink-0 flex-col items-center gap-0.5`,
              children: [
                (0, E.jsx)(`span`, {
                  className: `text-xs font-semibold`,
                  style: { color: D },
                  children: `FK`,
                }),
                a.map((e, n) =>
                  (0, E.jsx)(
                    `span`,
                    {
                      className: `bg-token-bg-tertiary flex h-3.5 w-6 items-center justify-center rounded text-xs font-semibold`,
                      style: {
                        color:
                          e.departmentId != null &&
                          !o.some((t) => t.id === e.departmentId)
                            ? k
                            : D,
                      },
                      children: N(t, e.departmentId),
                    },
                    `thumbnail-value-${e.id ?? `null`}-${n}`,
                  ),
                ),
              ],
            }),
          ],
        });
      }),
      (X = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = b(e);
        if (n === `thumbnail`) return (0, E.jsx)(Y, { state: a });
        let o = a.outcome === `accepted` ? null : a.outcome,
          s = o && a.proposal.target === `department` ? a.proposal.row : void 0,
          c = o && a.proposal.target === `employee` ? a.proposal.row : void 0;
        return (0, E.jsxs)(`div`, {
          role: `group`,
          "aria-label": z(i, a),
          "data-learning-block-wide-width": `42rem`,
          className: t(
            `text-token-text-primary mx-auto flex h-[296px] w-full max-w-2xl flex-col items-center justify-center gap-2 px-6 pb-6`,
          ),
          children: [
            (0, E.jsxs)(`div`, {
              className: `flex min-h-10 w-full min-w-0 flex-col items-center justify-center gap-0.5 text-center`,
              children: [
                (0, E.jsx)(`span`, {
                  className: `rounded-full px-2 py-0.5 text-xs font-semibold`,
                  style: {
                    color:
                      a.outcome === `accepted`
                        ? D
                        : a.outcome === `rejected`
                          ? k
                          : `var(--text-secondary)`,
                    background:
                      a.outcome === `accepted`
                        ? `color-mix(in srgb, var(--learning-block-color-companion) 12%, transparent)`
                        : a.outcome === `rejected`
                          ? `color-mix(in srgb, var(--text-error) 10%, transparent)`
                          : `var(--bg-tertiary)`,
                  },
                  children: L(i, a.outcome),
                }),
                (0, E.jsx)(`code`, {
                  className: `text-token-text-secondary block max-w-full text-xs font-semibold break-words whitespace-normal`,
                  children: I(a.mutation),
                }),
              ],
            }),
            (0, E.jsxs)(`div`, {
              className: t(
                w.diagram,
                `grid w-full max-w-xl min-w-0 items-start gap-0`,
              ),
              children: [
                (0, E.jsxs)(`div`, {
                  className: `min-w-0`,
                  children: [
                    (0, E.jsxs)(`div`, {
                      className: `border-token-border-light overflow-hidden rounded-lg border`,
                      children: [
                        (0, E.jsx)(`div`, {
                          className: `bg-token-bg-tertiary text-token-text-primary flex h-7 items-center justify-center px-1 text-center text-xs leading-tight font-semibold break-words whitespace-normal`,
                          children: i.formatMessage({
                            id: `sql_key_constraints.table.departments`,
                            defaultMessage: `Departments`,
                          }),
                        }),
                        (0, E.jsxs)(`table`, {
                          className: `w-full table-fixed border-collapse`,
                          "aria-label": i.formatMessage({
                            id: `sql_key_constraints.table.departments_aria`,
                            defaultMessage: `Stored departments and their primary keys`,
                          }),
                          children: [
                            (0, E.jsxs)(`colgroup`, {
                              children: [
                                (0, E.jsx)(`col`, { className: `w-[62%]` }),
                                (0, E.jsx)(`col`, { className: `w-[38%]` }),
                              ],
                            }),
                            (0, E.jsx)(`thead`, {
                              children: (0, E.jsxs)(`tr`, {
                                children: [
                                  (0, E.jsx)(H, {
                                    children: i.formatMessage({
                                      id: `sql_key_constraints.column.name`,
                                      defaultMessage: `name`,
                                    }),
                                  }),
                                  (0, E.jsx)(H, {
                                    kind: `PK`,
                                    children: i.formatMessage({
                                      id: `sql_key_constraints.column.dept_id`,
                                      defaultMessage: `id`,
                                    }),
                                  }),
                                ],
                              }),
                            }),
                            (0, E.jsx)(`tbody`, {
                              children: a.departments.map((e) =>
                                (0, E.jsxs)(
                                  `tr`,
                                  {
                                    children: [
                                      (0, E.jsx)(U, { children: P(i, e.name) }),
                                      (0, E.jsx)(U, {
                                        highlighted:
                                          a.highlightedParentIds.includes(e.id),
                                        invalid:
                                          a.mutation === 2 && e.id === 10,
                                        children: N(i, e.id),
                                      }),
                                    ],
                                  },
                                  e.id,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                    s && o
                      ? (0, E.jsxs)(W, {
                          columns: `62% 38%`,
                          outcome: o,
                          children: [
                            (0, E.jsx)(G, { children: P(i, s.name) }),
                            (0, E.jsx)(G, {
                              invalid: !0,
                              children: N(i, s.id),
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
                (0, E.jsx)(J, { state: a }),
                (0, E.jsxs)(`div`, {
                  className: `min-w-0`,
                  children: [
                    (0, E.jsxs)(`div`, {
                      className: `border-token-border-light overflow-hidden rounded-lg border`,
                      children: [
                        (0, E.jsx)(`div`, {
                          className: `bg-token-bg-tertiary text-token-text-primary flex h-7 items-center justify-center px-1 text-center text-xs leading-tight font-semibold break-words whitespace-normal`,
                          children: i.formatMessage({
                            id: `sql_key_constraints.table.employees`,
                            defaultMessage: `Employees`,
                          }),
                        }),
                        (0, E.jsxs)(`table`, {
                          className: `w-full table-fixed border-collapse`,
                          "aria-label": i.formatMessage({
                            id: `sql_key_constraints.table.employees_aria`,
                            defaultMessage: `Stored employees with foreign and primary keys`,
                          }),
                          children: [
                            (0, E.jsxs)(`colgroup`, {
                              children: [
                                (0, E.jsx)(`col`, { className: `w-[36%]` }),
                                (0, E.jsx)(`col`, { className: `w-[30%]` }),
                                (0, E.jsx)(`col`, { className: `w-[34%]` }),
                              ],
                            }),
                            (0, E.jsx)(`thead`, {
                              children: (0, E.jsxs)(`tr`, {
                                children: [
                                  (0, E.jsx)(H, {
                                    kind: `FK`,
                                    children: i.formatMessage({
                                      id: `sql_key_constraints.column.employee_dept_id`,
                                      defaultMessage: `dept`,
                                    }),
                                  }),
                                  (0, E.jsx)(H, {
                                    kind: `PK`,
                                    children: i.formatMessage({
                                      id: `sql_key_constraints.column.emp_id`,
                                      defaultMessage: `id`,
                                    }),
                                  }),
                                  (0, E.jsx)(H, {
                                    children: i.formatMessage({
                                      id: `sql_key_constraints.column.employee_name`,
                                      defaultMessage: `name`,
                                    }),
                                  }),
                                ],
                              }),
                            }),
                            (0, E.jsx)(`tbody`, {
                              children: a.employees.map((e) =>
                                (0, E.jsxs)(
                                  `tr`,
                                  {
                                    children: [
                                      (0, E.jsx)(U, {
                                        highlighted:
                                          e.id != null &&
                                          a.highlightedEmployeeIds.includes(
                                            e.id,
                                          ),
                                        invalid:
                                          e.id != null &&
                                          a.brokenEmployeeIds.includes(e.id),
                                        children: N(i, e.departmentId),
                                      }),
                                      (0, E.jsx)(U, { children: N(i, e.id) }),
                                      (0, E.jsx)(U, { children: F(i, e.name) }),
                                    ],
                                  },
                                  e.id,
                                ),
                              ),
                            }),
                          ],
                        }),
                      ],
                    }),
                    c && o
                      ? (0, E.jsxs)(W, {
                          columns: `36% 30% 34%`,
                          outcome: o,
                          children: [
                            (0, E.jsx)(G, {
                              highlighted:
                                c.departmentId != null &&
                                a.departments.some(
                                  (e) => e.id === c.departmentId,
                                ),
                              invalid:
                                c.departmentId != null &&
                                !a.departments.some(
                                  (e) => e.id === c.departmentId,
                                ),
                              children: N(i, c.departmentId),
                            }),
                            (0, E.jsx)(G, {
                              invalid: c.id == null,
                              children: N(i, c.id),
                            }),
                            (0, E.jsx)(G, { children: F(i, c.name) }),
                          ],
                        })
                      : null,
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: t }) => {
        let n = r(),
          i = b(e);
        return (0, E.jsxs)(l, {
          screenReaderContent: n.formatMessage({
            id: `sql_key_constraints.controls.help`,
            defaultMessage: `Choose a proposed row change, apply it to test the key constraints, or restore the initial rows.`,
          }),
          children: [
            (0, E.jsx)(p, {
              inputs: [
                {
                  min: 0,
                  max: 7,
                  step: 1,
                  value: i.mutation,
                  options: B(n),
                  ariaLabel: n.formatMessage({
                    id: `sql_key_constraints.controls.mutation`,
                    defaultMessage: `Proposed row change`,
                  }),
                  onChange: (e) =>
                    t(
                      (t) => ({ ...t, mutation: v(e), applied: !1 }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, E.jsxs)(re, {
              columns: 2,
              children: [
                (0, E.jsx)(h, {
                  disabled: i.applied,
                  onClick: () =>
                    t(
                      (e) => ({ ...e, applied: !0 }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                    ),
                  children: n.formatMessage({
                    id: `sql_key_constraints.controls.apply`,
                    defaultMessage: `Apply`,
                  }),
                }),
                (0, E.jsx)(h, {
                  onClick: () =>
                    t(
                      (e) => ({ ...e, applied: !1 }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                    ),
                  children: n.formatMessage({
                    id: `sql_key_constraints.controls.restore`,
                    defaultMessage: `Reset`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (Q = ({ values: e }) => {
        let t = r();
        return (0, E.jsx)(te, {
          reserveLines: 2,
          children: (0, E.jsx)(ee, { children: R(t, b(e)) }),
        });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-7e773b0dd5f9.js.map
