import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Bvt as n,
  FE as r,
  GS as i,
  Gvt as a,
  IE as o,
  JJt as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  Rin as f,
  US as p,
  YS as m,
  ZS as ee,
  cfn as h,
  eC as g,
  eln as _,
  jjt as v,
  kjt as te,
  qJt as y,
  sfn as b,
  tC as x,
  win as ne,
} from "./app-shared-122c56612a72.js";
import { d9 as S, f9 as C } from "./app-initial-69cd8dbddec5.js";
function w(e) {
  let a = (0, E.c)(89),
    { accountId: o, feed: u, onClose: d } = e,
    m = f(),
    [h, _] = (0, D.useState)(``),
    [v, y] = (0, D.useState)(``),
    b;
  a[0] !== o ||
  a[1] !== u.business_profile_id ||
  a[2] !== u.feed_id ||
  a[3] !== v
    ? ((b = [
        `business-profiles`,
        o,
        u.business_profile_id,
        u.feed_id,
        `products`,
        v,
      ]),
      (a[0] = o),
      (a[1] = u.business_profile_id),
      (a[2] = u.feed_id),
      (a[3] = v),
      (a[4] = b))
    : (b = a[4]);
  let x;
  a[5] !== o ||
  a[6] !== u.business_profile_id ||
  a[7] !== u.feed_id ||
  a[8] !== v
    ? ((x = (e) => {
        let { pageParam: t, signal: r } = e;
        return n.safeGet(
          `/chat/frontend/v1/business-profiles/{business_profile_id}/product-feeds/{feed_id}/products`,
          {
            additionalHeaders: {
              "ChatGPT-Account-ID": o,
              "x-openai-use-sheep": `1`,
            },
            parameters: {
              path: {
                business_profile_id: u.business_profile_id,
                feed_id: u.feed_id,
              },
              query: { title: v || void 0, cursor: t, limit: 50 },
            },
            expectedErrorStatuses: [400, 401, 403, 404, 409, 429],
            signal: r,
          },
        );
      }),
      (a[5] = o),
      (a[6] = u.business_profile_id),
      (a[7] = u.feed_id),
      (a[8] = v),
      (a[9] = x))
    : (x = a[9]);
  let C;
  a[10] !== b || a[11] !== x
    ? ((C = {
        queryKey: b,
        initialPageParam: k,
        queryFn: x,
        getNextPageParam: T,
        staleTime: 0,
        gcTime: 0,
        refetchOnMount: `always`,
        retry: !1,
      }),
      (a[10] = b),
      (a[11] = x),
      (a[12] = C))
    : (C = a[12]);
  let {
      data: w,
      error: A,
      isFetching: j,
      isFetchedAfterMount: M,
      hasNextPage: N,
      isFetchingNextPage: P,
      isFetchNextPageError: F,
      fetchNextPage: I,
      refetch: L,
    } = s(C),
    R,
    z,
    B,
    V,
    H,
    U,
    W,
    G,
    K,
    q,
    J,
    Y,
    X;
  if (
    a[13] !== w ||
    a[14] !== A ||
    a[15] !== u.display_name ||
    a[16] !== u.feed_id ||
    a[17] !== I ||
    a[18] !== N ||
    a[19] !== m ||
    a[20] !== F ||
    a[21] !== M ||
    a[22] !== j ||
    a[23] !== P ||
    a[24] !== d ||
    a[25] !== L ||
    a[26] !== h
  ) {
    let e = w?.pages.flatMap(re),
      n;
    a[40] === A
      ? (n = a[41])
      : ((n = A instanceof te && [401, 403, 404].includes(A.status)),
        (a[40] = A),
        (a[41] = n));
    let o = !n && w != null && (M || !j),
      s;
    a[42] === m
      ? (s = a[43])
      : ((s = m.formatMessage({
          id: `businessProfiles.feedProducts.noPrice`,
          defaultMessage: `—`,
          description: `Placeholder when a product price is unavailable`,
        })),
        (a[42] = m),
        (a[43] = s));
    let f = s;
    ((z = ee),
      (H = !0),
      a[44] === d
        ? (U = a[45])
        : ((U = (e) => {
            e || d();
          }),
          (a[44] = d),
          (a[45] = U)),
      (W = `wide`),
      (R = p),
      (V = `viewport`),
      (G = `flex flex-col gap-4`));
    let v;
    a[46] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((v = (0, O.jsx)(g, {
          children: (0, O.jsx)(l, {
            id: `businessProfiles.feedProducts.title`,
            defaultMessage: `Products`,
            description: `Title of the product feed lookup dialog`,
          }),
        })),
        (a[46] = v))
      : (v = a[46]);
    let b = u.display_name ?? u.feed_id;
    a[47] === b
      ? (K = a[48])
      : ((K = (0, O.jsx)(i, {
          title: v,
          subtitle: (0, O.jsx)(t, { children: b }),
        })),
        (a[47] = b),
        (a[48] = K));
    let x;
    a[49] === h
      ? (x = a[50])
      : ((x = (e) => {
          (e.preventDefault(), y(h.trim()));
        }),
        (a[49] = h),
        (a[50] = x));
    let C;
    a[51] === m
      ? (C = a[52])
      : ((C = m.formatMessage({
          id: `businessProfiles.feedProducts.searchLabel`,
          defaultMessage: `Search products by title`,
          description: `Label for the server-side product title search`,
        })),
        (a[51] = m),
        (a[52] = C));
    let T;
    a[53] === m
      ? (T = a[54])
      : ((T = m.formatMessage({
          id: `businessProfiles.feedProducts.searchPlaceholder`,
          defaultMessage: `Search by title`,
          description: `Placeholder for the server-side product title search`,
        })),
        (a[53] = m),
        (a[54] = T));
    let E;
    a[55] !== h || a[56] !== C || a[57] !== T
      ? ((E = (0, O.jsx)(S, {
          id: `feed-product-search`,
          inputRole: `searchbox`,
          label: C,
          maxLength: 200,
          placeholder: T,
          searchQuery: h,
          onSearchQueryChange: _,
        })),
        (a[55] = h),
        (a[56] = C),
        (a[57] = T),
        (a[58] = E))
      : (E = a[58]);
    let D;
    (a[59] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((D = (0, O.jsx)(c, {
          type: `submit`,
          color: `secondary`,
          children: (0, O.jsx)(l, {
            id: `businessProfiles.feedProducts.search`,
            defaultMessage: `Search`,
            description: `Submit the product title search`,
          }),
        })),
        (a[59] = D))
      : (D = a[59]),
      a[60] !== x || a[61] !== E
        ? ((q = (0, O.jsxs)(`form`, {
            className: `flex items-center gap-2`,
            onSubmit: x,
            children: [E, D],
          })),
          (a[60] = x),
          (a[61] = E),
          (a[62] = q))
        : (q = a[62]),
      a[63] !== A || a[64] !== I || a[65] !== F || a[66] !== L
        ? ((J =
            A == null
              ? null
              : (0, O.jsxs)(`div`, {
                  role: `alert`,
                  className: `flex items-center justify-between gap-4`,
                  children: [
                    (0, O.jsx)(l, {
                      id: `businessProfiles.feedProducts.error`,
                      defaultMessage: `Couldn’t load products`,
                      description: `Error loading products, including loss of access to a feed`,
                    }),
                    (0, O.jsx)(c, {
                      color: `secondary`,
                      onClick: () => void (F ? I() : L()),
                      children: (0, O.jsx)(l, {
                        id: `businessProfiles.retry`,
                        defaultMessage: `Try again`,
                        description: `Button to retry loading business profiles`,
                      }),
                    }),
                  ],
                })),
          (a[63] = A),
          (a[64] = I),
          (a[65] = F),
          (a[66] = L),
          (a[67] = J))
        : (J = a[67]),
      a[68] !== A || a[69] !== o
        ? ((Y = A == null && !o ? (0, O.jsx)(r, {}) : null),
          (a[68] = A),
          (a[69] = o),
          (a[70] = Y))
        : (Y = a[70]),
      (X =
        o && e?.length === 0
          ? (0, O.jsx)(`p`, {
              className: `text-secondary`,
              children: (0, O.jsx)(l, {
                id: `businessProfiles.feedProducts.empty`,
                defaultMessage: `No products found`,
                description: `No indexed products match the current feed and title search`,
              }),
            })
          : null),
      (B =
        o && e != null && e.length > 0
          ? (0, O.jsxs)(O.Fragment, {
              children: [
                (0, O.jsx)(`ul`, {
                  className: `flex list-none flex-col divide-y divide-border-subtle p-0`,
                  children: e?.map((e) =>
                    (0, O.jsxs)(
                      `li`,
                      {
                        className: `flex items-center justify-between gap-4 py-3`,
                        children: [
                          (0, O.jsxs)(`div`, {
                            className: `flex min-w-0 flex-col gap-1`,
                            children: [
                              (0, O.jsx)(`span`, {
                                className: `text-sm text-default`,
                                children:
                                  e.title ??
                                  e.merchant_offer_id ??
                                  e.product_id,
                              }),
                              (0, O.jsx)(`span`, {
                                className: `text-xs break-all text-secondary`,
                                children: e.product_id,
                              }),
                            ],
                          }),
                          (0, O.jsx)(`span`, {
                            className: `shrink-0 text-sm`,
                            children:
                              e.price_amount_micros != null &&
                              e.price_currency != null &&
                              /^[A-Z]{3}$/.test(e.price_currency)
                                ? (0, O.jsx)(ne, {
                                    value: e.price_amount_micros / 1e6,
                                    style: `currency`,
                                    currency: e.price_currency,
                                  })
                                : f,
                          }),
                        ],
                      },
                      e.product_id,
                    ),
                  ),
                }),
                N
                  ? (0, O.jsx)(c, {
                      color: `secondary`,
                      disabled: P,
                      onClick: () => void I(),
                      children: (0, O.jsx)(l, {
                        id: `businessProfiles.feedProducts.more`,
                        defaultMessage: `Load more products`,
                        description: `Fetch the next page of indexed products in this feed`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (a[13] = w),
      (a[14] = A),
      (a[15] = u.display_name),
      (a[16] = u.feed_id),
      (a[17] = I),
      (a[18] = N),
      (a[19] = m),
      (a[20] = F),
      (a[21] = M),
      (a[22] = j),
      (a[23] = P),
      (a[24] = d),
      (a[25] = L),
      (a[26] = h),
      (a[27] = R),
      (a[28] = z),
      (a[29] = B),
      (a[30] = V),
      (a[31] = H),
      (a[32] = U),
      (a[33] = W),
      (a[34] = G),
      (a[35] = K),
      (a[36] = q),
      (a[37] = J),
      (a[38] = Y),
      (a[39] = X));
  } else
    ((R = a[27]),
      (z = a[28]),
      (B = a[29]),
      (V = a[30]),
      (H = a[31]),
      (U = a[32]),
      (W = a[33]),
      (G = a[34]),
      (K = a[35]),
      (q = a[36]),
      (J = a[37]),
      (Y = a[38]),
      (X = a[39]));
  let Z;
  a[71] !== B ||
  a[72] !== G ||
  a[73] !== K ||
  a[74] !== q ||
  a[75] !== J ||
  a[76] !== Y ||
  a[77] !== X
    ? ((Z = (0, O.jsxs)(`div`, { className: G, children: [K, q, J, Y, X, B] })),
      (a[71] = B),
      (a[72] = G),
      (a[73] = K),
      (a[74] = q),
      (a[75] = J),
      (a[76] = Y),
      (a[77] = X),
      (a[78] = Z))
    : (Z = a[78]);
  let Q;
  a[79] !== R || a[80] !== V || a[81] !== Z
    ? ((Q = (0, O.jsx)(R, { size: V, children: Z })),
      (a[79] = R),
      (a[80] = V),
      (a[81] = Z),
      (a[82] = Q))
    : (Q = a[82]);
  let $;
  return (
    a[83] !== z || a[84] !== H || a[85] !== U || a[86] !== W || a[87] !== Q
      ? (($ = (0, O.jsx)(z, {
          open: H,
          onOpenChange: U,
          size: W,
          children: Q,
        })),
        (a[83] = z),
        (a[84] = H),
        (a[85] = U),
        (a[86] = W),
        (a[87] = Q),
        (a[88] = $))
      : ($ = a[88]),
    $
  );
}
function re(e) {
  return e.items;
}
function T(e) {
  return e.next_cursor;
}
var E, D, O, k;
function A() {
  return (A = e(() => {
    ((E = b()),
      y(),
      (D = h()),
      u(),
      a(),
      d(),
      x(),
      m(),
      C(),
      o(),
      v(),
      (O = _()),
      (k = null));
  }))();
}
A();
export { w as FeedProductsDialog };
//# sourceMappingURL=products-dialog-5a6244881c4f.js.map
