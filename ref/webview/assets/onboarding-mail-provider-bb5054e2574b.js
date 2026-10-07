import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EOt as t,
  GJt as n,
  Gjt as r,
  KJt as i,
  Wjt as a,
  fOt as o,
  iOt as s,
  wOt as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  if (e == null) return null;
  let t = e.lastIndexOf(`@`);
  if (t <= 0) return null;
  let n = e
    .slice(t + 1)
    .trim()
    .toLowerCase();
  return n.length === 0 ? null : n;
}
function u({
  debugOverride: e,
  detectedProvider: t,
  emailDomain: n,
  isError: r,
}) {
  return e ?? t ?? (n == null || r ? `other` : null);
}
function d(e, t) {
  return e === `other` ? (o(t) ? `microsoft` : `google`) : e;
}
function f(e, t) {
  return t === `microsoft` ? (p[e] ?? e) : e;
}
var p, m;
function h() {
  return (h = e(() => {
    (i(),
      r(),
      s(),
      t(),
      (p = {
        gmail: `outlook-email`,
        "google-calendar": `outlook-calendar`,
        "google-drive": `sharepoint`,
        slack: `teams`,
      }),
      (m = c(n, `email-domain-mail-provider`, (e) => ({
        enabled: e != null,
        params: e == null ? void 0 : { domain: e },
        retry: 2,
        staleTime: a.FIVE_MINUTES,
      }))));
  }))();
}
export { d as a, f as i, l as n, h as o, u as r, m as t };
//# sourceMappingURL=onboarding-mail-provider-bb5054e2574b.js.map
