import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CW as t,
  FW as n,
  Gjt as r,
  Wjt as i,
  aU as a,
  ajt as o,
  cjt as s,
  iU as c,
  jjt as l,
  kjt as u,
  qG as d,
  vW as f,
  yW as p,
} from "./app-shared-122c56612a72.js";
import { f as m, p as h } from "./plugins-state-909dd7d227cb.js";
import {
  r as g,
  t as _,
} from "./plugin-connected-account-links-adb50c29349b.js";
function v(e, t) {
  return t.filter((t) => d(t.connector_id) === d(e));
}
function y(e, t, n) {
  return (
    _(t, e).some(
      (e) =>
        e.auth_status !== `REAUTH_REQUIRED` &&
        e.unavailable_reason == null &&
        e.connector_status !== `DISABLED_BY_ADMIN`,
    ) || v(e, n).some((e) => e.enabled && !e.direct_link_conflict)
  );
}
function b(e) {
  if (e.connector_id != null) return [];
  let t = new Set(
      Object.values(e.release.app_manifest?.apps ?? {})
        .filter((e) => e.required === !0)
        .map((e) => e.id),
    ),
    n = [];
  for (let r of e.release.app_templates ?? []) {
    let e = r.materialized_app_ids?.filter((e) => t.has(e));
    if (e != null && e.length > 0) {
      n.push(e);
      for (let n of e) t.delete(n);
    }
  }
  return [...n, ...[...t].map((e) => [e])];
}
function x(e, n) {
  return {
    queryKey: [`team-required-app`, e, n],
    staleTime: i.ONE_MINUTE,
    retry: !1,
    queryFn: async ({ signal: e, client: r }) => {
      let { plugin: i } = await o.safeGet(
        `/ps/plugins/canonical-app/{app_id}`,
        {
          surface: `workspace_agents`,
          parameters: { path: { app_id: encodeURIComponent(n) } },
          additionalHeaders: f(`codex`),
          signal: c(e),
        },
      );
      if (
        h(n) ||
        i?.status === `DISABLED_BY_ADMIN` ||
        i?.installation_policy === `NOT_AVAILABLE`
      )
        return { plugin: i, connector: null, requiresConnection: !1 };
      let a = await r.fetchQuery(t(n, { productSku: `CODEX` })).catch((e) => {
        if (e instanceof u && e.status === 404) return null;
        throw e;
      });
      return a == null || h(a.id)
        ? { plugin: i, connector: null, requiresConnection: !1 }
        : {
            plugin: i,
            connector: a,
            requiresConnection:
              a.status !== `DISABLED_BY_ADMIN` &&
              a.supported_auth.length > 0 &&
              a.supported_auth.every((e) => e.type !== `NONE`),
          };
    },
  };
}
function S() {
  return (S = e(() => {
    (n(), g(), p(), a(), m(), r(), s(), l());
  }))();
}
export { y as a, S as i, v as n, x as r, b as t };
//# sourceMappingURL=plugin-required-apps-91832edda41f.js.map
