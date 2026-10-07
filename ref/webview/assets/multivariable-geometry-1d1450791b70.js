import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = (e, t, n) => ({ x: e, y: t, z: n })),
      (n = (e, n) => t(e.x + n.x, e.y + n.y, e.z + n.z)),
      (r = (e, n) => t(e.x * n, e.y * n, e.z * n)),
      (i = (e, t) => e.x * t.x + e.y * t.y + e.z * t.z),
      (a = (e, n) =>
        t(e.y * n.z - e.z * n.y, e.z * n.x - e.x * n.z, e.x * n.y - e.y * n.x)),
      (o = (e) => Math.hypot(e.x, e.y, e.z)),
      (s = (e) => {
        let n = o(e);
        return n > 0 ? r(e, 1 / n) : t(0, 0, 0);
      }),
      (c = (e, t, n) =>
        Array.from({ length: n }, (r, i) =>
          n === 1 ? e : e + ((t - e) * i) / (n - 1),
        )),
      (l = ({
        center: e = t(0, 0, 0),
        radius: i,
        normal: o = t(0, 0, 1),
        count: l = 48,
        endAngle: u = Math.PI * 2,
      }) => {
        let d = s(o),
          f = Math.abs(d.z) < 0.88 ? t(0, 0, 1) : t(0, 1, 0),
          p = s(a(d, f)),
          m = s(a(d, p));
        return c(0, u, l).map((t) =>
          n(e, n(r(p, i * Math.cos(t)), r(m, i * Math.sin(t)))),
        );
      }));
  }))();
}
export { s as a, c, o as i, r as l, i as n, t as o, u as r, l as s, n as t };
//# sourceMappingURL=multivariable-geometry-1d1450791b70.js.map
