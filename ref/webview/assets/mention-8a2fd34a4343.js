import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  eln as n,
  f7t as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  d$t as a,
  f$t as o,
  xl as s,
  yl as c,
} from "./app-initial-69cd8dbddec5.js";
import { r as l, t as u } from "./mention-appearance-a51ed1c5c12e.js";
function d(e) {
  let n = (0, f.c)(8),
    { id: r, name: i, hostId: o } = e,
    s;
  n[0] !== o || n[1] !== r
    ? ((s = { id: r, hostId: o }), (n[0] = o), (n[1] = r), (n[2] = s))
    : (s = n[2]);
  let l = t(u, s),
    d = l?.skillIcon ?? void 0,
    m;
  n[3] === d ? (m = n[4]) : ((m = a(d)), (n[3] = d), (n[4] = m));
  let h = l?.displayName ?? i,
    g;
  return (
    n[5] !== m || n[6] !== h
      ? ((g = (0, p.jsx)(c, { icon: m, children: h })),
        (n[5] = m),
        (n[6] = h),
        (n[7] = g))
      : (g = n[7]),
    g
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = i()), r(), o(), s(), l(), (p = n()));
  }))();
}
m();
export { d as HostedSkillMention };
//# sourceMappingURL=mention-8a2fd34a4343.js.map
