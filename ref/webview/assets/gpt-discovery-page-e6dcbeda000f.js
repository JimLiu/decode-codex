import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  Bvt as r,
  Din as i,
  GDt as a,
  GJt as o,
  Gjt as s,
  Gvt as c,
  HMt as l,
  JJt as u,
  KF as d,
  KJt as f,
  KT as p,
  ME as m,
  Nin as h,
  Oin as g,
  P6 as _,
  PE as v,
  QT as y,
  Rin as b,
  VDt as x,
  WF as S,
  WMt as C,
  Wjt as ee,
  XDt as w,
  XT as T,
  Y5t as E,
  cC as D,
  cfn as O,
  d1 as k,
  dYt as A,
  dtn as j,
  eA as M,
  eln as N,
  f1 as P,
  f7t as F,
  ftn as te,
  i6 as I,
  i7t as L,
  kAt as R,
  m1 as z,
  m7t as B,
  n7t as V,
  o9t as H,
  oC as U,
  pC as W,
  qJt as G,
  qT as K,
  sfn as q,
  t8 as ne,
  u9t as re,
  uYt as J,
  v0t as ie,
  vYt as ae,
  vtt as oe,
  y7t as se,
  z3 as ce,
} from "./app-shared-122c56612a72.js";
import {
  B0t as le,
  Ju as ue,
  Lnn as de,
  Mqt as fe,
  Rnn as pe,
  Uz as me,
  Wz as he,
  YLn as ge,
  a2t as _e,
  a9 as ve,
  bHt as ye,
  bM as be,
  cX as xe,
  eyn as Se,
  i9 as Ce,
  jqt as we,
  lX as Te,
  nRn as Ee,
  nZt as De,
  o2t as Oe,
  q0t as ke,
  qu as Ae,
  s9 as je,
  tZt as Me,
  tyn as Ne,
  vXt as Pe,
  xHt as Fe,
  xM as Ie,
  yXt as Le,
} from "./app-initial-69cd8dbddec5.js";
import { n as Re, r as ze, t as Be } from "./skills-page-grid-df9fa3ff862f.js";
import { n as Ve, t as He } from "./card-tile-51d14c645725.js";
import {
  a as Ue,
  c as We,
  i as Ge,
  l as Ke,
  n as qe,
  o as Je,
  r as Ye,
  s as Xe,
  t as Ze,
} from "./directory-banner-9ee9cbbbc54f.js";
import {
  i as Qe,
  n as $e,
  s as et,
  t as tt,
} from "./gpt-about-dialog-3dccd7ae2d00.js";
import { n as nt, t as rt } from "./gpt-management-access-f0378b9dcda7.js";
import { t as it } from "./gpt-management-url-e06e14b9dc20.js";
function at(e) {
  let t = (0, ot.c)(3),
    { notice: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = {
        residency: (0, st.jsx)(h, {
          id: `chatgptConversations.gpts.discovery.residencyRestriction`,
          defaultMessage: `To comply with data residency requirements, only GPTs created within your workspace are accessible. All third-party GPTs are not available.`,
          description: `Informational notice in the GPT directory explaining to workspace members why data residency rules exclude third-party GPTs`,
        }),
        allow_none: (0, st.jsx)(h, {
          id: `chatgptConversations.gpts.discovery.thirdPartyDisabled`,
          defaultMessage: `Your admin has disabled all third-party GPTs. Only workspace GPTs are available.`,
          description: `Informational notice in the GPT directory when the workspace administrator has blocked all third-party GPTs`,
        }),
        allow_specific: (0, st.jsx)(h, {
          id: `chatgptConversations.gpts.discovery.thirdPartySpecific`,
          defaultMessage: `Your admin has disabled most third-party GPTs, except for specific ones that have been explicitly approved. Workspace GPTs are available.`,
          description: `Informational notice in the GPT directory when workspace members can use only approved third-party GPTs and workspace GPTs`,
        }),
        quorum: (0, st.jsx)(h, {
          id: `chatgptConversations.gpts.discovery.thirdPartyGPTsWarningQuorum`,
          defaultMessage: `Using third-party GPTs may exfiltrate your data. Use third-party GPTs in accordance with your obligations under HIPAA.`,
          description: `Warning in the GPT directory for Quorum workspace users about third-party GPT data risks and their HIPAA obligations. Keep the cautionary tone and both sentences.`,
        }),
      }),
      (t[0] = r))
    : (r = t[0]);
  let i = r[n],
    a;
  return (
    t[1] === i
      ? (a = t[2])
      : ((a = (0, st.jsx)(Me, { type: `infoAccent`, content: i })),
        (t[1] = i),
        (t[2] = a)),
    a
  );
}
var ot, st;
function ct() {
  return (ct = e(() => {
    ((ot = q()), g(), De(), (st = N()));
  }))();
}
function lt(e) {
  let t = (0, gt.c)(55),
    { account: r, search: i } = e,
    a = B(o),
    s = se(x),
    c = b(),
    l = te(),
    u = (0, vt.useRef)(new Map()),
    [d, f] = (0, vt.useState)(null),
    p;
  t[0] === r.id ? (p = t[1]) : ((p = Qe(r.id)), (t[0] = r.id), (t[1] = p));
  let m;
  t[2] === p
    ? (m = t[3])
    : ((m = { queryFn: ht, queryKey: p, staleTime: ee.ONE_MINUTE }),
      (t[2] = p),
      (t[3] = m));
  let { data: g, isError: v, isPending: y, refetch: S } = A(m),
    C = r.structure === `workspace` ? r.id : null,
    T;
  t[4] !== a || t[5] !== C || t[6] !== s
    ? ((T =
        C == null
          ? re
          : async (e) => {
              let { signal: t } = e;
              if (s) throw Error(`Account input subscription unavailable`);
              return (await w(a, t), Pe(C, { signal: t }));
            }),
      (t[4] = a),
      (t[5] = C),
      (t[6] = s),
      (t[7] = T))
    : (T = t[7]);
  let E;
  t[8] === C
    ? (E = t[9])
    : ((E = [`accounts`, `settings`, C]), (t[8] = C), (t[9] = E));
  let D;
  t[10] !== T || t[11] !== E
    ? ((D = {
        queryFn: T,
        queryKey: E,
        staleTime: n?.accessInputs == null ? ee.ONE_MINUTE : 0,
      }),
      (t[10] = T),
      (t[11] = E),
      (t[12] = D))
    : (D = t[12]);
  let { data: O } = A(D),
    k =
      r.account_user_role === `account-owner` &&
      O?.allow_third_party_gpts === `allow_specific`,
    j;
  t[13] !== r ||
  t[14] !== v ||
  t[15] !== g ||
  t[16] !== O?.allow_third_party_gpts
    ? ((j =
        g != null && !v
          ? et(r, r.account_residency_region, O?.allow_third_party_gpts)
          : null),
      (t[13] = r),
      (t[14] = v),
      (t[15] = g),
      (t[16] = O?.allow_third_party_gpts),
      (t[17] = j))
    : (j = t[17]);
  let M = j,
    N =
      !v &&
      g?.workspace_filtered &&
      r.account_user_role !== `account-owner` &&
      r.plan_type === `quorum` &&
      M !== `quorum`,
    P = g?.cuts.filter(pt),
    F = (0, _t.default)(P?.filter(ft).map(dt) ?? [], `name`),
    I;
  t[18] === i ? (I = t[19]) : ((I = i.trim()), (t[18] = i), (t[19] = I));
  let L = Oe(I, 250),
    R =
      L.length === 0 && F.length > 0
        ? (0, Y.jsx)(Ce, {
            children: (0, Y.jsx)(me, {
              ariaLabel: c.formatMessage({
                id: `chatgptConversations.gpts.catalog.categories`,
                defaultMessage: `GPT categories`,
                description: `Accessible name for the horizontal navigation that scrolls to sections of the public GPT catalog`,
              }),
              onSelect: (e) => {
                (f(e),
                  u.current.get(e)?.scrollIntoView({
                    behavior: l ? `instant` : `smooth`,
                    block: `start`,
                  }));
              },
              scrollable: !0,
              selectedKey: d ?? F[0].id,
              tabs: F.map(ut),
              variant: `page`,
            }),
          })
        : null;
  if (L.length > 0) {
    let e;
    t[20] === M
      ? (e = t[21])
      : ((e = M == null ? null : (0, Y.jsx)(at, { notice: M })),
        (t[20] = M),
        (t[21] = e));
    let n;
    t[22] !== r.id || t[23] !== k || t[24] !== L
      ? ((n = (0, Y.jsx)(We, {
          accountId: r.id,
          isOwnerAndWorkspaceAllowsSpecific: k,
          query: L,
          workspaceOnly: !1,
        })),
        (t[22] = r.id),
        (t[23] = k),
        (t[24] = L),
        (t[25] = n))
      : (n = t[25]);
    let i;
    t[26] === N
      ? (i = t[27])
      : ((i = N ? (0, Y.jsx)(at, { notice: `quorum` }) : null),
        (t[26] = N),
        (t[27] = i));
    let a;
    return (
      t[28] !== R || t[29] !== i || t[30] !== e || t[31] !== n
        ? ((a = (0, Y.jsxs)(`div`, {
            className: `flex flex-col gap-8`,
            children: [e, R, n, i],
          })),
          (t[28] = R),
          (t[29] = i),
          (t[30] = e),
          (t[31] = n),
          (t[32] = a))
        : (a = t[32]),
      a
    );
  }
  let z;
  t[33] === M
    ? (z = t[34])
    : ((z = M == null ? null : (0, Y.jsx)(at, { notice: M })),
      (t[33] = M),
      (t[34] = z));
  let V;
  t[35] !== r.plan_type || t[36] !== g?.workspace_filtered || t[37] !== M
    ? ((V =
        g?.workspace_filtered && M == null && r.plan_type !== `quorum`
          ? (0, Y.jsx)(Me, {
              type: `infoAccent`,
              content: (0, Y.jsx)(h, {
                id: `chatgptConversations.gpts.discovery.workspaceFiltered`,
                defaultMessage: `Your workspace's GPT settings limit which GPTs appear here`,
                description: `Informational notice explaining that administrator policy has filtered GPTs from the directory`,
              }),
            })
          : null),
      (t[35] = r.plan_type),
      (t[36] = g?.workspace_filtered),
      (t[37] = M),
      (t[38] = V))
    : (V = t[38]);
  let H;
  t[39] === y
    ? (H = t[40])
    : ((H = y ? (0, Y.jsx)(Je, {}) : null), (t[39] = y), (t[40] = H));
  let U;
  t[41] !== v || t[42] !== S
    ? ((U = v
        ? (0, Y.jsx)(Ue, {
            onRetry: () => {
              S();
            },
          })
        : null),
      (t[41] = v),
      (t[42] = S),
      (t[43] = U))
    : (U = t[43]);
  let W =
      !v && P?.length === 0
        ? (0, Y.jsx)(we, {
            illustration: (0, Y.jsx)(_, {}),
            illustrationSize: `icon`,
            layout: `page`,
            title: (0, Y.jsx)(h, {
              id: `chatgptConversations.gpts.discovery.emptyCatalog`,
              defaultMessage: `No GPTs available`,
              description: `Empty state when the public GPT catalog has no accessible discovery sections for the current account`,
            }),
          })
        : null,
    G =
      g != null && !v
        ? P?.map((e) =>
            (0, Y.jsx)(
              `div`,
              {
                ref: (t) => {
                  t == null
                    ? u.current.delete(e.info.id)
                    : u.current.set(e.info.id, t);
                },
                className: `scroll-mt-40`,
                children: (0, Y.jsx)(Xe, {
                  accountId: r.id,
                  cut: e,
                  isOwnerAndWorkspaceAllowsSpecific: k,
                  locale: e.info.locale ?? g.locale,
                }),
              },
              e.info.id,
            ),
          )
        : null,
    K;
  t[44] === N
    ? (K = t[45])
    : ((K = N ? (0, Y.jsx)(at, { notice: `quorum` }) : null),
      (t[44] = N),
      (t[45] = K));
  let q;
  return (
    t[46] !== R ||
    t[47] !== V ||
    t[48] !== H ||
    t[49] !== U ||
    t[50] !== W ||
    t[51] !== G ||
    t[52] !== K ||
    t[53] !== z
      ? ((q = (0, Y.jsxs)(`div`, {
          className: `flex flex-col gap-8`,
          children: [z, R, V, H, U, W, G, K],
        })),
        (t[46] = R),
        (t[47] = V),
        (t[48] = H),
        (t[49] = U),
        (t[50] = W),
        (t[51] = G),
        (t[52] = K),
        (t[53] = z),
        (t[54] = q))
      : (q = t[54]),
    q
  );
}
function ut(e) {
  return { key: e.id, name: e.name };
}
function dt(e) {
  return { id: e.info.id, name: e.info.display_group };
}
function ft(e) {
  return e.info.display_group != null;
}
function pt(e) {
  return e.list.cursor != null || e.list.items.some(mt);
}
function mt(e) {
  let { resource: t } = e;
  return t.gizmo.gizmo_type !== `snorlax`;
}
function ht() {
  return r.safeGet(`/public-api/gizmos/discovery`, {
    additionalHeaders: { [ie]: `1` },
  });
}
var gt, _t, vt, Y;
function yt() {
  return (yt = e(() => {
    ((gt = q()),
      H(),
      J(),
      j(),
      (_t = t(R(), 1)),
      F(),
      ae(),
      (vt = O()),
      g(),
      a(),
      c(),
      Le(),
      De(),
      oe(),
      fe(),
      je(),
      he(),
      M(),
      f(),
      s(),
      _e(),
      Ke(),
      ct(),
      (Y = N()));
  }))();
}
function bt(e) {
  let t = (0, Et.c)(82),
    {
      accountId: n,
      categories: i,
      creators: a,
      onCategoriesChange: o,
      onCreatorsChange: s,
    } = e,
    c = b(),
    [l, d] = (0, Dt.useState)(!1),
    [f, p] = (0, Dt.useState)(``),
    g;
  t[0] === f ? (g = t[1]) : ((g = f.trim()), (t[0] = f), (t[1] = g));
  let _ = Oe(g, 300),
    v;
  t[2] !== n || t[3] !== _
    ? ((v = [`chatgpt-gizmos`, n, `creators`, _]),
      (t[2] = n),
      (t[3] = _),
      (t[4] = v))
    : (v = t[4]);
  let y;
  t[5] !== n || t[6] !== l || t[7] !== _
    ? ((y = l
        ? (e) => {
            let { pageParam: t } = e;
            return r.safeGet(`/accounts/{account_id}/users`, {
              parameters: {
                path: { account_id: n },
                query: { limit: 30, offset: t, query: _ || void 0 },
              },
            });
          }
        : re),
      (t[5] = n),
      (t[6] = l),
      (t[7] = _),
      (t[8] = y))
    : (y = t[8]);
  let x;
  t[9] !== v || t[10] !== y
    ? ((x = {
        initialPageParam: 0,
        queryKey: v,
        queryFn: y,
        getNextPageParam: Tt,
        staleTime: ee.ONE_MINUTE,
      }),
      (t[9] = v),
      (t[10] = y),
      (t[11] = x))
    : (x = t[11]);
  let {
      data: S,
      isPending: C,
      isError: w,
      refetch: T,
      hasNextPage: E,
      fetchNextPage: O,
      isFetchingNextPage: k,
    } = u(x),
    A,
    j,
    M,
    N,
    P;
  if (
    t[12] !== i ||
    t[13] !== a[0] ||
    t[14] !== a.length ||
    t[15] !== c ||
    t[16] !== o
  ) {
    let e = [
        { value: `research`, label: Z.research },
        { value: `writing`, label: Z.writing },
        { value: `programming`, label: Z.programming },
        { value: `education`, label: Z.education },
        { value: `productivity`, label: Z.productivity },
        { value: `lifestyle`, label: Z.lifestyle },
        { value: `other`, label: Z.other },
      ],
      n = e.find((e) => e.value === i[0]),
      r;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, X.jsx)(h, {
          id: `chatgptConversations.gpts.workspace.allCategories`,
          defaultMessage: `All categories`,
          description: `Workspace GPT category filter label when no category is selected and every category is included`,
        })),
        (t[22] = r))
      : (r = t[22]);
    let s = r;
    if (i.length === 1 && n) s = (0, X.jsx)(h, { ...n.label });
    else if (i.length > 1) {
      let e;
      (t[23] === i.length
        ? (e = t[24])
        : ((e = (0, X.jsx)(h, {
            id: `chatgptConversations.gpts.workspace.categoryCount`,
            defaultMessage: `{count, plural, one {# category} other {# categories}}`,
            description: `Workspace GPT filter summary; count is the number of selected categories`,
            values: { count: i.length },
          })),
          (t[23] = i.length),
          (t[24] = e)),
        (s = e));
    }
    let l;
    if (
      (t[25] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((l = (0, X.jsx)(h, {
            id: `chatgptConversations.gpts.workspace.anyCreator`,
            defaultMessage: `Created by anyone`,
            description: `Workspace GPT creator filter label when no creator is selected`,
          })),
          (t[25] = l))
        : (l = t[25]),
      (j = l),
      a.length === 1)
    )
      j = a[0].name ?? a[0].email;
    else if (a.length > 1) {
      let e;
      (t[26] === a.length
        ? (e = t[27])
        : ((e = (0, X.jsx)(h, {
            id: `chatgptConversations.gpts.workspace.creatorCount`,
            defaultMessage: `{count, plural, one {# creator} other {# creators}}`,
            description: `Workspace GPT filter summary; count is the number of selected creators`,
            values: { count: a.length },
          })),
          (t[26] = a.length),
          (t[27] = e)),
        (j = e));
    }
    ((P = `flex flex-wrap items-center gap-4 select-none`), (A = U));
    let u;
    t[28] === c
      ? (u = t[29])
      : ((u = c.formatMessage({
          id: `chatgptConversations.gpts.workspace.categoryFilter`,
          defaultMessage: `Filter GPTs by category`,
          description: `Accessible name of the workspace GPT category filter menu`,
        })),
        (t[28] = c),
        (t[29] = u));
    let d;
    (t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((d = (0, X.jsx)(I, {})), (t[30] = d))
      : (d = t[30]),
      t[31] !== s || t[32] !== u
        ? ((M = (0, X.jsxs)(m, {
            "aria-label": u,
            color: `ghost`,
            size: `toolbar`,
            children: [s, d],
          })),
          (t[31] = s),
          (t[32] = u),
          (t[33] = M))
        : (M = t[33]),
      (N = e.map((e) =>
        (0, X.jsx)(
          D.CheckboxItem,
          {
            checked: i.includes(e.value),
            onSelect: wt,
            onCheckedChange: () =>
              o(
                i.includes(e.value)
                  ? i.filter((t) => t !== e.value)
                  : [...i, e.value],
              ),
            children: (0, X.jsx)(h, { ...e.label }),
          },
          e.value,
        ),
      )),
      (t[12] = i),
      (t[13] = a[0]),
      (t[14] = a.length),
      (t[15] = c),
      (t[16] = o),
      (t[17] = A),
      (t[18] = j),
      (t[19] = M),
      (t[20] = N),
      (t[21] = P));
  } else ((A = t[17]), (j = t[18]), (M = t[19]), (N = t[20]), (P = t[21]));
  let F;
  t[34] !== A || t[35] !== M || t[36] !== N
    ? ((F = (0, X.jsx)(A, { triggerButton: M, children: N })),
      (t[34] = A),
      (t[35] = M),
      (t[36] = N),
      (t[37] = F))
    : (F = t[37]);
  let te;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, X.jsx)(I, {})), (t[38] = te))
    : (te = t[38]);
  let L;
  t[39] === j
    ? (L = t[40])
    : ((L = (0, X.jsxs)(m, {
        color: `ghost`,
        size: `toolbar`,
        children: [j, te],
      })),
      (t[39] = j),
      (t[40] = L));
  let R;
  t[41] === c
    ? (R = t[42])
    : ((R = c.formatMessage(Z.searchCreators)), (t[41] = c), (t[42] = R));
  let z;
  t[43] === c
    ? (z = t[44])
    : ((z = c.formatMessage(Z.searchCreators)), (t[43] = c), (t[44] = z));
  let B;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (e) => p(e.target.value)), (t[45] = B))
    : (B = t[45]);
  let V;
  t[46] !== f || t[47] !== R || t[48] !== z
    ? ((V = (0, X.jsx)(D.SearchInput, {
        "aria-label": R,
        placeholder: z,
        value: f,
        onChange: B,
      })),
      (t[46] = f),
      (t[47] = R),
      (t[48] = z),
      (t[49] = V))
    : (V = t[49]);
  let H;
  t[50] === C
    ? (H = t[51])
    : ((H = C
        ? (0, X.jsx)(D.Message, {
            children: (0, X.jsx)(h, {
              id: `chatgptConversations.gpts.workspace.loadingCreators`,
              defaultMessage: `Loading creators…`,
              description: `Status while the workspace GPT creator filter loads matching users`,
            }),
          })
        : null),
      (t[50] = C),
      (t[51] = H));
  let W;
  t[52] !== w || t[53] !== T
    ? ((W = w
        ? (0, X.jsx)(D.Item, {
            onSelect: () => {
              T();
            },
            children: (0, X.jsx)(h, {
              id: `chatgptConversations.gpts.workspace.retryCreators`,
              defaultMessage: `Couldn't load creators. Try again`,
              description: `Retry action shown when the workspace GPT creator filter cannot load users`,
            }),
          })
        : null),
      (t[52] = w),
      (t[53] = T),
      (t[54] = W))
    : (W = t[54]);
  let G;
  t[55] !== a || t[56] !== S?.pages || t[57] !== s
    ? ((G = S?.pages.flatMap(Ct).map((e) =>
        (0, X.jsx)(
          D.CheckboxItem,
          {
            checked: a.some((t) => t.account_user_id === e.account_user_id),
            onSelect: St,
            onCheckedChange: () =>
              s(
                a.some((t) => t.account_user_id === e.account_user_id)
                  ? a.filter((t) => t.account_user_id !== e.account_user_id)
                  : [...a, e],
              ),
            children: e.name ?? e.email,
          },
          e.account_user_id,
        ),
      )),
      (t[55] = a),
      (t[56] = S?.pages),
      (t[57] = s),
      (t[58] = G))
    : (G = t[58]);
  let K;
  t[59] === S?.pages
    ? (K = t[60])
    : ((K = S?.pages.every(xt)
        ? (0, X.jsx)(D.Message, {
            children: (0, X.jsx)(h, {
              id: `chatgptConversations.gpts.workspace.noCreators`,
              defaultMessage: `No creators found`,
              description: `Empty state in the workspace GPT creator filter when no users match the search`,
            }),
          })
        : null),
      (t[59] = S?.pages),
      (t[60] = K));
  let q;
  t[61] !== O || t[62] !== E || t[63] !== k
    ? ((q = E
        ? (0, X.jsx)(D.Item, {
            disabled: k,
            onSelect: (e) => {
              (e.preventDefault(), O());
            },
            children: (0, X.jsx)(h, {
              id: `chatgptConversations.gpts.workspace.moreCreators`,
              defaultMessage: `Load more`,
              description: `Action to load another page of users in the workspace GPT creator filter`,
            }),
          })
        : null),
      (t[61] = O),
      (t[62] = E),
      (t[63] = k),
      (t[64] = q))
    : (q = t[64]);
  let ne;
  t[65] !== a.length || t[66] !== s
    ? ((ne =
        a.length > 0
          ? (0, X.jsxs)(X.Fragment, {
              children: [
                (0, X.jsx)(D.Separator, {}),
                (0, X.jsx)(D.Item, {
                  onSelect: () => s([]),
                  children: (0, X.jsx)(h, {
                    id: `chatgptConversations.gpts.workspace.clearCreators`,
                    defaultMessage: `Clear creator filter`,
                    description: `Action clearing all selected users from the workspace GPT creator filter`,
                  }),
                }),
              ],
            })
          : null),
      (t[65] = a.length),
      (t[66] = s),
      (t[67] = ne))
    : (ne = t[67]);
  let J;
  t[68] !== l ||
  t[69] !== L ||
  t[70] !== V ||
  t[71] !== H ||
  t[72] !== W ||
  t[73] !== G ||
  t[74] !== K ||
  t[75] !== q ||
  t[76] !== ne
    ? ((J = (0, X.jsxs)(U, {
        contentVariant: `picker`,
        open: l,
        onOpenChange: d,
        triggerButton: L,
        children: [V, H, W, G, K, q, ne],
      })),
      (t[68] = l),
      (t[69] = L),
      (t[70] = V),
      (t[71] = H),
      (t[72] = W),
      (t[73] = G),
      (t[74] = K),
      (t[75] = q),
      (t[76] = ne),
      (t[77] = J))
    : (J = t[77]);
  let ie;
  return (
    t[78] !== J || t[79] !== P || t[80] !== F
      ? ((ie = (0, X.jsxs)(`div`, { className: P, children: [F, J] })),
        (t[78] = J),
        (t[79] = P),
        (t[80] = F),
        (t[81] = ie))
      : (ie = t[81]),
    ie
  );
}
function xt(e) {
  return e.items.length === 0;
}
function St(e) {
  return e.preventDefault();
}
function Ct(e) {
  return e.items;
}
function wt(e) {
  return e.preventDefault();
}
function Tt(e, t) {
  let n = t.length * 30;
  return n < e.total ? n : void 0;
}
var Et, Dt, X, Z;
function Ot() {
  return (Ot = e(() => {
    ((Et = q()),
      H(),
      G(),
      (Dt = O()),
      g(),
      c(),
      v(),
      W(),
      oe(),
      s(),
      _e(),
      (X = N()),
      (Z = i({
        research: {
          id: `chatgptConversations.gpts.category.research`,
          defaultMessage: `Research`,
          description: `Category option in the workspace GPT discovery filter for research assistants`,
        },
        writing: {
          id: `chatgptConversations.gpts.category.writing`,
          defaultMessage: `Writing`,
          description: `Category option in the workspace GPT discovery filter for writing assistants`,
        },
        programming: {
          id: `chatgptConversations.gpts.category.programming`,
          defaultMessage: `Programming`,
          description: `Category option in the workspace GPT discovery filter for programming assistants`,
        },
        education: {
          id: `chatgptConversations.gpts.category.education`,
          defaultMessage: `Education`,
          description: `Category option in the workspace GPT discovery filter for learning assistants`,
        },
        productivity: {
          id: `chatgptConversations.gpts.category.productivity`,
          defaultMessage: `Productivity`,
          description: `Category option in the workspace GPT discovery filter for productivity assistants`,
        },
        lifestyle: {
          id: `chatgptConversations.gpts.category.lifestyle`,
          defaultMessage: `Lifestyle`,
          description: `Category option in the workspace GPT discovery filter for lifestyle assistants`,
        },
        other: {
          id: `chatgptConversations.gpts.category.other`,
          defaultMessage: `Other`,
          description: `Category option in the workspace GPT discovery filter for GPTs outside the named categories`,
        },
        searchCreators: {
          id: `chatgptConversations.gpts.workspace.searchCreators`,
          defaultMessage: `Search creators`,
          description: `Accessible label and placeholder for searching workspace members in the GPT creator filter`,
        },
      })));
  }))();
}
function kt(e) {
  let t = (0, It.c)(54),
    { account: n, search: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = []), (t[0] = a))
    : (a = t[0]);
  let [o, s] = (0, Lt.useState)(a),
    c;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = []), (t[1] = c))
    : (c = t[1]);
  let [l, d] = (0, Lt.useState)(c),
    f;
  t[2] === i ? (f = t[3]) : ((f = i.trim()), (t[2] = i), (t[3] = f));
  let p = Oe(f, 300),
    g = n.id,
    _;
  t[4] === l ? (_ = t[5]) : ((_ = l.map(Pt)), (t[4] = l), (t[5] = _));
  let v;
  t[6] !== n.id || t[7] !== o || t[8] !== p || t[9] !== _
    ? ((v = [`chatgpt-gizmos`, g, `workspace`, p, o, _]),
      (t[6] = n.id),
      (t[7] = o),
      (t[8] = p),
      (t[9] = _),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] !== n.id || t[12] !== o || t[13] !== l || t[14] !== p
    ? ((y = (e) => {
        let { pageParam: t } = e;
        return r.safeGet(`/workspace-resources/{account_id}/gizmos`, {
          parameters: {
            path: { account_id: n.id },
            query: {
              query_continuation: t,
              limit: 10,
              search: p || void 0,
              categories: o.length ? o : void 0,
              user_ids: l.length ? l.map(Nt) : void 0,
            },
          },
        });
      }),
      (t[11] = n.id),
      (t[12] = o),
      (t[13] = l),
      (t[14] = p),
      (t[15] = y))
    : (y = t[15]);
  let b;
  t[16] !== v || t[17] !== y
    ? ((b = {
        initialPageParam: void 0,
        queryKey: v,
        queryFn: y,
        getNextPageParam: Mt,
        staleTime: ee.ONE_MINUTE,
      }),
      (t[16] = v),
      (t[17] = y),
      (t[18] = b))
    : (b = t[18]);
  let {
      data: x,
      isPending: S,
      isError: C,
      refetch: w,
      hasNextPage: T,
      fetchNextPage: E,
      isFetchingNextPage: D,
      isFetchNextPageError: O,
    } = u(b),
    k,
    A,
    j,
    M,
    N;
  if (
    t[19] !== n.id ||
    t[20] !== o ||
    t[21] !== l ||
    t[22] !== x?.pages ||
    t[23] !== C ||
    t[24] !== O ||
    t[25] !== S ||
    t[26] !== w
  ) {
    let e = x?.pages.flatMap(jt);
    (t[32] !== n.id || t[33] !== o || t[34] !== l
      ? ((N = (0, Q.jsx)(Ce, {
          children: (0, Q.jsx)(bt, {
            accountId: n.id,
            categories: o,
            creators: l,
            onCategoriesChange: s,
            onCreatorsChange: d,
          }),
        })),
        (t[32] = n.id),
        (t[33] = o),
        (t[34] = l),
        (t[35] = N))
      : (N = t[35]),
      t[36] === S
        ? (k = t[37])
        : ((k = S ? (0, Q.jsx)(Je, {}) : null), (t[36] = S), (t[37] = k)),
      t[38] !== C || t[39] !== O || t[40] !== w
        ? ((A =
            C && !O
              ? (0, Q.jsx)(Ue, {
                  onRetry: () => {
                    w();
                  },
                })
              : null),
          (t[38] = C),
          (t[39] = O),
          (t[40] = w),
          (t[41] = A))
        : (A = t[41]),
      (j =
        e?.length === 0
          ? (0, Q.jsx)(`div`, {
              className: `py-12 text-center text-secondary`,
              children: (0, Q.jsx)(h, {
                id: `chatgptConversations.gpts.workspace.empty`,
                defaultMessage: `No GPTs found`,
                description: `Empty workspace GPT catalog state after searching or filtering; no accessible GPTs match the selected criteria`,
              }),
            })
          : null),
      (M =
        e != null && e.length > 0
          ? (0, Q.jsx)(Re, {
              gap: `catalog`,
              children: e.map((e) =>
                (0, Q.jsx)(Ft, { accountId: n.id, gizmo: e }, e.id),
              ),
            })
          : null),
      (t[19] = n.id),
      (t[20] = o),
      (t[21] = l),
      (t[22] = x?.pages),
      (t[23] = C),
      (t[24] = O),
      (t[25] = S),
      (t[26] = w),
      (t[27] = k),
      (t[28] = A),
      (t[29] = j),
      (t[30] = M),
      (t[31] = N));
  } else ((k = t[27]), (A = t[28]), (j = t[29]), (M = t[30]), (N = t[31]));
  let P;
  t[42] !== E || t[43] !== T || t[44] !== O || t[45] !== D
    ? ((P = T
        ? (0, Q.jsx)(`div`, {
            className: `flex justify-center py-6`,
            ref: (e) => {
              if (e == null || D || O) return;
              let t = new IntersectionObserver(
                (e) => {
                  e.some(At) && E();
                },
                { rootMargin: `0px 0px 400px 0px` },
              );
              return (t.observe(e), () => t.disconnect());
            },
            children: (0, Q.jsx)(m, {
              color: `secondary`,
              loading: D,
              onClick: () => {
                E();
              },
              size: `toolbar`,
              children: (0, Q.jsx)(h, {
                id: `chatgptConversations.gpts.workspace.more`,
                defaultMessage: `See more`,
                description: `Button loading the next page of workspace GPTs, also available when automatic scrolling pagination fails`,
              }),
            }),
          })
        : null),
      (t[42] = E),
      (t[43] = T),
      (t[44] = O),
      (t[45] = D),
      (t[46] = P))
    : (P = t[46]);
  let F;
  return (
    t[47] !== k ||
    t[48] !== A ||
    t[49] !== j ||
    t[50] !== M ||
    t[51] !== P ||
    t[52] !== N
      ? ((F = (0, Q.jsxs)(Q.Fragment, { children: [N, k, A, j, M, P] })),
        (t[47] = k),
        (t[48] = A),
        (t[49] = j),
        (t[50] = M),
        (t[51] = P),
        (t[52] = N),
        (t[53] = F))
      : (F = t[53]),
    F
  );
}
function At(e) {
  return e.isIntersecting;
}
function jt(e) {
  return e.gizmos;
}
function Mt(e) {
  return e.query_continuation ?? void 0;
}
function Nt(e) {
  return e.account_user_id;
}
function Pt(e) {
  return e.account_user_id;
}
function Ft(e) {
  let t = (0, It.c)(26),
    { accountId: n, gizmo: r } = e,
    i = B(o),
    a = L(),
    [s, c] = (0, Lt.useState)(!1),
    l = r.creator_name ?? r.creator_email,
    u = r.accurate_num_paid_conversations ?? r.num_paid_conversations,
    d;
  t[0] !== r.avatar_url || t[1] !== r.id || t[2] !== r.name
    ? ((d = { id: r.id, name: r.name, iconUrl: r.avatar_url }),
      (t[0] = r.avatar_url),
      (t[1] = r.id),
      (t[2] = r.name),
      (t[3] = d))
    : (d = t[3]);
  let f = d,
    p;
  t[4] !== a || t[5] !== i
    ? ((p = (e, t) => {
        (pe(i, null),
          Ee(i, `chat`),
          a(P(e.gizmo.short_url?.trim() || e.gizmo.id), {
            state: { prefillPrompt: t },
          }));
      }),
      (t[4] = a),
      (t[5] = i),
      (t[6] = p))
    : (p = t[6]);
  let m = p,
    g;
  t[7] !== u || t[8] !== l || t[9] !== r.description
    ? ((g =
        r.description == null && l == null && u == null
          ? void 0
          : (0, Q.jsxs)(Q.Fragment, {
              children: [
                r.description
                  ? (0, Q.jsx)(`div`, {
                      className: `line-clamp-1`,
                      children: r.description,
                    })
                  : null,
                l == null && u == null
                  ? null
                  : (0, Q.jsxs)(`div`, {
                      className: `flex items-center text-xs text-codex-description`,
                      children: [
                        l == null
                          ? null
                          : (0, Q.jsx)(h, {
                              id: `chatgptConversations.gpts.workspace.creator`,
                              defaultMessage: `Created by {creator}`,
                              description: `Byline in a workspace GPT card; creator is the creator's display name or email supplied by the workspace catalog`,
                              values: { creator: l },
                            }),
                        l == null || u == null
                          ? null
                          : (0, Q.jsx)(xe, { className: `mx-1` }),
                        u == null
                          ? null
                          : (0, Q.jsxs)(`span`, {
                              className: `flex items-center gap-1`,
                              children: [
                                (0, Q.jsx)(ce, { "aria-hidden": !0 }),
                                (0, Q.jsx)(h, {
                                  id: `chatgptConversations.gpts.workspace.conversations`,
                                  defaultMessage: `{count, plural, one {# conversation} other {# conversations}}`,
                                  description: `Usage count in a workspace GPT row; count is the number of conversations`,
                                  values: { count: u },
                                }),
                              ],
                            }),
                      ],
                    }),
              ],
            })),
      (t[7] = u),
      (t[8] = l),
      (t[9] = r.description),
      (t[10] = g))
    : (g = t[10]);
  let _;
  t[11] === f
    ? (_ = t[12])
    : ((_ = (0, Q.jsx)(be, {
        className: `size-9`,
        customGpt: f,
        presentation: `avatar`,
      })),
      (t[11] = f),
      (t[12] = _));
  let v;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = () => c(!0)), (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] !== r.name || t[15] !== g || t[16] !== _
    ? ((y = (0, Q.jsx)(He, {
        className: `group justify-center border-none text-base select-none`,
        description: g,
        descriptionClassName: `flex flex-col gap-0.5 text-codex-description`,
        icon: _,
        iconContainer: !1,
        title: r.name,
        onClick: v,
      })),
      (t[14] = r.name),
      (t[15] = g),
      (t[16] = _),
      (t[17] = y))
    : (y = t[17]);
  let b;
  t[18] !== n || t[19] !== r.id || t[20] !== s || t[21] !== m
    ? ((b = s
        ? (0, Q.jsx)(tt, {
            accountId: n,
            gizmo: r.id,
            isOwnerAndWorkspaceAllowsSpecific: !1,
            onClose: () => c(!1),
            onStartChat: m,
          })
        : null),
      (t[18] = n),
      (t[19] = r.id),
      (t[20] = s),
      (t[21] = m),
      (t[22] = b))
    : (b = t[22]);
  let x;
  return (
    t[23] !== y || t[24] !== b
      ? ((x = (0, Q.jsxs)(Q.Fragment, { children: [y, b] })),
        (t[23] = y),
        (t[24] = b),
        (t[25] = x))
      : (x = t[25]),
    x
  );
}
var It, Lt, Q;
function Rt() {
  return (Rt = e(() => {
    ((It = q()),
      G(),
      F(),
      (Lt = O()),
      g(),
      E(),
      c(),
      ge(),
      Te(),
      v(),
      oe(),
      je(),
      Ve(),
      de(),
      f(),
      ze(),
      s(),
      _e(),
      Ie(),
      Ke(),
      $e(),
      z(),
      Ot(),
      (Q = N()));
  }))();
}
function zt() {
  let e = (0, Vt.c)(2),
    { data: t } = ke(),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n =
          t == null
            ? (0, $.jsx)(Je, {})
            : (0, $.jsx)(Bt, { account: t }, t.id)),
        (e[0] = t),
        (e[1] = n)),
    n
  );
}
function Bt(e) {
  let t = (0, Vt.c)(68),
    { account: n } = e,
    r = se(d),
    i = K(`(width < 48rem)`),
    a = b(),
    o = V(),
    s = L(),
    c = C(`2160578039`),
    [l, u] = (0, Ht.useState)(!1),
    f = n.structure === `workspace` && n.plan_type !== `quorum`,
    p,
    g;
  if (t[0] !== o.search || t[1] !== f) {
    let e = new URLSearchParams(o.search);
    ((p = f && e.get(`view`) !== `public` ? `workspace` : `public`),
      (g = e.get(`search`) ?? ``),
      (t[0] = o.search),
      (t[1] = f),
      (t[2] = p),
      (t[3] = g));
  } else ((p = t[2]), (g = t[3]));
  let _ = g,
    v;
  t[4] === a
    ? (v = t[5])
    : ((v = a.formatMessage({
        id: `chatgptConversations.gpts.discovery.searchLabel`,
        defaultMessage: `Search GPTs`,
        description: `Accessible label and placeholder for the search field in the GPT catalog`,
      })),
      (t[4] = a),
      (t[5] = v));
  let y = v,
    x;
  t[6] === a
    ? (x = t[7])
    : ((x = a.formatMessage({
        id: `chatgptConversations.gpts.discovery.actions`,
        defaultMessage: `GPT actions`,
        description: `Accessible label for the GPT discovery menu containing My GPTs and Create actions`,
      })),
      (t[6] = a),
      (t[7] = x));
  let S = x,
    ee;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, $.jsx)(h, {
        id: `chatgptConversations.gpts.discovery.myGpts`,
        defaultMessage: `My GPTs`,
        description: `Action on the GPT discovery page that opens the user's created GPTs and GPTs shared with them`,
      })),
      (t[8] = ee))
    : (ee = t[8]);
  let w = ee,
    E;
  t[9] !== c || t[10] !== s
    ? ((E = (e) => {
        (c
          ? s(k)
          : Ne({
              disposition: `current-tab`,
              event: e,
              href: it(`/gpts/mine`),
              initiator: `open_in_browser_bridge`,
            }),
          u(!1));
      }),
      (t[9] = c),
      (t[10] = s),
      (t[11] = E))
    : (E = t[11]);
  let O = E,
    A;
  t[12] !== p ||
  t[13] !== a ||
  t[14] !== o.pathname ||
  t[15] !== o.search ||
  t[16] !== s ||
  t[17] !== f
    ? ((A = f
        ? (0, $.jsx)(Ae, {
            ariaLabel: a.formatMessage({
              id: `chatgptConversations.gpts.catalog.tabs`,
              defaultMessage: `GPT catalog`,
              description: `Accessible name for the Workspace and Public tabs on the GPT discovery page`,
            }),
            onSelect: (e) => {
              let t = new URLSearchParams(o.search);
              (t.set(`view`, e), s({ pathname: o.pathname, search: `?${t}` }));
            },
            options: [
              {
                id: `workspace`,
                label: (0, $.jsx)(h, {
                  id: `chatgptConversations.gpts.catalog.workspace`,
                  defaultMessage: `Workspace`,
                  description: `GPT catalog tab showing GPTs shared within the user's current workspace`,
                }),
              },
              {
                id: `public`,
                label: (0, $.jsx)(h, {
                  id: `chatgptConversations.gpts.catalog.public`,
                  defaultMessage: `Public`,
                  description: `GPT catalog tab showing public discovery sections and search`,
                }),
              },
            ],
            selectedId: p,
            size: `toolbar`,
          })
        : null),
      (t[12] = p),
      (t[13] = a),
      (t[14] = o.pathname),
      (t[15] = o.search),
      (t[16] = s),
      (t[17] = f),
      (t[18] = A))
    : (A = t[18]);
  let j = A,
    M;
  t[19] === O
    ? (M = t[20])
    : ((M = (0, $.jsx)(m, {
        color: `ghostActive`,
        size: `toolbar`,
        onClick: O,
        children: w,
      })),
      (t[19] = O),
      (t[20] = M));
  let N;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, $.jsx)(Ye, {})), (t[21] = N))
    : (N = t[21]);
  let P;
  t[22] === M
    ? (P = t[23])
    : ((P = (0, $.jsxs)($.Fragment, { children: [M, N] })),
      (t[22] = M),
      (t[23] = P));
  let F = P,
    te = r ? void 0 : F,
    I;
  t[24] !== S || t[25] !== l || t[26] !== F || t[27] !== r || t[28] !== O
    ? ((I = r
        ? F
        : (0, $.jsxs)(U, {
            align: `end`,
            contentWidth: `menu`,
            open: l,
            onOpenChange: u,
            triggerButton: (0, $.jsx)(T, {
              cloneCustomTrigger: !0,
              tooltipContent: S,
              triggerPopupOpen: l,
              children: (0, $.jsx)(m, {
                className: `@2xl/app-shell-header-toolbar:hidden`,
                "aria-label": S,
                color: `ghostActive`,
                size: `toolbar`,
                uniform: !0,
                children: (0, $.jsx)(ne, {}),
              }),
            }),
            children: [
              (0, $.jsx)(D.Item, { onClick: O, children: w }),
              (0, $.jsx)(Ye, { asMenuItem: !0, onNavigate: () => u(!1) }),
            ],
          })),
      (t[24] = S),
      (t[25] = l),
      (t[26] = F),
      (t[27] = r),
      (t[28] = O),
      (t[29] = I))
    : (I = t[29]);
  let R;
  t[30] !== te || t[31] !== I
    ? ((R = (0, $.jsx)(rt, {
        children: (0, $.jsx)(ye.HeaderToolbar.Actions, {
          secondary: te,
          children: I,
        }),
      })),
      (t[30] = te),
      (t[31] = I),
      (t[32] = R))
    : (R = t[32]);
  let z = R,
    B;
  t[33] !== z || t[34] !== j || t[35] !== r
    ? ((B = r ? null : (0, $.jsxs)(ye.HeaderToolbar, { children: [j, z] })),
      (t[33] = z),
      (t[34] = j),
      (t[35] = r),
      (t[36] = B))
    : (B = t[36]);
  let H;
  t[37] === B
    ? (H = t[38])
    : ((H = (0, $.jsx)(ye.Header, {
        className: `flex shrink-0 px-panel`,
        children: B,
      })),
      (t[37] = B),
      (t[38] = H));
  let W;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, $.jsx)(Ze, {})), (t[39] = W))
    : (W = t[39]);
  let G = r && i,
    q = r ? `compact` : `inset`,
    re = r ? `sticky` : `page`,
    J = r ? `extraWide` : `default`,
    ie = r ? z : void 0,
    ae = r ? j : void 0,
    oe = r ? `toolbar-compact` : `default`,
    ce;
  t[40] !== o.pathname || t[41] !== o.search || t[42] !== s
    ? ((ce = (e) => {
        let t = new URLSearchParams(o.search);
        (e ? t.set(`search`, e) : t.delete(`search`),
          s({ pathname: o.pathname, search: `?${t}` }, { replace: !0 }));
      }),
      (t[40] = o.pathname),
      (t[41] = o.search),
      (t[42] = s),
      (t[43] = ce))
    : (ce = t[43]);
  let le;
  t[44] !== _ || t[45] !== y || t[46] !== oe || t[47] !== ce
    ? ((le = {
        variant: oe,
        id: `gpt-search`,
        label: y,
        onSearchQueryChange: ce,
        placeholder: y,
        searchQuery: _,
      }),
      (t[44] = _),
      (t[45] = y),
      (t[46] = oe),
      (t[47] = ce),
      (t[48] = le))
    : (le = t[48]);
  let ue, de;
  t[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, $.jsx)(h, {
        id: `chatgptConversations.gpts.discovery.subtitle`,
        defaultMessage: `Discover custom versions of ChatGPT that combine instructions, extra knowledge, and any combination of skills`,
        description: `Subtitle on the GPT catalog page describing the custom assistants users can discover`,
      })),
      (de = (0, $.jsx)(h, {
        id: `chatgptConversations.gpts.discovery.title`,
        defaultMessage: `GPTs`,
        description: `Title of the GPT discovery page where ChatGPT users browse and search for custom GPTs`,
      })),
      (t[49] = ue),
      (t[50] = de))
    : ((ue = t[49]), (de = t[50]));
  let fe;
  t[51] !== n || t[52] !== p || t[53] !== _
    ? ((fe =
        p === `workspace`
          ? (0, $.jsx)(kt, { account: n, search: _ })
          : (0, $.jsx)(lt, { account: n, search: _ })),
      (t[51] = n),
      (t[52] = p),
      (t[53] = _),
      (t[54] = fe))
    : (fe = t[54]);
  let pe;
  t[55] !== r ||
  t[56] !== G ||
  t[57] !== q ||
  t[58] !== re ||
  t[59] !== J ||
  t[60] !== ie ||
  t[61] !== ae ||
  t[62] !== le ||
  t[63] !== fe
    ? ((pe = (0, $.jsx)(Be, {
        className: `flex h-full w-full flex-1 flex-col gap-8`,
        children: (0, $.jsx)(ve, {
          animateContentLayout: !1,
          banner: W,
          bannerAfterHeader: G,
          headerVariant: q,
          headerPlacement: re,
          collapseHeaderOnScroll: r,
          expandSearchWhenWrapped: r,
          contentWidth: J,
          headerAction: ie,
          stickyControls: ae,
          searchPlacement: `page`,
          search: le,
          subtitle: ue,
          title: de,
          children: fe,
        }),
      })),
      (t[55] = r),
      (t[56] = G),
      (t[57] = q),
      (t[58] = re),
      (t[59] = J),
      (t[60] = ie),
      (t[61] = ae),
      (t[62] = le),
      (t[63] = fe),
      (t[64] = pe))
    : (pe = t[64]);
  let me;
  return (
    t[65] !== H || t[66] !== pe
      ? ((me = (0, $.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface text-default`,
          children: [H, pe],
        })),
        (t[65] = H),
        (t[66] = pe),
        (t[67] = me))
      : (me = t[67]),
    me
  );
}
var Vt, Ht, $;
function Ut() {
  return (Ut = e(() => {
    ((Vt = q()),
      F(),
      (Ht = O()),
      g(),
      E(),
      Fe(),
      le(),
      v(),
      W(),
      Se(),
      oe(),
      je(),
      ue(),
      y(),
      p(),
      S(),
      ze(),
      l(),
      Ke(),
      Ge(),
      nt(),
      qe(),
      yt(),
      z(),
      Rt(),
      ($ = N()));
  }))();
}
Ut();
export { zt as GptDiscoveryPage };
//# sourceMappingURL=gpt-discovery-page-e6dcbeda000f.js.map
