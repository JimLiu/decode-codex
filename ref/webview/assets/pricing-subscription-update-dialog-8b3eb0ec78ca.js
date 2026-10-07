import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  HMt as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  YMt as o,
  cfn as s,
  dYt as c,
  eln as l,
  k6 as u,
  sfn as d,
  uYt as f,
  vtt as p,
} from "./app-shared-122c56612a72.js";
import { Uln as m, Vln as h } from "./app-initial-69cd8dbddec5.js";
import { n as g, t as _ } from "./subscription-update-dialog-7b26b8caeed4.js";
import { r as v } from "./payment-method-display-ffff0d3ecb4f.js";
import { n as ee } from "./payment-methods-cafa99dd62be.js";
import { n as y } from "./queries-89fe9d2a29ee.js";
import { r as b } from "./billing-state-8665b37187da.js";
import { n as x, t as te } from "./add-method-d8d938fc44f8.js";
import { d as S, p as C } from "./policy-1fcace2828ea.js";
import { n as w, t as ne } from "./display-114d83666abf.js";
import { n as T, t as re } from "./selector-77af68b7ebad.js";
function E(e) {
  let t = (0, k.c)(20),
    n,
    i;
  t[0] === e
    ? ((n = t[1]), (i = t[2]))
    : (({ paymentMethodRecovery: n, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = i));
  let a = o(`2797915223`),
    s = i.subscriptionUpdate,
    c;
  t[3] !== n || t[4] !== i.error || t[5] !== i.isUpdating
    ? ((c =
        i.error ??
        (n != null && !i.isUpdating
          ? (0, j.jsx)(`div`, {
              role: `alert`,
              children: (0, j.jsx)(r, { ...S(n.failure.reason) }),
            })
          : null)),
      (t[3] = n),
      (t[4] = i.error),
      (t[5] = i.isUpdating),
      (t[6] = c))
    : (c = t[6]);
  let l = c;
  if (
    s.kind !== `saved_card_upgrade` ||
    s.upgrade == null ||
    (s.fullyCoveredByWallet && !n?.restrictToCardOrLink) ||
    !a.get(`payment_method_recovery_enabled`, !1) ||
    ((s.paymentMethod != null || s.paymentMethodLabel != null) &&
      !a.get(`change_payment_method_selection_enabled`, !1) &&
      n == null)
  ) {
    let e;
    return (
      t[7] !== l || t[8] !== i
        ? ((e = (0, j.jsx)(_, { ...i, error: l })),
          (t[7] = l),
          (t[8] = i),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let u = `${s.upgrade.accountId}:${s.upgrade.userId}:${s.updatedPlan}:${n?.failureCount ?? 0}`,
    d = s.upgrade.accountId,
    f = n == null ? s.upgrade.paymentMethodId : void 0,
    p;
  t[10] === a
    ? (p = t[11])
    : ((p = a.get(`mandate_recovery_payment_method_types`, []).includes(`pix`)),
      (t[10] = a),
      (t[11] = p));
  let m;
  return (
    t[12] !== l ||
    t[13] !== n ||
    t[14] !== i ||
    t[15] !== s ||
    t[16] !== u ||
    t[17] !== f ||
    t[18] !== p
      ? ((m = (0, j.jsx)(
          D,
          {
            ...i,
            error: l,
            paymentMethodRecovery: n,
            accountId: d,
            subscriptionUpdate: s,
            initialPaymentMethodId: f,
            pixMandateRecovery: p,
          },
          u,
        )),
        (t[12] = l),
        (t[13] = n),
        (t[14] = i),
        (t[15] = s),
        (t[16] = u),
        (t[17] = f),
        (t[18] = p),
        (t[19] = m))
      : (m = t[19]),
    m
  );
}
function D(e) {
  let t = (0, k.c)(79),
    i,
    a,
    o,
    s,
    l,
    d;
  t[0] === e
    ? ((i = t[1]), (a = t[2]), (o = t[3]), (s = t[4]), (l = t[5]), (d = t[6]))
    : (({
        accountId: i,
        subscriptionUpdate: d,
        initialPaymentMethodId: a,
        pixMandateRecovery: s,
        paymentMethodRecovery: o,
        ...l
      } = e),
      (t[0] = e),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o),
      (t[4] = s),
      (t[5] = l),
      (t[6] = d));
  let [f, p] = (0, A.useState)(a),
    [m, h] = (0, A.useState)(o != null),
    [g, y] = (0, A.useState)(!1),
    b = (0, A.useRef)(null),
    x;
  t[7] === i ? (x = t[8]) : ((x = ee(i)), (t[7] = i), (t[8] = x));
  let { data: S, isPending: C, isFetching: w, isError: T, refetch: E } = c(x),
    D,
    M,
    N,
    P,
    F,
    I;
  if (
    t[9] !== T ||
    t[10] !== w ||
    t[11] !== S ||
    t[12] !== o ||
    t[13] !== d ||
    t[14] !== f ||
    t[15] !== m
  ) {
    D = o?.restrictToCardOrLink
      ? S?.payment_methods.filter(O)
      : S?.payment_methods;
    let e, n;
    (t[22] !== S || t[23] !== d
      ? ((e = S?.payment_methods.find(
          (e) => e.id === S.default_payment_method_id,
        )),
        (n =
          e?.type !== `card` ||
          (e.card?.brand?.toLowerCase() ===
            d.preview.default_payment_method?.card_brand?.toLowerCase() &&
            e.card?.last4 === d.preview.default_payment_method?.card_last4)),
        (t[22] = S),
        (t[23] = d),
        (t[24] = e),
        (t[25] = n))
      : ((e = t[24]), (n = t[25])),
      (M = f ?? (o == null && n ? e?.id : void 0)),
      (N = D?.find((e) => e.id === M)),
      (P = N == null ? null : ne(N)),
      (F = m || N == null || v(N)),
      (I = T || w || N == null || v(N)),
      (t[9] = T),
      (t[10] = w),
      (t[11] = S),
      (t[12] = o),
      (t[13] = d),
      (t[14] = f),
      (t[15] = m),
      (t[16] = D),
      (t[17] = M),
      (t[18] = N),
      (t[19] = P),
      (t[20] = F),
      (t[21] = I));
  } else
    ((D = t[16]),
      (M = t[17]),
      (N = t[18]),
      (P = t[19]),
      (F = t[20]),
      (I = t[21]));
  let L = I,
    R = l.isUpdating || l.disableConfirm,
    z = l.disableConfirm || g || L,
    B;
  t[26] !== g || t[27] !== M || t[28] !== l || t[29] !== L
    ? ((B = () => {
        !L && !g && l.onConfirm(M);
      }),
      (t[26] = g),
      (t[27] = M),
      (t[28] = l),
      (t[29] = L),
      (t[30] = B))
    : (B = t[30]);
  let V;
  t[31] !== P || t[32] !== F
    ? ((V =
        F || P == null
          ? (0, j.jsx)(`span`, {
              className: `font-semibold`,
              children: (0, j.jsx)(r, {
                id: `settings.usage.pricingPlanPage.subscriptionUpdate.paymentMethod`,
                defaultMessage: `Payment method`,
                description: `Payment method label in the Pro upgrade dialog`,
              }),
            })
          : (0, j.jsxs)(`div`, {
              className: `flex min-w-0 items-center gap-3`,
              children: [
                P.imageUrl == null
                  ? (0, j.jsx)(u, {})
                  : (0, j.jsx)(`img`, {
                      alt: ``,
                      className: `h-5 w-6 shrink-0 object-contain`,
                      src: P.imageUrl,
                    }),
                (0, j.jsxs)(`p`, {
                  className: `truncate text-base text-default`,
                  children: [P.label, ` `, P.description],
                }),
              ],
            })),
      (t[31] = P),
      (t[32] = F),
      (t[33] = V))
    : (V = t[33]);
  let H = R || g,
    U,
    W;
  t[34] === F
    ? ((U = t[35]), (W = t[36]))
    : ((U = () => {
        F ? y(!0) : h(!0);
      }),
      (W = F
        ? (0, j.jsx)(r, {
            id: `settings.usage.pricingPlanPage.subscriptionUpdate.addPaymentMethod`,
            defaultMessage: `Add new`,
            description: `Button in the plan-upgrade confirmation that opens the secure form to save a new payment method without leaving the reviewed plan and price`,
          })
        : (0, j.jsx)(r, {
            id: `settings.usage.pricingPlanPage.subscriptionUpdate.changePaymentMethod`,
            defaultMessage: `Change`,
            description: `Short button label beside the selected saved payment method in the plan-upgrade confirmation dialog. Expands the payment section so the subscriber can choose another method or add a new one without leaving the reviewed plan and price.`,
          })),
      (t[34] = F),
      (t[35] = U),
      (t[36] = W));
  let G;
  t[37] !== H || t[38] !== U || t[39] !== W
    ? ((G = (0, j.jsx)(n, {
        ref: b,
        type: `button`,
        color: `secondary`,
        size: `cardAction`,
        disabled: H,
        onClick: U,
        children: W,
      })),
      (t[37] = H),
      (t[38] = U),
      (t[39] = W),
      (t[40] = G))
    : (G = t[40]);
  let K;
  t[41] !== V || t[42] !== G
    ? ((K = (0, j.jsxs)(`div`, {
        className: `flex items-center justify-between gap-4`,
        children: [V, G],
      })),
      (t[41] = V),
      (t[42] = G),
      (t[43] = K))
    : (K = t[43]);
  let q;
  t[44] !== R || t[45] !== T || t[46] !== w || t[47] !== C || t[48] !== E
    ? ((q =
        !C && !w && T
          ? (0, j.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                (0, j.jsx)(`p`, {
                  role: `alert`,
                  children: (0, j.jsx)(r, {
                    id: `settings.usage.pricingPlanPage.subscriptionUpdate.paymentMethodsUnavailable`,
                    defaultMessage: `Unable to load payment methods`,
                    description: `Error in the plan-upgrade confirmation when saved payment methods cannot be verified; the Retry button loads them again`,
                  }),
                }),
                (0, j.jsx)(n, {
                  type: `button`,
                  color: `secondary`,
                  disabled: R,
                  onClick: () => void E(),
                  children: (0, j.jsx)(r, {
                    id: `settings.consumerBilling.retryPaymentForm`,
                    defaultMessage: `Retry`,
                    description: `Retry initializing the secure billing or payment-method form`,
                  }),
                }),
              ],
            })
          : null),
      (t[44] = R),
      (t[45] = T),
      (t[46] = w),
      (t[47] = C),
      (t[48] = E),
      (t[49] = q))
    : (q = t[49]);
  let J;
  t[50] !== g ||
  t[51] !== D ||
  t[52] !== R ||
  t[53] !== T ||
  t[54] !== w ||
  t[55] !== C ||
  t[56] !== N ||
  t[57] !== F
    ? ((J =
        F && !C && !w && !T
          ? (0, j.jsx)(re, {
              methods: D,
              selected: N,
              disabled: R || g,
              isMethodDisabled: v,
              onSelect: (e) => {
                (p(e), h(!0));
              },
              placeholder: (0, j.jsx)(r, {
                id: `settings.usage.pricingPlanPage.subscriptionUpdate.choosePaymentMethod`,
                defaultMessage: `Choose a payment method`,
                description: `Placeholder in the plan-upgrade payment selector when no valid saved method is selected; choosing a method enables confirmation`,
              }),
            })
          : null),
      (t[50] = g),
      (t[51] = D),
      (t[52] = R),
      (t[53] = T),
      (t[54] = w),
      (t[55] = C),
      (t[56] = N),
      (t[57] = F),
      (t[58] = J))
    : (J = t[58]);
  let Y;
  t[59] !== s || t[60] !== N?.type
    ? ((Y =
        s && N?.type === `pix`
          ? (0, j.jsx)(`p`, {
              className: `text-xs text-secondary`,
              children: (0, j.jsx)(r, {
                id: `planUpgradeModal.pixIofDisclosure`,
                defaultMessage: `This is an international purchase and excludes a 3.5% IOF fee. By proceeding, you acknowledge and accept <terms>Ebanx’s terms and conditions</terms>.`,
                description: `Disclosure before a Brazilian subscriber confirms a Pix plan-upgrade payment. IOF is Brazil's financial transaction tax, excluded from the displayed price. The terms tag links to Ebanx's payment terms.`,
                values: { terms: ie },
              }),
            })
          : null),
      (t[59] = s),
      (t[60] = N?.type),
      (t[61] = Y))
    : (Y = t[61]);
  let X;
  t[62] !== K || t[63] !== q || t[64] !== J || t[65] !== Y
    ? ((X = (0, j.jsxs)(`div`, {
        className: `flex flex-col gap-3 rounded-2xl border border-default p-4`,
        children: [K, q, J, Y],
      })),
      (t[62] = K),
      (t[63] = q),
      (t[64] = J),
      (t[65] = Y),
      (t[66] = X))
    : (X = t[66]);
  let Z;
  t[67] !== l || t[68] !== d || t[69] !== X || t[70] !== z || t[71] !== B
    ? ((Z = (0, j.jsx)(_, {
        ...l,
        subscriptionUpdate: d,
        disableConfirm: z,
        onConfirm: B,
        paymentMethodControls: X,
      })),
      (t[67] = l),
      (t[68] = d),
      (t[69] = X),
      (t[70] = z),
      (t[71] = B),
      (t[72] = Z))
    : (Z = t[72]);
  let Q;
  t[73] !== i || t[74] !== g
    ? ((Q = g
        ? (0, j.jsx)(te, {
            accountId: i,
            onClose: () => y(!1),
            onCloseAutoFocus: () => b.current?.focus(),
            onSuccess: (e) => {
              let { canonical_payment_method_id: t } = e;
              p(t);
            },
          })
        : null),
      (t[73] = i),
      (t[74] = g),
      (t[75] = Q))
    : (Q = t[75]);
  let $;
  return (
    t[76] !== Z || t[77] !== Q
      ? (($ = (0, j.jsxs)(j.Fragment, { children: [Z, Q] })),
        (t[76] = Z),
        (t[77] = Q),
        (t[78] = $))
      : ($ = t[78]),
    $
  );
}
function ie(e) {
  return (0, j.jsx)(h, {
    href: `https://www.ebanx.com/pt-br/legal/consumidores/brasil/termos-para-processar-pagamentos/`,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
    children: e,
  });
}
function O(e) {
  return e.type === `card` || e.type === `link`;
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = d()),
      f(),
      (A = s()),
      i(),
      a(),
      m(),
      p(),
      g(),
      t(),
      b(),
      x(),
      w(),
      C(),
      T(),
      y(),
      (j = l()));
  }))();
}
M();
export { E as PricingSubscriptionUpdateDialog };
//# sourceMappingURL=pricing-subscription-update-dialog-8b3eb0ec78ca.js.map
