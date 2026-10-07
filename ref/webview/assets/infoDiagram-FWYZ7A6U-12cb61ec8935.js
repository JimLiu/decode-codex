import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as r, r as i } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import { c as a, j as o } from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as s, t as c } from "./chunk-VAUOI2AC-7dddaeaa53fd.js";
import { n as l, r as u } from "./mermaid-parser.core-c50210ff603d.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (c(),
      o(),
      n(),
      i(),
      l(),
      (d = {
        parse: r(async (e) => {
          let n = await u(`info`, e);
          t.debug(n);
        }, `parse`),
      }),
      (f = { version: `11.16.0` }),
      (p = {
        parser: d,
        db: { getVersion: r(() => f.version, `getVersion`) },
        renderer: {
          draw: r((e, n, r) => {
            t.debug(
              `rendering info diagram
` + e,
            );
            let i = s(n);
            (a(i, 100, 400, !0),
              i
                .append(`g`)
                .append(`text`)
                .attr(`x`, 100)
                .attr(`y`, 40)
                .attr(`class`, `version`)
                .attr(`font-size`, 32)
                .style(`text-anchor`, `middle`)
                .text(`v${r}`));
          }, `draw`),
        },
      }));
  }))();
}
m();
export { p as diagram };
//# sourceMappingURL=infoDiagram-FWYZ7A6U-12cb61ec8935.js.map
