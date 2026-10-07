import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as r } from "./chunk-U6XO7XAA-fc49ee8cfc87.js";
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
var g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (u(),
      p(),
      s(),
      o(),
      n(),
      a(),
      m(),
      (g = r().RailroadEbnf.parser.LangiumParser),
      (_ = i((e) => {
        let t = e.alternatives.map(v);
        return t.length === 1 ? t[0] : { type: `choice`, alternatives: t };
      }, `transformChoice`)),
      (v = i((e) => {
        let t = e.elements.map(x);
        return t.length === 1 ? t[0] : { type: `sequence`, elements: t };
      }, `transformSequence`)),
      (y = i((e) => {
        switch (e.$type) {
          case `EbnfTerminal`:
            return { type: `terminal`, value: e.value };
          case `EbnfNonTerminal`:
            return { type: `nonterminal`, name: e.name };
          case `EbnfSpecial`:
            return { type: `special`, text: e.text };
          case `EbnfGroup`:
            return _(e.element);
          case `EbnfOptional`:
            return { type: `optional`, element: _(e.element) };
          case `EbnfRepetition`:
            return {
              type: `repetition`,
              element: _(e.element),
              min: 0,
              max: 1 / 0,
            };
          default:
            throw Error(`Unsupported EBNF primary node: ${e.$type}`);
        }
      }, `transformPrimary`)),
      (b = i((e, t) => {
        switch (t.$type) {
          case `EbnfOptionalPostfix`:
            return { type: `optional`, element: e };
          case `EbnfZeroOrMorePostfix`:
            return { type: `repetition`, element: e, min: 0, max: 1 / 0 };
          case `EbnfOneOrMorePostfix`:
            return { type: `repetition`, element: e, min: 1, max: 1 / 0 };
          case `EbnfExceptionPostfix`:
            return {
              type: `sequence`,
              elements: [e, { type: `terminal`, value: `-` }, y(t.except)],
            };
          default:
            throw Error(`Unsupported EBNF postfix node: ${t.$type}`);
        }
      }, `transformPostfix`)),
      (x = i(
        (e) => e.postfixes.reduce((e, t) => b(e, t), y(e.base)),
        `transformTerm`,
      )),
      (S = i(
        (e) => ({ name: e.name, definition: _(e.definition) }),
        `transformRule`,
      )),
      (C = i((e) => {
        (f(e, d),
          e.title && d.setTitle(e.title),
          e.rules.map((e) => d.addRule(S(e))));
      }, `populateDb`)),
      (w = {
        parser: {
          parse: i((e) => {
            (d.clear(), t.debug(`[EBNF Parser] Starting Langium parse`));
            let n = g.parse(e);
            if (n.lexerErrors.length > 0 || n.parserErrors.length > 0)
              throw new h(n);
            let r = n.value;
            (t.debug(`[EBNF Parser] Parsed rules:`, r.rules.length),
              C(r),
              t.debug(`[EBNF Parser] Parse complete`));
          }, `parse`),
          parser: { yy: d },
        },
        db: d,
        renderer: c,
        styles: l,
      }));
  }))();
}
T();
export { w as diagram };
//# sourceMappingURL=ebnfDiagram-CCIWWBDH-3ebce82528cc.js.map
