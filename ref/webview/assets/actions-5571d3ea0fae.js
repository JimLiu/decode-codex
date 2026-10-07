import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $i as r,
  $in as i,
  Bvt as a,
  Ein as o,
  FG as s,
  GJt as c,
  GS as l,
  Gvt as u,
  HMt as d,
  Hcn as f,
  KJt as p,
  KS as m,
  KT as h,
  LE as g,
  Ldn as _,
  ME as v,
  Nin as y,
  Oin as b,
  PE as x,
  PG as S,
  Qin as C,
  RE as w,
  Rdn as T,
  Rin as E,
  Stn as D,
  UMt as O,
  US as ee,
  Ucn as k,
  WMt as A,
  WS as te,
  Y5t as ne,
  YMt as j,
  YS as re,
  ZRt as ie,
  ZS as ae,
  _7t as M,
  _an as oe,
  _tt as se,
  bE as ce,
  cfn as le,
  eC as ue,
  eOt as de,
  ea as fe,
  eln as N,
  f7t as P,
  i7t as F,
  iOt as I,
  k7t as L,
  lOt as pe,
  m7t as me,
  qMt as he,
  qT as ge,
  rOt as _e,
  sMt as R,
  sfn as z,
  tC as B,
  uan as V,
  udn as ve,
  van as ye,
  vtt as H,
  xE as be,
  xtn as xe,
} from "./app-shared-122c56612a72.js";
import {
  $Ut as Se,
  C5 as Ce,
  CGt as we,
  Dtt as Te,
  HWt as Ee,
  ICt as De,
  M9 as Oe,
  Ott as ke,
  PCt as Ae,
  QUt as je,
  RSt as Me,
  TCt as Ne,
  Uln as Pe,
  VSt as Fe,
  Vln as Ie,
  _St as Le,
  aGt as Re,
  aWt as ze,
  awt as Be,
  cwt as Ve,
  eWt as He,
  eyn as Ue,
  fwt as We,
  lWt as Ge,
  oWt as Ke,
  p8t as qe,
  pwt as Je,
  sWt as Ye,
  swt as Xe,
  tyn as Ze,
  vSt as Qe,
  w5 as $e,
  wGt as et,
  x6t as tt,
  zSt as nt,
} from "./app-initial-69cd8dbddec5.js";
import {
  S as rt,
  _ as it,
  b as at,
  g as ot,
  n as st,
  p as ct,
  r as lt,
  x as ut,
  y as dt,
} from "./plan-names-c0397f7cf7f2.js";
import {
  $ as ft,
  G as pt,
  J as mt,
  K as ht,
  Q as gt,
  W as _t,
  X as vt,
  Y as U,
  Z as W,
  _t as yt,
  a as bt,
  at as xt,
  bt as St,
  ct as Ct,
  dt as wt,
  et as Tt,
  ft as Et,
  g as Dt,
  gt as Ot,
  ht as kt,
  i as At,
  it as jt,
  lt as Mt,
  mt as Nt,
  nt as Pt,
  o as Ft,
  ot as It,
  pt as Lt,
  q as Rt,
  r as zt,
  rt as Bt,
  s as Vt,
  st as Ht,
  t as Ut,
  tt as G,
  u as Wt,
  ut as Gt,
  vt as Kt,
  xt as qt,
  yt as Jt,
} from "./tax-4921d55430da.js";
import { n as Yt } from "./pricing-889ac3693bce.js";
import { r as Xt, t as Zt } from "./subscription-update-plan-c4639aa28585.js";
function Qt(e) {
  return e != null && `value` in e.discount ? e.discount.currency_code : void 0;
}
function $t(e, t) {
  let n = [];
  return (
    e === R.FREE &&
      n.push({
        action: `current`,
        highlighted: !1,
        id: `free`,
        targetPlan: R.FREE,
      }),
    n.push(
      {
        action: ze({ currentPlan: e, targetPlan: R.GO }),
        highlighted: !1,
        id: `go`,
        targetPlan: R.GO,
      },
      {
        action: ze({ currentPlan: e, targetPlan: R.PLUS }),
        highlighted: e === R.FREE || e === R.GO,
        id: `plus`,
        targetPlan: R.PLUS,
      },
      {
        action: ze({ currentPlan: e, targetPlan: t }),
        highlighted: e === R.PLUS,
        id: `pro`,
        targetPlan: t,
      },
    ),
    n
  );
}
function en(e, t) {
  return !t || e === R.PRO || e === R.PROLITE ? R.PRO : R.PROLITE;
}
function tn(e) {
  let t;
  switch (e) {
    case R.FREE:
      t = `free`;
      break;
    case R.GO:
      t = `go`;
      break;
    case R.PLUS:
      t = `plus`;
      break;
    case R.PROMAX:
    case R.PROLITE:
    case R.PRO:
      t = `pro`;
  }
  return { action: `current`, highlighted: !1, id: t, targetPlan: e };
}
function nn(e, t, n = `year`) {
  switch (t) {
    case R.GO:
    case R.FREE:
    case R.PLUS:
    case R.PROMAX:
    case R.PROLITE:
    case R.PRO:
      let r = Ke(e);
      return r == null ? null : Ye({ currentPlan: r.pricePlan, targetPlan: t });
    case R.SELF_SERVE_BUSINESS:
      let i = new URL(Se);
      return (i.searchParams.set(`price_interval`, n), i.href);
    case R.SELF_SERVE_BUSINESS_USAGE_BASED:
      return He;
  }
}
function rn(e, t) {
  return e == null ||
    t !== R.PLUS ||
    e.account.plan_type !== `plus` ||
    (e.account.structure ?? `personal`) !== `personal` ||
    (e.entitlement.has_active_subscription &&
      e.last_active_subscription.purchase_origin_platform ===
        `chatgpt_no_payment_trial`)
    ? !1
    : !(
        [`chatgptgoplan`, `chatgptprolite`, `chatgptpro`].includes(
          e.entitlement.subscription_plan ?? ``,
        ) &&
        e.eligible_offers?.offers?.some((e) => e.id === `chatgptplusplan`) ===
          !0
      );
}
function an() {
  return (an = e(() => {
    (I(), Ge());
  }))();
}
function on(e) {
  return [
    {
      label: sn.featureIncludedProducts,
      icon: e.chats,
      categories: [`advanced_intelligence`, `codex`],
    },
    {
      label: sn.featureAccessAcrossDevices,
      icon: e.globe,
      categories: [`codex`],
    },
    {
      label: sn.featureConnectedTools,
      icon: e.workWithApps,
      categories: [`apps_integrations`],
    },
    {
      label: sn.featureSecureWorkspace,
      icon: e.shieldLockThin,
      categories: [`workspace_admin`],
    },
    {
      label: sn.featureCentralizedBilling,
      icon: e.invoice,
      categories: [`workspace_admin`],
    },
    {
      label: sn.featureUsageControls,
      icon: e.currencyDollar,
      categories: [`workspace_admin`, `usage_messages`],
    },
    {
      label: sn.featureNoTrainingByDefault,
      icon: e.desktopBadge,
      categories: [`workspace_admin`],
    },
    {
      label: sn.featureWorkspaceAgents,
      icon: e.brainPro,
      categories: [`agents_research`, `apps_integrations`],
    },
    {
      label: sn.featureMixSeatTypes,
      icon: e.group,
      categories: [`workspace_admin`],
    },
  ];
}
var sn;
function cn() {
  return (cn = e(() => {
    sn = Oe({
      featureListHeading: {
        id: `pricing.businessPremium.features.heading`,
        defaultMessage: `Designed for workspaces:`,
      },
      publicDescription: {
        id: `pricing.businessPremium.public.description.flexibleSeats`,
        defaultMessage: `A secure workspace with company context and flexible seat types for any budget.`,
      },
      priceFirstDescription: {
        id: `pricing.businessPremium.description.priceFirst`,
        defaultMessage: `A secure workspace with company context`,
      },
      standardSeatDescription: {
        id: `pricing.businessPremium.seat.standard.description.everydayWork`,
        defaultMessage: `Best for everyday work`,
      },
      premiumSeatDescription: {
        id: `teamColumn.seatPricing.premium.description.cadenceToggle`,
        defaultMessage: `5x more usage than standard, no 5-hour limit`,
      },
      featureIncludedProducts: {
        id: `pricing.businessPremium.feature.includedProducts`,
        defaultMessage: `All ChatGPT, ChatGPT Work, and Codex features`,
      },
      featureAccessAcrossDevices: {
        id: `pricing.businessPremium.feature.deviceAccess`,
        defaultMessage: `Access across desktop, web, and mobile`,
      },
      featureConnectedTools: {
        id: `pricing.businessPremium.feature.connectedTools.workspaceIntegrations`,
        defaultMessage: `Connect to Google Workspace, Slack, GitHub, Microsoft 365, and more`,
      },
      featureWorkspaceAgents: {
        id: `pricing.businessPremium.feature.workspaceAgents.customizedWorkflows`,
        defaultMessage: `Workspace agents for customized workflows`,
      },
      featureSecureWorkspace: {
        id: `pricing.businessPremium.feature.workspaceSecurity.ssoMfa`,
        defaultMessage: `Secure workspace with SAML, SSO, and MFA`,
      },
      featureCentralizedBilling: {
        id: `pricing.businessPremium.feature.billing.centralizedAdministration`,
        defaultMessage: `Centralized billing and administration`,
      },
      featureUsageControls: {
        id: `pricing.businessPremium.feature.usage.analyticsAndSpendControls`,
        defaultMessage: `Usage analytics and spend controls`,
      },
      featureNoTrainingByDefault: {
        id: `pricing.businessPremium.feature.dataPrivacy.noTrainingByDefault`,
        defaultMessage: `No training on your business data by default`,
      },
      featureMixSeatTypes: {
        id: `pricing.businessPremium.feature.seatTypes.mixAndMatch`,
        defaultMessage: `Mix and match seat types`,
      },
    });
  }))();
}
var ln;
function un() {
  return (un = e(() => {
    ln = Oe({
      billingCadenceToggleLabel: {
        id: `teamColumn.seatPricing.billingCadence.label`,
        defaultMessage: `Business billing frequency`,
      },
      businessChatGptAndCodexPriceFrequency: {
        id: `teamColumn.businessChatGptAndCodexPriceFrequency`,
        defaultMessage: `/ user / month`,
      },
      premiumSeatPricingDisclaimer: {
        id: `teamColumn.seatPricing.teamSizeDisclaimer`,
        defaultMessage: `For teams of 2–200 employees. Unlimited subject to abuse guardrails. <link>Learn more</link>`,
      },
      standardSeatLabel: {
        id: `teamColumn.seatPricing.standard.label`,
        defaultMessage: `Standard seat`,
      },
      standardSeatDescription: {
        id: `teamColumn.seatPricing.standard.description`,
        defaultMessage: `Workspace controls and enhanced security`,
      },
      premiumSeatLabel: {
        id: `teamColumn.seatPricing.premium.label`,
        defaultMessage: `Premium seat`,
      },
      premiumSeatDescription: {
        id: `teamColumn.seatPricing.premium.description.additionalUsage`,
        defaultMessage: `More usage than standard seats`,
      },
      seatPricePerMonth: {
        id: `teamColumn.seatPricing.monthlyPrice.fullPeriod`,
        defaultMessage: `{price}<period> / month</period>`,
      },
    });
  }))();
}
function dn(e) {
  let t = (0, fn.c)(10),
    { seats: n, showBillingCadence: r, taxDisplay: i } = e,
    a = `flex w-full flex-col ${r ? `gap-7` : i === `per-seat` ? `gap-0` : i === `shared` ? `gap-4` : `gap-7`}`,
    o = r ? `` : void 0,
    s = r ? i : void 0,
    c;
  if (t[0] !== n || t[1] !== r) {
    let e;
    (t[3] === r
      ? (e = t[4])
      : ((e = (e) =>
          (0, q.jsxs)(
            `div`,
            {
              className: `flex flex-col ${r ? `gap-3` : `gap-1`}`,
              children: [
                (0, q.jsxs)(`div`, {
                  className: `flex items-baseline justify-between gap-3 text-lg leading-6 font-semibold text-(--text-primary) ${r ? `flex-wrap gap-y-1` : ``}`,
                  children: [
                    (0, q.jsx)(`span`, {
                      className: `min-w-0`,
                      children: e.label,
                    }),
                    (0, q.jsxs)(`span`, {
                      className: `shrink-0 whitespace-nowrap ${r ? `ms-auto` : ``}`,
                      children: [
                        e.originalPrice == null
                          ? null
                          : (0, q.jsx)(`s`, {
                              "aria-hidden": `true`,
                              className: `me-2 font-normal text-(--text-tertiary)`,
                              children: e.originalPrice,
                            }),
                        e.price,
                      ],
                    }),
                  ],
                }),
                e.promotionDuration == null
                  ? null
                  : (0, q.jsx)(`p`, {
                      className: `text-xs text-(--text-secondary)`,
                      children: e.promotionDuration,
                    }),
                e.taxInformation == null
                  ? null
                  : (0, q.jsx)(`p`, {
                      className: `text-xs text-(--text-secondary)`,
                      children: e.taxInformation,
                    }),
                (0, q.jsx)(`p`, {
                  className: `text-base leading-[21px] font-normal text-(--text-secondary)`,
                  children: e.description,
                }),
              ],
            },
            e.id,
          )),
        (t[3] = r),
        (t[4] = e)),
      (c = n.map(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = c));
  } else c = t[2];
  let l;
  return (
    t[5] !== a || t[6] !== o || t[7] !== s || t[8] !== c
      ? ((l = (0, q.jsx)(`div`, {
          className: a,
          "data-testid": `business-premium-seat-pricing`,
          "data-business-pricing-cadence": o,
          "data-business-pricing-tax": s,
          children: c,
        })),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function K(e) {
  let t = (0, fn.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, q.jsx)(`span`, {
          className: `font-normal text-(--text-secondary)`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var fn, q;
function pn() {
  return (pn = e(() => {
    ((fn = z()), (q = N()));
  }))();
}
function J(e) {
  let t = (0, mn.c)(7),
    { headline: n, summary: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, hn.jsx)(`p`, {
        className: `min-h-8 text-[28px] leading-[34px] font-medium tracking-[-1px] text-(--text-primary)`,
        "data-testid": `pricing-column-headline`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = r
        ? (0, hn.jsx)(`p`, {
            className: `min-h-[52px] text-base leading-[26px] font-light tracking-[-0.32px] text-(--text-secondary)`,
            "data-testid": `pricing-column-redesign-summary`,
            children: r,
          })
        : null),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, hn.jsxs)(`div`, {
          className: `mt-6 flex flex-col gap-3`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
var mn, hn;
function gn() {
  return (gn = e(() => {
    ((mn = z()), (hn = N()));
  }))();
}
function _n(e) {
  let t = (0, bn.c)(102),
    {
      plan: n,
      redesigned: r,
      compact: i,
      comparisonSpacing: a,
      type: o,
      price: s,
      actions: c,
      actionsBeforePrice: l,
      secondaryAction: u,
      features: d,
      footer: f,
    } = e,
    p = r !== void 0 && r,
    m = i !== void 0 && i,
    h = a !== void 0 && a,
    g = l !== void 0 && l,
    _ =
      o === `standard` ? `bg-(--main-surface-primary) dark:bg-transparent` : ``,
    v = p && (m ? `mt-6! min-h-10` : `mt-3! min-h-[85px]`),
    y;
  t[0] !== s.className || t[1] !== v
    ? ((y = [
        `pricing-column-price-block flex items-end`,
        v,
        s.className,
      ].filter(Boolean)),
      (t[0] = s.className),
      (t[1] = v),
      (t[2] = y))
    : (y = t[2]);
  let b = y.join(` `),
    x = p ? `mb-2` : `mb-2.5`,
    S = m && `[&_button]:min-h-11`,
    C;
  t[3] !== x || t[4] !== S
    ? ((C = [`w-full`, x, S].filter(Boolean)),
      (t[3] = x),
      (t[4] = S),
      (t[5] = C))
    : (C = t[5]);
  let w = C.join(` `),
    T;
  t[6] !== c || t[7] !== w
    ? ((T = (0, Y.jsx)(`div`, { className: w, children: c })),
      (t[6] = c),
      (t[7] = w),
      (t[8] = T))
    : (T = t[8]);
  let E = T,
    D = !p && (h ? `md:min-h-[12rem]` : `md:min-h-[10rem]`),
    O;
  t[9] !== _ || t[10] !== D
    ? ((O = [
        `relative flex flex-col pricing-column-top-half mt-0`,
        _,
        D,
      ].filter(Boolean)),
      (t[9] = _),
      (t[10] = D),
      (t[11] = O))
    : (O = t[11]);
  let ee = O.join(` `),
    k = n.lookupType,
    A = `${n.id}-pricing-modal-column-top-half`,
    te = p && `gap-0!`,
    ne = s.prefix && `pricing-column-has-price-prefix`,
    j;
  t[12] !== te || t[13] !== ne
    ? ((j = [
        `pricing-column-top-stack flex flex-col gap-5 rounded-2xl`,
        te,
        ne,
      ].filter(Boolean)),
      (t[12] = te),
      (t[13] = ne),
      (t[14] = j))
    : (j = t[14]);
  let re = j.join(` `),
    ie = s.prefix ? `` : void 0,
    ae = p && `h-8 min-h-8`,
    M;
  t[15] === ae
    ? (M = t[16])
    : ((M = [
        `pricing-column-label-row relative flex items-start justify-between gap-2`,
        ae,
      ].filter(Boolean)),
      (t[15] = ae),
      (t[16] = M));
  let oe = M.join(` `),
    se = n.headingId,
    ce = p ? `pricing-column-plan-name` : void 0,
    le = p
      ? `font-oai text-lg leading-8 font-semibold tracking-[-0.18px]`
      : `text-[28px] font-medium`,
    ue;
  t[17] === le
    ? (ue = t[18])
    : ((ue = [
        `pricing-column-plan-heading flex min-w-0 grow items-start justify-between gap-2`,
        le,
      ]),
      (t[17] = le),
      (t[18] = ue));
  let de = ue.join(` `),
    fe;
  t[19] === n.name
    ? (fe = t[20])
    : ((fe = (0, Y.jsx)(`span`, {
        className: `flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1`,
        children: n.name,
      })),
      (t[19] = n.name),
      (t[20] = fe));
  let N;
  t[21] !== n.badge ||
  t[22] !== n.headingId ||
  t[23] !== ce ||
  t[24] !== de ||
  t[25] !== fe
    ? ((N = (0, Y.jsxs)(`h3`, {
        id: se,
        "data-pricing-column-plan-heading": ``,
        "data-testid": ce,
        className: de,
        children: [fe, n.badge],
      })),
      (t[21] = n.badge),
      (t[22] = n.headingId),
      (t[23] = ce),
      (t[24] = de),
      (t[25] = fe),
      (t[26] = N))
    : (N = t[26]);
  let P;
  t[27] !== n.id || t[28] !== s.override || t[29] !== s.prefix || t[30] !== p
    ? ((P =
        !p && !s.override && s.prefix
          ? (0, Y.jsx)(`p`, {
              className: `pricing-column-price-prefix absolute top-full mt-2 w-full text-start text-xs text-(--text-secondary)`,
              "data-testid": `${n.id}-pricing-column-price-prefix`,
              children: s.prefix,
            })
          : null),
      (t[27] = n.id),
      (t[28] = s.override),
      (t[29] = s.prefix),
      (t[30] = p),
      (t[31] = P))
    : (P = t[31]);
  let F;
  t[32] !== n.accessory || t[33] !== oe || t[34] !== N || t[35] !== P
    ? ((F = (0, Y.jsxs)(`div`, {
        className: oe,
        children: [N, n.accessory, P],
      })),
      (t[32] = n.accessory),
      (t[33] = oe),
      (t[34] = N),
      (t[35] = P),
      (t[36] = F))
    : (F = t[36]);
  let I;
  t[37] !== n.headline || t[38] !== n.summary || t[39] !== p
    ? ((I =
        p && n.headline
          ? (0, Y.jsx)(J, { headline: n.headline, summary: n.summary })
          : null),
      (t[37] = n.headline),
      (t[38] = n.summary),
      (t[39] = p),
      (t[40] = I))
    : (I = t[40]);
  let L;
  t[41] !== E || t[42] !== g
    ? ((L = g ? (0, Y.jsx)(`div`, { className: `mt-6`, children: E }) : null),
      (t[41] = E),
      (t[42] = g),
      (t[43] = L))
    : (L = t[43]);
  let pe;
  t[44] !== n.id || t[45] !== s.loading || t[46] !== s.override || t[47] !== b
    ? ((pe = s.override
        ? (0, Y.jsx)(`div`, {
            className: b,
            hidden: !!s.loading,
            "data-testid": `${n.id}-pricing-column-payments-override`,
            children: (0, Y.jsx)(`span`, {
              className: `inline-flex items-center gap-1.5 text-3xl text-(--text-primary)`,
              children: s.override,
            }),
          })
        : null),
      (t[44] = n.id),
      (t[45] = s.loading),
      (t[46] = s.override),
      (t[47] = b),
      (t[48] = pe))
    : (pe = t[48]);
  let me;
  t[49] !== n.id || t[50] !== s.loading || t[51] !== s.loadingClassName
    ? ((me = s.loading
        ? (0, Y.jsx)(`div`, {
            className: s.loadingClassName,
            "data-testid": `${n.id}-pricing-column-cost-skeleton`,
            children: s.loading,
          })
        : null),
      (t[49] = n.id),
      (t[50] = s.loading),
      (t[51] = s.loadingClassName),
      (t[52] = me))
    : (me = t[52]);
  let he;
  t[53] !== n.id ||
  t[54] !== s.content ||
  t[55] !== s.loading ||
  t[56] !== s.override ||
  t[57] !== b
    ? ((he = s.override
        ? null
        : (0, Y.jsx)(`div`, {
            className: `${b} relative gap-1.5`,
            hidden: !!s.loading,
            "data-testid": `${n.id}-pricing-column-cost`,
            children: s.content,
          })),
      (t[53] = n.id),
      (t[54] = s.content),
      (t[55] = s.loading),
      (t[56] = s.override),
      (t[57] = b),
      (t[58] = he))
    : (he = t[58]);
  let ge;
  t[59] !== re ||
  t[60] !== ie ||
  t[61] !== F ||
  t[62] !== I ||
  t[63] !== L ||
  t[64] !== pe ||
  t[65] !== me ||
  t[66] !== he
    ? ((ge = (0, Y.jsxs)(`div`, {
        className: re,
        "data-pricing-column-has-price-prefix": ie,
        "data-pricing-column-top-stack": ``,
        children: [F, I, L, pe, me, he],
      })),
      (t[59] = re),
      (t[60] = ie),
      (t[61] = F),
      (t[62] = I),
      (t[63] = L),
      (t[64] = pe),
      (t[65] = me),
      (t[66] = he),
      (t[67] = ge))
    : (ge = t[67]);
  let _e;
  t[68] !== n.id || t[69] !== s.override || t[70] !== s.subtitle
    ? ((_e =
        !s.override && s.subtitle
          ? (0, Y.jsx)(`p`, {
              className: `mt-6 mb-3 text-sm text-(--text-tertiary)`,
              "data-testid": `${n.id}-pricing-column-cost-subtitle`,
              children: s.subtitle,
            })
          : null),
      (t[68] = n.id),
      (t[69] = s.override),
      (t[70] = s.subtitle),
      (t[71] = _e))
    : (_e = t[71]);
  let R;
  t[72] !== n.id ||
  t[73] !== n.summary ||
  t[74] !== n.summaryClassName ||
  t[75] !== p
    ? ((R =
        n.summary && !p
          ? (0, Y.jsx)(`p`, {
              className: [
                `text-(--text-primary) mt-4 text-base font-medium`,
                n.summaryClassName,
              ]
                .filter(Boolean)
                .join(` `),
              "data-testid": `${n.id}-pricing-column-cost-summary`,
              children: n.summary,
            })
          : null),
      (t[72] = n.id),
      (t[73] = n.summary),
      (t[74] = n.summaryClassName),
      (t[75] = p),
      (t[76] = R))
    : (R = t[76]);
  let z;
  t[77] !== n.lookupType ||
  t[78] !== ee ||
  t[79] !== A ||
  t[80] !== ge ||
  t[81] !== _e ||
  t[82] !== R
    ? ((z = (0, Y.jsxs)(`div`, {
        className: ee,
        "data-pricing-plan-type": k,
        "data-testid": A,
        children: [ge, _e, R],
      })),
      (t[77] = n.lookupType),
      (t[78] = ee),
      (t[79] = A),
      (t[80] = ge),
      (t[81] = _e),
      (t[82] = R),
      (t[83] = z))
    : (z = t[83]);
  let B = g ? null : E,
    V;
  t[84] !== u || t[85] !== _
    ? ((V = u
        ? (0, Y.jsx)(`div`, {
            className: `relative flex flex-col ${_} -mt-2`,
            children: u,
          })
        : null),
      (t[84] = u),
      (t[85] = _),
      (t[86] = V))
    : (V = t[86]);
  let ve = p && `grow-0!`,
    ye;
  t[87] === ve
    ? (ye = t[88])
    : ((ye = [`flex flex-col grow gap-2`, ve].filter(Boolean)),
      (t[87] = ve),
      (t[88] = ye));
  let H = ye.join(` `),
    be;
  t[89] !== d || t[90] !== H
    ? ((be = (0, Y.jsx)(`div`, {
        className: H,
        "data-pricing-column-feature-list": ``,
        children: d,
      })),
      (t[89] = d),
      (t[90] = H),
      (t[91] = be))
    : (be = t[91]);
  let xe = p ? `pricing-column-redesign-disclaimer-footer` : void 0,
    Se = p
      ? `mt-auto flex w-full flex-col justify-end leading-4 font-normal tracking-[-0.1px] text-[#767676] dark:text-[#A5A5A5] [&_a]:font-medium [&_a]:tracking-normal [&_a]:text-(--text-secondary) [&_a]:underline!`
      : void 0,
    Ce;
  t[92] !== f || t[93] !== xe || t[94] !== Se
    ? ((Ce = (0, Y.jsx)(`div`, {
        "data-testid": xe,
        className: Se,
        children: f,
      })),
      (t[92] = f),
      (t[93] = xe),
      (t[94] = Se),
      (t[95] = Ce))
    : (Ce = t[95]);
  let we;
  return (
    t[96] !== z || t[97] !== B || t[98] !== V || t[99] !== be || t[100] !== Ce
      ? ((we = (0, Y.jsxs)(Y.Fragment, { children: [z, B, V, be, Ce] })),
        (t[96] = z),
        (t[97] = B),
        (t[98] = V),
        (t[99] = be),
        (t[100] = Ce),
        (t[101] = we))
      : (we = t[101]),
    we
  );
}
function vn(e) {
  let t = (0, bn.c)(6),
    { children: n, className: r, hasIcon: i } = e,
    a = i !== void 0 && i && `flex`,
    o;
  t[0] !== r || t[1] !== a
    ? ((o = [
        `ms-1 rounded-4xl px-2 pt-1.5 pb-1.25 text-[11px] font-semibold leading-[16px]`,
        `bg-[color:var(--accent-blue)]/[.09] text-(--interactive-label-accent-accessible) dark:bg-[color:var(--accent-blue)]/20`,
        a,
        r,
      ].filter(Boolean)),
      (t[0] = r),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s = o.join(` `),
    c;
  return (
    t[3] !== n || t[4] !== s
      ? ((c = (0, Y.jsx)(`span`, {
          className: s,
          "data-testid": `pricing-column-badge`,
          children: n,
        })),
        (t[3] = n),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function yn(e) {
  let t = (0, bn.c)(16),
    { metadata: n, clockIcon: r } = e,
    i = E();
  if (at(n)) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(y, { ...rt.limitedTime })), (t[0] = e))
      : (e = t[0]);
    let n;
    return (
      t[1] === r
        ? (n = t[2])
        : ((n = (0, Y.jsx)(vn, {
            hasIcon: !0,
            children: (0, Y.jsxs)(`span`, {
              className: `inline-flex items-center gap-1`,
              children: [r, e],
            }),
          })),
          (t[1] = r),
          (t[2] = n)),
      n
    );
  }
  if ((n.schedule?.start_after_num_periods ?? 0) > 0) return null;
  if (n.promotion_type_label) {
    let e;
    return (
      t[3] === n.promotion_type_label
        ? (e = t[4])
        : ((e = (0, Y.jsx)(vn, { children: n.promotion_type_label })),
          (t[3] = n.promotion_type_label),
          (t[4] = e)),
      e
    );
  }
  if (n.duration) {
    if (`percentage` in n.discount) {
      let e;
      t[5] === n.discount.percentage
        ? (e = t[6])
        : ((e = Math.round(n.discount.percentage)),
          (t[5] = n.discount.percentage),
          (t[6] = e));
      let r;
      return (
        t[7] === e
          ? (r = t[8])
          : ((r = (0, Y.jsx)(vn, {
              children: (0, Y.jsx)(y, {
                ...rt.percentageDiscount,
                values: { discount_percentage: e },
              }),
            })),
            (t[7] = e),
            (t[8] = r)),
        r
      );
    }
    if (`value` in n.discount) {
      let e;
      t[9] !== i ||
      t[10] !== n.discount.currency_code ||
      t[11] !== n.discount.value
        ? ((e = i.formatNumber(n.discount.value, {
            style: `currency`,
            currency: n.discount.currency_code,
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
          })),
          (t[9] = i),
          (t[10] = n.discount.currency_code),
          (t[11] = n.discount.value),
          (t[12] = e))
        : (e = t[12]);
      let r;
      return (
        t[13] === e
          ? (r = t[14])
          : ((r = (0, Y.jsx)(vn, {
              children: (0, Y.jsx)(y, {
                ...rt.flatDiscount,
                values: { discounted_cost: e },
              }),
            })),
            (t[13] = e),
            (t[14] = r)),
        r
      );
    }
  }
  let a;
  return (
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Y.jsx)(vn, { children: (0, Y.jsx)(y, { ...rt.promo }) })),
        (t[15] = a))
      : (a = t[15]),
    a
  );
}
var bn, Y;
function xn() {
  return (xn = e(() => {
    ((bn = z()), b(), ut(), dt(), gn(), (Y = N()));
  }))();
}
function Sn({
  showUnifiedPlusBusinessProCards: e,
  shouldReserveProlitePricePrefixSpace: t,
  showPremiumSeatPricing: n,
  hasInCardBusinessPromotion: r,
  pricingCardRedesign: i,
  hasPromotion: a,
  showGoOnUnifiedPricing: o,
  isGoEnabled: s,
}) {
  let c = e ? `md:[&_.pricing-column-top-half]:min-h-[12rem]` : void 0,
    l =
      [
        c,
        t &&
          `[&_[data-testid$='-pricing-column-cost']]:mt-3 [&_[data-testid$='-pricing-column-cost-skeleton']]:mt-3`,
        n &&
          `[&_[data-testid$='-pricing-column-cost']]:items-center [&_[data-testid$='-pricing-column-cost-summary']]:min-h-12`,
        n &&
          (r
            ? `[&_[data-testid$='-pricing-column-cost']]:min-h-[140px]`
            : `[&_[data-testid$='-pricing-column-cost']]:min-h-[180px] [&_[data-testid$='-pricing-column-cost-summary']]:mt-2`),
        n &&
          (i || a) &&
          `min-[52rem]:[&_[data-testid$='-pricing-column-cost-summary']]:min-h-18`,
        n &&
          o &&
          s &&
          (r
            ? `min-[90rem]:[&_[data-testid$='-pricing-column-cost']]:min-h-[180px]`
            : `min-[90rem]:[&_[data-testid$='-pricing-column-cost']]:min-h-[248px] min-[110rem]:[&_[data-testid$='-pricing-column-cost']]:min-h-[192px]`),
      ]
        .filter(Boolean)
        .join(` `) || void 0;
  return {
    columnClassName: l,
    freeColumnClassName:
      [l, n && `[&_.pricing-column-price-frequency]:translate-y-3`]
        .filter(Boolean)
        .join(` `) || void 0,
    unifiedClassName: c,
  };
}
function Cn(e) {
  let t = (0, Tn.c)(30),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d,
    f,
    p;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (u = t[9]),
      (d = t[10]),
      (f = t[11]),
      (p = t[12]))
    : (({
        children: n,
        className: r,
        type: p,
        wide: a,
        useStandardHighlightSurface: o,
        useRateLimitBlueTreatment: s,
        pricingCardRedesign: c,
        showCardOutline: l,
        showNewDesign: u,
        useNewGradient: d,
        useRedesignHighlightBorder: f,
        ...i
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f),
      (t[12] = p));
  let m = a !== void 0 && a,
    h = o !== void 0 && o,
    g = s !== void 0 && s,
    _ = c !== void 0 && c,
    v = l !== void 0 && l,
    y = u !== void 0 && u,
    b = d !== void 0 && d,
    x = f !== void 0 && f,
    S =
      p === `highlight` && h
        ? `bg-(--main-surface-primary) dark:bg-(--bg-primary)`
        : p === `highlight` && b
          ? `bg-[linear-gradient(180deg,_#FFFFFF_0%,_#EEF6FF_100%)] dark:bg-[linear-gradient(180deg,_#212121_0%,_#274B72_100%)]`
          : g
            ? `bg-[linear-gradient(206.72deg,_#E8F4FF_2.34%,_#FFFFFF_92.37%)] dark:bg-[linear-gradient(206.72deg,_#274B72_2.34%,_#212121_92.37%)]`
            : `bg-[linear-gradient(206.72deg,_#EEEFFF_2.34%,_#FFFFFF_92.37%)] dark:bg-[linear-gradient(206.72deg,_#30305F_2.34%,_#212121_92.37%)]`,
    C = p === `promo` && `border-(--border-light)`,
    w;
  t[13] !== C || t[14] !== S
    ? ((w = [`md:mt-0 md:mb-0`, S, C].filter(Boolean)),
      (t[13] = C),
      (t[14] = S),
      (t[15] = w))
    : (w = t[15]);
  let T = w.join(` `),
    E = Dn[p],
    D = m ? `md:max-w-117` : `md:max-w-96`,
    O = p !== `standard` && T,
    ee = _
      ? `justify-start gap-6 rounded-3xl px-[23px]! pt-[23px]! pb-[25px]! [box-shadow:0_4px_8px_rgba(0,0,0,0.05)] md:rounded-3xl!`
      : `justify-center gap-4 rounded-xl px-6 py-6.5 md:rounded-2xl!`,
    k = _ && `md:mt-0! md:mb-0! md:rounded-3xl!`,
    A =
      v &&
      (y && p === `highlight` && x
        ? `border-[1.5px]!`
        : p === `highlight`
          ? `md:border! border!`
          : `md:border!`),
    te =
      v &&
      (x
        ? `border-[color:var(--accent-blue,var(--color-blue))]/50!`
        : `border-(--border-default)!`),
    ne;
  t[16] !== r ||
  t[17] !== E ||
  t[18] !== D ||
  t[19] !== O ||
  t[20] !== ee ||
  t[21] !== k ||
  t[22] !== A ||
  t[23] !== te
    ? ((ne = [
        E,
        D,
        O,
        `relative z-10 flex h-full w-full flex-1 flex-col text-sm transition-colors duration-200 ease-out`,
        ee,
        k,
        A,
        te,
        r,
      ].filter(Boolean)),
      (t[16] = r),
      (t[17] = E),
      (t[18] = D),
      (t[19] = O),
      (t[20] = ee),
      (t[21] = k),
      (t[22] = A),
      (t[23] = te),
      (t[24] = ne))
    : (ne = t[24]);
  let j = ne.join(` `),
    re;
  return (
    t[25] !== n || t[26] !== i || t[27] !== j || t[28] !== p
      ? ((re = (0, En.jsx)(`div`, {
          ...i,
          "data-pricing-column-content": ``,
          "data-pricing-column-treatment": p,
          className: j,
          children: n,
        })),
        (t[25] = n),
        (t[26] = i),
        (t[27] = j),
        (t[28] = p),
        (t[29] = re))
      : (re = t[29]),
    re
  );
}
function wn(e) {
  let t = (0, Tn.c)(12),
    {
      children: n,
      planId: r,
      redesigned: i,
      highlighted: a,
      wide: o,
      responsive: s,
      hasBanner: c,
    } = e,
    l = r === `free` || r === `free_workspace`,
    u = `${r}-pricing-modal-column-wrapper`,
    d = i && `flex`,
    f = c && `mt-9 md:mt-0`,
    p = o ? `md:max-w-117` : `md:max-w-96`,
    m = s && `justify-self-center`,
    h = s && a && `order-first min-[52rem]:order-2 min-[90rem]:order-none`,
    g = s && !a && l && `min-[52rem]:order-1 min-[90rem]:order-none`,
    _ = s && !a && !l && `min-[52rem]:order-3 min-[90rem]:order-none`,
    v;
  t[0] !== d ||
  t[1] !== f ||
  t[2] !== p ||
  t[3] !== m ||
  t[4] !== h ||
  t[5] !== g ||
  t[6] !== _
    ? ((v = [`relative w-full min-w-0 flex-1`, d, f, p, m, h, g, _].filter(
        Boolean,
      )),
      (t[0] = d),
      (t[1] = f),
      (t[2] = p),
      (t[3] = m),
      (t[4] = h),
      (t[5] = g),
      (t[6] = _),
      (t[7] = v))
    : (v = t[7]);
  let y = v.join(` `),
    b;
  return (
    t[8] !== n || t[9] !== u || t[10] !== y
      ? ((b = (0, En.jsx)(`div`, {
          "data-testid": u,
          className: y,
          children: n,
        })),
        (t[8] = n),
        (t[9] = u),
        (t[10] = y),
        (t[11] = b))
      : (b = t[11]),
    b
  );
}
var Tn, En, Dn;
function On() {
  return (On = e(() => {
    ((Tn = z()),
      (En = N()),
      (Dn = {
        standard: `border-s border-e border-t border-b border-(--border-default) dark:bg-(--bg-primary) md:min-h-[30rem] md:rounded-none md:border-e-0 md:pb-6 md:first:rounded-ss-xl md:first:rounded-es-xl md:last:rounded-se-xl md:last:rounded-ee-xl md:last:border-e`,
        promo: `shadow-lg md:min-h-[30rem] md:border-e-1 md:border-b-1 md:border-t-1 md:border-s-1 md:pb-6`,
        highlight: `md:-mt-4 md:-mb-4 md:min-h-[20rem] md:pb-6 md:first:rounded-ss-xl md:first:rounded-es-xl md:last:rounded-se-xl md:last:rounded-ee-xl`,
      }));
  }))();
}
function kn(e, t, n) {
  return [
    {
      label: G.frontierModels,
      icon: e.telescopePro,
      categories: [`advanced_intelligence`],
    },
    ...(n
      ? [{ label: G.assistant, icon: e.dots, categories: [`agents_research`] }]
      : []),
    {
      label:
        t === `promax`
          ? G.maxUsage
          : t === `pro`
            ? G.moreUsage
            : t === `summary`
              ? G.summaryUsage
              : G.standardUsage,
      icon: e.codex,
      categories: [`codex`, `agents_research`],
    },
    {
      label: G.memoryAndStorage,
      icon: e.brainPro,
      categories: [`memory`, `uploads_storage`],
    },
    { label: G.earlyAccess, icon: e.sparklePlus },
    { label: G.usageTiers, icon: e.upgradePlan },
    { label: U.noAds, icon: e.checkmark },
  ];
}
function An(e) {
  return e === `prolite`
    ? G.standardHeadline
    : e === `pro`
      ? G.moreHeadline
      : W.proHeadline;
}
function jn(e, t) {
  if (!t) return e;
  let [n, r, i, a, o, s, c, l, u] = e;
  return [l, o, a, n, r, i, s, c, u];
}
function Mn(
  e,
  {
    proTierDesign: t,
    includeCardCopy: n = !0,
    includeValueProps: r = !1,
    useNewHeaderCopy: i = r,
    useNewPrototypeHeaderCopy: a = !1,
    useNewPrototypeValueProps: o = !1,
    isUsageBasedBusinessPlanVisible: s = !1,
    useWorkBusinessValueProps: c = !1,
    reorderedBusinessProps: l = !1,
  } = {},
) {
  return {
    free: {
      ...(n
        ? {
            planName: t ? st.free : W.freePlanName,
            headline: W.freeHeadline,
            summary: a ? gt.freeSummary : i ? U.freeSummary : W.freeSummary,
          }
        : {}),
      ...(r
        ? {
            featureSections: [
              {
                label: t ? void 0 : U.startWithTheBasics,
                advertisedFeatures: [
                  {
                    label: U.freeLimitedChat,
                    icon: e.chat,
                    categories: [`usage_messages`],
                  },
                  {
                    label: U.freeLimitedImages,
                    icon: e.images,
                    categories: [`images_video`],
                  },
                  {
                    label: U.limitedMemoryAndStorage,
                    icon: e.brain,
                    categories: [`memory`, `uploads_storage`],
                  },
                  {
                    label: U.freeLimitedVoice,
                    icon: e.voice,
                    categories: [`voice`],
                  },
                  { label: U.adSupported, icon: e.megaphoneSkinny },
                ],
              },
            ],
          }
        : {}),
    },
    go: {
      ...(n
        ? {
            planName: t ? st.go : W.goPlanName,
            headline: i ? U.goHeadline : W.goHeadline,
            summary: i ? U.goSummary : W.goSummary,
          }
        : {}),
      ...(r
        ? {
            featureSections: [
              {
                advertisedFeatures: [
                  {
                    label: U.goExpandedChat,
                    icon: e.chats,
                    categories: [`usage_messages`],
                  },
                  {
                    label: U.goExpandedImages,
                    icon: e.images,
                    categories: [`images_video`],
                  },
                  {
                    label: U.goIncreasedMemoryAndStorage,
                    icon: e.brain,
                    categories: [`memory`, `uploads_storage`],
                  },
                  {
                    label: U.goExpandedVoice,
                    icon: e.userVoice,
                    categories: [`voice`],
                  },
                  { label: U.adSupported, icon: e.megaphoneSkinny },
                ],
              },
            ],
          }
        : {}),
    },
    plus: {
      ...(n
        ? {
            planName: t ? st.plus : W.plusPlanName,
            headline: W.plusHeadline,
            summary:
              t === `paid`
                ? G.paidPlusSummary
                : i
                  ? U.plusSummary
                  : W.plusSummary,
            badgeLabel: W.plusBadge,
          }
        : {}),
      ...(r
        ? {
            featureSections: [
              {
                advertisedFeatures: [
                  {
                    label: U.plusAdvancedIntelligence,
                    icon: e.telescopePlus,
                    categories: [`advanced_intelligence`],
                  },
                  {
                    label: U.plusHigherQualityImages,
                    icon: e.images,
                    categories: [`images_video`],
                  },
                  {
                    label: o ? ft.plusWorkAgent : U.plusWorkAgent,
                    icon: e.briefcase,
                    categories: [`agents_research`, `apps_integrations`],
                  },
                  { label: U.plusCodex, icon: e.codex, categories: [`codex`] },
                  {
                    label: U.plusMemoryAndStorage,
                    icon: e.brainPlus,
                    categories: [`memory`, `uploads_storage`],
                  },
                  {
                    label: U.plusConnections,
                    icon: e.branch,
                    categories: [`apps_integrations`],
                  },
                  {
                    label: U.plusProjects,
                    icon: e.briefcase,
                    categories: [`projects_gpts`],
                  },
                  {
                    label: U.plusFinanceAndAnalysis,
                    icon: e.finance,
                    categories: [`finance_analysis`],
                  },
                  { label: U.noAds, icon: e.checkmark },
                ],
              },
            ],
          }
        : {}),
    },
    pro: {
      ...(n
        ? {
            planName: t ? st.pro : W.proPlanName,
            headline: W.proHeadline,
            summary: i ? U.proSummary : W.proSummary,
          }
        : {}),
      ...(r
        ? {
            featureSections: [
              {
                advertisedFeatures: [
                  {
                    label: U.proFrontierModel,
                    icon: e.telescopePro,
                    categories: [`advanced_intelligence`],
                  },
                  {
                    label: o ? ft.proCodex : U.proCodex,
                    icon: e.codex,
                    categories: [`codex`],
                  },
                  {
                    label: U.proMemoryAndStorage,
                    icon: e.brainPro,
                    categories: [`memory`, `uploads_storage`],
                  },
                  {
                    label: U.proPlusUsage,
                    icon: e.sparklePlus,
                    categories: [`usage_messages`],
                  },
                  {
                    label: U.proEarlyAccess,
                    icon: e.arrowsClockwiseRotateBadgeSparkle,
                    categories: [`advanced_intelligence`],
                  },
                  { label: U.noAds, icon: e.checkmark },
                ],
              },
            ],
          }
        : {}),
    },
    team: {
      ...(n
        ? {
            planName: s ? W.businessPlanName : W.standaloneBusinessPlanName,
            headline: i ? U.businessHeadline : W.businessHeadline,
            summary: a
              ? gt.businessSummary
              : i
                ? U.businessSummary
                : W.businessSummary,
            badgeLabel: W.businessBadge,
          }
        : {}),
      ...(r
        ? {
            featureSections: [
              {
                advertisedFeatures: jn(
                  [
                    {
                      label: c
                        ? U.workBusinessAdvancedModels
                        : U.businessAccessAcrossApps,
                      icon: e.telescopePlus,
                      categories: [`advanced_intelligence`],
                    },
                    {
                      label: U.businessAiForWorkflows,
                      icon: e.fileDocument,
                      categories: [`advanced_intelligence`, `finance_analysis`],
                    },
                    {
                      label: l ? ft.businessWorkAgent : U.businessWorkMode,
                      icon: e.briefcase,
                      categories: [`agents_research`],
                    },
                    {
                      label: U.businessConnections,
                      icon: e.workWithApps,
                      categories: [`apps_integrations`],
                    },
                    {
                      label: U.businessCompanyKnowledge,
                      icon: e.brainPro,
                      categories: [`agents_research`, `apps_integrations`],
                    },
                    {
                      label: U.businessCentralizedBilling,
                      icon: e.invoice,
                      categories: [`workspace_admin`],
                    },
                    {
                      label: U.businessUsageAnalytics,
                      icon: e.currencyDollar,
                      categories: [`workspace_admin`, `usage_messages`],
                    },
                    {
                      label: l
                        ? ft.businessWorkspaceSecurity
                        : c
                          ? U.workBusinessWorkspaceSecurity
                          : U.businessWorkspaceSecurity,
                      icon: e.shieldLockThin,
                      categories: [`workspace_admin`],
                    },
                    {
                      label: U.businessNoTraining,
                      icon: e.desktopBadge,
                      categories: [`workspace_admin`],
                    },
                  ],
                  l,
                ),
              },
            ],
          }
        : {}),
    },
    self_serve_business_usage_based: {
      ...(n
        ? {
            planName: W.usageBasedBusinessPlanName,
            headline: W.usageBasedBusinessHeadline,
            summary: W.usageBasedBusinessSummary,
          }
        : {}),
    },
  };
}
function Nn() {
  return (Nn = e(() => {
    (vt(), lt());
  }))();
}
var Pn;
function Fn() {
  return (Fn = e(() => {
    Pn = Oe({
      currencyWithDuration: {
        id: `PricingModalColumn.currencyWithDuration`,
        defaultMessage: `{currency} {duration}`,
      },
      frequency: { id: `frequency`, defaultMessage: `month` },
      frequencyWithTaxInformation: {
        id: `frequencyWithTaxInformation`,
        defaultMessage: `month (including {tax_type})`,
      },
      frequencyWithTaxInformationIncludingAmount: {
        id: `frequencyWithTaxInformationIncludingAmount`,
        defaultMessage: `month (includes {vat_amount} of {tax_type})`,
      },
      frequencyTaxInformationSuffix: {
        id: `PricingModalColumn.frequencyTaxInformationSuffix`,
        defaultMessage: `(including {tax_type})`,
      },
      frequencyTaxInformationIncludingAmountSuffix: {
        id: `PricingModalColumn.frequencyTaxInformationIncludingAmountSuffix`,
        defaultMessage: `(includes {vat_amount} of {tax_type})`,
      },
      subscriptionFrequencyTaxInformation: {
        id: `PricingModalColumn.subscriptionFrequencyTaxInformation`,
        defaultMessage: `month ({tax_behavior, select, inclusive {inclusive of} exclusive {exclusive of} other {exclusive of} } {tax_type, select, gst {GST} vat {VAT} jct {JCT} other {tax} })`,
      },
      subscriptionFrequencyTaxInformationWithAmount: {
        id: `PricingModalColumn.subscriptionFrequencyTaxInformationWithAmount`,
        defaultMessage: `month ({tax_behavior, select, inclusive {includes} exclusive {plus} other {plus} } {tax_amount} of {tax_type, select, gst {GST} vat {VAT} jct {JCT} other {tax} })`,
      },
      subscriptionFrequencyTaxInformationSuffix: {
        id: `PricingModalColumn.subscriptionFrequencyTaxInformationSuffix`,
        defaultMessage: `({tax_behavior, select, inclusive {inclusive of} exclusive {exclusive of} other {exclusive of} } {tax_type, select, gst {GST} vat {VAT} jct {JCT} other {tax} })`,
      },
      subscriptionFrequencyTaxInformationWithAmountSuffix: {
        id: `PricingModalColumn.subscriptionFrequencyTaxInformationWithAmountSuffix`,
        defaultMessage: `({tax_behavior, select, inclusive {includes} exclusive {plus} other {plus} } {tax_amount} of {tax_type, select, gst {GST} vat {VAT} jct {JCT} other {tax} })`,
      },
    });
  }))();
}
function In(e) {
  let t = (0, Vn.c)(18),
    { className: n, title: r, subtitle: i, closeButton: a, compact: o } = e,
    s = o !== void 0 && o,
    c = s ? `pt-6 pb-4 md:pt-8 md:pb-5` : `py-4 md:pt-[4.5rem] md:pb-6`,
    l;
  t[0] !== n || t[1] !== c
    ? ((l = [`relative grid grid-cols-[1fr_auto_1fr] px-6`, c, n].filter(
        Boolean,
      )),
      (t[0] = n),
      (t[1] = c),
      (t[2] = l))
    : (l = t[2]);
  let u = l.join(` `),
    d;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, X.jsx)(`div`, {
        className: `flex items-center md:items-start`,
      })),
      (t[3] = d))
    : (d = t[3]);
  let f = s
      ? `text-2xl leading-8 font-semibold text-(--text-primary)`
      : `text-[28px] leading-[34px] font-normal`,
    p;
  t[4] !== f || t[5] !== r
    ? ((p = (0, X.jsx)(`h2`, { className: f, children: r })),
      (t[4] = f),
      (t[5] = r),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] === i
    ? (m = t[8])
    : ((m = i
        ? (0, X.jsx)(`div`, {
            className: `mt-3 mb-1 text-(--text-secondary)`,
            children: i,
          })
        : null),
      (t[7] = i),
      (t[8] = m));
  let h;
  t[9] !== p || t[10] !== m
    ? ((h = (0, X.jsxs)(`div`, {
        className: `my-1 flex flex-col items-center justify-center md:mt-0 md:mb-0`,
        children: [p, m],
      })),
      (t[9] = p),
      (t[10] = m),
      (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] === a
    ? (g = t[13])
    : ((g = (0, X.jsx)(`div`, {
        className: `flex items-center justify-end md:items-start`,
        children: a,
      })),
      (t[12] = a),
      (t[13] = g));
  let _;
  return (
    t[14] !== g || t[15] !== u || t[16] !== h
      ? ((_ = (0, X.jsxs)(`div`, { className: u, children: [d, h, g] })),
        (t[14] = g),
        (t[15] = u),
        (t[16] = h),
        (t[17] = _))
      : (_ = t[17]),
    _
  );
}
function Ln(e) {
  let t = (0, Vn.c)(36),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d,
    f,
    p,
    m;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (u = t[9]),
      (d = t[10]),
      (f = t[11]),
      (p = t[12]),
      (m = t[13]))
    : (({
        children: n,
        className: r,
        columnCount: i,
        redesigned: l,
        newDesign: u,
        hasPromotion: d,
        currentPlan: a,
        hasNoPaymentTrial: f,
        offsetForBanner: p,
        expanded: o,
        compact: m,
        style: c,
        ...s
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f),
      (t[12] = p),
      (t[13] = m));
  let h = l !== void 0 && l,
    g = u !== void 0 && u,
    _ = d !== void 0 && d,
    v = f !== void 0 && f,
    y = p !== void 0 && p,
    b = m !== void 0 && m,
    x;
  t[14] !== i || t[15] !== c
    ? ((x = { "--pricing-modal-column-count": i, ...c }),
      (t[14] = i),
      (t[15] = c),
      (t[16] = x))
    : (x = t[16]);
  let S = x,
    C = !b && `grid justify-center gap-6 px-4`,
    w =
      !b &&
      (o ? `grid-cols-[minmax(0,29.25rem)]` : `grid-cols-[minmax(0,24rem)]`),
    T =
      !b &&
      i > 1 &&
      (o
        ? `min-[52rem]:grid-cols-[repeat(2,minmax(0,29.25rem))]`
        : `min-[52rem]:grid-cols-[repeat(2,minmax(0,24rem))]`),
    E =
      !b &&
      i > 2 &&
      (o
        ? `min-[90rem]:grid-cols-[repeat(var(--pricing-modal-column-count),minmax(0,29.25rem))]`
        : `min-[90rem]:grid-cols-[repeat(var(--pricing-modal-column-count),minmax(0,24rem))]`),
    D;
  t[17] !== r ||
  t[18] !== i ||
  t[19] !== b ||
  t[20] !== a ||
  t[21] !== v ||
  t[22] !== _ ||
  t[23] !== g ||
  t[24] !== y ||
  t[25] !== h ||
  t[26] !== T ||
  t[27] !== E ||
  t[28] !== C ||
  t[29] !== w
    ? ((D = [
        C,
        w,
        T,
        E,
        !b &&
          h &&
          !_ && [
            g
              ? `has-[[data-business-pricing-cadence]]:[&_.pricing-column-price-block]:mt-4!`
              : `has-[[data-business-pricing-cadence]]:[&_.pricing-column-price-block]:mt-1!`,
            `has-[[data-business-pricing-cadence]:not([data-business-pricing-tax])]:[&_.pricing-column-price-block]:min-h-[160px]!`,
            `has-[[data-business-pricing-tax=shared]]:[&_.pricing-column-price-block]:min-h-[188px]! has-[[data-business-pricing-tax=per-seat]]:[&_.pricing-column-price-block]:min-h-[220px]!`,
            `[&_[data-business-pricing-cadence]]:gap-6!`,
            i > 3 &&
              `min-[90rem]:has-[[data-business-pricing-cadence]:not([data-business-pricing-tax])]:[&_.pricing-column-price-block]:min-h-[228px]! min-[110rem]:has-[[data-business-pricing-cadence]:not([data-business-pricing-tax])]:[&_.pricing-column-price-block]:min-h-[172px]! min-[90rem]:max-[110rem]:has-[[data-business-pricing-tax=shared]]:[&_.pricing-column-price-block]:min-h-[252px]! min-[90rem]:max-[110rem]:has-[[data-business-pricing-tax=per-seat]]:[&_.pricing-column-price-block]:min-h-[284px]!`,
          ],
        `has-[[data-business-pricing-tax=shared]]:[&_.pricing-column-price-block]:min-h-[208px] has-[[data-business-pricing-tax=per-seat]]:[&_.pricing-column-price-block]:min-h-[240px]`,
        i > 3 && [
          `min-[90rem]:max-[110rem]:has-[[data-business-pricing-cadence]]:[&_.pricing-column-label-row]:min-h-20`,
          `min-[90rem]:max-[110rem]:has-[[data-business-pricing-tax=shared]]:[&_.pricing-column-price-block]:min-h-[272px] min-[90rem]:max-[110rem]:has-[[data-business-pricing-tax=per-seat]]:[&_.pricing-column-price-block]:min-h-[304px]`,
        ],
        !b && [
          i === 2 &&
            `min-[52rem]:[&>[data-testid$='-pricing-modal-column-wrapper']]:order-none`,
          i > 2 &&
            !v &&
            a === `plus` &&
            `min-[52rem]:[&>[data-testid=plus-pricing-modal-column-wrapper]]:order-1 min-[90rem]:[&>[data-testid=plus-pricing-modal-column-wrapper]]:order-none`,
          i > 2 &&
            !v &&
            a === `prolite` &&
            `min-[52rem]:[&>[data-testid=go-pricing-modal-column-wrapper]]:order-1 min-[90rem]:[&>[data-testid=go-pricing-modal-column-wrapper]]:order-none`,
        ],
        y && `md:mt-[72px]`,
        r,
      ]
        .flat(2)
        .filter(Boolean)
        .join(` `)),
      (t[17] = r),
      (t[18] = i),
      (t[19] = b),
      (t[20] = a),
      (t[21] = v),
      (t[22] = _),
      (t[23] = g),
      (t[24] = y),
      (t[25] = h),
      (t[26] = T),
      (t[27] = E),
      (t[28] = C),
      (t[29] = w),
      (t[30] = D))
    : (D = t[30]);
  let O;
  return (
    t[31] !== n || t[32] !== S || t[33] !== s || t[34] !== D
      ? ((O = (0, X.jsx)(`div`, { ...s, className: D, style: S, children: n })),
        (t[31] = n),
        (t[32] = S),
        (t[33] = s),
        (t[34] = D),
        (t[35] = O))
      : (O = t[35]),
    O
  );
}
function Rn(e) {
  let t = (0, Vn.c)(17),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({
        enterprise: i,
        legal: a,
        countrySelector: r,
        className: n,
        ...o
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let s;
  t[6] === n
    ? (s = t[7])
    : ((s = [
        `relative z-10 flex flex-col items-center sm:grid sm:grid-cols-[1fr_auto_1fr] bg-(--bg-elevated-secondary)`,
        n,
      ].filter(Boolean)),
      (t[6] = n),
      (t[7] = s));
  let c = s.join(` `),
    l;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, X.jsx)(`div`, {})), (t[8] = l))
    : (l = t[8]);
  let u;
  t[9] !== i || t[10] !== a
    ? ((u = (0, X.jsxs)(`div`, {
        className: `flex h-[136px] flex-col items-center justify-start gap-2 text-sm text-(--text-secondary) md:mt-10 md:mb-8 md:h-auto`,
        children: [i, a],
      })),
      (t[9] = i),
      (t[10] = a),
      (t[11] = u))
    : (u = t[11]);
  let d;
  return (
    t[12] !== r || t[13] !== o || t[14] !== c || t[15] !== u
      ? ((d = (0, X.jsxs)(`div`, {
          ...o,
          "data-testid": `pricing-modal-footer`,
          className: c,
          children: [l, u, r],
        })),
        (t[12] = r),
        (t[13] = o),
        (t[14] = c),
        (t[15] = u),
        (t[16] = d))
      : (d = t[16]),
    d
  );
}
function zn(e) {
  let t = (0, Vn.c)(7),
    { children: n, compact: r, redesigned: i, newDesign: a } = e,
    o =
      r !== void 0 && r
        ? `mb-2 md:mb-3`
        : i !== void 0 && i && !(a !== void 0 && a)
          ? `mb-3 md:mb-10`
          : `mb-3 md:mb-6`,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = [`flex justify-center`, o]), (t[0] = o), (t[1] = s));
  let c = s.join(` `),
    l;
  t[2] === n
    ? (l = t[3])
    : ((l = (0, X.jsx)(`div`, { className: `w-[fit-content]`, children: n })),
      (t[2] = n),
      (t[3] = l));
  let u;
  return (
    t[4] !== c || t[5] !== l
      ? ((u = (0, X.jsx)(`div`, {
          className: c,
          "data-see-all-plans-toggle": ``,
          children: l,
        })),
        (t[4] = c),
        (t[5] = l),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
function Bn(e) {
  let t = (0, Vn.c)(4),
    { renderLink: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, X.jsx)(Dt, {})), (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, X.jsx)(y, { ...W.needMoreCapabilities })), (t[1] = i))
    : (i = t[1]);
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a = (0, X.jsxs)(X.Fragment, {
          children: [
            r,
            (0, X.jsxs)(`div`, {
              className: `flex flex-col items-center justify-center`,
              children: [
                i,
                (0, X.jsx)(`div`, {
                  children: (0, X.jsx)(y, {
                    ...W.seeChatGptEnterprise,
                    values: { link: n },
                  }),
                }),
              ],
            }),
          ],
        })),
        (t[2] = n),
        (t[3] = a)),
    a
  );
}
var Vn, X;
function Hn() {
  return (Hn = e(() => {
    ((Vn = z()), b(), At(), vt(), (X = N()));
  }))();
}
var Un, Wn;
function Gn() {
  return (Gn = e(() => {
    ((Un = `_surface_10k57_1`), (Wn = { surface: Un }));
  }))();
}
function Kn(e) {
  let t = (0, Yn.c)(22),
    {
      header: n,
      banners: r,
      introduction: i,
      audienceSelector: a,
      afterPlans: o,
      beforeFooter: s,
      children: c,
      contentProps: l,
      grid: u,
      footer: d,
      redesigned: f,
      newDesign: p,
      compact: m,
    } = e,
    h;
  t[0] !== a || t[1] !== m || t[2] !== p || t[3] !== f
    ? ((h =
        a == null
          ? null
          : (0, Xn.jsx)(zn, {
              compact: m,
              redesigned: f,
              newDesign: p,
              children: a,
            })),
      (t[0] = a),
      (t[1] = m),
      (t[2] = p),
      (t[3] = f),
      (t[4] = h))
    : (h = t[4]);
  let g;
  t[5] !== c || t[6] !== u
    ? ((g = (0, Xn.jsx)(Ln, { ...u, children: c })),
      (t[5] = c),
      (t[6] = u),
      (t[7] = g))
    : (g = t[7]);
  let _;
  t[8] !== o ||
  t[9] !== r ||
  t[10] !== l ||
  t[11] !== n ||
  t[12] !== i ||
  t[13] !== h ||
  t[14] !== g
    ? ((_ = (0, Xn.jsxs)(`div`, { ...l, children: [r, n, i, h, g, o] })),
      (t[8] = o),
      (t[9] = r),
      (t[10] = l),
      (t[11] = n),
      (t[12] = i),
      (t[13] = h),
      (t[14] = g),
      (t[15] = _))
    : (_ = t[15]);
  let v;
  t[16] === d
    ? (v = t[17])
    : ((v = d == null ? null : (0, Xn.jsx)(Rn, { ...d })),
      (t[16] = d),
      (t[17] = v));
  let y;
  return (
    t[18] !== s || t[19] !== _ || t[20] !== v
      ? ((y = (0, Xn.jsxs)(qn, { className: `contents`, children: [_, s, v] })),
        (t[18] = s),
        (t[19] = _),
        (t[20] = v),
        (t[21] = y))
      : (y = t[21]),
    y
  );
}
function qn(e) {
  let t = (0, Yn.c)(6),
    { as: n, className: r, children: i } = e,
    a = n === void 0 ? `div` : n,
    o;
  t[0] === r
    ? (o = t[1])
    : ((o = [Wn.surface, r].filter(Boolean)), (t[0] = r), (t[1] = o));
  let s = o.join(` `),
    c;
  return (
    t[2] !== a || t[3] !== i || t[4] !== s
      ? ((c = (0, Xn.jsx)(a, { className: s, children: i })),
        (t[2] = a),
        (t[3] = i),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function Jn(e) {
  let t = (0, Yn.c)(3),
    { onClick: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Xn.jsx)(y, { ...W.seeAllPlans })), (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, Xn.jsx)(`button`, {
          type: `button`,
          className: `text-base leading-[26px] text-token-text-primary underline underline-offset-2 [text-decoration-skip-ink:none]`,
          onClick: n,
          children: r,
        })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
var Yn, Xn;
function Zn() {
  return (Zn = e(() => {
    ((Yn = z()), b(), vt(), Hn(), Gn(), (Xn = N()));
  }))();
}
function Qn(e, t) {
  return e === `tabbed` || e === `unified` ? e : t;
}
function $n(e, t) {
  return e === `business` || e === `personal` ? e : t;
}
function er(e) {
  return e === ir || e === `tabbed` || e === `unified` ? e : ir;
}
function Z(e) {
  return e === ir || e === `business` || e === `personal` ? e : ir;
}
function tr(e, t) {
  return e === ir ? t : e;
}
function nr({ rolloutConfig: e, experimentLayer: t }) {
  let n = Qn(e.get(`plus_pricing_page_surface`, ar.surface), ar.surface),
    r = $n(e.get(`plus_pricing_default_tab`, ar.defaultTab), ar.defaultTab);
  return {
    defaultTab: tr(Z(t.get(`plus_pricing_default_tab_override`, ir)), r),
    surface: tr(er(t.get(`plus_pricing_page_surface_override`, ir)), n),
  };
}
function rr({
  showOnlyPlusProCards: e = !1,
  showGoOnUnifiedPricing: t = !1,
  isGoEnabled: n = !1,
  showPersonalPlansFirstOnUnifiedPricing: r = !1,
  showCodexPaygBusinessCard: i = !1,
}) {
  if (e) return [`plus`, `pro`];
  let a = r ? [`plus`, `pro`, `team`] : [`plus`, `team`, `pro`];
  return (t && n && a.unshift(`go`), i && a.push(`codex_team`), a);
}
var ir, ar;
function or() {
  return (or = e(() => {
    ((ir = `inherit`), (ar = { defaultTab: `business`, surface: `unified` }));
  }))();
}
function sr(e) {
  let t = (0, lr.c)(22),
    {
      amount: n,
      currency: r,
      screenReaderText: i,
      strikethrough: a,
      redesigned: o,
      compact: s,
    } = e,
    c = a !== void 0 && a,
    l = o !== void 0 && o,
    u = s !== void 0 && s,
    d = u ? `pricing-column-new-design-cost` : void 0,
    f = u ? `items-start gap-0.5` : l && `items-start`,
    p = c ? `text-(--text-tertiary)` : `text-(--text-primary)`,
    m;
  t[0] !== f || t[1] !== p
    ? ((m = [`flex`, f, p].filter(Boolean)), (t[0] = f), (t[1] = p), (t[2] = m))
    : (m = t[2]);
  let h = m.join(` `),
    g;
  t[3] === i
    ? (g = t[4])
    : ((g = (0, ur.jsx)(`span`, { className: `sr-only`, children: i })),
      (t[3] = i),
      (t[4] = g));
  let _ = u ? `pricing-column-new-design-currency` : void 0,
    v = u
      ? `text-base leading-[26px] font-normal tracking-[-0.32px]`
      : l
        ? `text-[56px] leading-none font-normal tracking-[-0.6px]`
        : `text-xl text-gray-500 text-secondary`,
    y;
  t[5] !== r || t[6] !== _ || t[7] !== v
    ? ((y = (0, ur.jsx)(`span`, {
        "aria-hidden": `true`,
        "data-testid": _,
        className: v,
        children: r,
      })),
      (t[5] = r),
      (t[6] = _),
      (t[7] = v),
      (t[8] = y))
    : (y = t[8]);
  let b = u ? `pricing-column-new-design-amount` : void 0,
    x = u
      ? `text-[40px] leading-[40px] font-normal tracking-[-0.6px]`
      : l
        ? `text-[56px] leading-none font-normal tracking-[-0.6px]`
        : `text-5xl font-medium`,
    S = c && `line-through`,
    C;
  t[9] !== x || t[10] !== S
    ? ((C = [x, S].filter(Boolean)), (t[9] = x), (t[10] = S), (t[11] = C))
    : (C = t[11]);
  let w = C.join(` `),
    T;
  t[12] !== n || t[13] !== b || t[14] !== w
    ? ((T = (0, ur.jsx)(`span`, {
        "aria-hidden": `true`,
        "data-testid": b,
        className: w,
        children: n,
      })),
      (t[12] = n),
      (t[13] = b),
      (t[14] = w),
      (t[15] = T))
    : (T = t[15]);
  let E;
  return (
    t[16] !== y || t[17] !== T || t[18] !== d || t[19] !== h || t[20] !== g
      ? ((E = (0, ur.jsxs)(`div`, {
          "data-testid": d,
          className: h,
          children: [g, y, T],
        })),
        (t[16] = y),
        (t[17] = T),
        (t[18] = d),
        (t[19] = h),
        (t[20] = g),
        (t[21] = E))
      : (E = t[21]),
    E
  );
}
function cr(e) {
  let t = (0, lr.c)(12),
    { redesigned: n, hidden: r, children: i, discountExpiration: a } = e,
    o = n !== void 0 && n,
    s = r !== void 0 && r,
    c = `pricing-column-price-frequency mt-auto mb-0.5 flex h-full flex-col items-start ${o ? `justify-end pb-0.5` : ``}`,
    l = `w-full text-(--text-secondary) ${o ? `text-base leading-[26px] font-normal tracking-[-0.32px]` : `text-[11px]`}`,
    u;
  t[0] !== i || t[1] !== l
    ? ((u = (0, ur.jsx)(`p`, { className: l, children: i })),
      (t[0] = i),
      (t[1] = l),
      (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] === a
    ? (d = t[4])
    : ((d = (0, ur.jsx)(`p`, {
        className: `text-xs text-(--text-secondary)`,
        children: a,
      })),
      (t[3] = a),
      (t[4] = d));
  let f;
  t[5] !== c || t[6] !== u || t[7] !== d
    ? ((f = (0, ur.jsxs)(`div`, { className: c, children: [u, d] })),
      (t[5] = c),
      (t[6] = u),
      (t[7] = d),
      (t[8] = f))
    : (f = t[8]);
  let p;
  return (
    t[9] !== s || t[10] !== f
      ? ((p = (0, ur.jsx)(`div`, {
          className: `flex items-baseline gap-1.5`,
          hidden: s,
          children: f,
        })),
        (t[9] = s),
        (t[10] = f),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
var lr, ur;
function dr() {
  return (dr = e(() => {
    ((lr = z()), (ur = N()));
  }))();
}
function fr(e) {
  let t = (0, pr.c)(7),
    { title: n, description: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, mr.jsx)(`p`, { className: `font-medium`, children: n })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, mr.jsx)(`p`, { className: `mt-1`, children: r })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, mr.jsxs)(`div`, {
          className: `mb-3 rounded-lg bg-(--bg-tertiary) p-3 text-sm text-(--text-secondary)`,
          role: `status`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
var pr, mr;
function hr() {
  return (hr = e(() => {
    ((pr = z()), (mr = N()));
  }))();
}
function gr({ config: e, price: t, amount: n }) {
  if (
    n == null ||
    n <= 0 ||
    t?.amount == null ||
    (t.tax !== `inclusive` && t.tax !== `exclusive`) ||
    !e?.symbol_code ||
    !e.tax_type
  )
    return null;
  let r =
    t.tax === `inclusive`
      ? e.vat_display?.inclusive_tax_display
      : e.vat_display?.exclusive_tax_display;
  if (r !== `tax_name_only` && r !== `with_amount`) return null;
  let i = r === `with_amount` && e.tax_percent == null ? `tax_name_only` : r,
    a = null;
  return (
    i === `with_amount` &&
      e.tax_percent != null &&
      (a = Ut({
        amount: n,
        taxPercent: e.tax_percent,
        inclusive: t.tax === `inclusive`,
        roundToPrecision: e.minor_unit_exponent ?? void 0,
      })),
    {
      message:
        i === `with_amount`
          ? Pn.subscriptionFrequencyTaxInformationWithAmountSuffix
          : Pn.subscriptionFrequencyTaxInformationSuffix,
      taxType: e.tax_type,
      taxBehavior: t.tax,
      taxAmount: a,
      currency: e.symbol_code,
      displayOption: i,
    }
  );
}
function _r() {
  return (_r = e(() => {
    (zt(), Fn());
  }))();
}
function vr(e) {
  let t = (0, yr.c)(16),
    n = E(),
    r,
    i,
    a,
    o,
    s,
    c;
  if (t[0] !== n || t[1] !== e) {
    c = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let t = gr(e);
      if (t == null) {
        c = null;
        break bb0;
      }
      ((r = y),
        (s = t.message),
        (i = t.taxType),
        (a = t.taxBehavior),
        (o =
          t.taxAmount == null
            ? void 0
            : n.formatNumber(t.taxAmount, {
                style: `currency`,
                currency: t.currency,
                currencyDisplay: `narrowSymbol`,
                trailingZeroDisplay: `stripIfInteger`,
              })));
    }
    ((t[0] = n),
      (t[1] = e),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c));
  } else
    ((r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]), (c = t[7]));
  if (c !== Symbol.for(`react.early_return_sentinel`)) return c;
  let l;
  t[8] !== i || t[9] !== a || t[10] !== o
    ? ((l = { tax_type: i, tax_behavior: a, tax_amount: o }),
      (t[8] = i),
      (t[9] = a),
      (t[10] = o),
      (t[11] = l))
    : (l = t[11]);
  let u;
  return (
    t[12] !== r || t[13] !== s || t[14] !== l
      ? ((u = (0, br.jsx)(r, { ...s, values: l })),
        (t[12] = r),
        (t[13] = s),
        (t[14] = l),
        (t[15] = u))
      : (u = t[15]),
    u
  );
}
var yr, br;
function xr() {
  return (xr = e(() => {
    ((yr = z()), b(), _r(), (br = N()));
  }))();
}
function Sr({
  isFree: e,
  compactSurface: t,
  workContext: n,
  contextualPricing: r,
  unifiedCards: i,
}) {
  return e && !t && !n && !r && !i;
}
function Cr(e) {
  return {
    showNewHeader: !0,
    showNewValueProps: e.showNewValueProps,
    showProToggle: e.showProToggle,
    showNewDesign: e.showNewDesign,
    showCardOutline: e.showNewDesign,
    keepBusinessOriginal: !1,
    pricingCardRedesign: !0,
    highlightValueProps: !0,
    highlightBackground:
      e.highlightBackground === `new_gradient` ||
      e.highlightBackground === `colorless`
        ? e.highlightBackground
        : `gradient`,
    highlightedBorder: e.showNewDesign ? `accent` : `default`,
    upgradeButtonIcon: !0,
  };
}
function wr(e, t) {
  if (e === `go` || e === `plus` || e === `pro`)
    return t ? [e, `free`] : [`free`, e];
}
function Tr({
  initialSelectedTab: e,
  isFreeAccount: t,
  isInAppSurface: n,
  hasExpandedSeeAllPlansView: r,
  selectedTab: i,
  seeAllPlansFocusedPlanOrder: a,
}) {
  return e === `personal` && t && !n && !r && i === `personal` && a != null;
}
function Er({
  selectedTab: e,
  isMobileWeb: t,
  isCurrentAccountPlusFreeTrialEligible: n,
  shouldAutoApplyPlusOneMonthFreePromo: r,
  isDesktopFreePlusOnlyEnabled: i,
}) {
  return e === `personal` && !t && n && r && i;
}
function Dr({
  isFormerPlusFreeAccount: e,
  userCreated: t,
  nowSeconds: n = Date.now() / 1e3,
}) {
  return e && t != null && Number.isFinite(t) && t > 0 && n - t > 604800;
}
function Or({
  isEligible: e,
  isFullscreen: t,
  isPersonalTab: n,
  hasLoadedBillingDetails: r,
  hasContextualUpsell: i,
  hasPromotionalOffer: a,
  hasConflictingPlanTarget: o,
}) {
  return e && t && n && r && !i && !a && !o;
}
var kr, Ar;
function jr() {
  return (jr = e(() => {
    ((kr = {
      highlightBackground: `gradient`,
      showNewDesign: !1,
      showNewValueProps: !1,
      showProToggle: !1,
    }),
      Cr(kr),
      (Ar = {
        showCardOutline: !1,
        showNewHeader: !1,
        showNewValueProps: !1,
        showProToggle: !1,
        showNewDesign: !1,
        keepBusinessOriginal: !1,
        pricingCardRedesign: !1,
        highlightValueProps: !1,
        highlightBackground: `gradient`,
        highlightedBorder: `accent`,
        upgradeButtonIcon: !1,
      }));
  }))();
}
function Mr(e) {
  let {
      ariaLabel: t,
      isCompact: n = !1,
      size: r = `small`,
      variant: i = `default`,
      className: a,
      highlightClassName: o,
      highlightTransition: s,
      itemButtonClassName: c,
      itemClassName: l,
      items: u,
      onChange: d,
      onGutterActivate: p,
      onSelectedItemActivate: m,
      value: h,
    } = e,
    g = (0, Ir.useId)(),
    _ = (0, Ir.useRef)(null),
    v = (0, Ir.useRef)(!1),
    y = { gridTemplateColumns: `repeat(${u.length}, minmax(0, 1fr))` };
  return (
    zr(() => {
      if (!v.current) return;
      v.current = !1;
      let e = _.current?.querySelector(`[data-state="on"]`);
      e && e !== document.activeElement && e.focus({ preventScroll: !0 });
    }, [h]),
    (0, Lr.jsx)(oe, {
      ref: _,
      type: `single`,
      "aria-label": t,
      onClick: (e) => {
        p == null ||
          (e.target instanceof Element &&
            e.target.closest(`[role="radio"], [data-disabled]`) != null) ||
          ((v.current = !0), p());
      },
      onValueChange: (e) => {
        let t = u.find((t) => t.value === e);
        if (t != null && !t.disabled) {
          ((v.current = !0), d(t.value));
          return;
        }
        e === `` && m != null && ((v.current = !0), m(h));
      },
      value: h,
      className: f(
        `relative rounded-full p-1 select-none`,
        p != null && `cursor-pointer`,
        i !== `ghost` && `bg-[var(--main-surface-tertiary,var(--bg-tertiary))]`,
        a,
      ),
      children: (0, Lr.jsxs)(`div`, {
        className: `relative h-full`,
        children: [
          (0, Lr.jsx)(`div`, {
            className: `pointer-events-none absolute inset-0 grid gap-1`,
            style: y,
            children: u.map((e) =>
              (0, Lr.jsx)(
                `div`,
                {
                  className: `relative rounded-full`,
                  children:
                    h === e.value
                      ? (0, Lr.jsx)(Fr, {
                          className: e.className,
                          highlightClassName: o,
                          highlightLayoutId: g,
                          highlightTransition: s,
                        })
                      : null,
                },
                e.value,
              ),
            ),
          }),
          (0, Lr.jsx)(`div`, {
            className: `relative z-10 grid h-full gap-1`,
            style: y,
            children: u.map((e) =>
              (0, Rr.createElement)(Pr, {
                ...e,
                key: e.value,
                isCompact: n,
                size: r,
                isSelected: h === e.value,
                itemButtonClassName: c,
                itemClassName: l,
              }),
            ),
          }),
        ],
      }),
    })
  );
}
function Nr({
  leftItem: e,
  onChange: t,
  rightItem: n,
  shouldToggleSelected: r = !0,
  value: i,
  ...a
}) {
  let o = (r) => {
    let i = r === e.value ? n : e;
    i.disabled || t(i.value);
  };
  return (0, Lr.jsx)(Mr, {
    ...a,
    items: [e, n],
    onChange: t,
    onGutterActivate: () => {
      o(i);
    },
    onSelectedItemActivate: r
      ? (e) => {
          o(e);
        }
      : void 0,
    value: i,
  });
}
function Pr({
  ariaLabel: e,
  disabled: t = !1,
  tooltip: n,
  isSelected: r,
  label: i,
  value: a,
  isCompact: o = !1,
  size: s = `small`,
  itemButtonClassName: c,
  itemClassName: l,
}) {
  let [u, d] = (0, Ir.useState)(!1),
    p =
      s === `large`
        ? `px-6 py-2 text-sm`
        : o
          ? `px-3 py-1 text-xs`
          : `px-3 py-1.5 text-sm`;
  return (0, Lr.jsxs)(C.Root, {
    open: n != null && u,
    onOpenChange: d,
    children: [
      (0, Lr.jsx)(C.Trigger, {
        children: (0, Lr.jsx)(`div`, {
          onClick:
            t && n != null
              ? (e) => {
                  (e.preventDefault(), d(!0));
                }
              : void 0,
          "aria-label": n == null ? void 0 : e,
          "aria-description": t ? n : void 0,
          "data-disabled": t || void 0,
          tabIndex: t && n != null ? 0 : void 0,
          className: f(
            `relative h-full rounded-full text-center font-medium`,
            t && `cursor-not-allowed`,
            l,
          ),
          children: (0, Lr.jsx)(ye, {
            "aria-label": e,
            "aria-description": n,
            disabled: t,
            className: f(
              `box-border flex h-full w-full cursor-pointer items-center justify-center rounded-[inherit]`,
              p,
              t && `cursor-not-allowed opacity-50`,
              t && n != null && `pointer-events-none`,
              { "text-(--text-primary)": r, "text-(--text-tertiary)": !r },
              c,
            ),
            value: a,
            children: i,
          }),
        }),
      }),
      n == null
        ? null
        : (0, Lr.jsx)(C.Content, {
            className: `z-50`,
            side: `bottom`,
            maxWidth: 187,
            gutterSize: `sm`,
            compact: !0,
            children: n,
          }),
    ],
  });
}
function Fr({
  className: e,
  highlightClassName: t,
  highlightLayoutId: n,
  highlightTransition: r,
}) {
  return (0, Lr.jsx)(D.div, {
    transition: r ?? { duration: 0.05 },
    layoutId: n,
    className: f(
      `bg-(--bg-primary) absolute inset-0 box-content h-full rounded-full shadow-sm`,
      t,
      e,
    ),
  });
}
var Ir, Lr, Rr, zr;
function Br() {
  return (Br = e(() => {
    (k(),
      xe(),
      V(),
      (Ir = le()),
      i(),
      (Lr = N()),
      (Rr = le()),
      (zr = typeof document > `u` ? Ir.useEffect : Ir.useLayoutEffect));
  }))();
}
function Vr() {
  return (Vr = e(() => {
    Br();
  }))();
}
var Hr;
function Ur() {
  return (Ur = e(() => {
    (P(),
      ve(),
      u(),
      p(),
      (Hr = L(c, (e) => ({
        queryKey: [`pricing-user-created`, e],
        enabled: e != null,
        staleTime: 1 / 0,
        retry: !1,
        queryFn: async ({ signal: e }) => {
          let t = await a.safeGet(`/me`, { signal: e });
          return (
            T({ created: _().positive() }).safeParse(t).data?.created ?? null
          );
        },
      }))));
  }))();
}
var Wr, Gr, Kr, qr;
function Jr() {
  return (Jr = e(() => {
    ((Wr = `_page_1f9lg_1`),
      (Gr = `_dismiss_1f9lg_9`),
      (Kr = `_planName_1f9lg_23`),
      (qr = { page: Wr, dismiss: Gr, planName: Kr }));
  }))();
}
function Yr(
  {
    currentPlan: e,
    showProMax: t,
    defaultTab: n,
    isNoPaymentTrial: r,
    offers: i,
    highlightPlan: a,
  },
  o = !1,
) {
  let s = Ke(e)?.pricePlan;
  return (
    t === !0 &&
    s != null &&
    (o || s !== R.FREE) &&
    n !== `business` &&
    !r &&
    Object.keys(i ?? {}).length === 0 &&
    (a == null || a === `pro`)
  );
}
function Xr(e) {
  let t = (0, mi.c)(105),
    n = me(c),
    r = he(),
    i = Qe(),
    { accountId: a, userId: o } = s(),
    [l] = (0, hi.useState)(Zr),
    [u, d] = (0, hi.useState)(null),
    f = A(`3600660324`),
    p = A(`2238071649`),
    m = A(`3951521873`),
    h = A(`3546534689`),
    g = e.currentPlan === R.FREE,
    _ = a != null,
    v;
  t[0] === _ ? (v = t[1]) : ((v = { enabled: _ }), (t[0] = _), (t[1] = v));
  let { data: y, isError: b } = M(de, a, v),
    x =
      !b &&
      a != null &&
      y?.accounts[a]?.is_eligible_for_pro_200_pause_2026_09 === !0,
    S = h && !x,
    C = S && e.currentPlan === R.PROLITE,
    w;
  t[2] === C
    ? (w = t[3])
    : ((w = { enabled: C, includePaymentMethod: !0 }), (t[2] = C), (t[3] = w));
  let { data: T } = Ae(w),
    E;
  t[4] === C ? (E = t[5]) : ((E = { enabled: C }), (t[4] = C), (t[5] = E));
  let { data: D } = De(E),
    ee = A(`2199741681`),
    k;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = { disableExposureLog: !0 }), (t[6] = k))
    : (k = t[6]);
  let te = j(`3950229590`, k),
    ne;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = { disableExposureLog: !0 }), (t[7] = ne))
    : (ne = t[7]);
  let re = j(`3634679245`, ne),
    ie;
  t[8] === e.offers
    ? (ie = t[9])
    : ((ie = Object.keys(e.offers ?? {})), (t[8] = e.offers), (t[9] = ie));
  let ae = ie.length === 0,
    oe;
  t[10] === ae
    ? (oe = t[11])
    : ((oe = { disableExposureLog: ae }), (t[10] = ae), (t[11] = oe));
  let se = j(`3768341700`, oe),
    ce = O(`635008376`),
    le;
  t[12] === ce
    ? (le = t[13])
    : ((le = ce.get(`show_see_all_plans_button`, ``)),
      (t[12] = ce),
      (t[13] = le));
  let ue = le,
    fe = e.currentPlan !== R.FREE || ue !== ``,
    N;
  t[14] === fe
    ? (N = t[15])
    : ((N = { disableExposureLog: fe }), (t[14] = fe), (t[15] = N));
  let P = j(`1678265887`, N),
    F = j(`2707980096`),
    I = a == null ? void 0 : y?.accounts[a],
    L =
      I?.entitlement.has_active_subscription === !0 &&
      I.last_active_subscription.purchase_origin_platform ===
        `chatgpt_no_payment_trial`,
    pe;
  t[16] !== g || t[17] !== p
    ? ((pe =
        p &&
        Sr({
          isFree: g,
          compactSurface: !1,
          workContext: !1,
          contextualPricing: !1,
          unifiedCards: !1,
        })),
      (t[16] = g),
      (t[17] = p),
      (t[18] = pe))
    : (pe = t[18]);
  let ge = pe,
    _e;
  t[19] !== L || t[20] !== e || t[21] !== ge || t[22] !== u || t[23] !== m
    ? ((_e =
        ge &&
        e.pricingInfo != null &&
        !(
          Yr({ ...e, showProMax: m, isNoPaymentTrial: L }, !0) &&
          (u ?? e.defaultTab ?? `personal`) === `personal`
        )),
      (t[19] = L),
      (t[20] = e),
      (t[21] = ge),
      (t[22] = u),
      (t[23] = m),
      (t[24] = _e))
    : (_e = t[24]);
  let z = _e,
    B = !z,
    V;
  t[25] === B
    ? (V = t[26])
    : ((V = { disableExposureLog: B }), (t[25] = B), (t[26] = V));
  let ve = j(`2105843363`, V),
    ye;
  t[27] !== ve || t[28] !== z
    ? ((ye = z
        ? Cr({
            highlightBackground: ve.get(`highlight_background`, `gradient`),
            showProToggle: ve.get(`show_pro_toggle`, !1),
            showNewValueProps: ve.get(`show_new_value_props`, !1),
            showNewDesign: ve.get(`show_new_design`, !1),
          })
        : Ar),
      (t[27] = ve),
      (t[28] = z),
      (t[29] = ye))
    : (ye = t[29]);
  let H = ye,
    be;
  t[30] !== I || t[31] !== L || t[32] !== e || t[33] !== m
    ? ((be =
        !Yr({ ...e, showProMax: m, isNoPaymentTrial: L }) &&
        rn(I, e.currentPlan)),
      (t[30] = I),
      (t[31] = L),
      (t[32] = e),
      (t[33] = m),
      (t[34] = be))
    : (be = t[34]);
  let xe = be,
    Se = !xe,
    Ce;
  t[35] === Se
    ? (Ce = t[36])
    : ((Ce = { disableExposureLog: Se }), (t[35] = Se), (t[36] = Ce));
  let we = O(`4227172377`, Ce),
    Te = !xe,
    Oe;
  t[37] === Te
    ? (Oe = t[38])
    : ((Oe = { disableExposureLog: Te }), (t[37] = Te), (t[38] = Oe));
  let ke = j(`3636332248`, Oe),
    je;
  t[39] !== xe || t[40] !== ke || t[41] !== we
    ? ((je = xe ? nr({ rolloutConfig: we, experimentLayer: ke }) : null),
      (t[39] = xe),
      (t[40] = ke),
      (t[41] = we),
      (t[42] = je))
    : (je = t[42]);
  let Me = je,
    Ne = Me?.surface === `unified`,
    Pe = !Ne,
    Ie;
  t[43] === Pe
    ? (Ie = t[44])
    : ((Ie = { disableExposureLog: Pe }), (t[43] = Pe), (t[44] = Ie));
  let Le = j(`4184702055`, Ie),
    Re;
  t[45] !== e.defaultProPlan ||
  t[46] !== e.defaultTab ||
  t[47] !== e.highlightPlan ||
  t[48] !== e.offers ||
  t[49] !== p ||
  t[50] !== Ne
    ? ((Re =
        Ne &&
        e.defaultTab == null &&
        e.highlightPlan == null &&
        e.defaultProPlan == null &&
        Object.keys(e.offers ?? {}).length === 0 &&
        p),
      (t[45] = e.defaultProPlan),
      (t[46] = e.defaultTab),
      (t[47] = e.highlightPlan),
      (t[48] = e.offers),
      (t[49] = p),
      (t[50] = Ne),
      (t[51] = Re))
    : (Re = t[51]);
  let ze = Re,
    Be = !ze,
    Ve;
  t[52] === Be
    ? (Ve = t[53])
    : ((Ve = { disableExposureLog: Be }), (t[52] = Be), (t[53] = Ve));
  let He = j(`2232987532`, Ve),
    Ue = g && a != null && $e(y?.accounts[a]),
    { data: We } = M(Hr, o, { enabled: Ue }),
    Ge =
      Or({
        isEligible: Dr({
          isFormerPlusFreeAccount: Ue,
          userCreated: We,
          nowSeconds: l,
        }),
        isFullscreen: !0,
        isPersonalTab: !0,
        hasLoadedBillingDetails: e.pricingInfo != null,
        hasContextualUpsell: !1,
        hasPromotionalOffer: Object.keys(e.offers ?? {}).length > 0,
        hasConflictingPlanTarget:
          e.highlightPlan != null && e.highlightPlan !== `plus`,
      }) && re.get(`show_churned_plus_pricing_vision`, !1),
    Ke;
  t[54] !== ue || t[55] !== P
    ? ((Ke =
        ue === ``
          ? P.get(`web_show_see_all_pricing_plan`, !1)
          : ue === `enabled`),
      (t[54] = ue),
      (t[55] = P),
      (t[56] = Ke))
    : (Ke = t[56]);
  let qe;
  t[57] === F
    ? (qe = t[58])
    : ((qe = F.get(`show_desktop_free_plus_only_for_plus_trial_eligible`, !1)),
      (t[57] = F),
      (t[58] = qe));
  let Je;
  t[59] !== se || t[60] !== e.offers
    ? ((Je =
        Object.keys(e.offers ?? {}).length === 0
          ? `control`
          : se.get(`plus_free_trial_cta_copy_variant`, `control`)),
      (t[59] = se),
      (t[60] = e.offers),
      (t[61] = Je))
    : (Je = t[61]);
  let Ye;
  t[62] !== Ne || t[63] !== Le
    ? ((Ye = Ne && Le.get(`show_personal_plans_first`, !1)),
      (t[62] = Ne),
      (t[63] = Le),
      (t[64] = Ye))
    : (Ye = t[64]);
  let Xe;
  t[65] !== ze || t[66] !== He
    ? ((Xe = ze && He.get(`default_plus_pricing_to_pro_100`, !1)),
      (t[65] = ze),
      (t[66] = He),
      (t[67] = Xe))
    : (Xe = t[67]);
  let Ze;
  t[68] !== T?.isEnabled ||
  t[69] !== i ||
  t[70] !== D ||
  t[71] !== e ||
  t[72] !== n ||
  t[73] !== r
    ? ((Ze = (t) => {
        (e.modal && e.onBack(),
          Fe(n, {
            audience: `personal`,
            checkoutKind: `standalone_credit`,
            entryPoint: `pro_purchase_pause`,
          }),
          i({
            event: t,
            intent: `purchase`,
            hasSavedPaymentMethod:
              D == null ? void 0 : D.payment_methods.length > 0,
            isAutoReloadEnabled: T?.isEnabled ?? !1,
            isCustomCheckoutEnabled: nt(r, `personal`),
            legacyUrl: Ee,
            source: `pro_purchase_pause`,
          }));
      }),
      (t[68] = T?.isEnabled),
      (t[69] = i),
      (t[70] = D),
      (t[71] = e),
      (t[72] = n),
      (t[73] = r),
      (t[74] = Ze))
    : (Ze = t[74]);
  let et = (h && x) || !ge || H.showProToggle,
    tt;
  t[75] !== te || t[76] !== ee
    ? ((tt = ee && te.get(`enabled_custom_checkout_for_team`, !0)),
      (t[75] = te),
      (t[76] = ee),
      (t[77] = tt))
    : (tt = t[77]);
  let rt = I?.entitlement.scheduled_plan_change,
    it = I?.eligible_offers,
    at =
      I?.entitlement.has_active_subscription === !0 ||
      I?.account.has_previously_paid_subscription === !0,
    ot;
  return (
    t[78] !== L ||
    t[79] !== Me ||
    t[80] !== S ||
    t[81] !== e ||
    t[82] !== f ||
    t[83] !== m ||
    t[84] !== p ||
    t[85] !== Ge ||
    t[86] !== Ke ||
    t[87] !== qe ||
    t[88] !== Je ||
    t[89] !== Ye ||
    t[90] !== Xe ||
    t[91] !== Ze ||
    t[92] !== et ||
    t[93] !== tt ||
    t[94] !== rt ||
    t[95] !== it ||
    t[96] !== at ||
    t[97] !== H.highlightBackground ||
    t[98] !== H.highlightValueProps ||
    t[99] !== H.pricingCardRedesign ||
    t[100] !== H.showCardOutline ||
    t[101] !== H.showNewDesign ||
    t[102] !== H.showNewHeader ||
    t[103] !== H.showNewValueProps
      ? ((ot = (0, Q.jsx)(Qr, {
          onTabChange: d,
          ...e,
          seeAllPlansEnabled: Ke,
          desktopFreePlusOnlyEnabled: qe,
          freeTrialCtaVariant: Je,
          plusPricingControls: Me,
          personalPlansFirst: Ye,
          highlightPro: Xe,
          showGo: f,
          showProlite: p,
          showProMax: m,
          proPurchasePaused: S,
          onAddCredits: Ze,
          showProToggle: et,
          compact: H.showNewDesign,
          redesigned: H.pricingCardRedesign,
          showCardOutline: H.showCardOutline,
          highlightValueProps: H.highlightValueProps,
          highlightBackground: H.highlightBackground,
          showNewHeader: H.showNewHeader,
          showNewValueProps: H.showNewValueProps,
          showPremiumSeats: tt,
          isNoPaymentTrial: L,
          scheduledPlanChange: rt,
          eligibleOffers: it,
          showRejoinPlus: Ge,
          showBillingHelp: at,
        })),
        (t[78] = L),
        (t[79] = Me),
        (t[80] = S),
        (t[81] = e),
        (t[82] = f),
        (t[83] = m),
        (t[84] = p),
        (t[85] = Ge),
        (t[86] = Ke),
        (t[87] = qe),
        (t[88] = Je),
        (t[89] = Ye),
        (t[90] = Xe),
        (t[91] = Ze),
        (t[92] = et),
        (t[93] = tt),
        (t[94] = rt),
        (t[95] = it),
        (t[96] = at),
        (t[97] = H.highlightBackground),
        (t[98] = H.highlightValueProps),
        (t[99] = H.pricingCardRedesign),
        (t[100] = H.showCardOutline),
        (t[101] = H.showNewDesign),
        (t[102] = H.showNewHeader),
        (t[103] = H.showNewValueProps),
        (t[104] = ot))
      : (ot = t[104]),
    ot
  );
}
function Zr() {
  return Date.now() / 1e3;
}
function Qr(e) {
  let n = (0, mi.c)(65),
    {
      currentPlan: i,
      onTabChange: a,
      isNoPaymentTrial: l,
      scheduledPlanChange: u,
      eligibleOffers: d,
      defaultTab: f,
      highlightPlan: p,
      defaultProPlan: m,
      defaultBillingPeriod: h,
      plusPricingControls: _,
      personalPlansFirst: b,
      highlightPro: x,
      loadingTargetPlan: S,
      pricingInfo: C,
      pricingUnavailable: w,
      disabled: T,
      blockedUpgradeAction: D,
      isSubscriptionScheduleLoading: O,
      onRetryPricing: ee,
      onBack: k,
      onCtaClick: te,
      onRenewCurrentPlan: ne,
      onAddCredits: j,
      onOpenExistingWorkspace: re,
      showGo: ie,
      showProlite: ae,
      showProMax: M,
      proPurchasePaused: oe,
      showPremiumSeats: ce,
      showRejoinPlus: le,
      showStaticRejoinPlusCta: ue,
      showBillingHelp: de,
      showProToggle: fe,
      compact: N,
      redesigned: P,
      showCardOutline: F,
      highlightValueProps: I,
      showNewHeader: L,
      showNewValueProps: he,
      highlightBackground: _e,
      modal: z,
      offers: B,
      explicitOfferPlan: V,
      daysUntilPlanRenews: ve,
      freeTrialCtaVariant: ye,
      seeAllPlansEnabled: H,
      desktopFreePlusOnlyEnabled: xe,
      pricingSessionId: Se,
      paidPlanCtaMessage: Ce,
    } = e,
    we = l !== void 0 && l,
    Ee = h === void 0 ? `year` : h,
    De = b !== void 0 && b,
    Oe = x !== void 0 && x,
    ke = S === void 0 ? null : S,
    Ae = w !== void 0 && w,
    je = T !== void 0 && T,
    Me = O !== void 0 && O,
    Ne = ie === void 0 || ie,
    Pe = ae !== void 0 && ae,
    Fe = M !== void 0 && M,
    Le = oe !== void 0 && oe,
    Re = ce !== void 0 && ce,
    He = le !== void 0 && le,
    Ue = ue !== void 0 && ue,
    Ge = de !== void 0 && de,
    qe = fe === void 0 || fe,
    Ye = N !== void 0 && N,
    Xe = P === void 0 || P,
    Ze = F !== void 0 && F,
    Qe = I === void 0 || I,
    $e = L === void 0 || L,
    nt = he !== void 0 && he,
    at = _e === void 0 ? `gradient` : _e,
    ct = z !== void 0 && z,
    lt = ye === void 0 ? `control` : ye,
    ut = H !== void 0 && H,
    dt = xe !== void 0 && xe,
    gt = me(c),
    vt = s(),
    U = E(),
    Et = et(),
    Dt = be() ?? !1,
    [kt, At] = (0, hi.useState)(null),
    Rt = i === R.FREE_WORKSPACE,
    zt = Ke(i)?.pricePlan,
    Ut = i === R.PROLITE || i === R.PRO || i === R.PROMAX,
    Xt = Yr(
      {
        currentPlan: i,
        showProMax: Fe,
        defaultTab: f,
        isNoPaymentTrial: we,
        offers: B,
        highlightPlan: p,
      },
      !0,
    ),
    Qt = Xt && i !== R.FREE,
    nn = !Qt && _?.surface === `unified`,
    rn = Ke(u?.plan_type),
    an =
      !we &&
      zt != null &&
      rn != null &&
      ze({ currentPlan: zt, targetPlan: rn.pricePlan }) === `downgrade`,
    cn;
  n[0] === i ? (cn = n[1]) : ((cn = pe(i)), (n[0] = i), (n[1] = cn));
  let un = cn,
    K =
      zt == null || nn
        ? `business`
        : (kt ?? f ?? (Qt ? `personal` : _?.defaultTab) ?? `personal`),
    fn = K === `business` && !nn,
    q = Xt && K === `personal`,
    pn = q || Ye,
    J = q || Xe,
    mn = q || Ze,
    hn = q || Qe,
    gn = q || $e,
    bn = q || nt,
    Y = q ? `new_gradient` : at,
    xn = ge(`(width < 48rem)`),
    [Cn, wn] = (0, hi.useState)(!1),
    Tn = Qt && K === `personal` && (!Cn || !Ut),
    En = Qt && K === `personal` && !Cn && (Ut || m != null),
    Dn = Qt && K === `personal` && !Cn && (En || i === R.PLUS),
    On = Qt && K === `personal` && !Tn,
    jn = [R.PROLITE, R.PRO, R.PROMAX].find((e) => B?.[e] != null) ?? null,
    Nn = wr(p ?? `plus`, xn),
    Pn =
      ut &&
      Tr({
        initialSelectedTab: f ?? `personal`,
        selectedTab: K,
        isFreeAccount: i === R.FREE,
        isInAppSurface: !1,
        hasExpandedSeeAllPlansView: Cn,
        seeAllPlansFocusedPlanOrder: Nn,
      }),
    Fn = B?.[R.PLUS],
    Ln =
      Fn != null &&
      `percentage` in Fn.metadata.discount &&
      Fn.metadata.discount.percentage === 100,
    Rn =
      !Cn &&
      Er({
        selectedTab: K,
        isMobileWeb: xn,
        isCurrentAccountPlusFreeTrialEligible: i === R.FREE && Ln,
        shouldAutoApplyPlusOneMonthFreePromo: Ln,
        isDesktopFreePlusOnlyEnabled: dt,
      }),
    [zn, Vn] = (0, hi.useState)(null),
    X = V === R.PROLITE || V === R.PRO || V === R.PROMAX ? V : (jn ?? void 0),
    Hn = Le && i !== R.PRO && i !== R.PROMAX,
    Un = Fe || X === R.PROMAX || zn === R.PROMAX,
    Wn = Fe && X == null && !we && zt != null && zt !== R.FREE,
    Gn = Un ? Wn : qe || Hn,
    Yn =
      (q && i === R.FREE) ||
      Wn ||
      Pe ||
      Hn ||
      X === R.PROLITE ||
      X === R.PROMAX ||
      zn === R.PROLITE ||
      zn === R.PROMAX,
    Xn =
      Wn &&
      ((i === R.PRO && C?.monthlyAmounts.promax != null) || i === R.PROMAX)
        ? R.PROMAX
        : en(i, Yn),
    Zn = Yn || X != null ? (zn ?? X ?? m ?? (Hn ? R.PROLITE : Xn)) : R.PRO,
    [Qn, $n] = (0, hi.useState)(null),
    er = Qn ?? Ee,
    Z = er === `month` ? B?.[R.SELF_SERVE_BUSINESS] : void 0,
    tr =
      Z != null &&
      (!(`value` in Z.metadata.discount) ||
        Z.metadata.discount.currency_code === C?.businessCurrencyCode),
    nr = [];
  if (zt != null) {
    if (K === `business` && !nn) {
      let e = tn(zt);
      nr = e == null ? [] : [e];
    } else {
      let e;
      (n[2] !== i || n[3] !== V || n[4] !== Ne
        ? ((e = (e) => e.id !== `go` || Ne || i === R.GO || V === R.GO),
          (n[2] = i),
          (n[3] = V),
          (n[4] = Ne),
          (n[5] = e))
        : (e = n[5]),
        (nr = $t(zt, Zn).filter(e)));
    }
  }
  if (
    (Qt &&
      K === `personal` &&
      (nr = nr
        .filter((e) => !Dn || e.id === `pro` || (!En && e.id === `plus`))
        .map(oi)),
    (Pn || Rn) && Nn != null)
  ) {
    let e = Rn ? [`free`, `plus`] : [...Nn],
      t = nr.find(
        (e) => e.targetPlan === V || (e.id === `pro` && X != null),
      )?.id;
    (t != null && !e.includes(t) && e.push(t),
      (nr = e.flatMap((e) => nr.filter((t) => t.id === e))));
  }
  if (nn) {
    let e;
    n[6] === B
      ? (e = n[7])
      : ((e = (e) =>
          e.id === `plus` ||
          e.id === `pro` ||
          (e.id === `go` && B?.[R.GO] != null)),
        (n[6] = B),
        (n[7] = e));
    let t;
    (n[8] === Oe
      ? (t = n[9])
      : ((t = (e) => ({ ...e, highlighted: e.id === `pro` && Oe })),
        (n[8] = Oe),
        (n[9] = t)),
      (nr = nr.filter(e).map(t)));
  }
  let ir = A(Fe && nr.some(ai) ? `1219091327` : !1),
    ar = [...nr];
  K === `business` && ar.push({ id: `team` });
  let or = nr.some(ii);
  if (nn) {
    let e = rr({
      showGoOnUnifiedPricing: B?.[R.GO] != null,
      isGoEnabled: or,
      showPersonalPlansFirstOnUnifiedPricing: De,
    });
    ar.sort((t, n) => e.indexOf(t.id) - e.indexOf(n.id));
  }
  let sr = !nn || (p == null ? !Oe : p === `team`),
    cr = sr ? `accent` : `primary`,
    lr = Re && C?.businessAmounts.premium[er] != null,
    ur = Re && ar.some(ri),
    dr;
  n[10] === B
    ? (dr = n[11])
    : ((dr = Object.keys(B ?? {})), (n[10] = B), (n[11] = dr));
  let {
      columnClassName: pr,
      freeColumnClassName: mr,
      unifiedClassName: hr,
    } = Sn({
      showUnifiedPlusBusinessProCards: nn,
      shouldReserveProlitePricePrefixSpace: (i === R.FREE && Pe) || On,
      showPremiumSeatPricing: ur,
      hasInCardBusinessPromotion: Z != null,
      pricingCardRedesign: J,
      hasPromotion: dr.length > 0,
      showGoOnUnifiedPricing: nn && B?.[R.GO] != null,
      isGoEnabled: or,
    }),
    gr = i === R.FREE ? `free` : `paid`,
    _r = Mn(Vt, {
      proTierDesign: q ? gr : void 0,
      includeValueProps: bn,
      useNewHeaderCopy: gn,
      reorderedBusinessProps: bn,
      useNewPrototypeHeaderCopy: gn,
      useNewPrototypeValueProps: bn,
    }),
    yr = {
      free: (Pe ? Pt : xt)(bt),
      go: (Pe ? Bt : It)(bt),
      plus: (Pe ? Mt : Ht)(bt),
      pro: (Yn ? Gt : Ct)(bt),
    },
    br = Pe ? St.headline : qt.headline,
    xr;
  n[12] === br
    ? (xr = n[13])
    : ((xr = {
        free: Lt.headline,
        go: Nt.headlineUpdated,
        plus: Ot.headline,
        pro: Jt.headline,
        team: br,
      }),
      (n[12] = br),
      (n[13] = xr));
  let Sr = xr,
    Cr = J ? _r.team.summary : Sr.team;
  Re && (Cr = J ? sn.publicDescription : sn.priceFirstDescription);
  let Dr = Re
      ? on(bt)
      : (_r.team.featureSections?.[0]?.advertisedFeatures ??
        (Pe ? wt : jt)(bt)),
    Or;
  n[14] !== U || n[15] !== C
    ? ((Or = (e, t) => {
        let n = t !== void 0 && t;
        return C == null
          ? null
          : Yt({
              intl: U,
              amount: e ?? null,
              currencyCode: n ? C.businessCurrencyCode : C.currencyCode,
              minorUnitExponent: n
                ? C.businessMinorUnitExponent
                : C.minorUnitExponent,
            });
      }),
      (n[14] = U),
      (n[15] = C),
      (n[16] = Or))
    : (Or = n[16]);
  let kr = Or,
    Ar;
  n[17] === ct
    ? (Ar = n[18])
    : ((Ar = (e, t) =>
        (0, Q.jsx)(
          Ie,
          {
            href: e,
            initiator: `open_in_browser_bridge`,
            openTarget: ct ? `external-browser` : void 0,
            className: `underline`,
            children: t,
          },
          e,
        )),
      (n[17] = ct),
      (n[18] = Ar));
  let jr = Ar,
    Pr = C?.businessAmounts.standard[er],
    Fr;
  n[19] !== Pr || n[20] !== tr || n[21] !== Z
    ? ((Fr = Pr != null && tr ? Be(Pr, Z.metadata) : Pr),
      (n[19] = Pr),
      (n[20] = tr),
      (n[21] = Z),
      (n[22] = Fr))
    : (Fr = n[22]);
  let Ir = Fr,
    Lr = kr(Pr, !0),
    Rr;
  n[23] !== Ir || n[24] !== kr
    ? ((Rr = kr(Ir, !0)), (n[23] = Ir), (n[24] = kr), (n[25] = Rr))
    : (Rr = n[25]);
  let zr = Rr,
    Br =
      Pr != null && tr
        ? kr(Math.max(0, Je(Pr, Z.metadata.discount)), !0)
        : null,
    Vr =
      Z?.metadata.duration != null && tr && Lr != null && Br != null
        ? ot({
            intl: U,
            planName: `business`,
            promoMetadata: Z.metadata,
            promoCampaignId: Z.campaignId,
            formattedCost: Lr.formatted,
            formattedDiscountedCost: Br.formatted,
            qualifyStandardSeatRenewal:
              ur && (Z.metadata.schedule?.start_after_num_periods ?? 0) === 0,
          })
        : null,
    Hr =
      Z?.metadata.duration == null
        ? void 0
        : (Vr?.scheduledCostDuration ?? it(U, Z.metadata.duration)),
    Ur;
  n[26] !== Z || n[27] !== un || n[28] !== Ce
    ? ((Ur = (0, Q.jsx)(y, {
        id: `pricing.comparison.upgradeBusiness`,
        defaultMessage: `Upgrade to Business`,
        description: `Button to continue to Business workspace purchase`,
      })),
      Ce != null && (Ur = (0, Q.jsx)(y, { ...Ce })),
      un
        ? (Ur = (0, Q.jsx)(y, { ...W.teamPlanCreate }))
        : Z != null &&
          (Ur = (0, Q.jsx)(y, {
            ...(`percentage` in Z.metadata.discount &&
            Z.metadata.discount.percentage === 100 &&
            (Z.metadata.schedule?.start_after_num_periods ?? 0) === 0
              ? rt.claimFreeOffer
              : rt.claimSpecialOffer),
          })),
      (n[26] = Z),
      (n[27] = un),
      (n[28] = Ce),
      (n[29] = Ur))
    : (Ur = n[29]);
  let Wr =
      !q && !we && (i === R.PRO || i === R.PROLITE || (Qt && i === R.PROMAX))
        ? (0, Q.jsx)(y, { tagName: `span`, ...W.proModalTitle })
        : (0, Q.jsx)(y, {
            id: `pricing.comparison.title`,
            tagName: `span`,
            defaultMessage: `Upgrade your plan`,
            description: `Heading of the full-screen plan comparison`,
          }),
    Gr = Ln && nr.some(ni),
    Kr = q
      ? `draggable [&_h2]:text-(length:--font-heading-2xl-size) [&_h2]:leading-10 [&_h2]:font-semibold`
      : `draggable`,
    Jr;
  n[30] !== He || n[31] !== K
    ? ((Jr =
        He && K === `personal`
          ? (0, Q.jsx)(y, { tagName: `span`, ...mt.title })
          : null),
      (n[30] = He),
      (n[31] = K),
      (n[32] = Jr))
    : (Jr = n[32]);
  let Xr =
      !He && Gr && K === `personal`
        ? (0, Q.jsx)(y, { tagName: `span`, ...W.plusFreeTrialModalTitle })
        : null,
    Zr = K !== `personal` || (!He && !Gr) ? Wr : null,
    Qr;
  n[33] !== Jr || n[34] !== Xr || n[35] !== Zr
    ? ((Qr = (0, Q.jsxs)(Q.Fragment, { children: [Jr, Xr, Zr] })),
      (n[33] = Jr),
      (n[34] = Xr),
      (n[35] = Zr),
      (n[36] = Qr))
    : (Qr = n[36]);
  let li;
  n[37] !== He || n[38] !== K
    ? ((li =
        He && K === `personal`
          ? (0, Q.jsx)(`p`, {
              className: `text-base text-secondary`,
              children: (0, Q.jsx)(y, { ...mt.subtitle }),
            })
          : null),
      (n[37] = He),
      (n[38] = K),
      (n[39] = li))
    : (li = n[39]);
  let ui;
  n[40] === Et.right
    ? (ui = n[41])
    : ((ui = { marginInlineEnd: Et.right }), (n[40] = Et.right), (n[41] = ui));
  let di;
  n[42] === U
    ? (di = n[43])
    : ((di = U.formatMessage({
        id: `pricing.comparison.close`,
        defaultMessage: `Close pricing`,
        description: `Accessible label to close the plan comparison and return to ChatGPT`,
      })),
      (n[42] = U),
      (n[43] = di));
  let fi;
  n[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fi = (0, Q.jsx)(se, {})), (n[44] = fi))
    : (fi = n[44]);
  let _i;
  n[45] !== k || n[46] !== di
    ? ((_i = (0, Q.jsx)(v, {
        color: `ghostSecondary`,
        size: `iconCircle`,
        "aria-label": di,
        onClick: k,
        children: fi,
      })),
      (n[45] = k),
      (n[46] = di),
      (n[47] = _i))
    : (_i = n[47]);
  let vi;
  n[48] !== ui || n[49] !== _i
    ? ((vi = (0, Q.jsx)(`div`, {
        className: qr.dismiss,
        style: ui,
        children: _i,
      })),
      (n[48] = ui),
      (n[49] = _i),
      (n[50] = vi))
    : (vi = n[50]);
  let yi;
  n[51] !== Kr || n[52] !== Qr || n[53] !== li || n[54] !== vi
    ? ((yi = (0, Q.jsx)(In, {
        className: Kr,
        title: Qr,
        subtitle: li,
        closeButton: vi,
      })),
      (n[51] = Kr),
      (n[52] = Qr),
      (n[53] = li),
      (n[54] = vi),
      (n[55] = yi))
    : (yi = n[55]);
  let $;
  n[56] !== ee || n[57] !== Ae
    ? (($ = Ae
        ? (0, Q.jsxs)(`div`, {
            className: `flex items-center gap-3 text-sm text-secondary`,
            role: `status`,
            children: [
              (0, Q.jsx)(y, {
                id: `pricing.comparison.unavailable`,
                defaultMessage: `We couldn’t load prices`,
                description: `Shown when plan pricing could not be loaded; the nearby button retries the request`,
              }),
              (0, Q.jsx)(v, {
                onClick: ee,
                color: `outline`,
                size: `dialog`,
                children: (0, Q.jsx)(y, {
                  id: `pricing.comparison.retry`,
                  defaultMessage: `Try again`,
                  description: `Button to retry loading plan prices`,
                }),
              }),
            ],
          })
        : null),
      (n[56] = ee),
      (n[57] = Ae),
      (n[58] = $))
    : ($ = n[58]);
  let bi;
  n[59] === $
    ? (bi = n[60])
    : ((bi = (0, Q.jsx)(Q.Fragment, { children: $ })),
      (n[59] = $),
      (n[60] = bi));
  let xi;
  n[61] === B
    ? (xi = n[62])
    : ((xi = (e) => B?.[e.targetPlan] != null), (n[61] = B), (n[62] = xi));
  let Si =
      !Pn && !Dn
        ? (0, Q.jsx)(Bn, {
            renderLink: (e) =>
              (0, Q.jsx)(Ie, {
                className: `mx-1 font-medium underline`,
                href: `https://openai.com/chatgpt/enterprise/`,
                initiator: `open_in_browser_bridge`,
                openTarget: ct ? `external-browser` : void 0,
                children: e,
              }),
          })
        : null,
    Ci;
  return (
    n[63] === Si
      ? (Ci = n[64])
      : ((Ci = { enterprise: Si }), (n[63] = Si), (n[64] = Ci)),
    (0, Q.jsx)(qn, {
      as: `main`,
      className: qr.page,
      children: (0, Q.jsxs)(Kn, {
        header: yi,
        redesigned: J,
        newDesign: pn,
        introduction: bi,
        audienceSelector:
          zt != null && !nn
            ? (0, Q.jsx)(Nr, {
                size: `large`,
                className: `w-[calc(100vw-3rem)] max-w-[22rem] rounded-[1.25rem]! p-1!`,
                itemClassName: `rounded-[1rem]!`,
                itemButtonClassName: `px-5! py-2! text-sm!`,
                highlightClassName: `rounded-[1rem]!`,
                highlightTransition: {
                  type: `spring`,
                  stiffness: 420,
                  damping: 32,
                  mass: 0.85,
                },
                value: K,
                onChange: (e) => {
                  (At(e),
                    a?.(e),
                    t(gt, tt, {
                      ...Te(
                        new URLSearchParams(window.location.search).get(
                          `referrer`,
                        ) ?? document.referrer,
                        vt.accountId,
                        vt.computeResidency,
                      ),
                      selectedTab: e,
                      previousTab: K,
                      availableTabs: [`personal`, `business`],
                      ...(Se == null ? {} : { pricingSessionId: Se }),
                    }));
                },
                ariaLabel: U.formatMessage({
                  id: `pricing.comparison.audience`,
                  defaultMessage: `Plan type`,
                  description: `Accessible label for choosing personal or business plans`,
                }),
                leftItem: {
                  value: `personal`,
                  label: (0, Q.jsx)(y, {
                    id: `settings.usage.pricingPlanPage.personalTab`,
                    defaultMessage: `Personal`,
                    description: `Personal plans tab`,
                  }),
                },
                rightItem: {
                  value: `business`,
                  label: (0, Q.jsx)(y, {
                    id: `settings.usage.pricingPlanPage.businessTab`,
                    defaultMessage: `Business`,
                    description: `Business plans tab`,
                  }),
                },
              })
            : null,
        grid: {
          columnCount: ar.length + +!!Rt,
          expanded: fn,
          redesigned: J,
          newDesign: pn,
          hasPromotion: nr.some(xi),
          currentPlan: i,
        },
        afterPlans:
          Pn || Dn
            ? (0, Q.jsx)(`div`, {
                className: `mt-6 flex justify-center md:mt-8`,
                children: (0, Q.jsx)(Jn, { onClick: () => wn(!0) }),
              })
            : null,
        footer: Ci,
        children: [
          Rt
            ? (0, Q.jsxs)(si, {
                planId: `free_workspace`,
                wide: !0,
                highlighted: !1,
                compact: pn,
                highlightBackground: Y,
                redesigned: J,
                showCardOutline: mn,
                highlightValueProps: hn,
                children: [
                  (0, Q.jsx)(`h2`, {
                    className: qr.planName,
                    children: (0, Q.jsx)(y, {
                      id: `pricing.comparison.freeWorkspace`,
                      defaultMessage: `Free workspace`,
                      description: `Current free Business workspace shown beside the paid Business plan in pricing`,
                    }),
                  }),
                  (0, Q.jsx)(v, {
                    color: `outlineGhost`,
                    disabled: !0,
                    children: (0, Q.jsx)(y, {
                      id: `pricing.comparison.currentWorkspacePlan`,
                      defaultMessage: `Your current plan`,
                      description: `Disabled button identifying the current free Business workspace plan in pricing`,
                    }),
                  }),
                ],
              })
            : null,
          ar.map((e) => {
            if (e.id === `team`)
              return (0, Q.jsx)(
                si,
                {
                  planId: `team`,
                  className: pr,
                  wide: fn,
                  highlighted: sr,
                  compact: pn,
                  highlightBackground: Y,
                  redesigned: J,
                  showCardOutline: mn,
                  highlightValueProps: hn,
                  children: (0, Q.jsx)(_n, {
                    type: sr ? `highlight` : `standard`,
                    redesigned: J,
                    compact: pn,
                    comparisonSpacing: fn,
                    plan: {
                      id: `team`,
                      name: (0, Q.jsx)(y, {
                        ...(J ? _r.team.planName : st.team),
                      }),
                      headline: (0, Q.jsx)(y, { ..._r.team.headline }),
                      summary:
                        Vr?.summary ??
                        Z?.metadata.summary ??
                        (0, Q.jsx)(y, { ...Cr }),
                      badge:
                        Z == null
                          ? null
                          : (0, Q.jsx)(yn, {
                              metadata: Z.metadata,
                              clockIcon: (0, Q.jsx)(g, { asset: r }),
                            }),
                      accessory: (0, Q.jsx)(Nr, {
                        isCompact: !0,
                        className: `ms-auto shrink-0`,
                        value: er,
                        onChange: (e) => {
                          ke ?? $n(e);
                        },
                        ariaLabel: U.formatMessage({
                          id: `pricing.comparison.billingPeriod`,
                          defaultMessage: `Billing period`,
                          description: `Accessible label for the Business annual or monthly billing selector`,
                        }),
                        leftItem: {
                          value: `year`,
                          label: (0, Q.jsx)(y, {
                            id: `pricing.comparison.annual`,
                            defaultMessage: `Annual`,
                            description: `Annual billing option`,
                          }),
                        },
                        rightItem: {
                          value: `month`,
                          label: (0, Q.jsx)(y, {
                            id: `pricing.comparison.monthly`,
                            defaultMessage: `Monthly`,
                            description: `Monthly billing option`,
                          }),
                        },
                      }),
                    },
                    price: {
                      content: lr
                        ? (0, Q.jsx)(dn, {
                            showBillingCadence: !0,
                            seats: [`standard`, `premium`].map((e) => {
                              let t = C?.businessAmounts[e],
                                n = e === `standard` ? zr : kr(t?.[er], !0),
                                r =
                                  er === `year` &&
                                  t?.month != null &&
                                  t.year != null &&
                                  t.month > t.year
                                    ? kr(t.month, !0)?.formatted
                                    : void 0;
                              return (
                                e === `standard` &&
                                  Pr != null &&
                                  Ir != null &&
                                  Ir < Pr &&
                                  (r = Lr?.formatted),
                                {
                                  id: e,
                                  label: (0, Q.jsx)(y, {
                                    ...(e === `standard`
                                      ? ln.standardSeatLabel
                                      : ln.premiumSeatLabel),
                                  }),
                                  originalPrice: r,
                                  promotionDuration:
                                    e === `standard` ? Hr : void 0,
                                  price:
                                    n == null
                                      ? (0, Q.jsx)(ci, { amount: null })
                                      : (0, Q.jsx)(y, {
                                          ...ln.seatPricePerMonth,
                                          values: {
                                            price: n.formatted,
                                            period: ti,
                                          },
                                        }),
                                  description: (0, Q.jsx)(y, {
                                    ...(e === `standard`
                                      ? sn.standardSeatDescription
                                      : sn.premiumSeatDescription),
                                  }),
                                }
                              );
                            }),
                          })
                        : (0, Q.jsx)(ci, {
                            amount: zr,
                            newDesign: pn,
                            redesigned: J,
                            business: !0,
                          }),
                      subtitle: lr ? void 0 : Hr,
                    },
                    actions: (0, Q.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        un && re != null
                          ? (0, Q.jsx)(v, {
                              className: `w-full justify-center`,
                              color: cr,
                              size: `beaconAction`,
                              radius: `full`,
                              disabled: ke != null,
                              onClick: re,
                              children: (0, Q.jsx)(y, {
                                ...W.goToExistingWorkspace,
                              }),
                            })
                          : null,
                        (0, Q.jsxs)(v, {
                          className: `w-full justify-center`,
                          color: un ? `secondary` : cr,
                          size: `beaconAction`,
                          radius: `full`,
                          disabled:
                            je ||
                            ke != null ||
                            C?.businessAmounts.standard[er] == null,
                          loading: ke === R.SELF_SERVE_BUSINESS,
                          onClick: (e) =>
                            te(
                              `upgrade`,
                              R.SELF_SERVE_BUSINESS,
                              e,
                              er,
                              Dr?.map(ei),
                            ),
                          children: [
                            un
                              ? null
                              : (0, Q.jsx)(Wt, {
                                  className: `size-4`,
                                  "aria-hidden": `true`,
                                }),
                            Ur,
                          ],
                        }),
                      ],
                    }),
                    features: (0, Q.jsx)(ht, {
                      redesigned: J,
                      label: Re
                        ? (0, Q.jsx)(y, { ...sn.featureListHeading })
                        : void 0,
                      children: Dr?.map((e) => {
                        let { icon: t, label: n } = e;
                        return (0, Q.jsx)(
                          _t,
                          {
                            redesigned: J,
                            icon: (0, Q.jsx)(pt, {
                              icon: t,
                              redesigned: J,
                              highlighted: hn && sr,
                              dark: Dt,
                            }),
                            label: (0, Q.jsx)(y, { ...n }),
                          },
                          n.id,
                        );
                      }),
                    }),
                    footer: (0, Q.jsxs)(Q.Fragment, {
                      children: [
                        Vr != null || Z?.campaignId === `team-1-month-free`
                          ? (0, Q.jsxs)(`p`, {
                              className: `pt-6 text-xs text-secondary`,
                              children: [
                                Vr == null
                                  ? null
                                  : (0, Q.jsx)(y, {
                                      ...Vr.disclaimer,
                                      values: {
                                        article: (e) =>
                                          jr(
                                            `https://openai.com/policies/services-agreement`,
                                            e,
                                          ),
                                      },
                                    }),
                                Z?.campaignId === `team-1-month-free`
                                  ? (0, Q.jsxs)(Q.Fragment, {
                                      children: [
                                        ` `,
                                        (0, Q.jsx)(y, {
                                          id: `pricing.comparison.businessTrialSeatLimit`,
                                          defaultMessage: `Trial limited to 5 seats`,
                                          description: `Seat restriction for the team-1-month-free Business campaign. The cap applies during the trial, not after it.`,
                                        }),
                                      ],
                                    })
                                  : null,
                              ],
                            })
                          : null,
                        (0, Q.jsx)(`p`, {
                          className: `pt-6 text-xs text-secondary`,
                          children: (0, Q.jsx)(y, {
                            id: `pricing.comparison.businessHelp`,
                            defaultMessage: `For teams of 2–200 employees. Unlimited subject to abuse guardrails. <link>Learn more</link>`,
                            description: `Business plan footer explaining the team size, usage guardrails, and link to more details`,
                            values: {
                              link: (e) =>
                                jr(
                                  `https://help.openai.com/en/articles/8792828-what-is-chatgpt-team`,
                                  e,
                                ),
                            },
                          }),
                        }),
                      ],
                    }),
                  }),
                },
                `team`,
              );
            let n = Wn ? Mr : Nr,
              a = [
                {
                  value: R.PROLITE,
                  label: U.formatMessage(G.standard),
                  disabled: ke != null,
                },
                {
                  value: R.PRO,
                  label: U.formatMessage(G.more),
                  disabled: Hn || ke != null,
                  tooltip: Hn ? U.formatMessage(Tt.tooltip) : void 0,
                },
                ...(Wn
                  ? [
                      {
                        value: R.PROMAX,
                        label: U.formatMessage(G.max),
                        disabled: ke != null,
                      },
                    ]
                  : []),
              ],
              s = e,
              c = s.id === `pro` && On,
              l =
                c ||
                (Un &&
                  s.id === `pro` &&
                  i === R.FREE &&
                  Yn &&
                  !Gn &&
                  m == null &&
                  B?.[s.targetPlan] == null),
              u =
                (Qt && K === `personal`) || p == null
                  ? s.highlighted
                  : s.id === p,
              {
                planName: f,
                headline: h,
                summary: _,
                featureSections: b,
              } = _r[s.id],
              x = J ? _ : Sr[s.id],
              S = l ? `summary` : s.targetPlan,
              w =
                Un &&
                !(Tn && s.action === `downgrade`) &&
                (S === `summary` ||
                  S === R.PROLITE ||
                  S === R.PRO ||
                  S === R.PROMAX)
                  ? An(S)
                  : h;
            Tn && s.id === `pro` && s.action === `downgrade` && (w = Sr.pro);
            let T =
                Un &&
                (s.targetPlan === R.PROLITE ||
                  s.targetPlan === R.PRO ||
                  s.targetPlan === R.PROMAX)
                  ? {
                      advertisedFeatures: kn(
                        Ft,
                        l ? `summary` : s.targetPlan,
                        ir,
                      ),
                    }
                  : b?.[0],
              E = bn ? ft.proLitePlusUsage : yt.featureHigherUsageLimits;
            s.targetPlan === R.PRO &&
              (E = bn ? ft.proPlusUsage : Kt.featureHigherUsageLimitsProOnly);
            let O = B?.[s.targetPlan],
              ee = !c && an && s.action === `downgrade`,
              k = O?.metadata ?? null,
              A =
                s.action === `current` &&
                ((!we && k?.plan_type_change === `equal`) ||
                  (we &&
                    s.targetPlan !== R.FREE &&
                    Ve({ eligibleOffers: d, planName: Zt(s.targetPlan) }))),
              ie = u && (s.id === `plus` || c),
              ae = c ? R.PROLITE : s.targetPlan,
              M = C?.monthlyAmounts[ae],
              oe = Hn && s.targetPlan === R.PRO,
              se =
                s.id === `pro` &&
                (K === `personal` || nn) &&
                Hn &&
                i === R.PROLITE &&
                s.targetPlan !== R.PROMAX &&
                (!Wn || s.targetPlan === R.PROLITE) &&
                !(O != null && A),
              ce = !c && s.action === `current` && !A && !se && ne != null,
              le = s.action === `current` ? A : k != null,
              ue = We({
                promoCode: O?.promoCode,
                referralCode: O?.referralCode,
                promoMetadata: k,
              }),
              de = !we && !se && !ue && (s.action === `upgrade` || le),
              fe =
                de && (D?.scope === `upgrades_and_promotions` || le)
                  ? D?.onClick
                  : void 0,
              N = de && Me,
              P = k != null && M != null ? Be(M, k) : M,
              F =
                k != null && M != null && C != null
                  ? ot({
                      intl: U,
                      planName: s.targetPlan,
                      promoMetadata: k,
                      promoCampaignId: O?.campaignId,
                      daysUntilPlanRenews: ve,
                      formattedCost: U.formatNumber(M, {
                        style: `currency`,
                        currency: C.currencyCode,
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 2,
                      }),
                      formattedDiscountedCost: U.formatNumber(
                        Math.max(0, Je(M, k.discount)),
                        {
                          style: `currency`,
                          currency: C.currencyCode,
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 2,
                        },
                      ),
                    })
                  : null,
              I = u ? `accent` : `primary`;
            q && s.action === `downgrade` && !c && (I = `primary`);
            let L;
            (c
              ? (L = Ut ? G.upgradeForMoreUsage : G.upgradeToPro)
              : Tn && s.action === `upgrade` && !oe && !A && (L = G.upgrade),
              !c &&
                s.action === `current` &&
                !se &&
                !A &&
                (I = `outlineGhost`));
            let pe = pr;
            return (
              s.id === `free`
                ? (pe = mr)
                : s.id === `pro` && !ur && !On && (pe = hr),
              (0, Q.jsx)(
                si,
                {
                  planId: s.id,
                  className: pe,
                  wide: fn,
                  highlighted: u,
                  compact: pn,
                  highlightBackground: Qt && u ? `new_gradient` : Y,
                  redesigned: J,
                  showCardOutline: mn || (Qt && u),
                  highlightValueProps: hn,
                  children: (0, Q.jsx)(_n, {
                    type: u ? `highlight` : `standard`,
                    redesigned: J,
                    compact: pn,
                    comparisonSpacing: fn,
                    actionsBeforePrice: q,
                    plan: {
                      id: s.id,
                      lookupType: s.targetPlan,
                      name: (0, Q.jsx)(y, { ...(J && !q ? f : st[s.id]) }),
                      headline: (0, Q.jsx)(y, { ...w }),
                      summary:
                        !J && F != null
                          ? F.summary
                          : (0, Q.jsx)(y, {
                              ...(Qt && !J && s.id === `pro` ? w : x),
                            }),
                      accessory: (0, Q.jsx)(Q.Fragment, {
                        children:
                          s.id === `pro` && !c && !fn && Yn && Gn
                            ? (0, Q.jsx)(`div`, {
                                className: Wn ? `shrink-0` : `w-2/5 shrink-0`,
                                children: (0, Q.jsx)(n, {
                                  isCompact: !0,
                                  className: `w-full`,
                                  value: Zn,
                                  onChange: (e) => {
                                    ke == null &&
                                      !(Hn && e === R.PRO) &&
                                      (Wn &&
                                        e !== Zn &&
                                        t(gt, tt, {
                                          previousTab: Zn,
                                          selectedTab: e,
                                          availableTabs: a.map($r),
                                          pricingSessionId: Se,
                                        }),
                                      Vn(e));
                                  },
                                  ariaLabel: U.formatMessage({
                                    id: `pricing.comparison.proUsage`,
                                    defaultMessage: `Pro usage`,
                                    description: `Accessible label for the Pro plan usage-level selector`,
                                  }),
                                  items: a,
                                  leftItem: a[0],
                                  rightItem: a[1],
                                }),
                              })
                            : null,
                      }),
                      badge: (0, Q.jsxs)(Q.Fragment, {
                        children: [
                          k == null
                            ? null
                            : (0, Q.jsx)(yn, {
                                metadata: k,
                                clockIcon: (0, Q.jsx)(g, { asset: r }),
                              }),
                          k == null && ie
                            ? (0, Q.jsx)(vn, {
                                children: (0, Q.jsx)(y, { ...W.plusBadge }),
                              })
                            : null,
                        ],
                      }),
                    },
                    price: {
                      prefix: l ? (0, Q.jsx)(y, { ...G.from }) : void 0,
                      content: (0, Q.jsxs)(Q.Fragment, {
                        children: [
                          l && J
                            ? (0, Q.jsx)(`span`, {
                                className: `absolute bottom-full mb-1 text-xs text-secondary`,
                                children: (0, Q.jsx)(y, { ...G.from }),
                              })
                            : null,
                          P != null && M != null && P < M
                            ? (0, Q.jsx)(ci, {
                                amount: kr(M),
                                newDesign: pn,
                                redesigned: J,
                                strikethrough: !0,
                              })
                            : null,
                          (0, Q.jsx)(ci, {
                            amount: kr(P),
                            taxInformation: (0, Q.jsx)(vr, {
                              config: C?.taxConfig,
                              price: C?.taxConfig?.[ae]?.month,
                              amount: P,
                            }),
                            newDesign: pn,
                            redesigned: J,
                            duration:
                              !J && k?.duration != null
                                ? (F?.scheduledCostDuration ??
                                  it(U, k.duration))
                                : void 0,
                          }),
                        ],
                      }),
                    },
                    actions: (0, Q.jsxs)(Q.Fragment, {
                      children: [
                        oe && !se && !c
                          ? (0, Q.jsx)(fr, {
                              title: (0, Q.jsx)(y, { ...Tt.title }),
                              description: (0, Q.jsx)(y, { ...Tt.description }),
                            })
                          : null,
                        (0, Q.jsxs)(v, {
                          className: `w-full justify-center`,
                          color: I,
                          size: `beaconAction`,
                          radius: `full`,
                          disabled:
                            je ||
                            ee ||
                            ke != null ||
                            (!c &&
                              (N ||
                                (se
                                  ? j == null
                                  : (s.action === `current` && !A && !ce) ||
                                    oe ||
                                    (M == null && !ue)))),
                          loading: (!c && N) || ke === s.targetPlan,
                          onClick: (e) => {
                            c
                              ? wn(!1)
                              : ce
                                ? ne()
                                : fe == null
                                  ? se
                                    ? j?.(e)
                                    : (s.action !== `current` || A) &&
                                      !oe &&
                                      te(
                                        s.action === `current`
                                          ? `upgrade`
                                          : s.action,
                                        s.targetPlan,
                                        e,
                                        er,
                                        (
                                          T?.advertisedFeatures ?? yr[s.id]
                                        )?.map((e, t) => {
                                          let { label: n } = e;
                                          return s.id === `pro` &&
                                            !Un &&
                                            t === 0
                                            ? Kt.featureHigherUsageLimitsProOnly
                                            : n;
                                        }),
                                      )
                                  : fe(
                                      s.action === `current`
                                        ? `upgrade`
                                        : s.action,
                                      s.targetPlan,
                                    );
                          },
                          children: [
                            u &&
                            (c ||
                              ((q
                                ? s.action === `upgrade`
                                : s.action !== `current`) &&
                                !oe))
                              ? (0, Q.jsx)(Wt, {
                                  className: `size-4`,
                                  "aria-hidden": `true`,
                                })
                              : null,
                            ce &&
                              (0, Q.jsx)(y, {
                                id: `pricingPlanPage.renewCurrentPlan`,
                                defaultMessage: `Renew subscription`,
                                description: `Button to review renewal of the current canceled but still active paid plan`,
                              }),
                            !ce &&
                              (L == null
                                ? (0, Q.jsx)(pi, {
                                    card: s,
                                    isDowngradeBlockedBySchedule: ee,
                                    paidPlanCtaMessage: Ce,
                                    currentPlanActionable: A,
                                    showRejoinPlus: He || Ue,
                                    purchasePaused: oe,
                                    addCredits: se,
                                    offer: k,
                                    freeTrialCtaVariant: lt,
                                  })
                                : (0, Q.jsx)(y, { ...L })),
                          ],
                        }),
                      ],
                    }),
                    features: (0, Q.jsx)(ht, {
                      redesigned: J,
                      label:
                        T?.label == null
                          ? void 0
                          : (0, Q.jsx)(y, { ...T.label }),
                      children: (T?.advertisedFeatures ?? yr[s.id]).map((e) => {
                        let { icon: t, label: n, categories: r } = e;
                        return (0, Q.jsx)(
                          _t,
                          {
                            redesigned: J,
                            icon: (0, Q.jsx)(pt, {
                              icon: t,
                              redesigned: J,
                              highlighted: hn && u,
                              dark: Dt,
                            }),
                            label: (0, Q.jsx)(y, {
                              ...(s.id === `pro` &&
                              !Un &&
                              Yn &&
                              (bn
                                ? r?.includes(`usage_messages`)
                                : n === Kt.featureHigherUsageLimits)
                                ? E
                                : n),
                            }),
                          },
                          n.id,
                        );
                      }),
                    }),
                    footer:
                      s.id === `plus` && F == null
                        ? null
                        : (0, Q.jsxs)(`div`, {
                            className: `relative mt-3 flex flex-col text-xs text-token-text-secondary`,
                            children: [
                              F == null
                                ? null
                                : (0, Q.jsx)(`div`, {
                                    children: (0, Q.jsx)(y, {
                                      ...F.disclaimer,
                                      values: {
                                        article: (e) =>
                                          (0, Q.jsx)(Ie, {
                                            href: F.disclaimer.article,
                                            initiator: `open_in_browser_bridge`,
                                            openTarget: ct
                                              ? `external-browser`
                                              : void 0,
                                            className: `font-medium underline!`,
                                            children: e,
                                          }),
                                      },
                                    }),
                                  }),
                              F == null && s.id === `go`
                                ? (0, Q.jsx)(`div`, {
                                    children: (0, Q.jsx)(y, {
                                      id: `pricing.comparison.adsHelp`,
                                      defaultMessage: `This plan may include ads. <link>Learn more</link>`,
                                      description: `Go plan footer linking to information about advertisements`,
                                      values: {
                                        link: (e) =>
                                          jr(
                                            `https://help.openai.com/en/articles/20001047`,
                                            e,
                                          ),
                                      },
                                    }),
                                  })
                                : null,
                              F == null && s.id === `pro`
                                ? (0, Q.jsx)(y, {
                                    ...(Un
                                      ? G.disclaimer
                                      : o({
                                          id: `pricing.comparison.proHelp`,
                                          defaultMessage: `Unlimited subject to abuse guardrails. <link>Learn about limits and promos on both tiers</link>`,
                                          description: `Pro plan footer explaining usage guardrails and linking to plan details`,
                                        })),
                                    values: {
                                      lineBreak: ` `,
                                      link: (e) =>
                                        jr(
                                          `https://help.openai.com/en/articles/9793128-what-is-chatgpt-pro`,
                                          e,
                                        ),
                                    },
                                  })
                                : null,
                              s.id === `free`
                                ? (0, Q.jsx)(`span`, {
                                    children: (0, Q.jsx)(y, {
                                      id: `pricing.comparison.billingHelp`,
                                      defaultMessage: `Have an existing plan? <link>See billing help</link>`,
                                      description: `Free plan footer linking to billing support for existing subscribers`,
                                      values: { link: (e) => jr(gi, e) },
                                    }),
                                  })
                                : null,
                              s.id === `pro` && Ge
                                ? (0, Q.jsx)(Ie, {
                                    href: gi,
                                    initiator: `open_in_browser_bridge`,
                                    openTarget: ct
                                      ? `external-browser`
                                      : void 0,
                                    className: J
                                      ? `font-medium underline`
                                      : `px-1 font-medium underline`,
                                    children: (0, Q.jsx)(y, {
                                      ...W.billingHelp,
                                    }),
                                  })
                                : null,
                            ],
                          }),
                  }),
                },
                s.id,
              )
            );
          }),
        ],
      }),
    })
  );
}
function $r(e) {
  let { value: t } = e;
  return t;
}
function ei(e) {
  let { label: t } = e;
  return t;
}
function ti(e) {
  return (0, Q.jsx)(K, { children: e });
}
function ni(e) {
  return e.id === `plus`;
}
function ri(e) {
  return e.id === `team`;
}
function ii(e) {
  return e.id === `go`;
}
function ai(e) {
  return e.id === `pro`;
}
function oi(e) {
  return { ...e, highlighted: e.id === `pro` };
}
function si(e) {
  let t = (0, mi.c)(20),
    {
      planId: n,
      className: r,
      wide: i,
      children: a,
      highlighted: o,
      compact: s,
      highlightBackground: c,
      redesigned: l,
      showCardOutline: u,
      highlightValueProps: d,
    } = e,
    f = !o && `bg-(--main-surface-primary)`,
    p;
  t[0] !== r || t[1] !== f
    ? ((p = [f, r].filter(Boolean)), (t[0] = r), (t[1] = f), (t[2] = p))
    : (p = t[2]);
  let m = p.join(` `),
    h = o ? `highlight` : `standard`,
    g = l ? c === `colorless` : d,
    _ = c === `new_gradient`,
    v;
  t[3] !== a ||
  t[4] !== s ||
  t[5] !== o ||
  t[6] !== l ||
  t[7] !== u ||
  t[8] !== m ||
  t[9] !== h ||
  t[10] !== g ||
  t[11] !== _ ||
  t[12] !== i
    ? ((v = (0, Q.jsx)(Cn, {
        className: m,
        type: h,
        wide: i,
        pricingCardRedesign: l,
        showCardOutline: u,
        useRateLimitBlueTreatment: o,
        showNewDesign: s,
        useRedesignHighlightBorder: o,
        useStandardHighlightSurface: g,
        useNewGradient: _,
        children: a,
      })),
      (t[3] = a),
      (t[4] = s),
      (t[5] = o),
      (t[6] = l),
      (t[7] = u),
      (t[8] = m),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _),
      (t[12] = i),
      (t[13] = v))
    : (v = t[13]);
  let y;
  return (
    t[14] !== o || t[15] !== n || t[16] !== l || t[17] !== v || t[18] !== i
      ? ((y = (0, Q.jsx)(wn, {
          planId: n,
          redesigned: l,
          highlighted: o,
          wide: i,
          responsive: !0,
          children: v,
        })),
        (t[14] = o),
        (t[15] = n),
        (t[16] = l),
        (t[17] = v),
        (t[18] = i),
        (t[19] = y))
      : (y = t[19]),
    y
  );
}
function ci(e) {
  let t = (0, mi.c)(30),
    {
      amount: n,
      taxInformation: r,
      business: i,
      newDesign: a,
      redesigned: o,
      strikethrough: s,
      duration: c,
    } = e,
    l = i !== void 0 && i,
    u = a !== void 0 && a,
    d = o === void 0 || o,
    f = s !== void 0 && s;
  if (n == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(`span`, {
            className: `h-6 w-20 animate-pulse rounded bg-text/10`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let p;
  t[1] !== n.currencyCodeLabel || t[2] !== d
    ? ((p =
        d || n.currencyCodeLabel == null
          ? `/ `
          : (0, Q.jsx)(y, {
              id: `PricingModalColumn.currencyCodeWithSlash`,
              defaultMessage: `{currencyCode} / `,
              description: `Currency code with slash`,
              values: { currencyCode: n.currencyCodeLabel },
            })),
      (t[1] = n.currencyCodeLabel),
      (t[2] = d),
      (t[3] = p))
    : (p = t[3]);
  let m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsx)(y, { ...Pn.frequency })), (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] === p
    ? (h = t[6])
    : ((h = (0, Q.jsxs)(Q.Fragment, { children: [p, m] })),
      (t[5] = p),
      (t[6] = h));
  let g = h;
  if (l) {
    let e;
    (t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(y, { ...ln.businessChatGptAndCodexPriceFrequency })),
        (t[7] = e))
      : (e = t[7]),
      (g = e));
  } else if (c != null) {
    let e;
    (t[8] !== n.currencyCodeLabel || t[9] !== c
      ? ((e = (0, Q.jsx)(y, {
          ...Pn.currencyWithDuration,
          values: { currency: n.currencyCodeLabel, duration: c },
        })),
        (t[8] = n.currencyCodeLabel),
        (t[9] = c),
        (t[10] = e))
      : (e = t[10]),
      (g = e));
  }
  let _ = n.formatted,
    v;
  t[11] === n.parts
    ? (v = t[12])
    : ((v = n.parts.filter(fi).map(di).join(``)),
      (t[11] = n.parts),
      (t[12] = v));
  let b;
  t[13] === n.parts
    ? (b = t[14])
    : ((b = n.parts.filter(ui).map(li).join(``)),
      (t[13] = n.parts),
      (t[14] = b));
  let x;
  t[15] !== n.formatted ||
  t[16] !== u ||
  t[17] !== d ||
  t[18] !== f ||
  t[19] !== b ||
  t[20] !== v
    ? ((x = (0, Q.jsx)(sr, {
        redesigned: d,
        compact: u,
        strikethrough: f,
        screenReaderText: _,
        currency: v,
        amount: b,
      })),
      (t[15] = n.formatted),
      (t[16] = u),
      (t[17] = d),
      (t[18] = f),
      (t[19] = b),
      (t[20] = v),
      (t[21] = x))
    : (x = t[21]);
  let S;
  t[22] !== g || t[23] !== d || t[24] !== f || t[25] !== r
    ? ((S = f
        ? null
        : (0, Q.jsxs)(cr, {
            redesigned: d,
            children: [
              g,
              r == null
                ? null
                : (0, Q.jsxs)(Q.Fragment, { children: [` `, r] }),
            ],
          })),
      (t[22] = g),
      (t[23] = d),
      (t[24] = f),
      (t[25] = r),
      (t[26] = S))
    : (S = t[26]);
  let C;
  return (
    t[27] !== x || t[28] !== S
      ? ((C = (0, Q.jsxs)(Q.Fragment, { children: [x, S] })),
        (t[27] = x),
        (t[28] = S),
        (t[29] = C))
      : (C = t[29]),
    C
  );
}
function li(e) {
  return e.value;
}
function ui(e) {
  return e.type !== `currency`;
}
function di(e) {
  return e.value;
}
function fi(e) {
  return e.type === `currency`;
}
function pi(e) {
  let t = (0, mi.c)(20),
    {
      card: n,
      isDowngradeBlockedBySchedule: r,
      paidPlanCtaMessage: i,
      currentPlanActionable: a,
      showRejoinPlus: o,
      purchasePaused: s,
      addCredits: c,
      offer: l,
      freeTrialCtaVariant: u,
    } = e;
  if (r) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, { ...W.planChangeScheduled })), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (c) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, { ...Tt.addCredits })), (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (s) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, { ...Tt.button })), (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (n.action === `current` && !a) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, {
            id: `pricing.comparison.current`,
            defaultMessage: `Your current plan`,
            description: `Disabled action on the subscriber's current plan`,
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (l?.plan_type_change === `equal` || l?.plan_type_change === `downgrade`) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, { ...rt.applyToSubscription })), (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (n.action === `downgrade`) {
    if (n.id === `go`) {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(y, { ...W.goDowngrade })), (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    if (n.id === `plus`) {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(y, { ...W.plusDowngrade })), (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    let e;
    return (
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, {
            id: `pricing.comparison.downgrade`,
            defaultMessage: `Downgrade plan`,
            description: `Button for changing to a lower subscription tier`,
          })),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  if (l != null) {
    let e;
    t[8] !== n.id || t[9] !== u || t[10] !== l.discount
      ? ((e =
          `percentage` in l.discount && l.discount.percentage === 100
            ? ct(n.id === `plus`, u)
            : rt.claimSpecialOffer),
        (t[8] = n.id),
        (t[9] = u),
        (t[10] = l.discount),
        (t[11] = e))
      : (e = t[11]);
    let r;
    return (
      t[12] === e
        ? (r = t[13])
        : ((r = (0, Q.jsx)(y, { ...e })), (t[12] = e), (t[13] = r)),
      r
    );
  }
  if (n.id === `plus` && o) {
    let e;
    return (
      t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, { ...mt.rejoinPlus })), (t[14] = e))
        : (e = t[14]),
      e
    );
  }
  if (i != null && n.action === `upgrade` && n.id !== `free`) {
    let e;
    return (
      t[15] === i
        ? (e = t[16])
        : ((e = (0, Q.jsx)(y, { ...i })), (t[15] = i), (t[16] = e)),
      e
    );
  }
  if (n.id === `go`) {
    let e;
    return (
      t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, {
            id: `pricing.comparison.upgradeGo`,
            defaultMessage: `Upgrade to Go`,
            description: `Button to purchase ChatGPT Go`,
          })),
          (t[17] = e))
        : (e = t[17]),
      e
    );
  }
  if (n.id === `plus`) {
    let e;
    return (
      t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, {
            id: `pricing.comparison.upgradePlus`,
            defaultMessage: `Upgrade to Plus`,
            description: `Button to purchase ChatGPT Plus`,
          })),
          (t[18] = e))
        : (e = t[18]),
      e
    );
  }
  let d;
  return (
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((d = (0, Q.jsx)(y, {
          id: `pricing.comparison.upgradePro`,
          defaultMessage: `Upgrade to Pro`,
          description: `Button to purchase the selected ChatGPT Pro tier`,
        })),
        (t[19] = d))
      : (d = t[19]),
    d
  );
}
var mi, hi, Q, gi;
function _i() {
  return (_i = e(() => {
    ((mi = z()),
      cn(),
      Xe(),
      Et(),
      kt(),
      un(),
      pn(),
      xn(),
      On(),
      Nn(),
      Rt(),
      Fn(),
      At(),
      vt(),
      Zn(),
      or(),
      Hn(),
      lt(),
      dr(),
      ut(),
      dt(),
      hr(),
      xr(),
      jr(),
      qe(),
      Vr(),
      fe(),
      P(),
      (hi = le()),
      b(),
      ke(),
      we(),
      _e(),
      S(),
      Re(),
      x(),
      Pe(),
      w(),
      H(),
      Ne(),
      Le(),
      Me(),
      h(),
      ie(),
      p(),
      d(),
      I(),
      ce(),
      Ge(),
      Ce(),
      Ur(),
      an(),
      Xt(),
      Jr(),
      (Q = N()),
      (gi = `https://help.openai.com/en/collections/3943089-billing`));
  }))();
}
function vi(e) {
  let t = (0, yi.c)(19),
    { onBack: r, onManage: i } = e,
    a = F(),
    o;
  t[0] === r
    ? (o = t[1])
    : ((o = (e) => {
        e || r();
      }),
      (t[0] = r),
      (t[1] = o));
  let s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(ue, {
        children: (0, $.jsx)(y, {
          id: `settings.usage.subscriptionScheduleConflict.title`,
          defaultMessage: `Confirm plan changes`,
          description: `Title of the confirmation dialog explaining why a scheduled subscription change must be managed before continuing`,
        }),
      })),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(m, {
        children: (0, $.jsx)(l, {
          title: s,
          subtitle: (0, $.jsx)(n, {
            children: (0, $.jsx)(y, {
              id: `settings.usage.subscriptionScheduleConflict.upgradeExplanation`,
              defaultMessage: `Cancel your upcoming subscription change to continue`,
              description: `Explanation in a plan confirmation when an upcoming subscription change blocks an upgrade or promotional offer. Cancel refers to the upcoming change, not the subscription; customers can also wait until it takes effect.`,
            }),
          }),
        }),
      })),
      (t[3] = c))
    : (c = t[3]);
  let u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(y, {
        id: `settings.usage.subscriptionScheduleConflict.back`,
        defaultMessage: `Back`,
        description: `Returns to plan comparison without changing the subscription`,
      })),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] === r
    ? (d = t[6])
    : ((d = (0, $.jsx)(v, { color: `ghost`, onClick: r, children: u })),
      (t[5] = r),
      (t[6] = d));
  let f;
  t[7] !== a || t[8] !== i
    ? ((f = (e) => {
        (i(),
          Ze({
            event: e,
            href: je,
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          }));
      }),
      (t[7] = a),
      (t[8] = i),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, $.jsx)(y, {
        id: `settings.usage.subscriptionScheduleConflict.billingSettings`,
        defaultMessage: `Go to billing settings`,
        description: `Opens billing settings to review or cancel an upcoming subscription change before continuing`,
      })),
      (t[10] = p))
    : (p = t[10]);
  let h;
  t[11] === f
    ? (h = t[12])
    : ((h = (0, $.jsx)(v, { color: `primary`, onClick: f, children: p })),
      (t[11] = f),
      (t[12] = h));
  let g;
  t[13] !== d || t[14] !== h
    ? ((g = (0, $.jsxs)(ee, {
        children: [
          c,
          (0, $.jsx)(m, { children: (0, $.jsxs)(te, { children: [d, h] }) }),
        ],
      })),
      (t[13] = d),
      (t[14] = h),
      (t[15] = g))
    : (g = t[15]);
  let _;
  return (
    t[16] !== o || t[17] !== g
      ? ((_ = (0, $.jsx)(ae, {
          open: !0,
          size: `default`,
          onOpenChange: o,
          children: g,
        })),
        (t[16] = o),
        (t[17] = g),
        (t[18] = _))
      : (_ = t[18]),
    _
  );
}
var yi, $;
function bi() {
  return (bi = e(() => {
    ((yi = z()), b(), ne(), x(), B(), re(), Ue(), Ge(), ($ = N()));
  }))();
}
export { Qt as a, _i as i, bi as n, nn as o, Xr as r, an as s, vi as t };
//# sourceMappingURL=actions-5571d3ea0fae.js.map
