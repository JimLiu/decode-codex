import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  BT as n,
  Bvt as r,
  Din as i,
  FG as a,
  G8 as o,
  GJt as s,
  GMt as c,
  Gvt as l,
  HMt as u,
  JT as d,
  KJt as f,
  KMt as p,
  KT as m,
  LG as h,
  ME as g,
  Nb as _,
  Nin as v,
  Oin as y,
  PE as b,
  PG as x,
  Pb as S,
  Q5 as C,
  QRt as w,
  Qpt as T,
  R5t as ee,
  Rin as E,
  WMt as D,
  Y5t as O,
  YT as k,
  _7t as A,
  bE as j,
  cdn as M,
  cfn as N,
  d7t as P,
  dC as te,
  eln as F,
  f7t as I,
  i7t as ne,
  jjt as L,
  kjt as R,
  ldn as z,
  m7t as B,
  nzt as V,
  o5 as H,
  oC as U,
  pC as W,
  qT as re,
  rMt as ie,
  s6 as ae,
  sfn as G,
  vtt as oe,
  xE as se,
  zT as ce,
} from "./app-shared-122c56612a72.js";
import {
  B0t as le,
  BPt as ue,
  GPt as de,
  JUt as fe,
  Uln as pe,
  V0t as me,
  VPt as he,
  Vln as ge,
  YAn as _e,
  YUt as ve,
  ZAn as ye,
  _Wt as be,
  bX as xe,
  cWt as Se,
  f3 as Ce,
  fF as we,
  gWt as Te,
  iO as Ee,
  lWt as De,
  oWt as Oe,
  obt as ke,
  p3 as Ae,
  q0t as je,
  rO as Me,
  sbt as Ne,
  uF as Pe,
  yX as Fe,
  zPt as Ie,
} from "./app-initial-69cd8dbddec5.js";
import { t as Le } from "./assert-never-a6e685100dc6.js";
import { i as Re, t as ze } from "./queries-b1b92c41449e.js";
import { n as Be, t as Ve } from "./format-amount-47b203c896a5.js";
import { n as He, r as Ue } from "./queries-89fe9d2a29ee.js";
import { n as We, t as Ge } from "./query-error-5f98ec41192d.js";
import {
  a as Ke,
  i as qe,
  n as Je,
  o as Ye,
  r as Xe,
} from "./eligibility-caa4fa3143fc.js";
import { n as Ze, t as Qe } from "./chatgpt-wordmark-e2c4ee5c64de.js";
import {
  n as $e,
  t as et,
} from "./browser-account-switcher-menu-item-586428a09467.js";
function tt(e, t, n) {
  let r = `redemption_result`;
  n.outcome === `shown`
    ? (r = `redemption_page`)
    : n.outcome === `submitted` && (r = `redemption_submit`);
  try {
    ke.count(`payments`, `wallet.funnel`, {
      step: r,
      outcome: n.outcome === `redeemed` ? `succeeded` : n.outcome,
      web_frontend: `codex_webview`,
      codex_window_type: `electron`,
    });
  } catch {}
  try {
    e.get(V).logProductEvent(Ie, {
      ...nt[n.outcome],
      accountId: t,
      ...(n.outcome === `redeemed`
        ? { walletMinorUnitCount: ie(n.amount), currency: n.currency }
        : {}),
    });
  } catch {}
}
var nt;
function rt() {
  return (rt = e(() => {
    (T(),
      de(),
      Ne(),
      w(),
      (nt = {
        shown: {
          step: he.CHATGPT_WEB_WALLET_FUNNEL_STEP_REDEMPTION_PAGE,
          outcome: ue.CHATGPT_WEB_WALLET_FUNNEL_OUTCOME_SHOWN,
        },
        submitted: {
          step: he.CHATGPT_WEB_WALLET_FUNNEL_STEP_REDEMPTION_SUBMIT,
          outcome: ue.CHATGPT_WEB_WALLET_FUNNEL_OUTCOME_SUBMITTED,
        },
        redeemed: {
          step: he.CHATGPT_WEB_WALLET_FUNNEL_STEP_REDEMPTION_RESULT,
          outcome: ue.CHATGPT_WEB_WALLET_FUNNEL_OUTCOME_SUCCEEDED,
        },
        already_redeemed: {
          step: he.CHATGPT_WEB_WALLET_FUNNEL_STEP_REDEMPTION_RESULT,
          outcome: ue.CHATGPT_WEB_WALLET_FUNNEL_OUTCOME_ALREADY_REDEEMED,
        },
        failed: {
          step: he.CHATGPT_WEB_WALLET_FUNNEL_STEP_REDEMPTION_RESULT,
          outcome: ue.CHATGPT_WEB_WALLET_FUNNEL_OUTCOME_FAILED,
        },
      }));
  }))();
}
async function it(e, t) {
  let n = await Pe(`chatgpt_gift_card_redemption`);
  return (
    t.throwIfAborted(),
    r.safePost(`/gift-cards/redeem`, {
      requestBody: e,
      additionalHeaders: n,
      signal: t,
      isExpectedError: (e) =>
        e.status >= 400 && e.status < 500 && Ye(e.errorCode),
    })
  );
}
function at(e) {
  return qe(e instanceof R && Ye(e.errorCode) ? e.errorCode : void 0);
}
function ot(e, t) {
  z.info(`Gift card redemption`, {
    safe: { outcome: t },
    sensitive: { accountId: e },
  });
}
function st() {
  return (st = e(() => {
    (Ke(), we(), l(), M(), L());
  }))();
}
var K;
function ct() {
  return (ct = e(() => {
    (y(),
      (K = i({
        continueToChatgptLink: {
          id: `chatgpt.gifts.cards.redemption.success.continue_to_chatgpt.link.label`,
          defaultMessage: `Continue to ChatGPT →`,
          description: `Secondary link below the plan-upgrade button on the gift-card redemption success screen for recipients who are not on the highest Pro 20x plan. Opens the ChatGPT home page. The trailing right-arrow is intentional.`,
        },
        homeLinkLabel: {
          id: `chatgpt.gifts.cards.redemption.header.home_link.label`,
          defaultMessage: `ChatGPT home`,
          description: `Accessible label for the ChatGPT wordmark link in the gift-card redemption page header. Activating the link returns the recipient to the ChatGPT home screen. Keep this concise.`,
        },
        flowAccessibleTitle: {
          id: `chatgpt.gifts.cards.redemption.flow.accessible_title`,
          defaultMessage: `Redeem a gift card`,
          description: `Accessible title for the full-screen ChatGPT gift-card redemption page. An authenticated gift-card recipient enters a PIN to redeem the card into the active account. This title is read by assistive technology and is not the main visible heading.`,
        },
        heading: {
          id: `chatgpt.gifts.cards.redemption.form.heading`,
          defaultMessage: `Redeem your gift`,
          description: `Main heading on the full-screen ChatGPT gift-card redemption page. It welcomes an authenticated gift-card recipient before they enter the card PIN. Keep this one-line heading concise and celebratory.`,
        },
        supportingCopy: {
          id: `chatgpt.gifts.cards.redemption.form.supporting_copy`,
          defaultMessage: `Enter the PIN on the gift card to redeem`,
          description: `Short supporting sentence below the main heading on the full-screen ChatGPT gift-card redemption page. It instructs an authenticated recipient to enter the 16-character alphanumeric PIN, using letters A-Z and digits 0-9, printed on their gift card. Displayed on one line when space allows.`,
        },
        regionUnavailableHeading: {
          id: `chatgpt.gifts.cards.redemption.unavailable.heading.location_unavailable`,
          defaultMessage: `Gift card redemption isn’t available in your location`,
          description: `Main heading on the full-screen ChatGPT gift-card redemption unavailable screen when an authenticated recipient is outside the countries eligible for gift-card redemption or their location cannot be determined. Explain that gift-card redemption is unavailable from the recipient's current location without suggesting a problem with their account. This centered heading wraps across two lines at the intended desktop width. Contains no placeholders.`,
        },
        regionUnavailableBody: {
          id: `chatgpt.gifts.cards.redemption.unavailable.body.us_only`,
          defaultMessage: `Gift cards can currently be redeemed only while you’re in the United States. We’re working to make redemption available in more countries.`,
          description: `Supporting paragraph on the full-screen ChatGPT gift-card redemption unavailable screen when an authenticated recipient is outside the United States or their location cannot be determined during the US-only gift-card launch. Explain that gift cards can currently be redeemed only while the recipient is physically in the United States and reassure them that more countries are planned. This centered paragraph may wrap across three lines. Contains no placeholders.`,
        },
        regionUnavailableRegionalBody: {
          id: `chatgpt.gifts.cards.redemption.unavailable.body.eligible_countries`,
          defaultMessage: `Gift cards can currently be redeemed only while you’re in an eligible country. We’re working to make redemption available in more countries.`,
          description: `Supporting paragraph on the full-screen ChatGPT gift-card redemption unavailable screen when an authenticated recipient is outside the configured eligible countries or their location cannot be determined. Explain that gift cards can be redeemed only while the recipient is physically in a supported country and that more countries are planned, without implying that the United States is the only supported country. This centered paragraph may wrap across multiple lines. Contains no placeholders.`,
        },
        workspaceOwnerUnavailableHeading: {
          id: `chatgpt.gifts.cards.redemption.unavailable.heading.workspace_owner_only`,
          defaultMessage: `Gift card redemption is only available to workspace owners`,
          description: `Main heading on the full-screen ChatGPT gift-card redemption unavailable screen when an authenticated workspace administrator or member opens the redemption page for a workspace they do not own. Explain that only workspace owners can redeem gift cards for the workspace. This centered heading wraps across multiple lines at the intended desktop width. Contains no placeholders.`,
        },
        workspaceOwnerUnavailableBody: {
          id: `chatgpt.gifts.cards.redemption.unavailable.body.workspace_owner_only`,
          defaultMessage: `Choose a different account, or ask an owner to redeem a gift card for this workspace`,
          description: `Supporting paragraph on the full-screen ChatGPT gift-card redemption unavailable screen when an authenticated workspace administrator or member attempts to redeem a gift card for a workspace they do not own. Explain that they can switch to another account or ask a workspace owner to redeem the gift card for this workspace. This centered paragraph may wrap across two lines. Contains no placeholders.`,
        },
        pinLabel: {
          id: `chatgpt.gifts.cards.redemption.form.pin.label`,
          defaultMessage: `PIN`,
          description: `Visible label for the alphanumeric gift-card PIN input on the full-screen ChatGPT gift-card redemption page. PIN means the 16-character code, using letters A-Z and digits 0-9, printed on the gift card. Keep this form label very short.`,
        },
        cardNumberLabel: {
          id: `chatgpt.gifts.cards.redemption.form.card_number.label`,
          defaultMessage: `Card number`,
          description: `Visible label for the 20-digit numeric gift-card number input on the full-screen ChatGPT gift-card redemption page. An authenticated gift-card recipient enters the number printed on the gift card when card-number verification is required in addition to the PIN. Keep this form label concise.`,
        },
        redeemButton: {
          id: `chatgpt.gifts.cards.redemption.form.redeem.button.label`,
          defaultMessage: `Redeem`,
          description: `Primary button label on the full-screen ChatGPT gift-card redemption page. Activating it submits a complete 16-character alphanumeric PIN, using letters A-Z and digits 0-9, for the recipient's active account. Keep this large pill-button label concise.`,
        },
        terms: {
          id: `chatgpt.gifts.cards.redemption.form.gift_card_terms`,
          defaultMessage: `By clicking Redeem, you agree to the Gift Card & Promotional Code <terms>Terms and Conditions</terms>, as applicable`,
          description: `Legal copy below the Redeem button on the full-screen ChatGPT gift-card redemption page. The <terms> tag links the words 'Terms and Conditions' to the OpenAI Gift Card and Promotional Code legal terms. Keep this compact and suitable for centered lines.`,
        },
        successEyebrow: {
          id: `chatgpt.gifts.cards.redemption.success.eyebrow`,
          defaultMessage: `Gift card redeemed`,
          description: `Short celebratory status label above the redeemed amount on the full-screen ChatGPT gift-card redemption success page after a recipient successfully adds a gift card to their Wallet balance.`,
        },
        successHeading: {
          id: `chatgpt.gifts.cards.redemption.success.wallet_balance.heading`,
          defaultMessage: `{amount} added to your ChatGPT Wallet balance`,
          description: `Main success heading on the full-screen ChatGPT gift-card redemption page after a gift card is added to the active account Wallet. {amount} is the newly redeemed gift-card value formatted as localized currency, not the total Wallet balance.`,
        },
        upgradePlanButton: {
          id: `chatgpt.gifts.cards.redemption.success.upgrade_plan.button.label`,
          defaultMessage: `Upgrade your plan`,
          description: `Primary button label on the gift-card redemption success screen for a recipient who can upgrade their ChatGPT subscription. Opens personal plan pricing or workspace subscription management. Keep this pill-button label concise.`,
        },
        continueToChatgptButton: {
          id: `chatgpt.gifts.cards.redemption.success.continue_to_chatgpt.button.label`,
          defaultMessage: `Continue to ChatGPT`,
          description: `Primary button label on the gift-card redemption success screen for recipients already subscribed to the highest ChatGPT Pro 20x plan. Opens the ChatGPT home page; keep this pill-button label concise.`,
        },
        serialNumberRequiredError: {
          id: `chatgpt.gifts.cards.redemption.error.serial_number_required`,
          defaultMessage: `Enter the card number to redeem this gift card`,
          description: `Error toast on the gift-card redemption form when the server requires the 20-digit card number in addition to the PIN. The authenticated recipient's PIN remains populated, and the card-number input becomes visible. Ask them to enter the printed card number and submit again. Contains no placeholders.`,
        },
        alreadyRedeemedErrorToast: {
          id: `chatgpt.gifts.cards.redemption.error.already_redeemed.toast`,
          defaultMessage: `This gift card was already redeemed`,
          description: `Error on the gift-card redemption form, shown as a danger toast in the full-screen redemption page, when the backend confirms that this card was previously funded for the same active account. The PIN stays populated and editable. Do not add a date because the backend does not provide one.`,
        },
        currencyIneligibleErrorToast: {
          id: `chatgpt.gifts.cards.redemption.error.currency_ineligible.toast`,
          defaultMessage: `This gift card is not eligible for your account’s currency`,
          description: `Error on the gift-card redemption form, shown as a danger toast in the full-screen redemption page, when the backend rejects either an unsupported gift-card currency or a mismatch between the gift-card currency and the active account's billing currency. Tell the authenticated gift-card recipient that the gift card cannot be redeemed for the account's currency without implying that either the card or the account is necessarily at fault. The PIN stays populated and editable. Keep this error message concise and omit terminal punctuation. Contains no placeholders.`,
        },
        dailyLimitErrorToast: {
          id: `chatgpt.gifts.cards.redemption.error.daily_limit_would_exceed.toast`,
          defaultMessage: `This gift card would exceed your daily redemption limit`,
          description: `Error on the gift-card redemption form, shown as a danger toast in the full-screen redemption page, when adding the submitted gift card would exceed the active account's configured calendar-day redemption limit. The authenticated gift-card recipient can try a different card later; the PIN stays populated and editable. Keep the limit amount and compliance rationale intentionally unspecified, and omit terminal punctuation.`,
        },
        attemptLimitErrorToast: {
          id: `chatgpt.gifts.cards.redemption.error.attempt_limit_exceeded.toast`,
          defaultMessage: `Too many redemption attempts. Try again later.`,
          description: `Error on the gift-card redemption form, shown as a danger toast in the full-screen redemption page, when the authenticated recipient has exceeded the rolling 24-hour redemption-attempt limit. The PIN stays populated and editable so they can try again later. Keep the retry guidance concise.`,
        },
        temporarilyUnavailableErrorToast: {
          id: `chatgpt.gifts.cards.redemption.error.temporarily_unavailable.toast`,
          defaultMessage: `Gift card redemption is temporarily unavailable. Try again later.`,
          description: `Error on the gift-card redemption form, shown as a danger toast in the full-screen redemption page, when the backend reports temporary service unavailability. Tell the authenticated gift-card recipient to retry later without implying that their PIN is invalid or promising that no redemption occurred. The PIN and card number stay populated for retry. Keep the error message concise. Contains no placeholders.`,
        },
        invalidOrUnavailableErrorToast: {
          id: `chatgpt.gifts.cards.redemption.error.invalid_or_unavailable.toast`,
          defaultMessage: `This gift card is invalid or unavailable`,
          description: `Generic error on the gift-card redemption form, shown as a danger toast in the full-screen redemption page, for any failed redemption other than a same-account already-redeemed result. The PIN stays populated and editable. Keep the reason intentionally opaque for fraud mitigation and omit terminal punctuation.`,
        },
      })));
  }))();
}
var lt, ut, dt, ft, pt, mt, ht, q;
function gt() {
  return (gt = e(() => {
    ((lt = `_input_fxnyv_2`),
      (ut = `_dot0_fxnyv_7`),
      (dt = `_dot1_fxnyv_10`),
      (ft = `_dot2_fxnyv_13`),
      (pt = `_dot3_fxnyv_16`),
      (mt = `_dot4_fxnyv_19`),
      (ht = `_dot5_fxnyv_22`),
      (q = {
        input: lt,
        dot0: ut,
        dot1: dt,
        dot2: ft,
        dot3: pt,
        dot4: mt,
        dot5: ht,
      }));
  }))();
}
function _t(e) {
  let t = (0, yt.c)(11),
    { pin: n, length: r, variant: i, scrollLeft: a } = e,
    o = `pointer-events-none absolute inset-y-0 start-0 z-20 flex items-center text-lg leading-[26px] font-[590] text-default lining-nums tabular-nums ${i === `pin` ? `font-mono` : ``}`,
    s = `translateX(${-a}px)`,
    c;
  t[0] === s ? (c = t[1]) : ((c = { transform: s }), (t[0] = s), (t[1] = c));
  let l;
  if (t[2] !== r || t[3] !== n) {
    let e;
    (t[5] === n
      ? (e = t[6])
      : ((e = (e, t) => {
          let r = t > 0 && t % 4 == 0 ? `ms-2` : ``;
          return (0, J.jsx)(
            `span`,
            {
              className: `flex h-[26px] w-3 shrink-0 items-center justify-center ${r}`,
              children:
                t < n.length
                  ? n[t]
                  : (0, J.jsx)(`span`, {
                      className: `size-2 rounded-full ${Tt[t % Tt.length]}`,
                    }),
            },
            t,
          );
        }),
        (t[5] = n),
        (t[6] = e)),
      (l = Array.from({ length: r }, e)),
      (t[2] = r),
      (t[3] = n),
      (t[4] = l));
  } else l = t[4];
  let u;
  return (
    t[7] !== o || t[8] !== c || t[9] !== l
      ? ((u = (0, J.jsx)(`span`, {
          "aria-hidden": `true`,
          className: o,
          style: c,
          children: l,
        })),
        (t[7] = o),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
function vt(e) {
  let t = (0, yt.c)(47),
    {
      disabled: n,
      errorDescriptionId: r,
      hasError: i,
      pin: a,
      onPinChange: o,
      variant: s,
    } = e,
    c = s === void 0 ? `pin` : s,
    l = (0, bt.useRef)(null),
    [u, d] = (0, bt.useState)(0),
    f = (0, bt.useRef)(null),
    p = (0, bt.useRef)(null),
    m;
  t[0] === a ? (m = t[1]) : ((m = Et(a)), (t[0] = a), (t[1] = m));
  let h = m,
    g = c === `cardNumber`,
    _ = g ? `gift-card-redemption-card-number` : `gift-card-redemption-pin`,
    y;
  t[2] !== o || t[3] !== c
    ? ((y = (e) => {
        let t = Dt(e.target.value, c),
          n = e.target.selectionStart ?? e.target.value.length,
          r = e.target.selectionEnd ?? n;
        ((f.current = {
          start: Math.min(Ot(e.target.value.slice(0, n), c), t.length),
          end: Math.min(Ot(e.target.value.slice(0, r), c), t.length),
        }),
          o(t));
      }),
      (t[2] = o),
      (t[3] = c),
      (t[4] = y))
    : (y = t[4]);
  let b = y,
    x;
  t[5] !== h || t[6] !== o || t[7] !== a || t[8] !== c
    ? ((x = (e) => {
        if (
          (e.key !== `Backspace` && e.key !== `Delete`) ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey
        )
          return;
        let t = e.currentTarget.selectionStart,
          n = e.currentTarget.selectionEnd;
        if (t == null || n == null || t !== n) return;
        let r = Ot(h.slice(0, t), c),
          i = e.key === `Backspace` ? r - 1 : r;
        i < 0 ||
          i >= a.length ||
          (e.preventDefault(),
          (f.current = { start: i, end: i }),
          o(`${a.slice(0, i)}${a.slice(i + 1)}`));
      }),
      (t[5] = h),
      (t[6] = o),
      (t[7] = a),
      (t[8] = c),
      (t[9] = x))
    : (x = t[9]);
  let S = x,
    C;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (e) => {
        let t = l.current,
          n = p.current;
        if (t == null || n == null) return;
        let r = kt(t, e);
        t.setSelectionRange(
          Math.min(n.anchor, r),
          Math.max(n.anchor, r),
          r < n.anchor ? `backward` : `forward`,
        );
      }),
      (t[10] = C))
    : (C = t[10]);
  let w = C,
    T;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (e) => {
        let t = l.current;
        if (
          (e.pointerType === `mouse` && e.button !== 0) ||
          t == null ||
          e.target === t
        )
          return;
        (e.preventDefault(), t.focus({ preventScroll: !0 }));
        let { left: n, right: r } = t.getBoundingClientRect(),
          i;
        if (e.clientX <= n) i = 0;
        else if (e.clientX >= r) i = t.value.length;
        else return;
        (t.setSelectionRange(i, i),
          (p.current = { anchor: i, pointerId: e.pointerId }));
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          p.current = null;
        }
      }),
      (t[11] = T))
    : (T = t[11]);
  let ee = T,
    E;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (e) => {
        e.pointerId !== p.current?.pointerId ||
          (e.pointerType === `mouse` && !(e.buttons & 1)) ||
          w(e.clientX);
      }),
      (t[12] = E))
    : (E = t[12]);
  let D = E,
    O;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (e) => {
        e.pointerId === p.current?.pointerId &&
          ((p.current = null),
          e.currentTarget.hasPointerCapture(e.pointerId) &&
            e.currentTarget.releasePointerCapture(e.pointerId));
      }),
      (t[13] = O))
    : (O = t[13]);
  let k = O,
    A;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (e) => {
        e.pointerId === p.current?.pointerId && (w(e.clientX), k(e));
      }),
      (t[14] = A))
    : (A = t[14]);
  let j = A,
    M;
  t[15] === a.length
    ? (M = t[16])
    : ((M = () => {
        let e = f.current,
          t = l.current;
        if (e == null || t == null) return;
        let n = At(e.end, a.length);
        t.setSelectionRange(At(e.start, a.length), n);
        let r = e.end * wt + (n - e.end) * 4;
        ((t.scrollLeft = Math.max(
          0,
          Math.min(t.scrollLeft, r),
          r + 1.5 - t.clientWidth,
        )),
          (f.current = null));
      }),
      (t[15] = a.length),
      (t[16] = M));
  let N;
  (t[17] !== h || t[18] !== a.length
    ? ((N = [h, a.length]), (t[17] = h), (t[18] = a.length), (t[19] = N))
    : (N = t[19]),
    (0, bt.useLayoutEffect)(M, N));
  let P = `${_}-composer`,
    te = g ? K.cardNumberLabel : K.pinLabel,
    F;
  t[20] === te
    ? (F = t[21])
    : ((F = (0, J.jsx)(`span`, {
        className: `text-base leading-[26px] tracking-[-0.32px] text-secondary`,
        children: (0, J.jsx)(v, { ...te }),
      })),
      (t[20] = te),
      (t[21] = F));
  let I = i ? !0 : void 0,
    ne = g ? `off` : `characters`,
    L = g ? `numeric` : void 0,
    R = g ? `serial_number` : `pin`,
    z;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (e) => d(e.currentTarget.scrollLeft)), (t[22] = z))
    : (z = t[22]);
  let B;
  t[23] !== n ||
  t[24] !== r ||
  t[25] !== h ||
  t[26] !== b ||
  t[27] !== S ||
  t[28] !== _ ||
  t[29] !== I ||
  t[30] !== ne ||
  t[31] !== L ||
  t[32] !== R
    ? ((B = (0, J.jsx)(`input`, {
        "aria-invalid": I,
        "aria-describedby": r,
        disabled: n,
        autoCapitalize: ne,
        autoComplete: `off`,
        className: `${q.input} relative z-10 field-sizing-content h-[26px] max-w-full min-w-0 shrink-0 cursor-text appearance-none border-0 bg-transparent p-0 pe-[1.5px] font-mono text-base leading-[26px] font-[590] text-transparent caret-text shadow-none ring-0 outline-none focus:border-0 focus:shadow-none focus:ring-0 focus:outline-none focus-visible:border-0 focus-visible:shadow-none focus-visible:ring-0 focus-visible:outline-none [&::selection]:text-transparent`,
        "data-1p-ignore": !0,
        "data-lpignore": `true`,
        enterKeyHint: `done`,
        id: _,
        inputMode: L,
        name: R,
        onChange: b,
        onKeyDown: S,
        onScroll: z,
        ref: l,
        spellCheck: !1,
        type: `text`,
        value: h,
      })),
      (t[23] = n),
      (t[24] = r),
      (t[25] = h),
      (t[26] = b),
      (t[27] = S),
      (t[28] = _),
      (t[29] = I),
      (t[30] = ne),
      (t[31] = L),
      (t[32] = R),
      (t[33] = B))
    : (B = t[33]);
  let V = g ? St : xt,
    H;
  t[34] !== a || t[35] !== u || t[36] !== V || t[37] !== c
    ? ((H = (0, J.jsx)(_t, { pin: a, length: V, variant: c, scrollLeft: u })),
      (t[34] = a),
      (t[35] = u),
      (t[36] = V),
      (t[37] = c),
      (t[38] = H))
    : (H = t[38]);
  let U;
  t[39] !== B || t[40] !== H
    ? ((U = (0, J.jsxs)(`span`, {
        className: `relative flex h-[26px] min-w-0 items-center overflow-hidden`,
        dir: `ltr`,
        children: [B, H],
      })),
      (t[39] = B),
      (t[40] = H),
      (t[41] = U))
    : (U = t[41]);
  let W;
  return (
    t[42] !== _ || t[43] !== P || t[44] !== F || t[45] !== U
      ? ((W = (0, J.jsxs)(`label`, {
          className: `group relative flex h-21 w-full cursor-text flex-col overflow-hidden rounded-3xl bg-surface-elevated px-6 py-4 before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl before:border before:border-default focus-within:shadow-sm focus-within:before:border-[1.5px] focus-within:before:border-ring dark:bg-surface-tertiary`,
          "data-testid": P,
          htmlFor: _,
          onLostPointerCapture: k,
          onPointerCancel: k,
          onPointerDown: ee,
          onPointerMove: D,
          onPointerUp: j,
          children: [F, U],
        })),
        (t[42] = _),
        (t[43] = P),
        (t[44] = F),
        (t[45] = U),
        (t[46] = W))
      : (W = t[46]),
    W
  );
}
var yt, bt, J, xt, St, Ct, wt, Tt, Et, Dt, Ot, kt, At;
function jt() {
  return (jt = e(() => {
    ((yt = G()),
      (bt = N()),
      y(),
      ct(),
      gt(),
      (J = F()),
      (xt = 16),
      (St = 20),
      (Ct = 2),
      (wt = 12),
      (Tt = [
        q.dot0,
        q.dot1,
        q.dot2,
        q.dot3,
        q.dot4,
        q.dot5,
        q.dot3,
        q.dot1,
        q.dot3,
        q.dot0,
        q.dot4,
        q.dot2,
        q.dot1,
        q.dot0,
        q.dot4,
        q.dot2,
        q.dot3,
        q.dot2,
        q.dot0,
        q.dot1,
      ]),
      (Et = (e) => e.match(/.{1,4}/g)?.join(`  `) ?? ``),
      (Dt = (e, t) =>
        t === `cardNumber`
          ? e.replaceAll(/\D/g, ``).slice(0, St)
          : e
              .toUpperCase()
              .replaceAll(/[^A-Z0-9]/g, ``)
              .slice(0, xt)),
      (Ot = (e, t) =>
        t === `cardNumber`
          ? e.replaceAll(/\D/g, ``).length
          : e.replaceAll(/[^A-Z0-9]/gi, ``).length),
      (kt = (e, t) => {
        let n = e.getBoundingClientRect();
        if (t <= n.left) return 0;
        if (t >= n.right) return e.value.length;
        let r = e.ownerDocument,
          i = n.top + n.height / 2,
          a = r.caretPositionFromPoint?.(t, i);
        if (a?.offsetNode === e)
          return Math.min(Math.max(a.offset, 0), e.value.length);
        let o = r.caretRangeFromPoint?.(t, i);
        return o?.startContainer === e
          ? Math.min(Math.max(o.startOffset, 0), e.value.length)
          : t < n.left + n.width / 2
            ? 0
            : e.value.length;
      }),
      (At = (e, t) => {
        let n = Math.min(Math.max(e, 0), t),
          r = Math.floor(Math.max(t - 1, 0) / 4);
        return n + Math.min(Math.floor(n / 4), r) * Ct;
      }));
  }))();
}
function Mt(e) {
  e.play()?.catch(() => void 0);
}
function Nt(e) {
  let t = (0, Pt.c)(29),
    { state: r } = e,
    i = re(`(min-width: 768px)`),
    a = n(),
    o = se(),
    s = k() && o != null && !a,
    c = i ? `desktop` : `mobile`,
    l = o ? `dark/${c}` : c,
    [u, d] = (0, Y.useState)(!1),
    [f, p] = (0, Y.useState)(!1),
    [m, h] = (0, Y.useState)(null),
    [g, _] = (0, Y.useState)(r),
    v;
  t[0] === r
    ? (v = t[1])
    : ((v = () => (r === `editing` ? `entering` : r)), (t[0] = r), (t[1] = v));
  let [y, b] = (0, Y.useState)(v),
    x;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = {}), (t[2] = x))
    : (x = t[2]);
  let S = (0, Y.useRef)(x);
  r !== g && (_(r), r === `idle` && p(!1));
  let C;
  t[3] !== f || t[4] !== r
    ? ((C = r),
      r === `editing` && !f && (C = `entering`),
      (t[3] = f),
      (t[4] = r),
      (t[5] = C))
    : (C = t[5]);
  let w = C === `entering` ? (m ?? l) : l,
    T;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = () => d(!0)), (t[6] = T))
    : (T = t[6]);
  let ee = (0, Y.useEffectEvent)(T),
    E;
  t[7] !== s || t[8] !== C || t[9] !== ee
    ? ((E = () => {
        if (!s) return;
        let e = S.current[C];
        if (e?.error != null) {
          ee();
          return;
        }
        e != null &&
          e.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
          (C === `entering` && (e.currentTime = 0), Mt(e));
      }),
      (t[7] = s),
      (t[8] = C),
      (t[9] = ee),
      (t[10] = E))
    : (E = t[10]);
  let D;
  if (
    (t[11] !== s || t[12] !== C || t[13] !== w
      ? ((D = [s, C, w]), (t[11] = s), (t[12] = C), (t[13] = w), (t[14] = D))
      : (D = t[14]),
    (0, Y.useEffect)(E, D),
    u || o == null)
  )
    return null;
  let O = `${It}/${w}`,
    A;
  t[15] !== m || t[16] !== w
    ? ((A = (e) => `${It}/${e === `entering` ? (m ?? w) : w}`),
      (t[15] = m),
      (t[16] = w),
      (t[17] = A))
    : (A = t[17]);
  let j = A,
    M;
  t[18] !== O ||
  t[19] !== s ||
  t[20] !== C ||
  t[21] !== j ||
  t[22] !== l ||
  t[23] !== r ||
  t[24] !== y
    ? ((M = s
        ? (0, Ft.jsxs)(Ft.Fragment, {
            children: [
              (0, Ft.jsx)(`img`, {
                alt: ``,
                className: `absolute inset-0 h-full w-full object-cover`,
                "data-testid": `gift-card-redemption-background-backdrop`,
                decoding: `async`,
                src: `${O}/lab-idle-poster.webp`,
              }),
              Lt.map((e) =>
                (0, Ft.jsx)(
                  `video`,
                  {
                    autoPlay: e === C,
                    className: `absolute inset-0 h-full w-full object-cover ${e === y ? `opacity-100` : `opacity-0`}`,
                    "data-background-clip": e,
                    "data-testid":
                      e === y
                        ? `gift-card-redemption-background-video`
                        : `gift-card-redemption-background-video-${e}`,
                    loop: e !== `entering`,
                    muted: !0,
                    playsInline: !0,
                    poster: `${j(e)}/lab-${e}-poster.webp`,
                    preload: `auto`,
                    ref: (t) => {
                      t == null ? delete S.current[e] : (S.current[e] = t);
                    },
                    src: `${j(e)}/lab-${e}.mp4`,
                    onEnded: () => {
                      e === `entering` && r === `editing` && p(!0);
                    },
                    onError: () => {
                      (e === C || e === y) && d(!0);
                    },
                    onLoadedData: (t) => {
                      e === C && Mt(t.currentTarget);
                    },
                    onPlaying: (t) => {
                      if (e !== C) {
                        t.currentTarget.pause();
                        return;
                      }
                      for (let t of Lt) t !== e && S.current[t]?.pause();
                      (h(e === `entering` ? (e) => e ?? l : null), b(e));
                    },
                  },
                  e,
                ),
              ),
            ],
          })
        : (0, Ft.jsx)(`img`, {
            alt: ``,
            className: `h-full w-full object-cover`,
            "data-testid": `gift-card-redemption-background-poster`,
            decoding: `async`,
            src: `${O}/lab-${r}-poster.webp`,
            onError: () => d(!0),
          })),
      (t[18] = O),
      (t[19] = s),
      (t[20] = C),
      (t[21] = j),
      (t[22] = l),
      (t[23] = r),
      (t[24] = y),
      (t[25] = M))
    : (M = t[25]);
  let N;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Ft.jsx)(`div`, {
        className: `absolute inset-0 bg-white/20 dark:bg-transparent`,
      })),
      (t[26] = N))
    : (N = t[26]);
  let P;
  return (
    t[27] === M
      ? (P = t[28])
      : ((P = (0, Ft.jsxs)(`div`, {
          "aria-hidden": `true`,
          className: `pointer-events-none fixed inset-0 z-0 overflow-hidden`,
          "data-testid": `gift-card-redemption-background`,
          children: [M, N],
        })),
        (t[27] = M),
        (t[28] = P)),
    P
  );
}
var Pt, Y, Ft, It, Lt;
function Rt() {
  return (Rt = e(() => {
    ((Pt = G()),
      (Y = N()),
      m(),
      ce(),
      j(),
      d(),
      (Ft = F()),
      (It = `https://persistent.oaistatic.com/gift-cards/redemption/v4`),
      (Lt = [`idle`, `entering`, `editing`, `success`]));
  }))();
}
function zt(e) {
  let t = (0, Vt.c)(46),
    { isSubmitting: n } = e,
    r = E(),
    i = ne(),
    [o] = P(),
    { email: s, userId: c, nameAtLogin: l, profilePictureUrlAtLogin: u } = a(),
    { data: d } = je(),
    { data: f } = me(),
    p;
  t[0] === d?.structure
    ? (p = t[1])
    : ((p = d?.structure?.toLowerCase()), (t[0] = d?.structure), (t[1] = p));
  let m = p === `personal`,
    h;
  t[2] === o
    ? (h = t[3])
    : ((h = o.get(`entry_point`)), (t[2] = o), (t[3] = h));
  let _ = h,
    y;
  t[4] !== d || t[5] !== _ || t[6] !== m
    ? ((y = null),
      (_ === `billing` || _ === `business_billing`) && d != null
        ? (y = m ? `/settings/billing` : `/`)
        : _ === `profile_menu` && (y = `/`),
      (t[4] = d),
      (t[5] = _),
      (t[6] = m),
      (t[7] = y))
    : (y = t[7]);
  let b = Ae(m ? (u ?? d?.profile_picture_url) : d?.profile_picture_url),
    x = m ? (l ?? s) : d?.name,
    S;
  t[8] !== y || t[9] !== r || t[10] !== n || t[11] !== i
    ? ((S =
        y == null
          ? null
          : (0, X.jsx)(g, {
              "aria-label": r.formatMessage({
                id: `codex.giftCards.back`,
                defaultMessage: `Back`,
                description: `Return from gift-card redemption to the page that opened it`,
              }),
              color: `ghost`,
              disabled: n,
              size: `entityHeader`,
              onClick: () => {
                y != null && i(y, { replace: !0 });
              },
              children: (0, X.jsx)(ae, { className: `rtl:rotate-180` }),
            })),
      (t[8] = y),
      (t[9] = r),
      (t[10] = n),
      (t[11] = i),
      (t[12] = S))
    : (S = t[12]);
  let w;
  t[13] === r
    ? (w = t[14])
    : ((w = r.formatMessage(K.homeLinkLabel)), (t[13] = r), (t[14] = w));
  let T;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, X.jsx)(Qe, { className: `h-auto w-[81px]` })), (t[15] = T))
    : (T = t[15]);
  let D;
  t[16] === w
    ? (D = t[17])
    : ((D = (0, X.jsx)(ee, {
        className: `mt-[7px] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2`,
        "aria-label": w,
        to: `/`,
        children: T,
      })),
      (t[16] = w),
      (t[17] = D));
  let O;
  t[18] !== S || t[19] !== D
    ? ((O = (0, X.jsxs)(`div`, {
        className: `flex items-start gap-2`,
        children: [S, D],
      })),
      (t[18] = S),
      (t[19] = D),
      (t[20] = O))
    : (O = t[20]);
  let k;
  t[21] === r
    ? (k = t[22])
    : ((k = r.formatMessage({
        id: `codex.giftCards.profileMenu`,
        defaultMessage: `Open profile menu`,
        description: `Accessible label for the gift card page's account menu`,
      })),
      (t[21] = r),
      (t[22] = k));
  let A = (m ? c : d?.id) ?? void 0,
    j = x ?? null,
    M;
  t[23] !== b || t[24] !== j || t[25] !== A
    ? ((M = (0, X.jsx)(Fe, {
        alt: ``,
        colorKey: A,
        name: j,
        size: `md`,
        src: b,
      })),
      (t[23] = b),
      (t[24] = j),
      (t[25] = A),
      (t[26] = M))
    : (M = t[26]);
  let N;
  t[27] !== M || t[28] !== k
    ? ((N = (0, X.jsx)(`button`, {
        className: `flex size-10 cursor-interaction items-center justify-center rounded-full border border-default bg-surface shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2`,
        "aria-label": k,
        type: `button`,
        children: M,
      })),
      (t[27] = M),
      (t[28] = k),
      (t[29] = N))
    : (N = t[29]);
  let F = x ?? s,
    I = u ?? null,
    L = l ?? null,
    R;
  t[30] !== d ||
  t[31] !== f ||
  t[32] !== s ||
  t[33] !== F ||
  t[34] !== I ||
  t[35] !== L ||
  t[36] !== c
    ? ((R = (0, X.jsx)(et, {
        currentAccount: d,
        currentAccountLabel: F,
        currentAccounts: f,
        currentEmail: s,
        currentUserId: c,
        currentUserImageUrl: I,
        currentUserName: L,
      })),
      (t[30] = d),
      (t[31] = f),
      (t[32] = s),
      (t[33] = F),
      (t[34] = I),
      (t[35] = L),
      (t[36] = c),
      (t[37] = R))
    : (R = t[37]);
  let z;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, X.jsx)(C, {})), (t[38] = z))
    : (z = t[38]);
  let B;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, X.jsx)(te, {
        leftIcon: z,
        onClick: Bt,
        children: (0, X.jsx)(v, {
          id: `codex.profileDropdown.logOut`,
          defaultMessage: `Log out`,
          description: `Menu item to log out of ChatGPT`,
        }),
      })),
      (t[39] = B))
    : (B = t[39]);
  let V;
  t[40] !== N || t[41] !== R
    ? ((V = (0, X.jsxs)(U, {
        align: `end`,
        contentWidth: `menuWide`,
        sideOffset: 8,
        triggerButton: N,
        children: [R, B],
      })),
      (t[40] = N),
      (t[41] = R),
      (t[42] = V))
    : (V = t[42]);
  let H;
  return (
    t[43] !== V || t[44] !== O
      ? ((H = (0, X.jsxs)(`header`, {
          className: `absolute inset-x-0 top-0 z-20 flex items-start justify-between px-8 pt-6 max-sm:px-4 max-sm:pt-4`,
          children: [O, V],
        })),
        (t[43] = V),
        (t[44] = O),
        (t[45] = H))
      : (H = t[45]),
    H
  );
}
function Bt() {
  return ye(`logOut`, `profile_dropdown`);
}
var Vt, X;
function Ht() {
  return (Ht = e(() => {
    ((Vt = G()),
      y(),
      O(),
      x(),
      Ce(),
      le(),
      _e(),
      xe(),
      b(),
      W(),
      oe(),
      Ze(),
      $e(),
      ct(),
      (X = F()));
  }))();
}
function Ut(e) {
  let t = (0, Kt.c)(13),
    { children: n, backgroundState: r, notice: i, isSubmitting: a } = e,
    o = a !== void 0 && a,
    s;
  t[0] === r
    ? (s = t[1])
    : ((s = r == null ? null : (0, Z.jsx)(Nt, { state: r })),
      (t[0] = r),
      (t[1] = s));
  let c;
  t[2] === o
    ? (c = t[3])
    : ((c = (0, Z.jsx)(zt, { isSubmitting: o })), (t[2] = o), (t[3] = c));
  let l;
  t[4] === i
    ? (l = t[5])
    : ((l = i == null ? null : (0, Z.jsx)(Gt, { ...i })),
      (t[4] = i),
      (t[5] = l));
  let u;
  t[6] === n
    ? (u = t[7])
    : ((u = (0, Z.jsx)(`main`, {
        className: `relative z-10 flex min-h-full items-center justify-center px-6 py-28`,
        children: n,
      })),
      (t[6] = n),
      (t[7] = u));
  let d;
  return (
    t[8] !== s || t[9] !== c || t[10] !== l || t[11] !== u
      ? ((d = (0, Z.jsxs)(`div`, {
          className: `relative isolate h-full min-h-0 overflow-x-hidden overflow-y-auto bg-surface font-['SF_Pro','SF_Pro_Display','SF_Pro_Text',var(--font-sans)] text-default`,
          children: [s, c, l, u],
        })),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l),
        (t[11] = u),
        (t[12] = d))
      : (d = t[12]),
    d
  );
}
function Wt(e) {
  let t = (0, Kt.c)(11),
    { workspaceNonOwner: n, usOnly: r } = e,
    i = K.regionUnavailableRegionalBody;
  n
    ? (i = K.workspaceOwnerUnavailableBody)
    : r && (i = K.regionUnavailableBody);
  let a = `flex w-full -translate-y-[26px] flex-col items-center gap-4 text-center ${n ? `max-w-[447px]` : `max-w-[409px]`}`,
    s;
  t[0] === n
    ? (s = t[1])
    : ((s = (0, Z.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `flex size-16 shrink-0 items-center justify-center rounded-full bg-surface-elevated-secondary`,
        children: n ? (0, Z.jsx)(H, {}) : (0, Z.jsx)(o, {}),
      })),
      (t[0] = n),
      (t[1] = s));
  let c = n ? K.workspaceOwnerUnavailableHeading : K.regionUnavailableHeading,
    l;
  t[2] === c
    ? (l = t[3])
    : ((l = (0, Z.jsx)(`h1`, {
        id: `gift-card-redemption-unavailable-heading`,
        className: `w-full text-[36px] leading-10 font-[510] tracking-[0.36px] text-balance`,
        children: (0, Z.jsx)(v, { ...c }),
      })),
      (t[2] = c),
      (t[3] = l));
  let u;
  t[4] === i
    ? (u = t[5])
    : ((u = (0, Z.jsx)(`p`, {
        className: `w-full text-base leading-[26px] tracking-[-0.32px] text-pretty text-secondary`,
        children: (0, Z.jsx)(v, { ...i }),
      })),
      (t[4] = i),
      (t[5] = u));
  let d;
  return (
    t[6] !== a || t[7] !== s || t[8] !== l || t[9] !== u
      ? ((d = (0, Z.jsxs)(`section`, {
          "aria-labelledby": `gift-card-redemption-unavailable-heading`,
          className: a,
          children: [s, l, u],
        })),
        (t[6] = a),
        (t[7] = s),
        (t[8] = l),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
function Gt(e) {
  let t = (0, Kt.c)(5),
    { message: n, onDismiss: r } = e,
    i = (0, qt.useEffectEvent)(r),
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = () => {
        let e = window.setTimeout(() => i(), 5e3);
        return () => window.clearTimeout(e);
      }),
      (t[0] = i),
      (t[1] = a));
  let o;
  (t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = []), (t[2] = o))
    : (o = t[2]),
    (0, qt.useEffect)(a, o));
  let s;
  return (
    t[3] === n
      ? (s = t[4])
      : ((s = (0, Z.jsx)(`div`, {
          id: `gift-card-error`,
          role: `alert`,
          className: `pointer-events-none fixed inset-x-0 top-0 z-30 mx-auto my-3 flex max-w-[728px] flex-col items-stretch px-3`,
          children: (0, Z.jsx)(`div`, {
            className: `mx-auto w-fit max-w-full`,
            children: (0, Z.jsx)(_, {
              level: `danger`,
              variant: `dangerSolid`,
              title: n,
            }),
          }),
        })),
        (t[3] = n),
        (t[4] = s)),
    s
  );
}
var Kt, qt, Z;
function Jt() {
  return (Jt = e(() => {
    ((Kt = G()), (qt = N()), y(), oe(), S(), Rt(), Ht(), ct(), (Z = F()));
  }))();
}
function Yt(e) {
  let n = (0, tn.c)(6),
    { accountId: r, userId: i, isLoading: o } = a(),
    s = D(`200883286`);
  if (c(`200883286`) || o) {
    let e;
    return (
      n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Ut, { children: (0, $.jsx)(Me, {}) })), (n[0] = e))
        : (e = n[0]),
      e
    );
  }
  if (!s) {
    let e;
    return (
      n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(t, { to: `/`, replace: !0 })), (n[1] = e))
        : (e = n[1]),
      e
    );
  }
  if (r == null || i == null) {
    let e;
    return (
      n[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Xt, {})), (n[2] = e))
        : (e = n[2]),
      e
    );
  }
  let l = i + r,
    u;
  return (
    n[3] !== r || n[4] !== l
      ? ((u = (0, $.jsx)(Zt, { accountId: r }, l)),
        (n[3] = r),
        (n[4] = l),
        (n[5] = u))
      : (u = n[5]),
    u
  );
}
function Xt(e) {
  let t = (0, tn.c)(2),
    n = h(),
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(Ut, { children: (0, $.jsx)(Ge, { onRetry: n }) })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Zt(e) {
  let t = (0, tn.c)(18),
    { accountId: n } = e,
    r = B(s),
    i = (0, Q.useRef)(!1),
    a,
    o;
  (t[0] !== n || t[1] !== r
    ? ((a = () => {
        i.current || ((i.current = !0), tt(r, n, { outcome: `shown` }));
      }),
      (o = [n, r]),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = o))
    : ((a = t[2]), (o = t[3])),
    (0, Q.useEffect)(a, o));
  let { data: c, isPending: l, refetch: u } = A(ze, n),
    { client: d, isLoading: f } = p(),
    m;
  t[4] === d ? (m = t[5]) : ((m = Je(d)), (t[4] = d), (t[5] = m));
  let h = m;
  if (l || f) {
    let e;
    return (
      t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Ut, { children: (0, $.jsx)(Me, {}) })), (t[6] = e))
        : (e = t[6]),
      e
    );
  }
  if (c == null || c.can_access_with_session === !1) {
    let e;
    return (
      t[7] === u
        ? (e = t[8])
        : ((e = (0, $.jsx)(Ut, {
            children: (0, $.jsx)(Ge, { onRetry: () => void u() }),
          })),
          (t[7] = u),
          (t[8] = e)),
      e
    );
  }
  let g =
    c.account.structure === `workspace` &&
    c.account.account_user_role !== `account-owner`;
  if (g || !h.countryEligible) {
    let e = g && h.countryEligible,
      n;
    return (
      t[9] !== h.usOnly || t[10] !== e
        ? ((n = (0, $.jsx)(Ut, {
            children: (0, $.jsx)(Wt, {
              workspaceNonOwner: e,
              usOnly: h.usOnly,
            }),
          })),
          (t[9] = h.usOnly),
          (t[10] = e),
          (t[11] = n))
        : (n = t[11]),
      n
    );
  }
  let _;
  t[12] === d
    ? (_ = t[13])
    : ((_ = d.getLayer(`225453312`).get(`serial_number_required`, !1)),
      (t[12] = d),
      (t[13] = _));
  let v;
  return (
    t[14] !== c || t[15] !== n || t[16] !== _
      ? ((v = (0, $.jsx)(Qt, {
          account: c,
          accountId: n,
          serialNumberRequired: _,
        })),
        (t[14] = c),
        (t[15] = n),
        (t[16] = _),
        (t[17] = v))
      : (v = t[17]),
    v
  );
}
function Qt(e) {
  let t = (0, tn.c)(69),
    { account: n, accountId: r, serialNumberRequired: i } = e,
    a = B(s),
    o = E(),
    c = ne(),
    l = ve(),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { logExposure: !0 }), (t[0] = u))
    : (u = t[0]);
  let d = be(u),
    [f, p] = (0, Q.useState)(``),
    [m, h] = (0, Q.useState)(``),
    [_, y] = (0, Q.useState)(!1),
    b = i || _,
    x;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { phase: `idle` }), (t[1] = x))
    : (x = t[1]);
  let [S, C] = (0, Q.useState)(x),
    w = (0, Q.useRef)(null),
    T,
    D;
  (t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = () => () => w.current?.abort()), (D = []), (t[2] = T), (t[3] = D))
    : ((T = t[2]), (D = t[3])),
    (0, Q.useEffect)(T, D));
  let O = S.phase === `submitting`,
    k = f.length === 16 && (!b || m.length === 20) && !O,
    A = S.phase === `failed` ? S.error : null,
    j;
  t[4] !== r ||
  t[5] !== k ||
  t[6] !== b ||
  t[7] !== f ||
  t[8] !== a ||
  t[9] !== m
    ? ((j = async function () {
        if (!k || w.current != null) return;
        let e = new AbortController();
        ((w.current = e),
          C({ phase: `submitting` }),
          ot(r, `submitted`),
          tt(a, r, { outcome: `submitted` }));
        try {
          let t = await it(
            { account_id: r, pin: f, serial_number: b ? m : void 0 },
            e.signal,
          ).finally(() => {
            w.current === e && (w.current = null);
          });
          if (e.signal.aborted) return;
          (ot(r, t.status),
            t.status === `redeemed`
              ? (tt(a, r, {
                  outcome: `redeemed`,
                  amount: t.amount,
                  currency: t.currency,
                }),
                p(``),
                h(``),
                C({ phase: `redeemed`, result: t }),
                Ue(a, r))
              : t.status === `already_redeemed`
                ? (tt(a, r, { outcome: `already_redeemed` }),
                  C({ phase: `failed`, error: `already_redeemed` }))
                : Le(t.status));
        } catch (t) {
          let n = t;
          if (e.signal.aborted) return;
          let i = at(n);
          (i === `serial_number_required` && y(!0),
            ot(r, i),
            tt(a, r, { outcome: `failed` }),
            C({ phase: `failed`, error: i }));
        }
      }),
      (t[4] = r),
      (t[5] = k),
      (t[6] = b),
      (t[7] = f),
      (t[8] = a),
      (t[9] = m),
      (t[10] = j))
    : (j = t[10]);
  let M = j;
  if (S.phase === `redeemed`) {
    let e, r;
    t[11] !== n.account.plan_type || t[12] !== n.account.structure
      ? ((e = Oe(n.account.plan_type)),
        (r =
          n.account.structure !== `workspace` &&
          e != null &&
          Se(e.pricePlan) != null),
        (t[11] = n.account.plan_type),
        (t[12] = n.account.structure),
        (t[13] = e),
        (t[14] = r))
      : ((e = t[13]), (r = t[14]));
    let i = r,
      s;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, $.jsx)(`p`, {
          className: `text-lg leading-[26px] font-[590] tracking-[-0.45px] text-pretty text-secondary`,
          children: (0, $.jsx)(v, { ...K.successEyebrow }),
        })),
        (t[15] = s))
      : (s = t[15]);
    let u;
    t[16] !== o || t[17] !== S.result.amount || t[18] !== S.result.currency
      ? ((u = Ve(o, S.result.amount, S.result.currency)),
        (t[16] = o),
        (t[17] = S.result.amount),
        (t[18] = S.result.currency),
        (t[19] = u))
      : (u = t[19]);
    let f;
    t[20] === u
      ? (f = t[21])
      : ((f = (0, $.jsxs)(`div`, {
          role: `status`,
          className: `flex w-full flex-col items-center gap-2`,
          children: [
            s,
            (0, $.jsx)(`h1`, {
              id: `gift-card-redemption-success-heading`,
              className: `max-w-full text-[36px] leading-10 font-[590] tracking-[0.36px] text-balance outline-none`,
              tabIndex: -1,
              ref: en,
              children: (0, $.jsx)(v, {
                ...K.successHeading,
                values: { amount: u },
              }),
            }),
          ],
        })),
        (t[20] = u),
        (t[21] = f));
    let p;
    t[22] !== i ||
    t[23] !== d ||
    t[24] !== c ||
    t[25] !== l ||
    t[26] !== e ||
    t[27] !== a
      ? ((p = (0, $.jsx)(`div`, {
          className: `flex flex-col items-center gap-4`,
          children: i
            ? (0, $.jsxs)($.Fragment, {
                children: [
                  (0, $.jsx)(g, {
                    size: `giftCard`,
                    radius: `full`,
                    onClick: (t) =>
                      l({
                        scope: a,
                        currentPlan: e.pricePlan,
                        event: t,
                        getPricingUrl: d,
                        source: `gift_card_redemption`,
                      }),
                    children: (0, $.jsx)(v, { ...K.upgradePlanButton }),
                  }),
                  (0, $.jsx)(ee, {
                    className: `cursor-interaction rounded-sm text-base leading-[26px] font-[590] tracking-[-0.32px] text-secondary underline decoration-dotted underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2`,
                    to: `/`,
                    children: (0, $.jsx)(v, { ...K.continueToChatgptLink }),
                  }),
                ],
              })
            : (0, $.jsx)(g, {
                size: `giftCard`,
                radius: `full`,
                onClick: () => void c(`/`),
                children: (0, $.jsx)(v, { ...K.continueToChatgptButton }),
              }),
        })),
        (t[22] = i),
        (t[23] = d),
        (t[24] = c),
        (t[25] = l),
        (t[26] = e),
        (t[27] = a),
        (t[28] = p))
      : (p = t[28]);
    let m;
    return (
      t[29] !== p || t[30] !== f
        ? ((m = (0, $.jsx)(Ut, {
            backgroundState: `success`,
            children: (0, $.jsxs)(`section`, {
              "aria-labelledby": `gift-card-redemption-success-heading`,
              className: `flex w-full max-w-[523px] -translate-y-6 flex-col items-center gap-6 rounded-3xl bg-surface-elevated p-4 text-center max-sm:-mx-4 max-sm:w-[calc(100%+32px)] sm:p-16 dark:bg-surface-tertiary`,
              children: [f, p],
            }),
          })),
          (t[29] = p),
          (t[30] = f),
          (t[31] = m))
        : (m = t[31]),
      m
    );
  }
  let N = f.length > 0 || m.length > 0 ? `editing` : `idle`,
    P;
  t[32] === A
    ? (P = t[33])
    : ((P =
        A == null
          ? void 0
          : {
              message: (0, $.jsx)(v, { ...nn[A] }),
              onDismiss: () => C({ phase: `idle` }),
            }),
      (t[32] = A),
      (t[33] = P));
  let te;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, $.jsx)(`h1`, {
        id: `gift-card-redemption-heading`,
        className: `text-[36px] leading-10 font-[590] tracking-[0.36px] text-balance`,
        children: (0, $.jsx)(v, { ...K.heading }),
      })),
      (t[34] = te))
    : (te = t[34]);
  let F;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, $.jsxs)(`div`, {
        className: `flex flex-col items-center gap-4 text-center`,
        children: [
          te,
          (0, $.jsx)(`p`, {
            className: `text-lg leading-[26px] font-[590] tracking-[-0.45px] text-pretty text-secondary`,
            children: (0, $.jsx)(v, { ...K.supportingCopy }),
          }),
        ],
      })),
      (t[35] = F))
    : (F = t[35]);
  let I;
  t[36] === o
    ? (I = t[37])
    : ((I = o.formatMessage(K.flowAccessibleTitle)), (t[36] = o), (t[37] = I));
  let L;
  t[38] === M
    ? (L = t[39])
    : ((L = (e) => {
        (e.preventDefault(), M());
      }),
      (t[38] = M),
      (t[39] = L));
  let R =
      A != null &&
      A !== `temporarily_unavailable` &&
      A !== `serial_number_required`,
    z = A == null ? void 0 : `gift-card-error`,
    V;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (e) => {
        (p(e), C({ phase: `idle` }));
      }),
      (t[40] = V))
    : (V = t[40]);
  let H;
  t[41] !== f || t[42] !== O || t[43] !== R || t[44] !== z
    ? ((H = (0, $.jsx)(vt, {
        pin: f,
        disabled: O,
        hasError: R,
        errorDescriptionId: z,
        onPinChange: V,
      })),
      (t[41] = f),
      (t[42] = O),
      (t[43] = R),
      (t[44] = z),
      (t[45] = H))
    : (H = t[45]);
  let U;
  t[46] !== A || t[47] !== b || t[48] !== m || t[49] !== O
    ? ((U = b
        ? (0, $.jsx)(vt, {
            pin: m,
            variant: `cardNumber`,
            disabled: O,
            hasError: A != null && A !== `temporarily_unavailable`,
            errorDescriptionId: A == null ? void 0 : `gift-card-error`,
            onPinChange: (e) => {
              (h(e), C({ phase: `idle` }));
            },
          })
        : null),
      (t[46] = A),
      (t[47] = b),
      (t[48] = m),
      (t[49] = O),
      (t[50] = U))
    : (U = t[50]);
  let W = !k,
    re;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, $.jsx)(v, { ...K.redeemButton })), (t[51] = re))
    : (re = t[51]);
  let ie;
  t[52] !== O || t[53] !== W
    ? ((ie = (0, $.jsx)(g, {
        type: `submit`,
        size: `giftCard`,
        radius: `full`,
        disabled: W,
        loading: O,
        children: re,
      })),
      (t[52] = O),
      (t[53] = W),
      (t[54] = ie))
    : (ie = t[54]);
  let ae;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, $.jsx)(`p`, {
        className: `w-full text-center text-xs leading-4 text-pretty text-secondary`,
        children: (0, $.jsx)(v, { ...K.terms, values: { terms: $t } }),
      })),
      (t[55] = ae))
    : (ae = t[55]);
  let G;
  t[56] === ie
    ? (G = t[57])
    : ((G = (0, $.jsxs)(`div`, {
        className: `flex w-full flex-col gap-4`,
        children: [ie, ae],
      })),
      (t[56] = ie),
      (t[57] = G));
  let oe;
  t[58] !== I || t[59] !== L || t[60] !== H || t[61] !== U || t[62] !== G
    ? ((oe = (0, $.jsxs)(`section`, {
        "aria-labelledby": `gift-card-redemption-heading`,
        className: `flex w-full max-w-[436px] -translate-y-[34px] flex-col items-center gap-6 rounded-3xl bg-surface-elevated p-4 max-sm:-mx-4 max-sm:w-[calc(100%+32px)] sm:p-12 dark:bg-surface-tertiary`,
        children: [
          F,
          (0, $.jsxs)(`form`, {
            className: `flex w-full max-w-[340px] flex-col gap-6`,
            "aria-label": I,
            onSubmit: L,
            children: [H, U, G],
          }),
        ],
      })),
      (t[58] = I),
      (t[59] = L),
      (t[60] = H),
      (t[61] = U),
      (t[62] = G),
      (t[63] = oe))
    : (oe = t[63]);
  let se;
  return (
    t[64] !== O || t[65] !== oe || t[66] !== N || t[67] !== P
      ? ((se = (0, $.jsx)(Ut, {
          isSubmitting: O,
          backgroundState: N,
          notice: P,
          children: oe,
        })),
        (t[64] = O),
        (t[65] = oe),
        (t[66] = N),
        (t[67] = P),
        (t[68] = se))
      : (se = t[68]),
    se
  );
}
function $t(e) {
  return (0, $.jsx)(ge, {
    className: `decoration-dotted underline-offset-2`,
    href: `https://mycardterms.com/openai`,
    initiator: `open_in_browser_bridge`,
    underline: `always`,
    children: e,
  });
}
function en(e) {
  return e?.focus();
}
var tn, Q, $, nn;
function rn() {
  return (rn = e(() => {
    ((tn = G()),
      I(),
      (Q = N()),
      y(),
      O(),
      x(),
      b(),
      pe(),
      Xe(),
      Re(),
      De(),
      fe(),
      Te(),
      f(),
      Ee(),
      u(),
      Be(),
      He(),
      We(),
      rt(),
      st(),
      ct(),
      jt(),
      Jt(),
      ($ = F()),
      (nn = {
        serial_number_required: K.serialNumberRequiredError,
        already_redeemed: K.alreadyRedeemedErrorToast,
        currency_ineligible: K.currencyIneligibleErrorToast,
        daily_limit: K.dailyLimitErrorToast,
        attempt_limit: K.attemptLimitErrorToast,
        temporarily_unavailable: K.temporarilyUnavailableErrorToast,
        generic: K.invalidOrUnavailableErrorToast,
      }));
  }))();
}
rn();
export { Yt as GiftCardRedemptionPage };
//# sourceMappingURL=page-46969b978403.js.map
