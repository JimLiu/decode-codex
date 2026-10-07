import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Ayt as n,
  B7t as r,
  BPt as i,
  Bvt as a,
  D$ as o,
  E4 as s,
  FE as c,
  GJt as l,
  Gvt as u,
  HMt as d,
  Hcn as f,
  Hdn as p,
  IE as m,
  JJt as h,
  KJt as g,
  ME as _,
  Nin as v,
  Oin as y,
  P$ as b,
  P4 as x,
  PE as S,
  QT as C,
  Rdn as w,
  Rin as T,
  Ry as E,
  Sdn as D,
  Stn as O,
  UT as k,
  Ucn as A,
  Uyt as j,
  W7t as M,
  WMt as ee,
  WT as N,
  XT as P,
  Y4 as te,
  YMt as ne,
  ZRt as re,
  _7t as ie,
  cC as ae,
  cE as oe,
  cfn as se,
  dYt as ce,
  eln as F,
  f7t as I,
  fYt as le,
  i6 as ue,
  ikt as L,
  lE as R,
  lkt as z,
  m7t as de,
  mkt as fe,
  nzt as pe,
  oC as B,
  pC as me,
  pYt as he,
  qJt as ge,
  rFt as _e,
  sfn as ve,
  tFt as ye,
  uYt as be,
  udn as xe,
  vtt as Se,
  xtn as Ce,
  y7t as we,
  zPt as Te,
  zy as Ee,
} from "./app-shared-122c56612a72.js";
import {
  Akn as De,
  CDn as Oe,
  Ckn as V,
  Es as ke,
  JHt as Ae,
  Jf as H,
  SDn as je,
  SFn as Me,
  Wxn as U,
  XHt as W,
  XOn as G,
  YHt as Ne,
  YOn as K,
  Yf as Pe,
  do as Fe,
  ks as Ie,
  lkn as Le,
  mkn as Re,
  po as ze,
  qHt as Be,
  vFn as Ve,
} from "./app-initial-69cd8dbddec5.js";
import { f as He, n as Ue } from "./chatgpt_engagement-c4bdc2e975a1.js";
import { n as We, t as Ge } from "./entity-sheet-header-24163a1f2132.js";
import { n as Ke, t as qe } from "./image-source-link-ed1a8a5d6baa.js";
import {
  C as Je,
  E as Ye,
  S as Xe,
  b as Ze,
  c as Qe,
  g as $e,
  h as et,
  m as tt,
  p as nt,
  s as rt,
  u as it,
  x as at,
  y as ot,
} from "./chatgpt-product-analytics-ab2a5be7c53f.js";
import {
  a as st,
  c as ct,
  d as lt,
  i as ut,
  l as dt,
  n as ft,
  o as pt,
  r as mt,
  s as ht,
  t as gt,
} from "./product-image-placeholder-6e22af1b5621.js";
import { n as _t, t as vt } from "./panel-transition-44353133ec66.js";
function yt() {
  return {
    id: crypto.randomUUID(),
    viewState$: M(n, {
      columnCount: 2,
      columnWidth: null,
      pinnedRows: null,
      selectedFilters: null,
      scrollTop: 0,
    }),
    shownProductKeys: new Set(),
  };
}
function bt() {
  return (bt = e(() => {
    (I(), j());
  }))();
}
function xt(e, t, n) {
  return e.get(Ct, {
    accountId: t.accountId,
    userId: e.get(z),
    conversationId: e.get(De, t.turn.conversationId) ?? t.turn.conversationId,
    messageId: t.rootMessageId,
    imageUrl: (n.content_url ?? n.thumbnail_url ?? n.url ?? ``).replace(
      /^http:\/\//i,
      `https://`,
    ),
  });
}
async function St(e, t) {
  for (let n of new Set([e.content_url, e.thumbnail_url]))
    if (n) {
      t.throwIfAborted();
      try {
        let e = await a.safePost(`/files/import_image`, {
          requestBody: {
            content_url: n.replace(/^http:\/\//i, `https://`),
            upload_source: `shop_this_look`,
          },
          signal: t,
        });
        return {
          content_type: `image_asset_pointer`,
          asset_pointer: `file-service://${e.file_id}`,
          width: e.width,
          height: e.height,
          size_bytes: e.size_bytes,
        };
      } catch {
        t.throwIfAborted();
      }
    }
  throw Error(`Unable to import shopping image`);
}
var Ct;
function wt() {
  return (wt = e(() => {
    (I(),
      V(),
      _e(),
      fe(),
      Oe(),
      u(),
      U(),
      Te(),
      b(),
      bt(),
      (Ct = r(o, (e, { signal: t, scope: n }) => {
        let r = t({
            products: [],
            categories: [],
            status: `idle`,
            includeConversationHistory: !0,
          }),
          a = yt(),
          o;
        return {
          result$: r,
          session: a,
          load: (t, s = n.get(r).includeConversationHistory) => {
            let c = n.get(r);
            if (
              n.get(L) !== e.accountId ||
              n.get(z) !== e.userId ||
              (s === c.includeConversationHistory &&
                (c.status === `loading` || c.status === `done`))
            )
              return;
            o?.abort();
            let l = new AbortController();
            o = l;
            let u = n.get(je),
              d = n.get(ye).pathname,
              f = new Map(),
              p = new Map(),
              m,
              h,
              g,
              _ = () => l.abort(),
              v = (e) => {
                o === l &&
                  ((o = void 0),
                  clearTimeout(g),
                  l.signal.removeEventListener(`abort`, y),
                  h?.(),
                  n.set(r, (t) => ({ ...t, status: e })));
              },
              y = () => {
                (m != null && u.cancelStream(m), v(`error`));
              };
            (l.signal.addEventListener(`abort`, y, { once: !0 }),
              n.set(a.viewState$, (e) => ({
                ...e,
                selectedFilters: [],
                scrollTop: 0,
                pinnedRows: null,
              })),
              n.set(r, {
                products: [],
                categories: [],
                status: `loading`,
                includeConversationHistory: s,
              }),
              (g = setTimeout(_, 12e4)),
              (h = n.watch(
                ({ get: t }) => (
                  (t(L) !== e.accountId ||
                    t(z) !== e.userId ||
                    t(ye).pathname !== d) &&
                    _(),
                  _
                ),
              )),
              (async () => {
                try {
                  let a = await St(t, l.signal);
                  (l.signal.throwIfAborted(),
                    (m = (
                      await u.startSidebarConversationStream({
                        startupSignal: l.signal,
                        request: {
                          category: `shop_image`,
                          conversation_id: e.conversationId,
                          message_id: e.messageId,
                          locale: n.get(i).locale,
                          shop_image_params: {
                            image: a,
                            include_conversation_history: s,
                          },
                        },
                        onUpdate: ({ message: e }) => {
                          if (o === l) {
                            for (let t of Le(e.metadata)) {
                              let e = Re(t);
                              for (let t of e) t.id && f.set(t.id, t);
                              let n =
                                t.type === `products` &&
                                typeof t.category == `string`
                                  ? t.category.trim()
                                  : void 0;
                              if (n && e.length > 0) {
                                let t = p.get(n) ?? new Set();
                                for (let n of e) n.id && t.add(n.id);
                                p.set(n, t);
                              }
                            }
                            n.set(r, () => ({
                              products: [...f.values()],
                              categories: [...p].map(([e, t]) => ({
                                label: e,
                                productIds: [...t],
                              })),
                              status: `loading`,
                              includeConversationHistory: s,
                            }));
                          }
                        },
                        onComplete: () => v(`done`),
                        onError: () => v(`error`),
                      })
                    ).streamRequestId),
                    l.signal.aborted && u.cancelStream(m));
                } catch {
                  v(`error`);
                }
              })());
          },
        };
      })));
  }))();
}
function Tt(e, t, n) {
  return n == null || t === 2
    ? e % t
    : e < 2 * n
      ? e % 2
      : e < t * n
        ? Math.floor(e / n)
        : (e - t * n) % t;
}
function Et(e, t, n, r = null) {
  let i = !1,
    a,
    o = e.clientWidth,
    s = t.childElementCount,
    c = r,
    l,
    u = !1,
    d = _(),
    f = !1,
    p = e.scrollTop,
    m = e.parentElement ?? e;
  function h() {
    return t.querySelectorAll(`[data-shopping-browse-product-key]`);
  }
  function g(t) {
    let n = e.getBoundingClientRect(),
      r = n.height / e.offsetHeight;
    return (t.getBoundingClientRect().top - n.top) / r;
  }
  function _() {
    if (e.offsetHeight === 0) return null;
    let n = e.getBoundingClientRect(),
      r = null,
      i = null;
    for (let e of h()) {
      let a = e.dataset.shoppingBrowseProductKey,
        o = e.getBoundingClientRect();
      if (
        a == null ||
        o.bottom <= n.top ||
        o.top >= n.bottom ||
        o.right <= n.left ||
        o.left >= n.right
      )
        continue;
      let s = g(e);
      ((r == null || Math.abs(s) < Math.abs(r.top)) && (r = { key: a, top: s }),
        (e.parentElement === t.children[0] ||
          e.parentElement === t.children[1]) &&
          (i == null || Math.abs(s) < Math.abs(i.top)) &&
          (i = { key: a, top: s }));
    }
    return i ?? r;
  }
  function v() {
    if (e.offsetHeight === 0) return null;
    let n = e.getBoundingClientRect().bottom,
      r = 0;
    for (let e of t.children) {
      let t = e.querySelectorAll(`[data-shopping-browse-product-key]`);
      for (let e = 0; e < t.length; e += 1)
        t[e].getBoundingClientRect().top < n && (r = Math.max(r, e + 1));
    }
    return r === 0 ? null : r;
  }
  function y() {
    if (
      i ||
      !e.isConnected ||
      !t.isConnected ||
      e.offsetHeight === 0 ||
      t.childElementCount !== s
    )
      return;
    let n = d,
      r =
        n == null
          ? null
          : Array.from(h()).find(
              (e) => e.dataset.shoppingBrowseProductKey === n.key,
            );
    (n != null && r != null && e.offsetHeight > 0
      ? ((e.scrollTop += g(r) - n.top), (d = { key: n.key, top: g(r) }))
      : (d = _()),
      (p = e.scrollTop));
  }
  let b = () => {
      e.clientWidth === o &&
        (!f || t.childElementCount === s) &&
        e.scrollTop !== p &&
        ((f = !1), (d = _()), (p = e.scrollTop));
    },
    x = () => {
      ((f = !1),
        (d = _()),
        (p = e.scrollTop),
        s === 2 && c != null && l != null && ((c = null), n(s, c, l)));
    },
    S = new ResizeObserver((r) => {
      let d = r.find(({ target: t }) => t === e);
      if (
        i ||
        !e.isConnected ||
        e.clientWidth <= 0 ||
        (d != null && d.contentRect.width <= 0)
      )
        return;
      let p = d?.contentRect.width;
      if (p != null && p !== a) {
        ((a = p), (o = e.clientWidth), (f = !0));
        let r = Number.parseFloat(getComputedStyle(t).columnGap),
          i = Math.min(5, Math.max(2, Math.floor((p + r) / (240 + r)))),
          d = i === 5 ? null : Math.min(240, (p - r) / 2),
          m = c;
        (i > 2 ? ((u = !0), (c ??= v())) : u && (c = null),
          (i !== s || d !== l || c !== m) && ((s = i), (l = d), n(i, c, l)));
      }
      f && y();
    }),
    C = new MutationObserver(() => {
      (s > 2 &&
        c == null &&
        l !== void 0 &&
        ((c = v()), c != null && n(s, c, l)),
        f ? y() : (d = _()));
    });
  (S.observe(e),
    S.observe(t),
    C.observe(t, {
      childList: !0,
      subtree: !0,
      attributes: !0,
      attributeFilter: [`style`],
    }),
    e.addEventListener(`scroll`, b, { passive: !0 }));
  for (let e of [`wheel`, `touchstart`, `pointerdown`, `keydown`])
    m.addEventListener(e, x, { passive: !0 });
  return () => {
    ((i = !0),
      S.disconnect(),
      C.disconnect(),
      e.removeEventListener(`scroll`, b));
    for (let e of [`wheel`, `touchstart`, `pointerdown`, `keydown`])
      m.removeEventListener(e, x);
  };
}
function Dt(e) {
  let t = (0, Ot.c)(29),
    {
      session: r,
      products: i,
      isLoading: a,
      isFetching: o,
      header: s,
      children: c,
      onScrollContainerChange: l,
    } = e,
    u = de(n),
    d = we(r.viewState$),
    { columnCount: p, columnWidth: m, pinnedRows: h, selectedFilters: g } = d,
    _ = we(N),
    [v, y] = (0, kt.useState)(null),
    b = (0, kt.useRef)(null),
    x;
  t[0] !== l || t[1] !== u || t[2] !== r.viewState$ || t[3] !== d.scrollTop
    ? ((x = (e) => {
        if ((y(e), l?.(e), e != null))
          return (
            (e.scrollTop = d.scrollTop),
            () => {
              let t = e.scrollTop;
              u.set(r.viewState$, (e) =>
                e.scrollTop === t ? e : { ...e, scrollTop: t },
              );
            }
          );
      }),
      (t[0] = l),
      (t[1] = u),
      (t[2] = r.viewState$),
      (t[3] = d.scrollTop),
      (t[4] = x))
    : (x = t[4]);
  let S = R(x),
    C;
  t[5] !== u || t[6] !== v || t[7] !== r.viewState$
    ? ((C = () => {
        if (v != null && b.current != null)
          return Et(
            v,
            b.current,
            (e, t, n) =>
              u.set(r.viewState$, (r) =>
                r.columnCount === e && r.pinnedRows === t && r.columnWidth === n
                  ? r
                  : { ...r, columnCount: e, pinnedRows: t, columnWidth: n },
              ),
            u.get(r.viewState$).pinnedRows,
          );
      }),
      (t[5] = u),
      (t[6] = v),
      (t[7] = r.viewState$),
      (t[8] = C))
    : (C = t[8]);
  let w;
  (t[9] !== u || t[10] !== v || t[11] !== g || t[12] !== r
    ? ((w = [u, v, g, r]),
      (t[9] = u),
      (t[10] = v),
      (t[11] = g),
      (t[12] = r),
      (t[13] = w))
    : (w = t[13]),
    (0, kt.useEffect)(C, w));
  let T;
  t[14] !== p ||
  t[15] !== m ||
  t[16] !== a ||
  t[17] !== h ||
  t[18] !== i ||
  t[19] !== _
    ? ((T = Array.from({ length: p }, (e, t) =>
        (0, q.jsxs)(
          O.div,
          {
            className: f(
              `flex min-w-0 flex-col gap-4`,
              m == null ? `flex-1` : `flex-none`,
            ),
            style: { width: m ?? void 0 },
            initial: t < 2 ? !1 : { opacity: 0 },
            animate: { opacity: 1 },
            transition: _ ? { duration: 0 } : { ...Ve, duration: 0.3 },
            children: [
              i?.map((e, n) => (Tt(n, p, h) === t ? e : null)),
              a
                ? (0, q.jsxs)(q.Fragment, {
                    children: [
                      (0, q.jsx)(H, {
                        className: `aspect-square w-full rounded-xl`,
                      }),
                      (0, q.jsx)(H, {
                        className: `aspect-square w-full rounded-xl`,
                      }),
                    ],
                  })
                : null,
            ],
          },
          t,
        ),
      )),
      (t[14] = p),
      (t[15] = m),
      (t[16] = a),
      (t[17] = h),
      (t[18] = i),
      (t[19] = _),
      (t[20] = T))
    : (T = t[20]);
  let E;
  t[21] !== o || t[22] !== T
    ? ((E = (0, q.jsx)(`div`, {
        ref: b,
        className: `flex gap-4`,
        "aria-busy": o,
        "data-testid": `shopping-browse-grid`,
        children: T,
      })),
      (t[21] = o),
      (t[22] = T),
      (t[23] = E))
    : (E = t[23]);
  let D;
  return (
    t[24] !== c || t[25] !== s || t[26] !== S || t[27] !== E
      ? ((D = (0, q.jsxs)(`div`, {
          ref: S,
          className: `min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-4`,
          children: [s, E, c],
        })),
        (t[24] = c),
        (t[25] = s),
        (t[26] = S),
        (t[27] = E),
        (t[28] = D))
      : (D = t[28]),
    D
  );
}
var Ot, kt, q;
function At() {
  return (At = e(() => {
    ((Ot = ve()),
      A(),
      Ce(),
      I(),
      (kt = se()),
      Me(),
      Pe(),
      j(),
      k(),
      oe(),
      (q = F()));
  }))();
}
function jt(e, n, r, i) {
  let a = e.get(De, n.turn.conversationId) ?? n.turn.conversationId,
    o = Nt.safeParse(r).data,
    s = {
      conversationId: a,
      productId: r.id,
      productEventUuid: o?.product_event_uuid ?? void 0,
      productUrl: r.url,
      productTitle: r.title,
      productHostname: URL.parse(r.url)?.hostname,
      productMerchants: r.merchants ?? void 0,
      contentReferenceType: `products`,
      messageId: n.rootMessageId,
      turnIndex: void 0,
      turnId: void 0,
      contentReferenceId: `${n.rootMessageId}-0`,
    },
    c = {
      ...s,
      productIndex: i,
      productProvider: r.metadata_sources?.[0] ?? void 0,
      hasPopularTag:
        o?.popularity_metadata?.product_tags?.includes(`popular`) ?? !1,
    };
  (t(e, Ze, { ...s, productIndex: i }),
    t(e, Je, c),
    t(e, at, { ...c, type: Xe.CHATGPT_PRODUCT_INTERACTION_EVENT_TYPE_SHOWN }));
  let l = Re({ type: `products`, products: [r] })[0];
  if (l != null) {
    let t = {
      ...n.turn,
      messageId: n.rootMessageId,
      productReference: { type: `products`, start_idx: 0 },
    };
    (et(
      e,
      t,
      t.productReference,
      l,
      ke.CHATGPT_CONTENT_REFERENCE_EVENT_TYPE_SEARCH_REFERENCE_SHOWN,
      (n) => ot(e, t, t.productReference, l, i, `shown`, `shopping_browse`, n),
    ),
      Qe(e, l, `products`, `shown`),
      nt(
        e,
        l,
        {
          ...t,
          productReference: { ...n.sourceContentReference, type: `products` },
        },
        Ue.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SHOPPING_BROWSE,
        i,
      ));
  }
  let u = e.get(pe);
  u.isChatgptBrowserReplacement ||
    u.logEventWithStatsig?.(`search_content_reference_shown`, {
      conversation_id: a,
      message_id: n.rootMessageId,
      type: `products`,
      ...Object.fromEntries(
        Object.entries(r.analytics_meta ?? {}).map(([e, t]) => [e, String(t)]),
      ),
      action: `browse_product_shown`,
      content_reference_start_index: `0`,
      product_index: String(i + 1),
      product_id: r.id,
      product_event_uuid: String(r.product_event_uuid),
      product_title: r.title,
      product_url: r.url,
    });
}
function Mt(e, t) {
  let n = 0,
    r = !1,
    i = () => {
      let i = e.scrollTop,
        a = i > n;
      ((n = i), !r && a && i > 0 && ((r = !0), t(i)));
    };
  return (
    e.addEventListener(`scroll`, i, { passive: !0 }),
    () => e.removeEventListener(`scroll`, i)
  );
}
var Nt;
function Pt() {
  return (Pt = e(() => {
    (Ie(),
      He(),
      Ye(),
      V(),
      xe(),
      re(),
      it(),
      rt(),
      tt(),
      U(),
      $e(),
      (Nt = w({
        product_event_uuid: p().nullish(),
        popularity_metadata: w({ product_tags: D(p()).nullish() }).nullish(),
      })));
  }))();
}
function Ft(e) {
  let t = (0, Bt.c)(17),
    {
      product: n,
      context: r,
      session: i,
      index: a,
      description: s,
      descriptionLoading: c,
      onBack: l,
    } = e,
    u = de(o),
    d = `${n.id}-${a}`,
    f;
  t[0] === n
    ? (f = t[1])
    : ((f = Re({ type: `products`, products: [n] })), (t[0] = n), (t[1] = f));
  let p = f[0];
  if (p == null) return null;
  let m;
  t[2] !== r ||
  t[3] !== a ||
  t[4] !== d ||
  t[5] !== n ||
  t[6] !== u ||
  t[7] !== i.shownProductKeys
    ? ((m = () => {
        i.shownProductKeys.has(d) ||
          (i.shownProductKeys.add(d), jt(u, r, n, a));
      }),
      (t[2] = r),
      (t[3] = a),
      (t[4] = d),
      (t[5] = n),
      (t[6] = u),
      (t[7] = i.shownProductKeys),
      (t[8] = m))
    : (m = t[8]);
  let h;
  return (
    t[9] !== r ||
    t[10] !== s ||
    t[11] !== c ||
    t[12] !== a ||
    t[13] !== l ||
    t[14] !== p ||
    t[15] !== m
      ? ((h = (0, J.jsx)(It, {
          product: p,
          context: r,
          index: a,
          description: s,
          descriptionLoading: c,
          onBack: l,
          onVisible: m,
        })),
        (t[9] = r),
        (t[10] = s),
        (t[11] = c),
        (t[12] = a),
        (t[13] = l),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
function It(e) {
  let t = (0, Bt.c)(53),
    {
      product: n,
      context: r,
      index: i,
      description: a,
      descriptionLoading: o,
      onBack: s,
      onVisible: c,
    } = e,
    l = `${n.id}-${i}`,
    u;
  t[0] === n.image_urls
    ? (u = t[1])
    : ((u = n.image_urls?.join()), (t[0] = n.image_urls), (t[1] = u));
  let d;
  t[2] !== n || t[3] !== u
    ? ((d = (0, J.jsx)(Lt, { product: n }, u)),
      (t[2] = n),
      (t[3] = u),
      (t[4] = d))
    : (d = t[4]);
  let f;
  t[5] === n.title
    ? (f = t[6])
    : ((f = (0, J.jsx)(`div`, {
        className: `line-clamp-2 text-sm font-medium text-default`,
        children: n.title,
      })),
      (t[5] = n.title),
      (t[6] = f));
  let p;
  t[7] === a
    ? (p = t[8])
    : ((p = a
        ? (0, J.jsx)(`div`, {
            className: `text-sm text-secondary`,
            children: a,
          })
        : null),
      (t[7] = a),
      (t[8] = p));
  let m;
  t[9] !== a || t[10] !== o
    ? ((m = !a && o ? (0, J.jsx)(H, { className: `h-4 w-full` }) : null),
      (t[9] = a),
      (t[10] = o),
      (t[11] = m))
    : (m = t[11]);
  let h;
  t[12] === n.price
    ? (h = t[13])
    : ((h = n.price
        ? (0, J.jsx)(`span`, { className: `shrink-0`, children: n.price })
        : null),
      (t[12] = n.price),
      (t[13] = h));
  let g;
  t[14] !== n.merchants || t[15] !== n.price
    ? ((g =
        n.price && n.merchants
          ? (0, J.jsx)(`span`, {
              "aria-hidden": !0,
              className: `before:content-['·']`,
            })
          : null),
      (t[14] = n.merchants),
      (t[15] = n.price),
      (t[16] = g))
    : (g = t[16]);
  let _;
  t[17] === n.merchants
    ? (_ = t[18])
    : ((_ = n.merchants
        ? (0, J.jsx)(`span`, { className: `truncate`, children: n.merchants })
        : null),
      (t[17] = n.merchants),
      (t[18] = _));
  let v;
  t[19] !== h || t[20] !== g || t[21] !== _
    ? ((v = (0, J.jsxs)(`div`, {
        className: `flex min-w-0 gap-1 text-sm text-secondary`,
        children: [h, g, _],
      })),
      (t[19] = h),
      (t[20] = g),
      (t[21] = _),
      (t[22] = v))
    : (v = t[22]);
  let y;
  t[23] !== f || t[24] !== p || t[25] !== m || t[26] !== v
    ? ((y = (0, J.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-1 px-1`,
        children: [f, p, m, v],
      })),
      (t[23] = f),
      (t[24] = p),
      (t[25] = m),
      (t[26] = v),
      (t[27] = y))
    : (y = t[27]);
  let b;
  t[28] !== y || t[29] !== d
    ? ((b = (0, J.jsxs)(J.Fragment, { children: [d, y] })),
      (t[28] = y),
      (t[29] = d),
      (t[30] = b))
    : (b = t[30]);
  let x = b,
    S;
  t[31] === c
    ? (S = t[32])
    : ((S = (e) => {
        if (e == null || c == null) return;
        let t = new IntersectionObserver((e) => {
          let [n] = e;
          n.isIntersecting && (c(), t.disconnect());
        });
        return (t.observe(e), () => t.disconnect());
      }),
      (t[31] = c),
      (t[32] = S));
  let C;
  t[33] !== r.rootMessageId || t[34] !== r.turn
    ? ((C = {
        ...r.turn,
        messageId: r.rootMessageId,
        productDetailsInteractionSource: `browse`,
        productEngagementSurfaceLocation:
          Ue.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_SHOPPING_BROWSE,
      }),
      (t[33] = r.rootMessageId),
      (t[34] = r.turn),
      (t[35] = C))
    : (C = t[35]);
  let w;
  t[36] === x
    ? (w = t[37])
    : ((w = (0, J.jsx)(`div`, {
        className: `flex w-full min-w-0 flex-col gap-2 rounded-xl pb-2 text-start`,
        children: x,
      })),
      (t[36] = x),
      (t[37] = w));
  let T;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = { type: `products`, start_idx: 0 }), (t[38] = T))
    : (T = t[38]);
  let E;
  t[39] !== x ||
  t[40] !== r.sourceContentReference ||
  t[41] !== i ||
  t[42] !== s ||
  t[43] !== n ||
  t[44] !== w
    ? ((E = (0, J.jsx)(ht, {
        className: `flex w-full min-w-0 flex-col gap-2 rounded-xl pb-2 text-start cursor-interaction outline-none focus-visible:ring-2 focus-visible:ring-ring`,
        fallback: w,
        product: n,
        productIndex: i,
        reference: T,
        onBack: s,
        surfaceLocation: `shopping_browse`,
        engagementReference: r.sourceContentReference,
        children: x,
      })),
      (t[39] = x),
      (t[40] = r.sourceContentReference),
      (t[41] = i),
      (t[42] = s),
      (t[43] = n),
      (t[44] = w),
      (t[45] = E))
    : (E = t[45]);
  let D;
  t[46] !== C || t[47] !== E
    ? ((D = (0, J.jsx)(Fe, { value: C, children: E })),
      (t[46] = C),
      (t[47] = E),
      (t[48] = D))
    : (D = t[48]);
  let O;
  return (
    t[49] !== l || t[50] !== S || t[51] !== D
      ? ((O = (0, J.jsx)(`div`, {
          ref: S,
          className: `w-full min-w-0`,
          "data-shopping-browse-product-key": l,
          "data-testid": `shopping-browse-product`,
          children: D,
        })),
        (t[49] = l),
        (t[50] = S),
        (t[51] = D),
        (t[52] = O))
      : (O = t[52]),
    O
  );
}
function Lt(e) {
  let t = (0, Bt.c)(16),
    { product: n } = e,
    r = de(l),
    [i, a] = (0, Vt.useState)(0),
    o;
  t[0] === n.image_urls
    ? (o = t[1])
    : ((o = n.image_urls?.map(zt).filter(Rt)),
      (t[0] = n.image_urls),
      (t[1] = o));
  let s = o,
    c = s?.[i],
    u = !s?.length,
    d;
  t[2] !== n || t[3] !== r
    ? ((d = () => {
        pt(r, {
          product: n,
          productId: n.id ?? ``,
          imageUrl: ``,
          citationType: `browse`,
          surface: `browse`,
          reason: `missing_url`,
        });
      }),
      (t[2] = n),
      (t[3] = r),
      (t[4] = d))
    : (d = t[4]);
  let f = (0, Vt.useEffectEvent)(d),
    p;
  t[5] !== f || t[6] !== u
    ? ((p = () => {
        u && f();
      }),
      (t[5] = f),
      (t[6] = u),
      (t[7] = p))
    : (p = t[7]);
  let m;
  (t[8] !== u || t[9] !== n.id
    ? ((m = [u, n.id]), (t[8] = u), (t[9] = n.id), (t[10] = m))
    : (m = t[10]),
    (0, Vt.useEffect)(p, m));
  let h;
  return (
    t[11] !== i || t[12] !== n || t[13] !== c || t[14] !== s?.length
      ? ((h = (0, J.jsx)(`div`, {
          className: `relative isolate aspect-square w-full overflow-hidden rounded-xl bg-artifact-photo-paper`,
          "data-shopping-browse-product-image": !0,
          children: c
            ? (0, J.jsx)(
                mt,
                {
                  className: `m-0 block h-full w-full object-contain mix-blend-darken select-none`,
                  src: c,
                  alt: n.title,
                  loading: `lazy`,
                  draggable: !1,
                  product: n,
                  imageAnalytics: { citationType: `browse`, surface: `browse` },
                  hasFallbackImage: i + 1 < (s?.length ?? 0),
                  loadTimeoutMs: 8e3,
                  onError: () => a(i + 1),
                },
                c,
              )
            : (0, J.jsx)(gt, { alt: n.title }),
        })),
        (t[11] = i),
        (t[12] = n),
        (t[13] = c),
        (t[14] = s?.length),
        (t[15] = h))
      : (h = t[15]),
    h
  );
}
function Rt(e) {
  return e != null;
}
function zt(e) {
  return K(e);
}
var Bt, Vt, J;
function Ht() {
  return (Ht = e(() => {
    ((Bt = ve()),
      He(),
      I(),
      V(),
      (Vt = se()),
      ct(),
      ze(),
      ut(),
      st(),
      ft(),
      Pt(),
      Pe(),
      G(),
      g(),
      b(),
      (J = F()));
  }))();
}
function Ut(e) {
  let t = (0, qt.c)(54),
    { context: n, image: r, isFullWidth: i, onBack: a } = e,
    s = de(o),
    c;
  t[0] !== n || t[1] !== r || t[2] !== s
    ? ((c = xt(s, n, r)), (t[0] = n), (t[1] = r), (t[2] = s), (t[3] = c))
    : (c = t[3]);
  let l = c,
    u = we(l.result$),
    d = we(l.session.viewState$).selectedFilters?.[0],
    [f, p] = (0, Jt.useState)(null),
    m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = []), (t[4] = m))
    : (m = t[4]);
  let [h, g] = (0, Jt.useState)(m),
    y = (0, Jt.useId)(),
    b;
  if (t[5] !== u.categories || t[6] !== u.products || t[7] !== d) {
    let e = u.categories.find((e) => {
      let { label: t } = e;
      return t === d;
    })?.productIds;
    ((b =
      e == null
        ? u.products
        : u.products.filter((t) => t.id != null && e.includes(t.id))),
      (t[5] = u.categories),
      (t[6] = u.products),
      (t[7] = d),
      (t[8] = b));
  } else b = t[8];
  let x = b,
    S;
  t[9] !== l.session.viewState$ || t[10] !== s || t[11] !== f
    ? ((S = () => {
        (s.set(l.session.viewState$, Kt), f?.scrollTo({ top: 0 }));
      }),
      (t[9] = l.session.viewState$),
      (t[10] = s),
      (t[11] = f),
      (t[12] = S))
    : (S = t[12]);
  let C = S,
    w;
  t[13] !== h || t[14] !== r.content_url || t[15] !== r.thumbnail_url
    ? ((w = [r.content_url, r.thumbnail_url]
        .map(Gt)
        .find((e) => e && !h.includes(e))),
      (t[13] = h),
      (t[14] = r.content_url),
      (t[15] = r.thumbnail_url),
      (t[16] = w))
    : (w = t[16]);
  let T = w,
    D = r.url != null && /^https?:\/\//i.test(r.url) ? r.url : void 0,
    O = l.session,
    k;
  if (t[17] !== n || t[18] !== a || t[19] !== x) {
    let e;
    (t[21] !== n || t[22] !== a
      ? ((e = (e, t) =>
          (0, Y.jsx)(
            It,
            { product: e, context: n, index: t, onBack: a },
            e.id,
          )),
        (t[21] = n),
        (t[22] = a),
        (t[23] = e))
      : (e = t[23]),
      (k = x.map(e)),
      (t[17] = n),
      (t[18] = a),
      (t[19] = x),
      (t[20] = k));
  } else k = t[20];
  let A = u.status === `loading`,
    j = u.status === `loading`,
    M;
  t[24] !== n ||
  t[25] !== h ||
  t[26] !== y ||
  t[27] !== r ||
  t[28] !== T ||
  t[29] !== i ||
  t[30] !== l ||
  t[31] !== C ||
  t[32] !== u.categories ||
  t[33] !== u.includeConversationHistory ||
  t[34] !== s ||
  t[35] !== d ||
  t[36] !== D
    ? ((M =
        i && u.categories.length === 0
          ? void 0
          : (0, Y.jsxs)(`div`, {
              className: `flex flex-col gap-5 pb-5`,
              children: [
                i
                  ? null
                  : (0, Y.jsxs)(Y.Fragment, {
                      children: [
                        T
                          ? (0, Y.jsx)(`img`, {
                              className: `max-h-96 w-full rounded-xl object-contain`,
                              src: T,
                              alt: r.title ?? ``,
                              referrerPolicy: `no-referrer`,
                              onError: () => g([...h, T]),
                            })
                          : null,
                        D
                          ? (0, Y.jsx)(qe, {
                              className: `inline-flex items-center gap-1 text-sm text-secondary`,
                              href: D,
                              title: r.title,
                              conversationId: n.turn.conversationId,
                              loadRemote:
                                n.turn.shouldBlockExternalEgress !== !0,
                            })
                          : null,
                        (0, Y.jsx)(`hr`, { className: `border-default` }),
                        (0, Y.jsx)(`h2`, {
                          className: `text-lg font-semibold text-default select-none`,
                          children: (0, Y.jsx)(v, {
                            id: `shopping.image.similarProducts`,
                            defaultMessage: `Similar products`,
                            description: `Heading above products similar to the selected image`,
                          }),
                        }),
                      ],
                    }),
                u.categories.length > 0
                  ? (0, Y.jsxs)(`div`, {
                      className: `hide-scrollbar flex min-w-0 gap-2 overflow-x-auto py-1 select-none`,
                      children: [
                        (0, Y.jsx)(_, {
                          color: d == null ? `accentSubtle` : `outlineSurface`,
                          size: `dialog`,
                          radius: `full`,
                          "aria-pressed": d == null,
                          onClick: () => {
                            (s.set(l.session.viewState$, Wt), C());
                          },
                          children: (0, Y.jsx)(v, {
                            id: `shopping.image.allCategories`,
                            defaultMessage: `All`,
                            description: `Filter showing all categories of products found in the image`,
                          }),
                        }),
                        u.categories.map((e) => {
                          let { label: t } = e;
                          return (0, Y.jsx)(
                            _,
                            {
                              color:
                                d === t ? `accentSubtle` : `outlineSurface`,
                              size: `dialog`,
                              radius: `full`,
                              "aria-pressed": d === t,
                              onClick: () => {
                                (s.set(l.session.viewState$, (e) => ({
                                  ...e,
                                  selectedFilters: [t],
                                })),
                                  C());
                              },
                              children: t,
                            },
                            t,
                          );
                        }),
                      ],
                    })
                  : null,
                i
                  ? null
                  : (0, Y.jsxs)(`div`, {
                      className: `relative flex items-center gap-2 text-sm text-secondary select-none`,
                      children: [
                        (0, Y.jsx)(E, {
                          id: y,
                          variant: `accent`,
                          checked: u.includeConversationHistory,
                          onCheckedChange: (e) => {
                            (C(), l.load(r, e));
                          },
                        }),
                        (0, Y.jsx)(`label`, {
                          htmlFor: y,
                          children: (0, Y.jsx)(v, {
                            id: `shopping.image.includeHistory`,
                            defaultMessage: `Include conversation history`,
                            description: `Checkbox controlling whether the current conversation informs products found for this image`,
                          }),
                        }),
                      ],
                    }),
              ],
            })),
      (t[24] = n),
      (t[25] = h),
      (t[26] = y),
      (t[27] = r),
      (t[28] = T),
      (t[29] = i),
      (t[30] = l),
      (t[31] = C),
      (t[32] = u.categories),
      (t[33] = u.includeConversationHistory),
      (t[34] = s),
      (t[35] = d),
      (t[36] = D),
      (t[37] = M))
    : (M = t[37]);
  let ee;
  t[38] !== r || t[39] !== l || t[40] !== C || t[41] !== u.status
    ? ((ee =
        u.status === `error`
          ? (0, Y.jsxs)(`div`, {
              className: `flex flex-col items-center gap-3 py-8`,
              role: `alert`,
              children: [
                (0, Y.jsx)(v, {
                  id: `shopping.image.error`,
                  defaultMessage: `Couldn't load products for this image`,
                  description: `Error when finding products similar to an image fails`,
                }),
                (0, Y.jsx)(_, {
                  color: `secondary`,
                  onClick: () => {
                    (C(), l.load(r));
                  },
                  children: (0, Y.jsx)(v, {
                    id: `shopping.image.retry`,
                    defaultMessage: `Try again`,
                    description: `Retry finding products for the selected image`,
                  }),
                }),
              ],
            })
          : null),
      (t[38] = r),
      (t[39] = l),
      (t[40] = C),
      (t[41] = u.status),
      (t[42] = ee))
    : (ee = t[42]);
  let N;
  t[43] !== x.length || t[44] !== u.status
    ? ((N =
        u.status === `done` && x.length === 0
          ? (0, Y.jsx)(`div`, {
              className: `py-8 text-center text-secondary`,
              children: (0, Y.jsx)(v, {
                id: `shopping.image.empty`,
                defaultMessage: `No similar products found`,
                description: `Empty state when image shopping returns no matching products`,
              }),
            })
          : null),
      (t[43] = x.length),
      (t[44] = u.status),
      (t[45] = N))
    : (N = t[45]);
  let P;
  return (
    t[46] !== l.session ||
    t[47] !== M ||
    t[48] !== ee ||
    t[49] !== N ||
    t[50] !== k ||
    t[51] !== A ||
    t[52] !== j
      ? ((P = (0, Y.jsxs)(Dt, {
          session: O,
          products: k,
          isLoading: A,
          isFetching: j,
          onScrollContainerChange: p,
          header: M,
          children: [ee, N],
        })),
        (t[46] = l.session),
        (t[47] = M),
        (t[48] = ee),
        (t[49] = N),
        (t[50] = k),
        (t[51] = A),
        (t[52] = j),
        (t[53] = P))
      : (P = t[53]),
    P
  );
}
function Wt(e) {
  return { ...e, selectedFilters: [] };
}
function Gt(e) {
  return K(e ?? ``);
}
function Kt(e) {
  return { ...e, scrollTop: 0, pinnedRows: null };
}
var qt, Jt, Y;
function Yt() {
  return (Yt = e(() => {
    ((qt = ve()),
      I(),
      (Jt = se()),
      y(),
      Ke(),
      S(),
      Ee(),
      G(),
      b(),
      At(),
      Ht(),
      wt(),
      (Y = F()));
  }))();
}
function Xt(e) {
  return [
    ...(e.facets?.flatMap(
      (e) =>
        e.options?.flatMap((t) =>
          t.selected ? [JSON.stringify([`facet`, e.key, t.label])] : [],
        ) ?? [],
    ) ?? []),
    ...(e.tags?.flatMap((e) =>
      e.selected ? [JSON.stringify([`tag`, e.label])] : [],
    ) ?? []),
    ...(e.structured?.flatMap((e) =>
      e.options.flatMap((t) =>
        t.selected
          ? [JSON.stringify([e.kind, t.label, t.min_price, t.max_price])]
          : [],
      ),
    ) ?? []),
  ];
}
function Zt(e, t) {
  if (e == null || t == null) return e;
  let n = new Set(t);
  return {
    ...e,
    facets: e.facets?.map((e) => ({
      ...e,
      options: e.options?.map((t) => ({
        ...t,
        selected: n.has(JSON.stringify([`facet`, e.key, t.label])),
      })),
    })),
    tags: e.tags?.map((e) => ({
      ...e,
      selected: n.has(JSON.stringify([`tag`, e.label])),
    })),
    structured: e.structured?.map((e) => ({
      ...e,
      options: e.options.map((t) => ({
        ...t,
        selected: n.has(
          JSON.stringify([e.kind, t.label, t.min_price, t.max_price]),
        ),
      })),
    })),
  };
}
function Qt(e, t) {
  return t.kind === `facet`
    ? {
        ...e,
        facets: e.facets?.map((e) =>
          e.key === t.key
            ? {
                ...e,
                options: e.options?.map((n, r) => ({
                  ...n,
                  selected:
                    r === t.index
                      ? !n.selected
                      : e.selection_mode !== `single` && n.selected,
                })),
              }
            : e,
        ),
      }
    : t.kind === `tag`
      ? {
          ...e,
          tags: e.tags?.map((e, n) =>
            n === t.index ? { ...e, selected: !e.selected } : e,
          ),
        }
      : {
          ...e,
          structured: e.structured?.map((e) => ({
            ...e,
            options: e.options.map((e, n) => ({
              ...e,
              selected: n === t.index && !e.selected,
            })),
          })),
        };
}
function $t(e) {
  let t = (0, nn.c)(20),
    { filters: n, loading: r, onChange: i } = e,
    a = T(),
    o;
  t[0] !== n || t[1] !== i
    ? ((o = (e) => {
        n != null && i(Qt(n, e));
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o))
    : (o = t[2]);
  let s = o;
  if (n == null && r) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsxs)(`div`, {
            className: `flex gap-2`,
            role: `status`,
            children: [
              (0, X.jsx)(H, { className: `h-9 w-20` }),
              (0, X.jsx)(H, { className: `h-9 w-24` }),
              (0, X.jsx)(H, { className: `h-9 w-20` }),
            ],
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let c;
  t[4] === a
    ? (c = t[5])
    : ((c = a.formatMessage({
        id: `shopping.browse.price`,
        defaultMessage: `Price`,
        description: `Label for the shopping browse price filter menu`,
      })),
      (t[4] = a),
      (t[5] = c));
  let l = c,
    u;
  t[6] !== n?.structured || t[7] !== l || t[8] !== s
    ? ((u = n?.structured?.map((e) =>
        (0, X.jsx)(
          en,
          {
            label: l,
            options: e.options,
            onSelect: (e) => s({ kind: `price_ranges`, index: e }),
          },
          e.kind,
        ),
      )),
      (t[6] = n?.structured),
      (t[7] = l),
      (t[8] = s),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] !== n?.facets || t[11] !== s
    ? ((d = n?.facets?.map((e) =>
        (0, X.jsx)(
          en,
          {
            label: e.label ?? e.key,
            options: e.options ?? [],
            onSelect: (t) => s({ kind: `facet`, key: e.key, index: t }),
          },
          e.key,
        ),
      )),
      (t[10] = n?.facets),
      (t[11] = s),
      (t[12] = d))
    : (d = t[12]);
  let f;
  t[13] !== n?.tags || t[14] !== s
    ? ((f = n?.tags?.map((e, t) =>
        (0, X.jsx)(
          _,
          {
            color: e.selected ? `accentSubtle` : `outlineSurface`,
            size: `dialog`,
            radius: `full`,
            "aria-pressed": e.selected === !0,
            onClick: () => s({ kind: `tag`, index: t }),
            children: e.label,
          },
          e.label,
        ),
      )),
      (t[13] = n?.tags),
      (t[14] = s),
      (t[15] = f))
    : (f = t[15]);
  let p;
  return (
    t[16] !== u || t[17] !== d || t[18] !== f
      ? ((p = (0, X.jsxs)(`div`, {
          className: `hide-scrollbar flex min-w-0 gap-2 overflow-x-auto py-1 select-none`,
          children: [u, d, f],
        })),
        (t[16] = u),
        (t[17] = d),
        (t[18] = f),
        (t[19] = p))
      : (p = t[19]),
    p
  );
}
function en(e) {
  let t = (0, nn.c)(19),
    { label: n, options: r, onSelect: i } = e,
    a = T(),
    o;
  t[0] === r ? (o = t[1]) : ((o = r.filter(tn)), (t[0] = r), (t[1] = o));
  let s = o,
    c = s.length > 0 ? `accentSubtle` : `outlineSurface`,
    l;
  t[2] !== a || t[3] !== n
    ? ((l = a.formatMessage(
        {
          id: `shopping.browse.filterOptions`,
          defaultMessage: `Open {filter} filter options`,
          description: `Accessible label for a shopping browse filter menu. Filter is the server-provided category, such as Fit or Color`,
        },
        { filter: n },
      )),
      (t[2] = a),
      (t[3] = n),
      (t[4] = l))
    : (l = t[4]);
  let u = s.length === 0 ? n : s[0].label,
    d;
  t[5] === s.length
    ? (d = t[6])
    : ((d =
        s.length > 1
          ? (0, X.jsx)(v, {
              id: `shopping.browse.additionalFilters`,
              defaultMessage: `+{count}`,
              description: `Number of additional selected options in a shopping filter pill`,
              values: { count: s.length - 1 },
            })
          : null),
      (t[5] = s.length),
      (t[6] = d));
  let f;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(ue, {})), (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] !== c || t[9] !== l || t[10] !== u || t[11] !== d
    ? ((p = (0, X.jsxs)(_, {
        color: c,
        size: `dialog`,
        radius: `full`,
        "aria-label": l,
        children: [u, d, f],
      })),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u),
      (t[11] = d),
      (t[12] = p))
    : (p = t[12]);
  let m;
  t[13] !== i || t[14] !== r
    ? ((m =
        r.length === 0
          ? (0, X.jsx)(ae.Message, {
              children: (0, X.jsx)(v, {
                id: `shopping.browse.loadingOptions`,
                defaultMessage: `Loading options…`,
                description: `Status while shopping browse filter options load`,
              }),
            })
          : r.map((e, t) =>
              (0, X.jsx)(
                ae.CheckboxItem,
                {
                  checked: e.selected === !0,
                  closeOnSelect: !0,
                  onSelect: () => i(t),
                  children: e.label,
                },
                e.label,
              ),
            )),
      (t[13] = i),
      (t[14] = r),
      (t[15] = m))
    : (m = t[15]);
  let h;
  return (
    t[16] !== p || t[17] !== m
      ? ((h = (0, X.jsx)(B, { align: `start`, triggerButton: p, children: m })),
        (t[16] = p),
        (t[17] = m),
        (t[18] = h))
      : (h = t[18]),
    h
  );
}
function tn(e) {
  return e.selected;
}
var nn, X;
function rn() {
  return (rn = e(() => {
    ((nn = ve()), y(), S(), me(), Se(), Pe(), (X = F()));
  }))();
}
function an(e) {
  let t = (0, hn.c)(77),
    { context: r, session: i, onBack: o } = e,
    s = de(n),
    l = we(i.viewState$),
    u = ee(`3360423727`),
    d = ne(`2128165686`),
    f;
  t[0] === d
    ? (f = t[1])
    : ((f = d.get(`browse_descriptions_enabled`, !1)), (t[0] = d), (t[1] = f));
  let p = f,
    m = ie(De, r.turn.conversationId) ?? r.turn.conversationId,
    g = [`shopping`, `browse`, r.accountId, m, r.rootMessageId, r.category],
    { selectedFilters: y } = l,
    [b, x] = (0, Z.useState)(null),
    [S, C] = (0, Z.useState)(null),
    w = {
      conversation_id: m,
      message_id: r.rootMessageId,
      category: r.category,
    },
    {
      data: T,
      isPending: E,
      isError: D,
      refetch: O,
    } = ce({
      queryKey: [...g, `filters`],
      queryFn: (e) => {
        let { signal: t } = e;
        return a.safeGet(`/search/browse_turn_filters`, {
          parameters: { query: w },
          signal: t,
        });
      },
      staleTime: 1 / 0,
      refetchInterval: pn,
    }),
    k = Zt(T?.filters ?? null, y),
    A = y == null ? void 0 : k,
    j = (e, t) =>
      a.safeGet(`/search/browse_turn_products`, {
        parameters: {
          query: {
            ...w,
            offset: e,
            limit: 24,
            generate_filters: e === 0 && y == null,
            filters: A == null ? void 0 : JSON.stringify(A),
          },
        },
        signal: t,
      }),
    {
      data: M,
      isPending: N,
      isError: P,
      isFetching: te,
      refetch: re,
    } = ce({
      queryKey: [...g, `products`, A, `first-page`],
      enabled: y == null || k != null,
      queryFn: (e) => {
        let { signal: t } = e;
        return j(0, t);
      },
      staleTime: 1 / 0,
      refetchOnMount: fn,
    }),
    ae = M?.has_more === !0 && M.next_offset != null,
    {
      data: oe,
      isError: se,
      isFetching: F,
      hasNextPage: I,
      fetchNextPage: le,
      refetch: ue,
    } = h({
      queryKey: [...g, `products`, A, `remaining-pages`, M?.next_offset],
      enabled: u && ae,
      queryFn: (e) => {
        let { pageParam: t, signal: n } = e;
        return j(t, n);
      },
      initialPageParam: M?.next_offset ?? void 0,
      getNextPageParam: dn,
      staleTime: 1 / 0,
    }),
    L = oe == null ? ae : I,
    R = P || se,
    z = te || F,
    fe = M == null ? void 0 : [M, ...(oe?.pages ?? [])],
    B = fe?.flatMap(un);
  (0, Z.useEffect)(() => {
    let e = new Set(B?.map(ln));
    for (let t of i.shownProductKeys) e.has(t) || i.shownProductKeys.delete(t);
  }, [B, i]);
  let me = p
      ? (fe?.map((e) => ({
          queryKey: [...g, `descriptions`, e.products.map(cn)],
          queryFn: (t) => {
            let { signal: n } = t;
            return a.safePost(`/search/browse_turn_product_descriptions`, {
              requestBody: {
                conversation_id: m,
                message_id: r.rootMessageId,
                products: e.products.flatMap(sn),
              },
              signal: n,
            });
          },
          staleTime: 1 / 0,
          retry: !1,
        })) ?? [])
      : [],
    ge;
  t[2] === me
    ? (ge = t[3])
    : ((ge = { queries: me }), (t[2] = me), (t[3] = ge));
  let _e = he(ge),
    ve = Object.fromEntries(_e.flatMap(on)),
    ye;
  t[4] !== le || t[5] !== L || t[6] !== R || t[7] !== z
    ? ((ye = () => {
        L && !z && !R && le();
      }),
      (t[4] = le),
      (t[5] = L),
      (t[6] = R),
      (t[7] = z),
      (t[8] = ye))
    : (ye = t[8]);
  let be = (0, Z.useEffectEvent)(ye),
    xe;
  t[9] !== r.rootMessageId ||
  t[10] !== r.turn.conversationId ||
  t[11] !== B?.length ||
  t[12] !== s
    ? ((xe = (e) => {
        let t = s.get(De, r.turn.conversationId);
        s.get(pe).logShoppingBrowseScrolled?.({
          conversation_id: t ?? void 0,
          message_id: r.rootMessageId,
          products_loaded_count: String(B?.length ?? 0),
          scroll_top: String(e),
        });
      }),
      (t[9] = r.rootMessageId),
      (t[10] = r.turn.conversationId),
      (t[11] = B?.length),
      (t[12] = s),
      (t[13] = xe))
    : (xe = t[13]);
  let Se = (0, Z.useEffectEvent)(xe),
    Ce;
  t[14] !== Se || t[15] !== b
    ? ((Ce = () => {
        if (b != null) return Mt(b, Se);
      }),
      (t[14] = Se),
      (t[15] = b),
      (t[16] = Ce))
    : (Ce = t[16]);
  let Te;
  (t[17] !== r.rootMessageId || t[18] !== b
    ? ((Te = [b, r.rootMessageId]),
      (t[17] = r.rootMessageId),
      (t[18] = b),
      (t[19] = Te))
    : (Te = t[19]),
    (0, Z.useEffect)(Ce, Te));
  let Ee;
  t[20] !== L ||
  t[21] !== z ||
  t[22] !== be ||
  t[23] !== b ||
  t[24] !== S ||
  t[25] !== u
    ? ((Ee = () => {
        if (S == null || b == null || !L || z) return;
        let e = new IntersectionObserver(
          (e) => {
            let [t] = e;
            t.isIntersecting && be();
          },
          { root: b, rootMargin: u ? `3200px` : `0px` },
        );
        return (e.observe(S), () => e.disconnect());
      }),
      (t[20] = L),
      (t[21] = z),
      (t[22] = be),
      (t[23] = b),
      (t[24] = S),
      (t[25] = u),
      (t[26] = Ee))
    : (Ee = t[26]);
  let Oe;
  (t[27] !== L || t[28] !== z || t[29] !== b || t[30] !== S || t[31] !== u
    ? ((Oe = [S, b, L, z, u]),
      (t[27] = L),
      (t[28] = z),
      (t[29] = b),
      (t[30] = S),
      (t[31] = u),
      (t[32] = Oe))
    : (Oe = t[32]),
    (0, Z.useEffect)(Ee, Oe));
  let V;
  t[33] !== s || t[34] !== b || t[35] !== i.viewState$
    ? ((V = (e) => {
        (s.set(i.viewState$, (t) => ({
          ...t,
          selectedFilters: Xt(e),
          scrollTop: 0,
          pinnedRows: null,
        })),
          b?.scrollTo({ top: 0 }));
      }),
      (t[33] = s),
      (t[34] = b),
      (t[35] = i.viewState$),
      (t[36] = V))
    : (V = t[36]);
  let ke;
  t[37] !== k || t[38] !== E || t[39] !== V
    ? ((ke = (0, Q.jsx)($t, { filters: k, loading: E, onChange: V })),
      (t[37] = k),
      (t[38] = E),
      (t[39] = V),
      (t[40] = ke))
    : (ke = t[40]);
  let Ae;
  t[41] !== D || t[42] !== O
    ? ((Ae = D
        ? (0, Q.jsx)(_, {
            color: `ghost`,
            onClick: () => void O(),
            children: (0, Q.jsx)(v, {
              id: `shopping.browse.retryFilters`,
              defaultMessage: `Retry filters`,
              description: `Retry loading shopping browse filters after a request fails`,
            }),
          })
        : null),
      (t[41] = D),
      (t[42] = O),
      (t[43] = Ae))
    : (Ae = t[43]);
  let H;
  t[44] !== ke || t[45] !== Ae
    ? ((H = (0, Q.jsxs)(`div`, { className: `px-4 py-2`, children: [ke, Ae] })),
      (t[44] = ke),
      (t[45] = Ae),
      (t[46] = H))
    : (H = t[46]);
  let je = Dt,
    Me = B?.map((e, t) =>
      (0, Q.jsx)(
        Ft,
        {
          product: e,
          context: r,
          session: i,
          index: t,
          onBack: o,
          description: ve[e.id.trim()]?.trim(),
          descriptionLoading:
            p && !!e.id.trim() && !!e.title.trim() && !ve[e.id.trim()]?.trim(),
        },
        `${e.id}-${t}`,
      ),
    ),
    U;
  t[47] === F
    ? (U = t[48])
    : ((U = F
        ? (0, Q.jsxs)(`div`, {
            className: `flex w-full justify-center py-3`,
            role: `status`,
            children: [
              (0, Q.jsx)(c, { className: `icon-xs text-secondary` }),
              (0, Q.jsx)(`span`, {
                className: `sr-only`,
                children: (0, Q.jsx)(v, {
                  id: `shopping.browse.loadingMore`,
                  defaultMessage: `Loading more products`,
                  description: `Accessible status while another page of shopping browse products loads`,
                }),
              }),
            ],
          })
        : null),
      (t[47] = F),
      (t[48] = U));
  let W;
  t[49] !== le ||
  t[50] !== P ||
  t[51] !== R ||
  t[52] !== oe ||
  t[53] !== re ||
  t[54] !== ue
    ? ((W = R
        ? (0, Q.jsxs)(`div`, {
            className: `flex flex-col items-center gap-3 py-8`,
            role: `alert`,
            children: [
              (0, Q.jsx)(v, {
                id: `shopping.browse.error`,
                defaultMessage: `Couldn't load products`,
                description: `Error shown when the expanded shopping results request fails`,
              }),
              (0, Q.jsx)(_, {
                color: `secondary`,
                onClick: () => {
                  P ? re() : oe == null ? ue() : le();
                },
                children: (0, Q.jsx)(v, {
                  id: `shopping.browse.retry`,
                  defaultMessage: `Try again`,
                  description: `Retry loading the failed page of shopping results`,
                }),
              }),
            ],
          })
        : null),
      (t[49] = le),
      (t[50] = P),
      (t[51] = R),
      (t[52] = oe),
      (t[53] = re),
      (t[54] = ue),
      (t[55] = W))
    : (W = t[55]);
  let G;
  t[56] !== R || t[57] !== z || t[58] !== N || t[59] !== B?.length
    ? ((G =
        !N && !z && !R && B?.length === 0
          ? (0, Q.jsx)(`div`, {
              className: `py-8 text-center text-secondary`,
              children: (0, Q.jsx)(v, {
                id: `shopping.browse.empty`,
                defaultMessage: `No products found. Try changing your filters.`,
                description: `Empty state in shopping browse when no products match the selected filters`,
              }),
            })
          : null),
      (t[56] = R),
      (t[57] = z),
      (t[58] = N),
      (t[59] = B?.length),
      (t[60] = G))
    : (G = t[60]);
  let Ne;
  t[61] === C
    ? (Ne = t[62])
    : ((Ne = (0, Q.jsx)(`div`, { ref: C })), (t[61] = C), (t[62] = Ne));
  let K;
  t[63] !== je ||
  t[64] !== z ||
  t[65] !== N ||
  t[66] !== i ||
  t[67] !== x ||
  t[68] !== Me ||
  t[69] !== U ||
  t[70] !== W ||
  t[71] !== G ||
  t[72] !== Ne
    ? ((K = (0, Q.jsxs)(je, {
        session: i,
        products: Me,
        isLoading: N,
        isFetching: z,
        onScrollContainerChange: x,
        children: [U, W, G, Ne],
      })),
      (t[63] = je),
      (t[64] = z),
      (t[65] = N),
      (t[66] = i),
      (t[67] = x),
      (t[68] = Me),
      (t[69] = U),
      (t[70] = W),
      (t[71] = G),
      (t[72] = Ne),
      (t[73] = K))
    : (K = t[73]);
  let Pe;
  return (
    t[74] !== H || t[75] !== K
      ? ((Pe = (0, Q.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [H, K],
        })),
        (t[74] = H),
        (t[75] = K),
        (t[76] = Pe))
      : (Pe = t[76]),
    Pe
  );
}
function on(e) {
  let { data: t } = e;
  return Object.entries(t?.descriptions ?? {});
}
function sn(e) {
  return e.id.trim() && e.title.trim()
    ? [
        {
          id: e.id.trim(),
          title: e.title.trim(),
          merchants: e.merchants,
          price: e.price,
          url: e.url,
          description: e.description,
          specs: {
            rating: e.rating,
            num_reviews: e.num_reviews,
            featured_tag: e.featured_tag,
          },
        },
      ]
    : [];
}
function cn(e) {
  return e.id;
}
function ln(e, t) {
  return `${e.id}-${t}`;
}
function un(e) {
  return e.products;
}
function dn(e) {
  return e.has_more && e.next_offset != null ? e.next_offset : void 0;
}
function fn(e) {
  return e.state.data?.products.length === 0 && `always`;
}
function pn(e) {
  let { state: t } = e;
  return t.data?.filters?.facets?.some(mn) ? 500 : !1;
}
function mn(e) {
  return !e.options?.length;
}
var hn, Z, Q;
function gn() {
  return (gn = e(() => {
    ((hn = ve()),
      ge(),
      le(),
      be(),
      I(),
      (Z = se()),
      y(),
      u(),
      U(),
      Pt(),
      S(),
      m(),
      re(),
      j(),
      d(),
      rn(),
      At(),
      Ht(),
      (Q = F()));
  }))();
}
function _n(e) {
  let t = (0, vn.c)(36),
    { context: n, session: r, onBack: i, onBackToProduct: a, onClose: c } = e,
    l = de(o),
    u = T(),
    d = we(W)?.isFullWidth ?? !1,
    f;
  t[0] === u
    ? (f = t[1])
    : ((f = u.formatMessage({
        id: `shopping.browse.backToProduct`,
        defaultMessage: `Back to product`,
        description: `Accessible label and tooltip for the back arrow in shopping Browse, returning to the product details that opened Browse`,
      })),
      (t[0] = u),
      (t[1] = f));
  let p = f,
    m;
  t[2] !== u || t[3] !== d
    ? ((m = d
        ? u.formatMessage({
            id: `shopping.browse.exitFullscreen`,
            defaultMessage: `Exit fullscreen`,
            description: `Button that returns the fullscreen shopping browser to a floating panel beside the conversation`,
          })
        : u.formatMessage({
            id: `shopping.browse.enterFullscreen`,
            defaultMessage: `Enter fullscreen`,
            description: `Button that expands the floating shopping browser to fill the conversation area`,
          })),
      (t[2] = u),
      (t[3] = d),
      (t[4] = m))
    : (m = t[4]);
  let h = m,
    g;
  t[5] !== p || t[6] !== a
    ? ((g =
        a == null
          ? void 0
          : (0, $.jsx)(P, {
              tooltipContent: p,
              children: (0, $.jsx)(_, {
                "aria-label": p,
                color: `ghostActive`,
                size: `entityHeader`,
                type: `button`,
                onClick: a,
                children: (0, $.jsx)(x, {}),
              }),
            })),
      (t[5] = p),
      (t[6] = a),
      (t[7] = g))
    : (g = t[7]);
  let y;
  t[8] === n.shopImage
    ? (y = t[9])
    : ((y =
        n.shopImage == null
          ? (0, $.jsx)(v, {
              id: `shopping.browse.title`,
              defaultMessage: `Browse more`,
              description: `Title of the expanded shopping product browser`,
            })
          : (0, $.jsx)(`span`, {
              className: `font-bold`,
              children: (0, $.jsx)(v, {
                id: `shopping.image.title`,
                defaultMessage: `Shop this look`,
                description: `Title of the panel showing products found in an image`,
              }),
            })),
      (t[8] = n.shopImage),
      (t[9] = y));
  let b;
  t[10] !== d || t[11] !== l
    ? ((b = () => Ne(l, !d)), (t[10] = d), (t[11] = l), (t[12] = b))
    : (b = t[12]);
  let S;
  t[13] === d
    ? (S = t[14])
    : ((S = d ? (0, $.jsx)(s, {}) : (0, $.jsx)(te, {})),
      (t[13] = d),
      (t[14] = S));
  let C;
  t[15] !== h || t[16] !== b || t[17] !== S
    ? ((C = (0, $.jsx)(_, {
        "aria-label": h,
        color: `ghostActive`,
        size: `entityHeader`,
        onClick: b,
        children: S,
      })),
      (t[15] = h),
      (t[16] = b),
      (t[17] = S),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] !== h || t[20] !== C
    ? ((w = (0, $.jsx)(P, { tooltipContent: h, children: C })),
      (t[19] = h),
      (t[20] = C),
      (t[21] = w))
    : (w = t[21]);
  let E;
  t[22] !== c || t[23] !== g || t[24] !== y || t[25] !== w
    ? ((E = (0, $.jsx)(Ge, {
        isTransparent: !1,
        leadingAction: g,
        title: y,
        actions: w,
        onClose: c,
      })),
      (t[22] = c),
      (t[23] = g),
      (t[24] = y),
      (t[25] = w),
      (t[26] = E))
    : (E = t[26]);
  let D;
  t[27] !== n || t[28] !== d || t[29] !== i || t[30] !== l || t[31] !== r
    ? ((D =
        n.shopImage == null
          ? (0, $.jsx)(an, {
              context: n,
              session: r,
              onBack: () => i(l.get(W)?.isFullWidth ?? !1),
            })
          : (0, $.jsx)(Ut, {
              context: n,
              image: n.shopImage,
              isFullWidth: d,
              onBack: () => i(l.get(W)?.isFullWidth ?? !1),
            })),
      (t[27] = n),
      (t[28] = d),
      (t[29] = i),
      (t[30] = l),
      (t[31] = r),
      (t[32] = D))
    : (D = t[32]);
  let O;
  return (
    t[33] !== D || t[34] !== E
      ? ((O = (0, $.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface`,
          "data-shopping-panel-content": `browse`,
          children: [E, D],
        })),
        (t[33] = D),
        (t[34] = E),
        (t[35] = O))
      : (O = t[35]),
    O
  );
}
var vn, $;
function yn() {
  return (yn = e(() => {
    ((vn = ve()),
      I(),
      y(),
      We(),
      S(),
      Se(),
      C(),
      b(),
      Be(),
      Yt(),
      gn(),
      ($ = F()));
  }))();
}
function bn(e, t, n) {
  let r = t.shopImage == null ? void 0 : xt(e, t, t.shopImage),
    a = r?.session ?? yt(),
    o = e.value.pathname;
  function s(c = !1) {
    if (
      e.value.routeKind !== `chatgpt-thread` ||
      e.value.conversationId !== t.turn.conversationId ||
      e.get(ye).pathname !== o
    )
      return;
    let l = e.get(lt, t);
    if (l == null) return;
    l.shopImage != null && r?.load(l.shopImage);
    let u,
      d = Ae(e, {
        fullWidthTransition: `relaxed`,
        label:
          l.shopImage == null
            ? e.get(i).formatMessage({
                id: `shopping.browse.title`,
                defaultMessage: `Browse more`,
                description: `Title of the expanded shopping product browser`,
              })
            : e.get(i).formatMessage({
                id: `shopping.image.title`,
                defaultMessage: `Shop this look`,
                description: `Title of the panel showing products found in an image`,
              }),
        isFullWidth: c,
        content: (0, xn.jsx)(
          _n,
          {
            context: l,
            session: a,
            onBackToProduct: n,
            onBack: (t) => {
              t ? s(t) : _t(e, `back`, () => s(t));
            },
            onClose: () => d(),
          },
          a.id,
        ),
        onClose: () => u?.(),
      });
    u = e.watch(({ get: e }) => {
      (e(lt, t) == null || e(ye).pathname !== o) && queueMicrotask(d);
    });
  }
  s();
}
var xn;
function Sn() {
  return (Sn = e(() => {
    (_e(), dt(), Te(), Be(), wt(), vt(), yn(), bt(), (xn = F()));
  }))();
}
Sn();
export { bn as openShoppingBrowsePanel };
//# sourceMappingURL=open-5415ba56b619.js.map
