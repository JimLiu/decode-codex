import { n as e } from "./src-4bdc44ea7402.js";
import { g as t, t as n } from "./mermaid-parser.core-9ffe5a9fb28c.js";
import { n as r } from "./chunk-Y2CYZVJY-ec17b93e265e.js";
import "./chunk-WYO6CB5R-ed021cafe78a.js";
import { n as i, r as a, t as o } from "./chunk-MOJQB5TN-4345b7ad70e4.js";
import { t as s } from "./chunk-JWPE2WC7-b64131fd37b9.js";
import "./mermaid.core-8e6053ffe3e8.js";
var c = t().Railroad.parser.LangiumParser,
  l = r((e) => {
    switch (e.$type) {
      case `RailroadTerminalExpr`:
        return { type: `terminal`, value: e.value };
      case `RailroadNonTerminalExpr`:
        return { type: `nonterminal`, name: e.name };
      case `RailroadSpecialExpr`:
        return { type: `special`, text: e.text };
      case `RailroadSequenceExpr`: {
        let t = e.elements.map(l);
        return t.length === 1 ? t[0] : { type: `sequence`, elements: t };
      }
      case `RailroadChoiceExpr`: {
        let t = e.alternatives.map(l);
        return t.length === 1 ? t[0] : { type: `choice`, alternatives: t };
      }
      case `RailroadOptionalExpr`:
        return { type: `optional`, element: l(e.element) };
      case `RailroadOneOrMoreExpr`:
        return {
          type: `repetition`,
          element: l(e.element),
          min: 1,
          max: 1 / 0,
        };
      case `RailroadZeroOrMoreExpr`:
        return {
          type: `repetition`,
          element: l(e.element),
          min: 0,
          max: 1 / 0,
        };
      default:
        throw Error(`Unsupported railroad expression: ${e.$type}`);
    }
  }, `transformExpression`),
  u = r(
    (e) => ({ name: e.name, definition: l(e.definition) }),
    `transformRule`,
  ),
  d = r((e) => {
    (s(e, o),
      e.title && o.setTitle(e.title),
      e.rules.map((e) => o.addRule(u(e))));
  }, `populateDb`),
  f = {
    parser: {
      parse: r((t) => {
        (o.clear(), e.debug(`[Railroad Parser] Starting Langium parse`));
        let r = c.parse(t);
        if (r.lexerErrors.length > 0 || r.parserErrors.length > 0)
          throw new n(r);
        let i = r.value;
        (e.debug(`[Railroad Parser] Parsed rules:`, i.rules.length),
          d(i),
          e.debug(`[Railroad Parser] Parse complete`));
      }, `parse`),
      parser: { yy: o },
    },
    db: o,
    renderer: a,
    styles: i,
  };
export { f as diagram };
//# sourceMappingURL=railroadDiagram-RFXS5EU6-6dede7129e10.js.map
