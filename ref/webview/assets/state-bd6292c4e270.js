import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C3t as t,
  GJt as n,
  Gjt as r,
  I1t as i,
  KJt as a,
  L7t as o,
  Wjt as s,
  dDt as c,
  f7t as l,
  ikt as u,
  mkt as d,
  pDt as f,
  vYt as p,
} from "./app-shared-122c56612a72.js";
import { r as m, t as h } from "./analytics-c2d2eed3ffa7.js";
import {
  a as g,
  i as _,
  n as v,
  t as y,
} from "./run-results-state-f49e31f911c5.js";
function b(e, t, n, r) {
  x(e, n, r) && t(`/scheduled`, { state: null });
}
function x(e, t, n) {
  let r = S(e);
  return r?.automationId === t && r.source === n;
}
function S(e) {
  if (e == null) return null;
  let t = e.state,
    n = e.pathname === `/scheduled` || e.pathname === `/automations`,
    r = new URLSearchParams(e.search),
    i = n ? r.get(`automationId`) : t?.sidebarAutomationId,
    a = n ? (r.get(`automationSource`) ?? `local`) : t?.sidebarAutomationSource;
  return i != null && (a === `local` || a === `cloud`)
    ? {
        automationId: i,
        source: a,
        accountId: t?.sidebarAutomationAccountId ?? null,
      }
    : null;
}
function C(e, n) {
  if (t(e)) return e.targetThreadId;
  let r;
  for (let t of n)
    t.automationId === e.id &&
      t.threadId != null &&
      t.status !== `ARCHIVED` &&
      (r == null || t.createdAt > r.createdAt) &&
      (r = t);
  return r?.threadId ?? null;
}
function w(e, t, n) {
  (n != null || E(e, t)?.chat_ref == null) &&
    e.queryClient.prefetchQuery(
      e.query.getOptions(_, { automationId: t, runId: n }),
    );
}
function T(
  e,
  {
    automationId: t,
    navigationSource: n,
    run: r,
    navigate: a,
    navigateToLocalConversation: o,
    replace: s,
  },
) {
  let l = r ?? E(e, t);
  if (r != null && r.chat_ref == null) {
    let n = e.query.getData(_, { automationId: t, runId: r.id })?.last_run
      ?.chat_ref;
    n != null && (l = { ...r, chat_ref: n });
  }
  let d = {
      navigationSource: n,
      sidebarArea: `scheduled`,
      sidebarAutomationId: t,
      sidebarAutomationSource: `cloud`,
      sidebarAutomationRunId: l?.id,
      sidebarAutomationAccountId: e.get(u),
    },
    f = l?.chat_ref;
  if (l == null || f == null) {
    a(
      {
        pathname: `/scheduled`,
        search: new URLSearchParams({
          automationId: t,
          automationSource: `cloud`,
          runId: r?.id ?? `latest`,
        }).toString(),
      },
      { state: d, replace: s },
    );
    return;
  }
  (l.is_unread && v(e, t, l).catch(() => void 0),
    m(e, {
      taskId: t,
      conversationId: f.id,
      source: n,
      destination: `conversation`,
    }),
    f.type === `codex`
      ? o(f.id, i, { threadAccess: `shared`, state: d, replace: s })
      : a(c(f.id), { state: d, replace: s }));
}
function E(e, t) {
  let n = e.queryClient
      .getQueryCache()
      .find({ queryKey: e.query.getOptions(g, t).queryKey, exact: !0 }),
    r = null,
    i = 0;
  n?.state.status === `success` &&
    n.state.fetchStatus === `idle` &&
    !n.isStaleByTime(s.FIVE_SECONDS) &&
    n.state.data?.pages.length === 1 &&
    ((r = n.state.data.pages[0]?.runs[0] ?? null), (i = n.state.dataUpdatedAt));
  let a = e.queryClient.getQueryCache().find({
    queryKey: e.query.getOptions(_, { automationId: t, runId: null }).queryKey,
    exact: !0,
  });
  return (
    a?.state.status === `success` &&
      a.state.fetchStatus === `idle` &&
      !a.isStaleByTime(s.FIVE_SECONDS) &&
      a.state.dataUpdatedAt >= i &&
      (r = a.state.data?.last_run ?? a.state.data?.latest_update?.run ?? null),
    r
  );
}
function D() {
  return (D = e(() => {
    (p(), d(), h(), y(), f(), r());
  }))();
}
function O(e) {
  return e == null || e === `all` ? k : typeof e == `string` ? [e] : e;
}
var k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (l(),
      a(),
      (k = [`active`, `paused`, `completed`]),
      (A = o(n, (e) => null)),
      (j = o(n, (e) => 3)),
      (M = o(n, (e) => 0)),
      (N = o(n, (e) => null)),
      (P = o(n, (e) => `all`)),
      (F = o(n, (e) => void 0)),
      (I = o(n, (e) => !0)),
      (L = o(n, (e) => null)));
  }))();
}
export {
  T as _,
  N as a,
  F as c,
  O as d,
  b as f,
  x as g,
  D as h,
  P as i,
  A as l,
  S as m,
  R as n,
  M as o,
  C as p,
  I as r,
  L as s,
  k as t,
  j as u,
  w as v,
};
//# sourceMappingURL=state-bd6292c4e270.js.map
