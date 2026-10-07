import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gdn as n,
  Gvt as r,
  Hdn as i,
  Iln as a,
  O5t as o,
  Rdn as s,
  Sdn as c,
  aun as l,
  eln as u,
  o1t as d,
  udn as f,
  vYt as p,
  z0t as m,
} from "./app-shared-122c56612a72.js";
import {
  Fpt as h,
  Npt as g,
  Rpt as _,
  _pt as v,
  gpt as y,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as b,
  t as x,
} from "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js";
async function S(
  e,
  {
    citation: n,
    conversationId: r,
    conversationOrigin: s,
    hostId: l,
    messageId: u,
    signal: d,
  },
) {
  d.throwIfAborted();
  let f = s === `tpp` ? `TPP` : void 0,
    p = s === `tpp` ? o(r) : void 0,
    g = {
      hostId: l,
      server: `codex_apps`,
      threadId: p ?? null,
      connectorTarget: {
        connectorId: n.connector_id,
        targetId: n.link_id ?? null,
      },
    },
    v = e.get(h, g);
  if (v?.accountId == null) throw Error(`Source connection unavailable`);
  let b = {
      "ChatGPT-Account-ID": v.accountId,
      "OAI-Product-Sku": `PINEAPPLE_TOOL`,
    },
    { resource: S, identitySnapshot: T } = await _(e, g, v, async () => {
      let o = await t.safeGet(`/aip/connectors/{connector_id}`, {
          additionalHeaders: b,
          parameters: {
            path: { connector_id: n.connector_id },
            query: { include_actions: !0 },
          },
          signal: d,
        }),
        s = o.actions.find(({ name: e }) => e === n.tool_name);
      if (s != null && !C(s)) throw Error(`Source tool unavailable`);
      let h = s == null ? void 0 : w(s);
      if (h == null) {
        let e = o.actions.filter((e) => {
            let { data: t } = c(i()).safeParse(
              e.meta?.[`openai/citationAliases`],
            );
            return t?.includes(n.tool_name);
          }),
          t = e.length === 1 ? e[0] : void 0;
        t != null && C(t) && ((s = t), (h = w(t)));
      }
      if (s == null || h == null) throw Error(`Source viewer unavailable`);
      d.throwIfAborted();
      let g = `connectors://${n.connector_id}`,
        _ = y({
          scope: e,
          accountId: v.accountId ?? void 0,
          appUri: g,
          chatGptConversationId: r,
          threadId: p,
          productSku: f,
          messageId: u,
          originMetadata: {
            "openai/action_name": s.name,
            "openai/connector_id": n.connector_id,
            "openai/link_id": n.link_id,
          },
          signal: d,
        }),
        S = {
          hostId: l,
          accountId: v.accountId ?? void 0,
          connectorId: n.connector_id,
          targetId: n.link_id ?? null,
          appUri: g,
          template: h,
          actionName: s.name,
          productSku: f ?? `PINEAPPLE_TOOL`,
        },
        [T, { widget: E }] = await Promise.all([
          _.handleRequest({
            method: `tools/call`,
            params: { name: s.name, arguments: n.tool_arguments },
          }),
          m(e.query.fetch(x, S), d),
        ]);
      d.throwIfAborted();
      let D = a.parse(T);
      if (D.isError) throw Error(`Source viewer unavailable`);
      return {
        mcpAppHostAdapter: _,
        resourceQuery: S,
        request: {
          appUri: g,
          chatGptThreadId: r,
          sourceMessageId: u,
          threadId: p,
          productSku: f,
          template: h,
          toolName: s.name,
          toolInput: n.tool_arguments,
          viewParams: {
            forceFullHeight: !0,
            layout: { isSidebarResponsive: !0 },
          },
        },
        toolResult: D,
        widget: E,
      };
    });
  return { ...S, resourceIdentity: T };
}
function C(e) {
  let t = e.meta ?? {},
    { data: n } = T.safeParse(t.ui),
    r = n?.visibility ?? t[`ui/visibility`];
  return (
    e.is_enabled !== !1 &&
    e.is_read_only === !0 &&
    e.is_destructive === !1 &&
    (!Array.isArray(r) || r.includes(`app`))
  );
}
function w(e) {
  return (
    d(e.meta, { ignoreInvalidValues: !0 }) ??
    i().min(1).safeParse(e.templates?.[0]?.resource_uri).data
  );
}
var T;
function E() {
  return (E = e(() => {
    (l(),
      p(),
      f(),
      g(),
      b(),
      r(),
      v(),
      (T = s({ visibility: n().optional() })));
  }))();
}
async function D({ scope: e, signal: t, mcpAppId: n }, r, i) {
  let a = await S(e, { ...r, signal: t });
  return (0, O.jsx)(i, {
    conversationId: o(r.conversationId),
    hostId: r.hostId,
    hostedInThreadScrollLayout: !1,
    lifetime: `thread`,
    mcpAppId: n,
    result: a,
    fullSurface: !0,
  });
}
var O;
function k() {
  return (k = e(() => {
    (p(), E(), (O = u()));
  }))();
}
k();
export { D as loadChatGptSourceView };
//# sourceMappingURL=load-view-25005da59ae1.js.map
