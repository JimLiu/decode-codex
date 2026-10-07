import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gjt as r,
  Gvt as i,
  KJt as a,
  Wjt as o,
  f7t as s,
  k7t as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  let t = e.data[0];
  if (t == null) return null;
  let n = null;
  for (let e = t.items.length - 1; e >= 0; e--) {
    let r = t.items[e];
    if (
      r != null &&
      `type` in r &&
      r.type === `agentMessage` &&
      r.text.trim().length !== 0 &&
      ((n ??= r), r.phase === `final_answer`)
    )
      return r.text;
  }
  return n?.text ?? null;
}
var u, d, f, p, m;
function h() {
  return (h = e(() => {
    (s(),
      i(),
      a(),
      r(),
      (u = 2),
      (d = 250),
      (f = 100),
      (p = class extends Error {}),
      (m = c(
        n,
        ({
          activationId: e,
          conversationId: n,
          isTurnLive: r,
          threadId: i,
        }) => ({
          enabled: e != null && n != null && i != null,
          queryFn: async () => {
            if (n == null || i == null) return null;
            let e = l(
              await t.safeGet(`/flora/subagent/thread/turns`, {
                parameters: {
                  query: { conversationId: n, threadId: i, limit: 1 },
                },
              }),
            );
            if (e == null)
              throw new p(`Subagent final response is not available yet`);
            return e;
          },
          queryKey: [`chatgpt-subagent-final-response`, n, i, e],
          refetchOnWindowFocus: !1,
          retryOnMount: !r,
          retry: (e, t) => t instanceof p && e < u,
          retryDelay: (e) => Math.min(d * 2 ** e + Math.random() * f, 1e3),
          staleTime: o.INFINITE,
        }),
      )));
  }))();
}
export { h as n, m as t };
//# sourceMappingURL=chatgpt-subagent-final-response-query-d70bf714bf9b.js.map
