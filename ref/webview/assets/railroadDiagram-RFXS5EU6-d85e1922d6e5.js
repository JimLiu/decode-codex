import { g as e, t } from "./mermaid-parser.core-9ffe5a9fb28c.js";
import { n } from "./src-379c362fdf1f.js";
import { n as r } from "./chunk-Y2CYZVJY-ec17b93e265e.js";
import "./chunk-WYO6CB5R-99d91bb87f54.js";
import { n as i, r as a, t as o } from "./chunk-MOJQB5TN-1e152c4f55f7.js";
import { t as s } from "./chunk-JWPE2WC7-b64131fd37b9.js";
import "./mermaid.core-2bb0614a5c95.js";
var c = e().Railroad.parser.LangiumParser,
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
      parse: r((e) => {
        (o.clear(), n.debug(`[Railroad Parser] Starting Langium parse`));
        let r = c.parse(e);
        if (r.lexerErrors.length > 0 || r.parserErrors.length > 0)
          throw new t(r);
        let i = r.value;
        (n.debug(`[Railroad Parser] Parsed rules:`, i.rules.length),
          d(i),
          n.debug(`[Railroad Parser] Parse complete`));
      }, `parse`),
      parser: { yy: o },
    },
    db: o,
    renderer: a,
    styles: i,
  };
export { f as diagram };
//# sourceMappingURL=railroadDiagram-RFXS5EU6-d85e1922d6e5.js.map
