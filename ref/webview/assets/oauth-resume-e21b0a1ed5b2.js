import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  GJt as n,
  Hdn as r,
  IE as i,
  KJt as a,
  Ldn as o,
  Ndn as s,
  Nin as c,
  Oin as l,
  P7t as u,
  Rdn as d,
  Tdn as f,
  UPt as p,
  W7t as m,
  YPt as h,
  eln as g,
  f7t as _,
  ikt as v,
  lkt as y,
  mkt as b,
  udn as x,
} from "./app-shared-122c56612a72.js";
import {
  Frt as S,
  Irt as C,
  Lrt as w,
  Prt as T,
  Rrt as E,
} from "./app-initial-69cd8dbddec5.js";
import {
  c as D,
  i as O,
  n as k,
  o as A,
  s as j,
  t as M,
} from "./rate-limit-a3a9207e7c7e.js";
function N(e, t) {
  e.get(v) === t[1] &&
    e.get(y) === t[2] &&
    e.get(h).success(
      (0, F.jsx)(c, {
        id: `restricted.aeon.slack.connected`,
        defaultMessage: `Slack connected`,
        description: `Confirmation after the user connects their dot to Slack`,
      }),
      { id: JSON.stringify(t) },
    );
}
async function P(e, n, r = w) {
  let i = e.get(v),
    a = e.get(y),
    o = S(i, a, n, r);
  if (i == null || a == null || e.get(L, o.queryKey)) return;
  let s = JSON.stringify(o.queryKey);
  e.set(I, (e) => [...e, s]);
  let l = e.get(h),
    u = l.info(
      (0, F.jsx)(c, {
        id: `restricted.aeon.slack.disconnecting`,
        defaultMessage: `Disconnecting Slack…`,
        description: `Progress while disconnecting a dot from Slack`,
      }),
      { id: s, duration: 0, hasCloseButton: !1, leading: (0, F.jsx)(t, {}) },
    ),
    d = !1,
    f = e.watch((e) => {
      (e.get(v) !== i || e.get(y) !== a) && ((d = !0), u.close());
    });
  try {
    let t = await e.queryClient.fetchQuery({ ...o, staleTime: 0 });
    if (d) return;
    if (t.status === `unavailable`)
      throw Error(`Slack connection is unavailable`);
    if (t.status === `connected`) {
      if ((await r.disconnect(n, t.bindingId, t.bindingVersion), d)) return;
      e.queryClient.resetQueries(
        { queryKey: o.queryKey, exact: !0 },
        { throwOnError: !1 },
      );
    }
    l.success(
      (0, F.jsx)(c, {
        id: `restricted.aeon.slack.disconnected`,
        defaultMessage: `Slack disconnected`,
        description: `Confirmation after the user disconnects their dot from Slack`,
      }),
      { id: s },
    );
  } catch {
    d ||
      l.danger(
        (0, F.jsx)(c, {
          id: `restricted.aeon.slack.disconnectFailed`,
          defaultMessage: `Couldn’t disconnect Slack. Please try again.`,
          description: `Error when disconnecting a dot from Slack fails`,
        }),
        {
          id: s,
          errorAnalytics: { toastId: `restricted.aeon.slack.disconnectFailed` },
        },
      );
  } finally {
    (f(), u.close(), e.set(I, (e) => e.filter((e) => e !== s)));
  }
}
var F, I, L;
function R() {
  return (R = e(() => {
    (_(),
      l(),
      b(),
      i(),
      p(),
      a(),
      C(),
      T(),
      (F = g()),
      (I = m(n, [])),
      (L = u(n, (e, { get: t }) => t(I).includes(JSON.stringify(e)))));
  }))();
}
function z(e) {
  return V.safeParse(e).data ?? null;
}
async function B(e, t, n, r = w, i = () => !0) {
  if (!i()) return `failed`;
  let a = z(t);
  if (a == null) return `failed`;
  let o = a.orbitSlackSetup,
    s = () => e.get(v) === o.accountId && e.get(y) === o.userId;
  if (!s()) return `account`;
  let c = S(o.accountId, o.userId, o.threadId, r);
  if (
    (k(e, c.queryKey, a.slackSetupFailure),
    k(e, c.queryKey, {
      kind: `rate-limited`,
      retryAtMs: a.slackSetupRetryAtMs,
    }),
    n.kind !== `success`)
  )
    return `authorization`;
  let l = o.parentLinkId ?? n.linkId;
  if (l == null || n.linkId !== l) return `workspace`;
  try {
    let t = await e.queryClient.fetchQuery({ ...c, staleTime: 0 });
    if (!i()) return `failed`;
    if (!s()) return `account`;
    if (t.status === `connected`)
      return !t.available || (o.reconnectParent && t.parentLinkId !== l)
        ? `failed`
        : (N(e, c.queryKey), null);
    if (o.reconnectParent || t.status !== `setup`) return `failed`;
    let n = [...t.workspaces, ...t.reconnectWorkspaces].find(
        (e) => e.parent_link_id === l,
      ),
      a = n == null ? null : A(n);
    if (
      (o.workspaceId != null &&
        (a = { kind: `workspace`, workspaceId: o.workspaceId }),
      n == null ||
        a == null ||
        (o.workspaceId != null && n.workspace_id !== o.workspaceId) ||
        (o.enterpriseId != null && n.enterprise_id !== o.enterpriseId))
    )
      return `workspace`;
    if (!t.workspaces.includes(n)) return `permissions`;
    let u = e.get(O, c.queryKey);
    if (u != null && Date.now() < u)
      return { kind: `rate-limited`, retryAtMs: u };
    let d = await r.connect(o.threadId, l, a);
    return s()
      ? (e.queryClient.setQueryData(c.queryKey, d),
        d.status !== `connected` || !d.available
          ? `failed`
          : (N(e, c.queryKey), null))
      : `account`;
  } catch (t) {
    let n = E(t);
    return (k(e, c.queryKey, n), n);
  }
}
var V;
function H() {
  return (H = e(() => {
    (x(),
      b(),
      R(),
      C(),
      j(),
      T(),
      M(),
      (V = d({
        orbitContactSetup: s(!0).optional(),
        orbitSlackSetup: d({
          accountId: r(),
          userId: r(),
          threadId: r(),
          parentLinkId: r().nullable(),
          workspaceId: r().nullable(),
          enterpriseId: r().nullish(),
          reconnectParent: f().optional(),
        }),
        slackSetupFailure: D.optional(),
        slackSetupRetryAtMs: o().nonnegative().optional(),
      })));
  }))();
}
export { R as a, P as i, H as n, N as o, B as r, L as s, z as t };
//# sourceMappingURL=oauth-resume-e21b0a1ed5b2.js.map
