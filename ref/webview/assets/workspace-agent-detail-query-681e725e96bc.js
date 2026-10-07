import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D7t as t,
  Ejt as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  Hvt as o,
  KJt as s,
  Uvt as c,
  Wjt as l,
  ajt as u,
  cjt as d,
  f7t as f,
  ikt as p,
  k7t as m,
  mkt as h,
  wjt as g,
} from "./app-shared-122c56612a72.js";
import {
  G7 as _,
  K7 as v,
  STn as y,
  xTn as b,
} from "./app-initial-69cd8dbddec5.js";
import { n as x, o as S } from "./apps-query-c58684db6f80.js";
async function C(e, t, n, r, i, a) {
  let s = await u.safeGet(
      `/hermes/agent/{agent_id}/persistent-folder/files/{file_id}/download_url`,
      { parameters: { path: { agent_id: e, file_id: t } }, signal: a },
    ),
    l = b(s.download_url);
  if (l == null)
    throw Error(`Workspace Agent memory file download URL is unsafe`);
  if (!w(s.mime_type ?? r, s.file_name ?? n))
    return { kind: `unsupported`, reason: `binary` };
  let d = s.size_bytes ?? i;
  if (d != null && d > E) return { kind: `unsupported`, reason: `too-large` };
  let f = await g.getInstance().fetch(o(l) ?? l, {
      headers: s.needs_auth_token === !0 ? c() : void 0,
      signal: a,
    }),
    p = Number(f.headers.get(`Content-Length`));
  return Number.isFinite(p) && p > E
    ? (await f.body?.cancel(), { kind: `unsupported`, reason: `too-large` })
    : T(f, a);
}
function w(e, t) {
  let n = e?.split(`;`, 1)[0].trim().toLowerCase();
  return n?.startsWith(`text/`) ||
    n === `application/json` ||
    n?.endsWith(`+json`) ||
    n === `application/xml` ||
    n?.endsWith(`+xml`) ||
    n === `application/javascript` ||
    n === `application/x-yaml`
    ? !0
    : n != null && n !== `application/octet-stream`
      ? !1
      : /\.(?:css|csv|html?|js|json|jsx|log|md|mdx|py|text|toml|ts|tsx|txt|xml|ya?ml)$/i.test(
          t ?? ``,
        );
}
async function T(e, t) {
  if (e.body == null) return { kind: `text`, content: ``, truncated: !1 };
  let n = e.body.getReader(),
    r = new TextDecoder(),
    i = 0,
    a = ``,
    o = !1;
  for (;;) {
    t.throwIfAborted();
    let e = await n.read();
    if (e.done) {
      a += r.decode();
      break;
    }
    let s = E - i;
    if (e.value.byteLength > s) {
      ((a += r.decode(e.value.subarray(0, s), { stream: !0 })),
        (a += r.decode()),
        (o = !0),
        await n.cancel());
      break;
    }
    ((i += e.value.byteLength), (a += r.decode(e.value, { stream: !0 })));
  }
  return { kind: `text`, content: a, truncated: o };
}
var E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (f(),
      h(),
      a(),
      y(),
      s(),
      i(),
      d(),
      n(),
      _(),
      S(),
      (E = 1e5),
      (D = m(r, (e, { get: t }) => {
        let n = t(p);
        return {
          enabled: n != null && t(v) === !0,
          queryKey: [`workspace-agent`, `detail`, n, e],
          queryFn: ({ signal: t }) =>
            u.safeGet(`/hermes/agent/{agent_id}/detail-view`, {
              parameters: { path: { agent_id: e } },
              signal: t,
            }),
          retry: !1,
          staleTime: l.ONE_MINUTE,
        };
      })),
      (O = t(r, (e, { get: t }) => {
        let n = t(p);
        return {
          enabled: n != null && t(v) === !0,
          initialPageParam: null,
          queryKey: [`workspace-agent`, `activity`, n, e],
          queryFn: ({ pageParam: t, signal: n }) =>
            u.safeGet(`/hermes/agent/{agent_id}/conversations`, {
              parameters: {
                path: { agent_id: e },
                query: { cursor: t, limit: 25 },
              },
              signal: n,
            }),
          getNextPageParam: (e) => e.cursor ?? void 0,
          retry: !1,
          staleTime: l.ONE_MINUTE,
        };
      })),
      (k = m(r, ({ agentId: e, channel: t }, { get: n }) => {
        let r = n(p);
        return {
          enabled: r != null && n(v) === !0,
          queryKey: [`workspace-agent`, `memory`, r, e, t],
          queryFn: ({ signal: n }) =>
            u.safeGet(`/hermes/agent/{agent_id}/persistent-folder/tree`, {
              parameters: {
                path: { agent_id: e },
                query: {
                  channel_binding_type: t.type,
                  channel_binding_link_id:
                    t.type === `slack` ? t.linkId : void 0,
                  channel_binding_channel_id:
                    t.type === `slack` ? t.channelId : void 0,
                },
              },
              signal: n,
            }),
          retry: !1,
          staleTime: l.ONE_MINUTE,
        };
      })),
      (A = m(
        r,
        (
          {
            agentId: e,
            fileId: t,
            fileName: n,
            mimeType: r,
            sizeBytes: i,
            updatedAt: a,
          },
          { get: o },
        ) => {
          let s = o(p);
          return {
            enabled: s != null && t != null && o(v) === !0,
            queryKey: [`workspace-agent`, `memory-file`, s, e, t, a],
            queryFn: ({ signal: a }) => C(e, t ?? ``, n, r, i, a),
            retry: !1,
            staleTime: l.ONE_MINUTE,
          };
        },
      )),
      (j = m(r, (e, { get: t }) => {
        let n = t(p);
        return {
          ...x({ accountId: n ?? ``, connectorIds: e }),
          enabled: n != null && e.length > 0 && t(v) === !0,
        };
      })));
  }))();
}
export { A as a, D as i, O as n, k as o, j as r, M as t };
//# sourceMappingURL=workspace-agent-detail-query-681e725e96bc.js.map
