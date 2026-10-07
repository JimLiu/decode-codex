import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  GJt as n,
  H7t as r,
  HMt as i,
  KJt as a,
  Opt as o,
  P7t as s,
  QMt as c,
  R7t as l,
  VMt as u,
  cft as d,
  dkt as f,
  f7t as p,
  mkt as m,
  oft as h,
  rNt as g,
  tNt as _,
  ypt as v,
} from "./app-shared-122c56612a72.js";
import {
  DAt as y,
  FDn as b,
  IDn as x,
  LDn as S,
  Pkn as C,
  Wxn as w,
  bAt as T,
} from "./app-initial-69cd8dbddec5.js";
import { n as E, t as D } from "./holdout-4544cfd57139.js";
function O(e) {
  return e.type === `single_advertiser_ad_unit`
    ? e.ad_cards?.length &&
      !e.ad_cards.every((e) => e.format === `image_card_v1`)
      ? e.ad_cards
      : e.carousel_cards
    : e.ads.map((e) => e.ad_card ?? e.carousel_card);
}
function k(e, t, n) {
  let r = O(e),
    i = r.indexOf(t);
  if (i >= 0) return i;
  if (r[n]?.ad_data_token === t.ad_data_token) return n;
  let a = (e) => e === t || e?.ad_data_token === t.ad_data_token,
    o = r.findIndex(a);
  if (o >= 0) return o;
  if (e.type === `multi_advertiser_ad_unit`) {
    let t = e.ads.findIndex((e) => a(e.ad_card) || a(e.carousel_card));
    return t >= 0 ? t : n;
  }
  let s = e.carousel_cards.findIndex(a);
  if (s >= 0) return s;
  let c = e.ad_cards?.findIndex(a) ?? -1;
  return c >= 0 ? c : n;
}
function A(e) {
  return e.type === `single_advertiser_ad_unit`
    ? [...e.carousel_cards, ...(e.ad_cards ?? [])].some(
        (e) => e.business_agent_target != null,
      )
    : e.ads.some(
        (e) =>
          e.carousel_card.business_agent_target != null ||
          e.ad_card?.business_agent_target != null,
      );
}
function j(e) {
  if (!A(e)) return e;
  if (e.type === `single_advertiser_ad_unit`) {
    let t = e.carousel_cards,
      n = e.ad_cards,
      r = [...t, ...(n ?? [])].filter((e) => e.business_agent_target != null);
    for (let e of r) {
      if (!e.ad_data_token.trim()) return null;
      if (n == null || n.length === 0) continue;
      let r = t.filter((t) => t.ad_data_token === e.ad_data_token),
        i = n.filter((t) => t.ad_data_token === e.ad_data_token);
      if (
        i.length !== 1 ||
        (t.length > 0 && r.length !== 1) ||
        N(r[0]?.business_agent_target, i[0]?.business_agent_target)
      )
        return null;
    }
    if (n == null || n.length === 0 || t.length === 0) return e;
    let i = t.map((e) => P(e, n)),
      a = n.map((e) => P(e, t));
    return i.some((e, n) => e !== t[n]) || a.some((e, t) => e !== n[t])
      ? { ...e, carousel_cards: i, ad_cards: a }
      : e;
  }
  let t = new Map();
  for (let n of e.ads)
    for (let e of new Set([
      n.carousel_card.ad_data_token,
      n.ad_card?.ad_data_token,
    ]))
      e?.trim() && t.set(e, (t.get(e) ?? 0) + 1);
  for (let n of e.ads) {
    if (
      n.carousel_card.business_agent_target == null &&
      n.ad_card?.business_agent_target == null
    )
      continue;
    let e = n.carousel_card.ad_data_token;
    if (
      !e.trim() ||
      t.get(e) !== 1 ||
      (n.ad_card != null && n.ad_card.ad_data_token !== e) ||
      N(n.carousel_card.business_agent_target, n.ad_card?.business_agent_target)
    )
      return null;
  }
  let n = e.ads.map((e) => {
    if (e.ad_card == null) return e;
    let t = P(e.carousel_card, [e.ad_card]),
      n = P(e.ad_card, [e.carousel_card]);
    return t === e.carousel_card && n === e.ad_card
      ? e
      : { ...e, carousel_card: t, ad_card: n };
  });
  return n.some((t, n) => t !== e.ads[n]) ? { ...e, ads: n } : e;
}
function M(e) {
  if (e.type === `multi_advertiser_ad_unit`) {
    let t = e.ads.filter(
      (e) =>
        e.carousel_card.business_agent_target == null &&
        e.ad_card?.business_agent_target == null,
    );
    return t.length > 0 ? { ...e, ads: t } : null;
  }
  let t = new Set(
      [...e.carousel_cards, ...(e.ad_cards ?? [])]
        .filter((e) => e.business_agent_target != null)
        .map((e) => e.ad_data_token),
    ),
    n = {
      ...e,
      carousel_cards: e.carousel_cards.filter((e) => !t.has(e.ad_data_token)),
      ad_cards: e.ad_cards?.filter((e) => !t.has(e.ad_data_token)),
    };
  return O(n).length > 0 ? n : null;
}
function N(e, t) {
  return (
    e != null &&
    t != null &&
    (e.business_agent_id !== t.business_agent_id ||
      e.business_agent_gizmo_id !== t.business_agent_gizmo_id)
  );
}
function P(e, t) {
  let n = t.find(
      (t) => t.ad_data_token === e.ad_data_token,
    )?.business_agent_target,
    r = e.business_agent_target;
  return n == null
    ? e
    : r == null
      ? { ...e, business_agent_target: n }
      : r.business_agent_conversation_starters != null ||
          !n.business_agent_conversation_starters?.length
        ? e
        : {
            ...e,
            business_agent_target: {
              ...r,
              business_agent_conversation_starters:
                n.business_agent_conversation_starters,
            },
          };
}
function F() {
  return (F = e(() => {}))();
}
function I(e, n) {
  let r = e.get(W);
  return (
    !r.loading &&
    r.enabled &&
    !r.optedOut &&
    (n !== `conversational_pending` || e.get(t, `1250100759`))
  );
}
function L(e, t) {
  return S(t)
    ? A(t)
      ? e.get(G)
        ? j(t)
        : M(t)
      : O(t).length > 0
        ? t
        : null
    : null;
}
function R({
  props: e,
  hasAd: t,
  hasResponse: n,
  hasNoContentResponse: r,
  hasUnsupportedTarget: i,
  hidden: a,
  assistantCompleted: o,
  slotTimedOut: s,
  policy: c,
  pendingPlacement: l = !1,
  pendingEnabled: u = !1,
}) {
  let d = (e) => ({ state: `rejected`, rejectionReason: e });
  if (a || (l && (!u || !e.hasPendingImageGeneration)))
    return { state: `hidden`, rejectionReason: null };
  if (c.loading) return { state: `policy_loading`, rejectionReason: null };
  let f =
    t &&
    e.isImageGenerationTurn &&
    (!o || !e.hasAssistantMessage) &&
    !e.hasCustomAgentMessage &&
    !e.isAsyncCorrection &&
    !e.isSuppressedConversation &&
    c.enabled &&
    c.config?.imageStreamingEnabled === !0 &&
    !c.optedOut;
  return !l && !o && !f
    ? { state: `streaming`, rejectionReason: null }
    : r
      ? { state: `hidden`, rejectionReason: null }
      : n
        ? t
          ? e.hasCustomAgentMessage
            ? d(v.CHATGPT_ADS_PLACEMENT_REJECTION_REASON_CUSTOM_AGENT)
            : e.isAsyncCorrection
              ? d(v.CHATGPT_ADS_PLACEMENT_REJECTION_REASON_ASYNC_CORRECTION)
              : e.isSuppressedConversation || i
                ? d(
                    v.CHATGPT_ADS_PLACEMENT_REJECTION_REASON_UNSUPPORTED_SURFACE,
                  )
                : c.enabled
                  ? !l && !e.hasAssistantMessage && !f
                    ? d(
                        v.CHATGPT_ADS_PLACEMENT_REJECTION_REASON_MISSING_ASSISTANT_MESSAGE,
                      )
                    : !l && s
                      ? d(v.CHATGPT_ADS_PLACEMENT_REJECTION_REASON_LATE_ARRIVAL)
                      : c.optedOut
                        ? d(
                            v.CHATGPT_ADS_PLACEMENT_REJECTION_REASON_ADS_OPT_OUT,
                          )
                        : { state: `render`, rejectionReason: null }
                  : d(v.CHATGPT_ADS_PLACEMENT_REJECTION_REASON_BAZAAR_DISABLED)
          : d(v.CHATGPT_ADS_PLACEMENT_REJECTION_REASON_NON_DISPLAYABLE_CONTENT)
        : { state: s ? `hidden` : `waiting`, rejectionReason: null };
}
function z(e, t) {
  let n = u(e, `1402002035`),
    r = n.get(`web_discard_timeout_after_slot_visibility_ms`, 1500),
    i = typeof r == `number` ? r : Number(r),
    a = t && e.checkGate(`665873859`),
    o = !t && e.checkGate(`912212197`);
  return {
    authenticatedEnabled: a,
    anonymousEnabled: o,
    adsSuppressed: (a || o) && D(e),
    optOutEnabled: e.checkGate(`1613860123`),
    imageStreamingEnabled: n.get(`enable_image_gen_render_while_streaming`, !1),
    visibleTimeoutMs: Number.isFinite(i) && i >= 1500 && i <= 1e4 ? i : 1500,
  };
}
var B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (o(),
      p(),
      m(),
      E(),
      x(),
      y(),
      w(),
      d(),
      a(),
      i(),
      c(),
      (B = s(n, (e, t) => {
        let n = t.get(T, e);
        return n != null && b(n.response) ? L(t, n.response.content) : null;
      })),
      (V = s(n, (e, { get: t }) => {
        let n = t(C, e);
        if (n == null) return null;
        for (let r = n.length - 1; r >= 0; --r) {
          let i = n[r];
          if (t(B, { conversationId: e, userMessageId: i }) != null) return i;
        }
        return null;
      })),
      (H = s(n, (e, { get: t }) =>
        e.placementName === `conversational_pending`
          ? t(C, e.conversationId)?.at(-1) === e.userMessageId &&
            t(B, e) != null
          : t(V, e.conversationId) === e.userMessageId,
      )),
      (U = r(
        n,
        ({ get: e }) => {
          let t = e(_),
            n = e(f);
          return t == null || n.authLoading
            ? null
            : z(t, n.authMethod === `chatgpt`);
        },
        ({ get: e, set: t }) => {
          let n = e(_),
            r = e(f);
          if (n == null) return;
          let i = () => {
            t(r.authLoading ? null : z(n, r.authMethod === `chatgpt`));
          };
          return (n.on(`values_updated`, i), () => n.off(`values_updated`, i));
        },
      )),
      (W = l(n, ({ get: e }) => {
        let t = e(U),
          n = e(f),
          r = n.authMethod === `chatgpt`,
          i = r ? e(h) : null;
        return {
          config: t,
          loading:
            t == null ||
            e(g) ||
            n.authLoading ||
            n.accountLoading ||
            (i != null && i.data == null),
          enabled:
            t != null &&
            !t.adsSuppressed &&
            (r ? t.authenticatedEnabled : t.anonymousEnabled),
          optedOut: t?.optOutEnabled === !0 && i?.data?.freeAdsOptOut === !0,
        };
      })),
      (G = l(n, ({ get: e }) => {
        let n = e(f);
        return (
          !n.authLoading &&
          !n.accountLoading &&
          n.authMethod === `chatgpt` &&
          !e(g) &&
          e(t, `699583893`) &&
          e(t, `199045523`)
        );
      })));
  }))();
}
export {
  R as a,
  I as c,
  k as d,
  F as f,
  B as i,
  H as l,
  W as n,
  L as o,
  G as r,
  K as s,
  U as t,
  O as u,
};
//# sourceMappingURL=placement-policy-228a34131515.js.map
