import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $Rt as t, ZRt as n } from "./app-shared-122c56612a72.js";
import {
  GPt as r,
  SPt as i,
  dTt as a,
  tTt as o,
  xPt as s,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as c,
  o as l,
  r as u,
  s as d,
  t as f,
} from "./types-1360f01f5925.js";
function p(e, t) {
  let n = e?.trim() ?? ``,
    r = n.length > 0 && m.test(n);
  return {
    checkoutEmail: n,
    hasCheckoutEmail: r,
    defaultEmail: r ? `` : (t ?? ``),
  };
}
var m;
function h() {
  return (h = e(() => {
    m =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  }))();
}
function g({
  requiresManualApproval: e,
  checkoutSessionId: t,
  processorEntity: n,
  planType: r,
  isCheckoutModalEnabled: i = !1,
}) {
  return {
    started_at_ms: Date.now(),
    requires_manual_approval: e,
    checkout_session_id: t,
    processor_entity: n,
    plan_type: r,
    is_checkout_modal_enabled: i,
  };
}
function _(e, t, n = Date.now()) {
  let r = b.safeParse(e);
  if (!r.success) return { status: `discard` };
  let i = r.data,
    a = i.started_at_ms;
  return a == null || !Number.isFinite(a) || n - a > 18e5
    ? { status: `discard` }
    : t && i.checkout_session_id != null && t !== i.checkout_session_id
      ? { status: `other_checkout` }
      : {
          status: `ready`,
          pending: i,
          durationMs: Math.max(0, Math.round(n - a)),
        };
}
function v(e) {
  return e === `success` || e === `pending`;
}
var y, b;
function x() {
  return (x = e(() => {
    (u(),
      (y = `oai/apps/checkoutConfirmLatencyPending`),
      (b = l({
        started_at_ms: c().optional(),
        requires_manual_approval: f().optional(),
        checkout_session_id: d().optional(),
        processor_entity: d().optional(),
        plan_type: d().nullable().optional(),
        is_checkout_modal_enabled: f().optional(),
      })));
  }))();
}
function S(e) {
  if (e.checkout_kind != null && e.checkout_kind !== `standard`) return null;
  let t = e.plan_name?.toLowerCase();
  switch (t) {
    case void 0:
      return null;
    case `team`:
    case `self_serve_business_prolite`:
      return `team`;
    case `chatgptteamplan`:
    case `chatgptbusiness_usage_based`:
    case `chatgptplusplan`:
    case `chatgptgoplan`:
    case `chatgptprolite`:
    case `chatgptpro`:
    case `chatgptpromax`:
      return o(t);
    default:
      return null;
  }
}
function C() {
  return (C = e(() => {
    a();
  }))();
}
async function w(e, t) {
  let n = S(e);
  if (n == null) return t();
  try {
    window.localStorage.setItem(
      y,
      JSON.stringify(
        g({
          requiresManualApproval: e.requires_manual_approval === !0,
          checkoutSessionId: e.checkout_session_id,
          processorEntity: e.processor_entity,
          planType: n,
        }),
      ),
    );
  } catch {}
  let r = performance.now(),
    i = `exception`;
  try {
    let e = await t();
    return ((i = e.type), e);
  } finally {
    (Math.round(performance.now() - r), v(i) || E());
  }
}
function T({
  checkoutSessionId: e,
  processorEntity: t,
  checkoutPlanType: n,
  resultType: r,
}) {
  let i;
  try {
    let e = window.localStorage.getItem(y);
    if (e == null) return;
    i = JSON.parse(e);
  } catch {
    return;
  }
  let a = _(i, e);
  if (a.status === `discard`) {
    E();
    return;
  }
  if (a.status === `other_checkout`) return;
  let { pending: o, durationMs: s } = a;
  return (E(), { durationMs: s, checkoutSessionId: o.checkout_session_id });
}
function E() {
  try {
    window.localStorage.removeItem(y);
  } catch {}
}
function D() {
  return (D = e(() => {
    (x(), C());
  }))();
}
function O(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function k(e) {
  return typeof e == `number` && Number.isFinite(e);
}
function A(e) {
  if (typeof e != `string`) return null;
  let t = e.trim();
  return t.length > 0 ? t : null;
}
function j(e, t) {
  return t in e ? (A(e[t]) ?? void 0) : void 0;
}
function M(e, t) {
  return t in e && A(e[t]) == null;
}
function N(e) {
  if (!O(e)) return null;
  let t = A(e.location);
  return t == null ||
    !k(e.createdAt) ||
    !k(e.expiresAt) ||
    I.some((t) => M(e, t))
    ? null
    : {
        accountId: j(e, `accountId`),
        createdAt: e.createdAt,
        expiresAt: e.expiresAt,
        location: t,
        organizationId: j(e, `organizationId`),
        promoCampaignId: j(e, `promoCampaignId`),
        promoCode: j(e, `promoCode`),
        referralCode: j(e, `referralCode`),
      };
}
function P(e, t = Date.now()) {
  return { ...e, createdAt: t, expiresAt: t + 864e5 };
}
function F(e, t = Date.now()) {
  let n = N(e);
  return n == null || t >= n.expiresAt
    ? null
    : {
        accountId: n.accountId,
        location: n.location,
        organizationId: n.organizationId,
        promoCampaignId: n.promoCampaignId,
        promoCode: n.promoCode,
        referralCode: n.referralCode,
      };
}
var I;
function L() {
  return (L = e(() => {
    I = [
      `accountId`,
      `organizationId`,
      `promoCampaignId`,
      `promoCode`,
      `referralCode`,
    ];
  }))();
}
function R(e, t, n) {
  let r = t.discount_code,
    i =
      t.promo_code ?? (r != null && `promo_code` in r ? r.promo_code : void 0),
    a = r != null && `referral_code` in r ? r.referral_code : void 0,
    o = t.promo_campaign,
    s;
  return (
    t.plan_name === `chatgptteamplan` &&
      !i &&
      !a &&
      (s = typeof o == `string` ? o : o?.promo_campaign_id),
    !i && !a && !s
      ? null
      : {
          accountId: e,
          organizationId: n?.account.organization_id ?? void 0,
          location:
            t.plan_name === `chatgptteamplan`
              ? `TeamColumn`
              : `PricingColumnPrimaryCtaButton`,
          promoCode: i,
          referralCode: a,
          promoCampaignId: s,
        }
  );
}
function z(e, n, r, a) {
  if (r.plan_name !== `chatgptteamplan`) return;
  let o = R(n, r, a);
  o != null &&
    t(e, s, {
      ...o,
      planName: r.plan_name,
      subscriptionId: a?.last_active_subscription.subscription_id ?? void 0,
      eventType: i.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_CHECKOUT_STARTED,
    });
}
function B(e, t, n) {
  let r = R(e, t, n);
  r == null ? V(e) : H(r);
}
function V(e) {
  try {
    let t = window.localStorage.getItem(W);
    F(t == null ? null : JSON.parse(t))?.accountId === e &&
      window.localStorage.removeItem(W);
  } catch {}
}
function H(e) {
  try {
    window.localStorage.setItem(W, JSON.stringify(P(e)));
  } catch {}
}
function U() {
  let e = null;
  try {
    let t = window.localStorage.getItem(W);
    ((e = t == null ? null : JSON.parse(t)), window.localStorage.removeItem(W));
  } catch {}
  return F(e);
}
var W;
function G() {
  return (G = e(() => {
    (L(), r(), n(), (W = `oai/apps/promoFunnelCheckoutContext`));
  }))();
}
export {
  B as a,
  D as c,
  m as d,
  p as f,
  z as i,
  S as l,
  U as n,
  w as o,
  h as p,
  G as r,
  T as s,
  V as t,
  C as u,
};
//# sourceMappingURL=promo-funnel-context-6478ac82d3fa.js.map
