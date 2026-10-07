import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  JJt as o,
  KJt as s,
  ME as c,
  Nin as l,
  Oin as u,
  P7t as d,
  PE as f,
  Rin as p,
  Wjt as m,
  Y5t as h,
  _7t as g,
  cfn as _,
  dYt as v,
  eln as y,
  f7t as b,
  i7t as x,
  jjt as S,
  kAt as C,
  kjt as w,
  lkt as T,
  m7t as ee,
  mkt as E,
  n7t as D,
  okt as O,
  qJt as k,
  s7t as A,
  sfn as j,
  uYt as M,
  vYt as te,
  y7t as N,
  z0t as ne,
} from "./app-shared-122c56612a72.js";
import {
  CJ as re,
  D5t as P,
  E7t as ie,
  Jen as ae,
  L5t as F,
  Mqt as I,
  Oot as oe,
  Q5t as L,
  QV as R,
  R5t as se,
  T7t as z,
  X9t as ce,
  XV as B,
  Xot as le,
  Yen as V,
  Z9t as H,
  _en as U,
  ben as W,
  etn as G,
  jqt as K,
  lot as ue,
  ntn as q,
  tot as de,
  ttn as J,
  wJ as Y,
  wen as fe,
  xen as X,
  yen as pe,
} from "./app-initial-69cd8dbddec5.js";
import { n as me, t as he } from "./library-provider-bb814561fa69.js";
import { i as ge, n as _e, r as ve, t as ye } from "./state-4691ce89a42b.js";
import { n as be, r as xe } from "./library-list-skeleton-74266bb64ed2.js";
import {
  a as Se,
  n as Ce,
  t as we,
} from "./library-browse-layout-44c7ded66565.js";
import { n as Te, t as Ee } from "./denied-851d5fb5e0e9.js";
import { r as De, t as Oe } from "./share-button-6ee7eb92b65a.js";
import { n as ke, t as Ae } from "./loading-7b932bf0fc21.js";
import { a as je, i as Me, r as Ne, t as Pe } from "./sharing-1fa7ab97aba6.js";
import { n as Fe, t as Ie } from "./space-appearance-button-afd0186ab8fa.js";
import { n as Le, t as Re } from "./primary-teams-1c6d97d8e1b6.js";
import { n as ze, t as Be } from "./page-content-item-f3fc365ab070.js";
import { n as Ve, t as He } from "./create-menu-1f3dfacb87d2.js";
import { n as Ue, t as We } from "./collection-paint-marker-15e84833f7a7.js";
import {
  a as Ge,
  n as Ke,
  r as qe,
  t as Je,
} from "./pinned-pages-5f946d948bde.js";
function Ye(e) {
  let t = (0, Xe.c)(58),
    { space: n, navigation: i, excludedPageIds: a } = e,
    o = ee(r),
    { pages: s, pending: c, failed: u, failedIds: d } = g(Ze, n.id),
    { data: f, isPending: p, isError: m } = g(se, n.root_page_id),
    h,
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w,
    T,
    E,
    D;
  if (
    t[0] !== a ||
    t[1] !== u ||
    t[2] !== d ||
    t[3] !== m ||
    t[4] !== p ||
    t[5] !== i ||
    t[6] !== s ||
    t[7] !== c ||
    t[8] !== f ||
    t[9] !== o ||
    t[10] !== n.id ||
    t[11] !== n.root_page_id
  ) {
    let e = new Map();
    f != null &&
      !m &&
      f.metadata.access.can_read &&
      f.metadata.deleted_at == null &&
      !a.has(f.metadata.page_id) &&
      e.set(f.metadata.page_id, f.metadata);
    for (let t of s) a.has(t.page_id) || e.set(t.page_id, t);
    D = `flex min-h-0 flex-1 flex-col`;
    let r = !c && !p,
      g = u || m;
    (t[24] !== n.id || t[25] !== n.root_page_id || t[26] !== r || t[27] !== g
      ? ((y = (0, Z.jsx)(We, {
          spaceId: n.id,
          rootPageId: n.root_page_id,
          ready: r,
          failed: g,
        })),
        (t[24] = n.id),
        (t[25] = n.root_page_id),
        (t[26] = r),
        (t[27] = g),
        (t[28] = y))
      : (y = t[28]),
      (_ = ve),
      (x = c || p),
      (S = e.size > 0 || a.size === 0),
      (C = `grid`),
      (w = !0),
      t[29] !== u || t[30] !== m
        ? ((T =
            u || m
              ? (0, Z.jsx)(l, {
                  id: `space.teamHome.pagesError`,
                  defaultMessage: `Could not load all pages`,
                  description: `Error when the team space page list or its scoped search could not finish loading`,
                })
              : void 0),
          (t[29] = u),
          (t[30] = m),
          (t[31] = T))
        : (T = t[31]),
      t[32] !== d || t[33] !== o || t[34] !== n.id || t[35] !== n.root_page_id
        ? ((E = () => {
            (o.get(F, n.id).refetch(), o.get(se, n.root_page_id).refetch());
            for (let e of d) o.get(pe, e).refetch();
          }),
          (t[32] = d),
          (t[33] = o),
          (t[34] = n.id),
          (t[35] = n.root_page_id),
          (t[36] = E))
        : (E = t[36]),
      (h = qe),
      (b = i),
      (v = [...e.values()]),
      (t[0] = a),
      (t[1] = u),
      (t[2] = d),
      (t[3] = m),
      (t[4] = p),
      (t[5] = i),
      (t[6] = s),
      (t[7] = c),
      (t[8] = f),
      (t[9] = o),
      (t[10] = n.id),
      (t[11] = n.root_page_id),
      (t[12] = h),
      (t[13] = _),
      (t[14] = v),
      (t[15] = y),
      (t[16] = b),
      (t[17] = x),
      (t[18] = S),
      (t[19] = C),
      (t[20] = w),
      (t[21] = T),
      (t[22] = E),
      (t[23] = D));
  } else
    ((h = t[12]),
      (_ = t[13]),
      (v = t[14]),
      (y = t[15]),
      (b = t[16]),
      (x = t[17]),
      (S = t[18]),
      (C = t[19]),
      (w = t[20]),
      (T = t[21]),
      (E = t[22]),
      (D = t[23]));
  let O;
  t[37] !== n || t[38] !== v
    ? ((O = v.map((e) => ({ page: e, parentSpace: n }))),
      (t[37] = n),
      (t[38] = v),
      (t[39] = O))
    : (O = t[39]);
  let k;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(l, {
        id: `space.teamHome.noMatchingPages`,
        defaultMessage: `No matching pages`,
        description: `No Pages in this team space match the search`,
      })),
      (t[40] = k))
    : (k = t[40]);
  let A;
  t[41] !== h || t[42] !== O || t[43] !== b
    ? ((A = (0, Z.jsx)(h, {
        navigation: b,
        pages: O,
        viewMode: `grid`,
        showSource: !1,
        emptyTitle: k,
      })),
      (t[41] = h),
      (t[42] = O),
      (t[43] = b),
      (t[44] = A))
    : (A = t[44]);
  let j;
  t[45] !== _ ||
  t[46] !== A ||
  t[47] !== x ||
  t[48] !== S ||
  t[49] !== C ||
  t[50] !== w ||
  t[51] !== T ||
  t[52] !== E
    ? ((j = (0, Z.jsx)(_, {
        loading: x,
        hasData: S,
        viewMode: C,
        squareLoading: w,
        error: T,
        onRetry: E,
        children: A,
      })),
      (t[45] = _),
      (t[46] = A),
      (t[47] = x),
      (t[48] = S),
      (t[49] = C),
      (t[50] = w),
      (t[51] = T),
      (t[52] = E),
      (t[53] = j))
    : (j = t[53]);
  let M;
  return (
    t[54] !== y || t[55] !== j || t[56] !== D
      ? ((M = (0, Z.jsxs)(`div`, { className: D, children: [y, j] })),
        (t[54] = y),
        (t[55] = j),
        (t[56] = D),
        (t[57] = M))
      : (M = t[57]),
    M
  );
}
var Xe, Z, Ze;
function Qe() {
  return (Qe = e(() => {
    ((Xe = j()),
      b(),
      u(),
      ge(),
      s(),
      S(),
      Ge(),
      Ue(),
      U(),
      P(),
      (Z = y()),
      (Ze = d(r, (e, { get: t }) => {
        let n = t(F, e),
          r = new Map(n.data?.pages.items.map((e) => [e.page_id, e])),
          i = [...r.values()],
          a = new Set(),
          o = [],
          s = n.isPending,
          c = 0;
        for (let e of i) {
          if (
            a.has(e.page_id) ||
            !e.access.can_read ||
            e.deleted_at != null ||
            (a.add(e.page_id),
            e.has_children !== !0 || e.page_id === n.data?.space.root_page_id)
          )
            continue;
          let l = t(pe, e.page_id, { enabled: !1 }).isFetching,
            u = t(pe, e.page_id, { enabled: l || c < 6 });
          ((u.isPending || u.isFetching) && c++,
            (s ||= u.isPending),
            u.isError && o.push(e.page_id));
          let d =
            u.error instanceof w && [403, 404, 410].includes(u.error.status);
          for (let e of d ? [] : (u.data?.items ?? []))
            e.access.can_read &&
              e.deleted_at == null &&
              (r.set(e.page_id, e), i.push(e));
        }
        return {
          pages: [...r.values()].filter(
            (e) => e.access.can_read && e.deleted_at == null,
          ),
          pending: s,
          failedIds: o,
          failed: n.isError || o.length > 0,
        };
      })));
  }))();
}
function $e(e) {
  let t = (0, it.c)(28),
    { navigation: i, space: a, search: s, viewMode: c, expansion: u } = e,
    d = ee(r),
    f = N(ae),
    p = N(T),
    h = N(O),
    _;
  t[0] !== f || t[1] !== p
    ? ((_ = { accountId: f, userId: p }), (t[0] = f), (t[1] = p), (t[2] = _))
    : (_ = t[2]);
  let v = g(J, _),
    y = N(_e),
    b;
  t[3] === a.id
    ? (b = t[4])
    : ((b = (e) => e.drive_space_id === a.id), (t[3] = a.id), (t[4] = b));
  let x = q({ items: y.pages.filter(b) }, v).items,
    S = new Set(s === `` ? x.map(rt) : []),
    [C, w] = (0, ot.useState)(50),
    E = s !== `` && a.backing_type === `drive`,
    D = !E,
    k;
  t[5] === D ? (k = t[6]) : ((k = { enabled: D }), (t[5] = D), (t[6] = k));
  let { data: A, isPending: j, isError: M, refetch: te } = g(F, a.id, k),
    { data: P, isPending: ie, isError: I, refetch: oe } = g(se, a.root_page_id),
    L = E && f != null,
    R;
  t[7] !== f || t[8] !== h || t[9] !== s || t[10] !== a.id || t[11] !== p
    ? ((R = [...W, f, p, h, a.id, s]),
      (t[7] = f),
      (t[8] = h),
      (t[9] = s),
      (t[10] = a.id),
      (t[11] = p),
      (t[12] = R))
    : (R = t[12]);
  let z;
  t[13] !== f ||
  t[14] !== h ||
  t[15] !== d ||
  t[16] !== s ||
  t[17] !== a.id ||
  t[18] !== p
    ? ((z = (e) => {
        let { pageParam: t, signal: r } = e;
        if (f == null) throw Error(`space_account_unavailable`);
        let i = V(d, f, p, h),
          o = AbortSignal.any([r, i.signal]),
          c = [],
          l = d.get(fe, { accountId: f, userId: p });
        return (
          l.add(c),
          Promise.resolve()
            .then(async () => {
              o.throwIfAborted();
              let e = await ne(
                n.safeGet(`/spaces/{space_id}/pages`, {
                  parameters: {
                    path: { space_id: a.id },
                    query: { query: s, cursor: t || void 0, limit: 50 },
                  },
                  signal: o,
                }),
                o,
              );
              if (
                (o.throwIfAborted(),
                e.items.some((e) => e.drive_space_id !== a.id))
              )
                throw Error(`space_page_membership_mismatch`);
              return {
                ...e,
                items: e.items.flatMap((e) => {
                  let t = e;
                  for (let e of c) {
                    if (t == null) break;
                    t = e(t);
                  }
                  return t == null ? [] : [t];
                }),
              };
            })
            .finally(() => {
              (l.delete(c), i.stop());
            })
        );
      }),
      (t[13] = f),
      (t[14] = h),
      (t[15] = d),
      (t[16] = s),
      (t[17] = a.id),
      (t[18] = p),
      (t[19] = z))
    : (z = t[19]);
  let ce;
  t[20] !== L || t[21] !== R || t[22] !== z
    ? ((ce = {
        enabled: L,
        queryKey: R,
        initialPageParam: ``,
        queryFn: z,
        getNextPageParam: nt,
        retry: !1,
        staleTime: m.THIRTY_SECONDS,
      }),
      (t[20] = L),
      (t[21] = R),
      (t[22] = z),
      (t[23] = ce))
    : (ce = t[23]);
  let {
      data: B,
      isPending: le,
      isError: H,
      refetch: U,
      fetchNextPage: G,
      hasNextPage: K,
      isFetchingNextPage: ue,
    } = o(ce),
    de = E ? B?.pages.flatMap(tt) : A?.pages.items,
    Y = I || (E ? H : M),
    X =
      Y || de == null || P == null
        ? void 0
        : q(
            { items: (0, at.default)([P.metadata, ...de], `page_id`) },
            v,
          ).items.filter(
            (e) =>
              e.deleted_at == null &&
              e.access.can_read &&
              !S.has(e.page_id) &&
              ((E && e.page_id !== a.root_page_id) ||
                (e.title ?? ``).toLocaleLowerCase().includes(s)),
          ),
    pe = ie || (E ? le : j),
    me =
      (c !== `grid` || s !== ``) &&
      (0, Q.jsx)(We, {
        spaceId: a.id,
        rootPageId: a.root_page_id,
        ready: !pe && X != null,
        failed: Y,
      }),
    he =
      S.size > 0
        ? (0, Q.jsx)(Je, {
            pins: {
              pages: x,
              pending: !1,
              failed: y.failed.filter((e) => x.some((t) => t.page_id === e)),
            },
            animate: !1,
            renderContentItem: (e, t) =>
              `page` in e
                ? (0, Q.jsx)(Be, {
                    navigation: i,
                    page: e.page,
                    parentSpace: a,
                    viewMode: t,
                    libraryPresentation: !0,
                  })
                : null,
          })
        : null,
    ge =
      c === `grid` && s === ``
        ? (0, Q.jsx)(Ye, { space: a, navigation: i, excludedPageIds: S })
        : (0, Q.jsx)(ve, {
            loading: !Y && pe && X == null,
            hasData:
              X != null && (X.length > 0 || (S.size === 0 && (!E || !K))),
            viewMode: c,
            squareLoading: !0,
            listLoading: (0, Q.jsx)(be, {}),
            error: Y
              ? (0, Q.jsx)(l, {
                  id: `space.teamHome.pagesError`,
                  defaultMessage: `Could not load all pages`,
                  description: `Error when the team space page list or its scoped search could not finish loading`,
                })
              : void 0,
            onRetry: () => {
              (oe(), E ? U() : te());
            },
            pagination: (0, Q.jsx)(
              re,
              {
                hasNextPage: E ? K : (X?.length ?? 0) > C,
                isFetchingNextPage: E && ue,
                onLoadNextPage: () => {
                  E ? G() : w(et);
                },
              },
              E ? B?.pages.length : C,
            ),
            children: (0, Q.jsx)(qe, {
              navigation: i,
              expansion: s === `` ? u : void 0,
              showSource: !1,
              pages: X?.slice(0, E ? void 0 : C).map((e) => ({
                page: e,
                parentSpace: a,
              })),
              viewMode: c,
              emptyTitle: (0, Q.jsx)(l, {
                id: `space.teamHome.noMatchingPages`,
                defaultMessage: `No matching pages`,
                description: `No Pages in this team space match the search`,
              }),
            }),
          }),
    ye;
  return (
    t[24] !== me || t[25] !== he || t[26] !== ge
      ? ((ye = (0, Q.jsxs)(`div`, {
          className: `flex min-h-0 flex-1 flex-col gap-8 pt-2`,
          children: [me, he, ge],
        })),
        (t[24] = me),
        (t[25] = he),
        (t[26] = ge),
        (t[27] = ye))
      : (ye = t[27]),
    ye
  );
}
function et(e) {
  return e + 50;
}
function tt(e) {
  return e.items;
}
function nt(e) {
  return e.next_cursor ?? void 0;
}
function rt(e) {
  return e.page_id;
}
var it, at, ot, Q;
function st() {
  return (st = e(() => {
    ((it = j()),
      k(),
      (at = t(C(), 1)),
      b(),
      te(),
      (ot = _()),
      u(),
      E(),
      a(),
      Y(),
      xe(),
      ge(),
      s(),
      i(),
      G(),
      ze(),
      Ge(),
      Ke(),
      ye(),
      Ue(),
      X(),
      P(),
      Qe(),
      (Q = y()));
  }))();
}
function ct(e) {
  let t = (0, dt.c)(7),
    { isActive: n, spaceId: r, isVisible: i, navigation: a } = e,
    o = n === void 0 || n,
    s = i === void 0 || i,
    c = N(ae),
    l = N(T),
    u = N(O),
    { spaceId: d } = A(),
    f = r ?? d;
  if (c == null || f == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Ae, {})), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let p = `${l}:${c}:${u}:${f}`,
    m;
  return (
    t[1] !== o || t[2] !== s || t[3] !== a || t[4] !== f || t[5] !== p
      ? ((m = (0, $.jsx)(he, {
          embedded: !0,
          children: (0, $.jsx)(
            lt,
            { isActive: o, isVisible: s, navigation: a, spaceId: f },
            p,
          ),
        })),
        (t[1] = o),
        (t[2] = s),
        (t[3] = a),
        (t[4] = f),
        (t[5] = p),
        (t[6] = m))
      : (m = t[6]),
    m
  );
}
function lt(e) {
  let t = (0, dt.c)(34),
    { isActive: n, isVisible: r, navigation: i, spaceId: a } = e,
    o = D(),
    s = N(oe),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { enabled: !1 }), (t[0] = u))
    : (u = t[0]);
  let { data: d } = g(L, a, u),
    f = g(R, a),
    p = f.enabled && r,
    h;
  t[1] !== f || t[2] !== p
    ? ((h = {
        ...f,
        gcTime: m.FIVE_MINUTES,
        staleTime: f.staleTime,
        enabled: p,
      }),
      (t[1] = f),
      (t[2] = p),
      (t[3] = h))
    : (h = t[3]);
  let {
      data: _,
      error: y,
      isError: b,
      isFetchedAfterMount: x,
      refetch: S,
    } = v(h),
    C,
    T;
  (t[4] !== b || t[5] !== r || t[6] !== a
    ? ((C = () => {
        r && b && H.collectionFailed(a);
      }),
      (T = [r, b, a]),
      (t[4] = b),
      (t[5] = r),
      (t[6] = a),
      (t[7] = C),
      (t[8] = T))
    : ((C = t[7]), (T = t[8])),
    (0, ft.useLayoutEffect)(C, T));
  let [ee, E] = (0, ft.useState)(_?.backing_type);
  if ((_ != null && ee !== _.backing_type && E(_.backing_type), !r))
    return null;
  if (y instanceof w && [403, 404, 410].includes(y.status)) {
    let e = i == null,
      n;
    t[9] === a
      ? (n = t[10])
      : ((n = { kind: `space`, id: a }), (t[9] = a), (t[10] = n));
    let r = ee == null ? void 0 : ee === `drive`,
      o;
    t[11] === S
      ? (o = t[12])
      : ((o = () => void S()), (t[11] = S), (t[12] = o));
    let s;
    return (
      t[13] !== e || t[14] !== n || t[15] !== r || t[16] !== o
        ? ((s = (0, $.jsx)(Ee, {
            recoverWorkspace: e,
            target: n,
            canRequestAccess: r,
            onRetry: o,
          })),
          (t[13] = e),
          (t[14] = n),
          (t[15] = r),
          (t[16] = o),
          (t[17] = s))
        : (s = t[17]),
      s
    );
  }
  if (b) {
    let e;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(l, {
          id: `codex.space.openError`,
          defaultMessage: `Could not open space`,
          description: `Error shown when the current account cannot load a Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        })),
        (t[18] = e))
      : (e = t[18]);
    let n;
    t[19] === S
      ? (n = t[20])
      : ((n = () => void S()), (t[19] = S), (t[20] = n));
    let r;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(l, {
          id: `codex.space.page.retry`,
          defaultMessage: `Try again`,
          description: `Button that retries loading shared Pages after a failure`,
        })),
        (t[21] = r))
      : (r = t[21]);
    let i;
    return (
      t[22] === n
        ? (i = t[23])
        : ((i = (0, $.jsx)(K, {
            title: e,
            actions: (0, $.jsx)(c, {
              color: `secondary`,
              onClick: n,
              children: r,
            }),
          })),
          (t[22] = n),
          (t[23] = i)),
      i
    );
  }
  if (_ == null || !x) {
    let e = o.state?.createdSpaceId === a ? (_ ?? d) : void 0,
      n = e?.name,
      r;
    t[24] === e
      ? (r = t[25])
      : ((r =
          e?.symbol?.kind === `icon`
            ? { emoji: e.symbol.value, theme: e.symbol.color }
            : (e?.appearance ?? void 0)),
        (t[24] = e),
        (t[25] = r));
    let i = o.state?.createdSpaceId === a ? `list` : (s.viewMode ?? `list`),
      c;
    return (
      t[26] !== n || t[27] !== r || t[28] !== i
        ? ((c = (0, $.jsx)(Ae, { name: n, appearance: r, viewMode: i })),
          (t[26] = n),
          (t[27] = r),
          (t[28] = i),
          (t[29] = c))
        : (c = t[29]),
      c
    );
  }
  let O;
  return (
    t[30] !== _ || t[31] !== n || t[32] !== i
      ? ((O = (0, $.jsx)(ut, { isActive: n, navigation: i, space: _ })),
        (t[30] = _),
        (t[31] = n),
        (t[32] = i),
        (t[33] = O))
      : (O = t[33]),
    O
  );
}
function ut(e) {
  let t = (0, dt.c)(74),
    { isActive: n, navigation: r, space: i } = e,
    a = n === void 0 || n,
    o = ee(de),
    s = D(),
    c = x(),
    l,
    u;
  (t[0] !== a || t[1] !== o || t[2] !== i.id
    ? ((l = () => {
        if (!a) return;
        let e = () => {
          document.visibilityState === `visible` &&
            document.hasFocus() &&
            ie(o, i.id);
        };
        return (
          e(),
          window.addEventListener(`focus`, e),
          document.addEventListener(`visibilitychange`, e),
          () => {
            (window.removeEventListener(`focus`, e),
              document.removeEventListener(`visibilitychange`, e));
          }
        );
      }),
      (u = [a, o, i.id]),
      (t[0] = a),
      (t[1] = o),
      (t[2] = i.id),
      (t[3] = l),
      (t[4] = u))
    : ((l = t[3]), (u = t[4])),
    (0, ft.useEffect)(l, u));
  let d = p(),
    f = N(ae),
    m = N(T),
    h = N(O),
    _;
  t[5] !== f || t[6] !== h || t[7] !== i.id || t[8] !== m
    ? ((_ = JSON.stringify([m, f, h, i.id])),
      (t[5] = f),
      (t[6] = h),
      (t[7] = i.id),
      (t[8] = m),
      (t[9] = _))
    : (_ = t[9]);
  let v = _,
    [y, b] = (0, ft.useState)(``),
    S = y;
  r ??
    (S =
      s.state?.spaceHomeSearch?.identity === v
        ? s.state.spaceHomeSearch.query
        : ``);
  let C;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { overrides: {} }), (t[10] = C))
    : (C = t[10]);
  let [w, E] = (0, ft.useState)(C),
    k = N(oe),
    A = s.state?.createdSpaceId === i.id ? `list` : (k.viewMode ?? `list`),
    { data: j, isError: M } = g(se, i.root_page_id),
    te =
      !M &&
      j?.metadata.access.can_share === !0 &&
      i.interaction_mode !== `request_changes`,
    ne;
  t[11] !== d || t[12] !== i.name
    ? ((ne = d.formatMessage(
        {
          id: `space.teamHome.search`,
          defaultMessage: `Search in {name}`,
          description: `Search field scoped to the named team space`,
        },
        { name: i.name },
      )),
      (t[11] = d),
      (t[12] = i.name),
      (t[13] = ne))
    : (ne = t[13]);
  let re = ne,
    P;
  t[14] === i.id
    ? (P = t[15])
    : ((P = (0, $.jsx)(Re, { spaceId: i.id })), (t[14] = i.id), (t[15] = P));
  let F;
  t[16] === i
    ? (F = t[17])
    : ((F = (0, $.jsx)(Ie, { space: i })), (t[16] = i), (t[17] = F));
  let I;
  t[18] === i.name
    ? (I = t[19])
    : ((I = (0, $.jsx)(`span`, { className: `truncate`, children: i.name })),
      (t[18] = i.name),
      (t[19] = I));
  let L;
  t[20] !== F || t[21] !== I
    ? ((L = (0, $.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-3`,
        children: [F, I],
      })),
      (t[20] = F),
      (t[21] = I),
      (t[22] = L))
    : (L = t[22]);
  let R;
  t[23] !== s || t[24] !== c || t[25] !== o || t[26] !== i.id
    ? ((R = (e) => {
        (le(o, { viewMode: e }),
          s.state?.createdSpaceId === i.id &&
            c(s, {
              replace: !0,
              preventScrollReset: !0,
              state: { ...s.state, createdSpaceId: void 0 },
            }));
      }),
      (t[23] = s),
      (t[24] = c),
      (t[25] = o),
      (t[26] = i.id),
      (t[27] = R))
    : (R = t[27]);
  let z;
  t[28] !== R || t[29] !== A
    ? ((z = { value: A, onChange: R }), (t[28] = R), (t[29] = A), (t[30] = z))
    : (z = t[30]);
  let ce = S,
    B;
  t[31] !== v || t[32] !== s || t[33] !== c || t[34] !== r
    ? ((B = (e) => {
        if (r != null) {
          b(e);
          return;
        }
        c(s, {
          replace: !0,
          preventScrollReset: !0,
          state: { ...s.state, spaceHomeSearch: { identity: v, query: e } },
        });
      }),
      (t[31] = v),
      (t[32] = s),
      (t[33] = c),
      (t[34] = r),
      (t[35] = B))
    : (B = t[35]);
  let V;
  t[36] === d
    ? (V = t[37])
    : ((V = d.formatMessage({
        id: `space.list.searchPlaceholder`,
        defaultMessage: `Search`,
        description: `Placeholder for the search field on Space home`,
      })),
      (t[36] = d),
      (t[37] = V));
  let H;
  t[38] !== te ||
  t[39] !== d ||
  t[40] !== a ||
  t[41] !== j ||
  t[42] !== M ||
  t[43] !== i
    ? ((H =
        !M && j != null
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(Me, {
                  canShare: te,
                  renderDialog: a,
                  space: i,
                  children: (e) => {
                    let { onShare: t } = e;
                    return t == null
                      ? null
                      : (0, $.jsx)(Oe, {
                          "aria-label": d.formatMessage({
                            id: `space.teamHome.share`,
                            defaultMessage: `Share`,
                            description: `Open the existing sharing dialog for this team space`,
                          }),
                          onClick: t,
                        });
                  },
                }),
                (0, $.jsx)(Pe, { renderDialog: a, spaceId: i.id }),
              ],
            })
          : null),
      (t[38] = te),
      (t[39] = d),
      (t[40] = a),
      (t[41] = j),
      (t[42] = M),
      (t[43] = i),
      (t[44] = H))
    : (H = t[44]);
  let U;
  t[45] === i
    ? (U = t[46])
    : ((U = (0, $.jsx)(He, { space: i })), (t[45] = i), (t[46] = U));
  let W;
  t[47] !== H || t[48] !== U
    ? ((W = (0, $.jsxs)($.Fragment, { children: [H, U] })),
      (t[47] = H),
      (t[48] = U),
      (t[49] = W))
    : (W = t[49]);
  let G;
  t[50] !== S ||
  t[51] !== re ||
  t[52] !== z ||
  t[53] !== B ||
  t[54] !== V ||
  t[55] !== W
    ? ((G = (0, $.jsx)(Ce, {
        fixedSearchWidth: !0,
        viewModeControl: z,
        searchQuery: ce,
        onSearchQueryChange: B,
        searchLabel: re,
        searchPlaceholder: V,
        actions: W,
      })),
      (t[50] = S),
      (t[51] = re),
      (t[52] = z),
      (t[53] = B),
      (t[54] = V),
      (t[55] = W),
      (t[56] = G))
    : (G = t[56]);
  let K;
  t[57] === S
    ? (K = t[58])
    : ((K = S.trim().toLocaleLowerCase()), (t[57] = S), (t[58] = K));
  let ue;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (e, t) =>
        E((n) => ({ ...n, overrides: { ...n.overrides, [e]: t } }))),
      (t[59] = ue))
    : (ue = t[59]);
  let q;
  t[60] !== w || t[61] !== i.root_page_id
    ? ((q = { ...w, rootPageId: i.root_page_id, onToggle: ue }),
      (t[60] = w),
      (t[61] = i.root_page_id),
      (t[62] = q))
    : (q = t[62]);
  let J;
  t[63] !== r || t[64] !== i || t[65] !== K || t[66] !== q || t[67] !== A
    ? ((J = (0, $.jsx)($e, {
        navigation: r,
        space: i,
        search: K,
        viewMode: A,
        expansion: q,
      })),
      (t[63] = r),
      (t[64] = i),
      (t[65] = K),
      (t[66] = q),
      (t[67] = A),
      (t[68] = J))
    : (J = t[68]);
  let Y;
  return (
    t[69] !== L || t[70] !== G || t[71] !== J || t[72] !== P
      ? ((Y = (0, $.jsx)($.Fragment, {
          children: (0, $.jsx)(we, {
            subtitle: P,
            stickyNavigation: !1,
            title: L,
            controls: G,
            children: J,
          }),
        })),
        (t[69] = L),
        (t[70] = G),
        (t[71] = J),
        (t[72] = P),
        (t[73] = Y))
      : (Y = t[73]),
    Y
  );
}
var dt, ft, $;
function pt() {
  return (pt = e(() => {
    ((dt = j()),
      M(),
      b(),
      (ft = _()),
      u(),
      h(),
      E(),
      f(),
      I(),
      ue(),
      me(),
      Se(),
      Le(),
      i(),
      De(),
      S(),
      Te(),
      B(),
      Ne(),
      Ve(),
      ce(),
      z(),
      je(),
      Fe(),
      P(),
      ke(),
      st(),
      ($ = y()));
  }))();
}
pt();
export { ct as TeamSpaceHome };
//# sourceMappingURL=page-481e3f85a3d2.js.map
