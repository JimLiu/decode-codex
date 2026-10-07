import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Gjt as t,
  JR as n,
  Wjt as r,
  YR as i,
  _7t as a,
  f7t as o,
  hht as s,
  lht as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
var u, d;
function f() {
  return (f = e(() => {
    (i(),
      (u = n({
        method: `submodule-paths`,
        getParams: (e) => ({
          operationSource: e.operationSource,
          root: e.root,
        }),
        getOptions: (e) => ({ select: (e) => e.paths, staleTime: e.staleTime }),
      })),
      (d = u.fromTarget$));
  }))();
}
function p(e, t, n, i) {
  let o = (0, m.c)(9),
    s;
  o[0] === i ? (s = o[1]) : ((s = c(i, r.ONE_MINUTE)), (o[0] = i), (o[1] = s));
  let l;
  o[2] !== e || o[3] !== t
    ? ((l = e == null ? null : { cwd: e, hostConfig: t }),
      (o[2] = e),
      (o[3] = t),
      (o[4] = l))
    : (l = o[4]);
  let u;
  return (
    o[5] !== n || o[6] !== s || o[7] !== l
      ? ((u = { ...s, operationSource: n, lookup: l }),
        (o[5] = n),
        (o[6] = s),
        (o[7] = l),
        (o[8] = u))
      : (u = o[8]),
    a(d, u)
  );
}
var m;
function h() {
  return (h = e(() => {
    ((m = l()), o(), t(), s(), f());
  }))();
}
export { p as n, h as t };
//# sourceMappingURL=use-git-submodule-paths-b123f0b27d2b.js.map
