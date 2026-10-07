import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  D$ as n,
  GJt as r,
  HMt as i,
  KJt as a,
  ME as o,
  Nin as s,
  Oin as c,
  P$ as l,
  PE as u,
  Qpt as d,
  YMt as f,
  ZRt as p,
  cfn as m,
  d6 as h,
  eln as g,
  f7t as _,
  m7t as v,
  nMt as y,
  nzt as b,
  sfn as x,
  vtt as S,
} from "./app-shared-122c56612a72.js";
import {
  Akn as ee,
  Ckn as C,
  Ds as te,
  Es as ne,
  Is as w,
  JOn as T,
  Ls as E,
  Wxn as D,
  XOn as O,
  bkn as k,
  gkn as re,
  hkn as ie,
  ks as ae,
  mkn as A,
  mo as j,
  po as oe,
  rkn as se,
  skn as ce,
  vkn as le,
} from "./app-initial-69cd8dbddec5.js";
import { ns as ue, ts as de } from "./app-primary-1a9a7a89414a.js";
import { a as fe, r as M } from "./fallback-2805016279aa.js";
import {
  g as pe,
  n as N,
  o as P,
  t as F,
  v as I,
} from "./chatgpt-product-analytics-ab2a5be7c53f.js";
import {
  c as L,
  l as me,
  s as R,
  u as he,
} from "./product-image-placeholder-6e22af1b5621.js";
import {
  a as z,
  i as ge,
  n as B,
  o as _e,
  r as ve,
  t as V,
} from "./chatgpt-product-carousel-59bfc60e9fa5.js";
import {
  n as ye,
  r as be,
  t as xe,
} from "./chatgpt_shopping_interaction-cce25baa62be.js";
function Se(e) {
  let t = (0, H.c)(2),
    { reference: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, W.jsxs)(W.Fragment, {
          children: [
            (0, W.jsx)(W.Fragment, {
              children: (0, W.jsx)(Ce, { reference: n }),
            }),
            null,
          ],
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Ce(e) {
  let r = (0, H.c)(30),
    { reference: i } = e,
    a = v(n),
    c = j(),
    l = f(`2128165686`),
    u = (0, U.useContext)(w);
  if (
    !l.get(`browse_enabled`, !1) ||
    c == null ||
    c.shouldBlockExternalEgress ||
    u === `restricted` ||
    a.value.routeKind !== `chatgpt-thread` ||
    c == null
  ) {
    let e;
    return (
      r[0] === i
        ? (e = r[1])
        : ((e = (0, W.jsx)(V, { reference: i })), (r[0] = i), (r[1] = e)),
      e
    );
  }
  let d, p, m, g, _, x, S;
  if (r[2] !== c || r[3] !== i || r[4] !== a) {
    S = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = A(i);
      if (e.length === 0) {
        S = null;
        break bb0;
      }
      ((p = e.slice(-4)),
        (d = (n) => {
          let r = c.contentReferences.indexOf(i),
            o = c.contentReferenceMessageIds?.[r] ?? c.messageId;
          if (o && !o.startsWith(`WEB:`)) {
            let r = a.get(ee, c.conversationId) ?? void 0,
              s = {
                action:
                  n === `browse_all` ? `browse_all_clicked` : `header_clicked`,
                content_reference_start_index: i.start_idx,
                total_product_count: e.length,
              };
            (t(
              a,
              te,
              {
                eventType:
                  ne.CHATGPT_CONTENT_REFERENCE_EVENT_TYPE_SEARCH_REFERENCE_CLICKED,
                legacyStatsigEventName: a.get(b).isChatgptBrowserReplacement
                  ? `search_content_reference_clicked`
                  : void 0,
                conversationId: r,
                messageId: o,
                contentReferenceType: `explore_more`,
              },
              void 0,
              (e) =>
                I(
                  a,
                  { ...c, messageId: o },
                  `search_content_reference_clicked`,
                  `explore_more`,
                  s,
                  e,
                ),
            ),
              n === `browse_all` &&
                t(
                  a,
                  xe,
                  {
                    legacyStatsigEventName: a.get(b).isChatgptBrowserReplacement
                      ? `chatgpt_shopping_browse_all_clicked`
                      : void 0,
                    action:
                      ye.CHATGPT_SHOPPING_INTERACTION_ACTION_BROWSE_ALL_CLICKED,
                    conversationId: r,
                    messageId: o,
                    productCount: y(e.length),
                  },
                  void 0,
                  (e) =>
                    I(
                      a,
                      { ...c, messageId: o },
                      `chatgpt_shopping_browse_all_clicked`,
                      `explore_more`,
                      s,
                      e,
                    ),
                ));
          }
          he(a, c, i);
        }));
      let n;
      r[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, W.jsx)(s, {
            id: `chatgpt.contentReferences.exploreMore.title`,
            defaultMessage: `Explore more`,
            description: `Short heading above a strip of recommended shopping product previews in a ChatGPT answer. When shopping browse is available, clicking this heading opens all shopping results for the answer.`,
          })),
          (r[12] = n))
        : (n = r[12]);
      let l = n;
      _ = `my-3 flex flex-col gap-3`;
      let u;
      (r[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = (0, W.jsx)(h, {})), (r[13] = u))
        : (u = r[13]),
        (x = (0, W.jsx)(`h2`, {
          className: `text-base font-medium text-default`,
          children: (0, W.jsxs)(o, {
            color: `ghost`,
            size: `compact`,
            type: `button`,
            onClick: () => d(`header`),
            children: [l, u],
          }),
        })),
        (m = `grid grid-cols-5 gap-3`),
        (g = p.map((t, n) =>
          (0, W.jsx)(
            we,
            { product: t, productIndex: e.length - p.length + n, reference: i },
            t.id ?? `${t.title}-${n}`,
          ),
        )));
    }
    ((r[2] = c),
      (r[3] = i),
      (r[4] = a),
      (r[5] = d),
      (r[6] = p),
      (r[7] = m),
      (r[8] = g),
      (r[9] = _),
      (r[10] = x),
      (r[11] = S));
  } else
    ((d = r[5]),
      (p = r[6]),
      (m = r[7]),
      (g = r[8]),
      (_ = r[9]),
      (x = r[10]),
      (S = r[11]));
  if (S !== Symbol.for(`react.early_return_sentinel`)) return S;
  let C;
  r[14] === d
    ? (C = r[15])
    : ((C = () => d(`browse_all`)), (r[14] = d), (r[15] = C));
  let T;
  r[16] === p
    ? (T = r[17])
    : ((T = (0, W.jsx)(`span`, {
        className: `grid aspect-square w-full grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-xl`,
        "aria-hidden": !0,
        children: Array.from({ length: 4 }, (e, t) =>
          (0, W.jsx)(
            z,
            {
              className: `h-full w-full`,
              product: p[t % p.length],
              presentation: `collage`,
              imageAnalytics: {
                citationType: `explore_more`,
                surface: `explore_more`,
              },
            },
            t,
          ),
        ),
      })),
      (r[16] = p),
      (r[17] = T));
  let E;
  r[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, W.jsxs)(`span`, {
        className: `flex items-center gap-1 px-1 text-sm font-semibold text-default select-none`,
        children: [
          (0, W.jsx)(s, {
            id: `chatgpt.contentReferences.exploreMore.browseAll`,
            defaultMessage: `Browse All`,
            description: `Short button label on the final tile of the Explore more shopping strip in a ChatGPT answer. Opens all shopping results for that answer, beyond the four product previews.`,
          }),
          (0, W.jsx)(h, {}),
        ],
      })),
      (r[18] = E))
    : (E = r[18]);
  let D;
  r[19] !== C || r[20] !== T
    ? ((D = (0, W.jsxs)(`button`, {
        className: `group flex min-w-0 cursor-interaction flex-col gap-2 rounded-xl text-start no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring`,
        type: `button`,
        onClick: C,
        children: [T, E],
      })),
      (r[19] = C),
      (r[20] = T),
      (r[21] = D))
    : (D = r[21]);
  let O;
  r[22] !== m || r[23] !== g || r[24] !== D
    ? ((O = (0, W.jsxs)(`div`, { className: m, children: [g, D] })),
      (r[22] = m),
      (r[23] = g),
      (r[24] = D),
      (r[25] = O))
    : (O = r[25]);
  let k;
  return (
    r[26] !== O || r[27] !== _ || r[28] !== x
      ? ((k = (0, W.jsxs)(`div`, { className: _, children: [x, O] })),
        (r[26] = O),
        (r[27] = _),
        (r[28] = x),
        (r[29] = k))
      : (k = r[29]),
    k
  );
}
function we(e) {
  let t = (0, H.c)(31),
    { product: n, productIndex: i, reference: a } = e,
    o = v(r),
    s = j(),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = new Set()), (t[0] = c))
    : (c = t[0]);
  let l = (0, U.useRef)(c),
    u;
  t[1] === n.offers
    ? (u = t[2])
    : ((u = n.offers?.find(Ee) ?? n.offers?.find(Te)),
      (t[1] = n.offers),
      (t[2] = u));
  let d = u?.url ?? n.url,
    f;
  t[3] === d
    ? (f = t[4])
    : ((f = d == null ? null : T(d)), (t[3] = d), (t[4] = f));
  let p = f,
    m;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { citationType: `explore_more`, surface: `explore_more` }),
      (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] === n
    ? (h = t[7])
    : ((h = (0, W.jsx)(z, {
        className: `aspect-square w-full`,
        product: n,
        presentation: `hero`,
        imageAnalytics: m,
      })),
      (t[6] = n),
      (t[7] = h));
  let g = h,
    _;
  t[8] !== s ||
  t[9] !== p ||
  t[10] !== g ||
  t[11] !== n ||
  t[12] !== i ||
  t[13] !== a ||
  t[14] !== o
    ? ((_ =
        p == null
          ? g
          : (0, W.jsx)(de, {
              className: `group flex w-full min-w-0 cursor-interaction rounded-xl text-start no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring`,
              href: p,
              initiator: `markdown_link_click`,
              onClick: (e) => {
                if (s == null) return;
                let t = s.contentReferences.indexOf(a);
                N(
                  o,
                  n,
                  {
                    ...s,
                    messageId: s.contentReferenceMessageIds?.[t] ?? s.messageId,
                    productReference: a,
                  },
                  i,
                  !0,
                  { target: e.target, url: p },
                );
              },
              children: g,
            })),
      (t[8] = s),
      (t[9] = p),
      (t[10] = g),
      (t[11] = n),
      (t[12] = i),
      (t[13] = a),
      (t[14] = o),
      (t[15] = _))
    : (_ = t[15]);
  let y = _,
    b;
  t[16] !== s || t[17] !== n || t[18] !== i || t[19] !== a || t[20] !== o
    ? ((b = (e) => P(o, e, s, a, n, i, l.current)),
      (t[16] = s),
      (t[17] = n),
      (t[18] = i),
      (t[19] = a),
      (t[20] = o),
      (t[21] = b))
    : (b = t[21]);
  let x;
  t[22] !== y || t[23] !== g || t[24] !== n || t[25] !== i || t[26] !== a
    ? ((x = (0, W.jsx)(R, {
        className: `group flex w-full min-w-0 cursor-interaction rounded-xl text-start no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring`,
        fallback: y,
        product: n,
        productIndex: i,
        reference: a,
        children: g,
      })),
      (t[22] = y),
      (t[23] = g),
      (t[24] = n),
      (t[25] = i),
      (t[26] = a),
      (t[27] = x))
    : (x = t[27]);
  let S;
  return (
    t[28] !== b || t[29] !== x
      ? ((S = (0, W.jsx)(`div`, { ref: b, className: `min-w-0`, children: x })),
        (t[28] = b),
        (t[29] = x),
        (t[30] = S))
      : (S = t[30]),
    S
  );
}
function Te(e) {
  return e.url?.trim();
}
function Ee(e) {
  return e.available === !0 && e.url?.trim();
}
var H, U, W;
function G() {
  return (G = e(() => {
    ((H = x()),
      d(),
      ae(),
      be(),
      _(),
      C(),
      (U = m()),
      c(),
      u(),
      S(),
      O(),
      E(),
      p(),
      a(),
      l(),
      i(),
      ue(),
      F(),
      B(),
      L(),
      D(),
      oe(),
      _e(),
      me(),
      pe(),
      (W = g()));
  }))();
}
function De(e) {
  let t = (0, X.c)(14),
    { reference: n } = e;
  switch (Ie(n)) {
    case `products`:
    case `product_group`: {
      let e;
      return (
        t[0] === n
          ? (e = t[1])
          : ((e = (0, Q.jsx)(V, { reference: n })), (t[0] = n), (t[1] = e)),
        e
      );
    }
    case `explore_more`: {
      let e;
      return (
        t[2] === n
          ? (e = t[3])
          : ((e = (0, Q.jsx)(Se, { reference: n })), (t[2] = n), (t[3] = e)),
        e
      );
    }
    case `product`: {
      let e;
      return (
        t[4] === n
          ? (e = t[5])
          : ((e =
              se(n) === `inline`
                ? (0, Q.jsx)(ke, { reference: n })
                : (0, Q.jsx)(Oe, { reference: n })),
            (t[4] = n),
            (t[5] = e)),
        e
      );
    }
    case `product_entity`: {
      let e;
      return (
        t[6] === n
          ? (e = t[7])
          : ((e = (0, Q.jsx)(ke, { reference: n })), (t[6] = n), (t[7] = e)),
        e
      );
    }
    case `product_reviews`: {
      let e;
      return (
        t[8] === n
          ? (e = t[9])
          : ((e = (0, Q.jsx)(je, { reference: n })), (t[8] = n), (t[9] = e)),
        e
      );
    }
    case `product_rationale`: {
      let e;
      return (
        t[10] === n
          ? (e = t[11])
          : ((e = (0, Q.jsx)(Ne, { reference: n })), (t[10] = n), (t[11] = e)),
        e
      );
    }
    case `product_show_more_header`: {
      let e;
      return (
        t[12] === n
          ? (e = t[13])
          : ((e = (0, Q.jsx)(Fe, { reference: n })), (t[12] = n), (t[13] = e)),
        e
      );
    }
    case null:
      return null;
    default:
      return null;
  }
}
function Oe(e) {
  let t = (0, X.c)(8),
    { reference: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = A(n)), (t[0] = n), (t[1] = r));
  let i = r[0];
  if (i == null) {
    let e;
    return (
      t[2] === n
        ? (e = t[3])
        : ((e = (0, Q.jsx)(M, { reference: n })), (t[2] = n), (t[3] = e)),
      e
    );
  }
  let a =
      n.render_as === `hero` || n.render_as === `block` ? n.render_as : `card`,
    o;
  return (
    t[4] !== i || t[5] !== n || t[6] !== a
      ? ((o = (0, Q.jsx)(`div`, {
          className: `@container/product-reference my-3`,
          children: (0, Q.jsx)(ve, {
            presentation: a,
            product: i,
            reference: n,
          }),
        })),
        (t[4] = i),
        (t[5] = n),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function ke(e) {
  let t = (0, X.c)(2),
    { reference: n } = e,
    i = v(r),
    a = j(),
    o = (0, Z.useContext)(w),
    s = (0, Z.useRef)(new Set()),
    c = (0, Z.useRef)(null),
    l = A(n)[0];
  if (l == null) return null;
  let u = [l.title, Y(l.price), Y(l.merchants)].filter(Ae),
    d = (0, Q.jsxs)(`span`, {
      ref: (e) =>
        P(
          i,
          e,
          a == null
            ? null
            : {
                ...a,
                shouldBlockExternalEgress:
                  a.shouldBlockExternalEgress || o === `restricted`,
              },
          n,
          l,
          void 0,
          s.current,
        ),
      className: `inline-flex max-w-full items-baseline gap-1 rounded bg-surface-secondary/92 px-1 text-default`,
      children: [
        (0, Q.jsx)(`span`, {
          className: `truncate font-medium`,
          children: l.title,
        }),
        Y(l.price) == null
          ? null
          : (0, Q.jsx)(`span`, {
              className: `text-secondary`,
              children: l.price,
            }),
        Y(l.merchants) == null
          ? null
          : (0, Q.jsx)(`span`, {
              className: `truncate text-secondary`,
              children: l.merchants,
            }),
      ],
    }),
    f;
  t[0] === l ? (f = t[1]) : ((f = Le(l)), (t[0] = l), (t[1] = f));
  let p = f,
    m =
      p == null
        ? d
        : (0, Q.jsx)(q, {
            "aria-label": u.join(` `),
            href: p,
            onClick: (e) => {
              if (a == null) return;
              let t = a.contentReferences.indexOf(n),
                r = a.contentReferenceMessageIds?.[t] ?? a.messageId,
                s = {
                  ...a,
                  messageId: r,
                  shouldBlockExternalEgress:
                    a.shouldBlockExternalEgress || o === `restricted`,
                  productReference:
                    n.type === `product_entity` &&
                    e.currentTarget.closest(`th`) != null
                      ? { ...n, render_as: `table` }
                      : n,
                },
                u = JSON.stringify([r, n.start_idx, l.id]);
              (N(
                i,
                l,
                s,
                void 0,
                (n.type !== `product` &&
                  s.productReference.render_as !== `table`) ||
                  c.current !== u,
                { target: e.target, url: p },
              ),
                (c.current = u));
            },
            children: d,
          });
  return (0, Q.jsx)(R, {
    className: `cursor-interaction text-start text-secondary underline decoration-current underline-offset-2 hover:text-default`,
    fallback: m,
    product: l,
    reference: n,
    children: d,
  });
}
function Ae(e) {
  return e != null;
}
function je(e) {
  let t = (0, X.c)(11),
    { reference: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = k(n)), (t[0] = n), (t[1] = r));
  let i = r,
    a,
    o;
  if (t[2] !== n || t[3] !== i) {
    o = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = le(n);
      if (i == null && e.length === 0) {
        let e;
        (t[6] === n
          ? (e = t[7])
          : ((e = (0, Q.jsx)(M, { reference: n })), (t[6] = n), (t[7] = e)),
          (o = e));
        break bb0;
      }
      let r;
      t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, Q.jsx)(s, {
            id: `chatgpt.contentReferences.productReviews.title`,
            defaultMessage: `Product reviews`,
            description: `Title for a product reviews content reference card`,
          })),
          (t[8] = r))
        : (r = t[8]);
      let c;
      (t[9] === i
        ? (c = t[10])
        : ((c =
            i == null
              ? null
              : (0, Q.jsx)(`div`, {
                  className: `text-secondary`,
                  children: i,
                })),
          (t[9] = i),
          (t[10] = c)),
        (a = (0, Q.jsxs)(K, {
          title: r,
          children: [
            c,
            e.length === 0
              ? null
              : (0, Q.jsx)(`div`, {
                  className: `mt-3 flex flex-col gap-2`,
                  children: e.slice(0, 3).map(Me),
                }),
          ],
        })));
    }
    ((t[2] = n), (t[3] = i), (t[4] = a), (t[5] = o));
  } else ((a = t[4]), (o = t[5]));
  return o === Symbol.for(`react.early_return_sentinel`) ? a : o;
}
function Me(e, t) {
  let n = Y(e.source),
    r = Y(e.theme) ?? n ?? Re(Y(e.cite_url) ?? Y(e.cite)),
    i = J(Y(e.cite_url) ?? Y(e.cite)),
    a = ze(e.rating, e.num_reviews);
  return (0, Q.jsxs)(
    `div`,
    {
      className: `rounded-md border border-subtle p-2`,
      children: [
        r == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `font-medium text-default`,
              children: r,
            }),
        Y(e.summary) == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `mt-1 text-secondary`,
              children: e.summary,
            }),
        a == null && n == null
          ? null
          : (0, Q.jsxs)(`div`, {
              className: `mt-1 flex flex-wrap gap-2 text-secondary`,
              children: [
                a == null ? null : (0, Q.jsx)(`span`, { children: a }),
                n == null
                  ? null
                  : i == null
                    ? (0, Q.jsx)(`span`, { children: n })
                    : (0, Q.jsx)(q, { href: i, children: n }),
              ],
            }),
      ],
    },
    `${r ?? `review`}-${String(t)}`,
  );
}
function Ne(e) {
  let t = (0, X.c)(11),
    { reference: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = ie(n)), (t[0] = n), (t[1] = r));
  let i = r,
    a,
    o;
  if (t[2] !== i || t[3] !== n) {
    o = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = re(n);
      if (i == null && e.length === 0) {
        let e;
        (t[6] === n
          ? (e = t[7])
          : ((e = (0, Q.jsx)(M, { reference: n })), (t[6] = n), (t[7] = e)),
          (o = e));
        break bb0;
      }
      let r;
      t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, Q.jsx)(s, {
            id: `chatgpt.contentReferences.productRationale.title`,
            defaultMessage: `Why this product`,
            description: `Title for a product recommendation rationale content reference card`,
          })),
          (t[8] = r))
        : (r = t[8]);
      let c;
      (t[9] === i
        ? (c = t[10])
        : ((c =
            i == null
              ? null
              : (0, Q.jsx)(`div`, {
                  className: `text-secondary`,
                  children: i,
                })),
          (t[9] = i),
          (t[10] = c)),
        (a = (0, Q.jsxs)(K, {
          title: r,
          children: [
            c,
            e.length === 0
              ? null
              : (0, Q.jsx)(`div`, {
                  className: `mt-2 flex flex-wrap gap-2`,
                  children: e.slice(0, 3).map(Pe),
                }),
          ],
        })));
    }
    ((t[2] = i), (t[3] = n), (t[4] = a), (t[5] = o));
  } else ((a = t[4]), (o = t[5]));
  return o === Symbol.for(`react.early_return_sentinel`) ? a : o;
}
function Pe(e, t) {
  let n = J(Y(e.url)),
    r = Y(e.title) ?? Re(Y(e.url));
  return n == null || r == null
    ? null
    : (0, Q.jsx)(q, { href: n, children: r }, `${n}-${String(t)}`);
}
function Fe(e) {
  let t = (0, X.c)(13),
    { reference: n } = e,
    r;
  t[0] === n.label
    ? (r = t[1])
    : ((r = Y(n.label)), (t[0] = n.label), (t[1] = r));
  let i = r,
    a;
  t[2] === n.query
    ? (a = t[3])
    : ((a = Y(n.query)), (t[2] = n.query), (t[3] = a));
  let o = a,
    s;
  t[4] !== i || t[5] !== n
    ? ((s = i ?? ce(n)), (t[4] = i), (t[5] = n), (t[6] = s))
    : (s = t[6]);
  let c = s;
  if (c == null && o == null) return null;
  let l;
  t[7] !== o || t[8] !== c
    ? ((l =
        o == null || o === c
          ? null
          : (0, Q.jsx)(`div`, { className: `text-secondary`, children: o })),
      (t[7] = o),
      (t[8] = c),
      (t[9] = l))
    : (l = t[9]);
  let u;
  return (
    t[10] !== l || t[11] !== c
      ? ((u = (0, Q.jsx)(K, { title: c, children: l })),
        (t[10] = l),
        (t[11] = c),
        (t[12] = u))
      : (u = t[12]),
    u
  );
}
function K(e) {
  let t = (0, X.c)(7),
    { children: n, title: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (0, Q.jsx)(`div`, {
        className: `font-medium text-default`,
        children: r,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === n
    ? (a = t[3])
    : ((a = (0, Q.jsx)(`div`, { className: `mt-1`, children: n })),
      (t[2] = n),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, Q.jsxs)(`div`, {
          className: `my-3 max-w-[36rem] rounded-lg border border-subtle bg-surface-secondary/92 px-3 py-2 text-sm text-default`,
          "data-testid": `chatgpt-content-reference-card`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function q(e) {
  let t = (0, X.c)(8),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ children: n, href: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a;
  return (
    t[4] !== n || t[5] !== r || t[6] !== i
      ? ((a = (0, Q.jsx)(de, {
          ...i,
          className: `cursor-interaction text-secondary underline decoration-current underline-offset-2 hover:text-default`,
          href: r,
          initiator: `markdown_link_click`,
          children: n,
        })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function Ie(e) {
  return typeof e.type == `string` && e.type.length > 0 ? e.type : null;
}
function Le(e) {
  return J(Y(e.url));
}
function J(e) {
  return e == null ? null : (T(e) ?? null);
}
function Re(e) {
  if (e == null) return null;
  try {
    return new URL(e).hostname || e;
  } catch {
    return e;
  }
}
function ze(e, t) {
  return e == null
    ? null
    : t == null
      ? $.format(e)
      : `${$.format(e)} (${Be.format(t)})`;
}
function Y(e) {
  return typeof e == `string` && e.trim().length > 0 ? e : null;
}
var X, Z, Q, $, Be;
function Ve() {
  return (Ve = e(() => {
    ((X = x()),
      _(),
      C(),
      (Z = m()),
      c(),
      O(),
      E(),
      a(),
      ue(),
      F(),
      ge(),
      B(),
      L(),
      oe(),
      G(),
      fe(),
      (Q = g()),
      ($ = new Intl.NumberFormat(void 0, {
        maximumFractionDigits: 1,
        minimumFractionDigits: 1,
      })),
      (Be = new Intl.NumberFormat(void 0)));
  }))();
}
Ve();
export { De as ChatGptProductContentReference };
//# sourceMappingURL=product-b40e9bd1754e.js.map
