import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  Ayt as n,
  D$ as r,
  Fs as i,
  GJt as a,
  Hdn as o,
  Is as s,
  KJt as c,
  L7t as l,
  LE as u,
  NPt as d,
  Ns as f,
  Oin as p,
  P$ as m,
  P7t as h,
  Ps as g,
  QMt as _,
  RE as v,
  Rin as y,
  Sdn as b,
  UPt as x,
  Uyt as S,
  YPt as C,
  cfn as w,
  eln as T,
  f7t as E,
  ikt as D,
  lkt as O,
  m7t as ee,
  mkt as k,
  oA as A,
  rFt as j,
  sA as M,
  sfn as N,
  tFt as P,
  tNt as te,
  udn as ne,
} from "./app-shared-122c56612a72.js";
import {
  Is as re,
  Ls as ie,
  avn as ae,
  fet as F,
  get as oe,
  ivn as se,
  met as ce,
  mo as le,
  pet as ue,
  po as de,
} from "./app-initial-69cd8dbddec5.js";
import {
  d as fe,
  n as pe,
  t as me,
  u as he,
} from "./chatgpt-product-analytics-ab2a5be7c53f.js";
function ge(e, t, n, r, i) {
  let a = e.get(D),
    o = e.get(O),
    s = e.get(P).pathname;
  if (
    a == null ||
    e.value.routeKind !== `chatgpt-thread` ||
    s !== e.value.pathname ||
    r.shouldBlockExternalEgress ||
    !navigator.onLine
  )
    return;
  let c = JSON.stringify([
    a,
    o,
    r.conversationId,
    r.messageId,
    r.productReference?.start_idx,
    n.id || n.query || n.title,
  ]);
  if (e.get(I, c)) return;
  let l = !1,
    u,
    d = async () => {
      try {
        let t = await ce();
        if (
          l ||
          e.get(D) !== a ||
          e.get(O) !== o ||
          e.get(P).pathname !== s ||
          e.get(I, c)
        )
          return;
        (e.set(I, c, !0), t(e, n, r, i));
      } catch {}
    },
    f = () => {
      u == null && !l && (u = requestAnimationFrame(() => void d()));
    },
    p =
      typeof IntersectionObserver > `u`
        ? void 0
        : new IntersectionObserver(
            (e) => {
              e.some((e) => e.isIntersecting) && f();
            },
            { threshold: 0, rootMargin: `0px 0px 300px 0px` },
          );
  return (
    p == null ? f() : p.observe(t),
    () => {
      ((l = !0), p?.disconnect(), u != null && cancelAnimationFrame(u));
    }
  );
}
var I;
function _e() {
  return (_e = e(() => {
    (F(), E(), j(), k(), m(), (I = l(r, (e) => !1)));
  }))();
}
async function ve(e, n, r, i) {
  let a = e.get(D),
    o = n.contentReferences.indexOf(r),
    s = n.contentReferenceMessageIds?.[o] ?? n.messageId;
  if (
    a == null ||
    s == null ||
    n.shouldBlockExternalEgress ||
    e.value.routeKind !== `chatgpt-thread` ||
    e.value.conversationId !== n.conversationId
  )
    return;
  let c = typeof r.start_idx == `number` ? r.start_idx : 0,
    l;
  r.type === `product_group` && typeof r.query == `string`
    ? (l = r.query)
    : r.type !== `explore_more` && (l = `product_carousel:${c}`);
  let u = {
      accountId: a,
      turn: n,
      rootMessageId: s,
      category: l,
      sourceContentReference: r,
    },
    d = e.get(t),
    f = await oe(),
    p = e.get(t);
  a === e.get(D) &&
    p?.pathname === d?.pathname &&
    p?.search === d?.search &&
    f(e, u, i);
}
var ye;
function L() {
  return (L = e(() => {
    (F(),
      E(),
      k(),
      d(),
      S(),
      ae(),
      (ye = h(n, (e, { get: t }) =>
        e.accountId !== t(D) || t(se, e.turn.conversationId) ? null : e,
      )));
  }))();
}
function be(e) {
  let t = (0, R.c)(14),
    {
      className: n,
      children: r,
      "data-testid": i,
      fallback: a,
      product: o,
      productIndex: s,
      reference: c,
      onBack: l,
      surfaceLocation: u,
      engagementReference: d,
    } = e,
    f = u === void 0 ? `response` : u,
    p = le();
  if (p == null) {
    let e;
    return (
      t[0] === a
        ? (e = t[1])
        : ((e = (0, B.jsx)(B.Fragment, { children: a })),
          (t[0] = a),
          (t[1] = e)),
      e
    );
  }
  let m;
  return (
    t[2] !== r ||
    t[3] !== n ||
    t[4] !== p ||
    t[5] !== d ||
    t[6] !== a ||
    t[7] !== l ||
    t[8] !== o ||
    t[9] !== s ||
    t[10] !== c ||
    t[11] !== f ||
    t[12] !== i
      ? ((m = (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsx)(B.Fragment, {
              children: (0, B.jsx)(xe, {
                className: n,
                context: p,
                "data-testid": i,
                fallback: a,
                product: o,
                productIndex: s,
                reference: c,
                onBack: l,
                surfaceLocation: f,
                engagementReference: d,
                children: r,
              }),
            }),
            null,
          ],
        })),
        (t[2] = r),
        (t[3] = n),
        (t[4] = p),
        (t[5] = d),
        (t[6] = a),
        (t[7] = l),
        (t[8] = o),
        (t[9] = s),
        (t[10] = c),
        (t[11] = f),
        (t[12] = i),
        (t[13] = m))
      : (m = t[13]),
    m
  );
}
function xe(e) {
  let t = (0, R.c)(37),
    {
      className: n,
      children: i,
      context: a,
      "data-testid": o,
      fallback: s,
      product: c,
      productIndex: l,
      reference: u,
      onBack: d,
      surfaceLocation: f,
      engagementReference: p,
    } = e,
    m = f === void 0 ? `response` : f,
    h = ee(r),
    g = y(),
    _ = (0, z.useRef)(null),
    v = (0, z.useContext)(re);
  if (h.value.routeKind !== `chatgpt-thread`) {
    let e;
    return (
      t[0] === s
        ? (e = t[1])
        : ((e = (0, B.jsx)(B.Fragment, { children: s })),
          (t[0] = s),
          (t[1] = e)),
      e
    );
  }
  let b = u == null ? -1 : a.contentReferences.indexOf(u),
    x = a.contentReferenceMessageIds?.[b] ?? a.messageId,
    S =
      a.productDetailsInteractionSource ??
      (u?.type === `product` || u?.type === `product_entity`
        ? `inline_link`
        : `carousel`),
    w = a.shouldBlockExternalEgress || v === `restricted`,
    T;
  t[2] !== a ||
  t[3] !== l ||
  t[4] !== u ||
  t[5] !== x ||
  t[6] !== S ||
  t[7] !== w
    ? ((T = {
        ...a,
        messageId: x,
        productReference: u,
        productDetailsProductIndex: l,
        productDetailsInteractionSource: S,
        shouldBlockExternalEgress: w,
      }),
      (t[2] = a),
      (t[3] = l),
      (t[4] = u),
      (t[5] = x),
      (t[6] = S),
      (t[7] = w),
      (t[8] = T))
    : (T = t[8]);
  let E = T,
    O;
  t[9] !== p ||
  t[10] !== g ||
  t[11] !== d ||
  t[12] !== c ||
  t[13] !== E ||
  t[14] !== l ||
  t[15] !== u ||
  t[16] !== h ||
  t[17] !== m
    ? ((O = async (e) => {
        let t = h.get(D),
          n = h.get(P).pathname;
        if (
          t == null ||
          h.value.routeKind !== `chatgpt-thread` ||
          n !== h.value.pathname
        )
          return;
        let r =
            u?.type === `product_entity` &&
            e.currentTarget.closest(`th`) != null
              ? { ...E, productReference: { ...u, render_as: `table` } }
              : E,
          i = JSON.stringify([E.messageId, u?.start_idx, c.id]);
        (pe(
          h,
          c,
          r,
          l,
          (u?.type !== `product` &&
            r.productReference?.render_as !== `table`) ||
            u?.render_as === `block` ||
            _.current !== i,
          { target: e.target, reference: p, surfaceLocation: m },
        ),
          (_.current = i));
        try {
          let e = await ue();
          if (h.get(D) !== t || h.get(P).pathname !== n) return;
          e(
            h,
            c,
            r,
            g.locale,
            void 0,
            void 0,
            d,
            r.messageId == null || r.shouldBlockExternalEgress || d != null
              ? void 0
              : (e) => {
                  ve(h, r, { type: `explore_more` }, e);
                },
          );
        } catch {
          h.get(D) === t &&
            h.get(P).pathname === n &&
            h.get(C).danger(
              g.formatMessage({
                id: `chatgpt.productDetails.openError`,
                defaultMessage: `Couldn't open product details. Try again.`,
                description: `Error shown when loading the shopping product details panel fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `chatgpt.productDetails.openError`,
                },
              },
            );
        }
      }),
      (t[9] = p),
      (t[10] = g),
      (t[11] = d),
      (t[12] = c),
      (t[13] = E),
      (t[14] = l),
      (t[15] = u),
      (t[16] = h),
      (t[17] = m),
      (t[18] = O))
    : (O = t[18]);
  let k = O,
    A;
  t[19] !== g.locale || t[20] !== c || t[21] !== E || t[22] !== h || t[23] !== m
    ? ((A = (e) =>
        e == null || m !== `response` ? void 0 : ge(h, e, c, E, g.locale)),
      (t[19] = g.locale),
      (t[20] = c),
      (t[21] = E),
      (t[22] = h),
      (t[23] = m),
      (t[24] = A))
    : (A = t[24]);
  let j;
  t[25] !== g || t[26] !== c.title
    ? ((j = g.formatMessage(
        {
          id: `chatgpt.productDetails.open`,
          defaultMessage: `View details for {product}`,
          description: `Accessible label for opening details about a shopping product`,
        },
        { product: c.title },
      )),
      (t[25] = g),
      (t[26] = c.title),
      (t[27] = j))
    : (j = t[27]);
  let M;
  t[28] === k
    ? (M = t[29])
    : ((M = (e) => void k(e)), (t[28] = k), (t[29] = M));
  let N;
  return (
    t[30] !== i ||
    t[31] !== n ||
    t[32] !== A ||
    t[33] !== j ||
    t[34] !== M ||
    t[35] !== o
      ? ((N = (0, B.jsx)(`button`, {
          ref: A,
          className: n,
          "aria-label": j,
          "data-testid": o,
          type: `button`,
          onClick: M,
          children: i,
        })),
        (t[30] = i),
        (t[31] = n),
        (t[32] = A),
        (t[33] = j),
        (t[34] = M),
        (t[35] = o),
        (t[36] = N))
      : (N = t[36]),
    N
  );
}
var R, z, B;
function Se() {
  return (Se = e(() => {
    ((R = N()),
      F(),
      E(),
      (z = w()),
      p(),
      j(),
      k(),
      x(),
      ie(),
      m(),
      me(),
      _e(),
      de(),
      L(),
      (B = T()));
  }))();
}
function V(e) {
  let t = Y.get(e.node);
  return (
    t ?? ((t = { attempts: new Set(), failures: new Set() }), Y.set(e.node, t)),
    t
  );
}
function Ce({ product: e, productId: t, citationType: n, surface: r }) {
  return JSON.stringify([
    t || (e.product_lookup_key?.data ? e.product_lookup_key : e.url || e.title),
    n,
    r,
  ]);
}
function we(
  e,
  {
    product: t,
    productId: n,
    imageUrl: r,
    citationType: i,
    surface: a,
    isShoppingResearch: s,
    isVirtualTryOnImage: c = !1,
  },
) {
  let l = Pe(r),
    u = l === `images.openai.com`,
    d = u ? Fe(r) : ``,
    f = e.get(te)?.getContext().user,
    p = f?.country,
    m = Te(),
    h = De(r);
  return {
    product_id: n,
    citation_type: i,
    surface: a,
    image_url: c || (r !== `` && !/^https?:\/\//i.test(r)) ? void 0 : r,
    tags: c ? [`vto_image`] : void 0,
    image_url_hostname: l,
    from_oai_images: u,
    is_authenticated:
      f?.custom?.auth_status == null
        ? void 0
        : f.custom.auth_status === `logged_in`,
    ...m,
    ...h,
    oai_img_path_prefix: d || void 0,
    has_showcase_metadata: !!t.showcase_metadata,
    provider: b(o()).safeParse(t.providers).data?.[0] ?? t.provider,
    user_country: p,
    is_shopping_research: s,
  };
}
function Te() {
  let e = {};
  if (
    typeof navigator > `u` ||
    (typeof navigator.onLine == `boolean` &&
      (e.client_online = navigator.onLine),
    !Ee(navigator) || !navigator.connection)
  )
    return e;
  let { connection: t } = navigator;
  typeof t.effectiveType == `string` &&
    t.effectiveType.length > 0 &&
    (e.client_effective_connection_type = t.effectiveType);
  let n = H(t.rtt);
  n !== void 0 && (e.client_rtt_ms = n);
  let r = H(t.downlink);
  return (
    r !== void 0 && (e.client_downlink_mbps = r),
    typeof t.saveData == `boolean` && (e.client_save_data = t.saveData),
    e
  );
}
function Ee(e) {
  return `connection` in e;
}
function De(e) {
  let t = { image_resource_timing_available: !1 };
  if (
    !e ||
    typeof performance > `u` ||
    typeof performance.getEntriesByName != `function`
  )
    return t;
  try {
    let n = Oe(e);
    if (!n) return t;
    t.image_resource_timing_available = !0;
    let r = H(n.responseStatus);
    r !== void 0 &&
      ((t.image_resource_response_status = r),
      (t.image_resource_status_bucket = Ae(r)));
    let i = H(n.duration);
    i !== void 0 && (t.image_resource_duration_ms = i);
    let a = H(n.responseStart);
    a !== void 0 && (t.image_resource_response_start_ms = a);
    let o = H(n.responseEnd);
    o !== void 0 && (t.image_resource_response_end_ms = o);
    let s = H(n.transferSize);
    s !== void 0 && (t.image_resource_transfer_size_bytes = s);
    let c = H(n.encodedBodySize);
    c !== void 0 && (t.image_resource_encoded_body_size_bytes = c);
    let l = H(n.decodedBodySize);
    (l !== void 0 && (t.image_resource_decoded_body_size_bytes = l),
      n.nextHopProtocol &&
        (t.image_resource_next_hop_protocol = n.nextHopProtocol));
  } catch {
    return t;
  }
  return t;
}
function Oe(e) {
  let t = performance.getEntriesByName(e, `resource`);
  for (let e = t.length - 1; e >= 0; --e) {
    let n = t[e];
    if (ke(n)) return n;
  }
}
function ke(e) {
  return e.entryType === `resource`;
}
function H(e) {
  return typeof e == `number` && Number.isFinite(e) ? e : void 0;
}
function Ae(e) {
  return e === 0
    ? `no_http_response`
    : e >= 100 && e < 600
      ? `${Math.floor(e / 100)}xx`
      : `unknown`;
}
function je(e, t) {
  return {
    citation_type: e.citation_type,
    surface: e.surface,
    reason: t,
    product_provider: e.provider ?? `unknown`,
    has_showcase_metadata: U(e.has_showcase_metadata),
    from_oai_images: U(e.from_oai_images),
    image_origin: Me(e),
    oai_img_path_prefix: Ne(e.oai_img_path_prefix),
    image_resource_timing_available: U(e.image_resource_timing_available),
    image_resource_response_status:
      e.image_resource_response_status?.toString() ?? `unknown`,
    image_resource_status_bucket: e.image_resource_status_bucket ?? `unknown`,
    client_online: U(e.client_online),
    client_effective_connection_type:
      e.client_effective_connection_type ?? `unknown`,
    client_save_data: U(e.client_save_data),
    user_country: e.user_country ?? `unknown`,
    is_authenticated: U(e.is_authenticated),
    is_shopping_research: U(e.is_shopping_research),
  };
}
function U(e) {
  return e === void 0 ? `unknown` : e ? `true` : `false`;
}
function Me(e) {
  return e.image_url
    ? e.from_oai_images
      ? `oai_images`
      : e.image_url_hostname
        ? `external`
        : `invalid_url`
    : `missing_url`;
}
function Ne(e) {
  let t = e?.split(`/`).filter(Boolean).join(`_`);
  return t && t.length > 0 ? t : `none`;
}
function W(e, t, n, r) {
  e.get(A).count(`shopping`, t, je(n, r));
}
function Pe(e) {
  if (!e) return ``;
  try {
    return new URL(e).hostname;
  } catch {
    return ``;
  }
}
function Fe(e) {
  if (!e) return ``;
  try {
    let { pathname: t } = new URL(e),
      n = t.split(`/`).filter(Boolean),
      r = [];
    for (let e of n) {
      if (e.length > 16 || r.length >= 2) break;
      r.push(e);
    }
    return r.length === 0 ? `` : r.join(`/`) + (r.length > 1 ? `/` : ``);
  } catch {
    return ``;
  }
}
function Ie() {
  let e = Error(`Product image load error`);
  return (
    typeof Error.captureStackTrace == `function` &&
      Error.captureStackTrace(e, Le),
    q(e.stack?.trim() || e.message)
  );
}
function Le(e) {
  if (e instanceof Error) {
    let t = e.name || `Error`,
      n = e.message.trim(),
      r = n ? `${t}: ${n}` : t;
    return q(e.stack?.trim() || r);
  }
  return typeof e == `string` && e ? q(e) : Ie();
}
function G(e, t) {
  let { reason: n } = t,
    r = Ce(t);
  if (V(e).failures.has(r)) return;
  V(e).failures.add(r);
  let i = we(e, t);
  (Be(`shopping.product_image.not_rendered`, {
    ...i,
    reason: n,
    ...(n === `load_error`
      ? {
          error_stack_trace: t.isVirtualTryOnImage
            ? `Virtual try-on image failed to load`
            : t.errorStackTrace,
        }
      : {}),
  }),
    W(e, `product_image.not_rendered`, i, n),
    n === `missing_url` && W(e, J, i, n));
}
function K(e, t) {
  let { imageFetchResponseStatus: n } = t,
    r = Ce(t);
  if (V(e).attempts.has(r)) return;
  V(e).attempts.add(r);
  let i = we(e, t);
  (Be(`shopping.product_image.load_attempt`, {
    ...i,
    image_fetch_response_status: n,
  }),
    W(e, J, i, `load_attempt`));
}
function Re(e, t, n, r) {
  (K(e, { ...t, imageFetchResponseStatus: r?.imageFetchResponseStatus }),
    G(e, { ...t, reason: `load_error`, errorStackTrace: Le(n) }));
}
function ze(e, t) {
  (K(e, t), G(e, { ...t, reason: `load_timeout` }));
}
function q(e) {
  return e.length > 2e3 ? e.slice(0, 2e3) + `…` : e;
}
function Be(e, t) {
  let n = {};
  for (let [e, r] of Object.entries(t)) r !== void 0 && (n[e] = r);
}
var J, Y;
function X() {
  return (X = e(() => {
    (ne(),
      M(),
      _(),
      (J = `product_image.render_opportunity`),
      (Y = new WeakMap()));
  }))();
}
function Ve(e) {
  let t = (0, Ue.c)(46),
    n,
    r,
    i,
    o,
    s,
    c,
    l,
    u,
    d,
    f,
    p;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (o = t[4]),
      (s = t[5]),
      (c = t[6]),
      (l = t[7]),
      (u = t[8]),
      (d = t[9]),
      (f = t[10]),
      (p = t[11]))
    : (({
        product: l,
        reference: d,
        imageAnalytics: r,
        hasFallbackImage: n,
        loadTimeoutMs: i,
        onLoad: c,
        onError: s,
        src: f,
        alt: p,
        loading: o,
        ...u
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p));
  let m = p === void 0 ? `` : p,
    h = ee(a),
    g = le(),
    _ = (0, Z.useRef)(null),
    v = (0, Z.useRef)(null),
    y = (0, Z.useRef)(void 0),
    b = (0, Z.useRef)(void 0),
    x;
  t[12] !== r ||
  t[13] !== l ||
  t[14] !== d ||
  t[15] !== h ||
  t[16] !== f ||
  t[17] !== g
    ? ((x = () => ({
        ...r,
        isShoppingResearch:
          d?.type === `product` && r.surface !== `block`
            ? fe(h, g, d)
            : r.isShoppingResearch,
        product: l,
        productId: l.id ?? ``,
        imageUrl: f,
        isVirtualTryOnImage: l.shopping_vto?.generated_images?.some(
          (e) => e.vto_image_url === f,
        ),
      })),
      (t[12] = r),
      (t[13] = l),
      (t[14] = d),
      (t[15] = h),
      (t[16] = f),
      (t[17] = g),
      (t[18] = x))
    : (x = t[18]);
  let S = x,
    C;
  t[19] !== S || t[20] !== h
    ? ((C = () => ze(h, S())), (t[19] = S), (t[20] = h), (t[21] = C))
    : (C = t[21]);
  let w = (0, Z.useEffectEvent)(C),
    T;
  t[22] !== i || t[23] !== o || t[24] !== w
    ? ((T = () => {
        if (i == null || v.current === _.current) return;
        let e = !1,
          t = () => {
            e ||
              v.current === _.current ||
              ((e = !0), (y.current = setTimeout(() => w(), i)));
          };
        return (
          o === `lazy` && _.current != null && typeof IntersectionObserver < `u`
            ? ((b.current = new IntersectionObserver((e) => {
                let [n] = e;
                n.isIntersecting && (b.current?.disconnect(), t());
              })),
              b.current.observe(_.current))
            : t(),
          () => {
            (clearTimeout(y.current), b.current?.disconnect());
          }
        );
      }),
      (t[22] = i),
      (t[23] = o),
      (t[24] = w),
      (t[25] = T))
    : (T = t[25]);
  let E;
  (t[26] !== i || t[27] !== o || t[28] !== f
    ? ((E = [f, i, o]), (t[26] = i), (t[27] = o), (t[28] = f), (t[29] = E))
    : (E = t[29]),
    (0, Z.useEffect)(T, E));
  let D;
  t[30] !== S || t[31] !== c || t[32] !== h
    ? ((D = (e) => {
        ((v.current = e.currentTarget),
          clearTimeout(y.current),
          b.current?.disconnect(),
          K(h, S()),
          c?.(e));
      }),
      (t[30] = S),
      (t[31] = c),
      (t[32] = h),
      (t[33] = D))
    : (D = t[33]);
  let O;
  t[34] !== S || t[35] !== n || t[36] !== s || t[37] !== h
    ? ((O = (e) => {
        ((v.current = e.currentTarget),
          clearTimeout(y.current),
          b.current?.disconnect());
        let t = He(e.currentTarget);
        (n
          ? K(h, { ...S(), imageFetchResponseStatus: t })
          : Re(h, S(), e, { imageFetchResponseStatus: t }),
          s?.(e));
      }),
      (t[34] = S),
      (t[35] = n),
      (t[36] = s),
      (t[37] = h),
      (t[38] = O))
    : (O = t[38]);
  let k;
  return (
    t[39] !== m ||
    t[40] !== o ||
    t[41] !== u ||
    t[42] !== f ||
    t[43] !== D ||
    t[44] !== O
      ? ((k = (0, We.jsx)(
          `img`,
          { ref: _, ...u, alt: m, src: f, loading: o, onLoad: D, onError: O },
          f,
        )),
        (t[39] = m),
        (t[40] = o),
        (t[41] = u),
        (t[42] = f),
        (t[43] = D),
        (t[44] = O),
        (t[45] = k))
      : (k = t[45]),
    k
  );
}
function He(e) {
  try {
    if (
      typeof performance > `u` ||
      typeof performance.getEntriesByName != `function`
    )
      return;
    let t = performance.getEntriesByName(e.currentSrc || e.src, `resource`);
    for (let e of t.toReversed())
      if (
        e.entryType === `resource` &&
        `responseStatus` in e &&
        typeof e.responseStatus == `number`
      )
        return e.responseStatus;
  } catch {}
}
var Ue, Z, We;
function Ge() {
  return (Ge = e(() => {
    ((Ue = N()), E(), (Z = w()), c(), he(), de(), X(), (We = T()));
  }))();
}
function Ke(e) {
  let t = (0, qe.c)(5),
    { alt: n, compact: r } = e,
    i = r !== void 0 && r ? s : g,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = (0, Q.jsx)(u, { asset: i })), (t[0] = i), (t[1] = a));
  let o;
  return (
    t[2] !== n || t[3] !== a
      ? ((o = (0, Q.jsx)(`div`, {
          "data-theme": `light`,
          className: `absolute inset-0 flex items-center justify-center text-tertiary`,
          role: `img`,
          "aria-label": n,
          children: a,
        })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
var qe, Q;
function $() {
  return ($ = e(() => {
    ((qe = N()), i(), f(), v(), (Q = T()));
  }))();
}
export {
  X as a,
  Se as c,
  ye as d,
  Ge as i,
  L as l,
  $ as n,
  G as o,
  Ve as r,
  be as s,
  Ke as t,
  ve as u,
};
//# sourceMappingURL=product-image-placeholder-6e22af1b5621.js.map
