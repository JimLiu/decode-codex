import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CL as t,
  HL as n,
  o2 as r,
  vYt as i,
  x5t as a,
  xL as o,
} from "./app-shared-122c56612a72.js";
function s(e) {
  let t = e.flatMap((e) =>
      n(e.items).filter((e) => e.type === `mcpToolCall` && c(e)),
    ),
    r = new Map();
  for (let e of t) {
    let t = e.appContext?.connectorId;
    e.pluginId != null && t != null && !t.startsWith(l) && r.set(t, e.pluginId);
  }
  let i = new Map();
  for (let e of t) {
    let t = e.appContext?.connectorId;
    if (t?.startsWith(l) === !0) continue;
    let n = e.pluginId ?? (t == null ? null : (r.get(t) ?? t));
    if (n != null) {
      let t = i.get(n) ?? (e.appContext?.appName?.trim() || null);
      (i.delete(n), i.set(n, t));
    }
  }
  return Array.from(i, ([e, t]) => ({ id: e, name: t ?? e })).reverse();
}
function c(e) {
  let t = o(e.server);
  return (
    !a(e.server) &&
    t !== `plugin-runtime` &&
    t !== `computer-use` &&
    e.pluginId !== `computer-use`
  );
}
var l;
function u() {
  return (u = e(() => {
    (i(), t(), r(), (l = `connector_openai_`));
  }))();
}
export { u as n, s as t };
//# sourceMappingURL=model-515e1dda54d9.js.map
