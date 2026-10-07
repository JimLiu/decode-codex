import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as n,
  KJt as r,
  Lun as i,
  R7t as a,
  Uz as o,
  f7t as s,
  ikt as c,
  lkt as l,
  mkt as u,
  njt as d,
  ukt as f,
} from "./app-shared-122c56612a72.js";
var p, m;
function h() {
  return (h = e(() => {
    ((p = t(i(), 1)),
      s(),
      u(),
      r(),
      o(),
      (m = a(
        n,
        ({ get: e }) => {
          let t = e(f);
          if (t.status === `loading`) return { status: `loading` };
          let n = e(c),
            r = e(l);
          if (t.status !== `allowed` || n == null || r == null)
            return { status: `unavailable` };
          let i = e(d, n);
          return i.isError
            ? { status: `error` }
            : i.data == null
              ? { status: `loading` }
              : i.data.features?.includes(`canvas_code_execution`)
                ? {
                    status: `allowed`,
                    accountId: n,
                    userId: r,
                    networkAccessEnabled: i.data.features.includes(
                      `canvas_code_network_access`,
                    ),
                  }
                : { status: `unavailable` };
        },
        { isEqual: p.default },
      )));
  }))();
}
export { h as n, m as t };
//# sourceMappingURL=code-execution-account-policy-998131fa621e.js.map
