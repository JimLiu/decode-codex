import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { i as v, r as y, t as b } from "./format-currency-eb8e6670acd3.js";
import { n as x, t as S } from "./svg-arrow-110061980a04.js";
import { r as C, t as w } from "./model-b26f29efe99c.js";
var T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      g(),
      v(),
      x(),
      C(),
      (T = s()),
      (E = h([
        { label: `COMMIT`, value: 0 },
        { label: `ROLLBACK`, value: 1 },
      ])),
      (D = 800),
      (O = (e, t) => b(e, t, { currencyCode: y(e), maximumFractionDigits: 0 })),
      (k = (e, t) => {
        switch (t.step) {
          case 0:
            return e.formatMessage({
              defaultMessage: `BEGIN: starting balances`,
              id: `learningBlock.sqlTransactionCommitRollback.step.begin`,
            });
          case 1:
            return e.formatMessage({
              defaultMessage: `Debit UPDATE: provisional debit-only state`,
              id: `learningBlock.sqlTransactionCommitRollback.step.debit`,
            });
          case 2:
            return e.formatMessage({
              defaultMessage: `Credit UPDATE: both updates are provisional`,
              id: `learningBlock.sqlTransactionCommitRollback.step.credit`,
            });
          default:
            return t.ending === 0
              ? e.formatMessage({
                  defaultMessage: `COMMIT: both updates are preserved`,
                  id: `learningBlock.sqlTransactionCommitRollback.step.commit`,
                })
              : e.formatMessage({
                  defaultMessage: `ROLLBACK: both starting balances are restored`,
                  id: `learningBlock.sqlTransactionCommitRollback.step.rollback`,
                });
        }
      }),
      (A = ({
        active: e,
        amount: i,
        applied: a,
        current: o,
        debit: s,
        intl: c,
        start: l,
      }) => {
        let u = s ? `A` : `B`,
          d = c.formatMessage(
            t(
              s
                ? {
                    defaultMessage: `UPDATE A −{amount}`,
                    id: `learningBlock.sqlTransactionCommitRollback.update.debit`,
                  }
                : {
                    defaultMessage: `UPDATE B +{amount}`,
                    id: `learningBlock.sqlTransactionCommitRollback.update.credit`,
                  },
            ),
            { amount: O(c, i) },
          );
        return (0, T.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-1.5`,
          children: [
            (0, T.jsxs)(`div`, {
              className: `flex min-w-0 items-center gap-2`,
              children: [
                (0, T.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: n(
                    `size-2 shrink-0 rounded-full border`,
                    e
                      ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent)]`
                      : a
                        ? `border-[var(--learning-block-color-primary)] bg-[var(--learning-block-color-primary)]`
                        : `border-token-border-heavy bg-transparent`,
                  ),
                }),
                (0, T.jsx)(`span`, {
                  className: n(
                    `min-w-0 text-xs`,
                    e
                      ? `font-semibold text-[var(--learning-block-accent)]`
                      : `text-token-text-secondary`,
                  ),
                  children: d,
                }),
              ],
            }),
            (0, T.jsxs)(`div`, {
              className: `flex min-w-0 items-baseline justify-between gap-3`,
              children: [
                (0, T.jsx)(`span`, {
                  className: `text-token-text-primary shrink-0 text-xs font-semibold`,
                  children: (0, T.jsx)(r, {
                    defaultMessage: `Account {account}`,
                    id: `learningBlock.sqlTransactionCommitRollback.account`,
                    values: { account: u },
                  }),
                }),
                (0, T.jsxs)(`span`, {
                  className: `text-token-text-secondary min-w-0 text-right text-xs`,
                  children: [
                    O(c, l),
                    (0, T.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `text-token-text-tertiary px-1.5`,
                      children: `→`,
                    }),
                    (0, T.jsx)(`span`, {
                      className: n(
                        `font-semibold`,
                        e
                          ? `text-[var(--learning-block-accent)]`
                          : `text-token-text-primary`,
                      ),
                      children: O(c, o),
                    }),
                  ],
                }),
              ],
            }),
            (0, T.jsxs)(`div`, {
              className: `bg-token-bg-tertiary relative h-3 w-full overflow-hidden rounded-full`,
              children: [
                (0, T.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-y-0 left-0 rounded-full bg-[var(--learning-block-color-primary)] opacity-20`,
                  style: { width: `${(l / D) * 100}%` },
                }),
                (0, T.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: n(
                    `absolute inset-y-0 left-0 rounded-full transition-[width] duration-200 motion-reduce:transition-none`,
                    e
                      ? `bg-[var(--learning-block-accent)]`
                      : `bg-[var(--learning-block-color-primary)]`,
                  ),
                  style: { width: `${(o / D) * 100}%` },
                }),
              ],
            }),
          ],
        });
      }),
      (j = ({ presentationMode: e, values: t }) => {
        let i = a(),
          o = w(t),
          s = e === `thumbnail`,
          c = o.start[0] + o.start[1],
          l = o.current[0] + o.current[1],
          u = [o.start[0] - o.amount, o.start[1] + o.amount],
          d = i.formatMessage(
            {
              defaultMessage: `SQL transaction. {step}. Starting balances: A {startA}, B {startB}, combined {startTotal}. Current balances: A {currentA}, B {currentB}, combined {currentTotal}. Transfer amount is {amount}. After both updates, COMMIT keeps A {commitA} and B {commitB}; ROLLBACK restores A {startA} and B {startB}. Selected ending: {ending}.`,
              id: `learningBlock.sqlTransactionCommitRollback.visualization.aria`,
            },
            {
              amount: O(i, o.amount),
              commitA: O(i, u[0]),
              commitB: O(i, u[1]),
              currentA: O(i, o.current[0]),
              currentB: O(i, o.current[1]),
              currentTotal: O(i, l),
              ending: o.ending === 0 ? `COMMIT` : `ROLLBACK`,
              startA: O(i, o.start[0]),
              startB: O(i, o.start[1]),
              startTotal: O(i, c),
              step: k(i, o),
            },
          );
        return s
          ? (0, T.jsx)(`div`, {
              "aria-label": d,
              className: `text-token-text-primary flex h-full w-full flex-col justify-center gap-1.5 px-2 py-1`,
              role: `img`,
              children: (0, T.jsxs)(`div`, {
                className: `flex flex-col gap-1.5 border-l-2 border-[var(--learning-block-accent)] pl-2`,
                children: [
                  o.current.map((e, t) =>
                    (0, T.jsxs)(
                      `div`,
                      {
                        className: `flex items-center gap-1`,
                        children: [
                          (0, T.jsx)(`span`, {
                            className: `w-2 shrink-0 text-xs font-semibold`,
                            children: t === 0 ? `A` : `B`,
                          }),
                          (0, T.jsx)(`span`, {
                            className: `bg-token-bg-tertiary relative h-2 flex-1 overflow-hidden rounded-full`,
                            children: (0, T.jsx)(`span`, {
                              className: `absolute inset-y-0 left-0 rounded-full bg-[var(--learning-block-color-primary)]`,
                              style: { width: `${(e / D) * 100}%` },
                            }),
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                  (0, T.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `h-4 w-full`,
                    preserveAspectRatio: `none`,
                    viewBox: `0 0 56 18`,
                    children: [
                      (0, T.jsx)(S, {
                        anchor: { x: 28, y: 1 },
                        color:
                          o.ending === 0
                            ? `var(--learning-block-accent)`
                            : `var(--text-tertiary)`,
                        maxLength: 27,
                        minLength: 27,
                        size: 1,
                        strokeWidth: 2,
                        toward: { x: 4, y: 17 },
                      }),
                      (0, T.jsx)(S, {
                        anchor: { x: 28, y: 1 },
                        color:
                          o.ending === 1
                            ? `var(--learning-block-accent)`
                            : `var(--text-tertiary)`,
                        maxLength: 27,
                        minLength: 27,
                        size: 1,
                        strokeWidth: 2,
                        toward: { x: 52, y: 17 },
                      }),
                    ],
                  }),
                ],
              }),
            })
          : (0, T.jsx)(`div`, {
              "aria-label": d,
              "data-learning-block-wide-width": `42rem`,
              className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 pb-4`,
              role: `img`,
              children: (0, T.jsxs)(`div`, {
                className: `flex w-full max-w-[640px] min-w-0 flex-col gap-3`,
                children: [
                  (0, T.jsxs)(`div`, {
                    className: `flex flex-wrap items-center justify-between gap-x-3 gap-y-1`,
                    children: [
                      (0, T.jsx)(`span`, {
                        className: n(
                          `text-xs font-semibold`,
                          o.step === 0
                            ? `text-[var(--learning-block-accent)]`
                            : `text-token-text-primary`,
                        ),
                        children: `BEGIN`,
                      }),
                      (0, T.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs`,
                        children: o.transactionActive
                          ? (0, T.jsx)(r, {
                              defaultMessage: `active · provisional`,
                              id: `learningBlock.sqlTransactionCommitRollback.status.active`,
                            })
                          : o.ending === 0
                            ? (0, T.jsx)(r, {
                                defaultMessage: `ended · committed`,
                                id: `learningBlock.sqlTransactionCommitRollback.status.committed`,
                              })
                            : (0, T.jsx)(r, {
                                defaultMessage: `ended · rolled back`,
                                id: `learningBlock.sqlTransactionCommitRollback.status.rolledBack`,
                              }),
                      }),
                    ],
                  }),
                  (0, T.jsxs)(`div`, {
                    className: n(
                      `flex min-w-0 flex-col gap-3 border-l-2 pl-3`,
                      o.transactionActive
                        ? `border-[var(--learning-block-accent)]`
                        : `border-token-border-light`,
                    ),
                    children: [
                      (0, T.jsx)(A, {
                        active: o.step === 1,
                        amount: o.amount,
                        applied: o.step >= 1,
                        current: o.current[0],
                        debit: !0,
                        intl: i,
                        start: o.start[0],
                      }),
                      (0, T.jsx)(A, {
                        active: o.step === 2,
                        amount: o.amount,
                        applied: o.step >= 2,
                        current: o.current[1],
                        debit: !1,
                        intl: i,
                        start: o.start[1],
                      }),
                    ],
                  }),
                  (0, T.jsx)(`div`, {
                    className: `flex flex-wrap items-center justify-between gap-x-3 gap-y-1`,
                    children: (0, T.jsx)(`span`, {
                      className: n(
                        `text-xs font-semibold`,
                        o.step === 1
                          ? `text-[var(--learning-block-accent)]`
                          : `text-token-text-secondary`,
                      ),
                      children:
                        o.step === 1
                          ? (0, T.jsx)(r, {
                              defaultMessage: `transfer incomplete · {total}`,
                              id: `learningBlock.sqlTransactionCommitRollback.total.incomplete`,
                              values: { total: O(i, l) },
                            })
                          : (0, T.jsx)(r, {
                              defaultMessage: `combined balance · {total}`,
                              id: `learningBlock.sqlTransactionCommitRollback.total.combined`,
                              values: { total: O(i, l) },
                            }),
                    }),
                  }),
                  o.step < 2
                    ? (0, T.jsxs)(`div`, {
                        className: `text-token-text-secondary flex min-w-0 items-center gap-2 text-xs`,
                        children: [
                          (0, T.jsx)(`span`, {
                            "aria-hidden": `true`,
                            className: `border-token-border-heavy size-2 shrink-0 rounded-full border`,
                          }),
                          o.step === 0
                            ? (0, T.jsx)(r, {
                                defaultMessage: `Debit and credit UPDATEs pending`,
                                id: `learningBlock.sqlTransactionCommitRollback.updatesPending`,
                              })
                            : (0, T.jsx)(r, {
                                defaultMessage: `Credit UPDATE is still pending`,
                                id: `learningBlock.sqlTransactionCommitRollback.creditPending`,
                              }),
                        ],
                      })
                    : (0, T.jsxs)(`div`, {
                        className: `flex min-w-0 flex-col gap-1`,
                        children: [
                          (0, T.jsxs)(`svg`, {
                            "aria-hidden": `true`,
                            className: `h-4 w-full`,
                            preserveAspectRatio: `none`,
                            viewBox: `0 0 600 18`,
                            children: [
                              (0, T.jsx)(S, {
                                anchor: { x: 300, y: 1 },
                                color:
                                  o.ending === 0
                                    ? `var(--learning-block-accent)`
                                    : `var(--text-tertiary)`,
                                maxLength: 288,
                                minLength: 288,
                                size: 1,
                                strokeWidth: 2,
                                toward: { x: 12, y: 17 },
                              }),
                              (0, T.jsx)(S, {
                                anchor: { x: 300, y: 1 },
                                color:
                                  o.ending === 1
                                    ? `var(--learning-block-accent)`
                                    : `var(--text-tertiary)`,
                                maxLength: 288,
                                minLength: 288,
                                size: 1,
                                strokeWidth: 2,
                                toward: { x: 588, y: 17 },
                              }),
                            ],
                          }),
                          (0, T.jsxs)(`div`, {
                            className: `grid min-w-0 grid-cols-2 gap-3`,
                            children: [
                              (0, T.jsx)(`span`, {
                                className: n(
                                  `min-w-0 text-xs`,
                                  o.ending === 0
                                    ? `font-semibold text-[var(--learning-block-accent)]`
                                    : `text-token-text-secondary`,
                                ),
                                children: (0, T.jsx)(r, {
                                  defaultMessage: `COMMIT · keep both`,
                                  id: `learningBlock.sqlTransactionCommitRollback.branch.commit`,
                                }),
                              }),
                              (0, T.jsx)(`span`, {
                                className: n(
                                  `min-w-0 text-right text-xs`,
                                  o.ending === 1
                                    ? `font-semibold text-[var(--learning-block-accent)]`
                                    : `text-token-text-secondary`,
                                ),
                                children: (0, T.jsx)(r, {
                                  defaultMessage: `ROLLBACK · undo both`,
                                  id: `learningBlock.sqlTransactionCommitRollback.branch.rollback`,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                ],
              }),
            });
      }),
      (M = ({ setValues: e, values: t }) => {
        let n = a(),
          r = w(t);
        return (0, T.jsx)(f, {
          screenReaderContent: n.formatMessage({
            defaultMessage: `Step through the transaction and choose whether the final command commits or rolls back both updates.`,
            id: `learningBlock.sqlTransactionCommitRollback.controls.instructions`,
          }),
          children: (0, T.jsx)(_, {
            inputs: [
              {
                ariaLabel: n.formatMessage({
                  defaultMessage: `Transaction step`,
                  id: `learningBlock.sqlTransactionCommitRollback.controls.step`,
                }),
                ariaValueText: k(n, r),
                max: 3,
                min: 0,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, step: Math.round(t) }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                showValueInput: !1,
                sliderStyle: `stepped`,
                step: 1,
                value: r.step,
              },
              {
                ariaLabel: n.formatMessage({
                  defaultMessage: `End transaction with`,
                  id: `learningBlock.sqlTransactionCommitRollback.controls.ending`,
                }),
                max: 1,
                min: 0,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, ending: +(t === 1) }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                options: E,
                step: 1,
                value: r.ending,
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = a(),
          n = w(e),
          r =
            n.step === 0
              ? `BEGIN`
              : n.step === 1
                ? t.formatMessage({
                    defaultMessage: `Debit is provisional`,
                    id: `learningBlock.sqlTransactionCommitRollback.caption.debitTitle`,
                  })
                : n.step === 2
                  ? t.formatMessage({
                      defaultMessage: `Transfer is provisional`,
                      id: `learningBlock.sqlTransactionCommitRollback.caption.creditTitle`,
                    })
                  : n.ending === 0
                    ? `COMMIT`
                    : `ROLLBACK`,
          i =
            n.step === 0
              ? t.formatMessage({
                  defaultMessage: `Both updates will start from the original balances.`,
                  id: `learningBlock.sqlTransactionCommitRollback.caption.begin`,
                })
              : n.step === 1
                ? t.formatMessage(
                    {
                      defaultMessage: `A is down {amount}; B has not been credited yet.`,
                      id: `learningBlock.sqlTransactionCommitRollback.caption.debit`,
                    },
                    { amount: O(t, n.amount) },
                  )
                : n.step === 2
                  ? t.formatMessage(
                      {
                        defaultMessage: `Both updates balance {amount}; neither is permanent yet.`,
                        id: `learningBlock.sqlTransactionCommitRollback.caption.credit`,
                      },
                      { amount: O(t, n.amount) },
                    )
                  : n.ending === 0
                    ? t.formatMessage({
                        defaultMessage: `Both updates are preserved as one completed transfer.`,
                        id: `learningBlock.sqlTransactionCommitRollback.caption.commit`,
                      })
                    : t.formatMessage({
                        defaultMessage: `Both updates are discarded; the original balances return.`,
                        id: `learningBlock.sqlTransactionCommitRollback.caption.rollback`,
                      });
        return (0, T.jsxs)(p, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(d, { content: r, variant: `title` }),
            (0, T.jsx)(d, { content: i }),
          ],
        });
      }));
  }))();
}
P();
export {
  N as SqlTransactionCaption,
  M as SqlTransactionControls,
  j as SqlTransactionVisualization,
};
//# sourceMappingURL=visualization-8d148d9bf9d3.js.map
