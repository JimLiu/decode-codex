import { n as e } from "./src-2b7a6d9fe4c4.js";
import { n as t } from "./mermaid-parser.core-9ffe5a9fb28c.js";
import { n } from "./chunk-Y2CYZVJY-ec17b93e265e.js";
import { c as r } from "./chunk-WYO6CB5R-744dbd25c229.js";
import { a as i } from "./mermaid.core-cf33bb7e5cda.js";
var a = {
    parse: n(async (n) => {
      let r = await t(`info`, n);
      e.debug(r);
    }, `parse`),
  },
  o = { version: `11.16.0` },
  s = {
    parser: a,
    db: { getVersion: n(() => o.version, `getVersion`) },
    renderer: {
      draw: n((t, n, a) => {
        e.debug(
          `rendering info diagram
` + t,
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
//# sourceMappingURL=infoDiagram-FWYZ7A6U-bb3c78f73b41.js.map
