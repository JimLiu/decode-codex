import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  Hcn as n,
  KJt as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Rin as c,
  Ucn as l,
  Y5t as u,
  _7t as d,
  aB as f,
  cfn as p,
  d6 as m,
  eln as h,
  f7t as g,
  i7t as _,
  jjt as v,
  kjt as y,
  lkt as b,
  m7t as x,
  mkt as S,
  n7t as C,
  oB as w,
  rz as T,
  sfn as E,
  vtt as D,
  y7t as O,
  yz as k,
} from "./app-shared-122c56612a72.js";
import {
  A5t as A,
  D5t as j,
  DR as M,
  ER as ee,
  G8 as N,
  I$t as te,
  J$t as P,
  Jen as ne,
  L$t as F,
  Mqt as re,
  OR as ie,
  R5t as I,
  W8 as ae,
  Xen as oe,
  Zen as se,
  _en as L,
  c7t as R,
  jqt as ce,
  q$t as z,
  u7t as le,
  ven as ue,
  yen as de,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as fe,
  i as B,
  o as V,
  s as H,
  t as U,
} from "./library-item-layout-4b6fd15870ae.js";
import { a as W } from "./state-4691ce89a42b.js";
import { n as pe, r as G } from "./library-masonry-994352c5ca28.js";
import { n as me, r as K } from "./library-list-skeleton-74266bb64ed2.js";
import {
  i as he,
  n as q,
  r as J,
  t as ge,
} from "./page-content-item-f3fc365ab070.js";
function _e(e) {
  let r = (0, ve.c)(15),
    {
      page: o,
      expansion: s,
      knownChildrenByParent: l,
      renderPage: u,
      ancestors: f,
      showSource: p,
      showSharedBy: h,
      showSize: g,
    } = e,
    _ = f === void 0 ? [] : f,
    v = p !== void 0 && p,
    S = h !== void 0 && h,
    C = g !== void 0 && g,
    w = x(t),
    T = c(),
    { defer_child_checks: E } = O(se),
    D = O(k),
    A = O(ne),
    j = O(b),
    M = `node` in o ? o.node.id : o.page_id,
    N = `node` in o ? o.node.name : o.title,
    te = M === s.rootPageId,
    P = JSON.stringify([..._, M]),
    F = !te && (s.overrides[P] ?? !1),
    re = l.get(M),
    I;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = { enabled: !1 }), (r[0] = I))
    : (I = r[0]);
  let { data: ae, isPending: oe, isError: L, error: R } = d(de, M, I),
    ce = d(ue, M),
    z;
  r[1] === R
    ? (z = r[2])
    : ((z = R instanceof y && [403, 404, 410].includes(R.status)),
      (r[1] = R),
      (r[2] = z));
  let le = z,
    fe = _.length,
    B = ee({
      pageId: M,
      data: ae,
      error: R,
      partial: ce,
      knownChildren: re,
      sitePagesEnabled: D,
      excludedPageIds: s.excludedPageIds,
      ancestors: _,
    }),
    V =
      !te &&
      !le &&
      (B.length > 0 ||
        ((`node` in o || o.has_children !== !1) && (ae == null || L))),
    H =
      V &&
      (E ||
        B.length > 0 ||
        (!(`node` in o) && o.has_children === !0) ||
        F ||
        L),
    U = F && H,
    W;
  r[3] === U ? (W = r[4]) : ((W = { enabled: U }), (r[3] = U), (r[4] = W));
  let { refetch: pe } = d(de, M, W),
    G =
      (E
        ? !(`node` in o) && _.length === 0 && o.has_children === !0
        : _.length === 0 || `node` in o || o.has_children == null) &&
      !F &&
      V &&
      (`node` in o || (o.access.can_read && o.deleted_at == null)),
    K;
  r[5] !== A || r[6] !== M || r[7] !== G || r[8] !== w || r[9] !== j
    ? ((K = (e) =>
        e != null && G ? ie(w, M, e, { accountId: A, userId: j }) : void 0),
      (r[5] = A),
      (r[6] = M),
      (r[7] = G),
      (r[8] = w),
      (r[9] = j),
      (r[10] = K))
    : (K = r[10]);
  let he = K,
    q;
  r[11] !== F || r[12] !== T || r[13] !== N
    ? ((q = F
        ? T.formatMessage(
            {
              id: `space.pageTree.collapse`,
              defaultMessage: `Collapse {title}`,
              description: `Hide child rows of the named Page in the Space list`,
            },
            { title: N ?? `` },
          )
        : T.formatMessage(
            {
              id: `space.pageTree.expand`,
              defaultMessage: `Expand {title}`,
              description: `Show child rows of the named Page in the Space list`,
            },
            { title: N ?? `` },
          )),
      (r[11] = F),
      (r[12] = T),
      (r[13] = N),
      (r[14] = q))
    : (q = r[14]);
  let J = q,
    ge = {
      depth: fe,
      expanded: F,
      onToggle: V ? (e) => s.onToggle(P, e) : void 0,
      disclosure: H
        ? (0, Y.jsx)(i, {
            className: `relative before:absolute before:-inset-1.5 before:content-['']`,
            color: `disclosure`,
            size: `inline`,
            radius: `small`,
            uniform: !0,
            "aria-label": J,
            title: J,
            "aria-expanded": F,
            onClick: (e) => {
              (e.stopPropagation(), s.onToggle(P, !F));
            },
            children: (0, Y.jsx)(m, {
              className: n(`text-secondary`, F && `rotate-90`),
            }),
          })
        : void 0,
    };
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`div`, {
        ref: he,
        role: `presentation`,
        "data-library-item": !0,
        children: u(o, ge),
      }),
      F && H
        ? (0, Y.jsxs)(Y.Fragment, {
            children: [
              B.map((e) =>
                (0, Y.jsx)(
                  _e,
                  {
                    page: e,
                    expansion: s,
                    knownChildrenByParent: l,
                    renderPage: u,
                    ancestors: [..._, M],
                    showSource: v,
                    showSharedBy: S,
                    showSize: C,
                  },
                  e.page_id,
                ),
              ),
              oe && B.length === 0
                ? (0, Y.jsx)(me, {
                    rowCount: 1,
                    treeDepth: fe + 1,
                    showSource: v,
                    showSharedBy: S,
                    showSize: C,
                    loadingLabel: (0, Y.jsx)(a, {
                      id: `space.pageTree.loading`,
                      defaultMessage: `Loading subpages…`,
                      description: `Status while child Pages load in a list`,
                    }),
                  })
                : null,
              L && !le
                ? (0, Y.jsxs)(`div`, {
                    className: `flex items-center gap-2 px-row-x py-row-y text-sm text-secondary`,
                    role: `status`,
                    children: [
                      (0, Y.jsx)(a, {
                        id: `space.pageTree.error`,
                        defaultMessage: `Could not load subpages`,
                        description: `Error loading child Pages in the Space list`,
                      }),
                      (0, Y.jsx)(i, {
                        color: `ghost`,
                        size: `compact`,
                        onClick: () => void pe(),
                        children: (0, Y.jsx)(a, {
                          id: `codex.space.page.retry`,
                          defaultMessage: `Try again`,
                          description: `Button that retries loading shared Pages after a failure`,
                        }),
                      }),
                    ],
                  })
                : null,
            ],
          })
        : null,
    ],
  });
}
var ve, Y;
function ye() {
  return (ye = e(() => {
    ((ve = E()),
      l(),
      g(),
      o(),
      S(),
      s(),
      D(),
      K(),
      r(),
      v(),
      oe(),
      T(),
      L(),
      j(),
      M(),
      (Y = h()));
  }))();
}
function be(e) {
  let t = (0, X.c)(43),
    {
      navigation: n,
      pages: r,
      viewMode: i,
      emptyTitle: o,
      emptyState: s,
      spaceRoots: l,
      showSource: u,
      expansion: d,
      reserveDisclosureSpace: f,
      knownChildrenByParent: p,
    } = e,
    m = u === void 0 || u,
    h = c(),
    g = f ?? d != null;
  if (r == null && l == null) return null;
  let _, v;
  t[0] !== d || t[1] !== p || t[2] !== r || t[3] !== i
    ? ((_ =
        d != null && r != null && i === `list`
          ? (p ?? R(r.map(Ce), []).pagesByParentId)
          : void 0),
      (v = new Set(
        _ == null
          ? []
          : [..._].flatMap((e) => {
              let [t, n] = e;
              return t === d?.rootPageId ? [] : n.map(Se);
            }),
      )),
      (t[0] = d),
      (t[1] = p),
      (t[2] = r),
      (t[3] = i),
      (t[4] = _),
      (t[5] = v))
    : ((_ = t[4]), (v = t[5]));
  let y = v,
    b;
  t[6] !== _ ||
  t[7] !== d ||
  t[8] !== n ||
  t[9] !== y ||
  t[10] !== r ||
  t[11] !== g ||
  t[12] !== m ||
  t[13] !== l ||
  t[14] !== i
    ? ((b = [
        ...(l?.map((e) => ({
          id: e.root_page_id,
          content: (0, Z.jsx)(we, {
            navigation: n,
            space: e,
            viewMode: i,
            showSource: m,
            reserveDisclosureSpace: g,
          }),
        })) ?? []),
        ...(r
          ?.filter((e) => {
            let { page: t } = e;
            return !y.has(t.page_id);
          })
          .map((e) => {
            let { page: t, parentSpace: r } = e,
              a;
            return (
              m &&
                (a =
                  r == null ? Ee : (0, Z.jsx)(Te, { navigation: n, space: r })),
              {
                id: t.page_id,
                content:
                  d != null && _ != null
                    ? (0, Z.jsx)(_e, {
                        page: t,
                        showSource: m,
                        expansion: d,
                        knownChildrenByParent: _,
                        renderPage: (e, t) =>
                          (0, Z.jsx)(ge, {
                            navigation: n,
                            page: e,
                            parentSpace: r,
                            viewMode: `list`,
                            libraryPresentation: !0,
                            source: a,
                            tree: t,
                          }),
                      })
                    : (0, Z.jsx)(ge, {
                        navigation: n,
                        page: t,
                        parentSpace: r,
                        viewMode: i,
                        libraryPresentation: !0,
                        reserveDisclosureSpace: g,
                        source: a,
                      }),
              }
            );
          }) ?? []),
      ]),
      (t[6] = _),
      (t[7] = d),
      (t[8] = n),
      (t[9] = y),
      (t[10] = r),
      (t[11] = g),
      (t[12] = m),
      (t[13] = l),
      (t[14] = i),
      (t[15] = b))
    : (b = t[15]);
  let x = b;
  if (x.length === 0) {
    let e;
    t[16] !== s || t[17] !== o
      ? ((e = s ?? (0, Z.jsx)(ce, { layout: `browse`, title: o })),
        (t[16] = s),
        (t[17] = o),
        (t[18] = e))
      : (e = t[18]);
    let n;
    return (
      t[19] === e
        ? (n = t[20])
        : ((n = (0, Z.jsx)(Z.Fragment, { children: e })),
          (t[19] = e),
          (t[20] = n)),
      n
    );
  }
  if (i === `grid`) {
    let e;
    return (
      t[21] === x
        ? (e = t[22])
        : ((e = (0, Z.jsx)(pe, { items: x })), (t[21] = x), (t[22] = e)),
      e
    );
  }
  let S;
  t[23] === h
    ? (S = t[24])
    : ((S = h.formatMessage({
        id: `space.list.pages`,
        defaultMessage: `Pages`,
        description: `Accessible label for the list of Pages on Space home and Personal`,
      })),
      (t[23] = h),
      (t[24] = S));
  let C;
  t[25] === g
    ? (C = t[26])
    : ((C = g ? (0, Z.jsx)(V, { depth: 0 }) : null), (t[25] = g), (t[26] = C));
  let w;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Z.jsx)(a, {
        id: `libraryNext.results.name`,
        defaultMessage: `Name`,
        description: `Library list name column heading`,
      })),
      (t[27] = w))
    : (w = t[27]);
  let T;
  t[28] === C
    ? (T = t[29])
    : ((T = (0, Z.jsxs)(`span`, {
        role: `columnheader`,
        "data-library-column": `name`,
        tabIndex: 0,
        className: `flex min-w-0 flex-1 items-center`,
        children: [C, w],
      })),
      (t[28] = C),
      (t[29] = T));
  let E;
  t[30] === m
    ? (E = t[31])
    : ((E = m
        ? (0, Z.jsx)(`span`, {
            role: `columnheader`,
            "data-library-column": `source`,
            tabIndex: 0,
            className: `hidden w-60 shrink-0 @3xl/library-row:block`,
            children: (0, Z.jsx)(a, {
              id: `libraryNext.results.source`,
              defaultMessage: `Source`,
              description: `Column showing the Space an item belongs to`,
            }),
          })
        : null),
      (t[30] = m),
      (t[31] = E));
  let D, O;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Z.jsx)(`span`, {
        role: `columnheader`,
        "data-library-column": `date`,
        tabIndex: 0,
        className: `hidden w-40 shrink-0 @lg/library-row:block`,
        children: (0, Z.jsx)(a, {
          id: `libraryNext.results.lastActivity`,
          defaultMessage: `Last activity`,
          description: `Library list activity column heading`,
        }),
      })),
      (D = (0, Z.jsx)(`span`, {
        "aria-hidden": `true`,
        className: `w-9 shrink-0 @lg/library-row:w-16`,
      })),
      (t[32] = D),
      (t[33] = O))
    : ((D = t[32]), (O = t[33]));
  let k;
  t[34] !== T || t[35] !== E
    ? ((k = (0, Z.jsxs)(B, { children: [T, E, O, D] })),
      (t[34] = T),
      (t[35] = E),
      (t[36] = k))
    : (k = t[36]);
  let A;
  t[37] === x ? (A = t[38]) : ((A = x.map(xe)), (t[37] = x), (t[38] = A));
  let j;
  return (
    t[39] !== k || t[40] !== A || t[41] !== S
      ? ((j = (0, Z.jsxs)(`div`, {
          className: `-mx-[var(--padding-row-cell-x,var(--padding-row-x))]`,
          role: `grid`,
          tabIndex: -1,
          onKeyDown: W,
          "aria-label": S,
          children: [k, A],
        })),
        (t[39] = k),
        (t[40] = A),
        (t[41] = S),
        (t[42] = j))
      : (j = t[42]),
    j
  );
}
function xe(e) {
  let { id: t, content: n } = e;
  return (0, Z.jsx)(
    `div`,
    { role: `presentation`, "data-library-item": !0, children: n },
    t,
  );
}
function Se(e) {
  return e.page_id;
}
function Ce(e) {
  let { page: t } = e;
  return t;
}
function we(e) {
  let n = (0, X.c)(20),
    {
      navigation: r,
      space: i,
      viewMode: a,
      showSource: o,
      reserveDisclosureSpace: s,
    } = e,
    c = x(t),
    l = _(),
    u = C(),
    f = d(A, i.root_page_id, { enabled: !1 }) ?? i.root_page_metadata,
    p = f == null ? i.symbol : f.symbol,
    m;
  n[0] !== u || n[1] !== l || n[2] !== r || n[3] !== c || n[4] !== i
    ? ((m = () => {
        if (r != null) {
          r.onOpenSpace(i);
          return;
        }
        N(c, l, u, c.get(ne), i.root_page_id);
      }),
      (n[0] = u),
      (n[1] = l),
      (n[2] = r),
      (n[3] = c),
      (n[4] = i),
      (n[5] = m))
    : (m = n[5]);
  let h = m,
    g = i.root_page_metadata?.document_type,
    v;
  n[6] !== r ||
  n[7] !== h ||
  n[8] !== s ||
  n[9] !== o ||
  n[10] !== i ||
  n[11] !== p ||
  n[12] !== a
    ? ((v = (e) => {
        let { icon: t, title: n } = e;
        return a === `grid`
          ? (0, Z.jsx)(U, {
              name: i.name,
              square: !0,
              onOpen: h,
              documentHeader: (0, Z.jsxs)(Z.Fragment, {
                children: [
                  t,
                  (0, Z.jsx)(`span`, { className: `truncate`, children: n }),
                ],
              }),
              children: (0, Z.jsx)(J, {
                iconColor: `file-type`,
                pageId: i.root_page_id,
                title: i.name,
                documentType: i.root_page_metadata?.document_type,
                symbol: p,
              }),
            })
          : (0, Z.jsx)(fe, {
              reserveDisclosureSpace: s,
              name: i.name,
              artwork: t,
              activity: null,
              source: o ? (0, Z.jsx)(Te, { navigation: r, space: i }) : void 0,
              onOpen: h,
            });
      }),
      (n[6] = r),
      (n[7] = h),
      (n[8] = s),
      (n[9] = o),
      (n[10] = i),
      (n[11] = p),
      (n[12] = a),
      (n[13] = v))
    : (v = n[13]);
  let y;
  return (
    n[14] !== i.name ||
    n[15] !== i.root_page_id ||
    n[16] !== p ||
    n[17] !== g ||
    n[18] !== v
      ? ((y = (0, Z.jsx)(te, {
          iconColor: `file-type`,
          pageId: i.root_page_id,
          documentType: g,
          iconSize: 20,
          symbol: p,
          title: i.name,
          children: v,
        })),
        (n[14] = i.name),
        (n[15] = i.root_page_id),
        (n[16] = p),
        (n[17] = g),
        (n[18] = v),
        (n[19] = y))
      : (y = n[19]),
    y
  );
}
function Te(e) {
  let n = (0, X.c)(18),
    { navigation: r, space: i } = e,
    a = x(t),
    o = c(),
    s = _(),
    l = C(),
    u;
  n[0] !== o || n[1] !== i.name
    ? ((u = o.formatMessage(
        {
          id: `space.list.openSpace`,
          defaultMessage: `Open {name} space`,
          description: `Open the Space containing this Page. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        },
        { name: i.name },
      )),
      (n[0] = o),
      (n[1] = i.name),
      (n[2] = u))
    : (u = n[2]);
  let d;
  n[3] !== l || n[4] !== s || n[5] !== r || n[6] !== a || n[7] !== i
    ? ((d = (e) => {
        if ((e.stopPropagation(), r != null)) {
          r.onOpenSpace(i);
          return;
        }
        N(a, s, l, a.get(ne), i.root_page_id);
      }),
      (n[3] = l),
      (n[4] = s),
      (n[5] = r),
      (n[6] = a),
      (n[7] = i),
      (n[8] = d))
    : (d = n[8]);
  let f;
  n[9] === i.id
    ? (f = n[10])
    : ((f = (0, Z.jsx)(z, { spaceId: i.id })), (n[9] = i.id), (n[10] = f));
  let p;
  n[11] === i.name
    ? (p = n[12])
    : ((p = (0, Z.jsx)(`span`, { className: `truncate`, children: i.name })),
      (n[11] = i.name),
      (n[12] = p));
  let m;
  return (
    n[13] !== u || n[14] !== d || n[15] !== f || n[16] !== p
      ? ((m = (0, Z.jsxs)(`button`, {
          className: `relative z-10 flex max-w-full cursor-interaction items-center gap-2 text-start hover:text-default`,
          type: `button`,
          "aria-label": u,
          onClick: d,
          children: [f, p],
        })),
        (n[13] = u),
        (n[14] = d),
        (n[15] = f),
        (n[16] = p),
        (n[17] = m))
      : (m = n[17]),
    m
  );
}
var X, Z, Ee;
function De() {
  return (De = e(() => {
    ((X = E()),
      g(),
      o(),
      u(),
      re(),
      H(),
      G(),
      r(),
      ae(),
      he(),
      P(),
      le(),
      j(),
      F(),
      q(),
      ye(),
      (Z = h()),
      (Ee = `—`));
  }))();
}
function Oe(e) {
  let n = (0, ke.c)(10),
    { pins: r } = e,
    { pages: o, pending: s, failed: c } = r,
    l = x(t),
    u;
  n[0] !== o || n[1] !== s
    ? ((u =
        s && !o.length
          ? (0, Q.jsx)(`div`, {
              role: `status`,
              className: `text-secondary`,
              children: (0, Q.jsx)(a, {
                id: `space.home.loadingPinnedPages`,
                defaultMessage: `Loading pinned pages…`,
                description: `Status while fetching pinned Pages for the Suggested homepage`,
              }),
            })
          : null),
      (n[0] = o),
      (n[1] = s),
      (n[2] = u))
    : (u = n[2]);
  let d;
  n[3] !== c || n[4] !== s || n[5] !== l
    ? ((d = c.length
        ? (0, Q.jsxs)(`div`, {
            role: `status`,
            className: `flex items-center gap-3 text-secondary`,
            children: [
              (0, Q.jsx)(a, {
                id: `space.home.pinnedLoadFailed`,
                defaultMessage: `Some pinned pages could not be loaded`,
                description: `Warning when some pinned Pages could not be fetched`,
              }),
              (0, Q.jsx)(i, {
                color: `ghost`,
                disabled: s,
                onClick: () => {
                  w(c, (e) => l.get(I, e).refetch(), { concurrency: 4 });
                },
                children: (0, Q.jsx)(a, {
                  id: `libraryNext.results.retry`,
                  defaultMessage: `Try again`,
                  description: `Retry fetching Library results`,
                }),
              }),
            ],
          })
        : null),
      (n[3] = c),
      (n[4] = s),
      (n[5] = l),
      (n[6] = d))
    : (d = n[6]);
  let f;
  return (
    n[7] !== u || n[8] !== d
      ? ((f = (0, Q.jsxs)(Q.Fragment, { children: [u, d] })),
        (n[7] = u),
        (n[8] = d),
        (n[9] = f))
      : (f = n[9]),
    f
  );
}
var ke, Q;
function Ae() {
  return (Ae = e(() => {
    ((ke = E()), g(), f(), o(), s(), r(), j(), (Q = h()));
  }))();
}
function je(e) {
  let t = (0, Me.c)(18),
    { pins: n, renderContentItem: r, animate: i } = e,
    o = (0, Ne.useId)(),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(a, {
        id: `space.home.pinnedHeading`,
        defaultMessage: `Pinned`,
        description: `Pinned Pages shown as previews on the Suggested homepage`,
      })),
      (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === o
    ? (c = t[2])
    : ((c = (0, $.jsx)(`h2`, { id: o, className: `sr-only`, children: s })),
      (t[1] = o),
      (t[2] = c));
  let l;
  if (t[3] !== n.pages || t[4] !== r) {
    let e;
    (t[6] === r
      ? (e = t[7])
      : ((e = (e) => ({ id: e.page_id, content: r({ page: e }, `grid`) })),
        (t[6] = r),
        (t[7] = e)),
      (l = n.pages.map(e)),
      (t[3] = n.pages),
      (t[4] = r),
      (t[5] = l));
  } else l = t[5];
  let u;
  t[8] !== i || t[9] !== l
    ? ((u = (0, $.jsx)(pe, { animate: i, items: l })),
      (t[8] = i),
      (t[9] = l),
      (t[10] = u))
    : (u = t[10]);
  let d;
  t[11] === n
    ? (d = t[12])
    : ((d = (0, $.jsx)(Oe, { pins: n })), (t[11] = n), (t[12] = d));
  let f;
  return (
    t[13] !== o || t[14] !== c || t[15] !== u || t[16] !== d
      ? ((f = (0, $.jsxs)(`section`, {
          className: `flex flex-col gap-4`,
          "aria-labelledby": o,
          children: [c, u, d],
        })),
        (t[13] = o),
        (t[14] = c),
        (t[15] = u),
        (t[16] = d),
        (t[17] = f))
      : (f = t[17]),
    f
  );
}
var Me, Ne, $;
function Pe() {
  return (Pe = e(() => {
    ((Me = E()), (Ne = p()), o(), G(), Ae(), ($ = h()));
  }))();
}
export { De as a, Te as i, Pe as n, _e as o, be as r, ye as s, je as t };
//# sourceMappingURL=pinned-pages-5f946d948bde.js.map
