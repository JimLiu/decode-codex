import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bg as t,
  Bvt as ee,
  Din as n,
  FE as te,
  GDt as r,
  GJt as ne,
  GS as re,
  Gvt as i,
  HMt as ie,
  IE as ae,
  JDt as oe,
  KJt as se,
  KS as a,
  ME as ce,
  Nin as o,
  Oin as s,
  PE as c,
  Rin as le,
  S0t as ue,
  UPt as l,
  US as de,
  WMt as fe,
  WS as pe,
  Y5t as u,
  YMt as me,
  YPt as he,
  YS as ge,
  ZS as _e,
  cfn as ve,
  dYt as ye,
  eC as be,
  eln as xe,
  f7t as d,
  ikt as Se,
  lkt as Ce,
  m7t as we,
  mkt as Te,
  sfn as f,
  t7t as Ee,
  tC as De,
  uYt as Oe,
  vYt as ke,
  y7t as Ae,
  zg as p,
} from "./app-shared-122c56612a72.js";
import {
  B0t as m,
  nZt as je,
  q0t as Me,
  tZt as Ne,
} from "./app-initial-69cd8dbddec5.js";
import { r as Pe } from "./payment-method-display-ffff0d3ecb4f.js";
import { n as Fe } from "./payment-methods-cafa99dd62be.js";
import { n as h, t as Ie } from "./format-amount-47b203c896a5.js";
import { n as g, r as Le } from "./queries-89fe9d2a29ee.js";
import { n as _, t as Re } from "./query-error-5f98ec41192d.js";
import { n as ze, r as Be } from "./stripe-client-5b76b0755c70.js";
import { r as v } from "./billing-state-8665b37187da.js";
import { n as y, t as Ve } from "./add-method-d8d938fc44f8.js";
import { d as He, p as Ue } from "./policy-1fcace2828ea.js";
import { n as We, t as Ge } from "./edit-method-d73386fef052.js";
import {
  a as Ke,
  n as qe,
  t as Je,
} from "./stripe-payment-confirmation-ff492adf70b6.js";
import { r as b } from "./confirm-subscription-upgrade-79e97dc7fa67.js";
import {
  n as Ye,
  t as Xe,
} from "./delinquent-upgrade-preparation-d2f1bf668d6e.js";
import { n as x, t as Ze } from "./selector-77af68b7ebad.js";
import { r as S, t as C } from "./events-4ded23680827.js";
function Qe(e) {
  let n = (0, et.c)(128),
    {
      accountId: r,
      planName: i,
      onClose: ie,
      onComplete: ae,
      entryPoint: se,
    } = e,
    s = se === void 0 ? `announcement` : se,
    c = we(ne),
    { data: l } = Me(),
    u = le(),
    ge = Ee(`/settings/billing?billing_invoice_payment=1`),
    ve = Ae(Ce),
    xe = t(),
    d = (0, w.useRef)(!1),
    Te = (0, w.useRef)(!1),
    [f, De] = (0, w.useState)(!1),
    [Oe, ke] = (0, w.useState)(null),
    [p, m] = (0, w.useState)(null),
    [je, h] = (0, w.useState)(!1),
    [g, _] = (0, w.useState)(null),
    ze = (0, w.useRef)(null),
    v;
  n[0] === r
    ? (v = n[1])
    : ((v = {
        queryKey: [`consumer-billing`, r, `recovery-invoice`],
        queryFn: (e) => {
          let { signal: t } = e;
          return ee.safePost(
            `/subscriptions/complete_payment/invoice_details`,
            {
              requestBody: { account_id: r },
              additionalHeaders: { [ue]: r },
              signal: t,
            },
          );
        },
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnMount: `always`,
        refetchOnWindowFocus: `always`,
        refetchOnReconnect: `always`,
      }),
      (n[0] = r),
      (n[1] = v));
  let {
      data: y,
      isPending: Ue,
      isFetching: We,
      isError: b,
      refetch: Ye,
    } = ye(v),
    x;
  n[2] === r ? (x = n[3]) : ((x = Fe(r)), (n[2] = r), (n[3] = x));
  let { data: C, isPending: Qe, isFetching: D, isError: O, refetch: k } = ye(x),
    tt;
  n[4] === r ? (tt = n[5]) : ((tt = Be(r)), (n[4] = r), (n[5] = tt));
  let { data: A, isPending: nt, isError: j, refetch: rt } = ye(tt),
    it = fe(`200883286`),
    M = y?.available === !0,
    at = Ue || (M && (Qe || nt)),
    ot,
    st;
  (n[6] !== l || n[7] !== s || n[8] !== M || n[9] !== c
    ? ((ot = () => {
        M && l != null && S(c, `shown`, s);
      }),
      (st = [l, s, M, c]),
      (n[6] = l),
      (n[7] = s),
      (n[8] = M),
      (n[9] = c),
      (n[10] = ot),
      (n[11] = st))
    : ((ot = n[10]), (st = n[11])),
    (0, w.useEffect)(ot, st));
  let ct = me(`225453312`),
    lt;
  n[12] !== y || n[13] !== it || n[14] !== ct
    ? ((lt =
        y?.available === !0 &&
        y.applied_balance < 0 &&
        it &&
        (!ct.get(`redemption_country_restrictions_enabled`, !1) ||
          y.currency.toLowerCase() === `usd`)),
      (n[12] = y),
      (n[13] = it),
      (n[14] = ct),
      (n[15] = lt))
    : (lt = n[15]);
  let ut = lt,
    dt = Oe ?? C?.default_payment_method_id ?? C?.payment_methods[0]?.id,
    N,
    ft;
  n[16] !== A ||
  n[17] !== j ||
  n[18] !== dt ||
  n[19] !== y?.available ||
  n[20] !== b ||
  n[21] !== We ||
  n[22] !== C?.payment_methods ||
  n[23] !== O ||
  n[24] !== D
    ? ((N = C?.payment_methods.find((e) => e.id === dt)),
      (ft =
        y?.available === !0 &&
        !b &&
        !We &&
        N != null &&
        !Pe(N) &&
        !O &&
        !D &&
        A != null &&
        !j),
      (n[16] = A),
      (n[17] = j),
      (n[18] = dt),
      (n[19] = y?.available),
      (n[20] = b),
      (n[21] = We),
      (n[22] = C?.payment_methods),
      (n[23] = O),
      (n[24] = D),
      (n[25] = N),
      (n[26] = ft))
    : ((N = n[25]), (ft = n[26]));
  let P = ft,
    pt;
  n[27] !== r || n[28] !== xe || n[29] !== c || n[30] !== ve
    ? ((pt = () => xe() && !d.current && c.get(Se) === r && c.get(Ce) === ve),
      (n[27] = r),
      (n[28] = xe),
      (n[29] = c),
      (n[30] = ve),
      (n[31] = pt))
    : (pt = n[31]);
  let F = pt,
    mt;
  n[32] !== s || n[33] !== ie || n[34] !== c
    ? ((mt = () => {
        d.current || (S(c, `dismissed`, s), (d.current = !0), ie());
      }),
      (n[32] = s),
      (n[33] = ie),
      (n[34] = c),
      (n[35] = mt))
    : (mt = n[35]);
  let I = mt,
    ht;
  n[36] !== r || n[37] !== s || n[38] !== u || n[39] !== ae || n[40] !== c
    ? ((ht = (e) => {
        (e || S(c, `payment_succeeded`, s),
          c.get(he).success(u.formatMessage(e ? E.pending : E.success)),
          (d.current = !0),
          ae(),
          oe(`accounts-check`)
            .then(() => Le(c, r))
            .catch($e));
      }),
      (n[36] = r),
      (n[37] = s),
      (n[38] = u),
      (n[39] = ae),
      (n[40] = c),
      (n[41] = ht))
    : (ht = n[41]);
  let L = ht,
    gt;
  n[42] !== r ||
  n[43] !== F ||
  n[44] !== ge ||
  n[45] !== P ||
  n[46] !== A ||
  n[47] !== I ||
  n[48] !== s ||
  n[49] !== L ||
  n[50] !== u ||
  n[51] !== c ||
  n[52] !== N
    ? ((gt = async () => {
        if (Te.current || !P || N == null || A == null || !F()) return;
        ((Te.current = !0),
          S(c, `pay_now_clicked`, s, { hasSelectedPaymentMethod: N != null }),
          De(!0),
          m(null),
          h(!1));
        let e = { account_id: r, payment_method_id: N.id },
          t = { [ue]: r },
          n = `complete_payment_request`,
          te = (e) => {
            (S(c, `payment_failed`, s, { paymentMethodFailureReason: e }),
              m(e));
          };
        return (async () => {
          try {
            let r = await ee.safePost(`/subscriptions/complete_payment`, {
              requestBody: e,
              additionalHeaders: t,
            });
            if (!F()) return;
            if (r?.status === `requires_action`) {
              S(c, `requires_action`, s);
              let te = r.payment_intent;
              n = `stripe_confirm`;
              let ne = await Je({
                confirmPaymentIntent: () =>
                  A.stripe.confirmCardPayment(te.client_secret),
                shouldRetry: F,
              });
              if (!F()) return;
              if (ne.error != null) {
                let e = Ke(ne.error);
                (e === `other`
                  ? S(c, `payment_error`, s, { stage: n })
                  : S(c, `payment_failed`, s, {
                      paymentMethodFailureReason: e,
                    }),
                  ne.error.code === `lock_timeout` ? h(!0) : m(e));
                return;
              }
              let re = ne.paymentIntent;
              if (re.id !== te.id) {
                (S(c, `payment_error`, s, {
                  stage: `stripe_confirm_incomplete`,
                }),
                  h(!0));
                return;
              }
              if (re.status === `processing`) {
                L(!0);
                return;
              }
              let i = qe(re);
              if (i != null || re.status !== `succeeded`) {
                (i == null
                  ? S(c, `payment_error`, s, {
                      stage: `stripe_confirm_incomplete`,
                    })
                  : S(c, `payment_failed`, s, {
                      paymentMethodFailureReason: i,
                    }),
                  m(i ?? `other`));
                return;
              }
              ((n = `post_action_complete_payment_request`),
                (r = await ee.safePost(`/subscriptions/complete_payment`, {
                  requestBody: e,
                  additionalHeaders: t,
                })));
            }
            if (!F()) return;
            r != null && r.status == null
              ? L(!1)
              : r?.status === `pending`
                ? L(!0)
                : r?.status === `payment_method_failed`
                  ? te(r.payment_method_failure_reason ?? `other`)
                  : r?.status === `requires_action`
                    ? te(`authentication_failed`)
                    : (S(c, `payment_error`, s, {
                        stage:
                          r?.status === `setup_required`
                            ? `unexpected_setup_required`
                            : `unexpected_response`,
                      }),
                      h(!0));
          } catch (e) {
            let t = e;
            F() &&
              (S(c, `payment_error`, s, { stage: n }),
              Xe(t) === `plan_not_available`
                ? (c.get(he).warning(u.formatMessage(E.planUnavailable)), I())
                : h(!0));
          }
        })().finally(() => {
          ((Te.current = !1), F() && De(!1));
        });
      }),
      (n[42] = r),
      (n[43] = F),
      (n[44] = ge),
      (n[45] = P),
      (n[46] = A),
      (n[47] = I),
      (n[48] = s),
      (n[49] = L),
      (n[50] = u),
      (n[51] = c),
      (n[52] = N),
      (n[53] = gt))
    : (gt = n[53]);
  let _t = gt;
  if (g != null) {
    let e;
    return (
      n[54] !== r || n[55] !== F || n[56] !== g || n[57] !== k
        ? ((e =
            g === `add`
              ? (0, T.jsx)(Ve, {
                  accountId: r,
                  onCloseAutoFocus: () => ze.current?.focus(),
                  onClose: () => _(null),
                  onSuccess: (e) => {
                    let { canonical_payment_method_id: t } = e;
                    F() && t != null && (ke(t), m(null));
                  },
                })
              : (0, T.jsx)(Ge, {
                  accountId: r,
                  methodId: g.id,
                  onCloseAutoFocus: () => ze.current?.focus(),
                  onClose: () => {
                    (_(null),
                      k().then((e) => {
                        F() && !e.isError && m(null);
                      }));
                  },
                })),
          (n[54] = r),
          (n[55] = F),
          (n[56] = g),
          (n[57] = k),
          (n[58] = e))
        : (e = n[58]),
      e
    );
  }
  let vt;
  n[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((vt = { "aria-describedby": void 0 }), (n[59] = vt))
    : (vt = n[59]);
  let R;
  n[60] === I
    ? (R = n[61])
    : ((R = (e) => {
        e || I();
      }),
      (n[60] = I),
      (n[61] = R));
  let yt = f || at,
    z;
  n[62] === _t
    ? (z = n[63])
    : ((z = (e) => {
        (e.preventDefault(), _t());
      }),
      (n[62] = _t),
      (n[63] = z));
  let B;
  n[64] === i
    ? (B = n[65])
    : ((B = (0, T.jsx)(re, {
        title: (0, T.jsx)(be, {
          children: (0, T.jsx)(o, {
            id: `codex.subscriptionPaymentRecovery.dialog.title`,
            defaultMessage: `Renew your ChatGPT {planName} plan`,
            description: `Title of the payment recovery dialog for an existing failed personal subscription renewal. planName is the short branded plan name, such as Plus or Pro.`,
            values: { planName: i },
          }),
        }),
      })),
      (n[64] = i),
      (n[65] = B));
  let V;
  n[66] !== y?.available || n[67] !== i
    ? ((V =
        y?.available === !1
          ? null
          : (0, T.jsx)(a, {
              children: (0, T.jsx)(Ne, {
                type: `warning`,
                content: (0, T.jsx)(o, {
                  id: `codex.subscriptionPaymentRecovery.dialog.description`,
                  defaultMessage: `Your last payment failed. Update your payment method to continue using ChatGPT {planName}.`,
                  description: `Explanation in the personal subscription renewal recovery dialog. planName is the subscriber's current short branded plan name.`,
                  values: { planName: i },
                }),
              }),
            })),
      (n[66] = y?.available),
      (n[67] = i),
      (n[68] = V))
    : (V = n[68]);
  let H;
  n[69] === at
    ? (H = n[70])
    : ((H = at ? (0, T.jsx)(a, { children: (0, T.jsx)(te, {}) }) : null),
      (n[69] = at),
      (n[70] = H));
  let U;
  n[71] !== j ||
  n[72] !== M ||
  n[73] !== b ||
  n[74] !== O ||
  n[75] !== rt ||
  n[76] !== Ye ||
  n[77] !== k
    ? ((U =
        b || (M && (O || j))
          ? (0, T.jsx)(a, {
              children: (0, T.jsx)(Re, {
                onRetry: () => {
                  Promise.all([Ye(), k(), rt()]);
                },
              }),
            })
          : null),
      (n[71] = j),
      (n[72] = M),
      (n[73] = b),
      (n[74] = O),
      (n[75] = rt),
      (n[76] = Ye),
      (n[77] = k),
      (n[78] = U))
    : (U = n[78]);
  let W;
  n[79] === y?.available
    ? (W = n[80])
    : ((W =
        y?.available === !1
          ? (0, T.jsx)(a, {
              children: (0, T.jsx)(o, {
                id: `codex.subscriptionPaymentRecovery.dialog.invoiceUnavailable`,
                defaultMessage: `Payment details are unavailable. Try again later.`,
                description: `Message in the personal subscription renewal recovery dialog when the server successfully responds that no recoverable invoice is available. No payment has been submitted; the subscriber can close the dialog.`,
              }),
            })
          : null),
      (n[79] = y?.available),
      (n[80] = W));
  let G;
  n[81] !== u || n[82] !== y || n[83] !== i || n[84] !== ut
    ? ((G =
        ut && y?.available
          ? (0, T.jsxs)(a, {
              children: [
                (0, T.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-4`,
                  children: [
                    (0, T.jsx)(o, {
                      id: `codex.subscriptionPaymentRecovery.dialog.subscriptionCharge`,
                      defaultMessage: `ChatGPT {planName}`,
                      description: `Invoice row for the full subscription charge before applied Wallet credit in personal renewal recovery. planName is the subscriber's short branded plan name.`,
                      values: { planName: i },
                    }),
                    Ie(u, y.amount_due - y.applied_balance, y.currency),
                  ],
                }),
                (0, T.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-4`,
                  children: [
                    (0, T.jsx)(o, {
                      id: `codex.subscriptionPaymentRecovery.dialog.walletApplied`,
                      defaultMessage: `Wallet balance applied`,
                      description: `Invoice row for Wallet credit already applied to a failed renewal invoice, not the subscriber's current available Wallet balance.`,
                    }),
                    Ie(u, y.applied_balance, y.currency),
                  ],
                }),
              ],
            })
          : null),
      (n[81] = u),
      (n[82] = y),
      (n[83] = i),
      (n[84] = ut),
      (n[85] = G))
    : (G = n[85]);
  let K;
  n[86] !== p || n[87] !== je
    ? ((K =
        p != null || je
          ? (0, T.jsx)(a, {
              children: (0, T.jsx)(Ne, {
                type: `warning`,
                role: `alert`,
                content:
                  p == null
                    ? (0, T.jsx)(o, { ...E.error })
                    : (0, T.jsx)(o, { ...He(p) }),
              }),
            })
          : null),
      (n[86] = p),
      (n[87] = je),
      (n[88] = K))
    : (K = n[88]);
  let q;
  n[89] !== f ||
  n[90] !== u ||
  n[91] !== y?.available ||
  n[92] !== C?.payment_methods ||
  n[93] !== D ||
  n[94] !== Qe ||
  n[95] !== N
    ? ((q =
        y?.available && !Qe
          ? (0, T.jsxs)(a, {
              children: [
                (0, T.jsx)(Ze, {
                  ref: ze,
                  methods: C?.payment_methods,
                  selected: N,
                  disabled: f || D,
                  "aria-label": u.formatMessage(E.paymentMethod),
                  onSelect: (e) => {
                    (ke(e), m(null));
                  },
                  placeholder: (0, T.jsx)(o, { ...E.paymentMethod }),
                }),
                N != null && Pe(N)
                  ? (0, T.jsx)(Ne, {
                      type: `warning`,
                      content: (0, T.jsx)(o, { ...He(`expired_card`) }),
                    })
                  : null,
                (0, T.jsx)(ce, {
                  color: `ghost`,
                  disabled: f,
                  onClick: () => _(`add`),
                  children: (0, T.jsx)(o, {
                    id: `codex.subscriptionPaymentRecovery.dialog.add`,
                    defaultMessage: `Add payment method`,
                    description: `Button in personal subscription renewal recovery that opens the secure form for saving another payment card.`,
                  }),
                }),
                N?.type === `card`
                  ? (0, T.jsx)(ce, {
                      color: `ghost`,
                      disabled: f,
                      onClick: () => _(N),
                      children: (0, T.jsx)(o, {
                        id: `codex.subscriptionPaymentRecovery.dialog.edit`,
                        defaultMessage: `Edit payment method`,
                        description: `Button in personal renewal recovery for updating the selected card's expiry and billing address.`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (n[89] = f),
      (n[90] = u),
      (n[91] = y?.available),
      (n[92] = C?.payment_methods),
      (n[93] = D),
      (n[94] = Qe),
      (n[95] = N),
      (n[96] = q))
    : (q = n[96]);
  let J;
  n[97] !== u || n[98] !== y
    ? ((J = y?.available
        ? (0, T.jsx)(o, {
            id: `codex.subscriptionPaymentRecovery.dialog.due`,
            defaultMessage: `Due today: {amount}`,
            description: `Amount still due on the existing failed renewal invoice. amount is a localized currency amount after applied credit and including tax.`,
            values: { amount: Ie(u, y.amount_due, y.currency) },
          })
        : null),
      (n[97] = u),
      (n[98] = y),
      (n[99] = J))
    : (J = n[99]);
  let bt;
  n[100] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((bt = (0, T.jsx)(o, {
        id: `codex.subscriptionPaymentRecovery.dialog.close`,
        defaultMessage: `Close`,
        description: `Closes the personal renewal recovery dialog and dismisses its banner for one day.`,
      })),
      (n[100] = bt))
    : (bt = n[100]);
  let Y;
  n[101] === I
    ? (Y = n[102])
    : ((Y = (0, T.jsx)(ce, { color: `ghost`, onClick: I, children: bt })),
      (n[101] = I),
      (n[102] = Y));
  let X;
  n[103] !== f || n[104] !== P || n[105] !== y?.available
    ? ((X =
        y?.available === !1
          ? null
          : (0, T.jsx)(ce, {
              color: `primary`,
              type: `submit`,
              loading: f,
              disabled: f || !P,
              children: (0, T.jsx)(o, {
                id: `codex.subscriptionPaymentRecovery.dialog.pay`,
                defaultMessage: `Pay now`,
                description: `Confirms payment of the displayed overdue personal subscription invoice with the selected saved payment method.`,
              }),
            })),
      (n[103] = f),
      (n[104] = P),
      (n[105] = y?.available),
      (n[106] = X))
    : (X = n[106]);
  let Z;
  n[107] !== Y || n[108] !== X
    ? ((Z = (0, T.jsxs)(pe, { children: [Y, X] })),
      (n[107] = Y),
      (n[108] = X),
      (n[109] = Z))
    : (Z = n[109]);
  let Q;
  n[110] !== J || n[111] !== Z
    ? ((Q = (0, T.jsxs)(a, { children: [J, Z] })),
      (n[110] = J),
      (n[111] = Z),
      (n[112] = Q))
    : (Q = n[112]);
  let $;
  n[113] !== yt ||
  n[114] !== z ||
  n[115] !== B ||
  n[116] !== V ||
  n[117] !== H ||
  n[118] !== U ||
  n[119] !== W ||
  n[120] !== G ||
  n[121] !== K ||
  n[122] !== q ||
  n[123] !== Q
    ? (($ = (0, T.jsxs)(de, {
        size: `viewport`,
        as: `form`,
        className: `select-none`,
        "aria-busy": yt,
        onSubmit: z,
        children: [B, V, H, U, W, G, K, q, Q],
      })),
      (n[113] = yt),
      (n[114] = z),
      (n[115] = B),
      (n[116] = V),
      (n[117] = H),
      (n[118] = U),
      (n[119] = W),
      (n[120] = G),
      (n[121] = K),
      (n[122] = q),
      (n[123] = Q),
      (n[124] = $))
    : ($ = n[124]);
  let xt;
  return (
    n[125] !== R || n[126] !== $
      ? ((xt = (0, T.jsx)(_e, {
          open: !0,
          contentProps: vt,
          onOpenChange: R,
          children: $,
        })),
        (n[125] = R),
        (n[126] = $),
        (n[127] = xt))
      : (xt = n[127]),
    xt
  );
}
function $e() {}
var et, w, T, E;
function D() {
  return (D = e(() => {
    ((et = f()),
      b(),
      Oe(),
      d(),
      ke(),
      (w = ve()),
      s(),
      u(),
      r(),
      Te(),
      i(),
      m(),
      je(),
      c(),
      De(),
      ge(),
      ae(),
      l(),
      se(),
      ie(),
      p(),
      v(),
      h(),
      y(),
      We(),
      Ue(),
      x(),
      Ye(),
      g(),
      _(),
      ze(),
      C(),
      (T = xe()),
      (E = n({
        paymentMethod: {
          id: `codex.subscriptionPaymentRecovery.dialog.paymentMethod`,
          defaultMessage: `Payment method`,
          description: `Accessible name and empty-state label for the saved payment method selector in personal subscription renewal recovery.`,
        },
        error: {
          id: `codex.subscriptionPaymentRecovery.dialog.error`,
          defaultMessage: `We couldn't complete your payment. Please try again.`,
          description: `Generic payment recovery error after a renewal payment request or bank authentication fails unexpectedly. The dialog stays open for retry.`,
        },
        success: {
          id: `codex.subscriptionPaymentRecovery.toast.success`,
          defaultMessage: `Payment completed`,
          description: `Confirmation toast after the existing failed personal subscription renewal invoice has been paid successfully.`,
        },
        pending: {
          id: `codex.subscriptionPaymentRecovery.toast.pending`,
          defaultMessage: `Your payment is processing. Your subscription will update once it's complete.`,
          description: `Toast after the processor accepts a personal renewal recovery payment but has not finished processing it. The recovery dialog closes.`,
        },
        planUnavailable: {
          id: `codex.subscriptionPaymentRecovery.toast.planUnavailable`,
          defaultMessage: `This plan is no longer available. Please choose a different plan.`,
          description: `Toast when the backend reports that the personal subscription plan being recovered is no longer available. The payment dialog closes.`,
        },
      })));
  }))();
}
D();
export { Qe as RecoveryDialog };
//# sourceMappingURL=dialog-6615eae1a200.js.map
