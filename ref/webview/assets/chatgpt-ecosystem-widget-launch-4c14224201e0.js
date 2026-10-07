import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $ft as n,
  Bdn as r,
  Bvt as i,
  Gdn as a,
  Gvt as o,
  Hdn as s,
  Hpt as c,
  Ldn as l,
  Ndn as u,
  Pdn as d,
  Rdn as f,
  S0t as p,
  Sdn as m,
  Tdn as h,
  Vln as g,
  Vpt as _,
  Wdn as v,
  Xft as ee,
  ZRt as y,
  Zjt as b,
  _dn as x,
  aun as S,
  ckt as C,
  ikt as w,
  jdn as T,
  jjt as E,
  kjt as D,
  lkt as O,
  mkt as k,
  qjt as A,
  udn as j,
  vYt as M,
  z0t as N,
} from "./app-shared-122c56612a72.js";
import {
  Akn as P,
  BOn as te,
  Cpt as ne,
  Ept as F,
  FOn as re,
  Fpt as ie,
  IOn as I,
  Lkn as L,
  Npt as R,
  Spt as ae,
  VOn as oe,
  Wxn as z,
  _pt as se,
  avn as B,
  cPn as ce,
  fPn as le,
  gpt as ue,
  ivn as de,
  wpt as V,
  zOn as H,
} from "./app-initial-69cd8dbddec5.js";
import { $o as U, es as W } from "./app-primary-1a9a7a89414a.js";
import {
  n as G,
  r as fe,
  t as K,
} from "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js";
import {
  i as pe,
  r as me,
} from "./plugin-connected-account-links-adb50c29349b.js";
function he(e, n) {
  let r = n.appUri.replace(/^connectors:\/\//, ``),
    i = {
      host: `chatgpt`,
      launch_attempt_id: crypto.randomUUID(),
      connector_id: r,
      widget_name: n.template,
      source_message_id: n.sourceMessageId ?? null,
      tool_name: n.toolName,
      surface: n.logging.surface,
      intent_type: n.logging.intentType,
      entity_type: n.logging.entityType,
      entity_id: n.logging.entityId,
      api_tool_metadata: { resource_invocation: { connector_id: r } },
    },
    a = {
      entrypoint_type: n.logging.entrypointType,
      entrypoint_label: n.logging.entrypointLabel,
    },
    o = null,
    s = 0,
    c = !1,
    l = !1,
    u = null,
    d = (r, a) => {
      t(e, U, {
        eventName: r,
        eventData: JSON.stringify({
          ...i,
          ...a,
          conversation_id: e.get(P, n.chatGptThreadId),
        }),
      });
    };
  return (
    d(`widget_launch_attempted`, a),
    {
      startSession() {
        s = Date.now();
        let e = crypto.randomUUID();
        o = {
          launcher_session_id: e,
          widget_session_id: e,
          widget_instance_id: crypto.randomUUID(),
        };
      },
      opened({ messageId: e, widgetSessionId: t, widgetInstanceId: n }) {
        o != null &&
          ((o = {
            ...o,
            widget_session_id: t ?? o.widget_session_id,
            widget_instance_id: n ?? o.widget_instance_id,
          }),
          d(`widget_opened`, { ...o, ...a, message_id: e }));
      },
      renderReady() {
        o != null &&
          !c &&
          !l &&
          ((c = !0), (u = null), d(`widget_render_ready`, o));
      },
      error(
        e,
        { reason: t = `unknown_error`, error: n, toolMetadata: r } = {},
      ) {
        if (l || u === e) return;
        u = e;
        let i = q.safeParse(r).data,
          s = n instanceof D ? n.diagnosticError : n,
          c = s instanceof A ? s : void 0;
        d(`widget_error`, {
          ...a,
          failure_point: e,
          error_reason: t,
          error_message: null,
          request_id: i?.request_id ?? c?.requestId ?? null,
          x_oai_request_id: i?.x_oai_request_id ?? null,
          error_code: i?.error_code ?? c?.code ?? null,
          error_http_status_code:
            i?.error_http_status_code ??
            c?.status ??
            (n instanceof D ? n.responseStatus : null),
          resolved_uri: null,
          tool_status: i?.status ?? null,
          session_status: null,
          launcher_session_id: null,
          widget_session_id: null,
          widget_instance_id: null,
          ...o,
        });
      },
      close(e) {
        o == null ||
          l ||
          ((l = !0),
          d(`widget_closed`, {
            ...o,
            close_reason: e,
            time_in_widget_ms: Math.max(0, Date.now() - s),
            last_checkout_request_id: null,
          }));
      },
    }
  );
}
var q;
function J() {
  return (J = e(() => {
    (W(),
      j(),
      b(),
      y(),
      E(),
      z(),
      (q = f({
        request_id: s().nullish(),
        x_oai_request_id: s().nullish(),
        error_code: s().nullish(),
        error_http_status_code: l().nullish(),
        status: s().nullish(),
      })));
  }))();
}
async function ge(e, t) {
  let n = ue(e),
    r = n.connectorTarget;
  if (
    r == null ||
    r.targetId != null ||
    ![`CODEX`, `TPP`].includes(e.productSku?.toUpperCase() ?? ``)
  )
    return null;
  let i = [],
    a = new Set(),
    o;
  for (let e = 0; e < 32; e++) {
    let t = Z.parse(
      await n.handleRequest({
        method: `tools/list`,
        params: o == null ? {} : { cursor: o },
      }),
    );
    for (let e of t.tools) {
      let t = X.safeParse(e).data,
        n = t?._meta._codex_apps.resource_uri.split(`/`);
      if (
        t == null ||
        n?.length !== 4 ||
        n[0] !== `` ||
        n[1] !== r.connectorId ||
        !n[2] ||
        !n[3] ||
        n[2].startsWith(`synthetic_link::`)
      )
        continue;
      let a = t._meta._codex_apps.requires_explicit_link_id
        ? (t._meta.link_accounts?.map((e) => e.link_id) ?? [])
        : [n[2]];
      i.push({ tool: t, actionName: n[3], links: a });
    }
    if (((o = t.nextCursor), o == null)) break;
    if (a.has(o) || e === 31) throw Y();
    a.add(o);
  }
  let s = i.filter(({ tool: e, actionName: n }) => n === t || e.name === t);
  if (s.length !== 1 || s[0].links.length === 0) throw Y();
  let c = s[0].links[0];
  if (c.includes(`/`) || c.startsWith(`synthetic_link::`)) throw Y();
  let l = new Map();
  for (let { tool: e, actionName: t, links: n } of i) {
    let r = e._meta.ui?.visibility ?? e._meta[`ui/visibility`];
    if (
      n.includes(c) &&
      (r == null || (Array.isArray(r) ? r.includes(`app`) : r === `app`))
    ) {
      if (l.has(t)) throw Y();
      l.set(t, { name: e.name, metadata: e._meta._codex_apps });
    }
  }
  return {
    target: { connectorId: r.connectorId, targetId: c },
    actionName: s[0].actionName,
    toolDescriptors: l,
  };
}
function Y() {
  return V(
    `The widget connection is unavailable. Reopen the app to retry.`,
    g.InvalidRequest,
  );
}
var X, Z;
function _e() {
  return (_e = e(() => {
    (S(),
      j(),
      F(),
      se(),
      (X = f({
        name: s(),
        _meta: f({
          _codex_apps: d({
            resource_uri: s(),
            contains_mcp_source: h(),
            requires_explicit_link_id: h().optional(),
          }),
          link_accounts: m(f({ link_id: s().min(1) })).optional(),
          ui: f({ visibility: m(s()).optional() }).optional(),
          "ui/visibility": v([s(), m(s())]).optional(),
        }),
      })),
      (Z = f({ tools: m(a()), nextCursor: s().optional() })));
  }))();
}
async function ve({
  scope: e,
  hostId: t,
  chatGptConversationId: n,
  threadId: r,
  productSku: i,
  payload: a,
  sourceMessageId: o,
  prepareToolInput: s,
  onTracking: c,
  accountId: l,
  signal: u,
}) {
  let d = {
    ...Se.parse(a),
    chatGptThreadId: n == null ? null : _(n),
    threadId: r,
    productSku: i,
    sourceMessageId: o,
  };
  u?.throwIfAborted();
  let f = he(e, d);
  c?.(f);
  let p = await ye({
    scope: e,
    hostId: t,
    request: d,
    mode: d.mode,
    sourceMessageId: o,
    prepareToolInput: s,
    tracking: f,
    accountId: l,
    signal: u,
  });
  return {
    ...p,
    tracking: f,
    request: {
      ...d,
      productSku: p.request.productSku,
      appUri: p.request.appUri,
      toolInput: Se.shape.toolInput.parse(p.request.toolInput),
    },
  };
}
async function ye({
  scope: e,
  hostId: t,
  request: n,
  mode: o,
  sourceMessageId: c,
  accountId: l,
  accountSource: d,
  signal: h,
  prepareToolInput: g,
  tracking: _,
}) {
  h?.throwIfAborted();
  let v = e.get(O);
  return le(
    { operation: `Hosted app launch`, starting: `Launching hosted app` },
    {
      hostId: t,
      appUri: n.appUri,
      template: n.template,
      chatGptThreadId: n.chatGptThreadId,
    },
    async (y) => {
      let b = e.get(C),
        S = e.get(w),
        T = d === `apps` ? ee : w,
        E = e.get(T);
      if (l != null && l !== E)
        throw Error(`MCP app account changed before opening`);
      let D = () => {
          if (
            (h?.throwIfAborted(),
            n.chatGptThreadId != null && e.get(de, n.chatGptThreadId))
          )
            throw new DOMException(
              `MCP app blocked by conversation Lockdown`,
              `AbortError`,
            );
          if (
            E !== e.get(T) ||
            S !== e.get(w) ||
            v !== e.get(O) ||
            b !== e.get(C)
          )
            throw Error(`MCP app account changed while opening`);
        },
        k =
          n.productSku ??
          (e.get(L, n.chatGptThreadId) === `tpp` ? `tpp` : void 0),
        A = `bootstrap_unexpected_error`,
        j = `unknown_error`,
        M;
      try {
        D();
        let l =
            E == null && k == null
              ? void 0
              : {
                  ...(E == null ? {} : { "ChatGPT-Account-ID": E, [p]: E }),
                  ...(k == null ? {} : { "OAI-Product-Sku": k }),
                },
          ee = await ne(e, n.chatGptThreadId, h);
        D();
        let S = n.linkId,
          C = re(null, n.appUri);
        S === void 0 &&
          C != null &&
          E != null &&
          v != null &&
          (S =
            e.get(pe, { accountId: E, userId: v, appId: C.connectorId }) ??
            void 0);
        let w = {
            additionalHeaders: l,
            expectedIdentity:
              E == null || b == null ? void 0 : { accountId: E, userId: b },
            assertRequestCurrent: D,
            signal: h,
          },
          T = {
            app_uri: n.appUri,
            link_id: S,
            conversation_id: ee,
            launcher_host: `chatgpt`,
            template_pointer: n.template,
            tool_input: n.toolInput,
            tool_name: n.toolName,
          },
          O = await i.safePost(`/ecosystem/launcher/bootstrap`, {
            ...w,
            requestBody: T,
          });
        if ((D(), g != null && O.status === `auto_install_required`))
          throw new $(O.connector_id, `NONE`);
        let N =
          O.status === `auto_install_required`
            ? await i.safePost(`/ecosystem/launcher/auto_install`, {
                ...w,
                requestBody: T,
              })
            : O;
        D();
        let P = N.reason?.trim();
        switch (
          (N.status !== `ready` &&
            N.status !== `connect_required` &&
            ((A = `bootstrap_status`), (j = N.status)),
          N.status)
        ) {
          case `ready`:
            break;
          case `connect_required`:
            throw new $(
              N.connector_id,
              N.preferred_auth_type === `oauth` ? `OAUTH` : void 0,
              P,
            );
          case `auth_required`:
            throw Error(P || `Sign in to Codex before opening this app.`);
          case `blocked`:
            throw Error(P || `This app is blocked from opening.`);
          case `not_found`:
            throw Error(P || `This app is no longer available.`);
        }
        let F = Q(N.normalized_app_uri) ?? n.appUri;
        (D(), (A = `file_authorization`), y(`Preparing app tool input`));
        let I = g == null ? n.toolInput : await g(F);
        D();
        let L = k ?? fe(F);
        ((A = `launch_widget`), _?.startSession(), D());
        let R = await ge(
          {
            scope: e,
            appUri: F,
            accountId: E ?? void 0,
            accountSource: d,
            signal: h,
            threadId: n.threadId,
            productSku: k,
            chatGptConversationId: n.chatGptThreadId,
            messageId: c ?? null,
            originMetadata: { attribution_id: N.connector_id, link_id: S },
          },
          n.toolName,
        );
        (D(), (S ??= R?.target.targetId));
        let ae = {
            ...n,
            appUri: F,
            toolInput: I,
            linkId: S,
            productSku: k,
            mode: o,
          },
          z =
            R == null
              ? void 0
              : {
                  hostId: t,
                  accountId: E ?? void 0,
                  accountSource: d,
                  appUri: F,
                  template: n.template,
                  connectorId: R.target.connectorId,
                  targetId: R.target.targetId,
                  actionName: R.actionName,
                  productSku: L,
                },
          se = z == null ? null : be(e, z, h);
        y(`Requesting app launch`);
        let [B, ce] = await Promise.all([
          i.safePost(`/ecosystem/launch_widget`, {
            ...w,
            requestBody: {
              app_uri: F,
              link_id: S,
              conversation_id: ee,
              launcher_host: `chatgpt`,
              mode: o,
              template: n.template,
              tool_input: I,
              tool_name: R?.actionName ?? n.toolName,
              view_params: n.viewParams ?? null,
            },
          }),
          se ??
            i
              .safeGet(`/ecosystem/widget`, {
                ...w,
                additionalHeaders: {
                  ...l,
                  ...(L == null ? {} : { "OAI-Product-Sku": L }),
                },
                parameters: {
                  query: {
                    launcher_host: `chatgpt`,
                    connector_id: S == null ? void 0 : N.connector_id,
                    action_name: S == null ? void 0 : n.toolName,
                    link_id: S,
                    template_pointer: n.template,
                    uri: F,
                  },
                },
              })
              .then((e) => ({ widget: e, resourceKey: void 0 })),
        ]);
        D();
        let { widget: le, resourceKey: de } = ce,
          V = B.tool_response;
        if (V == null)
          throw (
            (j = `missing_tool_response`),
            Error(
              B.missing_widget_reason ??
                `The app did not return a widget tool result.`,
            )
          );
        let H = f({
          launcher_fallback: u(!0),
          status: x([
            `connect_required`,
            `auth_required`,
            `blocked`,
            `not_found`,
          ]),
          connector_id: s().nullish(),
          preferred_auth_type: u(`oauth`).nullish(),
        }).safeParse(V.structuredContent);
        if (H.success)
          throw H.data.status === `connect_required`
            ? new $(
                H.data.connector_id,
                H.data.preferred_auth_type === `oauth` ? `OAUTH` : void 0,
              )
            : ((j = H.data.status),
              Error(`The app is no longer available to launch`));
        let U = B.widget?.chatgpt_sdk,
          W = { ...U, ...B.tool_response_metadata },
          G = re(W, F);
        if (
          R != null &&
          G?.targetId != null &&
          (G.connectorId !== R.target.connectorId ||
            G.targetId !== R.target.targetId)
        )
          throw Error(
            `The widget connection is unavailable. Reopen the app to retry.`,
          );
        let K =
            B.tool_response_metadata ??
            r(s(), a()).safeParse(U?.tool_response_metadata).data ??
            V._meta,
          me = f({ connector_id: s(), link_id: s() }).safeParse(
            K?.[`openai/connector_auth`],
          ).data;
        if (V.isError && me != null) throw new $(me.connector_id, `OAUTH`);
        if (((M = K), V.isError === !0 || K?.status === `error`))
          throw (
            (j = `tool_error`),
            Error(Q(K?.reason) ?? `The app tool call failed.`)
          );
        if (le.html.trim().length === 0)
          throw (
            (j = `missing_widget_html`),
            Error(`The app did not return widget HTML.`)
          );
        let he = te.parse(
            oe(
              { ...V, ...(K == null ? {} : { _meta: K }) },
              { preserveStructuredContentNull: !0 },
            ),
          ),
          q = Q(U?.resolved_pineapple_uri) ?? F,
          J = B.widget?.tool_message_id ?? c ?? null,
          Y = ue({
            scope: e,
            appUri: q,
            accountId: E ?? void 0,
            accountSource: d,
            signal: h,
            threadId: n.threadId,
            productSku: k,
            chatGptConversationId: n.chatGptThreadId,
            messageId: J,
            originMetadata: {
              ...W,
              link_id: S ?? W.link_id,
              ...(R == null
                ? {}
                : {
                    attribution_id: R.target.connectorId,
                    link_id: R.target.targetId,
                  }),
            },
            toolDescriptors: R?.toolDescriptors,
          }),
          X = {
            hostId: t,
            server: `codex_apps`,
            threadId: n.threadId ?? null,
            connectorTarget: Y.connectorTarget,
            accountSource: d,
          },
          Z = e.get(ie, X);
        if (Z == null) throw Error(`MCP app account changed while opening`);
        return (
          h?.throwIfAborted(),
          _?.opened({
            messageId: J,
            widgetSessionId: Q(U?.widget_session_id),
            widgetInstanceId: B.widget?.tool_message_id ?? crypto.randomUUID(),
          }),
          {
            distributionChannel: x([`only_me`, `openai`, `external`])
              .catch(`external`)
              .parse(U?.distribution_channel),
            suggestionMessageId: Q(U?.suggestion_message_id) ?? void 0,
            redirectDomains: f({
              redirect_domains: m(s()).optional(),
            }).safeParse(U?.csp).data?.redirect_domains,
            attributionId: Q(U?.attribution_id) ?? void 0,
            widgetSessionId: Q(U?.widget_session_id) ?? void 0,
            resourceIdentity: { context: X, identity: Z },
            resourceQuery: z,
            resourceKey: de,
            mcpAppHostAdapter: Y,
            request: ae,
            toolResult: he,
            widget: le,
          }
        );
      } catch (e) {
        throw (
          y(`Hosted app launch stopped`, { failurePoint: A, failureReason: j }),
          !h?.aborted &&
            !(e instanceof Error && e.name === `AbortError`) &&
            !(e instanceof $) &&
            _?.error(A, { reason: j, error: e, toolMetadata: M }),
          e
        );
      }
    },
    { signal: h },
  );
}
async function be(e, t, n) {
  let r = e.query.getOptions(K, t),
    i = e.queryClient.fetchQuery(r),
    a = () => {},
    o = new Promise((t) => {
      let n = () => {
        let n = e.queryClient.getQueryData(r.queryKey);
        n !== void 0 && t(n);
      };
      ((a = e.queryClient.getQueryCache().subscribe(n)), n());
    });
  try {
    let e = Promise.race([i, o]);
    return await (n == null ? e : N(e, n));
  } finally {
    a();
  }
}
function Q(e) {
  return typeof e == `string` && e.trim().length > 0 ? e : null;
}
var xe, Se, $;
function Ce() {
  return (Ce = e(() => {
    (M(),
      j(),
      R(),
      n(),
      k(),
      o(),
      ce(),
      H(),
      me(),
      G(),
      I(),
      ae(),
      c(),
      z(),
      B(),
      se(),
      J(),
      _e(),
      (xe = f({
        entityId: s().min(1),
        entityType: x([`product`, `place`, `spotlight`, `account`]),
        entrypointLabel: s().min(1),
        entrypointType: x([`button`, `widget`]),
        intentType: x([
          `checkout`,
          `reservation`,
          `service`,
          `onboarding`,
          `account_detail`,
        ]),
        surface: x([
          `search_results`,
          `image_generation`,
          `new_thread_home`,
          `mattress_accounts_tab`,
        ]),
      })),
      (Se = f({
        appUri: s().min(1),
        logging: xe,
        mode: x([`fullscreen`, `modal`]),
        template: s().min(1),
        toolInput: r(s(), T()),
        toolName: s().min(1),
        viewParams: r(s(), T()).nullable().optional(),
      })),
      ($ = class extends Error {
        connectorId;
        authType;
        constructor(e, t, n) {
          (super(n || `Connect this app before opening it in Codex.`),
            (this.connectorId = e),
            (this.authType = t));
        }
      }));
  }))();
}
export { ye as i, Ce as n, ve as r, $ as t };
//# sourceMappingURL=chatgpt-ecosystem-widget-launch-4c14224201e0.js.map
