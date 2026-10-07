import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  Hz as n,
  KJt as r,
  R7t as i,
  Uz as a,
  cOt as o,
  f7t as s,
  iOt as c,
  ikt as l,
  mkt as u,
  ukt as d,
} from "./app-shared-122c56612a72.js";
var f;
function p() {
  return (p = e(() => {
    (s(),
      u(),
      a(),
      r(),
      c(),
      (f = i(t, ({ get: e }) => {
        let t = e(d);
        if (t.status !== `allowed`) return { status: t.status };
        let r = e(l);
        if (r == null) return { status: `denied` };
        let { data: i, isPending: a, isError: s } = e(n, r);
        if (a) return { status: `loading` };
        if (s) return { status: `error`, accountId: r };
        let c = i?.account_ordering
          .map((e) => i.accounts[e]?.account)
          .find((e) => e?.account_id === r);
        return c == null || !o(c.plan_type)
          ? { status: `denied` }
          : {
              status: `allowed`,
              accountId: r,
              isHipaaWorkspace: c.is_hipaa_compliant_workspace === !0,
            };
      })));
  }))();
}
export { p as n, f as t };
//# sourceMappingURL=agreements-access-d27c2a6788cb.js.map
