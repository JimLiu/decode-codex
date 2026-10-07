import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D7t as n,
  GJt as r,
  Gjt as i,
  K$ as a,
  KF as o,
  KJt as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  Q7 as f,
  QT as p,
  R$ as m,
  Rin as h,
  U$ as g,
  W$ as _,
  WF as v,
  Wjt as y,
  XT as b,
  Y5t as x,
  Z7 as S,
  _7t as C,
  ajt as w,
  cfn as T,
  cjt as E,
  eln as D,
  f7t as O,
  i7t as k,
  ikt as A,
  kAt as j,
  mkt as M,
  sfn as N,
  vtt as P,
  y7t as F,
} from "./app-shared-122c56612a72.js";
import {
  $qt as I,
  B0t as L,
  G7 as R,
  Ju as z,
  K7 as B,
  Mqt as V,
  Q7 as H,
  Qqt as U,
  a9 as ee,
  cX as W,
  fX as G,
  i9 as te,
  jqt as K,
  lX as q,
  q0t as ne,
  q7 as re,
  qu as ie,
  s9 as J,
  t9 as Y,
  uX as X,
} from "./app-initial-69cd8dbddec5.js";
import { n as Z, t as ae } from "./page-header-button-8eeebfda4589.js";
import { n as oe, r as se, t as ce } from "./skills-page-grid-df9fa3ff862f.js";
import { n as le, t as ue } from "./workspace-agent-icon-aeb2c0f118ea.js";
import { n as de, t as fe } from "./agent-menu-f28f3c42172d.js";
var pe;
function me() {
  return (me = e(() => {
    (O(),
      M(),
      s(),
      i(),
      E(),
      R(),
      (pe = n(r, (e, { get: t }) => {
        let n = t(A);
        return {
          enabled: n != null && t(B) === !0,
          initialPageParam: null,
          queryKey:
            typeof e == `string`
              ? [`workspace-agents`, n, e]
              : [`workspace-agents`, `directory`, n, e.query],
          queryFn: ({ pageParam: t, signal: n }) =>
            typeof e == `string`
              ? w.safeGet(`/hermes/agents`, {
                  parameters: { query: { cursor: t, limit: 50, list_type: e } },
                  signal: n,
                })
              : e.query.length === 0
                ? w.safeGet(`/hermes/workspace-store/agents`, {
                    parameters: { query: { cursor: t, limit: 50 } },
                    signal: n,
                  })
                : w.safeGet(`/hermes/workspace-store/agents/search`, {
                    parameters: {
                      query: { cursor: t, limit: 50, query: e.query },
                    },
                    signal: n,
                  }),
          getNextPageParam: (e) => e.next_cursor ?? void 0,
          refetchOnMount: !0,
          retry: !1,
          staleTime: y.ONE_MINUTE,
        };
      })));
  }))();
}
var he, ge;
function _e() {
  return (_e = e(() => {
    ((he = `_legacyMobileTitle_ioade_2`), (ge = { legacyMobileTitle: he }));
  }))();
}
function ve() {
  let e = (0, Q.c)(96),
    t = h(),
    n = k(),
    r = F(o),
    i = F(re),
    { data: a } = ne(),
    [s, u] = (0, Ae.useState)(``),
    [d, p] = (0, Ae.useState)(`recent`),
    g,
    _,
    v,
    y,
    x,
    C,
    w,
    T,
    E,
    D,
    O,
    A,
    j,
    M,
    N,
    P,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    U;
  if (
    e[0] !== a?.name ||
    e[1] !== i ||
    e[2] !== r ||
    e[3] !== t ||
    e[4] !== n ||
    e[5] !== s
  ) {
    U = a?.name?.trim() || null;
    let o;
    (e[30] === s
      ? (o = e[31])
      : ((o = s.trim().slice(0, 200)), (e[30] = s), (e[31] = o)),
      (y = o));
    let d;
    e[32] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((d = (0, $.jsx)(l, {
          id: `workspaceAgents.index.pageTitle`,
          defaultMessage: `Workspace Agents`,
          description: `Title of the Agents index page`,
        })),
        (e[32] = d))
      : (d = e[32]);
    let h = d;
    ((N = `flex h-full min-h-0 flex-col bg-surface text-default`),
      (v = ee),
      (B = !r),
      (V = r),
      (H = r ? `pt-2` : void 0),
      (w = r ? `medium` : `default`),
      (T = r));
    let k = i !== !1,
      F;
    e[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((F = (0, $.jsx)(l, {
          id: `workspaceAgents.buildPermissionRequired`,
          defaultMessage: `You don’t have permission to build agents`,
          description: `Tooltip on disabled agent creation or publishing actions when the current workspace does not grant agent-building permission`,
        })),
        (e[33] = F))
      : (F = e[33]);
    let W;
    (e[34] !== i || e[35] !== r || e[36] !== n
      ? ((W = r
          ? (0, $.jsx)(ae, {
              color: `primary`,
              disabled: i !== !0,
              icon: { 16: S, 20: f },
              squareOnMobile: !0,
              onClick: () => {
                n(m);
              },
              children: (0, $.jsx)(`span`, {
                className: `browser:max-md:sr-only`,
                children: (0, $.jsx)(l, {
                  id: `workspaceAgents.index.create`,
                  defaultMessage: `Create`,
                  description: `Button that opens the native Workspace Agent editor to create an agent`,
                }),
              }),
            })
          : (0, $.jsx)(c, {
              color: `primary`,
              size: `medium`,
              disabled: i !== !0,
              onClick: () => {
                n(m);
              },
              children: (0, $.jsx)(l, {
                id: `workspaceAgents.index.create`,
                defaultMessage: `Create`,
                description: `Button that opens the native Workspace Agent editor to create an agent`,
              }),
            })),
        (e[34] = i),
        (e[35] = r),
        (e[36] = n),
        (e[37] = W))
      : (W = e[37]),
      e[38] !== k || e[39] !== W
        ? ((E = (0, $.jsx)(b, { disabled: k, tooltipContent: F, children: W })),
          (e[38] = k),
          (e[39] = W),
          (e[40] = E))
        : (E = e[40]),
      (D = r ? `sticky` : `page`),
      (O = r ? `compact` : `inset`));
    let G = r ? `toolbar-compact` : `default`,
      K;
    e[41] === t
      ? (K = e[42])
      : ((K = t.formatMessage({
          id: `workspaceAgents.index.search.label`,
          defaultMessage: `Search agents`,
          description: `Accessible label for the Agents search input`,
        })),
        (e[41] = t),
        (e[42] = K));
    let q;
    (e[43] === t
      ? (q = e[44])
      : ((q = t.formatMessage({
          id: `workspaceAgents.index.search.placeholder`,
          defaultMessage: `Search agents`,
          description: `Placeholder for the Agents search input`,
        })),
        (e[43] = t),
        (e[44] = q)),
      e[45] !== s || e[46] !== G || e[47] !== K || e[48] !== q
        ? ((A = {
            variant: G,
            id: `workspace-agents-search`,
            label: K,
            onSearchQueryChange: u,
            placeholder: q,
            searchQuery: s,
          }),
          (e[45] = s),
          (e[46] = G),
          (e[47] = K),
          (e[48] = q),
          (e[49] = A))
        : (A = e[49]),
      e[50] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, $.jsx)(l, {
            id: `workspaceAgents.index.subtitle`,
            defaultMessage: `Keep work moving 24/7 with agents`,
            description: `Subtitle on the Agents index page`,
          })),
          (e[50] = j))
        : (j = e[50]),
      e[51] === r
        ? (M = e[52])
        : ((M = r
            ? (0, $.jsxs)($.Fragment, {
                children: [
                  (0, $.jsx)(`span`, {
                    className: `browser:max-md:hidden`,
                    children: h,
                  }),
                  (0, $.jsx)(`span`, {
                    className: `hidden browser:max-md:inline`,
                    children: (0, $.jsx)(l, {
                      id: `workspaceAgents.index.mobilePageTitle`,
                      defaultMessage: `Agents`,
                      description: `Short title for the Agents index page when the Slate mobile header has limited room beside search and create controls`,
                    }),
                  }),
                ],
              })
            : (0, $.jsx)(`span`, {
                className: ge.legacyMobileTitle,
                children: h,
              })),
          (e[51] = r),
          (e[52] = M)),
      (_ = te),
      (z = !r),
      (g = ie),
      e[53] === t
        ? (L = e[54])
        : ((L = t.formatMessage({
            id: `workspaceAgents.index.views.ariaLabel`,
            defaultMessage: `Agent views`,
            description: `Accessible label for the Agents page tabs`,
          })),
          (e[53] = t),
          (e[54] = L)),
      (R = p),
      e[55] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = {
            id: `recent`,
            label: (0, $.jsx)(l, {
              id: `workspaceAgents.index.view.recent`,
              defaultMessage: `Recently used`,
              description: `Tab for recently used agents`,
            }),
          }),
          (e[55] = P))
        : (P = e[55]),
      e[56] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = {
            id: `owned`,
            label: (0, $.jsx)(l, {
              id: `workspaceAgents.index.view.mine`,
              defaultMessage: `Built by me`,
              description: `Tab for agents built by the current user`,
            }),
          }),
          (e[56] = I))
        : (I = e[56]),
      (x = `directory`),
      (C =
        U == null
          ? t.formatMessage({
              id: `workspaceAgents.index.view.teamDirectory`,
              defaultMessage: `Team directory`,
              description: `Fallback tab label for the workspace agent directory`,
            })
          : t.formatMessage(
              {
                id: `workspaceAgents.index.view.workspaceDirectory`,
                defaultMessage: `{workspaceName} directory`,
                description: `Tab label for the current workspace agent directory`,
              },
              { workspaceName: U },
            )),
      (e[0] = a?.name),
      (e[1] = i),
      (e[2] = r),
      (e[3] = t),
      (e[4] = n),
      (e[5] = s),
      (e[6] = g),
      (e[7] = _),
      (e[8] = v),
      (e[9] = y),
      (e[10] = x),
      (e[11] = C),
      (e[12] = w),
      (e[13] = T),
      (e[14] = E),
      (e[15] = D),
      (e[16] = O),
      (e[17] = A),
      (e[18] = j),
      (e[19] = M),
      (e[20] = N),
      (e[21] = P),
      (e[22] = I),
      (e[23] = L),
      (e[24] = R),
      (e[25] = z),
      (e[26] = B),
      (e[27] = V),
      (e[28] = H),
      (e[29] = U));
  } else
    ((g = e[6]),
      (_ = e[7]),
      (v = e[8]),
      (y = e[9]),
      (x = e[10]),
      (C = e[11]),
      (w = e[12]),
      (T = e[13]),
      (E = e[14]),
      (D = e[15]),
      (O = e[16]),
      (A = e[17]),
      (j = e[18]),
      (M = e[19]),
      (N = e[20]),
      (P = e[21]),
      (I = e[22]),
      (L = e[23]),
      (R = e[24]),
      (z = e[25]),
      (B = e[26]),
      (V = e[27]),
      (H = e[28]),
      (U = e[29]));
  let W;
  e[57] !== x || e[58] !== C
    ? ((W = { id: x, label: C }), (e[57] = x), (e[58] = C), (e[59] = W))
    : (W = e[59]);
  let G;
  e[60] !== W || e[61] !== P || e[62] !== I
    ? ((G = [P, I, W]), (e[60] = W), (e[61] = P), (e[62] = I), (e[63] = G))
    : (G = e[63]);
  let K;
  e[64] !== g || e[65] !== G || e[66] !== L || e[67] !== R || e[68] !== d
    ? ((K = (0, $.jsx)(g, {
        ariaLabel: L,
        onSelect: R,
        options: G,
        selectedId: d,
        size: `toolbar`,
      })),
      (e[64] = g),
      (e[65] = G),
      (e[66] = L),
      (e[67] = R),
      (e[68] = d),
      (e[69] = K))
    : (K = e[69]);
  let q;
  e[70] !== _ || e[71] !== K || e[72] !== z
    ? ((q = (0, $.jsx)(_, { inset: z, children: K })),
      (e[70] = _),
      (e[71] = K),
      (e[72] = z),
      (e[73] = q))
    : (q = e[73]);
  let J = y.length > 0 ? `directory` : d,
    Y;
  e[74] !== y || e[75] !== J || e[76] !== U
    ? ((Y = (0, $.jsx)(ye, { kind: J, query: y, workspaceName: U })),
      (e[74] = y),
      (e[75] = J),
      (e[76] = U),
      (e[77] = Y))
    : (Y = e[77]);
  let X;
  e[78] !== v ||
  e[79] !== w ||
  e[80] !== T ||
  e[81] !== E ||
  e[82] !== D ||
  e[83] !== O ||
  e[84] !== A ||
  e[85] !== j ||
  e[86] !== M ||
  e[87] !== q ||
  e[88] !== Y ||
  e[89] !== B ||
  e[90] !== V ||
  e[91] !== H
    ? ((X = (0, $.jsxs)(v, {
        animateContentLayout: B,
        collapseHeaderOnScroll: V,
        contentClassName: H,
        contentWidth: w,
        expandSearchWhenWrapped: T,
        headerAction: E,
        headerPlacement: D,
        headerVariant: O,
        search: A,
        subtitle: j,
        title: M,
        children: [q, Y],
      })),
      (e[78] = v),
      (e[79] = w),
      (e[80] = T),
      (e[81] = E),
      (e[82] = D),
      (e[83] = O),
      (e[84] = A),
      (e[85] = j),
      (e[86] = M),
      (e[87] = q),
      (e[88] = Y),
      (e[89] = B),
      (e[90] = V),
      (e[91] = H),
      (e[92] = X))
    : (X = e[92]);
  let Z;
  return (
    e[93] !== N || e[94] !== X
      ? ((Z = (0, $.jsx)(`div`, { className: N, children: X })),
        (e[93] = N),
        (e[94] = X),
        (e[95] = Z))
      : (Z = e[95]),
    Z
  );
}
function ye(e) {
  let t = (0, Q.c)(33),
    { kind: n, query: r, workspaceName: i } = e,
    a = n === `recent` ? `used` : `created`,
    o;
  t[0] !== n || t[1] !== a || t[2] !== r
    ? ((o = n === `directory` ? { query: r } : a),
      (t[0] = n),
      (t[1] = a),
      (t[2] = r),
      (t[3] = o))
    : (o = t[3]);
  let {
    data: s,
    isPending: c,
    isError: u,
    refetch: d,
    fetchNextPage: f,
    hasNextPage: p,
    isFetchingNextPage: m,
  } = C(pe, o);
  if (c) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(U, {
            debugName: `WorkspaceAgents`,
            fillParent: !0,
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (u) {
    let e = r.length > 0,
      n;
    t[5] === d ? (n = t[6]) : ((n = () => void d()), (t[5] = d), (t[6] = n));
    let i;
    return (
      t[7] !== e || t[8] !== n
        ? ((i = (0, $.jsx)(Ee, { isSearch: e, onRetry: n })),
          (t[7] = e),
          (t[8] = n),
          (t[9] = i))
        : (i = t[9]),
      i
    );
  }
  let h, g;
  if (t[10] !== s?.pages || t[11] !== n || t[12] !== r || t[13] !== i) {
    g = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = (0, ke.default)(s?.pages.flatMap(be) ?? [], `id`);
      if (e.length === 0) {
        if (n !== `directory`) {
          let e;
          (t[16] === n
            ? (e = t[17])
            : ((e = (0, $.jsx)(Te, { kind: n })), (t[16] = n), (t[17] = e)),
            (g = e));
          break bb0;
        }
        let e;
        (t[18] === r
          ? (e = t[19])
          : ((e =
              r.length > 0
                ? (0, $.jsx)(K, {
                    layout: `page`,
                    title: (0, $.jsx)(l, {
                      id: `workspaceAgents.index.search.empty.title`,
                      defaultMessage: `No agents found for “{query}”`,
                      description: `Empty state when no Workspace Agents match a directory search`,
                      values: { query: r },
                    }),
                  })
                : (0, $.jsx)(K, {
                    layout: `page`,
                    title: (0, $.jsx)(l, {
                      id: `workspaceAgents.index.directory.empty.title`,
                      defaultMessage: `No agents in team directory`,
                      description: `Empty-state title for an empty workspace agent directory`,
                    }),
                    description: (0, $.jsx)(l, {
                      id: `workspaceAgents.index.directory.empty.description`,
                      defaultMessage: `List agents in the team directory so anyone from your workspace can use them`,
                      description: `Description for an empty workspace agent directory`,
                    }),
                  })),
            (t[18] = r),
            (t[19] = e)),
          (g = e));
        break bb0;
      }
      let a;
      (t[20] !== n || t[21] !== i
        ? ((a = (e) =>
            (0, $.jsx)(xe, { agent: e, kind: n, workspaceName: i }, e.id)),
          (t[20] = n),
          (t[21] = i),
          (t[22] = a))
        : (a = t[22]),
        (h = e.map(a)));
    }
    ((t[10] = s?.pages),
      (t[11] = n),
      (t[12] = r),
      (t[13] = i),
      (t[14] = h),
      (t[15] = g));
  } else ((h = t[14]), (g = t[15]));
  if (g !== Symbol.for(`react.early_return_sentinel`)) return g;
  let _ = h,
    v;
  t[23] === f ? (v = t[24]) : ((v = () => void f()), (t[23] = f), (t[24] = v));
  let y;
  t[25] !== p || t[26] !== m || t[27] !== v
    ? ((y = (0, $.jsx)(De, {
        hasNextPage: p,
        isFetchingNextPage: m,
        onLoadMore: v,
      })),
      (t[25] = p),
      (t[26] = m),
      (t[27] = v),
      (t[28] = y))
    : (y = t[28]);
  let b = y,
    x;
  return (
    t[29] !== n || t[30] !== b || t[31] !== _
      ? ((x =
          n === `directory`
            ? (0, $.jsxs)(ce, {
                className: `flex flex-col gap-4`,
                children: [(0, $.jsx)(oe, { gap: `catalog`, children: _ }), b],
              })
            : (0, $.jsxs)(`div`, {
                className: `flex flex-col select-none`,
                children: [_, b],
              })),
        (t[29] = n),
        (t[30] = b),
        (t[31] = _),
        (t[32] = x))
      : (x = t[32]),
    x
  );
}
function be(e) {
  return e.items;
}
function xe(e) {
  let t = (0, Q.c)(42),
    { agent: n, kind: r, workspaceName: i } = e,
    a = i === void 0 ? null : i,
    o = h(),
    s = k(),
    c = n.latest_published_version_id == null,
    u;
  t[0] !== n.name || t[1] !== o
    ? ((u =
        n.name.trim() ||
        o.formatMessage({
          id: `workspaceAgents.index.unnamed`,
          defaultMessage: `Unnamed agent`,
          description: `Fallback name for a Workspace Agent without a name`,
        })),
      (t[0] = n.name),
      (t[1] = o),
      (t[2] = u))
    : (u = t[2]);
  let d = u,
    f;
  t[3] === n.id ? (f = t[4]) : ((f = g(n.id)), (t[3] = n.id), (t[4] = f));
  let p = f,
    m;
  if (r === `owned`) {
    let e;
    (t[5] !== n || t[6] !== a
      ? ((e = (0, $.jsx)(Ce, { agent: n, workspaceName: a })),
        (t[5] = n),
        (t[6] = a),
        (t[7] = e))
      : (e = t[7]),
      (m = e));
  } else if (r === `recent`) {
    let e;
    (t[8] === n
      ? (e = t[9])
      : ((e = (0, $.jsx)(we, { agent: n })), (t[8] = n), (t[9] = e)),
      (m = e));
  } else {
    let e;
    t[10] !== n.description || t[11] !== n.tagline
      ? ((e =
          n.tagline.trim() ||
          n.description.trim() ||
          (0, $.jsx)(l, {
            id: `workspaceAgents.index.noDescription`,
            defaultMessage: `No description`,
            description: `Fallback description for an agent directory row`,
          })),
        (t[10] = n.description),
        (t[11] = n.tagline),
        (t[12] = e))
      : (e = t[12]);
    let r;
    t[13] === e
      ? (r = t[14])
      : ((r = (0, $.jsx)(`span`, { children: e })), (t[13] = e), (t[14] = r));
    let i;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(W, { className: `mx-1` })), (t[15] = i))
      : (i = t[15]);
    let a;
    t[16] === n.creator_name
      ? (a = t[17])
      : ((a =
          n.creator_name?.trim() ||
          (0, $.jsx)(l, {
            id: `workspaceAgents.index.unknownAuthor`,
            defaultMessage: `Unknown author`,
            description: `Fallback creator name for an agent directory row`,
          })),
        (t[16] = n.creator_name),
        (t[17] = a));
    let o;
    t[18] === a
      ? (o = t[19])
      : ((o = (0, $.jsx)(`span`, { children: a })), (t[18] = a), (t[19] = o));
    let s;
    (t[20] !== r || t[21] !== o
      ? ((s = (0, $.jsxs)($.Fragment, { children: [r, i, o] })),
        (t[20] = r),
        (t[21] = o),
        (t[22] = s))
      : (s = t[22]),
      (m = s));
  }
  let v;
  t[23] === n.icon
    ? (v = t[24])
    : ((v = (0, $.jsx)(ue, { icon: n.icon, size: 40 })),
      (t[23] = n.icon),
      (t[24] = v));
  let y;
  t[25] !== n.id || t[26] !== p || t[27] !== c || t[28] !== r || t[29] !== s
    ? ((y = () => {
        if (r === `owned` && c) {
          s(p);
          return;
        }
        s(_(n.id));
      }),
      (t[25] = n.id),
      (t[26] = p),
      (t[27] = c),
      (t[28] = r),
      (t[29] = s),
      (t[30] = y))
    : (y = t[30]);
  let b = r === `owned`,
    x;
  t[31] !== n || t[32] !== b
    ? ((x = (0, $.jsx)(Se, { agent: n, canEdit: b })),
      (t[31] = n),
      (t[32] = b),
      (t[33] = x))
    : (x = t[33]);
  let S;
  t[34] === m
    ? (S = t[35])
    : ((S = (0, $.jsx)(`span`, { className: `block truncate`, children: m })),
      (t[34] = m),
      (t[35] = S));
  let C;
  return (
    t[36] !== d || t[37] !== v || t[38] !== y || t[39] !== x || t[40] !== S
      ? ((C = (0, $.jsx)(H, {
          ariaLabel: d,
          compactSecondLine: !0,
          hasInteractiveContent: !0,
          icon: v,
          isSelected: !1,
          onSelect: y,
          rightText: x,
          rightTextPosition: `center`,
          secondLine: S,
          title: d,
        })),
        (t[36] = d),
        (t[37] = v),
        (t[38] = y),
        (t[39] = x),
        (t[40] = S),
        (t[41] = C))
      : (C = t[41]),
    C
  );
}
function Se(e) {
  let t = (0, Q.c)(11),
    { agent: n, canEdit: r } = e,
    i = k(),
    a = n.latest_published_version_id != null,
    o;
  t[0] !== n.id || t[1] !== r || t[2] !== i
    ? ((o = r
        ? (0, $.jsx)(c, {
            color: `ghost`,
            size: `toolbar`,
            onClick: (e) => {
              (e.stopPropagation(), i(g(n.id)));
            },
            children: (0, $.jsx)(l, {
              id: `workspaceAgents.index.edit`,
              defaultMessage: `Edit`,
              description: `Action that opens an agent in the native draft editor`,
            }),
          })
        : null),
      (t[0] = n.id),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] !== n || t[5] !== r || t[6] !== a
    ? ((s = a || r ? (0, $.jsx)(fe, { agent: n, isPublished: a }) : null),
      (t[4] = n),
      (t[5] = r),
      (t[6] = a),
      (t[7] = s))
    : (s = t[7]);
  let u;
  return (
    t[8] !== o || t[9] !== s
      ? ((u = (0, $.jsxs)(`span`, {
          className: `pointer-events-auto flex items-center gap-1`,
          children: [o, s],
        })),
        (t[8] = o),
        (t[9] = s),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
function Ce(e) {
  let t = (0, Q.c)(10),
    { agent: n, workspaceName: r } = e;
  if (n.latest_published_version_id == null) {
    let e;
    return (
      t[0] === n.updated_at
        ? (e = t[1])
        : ((e = (0, $.jsx)(l, {
            id: `workspaceAgents.index.draftEdited`,
            defaultMessage: `Draft · Edited {time}`,
            description: `Status and last edit time for an unpublished agent`,
            values: { time: (0, $.jsx)(X, { dateString: n.updated_at }) },
          })),
          (t[0] = n.updated_at),
          (t[1] = e)),
      e
    );
  }
  let i;
  t[2] !== n || t[3] !== r
    ? ((i = Oe(n, r)), (t[2] = n), (t[3] = r), (t[4] = i))
    : (i = t[4]);
  let a;
  t[5] === n.updated_at
    ? (a = t[6])
    : ((a = (0, $.jsx)(X, { dateString: n.updated_at })),
      (t[5] = n.updated_at),
      (t[6] = a));
  let o;
  return (
    t[7] !== i || t[8] !== a
      ? ((o = (0, $.jsx)(l, {
          id: `workspaceAgents.index.publishedUpdated`,
          defaultMessage: `{visibility} · Updated {time}`,
          description: `Visibility and last update time for a published agent`,
          values: { visibility: i, time: a },
        })),
        (t[7] = i),
        (t[8] = a),
        (t[9] = o))
      : (o = t[9]),
    o
  );
}
function we(e) {
  let t = (0, Q.c)(7),
    { agent: n } = e,
    r = n.recent_runs?.items?.[0];
  if (n.attention_status === `blocked` || r?.status === `blocked`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(l, {
            id: `workspaceAgents.index.needsAttention`,
            defaultMessage: `Needs your attention`,
            description: `Status for a recently used agent with a blocked run`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let i = n.last_used_at ?? r?.updated_at;
  if (i != null) {
    let e;
    return (
      t[1] === i
        ? (e = t[2])
        : ((e = (0, $.jsx)(l, {
            id: `workspaceAgents.index.lastUsed`,
            defaultMessage: `Used {time}`,
            description: `Last used time for an agent`,
            values: { time: (0, $.jsx)(X, { dateString: i }) },
          })),
          (t[1] = i),
          (t[2] = e)),
      e
    );
  }
  let a;
  t[3] === n.creator_name
    ? (a = t[4])
    : ((a = n.creator_name?.trim()), (t[3] = n.creator_name), (t[4] = a));
  let o = a,
    s;
  return (
    t[5] === o
      ? (s = t[6])
      : ((s = o
          ? (0, $.jsx)(l, {
              id: `workspaceAgents.index.byCreator`,
              defaultMessage: `By {creatorName}`,
              description: `Creator byline for an agent`,
              values: { creatorName: o },
            })
          : (0, $.jsx)(l, {
              id: `workspaceAgents.index.noRecentActivity`,
              defaultMessage: `Recently used`,
              description: `Fallback status for a recently used agent`,
            })),
        (t[5] = o),
        (t[6] = s)),
    s
  );
}
function Te(e) {
  let t = (0, Q.c)(11),
    { kind: n } = e,
    r = h(),
    i,
    a;
  if (n === `recent`) {
    let e;
    (t[0] === r
      ? (e = t[1])
      : ((e = r.formatMessage({
          id: `workspaceAgents.index.recent.empty.title`,
          defaultMessage: `No recently used agents`,
          description: `Empty state for the recently used Agents view`,
        })),
        (t[0] = r),
        (t[1] = e)),
      (i = e));
    let n;
    (t[2] === r
      ? (n = t[3])
      : ((n = r.formatMessage({
          id: `workspaceAgents.index.recent.empty.description`,
          defaultMessage: `Create an agent or browse agents built by your team`,
          description: `Description shown when there are no recently used agents`,
        })),
        (t[2] = r),
        (t[3] = n)),
      (a = n));
  } else {
    let e;
    (t[4] === r
      ? (e = t[5])
      : ((e = r.formatMessage({
          id: `workspaceAgents.index.mine.empty.title`,
          defaultMessage: `You haven’t built any agents yet`,
          description: `Empty state for the current user's Agents view`,
        })),
        (t[4] = r),
        (t[5] = e)),
      (i = e));
    let n;
    (t[6] === r
      ? (n = t[7])
      : ((n = r.formatMessage({
          id: `workspaceAgents.index.mine.empty.description`,
          defaultMessage: `Create agents to run weekly reports, answer Slack questions, and update systems`,
          description: `Description shown when the current user has not built any agents`,
        })),
        (t[6] = r),
        (t[7] = n)),
      (a = n));
  }
  let o;
  return (
    t[8] !== a || t[9] !== i
      ? ((o = (0, $.jsx)(K, { layout: `page`, title: i, description: a })),
        (t[8] = a),
        (t[9] = i),
        (t[10] = o))
      : (o = t[10]),
    o
  );
}
function Ee(e) {
  let t = (0, Q.c)(8),
    { isSearch: n, onRetry: r } = e,
    i = n !== void 0 && n,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = i
        ? (0, $.jsx)(l, {
            id: `workspaceAgents.index.search.error.title`,
            defaultMessage: `Couldn’t search agents`,
            description: `Error shown when agents cannot be searched`,
          })
        : (0, $.jsx)(l, {
            id: `workspaceAgents.index.error.title`,
            defaultMessage: `Couldn’t load agents`,
            description: `Error shown when agents cannot be loaded`,
          })),
      (t[0] = i),
      (t[1] = a));
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsx)(l, {
        id: `workspaceAgents.index.error.retry`,
        defaultMessage: `Retry`,
        description: `Button that retries loading Workspace Agents`,
      })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === r
    ? (s = t[4])
    : ((s = (0, $.jsx)(c, {
        color: `secondary`,
        size: `medium`,
        onClick: r,
        children: o,
      })),
      (t[3] = r),
      (t[4] = s));
  let u;
  return (
    t[5] !== a || t[6] !== s
      ? ((u = (0, $.jsx)(K, { layout: `page`, title: a, actions: s })),
        (t[5] = a),
        (t[6] = s),
        (t[7] = u))
      : (u = t[7]),
    u
  );
}
function De(e) {
  let t = (0, Q.c)(6),
    { hasNextPage: n, isFetchingNextPage: r, onLoadMore: i } = e;
  if (!n) return null;
  let a;
  t[0] === r
    ? (a = t[1])
    : ((a = r
        ? (0, $.jsx)(l, {
            id: `workspaceAgents.index.loadingMore`,
            defaultMessage: `Loading more agents`,
            description: `Button label while more Workspace Agents load`,
          })
        : (0, $.jsx)(l, {
            id: `workspaceAgents.index.loadMore`,
            defaultMessage: `Load more`,
            description: `Button that loads more Workspace Agents`,
          })),
      (t[0] = r),
      (t[1] = a));
  let o;
  return (
    t[2] !== r || t[3] !== i || t[4] !== a
      ? ((o = (0, $.jsx)(c, {
          className: `self-center`,
          color: `ghostActive`,
          disabled: r,
          size: `medium`,
          onClick: i,
          children: a,
        })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function Oe(e, t) {
  return e.store_visible
    ? t == null
      ? (0, $.jsx)(l, {
          id: `workspaceAgents.index.visibility.directoryFallback`,
          defaultMessage: `Published to your workspace’s directory`,
          description: `Visibility label for an agent published to a workspace directory`,
        })
      : (0, $.jsx)(l, {
          id: `workspaceAgents.index.visibility.directory`,
          defaultMessage: `Published to {workspaceName}’s directory`,
          description: `Visibility label for an agent published to the named workspace directory`,
          values: { workspaceName: t },
        })
    : e.is_public
      ? (0, $.jsx)(l, {
          id: `workspaceAgents.index.visibility.shared`,
          defaultMessage: `Shared with your workspace`,
          description: `Visibility label for an agent shared by link in the workspace`,
        })
      : (0, $.jsx)(l, {
          id: `workspaceAgents.index.visibility.private`,
          defaultMessage: `Private to you`,
          description: `Visibility label for an agent visible only to its owner`,
        });
}
var Q, ke, Ae, $;
function je() {
  return (je = e(() => {
    ((Q = N()),
      (ke = t(j(), 1)),
      O(),
      (Ae = T()),
      u(),
      x(),
      L(),
      q(),
      d(),
      G(),
      P(),
      V(),
      Z(),
      J(),
      z(),
      Y(),
      p(),
      I(),
      v(),
      se(),
      de(),
      R(),
      a(),
      le(),
      me(),
      _e(),
      ($ = D()));
  }))();
}
je();
export { ve as WorkspaceAgentsPage };
//# sourceMappingURL=workspace-agents-page-b7ea98b5c52e.js.map
