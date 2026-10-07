import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
function o(e) {
  let n = (0, l.c)(2),
    { plan: r } = e,
    i;
  return (
    n[0] === r
      ? (i = n[1])
      : ((i = (0, u.jsx)(t, {
          id: `settings.consumerBilling.planName.numberedTiers`,
          defaultMessage: `ChatGPT {plan, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}`,
          description: `Current personal plan title in Billing settings. plan is the persisted account plan type; the Pro tier names are Pro 100, Pro 200, and Pro 500 regardless of which plans are currently available to buy. ChatGPT, Go, Plus, and Pro are product names. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
          values: { plan: r },
        })),
        (n[0] = r),
        (n[1] = i)),
    i
  );
}
function s(e) {
  let n = (0, l.c)(46),
    { account: i, renewalPrice: a, scheduledCadence: o } = e,
    s = r(),
    d = i.account.plan_type,
    f = i.entitlement,
    p = i.last_active_subscription.will_renew,
    m;
  n[0] === s
    ? (m = n[1])
    : ((m = (e) =>
        e == null
          ? null
          : s.formatDate(e, {
              year: `numeric`,
              month: `short`,
              day: `numeric`,
            })),
      (n[0] = s),
      (n[1] = m));
  let h = m;
  if (d === `free`) {
    let e;
    return (
      n[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, u.jsx)(t, {
            id: `settings.consumerBilling.freePlanSubtitle`,
            defaultMessage: `Intelligence for everyday tasks`,
            description: `Subtitle beneath ChatGPT Free in personal Billing settings, describing the no-cost plan.`,
          })),
          (n[2] = e))
        : (e = n[2]),
      e
    );
  }
  if (f.is_delinquent) {
    let e;
    return (
      n[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, u.jsx)(t, {
            id: `settings.consumerBilling.paymentStatusUnconfirmed`,
            defaultMessage: `There may be an issue with your payment. Check your billing details.`,
            description: `Status beneath the personal plan title when a payment is marked overdue; this status may be outdated and does not establish whether paid access is paused`,
          })),
          (n[3] = e))
        : (e = n[3]),
      e
    );
  }
  if (f.scheduled_plan_change != null) {
    let e = f.scheduled_plan_change.plan_type,
      r;
    n[4] !== f.scheduled_plan_change.changes_at || n[5] !== h
      ? ((r = h(f.scheduled_plan_change.changes_at)),
        (n[4] = f.scheduled_plan_change.changes_at),
        (n[5] = h),
        (n[6] = r))
      : (r = n[6]);
    let i;
    return (
      n[7] !== f.scheduled_plan_change.plan_type || n[8] !== r
        ? ((i = (0, u.jsx)(t, {
            id: `settings.consumerBilling.scheduledPlanChange.numberedTiers`,
            defaultMessage: `Your plan changes to {plan, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{plan}}} on {date}`,
            description: `Status beneath the current personal plan in Billing settings when a different plan is scheduled. plan is the target canonical plan type; the Pro tier names are Pro 100, Pro 200, and Pro 500. date is the localized effective date. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
            values: { plan: e, date: r },
          })),
          (n[7] = f.scheduled_plan_change.plan_type),
          (n[8] = r),
          (n[9] = i))
        : (i = n[9]),
      i
    );
  }
  let g = f.renews_at ?? f.cancels_at,
    _;
  n[10] !== f.cancels_at || n[11] !== f.renews_at || n[12] !== p
    ? ((_ =
        p &&
        f.renews_at != null &&
        f.cancels_at != null &&
        Date.parse(f.renews_at) !== Date.parse(f.cancels_at)),
      (n[10] = f.cancels_at),
      (n[11] = f.renews_at),
      (n[12] = p),
      (n[13] = _))
    : (_ = n[13]);
  let v = _,
    y = null;
  if (p && f.discount != null) {
    let e;
    (n[14] !== i || n[15] !== a
      ? ((e = (0, u.jsx)(c, { account: i, renewalPrice: a })),
        (n[14] = i),
        (n[15] = a),
        (n[16] = e))
      : (e = n[16]),
      (y = e));
  } else if (p && o == null) {
    let e;
    n[17] !== f.renews_at || n[18] !== h
      ? ((e = h(f.renews_at) ?? ``),
        (n[17] = f.renews_at),
        (n[18] = h),
        (n[19] = e))
      : (e = n[19]);
    let r = String(f.renews_at != null),
      i;
    (n[20] !== e || n[21] !== r
      ? ((i = (0, u.jsx)(`p`, {
          children: (0, u.jsx)(t, {
            id: `settings.consumerBilling.planAutoRenewal`,
            defaultMessage: `Your plan auto-renews on {hasDate, select, true {{date}} other {Not available}}`,
            description: `Status beneath a paid personal plan in Billing settings. date is the localized next automatic renewal date; hasDate is false when the server has not supplied it, preserving the original Not available fallback.`,
            values: { date: e, hasDate: r },
          }),
        })),
        (n[20] = e),
        (n[21] = r),
        (n[22] = i))
      : (i = n[22]),
      (y = i));
  } else if (
    !p &&
    (f.renews_at != null || (f.expires_at == null && g != null))
  ) {
    let e;
    n[23] !== g || n[24] !== h
      ? ((e = h(g)), (n[23] = g), (n[24] = h), (n[25] = e))
      : (e = n[25]);
    let r;
    (n[26] !== d || n[27] !== e
      ? ((r = (0, u.jsx)(`p`, {
          children: (0, u.jsx)(t, {
            id: `settings.consumerBilling.planCanceledWithAccess.numberedTiers`,
            defaultMessage: `Your plan is canceled and won't renew. You'll continue to have access to ChatGPT {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{plan}}} until {date}`,
            description: `Cancellation confirmation beneath a personal paid plan in Billing settings. Renewal is off while access continues until date, the localized final-access date. plan is the persisted paid plan type; the Pro tier names are Pro 100, Pro 200, and Pro 500. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
            values: { plan: d, date: e },
          }),
        })),
        (n[26] = d),
        (n[27] = e),
        (n[28] = r))
      : (r = n[28]),
      (y = r));
  } else if (!p && f.expires_at != null) {
    let e;
    n[29] !== f.expires_at || n[30] !== h
      ? ((e = h(f.expires_at)),
        (n[29] = f.expires_at),
        (n[30] = h),
        (n[31] = e))
      : (e = n[31]);
    let r;
    (n[32] === e
      ? (r = n[33])
      : ((r = (0, u.jsx)(`p`, {
          children: (0, u.jsx)(t, {
            id: `settings.consumerBilling.planExpires`,
            defaultMessage: `Your plan will expire on {date}`,
            description: `Status beneath a personal paid or granted plan in Billing settings when its entitlement expires without renewal. date is the localized expiration date.`,
            values: { date: e },
          }),
        })),
        (n[32] = e),
        (n[33] = r)),
      (y = r));
  }
  let b;
  n[34] !== s || n[35] !== o || n[36] !== p
    ? ((b =
        o != null && p
          ? (0, u.jsx)(`p`, {
              children: (0, u.jsx)(t, {
                id: `settings.consumerBilling.scheduledBillingCadence`,
                defaultMessage: `Changes to {period, select, yearly {annual} other {monthly}} billing on {date}`,
                description: `Status beneath ChatGPT Plus in Billing settings after a future billing-frequency change is scheduled. period selects annual or monthly; date is the localized next renewal date.`,
                values: {
                  period: o.period,
                  date: s.formatDate(o.date, {
                    year: `numeric`,
                    month: `long`,
                    day: `numeric`,
                  }),
                },
              }),
            })
          : null),
      (n[34] = s),
      (n[35] = o),
      (n[36] = p),
      (n[37] = b))
    : (b = n[37]);
  let x;
  n[38] !== f.cancels_at || n[39] !== h || n[40] !== v
    ? ((x = v
        ? (0, u.jsx)(`p`, {
            children: (0, u.jsx)(t, {
              id: `settings.consumerBilling.paidPlanScheduledCancellation`,
              defaultMessage: `Your paid plan will downgrade to ChatGPT free on {date}`,
              description: `Additional Billing status when a paid plan will renew at least once before a later scheduled cancellation. date is the localized final downgrade date.`,
              values: { date: h(f.cancels_at) },
            }),
          })
        : null),
      (n[38] = f.cancels_at),
      (n[39] = h),
      (n[40] = v),
      (n[41] = x))
    : (x = n[41]);
  let S;
  return (
    n[42] !== y || n[43] !== b || n[44] !== x
      ? ((S = (0, u.jsxs)(u.Fragment, { children: [b, y, x] })),
        (n[42] = y),
        (n[43] = b),
        (n[44] = x),
        (n[45] = S))
      : (S = n[45]),
    S
  );
}
function c(e) {
  let n = (0, l.c)(28),
    { account: i, renewalPrice: a } = e,
    o = r(),
    s = i.entitlement.discount;
  if (s == null) return null;
  let c = i.account.plan_type,
    d = s.discount_start_in_num_periods ?? 0,
    f = i.entitlement.billing_currency ?? `USD`,
    p;
  n[0] !== f || n[1] !== s.amount || n[2] !== s.discount_type || n[3] !== o
    ? ((p =
        s.discount_type === `percentage`
          ? s.amount
          : o.formatNumber(s.amount, { style: `currency`, currency: f })),
      (n[0] = f),
      (n[1] = s.amount),
      (n[2] = s.discount_type),
      (n[3] = o),
      (n[4] = p))
    : (p = n[4]);
  let m = p,
    h;
  n[5] !== s.discount_type || n[6] !== m || n[7] !== d || n[8] !== c
    ? ((h = {
        plan: c,
        discountType: s.discount_type,
        discount: m,
        numPeriods: d,
      }),
      (n[5] = s.discount_type),
      (n[6] = m),
      (n[7] = d),
      (n[8] = c),
      (n[9] = h))
    : (h = n[9]);
  let g = h;
  if (d > 0) {
    let e;
    return (
      n[10] !== s.discount_type || n[11] !== m || n[12] !== d || n[13] !== c
        ? ((e = (0, u.jsx)(`p`, {
            children: (0, u.jsx)(t, {
              id: `settings.consumerBilling.futureDiscount.numberedTiers`,
              defaultMessage: `Your {discount}{discountType, select, percentage {%} other {}} off {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}} discount will apply in {numPeriods, plural, one {the next billing period} other {# billing periods}}`,
              description: `Billing status for a discount that starts in a future billing period. discount is a percentage number or localized currency amount, discountType selects percentage or fixed, plan is the personal plan type, and numPeriods is the number of periods until the discount starts. The Pro tier names are Pro 100, Pro 200, and Pro 500. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
              values: {
                plan: c,
                discountType: s.discount_type,
                discount: m,
                numPeriods: d,
              },
            }),
          })),
          (n[10] = s.discount_type),
          (n[11] = m),
          (n[12] = d),
          (n[13] = c),
          (n[14] = e))
        : (e = n[14]),
      e
    );
  }
  if (
    c === `plus` &&
    s.promo_campaign_id === `students-2026-four-month-free` &&
    s.discount_type === `percentage` &&
    s.amount === 100 &&
    s.discount_expires_at != null &&
    Number.isFinite(Date.parse(s.discount_expires_at))
  ) {
    let e;
    n[15] !== s.discount_expires_at || n[16] !== o
      ? ((e = o.formatDate(s.discount_expires_at, {
          year: `numeric`,
          month: `short`,
          day: `numeric`,
        })),
        (n[15] = s.discount_expires_at),
        (n[16] = o),
        (n[17] = e))
      : (e = n[17]);
    let r;
    return (
      n[18] === e
        ? (r = n[19])
        : ((r = (0, u.jsx)(`p`, {
            children: (0, u.jsx)(t, {
              id: `settings.consumerBilling.studentPlanEnd`,
              defaultMessage: `Your free student plan continues until {date}`,
              description: `Billing status during the 2026 four-month free ChatGPT Plus student promotion. date is the actual localized promotion end date, not the next monthly renewal.`,
              values: { date: e },
            }),
          })),
          (n[18] = e),
          (n[19] = r)),
      r
    );
  }
  let _;
  n[20] !== i.entitlement.renews_at || n[21] !== o
    ? ((_ =
        i.entitlement.renews_at == null
          ? null
          : o.formatDate(i.entitlement.renews_at, {
              year: `numeric`,
              month: `short`,
              day: `numeric`,
            })),
      (n[20] = i.entitlement.renews_at),
      (n[21] = o),
      (n[22] = _))
    : (_ = n[22]);
  let v = _,
    y;
  return (
    n[23] !== v || n[24] !== o || n[25] !== a || n[26] !== g
      ? ((y = (0, u.jsx)(`p`, {
          children:
            a == null
              ? (0, u.jsx)(t, {
                  id: `settings.consumerBilling.activeDiscount.numberedTiers`,
                  defaultMessage: `You've got {discount}{discountType, select, percentage {%} other {}} off {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}. Your discounted plan renews on {hasDate, select, true {{date}} other {Not available}}.`,
                  description: `Billing status while a discount remains applicable. discount is a percentage number or localized currency amount, discountType selects percentage or fixed, plan is the personal plan type, and date is the localized renewal date. The Pro tier names are Pro 100, Pro 200, and Pro 500. When hasDate is false, Not available is shown. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
                  values: { ...g, date: v ?? ``, hasDate: String(v != null) },
                })
              : (0, u.jsx)(t, {
                  id: `settings.consumerBilling.discountEndingAtRenewal.numberedTiers`,
                  defaultMessage: `You've got {discount}{discountType, select, percentage {%} other {}} off {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}. Your plan renews (at {price}/{period, select, yearly {year} other {month}}) on {hasDate, select, true {{date}} other {Not available}}.`,
                  description: `Billing status when the current discount ends at renewal. discount is a percentage number or localized currency amount, discountType selects its kind, plan is the personal plan type, price is the verified localized full renewal price, period is annual or monthly, and date is the localized renewal date. The Pro tier names are Pro 100, Pro 200, and Pro 500. hasDate is false for the Not available fallback. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
                  values: {
                    ...g,
                    date: v ?? ``,
                    hasDate: String(v != null),
                    period: a.period,
                    price: o.formatNumber(a.amount, {
                      style: `currency`,
                      currency: a.currency,
                    }),
                  },
                }),
        })),
        (n[23] = v),
        (n[24] = o),
        (n[25] = a),
        (n[26] = g),
        (n[27] = y))
      : (y = n[27]),
    y
  );
}
var l, u;
function d() {
  return (d = e(() => {
    ((l = a()), n(), (u = i()));
  }))();
}
export { s as n, d as r, o as t };
//# sourceMappingURL=status-b81aa4e07c7c.js.map
