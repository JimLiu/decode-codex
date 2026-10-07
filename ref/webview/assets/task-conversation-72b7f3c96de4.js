import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  L7t as r,
  W7t as i,
  f7t as a,
  ikt as o,
  mkt as s,
} from "./app-shared-122c56612a72.js";
import {
  a as c,
  d as l,
  i as u,
  l as d,
  n as f,
  s as p,
} from "./state-bd6292c4e270.js";
import { n as m, t as h } from "./team-state-537c4b834b6b.js";
function g(e, t, n) {
  let r = e.get(o);
  (e.set(_, t),
    e.set(v, r, (e) => [
      t,
      ...e.filter(
        (e) => e.source !== t.source || e.automationId !== t.automationId,
      ),
    ]),
    n == null
      ? e.set(c, r, !1)
      : (e.set(p, r, (e) => (e == null || e.includes(n) ? e : [...e, n])),
        e.set(m, r, (e) => ({ ...e, [n]: !1 }))));
  let i = e.get(d, r);
  l(i).includes(`active`) ||
    e.set(d, r, Array.isArray(i) ? [...i, `active`] : `active`);
  let a = n == null ? `personal` : `team`,
    s = e.get(u, r);
  s !== `all` &&
    s !== a &&
    (typeof s != `object` || s.teamId !== n) &&
    e.set(u, r, `all`);
}
var _, v;
function y() {
  return (y = e(() => {
    (a(), s(), n(), f(), h(), (_ = i(t, () => null)), (v = r(t, (e) => [])));
  }))();
}
export { v as i, _ as n, g as r, y as t };
//# sourceMappingURL=task-conversation-72b7f3c96de4.js.map
