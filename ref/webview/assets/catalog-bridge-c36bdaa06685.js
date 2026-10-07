import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  cfn as r,
  f7t as i,
  m7t as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import {
  Hrn as s,
  K_n as c,
  L_n as l,
  P_n as u,
  R_n as d,
  Wrn as f,
  X_n as p,
} from "./app-initial-69cd8dbddec5.js";
function m() {
  let e = (0, _.c)(3),
    n = a(t),
    r,
    i;
  return (
    e[0] === n
      ? ((r = e[1]), (i = e[2]))
      : ((r = () => n.watch(h)), (i = [n]), (e[0] = n), (e[1] = r), (e[2] = i)),
    (0, v.useEffect)(r, i),
    null
  );
}
function h(e) {
  e.get(c) && (e.get(d, { enabled: !1 }).data ?? l(e).catch(g));
}
function g() {}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = o()), i(), (v = r()), p(), f(), s(), n(), u());
  }))();
}
y();
export { m as EnvironmentCatalogBridge };
//# sourceMappingURL=catalog-bridge-c36bdaa06685.js.map
