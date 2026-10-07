import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  c as t,
  l as n,
  s as r,
  t as i,
  u as a,
} from "./build-graph-data-26a534f8bbfd.js";
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (r(),
      a(),
      (o = (e, t) => {
        let n = (e[0] + e[1]) / 2,
          r = t / 2;
        return [n - r, n + r];
      }),
      (s = (e) => (e === `thumbnail` ? n : t)),
      (c = (e, n, r = t) => {
        if (n !== `thumbnail`)
          return { xDomain: e.xDomain, yDomain: e.yDomain };
        let i = s(n),
          a = e.xDomain[1] - e.xDomain[0],
          c = e.yDomain[1] - e.yDomain[0],
          l = (i.height * r.width) / (i.width * r.height);
        if (l > 1.000000001)
          return { xDomain: e.xDomain, yDomain: o(e.yDomain, c * l) };
        let u = (i.width * r.height) / (i.height * r.width);
        return u > 1.000000001
          ? { xDomain: o(e.xDomain, a * u), yDomain: e.yDomain }
          : { xDomain: e.xDomain, yDomain: e.yDomain };
      }),
      (l = (e, t, n, r, a) => {
        if (r !== `thumbnail`) return i(e, t, n, void 0, a);
        let o = i(e, t, n, void 0, a);
        return o ? i(e, t, c(o, r), s(r), a) : null;
      }),
      (u = (e) =>
        e === `thumbnail`
          ? { canvasSize: s(e), svgStyle: { width: `100%`, height: `100%` } }
          : {}));
  }))();
}
export { d as a, c as i, s as n, u as r, l as t };
//# sourceMappingURL=math-block-graph-thumbnail-6ff2494315d2.js.map
