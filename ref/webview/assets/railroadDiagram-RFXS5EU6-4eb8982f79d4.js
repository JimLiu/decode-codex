import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as r } from "./chunk-5TONJI2A-33abea505b35.js";
import { n as i, r as a } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import { j as o } from "./chunk-WYO6CB5R-403bc397be3c.js";
import { t as s } from "./chunk-VAUOI2AC-7dddaeaa53fd.js";
import {
  i as c,
  n as l,
  r as u,
  t as d,
} from "./chunk-MOJQB5TN-b2a1efcb5fb0.js";
import { n as f, t as p } from "./chunk-JWPE2WC7-dd581fb60828.js";
import { n as m, t as h } from "./mermaid-parser.core-c50210ff603d.js";
var g, _, v, y, b;
function x() {
  return (x = e(() => {
    (u(),
      p(),
      s(),
      o(),
      n(),
      a(),
      m(),
      (g = r().Railroad.parser.LangiumParser),
      (_ = i((e) => {
        switch (e.$type) {
          case `RailroadTerminalExpr`:
            return { type: `terminal`, value: e.value };
          case `RailroadNonTerminalExpr`:
            return { type: `nonterminal`, name: e.name };
          case `RailroadSpecialExpr`:
            return { type: `special`, text: e.text };
          case `RailroadSequenceExpr`: {
            let t = e.elements.map(_);
            return t.length === 1 ? t[0] : { type: `sequence`, elements: t };
          }
          case `RailroadChoiceExpr`: {
            let t = e.alternatives.map(_);
            return t.length === 1 ? t[0] : { type: `choice`, alternatives: t };
          }
          case `RailroadOptionalExpr`:
            return { type: `optional`, element: _(e.element) };
          case `RailroadOneOrMoreExpr`:
            return {
              type: `repetition`,
              element: _(e.element),
              min: 1,
              max: 1 / 0,
            };
          case `RailroadZeroOrMoreExpr`:
            return {
              type: `repetition`,
              element: _(e.element),
              min: 0,
              max: 1 / 0,
            };
          default:
            throw Error(`Unsupported railroad expression: ${e.$type}`);
        }
      }, `transformExpression`)),
      (v = i(
        (e) => ({ name: e.name, definition: _(e.definition) }),
        `transformRule`,
      )),
      (y = i((e) => {
        (f(e, d),
          e.title && d.setTitle(e.title),
          e.rules.map((e) => d.addRule(v(e))));
      }, `populateDb`)),
      (b = {
        parser: {
          parse: i((e) => {
            (d.clear(), t.debug(`[Railroad Parser] Starting Langium parse`));
            let n = g.parse(e);
            if (n.lexerErrors.length > 0 || n.parserErrors.length > 0)
              throw new h(n);
            let r = n.value;
            (t.debug(`[Railroad Parser] Parsed rules:`, r.rules.length),
              y(r),
              t.debug(`[Railroad Parser] Parse complete`));
          }, `parse`),
          parser: { yy: d },
        },
        db: d,
        renderer: c,
        styles: l,
      }));
  }))();
}
x();
export { b as diagram };
//# sourceMappingURL=railroadDiagram-RFXS5EU6-4eb8982f79d4.js.map
