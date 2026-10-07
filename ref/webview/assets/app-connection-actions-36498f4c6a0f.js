import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B7t as n,
  Bvt as r,
  GJt as i,
  Gvt as a,
  Hdn as o,
  KJt as s,
  Ldn as c,
  Lun as l,
  Rdn as u,
  Tdn as d,
  f7t as f,
  ikt as p,
  lkt as m,
  mkt as h,
  okt as g,
  udn as _,
} from "./app-shared-122c56612a72.js";
import {
  S as v,
  T as y,
  _ as b,
  a as x,
  c as S,
  d as C,
  f as w,
  g as T,
  i as E,
  l as D,
  n as O,
  o as k,
  r as A,
  u as j,
} from "./query-41763ed4c2a9.js";
import { i as M, o as N, r as P } from "./apps-query-c58684db6f80.js";
async function F(e, t, n) {
  let r = e.get(m);
  if (r == null || e.get(p) !== t)
    throw Error(`The active account changed before draft save`);
  let i = e.get(L, { accountId: t, agentId: n?.agent.id ?? `new`, builder: n });
  if (e.get(i.pending$)) throw Error(`A draft save is already in progress`);
  let a = e.get(i.builder$),
    o = e.get(i.fields$);
  if (a != null && (0, I.default)(o, E(a))) return a;
  e.set(i.pending$, !0);
  try {
    let n = a == null ? await O(e, o) : await k(e, a, o, !1);
    if (e.get(p) !== t || e.get(m) !== r)
      throw Error(`The active account changed during draft save`);
    if (`operation` in n)
      throw (e.set(i.error$, `saved-refresh`), new R(n.agentId));
    return (
      e.set(i.builder$, n),
      e.get(i.fields$) === o && e.set(i.fields$, E(n)),
      e.set(i.error$, null),
      n
    );
  } finally {
    e.set(i.pending$, !1);
  }
}
var I, L, R;
function z() {
  return (z = e(() => {
    ((I = t(l(), 1)),
      f(),
      h(),
      s(),
      x(),
      (L = n(
        i,
        ({ builder: e }, { signal: t }) => ({
          builder$: t(e),
          pending$: t(!1),
          pendingAppId$: t(null),
          error$: t(null),
          fields$: t(e == null ? A() : E(e)),
        }),
        { excludeFieldsFromKey: [`builder`] },
      )),
      (R = class extends Error {
        agentId;
        constructor(e) {
          (super(`The saved agent draft could not be refreshed`),
            (this.agentId = e));
        }
      }));
  }))();
}
async function B(e, t, n, i, a) {
  let o = e.get(m),
    s = e.get(g);
  U(e, t, o);
  let { links: c } = await r.safePost(`/aip/connectors/links/list_accessible`, {
    additionalHeaders: { "OAI-Product-Sku": `HERMES`, "ChatGPT-Account-Id": t },
    requestBody: {
      principals: [],
      link_refresh_strategy: `BLOCKING`,
      include_tags: [`hermes`],
    },
  });
  return (
    U(e, t, o),
    c
      .filter(
        (e) =>
          e.connector_id === n &&
          e.auth_status !== `REAUTH_REQUIRED` &&
          (i == null || e.id === i) &&
          (e.id === a ||
            e.owners.some(
              (e) => e.type === `USER` && (e.id === o || e.id === s),
            )),
      )
      .reduce(
        (e, t) =>
          e == null ||
          (Date.parse(t.created_at) - Date.parse(e.created_at) ||
            t.id.localeCompare(e.id)) > 0
            ? t
            : e,
        null,
      )
  );
}
async function V(e, t, n, r, i, a) {
  if (!a) return r;
  let o = {
    type: `LINK`,
    link: {
      id: i.id,
      connector_id: i.connector_id,
      auth_type: i.auth_type,
      account_label: i.owner_profile?.email ?? i.owner_profile?.name ?? i.name,
    },
  };
  if (r.some((e) => M(e) === n))
    return r.map((e) => (M(e) === n ? { ...e, auth: o } : e));
  let s = await e.queryClient.fetchQuery(P(t, n)),
    c = W(s).filter((e) => i.actions.includes(e));
  if (c.length === 0)
    throw Error(`No permitted actions are available for this connection`);
  return [...r, { ...G(n, s, c), auth: o }];
}
async function H(e, t, n, r) {
  let i = Y.safeParse(t);
  if (!i.success) return !1;
  let a = i.data.workspaceAgentConnection,
    o = !1;
  try {
    if ((U(e, a.accountId, a.userId), !n)) return !1;
    await e.query.invalidate(S, a.agentId);
    let t = await e.query.fetch(S, a.agentId);
    if (
      (t.agent.viewer_capability !== `hermes_admin` &&
        (a.shared || t.agent.viewer_capability !== `hermes_write`)) ||
      (t.draft_revision ?? null) !== a.draftRevision
    )
      return !1;
    let i = e.get(L, {
        accountId: a.accountId,
        agentId: a.agentId,
        builder: t,
      }),
      s = e.get(i.fields$),
      c = e.get(i.builder$);
    if (e.get(i.pending$) || (c != null && !(0, J.default)(s, E(c)))) return !1;
    let l = await B(
      e,
      a.accountId,
      a.appId,
      a.reauthLinkId ?? r,
      a.reauthLinkId,
    );
    if (l == null) return !1;
    let u = E(t),
      d = await V(
        e,
        a.accountId,
        a.appId,
        u.tools.connectors ?? [],
        l,
        a.shared,
      );
    U(e, a.accountId, a.userId);
    let f = await k(e, t, { ...u, tools: { ...u.tools, connectors: d } }, !1);
    return `operation` in f
      ? !1
      : (U(e, a.accountId, a.userId),
        e.set(i.builder$, f),
        e.get(i.fields$) === s && e.set(i.fields$, E(f)),
        (o = !0),
        !0);
  } catch {
    return !1;
  } finally {
    if (e.get(p) === a.accountId && e.get(m) === a.userId) {
      let t = e.get(L, {
          accountId: a.accountId,
          agentId: `new`,
          builder: null,
        }),
        n = e.get(t.builder$);
      n?.agent.id === a.agentId &&
        (0, J.default)(e.get(t.fields$), E(n)) &&
        (e.set(t.builder$, null), e.set(t.fields$, A()));
    }
    a.analytics != null &&
      e.get(p) === a.accountId &&
      e.get(m) === a.userId &&
      q(
        e,
        a.analytics,
        o
          ? C.CHATGPT_AGENT_BUILDER_ACTION_RESULT_SUCCEEDED
          : C.CHATGPT_AGENT_BUILDER_ACTION_RESULT_FAILED,
        a.agentId,
        a.isPublished,
        a.appId,
        a.reauthLinkId ?? r,
      );
  }
}
function U(e, t, n) {
  if (n == null || e.get(p) !== t || e.get(m) !== n)
    throw Error(`The active account changed during app connection`);
}
function W(e) {
  let t = new Set();
  for (let n of e)
    n.name.length > 0 &&
      n.is_enabled !== !1 &&
      n.visibility !== `private` &&
      t.add(n.name);
  return [...t];
}
function G(e, t, n) {
  let r = new Set(n),
    i = t
      .filter(
        (e) =>
          r.has(e.name) && e.is_read_only !== !0 && e.is_consequential !== !1,
      )
      .map((e) => e.name);
  return {
    connector_identifier: { type: `CONNECTOR_ID`, connector_id: e },
    auth: {
      type: `LINK_PLACEHOLDER`,
      connector_id: e,
      actions: n,
      id: `link_placeholder_${e}`,
    },
    allowed_tools: n,
    user_approvals: { always: { tool_names: i }, never: { tool_names: [] } },
  };
}
function K(e) {
  return {
    id: `analytics-id-${crypto.randomUUID()}`,
    startedAt: Date.now(),
    reconnect: e,
  };
}
function q(e, t, n, r, i, a, o) {
  let s = n !== C.CHATGPT_AGENT_BUILDER_ACTION_RESULT_STARTED;
  j(e, {
    agentId: r ?? void 0,
    isPublished: i,
    isReadonly: !1,
    isPreviewVersion: !1,
    page: T.CHATGPT_AGENT_BUILDER_PAGE_UNKNOWN,
    resourceType: b.CHATGPT_AGENT_BUILDER_RESOURCE_TYPE_CONNECTOR,
    source: v.CHATGPT_AGENT_BUILDER_SOURCE_CONNECTOR_DETAIL,
    actionType: t.reconnect
      ? w.CHATGPT_AGENT_BUILDER_ACTION_TYPE_CONNECTOR_RECONNECT
      : w.CHATGPT_AGENT_BUILDER_ACTION_TYPE_APP_CONNECT,
    actionResult: n,
    actionInstanceId: t.id,
    connector: { connectorId: a, linkId: o },
    request: s ? { durationMs: Math.max(0, Date.now() - t.startedAt) } : void 0,
  });
}
var J, Y;
function X() {
  return (X = e(() => {
    (y(),
      (J = t(l(), 1)),
      _(),
      h(),
      a(),
      D(),
      N(),
      z(),
      x(),
      (Y = u({
        workspaceAgentConnection: u({
          accountId: o(),
          userId: o(),
          agentId: o(),
          appId: o(),
          shared: d(),
          reauthLinkId: o().optional(),
          draftRevision: o().nullable(),
          analytics: u({ id: o(), startedAt: c(), reconnect: d() }).nullable(),
          isPublished: d(),
        }),
      })));
  }))();
}
export {
  G as a,
  H as c,
  z as d,
  F as f,
  V as i,
  R as l,
  B as n,
  X as o,
  W as r,
  q as s,
  K as t,
  L as u,
};
//# sourceMappingURL=app-connection-actions-36498f4c6a0f.js.map
