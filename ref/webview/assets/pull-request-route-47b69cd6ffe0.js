import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $2 as t,
  B5t as n,
  BS as r,
  D$ as i,
  Dyt as a,
  FE as o,
  GJt as s,
  Hb as c,
  Hcn as l,
  IE as u,
  KJt as d,
  LE as f,
  Lg as p,
  ME as m,
  Mst as h,
  Nin as g,
  Nst as _,
  Oin as v,
  P$ as y,
  PE as b,
  Q2 as x,
  QT as S,
  RC as C,
  RE as w,
  Rg as T,
  Rin as E,
  Tot as D,
  UTt as O,
  Ucn as k,
  VS as A,
  Vb as j,
  XT as M,
  Y5t as N,
  _7t as P,
  _Yt as ee,
  _m as F,
  _yt as I,
  cC as L,
  cEt as R,
  cfn as z,
  dyt as B,
  eln as V,
  f7t as H,
  fyt as U,
  g2 as W,
  gYt as G,
  gm as K,
  gyt as q,
  h2 as te,
  hyt as ne,
  i7t as re,
  m7t as ie,
  n7t as J,
  oC as ae,
  pC as oe,
  pyt as se,
  s7t as ce,
  sfn as le,
  vyt as ue,
  wot as de,
  y7t as fe,
  zC as pe,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as me,
  $d as he,
  $ht as ge,
  DK as _e,
  FK as ve,
  FYt as ye,
  GPn as be,
  GYt as xe,
  HYt as Se,
  IK as Ce,
  IYt as we,
  JNn as Te,
  JYt as Ee,
  Ju as De,
  KYt as Oe,
  LJt as ke,
  Mqt as Ae,
  PJt as je,
  PK as Me,
  Q7 as Ne,
  UYt as Pe,
  VJt as Y,
  WYt as Fe,
  X7 as Ie,
  YYt as Le,
  Z7 as Re,
  a2t as ze,
  a9 as Be,
  bHt as Ve,
  cFn as He,
  ef as Ue,
  egt as We,
  fX as Ge,
  iFn as Ke,
  jqt as qe,
  o2t as Je,
  qNn as Ye,
  qYt as Xe,
  qu as Ze,
  rIt as Qe,
  s9 as $e,
  t9 as et,
  uX as tt,
  xHt as nt,
} from "./app-initial-69cd8dbddec5.js";
import { n as rt, t as it } from "./arrow-rotate-ccw-cd80242ce931.js";
import { o as at } from "./pull-request-readonly-comment-171adbb4c41f.js";
import {
  S as ot,
  b as st,
  f as ct,
  g as lt,
  h as ut,
  m as dt,
  p as ft,
  x as pt,
  y as mt,
} from "./pull-request-comment-61ee9eebcae7.js";
import { n as ht, t as gt } from "./filter-alt-dfb4a9963787.js";
import {
  n as _t,
  r as vt,
  t as yt,
} from "./pull-request-detail-query-dadace047359.js";
import { n as bt, t as xt } from "./filter-alt-badged-198a9baafb7c.js";
function St(e) {
  let t = (0, X.c)(4);
  switch (e.availability) {
    case `ready`: {
      let n;
      return (
        t[0] === e
          ? (n = t[1])
          : ((n = (0, Z.jsx)(Ct, { ...e })), (t[0] = e), (t[1] = n)),
        n
      );
    }
    case `checking`:
    case `missing`:
    case `unavailable`: {
      let n;
      return (
        t[2] === e
          ? (n = t[3])
          : ((n = (0, Z.jsx)(wt, { ...e })), (t[2] = e), (t[3] = n)),
        n
      );
    }
  }
}
function Ct(e) {
  let t = (0, X.c)(63),
    {
      account: n,
      effectiveLifecycle: r,
      effectiveRepository: a,
      error: s,
      hasNextPage: c,
      isLoadMoreDisabled: l,
      isLoadingMore: u,
      isLifecycleQuery: d,
      isPartial: f,
      isRefreshing: p,
      pullRequest: m,
      repositories: h,
      sections: _,
      onLoadMore: v,
      onRetry: y,
    } = e,
    b = ie(i),
    x = E(),
    S;
  t[0] === n ? (S = t[1]) : ((S = ne(n)), (t[0] = n), (t[1] = S));
  let C = S,
    w = P(ft, C),
    T = P(lt, C),
    D;
  t[2] === x
    ? (D = t[3])
    : ((D = x.formatMessage({
        id: `codex.pullRequests.inbox.search`,
        defaultMessage: `Search pull requests`,
        description: `Accessible label for the pull request inbox search field`,
      })),
      (t[2] = x),
      (t[3] = D));
  let O = D,
    k;
  t[4] === x
    ? (k = t[5])
    : ((k = x.formatMessage({
        id: `codex.pullRequests.inbox.refreshing`,
        defaultMessage: `Refreshing pull requests`,
        description: `Tooltip and accessible label shown while the pull request inbox refreshes`,
      })),
      (t[4] = x),
      (t[5] = k));
  let A = k,
    j = w === `reviewing` || d,
    M,
    N;
  t[6] !== n || t[7] !== b
    ? ((M = (e) => {
        st(b, n, e);
      }),
      (N = (e) => {
        pt(b, n, e);
      }),
      (t[6] = n),
      (t[7] = b),
      (t[8] = M),
      (t[9] = N))
    : ((M = t[8]), (N = t[9]));
  let ee;
  t[10] !== r ||
  t[11] !== a ||
  t[12] !== h ||
  t[13] !== j ||
  t[14] !== M ||
  t[15] !== N
    ? ((ee = (0, Z.jsx)(Ft, {
        lifecycle: r,
        repositories: h,
        repository: a,
        statusDisabled: j,
        onLifecycleChange: M,
        onRepositoryChange: N,
      })),
      (t[10] = r),
      (t[11] = a),
      (t[12] = h),
      (t[13] = j),
      (t[14] = M),
      (t[15] = N),
      (t[16] = ee))
    : (ee = t[16]);
  let F = ee,
    I;
  t[17] !== n || t[18] !== b
    ? ((I = (e) => {
        ot(b, n, e);
      }),
      (t[17] = n),
      (t[18] = b),
      (t[19] = I))
    : (I = t[19]);
  let L;
  t[20] !== O || t[21] !== I || t[22] !== T
    ? ((L = {
        id: `pull-request-inbox-search`,
        label: O,
        maxLength: 256,
        onSearchQueryChange: I,
        placeholder: O,
        searchQuery: T,
      }),
      (t[20] = O),
      (t[21] = I),
      (t[22] = T),
      (t[23] = L))
    : (L = t[23]);
  let R = L,
    z;
  t[24] === x
    ? (z = t[25])
    : ((z = x.formatMessage({
        id: `codex.pullRequests.inbox.viewFilter`,
        defaultMessage: `Pull request view`,
        description: `Accessible label for the pull request inbox view filter`,
      })),
      (t[24] = x),
      (t[25] = z));
  let B;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = {
        id: `all`,
        label: (0, Z.jsx)(g, {
          id: `codex.pullRequests.inbox.view.all`,
          defaultMessage: `All`,
          description: `Pull requests involving or authored by the active GitHub user`,
        }),
      }),
      (t[26] = B))
    : (B = t[26]);
  let V;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = {
        id: `reviewing`,
        label: (0, Z.jsx)(g, {
          id: `codex.pullRequests.inbox.view.reviewing`,
          defaultMessage: `Reviewing`,
          description: `Pull requests requested for or previously reviewed by the active user`,
        }),
      }),
      (t[27] = V))
    : (V = t[27]);
  let H;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = [
        B,
        V,
        {
          id: `authored`,
          label: (0, Z.jsx)(g, {
            id: `codex.pullRequests.inbox.view.authored`,
            defaultMessage: `Authored`,
            description: `Pull requests authored by the active GitHub user`,
          }),
        },
      ]),
      (t[28] = H))
    : (H = t[28]);
  let U;
  t[29] !== n || t[30] !== b
    ? ((U = (e) => {
        mt(b, n, e);
      }),
      (t[29] = n),
      (t[30] = b),
      (t[31] = U))
    : (U = t[31]);
  let W;
  t[32] !== z || t[33] !== U || t[34] !== w
    ? ((W = (0, Z.jsx)(Ze, {
        ariaLabel: z,
        options: H,
        selectedId: w,
        size: `toolbar`,
        onSelect: U,
      })),
      (t[32] = z),
      (t[33] = U),
      (t[34] = w),
      (t[35] = W))
    : (W = t[35]);
  let G;
  t[36] !== p || t[37] !== A
    ? ((G = p
        ? (0, Z.jsx)(`span`, {
            "aria-label": A,
            className: `flex h-token-button-composer w-6 shrink-0 items-center justify-center`,
            role: `status`,
            children: (0, Z.jsx)(o, { className: `icon-xs text-tertiary` }),
          })
        : null),
      (t[36] = p),
      (t[37] = A),
      (t[38] = G))
    : (G = t[38]);
  let K;
  t[39] !== W || t[40] !== G
    ? ((K = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-center justify-between gap-2`,
        children: [W, G],
      })),
      (t[39] = W),
      (t[40] = G),
      (t[41] = K))
    : (K = t[41]);
  let q = K,
    te;
  t[42] !== n ||
  t[43] !== a ||
  t[44] !== s ||
  t[45] !== c ||
  t[46] !== l ||
  t[47] !== u ||
  t[48] !== f ||
  t[49] !== v ||
  t[50] !== y ||
  t[51] !== m ||
  t[52] !== _
    ? ((te = (0, Z.jsx)(Et, {
        account: n,
        error: s,
        effectiveRepository: a,
        hasNextPage: c,
        isLoadMoreDisabled: l,
        isLoadingMore: u,
        isPartial: f,
        selectedPullRequest: m,
        sections: _,
        onLoadMore: v,
        onRetry: y,
      })),
      (t[42] = n),
      (t[43] = a),
      (t[44] = s),
      (t[45] = c),
      (t[46] = l),
      (t[47] = u),
      (t[48] = f),
      (t[49] = v),
      (t[50] = y),
      (t[51] = m),
      (t[52] = _),
      (t[53] = te))
    : (te = t[53]);
  let re = te,
    J;
  t[54] === n.login
    ? (J = t[55])
    : ((J = (0, Z.jsx)(g, {
        id: `codex.pullRequests.inbox.subtitle`,
        defaultMessage: `Review and track work across GitHub as {login}.`,
        description: `Subtitle for the global pull request inbox`,
        values: { login: n.login },
      })),
      (t[54] = n.login),
      (t[55] = J));
  let ae;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, Z.jsx)(g, {
        id: `codex.pullRequests.inbox.title`,
        defaultMessage: `Pull requests`,
        description: `Title for the pull request inbox`,
      })),
      (t[56] = ae))
    : (ae = t[56]);
  let oe;
  return (
    t[57] !== re || t[58] !== R || t[59] !== F || t[60] !== J || t[61] !== q
      ? ((oe = (0, Z.jsx)(`div`, {
          className: `flex h-full min-h-0 w-full flex-col bg-surface`,
          children: (0, Z.jsx)(Be, {
            contentClassName: `gap-4`,
            headerPlacement: `toolbar`,
            headerVariant: `inset`,
            navigation: q,
            search: R,
            searchToolbar: F,
            subtitle: J,
            title: ae,
            children: re,
          }),
        })),
        (t[57] = re),
        (t[58] = R),
        (t[59] = F),
        (t[60] = J),
        (t[61] = q),
        (t[62] = oe))
      : (oe = t[62]),
    oe
  );
}
function wt(e) {
  let t = (0, X.c)(7),
    { headerPlacement: n } = e,
    r = n === void 0 ? `page` : n,
    i,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Z.jsx)(g, {
        id: `codex.pullRequests.inbox.subtitle.setup`,
        defaultMessage: `Review and track work across GitHub.`,
        description: `Subtitle for the pull request inbox before GitHub is ready`,
      })),
      (a = (0, Z.jsx)(g, {
        id: `codex.pullRequests.inbox.title`,
        defaultMessage: `Pull requests`,
        description: `Title for the pull request inbox`,
      })),
      (t[0] = i),
      (t[1] = a))
    : ((i = t[0]), (a = t[1]));
  let o;
  t[2] === e
    ? (o = t[3])
    : ((o = (0, Z.jsx)(Tt, { ...e })), (t[2] = e), (t[3] = o));
  let s;
  return (
    t[4] !== r || t[5] !== o
      ? ((s = (0, Z.jsx)(`div`, {
          className: `flex h-full min-h-0 w-full flex-col bg-surface`,
          children: (0, Z.jsx)(Be, {
            contentClassName: `gap-4`,
            headerPlacement: r,
            headerVariant: `inset`,
            subtitle: i,
            title: a,
            children: o,
          }),
        })),
        (t[4] = r),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function Tt(e) {
  let t = (0, X.c)(46),
    n = E(),
    i = Qe(),
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = n.formatMessage({
        id: `codex.pullRequests.inbox.retrySetup`,
        defaultMessage: `Retry`,
        description: `Action to check GitHub CLI availability again`,
      })),
      (t[0] = n),
      (t[1] = a));
  let o = a;
  switch (e.availability) {
    case `checking`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(Ie, {
              density: `compact`,
              loadingLabel: (0, Z.jsx)(g, {
                id: `codex.pullRequests.inbox.credentialLoading`,
                defaultMessage: `Checking GitHub access`,
                description: `Accessible status while checking GitHub access`,
              }),
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `unavailable`: {
      let n;
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, Z.jsx)(g, {
            id: `codex.pullRequests.inbox.checkAgain`,
            defaultMessage: `Check again`,
            description: `Action to retry GitHub availability`,
          })),
          (t[3] = n))
        : (n = t[3]);
      let r;
      t[4] === e.onRetry
        ? (r = t[5])
        : ((r = (0, Z.jsx)(m, { onClick: e.onRetry, children: n })),
          (t[4] = e.onRetry),
          (t[5] = r));
      let i;
      t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((i = (0, Z.jsx)(g, {
            id: `codex.pullRequests.inbox.setup`,
            defaultMessage: `GitHub CLI setup required`,
            description: `Title shown when the pull request inbox cannot use GitHub CLI`,
          })),
          (t[6] = i))
        : (i = t[6]);
      let a;
      return (
        t[7] !== e.description || t[8] !== r
          ? ((a = (0, Z.jsx)(qe, {
              className: `min-h-64 flex-1`,
              actions: r,
              description: e.description,
              title: i,
            })),
            (t[7] = e.description),
            (t[8] = r),
            (t[9] = a))
          : (a = t[9]),
        a
      );
    }
    case `missing`: {
      let a;
      t[10] === e.installCommand
        ? (a = t[11])
        : ((a = (0, Z.jsx)(`code`, {
            className: `min-w-0 flex-1 overflow-x-auto font-code text-size-code-sm whitespace-nowrap text-codex-terminal-foreground select-text`,
            children: e.installCommand,
          })),
          (t[10] = e.installCommand),
          (t[11] = a));
      let s;
      t[12] === n
        ? (s = t[13])
        : ((s = n.formatMessage({
            id: `codex.pullRequests.inbox.copyInstallCommand`,
            defaultMessage: `Copy install command`,
            description: `Accessible label for copying the GitHub CLI install command`,
          })),
          (t[12] = n),
          (t[13] = s));
      let c;
      t[14] === e.installCommand
        ? (c = t[15])
        : ((c = (t) => r(e.installCommand, t)),
          (t[14] = e.installCommand),
          (t[15] = c));
      let l;
      t[16] !== s || t[17] !== c
        ? ((l = (0, Z.jsx)(p, { ariaLabel: s, iconOnly: !0, onCopy: c })),
          (t[16] = s),
          (t[17] = c),
          (t[18] = l))
        : (l = t[18]);
      let u;
      t[19] !== a || t[20] !== l
        ? ((u = (0, Z.jsxs)(`div`, {
            className: `flex w-full items-center gap-2 rounded-lg border border-default bg-surface py-1.5 ps-3 pe-1.5 text-start`,
            dir: `ltr`,
            children: [a, l],
          })),
          (t[19] = a),
          (t[20] = l),
          (t[21] = u))
        : (u = t[21]);
      let d;
      t[22] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, Z.jsx)(it, { className: `icon-sm` })), (t[22] = d))
        : (d = t[22]);
      let f;
      t[23] !== e.onRetry || t[24] !== o
        ? ((f = (0, Z.jsx)(m, {
            "aria-label": o,
            color: `secondary`,
            onClick: e.onRetry,
            uniform: !0,
            size: `toolbar`,
            children: d,
          })),
          (t[23] = e.onRetry),
          (t[24] = o),
          (t[25] = f))
        : (f = t[25]);
      let h;
      t[26] !== o || t[27] !== f
        ? ((h = (0, Z.jsx)(M, { tooltipContent: o, children: f })),
          (t[26] = o),
          (t[27] = f),
          (t[28] = h))
        : (h = t[28]);
      let _;
      t[29] !== n || t[30] !== i
        ? ((_ = () => {
            i({
              prefillPrompt: n.formatMessage({
                id: `codex.pullRequests.inbox.installPrompt`,
                defaultMessage:
                  "Install GitHub CLI (`gh`) on this machine, verify it works, and help me authenticate if needed so I can view and manage pull requests in Codex",
                description: `Composer prompt for asking Codex to install GitHub CLI`,
              }),
            });
          }),
          (t[29] = n),
          (t[30] = i),
          (t[31] = _))
        : (_ = t[31]);
      let v;
      t[32] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, Z.jsx)(g, {
            id: `codex.pullRequests.inbox.askCodex`,
            defaultMessage: `Ask Codex`,
            description: `Action to ask Codex to install GitHub CLI`,
          })),
          (t[32] = v))
        : (v = t[32]);
      let y;
      t[33] === _
        ? (y = t[34])
        : ((y = (0, Z.jsx)(m, { onClick: _, size: `medium`, children: v })),
          (t[33] = _),
          (t[34] = y));
      let b;
      t[35] !== y || t[36] !== h
        ? ((b = (0, Z.jsxs)(`div`, {
            className: `flex items-center gap-2`,
            children: [h, y],
          })),
          (t[35] = y),
          (t[36] = h),
          (t[37] = b))
        : (b = t[37]);
      let S;
      t[38] !== b || t[39] !== u
        ? ((S = (0, Z.jsxs)(`div`, {
            className: `flex w-full max-w-80 flex-col items-center gap-3`,
            children: [u, b],
          })),
          (t[38] = b),
          (t[39] = u),
          (t[40] = S))
        : (S = t[40]);
      let C, w;
      t[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, Z.jsx)(`span`, {
            className: `text-base`,
            children: (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.installDescription`,
              defaultMessage: `Install GitHub CLI to view and manage your pull requests`,
              description: `Description explaining why GitHub CLI is required`,
            }),
          })),
          (w = (0, Z.jsx)(x, {})),
          (t[41] = C),
          (t[42] = w))
        : ((C = t[41]), (w = t[42]));
      let T;
      t[43] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, Z.jsx)(g, {
            id: `codex.pullRequests.inbox.installTitle`,
            defaultMessage: `Install GitHub CLI`,
            description: `Title shown when GitHub CLI is not available`,
          })),
          (t[43] = T))
        : (T = t[43]);
      let E;
      return (
        t[44] === S
          ? (E = t[45])
          : ((E = (0, Z.jsx)(qe, {
              className: `min-h-64 flex-1`,
              actions: S,
              description: C,
              illustration: w,
              illustrationSize: `icon`,
              title: T,
            })),
            (t[44] = S),
            (t[45] = E)),
        E
      );
    }
  }
}
function Et(e) {
  let t = (0, X.c)(36),
    {
      account: n,
      error: r,
      effectiveRepository: i,
      hasNextPage: a,
      isLoadMoreDisabled: o,
      isLoadingMore: s,
      isPartial: c,
      selectedPullRequest: l,
      sections: u,
      onLoadMore: d,
      onRetry: f,
    } = e,
    p;
  t[0] === n ? (p = t[1]) : ((p = ne(n)), (t[0] = n), (t[1] = p));
  let h = p,
    _ = P(lt, h),
    v = P(ft, h),
    y;
  t[2] === u ? (y = t[3]) : ((y = u.some(kt)), (t[2] = u), (t[3] = y));
  let b = y,
    x;
  t[4] === u ? (x = t[5]) : ((x = u.some(Ot)), (t[4] = u), (t[5] = x));
  let S = x,
    C;
  t[6] === u ? (C = t[7]) : ((C = u.find(Dt)), (t[6] = u), (t[7] = C));
  let w = C;
  if (r != null && !b && !S) {
    let e;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(g, {
          id: `codex.pullRequests.inbox.retry`,
          defaultMessage: `Try again`,
          description: `Action to retry loading pull requests`,
        })),
        (t[8] = e))
      : (e = t[8]);
    let n;
    t[9] === f
      ? (n = t[10])
      : ((n = (0, Z.jsx)(m, { color: `secondary`, onClick: f, children: e })),
        (t[9] = f),
        (t[10] = n));
    let i;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Z.jsx)(g, {
          id: `codex.pullRequests.inbox.error`,
          defaultMessage: `Unable to load pull requests`,
          description: `Error title when the pull request inbox cannot load`,
        })),
        (t[11] = i))
      : (i = t[11]);
    let a;
    return (
      t[12] !== r || t[13] !== n
        ? ((a = (0, Z.jsx)(qe, {
            className: `min-h-64 flex-1`,
            actions: n,
            description: r,
            title: i,
          })),
          (t[12] = r),
          (t[13] = n),
          (t[14] = a))
        : (a = t[14]),
      a
    );
  }
  let T;
  t[15] !== s || t[16] !== c || t[17] !== f
    ? ((T = c
        ? (0, Z.jsxs)(he, {
            align: `start`,
            className: `gap-2`,
            children: [
              (0, Z.jsx)(`span`, {
                role: `status`,
                children: (0, Z.jsx)(g, {
                  id: `codex.pullRequests.inbox.partial`,
                  defaultMessage: `Some pull requests couldn’t be loaded`,
                  description: `Notice shown when one pull request search stream fails`,
                }),
              }),
              (0, Z.jsx)(m, {
                color: `secondary`,
                disabled: s,
                size: `toolbar`,
                onClick: f,
                children: (0, Z.jsx)(g, {
                  id: `codex.pullRequests.inbox.retryPartial`,
                  defaultMessage: `Retry`,
                  description: `Action to retry a partially loaded pull request inbox`,
                }),
              }),
            ],
          })
        : null),
      (t[15] = s),
      (t[16] = c),
      (t[17] = f),
      (t[18] = T))
    : (T = t[18]);
  let E;
  t[19] !== n ||
  t[20] !== i ||
  t[21] !== w ||
  t[22] !== S ||
  t[23] !== a ||
  t[24] !== b ||
  t[25] !== o ||
  t[26] !== s ||
  t[27] !== d ||
  t[28] !== u ||
  t[29] !== l ||
  t[30] !== _ ||
  t[31] !== v
    ? ((E =
        !b && !S
          ? (0, Z.jsx)(qe, {
              className: `min-h-64 flex-1`,
              spacing: `compact`,
              tone: `faded`,
              title:
                _.trim().length > 0
                  ? (0, Z.jsx)(g, {
                      id: `codex.pullRequests.inbox.emptySearch`,
                      defaultMessage: `No pull requests match this search`,
                      description: `Empty state when no pull requests match the text filter`,
                    })
                  : v === `reviewing`
                    ? (0, Z.jsx)(g, {
                        id: `codex.pullRequests.inbox.emptyReviewing`,
                        defaultMessage: `You’re all caught up`,
                        description: `Empty state when there are no open pull requests to review`,
                      })
                    : (0, Z.jsx)(g, {
                        id: `codex.pullRequests.inbox.empty`,
                        defaultMessage: `No pull requests found`,
                        description: `Empty state when no pull requests match the selected filters`,
                      }),
            })
          : (0, Z.jsxs)(`div`, {
              className: `flex flex-col gap-4`,
              children: [
                u.map((e) =>
                  e.items.length === 0 && !e.isLoading
                    ? null
                    : (0, Z.jsx)(
                        At,
                        {
                          account: n,
                          announceLoading: e === w,
                          effectiveRepository: i,
                          section: e,
                          selectedPullRequest: l,
                        },
                        e.key,
                      ),
                ),
                a
                  ? (0, Z.jsx)(m, {
                      className: `self-center`,
                      color: `secondary`,
                      disabled: o,
                      loading: s,
                      onClick: d,
                      children: (0, Z.jsx)(g, {
                        id: `codex.pullRequests.inbox.loadMore`,
                        defaultMessage: `Load more`,
                        description: `Action to load the next page of pull requests`,
                      }),
                    })
                  : null,
              ],
            })),
      (t[19] = n),
      (t[20] = i),
      (t[21] = w),
      (t[22] = S),
      (t[23] = a),
      (t[24] = b),
      (t[25] = o),
      (t[26] = s),
      (t[27] = d),
      (t[28] = u),
      (t[29] = l),
      (t[30] = _),
      (t[31] = v),
      (t[32] = E))
    : (E = t[32]);
  let D;
  return (
    t[33] !== T || t[34] !== E
      ? ((D = (0, Z.jsxs)(Z.Fragment, { children: [T, E] })),
        (t[33] = T),
        (t[34] = E),
        (t[35] = D))
      : (D = t[35]),
    D
  );
}
function Dt(e) {
  return e.isLoading;
}
function Ot(e) {
  return e.isLoading;
}
function kt(e) {
  return e.items.length > 0;
}
function At(e) {
  let t = (0, X.c)(23),
    {
      account: n,
      announceLoading: r,
      effectiveRepository: i,
      section: a,
      selectedPullRequest: o,
    } = e,
    [s, c] = (0, Lt.useState)(!0),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = () => {
        c(jt);
      }),
      (t[0] = u))
    : (u = t[0]);
  let d;
  t[1] === a.key
    ? (d = t[2])
    : ((d = (0, Z.jsx)(Pt, { section: a.key })), (t[1] = a.key), (t[2] = d));
  let f = s && `rotate-90`,
    p;
  t[3] === f
    ? (p = t[4])
    : ((p = l(`icon-2xs shrink-0 transition-transform`, f)),
      (t[3] = f),
      (t[4] = p));
  let m;
  t[5] === p
    ? (m = t[6])
    : ((m = (0, Z.jsx)(C, { "aria-hidden": !0, className: p })),
      (t[5] = p),
      (t[6] = m));
  let h;
  t[7] !== s || t[8] !== d || t[9] !== m
    ? ((h = (0, Z.jsx)(`h2`, {
        className: `px-3 pb-1 text-xs font-medium text-codex-description`,
        children: (0, Z.jsxs)(`button`, {
          "aria-expanded": s,
          className: `flex cursor-interaction items-center gap-1 rounded-sm text-start focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
          type: `button`,
          onClick: u,
          children: [d, m],
        }),
      })),
      (t[7] = s),
      (t[8] = d),
      (t[9] = m),
      (t[10] = h))
    : (h = t[10]);
  let _;
  t[11] !== n ||
  t[12] !== r ||
  t[13] !== i ||
  t[14] !== s ||
  t[15] !== a.isLoading ||
  t[16] !== a.items ||
  t[17] !== a.key ||
  t[18] !== o
    ? ((_ =
        s &&
        (a.isLoading
          ? (0, Z.jsx)(`div`, {
              "aria-hidden": !r || void 0,
              className: `max-h-28 overflow-hidden`,
              children: (0, Z.jsx)(Ie, {
                density: `compact`,
                loadingLabel: (0, Z.jsx)(g, {
                  id: `codex.pullRequests.inbox.loading`,
                  defaultMessage: `Loading pull requests`,
                  description: `Accessible status while pull requests load`,
                }),
              }),
            })
          : (0, Z.jsx)(`div`, {
              className: `flex flex-col gap-0.5`,
              children: a.items.map((e) =>
                (0, Z.jsx)(
                  Mt,
                  {
                    account: n,
                    pullRequest: e,
                    selectedPullRequest: o,
                    showAuthorAvatar: a.key !== `authored`,
                    showRepository: i == null,
                  },
                  e.nodeId,
                ),
              ),
            }))),
      (t[11] = n),
      (t[12] = r),
      (t[13] = i),
      (t[14] = s),
      (t[15] = a.isLoading),
      (t[16] = a.items),
      (t[17] = a.key),
      (t[18] = o),
      (t[19] = _))
    : (_ = t[19]);
  let v;
  return (
    t[20] !== h || t[21] !== _
      ? ((v = (0, Z.jsxs)(`section`, {
          className: `flex flex-col gap-0.5`,
          children: [h, _],
        })),
        (t[20] = h),
        (t[21] = _),
        (t[22] = v))
      : (v = t[22]),
    v
  );
}
function jt(e) {
  return !e;
}
function Mt(e) {
  let t = (0, X.c)(41),
    {
      account: n,
      pullRequest: r,
      selectedPullRequest: a,
      showAuthorAvatar: o,
      showRepository: s,
    } = e,
    c = ie(i),
    l = re(),
    u;
  t[0] !== r.pullRequest || t[1] !== a
    ? ((u = a != null && q(a) === q(r.pullRequest)),
      (t[0] = r.pullRequest),
      (t[1] = a),
      (t[2] = u))
    : (u = t[2]);
  let d = u,
    p = `${r.pullRequest.owner}/${r.pullRequest.repository}`,
    m;
  t[3] !== r.authorAvatarUrl || t[4] !== r.authorLogin
    ? ((m = r.authorAvatarUrl ?? at(r.authorLogin, 32)),
      (t[3] = r.authorAvatarUrl),
      (t[4] = r.authorLogin),
      (t[5] = m))
    : (m = t[5]);
  let h = m,
    g = d ? `true` : void 0,
    _;
  t[6] === r
    ? (_ = t[7])
    : ((_ = (0, Z.jsx)(`div`, {
        className: `relative flex size-5 items-center justify-center`,
        children: (0, Z.jsx)(Nt, { pullRequest: r }),
      })),
      (t[6] = r),
      (t[7] = _));
  let v;
  t[8] !== n ||
  t[9] !== d ||
  t[10] !== l ||
  t[11] !== r.pullRequest ||
  t[12] !== c
    ? ((v = () => {
        if (d) {
          if (!c.get(be)) {
            He(c, !0);
            return;
          }
          (Se(c, n), l(`/pull-requests`, { state: Oe(n) }));
          return;
        }
        l(B(r.pullRequest), { state: Oe(n) });
      }),
      (t[8] = n),
      (t[9] = d),
      (t[10] = l),
      (t[11] = r.pullRequest),
      (t[12] = c),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] === r.updatedAt
    ? (y = t[15])
    : ((y = r.updatedAt ? (0, Z.jsx)(tt, { dateString: r.updatedAt }) : void 0),
      (t[14] = r.updatedAt),
      (t[15] = y));
  let b;
  t[16] !== h || t[17] !== o
    ? ((b = o
        ? h == null
          ? (0, Z.jsx)(f, {
              className: `shrink-0`,
              "aria-hidden": !1,
              asset: K,
            })
          : (0, Z.jsx)(`img`, {
              alt: ``,
              className: `size-4 shrink-0 rounded-full bg-white`,
              src: h,
            })
        : null),
      (t[16] = h),
      (t[17] = o),
      (t[18] = b))
    : (b = t[18]);
  let x;
  t[19] !== p || t[20] !== s
    ? ((x = s
        ? (0, Z.jsx)(`span`, {
            className: `max-w-[35%] shrink-0 truncate`,
            children: p,
          })
        : null),
      (t[19] = p),
      (t[20] = s),
      (t[21] = x))
    : (x = t[21]);
  let S;
  t[22] === r.headBranch
    ? (S = t[23])
    : ((S = (0, Z.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate`,
        children: r.headBranch,
      })),
      (t[22] = r.headBranch),
      (t[23] = S));
  let C;
  t[24] !== b || t[25] !== x || t[26] !== S
    ? ((C = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [b, x, S],
      })),
      (t[24] = b),
      (t[25] = x),
      (t[26] = S),
      (t[27] = C))
    : (C = t[27]);
  let w;
  t[28] !== r.additions || t[29] !== r.deletions || t[30] !== r.hasDiffStats
    ? ((w = r.hasDiffStats
        ? (0, Z.jsx)(ge, {
            linesAdded: r.additions,
            linesRemoved: r.deletions,
            variant: `monochrome`,
          })
        : null),
      (t[28] = r.additions),
      (t[29] = r.deletions),
      (t[30] = r.hasDiffStats),
      (t[31] = w))
    : (w = t[31]);
  let T;
  return (
    t[32] !== d ||
    t[33] !== r.title ||
    t[34] !== C ||
    t[35] !== w ||
    t[36] !== g ||
    t[37] !== _ ||
    t[38] !== v ||
    t[39] !== y
      ? ((T = (0, Z.jsx)(Ne, {
          ariaCurrent: g,
          ariaLabel: r.title,
          density: `compact`,
          icon: _,
          isSelected: d,
          onSelect: v,
          rightText: y,
          secondLine: C,
          secondLineRightText: w,
          title: r.title,
        })),
        (t[32] = d),
        (t[33] = r.title),
        (t[34] = C),
        (t[35] = w),
        (t[36] = g),
        (t[37] = _),
        (t[38] = v),
        (t[39] = y),
        (t[40] = T))
      : (T = t[40]),
    T
  );
}
function Nt(e) {
  let t = (0, X.c)(9),
    { pullRequest: n } = e;
  if (n.state !== `open`) {
    let e;
    return (
      t[0] === n.state
        ? (e = t[1])
        : ((e = (0, Z.jsx)(Me, {
            className: `size-5 shrink-0`,
            status: n.state,
          })),
          (t[0] = n.state),
          (t[1] = e)),
      e
    );
  }
  let r = n.mergeBlocker === `conflicts`,
    i = n.isDraft ? `draft` : `open`,
    a;
  t[2] !== n.canMerge || t[3] !== n.ciStatus || t[4] !== r || t[5] !== i
    ? ((a = _e({
        canMerge: n.canMerge,
        ciStatus: n.ciStatus,
        hasMergeConflicts: r,
        status: i,
      })),
      (t[2] = n.canMerge),
      (t[3] = n.ciStatus),
      (t[4] = r),
      (t[5] = i),
      (t[6] = a))
    : (a = t[6]);
  let o;
  return (
    t[7] === a
      ? (o = t[8])
      : ((o = (0, Z.jsx)(ve, { className: `size-5 shrink-0`, state: a })),
        (t[7] = a),
        (t[8] = o)),
    o
  );
}
function Pt(e) {
  let t = (0, X.c)(5),
    { section: n } = e;
  switch (n) {
    case `user_review_requested`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.section.userReviewRequested`,
              defaultMessage: `Needs my review`,
              description: `Heading for pull requests assigned directly to the active user for review`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `team_review_requested`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.section.teamReviewRequested`,
              defaultMessage: `Needs my team’s review`,
              description: `Heading for pull requests assigned to one of the active user’s teams for review`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `reviewed`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.section.reviewed`,
              defaultMessage: `Previously reviewed`,
              description: `Heading for previously reviewed pull requests`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `authored`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.section.authored`,
              defaultMessage: `Authored`,
              description: `Heading for pull requests authored by the active user`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `results`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.section.results`,
              defaultMessage: `Results`,
              description: `Heading for pull requests matching an explicit relationship filter`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
  }
}
function Ft(e) {
  let t = (0, X.c)(36),
    {
      lifecycle: n,
      repositories: r,
      repository: i,
      statusDisabled: a,
      onLifecycleChange: o,
      onRepositoryChange: s,
    } = e,
    c = E(),
    l = i != null || n !== `open`,
    u;
  t[0] === c
    ? (u = t[1])
    : ((u = c.formatMessage({
        id: `codex.pullRequests.inbox.filters`,
        defaultMessage: `Filter pull requests`,
        description: `Accessible label for the pull request filter menu`,
      })),
      (t[0] = c),
      (t[1] = u));
  let d;
  t[2] === l
    ? (d = t[3])
    : ((d = l
        ? (0, Z.jsx)(xt, { className: `icon-sm` })
        : (0, Z.jsx)(gt, { className: `icon-sm` })),
      (t[2] = l),
      (t[3] = d));
  let f;
  t[4] !== u || t[5] !== d
    ? ((f = (0, Z.jsx)(m, {
        "aria-label": u,
        color: `secondary`,
        size: `toolbar`,
        uniform: !0,
        children: d,
      })),
      (t[4] = u),
      (t[5] = d),
      (t[6] = f))
    : (f = t[6]);
  let p, _;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Z.jsx)(g, {
        id: `codex.pullRequests.inbox.statusFilter`,
        defaultMessage: `Status`,
        description: `Menu item that opens pull request status filters`,
      })),
      (_ = [`all`, `open`, `merged`, `closed`]),
      (t[7] = p),
      (t[8] = _))
    : ((p = t[7]), (_ = t[8]));
  let v;
  t[9] !== n || t[10] !== o
    ? ((v = _.map((e) =>
        (0, Z.jsx)(
          L.Item,
          {
            rightIconAsset: n === e ? h : void 0,
            onSelect: () => {
              o(e);
            },
            children: (0, Z.jsx)(It, { lifecycle: e }),
          },
          e,
        ),
      )),
      (t[9] = n),
      (t[10] = o),
      (t[11] = v))
    : (v = t[11]);
  let y;
  t[12] !== a || t[13] !== v
    ? ((y = (0, Z.jsx)(L.FlyoutSubmenuItem, {
        disabled: a,
        leftIconAsset: j,
        label: p,
        children: v,
      })),
      (t[12] = a),
      (t[13] = v),
      (t[14] = y))
    : (y = t[14]);
  let b;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Z.jsx)(g, {
        id: `codex.pullRequests.inbox.repositoryFilter`,
        defaultMessage: `Repository`,
        description: `Menu item that opens pull request repository filters`,
      })),
      (t[15] = b))
    : (b = t[15]);
  let x = i == null ? h : void 0,
    S;
  t[16] === s
    ? (S = t[17])
    : ((S = () => {
        s(null);
      }),
      (t[16] = s),
      (t[17] = S));
  let C;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, Z.jsx)(g, {
        id: `codex.pullRequests.inbox.repository.all`,
        defaultMessage: `All repositories`,
        description: `Option to show pull requests from all repositories`,
      })),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] !== S || t[20] !== x
    ? ((w = (0, Z.jsx)(L.Item, {
        rightIconAsset: x,
        onSelect: S,
        children: C,
      })),
      (t[19] = S),
      (t[20] = x),
      (t[21] = w))
    : (w = t[21]);
  let T;
  if (t[22] !== s || t[23] !== r || t[24] !== i) {
    let e;
    (t[26] !== s || t[27] !== i
      ? ((e = (e) => {
          let t =
            i?.owner === e.repository.owner &&
            i.repository === e.repository.repository;
          return (0, Z.jsx)(
            L.Item,
            {
              rightIconAsset: t ? h : void 0,
              tooltipText: e.label,
              tooltipOpenWhen: `trigger-overflows`,
              onSelect: () => {
                s(e.repository);
              },
              children: e.label,
            },
            e.label,
          );
        }),
        (t[26] = s),
        (t[27] = i),
        (t[28] = e))
      : (e = t[28]),
      (T = r.map(e)),
      (t[22] = s),
      (t[23] = r),
      (t[24] = i),
      (t[25] = T));
  } else T = t[25];
  let D;
  t[29] !== w || t[30] !== T
    ? ((D = (0, Z.jsxs)(L.FlyoutSubmenuItem, {
        leftIconAsset: de,
        contentClassName: `max-w-80`,
        label: b,
        children: [w, T],
      })),
      (t[29] = w),
      (t[30] = T),
      (t[31] = D))
    : (D = t[31]);
  let O;
  return (
    t[32] !== D || t[33] !== f || t[34] !== y
      ? ((O = (0, Z.jsxs)(ae, {
          align: `end`,
          contentWidth: `menuNarrow`,
          side: `bottom`,
          triggerButton: f,
          children: [y, D],
        })),
        (t[32] = D),
        (t[33] = f),
        (t[34] = y),
        (t[35] = O))
      : (O = t[35]),
    O
  );
}
function It(e) {
  let t = (0, X.c)(4),
    { lifecycle: n } = e;
  switch (n) {
    case `all`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.lifecycle.all`,
              defaultMessage: `All states`,
              description: `Option to show pull requests in every state`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `open`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.lifecycle.open`,
              defaultMessage: `Open`,
              description: `Option to show open pull requests`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `merged`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.lifecycle.merged`,
              defaultMessage: `Merged`,
              description: `Option to show merged pull requests`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `closed`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(g, {
              id: `codex.pullRequests.inbox.lifecycle.closed`,
              defaultMessage: `Closed`,
              description: `Option to show closed pull requests`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
  }
}
var X, Lt, Z;
function Rt() {
  return (Rt = e(() => {
    ((X = le()),
      _(),
      c(),
      F(),
      D(),
      k(),
      H(),
      (Lt = z()),
      v(),
      N(),
      Ke(),
      b(),
      T(),
      oe(),
      Ge(),
      w(),
      Ue(),
      Ae(),
      $e(),
      De(),
      et(),
      Re(),
      u(),
      S(),
      We(),
      me(),
      rt(),
      pe(),
      bt(),
      ht(),
      t(),
      Ce(),
      y(),
      A(),
      ue(),
      Xe(),
      ct(),
      (Z = V()));
  }))();
}
function zt(e) {
  let t = (0, Wt.c)(29),
    { account: n, pullRequest: r } = e,
    i;
  t[0] === n ? (i = t[1]) : ((i = ne(n)), (t[0] = n), (t[1] = i));
  let a = i,
    o = P(ft, a),
    s = P(dt, a),
    c = P(ut, a),
    l = P(lt, a),
    u = Je(l, 200),
    d;
  t[2] !== u || t[3] !== s || t[4] !== c || t[5] !== o
    ? ((d = I({ lifecycle: s, repository: c, text: u, view: o })),
      (t[2] = u),
      (t[3] = s),
      (t[4] = c),
      (t[5] = o),
      (t[6] = d))
    : (d = t[6]);
  let f = (0, Gt.useDeferredValue)(d);
  if (f.hasExplicitRelationshipQualifier) {
    let e;
    return (
      t[7] !== n ||
      t[8] !== r ||
      t[9] !== f.filters ||
      t[10] !== f.hasExplicitLifecycleQualifier
        ? ((e = (0, Q.jsx)(Bt, {
            account: n,
            pullRequest: r,
            queryFilters: f.filters,
            isLifecycleQuery: f.hasExplicitLifecycleQualifier,
            section: `results`,
          })),
          (t[7] = n),
          (t[8] = r),
          (t[9] = f.filters),
          (t[10] = f.hasExplicitLifecycleQualifier),
          (t[11] = e))
        : (e = t[11]),
      e
    );
  }
  switch (o) {
    case `authored`: {
      let e;
      t[12] === f.filters
        ? (e = t[13])
        : ((e = { ...f.filters, relationship: `authored` }),
          (t[12] = f.filters),
          (t[13] = e));
      let i;
      return (
        t[14] !== n ||
        t[15] !== r ||
        t[16] !== f.hasExplicitLifecycleQualifier ||
        t[17] !== e
          ? ((i = (0, Q.jsx)(Bt, {
              account: n,
              pullRequest: r,
              queryFilters: e,
              isLifecycleQuery: f.hasExplicitLifecycleQualifier,
              section: `authored`,
            })),
            (t[14] = n),
            (t[15] = r),
            (t[16] = f.hasExplicitLifecycleQualifier),
            (t[17] = e),
            (t[18] = i))
          : (i = t[18]),
        i
      );
    }
    case `reviewing`: {
      let e;
      return (
        t[19] !== n ||
        t[20] !== r ||
        t[21] !== f.filters ||
        t[22] !== f.hasExplicitLifecycleQualifier
          ? ((e = (0, Q.jsx)(Vt, {
              account: n,
              pullRequest: r,
              queryFilters: f.filters,
              isLifecycleQuery: f.hasExplicitLifecycleQualifier,
            })),
            (t[19] = n),
            (t[20] = r),
            (t[21] = f.filters),
            (t[22] = f.hasExplicitLifecycleQualifier),
            (t[23] = e))
          : (e = t[23]),
        e
      );
    }
    case `all`: {
      let e;
      return (
        t[24] !== n ||
        t[25] !== r ||
        t[26] !== f.filters ||
        t[27] !== f.hasExplicitLifecycleQualifier
          ? ((e = (0, Q.jsx)(Ht, {
              account: n,
              pullRequest: r,
              queryFilters: f.filters,
              isLifecycleQuery: f.hasExplicitLifecycleQualifier,
            })),
            (t[24] = n),
            (t[25] = r),
            (t[26] = f.filters),
            (t[27] = f.hasExplicitLifecycleQualifier),
            (t[28] = e))
          : (e = t[28]),
        e
      );
    }
  }
}
function Bt(e) {
  let t = (0, Wt.c)(58),
    {
      account: n,
      pullRequest: r,
      queryFilters: i,
      isLifecycleQuery: a,
      section: o,
    } = e,
    s = ee(),
    c;
  t[0] !== n || t[1] !== i
    ? ((c = { account: n, filters: i }), (t[0] = n), (t[1] = i), (t[2] = c))
    : (c = t[2]);
  let l = P(Y, c),
    u,
    d,
    f,
    p,
    m,
    h,
    g,
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w;
  t[3] !== n ||
  t[4] !== a ||
  t[5] !== r ||
  t[6] !== i.lifecycle ||
  t[7] !== i.repository ||
  t[8] !== l.data?.pages ||
  t[9] !== l.error ||
  t[10] !== l.hasNextPage ||
  t[11] !== l.isFetchNextPageError ||
  t[12] !== l.isFetching ||
  t[13] !== l.isFetchingNextPage ||
  t[14] !== l.isRefetching
    ? ((d = se(l.data?.pages)),
      (u = St),
      (_ = n),
      (v = `ready`),
      (y = r),
      (b = l.error?.message ?? null),
      (x = i.repository),
      (S = i.lifecycle),
      (C = a),
      (w = l.hasNextPage),
      (f = l.isFetching),
      (p = l.isFetchingNextPage),
      (m = d.length > 0 && (l.error != null || l.isFetchNextPageError)),
      (h = l.isRefetching),
      (g = Ut(d, i.repository)),
      (t[3] = n),
      (t[4] = a),
      (t[5] = r),
      (t[6] = i.lifecycle),
      (t[7] = i.repository),
      (t[8] = l.data?.pages),
      (t[9] = l.error),
      (t[10] = l.hasNextPage),
      (t[11] = l.isFetchNextPageError),
      (t[12] = l.isFetching),
      (t[13] = l.isFetchingNextPage),
      (t[14] = l.isRefetching),
      (t[15] = u),
      (t[16] = d),
      (t[17] = f),
      (t[18] = p),
      (t[19] = m),
      (t[20] = h),
      (t[21] = g),
      (t[22] = _),
      (t[23] = v),
      (t[24] = y),
      (t[25] = b),
      (t[26] = x),
      (t[27] = S),
      (t[28] = C),
      (t[29] = w))
    : ((u = t[15]),
      (d = t[16]),
      (f = t[17]),
      (p = t[18]),
      (m = t[19]),
      (h = t[20]),
      (g = t[21]),
      (_ = t[22]),
      (v = t[23]),
      (y = t[24]),
      (b = t[25]),
      (x = t[26]),
      (S = t[27]),
      (C = t[28]),
      (w = t[29]));
  let T;
  t[30] !== d || t[31] !== l.isLoading || t[32] !== o
    ? ((T = [{ isLoading: l.isLoading, key: o, items: d }]),
      (t[30] = d),
      (t[31] = l.isLoading),
      (t[32] = o),
      (t[33] = T))
    : (T = t[33]);
  let E;
  t[34] === l
    ? (E = t[35])
    : ((E = () => {
        l.hasNextPage && !l.isFetching && l.fetchNextPage();
      }),
      (t[34] = l),
      (t[35] = E));
  let D;
  t[36] !== n.hostId || t[37] !== s || t[38] !== l
    ? ((D = () => {
        Te(s, n.hostId).then(() => l.refetch());
      }),
      (t[36] = n.hostId),
      (t[37] = s),
      (t[38] = l),
      (t[39] = D))
    : (D = t[39]);
  let O;
  return (
    t[40] !== u ||
    t[41] !== f ||
    t[42] !== p ||
    t[43] !== m ||
    t[44] !== h ||
    t[45] !== g ||
    t[46] !== T ||
    t[47] !== E ||
    t[48] !== D ||
    t[49] !== _ ||
    t[50] !== v ||
    t[51] !== y ||
    t[52] !== b ||
    t[53] !== x ||
    t[54] !== S ||
    t[55] !== C ||
    t[56] !== w
      ? ((O = (0, Q.jsx)(u, {
          account: _,
          availability: v,
          pullRequest: y,
          error: b,
          effectiveRepository: x,
          effectiveLifecycle: S,
          isLifecycleQuery: C,
          hasNextPage: w,
          isLoadMoreDisabled: f,
          isLoadingMore: p,
          isPartial: m,
          isRefreshing: h,
          repositories: g,
          sections: T,
          onLoadMore: E,
          onRetry: D,
        })),
        (t[40] = u),
        (t[41] = f),
        (t[42] = p),
        (t[43] = m),
        (t[44] = h),
        (t[45] = g),
        (t[46] = T),
        (t[47] = E),
        (t[48] = D),
        (t[49] = _),
        (t[50] = v),
        (t[51] = y),
        (t[52] = b),
        (t[53] = x),
        (t[54] = S),
        (t[55] = C),
        (t[56] = w),
        (t[57] = O))
      : (O = t[57]),
    O
  );
}
function Vt(e) {
  let t = (0, Wt.c)(103),
    { account: n, pullRequest: r, queryFilters: i, isLifecycleQuery: a } = e,
    o = ee(),
    s;
  t[0] === i
    ? (s = t[1])
    : ((s = { ...i, relationship: `user_review_requested` }),
      (t[0] = i),
      (t[1] = s));
  let c;
  t[2] !== n || t[3] !== s
    ? ((c = { account: n, filters: s }), (t[2] = n), (t[3] = s), (t[4] = c))
    : (c = t[4]);
  let l = P(Y, c),
    u;
  t[5] === i
    ? (u = t[6])
    : ((u = { ...i, relationship: `review_requested` }),
      (t[5] = i),
      (t[6] = u));
  let d;
  t[7] !== n || t[8] !== u
    ? ((d = { account: n, filters: u }), (t[7] = n), (t[8] = u), (t[9] = d))
    : (d = t[9]);
  let f = P(Y, d),
    p;
  t[10] === i
    ? (p = t[11])
    : ((p = { ...i, relationship: `reviewed` }), (t[10] = i), (t[11] = p));
  let m;
  t[12] !== n || t[13] !== p
    ? ((m = { account: n, filters: p }), (t[12] = n), (t[13] = p), (t[14] = m))
    : (m = t[14]);
  let h = P(Y, m),
    g,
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
    D,
    O,
    k,
    A,
    j,
    M,
    N;
  if (
    t[15] !== n ||
    t[16] !== a ||
    t[17] !== r ||
    t[18] !== i.lifecycle ||
    t[19] !== i.repository ||
    t[20] !== f.data?.pages ||
    t[21] !== f.error ||
    t[22] !== f.hasNextPage ||
    t[23] !== f.isFetchNextPageError ||
    t[24] !== f.isFetching ||
    t[25] !== f.isFetchingNextPage ||
    t[26] !== f.isLoading ||
    t[27] !== f.isRefetching ||
    t[28] !== h.data?.pages ||
    t[29] !== h.error ||
    t[30] !== h.hasNextPage ||
    t[31] !== h.isFetchNextPageError ||
    t[32] !== h.isFetching ||
    t[33] !== h.isFetchingNextPage ||
    t[34] !== h.isLoading ||
    t[35] !== h.isRefetching ||
    t[36] !== l.data?.pages ||
    t[37] !== l.error ||
    t[38] !== l.hasNextPage ||
    t[39] !== l.isFetchNextPageError ||
    t[40] !== l.isFetching ||
    t[41] !== l.isFetchingNextPage ||
    t[42] !== l.isLoading ||
    t[43] !== l.isRefetching
  ) {
    _ = U({
      reviewRequested: {
        error: f.error,
        isFetchNextPageError: f.isFetchNextPageError,
        pages: f.data?.pages,
      },
      reviewed: {
        error: h.error,
        isFetchNextPageError: h.isFetchNextPageError,
        pages: h.data?.pages,
      },
      userReviewRequested: {
        error: l.error,
        isFetchNextPageError: l.isFetchNextPageError,
        pages: l.data?.pages,
      },
    });
    let e = [..._.userReviewRequested, ..._.teamReviewRequested, ..._.reviewed];
    ((b = l.isLoading || (l.error != null && f.isLoading)),
      (y = b || f.isLoading),
      (v = y || h.isLoading),
      (g = St),
      (j = n),
      (M = `ready`),
      (N = r),
      (x = _.error?.message ?? null),
      (S = i.repository),
      (C = i.lifecycle),
      (w = a),
      (T = l.hasNextPage || f.hasNextPage || h.hasNextPage),
      (E =
        (!l.hasNextPage || l.isFetching) &&
        (!f.hasNextPage || f.isFetching) &&
        (!h.hasNextPage || h.isFetching)),
      (D =
        l.isFetchingNextPage || f.isFetchingNextPage || h.isFetchingNextPage),
      (O = _.isPartial),
      (k = l.isRefetching || f.isRefetching || h.isRefetching),
      (A = Ut(e, i.repository)),
      (t[15] = n),
      (t[16] = a),
      (t[17] = r),
      (t[18] = i.lifecycle),
      (t[19] = i.repository),
      (t[20] = f.data?.pages),
      (t[21] = f.error),
      (t[22] = f.hasNextPage),
      (t[23] = f.isFetchNextPageError),
      (t[24] = f.isFetching),
      (t[25] = f.isFetchingNextPage),
      (t[26] = f.isLoading),
      (t[27] = f.isRefetching),
      (t[28] = h.data?.pages),
      (t[29] = h.error),
      (t[30] = h.hasNextPage),
      (t[31] = h.isFetchNextPageError),
      (t[32] = h.isFetching),
      (t[33] = h.isFetchingNextPage),
      (t[34] = h.isLoading),
      (t[35] = h.isRefetching),
      (t[36] = l.data?.pages),
      (t[37] = l.error),
      (t[38] = l.hasNextPage),
      (t[39] = l.isFetchNextPageError),
      (t[40] = l.isFetching),
      (t[41] = l.isFetchingNextPage),
      (t[42] = l.isLoading),
      (t[43] = l.isRefetching),
      (t[44] = g),
      (t[45] = _),
      (t[46] = v),
      (t[47] = y),
      (t[48] = b),
      (t[49] = x),
      (t[50] = S),
      (t[51] = C),
      (t[52] = w),
      (t[53] = T),
      (t[54] = E),
      (t[55] = D),
      (t[56] = O),
      (t[57] = k),
      (t[58] = A),
      (t[59] = j),
      (t[60] = M),
      (t[61] = N));
  } else
    ((g = t[44]),
      (_ = t[45]),
      (v = t[46]),
      (y = t[47]),
      (b = t[48]),
      (x = t[49]),
      (S = t[50]),
      (C = t[51]),
      (w = t[52]),
      (T = t[53]),
      (E = t[54]),
      (D = t[55]),
      (O = t[56]),
      (k = t[57]),
      (A = t[58]),
      (j = t[59]),
      (M = t[60]),
      (N = t[61]));
  let F;
  t[62] !== _.userReviewRequested || t[63] !== b
    ? ((F = {
        isLoading: b,
        key: `user_review_requested`,
        items: _.userReviewRequested,
      }),
      (t[62] = _.userReviewRequested),
      (t[63] = b),
      (t[64] = F))
    : (F = t[64]);
  let I;
  t[65] !== _.teamReviewRequested || t[66] !== y
    ? ((I = {
        isLoading: y,
        key: `team_review_requested`,
        items: _.teamReviewRequested,
      }),
      (t[65] = _.teamReviewRequested),
      (t[66] = y),
      (t[67] = I))
    : (I = t[67]);
  let L;
  t[68] !== _.reviewed || t[69] !== v
    ? ((L = { isLoading: v, key: `reviewed`, items: _.reviewed }),
      (t[68] = _.reviewed),
      (t[69] = v),
      (t[70] = L))
    : (L = t[70]);
  let R;
  t[71] !== F || t[72] !== I || t[73] !== L
    ? ((R = [F, I, L]), (t[71] = F), (t[72] = I), (t[73] = L), (t[74] = R))
    : (R = t[74]);
  let z;
  t[75] !== f || t[76] !== h || t[77] !== l
    ? ((z = () => {
        Promise.allSettled([
          ...(l.hasNextPage && !l.isFetching ? [l.fetchNextPage()] : []),
          ...(f.hasNextPage && !f.isFetching ? [f.fetchNextPage()] : []),
          ...(h.hasNextPage && !h.isFetching ? [h.fetchNextPage()] : []),
        ]);
      }),
      (t[75] = f),
      (t[76] = h),
      (t[77] = l),
      (t[78] = z))
    : (z = t[78]);
  let B;
  t[79] !== n.hostId || t[80] !== o || t[81] !== f || t[82] !== h || t[83] !== l
    ? ((B = () => {
        Te(o, n.hostId).then(() =>
          Promise.allSettled([l.refetch(), f.refetch(), h.refetch()]),
        );
      }),
      (t[79] = n.hostId),
      (t[80] = o),
      (t[81] = f),
      (t[82] = h),
      (t[83] = l),
      (t[84] = B))
    : (B = t[84]);
  let V;
  return (
    t[85] !== g ||
    t[86] !== x ||
    t[87] !== S ||
    t[88] !== C ||
    t[89] !== w ||
    t[90] !== T ||
    t[91] !== E ||
    t[92] !== D ||
    t[93] !== O ||
    t[94] !== k ||
    t[95] !== A ||
    t[96] !== R ||
    t[97] !== z ||
    t[98] !== B ||
    t[99] !== j ||
    t[100] !== M ||
    t[101] !== N
      ? ((V = (0, Q.jsx)(g, {
          account: j,
          availability: M,
          pullRequest: N,
          error: x,
          effectiveRepository: S,
          effectiveLifecycle: C,
          isLifecycleQuery: w,
          hasNextPage: T,
          isLoadMoreDisabled: E,
          isLoadingMore: D,
          isPartial: O,
          isRefreshing: k,
          repositories: A,
          sections: R,
          onLoadMore: z,
          onRetry: B,
        })),
        (t[85] = g),
        (t[86] = x),
        (t[87] = S),
        (t[88] = C),
        (t[89] = w),
        (t[90] = T),
        (t[91] = E),
        (t[92] = D),
        (t[93] = O),
        (t[94] = k),
        (t[95] = A),
        (t[96] = R),
        (t[97] = z),
        (t[98] = B),
        (t[99] = j),
        (t[100] = M),
        (t[101] = N),
        (t[102] = V))
      : (V = t[102]),
    V
  );
}
function Ht(e) {
  let t = (0, Wt.c)(123),
    { account: n, pullRequest: r, queryFilters: i, isLifecycleQuery: a } = e,
    o = ee(),
    s;
  t[0] === i
    ? (s = t[1])
    : ((s = { ...i, relationship: `user_review_requested` }),
      (t[0] = i),
      (t[1] = s));
  let c;
  t[2] !== n || t[3] !== s
    ? ((c = { account: n, filters: s }), (t[2] = n), (t[3] = s), (t[4] = c))
    : (c = t[4]);
  let l = P(Y, c),
    u;
  t[5] === i
    ? (u = t[6])
    : ((u = { ...i, relationship: `review_requested` }),
      (t[5] = i),
      (t[6] = u));
  let d;
  t[7] !== n || t[8] !== u
    ? ((d = { account: n, filters: u }), (t[7] = n), (t[8] = u), (t[9] = d))
    : (d = t[9]);
  let f = P(Y, d),
    p;
  t[10] === i
    ? (p = t[11])
    : ((p = { ...i, relationship: `reviewed` }), (t[10] = i), (t[11] = p));
  let m;
  t[12] !== n || t[13] !== p
    ? ((m = { account: n, filters: p }), (t[12] = n), (t[13] = p), (t[14] = m))
    : (m = t[14]);
  let h = P(Y, m),
    g;
  t[15] === i
    ? (g = t[16])
    : ((g = { ...i, relationship: `authored` }), (t[15] = i), (t[16] = g));
  let _;
  t[17] !== n || t[18] !== g
    ? ((_ = { account: n, filters: g }), (t[17] = n), (t[18] = g), (t[19] = _))
    : (_ = t[19]);
  let v = P(Y, _),
    y,
    b,
    x,
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    F,
    I,
    L,
    R;
  if (
    t[20] !== n ||
    t[21] !== v.data?.pages ||
    t[22] !== v.error ||
    t[23] !== v.hasNextPage ||
    t[24] !== v.isFetchNextPageError ||
    t[25] !== v.isFetching ||
    t[26] !== v.isFetchingNextPage ||
    t[27] !== v.isLoading ||
    t[28] !== v.isRefetching ||
    t[29] !== a ||
    t[30] !== r ||
    t[31] !== i.lifecycle ||
    t[32] !== i.repository ||
    t[33] !== f.data?.pages ||
    t[34] !== f.error ||
    t[35] !== f.hasNextPage ||
    t[36] !== f.isFetchNextPageError ||
    t[37] !== f.isFetching ||
    t[38] !== f.isFetchingNextPage ||
    t[39] !== f.isLoading ||
    t[40] !== f.isRefetching ||
    t[41] !== h.data?.pages ||
    t[42] !== h.error ||
    t[43] !== h.hasNextPage ||
    t[44] !== h.isFetchNextPageError ||
    t[45] !== h.isFetching ||
    t[46] !== h.isFetchingNextPage ||
    t[47] !== h.isLoading ||
    t[48] !== h.isRefetching ||
    t[49] !== l.data?.pages ||
    t[50] !== l.error ||
    t[51] !== l.hasNextPage ||
    t[52] !== l.isFetchNextPageError ||
    t[53] !== l.isFetching ||
    t[54] !== l.isFetchingNextPage ||
    t[55] !== l.isLoading ||
    t[56] !== l.isRefetching
  ) {
    b = U({
      authored: {
        error: v.error,
        isFetchNextPageError: v.isFetchNextPageError,
        pages: v.data?.pages,
      },
      reviewRequested: {
        error: f.error,
        isFetchNextPageError: f.isFetchNextPageError,
        pages: f.data?.pages,
      },
      reviewed: {
        error: h.error,
        isFetchNextPageError: h.isFetchNextPageError,
        pages: h.data?.pages,
      },
      userReviewRequested: {
        error: l.error,
        isFetchNextPageError: l.isFetchNextPageError,
        pages: l.data?.pages,
      },
    });
    let e = [
      ...b.userReviewRequested,
      ...b.teamReviewRequested,
      ...b.reviewed,
      ...b.authored,
    ];
    ((w = l.isLoading || (l.error != null && f.isLoading)),
      (C = w || f.isLoading),
      (S = C || h.isLoading),
      (x = S || v.isLoading),
      (y = St),
      (R = n),
      (T = `ready`),
      (E = r),
      (D = b.error?.message ?? null),
      (O = i.repository),
      (k = i.lifecycle),
      (A = a),
      (j = l.hasNextPage || f.hasNextPage || h.hasNextPage || v.hasNextPage),
      (M =
        (!l.hasNextPage || l.isFetching) &&
        (!f.hasNextPage || f.isFetching) &&
        (!h.hasNextPage || h.isFetching) &&
        (!v.hasNextPage || v.isFetching)),
      (N =
        l.isFetchingNextPage ||
        f.isFetchingNextPage ||
        h.isFetchingNextPage ||
        v.isFetchingNextPage),
      (F = b.isPartial),
      (I =
        l.isRefetching || f.isRefetching || h.isRefetching || v.isRefetching),
      (L = Ut(e, i.repository)),
      (t[20] = n),
      (t[21] = v.data?.pages),
      (t[22] = v.error),
      (t[23] = v.hasNextPage),
      (t[24] = v.isFetchNextPageError),
      (t[25] = v.isFetching),
      (t[26] = v.isFetchingNextPage),
      (t[27] = v.isLoading),
      (t[28] = v.isRefetching),
      (t[29] = a),
      (t[30] = r),
      (t[31] = i.lifecycle),
      (t[32] = i.repository),
      (t[33] = f.data?.pages),
      (t[34] = f.error),
      (t[35] = f.hasNextPage),
      (t[36] = f.isFetchNextPageError),
      (t[37] = f.isFetching),
      (t[38] = f.isFetchingNextPage),
      (t[39] = f.isLoading),
      (t[40] = f.isRefetching),
      (t[41] = h.data?.pages),
      (t[42] = h.error),
      (t[43] = h.hasNextPage),
      (t[44] = h.isFetchNextPageError),
      (t[45] = h.isFetching),
      (t[46] = h.isFetchingNextPage),
      (t[47] = h.isLoading),
      (t[48] = h.isRefetching),
      (t[49] = l.data?.pages),
      (t[50] = l.error),
      (t[51] = l.hasNextPage),
      (t[52] = l.isFetchNextPageError),
      (t[53] = l.isFetching),
      (t[54] = l.isFetchingNextPage),
      (t[55] = l.isLoading),
      (t[56] = l.isRefetching),
      (t[57] = y),
      (t[58] = b),
      (t[59] = x),
      (t[60] = S),
      (t[61] = C),
      (t[62] = w),
      (t[63] = T),
      (t[64] = E),
      (t[65] = D),
      (t[66] = O),
      (t[67] = k),
      (t[68] = A),
      (t[69] = j),
      (t[70] = M),
      (t[71] = N),
      (t[72] = F),
      (t[73] = I),
      (t[74] = L),
      (t[75] = R));
  } else
    ((y = t[57]),
      (b = t[58]),
      (x = t[59]),
      (S = t[60]),
      (C = t[61]),
      (w = t[62]),
      (T = t[63]),
      (E = t[64]),
      (D = t[65]),
      (O = t[66]),
      (k = t[67]),
      (A = t[68]),
      (j = t[69]),
      (M = t[70]),
      (N = t[71]),
      (F = t[72]),
      (I = t[73]),
      (L = t[74]),
      (R = t[75]));
  let z;
  t[76] !== b.userReviewRequested || t[77] !== w
    ? ((z = {
        isLoading: w,
        key: `user_review_requested`,
        items: b.userReviewRequested,
      }),
      (t[76] = b.userReviewRequested),
      (t[77] = w),
      (t[78] = z))
    : (z = t[78]);
  let B;
  t[79] !== b.teamReviewRequested || t[80] !== C
    ? ((B = {
        isLoading: C,
        key: `team_review_requested`,
        items: b.teamReviewRequested,
      }),
      (t[79] = b.teamReviewRequested),
      (t[80] = C),
      (t[81] = B))
    : (B = t[81]);
  let V;
  t[82] !== b.reviewed || t[83] !== S
    ? ((V = { isLoading: S, key: `reviewed`, items: b.reviewed }),
      (t[82] = b.reviewed),
      (t[83] = S),
      (t[84] = V))
    : (V = t[84]);
  let H;
  t[85] !== b.authored || t[86] !== x
    ? ((H = { isLoading: x, key: `authored`, items: b.authored }),
      (t[85] = b.authored),
      (t[86] = x),
      (t[87] = H))
    : (H = t[87]);
  let W;
  t[88] !== z || t[89] !== B || t[90] !== V || t[91] !== H
    ? ((W = [z, B, V, H]),
      (t[88] = z),
      (t[89] = B),
      (t[90] = V),
      (t[91] = H),
      (t[92] = W))
    : (W = t[92]);
  let G;
  t[93] !== v || t[94] !== f || t[95] !== h || t[96] !== l
    ? ((G = () => {
        Promise.allSettled([
          ...(l.hasNextPage && !l.isFetching ? [l.fetchNextPage()] : []),
          ...(f.hasNextPage && !f.isFetching ? [f.fetchNextPage()] : []),
          ...(h.hasNextPage && !h.isFetching ? [h.fetchNextPage()] : []),
          ...(v.hasNextPage && !v.isFetching ? [v.fetchNextPage()] : []),
        ]);
      }),
      (t[93] = v),
      (t[94] = f),
      (t[95] = h),
      (t[96] = l),
      (t[97] = G))
    : (G = t[97]);
  let K;
  t[98] !== n.hostId ||
  t[99] !== v ||
  t[100] !== o ||
  t[101] !== f ||
  t[102] !== h ||
  t[103] !== l
    ? ((K = () => {
        Te(o, n.hostId).then(() =>
          Promise.allSettled([
            l.refetch(),
            f.refetch(),
            h.refetch(),
            v.refetch(),
          ]),
        );
      }),
      (t[98] = n.hostId),
      (t[99] = v),
      (t[100] = o),
      (t[101] = f),
      (t[102] = h),
      (t[103] = l),
      (t[104] = K))
    : (K = t[104]);
  let q;
  return (
    t[105] !== y ||
    t[106] !== T ||
    t[107] !== E ||
    t[108] !== D ||
    t[109] !== O ||
    t[110] !== k ||
    t[111] !== A ||
    t[112] !== j ||
    t[113] !== M ||
    t[114] !== N ||
    t[115] !== F ||
    t[116] !== I ||
    t[117] !== L ||
    t[118] !== W ||
    t[119] !== G ||
    t[120] !== K ||
    t[121] !== R
      ? ((q = (0, Q.jsx)(y, {
          account: R,
          availability: T,
          pullRequest: E,
          error: D,
          effectiveRepository: O,
          effectiveLifecycle: k,
          isLifecycleQuery: A,
          hasNextPage: j,
          isLoadMoreDisabled: M,
          isLoadingMore: N,
          isPartial: F,
          isRefreshing: I,
          repositories: L,
          sections: W,
          onLoadMore: G,
          onRetry: K,
        })),
        (t[105] = y),
        (t[106] = T),
        (t[107] = E),
        (t[108] = D),
        (t[109] = O),
        (t[110] = k),
        (t[111] = A),
        (t[112] = j),
        (t[113] = M),
        (t[114] = N),
        (t[115] = F),
        (t[116] = I),
        (t[117] = L),
        (t[118] = W),
        (t[119] = G),
        (t[120] = K),
        (t[121] = R),
        (t[122] = q))
      : (q = t[122]),
    q
  );
}
function Ut(e, t) {
  let n = new Map();
  for (let t of e) {
    let e = {
      owner: t.pullRequest.owner,
      repository: t.pullRequest.repository,
    };
    n.set(`${e.owner.toLowerCase()}/${e.repository.toLowerCase()}`, e);
  }
  return (
    t != null &&
      n.set(`${t.owner.toLowerCase()}/${t.repository.toLowerCase()}`, t),
    [...n.values()]
      .sort((e, t) =>
        `${e.owner}/${e.repository}`.localeCompare(
          `${t.owner}/${t.repository}`,
        ),
      )
      .map((e) => ({ label: `${e.owner}/${e.repository}`, repository: e }))
  );
}
var Wt, Gt, Q;
function Kt() {
  return (Kt = e(() => {
    ((Wt = le()),
      G(),
      H(),
      (Gt = z()),
      Ye(),
      ze(),
      ue(),
      ke(),
      ct(),
      Rt(),
      (Q = V()));
  }))();
}
function qt(e) {
  let t = (0, Zt.c)(47),
    { appServerHostId: n, githubHostname: r, initialPullRequest: i } = e,
    a = r === void 0 ? `github.com` : r,
    o = ie(s),
    c = P(R, n),
    l = fe(W),
    u = i?.hostname ?? a,
    d;
  t[0] !== n || t[1] !== u
    ? ((d = { hostId: n, hostname: u }), (t[0] = n), (t[1] = u), (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { enabled: !0 }), (t[3] = f))
    : (f = t[3]);
  let p = P(ye, d, f),
    m;
  t[4] !== n || t[5] !== u
    ? ((m = { hostId: n, hostname: u }), (t[4] = n), (t[5] = u), (t[6] = m))
    : (m = t[6]);
  let h = P(je, m),
    _ = h.data?.status === `success` ? h.data.account : null,
    v =
      _ == null &&
      c.kind === `local` &&
      l === `macOS` &&
      p.data?.isInstalled === !1,
    y;
  t[7] === _
    ? (y = t[8])
    : ((y = _ == null ? null : ne(_)), (t[7] = _), (t[8] = y));
  let b = y,
    x;
  t[9] === i
    ? (x = t[10])
    : ((x = i == null ? null : q(i)), (t[9] = i), (t[10] = x));
  let S = x,
    C;
  t[11] !== _ || t[12] !== i || t[13] !== o
    ? ((C = () => {
        _ != null && i != null && Le(o, _, i);
      }),
      (t[11] = _),
      (t[12] = i),
      (t[13] = o),
      (t[14] = C))
    : (C = t[14]);
  let w = (0, Qt.useEffectEvent)(C),
    T;
  t[15] !== w || t[16] !== S
    ? ((T = () => {
        S != null && w();
      }),
      (t[15] = w),
      (t[16] = S),
      (t[17] = T))
    : (T = t[17]);
  let E;
  if (
    (t[18] !== b || t[19] !== S
      ? ((E = [b, S]), (t[18] = b), (t[19] = S), (t[20] = E))
      : (E = t[20]),
    (0, Qt.useEffect)(T, E),
    _ == null)
  ) {
    let e;
    t[21] !== n || t[22] !== h || t[23] !== p || t[24] !== o.queryClient
      ? ((e = () => {
          (Te(o.queryClient, n).then(() => h.refetch()), p.refetch());
        }),
        (t[21] = n),
        (t[22] = h),
        (t[23] = p),
        (t[24] = o.queryClient),
        (t[25] = e))
      : (e = t[25]);
    let r = e,
      a = h.isPending || h.isFetching || p.isLoading || p.isFetching,
      s =
        h.data?.status === `error` ? h.data.error : (h.error?.message ?? null),
      l;
    if (v) {
      let e;
      (t[26] === r
        ? (e = t[27])
        : ((e = (0, $.jsx)(St, {
            availability: `missing`,
            headerPlacement: `toolbar`,
            installCommand: `brew install gh`,
            onRetry: r,
          })),
          (t[26] = r),
          (t[27] = e)),
        (l = e));
    } else if (a) {
      let e;
      (t[28] === r
        ? (e = t[29])
        : ((e = (0, $.jsx)(St, {
            availability: `checking`,
            headerPlacement: `toolbar`,
            onRetry: r,
          })),
          (t[28] = r),
          (t[29] = e)),
        (l = e));
    } else {
      let e;
      t[30] !== s || t[31] !== c
        ? ((e =
            s ??
            (0, $.jsx)(g, {
              id: `codex.pullRequests.inbox.setupDescription`,
              defaultMessage: `Install and sign in with GitHub CLI on {executionHost}, then check again.`,
              description: `Setup guidance when GitHub CLI is unavailable`,
              values: { executionHost: c.display_name },
            })),
          (t[30] = s),
          (t[31] = c),
          (t[32] = e))
        : (e = t[32]);
      let n;
      (t[33] !== r || t[34] !== e
        ? ((n = (0, $.jsx)(St, {
            availability: `unavailable`,
            description: e,
            headerPlacement: `toolbar`,
            onRetry: r,
          })),
          (t[33] = r),
          (t[34] = e),
          (t[35] = n))
        : (n = t[35]),
        (l = n));
    }
    let u;
    t[36] !== s || t[37] !== i || t[38] !== a || t[39] !== r
      ? ((u =
          (a || i != null) &&
          (0, $.jsx)(Yt, {
            children:
              i == null
                ? (0, $.jsx)(Xt, {})
                : (0, $.jsx)(yt, { error: s, isLoading: a, onRetry: r }),
          })),
        (t[36] = s),
        (t[37] = i),
        (t[38] = a),
        (t[39] = r),
        (t[40] = u))
      : (u = t[40]);
    let d;
    return (
      t[41] !== l || t[42] !== u
        ? ((d = (0, $.jsxs)($.Fragment, { children: [l, u] })),
          (t[41] = l),
          (t[42] = u),
          (t[43] = d))
        : (d = t[43]),
      d
    );
  }
  let D = i ?? null,
    O;
  return (
    t[44] !== _ || t[45] !== D
      ? ((O = (0, $.jsx)(Jt, { account: _, pullRequest: D })),
        (t[44] = _),
        (t[45] = D),
        (t[46] = O))
      : (O = t[46]),
    O
  );
}
function Jt(e) {
  let t = (0, Zt.c)(12),
    { account: n, pullRequest: r } = e,
    i;
  t[0] === n ? (i = t[1]) : ((i = ne(n)), (t[0] = n), (t[1] = i));
  let a;
  t[2] !== n || t[3] !== r || t[4] !== i
    ? ((a = (0, $.jsx)(zt, { account: n, pullRequest: r }, i)),
      (t[2] = n),
      (t[3] = r),
      (t[4] = i),
      (t[5] = a))
    : (a = t[5]);
  let o;
  t[6] !== n || t[7] !== r
    ? ((o = (0, $.jsx)(Yt, {
        children:
          r == null
            ? (0, $.jsx)(Xt, {})
            : (0, $.jsx)(_t, { request: { account: n, pullRequest: r } }, q(r)),
      })),
      (t[6] = n),
      (t[7] = r),
      (t[8] = o))
    : (o = t[8]);
  let s;
  return (
    t[9] !== a || t[10] !== o
      ? ((s = (0, $.jsxs)($.Fragment, { children: [a, o] })),
        (t[9] = a),
        (t[10] = o),
        (t[11] = s))
      : (s = t[11]),
    s
  );
}
function Yt(e) {
  let t = (0, Zt.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(Ve.DetailPanelOutlet, {
          behavior: `persistent`,
          children: (0, $.jsx)(`section`, {
            className: `h-full min-h-0 min-w-0 bg-surface`,
            children: n,
          }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Xt() {
  let e = (0, Zt.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(Ve.DetailPanel, {
          showCloseButton: !1,
          children: (0, $.jsx)(qe, {
            className: `h-full`,
            title: (0, $.jsx)(g, {
              id: `pullRequestDetail.selectPullRequest`,
              defaultMessage: `Select pull request to view`,
              description: `Empty detail title shown before a pull request is selected`,
            }),
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var Zt, Qt, $;
function $t() {
  return ($t = e(() => {
    ((Zt = le()),
      H(),
      (Qt = z()),
      v(),
      nt(),
      Ae(),
      te(),
      Ye(),
      we(),
      d(),
      O(),
      vt(),
      ue(),
      Xe(),
      ke(),
      Rt(),
      Kt(),
      ($ = V()));
  }))();
}
function en() {
  let e = (0, tn.c)(17),
    t = ie(s),
    r = fe(Ee),
    i = J(),
    o = ce(),
    c,
    l,
    u,
    d;
  if (e[0] !== r || e[1] !== i || e[2] !== o || e[3] !== t) {
    d = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let s = a(o);
      if (o.pullRequestNumber != null && s.type === `invalid`) {
        let t;
        (e[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, nn.jsx)(n, { to: `/pull-requests`, replace: !0 })),
            (e[8] = t))
          : (t = e[8]),
          (d = t));
        break bb0;
      }
      ((l = s.type === `pull_request` ? s.pullRequest : void 0),
        (c = qt),
        (u = Pe({
          defaultHostId: r,
          pullRequest: l,
          rememberedAccount: xe(t),
          state: i.state,
        })));
    }
    ((e[0] = r),
      (e[1] = i),
      (e[2] = o),
      (e[3] = t),
      (e[4] = c),
      (e[5] = l),
      (e[6] = u),
      (e[7] = d));
  } else ((c = e[4]), (l = e[5]), (u = e[6]), (d = e[7]));
  if (d !== Symbol.for(`react.early_return_sentinel`)) return d;
  let f;
  e[9] !== l?.hostname || e[10] !== i.state
    ? ((f = l?.hostname ?? Fe(i.state, `github.com`)),
      (e[9] = l?.hostname),
      (e[10] = i.state),
      (e[11] = f))
    : (f = e[11]);
  let p;
  return (
    e[12] !== c || e[13] !== l || e[14] !== u || e[15] !== f
      ? ((p = (0, nn.jsx)(c, {
          appServerHostId: u,
          githubHostname: f,
          initialPullRequest: l,
        })),
        (e[12] = c),
        (e[13] = l),
        (e[14] = u),
        (e[15] = f),
        (e[16] = p))
      : (p = e[16]),
    p
  );
}
var tn, nn;
function rn() {
  return (rn = e(() => {
    ((tn = le()), H(), N(), d(), ue(), Xe(), $t(), (nn = V()));
  }))();
}
rn();
export { en as PullRequestsRoute };
//# sourceMappingURL=pull-request-route-47b69cd6ffe0.js.map
