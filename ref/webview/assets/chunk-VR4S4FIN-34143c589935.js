import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as r, r as i } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import { c as a, j as o } from "./chunk-WYO6CB5R-403bc397be3c.js";
var s, c, l;
function u() {
  return (u = e(() => {
    (o(),
      n(),
      i(),
      (s = r((e, n, r, i) => {
        e.attr(`class`, r);
        let { width: o, height: s, x: u, y: d } = c(e, n);
        a(e, s, o, i);
        let f = l(u, d, o, s, n);
        (e.attr(`viewBox`, f),
          t.debug(`viewBox configured: ${f} with padding: ${n}`));
      }, `setupViewPortForSVG`)),
      (c = r((e, t) => {
        let n = e.node()?.getBBox() || { width: 0, height: 0, x: 0, y: 0 };
        return {
          width: n.width + t * 2,
          height: n.height + t * 2,
          x: n.x,
          y: n.y,
        };
      }, `calculateDimensionsWithPadding`)),
      (l = r(
        (e, t, n, r, i) => `${e - i} ${t - i} ${n} ${r}`,
        `createViewBox`,
      )));
  }))();
}
export { s as n, u as t };
//# sourceMappingURL=chunk-VR4S4FIN-34143c589935.js.map
