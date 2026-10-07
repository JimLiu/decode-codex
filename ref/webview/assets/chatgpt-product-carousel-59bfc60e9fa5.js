import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $St as t,
  BT as n,
  D$ as r,
  GJt as i,
  HMt as a,
  Hcn as o,
  KJt as s,
  ME as c,
  Nin as l,
  Oin as u,
  P$ as d,
  PE as f,
  Rin as p,
  TE as m,
  Ucn as h,
  YMt as g,
  c6 as _,
  cE as v,
  cfn as y,
  d6 as b,
  eln as x,
  f7t as S,
  lE as C,
  ltn as w,
  m7t as T,
  sfn as E,
  utn as D,
  vtt as O,
  wE as k,
  zT as A,
} from "./app-shared-122c56612a72.js";
import {
  Ckn as j,
  Is as M,
  JOn as N,
  Ls as P,
  XFt as F,
  XOn as I,
  YFt as L,
  YOn as R,
  _et as z,
  fet as B,
  mkn as ee,
  mo as te,
  nc as V,
  po as H,
  tc as U,
} from "./app-initial-69cd8dbddec5.js";
import { ns as ne, ts as re } from "./app-primary-1a9a7a89414a.js";
import {
  n as W,
  r as ie,
  t as ae,
} from "./card-carousel-scroll-33171fac1dbf.js";
import {
  d as G,
  g as oe,
  n as se,
  o as ce,
  t as K,
  u as q,
  v as le,
} from "./chatgpt-product-analytics-ab2a5be7c53f.js";
import {
  a as J,
  c as ue,
  i as de,
  l as fe,
  n as pe,
  o as me,
  r as he,
  s as ge,
  t as _e,
  u as ve,
} from "./product-image-placeholder-6e22af1b5621.js";
import { n as ye, t as be } from "./product-favorite-action-15aed3d0aeb6.js";
function xe(e) {
  return (
    e.provider === `p4` ||
    e.providers?.includes(`p4`) === !0 ||
    e.metadata_sources?.includes(`p4`) === !0
  );
}
function Se(e) {
  return xe(e) ? `Canopy` : e.merchants?.trim() || void 0;
}
function Ce(e) {
  return [
    ...new Set(
      [e.showcase_metadata?.image?.url, ...(e.image_urls ?? [])]
        .filter(
          (t) =>
            !e.shopping_vto?.generated_images?.some(
              (e) => e.vto_image_url === t,
            ),
        )
        .map((e) => (e?.trim() ? R(e) : void 0))
        .filter((e) => e != null),
    ),
  ];
}
function we() {
  return (we = e(() => {
    I();
  }))();
}
function Te(e) {
  let t = (0, Oe.c)(34),
    {
      className: n,
      onLoad: r,
      presentation: a,
      product: o,
      reference: s,
      imageAnalytics: c,
    } = e,
    l = n === void 0 ? `aspect-[13/16] w-full` : n,
    u = a === void 0 ? `card` : a,
    d = T(i),
    f = te(),
    p = Ce(o),
    m;
  t[0] !== c || t[1] !== u || t[2] !== s
    ? ((m = c ?? De(s, u)), (t[0] = c), (t[1] = u), (t[2] = s), (t[3] = m))
    : (m = t[3]);
  let h = m,
    g = p.length === 0,
    _ = f?.shouldBlockExternalEgress === !0,
    v;
  t[4] !== h || t[5] !== o || t[6] !== s || t[7] !== d || t[8] !== f
    ? ((v = () => {
        me(d, {
          ...h,
          isShoppingResearch:
            s?.type === `product` && h.surface !== `block`
              ? G(d, f, s)
              : h.isShoppingResearch,
          product: o,
          productId: o.id ?? ``,
          imageUrl: ``,
          reason: `missing_url`,
        });
      }),
      (t[4] = h),
      (t[5] = o),
      (t[6] = s),
      (t[7] = d),
      (t[8] = f),
      (t[9] = v))
    : (v = t[9]);
  let y = (0, ke.useEffectEvent)(v),
    b;
  t[10] !== _ || t[11] !== y || t[12] !== g
    ? ((b = () => {
        g && !_ && y();
      }),
      (t[10] = _),
      (t[11] = y),
      (t[12] = g),
      (t[13] = b))
    : (b = t[13]);
  let x;
  if (
    (t[14] !== h.citationType ||
    t[15] !== h.surface ||
    t[16] !== _ ||
    t[17] !== g ||
    t[18] !== o.id ||
    t[19] !== o.product_lookup_key ||
    t[20] !== o.title ||
    t[21] !== o.url
      ? ((x = [
          g,
          _,
          o.id,
          o.product_lookup_key,
          o.url,
          o.title,
          h.citationType,
          h.surface,
        ]),
        (t[14] = h.citationType),
        (t[15] = h.surface),
        (t[16] = _),
        (t[17] = g),
        (t[18] = o.id),
        (t[19] = o.product_lookup_key),
        (t[20] = o.title),
        (t[21] = o.url),
        (t[22] = x))
      : (x = t[22]),
    (0, ke.useEffect)(b, x),
    u === `block` && p.length === 0)
  )
    return null;
  let S = Ee,
    C = JSON.stringify([o.id, p[0]]),
    w = f?.shouldBlockExternalEgress === !0,
    E;
  return (
    t[23] !== S ||
    t[24] !== h ||
    t[25] !== l ||
    t[26] !== p ||
    t[27] !== r ||
    t[28] !== u ||
    t[29] !== o ||
    t[30] !== s ||
    t[31] !== C ||
    t[32] !== w
      ? ((E = (0, Y.jsx)(
          S,
          {
            className: l,
            imageUrls: p,
            imageAnalytics: h,
            reference: s,
            onLoad: r,
            presentation: u,
            product: o,
            shouldBlockExternalEgress: w,
          },
          C,
        )),
        (t[23] = S),
        (t[24] = h),
        (t[25] = l),
        (t[26] = p),
        (t[27] = r),
        (t[28] = u),
        (t[29] = o),
        (t[30] = s),
        (t[31] = C),
        (t[32] = w),
        (t[33] = E))
      : (E = t[33]),
    E
  );
}
function Ee(e) {
  let t = (0, Oe.c)(36),
    {
      className: n,
      imageUrls: r,
      onLoad: i,
      presentation: a,
      product: s,
      shouldBlockExternalEgress: c,
      imageAnalytics: l,
      reference: u,
    } = e,
    [d, f] = (0, ke.useState)(0),
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { width: 0, height: 0 }), (t[0] = p))
    : (p = t[0]);
  let [m, h] = (0, ke.useState)(p),
    g = d == null ? void 0 : r[d],
    _ =
      d === 0
        ? s.showcase_metadata?.slots?.[
            a === `hero` || a === `block`
              ? `product_square`
              : `product_portrait_card`
          ]
        : void 0,
    v = _ ? s.showcase_metadata?.background : null,
    y = a === `card` ? s.merchant_badges?.[0] : void 0,
    b = _?.placement,
    x =
      a === `collage` || Math.abs(m.width / m.height - 1) < 0.4
        ? `cover`
        : `contain`,
    S = _ && a !== `hero` ? _.fit : x,
    C = Math.min(
      _?.zoom != null && _.zoom > 0 ? _.zoom : 1,
      a === `hero` ? 1 : 1 / 0,
    ),
    w = `${Math.min(1, Math.max(0, _?.position?.x ?? 0.5)) * 100}% ${Math.min(1, Math.max(0, _?.position?.y ?? 0.5)) * 100}%`,
    T;
  if (
    b?.left_percent != null &&
    b.top_percent != null &&
    b.width_percent != null &&
    b.height_percent != null
  ) {
    let e = `${b.left_percent}%`,
      n = `${b.top_percent}%`,
      r = `${b.width_percent}%`,
      i = `${b.height_percent}%`,
      a;
    (t[1] !== e || t[2] !== n || t[3] !== r || t[4] !== i
      ? ((a = {
          inset: `auto`,
          left: e,
          top: n,
          width: r,
          height: i,
          maxWidth: `none`,
          maxHeight: `none`,
        }),
        (t[1] = e),
        (t[2] = n),
        (t[3] = r),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
      (T = a));
  } else if (_) {
    let e = S === `cover` ? `cover` : `contain`,
      n = C === 1 ? void 0 : `scale(${C})`,
      r;
    (t[6] !== w || t[7] !== e || t[8] !== n
      ? ((r = {
          objectFit: e,
          objectPosition: w,
          transform: n,
          transformOrigin: w,
        }),
        (t[6] = w),
        (t[7] = e),
        (t[8] = n),
        (t[9] = r))
      : (r = t[9]),
      (T = r));
  }
  let E = a !== `collage` && `rounded-xl`,
    D;
  t[10] !== n || t[11] !== E
    ? ((D = o(`relative overflow-clip bg-[#F3F3F3] dark:bg-[#F3F3F3]`, E, n)),
      (t[10] = n),
      (t[11] = E),
      (t[12] = D))
    : (D = t[12]);
  let O;
  t[13] === v
    ? (O = t[14])
    : ((O = v?.primary
        ? {
            backgroundColor: v.primary,
            backgroundImage:
              v.type === `gradient` && v.secondary
                ? `linear-gradient(180deg, ${v.primary} 0%, ${v.secondary} 100%)`
                : void 0,
          }
        : void 0),
      (t[13] = v),
      (t[14] = O));
  let k;
  t[15] !== l ||
  t[16] !== d ||
  t[17] !== r ||
  t[18] !== x ||
  t[19] !== m ||
  t[20] !== i ||
  t[21] !== a ||
  t[22] !== s ||
  t[23] !== u ||
  t[24] !== c ||
  t[25] !== _ ||
  t[26] !== g ||
  t[27] !== T
    ? ((k =
        !c &&
        (d != null && g
          ? (0, Y.jsx)(
              he,
              {
                className: o(
                  `absolute inset-0 m-0 block h-full w-full select-none`,
                  a === `card` &&
                    `transition-transform duration-200 ease-out group-hover/product-card:scale-[1.02] motion-reduce:transition-none`,
                  _?.image_blend_mode !== `normal` && `mix-blend-darken`,
                  _ == null &&
                    (x === `cover` ? `object-cover` : `object-contain`),
                  _ == null &&
                    (a === `collage` || m.height > m.width
                      ? `object-top`
                      : `object-center`),
                ),
                alt: s.title,
                product: s,
                reference: u,
                imageAnalytics: l,
                hasFallbackImage:
                  a !== `hero` && a !== `block` && d + 1 < r.length,
                loadTimeoutMs:
                  a === `card` &&
                  (l.surface === `carousel` || l.surface === `inline_carousel`)
                    ? 8e3
                    : void 0,
                draggable: !1,
                onError: () => {
                  (f(a === `hero` || a === `block` ? null : d + 1),
                    h({ width: 0, height: 0 }));
                },
                onLoad: (e) => {
                  (h({
                    width: e.currentTarget.naturalWidth,
                    height: e.currentTarget.naturalHeight,
                  }),
                    i?.(e.currentTarget));
                },
                src: g,
                style: T,
              },
              g,
            )
          : (0, Y.jsx)(_e, { alt: s.title, compact: a === `block` }))),
      (t[15] = l),
      (t[16] = d),
      (t[17] = r),
      (t[18] = x),
      (t[19] = m),
      (t[20] = i),
      (t[21] = a),
      (t[22] = s),
      (t[23] = u),
      (t[24] = c),
      (t[25] = _),
      (t[26] = g),
      (t[27] = T),
      (t[28] = k))
    : (k = t[28]);
  let A;
  t[29] === y
    ? (A = t[30])
    : ((A =
        y == null
          ? null
          : (0, Y.jsx)(`div`, {
              className: `pointer-events-none absolute start-2 end-12 top-2 group-has-[[data-vto-product-action]]/product-card:top-auto group-has-[[data-vto-product-action]]/product-card:bottom-2`,
              children: (0, Y.jsx)(L, {
                className: `max-w-full`,
                variant: y.variant === `performance` ? `warning` : `neutral`,
                children: (0, Y.jsx)(`span`, {
                  className: `truncate`,
                  children: y.text,
                }),
              }),
            })),
      (t[29] = y),
      (t[30] = A));
  let j;
  return (
    t[31] !== D || t[32] !== O || t[33] !== k || t[34] !== A
      ? ((j = (0, Y.jsxs)(`div`, { className: D, style: O, children: [k, A] })),
        (t[31] = D),
        (t[32] = O),
        (t[33] = k),
        (t[34] = A),
        (t[35] = j))
      : (j = t[35]),
    j
  );
}
function De(e, t) {
  if (e?.type === `products` || e?.type === `product_group`)
    return {
      citationType: e.type,
      surface: e.inline_carousel === !0 ? `inline_carousel` : `carousel`,
    };
  let n = `inline`;
  return (
    t === `hero`
      ? (n = `hero`)
      : e?.render_as === `table`
        ? (n = `table`)
        : t === `block` && (n = `block`),
    {
      citationType: e?.type === `product_entity` ? `product_entity` : `product`,
      surface: n,
      isShoppingResearch: n === `block` && void 0,
    }
  );
}
var Oe, ke, Y;
function Ae() {
  return (Ae = e(() => {
    ((Oe = E()),
      h(),
      S(),
      (ke = y()),
      F(),
      s(),
      q(),
      H(),
      de(),
      J(),
      pe(),
      we(),
      (Y = x()));
  }))();
}
function je(e) {
  let n = (0, Fe.c)(138),
    {
      className: r,
      presentation: a,
      product: s,
      productIndex: c,
      reference: l,
    } = e,
    u = a === void 0 ? `card` : a,
    d = T(i),
    [f, p] = (0, Z.useState)(!0),
    [m, h] = (0, Z.useState)(),
    g = te(),
    _;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = new Set()), (n[0] = _))
    : (_ = n[0]);
  let v = (0, Z.useRef)(_),
    y;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = new Set()), (n[1] = y))
    : (y = n[1]);
  let b = (0, Z.useRef)(y),
    x = (0, Z.useRef)(null),
    S = (0, Z.useContext)(M),
    C;
  n[2] !== g?.contentReferences || n[3] !== l
    ? ((C = l == null ? -1 : (g?.contentReferences.indexOf(l) ?? -1)),
      (n[2] = g?.contentReferences),
      (n[3] = l),
      (n[4] = C))
    : (C = n[4]);
  let w = C,
    E = u === `hero` && f,
    D = u === `block`,
    O;
  n[5] === s ? (O = n[6]) : ((O = xe(s)), (n[5] = s), (n[6] = O));
  let k = O,
    A;
  n[7] === s ? (A = n[8]) : ((A = Ne(s)), (n[7] = s), (n[8] = A));
  let j = A,
    N;
  n[9] !== k || n[10] !== s.description || n[11] !== s.featured_tag
    ? ((N = k ? X(s.description) : (X(s.featured_tag) ?? X(s.description))),
      (n[9] = k),
      (n[10] = s.description),
      (n[11] = s.featured_tag),
      (n[12] = N))
    : (N = n[12]);
  let P = N,
    F;
  n[13] === s.price
    ? (F = n[14])
    : ((F = X(s.price)), (n[13] = s.price), (n[14] = F));
  let I = F,
    R;
  n[15] === s ? (R = n[16]) : ((R = Se(s)), (n[15] = s), (n[16] = R));
  let z = R,
    B = z === `Canopy` ? null : z,
    ee;
  n[17] === s ? (ee = n[18]) : ((ee = Pe(s)), (n[17] = s), (n[18] = ee));
  let V = ee,
    H,
    U,
    ne;
  if (
    n[19] !== g ||
    n[20] !== S ||
    n[21] !== D ||
    n[22] !== E ||
    n[23] !== z ||
    n[24] !== B ||
    n[25] !== u ||
    n[26] !== I ||
    n[27] !== s ||
    n[28] !== P ||
    n[29] !== c ||
    n[30] !== j ||
    n[31] !== l ||
    n[32] !== w ||
    n[33] !== V ||
    n[34] !== d
  ) {
    U = o(
      `flex w-full min-w-0 shrink-0`,
      D ? `flex-row gap-4 py-2 @md/product-reference:gap-5` : `flex-col`,
      D && (s.description?.trim() ? `items-start` : `items-center`),
      E &&
        `gap-3 @md/product-reference:flex-row @md/product-reference:items-center @md/product-reference:gap-6`,
      !E && !D && `gap-2 pb-2`,
    );
    let e = null;
    if (E) {
      let t;
      (n[38] !== B || n[39] !== I
        ? ((t =
            I != null || B != null
              ? (0, Q.jsxs)(`div`, {
                  className: `flex min-w-0 flex-wrap gap-1 text-base text-default`,
                  children: [
                    I == null
                      ? null
                      : (0, Q.jsx)(`span`, {
                          className: `shrink-0`,
                          children: I,
                        }),
                    I != null && B != null
                      ? (0, Q.jsx)(`span`, { "aria-hidden": !0, children: ze })
                      : null,
                    B == null
                      ? null
                      : (0, Q.jsx)(`span`, {
                          className: `break-words`,
                          children: B,
                        }),
                  ],
                })
              : null),
          (n[38] = B),
          (n[39] = I),
          (n[40] = t))
        : (t = n[40]),
        (e = t));
    } else if (P != null) {
      let r;
      n[41] !== g ||
      n[42] !== S ||
      n[43] !== s.analytics_meta ||
      n[44] !== s.description ||
      n[45] !== s.id ||
      n[46] !== s.merchants ||
      n[47] !== s.price ||
      n[48] !== s.product_event_uuid ||
      n[49] !== s.title ||
      n[50] !== s.url ||
      n[51] !== P ||
      n[52] !== c ||
      n[53] !== l ||
      n[54] !== w ||
      n[55] !== d
        ? ((r = (e) => {
            let n = g?.contentReferenceMessageIds?.[w] ?? g?.messageId;
            if (
              e == null ||
              g == null ||
              g.trackShownImpressions === !1 ||
              n == null ||
              n.startsWith(`WEB:`) ||
              (l?.type !== `products` && l?.type !== `product_group`) ||
              X(s.description) !== P
            )
              return;
            let r = JSON.stringify([n, l.start_idx, s.id, P]);
            b.current.has(r) ||
              (b.current.add(r),
              le(
                d,
                {
                  ...g,
                  messageId: n,
                  shouldBlockExternalEgress:
                    g.shouldBlockExternalEgress || S === `restricted`,
                },
                `chatgpt_shopping_content_reference_shown`,
                `product_carousel_description`,
                {
                  content_reference_start_index: l.start_idx,
                  ...t(s.analytics_meta),
                  ...(c == null ? {} : { product_index: c }),
                  product_id: s.id,
                  product_event_uuid: s.product_event_uuid,
                  product_url: s.url,
                  render_as: `carousel`,
                  price: s.price,
                  product_name: s.title,
                  merchant_name: s.merchants,
                  description_surface: `product_card`,
                  description_length: P.length,
                },
              ));
          }),
          (n[41] = g),
          (n[42] = S),
          (n[43] = s.analytics_meta),
          (n[44] = s.description),
          (n[45] = s.id),
          (n[46] = s.merchants),
          (n[47] = s.price),
          (n[48] = s.product_event_uuid),
          (n[49] = s.title),
          (n[50] = s.url),
          (n[51] = P),
          (n[52] = c),
          (n[53] = l),
          (n[54] = w),
          (n[55] = d),
          (n[56] = r))
        : (r = n[56]);
      let i;
      n[57] === I
        ? (i = n[58])
        : ((i =
            I == null
              ? null
              : (0, Q.jsxs)(Q.Fragment, {
                  children: [
                    (0, Q.jsx)(`span`, { className: `shrink-0`, children: I }),
                    (0, Q.jsx)(`span`, {
                      className: `mx-1`,
                      "aria-hidden": !0,
                      children: ze,
                    }),
                  ],
                })),
          (n[57] = I),
          (n[58] = i));
      let a;
      (n[59] !== P || n[60] !== r || n[61] !== i
        ? ((a = (0, Q.jsxs)(`div`, {
            ref: r,
            className: `line-clamp-2 text-sm text-secondary`,
            children: [i, P],
          })),
          (n[59] = P),
          (n[60] = r),
          (n[61] = i),
          (n[62] = a))
        : (a = n[62]),
        (e = a));
    } else if (I != null || B != null) {
      let t;
      n[63] === I
        ? (t = n[64])
        : ((t =
            I == null
              ? null
              : (0, Q.jsx)(`span`, { className: `shrink-0`, children: I })),
          (n[63] = I),
          (n[64] = t));
      let r;
      n[65] !== B || n[66] !== I
        ? ((r =
            I != null && B != null
              ? (0, Q.jsx)(`span`, { "aria-hidden": !0, children: ze })
              : null),
          (n[65] = B),
          (n[66] = I),
          (n[67] = r))
        : (r = n[67]);
      let i;
      n[68] === B
        ? (i = n[69])
        : ((i =
            B == null
              ? null
              : (0, Q.jsx)(`span`, { className: `truncate`, children: B })),
          (n[68] = B),
          (n[69] = i));
      let a;
      (n[70] !== t || n[71] !== r || n[72] !== i
        ? ((a = (0, Q.jsxs)(`div`, {
            className: `flex min-w-0 gap-1 text-sm text-secondary`,
            children: [t, r, i],
          })),
          (n[70] = t),
          (n[71] = r),
          (n[72] = i),
          (n[73] = a))
        : (a = n[73]),
        (e = a));
    }
    let r;
    n[74] !== D || n[75] !== E
      ? ((r =
          o(
            E &&
              `aspect-[1.45] w-full @md/product-reference:aspect-square @md/product-reference:size-45 @md/product-reference:shrink-0`,
            D &&
              `size-22.5 shrink-0 border border-default @md/product-reference:size-28.5`,
          ) || void 0),
        (n[74] = D),
        (n[75] = E),
        (n[76] = r))
      : (r = n[76]);
    let i;
    n[77] === u
      ? (i = n[78])
      : ((i = (e) => {
          (h(e.currentSrc || e.src),
            u === `hero` && p(e.naturalWidth * e.naturalHeight >= 65536));
        }),
        (n[77] = u),
        (n[78] = i));
    let a = E || D ? u : `card`,
      f;
    n[79] !== s || n[80] !== l || n[81] !== r || n[82] !== i || n[83] !== a
      ? ((f = (0, Q.jsx)(Te, {
          className: r,
          onLoad: i,
          presentation: a,
          product: s,
          reference: l,
        })),
        (n[79] = s),
        (n[80] = l),
        (n[81] = r),
        (n[82] = i),
        (n[83] = a),
        (n[84] = f))
      : (f = n[84]);
    let m;
    n[85] !== D ||
    n[86] !== E ||
    n[87] !== z ||
    n[88] !== s ||
    n[89] !== e ||
    n[90] !== j ||
    n[91] !== V
      ? ((m = D
          ? (0, Q.jsx)(Me, { product: s, isLink: j != null })
          : (0, Q.jsxs)(`div`, {
              className: o(`flex min-w-0 flex-col gap-1`, !E && `px-1`),
              children: [
                E
                  ? (0, Q.jsx)(`h3`, {
                      className: `m-0 line-clamp-2 text-lg leading-tight font-semibold text-default`,
                      children: s.title,
                    })
                  : (0, Q.jsx)(`div`, {
                      className: `line-clamp-2 text-sm font-medium text-default`,
                      children: s.title,
                    }),
                z === `Canopy`
                  ? (0, Q.jsx)(L, {
                      className: `w-fit`,
                      variant: `neutral`,
                      children: z,
                    })
                  : null,
                e,
                V == null
                  ? null
                  : (0, Q.jsx)(`div`, {
                      className: E
                        ? `text-base text-default`
                        : `text-sm text-secondary`,
                      children: V,
                    }),
              ],
            })),
        (n[85] = D),
        (n[86] = E),
        (n[87] = z),
        (n[88] = s),
        (n[89] = e),
        (n[90] = j),
        (n[91] = V),
        (n[92] = m))
      : (m = n[92]);
    let _;
    (n[93] !== f || n[94] !== m
      ? ((_ = (0, Q.jsxs)(Q.Fragment, { children: [f, m] })),
        (n[93] = f),
        (n[94] = m),
        (n[95] = _))
      : (_ = n[95]),
      (H = _),
      (ne = o(
        `group cursor-interaction rounded-xl text-start no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring`,
        U,
      )),
      (n[19] = g),
      (n[20] = S),
      (n[21] = D),
      (n[22] = E),
      (n[23] = z),
      (n[24] = B),
      (n[25] = u),
      (n[26] = I),
      (n[27] = s),
      (n[28] = P),
      (n[29] = c),
      (n[30] = j),
      (n[31] = l),
      (n[32] = w),
      (n[33] = V),
      (n[34] = d),
      (n[35] = H),
      (n[36] = U),
      (n[37] = ne));
  } else ((H = n[35]), (U = n[36]), (ne = n[37]));
  let W = ne,
    ie;
  n[96] !== H ||
  n[97] !== g ||
  n[98] !== S ||
  n[99] !== W ||
  n[100] !== U ||
  n[101] !== s ||
  n[102] !== c ||
  n[103] !== j ||
  n[104] !== l ||
  n[105] !== w ||
  n[106] !== d
    ? ((ie =
        j == null
          ? (0, Q.jsx)(`div`, {
              className: U,
              "data-testid": `chatgpt-product-card`,
              children: H,
            })
          : (0, Q.jsx)(re, {
              className: W,
              "data-testid": `chatgpt-product-card`,
              href: j,
              initiator: `markdown_link_click`,
              onClick: (e) => {
                if (g == null) return;
                let t = g.contentReferenceMessageIds?.[w] ?? g.messageId,
                  n = {
                    ...g,
                    messageId: t,
                    productReference: l,
                    shouldBlockExternalEgress:
                      g.shouldBlockExternalEgress || S === `restricted`,
                  },
                  r = JSON.stringify([t, l?.start_idx, s.id]);
                (se(
                  d,
                  s,
                  n,
                  c,
                  l?.type !== `product` ||
                    l.render_as === `block` ||
                    x.current !== r,
                  { target: e.target, url: j },
                ),
                  (x.current = r));
              },
              children: H,
            })),
      (n[96] = H),
      (n[97] = g),
      (n[98] = S),
      (n[99] = W),
      (n[100] = U),
      (n[101] = s),
      (n[102] = c),
      (n[103] = j),
      (n[104] = l),
      (n[105] = w),
      (n[106] = d),
      (n[107] = ie))
    : (ie = n[107]);
  let ae = ie,
    G;
  n[108] !== g ||
  n[109] !== S ||
  n[110] !== s ||
  n[111] !== c ||
  n[112] !== l ||
  n[113] !== d
    ? ((G = (e) =>
        ce(
          d,
          e,
          g == null
            ? null
            : {
                ...g,
                shouldBlockExternalEgress:
                  g.shouldBlockExternalEgress || S === `restricted`,
              },
          l,
          s,
          c,
          v.current,
        )),
      (n[108] = g),
      (n[109] = S),
      (n[110] = s),
      (n[111] = c),
      (n[112] = l),
      (n[113] = d),
      (n[114] = G))
    : (G = n[114]);
  let oe = r ?? (E || D ? `w-full` : `w-[10.5rem]`),
    K;
  n[115] === oe
    ? (K = n[116])
    : ((K = o(`group/product-card relative min-w-0 shrink-0 snap-start`, oe)),
      (n[115] = oe),
      (n[116] = K));
  let q;
  n[117] !== H ||
  n[118] !== ae ||
  n[119] !== W ||
  n[120] !== s ||
  n[121] !== c ||
  n[122] !== l
    ? ((q = (0, Q.jsx)(ge, {
        className: W,
        "data-testid": `chatgpt-product-card`,
        fallback: ae,
        product: s,
        productIndex: c,
        reference: l,
        children: H,
      })),
      (n[117] = H),
      (n[118] = ae),
      (n[119] = W),
      (n[120] = s),
      (n[121] = c),
      (n[122] = l),
      (n[123] = q))
    : (q = n[123]);
  let J;
  n[124] !== g ||
  n[125] !== m ||
  n[126] !== S ||
  n[127] !== D ||
  n[128] !== E ||
  n[129] !== s ||
  n[130] !== l ||
  n[131] !== w
    ? ((J =
        !D || Ce(s).length > 0
          ? (0, Q.jsxs)(`div`, {
              className: o(
                `pointer-events-none absolute start-0`,
                D
                  ? [
                      `size-22.5 @md/product-reference:size-28.5`,
                      s.description?.trim()
                        ? `top-2`
                        : `top-1/2 -translate-y-1/2`,
                    ]
                  : [`top-0 w-full`, E && `@md/product-reference:w-45`],
              ),
              children: [
                g != null && m != null
                  ? (0, Q.jsx)(`div`, {
                      className: `pointer-events-auto`,
                      children: (0, Q.jsx)(Ie, {
                        product: s,
                        context: {
                          ...g,
                          messageId:
                            g.contentReferenceMessageIds?.[w] ?? g.messageId,
                          productReference: l,
                          shouldBlockExternalEgress:
                            g.shouldBlockExternalEgress || S === `restricted`,
                        },
                        imageUrl: m,
                        compact: D,
                        surface: `product_card`,
                      }),
                    })
                  : null,
                (0, Q.jsx)(be, {
                  className: `absolute end-2 top-2 z-10`,
                  product: s,
                  reference: l,
                  surface: `product_card`,
                }),
              ],
            })
          : null),
      (n[124] = g),
      (n[125] = m),
      (n[126] = S),
      (n[127] = D),
      (n[128] = E),
      (n[129] = s),
      (n[130] = l),
      (n[131] = w),
      (n[132] = J))
    : (J = n[132]);
  let ue;
  return (
    n[133] !== G || n[134] !== K || n[135] !== q || n[136] !== J
      ? ((ue = (0, Q.jsxs)(`div`, { ref: G, className: K, children: [q, J] })),
        (n[133] = G),
        (n[134] = K),
        (n[135] = q),
        (n[136] = J),
        (n[137] = ue))
      : (ue = n[137]),
    ue
  );
}
function Me(e) {
  let t = (0, Fe.c)(30),
    { product: n, isLink: r } = e,
    i;
  t[0] === n.description
    ? (i = t[1])
    : ((i = X(n.description)), (t[0] = n.description), (t[1] = i));
  let a = i,
    s;
  t[2] === n.price
    ? (s = t[3])
    : ((s = X(n.price)), (t[2] = n.price), (t[3] = s));
  let c = s,
    u;
  t[4] === n ? (u = t[5]) : ((u = Se(n)), (t[4] = n), (t[5] = u));
  let d = u,
    f = d === `Canopy` ? null : d,
    p = a != null && c != null ? `yes` : `no`,
    m = c ?? ``,
    h =
      n.rating != null && n.num_reviews != null && n.num_reviews > 20
        ? `yes`
        : `no`,
    g;
  t[6] === n.rating
    ? (g = t[7])
    : ((g = n.rating == null ? `` : Le.format(n.rating)),
      (t[6] = n.rating),
      (t[7] = g));
  let _;
  t[8] === r
    ? (_ = t[9])
    : ((_ = (e) =>
        (0, Q.jsx)(`span`, {
          className: o(
            `font-semibold`,
            r && `underline decoration-dotted underline-offset-4`,
          ),
          children: e,
        })),
      (t[8] = r),
      (t[9] = _));
  let v;
  t[10] !== n.title ||
  t[11] !== p ||
  t[12] !== m ||
  t[13] !== h ||
  t[14] !== g ||
  t[15] !== _
    ? ((v = (0, Q.jsx)(`div`, {
        className: `text-base text-default`,
        children: (0, Q.jsx)(l, {
          id: `chatgpt.product.block.title`,
          defaultMessage: `<title>{productName}</title>{showPrice, select, yes { · {price}} other {}}{showRating, select, yes { · {rating}} other {}}`,
          description: `Title line of a compact shopping recommendation in a ChatGPT answer. productName is the product's name, styled by the title tag. showPrice is yes when the product has both a description and a price; price is the merchant-formatted price including currency. showRating is yes when a rating and more than 20 reviews are available; rating is a formatted numeric score. Optional values are omitted when their selectors are not yes. Keep this a compact metadata line, preserving the title tag and separators between present values; the line may wrap.`,
          values: {
            productName: n.title,
            showPrice: p,
            price: m,
            showRating: h,
            rating: g,
            title: _,
          },
        }),
      })),
      (t[10] = n.title),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g),
      (t[15] = _),
      (t[16] = v))
    : (v = t[16]);
  let y;
  t[17] !== a || t[18] !== f || t[19] !== c
    ? ((y =
        a == null && (c != null || f != null)
          ? (0, Q.jsx)(`div`, {
              className: `text-sm text-secondary`,
              children: (0, Q.jsx)(l, {
                id: `chatgpt.product.block.metadata`,
                defaultMessage: `{price}{showSeparator, select, yes { · } other {}}{merchant}`,
                description: `Secondary metadata line beneath a compact shopping recommendation in a ChatGPT answer, shown when the product has no description. price is the seller-provided price already formatted with currency; merchant is the seller's display name. Either value may be empty, but not both. showSeparator is yes only when both values are present; omit the separator otherwise. The line can wrap. Reorder the values and adjust the separator and spacing as appropriate for the locale, preserving the supplied price and merchant values.`,
                values: {
                  price: c ?? ``,
                  merchant: f ?? ``,
                  showSeparator: c != null && f != null ? `yes` : `no`,
                },
              }),
            })
          : null),
      (t[17] = a),
      (t[18] = f),
      (t[19] = c),
      (t[20] = y))
    : (y = t[20]);
  let b;
  t[21] === d
    ? (b = t[22])
    : ((b =
        d === `Canopy`
          ? (0, Q.jsx)(L, {
              className: `w-fit`,
              variant: `neutral`,
              children: d,
            })
          : null),
      (t[21] = d),
      (t[22] = b));
  let x;
  t[23] === a
    ? (x = t[24])
    : ((x =
        a == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `text-base text-default`,
              children: a,
            })),
      (t[23] = a),
      (t[24] = x));
  let S;
  return (
    t[25] !== y || t[26] !== b || t[27] !== x || t[28] !== v
      ? ((S = (0, Q.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col gap-1 break-words whitespace-normal`,
          children: [v, y, b, x],
        })),
        (t[25] = y),
        (t[26] = b),
        (t[27] = x),
        (t[28] = v),
        (t[29] = S))
      : (S = t[29]),
    S
  );
}
function Ne(e) {
  let t = e.offers?.find((e) => e.available === !0 && X(e.url) != null),
    n = e.offers?.find((e) => X(e.url) != null),
    r = X(t?.url) ?? X(n?.url) ?? X(e.url);
  return r == null ? null : (N(r) ?? null);
}
function Pe(e) {
  if (e.rating == null) return null;
  let t = Le.format(e.rating);
  return e.num_reviews == null || e.num_reviews < 100
    ? t
    : `${t} (${Re.format(e.num_reviews)})`;
}
function X(e) {
  let t = e?.trim();
  return t == null || t.length === 0 ? null : t;
}
var Fe, Z, Q, Ie, Le, Re, ze;
function Be() {
  return (Be = e(() => {
    ((Fe = E()),
      B(),
      h(),
      S(),
      (Z = y()),
      u(),
      F(),
      k(),
      I(),
      P(),
      s(),
      ne(),
      K(),
      ue(),
      H(),
      Ae(),
      we(),
      ye(),
      oe(),
      (Q = x()),
      (Ie = m(z)),
      (Le = new Intl.NumberFormat(void 0, {
        maximumFractionDigits: 1,
        minimumFractionDigits: 1,
      })),
      (Re = new Intl.NumberFormat(void 0, {
        compactDisplay: `short`,
        maximumFractionDigits: 1,
        notation: `compact`,
      })),
      (ze = `·`));
  }))();
}
function Ve(e) {
  let t = (0, He.c)(11),
    { products: n, reference: i } = e,
    a = T(r),
    o = te(),
    s = g(`2128165686`);
  if (
    !(
      s.get(`browse_enabled`, !1) &&
      s.get(`product_carousel_see_more_enabled`, !1)
    ) ||
    o == null ||
    o.shouldBlockExternalEgress ||
    n.length < 3 ||
    (i.type !== `product_group` && i.can_browse !== !0)
  )
    return null;
  let c;
  t[0] !== o || t[1] !== i || t[2] !== a
    ? ((c = () => void ve(a, o, i)),
      (t[0] = o),
      (t[1] = i),
      (t[2] = a),
      (t[3] = c))
    : (c = t[3]);
  let u;
  t[4] !== n || t[5] !== i
    ? ((u = (0, Ue.jsx)(`span`, {
        className: `grid aspect-[13/16] w-full grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-xl`,
        "aria-hidden": !0,
        children: Array.from({ length: 4 }, (e, t) =>
          (0, Ue.jsx)(
            Te,
            {
              className: `h-full w-full`,
              product: n[t % n.length],
              presentation: `collage`,
              reference: i,
            },
            t,
          ),
        ),
      })),
      (t[4] = n),
      (t[5] = i),
      (t[6] = u))
    : (u = t[6]);
  let d;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Ue.jsxs)(`span`, {
        className: `flex items-center gap-1 px-1 text-sm font-semibold text-default select-none`,
        children: [
          (0, Ue.jsx)(l, {
            id: `shopping.browseMore`,
            defaultMessage: `Browse more`,
            description: `Button at the end of a product carousel that opens more shopping results`,
          }),
          (0, Ue.jsx)(b, {}),
        ],
      })),
      (t[7] = d))
    : (d = t[7]);
  let f;
  return (
    t[8] !== c || t[9] !== u
      ? ((f = (0, Ue.jsxs)(`button`, {
          className: `group flex min-w-0 shrink-0 basis-[calc((100%-1rem)/2)] cursor-interaction snap-start flex-col gap-2 rounded-xl pb-2 text-start no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring @xl/product-carousel:basis-[calc((100%-2rem)/3)]`,
          type: `button`,
          onClick: c,
          children: [u, d],
        })),
        (t[8] = c),
        (t[9] = u),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
var He, Ue;
function We() {
  return (We = e(() => {
    ((He = E()), S(), u(), O(), d(), a(), H(), Ae(), fe(), (Ue = x()));
  }))();
}
function Ge(e) {
  let t = (0, Je.c)(40),
    { reference: r } = e,
    i;
  t[0] === r ? (i = t[1]) : ((i = ee(r)), (t[0] = r), (t[1] = i));
  let a = i,
    o = p(),
    s = n(),
    u = (0, Ye.useRef)(null),
    d = (0, Ye.useRef)(null),
    f = (0, Ye.useRef)(null),
    [m, h] = (0, Ye.useState)(`ltr`),
    [g, v] = (0, Ye.useState)(!1),
    [y, x] = (0, Ye.useState)(!1),
    S;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = () => {
        (f.current?.stop(),
          (f.current = null),
          u.current?.style.removeProperty(`scroll-snap-type`));
      }),
      (t[2] = S))
    : (S = t[2]);
  let T = S,
    E;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (e) => {
        let t = qe(e);
        h(t);
        let { maximum: n, minimum: r } = ae(e, t);
        t === `rtl`
          ? (v(e.scrollLeft < n - 1), x(e.scrollLeft > r + 1))
          : (v(e.scrollLeft > r + 1), x(e.scrollLeft < n - 1));
      }),
      (t[3] = E))
    : (E = t[3]);
  let D = C(E),
    O;
  t[4] !== a.length || t[5] !== D
    ? ((O = (e) => {
        if (
          (d.current?.disconnect(),
          T(),
          (u.current = e),
          e == null || a.length === 0 || (D(e), typeof ResizeObserver > `u`))
        )
          return;
        let t = new ResizeObserver(() => D(e));
        (t.observe(e),
          e.firstElementChild != null && t.observe(e.firstElementChild),
          e.lastElementChild != null && t.observe(e.lastElementChild),
          (d.current = t));
      }),
      (t[4] = a.length),
      (t[5] = D),
      (t[6] = O))
    : (O = t[6]);
  let k = O,
    A;
  t[7] !== s || t[8] !== D
    ? ((A = (e) => {
        let t = u.current;
        if (t == null) return;
        T();
        let n = qe(t),
          r = W(t, e, n);
        if (s) {
          (t.scrollTo({ left: r }), D(t));
          return;
        }
        ((t.style.scrollSnapType = `none`),
          (f.current = w(t.scrollLeft, r, {
            duration: 0.2,
            ease: [0.165, 0.84, 0.44, 1],
            onUpdate: (e) => t.scrollTo({ left: e }),
            onComplete: () => {
              (t.style.removeProperty(`scroll-snap-type`),
                u.current === t && D(t));
            },
          })));
      }),
      (t[7] = s),
      (t[8] = D),
      (t[9] = A))
    : (A = t[9]);
  let j = A;
  if (a.length === 0) return null;
  let M;
  t[10] === a
    ? (M = t[11])
    : ((M = (e) => {
        if (e != null)
          return V(e, { text: a.flatMap(Ke).join(` `), highlight: `block` });
      }),
      (t[10] = a),
      (t[11] = M));
  let N;
  t[12] === a
    ? (N = t[13])
    : ((N = a.every(xe)
        ? (0, $.jsx)(`h3`, {
            className: `mb-3 text-lg font-semibold text-default`,
            children: (0, $.jsx)(l, {
              id: `chatgpt.shopping.provider.carousel_heading`,
              defaultMessage: `Top picks from {merchantName}`,
              description: `Short heading displayed immediately above a shopping product carousel when every displayed product comes from the same special provider. It tells the end user that the recommendations are sourced from that provider. Placeholder {merchantName} is the provider's localized display name, such as Canopy; it is always non-empty and should remain concise because this is a single-line carousel heading.`,
              values: { merchantName: Se(a[0]) },
            }),
          })
        : null),
      (t[12] = a),
      (t[13] = N));
  let P;
  t[14] === D
    ? (P = t[15])
    : ((P = (e) => D(e.currentTarget)), (t[14] = D), (t[15] = P));
  let F;
  if (t[16] !== a || t[17] !== r) {
    let e;
    (t[19] === r
      ? (e = t[20])
      : ((e = (e, t) =>
          (0, $.jsx)(
            je,
            {
              className: `h-full basis-[calc((100%-1rem)/2)] @xl/product-carousel:basis-[calc((100%-2rem)/3)]`,
              product: e,
              productIndex: t,
              reference: r,
            },
            e.id ?? `${e.title}-${String(t)}`,
          )),
        (t[19] = r),
        (t[20] = e)),
      (F = a.map(e)),
      (t[16] = a),
      (t[17] = r),
      (t[18] = F));
  } else F = t[18];
  let I;
  t[21] !== a || t[22] !== r
    ? ((I = (0, $.jsx)($.Fragment, {
        children: (0, $.jsx)(Ve, { products: a, reference: r }),
      })),
      (t[21] = a),
      (t[22] = r),
      (t[23] = I))
    : (I = t[23]);
  let L;
  t[24] !== k || t[25] !== I || t[26] !== P || t[27] !== F
    ? ((L = (0, $.jsxs)(`div`, {
        ref: k,
        className: `hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto py-2`,
        "data-testid": `chatgpt-product-carousel-track`,
        onScroll: P,
        children: [F, I],
      })),
      (t[24] = k),
      (t[25] = I),
      (t[26] = P),
      (t[27] = F),
      (t[28] = L))
    : (L = t[28]);
  let R;
  t[29] !== g || t[30] !== y || t[31] !== m || t[32] !== o || t[33] !== j
    ? ((R =
        g || y
          ? (0, $.jsxs)(`div`, {
              className: `pointer-events-none absolute inset-0 hidden items-center md:flex`,
              children: [
                (0, $.jsx)(`div`, {
                  className: `flex w-8 items-center justify-start`,
                  children: g
                    ? (0, $.jsx)(c, {
                        "aria-label": o.formatMessage({
                          id: `chatgpt.contentReferences.productCarousel.previous`,
                          defaultMessage: `Show previous products`,
                          description: `Accessible label for scrolling a product carousel backward`,
                        }),
                        className: `pointer-events-auto -translate-x-1/2 -translate-y-[135%] shadow-sm`,
                        color: `outlineSurface`,
                        onClick: () => j(-1),
                        radius: `full`,
                        size: `toolbar`,
                        uniform: !0,
                        children:
                          m === `rtl` ? (0, $.jsx)(b, {}) : (0, $.jsx)(_, {}),
                      })
                    : null,
                }),
                (0, $.jsx)(`div`, {
                  className: `ms-auto flex w-8 items-center justify-end`,
                  children: y
                    ? (0, $.jsx)(c, {
                        "aria-label": o.formatMessage({
                          id: `chatgpt.contentReferences.productCarousel.next`,
                          defaultMessage: `Show more products`,
                          description: `Accessible label for scrolling a product carousel forward`,
                        }),
                        className: `pointer-events-auto translate-x-1/2 -translate-y-[135%] shadow-sm`,
                        color: `outlineSurface`,
                        onClick: () => j(1),
                        radius: `full`,
                        size: `toolbar`,
                        uniform: !0,
                        children:
                          m === `rtl` ? (0, $.jsx)(_, {}) : (0, $.jsx)(b, {}),
                      })
                    : null,
                }),
              ],
            })
          : null),
      (t[29] = g),
      (t[30] = y),
      (t[31] = m),
      (t[32] = o),
      (t[33] = j),
      (t[34] = R))
    : (R = t[34]);
  let z;
  return (
    t[35] !== L || t[36] !== R || t[37] !== M || t[38] !== N
      ? ((z = (0, $.jsxs)(`div`, {
          ref: M,
          className: `@container/product-carousel relative my-3`,
          "data-testid": `chatgpt-product-carousel`,
          children: [N, L, R],
        })),
        (t[35] = L),
        (t[36] = R),
        (t[37] = M),
        (t[38] = N),
        (t[39] = z))
      : (z = t[39]),
    z
  );
}
function Ke(e) {
  return [
    e.title,
    e.url,
    e.price,
    e.merchants,
    e.description,
    e.featured_tag,
    e.query,
    ...Object.entries(e.specs ?? {}).flat(),
  ];
}
function qe(e) {
  return getComputedStyle(e).direction === `rtl` ? `rtl` : `ltr`;
}
var Je, Ye, $;
function Xe() {
  return (Xe = e(() => {
    ((Je = E()),
      D(),
      j(),
      (Ye = y()),
      u(),
      U(),
      f(),
      ie(),
      O(),
      A(),
      v(),
      Be(),
      We(),
      ($ = x()));
  }))();
}
export { Te as a, Be as i, Xe as n, Ae as o, je as r, Ge as t };
//# sourceMappingURL=chatgpt-product-carousel-59bfc60e9fa5.js.map
