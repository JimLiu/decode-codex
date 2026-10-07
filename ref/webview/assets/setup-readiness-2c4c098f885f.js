import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BH as t,
  EU as n,
  HH as r,
  IH as i,
  YH as a,
  ZH as o,
  aU as s,
  mU as c,
  rU as l,
} from "./app-shared-122c56612a72.js";
import {
  Ryn as u,
  bxt as d,
  xxt as f,
  zyn as p,
} from "./app-initial-69cd8dbddec5.js";
import { i as m, n as h, r as g, t as _ } from "./contracts-88d362955f7a.js";
async function v(e, t, n, r, i, a) {
  if (!i()) return `cancelled`;
  let s = await y(e, t, n.id);
  if (!i() || s.summary.availability !== `AVAILABLE`)
    return i() ? `failed` : `cancelled`;
  if (!s.summary.installed) {
    if (!a) return `failed`;
    let o = await m(e, c(s), {
      hostId: t.hostId,
      signal: r,
      appConnectOptions: {
        connectorId: _,
        productSku: f(t.hostId) ? `TPP` : `CODEX`,
      },
    });
    if (!i()) return `cancelled`;
    if (o !== `installed`) return o;
    s = await y(e, t, n.id);
  }
  if (i() && s.summary.installed && !s.summary.enabled && !o(t.hostId)) {
    if (
      (await p({ scope: e, hostId: t.hostId, queryClient: e.queryClient }),
      !i())
    )
      return `cancelled`;
    s = await y(e, t, n.id);
  }
  return i()
    ? s.summary.availability === `AVAILABLE` &&
      s.summary.installed &&
      s.summary.enabled
      ? `ready`
      : `failed`
    : `cancelled`;
}
async function y(e, t, n) {
  return e.queryClient.fetchQuery({
    ...e.query.getOptions(r, {
      ...i({ hostId: t.hostId, pluginId: n, remotePluginId: n }),
      requestOptions: { timeoutMs: l },
    }),
    staleTime: 0,
  });
}
function b() {
  return (b = e(() => {
    (d(), u(), t(), s(), a(), n(), h(), g());
  }))();
}
b();
export { v as prepareWritingStyleForChat };
//# sourceMappingURL=setup-readiness-2c4c098f885f.js.map
