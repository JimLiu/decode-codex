import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bg as t,
  GJt as n,
  GS as r,
  HMt as i,
  KJt as a,
  KS as ee,
  ME as te,
  Nin as o,
  Oin as s,
  PE as c,
  QJt as l,
  Rin as u,
  UPt as d,
  US as ne,
  VMt as f,
  WS as re,
  YPt as p,
  YS as m,
  ZJt as ie,
  ZS as ae,
  cdn as h,
  cfn as g,
  dYt as oe,
  eC as se,
  eln as ce,
  f7t as _,
  ldn as v,
  m7t as le,
  qMt as ue,
  sfn as y,
  tC as b,
  uYt as x,
  zg as S,
} from "./app-shared-122c56612a72.js";
import {
  ACt as de,
  CCt as C,
  TCt as w,
  aWt as fe,
  kCt as pe,
  lWt as T,
  uWt as me,
} from "./app-initial-69cd8dbddec5.js";
import { n as he } from "./pricing-889ac3693bce.js";
import { r as E, t as ge } from "./subscription-update-plan-c4639aa28585.js";
import { n as D, t as _e } from "./subscription-update-dialog-7b26b8caeed4.js";
import { n as ve, r as ye } from "./queries-89fe9d2a29ee.js";
import { n as O, t as be } from "./query-error-5f98ec41192d.js";
import { n as xe, r as Se, t as k } from "./events-de7970a1deef.js";
import { n as A, t as Ce } from "./billing-pricing-3e016ebd634c.js";
import { i as j, t as we } from "./queries-8d4ea6590a83.js";
import { n as Te, r as Ee } from "./stripe-client-5b76b0755c70.js";
import { n as De, r as M } from "./billing-state-8665b37187da.js";
async function Oe({
  confirmPaymentIntent: e,
  expectedPaymentIntentId: t,
  isOpen: n,
  cleanupPendingPayment: r,
}) {
  try {
    if (!n()) return { status: `closed`, cleanupFailed: !(await r()) };
    let i = await e();
    for (let t of [100, 250]) {
      if (
        i.error?.code !== `lock_timeout` ||
        !n() ||
        (await new Promise((e) => window.setTimeout(e, t)), !n())
      )
        break;
      i = await e();
    }
    if (!n()) return { status: `closed`, cleanupFailed: !(await r()) };
    if (i.error != null)
      return { status: `payment_method_failed`, cleanupFailed: !(await r()) };
    let a = i.paymentIntent;
    return a.id === t
      ? a.status === `processing`
        ? { status: `pending`, cleanupFailed: !1 }
        : a.status === `succeeded`
          ? { status: `complete`, cleanupFailed: !1 }
          : { status: `payment_method_failed`, cleanupFailed: !(await r()) }
      : { status: `unknown`, cleanupFailed: !(await r()) };
  } catch {
    return { status: `unknown`, cleanupFailed: !(await r()) };
  }
}
function ke(e) {
  let i = (0, Ae.c)(123),
    {
      account: a,
      accountId: s,
      targetPlan: c,
      onBack: d,
      onClose: m,
      onSuccess: ie,
    } = e,
    h = le(n),
    g = u(),
    ce = ue(),
    _ = t(),
    v = (0, P.useRef)(!1),
    y;
  i[0] === h
    ? (y = i[1])
    : ((y = () => {
        v.current ||
          ((v.current = !0),
          Se(h, {
            name: `chatgpt_toggle_plan_management_modal`,
            metadata: { isOpen: !0 },
          }));
      }),
      (i[0] = h),
      (i[1] = y));
  let b = y,
    x;
  i[2] === h
    ? (x = i[3])
    : ((x = (e) => {
        (v.current &&
          ((v.current = !1),
          Se(h, {
            name: `chatgpt_toggle_plan_management_modal`,
            metadata: { isOpen: !1 },
          })),
          e());
      }),
      (i[2] = h),
      (i[3] = x));
  let S = x,
    C = (0, P.useRef)(null),
    w = ge(c),
    [T] = (0, P.useState)(a.account.plan_type),
    E = a.account.plan_type,
    D;
  i[4] !== E || i[5] !== c
    ? ((D = me(E) && fe({ currentPlan: E, targetPlan: c }) === `downgrade`),
      (i[4] = E),
      (i[5] = c),
      (i[6] = D))
    : (D = i[6]);
  let ve = D,
    O,
    k;
  (i[7] === s
    ? ((O = i[8]), (k = i[9]))
    : ((O = () => () => {
        let e = C.current;
        e != null && N(s, e);
      }),
      (k = [s]),
      (i[7] = s),
      (i[8] = O),
      (i[9] = k)),
    (0, P.useEffect)(O, k));
  let A;
  i[10] !== a || i[11] !== s || i[12] !== E || i[13] !== T || i[14] !== ve
    ? ((A =
        a.account.account_id === s &&
        a.account.structure === `personal` &&
        E === T &&
        ve &&
        a.entitlement.has_active_subscription === !0 &&
        De(a) == null),
      (i[10] = a),
      (i[11] = s),
      (i[12] = E),
      (i[13] = T),
      (i[14] = ve),
      (i[15] = A))
    : (A = i[15]);
  let j = A,
    Te = pe({ accountId: s, updatedPlan: w }),
    {
      data: M,
      isError: ke,
      isPending: je,
      isFetching: Me,
      refetch: Ne,
    } = oe({
      ...Te,
      queryKey: [...Te.queryKey, T ?? `unknown`],
      enabled: j,
      staleTime: 0,
      retry: !1,
    }),
    Pe = M?.currency,
    I;
  i[16] !== s || i[17] !== Pe
    ? ((I = [`consumer-billing`, s, `downgrade-pricing`, Pe]),
      (i[16] = s),
      (i[17] = Pe),
      (i[18] = I))
    : (I = i[18]);
  let L;
  i[19] !== M || i[20] !== ce
    ? ((L = async (e) => {
        let { signal: t } = e;
        return M == null
          ? null
          : we.parse(
              await Ce({
                currency: M.currency,
                isPricingEnabled: (e) => f(ce, `3768341700`).get(e, !1),
                signal: t,
              }),
            );
      }),
      (i[19] = M),
      (i[20] = ce),
      (i[21] = L))
    : (L = i[21]);
  let Fe = j && M != null,
    R;
  i[22] !== Fe || i[23] !== I || i[24] !== L
    ? ((R = { queryKey: I, queryFn: L, enabled: Fe, staleTime: 0, retry: !1 }),
      (i[22] = Fe),
      (i[23] = I),
      (i[24] = L),
      (i[25] = R))
    : (R = i[25]);
  let { data: z, isError: Ie, isPending: Le, refetch: Re } = oe(R),
    B;
  i[26] !== s || i[27] !== _ || i[28] !== h || i[29] !== w
    ? ((B = async () => {
        let e = await de({ accountId: s, updatedPlan: w });
        if (e.status == null) return { status: `complete`, cleanupFailed: !1 };
        if (e.status === `pending`)
          return { status: `pending`, cleanupFailed: !1 };
        if (e.status === `setup_required`)
          return { status: `payment_method_failed`, cleanupFailed: !1 };
        if (e.status === `payment_method_failed`) {
          let t = e.pending_update_payment_intent_id;
          if (t == null)
            return { status: `payment_method_failed`, cleanupFailed: !1 };
          let n = {
            paymentIntentId: t,
            invoiceId: e.pending_update_invoice_id ?? void 0,
            cleanup: null,
          };
          return (
            (C.current = n),
            { status: `payment_method_failed`, cleanupFailed: !(await N(s, n)) }
          );
        }
        let t = {
          paymentIntentId: e.payment_intent.id,
          invoiceId: e.pending_update_invoice_id ?? void 0,
          cleanup: null,
        };
        if (((C.current = t), !_()))
          return { status: `closed`, cleanupFailed: !(await N(s, t)) };
        let n;
        try {
          let { stripe: r } = await h.queryClient.fetchQuery(Ee(s));
          n = await Oe({
            confirmPaymentIntent: () =>
              r.confirmCardPayment(e.payment_intent.client_secret),
            expectedPaymentIntentId: e.payment_intent.id,
            isOpen: _,
            cleanupPendingPayment: () => N(s, t),
          });
        } catch {
          n = { status: `unknown`, cleanupFailed: !(await N(s, t)) };
        }
        return (
          (n.status === `complete` || n.status === `pending`) &&
            (C.current = null),
          n
        );
      }),
      (i[26] = s),
      (i[27] = _),
      (i[28] = h),
      (i[29] = w),
      (i[30] = B))
    : (B = i[30]);
  let V;
  i[31] !== s ||
  i[32] !== E ||
  i[33] !== g ||
  i[34] !== _ ||
  i[35] !== S ||
  i[36] !== m ||
  i[37] !== ie ||
  i[38] !== M ||
  i[39] !== h ||
  i[40] !== c
    ? ((V = async (e) => {
        (await ye(h, s),
          _() &&
            E != null &&
            (e.status === `pending`
              ? (h.get(p).info(
                  g.formatMessage({
                    id: `settings.consumerBilling.downgradePending`,
                    defaultMessage: `Your payment is processing. We'll update your subscription once it's confirmed.`,
                    description: `Notification after a retention plan-change request is accepted but still processing; this is not a confirmed subscription change.`,
                  }),
                ),
                S(m))
              : e.status === `complete`
                ? (Se(h, {
                    name: `chatgpt_downgrade_plan_success`,
                    metadata: { fromPlan: E, toPlan: c },
                  }),
                  M?.renewal_date == null
                    ? h.get(p).success(
                        g.formatMessage(
                          {
                            id: `settings.consumerBilling.downgradeSucceededWithoutDate.numberedTiers`,
                            defaultMessage: `Your subscription has been updated. Your subscription will change to {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} other {Pro}} at the end of your current billing period`,
                            description: `Success notification after the server confirms a scheduled retention plan change without an exact renewal date. plan is the target canonical plan type: Go, Plus, Pro 100, or Pro 200. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
                          },
                          { plan: c },
                        ),
                      )
                    : h.get(p).success(
                        g.formatMessage(
                          {
                            id: `settings.consumerBilling.downgradeSucceeded.numberedTiers`,
                            defaultMessage: `Your subscription has been updated. Your subscription will change to {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} other {Pro}} on {date}`,
                            description: `Success notification after the server confirms a scheduled retention plan change. plan is the target canonical plan type: Go, Plus, Pro 100, or Pro 200. date is the localized renewal date from the reviewed preview. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
                          },
                          {
                            plan: c,
                            date: g.formatDate(M.renewal_date, {
                              year: `numeric`,
                              month: `long`,
                              day: `numeric`,
                            }),
                          },
                        ),
                      ),
                  S(ie ?? m))
                : e.status === `payment_method_failed` &&
                  Se(h, {
                    name: `chatgpt_plan_management_modal_handle_update_error`,
                    metadata: { error_type: `payment_method_failed` },
                  })));
      }),
      (i[31] = s),
      (i[32] = E),
      (i[33] = g),
      (i[34] = _),
      (i[35] = S),
      (i[36] = m),
      (i[37] = ie),
      (i[38] = M),
      (i[39] = h),
      (i[40] = c),
      (i[41] = V))
    : (V = i[41]);
  let H;
  i[42] !== s || i[43] !== _ || i[44] !== h
    ? ((H = async (e) => {
        (await ye(h, s), _() && xe(h, e));
      }),
      (i[42] = s),
      (i[43] = _),
      (i[44] = h),
      (i[45] = H))
    : (H = i[45]);
  let ze;
  i[46] !== B || i[47] !== V || i[48] !== H
    ? ((ze = { mutationFn: B, onSuccess: V, onError: H, retry: !1 }),
      (i[46] = B),
      (i[47] = V),
      (i[48] = H),
      (i[49] = ze))
    : (ze = i[49]);
  let { mutate: Be, data: U, status: Ve, isPending: W, isError: He } = l(ze),
    G = z?.currency_config[c]?.month?.amount,
    Ue;
  i[50] !== M?.currency || i[51] !== G || i[52] !== z?.currency_config
    ? ((Ue =
        G != null &&
        Number.isFinite(G) &&
        G >= 0 &&
        z?.currency_config.symbol_code.toUpperCase() ===
          M?.currency.toUpperCase()),
      (i[50] = M?.currency),
      (i[51] = G),
      (i[52] = z?.currency_config),
      (i[53] = Ue))
    : (Ue = i[53]);
  let We = Ue,
    K = ke || Ie || (!je && !Le && !We);
  if (!j || K || M == null || !We) {
    let e;
    if (!j) {
      let t;
      (i[54] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, F.jsx)(`p`, {
            role: `alert`,
            children: (0, F.jsx)(o, {
              id: `settings.consumerBilling.downgradeUnavailable`,
              defaultMessage: `This plan change is no longer available for your subscription`,
              description: `Shown when the personal web-managed account is no longer on the original Plus or Pro plan required for the selected retention plan change.`,
            }),
          })),
          (i[54] = t))
        : (t = i[54]),
        (e = t));
    } else if (K) {
      let t;
      (i[55] !== M || i[56] !== Ne || i[57] !== Re
        ? ((t = (0, F.jsx)(be, {
            onRetry: () => {
              (Ne(), M != null && Re());
            },
          })),
          (i[55] = M),
          (i[56] = Ne),
          (i[57] = Re),
          (i[58] = t))
        : (t = i[58]),
        (e = t));
    } else {
      let t;
      (i[59] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, F.jsx)(`p`, {
            role: `status`,
            children: (0, F.jsx)(o, {
              id: `settings.consumerBilling.downgradeLoading`,
              defaultMessage: `Checking your billing details…`,
              description: `Loading status while a retention plan change retrieves the actual subscription preview and target plan price.`,
            }),
          })),
          (i[59] = t))
        : (t = i[59]),
        (e = t));
    }
    let t;
    i[60] === b
      ? (t = i[61])
      : ((t = { onOpenAutoFocus: b }), (i[60] = b), (i[61] = t));
    let n;
    i[62] !== S || i[63] !== m
      ? ((n = (e) => {
          e || S(m);
        }),
        (i[62] = S),
        (i[63] = m),
        (i[64] = n))
      : (n = i[64]);
    let a;
    i[65] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, F.jsx)(ee, {
          children: (0, F.jsx)(r, {
            title: (0, F.jsx)(se, {
              children: (0, F.jsx)(o, {
                id: `settings.consumerBilling.downgradeTitle`,
                defaultMessage: `Confirm plan changes`,
                description: `Title of the retention subscription plan-change confirmation while billing details are loading or unavailable.`,
              }),
            }),
          }),
        })),
        (i[65] = a))
      : (a = i[65]);
    let s;
    i[66] === e
      ? (s = i[67])
      : ((s = (0, F.jsx)(ee, { children: e })), (i[66] = e), (i[67] = s));
    let c;
    i[68] !== S || i[69] !== d || i[70] !== m
      ? ((c = () => S(d ?? m)),
        (i[68] = S),
        (i[69] = d),
        (i[70] = m),
        (i[71] = c))
      : (c = i[71]);
    let l;
    i[72] === d
      ? (l = i[73])
      : ((l =
          d == null
            ? (0, F.jsx)(o, {
                id: `planDowngradeModal.cancel`,
                defaultMessage: `Cancel`,
                description: `Plan downgrade modal cancel button`,
              })
            : (0, F.jsx)(o, {
                id: `settings.consumerBilling.downgradeBack`,
                defaultMessage: `Back`,
                description: `Returns from the plan-change confirmation to the cancellation retention offer without changing the subscription.`,
              })),
        (i[72] = d),
        (i[73] = l));
    let u;
    i[74] !== c || i[75] !== l
      ? ((u = (0, F.jsx)(ee, {
          children: (0, F.jsx)(re, {
            children: (0, F.jsx)(te, {
              color: `secondary`,
              type: `button`,
              onClick: c,
              children: l,
            }),
          }),
        })),
        (i[74] = c),
        (i[75] = l),
        (i[76] = u))
      : (u = i[76]);
    let f;
    i[77] !== s || i[78] !== u
      ? ((f = (0, F.jsxs)(ne, { children: [a, s, u] })),
        (i[77] = s),
        (i[78] = u),
        (i[79] = f))
      : (f = i[79]);
    let p;
    return (
      i[80] !== t || i[81] !== n || i[82] !== f
        ? ((p = (0, F.jsx)(ae, {
            open: !0,
            contentProps: t,
            onOpenChange: n,
            children: f,
          })),
          (i[80] = t),
          (i[81] = n),
          (i[82] = f),
          (i[83] = p))
        : (p = i[83]),
      p
    );
  }
  let Ge = Ve !== `idle` || Me || K,
    q;
  i[84] !== He || i[85] !== U
    ? ((q =
        He || (U != null && U.status !== `complete` && U.status !== `pending`)
          ? (0, F.jsx)(`p`, {
              role: `alert`,
              children: (0, F.jsx)(o, {
                id: `settings.consumerBilling.downgradePaymentError`,
                defaultMessage: `{kind, select, cleanup_failed {We couldn't confirm that the pending payment update was cleared. Review your subscription in Billing before trying again.} payment_method_failed {Your payment method couldn't complete this plan change. Review your payment method in Billing before trying again.} other {We couldn't confirm this plan change. It may still be processing. Review your subscription in Billing before trying again.}}`,
                description: `Explains an unresolved retention plan change without claiming success or permitting another submission. kind identifies correlated cleanup failure, a payment-method rejection, or an unknown confirmation/request outcome.`,
                values: {
                  kind: U?.cleanupFailed
                    ? `cleanup_failed`
                    : (U?.status ?? `unknown`),
                },
              }),
            })
          : void 0),
      (i[84] = He),
      (i[85] = U),
      (i[86] = q))
    : (q = i[86]);
  let Ke = G ?? null,
    qe = z?.currency_config.symbol_code ?? M.currency,
    Je = z?.currency_config.minor_unit_exponent ?? null,
    J;
  i[87] !== g || i[88] !== Ke || i[89] !== qe || i[90] !== Je
    ? ((J = he({
        amount: Ke,
        currencyCode: qe,
        minorUnitExponent: Je,
        intl: g,
      })),
      (i[87] = g),
      (i[88] = Ke),
      (i[89] = qe),
      (i[90] = Je),
      (i[91] = J))
    : (J = i[91]);
  let Y;
  i[92] !== E || i[93] !== M || i[94] !== w
    ? ((Y = {
        kind: `scheduled_downgrade`,
        updatedPlan: w,
        currentPlan: E,
        preview: M,
      }),
      (i[92] = E),
      (i[93] = M),
      (i[94] = w),
      (i[95] = Y))
    : (Y = i[95]);
  let X;
  i[96] !== S || i[97] !== d
    ? ((X = d == null ? void 0 : () => S(d)),
      (i[96] = S),
      (i[97] = d),
      (i[98] = X))
    : (X = i[98]);
  let Z;
  i[99] !== S || i[100] !== m
    ? ((Z = () => S(m)), (i[99] = S), (i[100] = m), (i[101] = Z))
    : (Z = i[101]);
  let Q;
  i[102] !== K ||
  i[103] !== j ||
  i[104] !== Me ||
  i[105] !== Ve ||
  i[106] !== Be
    ? ((Q = () => {
        j && Ve === `idle` && !Me && !K && Be();
      }),
      (i[102] = K),
      (i[103] = j),
      (i[104] = Me),
      (i[105] = Ve),
      (i[106] = Be),
      (i[107] = Q))
    : (Q = i[107]);
  let $;
  i[108] !== W || i[109] !== S || i[110] !== m
    ? (($ = (e) => {
        !e && !W && S(m);
      }),
      (i[108] = W),
      (i[109] = S),
      (i[110] = m),
      (i[111] = $))
    : ($ = i[111]);
  let Ye;
  return (
    i[112] !== W ||
    i[113] !== b ||
    i[114] !== Ge ||
    i[115] !== q ||
    i[116] !== J ||
    i[117] !== Y ||
    i[118] !== X ||
    i[119] !== Z ||
    i[120] !== Q ||
    i[121] !== $
      ? ((Ye = (0, F.jsx)(_e, {
          disableConfirm: Ge,
          error: q,
          isUpdating: W,
          pricingInfo: null,
          scheduledPrice: J,
          subscriptionUpdate: Y,
          onBack: X,
          onCancel: Z,
          onConfirm: Q,
          onOpenChange: $,
          onShown: b,
        })),
        (i[112] = W),
        (i[113] = b),
        (i[114] = Ge),
        (i[115] = q),
        (i[116] = J),
        (i[117] = Y),
        (i[118] = X),
        (i[119] = Z),
        (i[120] = Q),
        (i[121] = $),
        (i[122] = Ye))
      : (Ye = i[122]),
    Ye
  );
}
function N(e, t) {
  return (
    (t.cleanup ??= C({
      accountId: e,
      expectedPaymentIntentId: t.paymentIntentId,
      pendingUpdateInvoiceId: t.invoiceId,
    }).then(
      () => !0,
      () => (
        v.warning(
          `Consumer Billing pending subscription update cleanup failed`,
        ),
        !1
      ),
    )),
    t.cleanup
  );
}
var Ae, P, F;
function je() {
  return (je = e(() => {
    ((Ae = y()),
      ie(),
      x(),
      _(),
      (P = g()),
      s(),
      c(),
      b(),
      m(),
      d(),
      T(),
      D(),
      E(),
      w(),
      a(),
      i(),
      h(),
      S(),
      A(),
      M(),
      ve(),
      O(),
      Te(),
      k(),
      j(),
      (F = ce()));
  }))();
}
export { je as n, ke as t };
//# sourceMappingURL=downgrade-dialog-c1edab119fc6.js.map
