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
import { i as h, r as g, t as _ } from "./format-currency-eb8e6670acd3.js";
import { i as v, n as y, r as b } from "./model-f1935756f5ec.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      b(),
      (x = i()),
      (S = {
        gridTemplateColumns: `minmax(76px, 0.62fr) repeat(2, minmax(0, 1fr))`,
      }),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-companion)`),
      (T = `var(--border-heavy)`),
      (E = (e, t) => _(e, t, { currencyCode: g(e), maximumFractionDigits: 0 })),
      (D = (e, t) => {
        let { transactionKind: n, cashTiming: r } = t.values,
          i = E(e, t.amount);
        return n === `revenue`
          ? {
              amountLabel: i,
              recognitionLabel: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.revenueLabel`,
                defaultMessage: `Revenue`,
              }),
              recognitionCaptionLabel: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.revenueCaptionLabel`,
                defaultMessage: `revenue`,
              }),
              economicEventLabel: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.revenueEarnedLabel`,
                defaultMessage: `Revenue earned`,
              }),
              economicEventDate: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.revenueEarnedDate`,
                defaultMessage: `Dec 15`,
              }),
              cashEventLabel: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.cashReceivedLabel`,
                defaultMessage: `Cash received`,
              }),
              cashEventDate:
                r === `samePeriod`
                  ? e.formatMessage({
                      id: `learningBlock.accrualVsCashAccounting.cashReceivedSamePeriodDate`,
                      defaultMessage: `Dec 28`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.accrualVsCashAccounting.cashReceivedFollowingPeriodDate`,
                      defaultMessage: `Jan 15`,
                    }),
              accrualRule: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.earnedRule`,
                defaultMessage: `when earned`,
              }),
            }
          : {
              amountLabel: i,
              recognitionLabel: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.expenseLabel`,
                defaultMessage: `Expense`,
              }),
              recognitionCaptionLabel: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.expenseCaptionLabel`,
                defaultMessage: `expense`,
              }),
              economicEventLabel: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.expenseIncurredLabel`,
                defaultMessage: `Expense incurred`,
              }),
              economicEventDate: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.expenseIncurredDate`,
                defaultMessage: `Dec 20`,
              }),
              cashEventLabel: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.cashPaidLabel`,
                defaultMessage: `Cash paid`,
              }),
              cashEventDate:
                r === `samePeriod`
                  ? e.formatMessage({
                      id: `learningBlock.accrualVsCashAccounting.cashPaidSamePeriodDate`,
                      defaultMessage: `Dec 29`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.accrualVsCashAccounting.cashPaidFollowingPeriodDate`,
                      defaultMessage: `Jan 12`,
                    }),
              accrualRule: e.formatMessage({
                id: `learningBlock.accrualVsCashAccounting.incurredRule`,
                defaultMessage: `when incurred`,
              }),
            };
      }),
      (O = (e) =>
        f([
          {
            value: 0,
            label: e.formatMessage({
              id: `learningBlock.accrualVsCashAccounting.revenueOption`,
              defaultMessage: `Revenue`,
            }),
          },
          {
            value: 1,
            label: e.formatMessage({
              id: `learningBlock.accrualVsCashAccounting.expenseOption`,
              defaultMessage: `Expense`,
            }),
          },
        ])),
      (k = (e) =>
        f([
          {
            value: 0,
            label: e.formatMessage({
              id: `learningBlock.accrualVsCashAccounting.samePeriodOption`,
              defaultMessage: `Same period`,
            }),
          },
          {
            value: 1,
            label: e.formatMessage({
              id: `learningBlock.accrualVsCashAccounting.followingPeriodOption`,
              defaultMessage: `Cash later`,
            }),
          },
        ])),
      (A = (e) => (e === 1 ? `expense` : `revenue`)),
      (j = (e) => (e === 0 ? `samePeriod` : `followingPeriod`)),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = i.formatMessage({
            id: `learningBlock.accrualVsCashAccounting.transactionLabel`,
            defaultMessage: `Transaction`,
          }),
          c = i.formatMessage({
            id: `learningBlock.accrualVsCashAccounting.cashTimingLabel`,
            defaultMessage: `Cash vs. accrual`,
          });
        return (0, x.jsx)(l, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.accrualVsCashAccounting.controlsDescription`,
            defaultMessage: `Choose revenue or expense, then compare accrual recognition with the related cash receipt or payment.`,
          }),
          children: (0, x.jsx)(m, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: o.transactionKind === `revenue` ? 0 : 1,
                ariaLabel: s,
                options: O(i),
                onChange: (e) =>
                  n(
                    { ...o, transactionKind: A(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: c,
                variableFormat: `text`,
                min: 0,
                max: 1,
                step: 1,
                value: o.cashTiming === `samePeriod` ? 0 : 1,
                ariaLabel: c,
                options: k(i),
                onChange: (e) =>
                  n(
                    { ...o, cashTiming: j(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = y(e),
          i = D(t, n);
        return (0, x.jsx)(u, {
          children: (0, x.jsx)(c, {
            children:
              n.values.cashTiming === `samePeriod`
                ? t.formatMessage(
                    {
                      id: `learningBlock.accrualVsCashAccounting.agreementCaption`,
                      defaultMessage: `Both methods report {amount} of {recognitionType} in Period 1`,
                    },
                    {
                      amount: i.amountLabel,
                      recognitionType: i.recognitionCaptionLabel,
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.accrualVsCashAccounting.differenceCaption`,
                      defaultMessage: `Cash basis reports {amount} in Period 2; accrual basis reports it in Period 1`,
                    },
                    { amount: i.amountLabel },
                  ),
          }),
        });
      }),
      (P = ({ children: e, isSecondPeriod: t = !1, className: n = `` }) =>
        (0, x.jsx)(`div`, {
          className: `min-w-0 ${n}`,
          style: { borderLeft: t ? `2px solid ${T}` : void 0 },
          children: e,
        })),
      (F = ({ color: e, label: t, detail: n }) =>
        (0, x.jsxs)(`div`, {
          className: `flex min-w-0 items-center justify-center gap-2 px-1`,
          children: [
            (0, x.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `h-3 w-3 shrink-0 rounded-full`,
              style: { backgroundColor: e },
            }),
            (0, x.jsxs)(`span`, {
              className: `text-token-text-primary min-w-0 text-xs leading-tight`,
              children: [
                (0, x.jsx)(`span`, {
                  className: `block font-semibold`,
                  children: t,
                }),
                (0, x.jsx)(`span`, {
                  className: `text-token-text-secondary block`,
                  children: n,
                }),
              ],
            }),
          ],
        })),
      (I = ({ amount: e, recognitionLabel: t, color: n }) => {
        let i = r(),
          a = e > 0;
        return (0, x.jsx)(`div`, {
          className: `flex h-full min-w-0 items-center justify-center px-1 text-center`,
          style: {
            backgroundColor: a
              ? `var(--learning-block-accent-surface)`
              : `var(--bg-secondary)`,
            boxShadow: a ? `inset 0 0 0 2px ${n}` : void 0,
          },
          "data-recognition": a ? `recognized` : `zero`,
          children: (0, x.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              (0, x.jsx)(`div`, {
                className: `text-xs ${a ? `font-semibold` : `text-token-text-secondary`}`,
                children: E(i, e),
              }),
              a
                ? (0, x.jsx)(`div`, {
                    className: `text-token-text-secondary text-xs`,
                    children: t,
                  })
                : null,
            ],
          }),
        });
      }),
      (L = ({ label: e, rule: t, amounts: n, recognitionLabel: r, color: i }) =>
        (0, x.jsxs)(`div`, {
          className: `grid min-h-[62px]`,
          style: S,
          children: [
            (0, x.jsxs)(`div`, {
              className: `flex min-w-0 flex-col justify-center pr-2`,
              children: [
                (0, x.jsx)(`span`, {
                  className: `text-token-text-primary text-xs font-semibold`,
                  children: e,
                }),
                (0, x.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs leading-tight`,
                  children: t,
                }),
              ],
            }),
            (0, x.jsx)(P, {
              className: `border-t border-[var(--border-subtle)]`,
              children: (0, x.jsx)(I, {
                amount: n[0],
                recognitionLabel: r,
                color: i,
              }),
            }),
            (0, x.jsx)(P, {
              isSecondPeriod: !0,
              className: `border-t border-[var(--border-subtle)]`,
              children: (0, x.jsx)(I, {
                amount: n[1],
                recognitionLabel: r,
                color: i,
              }),
            }),
          ],
        })),
      (R = ({ analysis: e, ariaLabel: n }) => {
        let i = r(),
          a = D(i, e),
          o = i.formatMessage({
            id: `learningBlock.accrualVsCashAccounting.cashBasisLabel`,
            defaultMessage: `Cash basis`,
          }),
          s = i.formatMessage({
            id: `learningBlock.accrualVsCashAccounting.accrualBasisLabel`,
            defaultMessage: `Accrual basis`,
          });
        return (0, x.jsxs)(`div`, {
          className: `text-token-text-primary grid h-full w-full content-center gap-y-1 p-2`,
          style: S,
          role: `img`,
          "aria-label": n,
          "data-accounting-thumbnail": !0,
          children: [
            (0, x.jsx)(`div`, {}),
            (0, x.jsx)(`div`, {
              className: `text-center text-xs font-semibold`,
              children: (0, x.jsx)(t, {
                id: `learningBlock.accrualVsCashAccounting.period1Short`,
                defaultMessage: `P1`,
              }),
            }),
            (0, x.jsx)(P, {
              isSecondPeriod: !0,
              className: `text-center text-xs font-semibold`,
              children: (0, x.jsx)(t, {
                id: `learningBlock.accrualVsCashAccounting.period2Short`,
                defaultMessage: `P2`,
              }),
            }),
            (0, x.jsx)(`div`, {
              className: `flex items-center pr-1 text-xs font-semibold`,
              children: o,
            }),
            [0, 1].map((t) =>
              (0, x.jsx)(
                P,
                {
                  isSecondPeriod: t === 1,
                  children: (0, x.jsx)(I, {
                    amount: e.cashBasis[t],
                    recognitionLabel: a.recognitionLabel,
                    color: w,
                  }),
                },
                `cash-${t}`,
              ),
            ),
            (0, x.jsx)(`div`, {
              className: `flex items-center pr-1 text-xs font-semibold`,
              children: s,
            }),
            [0, 1].map((t) =>
              (0, x.jsx)(
                P,
                {
                  isSecondPeriod: t === 1,
                  children: (0, x.jsx)(I, {
                    amount: e.accrualBasis[t],
                    recognitionLabel: a.recognitionLabel,
                    color: C,
                  }),
                },
                `accrual-${t}`,
              ),
            ),
          ],
        });
      }),
      (z = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          o = D(i, a),
          s = i.formatMessage({
            id: `learningBlock.accrualVsCashAccounting.period1Label`,
            defaultMessage: `Period 1 · December`,
          }),
          c = i.formatMessage({
            id: `learningBlock.accrualVsCashAccounting.period2Label`,
            defaultMessage: `Period 2 · January`,
          }),
          l = i.formatMessage({
            id: `learningBlock.accrualVsCashAccounting.cashBasisLabel`,
            defaultMessage: `Cash basis`,
          }),
          u = i.formatMessage({
            id: `learningBlock.accrualVsCashAccounting.accrualBasisLabel`,
            defaultMessage: `Accrual basis`,
          }),
          d = i.formatMessage({
            id: `learningBlock.accrualVsCashAccounting.cashRule`,
            defaultMessage: `when cash moves`,
          }),
          f = (e) =>
            i.formatMessage(
              {
                id: `learningBlock.accrualVsCashAccounting.eventDetail`,
                defaultMessage: `{date} · {amount}`,
              },
              { date: e, amount: o.amountLabel },
            ),
          p = i.formatMessage(
            {
              id: `learningBlock.accrualVsCashAccounting.visualizationSummary`,
              defaultMessage: `{economicEvent} on {economicDate} for {amount}. {cashEvent} on {cashDate}. Cash basis reports Period 1 {cashPeriod1} and Period 2 {cashPeriod2}. Accrual basis reports Period 1 {accrualPeriod1} and Period 2 {accrualPeriod2}.`,
            },
            {
              economicEvent: o.economicEventLabel,
              economicDate: o.economicEventDate,
              amount: o.amountLabel,
              cashEvent: o.cashEventLabel,
              cashDate: o.cashEventDate,
              cashPeriod1: E(i, a.cashBasis[0]),
              cashPeriod2: E(i, a.cashBasis[1]),
              accrualPeriod1: E(i, a.accrualBasis[0]),
              accrualPeriod2: E(i, a.accrualBasis[1]),
            },
          );
        return n === `thumbnail`
          ? (0, x.jsx)(R, { analysis: a, ariaLabel: p })
          : (0, x.jsx)(`div`, {
              className: `text-token-text-primary learning-block-wide-safe-spacing flex h-full max-h-[380px] w-full items-center px-3 pt-3 pb-3 sm:px-6 sm:pt-6 sm:pb-6`,
              role: `img`,
              "aria-label": p,
              "data-accounting-visualization": !0,
              "data-cash-timing": a.values.cashTiming,
              "data-transaction-kind": a.values.transactionKind,
              children: (0, x.jsxs)(`div`, {
                className: `w-full`,
                children: [
                  (0, x.jsxs)(`div`, {
                    className: `grid min-h-[32px]`,
                    style: S,
                    children: [
                      (0, x.jsx)(`div`, {
                        className: `text-token-text-secondary flex items-center pr-2 text-xs font-semibold`,
                        children: (0, x.jsx)(t, {
                          id: `learningBlock.accrualVsCashAccounting.timelineLabel`,
                          defaultMessage: `Timeline`,
                        }),
                      }),
                      (0, x.jsx)(`div`, {
                        className: `flex items-center justify-center px-1 text-center text-xs font-semibold`,
                        children: s,
                      }),
                      (0, x.jsx)(P, {
                        isSecondPeriod: !0,
                        className: `flex items-center justify-center px-1 text-center text-xs font-semibold`,
                        children: c,
                      }),
                    ],
                  }),
                  (0, x.jsxs)(`div`, {
                    className: `grid min-h-[112px]`,
                    style: S,
                    children: [
                      (0, x.jsx)(`div`, {
                        className: `text-token-text-secondary flex items-center pr-2 text-xs font-semibold`,
                        children: (0, x.jsx)(t, {
                          id: `learningBlock.accrualVsCashAccounting.eventsLabel`,
                          defaultMessage: `Events`,
                        }),
                      }),
                      (0, x.jsxs)(P, {
                        className: `flex flex-col justify-center gap-3 border-y border-[var(--border-subtle)] py-2`,
                        children: [
                          (0, x.jsx)(F, {
                            color: C,
                            label: o.economicEventLabel,
                            detail: f(o.economicEventDate),
                          }),
                          a.values.cashTiming === `samePeriod`
                            ? (0, x.jsx)(F, {
                                color: w,
                                label: o.cashEventLabel,
                                detail: f(o.cashEventDate),
                              })
                            : null,
                        ],
                      }),
                      (0, x.jsx)(P, {
                        isSecondPeriod: !0,
                        className: `flex flex-col justify-center border-y border-[var(--border-subtle)] py-2`,
                        children:
                          a.values.cashTiming === `followingPeriod`
                            ? (0, x.jsx)(F, {
                                color: w,
                                label: o.cashEventLabel,
                                detail: f(o.cashEventDate),
                              })
                            : null,
                      }),
                    ],
                  }),
                  (0, x.jsx)(L, {
                    label: l,
                    rule: d,
                    amounts: a.cashBasis,
                    recognitionLabel: o.recognitionLabel,
                    color: w,
                  }),
                  (0, x.jsx)(L, {
                    label: u,
                    rule: o.accrualRule,
                    amounts: a.accrualBasis,
                    recognitionLabel: o.recognitionLabel,
                    color: C,
                  }),
                ],
              }),
            });
      }));
  }))();
}
B();
export {
  N as AccrualVsCashAccountingCaption,
  M as AccrualVsCashAccountingControls,
  z as AccrualVsCashAccountingVisualization,
};
//# sourceMappingURL=visualization-6367d4cf5a7f.js.map
