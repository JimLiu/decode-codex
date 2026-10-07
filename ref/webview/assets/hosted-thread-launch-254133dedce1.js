import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CSt as n,
  Ejt as r,
  Fln as i,
  Gvt as a,
  Hdn as o,
  Hpt as s,
  Kln as c,
  OSt as l,
  Rdn as u,
  Sdn as d,
  Tdn as f,
  Uvt as p,
  V0t as m,
  Vpt as h,
  Wdn as g,
  Wln as _,
  Xln as v,
  aun as y,
  cjt as b,
  ckt as x,
  iW as S,
  ikt as C,
  mkt as w,
  oun as T,
  qln as E,
  sjt as D,
  udn as O,
  vW as k,
  vYt as ee,
  wSt as A,
  wjt as j,
  yW as M,
} from "./app-shared-122c56612a72.js";
import {
  Akn as N,
  BOn as P,
  Fpt as F,
  Npt as I,
  VOn as L,
  Wxn as R,
  bpt as z,
  hPn as B,
  pPn as V,
  vpt as H,
  xpt as U,
  ypt as W,
  zOn as G,
} from "./app-initial-69cd8dbddec5.js";
import { n as K, r as q } from "./public-mcp-widget-21b10dc1e8f4.js";
function J(
  e,
  {
    view: t,
    thread: r,
    linkId: a,
    userId: o,
    signal: s,
    isThreadAccessRevoked: l,
  },
) {
  let u = new AbortController(),
    d = AbortSignal.any([s, u.signal]),
    f = (e) => l(e) || d.aborted,
    m = (n = e.get) => {
      if ((d.throwIfAborted(), n(C) !== t.accountId || n(x) !== o || f(n)))
        throw Error(`The thread app is unavailable`);
    },
    h = e.watch(({ get: e }) => {
      try {
        m(e);
      } catch (e) {
        u.abort(e);
      }
    });
  d.aborted ? h() : d.addEventListener(`abort`, h, { once: !0 });
  let g = async (n, i, a) => {
      (m(), a.throwIfAborted());
      let s = crypto.randomUUID(),
        { body: c } = await j.getInstance().sendRequest(`POST`, `/ps/mcp`, {
          body: JSON.stringify({
            jsonrpc: `2.0`,
            id: s,
            ...n,
            params: {
              ...n.params,
              _meta: {
                ...n.params?._meta,
                "x-codex-turn-metadata": {
                  mcp_request_meta:
                    n.method === `tools/list`
                      ? { selected_connector_ids: [t.appId] }
                      : void 0,
                  source: i,
                  thread_id: r.kind === `app-server` ? r.id : void 0,
                  chatgpt_conversation_id:
                    r.kind === `chatgpt` ? (e.get(N, r.id) ?? void 0) : void 0,
                },
              },
            },
          }),
          headers: {
            ...p(),
            ...D(),
            ...k(r.kind === `chatgpt` ? `chatgpt` : `codex`),
            "ChatGPT-Account-ID": t.accountId,
            Accept: `application/json`,
            "Content-Type": `application/json`,
          },
          signal: a,
          assertRequestCurrent: m,
          expectedIdentity: { accountId: t.accountId, userId: o },
          retry: `never`,
        });
      (m(), a.throwIfAborted());
      let l = _.parse(c);
      if (l.id !== s || `error` in l) throw Error(`The MCP request failed`);
      return l.result;
    },
    y = (n, i, o) => {
      let s = AbortSignal.any([d, ...(o == null ? [] : [o])]);
      return H(e, {
        request: n,
        target: { connectorId: t.appId, targetId: a },
        conversationId: r.kind === `chatgpt` ? r.id : null,
        signal: s,
        assertRequestCurrent: () => {
          (m(), s.throwIfAborted());
        },
        sendRequest: (e) => g(e, i, s),
      });
    };
  return {
    open: () =>
      y(
        {
          method: `tools/call`,
          params: {
            name: t.toolName,
            arguments: {},
            _meta: {
              _codex_apps: {
                resource_uri: `/${t.appId}/${a}/${t.toolName}`,
                contains_mcp_source: !0,
              },
            },
          },
        },
        void 0,
      ),
    adapter: {
      assertActive: m,
      preserveStructuredContentNull: !0,
      dispose: () => u.abort(),
      isAccessRevoked: f,
      forwardedRequestMethods: [`tools/call`, `tools/list`, `resources/read`],
      handleRequest: async (e, r, o) => {
        switch ((m(), e.method)) {
          case `tools/list`: {
            let { params: n } = c.parse(e),
              i = E.parse(
                await y(
                  { method: `tools/list`, params: { cursor: n?.cursor } },
                  void 0,
                  r,
                ),
              );
            return {
              nextCursor: i.nextCursor,
              tools: i.tools.flatMap((e) => {
                let n = A(e),
                  r = X.safeParse(e._meta).data;
                if (n?.connectorId !== t.appId || r == null) return [];
                let i = r.ui?.visibility ?? r[`ui/visibility`],
                  o = r._codex_apps.requires_explicit_link_id === !0;
                return (i != null &&
                  !(Array.isArray(i) ? i.includes(`app`) : i === `app`)) ||
                  (o
                    ? !r.link_accounts?.some((e) => e.link_id === a)
                    : n.targetId !== a)
                  ? []
                  : [
                      {
                        name: n.actionName,
                        title: e.title,
                        description: e.description,
                        inputSchema: o
                          ? {
                              ...e.inputSchema,
                              properties: (0, Y.default)(
                                e.inputSchema.properties,
                                `link_id`,
                              ),
                              required: e.inputSchema.required?.filter(
                                (e) => e !== `link_id`,
                              ),
                            }
                          : e.inputSchema,
                        outputSchema: e.outputSchema,
                        annotations: e.annotations,
                        icons: e.icons,
                      },
                    ];
              }),
            };
          }
          case `tools/call`: {
            let { params: n } = i.parse(e);
            return y(
              {
                method: `tools/call`,
                params: {
                  name: n.name,
                  arguments: n.arguments ?? {},
                  _meta: {
                    _codex_apps: {
                      resource_uri: `/${t.appId}/${a}/${n.name}`,
                      contains_mcp_source: !0,
                    },
                  },
                },
              },
              `mcp_app`,
              r,
            );
          }
          case `resources/read`: {
            let { params: i } = v.parse(e);
            return (
              n({
                server: `codex_apps`,
                mcpAppScope: {
                  originResourceUri:
                    o === void 0
                      ? t.resourceUri
                      : (o?.originResourceUri ?? null),
                },
                uri: i.uri,
              }),
              y(
                {
                  method: `resources/read`,
                  params: {
                    uri: i.uri,
                    _meta: { connector_id: t.appId, link_id: a },
                  },
                },
                void 0,
                r,
              )
            );
          }
          default:
            throw Error(`The widget request is unsupported`);
        }
      },
    },
  };
}
var Y, X;
function Z() {
  return (Z = e(() => {
    (y(),
      (Y = t(T(), 1)),
      O(),
      w(),
      a(),
      R(),
      W(),
      l(),
      M(),
      b(),
      r(),
      (X = u({
        _codex_apps: u({ requires_explicit_link_id: f().optional() }),
        link_accounts: d(u({ link_id: o() })).optional(),
        ui: u({ visibility: g([o(), d(o())]).optional() }).optional(),
        "ui/visibility": g([o(), d(o())]).optional(),
      })));
  }))();
}
async function Q(e, { view: t, thread: n, recovery: r }, i, a, o, s, c, l, u) {
  if (
    (n.kind === `chatgpt` && (await te(e, n.id, t.accountId, i, a)),
    a.throwIfAborted(),
    i == null)
  )
    throw Error(`The thread app is unavailable`);
  if (
    r != null &&
    (r.accountId !== t.accountId ||
      r.userId !== i ||
      r.appId !== t.appId ||
      r.toolName !== t.toolName ||
      r.hostId !== t.hostId ||
      n.kind !== `chatgpt` ||
      e.get(N, n.id) !== r.conversationId)
  )
    throw Error(`The saved app belongs to another conversation or account`);
  let d = r ?? l,
    f;
  for (let r = 0; r < 2; r++) {
    a.throwIfAborted();
    let l = S(c());
    if (l == null) throw Error(`The thread app opener is unavailable`);
    let { linkId: p, resourceUri: m, toolName: g, title: _ } = l;
    if (
      (a.throwIfAborted(),
      g !== t.toolName ||
        (d != null && (p !== d.linkId || m !== d.resourceUri)) ||
        (f != null && p !== f))
    )
      throw Error(`The thread app resource is unavailable`);
    let v = {
        hostId: t.hostId,
        server: `codex_apps`,
        threadId: n.kind === `app-server` ? n.id : null,
        connectorTarget: { connectorId: t.appId, targetId: p },
      },
      y = e.get(F, v);
    if (y == null) throw Error(`The thread app account is unavailable`);
    let { open: b, adapter: x } = J(e, {
        view: { ...t, resourceUri: m },
        thread: n,
        linkId: p,
        userId: i,
        signal: a,
        isThreadAccessRevoked: o,
      }),
      C = !1;
    try {
      let i = P.parse(
        L(d?.toolResult ?? (await b()), { preserveStructuredContentNull: !0 }),
      );
      if ((a.throwIfAborted(), i.isError)) {
        let o = z(i, { connectorId: t.appId, targetId: p });
        if (r === 0 && o != null) {
          let r = await s(() =>
            B(e, {
              connectorId: o.connector_id,
              hostId: t.hostId,
              productSku: n.kind === `chatgpt` ? `TPP` : `CODEX`,
              signal: a,
              payload: {
                requireAuth: !0,
                reauthLinkId: o.link_id,
                authReason: o.auth_reason ?? `reauthentication_required`,
                requestedScopes: o.requested_scopes,
              },
              beforeConnect: async () => !a.aborted,
            }),
          );
          if ((a.throwIfAborted(), r.didConnect && r.linkId)) {
            f = r.linkId;
            continue;
          }
        }
        throw Error(`The app tool call failed`);
      }
      u({ toolResult: i, linkId: p, resourceUri: m });
      let o = await q(e, { context: v, identity: y }, x, m, a);
      return (
        a.throwIfAborted(),
        (C = !0),
        {
          ...o,
          mcpAppHostAdapter: x,
          request: {
            appUri: `connectors://${t.appId}`,
            chatGptThreadId: n.kind === `chatgpt` ? h(n.id) : null,
            linkId: p,
            productContext: n.kind === `chatgpt` ? `chatgpt` : `codex`,
            template: m,
            toolName: g,
            toolInput: {},
            mode: `fullscreen`,
          },
          toolResult: i,
          widget: { ...o.widget, name: _ || g },
        }
      );
    } finally {
      C || x.dispose?.();
    }
  }
  throw Error(`The app tool call failed`);
}
async function te(e, t, n, r, i) {
  i.throwIfAborted();
  let a = m(),
    o = setTimeout(() => {
      a.reject(Error(`Timed out waiting for the conversation to be saved`));
    }, 3e4),
    s = () => a.reject(i.reason),
    c;
  i.addEventListener(`abort`, s, { once: !0 });
  try {
    return (
      (c = e.watch(({ get: e }) => {
        if (e(C) !== n || e(x) !== r) {
          a.reject(Error(`MCP app account changed before opening`));
          return;
        }
        let i = e(N, t);
        i != null && a.resolve(i);
      })),
      await a.promise
    );
  } finally {
    (clearTimeout(o), c?.(), i.removeEventListener(`abort`, s));
  }
}
function $() {
  return ($ = e(() => {
    (ee(), I(), V(), w(), s(), R(), U(), K(), G(), Z());
  }))();
}
$();
export { Q as launchHostedMcpThread };
//# sourceMappingURL=hosted-thread-launch-254133dedce1.js.map
