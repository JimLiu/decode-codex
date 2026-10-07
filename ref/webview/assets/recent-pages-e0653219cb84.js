import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Rin as s,
  T5 as c,
  _7t as l,
  cfn as u,
  eet as d,
  eln as f,
  f7t as p,
  m7t as m,
  sfn as h,
  vtt as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  CJ as v,
  D5t as y,
  FV as b,
  IV as ee,
  Ju as te,
  Mqt as ne,
  P5t as re,
  X5t as ie,
  Xen as ae,
  Y5t as oe,
  Y9t as se,
  Z5t as ce,
  Zen as le,
  _5t as ue,
  a2t as de,
  c7t as fe,
  jqt as pe,
  k5t as me,
  mln as he,
  o2t as ge,
  qu as _e,
  s7t as ve,
  u7t as ye,
  v5t as be,
  vln as xe,
  wJ as Se,
} from "./app-initial-69cd8dbddec5.js";
import { n as x, t as Ce } from "./space-empty-state-72c16b262f78.js";
import { i as we, n as Te, r as Ee, t as S } from "./state-4691ce89a42b.js";
import { i as C, n as De, r as Oe, t as ke } from "./page-data-fd2cea1980f0.js";
import { n as Ae, t as je } from "./content-grid-6a77e2723c2c.js";
import {
  a as Me,
  n as Ne,
  s as Pe,
  t as Fe,
} from "./page-content-item-f3fc365ab070.js";
import { n as Ie, t as Le } from "./content-section-6431ee05f83b.js";
import { n as Re, r as w } from "./layout-42c0cac5f69e.js";
import {
  a as T,
  n as ze,
  r as Be,
  t as Ve,
} from "./pinned-pages-5f946d948bde.js";
function E(e) {
  let t = (0, He.c)(21),
    { onViewModeChange: n, viewMode: r } = e,
    i = xe(),
    a = s(),
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = a.formatMessage({
        id: `appgenPage.view.list`,
        defaultMessage: `List view`,
        description: `Accessible label for showing Library items in a list`,
      })),
      (t[0] = a),
      (t[1] = o));
  let l = o,
    u;
  t[2] === a
    ? (u = t[3])
    : ((u = a.formatMessage({
        id: `appgenPage.view.grid`,
        defaultMessage: `Grid view`,
        description: `Accessible label for showing Library items in a grid`,
      })),
      (t[2] = a),
      (t[3] = u));
  let f = u,
    p;
  t[4] !== a || t[5] !== i
    ? ((p = i
        ? a.formatMessage({
            id: `appgenPage.view.ariaLabel.space`,
            defaultMessage: `Space view`,
            description: `Accessible label for the Space view selector. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : a.formatMessage({
            id: `appgenPage.view.ariaLabel`,
            defaultMessage: `Library view`,
            description: `Accessible label for the Library view selector`,
          })),
      (t[4] = a),
      (t[5] = i),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, D.jsx)(c, {})), (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] === l
    ? (h = t[9])
    : ((h = { id: `list`, ariaLabel: l, label: m, tooltipContent: l }),
      (t[8] = l),
      (t[9] = h));
  let g;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, D.jsx)(d, {})), (t[10] = g))
    : (g = t[10]);
  let _;
  t[11] === f
    ? (_ = t[12])
    : ((_ = { id: `grid`, ariaLabel: f, label: g, tooltipContent: f }),
      (t[11] = f),
      (t[12] = _));
  let v;
  t[13] !== h || t[14] !== _
    ? ((v = [h, _]), (t[13] = h), (t[14] = _), (t[15] = v))
    : (v = t[15]);
  let y;
  return (
    t[16] !== n || t[17] !== p || t[18] !== v || t[19] !== r
      ? ((y = (0, D.jsx)(_e, {
          ariaLabel: p,
          className: `justify-self-end`,
          options: v,
          selectedId: r,
          size: `toolbar`,
          uniform: !0,
          onSelect: n,
        })),
        (t[16] = n),
        (t[17] = p),
        (t[18] = v),
        (t[19] = r),
        (t[20] = y))
      : (y = t[20]),
    y
  );
}
var He, D;
function Ue() {
  return (Ue = e(() => {
    ((He = h()), a(), g(), te(), he(), (D = f()));
  }))();
}
function We(e) {
  let n = (0, et.c)(86),
    {
      navigation: a,
      searchTerm: o,
      view: c,
      viewMode: u,
      includeSpaceRoots: d,
    } = e,
    f = d !== void 0 && d,
    p = m(t),
    h = s(),
    [g, y] = (0, tt.useState)(nt),
    b;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = {}), (n[0] = b))
    : (b = n[0]);
  let [te, ne] = (0, tt.useState)(b),
    ae = _(ue),
    de = _(be),
    he = _(f ? Oe : De),
    { isFetching: _e, isError: ye, refetch: xe } = _(ce),
    Se = _(oe),
    x = _(ie),
    we = ge(o, 200),
    S = _(le).incremental_discovery && !!o,
    C;
  n[1] === S ? (C = n[2]) : ((C = { enabled: S }), (n[1] = S), (n[2] = C));
  let {
      data: Ae,
      isFetching: Ne,
      isError: Pe,
      isFetchNextPageError: Ie,
      hasNextPage: w,
      fetchNextPage: T,
      refetch: ze,
    } = l(ee, we, C),
    E;
  n[3] === S ? (E = n[4]) : ((E = { enabled: S }), (n[3] = S), (n[4] = E));
  let He = l(ke, we, E),
    { data: D, isLoading: Ue, isError: We, refetch: k } = _(ve),
    rt;
  n[5] === D?.items
    ? (rt = n[6])
    : ((rt = new Set(D?.items.map($e))), (n[5] = D?.items), (n[6] = rt));
  let it = rt,
    A = S
      ? He?.filter((e) => {
          let { page: t } = e;
          return f || !it.has(t.page_id);
        })
      : he,
    at = _(se),
    j = _(f && c === `pages` && !o ? Te : null),
    M = j != null && (j.pages.length > 0 || j.pending || j.failed.length > 0),
    ot;
  n[7] === j?.pages
    ? (ot = n[8])
    : ((ot = new Set(j?.pages.map(Qe))), (n[7] = j?.pages), (n[8] = ot));
  let N = ot,
    P = A?.filter((e) => {
      let { page: t, personal: n } = e;
      return (
        (c !== `personal` || n) &&
        (c !== `pinned` || at.includes(t.page_id)) &&
        !N.has(t.page_id) &&
        (t.title ?? ``).toLocaleLowerCase().includes(o)
      );
    }),
    F =
      f && c === `pages` && u === `list` && !o && P != null
        ? fe(P.map(Ze), [])
        : void 0,
    st = new Set(F?.loosePages.map(Xe)),
    ct =
      F == null
        ? P
        : P?.filter((e) => {
            let { page: t } = e;
            return st.has(t.page_id);
          }),
    I = c === `recent` && !o,
    L = ct?.slice(0, I ? 12 : g),
    lt = new Set(A?.map(Ye)),
    ut = f
      ? D?.items.filter(
          (e) =>
            !lt.has(e.root_page_id) &&
            !N.has(e.root_page_id) &&
            e.name.toLocaleLowerCase().includes(o),
        )
      : void 0,
    R = !!L?.length || !!ut?.length,
    z;
  if (c === `pinned` && o) {
    let e;
    (n[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(i, {
          id: `space.list.noMatchingPinnedPages`,
          defaultMessage: `No matching pinned pages`,
          description: `Empty search result in the Pinned tab of Space, which searches only pages the user has pinned`,
        })),
        (n[9] = e))
      : (e = n[9]),
      (z = e));
  } else if (c === `pinned`) {
    let e;
    (n[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(i, {
          id: `space.list.noPinnedPages`,
          defaultMessage: `No pinned pages yet`,
          description: `Empty state in the Pinned tab of Space when the user has not pinned any pages`,
        })),
        (n[10] = e))
      : (e = n[10]),
      (z = e));
  } else if (o) {
    let e;
    (n[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(i, {
          id: `space.list.noMatchingPersonalPages`,
          defaultMessage: `No matching pages`,
          description: `No personal Pages match the search`,
        })),
        (n[11] = e))
      : (e = n[11]),
      (z = e));
  } else {
    let e;
    (n[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, O.jsx)(i, {
          id: `space.list.noPersonalPages`,
          defaultMessage: `No pages yet`,
          description: `Empty list of Pages outside any Space`,
        })),
        (n[12] = e))
      : (e = n[12]),
      (z = e));
  }
  let B = (S ? Ne || o !== we : _e) || Ue || de,
    V = (S ? Pe : ye) || We || ae,
    H = S ? Ae != null && !w : Se,
    dt;
  n[13] !== H || n[14] !== V || n[15] !== B || n[16] !== o || n[17] !== c
    ? ((dt =
        c === `pages` && !o && H && !B && !V
          ? (0, O.jsx)(Ce, { view: `pages` })
          : void 0),
      (n[13] = H),
      (n[14] = V),
      (n[15] = B),
      (n[16] = o),
      (n[17] = c),
      (n[18] = dt))
    : (dt = n[18]);
  let ft = dt,
    U;
  if (V) {
    let e;
    (n[19] === R
      ? (e = n[20])
      : ((e = R
          ? (0, O.jsx)(i, {
              id: `space.list.partialPagesError`,
              defaultMessage: `Could not load all pages`,
              description: `Warning above usable Pages on Space Home or Personal when a Page source failed and the visible list may be incomplete`,
            })
          : (0, O.jsx)(i, {
              id: `space.list.personalPagesError`,
              defaultMessage: `Could not load pages`,
              description: `Error loading Pages when none are available to show`,
            })),
        (n[19] = R),
        (n[20] = e)),
      (U = e));
  }
  let pt = !I && (ct?.length ?? 0) > g,
    W;
  n[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = () => y(Je)), (n[21] = W))
    : (W = n[21]);
  let G;
  n[22] !== pt || n[23] !== g
    ? ((G = (0, O.jsx)(
        v,
        {
          hasNextPage: pt,
          isFetchingNextPage: !1,
          rootMargin: `200px`,
          onLoadNextPage: W,
        },
        g,
      )),
      (n[22] = pt),
      (n[23] = g),
      (n[24] = G))
    : (G = n[24]);
  let K;
  n[25] !== x ||
  n[26] !== T ||
  n[27] !== I ||
  n[28] !== B ||
  n[29] !== p ||
  n[30] !== w ||
  n[31] !== S
    ? ((K =
        !I && (S ? w : x)
          ? (0, O.jsx)(r, {
              color: `ghost`,
              disabled: B,
              onClick: () => {
                (y(qe), (S ? T() : me(p)).catch(Ke));
              },
              children: (0, O.jsx)(i, {
                id: `space.list.loadMore`,
                defaultMessage: `Load more`,
                description: `Button to load more items in Space`,
              }),
            })
          : null),
      (n[25] = x),
      (n[26] = T),
      (n[27] = I),
      (n[28] = B),
      (n[29] = p),
      (n[30] = w),
      (n[31] = S),
      (n[32] = K))
    : (K = n[32]);
  let mt;
  n[33] !== G || n[34] !== K
    ? ((mt = (0, O.jsxs)(O.Fragment, { children: [G, K] })),
      (n[33] = G),
      (n[34] = K),
      (n[35] = mt))
    : (mt = n[35]);
  let q = mt,
    ht;
  n[36] !== x ||
  n[37] !== T ||
  n[38] !== xe ||
  n[39] !== ze ||
  n[40] !== k ||
  n[41] !== p ||
  n[42] !== Ie ||
  n[43] !== S
    ? ((ht = () => {
        (S ? (Ie ? T() : ze()) : (x ? me(p) : xe()).catch(Ge), k(), re(p));
      }),
      (n[36] = x),
      (n[37] = T),
      (n[38] = xe),
      (n[39] = ze),
      (n[40] = k),
      (n[41] = p),
      (n[42] = Ie),
      (n[43] = S),
      (n[44] = ht))
    : (ht = n[44]);
  let J = ht;
  if (!f) {
    let e = L?.map((e) => {
        let { page: t, parentSpace: n } = e;
        return (0, O.jsx)(
          Fe,
          { navigation: a, page: t, parentSpace: n, viewMode: u },
          t.page_id,
        );
      }),
      t;
    n[45] !== V || n[46] !== U || n[47] !== J
      ? ((t = V
          ? (0, O.jsxs)(`div`, {
              className: `flex items-center gap-2 text-secondary`,
              children: [
                U,
                (0, O.jsx)(r, {
                  color: `ghost`,
                  onClick: J,
                  children: (0, O.jsx)(i, {
                    id: `space.list.retryPersonalPages`,
                    defaultMessage: `Retry pages`,
                    description: `Action to retry loading personal Pages`,
                  }),
                }),
              ],
            })
          : null),
        (n[45] = V),
        (n[46] = U),
        (n[47] = J),
        (n[48] = t))
      : (t = n[48]);
    let o = B && !P?.length ? (0, O.jsx)(Re, {}) : null,
      s =
        P?.length === 0 && H && !B && !V
          ? (ft ?? (0, O.jsx)(pe, { layout: `browse`, title: z }))
          : null,
      c = L?.length && u === `grid` ? (0, O.jsx)(je, { children: e }) : null,
      l =
        L?.length && u === `list`
          ? (0, O.jsx)(Me, {
              ariaLabel: h.formatMessage({
                id: `space.list.pages`,
                defaultMessage: `Pages`,
                description: `Accessible label for the list of Pages on Space home and Personal`,
              }),
              children: e,
            })
          : null,
      d;
    return (
      n[49] !== q ||
      n[50] !== t ||
      n[51] !== o ||
      n[52] !== s ||
      n[53] !== c ||
      n[54] !== l
        ? ((d = (0, O.jsxs)(Le, { children: [t, o, s, c, l, q] })),
          (n[49] = q),
          (n[50] = t),
          (n[51] = o),
          (n[52] = s),
          (n[53] = c),
          (n[54] = l),
          (n[55] = d))
        : (d = n[55]),
      d
    );
  }
  let Y;
  n[56] !== A || n[57] !== M || n[58] !== a || n[59] !== j
    ? ((Y = M
        ? (0, O.jsx)(Ve, {
            pins: j,
            animate: !1,
            renderContentItem: (e, t) =>
              `page` in e
                ? (0, O.jsx)(Fe, {
                    navigation: a,
                    page: e.page,
                    parentSpace: A?.find((t) => {
                      let { page: n } = t;
                      return n.page_id === e.page.page_id;
                    })?.parentSpace,
                    viewMode: t,
                    libraryPresentation: !0,
                  })
                : null,
          })
        : null),
      (n[56] = A),
      (n[57] = M),
      (n[58] = a),
      (n[59] = j),
      (n[60] = Y))
    : (Y = n[60]);
  let gt = B && !R,
    _t = R || (H && !B && !V && P != null),
    X;
  n[61] !== ft ||
  n[62] !== z ||
  n[63] !== te ||
  n[64] !== M ||
  n[65] !== R ||
  n[66] !== a ||
  n[67] !== F ||
  n[68] !== ut ||
  n[69] !== u ||
  n[70] !== L ||
  n[71] !== N
    ? ((X =
        R || !M
          ? (0, O.jsx)(Be, {
              navigation: a,
              pages: L,
              viewMode: u,
              emptyTitle: z,
              emptyState: ft,
              spaceRoots: ut,
              knownChildrenByParent: F?.pagesByParentId,
              reserveDisclosureSpace: !0,
              expansion:
                F == null
                  ? void 0
                  : {
                      overrides: te,
                      excludedPageIds: N,
                      onToggle: (e, t) => ne((n) => ({ ...n, [e]: t })),
                    },
            })
          : null),
      (n[61] = ft),
      (n[62] = z),
      (n[63] = te),
      (n[64] = M),
      (n[65] = R),
      (n[66] = a),
      (n[67] = F),
      (n[68] = ut),
      (n[69] = u),
      (n[70] = L),
      (n[71] = N),
      (n[72] = X))
    : (X = n[72]);
  let Z;
  n[73] !== U ||
  n[74] !== J ||
  n[75] !== gt ||
  n[76] !== _t ||
  n[77] !== X ||
  n[78] !== u
    ? ((Z = (0, O.jsx)(Ee, {
        loading: gt,
        hasData: _t,
        viewMode: u,
        error: U,
        onRetry: J,
        children: X,
      })),
      (n[73] = U),
      (n[74] = J),
      (n[75] = gt),
      (n[76] = _t),
      (n[77] = X),
      (n[78] = u),
      (n[79] = Z))
    : (Z = n[79]);
  let Q;
  n[80] !== q || n[81] !== Z
    ? ((Q = (0, O.jsxs)(Le, { children: [Z, q] })),
      (n[80] = q),
      (n[81] = Z),
      (n[82] = Q))
    : (Q = n[82]);
  let $;
  return (
    n[83] !== Y || n[84] !== Q
      ? (($ = (0, O.jsxs)(`div`, {
          className: `flex min-h-0 flex-1 flex-col gap-8 pt-4`,
          children: [Y, Q],
        })),
        (n[83] = Y),
        (n[84] = Q),
        (n[85] = $))
      : ($ = n[85]),
    $
  );
}
function Ge() {}
function Ke() {}
function qe(e) {
  return e + nt;
}
function Je(e) {
  return e + nt;
}
function Ye(e) {
  let { page: t } = e;
  return t.page_id;
}
function Xe(e) {
  return e.page_id;
}
function Ze(e) {
  let { page: t } = e;
  return t;
}
function Qe(e) {
  return e.page_id;
}
function $e(e) {
  return e.root_page_id;
}
var et, tt, O, nt;
function k() {
  return (k = e(() => {
    ((et = h()),
      p(),
      (tt = u()),
      a(),
      o(),
      Se(),
      ne(),
      we(),
      n(),
      de(),
      ae(),
      Ae(),
      Pe(),
      Ie(),
      w(),
      b(),
      ye(),
      y(),
      Ne(),
      C(),
      T(),
      ze(),
      S(),
      x(),
      (O = f()),
      (nt = 50));
  }))();
}
export { Ue as i, k as n, E as r, We as t };
//# sourceMappingURL=recent-pages-e0653219cb84.js.map
