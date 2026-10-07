import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  fMt as t,
  lMt as n,
  s8t as r,
  vYt as i,
} from "./app-shared-122c56612a72.js";
import { fMn as a, gMn as o } from "./app-initial-69cd8dbddec5.js";
function s(e, t) {
  return e == null
    ? null
    : (t.find((t) => {
        if (
          `readTool` in t &&
          t.transport.type === `hosted` &&
          t.pluginId != null
        )
          return r(t.pluginId, e.summary.remotePluginId ?? e.summary.id);
        let i = `readTool` in t ? t.connectorId : n(t);
        if (i != null) return e.apps.some((e) => e.id === i);
        if (t.pluginId !== void 0) return t.pluginId === e.summary.id;
        let o = a(t.server);
        return e.mcpServers.some((e) => a(e) === o);
      }) ?? null);
}
function c() {
  return (c = e(() => {
    (i(), t(), o());
  }))();
}
export { c as n, s as t };
//# sourceMappingURL=find-plugin-mcp-extension-view-6e9d99725c1a.js.map
