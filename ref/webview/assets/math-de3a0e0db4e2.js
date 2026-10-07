import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return e > 1 ? 0 : e < -1 ? d : Math.acos(e);
}
function n(e) {
  return e >= 1 ? f : e <= -1 ? -f : Math.asin(e);
}
var r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((r = Math.abs),
      (i = Math.atan2),
      (a = Math.cos),
      (o = Math.max),
      (s = Math.min),
      (c = Math.sin),
      (l = Math.sqrt),
      (u = 1e-12),
      (d = Math.PI),
      (f = d / 2),
      (p = 2 * d));
  }))();
}
export {
  a,
  m as c,
  d,
  c as f,
  i,
  o as l,
  p as m,
  t as n,
  u as o,
  l as p,
  n as r,
  f as s,
  r as t,
  s as u,
};
//# sourceMappingURL=math-de3a0e0db4e2.js.map
