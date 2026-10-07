const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-458e1857d537.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./report-dialog-4e05cdbf5f1f.js",
      "./merchant-5871a20420c8.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  $St as r,
  $un as i,
  AE as a,
  B7t as o,
  Bg as s,
  Bvt as c,
  D$ as l,
  FE as u,
  GJt as d,
  Gvt as f,
  HMt as p,
  Hpt as m,
  IE as h,
  KJt as g,
  ME as _,
  Nin as v,
  O5t as y,
  Oin as b,
  P$ as x,
  P4 as S,
  PE as C,
  QMt as w,
  QT as ee,
  Qun as T,
  RM as E,
  Rin as te,
  Sin as ne,
  TE as re,
  UPt as D,
  UT as O,
  Upt as k,
  WMt as ie,
  WT as ae,
  XT as oe,
  Xet as A,
  YMt as j,
  YPt as M,
  Z4 as se,
  ZMt as N,
  ZRt as P,
  _7t as F,
  a3 as I,
  c6 as L,
  cC as R,
  cdn as z,
  cfn as B,
  ckt as V,
  d6 as ce,
  eln as H,
  ett as U,
  f6 as le,
  f7t as W,
  ikt as G,
  l6 as ue,
  ldn as de,
  m7t as fe,
  mkt as K,
  nE as pe,
  nMt as me,
  nzt as he,
  o6 as ge,
  oC as _e,
  oMt as ve,
  pC as ye,
  qet as be,
  rE as xe,
  s6 as Se,
  sfn as q,
  t8 as Ce,
  uet as we,
  vYt as Te,
  vtt as J,
  wE as Ee,
  zM as De,
  zg as Oe,
} from "./app-shared-122c56612a72.js";
import {
  Akn as ke,
  Br as Ae,
  Ckn as je,
  FO as Me,
  Is as Ne,
  JOn as Pe,
  Ls as Fe,
  Ma as Ie,
  N2 as Le,
  Na as Re,
  Ovn as ze,
  P2 as Be,
  PO as Ve,
  Wxn as He,
  XOn as Ue,
  YOn as We,
  _kn as Ge,
  aTn as Ke,
  fF as qe,
  kvn as Je,
  mo as Ye,
  nTn as Xe,
  po as Ze,
  rTn as Qe,
  uF as $e,
  ykn as et,
  zr as tt,
} from "./app-initial-69cd8dbddec5.js";
import { ns as nt, ts as rt } from "./app-primary-1a9a7a89414a.js";
import { n as it, r as at } from "./chatgpt-ecosystem-widget-3680ccf27680.js";
import {
  a as ot,
  c as st,
  f as ct,
  i as lt,
  l as ut,
  n as dt,
  o as ft,
  r as pt,
  s as mt,
  t as ht,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import {
  n as gt,
  r as _t,
} from "./chatgpt-ecosystem-widget-launch-4c14224201e0.js";
import {
  n as vt,
  t as yt,
} from "./use-ecosystem-widget-launch-f5afeab9495b.js";
import {
  a as bt,
  i as xt,
  n as St,
  r as Ct,
} from "./library-view-original-chat-menu-item-7bd3483a83fa.js";
import { n as wt, t as Tt } from "./entity-sheet-header-24163a1f2132.js";
import { n as Et, t as Dt } from "./entity-share-button-84a6728e26fb.js";
import {
  E as Ot,
  T as kt,
  _ as At,
  a as jt,
  f as Mt,
  g as Nt,
  i as Pt,
  l as Ft,
  r as It,
  t as Lt,
  u as Rt,
  v as zt,
  w as Bt,
} from "./chatgpt-product-analytics-ab2a5be7c53f.js";
import { n as Vt, t as Ht } from "./product-favorite-action-15aed3d0aeb6.js";
import {
  n as Ut,
  r as Wt,
  t as Gt,
} from "./chatgpt_shopping_interaction-cce25baa62be.js";
import { d as Kt, l as qt } from "./details-cache-29735f8173da.js";
import {
  C as Jt,
  E as Yt,
  S as Xt,
  x as Zt,
} from "./virtual_try_on-cdaa68f9a995.js";
import { i as Qt, n as $t, r as en, t as tn } from "./action-ca70fb9cebbb.js";
import { t as nn } from "./merchant-5871a20420c8.js";
function rn(e, t, i, a, o, s, c) {
  if (i.productReference == null) return;
  let l = {
    CHATGPT_SHOPPING_INTERACTION_ACTION_SIDEBAR_SHOWN: `product_sidebar_shown`,
    CHATGPT_SHOPPING_INTERACTION_ACTION_DETAIL_SHOWN: `product_detail_shown`,
    CHATGPT_SHOPPING_INTERACTION_ACTION_OFFERS_SHOWN: `product_offers_shown`,
    CHATGPT_SHOPPING_INTERACTION_ACTION_OFFER_CLICKED: `product_offer_clicked`,
  }[a];
  n(
    e,
    Gt,
    {
      action: a,
      legacyStatsigEventName: e.get(he).isChatgptBrowserReplacement
        ? l
        : void 0,
      conversationId: e.get(ke, i.conversationId) ?? void 0,
      messageId: i.messageId,
      productId: t.id ?? void 0,
      interactionSource: i.productDetailsInteractionSource,
      offerCount: o == null ? void 0 : me(o),
      offerIndex: s == null ? void 0 : me(s + 1),
    },
    void 0,
    (n) => {
      (c?.(n),
        a === Ut.CHATGPT_SHOPPING_INTERACTION_ACTION_SIDEBAR_SHOWN &&
          on(e, t, i, `shown`, n),
        a === Ut.CHATGPT_SHOPPING_INTERACTION_ACTION_DETAIL_SHOWN &&
          zt(
            e,
            i,
            `product_detail_shown`,
            `product_entity`,
            {
              ...r(t.analytics_meta),
              interaction_source: i.productDetailsInteractionSource,
              product_id: t.id,
              product_event_uuid: t.product_event_uuid,
              product_url: t.url,
              has_popular_tag:
                t.popularity_metadata?.product_tags?.includes(`popular`) ?? !1,
            },
            n,
          ));
    },
  );
}
function an(e, t, i) {
  if (i.productReference == null) return;
  let a = i.productReference.start_idx;
  n(
    e,
    Bt,
    {
      productId: t.id ?? void 0,
      productEventUuid: t.product_event_uuid ?? void 0,
      productProvider: t.metadata_sources?.[0],
      messageId: i.messageId,
      conversationId: e.get(ke, i.conversationId) ?? void 0,
      contentReferenceId:
        i.messageId != null && typeof a == `number`
          ? `${i.messageId}-${a}`
          : void 0,
      source: kt.CHATGPT_PRODUCT_SIDEBAR_ENTITY_SOURCE_ENRICHED,
    },
    void 0,
    (n) => {
      zt(
        e,
        i,
        `product_sidebar_entity_loaded`,
        `product_entity`,
        { ...r(t.analytics_meta), product_event_uuid: t.product_event_uuid },
        n,
      );
    },
  );
}
function on(e, t, n, r, i) {
  if (n.productReference == null) return;
  let a = e.get(ke, n.conversationId),
    o = { product_index: String((n.productDetailsProductIndex ?? 0) + 1) };
  (a != null && (o.conversation_id = a),
    n.messageId != null && (o.message_id = n.messageId),
    t.id != null && (o.product_id = t.id),
    typeof n.productReference.start_idx == `number` &&
      (o.content_reference_start_index = n.productReference.start_idx),
    r === `shown` &&
      (t.url != null && !n.shouldBlockExternalEgress && (o.product_url = t.url),
      n.productDetailsInteractionSource != null &&
        (o.interaction_source = n.productDetailsInteractionSource)),
    At(
      e,
      r === `shown` ? `product_sidebar_shown` : `product_sidebar_closed`,
      o,
      i,
    ));
}
function sn(e, t, n, i) {
  if (n.productReference == null) return;
  let a = i.filter((e) => e.available).length,
    o = {
      ...r(t.analytics_meta),
      product_event_uuid: t.product_event_uuid,
      interaction_source: n.productDetailsInteractionSource,
      has_popular_tag:
        t.popularity_metadata?.product_tags?.includes(`popular`) ?? !1,
    };
  (rn(
    e,
    t,
    n,
    Ut.CHATGPT_SHOPPING_INTERACTION_ACTION_OFFERS_SHOWN,
    i.length,
    void 0,
    (r) => {
      zt(
        e,
        n,
        `product_offers_shown`,
        `product_entity`,
        { ...o, total_count: i.length, available_count: a, source: t.provider },
        r,
      );
    },
  ),
    zt(e, n, `product_detail`, `product_entity`, {
      ...o,
      action: `updated`,
      offers_count: a,
    }));
}
function cn(e, t, n, i, a, o, s) {
  if (n.productReference == null) return;
  let c = r(i.debug_info),
    l = {
      content_reference_start_index: n.productReference.start_idx,
      product_index: n.productDetailsProductIndex ?? 0,
      ...r(t.analytics_meta),
      product_id: t.id,
      product_event_uuid: t.product_event_uuid,
      product_url: t.url,
      action: s,
      offer_index: a,
      merchant_name: i.merchant_name,
      price: i.price?.toString(),
      feed_id: c?.feed_id,
      has_popular_tag:
        t.popularity_metadata?.product_tags?.includes(`popular`) ?? !1,
    };
  s === `open_site_clicked` &&
    rn(
      e,
      t,
      n,
      Ut.CHATGPT_SHOPPING_INTERACTION_ACTION_OFFER_CLICKED,
      o,
      a,
      (r) => {
        zt(
          e,
          n,
          `product_offer_clicked`,
          `product_entity`,
          {
            ...l,
            interaction_source: n.productDetailsInteractionSource,
            offer_url: i.url,
            offers_count: o,
            source: t.provider,
          },
          r,
        );
      },
    );
  let u = {
    ...l,
    section: `product_detail`,
    section_location: `sidebar`,
    section_index: a,
    source: c?.source,
  };
  (s === `open_site_clicked` &&
    ((u.interaction_source = n.productDetailsInteractionSource),
    (u.site_url = i.url)),
    zt(e, n, `product_offer`, `product_entity`, u),
    zt(e, n, `link_action`, `product_entity`, {
      action: s === `shown` ? `show` : `click`,
      link_type: `product_offer`,
      section_location: `sidebar`,
      content_reference_start_index: n.productReference.start_idx,
      product_index: n.productDetailsProductIndex ?? 0,
      offer_index: a,
      interaction_source: n.productDetailsInteractionSource,
      product_id: t.id,
      product_event_uuid: t.product_event_uuid,
      merchant_name: i.merchant_name,
      url: i.url,
    }));
}
function ln() {
  return (ln = e(() => {
    (Ot(), Wt(), ve(), He(), Nt(), P());
  }))();
}
function un(e) {
  let t = (0, fn.c)(22),
    { products: r, parentProduct: i, onSelectProduct: a, onBrowse: o } = e,
    s = fe(d),
    c = Ye(),
    l = j(`2128165686`),
    u;
  t[0] === l
    ? (u = t[1])
    : ((u = l.get(`browse_enabled`, !1)), (t[0] = l), (t[1] = u));
  let f = u;
  if (r.length === 0) return null;
  let p;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, mn.jsx)(v, {
        id: `shopping.productDetails.exploreMore`,
        defaultMessage: `Explore more`,
        description: `Heading above related products in the product details panel. When clickable, opens all shopping results for the source answer.`,
      })),
      (t[2] = p))
    : (p = t[2]);
  let m = p,
    h;
  t[3] !== f || t[4] !== o
    ? ((h = (0, mn.jsx)(`h3`, {
        className: `mb-4 text-[18px] leading-[26px] font-medium text-default`,
        children:
          f && o != null
            ? (0, mn.jsxs)(_, {
                color: `ghostMuted`,
                size: `inline`,
                type: `button`,
                onClick: o,
                children: [m, (0, mn.jsx)(ue, {})],
              })
            : m,
      })),
      (t[3] = f),
      (t[4] = o),
      (t[5] = h))
    : (h = t[5]);
  let g;
  if (t[6] !== c || t[7] !== a || t[8] !== i || t[9] !== r || t[10] !== s) {
    let e;
    (t[12] !== c || t[13] !== a || t[14] !== i || t[15] !== s
      ? ((e = (e) =>
          (0, mn.jsx)(
            `button`,
            {
              className: `group min-w-0 cursor-interaction self-start text-start focus-visible:ring-2 focus-visible:ring-ring`,
              type: `button`,
              onClick: () => {
                if (c?.productReference != null) {
                  let { entityId: t, ...r } = Ft(s, i, c);
                  n(s, pt, {
                    ...r,
                    actionType: ht.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
                    surfaceLocation:
                      dt.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR,
                    entityAffordance: lt.CHATGPT_ENTITY_AFFORDANCE_PRODUCT_CARD,
                    entityId: e.id?.trim() || void 0,
                    entityCategory: `product`,
                    contentReferenceType: `product_entity`,
                  });
                }
                a(e);
              },
              children: (0, mn.jsx)(dn, { product: e }),
            },
            e.id ?? e.url ?? e.title,
          )),
        (t[12] = c),
        (t[13] = a),
        (t[14] = i),
        (t[15] = s),
        (t[16] = e))
      : (e = t[16]),
      (g = r.map(e)),
      (t[6] = c),
      (t[7] = a),
      (t[8] = i),
      (t[9] = r),
      (t[10] = s),
      (t[11] = g));
  } else g = t[11];
  let y;
  t[17] === g
    ? (y = t[18])
    : ((y = (0, mn.jsx)(`div`, {
        className: `grid grid-cols-2 items-start gap-x-2 gap-y-4`,
        children: g,
      })),
      (t[17] = g),
      (t[18] = y));
  let b;
  return (
    t[19] !== h || t[20] !== y
      ? ((b = (0, mn.jsx)(`section`, {
          className: `mt-2 px-5`,
          children: (0, mn.jsxs)(`div`, {
            className: `border-t border-default pt-6`,
            children: [h, y],
          }),
        })),
        (t[19] = h),
        (t[20] = y),
        (t[21] = b))
      : (b = t[21]),
    b
  );
}
function dn(e) {
  let t = (0, fn.c)(19),
    { product: n } = e,
    r = Ye(),
    [i, a] = (0, pn.useState)(`object-contain object-top`),
    o = n.image_urls?.[0] ?? ``,
    s;
  t[0] === o ? (s = t[1]) : ((s = We(o)), (t[0] = o), (t[1] = s));
  let c = s,
    l = n.offers?.[0]?.price,
    u;
  t[2] !== r?.shouldBlockExternalEgress ||
  t[3] !== i ||
  t[4] !== c ||
  t[5] !== n.title
    ? ((u =
        c != null && !r?.shouldBlockExternalEgress
          ? (0, mn.jsx)(
              `img`,
              {
                className: `absolute inset-0 m-0 block size-full transition-transform duration-200 group-hover:scale-[1.02] ${i}`,
                src: c,
                alt: n.title,
                referrerPolicy: `no-referrer`,
                onLoad: (e) => {
                  let { naturalWidth: t, naturalHeight: n } = e.currentTarget;
                  a(
                    `${Math.abs(t / n - 1) < 0.4 ? `object-cover` : `object-contain`} ${n > t ? `object-top` : `object-center`}`,
                  );
                },
              },
              c,
            )
          : null),
      (t[2] = r?.shouldBlockExternalEgress),
      (t[3] = i),
      (t[4] = c),
      (t[5] = n.title),
      (t[6] = u))
    : (u = t[6]);
  let d;
  t[7] === u
    ? (d = t[8])
    : ((d = (0, mn.jsx)(`div`, {
        className: `relative aspect-square w-full overflow-hidden rounded-2xl bg-surface-tertiary`,
        children: u,
      })),
      (t[7] = u),
      (t[8] = d));
  let f;
  t[9] === n.title
    ? (f = t[10])
    : ((f = (0, mn.jsx)(`div`, {
        className: `line-clamp-2 text-sm leading-5 font-medium text-default`,
        children: n.title,
      })),
      (t[9] = n.title),
      (t[10] = f));
  let p;
  t[11] === l
    ? (p = t[12])
    : ((p = l
        ? (0, mn.jsx)(`div`, {
            className: `text-sm leading-5 text-secondary`,
            children: l,
          })
        : null),
      (t[11] = l),
      (t[12] = p));
  let m;
  t[13] !== f || t[14] !== p
    ? ((m = (0, mn.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-1`,
        children: [f, p],
      })),
      (t[13] = f),
      (t[14] = p),
      (t[15] = m))
    : (m = t[15]);
  let h;
  return (
    t[16] !== d || t[17] !== m
      ? ((h = (0, mn.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2`,
          children: [d, m],
        })),
        (t[16] = d),
        (t[17] = m),
        (t[18] = h))
      : (h = t[18]),
    h
  );
}
var fn, pn, mn;
function hn() {
  return (hn = e(() => {
    ((fn = q()),
      ct(),
      W(),
      (pn = B()),
      b(),
      Rt(),
      Ze(),
      C(),
      J(),
      Ue(),
      P(),
      g(),
      p(),
      (mn = H()));
  }))();
}
function gn(e) {
  let t = (0, xn.c)(7),
    { product: n } = e,
    r = Ye(),
    i,
    a;
  if (t[0] !== n) {
    let e = Kt(n),
      r = (t) => {
        if (t != null && (e.includes(t) || Qe(t))) return [];
        let n = t == null ? null : We(t);
        return n == null ? [] : [n];
      },
      o = [...new Set(n.image_urls ?? [])].flatMap(r);
    ((i = r(n.showcase_metadata?.image?.url)[0]),
      o.length === 0 && i != null && o.push(i),
      (a = [...o.slice(0, 1), ...e.filter(_n), ...o.slice(1)]),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a));
  } else ((i = t[1]), (a = t[2]));
  let o = a;
  if (r?.shouldBlockExternalEgress || o.length === 0) return null;
  let s;
  return (
    t[3] !== i || t[4] !== o || t[5] !== n
      ? ((s = (0, Y.jsx)(
          vn,
          { images: o, fallbackImage: i, product: n },
          o[0],
        )),
        (t[3] = i),
        (t[4] = o),
        (t[5] = n),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function _n(e) {
  return Qe(e) || We(e) != null;
}
function vn(e) {
  let t = (0, xn.c)(131),
    { images: r, fallbackImage: i, product: o } = e,
    s = fe(d),
    c = o.title,
    l = Ye(),
    u = te(),
    f;
  t[0] === o ? (f = t[1]) : ((f = Kt(o)), (t[0] = o), (t[1] = f));
  let p = f[0],
    m;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = []), (t[2] = m))
    : (m = t[2]);
  let [h, g] = (0, Sn.useState)(m),
    y;
  if (t[3] !== h || t[4] !== i || t[5] !== r || t[6] !== o) {
    let e = Kt(o),
      n;
    (t[8] === h
      ? (n = t[9])
      : ((n = (e) => !h.includes(e)), (t[8] = h), (t[9] = n)),
      (y = r.filter(n)),
      !y.some((t) => !e.includes(t)) &&
        i != null &&
        !h.includes(i) &&
        y.unshift(i),
      (t[3] = h),
      (t[4] = i),
      (t[5] = r),
      (t[6] = o),
      (t[7] = y));
  } else y = t[7];
  let b = y,
    x;
  t[10] !== r[0] || t[11] !== p
    ? ((x = { src: r[0], latestGeneratedImage: p }),
      (t[10] = r[0]),
      (t[11] = p),
      (t[12] = x))
    : (x = t[12]);
  let [S, C] = (0, Sn.useState)(x),
    w;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = []), (t[13] = w))
    : (w = t[13]);
  let [ee, T] = (0, Sn.useState)(w),
    [E, ne] = (0, Sn.useState)(!1),
    re = (0, Sn.useRef)(null),
    D = F(Qt, l?.conversationId ?? null),
    O = o.id != null && D === o.id,
    [k, ie] = (0, Sn.useState)(null),
    oe;
  t[14] !== b || t[15] !== k
    ? ((oe = k == null ? -1 : b.indexOf(k)),
      (t[14] = b),
      (t[15] = k),
      (t[16] = oe))
    : (oe = t[16]);
  let A = oe,
    j = (0, Sn.useRef)(null),
    M = (0, Sn.useRef)(null),
    se;
  t[17] === u.locale
    ? (se = t[18])
    : ((se = a(u.locale)), (t[17] = u.locale), (t[18] = se));
  let N = se,
    P;
  t[19] !== b || t[20] !== S.src
    ? ((P = b.indexOf(S.src)), (t[19] = b), (t[20] = S.src), (t[21] = P))
    : (P = t[21]);
  let I = Math.max(0, P),
    L = b[I],
    R;
  t[22] !== L || t[23] !== ee || t[24] !== o
    ? ((R = Kt(o).includes(L) && ee.includes(L)),
      (t[22] = L),
      (t[23] = ee),
      (t[24] = o),
      (t[25] = R))
    : (R = t[25]);
  let z = R;
  b.length > 0 && !b.includes(S.src) && C({ ...S, src: b[0] });
  let B;
  t[26] !== l?.conversationId ||
  t[27] !== l?.messageId ||
  t[28] !== o.id ||
  t[29] !== s
    ? ((B = () => {
        n(s, Jt, {
          productId: o.id ?? void 0,
          conversationId: s.get(ke, l?.conversationId ?? null) ?? void 0,
          messageId: l?.messageId,
          surface: Xt.VIRTUAL_TRY_ON_RESULT_SURFACE_PRODUCT_DETAIL,
        });
      }),
      (t[26] = l?.conversationId),
      (t[27] = l?.messageId),
      (t[28] = o.id),
      (t[29] = s),
      (t[30] = B))
    : (B = t[30]);
  let V = (0, Sn.useEffectEvent)(B),
    ce;
  t[31] !== z || t[32] !== V
    ? ((ce = () => {
        z && V();
      }),
      (t[31] = z),
      (t[32] = V),
      (t[33] = ce))
    : (ce = t[33]);
  let H;
  (t[34] !== I || t[35] !== L || t[36] !== z
    ? ((H = [I, L, z]), (t[34] = I), (t[35] = L), (t[36] = z), (t[37] = H))
    : (H = t[37]),
    (0, Sn.useEffect)(ce, H));
  let U, le;
  (t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = () => () => {
        re.current != null && clearTimeout(re.current);
      }),
      (le = []),
      (t[38] = U),
      (t[39] = le))
    : ((U = t[38]), (le = t[39])),
    (0, Sn.useEffect)(U, le));
  let W;
  t[40] !== l || t[41] !== b || t[42] !== o || t[43] !== s
    ? ((W = (e, t) => {
        if (l?.productReference == null) return;
        let { entityId: r, ...i } = Ft(s, o, l),
          a = b[e],
          c = Kt(o).includes(a);
        n(s, ot, {
          ...i,
          actionType: ht.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
          surfaceLocation: dt.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR,
          contentReferenceType: `product_entity`,
          imageAffordance: t,
          imageIndex: me(e),
          url: void 0,
          contentUrl: void 0,
          tags: c ? [`vto_image`] : [],
        });
      }),
      (t[40] = l),
      (t[41] = b),
      (t[42] = o),
      (t[43] = s),
      (t[44] = W))
    : (W = t[44]);
  let G = W,
    de;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = () => {
        (ne(!0),
          re.current != null && clearTimeout(re.current),
          (re.current = setTimeout(() => ne(!1), 800)));
      }),
      (t[45] = de))
    : (de = t[45]);
  let K = de,
    pe;
  t[46] !== I || t[47] !== N
    ? ((pe = () => {
        let e = j.current;
        e != null &&
          ((M.current = null),
          e.scrollTo({
            left: I * e.clientWidth * (N === `rtl` ? -1 : 1),
            behavior: `auto`,
          }));
      }),
      (t[46] = I),
      (t[47] = N),
      (t[48] = pe))
    : (pe = t[48]);
  let he = (0, Sn.useEffectEvent)(pe),
    ge;
  t[49] === he
    ? (ge = t[50])
    : ((ge = () => {
        let e = j.current;
        if (e == null) return;
        he();
        let t = new ResizeObserver(() => he());
        return (t.observe(e), () => t.disconnect());
      }),
      (t[49] = he),
      (t[50] = ge));
  let _e;
  (t[51] !== N || t[52] !== b
    ? ((_e = [b, N]), (t[51] = N), (t[52] = b), (t[53] = _e))
    : (_e = t[53]),
    (0, Sn.useLayoutEffect)(ge, _e));
  let ve;
  t[54] === b
    ? (ve = t[55])
    : ((ve = (e) => {
        if (e.clientWidth === 0) return;
        let t = Math.abs(e.scrollLeft),
          n = M.current;
        if (n != null) {
          Math.abs(t - n * e.clientWidth) <= 1 && (M.current = null);
          return;
        }
        let r = Math.min(b.length - 1, Math.round(t / e.clientWidth));
        C((e) => ({ ...e, src: b[r] }));
      }),
      (t[54] = b),
      (t[55] = ve));
  let ye = ve,
    be,
    xe,
    q,
    Ce,
    we,
    Te,
    J,
    Ee,
    De,
    Oe,
    Ae,
    je,
    Me,
    Ne,
    Pe;
  if (
    t[56] !== l?.conversationId ||
    t[57] !== l?.messageId ||
    t[58] !== N ||
    t[59] !== b ||
    t[60] !== u ||
    t[61] !== p ||
    t[62] !== k ||
    t[63] !== G ||
    t[64] !== o ||
    t[65] !== s ||
    t[66] !== S.latestGeneratedImage ||
    t[67] !== c ||
    t[68] !== ye
  ) {
    Pe = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (
        ((be = (e) => {
          let t = j.current;
          if (t == null) return;
          let n = (e + b.length) % b.length,
            r = n * t.clientWidth;
          ((M.current = Math.abs(Math.abs(t.scrollLeft) - r) <= 1 ? null : n),
            C((e) => ({ ...e, src: b[n] })),
            t.scrollTo({
              left: r * (N === `rtl` ? -1 : 1),
              behavior: s.get(ae) ? `auto` : `smooth`,
            }));
        }),
        b.length === 0 && k == null)
      ) {
        Pe = null;
        break bb0;
      }
      ((Ae = `group/product-gallery relative min-w-0 select-none`),
        (je = c),
        t[84] === u
          ? (Me = t[85])
          : ((Me = u.formatMessage({
              id: `shopping.productDetails.carouselRoleDescription`,
              defaultMessage: `carousel`,
              description: `Accessible role description for the shopping product image carousel, announced by screen readers alongside the product name.`,
            })),
            (t[84] = u),
            (t[85] = Me)),
        (Ne = `group`),
        (Oe = `relative aspect-square w-full overflow-clip`),
        (xe = j),
        (q = `hide-scrollbar flex h-full w-full touch-pan-x touch-pan-y snap-x snap-mandatory overflow-x-auto`),
        (Ce = N),
        t[86] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((we = () => {
              (K(), (M.current = null));
            }),
            (Te = () => {
              (K(), (M.current = null));
            }),
            (t[86] = we),
            (t[87] = Te))
          : ((we = t[86]), (Te = t[87])),
        t[88] === ye
          ? ((J = t[89]), (Ee = t[90]))
          : ((J = (e) => {
              (K(), ye(e.currentTarget));
            }),
            (Ee = (e) => {
              ((M.current = null), ye(e.currentTarget));
            }),
            (t[88] = ye),
            (t[89] = J),
            (t[90] = Ee)),
        (De = b.map((e, t) =>
          (0, Y.jsx)(
            yn,
            {
              src: e,
              title: c,
              generated: Kt(o).includes(e),
              onLoad: () => {
                (T((t) => (t.includes(e) ? t : [...t, e])),
                  e === p &&
                    S.latestGeneratedImage !== e &&
                    (C({ src: e, latestGeneratedImage: e }), be(t)));
              },
              onError: () => {
                Kt(o).includes(e) || g((t) => (t.includes(e) ? t : [...t, e]));
              },
              label: u.formatMessage(
                {
                  id: `shopping.productDetails.expandImageAtIndex`,
                  defaultMessage: `Enlarge image {index} of {product}`,
                  description: `Accessible name for a photograph in the shopping product gallery. Clicking opens the full-size preview. Index is the one-based photograph number; product is the product name.`,
                },
                { index: t + 1, product: c },
              ),
              onOpen: () => {
                (G(t, ft.CHATGPT_IMAGE_AFFORDANCE_PRODUCT_DETAIL_IMAGE),
                  ie(e),
                  Kt(o).includes(e) &&
                    n(s, Zt, {
                      productId: o.id ?? void 0,
                      conversationId:
                        s.get(ke, l?.conversationId ?? null) ?? void 0,
                      messageId: l?.messageId,
                      surface: Xt.VIRTUAL_TRY_ON_RESULT_SURFACE_PRODUCT_DETAIL,
                    }));
              },
            },
            e,
          ),
        )));
    }
    ((t[56] = l?.conversationId),
      (t[57] = l?.messageId),
      (t[58] = N),
      (t[59] = b),
      (t[60] = u),
      (t[61] = p),
      (t[62] = k),
      (t[63] = G),
      (t[64] = o),
      (t[65] = s),
      (t[66] = S.latestGeneratedImage),
      (t[67] = c),
      (t[68] = ye),
      (t[69] = be),
      (t[70] = xe),
      (t[71] = q),
      (t[72] = Ce),
      (t[73] = we),
      (t[74] = Te),
      (t[75] = J),
      (t[76] = Ee),
      (t[77] = De),
      (t[78] = Oe),
      (t[79] = Ae),
      (t[80] = je),
      (t[81] = Me),
      (t[82] = Ne),
      (t[83] = Pe));
  } else
    ((be = t[69]),
      (xe = t[70]),
      (q = t[71]),
      (Ce = t[72]),
      (we = t[73]),
      (Te = t[74]),
      (J = t[75]),
      (Ee = t[76]),
      (De = t[77]),
      (Oe = t[78]),
      (Ae = t[79]),
      (je = t[80]),
      (Me = t[81]),
      (Ne = t[82]),
      (Pe = t[83]));
  if (Pe !== Symbol.for(`react.early_return_sentinel`)) return Pe;
  let Fe;
  t[91] !== xe ||
  t[92] !== q ||
  t[93] !== Ce ||
  t[94] !== we ||
  t[95] !== Te ||
  t[96] !== J ||
  t[97] !== Ee ||
  t[98] !== De
    ? ((Fe = (0, Y.jsx)(`div`, {
        ref: xe,
        className: q,
        dir: Ce,
        onPointerDown: we,
        onWheel: Te,
        onScroll: J,
        onScrollEnd: Ee,
        children: De,
      })),
      (t[91] = xe),
      (t[92] = q),
      (t[93] = Ce),
      (t[94] = we),
      (t[95] = Te),
      (t[96] = J),
      (t[97] = Ee),
      (t[98] = De),
      (t[99] = Fe))
    : (Fe = t[99]);
  let Ie;
  t[100] !== I ||
  t[101] !== b.length ||
  t[102] !== u ||
  t[103] !== G ||
  t[104] !== be
    ? ((Ie =
        b.length > 1
          ? (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsx)(_, {
                  className: `pointer-events-none absolute start-3 top-1/2 size-8 -translate-y-1/2 opacity-0 group-hover/product-gallery:pointer-events-auto group-hover/product-gallery:opacity-90 focus-visible:pointer-events-auto focus-visible:opacity-100`,
                  color: `outlineSurface`,
                  radius: `full`,
                  uniform: !0,
                  onClick: () => {
                    (K(),
                      G(
                        (I - 1 + b.length) % b.length,
                        ft.CHATGPT_IMAGE_AFFORDANCE_IMAGE_GALLERY_PREVIOUS_BUTTON,
                      ),
                      be(I - 1));
                  },
                  "aria-label": u.formatMessage({
                    id: `shopping.productDetails.previousImage`,
                    defaultMessage: `Show previous product image`,
                    description: `Accessible name for the button that shows the previous photograph in the shopping product gallery. From the first image it wraps to the last image.`,
                  }),
                  children: (0, Y.jsx)(Se, { className: `rtl:rotate-180` }),
                }),
                (0, Y.jsx)(_, {
                  className: `pointer-events-none absolute end-3 top-1/2 size-8 -translate-y-1/2 opacity-0 group-hover/product-gallery:pointer-events-auto group-hover/product-gallery:opacity-90 focus-visible:pointer-events-auto focus-visible:opacity-100`,
                  color: `outlineSurface`,
                  radius: `full`,
                  uniform: !0,
                  onClick: () => {
                    (K(),
                      G(
                        (I + 1) % b.length,
                        ft.CHATGPT_IMAGE_AFFORDANCE_IMAGE_GALLERY_NEXT_BUTTON,
                      ),
                      be(I + 1));
                  },
                  "aria-label": u.formatMessage({
                    id: `shopping.productDetails.nextImage`,
                    defaultMessage: `Show next product image`,
                    description: `Accessible name for the button that shows the next photograph in the shopping product gallery. From the last image it wraps to the first image.`,
                  }),
                  children: (0, Y.jsx)(ue, { className: `rtl:rotate-180` }),
                }),
              ],
            })
          : null),
      (t[100] = I),
      (t[101] = b.length),
      (t[102] = u),
      (t[103] = G),
      (t[104] = be),
      (t[105] = Ie))
    : (Ie = t[105]);
  let Le;
  t[106] !== Oe || t[107] !== Fe || t[108] !== Ie
    ? ((Le = (0, Y.jsxs)(`div`, { className: Oe, children: [Fe, Ie] })),
      (t[106] = Oe),
      (t[107] = Fe),
      (t[108] = Ie),
      (t[109] = Le))
    : (Le = t[109]);
  let Re;
  t[110] !== I ||
  t[111] !== b ||
  t[112] !== u ||
  t[113] !== O ||
  t[114] !== E ||
  t[115] !== be
    ? ((Re =
        O || (b.length > 1 && b.length <= 20)
          ? (0, Y.jsx)(`div`, {
              className: `absolute start-0 end-0 bottom-3 flex items-center justify-center`,
              children:
                O && !E
                  ? (0, Y.jsx)(`span`, {
                      role: `status`,
                      className: `rounded-full bg-surface px-3 py-2 text-xs font-medium text-default`,
                      children: (0, Y.jsx)(`span`, {
                        className: `loading-shimmer-pure-text`,
                        children: (0, Y.jsx)(v, {
                          id: `chatgpt.shopping.virtual_try_on.product_detail.generation.status`,
                          defaultMessage: `Generating try-on`,
                          description: `Progress label in the product-details image carousel while a virtual try-on image of the shopper wearing the product is being generated; replaces pagination dots while the gallery is idle`,
                        }),
                      }),
                    })
                  : (0, Y.jsx)(`div`, {
                      className: `flex w-fit items-center justify-center gap-2 rounded-full bg-media-scrim/40 bg-clip-padding p-1`,
                      children: b.map((e, t) =>
                        (0, Y.jsx)(
                          `button`,
                          {
                            className: `size-1.5 cursor-interaction rounded-full bg-media-foreground focus-visible:ring-2 focus-visible:ring-ring ${t === I ? `` : `opacity-40`}`,
                            type: `button`,
                            "aria-current": t === I ? `true` : void 0,
                            "aria-label": u.formatMessage(
                              {
                                id: `shopping.productDetails.goToImage`,
                                defaultMessage: `Go to image {index}`,
                                description: `Accessible name for a pagination dot in the shopping product image gallery. Clicking shows that image. Index is the one-based photograph number.`,
                              },
                              { index: t + 1 },
                            ),
                            onClick: () => {
                              (K(), be(t));
                            },
                          },
                          e,
                        ),
                      ),
                    }),
            })
          : null),
      (t[110] = I),
      (t[111] = b),
      (t[112] = u),
      (t[113] = O),
      (t[114] = E),
      (t[115] = be),
      (t[116] = Re))
    : (Re = t[116]);
  let ze;
  t[117] !== b || t[118] !== A || t[119] !== k || t[120] !== G || t[121] !== c
    ? ((ze =
        k == null
          ? null
          : (0, Y.jsx)(bn, {
              src: k,
              alt: c,
              open: !0,
              onOpenChange: (e) => {
                e || ie(null);
              },
              imageReferrerPolicy: `no-referrer`,
              showDownload: !1,
              onPreviousImage:
                A > 0
                  ? () => {
                      (G(
                        A - 1,
                        ft.CHATGPT_IMAGE_AFFORDANCE_IMAGE_GALLERY_PREVIOUS_BUTTON,
                      ),
                        ie(b[A - 1]));
                    }
                  : void 0,
              onNextImage:
                A >= 0 && A < b.length - 1
                  ? () => {
                      (G(
                        A + 1,
                        ft.CHATGPT_IMAGE_AFFORDANCE_IMAGE_GALLERY_NEXT_BUTTON,
                      ),
                        ie(b[A + 1]));
                    }
                  : void 0,
            })),
      (t[117] = b),
      (t[118] = A),
      (t[119] = k),
      (t[120] = G),
      (t[121] = c),
      (t[122] = ze))
    : (ze = t[122]);
  let Be;
  return (
    t[123] !== Ae ||
    t[124] !== je ||
    t[125] !== Me ||
    t[126] !== Ne ||
    t[127] !== Le ||
    t[128] !== Re ||
    t[129] !== ze
      ? ((Be = (0, Y.jsxs)(`div`, {
          className: Ae,
          "aria-label": je,
          "aria-roledescription": Me,
          role: Ne,
          children: [Le, Re, ze],
        })),
        (t[123] = Ae),
        (t[124] = je),
        (t[125] = Me),
        (t[126] = Ne),
        (t[127] = Le),
        (t[128] = Re),
        (t[129] = ze),
        (t[130] = Be))
      : (Be = t[130]),
    Be
  );
}
function yn(e) {
  let t = (0, xn.c)(23),
    {
      src: n,
      title: r,
      generated: i,
      label: a,
      onOpen: o,
      onLoad: s,
      onError: c,
    } = e,
    l = te(),
    d = Ye(),
    f = F(ke, d?.conversationId ?? null) ?? void 0,
    p;
  t[0] === f ? (p = t[1]) : ((p = Le(f)), (t[0] = f), (t[1] = p));
  let { src: m, isLoading: h, isError: g, refetch: _ } = Ke(Qe(n) ? n : ``, p),
    y = i
      ? `h-full w-full object-contain`
      : `h-full w-full object-contain mix-blend-darken dark:mix-blend-lighten`,
    b;
  t[2] !== m || t[3] !== n
    ? ((b = Qe(n) ? (m ?? void 0) : n), (t[2] = m), (t[3] = n), (t[4] = b))
    : (b = t[4]);
  let x;
  t[5] !== c || t[6] !== s || t[7] !== y || t[8] !== b || t[9] !== r
    ? ((x = (0, Y.jsx)(`img`, {
        className: y,
        src: b,
        alt: r,
        draggable: !1,
        referrerPolicy: `no-referrer`,
        onLoad: s,
        onError: c,
      })),
      (t[5] = c),
      (t[6] = s),
      (t[7] = y),
      (t[8] = b),
      (t[9] = r),
      (t[10] = x))
    : (x = t[10]);
  let S = x;
  if (h) {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(u, { as: `span` })), (t[11] = e))
      : (e = t[11]),
      (S = e));
  } else if (g) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsxs)(`span`, {
          className: `flex items-center gap-2 text-secondary`,
          children: [
            (0, Y.jsx)(I, {}),
            (0, Y.jsx)(v, {
              id: `shopping.productDetails.imageError`,
              defaultMessage: `Couldn't load image. Retry`,
              description: `Retry action when the virtual try-on image in a shopping product gallery cannot be downloaded`,
            }),
          ],
        })),
        (t[12] = e))
      : (e = t[12]),
      (S = e));
  }
  let C;
  t[13] !== l || t[14] !== g || t[15] !== a || t[16] !== r
    ? ((C = g
        ? l.formatMessage(
            {
              id: `shopping.productDetails.retryImage`,
              defaultMessage: `Retry loading {product} image`,
              description: `Accessible button label to retry downloading a generated virtual try-on image in the product gallery. product is the product name.`,
            },
            { product: r },
          )
        : a),
      (t[13] = l),
      (t[14] = g),
      (t[15] = a),
      (t[16] = r),
      (t[17] = C))
    : (C = t[17]);
  let w = g ? _ : o,
    ee;
  return (
    t[18] !== S || t[19] !== h || t[20] !== C || t[21] !== w
      ? ((ee = (0, Y.jsx)(`button`, {
          className: `relative flex h-full w-full shrink-0 grow-0 basis-full cursor-zoom-in snap-center items-center justify-center overflow-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset`,
          type: `button`,
          disabled: h,
          "aria-label": C,
          onClick: w,
          children: S,
        })),
        (t[18] = S),
        (t[19] = h),
        (t[20] = C),
        (t[21] = w),
        (t[22] = ee))
      : (ee = t[22]),
    ee
  );
}
function bn(e) {
  let t = (0, xn.c)(8),
    n = Ye(),
    r = F(ke, n?.conversationId ?? null) ?? void 0,
    i;
  t[0] === r ? (i = t[1]) : ((i = Le(r)), (t[0] = r), (t[1] = i));
  let { src: a } = Ke(Qe(e.src) ? e.src : ``, i),
    o;
  t[2] !== a || t[3] !== e.src
    ? ((o = Qe(e.src) ? a : e.src), (t[2] = a), (t[3] = e.src), (t[4] = o))
    : (o = t[4]);
  let s = o,
    c;
  return (
    t[5] !== e || t[6] !== s
      ? ((c = s == null ? null : (0, Y.jsx)(Ie, { ...e, src: s })),
        (t[5] = e),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
var xn, Sn, Y;
function Cn() {
  return (Cn = e(() => {
    ((xn = q()),
      ct(),
      Yt(),
      ve(),
      W(),
      (Sn = B()),
      b(),
      Be(),
      Rt(),
      He(),
      Ze(),
      C(),
      J(),
      h(),
      Re(),
      Ue(),
      P(),
      g(),
      O(),
      Xe(),
      en(),
      (Y = H()));
  }))();
}
function wn(e) {
  let t = (0, En.c)(28),
    { context: n, payload: r, loading: i, primaryOfferRef: a, onLaunch: o } = e,
    s = fe(d),
    c = n.browserConversationId ?? n.conversationId,
    l;
  t[0] !== n.hostId || t[1] !== n.messageId || t[2] !== c || t[3] !== s
    ? ((l = {
        launch: (e, t, r) =>
          _t({
            scope: s,
            hostId: n.hostId,
            chatGptConversationId: c,
            sourceMessageId: n.messageId,
            payload: e,
            signal: t,
            onTracking: r,
          }),
        onError: Tn,
      }),
      (t[0] = n.hostId),
      (t[1] = n.messageId),
      (t[2] = c),
      (t[3] = s),
      (t[4] = l))
    : (l = t[4]);
  let u = vt(l),
    f;
  t[5] === a
    ? (f = t[6])
    : ((f = (e) => {
        a != null && (a.current = e);
      }),
      (t[5] = a),
      (t[6] = f));
  let p;
  t[7] !== c || t[8] !== u.dialog?.kind || t[9] !== i
    ? ((p = i || k(c) || u.dialog?.kind === `loading`),
      (t[7] = c),
      (t[8] = u.dialog?.kind),
      (t[9] = i),
      (t[10] = p))
    : (p = t[10]);
  let m;
  t[11] !== u || t[12] !== o || t[13] !== r
    ? ((m = () => {
        (o(), u.launch(r));
      }),
      (t[11] = u),
      (t[12] = o),
      (t[13] = r),
      (t[14] = m))
    : (m = t[14]);
  let h;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Dn.jsx)(v, {
        id: `shopping.productDetails.openApp`,
        defaultMessage: `Open`,
        description: `Button in a shopping product's merchant offer row that opens the merchant's checkout app inside ChatGPT. Keep the label short.`,
      })),
      (t[15] = h))
    : (h = t[15]);
  let g;
  t[16] !== f || t[17] !== p || t[18] !== m
    ? ((g = (0, Dn.jsx)(_, {
        ref: f,
        color: `outlineSurface`,
        radius: `full`,
        size: `recoveryAction`,
        disabled: p,
        onClick: m,
        children: h,
      })),
      (t[16] = f),
      (t[17] = p),
      (t[18] = m),
      (t[19] = g))
    : (g = t[19]);
  let b;
  t[20] !== n.hostId || t[21] !== c || t[22] !== u.close || t[23] !== u.dialog
    ? ((b =
        u.dialog == null
          ? null
          : (0, Dn.jsx)(it, {
              conversationId: y(c),
              hostId: n.hostId,
              state: u.dialog,
              onClose: u.close,
            })),
      (t[20] = n.hostId),
      (t[21] = c),
      (t[22] = u.close),
      (t[23] = u.dialog),
      (t[24] = b))
    : (b = t[24]);
  let x;
  return (
    t[25] !== g || t[26] !== b
      ? ((x = (0, Dn.jsxs)(Dn.Fragment, { children: [g, b] })),
        (t[25] = g),
        (t[26] = b),
        (t[27] = x))
      : (x = t[27]),
    x
  );
}
function Tn(e) {
  de.error(`Product offer app launch failed`, {
    safe: {},
    sensitive: { error: e },
  });
}
var En, Dn;
function On() {
  return (On = e(() => {
    ((En = q()),
      W(),
      Te(),
      b(),
      at(),
      gt(),
      m(),
      yt(),
      C(),
      g(),
      z(),
      (Dn = H()));
  }))();
}
function kn(e) {
  let t = (0, Pn.c)(20),
    { product: n, loading: r, primaryOfferRef: i } = e,
    a = r !== void 0 && r,
    o = fe(d),
    s = Ye(),
    [c, l] = (0, Fn.useState)(!1),
    u = n.offers ?? [];
  u.length === 0 &&
    (n.url || n.price || n.merchants) &&
    (u = [{ merchant_name: n.merchants, price: n.price, url: n.url }]);
  let f = u.slice(3),
    p = Nn(f),
    m = c ? u : u.slice(0, 3),
    h = u.length > 0,
    g = s != null && s.trackShownImpressions !== !1,
    _ = (0, Fn.useEffectEvent)(() => {
      s != null && (Pt(o, n, s, u.length), sn(o, n, s, u));
    }),
    y;
  t[0] !== h || t[1] !== a || t[2] !== _ || t[3] !== g
    ? ((y = () => {
        !a && h && g && _();
      }),
      (t[0] = h),
      (t[1] = a),
      (t[2] = _),
      (t[3] = g),
      (t[4] = y))
    : (y = t[4]);
  let b;
  if (
    (t[5] !== h || t[6] !== a || t[7] !== g
      ? ((b = [a, h, g]), (t[5] = h), (t[6] = a), (t[7] = g), (t[8] = b))
      : (b = t[8]),
    (0, Fn.useEffect)(y, b),
    !h && !a)
  )
    return null;
  let x = m.map((e, t) =>
      (0, X.jsx)(
        jn,
        {
          offer: e,
          fallbackPrice: u.length === 1 ? n.price : void 0,
          isLast: t === m.length - 1 && !a,
          loading: a,
          primaryOfferRef: t === 0 ? i : void 0,
          onLaunch: () => {
            s != null && It(o, n, s, e, t, u.length);
          },
          onShown:
            s != null && g
              ? () => {
                  (cn(o, n, s, e, t, u.length, `shown`),
                    jt(o, n, s, e, t, u.length),
                    e.url &&
                      s.productReference != null &&
                      Mt(
                        o,
                        n,
                        s,
                        e.url,
                        ht.CHATGPT_ENGAGEMENT_ACTION_TYPE_SHOWN,
                        st.CHATGPT_LINK_AFFORDANCE_BUTTON,
                        dt.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR,
                        s.productReference.type === `product` ||
                          s.productReference.type === `product_entity`
                          ? `product_entity`
                          : `products`,
                      ));
                }
              : void 0,
          onClick: () => {
            s != null &&
              (cn(o, n, s, e, t, u.length, `open_site_clicked`),
              It(o, n, s, e, t, u.length),
              e.url &&
                s.productReference != null &&
                Mt(
                  o,
                  n,
                  s,
                  e.url,
                  ht.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
                  st.CHATGPT_LINK_AFFORDANCE_BUTTON,
                  dt.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR,
                  s.productReference.type === `product` ||
                    s.productReference.type === `product_entity`
                    ? `product_entity`
                    : `products`,
                ));
          },
        },
        e.url ?? `${e.merchant_name ?? ``}-${t}`,
      ),
    ),
    S;
  t[9] === a
    ? (S = t[10])
    : ((S = a
        ? (0, X.jsxs)(`div`, {
            role: `status`,
            "aria-busy": `true`,
            children: [
              (0, X.jsx)(`span`, {
                className: `sr-only`,
                children: (0, X.jsx)(v, {
                  id: `shopping.productDetails.loadingOffers`,
                  defaultMessage: `Loading offers…`,
                  description: `Status announced while merchant offers load in a shopping product's details panel`,
                }),
              }),
              [0, 1, 2].map(An),
            ],
          })
        : null),
      (t[9] = a),
      (t[10] = S));
  let C;
  t[11] !== c || t[12] !== f.length || t[13] !== p || t[14] !== a
    ? ((C =
        f.length > 0 && !a
          ? (0, X.jsxs)(`button`, {
              className: `-ms-3 mt-2 inline-flex min-h-7 w-fit cursor-interaction items-center justify-center gap-1 rounded-full border border-transparent px-3 text-xs font-medium text-default select-none hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring`,
              type: `button`,
              "aria-expanded": c,
              onClick: () => l(!c),
              children: [
                c
                  ? (0, X.jsx)(v, {
                      id: `shopping.productDetails.fewerOffers`,
                      defaultMessage: `See less`,
                      description: `Button that collapses the product's merchant offers to the first three`,
                    })
                  : null,
                !c && p
                  ? (0, X.jsx)(v, {
                      id: `shopping.productDetails.otherSellersFrom`,
                      defaultMessage: `{count, plural, one {# other seller} other {# other sellers}} • Starting at {price}`,
                      description: `Button below a shopping product's collapsed offer list. Count is the number of hidden merchants; price is the lowest preformatted price among their offers, including its currency. Expands the remaining offers.`,
                      values: { count: f.length, price: p },
                    })
                  : null,
                !c && !p
                  ? (0, X.jsx)(v, {
                      id: `shopping.productDetails.moreOffers`,
                      defaultMessage: `See more`,
                      description: `Button that expands the complete list of merchant offers for a product`,
                    })
                  : null,
                (0, X.jsx)(ge, { className: c ? `rotate-180` : void 0 }),
              ],
            })
          : null),
      (t[11] = c),
      (t[12] = f.length),
      (t[13] = p),
      (t[14] = a),
      (t[15] = C))
    : (C = t[15]);
  let w;
  return (
    t[16] !== x || t[17] !== S || t[18] !== C
      ? ((w = (0, X.jsxs)(`div`, {
          className: `relative flex flex-col px-5 pt-3`,
          children: [x, S, C],
        })),
        (t[16] = x),
        (t[17] = S),
        (t[18] = C),
        (t[19] = w))
      : (w = t[19]),
    w
  );
}
function An(e) {
  return (0, X.jsx)(
    `div`,
    {
      className: `border-t border-default py-5`,
      children: (0, X.jsxs)(`div`, {
        className: `flex items-center gap-3 motion-safe:animate-pulse`,
        children: [
          (0, X.jsxs)(`div`, {
            className: `flex min-w-0 flex-1 flex-col gap-1`,
            children: [
              (0, X.jsxs)(`div`, {
                className: `flex items-center gap-1.5`,
                children: [
                  (0, X.jsx)(`span`, {
                    className: `size-4 rounded-full bg-text/10`,
                  }),
                  (0, X.jsx)(`span`, {
                    className: `h-4 w-28 rounded bg-text/10`,
                  }),
                ],
              }),
              (0, X.jsx)(`span`, {
                className: `h-3.5 w-50 rounded bg-text/10`,
              }),
            ],
          }),
          (0, X.jsx)(`span`, { className: `h-9 w-15 rounded-full bg-text/10` }),
        ],
      }),
    },
    e,
  );
}
function jn(e) {
  let t = (0, Pn.c)(76),
    {
      offer: n,
      fallbackPrice: r,
      isLast: i,
      loading: a,
      primaryOfferRef: o,
      onClick: s,
      onLaunch: c,
      onShown: l,
    } = e,
    u = te(),
    d = Ye(),
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = ze()), (t[0] = f))
    : (f = t[0]);
  let p = ie(f),
    m = (0, Fn.useContext)(Ne),
    h = n.launcherPayload,
    g =
      p &&
      d != null &&
      !d.isTemporaryChat &&
      !d.isReadOnly &&
      !d.shouldBlockExternalEgress &&
      m !== `restricted` &&
      h != null,
    _ = (0, Fn.useRef)(null),
    y = (0, Fn.useRef)(!1),
    b = l != null,
    x;
  t[1] === l ? (x = t[2]) : ((x = () => l?.()), (t[1] = l), (t[2] = x));
  let S = (0, Fn.useEffectEvent)(x),
    C;
  t[3] !== a || t[4] !== S || t[5] !== b
    ? ((C = () => {
        if (
          a ||
          !b ||
          y.current ||
          _.current == null ||
          typeof IntersectionObserver > `u`
        )
          return;
        let e = new IntersectionObserver(
          (t) => {
            !y.current && t.some(Mn) && ((y.current = !0), S(), e.disconnect());
          },
          { root: null, rootMargin: `0px`, threshold: 0 },
        );
        return (e.observe(_.current), () => e.disconnect());
      }),
      (t[3] = a),
      (t[4] = S),
      (t[5] = b),
      (t[6] = C))
    : (C = t[6]);
  let w;
  (t[7] !== a || t[8] !== b
    ? ((w = [a, b]), (t[7] = a), (t[8] = b), (t[9] = w))
    : (w = t[9]),
    (0, Fn.useEffect)(C, w));
  let ee;
  t[10] === n.url
    ? (ee = t[11])
    : ((ee = n.url ? Pe(n.url) : void 0), (t[10] = n.url), (t[11] = ee));
  let T = ee,
    E;
  t[12] === n ? (E = t[13]) : ((E = nn(n)), (t[12] = n), (t[13] = E));
  let ne = E,
    re = `flex flex-col border-t border-default py-5 ${i ? `border-b` : ``}`,
    D;
  t[14] !== d?.shouldBlockExternalEgress || t[15] !== T
    ? ((D =
        T == null
          ? null
          : (0, X.jsx)(Ve, {
              className: `size-5 overflow-hidden rounded-full border border-default`,
              href: T,
              loadRemote: !d?.shouldBlockExternalEgress,
            })),
      (t[14] = d?.shouldBlockExternalEgress),
      (t[15] = T),
      (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] !== g || t[18] !== T || t[19] !== ne || t[20] !== s
    ? ((O =
        g && T != null
          ? (0, X.jsx)(rt, {
              className: `truncate`,
              href: T,
              initiator: `markdown_link_click`,
              onClick: s,
              onAuxClick: (e) => {
                e.button === 1 && s();
              },
              children: ne,
            })
          : (0, X.jsx)(`span`, { className: `truncate`, children: ne })),
      (t[17] = g),
      (t[18] = T),
      (t[19] = ne),
      (t[20] = s),
      (t[21] = O))
    : (O = t[21]);
  let k;
  t[22] === T
    ? (k = t[23])
    : ((k =
        T == null
          ? null
          : (0, X.jsx)(se, {
              className: `text-secondary opacity-0 group-hover/offer:opacity-100 group-focus-visible/offer:opacity-100`,
            })),
      (t[22] = T),
      (t[23] = k));
  let ae;
  t[24] !== k || t[25] !== D || t[26] !== O
    ? ((ae = (0, X.jsxs)(`div`, {
        className: `flex items-center gap-1.5 text-[15px] leading-5 font-semibold tracking-[-0.23px]`,
        children: [D, O, k],
      })),
      (t[24] = k),
      (t[25] = D),
      (t[26] = O),
      (t[27] = ae))
    : (ae = t[27]);
  let oe;
  t[28] === n.details
    ? (oe = t[29])
    : ((oe = n.details
        ? (0, X.jsx)(`div`, {
            className: `text-xs leading-4 whitespace-pre-wrap text-secondary`,
            children: n.details,
          })
        : null),
      (t[28] = n.details),
      (t[29] = oe));
  let A;
  t[30] !== ae || t[31] !== oe
    ? ((A = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-0.5`,
        children: [ae, oe],
      })),
      (t[30] = ae),
      (t[31] = oe),
      (t[32] = A))
    : (A = t[32]);
  let j;
  t[33] === n.original_price
    ? (j = t[34])
    : ((j = n.original_price
        ? (0, X.jsx)(`span`, {
            className: `text-[15px] leading-5 tracking-[-0.23px] text-secondary line-through`,
            children: n.original_price,
          })
        : null),
      (t[33] = n.original_price),
      (t[34] = j));
  let M = n.price ?? r,
    N;
  t[35] === M
    ? (N = t[36])
    : ((N = (0, X.jsx)(`span`, {
        className: `text-[15px] leading-5 font-semibold tracking-[-0.23px]`,
        children: M,
      })),
      (t[35] = M),
      (t[36] = N));
  let P;
  t[37] !== j || t[38] !== N
    ? ((P = (0, X.jsxs)(`div`, {
        className: `flex flex-col items-end pe-2`,
        children: [j, N],
      })),
      (t[37] = j),
      (t[38] = N),
      (t[39] = P))
    : (P = t[39]);
  let F;
  t[40] !== g ||
  t[41] !== d ||
  t[42] !== h ||
  t[43] !== a ||
  t[44] !== c ||
  t[45] !== o
    ? ((F = g
        ? (0, X.jsx)(wn, {
            context: d,
            payload: h,
            loading: a,
            primaryOfferRef: o,
            onLaunch: c,
          })
        : null),
      (t[40] = g),
      (t[41] = d),
      (t[42] = h),
      (t[43] = a),
      (t[44] = c),
      (t[45] = o),
      (t[46] = F))
    : (F = t[46]);
  let I;
  t[47] !== g || t[48] !== T
    ? ((I =
        !g && T != null
          ? (0, X.jsx)(`span`, {
              className: `inline-flex min-h-9 min-w-20 shrink-0 items-center justify-center rounded-full border border-default bg-surface px-4 text-sm font-medium whitespace-nowrap select-none`,
              children: (0, X.jsx)(v, {
                id: `shopping.productDetails.visit`,
                defaultMessage: `Visit`,
                description: `Link that opens the product offer on the merchant's website`,
              }),
            })
          : null),
      (t[47] = g),
      (t[48] = T),
      (t[49] = I))
    : (I = t[49]);
  let L;
  t[50] !== P || t[51] !== F || t[52] !== I
    ? ((L = (0, X.jsxs)(`div`, {
        className: `flex shrink-0 items-center`,
        children: [P, F, I],
      })),
      (t[50] = P),
      (t[51] = F),
      (t[52] = I),
      (t[53] = L))
    : (L = t[53]);
  let R;
  t[54] !== A || t[55] !== L
    ? ((R = (0, X.jsxs)(`div`, {
        className: `flex items-center gap-3`,
        children: [A, L],
      })),
      (t[54] = A),
      (t[55] = L),
      (t[56] = R))
    : (R = t[56]);
  let z;
  t[57] !== R || t[58] !== re
    ? ((z = (0, X.jsx)(`div`, { ref: _, className: re, children: R })),
      (t[57] = R),
      (t[58] = re),
      (t[59] = z))
    : (z = t[59]);
  let B = z;
  if (T == null || g) {
    let e;
    return (
      t[60] === B
        ? (e = t[61])
        : ((e = (0, X.jsx)(`div`, { children: B })), (t[60] = B), (t[61] = e)),
      e
    );
  }
  let V;
  t[62] === o
    ? (V = t[63])
    : ((V = (e) => {
        o != null && (o.current = e);
      }),
      (t[62] = o),
      (t[63] = V));
  let ce;
  t[64] !== u || t[65] !== ne
    ? ((ce = u.formatMessage(
        {
          id: `shopping.productDetails.visitMerchant`,
          defaultMessage: `Open {merchantName} in a new tab`,
          description: `Accessible label for a merchant offer row in the shopping product details panel. MerchantName is the seller's displayed name. The link opens their external product page.`,
        },
        { merchantName: ne },
      )),
      (t[64] = u),
      (t[65] = ne),
      (t[66] = ce))
    : (ce = t[66]);
  let H;
  t[67] === s
    ? (H = t[68])
    : ((H = (e) => {
        e.button === 1 && s();
      }),
      (t[67] = s),
      (t[68] = H));
  let U;
  return (
    t[69] !== B ||
    t[70] !== T ||
    t[71] !== s ||
    t[72] !== V ||
    t[73] !== ce ||
    t[74] !== H
      ? ((U = (0, X.jsx)(rt, {
          ref: V,
          className: `group/offer -mx-6 block cursor-interaction px-6 text-default no-underline hover:bg-surface-tertiary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset`,
          "aria-label": ce,
          href: T,
          initiator: `markdown_link_click`,
          onClick: s,
          onAuxClick: H,
          children: B,
        })),
        (t[69] = B),
        (t[70] = T),
        (t[71] = s),
        (t[72] = V),
        (t[73] = ce),
        (t[74] = H),
        (t[75] = U))
      : (U = t[75]),
    U
  );
}
function Mn(e) {
  return e.isIntersecting && e.intersectionRatio > 0;
}
function Nn(e) {
  let t = 1 / 0,
    n = null;
  for (let r of e) {
    let e = Number.parseFloat(r.price?.replace(/[^0-9.]/g, ``) ?? ``);
    Number.isFinite(e) && e < t && ((t = e), (n = r.price ?? null));
  }
  return n;
}
var Pn, Fn, X;
function In() {
  return (In = e(() => {
    ((Pn = q()),
      ct(),
      W(),
      (Fn = B()),
      b(),
      nt(),
      Lt(),
      Rt(),
      Ze(),
      Me(),
      J(),
      Je(),
      Ue(),
      Fe(),
      g(),
      p(),
      ln(),
      On(),
      (X = H()));
  }))();
}
function Ln(e) {
  let t = (0, zn.c)(22),
    { product: n, origin: r, onNavigate: i } = e,
    a = te(),
    o = s(),
    c = ie(n.offers?.some(Rn) ? `1961970013` : !1),
    [l, u] = (0, Bn.useState)(!1);
  if (!c && bt(r) == null) return null;
  let d;
  t[0] === a
    ? (d = t[1])
    : ((d = a.formatMessage({
        id: `shopping.report.options`,
        defaultMessage: `Open product options`,
        description: `Accessible label for the shopping product details overflow menu`,
      })),
      (t[0] = a),
      (t[1] = d));
  let f;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Vn.jsx)(Ce, {})), (t[2] = f))
    : (f = t[2]);
  let p;
  t[3] === d
    ? (p = t[4])
    : ((p = (0, Vn.jsx)(`button`, {
        className: `pointer-events-auto flex size-9 shrink-0 cursor-interaction items-center justify-center rounded-lg bg-surface/60 select-none hover:bg-surface-tertiary focus-visible:ring-2 focus-visible:ring-ring`,
        type: `button`,
        "aria-label": d,
        children: f,
      })),
      (t[3] = d),
      (t[4] = p));
  let m;
  t[5] !== o || t[6] !== i || t[7] !== r
    ? ((m = (0, Vn.jsx)(St, { origin: r, isCurrent: o, onNavigate: i })),
      (t[5] = o),
      (t[6] = i),
      (t[7] = r),
      (t[8] = m))
    : (m = t[8]);
  let h;
  t[9] === c
    ? (h = t[10])
    : ((h = c
        ? (0, Vn.jsx)(R.Item, {
            onSelect: () => u(!0),
            children: (0, Vn.jsx)(v, {
              id: `shopping.report.entry`,
              defaultMessage: `Report`,
              description: `Product details menu action that opens the product or seller reporting flow`,
            }),
          })
        : null),
      (t[9] = c),
      (t[10] = h));
  let g;
  t[11] !== p || t[12] !== m || t[13] !== h
    ? ((g = (0, Vn.jsxs)(_e, {
        align: `end`,
        triggerButton: p,
        children: [m, h],
      })),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] !== l || t[16] !== n || t[17] !== c
    ? ((_ =
        c && l ? (0, Vn.jsx)(Hn, { product: n, onClose: () => u(!1) }) : null),
      (t[15] = l),
      (t[16] = n),
      (t[17] = c),
      (t[18] = _))
    : (_ = t[18]);
  let y;
  return (
    t[19] !== g || t[20] !== _
      ? ((y = (0, Vn.jsxs)(Vn.Fragment, { children: [g, _] })),
        (t[19] = g),
        (t[20] = _),
        (t[21] = y))
      : (y = t[21]),
    y
  );
}
function Rn(e) {
  return e.url?.trim();
}
var zn, Bn, Vn, Hn;
function Un() {
  return (Un = e(() => {
    ((zn = q()),
      (Bn = B()),
      b(),
      ye(),
      J(),
      Ee(),
      Ct(),
      xt(),
      p(),
      Oe(),
      (Vn = H()),
      i(),
      (Hn = re(
        async () =>
          (
            await T(
              async () => {
                let { ProductReportDialog: e } = await import(
                  `./dialog-458e1857d537.js`
                );
                return { ProductReportDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
              import.meta.url,
            )
          ).ProductReportDialog,
      )));
  }))();
}
function Wn(e) {
  let t = (0, Gn.c)(10),
    { title: n, children: r, showBorder: i } = e,
    a = i === void 0 || i,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = a
        ? (0, Kn.jsx)(`div`, { className: `mx-5 border-t border-default` })
        : null),
      (t[0] = a),
      (t[1] = o));
  let s;
  t[2] === n
    ? (s = t[3])
    : ((s = (0, Kn.jsx)(`div`, {
        className: `flex items-center bg-inherit px-5 pt-6 text-default`,
        children: (0, Kn.jsx)(`h3`, {
          className: `text-[18px] leading-[26px] font-semibold tracking-[-0.45px]`,
          children: n,
        }),
      })),
      (t[2] = n),
      (t[3] = s));
  let c;
  t[4] === r
    ? (c = t[5])
    : ((c = (0, Kn.jsx)(`div`, { className: `px-5 pt-2 pb-6`, children: r })),
      (t[4] = r),
      (t[5] = c));
  let l;
  return (
    t[6] !== o || t[7] !== s || t[8] !== c
      ? ((l = (0, Kn.jsxs)(`section`, {
          className: `bg-inherit`,
          children: [o, s, c],
        })),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
var Gn, Kn;
function qn() {
  return (qn = e(() => {
    ((Gn = q()), (Kn = H()));
  }))();
}
function Jn(e) {
  let t = (0, Xn.c)(112),
    {
      citation: i,
      product: a,
      kind: o,
      impressionKey: s,
      noMarginStart: c,
    } = e,
    u = c !== void 0 && c,
    d = fe(l),
    f = te(),
    p = Ye(),
    [m, h] = (0, Zn.useState)(!1),
    [g, _] = (0, Zn.useState)(0),
    [y, b] = (0, Zn.useState)(!1),
    [x, S] = (0, Zn.useState)(null),
    C;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (e) => {
        if (e == null) return;
        let t = new ResizeObserver((e, t) => {
          let [n] = e;
          n != null &&
            n.contentRect.width > 0 &&
            (S(Math.ceil(n.contentRect.width)), t.disconnect());
        });
        return (t.observe(e), () => t.disconnect());
      }),
      (t[0] = C))
    : (C = t[0]);
  let w = C,
    ee;
  t[1] === i
    ? (ee = t[2])
    : ((ee = (i == null ? [] : [i, ...(i.supporting_websites ?? [])]).flatMap(
        Yn,
      )),
      (t[1] = i),
      (t[2] = ee));
  let T = ee,
    E = T[g] ?? T[0],
    re;
  t[3] !== E ||
  t[4] !== p ||
  t[5] !== g ||
  t[6] !== o ||
  t[7] !== a ||
  t[8] !== d
    ? ((re = (e) => {
        if (p?.productReference == null || E == null) return;
        let {
          entityId: t,
          parentContext: i,
          contentReferenceStartIndex: s,
          ...c
        } = Ft(d, a, p);
        (n(d, mt, {
          ...c,
          actionType: {
            show: ht.CHATGPT_ENGAGEMENT_ACTION_TYPE_SHOWN,
            hover: ht.CHATGPT_ENGAGEMENT_ACTION_TYPE_HOVERED,
            click: ht.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
          }[e],
          contentReferenceType: `webpage`,
          linkAffordance: st.CHATGPT_LINK_AFFORDANCE_PILL,
          linkType:
            o === `review`
              ? ut.CHATGPT_LINK_TYPE_PRODUCT_REVIEW_CITATION
              : ut.CHATGPT_LINK_TYPE_SEARCH_CITATION,
          surfaceLocation:
            o === `review`
              ? dt.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SIDEBAR
              : dt.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
          url: p.shouldBlockExternalEgress ? void 0 : E.href,
        }),
          zt(d, p, `link_action`, `webpage`, {
            url: E.href,
            title: E.title,
            pub_date:
              E.pub_date == null
                ? void 0
                : new Date(E.pub_date * 1e3).toISOString(),
            sub_pill_index: g,
            link_type: `pill`,
            ...r(a.analytics_meta),
            ...(a.product_event_uuid
              ? { product_event_uuid: a.product_event_uuid }
              : {}),
            section: o === `review` ? `product_reviews` : `product_rationale`,
            section_location: `sidebar`,
            action: e,
          }));
      }),
      (t[3] = E),
      (t[4] = p),
      (t[5] = g),
      (t[6] = o),
      (t[7] = a),
      (t[8] = d),
      (t[9] = re))
    : (re = t[9]);
  let D = re,
    O;
  t[10] !== p?.conversationId ||
  t[11] !== p?.messageId ||
  t[12] !== s ||
  t[13] !== o ||
  t[14] !== a.id ||
  t[15] !== a.title
    ? ((O = JSON.stringify([
        p?.conversationId,
        p?.messageId,
        a.id ?? a.title,
        s ?? o,
      ])),
      (t[10] = p?.conversationId),
      (t[11] = p?.messageId),
      (t[12] = s),
      (t[13] = o),
      (t[14] = a.id),
      (t[15] = a.title),
      (t[16] = O))
    : (O = t[16]);
  let k = O,
    ie = E?.href,
    ae;
  t[17] !== E ||
  t[18] !== p?.productReference ||
  t[19] !== g ||
  t[20] !== D ||
  t[21] !== d ||
  t[22] !== k
    ? ((ae = () => {
        if (p?.productReference == null || E == null) return;
        let e = d.get(Qn, k);
        e.has(g) || (D(`show`), e.add(g));
      }),
      (t[17] = E),
      (t[18] = p?.productReference),
      (t[19] = g),
      (t[20] = D),
      (t[21] = d),
      (t[22] = k),
      (t[23] = ae))
    : (ae = t[23]);
  let A = (0, Zn.useEffectEvent)(ae),
    j;
  t[24] === A
    ? (j = t[25])
    : ((j = () => {
        A();
      }),
      (t[24] = A),
      (t[25] = j));
  let M;
  if (
    (t[26] !== g || t[27] !== ie || t[28] !== k
      ? ((M = [k, g, ie]), (t[26] = g), (t[27] = ie), (t[28] = k), (t[29] = M))
      : (M = t[29]),
    (0, Zn.useEffect)(j, M),
    E == null)
  )
    return null;
  let se;
  t[30] !== E.attribution || t[31] !== E.href
    ? ((se = E.attribution ?? qt(E.href)),
      (t[30] = E.attribution),
      (t[31] = E.href),
      (t[32] = se))
    : (se = t[32]);
  let N = se,
    P = E.snippet;
  if (E.pub_date != null) {
    let e = E.pub_date * 1e3,
      n;
    t[33] === e
      ? (n = t[34])
      : ((n = (0, Z.jsx)(ne, {
          value: e,
          year: `numeric`,
          month: `long`,
          day: `numeric`,
        })),
        (t[33] = e),
        (t[34] = n));
    let r = n,
      i;
    (t[35] !== E.snippet || t[36] !== r
      ? ((i = E.snippet
          ? (0, Z.jsx)(v, {
              id: `shopping.productDetails.datedSourceSnippet`,
              defaultMessage: `{date} — {snippet}`,
              description: `Publication date and excerpt in a product-details source preview; date is a formatted date and snippet is source text`,
              values: { date: r, snippet: E.snippet },
            })
          : r),
        (t[35] = E.snippet),
        (t[36] = r),
        (t[37] = i))
      : (i = t[37]),
      (P = i));
  }
  let F;
  t[38] === T.length
    ? (F = t[39])
    : ((F = (e) => {
        (b(!0), _((t) => (t + e + T.length) % T.length));
      }),
      (t[38] = T.length),
      (t[39] = F));
  let I = F,
    R;
  t[40] === D
    ? (R = t[41])
    : ((R = (e) => {
        (e && D(`hover`), h(e), e || (_(0), b(!1)));
      }),
      (t[40] = D),
      (t[41] = R));
  let z;
  t[42] === I
    ? (z = t[43])
    : ((z = (e) => {
        e.key === `Escape`
          ? pe()
          : (e.key === `ArrowLeft` || e.key === `ArrowRight`) &&
            (e.preventDefault(), I(e.key === `ArrowLeft` ? -1 : 1));
      }),
      (t[42] = I),
      (t[43] = z));
  let B;
  t[44] !== g || t[45] !== f || t[46] !== I || t[47] !== T.length
    ? ((B =
        T.length > 1
          ? (0, Z.jsxs)(`div`, {
              className: `flex h-9 items-center justify-between gap-1.5 px-2`,
              children: [
                (0, Z.jsxs)(`div`, {
                  className: `flex gap-1 text-secondary`,
                  children: [
                    (0, Z.jsx)(`button`, {
                      className: `flex size-6 cursor-interaction items-center justify-center rounded-md hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring`,
                      type: `button`,
                      "aria-label": f.formatMessage({
                        id: `chatgpt.citation.hover.previousSource`,
                        defaultMessage: `Previous source`,
                        description: `Accessible label for a button that moves to the previous web citation source in a citation hover carousel`,
                      }),
                      onClick: () => I(-1),
                      children: (0, Z.jsx)(L, {}),
                    }),
                    (0, Z.jsx)(`button`, {
                      className: `flex size-6 cursor-interaction items-center justify-center rounded-md hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring`,
                      type: `button`,
                      "aria-label": f.formatMessage({
                        id: `chatgpt.citation.hover.nextSource`,
                        defaultMessage: `Next source`,
                        description: `Accessible label for a button that moves to the next web citation source in a citation hover carousel`,
                      }),
                      onClick: () => I(1),
                      children: (0, Z.jsx)(ce, {}),
                    }),
                  ],
                }),
                (0, Z.jsx)(`span`, {
                  className: `text-xs text-secondary`,
                  children: (0, Z.jsx)(v, {
                    id: `chatgpt.citation.hover.sourcePosition`,
                    defaultMessage: `{currentSourceNumber}/{sourceCount}`,
                    description: `Position label for the active source in a web citation hover carousel`,
                    values: {
                      currentSourceNumber: g + 1,
                      sourceCount: T.length,
                    },
                  }),
                }),
              ],
            })
          : null),
      (t[44] = g),
      (t[45] = f),
      (t[46] = I),
      (t[47] = T.length),
      (t[48] = B))
    : (B = t[48]);
  let V;
  t[49] === D
    ? (V = t[50])
    : ((V = () => D(`click`)), (t[49] = D), (t[50] = V));
  let H = !p?.shouldBlockExternalEgress,
    U;
  t[51] !== E.href || t[52] !== H
    ? ((U = (0, Z.jsx)(Ve, {
        className: `h-4 w-4 overflow-hidden rounded-full`,
        href: E.href,
        loadRemote: H,
      })),
      (t[51] = E.href),
      (t[52] = H),
      (t[53] = U))
    : (U = t[53]);
  let le;
  t[54] === N
    ? (le = t[55])
    : ((le = (0, Z.jsx)(`span`, {
        className: `truncate text-default`,
        children: N,
      })),
      (t[54] = N),
      (t[55] = le));
  let W;
  t[56] !== U || t[57] !== le
    ? ((W = (0, Z.jsxs)(`div`, {
        className: `flex gap-1.5`,
        children: [U, le],
      })),
      (t[56] = U),
      (t[57] = le),
      (t[58] = W))
    : (W = t[58]);
  let G;
  t[59] === E.title
    ? (G = t[60])
    : ((G = (0, Z.jsx)(`div`, {
        className: `line-clamp-2 text-sm font-medium text-default`,
        children: E.title,
      })),
      (t[59] = E.title),
      (t[60] = G));
  let ue;
  t[61] === P
    ? (ue = t[62])
    : ((ue = (0, Z.jsx)(`div`, {
        className: `line-clamp-2 text-sm text-secondary`,
        children: P,
      })),
      (t[61] = P),
      (t[62] = ue));
  let de;
  t[63] !== E.href || t[64] !== V || t[65] !== W || t[66] !== G || t[67] !== ue
    ? ((de = (0, Z.jsxs)(rt, {
        className: `flex cursor-interaction flex-col gap-2 p-3 no-underline focus-visible:ring-2 focus-visible:ring-ring`,
        href: E.href,
        onClick: V,
        initiator: `markdown_link_click`,
        children: [W, G, ue],
      })),
      (t[63] = E.href),
      (t[64] = V),
      (t[65] = W),
      (t[66] = G),
      (t[67] = ue),
      (t[68] = de))
    : (de = t[68]);
  let K;
  t[69] !== z || t[70] !== B || t[71] !== de
    ? ((K = (0, Z.jsxs)(`div`, {
        className: `w-80 max-w-full overflow-hidden rounded-xl border border-default bg-surface text-start text-sm font-normal text-default`,
        onKeyDown: z,
        role: `presentation`,
        tabIndex: -1,
        children: [B, de],
      })),
      (t[69] = z),
      (t[70] = B),
      (t[71] = de),
      (t[72] = K))
    : (K = t[72]);
  let me = `relative top-[-0.094rem] inline-flex max-w-full translate-y-0.5 items-center select-none ${u ? `` : `ms-1`}`,
    he;
  t[73] === x
    ? (he = t[74])
    : ((he = x == null ? void 0 : { width: x }), (t[73] = x), (t[74] = he));
  let ge = `flex h-4.5 cursor-interaction overflow-hidden rounded-xl ps-1 pe-2 text-[9px] font-medium no-underline! hover:bg-primary-solid hover:text-primary-solid! ${m ? `bg-primary-solid text-primary-solid!` : `bg-surface-secondary text-secondary!`}`,
    _e = E.href,
    ve;
  t[75] === D
    ? (ve = t[76])
    : ((ve = () => D(`click`)), (t[75] = D), (t[76] = ve));
  let ye;
  t[77] === x
    ? (ye = t[78])
    : ((ye = x == null ? void 0 : { maxWidth: x }), (t[77] = x), (t[78] = ye));
  let be;
  t[79] !== f || t[80] !== N || t[81] !== T.length
    ? ((be = f.formatMessage(
        {
          id: `shopping.productDetails.sourceCitation`,
          defaultMessage: `Citation: {sourceName}, {sourceCount, plural, one {# source} other {# sources}}`,
          description: `Accessible label for a source citation pill in the product details panel; source count includes the main and supporting websites`,
        },
        { sourceName: N, sourceCount: T.length },
      )),
      (t[79] = f),
      (t[80] = N),
      (t[81] = T.length),
      (t[82] = be))
    : (be = t[82]);
  let xe = !p?.shouldBlockExternalEgress,
    Se;
  t[83] !== E.href || t[84] !== xe
    ? ((Se = (0, Z.jsx)(Ve, {
        className: `size-3 overflow-hidden rounded-full`,
        globeSize: 12,
        href: E.href,
        loadRemote: xe,
      })),
      (t[83] = E.href),
      (t[84] = xe),
      (t[85] = Se))
    : (Se = t[85]);
  let q;
  t[86] === N
    ? (q = t[87])
    : ((q = (0, Z.jsx)(`span`, {
        className: `max-w-[15ch] grow truncate overflow-hidden text-center`,
        children: N,
      })),
      (t[86] = N),
      (t[87] = q));
  let Ce;
  t[88] !== y || t[89] !== m || t[90] !== T.length
    ? ((Ce =
        T.length > 1 && (!m || !y)
          ? (0, Z.jsx)(`span`, {
              "aria-hidden": !0,
              children: (0, Z.jsx)(v, {
                id: `shopping.productDetails.additionalSourceCount`,
                defaultMessage: `+{count}`,
                description: `Compact count of additional supporting websites in a product-details citation pill`,
                values: { count: T.length - 1 },
              }),
            })
          : null),
      (t[88] = y),
      (t[89] = m),
      (t[90] = T.length),
      (t[91] = Ce))
    : (Ce = t[91]);
  let we;
  t[92] !== Se || t[93] !== q || t[94] !== Ce
    ? ((we = (0, Z.jsx)(`span`, {
        className: `relative flex h-full w-full items-center`,
        children: (0, Z.jsxs)(`span`, {
          className: `flex min-w-0 flex-1 items-center gap-1`,
          children: [Se, q, Ce],
        }),
      })),
      (t[92] = Se),
      (t[93] = q),
      (t[94] = Ce),
      (t[95] = we))
    : (we = t[95]);
  let Te;
  t[96] !== E.href ||
  t[97] !== ge ||
  t[98] !== ve ||
  t[99] !== ye ||
  t[100] !== be ||
  t[101] !== we
    ? ((Te = (0, Z.jsx)(rt, {
        className: ge,
        href: _e,
        onClick: ve,
        style: ye,
        initiator: `markdown_link_click`,
        "aria-label": be,
        children: we,
      })),
      (t[96] = E.href),
      (t[97] = ge),
      (t[98] = ve),
      (t[99] = ye),
      (t[100] = be),
      (t[101] = we),
      (t[102] = Te))
    : (Te = t[102]);
  let J;
  t[103] !== me || t[104] !== he || t[105] !== Te
    ? ((J = (0, Z.jsx)(`span`, {
        ref: w,
        className: me,
        style: he,
        children: Te,
      })),
      (t[103] = me),
      (t[104] = he),
      (t[105] = Te),
      (t[106] = J))
    : (J = t[106]);
  let Ee;
  return (
    t[107] !== m || t[108] !== R || t[109] !== K || t[110] !== J
      ? ((Ee = (0, Z.jsx)(oe, {
          interactive: !0,
          open: m,
          onOpenChange: R,
          delayDuration: 150,
          align: `start`,
          side: `bottom`,
          sideOffset: 6,
          variant: `unstyled`,
          tooltipMaxWidth: `min(20rem, calc(100vw - 16px))`,
          tooltipContent: K,
          children: J,
        })),
        (t[107] = m),
        (t[108] = R),
        (t[109] = K),
        (t[110] = J),
        (t[111] = Ee))
      : (Ee = t[111]),
    Ee
  );
}
function Yn(e) {
  let t = Pe(e.url ?? ``);
  return t ? [{ ...e, href: t }] : [];
}
var Xn, Zn, Z, Qn;
function $n() {
  return ($n = e(() => {
    ((Xn = q()),
      ct(),
      W(),
      (Zn = B()),
      b(),
      nt(),
      Rt(),
      Ze(),
      Nt(),
      Me(),
      J(),
      ee(),
      xe(),
      Ue(),
      P(),
      x(),
      (Z = H()),
      (Qn = o(l, (e) => new Set())));
  }))();
}
function er(e) {
  let t = (0, tr.c)(18),
    { product: n, reference: i, profiler: a, loading: o } = e,
    s = o !== void 0 && o,
    c = fe(d),
    l = Ye(),
    u = (0, nr.useRef)(!1),
    f;
  t[0] === i ? (f = t[1]) : ((f = Ge(i)), (t[0] = i), (t[1] = f));
  let p = f,
    m = !!p?.rationale,
    h;
  t[2] !== l || t[3] !== n || t[4] !== a || t[5] !== c
    ? ((h = () => {
        u.current ||
          ((u.current = !0),
          l?.productReference != null &&
            zt(c, l, `product_sidebar_rationale_loaded`, `product_rationale`, {
              ...r(n.analytics_meta),
              ...(n.product_event_uuid
                ? { product_event_uuid: n.product_event_uuid }
                : {}),
            }),
          a?.logOnce(`render_time_to_rationale`));
      }),
      (t[2] = l),
      (t[3] = n),
      (t[4] = a),
      (t[5] = c),
      (t[6] = h))
    : (h = t[6]);
  let g = (0, nr.useEffectEvent)(h),
    _;
  t[7] !== m || t[8] !== g
    ? ((_ = () => {
        m && g();
      }),
      (t[7] = m),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let y;
  (t[10] === m ? (y = t[11]) : ((y = [m]), (t[10] = m), (t[11] = y)),
    (0, nr.useEffect)(_, y));
  let b = p?.rationale;
  if (!b && !s) return null;
  let x;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, rr.jsx)(v, {
        id: `shopping.productDetails.rationale`,
        defaultMessage: `What to know`,
        description: `Heading for the model's product rationale and key considerations in the product details panel`,
      })),
      (t[12] = x))
    : (x = t[12]);
  let S;
  return (
    t[13] !== p?.grouped_citation ||
    t[14] !== l?.shouldBlockExternalEgress ||
    t[15] !== n ||
    t[16] !== b
      ? ((S = (0, rr.jsx)(Wn, {
          showBorder: !1,
          title: x,
          children: (0, rr.jsx)(`div`, {
            children: b
              ? (0, rr.jsxs)(`div`, {
                  className: `text-default`,
                  children: [
                    (0, rr.jsx)(tt, {
                      className: `inline! w-auto! [&_p]:m-0 [&_p]:inline`,
                      externalResourcePolicy: l?.shouldBlockExternalEgress
                        ? `restricted`
                        : `allow`,
                      textStyle: { kind: `base` },
                      children: b,
                    }),
                    (0, rr.jsx)(Jn, {
                      product: n,
                      citation: p?.grouped_citation,
                      kind: `rationale`,
                    }),
                  ],
                })
              : (0, rr.jsx)(`div`, {
                  className: `text-base text-secondary`,
                  role: `status`,
                  children: (0, rr.jsx)(`span`, {
                    className: `loading-shimmer-pure-text`,
                    children: (0, rr.jsx)(v, {
                      id: `shopping.productDetails.lookingUp`,
                      defaultMessage: `Looking up product details`,
                      description: `Status shown in What to know while the product-details sidebar waits for its product rationale`,
                    }),
                  }),
                }),
          }),
        })),
        (t[13] = p?.grouped_citation),
        (t[14] = l?.shouldBlockExternalEgress),
        (t[15] = n),
        (t[16] = b),
        (t[17] = S))
      : (S = t[17]),
    S
  );
}
var tr, nr, rr;
function ir() {
  return (ir = e(() => {
    ((tr = q()),
      W(),
      je(),
      (nr = B()),
      b(),
      Ze(),
      Nt(),
      Ae(),
      g(),
      qn(),
      $n(),
      (rr = H()));
  }))();
}
function ar(e) {
  let t = (0, lr.c)(18),
    { product: n, reference: i, profiler: a } = e,
    o = fe(d),
    s = Ye(),
    c = (0, ur.useRef)(!1),
    l = et(i),
    u = l != null,
    f;
  t[0] !== s || t[1] !== n || t[2] !== a || t[3] !== o
    ? ((f = () => {
        c.current ||
          ((c.current = !0),
          s?.productReference != null &&
            zt(o, s, `product_sidebar_reviews_loaded`, `product_reviews`, {
              ...r(n.analytics_meta),
              ...(n.product_event_uuid
                ? { product_event_uuid: n.product_event_uuid }
                : {}),
            }),
          a?.logOnce(`render_time_to_first_review`));
      }),
      (t[0] = s),
      (t[1] = n),
      (t[2] = a),
      (t[3] = o),
      (t[4] = f))
    : (f = t[4]);
  let p = (0, ur.useEffectEvent)(f),
    m;
  t[5] !== u || t[6] !== p
    ? ((m = () => {
        u && p();
      }),
      (t[5] = u),
      (t[6] = p),
      (t[7] = m))
    : (m = t[7]);
  let h;
  (t[8] === u ? (h = t[9]) : ((h = [u]), (t[8] = u), (t[9] = h)),
    (0, ur.useEffect)(m, h));
  let g = s?.shouldBlockExternalEgress ? `restricted` : `allow`;
  if (l == null) return null;
  let _ = Wn,
    y;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Q.jsx)(v, {
        id: `shopping.productDetails.reviews`,
        defaultMessage: `What people are saying`,
        description: `Heading for the summary and themes from product reviews in the product details panel`,
      })),
      (t[10] = y))
    : (y = t[10]);
  let b = l.summary
      ? (0, Q.jsx)(tt, {
          className: `-mb-1`,
          externalResourcePolicy: g,
          textStyle: { kind: `base` },
          children: l.summary,
        })
      : null,
    x = l.reviews?.map((e, t) => {
      let r = e.cite ? l.cite_map?.[e.cite] : null,
        i = e.cite ? r?.url : e.cite_url,
        a = null;
      return (
        e.sentiment === `positive`
          ? (a = (0, Q.jsx)(v, {
              id: `shopping.productDetails.sentimentPositiveWithIcon`,
              defaultMessage: `· <icon></icon> Positive`,
              description: `Positive sentiment label after a product review source hostname; icon is a decorative thumbs-up glyph and the dot separates the hostname`,
              values: { icon: cr },
            }))
          : e.sentiment === `negative`
            ? (a = (0, Q.jsx)(v, {
                id: `shopping.productDetails.sentimentNegativeWithIcon`,
                defaultMessage: `· <icon></icon> Negative`,
                description: `Negative sentiment label after a product review source hostname; icon is a decorative thumbs-down glyph and the dot separates the hostname`,
                values: { icon: sr },
              }))
            : (e.sentiment === `mixed` || e.sentiment === `neutral`) &&
              (a = (0, Q.jsx)(v, {
                id: `shopping.productDetails.sentimentMixedWithIcon`,
                defaultMessage: `· <icon></icon> Mixed`,
                description: `Mixed or neutral sentiment label after a product review source hostname; icon is a decorative pair of thumbs and the dot separates the hostname`,
                values: { icon: or },
              })),
        (0, Q.jsxs)(
          `div`,
          {
            className: `relative flex flex-col gap-3`,
            children: [
              (0, Q.jsxs)(`div`, {
                className: `not-prose flex flex-row items-center gap-2`,
                children: [
                  (0, Q.jsx)(Ve, {
                    className: `h-8 w-8 overflow-hidden rounded-full`,
                    href: i ?? ``,
                    loadRemote: g !== `restricted`,
                  }),
                  (0, Q.jsxs)(`div`, {
                    className: `flex flex-col`,
                    children: [
                      (0, Q.jsx)(`div`, {
                        className: `text-[14px] leading-5 font-medium tracking-[-0.18px]`,
                        children: e.source,
                      }),
                      (0, Q.jsxs)(`div`, {
                        className: `flex flex-row items-center gap-1 text-xs leading-4 text-secondary`,
                        children: [
                          (0, Q.jsx)(`span`, {
                            children: i ? qt(i, `hostname`) : ``,
                          }),
                          a,
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, Q.jsxs)(`div`, {
                children: [
                  e.theme
                    ? (0, Q.jsx)(`div`, {
                        className: `font-semibold text-default`,
                        children: (0, Q.jsx)(tt, {
                          className: `inline! w-auto! [&_p]:m-0 [&_p]:inline`,
                          externalResourcePolicy: g,
                          textStyle: { kind: `base` },
                          children: e.theme,
                        }),
                      })
                    : null,
                  (0, Q.jsxs)(`div`, {
                    className: `text-default`,
                    children: [
                      e.summary
                        ? (0, Q.jsx)(tt, {
                            className: `inline! w-auto! [&_p]:m-0 [&_p]:inline`,
                            externalResourcePolicy: g,
                            textStyle: { kind: `base` },
                            children: e.summary,
                          })
                        : null,
                      (0, Q.jsx)(Jn, {
                        product: n,
                        citation: r,
                        kind: `review`,
                        impressionKey: `product-review-${s?.messageId ?? ``}-${String(l.start_idx)}-${t}`,
                        noMarginStart: !0,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          },
          t,
        )
      );
    }),
    S;
  t[11] !== b || t[12] !== x
    ? ((S = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-5`,
        children: [b, x],
      })),
      (t[11] = b),
      (t[12] = x),
      (t[13] = S))
    : (S = t[13]);
  let C;
  return (
    t[14] !== _ || t[15] !== y || t[16] !== S
      ? ((C = (0, Q.jsx)(_, { title: y, children: S })),
        (t[14] = _),
        (t[15] = y),
        (t[16] = S),
        (t[17] = C))
      : (C = t[17]),
    C
  );
}
function or() {
  return (0, Q.jsx)(U, {});
}
function sr() {
  return (0, Q.jsx)(be, {});
}
function cr() {
  return (0, Q.jsx)(A, {});
}
var lr, ur, Q;
function dr() {
  return (dr = e(() => {
    ((lr = q()),
      W(),
      je(),
      (ur = B()),
      b(),
      Ze(),
      Nt(),
      Me(),
      J(),
      Ae(),
      g(),
      qn(),
      $n(),
      (Q = H()));
  }))();
}
function fr(e) {
  let n = (0, mr.c)(8),
    { product: r, loadedProduct: i, entityShareId: a } = e,
    o = F(t, `1595207962`);
  if (a != null) {
    let e;
    return (
      n[0] === a
        ? (e = n[1])
        : ((e = (0, hr.jsx)(
            pr,
            { productLookupKey: void 0, entityShareId: a },
            a,
          )),
          (n[0] = a),
          (n[1] = e)),
      e
    );
  }
  let s = i.product_lookup_key ?? r.product_lookup_key;
  if (!o || !s?.data?.trim() || (s.version !== `0` && s.version !== `1`))
    return null;
  let c;
  n[2] !== s.data || n[3] !== s.version
    ? ((c = { data: s.data, version: s.version }),
      (n[2] = s.data),
      (n[3] = s.version),
      (n[4] = c))
    : (c = n[4]);
  let l;
  return (
    n[5] !== r.id || n[6] !== c
      ? ((l = (0, hr.jsx)(
          pr,
          { productLookupKey: c, entityShareId: void 0 },
          r.id,
        )),
        (n[5] = r.id),
        (n[6] = c),
        (n[7] = l))
      : (l = n[7]),
    l
  );
}
function pr(e) {
  let t = (0, mr.c)(12),
    { productLookupKey: n, entityShareId: r } = e,
    i = fe(d),
    a = te(),
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = a.formatMessage({
        id: `shopping.productShare.button.label`,
        defaultMessage: `Share product`,
        description: `Accessible label and tooltip for the link-sharing button in product details. Creates and copies an unlisted ChatGPT product link, independent of the sender's conversation; keep short.`,
      })),
      (t[0] = a),
      (t[1] = o));
  let s = o,
    l;
  t[2] !== r || t[3] !== n || t[4] !== i
    ? ((l = async (e) => {
        if (r != null) {
          let t = await i.query.fetch(E);
          return (
            e.throwIfAborted(),
            new URL(
              `/products/${r}`,
              t.chatGptApiBaseUrl ?? `https://chatgpt.com`,
            ).toString()
          );
        }
        if (n == null) throw Error(`Product lookup unavailable`);
        let t = i.get(V),
          a = i.get(G),
          o = () => {
            if ((e.throwIfAborted(), i.get(V) !== t || i.get(G) !== a))
              throw new DOMException(`Account changed`, `AbortError`);
            if (!N(i, `1595207962`)) throw Error(`Product sharing unavailable`);
          };
        o();
        let s = t == null,
          l = s ? await $e(`chatgpt_product_entity_share`) : void 0;
        if ((o(), s && !l?.[`OpenAI-Sentinel-Token`]))
          throw Error(`Product sharing verification unavailable`);
        let [u, d] = await Promise.all([
          c.safePost(`/shopping/entity-shares`, {
            requestBody: { product_lookup_key: n },
            additionalHeaders: l,
            signal: e,
          }),
          i.query.fetch(E),
        ]);
        if (
          (o(),
          !/^[A-Za-z0-9_-]{24}$/.test(u.entity_share_id) ||
            u.url !== `https://chatgpt.com/products/${u.entity_share_id}`)
        )
          throw Error(`Product identity mismatch`);
        return new URL(
          `/products/${u.entity_share_id}`,
          d.chatGptApiBaseUrl ?? u.url,
        ).toString();
      }),
      (t[2] = r),
      (t[3] = n),
      (t[4] = i),
      (t[5] = l))
    : (l = t[5]);
  let u;
  t[6] === i
    ? (u = t[7])
    : ((u = () => {
        i.get(M).success(
          (0, hr.jsx)(v, {
            id: `shopping.productShare.toast.copied`,
            defaultMessage: `Product link copied`,
            description: `Success toast after copying a public ChatGPT product link from product details. It reassures the sender that the link is ready to paste; no placeholders.`,
          }),
        );
      }),
      (t[6] = i),
      (t[7] = u));
  let f;
  return (
    t[8] !== s || t[9] !== l || t[10] !== u
      ? ((f = (0, hr.jsx)(Dt, { label: s, getUrl: l, onCopied: u })),
        (t[8] = s),
        (t[9] = l),
        (t[10] = u),
        (t[11] = f))
      : (f = t[11]),
    f
  );
}
var mr, hr;
function gr() {
  return (gr = e(() => {
    ((mr = q()),
      W(),
      b(),
      K(),
      qe(),
      f(),
      D(),
      De(),
      g(),
      Et(),
      w(),
      (hr = H()));
  }))();
}
function _r(e) {
  let t = (0, xr.c)(85),
    {
      product: n,
      profiler: r,
      favoriteProduct: i,
      savedRequest: a,
      entityShareId: o,
      references: s,
      loading: c,
      offersLoading: l,
      relatedProducts: u,
      onSelectProduct: d,
      onClose: f,
      onBrowse: p,
      onBack: m,
    } = e,
    h = i === void 0 ? n : i,
    g = te(),
    y = Ye(),
    b = (0, Sr.useRef)(null),
    x = (0, Sr.useRef)(null),
    C = (0, Sr.useRef)(null),
    [w, ee] = (0, Sr.useState)(!1),
    T;
  t[0] === s ? (T = t[1]) : ((T = s.find(yr)), (t[0] = s), (t[1] = T));
  let E = T,
    ne;
  t[2] === s ? (ne = t[3]) : ((ne = s.find(vr)), (t[2] = s), (t[3] = ne));
  let re = ne,
    D = n.offers?.[0],
    O;
  t[4] === D
    ? (O = t[5])
    : ((O = D?.url ? Pe(D.url) : void 0), (t[4] = D), (t[5] = O));
  let k = O,
    ie = D == null ? `` : nn(D),
    ae,
    oe;
  (t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = () => {
        let e = x.current,
          t = b.current;
        if (e == null || t == null) return;
        let n = new IntersectionObserver(
          (e) => {
            let [t] = e;
            return ee(!t.isIntersecting);
          },
          { root: t },
        );
        return (n.observe(e), () => n.disconnect());
      }),
      (oe = []),
      (t[6] = ae),
      (t[7] = oe))
    : ((ae = t[6]), (oe = t[7])),
    (0, Sr.useEffect)(ae, oe));
  let A = Tt,
    j = !w,
    M;
  t[8] !== g || t[9] !== m
    ? ((M =
        m == null
          ? void 0
          : (0, $.jsx)(_, {
              "aria-label": g.formatMessage({
                id: `shopping.productDetails.backToBrowse`,
                defaultMessage: `Back to browse`,
                description: `Accessible label for the back arrow in shopping product details, returning to the browse results and filters the user was viewing`,
              }),
              color: `ghostActive`,
              size: `entityHeader`,
              onClick: m,
              children: (0, $.jsx)(S, {}),
            })),
      (t[8] = g),
      (t[9] = m),
      (t[10] = M))
    : (M = t[10]);
  let se;
  t[11] === n.title
    ? (se = t[12])
    : ((se = (0, $.jsx)(`div`, {
        className: `line-clamp-1 text-base leading-6 font-semibold`,
        children: n.title,
      })),
      (t[11] = n.title),
      (t[12] = se));
  let N =
      k != null && D != null
        ? (0, $.jsxs)(`button`, {
            className: `inline-flex min-w-0 cursor-interaction items-center gap-1.5 text-xs leading-4 font-normal text-secondary hover:text-default focus-visible:ring-2 focus-visible:ring-ring`,
            type: `button`,
            onClick: () => C.current?.click(),
            "aria-label": g.formatMessage(
              {
                id: `shopping.productDetails.primaryOffer`,
                defaultMessage: `Open offer from {merchantName}`,
                description: `Accessible label for the compact merchant offer below the sticky product title. MerchantName is the seller's displayed name.`,
              },
              { merchantName: ie },
            ),
            children: [
              (0, $.jsx)(Ve, {
                className: `size-[13px] rounded-full border border-default`,
                href: k,
                loadRemote: !y?.shouldBlockExternalEgress,
              }),
              (0, $.jsx)(`span`, { className: `truncate`, children: ie }),
              D.price
                ? (0, $.jsx)(`span`, {
                    className: `shrink-0`,
                    children: (0, $.jsx)(v, {
                      id: `shopping.productDetails.primaryOfferPrice`,
                      defaultMessage: `· {price}`,
                      description: `Price beside the merchant in the sticky product header; price includes its currency`,
                      values: { price: D.price },
                    }),
                  })
                : null,
              (0, $.jsx)(le, {}),
            ],
          })
        : null,
    P;
  t[13] === N
    ? (P = t[14])
    : ((P = (0, $.jsx)(`div`, { className: `min-h-6`, children: N })),
      (t[13] = N),
      (t[14] = P));
  let F;
  t[15] !== se || t[16] !== P
    ? ((F = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-col justify-start gap-0.5 pe-3`,
        children: [se, P],
      })),
      (t[15] = se),
      (t[16] = P),
      (t[17] = F))
    : (F = t[17]);
  let I;
  t[18] !== h || t[19] !== n || t[20] !== a
    ? ((I = (0, $.jsx)(Ht, {
        product: h,
        loadedProduct: n,
        savedRequest: a,
        surface: `product_sidebar`,
      })),
      (t[18] = h),
      (t[19] = n),
      (t[20] = a),
      (t[21] = I))
    : (I = t[21]);
  let L;
  t[22] !== o || t[23] !== h || t[24] !== n
    ? ((L = (0, $.jsx)(fr, { product: h, loadedProduct: n, entityShareId: o })),
      (t[22] = o),
      (t[23] = h),
      (t[24] = n),
      (t[25] = L))
    : (L = t[25]);
  let R = n.id ?? n.url ?? n.title,
    z = a?.origin,
    B;
  t[26] !== f || t[27] !== n || t[28] !== R || t[29] !== z
    ? ((B = (0, $.jsx)(Ln, { product: n, origin: z, onNavigate: f }, R)),
      (t[26] = f),
      (t[27] = n),
      (t[28] = R),
      (t[29] = z),
      (t[30] = B))
    : (B = t[30]);
  let V;
  t[31] !== I || t[32] !== L || t[33] !== B
    ? ((V = (0, $.jsxs)($.Fragment, { children: [I, L, B] })),
      (t[31] = I),
      (t[32] = L),
      (t[33] = B),
      (t[34] = V))
    : (V = t[34]);
  let ce;
  t[35] === g
    ? (ce = t[36])
    : ((ce = g.formatMessage({
        id: `shopping.productDetails.close`,
        defaultMessage: `Close`,
        description: `Accessible label for closing the shopping product details panel`,
      })),
      (t[35] = g),
      (t[36] = ce));
  let H;
  t[37] !== A ||
  t[38] !== f ||
  t[39] !== j ||
  t[40] !== M ||
  t[41] !== F ||
  t[42] !== V ||
  t[43] !== ce
    ? ((H = (0, $.jsx)(`div`, {
        className: `absolute inset-x-0 top-0 z-10`,
        children: (0, $.jsx)(A, {
          isTransparent: j,
          leadingAction: M,
          title: F,
          actions: V,
          onClose: f,
          closeLabel: ce,
        }),
      })),
      (t[37] = A),
      (t[38] = f),
      (t[39] = j),
      (t[40] = M),
      (t[41] = F),
      (t[42] = V),
      (t[43] = ce),
      (t[44] = H))
    : (H = t[44]);
  let U;
  t[45] === n
    ? (U = t[46])
    : ((U = (0, $.jsx)(`div`, {
        ref: x,
        className: `min-h-20`,
        children: (0, $.jsx)(gn, { product: n }),
      })),
      (t[45] = n),
      (t[46] = U));
  let W;
  t[47] === n.title
    ? (W = t[48])
    : ((W = (0, $.jsx)(`h2`, {
        className: `text-xl leading-7 font-semibold text-balance break-words`,
        children: n.title,
      })),
      (t[47] = n.title),
      (t[48] = W));
  let G;
  t[49] === n
    ? (G = t[50])
    : ((G = (0, $.jsx)(br, { product: n })), (t[49] = n), (t[50] = G));
  let ue;
  t[51] !== W || t[52] !== G
    ? ((ue = (0, $.jsxs)(`div`, {
        className: `flex flex-col px-6 pt-4`,
        children: [W, G],
      })),
      (t[51] = W),
      (t[52] = G),
      (t[53] = ue))
    : (ue = t[53]);
  let de;
  t[54] !== l || t[55] !== n
    ? ((de = (0, $.jsx)(kn, { product: n, loading: l, primaryOfferRef: C })),
      (t[54] = l),
      (t[55] = n),
      (t[56] = de))
    : (de = t[56]);
  let fe;
  t[57] !== c || t[58] !== n || t[59] !== r || t[60] !== E
    ? ((fe = (0, $.jsx)(er, {
        product: n,
        reference: E,
        loading: c,
        profiler: r,
      })),
      (t[57] = c),
      (t[58] = n),
      (t[59] = r),
      (t[60] = E),
      (t[61] = fe))
    : (fe = t[61]);
  let K;
  t[62] !== n || t[63] !== r || t[64] !== re
    ? ((K = (0, $.jsx)(ar, { product: n, reference: re, profiler: r })),
      (t[62] = n),
      (t[63] = r),
      (t[64] = re),
      (t[65] = K))
    : (K = t[65]);
  let pe;
  t[66] !== p || t[67] !== d || t[68] !== n || t[69] !== u
    ? ((pe = (0, $.jsx)(un, {
        products: u,
        parentProduct: n,
        onSelectProduct: d,
        onBrowse: p,
      })),
      (t[66] = p),
      (t[67] = d),
      (t[68] = n),
      (t[69] = u),
      (t[70] = pe))
    : (pe = t[70]);
  let me;
  t[71] !== U ||
  t[72] !== ue ||
  t[73] !== de ||
  t[74] !== fe ||
  t[75] !== K ||
  t[76] !== pe
    ? ((me = (0, $.jsxs)(`div`, {
        ref: b,
        className: `h-full min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain pb-6 group-has-[[data-vto-product-action=detail]]/product-details:pb-30 md:group-has-[[data-vto-product-action=detail]]/product-details:pb-28`,
        "data-testid": `shopping-product-details`,
        children: [U, ue, de, fe, K, pe],
      })),
      (t[71] = U),
      (t[72] = ue),
      (t[73] = de),
      (t[74] = fe),
      (t[75] = K),
      (t[76] = pe),
      (t[77] = me))
    : (me = t[77]);
  let he;
  t[78] !== y || t[79] !== n
    ? ((he =
        y == null
          ? null
          : (0, $.jsx)(tn, {
              product: n,
              context: y,
              surface: `product_detail`,
            })),
      (t[78] = y),
      (t[79] = n),
      (t[80] = he))
    : (he = t[80]);
  let ge;
  return (
    t[81] !== H || t[82] !== me || t[83] !== he
      ? ((ge = (0, $.jsxs)(`div`, {
          className: `group/product-details relative h-full min-h-0 bg-surface text-default`,
          "data-shopping-panel-content": `product`,
          children: [H, me, he],
        })),
        (t[81] = H),
        (t[82] = me),
        (t[83] = he),
        (t[84] = ge))
      : (ge = t[84]),
    ge
  );
}
function vr(e) {
  return e.type === `product_reviews`;
}
function yr(e) {
  return e.type === `product_rationale`;
}
function br(e) {
  let t = (0, xr.c)(10),
    { product: n } = e,
    r = te();
  if (n.rating == null || (n.num_reviews != null && n.num_reviews < 20))
    return null;
  let i;
  t[0] !== r || t[1] !== n.rating
    ? ((i = r.formatNumber(n.rating, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })),
      (t[0] = r),
      (t[1] = n.rating),
      (t[2] = i))
    : (i = t[2]);
  let a = i,
    o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsx)(we, {})), (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] !== r || t[5] !== n.num_reviews || t[6] !== a
    ? ((s =
        n.num_reviews != null && n.num_reviews > 100
          ? (0, $.jsx)(v, {
              id: `shopping.productDetails.ratingWithCount`,
              defaultMessage: `{rating} ({count})`,
              description: `Product rating with a compact count of reviews in parentheses`,
              values: {
                rating: a,
                count: r.formatNumber(n.num_reviews, {
                  notation: `compact`,
                  maximumFractionDigits: 1,
                }),
              },
            })
          : a),
      (t[4] = r),
      (t[5] = n.num_reviews),
      (t[6] = a),
      (t[7] = s))
    : (s = t[7]);
  let c;
  return (
    t[8] === s
      ? (c = t[9])
      : ((c = (0, $.jsxs)(`div`, {
          className: `mt-1 inline-flex items-center gap-1 text-base leading-5 font-normal`,
          children: [o, s],
        })),
        (t[8] = s),
        (t[9] = c)),
    c
  );
}
var xr, Sr, $;
function Cr() {
  return (Cr = e(() => {
    ((xr = q()),
      (Sr = B()),
      b(),
      Ze(),
      wt(),
      Vt(),
      C(),
      Me(),
      J(),
      Ue(),
      $t(),
      hn(),
      Cn(),
      In(),
      Un(),
      ir(),
      dr(),
      gr(),
      ($ = H()));
  }))();
}
export { rn as a, an as i, Cr as n, on as o, ln as r, _r as t };
//# sourceMappingURL=details-5a889c6bd811.js.map
