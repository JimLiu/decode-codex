import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./src-f675cd36b3cb.js";
import { o as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as r, r as i } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import { j as a, x as o } from "./chunk-WYO6CB5R-403bc397be3c.js";
var s;
function c() {
  return (c = e(() => {
    (a(),
      i(),
      t(),
      (s = r((e) => {
        let { securityLevel: t } = o(),
          r = n(`body`);
        if (t === `sandbox`) {
          let t = n(`#i${e}`).node()?.contentDocument ?? document;
          r = n(t.body);
        }
        return r.select(`#${e}`);
      }, `selectSvgElement`)));
  }))();
}
export { s as n, c as t };
//# sourceMappingURL=chunk-VAUOI2AC-7dddaeaa53fd.js.map
