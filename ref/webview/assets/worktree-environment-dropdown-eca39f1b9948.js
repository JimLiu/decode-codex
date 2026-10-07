import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BC as t,
  EJt as n,
  FE as r,
  Hcn as i,
  IE as a,
  LE as o,
  ME as s,
  Mst as c,
  Nin as l,
  Nst as u,
  Oin as d,
  PE as f,
  QT as p,
  RE as m,
  RK as h,
  Rin as ee,
  Rit as g,
  UTt as _,
  Ucn as v,
  VC as y,
  XT as te,
  _7t as b,
  cC as x,
  cfn as S,
  cot as ne,
  d4 as C,
  eln as w,
  f7t as T,
  il as re,
  kJt as ie,
  lot as ae,
  nct as E,
  oC as oe,
  pC as D,
  rEt as O,
  rct as k,
  rl as A,
  sfn as j,
  u4 as M,
  y7t as N,
  zK as P,
  zit as F,
} from "./app-shared-122c56612a72.js";
import {
  $0t as I,
  B0t as L,
  DX as R,
  OX as se,
  Qrn as z,
  Sit as B,
  _2t as V,
  a2t as H,
  bLt as U,
  bit as ce,
  ecn as W,
  ein as G,
  h2t as K,
  o2t as le,
  p2t as ue,
  tcn as q,
  yLt as de,
} from "./app-initial-69cd8dbddec5.js";
import {
  Af as fe,
  Hl as pe,
  Mf as me,
  Mg as he,
  Ng as ge,
  Ul as J,
  Wl as _e,
  bu as ve,
  jf as ye,
  kf as be,
  lh as xe,
  uh as Se,
  wu as Ce,
  xu as we,
} from "./app-primary-1a9a7a89414a.js";
import {
  l as Te,
  m as Ee,
  n as De,
  p as Oe,
  t as ke,
  u as Ae,
} from "./git-branch-switcher-5f293be111c5.js";
import { a as je, i as Me } from "./git-branch-switcher-state-ff8df93405e4.js";
import { n as Ne, t as Pe } from "./environment-labels-930e90c00585.js";
import {
  n as Fe,
  t as Ie,
} from "./local-environment-workflow-messages-9c5a8278d544.js";
import {
  i as Le,
  n as Re,
  r as ze,
  t as Be,
} from "./use-git-recent-branches-5c8b29b30f7f.js";
function Ve(e) {
  let n = (0, Je.c)(81),
    {
      startingState: a,
      setStartingState: o,
      hostConfig: c,
      className: u,
      side: d,
      gitRootOverride: f,
      branchSource: p,
    } = e,
    m = d === void 0 ? `top` : d,
    h = ee(),
    [g, _] = (0, Ye.useState)(!1),
    [v, y] = (0, Ye.useState)(!1),
    [x, S] = (0, Ye.useState)(``),
    ne = V(),
    C;
  n[0] === v ? (C = n[1]) : ((C = { enabled: v }), (n[0] = v), (n[1] = C));
  let w = Ce(C),
    T = f ?? w,
    re = ue(ne),
    ie = Oe(T ?? re?.clone_url ?? ``),
    ae = h.formatMessage(
      {
        id: `codex.composer.searchRepositoryBranches`,
        defaultMessage: `Search {repoName} branches`,
        description: `Placeholder for searching branches in the primary repository`,
      },
      { repoName: ie },
    ),
    E;
  n[2] === h
    ? (E = n[3])
    : ((E = h.formatMessage({
        id: `composer.remote.retryLoadingBranches`,
        defaultMessage: `Retry loading branches`,
        description: `Tooltip and accessible label for the button that retries a failed branch search in the starting branch picker`,
      })),
      (n[2] = h),
      (n[3] = E));
  let oe = E,
    D = p === `worktree`,
    O =
      D && a.type === `branch` ? a.branchName : (re?.default_branch ?? `main`),
    k = re?.id ?? null,
    A;
  n[4] === f
    ? (A = n[5])
    : ((A = f == null ? [] : [f]), (n[4] = f), (n[5] = A));
  let j;
  n[6] !== c.id || n[7] !== A
    ? ((j = {
        params: { dirs: A, hostId: c.id },
        source: `async_task_starting_state_dropdown`,
      }),
      (n[6] = c.id),
      (n[7] = A),
      (n[8] = j))
    : (j = n[8]);
  let F = !D && v,
    L;
  n[9] === F ? (L = n[10]) : ((L = { enabled: F }), (n[9] = F), (n[10] = L));
  let { data: se } = b(W, j, L),
    z =
      D ||
      (re?.clone_url != null &&
        f != null &&
        ve(re.clone_url, se?.origins) === f),
    B = N(P),
    H = le(x, 300),
    U = x !== H,
    ce;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (e) => {
        (e && y(!0), _(e), e || S(``));
      }),
      (n[11] = ce))
    : (ce = n[11]);
  let G = ce,
    K = !z && !!k && g && !!H,
    q;
  n[12] === K ? (q = n[13]) : ((q = { enabled: K }), (n[12] = K), (n[13] = q));
  let {
      data: fe,
      isFetching: me,
      error: he,
      hasNextPage: _e,
      isFetchingNextPage: ye,
      fetchNextPage: xe,
      refetch: Se,
    } = I(k, H, q),
    we = z && v,
    Ee;
  n[14] !== B || n[15] !== we
    ? ((Ee = { enabled: we, retainRepoWatch: B }),
      (n[14] = B),
      (n[15] = we),
      (n[16] = Ee))
    : (Ee = n[16]);
  let {
      data: De,
      isLoading: ke,
      refetch: Ae,
    } = ge(T, c, `async_task_starting_state_dropdown`, Ee),
    Me = D && v && T != null,
    Ne;
  n[17] !== B || n[18] !== Me
    ? ((Ne = { enabled: Me, retainRepoWatch: B }),
      (n[17] = B),
      (n[18] = Me),
      (n[19] = Ne))
    : (Ne = n[19]);
  let { data: Pe } = Le(T, c, `async_task_starting_state_dropdown`, Ne),
    Fe = z && v && !!T,
    Ie;
  n[20] !== B || n[21] !== Fe
    ? ((Ie = { enabled: Fe, retainRepoWatch: B }),
      (n[20] = B),
      (n[21] = Fe),
      (n[22] = Ie))
    : (Ie = n[22]);
  let { data: Re } = je(T, c, `async_task_starting_state_dropdown`, Ie),
    {
      branches: ze,
      defaultBranch: Be,
      fetching: Ve,
      error: Ke,
      refetch: qe,
    } = We({
      gitRoot: T,
      hostConfig: c,
      currentBranch: De ?? O,
      remoteDefaultBranch: O,
      enabled: z && v,
    }),
    Xe = x.trim().toLowerCase(),
    X = Xe.length > 0,
    Ze = z && g && X && !U,
    Qe;
  n[23] !== H || n[24] !== T || n[25] !== c || n[26] !== D || n[27] !== Ze
    ? ((Qe = {
        cwd: T,
        hostConfig: c,
        operationSource: `async_task_starting_state_dropdown`,
        preserveRemoteRefs: D,
        query: H,
        enabled: Ze,
      }),
      (n[23] = H),
      (n[24] = T),
      (n[25] = c),
      (n[26] = D),
      (n[27] = Ze),
      (n[28] = Qe))
    : (Qe = n[28]);
  let { data: $e, isFetching: et, error: tt, refetch: nt } = b(Te, Qe),
    rt = U ? void 0 : $e?.branches,
    it = a.type === `branch` ? (a.remoteRef ?? a.branchName) : void 0,
    Z = z ? Be : O,
    at = Pe?.local,
    Q = D && Pe?.remote != null && at != null ? `${Pe.remote}/${at}` : null,
    ot = z
      ? X
        ? rt
        : ze
      : X && !U
        ? fe?.filter((e) => e.toLowerCase().includes(Xe))
        : void 0,
    st = !X || Z.toLowerCase().includes(Xe),
    ct = ot?.filter((e) => e !== Z),
    lt;
  n[29] !== X || n[30] !== U || n[31] !== D || n[32] !== $e?.remoteBranchRefs
    ? ((lt = D && X && !U ? ($e?.remoteBranchRefs ?? []) : []),
      (n[29] = X),
      (n[30] = U),
      (n[31] = D),
      (n[32] = $e?.remoteBranchRefs),
      (n[33] = lt))
    : (lt = n[33]);
  let ut = lt,
    $ = D && ut.length > 0,
    dt = z ? (X ? et : Ve) : me,
    ft = z ? (X ? tt : Ke) : he,
    pt = z ? (X ? nt : qe) : Se,
    mt = !z && _e,
    ht = De ?? Z;
  a.type === `branch` && a.branchName;
  let gt =
      Re?.type === `success` &&
      Re.stagedCount + Re.unstagedCount + (Re.untrackedCount ?? 0) > 0,
    _t = z && gt && (!X || ht.toLowerCase().includes(Xe));
  a.type;
  let vt =
      a.type === `branch` &&
      Q != null &&
      a.branchName === at &&
      a.remoteRef === `refs/remotes/${Q}`
        ? Q
        : null,
    yt =
      a.type === `working-tree`
        ? (0, Y.jsx)(l, {
            id: `composer.remote.currentBranch`,
            defaultMessage: `{branch} (current)`,
            description: `Label for the current branch starting point in the composer`,
            values: { branch: De ?? Z },
          })
        : (vt ??
          (0, Y.jsx)(l, {
            id: `composer.remote.branch`,
            defaultMessage: `{branch}`,
            description: `Label for a specific branch starting point in the composer`,
            values: { branch: a.branchName },
          })),
    bt;
  n[34] === yt
    ? (bt = n[35])
    : ((bt = (0, Y.jsxs)(Y.Fragment, {
        children: [(0, Y.jsx)(Y.Fragment, { children: yt }), null, null],
      })),
      (n[34] = yt),
      (n[35] = bt));
  let xt = bt,
    St;
  n[36] === h
    ? (St = n[37])
    : ((St = h.formatMessage({
        id: `composer.remote.branchStartingPoint`,
        defaultMessage: `What branch should this chat start from?`,
        description: `Section label for branch starting point selector`,
      })),
      (n[36] = h),
      (n[37] = St));
  let Ct = St,
    wt,
    Tt;
  (n[38] !== g || n[39] !== Ae || n[40] !== qe || n[41] !== z
    ? ((wt = () => {
        g && (Ae(), z && qe());
      }),
      (Tt = [g, Ae, qe, z]),
      (n[38] = g),
      (n[39] = Ae),
      (n[40] = qe),
      (n[41] = z),
      (n[42] = wt),
      (n[43] = Tt))
    : ((wt = n[42]), (Tt = n[43])),
    (0, Ye.useEffect)(wt, Tt));
  let Et;
  n[44] === u
    ? (Et = n[45])
    : ((Et = i(`whitespace-nowrap`, u)), (n[44] = u), (n[45] = Et));
  let Dt = a.type === `working-tree` && gt,
    Ot;
  n[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ot = (0, Y.jsx)(M, { className: `icon-xs` })), (n[46] = Ot))
    : (Ot = n[46]);
  let kt;
  n[47] === Dt
    ? (kt = n[48])
    : ((kt = (0, Y.jsx)(R, {
        borderColor: `border-surface-secondary`,
        badgeEnabled: Dt,
        children: Ot,
      })),
      (n[47] = Dt),
      (n[48] = kt));
  let At;
  n[49] !== xt || n[50] !== Ct || n[51] !== Et || n[52] !== kt
    ? ((At = (0, Y.jsx)(be, {
        "aria-label": Ct,
        "data-composer-navigation-target": `starting-state`,
        categoryLabel: null,
        className: Et,
        collapse: `secondary`,
        icon: kt,
        indicator: `collapsible-chevron`,
        value: xt,
        valueClassName: `max-w-40`,
      })),
      (n[49] = xt),
      (n[50] = Ct),
      (n[51] = Et),
      (n[52] = kt),
      (n[53] = At))
    : (At = n[53]);
  let jt;
  n[54] !== Ct || n[55] !== At
    ? ((jt = (0, Y.jsx)(te, { tooltipContent: Ct, children: At })),
      (n[54] = Ct),
      (n[55] = At),
      (n[56] = jt))
    : (jt = n[56]);
  let Mt;
  n[57] === U
    ? (Mt = n[58])
    : ((Mt = (e) => {
        e.key === `Enter` && U && e.preventDefault();
      }),
      (n[57] = U),
      (n[58] = Mt));
  let Nt = J,
    Pt = _t
      ? (0, Y.jsxs)(`div`, {
          className: `flex flex-col`,
          children: [
            (0, Y.jsx)(Ge, {
              children: (0, Y.jsx)(l, {
                id: `composer.remote.localFileStateHeading`,
                defaultMessage: `Local file state`,
                description: `Section heading for local working tree selection`,
              }),
            }),
            (0, Y.jsx)(J.Item, {
              LeftIcon: He,
              RightIcon: a.type === `working-tree` ? t : void 0,
              tooltipText: ht,
              tooltipOpenWhen: `trigger-overflows`,
              value: `working-tree:${ht}`,
              onSelect: () => {
                (o({ type: `working-tree` }), G(!1));
              },
              children: (0, Y.jsxs)(`div`, {
                className: `flex flex-col`,
                children: [
                  ke ? null : (0, Y.jsx)(Y.Fragment, { children: De ?? Z }),
                  (0, Y.jsx)(`span`, {
                    className: `text-codex-description`,
                    children: (0, Y.jsx)(l, {
                      id: `composer.remote.currentEditsSuffix.useLocal`,
                      defaultMessage: `with local code changes`,
                      description: `Suffix text indicating the selection includes current edits`,
                    }),
                  }),
                ],
              }),
            }),
          ],
        })
      : null,
    Ft =
      Q != null && at != null && (!X || Q.toLowerCase().includes(Xe))
        ? (0, Y.jsx)(J.Item, {
            LeftIcon: M,
            RightIcon: vt == null ? void 0 : t,
            value: Q,
            onSelect: () => {
              (o({
                type: `branch`,
                branchName: at,
                remoteRef: `refs/remotes/${Q}`,
              }),
                G(!1));
            },
            children: Q,
          })
        : null,
    It;
  n[59] === D
    ? (It = n[60])
    : ((It = (0, Y.jsx)(Ge, {
        children: D
          ? (0, Y.jsx)(l, {
              id: `composer.remote.localBranchesSectionHeading`,
              defaultMessage: `Local branches`,
              description: `Section heading for local branch search results`,
            })
          : (0, Y.jsx)(l, {
              id: `composer.remote.branchesSectionHeading`,
              defaultMessage: `Branches`,
              description: `Section heading for remote branch search results`,
            }),
      })),
      (n[59] = D),
      (n[60] = It));
  let Lt =
      H && dt
        ? (0, Y.jsx)(`div`, {
            className: `flex h-full items-center justify-center`,
            children: (0, Y.jsx)(r, { className: `icon-xxs` }),
          })
        : H && ft
          ? (0, Y.jsxs)(`div`, {
              className: `flex h-full flex-col items-center justify-center gap-1 text-sm text-danger`,
              children: [
                (0, Y.jsx)(l, {
                  id: `composer.remote.errorLoadingBranches`,
                  defaultMessage: `Error loading branches`,
                  description: `Error message for remote starting point selector`,
                }),
                (0, Y.jsx)(te, {
                  cloneCustomTrigger: !0,
                  tooltipContent: oe,
                  children: (0, Y.jsx)(s, {
                    className: `text-codex-description`,
                    "aria-label": oe,
                    color: `ghost`,
                    size: `icon`,
                    onClick: () => {
                      pt();
                    },
                    children: (0, Y.jsx)(de, { className: `icon-xxs` }),
                  }),
                }),
              ],
            })
          : (0, Y.jsxs)(Y.Fragment, {
              children: [
                st &&
                  (0, Y.jsx)(J.Item, {
                    LeftIcon: M,
                    RightIcon: it === Z ? t : void 0,
                    tooltipText: Z,
                    tooltipOpenWhen: `trigger-overflows`,
                    value: Z,
                    onSelect: () => {
                      (o({ type: `branch`, branchName: Z }), G(!1));
                    },
                    children: Z,
                  }),
                ct?.map((e) =>
                  (0, Y.jsx)(
                    J.Item,
                    {
                      LeftIcon: M,
                      RightIcon: e === it ? t : void 0,
                      tooltipText: e,
                      tooltipOpenWhen: `trigger-overflows`,
                      value: e,
                      onSelect: () => {
                        (o({ type: `branch`, branchName: e }), G(!1));
                      },
                      children: e,
                    },
                    e,
                  ),
                ),
              ],
            }),
    Rt;
  n[61] !== It || n[62] !== Lt
    ? ((Rt = (0, Y.jsxs)(`div`, {
        className: `flex flex-col`,
        children: [It, Lt],
      })),
      (n[61] = It),
      (n[62] = Lt),
      (n[63] = Rt))
    : (Rt = n[63]);
  let zt;
  n[64] !== it || n[65] !== G || n[66] !== o || n[67] !== $ || n[68] !== ut
    ? ((zt = $
        ? (0, Y.jsxs)(`div`, {
            className: `flex flex-col`,
            children: [
              (0, Y.jsx)(Ge, {
                className: `mt-1`,
                children: (0, Y.jsx)(l, {
                  id: `composer.remote.remoteBranchesSectionHeading`,
                  defaultMessage: `Remote branches`,
                  description: `Section heading for fetched remote branch search results`,
                }),
              }),
              ut.map((e) =>
                (0, Y.jsx)(
                  J.Item,
                  {
                    LeftIcon: M,
                    RightIcon: e === it ? t : void 0,
                    tooltipText: Ue(e),
                    tooltipOpenWhen: `trigger-overflows`,
                    value: e,
                    onSelect: () => {
                      (o({ type: `branch`, branchName: Ue(e), remoteRef: e }),
                        G(!1));
                    },
                    children: Ue(e),
                  },
                  e,
                ),
              ),
            ],
          })
        : null),
      (n[64] = it),
      (n[65] = G),
      (n[66] = o),
      (n[67] = $),
      (n[68] = ut),
      (n[69] = zt))
    : (zt = n[69]);
  let Bt;
  n[70] !== xe || n[71] !== mt || n[72] !== ye
    ? ((Bt =
        mt &&
        (0, Y.jsx)(J.Action, {
          onClick: () => {
            ye || xe();
          },
          children: ye
            ? (0, Y.jsx)(l, {
                id: `composer.remote.loadingMoreBranches`,
                defaultMessage: `Loading…`,
                description: `Loading more branches`,
              })
            : null,
        })),
      (n[70] = xe),
      (n[71] = mt),
      (n[72] = ye),
      (n[73] = Bt))
    : (Bt = n[73]);
  let Vt;
  return (
    n[74] !== Nt.List ||
    n[75] !== Pt ||
    n[76] !== Ft ||
    n[77] !== Rt ||
    n[78] !== zt ||
    n[79] !== Bt
      ? ((Vt = (0, Y.jsx)(`div`, {
          className: `vertical-scroll-fade-mask flex h-[200px] flex-col gap-1.5 overflow-y-auto`,
          children: (0, Y.jsxs)(Nt.List, { children: [Pt, Ft, Rt, zt, Bt] }),
        })),
        (n[74] = Nt.List),
        (n[75] = Pt),
        (n[76] = Ft),
        (n[77] = Rt),
        (n[78] = zt),
        (n[79] = Bt),
        (n[80] = Vt))
      : (Vt = n[80]),
    (0, Y.jsx)(pe, {
      side: m,
      open: g,
      onOpenChange: G,
      triggerButton: jt,
      children: (0, Y.jsx)(J.Root, {
        label: ae,
        children: (0, Y.jsxs)(`div`, {
          className: `flex w-72 flex-col gap-1.5 overflow-hidden`,
          children: [
            (0, Y.jsx)(J.Input, {
              placeholder: ae,
              value: x,
              onValueChange: S,
              onKeyDown: Mt,
            }),
            Vt,
          ],
        }),
      }),
    })
  );
}
function He(e) {
  let t = (0, Je.c)(2),
    { className: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Y.jsx)(R, {
          borderColor: `border-surface-secondary`,
          children: (0, Y.jsx)(M, { className: n }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Ue(e) {
  return e.startsWith(`refs/remotes/`) ? e.slice(13) : e;
}
function We(e) {
  let t = (0, Je.c)(20),
    {
      gitRoot: n,
      hostConfig: r,
      currentBranch: i,
      remoteDefaultBranch: a,
      enabled: o,
    } = e,
    s = N(P),
    c;
  t[0] !== o || t[1] !== s
    ? ((c = { enabled: o, retainRepoWatch: s }),
      (t[0] = o),
      (t[1] = s),
      (t[2] = c))
    : (c = t[2]);
  let {
      data: l,
      isLoading: u,
      isFetching: d,
      error: f,
      refetch: p,
    } = Se(n, r, `async_task_starting_state_dropdown`, c),
    m;
  t[3] !== o || t[4] !== s
    ? ((m = { enabled: o, retainRepoWatch: s }),
      (t[3] = o),
      (t[4] = s),
      (t[5] = m))
    : (m = t[5]);
  let {
      data: h,
      isLoading: ee,
      isFetching: g,
      error: _,
      refetch: v,
    } = Re(n, r, `async_task_starting_state_dropdown`, m),
    y;
  if (t[6] !== i || t[7] !== l || t[8] !== h || t[9] !== a) {
    let e = [
        l,
        i,
        Ke({
          currentBranch: i,
          gitDefaultBranch: l,
          recentBranches: h,
          remoteDefaultBranch: a,
        }),
        ...(h ?? []),
      ],
      n = new Set();
    ((y = []),
      e.forEach((e) => {
        qe({ branch: e, list: y, seen: n });
      }),
      (t[6] = i),
      (t[7] = l),
      (t[8] = h),
      (t[9] = a),
      (t[10] = y));
  } else y = t[10];
  let te = y[0] ?? i ?? a,
    b = u || d || ee || g,
    x = f ?? _,
    S;
  t[11] !== p || t[12] !== v
    ? ((S = async () => {
        await Promise.all([p(), v()]);
      }),
      (t[11] = p),
      (t[12] = v),
      (t[13] = S))
    : (S = t[13]);
  let ne = S,
    C;
  return (
    t[14] !== y || t[15] !== te || t[16] !== x || t[17] !== b || t[18] !== ne
      ? ((C = {
          branches: y,
          defaultBranch: te,
          fetching: b,
          error: x,
          refetch: ne,
        }),
        (t[14] = y),
        (t[15] = te),
        (t[16] = x),
        (t[17] = b),
        (t[18] = ne),
        (t[19] = C))
      : (C = t[19]),
    C
  );
}
function Ge(e) {
  let t = (0, Je.c)(5),
    { className: n, children: r } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = i(
        `text-sm text-codex-description px-[var(--padding-row-x)] py-1`,
        n,
      )),
      (t[0] = n),
      (t[1] = a));
  let o;
  return (
    t[2] !== r || t[3] !== a
      ? ((o = (0, Y.jsx)(`div`, { className: a, children: r })),
        (t[2] = r),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Ke({
  currentBranch: e,
  gitDefaultBranch: t,
  recentBranches: n,
  remoteDefaultBranch: r,
}) {
  return r && (r === e || r === t || n?.includes(r)) ? r : null;
}
function qe({ branch: e, list: t, seen: n }) {
  e && !n.has(e) && (n.add(e), t.push(e));
}
var Je, Ye, Y;
function Xe() {
  return (Xe = e(() => {
    ((Je = j()),
      v(),
      T(),
      (Ye = S()),
      d(),
      L(),
      se(),
      f(),
      _e(),
      a(),
      p(),
      Ae(),
      q(),
      ze(),
      he(),
      xe(),
      Be(),
      Me(),
      C(),
      y(),
      U(),
      h(),
      Ee(),
      we(),
      H(),
      K(),
      fe(),
      (Y = w()));
  }))();
}
var X, Ze;
function Qe() {
  return (Qe = e(() => {
    ((X = `_ComposerUtilityBarStaticLabel_1p18i_1`),
      (Ze = { ComposerUtilityBarStaticLabel: X }));
  }))();
}
function $e(e) {
  let t = (0, et.c)(11),
    {
      categoryLabel: n,
      className: r,
      collapse: a,
      icon: o,
      value: s,
      valueClassName: c,
    } = e,
    l;
  t[0] === r
    ? (l = t[1])
    : ((l = i(Ze.ComposerUtilityBarStaticLabel, r)), (t[0] = r), (t[1] = l));
  let u;
  t[2] !== n || t[3] !== a || t[4] !== o || t[5] !== s || t[6] !== c
    ? ((u = (0, tt.jsx)(ye, {
        categoryLabel: n,
        collapse: a,
        icon: o,
        indicator: `none`,
        selectedValue: s,
        selectedValueClassName: c,
        foreground: `primary`,
      })),
      (t[2] = n),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = u))
    : (u = t[7]);
  let d;
  return (
    t[8] !== l || t[9] !== u
      ? ((d = (0, tt.jsx)(`div`, { className: l, children: u })),
        (t[8] = l),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
var et, tt;
function nt() {
  return (nt = e(() => {
    ((et = j()), v(), me(), Qe(), (tt = w()));
  }))();
}
function rt(e) {
  let t = (0, it.c)(5),
    n;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, Z.jsx)(l, {
        id: `composer.footer.branchSwitch.detachedHead`,
        defaultMessage: `Detached HEAD`,
        description: `Label shown when the current Git checkout is not on a branch`,
      })),
      (t[0] = n))
    : (n = t[0]);
  let r = n,
    i,
    a;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (e) => {
        let { currentBranch: t } = e;
        return (0, Z.jsx)($e, {
          categoryLabel: null,
          className: `text-codex-description`,
          collapse: `sm`,
          icon: (0, Z.jsx)(o, { "aria-hidden": !1, asset: E }),
          value: t ?? r,
          valueClassName: `max-w-40 text-sm`,
        });
      }),
      (a = (e) => {
        let {
            currentBranch: t,
            disabled: n,
            isPending: i,
            switchTooltipText: a,
          } = e,
          s = `collapsible-chevron`;
        return (
          i && (s = t === void 0 ? `none` : `pending`),
          (0, Z.jsx)(be, {
            "aria-label": a,
            "data-composer-navigation-target": `branch`,
            categoryLabel: null,
            className: `px-0`,
            collapse: `sm`,
            disabled: n,
            icon: (0, Z.jsx)(o, { "aria-hidden": !1, asset: E }),
            indicator: s,
            value:
              t === void 0
                ? (0, Z.jsx)(l, {
                    id: `composer.footer.branchSwitch.loading`,
                    defaultMessage: `Loading branch…`,
                    description: `Label shown while loading the current Git branch in the composer utility bar`,
                  })
                : (t ?? r),
            valueClassName: `max-w-40 text-sm`,
          })
        );
      }),
      (t[1] = i),
      (t[2] = a))
    : ((i = t[1]), (a = t[2]));
  let s;
  return (
    t[3] === e
      ? (s = t[4])
      : ((s = (0, Z.jsx)(ke, {
          ...e,
          renderWhileLoading: !0,
          renderStaticBranch: i,
          renderControl: a,
        })),
        (t[3] = e),
        (t[4] = s)),
    s
  );
}
var it, Z;
function at() {
  return (at = e(() => {
    ((it = j()), k(), d(), m(), De(), fe(), nt(), (Z = w()));
  }))();
}
function Q(e) {
  let t = (0, lt.c)(85),
    {
      className: n,
      labelClassName: a,
      environments: s,
      isLoading: u,
      hasError: d,
      side: f,
      align: p,
      showIcon: m,
      selectedConfigPath: h,
      repairConfigPath: g,
      onSelectConfigPath: _,
      onOpenSettings: v,
      workspaceRoot: y,
      showDefaultOption: b,
    } = e,
    S = f === void 0 ? `top` : f,
    C = p === void 0 ? `start` : p,
    w = m === void 0 || m,
    T = b === void 0 || b,
    ae = ee(),
    [E, D] = (0, ut.useState)(!1),
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    I,
    L,
    R,
    se,
    z,
    B;
  if (
    t[0] !== C ||
    t[1] !== n ||
    t[2] !== s ||
    t[3] !== d ||
    t[4] !== ae ||
    t[5] !== u ||
    t[6] !== a ||
    t[7] !== _ ||
    t[8] !== E ||
    t[9] !== g ||
    t[10] !== h ||
    t[11] !== T ||
    t[12] !== w ||
    t[13] !== S ||
    t[14] !== y
  ) {
    let e = s.filter(ot),
      f = ce(e),
      p;
    t[28] === h
      ? (p = t[29])
      : ((p = h ? ie(h) : null), (t[28] = h), (t[29] = p));
    let m = p,
      ee;
    t[30] !== m || t[31] !== g
      ? ((ee = g ? ie(g) : m), (t[30] = m), (t[31] = g), (t[32] = ee))
      : (ee = t[32]);
    let v = ee,
      b = s.find((e) => ie(e.configPath) === v) ?? null,
      F = !u && !d,
      V = f && T ? e.filter((e) => ie(e.configPath) !== ie(f.configPath)) : e,
      H = ct({ isLoading: u, environmentResult: b });
    k = F && s.length === 0;
    let U;
    t[33] === ae
      ? (U = t[34])
      : ((U = ae.formatMessage({
          id: `composer.worktreeEnvironment.tooltip`,
          defaultMessage: `Select a local environment`,
          description: `Tooltip for local environment selector`,
        })),
        (t[33] = ae),
        (t[34] = U));
    let W = U,
      G;
    t[35] === n
      ? (G = t[36])
      : ((G = i(`whitespace-nowrap`, n)), (t[35] = n), (t[36] = G));
    let K = a == null ? `secondary` : `sm`,
      le;
    t[37] === w
      ? (le = t[38])
      : ((le = w ? (0, $.jsx)(o, { "aria-hidden": !1, asset: ne }) : null),
        (t[37] = w),
        (t[38] = le));
    let ue = u ? `none` : `collapsible-chevron`,
      q;
    t[39] === a
      ? (q = t[40])
      : ((q = i(`max-w-40`, a)), (t[39] = a), (t[40] = q));
    let de;
    t[41] !== H ||
    t[42] !== W ||
    t[43] !== G ||
    t[44] !== K ||
    t[45] !== le ||
    t[46] !== ue ||
    t[47] !== q
      ? ((de = (0, $.jsx)(be, {
          "aria-label": W,
          "data-composer-navigation-target": `environment`,
          categoryLabel: null,
          className: G,
          collapse: K,
          icon: le,
          indicator: ue,
          value: H,
          valueClassName: q,
        })),
        (t[41] = H),
        (t[42] = W),
        (t[43] = G),
        (t[44] = K),
        (t[45] = le),
        (t[46] = ue),
        (t[47] = q),
        (t[48] = de))
      : (de = t[48]);
    let fe = de;
    ((O = oe),
      (j = E),
      (M = D),
      (N = S),
      (P = C),
      t[49] !== k || t[50] !== fe
        ? ((I = k
            ? (0, $.jsx)(te, {
                cloneCustomTrigger: !0,
                tooltipContent: (0, $.jsx)(l, {
                  id: `composer.worktreeEnvironment.projectSetupDescription`,
                  defaultMessage: `Give Codex access to your project’s full dependencies and setup`,
                  description: `Explains that project setup gives Codex access to project dependencies and setup`,
                }),
                children: fe,
              })
            : fe),
          (t[49] = k),
          (t[50] = fe),
          (t[51] = I))
        : (I = t[51]),
      (B = `flex w-64 flex-col overflow-hidden`),
      t[52] === y
        ? (A = t[53])
        : ((A = (0, $.jsx)(x.Title, {
            children:
              y == null
                ? (0, $.jsx)(l, {
                    id: `composer.worktreeEnvironment.title`,
                    defaultMessage: `Environment`,
                    description: `Title for worktree environment dropdown`,
                  })
                : (0, $.jsx)(st, { workspaceRoot: y }),
          })),
          (t[52] = y),
          (t[53] = A)),
      (L = `vertical-scroll-fade-mask flex max-h-[220px] flex-col overflow-y-auto`),
      t[54] !== _ || t[55] !== g || t[56] !== h || t[57] !== F
        ? ((R = F
            ? (0, $.jsx)(x.Item, {
                rightIconAsset: h == null && g == null ? c : void 0,
                onClick: () => {
                  (_(null), D(!1));
                },
                children: (0, $.jsx)(l, {
                  id: `composer.worktreeEnvironment.noEnvironmentOption`,
                  defaultMessage: `Work without environment`,
                  description: `Option in the worktree environment dropdown that runs without selecting a local environment`,
                }),
              })
            : null),
          (t[54] = _),
          (t[55] = g),
          (t[56] = h),
          (t[57] = F),
          (t[58] = R))
        : (R = t[58]),
      (se =
        T && f
          ? (0, $.jsx)(x.Item, {
              rightIconAsset: m != null && ie(f.configPath) === m ? c : void 0,
              onClick: () => {
                (_(f.configPath), D(!1));
              },
              children: (0, $.jsxs)(`div`, {
                className: `flex min-w-0 items-center gap-2`,
                children: [
                  (0, $.jsx)(te, {
                    tooltipContent: (0, $.jsx)(l, {
                      id: `composer.worktreeEnvironment.default`,
                      defaultMessage: `Default environment`,
                      description: `Tooltip for default local environment icon`,
                    }),
                    children: (0, $.jsx)(o, {
                      className: `shrink-0 text-codex-description`,
                      "aria-hidden": !1,
                      asset: re,
                    }),
                  }),
                  (0, $.jsx)(`span`, {
                    className: `truncate`,
                    children: Pe(f),
                  }),
                ],
              }),
            })
          : null),
      (z = u
        ? (0, $.jsx)(`div`, {
            className: `flex items-center justify-center py-4`,
            children: (0, $.jsx)(r, { className: `icon-xxs` }),
          })
        : d
          ? (0, $.jsx)(x.Message, {
              compact: !0,
              tone: `error`,
              children: (0, $.jsx)(l, {
                id: `composer.worktreeEnvironment.error`,
                defaultMessage: `Error loading environments`,
                description: `Error state for worktree environment dropdown`,
              }),
            })
          : V.length > 0
            ? (0, $.jsx)(`div`, {
                className: `flex flex-col`,
                children: V.map((e) => {
                  let t = h != null && ie(e.configPath) === m;
                  return (0, $.jsx)(
                    x.Item,
                    {
                      rightIconAsset: t ? c : void 0,
                      onClick: () => {
                        (_(e.configPath), D(!1));
                      },
                      children: (0, $.jsx)(`span`, {
                        className: `min-w-0 truncate`,
                        children: Pe(e),
                      }),
                    },
                    e.configPath,
                  );
                }),
              })
            : s.length > 0 && e.length === 0
              ? (0, $.jsx)(x.Message, {
                  compact: !0,
                  tone: `error`,
                  children: (0, $.jsx)(l, { ...Fe.needsAttention }),
                })
              : null),
      (t[0] = C),
      (t[1] = n),
      (t[2] = s),
      (t[3] = d),
      (t[4] = ae),
      (t[5] = u),
      (t[6] = a),
      (t[7] = _),
      (t[8] = E),
      (t[9] = g),
      (t[10] = h),
      (t[11] = T),
      (t[12] = w),
      (t[13] = S),
      (t[14] = y),
      (t[15] = O),
      (t[16] = k),
      (t[17] = A),
      (t[18] = j),
      (t[19] = M),
      (t[20] = N),
      (t[21] = P),
      (t[22] = I),
      (t[23] = L),
      (t[24] = R),
      (t[25] = se),
      (t[26] = z),
      (t[27] = B));
  } else
    ((O = t[15]),
      (k = t[16]),
      (A = t[17]),
      (j = t[18]),
      (M = t[19]),
      (N = t[20]),
      (P = t[21]),
      (I = t[22]),
      (L = t[23]),
      (R = t[24]),
      (se = t[25]),
      (z = t[26]),
      (B = t[27]));
  let V;
  t[59] !== v || t[60] !== g
    ? ((V = () => {
        (v(g ?? void 0), D(!1));
      }),
      (t[59] = v),
      (t[60] = g),
      (t[61] = V))
    : (V = t[61]);
  let H;
  t[62] === k
    ? (H = t[63])
    : ((H = k
        ? (0, $.jsx)(l, {
            id: `composer.worktreeEnvironment.setUpProject`,
            defaultMessage: `Set up project`,
            description: `Action to configure reusable setup for a project without a worktree environment`,
          })
        : (0, $.jsx)(l, {
            id: `composer.worktreeEnvironment.settings`,
            defaultMessage: `Environment settings`,
            description: `CTA to open local environment settings from the worktree dropdown`,
          })),
      (t[62] = k),
      (t[63] = H));
  let U;
  t[64] !== V || t[65] !== H
    ? ((U = (0, $.jsx)(x.Item, { leftIconAsset: F, onClick: V, children: H })),
      (t[64] = V),
      (t[65] = H),
      (t[66] = U))
    : (U = t[66]);
  let W;
  t[67] !== U || t[68] !== L || t[69] !== R || t[70] !== se || t[71] !== z
    ? ((W = (0, $.jsxs)(`div`, { className: L, children: [R, se, z, U] })),
      (t[67] = U),
      (t[68] = L),
      (t[69] = R),
      (t[70] = se),
      (t[71] = z),
      (t[72] = W))
    : (W = t[72]);
  let G;
  t[73] !== A || t[74] !== W || t[75] !== B
    ? ((G = (0, $.jsxs)(`div`, { className: B, children: [A, W] })),
      (t[73] = A),
      (t[74] = W),
      (t[75] = B),
      (t[76] = G))
    : (G = t[76]);
  let K;
  return (
    t[77] !== O ||
    t[78] !== j ||
    t[79] !== M ||
    t[80] !== N ||
    t[81] !== P ||
    t[82] !== I ||
    t[83] !== G
      ? ((K = (0, $.jsx)(O, {
          open: j,
          onOpenChange: M,
          side: N,
          align: P,
          triggerButton: I,
          children: G,
        })),
        (t[77] = O),
        (t[78] = j),
        (t[79] = M),
        (t[80] = N),
        (t[81] = P),
        (t[82] = I),
        (t[83] = G),
        (t[84] = K))
      : (K = t[84]),
    K
  );
}
function ot(e) {
  return e.type === `success`;
}
function st(e) {
  let t = (0, lt.c)(5),
    { workspaceRoot: n } = e,
    r = N(G);
  if (b(O, r).length > 1) {
    let e;
    t[0] === n ? (e = t[1]) : ((e = Oe(n)), (t[0] = n), (t[1] = e));
    let r;
    return (
      t[2] === e
        ? (r = t[3])
        : ((r = (0, $.jsx)(l, {
            id: `composer.worktreeEnvironment.titleForRepository`,
            defaultMessage: `Environment · {repoName}`,
            description: `Title for the composer worktree environment dropdown followed by the primary repository name when the project has multiple source folders`,
            values: { repoName: e },
          })),
          (t[2] = e),
          (t[3] = r)),
      r
    );
  }
  let i;
  return (
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(l, {
          id: `composer.worktreeEnvironment.title`,
          defaultMessage: `Environment`,
          description: `Title for worktree environment dropdown`,
        })),
        (t[4] = i))
      : (i = t[4]),
    i
  );
}
function ct({ isLoading: e, environmentResult: t }) {
  return e
    ? (0, $.jsx)(l, {
        id: `composer.worktreeEnvironment.loading`,
        defaultMessage: `Loading environments…`,
        description: `Loading label for worktree environment dropdown`,
      })
    : t?.type === `error`
      ? (0, $.jsx)(l, { ...Fe.needsAttention })
      : t?.type === `success`
        ? (0, $.jsx)($.Fragment, { children: t.environment.name })
        : (0, $.jsx)(l, {
            id: `codex.environmentSelector.noEnvironment`,
            defaultMessage: `No environment`,
            description: `No environment selected message`,
          });
}
var lt, ut, $;
function dt() {
  return (dt = e(() => {
    ((lt = j()),
      u(),
      ae(),
      g(),
      A(),
      v(),
      T(),
      (ut = S()),
      d(),
      D(),
      m(),
      a(),
      p(),
      Ne(),
      Ie(),
      z(),
      _(),
      Ee(),
      B(),
      n(),
      fe(),
      ($ = w()));
  }))();
}
export {
  $e as a,
  Xe as c,
  at as i,
  dt as n,
  nt as o,
  rt as r,
  Ve as s,
  Q as t,
};
//# sourceMappingURL=worktree-environment-dropdown-eca39f1b9948.js.map
