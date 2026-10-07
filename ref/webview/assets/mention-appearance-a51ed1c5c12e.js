import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  Nq as r,
  P7t as i,
  Rk as a,
  XH as o,
  YH as s,
  ZH as c,
  f7t as l,
  jq as u,
  zk as d,
} from "./app-shared-122c56612a72.js";
import {
  i as f,
  r as p,
  t as m,
} from "./hosted-template-catalog-f7b775a076c7.js";
import {
  d as h,
  i as g,
  n as _,
  s as v,
  u as y,
} from "./state-e2a682c3e7b0.js";
var b, x;
function S() {
  return (S = e(() => {
    (l(),
      f(),
      s(),
      d(),
      n(),
      r(),
      _(),
      (b = i(t, ({ id: e, hostId: t }, { get: n }) => {
        let r = n(h);
        if (r == null) return;
        let i = n(v) === !0,
          s = i ? n(y, `installed`) : void 0,
          l = s?.data?.find((t) => t.id === e);
        if (l != null) return l.permissions?.can_read === !1 ? void 0 : m(l);
        let d =
            c(t) &&
            n(a, t).data?.find((e) => e.name === `plugins`)?.enabled !== !1,
          f = d
            ? n(o, { accountId: r.accountId, hostId: t, roots: void 0 })
            : void 0,
          _ =
            f?.data == null
              ? void 0
              : p(f.data).find(
                  ({ skill: t }) => t.plugin_release_skill_id === e,
                );
        if (_ != null)
          return u(
            _.skill.interface?.display_name?.trim() || _.skill.name,
            _.type,
          );
        if (!i || s?.data == null || (d && f?.data == null)) return;
        let { data: b } = n(g, e);
        return b == null || b.permissions?.can_read === !1 ? void 0 : m(b);
      })),
      (x = i(t, ({ ids: e, hostId: t }, { get: n }) => {
        let r = new Map();
        for (let i of e) {
          let e = n(b, { id: i, hostId: t });
          e != null && r.set(i, e);
        }
        return r;
      })));
  }))();
}
export { x as n, S as r, b as t };
//# sourceMappingURL=mention-appearance-a51ed1c5c12e.js.map
