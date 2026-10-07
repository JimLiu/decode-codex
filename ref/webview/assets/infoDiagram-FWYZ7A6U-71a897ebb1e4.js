import { n as e } from "./mermaid-parser.core-9ffe5a9fb28c.js";
import { n as t } from "./src-379c362fdf1f.js";
import { n } from "./chunk-Y2CYZVJY-ec17b93e265e.js";
import { c as r } from "./chunk-WYO6CB5R-99d91bb87f54.js";
import { a as i } from "./mermaid.core-2bb0614a5c95.js";
var a = {
    parse: n(async (n) => {
      let r = await e(`info`, n);
      t.debug(r);
    }, `parse`),
  },
  o = { version: `11.16.0` },
  s = {
    parser: a,
    db: { getVersion: n(() => o.version, `getVersion`) },
    renderer: {
      draw: n((e, n, a) => {
        t.debug(
          `rendering info diagram
` + e,
        );
        let o = i(n);
        (r(o, 100, 400, !0),
          o
            .append(`g`)
            .append(`text`)
            .attr(`x`, 100)
            .attr(`y`, 40)
            .attr(`class`, `version`)
            .attr(`font-size`, 32)
            .style(`text-anchor`, `middle`)
            .text(`v${a}`));
      }, `draw`),
    },
  };
export { s as diagram };
//# sourceMappingURL=infoDiagram-FWYZ7A6U-71a897ebb1e4.js.map
