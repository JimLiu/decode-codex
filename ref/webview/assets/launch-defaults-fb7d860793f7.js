import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  D$ as n,
  GJt as r,
  IDt as i,
  KJt as a,
  P$ as o,
  P7t as s,
  R7t as c,
  RDt as l,
  UTt as u,
  WTt as d,
  XI as f,
  ZI as p,
  _1 as m,
  eL as h,
  f7t as g,
  hEt as _,
  mEt as v,
  v1 as y,
} from "./app-shared-122c56612a72.js";
import {
  $N as b,
  $rn as x,
  BSn as S,
  KLn as C,
  LZ as w,
  QSn as T,
  Qrn as E,
  YLn as D,
  YZ as O,
  ZLn as k,
  eP as A,
  hzt as j,
  pzt as M,
  sQ as N,
  zZ as P,
} from "./app-initial-69cd8dbddec5.js";
var F, I, L, R;
function z() {
  return (z = e(() => {
    (g(),
      t(),
      y(),
      S(),
      O(),
      M(),
      D(),
      f(),
      a(),
      E(),
      o(),
      u(),
      v(),
      b(),
      P(),
      (F = c(r, ({ get: e }) => e(_))),
      (I = c(r, ({ get: e }) => e(C) !== `chat`)),
      (L = s(r, (e, { get: t }) => {
        let n = null;
        e != null &&
          (n = T(e.projectId)
            ? e.projectId
            : (h(e.projectId, t(d), t(p)) ?? null));
        let r = t(j, {
          enforceAccess: k({ windowType: `electron`, workModeEnabled: !0 }),
          homeComposerMode: `work`,
          routeProjectId: n,
          selectedChatGptProjectId: n,
          selectedWorkProject: e,
        });
        return {
          projectId: n,
          runLocation: r,
          useAsbDirect: t(m) && r.effectiveLocation === `cloud` && n == null,
        };
      })),
      (R = s(n, ({ accountId: e, pageId: t }, { get: n, scope: r }) => {
        let a = n(A),
          o = a?.getSession(r);
        if (
          (a != null && r.value.persistentWorkspace?.key !== `/space`) ||
          o?.conversationId != null
        )
          return !1;
        if (e != null && w(r, e, t) != null && n(N)?.hasConversation) return !0;
        if (!n(l)) return n(i);
        if (!n(F)) return !1;
        let s = n(L, o == null ? null : n(x, o.clientThreadId));
        return s.runLocation.effectiveLocation === `cloud` && !s.useAsbDirect;
      })));
  }))();
}
export { L as a, R as i, I as n, F as r, z as t };
//# sourceMappingURL=launch-defaults-fb7d860793f7.js.map
