import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DNt as n,
  FNt as r,
  GJt as i,
  INt as a,
  KJt as o,
  Lun as s,
  P7t as c,
  eut as l,
  f7t as u,
  k5t as d,
  kNt as f,
  tut as p,
  vYt as m,
} from "./app-shared-122c56612a72.js";
var h, g, _, v, y;
function b() {
  return (b = e(() => {
    ((h = t(s(), 1)),
      u(),
      m(),
      r(),
      n(),
      p(),
      o(),
      (g = f(`mcpServerElicitationRequests`)),
      (_ = c(
        i,
        (e, { get: t }) => {
          let n = t(g, e),
            r = t(a);
          return (
            n?.flatMap((e) => {
              let t = l(e.params, r);
              return t == null
                ? []
                : [
                    {
                      type: `mcpServerElicitation`,
                      requestId: d(e.id),
                      request: e,
                      elicitation: t,
                    },
                  ];
            }) ?? null
          );
        },
        { isEqual: h.default, owner: (e) => e.threadId },
      )),
      (v = c(
        i,
        (e, { get: t }) => t(_, e)?.map(({ request: e }) => e.id) ?? null,
        { isEqual: h.default, owner: (e) => e.threadId },
      )),
      (y = c(
        i,
        (e, { get: t }) =>
          t(_, { hostId: e.hostId, threadId: e.threadId })?.find(
            ({ request: t }) => t.id === e.requestId,
          ) ?? null,
        { isEqual: h.default, owner: (e) => e.threadId },
      )));
  }))();
}
export { y as n, v as r, b as t };
//# sourceMappingURL=pending-mcp-server-elicitation-signals-4b3a9d911d64.js.map
