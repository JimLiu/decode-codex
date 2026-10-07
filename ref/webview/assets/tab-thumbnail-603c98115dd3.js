import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  Nin as r,
  Oin as i,
  _7t as a,
  b4 as o,
  eln as s,
  f7t as c,
  m7t as l,
  pz as u,
  rz as d,
  sfn as f,
  vtt as p,
  y7t as m,
} from "./app-shared-122c56612a72.js";
import {
  A5t as h,
  B5t as g,
  D5t as _,
  Fj as v,
  G5t as y,
  I$t as b,
  Ij as x,
  J$t as S,
  Jen as C,
  Jo as w,
  L$t as T,
  R5t as E,
  Ren as D,
  U5t as O,
  W5t as k,
  Yo as A,
  c$ as j,
  d$ as M,
  i$ as N,
  q$t as P,
  s7t as F,
  zen as I,
} from "./app-initial-69cd8dbddec5.js";
function L(e) {
  let n = (0, W.c)(31),
    { accountId: r, pageId: i, title: o, loadMissingMetadata: s } = e,
    c = s !== void 0 && s,
    d = l(t),
    f = m(u),
    p = m(C),
    _ = a(O, i),
    v = a(g, i),
    x = a(k, i),
    S = a(h, _),
    w;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = { enabled: !1 }), (n[0] = w))
    : (w = n[0]);
  let { data: T } = a(y, _, w),
    D;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = { enabled: !1 }), (n[1] = D))
    : (D = n[1]);
  let { data: A } = m(F, D),
    M = c && p === r,
    N;
  n[2] === M ? (N = n[3]) : ((N = { enabled: M }), (n[2] = M), (n[3] = N));
  let { data: L, isError: K } = a(E, _, N),
    q = x ?? S ?? T?.metadata;
  if (
    !f ||
    p !== r ||
    (I(_) && v == null) ||
    [L?.metadata, x, S, T?.metadata].some(H) ||
    (c && K)
  )
    return null;
  let J = q?.parent != null && `page_id` in q.parent ? q.parent : null,
    Y;
  n[4] !== q?.drive_space_id ||
  n[5] !== J?.page_id ||
  n[6] !== _ ||
  n[7] !== A?.items
    ? ((Y = A?.items.find(
        (e) =>
          e.id === q?.drive_space_id ||
          e.root_page_id === _ ||
          e.root_page_id === J?.page_id,
      )),
      (n[4] = q?.drive_space_id),
      (n[5] = J?.page_id),
      (n[6] = _),
      (n[7] = A?.items),
      (n[8] = Y))
    : (Y = n[8]);
  let X = Y,
    Z,
    Q;
  if (
    n[9] !== L?.metadata ||
    n[10] !== q?.document_type ||
    n[11] !== q?.namespace ||
    n[12] !== q?.preview ||
    n[13] !== q?.symbol ||
    n[14] !== T ||
    n[15] !== J?.title ||
    n[16] !== d ||
    n[17] !== _ ||
    n[18] !== X ||
    n[19] !== o
  ) {
    Q = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = j(d, _);
      if (e != null && `revoked` in e) {
        Q = null;
        break bb0;
      }
      let t =
          T?.content?.blocks.slice(0, 8)?.flatMap(V).find(B)?.slice(0, 1200) ??
          null,
        r;
      r =
        e == null
          ? T?.content == null
            ? (q?.preview ?? L?.metadata.preview)?.slice(0, 1200).trim() || null
            : t
          : e.excerpt;
      let i =
          (e != null && e.excerpt == null) ||
          (e == null &&
            T?.content != null &&
            T.content.blocks.length <= 8 &&
            T.content.blocks.every(z)),
        a;
      n[22] !== q?.document_type ||
      n[23] !== q?.namespace ||
      n[24] !== q?.symbol ||
      n[25] !== _ ||
      n[26] !== X ||
      n[27] !== o
        ? ((a =
            X?.root_page_id === _
              ? (0, G.jsx)(P, { loadMissingAppearance: !1, spaceId: X.id })
              : (0, G.jsx)(b, {
                  pageId: _,
                  documentType: q?.document_type,
                  namespace: q?.namespace,
                  symbol: q?.symbol,
                  title: o,
                  children: R,
                })),
          (n[22] = q?.document_type),
          (n[23] = q?.namespace),
          (n[24] = q?.symbol),
          (n[25] = _),
          (n[26] = X),
          (n[27] = o),
          (n[28] = a))
        : (a = n[28]);
      let s;
      (n[29] === J?.title
        ? (s = n[30])
        : ((s = J?.title?.trim() || void 0), (n[29] = J?.title), (n[30] = s)),
        (Z = (0, G.jsx)(U, {
          title: o,
          icon: a,
          space: X?.root_page_id === _ && X.name === o ? void 0 : X,
          parentTitle: s,
          excerpt: r?.slice(0, 1200) ?? null,
          isEmpty: i,
        })));
    }
    ((n[9] = L?.metadata),
      (n[10] = q?.document_type),
      (n[11] = q?.namespace),
      (n[12] = q?.preview),
      (n[13] = q?.symbol),
      (n[14] = T),
      (n[15] = J?.title),
      (n[16] = d),
      (n[17] = _),
      (n[18] = X),
      (n[19] = o),
      (n[20] = Z),
      (n[21] = Q));
  } else ((Z = n[20]), (Q = n[21]));
  return Q === Symbol.for(`react.early_return_sentinel`) ? Z : Q;
}
function R(e) {
  let { icon: t } = e;
  return t;
}
function z(e) {
  return (
    (e.kind ?? `markdown`) === `markdown` &&
    e.markdown.length <= 16384 &&
    !e.markdown.trim()
  );
}
function B(e) {
  return e.length > 0;
}
function V(e) {
  return (e.kind ?? `markdown`) === `markdown`
    ? [e.markdown.slice(0, N).trim()]
    : [];
}
function H(e) {
  return e?.deleted_at != null || e?.access.can_read === !1;
}
function U(e) {
  let t = (0, W.c)(36),
    { title: n, icon: i, space: a, parentTitle: s, excerpt: c, isEmpty: l } = e,
    u = l !== void 0 && l;
  if (a == null && s == null && !c && !u) return null;
  let d = null;
  if (a != null) {
    let e;
    t[0] === a.id
      ? (e = t[1])
      : ((e = (0, G.jsx)(P, { loadMissingAppearance: !1, spaceId: a.id })),
        (t[0] = a.id),
        (t[1] = e));
    let n = s != null,
      i;
    t[2] !== s || t[3] !== a.name
      ? ((i =
          s == null
            ? a.name
            : (0, G.jsx)(r, {
                id: `tabThumbnail.page.spaceAndParent`,
                defaultMessage: `{spaceName} › {parentTitle}`,
                description: `Containing Space and parent Page in a shared Page tab preview`,
                values: { spaceName: a.name, parentTitle: s },
              })),
        (t[2] = s),
        (t[3] = a.name),
        (t[4] = i))
      : (i = t[4]);
    let o;
    t[5] !== n || t[6] !== i
      ? ((o = (0, G.jsx)(`span`, {
          "aria-hidden": n,
          className: `truncate`,
          children: i,
        })),
        (t[5] = n),
        (t[6] = i),
        (t[7] = o))
      : (o = t[7]);
    let c;
    t[8] !== s || t[9] !== a.name
      ? ((c =
          s != null &&
          (0, G.jsx)(`span`, {
            className: `sr-only`,
            children: (0, G.jsx)(r, {
              id: `tabThumbnail.page.inSpaceAndParent`,
              defaultMessage: `In {parentTitle} in {spaceName}`,
              description: `Location of a Page in a parent Page inside a Space, read aloud in a tab preview`,
              values: { parentTitle: s, spaceName: a.name },
            }),
          })),
        (t[8] = s),
        (t[9] = a.name),
        (t[10] = c))
      : (c = t[10]);
    let l;
    (t[11] !== e || t[12] !== o || t[13] !== c
      ? ((l = (0, G.jsxs)(`span`, {
          className: `flex min-w-0 items-center gap-2`,
          children: [e, o, c],
        })),
        (t[11] = e),
        (t[12] = o),
        (t[13] = c),
        (t[14] = l))
      : (l = t[14]),
      (d = l));
  } else if (s != null) {
    let e;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, G.jsx)(o, {})), (t[15] = e))
      : (e = t[15]);
    let n;
    t[16] === s
      ? (n = t[17])
      : ((n = (0, G.jsx)(`span`, {
          "aria-hidden": `true`,
          className: `truncate`,
          children: s,
        })),
        (t[16] = s),
        (t[17] = n));
    let i;
    t[18] === s
      ? (i = t[19])
      : ((i = (0, G.jsx)(`span`, {
          className: `sr-only`,
          children: (0, G.jsx)(r, {
            id: `tabThumbnail.page.inParent`,
            defaultMessage: `In {parentTitle}`,
            description: `Location of a shared Page in its parent Page when the containing Space is not known`,
            values: { parentTitle: s },
          }),
        })),
        (t[18] = s),
        (t[19] = i));
    let a;
    (t[20] !== n || t[21] !== i
      ? ((a = (0, G.jsxs)(`span`, {
          className: `flex min-w-0 items-center gap-2`,
          children: [e, n, i],
        })),
        (t[20] = n),
        (t[21] = i),
        (t[22] = a))
      : (a = t[22]),
      (d = a));
  }
  let f;
  t[23] === c
    ? (f = t[24])
    : ((f = !!c && {
        kind: `text`,
        lines: 7,
        content: (0, G.jsx)(w, { text: c }),
      }),
      (t[23] = c),
      (t[24] = f));
  let p;
  t[25] !== c || t[26] !== u
    ? ((p = !c &&
        u && {
          kind: `text`,
          lines: 1,
          variant: `caption`,
          content: (0, G.jsx)(r, {
            id: `codex.page.preview.empty`,
            defaultMessage: `This page is empty`,
            description: `Shown in a hover preview when the referenced Page has no document content`,
          }),
        }),
      (t[25] = c),
      (t[26] = u),
      (t[27] = p))
    : (p = t[27]);
  let m;
  t[28] !== f || t[29] !== p
    ? ((m = [f, p]), (t[28] = f), (t[29] = p), (t[30] = m))
    : (m = t[30]);
  let h;
  return (
    t[31] !== i || t[32] !== d || t[33] !== m || t[34] !== n
      ? ((h = (0, G.jsx)(v, { icon: i, title: n, subtitle: d, sections: m })),
        (t[31] = i),
        (t[32] = d),
        (t[33] = m),
        (t[34] = n),
        (t[35] = h))
      : (h = t[35]),
    h
  );
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = f()),
      c(),
      i(),
      x(),
      p(),
      D(),
      d(),
      S(),
      _(),
      T(),
      n(),
      M(),
      A(),
      (G = s()));
  }))();
}
export { L as n, K as r, U as t };
//# sourceMappingURL=tab-thumbnail-603c98115dd3.js.map
