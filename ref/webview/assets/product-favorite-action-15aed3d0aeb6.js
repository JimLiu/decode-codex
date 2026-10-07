import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  HMt as t,
  TE as n,
  UMt as r,
  _7t as i,
  eln as a,
  f7t as o,
  ikt as s,
  lkt as c,
  mkt as l,
  sfn as u,
  wE as d,
  y7t as f,
} from "./app-shared-122c56612a72.js";
import {
  fet as p,
  het as m,
  lst as h,
  mo as g,
  po as _,
  ust as v,
} from "./app-initial-69cd8dbddec5.js";
import { n as y, r as b } from "./product-request-context-2efc7cdf65d6.js";
function x(e, t) {
  let n = e.id?.trim(),
    r = e.title.trim();
  return !n || !r || e.url == null || e.query == null || e.provider == null
    ? null
    : {
        saved_target: {
          identity: { namespace: `product`, key: n },
          sidebar_params: {
            name: r,
            category: `product_rationale_and_reviews`,
            multi_message_mode: !0,
            extra_params: {
              product_lookup_key: e.product_lookup_key ?? void 0,
              rewritten_queries: t?.length ? t : void 0,
              saved_product_shell: {
                id: n,
                url: e.url,
                query: e.query,
                provider: e.provider,
              },
            },
          },
        },
        display_data: { name: r, image_url: e.image_urls?.[0] ?? null },
      };
}
function S() {
  return (S = e(() => {}))();
}
function C(e) {
  let t = (0, T.c)(8),
    n = g(),
    i = f(v),
    a = f(s),
    o = f(c),
    l = r(`2347841422`);
  if (
    !i ||
    a == null ||
    o == null ||
    n == null ||
    n.shouldBlockExternalEgress ||
    !l
      .get(`enabled_entity_categories`, [])
      .includes(`product_rationale_and_reviews`)
  )
    return null;
  let u = e.reference == null ? -1 : n.contentReferences.indexOf(e.reference),
    d = n.contentReferenceMessageIds?.[u] ?? n.messageId,
    p;
  t[0] !== n || t[1] !== d
    ? ((p = { ...n, messageId: d }), (t[0] = n), (t[1] = d), (t[2] = p))
    : (p = t[2]);
  let m;
  return (
    t[3] !== a || t[4] !== e || t[5] !== p || t[6] !== o
      ? ((m = (0, E.jsx)(w, { ...e, accountId: a, userId: o, context: p })),
        (t[3] = a),
        (t[4] = e),
        (t[5] = p),
        (t[6] = o),
        (t[7] = m))
      : (m = t[7]),
    m
  );
}
function w(e) {
  let t = (0, T.c)(16),
    {
      className: n,
      accountId: r,
      userId: a,
      context: o,
      product: s,
      loadedProduct: c,
      savedRequest: l,
      surface: u,
    } = e,
    d;
  t[0] !== o || t[1] !== s
    ? ((d = { context: o, product: s }), (t[0] = o), (t[1] = s), (t[2] = d))
    : (d = t[2]);
  let { isSourceCatalog: f, rewrittenQueries: p } = i(b, d),
    m;
  t[3] !== c || t[4] !== s || t[5] !== p || t[6] !== l
    ? ((m = l ?? x(s, p) ?? (c == null ? null : x(c, p))),
      (t[3] = c),
      (t[4] = s),
      (t[5] = p),
      (t[6] = l),
      (t[7] = m))
    : (m = t[7]);
  let h = m;
  if (f || h == null) return null;
  let g = l == null ? o.conversationId : void 0,
    _ = l == null ? o.messageId : void 0,
    v;
  return (
    t[8] !== r ||
    t[9] !== n ||
    t[10] !== h ||
    t[11] !== u ||
    t[12] !== g ||
    t[13] !== _ ||
    t[14] !== a
      ? ((v = (0, E.jsx)(D, {
          className: n,
          accountId: r,
          userId: a,
          conversationId: g,
          messageId: _,
          request: h,
          surface: u,
        })),
        (t[8] = r),
        (t[9] = n),
        (t[10] = h),
        (t[11] = u),
        (t[12] = g),
        (t[13] = _),
        (t[14] = a),
        (t[15] = v))
      : (v = t[15]),
    v
  );
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = u()), p(), o(), l(), d(), h(), t(), _(), y(), (E = a()), (D = n(m)));
  }))();
}
export { S as i, O as n, x as r, C as t };
//# sourceMappingURL=product-favorite-action-15aed3d0aeb6.js.map
