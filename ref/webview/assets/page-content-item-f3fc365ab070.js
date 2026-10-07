const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./thumbnail-7edd19767d05.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./library-item-layout-4b6fd15870ae.js",
      "./library-item-layout-8b55815a7c75.css",
      "./document-baf329830b4f.js",
      "./writing-block-theme-61c0ed2a12ed.js",
      "./writing-block-editor-styles-90146127a9c9.js",
      "./writing-block-editor-styles-4dc32da811e5.css",
      "./preview-e82ba5bea81b.js",
      "./lock-f46fa0889938.js",
      "./layout-239faa7faa69.js",
      "./editor.module-7f2d4f30504f.js",
      "./editor-e25afcab6aa6.css",
      "./preview-384e9f369547.css",
      "./images-70988b9aa940.js",
      "./url-f38c249c7d72.js",
      "./api-7f99260b4d9e.js",
      "./url-2ed28b805c00.css",
      "./page-metadata-9d6290ff2db0.js",
      "./assets-4f7817c757db.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  A7 as n,
  Din as r,
  Ez as i,
  GJt as a,
  Hcn as o,
  KJt as s,
  LE as c,
  M7 as l,
  ME as u,
  Nin as d,
  Oin as f,
  P7t as p,
  PE as m,
  QT as h,
  Qun as g,
  RE as _,
  Rin as v,
  TE as y,
  Ucn as b,
  XT as x,
  Y5t as S,
  _7t as C,
  aC as w,
  cfn as T,
  eln as E,
  f7t as D,
  i7t as O,
  iC as k,
  li as A,
  lkt as j,
  m7t as ee,
  mkt as M,
  n7t as N,
  pz as P,
  rz as F,
  sfn as I,
  ui as L,
  uz as R,
  vtt as z,
  wE as te,
  wz as B,
  y7t as ne,
} from "./app-shared-122c56612a72.js";
import {
  $H as V,
  $ot as re,
  AH as H,
  D5t as ie,
  F5t as ae,
  G8 as oe,
  I$t as se,
  J$t as ce,
  J8 as le,
  Jen as ue,
  K8 as de,
  L$t as U,
  NR as fe,
  PH as W,
  Q7 as pe,
  R5t as me,
  Tz as G,
  W8 as he,
  Y9t as ge,
  ZH as _e,
  aH as K,
  aR as q,
  cR as ve,
  fX as ye,
  iH as be,
  kR as J,
  lR as xe,
  lot as Y,
  nH as Se,
  oR as Ce,
  q$t as we,
  q8 as Te,
  rH as Ee,
  sot as De,
  t9 as Oe,
  uX as ke,
  wz as Ae,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as je,
  n as Me,
  s as Ne,
  t as Pe,
} from "./library-item-layout-4b6fd15870ae.js";
import {
  c as Fe,
  i as Ie,
  o as Le,
  s as Re,
  t as ze,
} from "./library-item-a930294c6ea0.js";
function Be(e) {
  let t = (0, Ue.c)(4),
    { ariaLabel: n, children: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, X.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `px-[var(--padding-row-cell-x,var(--padding-row-x))] py-row-y text-xs text-tertiary`,
        children: (0, X.jsx)(He, {
          name: (0, X.jsx)(d, {
            id: `space.list.columnName`,
            defaultMessage: `Name`,
            description: `Page or file name column`,
          }),
          space: (0, X.jsx)(d, {
            id: `space.list.columnLocation`,
            defaultMessage: `Space`,
            description: `Space or source containing a Page or file. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          }),
          updated: (0, X.jsx)(d, {
            id: `space.list.columnUpdated`,
            defaultMessage: `Updated`,
            description: `Page or file update time column`,
          }),
        }),
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  return (
    t[1] !== n || t[2] !== r
      ? ((a = (0, X.jsxs)(`div`, {
          className: `@container sidebar-navigation`,
          children: [i, (0, X.jsx)(`ul`, { "aria-label": n, children: r })],
        })),
        (t[1] = n),
        (t[2] = r),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function Ve(e) {
  let t = (0, Ue.c)(19),
    {
      ariaLabel: n,
      title: r,
      icon: i,
      space: a,
      updatedAt: o,
      action: s,
      onOpen: c,
    } = e,
    l = n ?? r,
    u;
  t[0] === i
    ? (u = t[1])
    : ((u = (0, X.jsx)(`span`, {
        className: `flex shrink-0 items-center`,
        children: i,
      })),
      (t[0] = i),
      (t[1] = u));
  let d;
  t[2] === r
    ? (d = t[3])
    : ((d = (0, X.jsx)(`span`, { className: `truncate`, children: r })),
      (t[2] = r),
      (t[3] = d));
  let f;
  t[4] !== u || t[5] !== d
    ? ((f = (0, X.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [u, d],
      })),
      (t[4] = u),
      (t[5] = d),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === o
    ? (p = t[8])
    : ((p = o == null ? `—` : (0, X.jsx)(ke, { dateString: o })),
      (t[7] = o),
      (t[8] = p));
  let m;
  t[9] !== s || t[10] !== a || t[11] !== f || t[12] !== p
    ? ((m = (0, X.jsx)(`div`, {
        className: `w-full text-base`,
        children: (0, X.jsx)(He, { name: f, space: a, updated: p, action: s }),
      })),
      (t[9] = s),
      (t[10] = a),
      (t[11] = f),
      (t[12] = p),
      (t[13] = m))
    : (m = t[13]);
  let h;
  return (
    t[14] !== c || t[15] !== l || t[16] !== m || t[17] !== r
      ? ((h = (0, X.jsx)(`li`, {
          children: (0, X.jsx)(pe, {
            density: `row`,
            ariaLabel: l,
            title: r,
            isSelected: !1,
            hasInteractiveContent: !0,
            onSelect: c,
            children: m,
          }),
        })),
        (t[14] = c),
        (t[15] = l),
        (t[16] = m),
        (t[17] = r),
        (t[18] = h))
      : (h = t[18]),
    h
  );
}
function He(e) {
  let t = (0, Ue.c)(13),
    { name: n, space: r, updated: i, action: a } = e,
    o;
  t[0] === n
    ? (o = t[1])
    : ((o = (0, X.jsx)(`div`, { className: `min-w-0 flex-1`, children: n })),
      (t[0] = n),
      (t[1] = o));
  let s;
  t[2] === r
    ? (s = t[3])
    : ((s = (0, X.jsx)(`div`, {
        className: `pointer-events-auto hidden w-1/4 min-w-0 text-secondary @md:block`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = s));
  let c;
  t[4] === i
    ? (c = t[5])
    : ((c = (0, X.jsx)(`div`, {
        className: `hidden w-20 shrink-0 text-secondary @lg:block`,
        children: i,
      })),
      (t[4] = i),
      (t[5] = c));
  let l;
  t[6] === a
    ? (l = t[7])
    : ((l = (0, X.jsx)(`div`, {
        className: `pointer-events-auto flex w-6 shrink-0 justify-end`,
        children: a,
      })),
      (t[6] = a),
      (t[7] = l));
  let u;
  return (
    t[8] !== o || t[9] !== s || t[10] !== c || t[11] !== l
      ? ((u = (0, X.jsxs)(`div`, {
          className: `flex w-full min-w-0 items-center gap-3`,
          children: [o, s, c, l],
        })),
        (t[8] = o),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l),
        (t[12] = u))
      : (u = t[12]),
    u
  );
}
var Ue, X;
function We() {
  return (We = e(() => {
    ((Ue = I()), f(), ye(), Oe(), (X = E()));
  }))();
}
function Ge(e) {
  let t = (0, Je.c)(24),
    {
      pageId: n,
      title: r,
      documentType: a,
      iconColor: o,
      namespace: s,
      symbol: c,
      loadingFallback: l,
    } = e,
    u = ne(R),
    [d, f] = (0, Ye.useState)(null),
    [p, m] = (0, Ye.useState)(null),
    [h, g] = (0, Ye.useState)(!1),
    _,
    v;
  (t[0] === d
    ? ((_ = t[1]), (v = t[2]))
    : ((_ = () => {
        if (d == null) return;
        let e = new IntersectionObserver((e) => m(e.some(qe)));
        return (e.observe(d), () => e.disconnect());
      }),
      (v = [d]),
      (t[0] = d),
      (t[1] = _),
      (t[2] = v)),
    (0, Ye.useEffect)(_, v));
  let y;
  t[3] !== a ||
  t[4] !== o ||
  t[5] !== s ||
  t[6] !== n ||
  t[7] !== c ||
  t[8] !== r
    ? ((y = (0, Z.jsx)(se, {
        iconColor: o,
        pageId: n,
        symbol: c,
        title: r,
        documentType: a,
        namespace: s,
        iconSize: 32,
        iconClassName: `text-3xl`,
        children: Ke,
      })),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = n),
      (t[7] = c),
      (t[8] = r),
      (t[9] = y))
    : (y = t[9]);
  let b = y,
    x;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (e) => {
        g(e != null);
      }),
      (t[10] = x))
    : (x = t[10]);
  let S = x,
    C;
  t[11] !== a || t[12] !== u
    ? ((C = u && i({ document_type: a }) === `page`),
      (t[11] = a),
      (t[12] = u),
      (t[13] = C))
    : (C = t[13]);
  let w = C,
    T = !w && b,
    E;
  t[14] !== b ||
  t[15] !== h ||
  t[16] !== p ||
  t[17] !== l ||
  t[18] !== n ||
  t[19] !== w
    ? ((E =
        w &&
        (p !== !1 || h
          ? (0, Z.jsx)(`div`, {
              className: `absolute inset-0`,
              children: (0, Z.jsx)(Ye.Suspense, {
                fallback: l ?? null,
                children: (0, Z.jsx)(Xe, {
                  pageId: n,
                  fallback: b,
                  contentRef: S,
                  isVisible: p === !0,
                  loadingFallback: l,
                }),
              }),
            })
          : (l ?? null))),
      (t[14] = b),
      (t[15] = h),
      (t[16] = p),
      (t[17] = l),
      (t[18] = n),
      (t[19] = w),
      (t[20] = E))
    : (E = t[20]);
  let D;
  return (
    t[21] !== T || t[22] !== E
      ? ((D = (0, Z.jsxs)(`div`, {
          ref: f,
          "aria-hidden": !0,
          className: `relative min-h-0 w-full flex-1 overflow-hidden`,
          children: [T, E],
        })),
        (t[21] = T),
        (t[22] = E),
        (t[23] = D))
      : (D = t[23]),
    D
  );
}
function Ke(e) {
  let { icon: t } = e;
  return (0, Z.jsx)(Me, { artwork: t });
}
function qe(e) {
  return e.isIntersecting;
}
var Je, Ye, Z, Xe;
function Ze() {
  return (Ze = e(() => {
    ((Je = I()),
      D(),
      (Ye = T()),
      te(),
      Ne(),
      B(),
      F(),
      U(),
      (Z = E()),
      t(),
      (Xe = y(
        async () =>
          (
            await g(
              async () => {
                let { PageThumbnailPreview: e } = await import(
                  `./thumbnail-7edd19767d05.js`
                );
                return { PageThumbnailPreview: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23,
              ]),
              import.meta.url,
            )
          ).PageThumbnailPreview,
        { suspendToParent: !0, errorFallback: null },
      )));
  }))();
}
function Qe(e) {
  let t = (0, et.c)(17),
    { children: n, page: r, title: a, documentType: o } = e,
    s = ne(ue),
    c = ne(j),
    l = typeof r == `string` ? r : r.page_id,
    u;
  t[0] !== s || t[1] !== l || t[2] !== c
    ? ((u = JSON.stringify([s, c, l])),
      (t[0] = s),
      (t[1] = l),
      (t[2] = c),
      (t[3] = u))
    : (u = t[3]);
  let d = a ?? (typeof r == `string` ? `` : (r.title ?? ``)),
    f;
  t[4] !== o || t[5] !== r
    ? ((f = o == null && typeof r != `string` ? r : { document_type: o }),
      (t[4] = o),
      (t[5] = r),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === f ? (p = t[8]) : ((p = i(f)), (t[7] = f), (t[8] = p));
  let m;
  return (
    t[9] !== s ||
    t[10] !== n ||
    t[11] !== l ||
    t[12] !== u ||
    t[13] !== d ||
    t[14] !== p ||
    t[15] !== c
      ? ((m = (0, Q.jsx)(
          $e,
          {
            accountId: s,
            userId: c,
            pageId: l,
            title: d,
            documentType: p,
            children: n,
          },
          u,
        )),
        (t[9] = s),
        (t[10] = n),
        (t[11] = l),
        (t[12] = u),
        (t[13] = d),
        (t[14] = p),
        (t[15] = c),
        (t[16] = m))
      : (m = t[16]),
    m
  );
}
function $e(e) {
  let t = (0, et.c)(50),
    {
      children: n,
      accountId: r,
      userId: o,
      pageId: s,
      title: c,
      documentType: l,
    } = e,
    u = ee(a),
    [d, f] = (0, tt.useState)(!1),
    [p, m] = (0, tt.useState)(null),
    h = p != null,
    g;
  t[0] === h ? (g = t[1]) : ((g = { enabled: h }), (t[0] = h), (t[1] = g));
  let _ = C(V, p?.page ?? s, g),
    v;
  t[2] !== r || t[3] !== d || t[4] !== s || t[5] !== u || t[6] !== o
    ? ((v = () => {
        d || K(u, s, r, o, `intent`)?.();
      }),
      (t[2] = r),
      (t[3] = d),
      (t[4] = s),
      (t[5] = u),
      (t[6] = o),
      (t[7] = v))
    : (v = t[7]);
  let y = v,
    b;
  t[8] === u
    ? (b = t[9])
    : ((b = (e) =>
        e == null
          ? []
          : ve({
              scope: u,
              page: e,
              pageId: e.page_id,
              title: e.title ?? ``,
              kind: `page`,
              canCreatePage: !1,
              isPinned: u.get(ge).includes(e.page_id),
              onTogglePinned: () =>
                ae(u, e.page_id, !u.get(ge).includes(e.page_id)),
              onArchive:
                H(e) && u.get(V, e) !== `request_changes`
                  ? () => {
                      u.get(V, e) !== `request_changes` &&
                        m({ kind: `archive`, page: e });
                    }
                  : void 0,
              onShare:
                e.access.can_share === !0 && u.get(V, e) !== `request_changes`
                  ? () => {
                      u.get(V, e) !== `request_changes` &&
                        m({ kind: `share`, page: e });
                    }
                  : void 0,
            })),
      (t[8] = u),
      (t[9] = b));
  let x = b,
    S;
  t[10] !== r || t[11] !== x || t[12] !== s || t[13] !== u || t[14] !== o
    ? ((S = () => {
        let e = Ee(u, s, r, o);
        return e == null ? Se(u, s, r, o).then(x) : x(e);
      }),
      (t[10] = r),
      (t[11] = x),
      (t[12] = s),
      (t[13] = u),
      (t[14] = o),
      (t[15] = S))
    : (S = t[15]);
  let w = S,
    T;
  t[16] !== r || t[17] !== s || t[18] !== u || t[19] !== o
    ? ((T = (e) => {
        let t = e?.ownerDocument.defaultView?.IntersectionObserver;
        if (e == null || t == null) return;
        let n,
          i = new t((e) => {
            let [t] = e;
            (n?.(),
              (n = t?.isIntersecting
                ? u.watch((e) => {
                    let { get: t } = e;
                    if (t(P) && t(ue) === r && t(j) === o)
                      return K(u, s, r, o, `visible`);
                  })
                : void 0));
          });
        return (
          i.observe(e),
          () => {
            (i.disconnect(), n?.());
          }
        );
      }),
      (t[16] = r),
      (t[17] = s),
      (t[18] = u),
      (t[19] = o),
      (t[20] = T))
    : (T = t[20]);
  let E = T,
    D,
    O;
  t[21] === y
    ? ((D = t[22]), (O = t[23]))
    : ((D = (e) => {
        e.pointerType !== `touch` &&
          e.target instanceof Node &&
          e.currentTarget.contains(e.target) &&
          y();
      }),
      (O = (e) => {
        e.currentTarget.contains(e.target) && y();
      }),
      (t[21] = y),
      (t[22] = D),
      (t[23] = O));
  let A;
  t[24] !== l || t[25] !== w || t[26] !== d || t[27] !== E || t[28] !== c
    ? ((A = (0, Q.jsx)(q, {
        ref: E,
        libraryPresentation: !0,
        documentType: l,
        getItems: w,
        kind: `page`,
        loadingMessage: nt.loading,
        onOpenChange: f,
        open: d,
        title: c,
      })),
      (t[24] = l),
      (t[25] = w),
      (t[26] = d),
      (t[27] = E),
      (t[28] = c),
      (t[29] = A))
    : (A = t[29]);
  let M;
  t[30] !== n || t[31] !== A
    ? ((M = n(A)), (t[30] = n), (t[31] = A), (t[32] = M))
    : (M = t[32]);
  let N;
  t[33] !== M || t[34] !== D || t[35] !== O
    ? ((N = (0, Q.jsx)(`div`, {
        className: `contents`,
        onPointerEnter: D,
        onFocusCapture: O,
        children: M,
      })),
      (t[33] = M),
      (t[34] = D),
      (t[35] = O),
      (t[36] = N))
    : (N = t[36]);
  let F;
  t[37] !== w || t[38] !== N
    ? ((F = (0, Q.jsx)(k, {
        getItems: w,
        loadingMessage: nt.loading,
        onOpenChange: f,
        children: N,
      })),
      (t[37] = w),
      (t[38] = N),
      (t[39] = F))
    : (F = t[39]);
  let I;
  t[40] !== p || t[41] !== _
    ? ((I =
        p?.kind === `archive` && _ !== `request_changes`
          ? (0, Q.jsx)(Ae, {
              pageId: p.page.page_id,
              pageTitle: p.page.title,
              documentType: i(p.page),
              onClose: () => m(null),
            })
          : null),
      (t[40] = p),
      (t[41] = _),
      (t[42] = I))
    : (I = t[42]);
  let L;
  t[43] !== p || t[44] !== _
    ? ((L =
        p?.kind === `share` &&
        p.page.access.can_share === !0 &&
        _ !== `request_changes`
          ? (0, Q.jsx)(J, { pageId: p.page.page_id, onClose: () => m(null) })
          : null),
      (t[43] = p),
      (t[44] = _),
      (t[45] = L))
    : (L = t[45]);
  let R;
  return (
    t[46] !== F || t[47] !== I || t[48] !== L
      ? ((R = (0, Q.jsxs)(Q.Fragment, { children: [F, I, L] })),
        (t[46] = F),
        (t[47] = I),
        (t[48] = L),
        (t[49] = R))
      : (R = t[49]),
    R
  );
}
var et, tt, Q, nt;
function rt() {
  return (rt = e(() => {
    ((et = I()),
      D(),
      (tt = T()),
      f(),
      M(),
      w(),
      s(),
      B(),
      F(),
      _e(),
      W(),
      G(),
      fe(),
      xe(),
      Ce(),
      ie(),
      be(),
      (Q = E()),
      (nt = r({
        loading: {
          id: `codex.space.page.actions.loading`,
          defaultMessage: `Loading actions…`,
          description: `Disabled menu item while permissions for a Page are loading`,
        },
      })));
  }))();
}
function it(e) {
  let t = (0, st.c)(7),
    n = `node` in e.page ? e.page.node.id : e.page,
    r = `node` in e.page ? e.page.node.name : void 0,
    i = `node` in e.page ? e.page.node.page_metadata?.document_type : void 0,
    a;
  t[0] === e
    ? (a = t[1])
    : ((a = (t) => (0, $.jsx)(at, { ...e, menu: t })), (t[0] = e), (t[1] = a));
  let o;
  return (
    t[2] !== n || t[3] !== r || t[4] !== i || t[5] !== a
      ? ((o = (0, $.jsx)(Qe, {
          page: n,
          title: r,
          documentType: i,
          children: a,
        })),
        (t[2] = n),
        (t[3] = r),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function at(e) {
  let t = (0, st.c)(109),
    {
      navigation: r,
      page: i,
      libraryItem: s,
      parentSpace: f,
      viewMode: p,
      libraryPresentation: m,
      browseLocation: h,
      source: g,
      tree: _,
      reserveDisclosureSpace: y,
      selection: b,
      selected: S,
      selectionActive: w,
      onSelect: T,
      menu: E,
    } = e,
    D = m !== void 0 && m,
    k = ee(a),
    A = v(),
    j = O(),
    M = N(),
    P = ne(ue),
    F = ne(ge),
    I = `node` in i,
    R = I ? i.node.id : i.page_id,
    z = I ? i.node.name : i.title,
    te = I ? (i.node.updated_at ?? i.node.record_creation_time) : i.updated_at,
    B = I ? i.node.page_metadata : i,
    V = B?.document_type,
    H = B?.symbol,
    ie = B != null && `namespace` in B ? B.namespace : void 0,
    ce = C(lt, I && ie === void 0 ? R : null),
    U = I && ie === void 0 ? ce : ie,
    fe;
  t[0] !== P ||
  t[1] !== I ||
  t[2] !== D ||
  t[3] !== M ||
  t[4] !== j ||
  t[5] !== r ||
  t[6] !== R ||
  t[7] !== f ||
  t[8] !== k
    ? ((fe = () => {
        if (r != null) {
          r.onOpenPage(R);
          return;
        }
        f
          ? oe(k, j, M, P, f.root_page_id, R)
          : D || I
            ? j(`/space/${R}`, {
                state: {
                  ...le(M, P, R),
                  sidebarArea: `space`,
                  spaceSidebarAccountId: P,
                },
              })
            : de(j, P, R);
      }),
      (t[0] = P),
      (t[1] = I),
      (t[2] = D),
      (t[3] = M),
      (t[4] = j),
      (t[5] = r),
      (t[6] = R),
      (t[7] = f),
      (t[8] = k),
      (t[9] = fe))
    : (fe = t[9]);
  let W = fe,
    me;
  t[10] !== R || t[11] !== F
    ? ((me = F.includes(R)), (t[10] = R), (t[11] = F), (t[12] = me))
    : (me = t[12]);
  let G = me,
    he;
  t[13] !== A || t[14] !== z || t[15] !== G
    ? ((he = G
        ? A.formatMessage(
            {
              id: `codex.space.sidebar.unpinItem`,
              defaultMessage: `Unpin {title}`,
              description: `Action for unpinning a shared Page or Space named {title} from the sidebar's Pinned section`,
            },
            { title: z ?? `` },
          )
        : A.formatMessage(
            {
              id: `codex.space.sidebar.pinItem`,
              defaultMessage: `Pin {title}`,
              description: `Action for pinning a shared Page or Space named {title} to the sidebar's Pinned section`,
            },
            { title: z ?? `` },
          )),
      (t[13] = A),
      (t[14] = z),
      (t[15] = G),
      (t[16] = he))
    : (he = t[16]);
  let _e = he;
  if (!z?.trim()) {
    let e;
    (t[17] !== A || t[18] !== G
      ? ((e = G
          ? A.formatMessage({
              id: `space.list.unpinUntitledPage`,
              defaultMessage: `Unpin untitled page`,
              description: `Accessible action to unpin a Page with no title`,
            })
          : A.formatMessage({
              id: `space.list.pinUntitledPage`,
              defaultMessage: `Pin untitled page`,
              description: `Accessible action to pin a Page with no title`,
            })),
        (t[17] = A),
        (t[18] = G),
        (t[19] = e))
      : (e = t[19]),
      (_e = e));
  }
  let K;
  t[20] !== R || t[21] !== G || t[22] !== k
    ? ((K = (e) => {
        (e.stopPropagation(), ae(k, R, !G));
      }),
      (t[20] = R),
      (t[21] = G),
      (t[22] = k),
      (t[23] = K))
    : (K = t[23]);
  let q;
  t[24] === G
    ? (q = t[25])
    : ((q = G ? (0, $.jsx)(l, {}) : (0, $.jsx)(n, {})),
      (t[24] = G),
      (t[25] = q));
  let ve;
  t[26] !== _e || t[27] !== G || t[28] !== K || t[29] !== q
    ? ((ve = (0, $.jsx)(u, {
        color: `ghost`,
        size: `actionSm`,
        uniform: !0,
        "aria-label": _e,
        "aria-pressed": G,
        onClick: K,
        children: q,
      })),
      (t[26] = _e),
      (t[27] = G),
      (t[28] = K),
      (t[29] = q),
      (t[30] = ve))
    : (ve = t[30]);
  let ye = ve,
    be;
  t[31] !== E || t[32] !== ye
    ? ((be = (0, $.jsxs)(`span`, {
        className: `inline-flex items-center gap-1`,
        children: [ye, E],
      })),
      (t[31] = E),
      (t[32] = ye),
      (t[33] = be))
    : (be = t[33]);
  let J = be;
  if (D || I) {
    let e = h?.directoryId === `library:collection:shared-with-me`,
      n = I ? i : s,
      r;
    t[34] !== n?.node.is_shared || t[35] !== A
      ? ((r = n?.node.is_shared
          ? (0, $.jsx)(x, {
              tooltipContent: (0, $.jsx)(d, {
                id: `space.page.sharedIndicator`,
                defaultMessage: `Shared`,
                description: `Status beside a Page title indicating that the Page is shared with other people`,
              }),
              children: (0, $.jsx)(`span`, {
                className: `inline-flex items-center`,
                children: (0, $.jsx)(c, {
                  asset: L,
                  className: `shrink-0 text-secondary`,
                  "aria-hidden": !1,
                  "aria-label": A.formatMessage({
                    id: `space.page.sharedIndicator`,
                    defaultMessage: `Shared`,
                    description: `Status beside a Page title indicating that the Page is shared with other people`,
                  }),
                }),
              }),
            })
          : null),
        (t[34] = n?.node.is_shared),
        (t[35] = A),
        (t[36] = r))
      : (r = t[36]);
    let a = r,
      o =
        ((I && h?.tab === `suggested`) ||
          h?.pageCollection === `all` ||
          h?.pageCollection === `owned`) &&
        n?.lastUsedAt !== void 0,
      u;
    t[37] === h
      ? (u = t[38])
      : ((u = h == null ? `modified-relative` : De(h)),
        (t[37] = h),
        (t[38] = u));
    let f = u,
      m = o ? n.lastUsedAt : te,
      v = (I && h?.tab === `suggested`) || o ? `activity` : f,
      C,
      D;
    t[39] !== n || t[40] !== e || t[41] !== m || t[42] !== v
      ? ((C = (0, $.jsx)(Re, { timestamp: m, dateKind: v })),
        e &&
          ((D = n == null ? `—` : (0, $.jsx)(Ie, { entry: n })),
          (C =
            n == null
              ? `—`
              : (0, $.jsx)(ze, { entry: n, dateKind: `shared` }))),
        (t[39] = n),
        (t[40] = e),
        (t[41] = m),
        (t[42] = v),
        (t[43] = C),
        (t[44] = D))
      : ((C = t[43]), (D = t[44]));
    let O = z ?? ``,
      k;
    t[45] !== J ||
    t[46] !== C ||
    t[47] !== h ||
    t[48] !== V ||
    t[49] !== A ||
    t[50] !== E ||
    t[51] !== B ||
    t[52] !== U ||
    t[53] !== T ||
    t[54] !== W ||
    t[55] !== R ||
    t[56] !== G ||
    t[57] !== y ||
    t[58] !== S ||
    t[59] !== b ||
    t[60] !== w ||
    t[61] !== D ||
    t[62] !== a ||
    t[63] !== g ||
    t[64] !== H ||
    t[65] !== _ ||
    t[66] !== p
      ? ((k = (e) => {
          let { icon: t, title: n } = e,
            r =
              n ||
              A.formatMessage({
                id: `codex.space.page.untitledRow`,
                defaultMessage: `Untitled page`,
                description: `Fallback title for a shared Page without a title`,
              });
          return p === `grid`
            ? (0, $.jsx)(Pe, {
                name: r,
                square: !0,
                actions: w ? null : E,
                selection: b,
                selected: S,
                onSelect: T,
                selectionActive: w,
                actionIndicator: G
                  ? (0, $.jsx)(l, {
                      className: `text-secondary`,
                      "aria-label": A.formatMessage({
                        id: `space.home.pinnedPage`,
                        defaultMessage: `Pinned`,
                        description: `Status beside a Page title indicating it is pinned in the sidebar`,
                      }),
                    })
                  : void 0,
                href: `/space/${R}`,
                onOpen: W,
                documentHeader: (0, $.jsxs)($.Fragment, {
                  children: [
                    t,
                    (0, $.jsx)(`span`, { className: `truncate`, children: r }),
                    a,
                  ],
                }),
                children:
                  B == null
                    ? (0, $.jsx)(se, {
                        pageId: R,
                        title: r,
                        namespace: U,
                        iconSize: 32,
                        iconColor: `file-type`,
                        children: ot,
                      })
                    : (0, $.jsx)(Ge, {
                        iconColor: `file-type`,
                        pageId: R,
                        title: r,
                        documentType: V,
                        namespace: U,
                        symbol: H,
                      }),
              })
            : (0, $.jsx)(je, {
                reserveDisclosureSpace: y,
                name: r,
                tree: _,
                artwork: t,
                source: g,
                favoriteMarker: (0, $.jsxs)($.Fragment, {
                  children: [
                    a,
                    G
                      ? (0, $.jsx)(l, {
                          className: `text-secondary`,
                          "aria-label": A.formatMessage({
                            id: `space.home.pinnedPage`,
                            defaultMessage: `Pinned`,
                            description: `Status beside a Page title indicating it is pinned in the sidebar`,
                          }),
                        })
                      : null,
                  ],
                }),
                activity: C,
                sharedBy: D,
                detail: h != null && re(h) ? ct : void 0,
                actions: w ? null : J,
                selection: b,
                selected: S,
                onSelect: T,
                href: `/space/${R}`,
                onOpen: W,
              });
        }),
        (t[45] = J),
        (t[46] = C),
        (t[47] = h),
        (t[48] = V),
        (t[49] = A),
        (t[50] = E),
        (t[51] = B),
        (t[52] = U),
        (t[53] = T),
        (t[54] = W),
        (t[55] = R),
        (t[56] = G),
        (t[57] = y),
        (t[58] = S),
        (t[59] = b),
        (t[60] = w),
        (t[61] = D),
        (t[62] = a),
        (t[63] = g),
        (t[64] = H),
        (t[65] = _),
        (t[66] = p),
        (t[67] = k))
      : (k = t[67]);
    let j;
    return (
      t[68] !== V ||
      t[69] !== U ||
      t[70] !== R ||
      t[71] !== H ||
      t[72] !== O ||
      t[73] !== k
        ? ((j = (0, $.jsx)(se, {
            iconColor: `file-type`,
            pageId: R,
            documentType: V,
            iconSize: 20,
            namespace: U,
            symbol: H,
            title: O,
            children: k,
          })),
          (t[68] = V),
          (t[69] = U),
          (t[70] = R),
          (t[71] = H),
          (t[72] = O),
          (t[73] = k),
          (t[74] = j))
        : (j = t[74]),
      j
    );
  }
  if (p === `grid`) {
    let e = i.title ?? ``,
      n;
    t[75] !== J ||
    t[76] !== A ||
    t[77] !== W ||
    t[78] !== i.title ||
    t[79] !== i.updated_at ||
    t[80] !== f
      ? ((n = (e) => {
          let { icon: t, title: n } = e;
          return (0, $.jsx)(pe, {
            surface: `raised`,
            ariaLabel:
              i.title ||
              A.formatMessage({
                id: `codex.space.page.untitledRow`,
                defaultMessage: `Untitled page`,
                description: `Fallback title for a shared Page without a title`,
              }),
            title: i.title
              ? n
              : (0, $.jsx)(d, {
                  id: `codex.space.page.untitledRow`,
                  defaultMessage: `Untitled page`,
                  description: `Fallback title for a shared Page without a title`,
                }),
            icon: t,
            isSelected: !1,
            hasInteractiveContent: !0,
            onSelect: W,
            rightText: (0, $.jsx)(`span`, {
              className: `pointer-events-auto`,
              children: J,
            }),
            secondLine: (0, $.jsxs)(`span`, {
              className: `flex items-center justify-between gap-2`,
              children: [
                (0, $.jsxs)(`span`, {
                  className: `flex min-w-0 items-center gap-2`,
                  children: [
                    f ? (0, $.jsx)(we, { spaceId: f.id }) : null,
                    (0, $.jsx)(`span`, {
                      className: `truncate`,
                      children:
                        f?.name ??
                        (0, $.jsx)(d, {
                          id: `space.list.personalLocation`,
                          defaultMessage: `Personal`,
                          description: `Location for a Page outside a Space`,
                        }),
                    }),
                  ],
                }),
                (0, $.jsx)(ke, { dateString: i.updated_at }),
              ],
            }),
          });
        }),
        (t[75] = J),
        (t[76] = A),
        (t[77] = W),
        (t[78] = i.title),
        (t[79] = i.updated_at),
        (t[80] = f),
        (t[81] = n))
      : (n = t[81]);
    let r;
    return (
      t[82] !== i.document_type ||
      t[83] !== i.namespace ||
      t[84] !== i.page_id ||
      t[85] !== i.symbol ||
      t[86] !== n ||
      t[87] !== e
        ? ((r = (0, $.jsx)(
            se,
            {
              iconColor: `file-type`,
              pageId: i.page_id,
              documentType: i.document_type,
              namespace: i.namespace,
              symbol: i.symbol,
              title: e,
              children: n,
            },
            i.page_id,
          )),
          (t[82] = i.document_type),
          (t[83] = i.namespace),
          (t[84] = i.page_id),
          (t[85] = i.symbol),
          (t[86] = n),
          (t[87] = e),
          (t[88] = r))
        : (r = t[88]),
      r
    );
  }
  let xe = i.title ?? ``,
    Y;
  t[89] !== P ||
  t[90] !== J ||
  t[91] !== A ||
  t[92] !== M ||
  t[93] !== j ||
  t[94] !== r ||
  t[95] !== W ||
  t[96] !== i.title ||
  t[97] !== i.updated_at ||
  t[98] !== f ||
  t[99] !== G ||
  t[100] !== k
    ? ((Y = (e) => {
        let { icon: t, title: n } = e;
        return (0, $.jsx)(Ve, {
          ariaLabel: i.title || void 0,
          title: i.title
            ? n
            : A.formatMessage({
                id: `codex.space.page.untitledRow`,
                defaultMessage: `Untitled page`,
                description: `Fallback title for a shared Page without a title`,
              }),
          icon: t,
          onOpen: W,
          updatedAt: i.updated_at,
          space: f
            ? (0, $.jsxs)(`button`, {
                className: `flex max-w-full cursor-interaction items-center gap-2 text-start hover:text-default`,
                type: `button`,
                "aria-label": A.formatMessage(
                  {
                    id: `space.list.openSpace`,
                    defaultMessage: `Open {name} space`,
                    description: `Open the Space containing this Page. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  },
                  { name: f.name },
                ),
                onClick: (e) => {
                  if ((e.stopPropagation(), r != null)) {
                    r.onOpenSpace(f);
                    return;
                  }
                  oe(k, j, M, P, f.root_page_id);
                },
                children: [
                  (0, $.jsx)(we, { spaceId: f.id }),
                  (0, $.jsx)(`span`, {
                    className: `truncate`,
                    children: f.name,
                  }),
                ],
              })
            : (0, $.jsx)(d, {
                id: `space.list.personalLocation`,
                defaultMessage: `Personal`,
                description: `Location for a Page outside a Space`,
              }),
          action: (0, $.jsx)(`span`, {
            className: o(
              !G &&
                `opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:opacity-100`,
            ),
            children: J,
          }),
        });
      }),
      (t[89] = P),
      (t[90] = J),
      (t[91] = A),
      (t[92] = M),
      (t[93] = j),
      (t[94] = r),
      (t[95] = W),
      (t[96] = i.title),
      (t[97] = i.updated_at),
      (t[98] = f),
      (t[99] = G),
      (t[100] = k),
      (t[101] = Y))
    : (Y = t[101]);
  let Se;
  return (
    t[102] !== i.document_type ||
    t[103] !== i.namespace ||
    t[104] !== i.page_id ||
    t[105] !== i.symbol ||
    t[106] !== Y ||
    t[107] !== xe
      ? ((Se = (0, $.jsx)(
          se,
          {
            iconColor: `file-type`,
            pageId: i.page_id,
            documentType: i.document_type,
            namespace: i.namespace,
            symbol: i.symbol,
            title: xe,
            children: Y,
          },
          i.page_id,
        )),
        (t[102] = i.document_type),
        (t[103] = i.namespace),
        (t[104] = i.page_id),
        (t[105] = i.symbol),
        (t[106] = Y),
        (t[107] = xe),
        (t[108] = Se))
      : (Se = t[108]),
    Se
  );
}
function ot(e) {
  let { icon: t } = e;
  return (0, $.jsx)(`span`, {
    className: `relative min-h-0 w-full flex-1`,
    children: (0, $.jsx)(Me, { artwork: t }),
  });
}
var st, $, ct, lt;
function ut() {
  return (ut = e(() => {
    ((st = I()),
      A(),
      b(),
      D(),
      f(),
      S(),
      m(),
      ye(),
      _(),
      z(),
      Oe(),
      h(),
      Y(),
      Le(),
      Fe(),
      Ne(),
      s(),
      We(),
      he(),
      Ze(),
      ce(),
      ie(),
      U(),
      rt(),
      Te(),
      ($ = E()),
      (ct = `—`),
      (lt = p(a, (e, { get: t }) =>
        e == null ? void 0 : t(me, e, { enabled: !1 }).data?.metadata.namespace,
      )));
  }))();
}
export { Be as a, Ze as i, ut as n, Ve as o, Ge as r, We as s, it as t };
//# sourceMappingURL=page-content-item-f3fc365ab070.js.map
