import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  BH as n,
  HH as r,
  KNt as i,
  S6t as a,
  ept as o,
  vYt as s,
} from "./app-shared-122c56612a72.js";
import {
  Dyn as c,
  Eyn as l,
  J6 as u,
  brn as d,
  q6 as f,
  yrn as p,
} from "./app-initial-69cd8dbddec5.js";
async function m(e, t, n) {
  let i = e.get(o),
    s = () => !t.aborted && e.get(o) === i;
  if (i == null || !s()) return null;
  let l = n?.hostId ?? `durable`,
    u = {
      hostedAccountId: i,
      origin: `plugin_creator`,
      requestedConnectorId: h,
      requiresAppSetup: !0,
    },
    p = c(u),
    m = await e.queryClient.fetchQuery(f(h, i)).catch(() => null);
  if (!s()) return null;
  if (m?.plugin_id == null) throw Error(`Plugin Creator could not be loaded`);
  let [g, _] = await Promise.all([
    e.query.fetch(r, {
      hostId: l,
      marketplacePath: null,
      pluginName: m.plugin_id,
      remoteMarketplaceName: a,
    }),
    p,
  ]);
  if (!s()) return null;
  let v = g.summary.remotePluginId ?? m.plugin_id;
  return g.summary.installed &&
    g.summary.enabled &&
    g.summary.disabledReason == null &&
    g.summary.availability !== `DISABLED_BY_ADMIN` &&
    _.kind === `ready`
    ? { pluginId: v, setupStarted: !1 }
    : new Promise((r, i) => {
        let a = (e) => {
            (t.removeEventListener(`abort`, o),
              r(e && s() ? { pluginId: v, setupStarted: !0 } : null));
          },
          o = () => a(!1);
        (t.addEventListener(`abort`, o, { once: !0 }),
          d(
            e,
            {
              connectionAppId: h,
              displayName: g.summary.interface?.displayName ?? g.summary.name,
              remotePluginId: v,
              remoteMarketplaceName: `chatgpt-workspace`,
            },
            {
              ...n,
              ...u,
              hostId: l,
              onSuccess: () => a(!0),
              onCancel: o,
              onError: () => {
                if (!s()) {
                  o();
                  return;
                }
                (t.removeEventListener(`abort`, o),
                  i(Error(`Plugin Creator setup failed`)));
              },
            },
          ) || o());
      });
}
var h;
function g() {
  return (g = e(() => {
    (s(),
      t(),
      u(),
      n(),
      i(),
      l(),
      p(),
      (h = `connector_openai_plugin_creator`));
  }))();
}
export { m as n, g as t };
//# sourceMappingURL=prepare-plugin-creator-ec2aedd5c693.js.map
