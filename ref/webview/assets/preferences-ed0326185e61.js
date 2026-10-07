import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DCt as t,
  GJt as n,
  KJt as r,
  OCt as i,
  P7t as a,
  aqt as o,
  f7t as s,
  rqt as c,
} from "./app-shared-122c56612a72.js";
function l() {
  try {
    return typeof window < `u` && window.localStorage.getItem(f) === `true`;
  } catch {
    return !1;
  }
}
function u(e, t, n) {
  e.set(p, (e) => ({ ...e, [t]: n }));
}
var d, f, p, m;
function h() {
  return (h = e(() => {
    (s(),
      r(),
      o(),
      t(),
      (d = `personal-finance-sensitive-values-hidden-by-account-v1`),
      (f = `mattress.ledger.sensitiveValuesHidden`),
      (p = i(d, {})),
      (m = a(n, (e, { get: t }) => {
        let n =
          t(p) ??
          c(`personal-finance-sensitive-values-hidden-by-account-v1`, {});
        return e == null ? !1 : Object.hasOwn(n, e) ? n[e] === !0 : l();
      })));
  }))();
}
export { m as n, u as r, h as t };
//# sourceMappingURL=preferences-ed0326185e61.js.map
