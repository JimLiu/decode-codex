import { n as e } from "./src-4bdc44ea7402.js";
import { n as t } from "./chunk-Y2CYZVJY-ec17b93e265e.js";
import { c as n } from "./chunk-WYO6CB5R-ed021cafe78a.js";
var r = t((t, r, o, s) => {
    t.attr(`class`, o);
    let { width: c, height: l, x: u, y: d } = i(t, r);
    n(t, l, c, s);
    let f = a(u, d, c, l, r);
    (t.attr(`viewBox`, f),
      e.debug(`viewBox configured: ${f} with padding: ${r}`));
  }, `setupViewPortForSVG`),
  i = t((e, t) => {
    let n = e.node()?.getBBox() || { width: 0, height: 0, x: 0, y: 0 };
    return { width: n.width + t * 2, height: n.height + t * 2, x: n.x, y: n.y };
  }, `calculateDimensionsWithPadding`),
  a = t((e, t, n, r, i) => `${e - i} ${t - i} ${n} ${r}`, `createViewBox`);
export { r as t };
//# sourceMappingURL=chunk-VR4S4FIN-8270c912f536.js.map
