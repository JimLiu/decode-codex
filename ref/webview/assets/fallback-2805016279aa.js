import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  QT as i,
  Rin as a,
  Ucn as o,
  XT as s,
  cfn as c,
  eln as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import {
  $_t as d,
  Ckn as f,
  Ia as p,
  Is as m,
  JOn as h,
  La as g,
  Ls as _,
  MO as v,
  NO as y,
  Uln as b,
  Vln as x,
  XOn as S,
  Xbt as C,
  Ybt as w,
  ckn as T,
  ikn as E,
  nc as D,
  okn as O,
  rkn as k,
  skn as A,
  tc as j,
  tvt as M,
} from "./app-initial-69cd8dbddec5.js";
import { ns as N, ts as P } from "./app-primary-1a9a7a89414a.js";
import { n as F, t as ee } from "./citation-pill-1ed11914aefb.js";
function I(e) {
  let t = (0, B.c)(60),
    { attributes: n, isTerminalInline: r, onClick: i, sources: o } = e,
    c = a(),
    l = (0, V.useContext)(m),
    [u, d] = (0, V.useState)(0),
    [f, p] = (0, V.useState)(!1),
    g,
    _,
    y,
    b,
    x,
    S,
    C,
    w,
    T,
    E,
    O,
    k,
    A,
    j,
    N,
    P,
    F,
    I,
    R,
    z,
    U,
    W,
    G;
  if (
    t[0] !== n.label ||
    t[1] !== n.supporting_count ||
    t[2] !== n.title ||
    t[3] !== n.url ||
    t[4] !== u ||
    t[5] !== l ||
    t[6] !== c ||
    t[7] !== r ||
    t[8] !== f ||
    t[9] !== i ||
    t[10] !== o
  ) {
    P = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e =
          typeof n.label == `string` && n.label.trim().length > 0
            ? n.label.trim()
            : null,
        a =
          typeof n.url == `string` && n.url.trim().length > 0
            ? n.url.trim()
            : null,
        m =
          typeof n.title == `string` && n.title.trim().length > 0
            ? n.title.trim()
            : null,
        B = ne(n.supporting_count);
      if (e == null || a == null) {
        P = null;
        break bb0;
      }
      let V = h(a);
      if (V == null) {
        P = null;
        break bb0;
      }
      let K = ae(
          o == null || o.length === 0
            ? [{ kind: `primary`, label: e, title: m, url: a }]
            : o,
          { kind: `primary`, label: e, title: m, url: a, href: V },
        ),
        q = K[u] ?? K[0];
      if (q == null) {
        P = null;
        break bb0;
      }
      let J = f ? q : K[0];
      if (J == null) {
        P = null;
        break bb0;
      }
      let Y =
          B > 0
            ? c.formatMessage(
                {
                  id: `chatgpt.citation.aria.additionalSources`,
                  defaultMessage: `{supportingCount, plural, one {# additional source} other {# additional sources}}`,
                  description: `Accessible label segment that reports how many additional web sources support a citation`,
                },
                { supportingCount: B },
              )
            : null,
        X = ie({
          label: J.label,
          supportingSourcesLabel: Y,
          title: J.title,
          url: J.url,
        });
      ((_ = s),
        (x = !0),
        (S = !0),
        t[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((C = (e) => {
              (p(e), e || d(0));
            }),
            (t[34] = C))
          : (C = t[34]),
        (w = 6),
        (T = `w-full`),
        (E = (0, H.jsx)(te, {
          currentSourceIndex: u,
          onClick: i,
          setCurrentSourceIndex: d,
          sources: K,
        })),
        (O = `min(24rem, var(--radix-tooltip-content-available-width), calc(100vw - 16px))`),
        (k = `start`),
        (A = `bottom`),
        (N = `rich`),
        (g = ee),
        (y = (e) => {
          if (e != null)
            return D(e, {
              highlight: M() ? `block` : `auto`,
              text: [...K.flatMap(L), M() ? e.textContent : void 0].join(` `),
            });
        }),
        (j = X),
        (F = J.href),
        (I = (0, H.jsx)(v, {
          href: J.href,
          className: `size-3 overflow-hidden rounded-full text-current [&>img]:rounded-full`,
          globeSize: 12,
          loadRemote: l !== `restricted`,
        })),
        (R = f),
        (z = r),
        (U = J.label),
        (W = i),
        (G = l === `restricted`),
        (b = B > 0 ? re(B) : void 0));
    }
    ((t[0] = n.label),
      (t[1] = n.supporting_count),
      (t[2] = n.title),
      (t[3] = n.url),
      (t[4] = u),
      (t[5] = l),
      (t[6] = c),
      (t[7] = r),
      (t[8] = f),
      (t[9] = i),
      (t[10] = o),
      (t[11] = g),
      (t[12] = _),
      (t[13] = y),
      (t[14] = b),
      (t[15] = x),
      (t[16] = S),
      (t[17] = C),
      (t[18] = w),
      (t[19] = T),
      (t[20] = E),
      (t[21] = O),
      (t[22] = k),
      (t[23] = A),
      (t[24] = j),
      (t[25] = N),
      (t[26] = P),
      (t[27] = F),
      (t[28] = I),
      (t[29] = R),
      (t[30] = z),
      (t[31] = U),
      (t[32] = W),
      (t[33] = G));
  } else
    ((g = t[11]),
      (_ = t[12]),
      (y = t[13]),
      (b = t[14]),
      (x = t[15]),
      (S = t[16]),
      (C = t[17]),
      (w = t[18]),
      (T = t[19]),
      (E = t[20]),
      (O = t[21]),
      (k = t[22]),
      (A = t[23]),
      (j = t[24]),
      (N = t[25]),
      (P = t[26]),
      (F = t[27]),
      (I = t[28]),
      (R = t[29]),
      (z = t[30]),
      (U = t[31]),
      (W = t[32]),
      (G = t[33]));
  if (P !== Symbol.for(`react.early_return_sentinel`)) return P;
  let K;
  t[35] !== g ||
  t[36] !== y ||
  t[37] !== b ||
  t[38] !== j ||
  t[39] !== F ||
  t[40] !== I ||
  t[41] !== R ||
  t[42] !== z ||
  t[43] !== U ||
  t[44] !== W ||
  t[45] !== G
    ? ((K = (0, H.jsx)(g, {
        ref: y,
        ariaLabel: j,
        href: F,
        icon: I,
        isActive: R,
        isTerminalInline: z,
        label: U,
        onClick: W,
        requiresConfirmation: G,
        supportingCountLabel: b,
        testId: `chatgpt-citation`,
      })),
      (t[35] = g),
      (t[36] = y),
      (t[37] = b),
      (t[38] = j),
      (t[39] = F),
      (t[40] = I),
      (t[41] = R),
      (t[42] = z),
      (t[43] = U),
      (t[44] = W),
      (t[45] = G),
      (t[46] = K))
    : (K = t[46]);
  let q;
  return (
    t[47] !== _ ||
    t[48] !== x ||
    t[49] !== S ||
    t[50] !== C ||
    t[51] !== w ||
    t[52] !== T ||
    t[53] !== E ||
    t[54] !== O ||
    t[55] !== k ||
    t[56] !== A ||
    t[57] !== N ||
    t[58] !== K
      ? ((q = (0, H.jsx)(_, {
          interactive: x,
          keyboardNavigation: S,
          onOpenChange: C,
          sideOffset: w,
          tooltipBodyClassName: T,
          tooltipContent: E,
          tooltipMaxWidth: O,
          align: k,
          side: A,
          variant: N,
          children: K,
        })),
        (t[47] = _),
        (t[48] = x),
        (t[49] = S),
        (t[50] = C),
        (t[51] = w),
        (t[52] = T),
        (t[53] = E),
        (t[54] = O),
        (t[55] = k),
        (t[56] = A),
        (t[57] = N),
        (t[58] = K),
        (t[59] = q))
      : (q = t[59]),
    q
  );
}
function L(e) {
  return [e.label, e.title, e.url, e.snippet];
}
function te(e) {
  let r = (0, B.c)(41),
    {
      currentSourceIndex: i,
      onClick: o,
      setCurrentSourceIndex: s,
      sources: c,
    } = e,
    l = a(),
    u = (0, V.useContext)(m),
    d = c[i] ?? c[0];
  if (d == null) return null;
  let f = c.length > 1,
    h;
  r[0] !== l || r[1] !== d.pubDate
    ? ((h =
        d.pubDate == null
          ? null
          : l.formatDate(d.pubDate * 1e3, {
              year: `numeric`,
              month: `long`,
              day: `numeric`,
            })),
      (r[0] = l),
      (r[1] = d.pubDate),
      (r[2] = h))
    : (h = r[2]);
  let g = h,
    _;
  r[3] !== f || r[4] !== s || r[5] !== c.length
    ? ((_ = (e) => {
        f &&
          (e.key === `ArrowLeft` &&
            (e.preventDefault(), s((e) => R(e, c.length, -1))),
          e.key === `ArrowRight` &&
            (e.preventDefault(), s((e) => R(e, c.length, 1))));
      }),
      (r[3] = f),
      (r[4] = s),
      (r[5] = c.length),
      (r[6] = _))
    : (_ = r[6]);
  let y;
  r[7] !== i || r[8] !== f || r[9] !== l || r[10] !== s || r[11] !== c.length
    ? ((y = f
        ? (0, H.jsxs)(`div`, {
            className: `flex h-9 items-center justify-between gap-1.5`,
            children: [
              (0, H.jsxs)(`div`, {
                className: `mx-1.5 flex gap-1 text-secondary`,
                children: [
                  (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `h-6 w-6 cursor-interaction rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
                    "aria-label": l.formatMessage({
                      id: `chatgpt.citation.hover.previousSource`,
                      defaultMessage: `Previous source`,
                      description: `Accessible label for a button that moves to the previous web citation source in a citation hover carousel`,
                    }),
                    onClick: () => {
                      s((e) => R(e, c.length, -1));
                    },
                    children: (0, H.jsx)(p, { className: `icon-sm m-auto` }),
                  }),
                  (0, H.jsx)(`button`, {
                    type: `button`,
                    className: `h-6 w-6 cursor-interaction rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
                    "aria-label": l.formatMessage({
                      id: `chatgpt.citation.hover.nextSource`,
                      defaultMessage: `Next source`,
                      description: `Accessible label for a button that moves to the next web citation source in a citation hover carousel`,
                    }),
                    onClick: () => {
                      s((e) => R(e, c.length, 1));
                    },
                    children: (0, H.jsx)(p, {
                      className: `icon-sm m-auto rotate-180`,
                    }),
                  }),
                ],
              }),
              (0, H.jsx)(`span`, {
                className: `mx-3.5 text-tertiary`,
                children: (0, H.jsx)(n, {
                  id: `chatgpt.citation.hover.sourcePosition`,
                  defaultMessage: `{currentSourceNumber}/{sourceCount}`,
                  description: `Position label for the active source in a web citation hover carousel`,
                  values: { currentSourceNumber: i + 1, sourceCount: c.length },
                }),
              }),
            ],
          })
        : null),
      (r[7] = i),
      (r[8] = f),
      (r[9] = l),
      (r[10] = s),
      (r[11] = c.length),
      (r[12] = y))
    : (y = r[12]);
  let b;
  r[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = t(
        `flex cursor-interaction flex-col gap-2 p-3 no-underline outline-none`,
        `text-default focus-visible:ring-2 focus-visible:ring-ring`,
      )),
      (r[13] = b))
    : (b = r[13]);
  let S = d.href,
    C = u === `restricted`,
    w;
  r[14] === d ? (w = r[15]) : ((w = z(d)), (r[14] = d), (r[15] = w));
  let T = u !== `restricted`,
    E;
  r[16] !== d.href || r[17] !== T
    ? ((E = (0, H.jsx)(v, {
        href: d.href,
        className: `h-4 w-4 shrink-0 text-current`,
        loadRemote: T,
      })),
      (r[16] = d.href),
      (r[17] = T),
      (r[18] = E))
    : (E = r[18]);
  let D;
  r[19] === d.label
    ? (D = r[20])
    : ((D = (0, H.jsx)(`span`, {
        className: `truncate text-default`,
        children: d.label,
      })),
      (r[19] = d.label),
      (r[20] = D));
  let O;
  r[21] !== D || r[22] !== E
    ? ((O = (0, H.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-1.5`,
        children: [E, D],
      })),
      (r[21] = D),
      (r[22] = E),
      (r[23] = O))
    : (O = r[23]);
  let k;
  r[24] === d.title
    ? (k = r[25])
    : ((k = (0, H.jsx)(`span`, {
        className: `line-clamp-2 text-sm leading-5 font-medium break-words text-default`,
        children: d.title,
      })),
      (r[24] = d.title),
      (r[25] = k));
  let A;
  r[26] !== g || r[27] !== d.snippet
    ? ((A =
        g != null || d.snippet
          ? (0, H.jsx)(`span`, {
              className: `line-clamp-2 text-sm leading-5 break-words text-secondary`,
              children:
                g != null && d.snippet
                  ? (0, H.jsx)(n, {
                      id: `chatgpt.citation.hover.publicationSummary`,
                      defaultMessage: `{date} — {snippet}`,
                      description: `Publication metadata below the article title in a web citation popup. Date is the formatted publication date; snippet is the source-provided summary. Both values are present, and the combined text is limited to two visible lines.`,
                      values: { date: g, snippet: d.snippet },
                    })
                  : (g ?? d.snippet),
            })
          : null),
      (r[26] = g),
      (r[27] = d.snippet),
      (r[28] = A))
    : (A = r[28]);
  let j;
  r[29] !== o ||
  r[30] !== d.href ||
  r[31] !== O ||
  r[32] !== k ||
  r[33] !== A ||
  r[34] !== C ||
  r[35] !== w
    ? ((j = (0, H.jsxs)(x, {
        className: b,
        href: S,
        initiator: `markdown_link_click`,
        onClick: o,
        requiresConfirmation: C,
        "aria-label": w,
        children: [O, k, A],
      })),
      (r[29] = o),
      (r[30] = d.href),
      (r[31] = O),
      (r[32] = k),
      (r[33] = A),
      (r[34] = C),
      (r[35] = w),
      (r[36] = j))
    : (j = r[36]);
  let M;
  return (
    r[37] !== j || r[38] !== _ || r[39] !== y
      ? ((M = (0, H.jsxs)(`div`, {
          className: `flex w-[20rem] max-w-[calc(100vw-16px)] flex-col overflow-hidden text-start text-xs font-normal`,
          role: `presentation`,
          onKeyDown: _,
          tabIndex: -1,
          children: [y, j],
        })),
        (r[37] = j),
        (r[38] = _),
        (r[39] = y),
        (r[40] = M))
      : (M = r[40]),
    M
  );
}
function ne(e) {
  if (typeof e != `string`) return 0;
  let t = Number(e);
  return Number.isInteger(t) && t > 0 ? t : 0;
}
function re(e) {
  return `+${e}`;
}
function R(e, t, n) {
  return (e + n + t) % t;
}
function ie({ label: e, supportingSourcesLabel: t, title: n, url: r }) {
  let i = [n != null && n !== e ? `${e}: ${n}` : e, r];
  return (t != null && i.push(t), i.join(`, `));
}
function ae(e, t) {
  let n = [];
  for (let t of e) {
    let e = h(t.url);
    e != null && n.push({ ...t, href: e });
  }
  return n.length > 0 ? n : [t];
}
function z(e) {
  return [
    e.title != null && e.title !== e.label ? `${e.label}: ${e.title}` : e.label,
    e.url,
  ].join(`, `);
}
var B, V, H;
function U() {
  return (U = e(() => {
    ((B = u()),
      d(),
      o(),
      (V = c()),
      r(),
      j(),
      b(),
      y(),
      i(),
      g(),
      S(),
      _(),
      F(),
      (H = l()));
  }))();
}
function W(e) {
  let t = (0, Z.c)(7),
    { isTerminalInline: n, reference: r } = e;
  switch (k(r)) {
    case `inline`: {
      let e;
      return (
        t[0] !== n || t[1] !== r
          ? ((e = (0, Q.jsx)(G, { isTerminalInline: n, reference: r })),
            (t[0] = n),
            (t[1] = r),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `block`: {
      let e;
      return (
        t[3] === r
          ? (e = t[4])
          : ((e = (0, Q.jsx)(K, { reference: r })), (t[3] = r), (t[4] = e)),
        e
      );
    }
    case `alt`: {
      let e;
      return (
        t[5] === r
          ? (e = t[6])
          : ((e = (0, Q.jsx)(J, { reference: r })), (t[5] = r), (t[6] = e)),
        e
      );
    }
    case `hidden`:
      return null;
  }
}
function G(e) {
  let t = (0, Z.c)(18),
    { isTerminalInline: n, reference: r } = e,
    i = r.alt;
  if (
    r.type === `alt_text` &&
    r.render_as === `latex` &&
    typeof i == `string` &&
    i.trim().length > 0
  ) {
    let e;
    if (t[0] !== i) {
      let n = i.trim();
      ((e = C(
        { display: !1, raw: n, text: n, type: `math` },
        `chatgpt-latex-alt-text`,
      )),
        (t[0] = i),
        (t[1] = e));
    } else e = t[1];
    let n;
    return (
      t[2] === e
        ? (n = t[3])
        : ((n = (0, Q.jsx)(Q.Fragment, { children: e })),
          (t[2] = e),
          (t[3] = n)),
      n
    );
  }
  let a;
  t[4] === r ? (a = t[5]) : ((a = T(r)), (t[4] = r), (t[5] = a));
  let o = a,
    s;
  t[6] === r ? (s = t[7]) : ((s = A(r)), (t[6] = r), (t[7] = s));
  let c = s;
  if (c == null) {
    let e;
    return (
      t[8] === r
        ? (e = t[9])
        : ((e = (0, Q.jsx)(J, { reference: r })), (t[8] = r), (t[9] = e)),
      e
    );
  }
  if (o == null) {
    let e;
    return (
      t[10] === c
        ? (e = t[11])
        : ((e = (0, Q.jsx)(`span`, {
            className: `text-secondary`,
            children: c,
          })),
          (t[10] = c),
          (t[11] = e)),
      e
    );
  }
  let l;
  t[12] !== c || t[13] !== o
    ? ((l = { label: c, title: c, url: o }),
      (t[12] = c),
      (t[13] = o),
      (t[14] = l))
    : (l = t[14]);
  let u;
  return (
    t[15] !== n || t[16] !== l
      ? ((u = (0, Q.jsx)(I, { attributes: l, isTerminalInline: n })),
        (t[15] = n),
        (t[16] = l),
        (t[17] = u))
      : (u = t[17]),
    u
  );
}
function K(e) {
  let t = (0, Z.c)(37),
    { reference: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = A(n)), (t[0] = n), (t[1] = r));
  let i = r,
    a;
  t[2] === n ? (a = t[3]) : ((a = O(n)), (t[2] = n), (t[3] = a));
  let o = a,
    s;
  t[4] === n ? (s = t[5]) : ((s = E(n)), (t[4] = n), (t[5] = s));
  let c = s,
    l,
    u,
    d,
    f,
    p,
    m,
    g,
    _;
  if (t[6] !== c || t[7] !== n || t[8] !== o || t[9] !== i) {
    u = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = X(n);
      if (i == null && o == null && c == null && e.length === 0) {
        u = null;
        break bb0;
      }
      let r;
      if (t[18] !== n) {
        let e = T(n);
        ((r = e == null ? null : h(e)), (t[18] = n), (t[19] = r));
      } else r = t[19];
      ((l = r),
        (d = `my-3 max-w-[36rem] rounded-lg border border-subtle bg-surface-secondary/92 px-3 py-2 text-sm text-default`),
        (f = `chatgpt-content-reference-card`),
        t[20] === i
          ? (p = t[21])
          : ((p =
              i == null
                ? null
                : (0, Q.jsx)(`div`, {
                    className: `font-medium text-default`,
                    children: i,
                  })),
            (t[20] = i),
            (t[21] = p)),
        t[22] === o
          ? (m = t[23])
          : ((m =
              o == null
                ? null
                : (0, Q.jsx)(`div`, {
                    className: `mt-1 line-clamp-2 text-secondary`,
                    children: o,
                  })),
            (t[22] = o),
            (t[23] = m)),
        t[24] !== c || t[25] !== i
          ? ((g =
              c == null || c === i
                ? null
                : (0, Q.jsx)(`div`, {
                    className: `mt-1 line-clamp-2 text-secondary`,
                    children: c,
                  })),
            (t[24] = c),
            (t[25] = i),
            (t[26] = g))
          : (g = t[26]),
        (_ =
          e.length === 0
            ? null
            : (0, Q.jsx)(`div`, {
                className: `mt-2 flex flex-col gap-1`,
                children: e.map(q),
              })));
    }
    ((t[6] = c),
      (t[7] = n),
      (t[8] = o),
      (t[9] = i),
      (t[10] = l),
      (t[11] = u),
      (t[12] = d),
      (t[13] = f),
      (t[14] = p),
      (t[15] = m),
      (t[16] = g),
      (t[17] = _));
  } else
    ((l = t[10]),
      (u = t[11]),
      (d = t[12]),
      (f = t[13]),
      (p = t[14]),
      (m = t[15]),
      (g = t[16]),
      (_ = t[17]));
  if (u !== Symbol.for(`react.early_return_sentinel`)) return u;
  let v;
  t[27] !== d ||
  t[28] !== f ||
  t[29] !== p ||
  t[30] !== m ||
  t[31] !== g ||
  t[32] !== _
    ? ((v = (0, Q.jsxs)(`div`, {
        className: d,
        "data-testid": f,
        children: [p, m, g, _],
      })),
      (t[27] = d),
      (t[28] = f),
      (t[29] = p),
      (t[30] = m),
      (t[31] = g),
      (t[32] = _),
      (t[33] = v))
    : (v = t[33]);
  let y = v;
  if (l == null) return y;
  let b;
  return (
    t[34] !== y || t[35] !== l
      ? ((b = (0, Q.jsx)(Y, { href: l, children: y })),
        (t[34] = y),
        (t[35] = l),
        (t[36] = b))
      : (b = t[36]),
    b
  );
}
function q(e, t) {
  return (0, Q.jsx)(
    `div`,
    { className: `truncate`, children: e },
    `${e}-${String(t)}`,
  );
}
function J(e) {
  let t = (0, Z.c)(4),
    { reference: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = E(n)), (t[0] = n), (t[1] = r));
  let i = r,
    a;
  return (
    t[2] === i
      ? (a = t[3])
      : ((a = i == null ? null : (0, Q.jsx)(Q.Fragment, { children: i })),
        (t[2] = i),
        (t[3] = a)),
    a
  );
}
function Y(e) {
  let t = (0, Z.c)(3),
    { children: n, href: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, Q.jsx)(P, {
          className: `block max-w-fit cursor-interaction rounded-lg no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring`,
          href: r,
          initiator: `markdown_link_click`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function X(e) {
  return (Array.isArray(e.items) ? e.items : [])
    .map((e) => {
      if (typeof e != `object` || !e) return null;
      let t = `title` in e ? e.title : null,
        n = `name` in e ? e.name : null;
      return typeof t == `string` && t.trim().length > 0
        ? t
        : typeof n == `string` && n.trim().length > 0
          ? n
          : null;
    })
    .filter((e) => e != null)
    .slice(0, 4);
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = u()), f(), U(), w(), S(), N(), (Q = l()));
  }))();
}
export { $ as a, G as i, W as n, I as o, K as r, U as s, J as t };
//# sourceMappingURL=fallback-2805016279aa.js.map
