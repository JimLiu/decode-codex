import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Ey as n,
  Fy as r,
  GJt as ee,
  GS as te,
  KJt as i,
  KS as a,
  ME as ne,
  Nin as o,
  Ny as re,
  Oin as s,
  PE as c,
  QJt as ie,
  Rin as ae,
  Ty as oe,
  UPt as l,
  US as se,
  WS as ce,
  YPt as le,
  YS as u,
  ZJt as d,
  ZS as ue,
  ajt as de,
  cfn as f,
  cjt as fe,
  dYt as pe,
  eC as me,
  eln as p,
  f7t as m,
  m7t as he,
  sfn as h,
  tC as g,
  uYt as _,
} from "./app-shared-122c56612a72.js";
import {
  Q7 as ge,
  XFt as v,
  YFt as _e,
  t9 as y,
} from "./app-initial-69cd8dbddec5.js";
import { n as b, r as ve } from "./queries-89fe9d2a29ee.js";
import {
  a as ye,
  c as be,
  n as xe,
  o as x,
  r as Se,
  t as Ce,
} from "./cadence-events-790b745960c9.js";
function S(e) {
  let n = (0, we.c)(96),
    { accountId: r, state: i, entryPoint: s, onClose: c } = e,
    l = he(ee),
    u = ae(),
    d = s === `manage_billing_schedule`,
    [f, fe] = (0, Te.useState)(i.effectiveNextCadence),
    p = `yearly`;
  d && (p = f === i.effectiveNextCadence ? null : f);
  let {
      data: m,
      error: h,
      isFetching: g,
      refetch: _,
    } = pe({
      queryKey: [`consumer-billing`, r, `cadence-preview`, p],
      queryFn: (e) => {
        let { signal: t } = e;
        return de.safeGet(`/subscriptions/update/preview`, {
          parameters: {
            query: {
              account_id: r,
              updated_price_interval: p === `yearly` ? `year` : `month`,
            },
          },
          signal: t,
        });
      },
      enabled: p != null && p !== i.effectiveNextCadence,
      staleTime: 0,
      retry: !1,
    }),
    v;
  n[0] === r
    ? (v = n[1])
    : ((v = async (e) => ({
        target: e,
        result: await de.safePost(`/subscriptions/update`, {
          requestBody: {
            account_id: r,
            updated_price_interval: e === `yearly` ? `year` : `month`,
          },
        }),
      })),
      (n[0] = r),
      (n[1] = v));
  let {
      mutate: y,
      data: b,
      isPending: x,
      error: Ce,
      reset: S,
    } = ie({
      mutationFn: v,
      onSuccess: async (e) => {
        let { target: t, result: n } = e;
        if (n.status != null) {
          await ve(l, r);
          return;
        }
        (xe(l, {
          accountId: r,
          state: i,
          entryPoint: s,
          action: `succeeded`,
          fromCadence: i.effectiveNextCadence,
          toCadence: t,
        }),
          await ve(l, r),
          l.get(le).success(
            u.formatMessage(
              {
                id: `settings.consumerBilling.cadenceUpdateSucceeded`,
                defaultMessage: `{kind, select, change_to_annual {Your billing will change to annual on {date}} change_to_monthly {Your billing will change to monthly on {date}} annual_will_continue {Annual billing will continue on {date}} other {Monthly billing will continue on {date}}}`,
                description: `Success notification after the server confirms a personal Plus billing-frequency change. kind distinguishes a new annual/monthly schedule from removing a pending change; date is the localized next renewal date.`,
              },
              { kind: ye(i, t), date: O },
            ),
          ),
          c());
      },
      retry: !1,
    }),
    w;
  n[2] === m ? (w = n[3]) : ((w = be(m)), (n[2] = m), (n[3] = w));
  let Ee = w,
    T = b?.result.status != null,
    E = p != null && m != null && !Ee,
    D = Ce ?? h,
    De = D != null && p != null ? Se(D, p) : null,
    Oe =
      Ee && m?.renewal_date != null ? new Date(m.renewal_date) : i.renewalDate,
    O = u.formatDate(Oe, { year: `numeric`, month: `long`, day: `numeric` }),
    k = p ?? i.effectiveNextCadence,
    A = k === `yearly` ? i.annualPrice : i.monthlyPrice,
    j;
  n[4] !== k || n[5] !== u || n[6] !== i.billingCurrency || n[7] !== A.amount
    ? ((j = u.formatNumber(
        k === `yearly` ? Math.round(A.amount * 12) : A.amount,
        { style: `currency`, currency: i.billingCurrency },
      )),
      (n[4] = k),
      (n[5] = u),
      (n[6] = i.billingCurrency),
      (n[7] = A.amount),
      (n[8] = j))
    : (j = n[8]);
  let M = j,
    N =
      p != null &&
      p !== i.effectiveNextCadence &&
      Ee &&
      h == null &&
      !g &&
      !x &&
      !T,
    P;
  n[9] !== k || n[10] !== i
    ? ((P = ye(i, k)), (n[9] = k), (n[10] = i), (n[11] = P))
    : (P = n[11]);
  let ke = P,
    F;
  if (p == null && i.requiresReactivation) {
    let e;
    (n[12] === O
      ? (e = n[13])
      : ((e = (0, C.jsx)(o, {
          id: `settings.consumerBilling.cadencePendingCancellation`,
          defaultMessage: `Your plan will be canceled on {date}`,
          description: `Current status in the Plus billing schedule selector when renewal is disabled and the subscriber has not selected a change.`,
          values: { date: O },
        })),
        (n[12] = O),
        (n[13] = e)),
      (F = e));
  } else if (p == null) {
    let e;
    (n[14] !== M || n[15] !== k || n[16] !== O || n[17] !== A.tax
      ? ((e = (0, C.jsx)(o, {
          id: `settings.consumerBilling.cadenceCurrentRenewal`,
          defaultMessage: `Your {period, select, yearly {annual} other {monthly}} plan will renew on {date} for {amount}/{period, select, yearly {year} other {month}} {tax, select, inclusive {including tax} other {+ tax}}`,
          description: `Current scheduled renewal in the Plus billing schedule dialog. period is the effective next cadence, date is the actual next renewal date, amount is the localized renewal price, and tax is its tax treatment.`,
          values: { period: k, date: O, amount: M, tax: A.tax },
        })),
        (n[14] = M),
        (n[15] = k),
        (n[16] = O),
        (n[17] = A.tax),
        (n[18] = e))
      : (e = n[18]),
      (F = e));
  } else {
    let e;
    (n[19] !== M ||
    n[20] !== k ||
    n[21] !== O ||
    n[22] !== ke ||
    n[23] !== A.tax
      ? ((e = (0, C.jsx)(o, {
          id: `settings.consumerBilling.cadenceChangeSummary`,
          defaultMessage: `{kind, select, annual_will_continue {Annual billing will continue} monthly_will_continue {Monthly billing will continue} change_to_annual {Your plan will switch to annual} other {Your plan will switch to monthly}} on {date} for {amount}/{period, select, yearly {year} other {month}} {tax, select, inclusive {including tax} other {+ tax}}`,
          description: `Review of the selected Plus billing change before confirmation. kind distinguishes a new cadence from removing an existing schedule; date is the preview's renewal date, amount is the verified display price, period is the new cadence, and tax reflects the price's tax treatment.`,
          values: { kind: ke, date: O, amount: M, period: k, tax: A.tax },
        })),
        (n[19] = M),
        (n[20] = k),
        (n[21] = O),
        (n[22] = ke),
        (n[23] = A.tax),
        (n[24] = e))
      : (e = n[24]),
      (F = e));
  }
  let Ae = !x,
    I;
  n[25] !== x || n[26] !== c
    ? ((I = (e) => {
        !e && !x && c();
      }),
      (n[25] = x),
      (n[26] = c),
      (n[27] = I))
    : (I = n[27]);
  let L;
  n[28] !== N || n[29] !== c || n[30] !== p || n[31] !== y
    ? ((L = (e) => {
        (e.preventDefault(), p == null ? c() : N && y(p));
      }),
      (n[28] = N),
      (n[29] = c),
      (n[30] = p),
      (n[31] = y),
      (n[32] = L))
    : (L = n[32]);
  let je = String(d),
    R;
  n[33] === je
    ? (R = n[34])
    : ((R = (0, C.jsx)(me, {
        children: (0, C.jsx)(o, {
          id: `settings.consumerBilling.cadenceDialogTitle`,
          defaultMessage: `{manage, select, true {Manage billing schedule} other {Confirm billing change}}`,
          description: `Title of the personal Plus billing-frequency dialog. manage selects the Monthly/Annual selector; otherwise this is confirmation of the annual savings offer.`,
          values: { manage: je },
        }),
      })),
      (n[33] = je),
      (n[34] = R));
  let z;
  n[35] !== O || n[36] !== d
    ? ((z = d
        ? (0, C.jsx)(t, {
            children: (0, C.jsx)(o, {
              id: `settings.consumerBilling.cadenceDialogDescription`,
              defaultMessage: `Review or update your billing schedule. Any change will take effect at your next renewal on {date}.`,
              description: `Explains when changes in the Plus Monthly/Annual billing selector take effect. date is the actual localized next renewal date.`,
              values: { date: O },
            }),
          })
        : null),
      (n[35] = O),
      (n[36] = d),
      (n[37] = z))
    : (z = n[37]);
  let B;
  n[38] !== R || n[39] !== z
    ? ((B = (0, C.jsx)(a, {
        children: (0, C.jsx)(te, { title: R, subtitle: z }),
      })),
      (n[38] = R),
      (n[39] = z),
      (n[40] = B))
    : (B = n[40]);
  let V;
  n[41] !== r ||
  n[42] !== s ||
  n[43] !== u ||
  n[44] !== d ||
  n[45] !== T ||
  n[46] !== x ||
  n[47] !== S ||
  n[48] !== l ||
  n[49] !== f ||
  n[50] !== i
    ? ((V = (0, C.jsx)(a, {
        children: d
          ? (0, C.jsx)(C.Fragment, {
              children: [`monthly`, `yearly`].map((e) => {
                let t = e === `monthly` ? i.monthlyPrice : i.annualPrice;
                return (0, C.jsx)(
                  ge,
                  {
                    ariaCurrent: f === e ? `true` : void 0,
                    isSelected: f === e,
                    isDisabled: x || T,
                    onSelect: () => {
                      e !== f &&
                        (xe(l, {
                          accountId: r,
                          state: i,
                          entryPoint: s,
                          action: `selected`,
                          fromCadence: f,
                          toCadence: e,
                        }),
                        fe(e),
                        S());
                    },
                    title: (0, C.jsx)(o, {
                      id: `settings.consumerBilling.cadenceOption`,
                      defaultMessage: `{period, select, yearly {Annual} other {Monthly}}`,
                      description: `An option for personal Plus payment frequency in the billing schedule dialog.`,
                      values: { period: e },
                    }),
                    titleAdornment:
                      e === `yearly` && i.annualSavingsPercentage > 0
                        ? (0, C.jsx)(_e, {
                            variant: `promotion`,
                            children: (0, C.jsx)(o, {
                              id: `settings.consumerBilling.annualSavingsPercent`,
                              defaultMessage: `Save {percentage}%`,
                              description: `Savings badge on the annual Plus billing option. percentage is the whole-number savings versus twelve monthly payments.`,
                              values: { percentage: i.annualSavingsPercentage },
                            }),
                          })
                        : null,
                    rightText: (0, C.jsx)(o, {
                      id: `settings.consumerBilling.cadenceOptionPrice`,
                      defaultMessage: `{price}/{period, select, yearly {year} other {month}} {tax, select, inclusive {including tax} other {+ tax}}`,
                      description: `Price of a Plus billing-frequency option. price is localized annual total or monthly price, period selects the interval, and tax reflects the real price's tax treatment.`,
                      values: {
                        price: u.formatNumber(
                          e === `yearly` ? Math.round(t.amount * 12) : t.amount,
                          { style: `currency`, currency: i.billingCurrency },
                        ),
                        period: e,
                        tax: t.tax,
                      },
                    }),
                  },
                  e,
                );
              }),
            })
          : (0, C.jsx)(oe, {
              children: (0, C.jsx)(re, {
                label: (0, C.jsx)(o, {
                  id: `settings.consumerBilling.annualConfirmationPlan`,
                  defaultMessage: `ChatGPT Plus · Annual`,
                  description: `Plan title in the confirmation of annual Plus billing.`,
                }),
                description: (0, C.jsx)(o, {
                  id: `settings.consumerBilling.annualConfirmationCadence`,
                  defaultMessage: `billed annually`,
                  description: `Explains that the effective monthly price in the annual Plus confirmation is charged once per year.`,
                }),
                control: (0, C.jsx)(o, {
                  id: `settings.consumerBilling.annualConfirmationMonthlyPrice`,
                  defaultMessage: `{price}/month`,
                  description: `Effective monthly amount of annual Plus billing, not a monthly charge. price is the actual localized annual monthly-equivalent amount.`,
                  values: {
                    price: u.formatNumber(i.annualPrice.amount, {
                      style: `currency`,
                      currency: i.billingCurrency,
                    }),
                  },
                }),
              }),
            }),
      })),
      (n[41] = r),
      (n[42] = s),
      (n[43] = u),
      (n[44] = d),
      (n[45] = T),
      (n[46] = x),
      (n[47] = S),
      (n[48] = l),
      (n[49] = f),
      (n[50] = i),
      (n[51] = V))
    : (V = n[51]);
  let H;
  n[52] === F
    ? (H = n[53])
    : ((H = (0, C.jsx)(`p`, { children: F })), (n[52] = F), (n[53] = H));
  let U;
  n[54] !== O || n[55] !== i.requiresReactivation || n[56] !== p
    ? ((U =
        i.requiresReactivation && p != null
          ? (0, C.jsx)(`p`, {
              children: (0, C.jsx)(o, {
                id: `settings.consumerBilling.cadenceReactivationDisclosure`,
                defaultMessage: `Confirming this change will reactivate your subscription. Your plan will renew on {date}.`,
                description: `Required disclosure before a billing-frequency change also restores renewal for a canceled Plus subscription. date is the server-preview renewal date.`,
                values: { date: O },
              }),
            })
          : null),
      (n[54] = O),
      (n[55] = i.requiresReactivation),
      (n[56] = p),
      (n[57] = U))
    : (U = n[57]);
  let W;
  n[58] !== H || n[59] !== U
    ? ((W = (0, C.jsxs)(a, { children: [H, U] })),
      (n[58] = H),
      (n[59] = U),
      (n[60] = W))
    : (W = n[60]);
  let G;
  n[61] === g
    ? (G = n[62])
    : ((G = g
        ? (0, C.jsx)(a, {
            children: (0, C.jsx)(`p`, {
              role: `status`,
              children: (0, C.jsx)(o, {
                id: `settings.consumerBilling.cadencePreviewLoading`,
                defaultMessage: `Checking your billing details…`,
                description: `Loading status while the server verifies a selected Plus billing-frequency change.`,
              }),
            }),
          })
        : null),
      (n[61] = g),
      (n[62] = G));
  let K;
  n[63] !== D ||
  n[64] !== De ||
  n[65] !== E ||
  n[66] !== T ||
  n[67] !== h ||
  n[68] !== _ ||
  n[69] !== b?.result
    ? ((K =
        D != null || E || T
          ? (0, C.jsxs)(a, {
              children: [
                (0, C.jsx)(`p`, {
                  role: `alert`,
                  children: (0, C.jsx)(o, {
                    id: `settings.consumerBilling.cadenceError`,
                    defaultMessage: `{kind, select, stale_state {Your billing schedule changed. Review the latest details and try again.} conflicting_plan_change {Your billing cadence can’t be changed while another plan change is scheduled} missing_price_configuration {This billing option isn’t available for your subscription} eligibility_changed {Annual billing is no longer available for your account} update_processing {Another billing update is still processing. Try again shortly.} other {Something went wrong. Try again.}}`,
                    description: `Error in the personal Plus billing schedule dialog. kind maps the server rejection to stale billing details, a conflicting plan change, missing price, lost eligibility, a processing update, or a generic failure. The selection remains intact.`,
                    values: {
                      kind:
                        b?.result.status === `pending`
                          ? `update_processing`
                          : (De ?? `unknown`),
                    },
                  }),
                }),
                h != null || E
                  ? (0, C.jsx)(ne, {
                      color: `secondary`,
                      size: `toolbar`,
                      type: `button`,
                      onClick: () => {
                        _();
                      },
                      children: (0, C.jsx)(o, {
                        id: `settings.consumerBilling.cadencePreviewRetry`,
                        defaultMessage: `Retry`,
                        description: `Retries the read-only preview of the selected billing-frequency change.`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (n[63] = D),
      (n[64] = De),
      (n[65] = E),
      (n[66] = T),
      (n[67] = h),
      (n[68] = _),
      (n[69] = b?.result),
      (n[70] = K))
    : (K = n[70]);
  let q;
  n[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, C.jsx)(o, {
        id: `settings.consumerBilling.cadenceCancel`,
        defaultMessage: `Cancel`,
        description: `Closes the Plus billing-frequency dialog without changing the subscription.`,
      })),
      (n[71] = q))
    : (q = n[71]);
  let J;
  n[72] !== x || n[73] !== c
    ? ((J = (0, C.jsx)(ne, {
        color: `secondary`,
        type: `button`,
        disabled: x,
        onClick: c,
        children: q,
      })),
      (n[72] = x),
      (n[73] = c),
      (n[74] = J))
    : (J = n[74]);
  let Me = x || (p != null && !N),
    Ne = String(p != null),
    Y;
  n[75] === Ne
    ? (Y = n[76])
    : ((Y = (0, C.jsx)(o, {
        id: `settings.consumerBilling.cadenceConfirm`,
        defaultMessage: `{hasChange, select, true {Confirm} other {Done}}`,
        description: `Primary action in the Plus billing schedule dialog. Confirm applies a server-reviewed selected change; Done closes when nothing changed.`,
        values: { hasChange: Ne },
      })),
      (n[75] = Ne),
      (n[76] = Y));
  let X;
  n[77] !== x || n[78] !== Me || n[79] !== Y
    ? ((X = (0, C.jsx)(ne, {
        color: `primary`,
        type: `submit`,
        disabled: Me,
        loading: x,
        children: Y,
      })),
      (n[77] = x),
      (n[78] = Me),
      (n[79] = Y),
      (n[80] = X))
    : (X = n[80]);
  let Z;
  n[81] !== J || n[82] !== X
    ? ((Z = (0, C.jsx)(a, { children: (0, C.jsxs)(ce, { children: [J, X] }) })),
      (n[81] = J),
      (n[82] = X),
      (n[83] = Z))
    : (Z = n[83]);
  let Q;
  n[84] !== B ||
  n[85] !== V ||
  n[86] !== W ||
  n[87] !== G ||
  n[88] !== K ||
  n[89] !== Z ||
  n[90] !== L
    ? ((Q = (0, C.jsxs)(se, {
        as: `form`,
        onSubmit: L,
        children: [B, V, W, G, K, Z],
      })),
      (n[84] = B),
      (n[85] = V),
      (n[86] = W),
      (n[87] = G),
      (n[88] = K),
      (n[89] = Z),
      (n[90] = L),
      (n[91] = Q))
    : (Q = n[91]);
  let $;
  return (
    n[92] !== Q || n[93] !== Ae || n[94] !== I
      ? (($ = (0, C.jsx)(ue, {
          open: !0,
          showDialogClose: Ae,
          onOpenChange: I,
          children: Q,
        })),
        (n[92] = Q),
        (n[93] = Ae),
        (n[94] = I),
        (n[95] = $))
      : ($ = n[95]),
    $
  );
}
var we, Te, C;
function w() {
  return (w = e(() => {
    ((we = h()),
      d(),
      _(),
      m(),
      (Te = f()),
      s(),
      v(),
      c(),
      g(),
      u(),
      y(),
      l(),
      i(),
      r(),
      n(),
      fe(),
      b(),
      x(),
      Ce(),
      (C = p()));
  }))();
}
w();
export { S as BillingCadenceDialog };
//# sourceMappingURL=cadence-dialog-a93cf176c2a2.js.map
