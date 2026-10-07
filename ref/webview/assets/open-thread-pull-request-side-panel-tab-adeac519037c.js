import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $2 as t,
  BPt as n,
  GJt as r,
  Iet as i,
  KJt as a,
  Oyt as o,
  P7t as s,
  Q2 as c,
  _7t as l,
  byt as u,
  cfn as d,
  f7t as f,
  l0t as p,
  sfn as m,
  u0t as ee,
  vYt as te,
  vtt as h,
  vyt as g,
  yyt as _,
  zPt as ne,
} from "./app-shared-122c56612a72.js";
import {
  $K as re,
  $zt as ie,
  DK as ae,
  EK as oe,
  FK as v,
  GK as se,
  Ggn as ce,
  Gin as y,
  IK as b,
  KK as x,
  Kin as S,
  LJt as C,
  MPn as le,
  NPn as ue,
  PJt as de,
  PK as fe,
  QJt as w,
  RYt as pe,
  Win as T,
  ZJt as E,
  Zzt as D,
  cBt as O,
  eL as k,
  e_n as A,
  eq as j,
  gan as M,
  nL as N,
  nq as P,
  oBt as F,
  qgn as I,
  rL as L,
  tL as R,
  van as z,
  zYt as B,
} from "./app-initial-69cd8dbddec5.js";
function me(
  e,
  {
    hostId: t,
    item: n,
    repo: r,
    repositoryTarget: i,
    statusKey: a,
    defaultMergeMenuOpen: o,
  },
) {
  return {
    id: `pull-request:${n.url}`,
    icon: (0, W.createElement)(ge, {
      fallbackState: n.state,
      hostId: t ?? i.hostId,
      statusKey: a,
      url: n.url,
    }),
    props: { defaultMergeMenuOpen: o, hostId: t, item: n, repo: r, target: i },
    title: n.title.trim() || V(e, n.number),
    tooltip: `${n.title} — ${n.url}`,
    requiresWorkspaceReady: !0,
    persistence: H(n.url, i.hostId),
  };
}
function he(e, { request: t, repositoryTarget: n, title: r }) {
  if (t.provider === `gitlab` && !ue(e)) return null;
  let a = u(t.pullRequest);
  return {
    id: `pull-request:${a}`,
    icon:
      t.provider === `gitlab`
        ? (0, W.createElement)(i)
        : (0, W.createElement)(c, { className: `icon-xs shrink-0` }),
    props: { request: t, repositoryTarget: n, summaryOnly: !0 },
    title: r.trim() || V(e, t.pullRequest.number),
    tooltip: `${r} — ${a}`,
    requiresWorkspaceReady: !1,
    persistence: H(a, t.account.hostId),
  };
}
function ge(e) {
  let t = (0, U.c)(10),
    { fallbackState: n, hostId: r, statusKey: i, url: a } = e,
    o;
  t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
    ? ((o = { fallbackState: n, hostId: r, statusKey: i, url: a }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { enabled: !1 }), (t[5] = s))
    : (s = t[5]);
  let c = l(G, o, s);
  if (c === `closed` || c === `open`) {
    let e;
    return (
      t[6] === c
        ? (e = t[7])
        : ((e = (0, W.createElement)(fe, {
            className: `icon-xs shrink-0`,
            status: c,
          })),
          (t[6] = c),
          (t[7] = e)),
      e
    );
  }
  let u;
  return (
    t[8] === c
      ? (u = t[9])
      : ((u = (0, W.createElement)(v, {
          className: `icon-xs shrink-0`,
          state: c,
        })),
        (t[8] = c),
        (t[9] = u)),
    u
  );
}
function V(e, t) {
  return e.get(n).formatMessage(
    {
      id: `thread.sidePanel.pullRequestTab.title`,
      defaultMessage: `PR #{number}`,
      description: `Title for a pull request side-panel tab`,
    },
    { number: t },
  );
}
function H(e, t) {
  let n = o(e);
  return n == null ? void 0 : { url: u(n), hostId: t };
}
var U, W, G;
function K() {
  return (K = e(() => {
    ((U = m()),
      f(),
      (W = d()),
      h(),
      t(),
      ne(),
      le(),
      se(),
      g(),
      b(),
      a(),
      (G = s(r, ({ fallbackState: e, statusKey: t, url: n }, { get: r }) => {
        let i = o(n);
        if (i == null) return e;
        let { data: a } = r(x, { ...t, url: n }),
          s = a?.url != null && _({ url: a.url }, i) ? a : null;
        if (s == null) return e;
        let c = s.summary ?? s.details;
        if (c == null)
          return s.state === `open` && s.isDraft ? `draft` : s.state;
        let l = oe(c);
        return l == null
          ? e
          : ae({
              canMerge: c.canMerge,
              ciStatus: c.ciStatus,
              hasMergeConflicts: c.mergeBlocker === `conflicts`,
              status: l,
            });
      })));
  }))();
}
async function _e(
  e,
  { cwd: t, hostId: n, repositoryRoot: r, source: i, url: a },
) {
  let s = o(a);
  if (s == null) return null;
  if (s.hostname === `gitlab.com`) {
    let t = { account: await re(e, n), pullRequest: s },
      { title: r } = await j(e, t);
    return {
      source: `canonical`,
      options: { request: { provider: `gitlab`, ...t }, title: r },
    };
  }
  if (i === `canonical`) {
    let i = await e.query.getOrFetch(de, {
      hostId: n,
      hostname: s.hostname,
      source: `pull_requests_page`,
    });
    return i.status !== `success` || i.account.hostId !== E(n)
      ? null
      : {
          source: `canonical`,
          options: {
            request: { provider: `github`, account: i.account, pullRequest: s },
            repositoryTarget:
              r == null ? void 0 : F({ cwd: p(t), hostId: n, root: ee(r) }),
            title: V(e, s.number),
          },
        };
  }
  let c = `${s.hostname}/${s.owner}/${s.repository}`,
    [l, u] = await Promise.all([
      B(
        `gh-pr-board`,
        { cwd: p(t), hostId: n, repo: c, searchQuery: String(s.number) },
        { source: `pull_request_board` },
      ),
      e.query.getOrFetch(ie),
    ]);
  if (l.status !== `success` || u == null) return null;
  let d = l.items.find((e) => _(e, s));
  return d == null
    ? null
    : {
        source: `board`,
        options: {
          provider: `github`,
          hostId: n,
          item: d,
          repo: c,
          repositoryTarget: F({ cwd: d.cwd, hostId: n, root: u.root }),
          statusKey: {
            cwd: d.cwd,
            headBranch: d.headBranch,
            hostId: n,
            operationSource: `sidebar_task_pr_chip`,
            url: d.url,
          },
        },
      };
}
function q() {
  return (q = e(() => {
    (te(), O(), D(), w(), P(), g(), C(), pe(), K());
  }))();
}
function J(e, t, n = !0, r = `right`, { insertPosition: i, tabId: a } = {}) {
  let { repositoryTarget: o } = t,
    s = me(e, t);
  if (s == null) return !1;
  let { persistence: c, ...l } = s,
    u = a ?? s.id,
    d = T(e, u) ?? r,
    f =
      c != null &&
      e.get(I) === o.cwd &&
      e.get(A) === o.hostId &&
      c.hostId === o.hostId
        ? Z({ cwd: o.cwd, hostId: o.hostId, source: `board`, url: c.url })
        : void 0;
  return (
    z(e, Q, {
      ...l,
      revealAndFocus: n,
      defaultState: () => ({}),
      durableRoute: f,
      id: u,
      insertPosition: i,
      target: d,
    }),
    n && S(e, d),
    !0
  );
}
function Y(
  e,
  t,
  {
    revealAndFocus: n = !0,
    insertPosition: r,
    tabId: i,
    target: a = `right`,
  } = {},
) {
  let o = he(e, t);
  if (o == null) return !1;
  let { persistence: s, ...c } = o,
    l = i ?? o.id,
    u = T(e, l) ?? a,
    d = e.get(A),
    f = e.get(I),
    p = t.request.provider === `github` ? E(d) : d,
    m = t.repositoryTarget;
  return (
    z(e, Q, {
      ...c,
      revealAndFocus: n,
      defaultState: () => ({}),
      durableRoute:
        p === s?.hostId
          ? Z({
              cwd: f,
              hostId: d,
              source: `canonical`,
              repositoryRoot: m?.cwd === f && m.hostId === d ? m.root : void 0,
              url: s.url,
            })
          : void 0,
      id: l,
      insertPosition: r,
      target: u,
    }),
    n && S(e, u),
    !0
  );
}
async function X(
  e,
  { cwd: t, hostId: n, repositoryRoot: r, source: i, url: a },
  { revealAndFocus: o, insertPosition: s, tabId: c, target: l },
) {
  if (e.value.routeKind !== `local-thread` || e.get(I) !== t || e.get(A) !== n)
    return !1;
  try {
    let u = await _e(e, {
      cwd: t,
      hostId: n,
      repositoryRoot: r,
      source: i,
      url: a,
    });
    return u == null
      ? !1
      : u.source === `canonical`
        ? Y(e, u.options, {
            revealAndFocus: o,
            insertPosition: s,
            tabId: c,
            target: l,
          })
        : J(e, u.options, o, l, { insertPosition: s, tabId: c });
  } catch {
    return !1;
  }
}
function Z({ cwd: e, hostId: t, repositoryRoot: n, source: r, url: i }) {
  if (e != null && e.trim() !== `` && t.trim() !== ``)
    return {
      kind: N,
      params: { cwd: e, hostId: t, repositoryRoot: n, source: r, url: i },
      payloadVersion: 1,
    };
}
var Q;
function $() {
  return ($ = e(() => {
    (M(), w(), q(), K(), ce(), k(), y(), L(), (Q = R({ open: J, restore: X })));
  }))();
}
export { X as i, Y as n, J as r, $ as t };
//# sourceMappingURL=open-thread-pull-request-side-panel-tab-adeac519037c.js.map
