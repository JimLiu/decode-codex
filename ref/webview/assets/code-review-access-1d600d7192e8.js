import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  GJt as n,
  KJt as r,
  QMt as i,
  R7t as a,
  SDt as o,
  f7t as s,
  fOt as c,
  iOt as l,
  kDt as u,
  rNt as d,
  wDt as f,
} from "./app-shared-122c56612a72.js";
import { Ivn as p, Lvn as m } from "./app-initial-69cd8dbddec5.js";
import { Ub as h, Vb as g } from "./app-primary-1a9a7a89414a.js";
var _, v;
function y() {
  return (y = e(() => {
    (s(),
      t(),
      h(),
      m(),
      r(),
      i(),
      l(),
      (_ = a(n, ({ get: e }) => {
        let t = e(o);
        if (t.authLoading) return `loading`;
        let n =
          t.authMethod === `chatgpt` && t.accountId != null && c(t.plan)
            ? e(u, t.accountId)
            : null;
        return g(t.plan ?? void 0, t.authMethod, {
          isLoading: t.accountInfoLoading || n?.isPending === !0,
          hasErrors: t.accountInfoError || n?.isError === !0,
          hasWorkspaceEnabledCodex: n?.data?.beta_settings.wham_access === !0,
          needsOnboarding: !1,
        });
      })),
      (v = a(n, ({ get: e }) => {
        let t = e(_),
          n = e(p),
          r = e(f),
          i = {
            visible: t === `enabled`,
            pending: t === `loading`,
            error: t === `error`,
          },
          a = {
            visible: r.status === `allowed`,
            pending: r.status === `loading`,
            error: r.status === `error`,
          };
        return {
          cloud: i,
          app: {
            visible: n && a.visible,
            pending: e(d) || (n && a.pending),
            error: n && a.error,
          },
        };
      })));
  }))();
}
export { y as n, v as t };
//# sourceMappingURL=code-review-access-1d600d7192e8.js.map
