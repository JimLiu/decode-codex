import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  J$t as n,
  KJt as r,
  Q$t as i,
  Vht as a,
  Y$t as o,
  a9t as s,
  e1t as c,
  f7t as l,
  k7t as u,
  o9t as d,
  r1t as f,
} from "./app-shared-122c56612a72.js";
function p(e) {
  let t = new URL(e);
  return `source-${a(`${t.protocol}//${t.host}`)}`;
}
function m(e) {
  if (e == null || e === ``) return null;
  let t;
  try {
    t = new URL(e.includes(`://`) ? e : `https://${e}`).hostname;
  } catch (e) {
    throw Error(`Invalid MCP app widget domain.`, { cause: e });
  }
  let n = t.replaceAll(`.`, `-`);
  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(n))
    throw Error(`MCP app widget domain does not map to a valid DNS label.`);
  return n;
}
var h;
function g() {
  return (g = e(() => {
    (d(),
      l(),
      f(),
      r(),
      (h = u(t, ({ identity: e, locale: t, widgetDomain: r }) => ({
        queryKey: [`mcp-app-sandbox-config`, e, t, r],
        queryFn: async () => {
          let a = await crypto.subtle.digest(
              `SHA-256`,
              new TextEncoder().encode(s([e])),
            ),
            l = Array.from(new Uint8Array(a).slice(0, 24), (e) =>
              e.toString(16).padStart(2, `0`),
            ).join(``),
            u = e.kind === `connector` ? m(r) : null;
          return {
            sourceUrl: i({
              environment:
                window.location.hostname === `chatgpt-staging.com` ||
                window.location.hostname.endsWith(`.chatgpt-staging.com`)
                  ? `staging`
                  : `production`,
              locale: t,
              scheme: u == null ? o : `https`,
              subdomain: u ?? `mcp-app-${l}`,
            }),
            partition: u == null ? n : c(`connection-${l}`, { persist: !0 }),
          };
        },
        retry: !1,
        staleTime: 1 / 0,
      }))));
  }))();
}
export { g as n, h as r, p as t };
//# sourceMappingURL=sandbox-origin-9d63362e01e9.js.map
