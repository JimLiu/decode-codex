const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./gpt-create-plugin-prompt-ff78f8a6727b.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./hosted-plugin-creation-actions-49881e8cf4b3.js",
      "./toolbar-breadcrumb-fa1d5e0274d8.js",
      "./workspace-plugin-permissions-e9e7b942befd.js",
      "./prepare-plugin-creator-ec2aedd5c693.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  $un as n,
  ADt as r,
  Bvt as i,
  FE as a,
  FG as o,
  GJt as s,
  Gjt as c,
  Gvt as l,
  HMt as u,
  IE as d,
  IKt as f,
  J7 as p,
  JJt as m,
  KF as h,
  KJt as g,
  ME as _,
  Nin as v,
  Oin as y,
  P6 as b,
  PE as x,
  PG as S,
  Qun as C,
  RKt as w,
  TE as T,
  UMt as E,
  WF as D,
  WMt as O,
  Wjt as k,
  Y5t as A,
  _7t as j,
  _B as M,
  cC as N,
  cfn as P,
  d1 as ee,
  dYt as te,
  eln as F,
  ept as ne,
  f1 as re,
  f7t as I,
  i7t as L,
  kDt as ie,
  m1 as ae,
  m7t as oe,
  pC as se,
  qJt as ce,
  qMt as le,
  sfn as R,
  uYt as ue,
  v0t as de,
  vB as fe,
  vYt as pe,
  vtt as z,
  wE as me,
  y7t as B,
  z3 as he,
} from "./app-shared-122c56612a72.js";
import {
  B0t as ge,
  Lnn as _e,
  Mqt as ve,
  Rnn as ye,
  XFt as be,
  YFt as xe,
  YLn as Se,
  bM as Ce,
  cX as we,
  htt as Te,
  jqt as V,
  lX as Ee,
  mtt as De,
  nRn as Oe,
  q0t as ke,
  xM as Ae,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as je,
  t as Me,
} from "./hosted-plugin-creation-actions-49881e8cf4b3.js";
import {
  r as Ne,
  t as H,
} from "./workspace-plugin-permissions-e9e7b942befd.js";
import { n as U, r as Pe } from "./skills-page-grid-df9fa3ff862f.js";
import { n as Fe, t as Ie } from "./card-tile-51d14c645725.js";
import {
  l as Le,
  s as Re,
  u as ze,
} from "./permission-explanation-26db71b03c08.js";
import { i as Be, n as Ve, r as W, t as He } from "./notices-2d8418c32a64.js";
import {
  a as Ue,
  c as We,
  n as Ge,
  r as Ke,
  t as qe,
} from "./gpt-about-dialog-3dccd7ae2d00.js";
async function G({ cursor: e, cutId: t, limit: n, locale: r, signal: a }) {
  let o = (e) =>
      i.safeGet(`/public-api/gizmos/discovery/{category_or_cut_id}`, {
        additionalHeaders: { [de]: `1` },
        signal: a,
        parameters: {
          path: { category_or_cut_id: t },
          query: { cursor: e, limit: n, locale: r },
        },
      }),
    s = await o(e);
  return s.list.items.length === 0 && s.list.cursor != null
    ? o(s.list.cursor)
    : s;
}
function K() {
  return (K = e(() => {
    (pe(), l());
  }))();
}
function Je(e) {
  let t = (0, q.c)(54),
    {
      accountId: n,
      cut: r,
      isOwnerAndWorkspaceAllowsSpecific: i,
      locale: a,
    } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = [void 0]), (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === r
    ? (s = t[2])
    : ((s = { pageParams: o, pages: [r] }), (t[1] = r), (t[2] = s));
  let c;
  t[3] !== r.info.id || t[4] !== a
    ? ((c = (e) => {
        let { pageParam: t } = e;
        return G({ cursor: t, cutId: r.info.id, limit: lt, locale: a });
      }),
      (t[3] = r.info.id),
      (t[4] = a),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] !== n || t[7] !== r.info.id || t[8] !== a
    ? ((l = Ke(n, r.info.id, a)),
      (t[6] = n),
      (t[7] = r.info.id),
      (t[8] = a),
      (t[9] = l))
    : (l = t[9]);
  let u;
  t[10] !== s || t[11] !== c || t[12] !== l
    ? ((u = {
        getNextPageParam: Qe,
        initialData: s,
        initialPageParam: void 0,
        queryFn: c,
        queryKey: l,
        staleTime: k.ONE_MINUTE,
      }),
      (t[10] = s),
      (t[11] = c),
      (t[12] = l),
      (t[13] = u))
    : (u = t[13]);
  let {
      data: d,
      fetchNextPage: f,
      hasNextPage: p,
      isFetchNextPageError: h,
      isFetchingNextPage: g,
    } = m(u),
    y = d.pages,
    b,
    x,
    S,
    C,
    w,
    T;
  if (
    t[14] !== n ||
    t[15] !== r.info.description ||
    t[16] !== r.info.display_type ||
    t[17] !== r.info.id ||
    t[18] !== r.info.title ||
    t[19] !== d.pages ||
    t[20] !== p ||
    t[21] !== i
  ) {
    S = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = y.flatMap(Ze).map(Xe).filter(Ye);
      if (e.length === 0 && !p) {
        S = null;
        break bb0;
      }
      T = `gpt-discovery-cut-${r.info.id}`;
      let a = `gpt-discovery-cut-${r.info.id}`,
        o;
      t[28] !== r.info.title || t[29] !== a
        ? ((o = (0, J.jsx)(`h2`, {
            className: `heading-xl font-semibold text-default`,
            id: a,
            children: r.info.title,
          })),
          (t[28] = r.info.title),
          (t[29] = a),
          (t[30] = o))
        : (o = t[30]);
      let s;
      (t[31] === r.info.description
        ? (s = t[32])
        : ((s =
            r.info.description == null
              ? null
              : (0, J.jsx)(`div`, {
                  className: `text-sm text-secondary`,
                  children: r.info.description,
                })),
          (t[31] = r.info.description),
          (t[32] = s)),
        t[33] !== o || t[34] !== s
          ? ((x = (0, J.jsxs)(`div`, {
              className: `mb-3 flex flex-col gap-1 select-none`,
              children: [o, s],
            })),
            (t[33] = o),
            (t[34] = s),
            (t[35] = x))
          : (x = t[35]),
        (b = U),
        (C = `catalog`));
      let c;
      (t[36] !== n || t[37] !== r.info.display_type || t[38] !== i
        ? ((c = (e, t) =>
            (0, J.jsx)(
              it,
              {
                accountId: n,
                isOwnerAndWorkspaceAllowsSpecific: i,
                rank: r.info.display_type === `featured` ? void 0 : t + 1,
                resource: e,
              },
              e.gizmo.id,
            )),
          (t[36] = n),
          (t[37] = r.info.display_type),
          (t[38] = i),
          (t[39] = c))
        : (c = t[39]),
        (w = e.map(c)));
    }
    ((t[14] = n),
      (t[15] = r.info.description),
      (t[16] = r.info.display_type),
      (t[17] = r.info.id),
      (t[18] = r.info.title),
      (t[19] = d.pages),
      (t[20] = p),
      (t[21] = i),
      (t[22] = b),
      (t[23] = x),
      (t[24] = S),
      (t[25] = C),
      (t[26] = w),
      (t[27] = T));
  } else
    ((b = t[22]),
      (x = t[23]),
      (S = t[24]),
      (C = t[25]),
      (w = t[26]),
      (T = t[27]));
  if (S !== Symbol.for(`react.early_return_sentinel`)) return S;
  let E;
  t[40] !== b || t[41] !== C || t[42] !== w
    ? ((E = (0, J.jsx)(b, { gap: C, children: w })),
      (t[40] = b),
      (t[41] = C),
      (t[42] = w),
      (t[43] = E))
    : (E = t[43]);
  let D;
  t[44] !== f || t[45] !== p || t[46] !== h || t[47] !== g
    ? ((D = p
        ? (0, J.jsx)(`div`, {
            className: `mt-3 flex justify-center`,
            children: (0, J.jsx)(_, {
              color: `secondary`,
              loading: g,
              size: `toolbar`,
              type: `button`,
              onClick: () => {
                f();
              },
              children: h
                ? (0, J.jsx)(v, {
                    id: `chatgptConversations.gpts.discovery.retryMore`,
                    defaultMessage: `Try again`,
                    description: `Button label for retrying a failed request for more GPTs in one section of the GPT discovery page`,
                  })
                : (0, J.jsx)(v, {
                    id: `chatgptConversations.gpts.discovery.showMore`,
                    defaultMessage: `See more`,
                    description: `Button label for loading more GPTs in one section of the GPT discovery page`,
                  }),
            }),
          })
        : null),
      (t[44] = f),
      (t[45] = p),
      (t[46] = h),
      (t[47] = g),
      (t[48] = D))
    : (D = t[48]);
  let O;
  return (
    t[49] !== x || t[50] !== E || t[51] !== D || t[52] !== T
      ? ((O = (0, J.jsxs)(`section`, {
          "aria-labelledby": T,
          children: [x, E, D],
        })),
        (t[49] = x),
        (t[50] = E),
        (t[51] = D),
        (t[52] = T),
        (t[53] = O))
      : (O = t[53]),
    O
  );
}
function Ye(e) {
  let { gizmo: t } = e;
  return t.gizmo_type !== `snorlax`;
}
function Xe(e) {
  let { resource: t } = e;
  return t;
}
function Ze(e) {
  return e.list.items;
}
function Qe(e) {
  return e.list.cursor ?? void 0;
}
function $e(e) {
  let t = (0, q.c)(49),
    {
      accountId: n,
      isOwnerAndWorkspaceAllowsSpecific: r,
      query: a,
      workspaceOnly: o,
    } = e,
    s = n != null,
    c;
  t[0] !== a || t[1] !== o
    ? ((c = async (e) => {
        let { pageParam: t } = e;
        return a.length === 0
          ? {
              items: (await G({ cutId: `recent`, limit: 3 })).list.items.map(
                rt,
              ),
              cursor: null,
            }
          : i.safeGet(`/gizmos/search`, {
              parameters: {
                query: {
                  cursor: t,
                  limit: Y,
                  q: a,
                  workspace_only: o ? !0 : void 0,
                },
              },
            });
      }),
      (t[0] = a),
      (t[1] = o),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] !== n || t[4] !== a || t[5] !== o
    ? ((l = Ue(n, a, o)), (t[3] = n), (t[4] = a), (t[5] = o), (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] !== s || t[8] !== c || t[9] !== l
    ? ((u = {
        enabled: s,
        initialPageParam: void 0,
        queryFn: c,
        getNextPageParam: nt,
        queryKey: l,
        staleTime: k.ONE_MINUTE,
      }),
      (t[7] = s),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u))
    : (u = t[10]);
  let {
    data: d,
    fetchNextPage: f,
    hasNextPage: p,
    isFetchNextPageError: h,
    isFetchingNextPage: g,
    isPending: y,
    refetch: x,
  } = m(u);
  if (y) {
    let e;
    return (
      t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(ot, {})), (t[11] = e))
        : (e = t[11]),
      e
    );
  }
  if (d == null) {
    let e;
    return (
      t[12] === x
        ? (e = t[13])
        : ((e = (0, J.jsx)(st, {
            onRetry: () => {
              x();
            },
          })),
          (t[12] = x),
          (t[13] = e)),
      e
    );
  }
  let S = d.pages,
    C,
    w,
    T,
    E,
    D,
    O,
    A;
  if (
    t[14] !== n ||
    t[15] !== d.pages ||
    t[16] !== p ||
    t[17] !== r ||
    t[18] !== a
  ) {
    T = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = S.flatMap(tt).filter(et);
      if (e.length === 0 && !p) {
        let e;
        t[26] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(b, {})), (t[26] = e))
          : (e = t[26]);
        let n;
        (t[27] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, J.jsx)(V, {
              illustration: e,
              illustrationSize: `icon`,
              layout: `page`,
              title: (0, J.jsx)(v, {
                id: `chatgptConversations.gpts.discovery.noSearchResults`,
                defaultMessage: `No GPTs found`,
                description: `Empty-state title on the GPT discovery page when a user's search returns no matching custom GPTs`,
              }),
              description: (0, J.jsx)(v, {
                id: `chatgptConversations.gpts.discovery.noSearchResultsDescription`,
                defaultMessage: `Try another search`,
                description: `Short suggestion below the empty GPT search result title asking the user to change their search terms`,
              }),
            })),
            (t[27] = n))
          : (n = t[27]),
          (T = n));
        break bb0;
      }
      ((O = `gpt-search-results-heading`),
        t[28] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = (0, J.jsx)(`h2`, {
              className: `sr-only`,
              id: `gpt-search-results-heading`,
              children: (0, J.jsx)(v, {
                id: `chatgptConversations.gpts.discovery.searchResultsHeading`,
                defaultMessage: `GPT search results`,
                description: `Screen-reader-only heading above the matching cards on the GPT discovery search results page`,
              }),
            })),
            (t[28] = A))
          : (A = t[28]),
        t[29] === a.length
          ? (w = t[30])
          : ((w =
              a.length === 0
                ? (0, J.jsx)(`div`, {
                    className: `px-3 py-2 text-sm text-secondary`,
                    children: (0, J.jsx)(v, {
                      id: `chatgptConversations.gpts.search.recent`,
                      defaultMessage: `Recently used`,
                      description: `Heading above recently used GPTs shown when focusing the public catalog search field without entering a query`,
                    }),
                  })
                : null),
            (t[29] = a.length),
            (t[30] = w)),
        (C = U),
        (E = `catalog`));
      let i;
      (t[31] !== n || t[32] !== r
        ? ((i = (e) =>
            (0, J.jsx)(
              it,
              {
                accountId: n,
                isOwnerAndWorkspaceAllowsSpecific: r,
                resource: e,
              },
              e.gizmo.id,
            )),
          (t[31] = n),
          (t[32] = r),
          (t[33] = i))
        : (i = t[33]),
        (D = e.map(i)));
    }
    ((t[14] = n),
      (t[15] = d.pages),
      (t[16] = p),
      (t[17] = r),
      (t[18] = a),
      (t[19] = C),
      (t[20] = w),
      (t[21] = T),
      (t[22] = E),
      (t[23] = D),
      (t[24] = O),
      (t[25] = A));
  } else
    ((C = t[19]),
      (w = t[20]),
      (T = t[21]),
      (E = t[22]),
      (D = t[23]),
      (O = t[24]),
      (A = t[25]));
  if (T !== Symbol.for(`react.early_return_sentinel`)) return T;
  let j;
  t[34] !== C || t[35] !== E || t[36] !== D
    ? ((j = (0, J.jsx)(C, { gap: E, children: D })),
      (t[34] = C),
      (t[35] = E),
      (t[36] = D),
      (t[37] = j))
    : (j = t[37]);
  let M;
  t[38] !== f || t[39] !== p || t[40] !== h || t[41] !== g
    ? ((M = p
        ? (0, J.jsx)(`div`, {
            className: `mt-3 flex justify-center`,
            children: (0, J.jsx)(_, {
              color: `secondary`,
              loading: g,
              size: `toolbar`,
              type: `button`,
              onClick: () => {
                f();
              },
              children: h
                ? (0, J.jsx)(v, {
                    id: `chatgptConversations.gpts.discovery.retrySearch`,
                    defaultMessage: `Try again`,
                    description: `Button label for retrying a failed request for another page of GPT search results`,
                  })
                : (0, J.jsx)(v, {
                    id: `chatgptConversations.gpts.discovery.showMoreSearchResults`,
                    defaultMessage: `See more`,
                    description: `Button label for loading another page of GPT search results`,
                  }),
            }),
          })
        : null),
      (t[38] = f),
      (t[39] = p),
      (t[40] = h),
      (t[41] = g),
      (t[42] = M))
    : (M = t[42]);
  let N;
  return (
    t[43] !== w || t[44] !== j || t[45] !== M || t[46] !== O || t[47] !== A
      ? ((N = (0, J.jsxs)(`section`, {
          "aria-labelledby": O,
          children: [A, w, j, M],
        })),
        (t[43] = w),
        (t[44] = j),
        (t[45] = M),
        (t[46] = O),
        (t[47] = A),
        (t[48] = N))
      : (N = t[48]),
    N
  );
}
function et(e) {
  let { gizmo: t } = e;
  return t.gizmo_type !== `snorlax`;
}
function tt(e) {
  return e.items;
}
function nt(e) {
  return e.cursor ?? void 0;
}
function rt(e) {
  return e.resource;
}
function it(e) {
  let t = (0, q.c)(51),
    {
      accountId: n,
      isOwnerAndWorkspaceAllowsSpecific: r,
      rank: i,
      resource: a,
    } = e,
    o = oe(s),
    c = L(),
    [l, u] = (0, ct.useState)(!1),
    d;
  t[0] !== a.gizmo.display.name || t[1] !== a.gizmo.id
    ? ((d = a.gizmo.display.name.trim() || a.gizmo.id),
      (t[0] = a.gizmo.display.name),
      (t[1] = a.gizmo.id),
      (t[2] = d))
    : (d = t[2]);
  let f = d,
    p;
  t[3] === a.gizmo.display.profile_picture_url
    ? (p = t[4])
    : ((p = a.gizmo.display.profile_picture_url?.trim() || null),
      (t[3] = a.gizmo.display.profile_picture_url),
      (t[4] = p));
  let m;
  t[5] !== f || t[6] !== a.gizmo.id || t[7] !== p
    ? ((m = { iconUrl: p, id: a.gizmo.id, name: f }),
      (t[5] = f),
      (t[6] = a.gizmo.id),
      (t[7] = p),
      (t[8] = m))
    : (m = t[8]);
  let h = m,
    g;
  t[9] !== r || t[10] !== a.gizmo.tags
    ? ((g = We(a.gizmo.tags, r)),
      (t[9] = r),
      (t[10] = a.gizmo.tags),
      (t[11] = g))
    : (g = t[11]);
  let _ = g,
    y;
  t[12] === a.gizmo.author.display_name
    ? (y = t[13])
    : ((y = a.gizmo.author.display_name?.trim() || void 0),
      (t[12] = a.gizmo.author.display_name),
      (t[13] = y));
  let b = y,
    x;
  t[14] === a.gizmo.vanity_metrics?.num_conversations_str
    ? (x = t[15])
    : ((x = a.gizmo.vanity_metrics?.num_conversations_str?.trim()),
      (t[14] = a.gizmo.vanity_metrics?.num_conversations_str),
      (t[15] = x));
  let S = x,
    C;
  t[16] !== c || t[17] !== o
    ? ((C = (e, t) => {
        (ye(o, null),
          Oe(o, `chat`),
          c(re(e.gizmo.short_url?.trim() || e.gizmo.id), {
            state: { prefillPrompt: t },
          }));
      }),
      (t[16] = c),
      (t[17] = o),
      (t[18] = C))
    : (C = t[18]);
  let w = C,
    T;
  t[19] === _
    ? (T = t[20])
    : ((T =
        _ == null
          ? void 0
          : [
              (0, J.jsx)(
                xe,
                {
                  variant: `warning`,
                  children: (0, J.jsx)(v, {
                    id: `chatgptConversations.gpts.discovery.restrictedBadge`,
                    defaultMessage: `Restricted`,
                    description: `Compact badge on a GPT discovery row indicating that workspace policy or GPT availability limits access to it`,
                  }),
                },
                `restriction`,
              ),
            ]),
      (t[19] = _),
      (t[20] = T));
  let E = _ == null ? void 0 : `opacity-60`,
    D;
  t[21] !== b ||
  t[22] !== S ||
  t[23] !== a.gizmo.display.description ||
  t[24] !== _
    ? ((D =
        a.gizmo.display.description == null &&
        b == null &&
        S == null &&
        _ == null
          ? void 0
          : (0, J.jsxs)(J.Fragment, {
              children: [
                a.gizmo.display.description == null
                  ? null
                  : (0, J.jsx)(`div`, {
                      className: `line-clamp-1`,
                      children: a.gizmo.display.description,
                    }),
                b == null && S == null
                  ? null
                  : (0, J.jsxs)(`div`, {
                      className: `flex items-center text-xs text-codex-description`,
                      children: [
                        b == null
                          ? null
                          : (0, J.jsx)(v, {
                              id: `chatgptConversations.gpts.discovery.byAuthor`,
                              defaultMessage: `By {author}`,
                              description: `Byline on a GPT discovery card naming the person or organization that created the GPT; author is the creator's display name`,
                              values: { author: b },
                            }),
                        b == null || S == null
                          ? null
                          : (0, J.jsx)(we, { className: `mx-1` }),
                        S == null
                          ? null
                          : (0, J.jsxs)(`span`, {
                              className: `flex items-center gap-1`,
                              children: [
                                (0, J.jsx)(he, { "aria-hidden": !0 }),
                                S,
                              ],
                            }),
                      ],
                    }),
                _ == null
                  ? null
                  : (0, J.jsx)(`div`, {
                      className: `text-xs text-warning`,
                      children: (0, J.jsx)(at, { restriction: _ }),
                    }),
              ],
            })),
      (t[21] = b),
      (t[22] = S),
      (t[23] = a.gizmo.display.description),
      (t[24] = _),
      (t[25] = D))
    : (D = t[25]);
  let O;
  t[26] === i
    ? (O = t[27])
    : ((O =
        i == null
          ? null
          : (0, J.jsx)(`span`, {
              className: `w-5 text-center text-sm text-secondary`,
              children: i,
            })),
      (t[26] = i),
      (t[27] = O));
  let k;
  t[28] === h
    ? (k = t[29])
    : ((k = (0, J.jsx)(Ce, {
        className: `size-9`,
        customGpt: h,
        presentation: `avatar`,
      })),
      (t[28] = h),
      (t[29] = k));
  let A;
  t[30] !== O || t[31] !== k
    ? ((A = (0, J.jsxs)(`span`, {
        className: `flex items-center gap-2`,
        children: [O, k],
      })),
      (t[30] = O),
      (t[31] = k),
      (t[32] = A))
    : (A = t[32]);
  let j;
  t[33] === _
    ? (j = t[34])
    : ((j =
        _ == null
          ? () => {
              u(!0);
            }
          : void 0),
      (t[33] = _),
      (t[34] = j));
  let M;
  t[35] !== f ||
  t[36] !== D ||
  t[37] !== A ||
  t[38] !== j ||
  t[39] !== T ||
  t[40] !== E
    ? ((M = (0, J.jsx)(Ie, {
        badges: T,
        className: `group justify-center border-none text-base select-none`,
        contentClassName: E,
        description: D,
        descriptionClassName: `flex flex-col gap-0.5 text-codex-description`,
        icon: A,
        iconContainer: !1,
        title: f,
        onClick: j,
      })),
      (t[35] = f),
      (t[36] = D),
      (t[37] = A),
      (t[38] = j),
      (t[39] = T),
      (t[40] = E),
      (t[41] = M))
    : (M = t[41]);
  let N;
  t[42] !== n || t[43] !== l || t[44] !== r || t[45] !== a || t[46] !== w
    ? ((N = l
        ? (0, J.jsx)(qe, {
            accountId: n,
            gizmo: a,
            isOwnerAndWorkspaceAllowsSpecific: r,
            onClose: () => u(!1),
            onStartChat: w,
          })
        : null),
      (t[42] = n),
      (t[43] = l),
      (t[44] = r),
      (t[45] = a),
      (t[46] = w),
      (t[47] = N))
    : (N = t[47]);
  let P;
  return (
    t[48] !== M || t[49] !== N
      ? ((P = (0, J.jsxs)(J.Fragment, { children: [M, N] })),
        (t[48] = M),
        (t[49] = N),
        (t[50] = P))
      : (P = t[50]),
    P
  );
}
function at(e) {
  let t = (0, q.c)(3),
    { restriction: n } = e;
  switch (n) {
    case `fedramp_incompatible`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(v, {
              id: `chatgptConversations.gpts.discovery.fedrampRestricted`,
              defaultMessage: `Unavailable in this workspace's compliance mode`,
              description: `Status below a GPT discovery card explaining that the GPT uses capabilities unavailable in the current compliance workspace`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `openai_gpt_workspace_disabled`:
    case `workspace_disabled`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(v, {
              id: `chatgptConversations.gpts.discovery.workspaceRestricted`,
              defaultMessage: `Turned off by your workspace admin`,
              description: `Status below a GPT discovery card explaining that the current workspace administrator has disabled access to it`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `interactions_disabled`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(v, {
              id: `chatgptConversations.gpts.discovery.interactionsDisabled`,
              defaultMessage: `Temporarily unavailable`,
              description: `Status below a GPT discovery card explaining that conversations with this GPT are currently disabled`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
function ot() {
  let e = (0, q.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, J.jsx)(a, { className: `icon-md` })), (e[0] = t))
    : (t = e[0]);
  let n;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, J.jsxs)(`div`, {
          "aria-live": `polite`,
          className: `flex min-h-48 flex-1 items-center justify-center`,
          role: `status`,
          children: [
            t,
            (0, J.jsx)(`span`, {
              className: `sr-only`,
              children: (0, J.jsx)(v, {
                id: `chatgptConversations.gpts.discovery.loading`,
                defaultMessage: `Loading GPTs`,
                description: `Screen-reader status announced while the GPT discovery page is loading directory or search results`,
              }),
            }),
          ],
        })),
        (e[1] = n))
      : (n = e[1]),
    n
  );
}
function st(e) {
  let t = (0, q.c)(8),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, J.jsx)(v, {
        id: `chatgptConversations.gpts.discovery.retry`,
        defaultMessage: `Try again`,
        description: `Button label for retrying the GPT discovery or search request after it fails`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === n
    ? (i = t[2])
    : ((i = (0, J.jsx)(_, {
        color: `secondary`,
        type: `button`,
        onClick: n,
        children: r,
      })),
      (t[1] = n),
      (t[2] = i));
  let a;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, J.jsx)(b, {})), (t[3] = a))
    : (a = t[3]);
  let o, s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, J.jsx)(v, {
        id: `chatgptConversations.gpts.discovery.error`,
        defaultMessage: `GPTs couldn't be loaded`,
        description: `Error-state title on the GPT discovery page when the directory or search request fails`,
      })),
      (s = (0, J.jsx)(v, {
        id: `chatgptConversations.gpts.discovery.errorDescription`,
        defaultMessage: `Check your connection and try again`,
        description: `Short recovery guidance below the GPT discovery page error title`,
      })),
      (t[4] = o),
      (t[5] = s))
    : ((o = t[4]), (s = t[5]));
  let c;
  return (
    t[6] === i
      ? (c = t[7])
      : ((c = (0, J.jsx)(V, {
          actions: i,
          illustration: a,
          illustrationSize: `icon`,
          layout: `page`,
          title: o,
          description: s,
        })),
        (t[6] = i),
        (t[7] = c)),
    c
  );
}
var q, ct, J, Y, lt;
function ut() {
  return (ut = e(() => {
    ((q = R()),
      ce(),
      I(),
      (ct = P()),
      y(),
      A(),
      l(),
      Se(),
      be(),
      Ee(),
      x(),
      z(),
      ve(),
      d(),
      Fe(),
      _e(),
      g(),
      Pe(),
      c(),
      Ae(),
      K(),
      Ge(),
      ae(),
      (J = F()),
      (Y = 12),
      (lt = 6));
  }))();
}
function dt(e) {
  let t = (0, ft.c)(14),
    { asMenuItem: n, onNavigate: r } = e,
    i = n !== void 0 && n,
    a = oe(s),
    o = L(),
    c = le(),
    l = j(fe, `2513446768`),
    u = O(`2160578039`),
    d = B(ne),
    f = B(h),
    m;
  t[0] === l
    ? (m = t[1])
    : ((m = l?.get(`disable_gpt_creation`, !1)), (t[0] = l), (t[1] = m));
  let g = m === !0;
  if (g && (!u || d == null)) return null;
  let y;
  t[2] !== d ||
  t[3] !== i ||
  t[4] !== g ||
  t[5] !== o ||
  t[6] !== r ||
  t[7] !== a ||
  t[8] !== f ||
  t[9] !== c
    ? ((y = (e) => {
        if (g && !e) return null;
        let t = () => {
            let t = a.get(ne);
            if (
              !c
                .getDynamicConfig(`2513446768`)
                .get(`disable_gpt_creation`, !1) ||
              (c.checkGate(`2160578039`) &&
                c.checkGate(`1663164947`) &&
                t != null &&
                t === d &&
                e)
            ) {
              if (c.checkGate(`2160578039`) && t != null) {
                (w(a, pt, { accountId: t }), r?.());
                return;
              }
              (o(De), r?.());
            }
          },
          n = (0, X.jsx)(v, {
            id: `chatgptConversations.gpts.create.button`,
            defaultMessage: `Create`,
            description: `Action on GPT discovery that opens creation options during migration to plugins, or the GPT editor before migration is enabled`,
          });
        return i
          ? (0, X.jsx)(N.Item, { onClick: t, children: n })
          : (0, X.jsxs)(_, {
              color: `primary`,
              size: `toolbar`,
              uniformAtMobile: f,
              onClick: t,
              children: [
                (0, X.jsx)(p, {}),
                (0, X.jsx)(`span`, {
                  className: f ? `browser:max-md:sr-only` : void 0,
                  children: n,
                }),
              ],
            });
      }),
      (t[2] = d),
      (t[3] = i),
      (t[4] = g),
      (t[5] = o),
      (t[6] = r),
      (t[7] = a),
      (t[8] = f),
      (t[9] = c),
      (t[10] = y))
    : (y = t[10]);
  let b = y,
    x;
  return (
    t[11] !== g || t[12] !== b
      ? ((x = g
          ? (0, X.jsx)(Me, {
              mode: `browse`,
              children: (e) => {
                let { canCreatePlugin: t } = e;
                return b(t);
              },
            })
          : b(!1)),
        (t[11] = g),
        (t[12] = b),
        (t[13] = x))
      : (x = t[13]),
    x
  );
}
var ft, X, pt;
function mt() {
  return (mt = e(() => {
    ((ft = R()),
      Te(),
      I(),
      y(),
      A(),
      t(),
      x(),
      se(),
      z(),
      me(),
      f(),
      je(),
      g(),
      D(),
      u(),
      M(),
      (X = F()),
      n(),
      (pt = T(
        async () =>
          (
            await C(
              async () => {
                let { GptCreatePluginPrompt: e } = await import(
                  `./gpt-create-plugin-prompt-ff78f8a6727b.js`
                );
                return { GptCreatePluginPrompt: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
              import.meta.url,
            )
          ).GptCreatePluginPrompt,
      )));
  }))();
}
function ht(e) {
  let t = (0, Z.c)(19),
    { showMigrationAction: n } = e,
    r = n === void 0 || n,
    i = L(),
    a = O(`2160578039`),
    s = E(`2562735250`),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.get(`enabled`, !1)), (t[0] = s), (t[1] = c));
  let l = c,
    { accountId: u, authMethod: d, isLoading: f, userId: p } = o(),
    m;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { preview: !1 }), (t[2] = m))
    : (m = t[2]);
  let { data: h } = ke(void 0, m),
    g = Ne(h, O(`1355972088`)),
    _ = E(`2826703856`),
    v;
  t[3] === _
    ? (v = t[4])
    : ((v = _.get(`enable_gpt_fe_controls`, !1)), (t[3] = _), (t[4] = v));
  let y = v,
    b =
      a &&
      l &&
      u != null &&
      h?.id === u &&
      h.structure === `workspace` &&
      (g || y),
    { data: x, isPending: S, isError: C } = j(ie, u ?? ``, { enabled: b });
  if (!a || f) return null;
  if (d == null) {
    let e;
    return (
      t[5] === i
        ? (e = t[6])
        : ((e = (0, Q.jsx)(W, { onExplore: () => void i(`/plugins`) })),
          (t[5] = i),
          (t[6] = e)),
      e
    );
  }
  if (u == null || p == null || h?.id !== u) return null;
  if (h.plan_type === `free` || h.plan_type === `guest` || !l) {
    let e;
    return (
      t[7] === i
        ? (e = t[8])
        : ((e = (0, Q.jsx)(W, { onExplore: () => void i(`/plugins`) })),
          (t[7] = i),
          (t[8] = e)),
      e
    );
  }
  if (b && S) return null;
  let w = b && !C && x?.permissions != null && !H(h, g, x.permissions);
  if (!H(h, g, x?.permissions) && !w) {
    let e;
    return (
      t[9] === i
        ? (e = t[10])
        : ((e = (0, Q.jsx)(W, { onExplore: () => void i(`/plugins`) })),
          (t[9] = i),
          (t[10] = e)),
      e
    );
  }
  let T = `${u}:${p}`,
    D = x?.permissions,
    k;
  return (
    t[11] !== h ||
    t[12] !== w ||
    t[13] !== g ||
    t[14] !== r ||
    t[15] !== T ||
    t[16] !== D ||
    t[17] !== p
      ? ((k = (0, Q.jsx)(
          gt,
          {
            account: h,
            userId: p,
            showMigrationAction: r,
            permissionDenied: w,
            permissions: D,
            rbacEnabled: g,
          },
          T,
        )),
        (t[11] = h),
        (t[12] = w),
        (t[13] = g),
        (t[14] = r),
        (t[15] = T),
        (t[16] = D),
        (t[17] = p),
        (t[18] = k))
      : (k = t[18]),
    k
  );
}
function gt(e) {
  let t = (0, Z.c)(23),
    {
      showMigrationAction: n,
      account: r,
      userId: i,
      permissionDenied: a,
      permissions: o,
      rbacEnabled: s,
    } = e,
    c = L(),
    l;
  t[0] !== r.account_user_id ||
  t[1] !== r.account_user_role ||
  t[2] !== r.id ||
  t[3] !== a ||
  t[4] !== o ||
  t[5] !== s ||
  t[6] !== i
    ? ((l = [
        `chatgpt-gizmos`,
        r.id,
        `has-migratable-owned-gpt`,
        i,
        r.account_user_id,
        r.account_user_role,
        a,
        o,
        s,
      ]),
      (t[0] = r.account_user_id),
      (t[1] = r.account_user_role),
      (t[2] = r.id),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = i),
      (t[7] = l))
    : (l = t[7]);
  let u;
  t[8] !== r || t[9] !== a || t[10] !== o || t[11] !== s || t[12] !== i
    ? ((u = async (e) => {
        let { signal: t } = e,
          n;
        do {
          let { list: e } = await G({
            cutId: `mine`,
            limit: 20,
            cursor: n,
            signal: t,
          });
          if (
            e.items.some((e) => {
              let { resource: t } = e;
              return a
                ? !t.gizmo.migrated_plugin_id &&
                    ze({
                      resource: t,
                      account: r,
                      accountId: r.id,
                      permissions: o,
                      rbacEnabled: s,
                    })
                : t.gizmo.current_user_permission?.can_view_config &&
                    t.gizmo.current_user_permission.can_write &&
                    Re({
                      resource: t,
                      account: r,
                      accountId: r.id,
                      userId: i,
                      enabled: !0,
                    });
            })
          )
            return !0;
          n = e.cursor ?? void 0;
        } while (n != null);
        return !1;
      }),
      (t[8] = r),
      (t[9] = a),
      (t[10] = o),
      (t[11] = s),
      (t[12] = i),
      (t[13] = u))
    : (u = t[13]);
  let d;
  t[14] !== l || t[15] !== u
    ? ((d = { queryKey: l, queryFn: u, staleTime: k.ONE_MINUTE }),
      (t[14] = l),
      (t[15] = u),
      (t[16] = d))
    : (d = t[16]);
  let { data: f, isError: p } = te(d);
  if (!p && f == null) return null;
  if (p || !f) {
    let e;
    return (
      t[17] === c
        ? (e = t[18])
        : ((e = (0, Q.jsx)(W, { onExplore: () => void c(`/plugins`) })),
          (t[17] = c),
          (t[18] = e)),
      e
    );
  }
  let m;
  return (
    t[19] !== c || t[20] !== a || t[21] !== n
      ? ((m = a
          ? (0, Q.jsx)(He, { surface: `directory` })
          : (0, Q.jsx)(Ve, {
              surface: `directory`,
              onMigrate: n ? () => void c(ee) : void 0,
            })),
        (t[19] = c),
        (t[20] = a),
        (t[21] = n),
        (t[22] = m))
      : (m = t[22]),
    m
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = R()),
      ue(),
      I(),
      A(),
      r(),
      S(),
      ge(),
      u(),
      c(),
      K(),
      ae(),
      Le(),
      Be(),
      (Q = F()));
  }))();
}
export {
  st as a,
  $e as c,
  K as d,
  mt as i,
  ut as l,
  $ as n,
  ot as o,
  dt as r,
  Je as s,
  ht as t,
  G as u,
};
//# sourceMappingURL=directory-banner-9ee9cbbbc54f.js.map
