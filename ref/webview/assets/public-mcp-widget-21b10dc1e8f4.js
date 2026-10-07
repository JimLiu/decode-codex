import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CSt as t,
  Ejt as n,
  Gvt as r,
  OSt as i,
  Uvt as a,
  Wln as o,
  Xln as s,
  Zln as c,
  aun as l,
  cjt as u,
  ckt as d,
  ikt as f,
  mkt as p,
  sjt as m,
  vW as h,
  vYt as g,
  wjt as _,
  x0t as v,
  yW as y,
} from "./app-shared-122c56612a72.js";
import { Npt as b, Rpt as x } from "./app-initial-69cd8dbddec5.js";
import { n as S, r as C } from "./resource-27ea7383abad.js";
function w(
  e,
  {
    accountId: n,
    connectorId: r,
    linkId: i,
    originResourceUri: a,
    productContext: o,
    signal: c,
  },
) {
  let l = e.get(d),
    u = () => {
      if ((c?.throwIfAborted(), l == null || e.get(f) !== n || e.get(d) !== l))
        throw Error(`The app account changed`);
    };
  return {
    handleRequest: async (d, f) => {
      if ((u(), d.method !== `resources/read`))
        throw Error(`The widget request is unsupported`);
      let p = s.parse(d);
      return (
        t({
          server: `codex_apps`,
          mcpAppScope: { originResourceUri: a },
          uri: p.params.uri,
        }),
        E(
          e,
          n,
          l,
          o,
          {
            method: `resources/read`,
            params: {
              uri: p.params.uri,
              _meta: { connector_id: r, link_id: i },
            },
          },
          c != null && f != null ? AbortSignal.any([c, f]) : (c ?? f),
        )
      );
    },
  };
}
async function T(e, { context: t, identity: n }, r, i, a) {
  let { resource: o, identitySnapshot: s } = await x(e, t, n, async () =>
      c.parse(
        await r.handleRequest(
          { method: `resources/read`, params: { uri: i } },
          a,
        ),
      ),
    ),
    l = S(o);
  if (l?.kind !== `html` || !l.html?.trim())
    throw Error(`The app did not return a widget resource`);
  return {
    resource: o,
    resourceIdentity: s,
    widget: {
      html: l.html,
      name: ``,
      logo_url: null,
      logo_url_dark: null,
      csp: {
        base_uri_domains: l.csp.baseUriDomains,
        connect_domains: l.csp.connectDomains,
        frame_domains: l.csp.frameDomains,
        resource_domains: l.csp.resourceDomains,
      },
      domain: l.widgetDomain,
      prefers_border: l.prefersBorder,
      height_hint: l.heightHint,
    },
  };
}
async function E(e, t, n, r, i, s) {
  let c = new AbortController(),
    l = s == null ? c.signal : AbortSignal.any([c.signal, s]),
    u = (e) => n != null && e.get(f) === t && e.get(d) === n,
    p = () => {
      if ((l.throwIfAborted(), !u(e))) throw Error(`The app account changed`);
    };
  if (n == null) throw Error(`The app account is unavailable`);
  p();
  let g = e.watch((e) => {
    u(e) || c.abort(new DOMException(`The app account changed`, `AbortError`));
  });
  try {
    let e = crypto.randomUUID(),
      { body: s } = await _.getInstance().sendRequest(`POST`, `/ps/mcp`, {
        body: JSON.stringify({ jsonrpc: `2.0`, id: e, ...i }),
        headers: {
          ...a(),
          ...m(),
          ...h(r),
          "ChatGPT-Account-ID": t,
          [v]: `other`,
          Accept: `application/json`,
          "Content-Type": `application/json`,
        },
        signal: l,
        assertRequestCurrent: p,
        expectedIdentity: { accountId: t, userId: n },
        retry: `never`,
      });
    p();
    let c = o.parse(s);
    if (c.id !== e || `error` in c) throw Error(`The MCP request failed`);
    return (
      c.result._meta != null &&
        (delete c.result._meta[`openai/connector_auth`],
        delete c.result._meta[`openai/http_status`],
        delete c.result._meta[`openai/tool_error_kind`]),
      c.result
    );
  } finally {
    g();
  }
}
function D() {
  return (D = e(() => {
    (l(), g(), b(), p(), C(), i(), y(), u(), n(), r());
  }))();
}
export { D as n, T as r, w as t };
//# sourceMappingURL=public-mcp-widget-21b10dc1e8f4.js.map
