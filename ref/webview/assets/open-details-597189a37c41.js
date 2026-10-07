import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  D$ as n,
  FE as r,
  IE as i,
  ME as a,
  Nin as o,
  Oin as s,
  P$ as c,
  PE as l,
  R7t as u,
  W7t as d,
  _Dt as f,
  cfn as p,
  eln as m,
  f7t as h,
  gDt as g,
  ikt as _,
  lkt as v,
  m7t as y,
  mkt as b,
  nv as x,
  rFt as S,
  sfn as C,
  tFt as w,
  tv as ee,
  y7t as T,
  zPt as E,
} from "./app-shared-122c56612a72.js";
import {
  $8 as D,
  Ckn as O,
  Ikn as k,
  JHt as A,
  Q8 as j,
  Wxn as M,
  XHt as N,
  do as te,
  lkn as P,
  mkn as F,
  po as I,
  qHt as L,
  xkn as R,
} from "./app-initial-69cd8dbddec5.js";
import { n as ne, t as re } from "./entity-sheet-header-24163a1f2132.js";
import { n as z, r as B } from "./chatgpt_shopping_interaction-cce25baa62be.js";
import { n as ie, t as ae } from "./panel-transition-44353133ec66.js";
import {
  a as oe,
  c as V,
  i as se,
  n as ce,
  o as le,
  s as H,
  t as ue,
} from "./details-cache-29735f8173da.js";
import {
  a as U,
  i as de,
  n as fe,
  o as pe,
  r as W,
  t as me,
} from "./details-5a889c6bd811.js";
var G;
function K() {
  return (K = e(() => {
    (h(), c(), (G = d(n, null)));
  }))();
}
function he(e) {
  let t = (0, q.c)(54),
    {
      context: i,
      product: s,
      savedRequest: c,
      onSelectProduct: l,
      onClose: u,
      onBrowse: d,
      onBack: f,
      onRetry: p,
    } = e,
    m = y(n),
    h = T(G),
    g = T(X),
    _ = (0, J.useRef)(!1),
    v = (0, J.useRef)(null),
    b = h != null,
    x = h?.enrichedProduct != null,
    S = (h?.enrichedProduct?.offers?.length ?? 0) > 0,
    C = h?.hasFetchedAllOffers === !0,
    w = s ?? h?.product,
    E;
  t[0] !== i || t[1] !== w
    ? ((E =
        w == null || i.productDetailsSidebarType === `entity` ? [] : le(i, w)),
      (t[0] = i),
      (t[1] = w),
      (t[2] = E))
    : (E = t[2]);
  let D = E,
    [O, k] = (0, J.useState)();
  O == null &&
    i.productReference != null &&
    w != null &&
    k(
      se(
        m,
        JSON.stringify([
          i.conversationId,
          i.messageId,
          w.id ?? w.product_lookup_key ?? w.title,
        ]),
        { hasFirstOffer: S, hasAllOffers: C && S },
      ),
    );
  let A;
  t[3] !== i ||
  t[4] !== C ||
  t[5] !== S ||
  t[6] !== O ||
  t[7] !== m ||
  t[8] !== w ||
  t[9] !== h
    ? ((A = () => {
        h != null &&
          w != null &&
          (S &&
            (O?.logOnce(`render_time_to_first_offer`),
            C && O?.logOnce(`render_time_to_all_offers`)),
          v.current !== w.id &&
            ((v.current = w.id),
            U(m, w, i, z.CHATGPT_SHOPPING_INTERACTION_ACTION_DETAIL_SHOWN)),
          !_.current &&
            h.enrichedProduct != null &&
            ((_.current = !0), de(m, h.enrichedProduct, i)));
      }),
      (t[3] = i),
      (t[4] = C),
      (t[5] = S),
      (t[6] = O),
      (t[7] = m),
      (t[8] = w),
      (t[9] = h),
      (t[10] = A))
    : (A = t[10]);
  let j = (0, J.useEffectEvent)(A),
    M;
  t[11] === j
    ? (M = t[12])
    : ((M = () => {
        j();
      }),
      (t[11] = j),
      (t[12] = M));
  let N = w?.id,
    P;
  if (
    (t[13] !== x || t[14] !== C || t[15] !== S || t[16] !== b || t[17] !== N
      ? ((P = [b, x, N, S, C]),
        (t[13] = x),
        (t[14] = C),
        (t[15] = S),
        (t[16] = b),
        (t[17] = N),
        (t[18] = P))
      : (P = t[18]),
    (0, J.useEffect)(M, P),
    h == null)
  )
    return null;
  if (h.product == null) {
    let e;
    t[19] === u
      ? (e = t[20])
      : ((e = (0, Y.jsx)(re, { isTransparent: !1, onClose: u })),
        (t[19] = u),
        (t[20] = e));
    let n;
    t[21] === h.loading
      ? (n = t[22])
      : ((n = h.loading ? (0, Y.jsx)(r, {}) : null),
        (t[21] = h.loading),
        (t[22] = n));
    let i;
    t[23] === h.loading
      ? (i = t[24])
      : ((i = h.loading
          ? (0, Y.jsx)(o, {
              id: `shopping.productDetails.loading`,
              defaultMessage: `Loading product`,
              description: `Loading state while resolving a product reference for the shopping sidebar`,
            })
          : (0, Y.jsx)(o, {
              id: `shopping.productDetails.error`,
              defaultMessage: `Couldn't load this product`,
              description: `Error when a product reference cannot be loaded in the shopping sidebar`,
            })),
        (t[23] = h.loading),
        (t[24] = i));
    let s;
    t[25] !== p || t[26] !== h.loading
      ? ((s = h.loading
          ? void 0
          : (0, Y.jsx)(a, {
              color: `secondary`,
              onClick: p,
              children: (0, Y.jsx)(o, {
                id: `shopping.productDetails.retry`,
                defaultMessage: `Try again`,
                description: `Retry loading a product reference in the shopping sidebar`,
              }),
            })),
        (t[25] = p),
        (t[26] = h.loading),
        (t[27] = s))
      : (s = t[27]);
    let c;
    t[28] !== n || t[29] !== i || t[30] !== s
      ? ((c = (0, Y.jsx)(ee, { icon: n, title: i, actions: s })),
        (t[28] = n),
        (t[29] = i),
        (t[30] = s),
        (t[31] = c))
      : (c = t[31]);
    let l;
    return (
      t[32] !== c || t[33] !== e
        ? ((l = (0, Y.jsxs)(`div`, {
            className: `relative h-full min-h-0 bg-surface text-default`,
            "data-shopping-panel-content": `product`,
            children: [e, c],
          })),
          (t[32] = c),
          (t[33] = e),
          (t[34] = l))
        : (l = t[34]),
      l
    );
  }
  let F;
  t[35] !== l || t[36] !== D
    ? ((F = (e) => l(e, D.indexOf(e))), (t[35] = l), (t[36] = D), (t[37] = F))
    : (F = t[37]);
  let I = g ? void 0 : f,
    L;
  t[38] !== d ||
  t[39] !== u ||
  t[40] !== s ||
  t[41] !== O ||
  t[42] !== D ||
  t[43] !== c ||
  t[44] !== h.loading ||
  t[45] !== h.offersLoading ||
  t[46] !== h.product ||
  t[47] !== h.references ||
  t[48] !== F ||
  t[49] !== I
    ? ((L = (0, Y.jsx)(me, {
        product: h.product,
        profiler: O,
        favoriteProduct: s,
        savedRequest: c,
        references: h.references,
        loading: h.loading,
        offersLoading: h.offersLoading,
        relatedProducts: D,
        onSelectProduct: F,
        onClose: u,
        onBrowse: d,
        onBack: I,
      })),
      (t[38] = d),
      (t[39] = u),
      (t[40] = s),
      (t[41] = O),
      (t[42] = D),
      (t[43] = c),
      (t[44] = h.loading),
      (t[45] = h.offersLoading),
      (t[46] = h.product),
      (t[47] = h.references),
      (t[48] = F),
      (t[49] = I),
      (t[50] = L))
    : (L = t[50]);
  let R;
  return (
    t[51] !== i || t[52] !== L
      ? ((R = (0, Y.jsx)(te, { value: i, children: L })),
        (t[51] = i),
        (t[52] = L),
        (t[53] = R))
      : (R = t[53]),
    R
  );
}
var q, J, Y, X;
function Z() {
  return (Z = e(() => {
    ((q = C()),
      B(),
      h(),
      (J = p()),
      s(),
      I(),
      ne(),
      l(),
      x(),
      i(),
      c(),
      L(),
      W(),
      H(),
      fe(),
      K(),
      oe(),
      (Y = m()),
      (X = u(n, ({ get: e }) => {
        let t = e(N);
        return t?.isFullWidth === !0 && t.overlay != null;
      })));
  }))();
}
function ge(e, t, n) {
  if (!$(e)) return !1;
  let r = R({ type: `product_entity`, product: t.extraParams?.product }),
    i = t.reference != null || r != null;
  return (
    Q(
      e,
      t.reference == null
        ? (r ?? { title: t.query })
        : { reference: t.reference },
      {
        ...n,
        productReference: {
          type: i ? `product_entity` : `entity`,
          start_idx: 0,
        },
        productDetailsSidebarType: i ? `product_agent` : `entity`,
        productDetailsInteractionSource: i ? `inline_link` : `legacy`,
        productDetailsProductIndex: i ? 0 : -1,
      },
      t.locale,
    ),
    !0
  );
}
function Q(e, n, r, i, a, o, s, c) {
  if (!$(e)) return;
  let l = () => {
    let u = `title` in n ? n : void 0,
      d = e.get(_),
      f = e.get(v),
      p = e.get(w).pathname,
      m = ue(e, n, r, i, a),
      h =
        r.productDetailsInteractionSource !== `browse` &&
        r.productDetailsSidebarType !== `product_agent` &&
        r.productDetailsSidebarType !== `entity`;
    h &&
      u != null &&
      U(e, u, r, z.CHATGPT_SHOPPING_INTERACTION_ACTION_SIDEBAR_SHOWN);
    let g = new AbortController(),
      y,
      b = !1,
      x = A(
        e,
        {
          label:
            u?.title ??
            e.get(t).formatMessage({
              id: `shopping.productDetails.title`,
              defaultMessage: `Product details`,
              description: `Title of the shopping sidebar while a product reference is loading`,
            }),
          content: (0, _e.jsx)(
            he,
            {
              context: r,
              product: u,
              savedRequest: o,
              onSelectProduct: (t, n) =>
                Q(
                  e,
                  t,
                  {
                    ...r,
                    productReference: { type: `explore_more`, start_idx: 0 },
                    productDetailsSidebarType: `product_agent`,
                    productDetailsInteractionSource: `browse`,
                    productDetailsProductIndex: n,
                  },
                  i,
                  a,
                  void 0,
                  s,
                  c,
                ),
              onClose: () => x(),
              onRetry: () => void m.loadReviews(!1, g.signal),
              onBrowse: c == null || s != null ? void 0 : () => c(l),
              onBack:
                s == null
                  ? void 0
                  : () => {
                      e.get(N)?.isFullWidth ? x() : s();
                    },
            },
            crypto.randomUUID(),
          ),
          onClose: () => {
            (h && u != null && pe(e, u, r, `closed`),
              y?.(),
              g.abort(),
              m.offers.cancel(),
              m.reviews.cancel(),
              e.set(G, null));
          },
        },
        s == null ? `replace` : `overlay`,
      );
    ((y = e.watch((t) => {
      if (t.get(_) !== d || t.get(v) !== f || t.get(w).pathname !== p) {
        x();
        return;
      }
      let n = t.get(m.reviews.state$),
        i = u ?? n.product;
      i != null && !b && ((b = !0), m.loadOffers(g.signal));
      let a = t.get(m.offers.state$),
        o =
          P({
            content_references: t.get(k, {
              conversationId: r.conversationId,
              messageId: r.messageId,
            }),
          })
            .flatMap(F)
            .find((e) => e.id != null && e.id === i?.id) ?? i,
        s = a.product == null || o == null ? o : V(o, a.product, o);
      e.set(G, {
        product:
          n.product == null || s == null || o == null ? s : V(s, n.product, o),
        enrichedProduct: a.product,
        hasFetchedAllOffers: a.status === `success`,
        references: n.references,
        loading:
          r.messageId != null &&
          (n.status === `idle` || n.status === `loading`),
        offersLoading: a.status === `idle` || a.status === `loading`,
      });
    })),
      m.loadReviews(!1, g.signal));
  };
  s == null ? l() : ie(e, `forward`, l);
}
function $(e) {
  return (
    e.value.routeKind === `chatgpt-thread` ||
    f(e.value.pathname) != null ||
    e.value.pathname === `/library` ||
    e.value.pathname.startsWith(`/library/d/`) ||
    D(e.value.pathname)
  );
}
var _e;
function ve() {
  return (ve = e(() => {
    (B(),
      O(),
      S(),
      b(),
      M(),
      g(),
      E(),
      j(),
      L(),
      ae(),
      W(),
      H(),
      ce(),
      Z(),
      K(),
      (_e = m()));
  }))();
}
ve();
export { Q as openProductDetails, ge as openProductEntityDetails };
//# sourceMappingURL=open-details-597189a37c41.js.map
