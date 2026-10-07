import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Gdn as n,
  HMt as r,
  Hdn as i,
  Rdn as a,
  UMt as o,
  sfn as s,
  udn as c,
} from "./app-shared-122c56612a72.js";
function l() {
  let e = (0, f.c)(2),
    { value: t } = o(p),
    n;
  return (e[0] === t ? (n = e[1]) : ((n = u(t)), (e[0] = t), (e[1] = n)), n);
}
function u(e) {
  let t = {},
    n = h.parse(e);
  for (let [e, r] of Object.entries(n.skill_markdown_by_id ?? {})) {
    let n = m.safeParse(r);
    n.success && (t[e] = n.data);
  }
  return t;
}
function d(e, t) {
  return e[t];
}
var f, p, m, h;
function g() {
  return (g = e(() => {
    ((f = s()),
      c(),
      r(),
      (p = `1852350085`),
      (m = i().refine((e) => e.trim().length > 0)),
      (h = a({ skill_markdown_by_id: t(i(), n()).optional() }).catch({
        skill_markdown_by_id: {},
      })));
  }))();
}
export { g as n, l as r, d as t };
//# sourceMappingURL=recommended-skill-statsig-overrides-f378fd5e9ef9.js.map
