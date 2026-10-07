import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { i as d, r as f } from "./format-currency-eb8e6670acd3.js";
import {
  a as p,
  i as m,
  n as h,
  r as g,
  t as _,
} from "./model-2922d86b57c4.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      l(),
      d(),
      m(),
      (v = i()),
      (y = {
        asset: `var(--learning-block-color-primary)`,
        liability: `var(--learning-block-color-companion)`,
        equity: `var(--learning-block-color-secondary)`,
      }),
      (b = (e, t) => {
        switch (t) {
          case `owner investment for cash`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.transaction.ownerInvestment`,
              defaultMessage: `Owner invests cash in the business`,
            });
          case `equipment purchase for cash`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.transaction.equipmentForCash`,
              defaultMessage: `Buy equipment with cash`,
            });
          case `supplies purchase on account`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.transaction.suppliesOnAccount`,
              defaultMessage: `Buy supplies on account`,
            });
          case `payment of accounts payable`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.transaction.payAccountsPayable`,
              defaultMessage: `Pay accounts payable with cash`,
            });
        }
      }),
      (x = (e, t) => {
        switch (t) {
          case `cash`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.account.cash`,
              defaultMessage: `Cash`,
            });
          case `owners-capital`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.account.ownersCapital`,
              defaultMessage: `Owner's Capital`,
            });
          case `equipment`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.account.equipment`,
              defaultMessage: `Equipment`,
            });
          case `supplies`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.account.supplies`,
              defaultMessage: `Supplies`,
            });
          case `accounts-payable`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.account.accountsPayable`,
              defaultMessage: `Accounts Payable`,
            });
        }
      }),
      (S = (e, t) => {
        switch (t) {
          case `asset`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.accountType.asset`,
              defaultMessage: `Asset`,
            });
          case `liability`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.accountType.liability`,
              defaultMessage: `Liability`,
            });
          case `equity`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.accountType.equity`,
              defaultMessage: `Owner's equity`,
            });
        }
      }),
      (C = (e, t) =>
        t === `debit`
          ? e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.entry.debit`,
              defaultMessage: `Debit`,
            })
          : e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.entry.credit`,
              defaultMessage: `Credit`,
            })),
      (w = (e, t) => {
        switch (t) {
          case `assets`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.equation.assets`,
              defaultMessage: `Assets`,
            });
          case `liabilities`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.equation.liabilities`,
              defaultMessage: `Liabilities`,
            });
          case `equity`:
            return e.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.equation.ownersEquity`,
              defaultMessage: `Owner's equity`,
            });
        }
      }),
      (T = (e, t) =>
        e.formatNumber(t, {
          style: `currency`,
          currency: f(e),
          maximumFractionDigits: 0,
        })),
      (E = (e, t) =>
        e.formatNumber(t, {
          style: `currency`,
          currency: f(e),
          maximumFractionDigits: 0,
          signDisplay: t === 0 ? `never` : `always`,
        })),
      (D = (e, t) =>
        e.formatNumber(t, {
          style: `currency`,
          currency: f(e),
          notation: `compact`,
          maximumFractionDigits: 0,
        })),
      (O = (e, t) =>
        e.formatNumber(t, {
          style: `currency`,
          currency: f(e),
          notation: `compact`,
          maximumFractionDigits: 0,
          signDisplay: t === 0 ? `never` : `always`,
        })),
      (k = (e, t, n = !1) => {
        if (t.length === 0) return n ? D(e, 0) : T(e, 0);
        let r = n ? O : E;
        return t.map((t) => r(e, t)).join(` `);
      }),
      (A = ({
        title: e,
        effects: t,
        amountLabel: n,
        debitLabel: r,
        creditLabel: i,
      }) => {
        let a = (e) => {
          let r = t.find(({ effect: t }) => t.entrySide === e);
          return (0, v.jsx)(`div`, {
            className: [
              `flex min-h-12 min-w-0 flex-col items-center justify-center px-1 text-center tabular-nums`,
              e === `credit` ? `border-token-border-default border-s` : ``,
              r
                ? `bg-[var(--learning-block-accent-surface)] text-[var(--learning-block-color-accent)]`
                : `text-token-text-tertiary`,
            ].join(` `),
            children: r
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsxs)(`span`, {
                      className: `flex min-w-0 items-center justify-center gap-1 text-[9px] leading-3 font-medium`,
                      children: [
                        (0, v.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `size-1.5 shrink-0 rounded-full`,
                          style: { backgroundColor: y[r.effect.accountType] },
                        }),
                        (0, v.jsx)(`span`, {
                          className: `min-w-0`,
                          children: r.accountLabel,
                        }),
                      ],
                    }),
                    (0, v.jsx)(`span`, {
                      className: `mt-0.5 text-xs leading-4 font-semibold`,
                      children: n,
                    }),
                  ],
                })
              : (0, v.jsx)(`span`, { className: `text-xs`, children: `—` }),
          });
        };
        return (0, v.jsxs)(`div`, {
          className: `border-token-border-heavy bg-token-bg-primary flex min-w-0 flex-col overflow-hidden rounded-xl border`,
          children: [
            (0, v.jsx)(`div`, {
              className: `flex min-h-9 min-w-0 items-center justify-center px-2 py-1 text-center`,
              children: (0, v.jsx)(`div`, {
                className: `text-token-text-primary min-w-0 text-[11px] leading-3 font-semibold`,
                children: e,
              }),
            }),
            (0, v.jsxs)(`div`, {
              className: `border-token-border-heavy grid min-h-0 flex-1 grid-cols-2 border-t`,
              children: [
                (0, v.jsx)(`div`, {
                  className: `text-token-text-secondary flex h-6 items-center justify-center text-[10px] font-medium`,
                  children: r,
                }),
                (0, v.jsx)(`div`, {
                  className: `border-token-border-default text-token-text-secondary flex h-6 items-center justify-center border-s text-[10px] font-medium`,
                  children: i,
                }),
                a(`debit`),
                a(`credit`),
              ],
            }),
          ],
        });
      }),
      (j = ({ label: e, value: t, color: n }) =>
        (0, v.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center justify-center text-center`,
          children: [
            (0, v.jsxs)(`div`, {
              className: `text-token-text-secondary flex min-w-0 items-center justify-center gap-1 text-[9px] leading-3 font-medium`,
              children: [
                (0, v.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `size-1.5 shrink-0 rounded-full`,
                  style: { backgroundColor: n },
                }),
                (0, v.jsx)(`span`, { className: `min-w-0`, children: e }),
              ],
            }),
            (0, v.jsx)(`div`, {
              className: `text-token-text-primary mt-0.5 min-w-0 text-[11px] leading-4 font-semibold tabular-nums`,
              children: t,
            }),
          ],
        })),
      (M = ({ analysis: e, ariaLabel: t, intl: n }) => {
        let r = n.formatMessage({
            id: `learningBlock.doubleEntryTransactionEffects.thumbnail.debitAbbreviation`,
            defaultMessage: `Dr`,
          }),
          i = n.formatMessage({
            id: `learningBlock.doubleEntryTransactionEffects.thumbnail.creditAbbreviation`,
            defaultMessage: `Cr`,
          }),
          a = D(n, e.definition.effects[0].amountUsd),
          o = {
            assets: n.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.thumbnail.assetsAbbreviation`,
              defaultMessage: `A`,
            }),
            liabilities: n.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.thumbnail.liabilitiesAbbreviation`,
              defaultMessage: `L`,
            }),
            equity: n.formatMessage({
              id: `learningBlock.doubleEntryTransactionEffects.thumbnail.equityAbbreviation`,
              defaultMessage: `E`,
            }),
          },
          s = [
            {
              key: `assets`,
              label: o.assets,
              effects: e.definition.effects.filter(
                (e) => e.accountType === `asset`,
              ),
            },
            {
              key: `liabilities-and-equity`,
              label: `${o.liabilities} + ${o.equity}`,
              effects: e.definition.effects.filter(
                (e) => e.accountType !== `asset`,
              ),
            },
          ];
        return (0, v.jsxs)(`div`, {
          role: `img`,
          "aria-label": t,
          className: `text-token-text-primary flex h-[112px] w-full min-w-0 flex-col gap-1.5 overflow-hidden p-2`,
          children: [
            (0, v.jsx)(`div`, {
              "aria-hidden": `true`,
              className: `grid min-h-0 flex-1 grid-cols-2 gap-1.5`,
              children: s.map((e) =>
                (0, v.jsxs)(
                  `div`,
                  {
                    className: `border-token-border-heavy bg-token-bg-primary flex min-w-0 flex-col overflow-hidden rounded-md border`,
                    children: [
                      (0, v.jsx)(`div`, {
                        className: `flex min-h-7 min-w-0 items-center justify-center gap-1 px-1 text-center text-[9px] leading-[10px] font-semibold`,
                        children: (0, v.jsx)(`span`, {
                          className: `min-w-0`,
                          children: e.label,
                        }),
                      }),
                      (0, v.jsx)(`div`, {
                        className: `border-token-border-heavy grid min-h-0 flex-1 grid-cols-2 border-t`,
                        children: [`debit`, `credit`].map((t) => {
                          let o = e.effects.find((e) => e.entrySide === t);
                          return (0, v.jsx)(
                            `div`,
                            {
                              className: [
                                `flex min-w-0 flex-col items-center justify-center px-0.5 text-[8px] leading-3 tabular-nums`,
                                t === `credit`
                                  ? `border-token-border-default border-s`
                                  : ``,
                                o
                                  ? `bg-[var(--learning-block-accent-surface)] font-semibold text-[var(--learning-block-color-accent)]`
                                  : `text-token-text-tertiary`,
                              ].join(` `),
                              children: o
                                ? (0, v.jsxs)(v.Fragment, {
                                    children: [
                                      (0, v.jsx)(`span`, {
                                        className: `min-w-0 text-center text-[7px] leading-[9px] font-medium`,
                                        "data-thumbnail-account": o.account,
                                        children: x(n, o.account),
                                      }),
                                      (0, v.jsxs)(`span`, {
                                        children: [
                                          t === `debit` ? r : i,
                                          ` · `,
                                          a,
                                        ],
                                      }),
                                    ],
                                  })
                                : (0, v.jsxs)(v.Fragment, {
                                    children: [
                                      (0, v.jsx)(`span`, {
                                        children: t === `debit` ? r : i,
                                      }),
                                      (0, v.jsx)(`span`, { children: `—` }),
                                    ],
                                  }),
                            },
                            t,
                          );
                        }),
                      }),
                    ],
                  },
                  e.key,
                ),
              ),
            }),
            (0, v.jsx)(`div`, {
              "aria-hidden": `true`,
              className: `grid items-center gap-0.5 text-[8px] leading-3 tabular-nums`,
              style: {
                gridTemplateColumns: `minmax(0, 1fr) auto minmax(0, 1fr) auto minmax(0, 1fr)`,
              },
              children: [`assets`, `liabilities`, `equity`].map((t, r) =>
                (0, v.jsxs)(
                  `div`,
                  {
                    className: `contents`,
                    children: [
                      r === 1 ? (0, v.jsx)(`span`, { children: `=` }) : null,
                      r === 2 ? (0, v.jsx)(`span`, { children: `+` }) : null,
                      (0, v.jsxs)(`div`, {
                        className: `min-w-0 text-center`,
                        children: [
                          (0, v.jsx)(`div`, {
                            className: `text-token-text-secondary`,
                            children: o[t],
                          }),
                          (0, v.jsx)(`div`, {
                            className: `font-semibold`,
                            children: k(n, e.equationEffects[t], !0),
                          }),
                        ],
                      }),
                    ],
                  },
                  t,
                ),
              ),
            }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = p(e),
          s = Math.max(0, h.indexOf(o.transaction_type)),
          l = h.map((e, t) => ({ value: t, label: b(i, e) })),
          d = i.formatMessage({
            id: `learningBlock.doubleEntryTransactionEffects.controls.transactionLabel`,
            defaultMessage: `Transaction`,
          });
        return (0, v.jsx)(c, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.doubleEntryTransactionEffects.controls.description`,
            defaultMessage: `Select a transaction to compare its two account effects, debit and credit entries, and accounting-equation changes.`,
          }),
          children: (0, v.jsx)(u, {
            inputs: [
              {
                variable: d,
                variableBold: !0,
                min: 0,
                max: h.length - 1,
                step: 1,
                value: s,
                options: l,
                ariaLabel: d,
                ariaValueText: b(i, o.transaction_type),
                onChange: (e) => {
                  n(
                    { transaction_type: h[Math.round(e)] ?? _ },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = g(e),
          o = b(i, a.values.transaction_type),
          s = T(i, a.definition.effects[0].amountUsd),
          c = C(i, `debit`),
          l = C(i, `credit`),
          u = (e) => ({
            effect: e,
            accountLabel: x(i, e.account),
            accountTypeLabel: S(i, e.accountType),
            entrySideLabel: C(i, e.entrySide),
          }),
          d = [u(a.definition.effects[0]), u(a.definition.effects[1])],
          f = [
            {
              key: `assets`,
              title: w(i, `assets`),
              effects: d.filter(({ effect: e }) => e.accountType === `asset`),
            },
            {
              key: `liabilities-and-equity`,
              title: i.formatMessage({
                id: `learningBlock.doubleEntryTransactionEffects.equation.rightSide`,
                defaultMessage: `Liabilities + Owner's equity`,
              }),
              effects: d.filter(({ effect: e }) => e.accountType !== `asset`),
            },
          ],
          p = {
            assets: k(i, a.equationEffects.assets),
            liabilities: k(i, a.equationEffects.liabilities),
            equity: k(i, a.equationEffects.equity),
          },
          m = i.formatMessage(
            {
              id: `learningBlock.doubleEntryTransactionEffects.visualizationSummary`,
              defaultMessage: `{transaction}. {firstAccount}, a {firstType} account, receives a {firstSide} of {amount}. {secondAccount}, a {secondType} account, receives a {secondSide} of {amount}. Equation changes: Assets {assetsChange}; Liabilities {liabilitiesChange}; Owner's equity {equityChange}. The accounting equation remains balanced.`,
            },
            {
              transaction: o,
              firstAccount: d[0].accountLabel,
              firstType: d[0].accountTypeLabel,
              firstSide: d[0].entrySideLabel,
              secondAccount: d[1].accountLabel,
              secondType: d[1].accountTypeLabel,
              secondSide: d[1].entrySideLabel,
              amount: s,
              assetsChange: p.assets,
              liabilitiesChange: p.liabilities,
              equityChange: p.equity,
            },
          );
        return n === `thumbnail`
          ? (0, v.jsx)(M, { analysis: a, ariaLabel: m, intl: i })
          : (0, v.jsxs)(`div`, {
              role: `img`,
              "aria-label": m,
              className: `text-token-text-primary learning-block-wide-safe-spacing flex h-[292px] w-full min-w-0 flex-col gap-2 overflow-hidden px-4 pt-4 pb-4`,
              children: [
                (0, v.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `border-token-border-heavy bg-token-bg-secondary flex h-10 min-w-0 shrink-0 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-center`,
                  children: [
                    (0, v.jsx)(`span`, {
                      className: `text-token-text-secondary text-[10px] font-medium tracking-[0.08em] uppercase`,
                      children: (0, v.jsx)(t, {
                        id: `learningBlock.doubleEntryTransactionEffects.visual.transaction`,
                        defaultMessage: `Transaction`,
                      }),
                    }),
                    (0, v.jsx)(`span`, {
                      className: `text-token-text-primary min-w-0 text-xs leading-4 font-semibold`,
                      children: o,
                    }),
                  ],
                }),
                (0, v.jsx)(`div`, {
                  "aria-hidden": `true`,
                  className: `grid min-h-[128px] min-w-0 shrink-0 grid-cols-2 gap-2.5`,
                  children: f.map((e) =>
                    (0, v.jsx)(
                      A,
                      {
                        title: e.title,
                        effects: e.effects,
                        amountLabel: s,
                        debitLabel: c,
                        creditLabel: l,
                      },
                      e.key,
                    ),
                  ),
                }),
                (0, v.jsx)(`div`, {
                  "aria-hidden": `true`,
                  className: `border-token-border-heavy bg-token-bg-secondary flex h-16 min-w-0 shrink-0 flex-col justify-center rounded-xl border px-2 py-1`,
                  children: (0, v.jsxs)(`div`, {
                    className: `grid min-w-0 items-center gap-1`,
                    style: {
                      gridTemplateColumns: `minmax(0, 1fr) auto minmax(0, 1fr) auto minmax(0, 1fr)`,
                    },
                    children: [
                      (0, v.jsx)(j, {
                        label: w(i, `assets`),
                        value: p.assets,
                        color: y.asset,
                      }),
                      (0, v.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs`,
                        children: `=`,
                      }),
                      (0, v.jsx)(j, {
                        label: w(i, `liabilities`),
                        value: p.liabilities,
                        color: y.liability,
                      }),
                      (0, v.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs`,
                        children: `+`,
                      }),
                      (0, v.jsx)(j, {
                        label: w(i, `equity`),
                        value: p.equity,
                        color: y.equity,
                      }),
                    ],
                  }),
                }),
              ],
            });
      }));
  }))();
}
F();
export {
  N as DoubleEntryTransactionEffectsControls,
  P as DoubleEntryTransactionEffectsVisualization,
};
//# sourceMappingURL=visualization-5c74368410b7.js.map
