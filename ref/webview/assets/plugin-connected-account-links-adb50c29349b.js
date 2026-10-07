import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  DCt as n,
  GJt as r,
  Hdn as i,
  KJt as a,
  OCt as o,
  P7t as s,
  XG as c,
  aqt as l,
  f7t as u,
  fqt as d,
  qG as f,
  rqt as p,
  udn as m,
} from "./app-shared-122c56612a72.js";
function h(e, t, n) {
  (d(y, {
    entries: { [v(t)]: n == null ? null : { value: n } },
    maxEntries: 100,
  }),
    e.set(x, p(y, {})));
}
function g(e, t) {
  let n = f(t);
  return e.filter(
    (e) =>
      f(e.connector_id) === n &&
      e.visibility !== `HIDDEN` &&
      !e.id.startsWith(`implicit_link::`),
  );
}
function _(e, t, n) {
  return e.some(
    (e) =>
      c(e, t) &&
      e.auth_type === `OAUTH` &&
      e.connector_status !== `DISABLED_BY_ADMIN` &&
      e.unavailable_reason == null &&
      e.owners.some((e) => e.type === `USER` && e.id === n),
  );
}
function v({ accountId: e, userId: t, appId: n }) {
  return JSON.stringify([e, t, n]);
}
var y, b, x, S;
function C() {
  return (C = e(() => {
    (u(),
      m(),
      a(),
      l(),
      n(),
      (y = `selected-plugin-links-v1`),
      (b = t(i(), i().nullable().catch(null)).catch({})),
      (x = o(y, {}, { coerceStoredValue: (e) => b.parse(e) })),
      (S = s(r, (e, { get: t }) => t(x)[v(e)] ?? null)));
  }))();
}
export { h as a, S as i, _ as n, C as r, g as t };
//# sourceMappingURL=plugin-connected-account-links-adb50c29349b.js.map
