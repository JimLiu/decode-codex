import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ldn as n,
  QW as r,
  Rdn as i,
  Sdn as a,
  YV as o,
  YW as s,
  qdn as c,
  tH as l,
  udn as u,
} from "./app-shared-122c56612a72.js";
import {
  _jn as d,
  cyn as f,
  gjn as p,
  hjn as m,
  myn as h,
} from "./app-initial-69cd8dbddec5.js";
function g(e, t, n) {
  let r = e.get(l),
    i = n?.plugin;
  (r.kind === `connectAppBeforeInstall` || r.kind === `connectApp`) &&
    r.app.id === t.connectorId &&
    r.hostedAccountId === t.accountId &&
    (i = {
      hostId: r.hostId,
      pluginId: r.plugin.plugin.id,
      remotePluginId: r.plugin.plugin.remotePluginId ?? void 0,
      options: m.parse(r),
      requiredApps:
        r.kind === `connectApp`
          ? r.requiredApps
              .filter(
                ({ app: e, status: n }) =>
                  e.id !== t.connectorId && n !== `connected`,
              )
              .map(({ app: e }) => e)
          : void 0,
    });
  let a = y.parse({
    ...t,
    plugin: i,
    id: n?.id ?? crypto.randomUUID(),
    expiresAt: n?.expiresAt ?? Date.now() + 18e5,
  });
  sessionStorage.setItem(b, JSON.stringify(a));
  let o = new URL(`/connector/mfa`, window.location.origin);
  return (o.searchParams.set(`state`, a.id), o.href);
}
function _(e, t, n) {
  try {
    let r = y.safeParse(JSON.parse(sessionStorage.getItem(b) ?? `null`));
    return !r.success ||
      r.data.id !== e ||
      r.data.accountId !== t ||
      r.data.userId !== n ||
      r.data.expiresAt <= Date.now()
      ? null
      : r.data;
  } catch {
    return null;
  }
}
function v(e) {
  try {
    if (e != null) {
      let t = y.safeParse(JSON.parse(sessionStorage.getItem(b) ?? `null`));
      if (!t.success || t.data.connectorId !== e) return;
    }
    sessionStorage.removeItem(b);
  } catch {}
}
var y, b;
function x() {
  return (x = e(() => {
    (u(),
      p(),
      o(),
      r(),
      h(),
      (y = i({
        id: c(),
        accountId: t().min(1),
        userId: t().min(1),
        expiresAt: n(),
        connectorId: t().min(1),
        hostId: t().min(1).optional(),
        resumeTarget: f.optional(),
        options: s.optional(),
        installAttemptId: t().optional(),
        requestedCompanionConnectorIds: a(t()).optional(),
        returnTo: s.shape.redirectAfter.unwrap(),
        plugin: i({
          hostId: t().min(1),
          pluginId: t().min(1),
          remotePluginId: t().optional(),
          options: m,
          requiredApps: d.optional(),
        }).optional(),
      })),
      (b = `app-connect-mfa-continuation`));
  }))();
}
export { g as i, x as n, _ as r, v as t };
//# sourceMappingURL=app-connect-mfa-continuation-bc986d33400e.js.map
