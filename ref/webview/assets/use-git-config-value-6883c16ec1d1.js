import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  KR as t,
  _7t as n,
  f7t as r,
  hht as i,
  lht as a,
  qR as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
function c(e, r, i, o, s, c) {
  let u = (0, l.c)(11),
    d;
  u[0] !== e || u[1] !== r
    ? ((d = e == null ? null : { cwd: e, hostConfig: r }),
      (u[0] = e),
      (u[1] = r),
      (u[2] = d))
    : (d = u[2]);
  let f;
  u[3] === c ? (f = u[4]) : ((f = a(c, null)), (u[3] = c), (u[4] = f));
  let p;
  return (
    u[5] !== i || u[6] !== s || u[7] !== o || u[8] !== d || u[9] !== f
      ? ((p = { key: i, operationSource: s, lookup: d, scope: o, ...f }),
        (u[5] = i),
        (u[6] = s),
        (u[7] = o),
        (u[8] = d),
        (u[9] = f),
        (u[10] = p))
      : (p = u[10]),
    n(t, p)
  );
}
var l;
function u() {
  return (u = e(() => {
    ((l = s()), r(), o(), i());
  }))();
}
export { c as n, u as t };
//# sourceMappingURL=use-git-config-value-6883c16ec1d1.js.map
