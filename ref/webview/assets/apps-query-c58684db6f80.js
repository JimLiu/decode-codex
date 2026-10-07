import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Gjt as n,
  Wjt as r,
  ZG as i,
  ajt as a,
  cjt as o,
  kAt as s,
  sYt as c,
} from "./app-shared-122c56612a72.js";
function l({ accountId: e, connectorIds: t, enabled: n = !0 }) {
  let i = [...new Set(t)].sort();
  return c({
    queryKey: [`workspace-agent`, `apps`, e, i],
    queryFn: ({ signal: e }) => m(i, e),
    enabled: n,
    retry: !1,
    staleTime: r.FIVE_MINUTES,
  });
}
function u(e, t) {
  return c({
    queryKey: [`workspace-agent`, `connector-actions`, e, t],
    queryFn: async ({ signal: e }) =>
      (
        await a.safeGet(`/aip/connectors/{connector_id}/actions`, {
          surface: `workspace_agents`,
          parameters: { path: { connector_id: t } },
          signal: e,
        })
      ).actions,
    retry: !1,
    staleTime: r.FIVE_MINUTES,
  });
}
function d({ accountId: e, agentId: t, versionScope: n, enabled: i = !0 }) {
  return c({
    queryKey: [`workspace-agent`, `connector-readiness`, e, t, n],
    queryFn: ({ signal: e }) =>
      a.safeGet(`/hermes/agent/{agent_id}/list-connector-readiness`, {
        parameters: { path: { agent_id: t }, query: { version_scope: n } },
        signal: e,
      }),
    enabled: i,
    retry: !1,
    staleTime: r.ONE_MINUTE,
  });
}
function f(e) {
  return e.connector_identifier.type === `CONNECTOR_ID`
    ? e.connector_identifier.connector_id
    : null;
}
function p(e, t = !0) {
  return c({
    queryKey: [`workspace-agent`, `app-catalog`, e],
    enabled: t,
    queryFn: async ({ signal: e }) => {
      let t = await a.safeGet(`/hermes/apps/browse`, { signal: e }),
        n = [
          [`recommended`, t.recommended_apps],
          [`workspace`, t.workspace_apps],
          [`public`, t.public_apps],
        ];
      return (0, g.default)(
        n.flatMap(([e, t]) =>
          t.map((t) => ({
            id: t.id,
            name: t.display_name,
            description: t.subtitle ?? null,
            logoUrl: t.logo_url ?? null,
            logoDarkUrl: t.logo_dark_url ?? null,
            source: e,
            disabledByAdmin: t.disabled_by_admin === !0,
            connectorType: null,
            status: null,
            supportedAuthTypes: null,
          })),
        ),
        `id`,
      );
    },
    retry: !1,
    staleTime: r.FIVE_MINUTES,
  });
}
async function m(e, t) {
  let n = await Promise.all(
    (0, h.default)(e, 500).map((e) =>
      a.safePost(`/hermes/apps/content`, {
        requestBody: { app_ids: e },
        signal: t,
      }),
    ),
  );
  return {
    apps: n.flatMap((e) =>
      e.apps.map((e) => ({
        id: e.id,
        name: e.name,
        description: e.description?.trim() || null,
        logoUrl: e.logo_url ?? null,
        logoDarkUrl: e.logo_url_dark ?? null,
        source: `selected`,
        disabledByAdmin: !1,
        connectorType: e.connector_type ?? null,
        status: e.status ?? null,
        supportedAuthTypes: e.supported_auth_types ?? null,
      })),
    ),
    missingConnectorIds: n.flatMap((e) => e.missing_app_ids),
  };
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = t(i(), 1)), (g = t(s(), 1)), n(), o());
  }))();
}
export { d as a, f as i, l as n, _ as o, u as r, p as t };
//# sourceMappingURL=apps-query-c58684db6f80.js.map
