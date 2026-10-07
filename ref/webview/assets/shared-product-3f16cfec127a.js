const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./page-8ebfa75f3993.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./page-24ede35ee13d.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BPt as n,
  Bvt as r,
  D$ as i,
  Dqt as a,
  F7t as o,
  GJt as s,
  Gvt as c,
  Hpt as l,
  KJt as u,
  ME as d,
  Nin as f,
  Oin as p,
  P$ as m,
  PE as h,
  Qun as g,
  Rin as _,
  TE as v,
  Y5t as y,
  ZS as ee,
  _7t as b,
  cfn as x,
  eC as te,
  eln as ne,
  f7t as S,
  i7t as C,
  ikt as w,
  jjt as re,
  k7t as ie,
  kjt as T,
  kqt as ae,
  lkt as E,
  m7t as oe,
  mkt as D,
  nv as se,
  pkt as ce,
  pz as le,
  rz as O,
  s7t as k,
  sfn as A,
  tC as j,
  tv as M,
  wE as N,
  y7t as P,
  zPt as F,
  zpt as I,
} from "./app-shared-122c56612a72.js";
import {
  $qt as L,
  Is as R,
  Ls as z,
  Qqt as B,
  avn as V,
  do as H,
  ivn as U,
  po as W,
} from "./app-initial-69cd8dbddec5.js";
import { is as ue, rs as de } from "./app-primary-1a9a7a89414a.js";
import { r as fe, t as pe } from "./document-title-bf42f134362c.js";
import {
  n as me,
  t as he,
} from "./open-chatgpt-entity-side-panel-21a2942d0fff.js";
import { r as ge } from "./product-favorite-action-15aed3d0aeb6.js";
import {
  c as G,
  n as _e,
  s as ve,
  t as ye,
} from "./details-cache-29735f8173da.js";
import { n as be, t as xe } from "./details-5a889c6bd811.js";
var K, q;
function J() {
  return (J = e(() => {
    (S(),
      D(),
      c(),
      F(),
      u(),
      m(),
      re(),
      ve(),
      _e(),
      (K = ie(s, (e, { get: t }) => {
        let i = t(w),
          a = t(E),
          o = t(n).locale,
          s = t(ce) && i != null && a != null;
        return {
          queryKey: [`shared-product`, i, a, o, e, s],
          enabled: s,
          staleTime: 0,
          gcTime: 0,
          retry: !1,
          queryFn: async ({ signal: t }) => {
            if (!s || !/^[A-Za-z0-9_-]{24}$/.test(e)) return null;
            try {
              let n = await r.safeGet(`/shopping/entities/{entity_share_id}`, {
                parameters: { path: { entity_share_id: e } },
                additionalHeaders: {
                  "ChatGPT-Account-ID": i,
                  "oai-language": o,
                },
                signal: t,
              });
              return n.entity_share_id === e ? n.product : null;
            } catch (e) {
              if (e instanceof T && e.status === 404) return null;
              throw e;
            }
          },
        };
      })),
      (q = o(
        i,
        ({ product: e }) => ({
          product: e,
          references: [],
          loading: !0,
          offersLoading: !0,
        }),
        ({ product: e, context: t, locale: n }, { scope: r, set: i }) => {
          if (t.shouldBlockExternalEgress) {
            i({ product: e, references: [], loading: !1, offersLoading: !1 });
            return;
          }
          let a = ye(r, e, t, n),
            o = new AbortController(),
            s = r.watch(({ get: t }) => {
              let n = t(a.offers.state$),
                r = t(a.reviews.state$),
                o = n.product == null ? e : G(e, n.product, e);
              i({
                product: r.product == null ? o : G(o, r.product, e),
                references: r.references,
                loading: r.status === `idle` || r.status === `loading`,
                offersLoading: n.status === `idle` || n.status === `loading`,
              });
            });
          return (
            Promise.all([a.loadOffers(o.signal), a.loadReviews(!1, o.signal)]),
            () => {
              (s(), o.abort());
            }
          );
        },
        { autoDispose: !0 },
      )));
  }))();
}
function Se() {
  let e = (0, Y.c)(12),
    { entityShareId: t } = k(),
    n = t === void 0 ? `` : t,
    r = P(w),
    i = P(E),
    a = P(le),
    o;
  e[0] === a
    ? (o = e[1])
    : ((o = a && (0, Z.jsx)(Q, { initialHref: `/space?tab=all` })),
      (e[0] = a),
      (e[1] = o));
  let s;
  e[2] !== r || e[3] !== n || e[4] !== i
    ? ((s = JSON.stringify([r, i, n])),
      (e[2] = r),
      (e[3] = n),
      (e[4] = i),
      (e[5] = s))
    : (s = e[5]);
  let c;
  e[6] !== n || e[7] !== s
    ? ((c = (0, Z.jsx)(Ce, { entityShareId: n }, s)),
      (e[6] = n),
      (e[7] = s),
      (e[8] = c))
    : (c = e[8]);
  let l;
  return (
    e[9] !== o || e[10] !== c
      ? ((l = (0, Z.jsxs)(Z.Fragment, { children: [o, c] })),
        (e[9] = o),
        (e[10] = c),
        (e[11] = l))
      : (l = e[11]),
    l
  );
}
function Ce(e) {
  let t = (0, Y.c)(29),
    { entityShareId: n } = e,
    r = C(),
    { data: i, isPending: a, isError: o, refetch: s } = b(K, n),
    c;
  t[0] === r
    ? (c = t[1])
    : ((c = () => {
        r(`/space?tab=all`, { replace: !0 });
      }),
      (t[0] = r),
      (t[1] = c));
  let l = c,
    u;
  t[2] === l
    ? (u = t[3])
    : ((u = (e) => {
        e || l();
      }),
      (t[2] = l),
      (t[3] = u));
  let p = i == null || o,
    m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { "aria-describedby": void 0 }), (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] === i?.title
    ? (h = t[6])
    : ((h =
        i?.title ??
        (0, Z.jsx)(f, {
          id: `shopping.productDetails.title`,
          defaultMessage: `Product details`,
          description: `Title of the shopping sidebar while a product reference is loading`,
        })),
      (t[5] = i?.title),
      (t[6] = h));
  let g;
  t[7] === h
    ? (g = t[8])
    : ((g = (0, Z.jsx)(te, { className: `sr-only`, children: h })),
      (t[7] = h),
      (t[8] = g));
  let _;
  t[9] === a
    ? (_ = t[10])
    : ((_ = a && (0, Z.jsx)(B, { debugName: `Shared product` })),
      (t[9] = a),
      (t[10] = _));
  let v;
  t[11] !== o || t[12] !== a || t[13] !== i || t[14] !== s
    ? ((v =
        !a &&
        (o || i == null) &&
        (0, Z.jsx)(M, {
          icon: null,
          title: (0, Z.jsx)(f, {
            id: `shopping.sharedProduct.unavailable`,
            defaultMessage: `This product is unavailable`,
            description: `Shown when a shared product link is invalid or its product cannot be loaded`,
          }),
          actions: o
            ? (0, Z.jsx)(d, {
                color: `secondary`,
                onClick: () => void s(),
                children: (0, Z.jsx)(f, {
                  id: `shopping.productDetails.retry`,
                  defaultMessage: `Try again`,
                  description: `Retry loading a product reference in the shopping sidebar`,
                }),
              })
            : void 0,
        })),
      (t[11] = o),
      (t[12] = a),
      (t[13] = i),
      (t[14] = s),
      (t[15] = v))
    : (v = t[15]);
  let y;
  t[16] !== n || t[17] !== o || t[18] !== a || t[19] !== l || t[20] !== i
    ? ((y =
        !a &&
        !o &&
        i != null &&
        (0, Z.jsx)(we, { product: i, entityShareId: n, onClose: l })),
      (t[16] = n),
      (t[17] = o),
      (t[18] = a),
      (t[19] = l),
      (t[20] = i),
      (t[21] = y))
    : (y = t[21]);
  let x;
  return (
    t[22] !== u ||
    t[23] !== p ||
    t[24] !== g ||
    t[25] !== _ ||
    t[26] !== v ||
    t[27] !== y
      ? ((x = (0, Z.jsxs)(ee, {
          open: !0,
          onOpenChange: u,
          variant: `mediaDetail`,
          size: `xwideTall`,
          contentClassName: `flex flex-col`,
          showDialogClose: p,
          contentProps: m,
          children: [g, _, v, y],
        })),
        (t[22] = u),
        (t[23] = p),
        (t[24] = g),
        (t[25] = _),
        (t[26] = v),
        (t[27] = y),
        (t[28] = x))
      : (x = t[28]),
    x
  );
}
function we(e) {
  let t = (0, Y.c)(4),
    { product: n, entityShareId: r, onClose: o } = e,
    s = oe(i),
    c = _(),
    [l] = (0, X.useState)(I),
    [u] = (0, X.useState)(Ee),
    d = (0, X.useContext)(R),
    f = b(U, l),
    p = {
      conversationId: l,
      messageId: u,
      conversationOrigin: null,
      contentReferences: [],
      hostId: a,
      isStreaming: !1,
      shouldBlockExternalEgress: f || d === `restricted`,
      turnId: void 0,
    },
    m = { ...n, query: n.title, provider: `deprecated`, url: `` },
    h = b(q, { product: m, context: p, locale: c.locale }),
    g = h.product ?? m,
    v;
  t[0] !== o || t[1] !== s
    ? ((v = {
        externalLinkTarget: `external-browser`,
        openEntity: (e, t) => {
          (o(), me(s, e, t));
        },
      }),
      (t[0] = o),
      (t[1] = s),
      (t[2] = v))
    : (v = t[2]);
  let y;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((y = []), (t[3] = y))
      : (y = t[3]),
    (0, Z.jsx)(H, {
      value: p,
      children: (0, Z.jsxs)(de, {
        value: v,
        children: [
          (0, Z.jsx)(pe, { title: g.title }),
          (0, Z.jsx)(xe, {
            product: g,
            favoriteProduct: m,
            savedRequest: ge(m, void 0) ?? void 0,
            entityShareId: r,
            references: h.references,
            loading: h.loading,
            offersLoading: h.offersLoading,
            relatedProducts: y,
            onSelectProduct: Te,
            onClose: o,
          }),
        ],
      }),
    })
  );
}
function Te() {}
function Ee() {
  return crypto.randomUUID();
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = A()),
      S(),
      (X = x()),
      p(),
      y(),
      D(),
      ue(),
      l(),
      W(),
      V(),
      he(),
      h(),
      se(),
      j(),
      N(),
      fe(),
      L(),
      z(),
      O(),
      m(),
      ae(),
      be(),
      J(),
      (Z = ne()),
      t(),
      (Q = v(
        async () =>
          (
            await g(
              async () => {
                let { SpacesPage: e } = await import(`./page-8ebfa75f3993.js`);
                return { SpacesPage: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4]),
              import.meta.url,
            )
          ).SpacesPage,
      )));
  }))();
}
$();
export { Se as SharedProductPage };
//# sourceMappingURL=shared-product-3f16cfec127a.js.map
