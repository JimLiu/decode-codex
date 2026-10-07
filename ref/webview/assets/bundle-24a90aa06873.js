import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Edn as t,
  Hdn as n,
  Sdn as r,
  Tdn as i,
  _dn as a,
  udn as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./parse-28efc409234f.js";
function l(e) {
  try {
    let t = e.requirements_toml?.enterprise_managed;
    if (t == null || t.length === 0) return { requirements: null };
    let n = {};
    for (let e of t.toReversed()) {
      let t = s(e.contents, { integersAsBigInt: !0 });
      (u(t), (n = m(n, t)));
    }
    return { requirements: u(n) };
  } catch {
    return v();
  }
}
function u(e) {
  return (
    e.features !== void 0 && e.feature_requirements !== void 0 && v(),
    {
      modelProvider: null,
      modelProviders: null,
      allowedLoginMethods: null,
      cliAuthCredentialsStore: null,
      chatgptBaseUrl: null,
      additionalDeveloperInstructions: null,
      allowedApprovalPolicies: null,
      allowedApprovalsReviewers: null,
      allowedSandboxModes: null,
      allowedWindowsSandboxImplementations: null,
      allowedPermissionProfiles: null,
      defaultPermissions: null,
      allowedWebSearchModes: null,
      allowManagedHooksOnly: null,
      allowAppshots: null,
      allowRemoteControl: null,
      computerUse: null,
      inAppBrowser: null,
      hooks: null,
      enforceResidency: null,
      application: null,
      autoReview: null,
      models: null,
      sqliteHome: null,
      logDir: null,
      modelCatalogJson: null,
      checkForUpdateOnStartup: null,
      allowLoginShell: null,
      feedback: null,
      allowBrowserAndComputerUse: g(e.allow_browser_and_computer_use, b),
      browserUse: g(e.browser_use, T),
      network: g(e.experimental_network, E),
      featureRequirements: g(
        e.features === void 0 ? e.feature_requirements : e.features,
        _(b),
      ),
    }
  );
}
function d(e) {
  return {
    allowWebmcp: g(e.allow_webmcp, b),
    allowHistoryAccess: g(e.allow_history_access, b),
    disableAutoReview: g(e.disable_auto_review, b),
    allowGlobalPersistentApproval: g(e.allow_global_persistent_approval, b),
    defaultOriginPolicy: g(e.default_origin_policy, w),
    origins: g(e.origins, _(w)),
  };
}
function f(e) {
  return {
    access: g(e.access, S),
    downloads: g(e.downloads, S),
    uploads: g(e.uploads, S),
    fullCdpAccess: g(e.full_cdp_access, S),
    autoReview: g(e.auto_review, S),
    persistentApproval: g(e.persistent_approval, b),
    accessApprovalLifetime: g(e.access_approval_lifetime, C),
  };
}
function p(e) {
  let t = g(e.allowed_domains, x),
    n = g(e.denied_domains, x),
    r = g(e.domains, _(S));
  return (
    r != null && (t != null || n != null) && v(),
    {
      enabled: g(e.enabled, b),
      httpPort: null,
      socksPort: null,
      allowUpstreamProxy: g(e.allow_upstream_proxy, b),
      dangerouslyAllowNonLoopbackProxy: null,
      dangerouslyAllowAllUnixSockets: null,
      unixSockets: null,
      allowUnixSockets: null,
      allowLocalBinding: g(e.allow_local_binding, b),
      domains: r,
      managedAllowedDomainsOnly: g(e.managed_allowed_domains_only, b),
      allowedDomains: t,
      deniedDomains: n,
    }
  );
}
function m(e, t) {
  let n = new Map(Object.entries(e));
  for (let [e, r] of Object.entries(t)) {
    let t = n.get(e);
    n.set(e, h(t) && h(r) ? m(t, r) : r);
  }
  return Object.fromEntries(n);
}
function h(e) {
  if (typeof e != `object` || !e) return !1;
  let t = Object.getPrototypeOf(e);
  return t === Object.prototype || t == null;
}
function g(e, t) {
  return e === void 0 ? null : t.parse(e);
}
function _(e) {
  return y.transform((t) =>
    Object.fromEntries(Object.entries(t).map(([t, n]) => [t, e.parse(n)])),
  );
}
function v() {
  throw Error(`Cloud requirements bundle is invalid.`);
}
var y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (c(),
      o(),
      (y = t(h)),
      (b = i()),
      (x = r(n())),
      (S = a([`allow`, `deny`])),
      (C = a([`turn`, `thread`])),
      (w = y.transform(f)),
      (T = y.transform(d)),
      (E = y.transform(p)));
  }))();
}
export { l as n, D as t };
//# sourceMappingURL=bundle-24a90aa06873.js.map
