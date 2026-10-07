const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./setup-readiness-2c4c098f885f.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./contracts-88d362955f7a.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  $un as n,
  ADt as r,
  AOt as i,
  EU as a,
  GJt as o,
  Gjt as s,
  KH as c,
  KJt as l,
  N6t as u,
  Qun as d,
  T7t as f,
  Wjt as p,
  YH as m,
  ZH as h,
  aU as g,
  ajt as _,
  cjt as v,
  dkt as y,
  ept as b,
  f7t as x,
  k7t as S,
  kOt as C,
  mkt as w,
  pU as T,
  qH as E,
  rU as D,
  vW as O,
  vYt as k,
  yW as A,
  zDt as j,
} from "./app-shared-122c56612a72.js";
import {
  Ayn as M,
  Myn as N,
  Ryn as P,
  bxt as F,
  jyn as I,
  xxt as L,
  zyn as R,
} from "./app-initial-69cd8dbddec5.js";
import { i as z, n as B, r as V, t as H } from "./contracts-88d362955f7a.js";
async function U(e, t, { enabled: n, signal: r, prepareForChat: a = !1 }) {
  let o = () => !r.aborted && G(e, t);
  if (!o()) return { status: `cancelled` };
  try {
    let s = e.query.getData(q, t) ?? (await e.query.getOrFetch(q, t));
    if (!o()) return { status: `cancelled` };
    if (
      (s.plugin != null &&
        s.plugin.canonical_app_id !== `connector_openai_write_like_me`) ||
      (n && !s.canInstall)
    )
      return { status: `failed` };
    if (n && !s.installed && s.plugin != null) {
      let n = await z(
        e,
        {
          displayName: s.plugin.release.display_name,
          remotePluginId: s.plugin.id,
          remoteMarketplaceName: u,
        },
        {
          hostId: t.hostId,
          signal: r,
          suppressSuccessToast: !0,
          appConnectOptions: {
            connectorId: H,
            productSku: L(t.hostId) ? `TPP` : `CODEX`,
          },
        },
      );
      if (!o() || n === `cancelled`) return { status: `cancelled` };
      if (n === `failed`) return { status: `failed` };
    } else if (!n && s.installed && s.plugin != null) {
      let n = E(s.plugin);
      await N({
        scope: e,
        hostId: t.hostId,
        queryClient: e.queryClient,
        marketplaceName: n.marketplaceName,
        pluginId: n.plugin.id,
        pluginName: n.plugin.name,
        requestPluginId: s.plugin.id,
        signal: r,
      });
    } else {
      if (n && !s.enabled && s.plugin != null)
        try {
          await _.safePost(`/ps/plugins/{plugin_id}/enable`, {
            parameters: { path: { plugin_id: s.plugin.id } },
            additionalHeaders: O(L(t.hostId) ? `chatgpt` : `codex`),
          });
        } finally {
          I((t) => i(e.queryClient, t));
        }
      if (!o()) return { status: `cancelled` };
      !h(t.hostId) &&
        (!n || !a || !s.enabled) &&
        (await R({ scope: e, hostId: t.hostId, queryClient: e.queryClient }));
    }
    if (!o()) return { status: `cancelled` };
    let c = await e.queryClient.fetchQuery({
      ...e.query.getOptions(q, t),
      staleTime: 0,
    });
    if (!o()) return { status: `cancelled` };
    if (!(n ? c.enabled && c.plugin?.id === s.plugin?.id : !c.installed))
      return { status: `failed` };
    if (n && a && c.plugin != null) {
      let { prepareWritingStyleForChat: n } = await d(
          async () => {
            let { prepareWritingStyleForChat: e } = await import(
              `./setup-readiness-2c4c098f885f.js`
            );
            return { prepareWritingStyleForChat: e };
          },
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
          import.meta.url,
        ),
        i = await n(e, t, c.plugin, r, o, s.installed);
      if (i !== `ready`) return { status: i };
    }
    return o() ? { status: `saved`, enabled: n } : { status: `cancelled` };
  } catch {
    return { status: o() ? `failed` : `cancelled` };
  }
}
async function W(e, t, n) {
  if (!G(e, t)) throw new DOMException(`Account changed`, `AbortError`);
  let r = AbortSignal.any([n, AbortSignal.timeout(D)]),
    [{ plugin_id: i }, a] = await Promise.all([
      _.safeGet(`/ps/plugins/canonical-app/{app_id}`, {
        parameters: { path: { app_id: H } },
        additionalHeaders: O(L(t.hostId) ? `chatgpt` : `codex`),
        signal: r,
      }),
      c(e, {
        productContext: L(t.hostId) ? `chatgpt` : `codex`,
        surface: `settings`,
        signal: r,
      }),
    ]);
  if (!G(e, t)) throw new DOMException(`Account changed`, `AbortError`);
  let o =
      a.find((e) => e.plugin.remotePluginId === i) ??
      a.find((e) => e.canonicalAppId === `connector_openai_write_like_me`),
    s =
      o?.servicePlugin ??
      (i == null
        ? null
        : await _.safeGet(`/ps/plugins/{plugin_id}`, {
            parameters: { path: { plugin_id: i } },
            additionalHeaders: O(L(t.hostId) ? `chatgpt` : `codex`),
            signal: r,
          }));
  if (!G(e, t)) throw new DOMException(`Account changed`, `AbortError`);
  return {
    plugin: s,
    installed: o != null,
    enabled: o?.plugin.enabled === !0,
    canInstall:
      s?.id === i &&
      s.canonical_app_id === `connector_openai_write_like_me` &&
      s.status === `ENABLED` &&
      s.installation_policy !== `NOT_AVAILABLE`,
  };
}
function G(e, t) {
  return (
    e.get(b) === t.accountId &&
    e.get(y).userId === t.userId &&
    e.get(j).status === `allowed`
  );
}
function K(e) {
  return [...T, `writing-style-preference`, H, e.accountId, e.userId, e.hostId];
}
var q, J;
function Y() {
  return (Y = e(() => {
    (x(),
      k(),
      F(),
      t(),
      w(),
      r(),
      A(),
      M(),
      P(),
      g(),
      m(),
      a(),
      C(),
      l(),
      s(),
      v(),
      B(),
      V(),
      n(),
      (q = S(o, (e, { scope: t, get: n }) => ({
        queryKey: K(e),
        queryFn: ({ signal: n }) => W(t, e, n),
        enabled:
          n(b) === e.accountId &&
          n(y).userId === e.userId &&
          n(j).status === `allowed`,
        retry: !1,
        staleTime: p.ONE_MINUTE,
      }))),
      (J = f(
        o,
        (e, { scope: t }) => ({
          mutationKey: [`writing-style-preference`, e.accountId, e.userId],
          mutationFn: ({ hostId: n, ...r }) => U(t, { ...e, hostId: n }, r),
        }),
        { excludeFieldsFromKey: [`hostId`] },
      )));
  }))();
}
export { q as n, J as r, Y as t };
//# sourceMappingURL=preference-6cd2a980d145.js.map
