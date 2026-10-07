const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./public-mcp-widget-16a9228aae4c.js",
      "./public-mcp-widget-21b10dc1e8f4.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./resource-27ea7383abad.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as r,
  $un as i,
  Bvt as a,
  GJt as o,
  Gvt as s,
  KJt as c,
  Qun as l,
  S0t as u,
  Xft as d,
  Zjt as f,
  a9t as p,
  ckt as m,
  f7t as h,
  ikt as g,
  k7t as _,
  mkt as v,
  o9t as y,
  vYt as b,
} from "./app-shared-122c56612a72.js";
import {
  Fpt as x,
  Lpt as S,
  Npt as C,
  Rpt as w,
  cPn as T,
  fPn as E,
  mpt as D,
  ppt as O,
} from "./app-initial-69cd8dbddec5.js";
var k = n((e, t) => {
  function n(e) {
    return e === null;
  }
  t.exports = n;
});
function A(e) {
  let t = e.replace(/^connectors:\/\//, ``).replace(/^asdk_app_/, `connector_`);
  if (
    t === `sites` ||
    t === `connector_20205bf7d4e99a89d7154bb849718324` ||
    t === `connector_openai_sites`
  )
    return `TPP`;
}
function j() {
  return (j = e(() => {}))();
}
var M, N;
function P() {
  return (P = e(() => {
    (y(),
      (M = t(k(), 1)),
      h(),
      b(),
      C(),
      r(),
      v(),
      f(),
      T(),
      O(),
      c(),
      s(),
      i(),
      (N = _(
        o,
        (
          {
            hostId: e,
            accountId: t,
            accountSource: n,
            connectorId: r,
            targetId: i = null,
            appUri: o,
            template: s,
            actionName: c,
            productSku: f,
            productContext: h = `chatgpt`,
            publicMcpLinkId: _,
            mcpAppId: v,
            canContinue: y,
          },
          { scope: b, get: C },
        ) => {
          let T = C(n === `apps` ? d : g),
            O = C(g),
            k = C(m),
            j = f ?? A(o),
            N = {
              hostId: e,
              server: `codex_apps`,
              accountSource: n,
              threadId: null,
              connectorTarget:
                r == null ? null : { connectorId: r, targetId: i },
            },
            P = C(x, N),
            F = C(D, N),
            I = P != null && (t == null || t === T),
            L = [
              `ecosystem-widget-resource`,
              P,
              n,
              t ?? T,
              o,
              s,
              void 0,
              c,
              j,
              O,
              k,
              ...(_ === void 0 ? [] : [`public-mcp`, _, h]),
              ...(y == null ? [] : [v]),
              ...((0, M.default)(F)
                ? []
                : [{ pluginRevision: F ?? `unresolved` }]),
            ];
          return {
            queryKey: L,
            meta: { persistWidgetResource: y == null && F !== void 0 },
            queryFn: async ({ signal: t }) =>
              E(
                {
                  operation: `App HTML fetch`,
                  starting: `Fetching hosted app HTML`,
                },
                {
                  hostId: e,
                  connectorId: r,
                  mcpAppId: v,
                  appUri: o,
                  template: s,
                },
                async (e) => {
                  if (!I) throw Error(`MCP app account changed before reading`);
                  let d = () => {
                      if (
                        (t.throwIfAborted(),
                        O !== b.get(g) ||
                          k !== b.get(m) ||
                          P == null ||
                          b.get(S, { context: N, identity: P }) !== `current`)
                      )
                        throw Error(`MCP app request is no longer available`);
                    },
                    f = async () => {
                      d();
                      let e = y == null || (await y(t));
                      return (d(), e);
                    };
                  if (_ !== void 0) {
                    if (T == null || r == null)
                      throw Error(`The widget account is unavailable`);
                    let {
                      createPublicMcpResourceHostAdapter: n,
                      readPublicMcpWidgetResource: i,
                    } = await l(
                      async () => {
                        let {
                          createPublicMcpResourceHostAdapter: e,
                          readPublicMcpWidgetResource: t,
                        } = await import(`./public-mcp-widget-16a9228aae4c.js`);
                        return {
                          createPublicMcpResourceHostAdapter: e,
                          readPublicMcpWidgetResource: t,
                        };
                      },
                      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
                      import.meta.url,
                    );
                    if ((e(`Checking app availability`), !(await f())))
                      throw Error(`MCP app request is no longer available`);
                    let a = n(b, {
                      accountId: T,
                      connectorId: r,
                      linkId: _,
                      originResourceUri: s,
                      productContext: h,
                      signal: t,
                    });
                    e(`Requesting app HTML`);
                    let o = await i(b, { context: N, identity: P }, a, s, t);
                    return (d(), { ...o, resourceKey: p(L) });
                  }
                  let v = async () => {
                      if ((e(`Checking app availability`), !(await f())))
                        throw Error(`MCP app request is no longer available`);
                      return (
                        e(`Requesting app HTML`),
                        w(b, N, P, () =>
                          a.safeGet(`/ecosystem/widget`, {
                            additionalHeaders: {
                              ...(T == null ? {} : { "ChatGPT-Account-ID": T }),
                              ...(n === `apps` && T != null ? { [u]: T } : {}),
                              ...(j == null ? {} : { "OAI-Product-Sku": j }),
                            },
                            expectedIdentity:
                              T == null || k == null
                                ? void 0
                                : { accountId: T, userId: k },
                            assertRequestCurrent: d,
                            parameters: {
                              query: {
                                launcher_host: `chatgpt`,
                                uri: o,
                                template_pointer: s,
                                resource_path: void 0,
                                ...(r == null || c == null
                                  ? {}
                                  : {
                                      connector_id: r ?? void 0,
                                      link_id: i ?? void 0,
                                      action_name: c,
                                    }),
                              },
                            },
                            signal: t,
                          }),
                        )
                      );
                    },
                    x;
                  try {
                    x = await v();
                  } catch (e) {
                    throw (t.throwIfAborted(), e);
                  }
                  d();
                  let { resource: C, identitySnapshot: E } = x;
                  if (
                    (e(`Checking for empty HTML`, {
                      htmlLength: C.html.length,
                    }),
                    C.html.trim().length === 0)
                  )
                    throw Error(`The app did not return widget HTML.`);
                  return { widget: C, resourceIdentity: E, resourceKey: p(L) };
                },
                { signal: t },
              ),
            enabled: I,
            staleTime: 0,
            refetchOnMount: !0,
            retry: !1,
          };
        },
        { key: ({ canContinue: e, ...t }) => p([t, e != null]) },
      )));
  }))();
}
export { j as i, P as n, A as r, N as t };
//# sourceMappingURL=chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js.map
