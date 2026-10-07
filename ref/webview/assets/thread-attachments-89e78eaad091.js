import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  TM as r,
  UJt as i,
  WJt as a,
  ZA as o,
  dFt as s,
  f7t as c,
  fFt as l,
  ikt as u,
  k7t as d,
  kLt as f,
  lFt as p,
  lkt as m,
  mkt as h,
  pFt as g,
  rRt as _,
} from "./app-shared-122c56612a72.js";
var v;
function y() {
  return (y = e(() => {
    (g(),
      c(),
      a(),
      l(),
      o(),
      h(),
      n(),
      (v = d(
        t,
        (e, { get: t, scope: n }) => ({
          enabled:
            t(u) != null && t(s, e.hostId) && t(p, e.hostId) === `connected`,
          queryKey: [`orbit-attached-thread`, e.hostId, e.threadId, t(u), t(m)],
          queryFn: async () => {
            let { thread: t } = await i(n, e.hostId).readThread(e.threadId, {
                includeTurns: !1,
                requestOptions: {
                  priority: `background`,
                  source: `thread_hydration`,
                },
              }),
              { environmentConfigId: a, environments: o } = f(
                t,
                n.get(r, { hostId: e.hostId, conversationId: e.threadId }),
                `stored`,
              );
            return t.parentThreadId != null ||
              (typeof t.source == `object` && `subAgent` in t.source)
              ? {
                  environmentConfigId: a,
                  environments: o,
                  name: _(t) ?? t.name,
                  kind: `subagent`,
                }
              : {
                  environmentConfigId: a,
                  environments: o,
                  name: t.name,
                  kind: t.source === `unknown` ? `unknown` : `thread`,
                };
          },
          staleTime: 6e4,
          retry: 1,
        }),
        { owner: (e) => e.threadId },
      )));
  }))();
}
export { y as n, v as t };
//# sourceMappingURL=thread-attachments-89e78eaad091.js.map
