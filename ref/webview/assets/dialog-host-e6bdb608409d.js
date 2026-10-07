import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bb as n,
  FG as r,
  GBt as i,
  GJt as a,
  GS as o,
  HMt as s,
  Hcn as c,
  KJt as l,
  KS as u,
  LMt as d,
  ME as f,
  MKt as p,
  Nin as m,
  Oin as h,
  PE as g,
  PG as _,
  QJt as v,
  QT as y,
  Qpt as b,
  Rin as x,
  Ry as ee,
  UBt as S,
  UMt as C,
  UPt as te,
  US as w,
  Ucn as T,
  WS as E,
  XT as ne,
  YPt as re,
  YS as D,
  ZJt as ie,
  ZRt as O,
  ZS as ae,
  _E as k,
  ajt as A,
  cfn as oe,
  cjt as j,
  dYt as M,
  eC as N,
  eln as P,
  f7t as F,
  iFt as I,
  iOt as L,
  lB as R,
  m7t as se,
  mE as ce,
  qMt as le,
  rFt as z,
  rMt as B,
  sMt as ue,
  sfn as de,
  tC as V,
  uB as fe,
  uYt as pe,
  y7t as me,
  zb as he,
  zy as H,
} from "./app-shared-122c56612a72.js";
import {
  $St as ge,
  ASt as _e,
  B0t as U,
  CSt as ve,
  DSt as ye,
  ESt as be,
  ETt as xe,
  HSt as Se,
  ICt as Ce,
  JSt as we,
  KSt as Te,
  MCt as Ee,
  NCt as De,
  Njt as Oe,
  PCt as ke,
  Pjt as Ae,
  QSt as je,
  RSt as Me,
  SSt as Ne,
  TCt as Pe,
  TSt as Fe,
  USt as Ie,
  W7 as Le,
  XSt as Re,
  YSt as ze,
  ZSt as Be,
  aCt as Ve,
  cCt as He,
  eyn as Ue,
  iCt as We,
  jCt as Ge,
  jSt as Ke,
  kSt as qe,
  lCt as Je,
  nyn as Ye,
  oCt as Xe,
  q0t as Ze,
  qCt as Qe,
  qSt as $e,
  rCt as et,
  sCt as tt,
  tCt as nt,
  tyn as rt,
  uCt as it,
  wCt as at,
  wSt as ot,
  xSt as st,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as ct,
  i as lt,
  n as ut,
  r as dt,
  s as ft,
  t as pt,
} from "./auto-reload-discount-components-691cb6c77557.js";
import {
  a as mt,
  c as ht,
  i as gt,
  l as _t,
  o as vt,
  r as yt,
  s as bt,
} from "./dialog-fields-7d55714b8957.js";
function xt(e) {
  let t = (0, G.c)(73),
    {
      intl: n,
      minimumBalance: r,
      monthlyLimit: i,
      pricingInfo: a,
      isDiscountedAutoReloadExperience: o,
      reloadAmountContent: s,
      disabled: l,
      minimumBalanceError: u,
      monthlyLimitError: d,
      hasImmediateTopUpFailure: f,
      immediateTopUpFailureAmount: p,
      isManagePaymentPending: h,
      onMinimumBalanceChange: g,
      onInvalidMinimumBalanceCurrencyDraftChange: _,
      onMinimumBalanceBlur: v,
      onMonthlyLimitChange: y,
      onInvalidMonthlyLimitCurrencyDraftChange: b,
      onMonthlyLimitBlur: x,
      onOpenManagePayment: ee,
    } = e,
    S = o !== void 0 && o,
    C = l !== void 0 && l,
    te = (0, K.useId)(),
    w = (0, K.useId)(),
    [T, E] = (0, K.useState)(!1),
    re;
  t[0] === S
    ? (re = t[1])
    : ((re = S
        ? (0, q.jsx)(m, {
            id: `settings.usage.creditReload.minimumBalance.discounted.v2`,
            defaultMessage: `Minimum balance`,
            description: `Label shown above the balance threshold in the discounted auto-reload modal`,
          })
        : (0, q.jsx)(m, {
            id: `settings.usage.creditReload.minimumBalance`,
            defaultMessage: `Minimum balance`,
            description: `Label shown above the minimum balance input`,
          })),
      (t[0] = S),
      (t[1] = re));
  let D;
  t[2] !== n || t[3] !== S || t[4] !== T
    ? ((D = S
        ? (0, q.jsx)(ne, {
            open: T,
            onOpenChange: E,
            tooltipContent: (0, q.jsx)(m, {
              id: `settings.usage.creditReload.minimumBalance.discounted.tooltip`,
              defaultMessage: `Automatically purchase credits when my balance drops below this amount`,
              description: `Tooltip explaining when discounted auto-reload starts based on the minimum balance`,
            }),
            children: (0, q.jsx)(`button`, {
              type: `button`,
              "aria-label": n.formatMessage({
                id: `settings.usage.creditReload.minimumBalance.discounted.tooltip.ariaLabel`,
                defaultMessage: `About minimum balance`,
                description: `Accessible label for the discounted auto-reload minimum balance tooltip trigger`,
              }),
              className: `flex size-5 shrink-0 cursor-interaction items-center justify-center rounded-full border-0 bg-transparent p-0 text-tertiary outline-none hover:text-default focus-visible:ring-2 focus-visible:ring-ring`,
              onClick: () => {
                E(W);
              },
              children: (0, q.jsx)(ce, {
                legacyIcon: Oe,
                asset16: he,
                legacyClassName: `icon-2xs`,
                "aria-hidden": !0,
              }),
            }),
          })
        : null),
      (t[2] = n),
      (t[3] = S),
      (t[4] = T),
      (t[5] = D))
    : (D = t[5]);
  let ie;
  t[6] !== re || t[7] !== D
    ? ((ie = (0, q.jsxs)(`div`, {
        className: `flex items-center gap-1 text-sm text-default`,
        children: [re, D],
      })),
      (t[6] = re),
      (t[7] = D),
      (t[8] = ie))
    : (ie = t[8]);
  let O = u != null,
    ae = u == null ? void 0 : te,
    k;
  t[9] !== n || t[10] !== S
    ? ((k = S
        ? n.formatMessage({
            id: `settings.usage.creditReload.minimumBalance.discounted.ariaLabel.v2`,
            defaultMessage: `Minimum balance`,
            description: `Accessible label for the balance threshold in the discounted auto-reload modal`,
          })
        : n.formatMessage({
            id: `settings.usage.creditReload.minimumBalance.ariaLabel`,
            defaultMessage: `Minimum balance`,
            description: `Accessible label for the minimum balance input`,
          })),
      (t[9] = n),
      (t[10] = S),
      (t[11] = k))
    : (k = t[11]);
  let A;
  t[12] !== C ||
  t[13] !== n ||
  t[14] !== S ||
  t[15] !== r ||
  t[16] !== _ ||
  t[17] !== v ||
  t[18] !== g ||
  t[19] !== a ||
  t[20] !== O ||
  t[21] !== ae ||
  t[22] !== k
    ? ((A = (0, q.jsx)(yt, {
        intl: n,
        value: r,
        pricingInfo: a,
        placeholder: ``,
        hasError: O,
        disabled: C,
        errorDescriptionId: ae,
        ariaLabel: k,
        showCreditQuantity: S,
        showCurrencyPrefixWhenEmpty: S,
        onInvalidCurrencyDraftChange: _,
        onBlur: v,
        onChange: g,
      })),
      (t[12] = C),
      (t[13] = n),
      (t[14] = S),
      (t[15] = r),
      (t[16] = _),
      (t[17] = v),
      (t[18] = g),
      (t[19] = a),
      (t[20] = O),
      (t[21] = ae),
      (t[22] = k),
      (t[23] = A))
    : (A = t[23]);
  let oe;
  t[24] !== n || t[25] !== S || t[26] !== u || t[27] !== te || t[28] !== a
    ? ((oe =
        u == null
          ? null
          : (0, q.jsx)(gt, {
              id: te,
              fieldError: u,
              minimumCurrencyAmount: S
                ? bt({ intl: n, creditQuantity: 125, pricingInfo: a })
                : void 0,
            })),
      (t[24] = n),
      (t[25] = S),
      (t[26] = u),
      (t[27] = te),
      (t[28] = a),
      (t[29] = oe))
    : (oe = t[29]);
  let j;
  t[30] !== oe || t[31] !== ie || t[32] !== A
    ? ((j = (0, q.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [ie, A, oe],
      })),
      (t[30] = oe),
      (t[31] = ie),
      (t[32] = A),
      (t[33] = j))
    : (j = t[33]);
  let M;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, q.jsx)(m, {
        id: `settings.usage.creditReload.spendLimit`,
        defaultMessage: `Maximum monthly spend`,
        description: `Label shown above the monthly reload spend limit`,
      })),
      (t[34] = M))
    : (M = t[34]);
  let N;
  t[35] === S
    ? (N = t[36])
    : ((N = (0, q.jsxs)(`label`, {
        className: `flex items-center gap-1 text-sm text-default`,
        children: [
          M,
          (0, q.jsx)(`span`, {
            className: `text-secondary`,
            children: S
              ? (0, q.jsx)(m, {
                  id: `settings.usage.creditReload.spendLimit.optional.discounted`,
                  defaultMessage: `(optional)`,
                  description: `Helper label marking the monthly reload spend limit as optional in the discounted auto-reload modal`,
                })
              : (0, q.jsx)(m, {
                  id: `settings.usage.creditReload.spendLimit.optional`,
                  defaultMessage: `(Optional)`,
                  description: `Helper label marking the monthly reload spend limit as optional`,
                }),
          }),
        ],
      })),
      (t[35] = S),
      (t[36] = N));
  let P;
  t[37] === n
    ? (P = t[38])
    : ((P = n.formatMessage({
        id: `settings.usage.creditReload.spendLimit.placeholder`,
        defaultMessage: `No limit`,
        description: `Placeholder shown when no monthly reload spend limit is set`,
      })),
      (t[37] = n),
      (t[38] = P));
  let F = d != null,
    I = d == null ? void 0 : w,
    L;
  t[39] !== n || t[40] !== S
    ? ((L = S
        ? n.formatMessage({
            id: `settings.usage.creditReload.spendLimit.discounted.ariaLabel`,
            defaultMessage: `Maximum monthly spend (optional)`,
            description: `Accessible label for the optional maximum monthly spend in the discounted auto-reload modal`,
          })
        : n.formatMessage({
            id: `settings.usage.creditReload.spendLimit.ariaLabel`,
            defaultMessage: `Monthly reload spend limit`,
            description: `Accessible label for the monthly reload spend limit input`,
          })),
      (t[39] = n),
      (t[40] = S),
      (t[41] = L))
    : (L = t[41]);
  let R;
  t[42] !== C ||
  t[43] !== n ||
  t[44] !== S ||
  t[45] !== i ||
  t[46] !== b ||
  t[47] !== x ||
  t[48] !== y ||
  t[49] !== a ||
  t[50] !== P ||
  t[51] !== F ||
  t[52] !== I ||
  t[53] !== L
    ? ((R = (0, q.jsx)(yt, {
        intl: n,
        value: i,
        pricingInfo: a,
        placeholder: P,
        hasError: F,
        disabled: C,
        errorDescriptionId: I,
        ariaLabel: L,
        showCreditQuantity: !0,
        showCurrencyPrefixWhenEmpty: S,
        onInvalidCurrencyDraftChange: b,
        onBlur: x,
        onChange: y,
      })),
      (t[42] = C),
      (t[43] = n),
      (t[44] = S),
      (t[45] = i),
      (t[46] = b),
      (t[47] = x),
      (t[48] = y),
      (t[49] = a),
      (t[50] = P),
      (t[51] = F),
      (t[52] = I),
      (t[53] = L),
      (t[54] = R))
    : (R = t[54]);
  let se;
  t[55] !== S || t[56] !== d || t[57] !== w
    ? ((se =
        d === `monthly-limit-below-target` && S
          ? (0, q.jsx)(`p`, {
              id: w,
              className: `text-sm text-danger`,
              children: (0, q.jsx)(m, {
                id: `settings.usage.creditReload.spendLimit.discounted.error`,
                defaultMessage: `Maximum monthly spend must cover the minimum balance plus the reload amount`,
                description: `Validation message when the optional maximum monthly spend is below the configured minimum balance plus reload amount`,
              }),
            })
          : d == null
            ? null
            : (0, q.jsx)(gt, { id: w, fieldError: d })),
      (t[55] = S),
      (t[56] = d),
      (t[57] = w),
      (t[58] = se))
    : (se = t[58]);
  let le;
  t[59] !== N || t[60] !== R || t[61] !== se
    ? ((le = (0, q.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [N, R, se],
      })),
      (t[59] = N),
      (t[60] = R),
      (t[61] = se),
      (t[62] = le))
    : (le = t[62]);
  let z;
  t[63] !== f || t[64] !== p || t[65] !== h || t[66] !== ee
    ? ((z = f
        ? (0, q.jsx)(`div`, {
            className: `rounded-2xl border border-text-danger/20 bg-background-danger-surface/20 px-4 py-3 text-sm leading-5 text-default`,
            children:
              p == null
                ? (0, q.jsx)(m, {
                    id: `settings.usage.creditReload.immediateTopUpFailure.generic`,
                    defaultMessage: `The initial reload failed. <managePayment>Update your payment method</managePayment>`,
                    description: `Inline error shown when the initial auto reload purchase fails`,
                    values: {
                      managePayment: (e) =>
                        (0, q.jsx)(`button`, {
                          type: `button`,
                          className: c(
                            `cursor-interaction font-medium underline underline-offset-2`,
                            h && `pointer-events-none opacity-60`,
                          ),
                          disabled: h,
                          onClick: ee,
                          children: e,
                        }),
                    },
                  })
                : (0, q.jsx)(m, {
                    id: `settings.usage.creditReload.immediateTopUpFailure.amount`,
                    defaultMessage: `The initial reload for an estimated {amount} failed. <managePayment>Update your payment method</managePayment>`,
                    description: `Inline error shown when the initial auto reload purchase fails with a price estimate`,
                    values: {
                      amount: p,
                      managePayment: (e) =>
                        (0, q.jsx)(`button`, {
                          type: `button`,
                          className: c(
                            `cursor-interaction font-medium underline underline-offset-2`,
                            h && `pointer-events-none opacity-60`,
                          ),
                          disabled: h,
                          onClick: ee,
                          children: e,
                        }),
                    },
                  }),
          })
        : null),
      (t[63] = f),
      (t[64] = p),
      (t[65] = h),
      (t[66] = ee),
      (t[67] = z))
    : (z = t[67]);
  let B;
  return (
    t[68] !== s || t[69] !== j || t[70] !== le || t[71] !== z
      ? ((B = (0, q.jsxs)(q.Fragment, { children: [s, j, le, z] })),
        (t[68] = s),
        (t[69] = j),
        (t[70] = le),
        (t[71] = z),
        (t[72] = B))
      : (B = t[72]),
    B
  );
}
function W(e) {
  return !e;
}
var G, K, q;
function St() {
  return (St = e(() => {
    ((G = de()),
      n(),
      T(),
      (K = oe()),
      h(),
      k(),
      y(),
      Ae(),
      vt(),
      _t(),
      Je(),
      (q = P()));
  }))();
}
function Ct(e) {
  let t = (0, Vt.c)(42),
    {
      source: n,
      creditDetails: i,
      pricingInfo: o,
      onOpenChange: s,
      dialogDescriptionId: c,
    } = e,
    l = se(a),
    { email: d } = r(),
    p = le(),
    h = Ne(),
    g = x(),
    [_, v] = (0, J.useState)(String($e[0])),
    [y, b] = (0, J.useState)(`preset`),
    [ee, S] = (0, J.useState)(!1),
    [C, te] = (0, J.useState)(!1),
    w;
  t[0] !== C || t[1] !== o || t[2] !== _
    ? ((w = C ? `invalid-currency-amount` : He({ value: _, pricingInfo: o })),
      (t[0] = C),
      (t[1] = o),
      (t[2] = _),
      (t[3] = w))
    : (w = t[3]);
  let T = w,
    ne;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, Y.jsx)(m, {
        id: `settings.usage.creditReload.oneTimePurchase.title`,
        defaultMessage: `One time credit purchase`,
        description: `Title for the one time credit purchase modal`,
      })),
      (t[4] = ne))
    : (ne = t[4]);
  let re = ne,
    D;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Y.jsx)(m, {
        id: `settings.usage.creditReload.oneTimePurchase.description`,
        defaultMessage: `Purchase credits so you can continue using Codex if your usage runs out. <link>View rate card</link>`,
        description: `Description for the one time credit purchase modal`,
        values: { link: wt },
      })),
      (t[5] = D))
    : (D = t[5]);
  let ie = D,
    O;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Y.jsx)(m, {
        id: `settings.usage.creditReload.oneTimePurchase.screenReaderDescription`,
        defaultMessage: `Purchase credits so you can continue using Codex if your usage runs out. View rate card`,
        description: `Screen reader description for the one time credit purchase modal`,
      })),
      (t[6] = O))
    : (O = t[6]);
  let ae = O,
    k;
  t[7] !== d ||
  t[8] !== s ||
  t[9] !== _ ||
  t[10] !== T ||
  t[11] !== l ||
  t[12] !== n ||
  t[13] !== p ||
  t[14] !== h
    ? ((k = () => {
        (S(!0),
          T ??
            Lt({
              scope: l,
              source: n,
              email: d,
              quantity: _,
              onOpenChange: s,
              statsigClient: p,
              tryOpenEmbeddedCreditCheckout: h,
            }));
      }),
      (t[7] = d),
      (t[8] = s),
      (t[9] = _),
      (t[10] = T),
      (t[11] = l),
      (t[12] = n),
      (t[13] = p),
      (t[14] = h),
      (t[15] = k))
    : (k = t[15]);
  let A = k,
    oe = T != null,
    j;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Y.jsx)(m, {
        id: `settings.usage.creditReload.continueToCheckout`,
        defaultMessage: `Continue to checkout`,
        description: `Button label to open checkout from a credit purchase modal`,
      })),
      (t[16] = j))
    : (j = t[16]);
  let M;
  t[17] === oe
    ? (M = t[18])
    : ((M = (0, Y.jsx)(E, {
        className: `w-auto`,
        children: (0, Y.jsx)(f, {
          color: `primary`,
          type: `submit`,
          className: X,
          disabled: oe,
          children: j,
        }),
      })),
      (t[17] = oe),
      (t[18] = M));
  let N;
  t[19] !== i || t[20] !== g || t[21] !== o || t[22] !== M
    ? ((N = (0, Y.jsx)(Ft, {
        intl: g,
        creditDetails: i,
        pricingInfo: o,
        actions: M,
      })),
      (t[19] = i),
      (t[20] = g),
      (t[21] = o),
      (t[22] = M),
      (t[23] = N))
    : (N = t[23]);
  let P;
  t[24] === A
    ? (P = t[25])
    : ((P = () => {
        A();
      }),
      (t[24] = A),
      (t[25] = P));
  let F = ee ? T : null,
    I;
  t[26] === o ? (I = t[27]) : ((I = tt(o)), (t[26] = o), (t[27] = I));
  let L;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (e) => {
        (te(!1), b(e));
      }),
      (t[28] = L))
    : (L = t[28]);
  let R;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => {
        S(!0);
      }),
      (t[29] = R))
    : (R = t[29]);
  let ce;
  t[30] !== y ||
  t[31] !== g ||
  t[32] !== o ||
  t[33] !== _ ||
  t[34] !== F ||
  t[35] !== I
    ? ((ce = (0, Y.jsx)(u, {
        className: `gap-3 pt-4`,
        children: (0, Y.jsx)(mt, {
          intl: g,
          value: _,
          selection: y,
          pricingInfo: o,
          error: F,
          minimumQuantity: I,
          quantityStep: Te,
          onChange: v,
          onSelectionChange: L,
          onInvalidCurrencyDraftChange: te,
          onBlur: R,
        }),
      })),
      (t[30] = y),
      (t[31] = g),
      (t[32] = o),
      (t[33] = _),
      (t[34] = F),
      (t[35] = I),
      (t[36] = ce))
    : (ce = t[36]);
  let z;
  return (
    t[37] !== c || t[38] !== P || t[39] !== ce || t[40] !== N
      ? ((z = (0, Y.jsx)(Bt, {
          dialogDescriptionId: c,
          screenReaderTitle: re,
          screenReaderDescription: ae,
          headerTitle: re,
          headerSubtitle: ie,
          footer: N,
          onSubmit: P,
          children: ce,
        })),
        (t[37] = c),
        (t[38] = P),
        (t[39] = ce),
        (t[40] = N),
        (t[41] = z))
      : (z = t[41]),
    z
  );
}
function wt(e) {
  return (0, Y.jsx)(Nt, { children: e });
}
function Tt(e) {
  let n = (0, Vt.c)(215),
    {
      source: i,
      variant: o,
      serverState: s,
      discountOffer: c,
      isDiscountOfferPending: l,
      isDiscountOfferError: f,
      isDiscountOfferFetching: p,
      creditDetails: h,
      pricingInfo: g,
      enableAutoTopUpMutation: _,
      updateAutoTopUpMutation: y,
      disableAutoTopUpMutation: b,
      onRetryDiscountOffer: te,
      onOpenChange: w,
      dialogDescriptionId: T,
    } = e,
    E = se(a),
    { email: ne } = r(),
    { data: D } = Ze(),
    ie = D?.plan_type === ue.FREE,
    O;
  n[0] === ie ? (O = n[1]) : ((O = { enabled: ie }), (n[0] = ie), (n[1] = O));
  let { data: ae } = Ce(O),
    k = D?.plan_type === ue.FREE && ae?.default_payment_method_id != null,
    A = le(),
    oe = C(we),
    j = ge(oe.value),
    M = Ne(),
    N = x(),
    P = ve({
      isEnabled: s.isEnabled,
      offer: c,
      policy: s.autoReloadCreditDiscountPolicy,
    }),
    F =
      o === `add-credits`
        ? Ve(s)
        : be({ serverState: s, discountExperience: P, maximumQuantity: j }),
    I =
      o !== `add-credits` && P.kind !== `legacy`
        ? it(s.rechargeThreshold ?? ``) || `125`
        : et(s),
    L =
      o !== `add-credits` && P.kind !== `legacy`
        ? it(s.rechargeMonthlyLimit ?? ``)
        : We(s),
    R = s.isEnabled ? s.rechargeTarget : null,
    ce = o !== `add-credits` && P.kind !== `legacy`,
    z = Number.parseInt(F, 10) - Number.parseInt(I, 10),
    [B, de] = (0, J.useState)(F),
    V;
  n[2] === z
    ? (V = n[3])
    : ((V = Number.isFinite(z) && z > 0 ? String(z) : ``),
      (n[2] = z),
      (n[3] = V));
  let [fe, pe] = (0, J.useState)(V),
    [me, he] = (0, J.useState)(zt(F) ? `preset` : `custom`),
    [H, _e] = (0, J.useState)(I),
    [U, ye] = (0, J.useState)(L),
    xe;
  n[4] !== A || n[5] !== o
    ? ((xe = () => o !== `add-credits` || !d(A, `2317709095`)),
      (n[4] = A),
      (n[5] = o),
      (n[6] = xe))
    : (xe = n[6]);
  let [Se, Ee] = (0, J.useState)(xe),
    [De, Oe] = (0, J.useState)(!1),
    [ke, Ae] = (0, J.useState)(
      ce &&
        Be({
          minimumBalance: I,
          targetBalance: F,
          maximumQuantity: j,
          persistedTargetBalance: R,
        }) != null,
    ),
    Me;
  n[7] !== I || n[8] !== ce
    ? ((Me = ce && nt(I) != null), (n[7] = I), (n[8] = ce), (n[9] = Me))
    : (Me = n[9]);
  let [Pe, Ie] = (0, J.useState)(Me),
    [Le, Ue] = (0, J.useState)(
      ce && Xe({ monthlyLimit: L, targetBalance: F }) != null,
    ),
    [Ge, Ke] = (0, J.useState)(!1),
    [qe, Je] = (0, J.useState)(!1),
    [Ye, Qe] = (0, J.useState)(!1),
    [$e, rt] = (0, J.useState)(!1),
    [at, st] = (0, J.useState)(null),
    [ct, gt] = (0, J.useState)(!1),
    [_t, vt] = (0, J.useState)(!1),
    yt = _.isPending || y.isPending,
    bt = b.isPending,
    W = yt || bt,
    G = o === `add-credits` && !Se,
    K = o !== `add-credits` && P.kind !== `legacy` ? P : null,
    q = K != null,
    St = o === `setup-auto-reload` && !s.isEnabled && (l || f),
    Ct = K == null ? null : ot({ tiers: K.tiers, reloadAmount: fe }),
    wt = K?.presentation === `boost` ? K.additionalDiscountPercent : Ct,
    Tt = Ge
      ? `invalid-currency-amount`
      : G
        ? He({ value: B, pricingInfo: g })
        : Be({
            minimumBalance: H,
            targetBalance: B,
            maximumQuantity: j,
            persistedTargetBalance: R,
          }),
    Mt;
  n[10] !== qe || n[11] !== H
    ? ((Mt = qe ? `invalid-currency-amount` : nt(H)),
      (n[10] = qe),
      (n[11] = H),
      (n[12] = Mt))
    : (Mt = n[12]);
  let Nt = Mt,
    Pt;
  n[13] !== Ye || n[14] !== U || n[15] !== B
    ? ((Pt = Ye
        ? `invalid-currency-amount`
        : Xe({ monthlyLimit: U, targetBalance: B })),
      (n[13] = Ye),
      (n[14] = U),
      (n[15] = B),
      (n[16] = Pt))
    : (Pt = n[16]);
  let It = Pt,
    Ut =
      qe || Ye
        ? null
        : Re({
            minimumBalance: H,
            targetBalance: B,
            monthlyLimit: U,
            maximumQuantity: j,
            persistedTargetBalance: R,
          }),
    X = ze({ isEnabled: !0, serverState: s, savePayload: Ut }),
    Wt = W || (G ? Tt != null : X == null || St),
    Gt = W || X == null || St,
    Kt;
  n[17] !== rt || n[18] !== st
    ? ((Kt = () => {
        (rt(!1), st(null));
      }),
      (n[17] = rt),
      (n[18] = st),
      (n[19] = Kt))
    : (Kt = n[19]);
  let Z = Kt,
    qt;
  n[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qt = [`usage-settings`, `credit-reload`, `manage-payment`]),
      (n[20] = qt))
    : (qt = n[20]);
  let Jt;
  n[21] !== N || n[22] !== E
    ? ((Jt = {
        mutationKey: qt,
        mutationFn: Ot,
        onSuccess: Dt,
        onError: () => {
          E.get(re).danger(
            N.formatMessage({
              id: `settings.usage.creditReload.managePayment.error`,
              defaultMessage: `Unable to open payment settings right now. Please try again`,
              description: `Error shown when opening the manage payment flow from the combined reload dialog fails`,
            }),
            {
              ...Ht,
              errorAnalytics: {
                toastId: `settings.usage.creditReload.managePayment.error`,
              },
            },
          );
        },
      }),
      (n[21] = N),
      (n[22] = E),
      (n[23] = Jt))
    : (Jt = n[23]);
  let Q = v(Jt),
    Yt;
  n[24] !== Z ||
  n[25] !== h ||
  n[26] !== De ||
  n[27] !== c ||
  n[28] !== ne ||
  n[29] !== _ ||
  n[30] !== k ||
  n[31] !== N ||
  n[32] !== W ||
  n[33] !== St ||
  n[34] !== q ||
  n[35] !== G ||
  n[36] !== w ||
  n[37] !== g ||
  n[38] !== X ||
  n[39] !== Ut ||
  n[40] !== E ||
  n[41] !== s ||
  n[42] !== rt ||
  n[43] !== st ||
  n[44] !== Ie ||
  n[45] !== Ue ||
  n[46] !== Ae ||
  n[47] !== i ||
  n[48] !== A ||
  n[49] !== B ||
  n[50] !== Tt ||
  n[51] !== M ||
  n[52] !== y ||
  n[53] !== o
    ? ((Yt = async () => {
        if ((Ae(!0), G)) {
          Tt ??
            Lt({
              scope: E,
              autoTopUpEnabled: !De && void 0,
              source: i,
              email: ne,
              quantity: B,
              onOpenChange: w,
              statsigClient: A,
              tryOpenEmbeddedCreditCheckout: M,
            });
          return;
        }
        if ((Ie(!0), Ue(!0), !(X == null || Ut == null || W || St)))
          try {
            Z();
            let e = Fe({
              discountOffer: o === `setup-auto-reload` ? c : null,
              isEnablingAutoReload: X === `enable`,
              payload: Ut,
            });
            if (
              X === `enable` &&
              (o === `add-credits` || (!q && !k)) &&
              Lt({
                scope: E,
                source: i,
                email: ne,
                quantity: B,
                onOpenChange: w,
                statsigClient: A,
                tryOpenEmbeddedCreditCheckout: M,
                fallbackToExternal: !1,
                postCreditPurchaseAction: {
                  kind: `enable-auto-reload`,
                  payload: e,
                  source: i,
                },
              })
            )
              return;
            let n =
              X === `enable`
                ? await _.mutateAsync(e)
                : await y.mutateAsync(je({ payload: Ut, serverState: s }));
            if (
              (t(E, S, { action: X, source: i }), ft(n.immediate_top_up_status))
            ) {
              (rt(!0),
                st(
                  ht({
                    intl: N,
                    creditBalance: h?.balance,
                    rechargeTarget: Ut.recharge_target,
                    pricingInfo: g,
                  }),
                ));
              return;
            }
            (Rt({ scope: E, intl: N, intent: X, kind: `success` }), w(!1));
          } catch {
            Rt({ scope: E, intl: N, intent: X, kind: `danger` });
          }
      }),
      (n[24] = Z),
      (n[25] = h),
      (n[26] = De),
      (n[27] = c),
      (n[28] = ne),
      (n[29] = _),
      (n[30] = k),
      (n[31] = N),
      (n[32] = W),
      (n[33] = St),
      (n[34] = q),
      (n[35] = G),
      (n[36] = w),
      (n[37] = g),
      (n[38] = X),
      (n[39] = Ut),
      (n[40] = E),
      (n[41] = s),
      (n[42] = rt),
      (n[43] = st),
      (n[44] = Ie),
      (n[45] = Ue),
      (n[46] = Ae),
      (n[47] = i),
      (n[48] = A),
      (n[49] = B),
      (n[50] = Tt),
      (n[51] = M),
      (n[52] = y),
      (n[53] = o),
      (n[54] = Yt))
    : (Yt = n[54]);
  let Xt = Yt,
    Zt;
  n[55] !== b || n[56] !== N || n[57] !== w || n[58] !== E || n[59] !== i
    ? ((Zt = async () => {
        try {
          (await b.mutateAsync(),
            t(E, S, { action: `disable`, source: i }),
            Rt({ scope: E, intl: N, intent: `disable`, kind: `success` }),
            w(!1));
        } catch {
          Rt({ scope: E, intl: N, intent: `disable`, kind: `danger` });
        }
      }),
      (n[55] = b),
      (n[56] = N),
      (n[57] = w),
      (n[58] = E),
      (n[59] = i),
      (n[60] = Zt))
    : (Zt = n[60]);
  let $ = Zt;
  if (ct && P.kind === `active`) {
    let e;
    n[61] !== gt || n[62] !== vt
      ? ((e = () => {
          (gt(!1), vt(!0));
        }),
        (n[61] = gt),
        (n[62] = vt),
        (n[63] = e))
      : (e = n[63]);
    let t;
    n[64] === $
      ? (t = n[65])
      : ((t = () => {
          $();
        }),
        (n[64] = $),
        (n[65] = t));
    let r;
    return (
      n[66] !== T ||
      n[67] !== P.additionalDiscountPercent ||
      n[68] !== bt ||
      n[69] !== e ||
      n[70] !== t
        ? ((r = (0, Y.jsx)(dt, {
            dialogDescriptionId: T,
            additionalDiscountPercent: P.additionalDiscountPercent,
            isDisablePending: bt,
            onKeepEnabled: e,
            onTurnOff: t,
          })),
          (n[66] = T),
          (n[67] = P.additionalDiscountPercent),
          (n[68] = bt),
          (n[69] = e),
          (n[70] = t),
          (n[71] = r))
        : (r = n[71]),
      r
    );
  }
  let Qt, $t, en;
  bb0: switch (o) {
    case `add-credits`: {
      let e;
      (n[72] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(m, {
            id: `settings.usage.creditReload.addCredits.title`,
            defaultMessage: `Add credits`,
            description: `Title for the add credits modal`,
          })),
          (n[72] = e))
        : (e = n[72]),
        (Qt = e));
      let t;
      (n[73] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)(m, {
            id: `settings.usage.creditReload.addCredits.description`,
            defaultMessage: `Credits power Codex. Valid for 12 months. <link>View rate card</link>`,
            description: `Description for the add credits modal`,
            values: { link: Et },
          })),
          (n[73] = t))
        : (t = n[73]),
        ($t = t));
      let r;
      (n[74] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, Y.jsx)(m, {
            id: `settings.usage.creditReload.addCredits.screenReaderDescription`,
            defaultMessage: `Credits power Codex. Valid for 12 months. View rate card`,
            description: `Screen reader description for the add credits modal`,
          })),
          (n[74] = r))
        : (r = n[74]),
        (en = r));
      break bb0;
    }
    case `setup-auto-reload`: {
      let e;
      (n[75] === q
        ? (e = n[76])
        : ((e = q
            ? (0, Y.jsx)(m, {
                id: `settings.usage.creditReload.autoReload.offer.title`,
                defaultMessage: `Auto-reload`,
                description: `Title for the promotional auto reload modal shown to a user with a server-authorized discount offer`,
              })
            : (0, Y.jsx)(m, {
                id: `settings.usage.creditReload.autoReload.setup.title`,
                defaultMessage: `Set up auto-reload`,
                description: `Title for the auto reload setup modal`,
              })),
          (n[75] = q),
          (n[76] = e)),
        (Qt = e));
      let t;
      (n[77] !== N ||
      n[78] !== q ||
      n[79] !== H ||
      n[80] !== U ||
      n[81] !== g ||
      n[82] !== B
        ? ((t = q
            ? (0, Y.jsx)(m, {
                id: `settings.usage.creditReload.autoReload.offer.description.v2`,
                defaultMessage: `Automatically purchase credits when you’re running low`,
                description: `Description in the promotional auto reload modal explaining what auto reload does`,
              })
            : (0, Y.jsx)(jt, {
                intl: N,
                targetBalance: B,
                minimumBalance: H,
                monthlyLimit: U,
                pricingInfo: g,
              })),
          (n[77] = N),
          (n[78] = q),
          (n[79] = H),
          (n[80] = U),
          (n[81] = g),
          (n[82] = B),
          (n[83] = t))
        : (t = n[83]),
        ($t = t));
      let r;
      (n[84] !== $t ||
      n[85] !== N ||
      n[86] !== q ||
      n[87] !== H ||
      n[88] !== U ||
      n[89] !== g ||
      n[90] !== B
        ? ((r = q
            ? $t
            : (0, Y.jsx)(jt, {
                intl: N,
                targetBalance: B,
                minimumBalance: H,
                monthlyLimit: U,
                pricingInfo: g,
                rateCardLinkMode: `text`,
              })),
          (n[84] = $t),
          (n[85] = N),
          (n[86] = q),
          (n[87] = H),
          (n[88] = U),
          (n[89] = g),
          (n[90] = B),
          (n[91] = r))
        : (r = n[91]),
        (en = r));
      break bb0;
    }
    case `manage-auto-reload`: {
      let e;
      (n[92] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(m, {
            id: `settings.usage.creditReload.autoReload.manage.title`,
            defaultMessage: `Manage auto-reload`,
            description: `Title for the auto reload management modal`,
          })),
          (n[92] = e))
        : (e = n[92]),
        (Qt = e));
      let t;
      (n[93] !== N ||
      n[94] !== q ||
      n[95] !== H ||
      n[96] !== U ||
      n[97] !== g ||
      n[98] !== B
        ? ((t = q
            ? (0, Y.jsx)(m, {
                id: `settings.usage.creditReload.autoReload.offer.description.v2`,
                defaultMessage: `Automatically purchase credits when you’re running low`,
                description: `Description in the promotional auto reload modal explaining what auto reload does`,
              })
            : (0, Y.jsx)(jt, {
                intl: N,
                targetBalance: B,
                minimumBalance: H,
                monthlyLimit: U,
                pricingInfo: g,
              })),
          (n[93] = N),
          (n[94] = q),
          (n[95] = H),
          (n[96] = U),
          (n[97] = g),
          (n[98] = B),
          (n[99] = t))
        : (t = n[99]),
        ($t = t));
      let r;
      (n[100] !== $t ||
      n[101] !== N ||
      n[102] !== q ||
      n[103] !== H ||
      n[104] !== U ||
      n[105] !== g ||
      n[106] !== B
        ? ((r = q
            ? $t
            : (0, Y.jsx)(jt, {
                intl: N,
                targetBalance: B,
                minimumBalance: H,
                monthlyLimit: U,
                pricingInfo: g,
                rateCardLinkMode: `text`,
              })),
          (n[100] = $t),
          (n[101] = N),
          (n[102] = q),
          (n[103] = H),
          (n[104] = U),
          (n[105] = g),
          (n[106] = B),
          (n[107] = r))
        : (r = n[107]),
        (en = r));
    }
  }
  let tn;
  n[108] === w
    ? (tn = n[109])
    : ((tn = () => {
        w(!1);
      }),
      (n[108] = w),
      (n[109] = tn));
  let nn;
  n[110] !== P.kind || n[111] !== $ || n[112] !== gt
    ? ((nn = () => {
        if (P.kind === `active`) {
          gt(!0);
          return;
        }
        $();
      }),
      (n[110] = P.kind),
      (n[111] = $),
      (n[112] = gt),
      (n[113] = nn))
    : (nn = n[113]);
  let rn;
  n[114] !== W ||
  n[115] !== Wt ||
  n[116] !== Gt ||
  n[117] !== bt ||
  n[118] !== l ||
  n[119] !== q ||
  n[120] !== G ||
  n[121] !== yt ||
  n[122] !== _t ||
  n[123] !== tn ||
  n[124] !== nn ||
  n[125] !== o
    ? ((rn = (0, Y.jsx)(kt, {
        variant: o,
        isOneTimeAddCreditsPurchase: G,
        isSavePending: yt,
        isDisablePending: bt,
        isActionPending: W,
        isAddCreditsSubmitDisabled: Wt,
        isAutoReloadSettingsSubmitDisabled: Gt,
        isDiscountedAutoReloadExperience: q,
        isDiscountOfferPending: l,
        shouldFocusTurnOff: _t,
        onBack: tn,
        onTurnOff: nn,
      })),
      (n[114] = W),
      (n[115] = Wt),
      (n[116] = Gt),
      (n[117] = bt),
      (n[118] = l),
      (n[119] = q),
      (n[120] = G),
      (n[121] = yt),
      (n[122] = _t),
      (n[123] = tn),
      (n[124] = nn),
      (n[125] = o),
      (n[126] = rn))
    : (rn = n[126]);
  let an;
  n[127] !== h || n[128] !== N || n[129] !== g || n[130] !== rn
    ? ((an = (0, Y.jsx)(Ft, {
        intl: N,
        creditDetails: h,
        pricingInfo: g,
        actions: rn,
      })),
      (n[127] = h),
      (n[128] = N),
      (n[129] = g),
      (n[130] = rn),
      (n[131] = an))
    : (an = n[131]);
  let on;
  n[132] === Xt
    ? (on = n[133])
    : ((on = () => {
        Xt();
      }),
      (n[132] = Xt),
      (n[133] = on));
  let sn;
  n[134] !== wt || n[135] !== K
    ? ((sn =
        K != null && wt != null
          ? (0, Y.jsx)(pt, {
              isActive: K.kind === `active`,
              presentation: K.presentation,
              discountPercent: wt,
            })
          : null),
      (n[134] = wt),
      (n[135] = K),
      (n[136] = sn))
    : (sn = n[136]);
  let cn;
  n[137] !== f ||
  n[138] !== p ||
  n[139] !== G ||
  n[140] !== te ||
  n[141] !== s.isEnabled
    ? ((cn =
        !s.isEnabled && !G && f
          ? (0, Y.jsx)(ut, { isRetrying: p, onRetry: te })
          : null),
      (n[137] = f),
      (n[138] = p),
      (n[139] = G),
      (n[140] = te),
      (n[141] = s.isEnabled),
      (n[142] = cn))
    : (cn = n[142]);
  let ln;
  n[143] !== me ||
  n[144] !== Z ||
  n[145] !== j ||
  n[146] !== K ||
  n[147] !== N ||
  n[148] !== G ||
  n[149] !== g ||
  n[150] !== he ||
  n[151] !== Ke ||
  n[152] !== Ae ||
  n[153] !== de ||
  n[154] !== ke ||
  n[155] !== B ||
  n[156] !== Tt
    ? ((ln =
        K == null
          ? (0, Y.jsx)(mt, {
              intl: N,
              value: B,
              selection: me,
              pricingInfo: g,
              error: ke ? Tt : null,
              minimumQuantity: G ? tt(g) : 125,
              maximumQuantity: j,
              quantityStep: G ? Te : null,
              onChange: (e) => {
                (Z(), de(e));
              },
              onSelectionChange: (e) => {
                (Ke(!1), he(e));
              },
              onInvalidCurrencyDraftChange: Ke,
              onBlur: () => {
                Ae(!0);
              },
            })
          : null),
      (n[143] = me),
      (n[144] = Z),
      (n[145] = j),
      (n[146] = K),
      (n[147] = N),
      (n[148] = G),
      (n[149] = g),
      (n[150] = he),
      (n[151] = Ke),
      (n[152] = Ae),
      (n[153] = de),
      (n[154] = ke),
      (n[155] = B),
      (n[156] = Tt),
      (n[157] = ln))
    : (ln = n[157]);
  let un;
  n[158] !== Z ||
  n[159] !== N ||
  n[160] !== W ||
  n[161] !== Se ||
  n[162] !== H ||
  n[163] !== U ||
  n[164] !== g ||
  n[165] !== Oe ||
  n[166] !== Ee ||
  n[167] !== B ||
  n[168] !== o
    ? ((un =
        o === `add-credits`
          ? (0, Y.jsxs)(`div`, {
              className: `relative flex min-w-0 items-center gap-3`,
              children: [
                (0, Y.jsx)(ee, {
                  id: `credit-reload-add-credits-auto-reload`,
                  className: `!border-text data-[state=checked]:!border-text data-[state=checked]:!bg-primary-solid data-[state=checked]:!text-primary-solid`,
                  checked: Se,
                  disabled: W,
                  onCheckedChange: (e) => {
                    (Z(), Oe(Se && !e), Ee(e));
                  },
                }),
                (0, Y.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col gap-0.5`,
                  children: [
                    (0, Y.jsx)(`label`, {
                      htmlFor: `credit-reload-add-credits-auto-reload`,
                      className: `cursor-interaction text-sm font-medium text-default`,
                      children: (0, Y.jsx)(m, {
                        id: `settings.usage.creditReload.autoReload.checkbox`,
                        defaultMessage: `Auto-reload`,
                        description: `Checkbox label for adding auto reload while buying credits`,
                      }),
                    }),
                    Se
                      ? (0, Y.jsx)(At, {
                          intl: N,
                          targetBalance: B,
                          minimumBalance: H,
                          monthlyLimit: U,
                          pricingInfo: g,
                        })
                      : (0, Y.jsx)(`p`, {
                          className: `text-sm leading-5 text-secondary`,
                          children: (0, Y.jsx)(m, {
                            id: `settings.usage.creditReload.autoReload.checkboxDescription`,
                            defaultMessage: `Automatically add credits when your balance runs low`,
                            description: `Description for the optional auto reload checkbox in the add credits modal`,
                          }),
                        }),
                  ],
                }),
              ],
            })
          : null),
      (n[158] = Z),
      (n[159] = N),
      (n[160] = W),
      (n[161] = Se),
      (n[162] = H),
      (n[163] = U),
      (n[164] = g),
      (n[165] = Oe),
      (n[166] = Ee),
      (n[167] = B),
      (n[168] = o),
      (n[169] = un))
    : (un = n[169]);
  let dn;
  n[170] !== Z ||
  n[171] !== j ||
  n[172] !== K ||
  n[173] !== $e ||
  n[174] !== at ||
  n[175] !== N ||
  n[176] !== W ||
  n[177] !== q ||
  n[178] !== G ||
  n[179] !== H ||
  n[180] !== Nt ||
  n[181] !== U ||
  n[182] !== It ||
  n[183] !== Q ||
  n[184] !== g ||
  n[185] !== fe ||
  n[186] !== Je ||
  n[187] !== Qe ||
  n[188] !== Ke ||
  n[189] !== _e ||
  n[190] !== ye ||
  n[191] !== pe ||
  n[192] !== Ie ||
  n[193] !== Ue ||
  n[194] !== Ae ||
  n[195] !== de ||
  n[196] !== Pe ||
  n[197] !== Le ||
  n[198] !== ke ||
  n[199] !== Tt
    ? ((dn = G
        ? null
        : (0, Y.jsx)(xt, {
            intl: N,
            minimumBalance: H,
            monthlyLimit: U,
            pricingInfo: g,
            isDiscountedAutoReloadExperience: q,
            reloadAmountContent:
              K == null
                ? null
                : (0, Y.jsx)(lt, {
                    intl: N,
                    value: fe,
                    maximumQuantity: j,
                    pricingInfo: g,
                    tiers: K.tiers,
                    error: ke ? Tt : null,
                    disabled: W,
                    onChange: (e) => {
                      (Z(), pe(e));
                      let t = Number.parseInt(H, 10);
                      if (Number.isFinite(t)) {
                        let n = Number.parseInt(e, 10);
                        de(Number.isFinite(n) ? String(t + n) : ``);
                      }
                    },
                    onInvalidCurrencyDraftChange: Ke,
                    onBlur: () => {
                      Ae(!0);
                    },
                  }),
            disabled: W,
            minimumBalanceError: Pe ? Nt : null,
            monthlyLimitError: Le ? It : null,
            hasImmediateTopUpFailure: $e,
            immediateTopUpFailureAmount: at,
            isManagePaymentPending: Q.isPending,
            onMinimumBalanceChange: (e) => {
              if ((Z(), q)) {
                let t = Number.parseInt(e, 10);
                if (Number.isFinite(t)) {
                  let e = Number.parseInt(fe, 10);
                  de(Number.isFinite(e) ? String(t + e) : ``);
                }
              }
              _e(e);
            },
            onInvalidMinimumBalanceCurrencyDraftChange: Je,
            onMinimumBalanceBlur: () => {
              (Ie(!0), Ae(!0));
            },
            onMonthlyLimitChange: (e) => {
              (Z(), ye(e));
            },
            onInvalidMonthlyLimitCurrencyDraftChange: Qe,
            onMonthlyLimitBlur: () => {
              Ue(!0);
            },
            onOpenManagePayment: () => {
              Q.mutate();
            },
          })),
      (n[170] = Z),
      (n[171] = j),
      (n[172] = K),
      (n[173] = $e),
      (n[174] = at),
      (n[175] = N),
      (n[176] = W),
      (n[177] = q),
      (n[178] = G),
      (n[179] = H),
      (n[180] = Nt),
      (n[181] = U),
      (n[182] = It),
      (n[183] = Q),
      (n[184] = g),
      (n[185] = fe),
      (n[186] = Je),
      (n[187] = Qe),
      (n[188] = Ke),
      (n[189] = _e),
      (n[190] = ye),
      (n[191] = pe),
      (n[192] = Ie),
      (n[193] = Ue),
      (n[194] = Ae),
      (n[195] = de),
      (n[196] = Pe),
      (n[197] = Le),
      (n[198] = ke),
      (n[199] = Tt),
      (n[200] = dn))
    : (dn = n[200]);
  let fn;
  n[201] !== sn ||
  n[202] !== cn ||
  n[203] !== ln ||
  n[204] !== un ||
  n[205] !== dn
    ? ((fn = (0, Y.jsxs)(u, {
        className: `gap-4 pt-4`,
        children: [sn, cn, ln, un, dn],
      })),
      (n[201] = sn),
      (n[202] = cn),
      (n[203] = ln),
      (n[204] = un),
      (n[205] = dn),
      (n[206] = fn))
    : (fn = n[206]);
  let pn;
  return (
    n[207] !== $t ||
    n[208] !== T ||
    n[209] !== en ||
    n[210] !== an ||
    n[211] !== on ||
    n[212] !== fn ||
    n[213] !== Qt
      ? ((pn = (0, Y.jsx)(Bt, {
          dialogDescriptionId: T,
          screenReaderTitle: Qt,
          screenReaderDescription: en,
          headerTitle: Qt,
          headerSubtitle: $t,
          footer: an,
          onSubmit: on,
          children: fn,
        })),
        (n[207] = $t),
        (n[208] = T),
        (n[209] = en),
        (n[210] = an),
        (n[211] = on),
        (n[212] = fn),
        (n[213] = Qt),
        (n[214] = pn))
      : (pn = n[214]),
    pn
  );
}
function Et(e) {
  return (0, Y.jsx)(Nt, { children: e });
}
function Dt(e) {
  Ye({
    href: e.url,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
  });
}
async function Ot() {
  return A.safeGet(`/payments/customer_portal`);
}
function kt(e) {
  let t = (0, Vt.c)(28),
    {
      variant: n,
      isOneTimeAddCreditsPurchase: r,
      isSavePending: i,
      isDisablePending: a,
      isActionPending: o,
      isAddCreditsSubmitDisabled: s,
      isAutoReloadSettingsSubmitDisabled: c,
      isDiscountedAutoReloadExperience: l,
      isDiscountOfferPending: u,
      shouldFocusTurnOff: d,
      onBack: p,
      onTurnOff: h,
    } = e;
  if (n === `add-credits`) {
    let e;
    t[0] === r
      ? (e = t[1])
      : ((e = r
          ? (0, Y.jsx)(m, {
              id: `settings.usage.creditReload.continueToCheckout`,
              defaultMessage: `Continue to checkout`,
              description: `Button label to open checkout from a credit purchase modal`,
            })
          : (0, Y.jsx)(m, {
              id: `settings.usage.creditReload.autoReload.enable`,
              defaultMessage: `Enable auto-reload`,
              description: `Button label to enable automatic reload from the add credits modal`,
            })),
        (t[0] = r),
        (t[1] = e));
    let n;
    return (
      t[2] !== s || t[3] !== i || t[4] !== e
        ? ((n = (0, Y.jsx)(E, {
            className: `w-auto`,
            children: (0, Y.jsx)(f, {
              color: `primary`,
              type: `submit`,
              className: X,
              loading: i,
              disabled: s,
              children: e,
            }),
          })),
          (t[2] = s),
          (t[3] = i),
          (t[4] = e),
          (t[5] = n))
        : (n = t[5]),
      n
    );
  }
  let g;
  t[6] !== o ||
  t[7] !== a ||
  t[8] !== l ||
  t[9] !== h ||
  t[10] !== d ||
  t[11] !== n
    ? ((g =
        n === `manage-auto-reload`
          ? (0, Y.jsx)(f, {
              color: `outline`,
              autoFocus: d,
              loading: a,
              disabled: o,
              onClick: h,
              children: l
                ? (0, Y.jsx)(m, {
                    id: `settings.usage.creditReload.autoReload.turnOffDiscounted`,
                    defaultMessage: `Turn auto-reload off`,
                    description: `Button label that opens the confirmation for turning off auto reload with an active discount`,
                  })
                : (0, Y.jsx)(m, {
                    id: `settings.usage.creditReload.autoReload.turnOff`,
                    defaultMessage: `Turn off`,
                    description: `Button label to turn off auto reload`,
                  }),
            })
          : null),
      (t[6] = o),
      (t[7] = a),
      (t[8] = l),
      (t[9] = h),
      (t[10] = d),
      (t[11] = n),
      (t[12] = g))
    : (g = t[12]);
  let _;
  t[13] !== o || t[14] !== l || t[15] !== p
    ? ((_ = l
        ? (0, Y.jsx)(f, {
            color: `outline`,
            disabled: o,
            onClick: p,
            children: (0, Y.jsx)(m, {
              id: `settings.usage.creditReload.autoReload.back`,
              defaultMessage: `Back`,
              description: `Button that closes the discounted auto reload modal without saving changes`,
            }),
          })
        : null),
      (t[13] = o),
      (t[14] = l),
      (t[15] = p),
      (t[16] = _))
    : (_ = t[16]);
  let v = i || u,
    y;
  t[17] !== l || t[18] !== n
    ? ((y =
        l && n === `setup-auto-reload`
          ? (0, Y.jsx)(m, {
              id: `settings.usage.creditReload.autoReload.turnOn`,
              defaultMessage: `Turn on auto-reload`,
              description: `Button label to enable automatic reload with a server-authorized discount offer`,
            })
          : (0, Y.jsx)(m, {
              id: `settings.usage.creditReload.autoReload.save`,
              defaultMessage: `Save`,
              description: `Button label to save automatic reload settings`,
            })),
      (t[17] = l),
      (t[18] = n),
      (t[19] = y))
    : (y = t[19]);
  let b;
  t[20] !== c || t[21] !== v || t[22] !== y
    ? ((b = (0, Y.jsx)(f, {
        color: `primary`,
        type: `submit`,
        className: X,
        loading: v,
        disabled: c,
        children: y,
      })),
      (t[20] = c),
      (t[21] = v),
      (t[22] = y),
      (t[23] = b))
    : (b = t[23]);
  let x;
  return (
    t[24] !== g || t[25] !== _ || t[26] !== b
      ? ((x = (0, Y.jsxs)(E, { className: `w-auto`, children: [g, _, b] })),
        (t[24] = g),
        (t[25] = _),
        (t[26] = b),
        (t[27] = x))
      : (x = t[27]),
    x
  );
}
function At(e) {
  let t = (0, Vt.c)(16),
    {
      intl: n,
      targetBalance: r,
      minimumBalance: i,
      monthlyLimit: a,
      pricingInfo: o,
    } = e,
    s;
  t[0] !== n || t[1] !== i || t[2] !== o
    ? ((s = bt({
        intl: n,
        creditQuantity: Number.parseInt(it(i), 10),
        pricingInfo: o,
      })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o),
      (t[3] = s))
    : (s = t[3]);
  let c = s,
    l;
  t[4] !== n || t[5] !== o || t[6] !== r
    ? ((l = bt({
        intl: n,
        creditQuantity: Number.parseInt(it(r), 10),
        pricingInfo: o,
      })),
      (t[4] = n),
      (t[5] = o),
      (t[6] = r),
      (t[7] = l))
    : (l = t[7]);
  let u = l,
    d;
  t[8] !== n || t[9] !== a || t[10] !== o
    ? ((d = bt({
        intl: n,
        creditQuantity: Number.parseInt(it(a), 10),
        pricingInfo: o,
      })),
      (t[8] = n),
      (t[9] = a),
      (t[10] = o),
      (t[11] = d))
    : (d = t[11]);
  let f = d,
    p;
  return (
    t[12] !== f || t[13] !== u || t[14] !== c
      ? ((p = (0, Y.jsx)(`p`, {
          className: `text-sm leading-5 text-secondary`,
          children:
            c == null || u == null
              ? (0, Y.jsx)(m, {
                  id: `settings.usage.creditReload.autoReload.description.pending`,
                  defaultMessage: `If your balance falls below the minimum, Codex will automatically reload your credits`,
                  description: `Fallback description shown while pricing is loading`,
                })
              : f == null
                ? (0, Y.jsx)(m, {
                    id: `settings.usage.creditReload.autoReload.description.noLimit`,
                    defaultMessage: `When my balance hits {thresholdAmount}, top up to {targetAmount}, with no monthly maximum`,
                    description: `Description explaining how automatic reload works without a monthly limit`,
                    values: { thresholdAmount: c, targetAmount: u },
                  })
                : (0, Y.jsx)(m, {
                    id: `settings.usage.creditReload.autoReload.description`,
                    defaultMessage: `When my balance hits {thresholdAmount}, top up to {targetAmount}, up to {monthlyLimitAmount} per month`,
                    description: `Description explaining how automatic reload works`,
                    values: {
                      thresholdAmount: c,
                      targetAmount: u,
                      monthlyLimitAmount: f,
                    },
                  }),
        })),
        (t[12] = f),
        (t[13] = u),
        (t[14] = c),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
function jt(e) {
  let t = (0, Vt.c)(11),
    {
      intl: n,
      targetBalance: r,
      minimumBalance: i,
      monthlyLimit: a,
      pricingInfo: o,
      rateCardLinkMode: s,
    } = e,
    c = s === void 0 ? `button` : s,
    l;
  t[0] !== n || t[1] !== i || t[2] !== a || t[3] !== o || t[4] !== r
    ? ((l = (0, Y.jsx)(At, {
        intl: n,
        targetBalance: r,
        minimumBalance: i,
        monthlyLimit: a,
        pricingInfo: o,
      })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o),
      (t[4] = r),
      (t[5] = l))
    : (l = t[5]);
  let u;
  t[6] === c
    ? (u = t[7])
    : ((u =
        c === `button`
          ? (0, Y.jsx)(Nt, { children: (0, Y.jsx)(Mt, {}) })
          : (0, Y.jsx)(Mt, {})),
      (t[6] = c),
      (t[7] = u));
  let d;
  return (
    t[8] !== l || t[9] !== u
      ? ((d = (0, Y.jsxs)(`div`, {
          className: `flex flex-col gap-1`,
          children: [l, u],
        })),
        (t[8] = l),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
function Mt() {
  let e = (0, Vt.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Y.jsx)(m, {
          id: `settings.usage.creditReload.viewRateCard`,
          defaultMessage: `View rate card`,
          description: `Button label to view the credit rate card`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Nt(e) {
  let t = (0, Vt.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Y.jsx)(`button`, {
          type: `button`,
          className: `cursor-interaction text-start text-info`,
          onClick: Pt,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Pt(e) {
  rt({
    event: e,
    href: Ut,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
  });
}
function Ft(e) {
  let t = (0, Vt.c)(12),
    { intl: n, creditDetails: r, pricingInfo: i, actions: a } = e,
    o;
  t[0] !== r || t[1] !== n || t[2] !== i
    ? ((o = It({ intl: n, creditDetails: r, pricingInfo: i })),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let s = o,
    c;
  t[4] !== r?.unlimited || t[5] !== s
    ? ((c = (0, Y.jsx)(`span`, {
        className: `text-xs text-secondary`,
        children: r?.unlimited
          ? (0, Y.jsx)(m, {
              id: `settings.usage.credit.remaining.unlimited`,
              defaultMessage: `Unlimited credit`,
              description: `Title shown when the account has unlimited credit`,
            })
          : s == null
            ? (0, Y.jsx)(m, {
                id: `settings.usage.creditReload.currentBalance.unavailable`,
                defaultMessage: `Current balance unavailable`,
                description: `Fallback shown when the current credits balance cannot be loaded in a credit reload modal footer`,
              })
            : (0, Y.jsx)(m, {
                id: `settings.usage.creditReload.currentBalance`,
                defaultMessage: `Current balance: {balance}`,
                description: `Current credits balance shown in a credit reload modal footer`,
                values: { balance: s },
              }),
      })),
      (t[4] = r?.unlimited),
      (t[5] = s),
      (t[6] = c))
    : (c = t[6]);
  let l;
  t[7] === a
    ? (l = t[8])
    : ((l = (0, Y.jsx)(`div`, { className: `shrink-0`, children: a })),
      (t[7] = a),
      (t[8] = l));
  let u;
  return (
    t[9] !== c || t[10] !== l
      ? ((u = (0, Y.jsxs)(`div`, {
          className: `flex items-center justify-between gap-4`,
          children: [c, l],
        })),
        (t[9] = c),
        (t[10] = l),
        (t[11] = u))
      : (u = t[11]),
    u
  );
}
function It({ intl: e, creditDetails: t, pricingInfo: n }) {
  return t == null || t.unlimited
    ? null
    : (bt({
        intl: e,
        creditQuantity: Math.floor(Number(t.balance ?? 0)),
        pricingInfo: n,
      }) ?? e.formatNumber(0));
}
function Lt({
  scope: e,
  autoTopUpEnabled: n,
  fallbackToExternal: r = !0,
  source: a,
  email: o,
  quantity: s,
  onOpenChange: c,
  postCreditPurchaseAction: l,
  statsigClient: u,
  tryOpenEmbeddedCreditCheckout: d,
}) {
  let f = it(s);
  if (Le({ browser: !0 }) && l == null) {
    let { returnLocation: r } = xe(window.location.href),
      o = new URLSearchParams({
        quantity: f,
        source: `codex_app_embedded`,
        return_to: r.pathname + r.search + r.hash,
      });
    return (
      n === !1 && o.set(`auto_top_up_enabled`, `false`),
      I(e, `/codex/purchase/credits?${o}`)
        ? (t(e, i, { creditQuantity: B(f), source: a }), Se(e), c(!1), !0)
        : !1
    );
  }
  return d({ autoTopUpEnabled: n, postCreditPurchaseAction: l, quantity: f })
    ? (t(e, i, { creditQuantity: B(f), source: a }), Se(e), c(!1), !0)
    : r
      ? (t(e, i, { creditQuantity: B(f), source: a }),
        Se(e),
        Ye({
          href: _e({
            loginHint: o,
            statsigClient: u,
            url: Ie(f, { autoTopUpEnabled: n }),
          }),
          initiator: `open_in_browser_bridge`,
        }),
        c(!1),
        !0)
      : !1;
}
function Rt({ scope: e, intl: t, intent: n, kind: r }) {
  let i;
  switch (n) {
    case `enable`:
      i =
        r === `success`
          ? t.formatMessage({
              id: `settings.usage.creditReload.autoReload.enable.success`,
              defaultMessage: `Enabled auto-reload`,
              description: `Toast shown when enabling auto reload succeeds`,
            })
          : t.formatMessage({
              id: `settings.usage.creditReload.autoReload.enable.error`,
              defaultMessage: `Failed to enable auto-reload`,
              description: `Toast shown when enabling auto reload fails`,
            });
      break;
    case `update`:
      i =
        r === `success`
          ? t.formatMessage({
              id: `settings.usage.creditReload.autoReload.update.success`,
              defaultMessage: `Updated auto-reload settings`,
              description: `Toast shown when updating auto reload succeeds`,
            })
          : t.formatMessage({
              id: `settings.usage.creditReload.autoReload.update.error`,
              defaultMessage: `Failed to update auto-reload`,
              description: `Toast shown when updating auto reload fails`,
            });
      break;
    case `disable`:
      i =
        r === `success`
          ? t.formatMessage({
              id: `settings.usage.creditReload.autoReload.disable.success`,
              defaultMessage: `Disabled auto-reload`,
              description: `Toast shown when disabling auto reload succeeds`,
            })
          : t.formatMessage({
              id: `settings.usage.creditReload.autoReload.disable.error`,
              defaultMessage: `Failed to disable auto-reload`,
              description: `Toast shown when disabling auto reload fails`,
            });
  }
  if (r === `success`) {
    e.get(re).success(i, Ht);
    return;
  }
  e.get(re).danger(i, {
    ...Ht,
    errorAnalytics: { toastId: `dialogReadyContent.showAutoReloadSaveToast` },
  });
}
function zt(e) {
  let t = it(e);
  return $e.some((e) => String(e) === t);
}
function Bt(e) {
  let t = (0, Vt.c)(21),
    {
      dialogDescriptionId: n,
      screenReaderTitle: r,
      screenReaderDescription: i,
      headerTitle: a,
      headerSubtitle: s,
      footer: c,
      onSubmit: l,
      children: d,
    } = e,
    f;
  t[0] === l
    ? (f = t[1])
    : ((f = (e) => {
        (e.preventDefault(), l());
      }),
      (t[0] = l),
      (t[1] = f));
  let p;
  t[2] === r
    ? (p = t[3])
    : ((p = (0, Y.jsx)(N, {
        asChild: !0,
        children: (0, Y.jsx)(`h2`, { className: `sr-only`, children: r }),
      })),
      (t[2] = r),
      (t[3] = p));
  let m;
  t[4] !== n || t[5] !== i
    ? ((m = (0, Y.jsx)(`div`, { id: n, className: `sr-only`, children: i })),
      (t[4] = n),
      (t[5] = i),
      (t[6] = m))
    : (m = t[6]);
  let h;
  t[7] !== s || t[8] !== a
    ? ((h = (0, Y.jsx)(o, { title: a, subtitle: s })),
      (t[7] = s),
      (t[8] = a),
      (t[9] = h))
    : (h = t[9]);
  let g;
  t[10] !== p || t[11] !== m || t[12] !== h
    ? ((g = (0, Y.jsxs)(u, { children: [p, m, h] })),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h),
      (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] === c
    ? (_ = t[15])
    : ((_ = (0, Y.jsx)(u, { className: `pt-4`, children: c })),
      (t[14] = c),
      (t[15] = _));
  let v;
  return (
    t[16] !== d || t[17] !== f || t[18] !== g || t[19] !== _
      ? ((v = (0, Y.jsxs)(w, { as: `form`, onSubmit: f, children: [g, d, _] })),
        (t[16] = d),
        (t[17] = f),
        (t[18] = g),
        (t[19] = _),
        (t[20] = v))
      : (v = t[20]),
    v
  );
}
var Vt, J, Y, Ht, Ut, X;
function Wt() {
  return (Wt = e(() => {
    ((Vt = de()),
      b(),
      p(),
      ie(),
      F(),
      (J = oe()),
      h(),
      z(),
      _(),
      U(),
      g(),
      H(),
      V(),
      D(),
      Ue(),
      te(),
      Pe(),
      Me(),
      O(),
      l(),
      s(),
      Ke(),
      j(),
      L(),
      ye(),
      ct(),
      St(),
      vt(),
      _t(),
      Je(),
      st(),
      (Y = P()),
      (Ht = { duration: 3 }),
      (Ut = `https://help.openai.com/en/articles/20001106-codex-rate-card`),
      (X = `min-w-[88px] justify-center`));
  }))();
}
function Gt(e) {
  let t = (0, qt.c)(33),
    n = (0, Jt.useId)(),
    r = e.state === `loading` || e.state === `error`,
    i =
      !r &&
      e.variant === `setup-auto-reload` &&
      !e.serverState.isEnabled &&
      e.isDiscountOfferPending &&
      e.discountOffer == null,
    a =
      !r &&
      e.variant !== `one-time-purchase` &&
      (e.enableAutoTopUpMutation.isPending ||
        e.updateAutoTopUpMutation.isPending ||
        e.disableAutoTopUpMutation.isPending),
    o;
  if (r) {
    let r = e.state === `error` ? e.onRetry : void 0,
      i;
    t[0] === e
      ? (i = t[1])
      : ((i = () => {
          e.onOpenChange(!1);
        }),
        (t[0] = e),
        (t[1] = i));
    let a;
    (t[2] !== n ||
    t[3] !== e.state ||
    t[4] !== e.variant ||
    t[5] !== r ||
    t[6] !== i
      ? ((a = (0, Q.jsx)(Z, {
          variant: e.variant,
          state: e.state,
          dialogDescriptionId: n,
          onRetry: r,
          onClose: i,
        })),
        (t[2] = n),
        (t[3] = e.state),
        (t[4] = e.variant),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
      (o = a));
  } else if (i) {
    let r;
    t[8] === e
      ? (r = t[9])
      : ((r = () => {
          e.onOpenChange(!1);
        }),
        (t[8] = e),
        (t[9] = r));
    let i;
    (t[10] !== n || t[11] !== e.variant || t[12] !== r
      ? ((i = (0, Q.jsx)(Z, {
          variant: e.variant,
          state: `loading`,
          dialogDescriptionId: n,
          onClose: r,
        })),
        (t[10] = n),
        (t[11] = e.variant),
        (t[12] = r),
        (t[13] = i))
      : (i = t[13]),
      (o = i));
  } else if (e.variant === `one-time-purchase`) {
    let r;
    (t[14] !== n || t[15] !== e
      ? ((r = (0, Q.jsx)(Ct, { ...e, dialogDescriptionId: n })),
        (t[14] = n),
        (t[15] = e),
        (t[16] = r))
      : (r = t[16]),
      (o = r));
  } else {
    let r =
        e.variant === `setup-auto-reload`
          ? e.discountOffer?.auto_reload == null
            ? `without-auto-reload-offer`
            : `with-auto-reload-offer`
          : void 0,
      i;
    (t[17] !== n || t[18] !== e || t[19] !== r
      ? ((i = (0, Q.jsx)(Tt, { ...e, dialogDescriptionId: n }, r)),
        (t[17] = n),
        (t[18] = e),
        (t[19] = r),
        (t[20] = i))
      : (i = t[20]),
      (o = i));
  }
  let s;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Q.jsx)(m, {
        id: `settings.usage.creditReload.close`,
        defaultMessage: `Close`,
        description: `Accessible label for closing the credit reload dialog`,
      })),
      (t[21] = s))
    : (s = t[21]);
  let c;
  t[22] === n
    ? (c = t[23])
    : ((c = { "aria-describedby": n, onOpenAutoFocus: Kt }),
      (t[22] = n),
      (t[23] = c));
  let l;
  t[24] !== a || t[25] !== e
    ? ((l = (t) => {
        (!a || t) && e.onOpenChange(t);
      }),
      (t[24] = a),
      (t[25] = e),
      (t[26] = l))
    : (l = t[26]);
  let u;
  return (
    t[27] !== o || t[28] !== a || t[29] !== e.open || t[30] !== c || t[31] !== l
      ? ((u = (0, Q.jsx)(ae, {
          open: e.open,
          size: `default`,
          contentClassName: `w-[580px] max-w-[calc(100vw-2rem)]`,
          dialogCloseClassName: `top-[22px]`,
          dialogCloseLabel: s,
          contentProps: c,
          shouldIgnoreClickOutside: a,
          onOpenChange: l,
          children: o,
        })),
        (t[27] = o),
        (t[28] = a),
        (t[29] = e.open),
        (t[30] = c),
        (t[31] = l),
        (t[32] = u))
      : (u = t[32]),
    u
  );
}
function Kt(e) {
  e.preventDefault();
}
function Z(e) {
  let t = (0, qt.c)(31),
    {
      variant: n,
      state: r,
      dialogDescriptionId: i,
      onRetry: a,
      onClose: s,
    } = e,
    c;
  t[0] === n
    ? (c = t[1])
    : ((c =
        n === `one-time-purchase`
          ? (0, Q.jsx)(m, {
              id: `settings.usage.creditReload.oneTimePurchase.title`,
              defaultMessage: `One time credit purchase`,
              description: `Title for the one time credit purchase modal`,
            })
          : n === `setup-auto-reload`
            ? (0, Q.jsx)(m, {
                id: `settings.usage.creditReload.autoReload.setup.title`,
                defaultMessage: `Set up auto-reload`,
                description: `Title for the auto reload setup modal`,
              })
            : n === `manage-auto-reload`
              ? (0, Q.jsx)(m, {
                  id: `settings.usage.creditReload.autoReload.manage.title`,
                  defaultMessage: `Manage auto-reload`,
                  description: `Title for the auto reload management modal`,
                })
              : (0, Q.jsx)(m, {
                  id: `settings.usage.creditReload.addCredits.title`,
                  defaultMessage: `Add credits`,
                  description: `Title for the add credits modal`,
                })),
      (t[0] = n),
      (t[1] = c));
  let l = c,
    d;
  t[2] === l
    ? (d = t[3])
    : ((d = (0, Q.jsx)(N, {
        asChild: !0,
        children: (0, Q.jsx)(`h2`, { className: `sr-only`, children: l }),
      })),
      (t[2] = l),
      (t[3] = d));
  let p;
  t[4] === n
    ? (p = t[5])
    : ((p =
        n === `one-time-purchase`
          ? (0, Q.jsx)(m, {
              id: `settings.usage.creditReload.oneTimePurchase.screenReaderDescription`,
              defaultMessage: `Purchase credits so you can continue using Codex if your usage runs out. View rate card`,
              description: `Screen reader description for the one time credit purchase modal`,
            })
          : n === `add-credits`
            ? (0, Q.jsx)(m, {
                id: `settings.usage.creditReload.addCredits.screenReaderDescription`,
                defaultMessage: `Credits power Codex. Valid for 12 months. View rate card`,
                description: `Screen reader description for the add credits modal`,
              })
            : (0, Q.jsx)(m, {
                id: `settings.usage.creditReload.autoReload.modalDescription`,
                defaultMessage: `Automatically add credits when your balance runs low`,
                description: `Description for the automatic reload modal`,
              })),
      (t[4] = n),
      (t[5] = p));
  let h;
  t[6] !== i || t[7] !== p
    ? ((h = (0, Q.jsx)(`p`, { id: i, className: `sr-only`, children: p })),
      (t[6] = i),
      (t[7] = p),
      (t[8] = h))
    : (h = t[8]);
  let g = r === `loading` ? `status` : void 0,
    _;
  t[9] === r
    ? (_ = t[10])
    : ((_ =
        r === `error`
          ? (0, Q.jsx)(m, {
              id: `settings.usage.creditReload.load.error`,
              defaultMessage: `Could not load credit settings`,
              description: `Error shown when the combined credit reload dialog cannot load`,
            })
          : (0, Q.jsx)(m, {
              id: `settings.usage.creditReload.load.loading`,
              defaultMessage: `Loading credit settings…`,
              description: `Loading label shown while the combined credit reload dialog loads`,
            })),
      (t[9] = r),
      (t[10] = _));
  let v;
  t[11] !== _ || t[12] !== l
    ? ((v = (0, Q.jsx)(o, { title: l, subtitle: _ })),
      (t[11] = _),
      (t[12] = l),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] !== g || t[15] !== v
    ? ((y = (0, Q.jsx)(u, {
        children: (0, Q.jsx)(`div`, { role: g, children: v }),
      })),
      (t[14] = g),
      (t[15] = v),
      (t[16] = y))
    : (y = t[16]);
  let b;
  t[17] !== a || t[18] !== r
    ? ((b =
        r === `error` && a != null
          ? (0, Q.jsx)(f, {
              color: `outline`,
              onClick: a,
              children: (0, Q.jsx)(m, {
                id: `settings.usage.creditReload.load.retry`,
                defaultMessage: `Retry`,
                description: `Retry button for the combined credit reload dialog`,
              }),
            })
          : null),
      (t[17] = a),
      (t[18] = r),
      (t[19] = b))
    : (b = t[19]);
  let x;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Q.jsx)(m, {
        id: `settings.usage.creditReload.load.cancel`,
        defaultMessage: `Cancel`,
        description: `Button label to close the combined credit reload dialog`,
      })),
      (t[20] = x))
    : (x = t[20]);
  let ee;
  t[21] === s
    ? (ee = t[22])
    : ((ee = (0, Q.jsx)(f, { color: `outline`, onClick: s, children: x })),
      (t[21] = s),
      (t[22] = ee));
  let S;
  t[23] !== ee || t[24] !== b
    ? ((S = (0, Q.jsx)(u, {
        className: `pt-4`,
        children: (0, Q.jsxs)(E, { expandSingleButton: !1, children: [b, ee] }),
      })),
      (t[23] = ee),
      (t[24] = b),
      (t[25] = S))
    : (S = t[25]);
  let C;
  return (
    t[26] !== S || t[27] !== d || t[28] !== h || t[29] !== y
      ? ((C = (0, Q.jsxs)(w, { children: [d, h, y, S] })),
        (t[26] = S),
        (t[27] = d),
        (t[28] = h),
        (t[29] = y),
        (t[30] = C))
      : (C = t[30]),
    C
  );
}
var qt, Jt, Q;
function Yt() {
  return (Yt = e(() => {
    ((qt = de()), (Jt = oe()), h(), g(), V(), D(), Wt(), (Q = P()));
  }))();
}
function Xt(e) {
  let t = (0, Zt.c)(82),
    { onClose: n, source: i, variant: a } = e,
    { accountId: o, authMethod: s, userId: c } = r(),
    { data: l } = Ze(),
    u = le(),
    { data: d } = me(fe),
    f = a !== `one-time-purchase`,
    p;
  t[0] === f ? (p = t[1]) : ((p = { enabled: f }), (t[0] = f), (t[1] = p));
  let { data: m, isError: h, refetch: g } = ke(p),
    _ = a !== `one-time-purchase`,
    v;
  t[2] === _ ? (v = t[3]) : ((v = { enabled: _ }), (t[2] = _), (t[3] = v));
  let { data: y, isPending: b } = Ce(v),
    x =
      (y?.payment_methods.length ?? 0) > 0 ||
      (l?.plan_type === ue.FREE && y?.default_payment_method_id != null),
    ee = a === `setup-auto-reload` && m?.isEnabled === !1 && x,
    S;
  t[4] !== o || t[5] !== s || t[6] !== ee || t[7] !== c
    ? ((S = at({ accountId: o, authMethod: s, enabled: ee, userId: c })),
      (t[4] = o),
      (t[5] = s),
      (t[6] = ee),
      (t[7] = c),
      (t[8] = S))
    : (S = t[8]);
  let { data: C, isError: te, isFetching: w, isSuccess: T, refetch: E } = M(S),
    ne;
  t[9] === i ? (ne = t[10]) : ((ne = Qe(i)), (t[9] = i), (t[10] = ne));
  let re;
  t[11] === ne
    ? (re = t[12])
    : ((re = { analyticsSurface: ne }), (t[11] = ne), (t[12] = re));
  let {
      enableAutoTopUpMutation: D,
      updateAutoTopUpMutation: ie,
      disableAutoTopUpMutation: O,
    } = De(re),
    ae;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = { enabled: !0 }), (t[13] = ae))
    : (ae = t[13]);
  let { data: k, isPending: A, isError: oe, refetch: j } = Ge(ae),
    N;
  t[14] !== k || t[15] !== A || t[16] !== u
    ? ((N = A ? void 0 : (k ?? u.getContext().user?.country ?? null)),
      (t[14] = k),
      (t[15] = A),
      (t[16] = u),
      (t[17] = N))
    : (N = t[17]);
  let P = N,
    F;
  t[18] === P
    ? (F = t[19])
    : ((F = { billingCurrency: P, enabled: !0 }), (t[18] = P), (t[19] = F));
  let { data: I, isPending: L, isError: R, refetch: se } = Ee(F),
    ce = A || L,
    z;
  t[20] !== j || t[21] !== se
    ? ((z = () => {
        (j(), se());
      }),
      (t[20] = j),
      (t[21] = se),
      (t[22] = z))
    : (z = t[22]);
  let B = z,
    de;
  t[23] === n
    ? (de = t[24])
    : ((de = (e) => {
        e || n();
      }),
      (t[23] = n),
      (t[24] = de));
  let V = de;
  if (a === `one-time-purchase`) {
    if (ce) {
      let e;
      return (
        t[25] !== V || t[26] !== i || t[27] !== a
          ? ((e = (0, $.jsx)(Gt, {
              open: !0,
              source: i,
              variant: a,
              state: `loading`,
              onOpenChange: V,
            })),
            (t[25] = V),
            (t[26] = i),
            (t[27] = a),
            (t[28] = e))
          : (e = t[28]),
        e
      );
    }
    if (oe || R || P == null || I == null) {
      let e;
      return (
        t[29] !== V || t[30] !== B || t[31] !== i || t[32] !== a
          ? ((e = (0, $.jsx)(Gt, {
              open: !0,
              source: i,
              variant: a,
              state: `error`,
              onRetry: B,
              onOpenChange: V,
            })),
            (t[29] = V),
            (t[30] = B),
            (t[31] = i),
            (t[32] = a),
            (t[33] = e))
          : (e = t[33]),
        e
      );
    }
    let e = d?.credits ?? null,
      n;
    return (
      t[34] !== I || t[35] !== V || t[36] !== i || t[37] !== e || t[38] !== a
        ? ((n = (0, $.jsx)(Gt, {
            open: !0,
            source: i,
            variant: a,
            creditDetails: e,
            pricingInfo: I,
            onOpenChange: V,
          })),
          (t[34] = I),
          (t[35] = V),
          (t[36] = i),
          (t[37] = e),
          (t[38] = a),
          (t[39] = n))
        : (n = t[39]),
      n
    );
  }
  if (ce || b) {
    let e;
    return (
      t[40] !== V || t[41] !== i || t[42] !== a
        ? ((e = (0, $.jsx)(Gt, {
            open: !0,
            source: i,
            variant: a,
            state: `loading`,
            onOpenChange: V,
          })),
          (t[40] = V),
          (t[41] = i),
          (t[42] = a),
          (t[43] = e))
        : (e = t[43]),
      e
    );
  }
  if (oe || R || P == null || I == null) {
    let e;
    return (
      t[44] !== V || t[45] !== B || t[46] !== i || t[47] !== a
        ? ((e = (0, $.jsx)(Gt, {
            open: !0,
            source: i,
            variant: a,
            state: `error`,
            onRetry: B,
            onOpenChange: V,
          })),
          (t[44] = V),
          (t[45] = B),
          (t[46] = i),
          (t[47] = a),
          (t[48] = e))
        : (e = t[48]),
      e
    );
  }
  if (
    qe({
      autoTopUpSettings: m,
      hasPaymentMethod: x,
      isManageAutoReload: a === `manage-auto-reload`,
    })
  ) {
    let e = d?.credits ?? null,
      n;
    return (
      t[49] !== I || t[50] !== V || t[51] !== i || t[52] !== e
        ? ((n = (0, $.jsx)(Gt, {
            open: !0,
            source: i,
            variant: `one-time-purchase`,
            creditDetails: e,
            pricingInfo: I,
            onOpenChange: V,
          })),
          (t[49] = I),
          (t[50] = V),
          (t[51] = i),
          (t[52] = e),
          (t[53] = n))
        : (n = t[53]),
      n
    );
  }
  if (m == null) {
    let e;
    return (
      t[54] !== V || t[55] !== h || t[56] !== g || t[57] !== i || t[58] !== a
        ? ((e = h
            ? (0, $.jsx)(Gt, {
                open: !0,
                source: i,
                variant: a,
                state: `error`,
                onRetry: () => {
                  g();
                },
                onOpenChange: V,
              })
            : (0, $.jsx)(Gt, {
                open: !0,
                source: i,
                variant: a,
                state: `loading`,
                onOpenChange: V,
              })),
          (t[54] = V),
          (t[55] = h),
          (t[56] = g),
          (t[57] = i),
          (t[58] = a),
          (t[59] = e))
        : (e = t[59]),
      e
    );
  }
  if (a === `add-credits` && m.isEnabled) {
    let e = d?.credits ?? null,
      n;
    return (
      t[60] !== I || t[61] !== V || t[62] !== i || t[63] !== e
        ? ((n = (0, $.jsx)(Gt, {
            open: !0,
            source: i,
            variant: `one-time-purchase`,
            creditDetails: e,
            pricingInfo: I,
            onOpenChange: V,
          })),
          (t[60] = I),
          (t[61] = V),
          (t[62] = i),
          (t[63] = e),
          (t[64] = n))
        : (n = t[64]),
      n
    );
  }
  let pe = m.isEnabled ? null : (C ?? null),
    he = a === `setup-auto-reload` && !m.isEnabled && !T && !te,
    H = !m.isEnabled && te,
    ge = d?.credits ?? null,
    _e;
  t[65] === E
    ? (_e = t[66])
    : ((_e = () => {
        E();
      }),
      (t[65] = E),
      (t[66] = _e));
  let U;
  return (
    t[67] !== I ||
    t[68] !== m ||
    t[69] !== O ||
    t[70] !== D ||
    t[71] !== V ||
    t[72] !== w ||
    t[73] !== i ||
    t[74] !== pe ||
    t[75] !== he ||
    t[76] !== H ||
    t[77] !== ge ||
    t[78] !== _e ||
    t[79] !== ie ||
    t[80] !== a
      ? ((U = (0, $.jsx)(Gt, {
          open: !0,
          source: i,
          variant: a,
          serverState: m,
          discountOffer: pe,
          isDiscountOfferPending: he,
          isDiscountOfferError: H,
          isDiscountOfferFetching: w,
          creditDetails: ge,
          pricingInfo: I,
          enableAutoTopUpMutation: D,
          updateAutoTopUpMutation: ie,
          disableAutoTopUpMutation: O,
          onRetryDiscountOffer: _e,
          onOpenChange: V,
        })),
        (t[67] = I),
        (t[68] = m),
        (t[69] = O),
        (t[70] = D),
        (t[71] = V),
        (t[72] = w),
        (t[73] = i),
        (t[74] = pe),
        (t[75] = he),
        (t[76] = H),
        (t[77] = ge),
        (t[78] = _e),
        (t[79] = ie),
        (t[80] = a),
        (t[81] = U))
      : (U = t[81]),
    U
  );
}
var Zt, $;
function Qt() {
  return (Qt = e(() => {
    ((Zt = de()),
      pe(),
      F(),
      _(),
      U(),
      Pe(),
      R(),
      s(),
      L(),
      ye(),
      Yt(),
      ($ = P()));
  }))();
}
Qt();
export { Xt as CreditReloadDialogHost };
//# sourceMappingURL=dialog-host-e6bdb608409d.js.map
