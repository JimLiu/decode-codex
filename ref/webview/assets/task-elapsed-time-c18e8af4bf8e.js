import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import {
  G2t as i,
  _Ht as a,
  gHt as o,
  q2t as s,
} from "./app-initial-69cd8dbddec5.js";
import { Um as c, Wm as l } from "./app-primary-1a9a7a89414a.js";
function u(e) {
  let t = (0, d.c)(7),
    { startedAtMs: n } = e,
    r = s(),
    i;
  t[0] === r ? (i = t[1]) : ((i = r.getTime()), (t[0] = r), (t[1] = i));
  let [o, l] = (0, f.useState)(i),
    u;
  (t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = () => l(Date.now())), (t[2] = u))
    : (u = t[2]),
    a(u, 1e3));
  let m = Math.max(o - n, 0),
    h;
  t[3] === m ? (h = t[4]) : ((h = c(m)), (t[3] = m), (t[4] = h));
  let g;
  return (
    t[5] === h
      ? (g = t[6])
      : ((g = (0, p.jsx)(`span`, { children: h })), (t[5] = h), (t[6] = g)),
    g
  );
}
var d, f, p;
function m() {
  return (m = e(() => {
    ((d = r()), (f = t()), i(), l(), o(), (p = n()));
  }))();
}
export { m as n, u as t };
//# sourceMappingURL=task-elapsed-time-c18e8af4bf8e.js.map
