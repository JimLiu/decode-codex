import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { HL as t, vYt as n, x5t as r } from "./app-shared-122c56612a72.js";
import { n as i, t as a } from "./webmcp-tool-calls-c34b9d6a0090.js";
function o(e) {
  let n = [];
  for (let i = e.length - 1; i >= 0; --i) {
    let o = t(e[i]?.items ?? []);
    for (let e = o.length - 1; e >= 0; --e) {
      let t = o[e];
      t?.type === `mcpToolCall` &&
        t.status !== `inProgress` &&
        r(t.server) &&
        n.push(...a(t.result?._meta).slice().reverse());
    }
  }
  return n;
}
function s(e) {
  let t = new Map();
  for (let n of e) {
    let e = t.get(n.name);
    e == null ? t.set(n.name, { calls: [n], name: n.name }) : e.calls.push(n);
  }
  return Array.from(t.values());
}
function c(e) {
  try {
    return new URL(e).hostname || void 0;
  } catch {
    return;
  }
}
function l() {
  return (l = e(() => {
    (n(), i());
  }))();
}
export { l as i, o as n, s as r, c as t };
//# sourceMappingURL=local-conversation-webmcp-tools-model-fb67ed40a1ae.js.map
