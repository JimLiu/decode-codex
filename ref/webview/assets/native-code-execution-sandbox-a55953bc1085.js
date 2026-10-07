import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Vht as t, e1t as n, r1t as r } from "./app-shared-122c56612a72.js";
import { i, t as a } from "./mcp-sandbox-rpc-19a7a68f39a9.js";
import {
  n as o,
  t as s,
} from "./connect-code-execution-sandbox-7eb559c3a23c.js";
async function c({ webview: e, sourceUrl: r, host: i, signal: o }) {
  let c = new URL(r),
    l = `code-execution-${t(c.origin)}`;
  (c.searchParams.set(`app`, `skybridge`),
    c.searchParams.set(`unsafeSkipTargetOriginCheck`, `true`),
    e.setAttribute(`partition`, n(l)));
  let u = await a({
    origin: c.origin,
    sandboxId: l,
    signal: o,
    sourceUrl: c.href,
    webview: e,
  });
  if (
    u.ports.prepareEnvironment == null ||
    u.ports.runUserCode == null ||
    u.ports.screenshot == null ||
    u.ports.stop == null
  ) {
    for (let e of Object.values(u.ports)) e.close();
    return (u.replyPort.close(), null);
  }
  return s({ ...u, host: i, signal: o });
}
function l() {
  return (l = e(() => {
    (o(), r(), i());
  }))();
}
l();
export { c as connectNativeCodeExecutionSandbox };
//# sourceMappingURL=native-code-execution-sandbox-a55953bc1085.js.map
