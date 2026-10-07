import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  BPt as r,
  BS as i,
  CEt as a,
  COt as o,
  CVt as s,
  Cht as c,
  D$ as l,
  DCt as u,
  Din as d,
  Dmt as f,
  E$t as p,
  EJt as m,
  EOt as h,
  Emt as g,
  GJt as _,
  Gjt as v,
  IR as y,
  JR as b,
  KJt as x,
  Kdn as ee,
  L7t as te,
  Ldn as ne,
  Lg as re,
  MKt as ie,
  Nb as ae,
  Nin as S,
  Nmt as oe,
  OCt as se,
  OJt as ce,
  Oin as le,
  Oyt as ue,
  P$ as de,
  P7t as C,
  Pb as fe,
  R7t as w,
  Rdn as pe,
  Rg as me,
  Rin as he,
  SOt as T,
  SVt as ge,
  Sht as _e,
  T7t as E,
  TYt as ve,
  UPt as D,
  UTt as ye,
  VS as be,
  W7t as xe,
  WR as Se,
  Wjt as Ce,
  X3t as we,
  YPt as O,
  YR as Te,
  ZRt as Ee,
  ajt as De,
  cEt as Oe,
  cht as ke,
  cjt as Ae,
  dht as je,
  eln as k,
  f7t as A,
  fq as Me,
  ght as Ne,
  hht as Pe,
  j1t as Fe,
  k7t as Ie,
  kmt as Le,
  mht as Re,
  nzt as ze,
  sfn as Be,
  sht as Ve,
  udn as He,
  v9t as Ue,
  vYt as We,
  vht as Ge,
  vyt as Ke,
  wVt as qe,
  xEt as Je,
  yht as Ye,
  zPt as Xe,
} from "./app-shared-122c56612a72.js";
import {
  $In as Ze,
  $Jt as Qe,
  BYt as $e,
  GK as et,
  HIn as tt,
  IYt as nt,
  JJt as rt,
  JK as it,
  KK as at,
  LJt as ot,
  LYt as st,
  MPn as ct,
  NPn as lt,
  PJt as ut,
  QJt as dt,
  QK as ft,
  RYt as pt,
  SYt as mt,
  YJt as ht,
  ZK as gt,
  aBt as _t,
  agt as vt,
  cHt as yt,
  eYt as bt,
  eyn as xt,
  gq as St,
  hq as Ct,
  jPn as wt,
  lHt as Tt,
  nBt as Et,
  ngt as Dt,
  nyn as Ot,
  pq as kt,
  qK as At,
  tyn as jt,
  zYt as Mt,
} from "./app-initial-69cd8dbddec5.js";
import { dh as Nt, fh as Pt } from "./app-primary-1a9a7a89414a.js";
import {
  n as Ft,
  t as It,
} from "./codex-analytics-attribution-38415e08a301.js";
import { t as Lt } from "./git-action-review-state-3172c139d671.js";
var Rt, zt;
function Bt() {
  return (Bt = e(() => {
    (v(),
      Te(),
      (Rt = b({
        method: `branch-exists`,
        getParams: (e) => ({
          branch: e.branch,
          operationSource: e.operationSource,
          root: e.root,
        }),
        getOptions: () => ({
          select: (e) => e.exists,
          staleTime: Ce.FIVE_SECONDS,
        }),
      })),
      (zt = Rt.fromTarget$));
  }))();
}
function Vt(e, t) {
  let n = {
    enabled: !0,
    operationSource: t.operationSource,
    lookup: t.cwd == null ? null : { cwd: t.cwd, hostConfig: t.hostConfig },
  };
  return Promise.all([
    e.get(Gt.fromTarget$, n).refetch(),
    e.get(Kt.fromTarget$, n).refetch(),
  ]);
}
function Ht(e) {
  let t = ce(e.root).replace(/\/+$/, ``),
    n = ce(e.commonDir).replace(/\/+$/, ``);
  return n === t || n === `${t}/.git`;
}
var Ut, Wt, Gt, Kt, j;
function M() {
  return (M = e(() => {
    (A(),
      x(),
      m(),
      Pt(),
      Te(),
      Pe(),
      (Ut = { type: `loading` }),
      (Wt = { type: `error` }),
      (Gt = b({
        method: `upstream-branch`,
        getParams: (e) => ({
          operationSource: e.operationSource,
          root: e.root,
        }),
        getOptions: (e) => ({
          liveQuery: {
            method: `upstream-branch`,
            params: { operationSource: e.operationSource, root: e.root },
          },
          staleTime: 1 / 0,
        }),
      })),
      (Kt = b({
        method: `branch-ahead-count`,
        getParams: (e) => ({
          operationSource: e.operationSource,
          root: e.root,
        }),
        getOptions: (e) => ({
          liveQuery: {
            method: `branch-ahead-count`,
            params: { operationSource: e.operationSource, root: e.root },
          },
          staleTime: 1 / 0,
        }),
      })),
      (j = C(
        _,
        (e, { get: t }) => {
          let n = {
              enabled: !0,
              operationSource: e.operationSource,
              lookup:
                e.cwd == null ? null : { cwd: e.cwd, hostConfig: e.hostConfig },
            },
            r = t(Re, { ...n, watchForGitInit: !1 }),
            i = t(Gt.fromTarget$, n),
            a = t(Kt.fromTarget$, n),
            o = t(Nt, n);
          if (r.isError || i.isError || a.isError || o.isError) return Wt;
          if (!r.isSuccess || !i.isSuccess || !a.isSuccess || !o.isSuccess)
            return Ut;
          let s = r.data,
            c = i.data,
            l = a.data;
          return s == null || c == null || l == null
            ? Wt
            : {
                type: `success`,
                data: {
                  gitRoot: s.root,
                  branch: c.branch ?? null,
                  defaultBranch: o.data ?? null,
                  commitsAhead: l.commitsAhead,
                  upstreamRef: c.upstream?.branch ?? null,
                  isMainWorktree: Ht(s),
                },
              };
        },
        { excludeFieldsFromKey: [`operationSource`] },
      )));
  }))();
}
function qt(e) {
  let t = (0, N.c)(3),
    { reason: n } = e;
  if (n == null) return null;
  switch (n) {
    case `changes-loading`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `review.commit.disabled.loadingDiff`,
              defaultMessage: `Loading diff…`,
              description: `Tooltip shown on the commit button while changes are loading`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `changes-unavailable`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `review.commit.disabled.unavailable`,
              defaultMessage: `Commit is unavailable right now`,
              description: `Fallback tooltip shown when commit is disabled for an unknown reason`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `no-changes`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `review.commit.disabled.noChanges`,
              defaultMessage: `No changes to commit`,
              description: `Tooltip shown when there are no changes to commit`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
function Jt(e) {
  let t = (0, N.c)(3),
    { reason: n } = e;
  if (n == null) return null;
  switch (n) {
    case `branch-missing`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.pushBranchMissing`,
              defaultMessage: `Branch information unavailable`,
              description: `Tooltip shown when branch info cannot be resolved`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `nothing-to-push`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.pushNothingToPush`,
              defaultMessage: `No new commits to push`,
              description: `Tooltip shown when there are no commits ahead of the remote`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `push-status-loading`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.pushStatusMissing`,
              defaultMessage: `Loading push status…`,
              description: `Tooltip shown when push status is loading`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
function Yt(e) {
  let t = (0, N.c)(12),
    { reason: n } = e;
  if (n == null) return null;
  switch (n) {
    case `branch-missing`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestBranchMissing`,
              defaultMessage: `Branch information unavailable`,
              description: `Tooltip shown when create PR is disabled because the current branch cannot be determined`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `checking-existing-pr`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.viewPullRequestButtonLabel.loading`,
              defaultMessage: `Loading pull request…`,
              description: `Tooltip shown while the pull request URL is loading`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `default-branch-checked-out`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestSwitchBranch`,
              defaultMessage: `Checkout a feature branch before creating a PR`,
              description: `Tooltip shown when create PR is disabled because the default branch is active`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `default-branch-missing`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestDefaultBranchMissing`,
              defaultMessage: `Default branch information unavailable`,
              description: `Tooltip shown when create PR is disabled because the default branch cannot be determined`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `gh-auth-required`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestAuthGh`,
              defaultMessage: "Authenticate GitHub CLI: run `gh auth login`",
              description: `Tooltip shown when create PR is disabled because GitHub CLI is not authenticated`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `gh-cli-missing`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestInstallGh`,
              defaultMessage: `Install GitHub CLI (gh) to create PRs`,
              description: `Tooltip shown when create PR is disabled because GitHub CLI is missing`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
    case `pull-request-source-unavailable`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestSourceUnavailable`,
              defaultMessage: `Pull request creation unavailable`,
              description: `Tooltip shown when create PR is disabled because no pull request provider is available`,
            })),
            (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `pull-request-source-loading`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestSourceLoading`,
              defaultMessage: `Loading pull request provider…`,
              description: `Tooltip shown when create PR is disabled while the pull request provider is loading`,
            })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
    case `no-git-repository`: {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestNoRepo`,
              defaultMessage: `No git repository found`,
              description: `Tooltip shown when create PR is disabled because no git repository is detected`,
            })),
            (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    case `pull-request-exists`: {
      let e;
      return (
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestExistingPullRequest`,
              defaultMessage: `A pull request already exists for this branch`,
              description: `Tooltip shown when create PR is disabled because a PR already exists`,
            })),
            (t[9] = e))
          : (e = t[9]),
        e
      );
    }
    case `push-status-loading`: {
      let e;
      return (
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestPushStatusMissing`,
              defaultMessage: `Loading push status…`,
              description: `Tooltip shown when create PR is disabled because the push status is loading`,
            })),
            (t[10] = e))
          : (e = t[10]),
        e
      );
    }
    case `upstream-missing`: {
      let e;
      return (
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, P.jsx)(S, {
              id: `localConversationPage.createPullRequestSetUpstream`,
              defaultMessage: `Push this branch before creating a PR`,
              description: `Tooltip shown when create PR is disabled because the branch has no upstream`,
            })),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
  }
}
function Xt(e) {
  let t = (0, N.c)(6),
    { blockedStep: n } = e;
  if (n == null) return null;
  switch (n.kind) {
    case `commit`: {
      let e;
      return (
        t[0] === n.reason
          ? (e = t[1])
          : ((e = (0, P.jsx)(qt, { reason: n.reason })),
            (t[0] = n.reason),
            (t[1] = e)),
        e
      );
    }
    case `push`: {
      let e;
      return (
        t[2] === n.reason
          ? (e = t[3])
          : ((e = (0, P.jsx)(Jt, { reason: n.reason })),
            (t[2] = n.reason),
            (t[3] = e)),
        e
      );
    }
    case `create-pr`: {
      let e;
      return (
        t[4] === n.reason
          ? (e = t[5])
          : ((e = (0, P.jsx)(Yt, { reason: n.reason })),
            (t[4] = n.reason),
            (t[5] = e)),
        e
      );
    }
  }
}
var N, P;
function Zt() {
  return (Zt = e(() => {
    ((N = Be()), le(), (P = k()));
  }))();
}
function Qt({
  commitsAhead: e,
  commitBlockedReason: t,
  createPullRequestAfterPushBlockedReason: n,
  createPullRequestBlockedReason: r,
  createsBranch: i,
  pushAfterCommitBlockedReason: a,
  pushBlockedReason: o,
}) {
  return i
    ? {
        canCommitPushAndCreatePullRequest: t == null && en(a) && en(n),
        canCreatePullRequest: !1,
        canPushAndCreatePullRequest: e > 0 && en(o) && en(n),
      }
    : {
        canCommitPushAndCreatePullRequest: t == null && a == null && n == null,
        canCreatePullRequest: r == null,
        canPushAndCreatePullRequest:
          (o == null ||
            (o === `nothing-to-push` && r === `upstream-missing`)) &&
          n == null,
      };
}
function $t({
  canCommitPushAndCreatePullRequest: e,
  canCreatePullRequest: t,
  canPushAndCreatePullRequest: n,
  createsBranch: r,
  includeLocalChanges: i,
}) {
  return i
    ? e
      ? `commit-push-and-create-pr`
      : n
        ? `push-and-create-pr`
        : t
          ? `create-pr`
          : `commit-push-and-create-pr`
    : r
      ? `push-and-create-pr`
      : `create-pr`;
}
function en(e) {
  return (
    e == null ||
    e === `branch-missing` ||
    e === `checking-existing-pr` ||
    e === `default-branch-checked-out` ||
    e === `push-status-loading`
  );
}
function tn() {
  return (tn = e(() => {}))();
}
function nn({
  hasSomeUncommittedChanges: e,
  isChangesLoading: t,
  isChangesUnavailable: n,
}) {
  switch (!0) {
    case t:
      return `changes-loading`;
    case n:
      return `changes-unavailable`;
    case !e:
      return `no-changes`;
    case !0:
      return null;
  }
  return null;
}
function rn({ pushStatus: e, ignoreNothingToPush: t = !1 }) {
  switch (!0) {
    case !e:
      return `push-status-loading`;
    case !e?.branch:
      return `branch-missing`;
    case !t && e?.commitsAhead === 0:
      return `nothing-to-push`;
    case !0:
      return null;
  }
  return null;
}
function an({
  source: e,
  unavailableReason: t,
  pushStatus: n,
  allowMissingUpstream: r = !1,
  hasOpenPr: i,
  isLoadingPRStatus: a,
}) {
  switch (!0) {
    case i:
      return `pull-request-exists`;
    case a:
      return `checking-existing-pr`;
    case e === `loading`:
      return `pull-request-source-loading`;
    case e === `unavailable`:
      return t ?? `pull-request-source-unavailable`;
    case !n:
      return `push-status-loading`;
    case !n?.gitRoot:
      return `no-git-repository`;
    case !n?.defaultBranch:
      return `default-branch-missing`;
    case !n?.branch:
      return `branch-missing`;
    case n?.branch === n?.defaultBranch:
      return `default-branch-checked-out`;
    case !r && !n?.upstreamRef:
      return `upstream-missing`;
    case !0:
      return null;
  }
  return null;
}
function on(e) {
  let t = e.flatMap((e) => (e?.type === `success` ? e.files : []));
  return t.length === 0
    ? null
    : {
        files: t.map((e) => ({
          path: e.path,
          additions: e.additions ?? 0,
          deletions: e.deletions ?? 0,
        })),
        totalAdditions: (0, ln.default)(t, (e) => e.additions ?? 0),
        totalDeletions: (0, ln.default)(t, (e) => e.deletions ?? 0),
      };
}
function sn(e, t) {
  let n = cn(e),
    r = t.flatMap((e) =>
      e?.type === `success`
        ? e.files.filter((e) =>
            [e.path, e.previousPath].some((e) => e != null && cn(e) === n),
          )
        : [],
    );
  return r.length === 0
    ? null
    : {
        linesAdded: (0, ln.default)(r, (e) => e.additions ?? 0),
        linesRemoved: (0, ln.default)(r, (e) => e.deletions ?? 0),
      };
}
function cn(e) {
  let t = e.trim(),
    n =
      (t.startsWith(`"`) && t.endsWith(`"`)) ||
      (t.startsWith(`'`) && t.endsWith(`'`))
        ? t.slice(1, -1)
        : t,
    r = n.startsWith(`./`) ? n.slice(2) : n;
  return r.startsWith(`a/`) || r.startsWith(`b/`) ? r.slice(2) : r;
}
var ln;
function un() {
  return (un = e(() => {
    ln = t(Me(), 1);
  }))();
}
function dn(e) {
  return {
    cwd: e.cwd,
    hostConfig: e.hostConfig,
    operationSource: `local_conversation_git_actions`,
  };
}
function fn({
  canCommitPushAndCreatePullRequest: e,
  canCreatePullRequest: t,
  canPushAndCreatePullRequest: n,
  commitBlockedReason: r,
  createPullRequestAfterPushBlockedReason: i,
  createPullRequestBlockedReason: a,
  nextStep: o,
  pushAfterCommitBlockedReason: s,
  pushBlockedReason: c,
}) {
  if (
    i === `pull-request-source-loading` ||
    i === `pull-request-source-unavailable` ||
    i === `gh-auth-required` ||
    i === `gh-cli-missing`
  )
    return { kind: `create-pr`, reason: i };
  switch (o) {
    case `create-pr`:
      return !t && a != null ? { kind: `create-pr`, reason: a } : null;
    case `push-and-create-pr`:
      return n
        ? null
        : c == null
          ? i == null
            ? null
            : { kind: `create-pr`, reason: i }
          : { kind: `push`, reason: c };
    case `commit-push-and-create-pr`:
      return e
        ? null
        : r == null
          ? s == null
            ? i == null
              ? null
              : { kind: `create-pr`, reason: i }
            : { kind: `push`, reason: s }
          : { kind: `commit`, reason: r };
  }
}
var pn, mn, hn, gn, _n, vn, yn, bn, xn, Sn;
function Cn() {
  return (Cn = e(() => {
    (A(),
      Le(),
      M(),
      Pe(),
      dt(),
      et(),
      de(),
      v(),
      un(),
      (pn = Ie(l, (e) => {
        let t =
          e.source === `staged`
            ? {
                cwd: e.cwd,
                includeUntrackedFiles: !1,
                operationSource: `local_conversation_git_actions`,
                source: e.source,
              }
            : {
                cwd: e.cwd,
                operationSource: `local_conversation_git_actions`,
                source: e.source,
              };
        return f(
          `review-summary`,
          { commonDir: e.commonDir, root: e.root },
          t,
          Ne(e.hostConfig),
          e.hostConfig,
          {
            liveQuery: { method: `review-summary`, params: t },
            staleTime: Ce.INFINITE,
          },
        );
      })),
      (mn = Ie(l, (e) => {
        let t = {
            cwd: e.cwd,
            includeUntrackedFiles: !1,
            operationSource: `local_conversation_git_actions`,
          },
          n = { ...t, includeUntrackedFiles: !0 };
        return f(
          `status-summary`,
          { commonDir: e.commonDir, root: e.root },
          t,
          Ne(e.hostConfig),
          e.hostConfig,
          {
            liveQuery: { method: `status-summary`, params: n },
            staleTime: Ce.INFINITE,
          },
        );
      })),
      (hn = C(l, (e, { get: t }) =>
        t(Re, {
          enabled: !0,
          lookup: { cwd: e.cwd, hostConfig: e.hostConfig },
          operationSource: `local_conversation_git_actions`,
          watchForGitInit: !1,
        }),
      )),
      (gn = C(l, (e, { get: t }) => {
        let n = t(hn, e),
          r = n.data ?? null;
        return r == null
          ? je(n)
          : t(pn, {
              commonDir: r.commonDir,
              cwd: e.cwd,
              hostConfig: e.hostConfig,
              root: r.root,
              source: e.source,
            });
      })),
      (_n = C(l, (e, { get: t }) => {
        let n = t(hn, e),
          r = n.data ?? null;
        return r == null
          ? je(n)
          : t(mn, {
              commonDir: r.commonDir,
              cwd: e.cwd,
              hostConfig: e.hostConfig,
              root: r.root,
            });
      })),
      (vn = C(l, (e, { get: t }) => {
        let n = t(gn, {
            cwd: e.cwd,
            hostConfig: e.hostConfig,
            source: `staged`,
          }),
          r = e.includeUnstaged
            ? t(gn, {
                cwd: e.cwd,
                hostConfig: e.hostConfig,
                source: `unstaged`,
              })
            : null,
          i = on(r == null ? [n.data] : [n.data, r.data]);
        return {
          hasSelectedChanges: (i?.files.length ?? 0) > 0,
          isFetching: n.isFetching || (r?.isFetching ?? !1),
          isLoading: n.isLoading || (r?.isLoading ?? !1),
          isUnavailable: n.data?.type === `error` || r?.data?.type === `error`,
          selectionSummary: i,
        };
      })),
      (yn = C(l, (e, { get: t }) => {
        let n = t(_n, e),
          r = n.data;
        if (r?.type === `error`) {
          let n = t(vn, e);
          return nn({
            hasSomeUncommittedChanges: n.hasSelectedChanges,
            isChangesLoading: n.isLoading,
            isChangesUnavailable: n.isUnavailable,
          });
        }
        let i =
          r?.type === `success` &&
          r.stagedCount +
            (e.includeUnstaged
              ? r.unstagedCount + (r.untrackedCount ?? 0)
              : 0) >
            0;
        return nn({
          hasSomeUncommittedChanges: i,
          isChangesLoading:
            n.isLoading ||
            (!i &&
              e.includeUnstaged &&
              r?.type === `success` &&
              r.untrackedCount == null),
          isChangesUnavailable: !1,
        });
      })),
      (bn = C(l, (e, { get: t }) => {
        let n = t(j, dn(e));
        return rn({ pushStatus: n.type === `success` ? n.data : void 0 });
      })),
      (xn = C(l, (e, { get: t }) => {
        let n = t(j, dn(e));
        return rn({
          pushStatus: n.type === `success` ? n.data : void 0,
          ignoreNothingToPush: !0,
        });
      })),
      (Sn = C(l, (e, { get: t }) => {
        let n = t(j, dn(e)),
          r = n.type === `success` ? n.data : void 0,
          i = t(yn, { ...e, includeUnstaged: e.includeLocalChanges }),
          a = t(bn, e),
          o = t(xn, e),
          { data: s, isLoading: c } = t(at, {
            cwd: e.cwd,
            headBranch: r?.branch ?? ``,
            hostId: e.hostConfig.id,
            operationSource: `local_conversation_git_actions`,
          }),
          { source: l, unavailableReason: u } = t(Qe, {
            cwd: e.cwd,
            hostId: e.hostConfig.id,
            operation: `create`,
            operationSource: `local_conversation_git_actions`,
            threadId: e.conversationId,
          }),
          d = s?.hasOpenPr === !0,
          f = an({
            hasOpenPr: d,
            isLoadingPRStatus: c,
            pushStatus: r,
            source: l,
            unavailableReason: u,
          }),
          p = an({
            allowMissingUpstream: !0,
            hasOpenPr: d,
            isLoadingPRStatus: c,
            pushStatus: r,
            source: l,
            unavailableReason: u,
          }),
          m = Qt({
            commitsAhead: r?.commitsAhead ?? 0,
            commitBlockedReason: i,
            createPullRequestAfterPushBlockedReason: p,
            createPullRequestBlockedReason: f,
            createsBranch: e.createsBranch,
            pushAfterCommitBlockedReason: o,
            pushBlockedReason: a,
          }),
          h = $t({
            ...m,
            createsBranch: e.createsBranch,
            includeLocalChanges: e.includeLocalChanges,
          });
        return {
          blockedStep: fn({
            ...m,
            commitBlockedReason: i,
            createPullRequestAfterPushBlockedReason: p,
            createPullRequestBlockedReason: f,
            nextStep: h,
            pushAfterCommitBlockedReason: o,
            pushBlockedReason: a,
          }),
          nextStep: h,
        };
      })));
  }))();
}
function F(e) {
  return { cwd: e.cwd, hostId: e.hostId };
}
function wn(e, t) {
  (e.set(B, t, ``), e.set(V, t, ``), e.set(kn, t, !0));
}
function Tn(e) {
  let t = new AbortController();
  return (I.set(On(e), t), t.signal);
}
function En(e) {
  I.get(On(e))?.abort();
}
function Dn(e, t) {
  I.get(On(e))?.signal === t && I.delete(On(e));
}
function On(e) {
  return JSON.stringify([e.hostId, e.cwd]);
}
var I, L, R, z, B, V, kn;
function H() {
  return (H = e(() => {
    (A(),
      x(),
      u(),
      (I = new Map()),
      (L = te(_, (e) => null)),
      (R = te(_, (e) => ``)),
      (z = se(`git-action-include-unstaged-changes`, !0)),
      (B = te(_, (e) => ``)),
      (V = te(_, (e) => ``)),
      (kn = te(_, (e) => !0)));
  }))();
}
var U;
function An() {
  return (An = e(() => {
    (A(),
      Ze(),
      (U = Ue(`LocalGitActionsScope`, {
        key: ({ target: e }) => JSON.stringify([e.hostId, e.cwd]),
        parent: tt,
      })));
  }))();
}
function jn(e) {
  if (e.get(Gn)) {
    (e.set(G, `commit`), e.set(W, `worktree-branch-setup`));
    return;
  }
  e.set(W, `commit`);
}
function Mn(e, { defaultToDraft: t = !1 } = {}) {
  let n = t ? `create-draft-pr` : `create-pr`;
  if (e.get(Kn)) {
    (e.set(G, n), e.set(W, `worktree-branch-setup`));
    return;
  }
  e.set(W, n);
}
function Nn(e) {
  (e.set(G, null), e.set(W, `worktree-branch-setup`));
}
function Pn(e) {
  let t = e.get(G);
  (e.set(G, null), e.set(W, t));
}
function Fn(e, t) {
  return {
    cwd: e.cwd,
    headBranch: t,
    hostId: e.hostId,
    operationSource: `local_conversation_git_actions`,
  };
}
var W, G, In, K, Ln, Rn, zn, Bn, q, Vn, Hn, Un, Wn, Gn, Kn, qn;
function Jn() {
  return (Jn = e(() => {
    (A(),
      vt(),
      Pt(),
      M(),
      et(),
      de(),
      ye(),
      Et(),
      Cn(),
      H(),
      An(),
      (W = xe(U, null)),
      (G = xe(U, null)),
      (In = C(l, (e, { get: t }) =>
        t(Dt, {
          enabled: !0,
          operationSource: `local_conversation_git_actions`,
          lookup: { cwd: e.cwd, hostConfig: e.hostConfig },
        }),
      )),
      (K = C(l, (e, { get: t }) => {
        let n = t(In, e),
          r = t(j, {
            cwd: e.cwd,
            hostConfig: e.hostConfig,
            operationSource: `local_conversation_git_actions`,
          });
        return Lt({
          currentBranch:
            n.data ?? (r.type === `success` ? (r.data.branch ?? null) : null),
          storedThreadBranch: t(_t, e),
        }).currentBranchName;
      })),
      (Ln = C(l, (e, { get: t }) => t(at, Fn(e, t(K, e))).data?.url ?? null)),
      (Rn = C(
        l,
        (e, { get: t }) => t(at, Fn(e, t(K, e))).data?.hasOpenPr === !0,
      )),
      (zn = C(
        l,
        (e, { get: t }) =>
          Lt({ currentBranch: t(K, e), storedThreadBranch: t(_t, e) })
            .hasThreadBranchMismatch,
      )),
      (Bn = C(l, (e, { get: t }) => {
        let n = t(In, e);
        return n.isSuccess && n.data == null;
      })),
      (q = w(U, ({ get: e, scope: t }) => ({
        ...t.value.target,
        codexWorktree: t.value.codexWorktree,
        conversationId: t.value.conversationId,
        hostConfig: e(Oe, t.value.target.hostId),
      }))),
      (Vn = w(U, ({ get: e, scope: t }) => e(L, F(t.value.target)))),
      (Hn = w(U, ({ get: e }) => e(yn, { ...e(q), includeUnstaged: !0 }))),
      (Un = C(l, (e, { get: t }) => {
        let n = t(In, e);
        if (!n.isSuccess) return `hidden`;
        let r = n.data?.trim() ?? ``,
          i = r.length === 0;
        if (i) {
          let n = t(j, {
              cwd: e.cwd,
              hostConfig: e.hostConfig,
              operationSource: `local_conversation_git_actions`,
            }),
            r = n.type === `success` ? n.data : null;
          if (
            t(yn, { ...e, includeUnstaged: !0 }) != null &&
            (r?.commitsAhead ?? 0) === 0
          )
            return `hidden`;
        } else {
          let n = t(Nt, {
            enabled: !0,
            operationSource: `local_conversation_git_actions`,
            lookup: { cwd: e.cwd, hostConfig: e.hostConfig },
          }).data;
          if (n == null || r === n) return `hidden`;
        }
        return t(Sn, {
          conversationId: e.conversationId,
          cwd: e.cwd,
          hostConfig: e.hostConfig,
          createsBranch: i,
          includeLocalChanges: t(kn, F(e)),
        }).blockedStep == null
          ? `enabled`
          : `disabled`;
      })),
      (Wn = w(U, ({ get: e }) => e(Un, e(q)))),
      (Gn = w(U, ({ get: e }) => {
        let t = e(q),
          n = e(j, {
            cwd: t.cwd,
            hostConfig: t.hostConfig,
            operationSource: `local_conversation_git_actions`,
          }),
          r = n.type === `success` ? n.data : void 0,
          i = e(In, t),
          a = i.isSuccess ? i.data : r?.branch;
        return t.codexWorktree && r != null && (!a || a === r.defaultBranch);
      })),
      (Kn = w(U, ({ get: e }) => e(Gn) && !e(Bn, e(q)))),
      (qn = w(U, ({ get: e }) => {
        let t = e(q),
          n = e(Hn),
          r = e(bn, t),
          i = e(xn, t);
        return r == null || (n == null && i == null) || (e(Gn) && n == null)
          ? null
          : r;
      })));
  }))();
}
function Yn(
  e,
  {
    branch: t,
    cwd: n,
    hostConfig: r,
    operationSource: i,
    refetchPullRequestStatus: a,
  },
) {
  (Vt(e, { cwd: n, hostConfig: r, operationSource: i }),
    e.queryClient.invalidateQueries({
      predicate: (e) => e.meta?.hostId === r.id,
      queryKey: o(`gh-pr-search`),
    }));
  let s =
    t == null
      ? Promise.resolve()
      : e.queryClient.invalidateQueries({
          queryKey: o(`gh-pr-for-branch`, {
            cwd: n,
            headBranch: t,
            hostId: r.id,
          }),
        });
  if (a != null) {
    s.then(a);
    return;
  }
  t != null &&
    s.then(async () => {
      await e
        .get(at, { cwd: n, headBranch: t, hostId: r.id, operationSource: i })
        .refetch?.({ cancelRefetch: !1 });
    });
}
function Xn() {
  return (Xn = e(() => {
    (M(), et(), h());
  }))();
}
function Zn({
  commitInstructions: e,
  diffError: t = null,
  draftMessage: n,
  oversizedDiffSummary: r = null,
  uncommittedDiff: i,
}) {
  let a = [],
    o = e?.trim() ?? ``;
  o.length > 0 &&
    a.push(
      `Custom commit instructions (follow these for commit message content and formatting):\n${o}`,
    );
  let s = n.trim();
  s.length > 0 && a.push(`Draft message:\n${s}`);
  let c = Qn({ diffError: t, oversizedDiffSummary: r, uncommittedDiff: i });
  return (
    c != null && a.push(c),
    (s.length > 0 || c != null) && a.push($n),
    a.join(`

`)
  );
}
function Qn({ diffError: e, oversizedDiffSummary: t, uncommittedDiff: n }) {
  return t == null
    ? e?.type === `diff-too-large`
      ? [`Changes:`, `Diff too large to include inline.`, ``, er].join(`
`)
      : n == null || n.trim().length === 0
        ? null
        : [`Changes:`, n, er].join(`
`)
    : [
        `Changes:`,
        `Diff too large to include inline.`,
        `Summary: ${t.filesChanged} changed files, +${t.linesAdded}/-${t.linesRemoved} lines.`,
        ``,
        er,
      ].join(`
`);
}
var $n, er;
function tr() {
  return (tr = e(() => {
    (($n = `Testing note: If you mention tests, include unit tests or UI testing frameworks only. Skip lint/tsc since CI runs those.`),
      (er = `Untracked changes are not included.`));
  }))();
}
function nr(e) {
  return e?.type === `success` ? e.unifiedDiff : null;
}
function rr(e) {
  if (e == null || e.trim().length === 0) return null;
  let t = 0,
    n = 0,
    r = 0,
    i = !1;
  for (let a of e.split(/\r?\n/)) {
    if (a.startsWith(`diff --git `)) {
      ((t += 1), (i = !1));
      continue;
    }
    if (a.startsWith(`@@`)) {
      i = !0;
      continue;
    }
    if (i) {
      if (a.startsWith(`+`)) {
        n += 1;
        continue;
      }
      a.startsWith(`-`) && (r += 1);
    }
  }
  return { filesChanged: t, linesAdded: n, linesRemoved: r };
}
function ir({
  pullRequestInstructions: e,
  uncommittedDiff: t,
  filePaths: n,
  baseBranch: r,
  headBranch: i,
}) {
  let a = [];
  (r || i) &&
    a.push(
      [`Branches:`, `- Head: ${i ?? `-`}`, `- Base: ${r ?? `-`}`].join(`
`),
    );
  let o = e?.trim() ?? ``;
  return (
    o.length > 0 &&
      a.push(
        `Pull request instructions (apply these to the title/body content only):\n${cr(o)}`,
      ),
    a.push(ar({ uncommittedDiff: t, filePaths: n })),
    a.join(`

`)
  );
}
function ar({ uncommittedDiff: e, filePaths: t }) {
  let n = e?.trim() ?? ``,
    r = (n.length > 0 ? or(n) : 0) > lr,
    i = [`Changes:`];
  return n.length === 0 || r
    ? (i.push(sr(t)),
      i.join(`
`))
    : (i.push(n),
      i.join(`
`));
}
function or(e) {
  return e.split(/\r?\n/).length;
}
function sr(e) {
  if (e.length === 0) return `- (no files listed)`;
  let t = e.slice(0, ur),
    n = e.length - t.length,
    r = t.map((e) => `- ${e}`);
  return (
    n > 0 && r.push(`\u2026and ${n} more`),
    r.join(`
`)
  );
}
function cr(e) {
  let t = e.match(/```/g);
  return t == null || t.length % 2 == 0 ? e : `${e}\n\`\`\``;
}
var lr, ur;
function dr() {
  return (dr = e(() => {
    ((lr = 1e3), (ur = 100));
  }))();
}
function fr(e) {
  let t = (0, pr.c)(18),
    { command: n, output: r, message: i } = e,
    a;
  t[0] === r ? (a = t[1]) : ((a = r?.trim() ?? ``), (t[0] = r), (t[1] = a));
  let o = a,
    s;
  t[2] === i ? (s = t[3]) : ((s = i?.trim() ?? ``), (t[2] = i), (t[3] = s));
  let c = s,
    l;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = `$`), (t[4] = l))
    : (l = t[4]);
  let u = l,
    d = n != null && n.length > 0,
    f = o.length > 0,
    p = c.length > 0 && c !== o;
  if (!d && !f && !p) return null;
  let m;
  t[5] !== n || t[6] !== d
    ? ((m = d
        ? (0, J.jsxs)(`div`, {
            className: `flex items-start gap-1.5 font-code text-size-code-sm leading-5 text-codex-description`,
            children: [
              (0, J.jsx)(`span`, {
                className: `shrink-0 select-none`,
                "aria-hidden": `true`,
                children: u,
              }),
              (0, J.jsx)(`pre`, {
                className: `m-0 whitespace-pre-wrap`,
                children: n,
              }),
            ],
          })
        : null),
      (t[5] = n),
      (t[6] = d),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] !== f || t[9] !== o
    ? ((h = f
        ? (0, J.jsx)(`div`, {
            className: `max-h-20 overflow-auto`,
            children: (0, J.jsx)(`pre`, {
              className: `m-0 font-code text-size-code-sm whitespace-pre-wrap text-codex-terminal-foreground`,
              children: o,
            }),
          })
        : null),
      (t[8] = f),
      (t[9] = o),
      (t[10] = h))
    : (h = t[10]);
  let g;
  t[11] !== p || t[12] !== c
    ? ((g = p
        ? (0, J.jsx)(`div`, { className: `text-size-chat-sm`, children: c })
        : null),
      (t[11] = p),
      (t[12] = c),
      (t[13] = g))
    : (g = t[13]);
  let _;
  return (
    t[14] !== m || t[15] !== h || t[16] !== g
      ? ((_ = (0, J.jsxs)(`div`, {
          className: `flex flex-col gap-2 rounded-lg border border-default bg-surface px-2.5 py-1.5 pe-8`,
          children: [m, h, g],
        })),
        (t[14] = m),
        (t[15] = h),
        (t[16] = g),
        (t[17] = _))
      : (_ = t[17]),
    _
  );
}
var pr, J;
function mr() {
  return (mr = e(() => {
    ((pr = Be()), (J = k()));
  }))();
}
function hr(e) {
  let t = (0, _r.c)(20),
    {
      title: n,
      message: r,
      execOutput: a,
      onClose: o,
      primaryAction: s,
      secondaryAction: c,
    } = e,
    l = he(),
    u;
  t[0] === a?.output
    ? (u = t[1])
    : ((u = a?.output?.trim() ?? ``), (t[0] = a?.output), (t[1] = u));
  let d = u,
    f;
  t[2] === r ? (f = t[3]) : ((f = r?.trim() ?? ``), (t[2] = r), (t[3] = f));
  let p = f,
    m = a?.command != null && a.command.length > 0 ? `$ ${a.command}` : null,
    h = d.length > 0 ? d : null,
    g = p.length > 0 && p !== d ? p : null,
    _;
  t[4] !== m || t[5] !== h || t[6] !== g
    ? ((_ = [m, h, g].filter(gr)),
      (t[4] = m),
      (t[5] = h),
      (t[6] = g),
      (t[7] = _))
    : (_ = t[7]);
  let v = _.join(`
`),
    y;
  t[8] !== v ||
  t[9] !== a?.command ||
  t[10] !== a?.output ||
  t[11] !== l ||
  t[12] !== r
    ? ((y =
        v.length > 0
          ? (0, Y.jsx)(`div`, {
              className: `mt-2 pt-2`,
              children: (0, Y.jsxs)(`div`, {
                className: `relative`,
                children: [
                  (0, Y.jsx)(fr, {
                    command: a?.command,
                    output: a?.output,
                    message: r,
                  }),
                  (0, Y.jsx)(re, {
                    className: `absolute end-1 top-1`,
                    ariaLabel: l.formatMessage({
                      id: `codex.terminalToast.copyError`,
                      defaultMessage: `Copy error`,
                      description: `Aria label for copying terminal error content from a toast`,
                    }),
                    iconOnly: !0,
                    showTooltip: !1,
                    onCopy: (e) => i(v, e),
                  }),
                ],
              }),
            })
          : void 0),
      (t[8] = v),
      (t[9] = a?.command),
      (t[10] = a?.output),
      (t[11] = l),
      (t[12] = r),
      (t[13] = y))
    : (y = t[13]);
  let b;
  return (
    t[14] !== o || t[15] !== s || t[16] !== c || t[17] !== y || t[18] !== n
      ? ((b = (0, Y.jsx)(ae, {
          description: y,
          level: `danger`,
          onClose: o,
          primaryAction: s,
          secondaryAction: c,
          title: n,
        })),
        (t[14] = o),
        (t[15] = s),
        (t[16] = c),
        (t[17] = y),
        (t[18] = n),
        (t[19] = b))
      : (b = t[19]),
    b
  );
}
function gr(e) {
  return e != null;
}
var _r, Y;
function vr() {
  return (vr = e(() => {
    ((_r = Be()), le(), me(), be(), fe(), mr(), (Y = k()));
  }))();
}
function X({ toaster: e, title: t, message: n, execOutput: r }) {
  e.custom({
    duration: xr,
    content: ({ close: e }) =>
      (0, br.jsx)(hr, { title: t, message: n, execOutput: r, onClose: e }),
  });
}
function yr(e) {
  switch (e) {
    case `committing`:
      return Z.committing;
    case `generating-commit-message`:
    case `generating-pr-message`:
      return Z.generatingMessages;
    case `creating-branch`:
      return Z.creatingBranch;
    case `creating-pr`:
      return Z.creatingPullRequest;
    case `pushing`:
      return Z.pushing;
  }
}
var br, xr, Z;
function Sr() {
  return (Sr = e(() => {
    (le(),
      vr(),
      (br = k()),
      (xr = 7),
      (Z = d({
        commitErrorTitle: {
          id: `review.commit.error`,
          defaultMessage: `Failed to commit changes`,
          description: `Toast shown when a commit fails`,
        },
        commitMessageEmpty: {
          id: `review.commit.generate.emptyResponse`,
          defaultMessage: `Couldn't generate a commit message`,
          description: `Toast shown when commit message generation returns no result`,
        },
        createBranchErrorTitle: {
          id: `review.commit.createBranchError`,
          defaultMessage: `Failed to create branch`,
          description: `Title for the error toast shown when creating a branch from a git action modal fails`,
        },
        checkoutBranchErrorTitle: {
          id: `review.commit.checkoutBranchError`,
          defaultMessage: `Failed to check out branch`,
          description: `Title for the error toast shown when checking out a branch from a git action modal fails`,
        },
        forcePushErrorTitle: {
          id: `localConversationPage.forcePushError`,
          defaultMessage: `Failed to force push`,
          description: `Error message when force push fails`,
        },
        pushErrorTitle: {
          id: `localConversationPage.pushError`,
          defaultMessage: `Failed to push changes`,
          description: `Error message when git push fails`,
        },
        createPullRequestErrorTitle: {
          id: `localConversationPage.createPullRequestError`,
          defaultMessage: `Failed to create pull request`,
          description: `Error message when creating a pull request fails`,
        },
        pullRequestGenerationError: {
          id: `localConversationPage.generatePullRequestMessageError`,
          defaultMessage: `Failed to generate pull request title and body`,
          description: `Error message shown when pull request generation fails in commit modal`,
        },
        committing: {
          id: `review.commit.disabled.committing`,
          defaultMessage: `Committing…`,
          description: `Tooltip shown on the commit button while committing`,
        },
        generatingMessages: {
          id: `localConversation.gitActions.generatingMessages`,
          defaultMessage: `Generating messages…`,
          description: `Label for a git action while generating messages`,
        },
        creatingBranch: {
          id: `localConversation.gitActions.creatingBranch`,
          defaultMessage: `Creating branch…`,
          description: `Label for a git action while creating a branch`,
        },
        creatingPullRequest: {
          id: `localConversationPage.createPullRequestButtonLabel.loading`,
          defaultMessage: `Creating PR…`,
          description: `Label for create pull request action while it is running`,
        },
        pushing: {
          id: `localConversationPage.pushButtonLabel.loading`,
          defaultMessage: `Pushing changes…`,
          description: `Label for git push action while a push is running`,
        },
      })));
  }))();
}
async function Cr(e, t, { headBranch: n, signal: r } = {}) {
  let [i, a, o] = await Promise.all([
      c(`git`).request({
        method: `review-patch`,
        params: {
          cwd: t.cwd,
          hostConfig: t.hostConfig,
          operationSource: Q,
          source: `branch`,
        },
        signal: r,
      }),
      c(`git`).request({
        method: `branch-metadata`,
        params: { cwd: t.cwd, hostConfig: t.hostConfig, operationSource: Q },
        signal: r,
      }),
      c(`git`).request({
        method: `review-summary`,
        params: {
          cwd: t.cwd,
          hostConfig: t.hostConfig,
          operationSource: Q,
          source: `branch`,
        },
        signal: r,
      }),
    ]),
    s = e.get(j, { cwd: t.cwd, hostConfig: t.hostConfig, operationSource: Q }),
    l = s.type === `success` ? s.data : void 0;
  return ir({
    pullRequestInstructions: Je(e.get, Fe.pullRequestInstructions) ?? null,
    uncommittedDiff: i.diff.type === `success` ? i.diff.unifiedDiff : null,
    filePaths: o.type === `success` ? o.files.map((e) => e.path) : [],
    baseBranch: a.baseBranch ?? l?.defaultBranch ?? null,
    headBranch: n ?? a.branch ?? l?.branch ?? null,
  });
}
async function wr(e, t, n, r) {
  let i = e.get(z),
    a = await c(`git`).request({
      method: `commit-message-diff`,
      params: {
        cwd: t.cwd,
        hostConfig: t.hostConfig,
        includeUnstaged: i,
        operationSource: Q,
      },
      signal: r,
    }),
    o = nr(a),
    s = a.type === `error` ? a.error : null,
    l = rr(o),
    u = l?.linesAdded ?? 0,
    d = l?.linesRemoved ?? 0,
    f =
      u + d > Er
        ? { filesChanged: l?.filesChanged ?? 0, linesAdded: u, linesRemoved: d }
        : null;
  return Zn({
    commitInstructions: Je(e.get, Fe.commitInstructions) ?? null,
    diffError: s,
    draftMessage: n,
    oversizedDiffSummary: f,
    uncommittedDiff: f == null ? o : null,
  });
}
function Tr(e, t, n, r) {
  let i = e.get(R, t);
  (i.trim().length === 0 || i === n) && e.set(R, t, r);
}
var Er, Q, Dr, Or, kr;
function Ar() {
  return (Ar = e(() => {
    (A(),
      We(),
      D(),
      M(),
      Xe(),
      x(),
      a(),
      h(),
      _e(),
      tr(),
      dr(),
      H(),
      Sr(),
      (Er = 1e3),
      (Q = `local_conversation_git_actions`),
      (Dr = E(_, (e, { get: t, scope: n }) => {
        let i = F(e),
          a = t(r),
          o = t(O);
        return {
          mutationKey: [
            `vscode`,
            `generate-commit-message`,
            e.cwd,
            e.hostId,
            e.conversationId,
          ],
          mutationFn: async ({ signal: t } = {}) => {
            let r = n.get(L, i);
            if (r?.phase === `generating-commit-message`) return null;
            let s = n.get(R, i),
              c = r == null || r.workflow === `commit`;
            c &&
              n.set(L, i, {
                workflow: `commit`,
                phase: `generating-commit-message`,
              });
            let l;
            try {
              l = await T(`generate-commit-message`, {
                params: {
                  hostId: e.hostId,
                  prompt: await wr(n, e, s, t),
                  cwd: e.cwd,
                },
                signal: t,
              });
            } catch (e) {
              return (
                t?.aborted ||
                  o.danger(
                    a.formatMessage(
                      {
                        id: `review.commit.generate.failed`,
                        defaultMessage: `Failed to generate commit message: {error}`,
                        description: `Toast shown when commit message generation fails`,
                      },
                      { error: e instanceof Error ? e.message : String(e) },
                    ),
                    {
                      errorAnalytics: {
                        toastId: `review.commit.generate.failed`,
                      },
                    },
                  ),
                null
              );
            } finally {
              c &&
                n.get(L, i)?.phase === `generating-commit-message` &&
                n.set(L, i, r);
            }
            let u = l.message?.trim() ?? ``;
            return t?.aborted
              ? null
              : u.length === 0
                ? (o.danger(a.formatMessage(Z.commitMessageEmpty), {
                    errorAnalytics: {
                      toastId: `useGitActionMessageGeneration.mutationFn.commitMessageEmpty`,
                    },
                  }),
                  null)
                : (Tr(n, i, s, u), u);
          },
        };
      })),
      (Or = E(_, (e, { get: t, scope: n }) => {
        let i = F(e),
          a = t(r),
          o = t(O);
        return {
          mutationKey: [
            `vscode`,
            `generate-commit-pull-request-message`,
            e.cwd,
            e.hostId,
            e.conversationId,
          ],
          mutationFn: async ({ headBranch: t, signal: r } = {}) => {
            let s = n.get(R, i),
              c = n.get(B, i).trim(),
              l = n.get(V, i).trim(),
              u = s.trim();
            if (u.length > 0 && c.length > 0 && l.length > 0)
              return { body: l, message: u, title: c };
            let d;
            try {
              let [i, a] = await Promise.all([
                wr(n, e, s, r),
                Cr(n, e, { headBranch: t, signal: r }),
              ]);
              if (a.trim().length === 0) return null;
              d = await T(`generate-commit-pull-request-message`, {
                params: {
                  hostId: e.hostId,
                  prompt: [
                    `Commit message context:`,
                    i,
                    ``,
                    `Pull request context:`,
                    a,
                  ].join(`
`),
                  cwd: e.cwd,
                },
                signal: r,
              });
            } catch (e) {
              return (
                r?.aborted ||
                  o.danger(
                    a.formatMessage(
                      {
                        id: `review.commitPullRequest.generate.failed`,
                        defaultMessage: `Failed to generate commit and pull request messages: {error}`,
                        description: `Toast shown when combined commit and pull request message generation fails`,
                      },
                      { error: e instanceof Error ? e.message : String(e) },
                    ),
                    {
                      errorAnalytics: {
                        toastId: `review.commitPullRequest.generate.failed`,
                      },
                    },
                  ),
                null
              );
            }
            let f = u || d.message?.trim() || ``,
              p = c || d.title?.trim() || ``,
              m = l || d.body?.trim() || ``;
            return r?.aborted
              ? null
              : f.length === 0 || p.length === 0 || m.length === 0
                ? (o.danger(
                    a.formatMessage({
                      id: `review.commitPullRequest.generate.emptyResponse`,
                      defaultMessage: `Couldn't generate commit and pull request messages`,
                      description: `Toast shown when combined commit and pull request message generation returns no result`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `review.commitPullRequest.generate.emptyResponse`,
                      },
                    },
                  ),
                  null)
                : (Tr(n, i, s, f),
                  c.length === 0 &&
                    n.set(B, i, (e) => (e.trim().length === 0 ? p : e)),
                  l.length === 0 &&
                    n.set(V, i, (e) => (e.trim().length === 0 ? m : e)),
                  { body: m, message: f, title: p });
          },
        };
      })),
      (kr = E(_, (e, { get: t, scope: n }) => {
        let i = t(r),
          a = t(O);
        return {
          mutationKey: [
            `vscode`,
            `generate-pull-request-message`,
            e.cwd,
            e.hostId,
            e.conversationId,
          ],
          mutationFn: async ({
            body: t,
            headBranch: r,
            signal: o,
            title: s,
          }) => {
            let c = t.trim(),
              l = s.trim();
            if (c.length > 0 && l.length > 0) return { body: c, title: l };
            let u;
            try {
              let t = (await Cr(n, e, { headBranch: r, signal: o })).trim();
              if (o?.aborted) return null;
              if (t.length === 0)
                return (
                  a.danger(i.formatMessage(Z.pullRequestGenerationError), {
                    errorAnalytics: {
                      toastId: `useGitActionMessageGeneration.mutationFn.pullRequestGenerationError`,
                    },
                  }),
                  null
                );
              u = await T(`generate-pull-request-message`, {
                params: { hostId: e.hostId, prompt: t, cwd: e.cwd },
                signal: o,
              });
            } catch {
              return (
                o?.aborted ||
                  a.danger(i.formatMessage(Z.pullRequestGenerationError), {
                    errorAnalytics: {
                      toastId: `useGitActionMessageGeneration.mutationFn.pullRequestGenerationError`,
                    },
                  }),
                null
              );
            }
            let d = c || u.body?.trim() || ``,
              f = l || u.title?.trim() || ``;
            return o?.aborted
              ? null
              : d.length > 0 && f.length > 0
                ? { body: d, title: f }
                : (a.danger(i.formatMessage(Z.pullRequestGenerationError), {
                    errorAnalytics: {
                      toastId: `useGitActionMessageGeneration.mutationFn.pullRequestGenerationError`,
                    },
                  }),
                  null);
          },
        };
      })));
  }))();
}
function jr(e, t) {
  if (t !== void 0) return t ? ve : null;
  if (we(e, `codex_git_commit`) !== !0) return null;
  let n = e?.commit_attribution;
  if (n === void 0) return ve;
  if (n == null) return null;
  if (typeof n != `string`) return ve;
  let r = n.trim();
  return r.length > 0 ? r : null;
}
async function Mr(e, t) {
  let n = Pr.get(e);
  if (n != null && Date.now() - n.fetchedAt < Nr) return n.value;
  try {
    let n = (await De.safeGet(`/wham/settings/user`, { signal: t }))
      .commit_attribution_enabled;
    return (Pr.set(e, { fetchedAt: Date.now(), value: n }), n);
  } catch {
    return null;
  }
}
var Nr, Pr;
function Fr() {
  return (Fr = e(() => {
    (We(), Ae(), (Nr = 3e5), (Pr = new WeakMap()));
  }))();
}
var Ir;
function Lr() {
  return (Lr = e(() => {
    (ie(),
      A(),
      Ee(),
      x(),
      _e(),
      H(),
      (Ir = E(
        _,
        (e, { scope: t }) => ({
          mutationKey: [`git`, `commit`, e.cwd],
          mutationFn: (n) =>
            c(`git`).request({
              method: `commit`,
              signal: n.signal,
              params: {
                cwd: e.cwd,
                hostConfig: e.hostConfig,
                message: n.message,
                includeUnstaged: t.get(z),
                commitAttribution: n.commitAttribution,
                operationSource: n.operationSource,
              },
            }),
          onSuccess: (r) => {
            r.status === `success` && (n(t, ge, {}), t.set(R, F(e), ``));
          },
        }),
        { excludeFieldsFromKey: [`operationSource`] },
      )));
  }))();
}
function Rr({ baseBranch: e, headBranch: t, remoteUrl: n }) {
  let r = e?.trim() ?? ``,
    i = t.trim();
  if (n == null || r.length === 0 || i.length === 0) return null;
  let a = p(n);
  return a?.host === `github.com`
    ? `https://${a.host}/${a.owner}/${a.repo}/compare/${zr(r)}...${zr(i)}`
    : null;
}
function zr(e) {
  return encodeURIComponent(e).replaceAll(`%2F`, `/`);
}
function Br() {
  return (Br = e(() => {
    We();
  }))();
}
var Vr, Hr;
function Ur() {
  return (Ur = e(() => {
    (ie(),
      A(),
      Ve(),
      D(),
      Xe(),
      Ee(),
      bt(),
      At(),
      dt(),
      rt(),
      Ke(),
      ot(),
      y(),
      nt(),
      pt(),
      x(),
      Br(),
      h(),
      (Vr = class extends Error {
        execOutput;
        constructor(e) {
          (super(e.error), (this.execOutput = e.execOutput));
        }
      }),
      (Hr = E(
        _,
        (e, { scope: t }) => ({
          mutationKey: [`vscode`, `gh-pr-create`, e.cwd, e.hostId],
          mutationFn: async (n) => {
            let r = {
              cwd: e.cwd,
              hostId: e.hostId,
              operation: `create`,
              operationSource: n.operationSource,
              threadId: n.conversationId,
            };
            await $e(
              { wait: () => t.when((e) => e.get(Qe, r).source !== `loading`) },
              n.signal,
            );
            let {
                createPullRequestTarget: i,
                originRepository: a,
                source: o,
              } = t.get(Qe, r),
              s =
                o === `github-cli` || o === `github-connector`
                  ? await t.query
                      .getOrFetch(ut, {
                        hostId: e.hostId,
                        hostname: a?.host ?? `github.com`,
                        provider: o,
                        source: n.operationSource,
                      })
                      .catch(() => null)
                  : null,
              c = s?.status === `success` ? s.account : null,
              l = t.query.snapshot(it, {
                cwd: e.cwd,
                headBranch: n.headBranch,
                hostId: e.hostId,
                operationSource: n.operationSource,
              }).queryKey;
            switch ((n.signal?.throwIfAborted(), o)) {
              case `github-cli`: {
                let t = await Mt(
                  `gh-pr-create`,
                  {
                    cwd: e.cwd,
                    headBranch: n.headBranch,
                    baseBranch: n.baseBranch,
                    hostId: e.hostId,
                    isDraft: n.isDraft,
                    openInBrowser: n.openInBrowser,
                    titleOverride: n.titleOverride,
                    bodyOverride: n.bodyOverride,
                  },
                  { signal: n.signal, source: n.operationSource },
                );
                if (t.status === `error`) throw new Vr(t);
                return {
                  number: t.number,
                  url: t.url,
                  account: c,
                  provider: o,
                  discoveryQueryKey: l,
                };
              }
              case `github-connector`: {
                if (i == null)
                  throw Error(`Pull request creation source unavailable`);
                let { originRepository: r, repository: a, threadId: s } = i,
                  u =
                    `${r.host}/${r.owner}/${r.repo}`.toLowerCase() !==
                    `${a.host}/${a.owner}/${a.repo}`.toLowerCase(),
                  d =
                    u && !n.headBranch.includes(`:`)
                      ? `${r.owner}:${n.headBranch}`
                      : n.headBranch;
                if (n.openInBrowser === !0) {
                  let e = Rr({
                    baseBranch: n.baseBranch,
                    headBranch: d,
                    remoteUrl: `https://${a.host}/${a.owner}/${a.repo}`,
                  });
                  if (e == null)
                    throw Error(`Failed to open pull request in browser`);
                  let t = new URL(e);
                  return (
                    t.searchParams.set(`expand`, `1`),
                    t.searchParams.set(
                      `title`,
                      n.titleOverride ?? n.headBranch,
                    ),
                    t.searchParams.set(`body`, n.bodyOverride ?? ``),
                    {
                      number: null,
                      url: t.href,
                      account: c,
                      provider: o,
                      discoveryQueryKey: l,
                    }
                  );
                }
                return {
                  ...(await mt(t, e.hostId, a, {
                    baseBranch: n.baseBranch,
                    body: n.bodyOverride ?? ``,
                    headBranch: d,
                    headRepository: u ? `${r.owner}/${r.repo}` : null,
                    isDraft: n.isDraft ?? !1,
                    threadId: s,
                    title: n.titleOverride ?? n.headBranch,
                  })),
                  account: c,
                  provider: o,
                  discoveryQueryKey: l,
                };
              }
              case `loading`:
              case `unavailable`:
                throw Error(`Pull request creation source unavailable`);
            }
          },
          onSuccess: async (i, a) => {
            if (
              (t.queryClient.invalidateQueries({
                predicate: (t) => t.meta?.hostId === e.hostId,
                queryKey: o(`gh-pr-search`),
              }),
              a.openInBrowser === !0)
            )
              return;
            n(t, s, {});
            let c = i.url == null ? null : ue(i.url);
            if (c != null && i.account != null) {
              let e = t.query.snapshot(ht, {
                request: { account: i.account, pullRequest: c },
                provider: i.provider,
                source: a.operationSource,
              });
              (await e.cancel(),
                e.setData({
                  status: `success`,
                  baseBranch: a.baseBranch,
                  headBranch: a.headBranch,
                  canMerge: !1,
                  checks: [],
                  checksComplete: !1,
                  ciStatus: `pending`,
                  hasOpenPr: !0,
                  hasPendingChecks: !0,
                  headRevision: void 0,
                  isDraft: a.isDraft ?? !1,
                  mergeBlocker: `unknown`,
                  state: `open`,
                  title: a.titleOverride?.trim() || null,
                  url: i.url,
                }),
                await t.queryClient.cancelQueries({
                  queryKey: i.discoveryQueryKey,
                  exact: !0,
                }),
                t.queryClient.setQueryData(i.discoveryQueryKey, c));
            } else
              t.queryClient.invalidateQueries({
                queryKey: o(`gh-pr-for-branch`, {
                  cwd: e.cwd,
                  headBranch: a.headBranch,
                  hostId: e.hostId,
                }),
              });
            if (a.conversationId != null && a.headBranch.trim().length > 0) {
              try {
                await Se(t, {
                  conversationId: a.conversationId,
                  headBranch: a.headBranch,
                  hostId: e.hostId,
                  root: e.root,
                  url: i.url,
                });
              } catch {
                t.get(O).warning(
                  t.get(r).formatMessage({
                    id: `codex.pullRequest.createdAttachmentFailed`,
                    defaultMessage: `Pull request created, but could not attach it to this task`,
                    description: `Warning when a pull request was created but its task attachment could not be saved`,
                  }),
                );
              }
              ke(t, e.hostId, a.conversationId, a.headBranch, e.root);
            }
          },
          onError: (n) => {
            n instanceof Vr && st(t, e.hostId);
          },
          onSettled: (n, r, i) => {
            (i.signal?.aborted || r != null) &&
              i.openInBrowser !== !0 &&
              t.queryClient.invalidateQueries({
                queryKey: o(`gh-pr-for-branch`, {
                  cwd: e.cwd,
                  headBranch: i.headBranch,
                  hostId: e.hostId,
                }),
              });
          },
          networkMode: `always`,
        }),
        { excludeFieldsFromKey: [`operationSource`] },
      )));
  }))();
}
function Wr(e, t, n, r) {
  if (!t) return;
  let i = g({
    metadata: t,
    method: `branch-ahead-count`,
    params: { operationSource: r, root: t.root },
    hostKey: n,
  });
  e.setQueryData(i, (e) => e && { ...e, commitsAhead: 0 });
}
function Gr() {
  return (Gr = e(() => {
    Le();
  }))();
}
var Kr;
function qr() {
  return (qr = e(() => {
    (ie(),
      A(),
      Ye(),
      Ee(),
      x(),
      h(),
      Gr(),
      (Kr = E(
        _,
        (e, { queryClient: t, scope: r }) => {
          let i = Ne(e.hostConfig);
          return {
            mutationKey: [`vscode`, `git-push`, e.cwd, e.hostId],
            mutationFn: (t) =>
              T(`git-push`, {
                params: {
                  cwd: e.cwd,
                  force: t.force,
                  hostId: e.hostId,
                  refspec: t.refspec,
                  setUpstream: t.setUpstream,
                },
                signal: t.signal,
                source: t.operationSource,
              }),
            onSuccess: (a, o) => {
              a.status === `success` &&
                (n(r, qe, { forced: o.force ?? !1 }),
                o.analyticsAttribution != null &&
                  r.get(ze).submitCodexAnalyticsEvent?.({
                    ...o.analyticsAttribution,
                    action: `push`,
                    eventKind: `action`,
                    metadata: { forced: o.force ?? !1 },
                  }),
                Wr(
                  t,
                  t.getQueryData(
                    Ge(e.cwd, i, e.hostConfig, o.operationSource).queryKey,
                  ),
                  i,
                  o.operationSource,
                ));
            },
            networkMode: `always`,
          };
        },
        { excludeFieldsFromKey: [`operationSource`] },
      )));
  }))();
}
var Jr;
function Yr() {
  return (Yr = e(() => {
    (A(),
      Le(),
      Ye(),
      x(),
      h(),
      (Jr = E(_, (e, { queryClient: t }) => {
        let n = Ne(e.hostConfig);
        return {
          mutationKey: [
            `vscode`,
            `git-create-and-checkout-branch`,
            e.cwd,
            e.hostId,
            e.operationSource,
          ],
          mutationFn: async ({ signal: t, ...n }) => {
            let r = await T(`git-create-branch`, {
              params: { ...n, cwd: e.cwd, hostId: e.hostId },
              signal: t,
              source: e.operationSource,
            });
            if (r.status === `error`)
              return {
                status: `create-error`,
                error: r.error,
                execOutput: r.execOutput,
              };
            let i = await T(`git-checkout-branch`, {
              params: { branch: n.branch, cwd: e.cwd, hostId: e.hostId },
              signal: t,
              source: e.operationSource,
            });
            return i.status === `error`
              ? {
                  status: `checkout-error`,
                  error: i.error,
                  errorType: i.errorType,
                  conflictedPaths: i.conflictedPaths,
                  execOutput: i.execOutput,
                }
              : { status: `success`, branch: i.branch };
          },
          onSettled: (r, i, a) => {
            let o = t.getQueryData(
              Ge(e.cwd, n, e.hostConfig, e.operationSource).queryKey,
            );
            o != null &&
              (r?.status === `success` &&
                t.setQueryData(
                  g({
                    hostKey: n,
                    metadata: o,
                    method: `current-branch`,
                    params: {
                      operationSource: e.operationSource,
                      root: o.root,
                    },
                  }),
                  { branch: r.branch },
                ),
              oe(t, o, {
                changeType: a.mode === `synced` ? `synced-branch` : `head`,
                hostKey: n,
              }),
              r?.status === `success` &&
                a.mode === `synced` &&
                oe(t, o, { changeType: `head`, hostKey: n }));
          },
          networkMode: `always`,
        };
      })));
  }))();
}
async function Xr({
  scope: e,
  conversationId: t,
  target: n,
  operationSource: i,
  branch: a,
  mode: o,
  signal: s,
}) {
  if (s?.aborted) return !1;
  let c = e.get(O),
    l = e.get(r),
    u = l.formatMessage(Z.createBranchErrorTitle);
  try {
    let r = await e
      .get(Jr, { ...n, operationSource: i })
      .mutateAsync({ branch: a, failIfExists: !0, mode: o, signal: s });
    switch (r.status) {
      case `success`:
        return (
          t != null && ke(e, n.hostConfig.id, t, r.branch, n.root),
          !s?.aborted
        );
      case `create-error`:
        return (
          s?.aborted ||
            X({
              toaster: c,
              title: u,
              message: r.error,
              execOutput: r.execOutput,
            }),
          !1
        );
      case `checkout-error`:
        return (
          s?.aborted ||
            X({
              toaster: c,
              title: l.formatMessage(Z.checkoutBranchErrorTitle),
              message: r.error,
              execOutput: r.execOutput,
            }),
          !1
        );
    }
  } catch {
    return (s?.aborted || X({ toaster: c, title: u, message: u }), !1);
  }
}
async function Zr({
  scope: e,
  target: t,
  resolveCommitMessage: n,
  operationSource: i,
  allowNothingToCommit: a = !1,
  signal: o,
}) {
  if (o?.aborted) return !1;
  let s = e.get(O),
    c = e.get(r),
    l = await n();
  if (o?.aborted || l == null) return !1;
  let u = l.trim();
  if (u.length === 0)
    return (
      s.danger(c.formatMessage(Z.commitMessageEmpty), {
        errorAnalytics: {
          toastId: `workflowSteps.runCommitStep.commitMessageEmpty`,
        },
      }),
      !1
    );
  let d = await Mr(e, o);
  if (o?.aborted) return !1;
  let f = jr(e.get(yt, { cwd: t.cwd, hostId: t.hostId }).data, d);
  try {
    let n = await e.get(Ir, { ...t, operationSource: i }).mutateAsync({
      message: u,
      commitAttribution: f,
      operationSource: i,
      signal: o,
    });
    if (o?.aborted) return !1;
    if (n.status === `error`)
      return a && n.errorType === `nothing-to-commit`
        ? !0
        : (X({
            toaster: s,
            title: c.formatMessage(Z.commitErrorTitle),
            message: n.error,
            execOutput: n.execOutput,
          }),
          !1);
  } catch {
    return (
      o?.aborted ||
        X({
          toaster: s,
          title: c.formatMessage(Z.commitErrorTitle),
          message: null,
        }),
      !1
    );
  }
  return !0;
}
async function Qr({
  scope: e,
  target: t,
  pushStatus: n,
  analyticsAttribution: i,
  operationSource: a,
  forcePush: o = !1,
  signal: s,
}) {
  if (s?.aborted) return !1;
  let c = e.get(O),
    l = e.get(r),
    u = l.formatMessage(o ? Z.forcePushErrorTitle : Z.pushErrorTitle);
  if (n == null) return (X({ toaster: c, title: u, message: null }), !1);
  let d = { force: o };
  !n.upstreamRef &&
    n.branch &&
    ((d.refspec = `HEAD:refs/heads/${n.branch}`), (d.setUpstream = !0));
  try {
    let n = await e.get(Kr, { ...t, operationSource: a }).mutateAsync({
      ...d,
      analyticsAttribution: i,
      operationSource: a,
      signal: s,
    });
    if (n.status === `error`)
      return (
        s?.aborted ||
          X({
            toaster: c,
            title: u,
            message:
              n.execOutput == null ? l.formatMessage(Z.pushErrorTitle) : null,
            execOutput: n.execOutput,
          }),
        !1
      );
  } catch {
    return (s?.aborted || X({ toaster: c, title: u, message: null }), !1);
  }
  return !0;
}
async function $r({
  scope: e,
  conversationId: t,
  target: n,
  pushStatus: i,
  createPullRequestAsDraft: a,
  operationSource: o,
  openInBrowser: s = !1,
  title: c,
  body: l,
  signal: u,
}) {
  if (u?.aborted) return null;
  let d = e.get(O),
    f = e.get(r);
  if (i?.branch == null || i.defaultBranch == null)
    return (
      X({
        toaster: d,
        title: f.formatMessage(Z.createPullRequestErrorTitle),
        message: null,
      }),
      null
    );
  try {
    let r = await e.get(Hr, { ...n, operationSource: o }).mutateAsync({
      headBranch: i.branch,
      baseBranch: i.defaultBranch,
      isDraft: a,
      openInBrowser: s,
      titleOverride: c,
      bodyOverride: l,
      conversationId: t,
      operationSource: o,
      signal: u,
    });
    return u?.aborted
      ? null
      : (s &&
          r.url != null &&
          Ot({
            href: r.url,
            initiator: `pull_request_link`,
            openTarget: `external-browser`,
          }),
        { url: r.url });
  } catch (e) {
    return (
      u?.aborted ||
        X({
          toaster: d,
          title: f.formatMessage(Z.createPullRequestErrorTitle),
          message: e instanceof Error ? e.message : null,
          execOutput: e instanceof Vr ? e.execOutput : void 0,
        }),
      null
    );
  }
}
function ei() {
  return (ei = e(() => {
    (Tt(), Ve(), xt(), D(), Xe(), Fr(), Lr(), Ur(), qr(), Yr(), Sr());
  }))();
}
async function ti(e, t, n) {
  let i = F(t);
  if (e.get(L, i) != null) return !1;
  let a = Tn(i);
  e.set(L, i, {
    workflow: `commit`,
    phase:
      n.newBranch == null
        ? n.nextStep === `push`
          ? `pushing`
          : `committing`
        : `creating-branch`,
  });
  try {
    let o = e.get(j, {
        cwd: t.cwd,
        hostConfig: t.hostConfig,
        operationSource: t.operationSource,
      }),
      s = o.type === `success` ? o.data : void 0,
      c = n.newBranch ?? s?.branch,
      l;
    if (
      n.newBranch != null &&
      n.nextStep !== `push` &&
      e.get(R, i).trim().length === 0 &&
      ((l = await e
        .get(Dr, {
          conversationId: t.conversationId,
          cwd: t.cwd,
          hostConfig: t.hostConfig,
          hostId: t.hostId,
          root: t.root,
        })
        .mutateAsync({ signal: a })),
      l == null)
    )
      return !1;
    if (n.newBranch != null) {
      if (
        !(await Xr({
          scope: e,
          conversationId: t.conversationId,
          target: t,
          operationSource: t.operationSource,
          branch: n.newBranch,
          mode: t.codexWorktree ? `synced` : `worktree`,
          signal: a,
        }))
      )
        return !1;
      await Vt(e, {
        cwd: t.cwd,
        hostConfig: t.hostConfig,
        operationSource: t.operationSource,
      });
    }
    if (n.nextStep !== `push`) {
      if (
        n.newBranch == null &&
        t.operationSource === `local_conversation_git_actions` &&
        t.conversationId != null &&
        e.get(zn, t)
      ) {
        let n = e.get(K, t);
        n.length > 0 && ke(e, t.hostId, t.conversationId, n, t.root);
      }
      if (
        (e.set(L, i, { workflow: `commit`, phase: `committing` }),
        !(await Zr({
          scope: e,
          target: t,
          resolveCommitMessage: async () => {
            if (l != null) return l;
            let n = e.get(R, i).trim();
            return n.length > 0
              ? n
              : e
                  .get(Dr, {
                    conversationId: t.conversationId,
                    cwd: t.cwd,
                    hostConfig: t.hostConfig,
                    hostId: t.hostId,
                    root: t.root,
                  })
                  .mutateAsync({ signal: a });
          },
          operationSource: t.operationSource,
          signal: a,
        })))
      )
        return !1;
    }
    if (n.nextStep !== `commit`) {
      e.set(L, i, { workflow: `commit`, phase: `pushing` });
      let n = e.get(j, {
          cwd: t.cwd,
          hostConfig: t.hostConfig,
          operationSource: t.operationSource,
        }),
        r = n.type === `success` ? n.data : void 0;
      if (
        ((c = r?.branch ?? c),
        !(await Qr({
          scope: e,
          target: t,
          pushStatus: r,
          analyticsAttribution: e.get(Ft),
          operationSource: t.operationSource,
          signal: a,
        })) ||
          (Yn(e, {
            branch: c,
            cwd: t.cwd,
            hostConfig: t.hostConfig,
            operationSource: t.operationSource,
          }),
          a.aborted))
      )
        return !1;
    }
    let u = e.get(r),
      d = c?.trim() ?? ``,
      f;
    return (
      (f =
        n.nextStep === `commit`
          ? d.length > 0
            ? u.formatMessage(
                {
                  id: `review.commit.successToast.namedBranch`,
                  defaultMessage: `Committed to {branch}`,
                  description: `Toast shown when a commit succeeds on a named branch`,
                },
                { branch: d },
              )
            : u.formatMessage({
                id: `review.commit.successToast.unknownBranch`,
                defaultMessage: `Committed to your branch`,
                description: `Toast shown when a commit succeeds but the branch name is unavailable`,
              })
          : d.length > 0
            ? u.formatMessage(
                {
                  id: `localConversationPage.commitAndPushToast.namedBranch`,
                  defaultMessage: `Pushed {branch}`,
                  description: `Toast shown when commit and push succeeds on a named branch`,
                },
                { branch: d },
              )
            : u.formatMessage({
                id: `localConversationPage.commitAndPushToast.unknownBranch`,
                defaultMessage: `Pushed your branch`,
                description: `Toast shown when commit and push succeeds but the branch name is unavailable`,
              })),
      e.get(O).success(f),
      !0
    );
  } finally {
    (Dn(i, a), e.set(L, i, null));
  }
}
function ni() {
  return (ni = e(() => {
    (Ve(), D(), M(), Xe(), It(), H(), Jn(), Xn(), Ar(), ei());
  }))();
}
async function ri(e, t, n, r) {
  (await St(e, n.connector), r.signal.throwIfAborted());
  let i =
      r.isDraft && !/^(?:draft:|\[draft\]|\(draft\))/iu.test(r.title)
        ? `Draft: ${r.title}`
        : r.title,
    { data: a } = ii.parse(
      await kt(
        e,
        t,
        n.connector,
        `create_merge_request`,
        {
          project_id: `${r.sourceRepository.owner}/${r.sourceRepository.repo}`,
          target_project_id: n.targetProjectId,
          source_branch: r.sourceBranch,
          target_branch: n.targetBranch,
          title: i,
          description: r.body,
        },
        r.threadId,
      ),
    );
  return { number: a.iid, url: a.web_url };
}
var ii;
function ai() {
  return (ai = e(() => {
    (He(),
      Ct(),
      (ii = pe({ data: pe({ iid: ne().int().positive(), web_url: ee() }) })));
  }))();
}
async function oi(e, t, r) {
  if (r.gitLabForm != null && !lt(e)) return !1;
  let i = F(t);
  if (e.get(L, i) != null) return !1;
  let a = Tn(i),
    o =
      r.gitLabForm == null
        ? void 0
        : e.watch((e) => {
            e.get(wt) || En(i);
          });
  e.set(L, i, {
    workflow: `create-pr`,
    phase:
      r.nextStep === `commit-push-and-create-pr`
        ? `generating-commit-message`
        : `generating-pr-message`,
  });
  try {
    let o = e.get(kn, i);
    e.set(z, o);
    let c = e.get(j, {
        cwd: t.cwd,
        hostConfig: t.hostConfig,
        operationSource: t.operationSource,
      }),
      l = c.type === `success` ? c.data : void 0,
      u = r.newBranch ?? l?.branch,
      d = l,
      f =
        r.nextStep === `commit-push-and-create-pr`
          ? await e
              .get(Or, {
                conversationId: t.conversationId,
                cwd: t.cwd,
                hostConfig: t.hostConfig,
                hostId: t.hostId,
                root: t.root,
              })
              .mutateAsync({ headBranch: r.newBranch, signal: a })
          : null;
    if (r.nextStep === `commit-push-and-create-pr` && f == null) return !1;
    let p =
      f ??
      (await e
        .get(kr, {
          conversationId: t.conversationId,
          cwd: t.cwd,
          hostConfig: t.hostConfig,
          hostId: t.hostId,
          root: t.root,
        })
        .mutateAsync({
          body: e.get(V, i),
          headBranch: r.newBranch,
          signal: a,
          title: e.get(B, i),
        }));
    if (p == null || a.aborted) return !1;
    if (r.newBranch != null) {
      if (
        (e.set(L, i, { workflow: `create-pr`, phase: `creating-branch` }),
        !(await Xr({
          scope: e,
          conversationId: t.conversationId,
          target: t,
          operationSource: t.operationSource,
          branch: r.newBranch,
          mode: t.codexWorktree ? `synced` : `worktree`,
          signal: a,
        })))
      )
        return !1;
      await Vt(e, {
        cwd: t.cwd,
        hostConfig: t.hostConfig,
        operationSource: t.operationSource,
      });
    }
    if (a.aborted) return !1;
    if (r.nextStep === `commit-push-and-create-pr`) {
      if (r.newBranch == null && t.conversationId != null && e.get(zn, t)) {
        let n = e.get(K, t);
        n.length > 0 && ke(e, t.hostId, t.conversationId, n, t.root);
      }
      if (
        (e.set(L, i, { workflow: `create-pr`, phase: `committing` }),
        !(await Zr({
          scope: e,
          target: t,
          resolveCommitMessage: async () => f?.message ?? null,
          operationSource: t.operationSource,
          allowNothingToCommit: !0,
          signal: a,
        })))
      )
        return !1;
    }
    if (a.aborted) return !1;
    if (r.nextStep !== `create-pr`) {
      e.set(L, i, { workflow: `create-pr`, phase: `pushing` });
      let n = e.get(j, {
        cwd: t.cwd,
        hostConfig: t.hostConfig,
        operationSource: t.operationSource,
      });
      if (
        ((d = n.type === `success` ? n.data : void 0),
        (u = d?.branch ?? u),
        !(await Qr({
          scope: e,
          target: t,
          pushStatus: d,
          analyticsAttribution: e.get(Ft),
          operationSource: t.operationSource,
          signal: a,
        })) ||
          (Yn(e, {
            branch: u,
            cwd: t.cwd,
            hostConfig: t.hostConfig,
            operationSource: t.operationSource,
          }),
          a.aborted))
      )
        return !1;
    }
    if (r.gitLabForm != null) {
      if (!d?.branch) return !1;
      if (!r.openInBrowser) {
        if (r.gitLabSubmission == null || t.conversationId == null) return !1;
        e.set(L, i, { workflow: `create-pr`, phase: `creating-pr` });
        try {
          let i = e.query.snapshot(gt, {
              hostId: t.hostId,
              repository: r.gitLabForm.sourceRepository,
              headBranch: d.branch,
            }),
            o = await ri(e, t.hostId, r.gitLabSubmission, {
              sourceBranch: d.branch,
              sourceRepository: r.gitLabForm.sourceRepository,
              title: p.title,
              body: p.body,
              isDraft: r.createPullRequestAsDraft,
              threadId: t.conversationId,
              signal: a,
            });
          (n(e, s, {}), i.invalidate());
          try {
            await Se(e, {
              conversationId: t.conversationId,
              hostId: t.hostId,
              root: t.root,
              headBranch: d.branch,
              url: o.url,
            });
          } catch {
            e.get(O).warning(
              (0, $.jsx)(S, {
                id: `gitlabMergeRequest.createdAttachmentFailed`,
                defaultMessage: `Merge request created, but could not attach it to this task`,
                description: `Warning when a merge request was created but its task attachment could not be saved`,
              }),
            );
          }
          return (
            ke(e, t.hostId, t.conversationId, d.branch, t.root),
            !a.aborted && (si(e, d.branch, o.url, `MR`), !0)
          );
        } catch {
          return (
            a.aborted ||
              e.get(O).warning(
                (0, $.jsx)(S, {
                  id: `localConversationPage.gitLabNativeCreationFailed`,
                  defaultMessage: `Could not confirm the merge request. Check GitLab in your browser before trying again`,
                  description: `Error after a GitLab creation attempt that may have completed even though its response could not be confirmed`,
                }),
              ),
            !1
          );
        }
      }
      let o = new URL(r.gitLabForm.url);
      return (
        o.searchParams.set(`merge_request[source_branch]`, d.branch),
        o.searchParams.set(`merge_request[title]`, p.title),
        o.searchParams.set(`merge_request[description]`, p.body),
        Ot({ href: o.href, initiator: `pull_request_link` }),
        !0
      );
    }
    e.set(L, i, { workflow: `create-pr`, phase: `creating-pr` });
    let m = await $r({
      scope: e,
      conversationId: t.conversationId,
      target: t,
      pushStatus: d,
      createPullRequestAsDraft: r.createPullRequestAsDraft,
      operationSource: t.operationSource,
      openInBrowser: r.openInBrowser,
      title: p.title,
      body: p.body,
      signal: a,
    });
    return m == null || r.openInBrowser ? m != null : (si(e, u, m.url), !0);
  } finally {
    (o?.(), Dn(i, a), e.set(L, i, null));
  }
}
function si(e, t, n, r = `PR`) {
  let i = t?.trim() ?? ``,
    a =
      n == null
        ? r
        : (0, $.jsx)(`a`, {
            href: n,
            className: `cursor-interaction underline decoration-current decoration-[0.5px]`,
            target: `_blank`,
            rel: `noopener noreferrer`,
            onClick: (e) => {
              jt({ event: e, href: n, initiator: `pull_request_link` });
            },
            children: r,
          });
  e.get(O).success(
    i.length > 0
      ? (0, $.jsx)(S, {
          id: `localConversationPage.createPullRequestSuccessToast.namedBranch`,
          defaultMessage: `Created {prLabel} for {branch}`,
          description: `Toast shown when creating a pull request succeeds for a named branch`,
          values: { branch: i, prLabel: a },
        })
      : (0, $.jsx)(S, {
          id: `localConversationPage.createPullRequestSuccessToast.unknownBranch`,
          defaultMessage: `Created {prLabel} for your branch`,
          description: `Toast shown when creating a pull request succeeds but the branch name is unavailable`,
          values: { prLabel: a },
        }),
  );
}
var $;
function ci() {
  return (ci = e(() => {
    (ie(),
      le(),
      Ve(),
      xt(),
      D(),
      M(),
      It(),
      Ee(),
      ct(),
      ai(),
      ft(),
      y(),
      H(),
      Jn(),
      Xn(),
      Ar(),
      ei(),
      ($ = k()));
  }))();
}
var li;
function ui() {
  return (ui = e(() => {
    (A(),
      de(),
      ni(),
      ci(),
      (li = E(l, (e, { scope: t }) => ({
        mutationKey: [`local-git-workflow`, e.cwd, e.hostId],
        mutationFn: (n) => {
          switch (n.kind) {
            case `commit`:
              return ti(t, e, n);
            case `create-pr`:
              return oi(t, e, n);
          }
        },
        networkMode: `always`,
      }))));
  }))();
}
function di(e) {
  let t = (0, pi.c)(15),
    {
      branchAlreadyExists: n,
      disabled: r,
      placeholder: i,
      value: a,
      onChange: o,
    } = e,
    s = he(),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.formatMessage({
        id: `localConversationPage.gitActions.branchNameLabel`,
        defaultMessage: `Branch name`,
        description: `Accessible label for a new Git action branch field`,
      })),
      (t[0] = s),
      (t[1] = c));
  let l;
  t[2] === o
    ? (l = t[3])
    : ((l = (e) => {
        o(e.target.value);
      }),
      (t[2] = o),
      (t[3] = l));
  let u;
  t[4] !== r || t[5] !== i || t[6] !== c || t[7] !== l || t[8] !== a
    ? ((u = (0, mi.jsx)(`input`, {
        autoFocus: !0,
        className: `w-full bg-transparent text-default outline-none placeholder:text-codex-description`,
        "aria-label": c,
        placeholder: i,
        value: a,
        disabled: r,
        onKeyDown: fi,
        onChange: l,
      })),
      (t[4] = r),
      (t[5] = i),
      (t[6] = c),
      (t[7] = l),
      (t[8] = a),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] === n
    ? (d = t[11])
    : ((d = n
        ? (0, mi.jsx)(`p`, {
            className: `text-xs text-danger`,
            children: (0, mi.jsx)(S, {
              id: `localConversationPage.gitActions.branchExistsError`,
              defaultMessage: `Branch already exists`,
              description: `Validation message shown when a new Git action branch already exists`,
            }),
          })
        : null),
      (t[10] = n),
      (t[11] = d));
  let f;
  return (
    t[12] !== u || t[13] !== d
      ? ((f = (0, mi.jsxs)(`div`, {
          className: `flex flex-col gap-1 px-3 pt-2`,
          children: [u, d],
        })),
        (t[12] = u),
        (t[13] = d),
        (t[14] = f))
      : (f = t[14]),
    f
  );
}
function fi(e) {
  e.key === `Enter` && !e.metaKey && !e.ctrlKey && e.stopPropagation();
}
var pi, mi;
function hi() {
  return (hi = e(() => {
    ((pi = Be()), le(), (mi = k()));
  }))();
}
export {
  Xt as $,
  An as A,
  H as B,
  Un as C,
  Mn as D,
  Nn as E,
  V as F,
  bn as G,
  vn as H,
  B as I,
  on as J,
  Cn as K,
  L,
  wn as M,
  F as N,
  jn as O,
  R as P,
  qt as Q,
  kn as R,
  Wn as S,
  Vn as T,
  Sn as U,
  yn as V,
  xn as W,
  $t as X,
  un as Y,
  tn as Z,
  Rn as _,
  Jr as a,
  Bt as at,
  Hn as b,
  Br as c,
  hr as d,
  Jt as et,
  vr as f,
  Ln as g,
  K as h,
  li as i,
  zt as it,
  En as j,
  U as k,
  yr as l,
  Pn as m,
  hi as n,
  j as nt,
  Yr as o,
  W as p,
  sn as q,
  ui as r,
  M as rt,
  Rr as s,
  di as t,
  Zt as tt,
  Sr as u,
  Jn as v,
  q as w,
  qn as x,
  Bn as y,
  z,
};
//# sourceMappingURL=git-action-new-branch-field-8a28eae34c56.js.map
