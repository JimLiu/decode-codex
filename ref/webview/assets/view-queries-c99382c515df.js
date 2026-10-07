import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  FTt as n,
  GJt as r,
  HNt as i,
  Hdn as a,
  ITt as o,
  KJt as s,
  O5t as c,
  OSt as l,
  ZA as u,
  f7t as d,
  fMt as f,
  ikt as p,
  jdn as m,
  k7t as h,
  lMt as g,
  lkt as _,
  mkt as v,
  pMt as y,
  uMt as b,
  udn as x,
  vYt as S,
  wSt as C,
} from "./app-shared-122c56612a72.js";
import {
  Fpt as w,
  Npt as T,
  Ppt as E,
  aPn as D,
  cpt as O,
  ePn as k,
  iPn as A,
  mpt as j,
  nPn as M,
  oPn as N,
  ppt as P,
  rPn as F,
  spt as I,
  tPn as L,
  upt as R,
  zpt as z,
} from "./app-initial-69cd8dbddec5.js";
import { a as B, r as V } from "./resource-27ea7383abad.js";
function H(e, t) {
  return I(e, e.query.getOptions(Y, t));
}
async function U(e, { view: t, threadId: n }) {
  try {
    let r = G({ view: t, threadId: n });
    e.get(w, r) ?? (await z(e, r));
    let i = n ?? (await M(e, t.hostId));
    if (n == null && i !== e.query.getData(D, t.hostId)) return;
    let a = e.query.getOptions(Y, { view: t, threadId: n });
    if (a.enabled === !1) return;
    await e.queryClient.fetchQuery(a);
  } catch {}
}
function W(e, t) {
  return !A(t) && o(e, t);
}
function G({ threadId: e, view: t }) {
  let n = b(t),
    r = g({ server: t.server, tool: t.tool });
  return {
    hostId: t.hostId,
    server: t.server,
    threadId: e == null ? null : c(e),
    connectorTarget:
      (n == null ? null : { connectorId: n.connectorId, targetId: n.linkId }) ??
      (r == null
        ? null
        : {
            connectorId: r,
            targetId:
              t.toolScope?.kind === `target` ? t.toolScope.targetId : null,
          }),
  };
}
function K({ threadId: e, view: t }) {
  return JSON.stringify([
    t.hostId,
    t.resourceUri,
    t.server,
    e,
    g(t),
    b(t),
    t.toolScope?.kind === `target` ? t.toolScope.targetId : null,
  ]);
}
function q({
  hostToolCallMetadata: e,
  mcpAppId: t,
  threadId: n,
  toolArguments: r,
  view: i,
}) {
  return JSON.stringify([t, K({ threadId: n, view: i }), i.tool.name, e, r]);
}
var J, Y, X;
function Z() {
  return (Z = e(() => {
    (d(),
      S(),
      x(),
      u(),
      T(),
      f(),
      v(),
      V(),
      l(),
      R(),
      P(),
      s(),
      n(),
      F(),
      (J = t(a(), m())),
      (Y = h(
        r,
        ({ threadId: e, view: t }, { scope: n, get: r }) => {
          let a = g(t),
            o = !y(t.server) || a != null,
            s = e == null && o ? r(D, t.hostId) : void 0,
            c = e ?? s?.data,
            l = { threadId: e, view: t },
            u = G({ threadId: e, view: t }),
            d = r(w, u),
            f = r(j, u);
          return O({
            scope: n,
            identityContext: u,
            identity: d,
            uri: t.resourceUri,
            target: b(t),
            version: r(i, t.hostId),
            pluginRevision: f,
            requestKey: [`mcp-extension-view-resource`, d, e, r(p), r(_), K(l)],
            read: async () => {
              if (s?.error != null) throw s.error;
              let r = await N(
                n,
                t.hostId,
                {
                  server: t.server,
                  uri: t.resourceUri,
                  threadId: e,
                  connectorId: a,
                  target: b(t),
                },
                void 0,
                () => {
                  if (!E(n.get(w, u), d))
                    throw Error(`MCP resource identity changed before reading`);
                },
              );
              return (
                B(r, {
                  hostId: t.hostId,
                  server: t.server,
                  uri: t.resourceUri,
                }),
                { ...r, originCallId: null }
              );
            },
            enabled: o && (c != null || s?.error != null),
            retry: (e, t) => s?.error == null && W(e, t),
          });
        },
        { key: K },
      )),
      (X = h(
        r,
        (
          {
            hostToolCallMetadata: e,
            mcpAppId: t,
            toolArguments: n,
            threadId: r,
            view: i,
          },
          { scope: a, get: o },
        ) => {
          let s = G({ threadId: r, view: i }),
            c = o(w, s),
            l =
              i.tool.annotations?.readOnlyHint === !0 ||
              i.tool.annotations?.idempotentHint === !0;
          return {
            queryKey: [
              `mcp-extension-view-tool-result`,
              t,
              c,
              i.hostId,
              i.server,
              r,
              i.tool.name,
              e,
              n,
            ],
            queryFn: async () => {
              if (c == null || !E(a.get(w, s), c))
                throw Error(`MCP app identity changed before calling its tool`);
              let t = y(i.server) ? C(i.tool) : null,
                o = e,
                u = n,
                d = J.safeParse(e ?? {});
              if (
                d.success &&
                d.data._codex_apps === void 0 &&
                c.kind === `connector` &&
                t?.connectorId === c.connectorId &&
                t.targetId === c.targetId
              ) {
                let e = J.parse(i.tool._meta?._codex_apps);
                if (
                  ((o = { ...d.data, _codex_apps: e }),
                  e.requires_explicit_link_id === !0)
                ) {
                  if (n.link_id !== void 0 && n.link_id !== c.targetId)
                    throw Error(
                      `MCP tool account does not match the selected app`,
                    );
                  u = { ...n, link_id: c.targetId };
                }
              }
              let f = await L(a, i.hostId, i.server, i.tool.name, u, {
                hostToolCallMetadata: o,
                requestOptions: k,
                threadId: r,
                retryOnTransportClosed: l,
                beforeRequest: () => {
                  if (!E(a.get(w, s), c))
                    throw Error(
                      `MCP app identity changed before calling its tool`,
                    );
                },
              });
              if (!E(a.get(w, s), c))
                throw Error(`MCP app identity changed while calling its tool`);
              return f;
            },
            enabled: c != null,
            gcTime: 0,
            refetchOnMount: !1,
            refetchOnReconnect: !1,
            refetchOnWindowFocus: !1,
            retry: l ? W : !1,
            staleTime: 1 / 0,
          };
        },
        { key: q },
      )));
  }))();
}
export { X as a, Y as i, G as n, U as o, Z as r, H as t };
//# sourceMappingURL=view-queries-c99382c515df.js.map
