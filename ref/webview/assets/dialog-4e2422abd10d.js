import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Din as r,
  Ey as i,
  FG as a,
  Fy as o,
  GJt as s,
  GS as c,
  HMt as l,
  Hdn as u,
  KJt as d,
  KMt as f,
  KS as p,
  ME as m,
  Nin as h,
  Ny as g,
  Oin as _,
  PE as v,
  PG as y,
  QJt as b,
  Rdn as x,
  Rin as S,
  Ty as C,
  UPt as ee,
  US as te,
  WS as ne,
  YPt as re,
  YS as w,
  ZJt as T,
  ZRt as E,
  ZS as ie,
  _dn as D,
  ajt as O,
  cfn as k,
  cjt as A,
  dYt as ae,
  eC as j,
  eln as M,
  f7t as N,
  htt as P,
  iOt as F,
  jjt as I,
  kjt as L,
  m7t as oe,
  nzt as se,
  qS as R,
  sMt as z,
  sYt as B,
  sfn as V,
  tC as H,
  uYt as ce,
  udn as le,
  vtt as U,
} from "./app-shared-122c56612a72.js";
import {
  CCt as ue,
  OCt as de,
  PCt as fe,
  QFt as W,
  TCt as pe,
  Uln as G,
  Vln as me,
  ZFt as he,
  eyn as ge,
  lWt as _e,
  nyn as ve,
  uWt as ye,
} from "./app-initial-69cd8dbddec5.js";
import {
  d as be,
  n as K,
  t as xe,
} from "./chatgpt_subscription-3c17a9c54ef1.js";
import { i as Se, n as Ce } from "./queries-b1b92c41449e.js";
import { n as we, t as Te } from "./format-amount-47b203c896a5.js";
import { n as Ee, r as De } from "./queries-89fe9d2a29ee.js";
import { n as Oe, t as ke } from "./query-error-5f98ec41192d.js";
import { n as Ae, t as je } from "./billing-pricing-3e016ebd634c.js";
import { i as Me, t as Ne } from "./queries-8d4ea6590a83.js";
import { n as Pe, r as Fe } from "./billing-state-8665b37187da.js";
import { n as Ie, t as Le } from "./downgrade-dialog-c1edab119fc6.js";
function Re(e) {
  if (
    e?.status !== `ready` ||
    !Array.isArray(e.available_windows) ||
    !e.available_windows.includes(7) ||
    !Be(e.total_feature_uses_7d) ||
    !Array.isArray(e.features)
  )
    return [];
  let t = Ue.map((t, n) => ({
    kind: `feature`,
    ...t,
    count: Ve(e.features, t),
    canonicalIndex: n,
  })).sort(
    (e, t) =>
      Number(e.freeAccess === `limited`) - Number(t.freeAccess === `limited`) ||
      t.count - e.count ||
      e.canonicalIndex - t.canonicalIndex,
  );
  if (!t.some((e) => Be(e.count))) return [];
  let n = e.standard_free_limit_exceeded_action_count_7d;
  return [
    ...(ze(n) && n > 1
      ? [
          {
            kind: `standard_free_limit_exceeded_actions`,
            key: `standard-free-limit-exceeded-actions`,
            count: n,
          },
        ]
      : []),
    ...t,
  ]
    .slice(0, He)
    .map((e) =>
      e.kind === `standard_free_limit_exceeded_actions`
        ? e
        : { kind: e.kind, key: e.key, count: e.count },
    );
}
function ze(e) {
  return typeof e == `number` && Number.isSafeInteger(e) && e >= 0;
}
function Be(e) {
  return ze(e) && e > 0;
}
function Ve(e, t) {
  return (
    e
      .filter((e) => e.feature === t.key && e.free_access === t.freeAccess)
      .find((e) => Be(e.uses_7d))?.uses_7d ?? 0
  );
}
var He, Ue;
function We() {
  return (We = e(() => {
    ((He = 4),
      (Ue = [
        { key: `advanced_reasoning`, freeAccess: `limited` },
        { key: `agent`, freeAccess: `unavailable` },
        { key: `image_generation`, freeAccess: `limited` },
        { key: `file_uploads`, freeAccess: `limited` },
        { key: `deep_research`, freeAccess: `limited` },
        { key: `data_analysis`, freeAccess: `limited` },
      ]));
  }))();
}
var q, Ge, Ke;
function qe() {
  return (qe = e(() => {
    (_(),
      (q = r({
        thingsYouLoseTitle: {
          id: `cancelSubscriptionThingsYouLoseModal.title`,
          defaultMessage: `Are you sure?`,
          description: `Title for the Plus cancellation things-you-lose modal shown in the downgrade experiment.`,
        },
        thingsYouLoseBody: {
          id: `cancelSubscriptionThingsYouLoseModal.body`,
          defaultMessage: `If you cancel, your plan will stay active until the end of this billing cycle. After that, you'll continue on the Free plan.`,
          description: `Body text explaining what happens after canceling Plus in the things-you-lose modal.`,
        },
        thingsYouLoseBodyImmediate: {
          id: `cancelSubscriptionThingsYouLoseModal.body.immediate`,
          defaultMessage: `If you cancel, your Plus plan will end immediately and you'll continue on the Free plan`,
          description: `Body of the generic benefits-loss dialog shown when a Plus subscriber starts canceling on the web, before a retention offer. This version is for active discounts or Go-origin Plus trials whose cancellation policy ends Plus immediately. Explain the timing neutrally; cancellation still requires the final confirmation after the retention offer. Plus and Free are ChatGPT plan names. Plain text, no placeholders.`,
        },
        thingsYouLoseBodyPaymentUnconfirmed: {
          id: `cancelSubscriptionThingsYouLoseModal.body.paymentUnconfirmed`,
          defaultMessage: `If you cancel, you'll keep Plus access for any time you've already paid for. If your current period is unpaid, access may end immediately. After your access ends, you'll continue on the Free plan.`,
          description: `Body of the benefits-loss dialog shown when a Plus subscriber starts canceling and the payment status may be outdated. Explain that paid access is preserved, an unpaid current period may end immediately, and Free starts only after Plus access ends. Cancellation still requires final confirmation. Plus and Free are ChatGPT plan names. Plain text with no placeholders.`,
        },
        thingsYouLoseCardTitle: {
          id: `cancelSubscriptionThingsYouLoseModal.cardTitle`,
          defaultMessage: `You'll no longer have:`,
          description: `Heading for the list of Plus benefits the user loses after canceling.`,
        },
        thingsYouLoseExtendedLimits: {
          id: `cancelSubscriptionThingsYouLoseModal.loss.extendedLimits`,
          defaultMessage: `Advanced models and image creation with Thinking`,
          description: `Benefit loss bullet in the Plus things-you-lose modal.`,
        },
        thingsYouLoseVoiceMode: {
          id: `cancelSubscriptionThingsYouLoseModal.loss.voiceMode`,
          defaultMessage: `Extended limits on messages, files, images, and data analysis`,
          description: `Benefit loss bullet in the Plus things-you-lose modal.`,
        },
        thingsYouLoseModelAccess: {
          id: `cancelSubscriptionThingsYouLoseModal.loss.modelAccess`,
          defaultMessage: `Advanced voice mode`,
          description: `Benefit loss bullet in the Plus things-you-lose modal.`,
        },
        thingsYouLoseCustomGpts: {
          id: `cancelSubscriptionThingsYouLoseModal.loss.customGpts`,
          defaultMessage: `Extended memory across chats`,
          description: `Benefit loss bullet in the Plus things-you-lose modal.`,
        },
        thingsYouLoseGenericAdvancedReasoning: {
          id: `cancelSubscriptionThingsYouLoseModal.genericLoss.advancedReasoning`,
          defaultMessage: `Reasoning models with lower limits on Free`,
          description: `Generic reasoning-model bullet in the redesigned final Plus cancellation confirmation, shown when the selected canonical feature has a zero, missing, or invalid seven-day count and only alongside at least one positive personalized seven-day row. It states the entitlement change without implying the user used reasoning models. Compact list-item copy with no markup.`,
        },
        thingsYouLoseGenericAgent: {
          id: `cancelSubscriptionThingsYouLoseModal.genericLoss.agent`,
          defaultMessage: `Agent mode won’t be available on Free`,
          description: `Generic agent-mode bullet in the redesigned final Plus cancellation confirmation, shown when the selected canonical feature has a zero, missing, or invalid seven-day count and only alongside at least one positive personalized seven-day row. It states the entitlement change without implying the user used agent mode. Compact list-item copy with no markup.`,
        },
        thingsYouLoseGenericImageGeneration: {
          id: `cancelSubscriptionThingsYouLoseModal.genericLoss.imageGeneration`,
          defaultMessage: `Image generation with lower limits on Free`,
          description: `Generic image-generation bullet in the redesigned final Plus cancellation confirmation, shown when the selected canonical feature has a zero, missing, or invalid seven-day count and only alongside at least one positive personalized seven-day row. It states the entitlement change without implying the user used image generation. Compact list-item copy with no markup.`,
        },
        thingsYouLoseGenericFileUploads: {
          id: `cancelSubscriptionThingsYouLoseModal.genericLoss.fileUploads`,
          defaultMessage: `File uploads with lower limits on Free`,
          description: `Generic file-upload bullet in the redesigned final Plus cancellation confirmation, shown when the selected canonical feature has a zero, missing, or invalid seven-day count and only alongside at least one positive personalized seven-day row. It states the entitlement change without implying the user uploaded files. Compact list-item copy with no markup.`,
        },
        thingsYouLoseGenericDeepResearch: {
          id: `cancelSubscriptionThingsYouLoseModal.genericLoss.deepResearch`,
          defaultMessage: `Deep research with lower limits on Free`,
          description: `Generic deep-research bullet in the redesigned final Plus cancellation confirmation, shown when the selected canonical feature has a zero, missing, or invalid seven-day count and only alongside at least one positive personalized seven-day row. It states the entitlement change without implying the user used deep research. Compact list-item copy with no markup.`,
        },
        thingsYouLoseGenericDataAnalysis: {
          id: `cancelSubscriptionThingsYouLoseModal.genericLoss.dataAnalysis`,
          defaultMessage: `Data analysis with lower limits on Free`,
          description: `Generic data-analysis bullet in the redesigned final Plus cancellation confirmation, shown when the selected canonical feature has a zero, missing, or invalid seven-day count and only alongside at least one positive personalized seven-day row. It states the entitlement change without implying the user used data analysis. Compact list-item copy with no markup.`,
        },
        thingsYouLosePersonalizedAdvancedReasoning: {
          id: `cancelSubscriptionThingsYouLoseModal.personalizedLoss.advancedReasoning`,
          defaultMessage: `You used reasoning models {count, plural, one {once} other {# times}} in the past 7 days; Free includes lower limits`,
          description: `One of four rows in the redesigned final Plus cancellation confirmation, shown only when a fresh summary reports a positive server-counted reasoning-model use total from the past 7 days. The tone should be factual, not alarming; Free still includes reasoning models with lower limits, so do not imply total loss of access or a historical-plan counterfactual. Placeholder {count} is a positive integer count of actual uses; ICU renders once for 1 and # times otherwise. Compact list-item copy with no markup.`,
        },
        thingsYouLosePersonalizedAgent: {
          id: `cancelSubscriptionThingsYouLoseModal.personalizedLoss.agent`,
          defaultMessage: `You used agent mode {count, plural, one {once} other {# times}} in the past 7 days; it won’t be available on Free`,
          description: `One of four rows in the redesigned final Plus cancellation confirmation, shown only when a fresh summary reports a positive server-counted agent-mode use total from the past 7 days and the backend marks the feature unavailable on Free. The tone should be factual, not alarming. Placeholder {count} is a positive integer count of actual uses; ICU renders once for 1 and # times otherwise. Compact list-item copy with no markup.`,
        },
        thingsYouLosePersonalizedImageGeneration: {
          id: `cancelSubscriptionThingsYouLoseModal.personalizedLoss.imageGeneration`,
          defaultMessage: `You used image generation {count, plural, one {once} other {# times}} in the past 7 days; Free includes lower limits`,
          description: `One of four rows in the redesigned final Plus cancellation confirmation, shown only when a fresh summary reports a positive server-counted image-generation use total from the past 7 days. The tone should be factual, not alarming; Free still includes image generation with lower limits, so do not imply total loss of access or a historical-plan counterfactual. Placeholder {count} is a positive integer count of actual uses; ICU renders once for 1 and # times otherwise. Compact list-item copy with no markup.`,
        },
        thingsYouLosePersonalizedFileUploads: {
          id: `cancelSubscriptionThingsYouLoseModal.personalizedLoss.fileUploads`,
          defaultMessage: `You used file uploads {count, plural, one {once} other {# times}} in the past 7 days; Free includes lower limits`,
          description: `One of four rows in the redesigned final Plus cancellation confirmation, shown only when a fresh summary reports a positive server-counted file-upload use total from the past 7 days. The tone should be factual, not alarming; Free still includes file uploads with lower limits, so do not imply total loss of access or a historical-plan counterfactual. Placeholder {count} is a positive integer count of actual uses; ICU renders once for 1 and # times otherwise. Compact list-item copy with no markup.`,
        },
        thingsYouLosePersonalizedDeepResearch: {
          id: `cancelSubscriptionThingsYouLoseModal.personalizedLoss.deepResearch`,
          defaultMessage: `You used deep research {count, plural, one {once} other {# times}} in the past 7 days; Free includes lower limits`,
          description: `One of four rows in the redesigned final Plus cancellation confirmation, shown only when a fresh summary reports a positive server-counted deep-research use total from the past 7 days. The tone should be factual, not alarming; Free still includes deep research with lower limits, so do not imply total loss of access or a historical-plan counterfactual. Placeholder {count} is a positive integer count of actual uses; ICU renders once for 1 and # times otherwise. Compact list-item copy with no markup.`,
        },
        thingsYouLosePersonalizedDataAnalysis: {
          id: `cancelSubscriptionThingsYouLoseModal.personalizedLoss.dataAnalysis`,
          defaultMessage: `You used data analysis {count, plural, one {once} other {# times}} in the past 7 days; Free includes lower limits`,
          description: `One of four rows in the redesigned final Plus cancellation confirmation, shown only when a fresh summary reports a positive server-counted data-analysis use total from the past 7 days. The tone should be factual, not alarming; Free still includes data analysis with lower limits, so do not imply total loss of access or a historical-plan counterfactual. Placeholder {count} is a positive integer count of actual uses; ICU renders once for 1 and # times otherwise. Compact list-item copy with no markup.`,
        },
        continueButtonLabel: {
          id: `cancelSubscriptionThingsYouLoseModal.continueButtonLabel`,
          defaultMessage: `Continue`,
          description: `Primary button in the things-you-lose modal that continues to retention options.`,
        },
        backButtonLabel: {
          id: `cancelSubscriptionDowngradeSurveyDestinationModal.backButtonLabel`,
          defaultMessage: `Back`,
          description: `Button label to return from a destination modal to the survey modal.`,
        },
      })),
      (Ge = {
        advanced_reasoning: {
          generic: q.thingsYouLoseGenericAdvancedReasoning,
          counted: q.thingsYouLosePersonalizedAdvancedReasoning,
        },
        agent: {
          generic: q.thingsYouLoseGenericAgent,
          counted: q.thingsYouLosePersonalizedAgent,
        },
        image_generation: {
          generic: q.thingsYouLoseGenericImageGeneration,
          counted: q.thingsYouLosePersonalizedImageGeneration,
        },
        file_uploads: {
          generic: q.thingsYouLoseGenericFileUploads,
          counted: q.thingsYouLosePersonalizedFileUploads,
        },
        deep_research: {
          generic: q.thingsYouLoseGenericDeepResearch,
          counted: q.thingsYouLosePersonalizedDeepResearch,
        },
        data_analysis: {
          generic: q.thingsYouLoseGenericDataAnalysis,
          counted: q.thingsYouLosePersonalizedDataAnalysis,
        },
      }),
      (Ke = r({
        title: {
          id: `cancelSubscriptionByTheNumbersModal.title`,
          defaultMessage: `You did more with Plus`,
          description: `Centered heading in the redesigned final cancellation confirmation for a Plus subscriber with truthful seven-day usage rows. Short sentence with no placeholders.`,
        },
        subtitle: {
          id: `cancelSubscriptionByTheNumbersModal.subtitle`,
          defaultMessage: `More conversations, more images, fewer limits`,
          description: `Centered supporting line below the redesigned final Plus cancellation heading. It summarizes paid value without claiming specific user counts; short sentence with no placeholders.`,
        },
        sectionTitle: {
          id: `cancelSubscriptionByTheNumbersModal.sectionTitle`,
          defaultMessage: `By the numbers`,
          description: `Short 18px heading above truthful server-counted seven-day usage rows in the redesigned final Plus cancellation confirmation. No punctuation or placeholders.`,
        },
        timePeriod: {
          id: `cancelSubscriptionByTheNumbersModal.timePeriod`,
          defaultMessage: `Last 7 days`,
          description: `Compact visible time-window label beside the By the numbers heading. It makes clear every row uses the last seven days; no placeholders.`,
        },
        freeLimitCount: {
          id: `cancelSubscriptionByTheNumbersModal.freeLimitCount`,
          defaultMessage: `You would have exceeded standard Free limits at least {count, plural, one {# time} other {# times}} in the past 7 days`,
          description: `Optional first row in the redesigned final Plus cancellation confirmation, shown only when the server reports more than one action above the pinned standard-Free threshold during the past seven days and at least one positive feature row remains. At least is intentional: the dedicated server counter is a conservative lower bound, not an exact all-feature counterfactual or total feature usage. Placeholder {count} is a safe integer greater than one; ICU renders times. Compact list-item copy with no markup.`,
        },
        confirmAndCancel: {
          id: `cancelSubscriptionByTheNumbersModal.confirmAndCancel`,
          defaultMessage: `Confirm and cancel`,
          description: `Secondary destructive action in the redesigned final Plus cancellation confirmation. It confirms the existing cancellation action; short button label with no placeholders.`,
        },
        keepPlus: {
          id: `cancelSubscriptionByTheNumbersModal.keepPlus`,
          defaultMessage: `Keep Plus`,
          description: `Primary action in the redesigned final Plus cancellation confirmation. It dismisses cancellation and keeps the current plan; short button label with no placeholders.`,
        },
      })));
  }))();
}
function Je(e) {
  let t = (0, Xe.c)(6),
    { items: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, J.jsx)(p, {
        children: (0, J.jsx)(`p`, {
          className: `text-secondary`,
          children: (0, J.jsx)(h, { ...Ke.subtitle }),
        }),
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, J.jsx)(g, {
        label: (0, J.jsx)(h, { ...Ke.sectionTitle }),
        control: (0, J.jsx)(h, { ...Ke.timePeriod }),
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  t[2] === n ? (a = t[3]) : ((a = n.map(Ye)), (t[2] = n), (t[3] = a));
  let o;
  return (
    t[4] === a
      ? (o = t[5])
      : ((o = (0, J.jsxs)(J.Fragment, {
          children: [
            r,
            (0, J.jsx)(p, {
              children: (0, J.jsxs)(R, {
                children: [i, (0, J.jsx)(C, { children: a })],
              }),
            }),
          ],
        })),
        (t[4] = a),
        (t[5] = o)),
    o
  );
}
function Ye(e) {
  let t = Ke.freeLimitCount;
  return (
    e.kind === `feature` &&
      (t = e.count > 0 ? Ge[e.key].counted : Ge[e.key].generic),
    (0, J.jsx)(
      g,
      {
        label: (0, J.jsx)(h, { ...t, values: { count: e.count } }),
        control: null,
      },
      e.key,
    )
  );
}
var Xe, J;
function Ze() {
  return (Ze = e(() => {
    ((Xe = V()), _(), w(), o(), i(), qe(), (J = M()));
  }))();
}
function Qe(e) {
  let t = (0, et.c)(19),
    { title: n, children: r, busy: i, onClose: a, onShown: o, onSubmit: s } = e,
    l = i !== void 0 && i,
    u = (0, tt.useRef)(!1),
    d = !l,
    f;
  t[0] === o
    ? (f = t[1])
    : ((f = {
        onOpenAutoFocus: () => {
          u.current || ((u.current = !0), o?.());
        },
      }),
      (t[0] = o),
      (t[1] = f));
  let m;
  t[2] !== l || t[3] !== a
    ? ((m = (e) => {
        !e && !l && a();
      }),
      (t[2] = l),
      (t[3] = a),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] !== l || t[6] !== s
    ? ((h = (e) => {
        (e.preventDefault(), l || s?.());
      }),
      (t[5] = l),
      (t[6] = s),
      (t[7] = h))
    : (h = t[7]);
  let g;
  t[8] === n
    ? (g = t[9])
    : ((g = (0, nt.jsx)(p, {
        children: (0, nt.jsx)(c, {
          titleClassName: `break-words pe-8`,
          title: (0, nt.jsx)(j, { children: n }),
        }),
      })),
      (t[8] = n),
      (t[9] = g));
  let _;
  t[10] !== r || t[11] !== h || t[12] !== g
    ? ((_ = (0, nt.jsxs)(te, {
        as: `form`,
        className: `select-none`,
        onSubmit: h,
        children: [g, r],
      })),
      (t[10] = r),
      (t[11] = h),
      (t[12] = g),
      (t[13] = _))
    : (_ = t[13]);
  let v;
  return (
    t[14] !== d || t[15] !== f || t[16] !== m || t[17] !== _
      ? ((v = (0, nt.jsx)(ie, {
          open: !0,
          showDialogClose: d,
          contentProps: f,
          onOpenChange: m,
          children: _,
        })),
        (t[14] = d),
        (t[15] = f),
        (t[16] = m),
        (t[17] = _),
        (t[18] = v))
      : (v = t[18]),
    v
  );
}
function $e() {
  let e = (0, et.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, nt.jsx)(`p`, {
          role: `status`,
          children: (0, nt.jsx)(h, {
            id: `settings.consumerBilling.cancellation.loading`,
            defaultMessage: `Checking your subscription…`,
            description: `Loading status while the cancellation flow retrieves current billing details or available retention offers`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var et, tt, nt;
function rt() {
  return (rt = e(() => {
    ((et = V()), (tt = k()), _(), H(), w(), (nt = M()));
  }))();
}
function it(e) {
  let t = (0, at.c)(3),
    { result: n } = e;
  if (n === `success`) return null;
  if (n === `pending`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, ot.jsx)(`p`, {
            role: `status`,
            children: (0, ot.jsx)(h, {
              id: `settings.consumerBilling.cancellation.promotionPending`,
              defaultMessage: `Your payment is processing. Review your subscription in Billing before trying again.`,
              description: `An offer claim was accepted for processing but has not yet completed; another submission is disabled`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let r;
  return (
    t[1] === n
      ? (r = t[2])
      : ((r = (0, ot.jsx)(`p`, {
          role: `alert`,
          children: (0, ot.jsx)(h, {
            id: `settings.consumerBilling.cancellation.promotionUnresolved`,
            defaultMessage: `{kind, select, card_declined {Payment error. Your card may be invalid or authentication may be needed.} cleanup_failed {We couldn't confirm that the pending payment update was cleared. Review your subscription in Billing before trying again.} requires_action {This offer needs payment verification, which isn't supported in this dialog. Review your subscription in Billing before trying again.} setup_required {This offer needs a payment method update that isn't supported in this dialog. Review your subscription in Billing before trying again.} payment_method_failed {Your payment method couldn't complete this offer. Review your payment method in Billing before trying again.} other {We couldn't confirm whether this offer was applied. Review your subscription in Billing before trying again.}}`,
            description: `An unresolved retention offer cannot be resubmitted. kind distinguishes a declined card, correlated cleanup failure, unsupported verification/setup, a failed payment method, and an uncertain request outcome.`,
            values: { kind: n },
          }),
        })),
        (t[1] = n),
        (t[2] = r)),
    r
  );
}
var at, ot;
function st() {
  return (st = e(() => {
    ((at = V()), _(), (ot = M()));
  }))();
}
function ct(e, t, n) {
  let r = pt(e);
  if (
    e.entitlement.discount?.promo_campaign_id ===
    `students-2026-four-month-free`
  )
    return { page: `confirm`, skipPromotion: !0 };
  if (ut(e)) return { page: `go_trial` };
  if (r === `pro` && n.checkGate(`2238071649`)) return { page: `pro_offer` };
  if (r === `plus` && n.checkGate(`3600660324`)) {
    let r = yt.safeParse(n.getLayer(`3550013596`).get(`variant`, `disabled`));
    if (r.success) {
      let i = lt(e, t, n),
        a = {
          variant: r.data,
          offer:
            i.page === `plus_offer` || i.page === `go_offer` ? i.page : null,
        };
      return a.offer == null
        ? { page: `confirm`, skipPromotion: !1, flow: a }
        : a.variant === `refresh_with_loss` ||
            a.variant === `refresh_with_personalized_loss`
          ? { page: `retention_loss`, flow: a }
          : { page: a.offer, flow: a };
    }
  }
  return lt(e, t, n);
}
function lt(e, t, n) {
  return pt(e) === `plus` &&
    n.getLayer(`2090377145`).get(`show_plus_offer_else_go`, !1)
    ? { page: ht(t) ? `plus_offer` : `go_offer` }
    : { page: `confirm`, skipPromotion: !1 };
}
function ut(e, t = Date.now()) {
  let n = e.entitlement,
    r = n.trial;
  return (
    e.account.plan_type === `plus` &&
    n.subscription_plan === `chatgptplusplan` &&
    n.billing_period === `monthly` &&
    e.last_active_subscription.will_renew === !0 &&
    r?.is_trialing === !0 &&
    r.promo_campaign_id === `plus-1-month-free-for-go` &&
    r.trial_ends_at != null &&
    Date.parse(r.trial_ends_at) >= t
  );
}
function dt(e) {
  let t = e.entitlement.discount;
  return (t?.cancellation_policy === `immediate` &&
    !t.discount_start_in_num_periods) ||
    ut(e)
    ? `immediate`
    : e.entitlement.is_delinquent === !0
      ? `unconfirmed`
      : `term_end`;
}
function ft(e) {
  let t = pt(e);
  return t === `prolite`
    ? `Pro 100`
    : t === `pro`
      ? `Pro 200`
      : t === `promax`
        ? `Pro 500`
        : t === `go`
          ? `Go`
          : t === `plus`
            ? `Plus`
            : `ChatGPT`;
}
function pt(e) {
  let t = mt(e.entitlement.subscription_plan),
    n = e.eligible_offers?.offers?.some(
      (t) => mt(t.id) === e.account.plan_type,
    );
  return t != null && n === !0 ? t : e.account.plan_type;
}
function mt(e) {
  if (e != null)
    switch (e) {
      case `chatgptgoplan`:
        return `go`;
      case `chatgptplusplan`:
        return `plus`;
      case `chatgptprolite`:
        return `prolite`;
      case `chatgptpro`:
        return `pro`;
      case `chatgptpromax`:
        return `promax`;
      default:
        return;
    }
}
function ht(e) {
  return (
    e != null &&
    `percentage` in e.discount &&
    e.discount.percentage === 100 &&
    (e.duration?.num_periods ?? 1) === 1
  );
}
function gt(e, t, n = Date.now()) {
  try {
    let r = Number(t.getItem(bt + e));
    return !Number.isFinite(r) || r <= 0
      ? (t.removeItem(bt + e), `none`)
      : n - r >= xt
        ? `expired`
        : `active`;
  } catch {
    return `unavailable`;
  }
}
function _t(e, t, n = Date.now()) {
  try {
    return (t.setItem(bt + e, String(n)), !0);
  } catch {
    return !1;
  }
}
function vt(e, t) {
  t.removeItem(bt + e);
}
var yt, bt, xt;
function St() {
  return (St = e(() => {
    (le(),
      (yt = D([
        `control`,
        `refresh`,
        `refresh_with_loss`,
        `refresh_with_personalized_loss`,
      ])),
      (bt = `go-origin-plus-trial-return-request:`),
      (xt = 3e5));
  }))();
}
function Ct(e) {
  return B({
    queryKey: [`consumer-billing`, e, `cancellation-promotion`],
    queryFn: async ({ signal: t }) => {
      let n = await O.safeGet(`/promotions/cp`, {
        parameters: { query: { account_id: e } },
        signal: t,
      });
      return n.metadata?.duration?.period === `month` ? n.metadata : null;
    },
    staleTime: 0,
    retry: !1,
  });
}
function wt(e, t, n) {
  return B({
    queryKey: [`consumer-billing`, e, `cancellation-pricing`, t],
    queryFn: async ({ signal: e }) => {
      let r = await je({
          currency: t ?? void 0,
          isPricingEnabled: (e) => n.getLayer(`3768341700`).get(e, !1),
          signal: e,
        }),
        i = Ne.safeParse(r);
      return i.success &&
        (t == null ||
          i.data.currency_config.symbol_code.toUpperCase() === t.toUpperCase())
        ? i.data
        : null;
    },
    staleTime: 0,
    retry: !1,
  });
}
function Tt(e, t) {
  return B({
    queryKey: [
      `consumer-billing`,
      e,
      `cancellation-promotion-preview`,
      t.campaign_id,
    ],
    queryFn: ({ signal: n }) =>
      O.safeGet(`/subscriptions/update/preview`, {
        parameters: {
          query: { account_id: e, updated_promo_id: t.campaign_id },
        },
        signal: n,
      }),
    staleTime: 0,
    retry: !1,
  });
}
function Et(e) {
  return B({
    queryKey: [`consumer-billing`, e, `premium-usage-summary`, `v2`],
    queryFn: ({ signal: e }) =>
      O.safeGet(`/premium-usage/summary/v2`, { signal: e }),
    staleTime: 0,
    retry: !1,
    refetchOnMount: `always`,
  });
}
async function Dt(e, t) {
  try {
    let n = await O.safePost(`/subscriptions/update`, {
      requestBody: { account_id: e, updated_promo_id: t.campaign_id },
    });
    if (n.status == null) return `success`;
    let r, i;
    if (
      (n.status === `requires_action`
        ? ((r = n.payment_intent.id),
          (i = n.pending_update_invoice_id ?? void 0))
        : n.status === `payment_method_failed` &&
          ((r = n.pending_update_payment_intent_id ?? void 0),
          (i = n.pending_update_invoice_id ?? void 0)),
      r != null)
    )
      try {
        await ue({
          accountId: e,
          expectedPaymentIntentId: r,
          pendingUpdateInvoiceId: i,
        });
      } catch {
        return `cleanup_failed`;
      }
    return n.status;
  } catch (e) {
    let t = At.safeParse(e);
    if (e instanceof L)
      try {
        t = At.safeParse(JSON.parse(e.message));
      } catch {
        return `unknown`;
      }
    return t.success && t.data.detail?.error_type === `card_declined`
      ? `card_declined`
      : `unknown`;
  }
}
async function Ot(e, t) {
  let n = Ce(t);
  await e.cancelQueries({ queryKey: n.queryKey, exact: !0 });
  let r = (await e.fetchQuery(n)).accounts[t];
  return r?.account.account_id === t ? r : void 0;
}
async function kt({
  accountId: e,
  account: t,
  returnToGo: n,
  queryClient: r,
  storage: i,
}) {
  let a = ut(t);
  if (n) {
    if (!a || i == null) return `storage_unavailable`;
    let t = gt(e, i);
    if (t === `unavailable`) return `storage_unavailable`;
    if (t !== `none`)
      try {
        let n = await Ot(r, e);
        return n == null
          ? `reload`
          : n.account.plan_type === `go`
            ? `returned_to_go`
            : t === `expired`
              ? (vt(e, i), ut(n) ? `return_ready` : `state_changed`)
              : `return_pending`;
      } catch {
        return `reload`;
      }
    if (!_t(e, i)) return `storage_unavailable`;
  }
  try {
    if (
      (await O.safePost(`/subscriptions/cancel`, {
        requestBody: {
          account_id: e,
          cancellation_outcome: a && !n ? `deactivate` : void 0,
        },
      }),
      !a)
    )
      return `canceled`;
  } catch {
    if (!a) return `failed`;
  }
  try {
    let t = await Ot(r, e);
    return t == null
      ? `reload`
      : n && t.account.plan_type === `go`
        ? `returned_to_go`
        : !n && t.account.plan_type === `free`
          ? `deactivated`
          : ut(t)
            ? `failed`
            : `state_changed`;
  } catch {
    return `reload`;
  }
}
var At;
function jt() {
  return (jt = e(() => {
    (le(),
      Se(),
      pe(),
      A(),
      I(),
      Ae(),
      Me(),
      St(),
      (At = x({ detail: x({ error_type: u().optional() }).optional() })));
  }))();
}
function Mt(e) {
  let t = (0, Lt.c)(165),
    {
      account: n,
      accountId: r,
      promotion: i,
      confirmationPresentation: a,
      busy: o,
      disabled: s,
      claimError: c,
      cancellationError: l,
      onCancel: u,
      onClaim: d,
      onBack: g,
      onClose: _,
      onShown: v,
    } = e,
    y = a === void 0 ? `standard` : a,
    b = S(),
    { client: x } = f(),
    C;
  t[0] === r ? (C = t[1]) : ((C = de(r)), (t[0] = r), (t[1] = C));
  let { data: ee } = ae(C),
    te;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = { enabled: !0 }), (t[2] = te))
    : (te = t[2]);
  let { data: re, isPending: w, isError: T } = fe(te),
    E;
  t[3] !== n.entitlement.billing_currency || t[4] !== r || t[5] !== x
    ? ((E = wt(r, n.entitlement.billing_currency, x)),
      (t[3] = n.entitlement.billing_currency),
      (t[4] = r),
      (t[5] = x),
      (t[6] = E))
    : (E = t[6]);
  let ie =
      i != null && `percentage` in i.discount && i.discount.percentage !== 100,
    D;
  t[7] !== E || t[8] !== ie
    ? ((D = { ...E, enabled: ie, staleTime: 0 }),
      (t[7] = E),
      (t[8] = ie),
      (t[9] = D))
    : (D = t[9]);
  let { data: O } = ae(D),
    k;
  t[10] === n ? (k = t[11]) : ((k = dt(n)), (t[10] = n), (t[11] = k));
  let A = k,
    j;
  t[12] === n ? (j = t[13]) : ((j = ut(n)), (t[12] = n), (t[13] = j));
  let M = j,
    N = n.entitlement.discount,
    P;
  t[14] !== n || t[15] !== y || t[16] !== N || t[17] !== i || t[18] !== A
    ? ((P =
        y === `by_the_numbers` &&
        pt(n) === `plus` &&
        i == null &&
        N == null &&
        A === `term_end`),
      (t[14] = n),
      (t[15] = y),
      (t[16] = N),
      (t[17] = i),
      (t[18] = A),
      (t[19] = P))
    : (P = t[19]);
  let F = P,
    I;
  t[20] === r ? (I = t[21]) : ((I = Et(r)), (t[20] = r), (t[21] = I));
  let L;
  t[22] !== F || t[23] !== I
    ? ((L = { ...I, enabled: F, staleTime: 0 }),
      (t[22] = F),
      (t[23] = I),
      (t[24] = L))
    : (L = t[24]);
  let {
      data: oe,
      isSuccess: se,
      isFetchedAfterMount: R,
      isFetching: z,
    } = ae(L),
    B;
  t[25] !== F || t[26] !== R || t[27] !== z || t[28] !== se || t[29] !== oe
    ? ((B = F && se && R && !z ? Re(oe) : []),
      (t[25] = F),
      (t[26] = R),
      (t[27] = z),
      (t[28] = se),
      (t[29] = oe),
      (t[30] = B))
    : (B = t[30]);
  let V = B,
    [H, ce] = (0, Rt.useState)(null);
  H != null && H.accountId !== r && ce(null);
  let le = H?.accountId === r ? H.items : null,
    U = y === `by_the_numbers` && (le == null ? V.length > 0 : le.length > 0),
    ue = le ?? V,
    W = n.entitlement.expires_at ?? ee?.active_until,
    pe;
  t[31] !== W || t[32] !== b
    ? ((pe =
        W != null && Number.isFinite(Date.parse(W))
          ? b.formatDate(W, { year: `numeric`, month: `short`, day: `numeric` })
          : null),
      (t[31] = W),
      (t[32] = b),
      (t[33] = pe))
    : (pe = t[33]);
  let G = pe,
    me = N?.discount_expires_at,
    he;
  t[34] !== N || t[35] !== W || t[36] !== G || t[37] !== b || t[38] !== me
    ? ((he =
        N != null &&
        (N.discount_start_in_num_periods == null ||
          N.discount_start_in_num_periods === 0) &&
        W != null &&
        G != null &&
        me != null &&
        Number.isFinite(Date.parse(me)) &&
        Date.parse(me) > Date.parse(W)
          ? b.formatDate(me, {
              year: `numeric`,
              month: `short`,
              day: `numeric`,
            })
          : null),
      (t[34] = N),
      (t[35] = W),
      (t[36] = G),
      (t[37] = b),
      (t[38] = me),
      (t[39] = he))
    : (he = t[39]);
  let ge = he,
    _e;
  t[40] !== W || t[41] !== me || t[42] !== ge
    ? ((_e =
        ge != null && me != null && W != null
          ? Math.round((Date.parse(me) - Date.parse(W)) / 864e5)
          : null),
      (t[40] = W),
      (t[41] = me),
      (t[42] = ge),
      (t[43] = _e))
    : (_e = t[43]);
  let ve = _e,
    be;
  t[44] === n ? (be = t[45]) : ((be = ft(n)), (t[44] = n), (t[45] = be));
  let K = be,
    xe = i?.duration?.num_periods ?? 1,
    Se =
      i != null && `percentage` in i.discount && i.discount.percentage === 100,
    Ce;
  t[46] !== x || t[47] !== b
    ? ((Ce = (x.getContext().user?.country ?? new Intl.Locale(b.locale).region)
        ?.trim()
        .toUpperCase()),
      (t[46] = x),
      (t[47] = b),
      (t[48] = Ce))
    : (Ce = t[48]);
  let we = Ce,
    Te = !o && !s && !w,
    Ee;
  if (i != null) {
    let e;
    (t[49] !== K || t[50] !== i
      ? ((e = (0, Y.jsx)(It, { promotion: i, planName: K })),
        (t[49] = K),
        (t[50] = i),
        (t[51] = e))
      : (e = t[51]),
      (Ee = e));
  } else if (M) {
    let e;
    (t[52] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, {
          id: `cancelSubscriptionModal.plusFreeForGoOffer.title`,
          defaultMessage: `Cancel Plus and return to Free?`,
          description: `Confirms immediately ending a Go-origin Plus trial and returning to Free instead of restoring Go`,
        })),
        (t[52] = e))
      : (e = t[52]),
      (Ee = e));
  } else if (N != null && A === `immediate`) {
    let e;
    (t[53] === K
      ? (e = t[54])
      : ((e = (0, Y.jsx)(h, {
          id: `cancelSubscriptionModal.hasDiscount.titleImmediate`,
          defaultMessage: `End {planName} access immediately?`,
          description: `Cancellation heading for a discounted subscription whose cancellation ends access immediately`,
          values: { planName: K },
        })),
        (t[53] = K),
        (t[54] = e)),
      (Ee = e));
  } else if (N != null && A === `term_end` && G != null) {
    let e;
    (t[55] !== G || t[56] !== K
      ? ((e = (0, Y.jsx)(h, {
          id: `cancelSubscriptionModal.hasDiscount.title`,
          defaultMessage: `End {planName} access on {expirationDate}?`,
          description: `Cancellation heading for a discounted subscription; expirationDate is its actual localized access end date`,
          values: { planName: K, expirationDate: G },
        })),
        (t[55] = G),
        (t[56] = K),
        (t[57] = e))
      : (e = t[57]),
      (Ee = e));
  } else {
    let e;
    (t[58] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, {
          id: `cancelSubscriptionModal.title`,
          defaultMessage: `Subscription Cancellation`,
          description: `Title for the consumer subscription cancellation confirmation`,
        })),
        (t[58] = e))
      : (e = t[58]),
      (Ee = e));
  }
  let De, Oe;
  t[59] !== n || t[60] !== O?.currency_config
    ? ((De = pt(n)),
      (Oe = ye(De) ? O?.currency_config[De]?.month?.amount : void 0),
      (t[59] = n),
      (t[60] = O?.currency_config),
      (t[61] = De),
      (t[62] = Oe))
    : ((De = t[61]), (Oe = t[62]));
  let ke = Oe,
    Ae;
  t[63] !== b || t[64] !== xe || t[65] !== ke || t[66] !== O || t[67] !== i
    ? ((Ae =
        ke != null && i != null && `percentage` in i.discount && O != null
          ? b.formatNumber(
              Math.max(0, ke * xe * (1 - i.discount.percentage / 100)),
              {
                style: `currency`,
                currency: O.currency_config.symbol_code,
                minimumFractionDigits: 0,
                maximumFractionDigits: 2,
              },
            )
          : null),
      (t[63] = b),
      (t[64] = xe),
      (t[65] = ke),
      (t[66] = O),
      (t[67] = i),
      (t[68] = Ae))
    : (Ae = t[68]);
  let je = Ae,
    Me;
  t[69] !== n || t[70] !== G || t[71] !== ge || t[72] !== ve
    ? ((Me = (0, Y.jsx)(Ft, {
        account: n,
        expirationDate: G,
        promoEndDate: ge,
        remainingDays: ve,
      })),
      (t[69] = n),
      (t[70] = G),
      (t[71] = ge),
      (t[72] = ve),
      (t[73] = Me))
    : (Me = t[73]);
  let Ne = Me;
  if (i != null && ((Ne = i.summary), je != null)) {
    if (De === `pro` || De === `promax`) {
      let e;
      (t[74] !== je || t[75] !== xe
        ? ((e = (0, Y.jsx)(h, {
            id: `cancelSubscriptionModal.percentOffSummary`,
            defaultMessage: `We’d love for you to stay — how about {formattedDiscountedCost} for {numPeriods, plural, one {one month} other {{numPeriods} months}} on us? You'll keep maximizing your productivity with the most advanced Pro models, unlimited messages, and maximum memory.`,
            description: `Explains the total discounted Pro price and benefits of accepting a cancellation retention promotion`,
            values: { formattedDiscountedCost: je, numPeriods: xe },
          })),
          (t[74] = je),
          (t[75] = xe),
          (t[76] = e))
        : (e = t[76]),
        (Ne = e));
    } else {
      let e;
      (t[77] !== je || t[78] !== xe
        ? ((e = (0, Y.jsx)(h, {
            id: `cancelSubscriptionModal.percentOffPlusSummary`,
            defaultMessage: `We’d love for you to stay — how about {formattedDiscountedCost} for {numPeriods, plural, one {one month} other {{numPeriods} months}} on us? You'll keep the full experience - advanced models for complex problems, extended limits, and more memory to pick up right where you left off`,
            description: `Explains the total discounted Plus price and benefits of accepting a cancellation retention promotion`,
            values: { formattedDiscountedCost: je, numPeriods: xe },
          })),
          (t[77] = je),
          (t[78] = xe),
          (t[79] = e))
        : (e = t[79]),
        (Ne = e));
    }
  }
  let Pe;
  if (A === `unconfirmed`) {
    let e;
    (t[80] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, {
          id: `settings.consumerBilling.cancellation.offerTermsPaymentUnconfirmed`,
          defaultMessage: `If you'd rather cancel now, you'll keep access for any time you've already paid for. If your current period is unpaid, access may end immediately.`,
          description: `Cancellation consequence alongside a retention offer when the payment status may be outdated; paid access is preserved but unpaid access may end immediately`,
        })),
        (t[80] = e))
      : (e = t[80]),
      (Pe = e));
  } else if (A === `immediate`) {
    let e;
    (t[81] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, {
          id: `cancelSubscriptionModal.promo.canceledSubscriptionBottomImmediate`,
          defaultMessage: `If you'd rather cancel now, your access to advanced features will end immediately`,
          description: `Cancellation consequence shown alongside a retention offer when access ends immediately`,
        })),
        (t[81] = e))
      : (e = t[81]),
      (Pe = e));
  } else if (G != null) {
    let e;
    (t[82] === G
      ? (e = t[83])
      : ((e = (0, Y.jsx)(h, {
          id: `cancelSubscriptionModal.promo.canceledSubscriptionBottom`,
          defaultMessage: `If you'd rather cancel now, your access to advanced features will end on {expirationDate}`,
          description: `Cancellation consequence alongside a retention offer; expirationDate is the actual localized access end date`,
          values: { expirationDate: G },
        })),
        (t[82] = G),
        (t[83] = e)),
      (Pe = e));
  } else {
    let e;
    (t[84] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, {
          id: `settings.consumerBilling.cancellation.offerTermsWithoutDate`,
          defaultMessage: `If you'd rather cancel now, your access to advanced features will end at the end of your current billing period`,
          description: `Cancellation consequence alongside a retention offer when the account did not provide an exact access end date`,
        })),
        (t[84] = e))
      : (e = t[84]),
      (Pe = e));
  }
  let Fe;
  t[85] !== U || t[86] !== Ee
    ? ((Fe = U ? (0, Y.jsx)(h, { ...Ke.title }) : Ee),
      (t[85] = U),
      (t[86] = Ee),
      (t[87] = Fe))
    : (Fe = t[87]);
  let Ie;
  t[88] !== r || t[89] !== Te || t[90] !== u || t[91] !== ue || t[92] !== U
    ? ((Ie = () => {
        Te &&
          (ce((e) =>
            e?.accountId === r ? e : { accountId: r, items: U ? ue : [] },
          ),
          u());
      }),
      (t[88] = r),
      (t[89] = Te),
      (t[90] = u),
      (t[91] = ue),
      (t[92] = U),
      (t[93] = Ie))
    : (Ie = t[93]);
  let Le;
  t[94] !== ue || t[95] !== U
    ? ((Le = U ? (0, Y.jsx)(Je, { items: ue }) : null),
      (t[94] = ue),
      (t[95] = U),
      (t[96] = Le))
    : (Le = t[96]);
  let ze;
  t[97] === Ne
    ? (ze = t[98])
    : ((ze = (0, Y.jsx)(p, {
        children: (0, Y.jsx)(`p`, {
          className: `text-secondary`,
          children: Ne,
        }),
      })),
      (t[97] = Ne),
      (t[98] = ze));
  let Be;
  t[99] !== Pe || t[100] !== i
    ? ((Be =
        i == null
          ? null
          : (0, Y.jsx)(p, {
              children: (0, Y.jsx)(`p`, {
                className: `text-secondary`,
                children: Pe,
              }),
            })),
      (t[99] = Pe),
      (t[100] = i),
      (t[101] = Be))
    : (Be = t[101]);
  let Ve;
  t[102] !== re?.isEnabled || t[103] !== T
    ? ((Ve =
        re?.isEnabled === !0 || T
          ? (0, Y.jsx)(p, {
              children: (0, Y.jsx)(`p`, {
                className: `text-secondary`,
                children: (0, Y.jsx)(h, {
                  id: `chatgpt.subscription.cancellation.modal.body.auto_reload_notice`,
                  defaultMessage: `Auto-reload of credits will also be turned off when your subscription ends`,
                  description: `Warns that canceling a consumer subscription also turns off automatic credit reload when access ends; shown when reload is enabled or its state could not be checked`,
                }),
              }),
            })
          : null),
      (t[102] = re?.isEnabled),
      (t[103] = T),
      (t[104] = Ve))
    : (Ve = t[104]);
  let He;
  t[105] !== we || t[106] !== A
    ? ((He =
        we === `KR`
          ? (0, Y.jsx)(p, {
              children: (0, Y.jsx)(`p`, {
                className: `text-secondary`,
                children:
                  A === `term_end`
                    ? (0, Y.jsx)(h, {
                        id: `cancelSubscriptionModal.koreanTermEndRefundDisclosure`,
                        defaultMessage: `You may also request a refund subject to our <refundPolicyLink>Refund Policy</refundPolicyLink>, in which case the cancellation of your subscription will take effect immediately`,
                        description: `Refund policy disclosure for a Korean subscriber whose ordinary cancellation would take effect at term end; a refund instead ends access immediately`,
                        values: { refundPolicyLink: Nt },
                      })
                    : (0, Y.jsx)(h, {
                        id: `cancelSubscriptionModal.koreanImmediateRefundDisclosure`,
                        defaultMessage: `You may also request a refund subject to our <refundPolicyLink>Refund Policy</refundPolicyLink>`,
                        description: `Refund policy disclosure for a Korean subscriber whose cancellation takes effect immediately or whose payment status is unconfirmed; the linked policy opens externally`,
                        values: { refundPolicyLink: Pt },
                      }),
              }),
            })
          : null),
      (t[105] = we),
      (t[106] = A),
      (t[107] = He))
    : (He = t[107]);
  let Ue;
  t[108] === c
    ? (Ue = t[109])
    : ((Ue =
        c == null
          ? null
          : (0, Y.jsx)(p, { children: (0, Y.jsx)(it, { result: c }) })),
      (t[108] = c),
      (t[109] = Ue));
  let We;
  t[110] === l
    ? (We = t[111])
    : ((We = l == null ? null : (0, Y.jsx)(p, { children: l })),
      (t[110] = l),
      (t[111] = We));
  let q = i == null && !U ? `dangerSolid` : `danger`,
    Ge = !Te,
    qe;
  t[112] === U
    ? (qe = t[113])
    : ((qe = U && (0, Y.jsx)(h, { ...Ke.confirmAndCancel })),
      (t[112] = U),
      (t[113] = qe));
  let Ye;
  t[114] !== U || t[115] !== M
    ? ((Ye =
        !U &&
        M &&
        (0, Y.jsx)(h, {
          id: `cancelSubscriptionModal.plusFreeForGoOffer.cancelPlus`,
          defaultMessage: `Cancel Plus`,
          description: `Immediately ends the Go-origin Plus trial and returns the user to Free`,
        })),
      (t[114] = U),
      (t[115] = M),
      (t[116] = Ye))
    : (Ye = t[116]);
  let Xe;
  t[117] !== U || t[118] !== M
    ? ((Xe =
        !U &&
        !M &&
        (0, Y.jsx)(h, {
          id: `cancelSubscriptionModal.cancel`,
          defaultMessage: `Cancel subscription`,
          description: `Confirms cancellation of the current consumer subscription`,
        })),
      (t[117] = U),
      (t[118] = M),
      (t[119] = Xe))
    : (Xe = t[119]);
  let J;
  t[120] !== o ||
  t[121] !== q ||
  t[122] !== Ge ||
  t[123] !== qe ||
  t[124] !== Ye ||
  t[125] !== Xe
    ? ((J = (0, Y.jsxs)(m, {
        color: q,
        disabled: Ge,
        loading: o,
        type: `submit`,
        children: [qe, Ye, Xe],
      })),
      (t[120] = o),
      (t[121] = q),
      (t[122] = Ge),
      (t[123] = qe),
      (t[124] = Ye),
      (t[125] = Xe),
      (t[126] = J))
    : (J = t[126]);
  let Ze;
  t[127] !== o || t[128] !== s || t[129] !== _ || t[130] !== U
    ? ((Ze =
        U &&
        (0, Y.jsx)(m, {
          disabled: o || s,
          type: `button`,
          onClick: _,
          children: (0, Y.jsx)(h, { ...Ke.keepPlus }),
        })),
      (t[127] = o),
      (t[128] = s),
      (t[129] = _),
      (t[130] = U),
      (t[131] = Ze))
    : (Ze = t[131]);
  let $e;
  t[132] !== o || t[133] !== s || t[134] !== g || t[135] !== i || t[136] !== U
    ? (($e =
        !U &&
        i == null &&
        (0, Y.jsx)(m, {
          color: `secondary`,
          disabled: o || s,
          type: `button`,
          onClick: g,
          children: (0, Y.jsx)(h, {
            id: `cancelSubscriptionModal.goBack`,
            defaultMessage: `Go back`,
            description: `Returns from cancellation confirmation without canceling the subscription`,
          }),
        })),
      (t[132] = o),
      (t[133] = s),
      (t[134] = g),
      (t[135] = i),
      (t[136] = U),
      (t[137] = $e))
    : ($e = t[137]);
  let et;
  t[138] !== o ||
  t[139] !== s ||
  t[140] !== Se ||
  t[141] !== d ||
  t[142] !== K ||
  t[143] !== i ||
  t[144] !== U
    ? ((et =
        !U &&
        i != null &&
        (0, Y.jsx)(m, {
          disabled: o || s,
          type: `button`,
          onClick: d,
          children:
            Se && !i.is_immediately_invoiced
              ? (0, Y.jsx)(h, {
                  id: `cancelSubscriptionModal.keepPlanForFreeButton`,
                  defaultMessage: `Keep {planName} for free`,
                  description: `Accepts a scheduled free retention promotion on the current plan`,
                  values: { planName: K },
                })
              : (0, Y.jsx)(h, {
                  id: `cancelSubscriptionModal.getOfferButton`,
                  defaultMessage: `Get offer`,
                  description: `Opens or accepts the current cancellation retention promotion`,
                }),
        })),
      (t[138] = o),
      (t[139] = s),
      (t[140] = Se),
      (t[141] = d),
      (t[142] = K),
      (t[143] = i),
      (t[144] = U),
      (t[145] = et))
    : (et = t[145]);
  let tt;
  t[146] !== J || t[147] !== Ze || t[148] !== $e || t[149] !== et
    ? ((tt = (0, Y.jsx)(p, {
        children: (0, Y.jsxs)(ne, {
          className: `flex-wrap`,
          children: [J, Ze, $e, et],
        }),
      })),
      (t[146] = J),
      (t[147] = Ze),
      (t[148] = $e),
      (t[149] = et),
      (t[150] = tt))
    : (tt = t[150]);
  let nt;
  return (
    t[151] !== o ||
    t[152] !== _ ||
    t[153] !== v ||
    t[154] !== Fe ||
    t[155] !== Ie ||
    t[156] !== Le ||
    t[157] !== ze ||
    t[158] !== Be ||
    t[159] !== Ve ||
    t[160] !== He ||
    t[161] !== Ue ||
    t[162] !== We ||
    t[163] !== tt
      ? ((nt = (0, Y.jsxs)(Qe, {
          title: Fe,
          busy: o,
          onClose: _,
          onShown: v,
          onSubmit: Ie,
          children: [Le, ze, Be, Ve, He, Ue, We, tt],
        })),
        (t[151] = o),
        (t[152] = _),
        (t[153] = v),
        (t[154] = Fe),
        (t[155] = Ie),
        (t[156] = Le),
        (t[157] = ze),
        (t[158] = Be),
        (t[159] = Ve),
        (t[160] = He),
        (t[161] = Ue),
        (t[162] = We),
        (t[163] = tt),
        (t[164] = nt))
      : (nt = t[164]),
    nt
  );
}
function Nt(e) {
  return (0, Y.jsx)(me, {
    href: zt,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
    children: e,
  });
}
function Pt(e) {
  return (0, Y.jsx)(me, {
    href: zt,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
    children: e,
  });
}
function Ft(e) {
  let t = (0, Lt.c)(26),
    { account: n, expirationDate: r, promoEndDate: i, remainingDays: a } = e,
    o;
  t[0] === n ? (o = t[1]) : ((o = ft(n)), (t[0] = n), (t[1] = o));
  let s = o,
    c = dt(n);
  if (ut(n)) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, {
            id: `cancelSubscriptionModal.plusFreeForGoOffer.body`,
            defaultMessage: `Canceling Plus will end your trial immediately and return you to Free`,
            description: `Explains the immediate consequence of declining Go and canceling a Go-origin Plus trial`,
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (c === `unconfirmed`) {
    let e;
    return (
      t[3] !== n.entitlement.discount || t[4] !== s
        ? ((e =
            n.entitlement.discount == null
              ? (0, Y.jsx)(h, {
                  id: `settings.consumerBilling.cancellation.termsPaymentUnconfirmed`,
                  defaultMessage: `If you cancel now, you'll keep {planName} access for any time you've already paid for. If your current period is unpaid, access may end immediately.`,
                  description: `Cancellation terms when the payment status may be outdated; paid access is preserved but unpaid access may end immediately`,
                  values: { planName: s },
                })
              : (0, Y.jsx)(h, {
                  id: `settings.consumerBilling.cancellation.discountedTermsPaymentUnconfirmed`,
                  defaultMessage: `If you cancel now, you'll keep {planName} access for any time you've already paid for. If your current period is unpaid, access may end immediately. Any discounts applied will be removed, and can't be used again.`,
                  description: `Cancellation terms for a discounted subscription whose payment status may be outdated; paid time is preserved, unpaid access may end immediately, and discounts cannot be reused`,
                  values: { planName: s },
                })),
          (t[3] = n.entitlement.discount),
          (t[4] = s),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  if (n.entitlement.discount != null) {
    if (
      c === `term_end` &&
      r != null &&
      n.account.plan_type === `plus` &&
      n.entitlement.discount.promo_campaign_id ===
        `students-2026-four-month-free`
    ) {
      let e;
      return (
        t[6] === r
          ? (e = t[7])
          : ((e = (0, Y.jsx)(h, {
              id: `chatgpt.students.back_to_school_2026.cancellation.confirmation.body`,
              defaultMessage: `If you cancel your free student offer, your Plus access will end on {expirationDate}. Any discounts applied will be removed, and can’t be used again.`,
              description: `Cancellation terms for the 2026 four-month-free Plus student offer; expirationDate is the actual localized access end date`,
              values: { expirationDate: r },
            })),
            (t[6] = r),
            (t[7] = e)),
        e
      );
    }
    if (c === `immediate`) {
      let e;
      return (
        t[8] === s
          ? (e = t[9])
          : ((e = (0, Y.jsx)(h, {
              id: `cancelSubscriptionModal.hasDiscount.canceledSubscriptionImmediate`,
              defaultMessage: `If you cancel your subscription now, your {planName} access will end immediately. Any discounts applied will be removed, and can't be used again.`,
              description: `Warns that canceling an immediately ending discounted plan removes access and the reusable discount`,
              values: { planName: s },
            })),
            (t[8] = s),
            (t[9] = e)),
        e
      );
    }
    if (r != null) {
      if (i != null && i !== r && a != null && a >= 1) {
        let e =
            n.entitlement.discount.discount_type === `percentage` &&
            n.entitlement.discount.amount === 100
              ? `free`
              : `discounted`,
          o;
        return (
          t[10] !== r ||
          t[11] !== s ||
          t[12] !== i ||
          t[13] !== a ||
          t[14] !== e
            ? ((o = (0, Y.jsx)(h, {
                id: `cancelSubscriptionModal.hasDiscount.canceledSubscriptionWithLostDays`,
                defaultMessage: `You currently have a promotion for {promotionType, select, free {free} other {discounted}} {planName} access until {promoEndDate}. Canceling now will remove this promotion and end your access on {expirationDate}. You’ll lose about {remainingDays, plural, one {# day} other {# days}} of {promotionType, select, free {free} other {discounted}} access. This promotion can’t be used again.`,
                description: `Plain-text body in the subscription cancellation confirmation modal. Tell an end-user they have an active promotion and clearly warn that canceling forfeits the time after their earlier access end. {promotionType} is 'free' only for a 100-percent discount; otherwise use the 'other' branch for discounted access. {planName} is a ChatGPT plan name such as Plus or Pro and must not be translated. {promoEndDate} is the nonempty localized original promotion end; {expirationDate} is the nonempty localized earlier access end after cancellation. {remainingDays} is a positive integer: the elapsed time between those end timestamps rounded to the nearest day, not the time from today. Retain the approximate meaning of 'about' and use locale-appropriate plural forms.`,
                values: {
                  planName: s,
                  expirationDate: r,
                  promoEndDate: i,
                  remainingDays: a,
                  promotionType: e,
                },
              })),
              (t[10] = r),
              (t[11] = s),
              (t[12] = i),
              (t[13] = a),
              (t[14] = e),
              (t[15] = o))
            : (o = t[15]),
          o
        );
      }
      let e;
      return (
        t[16] !== r || t[17] !== s
          ? ((e = (0, Y.jsx)(h, {
              id: `cancelSubscriptionModal.hasDiscount.canceledSubscription`,
              defaultMessage: `If you cancel your subscription now, your {planName} access will end on {expirationDate}. Any discounts applied will be removed, and can't be used again.`,
              description: `Warns that canceling a discounted plan ends access on expirationDate and removes discounts permanently`,
              values: { planName: s, expirationDate: r },
            })),
            (t[16] = r),
            (t[17] = s),
            (t[18] = e))
          : (e = t[18]),
        e
      );
    }
    let e;
    return (
      t[19] === s
        ? (e = t[20])
        : ((e = (0, Y.jsx)(h, {
            id: `settings.consumerBilling.cancellation.discountedTermsWithoutDate`,
            defaultMessage: `Your {planName} access will end at the end of your current billing period. Any discounts applied will be removed, and can't be used again.`,
            description: `Discounted cancellation terms when the account has not supplied an exact access end date`,
            values: { planName: s },
          })),
          (t[19] = s),
          (t[20] = e)),
      e
    );
  }
  if (c === `immediate`) {
    let e;
    return (
      t[21] === s
        ? (e = t[22])
        : ((e = (0, Y.jsx)(h, {
            id: `cancelSubscriptionModal.canceledSubscriptionImmediate`,
            defaultMessage: `If you cancel your subscription now, your {planName} access will end immediately`,
            description: `Cancellation terms when access ends immediately`,
            values: { planName: s },
          })),
          (t[21] = s),
          (t[22] = e)),
      e
    );
  }
  let l;
  return (
    t[23] !== r || t[24] !== s
      ? ((l =
          r == null
            ? (0, Y.jsx)(h, {
                id: `settings.consumerBilling.cancellation.termsWithoutDate`,
                defaultMessage: `Your {planName} subscription will be canceled but will remain active until the end of your current billing period`,
                description: `Cancellation terms when the account has not supplied an exact access end date`,
                values: { planName: s },
              })
            : (0, Y.jsx)(h, {
                id: `cancelSubscriptionModal.canceledSubscription`,
                defaultMessage: `Your {planName} subscription will be canceled but will remain active until the end of your billing period on {expirationDate}`,
                description: `Cancellation terms for an ordinary subscription; expirationDate is the actual localized end of access`,
                values: { planName: s, expirationDate: r },
              })),
        (t[23] = r),
        (t[24] = s),
        (t[25] = l))
      : (l = t[25]),
    l
  );
}
function It(e) {
  let t = (0, Lt.c)(15),
    { promotion: n, planName: r } = e,
    i = S(),
    a = n.duration?.num_periods ?? 1;
  if (`percentage` in n.discount) {
    let e;
    return (
      t[0] !== a || t[1] !== r || t[2] !== n.discount.percentage
        ? ((e =
            n.discount.percentage === 100
              ? (0, Y.jsx)(h, {
                  id: `cancelSubscriptionModal.freeTitle`,
                  defaultMessage: `Get {numPeriods, plural, one {one month} other {{numPeriods} months}} of {planName}, free`,
                  description: `Title of a free-month cancellation retention promotion`,
                  values: { planName: r, numPeriods: a },
                })
              : (0, Y.jsx)(h, {
                  id: `cancelSubscriptionModal.percentageOffTitle`,
                  defaultMessage: `Get {percentage}% off {planName} for {numPeriods, plural, one {one month} other {{numPeriods} months}}`,
                  description: `Title of a percentage-off cancellation retention promotion`,
                  values: {
                    planName: r,
                    numPeriods: a,
                    percentage: n.discount.percentage,
                  },
                })),
          (t[0] = a),
          (t[1] = r),
          (t[2] = n.discount.percentage),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (`value` in n.discount) {
    let e;
    t[4] !== i || t[5] !== n.discount.currency_code || t[6] !== n.discount.value
      ? ((e = i.formatNumber(n.discount.value, {
          style: `currency`,
          currency: n.discount.currency_code,
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        })),
        (t[4] = i),
        (t[5] = n.discount.currency_code),
        (t[6] = n.discount.value),
        (t[7] = e))
      : (e = t[7]);
    let o;
    return (
      t[8] !== a || t[9] !== r || t[10] !== e
        ? ((o = (0, Y.jsx)(h, {
            id: `settings.consumerBilling.cancellation.valueOffTitle`,
            defaultMessage: `Get {valueOff} off {planName} for {numPeriods, plural, one {one month} other {{numPeriods} months}}`,
            description: `Title of a fixed-value retention discount; valueOff is the actual localized discount with currency`,
            values: { planName: r, numPeriods: a, valueOff: e },
          })),
          (t[8] = a),
          (t[9] = r),
          (t[10] = e),
          (t[11] = o))
        : (o = t[11]),
      o
    );
  }
  let o;
  return (
    t[12] !== r || t[13] !== n.title
      ? ((o =
          n.title == null
            ? (0, Y.jsx)(h, {
                id: `settings.consumerBilling.cancellation.promotionTitle`,
                defaultMessage: `Keep {planName} with this offer`,
                description: `Title of a cancellation retention promotion whose metadata supplies no localized title`,
                values: { planName: r },
              })
            : (0, Y.jsx)(Y.Fragment, { children: n.title })),
        (t[12] = r),
        (t[13] = n.title),
        (t[14] = o))
      : (o = t[14]),
    o
  );
}
var Lt, Rt, Y, zt;
function Bt() {
  return (Bt = e(() => {
    ((Lt = V()),
      ce(),
      (Rt = k()),
      _(),
      v(),
      w(),
      G(),
      _e(),
      pe(),
      l(),
      Me(),
      We(),
      Ze(),
      rt(),
      qe(),
      st(),
      jt(),
      St(),
      (Y = M()),
      (zt = `https://help.openai.com/articles/7232895-how-do-i-request-a-refund-for-my-chatgpt-subscription`));
  }))();
}
function X(e, n, r) {
  if (n === `chatgpt_cancel_subscription_modal_cancel_failed`) {
    t(e, xe, {
      actionType:
        K.CHATGPT_SUBSCRIPTION_CANCELLATION_ACTION_TYPE_CANCELLATION_FAILED,
      legacyStatsigEventName: n,
    });
    return;
  }
  e.get(se).logEventWithStatsig?.(n, r);
}
function Vt() {
  return (Vt = e(() => {
    (be(), E());
  }))();
}
function Ht(e) {
  let t = (0, Wt.c)(18),
    { account: n, onBack: r, onClose: i, onContinue: a, onShown: o } = e,
    s = dt(n),
    c = q.thingsYouLoseBody;
  s === `immediate`
    ? (c = q.thingsYouLoseBodyImmediate)
    : s === `unconfirmed` && (c = q.thingsYouLoseBodyPaymentUnconfirmed);
  let l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = [
        q.thingsYouLoseExtendedLimits,
        q.thingsYouLoseVoiceMode,
        q.thingsYouLoseModelAccess,
        q.thingsYouLoseCustomGpts,
      ]),
      (t[0] = l))
    : (l = t[0]);
  let u = l,
    d;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Z.jsx)(h, { ...q.thingsYouLoseTitle })), (t[1] = d))
    : (d = t[1]);
  let f;
  t[2] === c
    ? (f = t[3])
    : ((f = (0, Z.jsx)(p, {
        children: (0, Z.jsx)(`p`, {
          className: `leading-relaxed text-default`,
          children: (0, Z.jsx)(h, { ...c }),
        }),
      })),
      (t[2] = c),
      (t[3] = f));
  let g;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, Z.jsx)(`p`, {
        className: `font-semibold`,
        children: (0, Z.jsx)(h, { ...q.thingsYouLoseCardTitle }),
      })),
      (t[4] = g))
    : (g = t[4]);
  let _;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Z.jsx)(p, {
        spacing: `large`,
        children: (0, Z.jsxs)(`div`, {
          className: `flex flex-col gap-4 rounded-xl bg-secondary-soft p-4 text-sm text-default`,
          children: [
            g,
            (0, Z.jsx)(`ul`, {
              className: `flex flex-col gap-4`,
              children: u.map(Ut),
            }),
          ],
        }),
      })),
      (t[5] = _))
    : (_ = t[5]);
  let v;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Z.jsx)(h, { ...q.backButtonLabel })), (t[6] = v))
    : (v = t[6]);
  let y;
  t[7] === r
    ? (y = t[8])
    : ((y = (0, Z.jsx)(m, {
        color: `secondary`,
        type: `button`,
        onClick: r,
        children: v,
      })),
      (t[7] = r),
      (t[8] = y));
  let b;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Z.jsx)(m, {
        type: `submit`,
        children: (0, Z.jsx)(h, { ...q.continueButtonLabel }),
      })),
      (t[9] = b))
    : (b = t[9]);
  let x;
  t[10] === y
    ? (x = t[11])
    : ((x = (0, Z.jsx)(p, { children: (0, Z.jsxs)(ne, { children: [y, b] }) })),
      (t[10] = y),
      (t[11] = x));
  let S;
  return (
    t[12] !== i || t[13] !== a || t[14] !== o || t[15] !== f || t[16] !== x
      ? ((S = (0, Z.jsxs)(Qe, {
          title: d,
          onClose: i,
          onShown: o,
          onSubmit: a,
          children: [f, _, x],
        })),
        (t[12] = i),
        (t[13] = a),
        (t[14] = o),
        (t[15] = f),
        (t[16] = x),
        (t[17] = S))
      : (S = t[17]),
    S
  );
}
function Ut(e) {
  return (0, Z.jsxs)(
    `li`,
    {
      className: `flex items-start gap-4`,
      children: [
        (0, Z.jsx)(P, { className: `text-danger` }),
        (0, Z.jsx)(`span`, {
          className: `min-w-0 flex-1`,
          children: (0, Z.jsx)(h, { ...e }),
        }),
      ],
    },
    e.id,
  );
}
var Wt, Z;
function Gt() {
  return (Gt = e(() => {
    ((Wt = V()), _(), v(), w(), U(), rt(), qe(), St(), (Z = M()));
  }))();
}
function Kt(e) {
  let t = (0, qt.c)(26),
    { designVariant: n, plan: r } = e,
    i = (0, Jt.useId)(),
    [a, o] = (0, Jt.useState)(!1);
  if (r === `plus`) {
    let e = a ? Zt : $t,
      n;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = () => o(!0)), (t[0] = n))
      : (n = t[0]);
    let r;
    return (
      t[1] === e
        ? (r = t[2])
        : ((r = (0, Yt.jsx)(`img`, {
            className: `size-full object-cover`,
            alt: ``,
            src: e,
            onError: n,
          })),
          (t[1] = e),
          (t[2] = r)),
      r
    );
  }
  if (n === `premium_refresh` && !a) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Yt.jsx)(`img`, {
            className: `size-full object-cover`,
            alt: ``,
            src: Qt,
            onError: () => o(!0),
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let s = `${i}-fade`,
    c,
    l;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Yt.jsx)(`stop`, {
        offset: `24.327%`,
        stopColor: `var(--color-surface-elevated-secondary)`,
        stopOpacity: `0`,
      })),
      (l = (0, Yt.jsx)(`stop`, {
        offset: `47.029%`,
        stopColor: `var(--color-surface-elevated-secondary)`,
      })),
      (t[4] = c),
      (t[5] = l))
    : ((c = t[4]), (l = t[5]));
  let u;
  t[6] === s
    ? (u = t[7])
    : ((u = (0, Yt.jsxs)(`linearGradient`, {
        id: s,
        x1: `0`,
        y1: `0`,
        x2: `0`,
        y2: `429`,
        gradientUnits: `userSpaceOnUse`,
        children: [c, l],
      })),
      (t[6] = s),
      (t[7] = u));
  let d = `${i}-shadow`,
    f,
    p;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Yt.jsx)(`feDropShadow`, {
        dx: `0`,
        dy: `1`,
        stdDeviation: `1`,
        floodOpacity: `0.04`,
      })),
      (p = (0, Yt.jsx)(`feDropShadow`, {
        dx: `0`,
        dy: `6`,
        stdDeviation: `5`,
        floodOpacity: `0.08`,
      })),
      (t[8] = f),
      (t[9] = p))
    : ((f = t[8]), (p = t[9]));
  let m;
  t[10] === d
    ? (m = t[11])
    : ((m = (0, Yt.jsxs)(`filter`, {
        id: d,
        x: `-50%`,
        y: `-50%`,
        width: `200%`,
        height: `200%`,
        children: [f, p],
      })),
      (t[10] = d),
      (t[11] = m));
  let h;
  t[12] !== u || t[13] !== m
    ? ((h = (0, Yt.jsxs)(`defs`, { children: [u, m] })),
      (t[12] = u),
      (t[13] = m),
      (t[14] = h))
    : (h = t[14]);
  let g;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, Yt.jsx)(`image`, {
        href: Xt,
        x: `-30.384`,
        y: `-164.779`,
        width: `960.192`,
        height: `455.555`,
        preserveAspectRatio: `xMidYMid slice`,
      })),
      (t[15] = g))
    : (g = t[15]);
  let _ = `url(#${i}-fade)`,
    v;
  t[16] === _
    ? (v = t[17])
    : ((v = (0, Yt.jsx)(`path`, { d: `M0 0h480v214H0z`, fill: _ })),
      (t[16] = _),
      (t[17] = v));
  let y = `url(#${i}-shadow)`,
    b,
    x;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Yt.jsx)(`path`, {
        d: `M9.52591 2.56122C10.8927 1.19464 13.1083 1.19464 14.4751 2.56122L21.44 9.52607C22.8059 10.8929 22.8063 13.1087 21.44 14.4753L14.4751 21.4401C13.1086 22.8065 10.8927 22.806 9.52591 21.4401L2.56106 14.4753C1.19448 13.1085 1.1945 10.8929 2.56106 9.52607L9.52591 2.56122Z`,
        fill: `#FFFFFF`,
      })),
      (x = (0, Yt.jsx)(`path`, {
        d: `M9.50051 8.9997C9.2881 8.99948 9.10903 9.15887 9.0845 9.36982C8.93245 10.6881 8.18796 11.4326 6.86966 11.5847C6.6587 11.6092 6.49932 11.7883 6.49954 12.0007C6.49987 12.213 6.65963 12.3917 6.87063 12.4157C8.17022 12.5629 8.96632 13.2996 9.08352 14.6188C9.1027 14.8348 9.28375 14.9999 9.50051 14.9997C9.71719 14.9993 9.89784 14.8338 9.91653 14.6179C10.0291 13.3173 10.8171 12.5293 12.1177 12.4167C12.3336 12.398 12.4992 12.2174 12.4995 12.0007C12.4998 11.7839 12.3346 11.6029 12.1187 11.5837C10.7994 11.4665 10.0628 10.6704 9.91555 9.37079C9.89153 9.1598 9.71287 9.00004 9.50051 8.9997Z`,
        fill: `#EFC8D8`,
      })),
      (t[18] = b),
      (t[19] = x))
    : ((b = t[18]), (x = t[19]));
  let S;
  t[20] === y
    ? (S = t[21])
    : ((S = (0, Yt.jsxs)(`svg`, {
        x: `200`,
        y: `78`,
        width: `80`,
        height: `80`,
        viewBox: `1.194 1.194 21.612 21.612`,
        overflow: `visible`,
        filter: y,
        children: [b, x],
      })),
      (t[20] = y),
      (t[21] = S));
  let C;
  return (
    t[22] !== v || t[23] !== S || t[24] !== h
      ? ((C = (0, Yt.jsxs)(`svg`, {
          className: `size-full`,
          viewBox: `0 0 480 214`,
          preserveAspectRatio: `xMidYMid slice`,
          overflow: `hidden`,
          "aria-hidden": !0,
          children: [h, g, v, S],
        })),
        (t[22] = v),
        (t[23] = S),
        (t[24] = h),
        (t[25] = C))
      : (C = t[25]),
    C
  );
}
var qt, Jt, Yt, Xt, Zt, Qt, $t;
function en() {
  return (en = e(() => {
    ((qt = V()),
      (Jt = k()),
      (Yt = M()),
      (Xt = `https://cdn.oaistatic.com/assets/cancel-retention-go-bg-j8bbnivz.webp`),
      (Zt = `https://cdn.oaistatic.com/assets/cancel-retention-plus-bg-fv5ezepr.webp`),
      (Qt = `https://cdn.openai.com/chatgpt/clients/cancellation-retention/go-downgrade-purple-9c85e5b5.webp`),
      ($t = `https://cdn.openai.com/chatgpt/clients/cancellation-retention/plus-offer-blue-c4e15ada.webp`));
  }))();
}
function tn(e) {
  let t = (0, nn.c)(89),
    {
      accountId: r,
      account: i,
      kind: a,
      designVariant: o,
      busy: s,
      disabled: c,
      error: l,
      cancellationError: u,
      onAccept: d,
      onDecline: g,
      onClose: _,
      onShown: v,
    } = e,
    y = o === void 0 ? `legacy` : o,
    b = S(),
    x = (0, rn.useRef)(!1),
    { client: C } = f(),
    ee;
  t[0] !== i.entitlement.billing_currency || t[1] !== r || t[2] !== C
    ? ((ee = wt(r, i.entitlement.billing_currency, C)),
      (t[0] = i.entitlement.billing_currency),
      (t[1] = r),
      (t[2] = C),
      (t[3] = ee))
    : (ee = t[3]);
  let te = a !== `plus_offer`,
    re;
  t[4] !== ee || t[5] !== te
    ? ((re = { ...ee, enabled: te, staleTime: 0 }),
      (t[4] = ee),
      (t[5] = te),
      (t[6] = re))
    : (re = t[6]);
  let { data: w, isPending: T } = ae(re),
    E = w?.currency_config,
    ie = E?.[a === `pro_offer` ? `prolite` : `go`]?.month?.amount,
    D;
  t[7] !== ie || t[8] !== E || t[9] !== b
    ? ((D =
        ie != null && E != null
          ? b.formatNumber(ie, {
              style: `currency`,
              currency: E.symbol_code,
              maximumFractionDigits: 2,
              minimumFractionDigits: 0,
            })
          : null),
      (t[7] = ie),
      (t[8] = E),
      (t[9] = b),
      (t[10] = D))
    : (D = t[10]);
  let O = D,
    k = y === `premium_refresh` && (a === `plus_offer` || a === `go_offer`),
    A,
    j,
    M;
  bb0: switch (a) {
    case `plus_offer`: {
      let e;
      (t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(h, {
            id: `cancelSubscriptionPlusOfferModal.title`,
            defaultMessage: `Keep your Plus benefits — free for 1 month`,
            description: `Headline introducing the one-month free Plus retention offer when a subscriber starts cancellation`,
          })),
          (t[11] = e))
        : (e = t[11]),
        (A = e));
      let n;
      (t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, Q.jsx)(h, {
            id: `cancelSubscriptionPlusOfferModal.body`,
            defaultMessage: `We’d love for you to keep extended access to advanced models, increased file uploads, and more personalization — so we’re making it all free for the next 30 days`,
            description: `Explains the one-month Plus retention offer shown during subscription cancellation`,
          })),
          (t[12] = n))
        : (n = t[12]),
        (j = n));
      let r;
      (t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, Q.jsx)(h, {
            id: `cancelSubscriptionPlusOfferModal.claimOfferButtonLabel`,
            defaultMessage: `Claim offer`,
            description: `Accepts the one-month free Plus retention offer or opens its immediate payment confirmation`,
          })),
          (t[13] = r))
        : (r = t[13]),
        (M = r));
      break bb0;
    }
    case `go_trial`: {
      let e;
      (t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(h, {
            id: `cancelSubscriptionGoUpsellModal.goTrialReturnTitle`,
            defaultMessage: `Switch back to ChatGPT Go?`,
            description: `Offers a user on a Go-origin Plus trial an immediate return to Go`,
          })),
          (t[14] = e))
        : (e = t[14]),
        (A = e));
      let n;
      (t[15] === O
        ? (n = t[16])
        : ((n =
            O == null
              ? (0, Q.jsx)(h, {
                  id: `cancelSubscriptionGoUpsellModal.goTrialReturnBodyFallback`,
                  defaultMessage: `Keep expanded messages and image creation with less powerful intelligence`,
                  description: `Describes returning to Go when its localized monthly price is unavailable`,
                })
              : (0, Q.jsx)(h, {
                  id: `cancelSubscriptionGoUpsellModal.goTrialReturnBody`,
                  defaultMessage: `Keep expanded messages and image creation with less powerful intelligence for just {monthlyPrice}/month`,
                  description: `Describes returning immediately to Go; monthlyPrice is the actual localized monthly Go price`,
                  values: { monthlyPrice: O },
                })),
          (t[15] = O),
          (t[16] = n)),
        (j = n));
      let r;
      (t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, Q.jsx)(h, {
            id: `cancelSubscriptionGoUpsellModal.continueWithGoButtonLabel`,
            defaultMessage: `Continue with Go`,
            description: `Ends the Go-origin Plus trial immediately and restores the user's Go subscription`,
          })),
          (t[17] = r))
        : (r = t[17]),
        (M = r));
      break bb0;
    }
    case `go_offer`: {
      let e;
      (t[18] === O
        ? (e = t[19])
        : ((e =
            O == null
              ? (0, Q.jsx)(h, {
                  id: `cancelSubscriptionGoUpsellModal.titleFallback`,
                  defaultMessage: `Switch to ChatGPT Go?`,
                  description: `Offers a Go downgrade during cancellation when its monthly price is unavailable`,
                })
              : (0, Q.jsx)(h, {
                  id: `cancelSubscriptionGoUpsellModal.title`,
                  defaultMessage: `Switch to ChatGPT Go for only {monthlyPrice}?`,
                  description: `Offers a lower-cost Go plan during cancellation; monthlyPrice is the actual localized monthly Go price`,
                  values: { monthlyPrice: O },
                })),
          (t[18] = O),
          (t[19] = e)),
        (A = e));
      let n;
      (t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, Q.jsx)(h, {
            id: `cancelSubscriptionGoUpsellModal.body`,
            defaultMessage: `Keep expanded messages and image creation with less powerful intelligence at a lower monthly price`,
            description: `Describes the Go plan offered as an alternative to canceling Plus`,
          })),
          (t[20] = n))
        : (n = t[20]),
        (j = n));
      let r;
      (t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, Q.jsx)(h, {
            id: `cancelSubscriptionGoUpsellModal.switchToGoButtonLabel`,
            defaultMessage: `Try ChatGPT Go`,
            description: `Opens the normal subscription plan-change confirmation for a Plus-to-Go downgrade`,
          })),
          (t[21] = r))
        : (r = t[21]),
        (M = r));
      break bb0;
    }
    case `pro_offer`: {
      let e;
      (t[22] === O
        ? (e = t[23])
        : ((e =
            O == null
              ? (0, Q.jsx)(h, {
                  id: `settings.consumerBilling.cancellation.proOfferPriceUnavailable`,
                  defaultMessage: `Keep Pro at a lower price?`,
                  description: `Fallback heading for a Pro subscriber offered the lower Pro tier when its current price is unavailable`,
                })
              : (0, Q.jsx)(h, {
                  id: `cancelSubscriptionProLiteDowngradeModal.title`,
                  defaultMessage: `Keep Pro for {price}/month?`,
                  description: `Offers a Pro subscriber the lower Pro tier before cancellation; price is the actual localized monthly price`,
                  values: { price: O },
                })),
          (t[22] = O),
          (t[23] = e)),
        (A = e));
      let n;
      (t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, Q.jsx)(h, {
            id: `cancelSubscriptionProLiteDowngradeModal.description`,
            defaultMessage: `Keep all your Pro features with reduced usage limits for a lower price`,
            description: `Describes the lower Pro tier offered during cancellation`,
          })),
          (t[24] = n))
        : (n = t[24]),
        (j = n));
      let r;
      (t[25] === O
        ? (r = t[26])
        : ((r =
            O == null
              ? (0, Q.jsx)(h, {
                  id: `settings.consumerBilling.cancellation.reviewProOffer`,
                  defaultMessage: `Review plan change`,
                  description: `Opens the actual Pro downgrade preview when the interception card could not display its price`,
                })
              : (0, Q.jsx)(h, {
                  id: `cancelSubscriptionProLiteDowngradeModal.downgradeButtonLabel`,
                  defaultMessage: `Switch to {price}`,
                  description: `Opens the Pro downgrade confirmation; price is the actual localized monthly price of the lower tier`,
                  values: { price: O },
                })),
          (t[25] = O),
          (t[26] = r)),
        (M = r));
    }
  }
  if (a === `go_offer` || a === `go_trial` || k) {
    let e;
    t[27] === j
      ? (e = t[28])
      : ((e = (0, Q.jsx)(n, {
          className: `text-base leading-normal tracking-normal text-codex-description`,
          children: j,
        })),
        (t[27] = j),
        (t[28] = e));
    let r;
    t[29] === l
      ? (r = t[30])
      : ((r = l == null ? null : (0, Q.jsx)(it, { result: l })),
        (t[29] = l),
        (t[30] = r));
    let i;
    t[31] !== u || t[32] !== e || t[33] !== r
      ? ((i = (0, Q.jsxs)(Q.Fragment, { children: [e, r, u] })),
        (t[31] = u),
        (t[32] = e),
        (t[33] = r),
        (t[34] = i))
      : (i = t[34]);
    let o = a === `plus_offer` ? `plus` : `go`,
      f;
    t[35] !== y || t[36] !== o
      ? ((f = (0, Q.jsx)(Kt, { plan: o, designVariant: y })),
        (t[35] = y),
        (t[36] = o),
        (t[37] = f))
      : (f = t[37]);
    let p = s ? `primary` : void 0,
      m;
    t[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, Q.jsx)(h, {
          id: `cancelSubscriptionRetentionModal.noThanks`,
          defaultMessage: `No thanks`,
          description: `Continues cancellation without accepting the retention offer`,
        })),
        (t[38] = m))
      : (m = t[38]);
    let b;
    t[39] !== s || t[40] !== _
      ? ((b = () => {
          s || _();
        }),
        (t[39] = s),
        (t[40] = _),
        (t[41] = b))
      : (b = t[41]);
    let S;
    t[42] === v
      ? (S = t[43])
      : ((S = () => {
          x.current || ((x.current = !0), v());
        }),
        (t[42] = v),
        (t[43] = S));
    let C;
    return (
      t[44] !== M ||
      t[45] !== c ||
      t[46] !== d ||
      t[47] !== g ||
      t[48] !== f ||
      t[49] !== p ||
      t[50] !== b ||
      t[51] !== S ||
      t[52] !== i ||
      t[53] !== A
        ? ((C = (0, Q.jsx)(he, {
            asForm: !0,
            theme: `light`,
            title: A,
            hasDescription: !0,
            body: i,
            media: f,
            closeButtonTone: `dark`,
            pendingAction: p,
            primaryActionDisabled: c,
            secondaryActionDisabled: c,
            primaryActionLabel: M,
            dismissLabel: m,
            onPrimaryAction: d,
            onSecondaryAction: g,
            onDismiss: b,
            onOpenAutoFocus: S,
          })),
          (t[44] = M),
          (t[45] = c),
          (t[46] = d),
          (t[47] = g),
          (t[48] = f),
          (t[49] = p),
          (t[50] = b),
          (t[51] = S),
          (t[52] = i),
          (t[53] = A),
          (t[54] = C))
        : (C = t[54]),
      C
    );
  }
  let N;
  t[55] !== c || t[56] !== d
    ? ((N = () => {
        c || d();
      }),
      (t[55] = c),
      (t[56] = d),
      (t[57] = N))
    : (N = t[57]);
  let P;
  t[58] === j
    ? (P = t[59])
    : ((P = (0, Q.jsx)(p, {
        children: (0, Q.jsx)(`p`, { className: `text-secondary`, children: j }),
      })),
      (t[58] = j),
      (t[59] = P));
  let F;
  t[60] !== a || t[61] !== T
    ? ((F =
        a === `pro_offer` && T
          ? (0, Q.jsx)(p, { children: (0, Q.jsx)($e, {}) })
          : null),
      (t[60] = a),
      (t[61] = T),
      (t[62] = F))
    : (F = t[62]);
  let I;
  t[63] === l
    ? (I = t[64])
    : ((I =
        l == null
          ? null
          : (0, Q.jsx)(p, { children: (0, Q.jsx)(it, { result: l }) })),
      (t[63] = l),
      (t[64] = I));
  let L;
  t[65] === u
    ? (L = t[66])
    : ((L = u == null ? null : (0, Q.jsx)(p, { children: u })),
      (t[65] = u),
      (t[66] = L));
  let oe = s || c,
    se;
  t[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = (0, Q.jsx)(h, {
        id: `cancelSubscriptionRetentionModal.noThanks`,
        defaultMessage: `No thanks`,
        description: `Continues cancellation without accepting the retention offer`,
      })),
      (t[67] = se))
    : (se = t[67]);
  let R;
  t[68] !== g || t[69] !== oe
    ? ((R = (0, Q.jsx)(m, {
        color: `secondary`,
        disabled: oe,
        type: `button`,
        onClick: g,
        children: se,
      })),
      (t[68] = g),
      (t[69] = oe),
      (t[70] = R))
    : (R = t[70]);
  let z;
  t[71] !== M || t[72] !== s || t[73] !== c
    ? ((z = (0, Q.jsx)(m, {
        disabled: c,
        loading: s,
        type: `submit`,
        children: M,
      })),
      (t[71] = M),
      (t[72] = s),
      (t[73] = c),
      (t[74] = z))
    : (z = t[74]);
  let B;
  t[75] !== R || t[76] !== z
    ? ((B = (0, Q.jsx)(p, { children: (0, Q.jsxs)(ne, { children: [R, z] }) })),
      (t[75] = R),
      (t[76] = z),
      (t[77] = B))
    : (B = t[77]);
  let V;
  return (
    t[78] !== s ||
    t[79] !== _ ||
    t[80] !== v ||
    t[81] !== L ||
    t[82] !== B ||
    t[83] !== N ||
    t[84] !== P ||
    t[85] !== F ||
    t[86] !== I ||
    t[87] !== A
      ? ((V = (0, Q.jsxs)(Qe, {
          title: A,
          busy: s,
          onClose: _,
          onShown: v,
          onSubmit: N,
          children: [P, F, I, L, B],
        })),
        (t[78] = s),
        (t[79] = _),
        (t[80] = v),
        (t[81] = L),
        (t[82] = B),
        (t[83] = N),
        (t[84] = P),
        (t[85] = F),
        (t[86] = I),
        (t[87] = A),
        (t[88] = V))
      : (V = t[88]),
    V
  );
}
var nn, rn, Q;
function an() {
  return (an = e(() => {
    ((nn = V()),
      ce(),
      (rn = k()),
      _(),
      W(),
      v(),
      H(),
      w(),
      l(),
      rt(),
      en(),
      st(),
      jt(),
      (Q = M()));
  }))();
}
function on(e) {
  let t = (0, sn.c)(113),
    { account: n, accountId: r, promotion: i, onBack: a, onClose: o } = e,
    c = oe(s),
    l = S(),
    { client: u } = f(),
    d = (0, cn.useRef)(!1),
    _;
  t[0] !== r || t[1] !== i
    ? ((_ = Tt(r, i)), (t[0] = r), (t[1] = i), (t[2] = _))
    : (_ = t[2]);
  let {
      data: v,
      isPending: y,
      isFetching: x,
      isError: ee,
      refetch: te,
    } = ae(_),
    w;
  t[3] !== n.entitlement.billing_currency || t[4] !== r || t[5] !== u
    ? ((w = wt(r, n.entitlement.billing_currency, u)),
      (t[3] = n.entitlement.billing_currency),
      (t[4] = r),
      (t[5] = u),
      (t[6] = w))
    : (w = t[6]);
  let { data: T, isPending: E, isError: ie, refetch: D } = ae(w),
    O;
  t[7] !== r || t[8] !== i || t[9] !== c
    ? ((O = {
        mutationFn: async () => {
          let e = await Dt(r, i);
          return (await De(c, r), e);
        },
        retry: !1,
      }),
      (t[7] = r),
      (t[8] = i),
      (t[9] = c),
      (t[10] = O))
    : (O = t[10]);
  let { mutate: k, data: A, isPending: j, isError: M } = b(O),
    N = n.account.plan_type,
    P;
  t[11] !== N || t[12] !== T?.currency_config
    ? ((P = ye(N) ? T?.currency_config[N]?.month?.amount : void 0),
      (t[11] = N),
      (t[12] = T?.currency_config),
      (t[13] = P))
    : (P = t[13]);
  let F = P,
    I;
  t[14] !== F || t[15] !== v || t[16] !== T
    ? ((I =
        T != null &&
        F != null &&
        v != null &&
        v.currency.toUpperCase() ===
          T.currency_config.symbol_code.toUpperCase()),
      (t[14] = F),
      (t[15] = v),
      (t[16] = T),
      (t[17] = I))
    : (I = t[17]);
  let L = I,
    se = L && !y && !E && !x && !ee && !ie,
    R = M ? `unknown` : A,
    z = i.duration?.num_periods ?? 1,
    B = v?.default_payment_method,
    V,
    H,
    ce,
    le,
    U,
    ue,
    de,
    fe,
    W,
    pe;
  if (
    t[18] !== L ||
    t[19] !== l ||
    t[20] !== j ||
    t[21] !== k ||
    t[22] !== z ||
    t[23] !== o ||
    t[24] !== R ||
    t[25] !== B ||
    t[26] !== N ||
    t[27] !== F ||
    t[28] !== v ||
    t[29] !== ee ||
    t[30] !== y ||
    t[31] !== T ||
    t[32] !== ie ||
    t[33] !== E ||
    t[34] !== i.campaign_id ||
    t[35] !== i.discount ||
    t[36] !== i.summary ||
    t[37] !== se ||
    t[38] !== te ||
    t[39] !== D ||
    t[40] !== c
  ) {
    let e = B?.card_brand?.trim(),
      n;
    t[51] === B?.card_last4
      ? (n = t[52])
      : ((n = B?.card_last4?.trim()), (t[51] = B?.card_last4), (t[52] = n));
    let r = n;
    H = se && !j && R == null;
    let a;
    t[53] !== H ||
    t[54] !== l ||
    t[55] !== k ||
    t[56] !== o ||
    t[57] !== i.campaign_id ||
    t[58] !== c
      ? ((a = () => {
          H &&
            !d.current &&
            ((d.current = !0),
            X(
              c,
              `chatgpt_claim_subscription_cancellation_promotion_modal_pay_now_button_clicked`,
            ),
            k(void 0, {
              onSuccess: (e) => {
                if (e !== `success`) {
                  e !== `pending` &&
                    X(
                      c,
                      `chatgpt_claim_subscription_cancellation_promotion_error`,
                      {
                        promo_id: i.campaign_id,
                        ...(e === `card_declined`
                          ? { error_type: `card_declined` }
                          : {}),
                      },
                    );
                  return;
                }
                (X(
                  c,
                  `chatgpt_claim_subscription_cancellation_promotion_success`,
                  { promo_id: i.campaign_id },
                ),
                  c.get(re).success(
                    l.formatMessage({
                      id: `cancelPromoClaimModal.successfullyClaimedPromotion`,
                      defaultMessage: `You've successfully claimed your promotion`,
                      description: `Notification after the server confirms an immediately invoiced cancellation promotion`,
                    }),
                  ),
                  o());
              },
            }));
        }),
        (t[53] = H),
        (t[54] = l),
        (t[55] = k),
        (t[56] = o),
        (t[57] = i.campaign_id),
        (t[58] = c),
        (t[59] = a))
      : (a = t[59]);
    let s = a,
      u = ee || ie || (!y && !E && !L),
      f = i.summary;
    if (`percentage` in i.discount) {
      let e;
      (t[60] !== z || t[61] !== i.discount.percentage
        ? ((e = (0, $.jsx)(h, {
            id: `cancelPromoClaimModal.percentageDiscountInfo`,
            defaultMessage: `{discountPercentage}% off for {numPeriods, plural, one {1 month} other {{numPeriods} months}}`,
            description: `Percentage discount and duration in the retention offer invoice preview`,
            values: {
              discountPercentage: i.discount.percentage,
              numPeriods: z,
            },
          })),
          (t[60] = z),
          (t[61] = i.discount.percentage),
          (t[62] = e))
        : (e = t[62]),
        (f = e));
    } else if (`value` in i.discount) {
      let e;
      t[63] !== l ||
      t[64] !== i.discount.currency_code ||
      t[65] !== i.discount.value
        ? ((e = l.formatNumber(i.discount.value, {
            style: `currency`,
            currency: i.discount.currency_code,
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
          })),
          (t[63] = l),
          (t[64] = i.discount.currency_code),
          (t[65] = i.discount.value),
          (t[66] = e))
        : (e = t[66]);
      let n;
      (t[67] !== z || t[68] !== e
        ? ((n = (0, $.jsx)(h, {
            id: `cancelPromoClaimModal.valueDiscountInfo`,
            defaultMessage: `{valueOff} off for {numPeriods, plural, one {1 month} other {{numPeriods} months}}`,
            description: `Fixed discount and duration in the retention offer invoice preview; valueOff is localized with currency`,
            values: { valueOff: e, numPeriods: z },
          })),
          (t[67] = z),
          (t[68] = e),
          (t[69] = n))
        : (n = t[69]),
        (f = n));
    }
    ((V = Qe),
      t[70] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((de = (0, $.jsx)(h, {
            id: `cancelPromoClaimModal.title`,
            defaultMessage: `Confirm changes`,
            description: `Title for modal claiming a subscription cancellation promotion`,
          })),
          (t[70] = de))
        : (de = t[70]),
      (fe = j),
      t[71] !== o || t[72] !== c
        ? ((W = () => {
            (X(
              c,
              `chatgpt_claim_subscription_cancellation_promotion_modal_close`,
            ),
              o());
          }),
          (t[71] = o),
          (t[72] = c),
          (t[73] = W))
        : (W = t[73]),
      t[74] === c
        ? (pe = t[75])
        : ((pe = () => {
            X(
              c,
              `chatgpt_claim_subscription_cancellation_promotion_modal_shown`,
            );
          }),
          (t[74] = c),
          (t[75] = pe)),
      (ce = s),
      t[76] !== u || t[77] !== te || t[78] !== D
        ? ((le = u
            ? (0, $.jsx)(p, {
                children: (0, $.jsx)(ke, {
                  onRetry: () => {
                    (te(), D());
                  },
                }),
              })
            : null),
          (t[76] = u),
          (t[77] = te),
          (t[78] = D),
          (t[79] = le))
        : (le = t[79]),
      t[80] !== u || t[81] !== F || t[82] !== v || t[83] !== T
        ? ((U =
            !u && (v == null || T == null || F == null)
              ? (0, $.jsx)(p, { children: (0, $.jsx)($e, {}) })
              : null),
          (t[80] = u),
          (t[81] = F),
          (t[82] = v),
          (t[83] = T),
          (t[84] = U))
        : (U = t[84]),
      (ue =
        !u && v != null && T != null && F != null
          ? (0, $.jsx)($.Fragment, {
              children: (0, $.jsx)(p, {
                children: (0, $.jsxs)(C, {
                  children: [
                    (0, $.jsx)(g, {
                      label: (0, $.jsx)(h, {
                        id: `cancelPromoClaimModal.subscription.numberedTiers`,
                        defaultMessage: `ChatGPT {planType, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}} for {numPeriods, plural, one {1 month} other {{numPeriods} months}}`,
                        description: `Subscription plan and number of months covered by an immediately invoiced retention offer. planType is the stored plan identifier; Pro tier names are Pro 100, Pro 200, and Pro 500. numPeriods is the number of months. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
                        values: { planType: N, numPeriods: z },
                      }),
                      description: (0, $.jsx)(h, {
                        id: `settings.consumerBilling.cancellation.promotionBillingCycle`,
                        defaultMessage: `One-time payment, then {planCost}/month after {numPeriods, plural, one {1 month} other {{numPeriods} months}}`,
                        description: `Ongoing billing terms for an immediately invoiced retention offer; planCost includes the actual billing currency`,
                        values: {
                          planCost: l.formatNumber(F, {
                            style: `currency`,
                            currency: T.currency_config.symbol_code,
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 2,
                          }),
                          numPeriods: z,
                        },
                      }),
                      control: Te(
                        l,
                        v.positive_line_item_total_excluding_tax,
                        v.currency,
                      ),
                    }),
                    v.negative_line_item_total === 0
                      ? null
                      : (0, $.jsx)(g, {
                          label: (0, $.jsx)(h, {
                            id: `cancelPromoClaimModal.adjustment`,
                            defaultMessage: `Adjustment`,
                            description: `Prorated credit line in the retention offer invoice preview`,
                          }),
                          description: (0, $.jsx)(h, {
                            id: `cancelPromoClaimModal.proratedCreditInfo.currentSubscription`,
                            defaultMessage: `Prorated credit for the remainder of your current subscription`,
                            description: `Explains the credit for unused time on the current subscription in a retention offer invoice preview. No placeholders.`,
                          }),
                          control: Te(
                            l,
                            -Math.abs(v.negative_line_item_total),
                            v.currency,
                          ),
                        }),
                    v.discount_amount === 0
                      ? null
                      : (0, $.jsx)(g, {
                          label: (0, $.jsx)(h, {
                            id: `cancelPromoClaimModal.discount`,
                            defaultMessage: `Discount`,
                            description: `Discount line in the retention offer invoice preview`,
                          }),
                          description: f,
                          control: Te(
                            l,
                            -Math.abs(v.discount_amount),
                            v.currency,
                          ),
                        }),
                    v.amount_due.tax_amount > 0
                      ? (0, $.jsxs)($.Fragment, {
                          children: [
                            (0, $.jsx)(g, {
                              label: (0, $.jsx)(h, {
                                id: `settings.consumerBilling.cancellation.promotionSubtotal`,
                                defaultMessage: `Subtotal`,
                                description: `Actual subtotal due before tax in the retention invoice preview`,
                              }),
                              control: Te(
                                l,
                                v.amount_due.amount_excluding_tax,
                                v.currency,
                              ),
                            }),
                            (0, $.jsx)(g, {
                              label: (0, $.jsx)(h, {
                                id: `settings.consumerBilling.cancellation.promotionTax`,
                                defaultMessage: `Tax {taxPercent}%`,
                                description: `Tax rate on the retention offer; taxPercent is the rounded rate calculated from actual tax and subtotal`,
                                values: {
                                  taxPercent:
                                    v.amount_due.amount_excluding_tax > 0
                                      ? Math.round(
                                          (v.amount_due.tax_amount /
                                            v.amount_due.amount_excluding_tax) *
                                            100,
                                        )
                                      : 0,
                                },
                              }),
                              control: Te(
                                l,
                                v.amount_due.tax_amount,
                                v.currency,
                              ),
                            }),
                          ],
                        })
                      : null,
                    (0, $.jsx)(g, {
                      label: (0, $.jsx)(h, {
                        id: `settings.consumerBilling.cancellation.promotionDueToday`,
                        defaultMessage: `Total due today`,
                        description: `Actual amount due now, including any credits and tax, in a retention invoice preview`,
                      }),
                      control: Te(l, v.amount_due.amount, v.currency),
                    }),
                    B == null
                      ? null
                      : (0, $.jsx)(g, {
                          label: (0, $.jsx)(h, {
                            id: `settings.consumerBilling.cancellation.promotionPaymentMethod`,
                            defaultMessage: `Payment method`,
                            description: `Saved payment method that will be used for the retention offer`,
                          }),
                          control:
                            e && r
                              ? (0, $.jsx)(h, {
                                  id: `settings.consumerBilling.cancellation.promotionCard`,
                                  defaultMessage: `{brand} ending in {last4}`,
                                  description: `Saved card used for a retention offer; brand is the actual card brand and last4 are only the final four digits`,
                                  values: { brand: e.toUpperCase(), last4: r },
                                })
                              : e || r,
                        }),
                  ],
                }),
              }),
            })
          : null),
      (t[18] = L),
      (t[19] = l),
      (t[20] = j),
      (t[21] = k),
      (t[22] = z),
      (t[23] = o),
      (t[24] = R),
      (t[25] = B),
      (t[26] = N),
      (t[27] = F),
      (t[28] = v),
      (t[29] = ee),
      (t[30] = y),
      (t[31] = T),
      (t[32] = ie),
      (t[33] = E),
      (t[34] = i.campaign_id),
      (t[35] = i.discount),
      (t[36] = i.summary),
      (t[37] = se),
      (t[38] = te),
      (t[39] = D),
      (t[40] = c),
      (t[41] = V),
      (t[42] = H),
      (t[43] = ce),
      (t[44] = le),
      (t[45] = U),
      (t[46] = ue),
      (t[47] = de),
      (t[48] = fe),
      (t[49] = W),
      (t[50] = pe));
  } else
    ((V = t[41]),
      (H = t[42]),
      (ce = t[43]),
      (le = t[44]),
      (U = t[45]),
      (ue = t[46]),
      (de = t[47]),
      (fe = t[48]),
      (W = t[49]),
      (pe = t[50]));
  let G;
  t[85] === R
    ? (G = t[86])
    : ((G =
        R == null
          ? null
          : (0, $.jsx)(p, { children: (0, $.jsx)(it, { result: R }) })),
      (t[85] = R),
      (t[86] = G));
  let me = j || R != null,
    he;
  t[87] !== a || t[88] !== c
    ? ((he = () => {
        (X(
          c,
          `chatgpt_claim_subscription_cancellation_promotion_modal_back_button_clicked`,
        ),
          a());
      }),
      (t[87] = a),
      (t[88] = c),
      (t[89] = he))
    : (he = t[89]);
  let ge;
  t[90] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = (0, $.jsx)(h, {
        id: `cancelPromoClaimModal.cancel`,
        defaultMessage: `Cancel`,
        description: `Returns from the retention offer invoice preview without claiming the offer`,
      })),
      (t[90] = ge))
    : (ge = t[90]);
  let _e;
  t[91] !== me || t[92] !== he
    ? ((_e = (0, $.jsx)(m, {
        color: `secondary`,
        disabled: me,
        type: `button`,
        onClick: he,
        children: ge,
      })),
      (t[91] = me),
      (t[92] = he),
      (t[93] = _e))
    : (_e = t[93]);
  let ve = !H,
    be;
  t[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, $.jsx)(h, {
        id: `cancelPromoClaimModal.payNow`,
        defaultMessage: `Pay now`,
        description: `Applies the immediately invoiced retention offer after review of the actual payment amount`,
      })),
      (t[94] = be))
    : (be = t[94]);
  let K;
  t[95] !== j || t[96] !== ve
    ? ((K = (0, $.jsx)(m, {
        disabled: ve,
        loading: j,
        type: `submit`,
        children: be,
      })),
      (t[95] = j),
      (t[96] = ve),
      (t[97] = K))
    : (K = t[97]);
  let xe;
  t[98] !== _e || t[99] !== K
    ? ((xe = (0, $.jsx)(p, {
        children: (0, $.jsxs)(ne, { children: [_e, K] }),
      })),
      (t[98] = _e),
      (t[99] = K),
      (t[100] = xe))
    : (xe = t[100]);
  let Se;
  return (
    t[101] !== V ||
    t[102] !== ce ||
    t[103] !== le ||
    t[104] !== U ||
    t[105] !== ue ||
    t[106] !== G ||
    t[107] !== xe ||
    t[108] !== de ||
    t[109] !== fe ||
    t[110] !== W ||
    t[111] !== pe
      ? ((Se = (0, $.jsxs)(V, {
          title: de,
          busy: fe,
          onClose: W,
          onShown: pe,
          onSubmit: ce,
          children: [le, U, ue, G, xe],
        })),
        (t[101] = V),
        (t[102] = ce),
        (t[103] = le),
        (t[104] = U),
        (t[105] = ue),
        (t[106] = G),
        (t[107] = xe),
        (t[108] = de),
        (t[109] = fe),
        (t[110] = W),
        (t[111] = pe),
        (t[112] = Se))
      : (Se = t[112]),
    Se
  );
}
var sn, cn, $;
function ln() {
  return (ln = e(() => {
    ((sn = V()),
      T(),
      ce(),
      N(),
      (cn = k()),
      _(),
      v(),
      w(),
      ee(),
      _e(),
      d(),
      o(),
      i(),
      l(),
      we(),
      Ee(),
      Oe(),
      Vt(),
      rt(),
      st(),
      jt(),
      ($ = M()));
  }))();
}
function un(e) {
  let t = (0, fn.c)(22),
    { account: n, accountId: r, onClose: i } = e,
    o = a(),
    s;
  t[0] !== n || t[1] !== r || t[2] !== o.accountId || t[3] !== o.authMethod
    ? ((s =
        o.authMethod === `chatgpt` &&
        o.accountId === r &&
        n.account.account_id === r &&
        n.account.structure === `personal` &&
        n.entitlement.has_active_subscription === !0 &&
        Pe(n) == null),
      (t[0] = n),
      (t[1] = r),
      (t[2] = o.accountId),
      (t[3] = o.authMethod),
      (t[4] = s))
    : (s = t[4]);
  let c = s,
    l;
  t[5] !== n || t[6] !== c
    ? ((l =
        c &&
        n.entitlement.is_eligible_for_cp === !0 &&
        n.entitlement.discount?.promo_campaign_id !==
          `students-2026-four-month-free` &&
        !ut(n)),
      (t[5] = n),
      (t[6] = c),
      (t[7] = l))
    : (l = t[7]);
  let u = l,
    d;
  t[8] === r ? (d = t[9]) : ((d = Ct(r)), (t[8] = r), (t[9] = d));
  let f;
  t[10] !== u || t[11] !== d
    ? ((f = { ...d, enabled: u, staleTime: 0 }),
      (t[10] = u),
      (t[11] = d),
      (t[12] = f))
    : (f = t[12]);
  let { data: m, isPending: g } = ae(f);
  if (!c || (u && g)) {
    let e;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, mn.jsx)(h, {
          id: `cancelSubscriptionModal.title`,
          defaultMessage: `Subscription Cancellation`,
          description: `Title for the consumer subscription cancellation confirmation`,
        })),
        (t[13] = e))
      : (e = t[13]);
    let n;
    t[14] === c
      ? (n = t[15])
      : ((n = (0, mn.jsx)(p, {
          children: c
            ? (0, mn.jsx)($e, {})
            : (0, mn.jsx)(`p`, {
                role: `alert`,
                children: (0, mn.jsx)(h, {
                  id: `settings.consumerBilling.cancellation.unavailable`,
                  defaultMessage: `This subscription can no longer be canceled here. Review your subscription in Billing.`,
                  description: `Shown when the account or subscription no longer matches the web-managed consumer cancellation entry`,
                }),
              }),
        })),
        (t[14] = c),
        (t[15] = n));
    let r;
    return (
      t[16] !== i || t[17] !== n
        ? ((r = (0, mn.jsx)(Qe, { title: e, onClose: i, children: n })),
          (t[16] = i),
          (t[17] = n),
          (t[18] = r))
        : (r = t[18]),
      r
    );
  }
  let _ = u ? (m ?? null) : null,
    v;
  return (
    t[19] !== e || t[20] !== _
      ? ((v = (0, mn.jsx)(dn, { ...e, promotion: _ })),
        (t[19] = e),
        (t[20] = _),
        (t[21] = v))
      : (v = t[21]),
    v
  );
}
function dn(e) {
  let t = (0, fn.c)(111),
    { accountId: n, account: r, promotion: i, onClose: o } = e,
    c = oe(s),
    l = S(),
    u = a(),
    { client: d } = f(),
    p;
  t[0] !== r || t[1] !== d || t[2] !== i
    ? ((p = () => ({ step: ct(r, i, d), previous: [] })),
      (t[0] = r),
      (t[1] = d),
      (t[2] = i),
      (t[3] = p))
    : (p = t[3]);
  let [m, g] = (0, pn.useState)(p),
    _ = (0, pn.useRef)(!1),
    { step: v, previous: y } = m,
    x;
  t[4] !== n || t[5] !== c
    ? ((x = {
        mutationFn: async (e) => {
          let t = await Dt(n, e);
          return (await De(c, n), t);
        },
        retry: !1,
      }),
      (t[4] = n),
      (t[5] = c),
      (t[6] = x))
    : (x = t[6]);
  let { mutate: C, data: ee, isPending: te, isError: ne } = b(x),
    w;
  t[7] !== r || t[8] !== n || t[9] !== c
    ? ((w = {
        mutationFn: (e) => {
          let { returnToGo: t, storage: i } = e;
          return kt({
            accountId: n,
            account: r,
            returnToGo: t,
            storage: i,
            queryClient: c.queryClient,
          });
        },
        retry: !1,
      }),
      (t[7] = r),
      (t[8] = n),
      (t[9] = c),
      (t[10] = w))
    : (w = t[10]);
  let { mutate: T, data: E, isPending: ie, reset: D } = b(w),
    O = ne ? `unknown` : ee,
    k = te || ie,
    A = O != null,
    ae;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (e, t) => {
        let n = t === void 0 || t;
        g((t) => {
          let { step: r, previous: i } = t;
          return { step: e, previous: n ? [...i, r] : [] };
        });
      }),
      (t[11] = ae))
    : (ae = t[11]);
  let j = ae,
    M,
    N;
  t[12] !== k ||
  t[13] !== A ||
  t[14] !== o ||
  t[15] !== y ||
  t[16] !== c ||
  t[17] !== v.page
    ? ((M = () => {
        if (k || A) return;
        let e = y.at(-1);
        if (e == null) {
          N();
          return;
        }
        g({ step: e, previous: y.slice(0, -1) });
      }),
      (N = () => {
        if (!k) {
          bb41: switch (v.page) {
            case `confirm`:
              X(c, `chatgpt_cancel_subscription_modal_dismissed`);
              break bb41;
            case `plus_offer`:
              X(c, `chatgpt_cancel_subscription_plus_offer_modal_dismissed`);
              break bb41;
            case `go_offer`:
            case `go_trial`:
              X(c, `chatgpt_cancel_subscription_go_upsell_modal_dismissed`);
              break bb41;
          }
          o();
        }
      }),
      (t[12] = k),
      (t[13] = A),
      (t[14] = o),
      (t[15] = y),
      (t[16] = c),
      (t[17] = v.page),
      (t[18] = M),
      (t[19] = N))
    : ((M = t[18]), (N = t[19]));
  let P;
  t[20] !== i || t[21] !== c || t[22] !== v.page || t[23] !== v.skipPromotion
    ? ((P = () => {
        bb56: switch (v.page) {
          case `confirm`:
            (X(c, `chatgpt_cancel_subscription_modal_shown`),
              !v.skipPromotion &&
                i != null &&
                X(
                  c,
                  `chatgpt_cancel_subscription_modal_with_cancellation_promo_shown`,
                  { promo_id: i.campaign_id },
                ));
            break bb56;
          case `plus_offer`:
            X(c, `chatgpt_cancel_subscription_plus_offer_modal_shown`);
            break bb56;
          case `go_offer`:
          case `go_trial`:
            X(c, `chatgpt_cancel_subscription_go_upsell_modal_shown`);
            break bb56;
        }
      }),
      (t[20] = i),
      (t[21] = c),
      (t[22] = v.page),
      (t[23] = v.skipPromotion),
      (t[24] = P))
    : (P = t[24]);
  let F = P,
    I;
  t[25] !== k ||
  t[26] !== C ||
  t[27] !== A ||
  t[28] !== l ||
  t[29] !== o ||
  t[30] !== i ||
  t[31] !== c ||
  t[32] !== v
    ? ((I = () => {
        if (!(k || A || _.current)) {
          if (i == null) {
            j(
              {
                page: `confirm`,
                skipPromotion: !0,
                flow: `flow` in v ? v.flow : void 0,
              },
              !1,
            );
            return;
          }
          if (i.is_immediately_invoiced) {
            (v.page === `confirm` &&
              X(
                c,
                `chatgpt_cancel_subscription_modal_claim_offer_offer_button_clicked`,
              ),
              v.page === `plus_offer` && v.flow == null
                ? g({
                    step: { page: `claim`, promotion: i },
                    previous: [{ page: `confirm`, skipPromotion: !1 }],
                  })
                : j({ page: `claim`, promotion: i }));
            return;
          }
          ((_.current = !0),
            C(i, {
              onSuccess: (e) => {
                if (e !== `success`) {
                  e !== `pending` &&
                    X(
                      c,
                      `chatgpt_claim_subscription_cancellation_promotion_error`,
                      { promo_id: i.campaign_id },
                    );
                  return;
                }
                X(
                  c,
                  `chatgpt_claim_subscription_cancellation_promotion_success`,
                  { promo_id: i.campaign_id },
                );
                let t =
                  `percentage` in i.discount && i.discount.percentage === 100;
                (c.get(re).success(
                  t
                    ? l.formatMessage({
                        id: `cancelSubscriptionModal.successfullyUpdatedSubscriptionWithFreePromo`,
                        defaultMessage: `Your subscription has been updated and will auto-renew for free during your next billing cycle`,
                        description: `Success notification after a scheduled free retention promotion is applied`,
                      })
                    : l.formatMessage({
                        id: `cancelSubscriptionModal.successfullyUpdatedSubscriptionWithScheduledDiscountPromo`,
                        defaultMessage: `Your subscription has been updated and will auto-renew at the discounted rate during your next billing cycle`,
                        description: `Success notification after a scheduled discounted retention promotion is applied`,
                      }),
                ),
                  o());
              },
              onSettled: () => {
                _.current = !1;
              },
            }));
        }
      }),
      (t[25] = k),
      (t[26] = C),
      (t[27] = A),
      (t[28] = l),
      (t[29] = o),
      (t[30] = i),
      (t[31] = c),
      (t[32] = v),
      (t[33] = I))
    : (I = t[33]);
  let L = I,
    se;
  t[34] !== r ||
  t[35] !== n ||
  t[36] !== u ||
  t[37] !== k ||
  t[38] !== T ||
  t[39] !== A ||
  t[40] !== d ||
  t[41] !== l ||
  t[42] !== o ||
  t[43] !== c
    ? ((se = (e) => {
        if (k || A || _.current) return;
        let t =
          r.last_active_subscription.subscription_id ??
          r.entitlement.subscription_id;
        if (t == null) return;
        e ||
          X(c, `chatgpt_cancel_subscription_modal_confirmation_button_clicked`);
        let i;
        if (e)
          try {
            i = window.sessionStorage;
          } catch {}
        let a = performance.now();
        ((_.current = !0),
          T(
            { returnToGo: e, storage: i },
            {
              onSuccess: (i) => {
                if (i === `reload` || (e && i === `failed`)) {
                  window.location.reload();
                  return;
                }
                if (i === `state_changed`) {
                  (o(), De(c, n));
                  return;
                }
                if (i === `returned_to_go`) {
                  (c.get(re).info(
                    l.formatMessage({
                      id: `cancelSubscriptionGoUpsellModal.returnToGoSuccess`,
                      defaultMessage: `You returned to Go`,
                      description: `Notification after an authoritative account read confirms the Go-origin Plus trial ended and Go was restored`,
                    }),
                  ),
                    o());
                  return;
                }
                if (i !== `canceled` && i !== `deactivated`) {
                  i === `failed` &&
                    X(c, `chatgpt_cancel_subscription_modal_cancel_failed`);
                  return;
                }
                if (
                  (X(c, `chatgpt_cancel_subscription_modal_cancel_success`),
                  c.get(re).info(
                    i === `deactivated`
                      ? l.formatMessage({
                          id: `cancelSubscriptionModal.cancelPlusTrialSuccess`,
                          defaultMessage: `Your Plus trial has ended. You are now on Free.`,
                          description: `Notification after an authoritative account read confirms immediate deactivation of a Go-origin Plus trial`,
                        })
                      : l.formatMessage({
                          id: `settings.consumerBilling.cancellation.succeeded`,
                          defaultMessage: `Your subscription has been canceled`,
                          description: `Notification after the backend confirms cancellation of a consumer subscription`,
                        }),
                  ),
                  De(c, n),
                  d.checkGate(`3376055906`))
                ) {
                  let e = new URL(
                    `https://openai.qualtrics.com/jfe/form/SV_eW3mdeRdMrpnPLw`,
                  );
                  (e.searchParams.set(`subscription_id`, t),
                    r.account.plan_type != null &&
                      e.searchParams.set(`plan_type`, r.account.plan_type),
                    u.userId != null &&
                      e.searchParams.set(`oai_user`, u.userId),
                    ve({
                      href: e.toString(),
                      disposition: `new-tab`,
                      initiator: `open_in_browser_bridge`,
                      openTarget: `external-browser`,
                    }),
                    X(c, `chatgpt_subscription_cancellation_survey_shown`, {
                      cancel_to_window_open_ms: Math.round(
                        performance.now() - a,
                      ),
                    }));
                }
                o();
              },
              onSettled: () => {
                _.current = !1;
              },
            },
          ));
      }),
      (t[34] = r),
      (t[35] = n),
      (t[36] = u),
      (t[37] = k),
      (t[38] = T),
      (t[39] = A),
      (t[40] = d),
      (t[41] = l),
      (t[42] = o),
      (t[43] = c),
      (t[44] = se))
    : (se = t[44]);
  let R = se,
    B;
  t[45] === E
    ? (B = t[46])
    : ((B =
        E != null && ![`canceled`, `deactivated`, `returned_to_go`].includes(E)
          ? (0, mn.jsx)(`p`, {
              role: `alert`,
              children: (0, mn.jsx)(h, {
                id: `settings.consumerBilling.cancellation.requestFailed`,
                defaultMessage: `{kind, select, return_pending {Your earlier request may still be processing. Reload Billing to check your subscription before trying again.} storage_unavailable {We couldn't safely record your request in this browser. Enable browser storage before returning to Go.} return_ready {Your subscription is unchanged. You can try returning to Go again.} other {We couldn't cancel your subscription. Please try again.}}`,
                description: `Failure or reconciliation status in cancellation. A pending Go-trial request must not be resent; unavailable browser storage prevents sending it.`,
                values: { kind: E },
              }),
            })
          : null),
      (t[45] = E),
      (t[46] = B));
  let V = B,
    H =
      v.page === `confirm` &&
      v.flow?.offer != null &&
      v.flow.variant === `refresh_with_personalized_loss`
        ? `by_the_numbers`
        : `standard`,
    ce =
      (v.page === `plus_offer` || v.page === `go_offer`) &&
      v.flow != null &&
      v.flow.variant !== `control`
        ? `premium_refresh`
        : `legacy`;
  switch (v.page) {
    case `retention_loss`: {
      let e;
      t[47] === v.flow
        ? (e = t[48])
        : ((e = () => {
            v.flow.offer != null && j({ page: v.flow.offer, flow: v.flow }, !1);
          }),
          (t[47] = v.flow),
          (t[48] = e));
      let n;
      return (
        t[49] !== r || t[50] !== o || t[51] !== F || t[52] !== e
          ? ((n = (0, mn.jsx)(
              Ht,
              { account: r, onShown: F, onClose: o, onBack: o, onContinue: e },
              `retention_loss`,
            )),
            (t[49] = r),
            (t[50] = o),
            (t[51] = F),
            (t[52] = e),
            (t[53] = n))
          : (n = t[53]),
        n
      );
    }
    case `confirm`: {
      let e = v.skipPromotion ? null : i,
        a =
          A ||
          (r.last_active_subscription.subscription_id == null &&
            r.entitlement.subscription_id == null),
        o;
      t[54] === R ? (o = t[55]) : ((o = () => R(!1)), (t[54] = R), (t[55] = o));
      let s;
      return (
        t[56] !== L ||
        t[57] !== r ||
        t[58] !== n ||
        t[59] !== M ||
        t[60] !== k ||
        t[61] !== V ||
        t[62] !== O ||
        t[63] !== H ||
        t[64] !== N ||
        t[65] !== F ||
        t[66] !== a ||
        t[67] !== o ||
        t[68] !== e
          ? ((s = (0, mn.jsx)(
              Mt,
              {
                account: r,
                accountId: n,
                promotion: e,
                confirmationPresentation: H,
                busy: k,
                disabled: a,
                claimError: O,
                cancellationError: V,
                onCancel: o,
                onClaim: L,
                onBack: M,
                onClose: N,
                onShown: F,
              },
              `confirm`,
            )),
            (t[56] = L),
            (t[57] = r),
            (t[58] = n),
            (t[59] = M),
            (t[60] = k),
            (t[61] = V),
            (t[62] = O),
            (t[63] = H),
            (t[64] = N),
            (t[65] = F),
            (t[66] = a),
            (t[67] = o),
            (t[68] = e),
            (t[69] = s))
          : (s = t[69]),
        s
      );
    }
    case `claim`: {
      let e;
      return (
        t[70] !== r ||
        t[71] !== n ||
        t[72] !== M ||
        t[73] !== o ||
        t[74] !== v.promotion
          ? ((e = (0, mn.jsx)(
              on,
              {
                account: r,
                accountId: n,
                promotion: v.promotion,
                onBack: M,
                onClose: o,
              },
              v.promotion.campaign_id,
            )),
            (t[70] = r),
            (t[71] = n),
            (t[72] = M),
            (t[73] = o),
            (t[74] = v.promotion),
            (t[75] = e))
          : (e = t[75]),
        e
      );
    }
    case `go_change`: {
      let e;
      return (
        t[76] !== r || t[77] !== n || t[78] !== M || t[79] !== o
          ? ((e = (0, mn.jsx)(Le, {
              account: r,
              accountId: n,
              targetPlan: z.GO,
              onBack: M,
              onClose: o,
            })),
            (t[76] = r),
            (t[77] = n),
            (t[78] = M),
            (t[79] = o),
            (t[80] = e))
          : (e = t[80]),
        e
      );
    }
    case `pro_change`: {
      let e;
      return (
        t[81] !== r || t[82] !== n || t[83] !== M || t[84] !== o
          ? ((e = (0, mn.jsx)(Le, {
              account: r,
              accountId: n,
              targetPlan: z.PROLITE,
              onBack: M,
              onClose: o,
            })),
            (t[81] = r),
            (t[82] = n),
            (t[83] = M),
            (t[84] = o),
            (t[85] = e))
          : (e = t[85]),
        e
      );
    }
    case `go_offer`:
    case `go_trial`:
    case `plus_offer`:
    case `pro_offer`: {
      let e;
      t[86] !== r ||
      t[87] !== d ||
      t[88] !== i ||
      t[89] !== v.flow ||
      t[90] !== v.page
        ? ((e = () => {
            if (v.page === `pro_offer`) j(lt(r, i, d), !1);
            else {
              let e =
                v.page === `plus_offer` || v.page === `go_offer`
                  ? v.flow
                  : void 0;
              j(
                { page: `confirm`, skipPromotion: !0, flow: e },
                v.page === `go_trial` ||
                  e?.variant === `refresh_with_loss` ||
                  e?.variant === `refresh_with_personalized_loss`,
              );
            }
          }),
          (t[86] = r),
          (t[87] = d),
          (t[88] = i),
          (t[89] = v.flow),
          (t[90] = v.page),
          (t[91] = e))
        : (e = t[91]);
      let a;
      t[92] !== L ||
      t[93] !== E ||
      t[94] !== D ||
      t[95] !== v.page ||
      t[96] !== R
        ? ((a = () => {
            bb260: switch (v.page) {
              case `plus_offer`:
                L();
                break bb260;
              case `go_trial`:
                (E === `return_ready` && D(), R(!0));
                break bb260;
              case `pro_offer`:
                j({ page: `pro_change` });
                break bb260;
              case `go_offer`:
                j({ page: `go_change` });
            }
          }),
          (t[92] = L),
          (t[93] = E),
          (t[94] = D),
          (t[95] = v.page),
          (t[96] = R),
          (t[97] = a))
        : (a = t[97]);
      let o;
      return (
        t[98] !== r ||
        t[99] !== n ||
        t[100] !== k ||
        t[101] !== V ||
        t[102] !== O ||
        t[103] !== A ||
        t[104] !== N ||
        t[105] !== ce ||
        t[106] !== F ||
        t[107] !== v.page ||
        t[108] !== a ||
        t[109] !== e
          ? ((o = (0, mn.jsx)(
              tn,
              {
                account: r,
                accountId: n,
                kind: v.page,
                designVariant: ce,
                busy: k,
                disabled: A,
                error: O,
                cancellationError: V,
                onShown: F,
                onClose: N,
                onDecline: e,
                onAccept: a,
              },
              v.page,
            )),
            (t[98] = r),
            (t[99] = n),
            (t[100] = k),
            (t[101] = V),
            (t[102] = O),
            (t[103] = A),
            (t[104] = N),
            (t[105] = ce),
            (t[106] = F),
            (t[107] = v.page),
            (t[108] = a),
            (t[109] = e),
            (t[110] = o))
          : (o = t[110]),
        o
      );
    }
  }
}
var fn, pn, mn;
function hn() {
  return (hn = e(() => {
    ((fn = V()),
      T(),
      ce(),
      N(),
      (pn = k()),
      _(),
      y(),
      w(),
      ge(),
      ee(),
      d(),
      l(),
      F(),
      Fe(),
      Ie(),
      Ee(),
      Bt(),
      Vt(),
      rt(),
      Gt(),
      an(),
      ln(),
      jt(),
      St(),
      (mn = M()));
  }))();
}
hn();
export { un as CancellationDialog };
//# sourceMappingURL=dialog-4e2422abd10d.js.map
