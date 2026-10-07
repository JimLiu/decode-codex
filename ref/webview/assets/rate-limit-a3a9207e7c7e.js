import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  F7t as t,
  GJt as n,
  KJt as r,
  L7t as i,
  Ldn as a,
  Ndn as o,
  Rdn as s,
  Wdn as c,
  _dn as l,
  f7t as u,
  udn as d,
} from "./app-shared-122c56612a72.js";
function f(e) {
  return e.is_enterprise_install !== !1 && e.enterprise_id?.startsWith(`E`)
    ? { kind: `organization`, enterpriseId: e.enterprise_id }
    : e.workspace_id?.startsWith(`T`)
      ? { kind: `workspace`, workspaceId: e.workspace_id }
      : null;
}
function p(e) {
  return (
    e.find((e) => e.is_enterprise_install ?? f(e)?.kind === `organization`) ??
    e[0]
  );
}
var m;
function h() {
  return (h = e(() => {
    (d(),
      (m = c([
        l([
          `failed`,
          `authorization`,
          `permissions`,
          `workspace`,
          `account`,
          `approval-required`,
        ]),
        s({ kind: o(`rate-limited`), retryAtMs: a().nonnegative().optional() }),
      ])));
  }))();
}
function g(e, t, n) {
  if (typeof n == `object` && n.retryAtMs != null) {
    let r = n.retryAtMs;
    e.set(_, t, (e) => Math.max(e ?? 0, r));
  }
}
var _, v;
function y() {
  return (y = e(() => {
    (u(),
      r(),
      (_ = i(n, (e) => void 0)),
      (v = t(
        n,
        (e) => e != null && Date.now() < e,
        (e, { set: t }) => {
          if (e == null) return;
          let n,
            r = () => {
              let i = e - Date.now();
              (t(i > 0), i > 0 && (n = setTimeout(r, Math.min(i, 2147483647))));
            };
          return (r(), () => clearTimeout(n));
        },
        { autoDispose: !0 },
      )));
  }))();
}
export { p as a, m as c, _ as i, g as n, f as o, v as r, h as s, y as t };
//# sourceMappingURL=rate-limit-a3a9207e7c7e.js.map
