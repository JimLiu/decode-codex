import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $St as n,
  Ldn as r,
  QMt as i,
  ZRt as a,
  nMt as o,
  nzt as s,
  oA as c,
  oMt as l,
  sA as u,
  tNt as d,
  udn as f,
} from "./app-shared-122c56612a72.js";
import {
  Akn as p,
  Ds as ee,
  Es as m,
  Kkn as h,
  Ts as g,
  Wxn as _,
  Ywn as te,
  ks as v,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as y,
  c as b,
  f as ne,
  i as re,
  l as ie,
  n as x,
  o as ae,
  s as oe,
  t as S,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as se, r as ce, t as le } from "./engagement-54cf2eb47ec4.js";
var C, w, T, E, D, O, ue, k, de, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    ((C = (function (e) {
      return (
        (e.CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_UNSPECIFIED = `CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_UNSPECIFIED`),
        (e.CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_CLICKED = `CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_CLICKED`),
        (e.CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_SHOWN = `CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_SHOWN`),
        (e.CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_SAVED = `CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_SAVED`),
        (e.CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_UNSAVED = `CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_UNSAVED`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (w = (function (e) {
        return (
          (e.CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_UNSPECIFIED = `CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_UNSPECIFIED`),
          (e.CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_OFFER_CLICKED = `CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_OFFER_CLICKED`),
          (e.CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_OFFER_SHOWN = `CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_OFFER_SHOWN`),
          (e.CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_OFFER_LIST_SHOWN = `CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_OFFER_LIST_SHOWN`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (T = (function (e) {
        return (
          (e.CHATGPT_PRODUCT_SIDEBAR_ENTITY_SOURCE_UNSPECIFIED = `CHATGPT_PRODUCT_SIDEBAR_ENTITY_SOURCE_UNSPECIFIED`),
          (e.CHATGPT_PRODUCT_SIDEBAR_ENTITY_SOURCE_ENRICHED = `CHATGPT_PRODUCT_SIDEBAR_ENTITY_SOURCE_ENRICHED`),
          (e.CHATGPT_PRODUCT_SIDEBAR_ENTITY_SOURCE_SOURCE_CATALOG = `CHATGPT_PRODUCT_SIDEBAR_ENTITY_SOURCE_SOURCE_CATALOG`),
          (e.UNRECOGNIZED = `UNRECOGNIZED`),
          e
        );
      })({})),
      (E = {
        $type: `protobuf_analytics_events.v1.ChatgptProductInteractionEvent`,
      }),
      (D = {
        $type: `protobuf_analytics_events.v1.ChatgptProductClickedEvent`,
      }),
      (O = { $type: `protobuf_analytics_events.v1.ChatgptProductShownEvent` }),
      (ue = {
        $type: `protobuf_analytics_events.v1.ChatgptProductGroupClickedEvent`,
      }),
      (k = {
        $type: `protobuf_analytics_events.v1.ChatgptProductGroupShownEvent`,
      }),
      (de = {
        $type: `protobuf_analytics_events.v1.ChatgptSingleProductClickedEvent`,
      }),
      (A = {
        $type: `protobuf_analytics_events.v1.ChatgptSingleProductShownEvent`,
      }),
      (j = {
        $type: `protobuf_analytics_events.v1.ChatgptProductOfferInteractionEvent`,
      }),
      (M = {
        $type: `protobuf_analytics_events.v1.ChatgptProductOfferClickedEvent`,
      }),
      (N = {
        $type: `protobuf_analytics_events.v1.ChatgptProductOfferShownEvent`,
      }),
      (P = {
        $type: `protobuf_analytics_events.v1.ChatgptProductOfferListShownEvent`,
      }),
      (F = {
        $type: `protobuf_analytics_events.v1.ChatgptProductSidebarEntityLoaded`,
      }));
  }))();
}
function L(e, t, n, r) {
  let i = e.get(s);
  i.isChatgptBrowserReplacement &&
    i.logEventWithStatsig?.(t, n, void 0, r == null ? void 0 : { eventId: r });
}
function R(e, t, n, r, i, a) {
  let o = e.get(s);
  if (
    !o.isChatgptBrowserReplacement ||
    t.messageId == null ||
    t.messageId.startsWith(`WEB:`)
  )
    return;
  let c = e.get(p, t.conversationId),
    l = { message_id: t.messageId, type: r };
  c != null && (l.conversation_id = c);
  for (let [e, n] of Object.entries(i))
    e.includes(`checkout`) ||
      e === `had_buy_button` ||
      (t.shouldBlockExternalEgress && /(?:^|_)url$/.test(e)) ||
      (l[e] =
        [`section_index`, `product_index`, `offer_index`].includes(e) &&
        n !== void 0
          ? String(Number(n) + 1)
          : String(n));
  n === `link_action` ? o.logShoppingLinkAction?.(l) : L(e, n, l, a);
}
function z(e, t, r, i, a, o, s = `response`, c) {
  if (r == null && s !== `shopping_browse`) return;
  let l =
      s === `response` && (r?.type === `product` || r?.render_as === `table`),
    u = s === `response` && r?.type === `product_entity` && !l,
    d = {
      content_reference_start_index: s === `shopping_browse` ? 0 : r?.start_idx,
      ...n(i.analytics_meta),
      product_id: i.id,
      product_event_uuid: i.product_event_uuid,
    };
  l
    ? (Object.assign(d, {
        content_reference_end_index: r?.end_idx,
        message_id: t.messageId,
        conversation_id: e.get(p, t.conversationId) ?? void 0,
        product_url: i.url,
        render_as: r?.render_as,
        price: i.price,
        product_name: i.title,
        merchant_name: i.merchants,
      }),
      r?.render_as === `block` &&
        (d.rich_product_variant = `block_rich_product`))
    : u
      ? (d.has_popular_tag =
          i.popularity_metadata?.product_tags?.includes(`popular`) ?? !1)
      : (Object.assign(d, {
          product_index: a,
          product_title: i.title,
          product_url: i.url,
        }),
        s === `shopping_browse`
          ? ((d.action = `browse_product_${o}`),
            (d.content_reference_start_index = 0))
          : r?.type === `explore_more` && (d.action = `preview_product_${o}`));
  let f = l
      ? {
          shown: `chatgpt_shopping_content_reference_shown`,
          clicked: `chatgpt_shopping_content_reference_clicked`,
        }
      : {
          shown: `search_content_reference_shown`,
          clicked: `search_content_reference_clicked`,
        },
    ee = s === `shopping_browse` ? `products` : String(r?.type);
  R(e, t, f[o], l ? `product` : ee, d, c);
}
function fe(e, t, r, i, a, o, s) {
  let c = t.productReference;
  if (c == null) return;
  let l = !s && (c.type === `product` || c.render_as === `table`),
    u = !s && c.type === `product_entity` && !l,
    d = `product_carousel`;
  s
    ? (d = `product_offer`)
    : l
      ? (d =
          c.render_as === `block` ? `block_product_entity` : `shopping_product`)
      : u
        ? (d = `product_entity`)
        : c.type === `explore_more` && (d = `explore_more_product`);
  let f = {
    action: a,
    link_type: d,
    content_reference_start_index: s ? 0 : c.start_idx,
  };
  (s || (f.section_location = `response`),
    l || Object.assign(f, n(r.analytics_meta)),
    Object.assign(f, {
      product_id: r.id,
      product_event_uuid: r.product_event_uuid,
      url: o,
    }),
    l
      ? ((f.content_reference_end_index = c.end_idx),
        (f.render_as = c.render_as),
        c.render_as === `block` &&
          (f.rich_product_variant = `block_rich_product`))
      : u
        ? (f.has_popular_tag =
            r.popularity_metadata?.product_tags?.includes(`popular`) ?? !1)
        : ((f.product_index = i),
          (f.product_title = r.title),
          (f.product_url = r.url)));
  let p = s ? `products` : String(c.type);
  R(e, t, `link_action`, l ? `product` : p, f);
}
function B() {
  return (B = e(() => {
    (a(), _());
  }))();
}
function V(e, n, r, i, a, o) {
  if (n == null || r == null || !H(r)) {
    o?.(void 0);
    return;
  }
  let c = n.contentReferences.indexOf(r),
    l = n.contentReferenceMessageIds?.[c] ?? n.messageId;
  if (l == null || l.startsWith(`WEB:`)) return;
  let u = te(i.analytics_meta),
    d = (e) => (u != null && Object.hasOwn(u, e) ? String(u[e]) : void 0),
    f = d(`action`),
    h = new Map([
      [`show`, g.CHATGPT_CONTENT_REFERENCE_ACTION_SHOW],
      [`click`, g.CHATGPT_CONTENT_REFERENCE_ACTION_CLICK],
      [`hover`, g.CHATGPT_CONTENT_REFERENCE_ACTION_HOVER],
    ]),
    _ = d(`type`) ?? r.type,
    v =
      (a === m.CHATGPT_CONTENT_REFERENCE_EVENT_TYPE_SEARCH_REFERENCE_SHOWN &&
        [`product`, `products`, `product_entity`].includes(_) &&
        !n.shouldBlockExternalEgress &&
        (d(`offer_url`) || i.url || d(`site_url`) || d(`merchant_url`))) ||
      void 0,
    y =
      a === m.CHATGPT_CONTENT_REFERENCE_EVENT_TYPE_SEARCH_REFERENCE_SHOWN
        ? `search_content_reference_shown`
        : `search_content_reference_clicked`;
  t(
    e,
    ee,
    {
      eventType: a,
      legacyStatsigEventName: e.get(s).isChatgptBrowserReplacement ? y : void 0,
      action: h.get(f ?? ``),
      conversationId:
        d(`conversation_id`) ?? e.get(p, n.conversationId) ?? void 0,
      messageId: d(`message_id`) ?? l,
      contentReferenceType: _,
      ...(v === void 0 ? {} : { url: v }),
      category: d(`category`),
      ctaType: d(`cta_type`),
      linkType: d(`link_type`),
      widgetName: d(`widget_name`),
      businessId: d(`business_id`),
      sectionLocation: d(`section_location`),
      followupSource: d(`followup_source`),
    },
    void 0,
    o,
  );
}
function pe(e, t, n, r, i, a, o, s) {
  if (
    t == null ||
    n == null ||
    r == null ||
    (!H(r) && r.type !== `product` && r.type !== `product_entity`) ||
    n.trackShownImpressions === !1
  )
    return;
  let c = n.contentReferences.indexOf(r),
    l = n.contentReferenceMessageIds?.[c] ?? n.messageId;
  if (l == null || l.startsWith(`WEB:`)) return;
  let u = JSON.stringify([
      l,
      r.start_idx,
      r.type,
      i.id,
      ...(r.type === `product_entity`
        ? []
        : [i.analytics_meta, i.product_event_uuid, i.title, i.url, a]),
    ]),
    d = () => {
      o.has(u) ||
        (o.add(u),
        s?.(),
        V(
          e,
          n,
          r,
          i,
          m.CHATGPT_CONTENT_REFERENCE_EVENT_TYPE_SEARCH_REFERENCE_SHOWN,
          (t) => z(e, { ...n, messageId: l }, r, i, a, `shown`, `response`, t),
        ));
    };
  if (typeof IntersectionObserver > `u`) {
    (r.type === `product_entity` || r.type === `product`) && d();
    return;
  }
  let f = new IntersectionObserver(
    (e) => {
      e.some((e) => e.isIntersecting) && d();
    },
    {
      threshold:
        r.type === `product_entity` ||
        r.type === `product` ||
        (r.inline_carousel === !0 &&
          Array.isArray(r.products) &&
          r.products.length === 1)
          ? 0
          : 0.5,
    },
  );
  return (f.observe(t), () => f.disconnect());
}
function H(e) {
  return (
    e.type === `products` ||
    e.type === `product_group` ||
    (e.type === `product_entity` && e.render_as !== `table`) ||
    e.type === `explore_more`
  );
}
function U() {
  return (U = e(() => {
    (v(), a(), _(), B());
  }))();
}
function W(e, t, i) {
  let a = i.productReference,
    s = i.messageId,
    c = s == null ? void 0 : e.get(h, i.conversationId)?.[s]?.message,
    l = n(c?.metadata?.model_dil),
    u = r().safeParse(a?.start_idx),
    d = u.success ? o(u.data) : void 0,
    f = [t.id, t.product_id]
      .find((e) => typeof e == `string` && e.trim() !== ``)
      ?.trim();
  return {
    conversationId: e.get(p, i.conversationId) ?? void 0,
    messageId: s,
    assistantMessageId: s,
    turnOrdinal: le(e, i.conversationId, s),
    contentReferenceStartIndex: d,
    contentReferenceType: G(a),
    isGenui:
      n(l?.dil)?.type != null ||
      c?.metadata?.model_dil_v2 != null ||
      c?.metadata?.genui_refresh != null,
    entityId: f,
    parentContext: {
      entityId: f,
      entityCategory: `product`,
      contentReferenceStartIndex: d,
      messageId: s,
    },
  };
}
function G(e) {
  switch (e?.type) {
    case `product`:
      return e.render_as === `hero`
        ? `hero_product_entity`
        : e.render_as === `block`
          ? `rich_product_entity`
          : `product_entity`;
    case `product_entity`:
      return e.render_as === `table`
        ? `comparison_table_product_entity`
        : `product_entity`;
    case `explore_more`:
      return `products`;
    case `products`:
    case `product_group`:
      return e.type;
    default:
      return;
  }
}
function K(e, t, n) {
  if (t == null) return !1;
  let r = n == null ? -1 : t.contentReferences.indexOf(n),
    i = t.contentReferenceMessageIds?.[r] ?? t.messageId;
  return (
    i != null &&
    e.get(h, t.conversationId)?.[i]?.message?.metadata?.mercury_message === !0
  );
}
function q(
  e,
  n,
  r,
  i,
  a,
  c = r.productEngagementSurfaceLocation ===
  x.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SHOPPING_BROWSE
    ? `shopping_browse`
    : `response`,
) {
  if (e.get(s).isChatgptBrowserReplacement) {
    let t =
      c === `shopping_browse`
        ? { type: `products`, start_idx: 0 }
        : r.productReference;
    V(
      e,
      r,
      t,
      n,
      m.CHATGPT_CONTENT_REFERENCE_EVENT_TYPE_SEARCH_REFERENCE_CLICKED,
      (a) => z(e, r, t, n, i, `clicked`, c, a),
    );
  }
  let { entityId: l, parentContext: u, ...d } = W(e, n, r);
  (a instanceof Element ? a.closest(`img`) : null) != null && c === `response`
    ? t(e, y, {
        ...d,
        actionType: S.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
        surfaceLocation: x.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
        imageAffordance: ae.CHATGPT_IMAGE_AFFORDANCE_IMAGE_GROUP_TILE,
        imageIndex: o(i ?? 0),
        parentContext: u,
        tags: [],
      })
    : ce(e, {
        ...d,
        conversationId: r.conversationId,
        contentReferenceType: d.contentReferenceType ?? `unrecognized`,
        actionType: S.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
        surfaceLocation:
          c === `shopping_browse`
            ? x.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SHOPPING_BROWSE
            : x.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
        entityAffordance: re.CHATGPT_ENTITY_AFFORDANCE_PRODUCT_CARD,
        entityId: l,
        entityCategory: `product`,
      });
}
function J(e, n, r, i, a, o, s, c, l) {
  if (r.productReference == null) return;
  let { entityId: u, ...d } = W(e, n, r),
    f =
      r.productReference?.render_as === `table`
        ? `product`
        : r.productReference?.type;
  (t(e, oe, {
    ...d,
    contentReferenceType: c ?? (typeof f == `string` ? f : void 0),
    actionType: a,
    surfaceLocation: s,
    linkType: ie.CHATGPT_LINK_TYPE_PRODUCT_OFFER,
    linkAffordance: o,
    url: r.shouldBlockExternalEgress ? void 0 : i,
  }),
    s !== x.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR &&
      fe(
        e,
        r,
        n,
        l,
        a === S.CHATGPT_ENGAGEMENT_ACTION_TYPE_SHOWN ? `show` : `click`,
        i,
        s === x.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SHOPPING_BROWSE,
      ));
}
function me(e, t, n, r = x.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE, i) {
  if (
    n.productReference?.type === `product` &&
    n.productReference.render_as === `hero` &&
    !K(e, n, n.productReference)
  )
    return;
  let a =
    e.get(d)?.getLayer(`2128165686`).get(`disable_pdp_for_direct_link`, !1) ??
    !1;
  if (!a && t.offers != null) return;
  let o =
    (a
      ? (t.offers?.find((e) => e.available === !0 && e.url?.trim()) ??
        t.offers?.find((e) => e.url?.trim()))
      : void 0
    )?.url?.trim() || t.url?.trim();
  o &&
    J(
      e,
      t,
      n,
      o,
      S.CHATGPT_ENGAGEMENT_ACTION_TYPE_SHOWN,
      n.productReference?.type === `product_entity` &&
        n.productReference.render_as !== `table`
        ? b.CHATGPT_LINK_AFFORDANCE_TEXT
        : b.CHATGPT_LINK_AFFORDANCE_CARD,
      r,
      void 0,
      i,
    );
}
function he(e, t, n, r, i, a) {
  (q(e, t, n, r, i),
    J(
      e,
      t,
      n,
      a,
      S.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
      n.productReference?.type === `product_entity` &&
        n.productReference.render_as !== `table`
        ? b.CHATGPT_LINK_AFFORDANCE_TEXT
        : b.CHATGPT_LINK_AFFORDANCE_CARD,
      x.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
      void 0,
      r,
    ));
}
function Y() {
  return (Y = e(() => {
    (v(), ne(), l(), f(), a(), i(), U(), _(), se(), B());
  }))();
}
function ge(e, t, n, r) {
  let { count: i, hist: a } = e.get(c),
    o = _e(t, n);
  i(`shopping`, r === `shown` ? `products_shown` : `products_clicked`, o);
  let s = Z(t.price);
  s != null &&
    a(
      `shopping`,
      r === `shown` ? `product_cited_price` : `product_clicked_price`,
      o,
      s,
    );
}
function X(e, t, n, r, i, a) {
  let { count: o, hist: s } = e.get(c),
    l = _e(t, n);
  if (r === `list_shown`)
    (o(`shopping`, `offer_lists_shown`, l),
      i > 0 && o(`shopping`, `offers_shown`, l, i));
  else if (r === `shown`) o(`shopping`, `offer_cards_shown`, l);
  else {
    o(`shopping`, `offers_clicked`, l);
    let e = Z(a?.price);
    e != null && s(`shopping`, `offer_clicked_price`, l, e);
  }
}
function _e(e, t) {
  return {
    content_reference_type: t,
    product_provider: e.metadata_sources?.[0] ?? `unknown`,
    has_popular_tag: e.popularity_metadata?.product_tags?.includes(`popular`)
      ? `true`
      : `false`,
  };
}
function Z(e) {
  let t = e?.replaceAll(`,`, ``).match(/\d+(?:\.\d+)?/);
  if (t == null) return;
  let n = Number(t[0]);
  return Number.isFinite(n) ? n : void 0;
}
function Q() {
  return (Q = e(() => {
    u();
  }))();
}
function ve(e, t, n, r, i = !0, a) {
  let o = a?.reference == null ? n : { ...n, productReference: a.reference };
  (a?.url == null
    ? q(e, t, o, r, a?.target ?? null, a?.surfaceLocation)
    : he(e, t, o, r, a.target, a.url),
    i &&
      (e.get(s).isChatgptBrowserReplacement ||
        V(
          e,
          n,
          n.productReference,
          t,
          m.CHATGPT_CONTENT_REFERENCE_EVENT_TYPE_SEARCH_REFERENCE_CLICKED,
        ),
      Ce(e, t, n, r, C.CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_CLICKED)));
}
function ye(e, t, n, r, i, a, o) {
  if (t == null || n == null || r == null || n.trackShownImpressions === !1)
    return;
  let s = n.contentReferences.indexOf(r),
    c = n.contentReferenceMessageIds?.[s] ?? n.messageId;
  if (c == null || c.startsWith(`WEB:`)) return;
  let l = {
      ...n,
      messageId: c,
      productReference:
        r.type === `product_entity` && t.closest(`th`) != null
          ? { ...r, render_as: `table` }
          : r,
    },
    u = () => {
      Ce(e, i, l, a, C.CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_SHOWN);
    },
    d = r.type === `product` || r.type === `product_entity`,
    f =
      d ||
      r.type === `explore_more` ||
      ((r.type === `products` || r.type === `product_group`) &&
        r.inline_carousel === !0 &&
        Array.isArray(r.products) &&
        r.products.length === 1);
  if (f) {
    let e = JSON.stringify([
      `product-shown`,
      c,
      r.start_idx,
      d ? void 0 : i.id,
      d ? void 0 : a,
    ]);
    o.has(e) || (o.add(e), u());
  }
  return pe(e, t, l, l.productReference, i, a, o, () => {
    (f || u(), me(e, i, l, void 0, a));
  });
}
function be(e, n, r, i, a, o) {
  let s = {
    ...$(e, n, r),
    offerIndex: a,
    offerCount: o,
    offerUrl: i.url ?? void 0,
    offerMerchantName: i.merchant_name ?? void 0,
  };
  (r.productReference != null &&
    X(e, n, s.contentReferenceType ?? `unrecognized`, `clicked`, o, i),
    t(e, M, s),
    t(e, j, {
      ...s,
      type: w.CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_OFFER_CLICKED,
    }));
}
function xe(e, n, r, i, a, o) {
  let s = {
    ...$(e, n, r),
    offerIndex: a,
    offerCount: o,
    offerUrl: i.url ?? void 0,
    offerMerchantName: i.merchant_name ?? void 0,
  };
  (r.productReference != null &&
    X(e, n, s.contentReferenceType ?? `unrecognized`, `shown`, o, i),
    t(e, N, s),
    t(e, j, {
      ...s,
      type: w.CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_OFFER_SHOWN,
    }));
}
function Se(e, n, r, i) {
  let { hasPopularTag: a, ...o } = $(e, n, r),
    s = { ...o, offerCount: i };
  (r.productReference != null &&
    X(e, n, s.contentReferenceType ?? `unrecognized`, `list_shown`, i),
    t(e, P, s),
    t(e, j, {
      ...s,
      hasPopularTag: a,
      type: w.CHATGPT_PRODUCT_OFFER_INTERACTION_EVENT_TYPE_OFFER_LIST_SHOWN,
    }));
}
function Ce(e, n, r, i, a) {
  let { hasPopularTag: o, ...s } = we(e, n, r),
    c = { ...s, productIndex: i },
    l = a === C.CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_CLICKED;
  (c.contentReferenceType === `products` ||
  c.contentReferenceType === `product_group`
    ? t(e, l ? ue : k, c)
    : c.contentReferenceType !== `unrecognized` && t(e, l ? de : A, c),
    r.productReference != null &&
      ge(
        e,
        n,
        c.contentReferenceType ?? `unrecognized`,
        l ? `clicked` : `shown`,
      ));
  let u = { ...c, hasPopularTag: o, productProvider: n.metadata_sources?.[0] };
  (t(e, l ? D : O, u), t(e, E, { ...u, type: a }));
}
function $(e, t, n) {
  let r = `unrecognized`;
  switch (n.productReference?.type) {
    case `product`:
    case `product_entity`:
      r = `product_entity`;
      break;
    case `products`:
    case `product_group`:
    case `explore_more`:
      r = `products`;
  }
  return { ...we(e, t, n), contentReferenceType: r };
}
function we(e, t, n) {
  let i = G(n.productReference) ?? `unrecognized`,
    a = r().safeParse(n.productReference?.start_idx);
  return {
    conversationId: e.get(p, n.conversationId) ?? void 0,
    messageId: n.messageId,
    contentReferenceType: i,
    contentReferenceId:
      n.messageId && a.success ? `${n.messageId}-${a.data}` : void 0,
    productId: t.id ?? void 0,
    productEventUuid: t.product_event_uuid ?? void 0,
    productUrl: t.url ?? void 0,
    productTitle: t.title,
    productHostname:
      t.url && URL.canParse(t.url) ? new URL(t.url).hostname : void 0,
    productMerchants: t.merchants ?? void 0,
    hasPopularTag:
      t.popularity_metadata?.product_tags?.includes(`popular`) ?? !1,
  };
}
function Te() {
  return (Te = e(() => {
    (v(), I(), f(), a(), Y(), Q(), U(), _());
  }))();
}
export {
  O as C,
  I as E,
  C as S,
  T,
  L as _,
  xe as a,
  k as b,
  ge as c,
  K as d,
  J as f,
  B as g,
  V as h,
  Se as i,
  W as l,
  U as m,
  ve as n,
  ye as o,
  me as p,
  be as r,
  Q as s,
  Te as t,
  Y as u,
  R as v,
  F as w,
  E as x,
  z as y,
};
//# sourceMappingURL=chatgpt-product-analytics-ab2a5be7c53f.js.map
