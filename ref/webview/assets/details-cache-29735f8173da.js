import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B7t as n,
  Bvt as r,
  D$ as i,
  Gvt as a,
  P$ as o,
  RSt as s,
  ZRt as c,
  f7t as l,
  ikt as u,
  kAt as d,
  lA as f,
  lkt as p,
  mkt as m,
  nzt as h,
  rFt as g,
  sA as _,
  tFt as v,
} from "./app-shared-122c56612a72.js";
import {
  Akn as y,
  CDn as b,
  Ckn as x,
  Kkn as S,
  SDn as C,
  Wxn as w,
  iAn as T,
  lkn as E,
  mkn as D,
  nAn as O,
  uAn as k,
  xkn as A,
  zkn as j,
} from "./app-initial-69cd8dbddec5.js";
import { n as M, t as N } from "./product-request-context-2efc7cdf65d6.js";
function P(e) {
  return e.shopping_vto?.version === `v0`
    ? [...new Set(e.shopping_vto.generated_images?.map((e) => e.vto_image_url))]
    : [];
}
function F(e) {
  let t = P(e);
  return (
    e.id != null &&
    e.shopping_vto?.eligible === !0 &&
    e.image_urls?.some((e) => !t.includes(e)) === !0
  );
}
function I(e, t) {
  if (t.shopping_vto === null) return null;
  if (t.shopping_vto == null) return e.shopping_vto;
  if (e.shopping_vto?.version !== `v0` || t.shopping_vto.version !== `v0`)
    return t.shopping_vto;
  let n = t.image_urls ?? e.image_urls,
    r = [
      ...(e.shopping_vto.generated_images ?? []),
      ...(t.shopping_vto.generated_images ?? []),
    ].filter(
      (e, t, r) =>
        r.findIndex((t) => t.original_image_url === e.original_image_url) ===
          t && n?.includes(e.original_image_url),
    );
  return { ...e.shopping_vto, ...t.shopping_vto, generated_images: r };
}
function L() {
  return (L = e(() => {}))();
}
function R(e, t = `short`) {
  try {
    let n = new URL(e).hostname.replace(/^www\./, ``);
    return t === `hostname` ? n : n.replace(/\.[^.]*$/, ``);
  } catch {
    return e;
  }
}
function z() {
  return (z = e(() => {}))();
}
function B(e, t, n) {
  let r = e.offers;
  if (t.offers != null) {
    r = [...(e.offers ?? [])];
    for (let e of t.offers) {
      let t = r.findIndex((t) => U(t, e));
      t === -1 ? r.push(e) : (r[t] = e);
    }
  }
  return {
    ...e,
    ...t,
    description: t.description ?? e.description,
    price: t.price ?? e.price,
    merchants: t.merchants ?? e.merchants,
    product_lookup_key: t.product_lookup_key ?? e.product_lookup_key,
    showcase_metadata: t.showcase_metadata ?? e.showcase_metadata,
    shopping_vto: I(e, t),
    image_urls:
      t.image_urls == null
        ? e.image_urls
        : [...new Set([...(n.image_urls ?? []), ...t.image_urls])],
    offers: r,
  };
}
function V(e, t) {
  return (0, W.default)(
    [...t, ...e].filter(
      (e) => e.type === `product_rationale` || e.type === `product_reviews`,
    ),
    `type`,
  );
}
function H(e, t) {
  let n = e.contentReferences.flatMap((t, n) =>
    e.contentReferenceMessageIds != null &&
    e.contentReferenceMessageIds[n] !== e.messageId
      ? []
      : D(t),
  );
  return (0, W.default)(n, (e) => e.id ?? e.url ?? e.title).filter(
    (e) => (e.id ?? e.url ?? e.title) !== (t.id ?? t.url ?? t.title),
  );
}
function U(e, t) {
  let n = e.seller_name?.trim() || e.marketplace_seller?.trim(),
    r = t.seller_name?.trim() || t.marketplace_seller?.trim(),
    i = e.url?.trim() ? R(e.url.trim(), `hostname`) : null,
    a = t.url?.trim() ? R(t.url.trim(), `hostname`) : null;
  return n && r
    ? n === r && (!i || !a || i === a)
    : n || r
      ? !!i && i === a
      : i && a
        ? i === a
        : (e.merchant_name?.trim() || null) ===
          (t.merchant_name?.trim() || null);
}
var W;
function G() {
  return (G = e(() => {
    ((W = t(d(), 1)), x());
  }))();
}
function K(e, t, n) {
  return q(e, e.get(Y, t), n);
}
function q(e, t = new Set(), n = { hasFirstOffer: !1, hasAllOffers: !1 }) {
  let r = performance.now(),
    i = f(e),
    a = new Set();
  return {
    logOnce(o, s) {
      let c =
        o === `render_time_to_first_offer` || o === `render_time_to_all_offers`;
      if (a.has(o) || (c && t.has(o))) return;
      (a.add(o), c && t.add(o));
      let l =
          (o === `render_time_to_first_offer` && n.hasFirstOffer) ||
          (o === `render_time_to_all_offers` && n.hasAllOffers),
        u = s ?? (l ? 0 : performance.now() - r);
      i.hist(
        `shopping`,
        `product_sidebar_timing_duration_ms`,
        { timing: o },
        u,
      );
      let d = e.get(h),
        f = J[o];
      d.isChatgptBrowserReplacement &&
        f != null &&
        d.logEventWithStatsig?.(f, void 0, u, { statsigOnly: !0 });
    },
  };
}
var J, Y;
function X() {
  return (X = e(() => {
    (l(),
      _(),
      c(),
      o(),
      (J = {
        fetch_to_all_offers: `product_sidebar_fetch_to_all_offers_ms`,
        fetch_to_first_offer: `product_sidebar_fetch_to_first_offer_ms`,
        render_time_to_all_offers: `product_sidebar_render_to_all_offers_ms`,
        render_time_to_first_offer: `product_sidebar_render_to_first_offer_ms`,
        render_time_to_first_review: `product_sidebar_time_to_reviews_ms`,
        render_time_to_rationale: `product_sidebar_time_to_rationale_ms`,
      }),
      (Y = n(i, (e) => new Set())));
  }))();
}
function ee(e, t, n, r) {
  if (
    e.value.routeKind !== `chatgpt-thread` ||
    n.shouldBlockExternalEgress ||
    e.get(u) == null ||
    N(e, n, t).isSourceCatalog
  )
    return;
  let i = Z(e, t, n, r);
  Promise.all([i.loadOffers(), i.loadReviews(!0)]);
}
function Z(e, t, n, i, a) {
  let { product: o, reference: c } =
      `title` in t
        ? { product: t, reference: void 0 }
        : { product: void 0, reference: t.reference },
    l = e.get(u),
    d = e.get(p),
    f = e.get(S, n.conversationId)?.[n.messageId ?? ``]?.message?.metadata
      ?.citation_ledger_pending_products,
    m =
      !n.isReadOnly &&
      !n.isTemporaryChat &&
      n.messageId != null &&
      o?.id != null &&
      !o.product_lookup_key &&
      Array.isArray(f) &&
      f.includes(o.id)
        ? {
            conversation_id: n.conversationId,
            message_id: n.messageId,
            product_id: o.id,
          }
        : void 0,
    h = e.get(O, n.conversationId),
    g =
      o == null
        ? [n.conversationId, n.messageId, c, h]
        : [o.id || o.query || o.title, o.product_lookup_key ?? null],
    _ = e.get(Q, {
      accountId: l,
      userId: d,
      kind: `offers`,
      identity: JSON.stringify(g),
    }),
    v = e.get(y, n.conversationId),
    b = h ?? c?.shared_conversation_id ?? v ?? n.conversationId,
    x = a ?? (o == null ? void 0 : N(e, n, o).rewrittenQueries),
    w = e.get(Q, {
      accountId: l,
      userId: d,
      kind: `reviews`,
      identity: JSON.stringify([b, n.messageId, ...g, x ?? null, i]),
    });
  return {
    offers: _,
    reviews: w,
    loadOffers: (t) => {
      let i = o ?? e.get(w.state$).product;
      return i == null
        ? Promise.resolve()
        : _.ensure(
            i,
            !1,
            (t) => {
              let a = {
                  product_query: i.title,
                  product_lookup_key: i.product_lookup_key,
                  ledger_source: m,
                },
                o = () =>
                  r.streamPost(`/search/product_update`, {
                    body: JSON.stringify(a),
                    onEvent: (e) => {
                      let n = A(e.data);
                      n != null && t.onProduct(n);
                    },
                    onComplete: t.onComplete,
                    onError: t.onError,
                  });
              return m == null
                ? o()
                : e
                    .when((e) => {
                      if (
                        e.get(_.state$).status !== `loading` ||
                        !k(e.get(T, n.conversationId))
                      )
                        return !0;
                      let t = e.get(S, n.conversationId);
                      if (t == null) return !1;
                      let r = s({
                        mapping: t,
                        current_node: m.message_id,
                      }).find((e) => e.author.role === `user`);
                      return (
                        r != null &&
                        !s({
                          mapping: t,
                          current_node: e.get(j, n.conversationId),
                        }).some((e) => e.id === r.id)
                      );
                    })
                    .then(
                      () => (
                        t.signal.throwIfAborted(),
                        (m.conversation_id =
                          e.get(y, n.conversationId) ?? n.conversationId),
                        o()
                      ),
                    );
            },
            t,
            n.productReference != null,
          );
    },
    loadReviews: (t, r) => {
      if (n.messageId == null) return Promise.resolve();
      let a = n.messageId;
      return w.ensure(
        o,
        t,
        async (n) => {
          let r = {
            category: `generic_entity`,
            conversation_id: b,
            message_id: a,
            locale: i,
          };
          return (
            c == null
              ? o.product_lookup_key?.variant_options_query
                ? ((r.category = `product`),
                  (r.product_params = {
                    product_query: o.title,
                    product_lookup_key: o.product_lookup_key,
                  }))
                : (r.generic_entity_params = {
                    category: `product_rationale_and_reviews`,
                    name: o.title,
                    extra_params: {
                      product_lookup_key: o.product_lookup_key,
                      rewritten_queries: x,
                    },
                  })
              : ((r.category = `reference_entity`),
                (r.reference_entity_params = {
                  ...c,
                  shared_conversation_id: h ?? c.shared_conversation_id,
                })),
            (
              await e.get(C).startSidebarConversationStream({
                cacheOnly: t,
                startupSignal: n.signal,
                request: r,
                onUpdate: ({ message: e }) => {
                  let t = E(e.metadata);
                  for (let e of t) for (let t of D(e)) n.onProduct(t);
                  n.onReferences(t);
                },
                onComplete: n.onComplete,
                onError: n.onError,
              })
            ).streamRequestId
          );
        },
        r,
        n.productReference != null,
      );
    },
  };
}
var Q;
function $() {
  return ($ = e(() => {
    (l(),
      x(),
      g(),
      m(),
      b(),
      a(),
      w(),
      M(),
      o(),
      G(),
      X(),
      (Q = n(i, (e, { signal: t, scope: n }) => {
        let r = t({ product: void 0, references: [], status: `idle` }),
          i = null,
          a = (t, o, s, c, l = !1) => {
            if (c?.aborted || n.get(u) !== e.accountId || n.get(p) !== e.userId)
              return Promise.resolve();
            if (i != null) {
              let e = i;
              return e.cacheOnly && !o
                ? e.promise.then(() => {
                    if (!e.cancelled) return a(t, o, s, c, l);
                  })
                : e.promise;
            }
            if (n.get(r).status === `success`) return Promise.resolve();
            let d = new AbortController(),
              f = () => {},
              m = new Promise((e) => {
                f = e;
              }),
              h = { promise: m, controller: d, cacheOnly: o, cancelled: !1 };
            i = h;
            let g = n.get(C),
              _ = n.get(v).pathname,
              y,
              b,
              x = !1,
              S = !1,
              w = l ? q(n) : void 0,
              T = () => d.abort(),
              E = (e) => {
                i === h &&
                  ((i = null),
                  d.signal.removeEventListener(`abort`, D),
                  c?.removeEventListener(`abort`, T),
                  b?.(),
                  n.set(r, (t) => ({ ...t, status: e })),
                  f());
              },
              D = () => {
                ((h.cancelled = !0), y != null && g.cancelStream(y), E(`idle`));
              };
            if (
              (d.signal.addEventListener(`abort`, D, { once: !0 }),
              c?.addEventListener(`abort`, T, { once: !0 }),
              n.set(r, (e) => ({ ...e, status: `loading` })),
              (b = n.watch(
                (t) => (
                  (t.get(u) !== e.accountId ||
                    t.get(p) !== e.userId ||
                    t.get(v).pathname !== _) &&
                    d.abort(),
                  T
                ),
              )),
              d.signal.aborted)
            )
              return m;
            try {
              let a = s({
                signal: d.signal,
                onProduct: (a) => {
                  i === h &&
                    ((x = !0),
                    e.kind === `offers` &&
                      (w?.logOnce(`time_to_product_entity`),
                      a.shopping_vto?.eligible === !0 &&
                        w?.logOnce(`fetch_to_virtual_try_on_eligible`),
                      (a.offers?.length ?? 0) > 0 &&
                        ((S = !0), w?.logOnce(`fetch_to_first_offer`))),
                    n.set(r, (e) => ({
                      ...e,
                      product: B(e.product ?? t ?? a, a, t ?? a),
                    })));
                },
                onReferences: (e) => {
                  if (i !== h) return;
                  let t = V([], e);
                  t.length !== 0 &&
                    ((x = !0),
                    t.some((e) => e.type === `product_reviews`) &&
                      w?.logOnce(`time_to_first_review`),
                    t.some((e) => e.type === `product_rationale`) &&
                      w?.logOnce(`time_to_rationale`),
                    n.set(r, (e) => ({
                      ...e,
                      references: V(e.references, t),
                    })));
                },
                onComplete: () => {
                  i === h &&
                    (S && w?.logOnce(`fetch_to_all_offers`),
                    t == null && n.get(r).product == null
                      ? E(`error`)
                      : E(o && !x ? `idle` : `success`));
                },
                onError: () => E(`error`),
              });
              typeof a == `string`
                ? (y = a)
                : a
                    .then((e) => {
                      ((y = e), d.signal.aborted && g.cancelStream(e));
                    })
                    .catch(() => E(d.signal.aborted ? `idle` : `error`));
            } catch {
              E(`error`);
            }
            return m;
          };
        return { state$: r, ensure: a, cancel: () => i?.controller.abort() };
      })));
  }))();
}
export {
  X as a,
  B as c,
  P as d,
  L as f,
  K as i,
  R as l,
  $ as n,
  H as o,
  F as p,
  ee as r,
  G as s,
  Z as t,
  z as u,
};
//# sourceMappingURL=details-cache-29735f8173da.js.map
