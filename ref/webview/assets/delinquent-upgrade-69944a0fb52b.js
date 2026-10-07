import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bvt as n,
  Din as r,
  GDt as i,
  GJt as a,
  GS as o,
  Gvt as s,
  JDt as c,
  KJt as l,
  KS as u,
  ME as d,
  Nin as f,
  Oin as p,
  PE as m,
  Qpt as h,
  Rin as ee,
  S0t as te,
  UDt as ne,
  UPt as g,
  US as re,
  WS as ie,
  YPt as ae,
  YS as _,
  ZRt as v,
  ZS as oe,
  cfn as y,
  dYt as se,
  eC as ce,
  eln as b,
  f7t as x,
  iMt as le,
  ikt as ue,
  jjt as de,
  kjt as fe,
  lkt as pe,
  m7t as me,
  mkt as he,
  sfn as ge,
  tC as _e,
  uYt as S,
  vYt as ve,
} from "./app-shared-122c56612a72.js";
import {
  APt as ye,
  GPt as C,
  OCt as be,
  TCt as xe,
  _Pt as w,
  aPt as T,
  ePt as E,
  iPt as Se,
  kCt as Ce,
  nZt as D,
  oPt as we,
  tZt as Te,
} from "./app-initial-69cd8dbddec5.js";
import { i as Ee, n as De } from "./queries-b1b92c41449e.js";
import { n as Oe, r as ke } from "./subscription-update-plan-c4639aa28585.js";
import { n as Ae, t as je } from "./subscription-update-dialog-7b26b8caeed4.js";
import { r as O } from "./payment-method-display-ffff0d3ecb4f.js";
import { n as Me } from "./payment-methods-cafa99dd62be.js";
import { n as Ne } from "./queries-89fe9d2a29ee.js";
import { i as k } from "./queries-8d4ea6590a83.js";
import { n as Pe, r as Fe } from "./stripe-client-5b76b0755c70.js";
import { r as Ie } from "./billing-state-8665b37187da.js";
import { n as A, t as Le } from "./add-method-d8d938fc44f8.js";
import { d as Re, p as ze } from "./policy-1fcace2828ea.js";
import { n as j, t as Be } from "./edit-method-d73386fef052.js";
import {
  a as Ve,
  n as He,
  t as Ue,
} from "./stripe-payment-confirmation-ff492adf70b6.js";
import {
  n as We,
  r as Ge,
  t as Ke,
} from "./confirm-subscription-upgrade-79e97dc7fa67.js";
import {
  n as qe,
  t as Je,
} from "./delinquent-upgrade-preparation-d2f1bf668d6e.js";
import { n as Ye, t as Xe } from "./selector-77af68b7ebad.js";
function Ze(e, t) {
  let { recovery: n, ...r } = t;
  return Ke(e, {
    ...r,
    accountId: n.accountId,
    userId: n.userId,
    updatedPlan: n.updatedPlan,
    mandateRecovery: n.mandateRecovery,
    isPaymentMethodRecoveryEnabled: !0,
  });
}
function Qe() {
  return (Qe = e(() => {
    We();
  }))();
}
function $e(e) {
  let r = (0, at.c)(241),
    { recovery: i, signal: s, onClose: l, onSuccess: p } = e,
    m = me(a),
    h = ee(),
    {
      accountId: g,
      userId: _,
      updatedPlan: v,
      initialPlan: y,
      pricingInfo: b,
    } = i,
    [x, de] = (0, M.useState)(i.invoice),
    [he, ge] = (0, M.useState)(i.billingPeriod ?? null),
    _e;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = { kind: `payment` }), (r[0] = _e))
    : (_e = r[0]);
  let [S, ve] = (0, M.useState)(_e),
    [C, xe] = (0, M.useState)(!1),
    E = (0, M.useRef)(!1),
    D = (0, M.useRef)(!1),
    [Ee, ke] = (0, M.useState)(null),
    [Ae, Ne] = (0, M.useState)(null),
    [k, Pe] = (0, M.useState)(
      i.invoice.payment_method_failure_reason != null &&
        ot.has(i.invoice.payment_method_failure_reason)
        ? (i.invoice.failed_payment_method_id ?? null)
        : null,
    ),
    [Ie, A] = (0, M.useState)(null),
    ze = (0, M.useRef)(null),
    [j, We] = (0, M.useState)(null),
    [Ge, Ke] = (0, M.useState)(i.invoice.payment_method_failure_reason),
    qe;
  r[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = new Set()), (r[1] = qe))
    : (qe = r[1]);
  let Ye = (0, M.useRef)(qe),
    Qe = (0, M.useRef)(!1),
    $e = (0, M.useRef)(!1),
    lt = (0, M.useRef)(null),
    ut = (0, M.useRef)(null),
    dt;
  r[2] === g ? (dt = r[3]) : ((dt = Me(g)), (r[2] = g), (r[3] = dt));
  let { data: F, isFetching: I, isError: L, refetch: R } = se(dt),
    ft;
  r[4] === g ? (ft = r[5]) : ((ft = Fe(g)), (r[4] = g), (r[5] = ft));
  let { data: z, isError: pt, refetch: mt } = se(ft),
    ht;
  r[6] !== g || r[7] !== v
    ? ((ht = [`consumer-billing`, g, `delinquent-upgrade-preview`, v]),
      (r[6] = g),
      (r[7] = v),
      (r[8] = ht))
    : (ht = r[8]);
  let gt;
  r[9] !== g || r[10] !== s || r[11] !== v
    ? ((gt = () =>
        n.safeGet(`/subscriptions/update/delinquent_upgrade/preview`, {
          parameters: { query: { account_id: g, updated_plan: v } },
          signal: s,
        })),
      (r[9] = g),
      (r[10] = s),
      (r[11] = v),
      (r[12] = gt))
    : (gt = r[12]);
  let _t = S.kind === `payment`,
    vt;
  r[13] !== ht || r[14] !== gt || r[15] !== _t
    ? ((vt = {
        queryKey: ht,
        queryFn: gt,
        staleTime: 0,
        retry: !1,
        enabled: _t,
      }),
      (r[13] = ht),
      (r[14] = gt),
      (r[15] = _t),
      (r[16] = vt))
    : (vt = r[16]);
  let { isFetching: yt, error: B, refetch: bt } = se(vt),
    V = Ee ?? F?.default_payment_method_id,
    H,
    xt;
  r[17] !== V || r[18] !== k || r[19] !== F?.payment_methods
    ? ((H = F?.payment_methods.find((e) => e.id === V)),
      (xt = H?.type === `card` && H.card != null && !O(H) && H.id !== k),
      (r[17] = V),
      (r[18] = k),
      (r[19] = F?.payment_methods),
      (r[20] = H),
      (r[21] = xt))
    : ((H = r[20]), (xt = r[21]));
  let U = xt,
    St;
  r[22] !== g || r[23] !== m || r[24] !== s || r[25] !== _
    ? ((St = () =>
        !D.current && !s.aborted && m.get(ue) === g && m.get(pe) === _),
      (r[22] = g),
      (r[23] = m),
      (r[24] = s),
      (r[25] = _),
      (r[26] = St))
    : (St = r[26]);
  let W = St,
    Ct;
  r[27] !== W ||
  r[28] !== y ||
  r[29] !== i.attemptId ||
  r[30] !== i.billingPeriod ||
  r[31] !== i.startedAtMs ||
  r[32] !== m ||
  r[33] !== v
    ? ((Ct = (e, n, r, a) => {
        if (!W()) return;
        let o = ye.CHATGPT_WEB_SUBSCRIPTION_BILLING_INTERVAL_UNSPECIFIED;
        (i.billingPeriod === `yearly`
          ? (o = ye.CHATGPT_WEB_SUBSCRIPTION_BILLING_INTERVAL_YEAR)
          : i.billingPeriod === `monthly` &&
            (o = ye.CHATGPT_WEB_SUBSCRIPTION_BILLING_INTERVAL_MONTH),
          t(m, Se, {
            attemptId: i.attemptId,
            checkpoint: e,
            initialPlan: ct[y],
            targetPlan: ct[Oe(v)],
            billingInterval: o,
            selectedCardSource: a,
            failureReason: n,
            usableCardCount: r == null ? void 0 : le(r, `round`),
            elapsedSinceAttemptStartedMs: Math.max(
              0,
              Date.now() - i.startedAtMs,
            ),
          }));
      }),
      (r[27] = W),
      (r[28] = y),
      (r[29] = i.attemptId),
      (r[30] = i.billingPeriod),
      (r[31] = i.startedAtMs),
      (r[32] = m),
      (r[33] = v),
      (r[34] = Ct))
    : (Ct = r[34]);
  let G = Ct,
    wt;
  r[35] === V
    ? (wt = r[36])
    : ((wt = () =>
        V != null && Ye.current.has(V)
          ? we.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_SELECTED_CARD_SOURCE_NEWLY_ADDED_CARD
          : we.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_SELECTED_CARD_SOURCE_SAVED_CARD),
      (r[35] = V),
      (r[36] = wt));
  let K = wt,
    Tt;
  r[37] !== G || r[38] !== k || r[39] !== F || r[40] !== L || r[41] !== I
    ? ((Tt = () => {
        if (I || (F == null && !L)) return;
        let e = F?.payment_methods.filter(
            (e) => e.type === `card` && !O(e) && e.id !== k,
          ).length,
          t = L ? `failed` : `loaded:${e}`;
        lt.current !== t &&
          ((lt.current = t),
          L
            ? G(
                T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_PAYMENT_METHODS_LOAD_FAILED,
                w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_REQUEST_FAILED,
              )
            : G(
                T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_PAYMENT_METHODS_LOADED,
                void 0,
                e,
              ));
      }),
      (r[37] = G),
      (r[38] = k),
      (r[39] = F),
      (r[40] = L),
      (r[41] = I),
      (r[42] = Tt))
    : (Tt = r[42]);
  let Et = (0, M.useEffectEvent)(Tt),
    Dt;
  r[43] === Et
    ? (Dt = r[44])
    : ((Dt = () => {
        Et();
      }),
      (r[43] = Et),
      (r[44] = Dt));
  let Ot;
  (r[45] !== k || r[46] !== F || r[47] !== L || r[48] !== I
    ? ((Ot = [F, I, L, k]),
      (r[45] = k),
      (r[46] = F),
      (r[47] = L),
      (r[48] = I),
      (r[49] = Ot))
    : (Ot = r[49]),
    (0, M.useEffect)(Dt, Ot));
  let kt;
  r[50] !== G || r[51] !== l
    ? ((kt = () => {
        E.current ||
          (G(T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_CLOSED),
          (D.current = !0),
          l());
      }),
      (r[50] = G),
      (r[51] = l),
      (r[52] = kt))
    : (kt = r[52]);
  let q = kt,
    At;
  r[53] !== G || r[54] !== V || r[55] !== S.kind || r[56] !== K
    ? ((At = (e) => {
        (G(
          S.kind === `payment`
            ? T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ARREARS_FAILED
            : T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_UPGRADE_FAILED,
          st[e],
          void 0,
          S.kind === `payment` ? K() : void 0,
        ),
          Ne(e),
          Ke(e),
          ot.has(e) && Pe(V ?? null));
      }),
      (r[53] = G),
      (r[54] = V),
      (r[55] = S.kind),
      (r[56] = K),
      (r[57] = At))
    : (At = r[57]);
  let J = At,
    jt;
  r[58] !== g ||
  r[59] !== W ||
  r[60] !== G ||
  r[61] !== p ||
  r[62] !== m ||
  r[63] !== s ||
  r[64] !== _
    ? ((jt = async () => {
        ve({
          kind: `reconcile`,
          operation: `upgrade`,
          unknown: !1,
          submittedPayment: !1,
        });
        try {
          if ((await c(`accounts-check`), !W())) return;
          let e = await ne(m, s, !0);
          if (!W()) return;
          let t = e.accounts?.find((e) => e.id === g);
          if (t?.structure !== `personal` || t.account_user_id !== `${_}__${g}`)
            return;
          (m.queryClient.setQueryData([`accounts`, `check`], e),
            G(
              T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_UPGRADE_SUCCEEDED,
            ),
            (D.current = !0),
            p());
        } catch {
          W() && A(`unknown`);
        }
      }),
      (r[58] = g),
      (r[59] = W),
      (r[60] = G),
      (r[61] = p),
      (r[62] = m),
      (r[63] = s),
      (r[64] = _),
      (r[65] = jt))
    : (jt = r[65]);
  let Y = jt,
    Mt;
  r[66] !== g ||
  r[67] !== W ||
  r[68] !== G ||
  r[69] !== Y ||
  r[70] !== h ||
  r[71] !== l ||
  r[72] !== b ||
  r[73] !== i.billingPeriod ||
  r[74] !== m ||
  r[75] !== K ||
  r[76] !== s ||
  r[77] !== v ||
  r[78] !== _
    ? ((Mt = async (e, t, n, r) => {
        let a = n !== void 0 && n;
        (ve({
          kind: `reconcile`,
          operation: e,
          unknown: t,
          submittedPayment: a,
        }),
          e === `payment` &&
            t &&
            a &&
            r != null &&
            G(
              T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ARREARS_OUTCOME_UNKNOWN,
              r,
              void 0,
              K(),
            ),
          G(
            T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ACCOUNT_REFRESH_STARTED,
          ));
        let o = Date.now() + 1e4;
        for (; W() && Date.now() <= o; ) {
          let n,
            r,
            c = new Promise((e) => {
              ((r = () => e(null)),
                s.addEventListener(`abort`, r, { once: !0 }),
                (n = window.setTimeout(
                  () => e(null),
                  Math.max(0, o - Date.now()),
                )));
            }),
            u = await Promise.race([
              Promise.all([
                m.queryClient.fetchQuery(be(g)).catch(it),
                m.queryClient.fetchQuery(De(g)).catch(rt),
              ]),
              c,
            ]);
          if (
            (n != null && window.clearTimeout(n),
            r != null && s.removeEventListener(`abort`, r),
            !W())
          )
            return;
          if (u == null) break;
          let [d, f] = u,
            p = f?.accounts[g],
            ee =
              p?.account.structure === `personal` &&
              p.account.account_id === g &&
              p.account.account_user_id?.split(`__`)[0] === _;
          if (
            d?.is_delinquent === !1 &&
            ee &&
            (e === `upgrade`
              ? d.billing_period === `monthly`
              : i.billingPeriod == null || d.billing_period === i.billingPeriod)
          ) {
            let n = Oe(v);
            if (e === `upgrade` && d.plan_type === n) {
              (ut.current !== `upgrade` &&
                ((ut.current = `upgrade`),
                G(
                  T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ACCOUNT_REFRESH_SUCCEEDED,
                )),
                await Y());
              return;
            }
            if (e === `payment` && p.entitlement.is_delinquent === !1) {
              (ge(d.billing_period ?? i.billingPeriod ?? null),
                ut.current !== `payment` &&
                  ((ut.current = `payment`),
                  t &&
                    a &&
                    G(
                      T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ARREARS_SUCCEEDED,
                    ),
                  G(
                    T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ACCOUNT_REFRESH_SUCCEEDED,
                  ),
                  m.get(ae).success(h.formatMessage(P.arrearsPaid))));
              try {
                let e = await m.queryClient.fetchQuery({
                  ...Ce({ accountId: g, updatedPlan: v }),
                  staleTime: 0,
                });
                if (!W()) return;
                if (e.currency.toUpperCase() !== b.currencyCode.toUpperCase()) {
                  A(`changed`);
                  return;
                }
                ve({ kind: `review`, preview: e });
                return;
              } catch (e) {
                let t = e;
                if (!W()) return;
                let n = Je(t);
                if (n === `plan_not_available`) {
                  (m.get(ae).warning(h.formatMessage(P.plan_unavailable)),
                    (D.current = !0),
                    l());
                  return;
                }
                if (n !== `delinquent_subscription`) {
                  A(`unknown`);
                  return;
                }
              }
            }
          }
          await new Promise(nt);
        }
        G(
          T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ACCOUNT_REFRESH_TIMED_OUT,
        );
      }),
      (r[66] = g),
      (r[67] = W),
      (r[68] = G),
      (r[69] = Y),
      (r[70] = h),
      (r[71] = l),
      (r[72] = b),
      (r[73] = i.billingPeriod),
      (r[74] = m),
      (r[75] = K),
      (r[76] = s),
      (r[77] = v),
      (r[78] = _),
      (r[79] = Mt))
    : (Mt = r[79]);
  let X = Mt,
    Nt;
  r[80] !== g ||
  r[81] !== W ||
  r[82] !== he ||
  r[83] !== G ||
  r[84] !== z ||
  r[85] !== V ||
  r[86] !== k ||
  r[87] !== Y ||
  r[88] !== y ||
  r[89] !== h ||
  r[90] !== x ||
  r[91] !== l ||
  r[92] !== S.kind ||
  r[93] !== X ||
  r[94] !== J ||
  r[95] !== i ||
  r[96] !== R ||
  r[97] !== m ||
  r[98] !== K ||
  r[99] !== s ||
  r[100] !== U
    ? ((Nt = async () => {
        if (E.current || !W() || S.kind === `reconcile` || !U || z == null)
          return;
        ((E.current = !0), xe(!0), Ne(null), A(null));
        let e = !1;
        return (async () => {
          try {
            let t = await R(),
              r = t.data?.payment_methods.find((e) => e.id === V);
            if (!W()) return;
            if (t.isError || r?.type !== `card` || r.card == null || O(r)) {
              J(`payment_method_unavailable`);
              return;
            }
            if (S.kind === `payment`) {
              let t = await n.safePost(
                `/subscriptions/complete_payment/invoice_details`,
                {
                  requestBody: { account_id: g },
                  signal: s,
                  additionalHeaders: { [te]: g },
                },
              );
              if (!W()) return;
              if (
                !t.available ||
                t.delinquent_upgrade_recovery_supported !== !0 ||
                !t.payment_retry_safe
              ) {
                await X(`payment`, !0);
                return;
              }
              if (
                (de(t),
                t.amount_due !== x.amount_due || t.currency !== x.currency)
              )
                return;
              ((e = !0),
                G(
                  T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ARREARS_SUBMITTED,
                  void 0,
                  void 0,
                  K(),
                ));
              let i = await n.safePost(`/subscriptions/complete_payment`, {
                requestBody: {
                  account_id: g,
                  payment_method_id: r.id,
                  context: `delinquent_upgrade`,
                },
                signal: s,
                additionalHeaders: { [te]: g },
              });
              if (!W()) return;
              if (i.status === `requires_action`) {
                G(
                  T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ARREARS_THREE_D_SECURE_REQUIRED,
                  void 0,
                  void 0,
                  K(),
                );
                let e = i.payment_intent,
                  t = await Ue({
                    confirmPaymentIntent: () =>
                      z.stripe.confirmCardPayment(e.client_secret),
                    shouldRetry: W,
                  });
                if (!W()) return;
                if (t.error) {
                  let e = Ve(t.error);
                  e === `other`
                    ? await X(
                        `payment`,
                        !0,
                        !0,
                        w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_REQUEST_FAILED,
                      )
                    : J(e);
                  return;
                }
                if (t.paymentIntent?.status === `processing`) {
                  (m.get(ae).success(h.formatMessage(P.pending)),
                    await X(`payment`, !0, !0));
                  return;
                }
                let a = t.paymentIntent == null ? null : He(t.paymentIntent);
                if (a != null) {
                  J(a);
                  return;
                }
                if (t.paymentIntent?.status !== `succeeded`) {
                  await X(
                    `payment`,
                    !0,
                    !0,
                    w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_REQUEST_FAILED,
                  );
                  return;
                }
                if (
                  ((i = await n.safePost(`/subscriptions/complete_payment`, {
                    requestBody: {
                      account_id: g,
                      payment_method_id: r.id,
                      context: `delinquent_upgrade`,
                    },
                    signal: s,
                    additionalHeaders: { [te]: g },
                  })),
                  !W())
                )
                  return;
              }
              if (i.status === `payment_method_failed`) {
                J(i.payment_method_failure_reason ?? `other`);
                return;
              }
              if (i.status === `requires_action`) {
                J(`authentication_failed`);
                return;
              }
              if (i.status === `setup_required`) {
                (G(
                  T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ARREARS_FAILED,
                  w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_INVALID_RESPONSE,
                  void 0,
                  K(),
                ),
                  A(`unknown`));
                return;
              }
              (i.status ??
                G(
                  T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ARREARS_SUCCEEDED,
                  void 0,
                  void 0,
                  K(),
                ),
                i.status === `pending` &&
                  m.get(ae).success(h.formatMessage(P.pending)),
                await X(`payment`, i.status === `pending`, !0));
            } else {
              let e = await m.queryClient.fetchQuery(be(g));
              if (!W()) return;
              if (
                e == null ||
                e.plan_type !== y ||
                (he != null && e.billing_period !== he)
              ) {
                await X(`upgrade`, !0);
                return;
              }
              let t = await Ze(m, {
                recovery: i,
                signal: s,
                stripe: z.stripe,
                paymentMethodId: r.id,
                willRenew: e.will_renew,
                isActive: W,
                isPendingUpdateError: tt,
                onSubmit: () =>
                  G(
                    T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_UPGRADE_SUBMITTED,
                  ),
                revalidatePaymentMethod: async () => {
                  let e = await R(),
                    t = e.data?.payment_methods.find((e) => e.id === r.id);
                  return (
                    W() &&
                    !e.isError &&
                    t?.type === `card` &&
                    t.card != null &&
                    !O(t) &&
                    t.id !== k
                  );
                },
              });
              if (!W()) return;
              if (t.status === `unknown`) {
                await X(`upgrade`, !0);
                return;
              }
              if (t.status === `request_failed`)
                return await Promise.reject(t.error);
              if (t.status === `payment_method_failed`) {
                J(t.reason);
                return;
              }
              if (t.status === `setup_required`) {
                J(`other`);
                return;
              }
              if (t.status === `closed`) return;
              if (t.status === `pending`) {
                (G(
                  T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_UPGRADE_PENDING,
                ),
                  m.get(ae).success(h.formatMessage(P.pending)),
                  (D.current = !0),
                  l(),
                  await c(`accounts-check`));
                return;
              }
              await Y();
            }
          } catch (t) {
            let n = t;
            if (!W()) return;
            let r = Je(n);
            if (
              r === `plan_not_available` ||
              r === `unavailable` ||
              (n instanceof fe &&
                n.status >= 400 &&
                n.status < 500 &&
                n.status !== 408 &&
                r !== `subscription_update_pending`)
            ) {
              if (!W()) return;
              G(
                S.kind === `payment`
                  ? T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_ARREARS_FAILED
                  : T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_UPGRADE_FAILED,
                w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_REQUEST_FAILED,
                void 0,
                S.kind === `payment` ? K() : void 0,
              );
              let e = P.changed;
              (r === `plan_not_available` && S.kind === `review`
                ? (e = P.plan_unavailable)
                : r === `unavailable` && (e = P.unavailable),
                m.get(ae).warning(h.formatMessage(e)),
                (D.current = !0),
                l());
            } else
              e
                ? await X(
                    S.kind === `payment` ? `payment` : `upgrade`,
                    !0,
                    S.kind === `payment`,
                    w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_REQUEST_FAILED,
                  )
                : S.kind === `review`
                  ? J(`other`)
                  : A(`unknown`);
          }
        })().finally(() => {
          ((E.current = !1), W() && xe(!1));
        });
      }),
      (r[80] = g),
      (r[81] = W),
      (r[82] = he),
      (r[83] = G),
      (r[84] = z),
      (r[85] = V),
      (r[86] = k),
      (r[87] = Y),
      (r[88] = y),
      (r[89] = h),
      (r[90] = x),
      (r[91] = l),
      (r[92] = S.kind),
      (r[93] = X),
      (r[94] = J),
      (r[95] = i),
      (r[96] = R),
      (r[97] = m),
      (r[98] = K),
      (r[99] = s),
      (r[100] = U),
      (r[101] = Nt))
    : (Nt = r[101]);
  let Pt = Nt,
    Ft;
  r[102] !== g ||
  r[103] !== W ||
  r[104] !== Y ||
  r[105] !== S.kind ||
  r[106] !== S.operation ||
  r[107] !== S.submittedPayment ||
  r[108] !== S.unknown ||
  r[109] !== X ||
  r[110] !== s
    ? ((Ft = async (e) => {
        let t = e !== void 0 && e;
        if (!E.current && W() && S.kind === `reconcile`)
          return (
            (E.current = !0),
            xe(!0),
            A(null),
            (async () => {
              try {
                if (t && S.operation === `payment` && S.unknown) {
                  let e = await n.safePost(
                    `/subscriptions/complete_payment/invoice_details`,
                    {
                      requestBody: { account_id: g },
                      signal: s,
                      additionalHeaders: { [te]: g },
                    },
                  );
                  W() &&
                    e.available &&
                    e.delinquent_upgrade_recovery_supported === !0 &&
                    e.payment_retry_safe &&
                    (de(e), ve({ kind: `payment` }));
                } else
                  S.operation === `upgrade` && !S.unknown
                    ? await Y()
                    : await X(S.operation, S.unknown, S.submittedPayment);
              } catch {
                W() && A(`unknown`);
              }
            })().finally(() => {
              ((E.current = !1), W() && xe(!1));
            })
          );
      }),
      (r[102] = g),
      (r[103] = W),
      (r[104] = Y),
      (r[105] = S.kind),
      (r[106] = S.operation),
      (r[107] = S.submittedPayment),
      (r[108] = S.unknown),
      (r[109] = X),
      (r[110] = s),
      (r[111] = Ft))
    : (Ft = r[111]);
  let It = Ft,
    Z = null;
  if (Ae != null) {
    let e;
    r[112] === Ae ? (e = r[113]) : ((e = Re(Ae)), (r[112] = Ae), (r[113] = e));
    let t;
    (r[114] === e
      ? (t = r[115])
      : ((t = (0, N.jsx)(f, { ...e })), (r[114] = e), (r[115] = t)),
      (Z = t));
  } else if (Ie != null) {
    let e = P[Ie],
      t;
    (r[116] === e
      ? (t = r[117])
      : ((t = (0, N.jsx)(f, { ...e })), (r[116] = e), (r[117] = t)),
      (Z = t));
  }
  let Lt;
  r[118] === F?.payment_methods
    ? (Lt = r[119])
    : ((Lt = F?.payment_methods.filter(et)),
      (r[118] = F?.payment_methods),
      (r[119] = Lt));
  let Rt = C || I,
    zt;
  r[120] === k
    ? (zt = r[121])
    : ((zt = (e) => O(e) || e.id === k), (r[120] = k), (r[121] = zt));
  let Bt, Vt;
  r[122] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Bt = (e) => {
        (ke(e), Ne(null));
      }),
      (Vt = (0, N.jsx)(f, { ...P.selectCard })),
      (r[122] = Bt),
      (r[123] = Vt))
    : ((Bt = r[122]), (Vt = r[123]));
  let Ht;
  r[124] !== H || r[125] !== Lt || r[126] !== Rt || r[127] !== zt
    ? ((Ht = (0, N.jsx)(Xe, {
        ref: ze,
        methods: Lt,
        selected: H,
        disabled: Rt,
        isMethodDisabled: zt,
        onSelect: Bt,
        placeholder: Vt,
      })),
      (r[124] = H),
      (r[125] = Lt),
      (r[126] = Rt),
      (r[127] = zt),
      (r[128] = Ht))
    : (Ht = r[128]);
  let Ut, Wt;
  r[129] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ut = () => We(`add`)),
      (Wt = (0, N.jsx)(f, { ...P.add })),
      (r[129] = Ut),
      (r[130] = Wt))
    : ((Ut = r[129]), (Wt = r[130]));
  let Gt;
  r[131] === C
    ? (Gt = r[132])
    : ((Gt = (0, N.jsx)(d, {
        color: `ghost`,
        disabled: C,
        onClick: Ut,
        children: Wt,
      })),
      (r[131] = C),
      (r[132] = Gt));
  let Kt;
  r[133] !== C || r[134] !== H
    ? ((Kt =
        H == null
          ? null
          : (0, N.jsx)(d, {
              color: `ghost`,
              disabled: C,
              onClick: () => We(H),
              children: (0, N.jsx)(f, { ...P.edit }),
            })),
      (r[133] = C),
      (r[134] = H),
      (r[135] = Kt))
    : (Kt = r[135]);
  let qt;
  r[136] !== C ||
  r[137] !== pt ||
  r[138] !== L ||
  r[139] !== B ||
  r[140] !== mt ||
  r[141] !== R ||
  r[142] !== bt
    ? ((qt =
        L || pt || B != null
          ? (0, N.jsx)(d, {
              color: `secondary`,
              disabled: C,
              onClick: () => {
                Promise.all([R(), mt(), bt()]);
              },
              children: (0, N.jsx)(f, { ...P.refresh }),
            })
          : null),
      (r[136] = C),
      (r[137] = pt),
      (r[138] = L),
      (r[139] = B),
      (r[140] = mt),
      (r[141] = R),
      (r[142] = bt),
      (r[143] = qt))
    : (qt = r[143]);
  let Jt;
  r[144] !== Ht || r[145] !== Gt || r[146] !== Kt || r[147] !== qt
    ? ((Jt = (0, N.jsxs)(N.Fragment, { children: [Ht, Gt, Kt, qt] })),
      (r[144] = Ht),
      (r[145] = Gt),
      (r[146] = Kt),
      (r[147] = qt),
      (r[148] = Jt))
    : (Jt = r[148]);
  let Q = Jt;
  if (j != null) {
    let e;
    return (
      r[149] !== g ||
      r[150] !== W ||
      r[151] !== j ||
      r[152] !== Ge ||
      r[153] !== R
        ? ((e =
            j === `add`
              ? (0, N.jsx)(Le, {
                  accountId: g,
                  onCloseAutoFocus: () => ze.current?.focus(),
                  onClose: () => We(null),
                  onSuccess: (e) => {
                    let { canonical_payment_method_id: t } = e;
                    R().then((e) => {
                      if (!W() || e.isError) return;
                      let n = e.data?.payment_methods.find(
                        (e) => e.type === `card` && e.id === t,
                      );
                      n != null && (ke(n.id), Ye.current.add(n.id), Ne(null));
                    });
                  },
                })
              : (0, N.jsx)(Be, {
                  accountId: g,
                  methodId: j.id,
                  onCloseAutoFocus: () => ze.current?.focus(),
                  onClose: () => {
                    let e = j;
                    (We(null),
                      R().then((t) => {
                        if (!W() || t.isError) return;
                        let n = t.data?.payment_methods.find(
                          (t) => t.id === e.id,
                        );
                        Ge === `expired_card` &&
                          n?.card != null &&
                          !O(n) &&
                          (n.card.exp_month !== e.card?.exp_month ||
                            n.card.exp_year !== e.card?.exp_year) &&
                          (Pe(null), Ne(null));
                      }));
                  },
                })),
          (r[149] = g),
          (r[150] = W),
          (r[151] = j),
          (r[152] = Ge),
          (r[153] = R),
          (r[154] = e))
        : (e = r[154]),
      e
    );
  }
  if (S.kind === `review` && b.minorUnitExponent != null) {
    let e;
    r[155] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(f, {
          id: `chatgpt.delinquent_upgrade.confirmation.button.upgrade`,
          defaultMessage: `Upgrade`,
          description: `Primary button confirming a plan upgrade after the overdue current subscription payment succeeds. The upgrade is a separate action from paying the past-due balance.`,
        })),
        (r[155] = e))
      : (e = r[155]);
    let t = H?.card?.brand,
      n = H?.card?.last4,
      a;
    r[156] !== t || r[157] !== n
      ? ((a = { card_brand: t, card_last4: n }),
        (r[156] = t),
        (r[157] = n),
        (r[158] = a))
      : (a = r[158]);
    let o;
    r[159] !== S.preview ||
    r[160] !== b.minorUnitExponent ||
    r[161] !== i.initialPlan ||
    r[162] !== a ||
    r[163] !== v
      ? ((o = {
          kind: `saved_card_upgrade`,
          currentPlan: i.initialPlan,
          preview: S.preview,
          updatedPlan: v,
          minorUnitExponent: b.minorUnitExponent,
          paymentMethod: a,
        }),
        (r[159] = S.preview),
        (r[160] = b.minorUnitExponent),
        (r[161] = i.initialPlan),
        (r[162] = a),
        (r[163] = v),
        (r[164] = o))
      : (o = r[164]);
    let s = !U || I || z == null || pt,
      c;
    r[165] === Z
      ? (c = r[166])
      : ((c =
          Z == null ? null : (0, N.jsx)(Te, { type: `warning`, content: Z })),
        (r[165] = Z),
        (r[166] = c));
    let l;
    r[167] !== Q || r[168] !== c
      ? ((l = (0, N.jsxs)(N.Fragment, { children: [c, Q] })),
        (r[167] = Q),
        (r[168] = c),
        (r[169] = l))
      : (l = r[169]);
    let u;
    r[170] === G
      ? (u = r[171])
      : ((u = () => {
          $e.current ||
            (($e.current = !0),
            G(
              T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_UPGRADE_CONFIRMATION_SHOWN,
            ));
        }),
        (r[170] = G),
        (r[171] = u));
    let d;
    r[172] === q
      ? (d = r[173])
      : ((d = (e) => {
          e || q();
        }),
        (r[172] = q),
        (r[173] = d));
    let p;
    r[174] === Pt
      ? (p = r[175])
      : ((p = () => {
          Pt();
        }),
        (r[174] = Pt),
        (r[175] = p));
    let m;
    return (
      r[176] !== C ||
      r[177] !== q ||
      r[178] !== b ||
      r[179] !== o ||
      r[180] !== s ||
      r[181] !== l ||
      r[182] !== u ||
      r[183] !== d ||
      r[184] !== p
        ? ((m = (0, N.jsx)(je, {
            confirmButtonLabel: e,
            subscriptionUpdate: o,
            pricingInfo: b,
            isUpdating: C,
            disableConfirm: s,
            error: l,
            onShown: u,
            onCancel: q,
            onOpenChange: d,
            onConfirm: p,
          })),
          (r[176] = C),
          (r[177] = q),
          (r[178] = b),
          (r[179] = o),
          (r[180] = s),
          (r[181] = l),
          (r[182] = u),
          (r[183] = d),
          (r[184] = p),
          (r[185] = m))
        : (m = r[185]),
      m
    );
  }
  let Yt;
  r[186] === v ? (Yt = r[187]) : ((Yt = Oe(v)), (r[186] = v), (r[187] = Yt));
  let Xt;
  r[188] !== y || r[189] !== Yt
    ? ((Xt = (0, N.jsx)(f, {
        ...P.description,
        values: { planType: y, targetPlanType: Yt },
      })),
      (r[188] = y),
      (r[189] = Yt),
      (r[190] = Xt))
    : (Xt = r[190]);
  let Zt = Xt;
  if (S.kind === `reconcile`) {
    let e;
    (r[191] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(f, { ...P.checking })), (r[191] = e))
      : (e = r[191]),
      (Zt = e));
  } else if (Je(B) === `plan_not_available`) {
    let e;
    (r[192] === y
      ? (e = r[193])
      : ((e = (0, N.jsx)(f, {
          ...P.planUnavailableBefore,
          values: { planType: y },
        })),
        (r[192] = y),
        (r[193] = e)),
      (Zt = e));
  }
  let Qt;
  r[194] === G
    ? (Qt = r[195])
    : ((Qt = {
        onOpenAutoFocus: () => {
          Qe.current ||
            ((Qe.current = !0),
            G(
              T.CHATGPT_WEB_DELINQUENT_UPGRADE_RECOVERY_CHECKPOINT_TYPE_MODAL_SHOWN,
            ));
        },
      }),
      (r[194] = G),
      (r[195] = Qt));
  let $t = !C,
    en;
  r[196] === q
    ? (en = r[197])
    : ((en = (e) => {
        e || q();
      }),
      (r[196] = q),
      (r[197] = en));
  let tn;
  r[198] === Pt
    ? (tn = r[199])
    : ((tn = (e) => {
        (e.preventDefault(), Pt());
      }),
      (r[198] = Pt),
      (r[199] = tn));
  let nn;
  r[200] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((nn = (0, N.jsx)(o, {
        title: (0, N.jsx)(ce, { children: (0, N.jsx)(f, { ...P.title }) }),
      })),
      (r[200] = nn))
    : (nn = r[200]);
  let rn;
  r[201] === Zt
    ? (rn = r[202])
    : ((rn = (0, N.jsx)(u, { children: Zt })), (r[201] = Zt), (r[202] = rn));
  let an;
  r[203] === Z
    ? (an = r[204])
    : ((an =
        Z == null
          ? null
          : (0, N.jsx)(u, {
              children: (0, N.jsx)(Te, { type: `warning`, content: Z }),
            })),
      (r[203] = Z),
      (r[204] = an));
  let on;
  r[205] !== Q || r[206] !== S.kind
    ? ((on = S.kind === `payment` ? (0, N.jsx)(u, { children: Q }) : null),
      (r[205] = Q),
      (r[206] = S.kind),
      (r[207] = on))
    : (on = r[207]);
  let sn;
  r[208] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((sn = (0, N.jsx)(f, { ...P.close })), (r[208] = sn))
    : (sn = r[208]);
  let cn;
  r[209] !== C || r[210] !== q
    ? ((cn = (0, N.jsx)(d, {
        color: `ghost`,
        disabled: C,
        onClick: q,
        children: sn,
      })),
      (r[209] = C),
      (r[210] = q),
      (r[211] = cn))
    : (cn = r[211]);
  let ln;
  r[212] !== C ||
  r[213] !== z ||
  r[214] !== h ||
  r[215] !== x ||
  r[216] !== L ||
  r[217] !== I ||
  r[218] !== S.kind ||
  r[219] !== S.operation ||
  r[220] !== S.unknown ||
  r[221] !== B ||
  r[222] !== yt ||
  r[223] !== b ||
  r[224] !== It ||
  r[225] !== U
    ? ((ln =
        S.kind === `reconcile`
          ? (0, N.jsxs)(N.Fragment, {
              children: [
                S.operation === `payment` && S.unknown
                  ? (0, N.jsx)(d, {
                      disabled: C,
                      color: `secondary`,
                      onClick: () => {
                        It(!0);
                      },
                      children: (0, N.jsx)(f, { ...P.returnToPayment }),
                    })
                  : null,
                (0, N.jsx)(d, {
                  color: `primary`,
                  disabled: C,
                  loading: C,
                  onClick: () => {
                    It();
                  },
                  children: (0, N.jsx)(f, { ...P.refresh }),
                }),
              ],
            })
          : (0, N.jsx)(d, {
              color: `primary`,
              type: `submit`,
              loading: C,
              disabled:
                C ||
                !U ||
                I ||
                L ||
                z == null ||
                yt ||
                b.minorUnitExponent == null ||
                (B != null && Je(B) !== `plan_not_available`) ||
                x.currency.toUpperCase() !== b.currencyCode.toUpperCase(),
              children:
                b.minorUnitExponent == null
                  ? (0, N.jsx)(f, { ...P.loading })
                  : (0, N.jsx)(f, {
                      ...P.pay,
                      values: {
                        amount: h.formatNumber(
                          x.amount_due / 10 ** b.minorUnitExponent,
                          { style: `currency`, currency: x.currency },
                        ),
                      },
                    }),
            })),
      (r[212] = C),
      (r[213] = z),
      (r[214] = h),
      (r[215] = x),
      (r[216] = L),
      (r[217] = I),
      (r[218] = S.kind),
      (r[219] = S.operation),
      (r[220] = S.unknown),
      (r[221] = B),
      (r[222] = yt),
      (r[223] = b),
      (r[224] = It),
      (r[225] = U),
      (r[226] = ln))
    : (ln = r[226]);
  let un;
  r[227] !== cn || r[228] !== ln
    ? ((un = (0, N.jsx)(u, {
        children: (0, N.jsxs)(ie, { children: [cn, ln] }),
      })),
      (r[227] = cn),
      (r[228] = ln),
      (r[229] = un))
    : (un = r[229]);
  let $;
  r[230] !== tn ||
  r[231] !== rn ||
  r[232] !== an ||
  r[233] !== on ||
  r[234] !== un
    ? (($ = (0, N.jsxs)(re, {
        size: `viewport`,
        as: `form`,
        onSubmit: tn,
        children: [nn, rn, an, on, un],
      })),
      (r[230] = tn),
      (r[231] = rn),
      (r[232] = an),
      (r[233] = on),
      (r[234] = un),
      (r[235] = $))
    : ($ = r[235]);
  let dn;
  return (
    r[236] !== Qt || r[237] !== $t || r[238] !== en || r[239] !== $
      ? ((dn = (0, N.jsx)(oe, {
          open: !0,
          contentProps: Qt,
          showDialogClose: $t,
          onOpenChange: en,
          children: $,
        })),
        (r[236] = Qt),
        (r[237] = $t),
        (r[238] = en),
        (r[239] = $),
        (r[240] = dn))
      : (dn = r[240]),
    dn
  );
}
function et(e) {
  return e.type === `card`;
}
function tt(e) {
  return Je(e) === `subscription_update_pending`;
}
function nt(e) {
  return window.setTimeout(e, 1500);
}
function rt() {
  return null;
}
function it() {
  return null;
}
var at, M, N, ot, P, st, ct;
function lt() {
  return (lt = e(() => {
    ((at = ge()),
      Ge(),
      h(),
      C(),
      S(),
      x(),
      ve(),
      (M = y()),
      p(),
      i(),
      he(),
      s(),
      D(),
      m(),
      _e(),
      _(),
      g(),
      Ee(),
      Ae(),
      ke(),
      xe(),
      v(),
      l(),
      de(),
      Ie(),
      A(),
      j(),
      ze(),
      Ye(),
      Ne(),
      Pe(),
      Qe(),
      qe(),
      k(),
      (N = b()),
      (ot = new Set([
        `expired_card`,
        `incorrect_number`,
        `incorrect_cvc`,
        `invalid_cvc`,
        `payment_method_unavailable`,
      ])),
      (P = r({
        title: {
          id: `chatgpt.delinquent_upgrade.recovery.modal.title.payment`,
          defaultMessage: `Complete payment`,
          description: `Title of the modal where a subscriber pays an overdue subscription balance before a separate plan upgrade. The current and target plans appear in the description. No placeholders.`,
        },
        description: {
          id: `chatgpt.delinquent_upgrade.recovery.modal.description.numberedTiers`,
          defaultMessage: `Your {planType, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}} payment is overdue. Pay your current subscription before upgrading to {targetPlanType, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}`,
          description: `Explains the existing overdue plan and separate selected upgrade. planType and targetPlanType are the canonical current and target plans; the Pro tier names are Pro 100, Pro 200, and Pro 500. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
        },
        pay: {
          id: `chatgpt.delinquent_upgrade.recovery.button.pay_now`,
          defaultMessage: `Pay {amount}`,
          description: `Pays only the displayed overdue subscription amount before separate upgrade confirmation`,
        },
        checking: {
          id: `checkout.delinquentUpgrade.checking`,
          defaultMessage: `Checking your subscription. Your plan will update once payment is confirmed`,
          description: `Reconciliation state that prevents retrying a payment or upgrade with an unknown outcome`,
        },
        changed: {
          id: `chatgpt.delinquent_upgrade.recovery.toast.subscription_changed`,
          defaultMessage: `Your subscription details changed. Try the upgrade again.`,
          description: `The server rejected the recovery because the subscription changed`,
        },
        unavailable: {
          id: `chatgpt.delinquent_upgrade.recovery.toast.temporarily_unavailable`,
          defaultMessage: `Payment recovery is temporarily unavailable. Try again later.`,
          description: `The server disabled arrears recovery before accepting payment`,
        },
        unknown: {
          id: `chatgpt.delinquent_upgrade.recovery.toast.payment_failed`,
          defaultMessage: `We couldn’t confirm the past-due payment. Try again.`,
          description: `A recoverable error with no definite card failure`,
        },
        plan_unavailable: {
          id: `chatgpt.delinquent_upgrade.recovery.plan_unavailable.after_payment`,
          defaultMessage: `Your overdue balance is paid. Your plan hasn't changed. The selected plan isn't available right now, and you weren't charged for an upgrade.`,
          description: `Shown only after arrears are confirmed paid and the server rejects the separate upgrade plan`,
        },
        planUnavailableBefore: {
          id: `chatgpt.delinquent_upgrade.recovery.plan_unavailable.before_payment.numberedTiers`,
          defaultMessage: `You can pay your overdue {planType, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}} balance. The selected plan isn't available right now, so this payment won't upgrade your subscription`,
          description: `The target plan is unavailable, but the subscriber may still pay the overdue current plan. planType is the canonical current plan; the Pro tier names are Pro 100, Pro 200, and Pro 500. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
        },
        arrearsPaid: {
          id: `chatgpt.delinquent_upgrade.recovery.toast.payment_succeeded`,
          defaultMessage: `Past-due balance paid`,
          description: `Confirms only the overdue payment before a separate upgrade confirmation`,
        },
        loading: {
          id: `chatgpt.delinquent_upgrade.recovery.loading.description`,
          defaultMessage: `Loading your past-due balance and cards…`,
          description: `Loading before payment details and currency precision are ready`,
        },
        pending: {
          id: `planManagement.subscriptionUpdatePending`,
          defaultMessage: `Your payment is processing. We'll update your subscription once it's confirmed`,
          description: `A subscription upgrade is accepted for asynchronous payment processing`,
        },
        selectCard: {
          id: `checkout.delinquentUpgrade.selectCard`,
          defaultMessage: `Select a card`,
          description: `Select a saved card to pay the overdue subscription`,
        },
        add: {
          id: `chatgpt.delinquent_upgrade.recovery.payment_method.button.add`,
          defaultMessage: `Add new`,
          description: `Opens the existing billing card form`,
        },
        edit: {
          id: `settings.consumerBilling.editCard`,
          defaultMessage: `Edit`,
          description: `Edits the selected saved card`,
        },
        close: {
          id: `checkout.delinquentUpgrade.close`,
          defaultMessage: `Close`,
          description: `Closes an idle payment recovery or a timed out reconciliation`,
        },
        refresh: {
          id: `checkout.delinquentUpgrade.refresh`,
          defaultMessage: `Refresh status`,
          description: `Requests fresh authoritative subscription and payment information without replaying a charge`,
        },
        returnToPayment: {
          id: `checkout.delinquentUpgrade.returnToPayment`,
          defaultMessage: `Review payment`,
          description: `Returns to payment only after a fresh invoice confirms it can safely be retried`,
        },
      })),
      (st = {
        insufficient_funds:
          w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_INSUFFICIENT_FUNDS,
        expired_card: w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_EXPIRED_CARD,
        incorrect_number:
          w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_INCORRECT_CARD_NUMBER,
        incorrect_cvc:
          w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_INCORRECT_CARD_SECURITY_CODE,
        invalid_cvc:
          w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_INVALID_CARD_SECURITY_CODE,
        missing_payment_method:
          w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_MISSING_PAYMENT_METHOD,
        authentication_failed:
          w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_AUTHENTICATION_FAILED,
        payment_method_unavailable:
          w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_PAYMENT_METHOD_UNAVAILABLE,
        payment_method_declined:
          w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_PAYMENT_METHOD_DECLINED,
        other: w.CHATGPT_WEB_PAYMENT_METHOD_FAILURE_TYPE_OTHER,
      }),
      (ct = {
        go: E.CHATGPT_WEB_CONSUMER_SUBSCRIPTION_PLAN_GO,
        plus: E.CHATGPT_WEB_CONSUMER_SUBSCRIPTION_PLAN_PLUS,
        prolite: E.CHATGPT_WEB_CONSUMER_SUBSCRIPTION_PLAN_PROLITE,
        pro: E.CHATGPT_WEB_CONSUMER_SUBSCRIPTION_PLAN_PRO,
        promax: E.CHATGPT_WEB_CONSUMER_SUBSCRIPTION_PLAN_UNSPECIFIED,
      }));
  }))();
}
lt();
export { $e as DelinquentUpgradeDialog };
//# sourceMappingURL=delinquent-upgrade-69944a0fb52b.js.map
