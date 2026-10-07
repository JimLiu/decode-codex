const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./open-579cfaae7b2d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./load-view-25005da59ae1.js",
      "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  BPt as r,
  Bdn as i,
  Bvt as a,
  GJt as o,
  Gdn as s,
  Gvt as c,
  Hdn as l,
  Hpt as u,
  Iln as d,
  JSt as f,
  KJt as p,
  LSt as m,
  Ldn as h,
  Lun as g,
  ME as _,
  Ndn as v,
  Nin as y,
  O5t as b,
  Oin as x,
  PE as ee,
  Qun as S,
  Rdn as C,
  Sdn as w,
  Tdn as T,
  UPt as te,
  USt as ne,
  Vpt as re,
  Wdn as ie,
  Y5t as ae,
  YPt as oe,
  YSt as se,
  _7t as E,
  _dn as D,
  a9t as ce,
  aun as le,
  cfn as ue,
  eln as de,
  f7t as O,
  jdn as k,
  jjt as fe,
  k7t as pe,
  kjt as A,
  n7t as me,
  o9t as he,
  qG as j,
  rFt as ge,
  sfn as _e,
  tFt as ve,
  udn as M,
  vYt as N,
  ydn as ye,
  z0t as be,
  zPt as xe,
} from "./app-shared-122c56612a72.js";
import {
  Fpt as Se,
  Ian as Ce,
  Kkn as we,
  Lan as Te,
  Lkn as P,
  Lnt as Ee,
  Lpt as F,
  Npt as I,
  Wxn as L,
  Znt as De,
  _nt as Oe,
  _pt as ke,
  gan as Ae,
  gpt as je,
  hPn as Me,
  knt as Ne,
  mAn as Pe,
  pAn as Fe,
  pPn as Ie,
  zkn as Le,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as Re,
  t as ze,
} from "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js";
function Be(e, t) {
  let n = R(t);
  if (n == null) return null;
  let r = new Set(),
    i = [],
    a = 0;
  for (let t of e) {
    Pe(t) && a++;
    let e = t.id;
    if (e == null) continue;
    let n = W.safeParse(t.metadata).data;
    if (n == null) continue;
    for (let e of n.selected_mcp_sources ?? [])
      e.connector_type === `MCP` &&
        (e.status === `ONLY_ME` ||
          e.app_metadata?.review?.status === `DEVELOPMENT`) &&
        r.add(j(e.id));
    let o = (t, n, r) => {
      i.push({
        index: i.length,
        connectorId: t,
        linkId: n?.trim() ? n : null,
        messageId: e,
        turn: a,
        resource: r,
      });
    };
    if (
      t.author.role === `assistant` &&
      !se(t) &&
      !f(t) &&
      (t.channel === `final` || t.end_turn === !0)
    ) {
      let t = 0;
      for (let r of n.content_references ?? []) {
        let n = K.safeParse(r).data;
        if (n == null) continue;
        let i = V.safeParse({
          id: JSON.stringify([e, n.citation_id]),
          url: n.url,
          title: n.title,
          activities: [`read`],
          open: { tool: n.tool_name, arguments: n.tool_arguments },
        }).data;
        if (
          i != null &&
          (i.url != null || i.open != null) &&
          (o(n.connector_id, n.link_id, i), ++t === 100)
        )
          break;
      }
    }
    let s = n.chatgpt_sdk,
      c = n.invoked_plugin?.http_response_status;
    if (
      t.author.role !== `tool` ||
      t.status === `in_progress` ||
      t.status === `finished_partial_completion` ||
      n.is_error ||
      s?.is_error ||
      n.__internal?.api_tool_error?.error_code != null ||
      [`error`, `cancelled`].includes(
        s?.tool_response_metadata?.status ?? ``,
      ) ||
      (c != null &&
        (!Number.isInteger(Number(c)) || Number(c) < 200 || Number(c) >= 300))
    )
      continue;
    let l = n.invoked_resource?.connector_id;
    if (!l || l === `connector_openai_plugin_management`) continue;
    if (
      n.invoked_resource?.publish_status === `private` ||
      s?.distribution_channel === `only_me`
    ) {
      r.add(j(l));
      continue;
    }
    let u = G.safeParse(ne(t)).data,
      d,
      p;
    if (u != null) {
      if (u.appContext.connectorId !== l) continue;
      ((d = [u.result]), (p = u.appContext.linkId));
    } else {
      if (s?.tool_response_metadata?.status !== `success`) continue;
      let e = n.invoked_resource?.resource_uri
        ?.replace(/^\/+|\/+$/gu, ``)
        .split(`/`);
      if (
        e == null ||
        (e.length !== 2 && e.length !== 3) ||
        e.some((e) => !e) ||
        ((e.length === 3 || /^(connector_|asdk_app_)/u.test(e[0])) &&
          e[0] !== l)
      )
        continue;
      ((d = [
        s.tool_response_metadata.call_tool_result,
        s.tool_response_metadata.mcp_tool_result,
      ]),
        (p =
          s.link_id || s[`openai/link_id`] || (e.length === 3 ? e[1] : null)));
    }
    for (let e of d) {
      let t = H.safeParse(e).data;
      if (!t || t.isError) continue;
      let n = U.safeParse(t._meta ?? t.meta).data?.[`openai/resourceActivities`]
        .resources;
      if (n != null) {
        for (let e of n) o(l, p, e);
        break;
      }
    }
  }
  let o = new Set(),
    s = new Map();
  for (let e of i) {
    if (r.has(j(e.connectorId))) continue;
    let { resource: t, connectorId: n, linkId: i } = e,
      a = [JSON.stringify([n, i, `id`, t.id])];
    (t.url != null && a.push(JSON.stringify([n, i, `url`, R(t.url)])),
      t.open != null && a.push(ce([n, i, `open`, t.open])));
    let c = new Set(
        a.flatMap((e) => {
          let t = s.get(e);
          return t == null ? [] : [t];
        }),
      ),
      l = c.values().next().value ?? { aliases: new Set(), activities: [] };
    for (let e of c)
      if (e !== l) {
        l.activities.push(...e.activities);
        for (let t of e.aliases) l.aliases.add(t);
        o.delete(e);
      }
    l.activities.push(e);
    for (let e of a) l.aliases.add(e);
    for (let e of l.aliases) s.set(e, l);
    o.add(l);
  }
  let c = [...o].filter((e) => {
    let t = new Set(
        e.activities
          .filter((e) => e.resource.activities.includes(`created`))
          .map((e) => e.turn),
      ),
      r = e.activities.reduce(
        (e, t) =>
          t.resource.url != null && (e == null || t.index > e.index) ? t : e,
        void 0,
      )?.resource.url;
    return (
      r != null &&
      R(r) === n &&
      e.activities.some(
        (e) => e.resource.activities.includes(`read`) && !t.has(e.turn),
      )
    );
  });
  if (c.length !== 1) return null;
  let l = c[0].activities.filter(
      (e) => e.resource.activities.includes(`read`) && e.resource.open != null,
    ),
    u = l.reduce((e, t) => (e == null || t.index > e.index ? t : e), void 0);
  return u?.resource.open == null ||
    l.some(
      (e) =>
        e.resource.url != null &&
        R(e.resource.url) === n &&
        !(0, z.default)(e.resource.open, u.resource.open),
    )
    ? null
    : {
        connectorId: u.connectorId,
        linkId: u.linkId,
        messageId: u.messageId,
        title: u.resource.title?.trim() || t,
        ...u.resource.open,
      };
}
function R(e) {
  let t = URL.parse(e);
  return t == null ||
    ![`https:`, `http:`].includes(t.protocol) ||
    t.username ||
    t.password ||
    e.includes(`\\`)
    ? null
    : (t.hostname !== `mail.google.com` && (t.hash = ``),
      (t.pathname = t.pathname.replace(/\/+$/u, ``) || `/`),
      t.searchParams.delete(`utm_source`),
      t.searchParams.sort(),
      t.href);
}
var z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (he(),
      (z = t(g(), 1)),
      M(),
      Fe(),
      (B = C({
        tool: l().regex(/^[a-zA-Z0-9_.-]{1,256}$/u),
        arguments: i(l(), k()).refine(
          (e) => new TextEncoder().encode(JSON.stringify(e)).length <= 16384,
        ),
      })),
      (V = C({
        id: l().min(1).max(16384),
        url: l()
          .max(16384)
          .refine((e) => R(e) != null)
          .optional(),
        title: l().max(16384).optional(),
        activities: w(D([`read`, `created`, `updated`]))
          .min(1)
          .max(100),
        open: B.optional().catch(void 0),
      })),
      (H = C({
        isError: T().optional(),
        _meta: s().optional(),
        meta: s().optional(),
      })),
      (U = C({
        "openai/resourceActivities": C({
          version: v(1),
          resources: w(V.required({ url: !0 }))
            .min(1)
            .max(100),
        }),
      })),
      (W = C({
        selected_mcp_sources: w(
          C({
            id: l(),
            connector_type: l().nullish(),
            status: l().nullish(),
            app_metadata: C({
              review: C({ status: l().nullish() }).nullish(),
            }).nullish(),
          }),
        ).nullish(),
        invoked_resource: C({
          connector_id: l().nullish(),
          resource_uri: l().nullish(),
          publish_status: l().nullish(),
        }).nullish(),
        invoked_plugin: C({
          http_response_status: ie([l(), h()]).nullish(),
        }).nullish(),
        is_error: T().nullish(),
        __internal: C({
          api_tool_error: C({ error_code: s() }).nullish(),
        }).nullish(),
        chatgpt_sdk: C({
          distribution_channel: l().nullish(),
          is_error: T().nullish(),
          link_id: l().nullish(),
          "openai/link_id": l().nullish(),
          tool_response_metadata: C({
            status: l().nullish(),
            call_tool_result: s().optional(),
            mcp_tool_result: s().optional(),
          }).nullish(),
        }).nullish(),
        content_references: w(s()).nullish(),
      })),
      (G = C({
        type: v(`mcpToolCall`),
        server: D([`codex_apps`, `codex-connectors-mcp`]),
        status: v(`completed`),
        error: ye().optional(),
        appContext: C({ connectorId: l(), linkId: l().nullable() }),
        result: H,
      })),
      (K = C({
        type: v(`mcp_source`),
        citation_id: l().trim().min(1),
        connector_id: l().trim().min(1),
        link_id: l().nullish(),
        title: l().optional(),
        url: l().optional(),
        tool_name: l(),
        tool_arguments: i(l(), k()),
      })));
  }))();
}
async function Ve(e, t, n, i, a, o, s, c) {
  if (o == null) throw Error(`Widget requests require an active frame`);
  let l = () => {
      let t = e.get(r).formatMessage({
        id: `chatgpt.connectors.network_access_denied`,
        defaultMessage: `Access to this connection is restricted by your organization's network policy. Contact your administrator for help.`,
        description: `Message shown to an end user in a ChatGPT conversation, app launcher, or toast when their organization's network policy blocks a connector tool call or widget resource read. Calmly direct the user to their administrator, not to retry or reconnect. Plain text with no placeholders; never include IP addresses or network policy details.`,
      });
      return (
        e.get(oe).danger(t, {
          id: `tunnel_client_network_access_denied`,
          errorAnalytics: { toastId: `ecosystem.widget.networkDenied` },
        }),
        t
      );
    },
    u = async (e) => {
      s(o);
      let t;
      try {
        t = await n.handleRequest(e, o, c);
      } catch (e) {
        throw (
          s(o),
          !(e instanceof A) ||
          e.errorCode !== `tunnel_client_network_access_denied`
            ? e
            : new A(l(), 403, `tunnel_client_network_access_denied`)
        );
      }
      return (
        s(o),
        e.method === `tools/call` &&
        t.isError === !0 &&
        t._meta?.[`openai/tool_error_kind`] ===
          `tunnel_client_network_access_denied`
          ? {
              isError: !0,
              content: [{ type: `text`, text: l() }],
              structuredContent: {
                error_code: `tunnel_client_network_access_denied`,
              },
              _meta: {
                "openai/tool_error_kind": `tunnel_client_network_access_denied`,
              },
            }
          : t
      );
    },
    d = await u(a);
  if (
    n.olympic != null ||
    a.method !== `tools/call` ||
    typeof a.params?.name != `string`
  )
    return d;
  let f = J.safeParse(d);
  if (!f.success || i.identity.kind !== `connector`) return d;
  let p = f.data._meta[`openai/connector_auth`],
    m = i.identity,
    h = a.params.name.startsWith(`/`)
      ? a.params.name.split(`/`).filter(Boolean)
      : [a.params.name],
    g = h.at(-1),
    _ = a.params._meta,
    v = m.targetId ?? _?.[`openai/link_id`] ?? (h.length === 3 ? h[1] : void 0);
  if (
    g == null ||
    g.length === 0 ||
    h.length > 3 ||
    p.connector_id !== m.connectorId ||
    (_?.[`openai/connector_id`] != null &&
      _[`openai/connector_id`] !== p.connector_id) ||
    (_?.[`openai/action_name`] != null && _[`openai/action_name`] !== g) ||
    (v != null && v !== p.link_id)
  )
    return d;
  let y;
  try {
    y = await Me(e, {
      connectorId: p.connector_id,
      hostId: t,
      signal: o,
      payload: {
        requireAuth: !0,
        reauthLinkId: p.link_id ?? void 0,
        authReason: p.auth_reason ?? `missing_link`,
        requestedScopes: p.requested_scopes ?? void 0,
      },
      beforeConnect: async () => (s(o), !0),
    });
  } catch {
    return (s(o), d);
  }
  return (
    s(o),
    !y.didConnect || !y.linkId || (p.link_id != null && y.linkId !== p.link_id)
      ? d
      : u({
          ...a,
          params: {
            ...a.params,
            name: g,
            _meta: {
              ...a.params._meta,
              "openai/connector_id": p.connector_id,
              "openai/action_name": g,
              "openai/link_id": y.linkId,
            },
          },
        })
  );
}
var J;
function Y() {
  return (Y = e(() => {
    (M(),
      Ie(),
      te(),
      xe(),
      fe(),
      (J = C({
        isError: v(!0),
        _meta: C({
          "openai/tool_error_kind": v(`connector_auth_required`),
          "openai/connector_auth": C({
            connector_id: l().min(1),
            link_id: l().min(1).nullish(),
            auth_reason: D([
              `missing_link`,
              `oauth_upgrade_required`,
              `reauthentication_required`,
            ]).nullish(),
            requested_scopes: w(l()).nullish(),
          }),
        }),
      })));
  }))();
}
function He(e, t) {
  let n = e.find((e) => e.name === t),
    r = (e) => {
      let t = X.safeParse(e.meta ?? {}).data,
        n = t?.ui?.visibility ?? t?.[`ui/visibility`];
      return (
        t != null &&
        e.is_enabled !== !1 &&
        e.is_read_only === !0 &&
        e.is_destructive === !1 &&
        (n == null || n.includes(`app`))
      );
    },
    i = (e) => {
      let t = X.safeParse(e.meta ?? {}).data;
      return [
        t?.ui?.resourceUri,
        t?.[`ui/resourceUri`],
        t?.[`openai/outputTemplate`],
        e.templates?.[0]?.resource_uri,
      ].find((e) => e != null && e.length > 0);
    };
  if (n != null && !r(n)) throw Error(`Source tool unavailable`);
  let a = n == null ? void 0 : i(n);
  if (a == null) {
    let o = e.filter((e) =>
      X.safeParse(e.meta ?? {}).data?.[`openai/citationAliases`]?.includes(t),
    );
    o.length === 1 && r(o[0]) && ((n = o[0]), (a = i(n)));
  }
  if (n == null || a == null) throw Error(`Source viewer unavailable`);
  return { action: n, template: a };
}
var X, Ue;
function We() {
  return (We = e(() => {
    (le(),
      O(),
      N(),
      M(),
      I(),
      Re(),
      c(),
      u(),
      L(),
      ke(),
      Y(),
      p(),
      (X = C({
        ui: C({
          resourceUri: l().optional(),
          visibility: w(l()).optional(),
        }).optional(),
        "ui/resourceUri": l().optional(),
        "ui/visibility": w(l()).optional(),
        "openai/outputTemplate": l().optional(),
        "openai/citationAliases": w(l()).optional(),
      })),
      (Ue = pe(
        o,
        (
          { hostId: e, conversationId: t, source: n, requestId: r },
          { scope: i, get: o },
        ) => {
          let s = o(P, t),
            c = s === `tpp` ? `TPP` : void 0,
            l = s === `tpp` ? b(t) : void 0,
            u = {
              hostId: e,
              server: `codex_apps`,
              threadId: l ?? null,
              connectorTarget: {
                connectorId: n.connectorId,
                targetId: n.linkId,
              },
            },
            f = o(Se, u);
          return {
            queryKey: [`widget-source-viewer`, f, t, c, n, r],
            staleTime: 1 / 0,
            retry: !1,
            enabled: f != null,
            queryFn: async ({ signal: r }) => {
              if (f == null) throw Error(`Source connection unavailable`);
              let o = { context: u, identity: f },
                s = (e) => {
                  if (
                    (r.throwIfAborted(),
                    e?.throwIfAborted(),
                    i.get(F, o) !== `current`)
                  )
                    throw Error(`Source connection changed`);
                };
              s();
              let p = await a.safeGet(`/aip/connectors/{connector_id}`, {
                parameters: {
                  path: { connector_id: n.connectorId },
                  query: { include_actions: !0 },
                },
                additionalHeaders: {
                  "OAI-Product-Sku": `PINEAPPLE_TOOL`,
                  ...(f.accountId == null
                    ? {}
                    : { "ChatGPT-Account-ID": f.accountId }),
                },
                signal: r,
              });
              s();
              let { action: m, template: h } = He(p.actions, n.tool),
                g = `connectors://${n.connectorId}`,
                _ = new AbortController(),
                v = AbortSignal.any([r, _.signal]),
                y = {
                  ...je({
                    scope: i,
                    appUri: g,
                    accountId: f.accountId ?? void 0,
                    chatGptConversationId: t,
                    threadId: l,
                    productSku: c,
                    messageId: n.messageId,
                    originMetadata: {
                      "openai/connector_id": n.connectorId,
                      "openai/link_id": n.linkId,
                      "openai/action_name": m.name,
                    },
                    signal: v,
                  }),
                  assertActive: s,
                },
                b = {
                  hostId: e,
                  productSku: c,
                  accountId: f.accountId ?? void 0,
                  connectorId: n.connectorId,
                  targetId: n.linkId,
                  appUri: g,
                  template: h,
                },
                [x, ee] = await Promise.all([
                  be(i.query.getOrFetch(ze, b), v),
                  Ve(
                    i,
                    e,
                    y,
                    o,
                    {
                      method: `tools/call`,
                      params: { name: m.name, arguments: n.arguments },
                    },
                    v,
                    s,
                  ),
                ]).catch((e) => {
                  throw (_.abort(), e);
                });
              s();
              let S = d.parse(ee);
              if (S.isError) throw Error(`Source tool failed`);
              return {
                ...x,
                resourceQuery: b,
                attributionId: n.connectorId,
                widget: { ...x.widget, name: n.title },
                request: {
                  appUri: g,
                  chatGptThreadId: re(t),
                  sourceMessageId: n.messageId,
                  threadId: l,
                  productSku: c,
                  template: h,
                  toolName: m.name,
                  toolInput: n.arguments,
                  viewParams: {
                    forceFullHeight: !0,
                    layout: { isSidebarResponsive: !0 },
                  },
                },
                toolResult: S,
                mcpAppHostAdapter: y,
              };
            },
          };
        },
      )));
  }))();
}
async function Ge(e, t) {
  let {
      result: n,
      signal: r,
      conversationId: i,
      href: a,
      mcpAppId: o,
      ...s
    } = t,
    c = n.request.chatGptThreadId,
    l = () => {
      (r.throwIfAborted(), n.mcpAppHostAdapter.assertActive?.());
      let t = e.get(we, c),
        i = t == null ? null : m({ mapping: t, current_node: e.get(Le, c) });
      if (
        e.get(ve).pathname !== e.value.pathname ||
        e.get(F, n.resourceIdentity) !== `current` ||
        (n.request.sourceMessageId != null &&
          i?.some(({ id: e }) => e === n.request.sourceMessageId) !== !0)
      )
        throw Error(`The source widget is no longer active`);
      return i;
    },
    u = l(),
    d = e.get(P, c);
  if (
    n.widget.is_verified_first_party !== !0 ||
    c == null ||
    n.request.sourceMessageId == null ||
    (d !== `tpp` && d !== `flora`) ||
    u == null
  )
    return !1;
  let f = Be(u, a);
  if (f == null) return !1;
  {
    let [{ openMcpSourceCitation: n }, { loadChatGptSourceView: r }] =
      await Promise.all([
        S(
          () => import(`./open-579cfaae7b2d.js`),
          __vite__mapDeps([0, 1, 2, 3, 4, 5]),
          import.meta.url,
        ),
        S(
          () => import(`./load-view-25005da59ae1.js`),
          __vite__mapDeps([6, 1, 2, 3, 4, 5, 7]),
          import.meta.url,
        ),
      ]);
    if (l()?.some(({ id: e }) => e === f.messageId) !== !0)
      throw Error(`The source widget is no longer active`);
    n(e, {
      id: JSON.stringify([`chatgpt-widget-source`, c, f]),
      title: f.title,
      load: (e) =>
        r(
          e,
          {
            citation: {
              type: `mcp_source`,
              title: f.title,
              connector_id: f.connectorId,
              link_id: f.linkId,
              tool_name: f.tool,
              tool_arguments: f.arguments,
            },
            conversationId: c,
            conversationOrigin: d,
            hostId: t.hostId,
            messageId: f.messageId,
          },
          t.WidgetContent,
        ),
    });
    let i = e.get(Ne, o);
    return (i != null && Ee(e, i, `inline`), !0);
  }
}
function Ke(e) {
  let t = (0, qe.c)(43),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ WidgetContent: n, onClose: r, renderSlots: a, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o = me(),
    s = E(F, i.owner.resourceIdentity),
    c;
  t[5] !== i.conversationId ||
  t[6] !== i.hostId ||
  t[7] !== i.requestId ||
  t[8] !== i.source
    ? ((c = {
        hostId: i.hostId,
        conversationId: i.conversationId,
        source: i.source,
        requestId: i.requestId,
      }),
      (t[5] = i.conversationId),
      (t[6] = i.hostId),
      (t[7] = i.requestId),
      (t[8] = i.source),
      (t[9] = c))
    : (c = t[9]);
  let { data: l, isError: u, refetch: d } = E(Ue, c),
    f = (0, Z.useEffectEvent)(r),
    p;
  t[10] !== f || t[11] !== s || t[12] !== o.pathname || t[13] !== i.pathname
    ? ((p = () => {
        (s !== `current` || o.pathname !== i.pathname) && f();
      }),
      (t[10] = f),
      (t[11] = s),
      (t[12] = o.pathname),
      (t[13] = i.pathname),
      (t[14] = p))
    : (p = t[14]);
  let m;
  (t[15] !== s || t[16] !== o.pathname || t[17] !== i.pathname
    ? ((m = [s, o.pathname, i.pathname]),
      (t[15] = s),
      (t[16] = o.pathname),
      (t[17] = i.pathname),
      (t[18] = m))
    : (m = t[18]),
    (0, Z.useEffect)(p, m));
  let h;
  if (s !== `current`) h = null;
  else if (u) {
    let e;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(`p`, {
          role: `alert`,
          children: (0, Q.jsx)(y, {
            id: `chatgptConversations.widgetSource.error`,
            defaultMessage: `Couldn't open this source`,
            description: `Error in the Work conversation source side panel after a linked app could not load its read-only document viewer. Reassuring short sentence for the end user; the panel offers a separate retry button.`,
          }),
        })),
        (t[19] = e))
      : (e = t[19]);
    let n;
    t[20] === d
      ? (n = t[21])
      : ((n = () => void d()), (t[20] = d), (t[21] = n));
    let r;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Q.jsx)(y, {
          id: `chatgptConversations.widgetSource.retry`,
          defaultMessage: `Try again`,
          description: `Short button in the Work source side panel after its app viewer failed to load. Retries the read-only viewer request for the same source.`,
        })),
        (t[22] = r))
      : (r = t[22]);
    let i;
    (t[23] === n
      ? (i = t[24])
      : ((i = (0, Q.jsxs)(`div`, {
          className: `flex h-full flex-col items-center justify-center gap-2 p-8 text-center`,
          children: [e, (0, Q.jsx)(_, { onClick: n, children: r })],
        })),
        (t[23] = n),
        (t[24] = i)),
      (h = i));
  } else if (l == null) {
    let e;
    (t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(`div`, {
          className: `flex h-full items-center justify-center`,
          role: `status`,
          children: (0, Q.jsx)(y, {
            id: `chatgptConversations.widgetSource.loading`,
            defaultMessage: `Opening source…`,
            description: `Brief loading status in the Work conversation source side panel while a connected app retrieves a read-only document viewer. End users see this after clicking a source link.`,
          }),
        })),
        (t[25] = e))
      : (e = t[25]),
      (h = e));
  } else {
    let e;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = [`inline`]), (t[26] = e))
      : (e = t[26]);
    let a;
    t[27] !== l.mcpAppHostAdapter || t[28] !== r
      ? ((a = {
          ...l.mcpAppHostAdapter,
          displayMode: `sidebar`,
          onRequestClose: r,
        }),
        (t[27] = l.mcpAppHostAdapter),
        (t[28] = r),
        (t[29] = a))
      : (a = t[29]);
    let o;
    t[30] !== l || t[31] !== a
      ? ((o = { ...l, mcpAppHostAdapter: a }),
        (t[30] = l),
        (t[31] = a),
        (t[32] = o))
      : (o = t[32]);
    let s;
    (t[33] !== n ||
    t[34] !== i.conversationId ||
    t[35] !== i.hostId ||
    t[36] !== i.mcpAppId ||
    t[37] !== i.recipient ||
    t[38] !== o
      ? ((s = (0, Q.jsx)(n, {
          recipient: i.recipient,
          conversationId: i.conversationId,
          hostId: i.hostId,
          lifetime: `component`,
          mcpAppId: i.mcpAppId,
          fullSurface: !0,
          hostDisplayModes: e,
          result: o,
        })),
        (t[33] = n),
        (t[34] = i.conversationId),
        (t[35] = i.hostId),
        (t[36] = i.mcpAppId),
        (t[37] = i.recipient),
        (t[38] = o),
        (t[39] = s))
      : (s = t[39]),
      (h = s));
  }
  let g;
  return (
    t[40] !== h || t[41] !== a
      ? ((g = a({ headerRows: [], content: h })),
        (t[40] = h),
        (t[41] = a),
        (t[42] = g))
      : (g = t[42]),
    g
  );
}
var qe, Z, Q;
function $() {
  return ($ = e(() => {
    ((qe = _e()),
      O(),
      N(),
      (Z = ue()),
      x(),
      ae(),
      ge(),
      I(),
      Ae(),
      Ce(),
      L(),
      ee(),
      Oe(),
      De(),
      q(),
      We(),
      (Q = de()),
      n(),
      Te(`ecosystem-source-viewer`, Ke, {
        isAvailable: () => !1,
        open: Ge,
        closeOnEscape: !0,
      }));
  }))();
}
$();
export { Ge as openWidgetSource };
//# sourceMappingURL=open-bf8bac2d23ef.js.map
