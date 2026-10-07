const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./setup-3b7fed67371d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./manager-f9d6c05b442c.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./suggestion-card-3aaeb44a2a2d.js",
      "./phone-number-input-8bb61c0f730d.js",
      "./withMetadataArgument-52cb9379cde9.js",
      "./parsePhoneNumber-d60824298d64.js",
      "./formatIncompletePhoneNumber-64e801fcc109.js",
      "./prop-types-1ebacf647ac7.js",
      "./setup-layout-8dc29eda19cd.js",
      "./routing-13b3c62940f3.js",
      "./manager-40ecea3c430e.css",
      "./products-dialog-5a6244881c4f.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $un as n,
  Am as r,
  B5t as i,
  Bvt as a,
  D$ as o,
  FE as s,
  FG as c,
  GJt as l,
  Gvt as u,
  IE as d,
  J7 as f,
  JJt as p,
  KF as m,
  KJt as h,
  LE as g,
  ME as _,
  Nin as v,
  Oin as y,
  P$ as b,
  PE as x,
  PG as S,
  QMt as C,
  QT as w,
  Qun as T,
  RE as E,
  Rin as D,
  TE as O,
  WF as k,
  XT as A,
  Y5t as j,
  _7t as M,
  _Yt as N,
  _x as P,
  bet as ee,
  cC as te,
  cfn as ne,
  d7t as F,
  dYt as re,
  eln as I,
  f7t as ie,
  gYt as ae,
  i7t as oe,
  jjt as se,
  jm as ce,
  kjt as le,
  m7t as L,
  nNt as ue,
  oC as de,
  pC as fe,
  qJt as pe,
  rNt as me,
  s7t as he,
  sfn as R,
  uYt as z,
  vtt as B,
  vx as V,
  wE as H,
  win as ge,
  y7t as U,
} from "./app-shared-122c56612a72.js";
import {
  JHt as W,
  Mqt as G,
  Q7 as K,
  Uz as q,
  Wz as _e,
  XFt as J,
  YFt as ve,
  a9 as ye,
  bX as be,
  d9 as xe,
  e8 as Se,
  f9 as Ce,
  fX as we,
  gtt as Te,
  i9 as Ee,
  jqt as De,
  qHt as Oe,
  s9 as ke,
  t8 as Ae,
  t9 as je,
  uX as Me,
  yX as Ne,
  ytt as Pe,
} from "./app-initial-69cd8dbddec5.js";
import { a as Fe, n as Ie } from "./metadata-5e12b335a2d7.js";
import { n as Le, t as Re } from "./chatgpt-entity-panel-22ba63ae5371.js";
import { n as ze, t as Be } from "./entity-sheet-header-24163a1f2132.js";
import {
  a as Ve,
  d as He,
  f as Ue,
  i as We,
  n as Ge,
  o as Ke,
  r as qe,
  t as Je,
} from "./manager-f9d6c05b442c.js";
import { i as Ye, n as Xe, t as Ze } from "./routing-13b3c62940f3.js";
function Qe(e) {
  let n = (0, $e.c)(43),
    { children: r, action: i } = e,
    a = D(),
    [o, s] = F(),
    c = U(m),
    l = M(t, `2796470471`),
    u = o.get(`tab`) === `products` && l ? `products` : `profiles`,
    d;
  n[0] !== a || n[1] !== u
    ? ((d =
        u === `products`
          ? a.formatMessage({
              id: `businessProfiles.feeds.search`,
              defaultMessage: `Search product feeds`,
              description: `Accessible label for filtering loaded product feeds`,
            })
          : a.formatMessage({
              id: `businessProfiles.list.searchLabel`,
              defaultMessage: `Search businesses`,
              description: `Accessible label for filtering the business selector`,
            })),
      (n[0] = a),
      (n[1] = u),
      (n[2] = d))
    : (d = n[2]);
  let f;
  n[3] === a
    ? (f = n[4])
    : ((f = a.formatMessage({
        id: `businessProfiles.list.searchPlaceholder`,
        defaultMessage: `Search`,
        description: `Placeholder for filtering the business selector`,
      })),
      (n[3] = a),
      (n[4] = f));
  let p;
  n[5] === o ? (p = n[6]) : ((p = o.get(`q`) ?? ``), (n[5] = o), (n[6] = p));
  let h;
  n[7] !== o || n[8] !== s
    ? ((h = (e) => {
        let t = new URLSearchParams(o);
        (t.set(`select`, `1`),
          e === `` ? t.delete(`q`) : t.set(`q`, e),
          s(t, { replace: !0 }));
      }),
      (n[7] = o),
      (n[8] = s),
      (n[9] = h))
    : (h = n[9]);
  let g;
  n[10] !== d || n[11] !== f || n[12] !== p || n[13] !== h
    ? ((g = {
        id: `business-search`,
        inputRole: `searchbox`,
        label: d,
        placeholder: f,
        searchQuery: p,
        onSearchQueryChange: h,
      }),
      (n[10] = d),
      (n[11] = f),
      (n[12] = p),
      (n[13] = h),
      (n[14] = g))
    : (g = n[14]);
  let _ = g,
    y = !c,
    b = c ? `pt-2` : void 0,
    x = c ? `medium` : `default`,
    S = c ? `sticky` : `page`,
    C = c ? void 0 : `text-heading-app font-normal ${He.legacyMobileTitle}`,
    w;
  n[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Y.jsx)(v, {
        id: `businessProfiles.title`,
        defaultMessage: `Business`,
        description: `Title of the Business app`,
      })),
      (n[15] = w))
    : (w = n[15]);
  let T;
  n[16] === C
    ? (T = n[17])
    : ((T = (0, Y.jsx)(`span`, { className: C, children: w })),
      (n[16] = C),
      (n[17] = T));
  let E;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Y.jsx)(v, {
        id: `businessProfiles.browse.subtitle`,
        defaultMessage: `Manage your business profile on ChatGPT`,
        description: `Subtitle for the business profiles and product feeds browser`,
      })),
      (n[18] = E))
    : (E = n[18]);
  let O;
  n[19] !== c || n[20] !== _
    ? ((O = c ? { ..._, variant: `toolbar-compact` } : void 0),
      (n[19] = c),
      (n[20] = _),
      (n[21] = O))
    : (O = n[21]);
  let k;
  n[22] !== i || n[23] !== c || n[24] !== _
    ? ((k = c
        ? i
        : (0, Y.jsxs)(`div`, {
            className: `flex items-center gap-2`,
            children: [
              (0, Y.jsx)(xe, {
                ..._,
                className: `w-60 max-w-full`,
                variant: `toolbar`,
              }),
              i,
            ],
          })),
      (n[22] = i),
      (n[23] = c),
      (n[24] = _),
      (n[25] = k))
    : (k = n[25]);
  let A;
  n[26] !== l || n[27] !== a || n[28] !== o || n[29] !== s || n[30] !== u
    ? ((A = l
        ? (0, Y.jsx)(Ee, {
            inset: !1,
            children: (0, Y.jsx)(q, {
              variant: `filter`,
              ariaLabel: a.formatMessage({
                id: `businessProfiles.browse.tabs`,
                defaultMessage: `Business sections`,
                description: `Accessible label for the business profiles and products tabs`,
              }),
              selectedKey: u,
              tabs: [
                {
                  key: `profiles`,
                  name: (0, Y.jsx)(v, {
                    id: `businessProfiles.browse.profiles`,
                    defaultMessage: `Business profiles`,
                    description: `Tab showing owned business profiles`,
                  }),
                },
                {
                  key: `products`,
                  name: (0, Y.jsx)(v, {
                    id: `businessProfiles.browse.products`,
                    defaultMessage: `Products`,
                    description: `Tab showing the product feeds for owned business profiles`,
                  }),
                },
              ],
              onSelect: (e) => {
                let t = new URLSearchParams(o);
                (t.set(`tab`, e),
                  t.set(`select`, `1`),
                  t.delete(`q`),
                  t.delete(`feed`),
                  t.delete(`profile`),
                  s(t));
              },
            }),
          })
        : null),
      (n[26] = l),
      (n[27] = a),
      (n[28] = o),
      (n[29] = s),
      (n[30] = u),
      (n[31] = A))
    : (A = n[31]);
  let j;
  return (
    n[32] !== r ||
    n[33] !== c ||
    n[34] !== T ||
    n[35] !== O ||
    n[36] !== k ||
    n[37] !== A ||
    n[38] !== y ||
    n[39] !== b ||
    n[40] !== x ||
    n[41] !== S
      ? ((j = (0, Y.jsx)(ye, {
          animateContentLayout: y,
          collapseHeaderOnScroll: c,
          contentClassName: b,
          contentWidth: x,
          expandSearchWhenWrapped: c,
          headerPlacement: S,
          headerVariant: `compact`,
          title: T,
          subtitle: E,
          search: O,
          headerAction: k,
          controls: A,
          children: r,
        })),
        (n[32] = r),
        (n[33] = c),
        (n[34] = T),
        (n[35] = O),
        (n[36] = k),
        (n[37] = A),
        (n[38] = y),
        (n[39] = b),
        (n[40] = x),
        (n[41] = S),
        (n[42] = j))
      : (j = n[42]),
    j
  );
}
var $e, Y;
function et() {
  return (et = e(() => {
    (($e = R()), ie(), y(), j(), Ce(), ke(), _e(), k(), C(), Ue(), (Y = I()));
  }))();
}
var tt;
function nt() {
  return (nt = e(() => {
    tt = `` + new URL(`bag-a72cbe3929d7.png`, import.meta.url).href;
  }))();
}
var rt;
function it() {
  return (it = e(() => {
    rt = `` + new URL(`cap-fe155c845fdb.png`, import.meta.url).href;
  }))();
}
var at;
function ot() {
  return (ot = e(() => {
    at = `` + new URL(`coffee-d38e032c744b.png`, import.meta.url).href;
  }))();
}
var st;
function ct() {
  return (ct = e(() => {
    st = `` + new URL(`keyboard-d120497b9d83.png`, import.meta.url).href;
  }))();
}
var lt;
function ut() {
  return (ut = e(() => {
    lt = `` + new URL(`pillow-f36e0804ef5d.png`, import.meta.url).href;
  }))();
}
var dt;
function ft() {
  return (ft = e(() => {
    dt = `` + new URL(`tag-c43f2c56fe1a.png`, import.meta.url).href;
  }))();
}
var pt;
function mt() {
  return (mt = e(() => {
    pt = `` + new URL(`teddy-a719becc8baa.png`, import.meta.url).href;
  }))();
}
function ht(e) {
  let t = (0, gt.c)(7),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, X.jsx)(`g`, {
        transform: `rotate(-15.195 176.515 109.935)`,
        children: (0, X.jsx)(`image`, {
          href: pt,
          x: `142.7`,
          y: `76.1`,
          width: `67.5`,
          height: `67.5`,
        }),
      })),
      (t[0] = n))
    : (n = t[0]);
  let r;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, X.jsx)(`g`, {
        transform: `rotate(14.805 251.309 138.229)`,
        children: (0, X.jsx)(`image`, {
          href: tt,
          x: `218.9`,
          y: `105.8`,
          width: `64.7`,
          height: `64.7`,
        }),
      })),
      (t[1] = r))
    : (r = t[1]);
  let i;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, X.jsx)(`g`, {
        transform: `rotate(29.805 290.647 73.747)`,
        children: (0, X.jsx)(`image`, {
          href: rt,
          x: `251.4`,
          y: `31.2`,
          width: `70.6`,
          height: `70.6`,
        }),
      })),
      (t[2] = i))
    : (i = t[2]);
  let a;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, X.jsx)(`g`, {
        transform: `rotate(14.805 409.573 75.953)`,
        children: (0, X.jsx)(`image`, {
          href: at,
          x: `373.7`,
          y: `34.3`,
          width: `67.9`,
          height: `67.9`,
        }),
      })),
      (t[3] = a))
    : (a = t[3]);
  let o, s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, X.jsx)(`g`, {
        transform: `rotate(-15.195 454.719 144.279)`,
        children: (0, X.jsx)(`image`, {
          href: lt,
          x: `420.3`,
          y: `109.8`,
          width: `68.2`,
          height: `68.2`,
        }),
      })),
      (s = (0, X.jsx)(`image`, {
        href: st,
        x: `483.5`,
        y: `56.9`,
        width: `74`,
        height: `74`,
      })),
      (t[4] = o),
      (t[5] = s))
    : ((o = t[4]), (s = t[5]));
  let c;
  return (
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (0, X.jsxs)(`svg`, {
          className: `w-full max-w-lg`,
          width: `512`,
          height: `245`,
          viewBox: `120 0 460 220`,
          "aria-hidden": `true`,
          focusable: `false`,
          children: [
            n,
            r,
            i,
            a,
            o,
            s,
            (0, X.jsx)(`g`, {
              transform: `rotate(14.805 351.423 125.083)`,
              children: (0, X.jsx)(`image`, {
                href: dt,
                x: `325`,
                y: `104.2`,
                width: `55.9`,
                height: `55.9`,
              }),
            }),
          ],
        })),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
var gt, X;
function _t() {
  return (_t = e(() => {
    ((gt = R()), nt(), it(), ot(), ct(), ut(), ft(), mt(), (X = I()));
  }))();
}
function vt(e) {
  let t = (0, kt.c)(42),
    {
      accountId: n,
      businesses: r,
      hasMoreBusinesses: i,
      loadingBusinesses: o,
      businessesError: c,
      onLoadBusinesses: l,
    } = e,
    u = D(),
    [d, m] = F(),
    h = N(),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = []), (t[0] = g))
    : (g = t[0]);
  let [y, b] = (0, At.useState)(g),
    x = r.filter(Tt),
    {
      data: S,
      error: C,
      isFetching: w,
      isFetchingNextPage: T,
      isFetchNextPageError: E,
      isFetchedAfterMount: O,
      hasNextPage: k,
      fetchNextPage: A,
      refetch: j,
    } = p({
      queryKey: [`business-profiles`, n, `product-feeds`],
      initialPageParam: jt,
      queryFn: async (e) => {
        let { pageParam: t, signal: r } = e,
          i =
            t.profileId == null
              ? x[0]
              : x.find((e) => e.business_profile_id === t.profileId);
        if (i == null)
          return {
            items: [],
            profileId: t.profileId,
            nextCursor: null,
            accessDenied: !1,
          };
        try {
          let e = await a.safeGet(
            `/shopping/business-profiles/{business_profile_id}/feeds`,
            {
              additionalHeaders: { "ChatGPT-Account-ID": n },
              parameters: {
                path: { business_profile_id: i.business_profile_id },
                query: { limit: 20, cursor: t.cursor },
              },
              expectedErrorStatuses: [401, 403, 404, 409, 429],
              signal: r,
            },
          );
          return {
            items: e.items,
            profileId: i.business_profile_id,
            nextCursor: e.next_cursor,
            accessDenied: !1,
          };
        } catch (e) {
          let t = e;
          if (t instanceof le && [403, 404].includes(t.status))
            return {
              items: [],
              profileId: i.business_profile_id,
              nextCursor: null,
              accessDenied: !0,
            };
          throw t;
        }
      },
      getNextPageParam: (e, t) => {
        if (
          e.nextCursor != null &&
          x.some((t) => t.business_profile_id === e.profileId)
        )
          return { profileId: e.profileId, cursor: e.nextCursor };
        let n = new Set(t.map(wt)),
          r = x.find((e) => !n.has(e.business_profile_id));
        return r == null
          ? void 0
          : { profileId: r.business_profile_id, cursor: null };
      },
      refetchOnMount: `always`,
      staleTime: 0,
      gcTime: 0,
      retry: !1,
    }),
    M;
  t[1] === S?.pages
    ? (M = t[2])
    : ((M = new Set(S?.pages.filter(Ct).map(St))),
      (t[1] = S?.pages),
      (t[2] = M));
  let P = M,
    ne;
  t[3] === P
    ? (ne = t[4])
    : ((ne = (e) => !P.has(e.business_profile_id)), (t[3] = P), (t[4] = ne));
  let re = x.filter(ne),
    I = (d.get(`q`) ?? ``).trim().toLocaleLowerCase(u.locale),
    ie = Array.from(
      new Map([...y, ...(S?.pages.flatMap(xt) ?? [])].map(bt)).values(),
    ).flatMap((e) => {
      let t = re.find((t) => t.business_profile_id === e.business_profile_id);
      return t == null ||
        ![e.display_name, e.feed_id, t.display_name]
          .join(` `)
          .toLocaleLowerCase(u.locale)
          .includes(I)
        ? []
        : [{ feed: e, business: t }];
    }),
    ae;
  t[5] === C
    ? (ae = t[6])
    : ((ae = C instanceof le && [401, 403, 404].includes(C.status)),
      (t[5] = C),
      (t[6] = ae));
  let oe = ae,
    se = re.flatMap((e) => {
      let t = ie.filter(
          (t) => t.business.business_profile_id === e.business_profile_id,
        ),
        n = [];
      for (let e = 0; e < t.length; e += 20) n.push(t.slice(e, e + 20));
      return n;
    }),
    ce = k || i,
    L = d.get(`profile`),
    ue;
  t[7] === d ? (ue = t[8]) : ((ue = d.get(`feed`)), (t[7] = d), (t[8] = ue));
  let fe = ue,
    pe = re.find((e) => e.business_profile_id === L),
    me;
  t[9] === m
    ? (me = t[10])
    : ((me = function (e, t) {
        m({ tab: `products`, profile: e, feed: t, upload: `1` });
      }),
      (t[9] = m),
      (t[10] = me));
  let he = me,
    R = function () {
      let e = re[0];
      e != null &&
        m({ tab: `products`, profile: e.business_profile_id, add: `1` });
    };
  if (L != null && (fe != null || d.get(`add`) === `1`)) {
    let e;
    return (
      t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (e) =>
            b((t) => [...t.filter((t) => t.feed_id !== e.feed_id), e])),
          (t[11] = e))
        : (e = t[11]),
      (0, Z.jsx)(
        Ft,
        {
          accountId: n,
          profileId: L,
          feedId: fe,
          onCreated: e,
          profilePicker:
            fe == null && re.length > 1
              ? (0, Z.jsx)(de, {
                  triggerButton: (0, Z.jsx)(_, {
                    color: `outlineSurface`,
                    "aria-label": u.formatMessage(
                      {
                        id: `businessProfiles.createFeed.selectedProfile`,
                        defaultMessage: `Business profile: {name}`,
                        description: `Accessible name of the profile picker, including the currently selected business name`,
                      },
                      { name: pe?.display_name ?? L },
                    ),
                    children: pe?.display_name ?? L,
                  }),
                  children: re.map((e) =>
                    (0, Z.jsx)(
                      te.Item,
                      {
                        onSelect: () =>
                          m({
                            tab: `products`,
                            profile: e.business_profile_id,
                            add: `1`,
                          }),
                        children: e.display_name,
                      },
                      e.business_profile_id,
                    ),
                  ),
                })
              : void 0,
          onExit: () => {
            (h.invalidateQueries({ queryKey: [`business-profiles`, n, L] }),
              h.invalidateQueries({
                queryKey: [`business-profiles`, n, `product-feeds`],
              }),
              m({ tab: `products` }));
          },
        },
        `${L}:${fe}`,
      )
    );
  }
  let z;
  t[12] === u
    ? (z = t[13])
    : ((z = u.formatMessage({
        id: `businessProfiles.createMenu`,
        defaultMessage: `Create`,
        description: `Open the menu to create a business profile or add products`,
      })),
      (t[12] = u),
      (t[13] = z));
  let B;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, Z.jsx)(f, {})), (t[14] = B))
    : (B = t[14]);
  let V;
  t[15] === z
    ? (V = t[16])
    : ((V = (0, Z.jsx)(_, {
        color: `outline`,
        radius: `full`,
        size: `dialog`,
        uniform: !0,
        "aria-label": z,
        children: B,
      })),
      (t[15] = z),
      (t[16] = V));
  let H;
  t[17] === u
    ? (H = t[18])
    : ((H = u.formatMessage({
        id: `businessProfiles.createProfileUnavailable`,
        defaultMessage: `Find your business on ChatGPT to claim its profile`,
        description: `Profile creation is not available from the Business browse page`,
      })),
      (t[17] = u),
      (t[18] = H));
  let ge;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = (0, Z.jsx)(v, {
        id: `businessProfiles.createProfile`,
        defaultMessage: `Create profile`,
        description: `Menu item for creating a business profile`,
      })),
      (t[19] = ge))
    : (ge = t[19]);
  let U;
  t[20] === H
    ? (U = t[21])
    : ((U = (0, Z.jsx)(te.Item, {
        disabled: !0,
        tooltipText: H,
        children: ge,
      })),
      (t[20] = H),
      (t[21] = U));
  let W;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, Z.jsx)(ee, {})), (t[22] = W))
    : (W = t[22]);
  let G;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, Z.jsx)(v, {
        id: `businessProfiles.feeds.addProducts`,
        defaultMessage: `Add products`,
        description: `Create a product feed and choose how to add products`,
      })),
      (t[23] = G))
    : (G = t[23]);
  let K;
  t[24] !== c ||
  t[25] !== C ||
  t[26] !== A ||
  t[27] !== E ||
  t[28] !== l ||
  t[29] !== j ||
  t[30] !== P
    ? ((K =
        C != null || c || P.size > 0
          ? (0, Z.jsxs)(`div`, {
              role: `alert`,
              className: `flex items-center justify-between gap-4`,
              children: [
                C != null || c
                  ? (0, Z.jsx)(v, {
                      id: `businessProfiles.feeds.loadError`,
                      defaultMessage: `Couldn’t load product feeds`,
                      description: `Error when loading product feeds or their next page`,
                    })
                  : (0, Z.jsx)(v, {
                      id: `businessProfiles.feeds.businessUnavailable`,
                      defaultMessage: `Some businesses are no longer available`,
                      description: `Feed discovery can continue for other businesses after access to a business is revoked`,
                    }),
                (0, Z.jsx)(_, {
                  color: `secondary`,
                  onClick: () => {
                    C != null || !c ? (E ? A() : j()) : l();
                  },
                  children: (0, Z.jsx)(v, {
                    id: `businessProfiles.retry`,
                    defaultMessage: `Try again`,
                    description: `Button to retry loading business profiles`,
                  }),
                }),
              ],
            })
          : null),
      (t[24] = c),
      (t[25] = C),
      (t[26] = A),
      (t[27] = E),
      (t[28] = l),
      (t[29] = j),
      (t[30] = P),
      (t[31] = K))
    : (K = t[31]);
  let q;
  t[32] !== S || t[33] !== oe || t[34] !== C || t[35] !== O || t[36] !== w
    ? ((q =
        !oe && C == null && (S == null || (!O && w))
          ? (0, Z.jsx)(s, {})
          : null),
      (t[32] = S),
      (t[33] = oe),
      (t[34] = C),
      (t[35] = O),
      (t[36] = w),
      (t[37] = q))
    : (q = t[37]);
  let _e =
      !oe && S != null && (O || !w)
        ? (0, Z.jsxs)(Z.Fragment, {
            children: [
              ie != null && ie.length > 0
                ? (0, Z.jsx)(`div`, {
                    className: `overflow-x-auto`,
                    children: (0, Z.jsxs)(`table`, {
                      className: `w-full border-collapse text-start text-sm`,
                      "aria-label": u.formatMessage({
                        id: `businessProfiles.feeds.table`,
                        defaultMessage: `Product feeds`,
                        description: `Accessible name for the product feed table`,
                      }),
                      children: [
                        (0, Z.jsx)(`thead`, {
                          className: `text-xs text-tertiary select-none`,
                          children: (0, Z.jsxs)(`tr`, {
                            children: [
                              (0, Z.jsx)(`th`, {
                                scope: `col`,
                                className: `px-3 py-3 text-start font-normal`,
                                children: (0, Z.jsx)(v, {
                                  id: `businessProfiles.feeds.name`,
                                  defaultMessage: `Product feed`,
                                  description: `Product feed name column`,
                                }),
                              }),
                              (0, Z.jsx)(`th`, {
                                scope: `col`,
                                className: `px-3 py-3 text-start font-normal`,
                                children: (0, Z.jsx)(v, {
                                  id: `businessProfiles.feeds.status`,
                                  defaultMessage: `Status`,
                                  description: `Product feed status column`,
                                }),
                              }),
                              (0, Z.jsx)(`th`, {
                                scope: `col`,
                                className: `px-3 py-3 text-end font-normal`,
                                children: (0, Z.jsx)(v, {
                                  id: `businessProfiles.feeds.count`,
                                  defaultMessage: `Products`,
                                  description: `Number of live products in the feed`,
                                }),
                              }),
                              (0, Z.jsx)(`th`, {
                                scope: `col`,
                                className: `px-3 py-3 text-end font-normal`,
                                children: (0, Z.jsx)(v, {
                                  id: `businessProfiles.feeds.usedBy`,
                                  defaultMessage: `Used by`,
                                  description: `Business profiles associated with the feed`,
                                }),
                              }),
                              (0, Z.jsx)(`th`, {
                                scope: `col`,
                                className: `px-3 py-3 text-end font-normal`,
                                children: (0, Z.jsx)(v, {
                                  id: `businessProfiles.feeds.updated`,
                                  defaultMessage: `Last updated`,
                                  description: `Time of the most recent feed update`,
                                }),
                              }),
                              (0, Z.jsx)(`th`, {
                                scope: `col`,
                                children: (0, Z.jsx)(`span`, {
                                  className: `sr-only`,
                                  children: (0, Z.jsx)(v, {
                                    id: `businessProfiles.feeds.actions`,
                                    defaultMessage: `Actions`,
                                    description: `Product feed row actions`,
                                  }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, Z.jsx)(`tbody`, {
                          children: se.flatMap((e) => {
                            let t = e.map(yt);
                            return e.map((e) => {
                              let { feed: r, business: i } = e;
                              return (0, Z.jsx)(
                                Et,
                                {
                                  accountId: n,
                                  feed: r,
                                  business: i,
                                  summaryFeedIds: t,
                                  onAddProducts: () =>
                                    he(i.business_profile_id, r.feed_id),
                                },
                                r.feed_id,
                              );
                            });
                          }),
                        }),
                      ],
                    }),
                  })
                : (0, Z.jsx)(De, {
                    layout: `page`,
                    illustration: I === `` ? (0, Z.jsx)(ht, {}) : void 0,
                    actions:
                      I === `` && re.length > 0
                        ? (0, Z.jsx)(_, {
                            color: `primary`,
                            size: `beaconAction`,
                            onClick: R,
                            children: (0, Z.jsx)(v, {
                              id: `businessProfiles.feeds.addProducts`,
                              defaultMessage: `Add products`,
                              description: `Create a product feed and choose how to add products`,
                            }),
                          })
                        : void 0,
                    title:
                      I === ``
                        ? (0, Z.jsx)(v, {
                            id: `businessProfiles.feeds.list.empty`,
                            defaultMessage: `Show your products on ChatGPT`,
                            description: `Empty state inviting a business owner to add their first product feed`,
                          })
                        : (0, Z.jsx)(v, {
                            id: `businessProfiles.feeds.noMatches`,
                            defaultMessage: `No matching product feeds`,
                            description: `Empty state when no loaded feeds match the search`,
                          }),
                    description: ce
                      ? (0, Z.jsx)(v, {
                          id: `businessProfiles.feeds.moreAvailable`,
                          defaultMessage: `Load more to continue searching your businesses`,
                          description: `Explains that feed search covers only the loaded businesses and feeds`,
                        })
                      : (0, Z.jsx)(v, {
                          id: `businessProfiles.feeds.emptyDescription`,
                          defaultMessage: `Add your products to one or more business profiles`,
                          description: `Explains which feeds appear in the Products tab`,
                        }),
                  }),
              ce
                ? (0, Z.jsx)(`div`, {
                    className: `flex justify-center`,
                    children: (0, Z.jsx)(_, {
                      color: `secondary`,
                      disabled: T || o,
                      onClick: () => {
                        k ? A() : l();
                      },
                      children: (0, Z.jsx)(v, {
                        id: `businessProfiles.list.loadMore`,
                        defaultMessage: `Load more`,
                        description: `Button to load more business profiles`,
                      }),
                    }),
                  })
                : null,
            ],
          })
        : null,
    J;
  return (
    t[38] !== K || t[39] !== q || t[40] !== _e
      ? ((J = (0, Z.jsxs)(`div`, {
          className: `flex flex-col gap-4`,
          children: [K, q, _e],
        })),
        (t[38] = K),
        (t[39] = q),
        (t[40] = _e),
        (t[41] = J))
      : (J = t[41]),
    (0, Z.jsx)(Qe, {
      action: (0, Z.jsxs)(de, {
        triggerButton: V,
        children: [
          U,
          (0, Z.jsx)(te.Item, {
            leftIcon: W,
            disabled: re.length === 0,
            onSelect: R,
            children: G,
          }),
        ],
      }),
      children: J,
    })
  );
}
function yt(e) {
  let { feed: t } = e;
  return t.feed_id;
}
function bt(e) {
  return [e.feed_id, e];
}
function xt(e) {
  return e.items;
}
function St(e) {
  return e.profileId;
}
function Ct(e) {
  return e.accessDenied;
}
function wt(e) {
  return e.profileId;
}
function Tt(e) {
  return e.relationship === `owner` && e.can_manage;
}
function Et(e) {
  let t = (0, kt.c)(105),
    {
      accountId: n,
      feed: i,
      business: o,
      summaryFeedIds: c,
      onAddProducts: l,
    } = e,
    u = D(),
    [d, f] = (0, At.useState)(!1),
    p,
    m;
  t[0] !== n || t[1] !== o.business_profile_id || t[2] !== i.feed_id
    ? ((p = [`business-profiles`, n, o.business_profile_id, i.feed_id, `runs`]),
      (m = (e) => {
        let { signal: t } = e;
        return Ot(
          () =>
            a.safeGet(`/shopping/feeds/{feed_id}/runs`, {
              additionalHeaders: { "ChatGPT-Account-ID": n },
              parameters: {
                path: { feed_id: i.feed_id },
                query: { business_profile_id: o.business_profile_id },
              },
              expectedErrorStatuses: [401, 403, 404, 409, 429],
              signal: t,
            }),
          t,
        );
      }),
      (t[0] = n),
      (t[1] = o.business_profile_id),
      (t[2] = i.feed_id),
      (t[3] = p),
      (t[4] = m))
    : ((p = t[3]), (m = t[4]));
  let h = !i.archived,
    g;
  t[5] !== p || t[6] !== m || t[7] !== h
    ? ((g = {
        queryKey: p,
        queryFn: m,
        enabled: h,
        staleTime: 3e4,
        gcTime: 0,
        retry: !1,
      }),
      (t[5] = p),
      (t[6] = m),
      (t[7] = h),
      (t[8] = g))
    : (g = t[8]);
  let { data: y, error: b, refetch: x } = re(g),
    S,
    C;
  t[9] !== n || t[10] !== o.business_profile_id || t[11] !== c
    ? ((S = [`business-profiles`, n, o.business_profile_id, `summaries`, c]),
      (C = (e) => {
        let { signal: t } = e;
        return Ot(
          () =>
            a.safeGet(
              `/shopping/business-profiles/{business_profile_id}/feed-summaries`,
              {
                additionalHeaders: { "ChatGPT-Account-ID": n },
                parameters: {
                  path: { business_profile_id: o.business_profile_id },
                  query: { feed_ids: c },
                },
                expectedErrorStatuses: [401, 403, 404, 409, 429],
                signal: t,
              },
            ),
          t,
        );
      }),
      (t[9] = n),
      (t[10] = o.business_profile_id),
      (t[11] = c),
      (t[12] = S),
      (t[13] = C))
    : ((S = t[12]), (C = t[13]));
  let w;
  t[14] === i.feed_id
    ? (w = t[15])
    : ((w = (e) => e.find((e) => e.feed_id === i.feed_id)),
      (t[14] = i.feed_id),
      (t[15] = w));
  let T;
  t[16] !== S || t[17] !== C || t[18] !== w
    ? ((T = {
        queryKey: S,
        queryFn: C,
        select: w,
        staleTime: 3e4,
        gcTime: 0,
        retry: !1,
      }),
      (t[16] = S),
      (t[17] = C),
      (t[18] = w),
      (t[19] = T))
    : (T = t[19]);
  let { data: E, error: O, refetch: k } = re(T),
    j = y?.runs[0],
    M = E?.archived ?? i.archived;
  if ([b, O].some(Dt)) {
    let e;
    return (
      t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(`tr`, {
            children: (0, Z.jsx)(`td`, {
              colSpan: 6,
              className: `px-3 py-4 text-secondary`,
              children: (0, Z.jsx)(v, {
                id: `businessProfiles.feeds.list.unavailable`,
                defaultMessage: `This feed is no longer available`,
                description: `A feed's ownership or access changed while its status was being fetched`,
              }),
            }),
          })),
          (t[20] = e))
        : (e = t[20]),
      e
    );
  }
  let N = j?.status === `processing` || j?.status === `received`,
    P =
      j?.status === `completed` ||
      j?.status === `completed_with_errors` ||
      (j == null && (E?.product_count ?? 0) > 0),
    ee;
  t[21] !== j?.updated_at || t[22] !== E
    ? ((ee =
        j?.updated_at ??
        (E?.latest_run_timestamp_ms == null
          ? null
          : new Date(E.latest_run_timestamp_ms).toISOString())),
      (t[21] = j?.updated_at),
      (t[22] = E),
      (t[23] = ee))
    : (ee = t[23]);
  let ne = ee,
    F;
  if (M) {
    let e;
    (t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(v, {
          id: `businessProfiles.feeds.archived`,
          defaultMessage: `Archived`,
          description: `State of a product feed that cannot accept new uploads`,
        })),
        (t[24] = e))
      : (e = t[24]),
      (F = e));
  } else if (b != null || (j == null && O != null)) {
    let e;
    (t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(v, {
          id: `businessProfiles.feeds.unknown`,
          defaultMessage: `Unavailable`,
          description: `Status could not be loaded`,
        })),
        (t[25] = e))
      : (e = t[25]),
      (F = e));
  } else if (y == null || (j == null && E == null)) {
    let e;
    (t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(s, {})), (t[26] = e))
      : (e = t[26]),
      (F = e));
  } else if (N) {
    let e;
    (t[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(v, {
          id: `businessProfiles.feeds.processing`,
          defaultMessage: `Processing`,
          description: `Feed ingestion is in progress`,
        })),
        (t[27] = e))
      : (e = t[27]),
      (F = e));
  } else if (P) {
    let e;
    (t[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(v, {
          id: `businessProfiles.feeds.active`,
          defaultMessage: `Active`,
          description: `Feed ingestion completed successfully`,
        })),
        (t[28] = e))
      : (e = t[28]),
      (F = e));
  } else if (j?.status === `failed`) {
    let e;
    (t[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(v, {
          id: `businessProfiles.feeds.failed`,
          defaultMessage: `Failed`,
          description: `Feed ingestion failed`,
        })),
        (t[29] = e))
      : (e = t[29]),
      (F = e));
  } else {
    let e;
    (t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(v, {
          id: `businessProfiles.feeds.waiting`,
          defaultMessage: `No products`,
          description: `The feed has no completed product upload`,
        })),
        (t[30] = e))
      : (e = t[30]),
      (F = e));
  }
  let I;
  t[31] === u
    ? (I = t[32])
    : ((I = u.formatMessage({
        id: `businessProfiles.feeds.noValue`,
        defaultMessage: `—`,
        description: `Placeholder for feed details that are unavailable`,
      })),
      (t[31] = u),
      (t[32] = I));
  let ie = I,
    ae;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = () => f(!0)), (t[33] = ae))
    : (ae = t[33]);
  let oe = i.display_name ?? i.feed_id,
    se;
  t[34] === oe
    ? (se = t[35])
    : ((se = (0, Z.jsx)(`td`, {
        className: `w-1/3 px-3 py-3`,
        children: (0, Z.jsx)(`button`, {
          className: `cursor-interaction text-start text-default hover:underline`,
          onClick: ae,
          children: oe,
        }),
      })),
      (t[34] = oe),
      (t[35] = se));
  let ce;
  t[36] === N
    ? (ce = t[37])
    : ((ce = N
        ? (0, Z.jsx)(v, {
            id: `businessProfiles.feeds.processingHint`,
            defaultMessage: `Your products are still processing`,
            description: `Tooltip explaining an in-progress feed ingestion`,
          })
        : null),
      (t[36] = N),
      (t[37] = ce));
  let le = N ? 0 : void 0,
    L;
  t[38] !== P || t[39] !== M || t[40] !== b || t[41] !== N
    ? ((L =
        !M && b == null && (N || P)
          ? (0, Z.jsx)(`span`, {
              "aria-hidden": !0,
              className: N
                ? `size-2 rounded-full bg-yellow`
                : `size-2 rounded-full bg-green`,
            })
          : null),
      (t[38] = P),
      (t[39] = M),
      (t[40] = b),
      (t[41] = N),
      (t[42] = L))
    : (L = t[42]);
  let ue;
  t[43] !== F || t[44] !== le || t[45] !== L
    ? ((ue = (0, Z.jsxs)(`span`, {
        tabIndex: le,
        className: `inline-flex cursor-default items-center gap-2 whitespace-nowrap`,
        children: [L, F],
      })),
      (t[43] = F),
      (t[44] = le),
      (t[45] = L),
      (t[46] = ue))
    : (ue = t[46]);
  let fe;
  t[47] !== ce || t[48] !== ue
    ? ((fe = (0, Z.jsx)(`td`, {
        className: `px-3 py-3 text-secondary`,
        children: (0, Z.jsx)(A, { tooltipContent: ce, children: ue }),
      })),
      (t[47] = ce),
      (t[48] = ue),
      (t[49] = fe))
    : (fe = t[49]);
  let pe;
  t[50] !== k || t[51] !== O
    ? ((pe =
        O == null
          ? null
          : (0, Z.jsx)(_, {
              color: `ghost`,
              size: `compact`,
              onClick: () => void k(),
              children: (0, Z.jsx)(v, {
                id: `businessProfiles.feeds.retryCount`,
                defaultMessage: `Retry`,
                description: `Retry loading a product feed's live product count`,
              }),
            })),
      (t[50] = k),
      (t[51] = O),
      (t[52] = pe))
    : (pe = t[52]);
  let me;
  t[53] !== E || t[54] !== O
    ? ((me =
        O == null && E?.product_count != null
          ? (0, Z.jsx)(ge, { value: E.product_count })
          : null),
      (t[53] = E),
      (t[54] = O),
      (t[55] = me))
    : (me = t[55]);
  let he = O == null && E?.product_count == null ? ie : null,
    R;
  t[56] !== pe || t[57] !== me || t[58] !== he
    ? ((R = (0, Z.jsxs)(`td`, {
        className: `px-3 py-3 text-end`,
        children: [pe, me, he],
      })),
      (t[56] = pe),
      (t[57] = me),
      (t[58] = he),
      (t[59] = R))
    : (R = t[59]);
  let z;
  t[60] !== o.display_name || t[61] !== o.logo_url
    ? ((z = (0, Z.jsx)(Ne, {
        alt: o.display_name,
        name: o.display_name,
        src: o.logo_url,
        size: `sm`,
      })),
      (t[60] = o.display_name),
      (t[61] = o.logo_url),
      (t[62] = z))
    : (z = t[62]);
  let B;
  t[63] !== o.display_name || t[64] !== z
    ? ((B = (0, Z.jsx)(`td`, {
        className: `px-3 py-3`,
        children: (0, Z.jsx)(`div`, {
          className: `flex justify-end`,
          children: (0, Z.jsx)(A, {
            tooltipContent: o.display_name,
            children: z,
          }),
        }),
      })),
      (t[63] = o.display_name),
      (t[64] = z),
      (t[65] = B))
    : (B = t[65]);
  let V;
  t[66] !== ie || t[67] !== ne
    ? ((V =
        ne == null
          ? ie
          : (0, Z.jsx)(Me, { dateString: ne, format: `relative` })),
      (t[66] = ie),
      (t[67] = ne),
      (t[68] = V))
    : (V = t[68]);
  let H;
  t[69] === V
    ? (H = t[70])
    : ((H = (0, Z.jsx)(`td`, {
        className: `px-3 py-3 text-end whitespace-nowrap`,
        children: V,
      })),
      (t[69] = V),
      (t[70] = H));
  let U;
  t[71] !== i.feed_id || t[72] !== u
    ? ((U = u.formatMessage(
        {
          id: `businessProfiles.feeds.menu`,
          defaultMessage: `Actions for {feed}`,
          description: `Accessible label for the actions menu for one product feed`,
        },
        { feed: i.feed_id },
      )),
      (t[71] = i.feed_id),
      (t[72] = u),
      (t[73] = U))
    : (U = t[73]);
  let W;
  t[74] === U
    ? (W = t[75])
    : ((W = (0, Z.jsx)(r, { label: U })), (t[74] = U), (t[75] = W));
  let G;
  t[76] !== M || t[77] !== l
    ? ((G = M
        ? null
        : (0, Z.jsx)(te.Item, {
            onSelect: l,
            children: (0, Z.jsx)(v, {
              id: `businessProfiles.feeds.addProducts`,
              defaultMessage: `Add products`,
              description: `Create a product feed and choose how to add products`,
            }),
          })),
      (t[76] = M),
      (t[77] = l),
      (t[78] = G))
    : (G = t[78]);
  let K;
  t[79] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, Z.jsx)(te.Item, {
        onSelect: () => f(!0),
        children: (0, Z.jsx)(v, {
          id: `businessProfiles.feeds.view`,
          defaultMessage: `View products`,
          description: `Open the products in a feed`,
        }),
      })),
      (t[79] = K))
    : (K = t[79]);
  let q;
  t[80] !== M || t[81] !== x || t[82] !== k
    ? ((q = () => {
        (M || x(), k());
      }),
      (t[80] = M),
      (t[81] = x),
      (t[82] = k),
      (t[83] = q))
    : (q = t[83]);
  let _e;
  t[84] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, Z.jsx)(v, {
        id: `businessProfiles.feeds.refresh`,
        defaultMessage: `Refresh status`,
        description: `Refresh the latest feed ingestion status`,
      })),
      (t[84] = _e))
    : (_e = t[84]);
  let J;
  t[85] === q
    ? (J = t[86])
    : ((J = (0, Z.jsx)(te.Item, { onSelect: q, children: _e })),
      (t[85] = q),
      (t[86] = J));
  let ve;
  t[87] !== W || t[88] !== G || t[89] !== J
    ? ((ve = (0, Z.jsxs)(de, { triggerButton: W, children: [G, K, J] })),
      (t[87] = W),
      (t[88] = G),
      (t[89] = J),
      (t[90] = ve))
    : (ve = t[90]);
  let ye;
  t[91] !== n || t[92] !== i || t[93] !== d
    ? ((ye = d
        ? (0, Z.jsx)(It, { accountId: n, feed: i, onClose: () => f(!1) })
        : null),
      (t[91] = n),
      (t[92] = i),
      (t[93] = d),
      (t[94] = ye))
    : (ye = t[94]);
  let be;
  t[95] !== ve || t[96] !== ye
    ? ((be = (0, Z.jsxs)(`td`, { className: `px-3 py-3`, children: [ve, ye] })),
      (t[95] = ve),
      (t[96] = ye),
      (t[97] = be))
    : (be = t[97]);
  let xe;
  return (
    t[98] !== se ||
    t[99] !== fe ||
    t[100] !== R ||
    t[101] !== B ||
    t[102] !== H ||
    t[103] !== be
      ? ((xe = (0, Z.jsxs)(`tr`, {
          className: `h-16 border-t border-subtle`,
          children: [se, fe, R, B, H, be],
        })),
        (t[98] = se),
        (t[99] = fe),
        (t[100] = R),
        (t[101] = B),
        (t[102] = H),
        (t[103] = be),
        (t[104] = xe))
      : (xe = t[104]),
    xe
  );
}
function Dt(e) {
  return e instanceof le && [401, 403, 404].includes(e.status);
}
async function Ot(e, t) {
  await new Promise((e, n) => {
    t.throwIfAborted();
    let r = () => {
        (Pt.delete(i), n(new DOMException(`Aborted`, `AbortError`)));
      },
      i = () => {
        (t.removeEventListener(`abort`, r), Nt++, e());
      };
    Nt < Mt ? i() : (Pt.add(i), t.addEventListener(`abort`, r, { once: !0 }));
  });
  try {
    return (t.throwIfAborted(), await e());
  } finally {
    Nt--;
    let e = Pt.values().next().value;
    e != null && (Pt.delete(e), e());
  }
}
var kt, At, Z, jt, Mt, Nt, Pt, Ft, It;
function Lt() {
  return (Lt = e(() => {
    ((kt = R()),
      pe(),
      z(),
      ae(),
      (At = ne()),
      y(),
      j(),
      u(),
      be(),
      x(),
      fe(),
      we(),
      B(),
      G(),
      H(),
      ce(),
      d(),
      w(),
      se(),
      et(),
      _t(),
      (Z = I()),
      n(),
      (jt = { profileId: null, cursor: null }),
      (Mt = 4),
      (Nt = 0),
      (Pt = new Set()),
      (Ft = O(() =>
        T(
          () => import(`./setup-3b7fed67371d.js`).then((e) => e.FeedSetup),
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
          ]),
          import.meta.url,
        ),
      )),
      (It = O(() =>
        T(
          () =>
            import(`./products-dialog-5a6244881c4f.js`).then(
              (e) => e.FeedProductsDialog,
            ),
          __vite__mapDeps([18, 1, 2, 3, 5, 6]),
          import.meta.url,
        ),
      )));
  }))();
}
function Rt(e) {
  let t = (0, zt.c)(28),
    { entityId: n, onClose: r } = e,
    { accountId: i, userId: o } = c(),
    l = D(),
    u;
  t[0] !== i || t[1] !== n || t[2] !== l.locale || t[3] !== o
    ? ((u = [`pending-business-details`, i, o, l.locale, n]),
      (t[0] = i),
      (t[1] = n),
      (t[2] = l.locale),
      (t[3] = o),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] !== i || t[6] !== n || t[7] !== l.locale
    ? ((d = async (e) => {
        let { signal: t } = e,
          r = await a.safeGet(`/local/entities/{entity_id}`, {
            parameters: { path: { entity_id: n } },
            additionalHeaders: {
              "ChatGPT-Account-ID": i ?? ``,
              "oai-language": l.locale,
            },
            signal: t,
          });
        if (
          r.entity_id !== n ||
          r.business.id !== n ||
          (r.business.entity_lookup_id != null &&
            r.business.entity_lookup_id !== n)
        )
          throw Error(`Business entity identity mismatch`);
        return r.business;
      }),
      (t[5] = i),
      (t[6] = n),
      (t[7] = l.locale),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] !== u || t[10] !== d
    ? ((f = { queryKey: u, staleTime: 0, retry: !1, queryFn: d }),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f))
    : (f = t[11]);
  let { data: p, isError: m, refetch: h } = re(f),
    g;
  if (m) {
    let e;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(v, {
          id: `businessProfiles.pending.loadError`,
          defaultMessage: `Couldn’t load this business`,
          description: `Error in a pending ownership claim's business details panel when the saved business cannot be loaded. The owner can retry without searching for another business.`,
        })),
        (t[12] = e))
      : (e = t[12]);
    let n;
    t[13] === h
      ? (n = t[14])
      : ((n = () => void h()), (t[13] = h), (t[14] = n));
    let r;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Q.jsx)(v, {
          id: `businessProfiles.retry`,
          defaultMessage: `Try again`,
          description: `Button to retry loading business profiles`,
        })),
        (t[15] = r))
      : (r = t[15]);
    let i;
    (t[16] === n
      ? (i = t[17])
      : ((i = (0, Q.jsxs)(`div`, {
          role: `alert`,
          className: `flex flex-col items-start gap-4`,
          children: [
            e,
            (0, Q.jsx)(_, { color: `secondary`, onClick: n, children: r }),
          ],
        })),
        (t[16] = n),
        (t[17] = i)),
      (g = i));
  } else if (p == null) {
    let e;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsxs)(`div`, {
          role: `status`,
          className: `flex items-center gap-2`,
          children: [
            (0, Q.jsx)(s, {}),
            (0, Q.jsx)(v, {
              id: `businessProfiles.loading`,
              defaultMessage: `Loading…`,
              description: `Status while loading business profiles`,
            }),
          ],
        })),
        (t[18] = e))
      : (e = t[18]),
      (g = e));
  } else {
    let e;
    (t[19] === p
      ? (e = t[20])
      : ((e = (0, Q.jsx)(Ie, { business: p })), (t[19] = p), (t[20] = e)),
      (g = e));
  }
  let y;
  t[21] === r
    ? (y = t[22])
    : ((y = (0, Q.jsx)(Be, {
        isTransparent: !1,
        onClose: r,
        autoFocusClose: !0,
      })),
      (t[21] = r),
      (t[22] = y));
  let b;
  t[23] === g
    ? (b = t[24])
    : ((b = (0, Q.jsx)(`div`, {
        className: `min-h-0 flex-1 overflow-y-auto p-6`,
        children: g,
      })),
      (t[23] = g),
      (t[24] = b));
  let x;
  return (
    t[25] !== y || t[26] !== b
      ? ((x = (0, Q.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface text-default`,
          children: [y, b],
        })),
        (t[25] = y),
        (t[26] = b),
        (t[27] = x))
      : (x = t[27]),
    x
  );
}
var zt, Q;
function Bt() {
  return (Bt = e(() => {
    ((zt = R()), z(), y(), S(), u(), ze(), Fe(), x(), d(), (Q = I()));
  }))();
}
function Vt(e) {
  let t = (0, Ut.c)(32),
    {
      businesses: n,
      destination: r,
      hasMore: i,
      isLoadingMore: a,
      loadError: s,
      onLoadMore: l,
      onRetry: u,
    } = e,
    d = L(o),
    { accountId: f } = c(),
    p = N(),
    m = oe(),
    h = D(),
    [y] = F(),
    b,
    x,
    S,
    C;
  if (
    t[0] !== f ||
    t[1] !== n ||
    t[2] !== r ||
    t[3] !== i ||
    t[4] !== h.locale ||
    t[5] !== m ||
    t[6] !== p ||
    t[7] !== d ||
    t[8] !== y
  ) {
    let e = (y.get(`q`) ?? ``).trim().toLocaleLowerCase(h.locale),
      a = n.filter((t) =>
        [t.display_name, t.display_address, t.website_url]
          .filter(Ht)
          .join(` `)
          .toLocaleLowerCase(h.locale)
          .includes(e),
      );
    ((b = Qe),
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, $.jsx)(Re, {})), (t[13] = C))
        : (C = t[13]),
      (x = `flex flex-col gap-4`),
      (S =
        n.length === 0
          ? (0, $.jsx)(De, {
              title: (0, $.jsx)(v, {
                id: `businessProfiles.list.empty.title`,
                defaultMessage: `No businesses yet`,
                description: `Heading for an account without any owned business or pending claim`,
              }),
              description: (0, $.jsx)(v, {
                id: `businessProfiles.list.empty.description`,
                defaultMessage: `Your claimed businesses and pending claims will appear here`,
                description: `Explains the business list is populated by owned businesses and pending claims`,
              }),
            })
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`ul`, {
                  className: `flex list-none flex-col p-0`,
                  children: a.map((e) => {
                    let t = e.relationship === `owner` && e.can_manage,
                      n =
                        t ||
                        (e.relationship === `claim_pending` &&
                          e.entity_lookup_id != null),
                      i = e.display_address || e.website_url;
                    return (0, $.jsx)(
                      `li`,
                      {
                        className: `py-1`,
                        children: (0, $.jsx)(K, {
                          ariaLabel: e.display_name,
                          title: e.display_name,
                          isSelected: !1,
                          isDisabled: !n,
                          onSelect: () => {
                            if (t) m(Xe(e.business_profile_id, r));
                            else if (n && e.entity_lookup_id) {
                              let t = W(d, {
                                label: e.display_name,
                                content: (0, $.jsx)(
                                  Rt,
                                  {
                                    entityId: e.entity_lookup_id,
                                    onClose: () => t(),
                                  },
                                  e.entity_lookup_id,
                                ),
                                onClose: () => {
                                  p.invalidateQueries({
                                    queryKey: [`business-profiles`, f, `list`],
                                  });
                                },
                              });
                            }
                          },
                          children: (0, $.jsxs)(`div`, {
                            className: `flex min-w-0 items-center gap-4`,
                            children: [
                              (0, $.jsx)(Ne, {
                                alt: ``,
                                name: e.display_name,
                                src: e.logo_url,
                                size: `row`,
                                fallback: (0, $.jsx)(ee, {}),
                              }),
                              (0, $.jsxs)(`div`, {
                                className: `flex min-w-0 flex-1 flex-col gap-0.5`,
                                children: [
                                  (0, $.jsx)(`span`, {
                                    className: `truncate text-sm text-default`,
                                    children: e.display_name,
                                  }),
                                  i
                                    ? (0, $.jsx)(`span`, {
                                        className: `truncate text-xs text-secondary`,
                                        children: i,
                                      })
                                    : null,
                                ],
                              }),
                              !t &&
                                (0, $.jsx)(ve, {
                                  variant: `outline`,
                                  children:
                                    e.relationship === `claim_pending`
                                      ? (0, $.jsx)(v, {
                                          id: `businessProfiles.list.pending`,
                                          defaultMessage: `Pending`,
                                          description: `Badge for a pending business ownership claim`,
                                        })
                                      : (0, $.jsx)(v, {
                                          id: `businessProfiles.list.unavailable`,
                                          defaultMessage: `Unavailable`,
                                          description: `Badge for a business the account cannot currently manage`,
                                        }),
                                }),
                              n &&
                                (0, $.jsx)(g, {
                                  className: `text-secondary`,
                                  asset: P,
                                }),
                            ],
                          }),
                        }),
                      },
                      e.business_profile_id,
                    );
                  }),
                }),
                a.length === 0
                  ? (0, $.jsx)(De, {
                      title: i
                        ? (0, $.jsx)(v, {
                            id: `businessProfiles.list.noLoadedMatches`,
                            defaultMessage: `No matches in loaded businesses`,
                            description: `Empty search state when more business pages can still be loaded`,
                          })
                        : (0, $.jsx)(v, {
                            id: `businessProfiles.list.noMatches`,
                            defaultMessage: `No matching businesses`,
                            description: `Empty state when the business selector filter has no matches`,
                          }),
                      description: i
                        ? (0, $.jsx)(v, {
                            id: `businessProfiles.list.loadToSearch`,
                            defaultMessage: `Load more businesses to keep searching, or change your search`,
                            description: `Explains that the business selector filters loaded pages and more businesses are available`,
                          })
                        : (0, $.jsx)(v, {
                            id: `businessProfiles.list.noMatchesDescription`,
                            defaultMessage: `Try another name, address, or website`,
                            description: `Advice for changing the business selector search`,
                          }),
                    })
                  : null,
              ],
            })),
      (t[0] = f),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = h.locale),
      (t[5] = m),
      (t[6] = p),
      (t[7] = d),
      (t[8] = y),
      (t[9] = b),
      (t[10] = x),
      (t[11] = S),
      (t[12] = C));
  } else ((b = t[9]), (x = t[10]), (S = t[11]), (C = t[12]));
  let w;
  t[14] !== a || t[15] !== s || t[16] !== u
    ? ((w = s
        ? (0, $.jsxs)(`div`, {
            role: `alert`,
            className: `flex items-center justify-between gap-4`,
            children: [
              (0, $.jsx)(v, {
                id: `businessProfiles.list.loadMoreError`,
                defaultMessage: `Couldn’t load more businesses`,
                description: `Error when requesting another page of the business list`,
              }),
              (0, $.jsx)(_, {
                color: `secondary`,
                loading: a,
                disabledAppearance: `unchanged`,
                onClick: u,
                children: (0, $.jsx)(v, {
                  id: `businessProfiles.retry`,
                  defaultMessage: `Try again`,
                  description: `Button to retry loading business profiles`,
                }),
              }),
            ],
          })
        : null),
      (t[14] = a),
      (t[15] = s),
      (t[16] = u),
      (t[17] = w))
    : (w = t[17]);
  let T;
  t[18] !== i || t[19] !== a || t[20] !== s || t[21] !== l
    ? ((T =
        i && !s
          ? (0, $.jsx)(`div`, {
              className: `flex justify-center`,
              children: (0, $.jsx)(_, {
                color: `secondary`,
                disabled: a,
                onClick: l,
                children: a
                  ? (0, $.jsx)(v, {
                      id: `businessProfiles.loading`,
                      defaultMessage: `Loading…`,
                      description: `Status while loading business profiles`,
                    })
                  : (0, $.jsx)(v, {
                      id: `businessProfiles.list.loadMore`,
                      defaultMessage: `Load more`,
                      description: `Button to load more business profiles`,
                    }),
              }),
            })
          : null),
      (t[18] = i),
      (t[19] = a),
      (t[20] = s),
      (t[21] = l),
      (t[22] = T))
    : (T = t[22]);
  let E;
  t[23] !== x || t[24] !== S || t[25] !== w || t[26] !== T
    ? ((E = (0, $.jsxs)(`div`, { className: x, children: [S, w, T] })),
      (t[23] = x),
      (t[24] = S),
      (t[25] = w),
      (t[26] = T),
      (t[27] = E))
    : (E = t[27]);
  let O;
  return (
    t[28] !== b || t[29] !== C || t[30] !== E
      ? ((O = (0, $.jsxs)(b, { children: [C, E] })),
        (t[28] = b),
        (t[29] = C),
        (t[30] = E),
        (t[31] = O))
      : (O = t[31]),
    O
  );
}
function Ht(e) {
  return e != null;
}
var Ut, $;
function Wt() {
  return (Wt = e(() => {
    ((Ut = R()),
      V(),
      ae(),
      ie(),
      y(),
      j(),
      S(),
      Le(),
      be(),
      J(),
      x(),
      E(),
      B(),
      G(),
      je(),
      b(),
      Oe(),
      et(),
      Bt(),
      Ye(),
      ($ = I()));
  }))();
}
function Gt(e) {
  let n = (0, Jt.c)(5),
    { accountId: r, isLoading: i } = c(),
    { profileId: a } = he(),
    o = M(t, Te),
    s = M(ue, Te),
    l = U(me);
  if (i || s || l) {
    let e;
    return (
      n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Yt.jsx)(Ve, {})), (n[0] = e))
        : (e = n[0]),
      e
    );
  }
  if (!o || r == null) {
    let e;
    return (
      n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Yt.jsx)(Ge, {})), (n[1] = e))
        : (e = n[1]),
      e
    );
  }
  let u;
  return (
    n[2] !== r || n[3] !== a
      ? ((u =
          a == null
            ? (0, Yt.jsx)(Kt, { accountId: r }, r)
            : (0, Yt.jsx)(Je, { accountId: r, profileId: a }, `${r}:${a}`)),
        (n[2] = r),
        (n[3] = a),
        (n[4] = u))
      : (u = n[4]),
    u
  );
}
function Kt(e) {
  let n = (0, Jt.c)(36),
    { accountId: r } = e,
    a = L(l),
    [o] = F(),
    s = M(t, `2796470471`),
    c;
  n[0] !== r || n[1] !== a.query
    ? ((c = a.query.getOptions(Se, r)),
      (n[0] = r),
      (n[1] = a.query),
      (n[2] = c))
    : (c = n[2]);
  let u = c,
    d;
  n[3] === u
    ? (d = n[4])
    : ((d = { ...u, staleTime: u.staleTime, refetchOnMount: `always` }),
      (n[3] = u),
      (n[4] = d));
  let {
    data: f,
    error: m,
    isError: h,
    isFetchNextPageError: g,
    isFetchingNextPage: _,
    isFetchedAfterMount: v,
    hasNextPage: y,
    fetchNextPage: b,
    refetch: x,
  } = p(d);
  if (h && (!g || (m instanceof le && [401, 403, 404].includes(m.status)))) {
    let e;
    n[5] === x ? (e = n[6]) : ((e = () => void x()), (n[5] = x), (n[6] = e));
    let t;
    return (
      n[7] !== m || n[8] !== e
        ? ((t = (0, Yt.jsx)(qe, { error: m, onRetry: e })),
          (n[7] = m),
          (n[8] = e),
          (n[9] = t))
        : (t = n[9]),
      t
    );
  }
  if (f == null) {
    let e;
    return (
      n[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Yt.jsx)(Ve, {})), (n[10] = e))
        : (e = n[10]),
      e
    );
  }
  let S = f.pages,
    C,
    w,
    T;
  if (
    n[11] !== r ||
    n[12] !== f.pages ||
    n[13] !== s ||
    n[14] !== b ||
    n[15] !== y ||
    n[16] !== h ||
    n[17] !== v ||
    n[18] !== _ ||
    n[19] !== o
  ) {
    T = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (((C = S.flatMap(qt)), s && o.get(`tab`) === `products`)) {
        let e;
        (n[23] === b
          ? (e = n[24])
          : ((e = () => void b()), (n[23] = b), (n[24] = e)),
          (T = (0, Yt.jsx)(vt, {
            accountId: r,
            businesses: C,
            hasMoreBusinesses: y,
            loadingBusinesses: _,
            businessesError: h,
            onLoadBusinesses: e,
          })));
        break bb0;
      }
      w = Ze(o.get(`section`));
      let e = C.length === 1 ? C[0] : null;
      if (
        v &&
        o.get(`select`) !== `1` &&
        !o.has(`tab`) &&
        !o.has(`q`) &&
        !y &&
        e?.relationship === `owner` &&
        e.can_manage
      ) {
        T = (0, Yt.jsx)(i, { replace: !0, to: Xe(e.business_profile_id, w) });
        break bb0;
      }
    }
    ((n[11] = r),
      (n[12] = f.pages),
      (n[13] = s),
      (n[14] = b),
      (n[15] = y),
      (n[16] = h),
      (n[17] = v),
      (n[18] = _),
      (n[19] = o),
      (n[20] = C),
      (n[21] = w),
      (n[22] = T));
  } else ((C = n[20]), (w = n[21]), (T = n[22]));
  if (T !== Symbol.for(`react.early_return_sentinel`)) return T;
  let E, D;
  n[25] === b
    ? ((E = n[26]), (D = n[27]))
    : ((E = () => void b()),
      (D = () => void b()),
      (n[25] = b),
      (n[26] = E),
      (n[27] = D));
  let O;
  return (
    n[28] !== C ||
    n[29] !== w ||
    n[30] !== y ||
    n[31] !== h ||
    n[32] !== _ ||
    n[33] !== E ||
    n[34] !== D
      ? ((O = (0, Yt.jsx)(Vt, {
          businesses: C,
          destination: w,
          hasMore: y,
          isLoadingMore: _,
          loadError: h,
          onLoadMore: E,
          onRetry: D,
        })),
        (n[28] = C),
        (n[29] = w),
        (n[30] = y),
        (n[31] = h),
        (n[32] = _),
        (n[33] = E),
        (n[34] = D),
        (n[35] = O))
      : (O = n[35]),
    O
  );
}
function qt(e) {
  return e.businesses;
}
var Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    ((Jt = R()),
      pe(),
      ie(),
      j(),
      S(),
      Ae(),
      h(),
      C(),
      se(),
      Pe(),
      Lt(),
      Wt(),
      We(),
      Ye(),
      Ke(),
      (Yt = I()));
  }))();
}
Xt();
export { Gt as BusinessProfilesPage };
//# sourceMappingURL=page-e6e927b67aae.js.map
