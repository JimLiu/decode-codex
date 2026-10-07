import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hdn as t,
  Ndn as n,
  Odn as r,
  Rdn as i,
  Sdn as a,
  Tdn as o,
  udn as s,
} from "./app-shared-122c56612a72.js";
function c(e) {
  let t = u.safeParse(e);
  return t.success ? t.data[`codex/toolSurface`].webMcpCalls : [];
}
var l, u;
function d() {
  return (d = e(() => {
    (s(),
      (l = r(`kind`, [
        i({
          kind: n(`listTools`),
          name: n(`webmcp_list_tools`),
          title: t()
            .transform((e) => e || void 0)
            .optional(),
          description: t().optional(),
          readOnlyHint: o().optional(),
          sourceHostname: t().min(1).optional(),
          outputJson: t().optional(),
          outputTruncated: n(!0).optional(),
        }),
        i({
          kind: n(`invokeTool`),
          name: t().refine((e) => e.trim().length > 0),
          title: t()
            .transform((e) => e || void 0)
            .optional(),
          description: t().optional(),
          readOnlyHint: o().optional(),
          sourceHostname: t().min(1).optional(),
          inputJson: t().optional(),
          inputTruncated: n(!0).optional(),
          outputJson: t().optional(),
          outputTruncated: n(!0).optional(),
        }),
      ])),
      (u = i({
        "codex/toolSurface": i({ kind: n(`browserUse`), webMcpCalls: a(l) }),
      })));
  }))();
}
export { d as n, c as t };
//# sourceMappingURL=webmcp-tool-calls-c34b9d6a0090.js.map
