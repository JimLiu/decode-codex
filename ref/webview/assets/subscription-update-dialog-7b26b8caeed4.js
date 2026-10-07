import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  Hcn as r,
  KS as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  Rin as l,
  US as u,
  Ucn as d,
  WS as f,
  YS as p,
  ZS as m,
  eC as h,
  eln as g,
  iOt as _,
  sMt as v,
  sfn as y,
  tC as b,
} from "./app-shared-122c56612a72.js";
import { Cwt as x } from "./app-initial-69cd8dbddec5.js";
import {
  S as ee,
  r as S,
  s as te,
  t as ne,
  x as C,
  y as w,
} from "./plan-names-c0397f7cf7f2.js";
import { n as re } from "./pricing-889ac3693bce.js";
import { n as ie, r as T } from "./subscription-update-plan-c4639aa28585.js";
import { i as E, n as ae, r as oe } from "./offer-notice-493b50c42cb0.js";
function D(e) {
  let s = (0, ue.c)(164),
    {
      confirmButtonLabel: c,
      disableConfirm: d,
      error: p,
      isUpdating: g,
      onBack: _,
      onCancel: y,
      onConfirm: b,
      onGoToWeb: x,
      onOpenChange: S,
      onShown: C,
      paymentMethodControls: w,
      pricingInfo: T,
      scheduledPrice: E,
      subscriptionUpdate: D,
    } = e,
    A = d !== void 0 && d,
    j = l(),
    M = D.kind === `scheduled_downgrade`,
    de = D.kind !== `saved_card_upgrade`,
    N;
  s[0] !== A || s[1] !== g || s[2] !== b
    ? ((N = (e) => {
        (e.preventDefault(), !g && !A && b());
      }),
      (s[0] = A),
      (s[1] = g),
      (s[2] = b),
      (s[3] = N))
    : (N = s[3]);
  let fe = N,
    P,
    F,
    I;
  if (`renewal` in D) {
    P = null;
    let e;
    (s[4] === D.renewal
      ? (e = s[5])
      : ((e = (0, k.jsx)(ae, { ...D.renewal })),
        (s[4] = D.renewal),
        (s[5] = e)),
      (F = e));
    let t;
    (s[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, k.jsx)(o, {
          id: `planRenewalModal.confirm`,
          defaultMessage: `Confirm`,
          description: `Plan renewal modal confirm button`,
        })),
        (s[6] = t))
      : (t = s[6]),
      (I = t));
  } else if (D.kind === `saved_card_upgrade`) {
    let { preview: e } = D,
      t = D.upgrade?.promoCampaign === te,
      n,
      i,
      a,
      c,
      l;
    if (
      s[7] !== j ||
      s[8] !== t ||
      s[9] !== e.currency ||
      s[10] !== e.positive_line_item_total ||
      s[11] !== e.renewal_date ||
      s[12] !== T ||
      s[13] !== D.fullyCoveredByWallet ||
      s[14] !== D.minorUnitExponent ||
      s[15] !== D.paymentMethod?.card_brand ||
      s[16] !== D.paymentMethod?.card_last4 ||
      s[17] !== D.promotionDisclaimer ||
      s[18] !== D.updatedPlan
    ) {
      let r =
          t && T != null
            ? re({
                intl: j,
                amount: T.monthlyAmounts.plus,
                currencyCode: T.currencyCode,
                minorUnitExponent: T.minorUnitExponent,
              })
            : null,
        u;
      s[25] === D.updatedPlan
        ? (u = s[26])
        : ((u = ie(D.updatedPlan)), (s[25] = D.updatedPlan), (s[26] = u));
      let d = u;
      if (
        s[27] !== D.paymentMethod?.card_brand ||
        s[28] !== D.paymentMethod?.card_last4
      ) {
        let e = D.paymentMethod?.card_brand?.trim() ?? ``,
          t;
        s[30] === D.paymentMethod?.card_last4
          ? (t = s[31])
          : ((t = D.paymentMethod?.card_last4?.trim() ?? ``),
            (s[30] = D.paymentMethod?.card_last4),
            (s[31] = t));
        let r = t;
        ((n = e),
          e && r ? (n = `${e.toUpperCase()} *${r}`) : r && (n = `*${r}`),
          (s[27] = D.paymentMethod?.card_brand),
          (s[28] = D.paymentMethod?.card_last4),
          (s[29] = n));
      } else n = s[29];
      let f;
      (s[32] !== t ||
      s[33] !== D.fullyCoveredByWallet ||
      s[34] !== D.promotionDisclaimer ||
      s[35] !== d
        ? ((f =
            t || D.fullyCoveredByWallet || D.promotionDisclaimer != null
              ? null
              : (0, k.jsx)(o, {
                  id: `settings.usage.pricingPlanPage.savedCardUpgrade.description.numberedTiers`,
                  defaultMessage: `You're upgrading to ChatGPT {targetPlan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}. This will charge your saved payment method`,
                  description: `Description for a saved-card plan upgrade. targetPlan is the canonical plan type; the Pro tier names are Pro 100, Pro 200, and Pro 500. Pro, Go, Plus, and ChatGPT are product names. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
                  values: { targetPlan: d },
                })),
          (s[32] = t),
          (s[33] = D.fullyCoveredByWallet),
          (s[34] = D.promotionDisclaimer),
          (s[35] = d),
          (s[36] = f))
        : (f = s[36]),
        (P = f),
        (c = `flex flex-col text-sm`));
      let p;
      s[37] === d
        ? (p = s[38])
        : ((p = (0, k.jsx)(o, { ...ne.targetPlan, values: { plan: d } })),
          (s[37] = d),
          (s[38] = p));
      let m;
      s[39] !== j ||
      s[40] !== e.currency ||
      s[41] !== e.positive_line_item_total ||
      s[42] !== D.minorUnitExponent
        ? ((m = O(
            j,
            e.positive_line_item_total,
            e.currency,
            D.minorUnitExponent,
          )),
          (s[39] = j),
          (s[40] = e.currency),
          (s[41] = e.positive_line_item_total),
          (s[42] = D.minorUnitExponent),
          (s[43] = m))
        : (m = s[43]);
      let h;
      (s[44] === m
        ? (h = s[45])
        : ((h = (0, k.jsx)(`span`, { children: m })), (s[44] = m), (s[45] = h)),
        s[46] !== h || s[47] !== p
          ? ((l = (0, k.jsxs)(`div`, {
              className: `flex justify-between gap-4 font-semibold`,
              children: [p, h],
            })),
            (s[46] = h),
            (s[47] = p),
            (s[48] = l))
          : (l = s[48]),
        (i = `mt-0.5 text-xs text-secondary`),
        (a =
          D.promotionDisclaimer ??
          (t && r != null && e.renewal_date != null
            ? (0, k.jsx)(o, {
                ...ee.goToPlusNativeTrialBillingCycle,
                values: {
                  currencyCode: e.currency.toUpperCase(),
                  currencySign: r.parts.find(le)?.value ?? ``,
                  planCost: r.parts.filter(ce).map(se).join(``).trim(),
                  renewalDateFormatted: j.formatDate(e.renewal_date, {
                    year: `numeric`,
                    month: `long`,
                    day: `numeric`,
                    timeZone: `UTC`,
                  }),
                },
              })
            : (0, k.jsx)(o, {
                id: `settings.usage.pricingPlanPage.subscriptionUpdate.billingCycle`,
                defaultMessage: `Billed monthly, starting today`,
                description: `Billing cycle information in the Pro upgrade dialog`,
              }))),
        (s[7] = j),
        (s[8] = t),
        (s[9] = e.currency),
        (s[10] = e.positive_line_item_total),
        (s[11] = e.renewal_date),
        (s[12] = T),
        (s[13] = D.fullyCoveredByWallet),
        (s[14] = D.minorUnitExponent),
        (s[15] = D.paymentMethod?.card_brand),
        (s[16] = D.paymentMethod?.card_last4),
        (s[17] = D.promotionDisclaimer),
        (s[18] = D.updatedPlan),
        (s[19] = n),
        (s[20] = i),
        (s[21] = a),
        (s[22] = c),
        (s[23] = l),
        (s[24] = P));
    } else
      ((n = s[19]),
        (i = s[20]),
        (a = s[21]),
        (c = s[22]),
        (l = s[23]),
        (P = s[24]));
    let u;
    s[49] !== i || s[50] !== a
      ? ((u = (0, k.jsx)(`span`, { className: i, children: a })),
        (s[49] = i),
        (s[50] = a),
        (s[51] = u))
      : (u = s[51]);
    let d;
    s[52] !== j ||
    s[53] !== e.currency ||
    s[54] !== e.negative_line_item_total ||
    s[55] !== D.minorUnitExponent
      ? ((d =
          e.negative_line_item_total === 0
            ? null
            : (0, k.jsxs)(`div`, {
                className: `mt-4`,
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `flex justify-between gap-4 font-semibold`,
                    children: [
                      (0, k.jsx)(o, {
                        id: `settings.usage.pricingPlanPage.subscriptionUpdate.adjustment`,
                        defaultMessage: `Adjustment`,
                        description: `Label for the prorated credit deducted from the new subscription price in the plan-upgrade confirmation dialog`,
                      }),
                      (0, k.jsx)(`span`, {
                        children: O(
                          j,
                          e.negative_line_item_total,
                          e.currency,
                          D.minorUnitExponent,
                        ),
                      }),
                    ],
                  }),
                  (0, k.jsx)(`span`, {
                    className: `text-xs text-secondary`,
                    children: (0, k.jsx)(o, {
                      id: `settings.usage.pricingPlanPage.subscriptionUpdate.proratedCredit.currentSubscription`,
                      defaultMessage: `Prorated credit for the remainder of your current subscription`,
                      description: `Description below the adjustment amount in a plan-upgrade review, including after a past-due payment. Explains the credit for unused time on the current subscription. No placeholders.`,
                    }),
                  }),
                ],
              })),
        (s[52] = j),
        (s[53] = e.currency),
        (s[54] = e.negative_line_item_total),
        (s[55] = D.minorUnitExponent),
        (s[56] = d))
      : (d = s[56]);
    let f;
    s[57] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, k.jsx)(`hr`, { className: `my-4 border-default` })),
        (s[57] = f))
      : (f = s[57]);
    let p;
    s[58] !== j ||
    s[59] !== e.amount_due.amount_excluding_tax ||
    s[60] !== e.amount_due.tax_amount ||
    s[61] !== e.currency ||
    s[62] !== D.minorUnitExponent
      ? ((p =
          e.amount_due.tax_amount > 0
            ? (0, k.jsxs)(k.Fragment, {
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `flex justify-between gap-4`,
                    children: [
                      (0, k.jsx)(o, {
                        id: `settings.usage.pricingPlanPage.subscriptionUpdate.subtotal`,
                        defaultMessage: `Subtotal`,
                        description: `Subtotal in the Pro upgrade dialog`,
                      }),
                      (0, k.jsx)(`span`, {
                        children: O(
                          j,
                          e.amount_due.amount_excluding_tax,
                          e.currency,
                          D.minorUnitExponent,
                        ),
                      }),
                    ],
                  }),
                  (0, k.jsxs)(`div`, {
                    className: `mt-2 flex justify-between gap-4`,
                    children: [
                      (0, k.jsx)(o, {
                        id: `settings.usage.pricingPlanPage.subscriptionUpdate.tax`,
                        defaultMessage: `Tax`,
                        description: `Tax in the Pro upgrade dialog`,
                      }),
                      (0, k.jsx)(`span`, {
                        children: O(
                          j,
                          e.amount_due.tax_amount,
                          e.currency,
                          D.minorUnitExponent,
                        ),
                      }),
                    ],
                  }),
                ],
              })
            : null),
        (s[58] = j),
        (s[59] = e.amount_due.amount_excluding_tax),
        (s[60] = e.amount_due.tax_amount),
        (s[61] = e.currency),
        (s[62] = D.minorUnitExponent),
        (s[63] = p))
      : (p = s[63]);
    let m = e.amount_due.tax_amount > 0 && `mt-2`,
      h;
    s[64] === m
      ? (h = s[65])
      : ((h = r(`flex justify-between gap-4 font-semibold`, m)),
        (s[64] = m),
        (s[65] = h));
    let g;
    s[66] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((g = (0, k.jsx)(o, {
          id: `settings.usage.pricingPlanPage.subscriptionUpdate.totalDueToday`,
          defaultMessage: `Total due today`,
          description: `Total due today in the Pro upgrade dialog`,
        })),
        (s[66] = g))
      : (g = s[66]);
    let _;
    s[67] !== j ||
    s[68] !== e.amount_due.amount ||
    s[69] !== e.currency ||
    s[70] !== D.minorUnitExponent
      ? ((_ = O(j, e.amount_due.amount, e.currency, D.minorUnitExponent)),
        (s[67] = j),
        (s[68] = e.amount_due.amount),
        (s[69] = e.currency),
        (s[70] = D.minorUnitExponent),
        (s[71] = _))
      : (_ = s[71]);
    let v;
    s[72] === _
      ? (v = s[73])
      : ((v = (0, k.jsx)(`span`, { children: _ })), (s[72] = _), (s[73] = v));
    let y;
    s[74] !== h || s[75] !== v
      ? ((y = (0, k.jsxs)(`div`, { className: h, children: [g, v] })),
        (s[74] = h),
        (s[75] = v),
        (s[76] = y))
      : (y = s[76]);
    let b;
    s[77] === w
      ? (b = s[78])
      : ((b =
          w == null
            ? null
            : (0, k.jsxs)(k.Fragment, {
                children: [
                  (0, k.jsx)(`hr`, { className: `my-4 border-default` }),
                  w,
                ],
              })),
        (s[77] = w),
        (s[78] = b));
    let x;
    s[79] !== w ||
    s[80] !== n ||
    s[81] !== D.paymentMethod ||
    s[82] !== D.paymentMethodLabel
      ? ((x =
          w == null && (D.paymentMethod != null || D.paymentMethodLabel != null)
            ? (0, k.jsxs)(k.Fragment, {
                children: [
                  (0, k.jsx)(`hr`, { className: `my-4 border-default` }),
                  (0, k.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-4`,
                    children: [
                      (0, k.jsx)(`span`, {
                        className: `font-semibold`,
                        children: (0, k.jsx)(o, {
                          id: `settings.usage.pricingPlanPage.subscriptionUpdate.paymentMethod`,
                          defaultMessage: `Payment method`,
                          description: `Payment method label in the Pro upgrade dialog`,
                        }),
                      }),
                      (0, k.jsx)(`span`, {
                        className: `truncate text-secondary`,
                        children: D.paymentMethodLabel ?? n,
                      }),
                    ],
                  }),
                ],
              })
            : null),
        (s[79] = w),
        (s[80] = n),
        (s[81] = D.paymentMethod),
        (s[82] = D.paymentMethodLabel),
        (s[83] = x))
      : (x = s[83]);
    let S;
    (s[84] !== p ||
    s[85] !== y ||
    s[86] !== b ||
    s[87] !== x ||
    s[88] !== c ||
    s[89] !== l ||
    s[90] !== u ||
    s[91] !== d
      ? ((S = (0, k.jsxs)(`div`, {
          className: c,
          children: [l, u, d, f, p, y, b, x],
        })),
        (s[84] = p),
        (s[85] = y),
        (s[86] = b),
        (s[87] = x),
        (s[88] = c),
        (s[89] = l),
        (s[90] = u),
        (s[91] = d),
        (s[92] = S))
      : (S = s[92]),
      (F = S));
    let C;
    (s[93] === e.amount_due.amount
      ? (C = s[94])
      : ((C =
          e.amount_due.amount > 0
            ? (0, k.jsx)(o, {
                id: `settings.usage.pricingPlanPage.savedCardUpgrade.payNow`,
                defaultMessage: `Pay now`,
                description: `Button paying for a Pro upgrade using the saved payment method`,
              })
            : (0, k.jsx)(o, {
                id: `settings.usage.pricingPlanPage.savedCardUpgrade.confirm`,
                defaultMessage: `Confirm`,
                description: `Button confirming a Pro upgrade with no immediate payment due`,
              })),
        (s[93] = e.amount_due.amount),
        (s[94] = C)),
      (I = C));
  } else {
    let { preview: e } = D,
      t = e.renewal_date,
      n;
    s[95] === D.updatedPlan
      ? (n = s[96])
      : ((n = ie(D.updatedPlan)), (s[95] = D.updatedPlan), (s[96] = n));
    let r = n,
      i = D.currentPlan ?? (r === v.GO ? `plus` : `pro`),
      a;
    s[97] !== j || s[98] !== T || s[99] !== E || s[100] !== r
      ? ((a =
          E ??
          (T == null
            ? null
            : re({
                amount: T.monthlyAmounts[r] ?? null,
                currencyCode: T.currencyCode,
                intl: j,
                minorUnitExponent: T.minorUnitExponent,
              }))),
        (s[97] = j),
        (s[98] = T),
        (s[99] = E),
        (s[100] = r),
        (s[101] = a))
      : (a = s[101]);
    let c = a;
    P = null;
    let l;
    s[102] !== j || s[103] !== t
      ? ((l =
          t == null
            ? null
            : j.formatDate(t, {
                year: `numeric`,
                month: `long`,
                day: `numeric`,
              })),
        (s[102] = j),
        (s[103] = t),
        (s[104] = l))
      : (l = s[104]);
    let u = c?.currencyCodeLabel ?? null,
      d = c?.formatted ?? null,
      f;
    (s[105] !== i ||
    s[106] !== l ||
    s[107] !== u ||
    s[108] !== d ||
    s[109] !== r
      ? ((f = (0, k.jsx)(oe, {
          currentPlanType: i,
          planType: r,
          renewalDateFormatted: l,
          currencyCode: u,
          currencySign: ``,
          planCost: d,
        })),
        (s[105] = i),
        (s[106] = l),
        (s[107] = u),
        (s[108] = d),
        (s[109] = r),
        (s[110] = f))
      : (f = s[110]),
      (F = f));
    let p;
    (s[111] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((p = (0, k.jsx)(o, {
          id: `settings.usage.pricingPlanPage.proLiteDowngrade.confirm`,
          defaultMessage: `Confirm`,
          description: `Button confirming the reviewed scheduled plan downgrade`,
        })),
        (s[111] = p))
      : (p = s[111]),
      (I = p));
  }
  let L;
  s[112] === C
    ? (L = s[113])
    : ((L = { onOpenAutoFocus: C }), (s[112] = C), (s[113] = L));
  let pe = M ? `w-[500px]!` : void 0,
    R = de ? `chatgpt` : `default`,
    z = !g,
    B = M ? `chatgpt` : `default`,
    me = M ? `px-6 pb-6` : void 0,
    he = M ? `py-4` : void 0,
    ge = M ? `text-lg! font-medium!` : void 0,
    V;
  s[114] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, k.jsx)(h, {
        children: (0, k.jsx)(o, {
          id: `settings.usage.pricingPlanPage.subscriptionUpdate.title`,
          defaultMessage: `Confirm plan changes`,
          description: `Title for the Pro subscription update dialog`,
        }),
      })),
      (s[114] = V))
    : (V = s[114]);
  let H;
  s[115] === P
    ? (H = s[116])
    : ((H = P == null ? void 0 : (0, k.jsx)(t, { children: P })),
      (s[115] = P),
      (s[116] = H));
  let U;
  s[117] !== ge || s[118] !== H || s[119] !== he
    ? ((U = (0, k.jsx)(i, {
        children: (0, k.jsx)(n, {
          className: he,
          titleClassName: ge,
          title: V,
          subtitle: H,
        }),
      })),
      (s[117] = ge),
      (s[118] = H),
      (s[119] = he),
      (s[120] = U))
    : (U = s[120]);
  let _e = M ? `pt-0!` : void 0,
    W;
  s[121] !== F || s[122] !== _e
    ? ((W = (0, k.jsx)(i, { className: _e, children: F })),
      (s[121] = F),
      (s[122] = _e),
      (s[123] = W))
    : (W = s[123]);
  let G;
  s[124] === p
    ? (G = s[125])
    : ((G = p == null ? null : (0, k.jsx)(i, { children: p })),
      (s[124] = p),
      (s[125] = G));
  let ve = M ? `pt-8!` : void 0,
    ye = M ? `gap-2` : void 0,
    be = de ? `secondary` : `ghost`,
    xe = _ ?? y,
    K;
  s[126] === _
    ? (K = s[127])
    : ((K =
        _ == null
          ? (0, k.jsx)(o, {
              id: `settings.usage.pricingPlanPage.subscriptionUpdate.cancel`,
              defaultMessage: `Cancel`,
              description: `Button canceling a Pro subscription update`,
            })
          : (0, k.jsx)(o, {
              id: `settings.usage.pricingPlanPage.subscriptionUpdate.back`,
              defaultMessage: `Back`,
              description: `Returns to the retention offer without confirming the scheduled plan change.`,
            })),
      (s[126] = _),
      (s[127] = K));
  let q;
  s[128] !== g || s[129] !== be || s[130] !== xe || s[131] !== K
    ? ((q = (0, k.jsx)(a, {
        color: be,
        disabled: g,
        type: `button`,
        onClick: xe,
        children: K,
      })),
      (s[128] = g),
      (s[129] = be),
      (s[130] = xe),
      (s[131] = K),
      (s[132] = q))
    : (q = s[132]);
  let J;
  s[133] !== g || s[134] !== x || s[135] !== D.kind
    ? ((J =
        D.kind === `scheduled_downgrade` && x != null
          ? (0, k.jsx)(a, {
              color: `secondary`,
              disabled: g,
              type: `button`,
              onClick: x,
              children: (0, k.jsx)(o, {
                id: `settings.usage.pricingPlanPage.subscriptionUpdate.goToWeb`,
                defaultMessage: `Go to web`,
                description: `Button continuing a Pro subscription update on the web`,
              }),
            })
          : null),
      (s[133] = g),
      (s[134] = x),
      (s[135] = D.kind),
      (s[136] = J))
    : (J = s[136]);
  let Se = g || A,
    Ce = c ?? I,
    Y;
  s[137] !== g || s[138] !== Se || s[139] !== Ce
    ? ((Y = (0, k.jsx)(a, {
        color: `primary`,
        disabled: Se,
        loading: g,
        type: `submit`,
        children: Ce,
      })),
      (s[137] = g),
      (s[138] = Se),
      (s[139] = Ce),
      (s[140] = Y))
    : (Y = s[140]);
  let X;
  s[141] !== ye || s[142] !== q || s[143] !== J || s[144] !== Y
    ? ((X = (0, k.jsxs)(f, { className: ye, children: [q, J, Y] })),
      (s[141] = ye),
      (s[142] = q),
      (s[143] = J),
      (s[144] = Y),
      (s[145] = X))
    : (X = s[145]);
  let Z;
  s[146] !== ve || s[147] !== X
    ? ((Z = (0, k.jsx)(i, { className: ve, children: X })),
      (s[146] = ve),
      (s[147] = X),
      (s[148] = Z))
    : (Z = s[148]);
  let Q;
  s[149] !== fe ||
  s[150] !== U ||
  s[151] !== W ||
  s[152] !== G ||
  s[153] !== Z ||
  s[154] !== B ||
  s[155] !== me
    ? ((Q = (0, k.jsxs)(u, {
        as: `form`,
        size: `viewport`,
        variant: B,
        className: me,
        onSubmit: fe,
        children: [U, W, G, Z],
      })),
      (s[149] = fe),
      (s[150] = U),
      (s[151] = W),
      (s[152] = G),
      (s[153] = Z),
      (s[154] = B),
      (s[155] = me),
      (s[156] = Q))
    : (Q = s[156]);
  let $;
  return (
    s[157] !== S ||
    s[158] !== Q ||
    s[159] !== L ||
    s[160] !== pe ||
    s[161] !== R ||
    s[162] !== z
      ? (($ = (0, k.jsx)(m, {
          open: !0,
          contentProps: L,
          contentClassName: pe,
          variant: R,
          showDialogClose: z,
          size: `default`,
          onOpenChange: S,
          children: Q,
        })),
        (s[157] = S),
        (s[158] = Q),
        (s[159] = L),
        (s[160] = pe),
        (s[161] = R),
        (s[162] = z),
        (s[163] = $))
      : ($ = s[163]),
    $
  );
}
function se(e) {
  return e.value;
}
function ce(e) {
  return e.type !== `currency`;
}
function le(e) {
  return e.type === `currency`;
}
function O(e, t, n, r) {
  let i = n.toUpperCase();
  return x({
    intl: e,
    amount: t / 10 ** r,
    currencyCode: i,
    currencyFractionDigits: r,
  });
}
var ue, k;
function A() {
  return (A = e(() => {
    ((ue = y()),
      E(),
      S(),
      C(),
      w(),
      d(),
      s(),
      c(),
      b(),
      p(),
      _(),
      T(),
      (k = g()));
  }))();
}
export { A as n, D as t };
//# sourceMappingURL=subscription-update-dialog-7b26b8caeed4.js.map
